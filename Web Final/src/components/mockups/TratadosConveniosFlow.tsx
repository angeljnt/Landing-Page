import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Globe2, MapPinned } from "lucide-react";
import { HaloTarget, MockupShell } from "./InteractiveShared";
import worldMapUrl from "@/assets/world-map.svg";

type CountryKey = "us" | "cn";
type AnchorKey = CountryKey | "ve";
type MapPoint = { x: number; y: number };
type Box = { x: number; y: number; width: number; height: number };

const DEFAULT_POINTS: Record<AnchorKey, MapPoint> = {
  us: { x: 26.8, y: 34.2 },
  cn: { x: 69.9, y: 34.1 },
  ve: { x: 35.1, y: 53.4 },
};

const toPosStyle = (point: MapPoint) => ({
  left: `${point.x}%`,
  top: `${point.y}%`,
});

const clampPercent = (value: number) => Math.max(0, Math.min(100, value));

const countryMeta: Record<CountryKey, { name: string; flag: string; total: number; treaties: string[] }> = {
  us: {
    name: "Estados Unidos",
    flag: "🇺🇸",
    total: 198,
    treaties: [
      "Agreement between the Department of Energy of the United States of America and the Ministry of Energy and Mines of the Republic of Venezuela in the field of energy research and development",
      "Agreement between the Government of the United States of America and the Government of the Republic of Venezuela for the avoidance of double taxation with respect to shipping and air transport",
      "Agreement between the Government of the United States of America and the Government of the Republic of Venezuela on the development and facilitation of tourism",
      "Agreement between the Government of the United States of America and the Government of the Republic of Venezuela regarding cooperation in the prevention and control of money laundering arising from illicit trafficking in narcotic drugs and psychotropic substances",
      "Agreement between the Government of the United States of America and the Government of the Republic of Venezuela relating to a United States Air Force Mission to Venezuela",
      "Agreement between the Government of the United States of America and the Government of the Republic of Venezuela relating to the appointment of an army mission to Venezuela",
      "Agreement between the Government of the United States of America and the Government of the Republic of Venezuela to suppress illicit traffic in narcotic drugs and psychotropic substances by sea",
      "Agreement between the Government of the United States of America and the Government of the United States of Venezuela relating to a military mission to Venezuela.",
      "Agreement between the Governments of the United States of America and Venezuela regarding a Naval Mission of the United States of America to Venezuela",
      "Agreement between the United States of America and Venezuela concerning maritime matters",
    ],
  },
  cn: {
    name: "China",
    flag: "🇨🇳",
    total: 133,
    treaties: [
      "Acuerdo, por Canje de Notas, por medio del cual se suprime el requisito de Visas en los Pasaportes Diplomáticos y de Servicio entre los representantes de los gobiernos de la República de Venezuela y de la Republica Popular China",
      "Protocolo Adicional al Acuerdo Comercial entre el Gobierno de la Republic De Venezuela y el Gobierno de la Republica Comercial China",
      "El Plan de Implementación del Intercambio Cultural entre el Gobierno de la República Popular China y el Gobierno de la República de Venezuela de 1998 a 1999",
      "中华人民共和国政府和委内瑞拉共和国 政府一九九八至一九九九年度文化 交流执行计划",
      "Agreement between the Government of the Republic of Venezuela and the Government of the People's Republic of China for the joint development of cooperation in the hydrocarbon sector. Caracas, 13 November 1996",
      "Acuerdo para el Desarrollo Conjunto de Cooperación en el Campo de los Hidrocarburos",
      "Convenio entre los Gobiernos de la República de Venezuela y de la República Popular China sobre el Mantenimiento del Consulado General de la República de Venezuela en la Región Administrativa Especial de Hong Kong de la República Popular China",
      "Memorando de Entendimiento entre el Ministerio de Asuntos Exteriores de la República Popular China y el Ministerio de Asuntos Exteriores de la República de Venezuela",
      "中华人民共和国外交部和 委内瑞拉共和国外交部 谅解备忘录",
      "Intercambio de notas entre el Gobierno de la República Popular China y el Gobierno de la República de Venezuela sobre la ampliación del territorio del Consulado General de la República de Venezuela en la Región Administrativa Especial de Hong Kong de la República Popular China a la Región Administrativa Especial de Macao de la República Popular China",
    ],
  },
};

