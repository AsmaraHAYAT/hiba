import React from "react";

const Home: React.FC = () => {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Our Home Page</h1>
      <img
        src="img.jpg"
        alt="Nature"
        className="w-80 h-48 object-cover rounded-xl shadow-md mx-auto"
      />
      <p className="mt-4 text-lg">This is a simple Next.js 15 website with footer.</p>
    </section>
  );
};

export default Home;
