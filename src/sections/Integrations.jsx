import { Element } from "react-scroll";
import { integrations } from "../constants/index.jsx";

const Integrations = () => {
  return (
    <section className="relative py-24 md:py-28 lg:py-32">
      <Element name="integrations">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <p className="caption mb-4">Integrations</p>
            <h2 className="h3 max-md:h5 text-p4">Connect every workflow</h2>
            <p className="mt-4 body-3 max-w-xl text-slate-600">
              Plug ScaleStack into the tools your revenue teams already rely on.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map(({ id, name, description }) => (
              <article
                key={id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-sky-100 font-bold text-blue-600">
                    {name.slice(0, 1)}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{name}</h3>
                </div>
                <p className="body-3 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Integrations;
