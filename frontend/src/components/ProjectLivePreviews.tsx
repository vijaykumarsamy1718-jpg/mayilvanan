import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import type { ProjectSample } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectLivePreviewProps {
  project: ProjectSample;
  isCompactViewport: boolean;
  onBuildSimilar: () => void;
}

/* -------------------------------------------------------------------------- */
/* 1. Aethelred Audio — Interactive E-Commerce Storefront Output              */
/* -------------------------------------------------------------------------- */
const AethelredAudioOutput: React.FC<{
  project: ProjectSample;
  isCompactViewport: boolean;
  onBuildSimilar: () => void;
}> = ({ project, isCompactViewport, onBuildSimilar }) => {
  const finishes = [
    {
      name: 'Obsidian Titanium',
      sku: 'AE-R1-OBS',
      price: 1890,
      swatch: 'bg-[#1E293B] border-[#60A5FA]',
      accent: 'from-[#1E293B] via-[#0F172A] to-[#060811]',
      ringColor: 'border-[#60A5FA]/50',
    },
    {
      name: 'Brushed Bronze',
      sku: 'AE-R1-BRZ',
      price: 1990,
      swatch: 'bg-[#78350F] border-[#FB923C]',
      accent: 'from-[#451A03] via-[#1C120B] to-[#090807]',
      ringColor: 'border-[#FB923C]/50',
    },
    {
      name: 'Arctic Silver',
      sku: 'AE-R1-ARC',
      price: 1940,
      swatch: 'bg-[#CBD5E1] border-white',
      accent: 'from-[#334155] via-[#1E293B] to-[#0B0F1A]',
      ringColor: 'border-white/45',
    },
  ];

  const [finishIdx, setFinishIdx] = useState(0);
  const [cartQty, setCartQty] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [specTab, setSpecTab] = useState<'Acoustic' | 'Materials'>('Acoustic');

  const activeFinish = finishes[finishIdx];

  return (
    <div className="min-h-full bg-[#070911] text-[#F4F6FB] font-sans">
      {/* Storefront Top Bar */}
      <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 bg-[#090C16]">
        <div className="flex items-center gap-6">
          <span className="font-display text-base font-bold tracking-wider uppercase text-white">
            Aethelred
          </span>
          {!isCompactViewport && (
            <nav className="flex items-center gap-5 text-xs text-[#94A3B8]">
              <span className="text-white">Reference R1</span>
              <span>Amplification</span>
              <span>Acoustics</span>
            </nav>
          )}
        </div>
        <button
          type="button"
          onClick={() => setBagOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 text-xs font-medium text-white transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
          <span>Bag</span>
          <span className="font-mono tabular-nums text-[#60A5FA]">
            ({cartQty})
          </span>
        </button>
      </div>

      {/* Storefront Main Product Stage */}
      <div
        className={`p-6 sm:p-8 grid gap-8 ${
          isCompactViewport ? 'grid-cols-1' : 'grid-cols-12 items-center'
        }`}
      >
        {/* Left Visual Product Showcase */}
        <div className={isCompactViewport ? '' : 'col-span-6'}>
          <div className="relative rounded-2xl border border-white/10 aspect-[4/3] overflow-hidden bg-[#060811]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={activeFinish.name}
              containerClassName="w-full h-full"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              loading="eager"
            />
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${activeFinish.accent} opacity-45 mix-blend-color transition-colors duration-300`}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
              <div>
                <p className="text-[11px] font-mono text-[#CBD5E1] uppercase tracking-widest">
                  {activeFinish.sku}
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {activeFinish.name} Edition
                </p>
              </div>
              <span className="text-xs font-mono text-[#60A5FA] tabular-nums">
                ${activeFinish.price.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Right Merchandising & Checkout Controls */}
        <div className={isCompactViewport ? '' : 'col-span-6 space-y-5'}>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#60A5FA]">
            Flagship Planar Magnetic · Open-Back
          </p>
          <h4 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1.5">
            Reference R1 Studio Headphones
          </h4>
          <p className="font-mono text-2xl font-semibold text-[#F8FAFC] tabular-nums mt-2">
            ${activeFinish.price.toLocaleString()}
          </p>
          <p className="text-sm text-[#B4BDD3] leading-relaxed mt-3">
            CNC-machined acoustic chambers paired with ultra-thin diaphragm transducers for phase-accurate mastering and immersive listening.
          </p>

          {/* Interactive Finish Switcher */}
          <div className="pt-4">
            <p className="text-xs text-[#94A3B8] mb-2.5">
              Select Chassis Finish: <span className="text-white font-medium">{activeFinish.name}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {finishes.map((f, idx) => (
                <button
                  key={f.sku}
                  type="button"
                  onClick={() => setFinishIdx(idx)}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
                    idx === finishIdx
                      ? 'border-[#60A5FA] bg-[#3B82F6]/15 text-white'
                      : 'border-white/12 bg-white/[0.03] text-[#CBD5E1] hover:border-white/30'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full border ${f.swatch}`} aria-hidden="true" />
                  <span>{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Spec Switcher */}
          <div className="pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-4 text-xs mb-3">
              {(['Acoustic', 'Materials'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSpecTab(tab)}
                  className={`pb-1 border-b-2 font-medium transition-colors cursor-pointer ${
                    specTab === tab
                      ? 'border-[#60A5FA] text-white'
                      : 'border-transparent text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {tab} Specifications
                </button>
              ))}
            </div>
            {specTab === 'Acoustic' ? (
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="block text-[#94A3B8]">Driver</span>
                  <span className="font-mono text-white tabular-nums">104mm Planar</span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Impedance</span>
                  <span className="font-mono text-white tabular-nums">38 Ohms</span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Response</span>
                  <span className="font-mono text-white tabular-nums">6Hz – 52kHz</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="block text-[#94A3B8]">Frame</span>
                  <span className="font-mono text-white">Grade-5 Titanium</span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Cushion</span>
                  <span className="font-mono text-white">Perforated Lambskin</span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Cable</span>
                  <span className="font-mono text-white">OCC Copper 4.4mm</span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Bag Action */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCartQty((q) => q + 1);
                setBagOpen(true);
              }}
              className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Add to Bag — ${(activeFinish.price * cartQty).toLocaleString()}
            </button>
            <button
              type="button"
              onClick={onBuildSimilar}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 hover:border-white/35 text-xs font-medium text-[#E2E8F0] cursor-pointer"
            >
              <span>Request Storefront Like This</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {bagOpen && (
            <div className="mt-4 p-4 rounded-xl bg-[#0D1324] border border-[#60A5FA]/35 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-white">
                  Cart Preview · {activeFinish.name}
                </p>
                <p className="text-xs text-[#94A3B8] font-mono tabular-nums">
                  Total: ${(activeFinish.price * cartQty).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setCartQty((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-xs tabular-nums w-5 text-center">
                  {cartQty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setCartQty((q) => q + 1)}
                  className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Aether Analytics — Interactive Web App Dashboard Output                 */
/* -------------------------------------------------------------------------- */
const AetherAnalyticsOutput: React.FC<{
  isCompactViewport: boolean;
}> = ({ isCompactViewport }) => {
  const [period, setPeriod] = useState<'7D' | '30D' | '90D'>('30D');
  const [query, setQuery] = useState('');

  const metricsByPeriod = {
    '7D': {
      arr: '$184,200',
      delta: '+6.2%',
      retention: '112.4%',
      orgs: '418',
      bars: [42, 58, 51, 69, 64, 78, 86],
    },
    '30D': {
      arr: '$742,800',
      delta: '+14.8%',
      retention: '118.2%',
      orgs: '1,284',
      bars: [36, 48, 54, 62, 71, 68, 92],
    },
    '90D': {
      arr: '$2,190,500',
      delta: '+31.4%',
      retention: '124.0%',
      orgs: '2,940',
      bars: [28, 40, 49, 60, 74, 83, 96],
    },
  };

  const accounts = [
    { name: 'Northstar Logistics', tier: 'Enterprise', mrr: '$14,800', nrr: '128%' },
    { name: 'Kestrel Robotics', tier: 'Growth', mrr: '$6,400', nrr: '116%' },
    { name: 'Vanguard BioLabs', tier: 'Enterprise', mrr: '$22,100', nrr: '134%' },
    { name: 'Solari Retail Group', tier: 'Scale', mrr: '$9,250', nrr: '111%' },
  ];

  const filteredAccounts = accounts.filter(
    (a) =>
      a.name.toLowerCase().includes(query.toLowerCase()) ||
      a.tier.toLowerCase().includes(query.toLowerCase())
  );

  const activeData = metricsByPeriod[period];

  return (
    <div className="min-h-full bg-[#060912] text-[#F4F6FB] p-5 sm:p-7 space-y-6">
      {/* App Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#38BDF8]">
            Aether Executive Workspace
          </p>
          <h4 className="font-display text-xl font-bold text-white">
            Revenue &amp; Cohort Intelligence
          </h4>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1221] border border-white/10">
          {(['7D', '30D', '90D'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                period === p
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div
        className={`grid gap-4 ${
          isCompactViewport ? 'grid-cols-1' : 'grid-cols-3'
        }`}
      >
        <div className="p-4 rounded-xl bg-[#0B1020] border border-white/10">
          <span className="text-xs text-[#94A3B8]">Recognized Revenue</span>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {activeData.arr}
            </span>
            <span className="font-mono text-xs text-[#38BDF8] tabular-nums">
              {activeData.delta}
            </span>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0B1020] border border-white/10">
          <span className="text-xs text-[#94A3B8]">Net Dollar Retention</span>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {activeData.retention}
            </span>
            <span className="text-xs text-[#CBD5E1]">Cohort Avg</span>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0B1020] border border-white/10">
          <span className="text-xs text-[#94A3B8]">Active Workspaces</span>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {activeData.orgs}
            </span>
            <span className="text-xs text-[#FB923C]">Live Synced</span>
          </div>
        </div>
      </div>

      {/* Chart + Cohort Table */}
      <div
        className={`grid gap-5 ${
          isCompactViewport ? 'grid-cols-1' : 'grid-cols-12'
        }`}
      >
        <div
          className={`${
            isCompactViewport ? '' : 'col-span-5'
          } p-5 rounded-xl bg-[#0B1020] border border-white/10 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-white">
              Velocity Trend ({period})
            </span>
            <SlidersHorizontal className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
          </div>
          <div className="h-36 flex items-end gap-2.5 pt-4">
            {activeData.bars.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-[#2563EB] to-[#38BDF8] transition-all duration-300"
                  style={{ height: `${val}%` }}
                />
                <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">
                  P{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`${
            isCompactViewport ? '' : 'col-span-7'
          } p-5 rounded-xl bg-[#0B1020] border border-white/10`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="text-sm font-semibold text-white">
              Top Expansion Accounts
            </span>
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter accounts..."
                aria-label="Filter accounts"
                className="pl-8 pr-3 py-1.5 rounded-lg bg-[#060912] border border-white/12 text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8]"
              />
            </div>
          </div>

          <div className="divide-y divide-white/[0.07] text-xs">
            {filteredAccounts.map((acc) => (
              <div
                key={acc.name}
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div>
                  <span className="font-medium text-[#F1F5F9] block">
                    {acc.name}
                  </span>
                  <span className="text-[#94A3B8]">{acc.tier}</span>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <span className="text-white block">{acc.mrr}</span>
                  <span className="text-[#38BDF8]">NRR {acc.nrr}</span>
                </div>
              </div>
            ))}
            {filteredAccounts.length === 0 && (
              <p className="py-4 text-center text-[#94A3B8]">
                No matching accounts found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Aeterna Architects — Corporate Business Monograph Output                */
/* -------------------------------------------------------------------------- */
const AeternaArchitectsOutput: React.FC<{
  project: ProjectSample;
  isCompactViewport: boolean;
}> = ({ project, isCompactViewport }) => {
  const monographs = [
    {
      title: 'Kansai Civic Pavilion',
      sector: 'Cultural',
      location: 'Osaka, Japan',
      area: '14,200 m²',
      year: '2026',
      note: 'Cantilevered timber-and-basalt civic hall engineered for natural acoustic diffusion and passive daylighting.',
    },
    {
      title: 'Meridian Harbour Tower',
      sector: 'Commercial',
      location: 'Zurich, Switzerland',
      area: '38,600 m²',
      year: '2026',
      note: 'Low-carbon diagrid waterfront headquarters integrating triple-glazed solar fins and public podium gardens.',
    },
    {
      title: 'Vespera Cliff Residence',
      sector: 'Residential',
      location: 'Mallorca, Spain',
      area: '1,480 m²',
      year: '2025',
      note: 'Monolithic limestone sanctuary carved into coastal rock with frameless ocean-horizon sightlines.',
    },
  ];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [dossierSent, setDossierSent] = useState(false);

  const active = monographs[selectedIdx];

  return (
    <div className="min-h-full bg-[#09090D] text-[#F4F6FB] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <span className="font-display text-lg font-semibold tracking-[0.14em] uppercase text-white">
          Aeterna Architects
        </span>
        <span className="text-xs text-[#A1A1AA]">
          Zurich · Osaka · Madrid
        </span>
      </div>

      <div
        className={`grid gap-6 ${
          isCompactViewport ? 'grid-cols-1' : 'grid-cols-12 items-stretch'
        }`}
      >
        <div className={`${isCompactViewport ? '' : 'col-span-5'} space-y-2.5`}>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C084FC] mb-3">
            Selected Monographs
          </p>
          {monographs.map((m, idx) => (
            <button
              key={m.title}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setDossierSent(false);
              }}
              className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                idx === selectedIdx
                  ? 'bg-white/[0.07] border-[#C084FC]/60'
                  : 'bg-white/[0.02] border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-1">
                <span>{m.sector}</span>
                <span className="font-mono tabular-nums">{m.year}</span>
              </div>
              <p className="font-display text-base font-semibold text-white">
                {m.title}
              </p>
            </button>
          ))}
        </div>

        <div
          className={`${
            isCompactViewport ? '' : 'col-span-7'
          } rounded-2xl overflow-hidden bg-gradient-to-br from-[#141322] via-[#0E0F19] to-[#08090E] border border-white/10 flex flex-col justify-between`}
        >
          <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b border-white/[0.08]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={active.title}
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F19] via-[#0E0F19]/30 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#94A3B8] mb-3">
                <span className="text-[#C084FC] font-medium">{active.sector}</span>
                <span aria-hidden="true">·</span>
                <span>{active.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{active.area}</span>
              </div>
              <h4 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-3">
                {active.title}
              </h4>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {active.note}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#94A3B8]">
                Commercial &amp; Cultural Commissions
              </span>
              <button
                type="button"
                onClick={() => setDossierSent(true)}
                className="px-4 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {dossierSent ? 'Dossier Requested ✓' : 'Request Practice Dossier'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Volta Automotive — Interactive Launch Landing Page Output               */
/* -------------------------------------------------------------------------- */
const VoltaAutomotiveOutput: React.FC<{
  project: ProjectSample;
  isCompactViewport: boolean;
}> = ({ project, isCompactViewport }) => {
  const trims = [
    {
      name: 'Standard RWD',
      range: '540 km',
      accel: '4.1 s',
      power: '380 hp',
      price: '$58,900',
    },
    {
      name: 'Dual-Motor AWD',
      range: '610 km',
      accel: '3.1 s',
      power: '610 hp',
      price: '$71,500',
    },
    {
      name: 'Apex Track',
      range: '575 km',
      accel: '2.4 s',
      power: '840 hp',
      price: '$89,900',
    },
  ];

  const paints = [
    { name: 'Basalt Black', dot: 'bg-[#18181B]', glow: 'from-[#27272A]' },
    { name: 'Glacier Cyan', dot: 'bg-[#38BDF8]', glow: 'from-[#0369A1]' },
    { name: 'Solar Amber', dot: 'bg-[#FB923C]', glow: 'from-[#9A3412]' },
  ];

  const [trimIdx, setTrimIdx] = useState(1);
  const [paintIdx, setPaintIdx] = useState(1);
  const [reserved, setReserved] = useState(false);

  const trim = trims[trimIdx];
  const paint = paints[paintIdx];

  return (
    <div className="min-h-full bg-[#060810] text-[#F4F6FB] p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-display text-lg font-bold tracking-[0.2em] uppercase text-white">
          Volta GT
        </span>
        <span className="text-xs font-mono text-[#38BDF8]">
          2026 Pre-Launch Configurator
        </span>
      </div>

      <div
        className={`relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br ${paint.glow} via-[#0A0E1C] to-[#06070F] p-6 sm:p-8`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-28">
          <ResilientImage
            src={project.image}
            alt=""
            fallbackTitle=""
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#060810] via-[#060810]/75 to-[#060810]/60"
            aria-hidden="true"
          />
        </div>
        <div
          className={`relative z-10 grid gap-6 ${
            isCompactViewport ? 'grid-cols-1' : 'grid-cols-12 items-center'
          }`}
        >
          <div className={isCompactViewport ? '' : 'col-span-7'}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FB923C] mb-2">
              Electric Performance Grand Tourer
            </p>
            <h4 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
              Volta GT · {trim.name}
            </h4>
            <p className="text-sm text-[#CBD5E1] max-w-lg mb-6">
              800V solid-state architecture with torque-vectoring dual motors and active aero chassis calibrated for effortless range.
            </p>

            {/* Paint Selector */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-xs text-[#94A3B8]">Exterior:</span>
              {paints.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setPaintIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg border text-xs flex items-center gap-2 cursor-pointer transition-colors ${
                    idx === paintIdx
                      ? 'border-white bg-white/10 text-white'
                      : 'border-white/15 text-[#CBD5E1] hover:border-white/35'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${p.dot}`} aria-hidden="true" />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>

            {/* Trim Selector */}
            <div className="flex flex-wrap gap-2">
              {trims.map((t, idx) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => {
                    setTrimIdx(idx);
                    setReserved(false);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    idx === trimIdx
                      ? 'bg-[#38BDF8] text-[#050811] border-[#38BDF8] font-semibold'
                      : 'bg-black/30 text-[#CBD5E1] border-white/15 hover:border-white/35'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`${
              isCompactViewport ? '' : 'col-span-5'
            } p-5 rounded-xl bg-[#070A14]/90 border border-white/12 space-y-4`}
          >
            <div className="grid grid-cols-3 gap-3 text-center pb-4 border-b border-white/10">
              <div>
                <span className="block font-mono text-lg font-bold text-white tabular-nums">
                  {trim.range}
                </span>
                <span className="text-[11px] text-[#94A3B8]">WLTP Range</span>
              </div>
              <div>
                <span className="block font-mono text-lg font-bold text-[#38BDF8] tabular-nums">
                  {trim.accel}
                </span>
                <span className="text-[11px] text-[#94A3B8]">0–100 km/h</span>
              </div>
              <div>
                <span className="block font-mono text-lg font-bold text-[#FB923C] tabular-nums">
                  {trim.power}
                </span>
                <span className="text-[11px] text-[#94A3B8]">Peak Output</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-[#94A3B8]">Estimated Base</span>
              <span className="font-mono text-xl font-bold text-white tabular-nums">
                {trim.price}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setReserved(true)}
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#F97316] to-[#2563EB] text-xs font-semibold text-white cursor-pointer flex items-center justify-center gap-2"
            >
              {reserved ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Build Slot Reserved ({trim.name})</span>
                </>
              ) : (
                <span>Reserve Build Slot</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LiveProjectShowcase: React.FC<{
  project: ProjectSample;
  isCompactViewport: boolean;
  onBuildSimilar: () => void;
}> = ({ project, isCompactViewport, onBuildSimilar }) => (
  <div className="min-h-full bg-[#060912] text-[#F4F6FB] p-6 sm:p-8 space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
      <div className="flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-[#34D399]" aria-hidden="true" />
        <span className="font-display text-lg font-bold text-white">
          {project.title}
        </span>
        <span className="text-xs font-mono text-[#6EE7B7]">
          {project.sampleLabel}
        </span>
      </div>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-xs font-semibold transition-colors"
        >
          <span>Visit Live Website</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
    </div>

    <div
      className={`grid gap-6 ${
        isCompactViewport ? 'grid-cols-1' : 'grid-cols-12 items-center'
      }`}
    >
      <div className={isCompactViewport ? '' : 'col-span-7'}>
        <div className="relative rounded-2xl overflow-hidden border border-white/12 aspect-[4/3] bg-[#080B14]">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>

      <div className={`${isCompactViewport ? '' : 'col-span-5'} space-y-4`}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
          {project.category} · {project.year}
        </p>
        <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {project.title}
        </h4>
        <p className="text-sm text-[#CBD5E1] leading-relaxed">
          {project.summary}
        </p>

        <ul className="space-y-2 pt-3 border-t border-white/10">
          {project.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs sm:text-sm text-[#E2E8F0]"
            >
              <Check
                className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-3 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-xs font-semibold transition-colors"
            >
              <span>Open {project.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onBuildSimilar}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/15 hover:border-white/35 text-xs font-medium text-[#E2E8F0] cursor-pointer"
          >
            <span>Build Something Similar</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </div>
);

export const ProjectLivePreview: React.FC<ProjectLivePreviewProps> = ({
  project,
  isCompactViewport,
  onBuildSimilar,
}) => {
  if (project.isLive) {
    return (
      <LiveProjectShowcase
        project={project}
        isCompactViewport={isCompactViewport}
        onBuildSimilar={onBuildSimilar}
      />
    );
  }

  switch (project.id) {
    case 'aethelred-audio':
      return (
        <AethelredAudioOutput
          project={project}
          isCompactViewport={isCompactViewport}
          onBuildSimilar={onBuildSimilar}
        />
      );
    case 'aether-analytics':
      return <AetherAnalyticsOutput isCompactViewport={isCompactViewport} />;
    case 'aeterna-architects':
      return (
        <AeternaArchitectsOutput
          project={project}
          isCompactViewport={isCompactViewport}
        />
      );
    case 'volta-automotive':
      return (
        <VoltaAutomotiveOutput
          project={project}
          isCompactViewport={isCompactViewport}
        />
      );
    default:
      return (
        <AethelredAudioOutput
          project={project}
          isCompactViewport={isCompactViewport}
          onBuildSimilar={onBuildSimilar}
        />
      );
  }
};
