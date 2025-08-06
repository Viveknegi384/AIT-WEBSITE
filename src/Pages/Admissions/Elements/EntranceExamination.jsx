import React from "react";
import {Heading, SubHeading, Card, Paragraph} from '../../../components/Defaults';
import * as data from '../../../data/Admissions/entranceExam';

export default class extends React.Component{
    render(){
        return(
            <>
            <Heading text="Entrance Examination"/>

            <Paragraph 
            list={['AIT admission is based on the All India Ranking obtained in the Joint Entrance Exam (Main) conducted by National Testing Agency (NTA) and some weightage is given for wards of disabled Soldiers, War Widows and Gallantry Award winners.']}
            bold
            />

            <Paragraph 
            list={['All applicants are therefore required to appear in JEE Main 2024, the best of the two percentile scores will be considered by NTA for preparation of JEE (Main) final merit list and All India Rank. (In AIT, last year’s last admitted student’s All India Ranking was 1,89,573).']}
            />

            <SubHeading text = "JEE (Main) 2023 Application Form and Date of Exams"/>
            <Card.blank items={data.Status} bold/>
            <Card.bullet items={data.AppForm} heading='AIT Application Form' HeadingColor='text-sub_heading' />
            <Card.bullet items={data.Note} heading='Note:' HeadingColor='text-sub_heading' /> 
            </>
        );
    }
};