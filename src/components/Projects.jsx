import React from 'react'
import ShyamRecipe from "../assets/ShyamRecipeThumb.png"
import Quizlogo from "../assets/quizlogo.png"

function Projects() {

  const works = [
    {
      title: 'Recipe App',
      description: 'This app is created in React JS with Tailwind CSS using CRUD operations and recipe add to favourite feature',
      image: ShyamRecipe,
      tech: ['HTML','CSS','JavaScript','React Js','Tailwind CSS'],
      live: 'https://shyam-recipe.netlify.app/',
    },
    {
      title: 'Quiz App',
      description: 'In this app 50 questions on React JS',
      image: Quizlogo,
      tech: ['HTML','CSS','JavaScript','React Js','Tailwind CSS'],
      live: 'https://mcqs-app.netlify.app',
    },
  ]

  return (
    <div id='projects' className='bg-zinc-800 py-10'>

      <h2 className='text-4xl text-center'>
        My <span className='text-color sansita-font h-20'>Project</span>
      </h2>

      <p className='text-md p-4 text-center max-w-2xl mx-auto'>
        Here are some of my recent projects. Each project is unique and built with modern technologies.
      </p>

      {/* ✅ SINGLE GRID (IMPORTANT) */}
       <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3 max-w-5xl mx-auto">

        {works.map((item, index) => {
          return (
            <div
              key={index}
              className="p-4 bg-[rgba(19,26,27)] rounded-2xl w-full max-w-sm mx-auto hover:scale-105 transition duration-300"
            >

              <a href={item.live} target="_blank" rel="noopener noreferrer">
                <img
                  className="h-48 w-full object-cover rounded-xl"
                  src={item.image}
                  alt={item.title}
                />
              </a>

              <p className="text-2xl p-2 font-semibold">{item.title}</p>

              <p className="text-sm px-2 pb-2 text-gray-300">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 p-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          )
        })}

      </div>

    </div>
  )
}

export default Projects