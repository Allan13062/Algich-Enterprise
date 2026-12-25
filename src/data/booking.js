import {ROUTES} from './routes.js';
export const tabs={Flights:['Plane',['Trip|Return,One way','From','To','Departure|date','Return|date','Passengers|number']],
Hotels:['Hotel',['Destination or park','Check-in|date','Check-out|date','Rooms|number','Guests|number']],
Freight:['Truck',['Cargo mode|Air,Sea,Road','Origin','Destination','Weight (kg)|number']],
Transfers:['Car',['Route|Other,'+Object.keys(ROUTES),'Pickup','Drop-off','Date and time|datetime-local','Vehicle|Saloon,SUV,Van,Coach','Passengers|number','Bags|number']],
Safaris:['Map',['Tour|Maasai Mara,Coast and Mombasa,Mount Kenya,Corporate retreat','Travel date|date','Travellers|number']]};
