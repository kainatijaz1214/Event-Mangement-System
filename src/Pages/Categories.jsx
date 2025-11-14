import { Link } from "react-router-dom";
import { FaFutbol, FaTheaterMasks, FaMosque, FaMusic, FaArrowRight } from "react-icons/fa";

export default function Categories() {
  const categories = [
    { 
      title: "Sports", 
      path: "/categories/sports", 
      img: "/sport.jpg",
      description: "Athletic competitions, tournaments, and fitness events",
      icon: FaFutbol,
      color: "bg-green-500"
    },
    { 
      title: "Cultural", 
      path: "/categories/cultural", 
      img: "/culfestival.png",
      description: "Art exhibitions, cultural festivals, and heritage events",
      icon: FaTheaterMasks,
      color: "bg-purple-500"
    },
    { 
      title: "Islamic", 
      path: "/categories/islamic", 
      img: "/iislamic.jpg",
      description: "Religious gatherings, Islamic studies, and spiritual events",
      icon: FaMosque,
      color: "bg-blue-500"
    },
    { 
      title: "Musical", 
      path: "/categories/musical", 
      img: "/music.avif",
      description: "Concerts, music festivals, and performance events",
      icon: FaMusic,
      color: "bg-orange-500"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">
            Explore Categories
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing events across different categories. Find your passion and connect with like-minded people.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link key={cat.title} to={cat.path} className="group">
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={cat.img} 
                      alt={cat.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                    <div className="absolute top-4 right-4">
                      <div className={`w-8 h-8 rounded-full ${cat.color} flex items-center justify-center`}>
                        <IconComponent className="text-white text-sm" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">
                      {cat.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {cat.description}
                    </p>
                    <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-800">
                      <span>Explore Events</span>
                      <FaArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
