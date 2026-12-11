// Asset: can_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Architectural & studio PAR can light with weighted circular plinth, U-yoke trunnions,
// recessed baffled optics, cooling fins, rear driver decal, and toggleable barn doors.

export const meta = {
  id: 'can_light',
  name: 'Architectural Can Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'aimable_fixture', 'customizable_colorway'],
  sceneTags: ['lamp', 'light', 'can_light', 'spotlight', 'studio', 'architectural', 'uplight'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front lens aperture center facing +Z along the light beam axis for volumetric light cones',
    slot_1: 'Front bezel rim mount for clip-on color gels, diffusers, or beam modifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_matte',
      options: ['studio_matte', 'brushed_brass', 'arctic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 25,
      min: -15,
      max: 75,
      step: 5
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
      label: 'Studio Matte Can Light',
      values: { colorway: 'studio_matte', accentColor: '', canDiameter: 0.24, hasBarnDoors: true, tiltAngle: 25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Downlight',
      values: { colorway: 'arctic_white', accentColor: '', canDiameter: 0.18, hasBarnDoors: false, tiltAngle: 10, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Stage Brass PAR Can',
      values: { colorway: 'brushed_brass', accentColor: '', canDiameter: 0.32, hasBarnDoors: true, tiltAngle: 40, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Nighttime Cyan Uplight',
      values: { colorway: 'studio_matte', accentColor: '#00E5FF', canDiameter: 0.26, hasBarnDoors: true, tiltAngle: 50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Brass Spot',
      values: { colorway: 'brushed_brass', accentColor: '#FF9E2C', canDiameter: 0.28, hasBarnDoors: false, tiltAngle: 35, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'track_spotlight_rail',
    'studio_softbox_stand',
    'architectural_wall_sconce',
    'dmx_lighting_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_matte', 'brushed_brass', 'arctic_white'], 'studio_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canDiameter = clamp(options.canDiameter, 0.18, 0.32, 0.24);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngle = clamp(options.tiltAngle, -15, 75, 25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canDiameter, hasBarnDoors, tiltAngle, nightMode, scale: scaleVal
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
    studio_matte:  { body: '#363C45', trim: '#23272E', metal: '#B8C4D0', accent: '#FF9E2C', rubber: '#262A30' },
    brushed_brass: { body: '#6D5436', trim: '#2B241D', metal: '#D4A24C', accent: '#FFB347', rubber: '#282522' },
    arctic_white:  { body: '#E8EDF2', trim: '#3B424C', metal: '#9AA6B4', accent: '#FFF1D0', rubber: '#32373F' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_matte;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rCan = canDiameter * 0.5 * S;
  const canLen = canDiameter * 1.42 * S;
  const halfLen = canLen * 0.5;
  const rAperture = rCan * 0.84;
  const recessD = canLen * 0.22;
  const baseH = 0.048 * S;
  const rBase = rCan * 1.28;
  const yokeBaseH = 0.026 * S;
  const yokeArmW = 0.022 * S;
  const yokeArmD = 0.046 * S;
  const yokeClearX = 0.022 * S;
  const yokeArmX = rCan + yokeClearX + yokeArmW * 0.5;
  const rearSwingR = halfLen + 0.068 * S;
  const yokeArmH = rearSwingR * 1.04;
  const pivotY = baseH + yokeBaseH + yokeArmH;
  const tiltRad = (tiltAngle * Math.PI) / 180;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, rCan, canLen, halfLen, rAperture, recessD, baseH, rBase,
    yokeBaseH, yokeArmW, yokeArmD, yokeClearX, yokeArmX, rearSwingR, yokeArmH, pivotY, tiltRad, smooth
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.42, microKind: 'panel_lines'
  });
  const matBaffle = makeMat('mat_can_baffle', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.05
  });
  const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_can_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matGlass = makeMat('mat_can_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_can_emitter', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_can_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.18, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.35 : 0.32,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.32,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_matte;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_baffle) matByName.mat_can_baffle.color.set(p.trim);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_can_metal) matByName.mat_can_metal.color.set(p.metal);
    if (matByName.mat_can_emitter) {
      matByName.mat_can_emitter.color.set(gHex);
      setDayEmissive(matByName.mat_can_emitter, gHex, 0.26);
      setNightEmissive(matByName.mat_can_emitter, gHex, 1.65);
    }
    if (matByName.mat_can_status_led) {
      setDayEmissive(matByName.mat_can_status_led, '#3FB950', 0.32);
      setNightEmissive(matByName.mat_can_status_led, '#3FB950', 1.35);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Weighted Circular Floor Plinth & Non-Slip Rubber Pad
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 0.96, 0.008 * S],
    [0, 0.008 * S]
  ], radialSeg);
  const padMesh = makeMesh('can_base_pad', padGeo, matRubber);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBase, 0.006 * S],
    [L.rBase, 0.022 * S],
    [L.rBase * 0.94, 0.032 * S],
    [L.rBase * 0.84, 0.038 * S],
    [L.rBase * 0.80, L.baseH],
    [0, L.baseH]
  ], radialSeg);
  const plinthMesh = markNamedPart(makeMesh('can_base_plinth', plinthGeo, matBody));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.baseH - 0.004 * S],
    [L.rBase * 0.44, L.baseH - 0.004 * S],
    [L.rBase * 0.44, L.baseH + 0.010 * S],
    [L.rBase * 0.38, L.baseH + 0.014 * S],
    [0, L.baseH + 0.014 * S]
  ], lodSeg(18, 12));
  const collarMesh = makeMesh('can_base_collar', collarGeo, matMetal);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Rear base power entry gland & coiled power cord pigtail (grounded on plinth step)
  const glandGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  const glandMesh = makeMesh('can_base_power_gland', glandGeo, matBaffle);
  glandMesh.position.set(0, 0.022 * S, -L.rBase * 0.92);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const cordPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const ang = -Math.PI * 0.5 + t * Math.PI * 1.15;
    const rLoop = L.rBase * 0.24;
    cordPts.push([
      Math.cos(ang) * rLoop - rLoop * 0.15,
      0.014 * S + Math.sin(t * Math.PI) * 0.004 * S,
      -L.rBase * 0.96 - Math.sin(t * Math.PI) * 0.055 * S - t * 0.02 * S
    ]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, lodSeg(18, 10), 8, { capEnds: true });
  const cordMesh = makeMesh('can_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Heavy U-Shaped Yoke Bracket & Base Hex Bolts
  const yokeSpanW = L.yokeArmX * 2 + L.yokeArmW;
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeSpanW, L.yokeBaseH, L.yokeArmD, 0.007 * S, 2, L.smooth));
  const yokeBaseMesh = markNamedPart(makeMesh('can_yoke_base', yokeBaseGeo, matMetal));
  yokeBaseMesh.position.set(0, L.baseH + L.yokeBaseH * 0.5 - 0.004 * S, 0);
  animGroup.add(yokeBaseMesh);
  yokeBaseGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 6);
  for (const [bIdx, bx, bz] of [
    [1, -L.yokeArmX * 0.58, 0.011 * S],
    [2, L.yokeArmX * 0.58, 0.011 * S],
    [3, -L.yokeArmX * 0.58, -0.011 * S],
    [4, L.yokeArmX * 0.58, -0.011 * S]
  ]) {
    const bolt = makeMesh(`can_base_bolt_${bIdx}`, boltGeo, matBaffle);
    bolt.position.set(bx, L.baseH + L.yokeBaseH, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const yokeArmTotalH = L.yokeArmH + 0.028 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, yokeArmTotalH, L.yokeArmD, 0.007 * S, 2, L.smooth));
  const bossGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, L.yokeClearX + 0.028 * S, lodSeg(14, 10));
  bossGeo.rotateZ(Math.PI / 2);
  const washerGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.008 * S, lodSeg(14, 10));
  washerGeo.rotateZ(Math.PI / 2);
  const knobPts = makeCogPoints(8, 0.024 * S, 0.018 * S, 0.55);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobPts, 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`can_yoke_arm_${tag}`, yokeArmGeo, matMetal));
    arm.position.set(sx * L.yokeArmX, L.baseH + L.yokeBaseH * 0.5 + yokeArmTotalH * 0.5 - 0.008 * S, 0);
    animGroup.add(arm);

    const boss = makeMesh(`can_trunnion_boss_${tag}`, bossGeo, matBaffle);
    boss.position.set(sx * (L.rCan + L.yokeClearX * 0.5 - 0.004 * S), L.pivotY, 0);
    animGroup.add(boss);

    const washer = makeMesh(`can_yoke_washer_${tag}`, washerGeo, matMetal);
    washer.position.set(sx * (L.yokeArmX + L.yokeArmW * 0.5 + 0.003 * S), L.pivotY, 0);
    animGroup.add(washer);

    const knob = markNamedPart(makeMesh(`can_tension_knob_${tag}`, knobGeo, matBaffle));
    knob.position.set(sx * (L.yokeArmX + L.yokeArmW * 0.5 + 0.016 * S), L.pivotY, 0);
    animGroup.add(knob);
  }
  yokeArmGeo.dispose();
  bossGeo.dispose();
  washerGeo.dispose();
  knobGeo.dispose();

  // 3. Articulated Canister Head Pivot (Zeroed Rest Pose; preview tilt sunk into offset group)
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 15] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [-L.tiltRad, 0, 0] });

  // Main Sculpted Canister Housing with True Recessed Hollow Baffle Cavity
  const canProfile = [
    [0, -L.halfLen],
    [L.rCan * 0.72, -L.halfLen],
    [L.rCan * 0.88, -L.halfLen + 0.014 * S],
    [L.rCan * 0.95, -L.halfLen + 0.042 * S],
    [L.rCan, -L.halfLen + 0.075 * S],
    [L.rCan, L.halfLen - 0.024 * S],
    [L.rCan * 1.045, L.halfLen - 0.016 * S],
    [L.rCan * 1.045, L.halfLen - 0.004 * S],
    [L.rCan * 0.98, L.halfLen],
    [L.rAperture + 0.008 * S, L.halfLen],
    [L.rAperture, L.halfLen - 0.008 * S],
    [L.rAperture * 0.85, L.halfLen - L.recessD],
    [0, L.halfLen - L.recessD]
  ];
  const canGeo = makeLatheProfile(canProfile, radialSeg);
  canGeo.rotateX(Math.PI / 2);
  const canMesh = markNamedPart(makeMesh('can_housing_body', canGeo, matBody));
  lampHeadOffset.add(canMesh);
  canGeo.dispose();

  // Concentric Anti-Glare Stepped Baffle Rings inside the Recessed Cavity
  for (let i = 0; i < 3; i++) {
    const frac = 0.28 + i * 0.25;
    const rRing = L.rAperture * (0.97 - frac * 0.11);
    const baffleGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, radialSeg);
    const baffleMesh = makeMesh(`can_baffle_ring_${i + 1}`, baffleGeo, matBaffle);
    baffleMesh.position.set(0, 0, L.halfLen - L.recessD * frac);
    lampHeadOffset.add(baffleMesh);
    baffleGeo.dispose();
  }

  // Glowing COB Emitter Core & Domed Fresnel Glass Lens
  const rEmitter = L.rAperture * 0.62;
  const emitterGeo = makeLatheProfile([
    [0, 0],
    [rEmitter, 0],
    [rEmitter * 0.94, 0.008 * S],
    [rEmitter * 0.55, 0.015 * S],
    [0, 0.018 * S]
  ], lodSeg(18, 12));
  emitterGeo.rotateX(Math.PI / 2);
  const emitterMesh = markNamedPart(makeMesh('can_emitter_core', emitterGeo, matEmitter, false));
  emitterMesh.position.set(0, 0, L.halfLen - L.recessD + 0.004 * S);
  lampHeadOffset.add(emitterMesh);
  emitterGeo.dispose();

  const rLens = L.rAperture * 0.88;
  const lensGeo = makeLatheProfile([
    [0, 0],
    [rLens, 0],
    [rLens * 0.96, 0.008 * S],
    [rLens * 0.70, 0.020 * S],
    [rLens * 0.35, 0.028 * S],
    [0, 0.031 * S]
  ], radialSeg);
  lensGeo.rotateX(Math.PI / 2);
  const lensMesh = markNamedPart(makeMesh('can_lens_glass', lensGeo, matGlass, false));
  lensMesh.position.set(0, 0, L.halfLen - L.recessD * 0.38);
  lampHeadOffset.add(lensMesh);
  lensGeo.dispose();

  // Radial Heat-Sink Cooling Fins along Rear Barrel
  const rFin = L.rCan + 0.011 * S;
  const finGeo = makeLatheProfile([
    [L.rCan - 0.006 * S, -0.005 * S],
    [rFin, -0.0035 * S],
    [rFin, 0.0035 * S],
    [L.rCan - 0.006 * S, 0.005 * S]
  ], radialSeg);
  finGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`can_cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, 0, -L.halfLen + (0.082 + i * 0.024) * S);
    lampHeadOffset.add(fin);
  }
  finGeo.dispose();

  // Rear Driver / DMX Control Box, Spec Decal, Status LED, Power Toggle & Aiming Bail Handle
  const drvW = L.rCan * 1.06;
  const drvH = L.rCan * 0.84;
  const drvD = 0.050 * S;
  const drvGeo = bakeConvexEdgeHighlight(makeRoundedBox(drvW, drvH, drvD, 0.010 * S, 2, L.smooth));
  const drvMesh = markNamedPart(makeMesh('can_rear_driver_box', drvGeo, matBaffle));
  drvMesh.position.set(0, 0, -L.halfLen - drvD * 0.5 + 0.010 * S);
  lampHeadOffset.add(drvMesh);
  drvGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_can_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 20, w - 36, 18);
    ctx2d.fillStyle = '#161A20';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAN-LED 24W PRO', w * 0.5, 34, w - 44);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('100-240V ~ 50/60Hz', w * 0.5, 68, w - 40);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('IP44 · 3000K-6500K', w * 0.5, 96, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('can_rear_spec_plate', drvMesh, matSpecDecal, [drvW * 0.74, drvH * 0.52], {
    face: '-z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: lampHeadOffset
  });

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const ledMesh = makeMesh('can_status_led', ledGeo, matStatusLed, false);
  ledMesh.position.set(drvW * 0.32, -drvH * 0.30, -L.halfLen - drvD + 0.011 * S);
  lampHeadOffset.add(ledMesh);
  ledGeo.dispose();

  const toggleGeo = new THREE.CylinderGeometry(0.004 * S, 0.005 * S, 0.018 * S, 8);
  toggleGeo.rotateX(Math.PI / 2);
  const toggleMesh = makeMesh('can_power_toggle', toggleGeo, matMetal);
  toggleMesh.position.set(-drvW * 0.30, -drvH * 0.30, -L.halfLen - drvD + 0.005 * S);
  lampHeadOffset.add(toggleMesh);
  toggleGeo.dispose();

  const handlePts = [
    [-L.rCan * 0.42, L.rCan * 0.48, -L.halfLen + 0.022 * S],
    [-L.rCan * 0.38, L.rCan * 0.62, -L.halfLen - 0.030 * S],
    [0, L.rCan * 0.68, -L.halfLen - 0.042 * S],
    [L.rCan * 0.38, L.rCan * 0.62, -L.halfLen - 0.030 * S],
    [L.rCan * 0.42, L.rCan * 0.48, -L.halfLen + 0.022 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.008 * S, lodSeg(16, 10), 8, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('can_rear_handle', handleGeo, matMetal));
  lampHeadOffset.add(handleMesh);
  handleGeo.dispose();

  // 4. Structure Knob: Studio 4-Flap Barn Doors vs. Sleek Architectural Bezel Trim
  if (hasBarnDoors) {
    const collarRingGeo = new THREE.TorusGeometry(L.rCan * 1.05, 0.011 * S, 10, radialSeg);
    const collarRing = markNamedPart(makeMesh('can_gel_collar', collarRingGeo, matBaffle));
    collarRing.position.set(0, 0, L.halfLen - 0.005 * S);
    lampHeadOffset.add(collarRing);
    collarRingGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const clip = makeMesh(`can_gel_clip_${i + 1}`, clipGeo, matMetal);
      clip.position.set(Math.cos(ang) * L.rCan * 1.05, Math.sin(ang) * L.rCan * 1.05, L.halfLen + 0.002 * S);
      clip.rotation.z = ang;
      lampHeadOffset.add(clip);
    }
    clipGeo.dispose();

    const flapBaseW = L.rCan * 1.18;
    const flapTipW = L.rCan * 1.56;
    const flapH = L.rCan * 0.92;
    const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-flapBaseW * 0.5, 0],
        [flapBaseW * 0.5, 0],
        [flapTipW * 0.5, flapH],
        [-flapTipW * 0.5, flapH]
      ],
      0.008 * S,
      0.0025 * S,
      { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const hingeGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, flapBaseW * 0.65, 8);
    hingeGeo.rotateZ(Math.PI / 2);

    const doorSpecs = [
      { tag: 'top', ang: 0 },
      { tag: 'r', ang: -Math.PI / 2 },
      { tag: 'bot', ang: Math.PI },
      { tag: 'l', ang: Math.PI / 2 }
    ];
    for (const d of doorSpecs) {
      const doorAnchor = new THREE.Group();
      doorAnchor.name = `barn_door_anchor_${d.tag}`;
      doorAnchor.rotation.z = d.ang;
      doorAnchor.position.set(0, 0, L.halfLen + 0.004 * S);
      lampHeadOffset.add(doorAnchor);

      const hinge = makeMesh(`barn_door_hinge_${d.tag}`, hingeGeo, matMetal);
      hinge.position.set(0, L.rCan * 1.04, 0);
      doorAnchor.add(hinge);

      const flap = markNamedPart(makeMesh(`barn_door_${d.tag}`, flapGeo, matBaffle));
      flap.position.set(0, L.rCan * 1.04, 0.002 * S);
      flap.rotation.x = 0.96;
      doorAnchor.add(flap);
    }
    flapGeo.dispose();
    hingeGeo.dispose();
  } else {
    const bezelGeo = new THREE.TorusGeometry(L.rCan * 0.98, 0.009 * S, 10, radialSeg);
    const bezelMesh = markNamedPart(makeMesh('can_trim_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, 0, L.halfLen + 0.002 * S);
    lampHeadOffset.add(bezelMesh);
    bezelGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
    screwGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const screw = makeMesh(`can_bezel_screw_${i + 1}`, screwGeo, matBaffle);
      screw.position.set(Math.cos(ang) * L.rCan * 0.98, Math.sin(ang) * L.rCan * 0.98, L.halfLen + 0.008 * S);
      lampHeadOffset.add(screw);
    }
    screwGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('vfx_emitter', lampHeadOffset, [0, 0, L.halfLen + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('slot_1', lampHeadOffset, [0, 0, L.halfLen + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_can_light_body',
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