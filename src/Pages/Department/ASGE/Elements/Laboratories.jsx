import React from 'react'
import { Chemistrylab, Emlab, Fecomputerlab, PhysicsLab } from '../../../../assets/Images/Department_pic/AsgeImages'

function Laboratories() {
  return (
    <div>
        <div><h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Laboratories</h1></div>


        <div>
        

        

        {/* Physics Lab 1 */}

        <div className=' border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Physics Lab</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={PhysicsLab}/>

          <p className='text-black text-justify font-medium text-base leading-6 pt-8'>Area of Laboratory: 92 Sq.m</p>
          <p className='text-black text-justify font-medium text-base leading-6 '>Laboratory In-Charge : Ms M Chandola and Mr S Tanwade</p>
          <p className='text-black text-justify font-medium text-base leading-6 '>Technical Assistant : Mr Raghu Babar</p>

          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          
          <p  className='text-black text-justify font-medium text-base leading-6'> He Ne lasers, Microscopes, Hall effect set up, Michelson interferometer, ultrasonic interferometers, four probe set ups, spectrometers, refractometer and various other kits and instruments necessary for FE practicals and beyond</p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of Both Semester of First Year Students.</p>

        </div>


        {/* Mechanics Lab */}


        <div className=' pt-7 pb-0.5  border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Mechanics Lab</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={Emlab}/>

          <p className='text-black text-justify font-medium text-base leading-6 pt-8'>Area of Laboratory: 112 Sq.m</p>
          <p className='text-black text-justify font-medium text-base leading-6'>Laboratory In-Charge : Ms Anita Ahire</p>
          <p className='text-black text-justify font-medium text-base leading-6'>Technical Assistant : Ms Varsha Kulkarni</p>
          

          


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of Both Semester of First Year Students.</p>

        </div>


        {/*Chemistry Lab*/}


        <div className=' pt-7 pb-0.5  border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Chemistry Lab</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={Chemistrylab}/>

          <p className='text-black text-justify font-medium text-base leading-6 pt-8'>Area of Laboratory : 92 Sq. m</p>
          <p className='text-black text-justify font-medium text-base leading-6 '>Laboratory In-charge : Dr S Tiwari</p>
          <p className='text-black text-justify font-medium text-base leading-6 '>Technical Assistant : Ms Swati Salunkhe</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'> Colorimeter, pH meter, Single pan balance, Muffle furnace, Vacuum oven, Viscometer and various equipment necessary for FE practicals and beyond.

          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of Both Semester of First Year Students.</p>

        </div>




        {/* Computer Lab */}


        <div className=' pt-7 pb-[2px] border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Computer Lab</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={Fecomputerlab}/>

          <p className='text-black text-justify font-medium text-base leading-6 pt-8'>Area of Laboratory : 114.6 Sq. m</p>
          <p className='text-black text-justify font-medium text-base leading-6'>Laboratory In-charge : Dr Ganesh Mundhe</p>
          <p className='text-black text-justify font-medium text-base leading-6'>Technical Assistant : Mrs Varsha Sadavarte</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'>
          50 nos of Core I5 3rd generation HP Desktop.( Intel Q7 chipset),18.5 LED white screen monitors. The lab has 75 mbps internet connectivity and UPS power supply.
          
         
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of SE, TE, BE Students.</p>

        </div>

        </div>

        
    </div>
  )
}

export default Laboratories