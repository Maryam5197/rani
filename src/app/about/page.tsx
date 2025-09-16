import Image from "next/image";

const About = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-10">
      <h1 className="text-4xl font-bold text-green-600 mb-6">About Us</h1>

      <Image
        src="/about.jpg"
        alt="About Image"
        width={600}
        height={400}
        className="rounded-lg shadow-md mb-6"
      />

      <p className="text-gray-700 text-center max-w-2xl">
        We are building a modern web project using Next.js 15,  
        TailwindCSS, and TypeScript — without any extra libraries.
      </p>
    </main>
  );
};

export default About;
