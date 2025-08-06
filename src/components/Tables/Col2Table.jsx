import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import PropTypes from 'prop-types';





function Col2Table({items , Col1 ,Col2}) {
  return (
    <table className='w-full '>
        <tr className='bg-cblue-50 text-white h-14'>
            <td className='text-left rounded-ss-md p-4'>{Col1}</td>
            <td className='text-left rounded-se-md p-4'>{Col2}</td>
        </tr>
        
        
        {items.map((val, key) => {
            let rowStyle = {}
            if(key%2===0){
                rowStyle={backgroundColor:"white"}
            }else{
                rowStyle={backgroundColor:"#fafafa"}
            }
            return (
                <tr key={key} style={rowStyle} className='h-14'>
                    <td className='text-left p-4'>{val.year}</td>
                    <td className='text-left p-4'><FontAwesomeIcon icon="fa-solid fa-arrow-up-right-from-square" style={{color: "#0c2695",}} className='hover:cursor-pointer mr-2'/> {val.month}</td>
                </tr>
            )
        })}


    </table>
  )
}


Col2Table.propTypes = {
    items: PropTypes.array.isRequired,
    Col1: PropTypes.string.isRequired,
    Col2: PropTypes.string.isRequired
    
};

export default Col2Table