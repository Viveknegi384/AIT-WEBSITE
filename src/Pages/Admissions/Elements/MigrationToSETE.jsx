import React from "react";
import {Heading, Card} from '../../../components/Defaults';
import * as data from '../../../data/Admissions/migrationSeTe';
import { pdf } from "../../../data/Admissions/pdf";

export default class extends React.Component{
    render(){
        return(
            <>
                <Heading text="Migration to Second/Third Year"/>
                {Object.entries(pdf.Migration).map(([key, value]) => (
                    <Card.pdf key={key} items={value}/>
                ))}

                <Card.bullet items={data.Migration} />
            </>
        );
    }
};