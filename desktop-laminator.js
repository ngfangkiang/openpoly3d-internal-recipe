// Asset: desktop_laminator | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Thermal desktop laminator with hinged service hood, sliding feed tray, dual heated rollers, OLED control deck & optional laminated pouch.

export const meta = {
  id: 'desktop_laminator',
  name: 'Desktop Thermal Laminator',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.40,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_appliance', 'openable_hood', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['office', 'laminator', 'appliance', 'tech', 'desk', 'printshop', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of closed laminator hood for resting small office props or document stacks',
    top_stack: 'Secondary top deck slot offset away from control panel',
    interior_socket: 'Inside heated roller service bay for status VFX or maintenance pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_white',
      options: ['studio_white', 'graphite_pro', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    feedWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.04
    },
    hasLaminatingPouch: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio White A4 Laminator',
      values: { colorway: 'studio_white', accentColor: '', feedWidth: 0.46, hasLaminatingPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Personal Unit',
      values: { colorway: 'retro_mint', accentColor: '', feedWidth: 0.36, hasLaminatingPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide-Format A3 Pro Open',
      values: { colorway: 'graphite_pro', accentColor: '', feedWidth: 0.58, hasLaminatingPouch: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Printshop Active',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', feedWidth: 0.48, hasLaminatingPouch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standby Retro Mint Wide',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', feedWidth: 0.52, hasLaminatingPouch: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_paper_shredder',
    'desktop_label_printer',
    'guillotine_paper_trimmer',
    'stackable_document_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_white', 'graphite_pro', 'retro_mint'], 'studio_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const feedWidth = clamp(options.feedWidth, 0.36, 0.58, 0.46);
  const hasLaminatingPouch = options.hasLaminatingPouch !== undefined ? Boolean(options.hasLaminatingPouch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, feedWidth, hasLaminatingPouch, openAmount, nightMode, scale: scaleVal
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
    studio_white: { body: '#EAEFF5', hood: '#F6F9FC', trim: '#383F4B', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262B33', roller: '#D4573B', led: '#00E5FF', lever: '#C93B4B' },
    graphite_pro: { body: '#363D48', hood: '#454E5C', trim: '#222730', metal: '#A8B5C4', brass: '#D9A74A', rubber: '#1C2026', roller: '#E06D3B', led: '#3FB950', lever: '#FF9E2C' },
    retro_mint:   { body: '#B8DDD0', hood: '#D2ECE3', trim: '#3A4A48', metal: '#C2CDD8', brass: '#D4A24C', rubber: '#2B3332', roller: '#D95D48', led: '#FF9E2C', lever: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = feedWidth * S;
  const baseH = 0.068 * S;
  const lidH = 0.036 * S;
  const bodyD = 0.215 * S;
  const footH = 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5 + 0.014 * S;
  const lidCenterZ = -lidHingeZ;
  const slotW = bodyW * 0.74;
  const trayW = slotW + 0.024 * S;
  const trayD = 0.115 * S;
  const trayStroke = 0.075 * S;
  const rRoller = 0.013 * S;
  const rFoot = 0.018 * S;
  const rDial = 0.016 * S;
  const rWire = 0.0045 * S;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, bodyW, baseH, lidH, bodyD, footH, lidHingeY, lidHingeZ, lidCenterZ,
    slotW, trayW, trayD, trayStroke, rRoller, rFoot, rDial, rWire, smooth
  });

  const matBody = makeMat('mat_lam_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matHood = makeMat('mat_lam_hood', 'primary_surface', {
    color: pal.hood, roughness: 0.36, metalness: 0.06, weathering: 'none'
  });
  const matTrim = makeMat('mat_lam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_lam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matRoller = makeMat('mat_lam_roller', 'secondary_trim', {
    color: pal.roller, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_lam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_lam_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLever = makeMat('mat_lam_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.44, metalness: 0.05
  });
  const matPaper = makeMat('mat_lam_paper', 'cloth_accent', {
    color: '#F7F5EE', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_lam_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_lam_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHeaterGlow = makeMat('mat_lam_heater', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.18, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lam_body) matByName.mat_lam_body.color.set(p.body);
    if (matByName.mat_lam_hood) matByName.mat_lam_hood.color.set(p.hood);
    if (matByName.mat_lam_trim) matByName.mat_lam_trim.color.set(p.trim);
    if (matByName.mat_lam_rubber) matByName.mat_lam_rubber.color.set(p.rubber);
    if (matByName.mat_lam_roller) matByName.mat_lam_roller.color.set(p.roller);
    if (matByName.mat_lam_metal) matByName.mat_lam_metal.color.set(p.metal);
    if (matByName.mat_lam_lever) matByName.mat_lam_lever.color.set(p.lever);
    if (matByName.mat_lam_led) {
      matByName.mat_lam_led.color.set(lHex);
      setDayEmissive(matByName.mat_lam_led, lHex, 0.28);
      setNightEmissive(matByName.mat_lam_led, lHex, 1.45);
    }
    if (matByName.mat_lam_heater) {
      setDayEmissive(matByName.mat_lam_heater, '#FF9E2C', 0.20);
      setNightEmissive(matByName.mat_lam_heater, '#FF9E2C', 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, 0.028 * S, L.baseH * 0.62, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('laminator_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthTrim = makeMesh('laminator_lower_skid', makeRoundedBox(L.bodyW - 0.016 * S, 0.012 * S, L.bodyD - 0.016 * S, 0.005 * S, 2, L.smooth), matTrim);
  plinthTrim.position.set(0, L.footH + 0.004 * S, 0);
  animGroup.add(plinthTrim);

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`laminator_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.038 * S), 0, sz * (L.bodyD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rollerLen = L.bodyW - 0.076 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerLen * 0.5], [L.rRoller, -rollerLen * 0.5], [L.rRoller, rollerLen * 0.5], [0, rollerLen * 0.5]
  ], 14);
  const shaftGeo = makeLatheProfile([
    [0, -(rollerLen * 0.5 + 0.014 * S)], [0.005 * S, -(rollerLen * 0.5 + 0.014 * S)],
    [0.005 * S, rollerLen * 0.5 + 0.014 * S], [0, rollerLen * 0.5 + 0.014 * S]
  ], 10);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.014 * S, 0.010 * S, 0.48), 0.007 * S, 0.0012 * S, { axis: 'x', bevelSegments: 1 }
  ));

  const rollerY = L.footH + L.baseH * 0.72;
  for (const [tag, rz] of [['front', 0.020 * S], ['rear', -0.020 * S]]) {
    const roller = markNamedPart(makeMesh(`laminator_roller_${tag}`, rollerGeo, matRoller));
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(0, rollerY, rz);
    const shaft = makeMesh(`laminator_shaft_${tag}`, shaftGeo, matMetal);
    shaft.rotation.z = Math.PI * 0.5;
    shaft.position.set(0, rollerY, rz);
    const gear = makeMesh(`laminator_gear_${tag}`, gearGeo, matBrass);
    gear.position.set(-L.bodyW * 0.5 + 0.036 * S, rollerY, rz);
    animGroup.add(roller, shaft, gear);
  }
  rollerGeo.dispose(); shaftGeo.dispose(); gearGeo.dispose();

  const heaterBar = makeMesh('laminator_heater_plate', makeRoundedBox(rollerLen * 0.96, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.5), matMetal);
  heaterBar.position.set(0, L.footH + L.baseH * 0.46, 0);
  const heaterCore = makeMesh('laminator_heater_core', makeRoundedBox(rollerLen * 0.86, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4), matHeaterGlow, false);
  heaterCore.position.set(0, L.footH + L.baseH * 0.52, 0);
  animGroup.add(heaterBar, heaterCore);

  const frontThroat = markNamedPart(makeMesh(
    'laminator_front_throat',
    makeRecessedPanel(L.slotW + 0.028 * S, 0.028 * S, 0.024 * S, 0.008 * S, 0.016 * S, 0.004 * S, { face: '+z' }),
    matTrim
  ));
  frontThroat.position.set(-0.020 * S, L.footH + L.baseH * 0.66, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontThroat);

  const rearExit = markNamedPart(makeMesh(
    'laminator_rear_exit',
    makeRecessedPanel(L.slotW + 0.024 * S, 0.024 * S, 0.020 * S, 0.007 * S, 0.014 * S, 0.004 * S, { face: '-z' }),
    matTrim
  ));
  rearExit.position.set(-0.020 * S, L.footH + L.baseH * 0.66, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearExit);

  const ventSlatGeo = makeRoundedBox(L.bodyW * 0.34, 0.0045 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`laminator_rear_vent_${vi + 1}`, ventSlatGeo, matTrim);
    slat.position.set(-L.bodyW * 0.22, L.footH + 0.016 * S + vi * 0.0085 * S, -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  const powerBlock = makeMesh('laminator_iec_socket', makeRecessedPanel(0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, 0.009 * S, 0.002 * S, { face: '-z' }), matRubber);
  powerBlock.position.set(L.bodyW * 0.34, L.footH + 0.026 * S, -L.bodyD * 0.5 - 0.004 * S);
  const rockerSwitch = makeMesh('laminator_power_rocker', makeRoundedBox(0.016 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLever);
  rockerSwitch.position.set(L.bodyW * 0.24, L.footH + 0.026 * S, -L.bodyD * 0.5 - 0.005 * S);
  rockerSwitch.rotation.x = 0.18;
  animGroup.add(powerBlock, rockerSwitch);

  const matSpecDecal = makeCanvasDecal('mat_lam_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OP3D THERMO-LAM', 18, 38, w - 36);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('220-240V ~ 50Hz  450W', 18, 66, w - 36);
    ctx2d.fillText('MAX 125 MIC  CE  RoHS', 18, 92, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.35, transparent: false });
  mountSurfaceDecal('laminator_rear_spec_plate', baseMesh, matSpecDecal, [0.095 * S, 0.040 * S], {
    face: '-z',
    offsetUV: [0.02 * S, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const wireZ0 = -L.bodyD * 0.5 + 0.008 * S;
  const wireZ1 = -L.bodyD * 0.5 - 0.072 * S;
  const wireY0 = L.footH + L.baseH * 0.56;
  const wireY1 = wireY0 - 0.010 * S;
  const exitWireGeo = makeTaperedTube([
    [-L.slotW * 0.36 - 0.02 * S, wireY0, wireZ0],
    [-L.slotW * 0.36 - 0.02 * S, wireY1, wireZ1],
    [L.slotW * 0.36 - 0.02 * S, wireY1, wireZ1],
    [L.slotW * 0.36 - 0.02 * S, wireY0, wireZ0]
  ], L.rWire, 18, 8);
  const exitWire = markNamedPart(makeMesh('laminator_rear_exit_wire', exitWireGeo, matMetal));
  animGroup.add(exitWire);
  exitWireGeo.dispose();

  const sideVent = makeMesh('laminator_side_vent_r', makeRecessedPanel(0.012 * S, 0.032 * S, 0.095 * S, 0.005 * S, 0.008 * S, 0.003 * S, { face: '-x' }), matTrim);
  sideVent.position.set(-L.bodyW * 0.5 - 0.003 * S, L.footH + L.baseH * 0.48, 0);
  animGroup.add(sideVent);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.002 * S, L.footH + L.baseH * 0.54, -0.020 * S], {
    role: 'lever_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 30] }
  }));
  const leverHub = makeMesh('laminator_lever_hub', makeRoundedBox(0.014 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5), matTrim);
  leverHub.position.set(0.005 * S, 0, 0);
  const leverArm = makeMesh('laminator_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.5)), matMetal);
  leverArm.position.set(0.012 * S, 0, 0.018 * S);
  const leverTip = makeMesh('laminator_lever_tip', makeRoundedBox(0.018 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.4), matLever);
  leverTip.position.set(0.014 * S, 0, 0.040 * S);
  leverPivot.add(leverHub, leverArm, leverTip);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hoodGeo = makeRoundedBox(L.bodyW - 0.006 * S, L.lidH, L.bodyD - 0.010 * S, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const hoodMesh = markNamedPart(makeMesh('laminator_hood', hoodGeo, matHood));
  hoodMesh.position.set(0, L.lidH * 0.5, L.lidCenterZ);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`laminator_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bodyW * 0.34), 0.002 * S, 0.002 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const throatTrim = markNamedPart(makeMesh('laminator_top_scale_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.012 * S, 0.007 * S, 0.040 * S, 0.003 * S, 1, 2.5)), matMetal));
  throatTrim.position.set(-0.020 * S, L.lidH + 0.002 * S, L.lidCenterZ + L.bodyD * 0.24);
  lidOffset.add(throatTrim);

  const matScaleDecal = makeCanvasDecal('mat_lam_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E2EC';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 20; i++) {
      const tx = 24 + (i / 20) * (w - 48);
      const tall = i % 5 === 0 ? 28 : 14;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 8);
      ctx2d.lineTo(tx, h - 8 - tall);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('A3', 22, 34, 48);
    ctx2d.fillText('A4', w * 0.24, 34, 48);
    ctx2d.fillText('A5', w * 0.48, 34, 48);
    ctx2d.fillText('A4', w * 0.72, 34, 48);
    ctx2d.fillText('A3', w - 58, 34, 48);
  }, { width: 512, height: 96, roughness: 0.30, metalness: 0.25, transparent: false });
  mountSurfaceDecal('laminator_scale_guide', throatTrim, matScaleDecal, [L.slotW * 0.94, 0.030 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const ctrlX = L.bodyW * 0.5 - 0.056 * S;
  const ctrlDeck = markNamedPart(makeMesh('laminator_control_deck', makeRecessedPanel(0.088 * S, 0.010 * S, L.bodyD * 0.74, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: '+y' }), matTrim));
  ctrlDeck.position.set(ctrlX, L.lidH + 0.002 * S, L.lidCenterZ);
  lidOffset.add(ctrlDeck);

  const matOledDecal = makeCanvasDecal('mat_lam_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D3549';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('125°C', 20, 66, w - 40);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('● READY', 20, 112, w - 40);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('HOT  125 MIC', 20, 152, w - 40);
  }, {
    width: 256, height: 176, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('laminator_oled_display', ctrlDeck, matOledDecal, [0.066 * S, 0.044 * S], {
    face: '+y',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const ledStrip = markNamedPart(makeMesh('laminator_status_led', makeRoundedBox(0.064 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4), matGlow, false));
  ledStrip.position.set(ctrlX, L.lidH + 0.006 * S, L.lidCenterZ + 0.004 * S);
  lidOffset.add(ledStrip);

  const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial * 0.92, 0.012 * S], [0, 0.012 * S]], 14);
  const dialMesh = markNamedPart(makeMesh('laminator_temp_dial', dialGeo, matMetal));
  dialMesh.position.set(ctrlX, L.lidH + 0.004 * S, L.lidCenterZ + 0.036 * S);
  lidOffset.add(dialMesh);
  dialGeo.dispose();

  const btnGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let bi = 0; bi < 3; bi++) {
    const btn = makeMesh(`laminator_btn_${bi + 1}`, btnGeo, bi === 0 ? matLever : matMetal);
    btn.position.set(ctrlX - 0.022 * S + bi * 0.022 * S, L.lidH + 0.005 * S, L.lidCenterZ + 0.064 * S);
    lidOffset.add(btn);
  }
  btnGeo.dispose();

  const topVentGeo = makeRoundedBox(L.slotW * 0.86, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (let ti = 0; ti < 3; ti++) {
    const tv = makeMesh(`laminator_top_vent_${ti + 1}`, topVentGeo, matTrim);
    tv.position.set(-0.020 * S, L.lidH + 0.001 * S, L.lidCenterZ - 0.056 * S + ti * 0.016 * S);
    lidOffset.add(tv);
  }
  topVentGeo.dispose();

  const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [-0.020 * S, L.footH + L.baseH * 0.56, L.bodyD * 0.5], {
    role: 'tray_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayDeck = markNamedPart(makeMesh('laminator_feed_tray', makeRoundedBox(L.trayW, 0.010 * S, L.trayD, 0.004 * S, 2, L.smooth), matBody));
  trayDeck.position.set(0, 0, L.trayD * 0.42);
  trayOff.add(trayDeck);

  const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.trayD * 0.86, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`laminator_feed_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matTrim);
    guide.position.set(sx * (L.trayW * 0.5 - 0.012 * S), 0.009 * S, L.trayD * 0.42);
    trayOff.add(guide);
  }
  guideGeo.dispose();

  if (hasLaminatingPouch) {
    const docW = L.slotW * 0.68;
    const docD = 0.135 * S;
    const docMesh = markNamedPart(makeMesh('laminator_pouch_paper', makeRoundedBox(docW, 0.0022 * S, docD, 0.001 * S, 1, 2.2), matPaper));
    docMesh.position.set(0, 0.0072 * S, 0.056 * S);
    trayOff.add(docMesh);

    const matDocDecal = makeCanvasDecal('mat_lam_doc_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF8F2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(28, 30, w - 56, 36);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('OFFICIAL PASS', 42, 55, w - 84);
      ctx2d.fillStyle = '#3A414A';
      ctx2d.fillRect(36, 90, w * 0.52, 12);
      ctx2d.fillRect(36, 114, w * 0.42, 10);
      ctx2d.fillRect(36, 136, w * 0.48, 10);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w - 58, 130, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 192, roughness: 0.72, metalness: 0.0, transparent: false });
    mountSurfaceDecal('laminator_doc_art', docMesh, matDocDecal, [docW * 0.90, docD * 0.86], {
      face: '+y',
      surfaceOffset: 0.0014 * S,
      parent: trayOff
    });

    const filmMesh = markNamedPart(makeMesh('laminator_pouch_film', makeRoundedBox(docW + 0.016 * S, 0.0052 * S, docD + 0.014 * S, 0.002 * S, 1, 2.2), matGlass, false));
    filmMesh.position.set(0, 0.0080 * S, 0.056 * S);
    trayOff.add(filmMesh);

    const caddy = markNamedPart(makeMesh('laminator_corner_rounder', makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.4), matTrim));
    caddy.position.set(-L.bodyW * 0.5 + 0.028 * S, L.footH + 0.011 * S, L.bodyD * 0.5 + 0.026 * S);
    const caddyBtn = makeMesh('laminator_rounder_btn', makeRoundedBox(0.026 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.4), matLever);
    caddyBtn.position.set(-L.bodyW * 0.5 + 0.028 * S, L.footH + 0.024 * S, L.bodyD * 0.5 + 0.026 * S);
    animGroup.add(caddy, caddyBtn);
  }

  addSocket('tabletop_center', lidOffset, [0, L.lidH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [-L.bodyW * 0.14, L.lidH, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_laminator_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(lidOffset, { name: 'col_laminator_lid', type: 'box', parentNode: lidOffset, layer: 'mechanism' });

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