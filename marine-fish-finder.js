// Asset: marine_fish_finder | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Marine sonar fish finder with U-gimbal bracket, recessed LCD display, keypad, hinged sun-hood, transducer & GPS dome.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'marine_fish_finder',
  name: 'Marine Fish Finder',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'openable_visor', 'customizable_colorway'],
  sceneTags: ['fishing', 'marine', 'sonar', 'fish_finder', 'boat', 'gadget', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hinged sun-hood for small lures, compasses, or status icons',
    slot_1: 'Accessory deck slot beside the gimbal base for lures or small marine pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marine_slate',
      options: ['marine_slate', 'rescue_orange', 'cozy_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_sonar',
      options: ['full_sonar', 'transducer_only', 'console_only']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Marine Sonar Kit',
      values: { colorway: 'marine_slate', accentColor: '', screenWidth: 0.46, accessoryKit: 'full_sonar', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Kayak Console',
      values: { colorway: 'cozy_brass', accentColor: '', screenWidth: 0.36, accessoryKit: 'console_only', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Offshore Rescue Chartplotter',
      values: { colorway: 'rescue_orange', accentColor: '', screenWidth: 0.58, accessoryKit: 'full_sonar', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Trolling Sonar',
      values: { colorway: 'marine_slate', accentColor: '#00E5FF', screenWidth: 0.48, accessoryKit: 'transducer_only', openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Brass Cabin Sounder',
      values: { colorway: 'cozy_brass', accentColor: '#FF9E2C', screenWidth: 0.52, accessoryKit: 'console_only', openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'fishing_rod_rack',
    'marine_buoy_lantern',
    'bait_cooler_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marine_slate', 'rescue_orange', 'cozy_brass'], 'marine_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.36, 0.58, 0.46);
  const accessoryKit = pick(options.accessoryKit, ['full_sonar', 'transducer_only', 'console_only'], 'full_sonar');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, accessoryKit, openAmount, nightMode, scale: scaleVal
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
    marine_slate:  { body: '#364454', trim: '#526378', rubber: '#262B32', metal: '#B8C4D0', brass: '#D4A24C', led: '#00E5FF', keyBtn: '#49586B' },
    rescue_orange: { body: '#D95D2B', trim: '#2E3742', rubber: '#23272E', metal: '#C2CCD6', brass: '#E2B24E', led: '#4CFF88', keyBtn: '#3B4552' },
    cozy_brass:    { body: '#2E5A68', trim: '#B88946', rubber: '#332C26', metal: '#A8B3BD', brass: '#DFA94B', led: '#FF9E2C', keyBtn: '#465F69' }
  };
  const pal = PALETTES[colorway] || PALETTES.marine_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const S = scaleVal;
  const hasTransducer = accessoryKit === 'full_sonar' || accessoryKit === 'transducer_only';
  const hasGpsAntenna = accessoryKit === 'full_sonar';
  const headW = screenWidth * S;
  const headH = headW * 0.66;
  const headD = 0.105 * S;
  const rBase = 0.115 * S;
  const baseH = 0.028 * S;
  const pedestalH = 0.044 * S;
  const yokeThick = 0.026 * S;
  const yokeDepth = 0.068 * S;
  const yokeClearX = 0.014 * S;
  const yokeSpanW = headW + (yokeClearX + yokeThick) * 2;
  const yokeCrossY = baseH + pedestalH + yokeThick * 0.5;
  const displayPivotY = yokeCrossY + yokeThick * 0.5 + headH * 0.52 + 0.042 * S;
  const keypadW = headW * 0.25;
  const screenBayW = headW - keypadW - 0.044 * S;
  const screenBayH = headH - 0.044 * S;
  const bezelDepth = 0.022 * S;
  const bezelRecess = 0.012 * S;
  const bezelRim = 0.014 * S;
  const screenBayX = keypadW * 0.5 - 0.004 * S;
  const keypadX = -headW * 0.5 + keypadW * 0.5 + 0.014 * S;
  const rKnob = 0.032 * S;
  const hoodHingeY = headH * 0.5 + 0.006 * S;
  const hoodHingeZ = -headD * 0.44;
  const hoodW = headW + 0.018 * S;
  const hoodLen = headD * 0.94 + 0.064 * S;
  const rTransducer = 0.058 * S;
  const transducerX = -(rBase + rTransducer + 0.075 * S);
  const transducerZ = 0.035 * S;
  const antennaX = yokeSpanW * 0.5 + 0.062 * S;
  const antennaTopY = displayPivotY + headH * 0.5 + 0.085 * S;

  const L = strictLayout({
    S, hasTransducer, hasGpsAntenna,
    headW, headH, headD, rBase, baseH, pedestalH,
    yokeThick, yokeDepth, yokeClearX, yokeSpanW, yokeCrossY, displayPivotY,
    keypadW, screenBayW, screenBayH, bezelDepth, bezelRecess, bezelRim,
    screenBayX, keypadX, rKnob,
    hoodHingeY, hoodHingeZ, hoodW, hoodLen,
    rTransducer, transducerX, transducerZ,
    antennaX, antennaTopY
  });

  const matBody = makeMat('mat_ff_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_ff_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.14
  });
  const matRubber = makeMat('mat_ff_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ff_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_ff_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeyBtn = makeMat('mat_ff_key_btn', 'secondary_trim', {
    color: pal.keyBtn, roughness: 0.62, metalness: 0.04
  });
  const matGlass = makeMat('mat_ff_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matLed = makeMat('mat_ff_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPowerRed = makeMat('mat_ff_power_led', 'emissive_core', {
    color: '#FF4B4B', roughness: 0.16, metalness: 0.12,
    emissive: '#FF4B4B', emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: '#FF4B4B', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF4B4B', nightEmissiveIntensity: 1.35
  });

  const matScreenDecal = makeCanvasDecal('mat_ff_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#071B36');
    grad.addColorStop(0.68, '#0B2D59');
    grad.addColorStop(1, '#102642');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.18)';
    ctx2d.lineWidth = 2;
    for (let gy = 84; gy < h - 40; gy += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, gy);
      ctx2d.lineTo(w - 58, gy);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#061428';
    ctx2d.fillRect(0, 0, w, 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('14.8m', 16, 38, 120);
    ctx2d.fillStyle = '#FFE066';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('21.4C  200kHz', 150, 36, 200);
    ctx2d.fillStyle = '#4CFF88';
    ctx2d.fillText('GPS OK', w - 122, 36, 108);

    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    ctx2d.lineTo(0, h - 76);
    ctx2d.quadraticCurveTo(w * 0.24, h - 118, w * 0.46, h - 82);
    ctx2d.quadraticCurveTo(w * 0.72, h - 52, w, h - 104);
    ctx2d.lineTo(w, h);
    ctx2d.closePath();
    ctx2d.fillStyle = '#A8551E';
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(0, h - 76);
    ctx2d.quadraticCurveTo(w * 0.24, h - 118, w * 0.46, h - 82);
    ctx2d.quadraticCurveTo(w * 0.72, h - 52, w, h - 104);
    ctx2d.strokeStyle = '#FFAE33';
    ctx2d.lineWidth = 9;
    ctx2d.stroke();

    const arches = [
      { x: 135, y: 158, r: 34, c: '#FF4B4B', d: '6.2m' },
      { x: 248, y: 212, r: 42, c: '#FFE066', d: '9.4m' },
      { x: 345, y: 142, r: 28, c: '#4CFF88', d: '4.8m' },
      { x: 188, y: 256, r: 26, c: '#00E5FF', d: '11.5m' }
    ];
    for (const a of arches) {
      ctx2d.strokeStyle = a.c;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(a.x, a.y + a.r * 0.55, a.r, Math.PI * 1.18, Math.PI * 1.82);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(a.d, a.x - 20, a.y - 6, 62);
    }

    ctx2d.fillStyle = '#AEE6FF';
    ctx2d.font = 'bold 16px monospace';
    const labels = ['0m', '5m', '10m', '15m', '20m'];
    for (let i = 0; i < labels.length; i++) {
      ctx2d.fillText(labels[i], w - 48, 86 + i * 64, 42);
    }
  }, {
    width: 512, height: 384,
    transparent: false,
    roughness: 0.18, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.34,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matRearPlate = makeCanvasDecal('mat_ff_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SONAR PRO-200', 22, 46, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('IPX7 MARINE · 12V DC', 22, 82, w - 44);
  }, { width: 256, height: 112, transparent: false, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marine_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ff_body) matByName.mat_ff_body.color.set(p.body);
    if (matByName.mat_ff_trim) matByName.mat_ff_trim.color.set(p.trim);
    if (matByName.mat_ff_rubber) matByName.mat_ff_rubber.color.set(p.rubber);
    if (matByName.mat_ff_metal) matByName.mat_ff_metal.color.set(p.metal);
    if (matByName.mat_ff_brass) matByName.mat_ff_brass.color.set(p.brass);
    if (matByName.mat_ff_key_btn) matByName.mat_ff_key_btn.color.set(p.keyBtn);
    if (matByName.mat_ff_led) {
      matByName.mat_ff_led.color.set(lHex);
      setDayEmissive(matByName.mat_ff_led, lHex, 0.25);
      setNightEmissive(matByName.mat_ff_led, lHex, 1.45);
    }
    if (matByName.mat_ff_power_led) {
      setDayEmissive(matByName.mat_ff_power_led, '#FF4B4B', 0.22);
      setNightEmissive(matByName.mat_ff_power_led, '#FF4B4B', 1.35);
    }
    if (matByName.mat_ff_screen_decal) {
      setDayEmissive(matByName.mat_ff_screen_decal, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_ff_screen_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Marine Deck Base & Swivel Pedestal
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.65],
    [L.rBase * 0.92, L.baseH], [0, L.baseH]
  ], 24));
  const baseMesh = markNamedPart(makeMesh('ff_deck_base', baseGeo, matTrim));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rBase * 1.03, 0], [L.rBase * 1.03, 0.008 * S], [0, 0.008 * S]
  ], 24);
  const gasketMesh = makeMesh('ff_deck_gasket', gasketGeo, matRubber);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const bolt = makeMesh(`ff_deck_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.78, L.baseH + 0.004 * S, Math.sin(ang) * L.rBase * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.56, 0], [L.rBase * 0.52, L.pedestalH * 0.45],
    [L.rBase * 0.60, L.pedestalH * 0.72], [L.rBase * 0.56, L.pedestalH], [0, L.pedestalH]
  ], 20);
  const pedMesh = markNamedPart(makeMesh('ff_swivel_collar', pedGeo, matRubber));
  pedMesh.position.set(0, L.baseH - 0.004 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // 2. U-Shaped Gimbal Bracket & Side Thumb Knobs
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeSpanW, L.yokeThick, L.yokeDepth, 0.008 * S, 2, smoothVal));
  const crossbarMesh = markNamedPart(makeMesh('ff_gimbal_crossbar', crossbarGeo, matTrim));
  crossbarMesh.position.set(0, L.yokeCrossY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const armH = L.displayPivotY - L.yokeCrossY + 0.036 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThick, armH, L.yokeDepth * 0.88, 0.008 * S, 2, smoothVal));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.044 * S, 0], [0, 0.048 * S]],
    L.yokeDepth * 0.56, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rKnob * 0.62, 0], [L.rKnob, 0.012 * S],
    [L.rKnob, 0.028 * S], [L.rKnob * 0.82, 0.034 * S], [0, 0.034 * S]
  ], 10));
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.44, 0], [L.rKnob * 0.38, 0.008 * S], [0, 0.008 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.yokeSpanW * 0.5 - L.yokeThick * 0.5);
    const arm = markNamedPart(makeMesh(`ff_gimbal_arm_${tag}`, armGeo, matTrim));
    arm.position.set(armX, L.yokeCrossY + armH * 0.5 - 0.006 * S, 0);
    animGroup.add(arm);

    const gusset = makeMesh(`ff_gimbal_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(armX - sx * (L.yokeThick * 0.45), L.yokeCrossY + L.yokeThick * 0.42, 0);
    if (sx > 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);

    makeStrutBetween(
      `ff_gimbal_axle_${tag}`,
      [armX, L.displayPivotY, 0],
      [sx * (L.headW * 0.46), L.displayPivotY, 0],
      0.013 * S,
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );

    const knob = markNamedPart(makeMesh(`ff_gimbal_knob_${tag}`, knobGeo, matRubber));
    knob.position.set(armX + sx * (L.yokeThick * 0.48), L.displayPivotY, 0);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(knob);

    const cap = makeMesh(`ff_knob_cap_${tag}`, knobCapGeo, matBrass);
    cap.position.set(armX + sx * (L.yokeThick * 0.48 + 0.031 * S), L.displayPivotY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);
  }
  armGeo.dispose(); gussetGeo.dispose(); knobGeo.dispose(); knobCapGeo.dispose();

  // 3. Tilting Sonar Display Head Pivot
  const displayPivot = markNamedPart(mountPivotAtLocal('display_pivot', animGroup, [0, L.displayPivotY, 0], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] }
  }));
  const displayOffset = makeOffsetGroup(displayPivot, 'display_tilt_offset', { rot: [-0.12, 0, 0] });

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, smoothVal));
  const headMesh = markNamedPart(makeMesh('ff_display_body', headGeo, matBody));
  displayOffset.add(headMesh);
  headGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.headD + 0.012 * S, 0.012 * S, 2, 2.4));
  let bIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      bIdx++;
      const bumper = makeMesh(`ff_bumper_${bIdx}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.headW * 0.5 - 0.014 * S), sy * (L.headH * 0.5 - 0.014 * S), 0);
      displayOffset.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 4. Front Recessed Sonar LCD Screen & Clear Protective Glass
  const bezelGeo = makeRecessedPanel(L.screenBayW, L.screenBayH, L.bezelDepth, L.bezelRim, L.bezelRecess, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('ff_screen_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(L.screenBayX, 0, L.headD * 0.5 + L.bezelRecess + 0.006 * S - L.bezelDepth * 0.5);
  displayOffset.add(bezelMesh);
  bezelGeo.dispose();

  const innerScreenW = L.screenBayW - L.bezelRim * 2.15;
  const innerScreenH = L.screenBayH - L.bezelRim * 2.15;
  mountSurfaceDecal('ff_sonar_screen', bezelMesh, matScreenDecal, [innerScreenW, innerScreenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.bezelRecess,
    surfaceOffset: 0.003 * S,
    parent: displayOffset
  });

  const glassGeo = makeRoundedBox(innerScreenW + 0.004 * S, innerScreenH + 0.004 * S, 0.004 * S, 0.0012 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('ff_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenBayX, 0, bezelMesh.position.z + L.bezelDepth * 0.5 - 0.004 * S);
  displayOffset.add(glassMesh);
  glassGeo.dispose();

  // 5. Right-Side Tactile Marine Keypad
  const keyPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.keypadW * 0.88, L.screenBayH * 0.94, 0.014 * S, 0.006 * S, 1, 2.5));
  const keyPadMesh = markNamedPart(makeMesh('ff_keypad_pad', keyPadGeo, matRubber));
  keyPadMesh.position.set(L.keypadX, 0, L.headD * 0.5 + 0.004 * S);
  displayOffset.add(keyPadMesh);
  keyPadGeo.dispose();

  const dpadR = Math.min(L.keypadW * 0.34, L.screenBayH * 0.16);
  const dpadArm = dpadR * 0.36;
  const dpadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-dpadArm, dpadR], [dpadArm, dpadR], [dpadArm, dpadArm], [dpadR, dpadArm],
    [dpadR, -dpadArm], [dpadArm, -dpadArm], [dpadArm, -dpadR], [-dpadArm, -dpadR],
    [-dpadArm, -dpadArm], [-dpadR, -dpadArm], [-dpadR, dpadArm], [-dpadArm, dpadArm]
  ], 0.012 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const dpadMesh = markNamedPart(makeMesh('ff_dpad', dpadGeo, matKeyBtn));
  dpadMesh.position.set(L.keypadX, L.screenBayH * 0.12, L.headD * 0.5 + 0.012 * S);
  displayOffset.add(dpadMesh);
  dpadGeo.dispose();

  const okGeo = new THREE.CylinderGeometry(dpadArm * 0.82, dpadArm * 0.9, 0.008 * S, 10);
  const okBtn = makeMesh('ff_dpad_ok', okGeo, matLed, false);
  okBtn.rotation.x = Math.PI * 0.5;
  okBtn.position.set(L.keypadX, L.screenBayH * 0.12, L.headD * 0.5 + 0.018 * S);
  displayOffset.add(okBtn);
  okGeo.dispose();

  const pwrGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.010 * S, 10);
  const pwrBtn = makeMesh('ff_btn_power', pwrGeo, matPowerRed, false);
  pwrBtn.rotation.x = Math.PI * 0.5;
  pwrBtn.position.set(L.keypadX, L.screenBayH * 0.36, L.headD * 0.5 + 0.012 * S);
  displayOffset.add(pwrBtn);
  pwrGeo.dispose();

  const fnBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.keypadW * 0.30, 0.018 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const fnOffsets = [
    [-L.keypadW * 0.19, -L.screenBayH * 0.14],
    [L.keypadW * 0.19, -L.screenBayH * 0.14],
    [-L.keypadW * 0.19, -L.screenBayH * 0.28],
    [L.keypadW * 0.19, -L.screenBayH * 0.28]
  ];
  for (let i = 0; i < fnOffsets.length; i++) {
    const fnBtn = makeMesh(`ff_btn_fn_${i + 1}`, fnBtnGeo, matKeyBtn);
    fnBtn.position.set(L.keypadX + fnOffsets[i][0], fnOffsets[i][1], L.headD * 0.5 + 0.012 * S);
    displayOffset.add(fnBtn);
  }
  fnBtnGeo.dispose();

  // 6. Rear Heat-Sink Fins, Waterproof Ports & Nameplate (Back-3/4 Polish)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.headH * 0.62, 0.016 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 5; i++) {
    const fx = (i - 2) * (L.headW * 0.12);
    const fin = makeMesh(`ff_heatsink_${i + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.headH * 0.08, -L.headD * 0.5 - 0.005 * S);
    displayOffset.add(fin);
  }
  finGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S],
    [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const portRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 6, 12);
  for (const [pIdx, px] of [[1, -L.headW * 0.22], [2, L.headW * 0.22]]) {
    const port = makeMesh(`ff_port_${pIdx}`, portGeo, matRubber);
    port.position.set(px, -L.headH * 0.28, -L.headD * 0.5 + 0.002 * S);
    port.rotation.x = -Math.PI * 0.5;
    displayOffset.add(port);

    const ring = makeMesh(`ff_port_ring_${pIdx}`, portRingGeo, matBrass);
    ring.position.set(px, -L.headH * 0.28, -L.headD * 0.5 - 0.014 * S);
    displayOffset.add(ring);
  }
  portGeo.dispose(); portRingGeo.dispose();

  mountSurfaceDecal('ff_rear_plate', headMesh, matRearPlate, [L.headW * 0.34, L.headH * 0.18], {
    face: '-z',
    offsetUV: [0, -L.headH * 0.28],
    surfaceOffset: 0.004 * S,
    parent: displayOffset
  });

  // 7. Hinged Protective Sun-Hood / Weather Visor (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', displayOffset, [0, L.hoodHingeY, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, 0.016 * S, L.hoodLen, 0.005 * S, 2, smoothVal));
  const hoodTop = markNamedPart(makeMesh('ff_hood_top', hoodTopGeo, matTrim));
  hoodTop.position.set(0, 0.008 * S, L.hoodLen * 0.5);
  lidOffset.add(hoodTop);
  hoodTopGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.hoodLen * 0.96, 0], [L.hoodLen * 0.96, -0.052 * S], [L.hoodLen * 0.28, -0.022 * S], [0, -0.012 * S]],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.042 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`ff_hood_cheek_${tag}`, cheekGeo, matTrim);
    cheek.position.set(sx * (L.hoodW * 0.5 - 0.006 * S), 0.004 * S, 0);
    lidOffset.add(cheek);

    const barrel = makeMesh(`ff_hood_hinge_${tag}`, hingeBarrelGeo, matMetal);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.hoodW * 0.28, 0, 0);
    lidOffset.add(barrel);
  }
  cheekGeo.dispose(); hingeBarrelGeo.dispose();

  // 8. Optional External Sonar Transducer Skimmer & Coiled Cable
  if (L.hasTransducer) {
    const grommetGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.014 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const grommet = makeMesh('ff_cable_grommet', grommetGeo, matRubber);
    grommet.position.set(-L.rBase * 0.62, L.baseH - 0.002 * S, -L.rBase * 0.45);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const transBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTransducer * 1.45, 0.034 * S, L.rTransducer * 2.05, 0.012 * S, 2, 2.25));
    const transBody = markNamedPart(makeMesh('ff_transducer_body', transBodyGeo, matBody));
    transBody.position.set(L.transducerX, 0.017 * S, L.transducerZ);
    animGroup.add(transBody);
    transBodyGeo.dispose();

    const piezoGeo = makeRoundedBox(L.rTransducer * 1.05, 0.010 * S, L.rTransducer * 1.35, 0.003 * S, 1, 2.4);
    const piezo = makeMesh('ff_transducer_piezo', piezoGeo, matLed, false);
    piezo.position.set(L.transducerX, 0.036 * S, L.transducerZ + 0.006 * S);
    animGroup.add(piezo);
    piezoGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.028 * S, 0.005 * S, 1, 2.5));
    const bracket = makeMesh('ff_transducer_bracket', bracketGeo, matMetal);
    bracket.position.set(L.transducerX, 0.044 * S, L.transducerZ - L.rTransducer * 0.72);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const cableGeo = makeTaperedTube([
      [-L.rBase * 0.62, L.baseH + 0.008 * S, -L.rBase * 0.45],
      [L.transducerX * 0.58, L.baseH + 0.032 * S, -L.rBase * 0.68],
      [L.transducerX * 0.96, 0.038 * S, L.transducerZ - L.rTransducer * 0.92],
      [L.transducerX, 0.044 * S, L.transducerZ - L.rTransducer * 0.72]
    ], 0.0085 * S, 18, 8);
    const cable = markNamedPart(makeMesh('ff_transducer_cable', cableGeo, matRubber));
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 9. Optional Asymmetric GPS Mushroom Antenna Dome (Hero Asymmetry)
  if (L.hasGpsAntenna) {
    const stanchionStart = [L.yokeSpanW * 0.5 - L.yokeThick * 0.4, L.yokeCrossY + 0.038 * S, -L.yokeDepth * 0.25];
    const stanchionMid = [L.antennaX, L.yokeCrossY + 0.055 * S, -L.yokeDepth * 0.25];
    const stanchionTop = [L.antennaX, L.antennaTopY - 0.024 * S, -L.yokeDepth * 0.25];

    makeStrutBetween('ff_gps_arm', stanchionStart, stanchionMid, 0.011 * S, matMetal, { embed: 0.010 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween('ff_gps_post', stanchionMid, stanchionTop, 0.010 * S, matMetal, { embed: 0.010 * S, radialSeg: 10, parent: animGroup });

    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.046 * S, 0.012 * S],
      [0.048 * S, 0.024 * S], [0.034 * S, 0.042 * S], [0, 0.046 * S]
    ], 18));
    const dome = markNamedPart(makeMesh('ff_gps_dome', domeGeo, matTrim));
    dome.position.set(L.antennaX, L.antennaTopY - 0.028 * S, -L.yokeDepth * 0.25);
    animGroup.add(dome);
    domeGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0045 * S, 8, 16);
    const ledRing = makeMesh('ff_gps_led_ring', ledRingGeo, matLed, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(L.antennaX, L.antennaTopY - 0.016 * S, -L.yokeDepth * 0.25);
    animGroup.add(ledRing);
    ledRingGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, 0.018 * S, L.hoodLen * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBase + 0.055 * S, 0.01 * S, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fish_finder_main',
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