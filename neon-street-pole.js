// Asset: neon_street_pole | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted cyber-urban street pole with cantilevered LED luminaire, dual neon blade signs, and rear utility box.

export const meta = {
  id: 'neon_street_pole',
  name: 'Neon Street Pole',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'street_signage', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'neon', 'street', 'lamp', 'pole', 'signage', 'urban', 'night'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap for mounting drones, antennas, or status beacons',
    wall_mount: 'Front mid-mast clamp point for small street props, posters, or cameras',
    slot_1: 'Under-luminaire emitter anchor for volumetric light cones or rain VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_cyan',
      options: ['cyber_cyan', 'neo_tokyo', 'amber_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    signCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
      step: 1
    },
    hasUtilityBox: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Cyan Dual Sign',
      values: { colorway: 'cyber_cyan', accentColor: '', poleHeight: 3.4, signCount: 2, hasUtilityBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Industrial Lamp',
      values: { colorway: 'amber_industrial', accentColor: '', poleHeight: 2.6, signCount: 0, hasUtilityBox: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Neo-Tokyo Beacon',
      values: { colorway: 'neo_tokyo', accentColor: '', poleHeight: 4.2, signCount: 2, hasUtilityBox: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon District',
      values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', poleHeight: 3.6, signCount: 2, hasUtilityBox: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Blade Boulevard',
      values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', poleHeight: 3.2, signCount: 1, hasUtilityBox: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cyber_vending_kiosk',
    'neon_crosswalk_signal',
    'holo_bus_shelter',
    'street_junction_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_cyan', 'neo_tokyo', 'amber_industrial'], 'cyber_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.4);
  const signCount = clampInt(options.signCount, 0, 2, 2);
  const hasUtilityBox = options.hasUtilityBox !== undefined ? Boolean(options.hasUtilityBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, signCount, hasUtilityBox, nightMode, scale: scaleVal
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
    cyber_cyan:       { body: '#2C3442', trim: '#475569', metal: '#94A3B8', plinth: '#5C6470', neonA: '#00E5FF', neonB: '#FF3B6B', lamp: '#E0F7FF' },
    neo_tokyo:        { body: '#2A2638', trim: '#524468', metal: '#B4BCD0', plinth: '#525662', neonA: '#FF3B6B', neonB: '#FFB020', lamp: '#FFE8C2' },
    amber_industrial: { body: '#363B40', trim: '#B87A28', metal: '#8F9AA6', plinth: '#666B72', neonA: '#FF9E2C', neonB: '#00E5FF', lamp: '#FFD89B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
  const neonAHex = resolveHex(accentColor, pal.neonA);
  const neonBHex = pal.neonB;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const poleH = poleHeight * S;
  const plinthH = 0.14 * S;
  const rPlinth = 0.25 * S;
  const pedH = 0.68 * S;
  const pedTopY = plinthH + pedH;
  const rPedBot = 0.165 * S;
  const rPedTop = 0.092 * S;
  const mastTopY = poleH - 0.16 * S;
  const rMastBot = 0.072 * S;
  const rMastMid = 0.062 * S;
  const rMastTop = 0.052 * S;
  const armAttachY = mastTopY - 0.18 * S;
  const armReachZ = 0.92 * S;
  const lampY = mastTopY + 0.06 * S;
  const lampW = 0.30 * S;
  const lampH = 0.12 * S;
  const lampD = 0.56 * S;
  const sign1Y = poleH * 0.67;
  const sign2Y = poleH * 0.46;
  const utilBoxY = pedTopY + 0.34 * S;
  const L = strictLayout({
    S, smooth, poleH, plinthH, rPlinth, pedH, pedTopY, rPedBot, rPedTop,
    mastTopY, rMastBot, rMastMid, rMastTop, armAttachY, armReachZ,
    lampY, lampW, lampH, lampD, sign1Y, sign2Y, utilBoxY, signCount, hasUtilityBox
  });

  const matPlinth = makeMat('mat_pole_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_pole_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.64,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pole_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.55
  });
  const matMetal = makeMat('mat_pole_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonAHex, roughness: 0.16, metalness: 0.08,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonBHex, roughness: 0.16, metalness: 0.08,
    emissive: neonBHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonBHex, nightEmissiveIntensity: 1.45
  });
  const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: pal.lamp, roughness: 0.14, metalness: 0.05,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.55
  });

  const matSignHDecal = makeCanvasDecal('mat_sign_horiz_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1320';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonAHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = neonBHex;
    ctx2d.fillRect(28, 28, 26, h - 56);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 07', 74, h * 0.42, w - 104);
    ctx2d.fillStyle = neonAHex;
    ctx2d.font = 'bold 38px monospace';
    ctx2d.fillText('NEON AVE  >>>', 76, h * 0.75, w - 108);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.10, transparent: false,
    emissive: neonAHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.16,
    nightEmissive: neonAHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matSignVDecal = makeCanvasDecal('mat_sign_vert_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#140E1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonBHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = neonAHex;
    ctx2d.fillRect(30, 32, w - 60, 18);
    ctx2d.fillRect(30, h - 50, w - 60, 18);
    ctx2d.fillStyle = '#FFF7ED';
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const glyphs = ['N', 'E', 'O', '9'];
    for (let i = 0; i < glyphs.length; i++) {
      ctx2d.fillText(glyphs[i], w * 0.5, 108 + i * 96, w - 64);
    }
  }, {
    width: 256, height: 512, roughness: 0.24, metalness: 0.10, transparent: false,
    emissive: neonBHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: neonBHex, dayEmissiveIntensity: 0.16,
    nightEmissive: neonBHex, nightEmissiveIntensity: 0.85
  });

  const matBoxDecal = makeCanvasDecal('mat_utility_box_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillRect(14, 14, w - 28, 42);
    ctx2d.fillStyle = '#111827';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HV 480V', w * 0.5, 36, w - 44);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 72, w - 36, h - 90);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(34, 96, w - 68, 20);
    ctx2d.fillStyle = '#64748B';
    ctx2d.fillRect(34, 134, w - 98, 14);
    ctx2d.fillRect(34, 162, w - 68, 14);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
    const nAHex = rHex(applied.accentColor, p.neonA);
    if (matByName.mat_pole_plinth) matByName.mat_pole_plinth.color.set(p.plinth);
    if (matByName.mat_pole_body) matByName.mat_pole_body.color.set(p.body);
    if (matByName.mat_pole_trim) matByName.mat_pole_trim.color.set(p.trim);
    if (matByName.mat_pole_metal) matByName.mat_pole_metal.color.set(p.metal);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nAHex);
      setDayEmissive(matByName.mat_neon_primary, nAHex, 0.28);
      setNightEmissive(matByName.mat_neon_primary, nAHex, 1.65);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonB);
      setDayEmissive(matByName.mat_neon_secondary, p.neonB, 0.22);
      setNightEmissive(matByName.mat_neon_secondary, p.neonB, 1.45);
    }
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(p.lamp);
      setDayEmissive(matByName.mat_lamp_core, p.lamp, 0.20);
      setNightEmissive(matByName.mat_lamp_core, p.lamp, 1.55);
    }
    if (matByName.mat_sign_horiz_decal) {
      setDayEmissive(matByName.mat_sign_horiz_decal, nAHex, 0.16);
      setNightEmissive(matByName.mat_sign_horiz_decal, nAHex, 0.85);
    }
    if (matByName.mat_sign_vert_decal) {
      setDayEmissive(matByName.mat_sign_vert_decal, p.neonB, 0.16);
      setNightEmissive(matByName.mat_sign_vert_decal, p.neonB, 0.85);
    }
  });

  // 1. Concrete Plinth & Cast Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('pole_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, L.plinthH - 0.015 * S], [L.rPedBot * 1.12, L.plinthH - 0.015 * S],
    [L.rPedBot * 1.12, L.plinthH + 0.045 * S], [L.rPedBot, L.plinthH + 0.075 * S],
    [L.rPedBot * 0.90, L.plinthH + L.pedH * 0.55], [L.rPedTop * 1.12, L.pedTopY - 0.06 * S],
    [L.rPedTop * 1.18, L.pedTopY - 0.03 * S], [L.rPedTop, L.pedTopY], [0, L.pedTopY]
  ], 12);
  const pedMesh = markNamedPart(makeMesh('pole_pedestal', pedGeo, matBody));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rBolt = L.rPedBot * 1.06;
    const bolt = makeMesh(`pole_anchor_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.025 * S, Math.sin(ang) * rBolt);
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Tapered Mast, Collars & Top Finial
  const mastGeo = makeLatheProfile([
    [0, L.pedTopY - 0.03 * S], [L.rMastBot, L.pedTopY - 0.03 * S],
    [L.rMastMid, L.poleH * 0.55], [L.rMastTop, L.mastTopY], [0, L.mastTopY]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('pole_mast', mastGeo, matBody));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const collarLevels = [
    ['low', L.pedTopY + 0.05 * S, L.rMastBot + 0.022 * S, 0.07 * S],
    ['mid', L.poleH * 0.56, L.rMastMid + 0.020 * S, 0.065 * S],
    ['high', L.armAttachY, L.rMastTop + 0.024 * S, 0.11 * S]
  ];
  for (const [tag, cy, cr, ch] of collarLevels) {
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -ch * 0.5], [cr * 0.92, -ch * 0.5], [cr, -ch * 0.26],
      [cr, ch * 0.26], [cr * 0.92, ch * 0.5], [0, ch * 0.5]
    ], 12));
    const cMesh = makeMesh(`pole_collar_${tag}`, cGeo, matTrim);
    cMesh.position.set(0, cy, 0);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastTopY - 0.02 * S], [L.rMastTop * 1.24, L.mastTopY - 0.02 * S],
    [L.rMastTop * 1.12, L.mastTopY + 0.07 * S], [L.rMastTop * 0.65, L.poleH - 0.04 * S],
    [0, L.poleH - 0.04 * S]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('pole_finial', finialGeo, matMetal));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0], [L.rMastTop * 0.56, 0], [L.rMastTop * 0.52, 0.032 * S],
    [L.rMastTop * 0.28, 0.052 * S], [0, 0.056 * S]
  ], 12);
  const beaconMesh = markNamedPart(makeMesh('pole_top_beacon', beaconGeo, matNeonA, false));
  beaconMesh.position.set(0, L.poleH - 0.055 * S, 0);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // Vertical Mast Neon Accent Strips (both sides for strong silhouette even at signCount === 0)
  const stripBotY = L.pedTopY + 0.18 * S;
  const stripTopY = L.armAttachY - 0.14 * S;
  const stripH = Math.max(0.55 * S, stripTopY - stripBotY);
  const stripMidY = (stripBotY + stripTopY) * 0.5;
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, stripH + 0.04 * S, 0.034 * S, 0.006 * S, 1, L.smooth));
  const neonStripGeo = makeTaperedTube(
    [[0, -stripH * 0.46, 0], [0, 0, 0], [0, stripH * 0.46, 0]],
    0.009 * S, 6, 8, { capEnds: true }
  );
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const guard = makeMesh(`mast_neon_guard_${sideTag}`, guardGeo, matTrim);
    guard.position.set(sx * (L.rMastMid + 0.004 * S), stripMidY, 0.024 * S);
    animGroup.add(guard);

    const strip = makeMesh(`mast_neon_strip_${sideTag}`, neonStripGeo, matNeonA, false);
    strip.position.set(sx * (L.rMastMid + 0.015 * S), stripMidY, 0.032 * S);
    animGroup.add(strip);
  }
  guardGeo.dispose();
  neonStripGeo.dispose();

  // 3. Swept Cantilever Luminaire Arm & Sculpted Cyber Hood
  const armPts = [
    [0, L.armAttachY, -0.02 * S],
    [0, L.armAttachY + 0.10 * S, L.armReachZ * 0.34],
    [0, L.lampY + 0.01 * S, L.armReachZ * 0.72],
    [0, L.lampY, L.armReachZ - L.lampD * 0.36]
  ];
  const armGeo = makeTaperedTube(armPts, [0.042 * S, 0.036 * S, 0.031 * S, 0.028 * S], 14, 10, { capEnds: true });
  const armMesh = markNamedPart(makeMesh('lamp_cantilever_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const braceMesh = makeStrutBetween(
    'lamp_arm_brace',
    [0, L.armAttachY - 0.32 * S, L.rMastTop * 0.4],
    [0, L.lampY - 0.01 * S, L.armReachZ * 0.56],
    [0.018 * S, 0.015 * S],
    matMetal,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(braceMesh);

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW, L.lampH, L.lampD, 0.024 * S, 2, L.smooth, 0.84));
  const hoodMesh = markNamedPart(makeMesh('lamp_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.lampY, L.armReachZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Top cooling fins on luminaire hood for top-down polish
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW * 0.76, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`lamp_heatsink_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.lampY + L.lampH * 0.5 + 0.008 * S, L.armReachZ - 0.12 * S + i * 0.11 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Recessed underside LED bay + glowing core + flush diffuser lens
  const bayGeo = makeRecessedPanel(L.lampW * 0.82, 0.048 * S, L.lampD * 0.80, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '-y' });
  const bayMesh = makeMesh('lamp_recess_bay', bayGeo, matTrim);
  bayMesh.position.set(0, L.lampY - L.lampH * 0.5 + 0.012 * S, L.armReachZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const coreGeo = makeRoundedBox(L.lampW * 0.62, 0.022 * S, L.lampD * 0.62, 0.006 * S, 1, 2.5);
  const coreMesh = markNamedPart(makeMesh('lamp_led_core', coreGeo, matLampCore, false));
  coreMesh.position.set(0, L.lampY - L.lampH * 0.5 - 0.004 * S, L.armReachZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const lensGeo = makeRoundedBox(L.lampW * 0.72, 0.016 * S, L.lampD * 0.72, 0.006 * S, 1, 2.4);
  const lensMesh = markNamedPart(makeMesh('lamp_glass_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.lampY - L.lampH * 0.5 - 0.016 * S, L.armReachZ);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 4. Optional Mid-Pole Rear Utility Control Box + Conduit + Sensor Pod
  if (L.hasUtilityBox) {
    const boxW = 0.24 * S;
    const boxH = 0.36 * S;
    const boxD = 0.16 * S;
    const boxZ = -(L.rMastBot + boxD * 0.5 + 0.015 * S);

    const boxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(boxW, boxH, boxD, 0.024 * S, 0.018 * S, 0.014 * S, { upAxis: '-z' }));
    const boxMesh = markNamedPart(makeMesh('utility_control_box', boxGeo, matTrim));
    boxMesh.position.set(0, L.utilBoxY, boxZ);
    animGroup.add(boxMesh);
    boxGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastBot * 2.35, 0.036 * S, L.rMastBot * 2.45, 0.008 * S, 1, 2.8));
    for (const [ci, dy] of [[1, boxH * 0.34], [2, -boxH * 0.34]]) {
      const cl = makeMesh(`utility_clamp_${ci}`, clampGeo, matMetal);
      cl.position.set(0, L.utilBoxY + dy, -0.02 * S);
      animGroup.add(cl);
    }
    clampGeo.dispose();

    const statusLedGeo = makeRoundedBox(0.08 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const statusLed = makeMesh('utility_status_led', statusLedGeo, matNeonB, false);
    statusLed.position.set(0, L.utilBoxY + boxH * 0.34, boxZ - boxD * 0.5 - 0.006 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    mountSurfaceDecal('utility_box_label', boxMesh, matBoxDecal, [boxW * 0.72, boxH * 0.56], {
      face: '-z',
      offsetUV: [0, -0.025 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const conduitPts = [
      [0.055 * S, L.utilBoxY - boxH * 0.44, boxZ + 0.02 * S],
      [0.055 * S, L.pedTopY + 0.10 * S, boxZ + 0.03 * S],
      [0.045 * S, L.pedTopY - 0.06 * S, -(L.rPedTop * 0.78)]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.016 * S, 10, 8, { capEnds: true });
    const conduitMesh = makeMesh('utility_power_conduit', conduitGeo, matMetal);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // Small rear-side telemetry antenna on utility box for asymmetric silhouette
    const antMesh = makeStrutBetween(
      'utility_telemetry_antenna',
      [-boxW * 0.32, L.utilBoxY + boxH * 0.45, boxZ],
      [-boxW * 0.38, L.utilBoxY + boxH * 0.45 + 0.28 * S, boxZ - 0.03 * S],
      [0.010 * S, 0.005 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(antMesh);
  }

  // 5. Cantilevered Neon Street Signs (signCount >= 1 and >= 2)
  if (L.signCount >= 1) {
    const s1W = 0.78 * S;
    const s1H = 0.36 * S;
    const s1D = 0.072 * S;
    const s1CenterX = L.rMastMid + 0.14 * S + s1W * 0.5;

    const s1ClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastMid * 2.4, 0.28 * S, L.rMastMid * 2.4, 0.012 * S, 1, 2.8));
    const s1Clamp = makeMesh('sign_horiz_clamp', s1ClampGeo, matMetal);
    s1Clamp.position.set(0, L.sign1Y, 0);
    animGroup.add(s1Clamp);
    s1ClampGeo.dispose();

    makeStrutBetween('sign_horiz_bracket_top', [0, L.sign1Y + 0.10 * S, 0], [s1CenterX - s1W * 0.44, L.sign1Y + 0.10 * S, 0], 0.016 * S, matMetal, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('sign_horiz_bracket_bot', [0, L.sign1Y - 0.10 * S, 0], [s1CenterX - s1W * 0.44, L.sign1Y - 0.10 * S, 0], 0.016 * S, matMetal, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

    const s1FrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(s1W, s1H, s1D, 0.018 * S, 2, L.smooth));
    const s1Frame = markNamedPart(makeMesh('sign_horiz_frame', s1FrameGeo, matBody));
    s1Frame.position.set(s1CenterX, L.sign1Y, 0);
    animGroup.add(s1Frame);
    s1FrameGeo.dispose();

    const s1TubeGeo = makeTaperedTube(
      [[-s1W * 0.44, 0, 0], [0, 0, 0], [s1W * 0.44, 0, 0]],
      0.012 * S, 8, 8, { capEnds: true }
    );
    for (const [ti, sy] of [[1, s1H * 0.5 + 0.012 * S], [2, -(s1H * 0.5 + 0.012 * S)]]) {
      const tube = makeMesh(`sign_horiz_neon_${ti}`, s1TubeGeo, matNeonA, false);
      tube.position.set(s1CenterX, L.sign1Y + sy, 0);
      animGroup.add(tube);
    }
    s1TubeGeo.dispose();

    mountSurfaceDecal('sign_horiz_decal_front', s1Frame, matSignHDecal, [s1W * 0.88, s1H * 0.82], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_horiz_decal_back', s1Frame, matSignHDecal, [s1W * 0.88, s1H * 0.82], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  if (L.signCount >= 2) {
    const s2W = 0.34 * S;
    const s2H = 0.76 * S;
    const s2D = 0.072 * S;
    const s2CenterX = -(L.rMastMid + 0.14 * S + s2W * 0.5);

    const s2ClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastMid * 2.4, 0.56 * S, L.rMastMid * 2.4, 0.012 * S, 1, 2.8));
    const s2Clamp = makeMesh('sign_vert_clamp', s2ClampGeo, matMetal);
    s2Clamp.position.set(0, L.sign2Y, 0);
    animGroup.add(s2Clamp);
    s2ClampGeo.dispose();

    makeStrutBetween('sign_vert_bracket_top', [0, L.sign2Y + 0.24 * S, 0], [s2CenterX + s2W * 0.44, L.sign2Y + 0.24 * S, 0], 0.016 * S, matMetal, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('sign_vert_bracket_bot', [0, L.sign2Y - 0.24 * S, 0], [s2CenterX + s2W * 0.44, L.sign2Y - 0.24 * S, 0], 0.016 * S, matMetal, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

    const s2FrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(s2W, s2H, s2D, 0.018 * S, 2, L.smooth));
    const s2Frame = markNamedPart(makeMesh('sign_vert_frame', s2FrameGeo, matBody));
    s2Frame.position.set(s2CenterX, L.sign2Y, 0);
    animGroup.add(s2Frame);
    s2FrameGeo.dispose();

    const s2HoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(s2W + 0.04 * S, 0.026 * S, s2D + 0.05 * S, 0.008 * S, 1, 2.8));
    const s2Hood = makeMesh('sign_vert_rain_hood', s2HoodGeo, matTrim);
    s2Hood.position.set(s2CenterX, L.sign2Y + s2H * 0.5 + 0.014 * S, 0);
    animGroup.add(s2Hood);
    s2HoodGeo.dispose();

    const s2TubeGeo = makeTaperedTube(
      [[0, -s2H * 0.44, 0], [0, 0, 0], [0, s2H * 0.44, 0]],
      0.012 * S, 8, 8, { capEnds: true }
    );
    const s2Tube = makeMesh('sign_vert_neon_outer', s2TubeGeo, matNeonB, false);
    s2Tube.position.set(s2CenterX - s2W * 0.5 - 0.014 * S, L.sign2Y, 0);
    animGroup.add(s2Tube);
    s2TubeGeo.dispose();

    mountSurfaceDecal('sign_vert_decal_front', s2Frame, matSignVDecal, [s2W * 0.84, s2H * 0.88], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_vert_decal_back', s2Frame, matSignVDecal, [s2W * 0.84, s2H * 0.88], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Standard Sockets & Low-Poly Colliders
  addSocket('top_stack', animGroup, [0, L.poleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.poleH * 0.56, L.rMastMid + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lampY - L.lampH * 0.5 - 0.04 * S, L.armReachZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_pole_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.poleH * 0.5, 0],
    radius: L.rPlinth * 0.85,
    height: L.poleH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_overhang',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lampY, L.armReachZ * 0.65],
    halfExtents: [L.lampW * 0.55, L.lampH * 0.75, L.armReachZ * 0.55],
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