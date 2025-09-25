const Services = () => {
  const services = [
    {
      title: 'Construction Management / Project Management',
      description: 'Comprehensive project oversight and coordination for federal construction projects.',
      features: ['Project planning and scheduling', 'Resource allocation', 'Quality control', 'Risk management']
    },
    {
      title: 'Dispute Resolution',
      description: 'Expert mediation and resolution services for construction disputes.',
      features: ['Claims analysis', 'Expert testimony', 'Mediation services', 'Litigation support']
    },
    {
      title: 'Project Controls',
      description: 'Advanced project monitoring and control systems implementation.',
      features: ['Schedule control', 'Cost management', 'Performance tracking', 'Reporting systems']
    },
    {
      title: 'Change Management',
      description: 'Systematic approach to managing project changes and modifications.',
      features: ['Change order processing', 'Impact assessment', 'Documentation', 'Approval workflows']
    },
    {
      title: 'Constructability Review',
      description: 'Pre-construction analysis to optimize project design and execution.',
      features: ['Design review', 'Feasibility analysis', 'Cost optimization', 'Risk assessment']
    },
    {
      title: 'Engineering Support',
      description: 'Technical engineering expertise for complex construction challenges.',
      features: ['Technical analysis', 'Problem solving', 'Design support', 'Quality assurance']
    },
    {
      title: 'Commissioning Services',
      description: 'Systematic process to ensure project systems function as intended.',
      features: ['System testing', 'Performance verification', 'Documentation', 'Training']
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Specialized construction management and consulting services for U.S. Federal projects,
            delivered by experienced professionals with a proven track record.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-8">
              <h3 className="text-2xl font-semibold text-secondary-800 mb-4">
                {service.title}
              </h3>
              <p className="text-secondary-600 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-secondary-700">
                    <svg className="w-5 h-5 text-primary-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Service Gallery */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-secondary-800 mb-8">
            Our Work in Action
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Site Management",
              "Quality Control",
              "Project Planning",
              "Team Coordination",
              "Safety Inspection",
              "Progress Monitoring",
              "Documentation",
              "Client Meetings"
            ].map((activity, index) => (
              <div key={index} className="relative h-48 bg-secondary-200 rounded-lg overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="h-full flex items-center justify-center">
                  <span className="text-secondary-600 font-medium text-center">{activity}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-sm font-medium">{activity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-primary-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-6">
            Contact us to discuss how our expertise can benefit your federal construction project.
          </p>
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;