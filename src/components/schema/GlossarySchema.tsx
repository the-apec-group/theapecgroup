import SchemaMarkup from "./SchemaMarkup";

export interface GlossaryTerm {
  slug: string;
  acronym: string;
  term: string;
  category: "Storage Tanks & Piping" | "Environmental Regulations" | "Monitoring & Testing" | "Electrical & Construction";
  definition: string;
  standards: string[];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    slug: "underground-storage-tank-ust",
    acronym: "UST",
    term: "Underground Storage Tank",
    category: "Storage Tanks & Piping",
    definition:
      "An underground storage tank (UST) is a tank and connected underground piping with at least 10 percent of its combined volume buried beneath the ground surface. USTs store petroleum fuels and hazardous substances under federal EPA 40 CFR Part 280, Georgia EPD, and Texas TCEQ Chapter 334 standards.",
    standards: ["EPA 40 CFR Part 280", "PEI RP100", "TCEQ 30 TAC 334"],
  },
  {
    slug: "aboveground-storage-tank-ast",
    acronym: "AST",
    term: "Aboveground Storage Tank",
    category: "Storage Tanks & Piping",
    definition:
      "An aboveground storage tank (AST) is a stationary container situated above the soil grade used for bulk storage of motor fuels, aviation fuel, and industrial lubricants. AST installations must comply with EPA SPCC regulations under 40 CFR Part 112 and NFPA 30/30A flammable liquid fire codes.",
    standards: ["EPA 40 CFR Part 112", "NFPA 30", "NFPA 30A"],
  },
  {
    slug: "ul-142-vs-ul-2085",
    acronym: "UL 142 vs. UL 2085",
    term: "UL 142 vs. UL 2085 Tank Standards",
    category: "Storage Tanks & Piping",
    definition:
      "UL 142 designates the safety standard for steel aboveground tanks storing flammable liquids with standard atmospheric venting, whereas UL 2085 certifies protected aboveground tanks featuring a 2-hour furnace fire endurance rating, projectile resistance, and vehicle impact protection for reduced setback requirements.",
    standards: ["Underwriters Laboratories (UL)", "NFPA 30"],
  },
  {
    slug: "fireguard-vs-flameshield",
    acronym: "Fireguard® vs. Flameshield®",
    term: "Fireguard® vs. Flameshield® Tanks",
    category: "Storage Tanks & Piping",
    definition:
      "Fireguard® is a thermally insulated, double-wall AST certified to UL 2085 with 2-hour fire endurance and ballistic impact resistance. Flameshield® is a UL 142 double-wall steel tank engineered with a 2-hour fire test certification for applications where ballistics protection is not mandated by the local AHJ.",
    standards: ["Steel Tank Institute (STI)", "UL 2085", "UL 142"],
  },
  {
    slug: "secondary-containment-interstitial-monitoring",
    acronym: "Secondary Containment",
    term: "Secondary Containment & Interstitial Monitoring",
    category: "Storage Tanks & Piping",
    definition:
      "Secondary containment provides a liquid-tight outer barrier surrounding the primary tank or pressurized piping. Interstitial monitoring continuously inspects the annular space between walls using vacuum, hydrostatic fluid, or electronic liquid sensors to detect breaches before fuel escapes into the surrounding environment.",
    standards: ["EPA 40 CFR 280.20", "PEI RP1200"],
  },
  {
    slug: "containment-sumps-udc-stp",
    acronym: "Sumps (UDC & STP)",
    term: "Under-Dispenser Containment & Submersible Turbine Pump Sumps",
    category: "Storage Tanks & Piping",
    definition:
      "Containment sumps are liquid-tight molded fiberglass or polyethylene enclosures placed beneath fuel dispensers (UDC) and above underground tank manways (STP). They prevent piping leaks, loose fittings, or dispenser drips from contaminating backfill soils and require periodic hydrostatic triennial tightness testing under PEI RP1200.",
    standards: ["PEI RP1200", "EPA 2015 UST Regulation"],
  },
  {
    slug: "epa-40-cfr-part-280",
    acronym: "EPA 40 CFR 280",
    term: "EPA 40 CFR Part 280 Federal UST Regulations",
    category: "Environmental Regulations",
    definition:
      "EPA 40 CFR Part 280 establishes federal technical standards and corrective action requirements for all owners and operators of underground storage tank systems. Directives mandate secondary containment, monthly walk-through inspections, annual release detection testing, overfill prevention device verification, and financial responsibility demonstration.",
    standards: ["Environmental Protection Agency (EPA)"],
  },
  {
    slug: "tceq-title-30-tac-chapter-334",
    acronym: "TCEQ Chapter 334",
    term: "TCEQ Title 30 TAC Chapter 334 Regulations",
    category: "Environmental Regulations",
    definition:
      "Texas Commission on Environmental Quality (TCEQ) Title 30 Texas Administrative Code (TAC) Chapter 334 governs the registration, design, construction, operation, release detection, and closure of underground and aboveground storage tanks in Texas, including mandatory Stage I vapor recovery certifications and licensed UST contractor oversight.",
    standards: ["State of Texas TCEQ", "TAC Title 30 §334"],
  },
  {
    slug: "georgia-epd-rules-chapter-391-3-15",
    acronym: "GA EPD Chapter 391-3-15",
    term: "Georgia EPD Rules for Underground Storage Tanks",
    category: "Environmental Regulations",
    definition:
      "Georgia Department of Natural Resources Environmental Protection Division (EPD) Rules Chapter 391-3-15 regulates petroleum USTs across Georgia. Rules mandate Class A, B, and C certified operator training, triennial cathodic protection surveys, groundwater monitoring, and strict reporting protocols for suspected releases within 24 hours.",
    standards: ["Georgia EPD", "Ga. Comp. R. & Regs. 391-3-15"],
  },
  {
    slug: "spcc-plan-spill-prevention",
    acronym: "SPCC Plan",
    term: "Spill Prevention, Control, and Countermeasure Plan",
    category: "Environmental Regulations",
    definition:
      "A Spill Prevention, Control, and Countermeasure (SPCC) plan is an EPA-mandated document (40 CFR Part 112) for facilities storing over 1,320 gallons of petroleum aboveground. The plan details physical containment structures, drainage controls, routine inspection logs, and emergency response procedures to prevent oil discharges into navigable waters.",
    standards: ["EPA 40 CFR Part 112", "Clean Water Act"],
  },
  {
    slug: "stage-i-vapor-recovery",
    acronym: "Stage I VR",
    term: "Stage I Vapor Recovery",
    category: "Environmental Regulations",
    definition:
      "Stage I vapor recovery captures hydrocarbon vapors displaced from underground fuel storage tanks when bulk fuel tanker delivery trucks unload gasoline. The displaced vapors are routed back into the tanker's vapor space through dedicated vapor-return hoses, preventing atmospheric VOC emissions.",
    standards: ["EPA Method 27", "CARB Standards", "TCEQ Chapter 115"],
  },
  {
    slug: "stage-ii-vapor-recovery-decommissioning",
    acronym: "Stage II VR",
    term: "Stage II Vapor Recovery & Decommissioning",
    category: "Environmental Regulations",
    definition:
      "Stage II vapor recovery captured fuel vapors during customer vehicle refueling through special vacuum-assist dispenser nozzles. As modern vehicles adopted Onboard Refueling Vapor Recovery (ORVR) canisters, EPA and state agencies authorized decommissioning of Stage II systems according to PEI RP500 guidelines.",
    standards: ["PEI RP500", "EPA ORVR Rule", "Georgia EPD / TCEQ"],
  },
  {
    slug: "automatic-tank-gauge-atg",
    acronym: "ATG",
    term: "Automatic Tank Gauge System",
    category: "Monitoring & Testing",
    definition:
      "An Automatic Tank Gauge (ATG) is an electronic monitoring system (e.g., Veeder-Root TLS-450PLUS) connected to magnetostrictive in-tank probes. It continuously measures fuel level, gross volume, product temperature, water ingress, and performs automated static or continuous statistical leak detection (CSLD) to 0.2 GPH standards.",
    standards: ["EPA 40 CFR 280.43", "PEI RP1200", "NWGLDE Listed"],
  },
  {
    slug: "line-leak-detectors-mlld-plld",
    acronym: "LLD (MLLD & PLLD)",
    term: "Mechanical & Pressurized Line Leak Detectors",
    category: "Monitoring & Testing",
    definition:
      "Line Leak Detectors protect pressurized underground product piping by sensing catastrophic breaches. Mechanical line leak detectors (MLLD) restrict fuel flow to 3 GPH if pressure drops below 10 PSI, while Electronic/Pressurized Line Leak Detectors (PLLD) utilize digital pressure transducers for automated hourly, monthly, and annual precision tests.",
    standards: ["EPA 40 CFR 280.44", "PEI RP1200"],
  },
  {
    slug: "hydrostatic-containment-testing",
    acronym: "Hydrostatic Testing",
    term: "Hydrostatic Sump & Spill Bucket Testing",
    category: "Monitoring & Testing",
    definition:
      "Hydrostatic testing is a liquid-integrity verification procedure where dispenser sumps, submersible turbine sumps, or spill buckets are filled with water to test for liquid tightness over a measured duration. Federal EPA mandates triennial testing to prevent sub-surface fuel contamination.",
    standards: ["PEI RP1200 Section 6", "EPA 2015 UST Rules"],
  },
  {
    slug: "cathodic-protection-corrosion-control",
    acronym: "Cathodic Protection",
    term: "Cathodic Protection for Metallic Petroleum Equipment",
    category: "Monitoring & Testing",
    definition:
      "Cathodic protection prevents electrochemical corrosion on buried steel tanks and metallic piping. Galvanic (sacrificial anode) systems use magnesium or zinc anodes to corrode in place of the steel, while impressed current systems apply an external direct electrical current. Systems require certified surveys every three years.",
    standards: ["NACE SP0285", "PEI RP100", "EPA 40 CFR 280.31"],
  },
  {
    slug: "pei-rp100-ust-installation",
    acronym: "PEI RP100",
    term: "PEI RP100 Petroleum Installation Standard",
    category: "Electrical & Construction",
    definition:
      "PEI RP100 is the Petroleum Equipment Institute's authoritative recommended practice for the installation of underground liquid storage systems. It governs tank excavation, geotextile fabrics, pea gravel bedding, tank anchoring, flex-connector installation, and precision pre-burial pneumatic testing.",
    standards: ["Petroleum Equipment Institute (PEI)"],
  },
  {
    slug: "pei-rp1200-inspection-testing",
    acronym: "PEI RP1200",
    term: "PEI RP1200 Testing of Petroleum Systems",
    category: "Monitoring & Testing",
    definition:
      "PEI RP1200 outlines industry standard test procedures for spill buckets, containment sumps, overfill prevention devices, electronic leak detection sensors, and line leak detectors. It serves as the recognized testing code under EPA 2015 regulations and state compliance agencies.",
    standards: ["Petroleum Equipment Institute (PEI)", "EPA Recognized Code"],
  },
  {
    slug: "nec-class-1-division-1-hazardous-locations",
    acronym: "NEC Class 1 Div 1",
    term: "NEC Class 1, Division 1 & Division 2 Electrical Standards",
    category: "Electrical & Construction",
    definition:
      "National Electrical Code (NFPA 70 Article 500) Class 1 hazardous locations feature volatile flammable gases or vapors. Division 1 encompasses fuel dispenser interiors, dispenser sumps, and tanker vapor recovery zones where flammable atmospheres exist under normal operating conditions, requiring explosion-proof sealed conduit and intrinsically safe circuits.",
    standards: ["NFPA 70 (NEC)", "OSHA 1910 Subpart S"],
  },
  {
    slug: "emergency-stop-estop-system",
    acronym: "E-Stop System",
    term: "Emergency Fuel Shutoff (E-Stop) System",
    category: "Electrical & Construction",
    definition:
      "An Emergency Stop (E-Stop) system consists of high-visibility, labeled push-button switches installed both inside convenience stores and outdoors across fuel islands. When triggered, the system instantly de-energizes all submersible turbine pumps and dispenser electrical circuits per NFPA 30A requirements.",
    standards: ["NFPA 30A Chapter 6", "NEC Article 514"],
  },
  {
    slug: "emv-compliance-dispensers",
    acronym: "Outdoor EMV",
    term: "EMV Compliance for Automated Fuel Dispensers",
    category: "Electrical & Construction",
    definition:
      "Outdoor EMV (Europay, Mastercard, Visa) compliance requires fuel retailers to integrate encrypted chip-card readers and secure hybrid point-of-sale PIN pads directly into forecourt fuel dispensers, eliminating fraudulent magnetic stripe skimming liability and ensuring PCI-DSS network compliance.",
    standards: ["PCI-DSS", "EMVCo Standards", "Major Card Brand Mandates"],
  },
  {
    slug: "def-storage-and-dispensing",
    acronym: "DEF",
    term: "Diesel Exhaust Fluid Storage & Dispensing",
    category: "Storage Tanks & Piping",
    definition:
      "Diesel Exhaust Fluid (DEF) is a non-hazardous solution of 32.5% high-purity urea and deionized water used in selective catalytic reduction (SCR) systems. DEF freezes at 12°F (-11°C) and is corrosive to carbon steel, requiring heated enclosures, ISO 22241 compatible stainless steel or polyethylene tanks, and dedicated closed dispensing systems.",
    standards: ["ISO 22241", "PEI RP1100"],
  },
];

export default function GlossarySchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": "https://www.theapecgroup.com/glossary#definedtermset",
    "name": "Petroleum Equipment, Storage Tanks & Environmental Compliance Glossary",
    "description":
      "Authoritative technical glossary defining commercial petroleum terminology, fuel storage standards (UST vs. AST, UL 142 vs. UL 2085, Fireguard vs. Flameshield), environmental regulations (EPA 40 CFR Part 280, Georgia EPD, TCEQ Title 30 TAC 334, SPCC), and dispenser monitoring systems.",
    "publisher": {
      "@type": "Organization",
      "name": "The APEC Group",
      "url": "https://www.theapecgroup.com",
      "logo": "https://www.theapecgroup.com/logos/APEC.webp",
    },
    "hasDefinedTerm": GLOSSARY_TERMS.map((item) => ({
      "@type": "DefinedTerm",
      "@id": `https://www.theapecgroup.com/glossary#${item.slug}`,
      "name": item.term,
      "termCode": item.acronym,
      "description": item.definition,
      "inDefinedTermSet": "https://www.theapecgroup.com/glossary#definedtermset",
    })),
  };

  return <SchemaMarkup id="glossary-schema" data={schema} />;
}
