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
        src="/blogImages/blogThumbnails/blog6.webp"
        alt="Leading oil and gas equipment and services companies in the United States"
        width={1024}
        height={500}
        className='w-full object-center rounded-lg mb-6 2xl:h-172 mt-4'
      />

      {/* Title + Subtitle inline */}
      <div className='text-3xl lg:text-5xl 2xl:text-7xl font-bold mb-4'>
        <h1>
          <span className='text-[#c62931]'>Biggest In The USA: </span>
          <span className='text-black font-semibold'>Oil And Gas Equipment And Services Companies</span>
        </h1>
      </div>

      <hr className='border-[#c62931] border-2 w-20 my-2' />

      <div className='lg:ps-12 pt-12'>
        {/* INTRO */}
        <div className='space-y-3'>
          <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
            As we all know, a country’s economy depends on its largest industries, like the oil and gas equipment industry.
            Oil and gas contribute to a country’s development; without these industries, no country can fulfill its basic
            needs, which can be challenging.
          </p>

          <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
            Oil and gas are essential sources to power the country’s various sectors. They provide fuel for moving vehicles,
            home heat, and many other activities that generate revenue and drive the country’s economic growth.
          </p>

          <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
            In the USA, oil and gas equipment and services significantly contribute to the economy’s success. Let’s
            examine the top 10 biggest oil and gas equipment and services companies in the USA.
          </p>
        </div>
        {/* END - INTRO */}

        {/* TOP 10 BIGGEST OIL AND GAS EQUIPMENT AND SERVICES */}
        <h2 className='text-4xl lg:text-5xl font-semibold text-[#c62931] whitespace-pre-line mt-12'>
          Top 10 Oil and Gas Equipment and Services Firms in the USA
        </h2>

        {/* APEC */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-6'>
          1. The APEC Group (Atlanta Petroleum Equipment Company)
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_1.webp"
          alt="The APEC Group (Atlanta Petroleum Equipment Company) corporate emblem and fueling infrastructure"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          The APEC Group (Atlanta Petroleum Equipment Company), founded in September 1989, is a leading commercial petroleum equipment and construction firm in the USA. It is a single-source solution for downstream petroleum infrastructure, offering turnkey gas station construction, environmental compliance testing, forecourt electrical contracting, canopy imaging, and commercial financing across Georgia, Texas, and the Southeast.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <Link className='text-[#c62931] hover:underline' href="/">https://www.theapecgroup.com</Link>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Equipment &amp; Construction Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>51-200 employees / Private</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Email Address</td>
              <td className='border p-2 border-gray-300'>Sales@TheAPECgroup.com</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>APEC Imaging and Canopies</li>
                  <li>APEC Environmental Compliance and Renovation</li>
                  <li>APEC Turnkey Construction and Financing</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Locations</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>4732-E North Royal Atlanta Drive, Tucker, Georgia 30084</li>
                  <li>505 Garden Oaks Boulevard, Houston, Texas 77018</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>

        {/* EXXONMOBIL */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          2. ExxonMobil
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_2.webp"
          alt="ExxonMobil corporate logo and energy infrastructure"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          ExxonMobil is a leading American oil and gas company with a global presence across more than 200 countries. The company’s workforce pursues advanced engineering and technologies to streamline upstream exploration, refining, chemical manufacturing, and retail fuel distribution.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://corporate.exxonmobil.com" target="_blank" rel="noopener noreferrer">https://corporate.exxonmobil.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Integrated Oil &amp; Gas Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>60,000+ employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Exploration &amp; Production</li>
                  <li>Refining</li>
                  <li>Marketing of petroleum and petrochemical products</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Spring / Houston, TX</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Phone Number</td>
              <td className='border p-2 border-gray-300'>1 (800) 243-9966</td>
            </tr>
          </tbody>
        </table>

        {/* CHEVRON CORP */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          3. Chevron Corporation
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_3.webp"
          alt="Chevron Corporation brand emblem and petroleum refining operations"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          Chevron Corporation is a multinational energy corporation founded in 1879 and operating in over 180 countries. Chevron specializes in exploring, producing, refining, and distributing transportation fuels, lubricants, petrochemicals, and power generation.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.chevron.com" target="_blank" rel="noopener noreferrer">https://www.chevron.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Refineries &amp; Energy Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>45,000+ employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Crude Oil &amp; Natural Gas Production</li>
                  <li>Refining &amp; Retail Fuel Distribution</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, TX / San Ramon, CA</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Phone Number</td>
              <td className='border p-2 border-gray-300'>1 (925) 842-1000</td>
            </tr>
          </tbody>
        </table>

        {/* SCHLUMBERGER */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          4. SLB (Schlumberger)
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_4.webp"
          alt="SLB (Schlumberger) oilfield services logo and technology"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          SLB (formerly Schlumberger) is an American oilfield services company founded in 1926. SLB specializes in the oilfield lifecycle, including subsurface reservoir characterization, directional drilling, well construction, and production optimization technologies.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.slb.com" target="_blank" rel="noopener noreferrer">https://www.slb.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Oilfield Services &amp; Equipment Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>100,000+ Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Drilling &amp; Subsurface Systems</li>
                  <li>Production Systems &amp; Digital Oilfield</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* HALLIBURTON */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          5. Halliburton
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_5.webp"
          alt="Halliburton oilfield equipment and well completion services emblem"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          Halliburton is a multinational oilfield services corporation founded in 1919. It plays a major role in well construction, completion tools, formation evaluation, and production optimization across global energy basins.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.halliburton.com" target="_blank" rel="noopener noreferrer">https://www.halliburton.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Oilfield Services Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>48,000 employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Drilling and Formation Evaluation</li>
                  <li>Well Construction and Completion</li>
                  <li>Production Optimization</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* BAKER HUGHES */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          6. Baker Hughes
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_6.webp"
          alt="Baker Hughes energy technology and turbomachinery logo"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          Baker Hughes is a Houston-based energy technology company operating in over 120 countries. Its portfolio includes oilfield services, LNG turbomachinery, well drilling systems, and industrial asset management.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.bakerhughes.com" target="_blank" rel="noopener noreferrer">https://www.bakerhughes.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Energy Technology &amp; Oilfield Services</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>55,000+ employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Oilfield Services &amp; Equipment</li>
                  <li>Industrial &amp; Energy Technology</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* NATIONAL OILWELL VARCO */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          7. NOV Inc. (National Oilwell Varco)
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_7.webp"
          alt="NOV Inc. (National Oilwell Varco) drilling and oilfield equipment logo"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          NOV Inc. (National Oilwell Varco), tracing its roots to 1841 and headquartered in Houston, Texas, is a worldwide leader in rig equipment, downhole tools, fiberglass and composite piping, and oilfield supply chain integration.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.nov.com" target="_blank" rel="noopener noreferrer">https://www.nov.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Oilfield Equipment Manufacturer</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>30,000+ Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Rig Technologies &amp; Drilling Equipment</li>
                  <li>Fiberglass Composite Piping &amp; Fluid Control</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* MARATHON PETROLEUM */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          8. Marathon Petroleum Corporation
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_8.webp"
          alt="Marathon Petroleum Corporation refining and midstream logo"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          Marathon Petroleum Corporation, headquartered in Findlay, Ohio, is one of the largest petroleum refining, midstream pipeline, and retail fuel marketing companies in the United States.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.marathonpetroleum.com" target="_blank" rel="noopener noreferrer">https://www.marathonpetroleum.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Refining &amp; Midstream Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>18,000+ Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Refining &amp; Midstream Transport</li>
                  <li>Retail Branded Fuel Marketing</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Findlay, Ohio, United States</td>
            </tr>
          </tbody>
        </table>

        {/* VALERO ENERGY CORPORATION */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          9. Valero Energy Corporation
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_9.webp"
          alt="Valero Energy Corporation downstream fuels and refining logo"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          Valero Energy Corporation, founded in 1980 and headquartered in San Antonio, Texas, is a premier international manufacturer and marketer of transportation fuels, renewable diesel, ethanol, and petrochemical products.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.valero.com" target="_blank" rel="noopener noreferrer">https://www.valero.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Downstream Refining &amp; Renewable Fuels</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>10,000+ Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>International Manufacturer of Transportation Fuels</li>
                  <li>Renewable Diesel &amp; Ethanol Production</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>San Antonio, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* CONOCO PHILLIPS */}
        <h3 className='text-4xl lg:text-5xl font-semibold whitespace-pre-line mt-12'>
          10. ConocoPhillips
        </h3>
        <Image
          src="/blogImages/Blog_6_Img_10.webp"
          alt="ConocoPhillips upstream exploration and production logo"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 lg:text-lg whitespace-pre-line'>
          ConocoPhillips, headquartered in Houston, Texas, is one of the world’s largest independent Exploration and Production (E&amp;P) companies, exploring for, producing, and transporting crude oil, bitumen, and natural gas across 13+ countries.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-xs sm:text-sm md:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931] hover:underline' href="https://www.conocophillips.com" target="_blank" rel="noopener noreferrer">https://www.conocophillips.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company</td>
              <td className='border p-2 border-gray-300'>Exploration and Production Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>10,000+ Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 lg:ps-12 mt-3'>
                  <li>Upstream Oil &amp; Natural Gas Exploration</li>
                  <li>Global Production &amp; LNG Transport</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300 font-semibold'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>
  );
};

export default Main;
