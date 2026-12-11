// Asset: urban_street_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted cast-iron urban street lamp with cantilever arm(s), glass lantern, civic sign & day/night glow

export const meta = {
  id: 'urban_street_lamp',
  name: 'Urban Street Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'lamp', 'streetlight', 'lantern', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial tip for perched birds, banners, or status markers',
    slot_1: 'Primary lantern emitter center for light halo or bug-swarm VFX',
    wall_mount: 'Mid-pole front bracket mount for posters, cameras, or small street fixtures'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_charcoal',
      options: ['metro_charcoal', 'heritage_bronze', 'civic_teal']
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
    armCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Boulevard Lamp',
      values: { colorway: 'metro_charcoal', accentColor: '', lampHeight: 3.4, armCount: 'single', hasStreetSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Lamp',
      values: { colorway: 'metro_charcoal', accentColor: '', lampHeight: 2.6, armCount: 'single', hasStreetSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Twin Boulevard Lamp',
      values: { colorway: 'heritage_bronze', accentColor: '', lampHeight: 4.2, armCount: 'double', hasStreetSign: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Streetlight Glow',
      values: { colorway: 'civic_teal', accentColor: '#FF9E2C', lampHeight: 3.6, armCount: 'single', hasStreetSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Park Promenade Lamp',
      values: { colorway: 'heritage_bronze', accentColor: '#00E5FF', lampHeight: 3.2, armCount: 'double', hasStreetSign: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'city_fire_hydrant',
    'street_traffic_bollard',
    'sidewalk_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_charcoal', 'heritage_bronze', 'civic_teal'], 'metro_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.6, 4.2, 3.4);
  const armCount = pick(options.armCount, ['single', 'double'], 'single');
  const hasStreetSign = options.hasStreetSign !== undefined ? Boolean(options.hasStreetSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, armCount, hasStreetSign, nightMode, scale: scaleVal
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
    metro_charcoal:  { pole: '#3A424D', iron: '#282E36', trim: '#D4A24C', plinth: '#7B828C', glow: '#FFAE42', signBg: '#1E4D3B', signInk: '#FFF6E5' },
    heritage_bronze: { pole: '#4E3C2C', iron: '#32261C', trim: '#E0B254', plinth: '#88837A', glow: '#FF9E2C', signBg: '#273A54', signInk: '#FFF6E5' },
    civic_teal:      { pole: '#2E555A', iron: '#223338', trim: '#C4CDD6', plinth: '#7D868E', glow: '#FFE29A', signBg: '#253D52', signInk: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_charcoal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.14 * S;
  const rPlinth = 0.24 * S;
  const baseH = 0.62 * S;
  const rBaseBot = 0.17 * S;
  const rBaseTop = 0.088 * S;
  const shaftBotY = plinthH + baseH - 0.02 * S;
  const shaftTopY = totalH - 0.24 * S;
  const rShaftBot = 0.068 * S;
  const rShaftTop = 0.044 * S;
  const finialTopY = totalH;
  const armAttachY = shaftTopY - 0.18 * S;
  const armReach = (armCount === 'double' ? 0.68 : 0.78) * S;
  const armPeakY = totalH + 0.06 * S;
  const lanternTopY = armPeakY - 0.11 * S;
  const hoodH = 0.13 * S;
  const rHood = 0.21 * S;
  const globeH = 0.25 * S;
  const rGlobe = 0.125 * S;
  const rCore = 0.056 * S;
  const signY = shaftBotY + (shaftTopY - shaftBotY) * 0.66;
  const signArmLen = 0.56 * S;
  const signW = 0.44 * S;
  const signH = 0.16 * S;
  const signD = 0.028 * S;
  const isDouble = armCount === 'double';

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, baseH, rBaseBot, rBaseTop,
    shaftBotY, shaftTopY, rShaftBot, rShaftTop, finialTopY,
    armAttachY, armReach, armPeakY, lanternTopY, hoodH, rHood,
    globeH, rGlobe, rCore, signY, signArmLen, signW, signH, signD,
    isDouble, hasStreetSign
  });

  const matPole = makeMat('mat_lamp_pole', 'primary_surface', {
    color: pal.pole,
    roughness: 0.46,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_lamp_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_lamp_emitter', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matSensorLed = makeMat('mat_sensor_led', 'emissive_core', {
    color: '#00E5FF',
    roughness: 0.14,
    metalness: 0.05,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_charcoal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_pole) matByName.mat_lamp_pole.color.set(p.pole);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_plinth) matByName.mat_lamp_plinth.color.set(p.plinth);
    if (matByName.mat_lamp_emitter) {
      matByName.mat_lamp_emitter.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_emitter, gHex, 0.16);
      setNightEmissive(matByName.mat_lamp_emitter, gHex, 1.85);
    }
    if (matByName.mat_sensor_led) {
      setDayEmissive(matByName.mat_sensor_led, '#00E5FF', 0.20);
      setNightEmissive(matByName.mat_sensor_led, '#00E5FF', 1.25);
    }
  });

  // 1. Concrete Sidewalk Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.016 * S],
    [0.013 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * L.rPlinth * 0.72, L.plinthH - 0.004 * S, Math.sin(ang) * L.rPlinth * 0.72);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal Base & Rear Maintenance Hatch
  const pedY0 = L.plinthH - 0.012 * S;
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, pedY0],
    [L.rBaseBot * 1.12, pedY0],
    [L.rBaseBot * 1.12, pedY0 + 0.055 * S],
    [L.rBaseBot * 0.98, pedY0 + 0.095 * S],
    [L.rBaseBot * 0.92, pedY0 + L.baseH * 0.42],
    [L.rBaseBot * 0.76, pedY0 + L.baseH * 0.76],
    [L.rBaseTop * 1.24, pedY0 + L.baseH * 0.88],
    [L.rBaseTop * 1.28, pedY0 + L.baseH * 0.94],
    [L.rBaseTop, pedY0 + L.baseH],
    [0, pedY0 + L.baseH]
  ], lodSeg(12, 8), null, 36));
  const pedestalMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matPole));
  animGroup.add(pedestalMesh);
  pedGeo.dispose();

  const hatchW = 0.115 * S;
  const hatchH = 0.24 * S;
  const hatchD = 0.036 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(hatchW, hatchH, hatchD, 0.018 * S, 0.014 * S, 0.006 * S, { face: '-z' }));
  const hatchMesh = markNamedPart(makeMesh('lamp_service_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, pedY0 + L.baseH * 0.45, -(L.rBaseBot * 0.88 + hatchD * 0.35));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hatchLockGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 8);
  const hatchLock = makeMesh('lamp_hatch_lock', hatchLockGeo, matTrim);
  hatchLock.rotation.x = Math.PI / 2;
  hatchLock.position.set(0, pedY0 + L.baseH * 0.45 + hatchH * 0.26, -(L.rBaseBot * 0.88 + hatchD * 0.82));
  animGroup.add(hatchLock);
  hatchLockGeo.dispose();

  const matServiceDecal = makeCanvasDecal('mat_lamp_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V', w * 0.5, h * 0.36, w - 24);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('UNIT 04', w * 0.5, h * 0.70, w - 24);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('lamp_service_plate', hatchMesh, matServiceDecal, [hatchW * 0.62, hatchW * 0.62], {
    face: '-z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Tapered Main Pole, Brass Accent Collars & Spire Finial
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot, L.shaftBotY],
    [L.rShaftBot * 0.86, L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.45],
    [L.rShaftTop, L.shaftTopY],
    [0, L.shaftTopY]
  ], lodSeg(14, 10));
  const shaftMesh = markNamedPart(makeMesh('lamp_shaft', shaftGeo, matPole));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarBands = [
    { name: 'lamp_collar_low', y: L.shaftBotY + 0.04 * S, r: L.rShaftBot + 0.018 * S, h: 0.055 * S },
    { name: 'lamp_collar_mid', y: L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.48, r: L.rShaftBot * 0.85 + 0.016 * S, h: 0.048 * S },
    { name: 'lamp_collar_top', y: L.armAttachY, r: L.rShaftTop + 0.020 * S, h: 0.082 * S }
  ];
  for (const c of collarBands) {
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -c.h * 0.5],
      [c.r * 0.86, -c.h * 0.5],
      [c.r, -c.h * 0.22],
      [c.r, c.h * 0.22],
      [c.r * 0.86, c.h * 0.5],
      [0, c.h * 0.5]
    ], lodSeg(14, 10)));
    const cMesh = makeMesh(c.name, cGeo, matTrim);
    cMesh.position.set(0, c.y, 0);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY - 0.015 * S],
    [L.rShaftTop * 1.48, L.shaftTopY - 0.015 * S],
    [L.rShaftTop * 1.62, L.shaftTopY + 0.03 * S],
    [L.rShaftTop * 1.15, L.shaftTopY + 0.075 * S],
    [L.rShaftTop * 1.28, L.shaftTopY + 0.115 * S],
    [L.rShaftTop * 0.65, L.shaftTopY + 0.165 * S],
    [0.010 * S, L.finialTopY - 0.015 * S],
    [0, L.finialTopY]
  ], lodSeg(14, 10), null, 34));
  const finialMesh = markNamedPart(makeMesh('lamp_crown_finial', finialGeo, matTrim));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 4. Cantilever Arm(s), Scroll Braces & Sculpted Lantern Assemblies
  const armDirs = L.isDouble ? [1, -1] : [1];
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHood, 0],
    [L.rHood * 0.96, L.hoodH * 0.24],
    [L.rHood * 0.62, L.hoodH * 0.72],
    [L.rHood * 0.34, L.hoodH],
    [L.rHood * 0.28, L.hoodH + 0.042 * S],
    [0, L.hoodH + 0.056 * S]
  ], lodSeg(14, 10), null, 34));

  const globeGeo = makeLatheProfile([
    [0, -L.globeH],
    [L.rGlobe * 0.56, -L.globeH],
    [L.rGlobe * 0.92, -L.globeH * 0.65],
    [L.rGlobe, -L.globeH * 0.22],
    [L.rGlobe * 0.84, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));

  const coreGeo = makeLatheProfile([
    [0, -L.globeH * 0.72],
    [L.rCore * 0.72, -L.globeH * 0.68],
    [L.rCore, -L.globeH * 0.42],
    [L.rCore * 0.86, -L.globeH * 0.14],
    [L.rCore * 0.52, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(12, 8));

  const dropFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.078 * S],
    [0.018 * S, -0.048 * S],
    [L.rGlobe * 0.66, -0.018 * S],
    [L.rGlobe * 0.74, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(12, 8)));

  const scrollRingGeo = new THREE.TorusGeometry(0.088 * S, 0.013 * S, 8, 16);

  let primaryEmitterPos = [0, L.lanternTopY - L.globeH * 0.42, L.armReach];

  for (const [idx, dirZ] of armDirs.entries()) {
    const tag = dirZ > 0 ? 'front' : 'rear';
    const armPts = [
      [0, L.armAttachY, -dirZ * 0.025 * S],
      [0, L.armAttachY + 0.08 * S, dirZ * L.armReach * 0.24],
      [0, L.armPeakY - 0.02 * S, dirZ * L.armReach * 0.56],
      [0, L.armPeakY, dirZ * L.armReach * 0.84],
      [0, L.lanternTopY + L.hoodH + 0.015 * S, dirZ * L.armReach]
    ];
    const armGeo = makeTaperedTube(
      armPts,
      [0.036 * S, 0.032 * S, 0.028 * S, 0.025 * S, 0.024 * S],
      lodSeg(18, 12),
      lodSeg(10, 8),
      { profile: 'round', capEnds: true }
    );
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${tag}`, armGeo, matPole));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      `lamp_brace_${tag}`,
      [0, L.armAttachY - 0.34 * S, dirZ * L.rShaftTop * 0.55],
      [0, L.armPeakY - 0.04 * S, dirZ * L.armReach * 0.52],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const scrollRing = makeMesh(`lamp_scroll_${tag}`, scrollRingGeo, matTrim);
    scrollRing.rotation.y = Math.PI / 2;
    scrollRing.position.set(0, L.armAttachY - 0.075 * S, dirZ * (L.rShaftTop + 0.11 * S));
    animGroup.add(scrollRing);

    const lx = 0;
    const ly = L.lanternTopY;
    const lz = dirZ * L.armReach;

    const hood = markNamedPart(makeMesh(`lamp_hood_${tag}`, hoodGeo, matIron));
    hood.position.set(lx, ly, lz);
    animGroup.add(hood);

    const hoodBandGeo = new THREE.TorusGeometry(L.rHood * 0.97, 0.012 * S, 8, lodSeg(16, 10));
    const hoodBand = makeMesh(`lamp_hood_rim_${tag}`, hoodBandGeo, matTrim);
    hoodBand.rotation.x = Math.PI / 2;
    hoodBand.position.set(lx, ly + 0.008 * S, lz);
    animGroup.add(hoodBand);
    hoodBandGeo.dispose();

    const dropCap = makeMesh(`lamp_drop_finial_${tag}`, dropFinialGeo, matTrim);
    dropCap.position.set(lx, ly - L.globeH, lz);
    animGroup.add(dropCap);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const ang = (rIdx * Math.PI) / 2 + Math.PI / 4;
      const topR = L.rHood * 0.84;
      const botR = L.rGlobe * 0.68;
      makeStrutBetween(
        `lamp_cage_rib_${tag}_${rIdx + 1}`,
        [lx + Math.cos(ang) * topR, ly + 0.012 * S, lz + Math.sin(ang) * topR],
        [lx + Math.cos(ang) * botR, ly - L.globeH - 0.008 * S, lz + Math.sin(ang) * botR],
        0.0085 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    if (idx === 0) {
      primaryEmitterPos = [lx, ly - L.globeH * 0.42, lz];
      const corePivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [lx, ly, lz], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y']
      }));
      const coreMesh = markNamedPart(makeMesh('lamp_bulb_core_front', coreGeo, matEmitter, false));
      corePivot.add(coreMesh);
    } else {
      const coreMesh = markNamedPart(makeMesh(`lamp_bulb_core_${tag}`, coreGeo, matEmitter, false));
      coreMesh.position.set(lx, ly, lz);
      animGroup.add(coreMesh);
    }

    const glassMesh = markNamedPart(makeMesh(`lamp_glass_${tag}`, globeGeo, matGlass, false));
    glassMesh.position.set(lx, ly, lz);
    animGroup.add(glassMesh);
  }
  hoodGeo.dispose();
  globeGeo.dispose();
  coreGeo.dispose();
  dropFinialGeo.dispose();
  scrollRingGeo.dispose();

  // 5. Optional Hanging Civic Street Sign (Side-Mounted +X for Hero Asymmetry)
  if (L.hasStreetSign) {
    const bracketEndX = L.signArmLen;
    makeStrutBetween(
      'lamp_sign_bar',
      [-0.015 * S, L.signY, 0],
      [bracketEndX, L.signY, 0],
      0.016 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lamp_sign_brace',
      [L.rShaftTop * 0.5, L.signY - 0.22 * S, 0],
      [bracketEndX * 0.56, L.signY, 0],
      0.012 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );

    const tipBall = makeMesh('lamp_sign_bar_tip', new THREE.SphereGeometry(0.024 * S, 8, 6), matTrim);
    tipBall.position.set(bracketEndX + 0.012 * S, L.signY, 0);
    animGroup.add(tipBall);

    const plaqueCenterX = bracketEndX - L.signW * 0.52;
    const plaqueCenterY = L.signY - 0.055 * S - L.signH * 0.5;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('lamp_street_sign', plaqueGeo, matIron));
    plaqueMesh.position.set(plaqueCenterX, plaqueCenterY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    for (const [ci, sx] of [[1, -L.signW * 0.34], [2, L.signW * 0.34]]) {
      const linkX = plaqueCenterX + sx;
      makeStrutBetween(
        `lamp_sign_link_${ci}`,
        [linkX, L.signY, 0],
        [linkX, plaqueCenterY + L.signH * 0.5, 0],
        0.008 * S,
        matTrim,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signInk;
      ctx2d.lineWidth = 7;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MAIN AVE', w * 0.5, h * 0.44, w - 34);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('DISTRICT 04', w * 0.5, h * 0.78, w - 34);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('lamp_sign_face_front', plaqueMesh, matSignDecal, [L.signW * 0.88, L.signH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_sign_face_back', plaqueMesh, matSignDecal, [L.signW * 0.88, L.signH * 0.82], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Smart-City Utility Sensor Pod (-X Asymmetric Detail)
  const podY = L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.74;
  const podW = 0.072 * S;
  const podH = 0.15 * S;
  const podD = 0.092 * S;
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.012 * S, 2, 2.4));
  const podMesh = markNamedPart(makeMesh('lamp_sensor_pod', podGeo, matIron));
  podMesh.position.set(-(L.rShaftTop + podW * 0.44), podY, 0);
  animGroup.add(podMesh);
  podGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const ledMesh = makeMesh('lamp_sensor_led', ledGeo, matSensorLed, false);
  ledMesh.position.set(-(L.rShaftTop + podW * 0.86), podY + podH * 0.25, podD * 0.24);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, primaryEmitterPos, [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('wall_mount', animGroup, [0, L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.42, L.rShaftBot + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_lamp_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.totalH * 0.5, 0],
    radius: L.rPlinth * 0.85,
    height: L.totalH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_head',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lanternTopY, L.isDouble ? 0 : L.armReach * 0.55],
    halfExtents: [L.rHood * 1.1, (L.hoodH + L.globeH) * 0.65, L.isDouble ? L.armReach + L.rHood : L.armReach * 0.55 + L.rHood],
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