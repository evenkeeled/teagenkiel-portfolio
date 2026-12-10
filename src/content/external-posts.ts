// External Posts: published elsewhere, linked from the Feed.

export type ExternalPost = {
  title: string;
  url: string;
  date: string; // YYYY-MM-DD
  source: string;
};

const atomic = "Atomic Object";

export const externalPosts: ExternalPost[] = [
  { title: "Build Static Pages with Strapi in Next.js", url: "https://spin.atomicobject.com/static-pages-strapi-next-js/", date: "2025-06-17", source: atomic },
  { title: "Use VSCode Snippets in React/Typescript – 3 Examples", url: "https://spin.atomicobject.com/vscode-snippets-react-typescript/", date: "2025-03-04", source: atomic },
  { title: "Save Time with Code Snippets in VS Code", url: "https://spin.atomicobject.com/save-time-code-snippets-vscode/", date: "2024-11-18", source: atomic },
  { title: "Solution: ServiceNow Visual Agent NLU Stuck in Draft Status", url: "https://spin.atomicobject.com/servicenow-visual-agent-nlu/", date: "2024-05-02", source: atomic },
  { title: "How To Use API Route Handlers in Next.js 13+ (App Router)", url: "https://spin.atomicobject.com/api-route-handlers-app-router/", date: "2024-02-14", source: atomic },
  { title: "Save Your Backend: Separating Business Logic and Data Access in Your API", url: "https://spin.atomicobject.com/separating-data-access/", date: "2023-11-22", source: atomic },
  { title: "Wire Up a Radio Button Using React Hook Form and Chakra UI", url: "https://spin.atomicobject.com/radio-button-react-chakra/", date: "2023-08-31", source: atomic },
  { title: "Question Mark Anti-Patterns? 2 to Look Out for in React/JS", url: "https://spin.atomicobject.com/question-mark-react-js/", date: "2023-07-06", source: atomic },
  { title: "Write Cleaner Unit Tests Using Parameterization", url: "https://spin.atomicobject.com/unit-tests-parameterization/", date: "2023-04-10", source: atomic },
  { title: "2 Quick Tips To Improve Your Webpack Bundling", url: "https://spin.atomicobject.com/improve-webpack-bundling/", date: "2023-01-23", source: atomic },
  { title: "Manage Your Breakpoints Better Using Sass Mixins", url: "https://spin.atomicobject.com/sass-mixins/", date: "2022-11-08", source: atomic },
  { title: "How to Use Negotiation for Healthy Pair Programming & Better Solutions", url: "https://spin.atomicobject.com/negotiation-pair-programming/", date: "2022-08-31", source: atomic },
  { title: "Getting Better at Banana Bread: Tips for Effective Iterative Growth", url: "https://spin.atomicobject.com/iterative-growth/", date: "2022-06-26", source: atomic },
];
