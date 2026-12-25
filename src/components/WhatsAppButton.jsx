export const waLink = (text,phone='254717166551') =>
  'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);

export default function WhatsAppButton(){
  return <a href={waLink('Hello Algich Enterprise, I would like to make a booking.')}
    target="_blank" rel="noreferrer"
    className="fixed right-4 bottom-4 z-20 rounded-full px-5 py-3 font-semibold text-white shadow-lg"
    style={{background:'#0B6E4F'}}>WhatsApp us</a>;
}
