import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContex'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'

const Appointment = () => {
  
  const {docId} = useParams()
  const {doctors, currencySymbol} = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  const fetchDocInfo  = async () =>{
    const DocInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(DocInfo)
  }

  const getAvailableSlots = () => {
  setDocSlots([])

  let today = new Date()

  for (let i = 0; i < 7; i++) {
    let currentDate = new Date(today)
    currentDate.setDate(today.getDate() + i)

    let endTime = new Date(currentDate)
    endTime.setHours(21, 0, 0, 0)

    if (i === 0) {
      currentDate.setHours(
        currentDate.getHours() >= 10 ? currentDate.getHours() + 1 : 10
      )

      if (currentDate.getMinutes() > 30) {
        currentDate.setMinutes(0)
        currentDate.setHours(currentDate.getHours() + 1)
      } else {
        currentDate.setMinutes(30)
      }
    } else {
      currentDate.setHours(10, 0, 0, 0)
    }

    let timeSlots = []

    while (currentDate < endTime) {
      timeSlots.push({
        datetime: new Date(currentDate),
        time: currentDate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })

      currentDate.setMinutes(currentDate.getMinutes() + 30)
    }

    setDocSlots(prev => [...prev, timeSlots])
  }
}


  useEffect(() => {
  fetchDocInfo()
}, [doctors, docId])

useEffect(() => {
  if (docInfo) getAvailableSlots()
}, [docInfo])

  useEffect(()=>{
  console.log(docSlots)
  },[docSlots])


  return docInfo && (
    <div>
      {/* Doctor details */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img className='bg-blue-500 w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
        </div>

        <div className=' flex-1 border border-gray-400 rounded-lg   p-8 py-7 bg-white mx-2 sm:mx-0 mt-[0px]'>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name} 
            <img className='w-5' src={assets.verified_icon} alt="" />
            </p>

              <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
                <p>
                  {docInfo.degree} - {docInfo.speciality}
                </p>
                <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
              </div>
        
              <div>
                <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>About <img src={assets.info_icon} alt="" /></p>
                <p className='text-sm text-gray-500 mx-w-[700px] mt-1'>{docInfo.about}</p>
              </div>
              <p className=' font-medium mt-4'>
                Appointment fee: <span>{currencySymbol}{docInfo.fees}</span>
              </p>
        </div>
      </div>
      {/* Booking slots */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {docSlots
  .filter(daySlots => daySlots.length > 0)
  .map((items, index) => (
    <div
      key={index}
      onClick={() => setSlotIndex(index)}
      className={`text-center py-6 min-w-16 rounded-full cursor-pointer
        ${slotIndex === index ? 'bg-blue-400 text-white' : 'border border-gray-600'}
      `}>
            <p>{daysOfWeek[items[0].datetime.getDay()]}</p>
            <p>{items[0].datetime.getDate()}</p>
          </div>
      ))}
        </div>
        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {docSlots.length && docSlots[slotIndex].map((item,index)=>(
            <p onClick={()=>setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-blue-400' : 'text-gray-400 border border-gray-300'}`} key={index}>
              {item.time.toLowerCase()}
            </p>
          ))}
        </div>
        <button className='bg-blue-500 text-white text-sm font-semibold px-14 py-3 rounded-full my-6'>Book an appointment</button>
      </div>
      {/* listing related doctors */}
      <RelatedDoctors docId = {docId} speciality={docInfo.speciality}/>
    </div>
  )
}

export default Appointment
