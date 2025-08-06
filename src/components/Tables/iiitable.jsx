import React from 'react'

import PropTypes from 'prop-types'

function IIITable({items}) {
  return (
    <div>
        <table className='w-full '>
        <tr className='bg-cblue-50 text-white h-14'>
            <td className='text-left rounded-ss-md p-4'>Sr No</td>
            <td className='text-left p-4'>Name Of Faculty</td>
            <td className='text-left rounded-se-md p-4'>Name of Industry</td>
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
                    <td className='text-left p-4'>{val.sr_no}</td>
                    <td className='text-left p-4'>{val.name_of_faculty}</td>
                    <td className='text-left p-4'>{val.name_of_industry}</td>
                    
                </tr>
            )
        })}


    </table>
    </div>
  )
}
IIITable.propTypes = {
    items: PropTypes.array.isRequired,
};

export default IIITable