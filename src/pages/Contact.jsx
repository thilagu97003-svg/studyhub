import { useState } from "react";
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    alert(`Thank you ${name}!`);
  }
  return (
    <div className="max-w-xl mx-auto p-8"><h1 className="text-4xl font-bold">        Contact Us
      </h1><formonSubmit={handleSubmit}
        className="mt-8 space-y-5"><inputtype="text"placeholder="Your Name"value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 rounded-lg"/><inputtype="email"placeholder="Your Email"value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg"/><buttontype="submit"className="bg-blue-600 text-white px-6 py-3 rounded-lg">          Send Message
        </button></form></div>  );
}
export default Contact;
 