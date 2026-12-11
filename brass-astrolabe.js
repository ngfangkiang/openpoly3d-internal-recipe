// Asset: brass_astrolabe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted brass observatory astrolabe with stepped walnut plinth, nested rotary ecliptic/rete rings, and glowing celestial core.

export const meta = {
  id: 'brass_astrolabe',
  name: 'Brass Astrolabe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'astronomy', 'astrolabe', 'brass', 'celestial', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top suspension throne for floating constellation or telemetry label'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'obsidian_celestial', 'royal_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sphereRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStarPointers: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Observatory Astrolabe',
      values: { colorway: 'antique_brass', accentColor: '', sphereRadius: 0.36, hasHorizonRing: true, hasStarPointers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scholar Astrolabe',
      values: { colorway: 'royal_ivory', accentColor: '', sphereRadius: 0.28, hasHorizonRing: false, hasStarPointers: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Astrolabe',
      values: { colorway: 'antique_brass', accentColor: '', sphereRadius: 0.44, hasHorizonRing: true, hasStarPointers: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Night Starfinder',
      values: { colorway: 'obsidian_celestial', accentColor: '#00E5FF', sphereRadius: 0.38, hasHorizonRing: true, hasStarPointers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Meridian Ivory Edition',
      values: { colorway: 'royal_ivory', accentColor: '#FF9E2C', sphereRadius: 0.34, hasHorizonRing: false, hasStarPointers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_armillary_orrery',
    'vintage_brass_telescope',
    'celestial_star_globe',
    'antique_mariner_sextant'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'obsidian_celestial', 'royal_ivory'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sphereRadius = clamp(options.sphereRadius, 0.28, 0.44, 0.36);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const hasStarPointers = options.hasStarPointers !== undefined ? Boolean(options.hasStarPointers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sphereRadius, hasHorizonRing, hasStarPointers, nightMode, scale: S
  });

  const PALETTES = {
    antique_brass:      { brass: '#D4A24C', copper: '#B87642', bronze: '#5A4634', plinth: '#6E4726', pad: '#2C2623', glass: '#8FD3F4', glow: '#FF9E2C' },
    obsidian_celestial: { brass: '#C9A258', copper: '#8E99A8', bronze: '#323A46', plinth: '#262C36', pad: '#1B1F26', glass: '#7CE4FF', glow: '#00E5FF' },
    royal_ivory:        { brass: '#DFB256', copper: '#C8925A', bronze: '#6A5B4B', plinth: '#EAE2D2', pad: '#4A423A', glass: '#9CE0F8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rOuter = sphereRadius * S;
  const rInner = rOuter - 0.050 * S;
  const rEcliptic = rInner - 0.018 * S;
  const rEclipticIn = rEcliptic - 0.034 * S;
  const rRete = rEclipticIn - 0.016 * S;
  const rCore = Math.max(0.052 * S, rRete * 0.34);
  const rHorizonIn = rOuter + 0.064 * S;
  const rHorizonOut = rOuter + 0.118 * S;
  const footH = 0.032 * S;
  const plinthW = 0.62 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.58 * S;
  const plinthTopY = 0.024 * S + plinthH;
  const collarW = 0.38 * S;
  const collarH = 0.044 * S;
  const collarD = 0.30 * S;
  const collarTopY = plinthTopY - 0.006 * S + collarH;
  const colH = 0.20 * S;
  const colTopY = collarTopY - 0.008 * S + colH;
  const centerY = colTopY + rOuter + 0.072 * S;
  const throneTopY = centerY + rOuter + 0.155 * S;

  const L = strictLayout({
    S, rOuter, rInner, rEcliptic, rEclipticIn, rRete, rCore, rHorizonIn, rHorizonOut,
    footH, plinthW, plinthH, plinthD, plinthTopY,
    collarW, collarH, collarD, collarTopY, colH, colTopY, centerY, throneTopY
  });

  const makeCirclePts = (r, segs, reverse = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const matBrass = makeMat('mat_astro_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_astro_copper', 'primary_surface', {
    color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBronze = makeMat('mat_astro_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matPlinth = makeMat('mat_astro_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.76, metalness: 0.03
  });
  const matPad = makeMat('mat_astro_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_astro_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.10, transparent: true, opacity: 0.30,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_astro_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_astro_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191410';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#8A6732';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F2D398';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTROLABIUM · 51.5°N', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ECLIPTIC · MERIDIAN · ZENITH', w * 0.5, h * 0.72, w - 80);
  }, {
    width: 512, height: 160, roughness: 0.32, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matCompass = makeCanvasDecal('mat_astro_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r0 = i % 4 === 0 ? r * 0.64 : r * 0.78;
      ctx2d.strokeStyle = i % 4 === 0 ? '#F2D398' : '#9B7B42';
      ctx2d.lineWidth = i % 4 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.92), cy + Math.sin(a) * (r * 0.92));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.58);
    ctx2d.lineTo(cx + r * 0.12, cy);
    ctx2d.lineTo(cx, cy + r * 0.58);
    ctx2d.lineTo(cx - r * 0.12, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_astro_brass) matByName.mat_astro_brass.color.set(p.brass);
    if (matByName.mat_astro_copper) matByName.mat_astro_copper.color.set(p.copper);
    if (matByName.mat_astro_bronze) matByName.mat_astro_bronze.color.set(p.bronze);
    if (matByName.mat_astro_plinth) matByName.mat_astro_plinth.color.set(p.plinth);
    if (matByName.mat_astro_pad) matByName.mat_astro_pad.color.set(p.pad);
    if (matByName.mat_astro_glass) matByName.mat_astro_glass.color.set(p.glass);
    if (matByName.mat_astro_glow) {
      matByName.mat_astro_glow.color.set(g);
      setDayEmissive(matByName.mat_astro_glow, g, 0.30);
      setNightEmissive(matByName.mat_astro_glow, g, 1.55);
    }
    if (matByName.mat_astro_plaque_decal) {
      setDayEmissive(matByName.mat_astro_plaque_decal, g, 0.15);
      setNightEmissive(matByName.mat_astro_plaque_decal, g, 1.05);
    }
    if (matByName.mat_astro_compass_decal) {
      setDayEmissive(matByName.mat_astro_compass_decal, g, 0.14);
      setNightEmissive(matByName.mat_astro_compass_decal, g, 0.95);
    }
  });

  // 1. Stepped Plinth, Corner Feet, Front Plaque, Rear Calibration Bay & Terrace Compass
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.014 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`astrolabe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('astrolabe_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.plinthTopY - L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.016 * S, 2, roleProfile.smoothness));
  const plinthCollar = markNamedPart(makeMesh('astrolabe_plinth_collar', collarGeo, matBronze));
  plinthCollar.position.set(0, L.collarTopY - L.collarH * 0.5, 0);
  animGroup.add(plinthCollar);
  collarGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness));
  const plaqueBezel = markNamedPart(makeMesh('astrolabe_plaque_bezel', plaqueBezelGeo, matBrass));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  mountSurfaceDecal('astrolabe_plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBayGeo = makeRecessedPanel(0.30 * S, 0.088 * S, 0.034 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('astrolabe_rear_bay', rearBayGeo, matBronze));
  mountOnBounds(rearBay, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);
  rearBayGeo.dispose();

  const compassBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.012 * S], [0.050 * S, 0.022 * S], [0, 0.022 * S]
  ], 18));
  const compassBezel = markNamedPart(makeMesh('astrolabe_compass_bezel', compassBezelGeo, matBrass));
  compassBezel.position.set(0, L.plinthTopY - 0.005 * S, 0.215 * S);
  animGroup.add(compassBezel);
  compassBezelGeo.dispose();

  mountSurfaceDecal('astrolabe_compass_face', compassBezel, matCompass, [0.088 * S, 0.088 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const levelVialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness));
  const levelVial = makeMesh('astrolabe_rear_level', levelVialGeo, matBrass);
  levelVial.position.set(0, L.plinthTopY + 0.007 * S, -0.215 * S);
  animGroup.add(levelVial);
  levelVialGeo.dispose();

  // 2. Turned Pedestal Column, Curved Cradle Yoke & Trunnion Thumbscrews
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.098 * S, 0], [0.095 * S, 0.022 * S], [0.068 * S, 0.044 * S],
    [0.052 * S, 0.082 * S], [0.072 * S, 0.116 * S], [0.048 * S, 0.150 * S],
    [0.076 * S, 0.180 * S], [0.068 * S, L.colH], [0, L.colH]
  ], 20));
  const colMesh = markNamedPart(makeMesh('astrolabe_column', colGeo, matBrass));
  colMesh.position.set(0, L.collarTopY - 0.008 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const trunnionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
  ], 14));
  const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.034 * S, 0.024 * S],
    [0.034 * S, 0.038 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yokePts = [];
    const rArm = L.rOuter + 0.026 * S;
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const ang = -Math.PI * 0.5 + t * Math.PI * 0.5;
      const x = sx * (0.025 * S + Math.cos(ang) * (rArm - 0.025 * S));
      const y = (L.colTopY - 0.022 * S) * (1 - t) + (L.centerY + Math.sin(ang) * rArm * 0.42) * t;
      yokePts.push([x, i === 8 ? L.centerY : y, 0]);
    }
    yokePts[0] = [sx * 0.028 * S, L.colTopY - 0.018 * S, 0];
    yokePts[1] = [sx * (rArm * 0.34), L.colTopY - 0.004 * S, 0];
    yokePts[2] = [sx * (rArm * 0.62), L.colTopY + 0.045 * S, 0];
    yokePts[3] = [sx * (rArm * 0.84), L.colTopY + 0.13 * S, 0];
    yokePts[4] = [sx * (rArm * 0.96), L.colTopY + 0.24 * S, 0];
    yokePts[5] = [sx * (rArm * 1.01), L.centerY - 0.14 * S, 0];
    yokePts[6] = [sx * (rArm * 1.01), L.centerY - 0.06 * S, 0];
    yokePts[7] = [sx * rArm, L.centerY - 0.018 * S, 0];
    yokePts[8] = [sx * rArm, L.centerY + 0.008 * S, 0];

    const armGeo = makeTaperedTube(yokePts, [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.017 * S, 0.017 * S, 0.018 * S, 0.020 * S, 0.020 * S], 18, 10, {
      profile: 'strap', aspect: 0.72, widthHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh(`astrolabe_cradle_${tag}`, armGeo, matBronze)));
    armGeo.dispose();

    const trunnion = makeMesh(`astrolabe_trunnion_${tag}`, trunnionGeo, matBrass);
    trunnion.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    trunnion.position.set(sx * (L.rOuter + 0.032 * S), L.centerY, 0);
    animGroup.add(trunnion);

    const thumb = makeMesh(`astrolabe_thumbscrew_${tag}`, thumbGeo, matCopper);
    thumb.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    thumb.position.set(sx * (L.rOuter + 0.024 * S), L.centerY, 0);
    animGroup.add(thumb);
  }
  trunnionGeo.dispose();
  thumbGeo.dispose();

  // 3. Outer Meridian Ring (Mater), Degree Studs & Ornate Suspension Throne (Kursi)
  const meridianGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rOuter, 32, false),
    0.044 * S, 0.007 * S,
    { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rInner, 32, true)] }
  ));
  const meridianRing = markNamedPart(makeMesh('astrolabe_meridian_ring', meridianGeo, matBrass));
  meridianRing.position.set(0, L.centerY, 0);
  animGroup.add(meridianRing);
  meridianGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rStud = (L.rOuter + L.rInner) * 0.5;
    const stud = makeMesh(`astrolabe_degree_stud_${i}`, studGeo, i % 2 === 0 ? matCopper : matBronze);
    stud.position.set(Math.cos(a) * rStud, L.centerY + Math.sin(a) * rStud, 0.025 * S);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const thronePts = [
    [-0.11 * S, -0.018 * S], [0.11 * S, -0.018 * S],
    [0.088 * S, 0.026 * S], [0.056 * S, 0.048 * S],
    [0.036 * S, 0.086 * S], [0, 0.105 * S],
    [-0.036 * S, 0.086 * S], [-0.056 * S, 0.048 * S],
    [-0.088 * S, 0.026 * S]
  ];
  const throneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(thronePts, 0.038 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const throneMesh = markNamedPart(makeMesh('astrolabe_throne', throneGeo, matBrass));
  throneMesh.position.set(0, L.centerY + L.rOuter - 0.010 * S, 0);
  animGroup.add(throneMesh);
  throneGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 18);
  const shackle = markNamedPart(makeMesh('astrolabe_shackle_ring', shackleGeo, matCopper));
  shackle.position.set(0, L.centerY + L.rOuter + 0.115 * S, 0);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const finial = makeMesh('astrolabe_throne_finial', finialGeo, matGlow, false);
  finial.position.set(0, L.centerY + L.rOuter + 0.044 * S, 0.022 * S);
  animGroup.add(finial);
  finialGeo.dispose();

  // 4. Optional Horizon / Equatorial Ring & 4 Diagonal Support Struts
  if (hasHorizonRing) {
    const horizonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCirclePts(L.rHorizonOut, 32, false),
      0.028 * S, 0.005 * S,
      { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rHorizonIn, 32, true)] }
    ));
    const horizonRing = markNamedPart(makeMesh('astrolabe_horizon_ring', horizonGeo, matCopper));
    horizonRing.position.set(0, L.centerY, 0);
    animGroup.add(horizonRing);
    horizonGeo.dispose();

    const rHorMid = (L.rHorizonIn + L.rHorizonOut) * 0.5;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.046 * S, 0.008 * S, 2, roleProfile.smoothness));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const lug = makeMesh(`astrolabe_cardinal_lug_${i}`, lugGeo, matBrass);
      lug.position.set(Math.cos(a) * L.rHorizonOut, L.centerY, Math.sin(a) * L.rHorizonOut);
      animGroup.add(lug);

      const dAng = a + Math.PI * 0.25;
      const pBot = [Math.cos(dAng) * (L.collarW * 0.36), L.collarTopY - 0.006 * S, Math.sin(dAng) * (L.collarD * 0.36)];
      const pTop = [Math.cos(dAng) * rHorMid, L.centerY - 0.004 * S, Math.sin(dAng) * rHorMid];
      makeStrutBetween(`astrolabe_horizon_strut_${i}`, pBot, pTop, [0.011 * S, 0.009 * S], matBronze, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
      });
    }
    lugGeo.dispose();
  }

  // 5. Rotary Ecliptic Ring + Sighting Alidade (ring_1_pivot)
  const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_obliquity_offset', { rot: [0.22, 0.35, 0.38] });

  const eclipticGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rEcliptic, 28, false),
    0.030 * S, 0.005 * S,
    { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rEclipticIn, 28, true)] }
  ));
  ring1Offset.add(markNamedPart(makeMesh('astrolabe_ecliptic_ring', eclipticGeo, matCopper)));
  eclipticGeo.dispose();

  makeStrutBetween('astrolabe_polar_axis', [0, -L.rEclipticIn, 0], [0, L.rEclipticIn, 0], 0.008 * S, matBronze, {
    embed: 0.012 * S, radialSeg: 8, parent: ring1Offset
  });

  const alidadeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rEcliptic * 1.92, 0.026 * S, 0.014 * S, 0.004 * S, 2, roleProfile.smoothness));
  const alidadeBar = markNamedPart(makeMesh('astrolabe_alidade_bar', alidadeBarGeo, matBrass));
  alidadeBar.position.set(0, 0, 0.020 * S);
  ring1Offset.add(alidadeBar);
  alidadeBarGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.034 * S, 0.004 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const vane = makeMesh(`astrolabe_vane_${sx > 0 ? 'l' : 'r'}`, vaneGeo, matBrass);
    vane.position.set(sx * (L.rEcliptic * 0.72), 0.018 * S, 0.034 * S);
    ring1Offset.add(vane);
  }
  vaneGeo.dispose();

  // 6. Inner Rete Ring & Optional Star Pointers (ring_2_pivot)
  const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.centerY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.28, 0.18, 0] });

  const reteRingGeo = new THREE.TorusGeometry(L.rRete, 0.013 * S, 8, 28);
  ring2Offset.add(markNamedPart(makeMesh('astrolabe_rete_ring', reteRingGeo, matBrass)));
  reteRingGeo.dispose();

  const reteArcPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = -0.35 + (i / 10) * Math.PI * 1.15;
    reteArcPts.push([Math.cos(a) * L.rRete * 0.76 + 0.025 * S, Math.sin(a) * L.rRete * 0.76, 0]);
  }
  const reteArcGeo = makeTaperedTube(reteArcPts, 0.009 * S, 16, 8, { profile: 'round' });
  ring2Offset.add(makeMesh('astrolabe_rete_arc', reteArcGeo, matCopper));
  reteArcGeo.dispose();

  if (hasStarPointers) {
    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.42;
      const rTip = L.rCore + 0.042 * S;
      const rMid = (L.rRete + rTip) * 0.5;
      const ptrPts = [
        [Math.cos(a) * L.rRete, Math.sin(a) * L.rRete, 0],
        [Math.cos(a + 0.14) * rMid, Math.sin(a + 0.14) * rMid, 0.006 * S],
        [Math.cos(a) * rTip, Math.sin(a) * rTip, 0]
      ];
      const ptrGeo = makeTaperedTube(ptrPts, [0.012 * S, 0.008 * S, 0.003 * S], 10, 6, { profile: 'round' });
      ring2Offset.add(makeMesh(`astrolabe_star_ptr_${i + 1}`, ptrGeo, matBrass));
      ptrGeo.dispose();

      const gem = makeMesh(`astrolabe_star_gem_${i + 1}`, starGemGeo, matGlow, false);
      gem.position.set(Math.cos(a) * rTip, Math.sin(a) * rTip, 0);
      ring2Offset.add(gem);
    }
    starGemGeo.dispose();
  }

  // 7. Central Celestial Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));

  const coreSunGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore * 0.62, 0)));
  corePivot.add(markNamedPart(makeMesh('astrolabe_core_sun', coreSunGeo, matGlow, false)));
  coreSunGeo.dispose();

  const coreGlassGeo = new THREE.SphereGeometry(L.rCore, 16, 12);
  corePivot.add(markNamedPart(makeMesh('astrolabe_core_glass', coreGlassGeo, matGlass, false)));
  coreGlassGeo.dispose();

  const coreGimbalGeo = new THREE.TorusGeometry(L.rCore * 1.14, 0.008 * S, 8, 20);
  const coreGimbal = makeMesh('astrolabe_core_gimbal', coreGimbalGeo, matBrass);
  coreGimbal.rotation.x = Math.PI * 0.5;
  corePivot.add(coreGimbal);
  coreGimbalGeo.dispose();

  // 8. Standard Socket & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.throneTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinth, plinthCollar], {
    name: 'col_astrolabe_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([meridianRing, throneMesh], {
    name: 'col_astrolabe_sphere',
    type: 'sphere',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}