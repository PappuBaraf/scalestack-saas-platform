import { Element } from "react-scroll";
import { solutions } from "../constants/index.jsx";

const Solutions = () => {
  return (
    <section className="relative py-24 md:py-28 lg:py-32">
      <Element name="solutions">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <p className="caption mb-4">Solutions</p>
            <h2 className="h3 max-md:h5 text-p4">Built for every growth stage</h2>
            <p className="mt-4 body-3 max-w-xl text-slate-600">
              ScaleStack aligns marketing, revenue, and operations in one AI
              workspace so teams can move from signal to action faster.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {solutions.map(({ id, title, description, badge }) => (
              <article
                key={id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                  {badge}
                </div>
                <h3 className="mb-3 h6 text-slate-900">{title}</h3>
                <p className="body-3 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Solutions;
