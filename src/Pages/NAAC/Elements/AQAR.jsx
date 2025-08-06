import React from "react";
import {Heading} from  "../../../components/Defaults";
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';
import {pdf} from '../../../data/NAAC/AQAR.js'

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="AQAR"/>
            <MultiplePdfCard items={pdf} />
            </>
        );
    }
};