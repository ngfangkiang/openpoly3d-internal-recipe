// Asset: spring_loaded_cash_drawer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Spring-loaded retail POS cash drawer with prismatic slide tray, internal coil ejector spring, bill clips, and rear I/O bay.
export const meta = {
  id: 'spring_loaded_cash_drawer',
  name: 'Spring-Loaded Cash Drawer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'counter',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_drawer', 'spring_eject', 'cash_storage', 'pos_base', 'customizable_colorway'],
  sceneTags: ['retail', 'cash_drawer', 'pos', 'checkout', 'counter', 'shop', 'spring_loaded'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Reinforced top steel deck for stacking a POS terminal, receipt printer, or barcode scanner',
    interior_socket: 'Rear bill compartment cavity inside the sliding cash till for currency or voucher pickups',
    slot_1: 'Front coin scoop tray inside the sliding cash till'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'clinical_ivory', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drawerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    billSlots: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCashContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian POS Drawer',
      values: { colorway: 'matte_obsidian', accentColor: '', drawerWidth: 0.46, billSlots: 4, hasCashContents: true, openAmount: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Closed Compact Ivory',
      values: { colorway: 'clinical_ivory', accentColor: '', drawerWidth: 0.38, billSlots: 3, hasCashContents: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Ejected 5-Bill Till',
      values: { colorway: 'matte_obsidian', accentColor: '', drawerWidth: 0.56, billSlots: 5, hasCashContents: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Checkout',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', drawerWidth: 0.48, billSlots: 4, hasCashContents: true, openAmount: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retro Mint Empty Till',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', drawerWidth: 0.44, billSlots: 5, hasCashContents: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'pos_touchscreen_terminal',
    'thermal_receipt_printer',
    'handheld_barcode_scanner',
    'retail_checkout_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'clinical_ivory', 'retro_mint'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drawerWidth = clamp(options.drawerWidth, 0.38, 0.56, 0.46);
  const billSlots = clampInt(options.billSlots, 3, 5, 4);
  const hasCashContents = options.hasCashContents !== undefined ? Boolean(options.hasCashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, drawerWidth, billSlots, hasCashContents, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    matte_obsidian: { chassis: '#2D323B', face: '#383F4B', till: '#23272F', rubber: '#1C1F25', steel: '#C2CDD8', brass: '#D4A24C', glow: '#3FB950' },
    clinical_ivory: { chassis: '#E8ECF0', face: '#D9E0E8', till: '#3A424D', rubber: '#2C313A', steel: '#B8C4D0', brass: '#CFA049', glow: '#00E5FF' },
    retro_mint:     { chassis: '#6FA99B', face: '#5E9688', till: '#363C42', rubber: '#262B30', steel: '#CCD5DE', brass: '#DCAA4E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.016;
  const caseW = drawerWidth;
  const caseH = 0.118;
  const caseD = 0.43;
  const wallT = 0.016;
  const caseBotY = footH;
  const caseTopY = footH + caseH;
  const caseMidY = footH + caseH * 0.5;
  const innerW = caseW - wallT * 2;
  const innerH = caseH - wallT * 2;
  const trayW = innerW - 0.022;
  const trayH = innerH - 0.014;
  const trayD = caseD - wallT - 0.044;
  const faceW = innerW - 0.006;
  const faceH = innerH - 0.004;
  const faceThick = 0.022;
  const drawerStroke = 0.255;
  const trayCenterY = caseMidY - 0.002;
  const trayFloorY = -trayH * 0.5 + 0.012;
  const frontZ = caseD * 0.5 - faceThick;
  const rearInnerZ = -caseD * 0.5 + wallT;

  const L = strictLayout({
    footH, caseW, caseH, caseD, wallT, caseBotY, caseTopY, caseMidY,
    innerW, innerH, trayW, trayH, trayD, faceW, faceH, faceThick,
    drawerStroke, trayCenterY, trayFloorY, frontZ, rearInnerZ,
    rFoot: 0.022, rLock: 0.016, rSpringCoil: 0.017, rSpringWire: 0.0036, rCoin: 0.013,
    billSlots
  });

  const matChassis = makeMat('mat_drawer_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.54, microKind: 'panel_lines'
  });
  const matFace = makeMat('mat_drawer_face', 'primary_surface', {
    color: pal.face, roughness: 0.40, metalness: 0.30, hdrMetalness: 0.58, microKind: 'panel_lines'
  });
  const matTill = makeMat('mat_drawer_till', 'secondary_trim', {
    color: pal.till, roughness: 0.64, metalness: 0.04
  });
  const matRubber = makeMat('mat_drawer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_drawer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_drawer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_drawer_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const billColors = ['#7AB87C', '#D8B67A', '#C97B8B', '#6FA8D6', '#A08BC9'];
  const matBills = billColors.map((hex, i) => makeMat(`mat_banknote_${i + 1}`, 'cloth_accent', {
    color: hex, roughness: 0.84, metalness: 0.0
  }));
  const matPaperSlip = makeMat('mat_receipt_paper', 'cloth_accent', {
    color: '#F5EFE2', roughness: 0.86, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drawer_chassis) matByName.mat_drawer_chassis.color.set(p.chassis);
    if (matByName.mat_drawer_face) matByName.mat_drawer_face.color.set(p.face);
    if (matByName.mat_drawer_till) matByName.mat_drawer_till.color.set(p.till);
    if (matByName.mat_drawer_rubber) matByName.mat_drawer_rubber.color.set(p.rubber);
    if (matByName.mat_drawer_steel) matByName.mat_drawer_steel.color.set(p.steel);
    if (matByName.mat_drawer_brass) matByName.mat_drawer_brass.color.set(p.brass);
    if (matByName.mat_drawer_status_led) {
      matByName.mat_drawer_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_drawer_status_led, gHex, 0.22);
      setNightEmissive(matByName.mat_drawer_status_led, gHex, 1.45);
    }
  });

  // 1. Primary Outer Steel Chassis (hollow +Z front cavity)
  const chassisGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.caseD - L.wallT * 1.4, 0.008, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('drawer_chassis_shell', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.caseMidY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Top rubber anti-slip POS deck pad + 4 hex corner bolts
  const topPadGeo = makeRoundedBox(L.caseW - 0.056, 0.007, L.caseD - 0.056, 0.003, 1, roleProfile.smoothness || 2.4);
  const topPad = markNamedPart(makeMesh('chassis_top_pos_pad', topPadGeo, matRubber));
  topPad.position.set(0, L.caseTopY + 0.0025, 0);
  animGroup.add(topPad);
  topPadGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.004], [L.rFoot * 0.94, L.footH + 0.004], [0, L.footH + 0.004]
  ], 12);
  const boltGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.006, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chassis_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.044), 0, sz * (L.caseD * 0.5 - 0.044));
      animGroup.add(foot);

      const bolt = makeMesh(`chassis_top_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.caseW * 0.5 - 0.018), L.caseTopY + 0.002, sz * (L.caseD * 0.5 - 0.018));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // Side ventilation ribs & fixed internal ball-bearing outer slide channels
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008, 0.010, 0.14, 0.003, 1, 2.6));
  const outerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.024, L.caseD - L.wallT * 2.4, 0.002, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let i = 0; i < 3; i++) {
      const rib = makeMesh(`chassis_side_rib_${tag}_${i + 1}`, sideRibGeo, matSteel);
      rib.position.set(sx * (L.caseW * 0.5 + 0.002), L.caseMidY + (i - 1) * 0.022, -0.04);
      animGroup.add(rib);
    }
    const outerRail = makeMesh(`slide_rail_outer_${tag}`, outerRailGeo, matSteel);
    outerRail.position.set(sx * (L.innerW * 0.5 - 0.004), L.trayCenterY, 0.004);
    animGroup.add(outerRail);
  }
  sideRibGeo.dispose();
  outerRailGeo.dispose();

  // Back-3/4 Polish: Rear I/O Kick-Port Bay, Louvers & Spec Nameplate
  const rearBayGeo = makeRecessedPanel(0.11, 0.056, 0.016, 0.010, 0.010, 0.003, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('chassis_rear_io_bay', rearBayGeo, matRubber));
  rearBay.position.set(L.caseW * 0.24, L.caseMidY, -L.caseD * 0.5 - 0.004);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rjPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.024, 0.018, 0.003, 1, 2.6));
  const rjPort = makeMesh('rear_rj12_kick_port', rjPortGeo, matSteel);
  rjPort.position.set(L.caseW * 0.24 - 0.018, L.caseMidY, -L.caseD * 0.5 - 0.008);
  animGroup.add(rjPort);
  rjPortGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.010, 0.012], [0.006, 0.022], [0, 0.022]], 10);
  const grommet = makeMesh('rear_cable_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.caseW * 0.24 + 0.022, L.caseMidY, -L.caseD * 0.5 - 0.006);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const rearLouverGeo = makeRoundedBox(0.072, 0.008, 0.010, 0.002, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`chassis_rear_louver_${i + 1}`, rearLouverGeo, matSteel);
    lv.position.set(0, L.caseMidY + (i - 1) * 0.018, -L.caseD * 0.5 - 0.002);
    animGroup.add(lv);
  }
  rearLouverGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.044, 0.008, 0.002, 1, 2.6));
  const specPlate = markNamedPart(makeMesh('rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(-L.caseW * 0.25, L.caseMidY, -L.caseD * 0.5 - 0.003);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('POS-24V KICK', 16, 36, w - 32);
    ctx2d.fillStyle = '#8FA0B2';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SPRING EJECT · RJ12', 16, 60, w - 32);
  }, { width: 256, height: 96, roughness: 0.35, metalness: 0.20, transparent: false });
  mountSurfaceDecal('rear_spec_decal', specPlate, matRearDecal, [0.094, 0.036], {
    face: '-z', surfaceOffset: 0.003, parent: animGroup
  });

  // 2. Internal Spring-Loaded Ejector Mechanism (Rear Boss + Guide Rod + Dynamic Helical Coil Spring)
  const springStartZ = L.rearInnerZ + 0.008;
  const drawerBackWorldZ = L.frontZ + openAmount * L.drawerStroke - L.trayD;
  const springEndZ = Math.max(springStartZ + 0.026, drawerBackWorldZ + 0.008);

  const springBossGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.022, 0.012], [0.011, 0.016], [0, 0.016]], 12);
  const springBoss = markNamedPart(makeMesh('eject_spring_boss', springBossGeo, matSteel));
  springBoss.rotation.x = Math.PI * 0.5;
  springBoss.position.set(0, L.trayCenterY, L.rearInnerZ - 0.002);
  animGroup.add(springBoss);
  springBossGeo.dispose();

  const rodLen = Math.max(0.032, springEndZ - springStartZ + 0.012);
  const guideRodGeo = makeLatheProfile([[0, 0], [0.006, 0], [0.006, rodLen], [0, rodLen]], 10);
  const guideRod = makeMesh('eject_spring_guide_rod', guideRodGeo, matBrass);
  guideRod.rotation.x = Math.PI * 0.5;
  guideRod.position.set(0, L.trayCenterY, springStartZ - 0.004);
  animGroup.add(guideRod);
  guideRodGeo.dispose();

  const coilTurns = 7;
  const coilSamples = 56;
  const coilPts = [];
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * coilTurns * Math.PI * 2;
    const rFade = (i === 0 || i === coilSamples) ? L.rSpringCoil * 0.72 : L.rSpringCoil;
    coilPts.push([
      Math.cos(ang) * rFade,
      L.trayCenterY + Math.sin(ang) * rFade,
      springStartZ + t * (springEndZ - springStartZ)
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rSpringWire, coilSamples, 6, { capEnds: true });
  const coilMesh = markNamedPart(makeMesh('eject_spring_coil', coilGeo, matSteel));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 3. Articulated Prismatic Sliding Cash Drawer (Zeroed Pivot + Offset Sink)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.trayCenterY, L.frontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  // Drawer Front Faceplate + Ergonomic Pull + Media Check Slots + Keylock
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceThick, 0.007, 2, 2.5));
  const faceMesh = markNamedPart(makeMesh('drawer_faceplate', faceGeo, matFace));
  faceMesh.position.set(0, 0, L.faceThick * 0.5);
  drawerOff.add(faceMesh);
  faceGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW * 0.34, 0.016, 0.022, 0.005, 1, 2.5));
  const pullMesh = markNamedPart(makeMesh('drawer_pull_handle', pullGeo, matSteel));
  pullMesh.position.set(0, -L.faceH * 0.32, L.faceThick + 0.008);
  drawerOff.add(pullMesh);
  pullGeo.dispose();

  const mediaSlotW = Math.min(0.115, L.faceW * 0.27);
  const mediaSlotGeo = makeRecessedPanel(mediaSlotW, 0.015, 0.012, 0.0035, 0.009, 0.002, { upAxis: '+z' });
  for (const sx of [-1, 1]) {
    const slotM = makeMesh(`drawer_media_slot_${sx > 0 ? 'l' : 'r'}`, mediaSlotGeo, matRubber);
    slotM.position.set(sx * (L.faceW * 0.25), -L.faceH * 0.04, L.faceThick - 0.002);
    drawerOff.add(slotM);
  }
  mediaSlotGeo.dispose();

  // Keylock Cylinder + Status LED Ring + Articulated Key Pivot
  const lockX = L.faceW * 0.36;
  const lockY = L.faceH * 0.18;
  const lockBezelGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.008], [L.rLock * 0.78, 0.011], [0, 0.011]], 14);
  const lockBezel = markNamedPart(makeMesh('drawer_keylock_bezel', lockBezelGeo, matSteel));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(lockX, lockY, L.faceThick - 0.002);
  drawerOff.add(lockBezel);
  lockBezelGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rLock * 0.92, 0.0026, 6, 16);
  const ledRing = markNamedPart(makeMesh('drawer_status_led_ring', ledRingGeo, matGlow, false));
  ledRing.position.set(lockX, lockY, L.faceThick + 0.008);
  drawerOff.add(ledRing);
  ledRingGeo.dispose();

  const keyPivot = markNamedPart(mountPivotAtLocal('key_turn_pivot', drawerOff, [lockX, lockY, L.faceThick + 0.008], {
    role: 'lock_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] }
  }));
  const keyOff = makeOffsetGroup(keyPivot, 'key_turn_offset', { rot: [0, 0, openAmount > 0.05 ? -0.78 : 0] });
  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.004, -0.010], [0.022, -0.014], [0.028, 0], [0.022, 0.014], [-0.004, 0.010]
  ], 0.005, 0.0015, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }));
  const keyBow = makeMesh('drawer_lock_key', keyBowGeo, matBrass);
  keyBow.rotation.y = Math.PI * 0.5;
  keyBow.position.set(0, 0, 0.024);
  keyOff.add(keyBow);
  keyBowGeo.dispose();

  // Front Brand & Status Badge Decal
  const matFrontBadge = makeCanvasDecal('mat_drawer_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('QUICK-TILL PRO', 16, 40, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25, transparent: false });
  mountSurfaceDecal('drawer_front_badge', faceMesh, matFrontBadge, [0.11, 0.022], {
    face: '+z', offsetUV: [-L.faceW * 0.28, L.faceH * 0.24], surfaceOffset: 0.0035, parent: drawerOff
  });

  // Inner Moving Slide Rails
  const innerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008, 0.016, L.trayD - 0.012, 0.002, 1, 2.6));
  for (const sx of [-1, 1]) {
    const ir = makeMesh(`slide_rail_inner_${sx > 0 ? 'l' : 'r'}`, innerRailGeo, matSteel);
    ir.position.set(sx * (L.trayW * 0.5 + 0.004), 0, -L.trayD * 0.5);
    drawerOff.add(ir);
  }
  innerRailGeo.dispose();

  // 4. Upward-Opening Inner Cash Till Box + Bill/Coin Compartments + Spring Bill Clips
  const tillWall = 0.010;
  const tillGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, tillWall, L.trayH * 0.82, 0.004, { upAxis: '+y' });
  const tillMesh = markNamedPart(makeMesh('drawer_till_box', tillGeo, matTill));
  tillMesh.position.set(0, 0, -L.trayD * 0.5);
  drawerOff.add(tillMesh);
  tillGeo.dispose();

  const innerTillW = L.trayW - tillWall * 2;
  const innerTillD = L.trayD - tillWall * 2;
  const midDivZ = -L.trayD * 0.34;
  const divH = L.trayH * 0.68;
  const divT = 0.007;

  const midDivGeo = makeRoundedBox(innerTillW, divH, divT, 0.002, 1, 2.6);
  const midDiv = markNamedPart(makeMesh('till_mid_divider', midDivGeo, matTill));
  midDiv.position.set(0, L.trayFloorY + divH * 0.5, midDivZ);
  drawerOff.add(midDiv);
  midDivGeo.dispose();

  const billBayD = (L.trayD - tillWall) - Math.abs(midDivZ) - divT * 0.5;
  const billBayCenterZ = midDivZ - divT * 0.5 - billBayD * 0.5;
  const coinBayD = Math.abs(midDivZ) - tillWall - divT * 0.5;
  const coinBayCenterZ = -tillWall - coinBayD * 0.5;
  const slotPitch = innerTillW / billSlots;

  const billDivGeo = makeRoundedBox(divT, divH, billBayD, 0.002, 1, 2.6);
  const coinDivGeo = makeRoundedBox(divT, divH * 0.85, coinBayD, 0.002, 1, 2.6);
  for (let i = 1; i < billSlots; i++) {
    const dx = -innerTillW * 0.5 + i * slotPitch;
    const bDiv = makeMesh(`till_bill_divider_${i}`, billDivGeo, matTill);
    bDiv.position.set(dx, L.trayFloorY + divH * 0.5, billBayCenterZ);
    drawerOff.add(bDiv);

    const cDiv = makeMesh(`till_coin_divider_${i}`, coinDivGeo, matTill);
    cDiv.position.set(dx, L.trayFloorY + divH * 0.425, coinBayCenterZ);
    drawerOff.add(cDiv);
  }
  billDivGeo.dispose();
  coinDivGeo.dispose();

  // Spring-loaded Bill-Weight Clips + Optional Banknotes & Coin Stacks
  const clipHingeGeo = makeRoundedBox(slotPitch * 0.44, 0.010, 0.012, 0.003, 1, 2.6);
  const clipPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(slotPitch * 0.36, 0.007, 0.022, 0.002, 1, 2.6));
  const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, 0.0032, 12);

  for (let i = 0; i < billSlots; i++) {
    const sx = -innerTillW * 0.5 + (i + 0.5) * slotPitch;
    const stackH = hasCashContents ? (0.012 + (i % 3) * 0.0045) : 0;

    if (hasCashContents) {
      const noteW = slotPitch - divT - 0.012;
      const noteD = billBayD - 0.026;
      const noteGeo = makeRoundedBox(noteW, stackH, noteD, 0.002, 1, 2.8);
      const noteMesh = makeMesh(`banknote_stack_${i + 1}`, noteGeo, matBills[i % matBills.length]);
      noteMesh.position.set(sx, L.trayFloorY + stackH * 0.5, billBayCenterZ + 0.004);
      noteMesh.rotation.y = (rand() - 0.5) * 0.05;
      drawerOff.add(noteMesh);
      noteGeo.dispose();

      const bandGeo = makeRoundedBox(noteW + 0.002, stackH + 0.0015, 0.018, 0.001, 1, 2.8);
      const bandMesh = makeMesh(`banknote_band_${i + 1}`, bandGeo, matPaperSlip);
      bandMesh.position.set(sx, L.trayFloorY + stackH * 0.5, billBayCenterZ + 0.004);
      bandMesh.rotation.y = noteMesh.rotation.y;
      drawerOff.add(bandMesh);
      bandGeo.dispose();

      const coinCount = 3 + ((i * 2) % 4);
      const cStackH = coinCount * 0.0032;
      const coinStackGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, cStackH, 12);
      const coinMat = i % 2 === 0 ? matBrass : matSteel;
      const coinStack = makeMesh(`coin_stack_${i + 1}`, coinStackGeo, coinMat);
      coinStack.position.set(sx - slotPitch * 0.14, L.trayFloorY + cStackH * 0.5, coinBayCenterZ + 0.006);
      drawerOff.add(coinStack);
      coinStackGeo.dispose();

      const singleCoin = makeMesh(`coin_loose_${i + 1}`, coinGeo, i % 2 === 0 ? matSteel : matBrass);
      singleCoin.position.set(sx + slotPitch * 0.16, L.trayFloorY + 0.002, coinBayCenterZ - 0.010);
      drawerOff.add(singleCoin);
    }

    // Hinged Chrome Bill-Weight Clip resting on banknotes (or till floor)
    const clipRearZ = -L.trayD + tillWall + 0.010;
    const clipTipY = L.trayFloorY + stackH + 0.005;
    const clipHinge = makeMesh(`bill_clip_hinge_${i + 1}`, clipHingeGeo, matSteel);
    clipHinge.position.set(sx, L.trayFloorY + divH * 0.72, clipRearZ);
    drawerOff.add(clipHinge);

    const wirePts = [
      [sx, L.trayFloorY + divH * 0.72, clipRearZ + 0.004],
      [sx, clipTipY + 0.014, billBayCenterZ - billBayD * 0.12],
      [sx, clipTipY + 0.002, billBayCenterZ + billBayD * 0.22]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0028, 12, 6, { capEnds: true });
    const wireMesh = makeMesh(`bill_clip_arm_${i + 1}`, wireGeo, matSteel);
    drawerOff.add(wireMesh);
    wireGeo.dispose();

    const padMesh = makeMesh(`bill_clip_weight_${i + 1}`, clipPadGeo, matBrass);
    padMesh.position.set(sx, clipTipY, billBayCenterZ + billBayD * 0.24);
    drawerOff.add(padMesh);
  }
  clipHingeGeo.dispose();
  clipPadGeo.dispose();
  coinGeo.dispose();

  if (hasCashContents) {
    const slipGeo = makeRoundedBox(mediaSlotW * 0.72, 0.0025, 0.044, 0.001, 1, 2.6);
    const slipMesh = makeMesh('drawer_check_slip', slipGeo, matPaperSlip);
    slipMesh.position.set(-L.faceW * 0.25, -L.faceH * 0.04, L.faceThick + 0.014);
    slipMesh.rotation.set(0.08, 0.04, 0);
    drawerOff.add(slipMesh);
    slipGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.caseTopY + 0.006, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, L.trayFloorY + 0.024, billBayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', drawerOff, [0, L.trayFloorY + 0.020, coinBayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_drawer_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([faceMesh, tillMesh], {
    name: 'col_drawer_tray',
    type: 'box',
    parentNode: drawerOff,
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