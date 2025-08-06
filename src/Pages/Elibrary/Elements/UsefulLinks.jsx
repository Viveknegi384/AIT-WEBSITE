import React from 'react'
import Norbot from '../../../components/Button/Norbot'
import MultipleLinkCard from "../../../components/Cards/MultiLinkCard"
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard"
import { AccessQuestionPaper,Access, Moodle, OpenAccess, AntiPlagiarisms, OtherLinks } from '../../../data/ElibraryData/UsefulLinksData'
const UsefulLinks = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Useful Links</h1>
        <MultipleLinkCard items={AccessQuestionPaper} heading='Access to Question Paper and Mini Project' HeadingColor='text-sub_heading' ></MultipleLinkCard>
        <MultipleLinkCard items={Access}  heading='Access to subscribed e-resource' HeadingColor='text-sub_heading'></MultipleLinkCard>
        <MultipleLinkCard items={Moodle}></MultipleLinkCard>
        <MultipleLinkCard items={OpenAccess}  heading='Access to open access e-resources' HeadingColor='text-sub_heading'></MultipleLinkCard>
        <MultipleLinkCard items={AntiPlagiarisms}  heading='Anti-plagiarism software' HeadingColor='text-sub_heading'></MultipleLinkCard>

        <MultiplePdfCard items={OtherLinks}  heading='Other links' HeadingColor='text-sub_heading'></MultiplePdfCard>
        
    </div>
  )
}

export default UsefulLinks