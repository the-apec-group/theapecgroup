import Image from 'next/image';
import Link from 'next/link';

const Main = () => {
  return (
    <div className='px-4 scrn-600:px-12 scrn-800:px-20 max-w-7xl mx-auto mb-20'>
      <div className='mt-28 scrn-600:mt-32 scrn-1000:mt-24 scrn-1300:mt-28 scrn-1600:mt-32 scrn-1900:mt-40 items-end flex underline'>
        <Link
          href="/blogs"
          className="ms-auto scrn-750:text-lg scrn-1400:text-xl text-red-700 hover:text-red-500 hover:scale-105"
        >
          Back to Blogs
        </Link>
      </div>
      <Image
        src="/blogImages/blogThumbnails/blog6.webp"
        alt="Blog Image"
        width={1024}
        height={500}
        className='w-full object-center rounded-lg mb-6 scrn-1900:h-172 mt-4'
      />

      {/* Title + Subtitle inline */}
      <div className='text-3xl scrn-1000:text-5xl scrn-1900:text-7xl font-bold mb-4'>
        <h1>
          <span className='text-[#c62931]'>Biggest In The USA: </span>
          <span className='text-black font-semibold'>Oil And Gas Equipment And Services Companies</span>
        </h1>
      </div>

      <hr className='border-[#c62931] border-2 w-20 my-2' />

      <div className='scrn-1000:ps-12 pt-12'>
        {/* INTRO */}
        <div className='space-y-3'>
          <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
            As we all know, a country’s economy depends on its largest industries, like the oil and gas equipment industry.
            Oil and gas contribute to a country’s development; without these industries, no country can fulfill its basic
            needs, which can be challenging.
          </p>

          <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
            Oil and gas are essential sources to power the country’s various sectors. They provide fuel for moving vehicles,
            home heat, and many other activities that generate revenue and drive the country’s economic growth.
          </p>

          <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
            In the USA, Oil and gas equipment and services significantly contribute to the economy’s success. Let’s
            examine the 2024 top 10 biggest oil and gas equipment services companies in the USA, which generate huge
            revenue yearly.
          </p>
        </div>
        {/* END - INTRO */}

        {/* TOP 10 BIGGEST OIL AND GAS EQUIPMENT AND SERVICES */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold text-[#c62931] whitespace-pre-line mt-12'>
          Here Are The Top 10 Biggest Oil And Gas Equipment And Services Firms in USA 2024
        </p>

        {/* APEC */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-6'>
          APEC
        </p>
        <Image
          src="/blogImages/Blog_6_Img_1.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          APEC Petroleum Equipment Services is the largest Atlanta petroleum equipment company in the USA,
          founded in September 1989. It is a one-stop solution for all petroleum needs, a name of excellence,
          safety, and commitment. The company provides top-notch quality products and services in the USA. It
          comprises several business units and offers services such as installation, compliance, renovation,
          imaging canopies, etc.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://theapecgroup.com">https://theapecgroup.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Equipment Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>51-200 employees / Private</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Email Address</td>
              <td className='border p-2 border-gray-300'>Service@TheAPECgroup.com, Sales@TheAPECgroup.com</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>APEC Imaging and Canopies</li>
                  <li>APEC Compliance and Renovation</li>
                  <li>APEC Construction, Link and Financing</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Location</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>505 Garden Oaks Boulevard, Houston, Texas 77018</li>
                  <li>4732-E North Royal Atlanta Drive, Tucker, Georgia 30084</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>

        {/* EXXONMOBIL */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          ExxonMobil
        </p>
        <Image
          src="/blogImages/Blog_6_Img_2.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          ExxonMobil is a leading American oil and gas company founded on November 30, 1999. It is based in Irving,
          Texas, but has a global presence and provides its services in over 200 countries. The company’s workforce
          comprises talented workers who contribute expertise by pursuing the latest research and technologies to
          streamline operations. It offers full services, such as energy supply, industrial solutions delivery,
          operating chemicals, refined oils, etc.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://corporate.exxonmobil.com">https://corporate.exxonmobil.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Natural Gas Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>501-1000 employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Exploration</li>
                  <li>Production</li>
                  <li>Refining</li>
                  <li>Marketing of petroleum and petrochemical products</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, TX</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Phone Number</td>
              <td className='border p-2 border-gray-300'>1 (800) 243-9966</td>
            </tr>
          </tbody>
        </table>

        {/* CHEVRON CORP */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          CHEVRON CORP
        </p>
        <Image
          src="/blogImages/Blog_6_Img_3.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Chevron Corporation is a top-notch American multinational energy corporation founded on September 10, 1879.
          It is based in San Ramon, California, and operates in over 180 countries. The company’s team consists of
          talented workers who strive to deliver exceptional services to empower the company’s success. Chevron
          specializes in exploring, producing, refining, and distributing fuels, lubricants, and power generation.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.chevron.com">https://www.chevron.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Refineries Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>46,600 employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Produce Crude Oil</li>
                  <li>Produce Natural Gas</li>
                  <li>Many Other Essential Products</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>San Ramon, CA</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Phone Number</td>
              <td className='border p-2 border-gray-300'>1 (925) 842-1000</td>
            </tr>
          </tbody>
        </table>

        {/* SCHLUMBERGER */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          Schlumberger
        </p>
        <Image
          src="/blogImages/Blog_6_Img_4.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Schlumberger is an American oilfield services company founded in 1926. It is one of the leading global companies
          and offers various integrated services. Schlumberger specializes in the oilfield lifecycle, which includes drilling
          and processing technologies, production optimization, and reservoir characterization. Its expertise and innovation
          have made it a top company in the oilfield industry.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.slb.com">https://www.slb.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Oilfield services company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>111,000 Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Drilling Applications</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* HALLIBURTON */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          Halliburton
        </p>
        <Image
          src="/blogImages/Blog_6_Img_5.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Halliburton is a giant American Multinational corporation founded in 1919. It plays a significant
          role in the oilfield industry and offers many services, such as optimizing production, locating hydrocarbons,
          designing well-construction solutions, consulting, etc. Its expertise in completion, drilling, and production
          services makes it a top-notch company in the oil and gas industry. Halliburton is a name of collaboration,
          safety, and reliability.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.halliburton.com">https://www.halliburton.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Oil service Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>48,000 employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Drilling and Formation Evaluation</li>
                  <li>Hydrocarbons location</li>
                  <li>Geological Data Management</li>
                  <li>Production Optimization</li>
                  <li>Well Construction and Completion</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* BAKER HUGHES */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          Baker Hughes
        </p>
        <Image
          src="/blogImages/Blog_6_Img_6.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Baker Hughes is another giant American company based in Houston that operates in over 120 countries.
          Its expertise, services, and innovative technologies make it a remarkable and top-notch company.
          Its services include formation, evaluation, well drilling, reservoir consulting, etc., using digital technologies.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.bakerhughes.com">https://www.bakerhughes.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Oil Field service Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>58,000 employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Provide Innovative solutions for Drilling</li>
                  <li>Drilling Completion</li>
                  <li>Production</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* NATIONAL OILWELL VARCO */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          National Oilwell Varco
        </p>
        <Image
          src="/blogImages/Blog_6_Img_7.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          National Oilwell Varco is an American Multinational company founded in 1841. It has been based in Houston, Texas,
          for more than 150 years. Its expertise and innovations empower the global oilfield industry and keep it on track
          for growth. NOV is a leading worldwide provider of production equipment, oilfield services, supply chain
          integration services, etc.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.nov.com">https://www.nov.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Oilfield Services Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>10,001 Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Oil and Gas Drilling and Production operations</li>
                  <li>Oilfield Services</li>
                  <li>Supply Chain Integration Services</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* MARATHON PETROLEUM */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          Marathon Petroleum
        </p>
        <Image
          src="/blogImages/Blog_6_Img_8.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Marathon Petroleum is a multinational American company headquartered in Findlay, Ohio. It is well-known and
          one of the USA’s largest petroleum refining and marketing companies. It’s great to see how Marathon Petroleum
          has boosted its presence and become a significant player in the oilfield industry. Their great workforce
          strives to deliver smooth operations and maintain transparency.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.marathonpetroleum.com">https://www.marathonpetroleum.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Refineries Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>18,200 Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Refining</li>
                  <li>Midstream</li>
                  <li>Retail</li>
                  <li>Renewable Fuels</li>
                  <li>Industrial Products</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Findlay, Ohio, United States</td>
            </tr>
          </tbody>
        </table>

        {/* VALERO ENERGY CORPORATION */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          Valero Energy Corporation
        </p>
        <Image
          src="/blogImages/Blog_6_Img_9.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Valero Energy Corporation is an American downstream company founded on January 1, 1980, headquartered in San Antonio,
          Texas. It manufactures and markets petrochemical products, power, and transportation fuels. It leverages advanced
          technologies and produces a range of fuels, such as gasoline, diesel, ethanol, and many others. Their vision,
          unmatched execution, values, and transparency help advance energy’s future.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.valero.com">https://www.valero.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Petroleum Refineries Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>10,001+ Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>International Manufacturer</li>
                  <li> Distributor of transportation fuels</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>San Antonio, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* CONOCO PHILLIPS */}
        <p className='text-4xl scrn-1000:text-5xl font-semibold whitespace-pre-line mt-12'>
          Conoco Phillips
        </p>
        <Image
          src="/blogImages/Blog_6_Img_10.webp"
          alt="Fuel pump system illustration"
          width={1024}
          height={500}
          className='rounded-lg shadow-sm w-full h-auto my-3'
        />
        <p className='text-gray-800 scrn-1000:text-lg whitespace-pre-line'>
          Conoco Phillips is the largest American-based company, founded on August 30, 2002. It is headquartered in Houston, Texas,
          and has a global presence and operations in 15 countries. It is an upstream oil and gas company that invests great effort
          into finding and producing oil and natural gas. They play a significant role in fulfilling the world’s energy demand.
        </p>
        <table className='border-collapse border border-gray-400 w-full mt-6 text-2xs scrn-350:text-xs scrn-400:text-sm scrn-450:text-base'>
          <tbody>
            <tr>
              <td className='border p-2 border-gray-300'>Website Link</td>
              <td className='border p-2 border-gray-300'>
                <a className='text-[#c62931]' href="https://www.conocophillips.com">https://www.conocophillips.com</a>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company</td>
              <td className='border p-2 border-gray-300'>Exploration and Production Company</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Company Size and Type</td>
              <td className='border p-2 border-gray-300'>9,900 Employees / Public</td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Specialties</td>
              <td className='border p-2 border-gray-300'>
                <ul className='list-disc list-inside space-y-2 scrn-1000:ps-12 mt-3'>
                  <li>Explore</li>
                  <li>Produce</li>
                  <li>Transport</li>
                  <li>Market Oil</li>
                  <li>Gas Products</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td className='border p-2 border-gray-300'>Headquarters</td>
              <td className='border p-2 border-gray-300'>Houston, Texas, United States</td>
            </tr>
          </tbody>
        </table>

        {/* END - TOP 10 BIGGEST OIL AND GAS EQUIPMENT AND SERVICES */}
      </div >
    </div>
  );
};

export default Main;
