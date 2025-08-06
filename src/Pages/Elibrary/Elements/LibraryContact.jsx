import React from 'react'
import ContactCard from '../../../components/Cards/ContactCard'
import ContactInformation from '../../../data/ElibraryData/LibraryContactData'
const LibraryContact = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Activities</h1>
        <ContactCard items={ContactInformation}></ContactCard>
    </div>
  )
}

export default LibraryContact