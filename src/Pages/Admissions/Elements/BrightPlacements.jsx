import React from "react";
import {Heading,SubHeading, Table, Paragraph, Card} from '../../../components/Defaults';
import * as data from '../../../data/Admissions/placements';

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Bright Placements"/>
            <SubHeading text='Outstanding and Assured Placements'/>
            <Paragraph list={[
                'Campus placements of AIT are amongst top two Engineering colleges in Pune University and even better than half of the NITs across India.'
            ]}/>
            <SubHeading text="Campus Placements of Last 5 years:"/>
            <Table.four items={data.Data} col1={data.col1} col2={data.col2} col3={data.col3} col4={data.col4}/>
            <SubHeading text="Highlights of Campus Placements (2021-22)"/>
            <Card.bullet items={data.Highlights} />
            <SubHeading text="Top Industries Based on Highest CTC incl RSUs (2021-22)"/>
            <Card.bullet items={data.Industries} />
            <SubHeading text="Special Contribution in Preparing Students"/>
            <Card.bullet items={data.Contributions} />
            </>
        );
    }
};