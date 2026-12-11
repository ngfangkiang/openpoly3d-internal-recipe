// Asset: siege_straw_dummy | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval siege straw training dummy on a braced timber cross-base with iron recoil hinge,
// bundled burlap torso, painted bullseye target, hanging practice lantern, optional kettle helm/buckler, and stuck arrows.

export const meta = {
  id: 'siege_straw_dummy',
  name: 'Siege Straw Dummy',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'hit_reactive_target', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'training', 'dummy', 'straw', 'target', 'combat', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the dummy head or helmet for mounting hats, buckets, or practice crests',
    hand_r: 'Right crossbar pivot end for mounting a practice buckler, wooden sword, or prop',
    vfx_impact: 'Front chest bullseye center for melee slash, arrow hit, and spark VFX',
    slot_1: 'Front-left base plinth deck for placing an arrow quiver, bucket, or training weight'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'royal_tourney', 'charred_bastion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasArmorGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    embeddedArrows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 4,
      step: 1
    },
    hitTilt: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Siege Camp Dummy',
      values: { colorway: 'siege_oak', accentColor: '', dummyHeight: 1.68, hasArmorGear: true, embeddedArrows: 2, hitTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Recruit Post',
      values: { colorway: 'charred_bastion', accentColor: '', dummyHeight: 1.35, hasArmorGear: false, embeddedArrows: 0, hitTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tourney Champion Dummy',
      values: { colorway: 'royal_tourney', accentColor: '', dummyHeight: 1.95, hasArmorGear: true, embeddedArrows: 4, hitTilt: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Recoil',
      values: { colorway: 'charred_bastion', accentColor: '#FF9E2C', dummyHeight: 1.72, hasArmorGear: true, embeddedArrows: 3, hitTilt: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unarmored Archery Target',
      values: { colorway: 'royal_tourney', accentColor: '#00E5FF', dummyHeight: 1.55, hasArmorGear: false, embeddedArrows: 1, hitTilt: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'siege_arrow_quiver',
    'wooden_practice_weapon_rack',
    'fortified_timber_barricade',
    'iron_fire_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'royal_tourney', 'charred_bastion'], 'siege_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.35, 1.95, 1.68);
  const hasArmorGear = options.hasArmorGear !== undefined ? Boolean(options.hasArmorGear) : true;
  const embeddedArrows = clampInt(options.embeddedArrows, 0, 4, 2);
  const hitTilt = clamp(options.hitTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasArmorGear, embeddedArrows, hitTilt, nightMode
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
    siege_oak: {
      wood: '#8E5E36',
      woodDark: '#5E3B20',
      burlap: '#C9A875',
      straw: '#DFB658',
      leather: '#5A3720',
      cloth: '#B83A3E',
      iron: '#3C434D',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    royal_tourney: {
      wood: '#9A693E',
      woodDark: '#6A4424',
      burlap: '#D8C299',
      straw: '#E7C46A',
      leather: '#4E311E',
      cloth: '#2E67C2',
      iron: '#7E8A99',
      brass: '#E2B44F',
      glow: '#FFAE38'
    },
    charred_bastion: {
      wood: '#5C4433',
      woodDark: '#3A2A20',
      burlap: '#9F8662',
      straw: '#C49A48',
      leather: '#3E291D',
      cloth: '#9E3238',
      iron: '#2F353E',
      brass: '#B8893D',
      glow: '#FF8A24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = dummyHeight / 1.68;
  const baseBeamLen = 0.96 * S;
  const baseBeamW = 0.145 * S;
  const baseBeamH = 0.088 * S;
  const plinthH = 0.112 * S;
  const rPlinth = 0.21 * S;
  const hingeY = plinthH + 0.082 * S;
  const postH = dummyHeight - hingeY - 0.14 * S;
  const rPost = 0.056 * S;
  const torsoBotY = 0.44 * S;
  const torsoH = 0.56 * S;
  const torsoMidY = torsoBotY + torsoH * 0.50;
  const rTorso = 0.215 * S;
  const shoulderY = torsoBotY + torsoH - 0.075 * S;
  const armHalfW = 0.50 * S;
  const headBaseY = torsoBotY + torsoH + 0.03 * S;
  const headH = 0.30 * S;
  const rHead = 0.148 * S;
  const rTarget = 0.132 * S;
  const rBuckler = 0.205 * S;

  const L = strictLayout({
    S, baseBeamLen, baseBeamW, baseBeamH, plinthH, rPlinth, hingeY,
    postH, rPost, torsoBotY, torsoH, torsoMidY, rTorso, shoulderY,
    armHalfW, headBaseY, headH, rHead, rTarget, rBuckler,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBurlap = makeMat('mat_dummy_burlap', 'primary_surface', {
    color: pal.burlap, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.75, weathering: 'subtle'
  });
  const matStraw = makeMat('mat_dummy_straw', 'secondary_trim', {
    color: pal.straw, roughness: 0.89, metalness: 0.0,
    microTexture: true, microKind: 'bark', normalScale: 0.65
  });
  const matLeather = makeMat('mat_dummy_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.60
  });
  const matCloth = makeMat('mat_dummy_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.50
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_dummy_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_cloth) matByName.mat_dummy_cloth.color.set(p.cloth);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.55);
    }
  });

  // 1. Weighted Timber Cross-Base & Iron Recoil Cradle
  const beamXGeo = makeRoundedBox(L.baseBeamLen, L.baseBeamH, L.baseBeamW, 0.016 * S, 2, L.smoothness, 0.96);
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matWood));
  beamX.position.set(0, L.baseBeamH * 0.5, 0);
  animGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = makeRoundedBox(L.baseBeamW - 0.010 * S, L.baseBeamH + 0.008 * S, L.baseBeamLen, 0.016 * S, 2, L.smoothness, 0.96);
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWood));
  beamZ.position.set(0, (L.baseBeamH + 0.008 * S) * 0.5, 0);
  animGroup.add(beamZ);
  beamZGeo.dispose();

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plinth = markNamedPart(makeMesh('base_center_plinth', plinthGeo, matWoodDark));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const capBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseBeamH + 0.014 * S, L.baseBeamW + 0.014 * S, 0.010 * S, 1, 2.8));
  const stakeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.01 * S], [0.030 * S, 0.14 * S], [0.036 * S, 0.165 * S], [0.026 * S, 0.185 * S], [0, 0.185 * S]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  const beamEnds = [
    ['l', 1, 0, 0],
    ['r', -1, 0, 0],
    ['f', 0, 1, Math.PI * 0.5],
    ['b', 0, -1, Math.PI * 0.5]
  ];
  for (const [tag, dx, dz, ry] of beamEnds) {
    const dist = L.baseBeamLen * 0.5 - 0.055 * S;
    const cap = makeMesh(`base_iron_cap_${tag}`, capBracketGeo, matIron);
    cap.position.set(dx * dist, L.baseBeamH * 0.5 + 0.004 * S, dz * dist);
    cap.rotation.y = ry;
    animGroup.add(cap);

    const stake = makeMesh(`base_stake_${tag}`, stakeGeo, matWoodDark);
    stake.position.set(dx * (dist - 0.012 * S), 0.0, dz * (dist - 0.012 * S));
    stake.rotation.set(dz * 0.08, 0, -dx * 0.08);
    animGroup.add(stake);

    const riv = makeMesh(`base_cap_rivet_${tag}`, rivetGeo, matBrass);
    riv.position.set(dx * (dist + 0.038 * S), L.baseBeamH * 0.56, dz * (dist + 0.038 * S));
    animGroup.add(riv);

    makeStrutBetween(
      `base_gusset_${tag}`,
      [dx * (L.rPlinth * 0.72), L.plinthH + 0.012 * S, dz * (L.rPlinth * 0.72)],
      [dx * (L.baseBeamLen * 0.36), L.baseBeamH * 0.75, dz * (L.baseBeamLen * 0.36)],
      [0.024 * S, 0.028 * S],
      matWoodDark,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  capBracketGeo.dispose();
  stakeGeo.dispose();

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.042 * S, 0.20 * S, 0.010 * S, 2, 2.6));
  const cradleBase = markNamedPart(makeMesh('hinge_cradle_plate', cradleBaseGeo, matIron));
  cradleBase.position.set(0, L.plinthH + 0.018 * S, 0);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0], [0.068 * S, 0], [0.048 * S, 0.115 * S], [0, 0.135 * S], [-0.048 * S, 0.115 * S]],
    0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`hinge_cheek_${side}`, cheekGeo, matIron);
    cheek.position.set(sx * 0.078 * S, L.plinthH + 0.022 * S, 0);
    animGroup.add(cheek);

    const boltCap = makeMesh(`hinge_pin_cap_${side}`, rivetGeo, matBrass);
    boltCap.position.set(sx * 0.102 * S, L.hingeY, 0);
    boltCap.scale.set(1.35, 1.35, 1.35);
    animGroup.add(boltCap);
  }
  cheekGeo.dispose();

  makeStrutBetween(
    'hinge_axle_pin',
    [-0.098 * S, L.hingeY, 0],
    [0.098 * S, L.hingeY, 0],
    0.020 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );

  // 2. Primary Recoil Hinge Pivot (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'hit_recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-42, 18], z: [-18, 18] },
    defaultOpenRatio: hitTilt
  }));
  const postOffset = makeOffsetGroup(leverPivot, 'post_recoil_offset', {
    rot: [-hitTilt * 0.56, 0, hitTilt * 0.09]
  });

  // Central timber post & lower iron pivot cuff
  const postGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rPost * 1.18, -0.020 * S],
    [L.rPost * 1.14, 0.09 * S],
    [L.rPost * 1.02, L.torsoBotY * 0.5],
    [L.rPost * 0.96, L.shoulderY],
    [L.rPost * 0.88, L.postH],
    [0, L.postH + 0.012 * S]
  ], 12);
  const mainPost = markNamedPart(makeMesh('dummy_center_post', postGeo, matWood));
  postOffset.add(mainPost);
  postGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.36, 0.005 * S], [L.rPost * 1.38, 0.075 * S], [L.rPost * 1.24, 0.085 * S], [0, 0.085 * S]
  ], 12));
  const lowerCollar = makeMesh('post_iron_collar', lowerCollarGeo, matIron);
  lowerCollar.position.set(0, 0.05 * S, 0);
  postOffset.add(lowerCollar);
  lowerCollarGeo.dispose();

  // Horizontal wooden crossbar & diagonal brace struts
  const crossbarGeo = makeRoundedBox(L.armHalfW * 2.0, 0.086 * S, 0.086 * S, 0.014 * S, 2, L.smoothness);
  const crossbar = markNamedPart(makeMesh('dummy_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.shoulderY, 0);
  postOffset.add(crossbar);
  crossbarGeo.dispose();

  const armEndCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.096 * S, 0.096 * S, 0.010 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const endCap = makeMesh(`crossbar_cap_${side}`, armEndCapGeo, matIron);
    endCap.position.set(sx * (L.armHalfW - 0.018 * S), L.shoulderY, 0);
    postOffset.add(endCap);

    makeStrutBetween(
      `crossbar_brace_${side}`,
      [sx * 0.038 * S, L.shoulderY - 0.21 * S, 0],
      [sx * 0.27 * S, L.shoulderY - 0.015 * S, 0],
      0.018 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: postOffset }
    );
  }
  armEndCapGeo.dispose();

  // 3. Sculpted Burlap Straw Torso, Rope Cinches, Straw Tufts & Back Detail
  const torsoProfile = [
    [0, 0],
    [L.rTorso * 0.78, 0.018 * S],
    [L.rTorso * 0.96, L.torsoH * 0.14],
    [L.rTorso * 0.86, L.torsoH * 0.36],
    [L.rTorso * 1.06, L.torsoH * 0.66],
    [L.rTorso * 0.98, L.torsoH * 0.88],
    [L.rTorso * 0.62, L.torsoH * 0.98],
    [0, L.torsoH]
  ];
  const torsoGeo = makeLatheProfile(torsoProfile, 20, [1.06, 1.0, 0.86]);
  const torsoMesh = markNamedPart(makeMesh('dummy_straw_torso', torsoGeo, matBurlap));
  torsoMesh.position.set(0, L.torsoBotY, 0);
  postOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Waist & upper chest braided rope cinches
  for (const [idx, ryFrac, radScale] of [[1, 0.36, 0.90], [2, 0.86, 0.96]]) {
    const rLoop = L.rTorso * radScale;
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      pts.push([Math.cos(a) * rLoop * 1.06, L.torsoBotY + L.torsoH * ryFrac, Math.sin(a) * rLoop * 0.86]);
    }
    const ropeGeo = makeTaperedTube(pts, 0.022 * S, 24, 8, { closed: true, profile: 'round' });
    const rope = makeMesh(`torso_rope_cinch_${idx}`, ropeGeo, matStraw);
    postOffset.add(rope);
    ropeGeo.dispose();
  }

  // Back-3/4 rope knot + dangling tails + stitched burlap repair patch
  const knotGeo = makeLatheProfile([
    [0, -0.022 * S], [0.032 * S, -0.012 * S], [0.036 * S, 0.012 * S], [0, 0.022 * S]
  ], 10);
  const backKnot = makeMesh('back_rope_knot', knotGeo, matStraw);
  backKnot.position.set(0, L.torsoBotY + L.torsoH * 0.36, -L.rTorso * 0.80);
  backKnot.rotation.x = Math.PI * 0.5;
  postOffset.add(backKnot);
  knotGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const tailGeo = makeTaperedTube([
      [sx * 0.012 * S, L.torsoBotY + L.torsoH * 0.35, -L.rTorso * 0.80],
      [sx * 0.048 * S, L.torsoBotY + L.torsoH * 0.22, -L.rTorso * 0.86],
      [sx * 0.068 * S, L.torsoBotY + L.torsoH * 0.08, -L.rTorso * 0.82]
    ], [0.018 * S, 0.014 * S, 0.008 * S], 8, 6);
    postOffset.add(makeMesh(`back_rope_tail_${side}`, tailGeo, matStraw));
    tailGeo.dispose();
  }

  const backPatchGeo = makeCurvedPatch(0.14 * S, 0.12 * S, 0.014 * S, 0.35, 0.15, { segX: 6, segY: 6, oval: 0.25 });
  const backPatch = makeMesh('back_burlap_patch', backPatchGeo, matLeather);
  backPatch.position.set(0.04 * S, L.torsoBotY + L.torsoH * 0.64, -L.rTorso * 0.84);
  backPatch.rotation.set(0, Math.PI, 0.14);
  postOffset.add(backPatch);
  backPatchGeo.dispose();

  // Bursting straw tufts around lower skirt hem & sleeves
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + (rand() - 0.5) * 0.15;
    const rx = Math.cos(a) * L.rTorso * 0.84;
    const rz = Math.sin(a) * L.rTorso * 0.68;
    const len = (0.12 + rand() * 0.05) * S;
    const tuftGeo = makeTaperedTube([
      [rx * 0.85, L.torsoBotY + 0.04 * S, rz * 0.85],
      [rx * 1.08, L.torsoBotY - len * 0.55, rz * 1.08],
      [rx * 1.24, L.torsoBotY - len, rz * 1.24]
    ], [0.022 * S, 0.016 * S, 0.004 * S], 6, 6);
    postOffset.add(makeMesh(`hem_straw_tuft_${i + 1}`, tuftGeo, matStraw));
    tuftGeo.dispose();
  }

  // Burlap shoulder sleeves & sleeve straw bursts
  const sleeveGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0.01 * S], [0.080 * S, 0.13 * S], [0.068 * S, 0.20 * S], [0, 0.20 * S]
  ], 12);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const sleeve = makeMesh(`dummy_sleeve_${side}`, sleeveGeo, matBurlap);
    sleeve.position.set(sx * 0.16 * S, L.shoulderY, 0);
    sleeve.rotation.z = -sx * Math.PI * 0.5;
    postOffset.add(sleeve);

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + 0.4;
      const dy = Math.sin(ang) * 0.048 * S;
      const dz = Math.cos(ang) * 0.048 * S;
      const sTuftGeo = makeTaperedTube([
        [sx * 0.33 * S, L.shoulderY + dy * 0.7, dz * 0.7],
        [sx * 0.41 * S, L.shoulderY + dy * 1.25 - 0.015 * S, dz * 1.25]
      ], [0.016 * S, 0.005 * S], 5, 5);
      postOffset.add(makeMesh(`sleeve_straw_${side}_${k + 1}`, sTuftGeo, matStraw));
      sTuftGeo.dispose();
    }
  }
  sleeveGeo.dispose();

  // Front painted wooden bullseye target disc & circular decal
  const targetDiscGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rTarget, -0.012 * S], [L.rTarget * 1.03, 0.012 * S], [L.rTarget * 0.96, 0.020 * S], [0, 0.020 * S]
  ], 20);
  const targetDisc = markNamedPart(makeMesh('chest_target_disc', targetDiscGeo, matWood));
  targetDisc.position.set(0, L.torsoMidY + 0.04 * S, L.rTorso * 0.87);
  targetDisc.rotation.x = Math.PI * 0.5;
  postOffset.add(targetDisc);
  targetDiscGeo.dispose();

  const matTargetDecal = makeCanvasDecal('mat_dummy_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const rings = [
      [1.00, '#3C2818'],
      [0.90, '#F4E8D1'],
      [0.72, '#B83238'],
      [0.52, '#F4E8D1'],
      [0.32, '#B83238'],
      [0.14, '#E8B84B']
    ];
    for (const [frac, hex] of rings) {
      ctx2d.fillStyle = hex;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(42,26,16,0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.85, cy);
    ctx2d.lineTo(cx + rMax * 0.85, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.85);
    ctx2d.lineTo(cx, cy + rMax * 0.85);
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('chest_bullseye_decal', targetDisc, matTargetDecal, [L.rTarget * 1.82, L.rTarget * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: postOffset
  });

  const bullseyeStud = makeMesh(
    'chest_target_gem_stud',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))),
    matGlow,
    false
  );
  bullseyeStud.position.set(0, L.torsoMidY + 0.04 * S, L.rTorso * 0.87 + 0.024 * S);
  postOffset.add(bullseyeStud);

  // Diagonal leather chest harness strap
  makeStrutBetween(
    'chest_harness_strap_front',
    [-L.rTorso * 0.72, L.torsoBotY + L.torsoH * 0.84, L.rTorso * 0.56],
    [L.rTorso * 0.74, L.torsoBotY + L.torsoH * 0.34, L.rTorso * 0.58],
    0.018 * S,
    matLeather,
    { embed: 0.012 * S, radialSeg: 8, parent: postOffset }
  );
  makeStrutBetween(
    'chest_harness_strap_back',
    [-L.rTorso * 0.72, L.torsoBotY + L.torsoH * 0.84, -L.rTorso * 0.56],
    [L.rTorso * 0.74, L.torsoBotY + L.torsoH * 0.34, -L.rTorso * 0.58],
    0.018 * S,
    matLeather,
    { embed: 0.012 * S, radialSeg: 8, parent: postOffset }
  );

  // 4. Sculpted Burlap Sack Head & Stitched Face
  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.56, 0.015 * S],
    [L.rHead * 0.96, L.headH * 0.30],
    [L.rHead * 1.04, L.headH * 0.58],
    [L.rHead * 0.88, L.headH * 0.84],
    [L.rHead * 0.42, L.headH * 0.96],
    [0, L.headH]
  ], 18, [1.0, 1.0, 0.96]);
  const headMesh = markNamedPart(makeMesh('dummy_sack_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headBaseY, 0);
  postOffset.add(headMesh);
  headGeo.dispose();

  const neckRope = makeMesh('dummy_neck_rope', new THREE.TorusGeometry(L.rHead * 0.58, 0.020 * S, 8, 16), matStraw);
  neckRope.rotation.x = Math.PI * 0.5;
  neckRope.position.set(0, L.headBaseY + 0.022 * S, 0);
  postOffset.add(neckRope);

  // Stitched X-eyes & stitched grin on the burlap sack face
  const stitchGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    for (const [ci, rotZ] of [[1, 0.75], [2, -0.75]]) {
      const eyeBar = makeMesh(`face_eye_${side}_${ci}`, stitchGeo, matWoodDark);
      eyeBar.position.set(sx * 0.052 * S, L.headBaseY + L.headH * 0.54, L.rHead * 0.92);
      eyeBar.rotation.set(0, sx * 0.28, rotZ);
      postOffset.add(eyeBar);
    }
  }
  stitchGeo.dispose();

  const smilePts = [
    [-0.055 * S, L.headBaseY + L.headH * 0.30, L.rHead * 0.86],
    [0, L.headBaseY + L.headH * 0.26, L.rHead * 0.95],
    [0.055 * S, L.headBaseY + L.headH * 0.30, L.rHead * 0.86]
  ];
  const smileGeo = makeTaperedTube(smilePts, 0.009 * S, 8, 6);
  postOffset.add(makeMesh('face_stitched_smile', smileGeo, matWoodDark));
  smileGeo.dispose();

  // Crown straw tuft (visible when unarmored, or peeking under helmet)
  if (!hasArmorGear) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const topTuftGeo = makeTaperedTube([
        [0, L.headBaseY + L.headH * 0.92, 0],
        [Math.cos(a) * 0.055 * S, L.headBaseY + L.headH + 0.085 * S, Math.sin(a) * 0.055 * S]
      ], [0.018 * S, 0.005 * S], 5, 5);
      postOffset.add(makeMesh(`head_crown_straw_${i + 1}`, topTuftGeo, matStraw));
      topTuftGeo.dispose();
    }
  }

  // 5. Left Crossbar Hanging Practice Lantern (Night-Mode Emissive Focal Accent)
  const lanternHookX = L.armHalfW - 0.055 * S;
  const lanternTopY = L.shoulderY - 0.045 * S;
  makeStrutBetween(
    'lantern_hook_chain',
    [lanternHookX, L.shoulderY - 0.02 * S, 0],
    [lanternHookX, lanternTopY - 0.065 * S, 0],
    0.009 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 6, parent: postOffset }
  );

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0.010 * S], [0.044 * S, 0.052 * S], [0.016 * S, 0.072 * S], [0, 0.078 * S]
  ], 10));
  const lanternCap = markNamedPart(makeMesh('practice_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternHookX, lanternTopY - 0.135 * S, 0);
  postOffset.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0.005 * S], [0.054 * S, 0.095 * S], [0.044 * S, 0.112 * S], [0, 0.112 * S]
  ], 10);
  const lanternGlass = makeMesh('practice_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternHookX, lanternTopY - 0.242 * S, 0);
  postOffset.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
  const lanternCore = markNamedPart(makeMesh('practice_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternHookX, lanternTopY - 0.186 * S, 0);
  postOffset.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0.008 * S], [0.052 * S, 0.028 * S], [0, 0.030 * S]
  ], 10));
  const lanternBase = makeMesh('practice_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternHookX, lanternTopY - 0.268 * S, 0);
  postOffset.add(lanternBase);
  lanternBaseGeo.dispose();

  // 6. Right Crossbar Reactive Swing Pivot (For Buckler / Hand Socket)
  const shieldArmPivot = markNamedPart(mountPivotAtLocal('shield_arm_pivot', postOffset, [-L.armHalfW + 0.045 * S, L.shoulderY, 0.048 * S], {
    role: 'shield_swing_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] },
    defaultOpenRatio: hitTilt
  }));
  const armOffset = makeOffsetGroup(shieldArmPivot, 'shield_arm_offset', {
    rot: [0, hitTilt * 0.42, 0]
  });

  // Structure Knob 1: Optional Kettle Training Helm, Left Shoulder Pauldron & Right Practice Buckler
  if (hasArmorGear) {
    // Asymmetric tilted iron kettle helm
    const helmGroup = new THREE.Group();
    helmGroup.name = 'kettle_helm_assembly';
    helmGroup.position.set(0.008 * S, L.headBaseY + L.headH * 0.66, 0);
    helmGroup.rotation.set(-0.08, 0.04, -0.09);
    postOffset.add(helmGroup);

    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.015 * S],
      [L.rHead * 1.56, 0.0],
      [L.rHead * 1.58, 0.022 * S],
      [L.rHead * 1.16, 0.048 * S],
      [L.rHead * 1.10, 0.132 * S],
      [L.rHead * 0.78, 0.195 * S],
      [L.rHead * 0.24, 0.222 * S],
      [0, 0.228 * S]
    ], 20));
    const helmMesh = markNamedPart(makeMesh('dummy_kettle_helm', helmGeo, matIron));
    helmGroup.add(helmMesh);
    helmGeo.dispose();

    const helmBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rHead * 1.19, 0.002 * S], [L.rHead * 1.16, 0.026 * S], [0, 0.026 * S]
    ], 20));
    const helmBand = makeMesh('kettle_helm_band', helmBandGeo, matBrass);
    helmBand.position.set(0, 0.048 * S, 0);
    helmGroup.add(helmBand);
    helmBandGeo.dispose();

    const helmFinial = makeMesh('kettle_helm_finial', rivetGeo, matBrass);
    helmFinial.position.set(0, 0.232 * S, 0);
    helmFinial.scale.set(1.5, 1.6, 1.5);
    helmGroup.add(helmFinial);

    // Left shoulder leather pauldron
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.15 * S, 0.020 * S, 0.55, 0.45, {
      segX: 8, segY: 6, oval: 0.35
    }));
    const pauldron = markNamedPart(makeMesh('dummy_left_pauldron', pauldronGeo, matLeather));
    pauldron.position.set(0.24 * S, L.shoulderY + 0.072 * S, 0);
    pauldron.rotation.set(-Math.PI * 0.5, 0, -0.25);
    postOffset.add(pauldron);
    pauldronGeo.dispose();

    for (const [ri, rz] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const pRiv = makeMesh(`pauldron_rivet_${ri}`, rivetGeo, matBrass);
      pRiv.position.set(0.27 * S, L.shoulderY + 0.088 * S, rz);
      postOffset.add(pRiv);
    }

    // Right practice buckler mounted on armOffset
    makeStrutBetween(
      'buckler_mount_bracket',
      [0, 0, -0.040 * S],
      [0, 0, 0.028 * S],
      0.018 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: armOffset }
    );

    const bucklerGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rBuckler, -0.014 * S],
      [L.rBuckler * 1.04, 0.012 * S],
      [L.rBuckler * 0.96, 0.022 * S],
      [0, 0.026 * S]
    ], 22);
    const bucklerMesh = markNamedPart(makeMesh('dummy_practice_buckler', bucklerGeo, matCloth));
    bucklerMesh.position.set(0, -0.02 * S, 0.030 * S);
    bucklerMesh.rotation.x = Math.PI * 0.5;
    armOffset.add(bucklerMesh);
    bucklerGeo.dispose();

    const bucklerRim = makeMesh('buckler_iron_rim', new THREE.TorusGeometry(L.rBuckler, 0.016 * S, 8, 22), matIron);
    bucklerRim.position.set(0, -0.02 * S, 0.034 * S);
    armOffset.add(bucklerRim);

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056 * S, 0.004 * S], [0.048 * S, 0.028 * S], [0.022 * S, 0.048 * S], [0, 0.052 * S]
    ], 14));
    const bucklerBoss = makeMesh('buckler_center_boss', bossGeo, matBrass);
    bucklerBoss.position.set(0, -0.02 * S, 0.048 * S);
    bucklerBoss.rotation.x = Math.PI * 0.5;
    armOffset.add(bucklerBoss);
    bossGeo.dispose();
  }

  // Structure Knob 2: Embedded Practice Arrows (0 to 4)
  if (embeddedArrows > 0) {
    const arrowPlacements = [
      { pos: [0.058 * S, L.torsoMidY + 0.095 * S, L.rTorso * 0.85], dir: [0.18, 0.24, 0.94] },
      { pos: [-0.072 * S, L.torsoMidY - 0.045 * S, L.rTorso * 0.83], dir: [-0.24, 0.16, 0.95] },
      { pos: [0.21 * S, L.shoulderY + 0.018 * S, 0.042 * S], dir: [0.12, 0.34, 0.92] },
      { pos: [-0.088 * S, L.headBaseY + L.headH * 0.56, L.rHead * 0.82], dir: [-0.36, 0.28, 0.88] }
    ];
    const fletchGeo = makeBeveledExtrude(
      [[0, 0], [0.075 * S, 0.016 * S], [0.062 * S, 0.032 * S], [-0.010 * S, 0.018 * S]],
      0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
    );

    for (let i = 0; i < embeddedArrows; i++) {
      const cfg = arrowPlacements[i];
      const dVec = new THREE.Vector3(cfg.dir[0], cfg.dir[1], cfg.dir[2]).normalize();
      const lenOut = 0.27 * S;
      const pStart = [
        cfg.pos[0] - dVec.x * 0.035 * S,
        cfg.pos[1] - dVec.y * 0.035 * S,
        cfg.pos[2] - dVec.z * 0.035 * S
      ];
      const pEnd = [
        cfg.pos[0] + dVec.x * lenOut,
        cfg.pos[1] + dVec.y * lenOut,
        cfg.pos[2] + dVec.z * lenOut
      ];
      makeStrutBetween(`stuck_arrow_shaft_${i + 1}`, pStart, pEnd, [0.007 * S, 0.006 * S], matWoodDark, {
        embed: 0.004 * S, radialSeg: 6, parent: postOffset
      });

      const fletchHost = new THREE.Group();
      fletchHost.name = `stuck_arrow_fletch_${i + 1}`;
      fletchHost.position.set(
        pEnd[0] - dVec.x * 0.068 * S,
        pEnd[1] - dVec.y * 0.068 * S,
        pEnd[2] - dVec.z * 0.068 * S
      );
      fletchHost.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dVec);
      postOffset.add(fletchHost);

      for (let v = 0; v < 3; v++) {
        const vane = makeMesh(`arrow_${i + 1}_vane_${v + 1}`, fletchGeo, matCloth, false);
        vane.rotation.x = (v / 3) * Math.PI * 2;
        fletchHost.add(vane);
      }
    }
    fletchGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', postOffset, [0, L.headBaseY + L.headH + (hasArmorGear ? 0.14 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small']
  });
  addSocket('hand_r', armOffset, [0, 0, 0.045 * S], [0, 0, 0], {
    accepts: ['shield', 'weapon_melee', 'prop_small']
  });
  addSocket('vfx_impact', postOffset, [0, L.torsoMidY + 0.04 * S, L.rTorso * 0.90 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.24 * S, L.baseBeamH, 0.24 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([beamX, beamZ, plinth], {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, headMesh, crossbar], {
    name: 'col_dummy_body',
    type: 'capsule',
    axis: 'y',
    parentNode: postOffset,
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