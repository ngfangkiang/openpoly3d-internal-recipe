// Asset: office_monitor_arm | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Articulated ergonomic gas-spring monitor arm with C-clamp USB-C hub base, dual-arm structure knob, and VESA 100x100 tilt head.
// Rig: hinge_mechanism (zeroed base swivel -> elbow gas-spring pitch/yaw -> VESA tilt head) | Align: bottom-only.

export const meta = {
  id: 'office_monitor_arm',
  name: 'Office Monitor Arm',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_desk', 'articulated_arm', 'vesa_mount', 'cable_management', 'customizable_colorway'],
  sceneTags: ['office', 'monitor_arm', 'workstation', 'ergonomic', 'desk', 'tech', 'vesa', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    monitor_slot: 'Primary VESA 100x100 quick-release mounting face for attaching a display monitor',
    top_stack: 'Top cap of the desk clamp column for mounting a webcam or small desk light bar',
    slot_1: 'Front base USB-C / USB-A passthrough dock for small desk peripherals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'space_aluminum',
      options: ['space_aluminum', 'matte_obsidian', 'ceramic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.60,
      step: 0.04
    },
    armConfig: {
      type: 'select',
      group: 'structure',
      default: 'single_arm',
      options: ['single_arm', 'dual_arm']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Space Aluminum Single Arm',
      values: { colorway: 'space_aluminum', accentColor: '', armReach: 0.48, armConfig: 'single_arm', openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ceramic Desk Arm',
      values: { colorway: 'ceramic_white', accentColor: '', armReach: 0.36, armConfig: 'single_arm', openAmount: 0.10, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Dual-Display Pro Rig',
      values: { colorway: 'matte_obsidian', accentColor: '', armReach: 0.60, armConfig: 'dual_arm', openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Studio Arm',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', armReach: 0.52, armConfig: 'single_arm', openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ceramic Dual-Arm Workstation',
      values: { colorway: 'ceramic_white', accentColor: '#FF9E2C', armReach: 0.44, armConfig: 'dual_arm', openAmount: 0.40, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_standing_desk',
    'ultrawide_office_monitor',
    'mechanical_desk_keyboard',
    'studio_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['space_aluminum', 'matte_obsidian', 'ceramic_white'], 'space_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.36, 0.60, 0.48);
  const armConfig = pick(options.armConfig, ['single_arm', 'dual_arm'], 'single_arm');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, armReach, armConfig, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    space_aluminum: { body: '#C4CDD6', trim: '#3D444E', hardware: '#B8C4D0', rubber: '#262B32', led: '#00E5FF' },
    matte_obsidian: { body: '#353B45', trim: '#22262E', hardware: '#9AA6B4', rubber: '#1C2026', led: '#FF9E2C' },
    ceramic_white:  { body: '#E8EDF2', trim: '#56606E', hardware: '#C6D0DA', rubber: '#333942', led: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.space_aluminum;
  const ledHex = resolveHex(accentColor, pal.led);
  const isDual = armConfig === 'dual_arm';

  const padH = 0.012 * S;
  const plinthH = 0.042 * S;
  const plinthW = (isDual ? 0.168 : 0.136) * S;
  const plinthD = 0.146 * S;
  const plinthTopY = padH + plinthH - 0.003 * S;
  const colH = 0.142 * S;
  const colZ = -0.020 * S;
  const colTopY = plinthTopY - 0.008 * S + colH;
  const reachScaled = armReach * S;
  const lowerLen = reachScaled * 0.48;
  const upperLen = reachScaled * 0.52;

  const L = strictLayout({
    S, isDual, padH, plinthH, plinthW, plinthD, plinthTopY,
    colH, colZ, colTopY, rCol: 0.027 * S,
    yokeHalfX: 0.056 * S,
    lowerLen, upperLen,
    rKnuckle: 0.024 * S,
    vesaSize: 0.116 * S,
    vesaThick: 0.012 * S
  });

  const sm = clamp(roleProfile.smoothness, 2.2, 2.7, 2.55);

  const matBody = makeMat('mat_arm_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_arm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.10,
    microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_arm_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_arm_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_arm_glass', 'glass_clear', {
    color: '#9ED8F5', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_arm_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVesaDecal = makeCanvasDecal('mat_vesa_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#566272';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.moveTo(22, h * 0.5);
    ctx2d.lineTo(w - 22, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VESA 100', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX 9 KG', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });

  const matTensionDecal = makeCanvasDecal('mat_tension_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, -Math.PI * 0.75, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('+', cx + w * 0.16, cy + 16, w * 0.28);
    ctx2d.fillText('-', cx - w * 0.16, cy + 16, w * 0.28);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.18, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.space_aluminum;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_arm_body) matByName.mat_arm_body.color.set(p.body);
    if (matByName.mat_arm_trim) matByName.mat_arm_trim.color.set(p.trim);
    if (matByName.mat_arm_hardware) matByName.mat_arm_hardware.color.set(p.hardware);
    if (matByName.mat_arm_rubber) matByName.mat_arm_rubber.color.set(p.rubber);
    if (matByName.mat_arm_led) {
      matByName.mat_arm_led.color.set(gHex);
      setDayEmissive(matByName.mat_arm_led, gHex, 0.22);
      setNightEmissive(matByName.mat_arm_led, gHex, 1.45);
    }
  });

  // ---- 1. Weighted Desk Clamp Base, Rear C-Bracket & Front USB-C Hub ----
  const padGeo = makeRoundedBox(L.plinthW + 0.008 * S, L.padH, L.plinthD + 0.008 * S, 0.005 * S, 1, sm);
  const padMesh = markNamedPart(makeMesh('base_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, sm));
  const plinthMesh = markNamedPart(makeMesh('base_clamp_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.003 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hubBayGeo = makeRecessedPanel(L.plinthW * 0.64, 0.024 * S, 0.022 * S, 0.005 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' });
  const hubBay = markNamedPart(makeMesh('base_usb_hub_bay', hubBayGeo, matTrim));
  hubBay.position.set(0, L.padH + L.plinthH * 0.46, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(hubBay);
  hubBayGeo.dispose();

  const usbSlotGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (const [idx, ux] of [[-0.022 * S], [0.006 * S]].map((v, i) => [i + 1, v[0]])) {
    const port = makeMesh(`base_usb_port_${idx}`, usbSlotGeo, matRubber);
    port.position.set(ux, L.padH + L.plinthH * 0.46, L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(port);
  }
  usbSlotGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.020 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const baseLed = markNamedPart(makeMesh('base_power_led', ledBarGeo, matLed, false));
  baseLed.position.set(0.032 * S, L.padH + L.plinthH * 0.46, L.plinthD * 0.5 + 0.010 * S);
  animGroup.add(baseLed);
  ledBarGeo.dispose();

  // Rear C-clamp bracket spine + knurled tightening wheel (rich back_34 silhouette, grounded >= 0.010*S)
  const clampSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.62, 0.072 * S, 0.030 * S, 0.008 * S, 2, sm));
  const clampSpine = markNamedPart(makeMesh('base_rear_clamp_spine', clampSpineGeo, matTrim));
  clampSpine.position.set(0, 0.014 * S + 0.036 * S, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(clampSpine);
  clampSpineGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.006 * S], [0.020 * S, 0.016 * S],
    [0.012 * S, 0.020 * S], [0.008 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const clampKnob = markNamedPart(makeMesh('base_clamp_handwheel', knobGeo, matHardware));
  clampKnob.rotation.x = Math.PI * 0.5;
  clampKnob.position.set(0, 0.034 * S, -L.plinthD * 0.5 - 0.036 * S);
  animGroup.add(clampKnob);
  knobGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]], 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`base_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
    bolt.rotation.x = -Math.PI * 0.5;
    bolt.position.set(sx * L.plinthW * 0.20, 0.068 * S, -L.plinthD * 0.5 - 0.018 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Vertical riser column + locking collar + rear cable pass-through loop
  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.28, 0], [L.rCol * 1.24, 0.018 * S], [L.rCol, 0.026 * S],
    [L.rCol, L.colH - 0.010 * S], [L.rCol * 0.90, L.colH], [0, L.colH]
  ], 16);
  const colMesh = markNamedPart(makeMesh('base_riser_column', colGeo, matBody));
  colMesh.position.set(0, L.plinthTopY - 0.008 * S, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.18, 0], [L.rCol * 1.18, 0.022 * S], [L.rCol * 1.05, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const collarMesh = makeMesh('base_column_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.plinthTopY + L.colH * 0.42, L.colZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const rearClip = makeMesh('base_cable_clip', clipGeo, matRubber);
  rearClip.position.set(0, L.plinthTopY + L.colH * 0.48, L.colZ - L.rCol - 0.008 * S);
  animGroup.add(rearClip);
  clipGeo.dispose();

  if (L.isDual) {
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfX * 2 + 0.048 * S, 0.036 * S, 0.056 * S, 0.012 * S, 2, sm));
    const yokeMesh = markNamedPart(makeMesh('dual_arm_splitter_yoke', yokeGeo, matTrim));
    yokeMesh.position.set(0, L.colTopY - 0.012 * S, L.colZ);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();
  }

  // ---- 2. Articulated Arm Chain Builder (Nested Parent -> Child Zeroed Pivots) ----
  const vesaPts = [
    [-L.vesaSize * 0.5, L.vesaSize * 0.34], [-L.vesaSize * 0.34, L.vesaSize * 0.5],
    [L.vesaSize * 0.34, L.vesaSize * 0.5],  [L.vesaSize * 0.5, L.vesaSize * 0.34],
    [L.vesaSize * 0.5, -L.vesaSize * 0.34], [L.vesaSize * 0.34, -L.vesaSize * 0.5],
    [-L.vesaSize * 0.34, -L.vesaSize * 0.5],[-L.vesaSize * 0.5, -L.vesaSize * 0.34]
  ];
  const vesaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vesaPts, L.vesaThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const screwGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.006 * S], [0.004 * S, 0.008 * S],
    [0.004 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const knuckleGeo = makeLatheProfile([
    [0, 0], [L.rKnuckle * 0.92, 0], [L.rKnuckle, 0.006 * S], [L.rKnuckle, 0.048 * S],
    [L.rKnuckle * 0.88, 0.054 * S], [0, 0.054 * S]
  ], 16);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rKnuckle * 0.82, 0], [L.rKnuckle * 0.82, 0.007 * S], [L.rKnuckle * 0.68, 0.010 * S], [0, 0.010 * S]
  ], 16);

  const buildArmBranch = (tag, mountX, sgn) => {
    const pfx = tag ? `arm_${tag}` : 'arm';
    const vesaPfx = tag ? `vesa_${tag}` : 'vesa';

    const baseYaw = L.isDual ? sgn * (0.50 + openAmount * 0.28) : (openAmount - 0.35) * 0.48;
    const elbowYaw = L.isDual ? -sgn * (0.44 + openAmount * 0.18) : -(openAmount - 0.35) * 0.55;
    const upperPitch = -(0.16 + openAmount * 0.42);
    const headYaw = L.isDual ? -sgn * 0.16 : 0;

    // Joint 1: Base Swivel Pivot
    const basePivot = markNamedPart(mountPivotAtLocal(`${pfx}_base_pivot`, animGroup, [mountX, L.colTopY - 0.002 * S, L.colZ], {
      role: 'arm_swivel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-135, 135] },
      defaultOpenRatio: openAmount
    }));
    const baseOff = makeOffsetGroup(basePivot, `${pfx}_base_offset`, { rot: [0, baseYaw, 0] });

    const baseKnuckle = makeMesh(`${pfx}_base_knuckle`, knuckleGeo, matBody);
    baseKnuckle.position.set(0, -0.008 * S, 0);
    const baseCap = makeMesh(`${pfx}_base_cap`, capGeo, matTrim);
    baseCap.position.set(0, 0.044 * S, 0);
    baseOff.add(baseKnuckle, baseCap);

    const lowerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, L.lowerLen + 0.020 * S, 0.010 * S, 2, sm));
    const lowerBeam = markNamedPart(makeMesh(`${pfx}_lower_beam`, lowerBeamGeo, matBody));
    lowerBeam.position.set(0, 0.018 * S, L.lowerLen * 0.5);
    baseOff.add(lowerBeam);
    lowerBeamGeo.dispose();

    const lowerCoverGeo = makeRoundedBox(0.034 * S, 0.016 * S, L.lowerLen * 0.68, 0.006 * S, 1, sm);
    const lowerCover = makeMesh(`${pfx}_lower_cable_cover`, lowerCoverGeo, matTrim);
    lowerCover.position.set(0, -0.002 * S, L.lowerLen * 0.5);
    baseOff.add(lowerCover);
    lowerCoverGeo.dispose();

    const elbowBarrel = makeMesh(`${pfx}_elbow_barrel`, knuckleGeo, matBody);
    elbowBarrel.position.set(0, -0.002 * S, L.lowerLen);
    baseOff.add(elbowBarrel);

    // Joint 2: Elbow Gas-Spring Pivot
    const elbowPivot = markNamedPart(mountPivotAtLocal(`${pfx}_elbow_pivot`, baseOff, [0, 0.048 * S, L.lowerLen], {
      role: 'gas_spring_arm',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y'],
      limitsDeg: { x: [-48, 30], y: [-140, 140] },
      defaultOpenRatio: openAmount
    }));
    const elbowOff = makeOffsetGroup(elbowPivot, `${pfx}_elbow_offset`, { rot: [upperPitch, elbowYaw, 0] });

    const elbowForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.056 * S, 0.012 * S, 2, sm));
    const elbowFork = makeMesh(`${pfx}_elbow_fork`, elbowForkGeo, matTrim);
    elbowFork.position.set(0, 0.004 * S, 0.004 * S);
    elbowOff.add(elbowFork);
    elbowForkGeo.dispose();

    // Circular tension gauge bezel + glass lens + circle-clipped decal on +X outer face
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.007 * S], [0, 0.007 * S]], 16);
    const dialBezel = makeMesh(`${pfx}_tension_bezel`, dialBezelGeo, matHardware);
    dialBezel.rotation.z = -Math.PI * 0.5;
    dialBezel.position.set(0.022 * S, 0.004 * S, 0.004 * S);
    elbowOff.add(dialBezel);
    mountSurfaceDecal(`${pfx}_tension_dial`, dialBezel, matTensionDecal, [0.028 * S, 0.028 * S], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: elbowOff
    });
    const dialLensGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.014 * S, 0.003 * S], [0, 0.003 * S]], 14);
    const dialLens = makeMesh(`${pfx}_tension_lens`, dialLensGeo, matGlass, false);
    dialLens.rotation.z = -Math.PI * 0.5;
    dialLens.position.set(0.0295 * S, 0.004 * S, 0.004 * S);
    elbowOff.add(dialLens);
    dialBezelGeo.dispose();
    dialLensGeo.dispose();

    const upperShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, L.upperLen + 0.012 * S, 0.011 * S, 2, sm));
    const upperShell = markNamedPart(makeMesh(`${pfx}_upper_arm_shell`, upperShellGeo, matBody));
    upperShell.position.set(0, 0.010 * S, L.upperLen * 0.5);
    elbowOff.add(upperShell);
    upperShellGeo.dispose();

    // Exposed underside hydraulic gas-spring cylinder + chrome piston rod
    makeStrutBetween(`${pfx}_gas_cylinder`, [0, -0.013 * S, 0.018 * S], [0, -0.013 * S, L.upperLen * 0.62], 0.010 * S, matTrim, {
      parent: elbowOff, embed: 0.008 * S
    });
    makeStrutBetween(`${pfx}_gas_rod`, [0, -0.013 * S, L.upperLen * 0.58], [0, -0.013 * S, L.upperLen - 0.010 * S], 0.0055 * S, matHardware, {
      parent: elbowOff, embed: 0.008 * S
    });

    const upperClipGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    const upperClip = makeMesh(`${pfx}_upper_cable_clip`, upperClipGeo, matRubber);
    upperClip.position.set(0, -0.020 * S, L.upperLen * 0.42);
    elbowOff.add(upperClip);
    upperClipGeo.dispose();

    const wristGeo = makeRoundedBox(0.040 * S, 0.042 * S, 0.040 * S, 0.012 * S, 2, sm);
    const wristMesh = makeMesh(`${pfx}_wrist_joint`, wristGeo, matTrim);
    wristMesh.position.set(0, 0.008 * S, L.upperLen);
    elbowOff.add(wristMesh);
    wristGeo.dispose();

    // Joint 3: VESA Tilt & Rotate Head Pivot
    const vesaPivot = markNamedPart(mountPivotAtLocal(`${vesaPfx}_head_pivot`, elbowOff, [0, 0.008 * S, L.upperLen + 0.016 * S], {
      role: 'vesa_tilt_head',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-35, 75], y: [-90, 90], z: [-90, 90] },
      defaultOpenRatio: openAmount
    }));
    const vesaOff = makeOffsetGroup(vesaPivot, `${vesaPfx}_head_offset`, { rot: [-upperPitch * 0.90, headYaw, 0] });

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.036 * S, 0.009 * S, 2, sm));
    const yokeMesh = makeMesh(`${vesaPfx}_tilt_yoke`, yokeGeo, matTrim);
    yokeMesh.position.set(0, 0, 0.014 * S);
    vesaOff.add(yokeMesh);
    yokeGeo.dispose();

    const vesaPlate = markNamedPart(makeMesh(`${vesaPfx}_vesa_plate`, vesaGeo, matBody));
    vesaPlate.position.set(0, 0, 0.032 * S);
    vesaOff.add(vesaPlate);

    mountSurfaceDecal(`${vesaPfx}_vesa_spec_decal`, vesaPlate, matVesaDecal, [0.068 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: vesaOff
    });

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const screw = makeMesh(`${vesaPfx}_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matHardware);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx * 0.040 * S, sy * 0.040 * S, 0.036 * S);
        vesaOff.add(screw);
      }
    }

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5));
    const latch = makeMesh(`${vesaPfx}_quick_latch`, latchGeo, matTrim);
    latch.position.set(0, L.vesaSize * 0.5 + 0.006 * S, 0.030 * S);
    vesaOff.add(latch);
    latchGeo.dispose();

    const lockLedGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
    const lockLed = makeMesh(`${vesaPfx}_lock_led`, lockLedGeo, matLed, false);
    lockLed.position.set(0, L.vesaSize * 0.5 + 0.006 * S, 0.038 * S);
    vesaOff.add(lockLed);
    lockLedGeo.dispose();

    addAutoCollider(baseOff, { name: `col_${pfx}_arm`, type: 'box', parentNode: baseOff, layer: 'mechanism' });
    addAutoCollider(vesaOff, { name: `col_${vesaPfx}_head`, type: 'box', parentNode: vesaOff, layer: 'mechanism' });

    return vesaOff;
  };

  if (L.isDual) {
    const vesaOffL = buildArmBranch('l', L.yokeHalfX, 1);
    const vesaOffR = buildArmBranch('r', -L.yokeHalfX, -1);
    addSocket('monitor_slot', vesaOffL, [0, 0, 0.044 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot_2', vesaOffR, [0, 0, 0.044 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  } else {
    const vesaOff = buildArmBranch('', 0, 1);
    addSocket('monitor_slot', vesaOff, [0, 0, 0.044 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  }

  vesaGeo.dispose();
  screwGeo.dispose();
  knuckleGeo.dispose();
  capGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.colTopY + 0.012 * S, L.colZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
  addSocket('slot_1', animGroup, [0, L.padH + L.plinthH * 0.46, L.plinthD * 0.5 + 0.016 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider([padMesh, plinthMesh, colMesh], {
    name: 'col_clamp_base',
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