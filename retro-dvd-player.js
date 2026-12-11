// Asset: retro_dvd_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide motorized disc tray)
// Features: Recessed VFD display + smoked lens, sliding disc tray with optional optical DVD, jog dial, rear RCA/SCART/optical I/O.

export const meta = {
  id: 'retro_dvd_player',
  name: 'Retro DVD Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'sliding_disc_tray', 'emissive_vfd_display', 'customizable_colorway'],
  sceneTags: ['retro', 'dvd', 'player', 'electronics', 'hi_fi', '2000s', 'media', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of chassis for stacking remotes, DVD cases, or companion hi-fi components',
    interior_socket: 'Center of sliding disc tray spindle for mounting custom optical discs or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_2000s',
      options: ['silver_2000s', 'obsidian_hi_fi', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    hasDiscLoaded: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trayOpen: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Silver 2000s Deck',
      values: { colorway: 'silver_2000s', accentColor: '', chassisWidth: 0.44, hasDiscLoaded: true, trayOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Obsidian Deck',
      values: { colorway: 'obsidian_hi_fi', accentColor: '', chassisWidth: 0.36, hasDiscLoaded: false, trayOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Flagship Champagne Deck Open',
      values: { colorway: 'champagne_gold', accentColor: '', chassisWidth: 0.52, hasDiscLoaded: true, trayOpen: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Home Theater Glow',
      values: { colorway: 'obsidian_hi_fi', accentColor: '#00E5FF', chassisWidth: 0.46, hasDiscLoaded: true, trayOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Tray',
      values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', chassisWidth: 0.48, hasDiscLoaded: false, trayOpen: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crt_television_set',
    'universal_tv_remote',
    'vhs_tape_cassette',
    'hi_fi_bookshelf_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_2000s', 'obsidian_hi_fi', 'champagne_gold'], 'silver_2000s');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.36, 0.52, 0.44);
  const hasDiscLoaded = options.hasDiscLoaded !== undefined ? Boolean(options.hasDiscLoaded) : true;
  const trayOpen = clamp(options.trayOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasDiscLoaded, trayOpen, nightMode, scale: scaleVal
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
    silver_2000s:   { chassis: '#C2C9D2', fascia: '#DCE2EA', darkTrim: '#2C323B', chrome: '#E6ECF2', vfd: '#00E5FF', led: '#3FB950', discTint: '#B9D6FF' },
    obsidian_hi_fi: { chassis: '#313742', fascia: '#242932', darkTrim: '#1A1E24', chrome: '#B8C4D0', vfd: '#00E5FF', led: '#FF4B4B', discTint: '#C8B8FF' },
    champagne_gold: { chassis: '#C9B794', fascia: '#DCCBA8', darkTrim: '#342F28', chrome: '#E6D4A8', vfd: '#FF9E2C', led: '#FF9E2C', discTint: '#D4E4FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_2000s;
  const vfdHex = resolveHex(accentColor, pal.vfd);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const W = chassisWidth * S;
  const H = 0.074 * S;
  const D = 0.285 * S;
  const footH = 0.016 * S;
  const bodyY = footH + H * 0.5;
  const frontZ = D * 0.5;
  const rearZ = -D * 0.5;
  const fasciaD = 0.012 * S;
  const fasciaZ = frontZ + fasciaD * 0.5 - 0.002 * S;
  const trayBayW = Math.min(0.158 * S, W * 0.40);
  const trayBayH = 0.022 * S;
  const trayCenterX = -W * 0.175;
  const trayY = footH + H * 0.62;
  const trayTravel = 0.145 * S;
  const traySledD = trayTravel + 0.045 * S;
  const vfdBayW = Math.min(0.148 * S, W * 0.34);
  const vfdBayH = 0.026 * S;
  const vfdCenterX = W * 0.165;
  const vfdY = footH + H * 0.58;
  const rFoot = 0.022 * S;
  const rDisc = Math.min(0.060 * S, trayBayW * 0.42);
  const rHole = 0.011 * S;
  const rJog = 0.015 * S;
  const rRca = 0.0065 * S;

  const L = strictLayout({
    S, W, H, D, footH, bodyY, frontZ, rearZ, fasciaD, fasciaZ,
    trayBayW, trayBayH, trayCenterX, trayY, trayTravel, traySledD,
    vfdBayW, vfdBayH, vfdCenterX, vfdY,
    rFoot, rDisc, rHole, rJog, rRca, hasDiscLoaded
  });

  const matChassis = makeMat('mat_dvd_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.34,
    metalness: 0.50,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matFascia = makeMat('mat_dvd_fascia', 'primary_surface', {
    color: pal.fascia,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matDarkTrim = makeMat('mat_dvd_dark_trim', 'secondary_trim', {
    color: pal.darkTrim,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_dvd_rubber', 'secondary_trim', {
    color: '#20242A',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_dvd_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_dvd_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_dvd_glass', 'glass_clear', {
    color: '#182430',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLed = makeMat('mat_dvd_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDisc = makeMat('mat_dvd_disc', 'metal_hardware', {
    color: pal.discTint,
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.94,
    clearcoat: 0.8,
    clearcoatRoughness: 0.10
  });
  const matRcaYellow = makeMat('mat_dvd_rca_yellow', 'secondary_trim', { color: '#E8C23A', roughness: 0.46, metalness: 0.04 });
  const matRcaWhite = makeMat('mat_dvd_rca_white', 'secondary_trim', { color: '#E8EDF2', roughness: 0.46, metalness: 0.04 });
  const matRcaRed = makeMat('mat_dvd_rca_red', 'secondary_trim', { color: '#D63B3B', roughness: 0.46, metalness: 0.04 });

  const matVfdDecal = makeCanvasDecal('mat_dvd_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#183244';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DVD  PLAY  CH-04', 18, 36, w - 36);
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('01:24:38', 18, 92, w - 140);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('DOLBY 5.1', w - 18, 66, 120);
    ctx2d.fillText('480p PROG', w - 18, 92, 120);
    for (let i = 0; i < 14; i++) {
      ctx2d.fillStyle = i < 9 ? vfdHex : '#1A3446';
      ctx2d.fillRect(18 + i * 24, 104, 18, 10);
    }
  }, {
    width: 512,
    height: 128,
    roughness: 0.20,
    metalness: 0.06,
    transparent: false,
    emissive: vfdHex,
    emissiveIntensity: nightMode ? 1.25 : 0.45,
    dayEmissive: vfdHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: vfdHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matTrayLogoDecal = makeCanvasDecal('mat_dvd_tray_logo', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DVD-VIDEO', w * 0.5, h * 0.56, w - 24);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.fillRect(w * 0.22, h * 0.68, w * 0.56, 6);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  const matDiscLabelDecal = makeCanvasDecal('mat_dvd_disc_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#2F6FD6');
    grad.addColorStop(0.5, '#00B4D8');
    grad.addColorStop(1, '#1E3A5F');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DIGITAL', cx, cy - w * 0.24, w * 0.56);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('4.7GB DISC', cx, cy + w * 0.32, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.26, metalness: 0.22, clipCircle: true });

  const matRearSpecDecal = makeCanvasDecal('mat_dvd_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7280';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#D1D5DB';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: OP-DVD2000  AC 100-240V', 14, 28, w - 28);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('CLASS 1 LASER PRODUCT  50/60Hz 12W', 14, 52, w - 28);
  }, { width: 320, height: 64, roughness: 0.65, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_2000s;
    const vHex = rHex(applied.accentColor, p.vfd);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_dvd_chassis) matByName.mat_dvd_chassis.color.set(p.chassis);
    if (matByName.mat_dvd_fascia) matByName.mat_dvd_fascia.color.set(p.fascia);
    if (matByName.mat_dvd_dark_trim) matByName.mat_dvd_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_dvd_chrome) matByName.mat_dvd_chrome.color.set(p.chrome);
    if (matByName.mat_dvd_disc) matByName.mat_dvd_disc.color.set(p.discTint);
    if (matByName.mat_dvd_led) {
      matByName.mat_dvd_led.color.set(lHex);
      setDayEmissive(matByName.mat_dvd_led, lHex, 0.35);
      setNightEmissive(matByName.mat_dvd_led, lHex, 1.45);
    }
    if (matByName.mat_dvd_vfd_decal) {
      setDayEmissive(matByName.mat_dvd_vfd_decal, vHex, 0.45);
      setNightEmissive(matByName.mat_dvd_vfd_decal, vHex, 1.25);
    }
  });

  // --- Primary Chassis & Top Cover ---
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.H, L.D, 0.007 * S, 2, 2.45));
  const chassisMesh = markNamedPart(makeMesh('dvd_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.004 * S, L.H - 0.004 * S, L.fasciaD, 0.005 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('dvd_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.bodyY, L.fasciaZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const accentStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.012 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.6));
  const accentStrip = makeMesh('dvd_front_chrome_strip', accentStripGeo, matChrome);
  accentStrip.position.set(0, L.footH + L.H * 0.28, L.fasciaZ + L.fasciaD * 0.5 + 0.001 * S);
  animGroup.add(accentStrip);
  accentStripGeo.dispose();

  const topLidGeo = makeRoundedBox(L.W - 0.022 * S, 0.006 * S, L.D - 0.028 * S, 0.003 * S, 1, 2.4);
  const topLid = markNamedPart(makeMesh('dvd_top_cover', topLidGeo, matChassis));
  topLid.position.set(0, L.footH + L.H + 0.002 * S, -0.004 * S);
  animGroup.add(topLid);
  topLidGeo.dispose();

  const ventGeo = makeRecessedPanel(L.W * 0.28, 0.005 * S, 0.068 * S, 0.008 * S, 0.003 * S, 0.0015 * S, { upAxis: '+y' });
  const slotGeo = makeRoundedBox(L.W * 0.22, 0.003 * S, 0.005 * S, 0.001 * S, 1, 2.5);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const ventX = sx * (L.W * 0.27);
    const ventZ = -L.D * 0.18;
    const vent = makeMesh(`dvd_top_vent_${sideTag}`, ventGeo, matDarkTrim);
    vent.position.set(ventX, L.footH + L.H + 0.0055 * S, ventZ);
    animGroup.add(vent);
    for (let si = 0; si < 4; si++) {
      const slot = makeMesh(`dvd_top_louver_${sideTag}_${si + 1}`, slotGeo, matChassis);
      slot.position.set(ventX, L.footH + L.H + 0.007 * S, ventZ + (si - 1.5) * 0.013 * S);
      animGroup.add(slot);
    }
  }
  ventGeo.dispose();
  slotGeo.dispose();

  // --- Isolation Feet (4x Lathe Watertight) ---
  const footRingGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rFoot, 0.004 * S],
    [L.rFoot, L.footH],
    [L.rFoot * 0.86, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 18);
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot * 0.92, 0.005 * S],
    [0, 0.005 * S]
  ], 16);
  for (const [fxTag, sx] of [['l', -1], ['r', 1]]) {
    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const fx = sx * (L.W * 0.5 - 0.045 * S);
      const fz = sz * (L.D * 0.5 - 0.042 * S);
      const ring = makeMesh(`dvd_foot_ring_${fxTag}_${fzTag}`, footRingGeo, matChrome);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
      const pad = makeMesh(`dvd_foot_pad_${fxTag}_${fzTag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
    }
  }
  footRingGeo.dispose();
  footPadGeo.dispose();

  // --- Recessed Disc Tray Bay & Motorized Prismatic Slide ---
  const trayBayGeo = makeRecessedPanel(L.trayBayW, L.trayBayH, 0.022 * S, 0.005 * S, 0.015 * S, 0.002 * S, { upAxis: '+z' });
  const trayBay = markNamedPart(makeMesh('dvd_tray_bay', trayBayGeo, matDarkTrim));
  trayBay.position.set(L.trayCenterX, L.trayY, L.fasciaZ - 0.002 * S);
  animGroup.add(trayBay);
  trayBayGeo.dispose();

  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.trayCenterX, L.trayY, L.fasciaZ + L.fasciaD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.trayTravel] },
    defaultOpenRatio: trayOpen
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { rot: [0, 0, 0], pos: [0, 0, trayOpen * L.trayTravel] });

  const trayBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayBayW - 0.006 * S, L.trayBayH - 0.004 * S, 0.008 * S, 0.0025 * S, 1, 2.5));
  const trayBezel = markNamedPart(makeMesh('dvd_tray_bezel', trayBezelGeo, matChrome));
  trayBezel.position.set(0, 0, 0.003 * S);
  trayOffset.add(trayBezel);
  trayBezelGeo.dispose();

  mountSurfaceDecal('dvd_tray_logo_decal', trayBezel, matTrayLogoDecal, [L.trayBayW * 0.52, L.trayBayH * 0.62], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: trayOffset
  });

  const sledGeo = makeRoundedBox(L.trayBayW - 0.014 * S, 0.007 * S, L.traySledD, 0.002 * S, 1, 2.4);
  const sledMesh = markNamedPart(makeMesh('dvd_tray_sled', sledGeo, matDarkTrim));
  sledMesh.position.set(0, -0.0055 * S, -L.traySledD * 0.5);
  trayOffset.add(sledMesh);
  sledGeo.dispose();

  const wellRimGeo = makeLatheProfile([
    [L.rDisc * 0.96, 0],
    [L.rDisc * 1.08, 0],
    [L.rDisc * 1.08, 0.0045 * S],
    [L.rDisc * 0.96, 0.0045 * S],
    [L.rDisc * 0.96, 0]
  ], 24);
  const wellRim = makeMesh('dvd_disc_well_rim', wellRimGeo, matRubber);
  wellRim.position.set(0, -0.002 * S, -L.trayTravel * 0.52);
  trayOffset.add(wellRim);
  wellRimGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rHole * 1.35, 0],
    [L.rHole * 1.35, 0.0035 * S],
    [L.rHole * 0.92, 0.0045 * S],
    [L.rHole * 0.92, 0.0085 * S],
    [0, 0.0092 * S]
  ], 16);
  const spindle = makeMesh('dvd_spindle_hub', spindleGeo, matChrome);
  spindle.position.set(0, -0.002 * S, -L.trayTravel * 0.52);
  trayOffset.add(spindle);
  spindleGeo.dispose();

  const railGeo = makeRoundedBox(0.005 * S, 0.006 * S, L.traySledD - 0.012 * S, 0.0015 * S, 1, 2.5);
  for (const [rTag, sx] of [['l', -1], ['r', 1]]) {
    const rail = makeMesh(`dvd_tray_rail_${rTag}`, railGeo, matChrome);
    rail.position.set(sx * ((L.trayBayW - 0.018 * S) * 0.5), -0.0025 * S, -L.traySledD * 0.5);
    trayOffset.add(rail);
  }
  railGeo.dispose();

  if (L.hasDiscLoaded) {
    const discGeo = makeLatheProfile([
      [L.rHole, 0],
      [L.rDisc, 0],
      [L.rDisc, 0.0022 * S],
      [L.rHole, 0.0022 * S],
      [L.rHole, 0]
    ], 28);
    const discMesh = markNamedPart(makeMesh('dvd_optical_disc', discGeo, matDisc));
    discMesh.position.set(0, 0.0012 * S, -L.trayTravel * 0.52);
    trayOffset.add(discMesh);
    discGeo.dispose();

    mountSurfaceDecal('dvd_disc_label_decal', discMesh, matDiscLabelDecal, [L.rDisc * 1.82, L.rDisc * 1.82], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0018 * S,
      parent: trayOffset
    });
  }

  // --- Recessed VFD Display & Smoked Glass Window ---
  const vfdBayGeo = makeRecessedPanel(L.vfdBayW, L.vfdBayH, 0.016 * S, 0.004 * S, 0.010 * S, 0.002 * S, { upAxis: '+z' });
  const vfdBay = markNamedPart(makeMesh('dvd_vfd_bay', vfdBayGeo, matDarkTrim));
  vfdBay.position.set(L.vfdCenterX, L.vfdY, L.fasciaZ + 0.001 * S);
  animGroup.add(vfdBay);
  vfdBayGeo.dispose();

  const vfdScreenBackingGeo = makeRoundedBox(L.vfdBayW - 0.010 * S, L.vfdBayH - 0.010 * S, 0.003 * S, 0.001 * S, 1, 2.5);
  const vfdScreenBacking = makeMesh('dvd_vfd_backing', vfdScreenBackingGeo, matDarkTrim, false);
  vfdScreenBacking.position.set(L.vfdCenterX, L.vfdY, L.fasciaZ + 0.002 * S);
  animGroup.add(vfdScreenBacking);
  vfdScreenBackingGeo.dispose();

  mountSurfaceDecal('dvd_vfd_screen', vfdScreenBacking, matVfdDecal, [L.vfdBayW - 0.012 * S, L.vfdBayH - 0.012 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdBayW - 0.006 * S, L.vfdBayH - 0.006 * S, 0.003 * S, 0.0015 * S, 1, 2.5);
  const vfdGlass = markNamedPart(makeMesh('dvd_vfd_glass', vfdGlassGeo, matGlass, false));
  vfdGlass.position.set(L.vfdCenterX, L.vfdY, L.fasciaZ + 0.0075 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // --- Front Tactile Controls: Power, LED, IR Sensor, Jog Dial & Transport Buttons ---
  const pwrBtnX = -L.W * 0.425;
  const pwrBtnGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0085 * S, 0.006 * S],
    [0.0070 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const pwrBtn = markNamedPart(makeMesh('dvd_btn_power', pwrBtnGeo, matChrome));
  pwrBtn.rotation.x = Math.PI * 0.5;
  pwrBtn.position.set(pwrBtnX, L.trayY, L.fasciaZ + L.fasciaD * 0.5 - 0.002 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const pwrLed = markNamedPart(makeMesh('dvd_led_power', new THREE.SphereGeometry(0.0038 * S, 8, 6), matLed, false));
  pwrLed.position.set(pwrBtnX, L.footH + L.H * 0.28, L.fasciaZ + L.fasciaD * 0.5 + 0.002 * S);
  animGroup.add(pwrLed);

  const irGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const irSensor = makeMesh('dvd_ir_sensor', irGeo, matDarkTrim);
  irSensor.position.set(L.trayCenterX + L.trayBayW * 0.5 + 0.018 * S, L.trayY, L.fasciaZ + L.fasciaD * 0.5);
  animGroup.add(irSensor);
  irGeo.dispose();

  const jogX = L.W * 0.42;
  const jogGeo = makeLatheProfile([
    [0, 0],
    [L.rJog, 0],
    [L.rJog, 0.009 * S],
    [L.rJog * 0.85, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const jogDial = markNamedPart(makeMesh('dvd_jog_dial', jogGeo, matChrome));
  jogDial.rotation.x = Math.PI * 0.5;
  jogDial.position.set(jogX, L.vfdY, L.fasciaZ + L.fasciaD * 0.5 - 0.002 * S);
  animGroup.add(jogDial);
  jogGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  const btnNames = ['eject', 'play', 'stop', 'skip'];
  for (let bi = 0; bi < btnNames.length; bi++) {
    const bx = L.vfdCenterX - L.vfdBayW * 0.36 + bi * (L.vfdBayW * 0.24);
    const btn = makeMesh(`dvd_btn_${btnNames[bi]}`, btnGeo, bi === 0 ? matChrome : matDarkTrim);
    btn.position.set(bx, L.footH + L.H * 0.19, L.fasciaZ + L.fasciaD * 0.5 + 0.001 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // --- Rear I/O Panel (Back-3/4 Polish: RCA, Optical, SCART, AC Inlet & Spec Decal) ---
  const rearPlateGeo = makeRecessedPanel(L.W - 0.036 * S, L.H - 0.018 * S, 0.012 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('dvd_rear_io_plate', rearPlateGeo, matDarkTrim));
  rearPlate.position.set(0, L.bodyY, L.rearZ + 0.001 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rcaBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rRca, 0],
    [L.rRca, 0.011 * S],
    [L.rRca * 0.72, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const rcaPinGeo = makeLatheProfile([
    [0, 0],
    [L.rRca * 0.46, 0],
    [L.rRca * 0.46, 0.015 * S],
    [0, 0.015 * S]
  ], 10);
  const rcaSpecs = [
    ['video', -0.055 * S, matRcaYellow],
    ['audio_l', -0.032 * S, matRcaWhite],
    ['audio_r', -0.009 * S, matRcaRed]
  ];
  for (const [rName, rx, rMat] of rcaSpecs) {
    const collar = makeMesh(`dvd_rca_${rName}`, rcaBodyGeo, rMat);
    collar.rotation.x = -Math.PI * 0.5;
    collar.position.set(rx, L.bodyY, L.rearZ - 0.001 * S);
    animGroup.add(collar);
    const pin = makeMesh(`dvd_rca_pin_${rName}`, rcaPinGeo, matBrass);
    pin.rotation.x = -Math.PI * 0.5;
    pin.position.set(rx, L.bodyY, L.rearZ - 0.001 * S);
    animGroup.add(pin);
  }
  rcaBodyGeo.dispose();
  rcaPinGeo.dispose();

  const scartGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const scartPort = makeMesh('dvd_port_scart', scartGeo, matRubber);
  scartPort.position.set(-L.W * 0.30, L.bodyY, L.rearZ - 0.002 * S);
  animGroup.add(scartPort);
  scartGeo.dispose();

  const optGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.007 * S, 0.002 * S, 1, 2.5);
  const optPort = makeMesh('dvd_port_optical', optGeo, matRubber);
  optPort.position.set(0.028 * S, L.bodyY, L.rearZ - 0.002 * S);
  animGroup.add(optPort);
  optGeo.dispose();

  const acGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const acInlet = makeMesh('dvd_ac_inlet', acGeo, matRubber);
  acInlet.position.set(L.W * 0.35, L.bodyY, L.rearZ - 0.002 * S);
  animGroup.add(acInlet);
  acGeo.dispose();

  mountSurfaceDecal('dvd_rear_spec_decal', rearPlate, matRearSpecDecal, [0.11 * S, 0.024 * S], {
    face: '-z',
    offsetUV: [L.W * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Sockets & Analytical Physics Collider ---
  addSocket('top_stack', animGroup, [0, L.footH + L.H + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', trayOffset, [0, 0.004 * S, -L.trayTravel * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_dvd_chassis',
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