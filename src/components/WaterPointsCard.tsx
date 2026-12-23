'use client';

import React from 'react';
import { Droplets, ExternalLink, MapPin } from 'lucide-react';
import { getWaterInfo, WaterZone } from '@/data/water-points';
import { useLanguage } from '@/lib/i18n';

type Copy = { it: string; en: string; es: string };

const COPY = {
  title: { it: 'Fontanelle di acqua potabile', en: 'Drinking water fountains', es: 'Fuentes de agua potable' },
  exact: { it: 'Posizioni pubblicate', en: 'Published locations', es: 'Ubicaciones publicadas' },
  area: { it: 'Punti esatti non pubblicati', en: 'Exact spots not published', es: 'Puntos exactos no publicados' },
  none: { it: 'Nessuna fontanella segnalata', en: 'No fountain reported', es: 'Ninguna fuente señalada' },
  unknown: { it: 'Da verificare', en: 'To be verified', es: 'Por verificar' },
  unknownText: {
    it: 'Non abbiamo trovato una fonte che indichi dove sono le fontanelle in questo aeroporto. Chiedi al banco informazioni prima di contarci.',
    en: 'We found no source stating where the fountains are in this airport. Ask at the information desk before relying on one.',
    es: 'No encontramos una fuente que indique dónde están las fuentes de agua en este aeropuerto. Pregunta en el mostrador de información.'
  },
  official: { it: 'Fonte ufficiale', en: 'Official source', es: 'Fuente oficial' },
  community: { it: 'Segnalazioni dei viaggiatori', en: 'Traveller reports', es: 'Avisos de viajeros' },
  press: { it: 'Fonte non ufficiale', en: 'Unofficial source', es: 'Fuente no oficial' },
  checked: { it: 'consultata il', en: 'checked on', es: 'consultada el' }
} satisfies Record<string, Copy>;

const ZONES: Record<WaterZone, Copy> = {
  airside: { it: 'Dopo i controlli', en: 'After security', es: 'Después del control' },
  landside: { it: 'Prima dei controlli', en: 'Before security', es: 'Antes del control' },
  arrivals: { it: 'Arrivi e ritiro bagagli', en: 'Arrivals and baggage claim', es: 'Llegadas y equipaje' }
};

const ZONE_ORDER: WaterZone[] = ['airside', 'landside', 'arrivals'];

export function WaterPointsCard({ iata }: { iata: string }) {
  const { lang } = useLanguage();
  const pick = (copy: Copy) => (lang === 'it' ? copy.it : lang === 'es' ? copy.es : copy.en);
  const local = (text: { it: string; en: string }) => (lang === 'it' ? text.it : text.en);

  const info = getWaterInfo(iata);
  const status = info?.status ?? 'unknown';
  const points = info?.points ?? [];

  return (
    <section id="water-points" className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 shadow-xs space-y-4 scroll-mt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white text-base tracking-tight">
          <Droplets className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <span>{pick(COPY.title)}</span>
        </h3>
        <span
          className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
            status === 'exact'
              ? 'bg-cyan-500/10 text-cyan-800 dark:text-cyan-300'
              : 'bg-amber-500/10 text-amber-800 dark:text-amber-300'
          }`}
        >
          {pick(COPY[status])}
        </span>
      </div>

      {ZONE_ORDER.map((zone) => {
        const inZone = points.filter((point) => point.zone === zone);
        if (inZone.length === 0) return null;
        return (
          <div key={zone} className="space-y-2">
            <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">{pick(ZONES[zone])}</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {inZone.map((point) => (
                <li
                  key={point.en}
                  className="flex items-start gap-2 p-2.5 rounded-lg bg-[#E8F1F2]/60 dark:bg-zinc-800/60 text-sm text-zinc-800 dark:text-zinc-200 leading-snug"
                >
                  <MapPin className="w-3.5 h-3.5 mt-0.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>{local(point)}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      {(info?.note || status === 'unknown') && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {info?.note ? local(info.note) : pick(COPY.unknownText)}
        </p>
      )}

      {info?.source && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          <a
            href={info.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#05668D] dark:text-[#5EAAA8] hover:underline"
          >
            <span>{pick(COPY[info.source.type])}: {info.source.name}</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <span>, {pick(COPY.checked)} {info.checkedOn.split('-').reverse().join('/')}</span>
        </p>
      )}
    </section>
  );
}
