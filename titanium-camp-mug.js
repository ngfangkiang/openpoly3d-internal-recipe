// Asset: titanium_camp_mug | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Procedural ultralight titanium camp mug with hollow lathe body, folding butterfly wire handles, and hinged vented lid.
// Rig: hinge_mechanism (lid_pivot + handle_f_pivot + handle_b_pivot), zeroed rest pose, day/night thermal glow.

export const meta = {
  id: 'titanium_camp_mug',
  name: 'Titanium Camp Mug',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'camp_cookware', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'titanium', 'mug', 'cookware', 'bushcraft', 'ultralight'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mug cavity for hot brew steam VFX or pickup items',
    top_stack: 'Top center of lid or rim for stacking small camp props',
    slot_1: 'Rear carabiner bail loop for clipping to packs or utility hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_titanium',
      options: ['raw_titanium', 'anodized_cobalt', 'campfire_blued']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.01
    },
    hasLid: {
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
      label: 'Raw Titanium Trail Mug',
      values: { colorway: 'raw_titanium', accentColor: '', mugHeight: 0.18, hasLid: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Open Cup',
      values: { colorway: 'raw_titanium', accentColor: '', mugHeight: 0.14, hasLid: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Tall Pot',
      values: { colorway: 'anodized_cobalt', accentColor: '', mugHeight: 0.24, hasLid: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Campfire Ember Brew',
      values: { colorway: 'campfire_blued', accentColor: '#FF9E2C', mugHeight: 0.19, hasLid: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cobalt Lidless Tumbler',
      values: { colorway: 'anodized_cobalt', accentColor: '#00E5FF', mugHeight: 0.21, hasLid: false, openAmount: 0.0, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'camp_titanium_kettle',
    'folding_camp_stove',
    'insulated_camp_flask',
    'enamel_camp_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_titanium', 'anodized_cobalt', 'campfire_blued'], 'raw_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.14, 0.24, 0.18);
  const hasLid = options.hasLid !== undefined ? Boolean(options.hasLid) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasLid, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    raw_titanium:    { body: '#AEB8C2', heat: '#7E8BA0', brass: '#D4A24C', grip: '#C94B3B', cord: '#5A4634', brew: '#3B2012', glow: '#FF9E2C' },
    anodized_cobalt: { body: '#4674B8', heat: '#2E4C82', brass: '#D8AE5A', grip: '#3A434E', cord: '#3E5A6C', brew: '#381E10', glow: '#00E5FF' },
    campfire_blued:  { body: '#8C94A6', heat: '#5A4A7E', brass: '#C89242', grip: '#4B5B44', cord: '#6E4726', brew: '#4A2412', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = mugHeight * S;
  const rBody = 0.072 * S;
  const wallThick = 0.0085 * S;
  const rLip = rBody + 0.0065 * S;
  const rInner = rBody - wallThick;
  const rBrew = rInner - 0.0012 * S;
  const rWire = 0.0046 * S;
  const rSleeve = 0.0076 * S;
  const gripBotY = bodyH * 0.19;
  const gripTopY = bodyH * 0.36;
  const lidH = 0.022 * S;
  const lidHingeY = bodyH + 0.003 * S;
  const lidHingeZ = -rLip - 0.005 * S;
  const bracketY = bodyH * 0.56;
  const handleReachX = 0.056 * S;
  const handleHalfH = Math.min(bodyH * 0.25, 0.048 * S);

  const L = strictLayout({
    S, bodyH, rBody, wallThick, rLip, rInner, rBrew, rWire, rSleeve,
    gripBotY, gripTopY, lidH, lidHingeY, lidHingeZ, bracketY, handleReachX, handleHalfH
  });

  const matBody = makeMat('mat_titanium_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHeat = makeMat('mat_titanium_heat', 'secondary_trim', {
    color: pal.heat,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_silicone_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCord = makeMat('mat_paracord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBrew = makeMat('mat_brew_liquid', 'secondary_trim', {
    color: pal.brew,
    roughness: 0.10,
    metalness: 0.08,
    emissive: '#FF7A1A',
    emissiveIntensity: nightMode ? 0.38 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FF7A1A',
    nightEmissiveIntensity: 0.38
  });
  const matGlow = makeMat('mat_thermal_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_titanium;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_titanium_body) matByName.mat_titanium_body.color.set(p.body);
    if (matByName.mat_titanium_heat) matByName.mat_titanium_heat.color.set(p.heat);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_silicone_grip) matByName.mat_silicone_grip.color.set(p.grip);
    if (matByName.mat_paracord) matByName.mat_paracord.color.set(p.cord);
    if (matByName.mat_brew_liquid) {
      matByName.mat_brew_liquid.color.set(p.brew);
      setDayEmissive(matByName.mat_brew_liquid, '#000000', 0.0);
      setNightEmissive(matByName.mat_brew_liquid, '#FF7A1A', 0.38);
    }
    if (matByName.mat_thermal_glow) {
      matByName.mat_thermal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_thermal_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_thermal_glow, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 18);

  // 1. Hollow watertight titanium mug body
  const mugProfile = [
    [0, 0.002 * S],
    [L.rBody * 0.72, 0.002 * S],
    [L.rBody * 0.80, 0],
    [L.rBody * 0.90, 0],
    [L.rBody * 0.97, 0.009 * S],
    [L.rBody, 0.022 * S],
    [L.rBody * 1.015, L.bodyH - 0.015 * S],
    [L.rLip, L.bodyH - 0.006 * S],
    [L.rLip, L.bodyH - 0.002 * S],
    [L.rBody + 0.001 * S, L.bodyH],
    [L.rInner + 0.002 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.006 * S],
    [L.rInner * 0.985, 0.024 * S],
    [L.rInner * 0.84, 0.016 * S],
    [0, 0.015 * S]
  ];
  const bodyGeo = makeLatheProfile(mugProfile, radialSeg);
  const bodyMesh = markNamedPart(makeMesh('mug_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Heat-blued campfire patina lower ring
  const heatRingProfile = [
    [L.rBody * 0.94, 0.006 * S],
    [L.rBody + 0.0026 * S, 0.012 * S],
    [L.rBody + 0.0028 * S, L.gripBotY - 0.004 * S],
    [L.rBody * 0.99, L.gripBotY]
  ];
  const heatRingGeo = makeLatheProfile(heatRingProfile, radialSeg);
  const heatRingMesh = markNamedPart(makeMesh('mug_base_ring', heatRingGeo, matHeat));
  animGroup.add(heatRingMesh);
  heatRingGeo.dispose();

  // 3. Textured matte silicone grip collar
  const gripProfile = [
    [L.rBody, L.gripBotY],
    [L.rBody + 0.0048 * S, L.gripBotY + 0.003 * S],
    [L.rBody + 0.0052 * S, L.gripTopY - 0.003 * S],
    [L.rBody, L.gripTopY]
  ];
  const gripGeo = makeLatheProfile(gripProfile, radialSeg);
  const gripMesh = markNamedPart(makeMesh('mug_grip_collar', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 4. Internal hot brew meniscus disc
  const brewY = L.bodyH * 0.74;
  const brewProfile = [
    [0, brewY - 0.008 * S],
    [L.rBrew, brewY - 0.008 * S],
    [L.rBrew, brewY + 0.0015 * S],
    [L.rBrew * 0.85, brewY],
    [0, brewY]
  ];
  const brewGeo = makeLatheProfile(brewProfile, lodSeg(20, 14));
  const brewMesh = markNamedPart(makeMesh('mug_brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  // 5. Clip-on front silicone sip guard
  const sipPts = [
    [-0.022 * S, 0.006 * S],
    [0.022 * S, 0.006 * S],
    [0.025 * S, -0.009 * S],
    [-0.025 * S, -0.009 * S]
  ];
  const sipGeo = makeBeveledExtrude(sipPts, 0.015 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const sipGuard = markNamedPart(makeMesh('mug_sip_guard', sipGeo, matGrip));
  sipGuard.position.set(0, L.bodyH - 0.001 * S, L.rBody + 0.003 * S);
  animGroup.add(sipGuard);
  sipGeo.dispose();

  // 6. Laser-etched volume scale & mountain badge decal on +Z wall
  const matScaleDecal = makeCanvasDecal('mat_mug_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A313C';
    ctx2d.fillStyle = '#2A313C';
    ctx2d.lineWidth = 5;
    // Mountain peak emblem
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.44);
    ctx2d.lineTo(w * 0.42, h * 0.16);
    ctx2d.lineTo(w * 0.56, h * 0.34);
    ctx2d.lineTo(w * 0.66, h * 0.22);
    ctx2d.lineTo(w * 0.80, h * 0.44);
    ctx2d.closePath();
    ctx2d.stroke();
    // Graduation ticks
    const ticks = [0.56, 0.68, 0.80];
    for (const ty of ticks) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, h * ty);
      ctx2d.lineTo(w * 0.46, h * ty);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('450ml', w * 0.50, h * 0.61, w * 0.34);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TI-UL', w * 0.50, h * 0.83, w * 0.34);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });

  const decalSize = Math.min(0.064 * S, L.bodyH * 0.34);
  const decalCenterY = L.gripTopY + (L.bodyH - 0.016 * S - L.gripTopY) * 0.52;
  mountSurfaceDecal('mug_front_decal', bodyMesh, matScaleDecal, [decalSize, decalSize], {
    face: '+z',
    offsetUV: [0, decalCenterY - L.bodyH * 0.5],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Spot-welded handle mounting bracket + rivets + knuckles on +X side
  const bracketH = L.handleHalfH * 1.95;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, bracketH, 0.046 * S, 0.004 * S, 1, 2.6));
  const bracketMesh = markNamedPart(makeMesh('mug_handle_bracket', bracketGeo, matHeat));
  bracketMesh.position.set(L.rBody - 0.002 * S, L.bracketY, 0);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const [ri, ry, rz] of [[1, 0.34, 0.012], [2, 0.34, -0.012], [3, -0.34, 0.012], [4, -0.34, -0.012]]) {
    const rv = makeMesh(`mug_weld_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(L.rBody + 0.005 * S, L.bracketY + bracketH * ry, rz * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.044 * S, 0.003 * S, 1, 2.6));
  for (const [kTag, ky] of [['top', L.handleHalfH * 0.72], ['bot', -L.handleHalfH * 0.72]]) {
    const kn = makeMesh(`mug_hinge_knuckle_${kTag}`, knuckleGeo, matBrass);
    kn.position.set(L.rBody + 0.006 * S, L.bracketY + ky, 0);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 8. Articulated butterfly folding wire handles (front & rear Y-axis hinges)
  const buildWireHandle = (tag, zSign) => {
    const pivot = markNamedPart(mountPivotAtLocal(`handle_${tag}_pivot`, animGroup, [L.rBody + 0.008 * S, L.bracketY, zSign * 0.014 * S], {
      role: 'handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: zSign > 0 ? [-85, 10] : [-10, 85] },
      defaultOpenRatio: 0
    }));
    const hOffset = makeOffsetGroup(pivot, `handle_${tag}_offset`, { rot: [0, zSign * -0.14, 0] });

    const loopPts = [
      [-0.004 * S, L.handleHalfH * 0.72, 0],
      [L.handleReachX * 0.55, L.handleHalfH * 0.86, zSign * 0.004 * S],
      [L.handleReachX, L.handleHalfH * 0.45, zSign * 0.006 * S],
      [L.handleReachX * 0.96, -L.handleHalfH * 0.42, zSign * 0.006 * S],
      [L.handleReachX * 0.52, -L.handleHalfH * 0.84, zSign * 0.004 * S],
      [-0.004 * S, -L.handleHalfH * 0.72, 0]
    ];
    const wireGeo = makeTaperedTube(loopPts, L.rWire, lodSeg(18, 12), lodSeg(8, 6), { capEnds: true });
    const wireMesh = markNamedPart(makeMesh(`mug_handle_${tag}_wire`, wireGeo, matBody));
    hOffset.add(wireMesh);
    wireGeo.dispose();

    const sleevePts = [
      [L.handleReachX * 0.96, L.handleHalfH * 0.44, zSign * 0.006 * S],
      [L.handleReachX * 1.01, 0, zSign * 0.006 * S],
      [L.handleReachX * 0.94, -L.handleHalfH * 0.40, zSign * 0.006 * S]
    ];
    const sleeveGeo = makeTaperedTube(sleevePts, L.rSleeve, lodSeg(10, 8), lodSeg(8, 6), { capEnds: true });
    const sleeveMesh = makeMesh(`mug_handle_${tag}_sleeve`, sleeveGeo, matGrip);
    hOffset.add(sleeveMesh);
    sleeveGeo.dispose();
  };
  buildWireHandle('f', 1);
  buildWireHandle('b', -1);

  // 9. Rear -Z carabiner bail & glow-in-the-dark paracord toggle (back_34 detail)
  const bailMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const bailMount = markNamedPart(makeMesh('mug_rear_bail_mount', bailMountGeo, matHeat));
  bailMount.position.set(0, L.bodyH * 0.48, -L.rBody + 0.001 * S);
  animGroup.add(bailMount);
  bailMountGeo.dispose();

  const bailPts = [
    [-0.008 * S, L.bodyH * 0.49, -L.rBody - 0.002 * S],
    [-0.011 * S, L.bodyH * 0.44, -L.rBody - 0.018 * S],
    [0, L.bodyH * 0.41, -L.rBody - 0.022 * S],
    [0.011 * S, L.bodyH * 0.44, -L.rBody - 0.018 * S],
    [0.008 * S, L.bodyH * 0.49, -L.rBody - 0.002 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0034 * S, lodSeg(12, 8), 6, { capEnds: true });
  const bailMesh = makeMesh('mug_rear_bail_loop', bailGeo, matBrass);
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const cordPts = [
    [0, L.bodyH * 0.415, -L.rBody - 0.020 * S],
    [0.004 * S, L.bodyH * 0.31, -L.rBody - 0.025 * S],
    [-0.002 * S, L.bodyH * 0.21, -L.rBody - 0.022 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, lodSeg(10, 6), 6, { capEnds: true });
  const cordMesh = makeMesh('mug_lanyard_cord', cordGeo, matCord);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 0)));
  const beadMesh = markNamedPart(makeMesh('mug_lanyard_bead', beadGeo, matGlow, false));
  beadMesh.position.set(-0.002 * S, L.bodyH * 0.195, -L.rBody - 0.022 * S);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  // 10. Hinged vented titanium lid (optional structure knob)
  let topStackParent = animGroup;
  let topStackPos = [0, L.bodyH, 0];

  if (hasLid) {
    const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const hingeBase = markNamedPart(makeMesh('mug_lid_hinge_base', hingeBaseGeo, matHeat));
    hingeBase.position.set(0, L.lidHingeY - 0.009 * S, L.lidHingeZ + 0.006 * S);
    animGroup.add(hingeBase);
    hingeBaseGeo.dispose();

    const pinProfile = [
      [0, -0.020 * S],
      [0.0042 * S, -0.020 * S],
      [0.0042 * S, 0.020 * S],
      [0, 0.020 * S]
    ];
    const pinGeo = makeLatheProfile(pinProfile, 10);
    const pinMesh = makeMesh('mug_lid_hinge_pin', pinGeo, matBrass);
    pinMesh.rotation.z = Math.PI / 2;
    pinMesh.position.set(0, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.6));
    const leafMesh = makeMesh('mug_lid_hinge_leaf', leafGeo, matBrass);
    leafMesh.position.set(0, 0.003 * S, 0.010 * S);
    lidOffset.add(leafMesh);
    leafGeo.dispose();

    const lidCenterZ = -L.lidHingeZ;
    const lidProfile = [
      [0, -0.003 * S],
      [L.rInner - 0.002 * S, -0.003 * S],
      [L.rInner - 0.002 * S, 0.001 * S],
      [L.rLip + 0.003 * S, 0.001 * S],
      [L.rLip + 0.003 * S, 0.010 * S],
      [L.rBody * 0.90, L.lidH],
      [L.rBody * 0.64, L.lidH],
      [L.rBody * 0.56, L.lidH - 0.005 * S],
      [0, L.lidH - 0.005 * S]
    ];
    const lidGeo = makeLatheProfile(lidProfile, radialSeg);
    const lidMesh = markNamedPart(makeMesh('mug_lid_shell', lidGeo, matBody));
    lidMesh.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5));
    const bridgeMesh = makeMesh('mug_lid_tab_bridge', bridgeGeo, matBrass);
    bridgeMesh.position.set(0, L.lidH - 0.003 * S, lidCenterZ);
    lidOffset.add(bridgeMesh);
    bridgeGeo.dispose();

    const tabPts = [
      [-0.010 * S, L.lidH - 0.003 * S, lidCenterZ],
      [-0.015 * S, L.lidH + 0.014 * S, lidCenterZ],
      [0, L.lidH + 0.020 * S, lidCenterZ],
      [0.015 * S, L.lidH + 0.014 * S, lidCenterZ],
      [0.010 * S, L.lidH - 0.003 * S, lidCenterZ]
    ];
    const tabGeo = makeTaperedTube(tabPts, 0.0032 * S, lodSeg(12, 8), 6, { capEnds: true });
    const tabMesh = markNamedPart(makeMesh('mug_lid_tab_wire', tabGeo, matHeat));
    lidOffset.add(tabMesh);
    tabGeo.dispose();

    const tabGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.6));
    const tabGrip = makeMesh('mug_lid_tab_grip', tabGripGeo, matGrip);
    tabGrip.position.set(0, L.lidH + 0.019 * S, lidCenterZ);
    lidOffset.add(tabGrip);
    tabGripGeo.dispose();

    const ventGeo = makeLatheProfile([
      [0, 0],
      [0.0062 * S, 0],
      [0.0062 * S, 0.0045 * S],
      [0, 0.0045 * S]
    ], 10);
    for (const [vi, vx, vz] of [[1, -0.022, 0.036], [2, 0, 0.044], [3, 0.022, 0.036]]) {
      const vent = makeMesh(`mug_lid_vent_${vi}`, ventGeo, matHeat);
      vent.position.set(vx * S, L.lidH - 0.004 * S, lidCenterZ + vz * S);
      lidOffset.add(vent);
    }
    ventGeo.dispose();

    const bezelGeo = makeLatheProfile([
      [0, 0],
      [0.0105 * S, 0],
      [0.0092 * S, 0.006 * S],
      [0, 0.006 * S]
    ], 12);
    const bezelMesh = makeMesh('mug_lid_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.lidH - 0.005 * S, lidCenterZ - 0.038 * S);
    lidOffset.add(bezelMesh);
    bezelGeo.dispose();

    const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)));
    const jewelMesh = markNamedPart(makeMesh('mug_lid_heat_jewel', jewelGeo, matGlow, false));
    jewelMesh.position.set(0, L.lidH + 0.003 * S, lidCenterZ - 0.038 * S);
    lidOffset.add(jewelMesh);
    jewelGeo.dispose();

    topStackParent = lidOffset;
    topStackPos = [0, L.lidH + 0.024 * S, lidCenterZ];
  }

  addSocket('interior_socket', animGroup, [0, L.bodyH * 0.78, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', topStackParent, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyH * 0.41, -L.rBody - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mug_body',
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