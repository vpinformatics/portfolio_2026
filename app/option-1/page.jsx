import Home from '../../components/options/One';

// A design to choose from, so search engines must not list it.
export const metadata = { title: 'See your whole factory in one system', robots: { index: false, follow: false } };

export default function Page() {
  return <Home />;
}
