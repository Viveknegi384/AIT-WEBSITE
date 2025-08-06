import React from 'react'
import { Heading } from '../../../../components/Defaults'
import HeadingBulletList from '../../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks'
import { studentFormData } from './fomsData'
export default function StudentForms() {
  return (
    <div>
        <Heading text={'Student Related Documents Format'}/>
        <li className='text-bold text-md font-red'><a  href=''> Issue of Student Related Documents : Circular Copy</a></li>
        <HeadingBulletList items={studentFormData}/>
        
    </div>
  )
}
