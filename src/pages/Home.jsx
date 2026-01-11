'use client'

import { useLogin } from "../context/LoginContext";
import { Link } from "react-router-dom"








const Home = () => {

    const { loginInfo } = useLogin();

    var url = '/signup'
    if (loginInfo?.username) {
        url = `/${loginInfo?.username}/createpost`
    }


    return (
      <section
      className="py-20 flex flex-col items-center text-center px-6"
      style={{ backgroundColor: "#0E1113", color: "#FFF7ED" }}
    >
      {/* Hero Image */}
      <img
        src="/images/weddit-hero.png"
        alt="hero-image"
        className="w-full max-w-md rounded-3xl shadow-2xl mb-8 transform hover:scale-105 transition-transform duration-500"
      />

      {/* Title */}
      <h1 className="text-3xl md:text-5xl font-bold mb-6">
        Join the Conversation
      </h1>

      {/* CTA Button */}
      <Link to={url}
        className="font-semibold px-8 py-3 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
        style={{
          backgroundColor: "#F97316",
          color: "#FFF7ED",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#EA580C")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#F97316")
        }
        
      >
        Create a Post
      </Link>
    </section>
    )
}

export default Home