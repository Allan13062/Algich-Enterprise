export default function Dialog({title,onClose,children}){
 return <div className="fixed inset-0 z-30 bg-black/60 grid place-items-center p-4" onClick={onClose}>
  <div role="dialog" aria-modal="true" aria-label={title} className="bg-white text-navy rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto border-t-4 border-sun" onClick={e=>e.stopPropagation()}>
   <div className="flex justify-between items-center mb-4"><h3 className="font-head text-xl font-semibold">{title}</h3><button aria-label="Close" className="text-2xl px-2" onClick={onClose}>×</button></div>
   {children}
  </div></div>;
}
