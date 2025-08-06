import React from "react";
import { Heading, Card, SubHeading } from '../../../components/Defaults';
import { contact } from '../../../data/Placements/details.js';

export default class extends React.Component {
    render() {
        return (
            <>
                <Heading text="Contact Us" />
                <SubHeading text="Prof Manoj S Khaladkar (Training & Placement Officer)" black />
                <Card.bullet heading={`ARMY INSTITUTE OF TECHNOLOGY, Dighi Hills, Pune-411015`} HeadingColor={'text-cblue-50'} items={contact} />
            </>
        );
    }
};