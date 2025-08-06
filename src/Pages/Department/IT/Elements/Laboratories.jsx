import React from 'react'
import { hardwarelab, lab1, lab2, lab3, mllab, sl1 } from '../../../../assets/Images/Department_pic/ITImages'

function Laboratories() {
  return (
    <div>
        <div><h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Laboratories</h1></div>


        <div>
        <p className=' text-text font-medium text-justify'>The department is equipped with state of art, Ultra-modern and sophisticated programming labs and classrooms with fully updated faculty. The department has a well-established LAN of 140 IBM and HP machines. The ambience and the ergonomic design of the labs enhance students' appetite for acquiring programming skills. The internet facility with 500Mbps leased line and Wi-Fi is available to the students.</p>
        <br></br>
        <p className='text-text font-medium text-justify'>The department has following</p>

        <div className='mb-8 flex gap-12 flex-wrap justify-center lg:justify-normal'>
{/*===============LeftCard Starts here============= */}
          <div className=' p-1 font-medium mt-[1.25rem] border rounded-2xl shadow-box_shadow w-[24rem]'>

            <p className=' text-black font-bold px-2 mt-2 mb-4'>Laboratories:</p>
            
            <ul className='list-disc px-6 text-justify mb-2 text-base'>
              <li>
              Machine Learning Lab equipped with high configuration PCs with 1 HPC server used for R&D and projects.
              </li>

              <li>Programming Lab I & Lab II equipped with latest PCs used for programming in C & C++.
              </li>

              <li>Lab III equipped with high configuration PCs with 2 servers used for .NET, Networking Labs etc.
              </li>

              <li>All systems are dual boot.
              </li>                 

              <li>An ultra modern lecture hall equipped with video projection systems and class room for conventional as well as e-learning needs of the student.
              </li>


              
            </ul>
          </div>
{/*===============LeftCard Ends here============= */}
{/*===============RightCard Starts here============= */}
          <div className=' p-1  font-medium mt-[1.25rem] border rounded-2xl shadow-box_shadow w-[24rem]'>
          <p className=' text-black font-bold px-2 mt-2 mb-4'>Software :</p>
          
          <ul  className='list-disc px-6 text-justify mb-2 text-base'>
            <li>Oracle 10g-100 user</li>
            <li>IBM Rational Software Architect - 30 user</li>
            <li>IBM Rational Suite Enterprise – 30 user</li>
            <li>Packet Tracer 5.3</li>
            <li>Network Simulator 2 and 3</li>
          </ul>

          </div>
{/*===========RightCard Ends here============= */}          
        </div>
        {/* flex ends here */}

        {/* Software Lab 1 */}

        <div className=' border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Software Lab-1</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={sl1}/>

          <p className='pt-1.5 font-bold'>Area of Laboratory : 81.00 Sq. m</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : HP EliteDesk 800 G1 TWR, HP i7, LCD Projector, HP EliteDesk 800 G1 TWR, HP i7, LCD Projector, Workstation Hardware: 1 x Intel Xeon 16 Core CPU, 4 x 16GB DDR4 ECC RAM, 1 x 2TB 2.5” SATA 6Gb/s 7.2K RPM HDD’s, 1 x 240 GB 2.5” SATA 6Gb/s, SSD’s, 1 x 800W SMPS Power supply , Tower Mount Cabinet chassis, 18” Display compatible for workstation, USB Mouse & Keyboard, GPU: 1x 24GB NVIDIA GeForce RTX 3090 (Ampere Architecture), Inference/Deployment Embedded Platform, Camera Setup: Thermal camera, 3D- Stereo camera, Night vision camera, IP camera – wireless, USB camera, AIOT Lab Setup.
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of Both Semester of First Year Students.</p>

        </div>


        {/* Ml lab */}


        <div className=' pt-7 pb-0.5  border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Machine Learning Lab</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={mllab}/>

          <p className='pt-1.5 font-bold '>Area of Laboratory : 81.00 Sq. m</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : HP Elite Desk 800 G1 TWR, Intel Core i5,HP 6300 i5 Promicro Tower ,Cisco SRW 2024 (24 Port),10 KVA UPS & Battery 12 V SMF 26AH,DL-P Projector Panasonic, HP-280 G3M I7 Dos HP-i7, Intel Core I7-6700 (3.4Ghz,8MB Cache,4Coores), HP Core i5-4570,3.2 GHz, Cisco Access Point WAP 321, Logitech R800 Professional Presenter, LG Splitter Air Conditioner 2T, Web Cam Zebronics USB, Head Phones Zebronics
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of SE, TE, BE Students.</p>

        </div>


        {/*IT Programming Lab 1*/}


        <div className=' pt-7 pb-0.5  border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>IT Programming Lab 1</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={lab1}/>

          <p className='pt-1.5 font-bold'>Area of Laboratory : 81.38 Sq. m</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : HP i5 6300 Pro Micro Tower, HP i5 6200 Pro Micro Tower, Lenovo D2C, IBM Think Center, HP LaserJet Printer 1020, HP - 7400 Scanner, 7.5 KVA UPS<br/>
          <span className='font-semibold'>Software : </span> :Windows 7/Windows 8/Fedora 19, Oracle 10g,IBM Rational Software Architect, IBM Rational Suite Enterprise, Visual Studio 6.0, JDK1.6, Eclipse, Turbo C,C++, Visual Studio 10, SQL Server 2008, Office 2007
          Practicals Conducted : Computer Lab-VII, Computer lab-IX, Software lab-V
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of SE, TE, BE Students.</p>

        </div>




        {/* IT Programming Lab 2 */}


        <div className=' pt-7 pb-[2px] border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>IT Programming Lab 2</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={lab2}/>

          <p className='pt-1.5 font-bold'>Area of Laboratory : 53.76 Sq. m</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : HP i5 6300 Pro Micro Tower, HP Compaq Elite 8300 Micro Tower, Lenovo D2C , Think Center, IBM Think Center, LCD Projector Sharp Model,7.5 KVA UPS<br/>
          <span className='font-semibold'>Software</span> :Windows 7/Windows 8/Fedora 19, Oracle 10g,, Visual Studio 6.0, JDK1.6, Eclipse, Turbo C,C++, Visual Studio 10, SQL Server 2008, Office 2007 .
          <br/>
          <span className='font-semibold'>Practicals Conducted</span> : Computer Lab-VII, Computer lab-IX, Software lab-V, Computer Graphics lab, Object oriented Programming lab, Software lab-I
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of SE, TE, BE Students.</p>

        </div>




        {/* Hardware  lab */}


        <div className=' pt-7 pb-0.5  border-b-[3px] border-cblue-50'>
          <p className=' text-black text-2xl font-bold'>Hardware  Lab</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={hardwarelab}/>

          <p className='pt-1.5 font-bold'>Area of Laboratory : 81.38 Sq. m</p>
          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : Hardware :Microcontroller 8051 Kit, Digital kits, Microprocessor Kit<br/>
          <span className='font-semibold'>Software : </span>VHDL, Xilinx, Keil, TASM<br/>
          <span className='font-semibold'>Practicals Conducted : </span>Processor interfacing lab, Digital Electronics & Logic design lab
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of SE, TE, BE Students.</p>

        </div>




        {/* IT Programming Lab-3 */}


        <div className=' pt-7 pb-0.5 border-b-[3px] border-[#4C6BF1]'>
          <p className=' text-black text-2xl font-bold'>IT Programming Lab-3</p>
          <img className='lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0' src={lab3}/>

          <p className='pt-1.5 font-bold'>Area of Laboratory : 81.38 Sq. m</p>
          <p className='pt-7 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : IBM PC Think Center DC, i3 Workstation, HP Scanner G2410, LCD Projector, 11KVA UPS, PA System , HDMI to USB Video Bridge (Osprey video capture)<br/>
          <span className='font-semibold'>Software : </span>Windows 8.1 /Ubuntu 14, JDK1.6, Eclipse, Turbo C,C++, Packet Tracer, NS2.34, AutoCad 2004, Visual Studio 10, SQL Server 2012, Office 2010/2013<br/>
          <span className='font-semibold'>Practicals Conducted : </span> Software Lab - IV, Processor Interfacing lab and Digital Electronics & Logic design lab
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For Conducting Practicals of SE, TE, BE Students.</p>

        </div>


        <div className=' pt-7 pb-0.5 border-b-[3px] border-[#4C6BF1]'>
          <p className=' text-black text-2xl font-bold'>IT Programming Lab-3</p>
        

          <p className='pt-1.5 font-bold'>Area of Laboratory : 53.76 Sq. m</p>
          <p className='pt-7 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Laboratory Resources :</p>

          <p className='text-black text-justify font-medium text-base leading-6'><span className='font-semibold'>Hardware</span> : HP i5 6300 Pro Micro Tower, HP i5 6200 Pro Micro Tower, Lenovo D2C, IBM Think Center, HP LaserJet Printer 1020, HP - 7400 Scanner<br/>
          <span className='font-semibold'>Software : </span>Windows 10 /Ubuntu 16.04, JDK1.6, Eclipse, Turbo C,C++, Packet Tracer, NS2.34, AutoCad 2004, Visual Studio 10, Office 2010/2013, IBM Rational Seed Program RSA, IBM Rational Seed Program RSA, NetSim Component -5 & 6 (Sensor Netsim), NetSim

Practicals Conducted : Project work<br/>
          <span className='font-semibold'>Practicals Conducted : </span> Project work
          </p>


          <p className='pt-5 text-cblue-50 text-base font-medium leading-6 pb-2.5'>Utilization :</p>
          <p className='text-black text-justify font-medium text-base leading-6 pb-8'>For BE</p>

        </div>
        


        </div>

        
    </div>
  )
}

export default Laboratories