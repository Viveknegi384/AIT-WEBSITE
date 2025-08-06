import React from "react";
import {
  Complab1,
  Complab2,
  Complab3,
  Complab4,
  Complab5,
  Complab6,
  Complab7,
} from "../../../../assets/Images/Department_pic/CompImages";

function Laboratories() {
  return (
    <div>
      <div>
        <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
          Laboratories
        </h1>
      </div>

      <div>
        <div className=" text-text font-medium text-justify ml-5">
          <ul className="list-disc">
            <li>
              The department is equipped with state of art, ultra-modern and
              sophisticated programming labs and classrooms with fully updated
              facility.
            </li>
            <li>
              The department has a well-established LAN of 150 Machines. The
              ambience and the ergonomic design of the labs enhance students'
              appetite for acquiring programming skills.
            </li>
            <li>
              The department has a well-established LAN of 150 Machines. The
              ambience and the ergonomic design of the labs enhance students'
              appetite for acquiring programming skills.
            </li>
          </ul>
        </div>

        <br></br>
        <p className="text-text font-medium text-justify">
          The department has following
        </p>

        <div className="mb-8 flex gap-12 flex-wrap justify-center lg:justify-normal">
          {/*===============LeftCard Starts here============= */}
          <div className=" p-1 font-medium mt-[1.25rem] border rounded-2xl shadow-box_shadow w-[24rem]">
            <p className=" text-black font-bold px-2 mt-2 mb-4">
              Laboratories:
            </p>

            <ul className="list-disc px-6 text-justify mb-2 text-base">
              <li>
                CSL Lab I & CSL Lab II equipped with 60 PCs used for programming
                in C, C++, JAVA, Python, R programming, DBMS, Visual Studio and
                Android programming
              </li>

              <li>
                CSL Lab III equipped with 25 PCs used for programming in C, C++,
                JAVA and Visual Studio and cloud computing setup.
              </li>

              <li>
                Hardware Lab (Texas Lab) equipped with 30 PC's, have hardware
                instruments to conduct hardware practical's. Lab also consists
                kits of BEGALBONE BLACK to perform mini-projects on embedded
                system etc.
              </li>

              <li>
                CSL IV equipped with 20 PCs used for programming in C, C++, JAVA
                programming
              </li>

              <li>
                CSL V equipped with 20 PCs used for programming in C, C++, JAVA
                programming
              </li>
              <li>
                CSL VI equipped with 05 PCs used for students, Cyber Security
                Project, BE Project
              </li>
            </ul>
          </div>
          {/*===============LeftCard Ends here============= */}
          {/*===============RightCard Starts here============= */}
          <div className=" p-1  font-medium mt-[1.25rem] border rounded-2xl shadow-box_shadow w-[24rem]">
            <p className=" text-black font-bold px-2 mt-2 mb-4">Software :</p>

            <ul className="list-disc px-6 text-justify mb-2 text-base">
              <li>Open source software’s (java, python, g++, php etc.…)</li>
              <li>Microsoft Windows 8 and Windows 10</li>
              <li>Microsoft project</li>
              <li>Microsoft Office 2013</li>
              <li>Code Block</li>
              <li>Visual Studio</li>
              <li>Oracle 11g</li>
              <li>Sift/ Caine</li>
              <li>VMWare</li>
              <li>Masm/ Nasm</li>
              <li>Mongo DB/ MySQL</li>
              <li>QT framewor</li>
              <li>Wireshark/Ethereal and Packet Tracer</li>
              <li>Raspberry Pi/Arduino Programming</li>
              <li>Unity, C#, Blender</li>
            </ul>
          </div>
          {/*===========RightCard Ends here============= */}
        </div>
        {/* flex ends here */}

        {/* Hardware Lab

 */}

        <div className=" border-b-[3px] border-cblue-50">
          <p className=" text-black text-2xl font-bold">Hardware Lab</p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab1}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 105 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof. Sushama Shirke
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr Deolankar U P
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                IBM Netvista A 30, 1GB RAM, 40GB HDD, KB, Mouse and CRT Monitor
              </li>

              <li className="text-black text-justify font-medium text-base leading-6">
                {" "}
                LCD Projector, UPS system. Hardware Kits 8086,8051/31 and
                interfacing cards, Digital
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                Trainer kit, Digital Multi-meter and DC Power supply unit
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 8.1, NASM and XPO86
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - Digital Electronics and Logic Design
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - Microprocessor and Interfacing Lab
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For SE Comp
              </li>
            </ul>
          </div>
        </div>

        {/*Computer Software LAB I */}

        <div className=" border-b-[3px] border-cblue-50 pt-7">
          <p className=" text-black text-2xl font-bold">
            Computer Software LAB I
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab2}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 77.5 Sq.m.
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof. N.k.Bansode
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Ms Shrddha Suvrnakar
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Lenovo Think Center, Intel i5, 4GB RAM, 500GB HDD, KB, Mouse and
                LCD Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                {" "}
                HP COMPAQ Deskpro SB 6300, Intel i5, 8GB RAM, 500GB HDD, KB,
                Mouse and LCD Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                LCD Projector, UPS system.
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 8.1/ Windows 10/Fedora 20, CAINE, Visual Studio 12,
                JDK1.7, Eclipse, MYSQL Server, ORACLE
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - Data Structure and Problem Solving
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - Programming Lab
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                TE - Programming Lab
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                TE - Programming Lab
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For SE, TE & BE
              </li>
            </ul>
          </div>
        </div>

        {/*Computer Software LAB II*/}

        <div className=" border-b-[3px] border-cblue-50 pt-7">
          <p className=" text-black text-2xl font-bold">
            Computer Software LAB II
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab3}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 77.5 Sq.m.
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof. A.P.Sathe
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Ms Priyanka Holkar
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                HP COMPAQ Deskpro SB 6300, Intel i5, 8GB RAM, 500GB HDD, KB,
                Mouse and LCD Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                HP COMPAQ Deskpro SB 6200, Intel i5, 4GB RAM, 500GB HDD, KB,
                Mouse and LCD Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                LCD Projector, UPS system.
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 8.1, Windows 10, Fedora 20, CAINE, Visual Studio 12,
                JDK1.7, Eclipse, MYSQL Server, ORACLE
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - Operating Systems and Administration
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - OOMP
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                TE - Programming Lab II & III BE- Elective II, Elective III
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For SE Comp
              </li>
            </ul>
          </div>
        </div>

        {/* Computer Software LAB III */}

        <div className=" border-b-[3px] border-cblue-50 pt-7">
          <p className=" text-black text-2xl font-bold">
            Computer Software LAB III
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab4}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 80 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof. A.P. Kadam
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr K Prakash
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                IBM Netvista A 30, 1GB RAM, 40GB HDD, KB, Mouse and CRT Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                {" "}
                LCD Projector, UPS system. Hardware Kits 8086,8051/31 and
                interfacing cards, Digital
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                Trainer kit, Digital Multi-meter and DC Power supply unit
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 8.1, Fedora 20,Visual Studio 12, JDK1.7, Eclipse, MYSQL
                Server, ORACLE
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                SSE – PBL,CG,OOP,DSL
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                TE- CNS, WT
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                BE – Project
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For SE, TE, BE Comp
              </li>
            </ul>
          </div>
        </div>

        {/* Computer Software LAB IV */}

        <div className=" border-b-[3px] border-cblue-50 pt-7">
          <p className=" text-black text-2xl font-bold">
            Computer Software LAB IV
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab5}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 70 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof.M.B. Lonaree
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr Mr K Prakash
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                HP Core i7, 3.22GHz, 6MB Cache, Chipset Intel Q8, 4GB RAM, 500GB
                HDD, KB, Mouse and LCD Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                {" "}
                LCD Projector, UPS system
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 8, Fedora 20, Visual Studio 12, JDK1.7, Eclipse, MYSQL
                Server, ORACLE
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                TE- Computer Networks & security, Web Technology
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                BE – Project
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                SE – Project Based Learning-II, Computer Graphics, Object
                Oriented Programming, Data Structure Lab
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For SE Comp ,TE Comp & BE Comp
              </li>
            </ul>
          </div>
        </div>

        {/* Computer Software LAB V*/}

        <div className=" border-b-[3px] border-cblue-50 pt-7">
          <p className=" text-black text-2xl font-bold">
            Computer Software LAB V
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab6}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 77.5 Sq.m.
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof.(Dr.)R Jayadevan
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr Ravindra Desai
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Lenovo Intel core 2 duo, 3GB RAM, 250GB HDD, KB, Mouse and LCD
                Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                {" "}
                LCD Projector, UPS system.
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 8, Windows 10, Fedora 20, Visual Studio 12, JDK1.7,
                Eclipse
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                SE - Soft Skill, Microprocessor Architecture
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                Employment Skill Development Lab
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                BE - Object Oriented Modelling and Design
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For SE, TE, BE Comp
              </li>
            </ul>
          </div>
        </div>

        {/* Computer Software LAB VI & Incubation Center*/}

        <div className=" border-b-[3px] border-cblue-50 pt-7">
          <p className=" text-black text-2xl font-bold">
            Computer Software LAB VI & Incubation Center
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Complab7}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 115 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Prof.M.B. Lonare
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr K Prakash
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Hardware :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                HP Core i7, 3.22GHz, 6MB Cache, Chipset Intel Q8, 8GB RAM, 500GB
                HDD, KB, Mouse and LCD Monitor
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                LCD Projector, UPS system
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Windows 10, Fedora 20, Visual Studio 12, JDK1.8, Eclipse, MYSQL
                Server, ORACLE
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                BE – Project
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                TE- Cloud Computing
              </li>
              <li className="text-black text-justify font-medium text-base leading-6">
                Cyber Security Project
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                For TE , BE Comp & Cyber Security Project
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Laboratories;
