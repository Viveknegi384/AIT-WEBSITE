import DepartmentCards from "../../../components/Cards/DepartmentCards";

function DepartmentSection() {
  return (
    <div className='max-w-[1136px] m-auto'>
      <h1 className='text-heading text-center font-bold text-[2rem] mb-5 sm:mb-0'>
        Departments
      </h1>

      <div id='departments' className='mx-auto xl:mx-[5rem] my-10 '>
        <div className='flex justify-center items-center flex-wrap'>
          <DepartmentCards
            title='Applied Science & General Engineering'
            image='asgeLogo.svg'
            deplink="asge/hod's"></DepartmentCards>
          <DepartmentCards
            title='Information Technology'
            image='itLogo.svg'
            deplink='it/about'></DepartmentCards>
          <DepartmentCards
            title='Computer Engineering'
            image='compLogo.svg'
            deplink='comp/about'></DepartmentCards>
          <DepartmentCards
            title='Electronics & Telecommunication'
            image='entcLogo.svg'
            deplink='entc/about'></DepartmentCards>
          <DepartmentCards
            title='Mechanical Engineering'
            image='mechLogo.svg'
            deplink='mech/about'></DepartmentCards>
          <DepartmentCards
            title='Automation & Robotics Engineering'
            image='mechLogo.svg'
            deplink='are/about'></DepartmentCards>
        </div>
      </div>
    </div>
  );
}

export default DepartmentSection;
