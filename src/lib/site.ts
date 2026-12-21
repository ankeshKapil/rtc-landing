import type { Lang } from '../data/products';

export const SHOP = {
  name: 'Roop Trading Company', nameHi: 'रूप ट्रेडिंग कंपनी',
  call: '+918219838485', callShown: '82198 38485', chat: '917018657685', chatShown: '70186 57685', email: 'rooptrading85@gmail.com',
  map: 'https://maps.app.goo.gl/A8msFzUcKAcdsMK9A', lat: 31.7167971, lng: 76.5084104,
  address: { en: 'Chowki Jamwalan, SH-39, Hamirpur, Himachal Pradesh 177020', hi: 'चौकी जमवालां, SH-39, हमीरपुर, हिमाचल प्रदेश 177020' },
  hours: { en: 'Open every day, 9 am to 7 pm', hi: 'रोज़ खुला, सुबह 9 से शाम 7 बजे तक' },
};

/** Link to a page in the given language. The dham list is one Hindi page for everyone. */
export const to = (lang: Lang, page = '', hash = '') => {
  const at = page.replace(/^\/|\/$/g, '');
  return `${lang === 'hi' && at !== 'dham-list' ? '/hi' : ''}/${at ? at + '/' : ''}${hash}`;
};
export const langPaths = () => [{ params: { lang: undefined }, props: { lang: 'en' as Lang } }, { params: { lang: 'hi' }, props: { lang: 'hi' as Lang } }];
export const whatsapp = (text: string) => `https://wa.me/${SHOP.chat}?text=${encodeURIComponent(text)}`;
export const askAbout = (lang: Lang, what: string) => whatsapp(lang === 'hi' ? `नमस्ते, मुझे ${what} के बारे में पूछना है।` : `Hello, I want to ask about ${what}.`);
