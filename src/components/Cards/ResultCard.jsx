import React from 'react'
import PropTypes from 'prop-types'

const ResultCard = ({result}) => {
  return (
    <div>

        <div className='flex  flex-wrap justify-center gap-8 xl:justify-normal'>
          {(result.sort((a, b) => a.rank - b.rank)).map((result, id) => (
            <div className='w-64 p-6 shadow-result_card rounded-2xl  ' key={id}>
              <div>
                <img src={result.img} alt="man" className='h-24 w-24' />
                <p className='text-base text-result_name font-bold mt-4'><span className='text-black'>Name :</span> {result.name}</p>
                <p className='text-heading text-sm font-medium mt-1'>CGPA : {result.cgpa}</p>
                <p className='text-gray_color text-sm font-medium mt-1'>Rank : {result.rank}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
  )
}
ResultCard.propTypes = {
  result: PropTypes.arrayOf(PropTypes.shape({
    img: PropTypes.string,
    name: PropTypes.string,
    cgpa: PropTypes.number
  })).isRequired
};

export default ResultCard