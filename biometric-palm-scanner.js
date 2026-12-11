// Asset: biometric_palm_scanner | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted biometric palm access terminal with hinged protective shroud, optical scan bar, and optional PIN/RFID module.
// Rig: hinge_mechanism (lid_pivot, scan_bar_pivot, core_pivot) | Alignment: wall-back

export const meta = {
  id: 'biometric_palm_scanner',
  name: 'Biometric Palm Scanner',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['scifi', 'security', 'biometric', 'palm', 'scanner', 'trigger', 'terminal', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed palm glass pad for hand IK alignment or biometric scan VFX',
    top_stack: 'Upper outer surface of the hinged protective shroud for micro beacons or status tags',
    slot_1: 'Left armored conduit port for wall power cabling or junction pipe hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lab_titanium',
      options: ['lab_titanium', 'tactical_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    hasKeypadModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Lab Titanium Terminal',
      values: { colorway: 'lab_titanium', accentColor: '', panelWidth: 0.34, hasKeypadModule: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Reader',
      values: { colorway: 'tactical_slate', accentColor: '', panelWidth: 0.26, hasKeypadModule: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Security Station',
      values: { colorway: 'hazard_amber', accentColor: '', panelWidth: 0.46, hasKeypadModule: true, openAmount: 0.85, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Active Night Scan',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', panelWidth: 0.36, hasKeypadModule: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Palm-Only Unit',
      values: { colorway: 'hazard_amber', accentColor: '#3FB950', panelWidth: 0.40, hasKeypadModule: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'security_keycard_reader',
    'blast_door_control_lever',
    'laser_tripwire_emitter',
    'wall_conduit_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lab_titanium', 'tactical_slate', 'hazard_amber'], 'lab_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.26, 0.46, 0.34);
  const hasKeypadModule = options.hasKeypadModule !== undefined ? Boolean(options.hasKeypadModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasKeypadModule, openAmount, nightMode, scale: scaleVal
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
    lab_titanium:   { primary: '#CFD7E0', trim: '#323944', metal: '#8E9BAA', glass: '#8FD3F4', glow: '#00E5FF', badge: '#2B6CB0' },
    tactical_slate: { primary: '#49525E', trim: '#232830', metal: '#7D8794', glass: '#7BC8E8', glow: '#3FB950', badge: '#38A169' },
    hazard_amber:   { primary: '#D99B2B', trim: '#2C313A', metal: '#9AA3AE', glass: '#9CE0F6', glow: '#FF9E2C', badge: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.lab_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.45;
  const plateD = 0.022 * S;
  const bodyW = panelWidth * S;
  const bodyH = 0.40 * S;
  const bodyD = 0.092 * S;
  const bezelW = 0.036 * S;
  const recessD = 0.034 * S;
  const bayCenterY = hasKeypadModule ? 0.095 * S : 0.0;
  const chassisCenterZ = plateD - 0.008 * S + bodyD * 0.5;
  const chassisFrontZ = chassisCenterZ + bodyD * 0.5;
  const recessFloorZ = chassisFrontZ - recessD;
  const innerW = bodyW - bezelW * 2;
  const innerH = bodyH - bezelW * 2;

  const keypadH = 0.165 * S;
  const keypadGap = 0.022 * S;
  const keypadW = bodyW * 0.88;
  const keypadD = bodyD * 0.78;
  const keypadCenterY = bayCenterY - bodyH * 0.5 - keypadGap - keypadH * 0.5;
  const keypadCenterZ = plateD - 0.008 * S + keypadD * 0.5;

  const plateW = bodyW + 0.072 * S;
  const plateTopY = bayCenterY + bodyH * 0.5 + 0.032 * S;
  const plateBotY = hasKeypadModule
    ? (keypadCenterY - keypadH * 0.5 - 0.030 * S)
    : (bayCenterY - bodyH * 0.5 - 0.044 * S);
  const plateH = plateTopY - plateBotY;
  const plateCenterY = (plateTopY + plateBotY) * 0.5;

  const lidHingeY = bayCenterY + bodyH * 0.5 - 0.012 * S;
  const lidHingeZ = chassisCenterZ - 0.004 * S;
  const shroudDepth = (chassisFrontZ - lidHingeZ) + 0.026 * S;
  const shroudDropH = bodyH * 0.84;
  const shroudInnerHalfW = bodyW * 0.5 + 0.010 * S;
  const shroudCheekThick = 0.016 * S;
  const shroudTopY = 0.024 * S;
  const shroudTopThick = 0.016 * S;
  const scanTravel = innerH * 0.36;
  const rBolt = 0.011 * S;
  const rPin = 0.009 * S;
  const rLens = 0.016 * S;
  const rConduit = 0.013 * S;

  const L = strictLayout({
    S, smooth, plateD, bodyW, bodyH, bodyD, bezelW, recessD,
    bayCenterY, chassisCenterZ, chassisFrontZ, recessFloorZ, innerW, innerH,
    keypadH, keypadGap, keypadW, keypadD, keypadCenterY, keypadCenterZ,
    plateW, plateTopY, plateBotY, plateH, plateCenterY,
    lidHingeY, lidHingeZ, shroudDepth, shroudDropH, shroudInnerHalfW,
    shroudCheekThick, shroudTopY, shroudTopThick, scanTravel,
    rBolt, rPin, rLens, rConduit, hasKeypadModule
  });

  const matPrimary = makeMat('mat_scanner_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.42,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_scanner_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_scanner_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBadge = makeMat('mat_scanner_badge', 'cloth_accent', {
    color: pal.badge,
    roughness: 0.52,
    metalness: 0.06
  });

  const matPalmDecal = makeCanvasDecal('mat_palm_screen_decal', (ctx2d, w, h) => {
    const bg = ctx2d.createRadialGradient(w * 0.5, h * 0.52, w * 0.06, w * 0.5, h * 0.52, w * 0.62);
    bg.addColorStop(0, '#0C2D3E');
    bg.addColorStop(1, '#06131C');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.lineWidth = 2;
    for (let i = 1; i < 8; i++) {
      const gx = (w / 8) * i;
      const gy = (h / 8) * i;
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    const m = 24;
    const c = 44;
    for (const [cx, cy, dx, dy] of [
      [m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]
    ]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + dx * c, cy);
      ctx2d.lineTo(cx, cy);
      ctx2d.lineTo(cx, cy + dy * c);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.45)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.20)';
    ctx2d.strokeStyle = '#6CF2FF';
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.50, h * 0.62, w * 0.145, h * 0.155, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    const fingers = [
      [0.37, 0.51, 0.33, 0.29, 17],
      [0.44, 0.46, 0.43, 0.21, 18],
      [0.52, 0.45, 0.53, 0.20, 18],
      [0.60, 0.48, 0.63, 0.26, 17],
      [0.35, 0.64, 0.22, 0.52, 19]
    ];
    for (const [x0, y0, x1, y1, r] of fingers) {
      ctx2d.lineWidth = r * 1.45;
      ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx2d.beginPath();
      ctx2d.moveTo(w * x0, h * y0);
      ctx2d.lineTo(w * x1, h * y1);
      ctx2d.stroke();

      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = '#7AF4FF';
      ctx2d.beginPath();
      ctx2d.moveTo(w * x0, h * y0);
      ctx2d.lineTo(w * x1, h * y1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#B8FAFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIOMETRIC PALM', w * 0.5, 62, w - 80);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('ALIGN HAND TO SCAN', w * 0.5, h - 38, w - 80);
  }, {
    width: 512,
    height: 512,
    roughness: 0.24,
    metalness: 0.08,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    const padX = 24;
    const padY = 22;
    const cellW = (w - padX * 2) / 3;
    const cellH = (h - padY * 2) / 4;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const kx = padX + col * cellW + 6;
      const ky = padY + row * cellH + 5;
      const kw = cellW - 12;
      const kh = cellH - 10;
      ctx2d.fillStyle = i === 9 ? '#8A2C34' : (i === 11 ? '#226E48' : '#2D3542');
      ctx2d.fillRect(kx, ky, kw, kh);
      ctx2d.strokeStyle = '#6B7787';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(kx, ky, kw, kh);
      ctx2d.fillStyle = '#E8F0F8';
      ctx2d.fillText(keys[i], kx + kw * 0.5, ky + kh * 0.5 + 1, kw - 6);
    }
  }, {
    width: 256,
    height: 256,
    roughness: 0.44,
    metalness: 0.08,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lab_titanium;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scanner_primary) matByName.mat_scanner_primary.color.set(p.primary);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
    if (matByName.mat_scanner_glass) matByName.mat_scanner_glass.color.set(p.glass);
    if (matByName.mat_scanner_badge) matByName.mat_scanner_badge.color.set(p.badge);
    if (matByName.mat_scanner_emissive) {
      matByName.mat_scanner_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_scanner_emissive, gHex, 0.35);
      setNightEmissive(matByName.mat_scanner_emissive, gHex, 1.45);
    }
    if (matByName.mat_palm_screen_decal) {
      setDayEmissive(matByName.mat_palm_screen_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_palm_screen_decal, gHex, 0.85);
    }
  });

  // 1. Wall mounting backplate & rear grommet
  const pw = L.plateW * 0.5;
  const ph = L.plateH * 0.5;
  const cut = 0.032 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-pw + cut, ph], [pw - cut, ph], [pw, ph - cut], [pw, -ph + cut],
    [pw - cut, -ph], [-pw + cut, -ph], [-pw, -ph + cut], [-pw, ph - cut]
  ], L.plateD, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', plateGeo, matTrim));
  wallPlate.position.set(0, L.plateCenterY, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(
        sx * (pw - 0.022 * S),
        L.plateCenterY + sy * (ph - 0.022 * S),
        L.plateD + 0.003 * S
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main recessed biometric chassis + side bumpers & louvers
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bezelW, L.recessD, 0.012 * S, { upAxis: '+z' });
  const scannerChassis = markNamedPart(makeMesh('scanner_chassis', chassisGeo, matPrimary));
  scannerChassis.position.set(0, L.bayCenterY, L.chassisCenterZ);
  animGroup.add(scannerChassis);
  chassisGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH * 0.72, L.bodyD * 0.74, 0.007 * S, 2, L.smooth));
  const finGeo = makeRoundedBox(0.012 * S, 0.012 * S, L.bodyD * 0.42, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bayCenterY - 0.018 * S, L.chassisCenterZ - 0.008 * S);
    animGroup.add(bumper);

    for (let fi = 0; fi < 3; fi++) {
      const fin = makeMesh(`chassis_vent_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matMetal);
      fin.position.set(
        sx * (L.bodyW * 0.5 + 0.015 * S),
        L.bayCenterY - 0.06 * S + fi * 0.036 * S,
        L.chassisCenterZ - 0.008 * S
      );
      animGroup.add(fin);
    }
  }
  bumperGeo.dispose();
  finGeo.dispose();

  // 3. Asymmetric right-side telemetry & optical sensor pod (+X side)
  const podW = 0.044 * S;
  const podH = 0.14 * S;
  const podD = 0.056 * S;
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.010 * S, 2, L.smooth));
  const telemetryPod = markNamedPart(makeMesh('telemetry_side_pod', podGeo, matPrimary));
  telemetryPod.position.set(L.bodyW * 0.5 + podW * 0.42, L.bayCenterY + 0.06 * S, L.plateD + podD * 0.48);
  animGroup.add(telemetryPod);
  podGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('status_led_strip', statusLedGeo, matEmissive, false));
  statusLed.position.set(L.bodyW * 0.5 + podW * 0.42, L.bayCenterY + 0.082 * S, L.plateD + podD + 0.001 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const lensRingGeo = new THREE.CylinderGeometry(L.rLens, L.rLens * 1.12, 0.016 * S, 14);
  lensRingGeo.rotateX(Math.PI / 2);
  const lensRing = makeMesh('proximity_lens_bezel', lensRingGeo, matMetal);
  lensRing.position.set(L.bodyW * 0.5 + podW * 0.42, L.bayCenterY + 0.016 * S, L.plateD + podD + 0.004 * S);
  animGroup.add(lensRing);
  lensRingGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.78, 12, 8);
  lensGlassGeo.scale(1, 1, 0.45);
  const lensGlass = makeMesh('proximity_lens_glass', lensGlassGeo, matGlass, false);
  lensGlass.position.set(L.bodyW * 0.5 + podW * 0.42, L.bayCenterY + 0.016 * S, L.plateD + podD + 0.010 * S);
  animGroup.add(lensGlass);
  lensGlassGeo.dispose();

  // 4. Recessed palm sensor plate, UI decal, glass pane, energy core & sliding scan bar
  const backingGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const palmBacking = markNamedPart(makeMesh('palm_plate_backing', backingGeo, matTrim));
  palmBacking.position.set(0, L.bayCenterY, L.recessFloorZ + 0.004 * S);
  animGroup.add(palmBacking);
  backingGeo.dispose();

  mountSurfaceDecal('palm_handprint_decal', palmBacking, matPalmDecal, [L.innerW - 0.018 * S, L.innerH - 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY, L.recessFloorZ + 0.016 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const railHGeo = makeRoundedBox(L.innerW - 0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  const railVGeo = makeRoundedBox(0.008 * S, L.innerH - 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  for (const sy of [-1, 1]) {
    const railH = makeMesh(`palm_emitter_h_${sy > 0 ? 't' : 'b'}`, railHGeo, matEmissive, false);
    railH.position.set(0, sy * (L.innerH * 0.5 - 0.010 * S), 0);
    corePivot.add(railH);
  }
  for (const sx of [-1, 1]) {
    const railV = makeMesh(`palm_emitter_v_${sx > 0 ? 'l' : 'r'}`, railVGeo, matEmissive, false);
    railV.position.set(sx * (L.innerW * 0.5 - 0.010 * S), 0, 0);
    corePivot.add(railV);
  }
  railHGeo.dispose();
  railVGeo.dispose();

  const scanBarPivot = markNamedPart(mountPivotAtLocal('scan_bar_pivot', corePivot, [0, 0, 0.004 * S], {
    role: 'scanner_sweep',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.scanTravel, L.scanTravel] },
    defaultOpenRatio: openAmount
  }));
  const scanOffsetY = (openAmount * 2 - 1) * L.scanTravel * 0.72;
  const scanBarOffset = makeOffsetGroup(scanBarPivot, 'scan_bar_offset', { rot: [0, 0, 0], pos: [0, scanOffsetY, 0] });
  const scanBarGeo = makeRoundedBox(L.innerW - 0.026 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const scanBar = markNamedPart(makeMesh('scan_laser_bar', scanBarGeo, matEmissive, false));
  scanBarOffset.add(scanBar);
  scanBarGeo.dispose();

  const glassGeo = makeRoundedBox(L.innerW - 0.006 * S, L.innerH - 0.006 * S, 0.007 * S, 0.003 * S, 1, 2.2);
  const palmGlass = markNamedPart(makeMesh('palm_glass_lens', glassGeo, matGlass, false));
  palmGlass.position.set(0, L.bayCenterY, L.chassisFrontZ - 0.008 * S);
  animGroup.add(palmGlass);
  glassGeo.dispose();

  // 5. Left-side armored conduit port (-X side)
  const portCollarGeo = new THREE.CylinderGeometry(L.rConduit * 1.45, L.rConduit * 1.55, 0.026 * S, 12);
  portCollarGeo.rotateZ(Math.PI / 2);
  const portCollar = markNamedPart(makeMesh('conduit_port_collar', portCollarGeo, matMetal));
  portCollar.position.set(-L.bodyW * 0.5 - 0.014 * S, L.bayCenterY + 0.05 * S, L.plateD + 0.028 * S);
  animGroup.add(portCollar);
  portCollarGeo.dispose();

  // 6. Articulated protective flip-up shroud (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));

  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.bodyW + 0.052 * S, 10);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('shroud_hinge_pin', hingePinGeo, matMetal);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`shroud_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), L.lidHingeY + 0.004 * S, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const shroudOuterW = (L.shroudInnerHalfW + L.shroudCheekThick) * 2;
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shroudOuterW, L.shroudTopThick, L.shroudDepth + 0.012 * S, 0.006 * S, 2, L.smooth));
  const shroudTop = markNamedPart(makeMesh('shroud_top_cap', topCapGeo, matPrimary));
  shroudTop.position.set(0, L.shroudTopY, L.shroudDepth * 0.5);
  lidOffset.add(shroudTop);
  topCapGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.shroudTopY],
    [L.shroudDepth, L.shroudTopY],
    [L.shroudDepth, -L.shroudDropH],
    [L.shroudDepth - 0.042 * S, -L.shroudDropH],
    [0, -L.shroudDropH * 0.25]
  ], L.shroudCheekThick, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`shroud_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matPrimary);
    cheek.position.set(sx * (L.shroudInnerHalfW + L.shroudCheekThick * 0.5), 0, 0);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const visorFrameW = shroudOuterW - 0.008 * S;
  const visorFrameH = L.shroudDropH + L.shroudTopY - 0.008 * S;
  const visorBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorFrameW, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const visorTopBar = makeMesh('shroud_visor_bar_t', visorBarHGeo, matTrim);
  visorTopBar.position.set(0, L.shroudTopY - 0.014 * S, L.shroudDepth - 0.004 * S);
  lidOffset.add(visorTopBar);

  const visorBotBar = makeMesh('shroud_visor_bar_b', visorBarHGeo, matTrim);
  visorBotBar.position.set(0, -L.shroudDropH + 0.014 * S, L.shroudDepth - 0.004 * S);
  lidOffset.add(visorBotBar);
  visorBarHGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.shroudInnerHalfW * 1.94, visorFrameH - 0.046 * S, 0.006 * S, 0.003 * S, 1, 2.2);
  const shroudWindow = markNamedPart(makeMesh('shroud_viewport_glass', visorGlassGeo, matGlass, false));
  shroudWindow.position.set(0, (L.shroudTopY - L.shroudDropH) * 0.5, L.shroudDepth - 0.004 * S);
  lidOffset.add(shroudWindow);
  visorGlassGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  const pullTab = markNamedPart(makeMesh('shroud_pull_tab', pullTabGeo, matBadge));
  pullTab.position.set(0, -L.shroudDropH + 0.010 * S, L.shroudDepth + 0.012 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  // 7. Structure Knob: Lower Keypad + RFID Reader Module vs. Compact Chin Cap
  if (hasKeypadModule) {
    const keypadGeo = makeRecessedPanel(L.keypadW, L.keypadH, L.keypadD, 0.020 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
    const keypadHousing = markNamedPart(makeMesh('keypad_module_housing', keypadGeo, matPrimary));
    keypadHousing.position.set(0, L.keypadCenterY, L.keypadCenterZ);
    animGroup.add(keypadHousing);
    keypadGeo.dispose();

    const keypadFrontZ = L.keypadCenterZ + L.keypadD * 0.5;
    const kpBackingGeo = makeRoundedBox(L.keypadW * 0.54, L.keypadH - 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const kpBacking = makeMesh('keypad_face_backing', kpBackingGeo, matTrim);
    kpBacking.position.set(-L.keypadW * 0.14, L.keypadCenterY, keypadFrontZ - 0.012 * S);
    animGroup.add(kpBacking);
    kpBackingGeo.dispose();

    mountSurfaceDecal('keypad_buttons_decal', kpBacking, matKeypadDecal, [L.keypadW * 0.50, L.keypadH - 0.050 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const rfidW = L.keypadW * 0.26;
    const rfidGeo = bakeConvexEdgeHighlight(makeRoundedBox(rfidW, L.keypadH - 0.046 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const rfidReader = markNamedPart(makeMesh('rfid_badge_pad', rfidGeo, matTrim));
    rfidReader.position.set(L.keypadW * 0.27, L.keypadCenterY, keypadFrontZ - 0.006 * S);
    animGroup.add(rfidReader);
    rfidGeo.dispose();

    const rfidLedGeo = makeRoundedBox(rfidW * 0.65, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.0);
    const rfidLed = makeMesh('rfid_status_led', rfidLedGeo, matEmissive, false);
    rfidLed.position.set(L.keypadW * 0.27, L.keypadCenterY + L.keypadH * 0.24, keypadFrontZ + 0.004 * S);
    animGroup.add(rfidLed);
    rfidLedGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `keypad_coupler_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.keypadW * 0.34, L.bayCenterY - L.bodyH * 0.5 + 0.006 * S, L.keypadCenterZ],
        [sx * L.keypadW * 0.34, L.keypadCenterY + L.keypadH * 0.5 - 0.006 * S, L.keypadCenterZ],
        0.013 * S,
        matMetal,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const conduitPts = [
      [-L.bodyW * 0.5 - 0.018 * S, L.bayCenterY + 0.05 * S, L.plateD + 0.028 * S],
      [-L.bodyW * 0.5 - 0.044 * S, L.bayCenterY - 0.04 * S, L.plateD + 0.028 * S],
      [-L.bodyW * 0.5 - 0.044 * S, L.keypadCenterY + 0.02 * S, L.plateD + 0.028 * S],
      [-L.keypadW * 0.5 + 0.010 * S, L.keypadCenterY, L.plateD + 0.028 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 14, 10, { capEnds: true });
    const conduitPipe = markNamedPart(makeMesh('armored_power_conduit', conduitGeo, matTrim));
    animGroup.add(conduitPipe);
    conduitGeo.dispose();
  } else {
    const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.032 * S, L.bodyD * 0.68, 0.008 * S, 2, L.smooth));
    const chinCap = markNamedPart(makeMesh('compact_chin_guard', chinGeo, matTrim));
    chinCap.position.set(0, L.bayCenterY - L.bodyH * 0.5 - 0.012 * S, L.chassisCenterZ - 0.006 * S);
    animGroup.add(chinCap);
    chinGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.recessFloorZ + 0.020 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.shroudTopY + L.shroudTopThick * 0.5, L.shroudDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.028 * S, L.bayCenterY + 0.05 * S, L.plateD + 0.028 * S], [0, -Math.PI / 2, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([wallPlate, scannerChassis], {
    name: 'col_scanner_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_shroud_lid',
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