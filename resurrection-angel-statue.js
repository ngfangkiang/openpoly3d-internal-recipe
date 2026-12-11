// Asset: resurrection_angel_statue | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered octagonal sanctuary plinth + draped winged resurrection angel + rotating crystal core & solar halo
// Rig: static_diorama (core_pivot, halo_pivot, wing_l/r_pivot) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'resurrection_angel_statue',
  name: 'Resurrection Angel Statue',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'respawn_checkpoint', 'healing_shrine', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['shrine', 'statue', 'angel', 'resurrection', 'checkpoint', 'fantasy', 'dungeon', 'sacred'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the angel cupped hands cradling the resurrection crystal or relic',
    top_stack: 'Front plinth offering basin for placing candles, offerings, or small quest props',
    slot_1: 'Upper halo apex anchor for respawn beacon or divine status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alabaster_gold',
      options: ['alabaster_gold', 'mossy_basalt', 'celestial_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    hasBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHaloCrown: {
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
      label: 'Alabaster Sanctuary Angel',
      values: { colorway: 'alabaster_gold', accentColor: '', wingSpan: 1.0, hasBraziers: true, hasHaloCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Crypt Shrine',
      values: { colorway: 'mossy_basalt', accentColor: '', wingSpan: 0.8, hasBraziers: false, hasHaloCrown: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Celestial Seraph',
      values: { colorway: 'celestial_ivory', accentColor: '', wingSpan: 1.25, hasBraziers: true, hasHaloCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Respawn Beacon',
      values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', wingSpan: 1.05, hasBraziers: true, hasHaloCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solar Ivory Monument',
      values: { colorway: 'celestial_ivory', accentColor: '#FF9E2C', wingSpan: 1.15, hasBraziers: false, hasHaloCrown: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sacred_stone_brazier',
    'runic_teleport_pad',
    'angelic_relic_chalice',
    'guardian_plinth_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSubdividedSheet,
    makeVinylHead, makeHoodShell, makeFeatherGeo,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alabaster_gold', 'mossy_basalt', 'celestial_ivory'], 'alabaster_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpan = clamp(options.wingSpan, 0.8, 1.25, 1.0);
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const hasHaloCrown = options.hasHaloCrown !== undefined ? Boolean(options.hasHaloCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, wingSpan, hasBraziers, hasHaloCrown, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    alabaster_gold:  { stone: '#E8E3D9', stoneDark: '#9A968E', trim: '#D4A24C', cloth: '#C7B89E', glow: '#66E3FF' },
    mossy_basalt:    { stone: '#68727E', stoneDark: '#3E4650', trim: '#B89A5B', cloth: '#4F6A5A', glow: '#00E5FF' },
    celestial_ivory: { stone: '#F4EFE4', stoneDark: '#C2B8A6', trim: '#E5B94E', cloth: '#D9C28E', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.alabaster_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const step1H = 0.18 * S;
  const step2H = 0.17 * S;
  const drumH = 0.50 * S;
  const capH = 0.10 * S;
  const plinthTopY = step1H + step2H + drumH + capH - 0.04 * S;
  const robeH = 0.96 * S;
  const waistY = plinthTopY + robeH;
  const torsoH = 0.52 * S;
  const shoulderY = waistY + torsoH;
  const headH = 0.34 * S;
  const headY = shoulderY + 0.09 * S;

  const L = strictLayout({
    S,
    wingSpan,
    hasBraziers,
    hasHaloCrown,
    rStep1: 0.96 * S,
    step1H,
    rStep2: 0.78 * S,
    step2H,
    rDrum: 0.56 * S,
    drumH,
    rCap: 0.62 * S,
    capH,
    plinthTopY,
    robeH,
    waistY,
    torsoH,
    shoulderY,
    headH,
    headY,
    rHalo: 0.38 * S,
    coreY: waistY + 0.32 * S,
    coreZ: 0.35 * S
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.85,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_statue_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_statue_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alabaster_gold;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
    if (matByName.mat_statue_cloth) matByName.mat_statue_cloth.color.set(p.cloth);
    if (matByName.mat_statue_glow) {
      matByName.mat_statue_glow.color.set(g);
      setDayEmissive(matByName.mat_statue_glow, g, 0.42);
      setNightEmissive(matByName.mat_statue_glow, g, 1.65);
    }
  });

  // ---- 1. Tiered Octagonal Sanctuary Plinth ----
  const step1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStep1, 0],
    [L.rStep1, L.step1H * 0.68],
    [L.rStep1 - 0.05 * S, L.step1H],
    [0, L.step1H]
  ], 8));
  step1Geo.rotateY(Math.PI / 8);
  const step1Mesh = markNamedPart(makeMesh('statue_plinth_step1', step1Geo, matStoneDark));
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2BaseY = L.step1H - 0.015 * S;
  const step2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStep2, 0],
    [L.rStep2, L.step2H * 0.72],
    [L.rStep2 - 0.04 * S, L.step2H],
    [0, L.step2H]
  ], 8));
  step2Geo.rotateY(Math.PI / 8);
  const step2Mesh = markNamedPart(makeMesh('statue_plinth_step2', step2Geo, matStone));
  step2Mesh.position.set(0, step2BaseY, 0);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  const drumBaseY = step2BaseY + L.step2H - 0.015 * S;
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDrum + 0.05 * S, 0],
    [L.rDrum + 0.05 * S, L.drumH * 0.14],
    [L.rDrum - 0.04 * S, L.drumH * 0.24],
    [L.rDrum - 0.06 * S, L.drumH * 0.52],
    [L.rDrum - 0.03 * S, L.drumH * 0.80],
    [L.rDrum + 0.06 * S, L.drumH * 0.90],
    [L.rDrum + 0.06 * S, L.drumH],
    [0, L.drumH]
  ], 8));
  drumGeo.rotateY(Math.PI / 8);
  const drumMesh = markNamedPart(makeMesh('statue_pedestal_drum', drumGeo, matStone));
  drumMesh.position.set(0, drumBaseY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const capBaseY = drumBaseY + L.drumH - 0.01 * S;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap + 0.02 * S, L.capH * 0.48],
    [L.rCap - 0.05 * S, L.capH],
    [0, L.capH]
  ], 8));
  capGeo.rotateY(Math.PI / 8);
  const capMesh = markNamedPart(makeMesh('statue_pedestal_cap', capGeo, matStoneDark));
  capMesh.position.set(0, capBaseY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const trimRingBot = makeMesh('statue_plinth_ring_bot', new THREE.TorusGeometry(L.rDrum + 0.025 * S, 0.018 * S, 8, 24), matTrim);
  trimRingBot.rotation.x = Math.PI * 0.5;
  trimRingBot.position.set(0, drumBaseY + L.drumH * 0.16, 0);
  const trimRingTop = makeMesh('statue_plinth_ring_top', new THREE.TorusGeometry(L.rDrum + 0.045 * S, 0.020 * S, 8, 24), matTrim);
  trimRingTop.rotation.x = Math.PI * 0.5;
  trimRingTop.position.set(0, drumBaseY + L.drumH * 0.88, 0);
  animGroup.add(trimRingBot, trimRingTop);

  // 4 Corner Scrolled Buttresses
  const volutePts = [
    [0, 0],
    [0.18 * S, 0],
    [0.16 * S, 0.14 * S],
    [0.10 * S, 0.28 * S],
    [0.06 * S, 0.42 * S],
    [0, 0.44 * S]
  ];
  const voluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(volutePts, 0.09 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  for (let vi = 0; vi < 4; vi++) {
    const ang = Math.PI * 0.25 + vi * Math.PI * 0.5;
    const buttress = makeMesh(`statue_plinth_buttress_${vi + 1}`, voluteGeo, matStoneDark);
    const rDist = L.rDrum - 0.03 * S;
    buttress.position.set(Math.sin(ang) * rDist, drumBaseY + 0.01 * S, Math.cos(ang) * rDist);
    buttress.rotation.y = ang - Math.PI * 0.5;
    animGroup.add(buttress);
  }
  voluteGeo.dispose();

  // Front Sacred Recessed Rune Tablet & 512px Decal
  const tabletGeo = makeRecessedPanel(0.42 * S, 0.30 * S, 0.10 * S, 0.042 * S, 0.032 * S, 0.010 * S);
  const tabletMesh = markNamedPart(makeMesh('statue_front_tablet', tabletGeo, matStoneDark));
  tabletMesh.position.set(0, drumBaseY + L.drumH * 0.52, L.rDrum - 0.045 * S);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_statue_rune_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: '#2B303A',
      primaryColor: pal.trim,
      accentColor: glowHex
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, h * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RESURRECTIO', w * 0.5, h * 0.84, w - 80);
  }, {
    width: 512,
    height: 256,
    roughness: 0.30,
    metalness: 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  mountSurfaceDecal('statue_front_rune_decal', tabletMesh, matRuneDecal, [0.31 * S, 0.19 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.032 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Back Pedestal Sun Medallion (Back-3/4 Polish)
  const backDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.025 * S],
    [0.11 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12));
  backDiskGeo.rotateX(-Math.PI * 0.5);
  const backMedallion = makeMesh('statue_back_medallion', backDiskGeo, matTrim);
  backMedallion.position.set(0, drumBaseY + L.drumH * 0.52, -(L.rDrum - 0.06 * S));
  animGroup.add(backMedallion);
  backDiskGeo.dispose();

  // Optional Flanking Sacred Braziers & Offering Basin
  if (L.hasBraziers) {
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.12 * S, 0],
      [0.10 * S, 0.06 * S],
      [0.055 * S, 0.16 * S],
      [0.065 * S, 0.30 * S],
      [0.15 * S, 0.38 * S],
      [0.16 * S, 0.44 * S],
      [0.12 * S, 0.44 * S],
      [0.09 * S, 0.37 * S],
      [0, 0.36 * S]
    ], 10));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const emberSideGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const brazierRingGeo = new THREE.TorusGeometry(0.152 * S, 0.012 * S, 6, 16);

    for (const sx of [-1, 1]) {
      const bx = sx * 0.66 * S;
      const bz = 0.32 * S;
      const bY = L.step1H - 0.02 * S;
      const bMesh = markNamedPart(makeMesh(`statue_brazier_${sx > 0 ? 'l' : 'r'}`, brazierGeo, matStoneDark));
      bMesh.position.set(bx, bY, bz);
      animGroup.add(bMesh);

      const bRing = makeMesh(`statue_brazier_ring_${sx > 0 ? 'l' : 'r'}`, brazierRingGeo, matTrim);
      bRing.rotation.x = Math.PI * 0.5;
      bRing.position.set(bx, bY + 0.42 * S, bz);
      animGroup.add(bRing);

      const ember = makeMesh(`statue_brazier_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matGlow, false);
      ember.scale.set(0.85, 1.35, 0.85);
      ember.position.set(bx, bY + 0.44 * S, bz);
      animGroup.add(ember);

      const emberSub = makeMesh(`statue_brazier_spark_${sx > 0 ? 'l' : 'r'}`, emberSideGeo, matGlow, false);
      emberSub.position.set(bx + sx * 0.04 * S, bY + 0.41 * S, bz - 0.03 * S);
      emberSub.rotation.set(0.4, 0.6, 0.3 * sx);
      animGroup.add(emberSub);
    }
    brazierGeo.dispose(); emberGeo.dispose(); emberSideGeo.dispose(); brazierRingGeo.dispose();

    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.14 * S, 0],
      [0.17 * S, 0.07 * S],
      [0.18 * S, 0.11 * S],
      [0.14 * S, 0.11 * S],
      [0.11 * S, 0.06 * S],
      [0, 0.055 * S]
    ], 12));
    const basinMesh = markNamedPart(makeMesh('statue_offering_basin', basinGeo, matStone));
    basinMesh.position.set(0, step2BaseY + L.step2H - 0.015 * S, 0.62 * S);
    animGroup.add(basinMesh);
    basinGeo.dispose();

    const basinWater = makeMesh('statue_offering_glow', new THREE.CylinderGeometry(0.115 * S, 0.105 * S, 0.018 * S, 12), matGlow, false);
    basinWater.position.set(0, step2BaseY + L.step2H + 0.052 * S, 0.62 * S);
    animGroup.add(basinWater);
  }

  // ---- 2. Sculpted Angel Robe, Bodice & Asymmetric Sash ----
  const robeBaseY = L.plinthTopY - 0.02 * S;
  const robeGeo = makeLatheProfile([
    [0, 0],
    [0.42 * S, 0],
    [0.40 * S, L.robeH * 0.08],
    [0.34 * S, L.robeH * 0.28],
    [0.27 * S, L.robeH * 0.56],
    [0.22 * S, L.robeH * 0.82],
    [0.19 * S, L.robeH + 0.04 * S],
    [0, L.robeH + 0.04 * S]
  ], 18);
  const robeMesh = markNamedPart(makeMesh('angel_robe_skirt', robeGeo, matStone));
  robeMesh.position.set(0, robeBaseY, 0);
  animGroup.add(robeMesh);
  robeGeo.dispose();

  // Sculpted Vertical Drapery Pleats around Front, Sides & Back
  const pleatAngles = [-0.42, 0.42, -1.35, 1.35, 2.55, -2.55];
  for (let pi = 0; pi < pleatAngles.length; pi++) {
    const a = pleatAngles[pi];
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);
    const pleatPts = [
      [sinA * 0.39 * S, robeBaseY + 0.03 * S, cosA * 0.39 * S],
      [sinA * 0.32 * S, robeBaseY + L.robeH * 0.32, cosA * 0.32 * S],
      [sinA * 0.24 * S, robeBaseY + L.robeH * 0.68, cosA * 0.24 * S],
      [sinA * 0.18 * S, robeBaseY + L.robeH * 0.96, cosA * 0.18 * S]
    ];
    const pGeo = makeTaperedTube(pleatPts, [0.055 * S, 0.044 * S, 0.034 * S, 0.022 * S], 10, 6, {
      profile: 'round',
      capEnds: true
    });
    animGroup.add(makeMesh(`angel_robe_pleat_${pi + 1}`, pGeo, matStone));
    pGeo.dispose();
  }

  // Sculpted Upper Torso Bodice (Lofted Elliptical Chest)
  const torsoPath = [
    [0, L.waistY - 0.04 * S, 0],
    [0, L.waistY + L.torsoH * 0.35, 0.015 * S],
    [0, L.waistY + L.torsoH * 0.72, 0.012 * S],
    [0, L.shoulderY + 0.02 * S, -0.005 * S]
  ];
  const torsoGeo = makeLoftSurface(torsoPath, [
    { t: 0.0, profile: 'circle', scaleX: 0.18 * S, scaleY: 0.16 * S },
    { t: 0.38, profile: 'circle', scaleX: 0.21 * S, scaleY: 0.18 * S },
    { t: 0.78, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.17 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.15 * S, scaleY: 0.12 * S }
  ], { tubularSeg: 12, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('angel_torso_bodice', torsoGeo, matStone));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Gilded Waist Cincture & Hero Asymmetric Draped Sash
  const waistBelt = makeMesh('angel_waist_cincture', new THREE.TorusGeometry(0.195 * S, 0.024 * S, 8, 22), matTrim);
  waistBelt.rotation.x = Math.PI * 0.5;
  waistBelt.position.set(0, L.waistY + 0.02 * S, 0.005 * S);
  animGroup.add(waistBelt);

  const beltClasp = makeMesh('angel_belt_clasp', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
  beltClasp.scale.set(0.9, 1.25, 0.55);
  beltClasp.position.set(0, L.waistY + 0.02 * S, 0.21 * S);
  animGroup.add(beltClasp);

  const sashSheetGeo = makeSubdividedSheet(0.15 * S, 0.62 * S, 0.018 * S, {
    segX: 4,
    segY: 8,
    topWidthRatio: 0.75,
    bottomWidthRatio: 1.25,
    curveZ: 0.07 * S,
    slopeZ: 0.14 * S,
    wrapCurvX: 1.2,
    pleatAmp: 0.008 * S,
    pleatCount: 2,
    centered: false
  });
  const sashMesh = markNamedPart(makeMesh('angel_asymmetric_sash', sashSheetGeo, matCloth));
  sashMesh.position.set(0.095 * S, L.waistY + 0.01 * S, 0.18 * S);
  sashMesh.rotation.y = 0.28;
  animGroup.add(sashMesh);
  sashSheetGeo.dispose();

  // Sculpted Shoulder Mantle & Sternum Brooch
  const mantlePts = [];
  for (let mi = 0; mi < 16; mi++) {
    const a = (mi / 16) * Math.PI * 2;
    mantlePts.push([
      Math.sin(a) * 0.24 * S,
      L.shoulderY - 0.03 * S - Math.cos(a) * 0.035 * S,
      Math.cos(a) * 0.18 * S
    ]);
  }
  const mantleGeo = makeTaperedTube(mantlePts, 0.048 * S, 20, 8, { closed: true, profile: 'round' });
  const mantleMesh = markNamedPart(makeMesh('angel_shoulder_mantle', mantleGeo, matCloth));
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  const brooch = makeMesh('angel_sternum_brooch', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.095 * S, 0.032 * S, 0.016 * S, 2, 2.5)), matTrim);
  brooch.position.set(0, L.shoulderY - 0.065 * S, 0.185 * S);
  animGroup.add(brooch);

  // ---- 3. Graceful Cupped Arms & Flowing Sleeves ----
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.22 * S, L.shoulderY - 0.04 * S, 0.01 * S],
      [sx * 0.28 * S, L.waistY + 0.26 * S, 0.06 * S],
      [sx * 0.22 * S, L.waistY + 0.16 * S, 0.21 * S],
      [sx * 0.095 * S, L.waistY + 0.20 * S, L.coreZ - 0.01 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.068 * S, 0.056 * S, 0.046 * S, 0.036 * S], 14, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`angel_arm_${tag}`, armGeo, matStone)));
    armGeo.dispose();

    const sleeveDrapePts = [
      [sx * 0.25 * S, L.waistY + 0.24 * S, 0.08 * S],
      [sx * 0.22 * S, L.waistY + 0.06 * S, 0.15 * S],
      [sx * 0.15 * S, L.waistY - 0.02 * S, 0.24 * S]
    ];
    const sleeveGeo = makeTaperedTube(sleeveDrapePts, [0.072 * S, 0.088 * S, 0.042 * S], 10, 8, {
      profile: 'ribbon',
      aspect: 0.45,
      normalHint: [sx, 0, 0],
      capEnds: true
    });
    animGroup.add(makeMesh(`angel_sleeve_drape_${tag}`, sleeveGeo, matCloth));
    sleeveGeo.dispose();

    const wristCuff = makeMesh(`angel_wrist_cuff_${tag}`, new THREE.TorusGeometry(0.042 * S, 0.010 * S, 6, 12), matTrim);
    wristCuff.position.set(sx * 0.115 * S, L.waistY + 0.195 * S, L.coreZ - 0.03 * S);
    wristCuff.rotation.set(0.25, -sx * 0.65, 0);
    animGroup.add(wristCuff);

    const handGeo = makeRoundedBox(0.075 * S, 0.042 * S, 0.105 * S, 0.016 * S, 2, 2.4);
    const handMesh = makeMesh(`angel_hand_${tag}`, handGeo, matStone);
    handMesh.position.set(sx * 0.055 * S, L.waistY + 0.205 * S, L.coreZ + 0.02 * S);
    handMesh.rotation.set(-0.22, -sx * 0.28, sx * 0.25);
    animGroup.add(handMesh);
    handGeo.dispose();
  }

  // ---- 4. Serene Bowed Head, Carved Veil Hood & Gilded Diadem ----
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.085 * S, 0],
    [0.068 * S, 0.07 * S],
    [0.064 * S, 0.14 * S],
    [0, 0.14 * S]
  ], 12);
  const neckMesh = makeMesh('angel_neck', neckGeo, matStone);
  neckMesh.position.set(0, L.shoulderY - 0.02 * S, 0.005 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGroup = makeGroup('angel_head_pose');
  headGroup.position.set(0, L.headY, 0.02 * S);
  headGroup.rotation.x = 0.15;
  animGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('angel_head', headGeo, matStone));
  headMesh.position.set(0, L.headH * 0.46, 0);
  headGroup.add(headMesh);
  headGeo.dispose();

  // Serene Carved Nose & Closed Eyelids (Classical Marble Relief)
  const noseGeo = makeRoundedBox(0.024 * S, 0.058 * S, 0.030 * S, 0.010 * S, 1, 2.5, 0.65);
  const noseMesh = makeMesh('angel_carved_nose', noseGeo, matStone);
  noseMesh.position.set(0, L.headH * 0.42, L.headH * 0.44);
  noseMesh.rotation.x = -0.18;
  headGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const lidPts = [
      [sx * 0.026 * S, L.headH * 0.48, L.headH * 0.415],
      [sx * 0.055 * S, L.headH * 0.468, L.headH * 0.412],
      [sx * 0.082 * S, L.headH * 0.482, L.headH * 0.390]
    ];
    const lidGeo = makeTaperedTube(lidPts, [0.006 * S, 0.008 * S, 0.005 * S], 6, 5, { capEnds: true });
    headGroup.add(makeMesh(`angel_closed_eyelid_${sx > 0 ? 'l' : 'r'}`, lidGeo, matStoneDark));
    lidGeo.dispose();

    const lockPts = [
      [sx * 0.08 * S, L.headH * 0.72, 0.06 * S],
      [sx * 0.145 * S, L.headH * 0.46, 0.07 * S],
      [sx * 0.135 * S, L.headH * 0.14, 0.05 * S],
      [sx * 0.155 * S, -0.06 * S, 0.08 * S]
    ];
    const lockGeo = makeTaperedTube(lockPts, [0.042 * S, 0.048 * S, 0.040 * S, 0.022 * S], 10, 7, { capEnds: true });
    headGroup.add(makeMesh(`angel_hair_wave_${sx > 0 ? 'l' : 'r'}`, lockGeo, matStone));
    lockGeo.dispose();
  }

  // Carved Hood Veil Framing Head & Draping Back
  const hoodGeo = makeHoodShell(L.headH, {
    style: 'mage_deep',
    expand: 0.032 * S,
    wallThick: 0.024 * S,
    faceOpenHalfWDeg: 64,
    browOverhang: 0.022 * S,
    tailLength: 0.18 * S,
    neckDrapeDrop: 0.12 * S
  });
  const hoodMesh = markNamedPart(makeMesh('angel_sculpted_veil', hoodGeo, matCloth));
  hoodMesh.position.set(0, L.headH * 0.46, 0);
  headGroup.add(hoodMesh);
  hoodGeo.dispose();

  const diadem = makeMesh('angel_gilded_diadem', new THREE.TorusGeometry(L.headH * 0.46, 0.014 * S, 8, 20), matTrim);
  diadem.rotation.x = Math.PI * 0.5 - 0.18;
  diadem.position.set(0, L.headH * 0.68, 0.01 * S);
  headGroup.add(diadem);

  const diademGem = makeMesh('angel_diadem_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
  diademGem.position.set(0, L.headH * 0.65, L.headH * 0.46);
  headGroup.add(diademGem);

  // ---- 5. Grand Sculpted 3-Tier Seraphim Wings (Zeroed Rest Pose) ----
  const span = L.wingSpan;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [sx * 0.13 * S, L.shoulderY - 0.05 * S, -0.14 * S], {
      role: 'wing_root',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: sx > 0 ? [-20, 15] : [-15, 20], z: sx > 0 ? [-15, 25] : [-25, 15] }
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0.06, -sx * 0.24, 0] });

    // Wing Root Clasp Embedded in Back
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.09 * S, 0.024 * S, 2, 2.5));
    const clasp = makeMesh(`wing_clasp_${tag}`, claspGeo, matTrim);
    clasp.position.set(-sx * 0.02 * S, 0, 0.02 * S);
    wingOffset.add(clasp);
    claspGeo.dispose();

    // Sculpted Wing Leading Arch (S-curve rising high above head)
    const archPts = [
      [0, 0, 0],
      [sx * 0.24 * S * span, 0.34 * S * span, -0.05 * S],
      [sx * 0.56 * S * span, 0.58 * S * span, -0.11 * S],
      [sx * 0.88 * S * span, 0.46 * S * span, -0.15 * S],
      [sx * 1.04 * S * span, 0.24 * S * span, -0.17 * S]
    ];
    const archGeo = makeTaperedTube(archPts, [0.068 * S, 0.058 * S, 0.048 * S, 0.036 * S, 0.022 * S], 16, 8, { capEnds: true });
    wingOffset.add(markNamedPart(makeMesh(`wing_arch_${tag}`, archGeo, matStone)));
    archGeo.dispose();

    // Tier 1: 7 Long Primary Flight Feathers
    for (let fi = 0; fi < 7; fi++) {
      const t = fi / 6;
      const fx = sx * (0.34 + t * 0.68) * S * span;
      const fy = (0.44 + Math.sin(t * Math.PI * 0.85) * 0.15 - t * 0.24) * S * span;
      const fz = -(0.07 + t * 0.10) * S;
      const fLen = (0.58 + Math.sin(t * Math.PI) * 0.24 + (1 - t) * 0.14) * S * span;
      const fGeo = makeFeatherGeo(fLen, 0.13 * S, 0.028 * S, {
        side: tag,
        droop: 0.045 * S,
        curveX: sx * 0.03 * S,
        style: 'avian_organic'
      });
      const fMesh = makeMesh(`wing_primary_${tag}_${fi + 1}`, fGeo, matStone);
      fMesh.position.set(fx, fy, fz);
      fMesh.rotation.set(Math.PI * 0.52 + t * 0.08, sx * (0.28 + t * 0.46), sx * (-0.18 - t * 0.22));
      wingOffset.add(fMesh);
      fGeo.dispose();
    }

    // Tier 2: 6 Mid Secondary Feathers (Stepped slightly forward in Z)
    for (let si = 0; si < 6; si++) {
      const t = si / 5;
      const fx = sx * (0.14 + t * 0.56) * S * span;
      const fy = (0.18 + Math.sin(t * Math.PI) * 0.34) * S * span;
      const fz = -(0.03 + t * 0.07) * S + 0.022 * S;
      const fLen = (0.42 + (1 - t) * 0.14) * S * span;
      const fGeo = makeFeatherGeo(fLen, 0.115 * S, 0.024 * S, {
        side: tag,
        droop: 0.03 * S,
        style: 'avian_organic'
      });
      const fMesh = makeMesh(`wing_secondary_${tag}_${si + 1}`, fGeo, matStoneDark);
      fMesh.position.set(fx, fy, fz);
      fMesh.rotation.set(Math.PI * 0.54, sx * (0.18 + t * 0.36), sx * (-0.12 - t * 0.18));
      wingOffset.add(fMesh);
      fGeo.dispose();
    }

    // Tier 3: 5 Gilded Upper Covert Plumes (Front + Back Relief)
    for (let ci = 0; ci < 5; ci++) {
      const t = ci / 4;
      const fx = sx * (0.10 + t * 0.46) * S * span;
      const fy = (0.14 + Math.sin(t * Math.PI * 0.85) * 0.36) * S * span;
      const fz = -(0.02 + t * 0.06) * S + 0.044 * S;
      const fGeo = makeFeatherGeo(0.24 * S * span, 0.095 * S, 0.022 * S, {
        side: tag,
        droop: 0.02 * S,
        style: 'seraphim_mecha'
      });
      const fMesh = makeMesh(`wing_covert_${tag}_${ci + 1}`, fGeo, matTrim);
      fMesh.position.set(fx, fy, fz);
      fMesh.rotation.set(Math.PI * 0.56, sx * (0.15 + t * 0.32), sx * (-0.10 - t * 0.14));
      wingOffset.add(fMesh);
      fGeo.dispose();
    }
  }

  // ---- 6. Floating Resurrection Core (`core_pivot`, Standard Energy Core) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('resurrection_core_crystal', crystalGeo, matGlow, false));
  crystalMesh.scale.set(0.75, 1.45, 0.75);
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const orbRing1 = makeMesh('resurrection_core_ring_1', new THREE.TorusGeometry(0.135 * S, 0.011 * S, 8, 22), matTrim, false);
  orbRing1.rotation.set(0.55, 0.35, 0);
  orbRing1.userData.allowFloat = true;
  const orbRing2 = makeMesh('resurrection_core_ring_2', new THREE.TorusGeometry(0.165 * S, 0.009 * S, 8, 22), matTrim, false);
  orbRing2.rotation.set(-0.62, -0.45, 0.25);
  orbRing2.userData.allowFloat = true;
  corePivot.add(orbRing1, orbRing2);

  // ---- 7. Optional Sacred Solar Halo Crown (`halo_pivot`) ----
  const haloCenterY = L.headY + L.headH * 0.62;
  const haloCenterZ = -0.15 * S;
  if (L.hasHaloCrown) {
    // Structural brass spine rod bridging upper back to halo center (zero floating)
    makeStrutBetween('angel_halo_support_rod', [0, L.shoulderY - 0.06 * S, -0.15 * S], [0, haloCenterY, haloCenterZ], 0.016 * S, matTrim, {
      embed: 0.02 * S,
      parent: animGroup
    });

    const haloPivot = markNamedPart(mountPivotAtLocal('halo_pivot', animGroup, [0, haloCenterY, haloCenterZ], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 6, spinAxis: 'z' }
    }));

    const haloOuter = markNamedPart(makeMesh('angel_halo_ring_outer', new THREE.TorusGeometry(L.rHalo, 0.024 * S, 8, 28), matTrim));
    const haloInner = makeMesh('angel_halo_ring_inner', new THREE.TorusGeometry(L.rHalo * 0.78, 0.012 * S, 8, 24), matGlow, false);
    const haloHub = makeMesh('angel_halo_hub', new THREE.TorusGeometry(0.055 * S, 0.014 * S, 6, 14), matTrim);
    haloPivot.add(haloOuter, haloInner, haloHub);

    const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, 0],
      [0.022 * S, 0],
      [0, 0.16 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    for (let ri = 0; ri < 8; ri++) {
      const ang = (ri / 8) * Math.PI * 2;
      const ray = makeMesh(`angel_halo_ray_${ri + 1}`, rayGeo, matTrim);
      const rRad = L.rHalo - 0.01 * S;
      ray.position.set(Math.sin(ang) * rRad, Math.cos(ang) * rRad, 0);
      ray.rotation.z = -ang;
      if (ri % 2 === 1) ray.scale.set(0.75, 0.68, 1);
      haloPivot.add(ray);
    }
    rayGeo.dispose();
  }

  // ---- 8. Hardware Sockets & Analytical Colliders ----
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, step2BaseY + L.step2H + 0.08 * S, 0.62 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, haloCenterY + (L.hasHaloCrown ? L.rHalo + 0.16 * S : 0.24 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rStep1 * 0.92, L.plinthTopY * 0.5, L.rStep1 * 0.92],
    layer: 'prop'
  });
  addCollider({
    name: 'col_angel_figure',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.headY + L.headH - L.plinthTopY) * 0.5, 0.04 * S],
    radius: 0.38 * S,
    height: (L.headY + L.headH - L.plinthTopY),
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_angel_wings',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.shoulderY + 0.16 * S, -0.22 * S],
    halfExtents: [1.02 * S * span, 0.58 * S * span, 0.20 * S],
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