import {ROUTES} from './routes.js';
export const tabs={
'Airport transfer':['Plane',['Route|Other,'+Object.keys(ROUTES),'Pickup','Drop-off','Date and time|datetime-local','Vehicle|Saloon,SUV,Van,Coach','Passengers|number','Bags|number']],
'Events':['Heart',['Event|Wedding,Corporate event,Private function,Celebration','Venue','Date and time|datetime-local','Vehicle|Saloon,SUV,Van,Coach','Guests|number']],
'City tours':['Map',['Purpose|Business meetings,Sightseeing,Shopping','Pickup','Date and time|datetime-local','Hours needed|number','Passengers|number']],
'Delivery':['Package',['Item|Documents,Parcel,Confidential item','Collect from','Deliver to','Pickup date and time|datetime-local']],
'Car hire':['Car',['Vehicle|Saloon,SUV,Van,Coach','Pickup','Start date|date','End date|date','Passengers|number']]};
