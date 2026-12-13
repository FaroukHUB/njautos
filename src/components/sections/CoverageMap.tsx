import Link from "next/link";
import { BASE } from "@/config/company";
import { DEPARTMENT_SHAPES, MAP_VIEWBOX, project } from "@/content/zone-map";
import { CITY_COORDS, MAP_LABELS } from "@/content/sectors/coords";
import type { Sector } from "@/content/sectors/types";
import { sectorPath } from "@/lib/publication";

const IDF = new Set(["75", "77", "78", "91", "92", "93", "94", "95"]);
const NORMANDIE = new Set(["14", "27", "50", "61", "76"]);
/** Départements trop petits pour afficher leur numéro. */
const NO_LABEL = new Set(["75", "92", "93", "94"]);
/** Côté du nom pour certaines villes. */
const LABEL_SIDE: Record<string, "l" | "r" | "t" | "b"> = { "les-mureaux": "l", paris: "r", "le-havre": "t", evreux: "l", beauvais: "t" };

/**
 * Carte des zones couvertes : Île-de-France, Normandie et départements à moins
 * d'environ 200 km des Mureaux. Départements cliquables (liste des villes ou page
 * du département), villes desservies et cercle indicatif de 200 km.
 */
export function CoverageMap({
  cities,
  depHref = (code) => `#dep-${code}`,
  className = "",
}: {
  cities: Sector[];
  depHref?: (code: string) => string;
  className?: string;
}) {
  const [bx, by] = project(BASE.lon, BASE.lat);
  const [, ny] = project(BASE.lon, BASE.lat + 200 / 111.2);
  const radius = by - ny;
  return (
    <svg
      viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
      className={`zone-map ${className}`}
      role="img"
      aria-label="Carte des zones d'intervention de NJ Autos : Île-de-France, Normandie et départements à moins de 200 km des Mureaux"
    >
      <defs>
        <radialGradient id="zm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d10f12" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#d10f12" stopOpacity="0" />
        </radialGradient>
      </defs>

      {DEPARTMENT_SHAPES.map((dep) => {
        const fill = IDF.has(dep.code) ? "#2a2a2e" : NORMANDIE.has(dep.code) ? "#1f1f23" : "#18181b";
        return (
          <a key={dep.code} href={depHref(dep.code)} aria-label={`${dep.name} : voir la zone`} className="zone-dep">
            <path d={dep.d} fill={fill} stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5" strokeLinejoin="round" />
            {!NO_LABEL.has(dep.code) ? (
              <text
                x={dep.label[0]}
                y={dep.label[1] + 8}
                textAnchor="middle"
                className="zone-dep__code"
                fill="#fff"
                fillOpacity="0.16"
                fontSize="30"
                fontWeight="800"
              >
                {dep.code}
              </text>
            ) : null}
          </a>
        );
      })}

      {/* Rayon indicatif de 200 km autour des Mureaux */}
      <circle cx={bx} cy={by} r={radius} fill="none" stroke="#ffcf1a" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="8 10" />
      <text x={bx} y={by - radius - 10} textAnchor="middle" fill="#ffcf1a" fillOpacity="0.85" fontSize="18" fontWeight="700">
        200 km
      </text>

      {cities.map((c, i) => {
        const pos = CITY_COORDS[c.slug];
        if (!pos) return null;
        const [x, y] = project(pos[0], pos[1]);
        const labelled = MAP_LABELS.has(c.slug);
        const isBase = c.slug === "les-mureaux";
        return (
          <Link key={c.slug} href={sectorPath(c)} aria-label={`Enlèvement d'épave ${c.locative}`} className="zone-city">
            <title>{`Enlèvement d'épave ${c.locative}`}</title>
            {labelled ? <circle cx={x} cy={y} r="22" fill="url(#zm-glow)" /> : null}
            <circle className="ping-svg" style={{ animationDelay: `${(i % 8) * 0.3}s` }} cx={x} cy={y} r="6" fill="#ff3b30" fillOpacity="0.45" />
            <circle
              cx={x}
              cy={y}
              r={isBase ? 7 : labelled ? 5 : 3.5}
              fill={isBase ? "#ffcf1a" : "#ff3b30"}
              stroke="#0c0c0d"
              strokeWidth="1.5"
            />
            {!labelled ? (
              <text x={x + 8} y={y + 5} fill="#fff" fontSize="15" fontWeight="600" className="zone-city__label zone-city__label--hover">
                {c.name}
              </text>
            ) : null}
          </Link>
        );
      })}

      <g aria-hidden="true" pointerEvents="none">
        {cities.map((c) => {
          const pos = CITY_COORDS[c.slug];
          if (!pos || !MAP_LABELS.has(c.slug)) return null;
          const [x, y] = project(pos[0], pos[1]);
          const side = LABEL_SIDE[c.slug] ?? "r";
          const lx = side === "l" ? x - 10 : side === "r" ? x + 10 : x;
          const ly = side === "b" ? y + 22 : side === "t" ? y - 11 : y + 5;
          const anchor = side === "l" ? "end" : side === "r" ? "start" : "middle";
          return (
            <text key={c.slug} x={lx} y={ly} textAnchor={anchor} fill={c.slug === "les-mureaux" ? "#ffcf1a" : "#fff"} fontSize="16" fontWeight="700" className="zone-city__label">
              {c.name}
            </text>
          );
        })}
      </g>
    </svg>
  );
}
