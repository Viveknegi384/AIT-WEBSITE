import React from "react";
import {Heading, Card} from '../../../components/Defaults';
import * as data from '../../../data/Admissions/migrationSeTe';
import { pdf, link } from "../../../data/Admissions/pdf";

export default class extends React.Component{
    render(){
        return(
            <>
                <Heading text="Admission Contact Information"/>

                <Card.bullet items={data.ContactInfo} />
            </>
        );
    }
};