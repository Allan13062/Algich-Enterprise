import {ROUTES} from './routes.js';
export const tabs={
'Travel':['Map',['Vehicle type|Saloon,SUV,Van,Coach','Number of vehicles|number','From','Destination','Travel date|date','Travellers|number']],
'Hotel booking':['Hotel',['Town or area','Check-in date|date','Check-out date|date','Rooms|number','Guests|number']],
'Airport transfer':['Plane',['Route|Other,'+Object.keys(ROUTES),'Pickup','Drop-off','Date and time|datetime-local','Vehicle|Saloon,SUV,Van,Coach','Passengers|number','Bags|number']],
'City tours':['Hotel',['Purpose|Business meetings,Sightseeing,Shopping','Pickup','Date and time|datetime-local','Hours needed|number','Passengers|number']],
'Delivery':['Package',['Item|Documents,Parcel,Confidential item','Collect from','Deliver to','Pickup date and time|datetime-local']],
'Car hire':['Car',['Vehicle|Saloon,SUV,Van,Coach','Pickup','Start date|date','End date|date','Passengers|number']]};
