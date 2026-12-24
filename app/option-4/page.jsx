import Home from '../../components/options/Four';

// A design to choose from, so search engines must not list it.
export const metadata = { title: 'Custom software for factories and growing businesses', robots: { index: false, follow: false } };

export default function Page() {
  return <Home />;
}
