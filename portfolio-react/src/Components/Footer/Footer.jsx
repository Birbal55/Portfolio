import React from 'react'
import {MdOutlineEmail} from 'react-icons/md';
import {CiLinkedin} from 'react-icons/ci';
import {FaGithub} from 'react-icons/fa';

const Footer = () => {
  return (
    <div 
        id='Footer'
        className='flex justify-around bg-[#465697] text-white p1- md:p-12 items-center'
    >
        <div>
            <h1 className='text-2xl md:text-6xl font-bold'>Contact</h1>
            <h3 className='flex items-center'>Feel free to reach out!</h3>
        </div>

        <ul className='text-sm md:text-xl'>
            <li className='flex gap-1 items-center'>
                <MdOutlineEmail size={20} />
                birbal841405@gmail.com
            </li>
            <li className='flex gap-1 items-center'>
                <CiLinkedin />
                https://www.linkedin.com/in/birbal-kumar-010353167/
            </li>
            <li className='flex gap-1 items-center'>
                <FaGithub />
                https://github.com/Birbal55
            </li>
        </ul>
      
    </div>
  )
}

export default Footer