export function TratadosConveniosMockup() {
  const [step, setStep] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState<CountryKey | null>(null);
  const [mapMarkup, setMapMarkup] = useState("");
  const [isNarrow, setIsNarrow] = useState(false);
  const [mapPoints, setMapPoints] = useState<Record<AnchorKey, MapPoint>>(DEFAULT_POINTS);
  const mapWrapperRef = useRef<HTMLDivElement>(null);

  const reset = useCallback(() => {
    setStep(0);
    setSelectedCountry(null);
  }, []);

  const handleSelectCountry = useCallback((country: CountryKey) => {
    setSelectedCountry(country);

    setStep((prev) => {
      if (prev === 0 && country === "us") return 1;
      if (prev === 1 && country === "cn") return 2;
      return prev;
    });
  }, []);

  const sidebarData = useMemo(() => {
    if (!selectedCountry) return null;
    return countryMeta[selectedCountry];
  }, [selectedCountry]);

  const mapCameraTransform = useMemo(() => {
    if (isNarrow) {
      if (step === 0) return "translate3d(0%, 12%, 0) scale(1.5)";
      if (step === 1) return "translate3d(8%, 13%, 0) scale(1.74)";
      return "translate3d(-7%, 12%, 0) scale(1.6)";
    }

    if (step === 0) return "translate3d(0%, 11%, 0) scale(1.46)";
    if (step === 1) return "translate3d(6%, 12%, 0) scale(1.68)";
    return "translate3d(-6%, 11%, 0) scale(1.56)";
  }, [step, isNarrow]);

  useEffect(() => {
    let mounted = true;
    fetch(worldMapUrl)
      .then((r) => r.text())
      .then((raw) => {
        if (!mounted) return;
        const svgStart = raw.indexOf("<svg");
        setMapMarkup(svgStart >= 0 ? raw.slice(svgStart) : raw);
      })
      .catch(() => {
        if (!mounted) return;
        setMapMarkup("");
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    setIsNarrow(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsNarrow(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const wrapper = mapWrapperRef.current;
    if (!wrapper || !mapMarkup) return;

    const svg = wrapper.querySelector("svg");
    if (!svg) return;
    if (!svg.getAttribute("viewBox")) {
      const mapGroup = svg.querySelector("g");
      if (mapGroup) {
        const box = (mapGroup as SVGGElement).getBBox();
        const cropTop = box.height * 0.035;
        const cropBottom = box.height * 0.31;
        const viewY = box.y + cropTop;
        const viewH = box.height - cropTop - cropBottom;
        svg.setAttribute("viewBox", `${box.x} ${viewY} ${box.width} ${viewH}`);
      }
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    }

    const allLandPaths = svg.querySelectorAll<SVGPathElement>(".land");
    allLandPaths.forEach((p) => {
      p.setAttribute("fill", "hsl(var(--muted))");
      p.setAttribute("fill-opacity", "1");
      p.setAttribute("stroke", "hsl(var(--background))");
      p.setAttribute("stroke-width", "0.45");
      p.setAttribute("stroke-opacity", "1");
    });

    const us = svg.querySelector<SVGPathElement>("#US");
    const cn = svg.querySelector<SVGPathElement>("#CN");
    const ve = svg.querySelector<SVGPathElement>("#VE");

    const lightBlue = "hsl(196 85% 70%)";
    const selectedBlue = "hsl(196 95% 58%)";
    const veBlue = "hsl(199 95% 47%)";

    if (us) {
      us.setAttribute("fill", selectedCountry === "us" ? selectedBlue : lightBlue);
      us.setAttribute("stroke", "hsl(196 90% 35%)");
      us.setAttribute("stroke-width", selectedCountry === "us" ? "0.9" : "0.65");
    }

    if (cn) {
      cn.setAttribute("fill", selectedCountry === "cn" ? selectedBlue : lightBlue);
      cn.setAttribute("stroke", "hsl(196 90% 35%)");
      cn.setAttribute("stroke-width", selectedCountry === "cn" ? "0.9" : "0.65");
    }

    if (ve) {
      ve.setAttribute("fill", veBlue);
      ve.setAttribute("stroke", "hsl(199 100% 24%)");
      ve.setAttribute("stroke-width", "1.15");
    }

    const viewBox = svg.viewBox?.baseVal;
    const wrapperRect = wrapper.getBoundingClientRect();
    if (!wrapperRect.width || !wrapperRect.height) return;

    const getSubpathBoxes = (path: SVGPathElement): Box[] => {
      const d = path.getAttribute("d");
      if (!d) {
        const fallback = path.getBBox();
        return [{ x: fallback.x, y: fallback.y, width: fallback.width, height: fallback.height }];
      }

      const segments = d.match(/[Mm][^Mm]*/g);
      if (!segments || segments.length <= 1) {
        const fallback = path.getBBox();
        return [{ x: fallback.x, y: fallback.y, width: fallback.width, height: fallback.height }];
      }

      const temp = document.createElementNS("http://www.w3.org/2000/svg", "path");
      temp.setAttribute("class", "land");
      temp.setAttribute("fill", "transparent");
      temp.setAttribute("stroke", "none");
      svg.appendChild(temp);

      const boxes: Box[] = [];
      for (const segment of segments) {
        temp.setAttribute("d", segment);
        try {
          const b = temp.getBBox();
          if (b.width > 0.5 && b.height > 0.5) {
            boxes.push({ x: b.x, y: b.y, width: b.width, height: b.height });
          }
        } catch {
          // noop
        }
      }

      svg.removeChild(temp);

      if (!boxes.length) {
        const fallback = path.getBBox();
        return [{ x: fallback.x, y: fallback.y, width: fallback.width, height: fallback.height }];
      }

      return boxes;
    };

    const getPrimaryBox = (path: SVGPathElement, key: AnchorKey): Box => {
      const boxes = getSubpathBoxes(path);
      const byArea = [...boxes].sort((a, b) => b.width * b.height - a.width * a.height);

      if (key === "us") {
        const largestArea = byArea[0].width * byArea[0].height;
        const candidates = byArea.filter((b) => b.width * b.height >= largestArea * 0.4);
        candidates.sort((a, b) => (b.width - a.width) || (b.height - a.height));
        return candidates[0];
      }

      return byArea[0];
    };

    const getAnchorFromPath = (path: SVGPathElement, key: AnchorKey): MapPoint => {
      const box = getPrimaryBox(path, key);
      const bias = key === "us"
        ? { x: 0.52, y: 0.56 }
        : key === "cn"
          ? { x: 0.56, y: 0.56 }
          : { x: 0.52, y: 0.54 };

      const px = box.x + box.width * bias.x;
      const py = box.y + box.height * bias.y;

      const screenCTM = svg.getScreenCTM();
      if (!screenCTM) {
        if (!viewBox || !viewBox.width || !viewBox.height) {
          return DEFAULT_POINTS[key];
        }
        return {
          x: clampPercent(((px - viewBox.x) / viewBox.width) * 100),
          y: clampPercent(((py - viewBox.y) / viewBox.height) * 100),
        };
      }

      const pt = svg.createSVGPoint();
      pt.x = px;
      pt.y = py;
      const screen = pt.matrixTransform(screenCTM);

      return {
        x: clampPercent(((screen.x - wrapperRect.left) / wrapperRect.width) * 100),
        y: clampPercent(((screen.y - wrapperRect.top) / wrapperRect.height) * 100),
      };
    };

    setMapPoints((prev) => {
      const next: Record<AnchorKey, MapPoint> = { ...prev };
      if (us) next.us = getAnchorFromPath(us, "us");
      if (cn) next.cn = getAnchorFromPath(cn, "cn");
      if (ve) next.ve = getAnchorFromPath(ve, "ve");

      const stable =
        Math.abs(next.us.x - prev.us.x) < 0.05 &&
        Math.abs(next.us.y - prev.us.y) < 0.05 &&
        Math.abs(next.cn.x - prev.cn.x) < 0.05 &&
        Math.abs(next.cn.y - prev.cn.y) < 0.05 &&
        Math.abs(next.ve.x - prev.ve.x) < 0.05 &&
        Math.abs(next.ve.y - prev.ve.y) < 0.05;

      return stable ? prev : next;
    });

  }, [selectedCountry, mapMarkup, step, isNarrow]);

  return (
    <MockupShell
      step={step}
      totalSteps={3}
      onReset={reset}
      ctaText="Explora tratados y convenios"
      ctaMicro="Mapa interactivo + listado navegable por país"
    >
      <div className="flex-1 flex min-h-0">
        {/* Mini mapa */}
        <div className="relative w-[65%] border-r border-border bg-gradient-to-br from-background via-card to-background p-3">
          <div className="absolute inset-0 pointer-events-none opacity-70">
            <div className="absolute top-10 left-8 w-24 h-16 rounded-full bg-primary/10 blur-xl" />
            <div className="absolute top-24 right-10 w-20 h-14 rounded-full bg-primary/10 blur-xl" />
            <div className="absolute bottom-10 left-14 w-16 h-12 rounded-full bg-primary/10 blur-xl" />
          </div>

          <div className="relative h-full rounded-xl border border-border bg-card/60 overflow-hidden">
            <div className="absolute inset-x-0 top-0 px-3 py-2 border-b border-border/70 bg-background/80 flex items-center gap-2">
              <MapPinned size={12} className="text-primary" />
              <span className="text-[11px] font-semibold text-foreground">Mapa de tratados de Venezuela</span>
            </div>

            <div className="absolute inset-0 top-9 bg-gradient-to-b from-background/20 to-background/5">
              <div
                ref={mapWrapperRef}
                className="absolute inset-0 transition-transform duration-700 ease-in-out"
                style={{ transform: mapCameraTransform }}
              >
                <div
                  aria-hidden="true"
                  className="w-full h-full treaty-map-vector opacity-[0.97]"
                  dangerouslySetInnerHTML={{ __html: mapMarkup }}
                />

                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full shadow-sm flex items-center gap-1"
                  style={toPosStyle(mapPoints.ve)}
                >
                  <span className="text-[10px] leading-none">🇻🇪</span>
                  <span>VE</span>
                </span>

                <div className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={toPosStyle(mapPoints.us)}>
                  <HaloTarget
                    active={step === 0}
                    onClick={() => handleSelectCountry("us")}
                    label="Primero: EE. UU."
                    rounded="rounded-full"
                  >
                    <button
                      type="button"
                      className={`px-2.5 py-1 rounded-full text-[10px] border font-semibold transition-colors shadow-sm flex items-center gap-1 ${
                        selectedCountry === "us"
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-[12px] leading-none">{countryMeta.us.flag}</span>
                      <span>US</span>
                    </button>
                  </HaloTarget>
                </div>

                <div className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={toPosStyle(mapPoints.cn)}>
                  <HaloTarget
                    active={step === 1}
                    onClick={() => handleSelectCountry("cn")}
                    label="Luego: China"
                    rounded="rounded-full"
                  >
                    <button
                      type="button"
                      className={`px-2.5 py-1 rounded-full text-[10px] border font-semibold transition-colors shadow-sm flex items-center gap-1 ${
                        selectedCountry === "cn"
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-[12px] leading-none">{countryMeta.cn.flag}</span>
                      <span>CN</span>
                    </button>
                  </HaloTarget>
                </div>

                {step === 2 && (
                  <div className="absolute left-3 bottom-3 right-3">
                    <div className="bg-background/90 border border-border rounded-lg px-3 py-2 shadow-md flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-primary uppercase tracking-[0.08em]">Cobertura total</span>
                      <span className="text-[10px] text-muted-foreground">
                        Más de 1000 tratados entre Venezuela y más de 120 países.
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Panel lateral de tratados */}
        <aside className="w-[35%] bg-card flex flex-col min-h-0">
          <div className="px-3 py-2 border-b border-border flex items-center gap-1.5">
            <Globe2 size={12} className="text-primary" />
            <span className="text-[11px] font-semibold text-foreground">Tratados y Convenios</span>
          </div>

          {!sidebarData ? (
            <div className="flex-1 px-3 py-4 text-[11px] text-muted-foreground leading-relaxed">
              Selecciona un país en el mapa para explorar los tratados bilaterales y multilaterales de Venezuela,
              navegables por país contraparte.
            </div>
          ) : (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="px-3 py-2 border-b border-border/70">
                <p className="text-[11px] font-semibold text-foreground">
                  {sidebarData.flag} {sidebarData.name}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {sidebarData.total} tratados registrados
                </p>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto px-2 py-2 space-y-1">
                {sidebarData.treaties.map((treaty, index) => (
                  <div key={treaty} className="rounded-md border border-border/70 bg-background px-2 py-1.5">
                    <p className="text-[10px] font-medium text-foreground leading-snug">{treaty}</p>
                    <p className="text-[9px] text-muted-foreground mt-0.5">Ficha #{index + 1}</p>
                  </div>
                ))}
              </div>

              <p className="px-3 py-1.5 border-t border-border/70 text-[9px] text-muted-foreground">
                Desplázate para ver el listado completo. Fuente: base interna Venley, corte Feb 2026.
              </p>
            </div>
          )}
        </aside>
      </div>
      <style>{`
        .treaty-map-vector svg {
          width: 100%;
          height: 100%;
          display: block;
          background: linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--card)) 100%);
        }
      `}</style>
    </MockupShell>
  );
}
