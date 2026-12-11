// Asset: lto_tape_drive | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// External half-height / rack-mountable LTO Ultrium archival tape drive with hollow tape bay,
// inward-hinged dust flap, prismatic-slide LTO cartridge, OLED status panel, and rear SAS/fan deck.

export const meta = {
  id: 'lto_tape_drive',
  name: 'LTO Tape Drive',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'lto', 'tape_drive', 'storage', 'server', 'backup', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed front LTO bay for tape media or status VFX',
    top_stack: 'Top chassis deck for stacking companion drives, cartridges, or small props',
    slot_1: 'Rear Mini-SAS / Fibre Channel port for host bus cable attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enterprise_slate',
      options: ['enterprise_slate', 'beige_archive', 'stealth_rack']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    driveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasRackEars: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    ejectAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Enterprise LTO-9 Deck',
      values: { colorway: 'enterprise_slate', accentColor: '', driveWidth: 0.44, hasRackEars: false, ejectAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desktop Unit',
      values: { colorway: 'beige_archive', accentColor: '', driveWidth: 0.34, hasRackEars: false, ejectAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Rack-Mount LTO Vault',
      values: { colorway: 'stealth_rack', accentColor: '', driveWidth: 0.56, hasRackEars: true, ejectAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Datacenter Backup',
      values: { colorway: 'stealth_rack', accentColor: '#00E5FF', driveWidth: 0.48, hasRackEars: true, ejectAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Archive Rack Deck',
      values: { colorway: 'beige_archive', accentColor: '#FF9E2C', driveWidth: 0.50, hasRackEars: true, ejectAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lto_tape_cartridge_case',
    'server_rack_cabinet',
    'external_scsi_hard_drive',
    'crt_datacenter_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enterprise_slate', 'beige_archive', 'stealth_rack'], 'enterprise_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const driveWidth = clamp(options.driveWidth, 0.34, 0.56, 0.44);
  const hasRackEars = Boolean(options.hasRackEars);
  const ejectAmount = clamp(options.ejectAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, driveWidth, hasRackEars, ejectAmount, nightMode, scale: scaleVal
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
    enterprise_slate: {
      chassis: '#525964',
      bezel: '#3A414A',
      dark: '#262B32',
      steel: '#B8C4D0',
      cartridge: '#2C3E50',
      cartAccent: '#2F6FD6',
      led: '#00E5FF',
      amber: '#FF9E2C'
    },
    beige_archive: {
      chassis: '#D8CEBC',
      bezel: '#C4B79E',
      dark: '#3D3A34',
      steel: '#A8B0B8',
      cartridge: '#3F4B56',
      cartAccent: '#C93B4B',
      led: '#3FB950',
      amber: '#FF9E2C'
    },
    stealth_rack: {
      chassis: '#2F343D',
      bezel: '#22262E',
      dark: '#181B20',
      steel: '#8E99A8',
      cartridge: '#1F2A38',
      cartAccent: '#00B8D4',
      led: '#00E676',
      amber: '#FFB300'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.enterprise_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const cartAccentHex = resolveHex(accentColor, pal.cartAccent);

  const S = scaleVal;
  const bodyW = driveWidth * S;
  const bodyH = 0.176 * S;
  const bodyD = 0.52 * S;
  const footH = 0.022 * S;
  const baseY = footH;
  const topY = footH + bodyH;
  const centerY = footH + bodyH * 0.5;

  const rearChassisD = 0.375 * S;
  const rearChassisZ = -bodyD * 0.5 + rearChassisD * 0.5;
  const rearChassisFrontZ = rearChassisZ + rearChassisD * 0.5;
  const rearBackZ = rearChassisZ - rearChassisD * 0.5;

  const frontZoneD = bodyD - rearChassisD + 0.016 * S;
  const frontFaceZ = rearChassisFrontZ + frontZoneD - 0.012 * S;

  const bezelW = bodyW + 0.012 * S;
  const bezelH = bodyH + 0.010 * S;
  const bezelCollarD = 0.036 * S;
  const bezelCollarZ = frontFaceZ - bezelCollarD * 0.5;

  const bayOuterW = bodyW * 0.86;
  const bayOuterH = 0.088 * S;
  const bayWallT = 0.015 * S;
  const bayInnerW = bayOuterW - bayWallT * 2;
  const bayInnerH = bayOuterH - bayWallT * 2;
  const bayOuterD = 0.175 * S;
  const bayRecessD = 0.158 * S;
  const bayCenterZ = frontFaceZ - bayOuterD * 0.5;
  const bayBackInnerZ = frontFaceZ - bayRecessD;
  const bayCenterY = topY - 0.010 * S - bayOuterH * 0.5;
  const bayBotY = bayCenterY - bayOuterH * 0.5;

  const ctrlW = bodyW * 0.90;
  const ctrlH = Math.max(0.056 * S, bayBotY - baseY - 0.008 * S);
  const ctrlD = 0.165 * S;
  const ctrlCenterY = baseY + 0.004 * S + ctrlH * 0.5;
  const ctrlCenterZ = frontFaceZ - 0.006 * S - ctrlD * 0.5;
  const ctrlFrontZ = ctrlCenterZ + ctrlD * 0.5;

  const cartW = Math.min(bayInnerW - 0.026 * S, 0.225 * S);
  const cartH = 0.034 * S;
  const cartD = 0.142 * S;
  const cartRestCenterZ = bayBackInnerZ + cartD * 0.5 + 0.006 * S;
  const cartSlideMax = 0.112 * S;
  const cartCenterY = bayCenterY - 0.004 * S;

  const flapHingeY = bayCenterY + bayInnerH * 0.5 - 0.002 * S;
  const flapHingeZ = frontFaceZ - 0.005 * S;
  const flapW = bayInnerW - 0.006 * S;
  const flapH = bayInnerH - 0.008 * S;

  const earW = 0.052 * S;
  const earD = 0.014 * S;
  const rFan = 0.054 * S;
  const rBtn = 0.014 * S;
  const rScrew = 0.0065 * S;
  const rHandle = 0.0085 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, baseY, topY, centerY,
    rearChassisD, rearChassisZ, rearChassisFrontZ, rearBackZ,
    frontZoneD, frontFaceZ, bezelW, bezelH, bezelCollarD, bezelCollarZ,
    bayOuterW, bayOuterH, bayWallT, bayInnerW, bayInnerH, bayOuterD, bayRecessD,
    bayCenterZ, bayBackInnerZ, bayCenterY, bayBotY,
    ctrlW, ctrlH, ctrlD, ctrlCenterY, ctrlCenterZ, ctrlFrontZ,
    cartW, cartH, cartD, cartRestCenterZ, cartSlideMax, cartCenterY,
    flapHingeY, flapHingeZ, flapW, flapH,
    earW, earD, rFan, rBtn, rScrew, rHandle
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matChassis = makeMat('mat_lto_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.48,
    metalness: 0.28,
    hdrMetalness: 0.54,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_lto_bezel', 'secondary_trim', {
    color: pal.bezel,
    roughness: 0.58,
    metalness: 0.04
  });
  const matDark = makeMat('mat_lto_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_lto_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_lto_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matCartridge = makeMat('mat_lto_cartridge', 'secondary_trim', {
    color: pal.cartridge,
    roughness: 0.42,
    metalness: 0.06
  });
  const matCartAccent = makeMat('mat_lto_cart_accent', 'cloth_accent', {
    color: cartAccentHex,
    roughness: 0.36,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_lto_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const matLed = makeMat('mat_lto_led_active', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_lto_led_amber', 'emissive_core', {
    color: pal.amber,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.amber,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pal.amber,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.amber,
    nightEmissiveIntensity: 1.35
  });
  const matOledDecal = makeCanvasDecal('mat_lto_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#08141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A68';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LTO-9 READY', 18, 44, w - 36);
    ctx2d.fillStyle = '#9AD8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('18TB  SAS-12G', 18, 78, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(18, 92, w - 84, 14);
    ctx2d.fillStyle = '#1B3A4B';
    ctx2d.fillRect(w - 62, 92, 44, 14);
  }, {
    width: 256,
    height: 128,
    roughness: 0.22,
    metalness: 0.05,
    transparent: false,
    dayEmissive: '#103448',
    dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matCartLabel = makeCanvasDecal('mat_lto_cart_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = cartAccentHex;
    ctx2d.fillRect(0, 0, w, 30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 19px sans-serif';
    ctx2d.fillText('LTO ULTRIUM 9  ·  18TB', 12, 22, w - 24);
    ctx2d.fillStyle = '#181C22';
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(16 + i * 9, 42, bw, 48);
    }
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('VOL-042-L9', 16, 114, w - 32);
  }, {
    width: 256,
    height: 128,
    roughness: 0.45,
    metalness: 0.02
  });
  const matRearPlate = makeCanvasDecal('mat_lto_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1F242B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LTO-9 HH TAPE', 16, 36, w - 32);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('100-240V~ 2.5A', 16, 64, w - 32);
    ctx2d.fillText('SN: OP3D-9042', 16, 90, w - 32);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(16, 102, w - 32, 10);
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enterprise_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const cHex = rHex(applied.accentColor, p.cartAccent);
    if (matByName.mat_lto_chassis) matByName.mat_lto_chassis.color.set(p.chassis);
    if (matByName.mat_lto_bezel) matByName.mat_lto_bezel.color.set(p.bezel);
    if (matByName.mat_lto_dark) matByName.mat_lto_dark.color.set(p.dark);
    if (matByName.mat_lto_steel) matByName.mat_lto_steel.color.set(p.steel);
    if (matByName.mat_lto_cartridge) matByName.mat_lto_cartridge.color.set(p.cartridge);
    if (matByName.mat_lto_cart_accent) matByName.mat_lto_cart_accent.color.set(cHex);
    if (matByName.mat_lto_led_active) {
      matByName.mat_lto_led_active.color.set(lHex);
      setDayEmissive(matByName.mat_lto_led_active, lHex, 0.32);
      setNightEmissive(matByName.mat_lto_led_active, lHex, 1.65);
    }
    if (matByName.mat_lto_led_amber) {
      matByName.mat_lto_led_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_lto_led_amber, p.amber, 0.22);
      setNightEmissive(matByName.mat_lto_led_amber, p.amber, 1.35);
    }
    if (matByName.mat_lto_oled_decal) {
      setDayEmissive(matByName.mat_lto_oled_decal, '#103448', 0.35);
      setNightEmissive(matByName.mat_lto_oled_decal, lHex, 1.15);
    }
  });

  // 1. Primary Rear/Mid Metal Chassis Enclosure
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.rearChassisD, 0.012 * S, 2, smooth));
  const chassisMesh = markNamedPart(makeMesh('lto_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.centerY, L.rearChassisZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Top sheet-metal lid shroud & stiffening ribs
  const topLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, 0.012 * S, L.bodyD - 0.06 * S, 0.005 * S, 2, smooth));
  const topLid = markNamedPart(makeMesh('lto_top_deck', topLidGeo, matChassis));
  topLid.position.set(0, L.topY + 0.004 * S, -0.012 * S);
  animGroup.add(topLid);
  topLidGeo.dispose();

  const ribGeo = makeRoundedBox(0.018 * S, 0.008 * S, L.rearChassisD * 0.72, 0.003 * S, 1, 2.5);
  for (const [ri, rx] of [-0.30, -0.10, 0.10, 0.30].entries()) {
    const rib = makeMesh(`lto_top_rib_${ri + 1}`, ribGeo, matBezel);
    rib.position.set(rx * L.bodyW, L.topY + 0.010 * S, L.rearChassisZ);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Top stacking alignment pads & hex fasteners
  const stackPadGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.006 * S], [0, 0.006 * S]], 12);
  const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew * 0.85, 0.005 * S], [0, 0.005 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`lto_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackPadGeo, matDark);
      pad.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), L.topY + 0.009 * S, sz * (L.bodyD * 0.5 - 0.085 * S));
      animGroup.add(pad);
    }
    for (const [si, zFrac] of [-0.32, 0.0, 0.32].entries()) {
      const scr = makeMesh(`lto_top_screw_${sx > 0 ? 'l' : 'r'}_${si + 1}`, screwGeo, matSteel);
      scr.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.topY + 0.009 * S, L.rearChassisZ + zFrac * L.rearChassisD);
      animGroup.add(scr);
    }
  }
  stackPadGeo.dispose();

  // 4 Rubber Isolation Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, L.footH * 0.45], [0.026 * S, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lto_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Front Bezel Collar, Hollow Tape Bay & Lower Control Fascia
  const bezelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bezelW, L.bezelH, L.bezelCollarD, 0.018 * S, 0.022 * S, 0.008 * S, { upAxis: '+z', omitBack: true }
  ));
  const bezelFrame = markNamedPart(makeMesh('lto_front_bezel_frame', bezelFrameGeo, matBezel));
  bezelFrame.position.set(0, L.centerY, L.bezelCollarZ);
  animGroup.add(bezelFrame);
  bezelFrameGeo.dispose();

  // Deep Hollow Tape Cartridge Bay (recess back sits strictly proud of rearChassisFrontZ)
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayOuterW, L.bayOuterH, L.bayOuterD, L.bayWallT, L.bayRecessD, 0.006 * S, { upAxis: '+z' }
  ));
  const bayMesh = markNamedPart(makeMesh('lto_tape_bay_cavity', bayGeo, matDark));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Lower Front Control Fascia (below tape bay, no overlap)
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.008 * S, 2, smooth));
  const ctrlMesh = markNamedPart(makeMesh('lto_control_fascia', ctrlGeo, matBezel));
  ctrlMesh.position.set(0, L.ctrlCenterY, L.ctrlCenterZ);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  // Side Transition Panels bridging bezel to rear chassis
  const sideBridgeGeo = makeRoundedBox(0.022 * S, L.bodyH - 0.012 * S, L.frontZoneD - 0.020 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const bridge = makeMesh(`lto_front_side_cheek_${sx > 0 ? 'l' : 'r'}`, sideBridgeGeo, matBezel);
    bridge.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.centerY, L.rearChassisFrontZ + (L.frontZoneD - 0.024 * S) * 0.5 - 0.008 * S);
    animGroup.add(bridge);
  }
  sideBridgeGeo.dispose();

  // OLED Status Display Panel (Left of lower control fascia)
  const oledW = L.ctrlW * 0.36;
  const oledH = L.ctrlH * 0.66;
  const oledX = -L.ctrlW * 0.25;
  const oledBezelGeo = makeRecessedPanel(oledW + 0.014 * S, oledH + 0.012 * S, 0.016 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const oledBezel = markNamedPart(makeMesh('lto_oled_bezel', oledBezelGeo, matDark));
  oledBezel.position.set(oledX, L.ctrlCenterY, L.ctrlFrontZ + 0.004 * S);
  animGroup.add(oledBezel);
  oledBezelGeo.dispose();

  const oledScreenGeo = makeRoundedBox(oledW - 0.002 * S, oledH - 0.002 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  const oledScreen = makeMesh('lto_oled_screen_backing', oledScreenGeo, matDark, false);
  oledScreen.position.set(oledX, L.ctrlCenterY, L.ctrlFrontZ + 0.0045 * S);
  animGroup.add(oledScreen);
  oledScreenGeo.dispose();

  mountSurfaceDecal('lto_oled_display_decal', oledScreen, matOledDecal, [oledW - 0.006 * S, oledH - 0.006 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const oledGlassGeo = makeRoundedBox(oledW + 0.002 * S, oledH + 0.002 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const oledGlass = makeMesh('lto_oled_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(oledX, L.ctrlCenterY, L.ctrlFrontZ + 0.0115 * S);
  animGroup.add(oledGlass);
  oledGlassGeo.dispose();

  // 4-LED Status Indicator Bank (Center of lower control fascia)
  const ledLensGeo = makeRoundedBox(0.013 * S, 0.007 * S, 0.010 * S, 0.0025 * S, 1, 2.4);
  for (const [li, lx] of [-0.026, -0.006, 0.014, 0.034].entries()) {
    const useAmber = li === 2;
    const led = makeMesh(`lto_status_led_${li + 1}`, ledLensGeo, useAmber ? matLedAmber : matLed, false);
    led.position.set(lx * S + L.ctrlW * 0.05, L.ctrlCenterY + 0.008 * S, L.ctrlFrontZ + 0.003 * S);
    animGroup.add(led);
  }
  ledLensGeo.dispose();

  // Front Intake Louver Slats (Below LEDs)
  const louverGeo = makeRoundedBox(0.088 * S, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.4);
  for (const [vi, vy] of [-0.006, -0.014].entries()) {
    const slat = makeMesh(`lto_front_louver_${vi + 1}`, louverGeo, matDark);
    slat.position.set(L.ctrlW * 0.06, L.ctrlCenterY + vy * S, L.ctrlFrontZ + 0.003 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Tactile Eject / Unload Button (Right of lower control fascia)
  const btnX = L.ctrlW * 0.34;
  const btnCollarGeo = makeLatheProfile([[0, 0], [L.rBtn * 1.28, 0], [L.rBtn * 1.18, 0.009 * S], [0, 0.009 * S]], 16);
  const btnCollar = makeMesh('lto_eject_btn_collar', btnCollarGeo, matSteel);
  btnCollar.rotation.x = Math.PI * 0.5;
  btnCollar.position.set(btnX, L.ctrlCenterY, L.ctrlFrontZ);
  animGroup.add(btnCollar);
  btnCollarGeo.dispose();

  const btnCapGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn * 0.92, 0.013 * S], [0, 0.013 * S]], 16);
  const btnCap = markNamedPart(makeMesh('lto_eject_button', btnCapGeo, matCartAccent));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(btnX, L.ctrlCenterY, L.ctrlFrontZ + 0.002 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // 3. Hinged Tape-Slot Dust Flap (Inward-Swinging Top Hinge)
  const flapOpenRad = ejectAmount > 0.02 ? 1.38 : 0.0;
  const slotFlapPivot = markNamedPart(mountPivotAtLocal('slot_flap_pivot', animGroup, [0, L.flapHingeY, L.flapHingeZ], {
    role: 'slot_dust_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: ejectAmount > 0.02 ? 1 : 0
  }));
  const slotFlapOffset = makeOffsetGroup(slotFlapPivot, 'slot_flap_offset', { rot: [flapOpenRad, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, 0.007 * S, 0.002 * S, 1, 2.4));
  const flapMesh = markNamedPart(makeMesh('lto_slot_dust_flap', flapGeo, matBezel));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  slotFlapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapStripeGeo = makeRoundedBox(L.flapW * 0.62, 0.006 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const flapStripe = makeMesh('lto_slot_flap_stripe', flapStripeGeo, matSteel);
  flapStripe.position.set(0, -L.flapH * 0.5, 0.004 * S);
  slotFlapOffset.add(flapStripe);
  flapStripeGeo.dispose();

  // 4. Prismatic-Slide LTO Ultrium Tape Cartridge
  const cartridgePivot = markNamedPart(mountPivotAtLocal('drawer_cartridge_pivot', animGroup, [0, L.cartCenterY, L.cartRestCenterZ], {
    role: 'cartridge_eject_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.cartSlideMax] },
    defaultOpenRatio: ejectAmount
  }));
  const cartridgeOffset = makeOffsetGroup(cartridgePivot, 'cartridge_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, ejectAmount * L.cartSlideMax]
  });

  const cartShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, L.cartH, L.cartD, 0.005 * S, 2, 2.5));
  const cartShell = markNamedPart(makeMesh('lto_cartridge_shell', cartShellGeo, matCartridge));
  cartridgeOffset.add(cartShell);
  cartShellGeo.dispose();

  // Color-coded front cartridge spine & tactile grip ribs
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.008 * S, L.cartH * 0.56, 0.012 * S, 0.003 * S, 1, 2.4));
  const spineMesh = makeMesh('lto_cartridge_spine', spineGeo, matCartAccent);
  spineMesh.position.set(0, 0, L.cartD * 0.5 + 0.002 * S);
  cartridgeOffset.add(spineMesh);
  spineGeo.dispose();

  // Red write-protect slider switch on right side of cartridge front
  const wpGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const wpSwitch = makeMesh('lto_cartridge_write_protect', wpGeo, matLedAmber);
  wpSwitch.position.set(L.cartW * 0.36, 0, L.cartD * 0.5 + 0.005 * S);
  cartridgeOffset.add(wpSwitch);
  wpGeo.dispose();

  // Side grip notches on cartridge
  const gripGeo = makeRoundedBox(0.006 * S, L.cartH * 0.72, 0.008 * S, 0.0015 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const [gi, gz] of [0.18, 0.28, 0.38].entries()) {
      const grip = makeMesh(`lto_cart_grip_${sx > 0 ? 'l' : 'r'}_${gi + 1}`, gripGeo, matDark);
      grip.position.set(sx * (L.cartW * 0.5 + 0.001 * S), 0, L.cartD * gz);
      cartridgeOffset.add(grip);
    }
  }
  gripGeo.dispose();

  // Top barcode / generation label decal on LTO cartridge
  mountSurfaceDecal('lto_cartridge_top_label', cartShell, matCartLabel, [L.cartW * 0.76, L.cartD * 0.54], {
    face: '+y',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0035 * S,
    parent: cartridgeOffset
  });

  // 5. Side Ventilation Louver Panels (Recessed along +X and -X)
  for (const sx of [-1, 1]) {
    const ventGeo = makeRecessedPanel(0.014 * S, L.bodyH * 0.56, L.rearChassisD * 0.58, 0.010 * S, 0.008 * S, 0.003 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const ventMesh = makeMesh(`lto_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matDark);
    ventMesh.position.set(sx * (L.bodyW * 0.5 + 0.001 * S), L.centerY, L.rearChassisZ);
    animGroup.add(ventMesh);
    ventGeo.dispose();
  }

  // 6. Optional Rack-Mount Ears, Knurled Thumbscrews & Front Pull Handles
  if (hasRackEars) {
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.earW * 0.5, L.bodyH * 0.46],
        [L.earW * 0.5, L.bodyH * 0.46],
        [L.earW * 0.5, -L.bodyH * 0.46],
        [-L.earW * 0.5, -L.bodyH * 0.46]
      ],
      L.earD, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const thumbGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 12);

    for (const sx of [-1, 1]) {
      const earX = sx * (L.bezelW * 0.5 + L.earW * 0.5 - 0.008 * S);
      const ear = markNamedPart(makeMesh(`lto_rack_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel));
      ear.position.set(earX, L.centerY, L.bezelCollarZ + 0.002 * S);
      animGroup.add(ear);

      for (const sy of [-1, 1]) {
        const ts = makeMesh(`lto_rack_thumbscrew_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, thumbGeo, matDark);
        ts.rotation.x = Math.PI * 0.5;
        ts.position.set(earX + sx * 0.006 * S, L.centerY + sy * (L.bodyH * 0.30), L.bezelCollarZ + L.earD * 0.5);
        animGroup.add(ts);
      }

      const hZ0 = L.bezelCollarZ + L.earD * 0.4;
      const hZ1 = hZ0 + 0.036 * S;
      const handleGeo = makeTaperedTube([
        [earX, L.centerY + L.bodyH * 0.24, hZ0],
        [earX, L.centerY + L.bodyH * 0.24, hZ1],
        [earX, L.centerY - L.bodyH * 0.24, hZ1],
        [earX, L.centerY - L.bodyH * 0.24, hZ0]
      ], L.rHandle, 18, 10, { capEnds: true });
      const handle = markNamedPart(makeMesh(`lto_rack_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    earGeo.dispose();
    thumbGeo.dispose();
  }

  // 7. Rear Service & I/O Deck (-Z Back-3/4 Detail)
  // Rear Cooling Fan Exhaust Bezel + Blades + Guard Ring (Rear-Left)
  const fanX = -L.bodyW * 0.27;
  const fanShroudGeo = makeLatheProfile([
    [L.rFan * 0.84, 0], [L.rFan, 0], [L.rFan, 0.014 * S], [L.rFan * 0.84, 0.014 * S], [L.rFan * 0.84, 0]
  ], 20);
  const fanShroud = markNamedPart(makeMesh('lto_rear_fan_shroud', fanShroudGeo, matDark));
  fanShroud.rotation.x = -Math.PI * 0.5;
  fanShroud.position.set(fanX, L.centerY, L.rearBackZ - 0.001 * S);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const fanHubGeo = makeLatheProfile([[0, 0], [L.rFan * 0.28, 0], [L.rFan * 0.24, 0.012 * S], [0, 0.012 * S]], 12);
  const fanHub = makeMesh('lto_rear_fan_hub', fanHubGeo, matSteel);
  fanHub.rotation.x = -Math.PI * 0.5;
  fanHub.position.set(fanX, L.centerY, L.rearBackZ - 0.002 * S);
  animGroup.add(fanHub);
  fanHubGeo.dispose();

  const bladeGeo = makeRoundedBox(L.rFan * 0.56, 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  for (let b = 0; b < 5; b++) {
    const ang = (b / 5) * Math.PI * 2;
    const blade = makeMesh(`lto_rear_fan_blade_${b + 1}`, bladeGeo, matBezel);
    blade.position.set(
      fanX + Math.cos(ang) * L.rFan * 0.48,
      L.centerY + Math.sin(ang) * L.rFan * 0.48,
      L.rearBackZ - 0.006 * S
    );
    blade.rotation.set(0.28, 0, ang);
    animGroup.add(blade);
  }
  bladeGeo.dispose();

  const fanGuard = makeMesh('lto_rear_fan_guard', new THREE.TorusGeometry(L.rFan * 0.62, 0.003 * S, 6, 18), matSteel);
  fanGuard.position.set(fanX, L.centerY, L.rearBackZ - 0.013 * S);
  animGroup.add(fanGuard);

  // Dual Mini-SAS / Fibre Channel Data Ports (Rear-Center)
  const sasShieldGeo = makeRecessedPanel(0.036 * S, 0.022 * S, 0.014 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' });
  const linkLedGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const [pi, px] of [0.005, 0.056].entries()) {
    const port = markNamedPart(makeMesh(`lto_rear_sas_port_${pi + 1}`, sasShieldGeo, matSteel));
    port.position.set(px * S, L.centerY + 0.022 * S, L.rearBackZ - 0.004 * S);
    animGroup.add(port);

    const linkLed = makeMesh(`lto_rear_link_led_${pi + 1}`, linkLedGeo, pi === 0 ? matLed : matLedAmber, false);
    linkLed.position.set(px * S, L.centerY + 0.042 * S, L.rearBackZ - 0.006 * S);
    animGroup.add(linkLed);
  }
  sasShieldGeo.dispose();
  linkLedGeo.dispose();

  // Rear Compliance & Serial Rating Plate (Below SAS ports)
  mountSurfaceDecal('lto_rear_serial_plate', chassisMesh, matRearPlate, [0.105 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [-0.032 * S, -0.034 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // IEC C14 AC Power Inlet + 3 Brass Prongs (Rear-Right)
  const iecX = L.bodyW * 0.30;
  const iecGeo = makeRecessedPanel(0.046 * S, 0.034 * S, 0.016 * S, 0.005 * S, 0.010 * S, 0.002 * S, { upAxis: '-z' });
  const iecMesh = markNamedPart(makeMesh('lto_rear_iec_inlet', iecGeo, matDark));
  iecMesh.position.set(iecX, L.centerY - 0.024 * S, L.rearBackZ - 0.005 * S);
  animGroup.add(iecMesh);
  iecGeo.dispose();

  const prongGeo = makeRoundedBox(0.004 * S, 0.008 * S, 0.008 * S, 0.001 * S, 1, 2.2);
  for (const [k, px, py] of [[1, -0.010, -0.005], [2, 0.010, -0.005], [3, 0, 0.006]]) {
    const prong = makeMesh(`lto_iec_prong_${k}`, prongGeo, matBrass);
    prong.position.set(iecX + px * S, L.centerY - 0.024 * S + py * S, L.rearBackZ - 0.006 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // Articulated Rear Power Rocker Switch (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [iecX, L.centerY + 0.028 * S, L.rearBackZ - 0.004 * S], {
    role: 'power_rocker_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] },
    defaultOpenRatio: nightMode ? 1 : 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'power_rocker_offset', { rot: [nightMode ? -0.26 : 0.22, 0, 0] });
  const rockerGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const rockerMesh = markNamedPart(makeMesh('lto_rear_power_switch', rockerGeo, matCartAccent));
  rockerMesh.position.set(0, 0, -0.005 * S);
  leverOffset.add(rockerMesh);
  rockerGeo.dispose();

  // Rear chassis screws
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rScr = makeMesh(`lto_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matSteel);
      rScr.rotation.x = -Math.PI * 0.5;
      rScr.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.centerY + sy * (L.bodyH * 0.5 - 0.018 * S), L.rearBackZ - 0.001 * S);
      animGroup.add(rScr);
    }
  }
  screwGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.bayCenterZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.015 * S, -0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.005 * S, L.centerY + 0.022 * S, L.rearBackZ - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_lto_tape_drive_body',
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