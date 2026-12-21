import type { CategoryId, Lang } from './products';
import type { SceneId } from './scenes';

/** Words and scenes for each category page, in the order they appear on the site. */
export interface CategoryPage { id: CategoryId; scenes: SceneId[]; nav: Record<Lang, string>; h1: Record<Lang, string>; lead: Record<Lang, string>; title: Record<Lang, string>; description: Record<Lang, string>; listTitle: Record<Lang, string> }

export const CATEGORY_PAGES: CategoryPage[] = [
  {
    id: 'kirana', scenes: ['pulses', 'spices'], nav: { hi: 'किराना', en: 'Kirana' },
    h1: { hi: 'किराना, थोक और परचून', en: 'Kirana, wholesale and retail' },
    lead: { hi: 'दाल-चावल और मसालों से लेकर साबुन, पूजा और घर के सामान तक।', en: 'From dal, rice and spices to soap, puja items and things for the house.' },
    title: { hi: 'किराना का सामान हमीरपुर में: दाल, चावल, मसाले | रूप ट्रेडिंग कंपनी', en: 'Kirana shop in Hamirpur: dal, rice, spices | Roop Trading Company' },
    description: { hi: 'चौकी जमवालां, हमीरपुर में किराना की थोक और परचून दुकान। चावल, दालें, आटा, मसाले, तेल, मेवे, सफ़ाई और घर के सामान की पूरी सूची।', en: 'Wholesale and retail kirana shop at Chowki Jamwalan, Hamirpur. The full list: rice, dals, flour, spices, oil, dry fruits, cleaning and household goods.' },
    listTitle: { hi: 'किराना की पूरी सूची', en: 'The full kirana list' },
  },
  {
    id: 'cattle-feed', scenes: ['feed'], nav: { hi: 'पशु आहार', en: 'Cattle feed' },
    h1: { hi: 'गाय, भैंस और बछड़ों का आहार', en: 'Feed for cows, buffaloes and calves' },
    lead: { hi: 'खल, बिनौला, चोकर, चूरी और तैयार दाना। बकरी और मुर्गी का दाना भी।', en: 'Khal, binola, chokar, churi and ready-made feed. Goat and poultry feed too.' },
    title: { hi: 'पशु आहार हमीरपुर में: खल, बिनौला, चोकर, दाना | रूप ट्रेडिंग कंपनी', en: 'Cattle feed in Hamirpur: khal, binola, chokar | Roop Trading Company' },
    description: { hi: 'चौकी जमवालां, हमीरपुर में पशु आहार: बिनौला खल, सरसों खल, बिनौला, चोकर, चना चूरी, दाना, बछड़ा, बकरी और मुर्गी का आहार।', en: 'Cattle feed at Chowki Jamwalan, Hamirpur: khal binola, sarson khal, binola, chokar, chana churi, pellets, and calf, goat and poultry feed.' },
    listTitle: { hi: 'पशु आहार की पूरी सूची', en: 'The full cattle feed list' },
  },
  {
    id: 'structural-steel', scenes: ['steel'], nav: { hi: 'स्टील', en: 'Steel' },
    h1: { hi: 'शेड और छत का पूरा लोहा', en: 'Steel for sheds and roofs' },
    lead: { hi: 'एंगल, चैनल, पाइप, गार्डर, छत की चादरें, जाली और उन्हें जोड़ने का सामान।', en: 'Angles, channels, pipes, girders, roofing sheets, mesh, and what holds them together.' },
    title: { hi: 'एंगल, चैनल, पाइप, प्रोफ़ाइल शीट हमीरपुर में | रूप ट्रेडिंग कंपनी', en: 'Angles, channels, pipes, roofing sheets in Hamirpur | Roop Trading Company' },
    description: { hi: 'चौकी जमवालां, हमीरपुर में स्ट्रक्चरल स्टील: एंगल, चैनल, गार्डर, जी.आई. और ई.आर.डब्ल्यू. पाइप, प्रोफ़ाइल शीट, जाली और वेल्डिंग का सामान।', en: 'Structural steel at Chowki Jamwalan, Hamirpur: angles, channels, girders, GI and ERW pipes, profile sheets, wire mesh and welding supplies.' },
    listTitle: { hi: 'स्टील की पूरी सूची', en: 'The full steel list' },
  },
  {
    id: 'building-material', scenes: ['cement'], nav: { hi: 'सीमेंट और हार्डवेयर', en: 'Cement and hardware' },
    h1: { hi: 'सीमेंट, सरिया और हार्डवेयर', en: 'Cement, TMT bars and hardware' },
    lead: { hi: 'नींव से छत तक का सामान, साथ में पानी की टंकी, पाइप, औज़ार और प्लाई।', en: 'What a house needs from foundation to roof, plus water tanks, pipes, tools and ply.' },
    title: { hi: 'सीमेंट, TMT सरिया, हार्डवेयर हमीरपुर में | रूप ट्रेडिंग कंपनी', en: 'Cement, TMT bars, hardware in Hamirpur | Roop Trading Company' },
    description: { hi: 'चौकी जमवालां, हमीरपुर में सीमेंट, TMT सरिया, बांधने का तार, पानी की टंकी, पी.वी.सी. पाइप, औज़ार, कब्ज़े, ताले और प्लाई।', en: 'Cement, TMT bars, binding wire, water tanks, PVC pipes, tools, hinges, locks and plywood at Chowki Jamwalan, Hamirpur.' },
    listTitle: { hi: 'सीमेंट और हार्डवेयर की पूरी सूची', en: 'The full cement and hardware list' },
  },
];
