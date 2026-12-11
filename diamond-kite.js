// Asset: diamond_kite | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Grounded stylized festival diamond kite on a wooden winding spool cradle with exposed bamboo cross-spars, 4-panel dihedral sail, bridle rigging, and skinned ribbon tail.

export const meta = {
  id: 'diamond_kite',
  name: 'Diamond Kite',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wind_sway_prop', 'festival_accent', 'customizable_colorway'],
  sceneTags: ['kite', 'outdoor', 'camping', 'festival', 'toy', 'wind', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top bamboo spine finial mount for small pennants or status VFX',
    interior_socket: 'Center wooden cradle tray next to the winding spool for small outdoor pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_crimson',
      options: ['festival_crimson', 'sky_azure', 'meadow_sunburst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kiteSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.70,
      max: 1.20,
      step: 0.05
    },
    hasTailBows: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWingStreamers: {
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
      label: 'Festival Crimson Kite',
      values: { colorway: 'festival_crimson', accentColor: '', kiteSpan: 0.92, hasTailBows: true, hasWingStreamers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Breezy Kite',
      values: { colorway: 'sky_azure', accentColor: '', kiteSpan: 0.70, hasTailBows: false, hasWingStreamers: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sunburst Kite',
      values: { colorway: 'meadow_sunburst', accentColor: '', kiteSpan: 1.20, hasTailBows: true, hasWingStreamers: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Starlight Lantern Kite',
      values: { colorway: 'sky_azure', accentColor: '#00E5FF', kiteSpan: 0.95, hasTailBows: true, hasWingStreamers: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Streamer Kite',
      values: { colorway: 'meadow_sunburst', accentColor: '#FF9E2C', kiteSpan: 1.05, hasTailBows: false, hasWingStreamers: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_kite_spool',
    'picnic_blanket_basket',
    'camping_windsock_pole',
    'festival_paper_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_crimson', 'sky_azure', 'meadow_sunburst'], 'festival_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kiteSpan = clamp(options.kiteSpan, 0.70, 1.20, 0.92);
  const hasTailBows = options.hasTailBows !== undefined ? Boolean(options.hasTailBows) : true;
  const hasWingStreamers = options.hasWingStreamers !== undefined ? Boolean(options.hasWingStreamers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kiteSpan, hasTailBows, hasWingStreamers, nightMode, scale: scaleVal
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
    festival_crimson: {
      sailA: '#C93B4B',
      sailB: '#FFF4DE',
      bamboo: '#C89B54',
      wood: '#8D5B34',
      twine: '#E4D2B0',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    sky_azure: {
      sailA: '#2F6FD6',
      sailB: '#F2F7FF',
      bamboo: '#C69D5E',
      wood: '#7A5030',
      twine: '#DDD0B8',
      brass: '#D8AB54',
      glow: '#00E5FF'
    },
    meadow_sunburst: {
      sailA: '#E5922E',
      sailB: '#3B8C5A',
      bamboo: '#B88944',
      wood: '#7E4E2B',
      twine: '#E8D8B8',
      brass: '#D4A24C',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = kiteSpan * 0.5 * S;
  const kiteH = kiteSpan * 1.24 * S;
  const crossY = kiteH * 0.62;
  const dihedralZ = 0.056 * S;
  const dihedralAng = Math.atan2(dihedralZ, halfSpan);
  const cradleW = 0.34 * S;
  const cradleH = 0.052 * S;
  const cradleD = 0.36 * S;
  const rSpool = 0.095 * S;
  const rDrum = 0.056 * S;
  const spoolDrumW = 0.14 * S;
  const spoolZ = 0.075 * S;
  const spoolCenterY = cradleH + rSpool + 0.016 * S;
  const kiteBaseZ = -0.095 * S;
  const kitePivotY = cradleH + 0.048 * S;
  const kitePitchRad = -0.14;
  const rSpine = 0.014 * S;
  const rSpar = 0.012 * S;
  const rBadge = 0.078 * S;
  const rBridle = 0.022 * S;
  const bridleLocalY = crossY - 0.06 * S;
  const bridleLocalZ = 0.23 * S;

  const L = strictLayout({
    S, halfSpan, kiteH, crossY, dihedralZ, dihedralAng,
    cradleW, cradleH, cradleD, rSpool, rDrum, spoolDrumW, spoolZ, spoolCenterY,
    kiteBaseZ, kitePivotY, kitePitchRad, rSpine, rSpar, rBadge, rBridle,
    bridleLocalY, bridleLocalZ, hasTailBows, hasWingStreamers
  });

  const matSailA = makeMat('mat_kite_sail_a', 'primary_surface', {
    color: pal.sailA, roughness: 0.60, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matSailB = makeMat('mat_kite_sail_b', 'cloth_accent', {
    color: pal.sailB, roughness: 0.66, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matBamboo = makeMat('mat_kite_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.40
  });
  const matWood = makeMat('mat_kite_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTwine = makeMat('mat_kite_twine', 'secondary_trim', {
    color: pal.twine, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.45
  });
  const matBrass = makeMat('mat_kite_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_kite_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_kite_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -rOuter * 0.72);
      ctx2d.lineTo(rOuter * 0.16, -rOuter * 0.24);
      ctx2d.lineTo(-rOuter * 0.16, -rOuter * 0.24);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.26, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.44, metalness: 0.08,
    clipCircle: true,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kite_sail_a) matByName.mat_kite_sail_a.color.set(p.sailA);
    if (matByName.mat_kite_sail_b) matByName.mat_kite_sail_b.color.set(p.sailB);
    if (matByName.mat_kite_bamboo) matByName.mat_kite_bamboo.color.set(p.bamboo);
    if (matByName.mat_kite_wood) matByName.mat_kite_wood.color.set(p.wood);
    if (matByName.mat_kite_twine) matByName.mat_kite_twine.color.set(p.twine);
    if (matByName.mat_kite_brass) matByName.mat_kite_brass.color.set(p.brass);
    if (matByName.mat_kite_glow) {
      matByName.mat_kite_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kite_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_kite_glow, gHex, 1.35);
    }
    if (matByName.mat_kite_crest_decal) {
      setDayEmissive(matByName.mat_kite_crest_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_kite_crest_decal, gHex, 0.28);
    }
  });

  // ---- 1. Grounded Wooden Cradle & Winding Spool ----
  const cradleGeo = makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.014 * S, 2, 2.35, 0.94);
  const cradleBase = markNamedPart(makeMesh('kite_cradle_base', cradleGeo, matWood));
  cradleBase.position.set(0, L.cradleH * 0.5, 0);
  animGroup.add(cradleBase);
  cradleGeo.dispose();

  const cheekH = L.rSpool + 0.036 * S;
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.052 * S, 0],
      [0.052 * S, 0],
      [0.036 * S, cheekH],
      [-0.036 * S, cheekH]
    ],
    0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`kite_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sx * (L.spoolDrumW * 0.5 + 0.032 * S), L.cradleH - 0.012 * S, L.spoolZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.038 * S, 0.022 * S],
    [0.028 * S, 0.056 * S],
    [0.032 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 16);
  const spineCollar = markNamedPart(makeMesh('kite_spine_collar', collarGeo, matBrass));
  spineCollar.position.set(0, L.cradleH - 0.012 * S, L.kiteBaseZ);
  spineCollar.rotation.x = L.kitePitchRad;
  animGroup.add(spineCollar);
  collarGeo.dispose();

  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.spoolCenterY, L.spoolZ], {
    role: 'reel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const drumPts = [[0, -L.spoolDrumW * 0.5]];
  const ridgeCount = 7;
  for (let i = 0; i <= ridgeCount; i++) {
    const y = -L.spoolDrumW * 0.5 + (i / ridgeCount) * L.spoolDrumW;
    drumPts.push([L.rDrum * (i % 2 === 0 ? 1.0 : 0.93), y]);
  }
  drumPts.push([0, L.spoolDrumW * 0.5]);
  const drumGeo = makeLatheProfile(drumPts, 18);
  const spoolDrum = markNamedPart(makeMesh('kite_spool_drum', drumGeo, matTwine));
  spoolDrum.rotation.z = -Math.PI * 0.5;
  spoolPivot.add(spoolDrum);
  drumGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rSpool * 0.96, -0.011 * S],
    [L.rSpool, -0.005 * S],
    [L.rSpool, 0.005 * S],
    [L.rSpool * 0.96, 0.011 * S],
    [0, 0.011 * S]
  ], 22);
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.018 * S, 0.024 * S],
    [0.022 * S, 0.056 * S],
    [0.014 * S, 0.072 * S],
    [0, 0.074 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const flange = makeMesh(`kite_spool_flange_${sideTag}`, flangeGeo, matWood);
    flange.rotation.z = -Math.PI * 0.5;
    flange.position.set(sx * (L.spoolDrumW * 0.5 + 0.008 * S), 0, 0);
    spoolPivot.add(flange);

    for (let ri = 0; ri < 4; ri++) {
      const a = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rv = makeMesh(`kite_spool_rivet_${sideTag}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(
        sx * (L.spoolDrumW * 0.5 + 0.018 * S),
        Math.cos(a) * L.rSpool * 0.72,
        Math.sin(a) * L.rSpool * 0.72
      );
      spoolPivot.add(rv);
    }

    const handle = makeMesh(`kite_spool_handle_${sideTag}`, handleGeo, matBrass);
    handle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    handle.position.set(sx * (L.spoolDrumW * 0.5 + 0.036 * S), 0, 0);
    spoolPivot.add(handle);
  }
  flangeGeo.dispose();
  rivetGeo.dispose();
  handleGeo.dispose();

  const axleMesh = makeMesh(
    'kite_spool_axle',
    new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.spoolDrumW + 0.095 * S, 12),
    matBrass
  );
  axleMesh.rotation.z = Math.PI * 0.5;
  spoolPivot.add(axleMesh);

  // ---- 2. Kite Sway Pivot & Offset ----
  const kitePivot = markNamedPart(mountPivotAtLocal('kite_sway_pivot', animGroup, [0, L.kitePivotY, L.kiteBaseZ], {
    role: 'wind_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-18, 18], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
  }));
  const kiteOffset = makeOffsetGroup(kitePivot, 'kite_pitch_offset', { rot: [L.kitePitchRad, 0, 0] });

  // ---- 3. Bamboo Cross-Frame (Back 3/4 Artisan Detail) ----
  const spineZ = -0.014 * S;
  const spineGeo = makeTaperedTube(
    [
      [0, -0.035 * S, spineZ],
      [0, L.crossY * 0.5, spineZ],
      [0, L.crossY, spineZ],
      [0, L.kiteH + 0.025 * S, spineZ]
    ],
    [L.rSpine * 1.12, L.rSpine, L.rSpine, L.rSpine * 0.85],
    14, 10
  );
  const spineMesh = markNamedPart(makeMesh('kite_bamboo_spine', spineGeo, matBamboo));
  kiteOffset.add(spineMesh);
  spineGeo.dispose();

  const sparGeo = makeTaperedTube(
    [
      [-L.halfSpan - 0.018 * S, L.crossY, -L.dihedralZ + spineZ],
      [-L.halfSpan * 0.45, L.crossY, -L.dihedralZ * 0.35 + spineZ],
      [0, L.crossY, spineZ + 0.004 * S],
      [L.halfSpan * 0.45, L.crossY, -L.dihedralZ * 0.35 + spineZ],
      [L.halfSpan + 0.018 * S, L.crossY, -L.dihedralZ + spineZ]
    ],
    [L.rSpar * 0.82, L.rSpar, L.rSpar * 1.08, L.rSpar, L.rSpar * 0.82],
    16, 10
  );
  const sparMesh = markNamedPart(makeMesh('kite_bamboo_spar', sparGeo, matBamboo));
  kiteOffset.add(sparMesh);
  sparGeo.dispose();

  const nodeRingGeo = new THREE.TorusGeometry(L.rSpine * 1.15, 0.0045 * S, 6, 12);
  for (const [ni, ny] of [[1, L.kiteH * 0.25], [2, L.kiteH * 0.48], [3, L.kiteH * 0.80]]) {
    const ring = makeMesh(`kite_spine_node_${ni}`, nodeRingGeo, matWood);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ny, spineZ);
    kiteOffset.add(ring);
  }
  nodeRingGeo.dispose();

  const lashGeo = new THREE.TorusGeometry(L.rSpine * 1.65, 0.0065 * S, 8, 14);
  for (const [li, rx, ry] of [[1, 0, Math.PI * 0.25], [2, 0, -Math.PI * 0.25]]) {
    const lash = makeMesh(`kite_center_lashing_${li}`, lashGeo, matTwine);
    lash.position.set(0, L.crossY, spineZ + 0.002 * S);
    lash.rotation.set(rx, ry, Math.PI * 0.25);
    kiteOffset.add(lash);
  }
  lashGeo.dispose();

  const bowString = makeStrutBetween(
    'kite_rear_bow_string',
    [-L.halfSpan, L.crossY, -L.dihedralZ + spineZ - 0.004 * S],
    [L.halfSpan, L.crossY, -L.dihedralZ + spineZ - 0.004 * S],
    0.0038 * S, matTwine, { embed: 0.015 * S, radialSeg: 6, parent: kiteOffset }
  );
  bowString.castShadow = false;

  // ---- 4. Four-Panel Dihedral Diamond Sail (Zero Z-Fighting) ----
  const gap = 0.006 * S;
  const sailThick = 0.011 * S;
  const panelSpanX = Math.hypot(L.halfSpan, L.dihedralZ);

  const topLeftPts = [[gap, L.crossY + gap], [panelSpanX - gap, L.crossY + gap], [gap, L.kiteH - gap]];
  const botLeftPts = [[gap, L.crossY - gap], [panelSpanX - gap, L.crossY - gap], [gap, gap * 2.2]];
  const topRightPts = [[-gap, L.crossY + gap], [-panelSpanX + gap, L.crossY + gap], [-gap, L.kiteH - gap]];
  const botRightPts = [[-gap, L.crossY - gap], [-panelSpanX + gap, L.crossY - gap], [-gap, gap * 2.2]];

  const sailOpts = { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 };
  const sailConfigs = [
    { name: 'kite_sail_tl', pts: topLeftPts, mat: matSailA, rotY: L.dihedralAng },
    { name: 'kite_sail_tr', pts: topRightPts, mat: matSailB, rotY: -L.dihedralAng },
    { name: 'kite_sail_bl', pts: botLeftPts, mat: matSailB, rotY: L.dihedralAng },
    { name: 'kite_sail_br', pts: botRightPts, mat: matSailA, rotY: -L.dihedralAng }
  ];
  for (const cfg of sailConfigs) {
    const pGeo = makeBeveledExtrude(cfg.pts, sailThick, 0.003 * S, sailOpts);
    const pMesh = markNamedPart(makeMesh(cfg.name, pGeo, cfg.mat));
    pMesh.rotation.y = cfg.rotY;
    kiteOffset.add(pMesh);
    pGeo.dispose();
  }

  const cornerTop = [0, L.kiteH, 0];
  const cornerBot = [0, 0, 0];
  const cornerL = [L.halfSpan, L.crossY, -L.dihedralZ];
  const cornerR = [-L.halfSpan, L.crossY, -L.dihedralZ];

  const edgePairs = [
    ['kite_edge_tl', cornerTop, cornerL],
    ['kite_edge_tr', cornerTop, cornerR],
    ['kite_edge_bl', cornerBot, cornerL],
    ['kite_edge_br', cornerBot, cornerR]
  ];
  for (const [eName, pA, pB] of edgePairs) {
    makeStrutBetween(eName, pA, pB, 0.0065 * S, matTwine, { embed: 0.012 * S, radialSeg: 8, parent: kiteOffset });
  }

  const ferruleGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.019 * S, -0.022 * S],
    [0.022 * S, 0],
    [0.016 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 12);
  const ferrules = [
    ['kite_ferrule_top', cornerTop, [0, 0, 0]],
    ['kite_ferrule_bot', cornerBot, [Math.PI, 0, 0]],
    ['kite_ferrule_l', cornerL, [0, 0, -Math.PI * 0.5]],
    ['kite_ferrule_r', cornerR, [0, 0, Math.PI * 0.5]]
  ];
  for (const [fName, fPos, fRot] of ferrules) {
    const fMesh = makeMesh(fName, ferruleGeo, matBrass);
    fMesh.position.set(fPos[0], fPos[1], fPos[2]);
    fMesh.rotation.set(fRot[0], fRot[1], fRot[2]);
    kiteOffset.add(fMesh);
  }
  ferruleGeo.dispose();

  // ---- 5. Front Medallion Crest, Glowing Core & Festival Finial Lantern ----
  const badgeGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBadge, -0.008 * S],
    [L.rBadge * 1.04, 0],
    [L.rBadge * 0.94, 0.009 * S],
    [0, 0.009 * S]
  ], 20);
  const crestBadge = markNamedPart(makeMesh('kite_crest_badge', badgeGeo, matBrass));
  crestBadge.rotation.x = Math.PI * 0.5;
  crestBadge.position.set(0, L.crossY, 0.016 * S);
  kiteOffset.add(crestBadge);
  badgeGeo.dispose();

  mountSurfaceDecal('kite_crest_emblem', crestBadge, matCrestDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: kiteOffset
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', kiteOffset, [0, L.kiteH + 0.052 * S, 0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const lanternCore = makeMesh('kite_finial_lantern', lanternGeo, matGlow, false);
  lanternCore.scale.set(0.85, 1.25, 0.85);
  corePivot.add(lanternCore);
  lanternGeo.dispose();

  const lanternCap = makeMesh('kite_finial_cap', new THREE.CylinderGeometry(0.016 * S, 0.022 * S, 0.014 * S, 8), matBrass);
  lanternCap.position.set(0, -0.036 * S, 0);
  corePivot.add(lanternCap);

  // ---- 6. Front V-Bridle & Taut Flight Line to Spool ----
  const bridleRing = markNamedPart(makeMesh(
    'kite_bridle_ring',
    new THREE.TorusGeometry(L.rBridle, 0.0055 * S, 8, 16),
    matBrass
  ));
  bridleRing.position.set(0, L.bridleLocalY, L.bridleLocalZ);
  bridleRing.rotation.y = Math.PI * 0.5;
  kiteOffset.add(bridleRing);

  const bridleAnchors = [
    ['kite_bridle_top', [0, L.kiteH * 0.84, 0.008 * S]],
    ['kite_bridle_mid', [0, L.crossY, 0.016 * S]],
    ['kite_bridle_bot', [0, L.kiteH * 0.24, 0.008 * S]]
  ];
  for (const [bName, bStart] of bridleAnchors) {
    makeStrutBetween(bName, bStart, [0, L.bridleLocalY, L.bridleLocalZ], 0.0042 * S, matTwine, {
      embed: 0.012 * S, radialSeg: 6, parent: kiteOffset
    });
  }

  const cosP = Math.cos(L.kitePitchRad);
  const sinP = Math.sin(L.kitePitchRad);
  const bridleWorldY = L.kitePivotY + L.bridleLocalY * cosP - L.bridleLocalZ * sinP;
  const bridleWorldZ = L.kiteBaseZ + L.bridleLocalY * sinP + L.bridleLocalZ * cosP;
  makeStrutBetween(
    'kite_flight_line',
    [0, L.spoolCenterY + L.rDrum * 0.85, L.spoolZ],
    [0, bridleWorldY, bridleWorldZ],
    0.0048 * S, matTwine, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  // ---- 7. Skinned Flowing Ribbon Tail & Optional Bow Ties ----
  const tailPts = [
    [0, 0.025 * S, -0.014 * S],
    [0.045 * S, 0.032 * S, -0.18 * S],
    [-0.065 * S, 0.045 * S, -0.38 * S],
    [0.055 * S, 0.036 * S, -0.58 * S],
    [-0.030 * S, 0.028 * S, -0.76 * S]
  ];
  const tailRadii = [0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S, 0.007 * S];
  const tailRig = makeSkinnedTube('kite_tail_ribbon', tailPts, tailRadii, matSailB, {
    boneCount: 4,
    bonePrefix: 'tail',
    parent: kiteOffset,
    pinRoot: true,
    ignoreGroundAlign: true,
    profile: 'ribbon',
    aspect: 2.6,
    normalHint: [0, 1, 0],
    tubularSeg: 20,
    radialSeg: 8
  });

  if (L.hasTailBows && tailRig && tailRig.bones && tailRig.bones.length >= 4) {
    const bowWingGeo = makeBeveledExtrude(
      [[0, 0], [0.052 * S, 0.024 * S], [0.048 * S, -0.024 * S]],
      0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const bowKnotGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.2);

    const bowHosts = [
      { bone: tailRig.bones[1], pos: [0, 0, 0], mat: matSailA },
      { bone: tailRig.bones[2], pos: [0, 0, 0], mat: matGlow },
      { bone: tailRig.bones[3], pos: [0, 0, 0], mat: matSailA },
      { bone: tailRig.tipBone, pos: tailRig.tipLocalPos, mat: matSailA }
    ];
    for (const [bi, bh] of bowHosts.entries()) {
      const idx = bi + 1;
      const bowHost = makeOffsetGroup(bh.bone, `kite_tail_bow_host_${idx}`, {
        pos: bh.pos,
        rot: [0.12 * (idx % 2 === 0 ? 1 : -1), (rand() - 0.5) * 0.25, 0]
      });
      const knot = makeMesh(`kite_tail_bow_knot_${idx}`, bowKnotGeo, matBrass);
      bowHost.add(knot);
      for (const sx of [-1, 1]) {
        const wing = makeMesh(`kite_tail_bow_wing_${idx}_${sx > 0 ? 'l' : 'r'}`, bowWingGeo, bh.mat);
        wing.scale.x = sx > 0 ? 1 : 1;
        if (sx < 0) wing.rotation.y = Math.PI;
        bowHost.add(wing);
      }
    }
    bowWingGeo.dispose();
    bowKnotGeo.dispose();
  }

  // ---- 8. Optional Wingtip Streamers & Brass Bells ----
  if (L.hasWingStreamers) {
    const bellGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.016 * S, -0.016 * S],
      [0.014 * S, 0.004 * S],
      [0.008 * S, 0.016 * S],
      [0, 0.018 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tipX = sx * L.halfSpan;
      const tipY = L.crossY;
      const tipZ = -L.dihedralZ;
      const swayX = sx * 0.032 * S + (rand() - 0.5) * 0.018 * S;

      const bell = makeMesh(`kite_wing_bell_${sideTag}`, bellGeo, matBrass);
      bell.position.set(tipX, tipY - 0.022 * S, tipZ);
      kiteOffset.add(bell);

      const streamGeo = makeTaperedTube(
        [
          [tipX, tipY - 0.026 * S, tipZ],
          [tipX + swayX, tipY - 0.16 * S, tipZ - 0.055 * S],
          [tipX - swayX * 0.4, tipY - 0.31 * S, tipZ - 0.12 * S],
          [tipX + swayX * 0.5, tipY - 0.44 * S, tipZ - 0.17 * S]
        ],
        [0.011 * S, 0.010 * S, 0.008 * S, 0.005 * S],
        12, 8, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1] }
      );
      const streamer = markNamedPart(makeMesh(`kite_wing_streamer_${sideTag}`, streamGeo, sx > 0 ? matSailA : matSailB));
      kiteOffset.add(streamer);
      streamGeo.dispose();
    }
    bellGeo.dispose();
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('top_stack', kiteOffset, [0, L.kiteH + 0.095 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.cradleH, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([cradleBase, spoolPivot], {
    name: 'col_kite_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(kiteOffset, {
    name: 'col_kite_sail',
    type: 'box',
    parentNode: kiteOffset,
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