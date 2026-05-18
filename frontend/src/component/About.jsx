import React from 'react'
import Header from './header'
import Footer from './footer'

const About = () => {
  return (
    <div>
      <Header/>
      <div className='w-full h-auto bg-[#f6f6f6] mt-36 flex flex-col  py-10 px-20 gap-5 '>
        <h1 className='text-3xl font-[700]  text-center'>We have 15 years of trusted service experience</h1>
            <div className='flex justify-between gap-5 '>
                <div className='w-auto h-[100vh]'>
                    <img className='w-full h-full' src="hp-envy-34.jpg" alt="" />
                </div>
                <div className='flex-col flex w-[55%] py-5 px-5'>
                    <h1 className='text-2xl font-[700] '>Why Choose Us?</h1>
                    <div className=' mt-5 flex flex-col gap-5'>
                        <li className='font-[500] text-md text-[#777777]'>Quality Assurance:</li>
                        <p className='text-[#777777] m'>Our experienced technicians carefully inspect and refurbish each laptop and desktop to ensure they meet or exceed manufacturer specifications. You can trust in the reliability and performance of our products.</p>
                    </div>
                    <div className=' mt-5 flex flex-col gap-5'>
                        <li className='font-[500] text-md text-[#777777]'>Affordability:</li>
                        <p className='text-[#777777] m'>We believe that everyone should have access to affordable technology. Our competitive prices make it possible for you to get the computing power you need without breaking the bank.</p>
                    </div>
                    <div className=' mt-5 flex flex-col gap-5'>
                        <li className='font-[500] text-md text-[#777777]'>Sustainability:</li>
                        <p className='text-[#777777] m'>We're committed to reducing electronic waste by giving devices a second life. By choosing a refurbished laptop or desktop from us, you're contributing to a more sustainable future.</p>
                    </div>
                    <div className=' mt-5 flex flex-col gap-5'>
                        <li className='font-[500] text-md text-[#777777]'>Customer Satisfaction:</li>
                        <p className='text-[#777777] m'>Your satisfaction is our priority. Our dedicated customer support team is here to assist you throughout your shopping journey, from selecting the right device to post-purchase support.</p>
                    </div>
                </div>
            </div>
            <div className='flex gap-10'>
            <div className='w-[45%] h-[25vh] bg-white flex flex-col justify-center items-center gap-1 py-5 px-5 text-center'>
                <h1 className='text-lg font-[600] '>Our Vision</h1>
                <p className='text-sm text-[#777777]'>Digital Refurb provides consumers with a more affordable option for purchasing a refurbished laptop while still offering a reliable and functional device.</p>
            </div>
            <div className='w-[45%] h-[25vh] bg-white flex flex-col justify-center items-center gap-1 py-5 px-5 text-center'>
                <h1 className='text-lg font-[600] '>Our Mission</h1>
                <p className='text-sm text-[#777777]'>To offer refurbished laptops and affordable choices to a variety of customers and enterprises, in order to deliver cost-effective and dependable solutions</p>
            </div>
            </div>
            
      </div>
      <Footer/>
    </div>
  )
}

export default About
