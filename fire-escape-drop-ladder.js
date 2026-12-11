// Asset: fire_escape_drop_ladder | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted fire escape drop ladder with prismatic slide rail, release lever, optional balcony landing & counterweight pulley.
// Rig: hinge_mechanism (ladder_slide_pivot [prismatic Y], lever_pivot [hinge X], pulley_pivot [rotary X], counterweight_pivot [prismatic Y]).

export const meta = {
  id: 'fire_escape_drop_ladder',
  name: 'Fire Escape Drop Ladder',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'climbable_trigger', 'prismatic_drop_ladder', 'lever_release', 'night_beacon'],
  sceneTags: ['urban', 'fire_escape', 'ladder', 'industrial', 'trigger', 'shortcut', 'metal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-anchor plane for flush facade attachment',
    top_stack: 'Upper landing deck surface for mounting small props or exit markers',
    slot_1: 'Side guide rail bracket for status beacon or alarm pull accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_iron',
      options: ['weathered_iron', 'safety_yellow', 'heritage_green']
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.2
    },
    hasCounterweight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBalconyLanding: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stowed Iron Fire Escape',
      values: { colorway: 'weathered_iron', ladderHeight: 2.8, hasCounterweight: true, hasBalconyLanding: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall-Only Ladder',
      values: { colorway: 'heritage_green', ladderHeight: 2.2, hasCounterweight: false, hasBalconyLanding: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Safety Drop Escape',
      values: { colorway: 'safety_yellow', ladderHeight: 3.4, hasCounterweight: true, hasBalconyLanding: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Emergency Drop',
      values: { colorway: 'weathered_iron', ladderHeight: 3.0, hasCounterweight: true, hasBalconyLanding: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deployed Balcony Ladder',
      values: { colorway: 'safety_yellow', ladderHeight: 2.6, hasCounterweight: false, hasBalconyLanding: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fire_escape_balcony_module',
    'wall_fire_alarm_pullbox',
    'alley_industrial_bulkhead_lamp',
    'rooftop_hatch_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_iron', 'safety_yellow', 'heritage_green'], 'weathered_iron');
  const ladderHeight = clamp(options.ladderHeight, 2.2, 3.4, 2.8);
  const hasCounterweight = options.hasCounterweight !== undefined ? Boolean(options.hasCounterweight) : true;
  const hasBalconyLanding = options.hasBalconyLanding !== undefined ? Boolean(options.hasBalconyLanding) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, ladderHeight, hasCounterweight, hasBalconyLanding, openAmount, nightMode, scale: scaleVal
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
    weathered_iron: { primary: '#3A414B', trim: '#8994A2', brass: '#D4A24C', grip: '#D93B3B', beacon: '#FF5A2C', signBg: '#222831', signFg: '#FFD166' },
    safety_yellow:  { primary: '#D89E28', trim: '#3D444E', brass: '#C89B42', grip: '#C93232', beacon: '#FF9E2C', signBg: '#1E232A', signFg: '#FFE066' },
    heritage_green: { primary: '#2F5747', trim: '#9AA6B2', brass: '#D4A24C', grip: '#D94336', beacon: '#FF6B35', signBg: '#1D2C26', signFg: '#F4E8C1' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_iron;

  const S = scaleVal;
  const ladderH = ladderHeight * S;
  const ladderW = 0.50 * S;
  const dropTravel = Math.min(1.15 * S, ladderH * 0.42);
  const stowedBottomY = dropTravel;
  const landingY = stowedBottomY + ladderH * 0.68;
  const guideBotY = stowedBottomY * 0.62;
  const guideTopY = stowedBottomY + ladderH * 0.88;
  const guideH = guideTopY - guideBotY;
  const landingW = 1.26 * S;
  const landingD = 0.52 * S;
  const ladderZ = hasBalconyLanding ? (landingD + 0.095 * S) : (0.24 * S);
  const railHalfX = ladderW * 0.5 + 0.048 * S;
  const stringerHalfX = ladderW * 0.5;
  const latchY = stowedBottomY + ladderH * 0.34;
  const signW = 0.44 * S;
  const signH = 0.16 * S;
  const signY = guideTopY + 0.14 * S;
  const cwX = -(railHalfX + 0.17 * S);
  const cwTopY = guideTopY + 0.08 * S;
  const cwBotY = guideBotY + 0.12 * S;
  const cwTravel = dropTravel * 0.78;
  const rRung = 0.017 * S;
  const rStringer = 0.024 * S;
  const rPulley = 0.078 * S;
  const rCable = 0.008 * S;
  const rBolt = 0.012 * S;
  const rungCount = Math.max(6, Math.round((ladderH - 0.36 * S) / (0.29 * S)));
  const L = strictLayout({
    S, ladderH, ladderW, dropTravel, stowedBottomY, landingY,
    guideBotY, guideTopY, guideH, landingW, landingD, ladderZ,
    railHalfX, stringerHalfX, latchY, signW, signH, signY,
    cwX, cwTopY, cwBotY, cwTravel, rRung, rStringer, rPulley, rCable, rBolt, rungCount,
    hasCounterweight, hasBalconyLanding
  });

  const matPrimary = makeMat('mat_ladder_primary', 'primary_surface', {
    color: pal.primary,
    roughness: Math.max(0.48, roleProfile.roughnessLadder.primary || 0.56),
    metalness: 0.34,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_ladder_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rubber_bumper', 'stone_mineral', {
    color: '#2A2E35',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D6F0FF',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: pal.beacon,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.beacon,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.beacon,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon,
    nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_iron;
    if (matByName.mat_ladder_primary) matByName.mat_ladder_primary.color.set(p.primary);
    if (matByName.mat_ladder_trim) matByName.mat_ladder_trim.color.set(p.trim);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
      setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.65);
    }
  });

  // 1. Fixed Wall Guide Rails & Mounting Standoff Brackets
  const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.guideH, 0.068 * S, 0.010 * S, 2, 2.45));
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.155 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  const bracketYs = [L.guideBotY + 0.14 * S, L.guideBotY + L.guideH * 0.52, L.guideTopY - 0.14 * S];
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * L.railHalfX;
    const guideRail = markNamedPart(makeMesh(`guide_rail_${tag}`, guideRailGeo, matPrimary));
    guideRail.position.set(rx, L.guideBotY + L.guideH * 0.5, L.ladderZ - 0.015 * S);
    animGroup.add(guideRail);

    const stopCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.042 * S, 0.084 * S, 0.009 * S, 1, 2.5));
    const topCap = makeMesh(`guide_stop_top_${tag}`, stopCapGeo, matRubber);
    topCap.position.set(rx, L.guideTopY + 0.015 * S, L.ladderZ - 0.015 * S);
    animGroup.add(topCap);
    const botCap = makeMesh(`guide_stop_bot_${tag}`, stopCapGeo, matRubber);
    botCap.position.set(rx, L.guideBotY - 0.015 * S, L.ladderZ - 0.015 * S);
    animGroup.add(botCap);
    stopCapGeo.dispose();

    for (const [bIdx, by] of bracketYs.entries()) {
      const wallPlate = makeMesh(`wall_plate_${tag}_${bIdx}`, wallPlateGeo, matTrim);
      wallPlate.position.set(rx, by, 0.012 * S);
      animGroup.add(wallPlate);

      for (const [bxOff, byOff] of [[-0.036, 0.052], [0.036, 0.052], [-0.036, -0.052], [0.036, -0.052]]) {
        const bolt = makeMesh(`wall_bolt_${sIdx}_${bIdx}_${bxOff > 0 ? 'a' : 'b'}_${byOff > 0 ? 't' : 'd'}`, boltGeo, matBrass, false);
        bolt.position.set(rx + bxOff * S, by + byOff * S, 0.025 * S);
        animGroup.add(bolt);
      }

      const arm = makeStrutBetween(
        `wall_standoff_${tag}_${bIdx}`,
        [rx, by, 0.014 * S],
        [rx, by, L.ladderZ - 0.022 * S],
        [0.024 * S, 0.020 * S],
        matPrimary,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      arm.castShadow = true;

      if (bIdx === 0 || bIdx === 2) {
        const braceY = bIdx === 0 ? by - 0.14 * S : by + 0.12 * S;
        makeStrutBetween(
          `wall_gusset_${tag}_${bIdx}`,
          [rx, braceY, 0.014 * S],
          [rx, by, L.ladderZ - 0.035 * S],
          0.014 * S,
          matTrim,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }
  guideRailGeo.dispose();
  wallPlateGeo.dispose();
  boltGeo.dispose();

  // Horizontal structural tie bars bridging the two fixed guide rails
  const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + 0.06 * S, 0.048 * S, 0.038 * S, 0.008 * S, 1, 2.5));
  for (const [tIdx, ty] of [L.guideBotY + 0.14 * S, L.guideTopY - 0.14 * S].entries()) {
    const tie = makeMesh(`guide_tie_bar_${tIdx}`, tieBarGeo, matTrim);
    tie.position.set(0, ty, L.ladderZ - 0.054 * S);
    animGroup.add(tie);
  }
  tieBarGeo.dispose();

  // 2. Top Header Signboard & Emergency Night Beacon
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + 0.14 * S, 0.064 * S, 0.064 * S, 0.010 * S, 1, 2.45));
  const headerBeam = markNamedPart(makeMesh('guide_header_beam', headerGeo, matPrimary));
  headerBeam.position.set(0, L.guideTopY + 0.052 * S, L.ladderZ - 0.015 * S);
  animGroup.add(headerBeam);
  headerGeo.dispose();

  const signBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.026 * S, 0.008 * S, 1, 2.5));
  const signBack = markNamedPart(makeMesh('fire_escape_sign_plate', signBackGeo, matTrim));
  signBack.position.set(-0.04 * S, L.signY, L.ladderZ - 0.004 * S);
  animGroup.add(signBack);
  signBackGeo.dispose();

  makeStrutBetween('sign_post_l', [-0.18 * S, L.guideTopY + 0.06 * S, L.ladderZ - 0.012 * S], [-0.18 * S, L.signY - L.signH * 0.35, L.ladderZ - 0.006 * S], 0.014 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  makeStrutBetween('sign_post_r', [0.10 * S, L.guideTopY + 0.06 * S, L.ladderZ - 0.012 * S], [0.10 * S, L.signY - L.signH * 0.35, L.ladderZ - 0.006 * S], 0.014 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });

  const matSignDecal = makeCanvasDecal('mat_fire_escape_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D93B3B';
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.strokeStyle = pal.signFg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE ESCAPE', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = pal.signFg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PULL LEVER TO DROP', w * 0.5, h * 0.74, w - 48);
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.14 });
  mountSurfaceDecal('fire_escape_sign_decal', signBack, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Bulkhead Emergency Beacon on Right Side of Header
  const beaconX = L.railHalfX + 0.02 * S;
  const beaconBaseY = L.guideTopY + 0.10 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.018 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('emergency_beacon_base', beaconBaseGeo, matPrimary));
  beaconBase.position.set(beaconX, beaconBaseY - 0.02 * S, L.ladderZ - 0.015 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.004 * S], [0.028 * S, 0.048 * S], [0.016 * S, 0.072 * S], [0, 0.076 * S]
  ], 12);
  const beaconCore = makeMesh('emergency_beacon_core', beaconCoreGeo, matBeacon, false);
  beaconCore.position.set(beaconX, beaconBaseY + 0.012 * S, L.ladderZ - 0.015 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.042 * S, 0.056 * S], [0.030 * S, 0.088 * S], [0, 0.098 * S]
  ], 14);
  const beaconGlass = makeMesh('emergency_beacon_glass', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(beaconX, beaconBaseY + 0.014 * S, L.ladderZ - 0.015 * S);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(0.046 * S, 0.0055 * S, 6, 14);
  cageRingGeo.rotateX(Math.PI / 2);
  const cageRing = makeMesh('emergency_beacon_cage', cageRingGeo, matBrass, false);
  cageRing.position.set(beaconX, beaconBaseY + 0.068 * S, L.ladderZ - 0.015 * S);
  animGroup.add(cageRing);
  cageRingGeo.dispose();

  // 3. Optional Upper Balcony Landing
  if (L.hasBalconyLanding) {
    const deckThick = 0.068 * S;
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.landingW, deckThick, 0.058 * S, 0.010 * S, 1, 2.5));
    const frontFascia = markNamedPart(makeMesh('balcony_front_fascia', fasciaGeo, matPrimary));
    frontFascia.position.set(0, L.landingY, L.landingD - 0.029 * S);
    animGroup.add(frontFascia);
    const rearFascia = makeMesh('balcony_rear_fascia', fasciaGeo, matPrimary);
    rearFascia.position.set(0, L.landingY, 0.029 * S);
    animGroup.add(rearFascia);
    fasciaGeo.dispose();

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, deckThick, L.landingD - 0.09 * S, 0.009 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sideBeam = makeMesh(`balcony_side_beam_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matPrimary);
      sideBeam.position.set(sx * (L.landingW * 0.5 - 0.028 * S), L.landingY, L.landingD * 0.5);
      animGroup.add(sideBeam);

      makeStrutBetween(
        `balcony_gusset_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.landingW * 0.44), L.landingY - 0.42 * S, 0.018 * S],
        [sx * (L.landingW * 0.44), L.landingY - 0.024 * S, L.landingD - 0.05 * S],
        [0.022 * S, 0.018 * S],
        matTrim,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
    sideBeamGeo.dispose();

    // Open-slat iron grating bars stepped inside frame (zero Z-fighting)
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.landingW - 0.10 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5));
    const slatCount = 6;
    for (let i = 0; i < slatCount; i++) {
      const t = (i + 0.5) / slatCount;
      const sz = 0.065 * S + t * (L.landingD - 0.13 * S);
      const slat = makeMesh(`balcony_grate_slat_${i}`, slatGeo, matTrim);
      slat.position.set(0, L.landingY + 0.014 * S, sz);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    // Balcony side & front guardrails (leaving central pass-through open for ladder)
    const railH = 0.62 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, railH, 0.034 * S, 0.007 * S, 1, 2.5));
    const sideTopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, L.landingD - 0.04 * S, 0.007 * S, 1, 2.5));
    const frontWingW = (L.landingW * 0.5) - (L.railHalfX + 0.012 * S);
    const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.max(0.08 * S, frontWingW), 0.030 * S, 0.030 * S, 0.006 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const outerX = sx * (L.landingW * 0.5 - 0.028 * S);
      const innerX = sx * (L.railHalfX + 0.022 * S);

      const postFront = makeMesh(`balcony_post_front_${tag}`, postGeo, matPrimary);
      postFront.position.set(outerX, L.landingY + deckThick * 0.4 + railH * 0.5, L.landingD - 0.032 * S);
      animGroup.add(postFront);

      const postRear = makeMesh(`balcony_post_rear_${tag}`, postGeo, matPrimary);
      postRear.position.set(outerX, L.landingY + deckThick * 0.4 + railH * 0.5, 0.032 * S);
      animGroup.add(postRear);

      const sideTop = makeMesh(`balcony_side_rail_top_${tag}`, sideTopRailGeo, matPrimary);
      sideTop.position.set(outerX, L.landingY + deckThick * 0.4 + railH, L.landingD * 0.5);
      animGroup.add(sideTop);

      const sideMid = makeMesh(`balcony_side_rail_mid_${tag}`, sideTopRailGeo, matTrim);
      sideMid.position.set(outerX, L.landingY + deckThick * 0.4 + railH * 0.52, L.landingD * 0.5);
      animGroup.add(sideMid);

      if (frontWingW > 0.06 * S) {
        const frontCx = (outerX + innerX) * 0.5;
        const frontTop = makeMesh(`balcony_front_rail_top_${tag}`, frontRailGeo, matPrimary);
        frontTop.position.set(frontCx, L.landingY + deckThick * 0.4 + railH, L.landingD - 0.032 * S);
        animGroup.add(frontTop);

        const frontMid = makeMesh(`balcony_front_rail_mid_${tag}`, frontRailGeo, matTrim);
        frontMid.position.set(frontCx, L.landingY + deckThick * 0.4 + railH * 0.52, L.landingD - 0.032 * S);
        animGroup.add(frontMid);
      }
    }
    postGeo.dispose();
    sideTopRailGeo.dispose();
    frontRailGeo.dispose();
  }

  // 4. Sliding Drop Ladder Assembly (Prismatic Slide Pivot)
  const ladderPivot = markNamedPart(mountPivotAtLocal('ladder_slide_pivot', animGroup, [0, L.stowedBottomY, L.ladderZ], {
    role: 'ladder_drop_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.dropTravel, 0] },
    defaultOpenRatio: openAmount
  }));
  const ladderOffset = makeOffsetGroup(ladderPivot, 'ladder_slide_offset', { pos: [0, -openAmount * L.dropTravel, 0] });

  // Gooseneck curved side stringers
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.stringerHalfX;
    const stringerPts = [
      [xPos, 0.02 * S, 0],
      [xPos, L.ladderH * 0.48, 0],
      [xPos, L.ladderH - 0.14 * S, 0],
      [xPos, L.ladderH + 0.06 * S, -0.04 * S],
      [xPos, L.ladderH + 0.09 * S, -0.14 * S],
      [xPos, L.ladderH - 0.04 * S, -0.20 * S]
    ];
    const stringerGeo = makeTaperedTube(stringerPts, L.rStringer, 18, 10, { capEnds: true });
    const stringer = markNamedPart(makeMesh(`ladder_stringer_${tag}`, stringerGeo, matTrim));
    ladderOffset.add(stringer);
    stringerGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.072 * S, 0.010 * S, 1, 2.5));
    const foot = makeMesh(`ladder_foot_${tag}`, footGeo, matRubber);
    foot.position.set(xPos, 0.022 * S, 0);
    ladderOffset.add(foot);
    footGeo.dispose();

    // Guide shoes riding along the fixed guide rails
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.084 * S, 0.010 * S, 1, 2.5));
    for (const [shIdx, sy] of [L.ladderH * 0.24, L.ladderH * 0.72].entries()) {
      const shoe = makeMesh(`ladder_guide_shoe_${tag}_${shIdx}`, shoeGeo, matBrass);
      shoe.position.set(sx * (L.stringerHalfX + 0.026 * S), sy, -0.010 * S);
      ladderOffset.add(shoe);
    }
    shoeGeo.dispose();
  }

  // Ladder Rungs
  const rungGeo = new THREE.CylinderGeometry(L.rRung, L.rRung, L.ladderW + 0.02 * S, 10);
  rungGeo.rotateZ(Math.PI / 2);
  const collarGeo = new THREE.CylinderGeometry(L.rRung * 1.45, L.rRung * 1.45, 0.022 * S, 8);
  collarGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < L.rungCount; i++) {
    const ry = 0.20 * S + i * ((L.ladderH - 0.36 * S) / Math.max(1, L.rungCount - 1));
    const rung = makeMesh(`ladder_rung_${i}`, rungGeo, matPrimary);
    rung.position.set(0, ry, 0);
    ladderOffset.add(rung);

    if (i === 0 || i === L.rungCount - 1 || i % 3 === 0) {
      for (const sx of [-1, 1]) {
        const collar = makeMesh(`rung_collar_${i}_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass, false);
        collar.position.set(sx * (L.stringerHalfX - 0.022 * S), ry, 0);
        ladderOffset.add(collar);
      }
    }
  }
  rungGeo.dispose();
  collarGeo.dispose();

  // 5. Release Latch Lever (Hinged Pivot on Right Rail)
  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.145 * S, 0.082 * S, 0.010 * S, 1, 2.5));
  const latchHousing = markNamedPart(makeMesh('release_latch_housing', latchHousingGeo, matPrimary));
  latchHousing.position.set(L.railHalfX + 0.052 * S, L.latchY, L.ladderZ - 0.005 * S);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.railHalfX + 0.095 * S, L.latchY, L.ladderZ + 0.015 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.02 * S], [0.014 * S, -0.02 * S], [0.011 * S, 0.24 * S], [-0.011 * S, 0.24 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const leverArm = makeMesh('release_lever_arm', leverArmGeo, matTrim);
  leverArm.rotation.x = Math.PI * 0.36;
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverPinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.052 * S, 10);
  leverPinGeo.rotateZ(Math.PI / 2);
  const leverPin = makeMesh('release_lever_pin', leverPinGeo, matBrass);
  leverOffset.add(leverPin);
  leverPinGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.028 * S, 0.022 * S], [0.030 * S, 0.095 * S], [0.022 * S, 0.125 * S], [0, 0.128 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('release_lever_grip', gripGeo, matGrip));
  leverGrip.position.set(0, 0.098 * S, 0.205 * S);
  leverGrip.rotation.x = Math.PI * 0.36;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 6. Optional Counterweight & Pulley Sheave System (Asymmetric Left-Side Mechanism)
  let cwOffset = null;
  if (L.hasCounterweight) {
    const cwTrackH = L.cwTopY - L.cwBotY;
    const cwTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, cwTrackH, 0.044 * S, 0.007 * S, 1, 2.5));
    const cwTrack = markNamedPart(makeMesh('counterweight_guide_track', cwTrackGeo, matPrimary));
    cwTrack.position.set(L.cwX, L.cwBotY + cwTrackH * 0.5, L.ladderZ - 0.045 * S);
    animGroup.add(cwTrack);
    cwTrackGeo.dispose();

    for (const [ci, cy] of [L.cwBotY + 0.08 * S, L.cwTopY - 0.08 * S].entries()) {
      makeStrutBetween(
        `cw_wall_tie_${ci}`,
        [L.cwX, cy, 0.012 * S],
        [L.cwX, cy, L.ladderZ - 0.048 * S],
        0.016 * S,
        matTrim,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `cw_rail_bridge_${ci}`,
        [L.cwX, cy, L.ladderZ - 0.042 * S],
        [-L.railHalfX, cy, L.ladderZ - 0.022 * S],
        0.015 * S,
        matPrimary,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Pulley housing & rotating sheave
    const pulleyHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.095 * S, 0.010 * S, 1, 2.5));
    const pulleyHousing = makeMesh('pulley_bracket_housing', pulleyHousingGeo, matPrimary);
    pulleyHousing.position.set(L.cwX, L.cwTopY + 0.04 * S, L.ladderZ - 0.018 * S);
    animGroup.add(pulleyHousing);
    pulleyHousingGeo.dispose();

    const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_pivot', animGroup, [L.cwX, L.cwTopY + 0.04 * S, L.ladderZ + 0.018 * S], {
      role: 'counterweight_pulley',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const pulleyOffset = makeOffsetGroup(pulleyPivot, 'pulley_spin_offset', { rot: [openAmount * 4.5, 0, 0] });

    const sheaveGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rPulley, -0.022 * S], [L.rPulley, -0.012 * S],
      [L.rPulley * 0.78, 0], [L.rPulley, 0.012 * S], [L.rPulley, 0.022 * S], [0, 0.022 * S]
    ], 16);
    sheaveGeo.rotateZ(-Math.PI / 2);
    const sheave = markNamedPart(makeMesh('pulley_sheave_wheel', sheaveGeo, matBrass));
    pulleyOffset.add(sheave);
    sheaveGeo.dispose();

    // Sliding Counterweight Carrier (rises as ladder drops)
    const cwBaseY = L.cwBotY + 0.22 * S;
    const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', animGroup, [L.cwX, cwBaseY, L.ladderZ - 0.008 * S], {
      role: 'counterweight_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      slideAxis: [0, 1, 0],
      limitsMeters: { y: [0, L.cwTravel] },
      defaultOpenRatio: openAmount
    }));
    cwOffset = makeOffsetGroup(cwPivot, 'counterweight_slide_offset', { pos: [0, openAmount * L.cwTravel, 0] });

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.068 * S, 0.095 * S, 0.010 * S, 1, 2.5));
    for (let wi = 0; wi < 4; wi++) {
      const plate = makeMesh(`counterweight_plate_${wi}`, plateGeo, wi % 2 === 0 ? matPrimary : matTrim);
      plate.position.set(0, wi * 0.076 * S, 0);
      cwOffset.add(plate);
    }
    plateGeo.dispose();

    const cwCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.078 * S, 0.008 * S, 1, 2.5));
    const cwCap = makeMesh('counterweight_top_yoke', cwCapGeo, matBrass);
    cwCap.position.set(0, 4 * 0.076 * S - 0.012 * S, 0);
    cwOffset.add(cwCap);
    cwCapGeo.dispose();

    // Dynamic Steel Cable connecting pulley to counterweight & ladder top lug
    const curCwTopY = cwBaseY + openAmount * L.cwTravel + 4 * 0.076 * S;
    const curLadderLugY = L.stowedBottomY - openAmount * L.dropTravel + L.ladderH * 0.72;
    makeStrutBetween(
      'hoist_cable_cw_drop',
      [L.cwX, L.cwTopY + 0.04 * S, L.ladderZ + 0.004 * S],
      [L.cwX, curCwTopY, L.ladderZ - 0.006 * S],
      L.rCable,
      matTrim,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'hoist_cable_ladder_span',
      [L.cwX + 0.02 * S, L.cwTopY + 0.04 * S, L.ladderZ + 0.018 * S],
      [-L.stringerHalfX - 0.018 * S, curLadderLugY, L.ladderZ],
      L.rCable,
      matTrim,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Sockets
  addSocket('wall_mount', animGroup, [0, L.landingY * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasBalconyLanding ? (L.landingY + 0.045 * S) : (L.guideTopY + 0.09 * S), L.hasBalconyLanding ? (L.landingD * 0.5) : L.ladderZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.railHalfX + 0.09 * S, L.latchY + 0.16 * S, L.ladderZ + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical Colliders
  addAutoCollider(animGroup, {
    name: 'col_fire_escape_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(ladderOffset, {
    name: 'col_drop_ladder',
    type: 'box',
    parentNode: ladderOffset,
    layer: 'mechanism'
  });
  if (cwOffset) {
    addAutoCollider(cwOffset, {
      name: 'col_counterweight_stack',
      type: 'box',
      parentNode: cwOffset,
      layer: 'mechanism'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}