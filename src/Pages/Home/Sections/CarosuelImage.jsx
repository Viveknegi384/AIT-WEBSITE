const CarouselImage = ({ id, title, subtext, img }) => {
  return (
    <div
      key={id}
      className='relative h-[440px] w-[320px] sm:w-[280px] md:w-[300px] lg:w-[320px] xl:w-[360px] group overflow-hidden rounded-lg shadow-lg m-auto' // Changed to m-auto
    >
      <img
        src={img}
        alt={title}
        loading='lazy'
        className='w-full h-full object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-105'
      />
      {/* Gradient Div */}
      <div className='absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80'></div>

      <div className='absolute inset-0 bg-black bg-opacity-20 flex flex-col justify-end p-4'>
        <div className='mb-[30px]'>
          <h3 className='text-white text-xl font-bold mb-2'>{title}</h3>
          <p className='text-slate-300 text-sm mb-4'>{subtext}</p>
        </div>
      </div>
    </div>
  );
};

export default CarouselImage;
