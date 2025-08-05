import Image from 'next/image'
import React from 'react'
import { FaApple, FaGoogle } from 'react-icons/fa'

const MobileApp = () => {
  return (
    <div className='pt-16 pb-16'>
      <div className='w-[80%] mx-auto mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center'>
        <Image src="/images/globe.svg" alt='app' width={800} height={800} className='object-cover' />
        <div>
        <h1 className='text-2xl sm:text-4xl font-bold leading-8 sm:leading-12'>Connecting our user with iOS & Android apps. Download from iTune & Play store</h1>
        <p className=' mt-6 text-sm sm:text-base text-gray-800 leading-6 sm:leading-8 dark:text-gray-400'>
            Pick one of our stock themes, or create your custom theme with the most advanced theme editor on my online survey 
            building tool. We are driven beyond just finishing the projects. We want to find soliutions using our website & apps.
        </p>
        {/* download button */}
        <div className='sm:flex space-y-3 sm:space-y-8 space-x-4 mt-8'>
            {/*app store button */}
            <a href="#_" className='flex w-fit items-center ground border border-gray-400 px-4 py-3 rounded-md bg-gray-950 transition-all duration-300'>
                <FaApple className='text-2xl mr-2 text-white transition-all duration-300' />
                <div>
                    <p className='text-xs text-white transition-all duration-300'>Download on the</p>
                    <p className='text-sm text-white text-semibold transition-all duration-300'>App Store</p>
                </div>
            </a>
             {/*google play button */}
            <a href="#_" className='flex w-fit items-center ground border border-gray-400 px-4 py-3 rounded-md bg-gray-950 transition-all duration-300'>
                <FaGoogle className='text-2xl mr-2 text-white transition-all duration-300' />
                <div>
                    <p className='text-xs text-white transition-all duration-300'>Download on the</p>
                    <p className='text-sm text-white text-semibold transition-all duration-300'>Google Play</p>
                </div>
            </a>
             
        </div>
        </div>
      </div>
    </div>
  )
}

export default MobileApp
