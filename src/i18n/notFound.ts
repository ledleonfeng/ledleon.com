import type { Lang } from './routes';

/* The 404 page is the one page Cloudflare serves for every language of the site, so it is built in
   English and re-labelled in the browser once the first path segment says which language the
   visitor was reading. Only two sentences need writing per language; everything else on the page
   (product ranges, enquiry, search, series names) already exists in all 24 languages, and reusing
   those keeps the wording identical to the rest of the site instead of inventing a second voice
   for the error page. */
type Dict = { h1: string; body: string };

export const nfUi: Record<Lang, Dict> = {
  en: {
    h1: 'This page isn’t here.',
    body: 'The link may be an old address, or a model code we no longer list. Start from a product range, or send the model code and we will confirm it.',
  },
  zh: {
    h1: '这个页面不在这里。',
    body: '链接可能指向旧地址，也可能是我们已经停列的型号。可以先从产品系列进入，或者把型号发给我们确认。',
  },
  'zh-TW': {
    h1: '這個頁面不在這裡。',
    body: '連結可能指向舊網址，也可能是我們已經停售的型號。可以先從產品系列進入，或把型號寄給我們確認。',
  },
  ar: {
    h1: 'هذه الصفحة غير موجودة.',
    body: 'قد يكون الرابط عنوانًا قديمًا، أو رمز طراز لم نعد ندرجه. ابدأ من إحدى مجموعات المنتجات، أو أرسل رمز الطراز ونؤكّده لك.',
  },
  es: {
    h1: 'Esta página no está aquí.',
    body: 'Puede que el enlace apunte a una dirección antigua o a un modelo que ya no ofrecemos. Empieza por una serie de producto, o envíanos el código del modelo y lo confirmamos.',
  },
  ru: {
    h1: 'Такой страницы здесь нет.',
    body: 'Возможно, ссылка ведёт на старый адрес или на модель, которую мы больше не поставляем. Начните с серии изделий или пришлите код модели — мы его подтвердим.',
  },
  de: {
    h1: 'Diese Seite gibt es hier nicht.',
    body: 'Der Link zeigt vielleicht auf eine alte Adresse oder auf ein Modell, das wir nicht mehr führen. Beginnen Sie bei einer Produktserie, oder senden Sie uns den Modellcode — wir bestätigen ihn.',
  },
  fr: {
    h1: 'Cette page n’est pas ici.',
    body: 'Le lien mène peut-être à une ancienne adresse, ou à un modèle que nous ne proposons plus. Repartez d’une série de produits, ou envoyez-nous la référence : nous la confirmons.',
  },
  it: {
    h1: 'Questa pagina non è qui.',
    body: 'Il link porta forse a un indirizzo vecchio o a un modello che non trattiamo più. Riparti da una serie di prodotto, oppure inviaci il codice del modello e lo confermiamo.',
  },
  ja: {
    h1: 'このページはここにありません。',
    body: 'リンクが古いアドレスか、取扱いを終えた型番の可能性があります。製品シリーズから探すか、型番をお送りいただければ確認します。',
  },
  ko: {
    h1: '이 페이지는 여기에 없습니다.',
    body: '링크가 예전 주소이거나, 더 이상 취급하지 않는 모델 코드일 수 있습니다. 제품 시리즈에서 다시 찾아보시거나 모델 코드를 보내 주시면 확인해 드립니다.',
  },
  pt: {
    h1: 'Esta página não está aqui.',
    body: 'O link pode apontar para um endereço antigo ou para um modelo que já não fornecemos. Comece por uma série de produto, ou envie-nos o código do modelo e confirmamos.',
  },
  vi: {
    h1: 'Trang này không ở đây.',
    body: 'Đường dẫn có thể là địa chỉ cũ, hoặc mã model chúng tôi đã ngừng cung cấp. Hãy bắt đầu từ một dòng sản phẩm, hoặc gửi mã model để chúng tôi xác nhận.',
  },
  id: {
    h1: 'Halaman ini tidak ada di sini.',
    body: 'Tautan mungkin alamat lama, atau kode model yang sudah tidak kami sediakan. Mulai dari salah satu seri produk, atau kirim kode model dan kami konfirmasi.',
  },
  th: {
    h1: 'ไม่พบหน้านี้',
    body: 'ลิงก์อาจเป็นที่อยู่เก่า หรือเป็นรหัสรุ่นที่เราเลิกจำหน่ายแล้ว เริ่มจากซีรีส์สินค้า หรือส่งรหัสรุ่นมา แล้วเราจะยืนยันให้',
  },
  hi: {
    h1: 'यह पेज यहाँ नहीं है।',
    body: 'हो सकता है लिंक पुराना पता हो, या ऐसा मॉडल कोड जो अब हमारी सूची में नहीं है। किसी उत्पाद सीरीज़ से शुरू करें, या मॉडल कोड भेजें — हम उसे कन्फ़र्म कर देंगे।',
  },
  tr: {
    h1: 'Bu sayfa burada değil.',
    body: 'Bağlantı eski bir adrese ya da artık listelemediğimiz bir model koduna gidiyor olabilir. Bir ürün serisinden başlayın veya model kodunu gönderin, teyit edelim.',
  },
  ms: {
    h1: 'Halaman ini tiada di sini.',
    body: 'Pautan mungkin alamat lama, atau kod model yang tidak lagi kami sediakan. Mulakan dengan salah satu siri produk, atau hantar kod model dan kami sahkan.',
  },
  nl: {
    h1: 'Deze pagina staat hier niet.',
    body: 'De link wijst misschien naar een oud adres, of naar een model dat we niet meer voeren. Begin bij een productserie, of stuur ons de modelcode — dan bevestigen we die.',
  },
  pl: {
    h1: 'Tej strony tu nie ma.',
    body: 'Link może prowadzić do starego adresu albo do modelu, którego już nie oferujemy. Zacznij od serii produktów lub prześlij nam kod modelu — potwierdzimy go.',
  },
  cs: {
    h1: 'Tato stránka tu není.',
    body: 'Odkaz může mířit na starou adresu nebo na model, který už nenabízíme. Začněte u některé produktové řady, nebo nám pošlete kód modelu a my ho potvrdíme.',
  },
  ro: {
    h1: 'Această pagină nu este aici.',
    body: 'Linkul poate duce la o adresă veche sau la un model pe care nu îl mai livrăm. Începeți de la o serie de produse sau trimiteți-ne codul modelului și îl confirmăm.',
  },
  he: {
    h1: 'הדף הזה לא נמצא כאן.',
    body: 'ייתכן שהקישור מוביל לכתובת ישנה, או לדגם שכבר אינו במלאי שלנו. אפשר להתחיל מאחת מסדרות המוצרים, או לשלוח לנו את קוד הדגם ונאשר אותו.',
  },
  el: {
    h1: 'Αυτή η σελίδα δεν βρίσκεται εδώ.',
    body: 'Ο σύνδεσμος μπορεί να οδηγεί σε παλιά διεύθυνση ή σε κωδικό μοντέλου που δεν διαθέτουμε πλέον. Ξεκινήστε από μια σειρά προϊόντων ή στείλτε μας τον κωδικό και θα τον επιβεβαιώσουμε.',
  },
};

export function nf(lang: Lang, key: keyof Dict): string {
  return nfUi[lang]?.[key] ?? nfUi.en[key];
}
