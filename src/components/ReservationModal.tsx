import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, X } from 'lucide-react';
import { EMAIL_RECIPIENTS } from '../config/emails';
import {
  LUXURY_MENU_CATEGORIES,
  RESTAURANT_NAME,
  SIGNATURE_DISHES,
  type MenuDish,
} from '../data/culinaryData';
import { sendRestaurantEmail } from '../services/emailService';

interface ReservationModalProps {
  isOpen: boolean;
  initialDishId?: string;
  onClose: () => void;
}

const TIME_SLOTS = ['5:30 PM', '6:30 PM', '7:30 PM', '8:30 PM', '9:30 PM'];
const MENU_ITEMS = LUXURY_MENU_CATEGORIES.flatMap((category) =>
  category.items.map((dish) => ({dish, categoryTitle: category.title})),
);

interface ReservationOrderLine {
  dish: MenuDish;
  categoryTitle: string;
  quantity: number;
}

function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function ReservationModal({
  isOpen,
  initialDishId,
  onClose,
}: ReservationModalProps) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [date, setDate] = useState('2026-12-12');
  const [time, setTime] = useState('7:30 PM');
  const [partySize, setPartySize] = useState('2');
  const [preferredDish, setPreferredDish] = useState(
    initialDishId || ''
  );
  const [isFoodOrderingEnabled, setIsFoodOrderingEnabled] = useState(false);
  const [selectedMenuItemId, setSelectedMenuItemId] = useState('');
  const [orderedMenuItems, setOrderedMenuItems] = useState<ReservationOrderLine[]>([]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  useEffect(() => {
    if (initialDishId) {
      setPreferredDish(initialDishId);
    }
  }, [initialDishId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();

    if (!trimmedName) {
      setError('Please enter the primary guest name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid email address for confirmation.');
      return;
    }

    const code = `MV-${Math.floor(100000 + Math.random() * 900000)}`;
    const selectedDish = SIGNATURE_DISHES.find(
      (dish) => dish.id === preferredDish,
    );
    const foodOrderTotal = orderedMenuItems.reduce(
      (total, line) => total + line.dish.price * line.quantity,
      0,
    );
    const foodOrderSummary = orderedMenuItems.length
      ? orderedMenuItems
          .map(
            ({dish, quantity}) =>
              `${quantity} x ${dish.name} - ${formatCurrency(dish.price * quantity)}`,
          )
          .join('\n')
      : 'None';

setError('');
    setIsSending(true);
    try {
      const reservationMessage = [
        `Confirmation: ${code}`,
        `Guest: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        `Date: ${date}`,
        `Time: ${time}`,
        `Party size: ${partySize}`,
        `Preferred creation: ${selectedDish?.title ?? 'No preference'}`,
        `Food order:\n${foodOrderSummary}`,
        ...(orderedMenuItems.length
          ? [`Estimated food total: ${formatCurrency(foodOrderTotal)}`]
          : []),
        `Notes: ${notes.trim() || 'None'}`,
      ].join('\n');

      // 1. Restaurant / Owner email (existing behavior)
      await sendRestaurantEmail({
        recipient: EMAIL_RECIPIENTS.reservations,
        subject: `New table reservation request ${code}`,
        fromName: trimmedName,
        replyTo: trimmedEmail,
        message: reservationMessage,
      });

      // 2. Guest confirmation auto-reply (agar alag template use karna ho to yahan templateId pass kar sakte hain)
      try {
        await sendRestaurantEmail({
          recipient: trimmedEmail,
          subject: `Reservation confirmed ${code} - Maison Verre`,
          fromName: 'Maison Verre',
          replyTo: EMAIL_RECIPIENTS.reservations,
          message: reservationMessage,
        });
      } catch (autoReplyError) {
        console.error('Guest confirmation email failed:', autoReplyError);
      }

      setConfirmationId(code);
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : 'We could not send your reservation. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  const addMenuItem = () => {
    const selected = MENU_ITEMS.find(({dish}) => dish.id === selectedMenuItemId);
    if (!selected) return;

    setOrderedMenuItems((currentItems) => {
      const existing = currentItems.find(
        ({dish}) => dish.id === selected.dish.id,
      );
      if (existing) {
        return currentItems.map((line) =>
          line.dish.id === selected.dish.id
            ? {...line, quantity: line.quantity + 1}
            : line,
        );
      }
      return [...currentItems, {...selected, quantity: 1}];
    });
    setSelectedMenuItemId('');
  };

  const changeMenuItemQuantity = (dishId: string, delta: number) => {
    setOrderedMenuItems((currentItems) =>
      currentItems
        .map((line) =>
          line.dish.id === dishId
            ? {...line, quantity: line.quantity + delta}
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  };

  const resetAndClose = () => {
    setConfirmationId(null);
    setError('');
    onClose();
  };

  const chosenDish = SIGNATURE_DISHES.find((d) => d.id === preferredDish);
  const estimatedFoodTotal = orderedMenuItems.reduce(
    (total, line) => total + line.dish.price * line.quantity,
    0,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#16100c]/95 backdrop-blur-xl border border-[#e7dccb]/20 p-6 md:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close reservation modal"
          className="absolute top-5 right-5 w-10 h-10 rounded-full inline-flex items-center justify-center border border-[#e7dccb]/20 text-[#dfd3c3] hover:text-[#f8f2e9] hover:border-[#d4af76] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {confirmationId ? (
          <div className="py-4 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 text-[#d9b47a]">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-xs font-medium tracking-wide">
                Reservation Confirmed
              </span>
            </div>

            <h3
              id="reservation-modal-title"
              className="font-display text-3xl font-medium text-[#f8f2e9]"
            >
              We look forward to welcoming you, {guestName.trim()}.
            </h3>

            <div className="rounded-xl p-4 bg-[#0f0a08]/70 border border-[#e7dccb]/15 space-y-2 text-sm text-[#d6cab9]">
              <div className="flex justify-between">
                <span>Confirmation</span>
                <span className="font-medium text-[#f8f2e9] tabular-nums">
                  {confirmationId}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Date &amp; Seating</span>
                <span className="text-[#f8f2e9] tabular-nums">
                  {date} · {time}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Party Size</span>
                <span className="text-[#f8f2e9] tabular-nums">
                  {partySize} {partySize === '1' ? 'Guest' : 'Guests'}
                </span>
              </div>
              {chosenDish && (
                <div className="flex justify-between gap-4">
                  <span>Chef’s Note</span>
                  <span className="text-[#d9b47a] text-right">
                    {chosenDish.title}
                  </span>
                </div>
              )}
            </div>

            {orderedMenuItems.length > 0 && (
              <div className="rounded-lg p-4 bg-[#0f0a08]/70 border border-[#e7dccb]/15 space-y-2 text-sm text-[#d6cab9]">
                <p className="text-xs font-medium uppercase tracking-wide text-[#d9b47a]">
                  Food Order
                </p>
                {orderedMenuItems.map(({dish, quantity}) => (
                  <div key={dish.id} className="flex justify-between gap-4">
                    <span>{quantity} x {dish.name}</span>
                    <span className="tabular-nums">
                      {formatCurrency(dish.price * quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-[#e7dccb]/15 pt-2 font-medium text-[#f8f2e9]">
                  <span>Estimated food subtotal</span>
                  <span className="tabular-nums">
                    {formatCurrency(estimatedFoodTotal)}
                  </span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-3 rounded-full text-sm font-medium text-[#f8f2e9] bg-[#d4af76]/25 hover:bg-[#d4af76]/35 border border-[#d4af76]/60 transition-colors cursor-pointer"
            >
              Return to {RESTAURANT_NAME}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-10 space-y-1">
              <p className="text-xs text-[#d9b47a] tracking-wide">
                {RESTAURANT_NAME} · Evening Service
              </p>
              <h3
                id="reservation-modal-title"
                className="font-display text-3xl font-medium text-[#f8f2e9]"
              >
                Reserve a Table
              </h3>
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs text-[#f2b8b5] bg-[#5c1e1c]/40 border border-[#f2b8b5]/30 rounded-lg px-3 py-2"
              >
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
                <span>Guest Name</span>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 focus:border-[#d4af76] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
                <span>Email Address</span>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className="w-full rounded-lg px-3.5 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 focus:border-[#d4af76] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
                <span>Date</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 tabular-nums focus:border-[#d4af76] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
                <span>Seating Time</span>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 tabular-nums focus:border-[#d4af76] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
                <span>Guests</span>
                <select
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 tabular-nums focus:border-[#d4af76] focus:outline-none"
                >
                  {['1', '2', '3', '4', '5', '6', '8'].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === '1' ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
              <span>Signature Creation Highlight (Optional)</span>
              <select
                value={preferredDish}
                onChange={(e) => setPreferredDish(e.target.value)}
                className="w-full rounded-lg px-3.5 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 focus:border-[#d4af76] focus:outline-none"
              >
                <option value="">No preference</option>
                {SIGNATURE_DISHES.map((dish) => (
                  <option key={dish.id} value={dish.id}>
                    {dish.title} (${dish.price})
                  </option>
                ))}
              </select>
            </label>

            <div className="rounded-lg border border-[#e7dccb]/15 bg-[#0e0907]/50 p-4 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFoodOrderingEnabled}
                  onChange={(event) => {
                    const enabled = event.target.checked;
                    setIsFoodOrderingEnabled(enabled);
                    if (!enabled) {
                      setSelectedMenuItemId('');
                      setOrderedMenuItems([]);
                    }
                  }}
                  className="mt-0.5 h-4 w-4 accent-[#d4af76]"
                />
                <span>
                  <span className="block text-sm font-medium text-[#f8f2e9]">
                    Add food to this reservation
                  </span>
                  <span className="mt-1 block text-xs text-[#cbbba6]">
                    Optional
                  </span>
                </span>
              </label>

              {isFoodOrderingEnabled && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label className="sr-only" htmlFor="reservation-menu-item">
                      Choose a menu item
                    </label>
                    <select
                      id="reservation-menu-item"
                      value={selectedMenuItemId}
                      onChange={(event) =>
                        setSelectedMenuItemId(event.target.value)
                      }
                      className="min-w-0 flex-1 rounded-lg px-3 py-2.5 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 focus:border-[#d4af76] focus:outline-none"
                    >
                      <option value="">Choose from the menu</option>
                      {LUXURY_MENU_CATEGORIES.map((category) => (
                        <optgroup key={category.id} label={category.title}>
                          {category.items.map((dish) => (
                            <option key={dish.id} value={dish.id}>
                              {dish.name} - {formatCurrency(dish.price)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={addMenuItem}
                      disabled={!selectedMenuItemId}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af76]/60 px-3 py-2 text-xs font-medium text-[#f8f2e9] hover:bg-[#d4af76]/15 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add item
                    </button>
                  </div>

                  <div className="border-t border-[#e7dccb]/10 pt-3 space-y-3">
                    {orderedMenuItems.length === 0 ? (
                      <p className="text-xs text-[#cbbba6]">No items selected.</p>
                    ) : (
                      orderedMenuItems.map(({dish, categoryTitle, quantity}) => (
                        <div
                          key={dish.id}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[#f8f2e9]">{dish.name}</p>
                            <p className="text-[#cbbba6]">
                              {categoryTitle} · {formatCurrency(dish.price)} each
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => changeMenuItemQuantity(dish.id, -1)}
                              aria-label={`Remove one ${dish.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#e7dccb]/20 text-[#f8f2e9] hover:border-[#d4af76]"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="w-4 text-center tabular-nums text-[#f8f2e9]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeMenuItemQuantity(dish.id, 1)}
                              aria-label={`Add one ${dish.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#e7dccb]/20 text-[#f8f2e9] hover:border-[#d4af76]"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="w-16 text-right tabular-nums text-[#d9b47a]">
                              {formatCurrency(dish.price * quantity)}
                            </span>
                          </div>
                        </div>
                      ))
                    )}

                    <div
                      aria-live="polite"
                      className="flex justify-between border-t border-[#e7dccb]/15 pt-3 text-sm font-medium text-[#f8f2e9]"
                    >
                      <span>Estimated food subtotal</span>
                      <span className="tabular-nums text-[#d9b47a]">
                        {formatCurrency(estimatedFoodTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <label className="block space-y-1.5 text-xs text-[#d2c5b5]">
              <span>Dietary Preferences or Occasion</span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Window table, allergies, or wine pairing request..."
                className="w-full rounded-lg px-3.5 py-2 text-sm text-[#f8f2e9] bg-[#0e0907]/75 border border-[#e7dccb]/20 focus:border-[#d4af76] focus:outline-none resize-none"
              />
            </label>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 rounded-full text-xs font-medium text-[#d2c5b5] hover:text-[#f8f2e9] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSending}
                className="px-6 py-2.5 rounded-full text-xs font-medium text-[#f8f2e9] bg-[#d4af76]/25 hover:bg-[#d4af76]/35 border border-[#d4af76]/70 transition-colors cursor-pointer whitespace-nowrap disabled:cursor-wait disabled:opacity-60"
              >
                {isSending ? 'Sending...' : 'Confirm Reservation'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
