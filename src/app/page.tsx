import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />


      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6 md:px-16 relative">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div className="space-y-7">

            <p className="text-cyan-400 tracking-[5px] uppercase text-sm">
              Where Business Meets Artificial Intelligence
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Shagufta
              <br />
              Batool
            </h1>


            <h2 className="text-xl md:text-3xl text-gray-300">
              AI Developer | BBA Student | Future Innovator
            </h2>


            <p className="text-gray-400 max-w-xl text-lg leading-relaxed">
              Combining business knowledge with artificial intelligence to
              create smarter solutions for tomorrow. Exploring technology,
              innovation, and the future of intelligent businesses.
            </p>


            <div className="flex flex-wrap gap-5">

              <button className="px-7 py-3 rounded-full bg-cyan-400 text-black font-semibold hover:scale-105 transition">
                Explore My Journey
              </button>

              <button className="px-7 py-3 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition">
                Discover My Skills
              </button>

            </div>

          </div>



          {/* Image */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-blue-500 blur-2xl opacity-70 animate-pulse" />


              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-r from-cyan-400 to-purple-500">

                <div className="w-full h-full rounded-full overflow-hidden bg-black">

                  <Image
                    src="/shagufta.jpeg"
                    alt="Shagufta Batool"
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />

                </div>

              </div>


              <div className="absolute -top-5 -right-5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                AI Future
              </div>


              <div className="absolute -bottom-5 -left-5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                Innovation
              </div>


            </div>

          </div>


        </div>

      </section>




      {/* AI Identity */}
      <section className="py-24 px-6 max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-14">
          AI Developer Identity
        </h2>


        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            "Artificial Intelligence",
            "Machine Learning",
            "Generative AI",
            "Prompt Engineering",
            "AI Automation",
            "AI-powered Business Solutions",
          ].map((item)=>(

            <div
              key={item}
              className="p-7 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400 hover:-translate-y-2 transition"
            >

              <h3 className="text-xl font-semibold text-cyan-300">
                {item}
              </h3>

              <p className="mt-3 text-gray-400">
                Exploring intelligent technologies to build future solutions.
              </p>

            </div>

          ))}

        </div>

      </section>





      {/* Business AI */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">

        <h2 className="text-4xl font-bold text-center mb-14">
          Business + AI Fusion
        </h2>


        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">

          {[
            "Digital Transformation",
            "Smart Decision Making",
            "Technology Leadership",
            "Future Entrepreneurship",
          ].map((item)=>(

            <div
              key={item}
              className="rounded-3xl p-8 bg-white/5 border border-purple-500/20 hover:scale-105 transition"
            >

              <h3 className="font-bold text-xl text-purple-300">
                {item}
              </h3>

              <p className="mt-4 text-gray-400">
                Connecting strategy, creativity, and technology.
              </p>

            </div>

          ))}

        </div>

      </section>





      {/* Skills */}
      <section className="py-24 px-6 max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-14">
          Technology Skills
        </h2>


        <div className="grid md:grid-cols-3 gap-6">

          {[
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "AI Tools",
            "Problem Solving",
            "Leadership",
          ].map((skill)=>(

            <div
              key={skill}
              className="p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10 hover:shadow-lg hover:shadow-cyan-500/20 transition"
            >

              <h3 className="text-2xl font-semibold">
                {skill}
              </h3>

            </div>

          ))}

        </div>

      </section>





      {/* Timeline */}
      <section className="py-24 px-6 bg-gray-950">

        <h2 className="text-4xl font-bold text-center mb-14">
          My Journey
        </h2>


        <div className="max-w-3xl mx-auto space-y-6">

          {[
            "BBA Student",
            "Web Development Journey",
            "AI Learning Path",
            "Future AI Developer",
          ].map((item,index)=>(

            <div
              key={item}
              className="flex gap-5 items-center"
            >

              <div className="w-12 h-12 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold">
                {index+1}
              </div>

              <div className="flex-1 p-5 rounded-xl bg-white/10 backdrop-blur-lg">
                {item}
              </div>

            </div>

          ))}

        </div>

      </section>





      {/* Vision */}
      <section className="py-24 px-6 text-center">

        <h2 className="text-4xl font-bold">
          My Vision
        </h2>

        <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-lg">
          To become a technology-driven business professional who uses
          artificial intelligence to solve real-world challenges and create
          innovative solutions for the future.
        </p>

      </section>





      {/* Quote */}
      <section className="py-20 text-center bg-gradient-to-r from-cyan-900/30 to-purple-900/30">

        <h2 className="text-3xl italic font-semibold">
          "Hard work beats talent when talent doesn't work hard."
        </h2>

      </section>





      {/* Footer */}
      <footer className="py-10 text-center border-t border-white/10">

        <h2 className="text-2xl font-bold">
          Let's Build The Future With AI
        </h2>

        <p className="text-gray-400 mt-3">
          Shagufta Batool • AI Developer • Future Technology Leader
        </p>

      </footer>


    </main>
  );
}