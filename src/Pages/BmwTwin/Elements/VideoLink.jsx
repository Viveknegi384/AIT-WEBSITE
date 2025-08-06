import React from 'react'

import { Card } from '../../../components/Defaults'
import { link } from '../../../data/CutSectionData/CutSectionData'

const VideoLink = () => {
    return (
        <div>
          
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Video Links</h1>
            
            <Card.link items={link.SOP} />
        </div>
    )
}

export default VideoLink
