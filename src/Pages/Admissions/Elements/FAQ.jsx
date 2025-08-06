import React from "react";
import {Heading} from '../../../components/Defaults';
import * as data from '../../../data/Admissions/faq';
import ControlledAccordions from "../../../components/DropTable/DropTable";

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="FAQ"/>
           <ControlledAccordions QnA={data.QnA}/>
            </>
        );
    }
};