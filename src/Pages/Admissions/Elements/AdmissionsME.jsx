import React from "react";
import {
  Heading,
  SubHeading,
  Paragraph,
  Card,
} from "../../../components/Defaults";
import * as data from "../../../data/Admissions/migrationSeTe";
import { pdf, link } from "../../../data/Admissions/pdf";

export default class extends React.Component {
  render() {
    return (
      <>
        <Heading text='PG Admissions 2023-24: ME (Data Science)' />

        {Object.entries(pdf.AdmissionsME).map(([key, value]) => (
          <Card.pdf key={key} items={value} />
        ))}

        <Card.link items={link.SOP} />

        <Card.bullet items={data.PGAdmission} />

        <SubHeading text='Eligibility: Course Name-Data Sciences' />

        <Paragraph list={data.Eligibility} />

        <SubHeading text='UG Eligibility' />

        <Paragraph list={data.UGEligibility} />

        <SubHeading text='GATE Eligibility' />

        <Paragraph list={data.GATEEligibility} />

        <SubHeading text='Admission Contact Information' />

        <Card.bullet items={data.AdmissionContact} />
      </>
    );
  }
}
