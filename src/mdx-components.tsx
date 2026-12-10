import type { MDXComponents } from "mdx/types";

// Typography for Native Posts: white on black, sized for long reading.
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-14 mb-4 text-2xl font-bold tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-10 mb-3 text-xl font-bold tracking-tight" {...props} />,
  p: (props) => <p className="my-6 text-lg leading-[1.75] text-white/85" {...props} />,
  a: (props) => <a className="underline underline-offset-4 hover:text-muted" {...props} />,
  ul: (props) => <ul className="my-6 list-disc space-y-2 pl-6 text-lg leading-[1.75] text-white/85" {...props} />,
  ol: (props) => <ol className="my-6 list-decimal space-y-2 pl-6 text-lg leading-[1.75] text-white/85" {...props} />,
  blockquote: (props) => <blockquote className="my-8 border-l-2 border-white pl-6 italic" {...props} />,
  code: (props) => <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em]" {...props} />,
  pre: (props) => <pre className="my-8 overflow-x-auto rounded bg-white/5 p-5 text-sm leading-relaxed [&_code]:bg-transparent [&_code]:p-0" {...props} />,
  hr: () => <hr className="my-12 border-white/20" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
