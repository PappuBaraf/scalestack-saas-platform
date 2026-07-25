import { Element } from "react-scroll";

const Contact = () => {
  return (
    <section className="relative py-24 md:py-28 lg:py-32">
      <Element name="contact">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="caption mb-4">Contact</p>
              <h2 className="h3 max-md:h5 text-p4">Talk to our growth experts</h2>
              <p className="mt-4 max-w-xl body-3 text-slate-600">
                Let’s map a smarter operating system for your revenue team.
              </p>

              <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p><strong>Email:</strong> hello@scalestack.ai</p>
                <p><strong>Phone:</strong> +91 98765 43210</p>
                <p><strong>Address:</strong> 24 AI Avenue, Bengaluru, India</p>
              </div>
            </div>

            <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-4">
                <label className="grid gap-2">
                  <span className="font-medium text-slate-800">Name</span>
                  <input className="rounded-xl border border-slate-300 px-4 py-3" type="text" placeholder="Your name" />
                </label>
                <label className="grid gap-2">
                  <span className="font-medium text-slate-800">Email</span>
                  <input className="rounded-xl border border-slate-300 px-4 py-3" type="email" placeholder="you@company.com" />
                </label>
                <label className="grid gap-2">
                  <span className="font-medium text-slate-800">Message</span>
                  <textarea className="min-h-36 rounded-xl border border-slate-300 px-4 py-3" placeholder="Tell us about your goals" />
                </label>
                <button className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white" type="button">Send enquiry</button>
              </div>
            </form>
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Contact;
