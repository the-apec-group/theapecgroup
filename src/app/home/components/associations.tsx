// data/associations.ts

export interface Association {
  src: string;
  alt: string;
  link: string;
  code: string;
  name: string;
  standing: string;
  region: string;
}

export const associations: Association[] = [
  {
    code: "PEI",
    name: "Petroleum Equipment Institute",
    standing: "Active Contractor / Installer Member",
    region: "National & Regional (GA / TX)",
    src: "/associations/PEI.webp",
    alt: "Petroleum Equipment Institute (PEI) Logo",
    link: "https://www.pei.org/",
  },
  {
    code: "GACS",
    name: "Georgia Association of Convenience Stores",
    standing: "Allied Vendor & Certified Contractor",
    region: "Georgia Statewide",
    src: "/associations/GACS.webp",
    alt: "Georgia Association of Convenience Stores (GACS) Logo",
    link: "https://www.gacs.com/",
  },
  {
    code: "GHRA",
    name: "Greater Houston Retailers Cooperative Association",
    standing: "Preferred Petroleum Equipment Partner",
    region: "Greater Houston & Southeast Texas",
    src: "/associations/GHRA.webp",
    alt: "Greater Houston Retailers Cooperative Association (GHRA) Logo",
    link: "https://www.ghraonline.com/",
  },
  {
    code: "TFFA",
    name: "Texas Food & Fuel Association",
    standing: "Commercial Petroleum Contractor Member",
    region: "Texas Statewide",
    src: "/associations/TFFA.webp",
    alt: "Texas Food & Fuel Association (TFFA) Logo",
    link: "https://www.tffa.com/",
  },
  {
    code: "ARA",
    name: "Atlanta Retailers Association",
    standing: "Preferred Petroleum Equipment & Service Vendor",
    region: "Metropolitan Atlanta & North Georgia",
    src: "/associations/ARA.webp",
    alt: "Atlanta Retailers Association (ARA) Logo",
    link: "https://www.araonline.us/",
  },
  {
    code: "GOA",
    name: "Georgia Oilmen's Association",
    standing: "Industry Associate Member",
    region: "Georgia Statewide",
    src: "/associations/GOA.webp",
    alt: "Georgia Oilmen's Association (GOA) Logo",
    link: "https://www.georgiaoilmensassoc.com/",
  },
  {
    code: "GTECA",
    name: "Georgia Tank & Environmental Contractors Association",
    standing: "Certified Tank Installation & Remediation Member",
    region: "Georgia Statewide",
    src: "/associations/GTEC.webp",
    alt: "Georgia Tank & Environmental Contractors Association (GTECA) Logo",
    link: "https://gteca.com/",
  },
];

