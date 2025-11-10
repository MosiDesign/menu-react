import { useState } from 'react'


function App() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen(!open);
  }

  return (
      <div className='flex flex-col justify-center items-center h-full'>
        {/* logo-reacat and button ... Center */}

        <div className='flex flex-col justify-center items-center'>
        <img className='h-[150px]' src="./src/image/react.svg" />
        <button onClick={toggle} className='border-2 py-0.5 px-3 rounded-lg tracking-[3px] cursor-pointer hover:bg-black hover:text-white hover:border-black transition-all duration-300 ease-linear'>TOGGLE MENU</button>
        </div>
        {/* logo-menu ... right */}

        <div onClick={toggle} className='absolute right-13 top-8 text-4xl'>
          <button className='text-[#49a6e9] cursor-pointer btn-menu'><i className='fas fa-bars'></i></button>
        </div>
        {/* slider ... left */}
        
        <div className={`absolute top-0 left-0 w-[400px] h-full bg-white ${open ? "translate-x-0" : "-translate-x-full"} transition-all duration-200 ease-linear`}>
          <div className='flex flex-row px-6.5 py-3.5 justify-between items-center'>
            <img className='h-10' src="./src/image/react.svg"/>
            <button onClick={toggle} className='text-[28px] text-red-700 hover:text-red-400 cursor-pointer transition-all duration-300 ease-linear hover:rotate-450 rotate-180'><i className='fas fa-times'></i></button>
          </div>

          <div className='flex flex-col gap-118 mt-5'>
            <ul className='flex flex-1 flex-col justify-start items-start *:text-[#667D98] *:cursor-pointer transition-all'>
              <li className='w-full text-start font-semibold px-6 py-4.5 tracking-wider hover:pl-7 hover:bg-[#A5D5F8] hover:text-[#64A6E9] text-[23px] duration-200 ease-linear'>Home</li>
              <li className='w-full text-start font-semibold px-6 py-4.5 tracking-wider hover:pl-7 hover:bg-[#A5D5F8] hover:text-[#64A6E9] text-[23px] duration-200 ease-linear'>About</li>
              <li className='w-full text-start font-semibold px-6 py-4.5 tracking-wider hover:pl-7 hover:bg-[#A5D5F8] hover:text-[#64A6E9] text-[23px] duration-200 ease-linear'>Projects</li>
              <li className='w-full text-start font-semibold px-6 py-4.5 tracking-wider hover:pl-7 hover:bg-[#A5D5F8] hover:text-[#64A6E9] text-[23px] duration-200 ease-linear'>Contact</li>
            </ul>

            <div className='flex flex-row justify-center gap-4 *:text-[#49A6E9] *:hover:text-black items-center *:cursor-pointer transition-all *:duration-300 *:ease-linear'>
              <button className='h-6 text-2xl'><i className='fab fa-github'></i></button>
              <button className='h-6 text-2xl'><i className='fab fa-twitter'></i></button>
              <button className='h-6 text-2xl'><i className='fab fa-stack-overflow'></i></button>
              <button className='h-6 text-2xl'><i className='fab fa-free-code-camp'></i></button>
              <button className='h-6 text-2xl'><i className='fab fa-hackerrank'></i></button>
            </div>
          </div>
        </div>

      </div>
  )
}

export default App
