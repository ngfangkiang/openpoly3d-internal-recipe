// Asset: three_inch_floppy_disk | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic 3-inch CF2 compact floppy disk with sliding steel shutter, spindle hub, retro label, and optional desk stand.
// Rig: hinge_mechanism (prismatic_slide shutter + write-protect slider) | Align: bottom-only

export const meta = {
  id: 'three_inch_floppy_disk',
  name: 'Three Inch Floppy Disk',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shutter', 'retro_storage', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'floppy', 'disk', 'cf2', 'computer', '80s', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the read/write head window cavity for data-read status VFX',
    top_stack: 'Top edge of the floppy disk cartridge for stacking small retro props',
    slot_1: 'Front desk caddy tray anchor for small accessories or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amstrad_charcoal',
      options: ['amstrad_charcoal', 'cobalt_retro', 'beige_classic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.095,
      max: 0.155,
      step: 0.015
    },
    hasDeskStand: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Charcoal CF2 on Stand',
      values: { colorway: 'amstrad_charcoal', accentColor: '', shellThickness: 0.115, hasDeskStand: true, shutterOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Beige Cartridge',
      values: { colorway: 'beige_classic', accentColor: '', shellThickness: 0.095, hasDeskStand: false, shutterOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Chunky Cobalt Open Shutter',
      values: { colorway: 'cobalt_retro', accentColor: '', shellThickness: 0.155, hasDeskStand: true, shutterOpen: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Drive Read State',
      values: { colorway: 'amstrad_charcoal', accentColor: '#00E5FF', shellThickness: 0.125, hasDeskStand: true, shutterOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Cobalt Open',
      values: { colorway: 'cobalt_retro', accentColor: '#FF9E2C', shellThickness: 0.140, hasDeskStand: false, shutterOpen: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'mechanical_beige_keyboard',
    'external_floppy_drive',
    'cassette_data_recorder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amstrad_charcoal', 'cobalt_retro', 'beige_classic'], 'amstrad_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellThickness = clamp(options.shellThickness, 0.095, 0.155, 0.115);
  const hasDeskStand = options.hasDeskStand !== undefined ? Boolean(options.hasDeskStand) : true;
  const shutterOpen = clamp(options.shutterOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, shellThickness, hasDeskStand, shutterOpen, nightMode, scale: S });

  const PALETTES = {
    amstrad_charcoal: { shell: '#363C46', trim: '#22262E', stand: '#2B303A', metal: '#B8C4D0', platter: '#3B2820', switchTab: '#D94B3D', stripe: '#E63946', led: '#3FB950' },
    cobalt_retro:     { shell: '#2F6FD6', trim: '#1E3C73', stand: '#28303E', metal: '#C4D0DC', platter: '#3A261E', switchTab: '#FF9E2C', stripe: '#FF9E2C', led: '#00E5FF' },
    beige_classic:    { shell: '#D9D0BE', trim: '#6B6458', stand: '#B8AF9E', metal: '#B5C0CC', platter: '#3E2B22', switchTab: '#C93B4B', stripe: '#2F6FD6', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.amstrad_charcoal;
  const ledHex = resolveHex(accentColor, pal.led);
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const diskW = 0.68 * S;
  const diskH = 0.85 * S;
  const diskD = shellThickness * S;
  const notchSize = 0.082 * S;
  const footH = hasDeskStand ? 0.022 * S : 0;
  const standH = hasDeskStand ? 0.105 * S : 0;
  const standW = diskW + 0.16 * S;
  const standD = diskD + 0.24 * S;
  const diskBottomY = hasDeskStand ? (footH + standH * 0.56) : 0;
  const diskCenterY = diskBottomY + diskH * 0.5;
  const trackW = diskW * 0.66;
  const trackH = diskH * 0.27;
  const trackX = -0.032 * S;
  const trackY = diskBottomY + diskH - trackH * 0.5 - 0.008 * S;
  const shutterW = diskW * 0.36;
  const shutterH = trackH + 0.018 * S;
  const shutterBaseX = trackX - trackW * 0.18;
  const slideMax = 0.135 * S;
  const labelW = diskW * 0.78;
  const labelH = diskH * 0.45;
  const labelY = diskBottomY + diskH * 0.33;
  const rHub = 0.135 * S;
  const hubY = diskBottomY + diskH * 0.44;
  const wpSlideMax = 0.034 * S;

  const L = strictLayout({
    S, diskW, diskH, diskD, notchSize, footH, standH, standW, standD,
    diskBottomY, diskCenterY, trackW, trackH, trackX, trackY,
    shutterW, shutterH, shutterBaseX, slideMax, labelW, labelH, labelY,
    rHub, hubY, wpSlideMax
  });

  const matShell = makeMat('mat_floppy_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_floppy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
  });
  const matStand = makeMat('mat_floppy_stand', 'secondary_trim', {
    color: pal.stand, roughness: 0.68, metalness: 0.06, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_floppy_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlatter = makeMat('mat_floppy_platter', 'secondary_trim', {
    color: pal.platter, roughness: 0.14, metalness: 0.32
  });
  const matSwitch = makeMat('mat_floppy_switch', 'cloth_accent', {
    color: pal.switchTab, roughness: 0.38, metalness: 0.05
  });
  const matLed = makeMat('mat_floppy_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amstrad_charcoal;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_floppy_shell) matByName.mat_floppy_shell.color.set(p.shell);
    if (matByName.mat_floppy_trim) matByName.mat_floppy_trim.color.set(p.trim);
    if (matByName.mat_floppy_stand) matByName.mat_floppy_stand.color.set(p.stand);
    if (matByName.mat_floppy_metal) matByName.mat_floppy_metal.color.set(p.metal);
    if (matByName.mat_floppy_switch) matByName.mat_floppy_switch.color.set(p.switchTab);
    if (matByName.mat_floppy_led) {
      matByName.mat_floppy_led.color.set(gHex);
      setDayEmissive(matByName.mat_floppy_led, gHex, 0.35);
      setNightEmissive(matByName.mat_floppy_led, gHex, 1.50);
    }
  });

  const hw = L.diskW * 0.5;
  const hh = L.diskH * 0.5;
  const shellPts = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh - L.notchSize],
    [hw - L.notchSize, hh],
    [-hw, hh]
  ];
  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, L.diskD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const shellMesh = markNamedPart(makeMesh('floppy_shell', shellGeo, matShell));
  shellMesh.position.set(0, L.diskCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const trackDepth = 0.026 * S;
  const trackGeo = makeRecessedPanel(L.trackW, L.trackH, trackDepth, 0.022 * S, 0.013 * S, 0.004 * S);
  const trackFront = markNamedPart(makeMesh('floppy_shutter_track_front', trackGeo, matTrim));
  trackFront.position.set(L.trackX, L.trackY, L.diskD * 0.5 + 0.008 * S);
  const trackBack = makeMesh('floppy_shutter_track_back', trackGeo, matTrim);
  trackBack.rotation.y = Math.PI;
  trackBack.position.set(L.trackX, L.trackY, -L.diskD * 0.5 - 0.008 * S);
  animGroup.add(trackFront, trackBack);
  trackGeo.dispose();

  const windowW = L.shutterW * 0.44;
  const windowH = L.trackH * 0.68;
  const mediaGeo = makeRoundedBox(windowW, windowH, 0.008 * S, 0.003 * S, 1, 2.5);
  const mediaFront = markNamedPart(makeMesh('floppy_media_window_front', mediaGeo, matPlatter));
  mediaFront.position.set(L.shutterBaseX + L.shutterW * 0.06, L.trackY, L.diskD * 0.5 + 0.012 * S);
  const mediaBack = makeMesh('floppy_media_window_back', mediaGeo, matPlatter);
  mediaBack.position.set(L.shutterBaseX + L.shutterW * 0.06, L.trackY, -L.diskD * 0.5 - 0.012 * S);
  animGroup.add(mediaFront, mediaBack);
  mediaGeo.dispose();

  const shutterPivot = markNamedPart(mountPivotAtLocal('drawer_shutter_pivot', animGroup, [L.shutterBaseX, L.trackY, 0], {
    role: 'shutter_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.slideMax] },
    defaultOpenRatio: shutterOpen
  }));
  const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', {
    rot: [0, 0, 0],
    pos: [shutterOpen * L.slideMax, 0, 0]
  });

  const shHalfW = L.shutterW * 0.5;
  const shHalfH = L.shutterH * 0.5;
  const cutHalfW = L.shutterW * 0.19;
  const cutHalfH = L.shutterH * 0.30;
  const cutOffX = L.shutterW * 0.14;
  const shutterPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-shHalfW, -shHalfH], [shHalfW, -shHalfH], [shHalfW, shHalfH], [-shHalfW, shHalfH]],
    0.012 * S, 0.003 * S,
    {
      axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1,
      holes: [[
        [cutOffX - cutHalfW, -cutHalfH],
        [cutOffX - cutHalfW, cutHalfH],
        [cutOffX + cutHalfW, cutHalfH],
        [cutOffX + cutHalfW, -cutHalfH]
      ]]
    }
  ));
  const shutterFront = markNamedPart(makeMesh('shutter_plate_front', shutterPlateGeo, matMetal));
  shutterFront.position.set(0, 0, L.diskD * 0.5 + 0.028 * S);
  const shutterBack = makeMesh('shutter_plate_back', shutterPlateGeo, matMetal);
  shutterBack.position.set(0, 0, -L.diskD * 0.5 - 0.028 * S);
  shutterOffset.add(shutterFront, shutterBack);
  shutterPlateGeo.dispose();

  const spineD = L.diskD + 0.068 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, 0.022 * S, spineD, 0.006 * S, 2, 2.5));
  const shutterSpine = markNamedPart(makeMesh('shutter_spine_top', spineGeo, matMetal));
  shutterSpine.position.set(0, shHalfH + 0.006 * S, 0);
  shutterOffset.add(shutterSpine);
  spineGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, L.shutterH * 0.56, 0.009 * S, 0.003 * S, 1, 2.4);
  for (const [idx, rx] of [-0.34, -0.22].entries()) {
    const rib = makeMesh(`shutter_grip_rib_${idx + 1}`, ribGeo, matMetal);
    rib.position.set(rx * L.shutterW, 0, L.diskD * 0.5 + 0.036 * S);
    shutterOffset.add(rib);
  }
  ribGeo.dispose();

  const labelBackGeo = makeRoundedBox(L.labelW, L.labelH, 0.012 * S, 0.005 * S, 1, 2.5);
  const labelBacking = markNamedPart(makeMesh('floppy_label_backing', labelBackGeo, matTrim));
  labelBacking.position.set(0, L.labelY, L.diskD * 0.5 + 0.006 * S);
  animGroup.add(labelBacking);
  labelBackGeo.dispose();

  const matLabelFront = makeCanvasDecal('mat_floppy_label_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = stripeHex;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, h * 0.24, w, h * 0.05);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CF2  3" COMPACT FLOPPY', 26, h * 0.16, w - 52);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SIDE A  •  DOUBLE DENSITY  •  180 KB', 26, h * 0.39, w - 52);
    ctx2d.strokeStyle = '#9EA7B3';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const ly = h * (0.50 + i * 0.115);
      ctx2d.beginPath();
      ctx2d.moveTo(26, ly);
      ctx2d.lineTo(w - 26, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#364152';
    ctx2d.font = 'italic 22px sans-serif';
    ctx2d.fillText('SYSTEM BOOT DISK v1.0', 32, h * 0.485, w - 64);
    ctx2d.fillText('OPENPOLY3D RETRO ARCHIVE', 32, h * 0.60, w - 64);
  }, { width: 512, height: 384, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('floppy_label_front_decal', labelBacking, matLabelFront, [L.labelW * 0.94, L.labelH * 0.92], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const arrowPts = [[0, 0.036 * S], [-0.026 * S, -0.020 * S], [0.026 * S, -0.020 * S]];
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const arrowMesh = makeMesh('floppy_insert_arrow', arrowGeo, matTrim);
  arrowMesh.position.set(-L.diskW * 0.40, L.diskBottomY + L.diskH * 0.87, L.diskD * 0.5 + 0.006 * S);
  animGroup.add(arrowMesh);
  arrowGeo.dispose();

  const wpBayGeo = makeRecessedPanel(0.068 * S, 0.105 * S, 0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S);
  const wpBay = markNamedPart(makeMesh('floppy_write_protect_bay', wpBayGeo, matTrim));
  wpBay.position.set(-L.diskW * 0.40, L.diskBottomY + L.diskH * 0.11, L.diskD * 0.5 + 0.006 * S);
  animGroup.add(wpBay);
  wpBayGeo.dispose();

  const wpPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.diskW * 0.40, L.diskBottomY + L.diskH * 0.092, L.diskD * 0.5 + 0.015 * S], {
    role: 'write_protect_switch',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.wpSlideMax] },
    defaultOpenRatio: 0
  }));
  const wpTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const wpTab = makeMesh('write_protect_tab', wpTabGeo, matSwitch);
  wpPivot.add(wpTab);
  wpTabGeo.dispose();

  const gripGeo = makeRoundedBox(0.016 * S, 0.022 * S, L.diskD * 0.72, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const gy = L.diskBottomY + L.diskH * (0.24 + i * 0.075);
      const grip = makeMesh(`floppy_side_grip_${sx > 0 ? 'l' : 'r'}_${i + 1}`, gripGeo, matTrim);
      grip.position.set(sx * (L.diskW * 0.5 + 0.005 * S), gy, 0);
      animGroup.add(grip);
    }
  }
  gripGeo.dispose();

  const hubProfile = [
    [0, 0],
    [L.rHub, 0],
    [L.rHub, 0.012 * S],
    [L.rHub * 0.86, 0.018 * S],
    [L.rHub * 0.72, 0.014 * S],
    [0, 0.014 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 24);
  const hubMesh = markNamedPart(makeMesh('floppy_rear_spindle_hub', hubGeo, matMetal));
  hubMesh.rotation.x = -Math.PI * 0.5;
  hubMesh.position.set(0, L.hubY, -L.diskD * 0.5 - 0.004 * S);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const centerHoleGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const centerHole = makeMesh('floppy_spindle_center_slot', centerHoleGeo, matTrim);
  centerHole.position.set(0, L.hubY, -L.diskD * 0.5 - 0.018 * S);
  const indexPinGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const indexPin = makeMesh('floppy_spindle_index_slot', indexPinGeo, matTrim);
  indexPin.position.set(0.068 * S, L.hubY - 0.022 * S, -L.diskD * 0.5 - 0.018 * S);
  animGroup.add(centerHole, indexPin);
  centerHoleGeo.dispose();
  indexPinGeo.dispose();

  const rearBadgeW = L.diskW * 0.62;
  const rearBadgeH = L.diskH * 0.14;
  const rearBadgeGeo = makeRoundedBox(rearBadgeW, rearBadgeH, 0.010 * S, 0.004 * S, 1, 2.5);
  const rearBadge = markNamedPart(makeMesh('floppy_rear_badge', rearBadgeGeo, matTrim));
  rearBadge.position.set(0, L.diskBottomY + L.diskH * 0.15, -L.diskD * 0.5 - 0.005 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const matLabelBack = makeCanvasDecal('mat_floppy_label_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SIDE B  •  CF2-300  •  DO NOT TOUCH MEDIA', 24, h * 0.62, w - 48);
  }, { width: 512, height: 128, roughness: 0.62, metalness: 0.05 });
  mountSurfaceDecal('floppy_label_back_decal', rearBadge, matLabelBack, [rearBadgeW * 0.92, rearBadgeH * 0.86], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const screwGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 8);
  for (const [si, sx, sy] of [
    [1, -L.diskW * 0.42, L.diskBottomY + L.diskH * 0.08],
    [2, L.diskW * 0.42, L.diskBottomY + L.diskH * 0.08],
    [3, -L.diskW * 0.42, L.diskBottomY + L.diskH * 0.68],
    [4, L.diskW * 0.42, L.diskBottomY + L.diskH * 0.68]
  ]) {
    const screw = makeMesh(`floppy_rear_screw_${si}`, screwGeo, matMetal);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sx, sy, -L.diskD * 0.5 - 0.004 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  if (hasDeskStand) {
    const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.020 * S, 3, roleProfile.smoothness));
    const standBase = markNamedPart(makeMesh('floppy_desk_stand', standBaseGeo, matStand));
    standBase.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.standW * 0.40), L.footH * 0.5, sz * (L.standD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cheekPts = [[-L.standD * 0.34, 0], [L.standD * 0.34, 0], [L.standD * 0.24, 0.13 * S], [-L.standD * 0.24, 0.13 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.042 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`stand_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStand);
      cheek.position.set(sx * (L.diskW * 0.5 + 0.028 * S), L.footH + L.standH * 0.72, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.068 * S, 0.036 * S, 0.009 * S, 2, 2.5));
    const statusBezel = markNamedPart(makeMesh('stand_status_bezel', bezelGeo, matTrim));
    mountOnBounds(statusBezel, standBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    bezelGeo.dispose();

    const matStatusDecal = makeCanvasDecal('mat_stand_status_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141923';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('DRIVE A: 3" CF2 READY', 26, h * 0.64, w - 52);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.10,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('stand_status_decal', statusBezel, matStatusDecal, [0.27 * S, 0.048 * S], {
      face: '+z', offsetUV: [-0.025 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.5);
    const ledMesh = markNamedPart(makeMesh('stand_status_led', ledGeo, matLed, false));
    ledMesh.position.set(0.145 * S, L.footH + L.standH * 0.5, L.standD * 0.5 + 0.024 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.shutterBaseX + L.shutterW * 0.06, L.trackY, L.diskD * 0.5 + 0.016 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.diskBottomY + L.diskH + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.standH + 0.010 * S, L.diskD * 0.5 + 0.075 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_floppy_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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