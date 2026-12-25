import {Plane, Hotel, Truck, Car, Map as MapIcon, Ship, Package, Menu, Smartphone, CreditCard, Wallet, Landmark, BadgeCheck, MapPin, Phone, Globe, Facebook, Instagram, Linkedin, Twitter, Sun, Palmtree} from 'lucide-react';

const icons = {Plane, Hotel, Truck, Car, Map: MapIcon, Ship, Package, Menu, Smartphone, CreditCard, Wallet, Landmark, BadgeCheck, MapPin, Phone, Globe, Facebook, Instagram, Linkedin, Twitter, Sun, Palmtree};

export default function I({n,...p}){const C=icons[n];return C?<C size={22} {...p}/>:null}
