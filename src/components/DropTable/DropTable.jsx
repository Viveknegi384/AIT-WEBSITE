import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


export default function ControlledAccordions({QnA}) {
  const [expanded, setExpanded] = React.useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <>
    {
        QnA.map((value, index) => {
            return (
              <Accordion key={index} expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${index}bh-content`}
                id={`panel${index}bh-header`}
              >
                <Typography sx={{ width: '100%', flexShrink: 0 }} className='py-2 px-1'>{value.Question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography className='p-2 rounded-lg bg-yellow-100'>
                {value.Answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
            )
        })
    }
    </>
  );
}