// Asset: digital_train_arrival_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Dual-post transit platform LED arrival board with recessed display, weather canopy, side clock, PA horn & rear service bay.

export const meta = {
  id: 'digital_train_arrival_board',
  name: 'Digital Train Arrival Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_landmark', 'customizable_colorway'],
  sceneTags: ['transit', 'train', 'metro', 'station', 'signage', 'digital', 'display', 'board', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Commuter viewing zone directly in front of the arrival display',
    top_stack: 'Top centerline mount above header or weather canopy for extra telemetry or signage',
    slot_1: 'Right stanchion mid-height accessory mount near the intercom unit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_slate',
      options: ['metro_slate', 'shinkansen_silver', 'heritage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.5,
      max: 2.6,
      step: 0.1
    },
    hasSideClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWeatherCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Slate Arrival Board',
      values: { colorway: 'metro_slate', accentColor: '', boardWidth: 2.0, hasSideClock: true, hasWeatherCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Monitor',
      values: { colorway: 'shinkansen_silver', accentColor: '', boardWidth: 1.5, hasSideClock: false, hasWeatherCanopy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terminal Departure Board',
      values: { colorway: 'heritage_brass', accentColor: '', boardWidth: 2.6, hasSideClock: true, hasWeatherCanopy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Express Commuter Board',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', boardWidth: 2.1, hasSideClock: true, hasWeatherCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Shinkansen Board',
      values: { colorway: 'shinkansen_silver', accentColor: '#FF9E2C', boardWidth: 1.8, hasSideClock: true, hasWeatherCanopy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'platform_ticket_kiosk',
    'station_waiting_bench',
    'overhead_platform_sign',
    'metro_fare_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_slate', 'shinkansen_silver', 'heritage_brass'], 'metro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.5, 2.6, 2.0);
  const hasSideClock = options.hasSideClock !== undefined ? Boolean(options.hasSideClock) : true;
  const hasWeatherCanopy = options.hasWeatherCanopy !== undefined ? Boolean(options.hasWeatherCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasSideClock, hasWeatherCanopy, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    metro_slate: {
      cabinet: '#2C3440',
      trim: '#8F9AA8',
      steel: '#46505E',
      concrete: '#7D848E',
      rubber: '#232830',
      accent: '#FF9E2C',
      headerBg: '#1B3B6F',
      screenGlow: '#FFB84D'
    },
    shinkansen_silver: {
      cabinet: '#DDE3EB',
      trim: '#2F6FD6',
      steel: '#8D9AA8',
      concrete: '#8A919B',
      rubber: '#2B313A',
      accent: '#00E5FF',
      headerBg: '#16468C',
      screenGlow: '#66E8FF'
    },
    heritage_brass: {
      cabinet: '#293832',
      trim: '#D4A24C',
      steel: '#3A4248',
      concrete: '#7B776F',
      rubber: '#252422',
      accent: '#FF9E2C',
      headerBg: '#5E2329',
      screenGlow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_slate;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.042 * S;
  const cabW = boardWidth * S;
  const cabH = 0.94 * S;
  const cabD = 0.24 * S;
  const bezelW = 0.068 * S;
  const recessD = 0.052 * S;
  const cabBottomY = 1.44 * S;
  const cabCenterY = cabBottomY + cabH * 0.5;
  const cabTopY = cabBottomY + cabH;
  const headerH = 0.18 * S;
  const headerW = cabW * 0.92;
  const headerD = cabD * 0.84;
  const headerTopY = cabTopY + headerH - 0.014 * S;
  const rPost = 0.062 * S;
  const postX = cabW * 0.5 + rPost + 0.036 * S;
  const postTopY = hasWeatherCanopy ? headerTopY + 0.11 * S : cabTopY + 0.08 * S;
  const screenW = cabW - bezelW * 2.15;
  const screenH = cabH - bezelW * 2.15;
  const screenBackZ = cabD * 0.5 - recessD + 0.011 * S;
  const canopyY = headerTopY + 0.11 * S;
  const canopyH = 0.068 * S;
  const canopyW = cabW + 0.42 * S;
  const canopyD = 0.66 * S;
  const beaconBaseY = hasWeatherCanopy ? canopyY + canopyH * 0.5 - 0.010 * S : headerTopY - 0.008 * S;
  const topMountY = beaconBaseY + 0.16 * S;
  const rClock = 0.185 * S;
  const clockX = postX + rPost + 0.09 * S + rClock;
  const clockY = cabCenterY + 0.16 * S;
  const barY = 0.48 * S;

  const L = strictLayout({
    S, plinthH1, plinthH2, cabW, cabH, cabD, bezelW, recessD,
    cabBottomY, cabCenterY, cabTopY, headerH, headerW, headerD, headerTopY,
    rPost, postX, postTopY, screenW, screenH, screenBackZ,
    canopyY, canopyH, canopyW, canopyD, beaconBaseY, topMountY,
    rClock, clockX, clockY, barY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matConcrete = makeMat('mat_board_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matCabinet = makeMat('mat_board_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.44, metalness: 0.14, weathering: roleProfile.weatheringPreset || 'subtle',
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_board_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matBeacon = makeMat('mat_board_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDownlight = makeMat('mat_board_downlight', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.18, metalness: 0.06,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_board_screen_decal', (ctx, w, h) => {
    ctx.fillStyle = '#0B1018';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#142033';
    ctx.fillRect(10, 10, w - 20, 44);
    ctx.strokeStyle = '#2A3F5F';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    ctx.fillStyle = '#E8F2FF';
    ctx.font = 'bold 20px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('NEXT TRAIN ARRIVALS', 22, 32, 290);

    ctx.fillStyle = glowHex;
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('08:42', w - 22, 32, 110);
    ctx.textAlign = 'left';

    const rows = [
      { line: 'M1', col: '#2F6FD6', dest: 'CENTRAL HUB', plat: 'P1', eta: '2 MIN', etaCol: '#4ADE80' },
      { line: 'E2', col: '#FF9E2C', dest: 'AIRPORT EXP', plat: 'P2', eta: '5 MIN', etaCol: '#FFD166' },
      { line: 'K4', col: '#E0485A', dest: 'HARBOR LINE', plat: 'P3', eta: '9 MIN', etaCol: '#FFD166' },
      { line: 'X9', col: '#29B87A', dest: 'NORTH GATE', plat: 'P4', eta: '14 MIN', etaCol: '#7DD3FC' }
    ];

    rows.forEach((r, idx) => {
      const y = 66 + idx * 38;
      ctx.fillStyle = idx % 2 === 0 ? '#111926' : '#0E1520';
      ctx.fillRect(14, y, w - 28, 32);

      ctx.fillStyle = r.col;
      ctx.fillRect(20, y + 4, 44, 24);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(r.line, 42, y + 17, 38);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#F2F7FF';
      ctx.font = 'bold 17px monospace';
      ctx.fillText(r.dest, 76, y + 17, 235);

      ctx.fillStyle = '#9BB0C9';
      ctx.font = 'bold 16px monospace';
      ctx.fillText(r.plat, 330, y + 17, 45);

      ctx.textAlign = 'right';
      ctx.fillStyle = r.etaCol;
      ctx.font = 'bold 17px monospace';
      ctx.fillText(r.eta, w - 22, y + 17, 98);
      ctx.textAlign = 'left';
    });

    ctx.fillStyle = '#18263B';
    ctx.fillRect(14, h - 38, w - 28, 24);
    ctx.fillStyle = '#FFD166';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('>> TRAIN APPROACHING PLATFORM 1 - STAND BEHIND YELLOW LINE <<', 22, h - 25, w - 44);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.88 : 0.30,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.88
  });

  const matHeaderDecal = makeCanvasDecal('mat_board_header_decal', (ctx, w, h) => {
    ctx.fillStyle = pal.headerBg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = glowHex;
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('METRO EXPRESS  •  PLATFORMS 1–4', w * 0.5, h * 0.46, w - 28);
  }, {
    width: 512, height: 64, transparent: false, roughness: 0.32, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.42
  });

  const matServiceDecal = makeCanvasDecal('mat_board_service_decal', (ctx, w, h) => {
    ctx.fillStyle = '#EAB308';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#181C22';
    ctx.fillRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#FACC15';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CAUTION: 240V AC', w * 0.5, h * 0.34, w - 28);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('TRANSIT TELEMETRY UNIT #04', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

  const matClockDecal = makeCanvasDecal('mat_board_clock_decal', (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx.fillStyle = '#F7F9FC';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 8;
    ctx.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const rIn = i % 3 === 0 ? r * 0.72 : r * 0.80;
      const rOut = r * 0.90;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = i % 3 === 0 ? 7 : 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx.stroke();
    }

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - r * 0.44, cy - r * 0.24);
    ctx.stroke();

    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * 0.56, cy - r * 0.42);
    ctx.stroke();

    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.14, cy + r * 0.12);
    ctx.lineTo(cx + r * 0.62, cy + r * 0.28);
    ctx.stroke();

    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.45 : 0.06,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_cabinet) matByName.mat_board_cabinet.color.set(p.cabinet);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_steel) matByName.mat_board_steel.color.set(p.steel);
    if (matByName.mat_board_concrete) matByName.mat_board_concrete.color.set(p.concrete);
    if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
    if (matByName.mat_board_beacon) {
      matByName.mat_board_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_board_beacon, gHex, 0.24);
      setNightEmissive(matByName.mat_board_beacon, gHex, 1.45);
    }
    if (matByName.mat_board_downlight) {
      setDayEmissive(matByName.mat_board_downlight, '#FFE8B8', 0.10);
      setNightEmissive(matByName.mat_board_downlight, '#FFE8B8', 1.25);
    }
    if (matByName.mat_board_screen_decal) {
      setDayEmissive(matByName.mat_board_screen_decal, '#FFFFFF', 0.30);
      setNightEmissive(matByName.mat_board_screen_decal, '#FFFFFF', 0.88);
    }
    if (matByName.mat_board_header_decal) {
      setDayEmissive(matByName.mat_board_header_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_board_header_decal, '#FFFFFF', 0.42);
    }
    if (matByName.mat_board_clock_decal) {
      setDayEmissive(matByName.mat_board_clock_decal, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_board_clock_decal, '#FFFFFF', 0.45);
    }
  });

  // 1. Twin Stepped Plinth Bases, Baseplates, Anchor Bolts & Stanchion Columns
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.plinthH1, 0.48 * S, 0.018 * S, 2, L.smoothness, 0.94));
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.plinthH2, 0.34 * S, 0.010 * S, 2, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 6);
  const postH = L.postTopY - (L.plinthH1 + L.plinthH2 - 0.016 * S);
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.18, 0.08 * S],
    [L.rPost, 0.12 * S], [L.rPost, postH - 0.04 * S],
    [L.rPost * 1.10, postH - 0.02 * S], [L.rPost * 0.92, postH], [0, postH]
  ], 16);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.24, 0], [L.rPost * 1.28, 0.022 * S],
    [L.rPost * 1.28, 0.056 * S], [L.rPost * 1.24, 0.078 * S], [0, 0.078 * S]
  ], 16);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.085 * S, 0.10 * S, 0.012 * S, 2, 2.5));

  const baseNodes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stanchion_plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH1 * 0.5, 0);
    animGroup.add(plinth);
    baseNodes.push(plinth);

    const plate = makeMesh(`stanchion_baseplate_${tag}`, plateGeo, matSteel);
    plate.position.set(px, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
    animGroup.add(plate);

    for (const bx of [-0.095 * S, 0.095 * S]) {
      for (const bz of [-0.12 * S, 0.12 * S]) {
        const bolt = makeMesh(`base_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matTrim);
        bolt.position.set(px + bx, L.plinthH1 + L.plinthH2 - 0.002 * S, bz);
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matSteel));
    post.position.set(px, L.plinthH1 + L.plinthH2 - 0.016 * S, 0);
    animGroup.add(post);
    baseNodes.push(post);

    for (const [cIdx, cy] of [[1, L.cabBottomY + 0.15 * S], [2, L.cabTopY - 0.15 * S]]) {
      const collar = makeMesh(`post_collar_${tag}_${cIdx}`, collarGeo, matTrim);
      collar.position.set(px, cy - 0.039 * S, 0);
      animGroup.add(collar);

      const clamp = makeMesh(`cab_clamp_${tag}_${cIdx}`, clampGeo, matSteel);
      clamp.position.set(sx * (L.cabW * 0.5 + 0.032 * S), cy, 0);
      animGroup.add(clamp);
    }
  }
  plinthGeo.dispose(); plateGeo.dispose(); boltGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); clampGeo.dispose();

  // 2. Lower Cross-Beam Rail & Center Platform Wayfinding Badge
  const crossBar = markNamedPart(makeStrutBetween(
    'lower_crossbar',
    [-L.postX, L.barY, 0],
    [L.postX, L.barY, 0],
    0.028 * S, matTrim, { embed: 0.02 * S, radialSeg: 12, parent: animGroup }
  ));
  const subBar = makeStrutBetween(
    'lower_subbar',
    [-L.postX, L.barY - 0.12 * S, 0],
    [L.postX, L.barY - 0.12 * S, 0],
    0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.17 * S, 0.052 * S, 0.012 * S, 2, 2.4));
  const lowerBadge = makeMesh('lower_wayfinding_badge', badgeGeo, matCabinet);
  lowerBadge.position.set(0, L.barY - 0.06 * S, 0);
  animGroup.add(lowerBadge);
  badgeGeo.dispose();

  // 3. Primary Recessed LED Display Cabinet & Screen Decal
  const cabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.cabW, L.cabH, L.cabD, L.bezelW, L.recessD, 0.018 * S, { upAxis: '+z' }
  ));
  const cabMesh = markNamedPart(makeMesh('arrival_board_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.032 * S, L.cabD + 0.022 * S, 0.008 * S, 2, 2.5));
  for (const [rIdx, ry] of [[1, L.cabBottomY + 0.018 * S], [2, L.cabTopY - 0.018 * S]]) {
    const rail = makeMesh(`cabinet_trim_rail_${rIdx}`, trimRailGeo, matTrim);
    rail.position.set(0, ry, 0);
    animGroup.add(rail);
  }
  trimRailGeo.dispose();

  const screenGeo = makeRoundedBox(L.screenW, L.screenH, 0.022 * S, 0.006 * S, 1, 2.8);
  const screenBacking = markNamedPart(makeMesh('led_screen_backplane', screenGeo, matRubber));
  screenBacking.position.set(0, L.cabCenterY, L.screenBackZ);
  animGroup.add(screenBacking);
  screenGeo.dispose();

  mountSurfaceDecal('arrival_screen_decal', screenBacking, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.94], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Top Header Fascia & Platform Sign Decal
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.016 * S, 2, L.smoothness));
  const headerMesh = markNamedPart(makeMesh('board_header_fascia', headerGeo, matCabinet));
  headerMesh.position.set(0, L.cabTopY + L.headerH * 0.5 - 0.014 * S, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('board_header_decal', headerMesh, matHeaderDecal, [L.headerW * 0.92, L.headerH * 0.72], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Rear Service Access Hatch, Ventilation Louvers & Armored Power Conduit (Back-3/4 Polish)
  const hatchW = L.cabW * 0.44;
  const hatchH = L.cabH * 0.58;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.032 * S, 0.010 * S, 2, 2.5));
  const hatchMesh = markNamedPart(makeMesh('rear_service_hatch', hatchGeo, matSteel));
  hatchMesh.position.set(-0.08 * S, L.cabCenterY, -L.cabD * 0.5 - 0.009 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  mountSurfaceDecal('rear_service_plaque', hatchMesh, matServiceDecal, [hatchW * 0.56, hatchH * 0.34], {
    face: '-z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const hingeGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.068 * S, 8);
  for (const [hIdx, hy] of [[1, L.cabCenterY + hatchH * 0.28], [2, L.cabCenterY - hatchH * 0.28]]) {
    const hinge = makeMesh(`rear_hatch_hinge_${hIdx}`, hingeGeo, matTrim);
    hinge.position.set(-0.08 * S + hatchW * 0.5 + 0.006 * S, hy, -L.cabD * 0.5 - 0.018 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const latch = makeMesh('rear_hatch_latch', latchGeo, matTrim);
  latch.position.set(-0.08 * S - hatchW * 0.40, L.cabCenterY, -L.cabD * 0.5 - 0.028 * S);
  animGroup.add(latch);
  latchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.16, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_louver_slat_${i + 1}`, louverGeo, matRubber);
    slat.position.set(L.cabW * 0.33, L.cabCenterY + (1.5 - i) * 0.075 * S, -L.cabD * 0.5 - 0.008 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.08 * S, 0.012 * S, 2, 2.5));
  const jbox = makeMesh('rear_junction_box', jboxGeo, matSteel);
  jbox.position.set(-L.cabW * 0.32, L.cabBottomY + 0.16 * S, -L.cabD * 0.5 - 0.032 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.cabW * 0.32, L.cabBottomY + 0.12 * S, -L.cabD * 0.5 - 0.045 * S],
    [-L.cabW * 0.42, L.cabBottomY - 0.02 * S, -L.cabD * 0.5 - 0.045 * S],
    [-L.postX + 0.01 * S, L.cabBottomY - 0.10 * S, -L.rPost - 0.022 * S],
    [-L.postX + 0.01 * S, L.plinthH1 + 0.06 * S, -L.rPost - 0.022 * S],
    [-L.postX + 0.01 * S, L.plinthH1 * 0.55, -L.rPost - 0.018 * S]
  ], 0.018 * S, 18, 10);
  const conduit = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matRubber));
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 6. Right Stanchion Commuter Audio-Assist Intercom Unit (Asymmetric Detail)
  const intercomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.22 * S, 0.085 * S, 0.014 * S, 2, 2.4));
  const intercom = markNamedPart(makeMesh('commuter_intercom_box', intercomGeo, matCabinet));
  intercom.position.set(-L.postX, 1.12 * S, L.rPost + 0.028 * S);
  animGroup.add(intercom);
  intercomGeo.dispose();

  const btnGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 12);
  const callBtn = makeMesh('intercom_call_button', btnGeo, matBeacon, false);
  callBtn.rotation.x = Math.PI * 0.5;
  callBtn.position.set(-L.postX, 1.07 * S, L.rPost + 0.072 * S);
  animGroup.add(callBtn);
  btnGeo.dispose();

  // 7. Optional Overhead Weather Canopy, Downlights & PA Horn Speaker (Structure Knob #1)
  const upperNodes = [cabMesh, headerMesh];
  if (hasWeatherCanopy) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.018 * S, 2, L.smoothness));
    const canopyMesh = markNamedPart(makeMesh('weather_canopy_hood', canopyGeo, matCabinet));
    canopyMesh.position.set(0, L.canopyY, 0.09 * S);
    canopyMesh.rotation.x = 0.08;
    animGroup.add(canopyMesh);
    upperNodes.push(canopyMesh);
    canopyGeo.dispose();

    const canopyTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.022 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const canopyTrim = makeMesh('weather_canopy_front_trim', canopyTrimGeo, matTrim);
    canopyTrim.position.set(0, L.canopyY - 0.024 * S, 0.09 * S + L.canopyD * 0.5 - 0.012 * S);
    canopyTrim.rotation.x = 0.08;
    animGroup.add(canopyTrim);
    canopyTrimGeo.dispose();

    for (const [gIdx, gx] of [[1, -L.cabW * 0.36], [2, 0], [3, L.cabW * 0.36]]) {
      makeStrutBetween(
        `canopy_gusset_${gIdx}`,
        [gx, L.headerTopY - 0.012 * S, 0],
        [gx, L.canopyY - 0.01 * S, 0.08 * S],
        0.022 * S, matSteel, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.6));
    const lampLensGeo = makeRoundedBox(0.20 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.8);
    for (const [lIdx, lx] of [[1, -L.cabW * 0.28], [2, L.cabW * 0.28]]) {
      const lampH = makeMesh(`canopy_downlight_housing_${lIdx}`, lampHousingGeo, matSteel);
      lampH.position.set(lx, L.canopyY - 0.044 * S, 0.26 * S);
      animGroup.add(lampH);

      const lampL = makeMesh(`canopy_downlight_lens_${lIdx}`, lampLensGeo, matDownlight, false);
      lampL.position.set(lx, L.canopyY - 0.060 * S, 0.26 * S);
      animGroup.add(lampL);
    }
    lampHousingGeo.dispose(); lampLensGeo.dispose();

    // Asymmetric Right-Side PA Announcement Horn Speaker
    const hornGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.034 * S, 0.05 * S], [0.048 * S, 0.11 * S],
      [0.095 * S, 0.18 * S], [0.085 * S, 0.18 * S], [0.024 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const paHorn = markNamedPart(makeMesh('pa_speaker_horn', hornGeo, matTrim));
    paHorn.position.set(-L.postX - 0.02 * S, L.postTopY - 0.12 * S, 0.02 * S);
    paHorn.rotation.set(Math.PI * 0.56, 0, 0.26);
    animGroup.add(paHorn);
    hornGeo.dispose();

    makeStrutBetween(
      'pa_speaker_bracket',
      [-L.postX, L.postTopY - 0.14 * S, 0],
      [-L.postX - 0.02 * S, L.postTopY - 0.12 * S, 0.04 * S],
      0.016 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 8. Top Center Arrival Status Beacon & Telemetry Antenna (Always Grounded on Top)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.085 * S, 0], [0.080 * S, 0.036 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const beaconBase = markNamedPart(makeMesh('status_beacon_base', beaconBaseGeo, matSteel));
  beaconBase.position.set(0, L.beaconBaseY, 0.02 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.062 * S], [0.026 * S, 0.088 * S], [0, 0.094 * S]
  ], 14);
  const beaconCore = markNamedPart(makeMesh('status_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, L.beaconBaseY + 0.044 * S, 0.02 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.060 * S, 0], [0.062 * S, 0.072 * S], [0.044 * S, 0.112 * S], [0, 0.124 * S]
  ], 16);
  const beaconDome = makeMesh('status_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.beaconBaseY + 0.042 * S, 0.02 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const antennaGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.045 * S], [0.008 * S, 0.28 * S], [0.015 * S, 0.30 * S], [0, 0.315 * S]
  ], 10);
  const antenna = markNamedPart(makeMesh('telemetry_antenna', antennaGeo, matSteel));
  antenna.position.set(-L.cabW * 0.36, L.beaconBaseY, -0.04 * S);
  animGroup.add(antenna);
  antennaGeo.dispose();

  // 9. Optional Cantilevered Double-Sided Station Clock (Structure Knob #2)
  if (hasSideClock) {
    for (const [sIdx, sy] of [[1, L.clockY + 0.075 * S], [2, L.clockY - 0.075 * S]]) {
      makeStrutBetween(
        `clock_strut_${sIdx}`,
        [L.postX, sy, 0],
        [L.clockX - L.rClock + 0.02 * S, sy, 0],
        0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const clockDepth = 0.095 * S;
    const clockGeo = makeLatheProfile([
      [0, -clockDepth * 0.5], [L.rClock * 0.92, -clockDepth * 0.5],
      [L.rClock, -clockDepth * 0.34], [L.rClock, clockDepth * 0.34],
      [L.rClock * 0.92, clockDepth * 0.5], [0, clockDepth * 0.5]
    ], 24);
    const clockDrum = markNamedPart(makeMesh('station_side_clock', clockGeo, matSteel));
    clockDrum.rotation.x = Math.PI * 0.5;
    clockDrum.position.set(L.clockX, L.clockY, 0);
    animGroup.add(clockDrum);
    upperNodes.push(clockDrum);
    clockGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rClock * 0.94, 0.014 * S, 8, 24);
    for (const sz of [-1, 1]) {
      const bezel = makeMesh(`clock_bezel_${sz > 0 ? 'f' : 'b'}`, bezelGeo, matTrim);
      bezel.position.set(L.clockX, L.clockY, sz * (clockDepth * 0.48));
      animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const dialSize = L.rClock * 1.66;
    mountSurfaceDecal('station_clock_face_front', clockDrum, matClockDecal, [dialSize, dialSize], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('station_clock_face_back', clockDrum, matClockDecal, [dialSize, dialSize], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 10. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.cabD * 0.5 + 0.55 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topMountY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.postX, 1.12 * S, L.rPost + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(upperNodes, {
    name: 'col_board_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([...baseNodes, crossBar, subBar], {
    name: 'col_board_stanchions',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}