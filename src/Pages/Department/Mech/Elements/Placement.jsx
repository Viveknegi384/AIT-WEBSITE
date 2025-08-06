import React from 'react'
import PlacementTable from '../../../../components/Tables/PlacementTable'

const items = [
  { year: "2023-24", student_registered: 49, student_placed_in_no: 46, student_placed_in_percent: 94, highest_sal: 12.66, avg_sal: 6.45 },
  { year: "2022-23", student_registered: 56, student_placed_in_no: 52, student_placed_in_percent: 95, highest_sal: 13.66, avg_sal: 10.15 },
  { year: "2021-22", student_registered: 59, student_placed_in_no: 54, student_placed_in_percent: 91.5, highest_sal: 12.85, avg_sal: 7.23 },
  { year: "2020-21", student_registered: 55, student_placed_in_no: 38, student_placed_in_percent: 70, highest_sal: 10, avg_sal: 4.25 },
  { year: "2019-20", student_registered: 61, student_placed_in_no: 45, student_placed_in_percent: 74, highest_sal: 10.50, avg_sal: 5.07 },
  { year: "2018-19", student_registered: 48, student_placed_in_no: 37, student_placed_in_percent: 77, highest_sal: 7.00, avg_sal: 4.94 },
  { year: "2017-18", student_registered: 57, student_placed_in_no: 50, student_placed_in_percent: 88, highest_sal: 7.00, avg_sal: 4.50 },
  { year: "2016-17", student_registered: 46, student_placed_in_no: 39, student_placed_in_percent: 85, highest_sal: 7.00, avg_sal: 4.60 },
  { year: "2015-16", student_registered: 60, student_placed_in_no: 54, student_placed_in_percent: 90, highest_sal: 7.00, avg_sal: 4.29 }
];

function Placement() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center' >Placements</h1>
      <h2 className='text-h2 font-bold text-sub_heading mb-5'>Placement Analysis</h2>
      <PlacementTable items={items}></PlacementTable>
    </div>
  )
}

export default Placement