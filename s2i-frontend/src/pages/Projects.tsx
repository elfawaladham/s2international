const Projects = () => {
  const projects = [
    {
      title: 'U.S. Embassy Compound - Middle East',
      category: 'Diplomatic Facility',
      year: '2022-2023',
      location: 'Middle East',
      image: '/api/placeholder/600/400',
      description: 'Complete construction management for new embassy compound including security systems and infrastructure.',
      scope: ['Project Management', 'Security Systems', 'Infrastructure Development', 'Quality Control']
    },
    {
      title: 'Military Base Renovation',
      category: 'Military Infrastructure',
      year: '2021-2022',
      location: 'Europe',
      image: '/api/placeholder/600/400',
      description: 'Comprehensive renovation and modernization of existing military facilities.',
      scope: ['Facility Renovation', 'System Upgrades', 'Project Controls', 'Change Management']
    },
    {
      title: 'Government Office Complex',
      category: 'Federal Building',
      year: '2020-2021',
      location: 'Asia Pacific',
      image: '/api/placeholder/600/400',
      description: 'New construction of multi-story government office complex with modern amenities.',
      scope: ['New Construction', 'Project Management', 'Engineering Support', 'Commissioning']
    },
    {
      title: 'Embassy Security Upgrades',
      category: 'Security Enhancement',
      year: '2019-2020',
      location: 'Africa',
      image: '/api/placeholder/600/400',
      description: 'Security system upgrades and facility modifications for enhanced protection.',
      scope: ['Security Systems', 'Facility Modifications', 'Project Controls', 'Risk Assessment']
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">
            Our Projects
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Showcasing our expertise in managing complex federal construction projects
            across the globe, from embassy compounds to military installations.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group">
              <div className="relative h-64 bg-gradient-to-br from-secondary-200 to-secondary-300 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-primary-600 opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 opacity-80">
                    <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <span className="text-secondary-600 font-medium">{project.title}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-block bg-primary-100 text-primary-800 text-sm px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-secondary-500 text-sm">{project.year}</span>
                </div>
                <h3 className="text-xl font-semibold text-secondary-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-secondary-600 mb-2">
                  <span className="font-medium">Location:</span> {project.location}
                </p>
                <p className="text-secondary-600 mb-4">
                  {project.description}
                </p>
                <div className="border-t pt-4">
                  <h4 className="font-medium text-secondary-800 mb-2">Project Scope:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.scope.map((item, scopeIndex) => (
                      <span
                        key={scopeIndex}
                        className="bg-secondary-100 text-secondary-700 text-sm px-2 py-1 rounded"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-16 bg-primary-600 rounded-lg p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-primary-100">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$500M+</div>
              <div className="text-primary-100">Project Value</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;