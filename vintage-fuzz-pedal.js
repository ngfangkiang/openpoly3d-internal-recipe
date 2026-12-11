// Asset: vintage_fuzz_pedal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Sloped die-cast analog fuzz stompbox
// Features: Hinged stomp treadle, 2-4 fluted rotary knobs, optional walnut cheeks, 1/4" jacks, night LED

export const meta = {
  id: 'vintage_fuzz_pedal',
  name: 'Vintage Analog Fuzz Pedal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'audio_effect_prop', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'fuzz', 'pedal', 'guitar', 'stompbox', 'music', 'analog', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top control deck surface for stacking picks, capos, or status VFX',
    slot_1: 'Right-side 1/4-inch audio input jack port',
    slot_2: 'Left-side 1/4-inch audio output jack port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_orange',
      options: ['vintage_orange', 'cream_classic', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    knobCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasWoodCheeks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 3-Knob Orange Fuzz',
      values: { colorway: 'vintage_orange', accentColor: '', chassisWidth: 0.36, knobCount: 3, hasWoodCheeks: true, triggered: false, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Knob Stompbox',
      values: { colorway: 'cream_classic', accentColor: '', chassisWidth: 0.28, knobCount: 2, hasWoodCheeks: false, triggered: false, nightMode: false }
    },
    grand_max: {
      label: 'Deluxe 4-Knob Studio Fuzz',
      values: { colorway: 'vintage_orange', accentColor: '', chassisWidth: 0.48, knobCount: 4, hasWoodCheeks: true, triggered: true, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Stage Engaged',
      values: { colorway: 'midnight_chrome', accentColor: '#00E5FF', chassisWidth: 0.38, knobCount: 3, hasWoodCheeks: true, triggered: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Metal 4-Knob Boutique',
      values: { colorway: 'cream_classic', accentColor: '#FF9E2C', chassisWidth: 0.44, knobCount: 4, hasWoodCheeks: false, triggered: false, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_tube_combo_amp',
    'coiled_instrument_cable',
    'analog_tape_echo_unit',
    'stage_pedalboard_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_orange', 'cream_classic', 'midnight_chrome'], 'vintage_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.28, 0.48, 0.36);
  const knobCount = clampInt(options.knobCount, 2, 4, 3);
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const triggered = Boolean(options.triggered);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, knobCount, hasWoodCheeks, triggered, nightMode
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
    vintage_orange:  { chassis: '#D95B26', faceplate: '#2B3038', wood: '#8A5632', rubber: '#282C33', knob: '#1F232A', metal: '#C2CCD6', brass: '#D4A24C', led: '#FF3B4E', decalBg: '#252A31', decalInk: '#FFF2DC' },
    cream_classic:   { chassis: '#EDE2CC', faceplate: '#3B342E', wood: '#7A4C2C', rubber: '#2B2826', knob: '#2C2520', metal: '#BFC8D1', brass: '#CFA04A', led: '#FF9E2C', decalBg: '#322C27', decalInk: '#F5E7CE' },
    midnight_chrome: { chassis: '#2D3748', faceplate: '#1C222B', wood: '#5A3A26', rubber: '#21252C', knob: '#191D24', metal: '#CBD4DE', brass: '#9AA7B8', led: '#00E5FF', decalBg: '#191F27', decalInk: '#E3F4FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const W = chassisWidth;
  const D = 0.42;
  const halfW = W * 0.5;
  const halfD = D * 0.5;
  const footH = 0.018;
  const baseY = 0.014;
  const frontH = 0.068;
  const rearH = 0.126;
  const stepZ = -0.016;
  const frontTopY = baseY + frontH;
  const rearTopY = baseY + rearH;
  const faceplateThick = 0.010;
  const faceplateTopY = rearTopY + 0.006;
  const cheekThick = 0.022;
  const rKnob = Math.min(0.026, (W - 0.06) / (knobCount * 2.5));
  const knobZ = -0.140;
  const ledZ = -0.074;
  const treadleHingeY = frontTopY + 0.020;
  const treadleHingeZ = 0.014;
  const treadleLen = 0.172;
  const treadleW = W - 0.044;
  const jackX = halfW + (hasWoodCheeks ? cheekThick + 0.004 : 0.005);
  const jackY = baseY + 0.060;
  const jackZ = -0.118;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    W, D, halfW, halfD, footH, baseY, frontH, rearH, stepZ,
    frontTopY, rearTopY, faceplateThick, faceplateTopY, cheekThick,
    rKnob, knobZ, ledZ, treadleHingeY, treadleHingeZ, treadleLen, treadleW,
    jackX, jackY, jackZ, smooth
  });

  const matChassis = makeMat('mat_pedal_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFaceplate = makeMat('mat_pedal_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.55,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_pedal_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_pedal_knob', 'metal_hardware', {
    color: pal.knob, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.76,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_pedal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pedal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matCream = makeMat('mat_pedal_pointer', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.46, metalness: 0.02
  });
  const matBore = makeMat('mat_pedal_bore', 'secondary_trim', {
    color: '#121418', roughness: 0.90, metalness: 0.02
  });
  const matLed = makeMat('mat_pedal_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : (triggered ? 1.45 : 0.14),
    dayEmissive: ledHex, dayEmissiveIntensity: triggered ? 1.45 : 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_orange;
    const gHex = rHex(applied.accentColor, p.led);
    const isTrig = Boolean(applied.triggered);
    if (matByName.mat_pedal_chassis) matByName.mat_pedal_chassis.color.set(p.chassis);
    if (matByName.mat_pedal_faceplate) matByName.mat_pedal_faceplate.color.set(p.faceplate);
    if (matByName.mat_pedal_wood) matByName.mat_pedal_wood.color.set(p.wood);
    if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_knob) matByName.mat_pedal_knob.color.set(p.knob);
    if (matByName.mat_pedal_metal) matByName.mat_pedal_metal.color.set(p.metal);
    if (matByName.mat_pedal_brass) matByName.mat_pedal_brass.color.set(p.brass);
    if (matByName.mat_pedal_led) {
      matByName.mat_pedal_led.color.set(gHex);
      setDayEmissive(matByName.mat_pedal_led, gHex, isTrig ? 1.45 : 0.14);
      setNightEmissive(matByName.mat_pedal_led, gHex, 1.85);
    }
  });

  // 1. Primary Sculpted Wedge Chassis
  const chassisProfile = [
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [L.stepZ + 0.016, L.frontH],
    [L.stepZ - 0.022, L.rearH],
    [-L.halfD, L.rearH],
    [-L.halfD, 0]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisProfile, L.W, 0.008, {
    axis: 'x', cornerRadius: 0.012, cornerSegments: 3, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('pedal_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.baseY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 2. Non-Slip Rubber Feet (4 Corners)
  const footGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.025, 0.004], [0.024, L.footH], [0.018, L.footH + 0.006], [0, L.footH + 0.006]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.036), 0, sz * (L.halfD - 0.036));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Upper Control Faceplate & Silkscreen Graphic Decal
  const faceplateW = L.W - 0.026;
  const faceplateD = 0.148;
  const faceplateZ = -0.122;
  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceplateW, L.faceplateThick, faceplateD, 0.006, 2, L.smooth));
  const faceplateMesh = markNamedPart(makeMesh('control_faceplate', faceplateGeo, matFaceplate));
  faceplateMesh.position.set(0, L.rearTopY + 0.001, faceplateZ);
  animGroup.add(faceplateMesh);
  faceplateGeo.dispose();

  const knobLabelsByCount = {
    2: ['LEVEL', 'FUZZ'],
    3: ['VOL', 'TONE', 'FUZZ'],
    4: ['VOL', 'TONE', 'GATE', 'FUZZ']
  };
  const activeLabels = knobLabelsByCount[knobCount] || knobLabelsByCount[3];

  const matFaceDecal = makeCanvasDecal('mat_pedal_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FUZZ-74 ANALOG', w * 0.5, h - 26, w - 48);

    ctx2d.font = 'bold 18px monospace';
    const marginX = 58;
    const spanX = w - marginX * 2;
    for (let i = 0; i < activeLabels.length; i++) {
      const frac = activeLabels.length === 1 ? 0.5 : i / (activeLabels.length - 1);
      const cx = marginX + frac * spanX;
      const cy = h * 0.42;
      ctx2d.strokeStyle = pal.decalInk;
      ctx2d.lineWidth = 3;
      for (let t = 0; t <= 8; t++) {
        const ang = (-2.35 + (t / 8) * 4.70) - Math.PI * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(ang) * 32, cy + Math.sin(ang) * 32);
        ctx2d.lineTo(cx + Math.cos(ang) * 41, cy + Math.sin(ang) * 41);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = pal.decalInk;
      ctx2d.fillText(activeLabels[i], cx, cy + 58, 92);
    }
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('faceplate_silkscreen', faceplateMesh, matFaceDecal, [faceplateW - 0.012, faceplateD - 0.012], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Faceplate Corner Screws
  const screwGeo = makeLatheProfile([
    [0, 0], [0.006, 0], [0.006, 0.003], [0.0045, 0.0045], [0, 0.0045]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const scr = makeMesh(`faceplate_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
      scr.position.set(sx * (faceplateW * 0.5 - 0.012), L.faceplateTopY - 0.001, faceplateZ + sz * (faceplateD * 0.5 - 0.012));
      animGroup.add(scr);
    }
  }
  screwGeo.dispose();

  // 4. Sculpted Rotary Knobs (2-4 Structure Knob)
  const knobSpanHalf = Math.max(0.052, (faceplateW - 0.074) * 0.5);
  const rWasher = L.rKnob * 1.12;
  const knobWasherGeo = makeLatheProfile([
    [0, -0.004], [rWasher, -0.004], [rWasher, 0.003], [rWasher * 0.82, 0.005], [0, 0.005]
  ], 16);
  const knobBodyGeo = makeLatheProfile([
    [0, 0.002], [L.rKnob * 1.06, 0.002], [L.rKnob * 1.04, 0.009],
    [L.rKnob * 0.94, 0.012], [L.rKnob * 0.88, 0.036], [L.rKnob * 0.82, 0.041], [0, 0.041]
  ], 18);
  const knobCapGeo = makeLatheProfile([
    [0, 0.039], [L.rKnob * 0.66, 0.039], [L.rKnob * 0.62, 0.043], [0, 0.043]
  ], 16);
  const pointerGeo = makeRoundedBox(0.0045, 0.006, L.rKnob * 0.72, 0.0015, 1, 2.4);

  const presetDialAngles = [-0.85, 0.35, 1.05, -0.30];
  for (let i = 0; i < knobCount; i++) {
    const frac = knobCount === 1 ? 0.5 : i / (knobCount - 1);
    const kx = -knobSpanHalf + frac * (knobSpanHalf * 2);
    const kPivot = markNamedPart(mountPivotAtLocal(`knob_${i + 1}_pivot`, animGroup, [kx, L.faceplateTopY, L.knobZ], {
      role: 'rotary_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-135, 135] }
    }));
    const kOffset = makeOffsetGroup(kPivot, `knob_${i + 1}_offset`, { rot: [0, presetDialAngles[i % presetDialAngles.length], 0] });

    const washer = makeMesh(`knob_${i + 1}_washer`, knobWasherGeo, matMetal);
    kPivot.add(washer);

    const body = makeMesh(`knob_${i + 1}_body`, knobBodyGeo, matKnob);
    kOffset.add(body);

    const cap = makeMesh(`knob_${i + 1}_cap`, knobCapGeo, matMetal);
    kOffset.add(cap);

    const ptr = makeMesh(`knob_${i + 1}_pointer`, pointerGeo, matCream);
    ptr.position.set(0, 0.0415, -L.rKnob * 0.28);
    kOffset.add(ptr);
  }
  knobWasherGeo.dispose();
  knobBodyGeo.dispose();
  knobCapGeo.dispose();
  pointerGeo.dispose();

  // 5. Jewel Bypass Status LED & Vintage Bat Toggle Switch
  const ledBezelGeo = makeLatheProfile([
    [0, -0.004], [0.015, -0.004], [0.015, 0.006], [0.012, 0.010], [0.009, 0.010], [0, 0.008]
  ], 14);
  const ledBezel = markNamedPart(makeMesh('status_led_bezel', ledBezelGeo, matMetal));
  ledBezel.position.set(0, L.faceplateTopY, L.ledZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDomeGeo = makeLatheProfile([
    [0, 0], [0.0095, 0], [0.0095, 0.007], [0.007, 0.013], [0.003, 0.016], [0, 0.017]
  ], 14);
  const ledDome = markNamedPart(makeMesh('status_led_jewel', ledDomeGeo, matLed, false));
  ledDome.position.set(0, L.faceplateTopY + 0.005, L.ledZ);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  const toggleX = Math.min(faceplateW * 0.34, 0.11);
  const toggleNutGeo = makeLatheProfile([
    [0, -0.004], [0.011, -0.004], [0.011, 0.006], [0.0075, 0.007], [0.0075, 0.013], [0, 0.013]
  ], 6);
  const toggleNut = makeMesh('mode_toggle_nut', toggleNutGeo, matMetal);
  toggleNut.position.set(toggleX, L.faceplateTopY, L.ledZ);
  animGroup.add(toggleNut);
  toggleNutGeo.dispose();

  const togglePivot = markNamedPart(mountPivotAtLocal('toggle_pivot', animGroup, [toggleX, L.faceplateTopY + 0.011, L.ledZ], {
    role: 'mode_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const toggleOffset = makeOffsetGroup(togglePivot, 'toggle_offset', { rot: [triggered ? -0.36 : 0.36, 0, 0] });
  const toggleBatGeo = makeLatheProfile([
    [0, -0.004], [0.003, -0.004], [0.0032, 0.010], [0.0055, 0.024], [0.004, 0.028], [0, 0.029]
  ], 12);
  const toggleBat = makeMesh('mode_toggle_bat', toggleBatGeo, matMetal);
  toggleOffset.add(toggleBat);
  toggleBatGeo.dispose();

  // 6. Protective Chrome Roll-Bar Guard (Prevents Boot Hitting Knobs)
  const guardHalfX = L.halfW - 0.032;
  const guardZ = L.stepZ - 0.010;
  const guardBotY = L.frontTopY + 0.004;
  const guardTopY = L.rearTopY + 0.028;
  const guardPts = [
    [-guardHalfX, guardBotY - 0.012, guardZ + 0.012],
    [-guardHalfX, guardTopY - 0.006, guardZ],
    [-guardHalfX + 0.018, guardTopY, guardZ],
    [guardHalfX - 0.018, guardTopY, guardZ],
    [guardHalfX, guardTopY - 0.006, guardZ],
    [guardHalfX, guardBotY - 0.012, guardZ + 0.012]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.0065, 22, 10);
  const guardBar = markNamedPart(makeMesh('knob_guard_bar', guardGeo, matMetal));
  animGroup.add(guardBar);
  guardGeo.dispose();

  // 7. Front Stomp Plunger Switch & Hinged Treadle (hinge_mechanism: lever_pivot)
  const plungerZ = L.treadleHingeZ + L.treadleLen * 0.56;
  const plungerGeo = makeLatheProfile([
    [0, -0.006], [0.020, -0.006], [0.020, 0.006], [0.015, 0.008],
    [0.015, 0.018], [0.010, 0.020], [0.010, 0.026], [0, 0.026]
  ], 14);
  const plungerMesh = markNamedPart(makeMesh('stomp_plunger_switch', plungerGeo, matMetal));
  plungerMesh.position.set(0, L.frontTopY, plungerZ);
  animGroup.add(plungerMesh);
  plungerGeo.dispose();

  // Hinge Knuckles Bridging Step Riser to Treadle Pivot
  const knuckleGeo = makeRoundedBox(0.026, 0.024, 0.030, 0.005, 1, 2.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`treadle_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.position.set(sx * (L.treadleW * 0.34), L.frontTopY + 0.008, L.treadleHingeZ - 0.004);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const hingePin = makeStrutBetween(
    'treadle_hinge_pin',
    [-L.treadleW * 0.44, L.treadleHingeY, L.treadleHingeZ],
    [L.treadleW * 0.44, L.treadleHingeY, L.treadleHingeZ],
    0.0055, matBrass, { embed: 0.006, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(hingePin);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.treadleHingeY, L.treadleHingeZ], {
    role: 'stomp_treadle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 12] },
    defaultOpenRatio: triggered ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [triggered ? 0.13 : 0, 0, 0] });

  const treadlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadleW, 0.018, L.treadleLen, 0.006, 2, L.smooth));
  const treadlePlate = markNamedPart(makeMesh('stomp_treadle_plate', treadlePlateGeo, matFaceplate));
  treadlePlate.position.set(0, 0.004, L.treadleLen * 0.5);
  leverOffset.add(treadlePlate);
  treadlePlateGeo.dispose();

  const padW = L.treadleW - 0.022;
  const padD = L.treadleLen - 0.024;
  const rubberPadGeo = makeRoundedBox(padW, 0.010, padD, 0.004, 2, 2.3);
  const rubberPad = markNamedPart(makeMesh('stomp_rubber_pad', rubberPadGeo, matRubber));
  rubberPad.position.set(0, 0.014, L.treadleLen * 0.5);
  leverOffset.add(rubberPad);
  rubberPadGeo.dispose();

  const ribGeo = makeRoundedBox(padW - 0.018, 0.005, 0.010, 0.002, 1, 2.2);
  for (let r = 0; r < 5; r++) {
    const rz = L.treadleLen * 0.22 + r * (padD * 0.16);
    const rib = makeMesh(`treadle_grip_rib_${r + 1}`, ribGeo, matRubber);
    rib.position.set(0, 0.020, rz);
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  const latchScrewGeo = makeLatheProfile([
    [0, -0.006], [0.008, -0.006], [0.008, 0.004], [0.013, 0.006], [0.013, 0.014], [0.010, 0.016], [0, 0.016]
  ], 14);
  const latchScrew = makeMesh('treadle_thumb_latch', latchScrewGeo, matBrass);
  latchScrew.rotation.x = Math.PI * 0.5;
  latchScrew.position.set(0, 0.004, L.treadleLen + 0.002);
  leverOffset.add(latchScrew);
  latchScrewGeo.dispose();

  // 8. Optional Sculpted Walnut Side Cheeks (Structure Knob)
  if (hasWoodCheeks) {
    const cheekProfile = [
      [L.halfD + 0.006, -0.002],
      [L.halfD + 0.006, L.frontH + 0.008],
      [L.stepZ + 0.018, L.frontH + 0.008],
      [L.stepZ - 0.022, L.rearH + 0.008],
      [-L.halfD - 0.006, L.rearH + 0.008],
      [-L.halfD - 0.006, -0.002]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.004, {
      axis: 'x', cornerRadius: 0.012, cornerSegments: 3, bevelSegments: 2
    }));
    const boltGeo = makeLatheProfile([
      [0, -0.004], [0.009, -0.004], [0.009, 0.004], [0.006, 0.006], [0, 0.006]
    ], 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`wood_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.halfW + L.cheekThick * 0.5 - 0.003), L.baseY, 0);
      animGroup.add(cheek);

      for (const [bIdx, bz, by] of [[1, 0.135, L.baseY + 0.036], [2, -0.155, L.baseY + 0.095]]) {
        const bolt = makeMesh(`cheek_bolt_${sideTag}_${bIdx}`, boltGeo, matBrass);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(sx * (L.halfW + L.cheekThick + 0.001), by, bz);
        animGroup.add(bolt);
      }
    }
    cheekGeo.dispose();
    boltGeo.dispose();
  }

  // 9. Side 1/4-inch Audio Input & Output Jacks
  const jackGeo = makeLatheProfile([
    [0, -0.018], [0.015, -0.018], [0.015, 0.006], [0.018, 0.007],
    [0.018, 0.014], [0.012, 0.015], [0.012, 0.022], [0.008, 0.022], [0, 0.022]
  ], 12);
  const jackBoreGeo = makeLatheProfile([
    [0, 0], [0.0065, 0], [0.0065, 0.005], [0, 0.005]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'out_l' : 'in_r';
    const jack = markNamedPart(makeMesh(`audio_jack_${tag}`, jackGeo, matMetal));
    jack.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    jack.position.set(sx * L.jackX, L.jackY, L.jackZ);
    animGroup.add(jack);

    const bore = makeMesh(`audio_jack_bore_${tag}`, jackBoreGeo, matBore);
    bore.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bore.position.set(sx * (L.jackX + 0.020), L.jackY, L.jackZ);
    animGroup.add(bore);
  }
  jackGeo.dispose();
  jackBoreGeo.dispose();

  // 10. Rear Panel Details (9V DC Port, Battery Hatch, Spec Plate Decal — Back-3/4 Polish)
  const dcPortGeo = makeLatheProfile([
    [0, -0.010], [0.012, -0.010], [0.012, 0.008], [0.009, 0.011], [0, 0.011]
  ], 12);
  const dcPort = markNamedPart(makeMesh('rear_dc_9v_jack', dcPortGeo, matRubber));
  dcPort.rotation.x = -Math.PI * 0.5;
  dcPort.position.set(-L.halfW * 0.52, L.baseY + 0.056, -L.halfD - 0.005);
  animGroup.add(dcPort);
  dcPortGeo.dispose();

  const dcPinGeo = makeLatheProfile([
    [0, 0], [0.0035, 0], [0.0035, 0.008], [0, 0.008]
  ], 8);
  const dcPin = makeMesh('rear_dc_center_pin', dcPinGeo, matBrass);
  dcPin.rotation.x = -Math.PI * 0.5;
  dcPin.position.set(-L.halfW * 0.52, L.baseY + 0.056, -L.halfD - 0.012);
  animGroup.add(dcPin);
  dcPinGeo.dispose();

  const rearPlateW = Math.min(0.16, L.W * 0.46);
  const rearPlateH = 0.068;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.010, 0.004, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matFaceplate));
  rearPlate.position.set(L.halfW * 0.24, L.baseY + 0.064, -L.halfD - 0.006);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pedal_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2DC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('9V DC CENTER (-)', w * 0.5, 44, w - 24);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('SER. NO. OP3D-0074', w * 0.5, 88, w - 24);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.22 });

  mountSurfaceDecal('rear_spec_decal', rearPlate, matRearDecal, [rearPlateW - 0.012, rearPlateH - 0.012], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 11. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.faceplateTopY, L.ledZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.jackX + 0.022), L.jackY, L.jackZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.jackX + 0.022, L.jackY, L.jackZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fuzz_pedal_body',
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