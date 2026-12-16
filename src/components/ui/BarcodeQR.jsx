import React from 'react';
import { ShieldCheck } from 'lucide-react';

/**
 * Procedural SVG Barcode generator
 * Generates an authentic Code-128 styled barcode representation from any text.
 */
export const BarcodeSvg = ({ value = 'SP-2024-001', height = 36, className = '' }) => {
  // Generate deterministic bar widths based on char codes
  const bars = [];
  let seed = 0;
  for (let i = 0; i < value.length; i++) {
    seed += value.charCodeAt(i);
  }

  // Create pattern of ~45 bars
  for (let i = 0; i < 48; i++) {
    const width = ((seed * (i + 13)) % 3) + 1;
    const isGap = i % 2 === 1;
    if (!isGap) {
      bars.push(width);
    } else {
      bars.push(1); // small gap
    }
  }

  let currentX = 2;
  const totalWidth = 180;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${height}`}
      className={`w-full max-w-[200px] h-auto ${className}`}
      aria-label={`Barcode: ${value}`}
    >
      <rect width="100%" height="100%" fill="white" />
      {bars.map((w, idx) => {
        const isBar = idx % 2 === 0;
        const x = currentX;
        currentX += w + 1;
        if (currentX > totalWidth - 4) return null;
        if (!isBar) return null;
        return <rect key={idx} x={x} y="2" width={w} height={height - 4} fill="#202938" />;
      })}
    </svg>
  );
};

/**
 * Procedural SVG QR Code generator
 * Generates a crisp, authentic 21x21 QR Matrix with official finder corners.
 */
export const QrCodeSvg = ({ value = 'SP-2024-001', size = 80, className = '' }) => {
  const gridSize = 21;
  const matrix = Array.from({ length: gridSize }, () => Array(gridSize).fill(false));

  // 1. Draw 3 standard Finder Patterns (7x7) at corners
  const drawFinder = (startX, startY) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (
          r === 0 || r === 6 || c === 0 || c === 6 || // Outer ring
          (r >= 2 && r <= 4 && c >= 2 && c <= 4) // Center 3x3 square
        ) {
          matrix[startY + r][startX + c] = true;
        }
      }
    }
  };

  drawFinder(0, 0); // Top Left
  drawFinder(gridSize - 7, 0); // Top Right
  drawFinder(0, gridSize - 7); // Bottom Left

  // 2. Draw Timing Patterns
  for (let i = 8; i < gridSize - 8; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // 3. Populate pseudo-deterministic data modules based on value
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      // Don't overwrite finders
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= gridSize - 8;
      const inBottomLeft = r >= gridSize - 8 && c < 8;

      if (!inTopLeft && !inTopRight && !inBottomLeft) {
        const bit = ((hash ^ (r * 31 + c * 17)) & 1) === 1;
        matrix[r][c] = bit;
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${gridSize} ${gridSize}`}
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      shapeRendering="crispEdges"
      aria-label={`QR Code: ${value}`}
    >
      <rect width={gridSize} height={gridSize} fill="#ffffff" />
      {matrix.map((row, r) =>
        row.map((cell, c) => (cell ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#202938" /> : null))
      )}
    </svg>
  );
};

/**
 * Official BMN Asset Tag Sticker (Label Fisik Aset BMN Kementerian Pekerjaan Umum)
 * Renders an authentic physical sticker preview as affixed to Ministry hardware.
 */
export const BmnAssetTag = ({
  specialId = 'SP-2024-001',
  subdit = 'Subdit Infrastruktur & Jaringan',
  namaPengguna = 'Budi Santoso, S.Kom.',
  jenis = 'Laptop ThinkPad T14 Gen 4',
  cpu = 'Intel Core i7-13700',
  ram = '32 GB DDR5',
  storage = '1 TB NVMe SSD',
  status = 'ACTIVE',
  className = '',
}) => {
  const isRevoked = status === 'REVOKED';

  return (
    <div
      className={`bg-white rounded-lg border-2 border-slate-300 shadow-sm p-4 relative overflow-hidden text-[#202938] ${className}`}
      style={{
        backgroundImage: 'radial-gradient(#E2E8F0 0.75px, transparent 0.75px)',
        backgroundSize: '12px 12px',
      }}
    >
      {/* Security Guilloche Strip at Top */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#374774] via-[#EAB630] to-[#374774]" />

      {/* Header Sticker: Logo & Institution */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-2.5 mt-1">
        <div className="flex items-center gap-2">
          <img
            src="/pu.jpg"
            alt="Logo PU"
            className="h-7 w-auto object-contain shrink-0"
          />
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#64748B] block leading-none">
              Kementerian Pekerjaan Umum
            </span>
            <span className="text-[11px] font-bold text-[#202938] tracking-tight block leading-tight">
              Tanda Bukti Inventarisasi BMN
            </span>
          </div>
        </div>
        <div className="text-right">
          <span
            className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
              isRevoked
                ? 'bg-rose-50 text-[#DC4545] border-rose-300'
                : 'bg-emerald-50 text-[#26966D] border-emerald-300'
            }`}
          >
            {isRevoked ? 'REVOKED' : 'TERVERIFIKASI'}
          </span>
        </div>
      </div>

      {/* Body: QR, Special ID, and Barcode */}
      <div className="flex items-start gap-3.5 mb-3">
        <div className="p-1.5 bg-white border border-slate-200 rounded shrink-0 shadow-2xs">
          <QrCodeSvg value={specialId} size={70} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[9px] font-semibold text-[#64748B] uppercase tracking-wider block">
            Special ID Inventaris
          </span>
          <span className="text-lg font-bold text-[#374774] tracking-wider block truncate">
            {specialId}
          </span>
          <div className="mt-1">
            <BarcodeSvg value={specialId} height={24} />
          </div>
        </div>
      </div>

      {/* Hardware & User Meta Details */}
      <div className="bg-[#F8FAFC] border border-slate-200/80 rounded p-2.5 text-[11px] space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[#64748B]">Pemegang Aset:</span>
          <span className="font-semibold text-[#202938] truncate max-w-[190px]">{namaPengguna || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#64748B]">Unit / Subdit:</span>
          <span className="font-medium text-[#202938] truncate max-w-[190px]">{subdit || '-'}</span>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
          <span className="text-[#64748B]">Perangkat:</span>
          <span className="font-semibold text-[#374774] truncate max-w-[190px]">{jenis || '-'}</span>
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#64748B]">
          <span>{cpu || '-'}</span>
          <span>{ram} • {storage}</span>
        </div>
      </div>

      {/* Security Hologram Watermark Footer */}
      <div className="mt-2.5 pt-2 border-t border-dashed border-slate-200 flex items-center justify-between text-[9px] text-[#94A3B8]">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-[#26966D]" />
          <span>PUSDATIN KEMEN PU • VERIFIED</span>
        </span>
        <span className="font-semibold text-[9px] tracking-wider text-slate-400">SEC-ID: {specialId.replace(/[^a-zA-Z0-9]/g, '')}88</span>
      </div>
    </div>
  );
};
