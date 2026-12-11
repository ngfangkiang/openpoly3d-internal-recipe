// Asset: emergency_flashlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Rugged rescue spotlight with articulated carry handle, prismatic thumb switch, and modular bezel/beacon.

export const meta = {
  id: 'emergency_flashlight',
  name: 'Emergency Flashlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'portable_luminaire', 'toggleable_light', 'customizable_colorway'],
  sceneTags: ['emergency', 'flashlight', 'rescue', 'lamp', 'lighting', 'prop', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    beam_fx: 'Front lens center (+Z) for volumetric flashlight beam or flare VFX',
    grip: 'Top ergonomic carry handle center for character grip or tool attachment',
    top_stack: 'Top mounting deck on lamp head for compact beacons or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_yellow',
      options: ['rescue_yellow', 'fire_crimson', 'tactical_slate']
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.50,
      step: 0.02
    },
    bezelStyle: {
      type: 'select',
      group: 'structure',
      default: 'crenellated',
      options: ['crenellated', 'guarded_cage', 'smooth_bumper']
    },
    hasSideBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleFold: {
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
      label: 'Rescue Yellow Spotlight',
      values: { colorway: 'rescue_yellow', barrelLength: 0.38, bezelStyle: 'crenellated', hasSideBeacon: true, handleFold: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Torch',
      values: { colorway: 'tactical_slate', barrelLength: 0.28, bezelStyle: 'smooth_bumper', hasSideBeacon: false, handleFold: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Fire Lantern',
      values: { colorway: 'fire_crimson', barrelLength: 0.50, bezelStyle: 'guarded_cage', hasSideBeacon: true, handleFold: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Searchlight',
      values: { colorway: 'rescue_yellow', barrelLength: 0.40, bezelStyle: 'crenellated', hasSideBeacon: true, handleFold: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Upright Utility Light',
      values: { colorway: 'tactical_slate', barrelLength: 0.34, bezelStyle: 'guarded_cage', hasSideBeacon: false, handleFold: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'emergency_warning_beacon',
    'first_aid_rescue_kit',
    'portable_camp_lantern',
    'industrial_hazard_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_yellow', 'fire_crimson', 'tactical_slate'], 'rescue_yellow');
  const barrelLength = clamp(options.barrelLength, 0.28, 0.50, 0.38);
  const bezelStyle = pick(options.bezelStyle, ['crenellated', 'guarded_cage', 'smooth_bumper'], 'crenellated');
  const hasSideBeacon = options.hasSideBeacon !== undefined ? Boolean(options.hasSideBeacon) : true;
  const handleFold = clamp(options.handleFold, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, barrelLength, bezelStyle, hasSideBeacon, handleFold, nightMode, scale: scaleVal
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
    rescue_yellow:  { body: '#F2B705', rubber: '#2B3038', knurl: '#353C47', metal: '#B8C4D0', brass: '#D4A24C', led: '#FFF4D2', beacon: '#FF4D2E' },
    fire_crimson:   { body: '#C93B4B', rubber: '#262A31', knurl: '#333942', metal: '#C2CDD8', brass: '#E0AE4F', led: '#FFF6DE', beacon: '#FF9E2C' },
    tactical_slate: { body: '#4C5866', rubber: '#22262D', knurl: '#2E343E', metal: '#9EAAB8', brass: '#C89B4B', led: '#E8F7FF', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_yellow;

  const S = scaleVal;
  const bodyLen = barrelLength * S;
  const rBarrel = 0.056 * S;
  const rHead = 0.088 * S;
  const rTail = 0.058 * S;
  const rLens = rHead - 0.013 * S;
  const footH = 0.022 * S;
  const centerY = footH + rHead + 0.008 * S;
  const zTail = -bodyLen * 0.50;
  const zNeck = bodyLen * 0.14;
  const zHeadStart = bodyLen * 0.24;
  const zFront = bodyLen * 0.50;
  const cheekW = 0.022 * S;
  const cheekH = 0.068 * S;
  const cheekLen = Math.max(0.11 * S, (zNeck - zTail) * 0.56);
  const cheekZ = (zTail + zNeck) * 0.50;
  const zHandlePivot = zNeck + 0.024 * S;
  const handlePivotY = centerY + rHead + 0.012 * S;
  const handleArmH = 0.052 * S;
  const handleSpanZ = Math.max(0.13 * S, (zHandlePivot - zTail) * 0.72);
  const switchSlideMax = 0.022 * S;
  const zSwitchCenter = zNeck - 0.032 * S;

  const L = strictLayout({
    S, bodyLen, rBarrel, rHead, rTail, rLens, footH, centerY,
    zTail, zNeck, zHeadStart, zFront,
    cheekW, cheekH, cheekLen, cheekZ,
    zHandlePivot, handlePivotY, handleArmH, handleSpanZ,
    switchSlideMax, zSwitchCenter
  });

  const matBody = makeMat('mat_flashlight_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.05,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_flashlight_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_flashlight_knurl', 'secondary_trim', {
    color: pal.knurl,
    roughness: 0.76,
    metalness: 0.06,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_flashlight_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_flashlight_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_flashlight_reflector', 'metal_hardware', {
    color: '#E8EEF5',
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_flashlight_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_flashlight_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.24,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.65
  });
  const matBeacon = makeMat('mat_flashlight_beacon', 'emissive_core', {
    color: pal.beacon,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.beacon,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.beacon,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.beacon,
    nightEmissiveIntensity: 1.45
  });

  const matSpecDecal = makeCanvasDecal('mat_flashlight_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B705';
    for (let i = -2; i < 14; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, 0);
      ctx2d.lineTo(i * 42 + 20, 0);
      ctx2d.lineTo(i * 42 - 4, 34);
      ctx2d.lineTo(i * 42 - 24, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 44, w - 20, h - 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RESCUE-09', 28, 120, w - 56);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('1200 LM  IP68  SOS', 28, 174, w - 56);
    for (let b = 0; b < 4; b++) {
      ctx2d.fillStyle = b < 3 ? '#3FB950' : '#4E5A68';
      ctx2d.fillRect(28 + b * 44, 198, 34, 24);
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14, transparent: false });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_yellow;
    if (matByName.mat_flashlight_body) matByName.mat_flashlight_body.color.set(p.body);
    if (matByName.mat_flashlight_rubber) matByName.mat_flashlight_rubber.color.set(p.rubber);
    if (matByName.mat_flashlight_knurl) matByName.mat_flashlight_knurl.color.set(p.knurl);
    if (matByName.mat_flashlight_metal) matByName.mat_flashlight_metal.color.set(p.metal);
    if (matByName.mat_flashlight_brass) matByName.mat_flashlight_brass.color.set(p.brass);
    if (matByName.mat_flashlight_led) {
      matByName.mat_flashlight_led.color.set(p.led);
      setDayEmissive(matByName.mat_flashlight_led, p.led, 0.24);
      setNightEmissive(matByName.mat_flashlight_led, p.led, 1.65);
    }
    if (matByName.mat_flashlight_beacon) {
      matByName.mat_flashlight_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_flashlight_beacon, p.beacon, 0.20);
      setNightEmissive(matByName.mat_flashlight_beacon, p.beacon, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Primary sculpted barrel + flared spotlight head
  const bodyProfile = [
    [0, L.zTail + 0.012 * S],
    [L.rBarrel * 0.88, L.zTail + 0.012 * S],
    [L.rBarrel, L.zTail + 0.026 * S],
    [L.rBarrel, L.zNeck - 0.012 * S],
    [L.rBarrel * 1.10, L.zNeck],
    [L.rHead * 0.92, L.zHeadStart],
    [L.rHead, L.zHeadStart + 0.024 * S],
    [L.rHead, L.zFront - 0.026 * S],
    [L.rHead * 0.94, L.zFront - 0.016 * S],
    [L.rLens * 0.94, L.zFront - 0.016 * S],
    [L.rLens * 0.94, L.zHeadStart + 0.016 * S],
    [0, L.zHeadStart + 0.016 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, radialSeg, null, 34);
  const bodyMesh = markNamedPart(makeMesh('flashlight_body', bodyGeo, matBody));
  bodyMesh.rotation.x = Math.PI * 0.5;
  bodyMesh.position.set(0, L.centerY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Knurled ergonomic grip sleeve on mid-barrel
  const gripZ0 = L.zTail + 0.044 * S;
  const gripZ1 = L.zNeck - 0.026 * S;
  const gripProfile = [
    [0, gripZ0],
    [L.rBarrel + 0.002 * S, gripZ0],
    [L.rBarrel + 0.007 * S, gripZ0 + 0.010 * S],
    [L.rBarrel + 0.007 * S, gripZ1 - 0.010 * S],
    [L.rBarrel + 0.002 * S, gripZ1],
    [0, gripZ1]
  ];
  const gripGeo = makeLatheProfile(gripProfile, radialSeg, null, 36);
  const gripMesh = markNamedPart(makeMesh('flashlight_grip_sleeve', gripGeo, matKnurl));
  gripMesh.rotation.x = Math.PI * 0.5;
  gripMesh.position.set(0, L.centerY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 3. Machined aluminum heatsink cooling fins at barrel-head neck
  const finCount = 4;
  for (let i = 0; i < finCount; i++) {
    const t = i / (finCount - 1);
    const fz = L.zNeck + t * (L.zHeadStart - L.zNeck - 0.010 * S);
    const rFin = L.rBarrel * (1.14 + t * 0.24);
    const finGeo = makeLatheProfile([
      [0, fz - 0.005 * S],
      [rFin - 0.004 * S, fz - 0.005 * S],
      [rFin, fz - 0.002 * S],
      [rFin, fz + 0.002 * S],
      [rFin - 0.004 * S, fz + 0.005 * S],
      [0, fz + 0.005 * S]
    ], radialSeg, null, 28);
    const finMesh = makeMesh(`flashlight_heatsink_fin_${i + 1}`, finGeo, matMetal);
    finMesh.rotation.x = Math.PI * 0.5;
    finMesh.position.set(0, L.centerY, 0);
    animGroup.add(finMesh);
    finGeo.dispose();
  }

  // 4. Heavy rubber shock-bumper collar around lamp head
  const bumperZ0 = L.zHeadStart + 0.020 * S;
  const bumperZ1 = L.zFront - 0.018 * S;
  const rBumper = L.rHead + 0.009 * S;
  const bumperGeo = makeLatheProfile([
    [0, bumperZ0],
    [L.rHead - 0.004 * S, bumperZ0],
    [rBumper, bumperZ0 + 0.010 * S],
    [rBumper, bumperZ1 - 0.010 * S],
    [L.rHead + 0.002 * S, bumperZ1],
    [0, bumperZ1]
  ], radialSeg, null, 34);
  const bumperMesh = markNamedPart(makeMesh('flashlight_head_bumper', bumperGeo, matRubber));
  bumperMesh.rotation.x = Math.PI * 0.5;
  bumperMesh.position.set(0, L.centerY, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 5. Anti-roll belly cradle + 4 rubber stabilizer feet resting flush on y = 0
  const cradleH = L.centerY - L.rBarrel * 0.72 - L.footH;
  const cradleW = L.rBarrel * 1.62;
  const cradleLen = L.bodyLen * 0.66;
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(cradleW, cradleH + 0.018 * S, cradleLen, 0.012 * S, 2, 2.45, 0.92));
  const cradleMesh = markNamedPart(makeMesh('flashlight_base_cradle', cradleGeo, matBody));
  cradleMesh.position.set(0, L.footH + cradleH * 0.5 + 0.004 * S, -0.015 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const footGeo = makeRoundedBox(0.038 * S, L.footH + 0.006 * S, 0.048 * S, 0.008 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`flashlight_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (cradleW * 0.44),
        L.footH * 0.5,
        -0.015 * S + sz * (cradleLen * 0.36)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 6. Side cheek armor bolsters (left hosts spec decal, right hosts optional side beacon)
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cheekH, L.cheekLen, 0.008 * S, 2, 2.4));
  const cheekL = markNamedPart(makeMesh('flashlight_cheek_r', cheekGeo, matBody));
  cheekL.position.set(-(L.rBarrel + L.cheekW * 0.32), L.centerY, L.cheekZ);
  animGroup.add(cheekL);

  const cheekR = markNamedPart(makeMesh('flashlight_cheek_l', cheekGeo, matBody));
  cheekR.position.set(L.rBarrel + L.cheekW * 0.32, L.centerY, L.cheekZ);
  animGroup.add(cheekR);
  cheekGeo.dispose();

  // Mount high-contrast rescue stencil decal on -X cheek outer face
  mountSurfaceDecal('flashlight_spec_plate', cheekL, matSpecDecal, [L.cheekLen * 0.80, L.cheekH * 0.72], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Parabolic reflector dish + opaque multi-core LED emitter + single clear front lens
  const refZ0 = L.zHeadStart + 0.014 * S;
  const refZ1 = L.zFront - 0.014 * S;
  const refGeo = makeLatheProfile([
    [0, refZ0],
    [0.022 * S, refZ0],
    [L.rLens * 0.46, refZ0 + (refZ1 - refZ0) * 0.25],
    [L.rLens * 0.78, refZ0 + (refZ1 - refZ0) * 0.62],
    [L.rLens * 0.96, refZ1],
    [L.rLens * 0.88, refZ1],
    [L.rLens * 0.70, refZ0 + (refZ1 - refZ0) * 0.62],
    [0.018 * S, refZ0 + 0.006 * S],
    [0, refZ0 + 0.006 * S]
  ], radialSeg, null, 24);
  const refMesh = markNamedPart(makeMesh('flashlight_reflector', refGeo, matReflector));
  refMesh.rotation.x = Math.PI * 0.5;
  refMesh.position.set(0, L.centerY, 0);
  animGroup.add(refMesh);
  refGeo.dispose();

  const ledDieGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledDie = markNamedPart(makeMesh('flashlight_led_core', ledDieGeo, matLed, false));
  ledDie.position.set(0, L.centerY, refZ0 + 0.011 * S);
  animGroup.add(ledDie);
  ledDieGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 16);
  const ledRing = makeMesh('flashlight_led_collar', ledRingGeo, matBrass);
  ledRing.position.set(0, L.centerY, refZ0 + 0.013 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, L.zFront - 0.013 * S],
    [L.rLens * 0.95, L.zFront - 0.013 * S],
    [L.rLens * 0.95, L.zFront - 0.007 * S],
    [L.rLens * 0.55, L.zFront - 0.003 * S],
    [0, L.zFront - 0.001 * S]
  ], radialSeg, null, 24);
  const lensMesh = markNamedPart(makeMesh('flashlight_lens_glass', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, L.centerY, 0);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 8. Front bezel ring + modular bezelStyle structure (crenellated / guarded_cage / smooth_bumper)
  const bezelRingGeo = new THREE.TorusGeometry(L.rHead - 0.004 * S, 0.011 * S, 10, radialSeg);
  const bezelRing = markNamedPart(makeMesh('flashlight_bezel_ring', bezelRingGeo, bezelStyle === 'smooth_bumper' ? matRubber : matMetal));
  bezelRing.position.set(0, L.centerY, L.zFront - 0.010 * S);
  animGroup.add(bezelRing);
  bezelRingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 6);
  if (bezelStyle === 'crenellated') {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6));
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const lug = makeMesh(`flashlight_bezel_lug_${i + 1}`, lugGeo, matMetal);
      lug.position.set(
        Math.cos(ang) * (L.rHead - 0.004 * S),
        L.centerY + Math.sin(ang) * (L.rHead - 0.004 * S),
        L.zFront - 0.001 * S
      );
      lug.rotation.z = ang - Math.PI * 0.5;
      animGroup.add(lug);

      const bolt = makeMesh(`flashlight_bezel_bolt_${i + 1}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(
        Math.cos(ang) * (L.rHead - 0.004 * S),
        L.centerY + Math.sin(ang) * (L.rHead - 0.004 * S),
        L.zFront + 0.008 * S
      );
      animGroup.add(bolt);
    }
    lugGeo.dispose();
  } else if (bezelStyle === 'guarded_cage') {
    const rCage = L.rHead - 0.004 * S;
    for (let a = 0; a < 2; a++) {
      const ang = a * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const sy = Math.sin(ang);
      const pts = [
        [cx * rCage, L.centerY + sy * rCage, L.zFront - 0.014 * S],
        [cx * rCage * 0.72, L.centerY + sy * rCage * 0.72, L.zFront + 0.016 * S],
        [0, L.centerY, L.zFront + 0.024 * S],
        [-cx * rCage * 0.72, L.centerY - sy * rCage * 0.72, L.zFront + 0.016 * S],
        [-cx * rCage, L.centerY - sy * rCage, L.zFront - 0.014 * S]
      ];
      const barGeo = makeTaperedTube(pts, 0.0055 * S, 12, 8);
      const bar = markNamedPart(makeMesh(`flashlight_cage_bar_${a + 1}`, barGeo, matMetal));
      animGroup.add(bar);
      barGeo.dispose();
    }
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5));
    const hub = makeMesh('flashlight_cage_hub', hubGeo, matBrass);
    hub.position.set(0, L.centerY, L.zFront + 0.023 * S);
    animGroup.add(hub);
    hubGeo.dispose();
  } else {
    const hoodGeo = makeLatheProfile([
      [0, L.zFront - 0.018 * S],
      [L.rHead + 0.008 * S, L.zFront - 0.018 * S],
      [L.rHead + 0.010 * S, L.zFront + 0.008 * S],
      [L.rLens + 0.006 * S, L.zFront + 0.012 * S],
      [L.rLens + 0.002 * S, L.zFront - 0.008 * S],
      [0, L.zFront - 0.008 * S]
    ], radialSeg, null, 34);
    const hood = markNamedPart(makeMesh('flashlight_rubber_hood', hoodGeo, matRubber));
    hood.rotation.x = Math.PI * 0.5;
    hood.position.set(0, L.centerY, 0);
    animGroup.add(hood);
    hoodGeo.dispose();
  }
  boltGeo.dispose();

  // 9. Rear tailcap, recessed SOS tail button, charge flap & lanyard D-ring (Back 3/4 polish)
  const tailGeo = makeLatheProfile([
    [0, L.zTail - 0.026 * S],
    [L.rTail * 0.86, L.zTail - 0.026 * S],
    [L.rTail, L.zTail - 0.016 * S],
    [L.rTail, L.zTail + 0.018 * S],
    [L.rBarrel * 0.96, L.zTail + 0.022 * S],
    [0, L.zTail + 0.022 * S]
  ], radialSeg, null, 34);
  const tailMesh = markNamedPart(makeMesh('flashlight_tailcap', tailGeo, matRubber));
  tailMesh.rotation.x = Math.PI * 0.5;
  tailMesh.position.set(0, L.centerY, 0);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailRibGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rib = makeMesh(`flashlight_tail_rib_${i + 1}`, tailRibGeo, matKnurl);
    rib.position.set(
      Math.cos(ang) * (L.rTail - 0.001 * S),
      L.centerY + Math.sin(ang) * (L.rTail - 0.001 * S),
      L.zTail - 0.002 * S
    );
    rib.rotation.z = ang;
    animGroup.add(rib);
  }
  tailRibGeo.dispose();

  const tailBtnGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.020 * S, -0.008 * S],
    [0.022 * S, 0.004 * S],
    [0.016 * S, 0.008 * S],
    [0, 0.009 * S]
  ], 14, null, 28);
  const tailBtn = markNamedPart(makeMesh('flashlight_tail_sos_button', tailBtnGeo, matBeacon, false));
  tailBtn.rotation.x = -Math.PI * 0.5;
  tailBtn.position.set(0, L.centerY, L.zTail - 0.024 * S);
  animGroup.add(tailBtn);
  tailBtnGeo.dispose();

  const lugBaseGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`flashlight_lanyard_lug_${sx > 0 ? 'l' : 'r'}`, lugBaseGeo, matMetal);
    lug.position.set(sx * 0.022 * S, L.centerY - L.rTail * 0.62, L.zTail - 0.020 * S);
    animGroup.add(lug);
  }
  lugBaseGeo.dispose();

  const lanyardRing = markNamedPart(makeMesh('flashlight_lanyard_ring', new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16), matMetal));
  lanyardRing.rotation.x = Math.PI * 0.36;
  lanyardRing.position.set(0, L.centerY - L.rTail * 0.66, L.zTail - 0.036 * S);
  animGroup.add(lanyardRing);

  const chargeFlapGeo = makeRoundedBox(0.030 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  const chargeFlap = makeMesh('flashlight_charge_port_flap', chargeFlapGeo, matRubber);
  chargeFlap.position.set(0, L.centerY + L.rBarrel + 0.003 * S, L.zTail + 0.036 * S);
  animGroup.add(chargeFlap);
  chargeFlapGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.022 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const statusLed = makeMesh('flashlight_battery_indicator', statusLedGeo, matBeacon, false);
  statusLed.position.set(0, L.centerY + L.rBarrel + 0.007 * S, L.zTail + 0.058 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 10. Optional asymmetric +X side emergency COB strobe beacon pod (structure knob)
  if (hasSideBeacon) {
    const podD = 0.024 * S;
    const podH = L.cheekH * 0.78;
    const podLen = L.cheekLen * 0.82;
    const podGeo = makeRecessedPanel(podD, podH, podLen, 0.008 * S, 0.011 * S, 0.004 * S, { upAxis: '+x' });
    const podMesh = markNamedPart(makeMesh('flashlight_side_beacon_housing', podGeo, matRubber));
    podMesh.position.set(L.rBarrel + L.cheekW * 0.78, L.centerY, L.cheekZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    const stripGeo = makeRoundedBox(0.008 * S, podH - 0.020 * S, podLen - 0.022 * S, 0.003 * S, 1, 2.2);
    const stripMesh = markNamedPart(makeMesh('flashlight_side_beacon_emitter', stripGeo, matBeacon, false));
    stripMesh.position.set(L.rBarrel + L.cheekW * 0.78 + 0.004 * S, L.centerY, L.cheekZ);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const coverGeo = makeRoundedBox(0.004 * S, podH - 0.016 * S, podLen - 0.018 * S, 0.002 * S, 1, 2.2);
    const coverMesh = makeMesh('flashlight_side_beacon_cover', coverGeo, matGlass, false);
    coverMesh.position.set(L.rBarrel + L.cheekW * 0.78 + 0.011 * S, L.centerY, L.cheekZ);
    animGroup.add(coverMesh);
    coverGeo.dispose();
  }

  // 11. Top recessed switch bezel + prismatic sliding thumb switch (switch_pivot)
  const swBoxW = 0.044 * S;
  const swBoxH = 0.022 * S;
  const swBoxLen = 0.072 * S;
  const swHousingGeo = makeRecessedPanel(swBoxW, swBoxH, swBoxLen, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const swHousing = markNamedPart(makeMesh('flashlight_switch_housing', swHousingGeo, matRubber));
  swHousing.position.set(0, L.centerY + L.rBarrel + swBoxH * 0.34, L.zSwitchCenter);
  animGroup.add(swHousing);
  swHousingGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [
    0,
    L.centerY + L.rBarrel + swBoxH * 0.72,
    L.zSwitchCenter - L.switchSlideMax * 0.5
  ], {
    role: 'power_switch',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.switchSlideMax] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_slide_offset', [0, 0, nightMode ? L.switchSlideMax : 0]);

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.015 * S, 0.032 * S, 0.004 * S, 1, 2.4));
  const sliderMesh = markNamedPart(makeMesh('flashlight_switch_slider', sliderGeo, matBeacon));
  sliderMesh.position.set(0, 0.003 * S, 0);
  switchOffset.add(sliderMesh);
  sliderGeo.dispose();

  const swRidgeGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  for (const rz of [-0.008 * S, 0, 0.008 * S]) {
    const ridge = makeMesh(`flashlight_switch_ridge_${rz < 0 ? 'b' : (rz > 0 ? 'f' : 'm')}`, swRidgeGeo, matRubber);
    ridge.position.set(0, 0.011 * S, rz);
    switchOffset.add(ridge);
  }
  swRidgeGeo.dispose();

  // 12. Articulated top carry handle / bail (handle_pivot) mounted on twin shoulder yoke towers
  const yokeHalfX = L.rBarrel * 0.72;
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, (L.handlePivotY - (L.centerY + L.rBarrel * 0.65)) + 0.012 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 10);
  for (const sx of [-1, 1]) {
    const tower = makeMesh(`flashlight_handle_tower_${sx > 0 ? 'l' : 'r'}`, towerGeo, matMetal);
    tower.position.set(
      sx * yokeHalfX,
      (L.centerY + L.rBarrel * 0.65 + L.handlePivotY) * 0.5,
      L.zHandlePivot
    );
    animGroup.add(tower);

    const pin = makeMesh(`flashlight_handle_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (yokeHalfX + 0.004 * S), L.handlePivotY, L.zHandlePivot);
    animGroup.add(pin);
  }
  towerGeo.dispose();
  pinGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, L.zHandlePivot], {
    role: 'carry_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 15] },
    defaultOpenRatio: handleFold
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_fold_offset', { rot: [-handleFold * 1.45, 0, 0] });

  const armHalfX = yokeHalfX + 0.014 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `flashlight_handle_arm_f_${sx > 0 ? 'l' : 'r'}`,
      [sx * armHalfX, 0, 0],
      [sx * (armHalfX * 0.88), L.handleArmH, -0.020 * S],
      [0.009 * S, 0.008 * S],
      matMetal,
      { embed: 0.006 * S, radialSeg: 10, parent: handleOffset }
    );
    makeStrutBetween(
      `flashlight_handle_arm_b_${sx > 0 ? 'l' : 'r'}`,
      [sx * (armHalfX * 0.88), L.handleArmH, -L.handleSpanZ + 0.016 * S],
      [sx * (armHalfX * 0.88), 0.006 * S, -L.handleSpanZ],
      [0.008 * S, 0.008 * S],
      matMetal,
      { embed: 0.006 * S, radialSeg: 10, parent: handleOffset }
    );
    makeStrutBetween(
      `flashlight_handle_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (armHalfX * 0.88), L.handleArmH, -0.016 * S],
      [sx * (armHalfX * 0.88), L.handleArmH, -L.handleSpanZ + 0.012 * S],
      0.0075 * S,
      matMetal,
      { embed: 0.006 * S, radialSeg: 10, parent: handleOffset }
    );
  }

  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(armHalfX * 1.88, 0.026 * S, L.handleSpanZ * 0.66, 0.010 * S, 2, 2.35));
  const gripBar = markNamedPart(makeMesh('flashlight_handle_grip', gripBarGeo, matRubber));
  gripBar.position.set(0, L.handleArmH, -L.handleSpanZ * 0.50);
  handleOffset.add(gripBar);
  gripBarGeo.dispose();

  const rearCrossGeo = makeRoundedBox(armHalfX * 1.80, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const rearCross = makeMesh('flashlight_handle_rear_brace', rearCrossGeo, matMetal);
  rearCross.position.set(0, 0.006 * S, -L.handleSpanZ);
  handleOffset.add(rearCross);
  rearCrossGeo.dispose();

  // 13. Standard Sockets & Analytical Collider
  addSocket('beam_fx', animGroup, [0, L.centerY, L.zFront + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('grip', handleOffset, [0, L.handleArmH, -L.handleSpanZ * 0.50], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.rHead + 0.016 * S, L.zHeadStart + 0.030 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_flashlight_body',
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