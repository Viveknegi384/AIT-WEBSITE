import React from 'react'
import PlacementTable from '../../../../components/Tables/PlacementTable'


const items = [
  { year: "2023-24", student_registered: 59, student_placed_in_no: 53, student_placed_in_percent: 90, highest_sal: 51.00, avg_sal: 12.60 },
  { year: "2022-23", student_registered: 57, student_placed_in_no: 52, student_placed_in_percent: 91, highest_sal: 52.00, avg_sal: 15.90 },
  { year: "2021-22", student_registered: 65, student_placed_in_no: 64, student_placed_in_percent: 98.5, highest_sal: 45.03, avg_sal: 15.62 },
  { year: "2020-21", student_registered: 57, student_placed_in_no: 54, student_placed_in_percent: 95, highest_sal: 39.00, avg_sal: 10.85 },
  { year: "2019-20", student_registered: 59, student_placed_in_no: 57, student_placed_in_percent: 97, highest_sal: 28.00, avg_sal: 9.30 },
  { year: "2018-19", student_registered: 60, student_placed_in_no: 59, student_placed_in_percent: 98, highest_sal: 28.00, avg_sal: 8.35 },
  { year: "2017-18", student_registered: 61, student_placed_in_no: 57, student_placed_in_percent: 93, highest_sal: 39.00, avg_sal: 7.10 },
  { year: "2016-17", student_registered: 60, student_placed_in_no: 55, student_placed_in_percent: 92, highest_sal: 14.80, avg_sal: 5.60 },
  { year: "2015-16", student_registered: 57, student_placed_in_no: 56, student_placed_in_percent: 98, highest_sal: 10.00, avg_sal: 5.12 }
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