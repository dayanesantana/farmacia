import React from 'react'

function Home() {
  return (
    <>
    <div className='bg-teal-900 flex justify-center'>
        <div className=' container grid grid-cols-2 text-white'>
            <div className=' flex flex-col gap-4 items-center justify-center py-4'>
                <h2 className='text-5xl font-bold'>Viva com mais Vitalidade!</h2>
                <p className='text-xl text-center'>Encontre o equilibrio ideal para sua rotina com a assistência e o carinho da CuraVita</p>
            </div>
            <div className='flex justify-center'>
                <img src="https://i.pinimg.com/originals/f3/06/8c/f3068c195390a519a3e057aa96086bd0.gif" alt="Imagem página Home" className='w-2/3'/>
            </div>
        </div>
    </div>
    </>
  )
}

export default Home