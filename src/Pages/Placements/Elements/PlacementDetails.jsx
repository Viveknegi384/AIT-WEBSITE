import React from "react";
import {Heading, Card} from '../../../components/Defaults';
import {link} from '../../../data/Placements/details.js';

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Placement Details"/>
            <Card.pdf items={link.Placements}/>
            </>
        );
    }
};