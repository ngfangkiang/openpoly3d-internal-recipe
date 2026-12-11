// Asset: retro_floppy_disk | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// 3.5-inch stylized floppy disk with sliding brushed-steel shutter, write-protect switch, magnetic platter bay, rear spindle hub, and optional retro display cradle.
// Rig: hinge_mechanism (prismatic_slide shutter_pivot + write_protect_pivot) | Alignment: bottom-only

export const meta = {
  id: 'retro_floppy_disk',
  name: '3.5-Inch Retro Floppy Disk',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shutter', 'customizable_colorway', 'collectible_data'],
  sceneTags: ['retro_tech', 'floppy_disk', 'storage', 'computer', '90s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Exposed magnetic media window revealed when the metal shutter slides open',
    top_stack: 'Top edge of the floppy disk casing for stacking small props or status icons',
    slot_1: 'Front cradle tray slot for placing small retro accessories or data tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cobalt',
      options: ['classic_cobalt', 'beige_90s', 'translucent_cyber', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    diskThickness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shutterOpen: {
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
      label: 'Classic Cobalt 1.44MB',
      values: { colorway: 'classic_cobalt', accentColor: '', diskThickness: 1.0, hasDisplayStand: true, shutterOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim 90s Beige Disk',
      values: { colorway: 'beige_90s', accentColor: '', diskThickness: 0.80, hasDisplayStand: false, shutterOpen: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Chunky Obsidian Archive',
      values: { colorway: 'obsidian_pro', accentColor: '', diskThickness: 1.30, hasDisplayStand: true, shutterOpen: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cyber Neon Boot Disk',
      values: { colorway: 'translucent_cyber', accentColor: '#00E5FF', diskThickness: 1.05, hasDisplayStand: true, shutterOpen: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Shutter Loose Disk',
      values: { colorway: 'beige_90s', accentColor: '#FF9E2C', diskThickness: 1.15, hasDisplayStand: false, shutterOpen: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'floppy_disk_storage_box',
    'mechanical_beige_keyboard',
    'retro_desktop_pc_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cobalt', 'beige_90s', 'translucent_cyber', 'obsidian_pro'], 'classic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const diskThickness = clamp(options.diskThickness, 0.75, 1.35, 1.0);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const shutterOpen = clamp(options.shutterOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, diskThickness, hasDisplayStand, shutterOpen, nightMode, scale: scaleVal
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
    classic_cobalt:    { shell: '#2856A8', trim: '#222832', steel: '#C2CDD8', stand: '#D8D2C5', brass: '#D4A24C', led: '#3FB950', media: '#4A3123' },
    beige_90s:         { shell: '#D9D0BE', trim: '#3A3E46', steel: '#BCC7D2', stand: '#B8AF9E', brass: '#CFA049', led: '#FF9E2C', media: '#462E21' },
    translucent_cyber: { shell: '#236E7A', trim: '#1B222C', steel: '#B6C5D6', stand: '#262F3D', brass: '#D8A64E', led: '#00E5FF', media: '#3A2820' },
    obsidian_pro:      { shell: '#2D323B', trim: '#191D24', steel: '#C8D1DC', stand: '#424954', brass: '#E0AE52', led: '#FF3B6B', media: '#4E3426' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const diskW = 0.34 * S;
  const diskH = 0.355 * S;
  const diskD = 0.036 * diskThickness * S;
  const halfW = diskW * 0.5;
  const halfH = diskH * 0.5;
  const halfD = diskD * 0.5;
  const chamfer = 0.036 * S;

  const footH = 0.014 * S;
  const standW = diskW * 1.14;
  const standH = 0.068 * S;
  const standD = 0.145 * S;
  const diskBaseY = hasDisplayStand ? (footH + standH * 0.42) : 0.0;
  const diskCenterY = diskBaseY + halfH;
  const diskTopY = diskBaseY + diskH;

  const shutterW = 0.168 * S;
  const shutterH = 0.122 * S;
  const shutterThick = 0.005 * S;
  const shutterCenterY = diskTopY - shutterH * 0.5 + 0.003 * S;
  const shutterRestX = 0.020 * S;
  const shutterTravel = 0.066 * S;
  const shutterPlateZ = halfD + 0.013 * S;

  const winX = -0.022 * S;
  const winW = 0.056 * S;
  const winH = 0.088 * S;

  const wpX = -halfW + 0.036 * S;
  const wpY = diskBaseY + 0.040 * S;
  const wpTravel = 0.020 * S;

  const hdX = halfW - 0.036 * S;
  const hdY = diskBaseY + 0.040 * S;

  const labelW = 0.254 * S;
  const labelH = 0.178 * S;
  const labelY = diskBaseY + 0.106 * S;

  const rHub = 0.054 * S;
  const rFoot = 0.016 * S;
  const rBolt = 0.009 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, diskW, diskH, diskD, halfW, halfH, halfD, chamfer,
    footH, standW, standH, standD, diskBaseY, diskCenterY, diskTopY,
    shutterW, shutterH, shutterThick, shutterCenterY, shutterRestX, shutterTravel, shutterPlateZ,
    winX, winW, winH, wpX, wpY, wpTravel, hdX, hdY,
    labelW, labelH, labelY, rHub, rFoot, rBolt, smooth, hasDisplayStand
  });

  const matShell = makeMat('mat_floppy_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.50, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_floppy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_shutter_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matStand = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.stand, roughness: 0.64, metalness: 0.04, microKind: 'panel_lines'
  });
  const matMedia = makeMat('mat_magnetic_media', 'secondary_trim', {
    color: pal.media, roughness: 0.14, metalness: 0.34, hdrMetalness: 0.55
  });
  const matLed = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_floppy_shell) matByName.mat_floppy_shell.color.set(p.shell);
    if (matByName.mat_floppy_trim) matByName.mat_floppy_trim.color.set(p.trim);
    if (matByName.mat_shutter_steel) matByName.mat_shutter_steel.color.set(p.steel);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.stand);
    if (matByName.mat_magnetic_media) matByName.mat_magnetic_media.color.set(p.media);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.22);
      setNightEmissive(matByName.mat_led_core, lHex, 1.45);
    }
  });

  const bodyPts = [
    [-L.halfW, -L.halfH],
    [L.halfW, -L.halfH],
    [L.halfW, L.halfH - L.chamfer],
    [L.halfW - L.chamfer, L.halfH],
    [-L.halfW, L.halfH]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.diskD, 0.004 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('floppy_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.diskCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const winFrameGeo = makeRecessedPanel(L.winW, L.winH, 0.014 * S, 0.009 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' });
  const winFrameBackGeo = makeRecessedPanel(L.winW, L.winH, 0.014 * S, 0.009 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' });
  const platterGeo = makeRoundedBox(L.winW - 0.020 * S, L.winH - 0.020 * S, 0.006 * S, 0.002 * S, 1, 2.2);

  const winFrameFront = markNamedPart(makeMesh('media_window_front', winFrameGeo, matTrim));
  winFrameFront.position.set(L.winX, L.shutterCenterY, L.halfD);
  animGroup.add(winFrameFront);

  const winFrameBack = markNamedPart(makeMesh('media_window_back', winFrameBackGeo, matTrim));
  winFrameBack.position.set(L.winX, L.shutterCenterY, -L.halfD);
  animGroup.add(winFrameBack);

  const platterFront = makeMesh('magnetic_platter_front', platterGeo, matMedia);
  platterFront.position.set(L.winX, L.shutterCenterY, L.halfD + 0.002 * S);
  animGroup.add(platterFront);

  const platterBack = makeMesh('magnetic_platter_back', platterGeo, matMedia);
  platterBack.position.set(L.winX, L.shutterCenterY, -(L.halfD + 0.002 * S));
  animGroup.add(platterBack);
  winFrameGeo.dispose(); winFrameBackGeo.dispose(); platterGeo.dispose();

  const labelFrameGeo = makeRecessedPanel(L.labelW, L.labelH, 0.014 * S, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '+z' });
  const labelFrame = markNamedPart(makeMesh('floppy_label_frame', labelFrameGeo, matShell));
  labelFrame.position.set(0, L.labelY, L.halfD);
  animGroup.add(labelFrame);
  labelFrameGeo.dispose();

  const labelBedGeo = makeRoundedBox(L.labelW - 0.016 * S, L.labelH - 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const labelBed = makeMesh('floppy_label_bed', labelBedGeo, matStand);
  labelBed.position.set(0, L.labelY, L.halfD + 0.002 * S);
  animGroup.add(labelBed);
  labelBedGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_floppy_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E04F3E';
    ctx2d.fillRect(0, 0, w, Math.round(h * 0.24));
    ctx2d.fillStyle = '#F2A93B';
    ctx2d.fillRect(0, Math.round(h * 0.24), w, Math.round(h * 0.06));
    ctx2d.fillStyle = '#2A6BD6';
    ctx2d.fillRect(0, Math.round(h * 0.30), w, Math.round(h * 0.05));
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HD 1.44MB', 24, 52, w - 140);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('DISK 01', w - 24, 50, 120);
    ctx2d.strokeStyle = '#C6BFA8';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const ly = Math.round(h * (0.48 + i * 0.12));
      ctx2d.beginPath();
      ctx2d.moveTo(24, ly);
      ctx2d.lineTo(w - 24, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A3342';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPENPOLY OS v1.0', 28, Math.round(h * 0.46), w - 56);
    ctx2d.font = '24px monospace';
    ctx2d.fillStyle = '#3B5998';
    ctx2d.fillText('SYSTEM BOOT + TOOLS', 28, Math.round(h * 0.58), w - 56);
    ctx2d.fillText('DATE: 1995-08-24', 28, Math.round(h * 0.70), w - 56);
    ctx2d.fillStyle = '#7A7668';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('HIGH DENSITY · DOUBLE SIDED', 28, Math.round(h * 0.92), w - 56);
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.0, transparent: false });

  mountSurfaceDecal('floppy_front_label', labelBed, matLabelDecal, [L.labelW - 0.024 * S, L.labelH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const arrowPts = [
    [0, 0.016 * S],
    [0.014 * S, -0.010 * S],
    [-0.014 * S, -0.010 * S]
  ];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.012 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const arrowMesh = makeMesh('insert_direction_arrow', arrowGeo, matTrim);
  arrowMesh.position.set(-L.halfW + 0.036 * S, L.diskTopY - 0.032 * S, L.halfD + 0.001 * S);
  animGroup.add(arrowMesh);
  arrowGeo.dispose();

  const hdBezelGeo = makeRecessedPanel(0.030 * S, 0.030 * S, L.diskD + 0.012 * S, 0.007 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' });
  const hdBezel = markNamedPart(makeMesh('hd_sense_hole', hdBezelGeo, matTrim));
  hdBezel.position.set(L.hdX, L.hdY, 0);
  animGroup.add(hdBezel);
  hdBezelGeo.dispose();

  const wpBayGeo = makeRecessedPanel(0.032 * S, 0.052 * S, L.diskD + 0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' });
  const wpBay = markNamedPart(makeMesh('write_protect_bay', wpBayGeo, matTrim));
  wpBay.position.set(L.wpX, L.wpY + L.wpTravel * 0.5, 0);
  animGroup.add(wpBay);
  wpBayGeo.dispose();

  const wpPivot = markNamedPart(mountPivotAtLocal('write_protect_pivot', animGroup, [L.wpX, L.wpY, 0], {
    role: 'switch_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.wpTravel] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const wpOffset = makeOffsetGroup(wpPivot, 'write_protect_offset', {
    rot: [0, 0, 0],
    pos: [0, nightMode ? L.wpTravel : 0, 0]
  });

  const wpTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, L.diskD + 0.018 * S, 0.003 * S, 1, 2.4));
  const wpTab = makeMesh('write_protect_tab', wpTabGeo, matBrass);
  wpOffset.add(wpTab);
  wpTabGeo.dispose();

  const wpLedGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const wpLed = makeMesh('write_protect_indicator', wpLedGeo, matLed, false);
  wpLed.position.set(0, 0, L.halfD + 0.010 * S);
  wpOffset.add(wpLed);
  wpLedGeo.dispose();

  const ribGeo = makeRoundedBox(0.010 * S, 0.007 * S, L.diskD * 0.58, 0.002 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const rib = makeMesh(`side_grip_rib_${sx > 0 ? 'r' : 'l'}_${i + 1}`, ribGeo, matTrim);
      rib.position.set(sx * (L.halfW + 0.002 * S), L.diskCenterY - 0.045 * S + i * 0.016 * S, 0);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const hubProfile = [
    [0, 0],
    [L.rHub, 0],
    [L.rHub, 0.006 * S],
    [L.rHub * 0.88, 0.009 * S],
    [L.rHub * 0.36, 0.009 * S],
    [L.rHub * 0.30, 0.005 * S],
    [0, 0.005 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 24);
  const hubMesh = markNamedPart(makeMesh('rear_spindle_hub', hubGeo, matSteel));
  hubMesh.rotation.x = -Math.PI * 0.5;
  hubMesh.position.set(0, L.diskCenterY - 0.015 * S, -(L.halfD - 0.001 * S));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const driveKeyGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const driveKey = makeMesh('spindle_center_key', driveKeyGeo, matTrim);
  driveKey.position.set(0, L.diskCenterY - 0.015 * S, -(L.halfD + 0.008 * S));
  animGroup.add(driveKey);
  driveKeyGeo.dispose();

  const indexPinGeo = makeRoundedBox(0.014 * S, 0.020 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const indexPin = makeMesh('spindle_index_slot', indexPinGeo, matTrim);
  indexPin.position.set(0.026 * S, L.diskCenterY - 0.028 * S, -(L.halfD + 0.008 * S));
  animGroup.add(indexPin);
  indexPinGeo.dispose();

  const backPlateGeo = makeRoundedBox(0.18 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const backPlate = markNamedPart(makeMesh('rear_spec_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, L.diskBaseY + 0.056 * S, -(L.halfD + 0.001 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackSpec = makeCanvasDecal('mat_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C788A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D8E0EA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MF2-HD · 1.44 MB', w * 0.5, 48, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#9BA8BA';
    ctx2d.fillText('135 TPI · FORMATTED', w * 0.5, 86, w - 32);
    ctx2d.fillText('ISO/IEC 9529 · OPENPOLY', w * 0.5, 112, w - 32);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05, transparent: false });

  mountSurfaceDecal('rear_spec_decal', backPlate, matBackSpec, [0.168 * S, 0.058 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dimpleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 10);
  for (const [dx, dy] of [[-0.135, 0.135], [-0.135, -0.145], [0.135, -0.145]]) {
    const dimple = makeMesh(`rear_weld_${dx > 0 ? 'r' : 'l'}_${dy > 0 ? 't' : 'b'}`, dimpleGeo, matTrim);
    dimple.rotation.x = Math.PI * 0.5;
    dimple.position.set(dx * S, L.diskCenterY + dy * S, -(L.halfD + 0.004 * S));
    animGroup.add(dimple);
  }
  dimpleGeo.dispose();

  const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [L.shutterRestX, L.shutterCenterY, 0], {
    role: 'shutter_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.shutterTravel, 0] },
    defaultOpenRatio: shutterOpen
  }));
  const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', {
    rot: [0, 0, 0],
    pos: [-shutterOpen * L.shutterTravel, 0, 0]
  });

  const shHalfW = L.shutterW * 0.5;
  const shHalfH = L.shutterH * 0.5;
  const shOuter = [
    [-shHalfW, -shHalfH],
    [shHalfW, -shHalfH],
    [shHalfW, shHalfH],
    [-shHalfW, shHalfH]
  ];
  const holeCx = 0.024 * S;
  const holeHw = 0.023 * S;
  const holeHh = 0.039 * S;
  const shHole = [
    [holeCx - holeHw, -holeHh],
    [holeCx - holeHw, holeHh],
    [holeCx + holeHw, holeHh],
    [holeCx + holeHw, -holeHh]
  ];
  const shutterFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shOuter, L.shutterThick, 0.0018 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, holes: [shHole]
  }));

  const shutterFront = markNamedPart(makeMesh('shutter_plate_front', shutterFaceGeo, matSteel));
  shutterFront.position.set(0, 0, L.shutterPlateZ);
  shutterOffset.add(shutterFront);

  const shutterBack = markNamedPart(makeMesh('shutter_plate_back', shutterFaceGeo, matSteel));
  shutterBack.position.set(0, 0, -L.shutterPlateZ);
  shutterOffset.add(shutterBack);
  shutterFaceGeo.dispose();

  const shutterBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shutterW + 0.004 * S, 0.010 * S, (L.shutterPlateZ + L.shutterThick * 0.5) * 2.0,
    0.003 * S, 1, 2.4
  ));
  const shutterBridge = markNamedPart(makeMesh('shutter_top_bridge', shutterBridgeGeo, matSteel));
  shutterBridge.position.set(0, shHalfH + 0.002 * S, 0);
  shutterOffset.add(shutterBridge);
  shutterBridgeGeo.dispose();

  const shutterRibGeo = makeRoundedBox(0.012 * S, L.shutterH * 0.62, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const shRib = makeMesh(`shutter_grip_${sz > 0 ? 'f' : 'b'}`, shutterRibGeo, matBrass);
    shRib.position.set(-shHalfW + 0.022 * S, 0, sz * (L.shutterPlateZ + L.shutterThick * 0.5 + 0.002 * S));
    shutterOffset.add(shRib);
  }
  shutterRibGeo.dispose();

  let standMesh = null;
  if (L.hasDisplayStand) {
    const standGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.standW, L.standH, L.standD, 0.022 * S, L.standH * 0.56, 0.008 * S, { upAxis: '+y' }
    ));
    standMesh = markNamedPart(makeMesh('display_stand_base', standGeo, matStand));
    standMesh.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(standMesh);
    standGeo.dispose();

    const footGeo = new THREE.CylinderGeometry(L.rFoot, L.rFoot * 1.12, L.footH, 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.standW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.standD * 0.5 - 0.028 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.82, L.standH * 0.66, 0.016 * S, 0.004 * S, 1, L.smooth));
    const standBezel = markNamedPart(makeMesh('stand_front_bezel', bezelGeo, matTrim));
    standBezel.position.set(0, L.footH + L.standH * 0.48, L.standD * 0.5 + 0.002 * S);
    animGroup.add(standBezel);
    bezelGeo.dispose();

    const matStandPanel = makeCanvasDecal('mat_stand_panel', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181E27';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#4B586B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#53E292';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('A:\\> READY', 26, 56, w - 180);
      ctx2d.fillStyle = '#AAB7C8';
      ctx2d.font = '22px monospace';
      ctx2d.fillText('FDD-350 · 1.44MB', 26, 98, w - 180);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.10, transparent: false });

    mountSurfaceDecal('stand_status_decal', standBezel, matStandPanel, [L.standW * 0.54, L.standH * 0.46], {
      face: '+z',
      offsetUV: [-L.standW * 0.11, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const ledHousingGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const ledHousing = makeMesh('stand_led_housing', ledHousingGeo, matSteel);
    ledHousing.position.set(L.standW * 0.25, L.footH + L.standH * 0.56, L.standD * 0.5 + 0.008 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const standLedGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const standLed = markNamedPart(makeMesh('stand_activity_led', standLedGeo, matLed, false));
    standLed.position.set(L.standW * 0.25, L.footH + L.standH * 0.56, L.standD * 0.5 + 0.014 * S);
    animGroup.add(standLed);
    standLedGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.4));
    for (const [bIdx, bx] of [[1, L.standW * 0.22], [2, L.standW * 0.31]]) {
      const btn = makeMesh(`stand_button_${bIdx}`, btnGeo, bIdx === 2 ? matBrass : matStand);
      btn.position.set(bx, L.footH + L.standH * 0.32, L.standD * 0.5 + 0.008 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`stand_side_bolt_${sx > 0 ? 'r' : 'l'}`, boltGeo, matBrass);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.standW * 0.5 + 0.003 * S), L.footH + L.standH * 0.52, 0);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const portGeo = makeRecessedPanel(0.095 * S, 0.036 * S, 0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' });
    const rearPort = markNamedPart(makeMesh('stand_rear_data_port', portGeo, matTrim));
    rearPort.position.set(0, L.footH + L.standH * 0.48, -L.standD * 0.5);
    animGroup.add(rearPort);
    portGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.010 * S, 6);
    for (const [pIdx, px] of [[1, -0.022], [2, 0], [3, 0.022]]) {
      const pin = makeMesh(`stand_port_pin_${pIdx}`, pinGeo, matBrass);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(px * S, L.footH + L.standH * 0.48, -(L.standD * 0.5 + 0.004 * S));
      animGroup.add(pin);
    }
    pinGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.winX, L.shutterCenterY, L.halfD + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.diskTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasDisplayStand ? (L.footH + L.standH) : 0.008 * S, L.hasDisplayStand ? (L.standD * 0.34) : (L.halfD + 0.022 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_floppy_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (standMesh) {
    addAutoCollider(standMesh, {
      name: 'col_display_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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