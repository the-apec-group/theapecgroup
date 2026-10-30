import Image from 'next/image';
import Link from 'next/link';

const Main = () => {
  return (
    <article className='px-4 sm:px-12 md:px-20 max-w-7xl mx-auto mb-20'>
      <div className='mt-28 sm:mt-32 lg:mt-24 xl:mt-28 2xl:mt-32 items-end flex underline'>
        <Link
          href="/blogs"
          className="ms-auto md:text-lg 2xl:text-xl text-red-700 hover:text-red-500 hover:scale-105"
        >
          Back to Blogs
        </Link>
      </div>
      <Image
        src="/blogImages/blogThumbnails/blog8.webp"
        alt="Certified technician performing a comprehensive gas station safety and compliance inspection"
        width={1024}
        height={500}
        className='w-full object-center rounded-lg mb-6 2xl:h-172 mt-4'
      />

      {/* Title + Subtitle inline */}
      <div className='text-3xl lg:text-5xl 2xl:text-7xl font-bold mb-4'>
        <h1>
          <span className='text-[#c62931]'>Gas Station</span>
          <span className='text-black font-semibold'> Inspection Checklist</span>
        </h1>
      </div>

      <hr className='border-[#c62931] border-2 w-20 my-2' />

      <div className='lg:ps-12 pt-12'>
        {/* INTRO */}
        <div className='space-y-3'>
          <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
            The gas station inspection checklist, also known as the service station inspection checklist, plays a
            crucial role in making the area safer for customers and surrounding people. Implementing various safety
            compliances in gas stations helps to avoid any serious explosion or hazard. Gas stations are risky areas
            where fuels are handled and stored for vehicles. They strenuously require regular inspection for the
            protection of customers and employees.
          </p>

          <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
            A licensed technician must inspect gas station regulations and safety compliance systems.{" "}
            <span className='text-[#c62931]'>The gas station</span> inspection checklist ensures that fuels
            are handled safely and hazardous wastes are disposed of properly. Additionally, regular inspection is necessary for{" "}
            <Link href="/services/environmental-compliance-solutions" className='text-[#c62931] hover:underline'>environmental compliance</Link>. This guide explores the core inspection checklist items
            and why they are essential for every retail fueling facility.
          </p>
        </div>
        {/* END - INTRO */}

        {/* GROUP 1 */}
        <h2 className='text-4xl lg:text-5xl font-semibold text-[#c62931] whitespace-pre-line mt-12'>
          What Is Included in the Gas Station Inspection Checklist?
        </h2>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          The fuel station checklist allows inspectors to thoroughly inspect the following essential elements to
          ensure safety compliance and regulatory conformance across EPA, Georgia EPD, and Texas TCEQ standards.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          1. Fuel Dispensers &amp; Underground Storage Tanks (USTs)
        </h3>
        <Image
          src="/blogImages/Blog_8_Img_1.webp"
          alt="Inspection of fuel dispensers, hoses, breakaways, and underground storage tank sumps"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          The primary item on the checklist is thoroughly examining fuel storage tanks, spill buckets, containment sumps,
          and dispensers for any signs of leakage or wear. Verify that the forecourt area near tank fill ports is clear and safe,
          with no smoking or open flames. Confirm that the fuel dispenser displays, shear valves, breakaways, nozzles, and hoses
          function properly without weeping or cracking.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          2. Fire Safety &amp; Emergency Shutdown Equipment
        </h3>

        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Inspect fire suppression and emergency shutdown (ESD) measures to ensure compliance with NFPA 30A and local fire marshal codes.
          Ensure all Class B/C fire extinguishers and emergency stop buttons are accessible, charged, and within their annual inspection tags,
          and verify that first aid kits and fire <span className='text-[#c62931]'>safety equipment</span> are ready for rapid action.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          3. Employee Operator Training (Class A, B, and C)
        </h3>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Verify that all station personnel have completed mandatory EPA Underground Storage Tank Class A, Class B, and Class C operator training.
          Employees must know how to respond immediately to overfill alarms, dispenser shear valve trips, fuel spills, and emergency shut-off procedures,
          with operator certificates maintained on-site for state environmental inspectors.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          4. Warning Signage &amp; Forecourt Placards
        </h3>
        <Image
          src="/blogImages/Blog_8_Img_2.webp"
          alt="Mandatory hazard warning signage posted at a retail gas station fuel island"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          Ensure that all required hazard warning signboards are clearly visible near fuel dispensers and tank fill areas.
          Mandatory signage includes &ldquo;No Smoking,&rdquo; &ldquo;Stop Engine While Fueling,&rdquo; &ldquo;Do Not Fill Unapproved Containers,&rdquo; and static electricity discharge warnings.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          5. Spill Kits &amp; Containment Buckets
        </h3>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Examine the availability and condition of spill-prevention equipment across the forecourt. Spill kits must contain personal protective equipment (<span className='text-[#c62931]'>PPE</span>), hydrocarbon-absorbent pads, socks, and disposal bags. Verify that UST spill buckets are clean, dry, and free of debris or standing water.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          6. Electrical Systems &amp; Hazardous Location Wiring
        </h3>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Inspect Class 1 Division 1 electrical conduits, junction boxes, and potting seals powering dispensers, submersible turbine pumps (STPs), and canopy lighting. Ensure that all electrical systems are properly grounded and bonded to prevent static electricity ignition hazards.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          7. Canopy &amp; Forecourt Lighting Standards
        </h3>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Check that the gas station’s canopy LED fixtures, perimeter pole lights, and building illumination operate at full output. Proper illumination across fueling islands, walkways, restrooms, and parking areas is essential for customer safety and nighttime security.
        </p>

        <h3 className='text-3xl lg:text-4xl font-semibold whitespace-pre-line mt-10'>
          8. Convenience Store &amp; Back-Office Compliance
        </h3>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Inspect the convenience store interior, Automatic Tank Gauge (ATG) console paper and alarm logs, electrical panels, and emergency exit pathways to ensure unobstructed egress and up-to-date monthly walk-through inspection records.
        </p>
        {/* END - GROUP 1 */}

        {/* CONCLUSION */}
        <h2 className='text-4xl lg:text-5xl font-semibold text-[#c62931] whitespace-pre-line mt-12'>
          Conclusion
        </h2>
        <p className='text-gray-800 lg:text-lg whitespace-pre-line mt-3'>
          Routine gas station inspections protect your customers, staff, and underground assets from environmental and fire hazards. Partnering with a licensed petroleum contractor like The APEC Group ensures your facility passes every annual and triennial regulatory inspection with confidence.
        </p>
        {/* END - CONCLUSION */}
      </div>
    </article>
  );
};

export default Main;
