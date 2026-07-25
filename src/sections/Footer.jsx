import { socials } from "../constants/index.jsx";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-5 md:items-start">
          <div className="md:col-span-2">
            <div className="mb-4 inline-flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-white">S</span>
              ScaleStack
            </div>
            <p className="max-w-md body-3 text-slate-600 dark:text-slate-300">
              AI-powered growth operating system for marketing, CRM, sales, analytics, automation, and customer engagement.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Products</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>AI Marketing</li>
              <li>CRM</li>
              <li>Sales</li>
              <li>Analytics</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Resources</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>Blog</li>
              <li>Docs</li>
              <li>Help Center</li>
              <li>Pricing</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Social Media</h3>
            <ul className="flex gap-3">
              {socials.map(({ id, url, icon, title }) => (
                <li key={id}>
                  <a href={url} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700" aria-label={title}>
                    <img src={icon} alt={title} className="size-4 object-contain" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 ScaleStack. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;