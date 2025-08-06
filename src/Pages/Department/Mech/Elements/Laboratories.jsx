import React from "react";
import {
  Mechlab1,
  Mechlab2,
  Mechlab3,
  Mechlab4,
  Mechlab5,
} from "../../../../assets/Images/Department_pic/MechImages";
import { Laboratoriespdf } from "../../../../../public/files/departments/Mech/Laboratories/index";
import { Link } from "react-router-dom";

function Laboratories() {
  return (
    <div>
      <div>
        <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
          Laboratories
        </h1>
      </div>

      <div>
        {/*Thermal Engineering II */}
        <div className=" border-b-[3px] border-cblue-50 mb-5">
          <p className=" text-black text-2xl font-bold">
            Thermal Engineering II
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Mechlab1}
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
              Equipment/Hardware :
            </p>
            <p className=" text-text font-medium text-justify">
              Multi-cylinder petrol engine test rig, Single cylinder diesel
              engine test rig (Computerized), Reciprocating air compressor, Bomb
              Calorimeter, Orsat apparatus, Cut-section of multi-cylinder
              engine.
            </p>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Thermodynamics, Applied Thermodynamics, Energy Engineering
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                Second and Final Year
              </li>
            </ul>
          </div>
        </div>
        {/* SAE-AIT Fabrication Facility */}
        <div className=" border-b-[3px] border-cblue-50 mb-5">
          <p className=" text-black text-2xl font-bold">
            SAE-AIT Fabrication Facility
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Mechlab2}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 60 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Mr Pankaj Dorlikar (Assistant Professor)
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr Pankaj Dorlikar (Assistant Professor)
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Equipment/Hardware :
            </p>
            <p className=" text-text font-medium text-justify">
              Teams from this club work on All Terrain and Formula type vehicles
              designed and fabricated by them for SAE BAJA/SUPRA competitions
            </p>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Thermodynamics, Applied Thermodynamics, Energy Engineering
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                Second Third and Final Year
              </li>
            </ul>
          </div>
        </div>
        {/*Computer Aided Manufacturing 1*/}
        <div className=" border-b-[3px] border-cblue-50 mb-5">
          <p className=" text-black text-2xl font-bold">
            Computer Aided Manufacturing
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Mechlab3}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 60 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Mr Pankaj Dorlikar (Assistant Professor)
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr Pankaj Dorlikar (Assistant Professor)
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Equipment/Hardware :
            </p>
            <p className=" text-text font-medium text-justify">HMT CNC Lathe</p>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                In-built G-code, M-code constructor, Abaqus software, Mastercam
                X18, MSC University Bundle, Hyperworks 17, Matlab 18, SAM
                7.0,Catia V6, Star CCM+, Scilab, Anaconda Navigator (Python)
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                CAD/CAM and Automation, Workshop Practices and Basic Mechanical
                Engineering
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                First and Final Year
              </li>
            </ul>
          </div>
        </div>
        {/* Fluid Engineering & Mechatronics Lab */}
        <div className=" border-b-[3px] border-cblue-50 mb-5">
          <p className=" text-black text-2xl font-bold">
            Fluid Engineering & Mechatronics Lab
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Mechlab4}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 181 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Dr J D Patil (Associate Professor)
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr E R Gargote
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Equipment/Hardware :
            </p>
            <p className=" text-text font-medium text-justify">
              Pelton wheel turbine, Francis turbine test rig, Kaplan turbine
              test rig, Variable speed centrifugal pump test rig, Gear pump test
              rig, Advanced pneumatic trainer, Impact of jet apparatus,
              Electrical analog apparatus, Bernoulli's apparatus, Reynolds's
              apparatus, Pipe friction apparatus, Advanced hydraulic trainer,
              Advanced Electro-Pneumatic trainer
            </p>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Software :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                PLC
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Turbo Machinery, Mechatronics, Fluid power control Lab and Fluid
                Mechanics
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                Second and Final Year
              </li>
            </ul>
          </div>
        </div>
        {/* Heat Transfer and Basic Mechanical Engineering Lab */}
        <div className=" border-b-[3px] border-cblue-50 mb-4">
          <p className=" text-black text-2xl font-bold">
            Heat Transfer and Basic Mechanical Engineering Lab
          </p>
          <img
            className="lg:w-3/5 w-[85%] sm:w-[75%] pt-7 mx-auto lg:mx-0"
            src={Mechlab5}
          />

          <p className="text-black text-justify font-medium text-base leading-6 pt-8">
            Area of Laboratory: 80 Sq.m
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Laboratory In-Charge : Mr. S M Gaikwad (Assistant Professor)
          </p>
          <p className="text-black text-justify font-medium text-base leading-6 ">
            Lab Assistant : Mr E R Gargote
          </p>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Equipment/Hardware :
            </p>
            <p className=" text-text font-medium text-justify">
              Thermal conductivity of insulating power, Parallel flow counter
              flow heat exchanger, Emmisivity apparatus, Pin fin loosing heat in
              natural convection, Forced convection apparatus, Natural
              convection apparatus, Critical heat flux apparatus, Heat
              conduction from composite wall, Thermo couple calibration set up,
              Stefan Boltzmann apparatus, Thermal conductivity of metal rod
              apparatus
            </p>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Practicals Conducted :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6">
                Heat Transfer, Basic Mechanical Engineering
              </li>
            </ul>
          </div>

          <div>
            <p className="pt-5 text-cblue-50 text-base font-medium leading-6 pb-1">
              Utilization of Laboratory :
            </p>
            <ul className="list-disc ml-5">
              <li className="text-black text-justify font-medium text-base leading-6 pb-8">
                First (All Branches) and Third Year
              </li>
            </ul>
          </div>
        </div>
        <h1 className="text-cblue-50 text-2xl">
          <Link to={Laboratoriespdf} target="_blank">
            More Laboratories...
          </Link>
        </h1>
      </div>
    </div>
  );
}

export default Laboratories;
