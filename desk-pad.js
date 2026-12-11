// Asset: desk_pad | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modular executive leather desk pad with hinged document tray, rear cable bar, and magnetic Qi dock.

export const meta = {
  id: 'desk_pad',
  name: 'Modular Executive Desk Pad',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['surface_placement', 'openable_flap', 'wireless_charging', 'cable_management', 'customizable_colorway'],
  sceneTags: ['desk_pad', 'office', 'workstation', 'leather', 'wireless_charger', 'minimal_tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.74 },
  socketDescriptions: {
    tabletop_center: 'Primary leather writing and keyboard zone on the hinged top mat',
    interior_socket: 'Recessed felt document and stylus tray beneath the hinged writing mat',
    slot_1: 'Magnetic wireless charging puck or right-hand accessory zone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saddle_leather',
      options: ['saddle_leather', 'midnight_felt', 'nordic_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.06,
      step: 0.06
    },
    hasDockModule: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Saddle Leather Executive',
      values: { colorway: 'saddle_leather', accentColor: '', padWidth: 0.86, hasDockModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Mat',
      values: { colorway: 'nordic_sage', accentColor: '', padWidth: 0.68, hasDockModule: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Studio Command Pad',
      values: { colorway: 'midnight_felt', accentColor: '', padWidth: 1.06, hasDockModule: true, openAmount: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Charging Desk Pad',
      values: { colorway: 'midnight_felt', accentColor: '#00E5FF', padWidth: 0.92, hasDockModule: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Document Tray Mat',
      values: { colorway: 'saddle_leather', accentColor: '#FF9E2C', padWidth: 0.98, hasDockModule: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mechanical_keyboard',
    'ergonomic_wireless_mouse',
    'desktop_monitor_riser',
    'articulated_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saddle_leather', 'midnight_felt', 'nordic_sage'], 'saddle_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.68, 1.06, 0.86);
  const hasDockModule = options.hasDockModule !== undefined ? Boolean(options.hasDockModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasDockModule, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    saddle_leather: { leather: '#8B5A32', trim: '#6B4223', felt: '#4A433D', metal: '#C8A86B', rubber: '#2E3138', paper: '#F5EFE2', glow: '#FF9E2C' },
    midnight_felt:  { leather: '#2E3440', trim: '#3E4656', felt: '#4C566A', metal: '#B8C4D0', rubber: '#1F232A', paper: '#ECEFF4', glow: '#00E5FF' },
    nordic_sage:    { leather: '#5A7365', trim: '#44594D', felt: '#D6D1C4', metal: '#C6CED6', rubber: '#333A37', paper: '#F7F4EC', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.saddle_leather;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padW = padWidth * S;
  const padD = 0.44 * S;
  const footH = 0.006 * S;
  const baseH = 0.022 * S;
  const flapH = 0.012 * S;
  const barD = 0.058 * S;
  const barH = 0.028 * S;
  const hingeGapZ = 0.014 * S;
  const dockW = hasDockModule ? 0.165 * S : 0;
  const dockGapX = hasDockModule ? 0.008 * S : 0;
  const trayW = padW - dockW - dockGapX;
  const trayD = padD - barD - hingeGapZ;
  const trayCenterX = -padW * 0.5 + trayW * 0.5;
  const trayCenterZ = -padD * 0.5 + barD + hingeGapZ + trayD * 0.5;
  const dockCenterX = padW * 0.5 - dockW * 0.5;
  const barCenterZ = -padD * 0.5 + barD * 0.5;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -padD * 0.5 + barD + hingeGapZ;
  const matW = trayW - 0.008 * S;
  const matD = trayD - 0.006 * S;
  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.7, 2.5);

  const L = strictLayout({
    S, padW, padD, footH, baseH, flapH, barD, barH, hingeGapZ,
    dockW, dockGapX, trayW, trayD, trayCenterX, trayCenterZ,
    dockCenterX, barCenterZ, lidHingeY, lidHingeZ, matW, matD, smooth
  });

  const matLeather = makeMat('mat_pad_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.02, microKind: 'leather'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matFelt = makeMat('mat_pad_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_pad_aluminum', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_pad_paper', 'decal_ui', {
    color: pal.paper, roughness: 0.78, metalness: 0.0
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saddle_leather;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_leather) matByName.mat_pad_leather.color.set(p.leather);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_felt) matByName.mat_pad_felt.color.set(p.felt);
    if (matByName.mat_pad_aluminum) matByName.mat_pad_aluminum.color.set(p.metal);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_paper) matByName.mat_pad_paper.color.set(p.paper);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(g);
      setDayEmissive(matByName.mat_pad_glow, g, 0.20);
      setNightEmissive(matByName.mat_pad_glow, g, 1.35);
    }
  });

  // 1. Base Recessed Document Tray & Non-Slip Feet
  const baseTrayGeo = makeRecessedPanel(L.trayW, L.baseH, L.trayD, 0.026 * S, L.baseH * 0.66, 0.006 * S, { upAxis: '+y' });
  const baseTray = markNamedPart(makeMesh('pad_base_tray', baseTrayGeo, matTrim));
  baseTray.position.set(L.trayCenterX, L.footH + L.baseH * 0.5, L.trayCenterZ);
  animGroup.add(baseTray);
  baseTrayGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.044 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.padW * 0.5 - 0.052 * S),
        (L.footH + 0.004 * S) * 0.5,
        sz * (L.padD * 0.5 - 0.042 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Interior felt liner, dotted workflow card & aluminum stylus (inside recessed tray)
  const feltLinerGeo = makeRoundedBox(L.trayW - 0.068 * S, 0.005 * S, L.trayD - 0.068 * S, 0.002 * S, 1, 2.5);
  const feltLiner = markNamedPart(makeMesh('pad_interior_felt', feltLinerGeo, matFelt));
  feltLiner.position.set(L.trayCenterX, L.footH + L.baseH * 0.34 + 0.0025 * S, L.trayCenterZ);
  animGroup.add(feltLiner);
  feltLinerGeo.dispose();

  const cardW = Math.min(0.24 * S, L.trayW * 0.44);
  const cardD = Math.min(0.16 * S, L.trayD * 0.56);
  const cardGeo = makeRoundedBox(cardW, 0.004 * S, cardD, 0.0015 * S, 1, 2.5);
  const noteCard = markNamedPart(makeMesh('pad_interior_note_card', cardGeo, matPaper));
  noteCard.position.set(L.trayCenterX - L.trayW * 0.14, L.footH + L.baseH * 0.34 + 0.007 * S, L.trayCenterZ + 0.012 * S);
  noteCard.rotation.y = 0.045;
  animGroup.add(noteCard);
  cardGeo.dispose();

  const matNoteDecal = makeCanvasDecal('mat_pad_note_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6BEB0';
    ctx2d.lineWidth = 2;
    for (let x = 24; x < w - 16; x += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 42); ctx2d.lineTo(x, h - 18); ctx2d.stroke();
    }
    for (let y = 48; y < h - 16; y += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(18, y); ctx2d.lineTo(w - 18, y); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WORKFLOW NOTES', 20, 30, w - 40);
  }, { width: 256, height: 192, roughness: 0.78, metalness: 0.0, transparent: false });
  mountSurfaceDecal('pad_note_card_decal', noteCard, matNoteDecal, [cardW * 0.92, cardD * 0.90], {
    face: '+y', surfaceOffset: 0.0025 * S, parent: noteCard
  });

  const stylusLen = Math.min(0.155 * S, L.trayW * 0.30);
  const rStylus = 0.0048 * S;
  const stylusGeo = makeLatheProfile([
    [0, 0], [rStylus * 0.35, 0.012 * S], [rStylus, 0.022 * S],
    [rStylus, stylusLen - 0.010 * S], [rStylus * 0.85, stylusLen], [0, stylusLen]
  ], 10);
  const stylus = markNamedPart(makeMesh('pad_interior_stylus', stylusGeo, matMetal));
  stylus.rotation.z = -Math.PI * 0.5;
  stylus.position.set(L.trayCenterX + L.trayW * 0.12, L.footH + L.baseH * 0.34 + 0.005 * S + rStylus, L.trayCenterZ - 0.024 * S);
  animGroup.add(stylus);
  stylusGeo.dispose();

  // 2. Rear Magnetic Toolbar & Cable Channel (Back-3/4 & Top-Down Detail)
  const toolbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.barH, L.barD, 0.009 * S, 2, L.smooth));
  const toolbar = markNamedPart(makeMesh('pad_rear_toolbar', toolbarGeo, matMetal));
  toolbar.position.set(0, L.footH + L.barH * 0.5, L.barCenterZ);
  animGroup.add(toolbar);
  toolbarGeo.dispose();

  const barTroughGeo = makeRecessedPanel(L.padW * 0.56, 0.012 * S, L.barD * 0.62, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const barTrough = markNamedPart(makeMesh('pad_toolbar_trough', barTroughGeo, matRubber));
  barTrough.position.set(-L.padW * 0.06, L.footH + L.barH + 0.002 * S, L.barCenterZ);
  animGroup.add(barTrough);
  barTroughGeo.dispose();

  const rPuck = 0.014 * S;
  const puckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rPuck, 0], [rPuck, 0.011 * S], [rPuck * 0.86, 0.014 * S], [0, 0.014 * S]
  ], 12));
  for (const [pIdx, px] of [[1, -L.padW * 0.36], [2, L.padW * 0.28]]) {
    const puck = markNamedPart(makeMesh(`pad_cable_holder_${pIdx}`, puckGeo, matTrim));
    puck.position.set(px, L.footH + L.barH - 0.002 * S, L.barCenterZ);
    animGroup.add(puck);
  }
  puckGeo.dispose();

  // Rear -Z cable port bezel, 3 cable grommets & braided power plug
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW * 0.42, L.barH * 0.62, 0.008 * S, 0.003 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('pad_rear_cable_plate', rearPlateGeo, matRubber));
  rearPlate.position.set(0, L.footH + L.barH * 0.5, -L.padD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const portGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (const [pi, px] of [[1, -0.065 * S], [2, 0], [3, 0.065 * S]]) {
    const port = makeMesh(`pad_rear_port_${pi}`, portGeo, matMetal);
    port.position.set(px, L.footH + L.barH * 0.5, -L.padD * 0.5 - 0.005 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const usbPlugGeo = makeRoundedBox(0.018 * S, 0.011 * S, 0.028 * S, 0.004 * S, 1, 2.5);
  const usbPlug = markNamedPart(makeMesh('pad_rear_usb_plug', usbPlugGeo, matRubber));
  usbPlug.position.set(L.padW * 0.34, L.footH + L.barH * 0.46, -L.padD * 0.5 - 0.010 * S);
  animGroup.add(usbPlug);
  usbPlugGeo.dispose();

  // Structural bridge tying rear toolbar to base tray (zero floating gaps)
  const bridgeGeo = makeRoundedBox(L.trayW - 0.02 * S, L.baseH * 0.72, L.hingeGapZ + 0.020 * S, 0.004 * S, 1, 2.5);
  const trayBridge = makeMesh('pad_toolbar_bridge', bridgeGeo, matRubber);
  trayBridge.position.set(L.trayCenterX, L.footH + L.baseH * 0.38, L.lidHingeZ - L.hingeGapZ * 0.5);
  animGroup.add(trayBridge);
  bridgeGeo.dispose();

  // Twin brushed aluminum hinge knuckles at lidHingeZ
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5));
  for (const [kTag, kx] of [['l', L.trayCenterX - L.trayW * 0.30], ['r', L.trayCenterX + L.trayW * 0.30]]) {
    const knuckle = markNamedPart(makeMesh(`pad_hinge_knuckle_${kTag}`, knuckleGeo, matMetal));
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 3. Hinged Top Leather Writing Mat (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.trayCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

  const matGeo = makeRoundedBox(L.matW, L.flapH, L.matD, 0.005 * S, 2, L.smooth);
  const writingMat = markNamedPart(makeMesh('pad_writing_mat', matGeo, matLeather));
  writingMat.position.set(0, L.flapH * 0.5, L.matD * 0.5);
  lidOffset.add(writingMat);
  matGeo.dispose();

  // Front ergonomic stitched palm-rest edge trim
  const frontLipGeo = makeRoundedBox(L.matW - 0.024 * S, L.flapH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5);
  const frontLip = markNamedPart(makeMesh('pad_front_palm_trim', frontLipGeo, matTrim));
  frontLip.position.set(0, L.flapH * 0.44, L.matD + 0.004 * S);
  lidOffset.add(frontLip);
  frontLipGeo.dispose();

  // Leather pull-tab affordance on front-right corner
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.018 * S, 0.022 * S], [-0.018 * S, 0.022 * S]],
    0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const pullTab = markNamedPart(makeMesh('pad_lift_tab', tabGeo, matMetal));
  pullTab.position.set(L.matW * 0.34, L.flapH * 0.5, L.matD + 0.006 * S);
  lidOffset.add(pullTab);
  tabGeo.dispose();

  // Brushed metal corner brand badge on front-left of top mat
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.004 * S, 0.016 * S, 0.002 * S, 1, 2.6));
  const badge = markNamedPart(makeMesh('pad_brand_badge', badgeGeo, matMetal));
  badge.position.set(-L.matW * 0.40, L.flapH + 0.001 * S, L.matD - 0.028 * S);
  lidOffset.add(badge);
  badgeGeo.dispose();

  // Subtle top-surface stitched border decal on writing mat
  const matStitchDecal = makeCanvasDecal('mat_pad_stitch_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(245, 232, 206, 0.42)';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = 'rgba(245, 232, 206, 0.30)';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MODULAR DESK MAT', 28, h - 26, w - 56);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('pad_stitch_border_decal', writingMat, matStitchDecal, [L.matW * 0.94, L.matD * 0.92], {
    face: '+y', surfaceOffset: 0.0022 * S, parent: lidOffset
  });

  // 4. Optional Right-Side Magnetic Qi Charging & Accessory Dock (Structure Knob)
  if (hasDockModule) {
    const dockBridgeGeo = makeRoundedBox(L.dockGapX + 0.022 * S, L.baseH * 0.76, L.trayD * 0.86, 0.003 * S, 1, 2.5);
    const dockBridge = makeMesh('dock_magnetic_rail', dockBridgeGeo, matMetal);
    dockBridge.position.set(L.dockCenterX - L.dockW * 0.5 - L.dockGapX * 0.5, L.footH + L.baseH * 0.44, L.trayCenterZ);
    animGroup.add(dockBridge);
    dockBridgeGeo.dispose();

    const dockBackBridgeGeo = makeRoundedBox(L.dockW - 0.016 * S, L.baseH * 0.72, L.hingeGapZ + 0.020 * S, 0.004 * S, 1, 2.5);
    const dockBackBridge = makeMesh('dock_toolbar_bridge', dockBackBridgeGeo, matRubber);
    dockBackBridge.position.set(L.dockCenterX, L.footH + L.baseH * 0.38, L.lidHingeZ - L.hingeGapZ * 0.5);
    animGroup.add(dockBackBridge);
    dockBackBridgeGeo.dispose();

    const dockChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.baseH + L.flapH * 0.72, L.trayD, 0.008 * S, 2, L.smooth));
    const dockChassis = markNamedPart(makeMesh('dock_chassis', dockChassisGeo, matTrim));
    dockChassis.position.set(L.dockCenterX, L.footH + (L.baseH + L.flapH * 0.72) * 0.5, L.trayCenterZ);
    animGroup.add(dockChassis);
    dockChassisGeo.dispose();

    const dockTopY = L.footH + L.baseH + L.flapH * 0.72;
    const rQiPuck = Math.min(0.056 * S, L.dockW * 0.36);
    const qiPuckGeo = makeLatheProfile([
      [0, 0], [rQiPuck, 0], [rQiPuck, 0.005 * S], [rQiPuck * 0.92, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const qiPuck = markNamedPart(makeMesh('dock_qi_pad', qiPuckGeo, matLeather));
    qiPuck.position.set(L.dockCenterX, dockTopY - 0.001 * S, L.trayCenterZ + L.trayD * 0.14);
    animGroup.add(qiPuck);
    qiPuckGeo.dispose();

    const matQiDecal = makeCanvasDecal('mat_dock_qi_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5;
      ctx2d.fillStyle = '#2A2F38';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.fillStyle = '#F5E8CE';
      ctx2d.beginPath();
      ctx2d.moveTo(cx + 8, cy - 34);
      ctx2d.lineTo(cx - 18, cy + 4);
      ctx2d.lineTo(cx - 2, cy + 4);
      ctx2d.lineTo(cx - 10, cy + 34);
      ctx2d.lineTo(cx + 18, cy - 4);
      ctx2d.lineTo(cx + 2, cy - 4);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('dock_qi_icon_decal', qiPuck, matQiDecal, [rQiPuck * 1.56, rQiPuck * 1.56], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: animGroup
    });

    // Recessed accessory dish behind Qi pad
    const dishGeo = makeRecessedPanel(L.dockW * 0.78, 0.010 * S, L.trayD * 0.30, 0.009 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
    const dish = markNamedPart(makeMesh('dock_accessory_dish', dishGeo, matFelt));
    dish.position.set(L.dockCenterX, dockTopY + 0.001 * S, L.trayCenterZ - L.trayD * 0.26);
    animGroup.add(dish);
    dishGeo.dispose();

    // Localized LED charging status bar + brushed bezel on front bevel of dock
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const statusBezel = markNamedPart(makeMesh('dock_status_bezel', bezelGeo, matMetal));
    statusBezel.position.set(L.dockCenterX, L.footH + L.baseH * 0.62, L.trayCenterZ + L.trayD * 0.5 + 0.002 * S);
    animGroup.add(statusBezel);
    bezelGeo.dispose();

    const ledGeo = makeRoundedBox(0.036 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const statusLed = markNamedPart(makeMesh('dock_status_led', ledGeo, matGlow, false));
    statusLed.position.set(L.dockCenterX, L.footH + L.baseH * 0.62, L.trayCenterZ + L.trayD * 0.5 + 0.005 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();
  } else {
    // Subtle localized power-status LED on rear toolbar when dock module is omitted
    const barLedGeo = makeRoundedBox(0.032 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const barLed = markNamedPart(makeMesh('pad_toolbar_status_led', barLedGeo, matGlow, false));
    barLed.position.set(L.padW * 0.36, L.footH + L.barH + 0.001 * S, L.barCenterZ);
    animGroup.add(barLed);
    barLedGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('tabletop_center', lidOffset, [0, L.flapH, L.matD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.trayCenterX, L.footH + L.baseH * 0.52, L.trayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (hasDockModule) {
    addSocket('slot_1', animGroup, [L.dockCenterX, L.footH + L.baseH + L.flapH * 0.72 + 0.007 * S, L.trayCenterZ + L.trayD * 0.14], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('slot_1', lidOffset, [L.matW * 0.32, L.flapH, L.matD * 0.5], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_desk_pad_main',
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