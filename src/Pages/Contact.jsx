import React from 'react'
export default function Contact() {
  return (
    <>
   <div className="contact-page my-5">
      <h2 className='title'>Contact Us</h2>
      <div className="contact-info my-4">
        <p><strong>Email:</strong> careers@example.com</p>
        <p><strong>Phone:</strong> +20 111 222 333</p>
        <p><strong>Location:</strong> Cairo, Egypt</p>
      </div>
      <form>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows="5"
        ></textarea>
        <button type="submit">
          Send
        </button>
      </form>
    </div>
    </>
  )
}
