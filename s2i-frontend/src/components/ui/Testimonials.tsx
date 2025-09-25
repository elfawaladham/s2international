const Testimonials = () => {
  const testimonials = [
    {
      quote: "S2i has been an incredible small business partner. They endeavored with extreme resilience and worked with our teams to complete the projects to the best results. S2i was integral in helping resolve disputes and achieved over $50M in settlements.",
      author: "Joseph P. Schweitzer",
      title: "President",
      company: "AICI-SP",
      image: "/api/placeholder/80/80"
    },
    {
      quote: "Over the past two years, S2i has partnered with CCE on our challenging design‐build projects in Africa. S2i continues to provide CCE with a consistently high level of project support through their professional team with expertise in project management, engineering, scheduling, and other technically challenging areas. I would recommend their services to potential clients.",
      author: "David Rankin",
      title: "CEO",
      company: "CCE Specialties, LLC",
      image: "/api/placeholder/80/80"
    }
  ];

  return (
    <section className="py-16 bg-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-accent-800 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-accent-600">
            Trusted partnerships built on excellence and results
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-8 flex flex-col h-full"
            >
              {/* Quote */}
              <div className="flex-1 mb-6">
                <svg className="w-10 h-10 text-primary-600 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-10zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
                <blockquote className="text-base text-accent-700 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              {/* Author Info - Always at bottom */}
              <div className="flex items-center border-t pt-6">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 bg-secondary-200 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-accent-800">
                    {testimonial.author}
                  </h4>
                  <p className="text-sm text-accent-600">
                    {testimonial.title}
                  </p>
                  <p className="text-sm font-medium text-secondary-600">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-lg p-8 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">$50M+</div>
              <div className="text-accent-600">Settlements Achieved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary-600 mb-2">15+</div>
              <div className="text-accent-600">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
              <div className="text-accent-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;