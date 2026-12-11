// Asset: retro_vhs_camcorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Flip-Out LCD + Tilting EVF
// Stylization: vinyl_chibi G2 rounded retro handycam with 5-tier PBR & 4-view polish

export const meta = {
  id: 'retro_vhs_camcorder',
  name: 'Retro Handheld Camcorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retro_electronics', 'customizable_colorway'],
  sceneTags: ['retro', 'camcorder', 'video_camera', 'vhs', 'electronics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe or deck mount for compact LED lights, microphones, or small props',
    interior_socket: 'Rear battery bay and accessory dock for power packs or status VFX',
    slot_1: 'Front optical filter ring mount for lens accessories or recording VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_handycam',
      options: ['silver_handycam', 'obsidian_pro', 'sunburst_90s']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.80,
      step: 0.02
    },
    hasTopHandleAndMic: {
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
      label: 'Silver 90s Handycam',
      values: { colorway: 'silver_handycam', accentColor: '', bodyLength: 0.64, hasTopHandleAndMic: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Cam',
      values: { colorway: 'sunburst_90s', accentColor: '', bodyLength: 0.52, hasTopHandleAndMic: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Broadcast Pro Rig',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyLength: 0.80, hasTopHandleAndMic: true, openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shoot Recording',
      values: { colorway: 'obsidian_pro', accentColor: '#FF3B6B', bodyLength: 0.68, hasTopHandleAndMic: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sunburst MiniDV',
      values: { colorway: 'sunburst_90s', accentColor: '#00E5FF', bodyLength: 0.60, hasTopHandleAndMic: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_vhs_cassette',
    'portable_crt_monitor',
    'foldable_camera_tripod',
    'vintage_boombox_stereo'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_handycam', 'obsidian_pro', 'sunburst_90s'], 'silver_handycam');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.52, 0.80, 0.64);
  const hasTopHandleAndMic = options.hasTopHandleAndMic !== undefined ? Boolean(options.hasTopHandleAndMic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasTopHandleAndMic, openAmount, nightMode, scale: scaleVal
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
    silver_handycam: {
      body: '#B8C2CE',
      trim: '#363C46',
      rubber: '#252930',
      chrome: '#D6DEE8',
      brass: '#D4A24C',
      strap: '#3D4858',
      glass: '#3E82B5',
      tally: '#FF3B4E',
      screenGlow: '#58D5FF'
    },
    obsidian_pro: {
      body: '#3C424D',
      trim: '#23272F',
      rubber: '#1B1E24',
      chrome: '#A8B5C4',
      brass: '#E0AE4F',
      strap: '#2B303A',
      glass: '#2E6FA3',
      tally: '#FF3B6B',
      screenGlow: '#00E5FF'
    },
    sunburst_90s: {
      body: '#E8A83E',
      trim: '#353A44',
      rubber: '#262A32',
      chrome: '#CFD8E3',
      brass: '#E26A3B',
      strap: '#2E5B88',
      glass: '#4794C8',
      tally: '#FF453A',
      screenGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_handycam;
  const tallyHex = resolveHex(accentColor, pal.tally);
  const screenGlowHex = resolveHex(accentColor, pal.screenGlow);

  const S = scaleVal;
  const footH = 0.024 * S;
  const bodyW = 0.27 * S;
  const bodyH = 0.28 * S;
  const bodyD = bodyLength * S;
  const bodyCy = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const bodyFrontZ = bodyD * 0.5;
  const bodyRearZ = -bodyD * 0.5;
  const rLens = 0.105 * S;
  const lensLen = 0.175 * S;
  const lensCenterY = bodyCy + 0.012 * S;
  const lcdW = Math.min(bodyD * 0.52, 0.30 * S);
  const lcdH = bodyH * 0.68;
  const lcdThick = 0.026 * S;
  const lcdHingeZ = bodyFrontZ - 0.14 * S;
  const handleH = 0.115 * S;
  const handleTopY = bodyTopY + 0.032 * S + handleH;
  const evfHingeY = bodyTopY - 0.028 * S;
  const evfHingeZ = bodyRearZ + 0.035 * S;
  const smooth = clamp(roleProfile.smoothness, 2.3, 2.6, 2.5);

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, bodyCy, bodyTopY, bodyFrontZ, bodyRearZ,
    rLens, lensLen, lensCenterY, lcdW, lcdH, lcdThick, lcdHingeZ,
    handleH, handleTopY, evfHingeY, evfHingeZ, smooth
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_cam_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cam_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matStrap = makeMat('mat_cam_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.22,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matLensDark = makeMat('mat_cam_lens_core', 'secondary_trim', {
    color: '#10141B', roughness: 0.16, metalness: 0.18
  });
  const matTally = makeMat('mat_cam_tally', 'emissive_core', {
    color: tallyHex, roughness: 0.14, metalness: 0.12,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.24,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_cam_lcd_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#18304D');
    grad.addColorStop(0.55, '#2A5B7C');
    grad.addColorStop(0.72, '#D97B48');
    grad.addColorStop(1, '#1B2432');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#F7C96B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.62, h * 0.52, 26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#182538';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.lineTo(w * 0.52, h * 0.78);
    ctx2d.lineTo(w * 0.78, h * 0.48);
    ctx2d.lineTo(w, h * 0.74);
    ctx2d.lineTo(w, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx2d.lineWidth = 3;
    const m = 24;
    const bLen = 24;
    ctx2d.beginPath();
    ctx2d.moveTo(m, m + bLen); ctx2d.lineTo(m, m); ctx2d.lineTo(m + bLen, m);
    ctx2d.moveTo(w - m - bLen, m); ctx2d.lineTo(w - m, m); ctx2d.lineTo(w - m, m + bLen);
    ctx2d.moveTo(m, h - m - bLen); ctx2d.lineTo(m, h - m); ctx2d.lineTo(m + bLen, h - m);
    ctx2d.moveTo(w - m - bLen, h - m); ctx2d.lineTo(w - m, h - m); ctx2d.lineTo(w - m, h - m - bLen);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.beginPath();
    ctx2d.arc(54, 46, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('REC', 74, 54, 80);
    ctx2d.fillText('00:14:28', w - 168, 54, 140);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#B8F2FF';
    ctx2d.fillText('SP  MiniDV  20X', 40, h - 34, 240);
    ctx2d.fillStyle = '#7CE88A';
    ctx2d.fillText('BAT 94%', w - 134, h - 34, 106);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: screenGlowHex, emissiveIntensity: nightMode ? 0.92 : 0.16,
    dayEmissive: screenGlowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: screenGlowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matCassetteDecal = makeCanvasDecal('mat_cam_cassette_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(14, 16, w - 28, 10);
    ctx2d.fillStyle = '#F0F5FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DV-900 PRO', 20, 62, w - 40);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('STEREO HI-FI · 20X ZOOM', 20, 96, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  const matRearDecal = makeCanvasDecal('mat_cam_rear_panel', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5D6878';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('VCR  OFF  CAM', 20, 44, w - 40);
    ctx2d.fillStyle = '#FF5A5F';
    ctx2d.fillText('REC', 24, 92, 70);
    ctx2d.fillStyle = '#7CE88A';
    ctx2d.fillText('DC IN 7.2V', 110, 92, 126);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_handycam;
    const tHex = rHex(applied.accentColor, p.tally);
    const sHex = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_chrome) matByName.mat_cam_chrome.color.set(p.chrome);
    if (matByName.mat_cam_brass) matByName.mat_cam_brass.color.set(p.brass);
    if (matByName.mat_cam_strap) matByName.mat_cam_strap.color.set(p.strap);
    if (matByName.mat_cam_glass) matByName.mat_cam_glass.color.set(p.glass);
    if (matByName.mat_cam_tally) {
      matByName.mat_cam_tally.color.set(tHex);
      setDayEmissive(matByName.mat_cam_tally, tHex, 0.24);
      setNightEmissive(matByName.mat_cam_tally, tHex, 1.45);
    }
    if (matByName.mat_cam_lcd_screen) {
      setDayEmissive(matByName.mat_cam_lcd_screen, sHex, 0.16);
      setNightEmissive(matByName.mat_cam_lcd_screen, sHex, 0.92);
    }
  });

  // 1. Primary Chassis, Base Plinth & Rubber Feet
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, {
    segments: 3, smoothness: L.smooth, taper: 0.96
  });
  const bodyMesh = markNamedPart(makeMesh('camcorder_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCy, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.032 * S, L.bodyD * 0.90, 0.010 * S, 2, 2.5));
  const basePlinth = makeMesh('camcorder_base_plate', basePlinthGeo, matTrim);
  basePlinth.position.set(0, L.footH + 0.010 * S, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.025 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`camcorder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.34), 0, sz * (L.bodyD * 0.35));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const tripodRingGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.012 * S, 14);
  const tripodRing = makeMesh('camcorder_tripod_mount', tripodRingGeo, matChrome);
  tripodRing.position.set(0, L.footH * 0.45, 0);
  animGroup.add(tripodRing);
  tripodRingGeo.dispose();

  const topDeckGeo = makeRoundedBox(L.bodyW * 0.80, 0.052 * S, L.bodyD * 0.78, 0.018 * S, {
    segments: 2, smoothness: 2.5, taper: 0.94
  });
  const topDeck = markNamedPart(makeMesh('camcorder_top_deck', topDeckGeo, matTrim));
  topDeck.position.set(0, L.bodyTopY + 0.012 * S, -0.01 * S);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  // 2. Front Optical Lens Barrel, Focus/Zoom Rings, Glass & Hollow Matte-Box Hood (+Z)
  const barrelProfile = [
    [0, -0.025 * S],
    [L.rLens * 1.04, -0.025 * S],
    [L.rLens * 1.04, 0.032 * S],
    [L.rLens * 0.96, 0.040 * S],
    [L.rLens * 0.96, 0.088 * S],
    [L.rLens * 0.90, 0.095 * S],
    [L.rLens * 0.90, L.lensLen],
    [L.rLens * 0.76, L.lensLen],
    [L.rLens * 0.72, L.lensLen - 0.028 * S],
    [0, L.lensLen - 0.028 * S]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 24);
  const barrelMesh = markNamedPart(makeMesh('camcorder_lens_barrel', barrelGeo, matTrim));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, L.lensCenterY, L.bodyFrontZ);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.01, 0], [L.rLens * 1.02, 0.008 * S], [L.rLens * 1.02, 0.036 * S], [L.rLens * 1.01, 0.042 * S], [0, 0.042 * S]
  ], 24);
  const focusRing = markNamedPart(makeMesh('camcorder_focus_ring', focusRingGeo, matRubber));
  focusRing.rotation.x = Math.PI * 0.5;
  focusRing.position.set(0, L.lensCenterY, L.bodyFrontZ + 0.042 * S);
  animGroup.add(focusRing);
  focusRingGeo.dispose();

  const chromeRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.95, 0], [L.rLens * 0.95, 0.020 * S], [0, 0.020 * S]
  ], 24);
  const chromeRing = makeMesh('camcorder_lens_chrome_ring', chromeRingGeo, matChrome);
  chromeRing.rotation.x = Math.PI * 0.5;
  chromeRing.position.set(0, L.lensCenterY, L.bodyFrontZ + 0.115 * S);
  animGroup.add(chromeRing);
  chromeRingGeo.dispose();

  const lensCoreGeo = new THREE.CylinderGeometry(L.rLens * 0.71, L.rLens * 0.71, 0.016 * S, 20);
  const lensCore = makeMesh('camcorder_lens_chamber', lensCoreGeo, matLensDark);
  lensCore.rotation.x = Math.PI * 0.5;
  lensCore.position.set(0, L.lensCenterY, L.bodyFrontZ + L.lensLen - 0.024 * S);
  animGroup.add(lensCore);
  lensCoreGeo.dispose();

  const lensGlassGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.71, 0], [L.rLens * 0.69, 0.009 * S], [L.rLens * 0.42, 0.020 * S], [0, 0.024 * S]
  ], 22);
  const lensGlass = markNamedPart(makeMesh('camcorder_lens_glass', lensGlassGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, L.lensCenterY, L.bodyFrontZ + L.lensLen - 0.018 * S);
  animGroup.add(lensGlass);
  lensGlassGeo.dispose();

  const hw = L.rLens * 1.18;
  const hh = L.rLens * 0.98;
  const ihw = L.rLens * 0.92;
  const ihh = L.rLens * 0.76;
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]],
    0.056 * S, 0.006 * S,
    {
      axis: 'z',
      cornerRadius: 0.016 * S,
      bevelSegments: 2,
      holes: [[[-ihw, -ihh], [-ihw, ihh], [ihw, ihh], [ihw, -ihh]]]
    }
  ));
  const lensHood = markNamedPart(makeMesh('camcorder_lens_hood', hoodGeo, matRubber));
  lensHood.position.set(0, L.lensCenterY, L.bodyFrontZ + L.lensLen + 0.012 * S);
  animGroup.add(lensHood);
  hoodGeo.dispose();

  // Front REC Tally LED (+X upper-front) & IR Sensor (-X lower-front)
  const tallyBezelGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.016 * S, 12);
  const tallyBezel = makeMesh('camcorder_tally_bezel', tallyBezelGeo, matChrome);
  tallyBezel.rotation.x = Math.PI * 0.5;
  tallyBezel.position.set(L.bodyW * 0.34, L.bodyTopY - 0.044 * S, L.bodyFrontZ + 0.004 * S);
  animGroup.add(tallyBezel);
  tallyBezelGeo.dispose();

  const tallyLedGeo = new THREE.SphereGeometry(0.013 * S, 12, 8);
  const tallyLed = markNamedPart(makeMesh('camcorder_rec_led', tallyLedGeo, matTally, false));
  tallyLed.position.set(L.bodyW * 0.34, L.bodyTopY - 0.044 * S, L.bodyFrontZ + 0.013 * S);
  animGroup.add(tallyLed);
  tallyLedGeo.dispose();

  const irWindowGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const irWindow = makeMesh('camcorder_ir_sensor', irWindowGeo, matLensDark);
  irWindow.position.set(-L.bodyW * 0.32, L.footH + 0.052 * S, L.bodyFrontZ + 0.004 * S);
  animGroup.add(irWindow);
  irWindowGeo.dispose();

  // 3. Left Side (+X): Recessed LCD Bay & Articulated Flip-Out LCD Monitor (door_l_pivot)
  const lcdBayGeo = makeRecessedPanel(0.026 * S, L.lcdH + 0.018 * S, L.lcdW + 0.018 * S, 0.014 * S, 0.016 * S, 0.005 * S, {
    upAxis: '+x'
  });
  const lcdBay = markNamedPart(makeMesh('camcorder_lcd_bay', lcdBayGeo, matTrim));
  lcdBay.position.set(L.bodyW * 0.5 + 0.002 * S, L.bodyCy, L.lcdHingeZ - L.lcdW * 0.5);
  animGroup.add(lcdBay);
  lcdBayGeo.dispose();

  const bayBtnGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`camcorder_bay_btn_${i + 1}`, bayBtnGeo, i === 0 ? matBrass : matChrome);
    btn.position.set(
      L.bodyW * 0.5 + 0.005 * S,
      L.bodyCy - 0.036 * S,
      L.lcdHingeZ - L.lcdW * 0.22 - i * 0.044 * S
    );
    animGroup.add(btn);
  }
  bayBtnGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bodyW * 0.5 + 0.015 * S, L.bodyCy, L.lcdHingeZ], {
    role: 'lcd_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 14);
  const hingeKnuckle = makeMesh('camcorder_lcd_hinge_knuckle', hingeKnuckleGeo, matChrome);
  hingeKnuckle.position.set(-0.006 * S, 0, 0);
  doorLPivot.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lcdOffset = makeOffsetGroup(doorLPivot, 'lcd_open_offset', { rot: [0, -openAmount * 1.68, 0] });

  const lcdShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lcdThick, L.lcdH, L.lcdW, 0.010 * S, {
    segments: 2, smoothness: 2.5
  }));
  const lcdShell = markNamedPart(makeMesh('camcorder_lcd_housing', lcdShellGeo, matBody));
  lcdShell.position.set(0.004 * S, 0, -L.lcdW * 0.5);
  lcdOffset.add(lcdShell);
  lcdShellGeo.dispose();

  const lcdBezelGeo = makeRoundedBox(0.010 * S, L.lcdH * 0.84, L.lcdW * 0.86, 0.004 * S, 1, 2.5);
  const lcdBezel = makeMesh('camcorder_lcd_bezel', lcdBezelGeo, matRubber);
  lcdBezel.position.set(0.004 * S - L.lcdThick * 0.42, 0, -L.lcdW * 0.5);
  lcdOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('camcorder_lcd_display', lcdBezel, matLcdDecal, [L.lcdW * 0.78, L.lcdH * 0.74], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: lcdOffset
  });

  const lcdBackBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, L.lcdW * 0.54, 0.004 * S, 1, 2.5));
  const lcdBackBadge = makeMesh('camcorder_lcd_outer_trim', lcdBackBadgeGeo, matChrome);
  lcdBackBadge.position.set(0.004 * S + L.lcdThick * 0.46, 0.022 * S, -L.lcdW * 0.5);
  lcdOffset.add(lcdBackBadge);
  lcdBackBadgeGeo.dispose();

  // 4. Right Side (-X): MiniDV Cassette Door, Eject Latch & Ergonomic Hand Strap
  const tapeDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.72, L.bodyD * 0.56, 0.010 * S, 2, 2.5));
  const tapeDoor = markNamedPart(makeMesh('camcorder_cassette_door', tapeDoorGeo, matTrim));
  tapeDoor.position.set(-L.bodyW * 0.5 - 0.002 * S, L.bodyCy + 0.008 * S, -0.02 * S);
  animGroup.add(tapeDoor);
  tapeDoorGeo.dispose();

  mountSurfaceDecal('camcorder_cassette_label', tapeDoor, matCassetteDecal, [L.bodyD * 0.42, L.bodyH * 0.34], {
    face: '-x',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const strapPts = [
    [-L.bodyW * 0.48, L.bodyCy - 0.025 * S, L.bodyFrontZ - 0.10 * S],
    [-L.bodyW * 0.5 - 0.068 * S, L.bodyCy - 0.020 * S, L.bodyFrontZ - 0.18 * S],
    [-L.bodyW * 0.5 - 0.074 * S, L.bodyCy - 0.018 * S, -0.02 * S],
    [-L.bodyW * 0.5 - 0.062 * S, L.bodyCy - 0.024 * S, L.bodyRearZ + 0.16 * S],
    [-L.bodyW * 0.48, L.bodyCy - 0.028 * S, L.bodyRearZ + 0.09 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, [0.028 * S, 0.044 * S, 0.048 * S, 0.042 * S, 0.028 * S], 18, 10, {
    profile: 'strap', aspect: 0.24, widthHint: [0, 1, 0], capEnds: true
  });
  const handStrap = markNamedPart(makeMesh('camcorder_hand_strap', strapGeo, matStrap));
  animGroup.add(handStrap);
  strapGeo.dispose();

  const strapLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  for (const [lIdx, lz] of [[1, L.bodyFrontZ - 0.10 * S], [2, L.bodyRearZ + 0.09 * S]]) {
    const lug = makeMesh(`camcorder_strap_lug_${lIdx}`, strapLugGeo, matChrome);
    lug.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCy - 0.026 * S, lz);
    animGroup.add(lug);
  }
  strapLugGeo.dispose();

  // 5. Rear (-Z, Back 3/4 Polish): Tilting EVF Viewfinder (lid_pivot), Battery Pack & REC Thumb Button
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.evfHingeY, L.evfHingeZ], {
    role: 'evf_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const evfOffset = makeOffsetGroup(lidPivot, 'evf_tilt_offset', { rot: [-openAmount * 0.34, 0, 0] });

  const evfBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.135 * S, 0.016 * S, 2, 2.5));
  const evfBody = markNamedPart(makeMesh('camcorder_evf_housing', evfBodyGeo, matTrim));
  evfBody.position.set(0, 0.012 * S, -0.060 * S);
  evfOffset.add(evfBody);
  evfBodyGeo.dispose();

  const eyecupGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.036 * S, 0.018 * S], [0.044 * S, 0.046 * S], [0.036 * S, 0.050 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const eyecup = markNamedPart(makeMesh('camcorder_evf_eyecup', eyecupGeo, matRubber));
  eyecup.rotation.x = -Math.PI * 0.5;
  eyecup.position.set(0, 0.012 * S, -0.122 * S);
  evfOffset.add(eyecup);
  eyecupGeo.dispose();

  const evfGlassGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 14);
  const evfGlass = makeMesh('camcorder_evf_optic', evfGlassGeo, matGlass, false);
  evfGlass.rotation.x = Math.PI * 0.5;
  evfGlass.position.set(0, 0.012 * S, -0.136 * S);
  evfOffset.add(evfGlass);
  evfGlassGeo.dispose();

  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, L.bodyH * 0.54, 0.074 * S, 0.014 * S, 2, 2.5));
  const batteryPack = markNamedPart(makeMesh('camcorder_battery_pack', batteryGeo, matRubber));
  batteryPack.position.set(0.022 * S, L.footH + L.bodyH * 0.34, L.bodyRearZ - 0.026 * S);
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const recThumbBezelGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.016 * S, 16);
  const recThumbBezel = makeMesh('camcorder_rear_rec_bezel', recThumbBezelGeo, matChrome);
  recThumbBezel.rotation.x = Math.PI * 0.5;
  recThumbBezel.position.set(-L.bodyW * 0.32, L.bodyCy + 0.010 * S, L.bodyRearZ - 0.006 * S);
  animGroup.add(recThumbBezel);
  recThumbBezelGeo.dispose();

  const recThumbBtnGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.018 * S, 16);
  const recThumbBtn = markNamedPart(makeMesh('camcorder_rear_rec_button', recThumbBtnGeo, matTally, false));
  recThumbBtn.rotation.x = Math.PI * 0.5;
  recThumbBtn.position.set(-L.bodyW * 0.32, L.bodyCy + 0.010 * S, L.bodyRearZ - 0.016 * S);
  animGroup.add(recThumbBtn);
  recThumbBtnGeo.dispose();

  mountSurfaceDecal('camcorder_rear_controls', batteryPack, matRearDecal, [L.bodyW * 0.44, L.bodyH * 0.28], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Controls (Zoom Rocker, Mode Dial, Shutter) + Optional Pro Carry Handle & Shotgun Mic
  const zoomRockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.068 * S, 0.007 * S, 1, 2.4));
  const zoomRocker = markNamedPart(makeMesh('camcorder_zoom_rocker', zoomRockerGeo, matChrome));
  zoomRocker.position.set(-L.bodyW * 0.24, L.bodyTopY + 0.040 * S, 0.06 * S);
  animGroup.add(zoomRocker);
  zoomRockerGeo.dispose();

  const rDial = 0.028 * S;
  const modeDialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.022 * S], [rDial * 0.88, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const modeDial = markNamedPart(makeMesh('camcorder_mode_dial', modeDialGeo, matBrass));
  modeDial.position.set(L.bodyW * 0.22, L.bodyTopY + 0.032 * S, -0.06 * S);
  animGroup.add(modeDial);
  modeDialGeo.dispose();

  const shutterGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.018 * S, 14);
  const shutterBtn = makeMesh('camcorder_photo_shutter', shutterGeo, matChrome);
  shutterBtn.position.set(-L.bodyW * 0.24, L.bodyTopY + 0.042 * S, -0.05 * S);
  animGroup.add(shutterBtn);
  shutterGeo.dispose();

  if (hasTopHandleAndMic) {
    const hFrontZ = L.bodyFrontZ - 0.09 * S;
    const hRearZ = L.bodyRearZ + 0.11 * S;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.handleH, 0.058 * S, 0.012 * S, 2, 2.5));
    for (const [sIdx, sz] of [[1, hFrontZ], [2, hRearZ]]) {
      const stanchion = makeMesh(`camcorder_handle_post_${sIdx}`, stanchionGeo, matTrim);
      stanchion.position.set(0, L.bodyTopY + 0.022 * S + L.handleH * 0.5, sz);
      animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, hFrontZ - hRearZ + 0.078 * S, 0.016 * S, 2, 2.5));
    const handleBar = markNamedPart(makeMesh('camcorder_carry_handle', handleBarGeo, matBody));
    handleBar.position.set(0, L.handleTopY - 0.008 * S, (hFrontZ + hRearZ) * 0.5);
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    const handleGripGeo = makeRoundedBox(0.078 * S, 0.022 * S, (hFrontZ - hRearZ) * 0.56, 0.008 * S, 2, 2.5);
    const handleGrip = makeMesh('camcorder_handle_grip_pad', handleGripGeo, matRubber);
    handleGrip.position.set(0, L.handleTopY + 0.008 * S, (hFrontZ + hRearZ) * 0.5);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();

    const coldShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.052 * S, 0.004 * S, 1, 2.5));
    const coldShoe = makeMesh('camcorder_cold_shoe', coldShoeGeo, matChrome);
    coldShoe.position.set(0, L.handleTopY + 0.018 * S, hFrontZ);
    animGroup.add(coldShoe);
    coldShoeGeo.dispose();

    const micX = -0.078 * S;
    const micY = L.handleTopY - 0.012 * S;
    const micBaseZ = hFrontZ - 0.05 * S;
    makeStrutBetween(
      'camcorder_mic_mount_arm',
      [0, L.handleTopY - 0.012 * S, hFrontZ],
      [micX, micY, hFrontZ],
      0.013 * S, matChrome, { embed: 0.016 * S, parent: animGroup }
    );

    const rMic = 0.025 * S;
    const micBodyGeo = makeLatheProfile([
      [0, 0], [rMic * 0.85, 0], [rMic * 0.85, 0.13 * S], [0, 0.13 * S]
    ], 16);
    const micBody = markNamedPart(makeMesh('camcorder_shotgun_mic', micBodyGeo, matChrome));
    micBody.rotation.x = Math.PI * 0.5;
    micBody.position.set(micX, micY, micBaseZ);
    animGroup.add(micBody);
    micBodyGeo.dispose();

    const micFoamGeo = makeLatheProfile([
      [0, 0], [rMic * 1.18, 0], [rMic * 1.24, 0.020 * S], [rMic * 1.22, 0.110 * S], [rMic * 0.82, 0.132 * S], [0, 0.138 * S]
    ], 18);
    const micFoam = markNamedPart(makeMesh('camcorder_mic_windscreen', micFoamGeo, matRubber));
    micFoam.rotation.x = Math.PI * 0.5;
    micFoam.position.set(micX, micY, micBaseZ + 0.115 * S);
    animGroup.add(micFoam);
    micFoamGeo.dispose();
  } else {
    const stereoGrilleGeo = makeRecessedPanel(0.095 * S, 0.016 * S, 0.056 * S, 0.010 * S, 0.008 * S, 0.004 * S, {
      upAxis: '+y'
    });
    const stereoGrille = makeMesh('camcorder_stereo_mic_grille', stereoGrilleGeo, matChrome);
    stereoGrille.position.set(0, L.bodyTopY + 0.036 * S, L.bodyFrontZ - 0.10 * S);
    animGroup.add(stereoGrille);
    stereoGrilleGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, hasTopHandleAndMic ? L.handleTopY + 0.028 * S : L.bodyTopY + 0.044 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0.022 * S, L.footH + L.bodyH * 0.34, L.bodyRearZ - 0.064 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.lensCenterY, L.bodyFrontZ + L.lensLen + 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_camcorder_body',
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