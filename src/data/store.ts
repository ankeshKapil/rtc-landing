// The places shown in the living store scene. `id` must match the kinds and spots in src/scenes/store.js.
type Two = { hi: string; en: string };
export interface Place { id: string; tag: Two; name: Two; text: Two; page: string }
const place = (id: string, page: string, tagHi: string, tagEn: string, hi: string, en: string, textHi: string, textEn: string): Place => ({ id, page, tag: { hi: tagHi, en: tagEn }, name: { hi, en }, text: { hi: textHi, en: textEn } });

export const STORE_HINT: { hi: [string, string]; en: [string, string] } = {
  hi: ['बिल का एक ही काउंटर', 'बाकी सब गोदाम हैं। किसी जगह को छूकर पास से देखें।'],
  en: ['One counter for every bill', 'The other places are godowns. Tap one to look closer.'],
};
export const STORE_ALT: Two = {
  hi: 'रूप ट्रेडिंग कंपनी का नक्शा: हमीरपुर-सुजानपुर रोड के एक तरफ़ किराना की चार दुकानें, लोडिंग की जगह, सरिया और सीमेंट का गोदाम, और सामने स्टील और पशु आहार के गोदाम',
  en: 'Map model of Roop Trading Company: four kirana shops, the loading area, TMT bars and the cement godown on one side of the Hamirpur-Sujanpur road, with the steel and cattle feed godowns opposite',
};
export const PLACES: Place[] = [
  place('counter', 'kirana', 'बिल काउंटर', 'Billing counter', 'बिल काउंटर और परचून', 'Billing counter and retail', 'सुजानपुर वाली तरफ़ की आख़िरी दुकान। बैठने की जगह, ऑफ़िस और खुला परचून सामान भी यहीं है।', 'The last shop, on the Sujanpur side, with seats, the office, and loose and packed retail items.'),
  place('kirana', 'kirana', 'किराना, थोक', 'Kirana stock', 'किराना, थोक', 'Kirana, wholesale', 'साथ की तीन दुकानें, बोरियों और पेटियों से भरी।', 'Three shops next to the counter, full of bags and boxes.'),
  place('loading', 'products', 'लोडिंग', 'Loading', 'लोडिंग की जगह', 'Loading area', 'ट्रक यहां भरते हैं, सड़क के साथ ही।', 'Trucks are loaded here, right beside the road.'),
  place('tmt', 'building-material', 'सरिया', 'TMT bars', 'सरिया', 'TMT bars', 'लोडिंग की जगह के पीछे।', 'Kept behind the loading area.'),
  place('cement', 'building-material', 'सीमेंट गोदाम', 'Cement godown', 'सीमेंट गोदाम', 'Cement godown', 'किराना की दुकानों के साथ, हमीरपुर वाली तरफ़।', 'Beside the kirana shops, on the Hamirpur side.'),
  place('steel', 'structural-steel', 'स्टील गोदाम', 'Steel godown', 'स्टील गोदाम', 'Steel godown', 'सड़क के दूसरी तरफ़: प्रोफ़ाइल शीट, ERW पाइप, एंगल और चैनल। जीप यहीं भरती है।', 'Across the road: profile sheets, ERW pipes, angles and channels. Jeeps are loaded here.'),
  place('feed', 'cattle-feed', 'पशु आहार गोदाम', 'Cattle feed godown', 'पशु आहार गोदाम', 'Cattle feed godown', 'सड़क के दूसरी तरफ़, किराना की दुकानों के सामने।', 'Across the road, facing the kirana shops.'),
];
