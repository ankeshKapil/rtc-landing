// Every kind of product the shop sells, by category. Names only: no brands, prices or pack sizes.
// Each entry is "Hindi | English", with the local name in Latin letters where people search for it that way.

export type Lang = 'hi' | 'en';
export type CategoryId = 'kirana' | 'cattle-feed' | 'structural-steel' | 'building-material';
export interface Item { hi: string; en: string }
export interface Group { id: string; hi: string; en: string; items: Item[] }
export interface Category { id: CategoryId; hi: string; en: string; groups: Group[] }

const group = (id: string, hi: string, en: string, list: string): Group => ({
  id, hi, en,
  items: list.trim().split('\n').map((line) => {
    const [h, e] = line.split('|').map((s) => s.trim());
    return { hi: h, en: e };
  }),
});

export const CATEGORIES: Category[] = [
  {
    id: 'kirana', hi: 'किराना', en: 'Kirana and grocery',
    groups: [
      group('rice', 'चावल', 'Rice', `
        बासमती चावल | Basmati rice
        सेला चावल | Sella rice (parboiled)
        मोगरा चावल | Mogra rice (broken basmati)
        दुबार बासमती चावल | Dubar basmati rice
        रोज़ाना बासमती चावल | Rozana basmati rice (daily use)
        साधारण चावल | Regular rice
        व्रत के चावल (स्वांक) | Vrat ke chawal (swank, for fasting)
        चिड़वा (पोहा) | Chirwa (poha, flattened rice)`),
      group('pulses', 'दालें', 'Dals and pulses', `
        राजमाह | Rajmah (kidney beans)
        काबुली चना (बारीक, मीडियम, डॉलर) | Kabuli chana (small, medium, dollar)
        काला चना | Kala chana (black chickpeas)
        चना दाल | Chana dal
        अरहर (तूर) दाल | Arhar dal (toor dal)
        माह छिलका | Maah chilka (split black gram with skin)
        माह धुली | Maah dhuli (washed urad dal)
        मूंग साबुत | Moong sabut (whole green gram)
        मूंग छिलका | Moong chilka (split, with skin)
        मूंग धुली | Moong dhuli (washed moong dal)
        मलका मसर | Malka masar (red lentils)
        काली मसर | Kali masar (whole lentils)
        कुल्थ | Kulth (horse gram)
        लोबिया | Lobia (black-eyed peas)
        सूखे मटर | Matar (dried peas)
        सोयाबीन | Soyabean
        सोया बड़ी (न्यूट्री) | Soya bari (nutri, soya chunks)
        मूंग वड़ी | Moong wari`),
      group('grains-flour', 'आटा, बेसन और अनाज', 'Flour, besan and grains', `
        गेहूं का आटा | Atta (wheat flour)
        मैदा | Maida (refined flour)
        सूजी | Sooji (semolina)
        दलिया | Dalia (broken wheat)
        बारीक बेसन | Besan, fine
        मोटा बेसन | Besan, coarse
        मोतीचूर बेसन | Motichoor besan (for boondi and laddu)
        मठरी बेसन | Mathri besan
        चावल का आटा | Rice flour
        व्रत का आटा | Vrat ka atta (fasting flour)
        सत्तू | Sattu
        कॉर्न फ्लोर | Corn flour
        साबूदाना | Sabudana (sago)
        सेवियां | Sevian (vermicelli)
        ब्रेड क्रम्ब्स | Bread crumbs
        मक्की | Makki (maize)
        बाजरा | Bajra (pearl millet)
        जौ | Jau (barley)
        रागी | Ragi (finger millet)
        कंगनी | Kangni (foxtail millet)`),
      group('spices', 'साबुत मसाले', 'Whole spices', `
        ज़ीरा | Jeera (cumin)
        साबुत धनिया | Dhania sabut (coriander seeds)
        साबुत लाल मिर्च | Lal mirch sabut (dried red chillies)
        राई | Rai (mustard seeds)
        पीली सरसों | Peeli sarson (yellow mustard)
        काली सरसों | Kali sarson (black mustard)
        मेथी दाना | Methi dana (fenugreek seeds)
        अजवाइन | Ajwain (carom seeds)
        सौंफ | Saunf (fennel)
        कलौंजी | Kalonji (nigella)
        काली ज़ीरी | Kali jeeri
        काली मिर्च | Kali mirch (black pepper)
        लौंग | Laung (cloves)
        दालचीनी | Dalchini (cinnamon)
        बड़ी इलायची | Badi elaichi (black cardamom)
        छोटी इलायची | Choti elaichi (green cardamom)
        जायफल | Jaiphal (nutmeg)
        जावित्री | Javitri (mace)
        तेजपत्ता | Tejpatta (bay leaf)
        साबुत गरम मसाला | Whole garam masala
        सफ़ेद तिल | Safed til (sesame)
        अलसी | Alsi (flax seeds)
        इमली | Imli (tamarind)
        कसूरी मेथी | Kasuri methi`),
      group('masala', 'पिसे मसाले', 'Ground spices and masala', `
        हल्दी पाउडर | Haldi powder (turmeric)
        लाल मिर्च पाउडर | Lal mirch powder (red chilli)
        देगी मिर्च | Degi mirch
        धनिया पाउडर | Dhania powder (coriander)
        अमचूर | Amchur (dry mango powder)
        सोंठ | Sonth (dry ginger powder)
        राई पाउडर | Rai powder (ground mustard)
        हींग | Hing (asafoetida)
        गरम मसाला | Garam masala
        सब्ज़ी मसाला | Sabzi masala
        किचन किंग मसाला | Kitchen king masala
        चना मसाला | Chana masala
        राजमाह मसाला | Rajmah masala
        सांभर मसाला | Sambhar masala
        मीट मसाला | Meat masala
        चिकन मसाला | Chicken masala
        बिरयानी मसाला | Biryani masala
        चाट मसाला | Chaat masala
        अचार मसाला | Achar masala
        जलजीरा | Jaljeera
        गोलगप्पा मसाला | Golgappa masala
        टाटरी | Tatri (citric acid)`),
      group('salt-sugar', 'नमक, चीनी और गुड़', 'Salt, sugar and gur', `
        चीनी | Sugar
        देसी शक्कर | Desi shakkar
        गुड़ | Gur (jaggery)
        गुड़ पाउडर | Gur powder
        ब्राउन शुगर | Brown sugar
        मिश्री | Mishri (rock sugar)
        पताशा | Patasha
        शहद | Honey
        नमक | Salt
        काला नमक | Kala namak (black salt)
        सेंधा नमक | Sendha namak (Himalayan rock salt)`),
      group('oil-ghee', 'तेल और घी', 'Oil and ghee', `
        सरसों का तेल | Mustard oil
        रिफाइंड सोया तेल | Refined soyabean oil
        वनस्पति तेल | Vegetable oil
        वनस्पति घी | Vanaspati ghee
        देसी घी (गाय का) | Desi ghee (cow)
        नारियल तेल | Coconut oil`),
      group('dry-fruits', 'मेवे', 'Dry fruits and nuts', `
        काजू | Kaju (cashew)
        बादाम | Badam (almonds in shell)
        बादाम गिरी | Badam giri (almond kernels)
        अखरोट | Akhrot (walnuts)
        अखरोट गिरी | Akhrot giri (walnut kernels)
        किशमिश | Kishmish (raisins)
        पिस्ता | Pista (pistachio)
        अंजीर | Anjeer (dried figs)
        छुहारा | Chhuhara (dry dates)
        खजूर | Khajoor (dates)
        मखाना | Makhana (fox nuts)
        चार मगज़ | Char magaz (melon seeds)
        कद्दू के बीज | Pumpkin seeds
        गरी गोला | Gari gola (dried coconut)
        नारियल का बूरा | Coconut powder
        मूंगफली | Moongfali (peanuts)
        भुनी मूंगफली | Roasted peanuts
        भुना चना | Roasted chana`),
      group('herbs', 'पंसारी का सामान', 'Pansari goods', `
        गोंद | Gond (edible gum)
        गोंद कतीरा | Gond katira
        कमरकस | Kamarkas
        मुलेठी | Mulethi (liquorice)
        बंसलोचन | Banslochan
        इंद्रजौ | Inderjau
        पीपल | Pipal (long pepper)
        ईसबगोल | Isabgol (psyllium husk)
        सुपारी | Supari
        फिटकरी | Fitkari (alum)`),
      group('tea-drinks', 'चाय और पेय', 'Tea and drinks', `
        चाय पत्ती | Tea
        इलायची चाय | Elaichi tea
        कॉफ़ी | Coffee
        दूध पाउडर | Milk powder
        ग्लूकोज़ पाउडर | Glucose powder
        गुलाब शरबत | Rose sharbat
        आम पन्ना | Aam panna
        नींबू पानी मिक्स | Nimbu pani mix
        कोल्ड ड्रिंक | Cold drinks
        आम का जूस | Mango drinks
        ज़ीरा सोडा | Jeera soda
        पीने का पानी | Bottled water`),
      group('snacks', 'बिस्कुट, नमकीन और मिठाई', 'Biscuits, namkeen and sweets', `
        बिस्कुट | Biscuits
        कुकीज़ | Cookies
        रस्क | Rusk
        नमकीन | Namkeen
        आलू भुजिया | Aloo bhujia
        चिप्स | Chips
        पापड़ | Papad
        माह के पापड़ | Maah papad
        साबूदाना पापड़ | Sabudana papad
        चॉकलेट | Chocolate
        टॉफ़ी और लॉलीपॉप | Toffees and lollipops
        सोन पापड़ी | Soan papdi
        पतीसा | Patisa
        गजक | Gajak
        पेठा | Petha
        खील-फुलियां | Kheel phulian
        फेनियां | Phenian
        कॉर्नफ्लेक्स | Cornflakes
        ओट्स | Oats`),
      group('noodles-sauce', 'नूडल्स, सॉस और अचार', 'Noodles, sauces and pickle', `
        नूडल्स | Noodles
        पास्ता | Pasta
        मैकरोनी | Macaroni
        सूप | Soup
        टोमैटो केचप | Tomato ketchup
        टमाटर प्यूरी | Tomato puree
        चिली सॉस (हरी और लाल) | Chilli sauce (green and red)
        सोया सॉस | Soya sauce
        स्नैक सॉस | Snack sauce
        मेयोनीज़ | Mayonnaise
        सिरका | Vinegar
        अदरक-लहसुन पेस्ट | Ginger garlic paste
        मिक्स अचार | Mixed pickle
        जैम | Jam
        डिब्बाबंद मटर | Tinned peas
        सोया चाप | Soya chaap`),
      group('baking', 'बेकिंग का सामान', 'Baking', `
        बेकिंग पाउडर | Baking powder
        मीठा सोडा | Meetha soda (baking soda)
        यीस्ट | Yeast
        चॉकलेट पाउडर | Chocolate powder
        खाने का रंग | Food colour
        केवड़ा | Kewra`),
      group('vegetables', 'आलू-प्याज', 'Potatoes and onions', `
        आलू | Potatoes
        प्याज | Onions
        लहसुन | Garlic`),
      group('cleaning', 'सफ़ाई का सामान', 'Washing and cleaning', `
        कपड़े धोने का पाउडर | Washing powder
        लिक्विड डिटर्जेंट | Liquid detergent
        कपड़े धोने का साबुन | Washing soap and detergent cakes
        बर्तन धोने का साबुन | Dishwash bar
        डिशवॉश लिक्विड | Dishwash liquid
        स्टील स्क्रबर और स्क्रब पैड | Steel scrubbers and scrub pads
        फ़र्श क्लीनर | Floor cleaner
        टॉयलेट क्लीनर | Toilet cleaner
        फिनाइल | Phenyl
        शीशा क्लीनर | Glass cleaner
        टाइल और मार्बल क्लीनर | Tile and marble cleaner
        ड्रेन क्लीनर | Drain cleaner
        पीतल चमकाने का पाउडर | Brass shining powder
        कपड़ों का स्टार्च | Clothes starch
        घास का झाड़ू | Phool jhadu (grass broom)
        सींक का झाड़ू | Seenk jhadu (stick broom)
        पोछा | Pocha (floor cloth)
        वाइपर | Wiper
        मच्छर भगाने की दवा | Mosquito repellent
        कीट स्प्रे और चॉक | Insect spray and chalk
        रूम फ्रेशनर | Room freshener`),
      group('personal-care', 'साबुन और देखभाल', 'Soap and personal care', `
        नहाने का साबुन | Bath soap
        हैंडवॉश | Handwash
        फेसवॉश | Face wash
        शैम्पू | Shampoo
        बालों का तेल | Hair oil
        टूथपेस्ट | Toothpaste
        टूथब्रश | Toothbrush
        शेविंग क्रीम और ब्लेड | Shaving cream and blades
        एंटीसेप्टिक | Antiseptic liquid
        सैनिटरी पैड | Sanitary pads
        बेबी डायपर | Baby diapers
        गले की गोलियां | Cough drops`),
      group('puja', 'पूजा सामग्री', 'Puja items', `
        अगरबत्ती | Agarbatti
        धूप | Dhoop
        हवन सामग्री | Hawan samagri
        कपूर | Kapoor (camphor)
        जोत बत्ती | Jyot batti (diya wicks)
        पूजा घी | Puja ghee
        दीपक का तेल | Lamp oil
        गूगल | Guggal
        चंदन बूरा | Chandan powder
        कलावा | Kalawa
        माचिस | Matches`),
      group('household', 'घर का सामान', 'Household goods', `
        स्टील के बर्तन | Steel utensils
        एल्युमिनियम के बर्तन | Aluminium utensils
        पीतल के बर्तन | Brass utensils
        कड़ाही | Kadhai
        तवा | Tawa
        चिमटा | Chimta (tongs)
        चकला-बेलन | Chakla belan
        प्रेशर कुकर | Pressure cooker
        गैस चूल्हा | Gas stove
        छलनी | Chhanni (sieve)
        गिलास और जग | Glasses and jugs
        बाल्टी (लोहे और प्लास्टिक की) | Buckets (iron and plastic)
        मग, टब और गागर | Mugs, tubs and gagar
        डस्टबिन | Dustbin
        प्लास्टिक स्टूल | Plastic stool
        गमले | Planters (gamla)
        टोकरा | Tokra (basket)
        पेपर प्लेट | Paper plates
        डूने | Paper doona (bowls)
        पेपर नैपकिन और बैग | Paper napkins and bags
        कंबल | Blankets
        चादर | Bed sheets
        तौलिया | Towels
        दरी | Dari (floor mat)
        शॉल और लोई | Shawls and loi
        धोती और सूती कपड़ा | Dhoti and cotton cloth
        धागा और निवार | Thread and niwar
        रस्सी और सुतली | Rope and twine
        छाता | Umbrella
        चलने की छड़ी | Walking stick
        LED बल्ब और बैटन | LED bulbs and battens
        इमरजेंसी बल्ब | Emergency bulb
        बैटरी सेल | Battery cells`),
    ],
  },
  {
    id: 'cattle-feed', hi: 'पशु आहार', en: 'Cattle feed',
    groups: [
      group('khal', 'खल और बिनौला', 'Khal and binola', `
        बिनौला खल | Khal binola (cottonseed cake)
        सरसों खल | Sarson khal (mustard cake)
        बिनौला | Binola (cotton seed)
        तारामीरा साबुत | Taramira, whole
        तारामीरा पिसा | Taramira, ground`),
      group('chokar', 'चोकर और चूरी', 'Chokar and churi', `
        गेहूं का चोकर | Chokar (wheat bran)
        चना चूरी | Chana churi (broken chickpea feed)
        चना छिलका | Chana chilka (chickpea husk)
        सोयाबीन चूरी | Soyabean churi
        जौ का दड़ा | Jau darar (crushed barley)
        मक्की | Makki (maize)
        बाजरा | Bajra`),
      group('ready-feed', 'तैयार पशु आहार', 'Ready-made cattle feed', `
        दाना (पेलेट) पशु आहार | Cattle feed pellets
        मैश पशु आहार | Mash cattle feed
        भैंस का आहार | Buffalo feed
        सूखे पशु का आहार | Dry-cow feed
        ब्याने के समय का आहार | Transition feed (around calving)
        प्रोटीन सप्लीमेंट | Protein supplement`),
      group('calf-feed', 'बछड़े और बछिया का आहार', 'Calf and heifer feed', `
        बछड़ा स्टार्टर | Calf starter
        बछड़ा ग्रोअर | Calf grower
        बछिया का आहार | Heifer feed
        गाभिन बछिया का आहार | Pregnant heifer feed`),
      group('goat-poultry', 'भेड़-बकरी और मुर्गी दाना', 'Goat, sheep and poultry feed', `
        भेड़-बकरी का आहार | Goat and sheep feed
        चूज़ों का दाना | Chick crumbs
        मुर्गी प्री-स्टार्टर | Poultry pre-starter
        मुर्गी ग्रोअर | Poultry grower crumbs
        मुर्गी फ़िनिशर | Poultry finisher crumbs
        लेयर मुर्गी दाना | Layer feed`),
      group('animal-shakkar', 'पशुओं के लिए शक्कर', 'Shakkar for animals', `
        देसी शक्कर (पशुओं के लिए) | Desi shakkar (for animals only)
        लाल शक्कर (पशुओं के लिए) | Red sugar (for cattle feed)`),
      group('fodder-seed', 'चारे के बीज', 'Fodder seeds', `
        चरी (ज्वार) का बीज | Chari seed (jowar)
        जवी (जई) का बीज | Jawi seed (oats)`),
      group('animal-goods', 'पशुओं का सामान', 'For your animals', `
        सांकल | Sangal (chain)
        रस्से | Ropes
        कुत्ते की चेन | Dog chain`),
    ],
  },
  {
    id: 'structural-steel', hi: 'स्ट्रक्चरल स्टील', en: 'Structural steel',
    groups: [
      group('sections', 'एंगल, चैनल और गार्डर', 'Angles, channels and girders', `
        एंगल | Angles
        चैनल | Channels
        गार्डर (जॉइस्ट) | Girders (joists)
        चौकोर बार | Square bars
        पत्ती | Flat bars (patti)
        बेल पत्ती और सेक्शन | Bail patti and sections
        लोहे की प्लेट | Steel plates
        एम.एस. / सी.आर. शीट | MS and CR sheets`),
      group('pipes', 'लोहे के पाइप', 'Steel pipes', `
        ई.आर.डब्ल्यू. पाइप | ERW pipes
        जी.आई. पाइप | GI pipes
        स्टेनलेस स्टील पाइप | Stainless steel pipes`),
      group('roofing', 'छत की चादरें', 'Roofing sheets', `
        प्रोफ़ाइल शीट (8, 10, 12, 14, 16 फुट) | Profile sheets (8, 10, 12, 14, 16 ft)
        रंगीन चादर | Coloured roofing sheets
        जी.सी. चादर | GC sheets (corrugated)
        जी.पी. सादी चादर | GP plain sheets
        जी.आई. कॉइल | GI coil
        पॉलीकार्बोनेट शीट | Polycarbonate sheets
        फ़ाइबर शीट | Fibre sheets
        रिज और झालर | Ridge and jhalar fittings`),
      group('wire-mesh', 'जाली और तार', 'Mesh and wire', `
        वेल्डेड जाली | Welded wire mesh
        तार की जाली | Wire netting
        चेन लिंक जाली | Chain-link fencing
        कांटेदार तार | Barbed wire
        जी.आई. तार | GI wire
        स्टील तार | Steel wire`),
      group('gates', 'गेट और ग्रिल', 'Gates and grills', `
        गेट ग्रिल | Gate grills
        गेट और ग्रिल के पार्ट | Gate and grill parts`),
      group('welding', 'वेल्डिंग, कटिंग और पेंच', 'Welding, cutting and fixing', `
        वेल्डिंग रॉड | Welding rods
        कटिंग व्हील | Cutting wheels
        ग्राइंडिंग व्हील | Grinding wheels
        सेल्फ़ ड्रिलिंग स्क्रू | Self-drilling screws
        नट-बोल्ट | Nuts and bolts
        बॉक्स बोल्ट | Box bolts`),
    ],
  },
  {
    id: 'building-material', hi: 'सीमेंट, सरिया और हार्डवेयर', en: 'Cement, TMT bars and hardware',
    groups: [
      group('cement-tmt', 'सीमेंट और सरिया', 'Cement and TMT bars', `
        सीमेंट (PPC) | Cement (PPC)
        सीमेंट (OPC 43) | Cement (OPC 43)
        TMT सरिया | TMT bars (sariya)
        बांधने का तार | Binding wire
        कवर ब्लॉक | Cover blocks
        वॉटरप्रूफ़िंग लिक्विड | Waterproofing liquid`),
      group('water', 'पानी की टंकी और पाइप', 'Water tanks and pipes', `
        पानी की टंकी (500, 1000, 2000 लीटर) | Water tanks (500, 1000, 2000 litres)
        टंकी का बेस | Tank base
        पी.वी.सी. पाइप | PVC pipes
        एल्बो | Elbows
        टी | Tees
        सॉकेट | Sockets
        रिड्यूसर | Reducers
        एंड कैप | End caps
        पाइप क्लैंप | Pipe clamps
        पाइप जोड़ने का सॉल्वेंट | Solvent cement
        गार्डन पाइप | Garden pipe`),
      group('tools', 'औज़ार', 'Tools', `
        तसला (लोहे का और PVC) | Tasla (iron and PVC)
        बेलचा | Belcha (shovel)
        कस्सी | Kassi (spade)
        कुदाल | Kudal
        गैंती | Gainti (pickaxe)
        लकड़ी का दस्ता | Wooden handles
        हथौड़ा | Hammer
        आरी और ब्लेड | Saws and blades
        मार्बल ब्लेड | Marble blades
        नापने का फीता (3 और 5 मीटर) | Measuring tape (3 m and 5 m)
        तार ब्रश | Wire brush
        लाइन डोरी | Mason's line`),
      group('hardware', 'दरवाज़े-खिड़की का सामान', 'Door and window hardware', `
        कब्ज़े | Hinges
        टावर बोल्ट | Tower bolts
        एल्ड्रॉप | Aldrops
        हैंडल | Handles
        ताले | Padlocks
        डोर स्टॉपर | Door stoppers
        दरवाज़े का स्प्रिंग | Door springs
        पर्दे की फ़िटिंग | Curtain fittings
        पेंच | Screws
        कील | Nails
        सीलेंट | Sealant
        लोहे का चैम्बर कवर | Iron chamber cover`),
      group('boards', 'प्लाई और बोर्ड', 'Plywood and boards', `
        प्लाईवुड | Plywood
        शटरिंग प्लाई | Film-faced (shuttering) ply
        बोर्ड (19 mm) | Board (19 mm)
        लकड़ी का गोंद | Wood adhesive`),
      group('covers', 'तिरपाल और नेट', 'Tarpaulin and net', `
        तिरपाल | Tarpaulin
        ग्रीन नेट | Green shade net`),
    ],
  },
];

export const category = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;
export const count = (c: Category) => c.groups.reduce((n, g) => n + g.items.length, 0);
