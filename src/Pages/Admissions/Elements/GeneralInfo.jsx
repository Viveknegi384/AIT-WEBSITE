import React from "react";
import {
  Heading,
  Description,
  Table,
  Button,
} from "../../../components/Defaults";
import * as data from "../../../data/Admissions/seatMatrix";
import { pdf } from "../../../data/Admissions/pdf";

export default class extends React.Component {
  render() {
    return (
      <>
        <Heading text='General Information' />
        <Description
          text={`Admission to First Year Engineering : ${data.AcademicYear}`}
        />
        <Table.three
          items={data.Data}
          col1={data.col1}
          col2={data.col2}
          col3={data.col3}
        />
        <Button title='Read More' link={pdf.Genral_Info} />
      </>
    );
  }
}
