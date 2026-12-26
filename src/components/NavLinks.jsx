export default function NavLinks({pick,onNavigate}){
 const nav=[['Home','top'],['Travel',null,'Travel'],['Hotels',null,'Hotel booking'],['Airport transfers',null,'Airport transfer'],['City tours',null,'City tours'],['Deliveries',null,'Delivery'],['Car hire',null,'Car hire'],['About','about'],['My bookings','track']];
 return nav.map(([n,h,t])=><button key={n} className="text-left hover:text-sun font-medium text-sm" onClick={()=>{onNavigate?.();t?pick(t):document.getElementById(h).scrollIntoView()}}>{n}</button>);
}
