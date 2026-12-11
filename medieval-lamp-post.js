// Asset: medieval_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'medieval_lamp_post',
  name: 'Medieval Lamp Post',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['medieval', 'lamp', 'lantern', 'street', 'fantasy', 'village', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lantern_fx: 'Center of the primary hanging lantern for fireflies, ember particles, or light halos',
    top_stack: 'Finial tip at top of the post for perching birds or arcane ornaments',
    wall_mount: 'Front mid-shaft band for attaching street notices, floral baskets, or heraldic shields'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'royal_brass', 'mossy_stone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.45,
      max: 3.95,
      step: 0.15
    },
    lampLayout: {
      type: 'select',
      group: 'structure',
      default: 'single_arm',
      options: ['single_arm', 'double_arm']
    },
    hasHangingSign: {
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
      label: 'Forged Village Lamp',
      values: { colorway: 'forged_iron', accentColor: '', postHeight: 3.10, lampLayout: 'single_arm', hasHangingSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mossy Alley Post',
      values: { colorway: 'mossy_stone', accentColor: '', postHeight: 2.45, lampLayout: 'single_arm', hasHangingSign: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: { colorway: 'royal_brass', accentColor: '', postHeight: 3.85, lampLayout: 'double_arm', hasHangingSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Amber Night Watch Lamp',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', postHeight: 3.25, lampLayout: 'single_arm', hasHangingSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Twin Courtyard Lamp',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', postHeight: 3.55, lampLayout: 'double_arm', hasHangingSign: false, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_wall_sconce',
    'medieval_iron_brazier',
    'medieval_tavern_signpost',
    'medieval_stone_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'royal_brass', 'mossy_stone'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.45, 3.95, 3.10);
  const lampLayout = pick(options.lampLayout, ['single_arm', 'double_arm'], 'single_arm');
  const hasHangingSign = options.hasHangingSign !== undefined ? Boolean(options.hasHangingSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lampLayout, hasHangingSign, nightMode, scale: scaleVal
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
    forged_iron: {
      iron: '#3A414A',
      brass: '#D4A24C',
      stone: '#7A828E',
      wood: '#8A5A34',
      wax: '#FFF6E5',
      glass: '#8FD3F4',
      flame: '#FF9E2C',
      signBg: '#4E3422'
    },
    royal_brass: {
      iron: '#333A46',
      brass: '#E2B44F',
      stone: '#8B9098',
      wood: '#7A4628',
      wax: '#FFF8EC',
      glass: '#A4DCF8',
      flame: '#FFB03A',
      signBg: '#2F4668'
    },
    mossy_stone: {
      iron: '#444B48',
      brass: '#B8934A',
      stone: '#6B776E',
      wood: '#6E4A2E',
      wax: '#F6EEDB',
      glass: '#99D6CC',
      flame: '#FF9E2C',
      signBg: '#3D4D3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.44 * S;
  const rPlinthBot = 0.29 * S;
  const rPlinthMid = 0.22 * S;
  const rPlinthTop = 0.15 * S;
  const rShaftBot = 0.082 * S;
  const rShaftMid = 0.058 * S;
  const rShaftTop = 0.044 * S;
  const finialH = 0.24 * S;
  const armY = postH - 0.28 * S;
  const armReach = 0.62 * S;
  const hookY = armY - 0.055 * S;
  const lanternDrop = 0.14 * S;
  const lanternRoofH = 0.18 * S;
  const lanternBodyH = 0.30 * S;
  const lanternCupH = 0.095 * S;
  const rLanternRoof = 0.20 * S;
  const rLanternTop = 0.145 * S;
  const rLanternBot = 0.105 * S;
  const rCandle = 0.036 * S;
  const rFlame = 0.038 * S;
  const ladderBarY = postH * 0.74;
  const ladderBarHalfW = 0.26 * S;
  const signArmY = postH * 0.59;
  const signArmLen = 0.56 * S;
  const signW = 0.44 * S;
  const signH = 0.26 * S;
  const signD = 0.036 * S;
  const isDoubleArm = lampLayout === 'double_arm';

  const L = strictLayout({
    S, postH, plinthH, rPlinthBot, rPlinthMid, rPlinthTop,
    rShaftBot, rShaftMid, rShaftTop, finialH,
    armY, armReach, hookY,
    lanternDrop, lanternRoofH, lanternBodyH, lanternCupH,
    rLanternRoof, rLanternTop, rLanternBot, rCandle, rFlame,
    ladderBarY, ladderBarHalfW,
    signArmY, signArmLen, signW, signH, signD, isDoubleArm
  });

  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWax = makeMat('mat_lamp_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.62,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_wax) matByName.mat_lamp_wax.color.set(p.wax);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_lamp_flame, fHex, 1.85);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.10 * S],
    [L.rPlinthBot * 0.88, 0.14 * S],
    [L.rPlinthMid, 0.16 * S],
    [L.rPlinthMid * 0.94, 0.34 * S],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rPlinthTop + 0.018 * S, L.plinthH - 0.02 * S],
    [L.rPlinthTop + 0.022 * S, L.plinthH + 0.045 * S],
    [L.rShaftBot + 0.028 * S, L.plinthH + 0.09 * S],
    [L.rShaftBot + 0.012 * S, L.plinthH + 0.14 * S],
    [0, L.plinthH + 0.14 * S]
  ], 8));
  const plinthCollar = markNamedPart(makeMesh('lamp_plinth_collar', plinthCollarGeo, matIron));
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const strap = makeMesh(`plinth_strap_${i + 1}`, strapGeo, matIron);
    strap.position.set(Math.sin(ang) * (L.rPlinthMid * 0.92), 0.24 * S, Math.cos(ang) * (L.rPlinthMid * 0.92));
    strap.rotation.y = ang;
    animGroup.add(strap);

    const bolt = makeMesh(`plinth_bolt_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rPlinthMid * 0.98), 0.26 * S, Math.cos(ang) * (L.rPlinthMid * 0.98));
    animGroup.add(bolt);
  }
  strapGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH + 0.08 * S],
    [L.rShaftBot * 1.15, L.plinthH + 0.08 * S],
    [L.rShaftBot, L.plinthH + 0.24 * S],
    [L.rShaftBot * 1.18, L.plinthH + 0.30 * S],
    [L.rShaftMid * 1.12, L.plinthH + 0.36 * S],
    [L.rShaftMid, L.postH * 0.50],
    [L.rShaftMid * 1.24, L.postH * 0.52],
    [L.rShaftMid * 0.96, L.postH * 0.545],
    [L.rShaftTop * 1.06, L.armY - 0.16 * S],
    [L.rShaftTop * 1.32, L.armY - 0.10 * S],
    [L.rShaftTop * 1.32, L.armY + 0.08 * S],
    [L.rShaftTop, L.postH],
    [0, L.postH]
  ], 12));
  const shaftMesh = markNamedPart(makeMesh('lamp_post_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postH - 0.02 * S],
    [L.rShaftTop * 1.35, L.postH - 0.02 * S],
    [L.rShaftTop * 1.45, L.postH + 0.03 * S],
    [L.rShaftTop * 0.65, L.postH + 0.08 * S],
    [L.rShaftTop * 1.15, L.postH + 0.13 * S],
    [L.rShaftTop * 0.45, L.postH + 0.20 * S],
    [0.008 * S, L.postH + L.finialH],
    [0, L.postH + L.finialH]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('lamp_post_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const collarRivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    collarRivet.position.set(
      Math.sin(ang) * (L.rShaftTop * 1.34),
      L.armY - 0.01 * S,
      Math.cos(ang) * (L.rShaftTop * 1.34)
    );
    animGroup.add(collarRivet);
  }

  const ladderBar = markNamedPart(makeStrutBetween(
    'lamp_ladder_bar',
    [-L.ladderBarHalfW, L.ladderBarY, 0],
    [L.ladderBarHalfW, L.ladderBarY, 0],
    0.016 * S,
    matIron,
    { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  ));
  const barBallGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const ball = makeMesh(`ladder_bar_finial_${bTag}`, barBallGeo, matBrass);
    ball.position.set(sx * (L.ladderBarHalfW + 0.012 * S), L.ladderBarY, 0);
    animGroup.add(ball);
  }
  barBallGeo.dispose();

  const buildLanternAssembly = (tag, zDir) => {
    const beamGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, L.armY, zDir * (L.rShaftTop * 0.5)],
      [0, L.armY + 0.045 * S, zDir * (L.armReach * 0.42)],
      [0, L.armY + 0.03 * S, zDir * (L.armReach * 0.84)],
      [0, L.hookY, zDir * L.armReach]
    ], [0.026 * S, 0.024 * S, 0.020 * S, 0.017 * S], 14, 8, { profile: 'rect', normalHint: [0, 1, 0] }));
    const beamMesh = markNamedPart(makeMesh(`arm_beam_${tag}`, beamGeo, matIron));
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, L.armY - 0.44 * S, zDir * (L.rShaftTop * 0.72)],
      [0, L.armY - 0.28 * S, zDir * (L.armReach * 0.34)],
      [0, L.armY - 0.14 * S, zDir * (L.armReach * 0.24)],
      [0, L.armY - 0.03 * S, zDir * (L.armReach * 0.62)],
      [0, L.armY + 0.02 * S, zDir * (L.armReach * 0.78)]
    ], [0.018 * S, 0.015 * S, 0.013 * S, 0.015 * S, 0.012 * S], 18, 6, { profile: 'strap', normalHint: [1, 0, 0] }));
    const scrollMesh = makeMesh(`arm_scroll_${tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const crestScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, L.armY + 0.05 * S, zDir * (L.rShaftTop * 0.9)],
      [0, L.armY + 0.14 * S, zDir * (L.armReach * 0.26)],
      [0, L.armY + 0.11 * S, zDir * (L.armReach * 0.48)],
      [0, L.armY + 0.035 * S, zDir * (L.armReach * 0.54)]
    ], [0.014 * S, 0.012 * S, 0.010 * S, 0.010 * S], 14, 6, { profile: 'strap', normalHint: [1, 0, 0] }));
    const crestMesh = makeMesh(`arm_crest_scroll_${tag}`, crestScrollGeo, matBrass);
    animGroup.add(crestMesh);
    crestScrollGeo.dispose();

    const hookRing = makeMesh(`arm_hook_ring_${tag}`, new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12), matBrass);
    hookRing.rotation.y = Math.PI / 2;
    hookRing.position.set(0, L.hookY - 0.016 * S, zDir * L.armReach);
    animGroup.add(hookRing);

    const pivotName = tag === 'main' ? 'lantern_pivot' : `lantern_${tag}_pivot`;
    const lPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.hookY - 0.025 * S, zDir * L.armReach], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-15, 15], z: [-15, 15] },
      idleMotion: { swayAmpDeg: 3.0, swayHz: 0.45 }
    }));

    makeStrutBetween(
      `lantern_chain_${tag}`,
      [0, 0.012 * S, 0],
      [0, -L.lanternDrop - 0.015 * S, 0],
      0.010 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 8, parent: lPivot }
    );

    const bailRing = makeMesh(`lantern_bail_${tag}`, new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12), matBrass);
    bailRing.position.set(0, -L.lanternDrop + 0.012 * S, 0);
    lPivot.add(bailRing);

    const roofTopY = -L.lanternDrop;
    const roofBotY = roofTopY - L.lanternRoofH;
    const cupTopY = roofBotY - L.lanternBodyH;
    const cupBotY = cupTopY - L.lanternCupH;

    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, roofTopY + 0.02 * S],
      [0.032 * S, roofTopY],
      [0.048 * S, roofTopY - 0.035 * S],
      [0.085 * S, roofTopY - 0.07 * S],
      [L.rLanternRoof, roofBotY + 0.02 * S],
      [L.rLanternRoof * 0.92, roofBotY],
      [0, roofBotY]
    ], 6)));
    const roofMesh = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
    lPivot.add(roofMesh);
    roofGeo.dispose();

    const roofTrimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, roofBotY - 0.012 * S],
      [L.rLanternTop + 0.016 * S, roofBotY - 0.012 * S],
      [L.rLanternTop + 0.018 * S, roofBotY + 0.010 * S],
      [0, roofBotY + 0.010 * S]
    ], 6)));
    const roofTrim = makeMesh(`lantern_eave_trim_${tag}`, roofTrimGeo, matBrass);
    lPivot.add(roofTrim);
    roofTrimGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, cupTopY + 0.012 * S],
      [L.rLanternBot + 0.018 * S, cupTopY + 0.012 * S],
      [L.rLanternBot + 0.012 * S, cupTopY - 0.022 * S],
      [L.rLanternBot * 0.62, cupBotY + 0.03 * S],
      [0.024 * S, cupBotY],
      [0, cupBotY - 0.025 * S]
    ], 6)));
    const cupMesh = markNamedPart(makeMesh(`lantern_cup_${tag}`, cupGeo, matIron));
    lPivot.add(cupMesh);
    cupGeo.dispose();

    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3;
      const pTop = [Math.sin(ang) * L.rLanternTop, roofBotY + 0.008 * S, Math.cos(ang) * L.rLanternTop];
      const pBot = [Math.sin(ang) * L.rLanternBot, cupTopY - 0.008 * S, Math.cos(ang) * L.rLanternBot];
      makeStrutBetween(`lantern_mullion_${tag}_${m + 1}`, pTop, pBot, 0.0095 * S, matIron, {
        embed: 0.010 * S,
        radialSeg: 6,
        parent: lPivot
      });
    }

    const glassGeo = makeFaceted(makeLatheProfile([
      [0, cupTopY + 0.012 * S],
      [L.rLanternBot * 0.84, cupTopY + 0.012 * S],
      [L.rLanternTop * 0.84, roofBotY - 0.012 * S],
      [0, roofBotY - 0.012 * S]
    ], 6));
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
    lPivot.add(glassMesh);
    glassGeo.dispose();

    const candleBaseY = cupTopY + 0.014 * S;
    const candleH = L.lanternBodyH * 0.42;
    const candleGeo = makeLatheProfile([
      [0, candleBaseY],
      [L.rCandle, candleBaseY],
      [L.rCandle * 0.94, candleBaseY + candleH],
      [0, candleBaseY + candleH]
    ], 10);
    const candleMesh = makeMesh(`lantern_candle_${tag}`, candleGeo, matWax, false);
    lPivot.add(candleMesh);
    candleGeo.dispose();

    const flameBaseY = candleBaseY + candleH - 0.006 * S;
    const flameH = 0.105 * S;
    const flameGeo = makeLatheProfile([
      [0, flameBaseY],
      [L.rFlame * 0.72, flameBaseY + flameH * 0.22],
      [L.rFlame, flameBaseY + flameH * 0.46],
      [L.rFlame * 0.56, flameBaseY + flameH * 0.78],
      [0, flameBaseY + flameH]
    ], 10);
    const flameMesh = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
    lPivot.add(flameMesh);
    flameGeo.dispose();

    return lPivot;
  };

  const mainLanternPivot = buildLanternAssembly('main', 1);

  if (L.isDoubleArm) {
    buildLanternAssembly('rear', -1);
  } else {
    const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [0, L.armY, -L.rShaftTop * 0.6],
      [0, L.armY + 0.025 * S, -0.14 * S],
      [0, L.armY - 0.02 * S, -0.21 * S]
    ], [0.022 * S, 0.016 * S, 0.010 * S], 10, 8, { profile: 'rect', normalHint: [0, 1, 0] }));
    const tailMesh = makeMesh('arm_counterweight_tail', tailGeo, matIron);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const tailBall = makeMesh('arm_counterweight_ball', new THREE.SphereGeometry(0.024 * S, 8, 6), matBrass);
    tailBall.position.set(0, L.armY - 0.022 * S, -0.215 * S);
    animGroup.add(tailBall);
  }

  if (hasHangingSign) {
    const signBar = markNamedPart(makeStrutBetween(
      'sign_bracket_arm',
      [L.rShaftMid * 0.5, L.signArmY, 0],
      [L.signArmLen, L.signArmY, 0],
      0.015 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    ));
    makeStrutBetween(
      'sign_bracket_brace',
      [L.rShaftMid * 0.6, L.signArmY - 0.22 * S, 0],
      [L.signArmLen * 0.58, L.signArmY - 0.008 * S, 0],
      0.011 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
    const signTipBall = makeMesh('sign_arm_finial', new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
    signTipBall.position.set(L.signArmLen + 0.012 * S, L.signArmY, 0);
    animGroup.add(signTipBall);

    const signCenterX = L.signArmLen * 0.56;
    const signPivot = markNamedPart(mountPivotAtLocal('sign_pivot', animGroup, [signCenterX, L.signArmY - 0.012 * S, 0], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-12, 12] },
      idleMotion: { swayAmpDeg: 2.4, swayHz: 0.55 }
    }));

    const signDrop = 0.085 * S;
    for (const [cTag, sx] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(
        `sign_chain_${cTag}`,
        [sx * (L.signW * 0.34), 0.010 * S, 0],
        [sx * (L.signW * 0.34), -signDrop - 0.012 * S, 0],
        0.0075 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: signPivot }
      );
    }

    const boardGeo = makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, 2.5);
    const boardMesh = markNamedPart(makeMesh('hanging_sign_board', boardGeo, matWood));
    boardMesh.position.set(0, -signDrop - L.signH * 0.5, 0);
    signPivot.add(boardMesh);
    boardGeo.dispose();

    const frameStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.signH + 0.016 * S, L.signD + 0.014 * S, 0.006 * S, 1, 2.8));
    for (const [fTag, sx] of [['l', -1], ['r', 1]]) {
      const fStrap = makeMesh(`sign_iron_strap_${fTag}`, frameStrapGeo, matIron);
      fStrap.position.set(sx * (L.signW * 0.34), -signDrop - L.signH * 0.5, 0);
      signPivot.add(fStrap);
    }
    frameStrapGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_lamp_sign_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.signBg,
        primaryColor: pal.brass,
        accentColor: '#FFF6E5'
      });
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WARD IV', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });

    mountSurfaceDecal('sign_decal_front', boardMesh, matSignDecal, [L.signW * 0.80, L.signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: signPivot
    });
    mountSurfaceDecal('sign_decal_back', boardMesh, matSignDecal, [L.signW * 0.80, L.signH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: signPivot
    });
  }

  rivetGeo.dispose();

  addSocket('lantern_fx', mainLanternPivot, [0, -(L.lanternDrop + L.lanternRoofH + L.lanternBodyH * 0.5), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.postH + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.postH * 0.46, L.rShaftMid + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_lamp_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.rPlinthBot, L.plinthH * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthH + (L.postH - L.plinthH) * 0.5, 0],
    radius: L.rShaftBot,
    height: L.postH - L.plinthH,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(mainLanternPivot, {
    name: 'col_lantern_main',
    type: 'box',
    parentNode: mainLanternPivot,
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