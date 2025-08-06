import React from "react";
import {Heading, Bullets} from '../../../../components/Defaults.jsx';
import {highlights} from '../../../../data/Placements/details.js';

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Placement Highlights"/>
            <Bullets list={highlights}/>
            </>
        );
    }
};