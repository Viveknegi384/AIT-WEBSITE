import React from 'react'
import { Heading } from '../../../../components/Defaults'
import HeadingBulletList from '../../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks'
import { allFormsData } from './fomsData'
export default function AllForms() {
  return (
    <div>
        <Heading text={'Student Related Documents Format'} />
        <HeadingBulletList items={allFormsData}/>
    </div>
  )
}
