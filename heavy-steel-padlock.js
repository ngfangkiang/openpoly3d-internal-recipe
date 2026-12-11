// Asset: heavy_steel_padlock | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Interactive heavy laminated steel padlock with articulated pop-and-swing shackle (drawer_shackle_pivot -> lever_pivot),
// recessed brass keyway cylinder, optional bolt-cutter armor shrouds, engraved rear spec plate, and day/night status LED.

export const meta = {
  id: 'heavy_steel_padlock',
  name: 'Heavy Steel Padlock',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lock_mechanism', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['padlock', 'lock', 'steel', 'security', 'industrial', 'dungeon', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex of the steel shackle for hanging on hasps, chains, or rings',
    interior_socket: 'Front keyhole cylinder entry for inserting keys or lockpicks',
    slot_1: 'Right side body mount for security tags, seals, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_steel',
      options: ['forged_steel', 'industrial_hazard', 'brass_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shackleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.14,
      max: 0.28,
      step: 0.02
    },
    hasArmorShroud: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Steel Padlock',
      values: { colorway: 'forged_steel', accentColor: '', shackleHeight: 0.20, hasArmorShroud: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unshrouded Lock',
      values: { colorway: 'forged_steel', accentColor: '', shackleHeight: 0.14, hasArmorShroud: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Vault Lock',
      values: { colorway: 'brass_vault', accentColor: '', shackleHeight: 0.28, hasArmorShroud: true, openAmount: 0.8, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Hazard Night Security Lock',
      values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', shackleHeight: 0.22, hasArmorShroud: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Long-Shackle Brass',
      values: { colorway: 'brass_vault', accentColor: '#FF9E2C', shackleHeight: 0.24, hasArmorShroud: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'heavy_iron_chain_link',
    'steel_door_hasp_bracket',
    'rusty_prison_cell_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, smooth01, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_steel', 'industrial_hazard', 'brass_vault'], 'forged_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shackleHeight = clamp(options.shackleHeight, 0.14, 0.28, 0.20);
  const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shackleHeight, hasArmorShroud, openAmount, nightMode, scale: scaleVal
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
    forged_steel:      { steel: '#7E8A98', plateAlt: '#5C6673', darkIron: '#363D47', shackle: '#C2CDD8', brass: '#D4A24C', rubber: '#262B32', led: '#FF3B6B' },
    industrial_hazard: { steel: '#5B6470', plateAlt: '#D8A22E', darkIron: '#2F353E', shackle: '#BCC8D4', brass: '#E2B44C', rubber: '#22262C', led: '#00E5FF' },
    brass_vault:       { steel: '#B98B42', plateAlt: '#8C652C', darkIron: '#3D342C', shackle: '#C8D2DC', brass: '#E6BC5C', rubber: '#2B2420', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bumperH = 0.036 * S;
  const bodyW = 0.28 * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.125 * S;
  const bodyCenterY = bumperH + bodyH * 0.5;
  const bodyTopY = bumperH + bodyH;
  const shackleHalfSpan = bodyW * 0.30;
  const shackleArchH = shackleHeight * S;
  const rShackle = 0.022 * S;
  const collarH = 0.022 * S;
  const toeEmbed = 0.030 * S;
  const heelEmbed = 0.092 * S;
  const shacklePopH = 0.062 * S;
  const popPhase = smooth01(openAmount / 0.42);
  const swingPhase = openAmount > 0.42 ? smooth01((openAmount - 0.42) / 0.58) : 0;
  const popY = popPhase * shacklePopH;
  const swingRad = swingPhase * (Math.PI * 0.58);

  const L = strictLayout({
    S,
    bumperH,
    bodyW,
    bodyH,
    bodyD,
    bodyCenterY,
    bodyTopY,
    shackleHalfSpan,
    shackleArchH,
    rShackle,
    collarH,
    toeEmbed,
    heelEmbed,
    shacklePopH,
    popY,
    swingRad,
    smooth: roleProfile.smoothness || 2.45
  });

  const weatheringPreset = roleProfile.weatheringPreset || 'subtle';

  const matSteel = makeMat('mat_padlock_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weatheringPreset
  });
  const matPlateAlt = makeMat('mat_padlock_plate_alt', 'secondary_trim', {
    color: pal.plateAlt, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: weatheringPreset
  });
  const matDarkIron = makeMat('mat_padlock_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: weatheringPreset
  });
  const matShackle = makeMat('mat_padlock_shackle', 'metal_hardware', {
    color: pal.shackle, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_padlock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_padlock_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_padlock_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_padlock_steel) matByName.mat_padlock_steel.color.set(p.steel);
    if (matByName.mat_padlock_plate_alt) matByName.mat_padlock_plate_alt.color.set(p.plateAlt);
    if (matByName.mat_padlock_iron) matByName.mat_padlock_iron.color.set(p.darkIron);
    if (matByName.mat_padlock_shackle) matByName.mat_padlock_shackle.color.set(p.shackle);
    if (matByName.mat_padlock_brass) matByName.mat_padlock_brass.color.set(p.brass);
    if (matByName.mat_padlock_rubber) matByName.mat_padlock_rubber.color.set(p.rubber);
    if (matByName.mat_padlock_led) {
      matByName.mat_padlock_led.color.set(lHex);
      setDayEmissive(matByName.mat_padlock_led, lHex, 0.20);
      setNightEmissive(matByName.mat_padlock_led, lHex, 1.45);
    }
  });

  // 1. Grounded Rubber Bumper Base
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.016 * S, L.bumperH, L.bodyD + 0.016 * S, 0.014 * S,
    { segments: 2, smoothness: L.smooth, taper: 1.04, taperAnchor: 'bottom' }
  ));
  const bumperMesh = markNamedPart(makeMesh('padlock_bumper_base', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.bumperH * 0.5, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Main Heavy Steel Core Body
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH + 0.012 * S, L.bodyD, 0.022 * S,
    { segments: 3, smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const bodyCore = markNamedPart(makeMesh('padlock_body_core', coreGeo, matSteel));
  bodyCore.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyCore);
  coreGeo.dispose();

  // 3. Stepped Laminated Armor Plates (Non-coplanar alternating bands)
  const plateCount = 5;
  const plateSpanY = L.bodyH * 0.72;
  const plateStartY = L.bumperH + L.bodyH * 0.14;
  const plateStepY = plateSpanY / plateCount;
  for (let i = 0; i < plateCount; i++) {
    const isAlt = i % 2 === 1;
    const expandW = (isAlt ? 0.014 : 0.008) * S;
    const expandD = (isAlt ? 0.012 : 0.007) * S;
    const plateH = plateStepY * 0.68;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW + expandW, plateH, L.bodyD + expandD, 0.008 * S,
      { segments: 2, smoothness: 2.5 }
    ));
    const plateMesh = makeMesh(`padlock_lam_plate_${i + 1}`, plateGeo, isAlt ? matPlateAlt : matSteel);
    plateMesh.position.set(0, plateStartY + (i + 0.5) * plateStepY, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();
  }

  // 4. Top Shackle Bore Collars
  const rCollarOut = L.rShackle + 0.016 * S;
  const rCollarTop = L.rShackle + 0.011 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [rCollarOut, -0.014 * S],
    [rCollarOut, L.collarH * 0.55],
    [rCollarTop, L.collarH],
    [0, L.collarH]
  ], 16));
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const collar = markNamedPart(makeMesh(`padlock_bore_collar_${tag}`, collarGeo, matDarkIron));
    collar.position.set(sx * L.shackleHalfSpan, L.bodyTopY - 0.002 * S, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 5. Front Recessed Keyway Escutcheon, Brass Cylinder & Keyhole Slot (+Z)
  const frontZ = L.bodyD * 0.5 + 0.008 * S;
  const escW = 0.098 * S;
  const escH = 0.118 * S;
  const escD = 0.022 * S;
  const escGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    escW, escH, escD, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const escMesh = markNamedPart(makeMesh('padlock_key_escutcheon', escGeo, matDarkIron));
  escMesh.position.set(0, L.bodyCenterY - 0.024 * S, frontZ + escD * 0.32);
  animGroup.add(escMesh);
  escGeo.dispose();

  const rCyl = 0.032 * S;
  const cylGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [rCyl, -0.008 * S],
    [rCyl, 0.012 * S],
    [rCyl * 0.88, 0.017 * S],
    [0, 0.017 * S]
  ], 18));
  const cylMesh = markNamedPart(makeMesh('padlock_key_cylinder', cylGeo, matBrass));
  cylMesh.rotation.x = Math.PI * 0.5;
  cylMesh.position.set(0, L.bodyCenterY - 0.024 * S, frontZ + 0.008 * S);
  animGroup.add(cylMesh);
  cylGeo.dispose();

  const keyholePts = [
    [-0.007 * S, 0.016 * S],
    [0.007 * S, 0.016 * S],
    [0.011 * S, 0.006 * S],
    [0.006 * S, -0.002 * S],
    [0.009 * S, -0.020 * S],
    [-0.009 * S, -0.020 * S],
    [-0.006 * S, -0.002 * S],
    [-0.011 * S, 0.006 * S]
  ];
  const keyholeGeo = makeBeveledExtrude(keyholePts, 0.010 * S, 0.0018 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  });
  const keyholeMesh = markNamedPart(makeMesh('padlock_keyhole_slot', keyholeGeo, matRubber));
  keyholeMesh.position.set(0, L.bodyCenterY - 0.024 * S, frontZ + 0.022 * S);
  animGroup.add(keyholeMesh);
  keyholeGeo.dispose();

  // 6. Asymmetric Security Status LED Indicator (Upper-Right Front Face)
  const rLedBezel = 0.016 * S;
  const ledBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [rLedBezel, -0.008 * S],
    [rLedBezel * 0.85, 0.010 * S],
    [0, 0.010 * S]
  ], 14));
  const ledPosX = L.bodyW * 0.31;
  const ledPosY = L.bodyCenterY + L.bodyH * 0.27;
  const ledBezel = markNamedPart(makeMesh('padlock_status_bezel', ledBezelGeo, matBrass));
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(ledPosX, ledPosY, frontZ + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const rLed = 0.010 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 12, 10);
  const ledMesh = markNamedPart(makeMesh('padlock_status_led', ledGeo, matLed, false));
  ledMesh.scale.set(1, 1, 0.65);
  ledMesh.position.set(ledPosX, ledPosY, frontZ + 0.013 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 7. Front Brand Badge & Rear Engraved Spec Plate (Decals)
  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.115 * S, 0.044 * S, 0.014 * S, 0.005 * S, { segments: 2, smoothness: 2.5 }
  ));
  const frontBadgePlate = makeMesh('padlock_front_badge_plate', frontBadgeGeo, matDarkIron);
  frontBadgePlate.position.set(-0.026 * S, L.bodyCenterY + L.bodyH * 0.27, frontZ + 0.005 * S);
  animGroup.add(frontBadgePlate);
  frontBadgeGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_padlock_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON-LOCK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('padlock_front_badge', frontBadgePlate, matFrontDecal, [0.100 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.165 * S, 0.115 * S, 0.016 * S, 0.007 * S, { segments: 2, smoothness: 2.5 }
  ));
  const rearPlate = markNamedPart(makeMesh('padlock_rear_plate', rearPlateGeo, matDarkIron));
  rearPlate.position.set(0, L.bodyCenterY, -(L.bodyD * 0.5 + 0.009 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_padlock_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRADE-6 BORON', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D0D8E2';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SN-8840-HVY', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 160, roughness: 0.38, metalness: 0.30 });
  mountSurfaceDecal('padlock_rear_decal', rearPlate, matRearDecal, [0.145 * S, 0.096 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Front & Back Chunky Corner Rivets
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  let rivetIdx = 0;
  for (const sz of [1, -1]) {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        rivetIdx += 1;
        const rivet = makeMesh(`padlock_rivet_${rivetIdx}`, rivetGeo, matBrass);
        rivet.scale.set(1, 1, 0.65);
        rivet.position.set(
          sx * (L.bodyW * 0.39),
          L.bodyCenterY + sy * (L.bodyH * 0.35),
          sz * (L.bodyD * 0.5 + 0.009 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  rivetGeo.dispose();

  // 9. Optional Bolt-Cutter Armor Shrouds & Side Bumper Ribs (Structure Knob)
  if (hasArmorShroud) {
    const shroudPts = [
      [-0.026 * S, -0.014 * S],
      [0.026 * S, -0.014 * S],
      [0.022 * S, 0.048 * S],
      [0.004 * S, 0.068 * S],
      [-0.020 * S, 0.056 * S]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.bodyD * 0.82, 0.007 * S, {
      axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
    }));
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.022 * S, L.bodyH * 0.78, L.bodyD * 0.72, 0.007 * S, { segments: 2, smoothness: 2.5 }
    ));
    const rBolt = 0.009 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6);

    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
      const shroud = markNamedPart(makeMesh(`padlock_shroud_${tag}`, shroudGeo, matDarkIron));
      shroud.position.set(sx * (L.bodyW * 0.48), L.bodyTopY - 0.006 * S, 0);
      if (sx > 0) shroud.rotation.y = Math.PI;
      animGroup.add(shroud);

      const rib = markNamedPart(makeMesh(`padlock_side_rib_${tag}`, sideRibGeo, matDarkIron));
      rib.position.set(sx * (L.bodyW * 0.5 + 0.007 * S), L.bodyCenterY, 0);
      animGroup.add(rib);

      for (const [bi, sy] of [[1, 1], [2, -1]]) {
        const bolt = makeMesh(`padlock_side_bolt_${tag}_${bi}`, boltGeo, matBrass);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(sx * (L.bodyW * 0.5 + 0.017 * S), L.bodyCenterY + sy * (L.bodyH * 0.24), 0);
        animGroup.add(bolt);
      }
    }
    shroudGeo.dispose();
    sideRibGeo.dispose();
    boltGeo.dispose();
  }

  // 10. Articulated Hardened Steel U-Shackle (Prismatic Pop -> Heel Axis Swing)
  const shackleSlidePivot = markNamedPart(mountPivotAtLocal('drawer_shackle_pivot', animGroup, [L.shackleHalfSpan, L.bodyTopY, 0], {
    role: 'shackle_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.shacklePopH] },
    defaultOpenRatio: openAmount
  }));
  const shackleSlideOffset = makeOffsetGroup(shackleSlidePivot, 'shackle_slide_offset', { pos: [0, L.popY, 0] });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', shackleSlideOffset, [0, 0, 0], {
    role: 'shackle_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const shackleSwingOffset = makeOffsetGroup(leverPivot, 'shackle_swing_offset', { rot: [0, L.swingRad, 0] });

  // Build U-arch curve in heel-leg local space (heel at x = 0, toe at x = -2 * shackleHalfSpan)
  const archR = L.shackleHalfSpan;
  const straightTopY = Math.max(0.030 * S, L.shackleArchH - archR);
  const shacklePts = [
    [0, -L.heelEmbed, 0],
    [0, straightTopY * 0.5, 0],
    [0, straightTopY, 0]
  ];
  const archSteps = 12;
  for (let i = 1; i <= archSteps; i++) {
    const theta = (i / archSteps) * Math.PI;
    const px = -archR + Math.cos(theta) * archR;
    const py = straightTopY + Math.sin(theta) * archR;
    shacklePts.push([px, py, 0]);
  }
  shacklePts.push([-2 * archR, straightTopY * 0.5, 0]);
  shacklePts.push([-2 * archR, -L.toeEmbed, 0]);

  const shackleGeo = makeTaperedTube(shacklePts, L.rShackle, 28, 14, {
    profile: 'round', capEnds: true
  });
  const shackleMesh = markNamedPart(makeMesh('padlock_shackle', shackleGeo, matShackle));
  shackleSwingOffset.add(shackleMesh);
  shackleGeo.dispose();

  // Machined Toe Locking Notch Ring & Heel Ferrule
  const notchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rShackle * 1.18, -0.010 * S],
    [L.rShackle * 0.82, 0],
    [L.rShackle * 1.18, 0.010 * S],
    [0, 0.010 * S]
  ], 14));
  const toeNotch = makeMesh('padlock_shackle_notch', notchGeo, matDarkIron);
  toeNotch.position.set(-2 * archR, -L.toeEmbed * 0.45, 0);
  shackleSwingOffset.add(toeNotch);
  notchGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rShackle * 1.24, -0.010 * S],
    [L.rShackle * 1.24, 0.012 * S],
    [L.rShackle * 1.05, 0.018 * S],
    [0, 0.018 * S]
  ], 14));
  const heelFerrule = makeMesh('padlock_shackle_ferrule', ferruleGeo, matBrass);
  heelFerrule.position.set(0, L.collarH + 0.008 * S, 0);
  shackleSwingOffset.add(heelFerrule);
  ferruleGeo.dispose();

  // 11. Standard Sockets & Colliders
  const shackleApexY = straightTopY + archR + L.rShackle;
  addSocket('top_stack', shackleSwingOffset, [-archR, shackleApexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY - 0.024 * S, frontZ + 0.028 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + (hasArmorShroud ? 0.024 : 0.010) * S, L.bodyCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([bumperMesh, bodyCore, escMesh, rearPlate], {
    name: 'col_padlock_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shackleMesh, {
    name: 'col_padlock_shackle',
    type: 'box',
    parentNode: shackleSwingOffset,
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