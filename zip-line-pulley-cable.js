// Asset: zip_line_pulley_cable | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tandem zip-line pulley trolley on a tensioned steel cable between twin ground-anchored trail pylons.
// Rig: hinge_mechanism (prismatic trolley slide + rotary grooved sheaves + hinged brake lever & handlebar yoke).

export const meta = {
  id: 'zip_line_pulley_cable',
  name: 'Zip Line Pulley Cable',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_traversal', 'sliding_pulley', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'zipline', 'pulley', 'cable', 'adventure', 'traversal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Suspended rider harness or sling seat anchor beneath the trolley handlebar',
    top_stack: 'Top center of the pulley trolley bridge for attaching beacons or status VFX',
    slot_1: 'Left handlebar grip anchor for rider hand IK',
    slot_2: 'Right handlebar grip anchor for rider hand IK'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_orange',
      options: ['alpine_orange', 'ranger_olive', 'rescue_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cableSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.7,
      max: 2.8,
      step: 0.1
    },
    hasSeatSling: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trolleyPos: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.15,
      max: 0.85,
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
      label: 'Alpine Trail Zip Line',
      values: { colorway: 'alpine_orange', accentColor: '', cableSpan: 2.2, hasSeatSling: true, trolleyPos: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sprint Trolley',
      values: { colorway: 'ranger_olive', accentColor: '', cableSpan: 1.7, hasSeatSling: false, trolleyPos: 0.35, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Canyon Rescue Line',
      values: { colorway: 'rescue_cobalt', accentColor: '', cableSpan: 2.8, hasSeatSling: true, trolleyPos: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Zip Line',
      values: { colorway: 'rescue_cobalt', accentColor: '#00E5FF', cableSpan: 2.3, hasSeatSling: true, trolleyPos: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Handlebar-Only Line',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', cableSpan: 2.5, hasSeatSling: false, trolleyPos: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_carabiner_kit',
    'wooden_trail_signpost',
    'adventure_rope_bridge',
    'solar_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_orange', 'ranger_olive', 'rescue_cobalt'], 'alpine_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cableSpan = clamp(options.cableSpan, 1.7, 2.8, 2.2);
  const hasSeatSling = options.hasSeatSling !== undefined ? Boolean(options.hasSeatSling) : true;
  const trolleyPos = clamp(options.trolleyPos, 0.15, 0.85, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cableSpan, hasSeatSling, trolleyPos, nightMode, scale: scaleVal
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
    alpine_orange: {
      shell: '#E05A2B',
      wood: '#94633A',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      strap: '#2F3640',
      rubber: '#262B32',
      stone: '#7A828E',
      glow: '#FF9E2C'
    },
    ranger_olive: {
      shell: '#3B8C5A',
      wood: '#7E5430',
      iron: '#333A42',
      steel: '#B2BEC9',
      brass: '#CCA048',
      strap: '#5A3A22',
      rubber: '#24292E',
      stone: '#727A84',
      glow: '#FFAE38'
    },
    rescue_cobalt: {
      shell: '#2F6FD6',
      wood: '#8A5D38',
      iron: '#343C48',
      steel: '#C2CDD8',
      brass: '#E2B44F',
      strap: '#C93B4B',
      rubber: '#22272F',
      stone: '#7D8590',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const span = cableSpan * S;
  const halfSpan = span * 0.5;
  const plinthW = 0.28 * S;
  const plinthH = 0.10 * S;
  const plinthD = 0.28 * S;
  const postW = 0.14 * S;
  const postD = 0.14 * S;
  const postH = 1.62 * S;
  const postTopY = plinthH + postH;
  const cableY = plinthH + postH * 0.84;
  const rCable = 0.012 * S;
  const rSheave = 0.072 * S;
  const rSheaveGroove = 0.056 * S;
  const sheaveThick = 0.036 * S;
  const sheaveHalfX = 0.105 * S;
  const sheaveLocalY = rSheaveGroove + rCable * 0.68;
  const cheekThick = 0.018 * S;
  const cheekZ = sheaveThick * 0.5 + cheekThick * 0.5 + 0.008 * S;
  const trolleyW = 0.34 * S;
  const trolleyTopY = sheaveLocalY + rSheave + 0.026 * S;
  const trolleyBotY = -rCable - 0.078 * S;
  const leverLocalY = trolleyTopY + 0.012 * S;
  const handlePivotLocalY = trolleyBotY - 0.024 * S;
  const handleBarY = -0.22 * S;
  const handleHalfW = 0.19 * S;
  const rGrip = 0.022 * S;
  const seatDropY = -0.68 * S;
  const seatW = 0.34 * S;
  const seatD = 0.16 * S;
  const seatH = 0.034 * S;
  const bumperStopX = halfSpan - postW * 0.5 - 0.19 * S;
  const slideHalf = Math.max(0.22 * S, bumperStopX - trolleyW * 0.5 - 0.04 * S);
  const trolleyX = (trolleyPos - 0.5) * 2.0 * slideHalf;
  const sheaveSpinZ = -trolleyX / Math.max(0.01, rSheaveGroove);
  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, span, halfSpan, plinthW, plinthH, plinthD, postW, postD, postH, postTopY,
    cableY, rCable, rSheave, rSheaveGroove, sheaveThick, sheaveHalfX, sheaveLocalY,
    cheekThick, cheekZ, trolleyW, trolleyTopY, trolleyBotY, leverLocalY,
    handlePivotLocalY, handleBarY, handleHalfW, rGrip, seatDropY, seatW, seatD, seatH,
    bumperStopX, slideHalf, trolleyX, sheaveSpinZ, hasSeatSling
  });

  const matShell = makeMat('mat_zip_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.42, weathering: weather
  });
  const matWood = makeMat('mat_zip_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weather
  });
  const matIron = makeMat('mat_zip_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, weathering: weather
  });
  const matSteel = makeMat('mat_zip_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_zip_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_zip_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_zip_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_zip_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_zip_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_zip_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_zip_shell) matByName.mat_zip_shell.color.set(p.shell);
    if (matByName.mat_zip_wood) matByName.mat_zip_wood.color.set(p.wood);
    if (matByName.mat_zip_iron) matByName.mat_zip_iron.color.set(p.iron);
    if (matByName.mat_zip_steel) matByName.mat_zip_steel.color.set(p.steel);
    if (matByName.mat_zip_brass) matByName.mat_zip_brass.color.set(p.brass);
    if (matByName.mat_zip_strap) matByName.mat_zip_strap.color.set(p.strap);
    if (matByName.mat_zip_glow) {
      matByName.mat_zip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_zip_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_zip_glow, gHex, 1.45);
    }
  });

  // ---- 1. Twin Ground-Anchored Trail Pylons & Tension Hardware ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.92 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048 * S, 0.055 * S, L.postD + 0.048 * S, 0.010 * S, { segments: 1, smoothness: smooth }));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.02 * S, L.postD, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.95 }));
  const footpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.16 * S, 0.010 * S, { segments: 1, smoothness: smooth }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.042 * S, 0.042 * S, L.postD + 0.042 * S, 0.010 * S, { segments: 2, smoothness: smooth, taper: 0.88 }));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, L.postD + 0.036 * S, 0.012 * S, { segments: 1, smoothness: smooth }));
  const turnbuckleGeo = makeLatheProfile([
    [0, -0.065 * S], [0.014 * S, -0.065 * S], [0.024 * S, -0.045 * S],
    [0.024 * S, 0.045 * S], [0.014 * S, 0.065 * S], [0, 0.065 * S]
  ], lodSeg(12, 8));
  const bumperGeo = makeLatheProfile([
    [0, -0.045 * S], [0.028 * S, -0.045 * S], [0.038 * S, -0.028 * S],
    [0.034 * S, 0.0], [0.038 * S, 0.028 * S], [0.028 * S, 0.045 * S], [0, 0.045 * S]
  ], lodSeg(14, 8));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.046 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.022 * S], [0.038 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  const beaconGlassGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.055 * S], [0.026 * S, 0.075 * S], [0, 0.082 * S]
  ], lodSeg(14, 8));
  const beaconCoreGeo = new THREE.SphereGeometry(0.019 * S, lodSeg(10, 6), lodSeg(8, 6));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 8);

  const pylonGroups = [];
  for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
    const pGroup = makeGroup(`anchor_pylon_${sideTag}`);
    const px = sgn * L.halfSpan;

    const plinth = markNamedPart(makeMesh(`pylon_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    const collar = makeMesh(`pylon_collar_${sideTag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.022 * S, 0);
    pGroup.add(collar);

    const post = markNamedPart(makeMesh(`pylon_post_${sideTag}`, postGeo, matWood));
    post.position.set(px, L.plinthH + L.postH * 0.5 - 0.008 * S, 0);
    pGroup.add(post);

    // Outward tension backstay strut grounded on flat footpad
    const footX = px + sgn * 0.34 * S;
    const footpad = makeMesh(`pylon_backstay_foot_${sideTag}`, footpadGeo, matStone);
    footpad.position.set(footX, 0.024 * S, 0);
    pGroup.add(footpad);

    makeStrutBetween(
      `pylon_backstay_strut_${sideTag}`,
      [px + sgn * L.postW * 0.32, L.cableY - 0.08 * S, 0],
      [footX, 0.036 * S, 0],
      [0.026 * S, 0.028 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: pGroup }
    );

    // Cable anchor clevis & bolts
    const clevis = makeMesh(`pylon_clevis_${sideTag}`, clevisGeo, matIron);
    clevis.position.set(px - sgn * (L.postW * 0.5 + 0.014 * S), L.cableY, 0);
    pGroup.add(clevis);

    for (const bz of [-1, 1]) {
      const bolt = makeMesh(`pylon_clevis_bolt_${sideTag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(px - sgn * (L.postW * 0.5 + 0.014 * S), L.cableY + 0.032 * S, bz * (L.postD * 0.5 + 0.018 * S));
      pGroup.add(bolt);
    }

    // Turnbuckle tensioner, cable clamp & rubber spring brake bumper
    const turnbuckle = makeMesh(`cable_turnbuckle_${sideTag}`, turnbuckleGeo, matBrass);
    turnbuckle.rotation.z = Math.PI / 2;
    turnbuckle.position.set(px - sgn * (L.postW * 0.5 + 0.095 * S), L.cableY, 0);
    pGroup.add(turnbuckle);

    const cableClamp = makeMesh(`cable_clamp_${sideTag}`, clampGeo, matIron);
    cableClamp.position.set(px - sgn * (L.postW * 0.5 + 0.155 * S), L.cableY, 0);
    pGroup.add(cableClamp);

    const bumper = makeMesh(`cable_brake_bumper_${sideTag}`, bumperGeo, matRubber);
    bumper.rotation.z = Math.PI / 2;
    bumper.position.set(px - sgn * (L.postW * 0.5 + 0.215 * S), L.cableY, 0);
    pGroup.add(bumper);

    // Top weather cap & solar trail beacon lantern
    const cap = makeMesh(`pylon_cap_${sideTag}`, capGeo, matIron);
    cap.position.set(px, L.postTopY + 0.015 * S, 0);
    pGroup.add(cap);

    const bBase = makeMesh(`pylon_beacon_base_${sideTag}`, beaconBaseGeo, matIron);
    bBase.position.set(px, L.postTopY + 0.034 * S, 0);
    pGroup.add(bBase);

    const bCore = makeMesh(`pylon_beacon_core_${sideTag}`, beaconCoreGeo, matGlow, false);
    bCore.position.set(px, L.postTopY + 0.088 * S, 0);
    pGroup.add(bCore);

    const bGlass = makeMesh(`pylon_beacon_glass_${sideTag}`, beaconGlassGeo, matGlass, false);
    bGlass.position.set(px, L.postTopY + 0.056 * S, 0);
    pGroup.add(bGlass);

    animGroup.add(pGroup);
    pylonGroups.push({ tag: sideTag, group: pGroup });
  }
  plinthGeo.dispose(); collarGeo.dispose(); postGeo.dispose(); footpadGeo.dispose();
  capGeo.dispose(); clevisGeo.dispose(); turnbuckleGeo.dispose(); bumperGeo.dispose();
  clampGeo.dispose(); beaconBaseGeo.dispose(); beaconGlassGeo.dispose(); beaconCoreGeo.dispose();
  boltGeo.dispose();

  // ---- 2. Tensioned Braided Steel Cable ----
  const cableEndX = L.halfSpan - L.postW * 0.5;
  const cableGeo = makeTaperedTube(
    [[-cableEndX, L.cableY, 0], [0, L.cableY, 0], [cableEndX, L.cableY, 0]],
    L.rCable,
    lodSeg(18, 10),
    lodSeg(12, 8)
  );
  const cableMesh = markNamedPart(makeMesh('zipline_steel_cable', cableGeo, matSteel));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 3. Sliding Tandem Pulley Trolley (Prismatic Slide Pivot) ----
  const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.cableY, 0], {
    role: 'trolley_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideHalf, L.slideHalf] },
    defaultOpenRatio: trolleyPos
  }));
  const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_slide_offset', { pos: [L.trolleyX, 0, 0] });

  // Sculpted G2 side cheek plates (front +Z and rear -Z)
  const cheekPts = [
    [-L.trolleyW * 0.5, L.sheaveLocalY + 0.02 * S],
    [-L.trolleyW * 0.34, L.trolleyTopY],
    [L.trolleyW * 0.34, L.trolleyTopY],
    [L.trolleyW * 0.5, L.sheaveLocalY + 0.02 * S],
    [L.trolleyW * 0.42, -0.015 * S],
    [L.trolleyW * 0.20, L.trolleyBotY],
    [-L.trolleyW * 0.20, L.trolleyBotY],
    [-L.trolleyW * 0.42, -0.015 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const cheekFront = markNamedPart(makeMesh('trolley_cheek_front', cheekGeo, matShell));
  cheekFront.position.set(0, 0, L.cheekZ);
  trolleyOffset.add(cheekFront);

  const cheekBack = markNamedPart(makeMesh('trolley_cheek_back', cheekGeo, matShell));
  cheekBack.position.set(0, 0, -L.cheekZ);
  trolleyOffset.add(cheekBack);
  cheekGeo.dispose();

  // Top bridge cowling & bottom carabiner yoke block
  const bridgeDepth = L.cheekZ * 2 + L.cheekThick * 0.72;
  const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW * 0.68, 0.036 * S, bridgeDepth, 0.010 * S, { segments: 2, smoothness: smooth }));
  const topBridge = markNamedPart(makeMesh('trolley_top_bridge', topBridgeGeo, matIron));
  topBridge.position.set(0, L.trolleyTopY - 0.008 * S, 0);
  trolleyOffset.add(topBridge);
  topBridgeGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.trolleyW * 0.36, 0.012 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const ledStrip = makeMesh('trolley_status_led', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.trolleyTopY + 0.010 * S, bridgeDepth * 0.5 - 0.006 * S);
  trolleyOffset.add(ledStrip);
  ledStripGeo.dispose();

  const botYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW * 0.38, 0.044 * S, bridgeDepth - 0.008 * S, 0.010 * S, { segments: 2, smoothness: smooth }));
  const botYoke = markNamedPart(makeMesh('trolley_bottom_yoke', botYokeGeo, matIron));
  botYoke.position.set(0, L.trolleyBotY + 0.022 * S, 0);
  trolleyOffset.add(botYoke);
  botYokeGeo.dispose();

  // Front & back trolley rivets + capacity badge decal
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sz of [-1, 1]) {
    for (const [ri, rx, ry] of [[1, -0.11, 0.015], [2, 0.11, 0.015], [3, 0, -0.056]]) {
      const rv = makeMesh(`trolley_rivet_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matBrass);
      rv.position.set(rx * S, ry * S, sz * (L.cheekZ + L.cheekThick * 0.5 + 0.002 * S));
      trolleyOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_trolley_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZIP 150KG', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('>> TANDEM >>', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.20 });

  mountSurfaceDecal('trolley_capacity_badge', cheekFront, matBadgeDecal, [0.15 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: trolleyOffset
  });

  // ---- 4. Twin Rotary Grooved Pulley Sheaves ----
  const halfT = L.sheaveThick * 0.5;
  const sheaveGeo = makeLatheProfile([
    [0, -halfT],
    [L.rSheave * 0.96, -halfT],
    [L.rSheave, -halfT * 0.78],
    [L.rSheave, -halfT * 0.48],
    [L.rSheaveGroove, 0],
    [L.rSheave, halfT * 0.48],
    [L.rSheave, halfT * 0.78],
    [L.rSheave * 0.96, halfT],
    [0, halfT]
  ], lodSeg(22, 12));
  const axleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, bridgeDepth + 0.022 * S, 10);
  const hubCapGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.014 * S, 10);

  for (const [sTag, sx] of [['l', -L.sheaveHalfX], ['r', L.sheaveHalfX]]) {
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${sTag}_pivot`, trolleyOffset, [sx, L.sheaveLocalY, 0], {
      role: 'pulley_sheave',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const wheelSpin = makeOffsetGroup(wheelPivot, `wheel_${sTag}_spin_offset`, { rot: [0, 0, L.sheaveSpinZ] });

    const sheaveMesh = markNamedPart(makeMesh(`pulley_sheave_${sTag}`, sheaveGeo, matSteel));
    sheaveMesh.rotation.x = Math.PI / 2;
    wheelSpin.add(sheaveMesh);

    const axleMesh = makeMesh(`pulley_axle_${sTag}`, axleGeo, matIron);
    axleMesh.rotation.x = Math.PI / 2;
    wheelSpin.add(axleMesh);

    for (const sz of [-1, 1]) {
      const capMesh = makeMesh(`pulley_hub_${sTag}_${sz > 0 ? 'f' : 'b'}`, hubCapGeo, matBrass);
      capMesh.rotation.x = Math.PI / 2;
      capMesh.position.set(0, 0, sz * (L.cheekZ + L.cheekThick * 0.5 + 0.005 * S));
      wheelSpin.add(capMesh);
    }
  }
  sheaveGeo.dispose(); axleGeo.dispose(); hubCapGeo.dispose();

  // ---- 5. Hinged Friction Brake Lever (Mandatory hinge_mechanism lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', trolleyOffset, [L.sheaveHalfX * 0.52, L.leverLocalY, 0], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 18] },
    defaultOpenRatio: 0
  }));
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.006 * S, { segments: 1, smoothness: smooth }));
  const leverArm = markNamedPart(makeMesh('brake_lever_arm', leverArmGeo, matIron));
  leverArm.position.set(0.062 * S, 0.028 * S, 0);
  leverArm.rotation.z = 0.34;
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, -0.036 * S], [0.015 * S, -0.036 * S], [0.019 * S, -0.022 * S],
    [0.019 * S, 0.022 * S], [0.015 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(12, 8));
  const leverGrip = makeMesh('brake_lever_grip', leverGripGeo, matRubber);
  leverGrip.rotation.z = Math.PI / 2 - 0.34;
  leverGrip.position.set(0.125 * S, 0.052 * S, 0);
  leverPivot.add(leverGrip);
  leverGripGeo.dispose();

  const brakePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.032 * S, 0.006 * S, { segments: 1, smoothness: 2.2 }));
  const brakePad = makeMesh('brake_friction_pad', brakePadGeo, matRubber);
  brakePad.position.set(-0.048 * S, -0.028 * S, 0);
  leverPivot.add(brakePad);
  brakePadGeo.dispose();

  // ---- 6. Swinging Carabiner, T-Bar Handlebar & Optional Sling Seat ----
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', trolleyOffset, [0, L.handlePivotLocalY, 0], {
    role: 'handlebar_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));

  const carabinerPts = [
    [-0.024 * S, 0.028 * S, 0],
    [0.024 * S, 0.028 * S, 0],
    [0.032 * S, -0.018 * S, 0],
    [0.018 * S, -0.068 * S, 0],
    [-0.018 * S, -0.068 * S, 0],
    [-0.032 * S, -0.018 * S, 0]
  ];
  const carabinerGeo = makeTaperedTube(carabinerPts, 0.011 * S, lodSeg(18, 10), lodSeg(10, 6), { closed: true });
  const carabinerMesh = markNamedPart(makeMesh('trolley_carabiner', carabinerGeo, matBrass));
  handlePivot.add(carabinerMesh);
  carabinerGeo.dispose();

  makeStrutBetween(
    'handlebar_drop_stem',
    [0, -0.062 * S, 0],
    [0, L.handleBarY, 0],
    [0.017 * S, 0.019 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 10, parent: handlePivot }
  );

  const clampHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.052 * S, 0.012 * S, { segments: 2, smoothness: smooth }));
  const clampHub = markNamedPart(makeMesh('handlebar_center_clamp', clampHubGeo, matShell));
  clampHub.position.set(0, L.handleBarY, 0);
  handlePivot.add(clampHub);
  clampHubGeo.dispose();

  const barCoreGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.handleHalfW * 2.04, 10);
  const barCore = makeMesh('handlebar_steel_bar', barCoreGeo, matSteel);
  barCore.rotation.z = Math.PI / 2;
  barCore.position.set(0, L.handleBarY, 0);
  handlePivot.add(barCore);
  barCoreGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.068 * S], [L.rGrip * 0.88, -0.068 * S], [L.rGrip * 1.08, -0.056 * S],
    [L.rGrip, -0.020 * S], [L.rGrip, 0.020 * S],
    [L.rGrip * 1.08, 0.056 * S], [L.rGrip * 0.88, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(14, 8));
  const endCapGeo = new THREE.SphereGeometry(L.rGrip * 0.96, 10, 8);
  for (const [gTag, sx] of [['l', -1], ['r', 1]]) {
    const grip = markNamedPart(makeMesh(`handlebar_grip_${gTag}`, gripGeo, matRubber));
    grip.rotation.z = Math.PI / 2;
    grip.position.set(sx * (L.handleHalfW - 0.068 * S), L.handleBarY, 0);
    handlePivot.add(grip);

    const endCap = makeMesh(`handlebar_cap_${gTag}`, endCapGeo, matShell);
    endCap.position.set(sx * (L.handleHalfW + 0.004 * S), L.handleBarY, 0);
    handlePivot.add(endCap);
  }
  gripGeo.dispose(); endCapGeo.dispose();

  // Optional Adventure Sling Seat (Structure Knob)
  if (L.hasSeatSling) {
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.3 }));
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.014 * S, { segments: 2, smoothness: smooth }));
    const seatPad = markNamedPart(makeMesh('zipline_sling_seat', seatGeo, matStrap));
    seatPad.position.set(0, L.seatDropY, 0);
    handlePivot.add(seatPad);
    seatGeo.dispose();

    const seatBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.92, 0.018 * S, 0.044 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    const seatBar = makeMesh('zipline_seat_rib', seatBarGeo, matIron);
    seatBar.position.set(0, L.seatDropY - L.seatH * 0.5 - 0.004 * S, 0);
    handlePivot.add(seatBar);
    seatBarGeo.dispose();

    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const topX = sx * 0.036 * S;
      const botX = sx * (L.seatW * 0.42);
      makeStrutBetween(
        `sling_strap_${sTag}`,
        [topX, L.handleBarY - 0.018 * S, 0],
        [botX, L.seatDropY + L.seatH * 0.35, 0],
        [0.011 * S, 0.012 * S],
        matStrap,
        { embed: 0.012 * S, radialSeg: 8, parent: handlePivot }
      );
      const buckle = makeMesh(`sling_buckle_${sTag}`, buckleGeo, matBrass);
      buckle.position.set(botX, L.seatDropY + L.seatH * 0.5 + 0.024 * S, 0);
      handlePivot.add(buckle);
    }
    buckleGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('seat_point', handlePivot, [0, L.hasSeatSling ? L.seatDropY + L.seatH * 0.5 : L.handleBarY - 0.08 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'pickup']
  });
  addSocket('top_stack', trolleyOffset, [0, L.trolleyTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', handlePivot, [-(L.handleHalfW - 0.068 * S), L.handleBarY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('slot_2', handlePivot, [L.handleHalfW - 0.068 * S, L.handleBarY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  for (const p of pylonGroups) {
    addAutoCollider(p.group, {
      name: `col_pylon_${p.tag}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  addAutoCollider(trolleyOffset, {
    name: 'col_zipline_trolley',
    type: 'box',
    parentNode: trolleyOffset,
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