// Asset: boat_fender | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Marine twin-eye ribbed vinyl boat fender with brass valve, stainless D-shackle, optional rope harness & night reflector collar.
// Rig: static_diorama (bottom-center, zeroed shackle_pivot) | PBR: vinyl_chibi 5-tier roughness ladder.

export const meta = {
  id: 'boat_fender',
  name: 'Marine Boat Fender',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hangable_prop', 'marine_bumper', 'customizable_colorway'],
  sceneTags: ['maritime', 'boat', 'fender', 'dock', 'harbor', 'fishing', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_hang: 'Top stainless D-shackle loop for hanging from boat railings or dock cleats',
    bottom_tether: 'Lower reinforced mooring eye for secondary tie-down line or horizontal rigging',
    side_mount: 'Front bumper contact face for hull or pier collision mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_navy',
      options: ['harbor_navy', 'rescue_orange', 'classic_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fenderHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.50,
      max: 0.98,
      step: 0.04
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 0,
      max: 12,
      step: 2
    },
    hasRopeHarness: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Navy Fender',
      values: { colorway: 'harbor_navy', accentColor: '', fenderHeight: 0.72, ribCount: 8, hasRopeHarness: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Bumper',
      values: { colorway: 'classic_ivory', accentColor: '', fenderHeight: 0.50, ribCount: 0, hasRopeHarness: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Trawler Fender',
      values: { colorway: 'rescue_orange', accentColor: '', fenderHeight: 0.96, ribCount: 12, hasRopeHarness: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Beacon Fender',
      values: { colorway: 'harbor_navy', accentColor: '#00E5FF', fenderHeight: 0.76, ribCount: 8, hasRopeHarness: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Smooth Yacht Fender',
      values: { colorway: 'classic_ivory', accentColor: '#FF9E2C', fenderHeight: 0.84, ribCount: 6, hasRopeHarness: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dock_mooring_cleat',
    'life_buoy_ring',
    'wooden_pier_bollard',
    'coiled_nautical_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_navy', 'rescue_orange', 'classic_ivory'], 'harbor_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fenderHeight = clamp(options.fenderHeight, 0.50, 0.98, 0.72);
  const ribCountRaw = clampInt(options.ribCount, 0, 12, 8);
  const ribCount = ribCountRaw === 0 ? 0 : Math.max(4, Math.round(ribCountRaw / 2) * 2);
  const hasRopeHarness = options.hasRopeHarness !== undefined ? Boolean(options.hasRopeHarness) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fenderHeight, ribCount, hasRopeHarness, nightMode, scale: scaleVal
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
    harbor_navy:   { body: '#F0F4F8', cap: '#224477', band: '#2F6FD6', rope: '#C9A875', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' },
    rescue_orange: { body: '#E8622A', cap: '#2E343D', band: '#3A414A', rope: '#B89563', brass: '#D4A24C', steel: '#C2CDD8', glow: '#00E5FF' },
    classic_ivory: { body: '#FFF6E5', cap: '#2E5A4C', band: '#3B8C5A', rope: '#C4A06A', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = fenderHeight * S;
  const rBody = clamp(fenderHeight * 0.215, 0.115, 0.185, 0.148) * S;
  const baseSkirtH = 0.056 * S;
  const capBotY0 = 0.0;
  const capBotY1 = baseSkirtH + 0.072 * S;
  const barrelY0 = capBotY1 - 0.012 * S;
  const capTopH = 0.095 * S;
  const barrelY1 = totalH - capTopH + 0.012 * S;
  const barrelH = Math.max(0.20 * S, barrelY1 - barrelY0);
  const bodyMidY = (barrelY0 + barrelY1) * 0.5;
  const capTopY0 = barrelY1 - 0.014 * S;
  const capTopY1 = totalH;
  const eyeLugH = 0.088 * S;
  const eyeLugW = rBody * 0.72;
  const eyeLugD = 0.044 * S;
  const rEyeHole = 0.022 * S;
  const eyeTopCenterY = capTopY1 + eyeLugH * 0.44;
  const eyeBotCenterY = baseSkirtH * 0.52;
  const yBandBot = barrelY0 + barrelH * 0.14;
  const yBandTop = barrelY1 - barrelH * 0.14;
  const yReflector = capTopY0 + (capTopY1 - capTopY0) * 0.22;
  const rRope = 0.0145 * S;
  const rShackleWire = 0.0095 * S;
  const shackleBowH = 0.078 * S;

  const L = strictLayout({
    S, totalH, rBody, baseSkirtH, capBotY0, capBotY1, barrelY0, barrelY1, barrelH,
    bodyMidY, capTopY0, capTopY1, eyeLugH, eyeLugW, eyeLugD, rEyeHole,
    eyeTopCenterY, eyeBotCenterY, yBandBot, yBandTop, yReflector,
    rRope, rShackleWire, shackleBowH, ribCount, hasRopeHarness
  });

  const matBody = makeMat('mat_fender_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.28, clearcoatRoughness: 0.28,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matCap = makeMat('mat_fender_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matBand = makeMat('mat_fender_band', 'secondary_trim', {
    color: pal.band, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matRope = makeMat('mat_fender_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_fender_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_fender_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_fender_reflector', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fender_body) matByName.mat_fender_body.color.set(p.body);
    if (matByName.mat_fender_cap) matByName.mat_fender_cap.color.set(p.cap);
    if (matByName.mat_fender_band) matByName.mat_fender_band.color.set(p.band);
    if (matByName.mat_fender_rope) matByName.mat_fender_rope.color.set(p.rope);
    if (matByName.mat_fender_brass) matByName.mat_fender_brass.color.set(p.brass);
    if (matByName.mat_fender_steel) matByName.mat_fender_steel.color.set(p.steel);
    if (matByName.mat_fender_reflector) {
      matByName.mat_fender_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_fender_reflector, gHex, 0.12);
      setNightEmissive(matByName.mat_fender_reflector, gHex, 1.35);
    }
  });

  const radSeg = lodSeg(26, 14);

  // 1. Primary vinyl fender barrel (watertight lathe)
  const bodyPts = [
    [0, L.barrelY0],
    [L.rBody * 0.86, L.barrelY0],
    [L.rBody * 0.96, L.barrelY0 + L.barrelH * 0.06],
    [L.rBody * 1.00, L.barrelY0 + L.barrelH * 0.18],
    [L.rBody * 1.03, L.bodyMidY],
    [L.rBody * 1.00, L.barrelY1 - L.barrelH * 0.18],
    [L.rBody * 0.96, L.barrelY1 - L.barrelH * 0.06],
    [L.rBody * 0.86, L.barrelY1],
    [0, L.barrelY1]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, radSeg);
  const bodyMesh = markNamedPart(makeMesh('fender_body_shell', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Reinforced molded bottom cap & protective standing skirt (rests cleanly on y = 0)
  const capBotPts = [
    [0, L.capBotY0 + 0.012 * S],
    [L.rBody * 0.68, L.capBotY0 + 0.012 * S],
    [L.rBody * 0.72, L.capBotY0],
    [L.rBody * 0.84, L.capBotY0],
    [L.rBody * 0.92, L.capBotY0 + L.baseSkirtH * 0.45],
    [L.rBody * 0.98, L.capBotY0 + L.baseSkirtH],
    [L.rBody * 1.015, L.capBotY1 - 0.016 * S],
    [L.rBody * 0.97, L.capBotY1],
    [0, L.capBotY1]
  ];
  const capBotGeo = makeLatheProfile(capBotPts, radSeg);
  const capBotMesh = markNamedPart(makeMesh('fender_cap_bot', capBotGeo, matCap));
  animGroup.add(capBotMesh);
  capBotGeo.dispose();

  // 3. Reinforced molded top dome cap
  const capTopPts = [
    [0, L.capTopY0],
    [L.rBody * 0.98, L.capTopY0],
    [L.rBody * 1.015, L.capTopY0 + (L.capTopY1 - L.capTopY0) * 0.18],
    [L.rBody * 0.92, L.capTopY0 + (L.capTopY1 - L.capTopY0) * 0.56],
    [L.rBody * 0.68, L.capTopY0 + (L.capTopY1 - L.capTopY0) * 0.88],
    [L.rBody * 0.46, L.capTopY1],
    [0, L.capTopY1]
  ];
  const capTopGeo = makeLatheProfile(capTopPts, radSeg);
  const capTopMesh = markNamedPart(makeMesh('fender_cap_top', capTopGeo, matCap));
  animGroup.add(capTopMesh);
  capTopGeo.dispose();

  // 4. Sculpted circumferential accent bumper collars (proud by >= 8 mm)
  const makeCollarLathe = (yMid, halfH, rOut) => makeLatheProfile([
    [0, yMid - halfH],
    [L.rBody * 0.94, yMid - halfH],
    [rOut, yMid - halfH * 0.55],
    [rOut + 0.003 * S, yMid],
    [rOut, yMid + halfH * 0.55],
    [L.rBody * 0.94, yMid + halfH],
    [0, yMid + halfH]
  ], radSeg);

  const bandBotGeo = makeCollarLathe(L.yBandBot, 0.022 * S, L.rBody + 0.009 * S);
  const bandBotMesh = markNamedPart(makeMesh('fender_band_lower', bandBotGeo, matBand));
  animGroup.add(bandBotMesh);
  bandBotGeo.dispose();

  const bandTopGeo = makeCollarLathe(L.yBandTop, 0.022 * S, L.rBody + 0.009 * S);
  const bandTopMesh = markNamedPart(makeMesh('fender_band_upper', bandTopGeo, matBand));
  animGroup.add(bandTopMesh);
  bandTopGeo.dispose();

  // 5. High-visibility retro-reflective marine safety collar (nightMode accent <= 8% area)
  const reflH = 0.015 * S;
  const reflGeo = makeLatheProfile([
    [0, L.yReflector - reflH * 0.5],
    [L.rBody * 0.96, L.yReflector - reflH * 0.5],
    [L.rBody * 1.028, L.yReflector - reflH * 0.25],
    [L.rBody * 1.028, L.yReflector + reflH * 0.25],
    [L.rBody * 0.96, L.yReflector + reflH * 0.5],
    [0, L.yReflector + reflH * 0.5]
  ], radSeg);
  const reflMesh = markNamedPart(makeMesh('fender_reflector_strip', reflGeo, matReflector, false));
  animGroup.add(reflMesh);
  reflGeo.dispose();

  // 6. Pierced top & bottom mooring eye lugs + brass grommets
  const holePts = [];
  const holeSeg = 12;
  for (let i = 0; i < holeSeg; i++) {
    const a = (i / holeSeg) * Math.PI * 2;
    holePts.push([Math.cos(a) * L.rEyeHole, Math.sin(a) * L.rEyeHole + L.eyeLugH * 0.08]);
  }
  const lugOutline = [
    [-L.eyeLugW * 0.55, -L.eyeLugH * 0.52],
    [L.eyeLugW * 0.55, -L.eyeLugH * 0.52],
    [L.eyeLugW * 0.46, L.eyeLugH * 0.14],
    [L.eyeLugW * 0.24, L.eyeLugH * 0.48],
    [-L.eyeLugW * 0.24, L.eyeLugH * 0.48],
    [-L.eyeLugW * 0.46, L.eyeLugH * 0.14]
  ];
  const eyeLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lugOutline, L.eyeLugD, 0.008 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [holePts] }
  ));

  const eyeTopMesh = markNamedPart(makeMesh('fender_eye_top', eyeLugGeo, matCap));
  eyeTopMesh.position.set(0, L.capTopY1 + L.eyeLugH * 0.36, 0);
  animGroup.add(eyeTopMesh);

  const eyeBotMesh = markNamedPart(makeMesh('fender_eye_bot', eyeLugGeo, matCap));
  eyeBotMesh.rotation.z = Math.PI;
  eyeBotMesh.scale.set(0.84, 0.72, 0.86);
  eyeBotMesh.position.set(0, L.eyeBotCenterY + 0.006 * S, 0);
  animGroup.add(eyeBotMesh);
  eyeLugGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rEyeHole + 0.004 * S, 0.0055 * S, 8, 16);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const gTop = makeMesh(`fender_grommet_top_${tag}`, grommetGeo, matBrass);
    gTop.position.set(0, L.eyeTopCenterY, sz * (L.eyeLugD * 0.5 + 0.002 * S));
    animGroup.add(gTop);

    const gBot = makeMesh(`fender_grommet_bot_${tag}`, grommetGeo, matBrass);
    gBot.scale.set(0.84, 0.84, 0.84);
    gBot.position.set(0, L.eyeBotCenterY, sz * (L.eyeLugD * 0.43 + 0.002 * S));
    animGroup.add(gBot);
  }
  grommetGeo.dispose();

  // 7. Brass inflation needle valve & slotted plug on upper shoulder (+X/+Z 45 deg)
  const valveAng = Math.PI * 0.25;
  const rValvePos = L.rBody * 0.84;
  const valveY = L.capTopY0 + (L.capTopY1 - L.capTopY0) * 0.62;
  const valveGroup = makeOffsetGroup(animGroup, 'fender_valve_mount', {
    pos: [Math.sin(valveAng) * rValvePos, valveY, Math.cos(valveAng) * rValvePos],
    rot: [0.58, valveAng, 0]
  });
  const valveBezelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.022 * S, -0.014 * S],
    [0.024 * S, 0.006 * S],
    [0.018 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const valveBezel = markNamedPart(makeMesh('fender_valve_bezel', valveBezelGeo, matBrass));
  valveGroup.add(valveBezel);
  valveBezelGeo.dispose();

  const valvePlugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.4));
  const valvePlug = makeMesh('fender_valve_plug', valvePlugGeo, matSteel);
  valvePlug.position.set(0, 0.012 * S, 0);
  valveGroup.add(valvePlug);
  valvePlugGeo.dispose();

  // 8. Chunky brass mold studs around top and bottom cap collars (4 top + 4 bottom)
  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const stTop = makeMesh(`fender_stud_top_${i}`, studGeo, matBrass);
    stTop.position.set(Math.sin(a) * (L.rBody + 0.010 * S), L.yBandTop, Math.cos(a) * (L.rBody + 0.010 * S));
    animGroup.add(stTop);

    const stBot = makeMesh(`fender_stud_bot_${i}`, studGeo, matBrass);
    stBot.position.set(Math.sin(a) * (L.rBody + 0.010 * S), L.yBandBot, Math.cos(a) * (L.rBody + 0.010 * S));
    animGroup.add(stBot);
  }
  studGeo.dispose();

  // 9. Vertical anti-roll bumper ribs (structure knob: ribCount)
  // Offset by PI / ribCount so front (+Z) and back (-Z) decals always sit cleanly in a rib valley.
  if (L.ribCount > 0) {
    const rRib = 0.0135 * S;
    const ribY0 = L.yBandBot + 0.012 * S;
    const ribY1 = L.yBandTop - 0.012 * S;
    const ribH = ribY1 - ribY0;
    const ribPts = [
      [0, ribY0, L.rBody * 0.94],
      [0, ribY0 + ribH * 0.08, L.rBody * 0.995],
      [0, L.bodyMidY, L.rBody * 1.025],
      [0, ribY1 - ribH * 0.08, L.rBody * 0.995],
      [0, ribY1, L.rBody * 0.94]
    ];
    const ribGeo = makeTaperedTube(
      ribPts,
      [rRib * 0.45, rRib, rRib * 1.12, rRib, rRib * 0.45],
      10,
      8,
      { profile: 'round', capEnds: true }
    );
    for (let i = 0; i < L.ribCount; i++) {
      const ang = ((i + 0.5) / L.ribCount) * Math.PI * 2;
      const ribMesh = makeMesh(`fender_rib_${i}`, ribGeo, matBody);
      ribMesh.rotation.y = ang;
      animGroup.add(ribMesh);
    }
    ribGeo.dispose();
  }

  // 10. Top stainless steel D-shackle on zeroed shackle_pivot
  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.eyeTopCenterY, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 45], z: [-30, 30] }
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_rest_offset', { rot: [0.05, 0, -0.04] });

  const pinHalfZ = L.eyeLugD * 0.5 + 0.022 * S;
  const pinGeo = new THREE.CylinderGeometry(L.rShackleWire * 0.92, L.rShackleWire * 0.92, pinHalfZ * 2.25, 10);
  pinGeo.rotateX(Math.PI * 0.5);
  const shacklePin = markNamedPart(makeMesh('shackle_pin', pinGeo, matSteel));
  shackleOffset.add(shacklePin);
  pinGeo.dispose();

  const pinHeadGeo = new THREE.CylinderGeometry(L.rShackleWire * 1.65, L.rShackleWire * 1.65, 0.012 * S, 6);
  pinHeadGeo.rotateX(Math.PI * 0.5);
  const pinHead = makeMesh('shackle_pin_head', pinHeadGeo, matBrass);
  pinHead.position.set(0, 0, pinHalfZ * 1.12);
  shackleOffset.add(pinHead);
  pinHeadGeo.dispose();

  const bowPts = [
    [0, 0, -pinHalfZ],
    [0, L.shackleBowH * 0.42, -pinHalfZ * 1.06],
    [0, L.shackleBowH * 0.86, -pinHalfZ * 0.62],
    [0, L.shackleBowH, 0],
    [0, L.shackleBowH * 0.86, pinHalfZ * 0.62],
    [0, L.shackleBowH * 0.42, pinHalfZ * 1.06],
    [0, 0, pinHalfZ]
  ];
  const bowGeo = makeTaperedTube(bowPts, L.rShackleWire, 18, 10, { profile: 'round', capEnds: true });
  const shackleBow = markNamedPart(makeMesh('shackle_bow', bowGeo, matSteel));
  shackleOffset.add(shackleBow);
  bowGeo.dispose();

  // 11. Optional nautical rope harness, mooring line whip & dock rope coil (structure knob: hasRopeHarness)
  if (L.hasRopeHarness) {
    const ringSeg = lodSeg(24, 16);
    const makeRopeRing = (name, yPos, rRing, rTube) => {
      const pts = [];
      for (let i = 0; i < ringSeg; i++) {
        const a = (i / ringSeg) * Math.PI * 2;
        pts.push([Math.cos(a) * rRing, yPos, Math.sin(a) * rRing]);
      }
      const geo = makeTaperedTube(pts, rTube, ringSeg, 8, { closed: true, profile: 'round' });
      const mesh = makeMesh(name, geo, matRope);
      animGroup.add(mesh);
      geo.dispose();
      return mesh;
    };

    const rHarnessRing = L.rBody + (L.ribCount > 0 ? 0.022 * S : 0.014 * S);
    const yGirthTop = L.yBandTop - 0.042 * S;
    const yGirthBot = L.yBandBot + 0.042 * S;
    markNamedPart(makeRopeRing('rope_lashing_upper', yGirthTop, rHarnessRing, L.rRope * 0.85));
    markNamedPart(makeRopeRing('rope_lashing_lower', yGirthBot, rHarnessRing, L.rRope * 0.85));

    // 4 vertical harness lashing straps & brass cinch rings at 45 deg diagonals (clear of front/back decals)
    const cinchGeo = new THREE.TorusGeometry(L.rRope * 1.25, 0.0045 * S, 8, 12);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.sin(a);
      const sz = Math.cos(a);
      const strapPts = [
        [sx * (rHarnessRing - 0.003 * S), yGirthBot - 0.006 * S, sz * (rHarnessRing - 0.003 * S)],
        [sx * (rHarnessRing + 0.006 * S), L.bodyMidY, sz * (rHarnessRing + 0.006 * S)],
        [sx * (rHarnessRing - 0.003 * S), yGirthTop + 0.006 * S, sz * (rHarnessRing - 0.003 * S)]
      ];
      const strapGeo = makeTaperedTube(strapPts, L.rRope * 0.72, 10, 7, { profile: 'round', capEnds: true });
      const strap = makeMesh(`rope_vertical_strap_${i}`, strapGeo, matRope);
      animGroup.add(strap);
      strapGeo.dispose();

      const cinch = makeMesh(`harness_cinch_ring_${i}`, cinchGeo, matBrass);
      cinch.position.set(sx * (rHarnessRing + 0.003 * S), yGirthTop, sz * (rHarnessRing + 0.003 * S));
      cinch.rotation.y = a;
      animGroup.add(cinch);
    }
    cinchGeo.dispose();

    // Asymmetric hanging mooring line & brass whipping collar from top shackle bow draping down -X
    const linePts = [
      [0, L.shackleBowH - 0.004 * S, 0],
      [-0.048 * S, L.shackleBowH + 0.032 * S, 0.014 * S],
      [-L.rBody * 0.78, L.shackleBowH * 0.12, 0.028 * S],
      [-L.rBody * 1.08, -0.095 * S, 0.022 * S],
      [-L.rBody * 1.12, -L.barrelH * 0.36, -0.012 * S],
      [-L.rBody * 1.06, -L.barrelH * 0.56, -0.034 * S]
    ];
    const lineGeo = makeTaperedTube(linePts, L.rRope, 22, 8, { profile: 'round', capEnds: true });
    const mooringLine = markNamedPart(makeMesh('mooring_line_whip', lineGeo, matRope));
    shackleOffset.add(mooringLine);
    lineGeo.dispose();

    const whipCollarGeo = new THREE.CylinderGeometry(L.rRope * 1.24, L.rRope * 1.24, 0.026 * S, 10);
    const whipCollar = makeMesh('mooring_whip_collar', whipCollarGeo, matBrass);
    whipCollar.position.set(-L.rBody * 1.07, -L.barrelH * 0.52, -0.030 * S);
    whipCollar.rotation.z = 0.14;
    shackleOffset.add(whipCollar);
    whipCollarGeo.dispose();

    // Grounded 3-turn coiled dock rope resting cleanly at y >= 0 around lower base
    const rCoilBase = L.rBody * 0.96 + L.rRope * 1.15;
    markNamedPart(makeRopeRing('dock_rope_coil_0', L.rRope, rCoilBase, L.rRope));
    makeRopeRing('dock_rope_coil_1', L.rRope, rCoilBase + L.rRope * 1.92, L.rRope);
    makeRopeRing('dock_rope_coil_2', L.rRope * 2.68, rCoilBase + L.rRope * 0.96, L.rRope * 0.96);
  }

  // 12. Crisp nautical stencil decals on front (+Z) and back (-Z) barrel valleys
  const matFrontDecal = makeCanvasDecal('mat_fender_badge_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#224477';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#224477';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARINE F-4', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('2.0 PSI MAX', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('fender_brand_badge_front', bodyMesh, matFrontDecal, [L.rBody * 0.78, L.rBody * 0.39], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_fender_badge_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E343D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT-04', w * 0.5, h * 0.5, w * 0.65);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.05 });

  mountSurfaceDecal('fender_spec_badge_back', bodyMesh, matBackDecal, [L.rBody * 0.70, L.rBody * 0.35], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 13. Hardware Interface Sockets & Analytical Capsule Collider
  addSocket('top_hang', shackleOffset, [0, L.shackleBowH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('bottom_tether', animGroup, [0, L.eyeBotCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('side_mount', animGroup, [0, L.bodyMidY, L.rBody + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_boat_fender_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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