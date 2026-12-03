import {
  address,
  company,
  datatype,
  internet,
  lorem,
  random,
} from "faker/locale/en_US";

import { randomDate } from "./utils";
import { defaultCompanySectors } from "../../../root/defaultConfiguration";
import type { Company, RAFile } from "../../../types";
import type { Db } from "./types";

const sizes = [1, 10, 50, 250, 500];

const regex = /\W+/;

const uaeLocations = [
  { city: "Dubai", area: "Business Bay", zip: "00000" },
  { city: "Dubai", area: "Dubai Marina", zip: "00000" },
  { city: "Dubai", area: "DIFC", zip: "00000" },
  { city: "Dubai", area: "Downtown Dubai", zip: "00000" },
  { city: "Dubai", area: "Jebel Ali Free Zone (JAFZA)", zip: "00000" },
  { city: "Dubai", area: "Dubai Silicon Oasis", zip: "00000" },
  { city: "Dubai", area: "Al Quoz Industrial Area", zip: "00000" },
  { city: "Dubai", area: "Deira", zip: "00000" },
  { city: "Abu Dhabi", area: "Al Maryah Island", zip: "00000" },
  { city: "Sharjah", area: "SAIF Zone", zip: "00000" },
  { city: "Ajman", area: "Ajman Free Zone", zip: "00000" },
  { city: "Ras Al Khaimah", area: "RAKEZ", zip: "00000" },
];

const uaeSuffixes = [
  "LLC",
  "FZE",
  "FZ-LLC",
  "General Trading LLC",
  "DMCC",
  "Group",
];

export const generateCompanies = (db: Db, size = 55): Required<Company>[] => {
  return Array.from(Array(size).keys()).map((id) => {
    const name = `${company.companyName().replace(/,? (LLC|Inc|Group|and Sons)$/, "")} ${random.arrayElement(uaeSuffixes)}`;
    const location = random.arrayElement(uaeLocations);
    return {
      id,
      name: name,
      logo: {
        title: lorem.text(1),
        src: `https://marmelab.com/react-admin-crm/logos/${id}.png`,
      } as RAFile,
      sector: random.arrayElement(defaultCompanySectors).value,
      size: random.arrayElement(sizes) as 1 | 10 | 50 | 250 | 500,
      linkedin_url: `https://www.linkedin.com/company/${name
        .toLowerCase()
        .replace(regex, "_")}`,
      website: internet.url(),
      phone_number: `+971 ${random.arrayElement(["4", "50", "52", "55", "56"])} ${datatype.number({ min: 100, max: 999 })} ${datatype.number({ min: 1000, max: 9999 })}`,
      address: `${address.streetAddress()}, ${location.area}`,
      zipcode: location.zip,
      city: location.city,
      state_abbr:
        location.city === "Dubai"
          ? "DXB"
          : location.city === "Abu Dhabi"
            ? "AUH"
            : location.city === "Sharjah"
              ? "SHJ"
              : location.city === "Ajman"
                ? "AJM"
                : "RAK",
      nb_contacts: 0,
      nb_deals: 0,
      // at least 1/3rd of companies for Jane Doe
      sales_id: datatype.number(2) === 0 ? 0 : random.arrayElement(db.sales).id,
      created_at: randomDate().toISOString(),
      description: lorem.paragraph(),
      revenue: random.arrayElement(["AED 1M", "AED 10M", "AED 100M", "AED 1B"]),
      tax_identifier: `100${datatype.number({ min: 100000000000, max: 999999999999 })}`, // UAE TRN (15 digits)
      country: "United Arab Emirates",
      context_links: [],
    };
  });
};
