'use client';
import React from 'react'
import Header from '../../components/book-appointment-component/header/page'
import Main from '../../components/book-appointment-component/main/page'
import { useUser } from '@clerk/nextjs';



export default function BookAppointment() {
  
  const {user}=useUser();

  return (
    <>
      <Header />
      <div className='flex justify-center'>
        <span className=' mt-5 text-2xl text-blue-800'>
          Welcome 
        </span>
        <span className=' mt-5 text-2xl text-green-600 ml-2'>
           {user?.fullName}
        </span>
        
      </div>
      <Main />
    </>
  )
}
