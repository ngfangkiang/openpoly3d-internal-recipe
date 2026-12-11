// Asset: cyberpunk_neon_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | 1:1 Meters

export const meta = {
  id: 'cyberpunk_neon_billboard',
  name: 'Cyberpunk Neon Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'billboard', 'neon', 'signage', 'scifi', 'street', 'city', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of billboard gantry for rooftop drones, beacons, or status VFX',
    slot_1: 'Front catwalk deck or plinth ledge for maintenance gear or small street props',
    slot_2: 'Top of rear transformer cabinet for junction boxes or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo',
      options: ['neo_tokyo', 'arasaka_crimson', 'acid_grid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.0,
      max: 3.4,
      step: 0.1
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.1,
      max: 2.0,
      step: 0.1
    },
    hasSideSignAndCatwalk: {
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
      min: 0.75,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neo-Tokyo Street Billboard',
      values: { colorway: 'neo_tokyo', accentColor: '', boardWidth: 2.6, mastHeight: 1.45, hasSideSignAndCatwalk: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alleyway Sign',
      values: { colorway: 'acid_grid', accentColor: '', boardWidth: 2.0, mastHeight: 1.1, hasSideSignAndCatwalk: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Megacorp Display',
      values: { colorway: 'arasaka_crimson', accentColor: '', boardWidth: 3.4, mastHeight: 2.0, hasSideSignAndCatwalk: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon District',
      values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', boardWidth: 2.8, mastHeight: 1.55, hasSideSignAndCatwalk: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Pylon',
      values: { colorway: 'arasaka_crimson', accentColor: '#FF9E2C', boardWidth: 2.3, mastHeight: 1.7, hasSideSignAndCatwalk: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyberpunk_vending_machine',
    'neon_street_lamp_post',
    'hologram_traffic_bollard',
    'rooftop_hvac_relay_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo', 'arasaka_crimson', 'acid_grid'], 'neo_tokyo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.0, 3.4, 2.6);
  const mastHeight = clamp(options.mastHeight, 1.1, 2.0, 1.45);
  const hasSideSignAndCatwalk = options.hasSideSignAndCatwalk !== undefined ? Boolean(options.hasSideSignAndCatwalk) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, mastHeight, hasSideSignAndCatwalk, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    neo_tokyo: {
      hull: '#2B313D',
      steel: '#444E5E',
      concrete: '#68707C',
      trim: '#D4A24C',
      neonMain: '#00E5FF',
      neonSec: '#FF3B6B',
      screenBg: '#0B1324',
      screenGlow: '#1ED6FF'
    },
    arasaka_crimson: {
      hull: '#25262C',
      steel: '#3C3F48',
      concrete: '#5E636E',
      trim: '#C93B4B',
      neonMain: '#FF3B6B',
      neonSec: '#FF9E2C',
      screenBg: '#1D0A10',
      screenGlow: '#FF4D6D'
    },
    acid_grid: {
      hull: '#283238',
      steel: '#46545C',
      concrete: '#6E777E',
      trim: '#B8C4D0',
      neonMain: '#39FF88',
      neonSec: '#00E5FF',
      screenBg: '#091B18',
      screenGlow: '#39FF88'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
  const neonMainHex = resolveHex(accentColor, pal.neonMain);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = boardWidth * 0.56 * S;
  const boardD = 0.30 * S;
  const frameBorder = 0.11 * S;
  const recessDepth = 0.085 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const plinthW = boardW * 0.68;
  const plinthH = 0.24 * S;
  const plinthD = 0.86 * S;
  const basePlateH = 0.06 * S;
  const mastH = mastHeight * S;
  const mastSpanX = boardW * 0.28;
  const mastW = 0.15 * S;
  const mastD = 0.17 * S;
  const boardBotY = plinthH + basePlateH + mastH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const catwalkD = 0.44 * S;
  const catwalkY = boardBotY - 0.05 * S;
  const sideSignW = 0.34 * S;
  const sideSignH = boardH * 0.82;
  const sideSignD = 0.14 * S;
  const sideSignX = boardW * 0.5 + 0.14 * S + sideSignW * 0.5;
  const rTube = 0.017 * S;
  const rBolt = 0.016 * S;
  const rBeacon = 0.048 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessDepth, innerW, innerH,
    plinthW, plinthH, plinthD, basePlateH, mastH, mastSpanX, mastW, mastD,
    boardBotY, boardCenterY, boardTopY, catwalkD, catwalkY,
    sideSignW, sideSignH, sideSignD, sideSignX, rTube, rBolt, rBeacon, smooth,
    hasSideSignAndCatwalk
  });

  const matConcrete = makeMat('mat_bb_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matHull = makeMat('mat_bb_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.48, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_bb_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_bb_cable', 'secondary_trim', {
    color: '#1E232A', roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_bb_glass', 'glass_clear', {
    color: '#9BE4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonMain = makeMat('mat_bb_neon_main', 'emissive_core', {
    color: neonMainHex, roughness: 0.16, metalness: 0.12,
    emissive: neonMainHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: neonMainHex, dayEmissiveIntensity: 0.25,
    nightEmissive: neonMainHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonSec = makeMat('mat_bb_neon_sec', 'emissive_core', {
    color: pal.neonSec, roughness: 0.16, metalness: 0.12,
    emissive: pal.neonSec, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.neonSec, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.neonSec, nightEmissiveIntensity: 1.45
  });

  const matScreenDecal = makeCanvasDecal('mat_bb_screen', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: pal.screenBg,
      primaryColor: neonMainHex,
      accentColor: pal.neonSec,
      transparentBg: false
    });
    ctx2d.fillStyle = 'rgba(8, 12, 22, 0.72)';
    ctx2d.fillRect(28, 30, w - 56, h - 60);
    ctx2d.strokeStyle = neonMainHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 34, w - 64, h - 68);

    ctx2d.fillStyle = pal.neonSec;
    ctx2d.fillRect(48, 52, 118, 28);
    ctx2d.fillStyle = '#0B101A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE // 2099', 107, 66, 108);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NEO-KINETIC', 48, 128, w - 165);

    ctx2d.fillStyle = neonMainHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CYBERNETIC OPTICS · SECTOR 09', 50, 174, w - 170);

    ctx2d.strokeStyle = pal.neonSec;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w - 92, h * 0.5, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = neonMainHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w - 92, h * 0.5, 24, 0, Math.PI * 1.5);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let sy = 40; sy < h - 40; sy += 8) {
      ctx2d.fillRect(36, sy, w - 72, 2);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: pal.screenGlow, emissiveIntensity: nightMode ? 0.92 : 0.26,
    dayEmissive: pal.screenGlow, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.screenGlow, nightEmissiveIntensity: 0.92
  });

  const matHazardDecal = makeCanvasDecal('mat_bb_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let ix = -h; ix < w + h; ix += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(ix, 0);
      ctx2d.lineTo(ix + 14, 0);
      ctx2d.lineTo(ix + 14 - 18, 22);
      ctx2d.lineTo(ix - 18, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.55, w - 24);
    ctx2d.fillStyle = '#D8E2EE';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('440V GRID RELAY', w * 0.5, h * 0.82, w - 24);
  }, { width: 256, height: 128, transparent: false, roughness: 0.45, metalness: 0.12 });

  const matSideSignDecal = makeCanvasDecal('mat_bb_side_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.neonSec;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = neonMainHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const chars = ['C', 'Y', 'B', 'E', 'R', '0', '9'];
    chars.forEach((ch, idx) => {
      ctx2d.fillStyle = idx >= 5 ? pal.neonSec : neonMainHex;
      ctx2d.fillText(ch, w * 0.5, 58 + idx * 64, w - 28);
    });
  }, {
    width: 128, height: 512, transparent: false, roughness: 0.24, metalness: 0.10,
    emissive: pal.neonSec, emissiveIntensity: nightMode ? 0.90 : 0.22,
    dayEmissive: pal.neonSec, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.neonSec, nightEmissiveIntensity: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
    const nMain = rHex(applied.accentColor, p.neonMain);
    if (matByName.mat_bb_concrete) matByName.mat_bb_concrete.color.set(p.concrete);
    if (matByName.mat_bb_hull) matByName.mat_bb_hull.color.set(p.hull);
    if (matByName.mat_bb_steel) matByName.mat_bb_steel.color.set(p.steel);
    if (matByName.mat_bb_trim) matByName.mat_bb_trim.color.set(p.trim);
    if (matByName.mat_bb_neon_main) {
      matByName.mat_bb_neon_main.color.set(nMain);
      setDayEmissive(matByName.mat_bb_neon_main, nMain, 0.25);
      setNightEmissive(matByName.mat_bb_neon_main, nMain, 1.55);
    }
    if (matByName.mat_bb_neon_sec) {
      matByName.mat_bb_neon_sec.color.set(p.neonSec);
      setDayEmissive(matByName.mat_bb_neon_sec, p.neonSec, 0.22);
      setNightEmissive(matByName.mat_bb_neon_sec, p.neonSec, 1.45);
    }
    if (matByName.mat_bb_screen) {
      setDayEmissive(matByName.mat_bb_screen, p.screenGlow, 0.26);
      setNightEmissive(matByName.mat_bb_screen, p.screenGlow, 0.92);
    }
    if (matByName.mat_bb_side_sign) {
      setDayEmissive(matByName.mat_bb_side_sign, p.neonSec, 0.22);
      setNightEmissive(matByName.mat_bb_side_sign, p.neonSec, 0.90);
    }
  });

  // 1. Concrete Plinth & Steel Baseplate
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const plinthMesh = markNamedPart(makeMesh('billboard_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.basePlateH + 0.01 * S, L.plinthD - 0.16 * S, 0.014 * S, { segments: 2, smoothness: 2.5 }));
  const basePlate = markNamedPart(makeMesh('billboard_baseplate', basePlateGeo, matSteel));
  basePlate.position.set(0, L.plinthH + L.basePlateH * 0.5 - 0.005 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.036 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.14 * S), L.plinthH + L.basePlateH + 0.012 * S, sz * (L.plinthD * 0.5 - 0.15 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Rear-Right Electrical Transformer Cabinet on Plinth
  const xfrmW = 0.42 * S;
  const xfrmH = 0.44 * S;
  const xfrmD = 0.28 * S;
  const xfrmX = -L.plinthW * 0.24;
  const xfrmZ = -L.plinthD * 0.22;
  const xfrmGeo = bakeConvexEdgeHighlight(makeRoundedBox(xfrmW, xfrmH, xfrmD, 0.018 * S, { segments: 2, smoothness: 2.5 }));
  const xfrmMesh = markNamedPart(makeMesh('power_transformer_box', xfrmGeo, matHull));
  xfrmMesh.position.set(xfrmX, L.plinthH + L.basePlateH + xfrmH * 0.5 - 0.015 * S, xfrmZ);
  animGroup.add(xfrmMesh);
  xfrmGeo.dispose();

  mountSurfaceDecal('transformer_hazard_stencil', xfrmMesh, matHazardDecal, [xfrmW * 0.78, xfrmH * 0.42], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Twin Steel Truss Support Masts & Offset X-Bracing
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.mastH + 0.08 * S, L.mastD, 0.018 * S, { segments: 2, smoothness: 2.5 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.06 * S, 0.12 * S, L.mastD + 0.06 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const mx = sx * L.mastSpanX;
    const mast = markNamedPart(makeMesh(`support_mast_${tag}`, mastGeo, matSteel));
    mast.position.set(mx, L.plinthH + L.basePlateH + L.mastH * 0.5, 0);
    animGroup.add(mast);

    const collar = makeMesh(`mast_foot_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(mx, L.plinthH + L.basePlateH + 0.055 * S, 0);
    animGroup.add(collar);
  }
  mastGeo.dispose();
  collarGeo.dispose();

  const braceBotY = L.plinthH + L.basePlateH + 0.14 * S;
  const braceTopY = L.boardBotY - 0.08 * S;
  makeStrutBetween('truss_brace_a', [-L.mastSpanX, braceBotY, 0.024 * S], [L.mastSpanX, braceTopY, 0.024 * S], 0.026 * S, matSteel, { embed: 0.025 * S, parent: animGroup });
  makeStrutBetween('truss_brace_b', [L.mastSpanX, braceBotY, -0.024 * S], [-L.mastSpanX, braceTopY, -0.024 * S], 0.026 * S, matSteel, { embed: 0.025 * S, parent: animGroup });

  const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastSpanX * 2, 0.085 * S, L.mastD - 0.03 * S, 0.012 * S, { segments: 2, smoothness: 2.4 }));
  const tieBeam = markNamedPart(makeMesh('truss_mid_tie', tieBeamGeo, matHull));
  tieBeam.position.set(0, (braceBotY + braceTopY) * 0.5, 0);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  // 3. Main Billboard Recessed Housing, Full-Bleed Screen & Front Glass
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.024 * S, { face: '+z' });
  const boardMesh = markNamedPart(makeMesh('billboard_housing', boardGeo, matHull));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  mountSurfaceDecal('billboard_main_screen', boardMesh, matScreenDecal, [L.innerW * 0.985, L.innerH * 0.985], {
    face: '+z', insideRecess: true, recessDepth: L.recessDepth, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.innerW * 0.985, L.innerH * 0.985, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const glassMesh = markNamedPart(makeMesh('billboard_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, L.boardD * 0.5 - L.recessDepth * 0.30);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4 Heavy Corner Armor Brackets & Localized Horizontal Neon Accent Tubes
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, L.boardD + 0.034 * S, 0.018 * S, { segments: 2, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const corner = makeMesh(`frame_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.boardW * 0.5 - 0.075 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.075 * S), 0);
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  for (const [tag, sy, matTube] of [['top', 1, matNeonMain], ['bot', -1, matNeonSec]]) {
    const ty = L.boardCenterY + sy * (L.boardH * 0.5 - 0.052 * S);
    const tubeGeo = makeTaperedTube(
      [[-L.boardW * 0.38, ty, L.boardD * 0.5 + 0.022 * S], [L.boardW * 0.38, ty, L.boardD * 0.5 + 0.022 * S]],
      L.rTube, 12, 8
    );
    const tube = markNamedPart(makeMesh(`neon_accent_bar_${tag}`, tubeGeo, matTube, false));
    animGroup.add(tube);
    tubeGeo.dispose();

    for (const cx of [-L.boardW * 0.32, 0, L.boardW * 0.32]) {
      makeStrutBetween(`neon_clip_${tag}_${Math.round(cx * 100)}`, [cx, ty, L.boardD * 0.5 - 0.01 * S], [cx, ty, L.boardD * 0.5 + 0.022 * S], 0.012 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
    }
  }

  // 3 Overhead Gooseneck Spotlights
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.08 * S, 0.13 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  const lensGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.09 * S, 0.005 * S, { segments: 1, smoothness: 2.2 });
  for (const [idx, fx] of [[-0.32, -L.boardW * 0.32], [0, 0], [0.32, L.boardW * 0.32]].entries()) {
    const sx = fx[1];
    const armGeo = makeTaperedTube([
      [sx, L.boardTopY - 0.02 * S, 0.02 * S],
      [sx, L.boardTopY + 0.14 * S, 0.12 * S],
      [sx, L.boardTopY + 0.16 * S, L.boardD * 0.5 + 0.24 * S],
      [sx, L.boardTopY + 0.09 * S, L.boardD * 0.5 + 0.30 * S]
    ], 0.018 * S, 12, 8);
    const arm = makeMesh(`spotlight_arm_${idx + 1}`, armGeo, matSteel);
    animGroup.add(arm);
    armGeo.dispose();

    const hood = markNamedPart(makeMesh(`spotlight_hood_${idx + 1}`, hoodGeo, matHull));
    hood.position.set(sx, L.boardTopY + 0.065 * S, L.boardD * 0.5 + 0.31 * S);
    hood.rotation.x = 0.42;
    animGroup.add(hood);

    const lens = makeMesh(`spotlight_lens_${idx + 1}`, lensGeo, matNeonMain, false);
    lens.position.set(sx, L.boardTopY + 0.028 * S, L.boardD * 0.5 + 0.30 * S);
    lens.rotation.x = 0.42;
    animGroup.add(lens);
  }
  hoodGeo.dispose();
  lensGeo.dispose();

  // 4. Back-3/4 Industrial Detail: Rear Spine, HVAC Cooling Unit & Braided Conduit
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.84, 0.16 * S, 0.12 * S, 0.016 * S, { segments: 2, smoothness: 2.4 }));
  const spineMesh = markNamedPart(makeMesh('rear_structural_spine', spineGeo, matSteel));
  spineMesh.position.set(0, L.boardCenterY - L.boardH * 0.24, -L.boardD * 0.5 - 0.045 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const hvacW = L.boardW * 0.38;
  const hvacH = L.boardH * 0.44;
  const hvacD = 0.22 * S;
  const hvacGeo = bakeConvexEdgeHighlight(makeRoundedBox(hvacW, hvacH, hvacD, 0.02 * S, { segments: 2, smoothness: 2.5 }));
  const hvacMesh = markNamedPart(makeMesh('rear_hvac_unit', hvacGeo, matHull));
  hvacMesh.position.set(L.boardW * 0.14, L.boardCenterY + L.boardH * 0.08, -L.boardD * 0.5 - hvacD * 0.5 + 0.02 * S);
  animGroup.add(hvacMesh);
  hvacGeo.dispose();

  const rFan = Math.min(hvacW * 0.20, hvacH * 0.34);
  const fanShroudGeo = makeLatheProfile([
    [0, 0], [rFan * 0.95, 0], [rFan, 0.022 * S], [rFan * 0.78, 0.036 * S], [0, 0.028 * S]
  ], 14);
  for (const [fi, fOff] of [[-0.24, -hvacW * 0.24], [0.24, hvacW * 0.24]].entries()) {
    const fan = makeMesh(`rear_hvac_fan_${fi + 1}`, fanShroudGeo, matSteel);
    fan.rotation.x = -Math.PI * 0.5;
    fan.position.set(L.boardW * 0.14 + fOff[1], L.boardCenterY + L.boardH * 0.08, -L.boardD * 0.5 - hvacD + 0.024 * S);
    animGroup.add(fan);
  }
  fanShroudGeo.dispose();

  mountSurfaceDecal('rear_housing_warning', boardMesh, matHazardDecal, [L.boardW * 0.24, L.boardH * 0.18], {
    face: '-z', offsetUV: [-L.boardW * 0.26, L.boardH * 0.10], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Braided Power Conduit from Transformer to Rear HVAC
  const cableGeo = makeTaperedTube([
    [xfrmX, L.plinthH + L.basePlateH + xfrmH - 0.03 * S, xfrmZ],
    [-L.mastSpanX + 0.02 * S, L.plinthH + L.basePlateH + L.mastH * 0.45, -L.mastD * 0.5 - 0.04 * S],
    [-L.mastSpanX * 0.35, L.boardBotY + 0.18 * S, -L.boardD * 0.5 - 0.09 * S],
    [L.boardW * 0.06, L.boardCenterY + L.boardH * 0.04, -L.boardD * 0.5 - 0.08 * S]
  ], 0.028 * S, 18, 8);
  const cableMesh = markNamedPart(makeMesh('power_conduit_cable', cableGeo, matCable));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 5. Optional Asymmetric Hero Attachments (Catwalk, Ladder, Side Neon Blade Sign, Rooftop Dish)
  if (L.hasSideSignAndCatwalk) {
    const deckW = L.boardW * 0.92;
    const deckZ = L.boardD * 0.5 + L.catwalkD * 0.5;
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.055 * S, L.catwalkD, 0.01 * S, { segments: 2, smoothness: 2.4 }));
    const deckMesh = markNamedPart(makeMesh('service_catwalk_deck', deckGeo, matSteel));
    deckMesh.position.set(0, L.catwalkY, deckZ);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    for (const [bi, bx] of [-L.mastSpanX, 0, L.mastSpanX].entries()) {
      makeStrutBetween(`catwalk_bracket_${bi + 1}`, [bx, L.catwalkY - 0.34 * S, L.mastD * 0.4], [bx, L.catwalkY - 0.01 * S, L.boardD * 0.5 + L.catwalkD - 0.05 * S], 0.022 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
    }

    const railH = 0.44 * S;
    const railFrontZ = L.boardD * 0.5 + L.catwalkD - 0.03 * S;
    for (const [pi, px] of [-deckW * 0.48, -deckW * 0.16, deckW * 0.16, deckW * 0.48].entries()) {
      makeStrutBetween(`catwalk_post_${pi + 1}`, [px, L.catwalkY + 0.01 * S, railFrontZ], [px, L.catwalkY + railH, railFrontZ], 0.014 * S, matTrim, { embed: 0.015 * S, parent: animGroup });
    }
    makeStrutBetween('catwalk_top_rail', [-deckW * 0.48, L.catwalkY + railH, railFrontZ], [deckW * 0.48, L.catwalkY + railH, railFrontZ], 0.015 * S, matTrim, { embed: 0.01 * S, parent: animGroup });
    makeStrutBetween('catwalk_mid_rail', [-deckW * 0.48, L.catwalkY + railH * 0.52, railFrontZ], [deckW * 0.48, L.catwalkY + railH * 0.52, railFrontZ], 0.011 * S, matSteel, { embed: 0.01 * S, parent: animGroup });

    // Side Vertical Neon Blade Sign (+X Left)
    const sideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideSignW, L.sideSignH, L.sideSignD, 0.018 * S, { segments: 2, smoothness: 2.4 }));
    const sideMesh = markNamedPart(makeMesh('side_neon_blade_sign', sideGeo, matHull));
    sideMesh.position.set(L.sideSignX, L.boardCenterY - 0.04 * S, 0);
    animGroup.add(sideMesh);
    sideGeo.dispose();

    mountSurfaceDecal('side_sign_front_decal', sideMesh, matSideSignDecal, [L.sideSignW * 0.84, L.sideSignH * 0.90], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('side_sign_back_decal', sideMesh, matSideSignDecal, [L.sideSignW * 0.84, L.sideSignH * 0.90], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const [si, sy] of [L.boardCenterY + L.sideSignH * 0.30, L.boardCenterY - L.sideSignH * 0.34].entries()) {
      makeStrutBetween(`side_sign_strut_${si + 1}`, [L.boardW * 0.5 - 0.02 * S, sy, 0], [L.sideSignX - L.sideSignW * 0.5 + 0.02 * S, sy, 0], 0.022 * S, matSteel, { embed: 0.018 * S, parent: animGroup });
    }

    // Maintenance Ladder on Right Mast (-X)
    const ladX = -L.mastSpanX - L.mastW * 0.5 - 0.06 * S;
    const ladBotY = L.plinthH + L.basePlateH;
    const ladTopY = L.catwalkY + 0.08 * S;
    for (const [ri, rz] of [-0.075 * S, 0.075 * S].entries()) {
      makeStrutBetween(`ladder_rail_${ri + 1}`, [ladX, ladBotY, rz], [ladX, ladTopY, rz], 0.013 * S, matTrim, { embed: 0.015 * S, parent: animGroup });
    }
    const rungCount = 5;
    for (let r = 0; r < rungCount; r++) {
      const ry = ladBotY + (ladTopY - ladBotY) * ((r + 0.5) / rungCount);
      makeStrutBetween(`ladder_rung_${r + 1}`, [ladX, ry, -0.075 * S], [ladX, ry, 0.075 * S], 0.010 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
    }

    // Asymmetric Rooftop Comms Mast & Dish (-X Top)
    const dishBaseX = -L.boardW * 0.34;
    const dishBaseY = L.boardTopY;
    makeStrutBetween('rooftop_comms_mast', [dishBaseX, dishBaseY - 0.02 * S, -0.02 * S], [dishBaseX, dishBaseY + 0.44 * S, -0.02 * S], 0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

    const rDish = 0.17 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [rDish * 0.35, 0.01 * S], [rDish * 0.80, 0.045 * S], [rDish, 0.095 * S],
      [rDish * 0.94, 0.105 * S], [rDish * 0.32, 0.028 * S], [0, 0.022 * S]
    ], 14);
    const dishMesh = markNamedPart(makeMesh('rooftop_comms_dish', dishGeo, matTrim));
    dishMesh.position.set(dishBaseX, dishBaseY + 0.36 * S, 0.02 * S);
    dishMesh.rotation.set(1.15, -0.45, 0);
    animGroup.add(dishMesh);
    dishGeo.dispose();
  }

  // Rooftop Aviation Warning Beacon (Standard static_diorama beacon_core)
  const beaconX = L.boardW * 0.36;
  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [beaconX, L.boardTopY + 0.08 * S, 0], {
    role: 'beacon_emitter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 0.82, L.rBeacon * 1.05, 0.09 * S, 10);
  const beaconBase = makeMesh('beacon_pedestal', beaconBaseGeo, matSteel);
  beaconBase.position.set(0, -0.045 * S, 0);
  beaconPivot.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
  const beaconDome = makeMesh('beacon_lamp_dome', beaconDomeGeo, matNeonSec, false);
  beaconDome.position.set(0, 0.022 * S, 0);
  beaconPivot.add(beaconDome);
  beaconDomeGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.boardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    L.boardW * 0.22,
    L.hasSideSignAndCatwalk ? L.catwalkY + 0.028 * S : L.plinthH + L.basePlateH,
    L.hasSideSignAndCatwalk ? L.boardD * 0.5 + L.catwalkD * 0.5 : L.plinthD * 0.28
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [xfrmX, L.plinthH + L.basePlateH + xfrmH - 0.015 * S, xfrmZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, basePlate, xfrmMesh], {
    name: 'col_billboard_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardMesh, hvacMesh], {
    name: 'col_billboard_head',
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