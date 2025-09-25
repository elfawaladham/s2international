const Team = () => {
  const teamMembers = [
    {
      name: 'Samar Serag',
      title: 'Chief Executive Officer',
      experience: '30+ years in Construction Management',
      bio: 'Samar brings over three decades of experience in construction management and project oversight. She has successfully managed numerous high-profile federal construction projects and has established herself as a leader in the field of construction management consulting.',
      credentials: [
        'PMP - Project Management Professional',
        'CCM - Certified Construction Manager',
        'Master of Engineering Management'
      ],
      image: '/api/placeholder/300/400'
    },
    {
      name: 'Ahmed El Fawal',
      title: 'President & Founder',
      experience: '25+ years in Engineering & Project Management',
      bio: 'Ahmed is the founder of S2 International with extensive experience in engineering and project management. His expertise spans across international construction projects, with particular focus on federal and diplomatic facilities.',
      credentials: [
        'PE - Professional Engineer',
        'PMP - Project Management Professional',
        'Master of Civil Engineering'
      ],
      image: '/api/placeholder/300/400'
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">
            Our Leadership Team
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Meet the experienced professionals who lead S2 International with expertise,
            integrity, and a commitment to excellence in federal construction management.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-48 h-48 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center mx-auto group-hover:shadow-lg transition-shadow">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                          <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <span className="text-primary-700 text-sm font-medium">{member.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-secondary-800 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-primary-600 font-semibold mb-2">
                      {member.title}
                    </p>
                    <p className="text-secondary-600 font-medium mb-4">
                      {member.experience}
                    </p>
                    <p className="text-secondary-700 mb-6">
                      {member.bio}
                    </p>
                    <div>
                      <h4 className="font-semibold text-secondary-800 mb-3">
                        Professional Credentials:
                      </h4>
                      <ul className="space-y-1">
                        {member.credentials.map((credential, credIndex) => (
                          <li key={credIndex} className="flex items-center text-secondary-700">
                            <svg className="w-4 h-4 text-primary-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {credential}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Company Values */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-secondary-800 mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary-800">Excellence</h3>
              <p className="text-secondary-600">
                Committed to delivering the highest quality results in every project we undertake.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary-800">Integrity</h3>
              <p className="text-secondary-600">
                Operating with transparency, honesty, and ethical standards in all our business practices.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary-800">Innovation</h3>
              <p className="text-secondary-600">
                Embracing new technologies and methodologies to solve complex construction challenges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;