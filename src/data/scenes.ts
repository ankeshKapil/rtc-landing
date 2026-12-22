// The words that go with each 3D scene. `kinds` must match the kinds in src/scenes/<id>.js.
type Two = { hi: string; en: string };
export interface Kind { id: string; name: Two; text: Two }
export type SceneId = 'pulses' | 'spices' | 'feed' | 'steel' | 'cement' | 'dham';
export interface SceneWords { title: Two; alt: Two; hint: { hi: [string, string]; en: [string, string] }; ask: Two; kinds: Kind[] }

const kind = (id: string, hi: string, en: string, textHi: string, textEn: string): Kind => ({ id, name: { hi, en }, text: { hi: textHi, en: textEn } });

export const SCENES: Record<SceneId, SceneWords> = {
  pulses: {
    title: { hi: 'चावल और दालें', en: 'Rice and pulses' }, ask: { hi: 'चावल और दालों', en: 'rice and pulses' },
    alt: { hi: 'किराने की दुकान: खुले बोरों में दालें और चावल, रैक पर सामान, पैकिंग टेबल पर काम', en: 'Kirana shop: open sacks of pulses and rice, grocery racks, workers packing bags' },
    hint: { hi: ['दुकान को पास से देखें', 'किसी चीज़ को छुएं, या उंगली से घुमाएं।'], en: ['Look around the shop', 'Tap a sack to look closer, or drag to turn.'] },
    kinds: [
      kind('rajma', 'राजमाह', 'Rajmah', 'राजमाह का मदरा हो या घर के राजमाह-चावल।', 'Kidney beans for rajmah madra and everyday rajmah chawal.'),
      kind('chana', 'काबुली चना', 'Kabuli chana', 'छोले और चने के मदरे के लिए। बारीक, मीडियम और डॉलर।', 'White chickpeas for chole and chana madra. Small, medium and dollar size.'),
      kind('moong', 'मूंग साबुत', 'Whole moong', 'छिलके वाली हरी मूंग, दाल के लिए या अंकुरित करने के लिए।', 'Green gram with its skin on, for dal or for sprouting.'),
      kind('rice', 'चावल', 'Rice', 'बासमती, सेला, मोगरा और रोज़ का चावल।', 'Basmati, sella, mogra and rice for every day.'),
    ],
  },
  spices: {
    title: { hi: 'मसाले', en: 'Spices' }, ask: { hi: 'मसालों', en: 'spices' },
    alt: { hi: 'स्टील का मसालदान: हल्दी, लाल मिर्च, धनिया, ज़ीरा, काली मिर्च, इलायची और राई, साथ में दालचीनी, लौंग और तेजपत्ता', en: 'A steel masala dabba with haldi, red chilli, coriander, cumin, black pepper, cardamom and mustard seeds, with cinnamon, cloves and bay leaves beside it' },
    hint: { hi: ['मसालदान में देखें', 'किसी मसाले को छूकर पास से देखें।'], en: ['Look inside the masala dabba', 'Tap a spice to see it up close.'] },
    kinds: [
      kind('haldi', 'हल्दी', 'Haldi', 'पिसी हल्दी, रोज़ की सब्ज़ी और दाल के लिए।', 'Ground turmeric for everyday sabzi and dal.'),
      kind('mirch', 'लाल मिर्च', 'Red chilli', 'साबुत, पिसी और देगी मिर्च।', 'Whole, ground and degi mirch.'),
      kind('dhania', 'धनिया', 'Coriander', 'साबुत धनिया और धनिया पाउडर।', 'Whole seeds and ground.'),
      kind('jeera', 'ज़ीरा', 'Jeera', 'तड़के के लिए साबुत ज़ीरा।', 'Whole cumin for tadka.'),
      kind('kalimirch', 'काली मिर्च', 'Black pepper', 'साबुत काली मिर्च।', 'Whole peppercorns.'),
      kind('elaichi', 'छोटी इलायची', 'Green cardamom', 'चाय, खीर और मीठे के लिए। बड़ी इलायची भी मिलती है।', 'For tea, kheer and sweets. We keep badi elaichi too.'),
      kind('rai', 'राई', 'Rai', 'अचार और तड़के के लिए।', 'Mustard seeds for pickle and tadka.'),
      kind('dalchini', 'दालचीनी', 'Cinnamon', 'साबुत गरम मसाले का हिस्सा, लौंग और तेजपत्ते के साथ।', 'Goes into whole garam masala with cloves and bay leaf.'),
    ],
  },
  feed: {
    title: { hi: 'पशु आहार', en: 'Cattle feed' }, ask: { hi: 'पशु आहार', en: 'cattle feed' },
    alt: { hi: 'लोहे के छह तसलों में बिनौला खल, बिनौला, सरसों खल, चोकर, चना चूरी और दाना, पीछे जूट की दो बोरियां', en: 'Six iron pans of khal, binola, sarson khal, chokar, chana churi and feed pellets, with two open jute sacks behind' },
    hint: { hi: ['तसले में क्या डालना है?', 'किसी तसले को छूकर पास से देखें।'], en: ['What goes in the tasla', 'Tap a pan to see the feed up close.'] },
    kinds: [
      kind('khal', 'बिनौला खल', 'Khal binola', 'बिनौले से तेल निकालने के बाद बची खल।', 'The cake left after oil is pressed from cotton seed.'),
      kind('binola', 'बिनौला', 'Binola', 'रुई से निकला साबुत बिनौला।', 'Whole cotton seed.'),
      kind('sarson', 'सरसों खल', 'Sarson khal', 'सरसों का तेल निकालने के बाद बची खल।', 'The cake left after pressing mustard oil.'),
      kind('chokar', 'चोकर', 'Chokar', 'गेहूं का चोकर।', 'Wheat bran.'),
      kind('churi', 'चना चूरी', 'Chana churi', 'चने की दाल बनाते समय टूटे दाने और छिलका।', 'Broken grain and husk from milling chana dal.'),
      kind('pellet', 'दाना', 'Feed pellets', 'तैयार पशु आहार: गाय, भैंस, बछड़े और बछिया के लिए अलग-अलग।', 'Ready-made feed, with separate kinds for cows, buffaloes, calves and heifers.'),
    ],
  },
  steel: {
    title: { hi: 'स्ट्रक्चरल स्टील', en: 'Structural steel' }, ask: { hi: 'स्ट्रक्चरल स्टील', en: 'structural steel' },
    alt: { hi: 'लोहे का एक छोटा शेड: चैनल के खंभे, एंगल की कैंची, पाइप और लाल प्रोफ़ाइल शीट', en: 'A small steel building: channel columns, angle trusses, pipe purlins and red profile sheets' },
    hint: { hi: ['एक शेड, पांच चीज़ें', 'किसी चीज़ को छुएं और देखें कि वह कहां लगती है।'], en: ['One building, five products', 'Tap a product to see where it goes.'] },
    kinds: [
      kind('channel', 'चैनल', 'Channels', 'सीधे खड़े खंभे। पूरे शेड का वज़न इन्हीं पर टिकता है।', 'The upright columns. Their C shape carries the weight of the whole building.'),
      kind('angle', 'एंगल', 'Angles', 'काटकर और वेल्ड करके इनसे छत की कैंची बनती है।', 'Cut and welded into triangles, they make the roof trusses.'),
      kind('pipe', 'पाइप', 'Pipes', 'छत और दीवार के आर-पार लगते हैं, इन्हीं पर शीट टिकती है।', 'They run across the trusses and walls, so the sheets have something to sit on.'),
      kind('sheet', 'प्रोफ़ाइल शीट', 'Profile sheets', 'छत और दीवारें। उभरी धारियां शीट को मज़बूती देती हैं और पानी बहा देती हैं।', 'The roof and walls. The ridges make a thin sheet stiff and carry rain off.'),
      kind('screw', 'स्क्रू', 'Self-drilling screws', 'शीट को सीधे पाइप पर कसते हैं, अलग से छेद नहीं करना पड़ता।', 'They fix every sheet to the pipe below without a separate drill hole.'),
    ],
  },
  cement: {
    title: { hi: 'सीमेंट और सरिया', en: 'Cement and TMT bars' }, ask: { hi: 'सीमेंट और सरिया', en: 'cement and TMT bars' },
    alt: { hi: 'बनता हुआ बड़ा हिमाचली घर: पत्थर और लकड़ी की दीवारें, लकड़ी की बालकनी, स्लेट की छत, और एक तरफ़ सरिये के पिलर और आधा भरा लेंटर', en: 'A big Himachali house being built: stone and timber walls, a wooden balcony and a slate roof, with TMT pillars and a half-cast slab at one end' },
    hint: { hi: ['हिमाचली घर, नींव से छत तक', 'सरिया, सीमेंट या तार को छूकर देखें कि वह कहां लगता है।'], en: ['A Himachali house, from foundation to roof', 'Tap a product to see where it goes.'] },
    kinds: [
      kind('tmt', 'TMT सरिया', 'TMT bars', 'पिलर, बीम और छत के जाल में। धारियां कंक्रीट को पकड़ती हैं।', 'In the pillars, beams and roof mesh. The ribs grip the concrete.'),
      kind('bag', 'सीमेंट', 'Cement', 'PPC और OPC 43 सीमेंट।', 'PPC and OPC 43 cement, by the bag.'),
      kind('wire', 'बांधने का तार', 'Binding wire', 'सरिये के हर जोड़ को बांधता है, ताकि भराई में जाल न हिले।', 'Ties the bars wherever they cross, so the mesh stays put during the pour.'),
      kind('cover', 'कवर ब्लॉक', 'Cover blocks', 'सरिये को शटरिंग से ऊपर रखते हैं, ताकि नीचे भी कंक्रीट रहे।', 'Hold the bars off the shuttering, so there is concrete below them too.'),
    ],
  },
  dham: {
    title: { hi: 'हिमाचली धाम', en: 'Himachali dham' }, ask: { hi: 'धाम के राशन', en: 'ration for a dham' },
    alt: { hi: 'पत्तल पर हिमाचली धाम: चावल, चने का मदरा, राजमाह, माह की दाल, खट्टा और मीठा, पीछे पीतल और तांबे के बर्तन', en: 'A Himachali dham on a leaf pattal: rice, chana madra, rajmah, maah dal, khatta and meetha, with brass and copper pots behind' },
    hint: { hi: ['हर व्यंजन का राशन', 'किसी व्यंजन को छुएं और देखें कि उसमें क्या-क्या लगता है।'], en: ['The ration behind each dish', 'Tap a dish to see what goes into it.'] },
    kinds: [
      kind('chawal', 'चावल', 'Rice', 'धाम की शुरुआत। हर व्यंजन इसी के साथ परोसा जाता है।', 'The base of the dham. Every dish is served with it.'),
      kind('madra', 'चने का मदरा', 'Chana madra', 'काबुली चना, देसी घी, इलायची, लौंग, दालचीनी और हल्दी।', 'Kabuli chana, desi ghee, cardamom, cloves, cinnamon and haldi.'),
      kind('rajma', 'राजमाह', 'Rajmah', 'राजमाह, सरसों का तेल, ज़ीरा, हल्दी और राजमाह मसाला।', 'Rajmah, mustard oil, jeera, haldi and rajmah masala.'),
      kind('mah', 'माह की दाल', 'Maah dal', 'माह, देसी घी, ज़ीरा और हींग।', 'Whole or split maah, desi ghee, jeera and hing.'),
      kind('khatta', 'खट्टा', 'Khatta', 'काला चना, इमली या अमचूर, गुड़ और मेथी।', 'Kala chana, imli or amchur, gur and methi.'),
      kind('meetha', 'मीठा', 'Meetha', 'चावल, चीनी, देसी घी, किशमिश और काजू।', 'Rice, sugar, desi ghee, kishmish and kaju.'),
    ],
  },
};
