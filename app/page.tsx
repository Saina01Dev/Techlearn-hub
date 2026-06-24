import HeroSection from "./components/HeroSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      
      {/* Additional sections like Featured Courses, Popular Languages, etc., can be added here later */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Start Learning Today
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            TechLearn Hub provides everything you need to become a successful software developer.
          </p>
        </div>
      </section>
    </div>
  );
}