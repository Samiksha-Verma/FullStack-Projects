import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <div
      className="flex flex-col items-center gap-4 py-16 text-gray-800"
      id="speciality"
    >
      <h1 className="text-3xl font-medium">Find By Speciality</h1>

      <p className="sm:w-1/3 text-center text-sm">
        Simply browse through our extensive list of trusted doctors, schedule your appointment hassle free.
      </p>

      {/* OUTER WRAPPER → CENTER CONTROL */}
      <div className="w-full flex justify-center">
        {/* INNER WRAPPER → SCROLL CONTROL */}
        <div className="flex gap-6 pt-5 px-4 overflow-x-auto overflow-y-hidden hide-scrollbar max-w-full">
          {specialityData.map((item, index) => (
            <Link onClick={()=>scrollTo(0,0)}
              key={index}
              to={`/doctors/${item.speciality}`}
              className="
                flex flex-col items-center flex-shrink-0
                min-w-[90px] sm:min-w-[120px]
                transition-transform duration-300 ease-out
                hover:-translate-y-2
                "
            >
              <img
                className="w-16 sm:w-24 mb-2 object-contain"
                src={item.image}
                alt=""
              />
              <p className="text-sm text-center whitespace-nowrap">
                {item.speciality}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SpecialityMenu
