// Satélite decorativo desenhado em SVG (código, não imagem): painéis solares,
// corpo e antena. A animação de flutuar fica no CSS (.satellite).
export function Satellite() {
  return (
    <div className="satellite-illustration" aria-hidden="true" data-testid="satellite">
      <svg className="satellite" viewBox="0 0 440 320" fill="none" focusable="false">
        <g className="satellite-orbit" stroke="currentColor" strokeWidth="0.7">
          <ellipse
            cx="220"
            cy="160"
            rx="195"
            ry="112"
            transform="rotate(-18 220 160)"
            strokeDasharray="2 9"
          />
          <path d="M45 228h22m-11-11v22M365 65h14m-7-7v14" />
          <circle cx="378" cy="214" r="3" />
        </g>
        <g
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="rotate(-16 220 160)"
        >
          <g className="satellite-panels">
            <path d="m48 131 116-16v74L48 205Z" />
            <path d="m48 131 8-7 116-16-8 7m0 0 8-7v74l-8 7" />
            <path d="m77 127 0 73m29-77v73m29-77v74M48 156l116-16M48 181l116-16" />
            <path d="m276 115 116 16v74l-116-16Z" />
            <path d="m276 115 8-7 116 16-8 7m0 0 8-7v74l-8 7" />
            <path d="M305 119v74m29-69v73m29-69v73m-87-61 116 16m-116 9 116 16" />
          </g>
          <path d="M164 150h25m-25 10h25m62-10h25m-25 10h25" />
          <path className="satellite-body" d="m189 124 40-13 26 22v62l-40 14-26-23Z" />
          <path d="m189 124 26 23 40-14m-40 14v62" />
          <path className="satellite-detail" d="m195 140 13 11v32l-13-11Zm28 13 24-8v36l-24 8Z" />
          <path d="m224 155 22-7m-22 17 22-7m-22 17 22-7m-14-23v35" opacity="0.45" />
          <circle cx="202" cy="130" r="2" />
          <path d="m229 111 5-24m-11 1c-12-5-19-17-17-27 13-2 29 5 37 16-3 10-11 15-20 11Z" />
          <path d="m206 61 20 14 11-24m-13 30 2-6" />
          <circle cx="238" cy="49" r="2" />
          <path d="m216 209 3 18m-9 0h18m-39-103-9-17m-4-7 6 11m62 84 9 13" />
        </g>
      </svg>
    </div>
  );
}
