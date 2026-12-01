import styles from './ArchitectureDiagram.module.css';

type Box = { x: number; y: number; w: number; h: number; title: string; sub?: string };

const clients: Box[] = [
  { x: 10, y: 24, w: 180, h: 56, title: 'Steward app', sub: 'tablet' },
  { x: 210, y: 24, w: 180, h: 56, title: 'Homeowner portal', sub: 'mobile-first' },
  { x: 410, y: 24, w: 180, h: 56, title: 'Sign-up', sub: 'onboarding' },
];

const bffs: Box[] = [
  { x: 10, y: 138, w: 180, h: 52, title: 'Steward BFF API' },
  { x: 270, y: 138, w: 260, h: 52, title: 'Homeowner BFF API' },
];

const services: Box[] = [
  { x: 10, y: 258, w: 135, h: 56, title: 'Identity', sub: 'users & roles' },
  { x: 161, y: 258, w: 135, h: 56, title: 'Domicile', sub: 'homes' },
  { x: 312, y: 258, w: 135, h: 56, title: 'Inspection', sub: 'templates' },
  { x: 463, y: 258, w: 135, h: 56, title: 'Fieldwork', sub: 'visits & findings' },
];

const rows = [
  { label: 'Clients', sub: 'Lit · Static Web Apps', y: 52 },
  { label: 'BFF APIs', sub: '.NET', y: 164 },
  { label: 'Services', sub: '.NET · Container Apps', y: 286 },
  { label: 'Data', sub: 'Azure SQL · EF Core', y: 361 },
];

const cx = (b: Box) => b.x + b.w / 2;

function Node({ b, variant }: { b: Box; variant?: 'accent' | 'side' }) {
  return (
    <g>
      <rect
        x={b.x}
        y={b.y}
        width={b.w}
        height={b.h}
        rx={10}
        className={
          variant === 'accent' ? styles.boxAccent : variant === 'side' ? styles.boxSide : styles.box
        }
      />
      <text x={cx(b)} y={b.y + (b.sub ? b.h / 2 - 3 : b.h / 2 + 5)} className={styles.title}>
        {b.title}
      </text>
      {b.sub && (
        <text x={cx(b)} y={b.y + b.h / 2 + 15} className={styles.sub}>
          {b.sub}
        </text>
      )}
    </g>
  );
}

function Db({ x, y }: { x: number; y: number }) {
  const w = 44;
  const h = 34;
  const ry = 6;
  return (
    <g className={styles.db}>
      <path
        d={`M${x - w / 2},${y} v${h} a${w / 2},${ry} 0 0 0 ${w},0 v${-h}`}
        className={styles.dbBody}
      />
      <ellipse cx={x} cy={y} rx={w / 2} ry={ry} className={styles.dbTop} />
    </g>
  );
}

export default function ArchitectureDiagram() {
  const busY = 222;
  return (
    <figure className={styles.figure}>
      <div className={styles.scroll}>
        <svg
          viewBox="0 0 930 392"
          className={styles.svg}
          role="img"
          aria-labelledby="arch-title arch-desc"
        >
          <title id="arch-title">House Rounds platform architecture</title>
          <desc id="arch-desc">
            Three Lit web apps on Azure Static Web Apps call two backend-for-frontend APIs. These
            call four .NET domain services on Azure Container Apps (Identity, Domicile, Inspection,
            and Fieldwork), each with its own Azure SQL database. Firebase Auth handles sign-in,
            Blob Storage holds visit photos, and Azure DevOps pipelines deploy everything.
          </desc>

          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" className={styles.arrowHead} />
            </marker>
          </defs>

          {/* Row labels */}
          {rows.map((r) => (
            <g key={r.label}>
              <text x={0} y={r.y - 4} className={styles.rowLabel}>
                {r.label}
              </text>
              <text x={0} y={r.y + 13} className={styles.rowSub}>
                {r.sub}
              </text>
            </g>
          ))}

          <g transform="translate(130 0)">
            {/* Connectors */}
            <g className={styles.line}>
              <line x1={cx(clients[0])} y1={80} x2={cx(bffs[0])} y2={136} markerEnd="url(#arrow)" />
              <line
                x1={cx(clients[1])}
                y1={80}
                x2={cx(bffs[1]) - 40}
                y2={136}
                markerEnd="url(#arrow)"
              />
              <line
                x1={cx(clients[2])}
                y1={80}
                x2={cx(bffs[1]) + 40}
                y2={136}
                markerEnd="url(#arrow)"
              />

              <line x1={cx(bffs[0])} y1={190} x2={cx(bffs[0])} y2={busY} />
              <line x1={cx(bffs[1])} y1={190} x2={cx(bffs[1])} y2={busY} />
              <line x1={cx(services[0])} y1={busY} x2={cx(services[3])} y2={busY} />
              {services.map((s) => (
                <line
                  key={s.title}
                  x1={cx(s)}
                  y1={busY}
                  x2={cx(s)}
                  y2={256}
                  markerEnd="url(#arrow)"
                />
              ))}
              {services.map((s) => (
                <line key={`${s.title}-db`} x1={cx(s)} y1={314} x2={cx(s)} y2={338} />
              ))}
            </g>

            <g className={styles.dashed}>
              <line x1={590} y1={52} x2={648} y2={52} />
              <line x1={598} y1={286} x2={648} y2={286} />
            </g>

            {clients.map((b) => (
              <Node key={b.title} b={b} />
            ))}
            {bffs.map((b) => (
              <Node key={b.title} b={b} variant="accent" />
            ))}
            {services.map((b) => (
              <Node key={b.title} b={b} />
            ))}
            {services.map((s) => (
              <Db key={s.title} x={cx(s)} y={344} />
            ))}

            {/* Side column */}
            <Node
              b={{ x: 650, y: 24, w: 140, h: 56, title: 'Firebase Auth', sub: 'Entra ID · Google' }}
              variant="side"
            />
            <Node
              b={{ x: 650, y: 258, w: 140, h: 56, title: 'Blob Storage', sub: 'visit photos' }}
              variant="side"
            />
            <Node
              b={{ x: 650, y: 330, w: 140, h: 56, title: 'Azure DevOps', sub: 'dev → QA → prod' }}
              variant="side"
            />
          </g>
        </svg>
      </div>
      <figcaption className={styles.figcaption}>
        High-level architecture. Each app gets its own backend-for-frontend API, which composes the
        domain services underneath.
      </figcaption>
    </figure>
  );
}
