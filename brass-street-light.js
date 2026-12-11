// Asset: brass_street_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Victorian sculpted brass street light with modular 1–3 swan-neck lanterns, street plaque, and day/night gaslight glow.

export const meta = {
  id: 'brass_street_light',
  name: 'Brass Street Light',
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
  affordances: ['placeable_floor', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['lamp', 'street_light', 'brass', 'lantern', 'lighting', 'victorian', 'city', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial perch for birds, weathervanes, or ambient VFX',
    slot_1: 'Primary lantern mantle core anchor for warm light or firefly VFX',
    slot_2: 'Mid-column bracket anchor for hanging flower basket, pennant, or sign'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'verdigris_copper', 'obsidian_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.40,
      max: 4.00,
      step: 0.20
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasStreetPlaque: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Boulevard Brass Lamp',
      values: { colorway: 'antique_brass', accentColor: '', lampHeight: 3.20, armCount: 2, hasStreetPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Alleyway Single Lantern',
      values: { colorway: 'verdigris_copper', accentColor: '', lampHeight: 2.40, armCount: 1, hasStreetPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Plaza Tri-Lantern Standard',
      values: { colorway: 'obsidian_gilt', accentColor: '', lampHeight: 4.00, armCount: 3, hasStreetPlaque: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Gaslight Amber Dusk',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', lampHeight: 3.40, armCount: 2, hasStreetPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cantilevered Corner Post',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', lampHeight: 3.00, armCount: 1, hasStreetPlaque: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'brass_harbor_bollard_lamp',
    'hanging_tavern_lantern',
    'victorian_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'verdigris_copper', 'obsidian_gilt'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.40, 4.00, 3.20);
  const armCount = clampInt(options.armCount, 1, 3, 2);
  const hasStreetPlaque = options.hasStreetPlaque !== undefined ? Boolean(options.hasStreetPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, armCount, hasStreetPlaque, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    antique_brass:    { stone: '#767E8A', iron: '#383E46', brass: '#D4A24C', trim: '#8F6A2E', glass: '#D8F1FF', glow: '#FFAD3B', plaqueBg: '#2C2418' },
    verdigris_copper: { stone: '#7A8382', iron: '#2F4644', brass: '#C48A5A', trim: '#4F8B7E', glass: '#D2F7F0', glow: '#FFB84D', plaqueBg: '#1E3331' },
    obsidian_gilt:    { stone: '#5F6672', iron: '#2A2F38', brass: '#E3B44B', trim: '#6B5528', glass: '#E5F2FF', glow: '#FF9E2C', plaqueBg: '#1E222B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.14 * S;
  const rPlinthBot = 0.28 * S;
  const rPlinthTop = 0.22 * S;
  const pedestalBotY = plinthH - 0.012 * S;
  const pedestalH = 0.74 * S;
  const pedestalTopY = pedestalBotY + pedestalH;
  const capitalH = 0.16 * S;
  const finialH = 0.24 * S;
  const crownY = totalH - capitalH - finialH;
  const shaftBotY = pedestalTopY - 0.02 * S;
  const shaftH = Math.max(0.95 * S, crownY - shaftBotY + 0.02 * S);
  const midRingY = shaftBotY + shaftH * 0.46;
  const ladderRestY = crownY - 0.14 * S;
  const ladderSpan = 0.56 * S;
  const plaqueY = shaftBotY + shaftH * 0.68;
  const plaqueArmLen = 0.48 * S;
  const plaqueW = 0.36 * S;
  const plaqueH = 0.16 * S;
  const plaqueD = 0.032 * S;
  const armMountY = crownY + capitalH * 0.42;
  const armReach = (armCount === 1 ? 0.54 : armCount === 2 ? 0.50 : 0.46) * S;
  const armRiseY = 0.16 * S;
  const lanternBaseLocalY = armRiseY - 0.015 * S;
  const lanternCenterLocalY = lanternBaseLocalY + 0.22 * S;
  const finialTopY = crownY + capitalH + finialH;
  const rShaftBot = 0.090 * S;
  const rShaftMid = 0.074 * S;
  const rShaftTop = 0.058 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    pedestalBotY, pedestalH, pedestalTopY,
    capitalH, finialH, crownY, shaftBotY, shaftH,
    midRingY, ladderRestY, ladderSpan,
    plaqueY, plaqueArmLen, plaqueW, plaqueH, plaqueD,
    armMountY, armReach, armRiseY, lanternBaseLocalY, lanternCenterLocalY, finialTopY,
    rShaftBot, rShaftMid, rShaftTop
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.85);
    }
  });

  const colColumnNodes = [];
  const colCrownNodes = [];

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.45],
    [L.rPlinthBot * 0.90, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH * 0.72],
    [L.rPlinthTop * 0.96, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  colColumnNodes.push(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.030 * S]
  ], 6);
  for (let b = 0; b < 4; b++) {
    const ba = (b * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`plinth_bolt_${b + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ba) * L.rPlinthTop * 0.88, L.plinthH - 0.008 * S, Math.sin(ba) * L.rPlinthTop * 0.88);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.195 * S, 0],
    [0.195 * S, 0.06 * S],
    [0.165 * S, 0.14 * S],
    [0.155 * S, 0.46 * S],
    [0.132 * S, 0.56 * S],
    [0.145 * S, 0.62 * S],
    [0.118 * S, 0.68 * S],
    [0.128 * S, L.pedestalH],
    [0, L.pedestalH]
  ], lodSeg(12, 8), null, 34));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matIron));
  pedMesh.position.set(0, L.pedestalBotY, 0);
  animGroup.add(pedMesh);
  colColumnNodes.push(pedMesh);
  pedGeo.dispose();

  const pedCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.136 * S, 0], [0.146 * S, 0.022 * S], [0.122 * S, 0.052 * S], [0.098 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(14, 10), null, 32));
  const pedCollar = markNamedPart(makeMesh('lamp_pedestal_collar', pedCollarGeo, matBrass));
  pedCollar.position.set(0, L.pedestalTopY - 0.015 * S, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.pedestalH * 0.62, 0.044 * S, 0.008 * S, {
    segments: 1, smoothness: 2.4, taper: 0.72
  }));
  for (let r = 0; r < 4; r++) {
    const ra = (r * Math.PI) / 2 + Math.PI / 4;
    const rib = makeMesh(`pedestal_rib_${r + 1}`, ribGeo, matTrim);
    rib.position.set(Math.sin(ra) * 0.154 * S, L.pedestalBotY + L.pedestalH * 0.36, Math.cos(ra) * 0.154 * S);
    rib.rotation.y = ra;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const hatchGeo = makeRecessedPanel(0.11 * S, 0.22 * S, 0.032 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const hatchMesh = markNamedPart(makeMesh('lamp_inspection_hatch', hatchGeo, matBrass));
  hatchMesh.position.set(0, L.pedestalBotY + L.pedestalH * 0.38, 0.150 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const latchMesh = makeMesh('hatch_latch', latchGeo, matTrim);
  latchMesh.position.set(0, L.pedestalBotY + L.pedestalH * 0.44, 0.168 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const rearMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.042 * S, 0.020 * S], [0, 0.022 * S]
  ], 10));
  const rearMed = makeMesh('pedestal_rear_medallion', rearMedGeo, matBrass);
  rearMed.rotation.x = -Math.PI / 2;
  rearMed.position.set(0, L.pedestalBotY + L.pedestalH * 0.38, -0.148 * S);
  animGroup.add(rearMed);
  rearMedGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaftBot, 0],
    [L.rShaftBot * 0.94, L.shaftH * 0.18],
    [L.rShaftMid, L.shaftH * 0.48],
    [L.rShaftTop * 1.08, L.shaftH * 0.82],
    [L.rShaftTop, L.shaftH],
    [0, L.shaftH]
  ], lodSeg(14, 10), null, 40);
  const shaftMesh = markNamedPart(makeMesh('lamp_column_shaft', shaftGeo, matBrass));
  shaftMesh.position.set(0, L.shaftBotY, 0);
  animGroup.add(shaftMesh);
  colColumnNodes.push(shaftMesh);
  shaftGeo.dispose();

  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rShaftMid + 0.018 * S, 0], [L.rShaftMid + 0.028 * S, 0.028 * S],
    [L.rShaftMid + 0.028 * S, 0.056 * S], [L.rShaftMid + 0.014 * S, 0.082 * S], [0, 0.082 * S]
  ], lodSeg(14, 10), null, 34));
  const midRing = markNamedPart(makeMesh('column_mid_ring', midRingGeo, matTrim));
  midRing.position.set(0, L.midRingY - 0.041 * S, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let rv = 0; rv < 4; rv++) {
    const rva = (rv * Math.PI) / 2;
    const rivet = makeMesh(`mid_ring_rivet_${rv + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(rva) * (L.rShaftMid + 0.028 * S), L.midRingY, Math.sin(rva) * (L.rShaftMid + 0.028 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const ladderClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rShaftTop + 0.018 * S, 0], [L.rShaftTop + 0.024 * S, 0.032 * S],
    [L.rShaftTop + 0.018 * S, 0.064 * S], [0, 0.064 * S]
  ], lodSeg(12, 8)));
  const ladderClamp = makeMesh('ladder_rest_clamp', ladderClampGeo, matIron);
  ladderClamp.position.set(0, L.ladderRestY - 0.032 * S, 0);
  animGroup.add(ladderClamp);
  ladderClampGeo.dispose();

  const ladderBarGeo = makeTaperedTube(
    [[-L.ladderSpan * 0.5, 0, 0], [0, 0, 0], [L.ladderSpan * 0.5, 0, 0]],
    [0.014 * S, 0.018 * S, 0.014 * S],
    8, 8, { capEnds: true }
  );
  const ladderBar = markNamedPart(makeMesh('ladder_rest_bar', ladderBarGeo, matBrass));
  ladderBar.position.set(0, L.ladderRestY, 0);
  animGroup.add(ladderBar);
  ladderBarGeo.dispose();

  const ballGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const ball = makeMesh(`ladder_rest_finial_${sx > 0 ? 'l' : 'r'}`, ballGeo, matBrass);
    ball.position.set(sx * (L.ladderSpan * 0.5 + 0.012 * S), L.ladderRestY, 0);
    animGroup.add(ball);
  }
  ballGeo.dispose();

  if (hasStreetPlaque) {
    const plaqueCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rShaftMid + 0.014 * S, 0], [L.rShaftMid + 0.020 * S, 0.032 * S],
      [L.rShaftMid + 0.014 * S, 0.064 * S], [0, 0.064 * S]
    ], lodSeg(12, 8)));
    const plaqueCollar = makeMesh('plaque_collar', plaqueCollarGeo, matIron);
    plaqueCollar.position.set(0, L.plaqueY - 0.032 * S, 0);
    animGroup.add(plaqueCollar);
    plaqueCollarGeo.dispose();

    const plaqueArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueArmLen, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4));
    const plaqueArm = markNamedPart(makeMesh('plaque_bracket_arm', plaqueArmGeo, matBrass));
    plaqueArm.position.set(L.plaqueArmLen * 0.5, L.plaqueY, 0);
    animGroup.add(plaqueArm);
    plaqueArmGeo.dispose();

    const plaqueScrollGeo = makeTaperedTube([
      [L.rShaftMid * 0.5, L.plaqueY - 0.22 * S, 0],
      [L.plaqueArmLen * 0.28, L.plaqueY - 0.16 * S, 0],
      [L.plaqueArmLen * 0.42, L.plaqueY - 0.06 * S, 0],
      [L.plaqueArmLen * 0.62, L.plaqueY - 0.008 * S, 0]
    ], [0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 12, 6, { capEnds: true });
    const plaqueScroll = makeMesh('plaque_scroll_brace', plaqueScrollGeo, matTrim);
    animGroup.add(plaqueScroll);
    plaqueScrollGeo.dispose();

    const plaqueCenterX = L.plaqueArmLen * 0.60;
    const plaqueCenterY = L.plaqueY - 0.046 * S - L.plaqueH * 0.5;
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.009 * S, 2, 2.35));
    const plaqueFrame = markNamedPart(makeMesh('street_plaque_frame', plaqueFrameGeo, matIron));
    plaqueFrame.position.set(plaqueCenterX, plaqueCenterY, 0);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    for (const sx of [-1, 1]) {
      const lx = plaqueCenterX + sx * L.plaqueW * 0.34;
      makeStrutBetween(
        `plaque_link_${sx > 0 ? 'l' : 'r'}`,
        [lx, L.plaqueY, 0],
        [lx, plaqueCenterY + L.plaqueH * 0.5, 0],
        0.0085 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matPlaqueDecal = makeCanvasDecal('mat_street_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BRASS QUARTER', w * 0.5, h * 0.5, w - 48);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });

    mountSurfaceDecal('street_plaque_front', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('street_plaque_back', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const capitalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaftTop * 1.15, 0],
    [L.rShaftTop * 1.65, L.capitalH * 0.35],
    [L.rShaftTop * 1.92, L.capitalH * 0.68],
    [L.rShaftTop * 1.55, L.capitalH],
    [0, L.capitalH]
  ], lodSeg(12, 8), null, 30));
  const capitalMesh = markNamedPart(makeMesh('lamp_crown_capital', capitalGeo, matBrass));
  capitalMesh.position.set(0, L.crownY, 0);
  animGroup.add(capitalMesh);
  colCrownNodes.push(capitalMesh);
  capitalGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.068 * S, L.finialH * 0.22],
    [0.036 * S, L.finialH * 0.44],
    [0.048 * S, L.finialH * 0.62],
    [0.016 * S, L.finialH * 0.88],
    [0, L.finialH]
  ], lodSeg(12, 8), null, 36));
  const finialMesh = markNamedPart(makeMesh('lamp_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.crownY + L.capitalH - 0.010 * S, 0);
  animGroup.add(finialMesh);
  colCrownNodes.push(finialMesh);
  finialGeo.dispose();

  const armTubeGeo = makeTaperedTube([
    [0, 0, 0],
    [0, 0.04 * S, L.armReach * 0.28],
    [0, 0.18 * S, L.armReach * 0.64],
    [0, 0.20 * S, L.armReach * 0.86],
    [0, L.armRiseY, L.armReach]
  ], [0.028 * S, 0.024 * S, 0.020 * S, 0.018 * S, 0.020 * S], lodSeg(14, 10), 8, { capEnds: true });

  const armScrollGeo = makeTaperedTube([
    [0, -0.22 * S, 0.01 * S],
    [0, -0.14 * S, L.armReach * 0.24],
    [0, -0.02 * S, L.armReach * 0.46],
    [0, 0.12 * S, L.armReach * 0.60]
  ], [0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S], lodSeg(12, 8), 6, { capEnds: true });

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.062 * S, 0.035 * S],
    [0.118 * S, 0.088 * S],
    [0.106 * S, 0.098 * S],
    [0, 0.098 * S]
  ], 6, null, 28));

  const glassGeo = makeLatheProfile([
    [0, 0],
    [0.102 * S, 0],
    [0.142 * S, 0.27 * S],
    [0, 0.27 * S]
  ], 6, null, 24);

  const coreGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.045 * S],
    [0.052 * S, 0.095 * S],
    [0.046 * S, 0.145 * S],
    [0.018 * S, 0.175 * S],
    [0, 0.185 * S]
  ], 10);

  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.178 * S, 0],
    [0.168 * S, 0.024 * S],
    [0.102 * S, 0.088 * S],
    [0.052 * S, 0.118 * S],
    [0.058 * S, 0.148 * S],
    [0.024 * S, 0.172 * S],
    [0, 0.195 * S]
  ], 6, null, 28));

  for (let i = 0; i < armCount; i++) {
    const idx = i + 1;
    const yaw = armCount === 1 ? 0 : armCount === 2 ? (i === 0 ? Math.PI / 2 : -Math.PI / 2) : (i * 2 * Math.PI) / 3;
    const armGrp = makeGroup(`lantern_arm_group_${idx}`);
    armGrp.position.set(0, L.armMountY, 0);
    armGrp.rotation.y = yaw;
    animGroup.add(armGrp);
    colCrownNodes.push(armGrp);

    armGrp.add(markNamedPart(makeMesh(`lantern_arm_${idx}`, armTubeGeo, matBrass)));
    armGrp.add(makeMesh(`lantern_scroll_${idx}`, armScrollGeo, matTrim));

    const y0 = L.lanternBaseLocalY;
    const cup = markNamedPart(makeMesh(`lantern_cup_${idx}`, cupGeo, matBrass));
    cup.position.set(0, y0, L.armReach);
    armGrp.add(cup);

    const glass = markNamedPart(makeMesh(`lantern_glass_${idx}`, glassGeo, matGlass, false));
    glass.position.set(0, y0 + 0.088 * S, L.armReach);
    armGrp.add(glass);

    const core = markNamedPart(makeMesh(`lantern_core_${idx}`, coreGeo, matGlow, false));
    core.position.set(0, y0 + 0.105 * S, L.armReach);
    armGrp.add(core);

    const hood = markNamedPart(makeMesh(`lantern_hood_${idx}`, hoodGeo, matBrass));
    hood.position.set(0, y0 + 0.348 * S, L.armReach);
    armGrp.add(hood);

    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const sx = Math.sin(a);
      const cz = Math.cos(a);
      makeStrutBetween(
        `lantern_mullion_${idx}_${k + 1}`,
        [sx * 0.110 * S, y0 + 0.084 * S, L.armReach + cz * 0.110 * S],
        [sx * 0.150 * S, y0 + 0.356 * S, L.armReach + cz * 0.150 * S],
        0.0085 * S, matTrim, { embed: 0.010 * S, radialSeg: 5, parent: armGrp }
      );
    }
  }

  armTubeGeo.dispose();
  armScrollGeo.dispose();
  cupGeo.dispose();
  glassGeo.dispose();
  coreGeo.dispose();
  hoodGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  const primaryLanternPos = armCount === 2
    ? [L.armReach, L.armMountY + L.lanternCenterLocalY, 0]
    : [0, L.armMountY + L.lanternCenterLocalY, L.armReach];
  addSocket('slot_1', animGroup, primaryLanternPos, [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rShaftMid + 0.06 * S, L.midRingY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(colColumnNodes, {
    name: 'col_lamp_column',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(colCrownNodes, {
    name: 'col_lamp_crown',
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