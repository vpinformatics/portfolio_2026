import Home from '../../components/options/Two';

// A design to choose from, so search engines must not list it.
export const metadata = { title: 'Software that keeps your plan on time', robots: { index: false, follow: false } };

export default function Page() {
  return <Home />;
}
