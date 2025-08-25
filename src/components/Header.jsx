import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import Logo from '../assets/Logo.png'
import Logo2 from '../assets/Logo2.png'
import { FaSearch } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";


const Header = () => {
  const { t, i18n } = useTranslation();
  const [dropdown, setDropdown] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setDropdown(false);
  }

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  }

  useEffect(() => {
    document.body.className = theme; 
  }, [theme]);

  return (
    <header className='flex justify-around bg-white items-center px-6 py-4'>
      <div className=' flex justify-between w-[80%]'>
        <div className=' flex justify-center gap-3 items-center'>
        <img src={Logo} alt="" />
        <img src={Logo2} alt="" />
      </div>
      <nav className='flex items-center gap-12'>

        {/* Language Dropdown */}
        <div className='relative'>
          <button
            onClick={() => setDropdown(!dropdown)}
            className='bg-white px-2 py-1 font-bold shadow-[silver] rounded-[8px] w-[110px] h-[50px] shadow-[0px_5px_5px_2px]'
          >
            Languages
          </button>
          {dropdown && (
            <div className='absolute top-full mt-1 w-[110px] shadow-[gray] flex flex-col items-center justify-center gap-[10px] p-[10px] shadow-[0px_5px_8px_2px] bg-white rounded shadow text-sm'>
              <button onClick={() => changeLanguage('en')} className='block px-4 py-1 w-[85%] text-left flex justify-center bg-[#CDC9C9] hover:rounded-xl hover:bg-[#BFAFF2] transition-all duration-600 font-bold'>English</button>
              <button onClick={() => changeLanguage('ru')} className='block px-4 py-1  w-[85%] text-left flex justify-center bg-[#CDC9C9] hover:rounded-xl hover:bg-[#BFAFF2] transition-all duration-600 font-bold text-left'>Russian</button>
              <button onClick={() => changeLanguage('uz')} className='block px-4 py-1  w-[85%] text-left flex justify-center bg-[#CDC9C9] hover:rounded-xl hover:bg-[#BFAFF2] transition-all duration-600 font-bold text-left'>O'zbekcha</button>
            </div>
          )}
        </div>  
        <button className=' flex items-center gap-1  rounded-[8px] w-[110px] h-[50px] text-[#424242]'>
          <FaSearch className=' text-[#FFB30E]' />
          Search Food
        </button>
        <button 
          onClick={toggleTheme} 
          className='bg-white shadow-[orange]  rounded-[8px] w-[110px] h-[50px] shadow-[0px_5px_9px_0px] px-3 py-1 rounded text-[#FFB30E] flex items-center gap-[10px]'
        >
          <FaUserAlt className=' text-[#FFB30E]' />
          Login
        </button>
      </nav>
      </div>
    </header>
  )
}

export default Header
