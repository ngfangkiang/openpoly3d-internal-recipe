// Asset: loom_weaving_frame | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'loom_weaving_frame',
  name: 'Loom Weaving Frame',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'hinge_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'loom', 'weaving', 'textile', 'artisan', 'wood', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front breast beam work ledge for resting tools, scissors, or small dye jars',
    slot_2: 'Side floor work zone next to the loom for yarn baskets or crafting pickups',
    top_stack: 'Top center of the castle crown beam for lamps, charms, or workshop signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'royal_walnut', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasYarnBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Loom',
      values: { colorway: 'artisan_oak', accentColor: '', frameWidth: 1.12, hasYarnBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Frame',
      values: { colorway: 'nordic_birch', accentColor: '', frameWidth: 0.85, hasYarnBasket: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Tapestry Loom',
      values: { colorway: 'royal_walnut', accentColor: '', frameWidth: 1.45, hasYarnBasket: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Loom',
      values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', frameWidth: 1.18, hasYarnBasket: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Studio Loom',
      values: { colorway: 'nordic_birch', accentColor: '#2F6FD6', frameWidth: 1.30, hasYarnBasket: false, openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_spinning_wheel',
    'artisan_dye_vat',
    'stacked_fabric_bolts',
    'tailor_cutting_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'royal_walnut', 'nordic_birch'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.85, 1.45, 1.12);
  const hasYarnBasket = options.hasYarnBasket !== undefined ? Boolean(options.hasYarnBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasYarnBasket, openAmount, nightMode, scale: scaleVal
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
    artisan_oak:  { wood: '#9C6B3F', darkWood: '#6E4726', cloth: '#C93B4B', yarnAlt: '#2F6FD6', cream: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', wicker: '#B98952', lamp: '#FF9E2C' },
    royal_walnut: { wood: '#6E4726', darkWood: '#4A2E17', cloth: '#7A2E6D', yarnAlt: '#D4A24C', cream: '#F6EBD8', brass: '#E2B456', iron: '#30363F', wicker: '#8F6338', lamp: '#FFAE42' },
    nordic_birch: { wood: '#C8A379', darkWood: '#8E6A46', cloth: '#2F6FD6', yarnAlt: '#3B8C5A', cream: '#FFF9EE', brass: '#CFA052', iron: '#434C57', wicker: '#C49A64', lamp: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.35;
  const totalW = frameWidth * S;
  const frameD = 0.90 * S;
  const postW = 0.072 * S;
  const runnerW = 0.092 * S;
  const runnerH = 0.066 * S;
  const sideX = totalW * 0.5 - runnerW * 0.5;
  const innerW = totalW - runnerW * 2;
  const frontZ = frameD * 0.42;
  const rearZ = -frameD * 0.42;
  const castleZ = -0.04 * S;
  const waistY = 0.84 * S;
  const rearPostH = 0.92 * S;
  const castleTopY = 1.46 * S;
  const beaterPivotY = castleTopY - 0.08 * S;
  const clothRollY = 0.48 * S;
  const clothRollZ = frontZ - 0.11 * S;
  const warpRollY = 0.62 * S;
  const warpRollZ = rearZ + 0.09 * S;
  const rBeam = 0.068 * S;
  const rPulley = 0.044 * S;
  const rBasket = 0.165 * S;
  const basketH = 0.25 * S;
  const basketX = -(sideX + runnerW * 0.5 + rBasket + 0.045 * S);
  const basketZ = 0.14 * S;

  const L = strictLayout({
    S, sm, totalW, frameD, postW, runnerW, runnerH, sideX, innerW,
    frontZ, rearZ, castleZ, waistY, rearPostH, castleTopY, beaterPivotY,
    clothRollY, clothRollZ, warpRollY, warpRollZ,
    rBeam, rPulley, rBasket, basketH, basketX, basketZ
  });

  const matWood = makeMat('mat_loom_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_loom_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_loom_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarnCream = makeMat('mat_loom_yarn_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarnAlt = makeMat('mat_loom_yarn_alt', 'cloth_accent', {
    color: pal.yarnAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWicker = makeMat('mat_loom_wicker', 'primary_surface', {
    color: pal.wicker, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_loom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_loom_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_loom_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLampCore = makeMat('mat_loom_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.05,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.20,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const cHex = rHex(applied.accentColor, p.cloth);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_loom_wood) matByName.mat_loom_wood.color.set(p.wood);
    if (matByName.mat_loom_dark_wood) matByName.mat_loom_dark_wood.color.set(p.darkWood);
    if (matByName.mat_loom_cloth) matByName.mat_loom_cloth.color.set(cHex);
    if (matByName.mat_loom_yarn_cream) matByName.mat_loom_yarn_cream.color.set(p.cream);
    if (matByName.mat_loom_yarn_alt) matByName.mat_loom_yarn_alt.color.set(p.yarnAlt);
    if (matByName.mat_loom_wicker) matByName.mat_loom_wicker.color.set(p.wicker);
    if (matByName.mat_loom_brass) matByName.mat_loom_brass.color.set(p.brass);
    if (matByName.mat_loom_iron) matByName.mat_loom_iron.color.set(p.iron);
    if (matByName.mat_loom_lamp_core) {
      matByName.mat_loom_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_loom_lamp_core, lHex, 0.20);
      setNightEmissive(matByName.mat_loom_lamp_core, lHex, 1.65);
    }
  });

  const frameGroup = makeGroup('loom_frame_group');
  animGroup.add(frameGroup);

  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.frameD, 0.014 * S, 2, L.sm, 0.94);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.014 * S, L.runnerH * 0.56, 0.085 * S, 0.010 * S, 1, 2.8));
  const frontPostGeo = makeRoundedBox(L.postW, L.waistY - L.runnerH * 0.5, L.postW, 0.012 * S, 2, L.sm);
  const rearPostGeo = makeRoundedBox(L.postW, L.rearPostH - L.runnerH * 0.5, L.postW, 0.012 * S, 2, L.sm);
  const castlePostGeo = makeRoundedBox(L.postW * 1.06, L.castleTopY - L.runnerH * 0.5, L.postW * 1.12, 0.013 * S, 2, L.sm);
  const sideRailGeo = makeRoundedBox(L.postW * 0.72, 0.068 * S, L.frameD * 0.86, 0.010 * S, 2, L.sm);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.056 * S, L.postW + 0.018 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`loom_runner_${tag}`, runnerGeo, matDarkWood));
    runner.position.set(sx * L.sideX, L.runnerH * 0.5, 0);
    frameGroup.add(runner);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`loom_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(sx * L.sideX, L.runnerH * 0.30, sz * (L.frameD * 0.5 - 0.036 * S));
      frameGroup.add(cap);
    }

    const fPost = markNamedPart(makeMesh(`loom_front_post_${tag}`, frontPostGeo, matWood));
    fPost.position.set(sx * L.sideX, L.runnerH * 0.5 + (L.waistY - L.runnerH * 0.5) * 0.5, L.frontZ);
    frameGroup.add(fPost);

    const rPost = markNamedPart(makeMesh(`loom_rear_post_${tag}`, rearPostGeo, matWood));
    rPost.position.set(sx * L.sideX, L.runnerH * 0.5 + (L.rearPostH - L.runnerH * 0.5) * 0.5, L.rearZ);
    frameGroup.add(rPost);

    const cPost = markNamedPart(makeMesh(`loom_castle_post_${tag}`, castlePostGeo, matWood));
    cPost.position.set(sx * L.sideX, L.runnerH * 0.5 + (L.castleTopY - L.runnerH * 0.5) * 0.5, L.castleZ);
    frameGroup.add(cPost);

    const sRail = makeMesh(`loom_side_rail_${tag}`, sideRailGeo, matDarkWood);
    sRail.position.set(sx * L.sideX, L.waistY - 0.09 * S, 0);
    frameGroup.add(sRail);

    const strutF = makeStrutBetween(
      `loom_brace_f_${tag}`,
      [sx * L.sideX, L.runnerH + 0.08 * S, L.frontZ - 0.02 * S],
      [sx * L.sideX, L.waistY - 0.14 * S, L.castleZ + 0.02 * S],
      0.019 * S, matDarkWood, { embed: 0.015 * S, radialSeg: 8, parent: frameGroup }
    );
    strutF.castShadow = true;

    const strutB = makeStrutBetween(
      `loom_brace_b_${tag}`,
      [sx * L.sideX, L.runnerH + 0.08 * S, L.rearZ + 0.02 * S],
      [sx * L.sideX, L.rearPostH - 0.14 * S, L.castleZ - 0.02 * S],
      0.019 * S, matDarkWood, { embed: 0.015 * S, radialSeg: 8, parent: frameGroup }
    );
    strutB.castShadow = true;

    const brkTop = makeMesh(`loom_castle_collar_${tag}`, bracketGeo, matBrass);
    brkTop.position.set(sx * L.sideX, L.castleTopY - 0.032 * S, L.castleZ);
    frameGroup.add(brkTop);

    const rivet = makeMesh(`loom_joint_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.sideX + L.postW * 0.54), L.waistY - 0.09 * S, L.frontZ);
    frameGroup.add(rivet);
  }
  runnerGeo.dispose(); footCapGeo.dispose(); frontPostGeo.dispose(); rearPostGeo.dispose();
  castlePostGeo.dispose(); sideRailGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const spanW = L.innerW + 0.04 * S;
  const frontStretcherGeo = makeRoundedBox(spanW, 0.056 * S, 0.052 * S, 0.010 * S, 2, L.sm);
  const frontStretcher = makeMesh('loom_stretcher_front', frontStretcherGeo, matDarkWood);
  frontStretcher.position.set(0, L.runnerH + 0.06 * S, L.frontZ);
  frameGroup.add(frontStretcher);

  const rearStretcher = makeMesh('loom_stretcher_rear', frontStretcherGeo, matDarkWood);
  rearStretcher.position.set(0, L.runnerH + 0.04 * S, L.rearZ + 0.04 * S);
  frameGroup.add(rearStretcher);
  frontStretcherGeo.dispose();

  const breastBeamGeo = makeRoundedBox(L.totalW + 0.03 * S, 0.068 * S, 0.088 * S, 0.020 * S, 2, L.sm);
  const breastBeam = markNamedPart(makeMesh('loom_breast_beam', breastBeamGeo, matWood));
  breastBeam.position.set(0, L.waistY + 0.02 * S, L.frontZ);
  frameGroup.add(breastBeam);
  breastBeamGeo.dispose();

  const backBeamGeo = makeRoundedBox(L.totalW + 0.02 * S, 0.062 * S, 0.074 * S, 0.018 * S, 2, L.sm);
  const backBeam = makeMesh('loom_back_beam', backBeamGeo, matWood);
  backBeam.position.set(0, L.rearPostH + 0.015 * S, L.rearZ);
  frameGroup.add(backBeam);
  backBeamGeo.dispose();

  const crownBeamGeo = makeRoundedBox(L.totalW + 0.08 * S, 0.084 * S, 0.098 * S, 0.016 * S, 2, L.sm);
  const crownBeam = markNamedPart(makeMesh('loom_castle_crown', crownBeamGeo, matDarkWood));
  crownBeam.position.set(0, L.castleTopY + 0.02 * S, L.castleZ);
  frameGroup.add(crownBeam);
  crownBeamGeo.dispose();

  const crestPts = [
    [-0.24 * S, 0], [0.24 * S, 0], [0.18 * S, 0.075 * S],
    [0.06 * S, 0.11 * S], [0, 0.13 * S], [-0.06 * S, 0.11 * S], [-0.18 * S, 0.075 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const crestMesh = makeMesh('loom_castle_crest', crestGeo, matWood);
  crestMesh.position.set(0, L.castleTopY + 0.056 * S, L.castleZ);
  frameGroup.add(crestMesh);
  crestGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_loom_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2512';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WEAVERS GUILD', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NO. 04 · ARTISAN LOOM', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('loom_guild_plaque', crownBeam, matPlaque, [0.34 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  makeStrutBetween('loom_rear_x_1', [-L.sideX + 0.02 * S, L.runnerH + 0.10 * S, L.rearZ], [L.sideX - 0.02 * S, L.rearPostH - 0.10 * S, L.rearZ], 0.015 * S, matDarkWood, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });
  makeStrutBetween('loom_rear_x_2', [L.sideX - 0.02 * S, L.runnerH + 0.10 * S, L.rearZ], [-L.sideX + 0.02 * S, L.rearPostH - 0.10 * S, L.rearZ], 0.015 * S, matDarkWood, { embed: 0.012 * S, radialSeg: 8, parent: frameGroup });

  const rollerHalfL = L.innerW * 0.5 + 0.02 * S;
  const clothRollProfile = [
    [0, -rollerHalfL], [0.024 * S, -rollerHalfL], [0.024 * S, -L.innerW * 0.44],
    [L.rBeam, -L.innerW * 0.42], [L.rBeam * 1.04, 0], [L.rBeam, L.innerW * 0.42],
    [0.024 * S, L.innerW * 0.44], [0.024 * S, rollerHalfL], [0, rollerHalfL]
  ];
  const clothRollGeo = makeLatheProfile(clothRollProfile, 16);
  const clothRoller = markNamedPart(makeMesh('loom_cloth_roller', clothRollGeo, matCloth));
  clothRoller.rotation.z = -Math.PI * 0.5;
  clothRoller.position.set(0, L.clothRollY, L.clothRollZ);
  frameGroup.add(clothRoller);

  const warpRoller = markNamedPart(makeMesh('loom_warp_roller', clothRollGeo, matYarnCream));
  warpRoller.rotation.z = -Math.PI * 0.5;
  warpRoller.position.set(0, L.warpRollY, L.warpRollZ);
  frameGroup.add(warpRoller);
  clothRollGeo.dispose();

  const ratchetPts = makeCogPoints(12, 0.086 * S, 0.064 * S, 0.48);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const clothRatchet = makeMesh('loom_cloth_ratchet', ratchetGeo, matBrass);
  clothRatchet.position.set(-(L.sideX + L.postW * 0.56), L.clothRollY, L.clothRollZ);
  frameGroup.add(clothRatchet);

  const warpRatchet = makeMesh('loom_warp_ratchet', ratchetGeo, matBrass);
  warpRatchet.position.set(L.sideX + L.postW * 0.56, L.warpRollY, L.warpRollZ);
  frameGroup.add(warpRatchet);
  ratchetGeo.dispose();

  const crankCurve = [
    [L.sideX + L.postW * 0.55, L.warpRollY, L.warpRollZ],
    [L.sideX + L.postW * 0.55 + 0.04 * S, L.warpRollY + 0.08 * S, L.warpRollZ + 0.04 * S],
    [L.sideX + L.postW * 0.55 + 0.11 * S, L.warpRollY + 0.08 * S, L.warpRollZ + 0.04 * S]
  ];
  const crankGeo = makeTaperedTube(crankCurve, [0.013 * S, 0.012 * S, 0.016 * S], 10, 8);
  const warpCrank = makeMesh('loom_warp_crank', crankGeo, matIron);
  frameGroup.add(warpCrank);
  crankGeo.dispose();

  const tapestryW = L.innerW * 0.80;
  const tapestryFlatLen = L.frontZ - (L.castleZ + 0.14 * S);
  const tapestryTopGeo = makeSubdividedSheet(tapestryW, tapestryFlatLen, 0.014 * S, {
    segX: 10, segY: 8, curveZ: 0.010 * S, pleatAmp: 0.003 * S, pleatCount: 6, centered: true
  });
  const tapestryTop = markNamedPart(makeMesh('loom_woven_tapestry', tapestryTopGeo, matCloth));
  tapestryTop.rotation.x = Math.PI * 0.5;
  tapestryTop.position.set(0, L.waistY + 0.056 * S, (L.frontZ + L.castleZ + 0.14 * S) * 0.5);
  frameGroup.add(tapestryTop);
  tapestryTopGeo.dispose();

  const tapestryDropH = (L.waistY + 0.052 * S) - L.clothRollY;
  const tapestryDropGeo = makeSubdividedSheet(tapestryW, tapestryDropH, 0.014 * S, {
    segX: 8, segY: 6, curveZ: 0.018 * S, centered: false
  });
  const tapestryDrop = makeMesh('loom_tapestry_drape', tapestryDropGeo, matCloth);
  tapestryDrop.position.set(0, L.waistY + 0.054 * S, L.frontZ + 0.032 * S);
  tapestryDrop.rotation.x = -0.26;
  frameGroup.add(tapestryDrop);
  tapestryDropGeo.dispose();

  const matTapestryPattern = makeCanvasDecal('mat_loom_tapestry_pattern', (ctx2d, w, h) => {
    ctx2d.fillStyle = clothHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    for (let row = 0; row < 4; row++) {
      const cy = (row + 0.5) * (h / 4);
      ctx2d.fillRect(0, cy - 4, w, 8);
      for (let col = 0; col < 6; col++) {
        const cx = (col + 0.5) * (w / 6);
        ctx2d.fillStyle = (row + col) % 2 === 0 ? '#D4A24C' : '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 22);
        ctx2d.lineTo(cx + 22, cy);
        ctx2d.lineTo(cx, cy + 22);
        ctx2d.lineTo(cx - 22, cy);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0, transparent: false });
  mountSurfaceDecal('loom_tapestry_motif', tapestryTop, matTapestryPattern, [tapestryW * 0.92, tapestryFlatLen * 0.86], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: frameGroup
  });

  const warpCount = 9;
  for (let i = 0; i < warpCount; i++) {
    const frac = warpCount > 1 ? i / (warpCount - 1) : 0.5;
    const wx = (frac - 0.5) * tapestryW * 0.94;
    const isUpper = i % 2 === 0;
    const shedY = L.waistY + (isUpper ? 0.125 : 0.035) * S;
    makeStrutBetween(
      `loom_warp_rear_${i}`,
      [wx, L.rearPostH + 0.044 * S, L.rearZ],
      [wx, shedY, L.castleZ - 0.05 * S],
      0.0045 * S, matYarnCream, { embed: 0.004 * S, radialSeg: 6, shadow: false, parent: frameGroup }
    );
    makeStrutBetween(
      `loom_warp_fwd_${i}`,
      [wx, shedY, L.castleZ - 0.05 * S],
      [wx, L.waistY + 0.056 * S, L.castleZ + 0.16 * S],
      0.0045 * S, matYarnCream, { embed: 0.004 * S, radialSeg: 6, shadow: false, parent: frameGroup }
    );
  }

  const pulleyGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rPulley, -0.018 * S], [L.rPulley * 0.72, 0], [L.rPulley, 0.018 * S], [0, 0.018 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const pulley = makeMesh(`loom_pulley_${sx > 0 ? 'l' : 'r'}`, pulleyGeo, matBrass);
    pulley.rotation.z = -Math.PI * 0.5;
    pulley.position.set(sx * L.innerW * 0.28, L.castleTopY - 0.055 * S, L.castleZ - 0.05 * S);
    frameGroup.add(pulley);

    makeStrutBetween(
      `loom_heddle_cord_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.innerW * 0.28, L.castleTopY - 0.055 * S, L.castleZ - 0.05 * S],
      [sx * L.innerW * 0.28, L.waistY + 0.21 * S, L.castleZ - 0.05 * S],
      0.006 * S, matYarnCream, { embed: 0.006 * S, radialSeg: 6, shadow: false, parent: frameGroup }
    );
  }
  pulleyGeo.dispose();

  const heddleW = tapestryW + 0.06 * S;
  const heddleBarGeo = makeRoundedBox(heddleW, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const heddleTop = markNamedPart(makeMesh('loom_heddle_top', heddleBarGeo, matDarkWood));
  heddleTop.position.set(0, L.waistY + 0.22 * S, L.castleZ - 0.05 * S);
  frameGroup.add(heddleTop);

  const heddleBot = makeMesh('loom_heddle_bot', heddleBarGeo, matDarkWood);
  heddleBot.position.set(0, L.waistY - 0.04 * S, L.castleZ - 0.05 * S);
  frameGroup.add(heddleBot);
  heddleBarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.beaterPivotY, L.castleZ + 0.055 * S], {
    role: 'beater_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 20] },
    defaultOpenRatio: openAmount
  }));
  const beaterOffset = makeOffsetGroup(leverPivot, 'beater_swing_offset', { rot: [-openAmount * 0.34, 0, 0] });

  const beaterArmH = L.beaterPivotY - (L.waistY - 0.02 * S);
  const beaterHalfX = L.innerW * 0.5 - 0.036 * S;
  const beaterArmGeo = makeRoundedBox(0.034 * S, beaterArmH, 0.042 * S, 0.008 * S, 2, L.sm);
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`loom_beater_arm_${sx > 0 ? 'l' : 'r'}`, beaterArmGeo, matWood);
    arm.position.set(sx * beaterHalfX, -beaterArmH * 0.5, 0);
    beaterOffset.add(arm);
  }
  beaterArmGeo.dispose();

  const beaterCapGeo = makeRoundedBox(beaterHalfX * 2 + 0.04 * S, 0.044 * S, 0.052 * S, 0.010 * S, 2, L.sm);
  const beaterTopCap = markNamedPart(makeMesh('loom_beater_cap', beaterCapGeo, matDarkWood));
  beaterTopCap.position.set(0, -beaterArmH + 0.16 * S, 0);
  beaterOffset.add(beaterTopCap);

  const shuttleRaceGeo = makeRoundedBox(beaterHalfX * 2 + 0.04 * S, 0.042 * S, 0.088 * S, 0.010 * S, 2, L.sm);
  const shuttleRace = markNamedPart(makeMesh('loom_shuttle_race', shuttleRaceGeo, matDarkWood));
  shuttleRace.position.set(0, -beaterArmH, 0.016 * S);
  beaterOffset.add(shuttleRace);
  beaterCapGeo.dispose(); shuttleRaceGeo.dispose();

  const reedCount = 10;
  for (let i = 0; i < reedCount; i++) {
    const rx = ((i / (reedCount - 1)) - 0.5) * tapestryW * 0.92;
    makeStrutBetween(
      `loom_reed_tooth_${i}`,
      [rx, -beaterArmH + 0.01 * S, 0],
      [rx, -beaterArmH + 0.15 * S, 0],
      0.0038 * S, matBrass, { embed: 0.005 * S, radialSeg: 6, shadow: false, parent: beaterOffset }
    );
  }

  const shuttleSlideHalf = L.innerW * 0.28;
  const shuttlePivot = markNamedPart(mountPivotAtLocal('shuttle_pivot', beaterOffset, [0, -beaterArmH + 0.036 * S, 0.032 * S], {
    role: 'shuttle_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-shuttleSlideHalf, shuttleSlideHalf] },
    defaultOpenRatio: openAmount
  }));
  const shuttleOffset = makeOffsetGroup(shuttlePivot, 'shuttle_slide_offset', {
    pos: [(openAmount * 2 - 1) * shuttleSlideHalf * 0.72, 0, 0]
  });

  const shuttlePts = [
    [-0.14 * S, 0], [-0.08 * S, 0.026 * S], [0.08 * S, 0.026 * S],
    [0.14 * S, 0], [0.08 * S, -0.026 * S], [-0.08 * S, -0.026 * S]
  ];
  const shuttleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shuttlePts, 0.032 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const shuttleMesh = markNamedPart(makeMesh('loom_weaving_shuttle', shuttleGeo, matWood));
  shuttleOffset.add(shuttleMesh);
  shuttleGeo.dispose();

  const quillGeo = makeLatheProfile([
    [0, -0.048 * S], [0.014 * S, -0.042 * S], [0.018 * S, 0], [0.014 * S, 0.042 * S], [0, 0.048 * S]
  ], 10);
  const shuttleQuill = makeMesh('loom_shuttle_quill', quillGeo, matYarnAlt);
  shuttleQuill.rotation.z = -Math.PI * 0.5;
  shuttleQuill.position.set(0, 0.014 * S, 0);
  shuttleOffset.add(shuttleQuill);
  quillGeo.dispose();

  const treadleLen = L.frameD * 0.68;
  const treadleGeo = makeRoundedBox(0.082 * S, 0.032 * S, treadleLen, 0.008 * S, 2, L.sm);
  for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const tPivot = markNamedPart(mountPivotAtLocal(`treadle_${tag}_pivot`, animGroup, [sx * 0.12 * S, L.runnerH + 0.055 * S, L.rearZ + 0.05 * S], {
      role: 'foot_treadle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-6, 12] },
      defaultOpenRatio: idx === 0 ? openAmount : 1 - openAmount
    }));
    const pressAng = idx === 0 ? openAmount * 0.14 : (1 - openAmount) * 0.04;
    const tOffset = makeOffsetGroup(tPivot, `treadle_${tag}_offset`, { rot: [pressAng, 0, 0] });
    const tMesh = makeMesh(`loom_treadle_${tag}`, treadleGeo, matWood);
    tMesh.position.set(0, 0, treadleLen * 0.48);
    tOffset.add(tMesh);
  }
  treadleGeo.dispose();

  const lanternX = L.sideX + 0.19 * S;
  const lanternTopY = L.castleTopY - 0.02 * S;
  const bracketCurve = [
    [L.sideX + L.postW * 0.35, L.castleTopY - 0.18 * S, L.castleZ],
    [L.sideX + 0.12 * S, L.castleTopY - 0.04 * S, L.castleZ + 0.04 * S],
    [lanternX, lanternTopY + 0.03 * S, L.castleZ + 0.06 * S],
    [lanternX, lanternTopY - 0.03 * S, L.castleZ + 0.06 * S]
  ];
  const lanternArmGeo = makeTaperedTube(bracketCurve, [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S], 12, 8);
  const lanternArm = markNamedPart(makeMesh('loom_lantern_bracket', lanternArmGeo, matIron));
  frameGroup.add(lanternArm);
  lanternArmGeo.dispose();

  const rLantern = 0.068 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.065 * S], [0.026 * S, 0.050 * S], [rLantern * 1.18, 0.012 * S],
    [rLantern * 1.18, 0], [0, 0]
  ], 10);
  const lanternBaseGeo = makeLatheProfile([
    [0, -0.024 * S], [rLantern * 0.92, -0.024 * S], [rLantern * 1.05, 0], [0, 0]
  ], 10);
  const lanternZ = L.castleZ + 0.06 * S;
  const lanternCap = makeMesh('loom_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.095 * S, lanternZ);
  frameGroup.add(lanternCap);

  const lanternBase = makeMesh('loom_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.215 * S, lanternZ);
  frameGroup.add(lanternBase);
  lanternCapGeo.dispose(); lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(rLantern * 0.88, rLantern * 0.78, 0.12 * S, 10);
  const lanternGlass = makeMesh('loom_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.155 * S, lanternZ);
  frameGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = new THREE.OctahedronGeometry(0.032 * S, 1);
  const lanternCore = markNamedPart(makeMesh('loom_lantern_core', lanternCoreGeo, matLampCore, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.160 * S, lanternZ);
  frameGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  let basketGroup = null;
  if (hasYarnBasket) {
    basketGroup = makeGroup('loom_yarn_basket_group');
    basketGroup.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketGroup);

    const basketProfile = [
      [0, 0], [L.rBasket * 0.78, 0], [L.rBasket * 0.98, L.basketH * 0.55],
      [L.rBasket * 1.04, L.basketH], [L.rBasket * 0.86, L.basketH],
      [L.rBasket * 0.82, L.basketH * 0.35], [0, L.basketH * 0.32]
    ];
    const basketGeo = makeLatheProfile(basketProfile, 16);
    const basketMesh = markNamedPart(makeMesh('loom_yarn_basket', basketGeo, matWicker));
    basketGroup.add(basketMesh);
    basketGeo.dispose();

    const rYarn = 0.068 * S;
    const yarnSpecs = [
      { id: 'yarn_ball_1', pos: [-0.048 * S, L.basketH * 0.74, 0.038 * S], mat: matCloth, seed: 11 },
      { id: 'yarn_ball_2', pos: [0.052 * S, L.basketH * 0.78, -0.026 * S], mat: matYarnAlt, seed: 23 },
      { id: 'yarn_ball_3', pos: [-0.008 * S, L.basketH * 0.96, -0.032 * S], mat: matYarnCream, seed: 37 }
    ];
    for (const ys of yarnSpecs) {
      const yGeo = makeSmoothBlob(rYarn, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 3.4, seed: ys.seed });
      const yMesh = makeMesh(ys.id, yGeo, ys.mat);
      yMesh.position.set(ys.pos[0], ys.pos[1], ys.pos[2]);
      yMesh.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
      basketGroup.add(yMesh);
      yGeo.dispose();
    }

    const rSpool = 0.026 * S;
    const spoolGeo = makeLatheProfile([
      [0, -0.075 * S], [rSpool * 1.25, -0.075 * S], [rSpool * 1.25, -0.062 * S],
      [rSpool * 0.82, -0.055 * S], [rSpool * 0.88, 0], [rSpool * 0.82, 0.055 * S],
      [rSpool * 1.25, 0.062 * S], [rSpool * 1.25, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const spoolMesh = makeMesh('loom_spare_spool', spoolGeo, matDarkWood);
    spoolMesh.position.set(0.062 * S, L.basketH + 0.028 * S, 0.055 * S);
    spoolMesh.rotation.set(0.32, 0.25, -0.28);
    basketGroup.add(spoolMesh);
    spoolGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.waistY + 0.065 * S, L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.basketX, 0.02 * S, L.basketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.castleTopY + 0.185 * S, L.castleZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(frameGroup, {
    name: 'col_loom_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (basketGroup) {
    addAutoCollider(basketGroup, {
      name: 'col_yarn_basket',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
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