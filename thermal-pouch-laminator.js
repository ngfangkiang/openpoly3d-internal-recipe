// Asset: thermal_pouch_laminator | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop thermal pouch laminator with hinged jam-release cover, twin heated silicone rollers,
// prismatic rear exit catch tray, backlit temperature console, and optional laminating pouch.

export const meta = {
  id: 'thermal_pouch_laminator',
  name: 'Thermal Pouch Laminator',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_appliance', 'openable_cover', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['office', 'laminator', 'appliance', 'desktop', 'tech', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside heated roller chamber for maintenance props or thermal status VFX',
    top_stack: 'Top cover deck for stacking laminated sheets or lightweight desk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_pearl',
      options: ['studio_pearl', 'graphite_pro', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    formatWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Pearl A4+ Laminator',
      values: { colorway: 'studio_pearl', accentColor: '', formatWidth: 0.44, hasLaminatingPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Graphite A4 Unit',
      values: { colorway: 'graphite_pro', accentColor: '', formatWidth: 0.36, hasLaminatingPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide A3 Service Open',
      values: { colorway: 'graphite_pro', accentColor: '', formatWidth: 0.54, hasLaminatingPouch: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Heating',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', formatWidth: 0.46, hasLaminatingPouch: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Mint Wide Deck',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', formatWidth: 0.50, hasLaminatingPouch: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_paper_shredder',
    'guillotine_paper_trimmer',
    'usb_c_docking_hub',
    'ergonomic_desk_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_pearl', 'graphite_pro', 'retro_mint'], 'studio_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const formatWidth = clamp(options.formatWidth, 0.36, 0.54, 0.44);
  const hasLaminatingPouch = options.hasLaminatingPouch !== undefined ? Boolean(options.hasLaminatingPouch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, formatWidth, hasLaminatingPouch, openAmount, nightMode, scale: scaleVal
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
    studio_pearl: { body: '#EEF2F6', trim: '#343B46', endcap: '#D7DFE8', metal: '#B8C4D0', roller: '#D46A43', ready: '#00E5FF', power: '#FF9E2C' },
    graphite_pro: { body: '#3B424D', trim: '#1F242C', endcap: '#2D333D', metal: '#C2CDD8', roller: '#C95A3A', ready: '#3FB950', power: '#FF9E2C' },
    retro_mint:   { body: '#CFE6DC', trim: '#3B4A46', endcap: '#A8CFC0', metal: '#D4A24C', roller: '#D96B4B', ready: '#00E5FF', power: '#FF6B4A' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_pearl;
  const readyHex = resolveHex(accentColor, pal.ready);
  const powerHex = pal.power;

  const S = scaleVal;
  const bodyW = formatWidth * S;
  const bodyD = 0.175 * S;
  const footH = 0.012 * S;
  const baseH = 0.064 * S;
  const lidH = 0.032 * S;
  const wallT = 0.022 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5 + 0.010 * S;
  const feedSlotW = bodyW - 0.095 * S;
  const feedSlotH = 0.018 * S;
  const trayD = 0.088 * S;
  const exitTrayStroke = 0.092 * S;
  const rRoller = 0.0145 * S;
  const rAxle = 0.0055 * S;
  const rLed = 0.0055 * S;
  const rPin = 0.0022 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, lidH, wallT,
    lidHingeY, lidHingeZ, feedSlotW, feedSlotH, trayD, exitTrayStroke,
    rRoller, rAxle, rLed, rPin, smooth
  });

  const matBody = makeMat('mat_lam_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.04, weathering: 'none'
  });
  const matEndcap = makeMat('mat_lam_endcap', 'primary_surface', {
    color: pal.endcap, roughness: 0.48, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_lam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.05, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_lam_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_lam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRoller = makeMat('mat_lam_roller', 'secondary_trim', {
    color: pal.roller, roughness: 0.58, metalness: 0.02, microKind: 'rubber'
  });
  const matPouchFilm = makeMat('mat_lam_pouch_film', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matPaper = makeMat('mat_lam_paper', 'cloth_accent', {
    color: '#FFFDF8', roughness: 0.78, metalness: 0.0
  });
  const matLedReady = makeMat('mat_lam_led_ready', 'emissive_core', {
    color: readyHex, roughness: 0.12, metalness: 0.10,
    emissive: readyHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: readyHex, dayEmissiveIntensity: 0.30,
    nightEmissive: readyHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedPower = makeMat('mat_lam_led_power', 'emissive_core', {
    color: powerHex, roughness: 0.14, metalness: 0.08,
    emissive: powerHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: powerHex, dayEmissiveIntensity: 0.22,
    nightEmissive: powerHex, nightEmissiveIntensity: 1.35
  });

  const matConsoleDecal = makeCanvasDecal('mat_lam_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5565';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('THERMAL PRO', 26, 56, w - 52);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('COLD   3 MIL   5 MIL', 26, 114, w - 52);
    ctx2d.fillStyle = '#303947';
    ctx2d.fillRect(26, 134, w - 52, 8);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(26, 134, (w - 52) * 0.62, 8);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PWR       READY      ABS', 26, 196, w - 52);
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: '#0C1620', dayEmissiveIntensity: 0.12,
    nightEmissive: '#224455', nightEmissiveIntensity: 0.65
  });

  const matRearPlateDecal = makeCanvasDecal('mat_lam_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A96A6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E4ECF5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL TL-400 SERIES', 16, 36, w - 32);
    ctx2d.fillStyle = '#AEB9C7';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('220-240V ~ 50Hz  360W', 16, 64, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('CAUTION: HOT SURFACE', 16, 98, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });

  const matPouchDocDecal = makeCanvasDecal('mat_lam_pouch_doc', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAFBFD';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 74);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CERTIFIED ACCESS PASS', 28, 48, w - 56);
    ctx2d.fillStyle = '#D4E4FA';
    ctx2d.fillRect(28, 100, 120, 140);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(88, 152, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(54, 188, 68, 42);
    ctx2d.fillStyle = '#2E3440';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ID #0482-MY', 172, 134, w - 200);
    ctx2d.fillStyle = '#6A7688';
    ctx2d.fillRect(172, 158, w - 210, 14);
    ctx2d.fillRect(172, 188, w - 250, 14);
    ctx2d.fillRect(172, 218, w - 230, 14);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w - 64, h - 60, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#252B33';
    for (let i = 0; i < 18; i++) {
      const bw = i % 3 === 0 ? 8 : 4;
      ctx2d.fillRect(28 + i * 16, h - 76, bw, 40);
    }
  }, { width: 512, height: 384, roughness: 0.45, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_pearl;
    const rH = rHex(applied.accentColor, p.ready);
    if (matByName.mat_lam_body) matByName.mat_lam_body.color.set(p.body);
    if (matByName.mat_lam_endcap) matByName.mat_lam_endcap.color.set(p.endcap);
    if (matByName.mat_lam_trim) matByName.mat_lam_trim.color.set(p.trim);
    if (matByName.mat_lam_metal) matByName.mat_lam_metal.color.set(p.metal);
    if (matByName.mat_lam_roller) matByName.mat_lam_roller.color.set(p.roller);
    if (matByName.mat_lam_led_ready) {
      matByName.mat_lam_led_ready.color.set(rH);
      setDayEmissive(matByName.mat_lam_led_ready, rH, 0.30);
      setNightEmissive(matByName.mat_lam_led_ready, rH, 1.55);
    }
    if (matByName.mat_lam_led_power) {
      matByName.mat_lam_led_power.color.set(p.power);
      setDayEmissive(matByName.mat_lam_led_power, p.power, 0.22);
      setNightEmissive(matByName.mat_lam_led_power, p.power, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.wallT, L.baseH * 0.72, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('laminator_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, L.footH * 0.45], [0.016 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`laminator_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH + 0.004 * S, L.bodyD + 0.006 * S, 0.010 * S, 2, L.smooth));
  const sideGripGeo = makeRoundedBox(0.008 * S, L.baseH * 0.42, L.bodyD * 0.46, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`laminator_endcap_${sTag}`, endcapGeo, matEndcap));
    cap.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.5, 0);
    const grip = makeMesh(`laminator_side_grip_${sTag}`, sideGripGeo, matTrim);
    grip.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(cap, grip);
  }
  endcapGeo.dispose();
  sideGripGeo.dispose();

  const feedBezelGeo = makeRecessedPanel(L.feedSlotW + 0.030 * S, L.feedSlotH + 0.022 * S, 0.020 * S, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const feedBezel = markNamedPart(makeMesh('laminator_feed_bezel', feedBezelGeo, matTrim));
  feedBezel.position.set(0, L.footH + L.baseH * 0.52, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(feedBezel);
  feedBezelGeo.dispose();

  const feedTrayShape = [
    [-L.trayD * 0.5, 0],
    [L.trayD * 0.5, -0.009 * S],
    [L.trayD * 0.5, -0.002 * S],
    [-L.trayD * 0.5, 0.008 * S]
  ];
  const feedTrayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(feedTrayShape, L.feedSlotW + 0.022 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const feedTray = markNamedPart(makeMesh('laminator_feed_tray', feedTrayGeo, matBody));
  feedTray.position.set(0, L.footH + L.baseH * 0.34, L.bodyD * 0.5 + L.trayD * 0.5 + 0.002 * S);
  animGroup.add(feedTray);
  feedTrayGeo.dispose();

  const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, L.trayD * 0.72, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`laminator_feed_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matTrim);
    guide.position.set(sx * (L.feedSlotW * 0.36), L.footH + L.baseH * 0.37, L.bodyD * 0.5 + L.trayD * 0.45);
    guide.rotation.x = 0.10;
    animGroup.add(guide);
  }
  guideGeo.dispose();

  const rollerSpan = L.bodyW - L.wallT * 2 - 0.020 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerSpan * 0.5], [L.rRoller, -rollerSpan * 0.5], [L.rRoller, rollerSpan * 0.5], [0, rollerSpan * 0.5]
  ], 14);
  const axleGeo = makeLatheProfile([
    [0, -rollerSpan * 0.54], [L.rAxle, -rollerSpan * 0.54], [L.rAxle, rollerSpan * 0.54], [0, rollerSpan * 0.54]
  ], 10);

  for (const [rTag, rz] of [['front', 0.022 * S], ['rear', -0.022 * S]]) {
    const roller = markNamedPart(makeMesh(`laminator_roller_${rTag}`, rollerGeo, matRoller));
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(0, L.footH + L.baseH * 0.56, rz);
    const axle = makeMesh(`laminator_roller_axle_${rTag}`, axleGeo, matMetal);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(0, L.footH + L.baseH * 0.56, rz);
    animGroup.add(roller, axle);
  }
  rollerGeo.dispose();
  axleGeo.dispose();

  const heaterBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rollerSpan * 0.96, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.5));
  const heaterBar = markNamedPart(makeMesh('laminator_heater_shoe', heaterBarGeo, matMetal));
  heaterBar.position.set(0, L.footH + L.baseH * 0.72, 0);
  const heaterGlow = makeMesh('laminator_heater_glow', makeRoundedBox(rollerSpan * 0.88, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2), matLedPower, false);
  heaterGlow.position.set(0, L.footH + L.baseH * 0.62, 0);
  animGroup.add(heaterBar, heaterGlow);
  heaterBarGeo.dispose();

  const jamLever = markNamedPart(makeMesh('laminator_abs_jam_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.030 * S, 0.004 * S, 1, 2.4)), matRoller));
  jamLever.position.set(-L.bodyW * 0.5 + 0.036 * S, L.footH + L.baseH * 0.72, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(jamLever);

  const exitBezelGeo = makeRecessedPanel(L.feedSlotW + 0.026 * S, L.feedSlotH + 0.018 * S, 0.018 * S, 0.009 * S, 0.012 * S, 0.003 * S, { upAxis: '-z' });
  const exitBezel = markNamedPart(makeMesh('laminator_exit_bezel', exitBezelGeo, matTrim));
  exitBezel.position.set(0, L.footH + L.baseH * 0.52, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(exitBezel);
  exitBezelGeo.dispose();

  const rearSwitchBezel = makeMesh('laminator_rear_switch_bezel', makeRoundedBox(0.028 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.4), matTrim);
  rearSwitchBezel.position.set(L.bodyW * 0.5 - 0.042 * S, L.footH + L.baseH * 0.48, -L.bodyD * 0.5 - 0.003 * S);
  const rearSwitchToggle = makeMesh('laminator_rear_switch_toggle', makeRoundedBox(0.016 * S, 0.012 * S, 0.012 * S, 0.002 * S, 1, 2.4), matRoller);
  rearSwitchToggle.position.set(L.bodyW * 0.5 - 0.042 * S, L.footH + L.baseH * 0.48, -L.bodyD * 0.5 - 0.008 * S);
  rearSwitchToggle.rotation.x = 0.22;

  const powerInlet = makeMesh('laminator_rear_power_inlet', makeRecessedPanel(0.032 * S, 0.020 * S, 0.012 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' }), matRubber);
  powerInlet.position.set(L.bodyW * 0.5 - 0.084 * S, L.footH + L.baseH * 0.48, -L.bodyD * 0.5 - 0.003 * S);
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.009 * S, 8);
  for (const px of [-0.006 * S, 0.006 * S]) {
    const pin = makeMesh(`laminator_power_pin_${px > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(L.bodyW * 0.5 - 0.084 * S + px, L.footH + L.baseH * 0.48, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();
  animGroup.add(rearSwitchBezel, rearSwitchToggle, powerInlet);

  mountSurfaceDecal('laminator_rear_rating_decal', baseMesh, matRearPlateDecal, [0.095 * S, 0.034 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.22, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const exitTrayPivot = markNamedPart(mountPivotAtLocal('exit_tray_pivot', animGroup, [0, L.footH + L.baseH * 0.34, -L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.exitTrayStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const exitTrayOffset = makeOffsetGroup(exitTrayPivot, 'exit_tray_offset', { pos: [0, 0, -openAmount * L.exitTrayStroke] });
  const exitTrayDeck = markNamedPart(makeMesh('laminator_exit_tray_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.feedSlotW * 0.92, 0.009 * S, 0.095 * S, 0.003 * S, 1, 2.4)), matEndcap));
  exitTrayDeck.position.set(0, 0, 0.022 * S);
  const exitTrayLip = makeMesh('laminator_exit_tray_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.feedSlotW * 0.92, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.4)), matTrim);
  exitTrayLip.position.set(0, 0.006 * S, -0.024 * S);
  exitTrayOffset.add(exitTrayDeck, exitTrayLip);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`laminator_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.lidH, L.bodyD - 0.004 * S, 0.013 * S, 2, L.smooth, 0.95));
  const lidMesh = markNamedPart(makeMesh('laminator_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidFrontTrim = makeMesh('laminator_lid_front_accent', bakeConvexEdgeHighlight(makeRoundedBox(L.feedSlotW + 0.026 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4)), matMetal);
  lidFrontTrim.position.set(0, 0.006 * S, lidCenterZ + L.bodyD * 0.5 - 0.006 * S);
  lidOffset.add(lidFrontTrim);

  const ventW = L.bodyW * 0.48;
  const ventGeo = makeRoundedBox(ventW, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const vz = lidCenterZ - 0.036 * S + vi * 0.024 * S;
    const vent = makeMesh(`laminator_top_vent_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(L.bodyW * 0.14, L.lidH + 0.001 * S, vz);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const consoleW = 0.125 * S;
  const consoleD = 0.072 * S;
  const consoleX = -L.bodyW * 0.5 + consoleW * 0.5 + 0.028 * S;
  const consolePod = markNamedPart(makeMesh('laminator_control_console', bakeConvexEdgeHighlight(makeRoundedBox(consoleW, 0.010 * S, consoleD, 0.004 * S, 1, 2.5)), matTrim));
  consolePod.position.set(consoleX, L.lidH + 0.003 * S, lidCenterZ + 0.004 * S);
  lidOffset.add(consolePod);

  mountSurfaceDecal('laminator_console_decal', consolePod, matConsoleDecal, [consoleW * 0.88, consoleD * 0.84], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.4));
  for (const [bi, bxOff] of [[1, -0.034 * S], [2, 0], [3, 0.034 * S]]) {
    const btn = makeMesh(`laminator_temp_btn_${bi}`, btnGeo, matMetal);
    btn.position.set(consoleX + bxOff, L.lidH + 0.009 * S, lidCenterZ + 0.026 * S);
    lidOffset.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledPower = markNamedPart(makeMesh('laminator_led_power', ledGeo, matLedPower, false));
  ledPower.position.set(consoleX - 0.032 * S, L.lidH + 0.008 * S, lidCenterZ - 0.018 * S);
  const ledReady = markNamedPart(makeMesh('laminator_led_ready', ledGeo, matLedReady, false));
  ledReady.position.set(consoleX + 0.004 * S, L.lidH + 0.008 * S, lidCenterZ - 0.018 * S);
  lidOffset.add(ledPower, ledReady);
  ledGeo.dispose();

  if (hasLaminatingPouch) {
    const docW = Math.min(L.feedSlotW * 0.72, 0.24 * S);
    const docD = 0.145 * S;
    const pouchY = L.footH + L.baseH * 0.43;
    const pouchZ = L.bodyD * 0.5 + docD * 0.34;

    const docMesh = markNamedPart(makeMesh('laminator_pouch_document', makeRoundedBox(docW, 0.0025 * S, docD, 0.001 * S, 1, 2.2), matPaper));
    docMesh.position.set(0, pouchY, pouchZ);
    docMesh.rotation.x = 0.085;
    animGroup.add(docMesh);

    mountSurfaceDecal('laminator_pouch_doc_decal', docMesh, matPouchDocDecal, [docW * 0.94, docD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0020 * S,
      parent: animGroup
    });

    const sleeveW = docW + 0.020 * S;
    const sleeveD = docD + 0.018 * S;
    const sleeveMesh = markNamedPart(makeMesh('laminator_pouch_clear_sleeve', makeRoundedBox(sleeveW, 0.007 * S, sleeveD, 0.002 * S, 1, 2.4), matPouchFilm, false));
    sleeveMesh.position.set(0, pouchY + 0.001 * S, pouchZ - 0.002 * S);
    sleeveMesh.rotation.x = 0.085;
    animGroup.add(sleeveMesh);
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.75, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [L.bodyW * 0.14, L.lidH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_laminator_body',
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