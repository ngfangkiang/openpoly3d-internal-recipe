// Asset: rigid_heddle_loom | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan tabletop/trestle rigid heddle weaving loom with articulated reed & ratchet beams.
// Rig: hinge_mechanism (lever_pivot + warp_beam_pivot + cloth_beam_pivot).

export const meta = {
  id: 'rigid_heddle_loom',
  name: 'Rigid Heddle Loom',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'articulated_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'loom', 'weaving', 'textile', 'woodcraft', 'workshop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center weaving bed above woven cloth for placing small weaving tools or bobbins',
    top_stack: 'Top center of the rigid heddle rail for clipping a pattern card or small charm',
    slot_1: 'Right-side frame peg for holding a spare yarn spool or stick shuttle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_beech',
      options: ['warm_beech', 'walnut_heritage', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    loomWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    hasTableStand: {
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
      label: 'Warm Beech Trestle Loom',
      values: { colorway: 'warm_beech', accentColor: '', loomWidth: 0.78, hasTableStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Loom',
      values: { colorway: 'nordic_birch', accentColor: '', loomWidth: 0.56, hasTableStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Workshop Loom',
      values: { colorway: 'walnut_heritage', accentColor: '', loomWidth: 1.04, hasTableStand: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Lamplight Weaving',
      values: { colorway: 'walnut_heritage', accentColor: '#FF9E2C', loomWidth: 0.82, hasTableStand: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nordic Tabletop Loom',
      values: { colorway: 'nordic_birch', accentColor: '#2F6FD6', loomWidth: 0.92, hasTableStand: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_yarn_swift',
    'artisan_weaving_stool',
    'wicker_yarn_basket',
    'hand_carved_shuttle_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_beech', 'walnut_heritage', 'nordic_birch'], 'warm_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const loomWidth = clamp(options.loomWidth, 0.56, 1.04, 0.78);
  const hasTableStand = options.hasTableStand !== undefined ? Boolean(options.hasTableStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, loomWidth, hasTableStand, openAmount, nightMode, scale: scaleVal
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
    warm_beech:      { wood: '#B9824E', woodDark: '#7C4F29', brass: '#D4A24C', reed: '#F5EBDC', warp: '#FFF6E5', weft: '#C93B4B', rubber: '#3A414A', lamp: '#FFE09E' },
    walnut_heritage: { wood: '#6E4726', woodDark: '#472B15', brass: '#DFB054', reed: '#EDE0CC', warp: '#F5E9D3', weft: '#3B8C5A', rubber: '#2E333B', lamp: '#FFB85C' },
    nordic_birch:    { wood: '#D6B68B', woodDark: '#9A764D', brass: '#C8A45D', reed: '#FAF4EA', warp: '#FFFFFF', weft: '#2F6FD6', rubber: '#4B525C', lamp: '#FFF0C4' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_beech;
  const weftHex = resolveHex(accentColor, pal.weft);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const loomW = loomWidth * S;
  const frameD = 0.62 * S;
  const sideThick = 0.036 * S;
  const sideH = 0.142 * S;
  const innerW = loomW - sideThick * 2;
  const standH = hasTableStand ? 0.56 * S : 0.0;
  const footH = 0.032 * S;
  const frameBaseY = hasTableStand ? standH : footH;
  const beamY = frameBaseY + sideH * 0.54;
  const warpBeamZ = -frameD * 0.37;
  const clothBeamZ = frameD * 0.37;
  const breastBeamZ = frameD * 0.45;
  const backBeamZ = -frameD * 0.45;
  const heddleZ = -0.03 * S;
  const cradleY = frameBaseY + sideH + 0.044 * S;
  const clothY = frameBaseY + sideH * 0.88;
  const rBeam = 0.030 * S;
  const rWarpRoll = 0.052 * S;
  const rClothRoll = 0.046 * S;
  const rCog = 0.062 * S;
  const rBobbin = 0.032 * S;
  const heddleH = 0.165 * S;
  const heddleRailH = 0.024 * S;
  const heddleRailD = 0.024 * S;
  const fellZ = heddleZ + 0.085 * S;
  const clothLen = breastBeamZ - fellZ;

  const L = strictLayout({
    S, loomW, frameD, sideThick, sideH, innerW, standH, footH, frameBaseY,
    beamY, warpBeamZ, clothBeamZ, breastBeamZ, backBeamZ, heddleZ, cradleY,
    clothY, rBeam, rWarpRoll, rClothRoll, rCog, rBobbin, heddleH, heddleRailH,
    heddleRailD, fellZ, clothLen, hasTableStand
  });

  const matWood = makeMat('mat_loom_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_loom_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_loom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matReed = makeMat('mat_loom_reed', 'secondary_trim', {
    color: pal.reed, roughness: 0.44, metalness: 0.02
  });
  const matWarp = makeMat('mat_loom_warp', 'cloth_accent', {
    color: pal.warp, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWeft = makeMat('mat_loom_weft', 'cloth_accent', {
    color: weftHex, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_loom_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLampBulb = makeMat('mat_loom_lamp_bulb', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_beech;
    const wHex = rHex(applied.accentColor, p.weft);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_loom_wood) matByName.mat_loom_wood.color.set(p.wood);
    if (matByName.mat_loom_wood_dark) matByName.mat_loom_wood_dark.color.set(p.woodDark);
    if (matByName.mat_loom_brass) matByName.mat_loom_brass.color.set(p.brass);
    if (matByName.mat_loom_reed) matByName.mat_loom_reed.color.set(p.reed);
    if (matByName.mat_loom_warp) matByName.mat_loom_warp.color.set(p.warp);
    if (matByName.mat_loom_weft) matByName.mat_loom_weft.color.set(wHex);
    if (matByName.mat_loom_rubber) matByName.mat_loom_rubber.color.set(p.rubber);
    if (matByName.mat_loom_lamp_bulb) {
      matByName.mat_loom_lamp_bulb.color.set(lHex);
      setDayEmissive(matByName.mat_loom_lamp_bulb, lHex, 0.16);
      setNightEmissive(matByName.mat_loom_lamp_bulb, lHex, 1.55);
    }
  });

  // ---- Primary: Sculpted Side Frames & Cross-Beams ----
  const halfD = L.frameD * 0.5;
  const sidePts = [
    [-halfD, 0],
    [halfD, 0],
    [halfD, L.sideH * 0.86],
    [L.frameD * 0.24, L.sideH],
    [L.heddleZ + 0.08 * S, L.sideH + 0.036 * S],
    [L.heddleZ - 0.08 * S, L.sideH + 0.036 * S],
    [-L.frameD * 0.26, L.sideH],
    [-halfD, L.sideH * 0.86]
  ];
  const sideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePts, L.sideThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));

  const cradlePts = [
    [-0.064 * S, 0],
    [0.064 * S, 0],
    [0.056 * S, 0.058 * S],
    [0.024 * S, 0.058 * S],
    [0.018 * S, 0.018 * S],
    [-0.018 * S, 0.018 * S],
    [-0.024 * S, 0.058 * S],
    [-0.056 * S, 0.058 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.sideThick * 0.92, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8);
  boltGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * (L.loomW * 0.5 - L.sideThick * 0.5);
    const rail = markNamedPart(makeMesh(`loom_side_rail_${tag}`, sideGeo, matWood));
    rail.position.set(xPos, L.frameBaseY, 0);
    animGroup.add(rail);

    const cradle = makeMesh(`loom_heddle_cradle_${tag}`, cradleGeo, matWoodDark);
    cradle.position.set(xPos, L.frameBaseY + L.sideH + 0.024 * S, L.heddleZ);
    animGroup.add(cradle);

    for (const [bi, bz] of [[1, -L.frameD * 0.24], [2, L.frameD * 0.24]]) {
      const bolt = makeMesh(`loom_frame_bolt_${tag}_${bi}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.loomW * 0.5 + 0.004 * S), L.frameBaseY + 0.042 * S, bz);
      animGroup.add(bolt);
    }

    const wingStem = makeMesh(`loom_wingnut_stem_${tag}`, boltGeo, matBrass);
    wingStem.position.set(sx * (L.loomW * 0.5 + 0.006 * S), L.frameBaseY + L.sideH + 0.014 * S, L.heddleZ);
    animGroup.add(wingStem);

    const wingTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.4));
    const wingTab = makeMesh(`loom_wingnut_tab_${tag}`, wingTabGeo, matBrass);
    wingTab.position.set(sx * (L.loomW * 0.5 + 0.014 * S), L.frameBaseY + L.sideH + 0.014 * S, L.heddleZ);
    wingTab.rotation.x = sx * 0.35;
    animGroup.add(wingTab);
    wingTabGeo.dispose();
  }
  sideGeo.dispose();
  cradleGeo.dispose();
  boltGeo.dispose();

  // Front breast beam, rear back beam, and lower cross-tie stretchers
  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.028 * S, 0.032 * S, 0.038 * S, 0.011 * S, 2, 2.35));
  const breastBeam = markNamedPart(makeMesh('loom_breast_beam', crossBarGeo, matWoodDark));
  breastBeam.position.set(0, L.clothY - 0.014 * S, L.breastBeamZ);
  animGroup.add(breastBeam);

  const backBeam = markNamedPart(makeMesh('loom_back_beam', crossBarGeo, matWoodDark));
  backBeam.position.set(0, L.clothY - 0.014 * S, L.backBeamZ);
  animGroup.add(backBeam);
  crossBarGeo.dispose();

  const tieBarGeo = makeRoundedBox(L.innerW + 0.028 * S, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.4);
  for (const [ti, tz] of [[1, -L.frameD * 0.24], [2, L.frameD * 0.24]]) {
    const tie = makeMesh(`loom_lower_tie_${ti}`, tieBarGeo, matWood);
    tie.position.set(0, L.frameBaseY + 0.042 * S, tz);
    animGroup.add(tie);
  }
  tieBarGeo.dispose();

  // ---- Structure Knob: Folding Trestle Stand vs Tabletop Feet ----
  if (L.hasTableStand) {
    const padGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const topX = sx * (L.loomW * 0.5 - L.sideThick * 0.5);
      const botX = sx * (L.loomW * 0.5 + 0.042 * S);
      const legFrontTop = [topX, L.frameBaseY + 0.032 * S, L.frameD * 0.22];
      const legFrontBot = [botX, 0.018 * S, L.frameD * 0.36];
      const legRearTop = [topX, L.frameBaseY + 0.032 * S, -L.frameD * 0.22];
      const legRearBot = [botX, 0.018 * S, -L.frameD * 0.36];

      makeStrutBetween(`loom_stand_leg_${tag}_f`, legFrontTop, legFrontBot, [0.024 * S, 0.020 * S], matWood, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
      });
      makeStrutBetween(`loom_stand_leg_${tag}_b`, legRearTop, legRearBot, [0.024 * S, 0.020 * S], matWood, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
      });

      const rungY = L.standH * 0.34;
      const rungX = sx * (L.loomW * 0.5 + 0.018 * S);
      makeStrutBetween(`loom_stand_rung_${tag}`, [rungX, rungY, -L.frameD * 0.31], [rungX, rungY, L.frameD * 0.31], 0.016 * S, matWoodDark, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
      });

      for (const [fi, fz] of [['f', L.frameD * 0.36], ['b', -L.frameD * 0.36]]) {
        const pad = makeMesh(`loom_stand_foot_${tag}_${fi}`, padGeo, matRubber);
        pad.position.set(botX, 0.011 * S, fz);
        animGroup.add(pad);
      }
    }
    padGeo.dispose();

    const shelfY = L.standH * 0.34;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.loomW + 0.036 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.4));
    const shelf = markNamedPart(makeMesh('loom_stand_shelf', shelfGeo, matWoodDark));
    shelf.position.set(0, shelfY + 0.012 * S, 0);
    animGroup.add(shelf);
    shelfGeo.dispose();

    // Cozy resting spare yarn skein on the lower trestle shelf
    const skeinPts = [
      [0, -0.09 * S], [0.024 * S, -0.082 * S], [0.036 * S, -0.035 * S],
      [0.038 * S, 0.0], [0.036 * S, 0.035 * S], [0.024 * S, 0.082 * S], [0, 0.09 * S]
    ];
    const skeinGeo = makeLatheProfile(skeinPts, 14);
    skeinGeo.rotateZ(-Math.PI / 2);
    const skein = makeMesh('loom_shelf_yarn_skein', skeinGeo, matWeft);
    skein.position.set(-L.innerW * 0.22, shelfY + 0.056 * S, 0.01 * S);
    skein.rotation.y = 0.18;
    animGroup.add(skein);
    skeinGeo.dispose();

    const skeinBandGeo = makeRoundedBox(0.038 * S, 0.078 * S, 0.078 * S, 0.012 * S, 1, 2.4);
    const skeinBand = makeMesh('loom_shelf_skein_band', skeinBandGeo, matReed);
    skeinBand.position.set(-L.innerW * 0.22, shelfY + 0.056 * S, 0.01 * S);
    skeinBand.rotation.y = 0.18;
    animGroup.add(skeinBand);
    skeinBandGeo.dispose();
  } else {
    const footGeo = makeRoundedBox(0.054 * S, L.footH + 0.012 * S, 0.076 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`loom_table_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        ft.position.set(sx * (L.loomW * 0.5 - L.sideThick * 0.5), (L.footH + 0.012 * S) * 0.5, sz * (L.frameD * 0.36));
        animGroup.add(ft);
      }
    }
    footGeo.dispose();
  }

  // ---- Articulated Beams: Warp Beam (-Z) & Cloth Beam (+Z) ----
  const halfRoller = L.loomW * 0.5 + 0.036 * S;
  const rollerPts = [
    [0, -halfRoller],
    [L.rBeam * 0.72, -halfRoller],
    [L.rBeam * 0.85, -halfRoller + 0.010 * S],
    [L.rBeam, -L.innerW * 0.5],
    [L.rBeam, L.innerW * 0.5],
    [L.rBeam * 0.85, halfRoller - 0.010 * S],
    [L.rBeam * 0.72, halfRoller],
    [0, halfRoller]
  ];
  const rollerGeo = makeLatheProfile(rollerPts, 14);
  rollerGeo.rotateZ(-Math.PI / 2);

  const cogPts = makeCogPoints(12, L.rCog, L.rCog * 0.74, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));

  const handleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.024 * S, 0.006 * S, 1, 2.3));
  const handleKnobGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0.002 * S], [0.017 * S, 0.022 * S], [0.015 * S, 0.044 * S], [0, 0.048 * S]
  ], 10);
  handleKnobGeo.rotateZ(-Math.PI / 2);

  const rollHalfW = L.innerW * 0.44;
  const warpRollGeo = makeLatheProfile([
    [0, -rollHalfW],
    [L.rBeam * 0.96, -rollHalfW],
    [L.rWarpRoll, -rollHalfW + 0.022 * S],
    [L.rWarpRoll * 1.04, 0],
    [L.rWarpRoll, rollHalfW - 0.022 * S],
    [L.rBeam * 0.96, rollHalfW],
    [0, rollHalfW]
  ], 16);
  warpRollGeo.rotateZ(-Math.PI / 2);

  const clothRollGeo = makeLatheProfile([
    [0, -rollHalfW],
    [L.rBeam * 0.96, -rollHalfW],
    [L.rClothRoll, -rollHalfW + 0.020 * S],
    [L.rClothRoll * 1.03, 0],
    [L.rClothRoll, rollHalfW - 0.020 * S],
    [L.rBeam * 0.96, rollHalfW],
    [0, rollHalfW]
  ], 16);
  clothRollGeo.rotateZ(-Math.PI / 2);

  const warpBeamPivot = markNamedPart(mountPivotAtLocal('warp_beam_pivot', animGroup, [0, L.beamY, L.warpBeamZ], {
    role: 'beam_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  warpBeamPivot.add(makeMesh('loom_warp_beam_shaft', rollerGeo, matWoodDark));
  warpBeamPivot.add(makeMesh('loom_warp_yarn_roll', warpRollGeo, matWarp));
  const warpCog = makeMesh('loom_warp_ratchet_cog', cogGeo, matWoodDark);
  warpCog.position.set(-(L.loomW * 0.5 + 0.016 * S), 0, 0);
  warpBeamPivot.add(warpCog);
  const warpCrank = makeMesh('loom_warp_crank_arm', handleArmGeo, matBrass);
  warpCrank.position.set(L.loomW * 0.5 + 0.022 * S, 0.032 * S, 0);
  warpBeamPivot.add(warpCrank);
  const warpKnob = makeMesh('loom_warp_crank_knob', handleKnobGeo, matWoodDark);
  warpKnob.position.set(L.loomW * 0.5 + 0.028 * S, 0.066 * S, 0);
  warpBeamPivot.add(warpKnob);

  const clothBeamPivot = markNamedPart(mountPivotAtLocal('cloth_beam_pivot', animGroup, [0, L.beamY, L.clothBeamZ], {
    role: 'beam_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  clothBeamPivot.add(makeMesh('loom_cloth_beam_shaft', rollerGeo, matWoodDark));
  clothBeamPivot.add(makeMesh('loom_cloth_fabric_roll', clothRollGeo, matWeft));
  const clothCog = makeMesh('loom_cloth_ratchet_cog', cogGeo, matWoodDark);
  clothCog.position.set(-(L.loomW * 0.5 + 0.016 * S), 0, 0);
  clothBeamPivot.add(clothCog);
  const clothCrank = makeMesh('loom_cloth_crank_arm', handleArmGeo, matBrass);
  clothCrank.position.set(L.loomW * 0.5 + 0.022 * S, -0.032 * S, 0);
  clothBeamPivot.add(clothCrank);
  const clothKnob = makeMesh('loom_cloth_crank_knob', handleKnobGeo, matWoodDark);
  clothKnob.position.set(L.loomW * 0.5 + 0.028 * S, -0.066 * S, 0);
  clothBeamPivot.add(clothKnob);

  rollerGeo.dispose();
  cogGeo.dispose();
  handleArmGeo.dispose();
  handleKnobGeo.dispose();
  warpRollGeo.dispose();
  clothRollGeo.dispose();

  // Brass pawls mounted on right (-X) outer frame engaging both ratchet cogs
  const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -0.014 * S], [0.056 * S, -0.008 * S], [0.062 * S, 0.010 * S], [-0.012 * S, 0.014 * S]],
    0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const pawlWarp = makeMesh('loom_warp_pawl', pawlGeo, matBrass);
  pawlWarp.position.set(-(L.loomW * 0.5 + 0.015 * S), L.beamY + L.rCog * 0.96, L.warpBeamZ + 0.044 * S);
  pawlWarp.rotation.x = 0.28;
  animGroup.add(pawlWarp);

  const pawlCloth = makeMesh('loom_cloth_pawl', pawlGeo, matBrass);
  pawlCloth.position.set(-(L.loomW * 0.5 + 0.015 * S), L.beamY + L.rCog * 0.96, L.clothBeamZ - 0.044 * S);
  pawlCloth.rotation.x = -0.28;
  animGroup.add(pawlCloth);
  pawlGeo.dispose();

  // ---- Articulated Rigid Heddle Reed (lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cradleY, L.heddleZ], {
    role: 'heddle_beater',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 26] },
    defaultOpenRatio: openAmount
  }));
  const heddleOffset = makeOffsetGroup(leverPivot, 'heddle_offset', {
    rot: [openAmount * 0.34, 0, 0],
    pos: [0, openAmount * 0.028 * S, 0]
  });

  const heddleSpanW = L.loomW + 0.048 * S;
  const heddleRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(heddleSpanW, L.heddleRailH, L.heddleRailD, 0.007 * S, 2, 2.35));
  const heddleTopRail = markNamedPart(makeMesh('loom_heddle_top_rail', heddleRailGeo, matWood));
  heddleTopRail.position.set(0, L.heddleH * 0.5, 0);
  heddleOffset.add(heddleTopRail);

  const heddleBotRail = makeMesh('loom_heddle_bot_rail', heddleRailGeo, matWood);
  heddleBotRail.position.set(0, -L.heddleH * 0.5, 0);
  heddleOffset.add(heddleBotRail);
  heddleRailGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.heddleH + 0.008 * S, L.heddleRailD * 0.92, 0.005 * S, 1, 2.3));
  for (const sx of [-1, 1]) {
    const stile = makeMesh(`loom_heddle_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWoodDark);
    stile.position.set(sx * (L.innerW * 0.46), 0, 0);
    heddleOffset.add(stile);
  }
  stileGeo.dispose();

  // Rigid heddle reed dent blades with central eye-hole collar beads
  const dentCount = Math.max(13, Math.min(19, Math.round(loomWidth * 20)));
  const dentSpan = L.innerW * 0.86;
  const dentGeo = makeRoundedBox(0.009 * S, L.heddleH - L.heddleRailH * 0.4, 0.007 * S, 0.002 * S, 1, 2.2);
  const eyeBeadGeo = new THREE.SphereGeometry(0.006 * S, 6, 6);
  for (let i = 0; i < dentCount; i++) {
    const u = dentCount > 1 ? i / (dentCount - 1) - 0.5 : 0;
    const dx = u * dentSpan;
    const dent = makeMesh(`loom_heddle_dent_${i + 1}`, dentGeo, matReed);
    dent.position.set(dx, 0, 0);
    heddleOffset.add(dent);
    if (i % 2 === 0) {
      const bead = makeMesh(`loom_heddle_eye_${i + 1}`, eyeBeadGeo, matBrass, false);
      bead.position.set(dx, 0, 0);
      heddleOffset.add(bead);
    }
  }
  dentGeo.dispose();
  eyeBeadGeo.dispose();

  // Maker's brass nameplate decal on front face of top heddle rail
  const matPlaqueDecal = makeCanvasDecal('mat_loom_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B253';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D78B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN LOOM · 10 DPI', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('loom_heddle_nameplate', heddleTopRail, matPlaqueDecal, [0.16 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: heddleOffset
  });

  // ---- Woven Cloth Bed, Pattern Decal & Taut Warp Threads ----
  const clothW = L.innerW * 0.86;
  const clothGeo = makeRoundedBox(clothW, 0.010 * S, L.clothLen, 0.003 * S, 1, 2.2);
  const clothMesh = markNamedPart(makeMesh('loom_woven_cloth', clothGeo, matWeft));
  clothMesh.position.set(0, L.clothY, L.fellZ + L.clothLen * 0.5);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  // Woven tartan/herringbone tapestry decal on top of cloth bed
  const matClothDecal = makeCanvasDecal('mat_loom_cloth_pattern', (ctx2d, w, h) => {
    ctx2d.fillStyle = weftHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.42)';
    for (let x = 0; x < w; x += 24) {
      ctx2d.fillRect(x, 0, 8, h);
    }
    ctx2d.fillStyle = 'rgba(46, 30, 18, 0.25)';
    for (let y = 0; y < h; y += 28) {
      ctx2d.fillRect(0, y, w, 10);
    }
    ctx2d.fillStyle = 'rgba(212, 162, 76, 0.55)';
    ctx2d.fillRect(0, h * 0.28, w, 12);
    ctx2d.fillRect(0, h * 0.68, w, 12);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });
  mountSurfaceDecal('loom_cloth_weave_decal', clothMesh, matClothDecal, [clothW * 0.96, L.clothLen * 0.94], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front cloth apron drape descending smoothly from breast beam to cloth beam roll
  makeStrutBetween('loom_cloth_apron_l', [-clothW * 0.36, L.clothY, L.breastBeamZ], [-clothW * 0.36, L.beamY + L.rClothRoll * 0.7, L.clothBeamZ], 0.006 * S, matWarp, {
    embed: 0.008 * S, radialSeg: 6, parent: animGroup
  });
  makeStrutBetween('loom_cloth_apron_r', [clothW * 0.36, L.clothY, L.breastBeamZ], [clothW * 0.36, L.beamY + L.rClothRoll * 0.7, L.clothBeamZ], 0.006 * S, matWarp, {
    embed: 0.008 * S, radialSeg: 6, parent: animGroup
  });

  // Taut warp threads spanning rear warp roll -> back beam -> through heddle shed -> fell line
  const warpCount = 12;
  const shedLift = openAmount * 0.036 * S;
  for (let i = 0; i < warpCount; i++) {
    const u = i / (warpCount - 1) - 0.5;
    const wx = u * (clothW * 0.92);
    const altSgn = i % 2 === 0 ? 1 : -1;
    const midY = L.clothY + 0.010 * S + altSgn * shedLift;
    makeStrutBetween(`loom_warp_rear_${i + 1}`, [wx, L.clothY, L.backBeamZ], [wx, midY, L.heddleZ], 0.0028 * S, matWarp, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween(`loom_warp_front_${i + 1}`, [wx, midY, L.heddleZ], [wx, L.clothY, L.fellZ], 0.0028 * S, matWarp, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
  }

  // ---- Secondary/Tertiary: Stick Shuttle, Side Bobbin & Clip-On Brass Work Lamp ----
  const shutHalfL = Math.min(L.innerW * 0.44, 0.24 * S);
  const shutW = 0.022 * S;
  const shutPts = [
    [-shutHalfL, -shutW],
    [shutHalfL, -shutW],
    [shutHalfL - 0.024 * S, -shutW * 0.28],
    [shutHalfL, shutW],
    [-shutHalfL, shutW],
    [-shutHalfL + 0.024 * S, shutW * 0.28]
  ];
  const shuttleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shutPts, 0.011 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const shuttle = markNamedPart(makeMesh('loom_stick_shuttle', shuttleGeo, matWoodDark));
  shuttle.position.set(0.02 * S, L.clothY + 0.012 * S, L.fellZ + L.clothLen * 0.46);
  shuttle.rotation.y = 0.14;
  animGroup.add(shuttle);
  shuttleGeo.dispose();

  const shutYarnGeo = makeRoundedBox(shutHalfL * 1.18, 0.018 * S, shutW * 1.75, 0.007 * S, 2, 2.3);
  const shutYarn = makeMesh('loom_shuttle_yarn_wrap', shutYarnGeo, matWeft);
  shutYarn.position.set(0.02 * S, L.clothY + 0.016 * S, L.fellZ + L.clothLen * 0.46);
  shutYarn.rotation.y = 0.14;
  animGroup.add(shutYarn);
  shutYarnGeo.dispose();

  // Right-side (-X) yarn bobbin peg + wound spare spool (hero asymmetry)
  const pegX = -(L.loomW * 0.5 + 0.036 * S);
  const pegY = L.frameBaseY + L.sideH * 0.62;
  const pegZ = 0.06 * S;
  makeStrutBetween('loom_bobbin_peg', [-(L.loomW * 0.5 - 0.010 * S), pegY, pegZ], [pegX - 0.026 * S, pegY, pegZ], 0.009 * S, matWoodDark, {
    embed: 0.008 * S, radialSeg: 8, parent: animGroup
  });
  const bobbinGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rBobbin, -0.028 * S], [L.rBobbin, -0.022 * S],
    [L.rBobbin * 0.84, -0.020 * S], [L.rBobbin * 0.90, 0], [L.rBobbin * 0.84, 0.020 * S],
    [L.rBobbin, 0.022 * S], [L.rBobbin, 0.028 * S], [0, 0.028 * S]
  ], 14);
  bobbinGeo.rotateZ(-Math.PI / 2);
  const bobbin = markNamedPart(makeMesh('loom_side_yarn_bobbin', bobbinGeo, matWeft));
  bobbin.position.set(pegX, pegY, pegZ);
  animGroup.add(bobbin);
  bobbinGeo.dispose();

  // Left-rear (+X, -Z) clip-on brass workshop gooseneck lamp (localized nightMode emissive)
  const clampX = L.loomW * 0.5 - L.sideThick * 0.5;
  const clampY = L.frameBaseY + L.sideH;
  const clampZ = -L.frameD * 0.28;
  const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.4));
  const lampClamp = makeMesh('loom_lamp_clamp', lampClampGeo, matBrass);
  lampClamp.position.set(clampX, clampY, clampZ);
  animGroup.add(lampClamp);
  lampClampGeo.dispose();

  const neckPts = [
    [clampX, clampY + 0.012 * S, clampZ],
    [clampX + 0.022 * S, clampY + 0.14 * S, clampZ - 0.02 * S],
    [clampX - 0.035 * S, clampY + 0.25 * S, clampZ + 0.04 * S],
    [clampX - 0.105 * S, clampY + 0.23 * S, clampZ + 0.11 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.008 * S], 14, 8, { profile: 'round' });
  animGroup.add(makeMesh('loom_lamp_gooseneck', neckGeo, matBrass));
  neckGeo.dispose();

  const shadePos = [clampX - 0.115 * S, clampY + 0.215 * S, clampZ + 0.125 * S];
  const shadeGeo = makeLatheProfile([
    [0, 0.032 * S], [0.016 * S, 0.030 * S], [0.028 * S, 0.012 * S],
    [0.048 * S, -0.026 * S], [0.042 * S, -0.028 * S], [0.022 * S, 0.008 * S], [0, 0.018 * S]
  ], 16);
  const lampShade = markNamedPart(makeMesh('loom_lamp_shade', shadeGeo, matBrass));
  lampShade.position.set(shadePos[0], shadePos[1], shadePos[2]);
  lampShade.rotation.set(0.32, 0, 0.42);
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  const lampBulb = markNamedPart(makeMesh('loom_lamp_bulb', bulbGeo, matLampBulb, false));
  lampBulb.position.set(shadePos[0] - 0.008 * S, shadePos[1] - 0.014 * S, shadePos[2] + 0.008 * S);
  animGroup.add(lampBulb);
  bulbGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.clothY + 0.018 * S, L.fellZ + L.clothLen * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', heddleOffset, [0, L.heddleH * 0.5 + L.heddleRailH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [pegX, pegY + 0.036 * S, pegZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_loom_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(heddleOffset, {
    name: 'col_loom_heddle',
    type: 'box',
    parentNode: leverPivot,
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