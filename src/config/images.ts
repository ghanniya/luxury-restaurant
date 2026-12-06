const DEFAULT_IMAGE_BASE_PATH = '/assets/maison-verre';
const configuredBasePath =
  (import.meta.env.VITE_IMAGE_BASE_PATH as string | undefined) ||
  DEFAULT_IMAGE_BASE_PATH;
const normalizedBasePath = configuredBasePath.replace(/\/+$/, '');

const imagePath = (fileName: string) => `${normalizedBasePath}/${fileName}`;

export const RESTAURANT_IMAGES = {
  heroDining: imagePath('hero_dining_ambiance_1796476621360.jpg'),
  openKitchen: imagePath('gallery_open_kitchen_1796477336970.jpg'),
  wagyuRibeye: imagePath('dish_wagyu_ribeye_1796476621837.jpg'),
  chileanSeaBass: imagePath('dish_chilean_seabass_1796476622456.jpg'),
  truffleTagliatelle: imagePath('dish_truffle_tagliatelle_1796476621892.jpg'),
  artisanalStarters: imagePath('menu_artisanal_starters_1796477134366.jpg'),
  soupsAndGreens: imagePath('menu_soups_greens_1796477135311.jpg'),
  signatureSides: imagePath('menu_signature_sides_1796477135178.jpg'),
  decadentDesserts: imagePath('menu_decadent_desserts_1796477135090.jpg'),
  elixirsAndBeverages: imagePath('menu_elixirs_beverages_1796477135865.jpg'),
  galleryDiningRoom: imagePath('dinning-room.jpg'),
  galleryTarragonSteak: imagePath('dinning2.jpg'),
  galleryChileanSeaBass: imagePath('rooftop.jpg'),
  galleryTruffleTagliatelle: imagePath('roof2.jpg'),
  galleryHokkaidoScallops: imagePath('dish_hokkaido_scallops_1796132367672.jpg'),
  galleryLobsterRavioli: imagePath('dinning2.jpg'),
  galleryGoldFondant: imagePath('out2.jpg'),
  galleryDynamitePrawns: imagePath('out.jpg'),
  gallerySizzlingBrownie: imagePath('dessert_sizzling_brownie_1796131856803.jpg'),
} as const;
