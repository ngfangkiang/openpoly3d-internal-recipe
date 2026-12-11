// Asset: cyberpunk_street_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'cyberpunk_street_lamp',
  name: 'Cyberpunk Street Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'street_signage', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'street', 'lamp', 'neon', 'luminaire', 'scifi', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown sensor perch at top of lamp mast for beacons or drones',
    wall_mount: 'Side utility clamp on mast for auxiliary cameras or banners',
    slot_1: 'Underside emitter anchor beneath primary luminaire hood for light cones or rain VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo_cyan',
      options: ['neo_tokyo_cyan', 'amber_industrial', 'synthwave_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    armLayout: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasHoloSign: {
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
      label: 'Neo-Tokyo Single Lamp',
      values: { colorway: 'neo_tokyo_cyan', accentColor: '', lampHeight: 3.4, armLayout: 'single', hasHoloSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Bollard Lamp',
      values: { colorway: 'amber_industrial', accentColor: '', lampHeight: 2.6, armLayout: 'single', hasHoloSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: { colorway: 'synthwave_magenta', accentColor: '', lampHeight: 4.2, armLayout: 'double', hasHoloSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Midnight Sector Lamp',
      values: { colorway: 'neo_tokyo_cyan', accentColor: '#00E5FF', lampHeight: 3.6, armLayout: 'single', hasHoloSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Industrial Twin Expressway Lamp',
      values: { colorway: 'amber_industrial', accentColor: '#FF9E2C', lampHeight: 3.2, armLayout: 'double', hasHoloSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyberpunk_neon_billboard',
    'cyberpunk_traffic_bollard',
    'cyberpunk_vending_kiosk',
    'cyberpunk_alley_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'amber_industrial', 'synthwave_magenta'], 'neo_tokyo_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.6, 4.2, 3.4);
  const armLayout = pick(options.armLayout, ['single', 'double'], 'single');
  const hasHoloSign = options.hasHoloSign !== undefined ? Boolean(options.hasHoloSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, armLayout, hasHoloSign, nightMode, scale: scaleVal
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
    neo_tokyo_cyan:    { body: '#364152', trim: '#596A80', dark: '#232A35', concrete: '#5A616B', accent: '#00E5FF', secondaryGlow: '#FF3B6B' },
    amber_industrial:  { body: '#474A4E', trim: '#D49A3A', dark: '#292C30', concrete: '#646668', accent: '#FF9E2C', secondaryGlow: '#00E5FF' },
    synthwave_magenta: { body: '#2E2B44', trim: '#5B4B8A', dark: '#1D1B2E', concrete: '#4F4C63', accent: '#FF3B6B', secondaryGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.16 * S;
  const rPlinth = 0.28 * S;
  const pedH = 0.56 * S;
  const pedW = 0.30 * S;
  const baseTopY = plinthH + pedH;
  const mastTopY = totalH - 0.10 * S;
  const rMastBot = 0.088 * S;
  const rMastMid = 0.068 * S;
  const rMastTop = 0.056 * S;
  const armBaseY = mastTopY - 0.34 * S;
  const armReach = 0.96 * S;
  const headY = mastTopY + 0.02 * S;
  const headW = 0.32 * S;
  const headH = 0.13 * S;
  const headD = 0.52 * S;
  const signY = Math.max(baseTopY + 0.72 * S, totalH * 0.56);
  const signW = 0.44 * S;
  const signH = 0.78 * S;
  const signD = 0.075 * S;
  const signCenterX = rMastMid + 0.14 * S + signW * 0.5;
  const boxY = baseTopY + (signY - baseTopY) * 0.48;
  const rConduit = 0.020 * S;
  const rBolt = 0.018 * S;
  const rLens = 0.045 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, pedH, pedW, baseTopY, mastTopY,
    rMastBot, rMastMid, rMastTop, armBaseY, armReach,
    headY, headW, headH, headD,
    signY, signW, signH, signD, signCenterX, boxY,
    rConduit, rBolt, rLens, smooth
  });

  const matConcrete = makeMat('mat_lamp_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78
  });
  const matDark = makeMat('mat_lamp_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_lamp_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matSubGlow = makeMat('mat_lamp_subglow', 'emissive_core', {
    color: pal.secondaryGlow, roughness: 0.18, metalness: 0.10,
    emissive: pal.secondaryGlow, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: pal.secondaryGlow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.secondaryGlow, nightEmissiveIntensity: 1.25
  });

  const matSignDecal = makeCanvasDecal('mat_lamp_sign_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: '#101622',
      primaryColor: '#1F2C44',
      accentColor: glowHex
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.secondaryGlow;
    ctx2d.fillRect(24, 28, w - 48, 38);
    ctx2d.fillStyle = '#0D121C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 09', w * 0.5, 48, w - 64);

    ctx2d.fillStyle = '#F2FAFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('NEO', w * 0.5, h * 0.36, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('LINK', w * 0.5, h * 0.52, w - 48);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.68);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.75, h * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TRANSIT HUB', w * 0.5, h * 0.88, w - 56);
  }, {
    width: 256, height: 512,
    roughness: 0.22, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_lamp_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - 6, h * 0.28);
      ctx2d.lineTo(i - 20, h * 0.28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#6C7A8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HV-440V', w * 0.5, h * 0.58, w - 24);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('GRID NODE 09', w * 0.5, h * 0.82, w - 24);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_concrete) matByName.mat_lamp_concrete.color.set(p.concrete);
    if (matByName.mat_lamp_emissive) {
      matByName.mat_lamp_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_emissive, gHex, 1.50);
    }
    if (matByName.mat_lamp_subglow) {
      matByName.mat_lamp_subglow.color.set(p.secondaryGlow);
      setDayEmissive(matByName.mat_lamp_subglow, p.secondaryGlow, 0.18);
      setNightEmissive(matByName.mat_lamp_subglow, p.secondaryGlow, 1.25);
    }
    if (matByName.mat_lamp_sign_decal) {
      setDayEmissive(matByName.mat_lamp_sign_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_lamp_sign_decal, gHex, 1.15);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.48],
    [L.rPlinth * 0.90, L.plinthH * 0.62],
    [L.rPlinth * 0.86, L.plinthH * 0.92],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 38));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth', plinthGeo, matConcrete));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.026 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.80, taperAnchor: 'bottom'
  }));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.012 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const gussetPts = [
    [-0.015 * S, 0],
    [0.095 * S, 0],
    [0.072 * S, 0.055 * S],
    [0.012 * S, L.pedH * 0.74],
    [-0.015 * S, L.pedH * 0.74]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028 * S, 6);
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.8));

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const gusset = makeMesh(`lamp_base_gusset_${i + 1}`, gussetGeo, matDark);
    gusset.rotation.y = ang;
    gusset.position.set(Math.sin(ang) * (L.pedW * 0.42), L.plinthH - 0.012 * S, Math.cos(ang) * (L.pedW * 0.42));
    animGroup.add(gusset);

    const bAng = ang + Math.PI * 0.25;
    const bx = Math.sin(bAng) * (L.rPlinth * 0.76);
    const bz = Math.cos(bAng) * (L.rPlinth * 0.76);
    const pad = makeMesh(`lamp_anchor_pad_${i + 1}`, padGeo, matDark);
    pad.position.set(bx, L.plinthH * 0.96, bz);
    pad.rotation.y = bAng;
    animGroup.add(pad);

    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(bx, L.plinthH * 0.96 + 0.018 * S, bz);
    animGroup.add(bolt);
  }
  gussetGeo.dispose(); boltGeo.dispose(); padGeo.dispose();

  const hatchGeo = makeRecessedPanel(0.16 * S, 0.26 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const hatchMesh = markNamedPart(makeMesh('lamp_service_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, L.plinthH + L.pedH * 0.46, -(L.pedW * 0.46));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const latchMesh = makeMesh('lamp_hatch_latch', latchGeo, matDark);
  latchMesh.position.set(0, L.plinthH + L.pedH * 0.56, -(L.pedW * 0.46 + 0.018 * S));
  animGroup.add(latchMesh);
  latchGeo.dispose();

  mountSurfaceDecal('lamp_front_hazard_plate', pedMesh, matHazardDecal, [0.13 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const mastCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.pedW * 0.48, 0],
    [L.pedW * 0.46, 0.055 * S],
    [L.rMastBot * 1.32, 0.09 * S],
    [L.rMastBot * 1.24, 0.14 * S],
    [0, 0.14 * S]
  ], lodSeg(14, 10), null, 34));
  const mastCollar = markNamedPart(makeMesh('lamp_pedestal_collar', mastCollarGeo, matDark));
  mastCollar.position.set(0, L.baseTopY - 0.024 * S, 0);
  animGroup.add(mastCollar);
  mastCollarGeo.dispose();

  const mastProfile = [
    [0, L.baseTopY - 0.02 * S],
    [L.rMastBot, L.baseTopY - 0.02 * S],
    [L.rMastBot * 0.96, L.baseTopY + (L.mastTopY - L.baseTopY) * 0.30],
    [L.rMastMid * 1.18, L.baseTopY + (L.mastTopY - L.baseTopY) * 0.32],
    [L.rMastMid * 1.18, L.baseTopY + (L.mastTopY - L.baseTopY) * 0.36],
    [L.rMastMid, L.baseTopY + (L.mastTopY - L.baseTopY) * 0.38],
    [L.rMastMid * 0.95, L.armBaseY - 0.06 * S],
    [L.rMastTop * 1.32, L.armBaseY - 0.03 * S],
    [L.rMastTop * 1.32, L.armBaseY + 0.09 * S],
    [L.rMastTop, L.armBaseY + 0.12 * S],
    [L.rMastTop * 0.92, L.mastTopY - 0.03 * S],
    [L.rMastTop * 1.22, L.mastTopY],
    [L.rMastTop * 1.10, L.mastTopY + 0.045 * S],
    [0, L.mastTopY + 0.055 * S]
  ];
  const mastGeo = bakeConvexEdgeHighlight(makeLatheProfile(mastProfile, lodSeg(14, 10), null, 32));
  const mastMesh = markNamedPart(makeMesh('lamp_main_mast', mastGeo, matBody));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.94, 0.038 * S],
    [L.rLens * 0.55, 0.068 * S],
    [0, 0.078 * S]
  ], lodSeg(12, 8), null, 28);
  const beaconMesh = markNamedPart(makeMesh('lamp_crown_beacon', beaconGeo, matSubGlow, false));
  beaconMesh.position.set(0, L.mastTopY + 0.045 * S, 0);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const stripH = (L.armBaseY - L.baseTopY) * 0.52;
  const stripY = L.baseTopY + (L.armBaseY - L.baseTopY) * 0.48;
  const stripGeo = makeRoundedBox(0.016 * S, stripH, 0.022 * S, 0.004 * S, 1, 2.4);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const strip = makeMesh(`lamp_mast_glow_strip_${sTag}`, stripGeo, matEmissive, false);
    strip.position.set(sx * (L.rMastMid + 0.002 * S), stripY, 0);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  const conduitPts = [
    [0, L.baseTopY - 0.02 * S, -(L.rMastBot + L.rConduit * 0.7)],
    [0, L.boxY, -(L.rMastMid + L.rConduit * 1.35)],
    [0, L.armBaseY - 0.02 * S, -(L.rMastTop + L.rConduit * 1.25)],
    [0, L.armBaseY + 0.06 * S, -(L.rMastTop * 0.65)]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, lodSeg(14, 10), 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('lamp_rear_conduit', conduitGeo, matDark));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = new THREE.TorusGeometry(L.rMastMid + 0.016 * S, 0.011 * S, 6, 14);
  for (const [cIdx, cy] of [[1, L.baseTopY + 0.42 * S], [2, L.signY - 0.34 * S], [3, L.armBaseY - 0.24 * S]]) {
    const clampRing = makeMesh(`lamp_conduit_clamp_${cIdx}`, clampGeo, matTrim);
    clampRing.rotation.x = Math.PI * 0.5;
    clampRing.position.set(0, cy, 0);
    animGroup.add(clampRing);
  }
  clampGeo.dispose();

  const boxW = 0.20 * S;
  const boxH = 0.28 * S;
  const boxD = 0.14 * S;
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.018 * S, { segments: 2, smoothness: L.smooth }));
  const jBoxMesh = markNamedPart(makeMesh('lamp_junction_box', jBoxGeo, matBody));
  jBoxMesh.position.set(0, L.boxY, -(L.rMastMid + boxD * 0.46));
  animGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const jFaceGeo = makeRecessedPanel(boxW * 0.78, boxH * 0.74, 0.024 * S, 0.016 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const jFaceMesh = makeMesh('lamp_junction_panel', jFaceGeo, matDark);
  jFaceMesh.position.set(0, L.boxY, -(L.rMastMid + boxD * 0.94));
  animGroup.add(jFaceMesh);
  jFaceGeo.dispose();

  const jLedGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const jLed = makeMesh('lamp_junction_led', jLedGeo, matSubGlow, false);
  jLed.position.set(0, L.boxY + boxH * 0.20, -(L.rMastMid + boxD * 0.96));
  animGroup.add(jLed);
  jLedGeo.dispose();

  const antGeo = makeTaperedTube([[0, 0, 0], [0, 0.24 * S, -0.02 * S]], [0.009 * S, 0.004 * S], 6, 6, { capEnds: true });
  for (const [aTag, ax] of [['l', 0.055 * S], ['r', -0.055 * S]]) {
    const ant = makeMesh(`lamp_comms_antenna_${aTag}`, antGeo, matDark);
    ant.position.set(ax, L.boxY + boxH * 0.46, -(L.rMastMid + boxD * 0.48));
    animGroup.add(ant);
  }
  antGeo.dispose();

  const armDirections = armLayout === 'double' ? [['front', 1], ['rear', -1]] : [['front', 1]];
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.024 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.82, taperAnchor: 'bottom'
  }));
  const bayGeo = makeRecessedPanel(L.headW * 0.80, 0.036 * S, L.headD * 0.78, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '-y' });
  const emitterGeo = makeRoundedBox(L.headW * 0.66, 0.016 * S, L.headD * 0.64, 0.006 * S, 1, 2.2);
  const lensGeo = makeRoundedBox(L.headW * 0.72, 0.012 * S, L.headD * 0.70, 0.005 * S, 1, 2.2);
  const headAccentGeo = makeRoundedBox(0.014 * S, 0.022 * S, L.headD * 0.70, 0.004 * S, 1, 2.2);

  for (const [dirTag, dz] of armDirections) {
    const boomPts = [
      [0, L.armBaseY + 0.04 * S, dz * (L.rMastTop * 0.5)],
      [0, L.armBaseY + 0.26 * S, dz * (L.armReach * 0.28)],
      [0, L.headY + 0.03 * S, dz * (L.armReach * 0.68)],
      [0, L.headY + 0.01 * S, dz * (L.armReach - L.headD * 0.35)]
    ];
    const boomGeo = bakeConvexEdgeHighlight(makeTaperedTube(boomPts, [0.052 * S, 0.044 * S, 0.038 * S, 0.034 * S], lodSeg(14, 10), 8, {
      profile: 'rect', aspect: 1.25, capEnds: true
    }));
    const boomMesh = markNamedPart(makeMesh(`lamp_arm_boom_${dirTag}`, boomGeo, matBody));
    animGroup.add(boomMesh);
    boomGeo.dispose();

    makeStrutBetween(
      `lamp_arm_strut_${dirTag}`,
      [0, L.armBaseY - 0.22 * S, dz * (L.rMastTop * 0.7)],
      [0, L.headY - 0.01 * S, dz * (L.armReach * 0.56)],
      [0.020 * S, 0.016 * S],
      matDark,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const hood = markNamedPart(makeMesh(`lamp_luminaire_hood_${dirTag}`, hoodGeo, matBody));
    hood.position.set(0, L.headY, dz * L.armReach);
    animGroup.add(hood);

    const bay = makeMesh(`lamp_luminaire_bay_${dirTag}`, bayGeo, matDark);
    bay.position.set(0, L.headY - L.headH * 0.52, dz * L.armReach);
    animGroup.add(bay);

    const emitter = markNamedPart(makeMesh(`lamp_luminaire_emitter_${dirTag}`, emitterGeo, matEmissive, false));
    emitter.position.set(0, L.headY - L.headH * 0.52, dz * L.armReach);
    animGroup.add(emitter);

    const lens = makeMesh(`lamp_luminaire_lens_${dirTag}`, lensGeo, matGlass, false);
    lens.position.set(0, L.headY - L.headH * 0.62, dz * L.armReach);
    animGroup.add(lens);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const sideGlow = makeMesh(`lamp_head_accent_${dirTag}_${sTag}`, headAccentGeo, matEmissive, false);
      sideGlow.position.set(sx * (L.headW * 0.48), L.headY, dz * L.armReach);
      animGroup.add(sideGlow);
    }

    for (let f = -2; f <= 2; f++) {
      const fin = makeMesh(`lamp_head_fin_${dirTag}_${f + 3}`, finGeo, matTrim);
      fin.position.set(0, L.headY + L.headH * 0.52, dz * L.armReach + f * 0.072 * S);
      animGroup.add(fin);
    }
  }
  finGeo.dispose(); hoodGeo.dispose(); bayGeo.dispose();
  emitterGeo.dispose(); lensGeo.dispose(); headAccentGeo.dispose();

  if (hasHoloSign) {
    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.016 * S, {
      segments: 2, smoothness: L.smooth
    }));
    const signFrame = markNamedPart(makeMesh('lamp_holo_sign_frame', signFrameGeo, matDark));
    signFrame.position.set(L.signCenterX, L.signY, 0);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    for (const [bTag, dy] of [['top', L.signH * 0.34], ['bot', -L.signH * 0.34]]) {
      makeStrutBetween(
        `lamp_sign_bracket_${bTag}`,
        [L.rMastMid * 0.6, L.signY + dy, 0],
        [L.signCenterX - L.signW * 0.44, L.signY + dy, 0],
        [0.018 * S, 0.016 * S],
        matTrim,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const railGeo = makeRoundedBox(L.signW + 0.026 * S, 0.024 * S, L.signD + 0.018 * S, 0.006 * S, 1, 2.4);
    const tubeGeo = makeRoundedBox(L.signW * 0.84, 0.016 * S, L.signD + 0.024 * S, 0.005 * S, 1, 2.2);
    for (const [eTag, sy] of [['top', 1], ['bot', -1]]) {
      const rail = makeMesh(`lamp_sign_cap_${eTag}`, railGeo, matTrim);
      rail.position.set(L.signCenterX, L.signY + sy * (L.signH * 0.5 + 0.004 * S), 0);
      animGroup.add(rail);

      const neonBar = makeMesh(`lamp_sign_neon_${eTag}`, tubeGeo, matSubGlow, false);
      neonBar.position.set(L.signCenterX, L.signY + sy * (L.signH * 0.5 + 0.022 * S), 0);
      animGroup.add(neonBar);
    }
    railGeo.dispose(); tubeGeo.dispose();

    mountSurfaceDecal('lamp_holo_sign_front', signFrame, matSignDecal, [L.signW * 0.86, L.signH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_holo_sign_rear', signFrame, matSignDecal, [L.signW * 0.86, L.signH * 0.88], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.mastTopY + 0.125 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-(L.rMastMid + 0.01 * S), L.signY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.headY - L.headH * 0.68, L.armReach], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, mastMesh], {
    name: 'col_lamp_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_envelope',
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