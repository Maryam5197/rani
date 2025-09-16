import Image from "next/image";

const Contact = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white p-10">
      <h1 className="text-4xl font-bold mb-6 text-blue-600">Get in Touch</h1>

      <Image
        src="/contact.jpg"
        alt="Contact"
        width={600}
        height={400}
        className="rounded-xl shadow-md mb-6"
      />

      <p className="text-gray-700 text-center max-w-xl mb-6">
        Have any questions? Reach out to us via email or phone.  
        We’re here to help you build your dream project.
      </p>

      <a
        href="mailto:support@example.com"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Contact Us
      </a>
    </main>
  );
};

export default Contact;
