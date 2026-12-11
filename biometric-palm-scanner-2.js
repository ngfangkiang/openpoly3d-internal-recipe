// Asset: biometric_palm_scanner | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'biometric_palm_scanner',
  name: 'Biometric Palm Scanner',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['scifi', 'security', 'biometric', 'scanner', 'terminal', 'trigger', 'access'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of optical palm platen for hand interaction or scan hologram VFX',
    top_stack: 'Top center of hinged protective cover for status beacons or small props',
    slot_1: 'RFID access dock or front badge-tap point for keycard pickups and status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'security_slate',
      options: ['security_slate', 'clinical_white', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.35,
      step: 0.05
    },
    hasCardModule: {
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
      label: 'Security Slate Terminal',
      values: { colorway: 'security_slate', accentColor: '', pedestalHeight: 1.12, hasCardModule: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Unit',
      values: { colorway: 'clinical_white', accentColor: '', pedestalHeight: 0.90, hasCardModule: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Vault Checkpoint',
      values: { colorway: 'hazard_amber', accentColor: '', pedestalHeight: 1.35, hasCardModule: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Scan',
      values: { colorway: 'security_slate', accentColor: '#00E5FF', pedestalHeight: 1.15, hasCardModule: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lab Access Pedestal',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', pedestalHeight: 1.05, hasCardModule: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rfid_security_keycard',
    'reinforced_vault_door',
    'ceiling_security_camera',
    'wall_alarm_strobe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['security_slate', 'clinical_white', 'hazard_amber'], 'security_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.90, 1.35, 1.12);
  const hasCardModule = options.hasCardModule !== undefined ? Boolean(options.hasCardModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasCardModule, openAmount, nightMode, scale: scaleVal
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
    security_slate: { body: '#4A5564', trim: '#2A303A', grip: '#22262E', steel: '#B4C0CE', accent: '#00E5FF', glass: '#8FD3F4' },
    clinical_white: { body: '#DCE4EC', trim: '#46505E', grip: '#2F3640', steel: '#C2CDD8', accent: '#3FB950', glass: '#A8E2F8' },
    hazard_amber:   { body: '#D49234', trim: '#2E333B', grip: '#1F2329', steel: '#9AA6B4', accent: '#FF9E2C', glass: '#9AC8E0' }
  };
  const pal = PALETTES[colorway] || PALETTES.security_slate;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const pedH = pedestalHeight * S;
  const plinthW = 0.44 * S;
  const plinthD = 0.42 * S;
  const plinthH = 0.068 * S;
  const headW = 0.38 * S;
  const headH = 0.165 * S;
  const headD = 0.36 * S;
  const headZ = 0.020 * S;
  const colW = 0.27 * S;
  const colD = 0.24 * S;
  const colTopY = pedH - headH;
  const colH = Math.max(0.42 * S, colTopY - plinthH + 0.016 * S);
  const recessDepth = 0.048 * S;
  const recessFloorY = colTopY + headH - recessDepth;
  const lidHingeY = colTopY + headH;
  const lidHingeZ = headZ - headD * 0.5 + 0.018 * S;
  const lidH = 0.026 * S;
  const lidArchH = 0.036 * S;
  const modX = headW * 0.5 + 0.072 * S;
  const modY = colTopY + headH * 0.46;
  const modZ = headZ + 0.015 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    S, pedH, plinthW, plinthD, plinthH, headW, headH, headD, headZ,
    colW, colD, colTopY, colH, recessDepth, recessFloorY,
    lidHingeY, lidHingeZ, lidH, lidArchH, modX, modY, modZ, smooth, hasCardModule
  });

  const matBody = makeMat('mat_scanner_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_scanner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.42
  });
  const matGrip = makeMat('mat_scanner_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_scanner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_scanner_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.15,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatusRed = makeMat('mat_scanner_status_red', 'emissive_core', {
    color: '#FF3B6B', roughness: 0.16, metalness: 0.12,
    emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.15
  });

  const matPalmDecal = makeCanvasDecal('mat_palm_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let i = 48; i < w; i += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(i, 24); ctx2d.lineTo(i, h - 24); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(24, i); ctx2d.lineTo(w - 24, i); ctx2d.stroke();
    }
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.53, 150, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.53, 122, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = accentHex;
    ctx2d.globalAlpha = 0.85;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.58, 66, 76, 0, 0, Math.PI * 2);
    ctx2d.fill();
    const fingers = [
      [w * 0.34, h * 0.37, 16, 54, -0.18],
      [w * 0.44, h * 0.30, 17, 66, -0.06],
      [w * 0.55, h * 0.30, 17, 68, 0.04],
      [w * 0.65, h * 0.36, 15, 56, 0.16],
      [w * 0.28, h * 0.58, 17, 48, -0.78]
    ];
    for (const [fx, fy, rx, ry, rot] of fingers) {
      ctx2d.beginPath();
      ctx2d.ellipse(fx, fy, rx, ry, rot, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.globalAlpha = 1.0;
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(40, h * 0.52, w - 80, 6);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIOMETRIC PALM ID', w * 0.5, 62, w - 72);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PLACE PALM TO VERIFY', w * 0.5, h - 38, w - 72);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.20, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.30,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_scanner_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A23C';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEC-04 ACCESS', w * 0.5, 66, w - 32);
    ctx2d.fillStyle = '#9FD8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AUTHORIZED ONLY', w * 0.5, 102, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.security_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_grip) matByName.mat_scanner_grip.color.set(p.grip);
    if (matByName.mat_scanner_steel) matByName.mat_scanner_steel.color.set(p.steel);
    if (matByName.mat_scanner_glass) matByName.mat_scanner_glass.color.set(p.glass);
    if (matByName.mat_scanner_core) {
      matByName.mat_scanner_core.color.set(aHex);
      setDayEmissive(matByName.mat_scanner_core, aHex, 0.32);
      setNightEmissive(matByName.mat_scanner_core, aHex, 1.45);
    }
    if (matByName.mat_palm_screen_decal) {
      setDayEmissive(matByName.mat_palm_screen_decal, aHex, 0.30);
      setNightEmissive(matByName.mat_palm_screen_decal, aHex, 1.15);
    }
    if (matByName.mat_scanner_status_red) {
      setDayEmissive(matByName.mat_scanner_status_red, '#FF3B6B', 0.22);
      setNightEmissive(matByName.mat_scanner_status_red, '#FF3B6B', 1.15);
    }
  });

  // 1. Floor Plinth & Bolted Steel Anchor Plate
  const padGeo = makeRoundedBox(L.plinthW, 0.026 * S, L.plinthD, 0.010 * S, { segments: 2, smoothness: L.smooth });
  const padMesh = markNamedPart(makeMesh('scanner_base_pad', padGeo, matGrip));
  padMesh.position.set(0, 0.013 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.044 * S, L.plinthH - 0.020 * S, L.plinthD - 0.044 * S, 0.012 * S, { segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom' }));
  const flangeMesh = markNamedPart(makeMesh('scanner_anchor_flange', flangeGeo, matSteel));
  flangeMesh.position.set(0, 0.020 * S + (L.plinthH - 0.020 * S) * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.056 * S), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.056 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Tapered Pedestal Column, Front Service Bay & Rear Cooling/Conduit
  const colGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.90, taperAnchor: 'bottom' });
  const colMesh = markNamedPart(makeMesh('scanner_pedestal_column', colGeo, matBody));
  colMesh.position.set(0, L.plinthH - 0.012 * S + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const frontPanelH = L.colH * 0.56;
  const frontPanelGeo = makeRecessedPanel(L.colW * 0.64, frontPanelH, 0.036 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('column_front_panel', frontPanelGeo, matTrim));
  frontPanel.position.set(0, L.plinthH + L.colH * 0.50, L.colD * 0.5 - 0.008 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  mountSurfaceDecal('column_security_badge', frontPanel, matBadgeDecal, [L.colW * 0.44, L.colW * 0.22], {
    face: '+z',
    offsetUV: [0, frontPanelH * 0.14],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.014 * S,
    parent: animGroup
  });

  const sideRibGeo = makeRoundedBox(0.032 * S, L.colH * 0.78, 0.085 * S, 0.010 * S, { segments: 2, smoothness: L.smooth });
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`column_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matGrip);
    rib.position.set(sx * (L.colW * 0.5 - 0.004 * S), L.plinthH + L.colH * 0.48, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.colW * 0.60, L.colH * 0.44, 0.034 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('column_rear_vent', rearVentGeo, matTrim));
  rearVent.position.set(0, L.plinthH + L.colH * 0.56, -L.colD * 0.5 + 0.008 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 0.44, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.plinthH + L.colH * 0.44 + i * 0.046 * S, -L.colD * 0.5 - 0.006 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [0, L.plinthH + 0.22 * S, -L.colD * 0.42],
      [0, L.plinthH + 0.16 * S, -L.colD * 0.56],
      [0, L.plinthH + 0.07 * S, -L.colD * 0.58],
      [0, L.plinthH - 0.01 * S, -L.colD * 0.48]
    ],
    0.018 * S, 12, 8, { profile: 'round' }
  );
  const conduitMesh = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matGrip));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const collarGeo = makeRoundedBox(L.colW * 0.92, 0.044 * S, L.colD * 0.92, 0.012 * S, { segments: 2, smoothness: L.smooth });
  const collarMesh = makeMesh('scanner_neck_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.colTopY - 0.008 * S, L.headZ * 0.4);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Upper Scanner Head Console & Recessed Optical Bay
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.044 * S, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const headMesh = markNamedPart(makeMesh('scanner_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.colTopY + L.headH * 0.5, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const wristGeo = makeRoundedBox(L.headW * 0.86, 0.036 * S, 0.056 * S, 0.014 * S, { segments: 2, smoothness: L.smooth });
  const wristRest = markNamedPart(makeMesh('scanner_wrist_rest', wristGeo, matGrip));
  wristRest.position.set(0, L.colTopY + L.headH * 0.56, L.headZ + L.headD * 0.5 + 0.012 * S);
  animGroup.add(wristRest);
  wristGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.headH * 0.78, 0.052 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`head_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matSteel);
      bumper.position.set(sx * (L.headW * 0.5 - 0.006 * S), L.colTopY + L.headH * 0.5, L.headZ + sz * (L.headD * 0.5 - 0.016 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const frontBezelGeo = makeRoundedBox(L.headW * 0.62, 0.038 * S, 0.024 * S, 0.008 * S, 1, 2.8);
  const frontBezel = makeMesh('head_front_led_bezel', frontBezelGeo, matTrim);
  frontBezel.position.set(0, L.colTopY + L.headH * 0.24, L.headZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const frontLedGeo = makeRoundedBox(L.headW * 0.44, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const frontLed = markNamedPart(makeMesh('head_front_status_bar', frontLedGeo, matCore, false));
  frontLed.position.set(-0.022 * S, L.colTopY + L.headH * 0.24, L.headZ + L.headD * 0.5 + 0.012 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  const powerPillGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const powerPill = makeMesh('head_power_led', powerPillGeo, matStatusRed, false);
  powerPill.position.set(L.headW * 0.24, L.colTopY + L.headH * 0.24, L.headZ + L.headD * 0.5 + 0.014 * S);
  animGroup.add(powerPill);
  powerPillGeo.dispose();

  // 4. Biometric Palm Display Plate, Optical Core Pivot & Armored Glass Platen
  const screenPlateGeo = makeRoundedBox(L.headW - 0.115 * S, 0.010 * S, L.headD - 0.115 * S, 0.003 * S, 1, 2.6);
  const screenPlate = markNamedPart(makeMesh('palm_screen_plate', screenPlateGeo, matTrim));
  screenPlate.position.set(0, L.recessFloorY + 0.006 * S, L.headZ);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('palm_screen_decal', screenPlate, matPalmDecal, [L.headW - 0.130 * S, L.headD - 0.130 * S], {
    face: '+y',
    surfaceOffset: 0.0040 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recessFloorY + 0.020 * S, L.headZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const scanRingGeo = new THREE.TorusGeometry(0.092 * S, 0.0065 * S, 8, 22);
  const scanRing = makeMesh('optical_emitter_ring', scanRingGeo, matCore, false);
  scanRing.rotation.x = Math.PI / 2;
  corePivot.add(scanRing);
  scanRingGeo.dispose();

  const laserBarGeo = makeRoundedBox(0.20 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const laserBar = makeMesh('optical_laser_bar', laserBarGeo, matCore, false);
  laserBar.position.set(0, 0.003 * S, 0);
  corePivot.add(laserBar);
  laserBarGeo.dispose();

  const glassPlatenGeo = makeRoundedBox(L.headW - 0.092 * S, 0.012 * S, L.headD - 0.092 * S, 0.004 * S, 1, 2.4);
  const glassPlaten = markNamedPart(makeMesh('scanner_platen_glass', glassPlatenGeo, matGlass, false));
  glassPlaten.position.set(0, L.recessFloorY + 0.036 * S, L.headZ);
  animGroup.add(glassPlaten);
  glassPlatenGeo.dispose();

  // 5. Hinged Protective Security Hood (Zeroed Rest Pose + Full-Arc Clearance)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.038 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`hinge_base_bracket_${sx > 0 ? 'l' : 'r'}`, hingeBracketGeo, matSteel);
    bracket.position.set(sx * (L.headW * 0.30), L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(bracket);
  }
  hingeBracketGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.50, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.052 * S, 10);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`lid_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * (L.headW * 0.30), 0, 0);
    lidOffset.add(pin);
  }
  hingePinGeo.dispose();

  const lidD = L.headD * 0.94;
  const lidW = L.headW * 0.94;
  const lidShellGeo = makeVaultedChestBox(lidW, lidW * 0.90, L.lidH, lidD, lidD * 0.90, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidShell = markNamedPart(makeMesh('scanner_protective_lid', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidH * 0.5, lidD * 0.48);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.036 * S, 0.036 * S, L.lidH + 0.010 * S, lidD + 0.012 * S, lidD * 0.90 + 0.012 * S, L.lidArchH + 0.009 * S, {
    hollow: true, wallThickness: 0.018 * S
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_armor_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matTrim);
    rib.position.set(sx * (lidW * 0.30), L.lidH * 0.5, lidD * 0.48);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const lidHandleGeo = makeTaperedTube(
    [
      [-0.055 * S, 0.012 * S, lidD * 0.94],
      [-0.048 * S, 0.018 * S, lidD * 1.03],
      [0.048 * S, 0.018 * S, lidD * 1.03],
      [0.055 * S, 0.012 * S, lidD * 0.94]
    ],
    0.009 * S, 12, 8, { profile: 'round' }
  );
  const lidHandle = markNamedPart(makeMesh('lid_lift_handle', lidHandleGeo, matSteel));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 6. Optional Side RFID Keycard & PIN Keypad Module (Structure Knob + Hero Asymmetry)
  if (L.hasCardModule) {
    makeStrutBetween(
      'card_module_arm',
      [L.headW * 0.46, L.modY, L.modZ],
      [L.modX - 0.035 * S, L.modY, L.modZ],
      0.022 * S,
      matSteel,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );

    const modBoxGeo = makeRoundedBox(0.115 * S, 0.165 * S, 0.145 * S, 0.016 * S, { segments: 2, smoothness: L.smooth });
    const modBox = markNamedPart(makeMesh('rfid_card_module', modBoxGeo, matBody));
    modBox.position.set(L.modX, L.modY, L.modZ);
    animGroup.add(modBox);
    modBoxGeo.dispose();

    const modPadGeo = makeRoundedBox(0.088 * S, 0.082 * S, 0.018 * S, 0.005 * S, 1, 2.6);
    const modPad = makeMesh('rfid_tap_pad', modPadGeo, matTrim);
    modPad.position.set(L.modX, L.modY + 0.028 * S, L.modZ + 0.070 * S);
    animGroup.add(modPad);
    modPadGeo.dispose();

    const modLedGeo = makeRoundedBox(0.054 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const modLed = makeMesh('rfid_status_led', modLedGeo, matCore, false);
    modLed.position.set(L.modX, L.modY + 0.058 * S, L.modZ + 0.076 * S);
    animGroup.add(modLed);
    modLedGeo.dispose();

    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const key = makeMesh(`keypad_btn_${row * 3 + col + 1}`, keyGeo, matSteel);
        key.position.set(
          L.modX + (col - 1) * 0.026 * S,
          L.modY - 0.032 * S - row * 0.022 * S,
          L.modZ + 0.072 * S
        );
        animGroup.add(key);
      }
    }
    keyGeo.dispose();

    const modCableGeo = makeTaperedTube(
      [
        [L.modX, L.modY - 0.075 * S, L.modZ - 0.010 * S],
        [L.modX - 0.010 * S, L.modY - 0.165 * S, L.modZ - 0.015 * S],
        [L.colW * 0.56, L.colTopY - 0.14 * S, 0.010 * S],
        [L.colW * 0.42, L.colTopY - 0.12 * S, 0.0]
      ],
      0.011 * S, 14, 8, { profile: 'round' }
    );
    const modCable = makeMesh('rfid_module_cable', modCableGeo, matGrip);
    animGroup.add(modCable);
    modCableGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.recessFloorY + 0.044 * S, L.headZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, lidD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasCardModule
      ? [L.modX, L.modY + 0.028 * S, L.modZ + 0.084 * S]
      : [0, L.colTopY + L.headH * 0.24, L.headZ + L.headD * 0.5 + 0.024 * S],
    [0, 0, 0],
    { accepts: ['pickup', 'vfx_status'] }
  );
  addAutoCollider(animGroup, {
    name: 'col_biometric_palm_scanner',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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