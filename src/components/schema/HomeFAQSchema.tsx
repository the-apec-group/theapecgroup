import SchemaMarkup from "./SchemaMarkup";

export default function HomeFAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.theapecgroup.com/#home-faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who do you serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "The APEC Group serves independent gas station owners, commercial fleet operators, fuel distributors, and convenience store chains across Georgia, Texas, and the Southeast. We deliver end-to-end petroleum equipment solutions, ground-up facility construction, EPA compliance testing, and 24/7 emergency dispatch services.",
        },
      },
      {
        "@type": "Question",
        "name": "Do you supply petroleum products directly, or just install equipment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "The APEC Group provides turnkey petroleum solutions by delivering bulk wholesale fuels, lubricants, and DEF alongside full equipment contracting. We manage underground storage tank (UST) installations, fuel dispenser systems, electronic monitoring consoles, and ongoing environmental compliance through a single accountable partner.",
        },
      },
      {
        "@type": "Question",
        "name": "Can you help me choose the right products or equipment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "Yes. Our petroleum engineering and equipment specialists evaluate site throughput, fuel chemistries, fleet profiles, and regulatory mandates to specify optimal equipment. We ensure complete compatibility across Wayne, Gilbarco, and Verifone systems while future-proofing infrastructure for alternative fuels and EV expansion.",
        },
      },
      {
        "@type": "Question",
        "name": "Do you handle alternative fuels?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "The APEC Group designs, installs, and certifies fueling infrastructure compatible with high-blend biofuels, E85 ethanol, biodiesel, and renewable diesel. Our certified technicians verify tank liner compatibility, dispenser hydraulics, and leak detection systems to satisfy federal EPA and state environmental standards.",
        },
      },
      {
        "@type": "Question",
        "name": "Can you manage compliance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "The APEC Group manages comprehensive petroleum environmental compliance under federal EPA mandates, Georgia EPD rules, and Texas Commission on Environmental Quality (TCEQ) regulations. We oversee annual compliance testing, hydrostatic containment testing, ATG certifications, and agency documentation to keep stations operating penalty-free.",
        },
      },
      {
        "@type": "Question",
        "name": "What if I have an emergency?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "The APEC Group operates a rapid 24/7 emergency response dispatch for fuel leaks, line ruptures, dispenser failures, and critical POS outages. Our certified hazardous-materials technicians quickly contain environmental risks, perform emergency system repairs, and restore operational retail fueling with minimal downtime.",
        },
      },
      {
        "@type": "Question",
        "name": "Do you handle full fueling site projects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "The APEC Group acts as a licensed general contractor delivering turnkey commercial fueling facilities from raw ground to ribbon cutting. We oversee civil engineering, environmental permitting, underground storage tank burial, canopy steel erection, fuel dispenser commissioning, and final regulatory inspection sign-offs.",
        },
      },
    ],
  };

  return <SchemaMarkup id="home-faq-schema" data={schema} />;
}
