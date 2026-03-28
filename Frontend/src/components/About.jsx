import React from 'react'
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MedicationIcon from '@mui/icons-material/Medication';
import DescriptionIcon from '@mui/icons-material/Description';
import AssessmentIcon from '@mui/icons-material/Assessment';
function About() {
  return (
    <>
   
 <div className="text-center mt-12 px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
          Our Services
        </h2>
        <p className="text-gray-500 mt-3">
          Everything a smart pharmacy needs, in one platform.
        </p>
      </div>

  {/* Cards Section */}
  <div className="flex justify-center">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10  ">

    {/* Card 1 */}
    <div className="bg-white shadow-md border border-black rounded-xl p-6 hover:shadow-xl transition space-y-4">
       <div className="bg-green-600 w-16 h-16 mx-auto flex items-center justify-center rounded-xl   hover:scale-110 transition duration-300">
     <MedicationIcon className="text-white text-3xl" />
  </div>

      <h3 className="text-xl text-center font-semibold mb-2">Medicine Availability</h3>
      <p className="text-gray-500 text-center text-md">
        Check real-time stock across pharmacies near you.
      </p>
    </div>
    
    {/* Card 2 */}
    <div className="bg-white shadow-md border border-black rounded-xl p-6 hover:shadow-xl transition space-y-4">
     
        {/* Icon Box */}
  <div className="bg-green-600 w-16 h-16 mx-auto flex items-center justify-center rounded-xl   hover:scale-110 transition duration-300">
    <LocalShippingIcon className="text-white text-3xl" />
  </div> 
      <h3 className="text-xl text-center font-semibold ">Fast Delivery</h3>
      <p className="text-gray-500 text-center text-md">
        Get medicines delivered quickly to your doorstep.
      </p>
    </div>
     {/* Card 3 */}
    <div className="bg-white shadow-md border border-black text-center rounded-xl p-6 hover:shadow-xl transition space-y-4">
       {/* Icon Box */}
  <div className="bg-green-600 w-16 h-16 mx-auto flex items-center justify-center rounded-xl   hover:scale-110 transition duration-300">
    <DescriptionIcon className="text-white text-3xl" />
  </div>
      <h3 className="text-xl text-center font-semibold mb-2">Digital Billing</h3>
      <p className="text-gray-500 text-center text-md">
       OCR-powered digital bills — paperless and error-free.
      </p>
    </div>

     {/* Card 4*/}
    <div className="bg-white shadow-md border border-black rounded-xl p-6 hover:shadow-xl transition space-y-4">

  {/* Icon Box */}
  <div className="bg-green-600 w-16 h-16 mx-auto flex items-center justify-center rounded-xl
   hover:scale-110 transition duration-300">
    <AssessmentIcon className="text-white text-3xl" />
  </div>
      <h3 className="text-xl text-center font-semibold mb-2">Inventory Management</h3>
      <p className="text-gray-500 text-center text-md">
      Full stock tracking with expiry and reorder insights.
      </p>
    
    
</div>

</div>
</div>
<div className="text-center mt-12 px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
          Popular Medicines
        </h2>
        <p className="text-gray-500 mt-3">
          Browse top-selling medicines with real-time availability.
        </p>
      </div>

      <div className="flex justify-center">

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 max-w-6xl w-full">

    {/* Card 1 */}
    <div className="bg-white shadow-md border border-black rounded-xl p-6  space-y-4">
      <MedicationIcon className="text-green-600 text-6xl" />
      <h2 className='text-black font-bold text-2xl'>Paracetamol 500mg</h2>
{/* Rating */}
      <div className="flex mt-2 text-yellow-400">
        ⭐⭐⭐⭐⭐
        <span className="text-gray-500 text-sm ml-2">4.5</span>
      </div>
      {/* Price */}
      <div className='flex justify-between'>
      <p className=" text-lg font-bold mt-2">₹35</p>
      <span className='text-green-500'>In Stock</span>
</div>
      {/* Button */}
      <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600 transition">
        🛒 Add to Cart
      </button>
    </div>
{/* card 2 */}
 <div className="bg-white shadow-md border border-black rounded-xl p-6  space-y-4">
      <MedicationIcon className="text-green-600 text-6xl" />
      <h2 className='text-black font-bold text-2xl'>Amoxicillin 250mg</h2>
{/* Rating */}
      <div className="flex mt-2 text-yellow-400">
        ⭐⭐⭐⭐⭐
        <span className="text-gray-500 text-sm ml-2">4.5</span>
      </div>
      {/* Price */}
      <div className='flex justify-between'>
      <p className=" text-lg font-bold mt-2">₹120</p>
      <span className='text-green-500'>In Stock</span>
</div>
      {/* Button */}
      <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600 transition">
        🛒 Add to Cart
      </button>
    </div>

{/* card 2 */}
 <div className="bg-white shadow-md border border-black rounded-xl p-6  space-y-4">
      <MedicationIcon className="text-green-600 text-6xl" />
      <h2 className='text-black font-bold text-2xl'>Amoxicillin 250mg</h2>
{/* Rating */}
      <div className="flex mt-2 text-yellow-400">
        ⭐⭐⭐⭐⭐
        <span className="text-gray-500 text-sm ml-2">4.5</span>
      </div>
      {/* Price */}
      <div className='flex justify-between'>
      <p className=" text-lg font-bold mt-2">₹120</p>
      <span className='text-green-500'>In Stock</span>
</div>
      {/* Button */}
      <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600 transition">
        🛒 Add to Cart
      </button>
    </div>

    


  </div>
</div>
    </>
  )
}

export default About
