import React from 'react'

import HeadingPhotoPara from '../../../components/HeadingPhotoPara/HeadingPhotoPara'

import { Card } from '../../../components/Defaults'
import { CutSectionData, Note } from '../../../data/CutSectionData/CutSectionData'

const Description = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Description</h1>
     

      <div>
      <HeadingPhotoPara
        items={CutSectionData}
        heading='Cut-Section Model of a Passenger Car'
        img="https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-1.jpg"></HeadingPhotoPara>
      </div>
      <br/>
      <div>
      <Card.bullet items={Note}  HeadingColor='text-sub_heading' /> 
      </div>
    </div>
  )
}

export default Description
