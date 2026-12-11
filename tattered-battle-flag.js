// Asset: tattered_battle_flag | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Primary: Stone cairn plinth, organic bowed war-pole, skinned billowing tattered banner & trailing ribbons.
// Secondary/Tertiary: Forged spearhead finial, iron gaff & hoist rings, heraldic crest, optional shield/arrows/war-lantern.

export const meta = {
  id: 'tattered_battle_flag',
  name: 'Tattered Battle Flag',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'animated_cloth', 'customizable_colorway'],
  sceneTags: ['battle', 'flag', 'banner', 'tattered', 'medieval', 'dungeon', 'war', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Spearhead finial tip for mounting a raven, trophy, or magical beacon VFX',
    slot_1: 'Front stone cairn ledge for placing a helmet, skull, or battlefield pickup',
    vfx_emitter: 'War-lantern or finial ember origin for sparks, smoke, or flame particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_legion',
      options: ['crimson_legion', 'cobalt_vanguard', 'ashen_raider']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    hasBattleDebris: {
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
      label: 'Crimson Legion Standard',
      values: { colorway: 'crimson_legion', accentColor: '', poleHeight: 2.8, hasBattleDebris: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ashen Pennant',
      values: { colorway: 'ashen_raider', accentColor: '', poleHeight: 2.2, hasBattleDebris: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vanguard War Banner',
      values: { colorway: 'cobalt_vanguard', accentColor: '', poleHeight: 3.6, hasBattleDebris: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Ember Banner',
      values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', poleHeight: 2.9, hasBattleDebris: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Clean Field Standard',
      values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', poleHeight: 3.2, hasBattleDebris: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'broken_siege_barricade',
    'iron_battlefield_brazier',
    'weathered_weapon_rack',
    'stone_war_memorial_cairn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeBonePivot, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeDiamondBlade, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_legion', 'cobalt_vanguard', 'ashen_raider'], 'crimson_legion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.2, 3.6, 2.8);
  const hasBattleDebris = options.hasBattleDebris !== undefined ? Boolean(options.hasBattleDebris) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasBattleDebris, nightMode, scale: scaleVal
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
    crimson_legion:  { cloth: '#B82E3D', clothTrim: '#D4A24C', wood: '#7A5230', leather: '#52341E', stone: '#6D7480', iron: '#3A414A', brass: '#D4A24C', ember: '#FF9E2C' },
    cobalt_vanguard: { cloth: '#2B5EA8', clothTrim: '#D8DEE9', wood: '#6E4A2C', leather: '#473120', stone: '#737A86', iron: '#3F4854', brass: '#C9B07A', ember: '#00E5FF' },
    ashen_raider:    { cloth: '#4B525C', clothTrim: '#C96A3B', wood: '#5C4028', leather: '#3B281B', stone: '#5A606B', iron: '#2E333B', brass: '#B88642', ember: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_legion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const rPole = 0.036 * S;
  const plinthH = 0.16 * S;
  const plinthR = 0.44 * S;
  const finialH = 0.34 * S;
  const flagH = Math.min(1.08 * S, poleH * 0.38);
  const flagW = flagH * 1.48;
  const flagTopY = poleH - 0.14 * S;
  const flagMidY = flagTopY - flagH * 0.5;
  const gaffLen = flagW * 0.52;
  const bracketLen = 0.34 * S;
  const bracketY = flagTopY - 0.12 * S;
  const rLantern = 0.088 * S;
  const lanternH = 0.24 * S;

  const L = strictLayout({
    S, poleH, rPole, plinthH, plinthR, finialH,
    flagH, flagW, flagTopY, flagMidY, gaffLen,
    bracketLen, bracketY, rLantern, lanternH
  });

  const matStone = makeMat('mat_flag_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0,
    side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matClothTrim = makeMat('mat_flag_cloth_trim', 'secondary_trim', {
    color: pal.clothTrim, roughness: 0.78, metalness: 0.04,
    side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_flag_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_flag_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_flag_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_flag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_flag_lantern_glass', 'glass_clear', {
    color: '#FFE6B8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matEmber = makeMat('mat_flag_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matHeraldryDecal = makeCanvasDecal('mat_flag_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.clothTrim,
      accentColor: pal.iron,
      transparentBg: false
    });
    ctx2d.strokeStyle = 'rgba(28, 20, 16, 0.55)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.24);
    ctx2d.lineTo(w * 0.82, h * 0.72);
    ctx2d.moveTo(w * 0.28, h * 0.78);
    ctx2d.lineTo(w * 0.66, h * 0.34);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_legion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.cloth);
    if (matByName.mat_flag_cloth_trim) matByName.mat_flag_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_flag_wood) matByName.mat_flag_wood.color.set(p.wood);
    if (matByName.mat_flag_leather) matByName.mat_flag_leather.color.set(p.leather);
    if (matByName.mat_flag_stone) matByName.mat_flag_stone.color.set(p.stone);
    if (matByName.mat_flag_iron) matByName.mat_flag_iron.color.set(p.iron);
    if (matByName.mat_flag_brass) matByName.mat_flag_brass.color.set(p.brass);
    if (matByName.mat_flag_ember) {
      matByName.mat_flag_ember.color.set(eHex);
      setDayEmissive(matByName.mat_flag_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_flag_ember, eHex, 1.65);
    }
  });

  // --- 1. Grounded Battlefield Stone Cairn Base ---
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rJit = L.plinthR * (0.94 + 0.10 * ((i % 2 === 0) ? 1 : -0.5));
    plinthPts.push([Math.cos(a) * rJit, Math.sin(a) * rJit]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(plinthPts, L.plinthH, 0.022 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 1 })
  ));
  const plinthMesh = markNamedPart(makeMesh('cairn_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boulderSpecs = [
    [0.24, 0.14, 0.14, 0.15, 11],
    [-0.25, 0.12, 0.12, 0.13, 19],
    [0.06, -0.24, 0.15, 0.16, 23],
    [-0.18, -0.20, 0.13, 0.14, 31],
    [0.26, -0.10, 0.12, 0.11, 37],
    [-0.08, 0.26, 0.12, 0.12, 43]
  ];
  for (let i = 0; i < boulderSpecs.length; i++) {
    const [bx, bz, rStone, bH, seedVal] = boulderSpecs[i];
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeSmoothBlob(rStone * S, { wSeg: 9, hSeg: 7, amp: 0.18, freq: 2.6, scaleX: 1.15, scaleY: (bH / rStone) * 0.92, scaleZ: 1.05, seed: seedVal })
    ));
    const boulder = makeMesh(`cairn_boulder_${i + 1}`, bGeo, matStone);
    boulder.position.set(bx * S, L.plinthH + bH * S * 0.34, bz * S);
    boulder.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(boulder);
    bGeo.dispose();
  }

  // Forged iron pole socket & anchor straps
  const socketCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPole * 2.4, 0],
    [L.rPole * 2.3, 0.045 * S],
    [L.rPole * 1.65, 0.08 * S],
    [L.rPole * 1.55, 0.24 * S],
    [L.rPole * 1.75, 0.26 * S],
    [L.rPole * 1.45, 0.29 * S],
    [0, 0.29 * S]
  ], 12));
  const socketCollar = markNamedPart(makeMesh('pole_base_collar', socketCollarGeo, matIron));
  socketCollar.position.set(0, L.plinthH - 0.02 * S, 0);
  animGroup.add(socketCollar);
  socketCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `base_anchor_strap_${i + 1}`,
      [ca * L.rPole * 1.35, L.plinthH + 0.19 * S, sa * L.rPole * 1.35],
      [ca * L.plinthR * 0.72, L.plinthH - 0.01 * S, sa * L.plinthR * 0.72],
      [0.015 * S, 0.018 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );
    const bolt = makeMesh(`base_anchor_rivet_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(ca * L.plinthR * 0.68, L.plinthH + 0.012 * S, sa * L.plinthR * 0.68);
    animGroup.add(bolt);
  }

  // --- 2. Organic War-Pole, Wraps, Bands & Spearhead Finial ---
  const polePts = [
    [0, L.plinthH * 0.5, 0],
    [-0.006 * S, L.poleH * 0.28, 0.008 * S],
    [0.008 * S, L.poleH * 0.58, -0.006 * S],
    [-0.004 * S, L.poleH * 0.84, 0.005 * S],
    [0, L.poleH, 0]
  ];
  const poleRadii = [L.rPole * 1.18, L.rPole * 1.08, L.rPole * 1.0, L.rPole * 0.92, L.rPole * 0.84];
  const poleGeo = makeTaperedTube(polePts, poleRadii, 16, 10, { capEnds: true });
  const poleMesh = markNamedPart(makeMesh('banner_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(L.rPole * 1.04, L.poleH * 0.24, L.poleH * 0.44, {
    turns: 5.5, samples: 44, thickness: 0.010 * S, width: 0.036 * S, embed: 0.003 * S, profile: 'strap'
  });
  const wrapMesh = markNamedPart(makeMesh('pole_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rPole * 1.32, -0.024 * S],
    [L.rPole * 1.40, 0],
    [L.rPole * 1.32, 0.024 * S],
    [0, 0.024 * S]
  ], 10));
  for (const [bIdx, bY] of [[1, L.poleH * 0.23], [2, L.poleH * 0.45], [3, L.flagTopY - L.flagH - 0.05 * S]]) {
    const band = makeMesh(`pole_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, bY, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Spearhead Finial
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPole * 1.38, 0],
    [L.rPole * 1.52, 0.032 * S],
    [L.rPole * 1.15, 0.068 * S],
    [L.rPole * 1.25, 0.095 * S],
    [0, 0.095 * S]
  ], 10));
  const finialCollar = markNamedPart(makeMesh('finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.poleH - 0.02 * S, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialH * 0.82, 0.058 * S, 0.092 * S, 0.026 * S, 0.34));
  const spearMesh = markNamedPart(makeMesh('finial_spearhead', spearGeo, matIron));
  spearMesh.position.set(0, L.poleH + 0.062 * S, 0);
  spearMesh.rotation.y = Math.PI * 0.5;
  animGroup.add(spearMesh);
  spearGeo.dispose();

  for (const sx of [-1, 1]) {
    const guardGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, L.poleH + 0.055 * S, 0],
      [sx * 0.075 * S, L.poleH + 0.042 * S, 0],
      [sx * 0.125 * S, L.poleH + 0.115 * S, 0]
    ], [0.016 * S, 0.013 * S, 0.006 * S], 8, 6, { capEnds: true }));
    const guard = makeMesh(`finial_guard_${sx > 0 ? 'l' : 'r'}`, guardGeo, matBrass);
    animGroup.add(guard);
    guardGeo.dispose();
  }

  const finialGem = makeMesh('finial_ember_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matEmber, false);
  finialGem.position.set(0, L.poleH + 0.12 * S, 0);
  animGroup.add(finialGem);

  // Top Iron Gaff Bar & Gusset Strut
  const gaffGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [-L.rPole * 0.6, L.flagTopY + 0.022 * S, 0],
    [L.gaffLen * 0.5, L.flagTopY + 0.032 * S, 0.010 * S],
    [L.gaffLen, L.flagTopY + 0.014 * S, 0.018 * S]
  ], [0.022 * S, 0.018 * S, 0.013 * S], 10, 8, { capEnds: true }));
  const gaffMesh = markNamedPart(makeMesh('flag_gaff_spar', gaffGeo, matIron));
  animGroup.add(gaffMesh);
  gaffGeo.dispose();

  makeStrutBetween(
    'gaff_gusset_strut',
    [0, L.flagTopY - 0.22 * S, 0],
    [L.gaffLen * 0.42, L.flagTopY + 0.026 * S, 0.008 * S],
    [0.013 * S, 0.012 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  const gaffKnob = makeMesh('gaff_tip_knob', new THREE.SphereGeometry(0.025 * S, 10, 8), matBrass);
  gaffKnob.position.set(L.gaffLen + 0.006 * S, L.flagTopY + 0.014 * S, 0.018 * S);
  animGroup.add(gaffKnob);

  // Forged Hoist Rings
  const ringGeo = new THREE.TorusGeometry(L.rPole * 1.48, 0.011 * S, 8, 14);
  for (let i = 0; i < 4; i++) {
    const ry = L.flagTopY - 0.06 * S - i * ((L.flagH - 0.14 * S) / 3);
    const ring = makeMesh(`flag_hoist_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(L.rPole * 0.42, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // --- 3. Skinned Billowing Tattered Battle Flag ---
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [L.rPole * 0.72, L.flagMidY, 0], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-35, 35], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 9, swayHz: 0.85 }
  }));

  const flagSheetGeo = makeSubdividedSheet(L.flagW * 0.84, L.flagH, 0.014 * S, {
    segX: 12,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.86,
    curveZ: 0.08 * S,
    slopeZ: 0.04 * S,
    pleatAmp: 0.032 * S,
    pleatCount: 2.0,
    centered: true
  });
  flagSheetGeo.translate(L.flagW * 0.42, 0, 0);

  const flagRig = bindAutoSkinByAxis('flag_cloth', flagSheetGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    invert: false,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  flagSheetGeo.dispose();

  for (let bi = 1; bi < flagRig.bones.length; bi++) {
    registerJoint(flagRig.bones[bi], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-26, 26], z: [-10, 10] }
    });
  }

  // Hoist & Top Gold Trim Borders on root/mid bones
  const hoistTrimGeo = makeTaperedTube([
    [0.018 * S, L.flagH * 0.48, 0.002 * S],
    [0.018 * S, 0, 0.008 * S],
    [0.018 * S, -L.flagH * 0.48, 0.002 * S]
  ], [0.020 * S, 0.022 * S, 0.020 * S], 8, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
  const hoistTrim = makeMesh('flag_hoist_trim', hoistTrimGeo, matClothTrim);
  flagRig.bones[0].add(hoistTrim);
  hoistTrimGeo.dispose();

  const topTrimGeo = makeTaperedTube([
    [0.01 * S, L.flagH * 0.485, 0.004 * S],
    [L.flagW * 0.36, L.flagH * 0.485, 0.026 * S],
    [L.flagW * 0.72, L.flagH * 0.475, -0.012 * S]
  ], [0.022 * S, 0.020 * S, 0.012 * S], 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
  const topTrim = makeMesh('flag_top_trim', topTrimGeo, matClothTrim);
  flagRig.bones[0].add(topTrim);
  topTrimGeo.dispose();

  // Stitched Double-Sided Heraldic Escutcheon on Mid Flag Bone
  const crestH = L.flagH * 0.44;
  const crestW = crestH * 0.78;
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-crestW * 0.5, crestH * 0.46],
    [crestW * 0.5, crestH * 0.46],
    [crestW * 0.46, -crestH * 0.08],
    [0, -crestH * 0.54],
    [-crestW * 0.46, -crestH * 0.08]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  const crestMesh = markNamedPart(makeMesh('flag_heraldry_patch', crestGeo, matClothTrim));
  crestMesh.position.set(0.06 * S, 0.04 * S, 0.024 * S);
  flagRig.bones[1].add(crestMesh);
  crestGeo.dispose();

  mountSurfaceDecal('flag_heraldry_front', crestMesh, matHeraldryDecal, [crestW * 0.80, crestH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: flagRig.bones[1]
  });
  mountSurfaceDecal('flag_heraldry_back', crestMesh, matHeraldryDecal, [crestW * 0.80, crestH * 0.80], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: flagRig.bones[1]
  });

  // Tattered Shredded Trailing Strips (attached to outer flag bones for fluid flutter)
  const tipBone = flagRig.bones[flagRig.bones.length - 1];
  const preTipBone = flagRig.bones[flagRig.bones.length - 2];

  const trailingTatSpecs = [
    { name: 'flag_tatter_top', y0: L.flagH * 0.36, len: L.flagW * 0.42, droop: -0.05, waveZ: 0.07, r0: 0.072, mat: matCloth },
    { name: 'flag_tatter_upper', y0: L.flagH * 0.14, len: L.flagW * 0.54, droop: -0.09, waveZ: -0.08, r0: 0.086, mat: matCloth },
    { name: 'flag_tatter_lower', y0: -L.flagH * 0.14, len: L.flagW * 0.36, droop: -0.11, waveZ: 0.06, r0: 0.068, mat: matCloth },
    { name: 'flag_tatter_hem', y0: -L.flagH * 0.34, len: L.flagW * 0.46, droop: -0.14, waveZ: -0.06, r0: 0.056, mat: matClothTrim }
  ];
  for (const tSpec of trailingTatSpecs) {
    const tGeo = makeTaperedTube([
      [-0.04 * S, tSpec.y0, 0],
      [tSpec.len * 0.38, tSpec.y0 + tSpec.droop * 0.35 * S, tSpec.waveZ * S],
      [tSpec.len * 0.74, tSpec.y0 + tSpec.droop * 0.72 * S, -tSpec.waveZ * 0.65 * S],
      [tSpec.len, tSpec.y0 + tSpec.droop * S, tSpec.waveZ * 0.45 * S]
    ], [tSpec.r0 * S, tSpec.r0 * 0.76 * S, tSpec.r0 * 0.42 * S, 0.008 * S], 10, 6, {
      profile: 'ribbon', aspect: 0.16, normalHint: [0, 0, 1], capEnds: true
    });
    const tMesh = makeMesh(tSpec.name, tGeo, tSpec.mat);
    tMesh.receiveShadow = false;
    tipBone.add(tMesh);
    tGeo.dispose();
  }

  // Torn Bottom Hanging Ribbons
  const bottomTatSpecs = [
    { name: 'flag_bottom_shred_1', x0: -0.06 * S, len: 0.24 * S, sweepX: 0.12 * S, waveZ: 0.045 * S },
    { name: 'flag_bottom_shred_2', x0: 0.14 * S, len: 0.30 * S, sweepX: 0.18 * S, waveZ: -0.055 * S }
  ];
  for (const bSpec of bottomTatSpecs) {
    const bGeo = makeTaperedTube([
      [bSpec.x0, -L.flagH * 0.46, 0.005 * S],
      [bSpec.x0 + bSpec.sweepX * 0.5, -L.flagH * 0.46 - bSpec.len * 0.52, bSpec.waveZ],
      [bSpec.x0 + bSpec.sweepX, -L.flagH * 0.46 - bSpec.len, -bSpec.waveZ * 0.6]
    ], [0.052 * S, 0.032 * S, 0.007 * S], 8, 6, {
      profile: 'ribbon', aspect: 0.18, normalHint: [0, 0, 1], capEnds: true
    });
    const bMesh = makeMesh(bSpec.name, bGeo, matCloth);
    bMesh.receiveShadow = false;
    preTipBone.add(bMesh);
    bGeo.dispose();
  }

  // Counterweight Bracket Arm on -X side of Pole
  const bracketGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [L.rPole * 0.4, L.bracketY, 0],
    [-L.bracketLen * 0.55, L.bracketY + 0.035 * S, 0],
    [-L.bracketLen, L.bracketY + 0.008 * S, 0]
  ], [0.020 * S, 0.016 * S, 0.012 * S], 10, 6, { capEnds: true }));
  const bracketMesh = markNamedPart(makeMesh('pole_side_bracket', bracketGeo, matIron));
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  makeStrutBetween(
    'bracket_brace_strut',
    [0, L.bracketY - 0.16 * S, 0],
    [-L.bracketLen * 0.65, L.bracketY + 0.026 * S, 0],
    [0.012 * S, 0.010 * S],
    matIron,
    { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
  );

  // --- 4. Optional Battle Debris (War-Lantern, Leaned Heater Shield & Embedded Arrows) ---
  if (hasBattleDebris) {
    // Hanging Iron War-Lantern on Zeroed Pivot
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [-L.bracketLen, L.bracketY, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-25, 25], z: [-25, 25] },
      idleMotion: { swayAmpDeg: 5, swayHz: 0.72 }
    }));

    const chainRing = makeMesh('lantern_chain_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matIron);
    chainRing.position.set(0, -0.022 * S, 0);
    lanternPivot.add(chainRing);

    makeStrutBetween('lantern_hang_rod', [0, -0.02 * S, 0], [0, -0.10 * S, 0], [0.008 * S, 0.008 * S], matIron, {
      embed: 0.01 * S, radialSeg: 6, parent: lanternPivot
    });

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.08 * S],
      [L.rLantern * 0.45, 0.055 * S],
      [L.rLantern * 1.18, 0.012 * S],
      [L.rLantern * 1.15, -0.012 * S],
      [0, -0.012 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('war_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(0, -0.11 * S, 0);
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.018 * S],
      [L.rLantern * 1.05, 0.018 * S],
      [L.rLantern * 0.92, -0.028 * S],
      [L.rLantern * 0.35, -0.055 * S],
      [0, -0.068 * S]
    ], 8));
    const lanternBase = makeMesh('war_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(0, -0.11 * S - L.lanternH, 0);
    lanternPivot.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.76, 0],
      [L.rLantern * 0.84, L.lanternH * 0.92],
      [0, L.lanternH * 0.92]
    ], 8);
    const lanternGlass = makeMesh('war_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.11 * S - L.lanternH + 0.01 * S, 0);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const emberCore = markNamedPart(makeMesh(
      'war_lantern_ember_core',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0))),
      matEmber,
      false
    ));
    emberCore.position.set(0, -0.11 * S - L.lanternH * 0.52, 0);
    lanternPivot.add(emberCore);

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci / 4) * Math.PI * 2 + Math.PI / 4;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [Math.cos(ca) * L.rLantern * 0.96, -0.115 * S, Math.sin(ca) * L.rLantern * 0.96],
        [Math.cos(ca) * L.rLantern * 0.88, -0.105 * S - L.lanternH, Math.sin(ca) * L.rLantern * 0.88],
        [0.008 * S, 0.008 * S],
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
      );
    }

    // Leaned Battle-Scarred Heater Shield Resting Flush on Ground Against Cairn
    const shW = 0.42 * S;
    const shH = 0.56 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-shW * 0.5, shH * 0.48],
      [shW * 0.5, shH * 0.48],
      [shW * 0.48, -shH * 0.08],
      [0.02 * S, -shH * 0.52],
      [-shW * 0.48, -shH * 0.08]
    ], 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 1 }));
    const shieldGroup = markNamedPart(new THREE.Group());
    shieldGroup.name = 'leaned_battle_shield';
    const shTilt = -0.34;
    const shCenterY = (shH * 0.52) * Math.cos(Math.abs(shTilt)) + 0.018 * S;
    shieldGroup.position.set(-0.26 * S, shCenterY, 0.34 * S);
    shieldGroup.rotation.set(shTilt, -0.46, 0.10);
    animGroup.add(shieldGroup);

    const shieldMesh = makeMesh('battle_shield_body', shieldGeo, matWood);
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.056 * S, 0.022 * S],
      [0.024 * S, 0.044 * S],
      [0, 0.052 * S]
    ], 10));
    const shieldBoss = makeMesh('battle_shield_boss', bossGeo, matIron);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.04 * S, 0.018 * S);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    mountSurfaceDecal('battle_shield_heraldry', shieldMesh, matHeraldryDecal, [shW * 0.72, shH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });

    // Two Embedded Battlefield Arrows
    const arrowConfigs = [
      { name: 'embedded_arrow_pole', pos: [0.015 * S, L.poleH * 0.52, 0.02 * S], rot: [0.35, 0.42, -1.08] },
      { name: 'embedded_arrow_cairn', pos: [0.22 * S, L.plinthH + 0.08 * S, 0.16 * S], rot: [-0.42, -0.35, 0.52] }
    ];
    const fletchGeo = makeBeveledExtrude([
      [0, 0], [0.08 * S, 0.026 * S], [0.11 * S, 0.020 * S], [0.095 * S, 0]
    ], 0.005 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
    for (const aCfg of arrowConfigs) {
      const aGrp = new THREE.Group();
      aGrp.name = aCfg.name;
      aGrp.position.set(aCfg.pos[0], aCfg.pos[1], aCfg.pos[2]);
      aGrp.rotation.set(aCfg.rot[0], aCfg.rot[1], aCfg.rot[2]);
      animGroup.add(aGrp);

      const shaftGeo = makeTaperedTube([[0, -0.06 * S, 0], [0, 0.42 * S, 0]], [0.008 * S, 0.007 * S], 6, 6, { capEnds: true });
      aGrp.add(makeMesh(`${aCfg.name}_shaft`, shaftGeo, matWood));
      shaftGeo.dispose();

      for (let fi = 0; fi < 2; fi++) {
        const fl = makeMesh(`${aCfg.name}_fletch_${fi + 1}`, fletchGeo, matClothTrim);
        fl.position.set(0, 0.30 * S, 0);
        fl.rotation.set(0, fi * Math.PI * 0.5, Math.PI * 0.5);
        aGrp.add(fl);
      }
    }
    fletchGeo.dispose();
  } else {
    const endRing = makeMesh('bracket_end_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12), matBrass);
    endRing.position.set(-L.bracketLen, L.bracketY - 0.026 * S, 0);
    animGroup.add(endRing);
  }
  rivetGeo.dispose();

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.poleH + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.18 * S, L.plinthH, 0.24 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'helmet']
  });
  addSocket(
    'vfx_emitter',
    animGroup,
    hasBattleDebris ? [-L.bracketLen, L.bracketY - 0.11 * S - L.lanternH * 0.52, 0] : [0, L.poleH + 0.12 * S, 0],
    [0, 0, 0],
    { accepts: ['vfx_status', 'vfx_trail'] }
  );

  addAutoCollider(plinthMesh, {
    name: 'col_flag_cairn',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.poleH * 0.5, 0],
    radius: L.rPole * 2.2,
    height: L.poleH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_banner',
    type: 'box',
    parentNode: animGroup,
    center: [L.flagW * 0.52, L.flagMidY, 0],
    halfExtents: [L.flagW * 0.56, L.flagH * 0.52, 0.12 * S],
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