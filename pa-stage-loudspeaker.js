// Asset: pa_stage_loudspeaker | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Active 2-way concert PA loudspeaker with sculpted woofer/horn baffle, recessed rear Class-D DSP bay,
// hinged top-rear weatherproof control lid, coiled XLR cable accent, and optional telescoping tripod stand.

export const meta = {
  id: 'pa_stage_loudspeaker',
  name: 'PA Stage Loudspeaker',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['stage_audio_equipment', 'openable_control_lid', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['music_stage', 'speaker', 'loudspeaker', 'pa_system', 'concert', 'audio', 'pro_rig'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front-top cabinet deck for stacking compact stage lights or audio receivers',
    top_stack: 'Top surface of hinged rear DSP cover for small accessories',
    interior_socket: 'Inside top-rear weatherproof DSP control tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'studio_titanium', 'retro_tweed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasTripodStand: {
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
      step: 0.2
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
      label: 'Tour Obsidian PA Tower',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetHeight: 0.72, hasTripodStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Monitor',
      values: { colorway: 'studio_titanium', accentColor: '', cabinetHeight: 0.58, hasTripodStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Festival Main Array',
      values: { colorway: 'tour_obsidian', accentColor: '#FF9E2C', cabinetHeight: 0.86, hasTripodStand: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Live Concert Night Mode',
      values: { colorway: 'tour_obsidian', accentColor: '#00E5FF', cabinetHeight: 0.74, hasTripodStand: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Tweed Floor Stack',
      values: { colorway: 'retro_tweed', accentColor: '#FF3B6B', cabinetHeight: 0.76, hasTripodStand: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_mixing_console',
    'concert_subwoofer_bin',
    'stage_wedge_monitor',
    'studio_boom_mic_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'studio_titanium', 'retro_tweed'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 0.58, 0.86, 0.72);
  const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasTripodStand, openAmount, nightMode, scale: scaleVal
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
    tour_obsidian:   { cabinet: '#2B303A', rubber: '#1C2026', metal: '#5B6472', accentMetal: '#C6D0DC', cone: '#383E4A', led: '#00E5FF' },
    studio_titanium: { cabinet: '#5D6674', rubber: '#262B34', metal: '#98A4B3', accentMetal: '#E2E9F0', cone: '#2F3640', led: '#3FB950' },
    retro_tweed:     { cabinet: '#9E7B4F', rubber: '#3D2B1F', metal: '#4A433B', accentMetal: '#D4A24C', cone: '#332C26', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabH = cabinetHeight * S;
  const cabW = cabH * 0.62;
  const cabD = cabH * 0.54;
  const footH = 0.026 * S;
  const standH = hasTripodStand ? 0.92 * S : 0;
  const cabBottomY = hasTripodStand ? standH : footH;
  const cabCenterY = cabBottomY + cabH * 0.5;
  const cabTopY = cabBottomY + cabH;
  const baffleD = 0.072 * S;
  const baffleRecess = 0.046 * S;
  const baffleZ = cabD * 0.5 + 0.018 * S;
  const baffleFloorZ = baffleZ + baffleD * 0.5 - baffleRecess;
  const baffleFrontZ = baffleZ + baffleD * 0.5;
  const rWoofer = Math.min(cabW * 0.34, cabH * 0.23);
  const tripodSpreadR = Math.max(0.36 * S, cabW * 0.86);
  const topTrayD = cabD * 0.42;
  const topTrayZ = -cabD * 0.14;
  const lidHingeY = cabTopY + 0.025 * S;
  const lidHingeZ = topTrayZ - topTrayD * 0.5;

  const L = strictLayout({
    S, cabH, cabW, cabD, footH, standH, cabBottomY, cabCenterY, cabTopY,
    baffleD, baffleRecess, baffleZ, baffleFloorZ, baffleFrontZ,
    rWoofer, tripodSpreadR, topTrayD, topTrayZ, lidHingeY, lidHingeZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matCabinet = makeMat('mat_pa_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.78, metalness: 0.04, microKind: 'rubber', weathering: weather
  });
  const matRubber = makeMat('mat_pa_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pa_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matAccentMetal = makeMat('mat_pa_accent_metal', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCone = makeMat('mat_pa_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.66, metalness: 0.06, microKind: 'carbon_weave'
  });
  const matGloss = makeMat('mat_pa_gloss', 'secondary_trim', {
    color: '#191D24', roughness: 0.14, metalness: 0.18
  });
  const matLed = makeMat('mat_pa_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPowerSwitch = makeMat('mat_pa_power_switch', 'emissive_core', {
    color: '#FF3B4E', roughness: 0.18, metalness: 0.08,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.25
  });

  const matFrontBadge = makeCanvasDecal('mat_pa_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6D0DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D PRO', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('1200W ACTIVE PA', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.25, transparent: false });

  const matDspScreen = makeCanvasDecal('mat_pa_dsp_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4C6F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 32px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('DSP: LIVE STAGE', 24, 22, w - 48);
    ctx2d.fillStyle = '#8FE3FF';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('MAIN +0.0 dB  |  LIM OK', 24, 66, w - 48);
    const bars = [0.42, 0.65, 0.82, 0.74, 0.56, 0.68, 0.90, 0.78, 0.52, 0.38];
    for (let i = 0; i < bars.length; i++) {
      const bx = 28 + i * 44;
      const bh = Math.round(bars[i] * 110);
      ctx2d.fillStyle = bars[i] > 0.8 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, h - 26 - bh, 30, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pa_cabinet) matByName.mat_pa_cabinet.color.set(p.cabinet);
    if (matByName.mat_pa_rubber) matByName.mat_pa_rubber.color.set(p.rubber);
    if (matByName.mat_pa_metal) matByName.mat_pa_metal.color.set(p.metal);
    if (matByName.mat_pa_accent_metal) matByName.mat_pa_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_pa_cone) matByName.mat_pa_cone.color.set(p.cone);
    if (matByName.mat_pa_led) {
      matByName.mat_pa_led.color.set(lHex);
      setDayEmissive(matByName.mat_pa_led, lHex, 0.22);
      setNightEmissive(matByName.mat_pa_led, lHex, 1.55);
    }
    if (matByName.mat_pa_dsp_screen) {
      setDayEmissive(matByName.mat_pa_dsp_screen, lHex, 0.28);
      setNightEmissive(matByName.mat_pa_dsp_screen, lHex, 1.15);
    }
  });

  // ---- Primary Cabinet Assembly ----
  const cabinetGroup = makeGroup('pa_cabinet_group');
  animGroup.add(cabinetGroup);

  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, 2, smooth, 0.96);
  const cabMesh = markNamedPart(makeMesh('pa_cabinet_shell', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  cabinetGroup.add(cabMesh);
  cabGeo.dispose();

  // 8 Reinforced Corner Bumpers
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
        const bumper = makeMesh(`pa_corner_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(
          sx * (L.cabW * 0.5 - 0.018 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.018 * S),
          sz * (L.cabD * 0.5 - 0.018 * S)
        );
        cabinetGroup.add(bumper);
      }
    }
  }
  bumperGeo.dispose();

  // Front Recessed Acoustic Baffle (+Z)
  const baffleGeo = makeRecessedPanel(
    L.cabW * 0.90, L.cabH * 0.90, L.baffleD,
    0.026 * S, L.baffleRecess, 0.010 * S, { upAxis: '+z' }
  );
  const baffleMesh = markNamedPart(makeMesh('pa_front_baffle', baffleGeo, matRubber));
  baffleMesh.position.set(0, L.cabCenterY, L.baffleZ);
  cabinetGroup.add(baffleMesh);
  baffleGeo.dispose();

  // Main Woofer Driver Assembly
  const wooferY = L.cabCenterY - L.cabH * 0.11;
  const coneGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rWoofer * 0.26, 0.004 * S],
    [L.rWoofer * 0.82, 0.032 * S],
    [L.rWoofer * 0.96, 0.036 * S],
    [L.rWoofer * 1.02, 0.022 * S],
    [L.rWoofer * 0.96, 0.002 * S],
    [0, 0.002 * S]
  ], 24);
  const wooferCone = markNamedPart(makeMesh('pa_woofer_cone', coneGeo, matCone));
  wooferCone.rotation.x = Math.PI * 0.5;
  wooferCone.position.set(0, wooferY, L.baffleFloorZ - 0.002 * S);
  cabinetGroup.add(wooferCone);
  coneGeo.dispose();

  const surroundGeo = new THREE.TorusGeometry(L.rWoofer * 0.89, 0.014 * S, 10, 24);
  const wooferSurround = makeMesh('pa_woofer_surround', surroundGeo, matRubber);
  wooferSurround.position.set(0, wooferY, L.baffleFloorZ + 0.028 * S);
  cabinetGroup.add(wooferSurround);
  surroundGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rWoofer * 1.01, 0.011 * S, 8, 24);
  const wooferRing = makeMesh('pa_woofer_trim_ring', ringGeo, matAccentMetal);
  wooferRing.position.set(0, wooferY, L.baffleFloorZ + 0.026 * S);
  cabinetGroup.add(wooferRing);
  ringGeo.dispose();

  const dustCapGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rWoofer * 0.28, 0.002 * S],
    [L.rWoofer * 0.26, 0.016 * S],
    [L.rWoofer * 0.16, 0.026 * S],
    [0, 0.030 * S]
  ], 18);
  const dustCap = makeMesh('pa_woofer_dust_cap', dustCapGeo, matGloss);
  dustCap.rotation.x = Math.PI * 0.5;
  dustCap.position.set(0, wooferY, L.baffleFloorZ + 0.002 * S);
  cabinetGroup.add(dustCap);
  dustCapGeo.dispose();

  const rBolt = 0.007 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`pa_woofer_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(
      Math.cos(ang) * L.rWoofer * 1.01,
      wooferY + Math.sin(ang) * L.rWoofer * 1.01,
      L.baffleFloorZ + 0.034 * S
    );
    cabinetGroup.add(bolt);
  }
  boltGeo.dispose();

  // Compression Horn Tweeter Waveguide
  const hornY = L.cabCenterY + L.cabH * 0.26;
  const hornGeo = makeRecessedPanel(
    L.cabW * 0.60, L.cabH * 0.19, 0.034 * S,
    0.020 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }
  );
  const hornMesh = markNamedPart(makeMesh('pa_tweeter_horn', hornGeo, matMetal));
  hornMesh.position.set(0, hornY, L.baffleFloorZ + 0.015 * S);
  cabinetGroup.add(hornMesh);
  hornGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.020 * S, 0.016 * S], [0.008 * S, 0.024 * S], [0, 0.026 * S]
  ], 14);
  const phasePlug = makeMesh('pa_tweeter_phase_plug', plugGeo, matAccentMetal);
  phasePlug.rotation.x = Math.PI * 0.5;
  phasePlug.position.set(0, hornY, L.baffleFloorZ + 0.008 * S);
  cabinetGroup.add(phasePlug);
  plugGeo.dispose();

  // Twin Bass-Reflex Ports
  const rPort = 0.024 * S;
  const portGeo = new THREE.TorusGeometry(rPort, 0.007 * S, 8, 16);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`pa_bass_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matMetal);
    port.position.set(sgn * L.cabW * 0.28, L.cabCenterY - L.cabH * 0.37, L.baffleFloorZ + 0.008 * S);
    cabinetGroup.add(port);
  }
  portGeo.dispose();

  // Contoured Protective Grille Guard Bars
  const barHalfW = L.cabW * 0.43;
  for (let i = 0; i < 3; i++) {
    const by = wooferY + (i - 1) * L.rWoofer * 0.58;
    const barGeo = makeTaperedTube([
      [-barHalfW, by, L.baffleFrontZ - 0.012 * S],
      [-barHalfW * 0.45, by, L.baffleFrontZ + 0.014 * S],
      [barHalfW * 0.45, by, L.baffleFrontZ + 0.014 * S],
      [barHalfW, by, L.baffleFrontZ - 0.012 * S]
    ], 0.0065 * S, 14, 8);
    const bar = makeMesh(`pa_grille_bar_${i + 1}`, barGeo, matMetal);
    cabinetGroup.add(bar);
    barGeo.dispose();
  }

  // Front Brand Badge & Power LED Bar
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('pa_front_badge_plate', badgePlateGeo, matMetal));
  badgePlate.position.set(0, L.cabCenterY - L.cabH * 0.37, L.baffleFrontZ + 0.002 * S);
  cabinetGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('pa_front_badge_decal', badgePlate, matFrontBadge, [0.102 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: cabinetGroup
  });

  const ledBarGeo = makeRoundedBox(L.cabW * 0.28, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('pa_front_power_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, hornY - L.cabH * 0.115, L.baffleFrontZ - 0.002 * S);
  cabinetGroup.add(ledBar);
  ledBarGeo.dispose();

  // Left & Right Ergonomic Recessed Carry Handles (±X)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pocketGeo = makeRecessedPanel(
      0.038 * S, 0.145 * S, 0.095 * S,
      0.016 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }
    );
    const pocket = markNamedPart(makeMesh(`pa_handle_pocket_${tag}`, pocketGeo, matRubber));
    pocket.position.set(sgn * (L.cabW * 0.5 + 0.010 * S), L.cabCenterY + 0.02 * S, 0);
    cabinetGroup.add(pocket);
    pocketGeo.dispose();

    const gripGeo = makeRoundedBox(0.018 * S, 0.115 * S, 0.022 * S, 0.006 * S, 1, 2.6);
    const grip = makeMesh(`pa_handle_grip_${tag}`, gripGeo, matMetal);
    grip.position.set(sgn * (L.cabW * 0.5 + 0.016 * S), L.cabCenterY + 0.02 * S, 0);
    cabinetGroup.add(grip);
    gripGeo.dispose();
  }

  // Rear Class-D Amplifier & DSP Module (-Z Face)
  const ampW = L.cabW * 0.72;
  const ampH = L.cabH * 0.66;
  const ampY = L.cabCenterY - 0.02 * S;
  const ampZ = -(L.cabD * 0.5 + 0.010 * S);
  const ampFloorZ = -(L.cabD * 0.5 + 0.007 * S);
  const ampGeo = makeRecessedPanel(ampW, ampH, 0.042 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' });
  const ampBay = markNamedPart(makeMesh('pa_rear_amp_bay', ampGeo, matRubber));
  ampBay.position.set(0, ampY, ampZ);
  cabinetGroup.add(ampBay);
  ampGeo.dispose();

  // Rear Aluminum Heatsink Fins
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, ampH * 0.42, 0.024 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const fx = -ampW * 0.36 + i * (0.018 * S);
    const fin = makeMesh(`pa_heatsink_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(fx, ampY + ampH * 0.16, ampFloorZ - 0.010 * S);
    cabinetGroup.add(fin);
  }
  finGeo.dispose();

  // Rear Backlit DSP LCD Screen
  const lcdW = ampW * 0.44;
  const lcdH = ampH * 0.26;
  const lcdPlateGeo = makeRoundedBox(lcdW, lcdH, 0.012 * S, 0.003 * S, 1, 2.6);
  const lcdPlate = markNamedPart(makeMesh('pa_dsp_lcd_plate', lcdPlateGeo, matGloss));
  lcdPlate.position.set(ampW * 0.16, ampY + ampH * 0.22, ampFloorZ - 0.004 * S);
  cabinetGroup.add(lcdPlate);
  lcdPlateGeo.dispose();

  mountSurfaceDecal('pa_dsp_lcd_decal', lcdPlate, matDspScreen, [lcdW * 0.90, lcdH * 0.86], {
    face: '-z', surfaceOffset: 0.004 * S, parent: cabinetGroup
  });

  // Rear Rotary Gain Knobs, XLR Jacks & Power Rocker
  const rKnob = 0.014 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob * 0.92, 0.018 * S], [rKnob * 0.72, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (let i = 0; i < 3; i++) {
    const kx = -ampW * 0.24 + i * (ampW * 0.24);
    const knob = makeMesh(`pa_gain_knob_${i + 1}`, knobGeo, matAccentMetal);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(kx, ampY - ampH * 0.10, ampFloorZ - 0.002 * S);
    cabinetGroup.add(knob);
  }
  knobGeo.dispose();

  const rJack = 0.015 * S;
  const jackGeo = new THREE.CylinderGeometry(rJack, rJack, 0.016 * S, 10);
  for (let i = 0; i < 2; i++) {
    const jx = -ampW * 0.22 + i * (0.056 * S);
    const jack = makeMesh(`pa_xlr_jack_${i + 1}`, jackGeo, matMetal);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(jx, ampY - ampH * 0.28, ampFloorZ - 0.006 * S);
    cabinetGroup.add(jack);
  }
  jackGeo.dispose();

  const swGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const pwrSwitch = makeMesh('pa_power_rocker', swGeo, matPowerSwitch, false);
  pwrSwitch.position.set(ampW * 0.26, ampY - ampH * 0.28, ampFloorZ - 0.006 * S);
  cabinetGroup.add(pwrSwitch);
  swGeo.dispose();

  // Asymmetric Hero Accent: Side Cable Hook + Coiled XLR Stage Cable (-X Side)
  const hookGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.6);
  const cableHook = makeMesh('pa_cable_hook', hookGeo, matMetal);
  cableHook.position.set(-L.cabW * 0.5 - 0.010 * S, L.cabCenterY - L.cabH * 0.20, -L.cabD * 0.18);
  cabinetGroup.add(cableHook);
  hookGeo.dispose();

  const coilPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    coilPts.push([
      -L.cabW * 0.5 - 0.018 * S - Math.sin(a * 2) * 0.004 * S,
      L.cabCenterY - L.cabH * 0.28 + Math.cos(a) * 0.075 * S,
      -L.cabD * 0.18 + Math.sin(a) * 0.062 * S
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0075 * S, 24, 8, { closed: true });
  const xlrCoil = markNamedPart(makeMesh('pa_coiled_xlr_cable', coilGeo, matRubber));
  cabinetGroup.add(xlrCoil);
  coilGeo.dispose();

  // Top Rigging Eyebolts & Hinged Weatherproof Control Cover (lid_pivot)
  const eyeGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12);
  for (const sgn of [-1, 1]) {
    const eye = makeMesh(`pa_rigging_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matAccentMetal);
    eye.position.set(sgn * L.cabW * 0.36, L.cabTopY + 0.012 * S, L.cabD * 0.24);
    cabinetGroup.add(eye);
  }
  eyeGeo.dispose();

  const topTrayW = L.cabW * 0.64;
  const topTrayGeo = makeRecessedPanel(
    topTrayW, 0.034 * S, L.topTrayD,
    0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }
  );
  const topTray = markNamedPart(makeMesh('pa_top_control_tray', topTrayGeo, matRubber));
  topTray.position.set(0, L.cabTopY + 0.008 * S, L.topTrayZ);
  cabinetGroup.add(topTray);
  topTrayGeo.dispose();

  const stripGeo = makeRoundedBox(topTrayW * 0.62, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.6);
  const topMeter = makeMesh('pa_top_status_strip', stripGeo, matLed, false);
  topMeter.position.set(0, L.cabTopY + 0.012 * S, L.topTrayZ);
  cabinetGroup.add(topMeter);
  stripGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', cabinetGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(topTrayW + 0.012 * S, 0.020 * S, L.topTrayD + 0.012 * S, 0.006 * S, 2, 2.6));
  const lidMesh = markNamedPart(makeMesh('pa_weather_cover_lid', lidGeo, matMetal));
  lidMesh.position.set(0, 0.010 * S, L.topTrayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const lidLatch = makeMesh('pa_cover_latch', latchGeo, matAccentMetal);
  lidLatch.position.set(0, 0.004 * S, L.topTrayD + 0.010 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // ---- Telescoping Tripod Stand OR Floor Isolator Feet ----
  let standGroup = null;
  if (hasTripodStand) {
    standGroup = makeGroup('pa_tripod_stand_group');
    animGroup.add(standGroup);

    const poleCupGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.056 * S, 0.032 * S], [0.044 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    const poleCup = makeMesh('pa_pole_mount_cup', poleCupGeo, matRubber);
    poleCup.position.set(0, L.cabBottomY - 0.036 * S, 0);
    standGroup.add(poleCup);
    poleCupGeo.dispose();

    const hubUpperY = L.standH * 0.50;
    const hubLowerY = L.standH * 0.22;
    const poleGeo = makeLatheProfile([
      [0, hubLowerY - 0.04 * S],
      [0.022 * S, hubLowerY - 0.04 * S],
      [0.022 * S, hubUpperY + 0.14 * S],
      [0.018 * S, hubUpperY + 0.15 * S],
      [0.018 * S, L.cabBottomY + 0.04 * S],
      [0, L.cabBottomY + 0.04 * S]
    ], 14);
    const mainPole = markNamedPart(makeMesh('pa_tripod_pole', poleGeo, matMetal));
    standGroup.add(mainPole);
    poleGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.036 * S, 0.056 * S], [0.028 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const upperHub = makeMesh('pa_tripod_hub_upper', collarGeo, matRubber);
    upperHub.position.set(0, hubUpperY - 0.032 * S, 0);
    const lowerHub = makeMesh('pa_tripod_hub_lower', collarGeo, matRubber);
    lowerHub.position.set(0, hubLowerY - 0.032 * S, 0);
    const lockCollar = makeMesh('pa_tripod_lock_collar', collarGeo, matRubber);
    lockCollar.position.set(0, hubUpperY + 0.11 * S, 0);
    standGroup.add(upperHub, lowerHub, lockCollar);
    collarGeo.dispose();

    const tKnobGeo = makeRoundedBox(0.016 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.6);
    const lockKnob = makeMesh('pa_tripod_lock_knob', tKnobGeo, matAccentMetal);
    lockKnob.position.set(0.042 * S, hubUpperY + 0.14 * S, 0);
    standGroup.add(lockKnob);
    tKnobGeo.dispose();

    const rFoot = 0.026 * S;
    const footPadH = 0.024 * S;
    const padGeo = makeLatheProfile([
      [0, 0], [rFoot, 0], [rFoot * 0.92, footPadH], [0, footPadH]
    ], 12);

    const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const fx = sinA * L.tripodSpreadR;
      const fz = cosA * L.tripodSpreadR;

      const pad = makeMesh(`pa_tripod_foot_${i + 1}`, padGeo, matRubber);
      pad.position.set(fx, 0, fz);
      standGroup.add(pad);

      makeStrutBetween(
        `pa_tripod_leg_${i + 1}`,
        [sinA * 0.022 * S, hubUpperY, cosA * 0.022 * S],
        [fx, footPadH * 0.65, fz],
        0.015 * S, matMetal, { parent: standGroup, embed: 0.016 * S }
      );

      makeStrutBetween(
        `pa_tripod_brace_${i + 1}`,
        [sinA * 0.020 * S, hubLowerY, cosA * 0.020 * S],
        [fx * 0.54, hubUpperY * 0.46 + footPadH * 0.35, fz * 0.54],
        0.011 * S, matMetal, { parent: standGroup, embed: 0.014 * S }
      );
    }
    padGeo.dispose();
  } else {
    const rFloorFoot = 0.026 * S;
    const floorFootGeo = makeLatheProfile([
      [0, 0], [rFloorFoot, 0], [rFloorFoot * 0.88, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`pa_floor_foot_${tag}`, floorFootGeo, matRubber);
        foot.position.set(sx * (L.cabW * 0.36), 0, sz * (L.cabD * 0.34));
        cabinetGroup.add(foot);
      }
    }
    floorFootGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('tabletop_center', cabinetGroup, [0, L.cabTopY, L.cabD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, 0.020 * S, L.topTrayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', cabinetGroup, [0, L.cabTopY + 0.014 * S, L.topTrayZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(cabinetGroup, {
    name: 'col_pa_cabinet',
    type: 'box',
    parentNode: cabinetGroup,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_pa_tripod_stand',
      type: 'box',
      parentNode: standGroup,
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