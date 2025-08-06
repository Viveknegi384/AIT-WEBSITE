import { NavLink } from "react-router-dom";

function ImportantLinksCards({ logo }) {
  return (
    <>
      {logo.map((element, index) => (
        <NavLink to={element.src} key={index} className='flex justify-center'>
          <div className='flex flex-col items-center justify-center transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-box_shadow group m-2'>
            <div
              className='bg-white text-center flex items-center'
              style={{ height: "80px", width: "192px" }}>
              <img className='h-10 mx-auto' src={element.logo} alt='logo' />
            </div>
            <div className='w-full flex flex-col items-center justify-center mb-10 text-heading text-sm'>
              {element.link.map((text, i) => (
                <p
                  key={i}
                  className='text-center transition-all duration-300 group-hover:font-bold group-hover:text-current relative'>
                  {text}
                  <span className='absolute left-0 right-0 bottom-0 h-[1px] bg-current opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                </p>
              ))}
            </div>
          </div>
        </NavLink>
      ))}
    </>
  );
}

export default ImportantLinksCards;
