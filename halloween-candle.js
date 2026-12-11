// Asset: halloween_candle | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted Gothic Halloween candle cluster on a footed brass chamberstick saucer with wax drips, stamped seal, and optional carved pumpkin charm.
export const meta = {
  id: 'halloween_candle',
  name: 'Halloween Candle',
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
  sceneTags: ['halloween', 'candle', 'holiday', 'spooky', 'pumpkin', 'gothic', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Hero candle flame tip anchor for dynamic fire or ember VFX',
    slot_2: 'Front saucer deck accent slot for charms or small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pumpkin_ember',
      options: ['pumpkin_ember', 'witch_amethyst', 'bone_gothic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.22,
      max: 0.48,
      step: 0.02
    },
    candleCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSpookyDecor: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Trio Candle',
      values: { colorway: 'pumpkin_ember', accentColor: '', candleHeight: 0.34, candleCount: 3, hasSpookyDecor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Crypt Taper',
      values: { colorway: 'bone_gothic', accentColor: '', candleHeight: 0.24, candleCount: 1, hasSpookyDecor: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Witch Candelabra',
      values: { colorway: 'witch_amethyst', accentColor: '', candleHeight: 0.46, candleCount: 3, hasSpookyDecor: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Haunted Midnight Glow',
      values: { colorway: 'witch_amethyst', accentColor: '#39FF88', candleHeight: 0.36, candleCount: 3, hasSpookyDecor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Pumpkin Sconce',
      values: { colorway: 'pumpkin_ember', accentColor: '#FF9E2C', candleHeight: 0.30, candleCount: 2, hasSpookyDecor: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'jack_o_lantern_pumpkin',
    'gothic_iron_lantern',
    'witch_brewing_cauldron',
    'spooky_potion_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pumpkin_ember', 'witch_amethyst', 'bone_gothic'], 'pumpkin_ember');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.22, 0.48, 0.34);
  const candleCount = clampInt(options.candleCount, 1, 3, 3);
  const hasSpookyDecor = options.hasSpookyDecor !== undefined ? Boolean(options.hasSpookyDecor) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, candleCount, hasSpookyDecor, nightMode, scale: scaleVal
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
    pumpkin_ember: {
      wax: '#E87424',
      waxDrip: '#F2933E',
      brass: '#D4A24C',
      iron: '#3A3E47',
      seal: '#9E2A3B',
      pumpkin: '#DF641E',
      stem: '#4E6B32',
      flame: '#FF9E2C',
      halo: '#FFD166'
    },
    witch_amethyst: {
      wax: '#6F4296',
      waxDrip: '#8E5EC0',
      brass: '#C99E4E',
      iron: '#2F303B',
      seal: '#3B8C5A',
      pumpkin: '#D96B27',
      stem: '#445E2C',
      flame: '#B565FF',
      halo: '#E0A8FF'
    },
    bone_gothic: {
      wax: '#EDE3CE',
      waxDrip: '#F7EFE0',
      brass: '#B89352',
      iron: '#353942',
      seal: '#8C2332',
      pumpkin: '#D46624',
      stem: '#594A36',
      flame: '#FF9E2C',
      halo: '#FFE08A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pumpkin_ember;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const rSaucer = (candleCount === 1 ? 0.165 : 0.225) * S;
  const rSaucerInner = rSaucer * 0.86;
  const footH = 0.028 * S;
  const saucerDeckY = footH + 0.030 * S;
  const saucerRimY = footH + 0.062 * S;
  const rCandle1 = 0.064 * S;
  const hCandle1 = candleHeight * S;
  const rCandle2 = 0.046 * S;
  const hCandle2 = candleHeight * 0.70 * S;
  const rCandle3 = 0.040 * S;
  const hCandle3 = candleHeight * 0.50 * S;
  const c1X = candleCount === 1 ? 0 : -0.025 * S;
  const c1Z = candleCount === 1 ? 0 : -0.022 * S;
  const c2X = 0.078 * S;
  const c2Z = 0.058 * S;
  const c3X = -0.098 * S;
  const c3Z = 0.078 * S;
  const rPumpkin = 0.038 * S;
  const pumpkinX = candleCount === 1 ? 0.088 * S : 0.010 * S;
  const pumpkinZ = candleCount === 1 ? 0.062 * S : 0.132 * S;

  const L = strictLayout({
    S, rSaucer, rSaucerInner, footH, saucerDeckY, saucerRimY,
    rCandle1, hCandle1, rCandle2, hCandle2, rCandle3, hCandle3,
    c1X, c1Z, c2X, c2Z, c3X, c3Z,
    rPumpkin, pumpkinX, pumpkinZ,
    candleCount, hasSpookyDecor
  });

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matWaxDrip = makeMat('mat_candle_drip', 'primary_surface', {
    color: pal.waxDrip, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_saucer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_saucer_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.76, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'metal'
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#232226', roughness: 0.90, metalness: 0.0
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.42, metalness: 0.04
  });
  const matPumpkin = makeMat('mat_mini_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.1 : 0.85,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.1,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: haloHex, roughness: 0.10, metalness: 0.0,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.45,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pumpkin_ember;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_candle_drip) matByName.mat_candle_drip.color.set(p.waxDrip);
    if (matByName.mat_saucer_brass) matByName.mat_saucer_brass.color.set(p.brass);
    if (matByName.mat_saucer_iron) matByName.mat_saucer_iron.color.set(p.iron);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_mini_pumpkin) matByName.mat_mini_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_flame_core, fHex, 2.1);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.45);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.45);
    }
  });

  // 1. Footed Gothic Chamberstick Saucer Base
  const saucerPts = [
    [0, L.footH * 0.55],
    [L.rSaucer * 0.66, L.footH * 0.55],
    [L.rSaucer * 0.78, L.footH * 0.95],
    [L.rSaucer * 0.94, L.saucerRimY - 0.014 * S],
    [L.rSaucer * 1.03, L.saucerRimY - 0.004 * S],
    [L.rSaucer * 1.01, L.saucerRimY + 0.005 * S],
    [L.rSaucer * 0.93, L.saucerRimY + 0.003 * S],
    [L.rSaucer * 0.85, L.saucerDeckY + 0.004 * S],
    [L.rSaucer * 0.72, L.saucerDeckY],
    [0, L.saucerDeckY]
  ];
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile(saucerPts, 28, null, 28));
  const saucerMesh = markNamedPart(makeMesh('candle_saucer_base', saucerGeo, matBrass));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const innerRingPts = [
    [0, L.saucerDeckY - 0.004 * S],
    [L.rSaucer * 0.82, L.saucerDeckY - 0.004 * S],
    [L.rSaucer * 0.84, L.saucerDeckY + 0.004 * S],
    [L.rSaucer * 0.78, L.saucerDeckY + 0.005 * S],
    [0, L.saucerDeckY + 0.005 * S]
  ];
  const innerTrayGeo = makeLatheProfile(innerRingPts, 24, null, 32);
  const innerTray = makeMesh('saucer_iron_inlay', innerTrayGeo, matIron);
  animGroup.add(innerTray);
  innerTrayGeo.dispose();

  // 4 chunky bun/claw feet resting flat on y = 0
  const footGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.18, seed: 11
  });
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const fx = Math.cos(ang) * L.rSaucer * 0.68;
    const fz = Math.sin(ang) * L.rSaucer * 0.68;
    const foot = makeMesh(`saucer_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(fx, 0.015 * S, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 8 chunky 1.5x brass rim studs
  const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`saucer_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * L.rSaucer * 0.97, L.saucerRimY + 0.004 * S, Math.sin(ang) * L.rSaucer * 0.97);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Curved C-scroll finger ring handle on +X side
  const handlePts = [
    [L.rSaucer * 0.88, L.saucerRimY - 0.016 * S, 0],
    [L.rSaucer * 1.18, L.saucerRimY + 0.012 * S, 0],
    [L.rSaucer * 1.32, L.saucerRimY + 0.055 * S, 0],
    [L.rSaucer * 1.24, L.saucerRimY + 0.098 * S, 0],
    [L.rSaucer * 1.05, L.saucerRimY + 0.105 * S, 0],
    [L.rSaucer * 0.96, L.saucerRimY + 0.072 * S, 0],
    [L.rSaucer * 1.04, L.saucerRimY + 0.036 * S, 0],
    [L.rSaucer * 0.86, L.saucerDeckY + 0.008 * S, 0]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    handlePts,
    [0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S, 0.010 * S, 0.011 * S, 0.013 * S],
    18, 8, { profile: 'strap', aspect: 0.65, capEnds: true }
  ));
  const handleMesh = markNamedPart(makeMesh('saucer_finger_handle', handleGeo, matBrass));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const handleCollar = makeMesh('saucer_handle_collar', collarGeo, matIron);
  handleCollar.position.set(L.rSaucer * 0.93, L.saucerRimY - 0.012 * S, 0);
  animGroup.add(handleCollar);
  collarGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.026 * S, 0.024 * S], [0, 0.038 * S], [-0.026 * S, 0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const thumbRest = makeMesh('saucer_handle_thumb_rest', thumbRestGeo, matBrass);
  thumbRest.position.set(L.rSaucer * 1.15, L.saucerRimY + 0.104 * S, 0);
  thumbRest.rotation.set(0, Math.PI * 0.5, -0.35);
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // Back-3/4 decorative wrought-iron Gothic scroll finial on -Z rim
  const backCrestPts = [
    [-0.042 * S, 0],
    [0.042 * S, 0],
    [0.032 * S, 0.032 * S],
    [0.016 * S, 0.048 * S],
    [0, 0.068 * S],
    [-0.016 * S, 0.048 * S],
    [-0.032 * S, 0.032 * S]
  ];
  const backCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    backCrestPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const backCrest = markNamedPart(makeMesh('saucer_back_crest', backCrestGeo, matIron));
  backCrest.position.set(0, L.saucerRimY - 0.008 * S, -L.rSaucer * 0.94);
  animGroup.add(backCrest);
  backCrestGeo.dispose();

  // 2. Sculpted Pillar Candles + Holders + Organic Wax Drips + Wicks + Flames
  const candleSpecs = [
    { idx: 1, x: L.c1X, z: L.c1Z, r: L.rCandle1, h: L.hCandle1, drips: 5, tiltX: 0.0, tiltZ: 0.0 }
  ];
  if (L.candleCount >= 2) {
    candleSpecs.push({ idx: 2, x: L.c2X, z: L.c2Z, r: L.rCandle2, h: L.hCandle2, drips: 4, tiltX: 0.02, tiltZ: -0.025 });
  }
  if (L.candleCount >= 3) {
    candleSpecs.push({ idx: 3, x: L.c3X, z: L.c3Z, r: L.rCandle3, h: L.hCandle3, drips: 3, tiltX: -0.022, tiltZ: 0.028 });
  }

  let heroCandleMesh = null;
  let heroFlameTopY = L.saucerDeckY + L.hCandle1 + 0.095 * S;

  for (const spec of candleSpecs) {
    const baseY = L.saucerDeckY - 0.004 * S;
    const cupH = 0.024 * S;

    // Brass candle holder collar cup
    const cupPts = [
      [0, 0],
      [spec.r * 1.18, 0],
      [spec.r * 1.24, cupH * 0.55],
      [spec.r * 1.16, cupH],
      [spec.r * 1.04, cupH],
      [0, cupH * 0.7]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 18, null, 28));
    const cupMesh = makeMesh(`candle_cup_${spec.idx}`, cupGeo, matBrass);
    cupMesh.position.set(spec.x, baseY, spec.z);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // Slightly organic tapered wax pillar with melted top well
    const wellDrop = 0.018 * S;
    const pillarPts = [
      [0, 0],
      [spec.r * 1.02, 0],
      [spec.r * 1.04, spec.h * 0.14],
      [spec.r * 0.99, spec.h * 0.52],
      [spec.r * 0.96, spec.h * 0.86],
      [spec.r * 1.01, spec.h * 0.97],
      [spec.r * 0.90, spec.h],
      [spec.r * 0.68, spec.h - wellDrop * 0.65],
      [spec.r * 0.36, spec.h - wellDrop],
      [0, spec.h - wellDrop]
    ];
    const pillarGeo = makeLatheProfile(pillarPts, 22, null, 34);
    const pillarMesh = markNamedPart(makeMesh(`candle_pillar_${spec.idx}`, pillarGeo, matWax));
    pillarMesh.position.set(spec.x, baseY + cupH * 0.45, spec.z);
    pillarMesh.rotation.set(spec.tiltX, 0, spec.tiltZ);
    animGroup.add(pillarMesh);
    pillarGeo.dispose();
    if (spec.idx === 1) heroCandleMesh = pillarMesh;

    const pillarBaseY = baseY + cupH * 0.45;
    const topRimY = pillarBaseY + spec.h;
    const wellY = topRimY - wellDrop;

    // Organic melted wax drips hugging the candle perimeter
    for (let d = 0; d < spec.drips; d++) {
      const az = (d / spec.drips) * Math.PI * 2 + spec.idx * 0.65 + (rand() - 0.5) * 0.35;
      const dripLen = spec.h * (0.22 + rand() * 0.34);
      const rSurf = spec.r * 0.985;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const dripPts = [
        [spec.x + dx * rSurf * 0.90, topRimY - 0.002 * S, spec.z + dz * rSurf * 0.90],
        [spec.x + dx * (rSurf + 0.005 * S), topRimY - dripLen * 0.14, spec.z + dz * (rSurf + 0.005 * S)],
        [spec.x + dx * (rSurf + 0.004 * S), topRimY - dripLen * 0.55, spec.z + dz * (rSurf + 0.004 * S)],
        [spec.x + dx * (rSurf + 0.006 * S), topRimY - dripLen * 0.88, spec.z + dz * (rSurf + 0.006 * S)],
        [spec.x + dx * (rSurf + 0.003 * S), topRimY - dripLen, spec.z + dz * (rSurf + 0.003 * S)]
      ];
      const rDrip = (0.0075 + rand() * 0.003) * S;
      const dripGeo = makeTaperedTube(
        dripPts,
        [rDrip * 1.15, rDrip * 0.95, rDrip * 0.78, rDrip * 1.25, rDrip * 0.45],
        10, 7, { capEnds: true }
      );
      const dripMesh = makeMesh(`candle_${spec.idx}_drip_${d + 1}`, dripGeo, matWaxDrip);
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    // Charred curved wick
    const wickH = 0.028 * S;
    const wickPts = [
      [spec.x, wellY - 0.006 * S, spec.z],
      [spec.x + 0.002 * S, wellY + wickH * 0.55, spec.z + 0.001 * S],
      [spec.x + 0.005 * S, wellY + wickH, spec.z + 0.003 * S]
    ];
    const wickGeo = makeTaperedTube(wickPts, [0.0042 * S, 0.0036 * S, 0.0028 * S], 6, 6, { capEnds: true });
    const wickMesh = makeMesh(`candle_${spec.idx}_wick`, wickGeo, matWick);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    // Sculpted teardrop flame core + subtle translucent outer flame halo
    const flameH = (spec.idx === 1 ? 0.088 : spec.idx === 2 ? 0.072 : 0.060) * S;
    const rFlame = flameH * 0.28;
    const flameBaseY = wellY + wickH * 0.72;
    const flameCorePts = [
      [0, 0],
      [rFlame * 0.86, flameH * 0.22],
      [rFlame * 0.96, flameH * 0.42],
      [rFlame * 0.62, flameH * 0.70],
      [rFlame * 0.24, flameH * 0.90],
      [0, flameH]
    ];
    const flameCoreGeo = makeLatheProfile(flameCorePts, 14, null, 40);
    const flameCore = markNamedPart(makeMesh(`candle_${spec.idx}_flame_core`, flameCoreGeo, matFlameCore, false));
    flameCore.position.set(spec.x + 0.003 * S, flameBaseY, spec.z + 0.002 * S);
    animGroup.add(flameCore);
    flameCoreGeo.dispose();

    const flameHaloPts = [
      [0, -flameH * 0.04],
      [rFlame * 1.28, flameH * 0.22],
      [rFlame * 1.42, flameH * 0.44],
      [rFlame * 0.96, flameH * 0.74],
      [rFlame * 0.40, flameH * 0.96],
      [0, flameH * 1.12]
    ];
    const flameHaloGeo = makeLatheProfile(flameHaloPts, 14, null, 40);
    const flameHalo = makeMesh(`candle_${spec.idx}_flame_halo`, flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(spec.x + 0.003 * S, flameBaseY, spec.z + 0.002 * S);
    animGroup.add(flameHalo);
    flameHaloGeo.dispose();

    if (spec.idx === 1) {
      heroFlameTopY = flameBaseY + flameH * 1.05;
    }
  }

  // 3. Stamped Wax Seal Medallion + Circular Gothic Crest Decal on Hero Candle Front
  const sealR = L.rCandle1 * 0.48;
  const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [sealR * 1.04, 0],
    [sealR * 1.08, 0.006 * S],
    [sealR * 0.98, 0.013 * S],
    [0, 0.013 * S]
  ], 18, null, 28));
  const sealPuck = markNamedPart(makeMesh('candle_wax_seal', sealGeo, matSeal));
  sealPuck.rotation.x = Math.PI * 0.5;
  sealPuck.position.set(L.c1X, L.saucerDeckY + L.hCandle1 * 0.48, L.c1Z + L.rCandle1 * 0.94);
  animGroup.add(sealPuck);
  sealGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_halloween_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#4A1320';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B454';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    // Crescent moon
    ctx2d.fillStyle = '#F7D27A';
    ctx2d.beginPath();
    ctx2d.arc(cx - 8, cy - 8, rad * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4A1320';
    ctx2d.beginPath();
    ctx2d.arc(cx + 12, cy - 16, rad * 0.40, 0, Math.PI * 2);
    ctx2d.fill();
    // Stylized bat silhouette
    ctx2d.fillStyle = '#E5B454';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 4);
    ctx2d.quadraticCurveTo(cx - 28, cy - 18, cx - 52, cy + 12);
    ctx2d.quadraticCurveTo(cx - 26, cy + 8, cx - 12, cy + 26);
    ctx2d.lineTo(cx, cy + 18);
    ctx2d.lineTo(cx + 12, cy + 26);
    ctx2d.quadraticCurveTo(cx + 26, cy + 8, cx + 52, cy + 12);
    ctx2d.quadraticCurveTo(cx + 28, cy - 18, cx, cy + 4);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

  const sealDiameter = sealR * 1.72;
  mountSurfaceDecal('candle_seal_crest', sealPuck, matSealDecal, [sealDiameter, sealDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4. Optional Spooky Decor: Mini Carved Jack-o'-Lantern Pumpkin & Brass Bat Finial
  if (L.hasSpookyDecor) {
    const pY = L.saucerDeckY + L.rPumpkin * 0.72;
    const lobeGeo = makeSmoothBlob(L.rPumpkin * 0.78, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.68, scaleY: 0.86, scaleZ: 0.92, seed: 23
    });
    for (let li = 0; li < 6; li++) {
      const ang = (li / 6) * Math.PI * 2;
      const lobe = makeMesh(`mini_pumpkin_lobe_${li + 1}`, lobeGeo, matPumpkin);
      lobe.position.set(
        L.pumpkinX + Math.cos(ang) * L.rPumpkin * 0.34,
        pY,
        L.pumpkinZ + Math.sin(ang) * L.rPumpkin * 0.34
      );
      lobe.rotation.y = -ang;
      animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const stemPts = [
      [L.pumpkinX, pY + L.rPumpkin * 0.62, L.pumpkinZ],
      [L.pumpkinX + 0.004 * S, pY + L.rPumpkin * 0.98, L.pumpkinZ - 0.003 * S],
      [L.pumpkinX + 0.012 * S, pY + L.rPumpkin * 1.18, L.pumpkinZ - 0.008 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.008 * S, 0.006 * S, 0.0035 * S], 7, 6, { capEnds: true });
    const stemMesh = markNamedPart(makeMesh('mini_pumpkin_stem', stemGeo, matStem));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    // Glowing carved Jack-o'-lantern triangle eyes & grin
    const eyeGeo = makeBeveledExtrude(
      [[-0.007 * S, -0.005 * S], [0.007 * S, -0.005 * S], [0, 0.008 * S]],
      0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
    );
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const pEye = makeMesh(`mini_pumpkin_eye_${side}`, eyeGeo, matFlameCore, false);
      pEye.position.set(L.pumpkinX + sx * 0.013 * S, pY + 0.007 * S, L.pumpkinZ + L.rPumpkin * 0.95);
      pEye.rotation.y = sx * 0.24;
      animGroup.add(pEye);
    }
    eyeGeo.dispose();

    const grinGeo = makeBeveledExtrude(
      [
        [-0.018 * S, 0.003 * S],
        [-0.009 * S, -0.006 * S],
        [0, -0.003 * S],
        [0.009 * S, -0.006 * S],
        [0.018 * S, 0.003 * S],
        [0.012 * S, -0.001 * S],
        [0, 0.001 * S],
        [-0.012 * S, -0.001 * S]
      ],
      0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
    );
    const pGrin = makeMesh('mini_pumpkin_grin', grinGeo, matFlameCore, false);
    pGrin.position.set(L.pumpkinX, pY - 0.009 * S, L.pumpkinZ + L.rPumpkin * 0.96);
    animGroup.add(pGrin);
    grinGeo.dispose();

    // Perched wrought-iron bat ornament on the back Gothic crest
    const batPts = [
      [0, 0.010 * S],
      [0.014 * S, 0.022 * S],
      [0.036 * S, 0.034 * S],
      [0.062 * S, 0.020 * S],
      [0.044 * S, 0.004 * S],
      [0.026 * S, 0.008 * S],
      [0.012 * S, -0.008 * S],
      [0, -0.004 * S],
      [-0.012 * S, -0.008 * S],
      [-0.026 * S, 0.008 * S],
      [-0.044 * S, 0.004 * S],
      [-0.062 * S, 0.020 * S],
      [-0.036 * S, 0.034 * S],
      [-0.014 * S, 0.022 * S]
    ];
    const batGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      batPts, 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const batOrnament = markNamedPart(makeMesh('saucer_bat_ornament', batGeo, matBrass));
    batOrnament.position.set(0, L.saucerRimY + 0.058 * S, -L.rSaucer * 0.94);
    animGroup.add(batOrnament);
    batGeo.dispose();
  }

  // 5. Sockets & Physics Collider
  addSocket('slot_1', animGroup, [L.c1X, heroFlameTopY, L.c1Z], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_2', animGroup, [L.pumpkinX, L.saucerDeckY + 0.005 * S, L.pumpkinZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_halloween_candle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (heroCandleMesh) {
    heroCandleMesh.userData.isHeroPillar = true;
  }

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