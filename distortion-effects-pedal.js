// Asset: distortion_effects_pedal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi guitar distortion stompbox with hinged battery-bay treadle, rotary knobs, 1/4" jacks, and LED check indicator.
export const meta = {
  id: 'distortion_effects_pedal',
  name: 'Distortion Effects Pedal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tactile_switch', 'customizable_colorway'],
  sceneTags: ['distortion', 'pedal', 'guitar', 'stompbox', 'audio', 'retro_tech', 'music', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed 9V battery compartment beneath the hinged stomp treadle',
    top_stack: 'Top center of the rubberized stomp treadle pad',
    slot_1: 'Right-side 1/4-inch instrument input jack port',
    slot_2: 'Left-side 1/4-inch amplified output jack port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_orange',
      options: ['classic_orange', 'overdrive_green', 'fuzz_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.46,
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
    hasSideBumpers: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Orange DS-X',
      values: { colorway: 'classic_orange', accentColor: '', pedalWidth: 0.36, knobCount: 3, hasSideBumpers: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Overdrive Mini',
      values: { colorway: 'overdrive_green', accentColor: '', pedalWidth: 0.30, knobCount: 2, hasSideBumpers: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro 4-Knob Fuzz Open',
      values: { colorway: 'fuzz_obsidian', accentColor: '', pedalWidth: 0.46, knobCount: 4, hasSideBumpers: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Stage Engaged Night',
      values: { colorway: 'classic_orange', accentColor: '#FF2E4C', pedalWidth: 0.38, knobCount: 3, hasSideBumpers: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Studio Boutique',
      values: { colorway: 'overdrive_green', accentColor: '#FF9E2C', pedalWidth: 0.42, knobCount: 4, hasSideBumpers: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_tube_amplifier',
    'studio_patch_cable_coil',
    'analog_synth_sequencer',
    'stage_floor_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_orange', 'overdrive_green', 'fuzz_obsidian'], 'classic_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedalWidth = clamp(options.pedalWidth, 0.30, 0.46, 0.36);
  const knobCount = clampInt(options.knobCount, 2, 4, 3);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pedalWidth, knobCount, hasSideBumpers, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_orange:  { chassis: '#E65C1C', rubber: '#282D35', steel: '#BCC6D2', knob: '#23272F', brass: '#D4A24C', batt: '#2F6FD6', led: '#FF2E4C', ink: '#FFF4DC' },
    overdrive_green: { chassis: '#2D8A56', rubber: '#252B31', steel: '#C4CED8', knob: '#1F242B', brass: '#DFB15B', batt: '#C93B4B', led: '#38F57B', ink: '#FFF6E5' },
    fuzz_obsidian:   { chassis: '#343A46', rubber: '#1F232A', steel: '#B4BECB', knob: '#C93B4B', brass: '#E0AE4E', batt: '#D4A24C', led: '#00E5FF', ink: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const bodyW = pedalWidth * S;
  const bodyD = 0.52 * S;
  const footH = 0.016 * S;
  const lowerH = 0.105 * S;
  const rearD = 0.24 * S;
  const frontD = bodyD - rearD;
  const splitZ = -bodyD * 0.5 + rearD;
  const upperDeckH = 0.052 * S;
  const treadleH = 0.032 * S;
  const lidHingeY = footH + lowerH + 0.004 * S;
  const lidHingeZ = splitZ;
  const deckTopY = footH + lowerH + upperDeckH;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, rearD, frontD, splitZ,
    upperDeckH, treadleH, lidHingeY, lidHingeZ, deckTopY,
    knobCount, hasSideBumpers,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_pedal_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.48,
    clearcoat: 0.35, clearcoatRoughness: 0.24, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pedal_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matKnob = makeMat('mat_pedal_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.46, metalness: 0.06, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_pedal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBattery = makeMat('mat_pedal_battery', 'cloth_accent', {
    color: pal.batt, roughness: 0.54, metalness: 0.08
  });
  const matPointer = makeMat('mat_pedal_pointer', 'secondary_trim', {
    color: pal.ink, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_pedal_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_pedal_glass', 'glass_clear', {
    color: '#EEF8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_orange;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pedal_chassis) matByName.mat_pedal_chassis.color.set(p.chassis);
    if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_steel) matByName.mat_pedal_steel.color.set(p.steel);
    if (matByName.mat_pedal_knob) matByName.mat_pedal_knob.color.set(p.knob);
    if (matByName.mat_pedal_brass) matByName.mat_pedal_brass.color.set(p.brass);
    if (matByName.mat_pedal_battery) matByName.mat_pedal_battery.color.set(p.batt);
    if (matByName.mat_pedal_pointer) matByName.mat_pedal_pointer.color.set(p.ink);
    if (matByName.mat_pedal_led) {
      matByName.mat_pedal_led.color.set(gHex);
      setDayEmissive(matByName.mat_pedal_led, gHex, 0.30);
      setNightEmissive(matByName.mat_pedal_led, gHex, 1.65);
    }
  });

  // Base anti-slip rubber sole & 4 corner feet
  const basePadGeo = makeRoundedBox(L.bodyW - 0.016 * S, L.footH * 0.72, L.bodyD - 0.016 * S, 0.008 * S, 2, 2.5);
  const basePad = markNamedPart(makeMesh('pedal_bottom_pad', basePadGeo, matRubber));
  basePad.position.set(0, L.footH * 0.64, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const footGeo = makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Primary die-cast chassis: rear control block + front hollow 9V battery bay
  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerH, L.rearD, 0.014 * S, 2, L.smoothness));
  const rearBlock = markNamedPart(makeMesh('pedal_chassis_rear', rearBlockGeo, matChassis));
  rearBlock.position.set(0, L.footH + L.lowerH * 0.5, -L.bodyD * 0.5 + L.rearD * 0.5);
  animGroup.add(rearBlock);
  rearBlockGeo.dispose();

  const frontBayGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.frontD, 0.026 * S, L.lowerH * 0.72, 0.012 * S, { upAxis: '+y' });
  const frontBay = markNamedPart(makeMesh('pedal_battery_bay', frontBayGeo, matChassis));
  frontBay.position.set(0, L.footH + L.lowerH * 0.5, L.splitZ + L.frontD * 0.5);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  // Stepped upper control deck (recessed top well protects rotary knobs)
  const upperDeckW = L.bodyW - 0.014 * S;
  const upperDeckD = L.rearD - 0.014 * S;
  const upperDeckGeo = makeRecessedPanel(upperDeckW, L.upperDeckH, upperDeckD, 0.020 * S, 0.016 * S, 0.010 * S, { upAxis: '+y' });
  const upperDeck = markNamedPart(makeMesh('pedal_control_deck', upperDeckGeo, matChassis));
  upperDeck.position.set(0, L.footH + L.lowerH + L.upperDeckH * 0.5 - 0.004 * S, -L.bodyD * 0.5 + L.rearD * 0.5);
  animGroup.add(upperDeck);
  upperDeckGeo.dispose();

  // Front LED status strip embedded cleanly in front lip of control deck
  const ledStripGeo = makeRoundedBox(upperDeckW * 0.46, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const ledStrip = makeMesh('pedal_status_strip', ledStripGeo, matLed, false);
  ledStrip.position.set(0, L.footH + L.lowerH + L.upperDeckH * 0.42, L.splitZ - 0.005 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Interior 9V battery, brass terminals, coiled wire, and micro-switch inside recessed bay
  const bayFloorY = L.footH + L.lowerH * 0.28;
  const battW = 0.095 * S;
  const battH = 0.052 * S;
  const battD = 0.062 * S;
  const battZ = L.splitZ + L.frontD * 0.36;
  const battGeo = makeRoundedBox(battW, battH, battD, 0.008 * S, 2, 2.5);
  const battMesh = markNamedPart(makeMesh('pedal_9v_battery', battGeo, matBattery));
  battMesh.position.set(-0.025 * S, bayFloorY + battH * 0.5, battZ);
  animGroup.add(battMesh);
  battGeo.dispose();

  const battCapGeo = makeRoundedBox(0.022 * S, battH * 0.88, battD * 0.88, 0.005 * S, 1, 2.5);
  const battCap = makeMesh('pedal_9v_snap_cap', battCapGeo, matRubber);
  battCap.position.set(-0.025 * S + battW * 0.5 + 0.008 * S, bayFloorY + battH * 0.5, battZ);
  animGroup.add(battCap);
  battCapGeo.dispose();

  const rTerm = 0.007 * S;
  const termGeo = makeLatheProfile([[0, 0], [rTerm, 0], [rTerm, 0.012 * S], [0, 0.012 * S]], 8);
  for (const [ti, tzOff] of [[1, -0.014 * S], [2, 0.014 * S]]) {
    const term = makeMesh(`pedal_batt_term_${ti}`, termGeo, matBrass);
    term.rotation.z = -Math.PI * 0.5;
    term.position.set(-0.025 * S + battW * 0.5 - 0.002 * S, bayFloorY + battH * 0.5, battZ + tzOff);
    animGroup.add(term);
  }
  termGeo.dispose();

  const wireGeo = makeTaperedTube([
    [-0.025 * S + battW * 0.5 + 0.016 * S, bayFloorY + battH * 0.55, battZ],
    [0.068 * S, bayFloorY + 0.044 * S, battZ - 0.025 * S],
    [0.055 * S, bayFloorY + 0.036 * S, L.splitZ + 0.006 * S]
  ], 0.0055 * S, 12, 8);
  const battWire = makeMesh('pedal_batt_wire', wireGeo, matRubber);
  animGroup.add(battWire);
  wireGeo.dispose();

  const rSwitch = 0.018 * S;
  const switchGeo = makeLatheProfile([
    [0, 0], [rSwitch * 1.25, 0], [rSwitch * 1.25, 0.022 * S],
    [rSwitch * 0.72, 0.026 * S], [rSwitch * 0.72, 0.054 * S], [0, 0.054 * S]
  ], 10);
  const innerSwitch = markNamedPart(makeMesh('pedal_internal_switch', switchGeo, matSteel));
  innerSwitch.position.set(0, bayFloorY, L.splitZ + L.frontD * 0.76);
  animGroup.add(innerSwitch);
  switchGeo.dispose();

  // Hinged stompbox treadle (lid_pivot at Z = splitZ <= baseCenter.z, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const hingeBarGeo = makeLatheProfile([
    [0, -L.bodyW * 0.42], [0.013 * S, -L.bodyW * 0.42],
    [0.013 * S, L.bodyW * 0.42], [0, L.bodyW * 0.42]
  ], 10);
  const hingeBar = makeMesh('pedal_hinge_barrel', hingeBarGeo, matSteel);
  hingeBar.rotation.z = -Math.PI * 0.5;
  lidOffset.add(hingeBar);
  hingeBarGeo.dispose();

  const treadleW = L.bodyW - 0.018 * S;
  const treadleD = L.frontD - 0.014 * S;
  const treadleGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadleW, L.treadleH, treadleD, 0.010 * S, 2, L.smoothness));
  const treadleMesh = markNamedPart(makeMesh('pedal_treadle_plate', treadleGeo, matChassis));
  treadleMesh.position.set(0, L.treadleH * 0.5, treadleD * 0.5 + 0.004 * S);
  lidOffset.add(treadleMesh);
  treadleGeo.dispose();

  const padW = treadleW - 0.026 * S;
  const padD = treadleD - 0.036 * S;
  const padH = 0.014 * S;
  const rubberPadGeo = makeRoundedBox(padW, padH, padD, 0.006 * S, 2, 2.5);
  const rubberPad = markNamedPart(makeMesh('pedal_treadle_rubber', rubberPadGeo, matRubber));
  rubberPad.position.set(0, L.treadleH + padH * 0.5 - 0.002 * S, treadleD * 0.5 + 0.004 * S);
  lidOffset.add(rubberPad);
  rubberPadGeo.dispose();

  // Tactile horizontal grip ribs on the stomp treadle
  const ribGeo = makeRoundedBox(padW * 0.86, 0.006 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let ri = 0; ri < 4; ri++) {
    const rz = 0.048 * S + ri * 0.046 * S;
    const rib = makeMesh(`pedal_treadle_rib_${ri + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.treadleH + padH + 0.001 * S, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Iconic knurled front thumbscrew locking the treadle to the chassis
  const rScrew = 0.016 * S;
  const screwGeo = makeLatheProfile([
    [0, 0], [rScrew * 0.55, 0], [rScrew * 0.55, 0.016 * S],
    [rScrew, 0.018 * S], [rScrew, 0.034 * S], [rScrew * 0.82, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const thumbScrew = markNamedPart(makeMesh('pedal_thumbscrew', screwGeo, matSteel));
  thumbScrew.rotation.x = Math.PI * 0.5;
  thumbScrew.position.set(0, L.treadleH * 0.45, treadleD - 0.002 * S);
  lidOffset.add(thumbScrew);
  screwGeo.dispose();

  // Rotary potentiometer knobs on the recessed upper control deck
  const rKnob = L.knobCount >= 4 ? 0.028 * S : 0.034 * S;
  const knobH = 0.042 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.16, 0], [rKnob * 1.14, 0.008 * S],
    [rKnob * 0.96, 0.012 * S], [rKnob * 0.86, knobH - 0.006 * S],
    [rKnob * 0.78, knobH], [0, knobH]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.72, 0], [rKnob * 0.70, 0.005 * S], [0, 0.005 * S]
  ], 12);
  const ptrGeo = makeRoundedBox(0.006 * S, 0.007 * S, rKnob * 0.62, 0.002 * S, 1, 2.5);
  const deckRecessY = L.deckTopY - 0.018 * S;
  const knobZ = -L.bodyD * 0.5 + L.rearD * 0.46;
  const knobSpan = upperDeckW - 0.095 * S;
  const dialAngles = [-0.65, 0.85, -0.25, 0.55];

  for (let ki = 0; ki < L.knobCount; ki++) {
    const frac = L.knobCount === 1 ? 0.5 : ki / (L.knobCount - 1);
    const kx = -knobSpan * 0.5 + frac * knobSpan;
    const dialAng = dialAngles[ki % dialAngles.length];

    const knob = markNamedPart(makeMesh(`pedal_knob_${ki + 1}`, knobGeo, matKnob));
    knob.position.set(kx, deckRecessY, knobZ);
    const cap = makeMesh(`pedal_knob_cap_${ki + 1}`, capGeo, matSteel);
    cap.position.set(kx, deckRecessY + knobH - 0.001 * S, knobZ);
    const ptr = makeMesh(`pedal_knob_ptr_${ki + 1}`, ptrGeo, matPointer);
    ptr.position.set(
      kx + Math.sin(dialAng) * rKnob * 0.34,
      deckRecessY + knobH + 0.003 * S,
      knobZ + Math.cos(dialAng) * rKnob * 0.34
    );
    ptr.rotation.y = dialAng;
    animGroup.add(knob, cap, ptr);
  }
  knobGeo.dispose(); capGeo.dispose(); ptrGeo.dispose();

  // Check LED bezel, glowing diode core, and glass dome
  const ledZ = L.splitZ - 0.044 * S;
  const rLed = 0.014 * S;
  const bezelGeo = makeLatheProfile([
    [0, 0], [rLed * 1.45, 0], [rLed * 1.38, 0.010 * S],
    [rLed * 1.05, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const ledBezel = makeMesh('pedal_led_bezel', bezelGeo, matSteel);
  ledBezel.position.set(0, deckRecessY, ledZ);
  const ledCore = markNamedPart(makeMesh('pedal_check_led', new THREE.SphereGeometry(rLed * 0.76, 10, 8), matLed, false));
  ledCore.position.set(0, deckRecessY + 0.014 * S, ledZ);
  const ledLens = makeMesh('pedal_led_lens', new THREE.SphereGeometry(rLed * 0.96, 12, 8), matGlass, false);
  ledLens.position.set(0, deckRecessY + 0.015 * S, ledZ);
  animGroup.add(ledBezel, ledCore, ledLens);
  bezelGeo.dispose();

  // Side 1/4-inch audio jacks (Input on -X, Output on +X) with hex nuts and brass sleeves
  const hexPts = [];
  const rHex = 0.024 * S;
  for (let hi = 0; hi < 6; hi++) {
    const a = (hi / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const rJack = 0.013 * S;
  const sleeveGeo = makeLatheProfile([
    [0, 0], [rJack * 1.15, 0], [rJack * 1.15, 0.022 * S],
    [rJack * 0.72, 0.022 * S], [rJack * 0.72, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const jackY = L.footH + L.lowerH * 0.56;
  const jackZ = -L.bodyD * 0.5 + L.rearD * 0.52;

  for (const [sgn, tag] of [[-1, 'input'], [1, 'output']]) {
    const nut = markNamedPart(makeMesh(`pedal_jack_nut_${tag}`, hexNutGeo, matSteel));
    nut.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), jackY, jackZ);
    const sleeve = makeMesh(`pedal_jack_sleeve_${tag}`, sleeveGeo, matBrass);
    sleeve.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    sleeve.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), jackY, jackZ);
    animGroup.add(nut, sleeve);
  }
  hexNutGeo.dispose(); sleeveGeo.dispose();

  // Rear (-Z) power jack, clipping-mode toggle switch, and recessed rear detail for back_34 polish
  const rearZ = -L.bodyD * 0.5;
  const dcCollarGeo = makeRoundedBox(0.054 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  const dcCollar = markNamedPart(makeMesh('pedal_dc_jack_housing', dcCollarGeo, matRubber));
  dcCollar.position.set(-L.bodyW * 0.22, jackY, rearZ - 0.004 * S);
  const dcPinGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const dcPin = makeMesh('pedal_dc_jack_barrel', dcPinGeo, matBrass);
  dcPin.rotation.x = -Math.PI * 0.5;
  dcPin.position.set(-L.bodyW * 0.22, jackY, rearZ - 0.002 * S);
  animGroup.add(dcCollar, dcPin);
  dcCollarGeo.dispose(); dcPinGeo.dispose();

  const toggleGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S],
    [0.006 * S, 0.014 * S], [0.009 * S, 0.036 * S], [0, 0.038 * S]
  ], 10);
  const modeToggle = markNamedPart(makeMesh('pedal_clip_toggle', toggleGeo, matSteel));
  modeToggle.rotation.x = -Math.PI * 0.5 + 0.22;
  modeToggle.position.set(L.bodyW * 0.24, jackY, rearZ - 0.002 * S);
  animGroup.add(modeToggle);
  toggleGeo.dispose();

  // Optional side rubber bumpers and steel knob-guard roll bar
  if (L.hasSideBumpers) {
    const bumperGeo = makeRoundedBox(0.026 * S, L.lowerH * 0.72, 0.064 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`pedal_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.footH + L.lowerH * 0.42, sz * (L.bodyD * 0.5 - 0.056 * S));
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();

    const guardHalfX = upperDeckW * 0.44;
    const guardZ = -L.bodyD * 0.5 + 0.024 * S;
    const guardGeo = makeTaperedTube([
      [-guardHalfX, L.deckTopY - 0.012 * S, guardZ],
      [-guardHalfX, L.deckTopY + 0.044 * S, guardZ],
      [-guardHalfX * 0.78, L.deckTopY + 0.052 * S, guardZ],
      [guardHalfX * 0.78, L.deckTopY + 0.052 * S, guardZ],
      [guardHalfX, L.deckTopY + 0.044 * S, guardZ],
      [guardHalfX, L.deckTopY - 0.012 * S, guardZ]
    ], 0.0085 * S, 20, 8);
    const knobGuard = markNamedPart(makeMesh('pedal_knob_guard_bar', guardGeo, matSteel));
    animGroup.add(knobGuard);
    guardGeo.dispose();
  }

  // Canvas decals: top silkscreen graphic, treadle emblem, and rear spec plate
  const matTopDecal = makeCanvasDecal('mat_pedal_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DISTORTION DS-X', w * 0.5, 68, w - 56);
    ctx2d.font = 'bold 26px sans-serif';
    const labels = L.knobCount === 2 ? ['DIST', 'LEVEL']
      : L.knobCount === 3 ? ['TONE', 'DIST', 'LEVEL']
      : ['TONE', 'DIST', 'BOOST', 'LEVEL'];
    for (let i = 0; i < labels.length; i++) {
      const lx = 78 + (labels.length === 1 ? 0 : (i / (labels.length - 1)) * (w - 156));
      ctx2d.fillText(labels[i], lx, h - 28, 108);
    }
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.12 });
  mountSurfaceDecal('pedal_control_silkscreen', upperDeck, matTopDecal, [upperDeckW * 0.86, 0.056 * S], {
    face: '+y',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTreadleDecal = makeCanvasDecal('mat_pedal_treadle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.chassis;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OVERDRIVE', w * 0.5, h * 0.64, w - 44);
  }, { width: 256, height: 96, roughness: 0.74, metalness: 0.06 });
  mountSurfaceDecal('pedal_treadle_badge', rubberPad, matTreadleDecal, [padW * 0.64, 0.048 * S], {
    face: '+y',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const matRearDecal = makeCanvasDecal('mat_pedal_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#BCC6D2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('9V DC CENTER NEG', w * 0.5, 48, w - 32);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('DS-X ANALOG CIRCUIT', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pedal_rear_spec_plate', rearBlock, matRearDecal, [L.bodyW * 0.36, L.lowerH * 0.58], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sockets and collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.03 * S, battZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.treadleH + padH, treadleD * 0.5 + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.022 * S, jackY, jackZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.bodyW * 0.5 + 0.022 * S, jackY, jackZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pedal_body',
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