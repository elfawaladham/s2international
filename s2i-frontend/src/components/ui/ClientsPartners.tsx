const ClientsPartners = () => {
  const clients = [
    { name: "U.S. Department of State", logo: "/api/placeholder/150/80" },
    { name: "U.S. Army Corps of Engineers", logo: "/api/placeholder/150/80" },
    { name: "General Services Administration", logo: "/api/placeholder/150/80" },
    { name: "Department of Defense", logo: "/api/placeholder/150/80" },
    { name: "Bureau of Overseas Buildings Operations", logo: "/api/placeholder/150/80" },
    { name: "Naval Facilities Engineering Command", logo: "/api/placeholder/150/80" },
    { name: "U.S. Air Force", logo: "/api/placeholder/150/80" },
    { name: "Federal Emergency Management Agency", logo: "/api/placeholder/150/80" },
    { name: "Department of Veterans Affairs", logo: "/api/placeholder/150/80" },
    { name: "U.S. Customs and Border Protection", logo: "/api/placeholder/150/80" },
  ];

  // Duplicate the array for seamless infinite scroll
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-16 bg-secondary-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-4">
            Our Clients & Partners
          </h2>
          <p className="text-lg text-secondary-600">
            Trusted by leading government agencies and organizations worldwide
          </p>
        </div>

        {/* Infinite scroll container */}
        <div className="relative">
          <div className="flex animate-scroll">
            {duplicatedClients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 flex items-center justify-center"
                style={{ minWidth: '200px' }}
              >
                <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="h-16 w-40 bg-secondary-200 rounded flex items-center justify-center mb-3 group-hover:bg-secondary-100 transition-colors">
                    <span className="text-secondary-500 text-sm text-center">
                      {client.name}
                    </span>
                  </div>
                  <p className="text-xs text-secondary-600 text-center font-medium">
                    {client.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gradient overlays for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-secondary-50 to-transparent pointer-events-none z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-secondary-50 to-transparent pointer-events-none z-10"></div>
      </div>
    </section>
  );
};

export default ClientsPartners;