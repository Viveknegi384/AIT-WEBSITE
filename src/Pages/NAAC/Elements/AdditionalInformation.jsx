import React from "react";
import {Heading} from  "../../../components/Defaults";
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';
import {pdf} from '../../../data/NAAC/AdditionalInfo.js'

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Additional Information"/>
            <MultiplePdfCard items={pdf} />
            </>
        );
    }
};