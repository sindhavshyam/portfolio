import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

function Contact() {

  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm(
       import.meta.env.VITE_SERVICE_ID,     // 👈 replace
      import.meta.env.VITE_TEMPLATE_ID,    // 👈 replace
      form.current,
      import.meta.env.VITE_PUBLIC_KEY      // 👈 replace
    )
    .then(() => {
      alert("Message Sent ✅");
      setLoading(false);
      e.target.reset();
    })
    .catch(() => {
      alert("Error ❌");
      setLoading(false);
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4 h-20">
          Get In <span className="text-color sansita-font">Touch</span>
        </h2>

        {/* ✅ FORM */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6 p-4 rounded-2xl md:w-[50%] bg-[#0000005e] mx-auto"
        >

          <div>
            <label>Name</label>
            <input
              type="text"
              name="user_name"   // ✅ IMPORTANT
              className="w-full px-4 py-3 bg-gray-700/50 rounded-lg"
              required
            />
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              name="user_email"  // ✅ IMPORTANT
              className="w-full px-4 py-3 bg-gray-700/50 rounded-lg"
              required
            />
          </div>

          <div>
            <label>Message</label>
            <textarea
              rows="5"
              name="message"     // ✅ IMPORTANT
              className="w-full px-4 py-3 bg-gray-700/50 rounded-lg"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-4 bg-blue-600 rounded-lg"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;