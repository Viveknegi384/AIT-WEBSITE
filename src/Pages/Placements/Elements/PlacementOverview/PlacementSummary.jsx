import React from "react";
import { Heading, SubHeading, Table } from '../../../../components/Defaults';
import * as data from '../../../../data/Placements/summary';
import { CompGraph, EntcGraph, ItGraph, MechGraph, OverallGraph } from "../../../../assets/Images/PlacementGraphs";

export default class extends React.Component {
    render() {
        return (
            <>
                <Heading text="Placement Summary" />

                {/* Overall Placements Section */}
                <SubHeading text="Overall Placements" />
                <div className="flex flex-col items-center">
                    <Table.placement 
                      items={data.Overall} 
                      median 
                      columnStyle={{minWidth: '150px', padding: '40px 15px'}} // Increased padding for header
                    />
                    <img 
                      src={OverallGraph} 
                      alt="Overall Placements Graph" 
                      className="w-full h-auto mt-4 mb-8" // Added margin-bottom
                    />
                </div>

                {/* Computer Engineering Section */}
                <SubHeading text="Computer Engineering" />
                <div className="flex flex-col items-center">
                    <Table.placement 
                      items={data.Comp} 
                      median 
                      columnStyle={{minWidth: '150px', padding: '20px 15px'}} // Increased padding for Computer Engineering
                    />
                    <img 
                      src={CompGraph} 
                      alt="Computer Engineering Graph" 
                      className="w-full h-auto mt-4 mb-8" // Added margin-bottom
                    />
                </div>

                {/* Electronics & Telecommunication Engineering Section */}
                <SubHeading text="Electronics & Telecommunication Engg" />
                <div className="flex flex-col items-center">
                    <Table.placement 
                      items={data.ETE} 
                      median 
                      columnStyle={{minWidth: '150px', padding: '20px 15px'}} // Increased padding for ETE
                    />
                    <img 
                      src={EntcGraph} 
                      alt="Electronics & Telecommunication Graph" 
                      className="w-full h-auto mt-4 mb-8" // Added margin-bottom
                    />
                </div>

                {/* Mechanical Engineering Section */}
                <SubHeading text="Mechanical Engg" />
                <div className="flex flex-col items-center">
                    <Table.placement 
                      items={data.ME} 
                      median 
                      columnStyle={{minWidth: '150px', padding: '20px 15px'}} // Increased padding for Mechanical Engineering
                    />
                    <img 
                      src={MechGraph} 
                      alt="Mechanical Engineering Graph" 
                      className="w-full h-auto mt-4 mb-8" // Added margin-bottom
                    />
                </div>

                {/* Information Technology Section */}
                <SubHeading text="Information Technology" />
                <div className="flex flex-col items-center">
                    <Table.placement 
                      items={data.IT} 
                      median 
                      columnStyle={{minWidth: '150px', padding: '20px 15px'}} // Increased padding for IT
                    />
                    <img 
                      src={ItGraph} 
                      alt="Information Technology Graph" 
                      className="w-full h-auto mt-4 mb-8" // Added margin-bottom
                    />
                </div>
            </>
        );
    }
}
