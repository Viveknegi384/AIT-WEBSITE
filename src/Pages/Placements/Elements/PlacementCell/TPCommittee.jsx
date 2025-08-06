import React from "react";

import * as data from '../../../../data/Placements/tpcommittee';
import { Bullets, Description, Heading, SubHeading } from "../../../../components/Defaults";

export default class extends React.Component {
  render() {
    return (
      <>
        <Heading text="T & P Committee" />
        <SubHeading text="Objectives" />
        <Bullets list={data.obj} />
        <SubHeading text="Core T&P Team" />
        <Bullets list={data.coretp} />

        <SubHeading text="Faculty Placement Representative" />
        <Bullets list={data.faculty} />
        <SubHeading text="Student Placement Representative" />
        <Description text="Information Technology" />
        <Bullets list={data.it} />

        <Description text="Mechanical Engineering" />
        <Bullets list={data.mech} />

        <Description text="Electronic & Telecommunication" />
        <Bullets list={data.entc} />

        <Description text="Computer Engineering" />
        <Bullets list={data.comp} />
      </>
    );
  }
}
