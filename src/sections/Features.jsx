import { Element } from "react-scroll";
import { details } from "../constants/index.jsx";
import Button from "../components/Button.jsx";

const featureItems = [
  { title: "AI Marketing", desc: "Smart campaign planning and channel optimization." },
  { title: "CRM", desc: "Unified customer records and lifecycle visibility." },
  { title: "Analytics", desc: "Real-time market, funnel, and ROI reporting." },
  { title: "Sales Dashboard", desc: "Track deal health, pipeline velocity, and forecasts." },
  { title: "Email Automation", desc: "Trigger timely nurturing sequences automatically." },
  { title: "WhatsApp Automation", desc: "Respond faster with synced, high-converting outreach." },
  { title: "Workflow Builder", desc: "Design repeatable business processes without code." },
  { title: "AI Assistant", desc: "Ask for summaries, insights, and next best actions." },
  { title: "Task Management", desc: "Convert goals into execution plans with clear ownership." },
  { title: "Customer Database", desc: "Organize account history, interactions, and account health." },
  { title: "Invoice Management", desc: "Monitor revenue operations and payment collection with ease." },
  { title: "Reports", desc: "Share leadership-ready reporting across the organization." },
];

const Features = () => {
  return (
    <section>
      <Element name="features">
        <div className="container py-16 lg:py-24">
          <div className="mb-10 max-w-2xl">
            <p className="caption">Features</p>
            <h2 className="h3 max-md:h5 text-p4">Everything your growth engine needs</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureItems.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-blue-700">
                  ScaleStack
                </div>
                <h3 className="mb-3 h6 text-slate-900">{item.title}</h3>
                <p className="body-3 text-slate-600">{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
            {details.map(({ id, icon, title }) => (
              <div key={id} className="rounded-2xl bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                <img src={icon} alt={title} className="mx-auto mb-3 size-12 object-contain" />
                <div className="font-semibold text-slate-900 dark:text-white">{title}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button icon="/images/zap.svg">Start Free Trial</Button>
            <Button icon="/images/docs.svg">Explore Platform</Button>
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Features;