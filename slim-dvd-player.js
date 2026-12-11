// Asset: slim_dvd_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Slim consumer DVD deck with prismatic sliding disc tray, VFD display, rear RCA I/O, and docked mini remote.

export const meta = {
  id: 'slim_dvd_player',
  name: 'Slim DVD Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'dvd', 'player', 'electronics', 'living_room', 'home_cinema', 'media'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sliding disc tray well for optical media or small pickups',
    top_stack: 'Top left-center deck surface for stacking set-top boxes, discs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'obsidian_matte', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    playerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'disc_only', 'deck_only']
    },
    trayOpen: {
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
      label: 'Brushed Silver Hero',
      values: { colorway: 'brushed_silver', accentColor: '', playerWidth: 0.48, accessoryKit: 'full_kit', trayOpen: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Deck',
      values: { colorway: 'obsidian_matte', accentColor: '', playerWidth: 0.38, accessoryKit: 'deck_only', trayOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Collector Deck',
      values: { colorway: 'champagne_gold', accentColor: '', playerWidth: 0.60, accessoryKit: 'full_kit', trayOpen: 0.90, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Home Cinema Night',
      values: { colorway: 'obsidian_matte', accentColor: '#00E5FF', playerWidth: 0.50, accessoryKit: 'disc_only', trayOpen: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Champagne Open Tray',
      values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', playerWidth: 0.44, accessoryKit: 'disc_only', trayOpen: 1.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_crt_television',
    'dvd_case_stack',
    'hi_fi_bookshelf_speaker',
    'media_console_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'obsidian_matte', 'champagne_gold'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const playerWidth = clamp(options.playerWidth, 0.38, 0.60, 0.48);
  const accessoryKit = pick(options.accessoryKit, ['full_kit', 'disc_only', 'deck_only'], 'full_kit');
  const trayOpen = clamp(options.trayOpen, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, playerWidth, accessoryKit, trayOpen, nightMode, scale: scaleVal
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
    brushed_silver: {
      chassis: '#B8C2CC', topDeck: '#A7B2BE', fascia: '#1F242C', trimDark: '#2E343E',
      metal: '#D2DBE4', accent: '#00E5FF', powerLed: '#3FB950', remote: '#363D47'
    },
    obsidian_matte: {
      chassis: '#2C313A', topDeck: '#242932', fascia: '#14181F', trimDark: '#1E232B',
      metal: '#8F9AA8', accent: '#00E5FF', powerLed: '#FF9E2C', remote: '#20252E'
    },
    champagne_gold: {
      chassis: '#CBB894', topDeck: '#BCA680', fascia: '#231F1B', trimDark: '#362F28',
      metal: '#DEC89C', accent: '#FF9E2C', powerLed: '#3FB950', remote: '#3E362E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = playerWidth * S;
  const bodyH = 0.074 * S;
  const bodyD = 0.275 * S;
  const footH = 0.014 * S;
  const topPlateH = 0.007 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const topY = footH + bodyH + topPlateH * 0.5;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const fasciaThick = 0.016 * S;
  const fasciaFrontZ = frontZ + fasciaThick * 0.5;

  const trayW = Math.min(0.168 * S, bodyW * 0.42);
  const trayBayW = trayW + 0.018 * S;
  const trayBayH = 0.028 * S;
  const trayDoorH = 0.022 * S;
  const trayThick = 0.010 * S;
  const trayDepth = 0.195 * S;
  const traySlideMax = 0.132 * S;
  const trayX = -bodyW * 0.21;
  const trayY = footH + bodyH * 0.58;
  const rDisc = Math.min(0.068 * S, trayW * 0.43);

  const vfdW = Math.min(0.145 * S, bodyW * 0.34);
  const vfdH = 0.030 * S;
  const vfdX = bodyW * 0.16;
  const vfdY = footH + bodyH * 0.58;

  const hasDisc = accessoryKit !== 'deck_only';
  const hasRemote = accessoryKit === 'full_kit';
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, topPlateH, bodyCenterY, topY,
    frontZ, rearZ, fasciaThick, fasciaFrontZ,
    trayW, trayBayW, trayBayH, trayDoorH, trayThick, trayDepth, traySlideMax, trayX, trayY, rDisc,
    vfdW, vfdH, vfdX, vfdY, hasDisc, hasRemote, smoothness
  });

  const matChassis = makeMat('mat_dvd_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matTopDeck = makeMat('mat_dvd_top_deck', 'primary_surface', {
    color: pal.topDeck, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.16
  });
  const matFascia = makeMat('mat_dvd_fascia', 'secondary_trim', {
    color: pal.fascia, roughness: 0.16, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matTrimDark = makeMat('mat_dvd_trim_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matRubber = makeMat('mat_dvd_rubber', 'secondary_trim', {
    color: '#1E2229', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.28
  });
  const matMetal = makeMat('mat_dvd_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDisc = makeMat('mat_dvd_disc', 'metal_hardware', {
    color: '#D8E8F4', roughness: 0.12, metalness: 0.54, hdrMetalness: 0.90
  });
  const matRemote = makeMat('mat_dvd_remote', 'secondary_trim', {
    color: pal.remote, roughness: 0.68, metalness: 0.05,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matGlass = makeMat('mat_dvd_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matAccentGlow = makeMat('mat_dvd_accent_glow', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_dvd_power_led', 'emissive_core', {
    color: pal.powerLed, roughness: 0.16, metalness: 0.08,
    emissive: pal.powerLed, emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: pal.powerLed, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.powerLed, nightEmissiveIntensity: 1.30
  });
  const matRcaYellow = makeMat('mat_rca_yellow', 'cloth_accent', { color: '#E8B838', roughness: 0.44, metalness: 0.04 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#E8EEF4', roughness: 0.44, metalness: 0.04 });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#D63E4A', roughness: 0.44, metalness: 0.04 });
  const matRcaBlue = makeMat('mat_rca_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.44, metalness: 0.04 });
  const matRcaGreen = makeMat('mat_rca_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.44, metalness: 0.04 });

  const matVfdDecal = makeCanvasDecal('mat_dvd_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#193549';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(18, 16);
    ctx2d.lineTo(34, 28);
    ctx2d.lineTo(18, 40);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01:24:08', w * 0.56, h * 0.46, w * 0.62);
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.fillText('DVD  CH 04  STEREO', w * 0.54, h * 0.80, w * 0.72);
  }, {
    width: 256, height: 64, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matTrayBadge = makeCanvasDecal('mat_dvd_tray_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E4ECF4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DVD VIDEO', w * 0.5, h * 0.44, w - 16);
    ctx2d.strokeStyle = '#9FB0C4';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.76, w * 0.34, 5, 0, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 192, height: 64, roughness: 0.30, metalness: 0.25 });

  const matRearSpec = makeCanvasDecal('mat_dvd_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8696';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#D2DCE6';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: OP-DVD480 SLIM', 14, 24, w - 28);
    ctx2d.font = '11px monospace';
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.fillText('AC 100-240V ~ 50/60Hz 12W', 14, 42, w - 28);
    ctx2d.fillText('CLASS 1 LASER PRODUCT', 14, 56, w - 28);
  }, { width: 256, height: 64, transparent: false, roughness: 0.45, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_dvd_chassis) matByName.mat_dvd_chassis.color.set(p.chassis);
    if (matByName.mat_dvd_top_deck) matByName.mat_dvd_top_deck.color.set(p.topDeck);
    if (matByName.mat_dvd_fascia) matByName.mat_dvd_fascia.color.set(p.fascia);
    if (matByName.mat_dvd_trim_dark) matByName.mat_dvd_trim_dark.color.set(p.trimDark);
    if (matByName.mat_dvd_metal) matByName.mat_dvd_metal.color.set(p.metal);
    if (matByName.mat_dvd_remote) matByName.mat_dvd_remote.color.set(p.remote);
    if (matByName.mat_dvd_accent_glow) {
      matByName.mat_dvd_accent_glow.color.set(aHex);
      setDayEmissive(matByName.mat_dvd_accent_glow, aHex, 0.22);
      setNightEmissive(matByName.mat_dvd_accent_glow, aHex, 1.45);
    }
    if (matByName.mat_dvd_power_led) {
      matByName.mat_dvd_power_led.color.set(p.powerLed);
      setDayEmissive(matByName.mat_dvd_power_led, p.powerLed, 0.28);
      setNightEmissive(matByName.mat_dvd_power_led, p.powerLed, 1.30);
    }
    if (matByName.mat_dvd_vfd_decal) {
      setDayEmissive(matByName.mat_dvd_vfd_decal, aHex, 0.28);
      setNightEmissive(matByName.mat_dvd_vfd_decal, aHex, 1.15);
    }
  });

  // 1. Primary Chassis & Isolation Feet
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.011 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const chassisMesh = markNamedPart(makeMesh('dvd_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.022 * S, L.topPlateH, L.bodyD - 0.024 * S, 0.004 * S, {
    segments: 1, smoothness: 2.3
  }));
  const topDeckMesh = markNamedPart(makeMesh('dvd_top_cover', topDeckGeo, matTopDeck));
  topDeckMesh.position.set(0, L.footH + L.bodyH + L.topPlateH * 0.25, -0.002 * S);
  animGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  const rFoot = 0.024 * S;
  const footPadGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, 0.003 * S], [rFoot * 0.96, L.footH * 0.62],
    [rFoot * 0.84, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, 0], [rFoot * 1.04, 0], [rFoot * 1.04, L.footH * 0.36], [rFoot * 0.94, L.footH * 0.42], [0, L.footH * 0.42]
  ], 14);
  const footOffX = L.bodyW * 0.5 - 0.048 * S;
  const footOffZ = L.bodyD * 0.5 - 0.044 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`dvd_foot_${tag}`, footPadGeo, matRubber);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
      const ring = makeMesh(`dvd_foot_ring_${tag}`, footRingGeo, matMetal);
      ring.position.set(sx * footOffX, L.footH * 0.45, sz * footOffZ);
      animGroup.add(ring);
    }
  }
  footPadGeo.dispose();
  footRingGeo.dispose();

  // Top-down rear cooling louvers
  const louverGeo = makeRoundedBox(L.bodyW * 0.26, 0.004 * S, 0.008 * S, 0.0015 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 4; li++) {
      const louver = makeMesh(`dvd_top_vent_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matTrimDark, false);
      louver.position.set(sx * L.bodyW * 0.24, L.topY + 0.0015 * S, L.rearZ + (0.044 + li * 0.015) * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // 2. Front Fascia, Recessed Tray Bay & VFD Window
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH - 0.010 * S, L.fasciaThick, 0.006 * S, {
    segments: 2, smoothness: 2.35
  }));
  const fasciaMesh = markNamedPart(makeMesh('dvd_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.bodyCenterY, L.frontZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const fasciaTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.020 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  const fasciaTrim = makeMesh('dvd_fascia_lower_trim', fasciaTrimGeo, matMetal);
  fasciaTrim.position.set(0, L.footH + 0.013 * S, L.fasciaFrontZ + 0.002 * S);
  animGroup.add(fasciaTrim);
  fasciaTrimGeo.dispose();

  const trayBayGeo = makeRecessedPanel(L.trayBayW, L.trayBayH, 0.022 * S, 0.006 * S, 0.016 * S, 0.0025 * S, { upAxis: '+z' });
  const trayBayMesh = markNamedPart(makeMesh('dvd_tray_bay', trayBayGeo, matTrimDark));
  trayBayMesh.position.set(L.trayX, L.trayY, L.frontZ + 0.004 * S);
  animGroup.add(trayBayMesh);
  trayBayGeo.dispose();

  const bayLedGeo = makeRoundedBox(L.trayW * 0.62, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  const bayLedMesh = makeMesh('dvd_bay_led_strip', bayLedGeo, matAccentGlow, false);
  bayLedMesh.position.set(L.trayX, L.trayY + L.trayBayH * 0.36, L.fasciaFrontZ + 0.003 * S);
  animGroup.add(bayLedMesh);
  bayLedGeo.dispose();

  const vfdFrameGeo = makeRecessedPanel(L.vfdW, L.vfdH, 0.014 * S, 0.0045 * S, 0.008 * S, 0.002 * S, { upAxis: '+z' });
  const vfdFrame = markNamedPart(makeMesh('dvd_vfd_frame', vfdFrameGeo, matTrimDark));
  vfdFrame.position.set(L.vfdX, L.vfdY, L.frontZ + 0.004 * S);
  animGroup.add(vfdFrame);
  vfdFrameGeo.dispose();

  const vfdBackGeo = makeRoundedBox(L.vfdW - 0.011 * S, L.vfdH - 0.011 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  const vfdBack = makeMesh('dvd_vfd_backplate', vfdBackGeo, matTrimDark, false);
  vfdBack.position.set(L.vfdX, L.vfdY, L.frontZ + 0.005 * S);
  animGroup.add(vfdBack);
  vfdBackGeo.dispose();

  mountSurfaceDecal('dvd_vfd_screen', vfdBack, matVfdDecal, [L.vfdW - 0.013 * S, L.vfdH - 0.013 * S], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW - 0.009 * S, L.vfdH - 0.009 * S, 0.003 * S, 0.001 * S, 1, 2.0);
  const vfdGlass = makeMesh('dvd_vfd_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(L.vfdX, L.vfdY, L.fasciaFrontZ + 0.0025 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // Tactile Front Controls: Power button + LED on far-left (-X), Transport keys on right (+X)
  const rPower = 0.0105 * S;
  const powerBtnGeo = makeLatheProfile([
    [0, 0], [rPower, 0], [rPower, 0.009 * S], [rPower * 0.85, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const powerBtnX = -L.bodyW * 0.43;
  const powerBtn = markNamedPart(makeMesh('dvd_power_button', powerBtnGeo, matMetal));
  powerBtn.rotation.x = Math.PI / 2;
  powerBtn.position.set(powerBtnX, L.trayY, L.frontZ + 0.002 * S);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
  const powerLed = makeMesh('dvd_power_led', powerLedGeo, matPowerLed, false);
  powerLed.position.set(powerBtnX, L.trayY - 0.016 * S, L.fasciaFrontZ + 0.002 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  const ctrlBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.009 * S, 0.010 * S, 0.0025 * S, 1, 2.2));
  const ctrlLabels = ['eject', 'play', 'stop', 'prev', 'next'];
  const ctrlStartX = L.vfdX - L.vfdW * 0.34;
  const ctrlStepX = Math.min(0.026 * S, (L.bodyW * 0.44 - ctrlStartX) / 4.2);
  for (let bi = 0; bi < ctrlLabels.length; bi++) {
    const btn = makeMesh(`dvd_btn_${ctrlLabels[bi]}`, ctrlBtnGeo, bi === 0 ? matMetal : matChassis);
    btn.position.set(ctrlStartX + bi * ctrlStepX, L.footH + 0.023 * S, L.fasciaFrontZ + 0.001 * S);
    animGroup.add(btn);
  }
  ctrlBtnGeo.dispose();

  // 3. Prismatic Sliding Disc Tray (Zeroed Rest Pose + Offset Group)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.trayX, L.trayY, L.frontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: trayOpen
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, trayOpen * L.traySlideMax]
  });

  const traySledGeo = makeRoundedBox(L.trayW, L.trayThick, L.trayDepth, 0.003 * S, 1, 2.2);
  const traySled = markNamedPart(makeMesh('dvd_tray_sled', traySledGeo, matTrimDark));
  traySled.position.set(0, -0.003 * S, -L.trayDepth * 0.5 + 0.008 * S);
  trayOffset.add(traySled);
  traySledGeo.dispose();

  const discCenterZ = -L.trayDepth * 0.42;
  const rWellOuter = L.rDisc + 0.008 * S;
  const trayWellGeo = makeLatheProfile([
    [0, 0], [rWellOuter, 0], [rWellOuter, 0.006 * S], [L.rDisc + 0.002 * S, 0.006 * S],
    [L.rDisc + 0.002 * S, 0.002 * S], [0.011 * S, 0.002 * S], [0.009 * S, 0.007 * S], [0, 0.007 * S]
  ], 24);
  const trayWell = makeMesh('dvd_tray_disc_well', trayWellGeo, matTrimDark);
  trayWell.position.set(0, L.trayThick * 0.5 - 0.003 * S, discCenterZ);
  trayOffset.add(trayWell);
  trayWellGeo.dispose();

  const trayDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.006 * S, L.trayDoorH, 0.012 * S, 0.0035 * S, 1, 2.4));
  const trayDoor = markNamedPart(makeMesh('dvd_tray_door', trayDoorGeo, matFascia));
  trayDoor.position.set(0, 0, 0.011 * S);
  trayOffset.add(trayDoor);
  trayDoorGeo.dispose();

  const trayChromeGeo = makeRoundedBox(L.trayW + 0.002 * S, 0.004 * S, 0.004 * S, 0.0012 * S, 1, 2.0);
  const trayChrome = makeMesh('dvd_tray_chrome_strip', trayChromeGeo, matMetal);
  trayChrome.position.set(0, -L.trayDoorH * 0.34, 0.017 * S);
  trayOffset.add(trayChrome);
  trayChromeGeo.dispose();

  mountSurfaceDecal('dvd_tray_logo_decal', trayDoor, matTrayBadge, [L.trayW * 0.56, L.trayDoorH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.0015 * S],
    surfaceOffset: 0.0035 * S,
    parent: trayOffset
  });

  // 4. Optional Optical DVD Disc inside Sliding Tray
  if (L.hasDisc) {
    const discGeo = makeLatheProfile([
      [0.011 * S, 0], [L.rDisc, 0], [L.rDisc, 0.0026 * S], [0.011 * S, 0.0026 * S], [0.011 * S, 0]
    ], 28);
    const discMesh = markNamedPart(makeMesh('dvd_optical_disc', discGeo, matDisc));
    discMesh.position.set(0, L.trayThick * 0.5 + 0.0005 * S, discCenterZ);
    trayOffset.add(discMesh);
    discGeo.dispose();

    const matDiscLabel = makeCanvasDecal('mat_dvd_disc_label', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#2F6FD6');
      grad.addColorStop(0.5, '#1B3A6B');
      grad.addColorStop(1, '#58A6FF');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E8F2FC';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CINEMA HD', cx, cy - rad * 0.42, rad * 1.15);
      ctx2d.fillStyle = '#0B1524';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.32 });

    mountSurfaceDecal('dvd_disc_art_decal', discMesh, matDiscLabel, [L.rDisc * 1.84, L.rDisc * 1.84], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.002 * S,
      parent: trayOffset
    });
  }

  // 5. Rear I/O Panel & Color-Coded RCA / HDMI / AC Ports (Back-3/4 Polish)
  const rearPlateGeo = makeRoundedBox(L.bodyW - 0.030 * S, L.bodyH - 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const rearPlate = markNamedPart(makeMesh('dvd_rear_io_plate', rearPlateGeo, matTrimDark));
  rearPlate.position.set(0, L.bodyCenterY, L.rearZ - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('dvd_rear_spec_decal', rearPlate, matRearSpec, [0.11 * S, 0.030 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.26, 0],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rRca = 0.0062 * S;
  const rcaBarrelGeo = makeLatheProfile([
    [0, 0], [rRca, 0], [rRca, 0.012 * S], [rRca * 0.65, 0.012 * S], [rRca * 0.65, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const rcaSleeveGeo = makeLatheProfile([
    [0, 0], [rRca * 0.78, 0], [rRca * 0.78, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const rcaMats = [
    ['yellow', matRcaYellow], ['white', matRcaWhite], ['red', matRcaRed],
    ['green', matRcaGreen], ['blue', matRcaBlue]
  ];
  const rcaStartX = -0.022 * S;
  for (let ri = 0; ri < rcaMats.length; ri++) {
    const [rName, rMat] = rcaMats[ri];
    const rx = rcaStartX + ri * 0.022 * S;
    const barrel = makeMesh(`dvd_rca_barrel_${rName}`, rcaBarrelGeo, matMetal);
    barrel.rotation.x = -Math.PI / 2;
    barrel.position.set(rx, L.bodyCenterY - 0.004 * S, L.rearZ - 0.004 * S);
    animGroup.add(barrel);
    const sleeve = makeMesh(`dvd_rca_sleeve_${rName}`, rcaSleeveGeo, rMat);
    sleeve.rotation.x = -Math.PI / 2;
    sleeve.position.set(rx, L.bodyCenterY - 0.004 * S, L.rearZ - 0.003 * S);
    animGroup.add(sleeve);
  }
  rcaBarrelGeo.dispose();
  rcaSleeveGeo.dispose();

  const hdmiGeo = makeRoundedBox(0.024 * S, 0.011 * S, 0.012 * S, 0.002 * S, 1, 2.0);
  const hdmiPort = makeMesh('dvd_port_hdmi', hdmiGeo, matMetal);
  hdmiPort.position.set(L.bodyW * 0.25, L.bodyCenterY + 0.006 * S, L.rearZ - 0.005 * S);
  animGroup.add(hdmiPort);
  hdmiGeo.dispose();

  const acGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const acInlet = makeMesh('dvd_port_ac_inlet', acGeo, matRubber);
  acInlet.position.set(L.bodyW * 0.37, L.bodyCenterY - 0.002 * S, L.rearZ - 0.005 * S);
  animGroup.add(acInlet);
  acGeo.dispose();

  // 6. Optional Sculpted Mini IR Remote (Docked Top-Right for Hero Asymmetry)
  if (L.hasRemote) {
    const remW = 0.052 * S;
    const remH = 0.013 * S;
    const remD = 0.142 * S;
    const remGroup = markNamedPart(makeOffsetGroup(animGroup, 'dvd_mini_remote', {
      rot: [0, -0.12, 0],
      pos: [L.bodyW * 0.27, L.topY + remH * 0.45, 0.016 * S]
    }));

    const remBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(remW, remH, remD, 0.0045 * S, {
      segments: 2, smoothness: 2.35
    }));
    const remBody = makeMesh('remote_body', remBodyGeo, matRemote);
    remGroup.add(remBody);
    remBodyGeo.dispose();

    const irGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const irTip = makeMesh('remote_ir_emitter', irGeo, matRcaRed, false);
    irTip.position.set(0, 0, remD * 0.5 + 0.001 * S);
    remGroup.add(irTip);
    irGeo.dispose();

    const dpadGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.0035 * S], [0.007 * S, 0.0035 * S],
      [0.006 * S, 0.0048 * S], [0, 0.0048 * S]
    ], 16);
    const dpad = makeMesh('remote_dpad_ring', dpadGeo, matMetal);
    dpad.position.set(0, remH * 0.5 - 0.001 * S, -0.004 * S);
    remGroup.add(dpad);
    dpadGeo.dispose();

    const remPwrGeo = makeLatheProfile([
      [0, 0], [0.0045 * S, 0], [0.0045 * S, 0.0038 * S], [0, 0.0038 * S]
    ], 10);
    const remPwr = makeMesh('remote_power_key', remPwrGeo, matRcaRed);
    remPwr.position.set(-remW * 0.26, remH * 0.5 - 0.001 * S, remD * 0.36);
    remGroup.add(remPwr);
    remPwrGeo.dispose();

    const matKeypad = makeCanvasDecal('mat_remote_keypad', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#B8C4D0';
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 3; col++) {
          const bx = 18 + col * 36;
          const by = 18 + row * 28;
          ctx2d.fillRect(bx, by, 22, 14);
        }
      }
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillRect(18, 136, 94, 12);
    }, { width: 128, height: 160, roughness: 0.52, metalness: 0.08 });

    mountSurfaceDecal('remote_keypad_decal', remBody, matKeypad, [remW * 0.72, remD * 0.38], {
      face: '+y',
      offsetUV: [0, 0.036 * S],
      surfaceOffset: 0.002 * S,
      parent: remGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', trayOffset, [0, L.trayThick * 0.5 + 0.004 * S, discCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.bodyW * 0.14, L.topY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_dvd_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(traySled, {
    name: 'col_dvd_tray',
    type: 'box',
    parentNode: trayOffset,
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