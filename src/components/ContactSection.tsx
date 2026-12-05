import { FormEvent, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import { EMAIL_RECIPIENTS } from '../config/emails';
import { RESTAURANT_NAME } from '../data/culinaryData';
import { sendRestaurantEmail } from '../services/emailService';

interface ContactSectionProps {
  onReserveClick: () => void;
}

const RESTAURANT_COORDS = { lat: 24.8138, lng: 67.0299 };
const RESTAURANT_ADDRESS = 'Plot # 123, Food Street, Clifton Block 4, Karachi.';
const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string) || '';

function RestaurantLocationMap() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  if (!MAPS_API_KEY) {
    return (
      <div className="h-[145px] w-full rounded-xl border border-[#e7dccb]/15 bg-[#120c09]/45 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center space-y-1.5">
        <MapPin className="w-5 h-5 text-[#d4af76]" />
        <p className="font-display text-base text-[#f8f2e9]">{RESTAURANT_NAME}</p>
        <p className="text-[11px] text-[#d2c5b5] max-w-xs">{RESTAURANT_ADDRESS}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RESTAURANT_ADDRESS)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#d9b47a] hover:text-[#f8f2e9] underline underline-offset-4"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="h-[145px] w-full rounded-xl overflow-hidden border border-[#e7dccb]/20 shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
        <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']}>
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={RESTAURANT_COORDS}
            defaultZoom={15}
            gestureHandling="cooperative"
            disableDefaultUI={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <AdvancedMarker
              ref={markerRef}
              position={RESTAURANT_COORDS}
              onClick={() => setInfoOpen((prev) => !prev)}
              title={`${RESTAURANT_NAME} — ${RESTAURANT_ADDRESS}`}
            >
              <Pin
                background="#c89666"
                borderColor="#f5efe6"
                glyphColor="#140e0a"
              />
            </AdvancedMarker>

            {infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={220}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="text-[#18110c] space-y-1 p-0.5">
                  <p className="font-semibold text-sm">{RESTAURANT_NAME}</p>
                  <p className="text-xs leading-snug text-[#473a30]">
                    {RESTAURANT_ADDRESS}
                  </p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </APIProvider>
      </div>

      <div className="flex items-center justify-between text-xs text-[#cfc3b3]">
        <span>Click the map pin or open directions directly</span>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${RESTAURANT_COORDS.lat},${RESTAURANT_COORDS.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#d9b47a] hover:text-[#f8f2e9] transition-colors whitespace-nowrap"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export function ContactSection({ onReserveClick }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share your message, feedback, or inquiry.');
      return;
    }
    setError('');
    setIsSending(true);
    try {
      await sendRestaurantEmail({
        recipient: EMAIL_RECIPIENTS.contact,
        subject: `New contact message from ${name.trim()}`,
        fromName: name.trim(),
        replyTo: email.trim(),
        message: [
          `Name: ${name.trim()}`,
          `Email: ${email.trim()}`,
          '',
          message.trim(),
        ].join('\n'),
      });
      setSubmitted(true);
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : 'We could not send your message. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-[#e7dccb]/10 overflow-hidden"
    >
      {/* Compact Split Stage leaving open transparent background */}
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        {/* Left Half: Open Transparent Canvas over Visible Dining Room Background */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="max-w-lg space-y-6">
            <div className="space-y-3">
              <h2
                className="font-display font-medium leading-[1.06] text-[#f8f2e9] text-balance"
                style={{ fontSize: 'clamp(2.1rem, 3.4vw, 3.1rem)' }}
              >
                Get In Touch With Us
              </h2>

              <p className="text-sm md:text-[15px] leading-[1.6] text-[#e5dacb] max-w-[42ch]">
                Have a question, feedback, or want to order via phone? Reach out
                to us!
              </p>
            </div>

            {/* Clean Contact Information over Open Transparent Background */}
            <div className="space-y-3 pt-1 text-sm text-[#ede3d5]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d9b47a] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-[#cbbba6]">Address</p>
                  <p className="text-xs md:text-sm leading-relaxed">{RESTAURANT_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#d9b47a] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-[#cbbba6]">Phone / WhatsApp</p>
                  <p className="text-xs md:text-sm tabular-nums">
                    <a
                      href="tel:+923001234567"
                      className="hover:text-[#d9b47a] transition-colors"
                    >
                      +92 300 1234567
                    </a>{' '}
                    <span className="text-[#a89885]">|</span>{' '}
                    <a
                      href="tel:0211234567"
                      className="hover:text-[#d9b47a] transition-colors"
                    >
                      (021) 1234567
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#d9b47a] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-[#cbbba6]">Email</p>
                  <a
                    href="mailto:info@maisonverre.com"
                    className="text-xs md:text-sm hover:text-[#d9b47a] transition-colors"
                  >
                    info@maisonverre.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#d9b47a] mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  <p className="text-[11px] text-[#cbbba6]">Opening Hours</p>
                  <div className="text-xs leading-relaxed text-[#e1d6c7] tabular-nums space-y-0.5">
                    <p>Monday – Thursday: 12:00 PM – 12:00 AM</p>
                    <p>Friday: 02:00 PM – 01:00 AM</p>
                    <p>Saturday – Sunday: 12:00 PM – 01:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Compact Frosted Translucent Glass Panel */}
        <div className="lg:col-span-5 w-full max-w-[400px] lg:ml-auto rounded-2xl bg-[#140e0a]/45 backdrop-blur-xl border border-[#e7dccb]/15 p-5 sm:p-6">
          <div className="w-full space-y-4">
            <h3 className="font-display text-2xl font-medium text-[#f8f2e9]">
              Send Us a Message
            </h3>

            {submitted ? (
              <div className="rounded-xl p-4 bg-[#0e0a08]/55 border border-[#d4af76]/45 space-y-3">
                <div className="inline-flex items-center gap-2 text-[#d9b47a]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-medium tracking-wide">
                    Message Received
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#e6dbcc]">
                  Thank you, <span className="font-medium text-[#f8f2e9]">{name}</span>. Our concierge team will respond to{' '}
                  <span className="text-[#f8f2e9]">{email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-medium text-[#f8f2e9] border border-[#e7dccb]/35 hover:border-[#d4af76] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="text-xs text-[#f2b8b5] bg-[#5c1e1c]/40 border border-[#f2b8b5]/30 rounded-lg px-3 py-2"
                  >
                    {error}
                  </p>
                )}

                {/* Underline Input: Name */}
                <label className="block">
                  <span className="sr-only">Name</span>
                  <div className="flex items-center justify-between gap-2.5 border-b border-[#e7dccb]/35 focus-within:border-[#d4af76] pb-1.5 transition-colors">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#f8f2e9] placeholder:text-[#cbbba6]/80 focus:outline-none"
                    />
                    <User className="w-3.5 h-3.5 text-[#d2c5b5] shrink-0" />
                  </div>
                </label>

                {/* Underline Input: Email */}
                <label className="block">
                  <span className="sr-only">Email</span>
                  <div className="flex items-center justify-between gap-2.5 border-b border-[#e7dccb]/35 focus-within:border-[#d4af76] pb-1.5 transition-colors">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#f8f2e9] placeholder:text-[#cbbba6]/80 focus:outline-none"
                    />
                    <Mail className="w-3.5 h-3.5 text-[#d2c5b5] shrink-0" />
                  </div>
                </label>

                {/* Underline Input: Message (Feedback/Complaint) */}
                <label className="block">
                  <span className="sr-only">Message (Feedback or Complaint)</span>
                  <div className="flex items-start justify-between gap-2.5 border-b border-[#e7dccb]/35 focus-within:border-[#d4af76] pb-1.5 transition-colors">
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Message (Feedback / Complaint)"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#f8f2e9] placeholder:text-[#cbbba6]/80 focus:outline-none resize-none"
                    />
                    <MessageSquare className="w-3.5 h-3.5 text-[#d2c5b5] shrink-0 mt-0.5" />
                  </div>
                </label>

                {/* Action Row */}
                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[11px] font-medium tracking-wide text-[#f8f2e9] bg-transparent hover:bg-[#d4af76]/20 border border-[#e7dccb]/55 hover:border-[#d4af76] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76] disabled:cursor-wait disabled:opacity-60"
                  >
                    <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onReserveClick}
                    className="text-[11px] font-medium text-[#dcd0c0] hover:text-[#f8f2e9] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af76]"
                  >
                    Reserve Table?
                  </button>
                </div>
              </form>
            )}

            {/* Compact Embedded Interactive Google Map */}
            <div className="pt-3 border-t border-[#e7dccb]/15">
              <RestaurantLocationMap />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
