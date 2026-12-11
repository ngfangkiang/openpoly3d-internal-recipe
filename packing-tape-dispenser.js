// Asset: packing_tape_dispenser | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Heavy-duty pistol-grip packing tape dispenser with spinning tape roll, silicone roller, serrated steel cutter, optional safety guard & weighted desk dock.

export const meta = {
  id: 'packing_tape_dispenser',
  name: 'Heavy-Duty Packing Tape Dispenser',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'warehouse', 'packing', 'tape', 'dispenser', 'tool', 'shipping', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top showcase callout anchor above the tape roll arch',
    grip: 'Ergonomic pistol-grip handle center for character tool mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_red',
      options: ['industrial_red', 'safety_yellow', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.02
    },
    hasStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBladeGuard: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Red Gun',
      values: { colorway: 'industrial_red', accentColor: '', tapeWidth: 0.18, hasStand: true, hasBladeGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Handheld Gun',
      values: { colorway: 'studio_slate', accentColor: '', tapeWidth: 0.14, hasStand: false, hasBladeGuard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Heavy-Duty Pro',
      values: { colorway: 'safety_yellow', accentColor: '', tapeWidth: 0.24, hasStand: true, hasBladeGuard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Fulfillment Dock',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', tapeWidth: 0.20, hasStand: true, hasBladeGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Blade Desk Gun',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', tapeWidth: 0.18, hasStand: true, hasBladeGuard: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'corrugated_shipping_box',
    'thermal_shipping_label_printer',
    'utility_box_cutter',
    'barcode_handheld_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeLoftSurface, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_red', 'safety_yellow', 'studio_slate'], 'industrial_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapeWidth = clamp(options.tapeWidth, 0.14, 0.24, 0.18);
  const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
  const hasBladeGuard = options.hasBladeGuard !== undefined ? Boolean(options.hasBladeGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapeWidth, hasStand, hasBladeGuard, nightMode, scale: S
  });

  const PALETTES = {
    industrial_red: { body: '#C93B4B', trim: '#2B313B', steel: '#BCC7D4', tape: '#E6C285', core: '#B88D5E', roller: '#232830', guard: '#F29F38', glow: '#FF9E2C' },
    safety_yellow:  { body: '#E6A825', trim: '#252A33', steel: '#C2CCD8', tape: '#EAD6A8', core: '#B68A58', roller: '#20242C', guard: '#C93B4B', glow: '#00E5FF' },
    studio_slate:   { body: '#3B4657', trim: '#1F242D', steel: '#C8D3DF', tape: '#D9E5EC', core: '#C49A6C', roller: '#2F6FD6', guard: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const standH = hasStand ? 0.115 * S : 0;
  const gripBotY = hasStand ? standH - 0.018 * S : 0;
  const tapeW = tapeWidth * S;
  const cheekThick = 0.024 * S;
  const innerW = tapeW + 0.026 * S;
  const cheekX = innerW * 0.5 + cheekThick * 0.5;
  const totalW = innerW + cheekThick * 2;
  const hubY = gripBotY + 0.535 * S;
  const hubZ = -0.065 * S;
  const rCoreIn = 0.092 * S;
  const rCoreOut = 0.112 * S;
  const rTapeOut = 0.212 * S;
  const rAxle = 0.026 * S;
  const rKnob = 0.052 * S;
  const rollerY = gripBotY + 0.305 * S;
  const rollerZ = 0.345 * S;
  const rRoller = 0.054 * S;
  const guideY = gripBotY + 0.405 * S;
  const guideZ = 0.195 * S;
  const rGuide = 0.014 * S;
  const bladeY = gripBotY + 0.435 * S;
  const bladeZ = 0.378 * S;
  const standW = Math.max(0.42 * S, totalW + 0.16 * S);
  const standD = 0.68 * S;

  const L = strictLayout({
    S, standH, gripBotY, tapeW, cheekThick, innerW, cheekX, totalW,
    hubY, hubZ, rCoreIn, rCoreOut, rTapeOut, rAxle, rKnob,
    rollerY, rollerZ, rRoller, guideY, guideZ, rGuide,
    bladeY, bladeZ, standW, standD
  });

  const matBody = makeMat('mat_dispenser_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_dispenser_grip', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_dispenser_roller', 'secondary_trim', {
    color: pal.roller, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_dispenser_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_packing_tape', 'primary_surface', {
    color: pal.tape, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10
  });
  const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
    color: pal.core, roughness: 0.88, metalness: 0.02, microKind: 'cork'
  });
  const matGuard = makeMat('mat_blade_guard', 'cloth_accent', {
    color: pal.guard, roughness: 0.36, metalness: 0.08
  });
  const matWiper = makeMat('mat_wiper_flap', 'glass_clear', {
    color: '#D8ECF8', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.62, depthWrite: false
  });
  const matGlow = makeMat('mat_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dispenser_body) matByName.mat_dispenser_body.color.set(p.body);
    if (matByName.mat_dispenser_grip) matByName.mat_dispenser_grip.color.set(p.trim);
    if (matByName.mat_dispenser_roller) matByName.mat_dispenser_roller.color.set(p.roller);
    if (matByName.mat_dispenser_steel) matByName.mat_dispenser_steel.color.set(p.steel);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
    if (matByName.mat_blade_guard) matByName.mat_blade_guard.color.set(p.guard);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(g);
      setDayEmissive(matByName.mat_status_led, g, 0.22);
      setNightEmissive(matByName.mat_status_led, g, 1.45);
    }
  });

  // ---- Primary Side Cheeks & Structural Spine Frame ----
  const cheekPts = [
    [-0.225 * S, L.gripBotY + 0.345 * S],
    [-0.255 * S, L.gripBotY + 0.505 * S],
    [-0.145 * S, L.gripBotY + 0.625 * S],
    [0.085 * S, L.gripBotY + 0.615 * S],
    [0.245 * S, L.gripBotY + 0.545 * S],
    [0.375 * S, L.gripBotY + 0.445 * S],
    [0.382 * S, L.gripBotY + 0.295 * S],
    [0.305 * S, L.gripBotY + 0.250 * S],
    [0.145 * S, L.gripBotY + 0.268 * S],
    [0.025 * S, L.gripBotY + 0.310 * S],
    [-0.135 * S, L.gripBotY + 0.295 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const cheekL = markNamedPart(makeMesh('dispenser_cheek_l', cheekGeo, matBody));
  cheekL.position.set(L.cheekX, 0, 0);
  const cheekR = markNamedPart(makeMesh('dispenser_cheek_r', cheekGeo, matBody));
  cheekR.position.set(-L.cheekX, 0, 0);
  animGroup.add(cheekL, cheekR);
  cheekGeo.dispose();

  const spineBridge = markNamedPart(makeMesh(
    'frame_spine_bridge',
    makeRoundedBox(L.innerW + 0.016 * S, 0.044 * S, 0.24 * S, 0.014 * S, 2, roleProfile.smoothness),
    matBody
  ));
  spineBridge.position.set(0, L.gripBotY + 0.585 * S, 0.085 * S);
  spineBridge.rotation.x = 0.22;
  animGroup.add(spineBridge);

  const rearSpine = makeMesh(
    'frame_rear_spine',
    makeRoundedBox(L.innerW + 0.014 * S, 0.145 * S, 0.048 * S, 0.014 * S, 2, roleProfile.smoothness),
    matBody
  );
  rearSpine.position.set(0, L.gripBotY + 0.425 * S, -0.222 * S);
  rearSpine.rotation.x = -0.18;
  animGroup.add(rearSpine);

  const chinBridge = makeMesh(
    'frame_chin_bridge',
    makeRoundedBox(L.innerW + 0.014 * S, 0.038 * S, 0.16 * S, 0.012 * S, 2, roleProfile.smoothness),
    matTrim
  );
  chinBridge.position.set(0, L.gripBotY + 0.285 * S, 0.125 * S);
  animGroup.add(chinBridge);

  const ledHousing = makeMesh(
    'status_led_bezel',
    makeRoundedBox(L.innerW * 0.52, 0.018 * S, 0.11 * S, 0.005 * S, 2, 2.5),
    matTrim
  );
  ledHousing.position.set(0, L.gripBotY + 0.610 * S, 0.080 * S);
  ledHousing.rotation.x = 0.22;
  const ledBar = markNamedPart(makeMesh(
    'status_led_strip',
    makeRoundedBox(L.innerW * 0.42, 0.012 * S, 0.088 * S, 0.004 * S, 1, 2.4),
    matGlow, false
  ));
  ledBar.position.set(0, L.gripBotY + 0.618 * S, 0.082 * S);
  ledBar.rotation.x = 0.22;
  animGroup.add(ledHousing, ledBar);

  // ---- Side Branding Decals (Front & Back 3/4 Polish) ----
  const matSideBadge = makeCanvasDecal('mat_dispenser_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PACK-PRO 50', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEAVY DUTY DISPENSER', w * 0.5, h * 0.74, w - 48);
  }, { width: 384, height: 144, roughness: 0.34, metalness: 0.12 });

  const sidePlateGeo = makeRoundedBox(0.012 * S, 0.072 * S, 0.185 * S, 0.004 * S, 1, 2.5);
  for (const [sideTag, sx, face] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const plate = makeMesh(`dispenser_brand_plate_${sideTag}`, sidePlateGeo, matTrim);
    plate.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.002 * S), L.gripBotY + 0.365 * S, 0.105 * S);
    animGroup.add(plate);
    mountSurfaceDecal(`dispenser_brand_decal_${sideTag}`, plate, matSideBadge, [0.165 * S, 0.056 * S], {
      face, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  sidePlateGeo.dispose();

  // ---- Ergonomic Pistol Grip Handle & Finger Guard ----
  const gripW = Math.min(L.innerW * 0.76, 0.135 * S);
  const gripPath = [
    [0, L.gripBotY + 0.325 * S, -0.075 * S],
    [0, L.gripBotY + 0.215 * S, -0.115 * S],
    [0, L.gripBotY + 0.105 * S, -0.155 * S],
    [0, L.gripBotY + 0.022 * S, -0.175 * S]
  ];
  const gripGeo = makeLoftSurface(gripPath, [
    { t: 0.0, profile: 'rect', scaleX: gripW * 0.52, scaleY: 0.056 * S },
    { t: 0.35, profile: 'rect', scaleX: gripW * 0.46, scaleY: 0.050 * S },
    { t: 0.72, profile: 'rect', scaleX: gripW * 0.48, scaleY: 0.052 * S },
    { t: 1.0, profile: 'rect', scaleX: gripW * 0.54, scaleY: 0.058 * S }
  ], { tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(12, 8), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
  const gripMesh = markNamedPart(makeMesh('pistol_grip_handle', gripGeo, matTrim));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripCollar = makeMesh(
    'grip_upper_collar',
    makeRoundedBox(L.innerW + 0.012 * S, 0.058 * S, 0.145 * S, 0.016 * S, 2, roleProfile.smoothness),
    matBody
  );
  gripCollar.position.set(0, L.gripBotY + 0.322 * S, -0.078 * S);
  animGroup.add(gripCollar);

  const heelCap = markNamedPart(makeMesh(
    'grip_heel_cap',
    makeRoundedBox(gripW * 1.18, 0.036 * S, 0.145 * S, 0.012 * S, 2, roleProfile.smoothness),
    matBody
  ));
  heelCap.position.set(0, L.gripBotY + 0.018 * S, -0.175 * S);
  animGroup.add(heelCap);

  const fingerRidgeGeo = makeRoundedBox(gripW * 0.92, 0.018 * S, 0.026 * S, 0.008 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const t = i / 2;
    const ridge = makeMesh(`grip_finger_ridge_${i + 1}`, fingerRidgeGeo, matRubber);
    ridge.position.set(0, L.gripBotY + (0.235 - t * 0.125) * S, (-0.068 - t * 0.044) * S);
    animGroup.add(ridge);
  }
  fingerRidgeGeo.dispose();

  const fingerGuardPts = [
    [0, L.gripBotY + 0.032 * S, -0.135 * S],
    [0, L.gripBotY + 0.055 * S, 0.015 * S],
    [0, L.gripBotY + 0.155 * S, 0.098 * S],
    [0, L.gripBotY + 0.285 * S, 0.120 * S]
  ];
  const fingerGuard = makeMesh(
    'grip_finger_guard',
    makeTaperedTube(fingerGuardPts, 0.015 * S, lodSeg(16, 10), lodSeg(8, 6), { profile: 'strap', aspect: 1.8, widthHint: [1, 0, 0] }),
    matBody
  );
  animGroup.add(fingerGuard);

  // ---- Main Axle Shaft & Tension Brake Knobs ----
  const axleShaft = makeStrutBetween(
    'main_axle_shaft',
    [-(L.cheekX + L.cheekThick * 0.5 + 0.016 * S), L.hubY, L.hubZ],
    [L.cheekX + L.cheekThick * 0.5 + 0.016 * S, L.hubY, L.hubZ],
    L.rAxle, matSteel, { embed: 0.010 * S, radialSeg: lodSeg(14, 10), parent: animGroup }
  );
  markNamedPart(axleShaft);

  const knobCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rKnob, L.rKnob * 0.84, 0.48),
    0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.62, 0], [L.rKnob * 0.58, 0.014 * S], [0, 0.018 * S]
  ], lodSeg(16, 10));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const knob = makeMesh(`tension_brake_knob_${sideTag}`, knobCogGeo, matTrim);
    knob.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.014 * S), L.hubY, L.hubZ);
    animGroup.add(knob);

    const cap = makeMesh(`tension_knob_cap_${sideTag}`, knobCapGeo, matSteel);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.025 * S), L.hubY, L.hubZ);
    animGroup.add(cap);
  }
  knobCogGeo.dispose();
  knobCapGeo.dispose();

  // ---- Rotating Tape Roll Pivot (Cardboard Core + Wound Tape + Hub Drum) ----
  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.hubY, L.hubZ], {
    role: 'tape_roll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const halfCoreW = L.tapeW * 0.5;
  const coreGeo = makeLatheProfile([
    [L.rCoreIn, -halfCoreW], [L.rCoreOut, -halfCoreW],
    [L.rCoreOut, halfCoreW], [L.rCoreIn, halfCoreW],
    [L.rCoreIn, -halfCoreW]
  ], lodSeg(28, 18));
  const coreMesh = markNamedPart(makeMesh('tape_cardboard_core', coreGeo, matCore));
  coreMesh.rotation.z = Math.PI * 0.5;
  rollPivot.add(coreMesh);
  coreGeo.dispose();

  const halfTapeW = L.tapeW * 0.5 - 0.003 * S;
  const tapeGeo = makeLatheProfile([
    [L.rCoreOut - 0.002 * S, -halfTapeW], [L.rTapeOut - 0.006 * S, -halfTapeW],
    [L.rTapeOut, -halfTapeW + 0.006 * S], [L.rTapeOut, halfTapeW - 0.006 * S],
    [L.rTapeOut - 0.006 * S, halfTapeW], [L.rCoreOut - 0.002 * S, halfTapeW],
    [L.rCoreOut - 0.002 * S, -halfTapeW]
  ], lodSeg(32, 20));
  const tapeMesh = markNamedPart(makeMesh('packing_tape_roll', tapeGeo, matTape));
  tapeMesh.rotation.z = Math.PI * 0.5;
  rollPivot.add(tapeMesh);
  tapeGeo.dispose();

  const hubBarrelGeo = makeLatheProfile([
    [0, -halfCoreW * 0.92], [L.rAxle * 1.45, -halfCoreW * 0.92],
    [L.rAxle * 1.45, halfCoreW * 0.92], [0, halfCoreW * 0.92]
  ], lodSeg(16, 10));
  const hubBarrel = makeMesh('tape_hub_barrel', hubBarrelGeo, matTrim);
  hubBarrel.rotation.z = Math.PI * 0.5;
  rollPivot.add(hubBarrel);
  hubBarrelGeo.dispose();

  const spokeGeo = makeRoundedBox(L.tapeW * 0.86, L.rCoreIn * 0.98, 0.022 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const spoke = makeMesh(`tape_hub_spoke_${i + 1}`, spokeGeo, matTrim);
    spoke.position.set(0, Math.cos(ang) * L.rCoreIn * 0.52, Math.sin(ang) * L.rCoreIn * 0.52);
    spoke.rotation.x = ang;
    rollPivot.add(spoke);
  }
  spokeGeo.dispose();

  // ---- Guide Rod, Silicone Roller Pivot & Active Tape Strip ----
  makeStrutBetween(
    'tape_guide_rod',
    [-L.cheekX, L.guideY, L.guideZ],
    [L.cheekX, L.guideY, L.guideZ],
    L.rGuide, matSteel, { embed: 0.012 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
  );

  makeStrutBetween(
    'roller_axle_shaft',
    [-(L.cheekX + L.cheekThick * 0.5 + 0.008 * S), L.rollerY, L.rollerZ],
    [L.cheekX + L.cheekThick * 0.5 + 0.008 * S, L.rollerY, L.rollerZ],
    0.014 * S, matSteel, { embed: 0.008 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
  );

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'application_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const halfRollerW = L.tapeW * 0.5 + 0.004 * S;
  const rollerGeo = makeLatheProfile([
    [0, -halfRollerW], [L.rRoller * 0.90, -halfRollerW],
    [L.rRoller, -halfRollerW + 0.008 * S], [L.rRoller, halfRollerW - 0.008 * S],
    [L.rRoller * 0.90, halfRollerW], [0, halfRollerW]
  ], lodSeg(22, 14));
  const rollerMesh = markNamedPart(makeMesh('silicone_roller', rollerGeo, matRubber));
  rollerMesh.rotation.z = Math.PI * 0.5;
  rollerPivot.add(rollerMesh);
  rollerGeo.dispose();

  const rollerRingGeo = new THREE.TorusGeometry(L.rRoller + 0.002 * S, 0.005 * S, 6, lodSeg(20, 12));
  for (const [rIdx, rx] of [[1, -L.tapeW * 0.30], [2, 0], [3, L.tapeW * 0.30]]) {
    const ring = makeMesh(`roller_tread_ring_${rIdx}`, rollerRingGeo, matTrim);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, 0, 0);
    rollerPivot.add(ring);
  }
  rollerRingGeo.dispose();

  // Active packing tape strip feeding tangentially from roll -> guide pin -> roller -> blade edge
  const tapeStripPts = [
    [0, L.hubY - L.rTapeOut * 0.72, L.hubZ + L.rTapeOut * 0.68],
    [0, L.guideY + L.rGuide + 0.003 * S, L.guideZ],
    [0, L.rollerY + L.rRoller + 0.004 * S, L.rollerZ - 0.025 * S],
    [0, L.rollerY + L.rRoller * 0.78, L.rollerZ + L.rRoller * 0.72],
    [0, L.bladeY - 0.012 * S, L.bladeZ + 0.016 * S]
  ];
  const tapeStripGeo = makeLoftSurface(tapeStripPts, [
    { t: 0.0, profile: 'rect', scaleX: L.tapeW * 0.48, scaleY: 0.003 * S },
    { t: 0.5, profile: 'rect', scaleX: L.tapeW * 0.48, scaleY: 0.003 * S },
    { t: 1.0, profile: 'rect', scaleX: L.tapeW * 0.48, scaleY: 0.003 * S }
  ], { tubularSeg: lodSeg(18, 12), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
  const tapeStrip = markNamedPart(makeMesh('active_tape_strip', tapeStripGeo, matTape));
  animGroup.add(tapeStrip);
  tapeStripGeo.dispose();

  // ---- Serrated Stainless Steel Cutter Blade & Pressure Wiper Flap ----
  const bladeBar = makeMesh(
    'cutter_blade_mount',
    makeRoundedBox(L.innerW + 0.018 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.6),
    matTrim
  );
  bladeBar.position.set(0, L.bladeY, L.bladeZ - 0.018 * S);
  animGroup.add(bladeBar);

  const toothCount = Math.max(7, Math.round(L.tapeW / (0.020 * S)));
  const bladeHalfW = L.tapeW * 0.52;
  const bladePts = [[-bladeHalfW, -0.022 * S], [bladeHalfW, -0.022 * S], [bladeHalfW, 0.002 * S]];
  for (let i = toothCount; i >= 0; i--) {
    const xTip = -bladeHalfW + (i / toothCount) * (bladeHalfW * 2);
    if (i < toothCount) {
      const xValley = -bladeHalfW + ((i + 0.5) / toothCount) * (bladeHalfW * 2);
      bladePts.push([xValley, 0.004 * S]);
    }
    bladePts.push([xTip, 0.020 * S]);
  }
  bladePts.push([-bladeHalfW, 0.002 * S]);
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.006 * S, 0.0015 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const bladeMesh = markNamedPart(makeMesh('serrated_cutter_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, L.bladeY, L.bladeZ + 0.008 * S);
  bladeMesh.rotation.x = 0.25;
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 8);
  for (const [sIdx, sx] of [[1, -L.tapeW * 0.34], [2, L.tapeW * 0.34]]) {
    const screw = makeMesh(`blade_mount_screw_${sIdx}`, screwGeo, matSteel);
    screw.position.set(sx, L.bladeY + 0.012 * S, L.bladeZ - 0.016 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const wiperFlap = markNamedPart(makeMesh(
    'pressure_wiper_flap',
    makeRoundedBox(L.tapeW * 0.96, 0.008 * S, 0.068 * S, 0.003 * S, 1, 2.2),
    matWiper, false
  ));
  wiperFlap.position.set(0, L.rollerY + L.rRoller + 0.026 * S, L.rollerZ + 0.018 * S);
  wiperFlap.rotation.x = 0.42;
  animGroup.add(wiperFlap);

  // ---- Optional Hinged Retractable Safety Blade Guard ----
  if (hasBladeGuard) {
    const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, L.bladeY + 0.020 * S, L.bladeZ - 0.028 * S], {
      role: 'blade_safety_guard',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] }
    }));
    const guardHood = markNamedPart(makeMesh(
      'safety_blade_guard_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.5)),
      matGuard
    ));
    guardHood.position.set(0, 0.008 * S, 0.032 * S);
    const guardLip = makeMesh(
      'safety_blade_guard_lip',
      makeRoundedBox(L.innerW + 0.010 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.4),
      matGuard
    );
    guardLip.position.set(0, -0.008 * S, 0.064 * S);
    const guardTab = makeMesh(
      'safety_guard_lift_tab',
      makeRoundedBox(0.055 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.4),
      matTrim
    );
    guardTab.position.set(0, 0.024 * S, 0.026 * S);
    guardPivot.add(guardHood, guardLip, guardTab);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const ear = makeMesh(
        `safety_guard_hinge_${sideTag}`,
        makeRoundedBox(0.014 * S, 0.032 * S, 0.034 * S, 0.004 * S, 1, 2.4),
        matGuard
      );
      ear.position.set(sx * (L.innerW * 0.5 + 0.006 * S), -0.004 * S, 0.008 * S);
      guardPivot.add(ear);
    }
  }

  // ---- Cheek Fastener Rivets (Chunky 1.5x Hardware Detail) ----
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const rivetCoords = [
    [-0.19 * S, L.gripBotY + 0.46 * S],
    [0.24 * S, L.gripBotY + 0.49 * S],
    [0.29 * S, L.gripBotY + 0.29 * S],
    [-0.08 * S, L.gripBotY + 0.33 * S]
  ];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [rIdx, [rz, ry]] of rivetCoords.entries()) {
      const rv = makeMesh(`cheek_rivet_${sideTag}_${rIdx + 1}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.002 * S), ry, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // ---- Optional Weighted Desk Dock / Showcase Stand ----
  if (hasStand) {
    const standPlinth = markNamedPart(makeMesh(
      'showcase_desk_stand',
      makeRoundedBox(L.standW, L.standH, L.standD, 0.028 * S, 3, 2.6),
      matTrim
    ));
    standPlinth.position.set(0, L.standH * 0.5, 0.02 * S);
    animGroup.add(standPlinth);

    const cradleBay = makeMesh(
      'stand_grip_cradle',
      makeRecessedPanel(gripW + 0.065 * S, 0.044 * S, 0.21 * S, 0.022 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }),
      matBody
    );
    cradleBay.position.set(0, L.standH + 0.006 * S, -0.175 * S);
    animGroup.add(cradleBay);

    const frontProp = makeMesh(
      'stand_nose_cradle',
      makeRoundedBox(L.innerW * 0.72, 0.165 * S, 0.075 * S, 0.016 * S, 2, roleProfile.smoothness),
      matTrim
    );
    frontProp.position.set(0, L.standH + 0.072 * S, 0.145 * S);
    animGroup.add(frontProp);

    const footGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.085 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        ft.position.set(sx * (L.standW * 0.38), 0.009 * S, 0.02 * S + sz * (L.standD * 0.40));
        animGroup.add(ft);
      }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'stand_spec_plaque_bezel',
      makeRoundedBox(0.28 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.5),
      matSteel
    ));
    mountOnBounds(plaqueHousing, standPlinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_stand_spec_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#12161E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TAPE DISPENSER', w * 0.5, h * 0.38, w - 44);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('50MM E-COMMERCE PRO', w * 0.5, h * 0.72, w - 44);
    }, {
      width: 512, height: 160,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('stand_spec_plaque_face', plaqueHousing, matPlaque, [0.235 * S, 0.056 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // ---- Standard Showcase & Tool Sockets + Analytical Collider ----
  addSocket('label_anchor', animGroup, [0, L.hubY + L.rTapeOut + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [0, L.gripBotY + 0.16 * S, -0.135 * S], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_packing_tape_dispenser',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}