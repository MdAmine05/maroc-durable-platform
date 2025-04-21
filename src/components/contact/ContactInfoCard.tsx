
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

const info = [
  {
    icon: MapPin,
    label: "Adresse",
    value: "123 Avenue Mohammed V, Rabat, Maroc"
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contact@fmdd.org",
    href: "mailto:contact@fmdd.org"
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+212 5XX-XXXXXX"
  },
  {
    icon: null,
    label: "Horaires",
    value: "Lun.–Ven. 9h–17h"
  }
];

const ContactInfoCard = () => (
  <Card className="shadow-md bg-brand-blue/5">
    <CardContent className="px-6 py-6">
      <h3 className="text-blue-900 font-bold mb-4 text-lg">Coordonnées</h3>
      <ul className="flex flex-col gap-4">
        {info.map((itm, i) => (
          <li className="flex items-start gap-3" key={itm.label}>
            {itm.icon && (
              <span className="bg-brand-teal/20 rounded-full p-2 flex items-center justify-center">
                <itm.icon size={20} className="text-brand-blue" />
              </span>
            )}
            <div className="flex-1">
              <div className="text-sm font-medium text-brand-blue">{itm.label}</div>
              {itm.href ? (
                <a href={itm.href} className="block text-sm text-brand-teal hover:underline break-all">{itm.value}</a>
              ) : (
                <div className="text-sm text-blue-900/85">{itm.value}</div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export default ContactInfoCard;
