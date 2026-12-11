// Asset: urban_street_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center (bottom-only)
// Sculpted urban boulevard street light with fluted pedestal, cantilevered arch arm(s), recessed LED hood & street sign

export const meta = {
  id: 'urban_street_light',
  name: 'Urban Street Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'urban_signage', 'customizable_colorway'],
  sceneTags: ['city', 'urban', 'street', 'light', 'lamp', 'luminaire', 'pole', 'sidewalk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above photocell dome for small birds, beacons, or rooftop props',
    wall_mount: 'Mid-pole mounting band on -X side for banners, flower baskets, or CCTV brackets',
    vfx_light_1: 'Primary luminaire lens center for volumetric light cone or night glow VFX',
    vfx_light_2: 'Secondary luminaire lens center when twin boulevard arms are active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_graphite',
      options: ['metro_graphite', 'heritage_bronze', 'civic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasStreetSign: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Avenue Single Lamp',
      values: { colorway: 'metro_graphite', accentColor: '', poleHeight: 3.6, armCount: 1, hasStreetSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Lamp',
      values: { colorway: 'civic_cream', accentColor: '', poleHeight: 2.6, armCount: 1, hasStreetSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: { colorway: 'heritage_bronze', accentColor: '', poleHeight: 4.2, armCount: 2, hasStreetSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Amber Night Street Lamp',
      values: { colorway: 'metro_graphite', accentColor: '#FF9E2C', poleHeight: 3.8, armCount: 1, hasStreetSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bronze Twin Promenade Lamp',
      values: { colorway: 'heritage_bronze', accentColor: '#00E5FF', poleHeight: 3.2, armCount: 2, hasStreetSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'cast_iron_fire_hydrant',
    'metro_trash_bin',
    'pedestrian_traffic_signal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_graphite', 'heritage_bronze', 'civic_cream'], 'metro_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.6);
  const armCount = clampInt(options.armCount, 1, 2, 1);
  const hasStreetSign = options.hasStreetSign !== undefined ? Boolean(options.hasStreetSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, armCount, hasStreetSign, nightMode, scale: scaleVal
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
    metro_graphite:  { pole: '#38404A', dark: '#282E36', trim: '#B8C4D0', concrete: '#838A94', sign: '#235A8C', glow: '#FFF0C8', beacon: '#00E5FF' },
    heritage_bronze: { pole: '#3E4B45', dark: '#2A332F', trim: '#D4A24C', concrete: '#8A8479', sign: '#2C5E45', glow: '#FFAE42', beacon: '#FF9E2C' },
    civic_cream:     { pole: '#D9D4C7', dark: '#4A525C', trim: '#C89E52', concrete: '#91969E', sign: '#2F6FD6', glow: '#FFF4D6', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_graphite;
  const glowHex = resolveHex(accentColor, pal.glow);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);
  const plinthW = 0.44 * S;
  const plinthH = 0.11 * S;
  const pedH = 0.78 * S;
  const rPedBot = 0.145 * S;
  const rPedTop = 0.088 * S;
  const poleH = poleHeight * S;
  const rPoleBot = 0.072 * S;
  const rPoleTop = 0.048 * S;
  const finialH = 0.24 * S;
  const armStartY = poleH - 0.34 * S;
  const armReachZ = 0.92 * S;
  const armPeakY = poleH + 0.18 * S;
  const headY = poleH + 0.08 * S;
  const headW = 0.28 * S;
  const headH = 0.13 * S;
  const headD = 0.50 * S;
  const signY = Math.min(poleH * 0.66, poleH - 0.78 * S);
  const signW = 0.66 * S;
  const signH = 0.21 * S;
  const signD = 0.032 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, pedH, rPedBot, rPedTop,
    poleH, rPoleBot, rPoleTop, finialH,
    armStartY, armReachZ, armPeakY, headY, headW, headH, headD,
    signY, signW, signH, signD, armCount, hasStreetSign
  });

  const matConcrete = makeMat('mat_lamp_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matPole = makeMat('mat_lamp_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_lamp_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSignBoard = makeMat('mat_lamp_sign_board', 'secondary_trim', {
    color: pal.sign, roughness: 0.42, metalness: 0.16
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_lamp_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.18, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.12,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_graphite;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_lamp_concrete) matByName.mat_lamp_concrete.color.set(p.concrete);
    if (matByName.mat_lamp_pole) matByName.mat_lamp_pole.color.set(p.pole);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_sign_board) matByName.mat_lamp_sign_board.color.set(p.sign);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.85);
    }
    if (matByName.mat_lamp_beacon) {
      matByName.mat_lamp_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_beacon, bHex, 0.12);
      setNightEmissive(matByName.mat_lamp_beacon, bHex, 1.25);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('lamp_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, 0.036 * S, L.plinthW * 0.78, 0.012 * S, 2, L.smooth));
  const flangeMesh = markNamedPart(makeMesh('lamp_base_flange', flangeGeo, matDark));
  flangeMesh.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.028 * S, 6);
  const boltOffset = L.plinthW * 0.30;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`lamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * boltOffset, L.plinthH + 0.032 * S, sz * boltOffset);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pedY0 = L.plinthH + 0.016 * S;
  const pedProfile = [
    [0, 0],
    [L.rPedBot * 1.12, 0],
    [L.rPedBot * 1.12, 0.06 * S],
    [L.rPedBot * 1.02, 0.12 * S],
    [L.rPedBot * 0.94, L.pedH * 0.52],
    [L.rPedTop * 1.18, L.pedH * 0.78],
    [L.rPedTop * 1.24, L.pedH * 0.85],
    [L.rPedTop * 1.06, L.pedH * 0.92],
    [L.rPedTop, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 16, null, 38));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matPole));
  pedMesh.position.set(0, pedY0, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const hatchW = 0.115 * S;
  const hatchH = 0.28 * S;
  const hatchD = 0.042 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, hatchD, 0.010 * S, 2, L.smooth));
  const hatchMesh = markNamedPart(makeMesh('lamp_service_hatch', hatchGeo, matDark));
  hatchMesh.position.set(0, pedY0 + L.pedH * 0.42, -(L.rPedBot * 0.86));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const matHatchDecal = makeCanvasDecal('mat_lamp_hatch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.76, 126);
    ctx2d.lineTo(w * 0.24, 126);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2329';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, 96, w * 0.4);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('240V · SL-04', w * 0.5, 196, w - 40);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('lamp_hatch_label', hatchMesh, matHatchDecal, [hatchW * 0.78, hatchH * 0.46], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const poleY0 = pedY0 + L.pedH - 0.03 * S;
  const poleSpan = Math.max(0.8 * S, L.poleH - poleY0);
  const poleProfile = [
    [0, 0],
    [L.rPoleBot * 1.24, 0],
    [L.rPoleBot * 1.24, 0.055 * S],
    [L.rPoleBot, 0.08 * S],
    [L.rPoleBot * 0.88, poleSpan * 0.48],
    [L.rPoleTop * 1.18, poleSpan * 0.51],
    [L.rPoleTop * 1.18, poleSpan * 0.54],
    [L.rPoleTop * 1.06, poleSpan * 0.56],
    [L.rPoleTop, poleSpan],
    [0, poleSpan]
  ];
  const poleGeo = makeLatheProfile(poleProfile, 16, null, 42);
  const poleMesh = markNamedPart(makeMesh('lamp_column_shaft', poleGeo, matPole));
  poleMesh.position.set(0, poleY0, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const crownProfile = [
    [0, 0],
    [L.rPoleTop * 1.38, 0],
    [L.rPoleTop * 1.46, 0.045 * S],
    [L.rPoleTop * 1.12, 0.095 * S],
    [L.rPoleTop * 0.86, 0.145 * S],
    [L.rPoleTop * 0.94, 0.185 * S],
    [L.rPoleTop * 0.46, L.finialH * 0.92],
    [0, L.finialH]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownProfile, 16, null, 38));
  const crownMesh = markNamedPart(makeMesh('lamp_crown_finial', crownGeo, matTrim));
  crownMesh.position.set(0, L.poleH - 0.015 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const sensorRingGeo = new THREE.TorusGeometry(L.rPoleTop * 0.72, 0.010 * S, 8, 16);
  const sensorRing = makeMesh('lamp_photocell_ring', sensorRingGeo, matBeacon, false);
  sensorRing.rotation.x = Math.PI * 0.5;
  sensorRing.position.set(0, L.poleH + 0.155 * S, 0);
  animGroup.add(sensorRing);
  sensorRingGeo.dispose();

  const armCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.44, 0],
    [L.rPoleTop * 1.50, 0.04 * S],
    [L.rPoleTop * 1.50, 0.14 * S],
    [L.rPoleTop * 1.44, 0.18 * S],
    [0, 0.18 * S]
  ], 16, null, 36);
  const armCollar = markNamedPart(makeMesh('lamp_arm_collar', armCollarGeo, matTrim));
  armCollar.position.set(0, L.armStartY - 0.09 * S, 0);
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  const armDirs = L.armCount === 2 ? [1, -1] : [1];
  const headHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.026 * S, 2, L.smooth, 0.78));
  const headBayGeo = makeRecessedPanel(L.headW * 0.84, 0.048 * S, L.headD * 0.78, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '-y' });
  const ledPlateGeo = makeRoundedBox(L.headW * 0.62, 0.018 * S, L.headD * 0.58, 0.006 * S, 1, 2.2);
  const lensGeo = makeRoundedBox(L.headW * 0.68, 0.026 * S, L.headD * 0.64, 0.010 * S, 2, 2.4);
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, L.headD * 0.62, 0.005 * S, 1, 2.4));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.044 * S, 0.005 * S, 1, 2.5));

  for (let aIdx = 0; aIdx < armDirs.length; aIdx++) {
    const dz = armDirs[aIdx];
    const tag = aIdx + 1;
    const armPts = [
      [0, L.armStartY, dz * 0.01 * S],
      [0, L.armStartY + 0.16 * S, dz * (L.armReachZ * 0.22)],
      [0, L.armPeakY, dz * (L.armReachZ * 0.52)],
      [0, L.armPeakY - 0.03 * S, dz * (L.armReachZ * 0.78)],
      [0, L.headY + 0.025 * S, dz * (L.armReachZ - L.headD * 0.28)]
    ];
    const armRadii = [0.036 * S, 0.032 * S, 0.028 * S, 0.026 * S, 0.028 * S];
    const armGeo = makeTaperedTube(armPts, armRadii, 16, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`lamp_arch_arm_${tag}`, armGeo, matPole));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      `lamp_arm_brace_${tag}`,
      [0, L.armStartY - 0.24 * S, dz * (L.rPoleTop * 0.85)],
      [0, L.armPeakY - 0.04 * S, dz * (L.armReachZ * 0.44)],
      [0.016 * S, 0.013 * S],
      matDark,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );

    const scrollRing = makeMesh(`lamp_arm_scroll_${tag}`, new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16), matTrim);
    scrollRing.rotation.y = Math.PI * 0.5;
    scrollRing.position.set(0, L.armStartY - 0.02 * S, dz * 0.165 * S);
    animGroup.add(scrollRing);

    const headCenterZ = dz * L.armReachZ;
    const hoodMesh = markNamedPart(makeMesh(`lamp_luminaire_hood_${tag}`, headHoodGeo, matPole));
    hoodMesh.position.set(0, L.headY + L.headH * 0.26, headCenterZ);
    animGroup.add(hoodMesh);

    for (const fx of [-0.065 * S, 0, 0.065 * S]) {
      const fin = makeMesh(`lamp_cooling_fin_${tag}_${fx < 0 ? 'r' : fx > 0 ? 'l' : 'c'}`, finGeo, matDark);
      fin.position.set(fx, L.headY + L.headH * 0.74, headCenterZ - dz * 0.02 * S);
      animGroup.add(fin);
    }

    for (const sx of [-1, 1]) {
      const latch = makeMesh(`lamp_hood_latch_${tag}_${sx > 0 ? 'l' : 'r'}`, latchGeo, matTrim);
      latch.position.set(sx * (L.headW * 0.48), L.headY + L.headH * 0.06, headCenterZ + dz * 0.04 * S);
      animGroup.add(latch);
    }

    const bayMesh = makeMesh(`lamp_optical_bay_${tag}`, headBayGeo, matDark);
    bayMesh.position.set(0, L.headY - L.headH * 0.22, headCenterZ + dz * 0.02 * S);
    animGroup.add(bayMesh);

    const ledMesh = markNamedPart(makeMesh(`lamp_led_emitter_${tag}`, ledPlateGeo, matGlow, false));
    ledMesh.position.set(0, L.headY - L.headH * 0.26, headCenterZ + dz * 0.02 * S);
    animGroup.add(ledMesh);

    const lensMesh = markNamedPart(makeMesh(`lamp_optical_lens_${tag}`, lensGeo, matGlass, false));
    lensMesh.position.set(0, L.headY - L.headH * 0.42, headCenterZ + dz * 0.02 * S);
    animGroup.add(lensMesh);

    addSocket(`vfx_light_${tag}`, animGroup, [0, L.headY - L.headH * 0.56, headCenterZ + dz * 0.02 * S], [0, 0, 0], {
      accepts: ['vfx_status']
    });
    addCollider({
      name: `col_lamp_head_${tag}`,
      type: 'box',
      parentNode: animGroup,
      center: [0, L.headY, headCenterZ],
      halfExtents: [L.headW * 0.54, L.headH * 0.85, L.headD * 0.54],
      layer: 'prop'
    });
  }
  headHoodGeo.dispose(); headBayGeo.dispose(); ledPlateGeo.dispose(); lensGeo.dispose(); finGeo.dispose(); latchGeo.dispose();

  if (L.hasStreetSign) {
    const signCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rPoleBot * 1.18, 0],
      [L.rPoleBot * 1.24, 0.025 * S],
      [L.rPoleBot * 1.24, 0.115 * S],
      [L.rPoleBot * 1.18, 0.14 * S],
      [0, 0.14 * S]
    ], 16, null, 36);
    const signCollar = markNamedPart(makeMesh('lamp_sign_collar', signCollarGeo, matTrim));
    signCollar.position.set(0, L.signY - 0.07 * S, 0);
    animGroup.add(signCollar);
    signCollarGeo.dispose();

    const barLen = L.signW + 0.14 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.5));
    const signBar = markNamedPart(makeMesh('lamp_sign_arm', barGeo, matDark));
    signBar.position.set(L.rPoleBot * 0.8 + barLen * 0.5, L.signY + 0.03 * S, 0);
    animGroup.add(signBar);
    barGeo.dispose();

    const barTipX = L.rPoleBot * 0.8 + barLen;
    const finialTip = makeMesh('lamp_sign_bar_tip', new THREE.SphereGeometry(0.022 * S, 10, 8), matTrim);
    finialTip.position.set(barTipX + 0.010 * S, L.signY + 0.03 * S, 0);
    animGroup.add(finialTip);

    makeStrutBetween(
      'lamp_sign_brace',
      [L.rPoleBot * 0.8, L.signY - 0.20 * S, 0],
      [L.rPoleBot * 0.8 + barLen * 0.44, L.signY + 0.025 * S, 0],
      [0.012 * S, 0.010 * S],
      matDark,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const signCenterX = L.rPoleBot * 0.8 + 0.08 * S + L.signW * 0.5;
    const signCenterY = L.signY - 0.045 * S - L.signH * 0.5;
    for (const [hIdx, hx] of [[1, signCenterX - L.signW * 0.30], [2, signCenterX + L.signW * 0.30]]) {
      makeStrutBetween(
        `lamp_sign_hanger_${hIdx}`,
        [hx, L.signY + 0.025 * S, 0],
        [hx, signCenterY + L.signH * 0.46, 0],
        0.009 * S,
        matTrim,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.008 * S, 2, L.smooth));
    const signPlate = markNamedPart(makeMesh('lamp_street_sign_plate', signPlateGeo, matSignBoard));
    signPlate.position.set(signCenterX, signCenterY, 0);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    const signTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.022 * S, 0.018 * S, L.signD + 0.014 * S, 0.005 * S, 1, 2.5));
    for (const sy of [-1, 1]) {
      const sTrim = makeMesh(`lamp_sign_trim_${sy > 0 ? 'top' : 'bot'}`, signTrimGeo, matTrim);
      sTrim.position.set(signCenterX, signCenterY + sy * (L.signH * 0.5 + 0.004 * S), 0);
      animGroup.add(sTrim);
    }
    signTrimGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_lamp_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.sign;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('METRO AVE', w * 0.5, h * 0.43, w - 64);
      ctx2d.fillStyle = '#FFD27D';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('BLOCK 04 · EAST', w * 0.5, h * 0.76, w - 72);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.10 });

    mountSurfaceDecal('lamp_sign_decal_front', signPlate, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_sign_decal_back', signPlate, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.poleH + L.finialH - 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-(L.rPoleBot + 0.01 * S), L.signY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, flangeMesh, pedMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.poleH * 0.52, 0],
    radius: L.rPoleBot * 1.25,
    height: L.poleH,
    axis: 'y',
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