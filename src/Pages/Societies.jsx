import { useState } from "react";

export default function Societies() {
  const societies = [
    {
      name: "UCP Sports Club",
      description:
        "Promotes physical fitness and teamwork by organizing sports events, tournaments, and training sessions.",
    },
    {
      name: "Association of Computer Machinery (ACM)",
      description:
        "Provides a platform for computer science enthusiasts to explore coding, research, and tech-based events.",
    },
    {
      name: "Innovation & Entrepreneurship Club (IEC)",
      description:
        "Encourages innovative thinking and entrepreneurial skills by hosting workshops, competitions, and startup events.",
    },
    // rest are just names
    "Welfare Society",
    "Arcade – Newsletters & Publication",
    "Environmental Protection Society (EPS)",
    "Gaming Den – Computer & Mobile Gaming Enthusiasts",
    "Inclusive Student Society (ISS)",
    "International Crisis Chamber (ICC)",
    "Islamic Guidance Club (IGC)",
    "Mosaic : Cultural & Heritage Society",
    " Cyber Security Student Club – National Centre for Cyber Security (NCCS)",
    "MLSA – Microsoft Student Society",
    "Rhymester – UCP Poets",
     "UCP Literary Society – Nom De Plume",
    "UCP Law Society",
     "Business Executive Club (BEC)",
    "UCP Media Club",
     "UCP Health Club",
    "Food Junction",
"Society of Science & Innovation",
  ];

  // track which society is expanded
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleDescription = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null); // collapse if already open
    } else {
      setExpandedIndex(index); // expand clicked one
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-center">Societies</h1>
      <p className="text-center text-gray-600 mt-2">
        Explore and join student societies.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {societies.map((soc, index) => (
          <div
            key={typeof soc === "string" ? soc : soc.name}
            className="bg-white rounded-xl shadow p-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">
                {typeof soc === "string" ? soc : soc.name}
              </h3>
              {typeof soc !== "string" && (
                <button
                  onClick={() => toggleDescription(index)}
                  className="text-blue-600 hover:text-blue-800 font-bold"
                >
                  {expandedIndex === index ? "-" : "+"}
                </button>
              )}
            </div>

            {expandedIndex === index && typeof soc !== "string" && (
              <p className="text-gray-600 mt-2 text-sm">{soc.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
