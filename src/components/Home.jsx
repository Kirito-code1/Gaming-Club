import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
      <div className="w-full flex justify-center">
        <div className="block w-[60%] h-full">
           <section class="flex flex-col items-center text-center mt-20 px-6">
    <h2 class="text-5xl font-extrabold leading-tight">
      Build your <span class="text-indigo-400">future</span><br />
      with modern tech
    </h2>
    <p class="mt-6 text-gray-400 max-w-xl">
      We help developers and startups create fast, scalable and beautiful products using modern technologies.
    </p>
    <div class="mt-8 flex gap-4">
      <button class="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-xl font-semibold">
        Get Started
      </button>
      <button class="border border-gray-600 hover:border-white px-6 py-3 rounded-xl">
        Learn More
      </button>
    </div>
  </section>

  <section class="grid md:grid-cols-3 gap-8 mt-24 px-10">
    <div class="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition">
      <h3 class="text-xl font-bold text-indigo-400">Fast</h3>
      <p class="mt-3 text-gray-400">
        Optimized performance and lightning-fast loading speed.
      </p>
    </div>

    <div class="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition">
      <h3 class="text-xl font-bold text-indigo-400">Modern</h3>
      <p class="mt-3 text-gray-400">
        Built with the latest technologies and best practices.
      </p>
    </div>

    <div class="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition">
      <h3 class="text-xl font-bold text-indigo-400">Scalable</h3>
      <p class="mt-3 text-gray-400">
        Ready to grow together with your business.
      </p>
    </div>
  </section>

  <footer class="mt-32 py-6 text-center text-gray-500 border-t border-gray-800">
    © 2026 MyStartup. All rights reserved.
  </footer>
        </div>
      </div>
    </>
  );
}
