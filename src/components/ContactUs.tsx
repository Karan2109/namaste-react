import React from "react";

const ContactUs = () => {
  return (
    <div>
      <h1 className="text-bold text-3xl text-center">
        Contact Us Page
      </h1>

      <form action="" className="flex">
        <input
          type="text"
          className="border border-black p-2 m-2"
          placeholder="name"
        />

        <input
          type="text"
          className="border border-black p-2 m-2"
          placeholder="message"
        />

        <button className="border border-black p-2 m-2 bg-gray-200 rounded-lg">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactUs;