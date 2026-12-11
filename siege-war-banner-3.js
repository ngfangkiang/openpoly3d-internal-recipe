// Asset: siege_war_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Siege Standard

export const meta = {
  id: 'siege_war_banner',
  name: 'Siege War Banner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'faction_banner', 'rally_point', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'banner', 'war', 'standard', 'medieval', 'prop', 'flag'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    banner_top: 'Top spearhead finial mount for rally aura or status VFX',
    slot_1: 'Left crossbar hanging mount for lanterns, trophies, or chimes',
    slot_2: 'Right crossbar hanging mount for lanterns, trophies, or chimes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_legion',
      options: ['crimson_legion', 'iron_vanguard', 'royal_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.40,
      max: 3.60,
      step: 0.10
    },
    hasWarBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windBillow: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Crimson Siege Standard',
      values: { colorway: 'crimson_legion', accentColor: '', poleHeight: 2.95, hasWarBraziers: true, windBillow: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Pennant',
      values: { colorway: 'iron_vanguard', accentColor: '', poleHeight: 2.40, hasWarBraziers: false, windBillow: 0.15, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel War Banner',
      values: { colorway: 'royal_cobalt', accentColor: '', poleHeight: 3.60, hasWarBraziers: true, windBillow: 0.80, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Ember Banner',
      values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', poleHeight: 3.10, hasWarBraziers: true, windBillow: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gale-Swept Scout Standard',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', poleHeight: 2.70, hasWarBraziers: false, windBillow: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_siege_brazier',
    'wooden_spiked_barricade',
    'war_horn_stand',
    'knight_shield_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_legion', 'iron_vanguard', 'royal_cobalt'], 'crimson_legion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.40, 3.60, 2.95);
  const hasWarBraziers = options.hasWarBraziers !== undefined ? Boolean(options.hasWarBraziers) : true;
  const windBillow = clamp(options.windBillow, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasWarBraziers, windBillow, nightMode, scale: scaleVal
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
    crimson_legion: {
      cloth: '#A82634', trim: '#D4A24C', wood: '#6E4726', stone: '#6E7580',
      iron: '#3A414A', brass: '#D4A24C', ember: '#FF9E2C', rope: '#9C7B52'
    },
    iron_vanguard: {
      cloth: '#3F4854', trim: '#B8C4D0', wood: '#5A3A22', stone: '#646B76',
      iron: '#2E343D', brass: '#B8C4D0', ember: '#FF3B6B', rope: '#8B7355'
    },
    royal_cobalt: {
      cloth: '#2656A8', trim: '#E2B857', wood: '#7C5230', stone: '#7A828E',
      iron: '#3E4652', brass: '#E2B857', ember: '#00E5FF', rope: '#A68960'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_legion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const baseLowerH = 0.14 * S;
  const baseUpperH = 0.13 * S;
  const baseTopY = baseLowerH + baseUpperH - 0.015 * S;
  const rBaseBot = 0.44 * S;
  const rBaseMid = 0.36 * S;
  const rBaseTop = 0.28 * S;
  const collarH = 0.24 * S;
  const rPoleBot = 0.056 * S;
  const rPoleTop = 0.042 * S;
  const crossbarY = poleH - 0.56 * S;
  const crossbarHalfW = 0.72 * S;
  const rCrossbar = 0.036 * S;
  const bannerW = 0.94 * S;
  const bannerTopY = crossbarY - rCrossbar - 0.030 * S;
  const bannerH = Math.min(1.52 * S, Math.max(0.88 * S, bannerTopY - (baseTopY + collarH + 0.22 * S)));
  const bannerZ = rPoleBot + 0.042 * S;
  const brazierX = crossbarHalfW - 0.10 * S;
  const brazierDropY = 0.36 * S;
  const rBrazier = 0.072 * S;
  const finialBaseY = crossbarY + 0.075 * S;
  const finialH = poleH - finialBaseY;

  const L = strictLayout({
    S, poleH, baseLowerH, baseUpperH, baseTopY,
    rBaseBot, rBaseMid, rBaseTop, collarH,
    rPoleBot, rPoleTop, crossbarY, crossbarHalfW, rCrossbar,
    bannerW, bannerTopY, bannerH, bannerZ,
    brazierX, brazierDropY, rBrazier, finialBaseY, finialH,
    hasWarBraziers
  });

  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0,
    side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    side: THREE.DoubleSide, microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_banner_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_banner_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_legion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_rope) matByName.mat_banner_rope.color.set(p.rope);
    if (matByName.mat_banner_ember) {
      matByName.mat_banner_ember.color.set(eHex);
      setDayEmissive(matByName.mat_banner_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_banner_ember, eHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Iron Anchor Buttresses
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rBaseBot, 0],
    [L.rBaseBot * 0.96, L.baseLowerH * 0.72],
    [L.rBaseMid * 1.05, L.baseLowerH],
    [0, L.baseLowerH]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('banner_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rBaseMid, 0],
    [L.rBaseMid * 0.94, L.baseUpperH * 0.68],
    [L.rBaseTop, L.baseUpperH],
    [0, L.baseUpperH]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('banner_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.baseLowerH - 0.015 * S, 0);
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // Iron pole socket collar embedded into stone plinth
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 2.35, 0],
    [L.rPoleBot * 2.15, L.collarH * 0.22],
    [L.rPoleBot * 1.48, L.collarH * 0.55],
    [L.rPoleBot * 1.62, L.collarH * 0.85],
    [L.rPoleBot * 1.32, L.collarH],
    [0, L.collarH]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('pole_socket_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.baseTopY - 0.02 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.075 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `plinth_buttress_${i}`,
      [ca * L.rPoleBot * 1.35, L.baseTopY + L.collarH * 0.65, sa * L.rPoleBot * 1.35],
      [ca * L.rBaseMid * 0.96, L.baseLowerH * 0.82, sa * L.rBaseMid * 0.96],
      [0.024 * S, 0.032 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
    const stake = makeMesh(`plinth_stake_${i}`, stakeGeo, matIron);
    stake.position.set(ca * (L.rBaseBot * 0.88), L.baseLowerH * 0.52, sa * (L.rBaseBot * 0.88));
    stake.rotation.y = -ang + Math.PI * 0.5;
    stake.rotation.x = 0.14;
    animGroup.add(stake);

    const rev = makeMesh(`collar_rivet_${i}`, rivetGeo, matBrass);
    rev.position.set(ca * (L.rPoleBot * 1.56), L.baseTopY + L.collarH * 0.78, sa * (L.rPoleBot * 1.56));
    animGroup.add(rev);
  }
  stakeGeo.dispose();

  // 2. Banded Oak War Shaft + Back-3/4 Halyard Cleat & Rope Coil
  const shaftStartY = L.baseTopY * 0.65;
  const shaftEndY = L.crossbarY + 0.08 * S;
  const shaftLen = shaftEndY - shaftStartY;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.94, shaftLen * 0.45],
    [L.rPoleTop, shaftLen],
    [0, shaftLen]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('banner_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, shaftStartY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const bandHeights = [
    L.baseTopY + L.collarH + 0.24 * S,
    L.baseTopY + L.collarH + (L.crossbarY - L.baseTopY - L.collarH) * 0.50,
    L.crossbarY - 0.28 * S
  ];
  for (const [bIdx, by] of bandHeights.entries()) {
    const t = Math.max(0, Math.min(1, (by - shaftStartY) / shaftLen));
    const rAtY = L.rPoleBot * (1 - t) + L.rPoleTop * t;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rAtY + 0.011 * S, 0],
      [rAtY + 0.014 * S, 0.028 * S],
      [rAtY + 0.014 * S, 0.062 * S],
      [rAtY + 0.011 * S, 0.090 * S],
      [0, 0.090 * S]
    ], 12));
    const bandMesh = makeMesh(`shaft_band_${bIdx + 1}`, bandGeo, matIron);
    bandMesh.position.set(0, by - 0.045 * S, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const sz of [-1, 1]) {
      const stud = makeMesh(`shaft_stud_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(0, by, sz * (rAtY + 0.015 * S));
      animGroup.add(stud);
    }
  }

  // Rear halyard cleat and coiled rope for rich back_34 view detail
  const cleatY = L.baseTopY + L.collarH + 0.46 * S;
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, -0.095 * S], [0.022 * S, -0.095 * S],
    [0.032 * S, -0.030 * S], [0.032 * S, 0.030 * S],
    [0.022 * S, 0.095 * S], [-0.022 * S, 0.095 * S],
    [-0.032 * S, 0.030 * S], [-0.032 * S, -0.030 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const cleatMesh = markNamedPart(makeMesh('shaft_halyard_cleat', cleatGeo, matIron));
  cleatMesh.position.set(0, cleatY, -(L.rPoleBot + 0.016 * S));
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const ropePts = [];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ropePts.push([
      Math.cos(a) * 0.038 * S,
      cleatY - 0.065 * S + Math.sin(a) * 0.085 * S,
      -(L.rPoleBot + 0.032 * S) - Math.abs(Math.cos(a)) * 0.010 * S
    ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.012 * S, 16, 6, { closed: true });
  const ropeMesh = makeMesh('shaft_halyard_rope', ropeGeo, matRope);
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 3. Crossbar Hub, Horizontal Beam, Ferrules, Spear Tips & Suspension Rings
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.16 * S, 0.15 * S, 0.022 * S, 2, 2.4));
  const hubMesh = markNamedPart(makeMesh('crossbar_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.042 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.030 * S]
  ], 10));
  const backBoss = makeMesh('crossbar_hub_back_boss', backBossGeo, matBrass);
  backBoss.rotation.x = -Math.PI * 0.5;
  backBoss.position.set(0, L.crossbarY, -0.070 * S);
  animGroup.add(backBoss);
  backBossGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.88, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.4],
    [L.rCrossbar, L.crossbarHalfW * 0.4],
    [L.rCrossbar * 0.88, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('crossbar_beam', crossbarGeo, matWood));
  crossbarMesh.rotation.z = -Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCrossbar * 1.24, 0], [L.rCrossbar * 1.32, 0.025 * S],
    [L.rCrossbar * 1.18, 0.075 * S], [L.rCrossbar * 1.26, 0.10 * S], [0, 0.10 * S]
  ], 10));
  const sideTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rCrossbar * 1.28, 0], [L.rCrossbar * 1.42, 0.035 * S],
    [L.rCrossbar * 0.72, 0.11 * S], [0, 0.18 * S]
  ], 6)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ferrule = makeMesh(`crossbar_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ferrule.position.set(sx * (L.crossbarHalfW - 0.11 * S), L.crossbarY, 0);
    animGroup.add(ferrule);

    const tip = markNamedPart(makeMesh(`crossbar_tip_${tag}`, sideTipGeo, matIron));
    tip.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    tip.position.set(sx * (L.crossbarHalfW - 0.015 * S), L.crossbarY, 0);
    animGroup.add(tip);
  }
  ferruleGeo.dispose();
  sideTipGeo.dispose();

  // 4 suspension rings linking crossbar to banner top sleeve
  const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 12);
  for (let i = 0; i < 4; i++) {
    const rx = (-0.40 + (i / 3) * 0.80) * L.bannerW;
    const ring = makeMesh(`banner_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - L.rCrossbar * 0.65, L.bannerZ * 0.52);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // 4. Spearhead Finial & Energy Core (`core_pivot`)
  const finialNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.052 * S, 0.045 * S],
    [0.062 * S, 0.075 * S], [0.042 * S, 0.105 * S], [0, 0.105 * S]
  ], 10));
  const finialNeck = makeMesh('finial_neck', finialNeckGeo, matBrass);
  finialNeck.position.set(0, L.finialBaseY - 0.012 * S, 0);
  animGroup.add(finialNeck);
  finialNeckGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0.055 * S], [-0.075 * S, 0.015 * S], [0, 0.042 * S],
    [0.075 * S, 0.015 * S], [0.14 * S, 0.055 * S],
    [0.105 * S, -0.025 * S], [0, -0.042 * S], [-0.105 * S, -0.025 * S]
  ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const guardMesh = markNamedPart(makeMesh('finial_guard', guardGeo, matIron));
  guardMesh.position.set(0, L.finialBaseY + 0.105 * S, 0);
  animGroup.add(guardMesh);
  guardGeo.dispose();

  const bladeH = Math.max(0.28 * S, L.finialH - 0.10 * S);
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.068 * S, bladeH * 0.26],
    [0.052 * S, bladeH * 0.56],
    [0, bladeH],
    [-0.052 * S, bladeH * 0.56],
    [-0.068 * S, bladeH * 0.26]
  ], 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const bladeMesh = markNamedPart(makeMesh('finial_spearhead', bladeGeo, matIron));
  bladeMesh.position.set(0, L.finialBaseY + 0.10 * S, 0);
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialBaseY + 0.115 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const coreMesh = makeMesh('finial_rune_core', coreGeo, matEmber, false);
  coreMesh.scale.set(0.85, 1.35, 0.85);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 5. Top Sleeve & Skinned War Banner Cloth (`flag_1..4_bone`)
  const sleeveGeo = makeRoundedBox(L.bannerW * 1.03, 0.065 * S, 0.036 * S, 0.012 * S, 2, 2.4);
  const sleeveMesh = markNamedPart(makeMesh('banner_top_sleeve', sleeveGeo, matTrim));
  sleeveMesh.position.set(0, L.bannerTopY, L.bannerZ);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.84,
    curveZ: (0.045 + windBillow * 0.15) * S,
    slopeZ: (0.025 + windBillow * 0.10) * S,
    pleatAmp: (0.012 + windBillow * 0.022) * S,
    pleatCount: 3,
    centered: false
  });
  const bannerRig = bindAutoSkinByAxis('banner_cloth', bannerGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: animGroup
  });
  bannerGeo.dispose();
  bannerRig.group.position.set(0, L.bannerTopY - 0.018 * S, L.bannerZ);
  bannerRig.mesh.receiveShadow = false;
  markNamedPart(bannerRig.mesh);

  // Brass hem trim bar & weighted tassels mounted on flag tip bone
  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.11 * S], [0.024 * S, -0.095 * S], [0.014 * S, -0.025 * S],
    [0.020 * S, 0], [0, 0.012 * S]
  ], 8));
  for (const sx of [-1, 1]) {
    const tassel = makeMesh(`banner_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matBrass);
    tassel.position.set(sx * L.bannerW * 0.34, 0.01 * S, 0);
    bannerRig.tipBone.add(tassel);
  }
  tasselGeo.dispose();

  // 6. Heraldic Front Crest Plaque + Optional Twin Hanging Siege Braziers
  const matHeraldryDecal = makeCanvasDecal('mat_banner_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, {
    width: 256,
    height: 256,
    roughness: 0.38,
    metalness: 0.18,
    clipCircle: !L.hasWarBraziers
  });

  if (L.hasWarBraziers) {
    // Full heater war shield mounted on crossbar hub
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.145 * S, 0.135 * S], [0.145 * S, 0.135 * S],
      [0.138 * S, -0.025 * S], [0.088 * S, -0.115 * S],
      [0, -0.175 * S], [-0.088 * S, -0.115 * S], [-0.138 * S, -0.025 * S]
    ], 0.036 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    const shieldMesh = markNamedPart(makeMesh('hub_war_shield', shieldGeo, matIron));
    shieldMesh.position.set(0, L.crossbarY - 0.02 * S, 0.082 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    mountSurfaceDecal('hub_shield_heraldry', shieldMesh, matHeraldryDecal, [0.21 * S, 0.21 * S], {
      face: '+z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Twin hanging siege braziers outside banner width
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.095 * S],
      [L.rBrazier * 0.45, -0.082 * S],
      [L.rBrazier * 0.92, -0.035 * S],
      [L.rBrazier * 1.04, 0.035 * S],
      [L.rBrazier * 0.84, 0.042 * S],
      [0, 0.025 * S]
    ], 10));
    const brazierRimGeo = new THREE.TorusGeometry(L.rBrazier * 1.02, 0.011 * S, 8, 14);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.68, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 11
    })));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const by = L.crossbarY - L.brazierDropY;
      const tilt = (rand() - 0.5) * 0.05;

      const cup = markNamedPart(makeMesh(`siege_brazier_${tag}`, cupGeo, matIron));
      cup.position.set(bx, by, 0);
      cup.rotation.z = tilt;
      animGroup.add(cup);

      const rim = makeMesh(`brazier_rim_${tag}`, brazierRimGeo, matBrass);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.set(bx, by + 0.036 * S, 0);
      animGroup.add(rim);

      const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(bx, by + 0.044 * S, 0);
      ember.rotation.y = sx * 0.8;
      animGroup.add(ember);

      for (const cz of [-1, 1]) {
        makeStrutBetween(
          `brazier_chain_${tag}_${cz > 0 ? 'f' : 'b'}`,
          [bx, L.crossbarY - L.rCrossbar * 0.5, cz * 0.012 * S],
          [bx, by + 0.036 * S, cz * (L.rBrazier * 0.94)],
          0.0085 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    cupGeo.dispose();
    brazierRimGeo.dispose();
    emberGeo.dispose();
  } else {
    // Streamlined round heraldic medallion boss when braziers are off
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.092 * S, 0.022 * S], [0.082 * S, 0.030 * S], [0, 0.030 * S]
    ], 14));
    const bossMesh = markNamedPart(makeMesh('hub_heraldic_boss', bossGeo, matBrass));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.crossbarY, 0.068 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    mountSurfaceDecal('hub_boss_heraldry', bossMesh, matHeraldryDecal, [0.145 * S, 0.145 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('banner_top', animGroup, [0, L.poleH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.brazierX, L.crossbarY - L.rCrossbar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.brazierX, L.crossbarY - L.rCrossbar, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_banner_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, crossbarMesh], {
    name: 'col_banner_frame',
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