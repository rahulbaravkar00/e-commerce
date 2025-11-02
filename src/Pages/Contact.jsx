import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <form className="bg-gray-900 text-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Contact Us</h1>

        <div className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
          />
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
          />
          <textarea
            rows="4"
            placeholder="Enter your message"
            className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
