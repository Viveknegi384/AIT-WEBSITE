import React from "react";

import MagazineCard from "../../../components/Cards/MagazineCard.jsx";
import {
  BrochureDataPlacement1,
  BrochureDataPlacement2,
  BrochureDataPlacement3,
  BrochureDataPlacement4,
} from "../../../data/Placements/details.js";
import {
  Archives2,
  Archives3,
  Archives4,
  Archives5,
} from "../../../data/StudentData/EMagazineAnnualData.js";
export default class extends React.Component {
  render() {
    return (
      <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
          Brochure/ Glimpses
        </h1>

        <div className='flex gap-8 flex-wrap justify-center sm:justify-normal'>
          <MagazineCard items={BrochureDataPlacement1}></MagazineCard>

          <MagazineCard items={BrochureDataPlacement3}></MagazineCard>

          <MagazineCard items={BrochureDataPlacement4}></MagazineCard>

          <MagazineCard items={Archives2}></MagazineCard>

          <MagazineCard items={Archives5}></MagazineCard>

          <MagazineCard items={Archives3}></MagazineCard>

          <MagazineCard items={Archives4}></MagazineCard>

          <MagazineCard items={BrochureDataPlacement2}></MagazineCard>
        </div>
      </div>
    );
  }
}
