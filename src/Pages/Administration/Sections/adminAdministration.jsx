import React from "react";
import HeadingPara from "../../../components/HeadingPara/HeadingPara"
import { heirchy } from "../../../assets/Images/Open";
import { admin } from "../../../data/Admin/AitAdmin";
export default function AdminAdministration() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Adminstration</h1>
      <HeadingPara items={admin}></HeadingPara>
      <img src={heirchy}/>
    </div>
  );
}
