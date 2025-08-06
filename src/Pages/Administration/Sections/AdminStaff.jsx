// import Heading from "../../../components/Heading/heading";
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable";
import { Col1, Col2, Col3,adminStaff } from "../../../data/Admin/AdminStaffData";
export default function AdminStaff() {
  return (
    <>
      <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Admin Staff</h1>
        <ThreeColumnTable
          items={adminStaff}
          col1={Col1}
          col2={Col2}
          col3={Col3}
        />
      </div>
    </>
  );
}
