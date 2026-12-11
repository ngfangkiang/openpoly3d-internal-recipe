// Asset: bouncy_mushroom_cap | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi trampoline toadstool with elastic spring collar, prismatic bounce cap, fluted gills, and asymmetric baby shrooms.
// Rig: static_diorama + prismatic cap_bounce_pivot (Y-axis compression) | Sockets: top_stack, vfx_emitter.

export const meta = {
  id: 'bouncy_mushroom_cap',
  name: 'Bouncy Mushroom Cap',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_pad', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['mushroom', 'bounce_pad', 'gameplay_trigger', 'fantasy', 'platformer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown center of the bouncy mushroom cap for landing, pickup placement, or jump VFX',
    vfx_emitter: 'Under-cap gill ring anchor for spore puff or bounce shockwave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_toadstool',
      options: ['crimson_toadstool', 'biolum_cyan', 'golden_chanterelle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasMiniShrooms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceCompression: {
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Toadstool Bounce Pad',
      values: { colorway: 'crimson_toadstool', accentColor: '', capWidth: 1.28, hasMiniShrooms: true, bounceCompression: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Shroom',
      values: { colorway: 'golden_chanterelle', accentColor: '', capWidth: 0.95, hasMiniShrooms: false, bounceCompression: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Canopy Trampoline',
      values: { colorway: 'crimson_toadstool', accentColor: '#FF9E2C', capWidth: 1.65, hasMiniShrooms: true, bounceCompression: 0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Compressed Bioluminescent Shroom',
      values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', capWidth: 1.35, hasMiniShrooms: true, bounceCompression: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solo Wide Chanterelle Pad',
      values: { colorway: 'golden_chanterelle', accentColor: '#FF3B6B', capWidth: 1.50, hasMiniShrooms: false, bounceCompression: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'glowing_spore_lantern',
    'spring_loaded_leaf_pad',
    'mossy_forest_signpost',
    'wooden_checkpoint_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_toadstool', 'biolum_cyan', 'golden_chanterelle'], 'crimson_toadstool');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capWidth = clamp(options.capWidth, 0.95, 1.65, 1.28);
  const hasMiniShrooms = options.hasMiniShrooms !== undefined ? Boolean(options.hasMiniShrooms) : true;
  const bounceCompression = clamp(options.bounceCompression, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, capWidth, hasMiniShrooms, bounceCompression, nightMode, scale: scaleVal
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
    crimson_toadstool: {
      cap: '#D93848', spots: '#FFF5E4', stem: '#EFE1C6', gills: '#DFC5A0',
      moss: '#4E8F43', leaf: '#56A846', pebble: '#7A828E', brass: '#D4A24C', glow: '#FF9E2C'
    },
    biolum_cyan: {
      cap: '#2D5DA8', spots: '#DDF6FF', stem: '#D5E1EC', gills: '#93B8D8',
      moss: '#366E59', leaf: '#3B8C5A', pebble: '#5E6B7A', brass: '#B8C4D0', glow: '#00E5FF'
    },
    golden_chanterelle: {
      cap: '#E5942C', spots: '#FFF6E5', stem: '#F2DFBC', gills: '#E3B870',
      moss: '#5B8C3E', leaf: '#6BAE44', pebble: '#807C72', brass: '#C8923C', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_toadstool;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const squashFactor = 1.0 + bounceCompression * 0.055;
  const rCap = capWidth * 0.5 * S * squashFactor;
  const capH = capWidth * 0.34 * S * (1.0 - bounceCompression * 0.08);
  const rStemBase = Math.max(0.20 * S, capWidth * 0.21 * S);
  const rStemMid = rStemBase * 0.74;
  const rStemTop = rStemBase * 0.86;
  const moundH = 0.12 * S;
  const rMound = rStemBase * 1.72;
  const stemH = 0.64 * S;
  const stemTopY = moundH * 0.55 + stemH;
  const bounceTravel = 0.14 * S;
  const capPivotY = stemTopY - 0.04 * S;
  const coilY0 = moundH * 0.55 + stemH * 0.44;
  const coilY1 = moundH * 0.55 + stemH * 0.82;
  const veilY = moundH * 0.55 + stemH * 0.36;

  const L = strictLayout({
    S, rCap, capH, rStemBase, rStemMid, rStemTop,
    moundH, rMound, stemH, stemTopY, bounceTravel, capPivotY,
    coilY0, coilY1, veilY, hasMiniShrooms
  });

  const matMoss = makeMat('mat_moss_base', 'stone_mineral', {
    color: pal.moss, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoMode: 'warm'
  });
  const matPebble = makeMat('mat_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'stone', aoMode: 'cool'
  });
  const matLeaf = makeMat('mat_moss_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_stem', 'organic_skin', {
    color: pal.stem, roughness: 0.64, metalness: 0.02,
    microTexture: true, microKind: 'bark', aoMode: 'warm'
  });
  const matGills = makeMat('mat_gills', 'secondary_trim', {
    color: pal.gills, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
  });
  const matCap = makeMat('mat_cap_primary', 'primary_surface', {
    color: pal.cap, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.28,
    microTexture: true, microKind: 'rubber', aoMode: 'warm'
  });
  const matSpots = makeMat('mat_cap_spots', 'cloth_accent', {
    color: pal.spots, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matSpring = makeMat('mat_spring_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const dayGlowInt = 0.24 + bounceCompression * 0.42;
  const nightGlowInt = 1.35 + bounceCompression * 0.35;
  const matGlow = makeMat('mat_glow_rune', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlowInt : dayGlowInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlowInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlowInt,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_toadstool;
    const gHex = rHex(applied.accentColor, p.glow);
    const comp = clamp(applied.bounceCompression, 0.0, 1.0, 0.0);
    if (matByName.mat_moss_base) matByName.mat_moss_base.color.set(p.moss);
    if (matByName.mat_pebble) matByName.mat_pebble.color.set(p.pebble);
    if (matByName.mat_moss_leaf) matByName.mat_moss_leaf.color.set(p.leaf);
    if (matByName.mat_stem) matByName.mat_stem.color.set(p.stem);
    if (matByName.mat_gills) matByName.mat_gills.color.set(p.gills);
    if (matByName.mat_cap_primary) matByName.mat_cap_primary.color.set(p.cap);
    if (matByName.mat_cap_spots) matByName.mat_cap_spots.color.set(p.spots);
    if (matByName.mat_spring_brass) matByName.mat_spring_brass.color.set(p.brass);
    if (matByName.mat_glow_rune) {
      matByName.mat_glow_rune.color.set(gHex);
      setDayEmissive(matByName.mat_glow_rune, gHex, 0.24 + comp * 0.42);
      setNightEmissive(matByName.mat_glow_rune, gHex, 1.35 + comp * 0.35);
    }
  });

  // 1. Grounded Mossy Root Mound & Buttresses
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound * 0.96, 0],
    [L.rMound, L.moundH * 0.28],
    [L.rMound * 0.88, L.moundH * 0.68],
    [L.rStemBase * 1.16, L.moundH * 0.96],
    [0, L.moundH]
  ], lodSeg(24, 14));
  const moundMesh = markNamedPart(makeMesh('mushroom_root_mound', moundGeo, matMoss));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.22;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rootPts = [
      [ca * L.rStemBase * 0.72, L.moundH * 1.45, sa * L.rStemBase * 0.72],
      [ca * L.rStemBase * 1.18, L.moundH * 0.78, sa * L.rStemBase * 1.18],
      [ca * L.rMound * 0.88, L.moundH * 0.22, sa * L.rMound * 0.88]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.056 * S, 0.044 * S, 0.024 * S], 8, 8, { capEnds: true });
    const rootMesh = makeMesh(`mushroom_root_${i + 1}`, rootGeo, matStem);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  for (const [ti, ang, dist] of [[1, 0.85, 0.76], [2, 2.75, 0.78], [3, -1.35, 0.74]]) {
    const tuft = makeGroundFoliageClump(`mushroom_foliage_${ti}`, matLeaf, {
      blades: 5, width: 0.055 * S, height: 0.13 * S, tiltDeg: 28
    });
    tuft.position.set(Math.cos(ang) * L.rMound * dist, L.moundH * 0.42, Math.sin(ang) * L.rMound * dist);
    tuft.rotation.y = ang + 0.5;
    animGroup.add(tuft);
  }

  // 2. Plump Elastic Stem, Veil Skirt & Spring-Coil Collar
  const stemBaseY = L.moundH * 0.55;
  const stemGeo = makeLatheProfile([
    [0, stemBaseY],
    [L.rStemBase * 0.96, stemBaseY],
    [L.rStemBase * 1.04, stemBaseY + L.stemH * 0.16],
    [L.rStemMid * 1.06, stemBaseY + L.stemH * 0.42],
    [L.rStemMid, stemBaseY + L.stemH * 0.64],
    [L.rStemTop * 0.96, stemBaseY + L.stemH * 0.86],
    [L.rStemTop * 1.08, L.stemTopY],
    [0, L.stemTopY]
  ], lodSeg(22, 14));
  const stemMesh = markNamedPart(makeMesh('mushroom_stem', stemGeo, matStem));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const veilGeo = makeLatheProfile([
    [0, L.veilY - 0.04 * S],
    [L.rStemMid * 1.24, L.veilY - 0.045 * S],
    [L.rStemMid * 1.38, L.veilY - 0.015 * S],
    [L.rStemMid * 1.06, L.veilY + 0.032 * S],
    [0, L.veilY + 0.035 * S]
  ], lodSeg(20, 12));
  const veilMesh = markNamedPart(makeMesh('mushroom_veil_collar', veilGeo, matGills));
  animGroup.add(veilMesh);
  veilGeo.dispose();

  const evalStemRadiusAtY = (y) => {
    const t = Math.max(0, Math.min(1, (y - stemBaseY) / L.stemH));
    return L.rStemMid * (1.02 + 0.14 * Math.pow(t - 0.5, 2) + 0.08 * t);
  };
  const springGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(
    (y) => evalStemRadiusAtY(y) + 0.018 * S,
    L.coilY0,
    L.coilY1 - bounceCompression * L.bounceTravel * 0.55,
    { turns: 2.5, samples: 44, thickness: 0.022 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round' }
  ));
  const springMesh = markNamedPart(makeMesh('mushroom_spring_coil', springGeo, matSpring));
  animGroup.add(springMesh);
  springGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(evalStemRadiusAtY(L.coilY0) + 0.014 * S, 0.020 * S, 8, lodSeg(20, 14)));
  const lowerCollar = makeMesh('mushroom_spring_collar_bot', lowerCollarGeo, matSpring);
  lowerCollar.rotation.x = Math.PI / 2;
  lowerCollar.position.set(0, L.coilY0, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  // 3. Prismatic Bounce Cap Pivot (Zeroed Rest Pose)
  const capBouncePivot = markNamedPart(mountPivotAtLocal('cap_bounce_pivot', animGroup, [0, L.capPivotY, 0], {
    role: 'bounce_pad',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.bounceTravel, L.bounceTravel * 0.65] },
    defaultOpenRatio: bounceCompression
  }));
  const capBounceOffset = makeOffsetGroup(capBouncePivot, 'cap_bounce_offset', {
    rot: [0, 0, 0],
    pos: [0, -bounceCompression * L.bounceTravel, 0]
  });

  const upperCollarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rStemTop * 1.04, 0.020 * S, 8, lodSeg(20, 14)));
  const upperCollar = makeMesh('mushroom_spring_collar_top', upperCollarGeo, matSpring);
  upperCollar.rotation.x = Math.PI / 2;
  upperCollar.position.set(0, -0.025 * S, 0);
  capBounceOffset.add(upperCollar);
  upperCollarGeo.dispose();

  // Analytical cap dome profile (shared by dome mesh and surface-snapped spots)
  const capProfilePts = [
    [0, -0.02 * S],
    [L.rStemTop * 0.88, -0.02 * S],
    [L.rCap * 0.86, 0.01 * S],
    [L.rCap * 0.985, L.capH * 0.14],
    [L.rCap, L.capH * 0.30],
    [L.rCap * 0.93, L.capH * 0.54],
    [L.rCap * 0.76, L.capH * 0.77],
    [L.rCap * 0.50, L.capH * 0.93],
    [L.rCap * 0.24, L.capH * 0.99],
    [0, L.capH]
  ];
  const capGeo = makeLatheProfile(capProfilePts, lodSeg(28, 18));
  const capMesh = markNamedPart(makeMesh('mushroom_cap_dome', capGeo, matCap));
  capBounceOffset.add(capMesh);
  capGeo.dispose();

  // Fluted under-cap gill core + 12 radial gill fins
  const gillCoreGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rCap * 0.83, -0.008 * S],
    [L.rCap * 0.86, 0.022 * S],
    [0, 0.045 * S]
  ], lodSeg(22, 14));
  const gillCore = markNamedPart(makeMesh('mushroom_gill_core', gillCoreGeo, matGills));
  capBounceOffset.add(gillCore);
  gillCoreGeo.dispose();

  const gillLen = Math.max(0.12 * S, L.rCap * 0.80 - L.rStemTop * 0.86);
  const gillBladeGeo = makeRoundedBox(0.016 * S, 0.036 * S, gillLen, 0.005 * S, 1, 2.4);
  for (let gi = 0; gi < 12; gi++) {
    const ang = (gi / 12) * Math.PI * 2;
    const midR = L.rStemTop * 0.86 + gillLen * 0.5;
    const gill = makeMesh(`mushroom_gill_rib_${gi + 1}`, gillBladeGeo, matGills, false);
    gill.position.set(Math.sin(ang) * midR, -0.016 * S, Math.cos(ang) * midR);
    gill.rotation.y = ang;
    capBounceOffset.add(gill);
  }
  gillBladeGeo.dispose();

  // Localized bioluminescent rim piping + 6 under-rim spore pearls (<= 10% emissive area)
  const glowRingGeo = new THREE.TorusGeometry(L.rCap * 0.865, 0.012 * S, 8, lodSeg(26, 16));
  const glowRing = markNamedPart(makeMesh('mushroom_glow_rim', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, -0.006 * S, 0);
  capBounceOffset.add(glowRing);
  glowRingGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let bi = 0; bi < 6; bi++) {
    const ang = (bi / 6) * Math.PI * 2 + Math.PI / 12;
    const bead = makeMesh(`mushroom_glow_bead_${bi + 1}`, beadGeo, matGlow, false);
    bead.position.set(Math.sin(ang) * L.rCap * 0.84, -0.022 * S, Math.cos(ang) * L.rCap * 0.84);
    bead.rotation.set(0.35, ang, 0.25);
    capBounceOffset.add(bead);
  }
  beadGeo.dispose();

  // 8 Asymmetric Raised Toadstool Spots Conformed to Cap Dome
  const spotConfigs = [
    { az: 0.25, elev: 0.52, r: 0.135 },
    { az: 1.18, elev: 0.68, r: 0.105 },
    { az: 2.05, elev: 0.46, r: 0.145 },
    { az: 2.95, elev: 0.64, r: 0.115 },
    { az: 3.82, elev: 0.48, r: 0.130 },
    { az: 4.72, elev: 0.66, r: 0.100 },
    { az: 5.48, elev: 0.50, r: 0.125 },
    { az: 0.72, elev: 0.82, r: 0.088 }
  ];
  const upAxis = new THREE.Vector3(0, 1, 0);
  for (let si = 0; si < spotConfigs.length; si++) {
    const sc = spotConfigs[si];
    const rSpot = sc.r * (L.rCap / (0.64 * S)) * S;
    const spotGeo = makeSmoothBlob(rSpot, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 0.36, scaleZ: 0.94, seed: 11 + si * 5
    });
    const spot = makeMesh(`mushroom_spot_${si + 1}`, spotGeo, matSpots);
    // Interpolate cap dome radius/height and outward normal at elevation parameter
    const u = sc.elev;
    const domeR = L.rCap * Math.cos(u * Math.PI * 0.48);
    const domeY = L.capH * (0.24 + 0.76 * Math.sin(u * Math.PI * 0.50));
    const nx = Math.cos(sc.az) * Math.sin((1 - u) * Math.PI * 0.46);
    const ny = Math.cos((1 - u) * Math.PI * 0.46);
    const nz = Math.sin(sc.az) * Math.sin((1 - u) * Math.PI * 0.46);
    const norm = new THREE.Vector3(nx, ny, nz).normalize();
    const embed = rSpot * 0.22;
    spot.position.set(
      Math.cos(sc.az) * domeR - norm.x * embed,
      domeY - norm.y * embed,
      Math.sin(sc.az) * domeR - norm.z * embed
    );
    spot.quaternion.setFromUnitVectors(upAxis, norm);
    capBounceOffset.add(spot);
    spotGeo.dispose();
  }

  // Top-Down Bounce Target Emblem Decal (Circular, Crisp Jump Affordance)
  const matTargetDecal = makeCanvasDecal('mat_bounce_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
  });
  const decalDia = Math.min(L.rCap * 0.68, 0.46 * S);
  mountSurfaceDecal('mushroom_bounce_emblem', capMesh, matTargetDecal, [decalDia, decalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: capBounceOffset
  });

  // 4. Optional Asymmetric Baby Side Mushrooms & Forest Pebbles (Structure Knob)
  if (L.hasMiniShrooms) {
    const miniDefs = [
      { idx: 1, ang: 0.62, dist: L.rMound * 0.78, h: 0.26 * S, rMiniCap: 0.155 * S, lean: 0.10 * S },
      { idx: 2, ang: 3.65, dist: L.rMound * 0.80, h: 0.19 * S, rMiniCap: 0.120 * S, lean: 0.07 * S }
    ];
    for (const md of miniDefs) {
      const bx = Math.cos(md.ang) * md.dist;
      const bz = Math.sin(md.ang) * md.dist;
      const tx = bx + Math.cos(md.ang) * md.lean;
      const tz = bz + Math.sin(md.ang) * md.lean;
      const miniStemGeo = makeTaperedTube([
        [bx, L.moundH * 0.32, bz],
        [(bx + tx) * 0.5, L.moundH * 0.42 + md.h * 0.52, (bz + tz) * 0.5],
        [tx, L.moundH * 0.45 + md.h, tz]
      ], [0.044 * S, 0.032 * S, 0.036 * S], 8, 8, { capEnds: true });
      const miniStem = markNamedPart(makeMesh(`mini_shroom_stem_${md.idx}`, miniStemGeo, matStem));
      animGroup.add(miniStem);
      miniStemGeo.dispose();

      const mCapH = md.rMiniCap * 0.72;
      const miniCapGeo = makeLatheProfile([
        [0, 0],
        [md.rMiniCap * 0.88, 0.006 * S],
        [md.rMiniCap, mCapH * 0.32],
        [md.rMiniCap * 0.76, mCapH * 0.78],
        [0, mCapH]
      ], lodSeg(16, 10));
      const miniCap = markNamedPart(makeMesh(`mini_shroom_cap_${md.idx}`, miniCapGeo, matCap));
      miniCap.position.set(tx, L.moundH * 0.42 + md.h - 0.014 * S, tz);
      miniCap.rotation.set(Math.sin(md.ang) * 0.22, md.ang, -Math.cos(md.ang) * 0.22);
      animGroup.add(miniCap);
      miniCapGeo.dispose();

      const miniSpotGeo = makeSmoothBlob(md.rMiniCap * 0.22, {
        wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 30 + md.idx
      });
      const miniSpot = makeMesh(`mini_shroom_spot_${md.idx}`, miniSpotGeo, matSpots);
      miniSpot.position.set(0, mCapH * 0.92, 0);
      miniCap.add(miniSpot);
      miniSpotGeo.dispose();
    }

    const pebbleDefs = [
      { idx: 1, ang: -0.58, dist: L.rMound * 0.88, rPeb: 0.072 * S },
      { idx: 2, ang: 2.15, dist: L.rMound * 0.90, rPeb: 0.058 * S },
      { idx: 3, ang: -2.05, dist: L.rMound * 0.86, rPeb: 0.064 * S }
    ];
    for (const pd of pebbleDefs) {
      const pebGeo = makeSmoothBlob(pd.rPeb, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: 1.18, scaleY: 0.56, scaleZ: 0.92, seed: 50 + pd.idx * 7
      });
      const peb = makeMesh(`root_pebble_${pd.idx}`, pebGeo, matPebble);
      peb.position.set(Math.cos(pd.ang) * pd.dist, pd.rPeb * 0.42, Math.sin(pd.ang) * pd.dist);
      peb.rotation.set((rand() - 0.5) * 0.14, pd.ang, (rand() - 0.5) * 0.14);
      animGroup.add(peb);
      pebGeo.dispose();
    }
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', capBounceOffset, [0, L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_emitter', capBounceOffset, [0, -0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([moundMesh, stemMesh], {
    name: 'col_mushroom_stem',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([capMesh, gillCore], {
    name: 'col_mushroom_cap',
    type: 'box',
    parentNode: capBounceOffset,
    layer: 'mechanism'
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