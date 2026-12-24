import React from 'react'

function Hero() {
    return (
        <section className='py-16 bg-gray-100'>
            <div className='text-center'>
                <h1 className='text-3xl font-semibold mx-auto '>From Browser to Backend - <span className='text-green-700'>JavaScript Everywhere</span>
                </h1>
                <br />
                <p className='text-gray-700 mb-6'>Node.js® is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, <br /> command line tools and scripts.

                </p>
                <button className='bg-green-800 hover:bg-blue-950 text-white px-4 py-2 rounded-md transition'>Explore</button>
            </div>
        </section>
    )
}

export default Hero