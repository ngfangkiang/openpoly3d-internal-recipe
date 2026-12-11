// Asset: tavern_beer_keg | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Horizontal oak tavern beer keg on carved chock cradle with hinged brass tap lever,
// side-hung brass tavern lantern, circular brewery crest decal, and optional drip tray & frothy tankard.

export const meta = {
  id: 'tavern_beer_keg',
  name: 'Tavern Beer Keg',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tap', 'customizable_colorway', 'tavern_lighting'],
  sceneTags: ['tavern', 'dungeon', 'keg', 'barrel', 'beer', 'prop', 'fantasy', 'inn'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Directly beneath the brass tap spout for placing tankards, mugs, or pitchers',
    top_stack: 'Upper barrel stave deck behind the top bung for stacking candles or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_tavern',
      options: ['oak_tavern', 'charred_stout', 'royal_mead']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasMugAndDripTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tapOpen: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tavern Oak Keg',
      values: { colorway: 'oak_tavern', accentColor: '', kegLength: 0.86, hasMugAndDripTray: true, tapOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Cellar Cask',
      values: { colorway: 'charred_stout', accentColor: '', kegLength: 0.68, hasMugAndDripTray: false, tapOpen: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mead Tun',
      values: { colorway: 'royal_mead', accentColor: '', kegLength: 1.10, hasMugAndDripTray: true, tapOpen: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Tavern Pour',
      values: { colorway: 'oak_tavern', accentColor: '#FF9E2C', kegLength: 0.92, hasMugAndDripTray: true, tapOpen: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stout Reserve Keg',
      values: { colorway: 'charred_stout', accentColor: '#FF6B2B', kegLength: 1.04, hasMugAndDripTray: false, tapOpen: 0.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_tavern_tankard',
    'tavern_oak_bar_stool',
    'hanging_tavern_sign',
    'stacked_oak_barrels'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_tavern', 'charred_stout', 'royal_mead'], 'oak_tavern');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegLength = clamp(options.kegLength, 0.68, 1.10, 0.86);
  const hasMugAndDripTray = options.hasMugAndDripTray !== undefined ? Boolean(options.hasMugAndDripTray) : true;
  const tapOpen = clamp(options.tapOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegLength, hasMugAndDripTray, tapOpen, nightMode, scale: scaleVal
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
    oak_tavern:    { wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', iron: '#3A414A', beer: '#D97B1E', glow: '#FF9E2C', foam: '#FFF6E5', cork: '#B8956A' },
    charred_stout: { wood: '#5A3D2B', darkWood: '#3B281E', brass: '#B8A27A', iron: '#2B3038', beer: '#7A3B12', glow: '#FF6B2B', foam: '#F5E9D3', cork: '#9E7D56' },
    royal_mead:    { wood: '#B87D3B', darkWood: '#7D4E24', brass: '#E6B84C', iron: '#4B3A2C', beer: '#E8A825', glow: '#FFD166', foam: '#FFFDF5', cork: '#C7A678' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_tavern;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const kegLen = kegLength * S;
  const kegHalfLen = kegLen * 0.5;
  const rBelly = 0.295 * S;
  const rHead = 0.238 * S;
  const chimeDepth = 0.030 * S;
  const rHeadInner = rHead - 0.022 * S;
  const headZ = kegHalfLen - chimeDepth;
  const kegCenterY = 0.445 * S;
  const cradleZ = kegHalfLen * 0.54;
  const cradleHalfW = rBelly * 1.12;
  const chockThick = 0.068 * S;
  const tapY = kegCenterY - rHeadInner * 0.44;
  const tapValveZ = kegHalfLen + 0.088 * S;
  const tapNozzleZ = kegHalfLen + 0.148 * S;
  const trayH = 0.024 * S;
  const traySize = 0.23 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, kegLen, kegHalfLen, rBelly, rHead, rHeadInner, chimeDepth, headZ,
    kegCenterY, cradleZ, cradleHalfW, chockThick, tapY, tapValveZ, tapNozzleZ,
    trayH, traySize, smoothVal
  });

  const rKegAt = (u) => {
    const cu = Math.cos(Math.min(1, Math.max(-1, u)) * Math.PI * 0.5);
    return L.rHead + (L.rBelly - L.rHead) * Math.pow(Math.max(0, cu), 1.32);
  };

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_keg_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matFoam = makeMat('mat_keg_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0
  });
  const matBeer = makeMat('mat_keg_beer', 'glass_clear', {
    color: pal.beer, roughness: 0.14, metalness: 0.08
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_keg_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_tavern;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_dark_wood) matByName.mat_keg_dark_wood.color.set(p.darkWood);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_foam) matByName.mat_keg_foam.color.set(p.foam);
    if (matByName.mat_keg_beer) matByName.mat_keg_beer.color.set(p.beer);
    if (matByName.mat_keg_glow) {
      matByName.mat_keg_glow.color.set(gHex);
      setDayEmissive(matByName.mat_keg_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_keg_glow, gHex, 1.55);
    }
  });

  // 1. Primary Keg Barrel Body (watertight lathe aligned along +Z)
  const kegPairs = [
    [0, -L.headZ],
    [L.rHeadInner, -L.headZ],
    [L.rHeadInner, -L.kegHalfLen],
    [L.rHead, -L.kegHalfLen]
  ];
  const staveSteps = 16;
  for (let i = 1; i < staveSteps; i++) {
    const u = -1 + (2 * i) / staveSteps;
    kegPairs.push([rKegAt(u), u * L.kegHalfLen]);
  }
  kegPairs.push(
    [L.rHead, L.kegHalfLen],
    [L.rHeadInner, L.kegHalfLen],
    [L.rHeadInner, L.headZ],
    [0, L.headZ]
  );
  const kegGeo = makeLatheProfile(kegPairs, lodSeg(28, 16), null, 34);
  const kegMesh = markNamedPart(makeMesh('keg_barrel_body', kegGeo, matWood));
  kegMesh.rotation.x = Math.PI * 0.5;
  kegMesh.position.set(0, L.kegCenterY, 0);
  animGroup.add(kegMesh);
  kegGeo.dispose();

  // Dedicated front & rear recessed head discs for crisp plank contrast & exact decal mounting
  const headDiscGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rHeadInner + 0.005 * S, -0.010 * S],
    [L.rHeadInner + 0.005 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(24, 14), null, 35);
  const frontHead = markNamedPart(makeMesh('keg_front_head', headDiscGeo, matDarkWood));
  frontHead.rotation.x = Math.PI * 0.5;
  frontHead.position.set(0, L.kegCenterY, L.headZ);
  animGroup.add(frontHead);

  const rearHead = markNamedPart(makeMesh('keg_rear_head', headDiscGeo, matDarkWood));
  rearHead.rotation.x = Math.PI * 0.5;
  rearHead.position.set(0, L.kegCenterY, -L.headZ);
  animGroup.add(rearHead);
  headDiscGeo.dispose();

  // Rear head crossed oak battens & brass inspection plug (back_34 detail)
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHeadInner * 1.62, 0.036 * S, 0.018 * S, 0.005 * S, 1, L.smoothVal));
  const rearBattenTop = makeMesh('keg_rear_batten_top', battenGeo, matWood);
  rearBattenTop.position.set(0, L.kegCenterY + L.rHeadInner * 0.34, -L.headZ - 0.012 * S);
  animGroup.add(rearBattenTop);
  const rearBattenBot = makeMesh('keg_rear_batten_bot', battenGeo, matWood);
  rearBattenBot.position.set(0, L.kegCenterY - L.rHeadInner * 0.34, -L.headZ - 0.012 * S);
  animGroup.add(rearBattenBot);
  battenGeo.dispose();

  const rearPlugGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.014 * S], [0.022 * S, 0.022 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(12, 8), null, 32);
  const rearPlug = makeMesh('keg_rear_plug', rearPlugGeo, matBrass);
  rearPlug.rotation.x = -Math.PI * 0.5;
  rearPlug.position.set(0, L.kegCenterY, -L.headZ - 0.004 * S);
  animGroup.add(rearPlug);
  rearPlugGeo.dispose();

  // Front circular brewery crest decal mounted on frontHead
  const matCrestDecal = makeCanvasDecal('mat_keg_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2514';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALE', cx, cy - 12, w * 0.62);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1892', cx, cy + 40, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.16 });

  mountSurfaceDecal('keg_front_crest', frontHead, matCrestDecal, [L.rHeadInner * 0.82, L.rHeadInner * 0.82], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.rHeadInner * 0.24],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Forged Iron Barrel Hoops + Chunky Domed Rivets
  const hoopPositions = [-0.84, -0.34, 0.34, 0.84];
  const hoopHalfW = 0.024 * S;
  const hoopThick = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
  for (const [hIdx, uH] of hoopPositions.entries()) {
    const du = hoopHalfW / L.kegHalfLen;
    const rA = rKegAt(uH - du);
    const rB = rKegAt(uH + du);
    const rMid = rKegAt(uH);
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rA - 0.008 * S, -hoopHalfW],
      [rA + hoopThick * 0.85, -hoopHalfW],
      [rMid + hoopThick, -hoopHalfW * 0.55],
      [rMid + hoopThick, hoopHalfW * 0.55],
      [rB + hoopThick * 0.85, hoopHalfW],
      [rB - 0.008 * S, hoopHalfW],
      [rA - 0.008 * S, -hoopHalfW]
    ], lodSeg(26, 16), null, 30));
    const hoop = markNamedPart(makeMesh(`keg_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, L.kegCenterY, uH * L.kegHalfLen);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rivetAngles = [0.25, 1.30, 2.35, 3.40, 4.45, 5.50];
    for (const [rIdx, ang] of rivetAngles.entries()) {
      const rPos = rMid + hoopThick + 0.002 * S;
      const rv = makeMesh(`keg_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * rPos, L.kegCenterY + Math.sin(ang) * rPos, uH * L.kegHalfLen);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 3. Top Cork Bung Stopper, Brass Collar & Vent Valve (top_down detail)
  const bungCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.044 * S, 0.012 * S],
    [0.030 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10), null, 32);
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(0, L.kegCenterY + L.rBelly - 0.002 * S, 0.04 * S);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.032 * S, 0.044 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(12, 8), null, 34);
  const bungMesh = markNamedPart(makeMesh('keg_cork_bung', bungGeo, matCork));
  bungMesh.position.set(0, L.kegCenterY + L.rBelly + 0.008 * S, 0.04 * S);
  bungMesh.rotation.z = (rand() - 0.5) * 0.06;
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, -0.010 * S], [0.018 * S, -0.010 * S], [0.018 * S, 0.016 * S],
    [0.010 * S, 0.020 * S], [0.010 * S, 0.036 * S], [0.024 * S, 0.040 * S],
    [0.024 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(10, 8), null, 30);
  const ventValve = makeMesh('keg_top_vent', ventGeo, matBrass);
  ventValve.position.set(0.085 * S, L.kegCenterY + L.rBelly - 0.014 * S, -0.14 * S);
  ventValve.rotation.z = -0.26;
  animGroup.add(ventValve);
  ventGeo.dispose();

  // 4. Sculpted Oak Cradle Stand (curved chocks matching exact barrel profile)
  const rAtCradle = rKegAt(L.cradleZ / L.kegHalfLen);
  const rCut = rAtCradle - 0.006 * S;
  const chockTopY = L.kegCenterY - rAtCradle * 0.30;
  const xSpanArc = Math.sqrt(Math.max(0.001, rCut * rCut - Math.pow(L.kegCenterY - chockTopY, 2)));
  const chockPts = [
    [-L.cradleHalfW, 0],
    [-L.cradleHalfW * 0.42, 0],
    [-L.cradleHalfW * 0.30, 0.052 * S],
    [L.cradleHalfW * 0.30, 0.052 * S],
    [L.cradleHalfW * 0.42, 0],
    [L.cradleHalfW, 0],
    [L.cradleHalfW * 0.92, chockTopY]
  ];
  const arcSteps = 10;
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const ax = xSpanArc * (1 - 2 * t);
    const ay = L.kegCenterY - Math.sqrt(Math.max(0.001, rCut * rCut - ax * ax));
    chockPts.push([ax, ay]);
  }
  chockPts.push([-L.cradleHalfW * 0.92, chockTopY]);

  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, L.chockThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  for (const [sz, tag] of [[1, 'front'], [-1, 'rear']]) {
    const chock = markNamedPart(makeMesh(`cradle_chock_${tag}`, chockGeo, matDarkWood));
    chock.position.set(0, 0, sz * L.cradleZ);
    animGroup.add(chock);
  }
  chockGeo.dispose();

  // Longitudinal oak stretchers & iron corner brackets
  const beamLen = L.cradleZ * 2 + L.chockThick + 0.06 * S;
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, beamLen, 0.008 * S, 1, L.smoothVal));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.074 * S, 0.082 * S, 0.007 * S, 1, 3.0));
  for (const [sx, sideTag] of [[1, 'l'], [-1, 'r']]) {
    const bx = sx * (L.cradleHalfW * 0.74);
    const beam = markNamedPart(makeMesh(`cradle_beam_${sideTag}`, beamGeo, matWood));
    beam.position.set(bx, 0.092 * S, 0);
    animGroup.add(beam);

    for (const [sz, endTag] of [[1, 'f'], [-1, 'b']]) {
      const brk = makeMesh(`cradle_bracket_${sideTag}_${endTag}`, bracketGeo, matIron);
      brk.position.set(bx, 0.092 * S, sz * L.cradleZ);
      animGroup.add(brk);
    }
  }
  beamGeo.dispose();
  bracketGeo.dispose();

  // 5. Interactive Brass Tap Spigot & Articulated lever_pivot (hinge_mechanism)
  const flangeGeo = makeLatheProfile([
    [0, -0.014 * S], [0.052 * S, -0.014 * S], [0.052 * S, 0.010 * S],
    [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10), null, 30);
  const tapFlange = markNamedPart(makeMesh('tap_escutcheon_flange', flangeGeo, matBrass));
  tapFlange.rotation.x = Math.PI * 0.5;
  tapFlange.position.set(0, L.tapY, L.headZ);
  animGroup.add(tapFlange);
  flangeGeo.dispose();

  const spigotPipeGeo = makeTaperedTube([
    [0, L.tapY, L.headZ - 0.010 * S],
    [0, L.tapY, L.tapValveZ],
    [0, L.tapY - 0.006 * S, L.tapNozzleZ - 0.012 * S],
    [0, L.tapY - 0.036 * S, L.tapNozzleZ],
    [0, L.tapY - 0.080 * S, L.tapNozzleZ]
  ], [0.024 * S, 0.022 * S, 0.020 * S, 0.016 * S, 0.014 * S], 14, lodSeg(12, 8), { capEnds: true });
  const spigotPipe = markNamedPart(makeMesh('tap_spigot_pipe', spigotPipeGeo, matBrass));
  animGroup.add(spigotPipe);
  spigotPipeGeo.dispose();

  const valveBodyGeo = makeLatheProfile([
    [0, -0.030 * S], [0.028 * S, -0.026 * S], [0.032 * S, 0],
    [0.028 * S, 0.026 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]
  ], lodSeg(14, 10), null, 30);
  const valveBody = markNamedPart(makeMesh('tap_valve_housing', valveBodyGeo, matBrass));
  valveBody.position.set(0, L.tapY, L.tapValveZ);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.032 * S, L.tapValveZ], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: tapOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [tapOpen * 1.15, 0, 0] });

  const leverHandleGeo = makeLatheProfile([
    [0, -0.012 * S], [0.011 * S, -0.012 * S], [0.010 * S, 0.048 * S],
    [0.020 * S, 0.056 * S], [0.026 * S, 0.115 * S], [0.022 * S, 0.142 * S],
    [0, 0.148 * S]
  ], lodSeg(14, 10), null, 34);
  const leverHandle = markNamedPart(makeMesh('tap_lever_handle', leverHandleGeo, matDarkWood));
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  const leverFerruleGeo = makeLatheProfile([
    [0, 0.038 * S], [0.016 * S, 0.038 * S], [0.022 * S, 0.058 * S],
    [0.014 * S, 0.058 * S], [0, 0.058 * S]
  ], lodSeg(12, 8), null, 30);
  const leverFerrule = makeMesh('tap_lever_ferrule', leverFerruleGeo, matBrass);
  leverOffset.add(leverFerrule);
  leverFerruleGeo.dispose();

  const leverGem = makeMesh('tap_lever_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matGlow, false);
  leverGem.position.set(0, 0.156 * S, 0);
  leverOffset.add(leverGem);

  // 6. Asymmetric Hero Accents: +X Hanging Mini Brass Tavern Lantern & -X Slung Wooden Mallet
  const lanternX = L.cradleHalfW + 0.072 * S;
  const lanternZ = L.cradleZ + 0.018 * S;
  const hookTopY = L.kegCenterY + 0.02 * S;
  const hookGeo = makeTaperedTube([
    [L.cradleHalfW * 0.88, chockTopY - 0.02 * S, lanternZ],
    [L.cradleHalfW + 0.032 * S, hookTopY - 0.06 * S, lanternZ],
    [lanternX, hookTopY, lanternZ],
    [lanternX, hookTopY - 0.028 * S, lanternZ]
  ], [0.014 * S, 0.011 * S, 0.010 * S, 0.008 * S], 12, 8, { capEnds: true });
  const lanternHook = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
  animGroup.add(lanternHook);
  hookGeo.dispose();

  const lanternY = hookTopY - 0.115 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.055 * S], [0.056 * S, 0.055 * S], [0.044 * S, 0.078 * S],
    [0.018 * S, 0.094 * S], [0, 0.096 * S]
  ], lodSeg(12, 8), null, 30);
  const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.068 * S], [0.046 * S, -0.068 * S], [0.054 * S, -0.046 * S],
    [0, -0.046 * S]
  ], lodSeg(12, 8), null, 30);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.048 * S], [0.044 * S, -0.048 * S], [0.048 * S, 0.004 * S],
    [0.044 * S, 0.057 * S], [0, 0.057 * S]
  ], lodSeg(14, 10), null, 35);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, -0.022 * S], [0.016 * S, -0.014 * S], [0.018 * S, 0.006 * S],
    [0.008 * S, 0.028 * S], [0, 0.036 * S]
  ], 10, null, 35);
  const lanternFlame = markNamedPart(makeMesh('lantern_glow_core', flameGeo, matGlow, false));
  lanternFlame.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  // Slung wooden bung-mallet resting on -X cradle beam clips (asymmetric balance)
  const malletX = -(L.cradleHalfW * 0.74 + 0.044 * S);
  const malletHandleGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.28 * S, 0.006 * S, 1, 2.8);
  const malletHandle = markNamedPart(makeMesh('bung_mallet_handle', malletHandleGeo, matWood));
  malletHandle.position.set(malletX, 0.092 * S, -0.03 * S);
  animGroup.add(malletHandle);
  malletHandleGeo.dispose();

  const malletHeadGeo = makeLatheProfile([
    [0, -0.052 * S], [0.032 * S, -0.052 * S], [0.036 * S, 0],
    [0.032 * S, 0.052 * S], [0, 0.052 * S]
  ], lodSeg(12, 8), null, 32);
  const malletHead = makeMesh('bung_mallet_head', malletHeadGeo, matDarkWood);
  malletHead.position.set(malletX, 0.092 * S, 0.115 * S);
  animGroup.add(malletHead);
  malletHeadGeo.dispose();

  // 7. Optional Drip Tray, Grate, Frothy Tankard & Pouring Stream (structure knob)
  if (hasMugAndDripTray) {
    const trayGeo = makeRecessedPanel(L.traySize, L.trayH, L.traySize, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('drip_tray_base', trayGeo, matIron));
    trayMesh.position.set(0, L.trayH * 0.5, L.tapNozzleZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const grateGeo = makeRoundedBox(L.traySize - 0.056 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6);
    for (let gi = -2; gi <= 2; gi++) {
      const bar = makeMesh(`drip_tray_grate_${gi + 3}`, grateGeo, matBrass);
      bar.position.set(0, L.trayH - 0.008 * S, L.tapNozzleZ + gi * 0.032 * S);
      animGroup.add(bar);
    }
    grateGeo.dispose();

    const mugBaseY = L.trayH - 0.004 * S;
    const mugH = 0.138 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.056 * S, 0.018 * S],
      [0.052 * S, mugH * 0.5], [0.047 * S, mugH],
      [0.039 * S, mugH], [0.039 * S, mugH - 0.024 * S], [0, mugH - 0.024 * S]
    ], lodSeg(18, 12), null, 32);
    const mugMesh = markNamedPart(makeMesh('tavern_mug_body', mugGeo, matWood));
    mugMesh.position.set(0, mugBaseY, L.tapNozzleZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = makeLatheProfile([
      [0.046 * S, -0.008 * S], [0.058 * S, -0.008 * S],
      [0.058 * S, 0.008 * S], [0.046 * S, 0.008 * S], [0.046 * S, -0.008 * S]
    ], lodSeg(18, 12), null, 30);
    for (const [bi, by] of [[1, 0.028 * S], [2, 0.106 * S]]) {
      const mb = makeMesh(`tavern_mug_band_${bi}`, mugBandGeo, matBrass);
      mb.position.set(0, mugBaseY + by, L.tapNozzleZ);
      animGroup.add(mb);
    }
    mugBandGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [-0.044 * S, mugBaseY + 0.112 * S, L.tapNozzleZ],
      [-0.086 * S, mugBaseY + 0.106 * S, L.tapNozzleZ],
      [-0.090 * S, mugBaseY + 0.068 * S, L.tapNozzleZ],
      [-0.082 * S, mugBaseY + 0.032 * S, L.tapNozzleZ],
      [-0.048 * S, mugBaseY + 0.026 * S, L.tapNozzleZ]
    ], 0.011 * S, 12, 8, { capEnds: true });
    const mugHandle = makeMesh('tavern_mug_handle', mugHandleGeo, matDarkWood);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const foamGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.04, scaleY: 0.56, scaleZ: 1.04, seed: 19
    });
    const foamMesh = markNamedPart(makeMesh('tavern_mug_foam', foamGeo, matFoam));
    foamMesh.position.set(0, mugBaseY + mugH + 0.008 * S, L.tapNozzleZ);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    if (tapOpen >= 0.25) {
      const streamGeo = makeTaperedTube([
        [0, L.tapY - 0.074 * S, L.tapNozzleZ],
        [0, (L.tapY - 0.074 * S + mugBaseY + mugH) * 0.5, L.tapNozzleZ],
        [0, mugBaseY + mugH, L.tapNozzleZ]
      ], [0.009 * S, 0.007 * S, 0.011 * S], 8, 8, { capEnds: true });
      const streamMesh = makeMesh('tap_beer_stream', streamGeo, matBeer, false);
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }
  }

  // 8. Standard Sockets & Analytical Physics Collider
  addSocket('slot_1', animGroup, [0, hasMugAndDripTray ? L.trayH : 0.004 * S, L.tapNozzleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.kegCenterY + L.rBelly + 0.004 * S, -0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_tavern_keg',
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