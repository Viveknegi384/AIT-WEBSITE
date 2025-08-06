import { useEffect } from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import { Link } from "react-router-dom";

const StudentGrievence = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <TopPhoto
        title='Student Grievance'
        description={`"Student Grievance Redressal Committee: Addressing Concerns and Ensuring Fairness"`}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='mt-24  px-36 '>
          <h2 className='text-center text-[2rem] text-heading font-bold'>
            Student Grievance Redressal Comittee
          </h2>
          <div className='mt-4'>
            <div className='px-4 py-4 shadow-box_shadow font-semibold list-disc rounded-lg '>
              <li>Col Manoj Kumar Prasad(Retd), Jt Director</li>
              <li>Dr BP Patil, Principal</li>
              <li>Dr. R Jayadevan, Comp</li>
              <li>Mrs Vaishali Ingale, IT</li>
            </div>
            <br />
            <Link
              to={"https://forms.office.com/r/gLXUsUdQS2"}
              className='list-disc'>
              <li className='font-bold text-sub_heading underline'>
                Submission Link for Student Grievance (Pls Login with your AIT
                Official Email id)
              </li>
            </Link>
            <div></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentGrievence;
