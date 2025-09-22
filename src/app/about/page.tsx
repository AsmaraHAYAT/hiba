import React from "react";

const About: React.FC = () => {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <img
        src="photo.jpg"
        alt="Team"
        className="w-90 h-48 object-cover rounded-xl shadow-md mx-auto"
      />
      <p className="mt-4 text-lg">
        We are a team creating a simple Next.js website with Tailwind CSS.
      </p>
    </section>
  );
};

export default About;
