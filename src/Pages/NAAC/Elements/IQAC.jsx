import React from "react";
import {Heading} from  "../../../components/Defaults";
import MultiLinkCard from "../../../components/Cards/MultiLinkCard";
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';
import {links, pdf} from '../../../data/NAAC/IQAC.js'

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="IQAC"/>
            <MultiLinkCard items={links.Composition}/>
            <MultiplePdfCard items={pdf} />
            </>
        );
    }
};