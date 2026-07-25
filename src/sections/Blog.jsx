import { Element } from "react-scroll";
import { blogPosts } from "../constants/index.jsx";

const Blog = () => {
  return (
    <section className="relative py-24 md:py-28 lg:py-32">
      <Element name="blog">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <p className="caption mb-4">Blog</p>
            <h2 className="h3 max-md:h5 text-p4">Latest insights</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {blogPosts.map(({ id, category, title, excerpt }) => (
              <article
                key={id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
                  {category}
                </div>
                <h3 className="mb-3 h6 text-slate-900">{title}</h3>
                <p className="body-3 text-slate-600">{excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </Element>
    </section>
  );
};

export default Blog;
