// Asset: rfid_card_reader | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized RFID access card reader with hinged weather hood, optional 3x4 PIN keypad, and bottom drip-loop conduit.

export const meta = {
  id: 'rfid_card_reader',
  name: 'RFID Card Reader',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['rfid', 'card_reader', 'access_control', 'security', 'keypad', 'trigger', 'terminal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front RFID induction scan zone for keycard tap alignment or scan VFX',
    top_stack: 'Outer top face of hinged weather shield for status signifier attachment',
    slot_1: 'Upper status LED bezel anchor for access-granted or denied VFX pulses'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_tech',
      options: ['obsidian_tech', 'arctic_clean', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.40,
      step: 0.05
    },
    hasKeypad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConduit: {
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
      label: 'Obsidian Access Terminal',
      values: { colorway: 'obsidian_tech', accentColor: '', scale: 1.0, hasKeypad: true, hasConduit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Wall Reader',
      values: { colorway: 'arctic_clean', accentColor: '', scale: 0.80, hasKeypad: false, hasConduit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Industrial Checkpoint',
      values: { colorway: 'industrial_amber', accentColor: '', scale: 1.35, hasKeypad: true, hasConduit: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Access Granted',
      values: { colorway: 'obsidian_tech', accentColor: '#28E070', scale: 1.05, hasKeypad: true, hasConduit: false, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Conduit Tap-Only Reader',
      values: { colorway: 'arctic_clean', accentColor: '#FF3B5C', scale: 0.95, hasKeypad: false, hasConduit: true, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'rfid_security_keycard',
    'electric_magnetic_door_lock',
    'wall_emergency_exit_button',
    'security_turnstile_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_tech', 'arctic_clean', 'industrial_amber'], 'obsidian_tech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);
  const hasKeypad = options.hasKeypad !== undefined ? Boolean(options.hasKeypad) : true;
  const hasConduit = options.hasConduit !== undefined ? Boolean(options.hasConduit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasKeypad, hasConduit, openAmount, nightMode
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
    obsidian_tech:    { body: '#363D47', trim: '#232830', metal: '#B8C4D0', pad: '#1B2028', key: '#5A6472', led: '#00E5FF', glass: '#8FD3F4' },
    arctic_clean:     { body: '#E6ECF2', trim: '#46505E', metal: '#A6B4C4', pad: '#222832', key: '#8C98A8', led: '#2F80ED', glass: '#B5E4FA' },
    industrial_amber: { body: '#C88428', trim: '#2B3038', metal: '#9AA4AE', pad: '#1D2229', key: '#4F5762', led: '#FF9E2C', glass: '#B8D4E0' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_tech;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = 0.24 * S;
  const bodyH = (hasKeypad ? 0.38 : 0.255) * S;
  const bodyD = 0.062 * S;
  const plateW = bodyW + 0.036 * S;
  const plateH = bodyH + 0.036 * S;
  const plateD = 0.014 * S;
  const gasketD = 0.012 * S;
  const chassisZ = plateD + gasketD + bodyD * 0.5 - 0.006 * S;
  const frontZ = plateD + gasketD + bodyD - 0.006 * S;
  const recessDepth = 0.014 * S;
  const recessFloorZ = frontZ - recessDepth;
  const scanW = bodyW * 0.72;
  const scanH = 0.125 * S;
  const ledY = bodyH * 0.5 - 0.034 * S;
  const scanY = hasKeypad ? (bodyH * 0.5 - 0.126 * S) : (bodyH * 0.5 - 0.118 * S);
  const buzzerY = scanY - scanH * 0.5 - 0.022 * S;
  const keypadW = bodyW * 0.72;
  const keypadH = 0.122 * S;
  const keypadY = -bodyH * 0.5 + 0.082 * S;
  const lidHingeY = bodyH * 0.5 + 0.016 * S;
  const lidHingeZ = plateD + gasketD + bodyD * 0.36;
  const hoodDepth = (frontZ - lidHingeZ) + 0.044 * S;
  const hoodW = bodyW + 0.028 * S;
  const hoodH = bodyH + 0.024 * S;
  const hoodTopLocalY = 0.012 * S;
  const rBolt = 0.009 * S;
  const rPipe = 0.014 * S;
  const rBarrel = 0.010 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plateW, plateH, plateD, gasketD,
    chassisZ, frontZ, recessDepth, recessFloorZ,
    scanW, scanH, ledY, scanY, buzzerY,
    keypadW, keypadH, keypadY,
    lidHingeY, lidHingeZ, hoodDepth, hoodW, hoodH, hoodTopLocalY,
    rBolt, rPipe, rBarrel,
    hasKeypad, hasConduit,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_reader_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_reader_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_reader_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPad = makeMat('mat_reader_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.34, metalness: 0.12
  });
  const matKey = makeMat('mat_reader_key', 'metal_hardware', {
    color: pal.key, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_reader_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScanDecal = makeCanvasDecal('mat_reader_scan_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141921';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B485A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    const cx = w * 0.44;
    const cy = h * 0.44;
    ctx2d.strokeStyle = '#D8E6F2';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(cx - 72, cy - 48, 96, 96);
    ctx2d.fillStyle = '#2B3646';
    ctx2d.fillRect(cx - 58, cy - 28, 32, 22);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineCap = 'round';
    for (const [idx, rad] of [48, 82, 116].entries()) {
      ctx2d.lineWidth = 12 - idx * 1.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + 22, cy, rad, -0.62, 0.62);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAP RFID CARD', w * 0.5, h * 0.80, w - 72);
  }, {
    width: 512, height: 384, roughness: 0.28, metalness: 0.12,
    transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_reader_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2EAF2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RF-13.56MHz IP65', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('12V DC  ACCESS CTRL', w * 0.5, h * 0.70, w - 40);
  }, { width: 320, height: 140, roughness: 0.42, metalness: 0.24, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_tech;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_reader_body) matByName.mat_reader_body.color.set(p.body);
    if (matByName.mat_reader_trim) matByName.mat_reader_trim.color.set(p.trim);
    if (matByName.mat_reader_metal) matByName.mat_reader_metal.color.set(p.metal);
    if (matByName.mat_reader_pad) matByName.mat_reader_pad.color.set(p.pad);
    if (matByName.mat_reader_key) matByName.mat_reader_key.color.set(p.key);
    if (matByName.mat_reader_glass) matByName.mat_reader_glass.color.set(p.glass);
    if (matByName.mat_reader_led) {
      matByName.mat_reader_led.color.set(lHex);
      setDayEmissive(matByName.mat_reader_led, lHex, 0.32);
      setNightEmissive(matByName.mat_reader_led, lHex, 1.55);
    }
    if (matByName.mat_reader_scan_decal) {
      setDayEmissive(matByName.mat_reader_scan_decal, lHex, 0.12);
      setNightEmissive(matByName.mat_reader_scan_decal, lHex, 0.65);
    }
  });

  // --- Primary Massing: Wall Backplate, Rubber Shock Gasket & Recessed Chassis ---
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, L.smoothness));
  const plateMesh = markNamedPart(makeMesh('reader_backplate', plateGeo, matMetal));
  plateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.1, 0.010 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const [bIdx, [bx, by]] of [
    [-L.plateW * 0.5 + 0.014 * S,  L.plateH * 0.5 - 0.014 * S],
    [ L.plateW * 0.5 - 0.014 * S,  L.plateH * 0.5 - 0.014 * S],
    [-L.plateW * 0.5 + 0.014 * S, -L.plateH * 0.5 + 0.014 * S],
    [ L.plateW * 0.5 - 0.014 * S, -L.plateH * 0.5 + 0.014 * S]
  ].entries()) {
    const bolt = makeMesh(`backplate_bolt_${bIdx + 1}`, boltGeo, matTrim);
    bolt.position.set(bx, by, L.plateD + 0.002 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const rearGasketGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.007 * S], [0.022 * S, 0.007 * S], [0, 0.007 * S]
  ], 14);
  rearGasketGeo.rotateX(Math.PI / 2);
  const rearGasket = makeMesh('rear_gasket_ring', rearGasketGeo, matTrim);
  rearGasket.position.set(0, -L.bodyH * 0.14, 0.002 * S);
  animGroup.add(rearGasket);
  rearGasketGeo.dispose();

  mountSurfaceDecal('reader_spec_decal', plateMesh, matSpecDecal, [L.plateW * 0.52, 0.068 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.16],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gasketGeo = makeRoundedBox(L.bodyW + 0.012 * S, L.bodyH + 0.012 * S, L.gasketD, 0.016 * S, 2, L.smoothness);
  const gasketMesh = markNamedPart(makeMesh('reader_gasket', gasketGeo, matTrim));
  gasketMesh.position.set(0, 0, L.plateD + L.gasketD * 0.5 - 0.003 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const chassisGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, L.recessDepth, 0.012 * S, { face: '+z' })
  );
  const chassisMesh = markNamedPart(makeMesh('reader_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, 0, L.chassisZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.78, L.bodyD * 0.62, 0.005 * S, 1, 2.6));
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const rail = makeMesh(`side_rail_${tag}`, railGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), 0, L.chassisZ - 0.002 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // --- Secondary Details: Upper Status LED Bar, RFID Induction Scan Pad & Audio Buzzer ---
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scanW, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const ledBezel = markNamedPart(makeMesh('status_led_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(0, L.ledY, L.recessFloorZ + 0.007 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.scanW * 0.78, 0.013 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('status_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.ledY, L.recessFloorZ + 0.014 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const ledCapGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const cap = makeMesh(`status_led_cap_${tag}`, ledCapGeo, matMetal);
    cap.position.set(sx * (L.scanW * 0.43), L.ledY, L.recessFloorZ + 0.012 * S);
    animGroup.add(cap);
  }
  ledCapGeo.dispose();

  const scanRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scanW + 0.012 * S, L.scanH + 0.012 * S, 0.010 * S, 0.010 * S, 2, 2.4));
  const scanRim = makeMesh('rfid_scan_rim', scanRimGeo, matMetal);
  scanRim.position.set(0, L.scanY, L.recessFloorZ + 0.004 * S);
  animGroup.add(scanRim);
  scanRimGeo.dispose();

  const scanPadGeo = makeRoundedBox(L.scanW, L.scanH, 0.012 * S, 0.008 * S, 2, 2.4);
  const scanPad = markNamedPart(makeMesh('rfid_scan_pad', scanPadGeo, matPad));
  scanPad.position.set(0, L.scanY, L.recessFloorZ + 0.010 * S);
  animGroup.add(scanPad);
  scanPadGeo.dispose();

  mountSurfaceDecal('rfid_scan_decal', scanPad, matScanDecal, [L.scanW * 0.88, L.scanH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const buzzerPlateGeo = makeRoundedBox(L.scanW * 0.88, 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.5);
  const buzzerPlate = makeMesh('buzzer_grille_plate', buzzerPlateGeo, matMetal);
  buzzerPlate.position.set(0, L.buzzerY, L.recessFloorZ + 0.004 * S);
  animGroup.add(buzzerPlate);
  buzzerPlateGeo.dispose();

  const slotGeo = makeRoundedBox(L.scanW * 0.18, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const [sIdx, sx] of [-0.26, 0, 0.26].entries()) {
    const slot = makeMesh(`buzzer_slot_${sIdx + 1}`, slotGeo, matTrim);
    slot.position.set(sx * L.scanW, L.buzzerY, L.recessFloorZ + 0.008 * S);
    animGroup.add(slot);
  }
  slotGeo.dispose();

  // --- Optional Structure 1: Tactile 3x4 PIN Keypad Module ---
  if (L.hasKeypad) {
    const kpBezelGeo = makeRoundedBox(L.keypadW + 0.010 * S, L.keypadH + 0.010 * S, 0.010 * S, 0.008 * S, 1, 2.5);
    const kpBezel = markNamedPart(makeMesh('keypad_bezel', kpBezelGeo, matTrim));
    kpBezel.position.set(0, L.keypadY, L.recessFloorZ + 0.005 * S);
    animGroup.add(kpBezel);
    kpBezelGeo.dispose();

    const keyW = (L.keypadW - 0.024 * S) / 3;
    const keyH = (L.keypadH - 0.028 * S) / 4;
    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW * 0.84, keyH * 0.78, 0.011 * S, 0.004 * S, 1, 2.5));
    let keyIdx = 1;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const kx = (col - 1) * (keyW + 0.006 * S);
        const ky = L.keypadY + (1.5 - row) * (keyH + 0.004 * S);
        const isActionKey = row === 3 && (col === 0 || col === 2);
        const keyMesh = makeMesh(`keypad_key_${keyIdx}`, keyGeo, isActionKey ? matMetal : matKey);
        keyMesh.position.set(kx, ky, L.recessFloorZ + 0.011 * S);
        animGroup.add(keyMesh);
        keyIdx += 1;
      }
    }
    keyGeo.dispose();
  }

  // --- Optional Structure 2: Bottom Drip-Loop Armored Conduit (Zero Hood Clip) ---
  if (L.hasConduit) {
    const glandGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rPipe * 1.38, -0.022 * S], [L.rPipe * 1.45, -0.010 * S],
      [L.rPipe * 1.32, 0.002 * S], [L.rPipe * 1.50, 0.006 * S], [L.rPipe * 1.50, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const gland = markNamedPart(makeMesh('conduit_gland', glandGeo, matMetal));
    gland.position.set(0, -L.bodyH * 0.5 - 0.002 * S, L.chassisZ);
    animGroup.add(gland);
    glandGeo.dispose();

    const pipePts = [
      [0, -L.bodyH * 0.5 - 0.010 * S, L.chassisZ],
      [0, -L.bodyH * 0.5 - 0.068 * S, L.chassisZ],
      [0, -L.bodyH * 0.5 - 0.102 * S, L.chassisZ * 0.62],
      [0, -L.bodyH * 0.5 - 0.106 * S, 0.008 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 14, 10, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('conduit_pipe', pipeGeo, matMetal));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPipe * 3.2, 0.018 * S, L.rPipe * 2.5, 0.004 * S, 1, 2.5));
    const clampMesh = makeMesh('conduit_clamp', clampGeo, matTrim);
    clampMesh.position.set(0, -L.bodyH * 0.5 - 0.056 * S, L.chassisZ);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const flangeGeo = makeLatheProfile([
      [0, 0], [L.rPipe * 2.2, 0], [L.rPipe * 2.2, 0.010 * S],
      [L.rPipe * 1.55, 0.014 * S], [L.rPipe * 1.55, 0.022 * S], [0, 0.022 * S]
    ], 14);
    flangeGeo.rotateX(Math.PI / 2);
    const flangeMesh = makeMesh('conduit_wall_flange', flangeGeo, matMetal);
    flangeMesh.position.set(0, -L.bodyH * 0.5 - 0.106 * S, 0.002 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const collarGeo = makeRoundedBox(L.rPipe * 2.6, 0.012 * S, L.rPipe * 2.6, 0.003 * S, 1, 2.4);
    const collarMesh = makeMesh('conduit_collar_ring', collarGeo, matTrim);
    collarMesh.position.set(0, -L.bodyH * 0.5 - 0.026 * S, L.chassisZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();
  }

  // --- Articulated Hinge Mechanism: Protective Weatherproof Flip-Up Hood ---
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bodyW * 0.34), L.bodyH * 0.5 + 0.008 * S, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'weather_hood_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const barrelGeo = new THREE.CylinderGeometry(L.rBarrel, L.rBarrel, L.bodyW * 0.86, 12);
  barrelGeo.rotateZ(Math.PI / 2);
  const barrelMesh = makeMesh('lid_hinge_barrel', barrelGeo, matMetal);
  lidOffset.add(barrelMesh);
  barrelGeo.dispose();

  const armLen = L.hoodDepth * 0.92;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, armLen, 0.004 * S, 1, 2.5));
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const arm = makeMesh(`lid_hinge_arm_${tag}`, armGeo, matMetal);
    arm.position.set(sx * (L.bodyW * 0.24), 0.004 * S, armLen * 0.5);
    lidOffset.add(arm);
  }
  armGeo.dispose();

  const hoodWallT = 0.008 * S;
  const hoodTopGeo = makeRoundedBox(L.hoodW, hoodWallT, L.hoodDepth, 0.003 * S, 1, 2.4);
  const hoodTop = markNamedPart(makeMesh('lid_hood_top', hoodTopGeo, matGlass, false));
  hoodTop.position.set(0, L.hoodTopLocalY, L.hoodDepth * 0.5);
  lidOffset.add(hoodTop);
  hoodTopGeo.dispose();

  const hoodFrontGeo = makeRoundedBox(L.hoodW, L.hoodH, hoodWallT, 0.003 * S, 1, 2.4);
  const hoodFront = markNamedPart(makeMesh('lid_hood_front', hoodFrontGeo, matGlass, false));
  hoodFront.position.set(0, L.hoodTopLocalY - L.hoodH * 0.5, L.hoodDepth - hoodWallT * 0.5);
  lidOffset.add(hoodFront);
  hoodFrontGeo.dispose();

  const hoodSideGeo = makeRoundedBox(hoodWallT, L.hoodH - 0.014 * S, L.hoodDepth * 0.62, 0.003 * S, 1, 2.4);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const sidePanel = makeMesh(`lid_hood_side_${tag}`, hoodSideGeo, matGlass, false);
    sidePanel.position.set(sx * (L.hoodW * 0.5 - hoodWallT * 0.5), L.hoodTopLocalY - L.hoodH * 0.5, L.hoodDepth - L.hoodDepth * 0.31 - 0.002 * S);
    lidOffset.add(sidePanel);
  }
  hoodSideGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.38, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const liftTab = markNamedPart(makeMesh('lid_lift_tab', liftTabGeo, matMetal));
  liftTab.position.set(0, L.hoodTopLocalY - L.hoodH - 0.002 * S, L.hoodDepth + 0.004 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.scanY, L.frontZ + 0.014 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodTopLocalY + 0.006 * S, L.hoodDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.ledY, L.frontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plateMesh, gasketMesh, chassisMesh], {
    name: 'col_reader_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodTop, hoodFront, liftTab], {
    name: 'col_reader_hood',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}