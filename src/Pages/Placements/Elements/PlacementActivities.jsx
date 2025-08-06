import React from "react";
import {Heading,SubHeading, Card} from '../../../components/Defaults';
import {link} from '../../../data/Placements/details.js';

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Placement Activities"/>
            <SubHeading text="Seminars/ Workshops/ Guest Lectures Organised by T&P Cell"/>
            <Card.pdf items={link.Activities}/>
            </>
        );
    }
};