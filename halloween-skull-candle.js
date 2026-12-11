// Asset: halloween_skull_candle | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi gothic skull candle on an ornate saucer with melted wax drips, glowing sockets, and optional side tapers.

export const meta = {
  id: 'halloween_skull_candle',
  name: 'Halloween Skull Candle',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['halloween', 'skull', 'candle', 'gothic', 'spooky', 'holiday', 'lamp', 'occult'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Above main candle flame for dynamic smoke wisps or ember VFX',
    slot_1: 'Front saucer ledge for small trinkets, coins, or miniature potion vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bone_crimson',
      options: ['bone_crimson', 'obsidian_violet', 'gilded_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.14,
      max: 0.34,
      step: 0.02
    },
    hasSideCandles: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Crypt Candle',
      values: { colorway: 'bone_crimson', accentColor: '', candleHeight: 0.22, hasSideCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Skull',
      values: { colorway: 'obsidian_violet', accentColor: '', candleHeight: 0.14, hasSideCandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Candelabra',
      values: { colorway: 'gilded_amber', accentColor: '', candleHeight: 0.34, hasSideCandles: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Spirit Glow',
      values: { colorway: 'obsidian_violet', accentColor: '#9B4DFF', candleHeight: 0.26, hasSideCandles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Solo Shrine Candle',
      values: { colorway: 'gilded_amber', accentColor: '#FF9E2C', candleHeight: 0.30, hasSideCandles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'witch_brewing_cauldron',
    'gothic_iron_lantern',
    'spooky_spellbook_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeImplicitBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bone_crimson', 'obsidian_violet', 'gilded_amber'], 'bone_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.14, 0.34, 0.22);
  const hasSideCandles = options.hasSideCandles !== undefined ? Boolean(options.hasSideCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, hasSideCandles, nightMode, scale: scaleVal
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
    bone_crimson:    { bone: '#EDE3D0', wax: '#A82332', iron: '#353A44', brass: '#D4A24C', socket: '#1B1720', flame: '#FF9E2C', halo: '#FF5A24' },
    obsidian_violet: { bone: '#4C4659', wax: '#6A359C', iron: '#282C36', brass: '#9EA8B8', socket: '#120E18', flame: '#B86BFF', halo: '#6E2CFF' },
    gilded_amber:    { bone: '#F2E7CE', wax: '#D88228', iron: '#3F352E', brass: '#E6B84C', socket: '#1E1814', flame: '#FFC845', halo: '#FF8A1F' }
  };
  const pal = PALETTES[colorway] || PALETTES.bone_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const rSaucer = 0.215 * S;
  const footH = 0.018 * S;
  const saucerH = 0.046 * S;
  const saucerBedY = footH + 0.022 * S;
  const skullBaseY = saucerBedY + 0.004 * S;
  const skullH = 0.235 * S;
  const skullTopY = skullBaseY + skullH;
  const rCandle = 0.056 * S;
  const candleH = candleHeight * S;
  const candleTopY = skullTopY + candleH - 0.014 * S;
  const flameBaseY = candleTopY + 0.018 * S;
  const flameH = 0.095 * S;
  const rSideCup = 0.044 * S;
  const rSideCandle = 0.026 * S;

  const L = strictLayout({
    S, rSaucer, footH, saucerH, saucerBedY,
    skullBaseY, skullH, skullTopY,
    rCandle, candleH, candleTopY, flameBaseY, flameH,
    rSideCup, rSideCandle, hasSideCandles
  });

  const matBone = makeMat('mat_skull_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone',
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.02,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_saucer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matSocketDark = makeMat('mat_socket_dark', 'secondary_trim', {
    color: pal.socket, roughness: 0.88, metalness: 0.02
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#231E1D', roughness: 0.90, metalness: 0.0
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF4D2', roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: haloHex, roughness: 0.10, metalness: 0.0,
    transparent: true, opacity: 0.36, depthWrite: false, transparentLayer: 'outer',
    emissive: haloHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.30,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matEyeGlow = makeMat('mat_eye_glow', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 3.4, pulseAmpRange: [0.88, 1.14] });
  registerMaterialEffect(matEyeGlow, { pulseHz: 1.8, pulseAmpRange: [0.85, 1.15] });

  const matRuneDecal = makeCanvasDecal('mat_saucer_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#242730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const r0 = w * 0.37;
      const r1 = w * 0.43;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('✦  ☽  ✦', cx, cy + w * 0.39, w * 0.5);
  }, {
    size: 256, clipCircle: true, roughness: 0.38, metalness: 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.06,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bone_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_saucer_iron) matByName.mat_saucer_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_socket_dark) matByName.mat_socket_dark.color.set(p.socket);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.30);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.15);
    }
    if (matByName.mat_eye_glow) {
      matByName.mat_eye_glow.color.set(fHex);
      setDayEmissive(matByName.mat_eye_glow, fHex, 0.24);
      setNightEmissive(matByName.mat_eye_glow, fHex, 1.65);
    }
    if (matByName.mat_saucer_rune_decal) {
      setDayEmissive(matByName.mat_saucer_rune_decal, fHex, 0.06);
      setNightEmissive(matByName.mat_saucer_rune_decal, fHex, 0.85);
    }
  });

  // --- 1. Ornate Gothic Saucer Base ---
  const saucerGeo = makeLatheProfile([
    [0, L.footH * 0.45],
    [L.rSaucer * 0.72, L.footH * 0.45],
    [L.rSaucer * 0.80, L.footH],
    [L.rSaucer * 0.94, L.footH + 0.016 * S],
    [L.rSaucer * 1.02, L.footH + L.saucerH],
    [L.rSaucer * 0.95, L.footH + L.saucerH + 0.008 * S],
    [L.rSaucer * 0.87, L.footH + L.saucerH - 0.004 * S],
    [L.rSaucer * 0.78, L.saucerBedY],
    [0, L.saucerBedY]
  ], 28);
  const saucerMesh = markNamedPart(makeMesh('saucer_dish', saucerGeo, matIron));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rSaucer * 0.975, 0.011 * S, 8, 28);
  const rimMesh = makeMesh('saucer_brass_rim', rimGeo, matBrass);
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.set(0, L.footH + L.saucerH + 0.004 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.028 * S, L.footH * 0.55],
    [0.020 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`saucer_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * L.rSaucer * 0.72, 0, Math.sin(ang) * L.rSaucer * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const handlePts = [
    [-L.rSaucer * 0.86, L.footH + L.saucerH * 0.55, -L.rSaucer * 0.34],
    [-L.rSaucer * 1.18, L.footH + L.saucerH * 0.65, -L.rSaucer * 0.46],
    [-L.rSaucer * 1.32, L.footH + L.saucerH * 1.45, -L.rSaucer * 0.52],
    [-L.rSaucer * 1.14, L.footH + L.saucerH * 2.15, -L.rSaucer * 0.45],
    [-L.rSaucer * 0.92, L.footH + L.saucerH * 1.35, -L.rSaucer * 0.36],
    [-L.rSaucer * 0.84, L.footH + L.saucerH * 0.75, -L.rSaucer * 0.33]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.013 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.010 * S, 0.012 * S], 18, 8);
  const handleMesh = markNamedPart(makeMesh('saucer_finger_handle', handleGeo, matIron));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.038 * S, 0.007 * S, 1, 2.6));
  const handleCollar = makeMesh('saucer_handle_collar', handleCollarGeo, matBrass);
  handleCollar.position.set(-L.rSaucer * 0.92, L.footH + L.saucerH * 0.75, -L.rSaucer * 0.36);
  handleCollar.rotation.y = 0.38;
  animGroup.add(handleCollar);
  handleCollarGeo.dispose();

  const decalHostGeo = makeLatheProfile([
    [0, L.saucerBedY - 0.004 * S],
    [L.rSaucer * 0.75, L.saucerBedY - 0.004 * S],
    [L.rSaucer * 0.75, L.saucerBedY + 0.002 * S],
    [0, L.saucerBedY + 0.002 * S]
  ], 24);
  const decalHostMesh = makeMesh('saucer_inner_bed', decalHostGeo, matIron);
  animGroup.add(decalHostMesh);
  decalHostGeo.dispose();

  mountSurfaceDecal('saucer_rune_ring', decalHostMesh, matRuneDecal, [L.rSaucer * 1.36, L.rSaucer * 1.36], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 2. Vinyl-Chibi Sculpted Skull ---
  const skullGeo = makeImplicitBlob([
    { op: 'add', pos: [0, L.skullBaseY + 0.142 * S, -0.008 * S], rx: 0.118 * S, ry: 0.106 * S, rz: 0.124 * S },
    { op: 'add', pos: [0, L.skullBaseY + 0.105 * S, -0.068 * S], rx: 0.098 * S, ry: 0.085 * S, rz: 0.072 * S },
    { op: 'add', pos: [-0.066 * S, L.skullBaseY + 0.080 * S, 0.064 * S], r: 0.048 * S },
    { op: 'add', pos: [0.066 * S, L.skullBaseY + 0.080 * S, 0.064 * S], r: 0.048 * S },
    { op: 'add', pos: [-0.044 * S, L.skullBaseY + 0.132 * S, 0.086 * S], r: 0.038 * S },
    { op: 'add', pos: [0.044 * S, L.skullBaseY + 0.132 * S, 0.086 * S], r: 0.038 * S },
    { op: 'add', pos: [0, L.skullBaseY + 0.048 * S, 0.080 * S], rx: 0.068 * S, ry: 0.044 * S, rz: 0.056 * S },
    { op: 'sub', pos: [-0.046 * S, L.skullBaseY + 0.102 * S, 0.118 * S], r: 0.036 * S },
    { op: 'sub', pos: [0.046 * S, L.skullBaseY + 0.102 * S, 0.118 * S], r: 0.036 * S },
    { op: 'sub', pos: [0, L.skullBaseY + 0.068 * S, 0.128 * S], rx: 0.017 * S, ry: 0.025 * S, rz: 0.026 * S }
  ], { resolution: 24, blend: 0.032 * S, noiseAmp: 0.0025 * S, noiseFreq: 5.5, creaseAO: 0.34, seed: 13 });
  const skullMesh = markNamedPart(makeMesh('skull_cranium', skullGeo, matBone));
  animGroup.add(skullMesh);
  skullGeo.dispose();

  const jawGeo = makeRoundedBox(0.116 * S, 0.042 * S, 0.112 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.88 });
  const jawMesh = markNamedPart(makeMesh('skull_jaw_base', jawGeo, matBone));
  jawMesh.position.set(0, L.skullBaseY + 0.018 * S, 0.032 * S);
  animGroup.add(jawMesh);
  jawGeo.dispose();

  const eyeSocketGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
  const eyeGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const socketLiner = makeMesh(`skull_eye_socket_${sideTag}`, eyeSocketGeo, matSocketDark, false);
    socketLiner.position.set(sx * 0.046 * S, L.skullBaseY + 0.101 * S, 0.088 * S);
    animGroup.add(socketLiner);

    const eyeGlow = markNamedPart(makeMesh(`skull_eye_glow_${sideTag}`, eyeGlowGeo, matEyeGlow, false));
    eyeGlow.position.set(sx * 0.045 * S, L.skullBaseY + 0.100 * S, 0.102 * S);
    eyeGlow.rotation.set(0.25, sx * 0.4, 0.15);
    animGroup.add(eyeGlow);
  }
  eyeSocketGeo.dispose();
  eyeGlowGeo.dispose();

  const noseCavityGeo = makeBeveledExtrude(
    [[0, 0.020 * S], [0.013 * S, -0.016 * S], [0, -0.010 * S], [-0.013 * S, -0.016 * S]],
    0.020 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const noseCavity = makeMesh('skull_nose_cavity', noseCavityGeo, matSocketDark, false);
  noseCavity.position.set(0, L.skullBaseY + 0.068 * S, 0.112 * S);
  animGroup.add(noseCavity);
  noseCavityGeo.dispose();

  const toothGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.018 * S, 0.006 * S, 1, 2.3);
  for (let t = 0; t < 6; t++) {
    const frac = (t - 2.5) / 2.5;
    const ang = frac * 0.56;
    const tooth = makeMesh(`skull_tooth_${t + 1}`, toothGeo, matBone);
    const hVar = 1.0 - Math.abs(frac) * 0.16;
    tooth.position.set(Math.sin(ang) * 0.062 * S, L.skullBaseY + 0.028 * S + (1 - hVar) * 0.005 * S, 0.068 * S + Math.cos(ang) * 0.062 * S);
    tooth.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
    tooth.scale.set(1, hVar, 1);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const stapleGeo = makeTaperedTube([
    [-0.018 * S, 0, -0.012 * S],
    [-0.018 * S, 0, 0.006 * S],
    [0.018 * S, 0, 0.006 * S],
    [0.018 * S, 0, -0.012 * S]
  ], 0.0045 * S, 10, 6);
  for (const [idx, sx, sy, sz, ry, rz] of [
    [1, 0.052, 0.172, -0.108, 2.65, 0.25],
    [2, 0.064, 0.145, -0.112, 2.55, 0.30],
    [3, 0.045, 0.118, -0.115, 2.75, 0.18]
  ]) {
    const staple = makeMesh(`skull_mend_staple_${idx}`, stapleGeo, matBrass);
    staple.position.set(sx * S, L.skullBaseY + sy * S, sz * S);
    staple.rotation.set(0, ry, rz);
    animGroup.add(staple);
  }
  stapleGeo.dispose();

  // --- 3. Brass Crown Collar & Main Wax Candle ---
  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.38, 0],
    [L.rCandle * 1.46, 0.012 * S],
    [L.rCandle * 1.34, 0.026 * S],
    [L.rCandle * 1.12, 0.022 * S],
    [0, 0.014 * S]
  ], 22);
  const crownCollar = markNamedPart(makeMesh('skull_crown_collar', crownGeo, matBrass));
  crownCollar.position.set(0, L.skullTopY - 0.016 * S, -0.006 * S);
  animGroup.add(crownCollar);
  crownGeo.dispose();

  const waxPoolGeo = makeSmoothBlob(L.rCandle * 1.38, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.26, scaleZ: 1.08, seed: 29
  });
  const waxPool = markNamedPart(makeMesh('candle_wax_pool', waxPoolGeo, matWax));
  waxPool.position.set(0, L.skullTopY + 0.004 * S, -0.006 * S);
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  const pillarGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.06, 0],
    [L.rCandle * 1.02, L.candleH * 0.28],
    [L.rCandle * 0.96, L.candleH * 0.68],
    [L.rCandle * 1.02, L.candleH * 0.96],
    [L.rCandle * 0.88, L.candleH],
    [L.rCandle * 0.62, L.candleH - 0.016 * S],
    [0, L.candleH - 0.020 * S]
  ], 22);
  const pillarMesh = markNamedPart(makeMesh('candle_main_pillar', pillarGeo, matWax));
  pillarMesh.position.set(0, L.skullTopY - 0.008 * S, -0.006 * S);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const dripSpecs = [
    { id: '1', pts: [[0.032, 0.095, 0.044], [0.042, 0.040, 0.056], [0.052, -0.015, 0.088], [0.056, -0.068, 0.104]], r: [0.011, 0.008, 0.009, 0.013] },
    { id: '2', pts: [[-0.046, 0.075, 0.030], [-0.058, 0.022, 0.048], [-0.088, -0.028, 0.062], [-0.104, -0.088, 0.058]], r: [0.010, 0.008, 0.009, 0.013] },
    { id: '3', pts: [[-0.012, 0.110, 0.050], [-0.010, 0.048, 0.062], [-0.006, -0.008, 0.094], [-0.004, -0.046, 0.106]], r: [0.010, 0.007, 0.008, 0.012] },
    { id: '4', pts: [[0.050, 0.065, -0.022], [0.078, 0.012, -0.036], [0.102, -0.042, -0.048], [0.110, -0.102, -0.052]], r: [0.010, 0.008, 0.009, 0.013] },
    { id: '5', pts: [[-0.028, 0.088, -0.052], [-0.036, 0.028, -0.082], [-0.042, -0.038, -0.112], [-0.040, -0.092, -0.118]], r: [0.011, 0.008, 0.009, 0.014] },
    { id: '6', pts: [[0.018, 0.060, -0.055], [0.024, 0.004, -0.096], [0.026, -0.054, -0.116]], r: [0.009, 0.007, 0.012] }
  ];
  for (const ds of dripSpecs) {
    const scaledPts = ds.pts.map(([x, y, z]) => [x * S, L.skullTopY + y * S, z * S - 0.006 * S]);
    const scaledR = ds.r.map((rv) => rv * S);
    const dripGeo = makeTaperedTube(scaledPts, scaledR, 14, 7);
    const dripMesh = makeMesh(`candle_wax_drip_${ds.id}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.candleTopY - 0.016 * S, -0.006 * S],
    [0.003 * S, L.candleTopY + 0.004 * S, -0.004 * S],
    [0.006 * S, L.flameBaseY + 0.006 * S, -0.002 * S]
  ], [0.0042 * S, 0.0036 * S, 0.0028 * S], 8, 6);
  const wickMesh = markNamedPart(makeMesh('candle_main_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  // --- 4. Core Flame Assembly (`core_pivot`) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.004 * S, L.flameBaseY, -0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.4 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.012 * S],
    [0.020 * S, L.flameH * 0.34],
    [0.013 * S, L.flameH * 0.68],
    [0.004 * S, L.flameH * 0.92],
    [0, L.flameH]
  ], 14);
  const flameCoreMesh = markNamedPart(makeMesh('candle_flame_core', flameCoreGeo, matFlameCore, false));
  corePivot.add(flameCoreMesh);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.005 * S],
    [0.028 * S, 0.014 * S],
    [0.034 * S, L.flameH * 0.38],
    [0.022 * S, L.flameH * 0.74],
    [0.006 * S, L.flameH * 1.10],
    [0, L.flameH * 1.18]
  ], 14);
  const flameHaloMesh = makeMesh('candle_flame_halo', flameHaloGeo, matFlameHalo, false);
  corePivot.add(flameHaloMesh);
  flameHaloGeo.dispose();

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0));
  for (const [si, sx, sy, sz] of [[1, 0.018, 1.32, 0.010], [2, -0.016, 1.56, -0.008]]) {
    const spark = makeMesh(`flame_spark_${si}`, sparkGeo, matFlameCore, false);
    spark.position.set(sx * S, L.flameH * sy, sz * S);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // --- 5. Conditional Side Taper Candles & Gothic Charm ---
  if (L.hasSideCandles) {
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rSideCup * 0.80, 0],
      [L.rSideCup * 0.70, 0.014 * S],
      [L.rSideCup * 1.05, 0.028 * S],
      [L.rSideCup * 0.90, 0.034 * S],
      [L.rSideCup * 0.72, 0.020 * S],
      [0, 0.020 * S]
    ], 16);
    const sideFlameGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0.008 * S],
      [0.012 * S, 0.022 * S],
      [0.005 * S, 0.044 * S],
      [0, 0.052 * S]
    ], 10);

    const sideConfigs = [
      { tag: 'l', x: -0.140 * S, z: 0.068 * S, h: 0.115 * S, tiltZ: 0.04 },
      { tag: 'r', x: 0.138 * S, z: -0.072 * S, h: 0.155 * S, tiltZ: -0.03 }
    ];

    for (const sc of sideConfigs) {
      const cup = markNamedPart(makeMesh(`side_candle_cup_${sc.tag}`, cupGeo, matBrass));
      cup.position.set(sc.x, L.saucerBedY - 0.004 * S, sc.z);
      animGroup.add(cup);

      const sCandleGeo = makeLatheProfile([
        [0, 0],
        [L.rSideCandle * 1.05, 0],
        [L.rSideCandle * 0.94, sc.h * 0.55],
        [L.rSideCandle * 1.02, sc.h * 0.95],
        [L.rSideCandle * 0.65, sc.h - 0.008 * S],
        [0, sc.h - 0.010 * S]
      ], 14);
      const sCandle = markNamedPart(makeMesh(`side_candle_wax_${sc.tag}`, sCandleGeo, matWax));
      sCandle.position.set(sc.x, L.saucerBedY + 0.014 * S, sc.z);
      sCandle.rotation.z = sc.tiltZ;
      animGroup.add(sCandle);
      sCandleGeo.dispose();

      const topY = L.saucerBedY + 0.014 * S + sc.h;
      const topX = sc.x - Math.sin(sc.tiltZ) * sc.h;

      const sWickGeo = makeTaperedTube([
        [topX, topY - 0.008 * S, sc.z],
        [topX, topY + 0.012 * S, sc.z]
      ], 0.0025 * S, 6, 5);
      const sWick = makeMesh(`side_candle_wick_${sc.tag}`, sWickGeo, matWick);
      animGroup.add(sWick);
      sWickGeo.dispose();

      const sFlame = makeMesh(`side_candle_flame_${sc.tag}`, sideFlameGeo, matFlameCore, false);
      sFlame.position.set(topX, topY + 0.008 * S, sc.z);
      animGroup.add(sFlame);

      const sDripGeo = makeTaperedTube([
        [topX + (sc.tag === 'l' ? -0.018 * S : 0.018 * S), topY - 0.006 * S, sc.z + 0.012 * S],
        [sc.x + (sc.tag === 'l' ? -0.025 * S : 0.025 * S), topY - sc.h * 0.45, sc.z + 0.016 * S],
        [sc.x + (sc.tag === 'l' ? -0.026 * S : 0.026 * S), topY - sc.h * 0.72, sc.z + 0.018 * S]
      ], [0.006 * S, 0.005 * S, 0.008 * S], 10, 6);
      const sDrip = makeMesh(`side_candle_drip_${sc.tag}`, sDripGeo, matWax);
      animGroup.add(sDrip);
      sDripGeo.dispose();
    }
    cupGeo.dispose();
    sideFlameGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.022 * S],
      [0.016 * S, 0.010 * S],
      [0.036 * S, 0.018 * S],
      [0.024 * S, -0.004 * S],
      [0.012 * S, -0.014 * S],
      [0, -0.008 * S],
      [-0.012 * S, -0.014 * S],
      [-0.024 * S, -0.004 * S],
      [-0.036 * S, 0.018 * S],
      [-0.016 * S, 0.010 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const charmMesh = markNamedPart(makeMesh('saucer_bat_charm', charmGeo, matBrass));
    charmMesh.position.set(0, L.footH + L.saucerH * 0.62, L.rSaucer * 0.99);
    animGroup.add(charmMesh);
    charmGeo.dispose();
  }

  // --- 6. Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0, L.flameBaseY + L.flameH + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.saucerBedY + 0.004 * S, L.rSaucer * 0.66], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([saucerMesh, rimMesh], {
    name: 'col_saucer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([skullMesh, pillarMesh], {
    name: 'col_skull_candle_body',
    type: 'capsule',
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