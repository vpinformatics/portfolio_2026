// Factory buildings against the sky. Windows and lamps get brighter with --night.
const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export default function Skyline({ className }) {
  return (
    <svg className={className} viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="#fff" fillOpacity=".22">
        <path d="M0 300l70-34v34l70-34v34l70-34v34h60V180h34v120h150v-70h130v70h90V150h26v150h160l60-40 60 40h150v-90h110v90h120l60-34v34l60-34v34l60-34v160H0z" />
      </g>
      <g>
        <path d="M930 420V262l84-58v58l84-58v58l84-58v58l84-58v216z" fill="#D9542F" />
        <path d="M930 262l84-58v58zM1014 262l84-58v58zM1098 262l84-58v58zM1182 262l84-58v58z" fill="#F0764C" />
        <path d="M1290 420l8-300h44l8 300z" fill="#A63A20" /><path d="M1297 150h46l1 22h-48zM1296 196h49l1 22h-51z" fill="#FBE9DC" />
        <path d="M1350 420V238h250v182z" fill="#2C5C7E" /><path d="M1350 226h250v16h-250z" fill="#3D7BA5" />
        <g className="win">{row(9, (i) => <rect key={i} x={950 + i * 34} y="292" width="22" height="34" rx="2" />)}{row(5, (i) => <rect key={i} x={1372 + i * 46} y="266" width="30" height="24" rx="2" />)}{row(5, (i) => <rect key={i} x={1372 + i * 46} y="308" width="30" height="24" rx="2" />)}</g>
        <path d="M1130 420v-62h96v62z" fill="#7C2B17" /><path d="M1130 358h96v8h-96zM1130 376h96v4h-96zM1130 394h96v4h-96z" fill="#9A3A21" />
      </g>
      <g>
        <path d="M60 420V286h290v134z" fill="#F3EFE4" /><path d="M46 286q159-86 318 0z" fill="#1F8A7A" /><path d="M60 330h290v10H60z" fill="#D8D1BE" />
        <g className="win">{row(6, (i) => <rect key={i} x={82 + i * 44} y="298" width="28" height="22" rx="2" />)}</g>
        <path d="M170 420v-62h72v62z" fill="#17685C" />
        <path d="M392 420V210h14v210zM478 420V210h14v210z" fill="#57646E" /><path d="M396 330l90-90M396 240l90 90" stroke="#57646E" strokeWidth="6" /><rect x="378" y="146" width="128" height="74" rx="10" fill="#EDC34A" /><path d="M378 170h128v8H378z" fill="#D2A62F" />
        <path d="M540 420V300h230v120z" fill="#C9D4DA" /><path d="M540 288h230v16H540z" fill="#8FA2AD" />
        <g className="win">{row(5, (i) => <rect key={i} x={560 + i * 42} y="322" width="26" height="30" rx="2" />)}</g>
      </g>
      <path d="M0 394h1600v26H0z" fill="#22303A" />
      <g><rect x="792" y="330" width="86" height="54" rx="4" fill="#fff" /><path d="M792 350h86v9h-86z" fill="#D8232A" /><path d="M882 346h22l14 18v20h-36z" fill="#D8232A" /><path d="M889 351h12l10 13h-22z" fill="#CFE9F5" /><g fill="#141C22"><circle cx="814" cy="388" r="10" /><circle cx="860" cy="388" r="10" /><circle cx="902" cy="388" r="10" /></g></g>
      <g fill="#2F7D5B"><circle cx="20" cy="352" r="34" /><circle cx="526" cy="368" r="22" /><circle cx="1290" cy="372" r="20" /></g>
    </svg>
  );
}
