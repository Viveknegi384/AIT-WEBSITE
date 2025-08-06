import React from 'react'
import ContactCard from "../../../components/Cards/ContactCard"
import contact from '../../../data/IICData/IICcontactData'
const IICcontact = () => {
  return (
    <div>
    <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Contact us</h1>
    <ContactCard items={contact}></ContactCard>
 </div>
  )
}

export default IICcontact