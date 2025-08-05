import React from 'react'
import HowItWorkCard from './HowItWorkCard'

const HowItWork = () => {
  return (
    <div>
      <h1 className='text-xl sm:text-2xl text-center font-semibold'>
        Lets see how it works</h1>
        <div className='w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>
            <div>
                <HowItWorkCard num="01" image="/images/globe.svg" title="Become a Delivery Man" description="As a delivery driver, you'll
                make reliable money-working anywhere"/>  
            </div>
             <div>
                <HowItWorkCard num="02" image="/images/globe.svg" title="Become a Partner" description="Grow your business and reach new customers
                by partnering with us."/>  
            </div>
             <div>
                <HowItWorkCard num="03" image="/images/globe.svg" title="Try Android/iOS App" description="Get the best DoorDash experince
                with live oder tracking"/>  
            </div>
        </div>
    </div>
  )
}

export default HowItWork
