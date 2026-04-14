import React from 'react'
import { FaCss3, FaGit, FaHtml5, FaJs, FaNodeJs, FaPython, FaReact } from 'react-icons/fa';
import { SiMongodb, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript } from 'react-icons/si';

function Skills() {

  const skills = [
      { name: 'HTML5', icon: FaHtml5, color: 'orange-500', level: 90 },
      { name: 'CSS3', icon: FaCss3, color: 'blue-500', level: 80 },
      { name: 'JavaScript', icon: FaJs, color: 'yellow-400', level: 70 },
      { name: 'Tailwind', icon: SiTailwindcss, color: 'cyan-400', level: 70 },
      { name: 'React', icon: FaReact, color: 'red-400', level: 80 },
      { name: 'Python', icon: FaPython, color: 'yellow-500', level: 50 },
  ];

  return (
    <div id='skills' className='h-auto w-full bg-gray-600 p-4'>
      <h2 className='text-center mt-10 text-5xl md:h-17 '>My <span className='text-color sansita-font'>Skills</span></h2>
      <h2 className='text-center mt-10 text-xl mx-6'>I've worked with a variety of technologies and tools. Here are my core skills and expertise.</h2>
      <section>
        <div className='w-full grid place-items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-8 mx-auto p-4'>
        {skills.map((skill,index)=>{
            const Icon = skill.icon
            const colorClasses = {
                'orange-500': 'bg-orange-500',
                'blue-500': 'bg-blue-500',
                'yellow-400': 'bg-yellow-400',
                'cyan-400': 'bg-cyan-400',
                'red-400': 'bg-red-400',
                'yellow-500': 'bg-yellow-500'
            }
            return (
              <div key={index} className={`w-80 flex flex-col items-center justify-center border border-gray-300 shadow-sm shadow-black ${colorClasses[skill.color]} rounded-xl p-4`}>
                <Icon className={`text-5xl mb-4`} />
                <h3 className="text-lg font-semibold">{skill.name}</h3>
              </div>
            )
        })}
        </div>
      </section>
    </div>
  )
}

export default Skills
