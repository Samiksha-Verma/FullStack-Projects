import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContex'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({speciality, docId}) => {

    const {doctors} = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
      if(doctors.length > 0 && speciality){
        const doctorsData = doctors.filter((doc)=> doc.speciality === speciality && doc._id != docId)
        setRelDoc(doctorsData)
      }
    }, [doctors,speciality,docId])
  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium'> Top Doctors to Book</h1>
      <p className='sm:w-1/3 text-center text-sm'>
        Simply browse through our extensive list of trusted doctors.
      </p>

      <div
        className='w-full grid gap-4 pt-5 gap-y-6 px-3 sm:px-0
                   grid-cols-1
                   sm:grid-cols-2
                   md:grid-cols-3
                   lg:grid-cols-5'
      >
        {relDoc.slice(0,5).map((items,index)=>(
          <div
            key={index}
            className='bg-blue-50 rounded-xl overflow-hidden cursor-pointer
                       transition-transform duration-300 hover:-translate-y-2'
          >
            <div onClick={()=>{navigate(`/appointment/${items._id}`); scrollTo(0,0)}} className='bg-blue-100 flex justify-center'>
              <img className='h-48 object-contain' src={items.image} alt="" />
            </div>

            <div className='p-4 text-center'>
              <div className='flex items-center justify-center gap-2 text-sm text-green-500 mb-1'>
                <p className='w-2 h-2 bg-green-500 rounded-full'></p>
                <p>Available</p>
              </div>
              <p className='font-medium'>{items.name}</p>
              <p className='text-sm text-gray-500'>{items.speciality}</p>
            </div>
          </div>
        ))}
      </div>

      <button onClick={()=>{navigate('/doctors'); scrollTo(0,0)}} className='mt-8 px-8 py-2 rounded-full bg-blue-100 text-sm hover:bg-blue-200 transition'>
        more
      </button>
    </div>
  )
}

export default RelatedDoctors
