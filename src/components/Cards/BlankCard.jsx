import React from 'react';

export default class extends React.Component {
    render(){
        const {heading, items, HeadingColor, bold} = this.props;
        return(
            <div className='mb-4'>
                <div className={`shadow-box_shadow py-2 px-4  rounded-2xl font-medium mb-6 text-base `}>
                    {heading && (<h2 className={`${HeadingColor} font-semibold text-xl`}>{heading}</h2>)}
                    {items.map((item, id) => (
                    <div key={id} className={`${bold ? 'font-bold' : ''}`}>
                        {item.name} <br />
                    </div>
                    ))}
                </div>
            </div>
        )  
    }
};
