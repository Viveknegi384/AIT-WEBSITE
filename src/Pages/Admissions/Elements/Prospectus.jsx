import React from "react";
import {Heading, Card} from '../../../components/Defaults';
import {pdf} from '../../../data/Admissions/pdf';

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Prospectus"/>
            {Object.entries(pdf.Prospectus).map(([key, value]) => (
                <Card.pdf key={key} items={value}/>
            ))}
            </>
        );
    }
};