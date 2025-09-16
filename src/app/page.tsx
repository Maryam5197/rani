import Image from "next/image";

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-10">
      <h1 className="text-5xl font-bold text-blue-700 mb-6">Welcome to Home</h1>

      <Image
        src="/home.jpg"
        alt="Home Image"
        width={700}
        height={400}
        className="rounded-xl shadow-lg mb-6"
      />

      <p className="text-gray-700 text-center max-w-2xl">
        This is the Home page of your Next.js 15 project.  
        You can explore more by visiting the About or Contact pages.
      </p>
    </main>
  );
};

export default Home;
