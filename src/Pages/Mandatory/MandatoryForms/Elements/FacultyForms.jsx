import React from 'react'
import HeadingBulletList from '../../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks'
import { Heading } from '../../../../components/Defaults'
import { facultyFormData } from './fomsData'
export default function FacultyForms() {
  return (
    <div>
        <Heading text={'Staff Related Documents Format'}/>
        <HeadingBulletList items={facultyFormData}/>

    </div>
  )
}
