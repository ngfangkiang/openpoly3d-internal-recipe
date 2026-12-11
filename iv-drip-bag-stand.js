// Asset: iv_drip_bag_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'iv_drip_bag_stand',
  name: 'IV Drip Bag Stand',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mobile_medical_stand', 'telescoping_pole', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'iv_stand', 'infusion_pump', 'drip_bag', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Rear utility caddy tray for saline vials, swabs, or small medical pickups',
    slot_1: 'Primary left IV hook valley for hanging infusion bags or status props',
    slot_2: 'Secondary right IV hook valley for hanging infusion bags or status props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'pediatric_mint', 'icu_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.15,
      step: 0.10
    },
    bagCount: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['single', 'dual', 'quad']
    },
    hasInfusionPump: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Dual-Bag Pump Stand',
      values: { colorway: 'clinical_white', accentColor: '', poleHeight: 1.85, bagCount: 'dual', hasInfusionPump: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Ward Gravity Stand',
      values: { colorway: 'pediatric_mint', accentColor: '', poleHeight: 1.55, bagCount: 'single', hasInfusionPump: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Extended ICU Quad-Drip Rig',
      values: { colorway: 'icu_cobalt', accentColor: '', poleHeight: 2.15, bagCount: 'quad', hasInfusionPump: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Shift Active Infusion',
      values: { colorway: 'icu_cobalt', accentColor: '#00E5FF', poleHeight: 1.95, bagCount: 'dual', hasInfusionPump: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pediatric Quad Gravity Pole',
      values: { colorway: 'pediatric_mint', accentColor: '#FF9E2C', poleHeight: 1.75, bagCount: 'quad', hasInfusionPump: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'vital_signs_monitor_cart',
    'medical_crash_trolley',
    'clinic_examination_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'icu_cobalt'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.55, 2.15, 1.85);
  const bagCount = pick(options.bagCount, ['single', 'dual', 'quad'], 'dual');
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, bagCount, hasInfusionPump, openAmount, nightMode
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
    clinical_white: { body: '#EEF3F7', trim: '#B8C4D0', accent: '#2F6FD6', rubber: '#3A414A', fluidA: '#7FD8F5', fluidB: '#FFE08A', led: '#00E5FF' },
    pediatric_mint: { body: '#E4F4EE', trim: '#A9C7BE', accent: '#3B8C5A', rubber: '#3E4B49', fluidA: '#82E4D2', fluidB: '#FFB870', led: '#3FB950' },
    icu_cobalt:     { body: '#D9E4F2', trim: '#8FA4BE', accent: '#1F4E99', rubber: '#2B313B', fluidA: '#64C8FF', fluidB: '#FF9E2C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const rWheel = 0.032 * S;
  const wheelW = 0.028 * S;
  const casterForkTopY = rWheel * 2.0 + 0.022 * S;
  const baseRadius = 0.285 * S;
  const hubY = casterForkTopY + 0.044 * S;
  const rHub = 0.068 * S;
  const rOuterPole = 0.019 * S;
  const rInnerPole = 0.013 * S;
  const lowerPoleTopY = Math.min(1.24 * S, poleHeight * 0.64);
  const upperPoleLen = Math.max(0.42 * S, poleHeight - lowerPoleTopY);
  const poleStroke = 0.24 * S;
  const pumpY = lowerPoleTopY - 0.16 * S;
  const pumpW = 0.235 * S;
  const pumpH = 0.165 * S;
  const pumpD = 0.132 * S;
  const caddyY = lowerPoleTopY - 0.42 * S;
  const hookSpan = 0.155 * S;
  const bagW = 0.088 * S;
  const bagH = 0.165 * S;
  const bagD = 0.042 * S;
  const bagNum = bagCount === 'quad' ? 4 : (bagCount === 'dual' ? 2 : 1);

  const L = strictLayout({
    S, rWheel, wheelW, casterForkTopY, baseRadius, hubY, rHub,
    rOuterPole, rInnerPole, lowerPoleTopY, upperPoleLen, poleStroke,
    pumpY, pumpW, pumpH, pumpD, caddyY, hookSpan, bagW, bagH, bagD, bagNum
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matBody = makeMat('mat_iv_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset || 'none'
  });
  const matSteel = makeMat('mat_iv_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_iv_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.36, metalness: 0.06
  });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBagGlass = makeMat('mat_iv_bag_glass', 'glass_clear', {
    color: '#EAF8FF', roughness: 0.10, metalness: 0.06,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
  });
  const matFluidA = makeMat('mat_iv_fluid_a', 'cloth_accent', {
    color: pal.fluidA, roughness: 0.14, metalness: 0.04,
    emissive: pal.fluidA, emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: pal.fluidA, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.fluidA, nightEmissiveIntensity: 0.28
  });
  const matFluidB = makeMat('mat_iv_fluid_b', 'cloth_accent', {
    color: pal.fluidB, roughness: 0.14, metalness: 0.04,
    emissive: pal.fluidB, emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: pal.fluidB, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.fluidB, nightEmissiveIntensity: 0.28
  });
  const matLed = makeMat('mat_iv_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnGreen = makeMat('mat_iv_btn_green', 'secondary_trim', { color: '#3FB950', roughness: 0.48, metalness: 0.04 });
  const matBtnRed = makeMat('mat_iv_btn_red', 'secondary_trim', { color: '#D94B57', roughness: 0.48, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_iv_body) matByName.mat_iv_body.color.set(p.body);
    if (matByName.mat_iv_steel) matByName.mat_iv_steel.color.set(p.trim);
    if (matByName.mat_iv_accent) matByName.mat_iv_accent.color.set(p.accent);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid_a) {
      matByName.mat_iv_fluid_a.color.set(p.fluidA);
      setDayEmissive(matByName.mat_iv_fluid_a, p.fluidA, 0.0);
      setNightEmissive(matByName.mat_iv_fluid_a, p.fluidA, 0.28);
    }
    if (matByName.mat_iv_fluid_b) {
      matByName.mat_iv_fluid_b.color.set(p.fluidB);
      setDayEmissive(matByName.mat_iv_fluid_b, p.fluidB, 0.0);
      setNightEmissive(matByName.mat_iv_fluid_b, p.fluidB, 0.28);
    }
    if (matByName.mat_iv_led) {
      matByName.mat_iv_led.color.set(lHex);
      setDayEmissive(matByName.mat_iv_led, lHex, 0.30);
      setNightEmissive(matByName.mat_iv_led, lHex, 1.45);
    }
  });

  // 1. Five-Star Wheeled Base Assembly
  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.042 * S],
    [L.rHub * 0.92, L.hubY - 0.040 * S],
    [L.rHub, L.hubY - 0.012 * S],
    [L.rHub * 0.88, L.hubY + 0.022 * S],
    [L.rOuterPole * 1.65, L.hubY + 0.048 * S],
    [0, L.hubY + 0.052 * S]
  ], 16);
  const baseHub = markNamedPart(makeMesh('iv_base_hub', hubGeo, matBody));
  animGroup.add(baseHub);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubY + 0.036 * S],
    [L.rOuterPole * 1.72, L.hubY + 0.038 * S],
    [L.rOuterPole * 1.55, L.hubY + 0.088 * S],
    [0, L.hubY + 0.090 * S]
  ], 14);
  const hubCollar = makeMesh('iv_hub_collar', hubCollarGeo, matSteel);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.86, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.28],
    [L.rWheel, L.wheelW * 0.28],
    [L.rWheel * 0.86, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 14);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.018 * S, 0.042 * S, L.rWheel * 1.65, 0.008 * S, 2, smoothVal));
  const stemGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.013 * S, 0.038 * S], [0, 0.038 * S]], 10);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.048 * S, 0.014 * S, 2, smoothVal));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const tipX = dx * L.baseRadius;
    const tipZ = dz * L.baseRadius;

    makeStrutBetween(
      `iv_base_leg_${i + 1}`,
      [dx * L.rHub * 0.55, L.hubY - 0.006 * S, dz * L.rHub * 0.55],
      [tipX, L.casterForkTopY + 0.014 * S, tipZ],
      [0.022 * S, 0.018 * S],
      matBody,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );

    const bumper = makeMesh(`iv_leg_bumper_${i + 1}`, bumperGeo, matAccent);
    bumper.position.set(tipX, L.casterForkTopY + 0.014 * S, tipZ);
    bumper.rotation.y = ang;
    animGroup.add(bumper);

    const stem = makeMesh(`iv_caster_stem_${i + 1}`, stemGeo, matSteel);
    stem.position.set(tipX, L.casterForkTopY - 0.018 * S, tipZ);
    animGroup.add(stem);

    const fork = makeMesh(`iv_caster_fork_${i + 1}`, forkGeo, matSteel);
    fork.position.set(tipX, L.rWheel + 0.022 * S, tipZ);
    fork.rotation.y = ang;
    animGroup.add(fork);

    const wheel = markNamedPart(makeMesh(`iv_caster_wheel_${i + 1}`, wheelGeo, matRubber));
    wheel.position.set(tipX, L.rWheel, tipZ);
    wheel.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(wheel);
  }
  wheelGeo.dispose(); forkGeo.dispose(); stemGeo.dispose(); bumperGeo.dispose();

  // 2. Lower Outer Mast, Twist Collar, Push Handle & Rear Utility Caddy
  const outerPoleGeo = makeLatheProfile([
    [0, L.hubY + 0.03 * S],
    [L.rOuterPole, L.hubY + 0.03 * S],
    [L.rOuterPole, L.lowerPoleTopY],
    [0, L.lowerPoleTopY]
  ], 14);
  const outerPole = markNamedPart(makeMesh('iv_lower_pole', outerPoleGeo, matSteel));
  animGroup.add(outerPole);
  outerPoleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.lowerPoleTopY - 0.048 * S],
    [L.rOuterPole * 1.48, L.lowerPoleTopY - 0.044 * S],
    [L.rOuterPole * 1.62, L.lowerPoleTopY - 0.016 * S],
    [L.rOuterPole * 1.52, L.lowerPoleTopY + 0.026 * S],
    [L.rInnerPole * 1.35, L.lowerPoleTopY + 0.042 * S],
    [0, L.lowerPoleTopY + 0.044 * S]
  ], 14);
  const twistCollar = markNamedPart(makeMesh('iv_height_collar', collarGeo, matAccent));
  animGroup.add(twistCollar);
  collarGeo.dispose();

  const lockKnob = makeMesh('iv_collar_thumbscrew', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, smoothVal)), matRubber);
  lockKnob.position.set(L.rOuterPole * 1.95, L.lowerPoleTopY - 0.008 * S, 0);
  animGroup.add(lockKnob);

  // Side Ergonomic Push Handle (Left +X)
  const handleY0 = L.caddyY + 0.14 * S;
  const handleY1 = L.caddyY + 0.34 * S;
  const handlePts = [
    [L.rOuterPole * 0.7, handleY0, 0],
    [0.088 * S, handleY0 + 0.015 * S, 0],
    [0.095 * S, (handleY0 + handleY1) * 0.5, 0],
    [0.088 * S, handleY1 - 0.015 * S, 0],
    [L.rOuterPole * 0.7, handleY1, 0]
  ];
  const pushHandle = markNamedPart(makeMesh('iv_push_handle', makeTaperedTube(handlePts, 0.014 * S, 16, 10), matRubber));
  animGroup.add(pushHandle);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.030 * S, 0.046 * S, 0.009 * S, 2, smoothVal));
  for (const [idx, cy] of [[1, handleY0], [2, handleY1]]) {
    const hClamp = makeMesh(`iv_handle_clamp_${idx}`, clampGeo, matBody);
    hClamp.position.set(0.012 * S, cy, 0);
    animGroup.add(hClamp);
  }
  clampGeo.dispose();

  // Rear Utility Caddy Tray (Back -Z Detail + tabletop_center socket)
  const caddyW = 0.185 * S;
  const caddyH = 0.068 * S;
  const caddyD = 0.115 * S;
  const caddyZ = -L.rOuterPole - caddyD * 0.5 - 0.014 * S;
  const caddyBracket = makeMesh('iv_caddy_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.064 * S, 0.010 * S, 2, smoothVal)), matAccent);
  caddyBracket.position.set(0, L.caddyY, -L.rOuterPole - 0.006 * S);
  const caddyTray = markNamedPart(makeMesh('iv_rear_caddy_tray', makeRecessedPanel(caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.74, 0.008 * S, { upAxis: '+y' }), matBody));
  caddyTray.position.set(0, L.caddyY, caddyZ);
  animGroup.add(caddyBracket, caddyTray);

  // Small Saline Vial in Caddy (Back 3/4 Storytelling Prop)
  const vialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.042 * S], [0.011 * S, 0.054 * S], [0.014 * S, 0.062 * S], [0, 0.062 * S]], 10);
  const caddyVial = makeMesh('iv_caddy_saline_vial', vialGeo, matFluidA);
  caddyVial.position.set(-0.045 * S, L.caddyY - caddyH * 0.22, caddyZ);
  animGroup.add(caddyVial);
  vialGeo.dispose();

  // 3. Smart Volumetric Infusion Pump Module (Structure Knob)
  let pumpDoorPivot = null;
  if (hasInfusionPump) {
    const pumpZ = L.rOuterPole + L.pumpD * 0.5 + 0.016 * S;
    const pumpGroup = makeGroup('iv_infusion_pump_group');
    pumpGroup.position.set(0, L.pumpY, pumpZ);
    animGroup.add(pumpGroup);

    const pumpHousing = markNamedPart(makeMesh('iv_pump_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.018 * S, 2, smoothVal)), matBody));
    pumpGroup.add(pumpHousing);

    // Rear Pole Clamp + Knurled Screw + Louvered Back Vent (-Z)
    const rearClamp = makeMesh('iv_pump_pole_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.066 * S, 0.010 * S, 2, smoothVal)), matSteel);
    rearClamp.position.set(0, 0, -L.pumpD * 0.5 - 0.018 * S);
    const rearKnob = makeMesh('iv_pump_clamp_knob', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.024 * S], [0, 0.026 * S]], 10), matRubber);
    rearKnob.rotation.x = -Math.PI * 0.5;
    rearKnob.position.set(0, 0, -L.pumpD * 0.5 - 0.046 * S);
    const rearVent = makeMesh('iv_pump_rear_vent', makeRecessedPanel(0.088 * S, 0.068 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matRubber);
    rearVent.position.set(-0.056 * S, 0.012 * S, -L.pumpD * 0.5 - 0.004 * S);
    pumpGroup.add(rearClamp, rearKnob, rearVent);

    // Top Status LED Light Bar (Localized Emissive Accent)
    const ledBar = markNamedPart(makeMesh('iv_pump_status_led', bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW * 0.56, 0.016 * S, 0.026 * S, 0.006 * S, 2, 2.5)), matLed, false));
    ledBar.position.set(0, L.pumpH * 0.5 + 0.005 * S, L.pumpD * 0.18);
    pumpGroup.add(ledBar);

    // Front Left Telemetry Display + 512px Canvas Decal
    const screenW = 0.118 * S;
    const screenH = 0.076 * S;
    const screenX = -0.044 * S;
    const screenY = 0.024 * S;
    const screenBezel = markNamedPart(makeMesh('iv_pump_screen_bezel', makeRecessedPanel(screenW + 0.016 * S, screenH + 0.014 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matRubber));
    screenBezel.position.set(screenX, screenY, L.pumpD * 0.5 - 0.002 * S);
    pumpGroup.add(screenBezel);

    const matScreenDecal = makeCanvasDecal('mat_iv_pump_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1B2A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E3A5F';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 78px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('125.0', 26, 118, w * 0.58);
      ctx2d.fillStyle = '#8FB8DE';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('mL/h', w * 0.65, 114, w * 0.30);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(26, 152, w - 52, 28);
      ctx2d.fillStyle = '#0D1B2A';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('INFUSING  •  VTBI 500 mL', 38, 174, w - 76);
      ctx2d.fillStyle = '#E6F4FF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('CH-1 NORMAL SALINE 0.9%', 26, 224, w - 52);
    }, {
      width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
      emissive: '#44CCFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
      dayEmissive: '#44CCFF', dayEmissiveIntensity: 0.22,
      nightEmissive: '#44CCFF', nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('iv_pump_screen_ui', screenBezel, matScreenDecal, [screenW * 0.94, screenH * 0.92], {
      face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: pumpGroup
    });

    // Front Tactile Keypad Buttons
    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const btnConfigs = [
      ['start', -0.088 * S, matBtnGreen],
      ['stop', -0.058 * S, matBtnRed],
      ['up', -0.028 * S, matAccent],
      ['bolus', 0.002 * S, matSteel]
    ];
    for (const [bName, bx, bMat] of btnConfigs) {
      const btn = makeMesh(`iv_pump_btn_${bName}`, btnGeo, bMat);
      btn.position.set(bx, -0.044 * S, L.pumpD * 0.5 + 0.004 * S);
      pumpGroup.add(btn);
    }
    btnGeo.dispose();

    // Front Right Recessed Peristaltic Tubing Bay + Hinged Door (Zeroed Rest Pose)
    const bayW = 0.056 * S;
    const bayH = 0.128 * S;
    const bayX = 0.068 * S;
    const bayRecess = markNamedPart(makeMesh('iv_pump_tubing_bay', makeRecessedPanel(bayW, bayH, 0.026 * S, 0.008 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' }), matRubber));
    bayRecess.position.set(bayX, 0, L.pumpD * 0.5 - 0.004 * S);
    pumpGroup.add(bayRecess);

    const rollerGeo = makeLatheProfile([[0, -0.014 * S], [0.009 * S, -0.014 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const [rIdx, ry] of [[1, 0.032 * S], [2, 0], [3, -0.032 * S]]) {
      const roller = makeMesh(`iv_pump_roller_${rIdx}`, rollerGeo, matSteel);
      roller.rotation.z = Math.PI * 0.5;
      roller.position.set(bayX, ry, L.pumpD * 0.5 - 0.006 * S);
      pumpGroup.add(roller);
    }
    rollerGeo.dispose();

    const doorW = bayW + 0.008 * S;
    const doorH = bayH + 0.006 * S;
    pumpDoorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', pumpGroup, [bayX - doorW * 0.5, 0, L.pumpD * 0.5 + 0.008 * S], {
      role: 'pump_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(pumpDoorPivot, 'pump_door_offset', { rot: [0, -openAmount * 1.38, 0] });
    const doorFrame = markNamedPart(makeMesh('iv_pump_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.014 * S, 0.005 * S, 2, smoothVal)), matAccent));
    doorFrame.position.set(doorW * 0.5, 0, 0.004 * S);
    const doorLatch = makeMesh('iv_pump_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matSteel);
    doorLatch.position.set(doorW - 0.008 * S, 0, 0.014 * S);
    doorOffset.add(doorFrame, doorLatch);
  }

  // 4. Telescoping Upper Pole (Prismatic Slide Pivot) + Ram's-Horn Hooks + IV Drip Bags
  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', animGroup, [0, L.lowerPoleTopY, 0], {
    role: 'telescoping_pole',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.poleStroke] },
    defaultOpenRatio: openAmount
  }));
  const poleOffset = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', { pos: [0, openAmount * L.poleStroke, 0] });

  const innerPoleGeo = makeLatheProfile([
    [0, -0.26 * S],
    [L.rInnerPole, -0.26 * S],
    [L.rInnerPole, L.upperPoleLen],
    [0, L.upperPoleLen]
  ], 14);
  const innerPole = markNamedPart(makeMesh('iv_upper_pole', innerPoleGeo, matSteel));
  poleOffset.add(innerPole);
  innerPoleGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.upperPoleLen - 0.036 * S],
    [0.028 * S, L.upperPoleLen - 0.034 * S],
    [0.034 * S, L.upperPoleLen - 0.008 * S],
    [0.026 * S, L.upperPoleLen + 0.026 * S],
    [0, L.upperPoleLen + 0.036 * S]
  ], 14);
  const crownCap = markNamedPart(makeMesh('iv_crown_finial', crownGeo, matAccent));
  poleOffset.add(crownCap);
  crownGeo.dispose();

  const hookAngles = L.bagNum === 4
    ? [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]
    : [Math.PI * 0.5, -Math.PI * 0.5];

  const tipCapGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const matBagLabel = makeCanvasDecal('mat_iv_bag_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0.9% NaCl', w * 0.5, 24, w - 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('500 mL', w * 0.5, 72, w - 16);
    ctx2d.strokeStyle = '#64748B';
    ctx2d.lineWidth = 3;
    for (let t = 0; t < 4; t++) {
      const ty = 94 + t * 28;
      ctx2d.beginPath();
      ctx2d.moveTo(22, ty);
      ctx2d.lineTo(t % 2 === 0 ? 74 : 52, ty);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#64748B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('STERILE IV', w - 16, h - 18, w - 32);
  }, { width: 160, height: 224, roughness: 0.52, metalness: 0.02, transparent: false });

  const hookHangPositions = [];
  for (let hIdx = 0; hIdx < hookAngles.length; hIdx++) {
    const hAng = hookAngles[hIdx];
    const hx = Math.sin(hAng);
    const hz = Math.cos(hAng);
    const yBase = L.upperPoleLen - 0.012 * S;
    const hookPts = [
      [hx * 0.016 * S, yBase, hz * 0.016 * S],
      [hx * (L.hookSpan * 0.48), yBase + 0.022 * S, hz * (L.hookSpan * 0.48)],
      [hx * (L.hookSpan * 0.88), yBase - 0.018 * S, hz * (L.hookSpan * 0.88)],
      [hx * (L.hookSpan * 0.96), yBase - 0.044 * S, hz * (L.hookSpan * 0.96)],
      [hx * (L.hookSpan * 1.14), yBase - 0.026 * S, hz * (L.hookSpan * 1.14)]
    ];
    const hookMesh = markNamedPart(makeMesh(`iv_hook_${hIdx + 1}`, makeTaperedTube(hookPts, 0.0065 * S, 16, 8), matSteel));
    poleOffset.add(hookMesh);

    const tipPt = hookPts[hookPts.length - 1];
    const tipCap = makeMesh(`iv_hook_tip_${hIdx + 1}`, tipCapGeo, matAccent);
    tipCap.position.set(tipPt[0], tipPt[1], tipPt[2]);
    poleOffset.add(tipCap);

    const hangPt = hookPts[3];
    hookHangPositions.push([hangPt[0], hangPt[1], hangPt[2]]);

    // Mount IV Drip Bag on active hooks (1 for single, 2 for dual, 4 for quad)
    if (hIdx < L.bagNum) {
      const bagGroup = makeGroup(`iv_drip_bag_${hIdx + 1}_group`);
      bagGroup.position.set(hangPt[0], hangPt[1], hangPt[2]);
      bagGroup.rotation.y = L.bagNum === 4 ? hAng : 0;
      poleOffset.add(bagGroup);

      const headerTab = makeMesh(`iv_bag_tab_${hIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.6)), matBody);
      headerTab.position.set(0, -0.012 * S, 0);
      bagGroup.add(headerTab);

      const bagCenterY = -0.024 * S - L.bagH * 0.5;
      const pouchOuter = markNamedPart(makeMesh(`iv_bag_pouch_${hIdx + 1}`, makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.018 * S, 2, 2.2), matBagGlass, false));
      pouchOuter.position.set(0, bagCenterY, 0);
      bagGroup.add(pouchOuter);

      const fluidMat = hIdx % 2 === 0 ? matFluidA : matFluidB;
      const fluidH = L.bagH * (hIdx % 2 === 0 ? 0.72 : 0.58);
      const fluidCore = makeMesh(`iv_bag_fluid_${hIdx + 1}`, makeRoundedBox(L.bagW - 0.016 * S, fluidH, L.bagD - 0.016 * S, 0.012 * S, 2, 2.2), fluidMat);
      fluidCore.position.set(0, bagCenterY - (L.bagH - fluidH) * 0.5 + 0.008 * S, 0);
      bagGroup.add(fluidCore);

      mountSurfaceDecal(`iv_bag_label_${hIdx + 1}`, pouchOuter, matBagLabel, [L.bagW * 0.64, L.bagH * 0.54], {
        face: '+z', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: bagGroup
      });

      const chamberY = bagCenterY - L.bagH * 0.5 - 0.034 * S;
      const chamberGeo = makeLatheProfile([
        [0, -0.030 * S],
        [0.010 * S, -0.028 * S],
        [0.013 * S, 0.018 * S],
        [0.008 * S, 0.034 * S],
        [0, 0.036 * S]
      ], 10);
      const dripChamber = makeMesh(`iv_drip_chamber_${hIdx + 1}`, chamberGeo, matBagGlass, false);
      dripChamber.position.set(0, chamberY, 0);
      bagGroup.add(dripChamber);
      chamberGeo.dispose();

      const clampY = chamberY - 0.068 * S;
      const rollerClamp = makeMesh(`iv_flow_clamp_${hIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matAccent);
      rollerClamp.position.set(0, clampY, 0);
      bagGroup.add(rollerClamp);

      // Draped IV Tubing connecting down to pole/pump smoothly
      const tubeTargetY = hasInfusionPump ? (L.pumpY - L.lowerPoleTopY - openAmount * L.poleStroke + 0.04 * S) : (0.14 * S);
      const clampedEndY = Math.min(clampY - 0.06 * S, tubeTargetY);
      const localEndX = hasInfusionPump ? (0.068 * S - hangPt[0]) * (L.bagNum === 4 ? 0.35 : 0.85) : (-hangPt[0] * 0.65);
      const localEndZ = hasInfusionPump ? (L.rOuterPole + L.pumpD * 0.5 + 0.014 * S - hangPt[2]) * (L.bagNum === 4 ? 0.35 : 0.85) : 0.02 * S;
      const tubePts = [
        [0, chamberY - 0.024 * S, 0],
        [0, clampY, 0],
        [localEndX * 0.35, (clampY + clampedEndY) * 0.52, localEndZ * 0.45 + 0.025 * S],
        [localEndX * 0.85, clampedEndY + 0.03 * S, localEndZ * 0.85],
        [localEndX, clampedEndY, localEndZ]
      ];
      const tubeMesh = makeMesh(`iv_tubing_${hIdx + 1}`, makeTaperedTube(tubePts, 0.0042 * S, 14, 6), matBody);
      bagGroup.add(tubeMesh);
    }
  }
  tipCapGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.caddyY + caddyH * 0.15, caddyZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hookHangPositions[0]) {
    addSocket('slot_1', poleOffset, hookHangPositions[0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }
  if (hookHangPositions[1]) {
    addSocket('slot_2', poleOffset, hookHangPositions[1], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_iv_stand_bounds',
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