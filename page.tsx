export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-gray-900 text-white overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-indigo-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <section className="text-center py-32 px-6 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Learn <span className="text-purple-400">Cybersecurity</span> with Confidence
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Explore interactive, hands-on courses designed to make you a digital defender —
          for professionals, employees, and kids alike.
        </p>
        <div className="mt-10 flex justify-center gap-6">
          <button className="px-8 py-3 bg-purple-500 hover:bg-purple-600 rounded-xl font-semibold shadow-lg transition">
            Explore Courses
          </button>
          <button className="px-8 py-3 border border-purple-400 text-purple-400 hover:bg-purple-500/10 rounded-xl font-semibold transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Replace these with your CourseCard components */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-gray-900 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-2">Cybersecurity Basics</h3>
            <p className="text-gray-700 mb-4">Protect yourself online.</p>
            <span className="font-bold text-blue-600">$49</span>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-gray-900 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-2">Phishing Awareness</h3>
            <p className="text-gray-700 mb-4">Identify phishing attacks.</p>
            <span className="font-bold text-blue-600">$29</span>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-gray-900 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-2">For Kids: Safe Internet</h3>
            <p className="text-gray-700 mb-4">Fun lessons for kids.</p>
            <span className="font-bold text-blue-600">Free</span>
          </div>
        </div>
      </section>

    </div>
  );
}




