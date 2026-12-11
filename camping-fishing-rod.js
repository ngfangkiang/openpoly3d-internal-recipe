// Asset: camping_fishing_rod | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy camp fishing rod propped in a timber Y-fork rest with spinning reel, hanging bobber/lure, openable tackle box, and optional camp lantern & bait bucket.

export const meta = {
  id: 'camping_fishing_rod',
  name: 'Camping Fishing Rod',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'fishing_station', 'customizable_colorway'],
  sceneTags: ['camping', 'fishing', 'rod', 'outdoor', 'tackle_box', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the camp tackle box cavity for bait, bobbers, or small pickups',
    top_stack: 'Top center of the closed tackle box lid for stacking small camp items',
    slot_1: 'Groundside camp spot beside the rod stand for a thermos or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'woodland_bamboo',
      options: ['woodland_bamboo', 'alpine_graphite', 'sunset_camper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.95,
      step: 0.10
    },
    hasCampGear: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Woodland Bamboo Camp Rod',
      values: { colorway: 'woodland_bamboo', accentColor: '', rodLength: 1.55, hasCampGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Travel Rod',
      values: { colorway: 'alpine_graphite', accentColor: '', rodLength: 1.25, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Lakeside Setup',
      values: { colorway: 'sunset_camper', accentColor: '', rodLength: 1.95, hasCampGear: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Angler Lantern Rig',
      values: { colorway: 'alpine_graphite', accentColor: '#00E5FF', rodLength: 1.65, hasCampGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunset Solo Kit',
      values: { colorway: 'sunset_camper', accentColor: '#FF9E2C', rodLength: 1.45, hasCampGear: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'wooden_tackle_box',
    'camp_brass_lantern',
    'riverside_campfire_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['woodland_bamboo', 'alpine_graphite', 'sunset_camper'], 'woodland_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodLength = clamp(options.rodLength, 1.25, 1.95, 1.55);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, rodLength, hasCampGear, openAmount, nightMode, scale: S
  });

  inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    woodland_bamboo: {
      wood: '#9C6B3F', cork: '#C89E68', blank: '#B87B3A', tackle: '#3B8C5A',
      brass: '#D4A24C', gunmetal: '#3A414A', leather: '#5A3A22',
      bobber: '#D64545', cream: '#FFF6E5', glow: '#FF9E2C'
    },
    alpine_graphite: {
      wood: '#7A5434', cork: '#B98E5C', blank: '#3E4856', tackle: '#2F6FD6',
      brass: '#C9A45C', gunmetal: '#2B313B', leather: '#4B3220',
      bobber: '#E04F3E', cream: '#EEF5FB', glow: '#00E5FF'
    },
    sunset_camper: {
      wood: '#8C5832', cork: '#CFA56E', blank: '#9E4B2E', tackle: '#C95A3B',
      brass: '#DFAA4E', gunmetal: '#3F454E', leather: '#633B22',
      bobber: '#E63E51', cream: '#FFF4DE', glow: '#FFB03B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.woodland_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    rodLen: rodLength * S,
    standX: 0.14 * S,
    standZ: -0.04 * S,
    runnerH: 0.038 * S,
    runnerW: 0.22 * S,
    runnerD: 0.42 * S,
    frontPostZ: 0.12 * S,
    rearPostZ: -0.20 * S,
    forkY: 0.54 * S,
    buttRestY: 0.24 * S,
    rGrip: 0.022 * S,
    rBlankBase: 0.015 * S,
    rBlankTip: 0.0045 * S,
    rReelSpool: 0.032 * S,
    rBobber: 0.036 * S,
    boxX: -0.26 * S,
    boxZ: -0.02 * S,
    boxW: 0.34 * S,
    boxH: 0.19 * S,
    boxD: 0.24 * S,
    footH: 0.022 * S,
    lidH: 0.068 * S,
    archH: 0.048 * S,
    bucketX: 0.40 * S,
    bucketZ: -0.14 * S,
    rBucket: 0.112 * S,
    bucketH: 0.23 * S
  });

  const matWood = makeMat('mat_camp_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matCork = makeMat('mat_rod_cork', 'secondary_trim', { color: pal.cork, roughness: 0.84, metalness: 0.02, microKind: 'cork' });
  const matBlank = makeMat('mat_rod_blank', 'primary_surface', { color: pal.blank, roughness: 0.36, metalness: 0.12 });
  const matTackle = makeMat('mat_tackle_box', 'primary_surface', { color: pal.tackle, roughness: 0.44, metalness: 0.06 });
  const matLeather = makeMat('mat_camp_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matGunmetal = makeMat('mat_reel_metal', 'metal_hardware', { color: pal.gunmetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matBobberRed = makeMat('mat_bobber_red', 'cloth_accent', { color: pal.bobber, roughness: 0.20, metalness: 0.04 });
  const matCream = makeMat('mat_bobber_cream', 'cloth_accent', { color: pal.cream, roughness: 0.42, metalness: 0.04 });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', { color: '#58B8D8', roughness: 0.12, metalness: 0.08 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_camp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.woodland_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_rod_cork) matByName.mat_rod_cork.color.set(p.cork);
    if (matByName.mat_rod_blank) matByName.mat_rod_blank.color.set(p.blank);
    if (matByName.mat_tackle_box) matByName.mat_tackle_box.color.set(p.tackle);
    if (matByName.mat_camp_leather) matByName.mat_camp_leather.color.set(p.leather);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_reel_metal) matByName.mat_reel_metal.color.set(p.gunmetal);
    if (matByName.mat_bobber_red) matByName.mat_bobber_red.color.set(p.bobber);
    if (matByName.mat_bobber_cream) matByName.mat_bobber_cream.color.set(p.cream);
    if (matByName.mat_camp_glow) {
      matByName.mat_camp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_camp_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_camp_glow, gHex, 1.45);
    }
  });

  // ---- 1. Portable Wooden Camp Rod Stand ----
  const rodAssembly = makeGroup('rod_assembly');
  animGroup.add(rodAssembly);

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.runnerH, L.runnerD, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const runner = makeMesh(`stand_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matWood);
    runner.position.set(L.standX + sx * 0.082 * S, L.runnerH * 0.5, L.standZ);
    rodAssembly.add(runner);
  }
  runnerGeo.dispose();

  const crossBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH * 0.85, 0.058 * S, 0.010 * S, 2, 2.4));
  for (const [tag, pz] of [['front', L.frontPostZ], ['rear', L.rearPostZ]]) {
    const cb = makeMesh(`stand_crossbar_${tag}`, crossBaseGeo, matWood);
    cb.position.set(L.standX, L.runnerH + L.runnerH * 0.36, pz);
    rodAssembly.add(cb);
  }
  crossBaseGeo.dispose();

  const frontPostGeo = makeTaperedTube([
    [L.standX, L.runnerH * 0.8, L.frontPostZ],
    [L.standX, L.forkY * 0.55, L.frontPostZ],
    [L.standX, L.forkY - 0.04 * S, L.frontPostZ]
  ], [0.028 * S, 0.024 * S, 0.022 * S], 10, 10);
  rodAssembly.add(markNamedPart(makeMesh('stand_front_post', frontPostGeo, matWood)));
  frontPostGeo.dispose();

  for (const sx of [-1, 1]) {
    const tineGeo = makeTaperedTube([
      [L.standX, L.forkY - 0.052 * S, L.frontPostZ],
      [L.standX + sx * 0.036 * S, L.forkY - 0.010 * S, L.frontPostZ],
      [L.standX + sx * 0.044 * S, L.forkY + 0.046 * S, L.frontPostZ]
    ], [0.018 * S, 0.015 * S, 0.012 * S], 8, 8);
    rodAssembly.add(makeMesh(`stand_fork_tine_${sx > 0 ? 'l' : 'r'}`, tineGeo, matWood));
    tineGeo.dispose();
  }

  const rearPostGeo = makeTaperedTube([
    [L.standX, L.runnerH * 0.8, L.rearPostZ],
    [L.standX, L.buttRestY - 0.018 * S, L.rearPostZ]
  ], [0.026 * S, 0.022 * S], 8, 10);
  rodAssembly.add(markNamedPart(makeMesh('stand_rear_post', rearPostGeo, matWood)));
  rearPostGeo.dispose();

  const buttCupGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.018 * S],
    [0.036 * S, 0.052 * S], [0.026 * S, 0.052 * S], [0.024 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const buttCup = makeMesh('stand_butt_cup', buttCupGeo, matLeather);
  buttCup.position.set(L.standX, L.buttRestY - 0.024 * S, L.rearPostZ);
  buttCup.rotation.x = Math.PI * 0.26;
  rodAssembly.add(buttCup);
  buttCupGeo.dispose();

  makeStrutBetween('stand_brace_strut',
    [L.standX, L.buttRestY * 0.62, L.rearPostZ],
    [L.standX, L.forkY * 0.68, L.frontPostZ],
    [0.014 * S, 0.014 * S], matWood, { embed: 0.016 * S, parent: rodAssembly }
  );

  const lashingGeo = wrapRibbonOnSurface(0.024 * S, L.forkY - 0.11 * S, L.forkY - 0.04 * S, {
    turns: 4, samples: 36, thickness: 0.005 * S, width: 0.012 * S, profile: 'strap'
  });
  const lashingMesh = makeMesh('stand_leather_lashing', lashingGeo, matLeather);
  lashingMesh.position.set(L.standX, 0, L.frontPostZ);
  rodAssembly.add(lashingMesh);
  lashingGeo.dispose();

  // ---- 2. Hero Camping Fishing Rod ----
  const rodDy = L.forkY - L.buttRestY;
  const rodDz = L.frontPostZ - L.rearPostZ;
  const restSpan = Math.hypot(rodDy, rodDz);
  const ux = 0;
  const uy = rodDy / restSpan;
  const uz = rodDz / restSpan;
  const rodPitchX = Math.atan2(uz, uy);

  const evalRodAxis = (dist) => [
    L.standX + ux * dist,
    L.buttRestY + uy * dist,
    L.rearPostZ + uz * dist
  ];

  const handleLen = 0.36 * S;
  const handleOrigin = evalRodAxis(-0.04 * S);
  const handleGroup = makeGroup('rod_handle_group');
  handleGroup.position.set(handleOrigin[0], handleOrigin[1], handleOrigin[2]);
  handleGroup.rotation.x = rodPitchX;
  rodAssembly.add(handleGroup);

  const corkGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 1.12, 0], [L.rGrip * 1.18, 0.03 * S],
    [L.rGrip * 0.96, 0.11 * S], [L.rGrip * 1.06, 0.21 * S],
    [L.rGrip * 0.92, handleLen], [0, handleLen]
  ], 14);
  handleGroup.add(markNamedPart(makeMesh('rod_cork_handle', corkGeo, matCork)));
  corkGeo.dispose();

  const buttCapGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rGrip * 1.04, -0.022 * S], [L.rGrip * 1.24, -0.006 * S],
    [L.rGrip * 1.20, 0.022 * S], [0, 0.022 * S]
  ], 14);
  handleGroup.add(makeMesh('rod_butt_cap', buttCapGeo, matBrass));
  buttCapGeo.dispose();

  const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, 0.035 * S, 0.165 * S, {
    turns: 5, samples: 44, thickness: 0.004 * S, width: 0.013 * S, profile: 'strap'
  });
  handleGroup.add(makeMesh('rod_grip_wrap', gripWrapGeo, matLeather));
  gripWrapGeo.dispose();

  const reelSeatY = 0.22 * S;
  const seatGeo = makeLatheProfile([
    [0, reelSeatY - 0.055 * S], [L.rGrip * 1.22, reelSeatY - 0.055 * S],
    [L.rGrip * 1.26, reelSeatY - 0.038 * S], [L.rGrip * 1.14, reelSeatY - 0.032 * S],
    [L.rGrip * 1.14, reelSeatY + 0.032 * S], [L.rGrip * 1.26, reelSeatY + 0.038 * S],
    [L.rGrip * 1.22, reelSeatY + 0.055 * S], [0, reelSeatY + 0.055 * S]
  ], 14);
  handleGroup.add(markNamedPart(makeMesh('rod_reel_seat', seatGeo, matBrass)));
  seatGeo.dispose();

  // ---- 3. Spinning Reel with Articulated Crank Pivot ----
  const reelLocalY = reelSeatY;
  const reelLocalZ = L.rGrip + 0.058 * S;

  makeStrutBetween('reel_mount_foot',
    [0, reelLocalY, L.rGrip * 0.9],
    [0, reelLocalY, reelLocalZ - 0.01 * S],
    [0.010 * S, 0.012 * S], matGunmetal, { embed: 0.012 * S, parent: handleGroup }
  );

  const reelBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.044 * S, -0.026 * S], [0.036 * S, -0.026 * S], [0.046 * S, 0.010 * S],
    [0.018 * S, 0.032 * S], [-0.036 * S, 0.024 * S]
  ], 0.046 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
  const reelBody = markNamedPart(makeMesh('reel_housing_body', reelBodyGeo, matGunmetal));
  reelBody.position.set(0, reelLocalY - 0.008 * S, reelLocalZ + 0.012 * S);
  handleGroup.add(reelBody);
  reelBodyGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rReelSpool * 1.05, -0.024 * S], [L.rReelSpool * 1.05, -0.016 * S],
    [L.rReelSpool * 0.72, -0.014 * S], [L.rReelSpool * 0.72, 0.018 * S],
    [L.rReelSpool * 1.08, 0.020 * S], [L.rReelSpool * 1.08, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const spoolMesh = markNamedPart(makeMesh('reel_spool', spoolGeo, matBrass));
  spoolMesh.position.set(0, reelLocalY + 0.056 * S, reelLocalZ + 0.018 * S);
  handleGroup.add(spoolMesh);
  spoolGeo.dispose();

  const lineCoilGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rReelSpool * 0.94, -0.015 * S],
    [L.rReelSpool * 0.96, 0.002 * S], [L.rReelSpool * 0.94, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const lineCoil = makeMesh('reel_line_coil', lineCoilGeo, matCream);
  lineCoil.position.set(0, reelLocalY + 0.056 * S, reelLocalZ + 0.018 * S);
  handleGroup.add(lineCoil);
  lineCoilGeo.dispose();

  const dragKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const dragKnob = makeMesh('reel_drag_knob', dragKnobGeo, matBrass);
  dragKnob.position.set(0, reelLocalY - 0.044 * S, reelLocalZ + 0.012 * S);
  dragKnob.rotation.x = Math.PI;
  handleGroup.add(dragKnob);
  dragKnobGeo.dispose();

  const bailGeo = makeTaperedTube([
    [-L.rReelSpool * 1.15, reelLocalY + 0.030 * S, reelLocalZ + 0.018 * S],
    [-L.rReelSpool * 1.18, reelLocalY + 0.088 * S, reelLocalZ + 0.036 * S],
    [0, reelLocalY + 0.102 * S, reelLocalZ + 0.046 * S],
    [L.rReelSpool * 1.18, reelLocalY + 0.088 * S, reelLocalZ + 0.036 * S],
    [L.rReelSpool * 1.15, reelLocalY + 0.030 * S, reelLocalZ + 0.018 * S]
  ], 0.004 * S, 14, 6);
  handleGroup.add(makeMesh('reel_bail_arm', bailGeo, matBrass));
  bailGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('reel_crank_pivot', handleGroup,
    [0.026 * S, reelLocalY - 0.008 * S, reelLocalZ + 0.012 * S], {
      role: 'reel_crank',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }
  ));
  makeStrutBetween('reel_crank_arm', [0, 0, 0], [0.022 * S, -0.056 * S, 0.012 * S],
    [0.006 * S, 0.005 * S], matBrass, { embed: 0.006 * S, parent: crankPivot });
  const crankKnobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.014 * S, 0.012 * S], [0.012 * S, 0.030 * S], [0, 0.032 * S]
  ], 10);
  const crankKnob = makeMesh('reel_crank_knob', crankKnobGeo, matWood);
  crankKnob.position.set(0.022 * S, -0.056 * S, 0.012 * S);
  crankKnob.rotation.z = -Math.PI * 0.5;
  crankPivot.add(crankKnob);
  crankKnobGeo.dispose();

  // ---- 4. Tapered Bowed Fishing Rod Blank & Line Guides ----
  const blankStart = evalRodAxis(handleLen - 0.06 * S);
  const blankReach = L.rodLen - handleLen + 0.06 * S;
  const blankPts = [
    blankStart,
    evalRodAxis(handleLen + blankReach * 0.25),
    [
      L.standX,
      blankStart[1] + uy * blankReach * 0.55 - 0.02 * S,
      blankStart[2] + uz * blankReach * 0.55 + 0.03 * S
    ],
    [
      L.standX,
      blankStart[1] + uy * blankReach * 0.80 - 0.09 * S,
      blankStart[2] + uz * blankReach * 0.80 + 0.10 * S
    ],
    [
      L.standX,
      blankStart[1] + uy * blankReach * 0.96 - 0.21 * S,
      blankStart[2] + uz * blankReach * 0.96 + 0.20 * S
    ]
  ];
  const blankCurve = new THREE.CatmullRomCurve3(blankPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));

  const blankGeo = makeTaperedTube(blankPts, [
    L.rBlankBase, L.rBlankBase * 0.82, L.rBlankBase * 0.62, L.rBlankBase * 0.42, L.rBlankTip
  ], 24, 10);
  rodAssembly.add(markNamedPart(makeMesh('rod_tapered_blank', blankGeo, matBlank)));
  blankGeo.dispose();

  const guideFracs = [0.18, 0.38, 0.58, 0.78, 0.98];
  const lineAnchors = [];
  const reelExitWorld = new THREE.Vector3(0, reelLocalY + 0.088 * S, reelLocalZ + 0.036 * S);
  handleGroup.updateMatrixWorld(true);
  reelExitWorld.applyMatrix4(handleGroup.matrixWorld);
  lineAnchors.push([reelExitWorld.x, reelExitWorld.y, reelExitWorld.z]);

  for (const [gi, t] of guideFracs.entries()) {
    const pt = blankCurve.getPoint(t);
    const tan = blankCurve.getTangent(t).normalize();
    const downNormal = new THREE.Vector3(0, -tan.z, tan.y).normalize();
    const rGuide = (0.016 - gi * 0.0022) * S;
    const standOff = rGuide + (0.015 - gi * 0.0018) * S;
    const ringPos = pt.clone().addScaledVector(downNormal, standOff);

    const ringGeo = new THREE.TorusGeometry(rGuide, 0.0026 * S, 6, 12);
    const ringMesh = makeMesh(`rod_guide_ring_${gi + 1}`, ringGeo, matGunmetal);
    ringMesh.position.copy(ringPos);
    ringMesh.lookAt(ringPos.clone().add(tan));
    rodAssembly.add(ringMesh);
    ringGeo.dispose();

    makeStrutBetween(`rod_guide_foot_${gi + 1}`,
      [pt.x, pt.y, pt.z],
      [ringPos.x - downNormal.x * rGuide * 0.85, ringPos.y - downNormal.y * rGuide * 0.85, ringPos.z - downNormal.z * rGuide * 0.85],
      [0.0032 * S, 0.0026 * S], matBrass, { embed: 0.004 * S, parent: rodAssembly }
    );

    if (gi === 1 || gi === 3) {
      const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBlankBase * (0.95 - t * 0.45), -0.018 * S],
        [L.rBlankBase * (0.95 - t * 0.45), 0.018 * S], [0, 0.018 * S]
      ], 10);
      const collar = makeMesh(`rod_ferrule_${gi}`, collarGeo, matBrass);
      collar.position.copy(pt);
      collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      rodAssembly.add(collar);
      collarGeo.dispose();
    }

    lineAnchors.push([ringPos.x, ringPos.y, ringPos.z]);
  }

  const rodLineGeo = makeTaperedTube(lineAnchors, 0.0018 * S, 20, 6);
  rodAssembly.add(makeMesh('fishing_line_upper', rodLineGeo, matCream, false));
  rodLineGeo.dispose();

  // ---- 5. Articulated Hanging Bobber & Luminous Night Lure ----
  const tipAnchor = lineAnchors[lineAnchors.length - 1];
  const dropLen = Math.min(0.62 * S, Math.max(0.32 * S, tipAnchor[1] * 0.46));

  const bobberPivot = markNamedPart(mountPivotAtLocal('bobber_pivot', rodAssembly, tipAnchor, {
    role: 'pendulum_lure',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-30, 30], z: [-30, 30] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.6 }
  }));

  const dropLineGeo = makeTaperedTube([
    [0, 0, 0], [0, -dropLen * 0.5, 0.004 * S], [0, -dropLen, 0]
  ], 0.0018 * S, 10, 6);
  bobberPivot.add(makeMesh('fishing_line_drop', dropLineGeo, matCream, false));
  dropLineGeo.dispose();

  const bobberY = -dropLen * 0.62;
  const bobTopGeo = makeLatheProfile([
    [0, 0], [L.rBobber, 0], [L.rBobber * 0.96, L.rBobber * 0.45],
    [L.rBobber * 0.65, L.rBobber * 0.85], [0, L.rBobber]
  ], 14);
  const bobTop = markNamedPart(makeMesh('bobber_float_top', bobTopGeo, matBobberRed));
  bobTop.position.set(0, bobberY, 0);
  bobberPivot.add(bobTop);
  bobTopGeo.dispose();

  const bobBotGeo = makeLatheProfile([
    [0, -L.rBobber], [L.rBobber * 0.65, -L.rBobber * 0.85],
    [L.rBobber * 0.96, -L.rBobber * 0.45], [L.rBobber, 0], [0, 0]
  ], 14);
  const bobBot = makeMesh('bobber_float_bottom', bobBotGeo, matCream);
  bobBot.position.set(0, bobberY, 0);
  bobberPivot.add(bobBot);
  bobBotGeo.dispose();

  const bobStemGeo = makeLatheProfile([
    [0, -L.rBobber * 1.45], [0.006 * S, -L.rBobber * 1.45],
    [0.006 * S, L.rBobber * 1.55], [0, L.rBobber * 1.55]
  ], 8);
  const bobStem = makeMesh('bobber_stem', bobStemGeo, matBrass);
  bobStem.position.set(0, bobberY, 0);
  bobberPivot.add(bobStem);
  bobStemGeo.dispose();

  const lureY = -dropLen;
  const lureBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.036 * S], [0.020 * S, 0.010 * S], [0.015 * S, -0.028 * S],
    [0, -0.044 * S], [-0.015 * S, -0.028 * S], [-0.020 * S, 0.010 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }), 0.14);
  const lureBody = markNamedPart(makeMesh('fishing_spoon_lure', lureBodyGeo, matBrass));
  lureBody.position.set(0, lureY - 0.024 * S, 0);
  bobberPivot.add(lureBody);
  lureBodyGeo.dispose();

  const lureGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const lureGlow = makeMesh('fishing_lure_glow', lureGlowGeo, matGlow, false);
  lureGlow.position.set(0, lureY - 0.022 * S, 0.008 * S);
  bobberPivot.add(lureGlow);
  lureGlowGeo.dispose();

  // ---- 6. Openable Camp Tackle Box (hinge_mechanism lid_pivot) ----
  const tackleGroup = makeGroup('tackle_box_group');
  animGroup.add(tackleGroup);

  const boxBaseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.026 * S, L.boxH * 0.72, 0.010 * S, { upAxis: '+y' });
  const boxBase = markNamedPart(makeMesh('tackle_box_base', boxBaseGeo, matTackle));
  boxBase.position.set(L.boxX, L.footH + L.boxH * 0.5, L.boxZ);
  tackleGroup.add(boxBase);
  boxBaseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.footH, 0.048 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tackle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGunmetal);
      foot.position.set(L.boxX + sx * (L.boxW * 0.5 - 0.032 * S), L.footH * 0.5, L.boxZ + sz * (L.boxD * 0.5 - 0.032 * S));
      tackleGroup.add(foot);
    }
  }
  footGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const latch = markNamedPart(makeMesh('tackle_front_latch', latchGeo, matBrass));
  latch.position.set(L.boxX, L.footH + L.boxH - 0.028 * S, L.boxZ + L.boxD * 0.5 + 0.006 * S);
  tackleGroup.add(latch);
  latchGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hk = makeMesh(`tackle_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    hk.position.set(L.boxX + sx * (L.boxW * 0.28), L.footH + L.boxH, L.boxZ - L.boxD * 0.5 - 0.006 * S);
    tackleGroup.add(hk);
  }
  hingeKnuckleGeo.dispose();

  const dividerGeo = makeRoundedBox(0.012 * S, L.boxH * 0.52, L.boxD - 0.064 * S, 0.003 * S, 1, 2.5);
  for (const dx of [-0.055 * S, 0.055 * S]) {
    const div = makeMesh(`tackle_divider_${dx > 0 ? 'l' : 'r'}`, dividerGeo, matWood);
    div.position.set(L.boxX + dx, L.footH + L.boxH * 0.52, L.boxZ);
    tackleGroup.add(div);
  }
  dividerGeo.dispose();

  const spareBobGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  for (const [si, sx, sz, matChoice] of [
    [1, -0.095 * S, 0.02 * S, matBobberRed],
    [2, 0.0, -0.02 * S, matBrass],
    [3, 0.095 * S, 0.01 * S, matCream]
  ]) {
    const sb = makeMesh(`tackle_spare_lure_${si}`, spareBobGeo, matChoice);
    sb.position.set(L.boxX + sx, L.footH + L.boxH * 0.46, L.boxZ + sz);
    tackleGroup.add(sb);
  }
  spareBobGeo.dispose();

  const badgeMat = makeCanvasDecal('mat_tackle_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP ANGLER', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('tackle_front_badge', boxBase, badgeMat, [0.16 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: tackleGroup
  });

  const lidHingeY = L.footH + L.boxH;
  const lidHingeZ = L.boxZ - L.boxD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', tackleGroup, [L.boxX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.01, L.lidH, L.boxD, L.boxD * 1.01, L.archH, {
    hollow: true, wallThickness: 0.020 * S
  });
  const lidMesh = markNamedPart(makeMesh('tackle_box_lid', lidGeo, matTackle));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.030 * S, 0.032 * S, L.lidH + 0.010 * S, L.boxD + 0.014 * S, L.boxD + 0.016 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [bi, bx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const band = makeMesh(`tackle_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const handleArcGeo = makeTaperedTube([
    [-0.068 * S, L.lidH + L.archH - 0.008 * S, L.boxD * 0.5],
    [-0.056 * S, L.lidH + L.archH + 0.048 * S, L.boxD * 0.5],
    [0.056 * S, L.lidH + L.archH + 0.048 * S, L.boxD * 0.5],
    [0.068 * S, L.lidH + L.archH - 0.008 * S, L.boxD * 0.5]
  ], 0.010 * S, 12, 8);
  lidOffset.add(makeMesh('tackle_lid_handle', handleArcGeo, matLeather));
  handleArcGeo.dispose();

  // ---- 7. Optional Camp Gear: Bait Bucket & Hanging Brass Camp Lantern ----
  if (hasCampGear) {
    const bucketGeo = makeLatheProfile([
      [0, 0], [L.rBucket * 0.84, 0], [L.rBucket, L.bucketH],
      [L.rBucket * 0.88, L.bucketH], [L.rBucket * 0.78, L.bucketH * 0.25], [0, L.bucketH * 0.25]
    ], 16);
    const bucket = markNamedPart(makeMesh('camp_bait_bucket', bucketGeo, matWood));
    bucket.position.set(L.bucketX, 0, L.bucketZ);
    bucket.rotation.y = (rand() - 0.5) * 0.25;
    animGroup.add(bucket);
    bucketGeo.dispose();

    for (const [hi, hy, hr] of [[1, 0.055 * S, L.rBucket * 0.90], [2, L.bucketH - 0.042 * S, L.rBucket * 0.99]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.008 * S, 8, 18);
      const hoop = makeMesh(`bucket_brass_hoop_${hi}`, hoopGeo, matBrass);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.bucketX, hy, L.bucketZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const waterGeo = makeLatheProfile([
      [0, L.bucketH * 0.72], [L.rBucket * 0.88, L.bucketH * 0.72],
      [L.rBucket * 0.88, L.bucketH * 0.76], [0, L.bucketH * 0.76]
    ], 14);
    const waterMesh = makeMesh('bucket_water_surface', waterGeo, matWater);
    waterMesh.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const ropeBailGeo = makeTaperedTube([
      [L.bucketX - L.rBucket * 0.96, L.bucketH - 0.02 * S, L.bucketZ],
      [L.bucketX - L.rBucket * 0.75, L.bucketH + 0.085 * S, L.bucketZ + 0.04 * S],
      [L.bucketX + L.rBucket * 0.75, L.bucketH + 0.085 * S, L.bucketZ + 0.04 * S],
      [L.bucketX + L.rBucket * 0.96, L.bucketH - 0.02 * S, L.bucketZ]
    ], 0.008 * S, 14, 8);
    animGroup.add(makeMesh('bucket_rope_handle', ropeBailGeo, matCream));
    ropeBailGeo.dispose();

    // Brass Mini Camp Lantern hanging from front rod-stand post
    const hookY = L.forkY - 0.14 * S;
    const lanX = L.standX + 0.115 * S;
    const lanZ = L.frontPostZ;
    const hookGeo = makeTaperedTube([
      [L.standX - 0.008 * S, hookY, lanZ],
      [L.standX + 0.065 * S, hookY + 0.018 * S, lanZ],
      [lanX, hookY + 0.006 * S, lanZ],
      [lanX, hookY - 0.026 * S, lanZ]
    ], 0.006 * S, 12, 8);
    rodAssembly.add(makeMesh('stand_lantern_hook', hookGeo, matBrass));
    hookGeo.dispose();

    const lanTopY = hookY - 0.024 * S;
    const lanH = 0.135 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.052 * S, 0.022 * S], [0.038 * S, 0.038 * S], [0, 0.038 * S]
    ], 14);
    const lanBase = markNamedPart(makeMesh('camp_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, lanTopY - lanH, lanZ);
    rodAssembly.add(lanBase);
    lanBaseGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.038 * S, 0.024 * S], [0.016 * S, 0.036 * S], [0, 0.038 * S]
    ], 14);
    const lanCap = makeMesh('camp_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, lanTopY - 0.034 * S, lanZ);
    rodAssembly.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.008 * S], [0.020 * S, 0.038 * S], [0.008 * S, 0.056 * S], [0, 0.062 * S]
    ], 12);
    const lanCore = makeMesh('camp_lantern_core', lanCoreGeo, matGlow, false);
    lanCore.position.set(lanX, lanTopY - lanH + 0.034 * S, lanZ);
    rodAssembly.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.038 * S, 0.035 * S], [0.034 * S, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const lanGlass = makeMesh('camp_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - lanH + 0.034 * S, lanZ);
    rodAssembly.add(lanGlass);
    lanGlassGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`camp_lantern_guard_${sx > 0 ? 'l' : 'r'}`,
        [lanX + sx * 0.042 * S, lanTopY - lanH + 0.022 * S, lanZ],
        [lanX + sx * 0.044 * S, lanTopY - 0.032 * S, lanZ],
        [0.0035 * S, 0.0035 * S], matBrass, { embed: 0.006 * S, parent: rodAssembly }
      );
    }
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', tackleGroup, [L.boxX, L.footH + L.boxH * 0.55, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.standX - 0.10 * S, 0.01 * S, L.frontPostZ + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(tackleGroup, {
    name: 'col_tackle_box',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rodAssembly, {
    name: 'col_fishing_rod_stand',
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