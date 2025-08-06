import { useSelector } from 'react-redux'
import './App.css';
// import { ReactComponent as ReactIcon } from "./plus.svg?react";
// import Logo from './assets/react.svg';
import Logo from './assets/react.svg?react';
import { DashboardIcon, SpeedIcon } from './components/icons';


function App() {
  const menu = useSelector(state => state.state_menu.value);
  console.log(Logo);

  return (
    <>
      <div className="min-h-screen xl:flex">
        <div>
          <aside
            className={
              `fixed pt-5 flex flex-col top-0 px-5 right-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-l border-gray-200 w-[290px] ${menu === "open" ? '!translate-x-0' : menu === "close" ? '!translate-x-full' : 'translate-x-full lg:translate-x-0'}  `}>

            <header dir='ltr' className='w-full flex justify-center align-center'>
              <Logo />
              <h3 className='font-bold px-4 text-xl text-gray-800 text-title-sm dark:text-white/90'>EASY SOFT</h3>
            </header>
            <div className='pt-5 px-4 [&>*]:text-lg text-gray-800 text-title-sm dark:text-white/90'>
              <nav>
                <ul>
                  <li className='flex'>
                    <a href="#" className='flex items-center [&>span]:font-medium [&>span]:px-4 w-full menu-item py-2 px-3 rounded-lg group menu-item-inactive cursor-pointer lg:justify-start'>
                      <SpeedIcon className="menu-item-icon-inactive" />
                      <span>لوحة التحكم</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

export default App
