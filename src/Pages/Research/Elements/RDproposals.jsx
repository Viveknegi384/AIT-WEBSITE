import React from "react";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
import {
  sppuScheme,
  isro,
  isti,
  govtScheme,
  meit,
  aicteFunding,
  researchFunding,
} from "../../../data/ResearchData/R&DProposal";
import MultiLinkCard from "../../../components/Cards/MultiLinkCard";

const RDproposals = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>R&D Proposals</h1>
      <p className='text-gray_color text-xl font-medium my-4'>
        Research and Development Opportunities
      </p>

      
      <MultiLinkCard
        items={researchFunding}
        heading='Link For Research Funding'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>

      <MultiLinkCard
        items={aicteFunding}
        heading='AICTE funding schemes'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>

      <MultiLinkCard
        items={isro}
        heading='ISRO Research Grant'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>

      <MultiLinkCard
        items={meit}
        heading='Ministry of Electronics & Information Technology'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>

      <MultiLinkCard
        items={govtScheme}
        heading='Government Schemes'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>

      <MultiLinkCard
        items={isti}
        heading='India Science Technology and Innovation'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>

      <MultiLinkCard
        items={sppuScheme}
        heading='SPPU Funding schemes'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>
    </div>
  );
};

export default RDproposals;
