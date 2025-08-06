import React from "react";
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable";
import { Data, Col1, Col2, Col3 } from "../../../data/ResearchData/NewsData";
const News = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        News & Achievements
      </h1>
      <div>
        <ThreeColumnTable
          items={Data}
          col1={Col1}
          col2={Col2}
          col3={Col3}
        />
      </div>
    </div>
  );
};

export default News;
