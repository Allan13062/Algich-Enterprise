export default function NavLinks({pick,onNavigate}){
 const nav=[['Home','top'],['Flights',null,'Flights'],['Hotels',null,'Hotels'],['Transport & Logistics',null,'Freight'],['Taxi & Transfers',null,'Transfers'],['Tours','tours'],['About','about'],['Track Booking','track']];
 return nav.map(([n,h,t])=><button key={n} className="text-left hover:text-sun font-medium text-sm" onClick={()=>{onNavigate?.();t?pick(t):document.getElementById(h).scrollIntoView()}}>{n}</button>);
}
