import CategoryCard from "./Card";

export default function Categories() {
  return (
    <div className="min-h-screen text-white">
      {/* Hero */}
      <section className="text-center pt-16 px-6">
        <h2 className="text-4xl font-extrabold">
          Explore <span className="text-indigo-400">Categories</span>
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Choose a category and start building amazing products with modern technologies.
        </p>
      </section>

      {/* Categories Grid */}
      <section className="px-10 mt-20">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          <CategoryCard
            title="Web Development"
            description="Modern websites, dashboards and web apps."
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          />

          <CategoryCard
            title="Mobile Apps"
            description="iOS and Android apps with beautiful UI."
            image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          />

          <CategoryCard
            title="Game Development"
            description="2D & 3D games for all platforms."
            image="https://images.unsplash.com/photo-1542751371-adc38448a05e"
          />

          <CategoryCard
            title="AI & ML"
            description="Smart systems powered by artificial intelligence."
            image="https://images.unsplash.com/photo-1677442136019-21780ecad995"
          />

          <CategoryCard
            title="UI / UX Design"
            description="Clean, modern and user-friendly design."
            image="https://images.unsplash.com/photo-1559028012-481c04fa702d"
          />

          <CategoryCard
            title="DevOps"
            description="Automation, CI/CD and cloud infrastructure."
            image="data:image/png;base64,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"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 py-6 text-center text-gray-500 border-t border-gray-800">
        © 2026 MyStartup. All rights reserved.
      </footer>

    </div>
  );
}
