// Asset: ceiling_dome_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Ceiling-mounted PTZ security dome camera with zeroed yaw/pitch gimbal, IR night ring, optional conduit backbox & anti-glare shield.
// Hierarchy: anim_root -> turret_yaw_pivot [Y] -> turret_yaw_offset -> barrel_pitch_pivot [X] -> lens_pitch_offset -> optical assembly + turret_muzzle.

export const meta = {
  id: 'ceiling_dome_camera',
  name: 'Ceiling Dome Camera',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mountable', 'rotary_scanner', 'stealth_trigger', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['security', 'camera', 'cctv', 'dome', 'surveillance', 'stealth', 'tech', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Optical lens front center for vision cone, laser scanner, or IR spotlight VFX',
    port_a: 'Side conduit gland or rear cable entry port for ceiling power/data piping',
    top_stack: 'Top center of ceiling mounting flange for structural ceiling anchor alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'tactical_matte', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    hasConduitBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSunShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Commercial Dome',
      values: { colorway: 'arctic_white', accentColor: '', domeDiameter: 0.36, scale: 1.0, hasConduitBox: true, hasSunShield: true, nightMode: false }
    },
    compact_min: {
      label: 'Flush Mini Interior Dome',
      values: { colorway: 'arctic_white', accentColor: '', domeDiameter: 0.26, scale: 0.8, hasConduitBox: false, hasSunShield: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Industrial PTZ Dome',
      values: { colorway: 'hazard_industrial', accentColor: '', domeDiameter: 0.48, scale: 1.3, hasConduitBox: true, hasSunShield: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Vision IR Patrol',
      values: { colorway: 'tactical_matte', accentColor: '#FF3B6B', domeDiameter: 0.38, scale: 1.0, hasConduitBox: true, hasSunShield: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Shrouded Stealth Dome',
      values: { colorway: 'tactical_matte', accentColor: '#00E5FF', domeDiameter: 0.32, scale: 1.1, hasConduitBox: false, hasSunShield: true, nightMode: false }
    }
  },
  relatedAssets: [
    'security_wall_keypad',
    'laser_tripwire_emitter',
    'wall_mounted_alarm_beacon',
    'security_monitor_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'tactical_matte', 'hazard_industrial'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeDiameter = clamp(options.domeDiameter, 0.26, 0.48, 0.36);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const hasConduitBox = options.hasConduitBox !== undefined ? Boolean(options.hasConduitBox) : true;
  const hasSunShield = options.hasSunShield !== undefined ? Boolean(options.hasSunShield) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, domeDiameter, scale: scaleVal, hasConduitBox, hasSunShield, nightMode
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
    arctic_white:      { housing: '#E8EEF4', trim: '#38414C', metal: '#B8C4D0', dark: '#1D2229', glass: '#8CC8E8', led: '#FF3B6B', ir: '#FF2A4B', shield: '#DCE4EC' },
    tactical_matte:    { housing: '#363D47', trim: '#22272F', metal: '#8E99A8', dark: '#171B21', glass: '#5E7C94', led: '#00E5FF', ir: '#FF3B6B', shield: '#2A3039' },
    hazard_industrial: { housing: '#C6CDD6', trim: '#E5A928', metal: '#9AA5B4', dark: '#232830', glass: '#84BBD8', led: '#00E5FF', ir: '#FF9E2C', shield: '#D89B1C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const irHex = resolveHex(accentColor, pal.ir);

  const S = scaleVal;
  const rDome = (domeDiameter * 0.5) * S;
  const rBezel = rDome * 1.15;
  const rHousing = rDome * 1.10;
  const domeH = rDome * 0.90;
  const bezelH = 0.048 * S;
  const housingH = 0.074 * S;
  const housingBotY = domeH + bezelH - 0.010 * S;
  const housingTopY = housingBotY + housingH;
  const conduitH = hasConduitBox ? 0.068 * S : 0.0;
  const plateH = 0.018 * S;
  const plateY = housingTopY + conduitH;
  const totalH = plateY + plateH;
  const gimbalCenterY = domeH * 0.78;
  const rGimbal = rDome * 0.74;
  const rLens = rDome * 0.27;
  const lensLen = rDome * 0.52;

  const L = strictLayout({
    S, rDome, rBezel, rHousing, domeH, bezelH, housingH,
    housingBotY, housingTopY, conduitH, plateH, plateY, totalH,
    gimbalCenterY, rGimbal, rLens, lensLen,
    hasConduitBox, hasSunShield
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matHousing = makeMat('mat_cam_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.14
  });
  const matShield = makeMat('mat_cam_shield', 'secondary_trim', {
    color: pal.shield, roughness: 0.46, metalness: 0.10
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cam_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cam_dome_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.16,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 12
  });
  const matLensGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: '#1A3A54', roughness: 0.08, metalness: 0.42,
    emissive: '#0B2438', emissiveIntensity: 0.22
  });
  const matLed = makeMat('mat_cam_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matIr = makeMat('mat_cam_ir_led', 'emissive_core', {
    color: irHex, roughness: 0.16, metalness: 0.12,
    emissive: irHex, emissiveIntensity: nightMode ? 1.40 : 0.10,
    dayEmissive: irHex, dayEmissiveIntensity: 0.10,
    nightEmissive: irHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextIr = rHex(applied.accentColor, p.ir);
    if (matByName.mat_cam_housing) matByName.mat_cam_housing.color.set(p.housing);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_shield) matByName.mat_cam_shield.color.set(p.shield);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_dark) matByName.mat_cam_dark.color.set(p.dark);
    if (matByName.mat_cam_dome_glass) matByName.mat_cam_dome_glass.color.set(p.glass);
    if (matByName.mat_cam_status_led) {
      matByName.mat_cam_status_led.color.set(nextLed);
      setDayEmissive(matByName.mat_cam_status_led, nextLed, 0.35);
      setNightEmissive(matByName.mat_cam_status_led, nextLed, 1.55);
    }
    if (matByName.mat_cam_ir_led) {
      matByName.mat_cam_ir_led.color.set(nextIr);
      setDayEmissive(matByName.mat_cam_ir_led, nextIr, 0.10);
      setNightEmissive(matByName.mat_cam_ir_led, nextIr, 1.40);
    }
  });

  // 1. Primary Upper Housing & Lower Bezel Collar
  const segRad = lodSeg(28, 18);
  const housingPts = [
    [0, L.housingBotY],
    [L.rHousing * 0.96, L.housingBotY],
    [L.rHousing * 1.02, L.housingBotY + L.housingH * 0.14],
    [L.rHousing * 1.00, L.housingBotY + L.housingH * 0.56],
    [L.rHousing * 0.90, L.housingTopY - 0.008 * S],
    [L.rHousing * 0.84, L.housingTopY + 0.006 * S],
    [0, L.housingTopY + 0.006 * S]
  ];
  const housingGeo = bakeConvexEdgeHighlight(makeLatheProfile(housingPts, segRad, null, 34));
  const housingMesh = markNamedPart(makeMesh('cam_housing', housingGeo, matHousing));
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const bezelBotY = L.domeH - 0.010 * S;
  const bezelTopY = L.domeH + L.bezelH;
  const bezelPts = [
    [L.rDome * 0.94, bezelBotY + 0.004 * S],
    [L.rDome * 1.02, bezelBotY],
    [L.rBezel * 0.96, bezelBotY + 0.005 * S],
    [L.rBezel, bezelBotY + L.bezelH * 0.36],
    [L.rBezel * 0.98, bezelTopY - 0.006 * S],
    [L.rHousing * 0.94, bezelTopY],
    [L.rDome * 0.92, bezelTopY],
    [L.rDome * 0.94, bezelBotY + 0.004 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelPts, segRad, null, 32));
  const bezelMesh = markNamedPart(makeMesh('cam_bezel_ring', bezelGeo, matTrim));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Inner matte blackout dish above the gimbal so smoked dome shows realistic optical depth
  const linerPts = [
    [0, L.housingBotY + 0.012 * S],
    [L.rDome * 0.94, L.housingBotY + 0.012 * S],
    [L.rDome * 0.96, L.domeH + 0.008 * S],
    [L.rDome * 0.86, L.domeH + 0.018 * S],
    [L.rDome * 0.36, L.housingBotY - 0.004 * S],
    [0, L.housingBotY - 0.004 * S]
  ];
  const linerGeo = makeLatheProfile(linerPts, lodSeg(22, 14), null, 36);
  const linerMesh = markNamedPart(makeMesh('cam_inner_liner', linerGeo, matDark));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Ceiling Mounting Plate & 4 Flange Bolt Lugs
  const rPlate = L.rHousing * (L.hasConduitBox ? 0.94 : 0.90);
  const platePts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    platePts.push([Math.cos(a) * rPlate, Math.sin(a) * rPlate]);
  }
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('cam_ceiling_plate', plateGeo, matTrim));
  plateMesh.position.set(0, L.plateY + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.plateH + 0.008 * S, 0.038 * S, 0.006 * S, 2, smoothVal));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const lug = makeMesh(`cam_mount_lug_${i + 1}`, lugGeo, matMetal);
    lug.position.set(Math.cos(a) * (rPlate * 0.90), L.plateY + L.plateH * 0.45, Math.sin(a) * (rPlate * 0.90));
    lug.rotation.y = -a;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 3. Optional Heavy-Duty Conduit Junction Backbox
  let portAPos = [0, L.housingBotY + L.housingH * 0.52, -L.rHousing * 0.98];
  let portARot = [0, Math.PI, 0];
  if (L.hasConduitBox) {
    const rConduit = L.rHousing * 0.86;
    const conduitPts = [
      [0, L.housingTopY - 0.008 * S],
      [rConduit * 0.98, L.housingTopY - 0.008 * S],
      [rConduit, L.housingTopY + L.conduitH * 0.18],
      [rConduit, L.plateY - 0.008 * S],
      [rConduit * 0.94, L.plateY + 0.006 * S],
      [0, L.plateY + 0.006 * S]
    ];
    const conduitGeo = bakeConvexEdgeHighlight(makeLatheProfile(conduitPts, lodSeg(16, 12), null, 35));
    const conduitBox = markNamedPart(makeMesh('cam_conduit_box', conduitGeo, matHousing));
    animGroup.add(conduitBox);
    conduitGeo.dispose();

    // Side threaded conduit gland (-X)
    const glandY = L.housingTopY + L.conduitH * 0.48;
    const glandPts = [
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.016 * S],
      [0.018 * S, 0.020 * S],
      [0.021 * S, 0.034 * S],
      [0.016 * S, 0.044 * S],
      [0, 0.044 * S]
    ];
    const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile(glandPts, 8, null, 30));
    const glandMesh = markNamedPart(makeMesh('cam_conduit_gland', glandGeo, matMetal));
    glandMesh.rotation.z = Math.PI / 2;
    glandMesh.position.set(-rConduit + 0.010 * S, glandY, 0);
    animGroup.add(glandMesh);
    glandGeo.dispose();

    const bootGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.2);
    const bootMesh = makeMesh('cam_conduit_boot', bootGeo, matDark);
    bootMesh.position.set(-rConduit - 0.036 * S, glandY, 0);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    // Opposite-side weatherproof plug (+X)
    const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.034 * S, 0.007 * S, 2, 2.6));
    const plugMesh = makeMesh('cam_conduit_plug', plugGeo, matMetal);
    plugMesh.position.set(rConduit - 0.004 * S, glandY, 0);
    animGroup.add(plugMesh);
    plugGeo.dispose();

    portAPos = [-rConduit - 0.048 * S, glandY, 0];
    portARot = [0, -Math.PI / 2, 0];
  }

  // 4. Optional Anti-Glare / Tamper Sun Shield, Cooling Fins & Rear Stub Antenna
  if (L.hasSunShield) {
    const shieldPts = [];
    const shieldSteps = 12;
    const shieldRadius = L.rBezel + 0.008 * S;
    const shieldY = L.domeH + L.bezelH * 0.24;
    for (let i = 0; i <= shieldSteps; i++) {
      const t = i / shieldSteps;
      const ang = -Math.PI * 0.42 + t * Math.PI * 0.84;
      const drop = Math.cos(ang) * 0.028 * S;
      shieldPts.push([Math.sin(ang) * shieldRadius, shieldY - drop, Math.cos(ang) * shieldRadius]);
    }
    const shieldGeo = bakeConvexEdgeHighlight(makeTaperedTube(shieldPts, [0.012 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.012 * S], {
      tubularSeg: lodSeg(20, 14), radialSeg: 8, profile: 'd_trim', aspect: 1.65, normalHint: [0, 1, 0], capEnds: true
    }));
    const shieldMesh = markNamedPart(makeMesh('cam_sun_shield', shieldGeo, matShield));
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.068 * S, 0.003 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`cam_vent_fin_${sx > 0 ? 'l' : 'r'}_${f + 1}`, finGeo, matTrim);
        fin.position.set(sx * (L.rHousing * 0.99), L.housingBotY + (0.020 + f * 0.018) * S, 0);
        animGroup.add(fin);
      }
    }
    finGeo.dispose();

    const antBasePos = [-L.rHousing * 0.62, L.housingTopY - 0.018 * S, -L.rHousing * 0.62];
    const antTipPos = [-L.rHousing * 0.92, L.housingTopY - 0.068 * S, -L.rHousing * 0.92];
    const antMesh = markNamedPart(makeStrutBetween('cam_wireless_stub', antBasePos, antTipPos, [0.010 * S, 0.005 * S], matDark, {
      embedA: 0.012 * S, embedB: 0, radialSeg: 8, parent: animGroup
    }));
    animGroup.add(antMesh);
  }

  // 5. Tertiary Bezel Hardware: 4 Torx Screws, Asymmetric Status LED Pill, Rear Spec Decal
  const screwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const screw = makeMesh(`cam_bezel_screw_${i + 1}`, screwGeo, matMetal);
    screw.position.set(Math.cos(a) * (L.rBezel * 0.92), bezelBotY + 0.003 * S, Math.sin(a) * (L.rBezel * 0.92));
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const ledAz = 0.56;
  const ledX = Math.sin(ledAz) * (L.rBezel * 0.99);
  const ledZ = Math.cos(ledAz) * (L.rBezel * 0.99);
  const ledY = bezelBotY + L.bezelH * 0.48;
  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const statusBezel = markNamedPart(makeMesh('cam_status_bezel', statusBezelGeo, matMetal));
  statusBezel.position.set(ledX, ledY, ledZ);
  statusBezel.rotation.y = ledAz;
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('cam_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(ledX + Math.sin(ledAz) * 0.006 * S, ledY, ledZ + Math.cos(ledAz) * 0.006 * S);
  statusLed.rotation.y = ledAz;
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Rear spec plate boss + 256x128 compliance/serial decal (back_34 detail)
  const badgeBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const badgeBoss = markNamedPart(makeMesh('cam_rear_badge_boss', badgeBossGeo, matTrim));
  badgeBoss.position.set(0, L.housingBotY + L.housingH * 0.48, -L.rHousing * 0.96);
  animGroup.add(badgeBoss);
  badgeBossGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_cam_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OP3D-PTZ 4K', 16, 36, w - 32);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('IP67 · 24V IR', 16, 60, w - 32);
    ctx2d.fillStyle = '#E8EEF4';
    for (let b = 0; b < 18; b++) {
      const bw = b % 3 === 0 ? 5 : 2;
      ctx2d.fillRect(16 + b * 11, 74, bw, 34);
    }
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('cam_spec_decal', badgeBoss, matSpecDecal, [0.076 * S, 0.034 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Articulated Pan-Tilt Optical Gimbal (rotary_mechanism: turret_yaw_pivot -> barrel_pitch_pivot)
  const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.gimbalCenterY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const turretYawOffset = makeOffsetGroup(turretYaw, 'turret_yaw_offset', { rot: [0, 0.20, 0] });

  // Central rotary shaft bridging yoke up into inner liner (zero floating)
  const shaftTop = [0, L.housingBotY - L.gimbalCenterY + 0.016 * S, 0];
  const shaftBot = [0, 0.008 * S, 0];
  const yawShaft = makeStrutBetween('cam_yaw_shaft', shaftTop, shaftBot, [0.022 * S, 0.026 * S], matMetal, {
    embedA: 0.010 * S, embedB: 0.010 * S, radialSeg: 10, parent: turretYawOffset
  });
  turretYawOffset.add(yawShaft);

  const yokeSpan = L.rGimbal * 0.78;
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeSpan * 2.0, 0.020 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  const yokeBase = markNamedPart(makeMesh('cam_gimbal_yoke_base', yokeBaseGeo, matDark));
  yokeBase.position.set(0, 0.018 * S, 0);
  turretYawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const armH = L.rDome * 0.44;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, armH, 0.036 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const arm = markNamedPart(makeMesh(`cam_gimbal_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal));
    arm.position.set(sx * (yokeSpan - 0.009 * S), 0.018 * S - armH * 0.44, 0);
    turretYawOffset.add(arm);
  }
  armGeo.dispose();

  const pitchLocalY = 0.018 * S - armH * 0.72;
  const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawOffset, [0, pitchLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 75] }
  }));
  const lensPitchOffset = makeOffsetGroup(barrelPitch, 'lens_pitch_offset', { rot: [0.52, 0, 0] });

  // Optical camera body & stepped telephoto barrel pointing along +Z
  const camBodyW = (yokeSpan - 0.018 * S) * 1.92;
  const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(camBodyW, L.rLens * 2.15, L.lensLen * 0.92, 0.014 * S, 2, 2.3));
  const camBody = markNamedPart(makeMesh('cam_lens_body', camBodyGeo, matDark));
  camBody.position.set(0, 0, 0);
  lensPitchOffset.add(camBody);
  camBodyGeo.dispose();

  const barrelPts = [
    [0, 0],
    [L.rLens * 0.96, 0],
    [L.rLens * 0.96, L.lensLen * 0.36],
    [L.rLens * 0.82, L.lensLen * 0.42],
    [L.rLens * 0.82, L.lensLen * 0.66],
    [L.rLens * 0.66, L.lensLen * 0.68],
    [0, L.lensLen * 0.64]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPts, lodSeg(18, 12), null, 30));
  const barrelMesh = markNamedPart(makeMesh('cam_lens_barrel', barrelGeo, matDark));
  barrelMesh.rotation.x = Math.PI / 2;
  barrelMesh.position.set(0, 0, L.lensLen * 0.30);
  lensPitchOffset.add(barrelMesh);
  barrelGeo.dispose();

  const lensTrimGeo = new THREE.TorusGeometry(L.rLens * 0.80, 0.005 * S, 8, lodSeg(18, 12));
  const lensTrim = makeMesh('cam_lens_trim_ring', lensTrimGeo, matMetal);
  lensTrim.position.set(0, 0, L.lensLen * 0.94);
  lensPitchOffset.add(lensTrim);
  lensTrimGeo.dispose();

  // Convex glossy front lens element
  const lensGlassPts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const ang = t * (Math.PI * 0.45);
    lensGlassPts.push([Math.sin(ang) * (L.rLens * 0.64), Math.cos(ang) * (0.012 * S)]);
  }
  const lensGlassGeo = makeLatheProfile(lensGlassPts, lodSeg(16, 12), null, 45);
  const lensGlass = markNamedPart(makeMesh('cam_lens_glass', lensGlassGeo, matLensGlass, false));
  lensGlass.rotation.x = Math.PI / 2;
  lensGlass.position.set(0, 0, L.lensLen * 0.92);
  lensPitchOffset.add(lensGlass);
  lensGlassGeo.dispose();

  // IR Night-Vision LED Ring + 6 Discrete IR Diodes around lens barrel
  const rIrRing = L.rLens * 0.94;
  const irRingGeo = new THREE.TorusGeometry(rIrRing, 0.006 * S, 8, lodSeg(18, 12));
  const irRing = makeMesh('cam_ir_ring', irRingGeo, matTrim);
  irRing.position.set(0, 0, L.lensLen * 0.64);
  lensPitchOffset.add(irRing);
  irRingGeo.dispose();

  const irLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const irLed = makeMesh(`cam_ir_led_${i + 1}`, irLedGeo, matIr, false);
    irLed.position.set(Math.cos(a) * rIrRing, Math.sin(a) * rIrRing, L.lensLen * 0.68);
    lensPitchOffset.add(irLed);
  }
  irLedGeo.dispose();

  // 7. Outer Smoked Acrylic Optical Dome (bottom apex y = 0, rim embedded into bezel)
  const domePts = [];
  const domeArcSegs = lodSeg(14, 10);
  for (let i = 0; i <= domeArcSegs; i++) {
    const t = i / domeArcSegs;
    const phi = t * (Math.PI * 0.5);
    domePts.push([Math.sin(phi) * L.rDome, (1 - Math.cos(phi)) * L.domeH]);
  }
  domePts.push([L.rDome, L.domeH + 0.012 * S]);
  const domeGeo = makeLatheProfile(domePts, segRad, null, 60);
  const domeMesh = markNamedPart(makeMesh('cam_glass_dome', domeGeo, matGlass, false));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('turret_muzzle', lensPitchOffset, [0, 0, L.lensLen * 0.99], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('port_a', animGroup, portAPos, portARot, {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([housingMesh, bezelMesh, plateMesh], {
    name: 'col_cam_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(domeMesh, {
    name: 'col_cam_dome',
    type: 'sphere',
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