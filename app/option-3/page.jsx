import Home from '../../components/options/Three';

// A design to choose from, so search engines must not list it.
export const metadata = { title: 'Stop running your factory from your phone', robots: { index: false, follow: false } };

export default function Page() {
  return <Home />;
}
