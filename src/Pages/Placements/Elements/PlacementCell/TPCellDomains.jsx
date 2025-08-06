import React from "react";
import * as data from '../../../../data/Placements/domains.js';
import { Bullets, Heading } from "../../../../components/Defaults.jsx";

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Domains of T & P Cell"/>
            <Bullets list={data.domains}/>
            </>
        );
    }
};