import React from 'react'
import PlacementTable from '../../../../components/Tables/PlacementTable'

const items = [
  { year: "2023-24", student_registered: 122, student_placed_in_no: 121, student_placed_in_percent: 99, highest_sal: 51.00, avg_sal: 13.00 },
  { year: "2022-23", student_registered: 116, student_placed_in_no: 114, student_placed_in_percent: 98, highest_sal: 52.00, avg_sal: 16.00 },
  { year: "2021-22", student_registered: 128, student_placed_in_no: 125, student_placed_in_percent: 98, highest_sal: 112.14, avg_sal: 16.23 },
  { year: "2020-21", student_registered: 116, student_placed_in_no: 115, student_placed_in_percent: 99, highest_sal: 39.00, avg_sal: 11.45 },
  { year: "2019-20", student_registered: 112, student_placed_in_no: 111, student_placed_in_percent: 99, highest_sal: 39.00, avg_sal: 8.70 },
  { year: "2018-19", student_registered: 58, student_placed_in_no: 56, student_placed_in_percent: 97, highest_sal: 39.00, avg_sal: 10.46 },
  { year: "2017-18", student_registered: 57, student_placed_in_no: 56, student_placed_in_percent: 98, highest_sal: 39.00, avg_sal: 8.00 },
  { year: "2016-17", student_registered: 59, student_placed_in_no: 56, student_placed_in_percent: 95, highest_sal: 21.30, avg_sal: 7.30 },
];


function Placement() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Placement Record</h1>
      <PlacementTable items={items}></PlacementTable>
    </div>
  )
}

export default Placement