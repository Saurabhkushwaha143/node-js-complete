import React, { useEffect, useState } from 'react'
import Navbar from "./Navbar"
import Footer from "./Footer"
import Hero from './Hero'
import Card from './Card'

function Home() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const getPost = async () => {
      console.log("Calling...")

      try {
        const response = await fetch("https://node-js-complete-course.onrender.com/api/fetch")

        if (!response.ok) {
          throw new Error("Failed to fetch todos")
        }

        const data = await response.json()
        setPosts(data.todos)

      } catch (error) {
        console.log("Error:", error)
      }
    }

    getPost()
  }, [])

  return (
    <>
      <Navbar />

      <Hero />

      <section className="py-4 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-3xl text-center font-bold mb-8">
            Latest Blogs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Card
                key={post._id}
                title={post.title}
                body={post.description}
                username={post.createdBy?.username}
              />
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home