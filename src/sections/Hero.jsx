import { Element, Link as LinkScroll } from "react-scroll";
import Button from "../components/Button.jsx";

const stats = [
  { value: "50K+", label: "Businesses" },
  { value: "250K+", label: "Projects" },
  { value: "1M+", label: "Marketing Campaigns" },
  { value: "99.9%", label: "Uptime" },
];

const aiAccessLinks = [
  { label: "ChatGPT", href: "https://chat.openai.com" },
  { label: "Gemini", href: "https://gemini.google.com" },
  { label: "Copilot", href: "https://copilot.microsoft.com" },
  { label: "Perplexity", href: "https://www.perplexity.ai" },
];

const Hero = () => {
  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-36">
      <Element name="hero">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <div className="relative z-2 max-w-2xl">
              <div className="caption">AI Growth Platform</div>
              <h1 className="mb-6 h1 text-balance max-lg:mb-7">
                Scale Your Business Smarter with AI
              </h1>
              <p className="max-w-xl mb-10 body-1">
                Manage marketing, CRM, customer engagement, analytics, sales and automation from one intelligent platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <LinkScroll to="pricing" offset={-100} spy smooth>
                  <Button icon="/images/zap.svg">Start Free Trial</Button>
                </LinkScroll>
                <LinkScroll to="contact" offset={-100} spy smooth>
                  <Button icon="/images/docs.svg">Book Demo</Button>
                </LinkScroll>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {aiAccessLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors duration-300 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {item.label} Access
                  </a>
                ))}
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl">
              <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-500 dark:border-slate-800 dark:bg-slate-900">
                <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="size-3 rounded-full bg-rose-400" />
                    <span className="size-3 rounded-full bg-amber-400" />
                    <span className="size-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
                    <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
                      <div className="text-sm font-medium">Revenue Insights</div>
                      <div className="mt-6 text-4xl font-bold">₹14.8L</div>
                      <div className="mt-2 text-sm text-blue-100">+18.4% growth this month</div>
                    </div>
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-white p-4 dark:bg-slate-800">
                        <p className="text-sm text-slate-500 dark:text-slate-300">Qualified Leads</p>
                        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">2,480</p>
                      </div>
                      <div className="rounded-2xl bg-white p-4 dark:bg-slate-800">
                        <p className="text-sm text-slate-500 dark:text-slate-300">Campaign ROI</p>
                        <p className="mt-2 text-2xl font-bold text-emerald-500">4.8x</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 top-6 rounded-2xl bg-white px-4 py-3 shadow-lg dark:bg-slate-900">
                <div className="text-xs text-slate-500 dark:text-slate-300">AI Assistant</div>
                <div className="font-semibold text-slate-900 dark:text-white">Campaign ready in 3 min</div>
              </div>
              <div className="absolute -right-4 bottom-6 rounded-2xl bg-white px-4 py-3 shadow-lg dark:bg-slate-900">
                <div className="text-xs text-slate-500 dark:text-slate-300">Workflow automation</div>
                <div className="font-semibold text-slate-900 dark:text-white">24 processes synced</div>
              </div>
            </div>
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Hero;