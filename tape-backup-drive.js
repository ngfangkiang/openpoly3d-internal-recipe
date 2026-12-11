// Asset: tape_backup_drive | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
export const meta = {
  id: 'tape_backup_drive',
  name: 'Tape Backup Drive',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'server', 'tape_drive', 'backup', 'storage', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding lower tape tray for cartridges or small data pickups',
    slot_1: 'Center of upper magnetic reel bay between twin tape spools',
    top_stack: 'Top chassis deck for stacking companion drives, terminals, or spare cartridges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beige_classic',
      options: ['beige_classic', 'server_obsidian', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    driveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.02,
      step: 0.04
    },
    hasTapeCartridge: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Archival Beige',
      values: { colorway: 'beige_classic', accentColor: '', driveWidth: 0.78, hasTapeCartridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Unit',
      values: { colorway: 'server_obsidian', accentColor: '', driveWidth: 0.62, hasTapeCartridge: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Mainframe Loader',
      values: { colorway: 'industrial_amber', accentColor: '', driveWidth: 1.02, hasTapeCartridge: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Datacenter Active',
      values: { colorway: 'server_obsidian', accentColor: '#00E5FF', driveWidth: 0.82, hasTapeCartridge: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Deck',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', driveWidth: 0.94, hasTapeCartridge: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'lto_tape_cartridge_stack',
    'crt_server_terminal',
    'rackmount_patch_panel',
    'retro_dot_matrix_printer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beige_classic', 'server_obsidian', 'industrial_amber'], 'beige_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const driveWidth = clamp(options.driveWidth, 0.62, 1.02, 0.78);
  const hasTapeCartridge = options.hasTapeCartridge !== undefined ? Boolean(options.hasTapeCartridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, driveWidth, hasTapeCartridge, openAmount, nightMode, scale: scaleVal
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
    beige_classic:    { chassis: '#D8CEBC', trim: '#505864', bay: '#262C35', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2E333B', cart: '#2F6FD6', led: '#00E5FF', glass: '#8FD3F4' },
    server_obsidian:  { chassis: '#3C434E', trim: '#232830', bay: '#171B22', metal: '#9AA8B8', brass: '#D9A74A', rubber: '#1E2228', cart: '#C93B4B', led: '#3FB950', glass: '#7BC4E8' },
    industrial_amber: { chassis: '#6D7682', trim: '#3A414A', bay: '#22272F', metal: '#C2CCD6', brass: '#E0A83E', rubber: '#2B3038', cart: '#D97B29', led: '#FF9E2C', glass: '#95D6F2' }
  };
  const pal = PALETTES[colorway] || PALETTES.beige_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = driveWidth * S;
  const bodyD = 0.54 * S;
  const footH = 0.036 * S;
  const lowerH = 0.21 * S;
  const upperH = 0.37 * S;
  const bodyH = lowerH + upperH;
  const bayW = bodyW * 0.94;
  const bayH = upperH * 0.96;
  const bayD = 0.16 * S;
  const bayRecessD = 0.115 * S;
  const bayFrontZ = bodyD * 0.5 + 0.012 * S;
  const bayCenterZ = bayFrontZ - bayD * 0.5;
  const bayBackZ = bayFrontZ - bayD;
  const bayInteriorBackZ = bayFrontZ - bayRecessD;
  const upperCenterY = footH + lowerH + upperH * 0.5;
  const lowerCenterY = footH + lowerH * 0.5;
  const rReel = Math.min(bayW * 0.195, bayH * 0.33);
  const reelSpacingX = Math.max(rReel + 0.028 * S, bayW * 0.235);
  const reelCenterY = upperCenterY + 0.022 * S;
  const slotW = bodyW * 0.44;
  const slotH = lowerH * 0.54;
  const slotD = 0.044 * S;
  const slotCenterX = -bodyW * 0.21;
  const slotCenterY = lowerCenterY + 0.004 * S;
  const slotFrontZ = bodyD * 0.5 + 0.022 * S;
  const screenW = bodyW * 0.32;
  const screenH = lowerH * 0.46;
  const screenCenterX = bodyW * 0.24;
  const screenCenterY = lowerCenterY + 0.020 * S;
  const topY = footH + bodyH;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.4);

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, upperH, bodyH,
    bayW, bayH, bayD, bayRecessD, bayFrontZ, bayCenterZ, bayBackZ, bayInteriorBackZ,
    upperCenterY, lowerCenterY, rReel, reelSpacingX, reelCenterY,
    slotW, slotH, slotD, slotCenterX, slotCenterY, slotFrontZ,
    screenW, screenH, screenCenterX, screenCenterY, topY, smooth
  });

  const matChassis = makeMat('mat_drive_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.48, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_drive_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.12
  });
  const matBay = makeMat('mat_drive_bay', 'secondary_trim', {
    color: pal.bay, roughness: 0.74, metalness: 0.06
  });
  const matRubber = makeMat('mat_drive_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_drive_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_drive_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_drive_tape', 'secondary_trim', {
    color: '#2A211E', roughness: 0.54, metalness: 0.14
  });
  const matCart = makeMat('mat_drive_cartridge', 'cloth_accent', {
    color: pal.cart, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_drive_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_drive_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarn = makeMat('mat_drive_led_warn', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.16, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_drive_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D5E78';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('LTO-ARCHIVE READY', 26, 58, w - 52);
    ctx2d.fillStyle = '#8CF4FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('VOL: 04-BKUP  120 MB/s', 26, 108, w - 52);
    ctx2d.fillStyle = '#163847';
    ctx2d.fillRect(26, 134, w - 52, 30);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(30, 138, (w - 60) * 0.78, 22);
    ctx2d.fillStyle = '#FFB74D';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SYNC: 78%  SCSI ID:04', 26, 206, w - 52);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matTopPlateDecal = makeCanvasDecal('mat_drive_top_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3039';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MYD ARCHIVE-9000', 20, 52, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAGNETIC TAPE BACKUP', 20, 92, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_drive_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('240V AC · 50/60Hz', 20, 48, w - 40);
    ctx2d.fillStyle = '#9AA8B8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SCSI-2 ULTRA · SN 0482', 20, 90, w - 40);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22, transparent: false });

  const matCartDecal = makeCanvasDecal('mat_drive_cart_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C222B';
    for (let i = 0; i < 16; i++) {
      const bw = i % 3 === 0 ? 8 : 4;
      ctx2d.fillRect(16 + i * 14, 14, bw, 46);
    }
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LTO-8 · VOL 04', 18, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beige_classic;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drive_chassis) matByName.mat_drive_chassis.color.set(p.chassis);
    if (matByName.mat_drive_trim) matByName.mat_drive_trim.color.set(p.trim);
    if (matByName.mat_drive_bay) matByName.mat_drive_bay.color.set(p.bay);
    if (matByName.mat_drive_metal) matByName.mat_drive_metal.color.set(p.metal);
    if (matByName.mat_drive_brass) matByName.mat_drive_brass.color.set(p.brass);
    if (matByName.mat_drive_rubber) matByName.mat_drive_rubber.color.set(p.rubber);
    if (matByName.mat_drive_cartridge) matByName.mat_drive_cartridge.color.set(p.cart);
    if (matByName.mat_drive_glass) matByName.mat_drive_glass.color.set(p.glass);
    if (matByName.mat_drive_led) {
      matByName.mat_drive_led.color.set(gHex);
      setDayEmissive(matByName.mat_drive_led, gHex, 0.35);
      setNightEmissive(matByName.mat_drive_led, gHex, 1.45);
    }
    if (matByName.mat_drive_led_warn) {
      setDayEmissive(matByName.mat_drive_led_warn, '#FF9E2C', 0.20);
      setNightEmissive(matByName.mat_drive_led_warn, '#FF9E2C', 1.15);
    }
    if (matByName.mat_drive_screen_decal) {
      setDayEmissive(matByName.mat_drive_screen_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_drive_screen_decal, gHex, 1.05);
    }
  });

  // 1. Primary Chassis Massing (Lower Console + Upper Rear Enclosure + Hollow Front Reel Bay)
  const lowerBodyGeo = makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.022 * S, 2, L.smooth);
  const lowerBody = markNamedPart(makeMesh('drive_lower_chassis', lowerBodyGeo, matChassis));
  lowerBody.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const upperRearD = L.bayBackZ - (-L.bodyD * 0.5) + 0.014 * S;
  const upperRearGeo = makeRoundedBox(L.bodyW, L.upperH + 0.014 * S, upperRearD, 0.022 * S, 2, L.smooth);
  const upperRear = markNamedPart(makeMesh('drive_upper_enclosure', upperRearGeo, matChassis));
  upperRear.position.set(0, L.upperCenterY - 0.005 * S, -L.bodyD * 0.5 + upperRearD * 0.5);
  animGroup.add(upperRear);
  upperRearGeo.dispose();

  const reelBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.036 * S, L.bayRecessD, 0.012 * S, { face: '+z' });
  const reelBay = markNamedPart(makeMesh('drive_reel_bay', reelBayGeo, matBay));
  reelBay.position.set(0, L.upperCenterY, L.bayCenterZ);
  animGroup.add(reelBay);
  reelBayGeo.dispose();

  // Outer trim collar around the upper reel bay
  const bayTrimTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.026 * S, L.bayD + 0.018 * S, 0.008 * S, 2, 2.6));
  const bayTrimTop = makeMesh('drive_bay_crown', bayTrimTopGeo, matTrim);
  bayTrimTop.position.set(0, L.topY - 0.004 * S, L.bayCenterZ);
  animGroup.add(bayTrimTop);
  bayTrimTopGeo.dispose();

  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.022 * S, L.bodyD + 0.018 * S, 0.007 * S, 2, 2.6));
  const waistTrim = makeMesh('drive_waist_band', waistTrimGeo, matTrim);
  waistTrim.position.set(0, L.footH + L.lowerH, 0.004 * S);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  // 4 Rubber Isolation Feet + Corner Bolts
  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, 0.012 * S], [0.038 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`drive_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.075 * S), 0, sz * (L.bodyD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Twin Magnetic Tape Reels + Read/Write Head + Tension Rollers + Tape Path
  const rHub = L.rReel * 0.34;
  const rSpool = L.rReel * 0.78;
  const flangeBackGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rReel, -0.018 * S], [L.rReel, -0.010 * S], [rHub, -0.010 * S], [0, -0.010 * S]
  ], 24);
  flangeBackGeo.rotateX(Math.PI * 0.5);

  const tapeSpoolGeo = makeLatheProfile([
    [0, -0.012 * S], [rSpool, -0.012 * S], [rSpool, 0.012 * S], [0, 0.012 * S]
  ], 22);
  tapeSpoolGeo.rotateX(Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, -0.022 * S], [rHub * 0.92, -0.022 * S], [rHub, 0.018 * S], [rHub * 0.72, 0.028 * S], [0, 0.028 * S]
  ], 18);
  hubCapGeo.rotateX(Math.PI * 0.5);

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rReel * 0.88, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const rimRingGeo = new THREE.TorusGeometry(L.rReel * 0.94, 0.008 * S, 8, 24);
  const spindleGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.056 * S], [0, 0.056 * S]
  ], 12);
  spindleGeo.rotateX(Math.PI * 0.5);

  const reelZ = L.bayInteriorBackZ + 0.046 * S;
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const rx = sx * L.reelSpacingX;
    const spindle = makeMesh(`reel_spindle_${side}`, spindleGeo, matTrim);
    spindle.position.set(rx, L.reelCenterY, L.bayInteriorBackZ - 0.010 * S);
    animGroup.add(spindle);

    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${side}_pivot`, animGroup, [rx, L.reelCenterY, reelZ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));

    const backFlange = makeMesh(`reel_flange_${side}`, flangeBackGeo, matMetal);
    reelPivot.add(backFlange);

    const spool = makeMesh(`reel_tape_spool_${side}`, tapeSpoolGeo, matTape);
    reelPivot.add(spool);

    const rim = makeMesh(`reel_front_rim_${side}`, rimRingGeo, matMetal);
    rim.position.set(0, 0, 0.015 * S);
    reelPivot.add(rim);

    const hub = makeMesh(`reel_hub_${side}`, hubCapGeo, matBrass);
    reelPivot.add(hub);

    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 + (side === 'l' ? 0.35 : -0.35);
      const spoke = makeMesh(`reel_spoke_${side}_${k + 1}`, spokeGeo, matMetal);
      spoke.position.set(Math.cos(ang) * L.rReel * 0.48, Math.sin(ang) * L.rReel * 0.48, 0.015 * S);
      spoke.rotation.z = ang;
      reelPivot.add(spoke);
    }
  }
  flangeBackGeo.dispose(); tapeSpoolGeo.dispose(); hubCapGeo.dispose();
  spokeGeo.dispose(); rimRingGeo.dispose(); spindleGeo.dispose();

  // Read/Write Magnetic Head Block + Twin Tension Guide Rollers
  const headY = L.upperCenterY - L.bayH * 0.28;
  const headBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.066 * S, 0.068 * S, 0.010 * S, 2, 2.5));
  const headBase = markNamedPart(makeMesh('tape_rw_head_block', headBaseGeo, matTrim));
  headBase.position.set(0, headY, L.bayInteriorBackZ + 0.028 * S);
  animGroup.add(headBase);
  headBaseGeo.dispose();

  const headCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const headCore = makeMesh('tape_rw_head_brass', headCoreGeo, matBrass);
  headCore.position.set(0, headY + 0.022 * S, reelZ);
  animGroup.add(headCore);
  headCoreGeo.dispose();

  const rRoller = 0.019 * S;
  const rollerGeo = makeLatheProfile([
    [0, -0.036 * S], [rRoller * 1.18, -0.036 * S], [rRoller * 1.18, -0.028 * S],
    [rRoller, -0.026 * S], [rRoller, 0.016 * S],
    [rRoller * 1.18, 0.018 * S], [rRoller * 1.18, 0.026 * S], [0, 0.026 * S]
  ], 14);
  rollerGeo.rotateX(Math.PI * 0.5);

  const rollerX = L.reelSpacingX * 0.62;
  const rollerY = headY + 0.010 * S;
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const roller = makeMesh(`tape_guide_roller_${side}`, rollerGeo, matMetal);
    roller.position.set(sx * rollerX, rollerY, reelZ);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  // Continuous Magnetic Tape Ribbon threading from Left Reel -> Rollers -> Head -> Right Reel
  const tapePts = [
    [-L.reelSpacingX - rSpool * 0.35, L.reelCenterY - rSpool * 0.85, reelZ],
    [-rollerX - rRoller * 0.8, rollerY - rRoller * 0.5, reelZ],
    [-0.032 * S, headY + 0.044 * S, reelZ],
    [0, headY + 0.047 * S, reelZ],
    [0.032 * S, headY + 0.044 * S, reelZ],
    [rollerX + rRoller * 0.8, rollerY - rRoller * 0.5, reelZ],
    [L.reelSpacingX + rSpool * 0.35, L.reelCenterY - rSpool * 0.85, reelZ]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePts, 0.0022 * S, 24, 6, {
    profile: 'ribbon', aspect: 6.5, normalHint: [0, 0, 1]
  });
  const tapeRibbon = makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matTape, false);
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 3. Hinged Smoked-Acrylic Bay Door (door_l_pivot at -X, swings outward around -Y)
  const doorW = L.bayW * 0.96;
  const doorH = L.bayH * 0.94;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.upperCenterY, L.bayFrontZ + 0.006 * S], {
    role: 'bay_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.013 * S, -0.024 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const [hi, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(0, hy, 0);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const barT = 0.024 * S;
  const doorDepth = 0.018 * S;
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, barT, doorDepth, 0.005 * S, 1, 2.8));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barT, doorH - barT * 1.6, doorDepth, 0.005 * S, 1, 2.8));
  const topBar = makeMesh('door_frame_top', hBarGeo, matMetal);
  topBar.position.set(doorW * 0.5, doorH * 0.5 - barT * 0.5, doorDepth * 0.5);
  doorOffset.add(topBar);
  const botBar = makeMesh('door_frame_bot', hBarGeo, matMetal);
  botBar.position.set(doorW * 0.5, -doorH * 0.5 + barT * 0.5, doorDepth * 0.5);
  doorOffset.add(botBar);
  const leftBar = makeMesh('door_frame_l', vBarGeo, matMetal);
  leftBar.position.set(barT * 0.5, 0, doorDepth * 0.5);
  doorOffset.add(leftBar);
  const rightBar = makeMesh('door_frame_r', vBarGeo, matMetal);
  rightBar.position.set(doorW - barT * 0.5, 0, doorDepth * 0.5);
  doorOffset.add(rightBar);
  hBarGeo.dispose(); vBarGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - barT * 1.7, doorH - barT * 1.7, 0.008 * S, 0.003 * S, 1, 2.8);
  const doorGlass = markNamedPart(makeMesh('door_acrylic_window', doorGlassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, doorDepth * 0.5);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const latch = markNamedPart(makeMesh('door_latch_handle', latchGeo, matBrass));
  latch.position.set(doorW - 0.006 * S, 0, doorDepth + 0.010 * S);
  doorOffset.add(latch);
  latchGeo.dispose();

  // 4. Lower Front Console: Sliding Cartridge Slot + Telemetry OLED + Tactile Controls
  const slotBezelGeo = makeRecessedPanel(L.slotW, L.slotH, L.slotD, 0.016 * S, L.slotD * 0.62, 0.006 * S, { face: '+z' });
  const slotBezel = markNamedPart(makeMesh('cartridge_slot_bezel', slotBezelGeo, matTrim));
  slotBezel.position.set(L.slotCenterX, L.slotCenterY, L.slotFrontZ - L.slotD * 0.5);
  animGroup.add(slotBezel);
  slotBezelGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tape_pivot', animGroup, [L.slotCenterX, L.slotCenterY, L.slotFrontZ - 0.010 * S], {
    role: 'cartridge_eject_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tape_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.12 * S]
  });

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.036 * S, 0.016 * S, 0.095 * S, 0.004 * S, 1, 2.8));
  const trayLip = makeMesh('cartridge_tray_sled', trayLipGeo, matMetal);
  trayLip.position.set(0, -L.slotH * 0.28, -0.024 * S);
  drawerOffset.add(trayLip);
  trayLipGeo.dispose();

  if (hasTapeCartridge) {
    const cartW = L.slotW - 0.052 * S;
    const cartH = L.slotH - 0.044 * S;
    const cartD = 0.145 * S;
    const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(cartW, cartH, cartD, 0.008 * S, 2, 2.5));
    const cartMesh = markNamedPart(makeMesh('tape_cartridge_body', cartGeo, matCart));
    cartMesh.position.set(0, 0.004 * S, -cartD * 0.34);
    drawerOffset.add(cartMesh);
    cartGeo.dispose();

    const wpTabGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.8);
    const wpTab = makeMesh('cartridge_write_protect', wpTabGeo, matBrass);
    wpTab.position.set(-cartW * 0.38, 0.004 * S, cartD * 0.16 + 0.004 * S);
    drawerOffset.add(wpTab);
    wpTabGeo.dispose();

    mountSurfaceDecal('cartridge_front_label', cartMesh, matCartDecal, [cartW * 0.62, cartH * 0.64], {
      face: '+z',
      offsetUV: [0.018 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: drawerOffset
    });

    // Spare 2-Cartridge Top Archival Caddy (asymmetric hero accent on top-left)
    const caddyBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.028 * S, 0.17 * S, 0.007 * S, 1, 2.6));
    const caddyBase = markNamedPart(makeMesh('top_cartridge_caddy', caddyBaseGeo, matTrim));
    caddyBase.position.set(-L.bodyW * 0.25, L.topY + 0.012 * S, -0.06 * S);
    animGroup.add(caddyBase);
    caddyBaseGeo.dispose();

    const spareCartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.030 * S, 0.125 * S, 0.006 * S, 1, 2.6));
    for (let sc = 0; sc < 2; sc++) {
      const spare = makeMesh(`spare_cartridge_${sc + 1}`, spareCartGeo, sc === 0 ? matCart : matMetal);
      spare.position.set(-L.bodyW * 0.25 + (sc === 1 ? 0.008 * S : 0), L.topY + 0.040 * S + sc * 0.032 * S, -0.06 * S);
      spare.rotation.y = sc === 1 ? 0.09 : -0.04;
      animGroup.add(spare);
    }
    spareCartGeo.dispose();
  }

  // Right Console: Recessed OLED Telemetry Screen + 3 Pushbuttons + 3 Status LEDs
  const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.026 * S, L.screenH + 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const screenBezel = markNamedPart(makeMesh('telemetry_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(L.screenCenterX, L.screenCenterY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.screenW, L.screenH, 0.010 * S, 0.003 * S, 1, 2.8);
  const screenBacking = makeMesh('telemetry_screen_glass', screenBackingGeo, matBay);
  screenBacking.position.set(L.screenCenterX, L.screenCenterY, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('telemetry_oled_display', screenBacking, matScreenDecal, [L.screenW * 0.94, L.screenH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const btnY = L.lowerCenterY - L.lowerH * 0.30;
  for (let b = 0; b < 3; b++) {
    const bx = L.screenCenterX - L.screenW * 0.32 + b * (L.screenW * 0.32);
    const btn = makeMesh(`console_btn_${b + 1}`, btnGeo, b === 0 ? matBrass : matMetal);
    btn.position.set(bx, btnY, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(btn);

    const led = makeMesh(`status_led_${b + 1}`, ledGeo, b === 2 ? matLedWarn : matLed, false);
    led.position.set(bx, L.screenCenterY + L.screenH * 0.5 + 0.022 * S, L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(led);
  }
  btnGeo.dispose(); ledGeo.dispose();

  // 5. Side Rack-Mount Handles + Side Intake Louvers (±X)
  const sideVentGeo = makeRecessedPanel(0.024 * S, L.upperH * 0.56, L.bodyD * 0.44, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
  const sideVentGeoNeg = makeRecessedPanel(0.024 * S, L.upperH * 0.56, L.bodyD * 0.44, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.6));

  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const vent = makeMesh(`side_intake_vent_${side}`, sx > 0 ? sideVentGeo : sideVentGeoNeg, matTrim);
    vent.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.upperCenterY, -0.05 * S);
    animGroup.add(vent);

    const hx = sx * (L.bodyW * 0.5 + 0.032 * S);
    for (const [pi, py] of [[1, L.lowerCenterY + 0.055 * S], [2, L.lowerCenterY - 0.055 * S]]) {
      const post = makeMesh(`side_handle_post_${side}_${pi}`, handlePostGeo, matMetal);
      post.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), py, L.bodyD * 0.5 - 0.075 * S);
      animGroup.add(post);
    }
    makeStrutBetween(
      `side_carry_handle_${side}`,
      [hx, L.lowerCenterY - 0.058 * S, L.bodyD * 0.5 - 0.075 * S],
      [hx, L.lowerCenterY + 0.058 * S, L.bodyD * 0.5 - 0.075 * S],
      0.011 * S, matRubber, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
  }
  sideVentGeo.dispose(); sideVentGeoNeg.dispose(); handlePostGeo.dispose();

  // 6. Top Deck Polish: Heat-Sink Cooling Ribs + Asset Nameplate Decal
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.36, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (let r = 0; r < 5; r++) {
    const rib = makeMesh(`top_heatsink_rib_${r + 1}`, ribGeo, matTrim);
    rib.position.set(L.bodyW * 0.22, L.topY + 0.006 * S, -L.bodyD * 0.34 + r * 0.042 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  mountSurfaceDecal('top_brand_nameplate', upperRear, matTopPlateDecal, [0.22 * S, 0.095 * S], {
    face: '+y',
    offsetUV: [L.bodyW * 0.22, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Rear Service Panel Polish (-Z): Exhaust Fan, Twin SCSI-50 Ports, Power Socket & Spec Plate
  const rearZ = -L.bodyD * 0.5;
  const rFan = 0.088 * S;
  const fanShroudGeo = makeLatheProfile([
    [0, 0], [rFan * 1.15, 0], [rFan * 1.15, 0.024 * S], [rFan * 0.94, 0.024 * S],
    [rFan * 0.94, 0.008 * S], [0, 0.008 * S]
  ], 20);
  fanShroudGeo.rotateX(-Math.PI * 0.5);
  const fanShroud = markNamedPart(makeMesh('rear_exhaust_fan_shroud', fanShroudGeo, matTrim));
  fanShroud.position.set(-L.bodyW * 0.22, L.upperCenterY + 0.02 * S, rearZ - 0.004 * S);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const fanHubGeo = makeLatheProfile([
    [0, 0], [rFan * 0.30, 0], [rFan * 0.28, 0.022 * S], [0, 0.022 * S]
  ], 12);
  fanHubGeo.rotateX(-Math.PI * 0.5);
  const fanHub = makeMesh('rear_exhaust_fan_hub', fanHubGeo, matMetal);
  fanHub.position.set(-L.bodyW * 0.22, L.upperCenterY + 0.02 * S, rearZ - 0.004 * S);
  animGroup.add(fanHub);
  fanHubGeo.dispose();

  const fanGrilleRingGeo = new THREE.TorusGeometry(rFan * 0.64, 0.005 * S, 6, 18);
  const fanGrilleRing = makeMesh('rear_fan_grille_ring', fanGrilleRingGeo, matMetal);
  fanGrilleRing.position.set(-L.bodyW * 0.22, L.upperCenterY + 0.02 * S, rearZ - 0.024 * S);
  animGroup.add(fanGrilleRing);
  fanGrilleRingGeo.dispose();

  const scsiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.018 * S], [0.056 * S, 0.018 * S], [0.048 * S, -0.018 * S], [-0.048 * S, -0.018 * S]],
    0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let p = 0; p < 2; p++) {
    const scsi = makeMesh(`rear_scsi_port_${p + 1}`, scsiGeo, matMetal);
    scsi.position.set(L.bodyW * 0.22, L.upperCenterY + 0.055 * S - p * 0.068 * S, rearZ - 0.010 * S);
    animGroup.add(scsi);
  }
  scsiGeo.dispose();

  const iecSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const iecSocket = makeMesh('rear_iec_power_inlet', iecSocketGeo, matRubber);
  iecSocket.position.set(L.bodyW * 0.24, L.lowerCenterY, rearZ - 0.008 * S);
  animGroup.add(iecSocket);
  iecSocketGeo.dispose();

  const pwrSwitchGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.020 * S, 0.004 * S, 1, 2.8);
  const pwrSwitch = makeMesh('rear_power_rocker', pwrSwitchGeo, matCart);
  pwrSwitch.position.set(L.bodyW * 0.12, L.lowerCenterY, rearZ - 0.010 * S);
  animGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', lowerBody, matRearPlateDecal, [0.22 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.22, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.reelCenterY, reelZ + 0.010 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drive_chassis',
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