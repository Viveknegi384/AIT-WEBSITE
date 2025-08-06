import React from 'react'
import MagazineCard from '../../../../components/Cards/MagazineCard'
import { Archives1, Archives2, Archives3, current } from '../../../../data/StudentData/EMagazinePeriodicalsData'
const Periodicals = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Periodicals</h1>
      <h2 className='text-sub_heading text-h2 font-bold mb-4'>Current Issues</h2>
          <div className='flex gap-8 flex-wrap justify-center sm:justify-normal'> <MagazineCard items={current}></MagazineCard></div>
           <br />
           <h2 className='text-sub_heading text-h2 font-bold mb-4'>Archives</h2>
           <div className='flex gap-8 flex-wrap justify-center sm:justify-normal'>
           <MagazineCard items={Archives1}></MagazineCard>
           <MagazineCard items={Archives2}></MagazineCard>
           <MagazineCard items={Archives3}></MagazineCard>
           </div>
    </div>
  )
}

export default Periodicals
