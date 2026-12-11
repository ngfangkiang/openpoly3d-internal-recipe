// Asset: video_production_switcher | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Broadcast live video production switcher console with illuminated PGM/PVW buses,
// articulated T-bar transition fader (lever_pivot), rear SDI I/O bulkhead, and flip-up multiview hood.

export const meta = {
  id: 'video_production_switcher',
  name: 'Video Production Switcher',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'broadcast_console',
    'articulated_tbar',
    'illuminated_bus_buttons',
    'customizable_colorway'
  ],
  sceneTags: [
    'broadcast',
    'switcher',
    'video',
    'studio',
    'creator',
    'console',
    'streaming',
    'pro_equipment'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top-left utility deck mount for tally beacon, timecode clock, or script clip',
    slot_1: 'Rear SDI/HDMI broadcast I/O bulkhead port cluster for studio cable harnesses',
    slot_2: 'Right-side USB-C / external SSD recorder mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_graphite',
      options: ['broadcast_graphite', 'alpine_studio', 'crimson_ob_van']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.60,
      max: 0.98,
      step: 0.06
    },
    inputChannels: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 4
    },
    hasMultiviewHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tbarPosition: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: '8-CH Broadcast Switcher',
      values: {
        colorway: 'broadcast_graphite',
        accentColor: '',
        consoleWidth: 0.78,
        inputChannels: 8,
        hasMultiviewHood: true,
        tbarPosition: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: '4-CH Compact Stream Deck',
      values: {
        colorway: 'alpine_studio',
        accentColor: '',
        consoleWidth: 0.60,
        inputChannels: 4,
        hasMultiviewHood: false,
        tbarPosition: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: '12-CH OB Van Master',
      values: {
        colorway: 'crimson_ob_van',
        accentColor: '',
        consoleWidth: 0.98,
        inputChannels: 12,
        hasMultiviewHood: true,
        tbarPosition: 0.75,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Dark Control Room Live',
      values: {
        colorway: 'broadcast_graphite',
        accentColor: '#00E5FF',
        consoleWidth: 0.84,
        inputChannels: 8,
        hasMultiviewHood: true,
        tbarPosition: 0.50,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Profile 12-CH Desk',
      values: {
        colorway: 'alpine_studio',
        accentColor: '#FF9E2C',
        consoleWidth: 0.90,
        inputChannels: 12,
        hasMultiviewHood: false,
        tbarPosition: 1.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'broadcast_studio_monitor_wall',
    'studio_boom_microphone_arm',
    'ptz_broadcast_camera_rig',
    'studio_audio_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['broadcast_graphite', 'alpine_studio', 'crimson_ob_van'],
    'broadcast_graphite'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.60, 0.98, 0.78);
  const rawCh = clampInt(options.inputChannels, 4, 12, 8);
  const inputChannels = rawCh <= 6 ? 4 : rawCh >= 10 ? 12 : 8;
  const hasMultiviewHood = options.hasMultiviewHood !== undefined ? Boolean(options.hasMultiviewHood) : true;
  const tbarPosition = clamp(options.tbarPosition, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    consoleWidth,
    inputChannels,
    hasMultiviewHood,
    tbarPosition,
    nightMode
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
    broadcast_graphite: {
      chassis: '#343A44',
      deck: '#252A32',
      cheek: '#545D6B',
      metal: '#C2CCD6',
      rubber: '#20242B',
      wrist: '#2E343D',
      accent: '#00E5FF',
      keyIdle: '#D8E0E8',
      keyKeyer: '#FFB84D'
    },
    alpine_studio: {
      chassis: '#DCE2E8',
      deck: '#3A424E',
      cheek: '#9AA6B4',
      metal: '#C8D2DC',
      rubber: '#2C313A',
      wrist: '#485260',
      accent: '#2F8BFF',
      keyIdle: '#F2F6FA',
      keyKeyer: '#FF9E2C'
    },
    crimson_ob_van: {
      chassis: '#2C3038',
      deck: '#1F2329',
      cheek: '#A8323E',
      metal: '#D4A24C',
      rubber: '#1C1F24',
      wrist: '#342A2C',
      accent: '#FF9E2C',
      keyIdle: '#E4E8EE',
      keyKeyer: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_graphite;
  const accentHex = resolveHex(accentColor, pal.accent);

  const footH = 0.018;
  const bodyW = consoleWidth;
  const halfW = bodyW * 0.5;
  const bodyD = 0.40;
  const halfD = bodyD * 0.5;
  const frontH = 0.068;
  const rearH = 0.148;
  const deckFrontZ = halfD - 0.048;
  const deckRearZ = -halfD + 0.036;
  const deckFrontY = frontH + 0.008;
  const deckRearY = rearH - 0.004;
  const deckLenZ = deckFrontZ - deckRearZ;
  const deckPitchRad = Math.atan2(deckRearY - deckFrontY, deckLenZ);
  const deckCenterY = (deckFrontY + deckRearY) * 0.5;
  const deckCenterZ = (deckFrontZ + deckRearZ) * 0.5;
  const cheekThick = 0.022;
  const tbarSectionW = 0.165;
  const busSectionW = bodyW - tbarSectionW - 0.064;
  const busCenterX = -tbarSectionW * 0.5 - 0.006;
  const tbarCenterX = halfW - tbarSectionW * 0.5 - 0.024;
  const hoodW = Math.min(bodyW * 0.72, 0.56);
  const hoodH = 0.24;
  const hoodD = 0.034;
  const rFoot = 0.024;
  const rKnob = 0.0145;
  const rBnc = 0.0075;
  const rTbarShaft = 0.007;
  const rTbarHandle = 0.015;

  const L = strictLayout({
    footH,
    bodyW,
    halfW,
    bodyD,
    halfD,
    frontH,
    rearH,
    deckFrontZ,
    deckRearZ,
    deckFrontY,
    deckRearY,
    deckLenZ,
    deckPitchRad,
    deckCenterY,
    deckCenterZ,
    cheekThick,
    tbarSectionW,
    busSectionW,
    busCenterX,
    tbarCenterX,
    hoodW,
    hoodH,
    hoodD,
    rFoot,
    rKnob,
    rBnc,
    rTbarShaft,
    rTbarHandle
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_sw_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.48,
    metalness: 0.16,
    hdrMetalness: 0.42,
    microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_sw_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.58,
    metalness: 0.12,
    hdrMetalness: 0.34,
    microKind: 'panel_lines'
  });
  const matCheek = makeMat('mat_sw_cheek', 'secondary_trim', {
    color: pal.cheek,
    roughness: 0.36,
    metalness: 0.38,
    hdrMetalness: 0.72
  });
  const matMetal = makeMat('mat_sw_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matKnurl = makeMat('mat_sw_knurl', 'metal_hardware', {
    color: '#3A414C',
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.80,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_sw_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matWrist = makeMat('mat_sw_wrist', 'secondary_trim', {
    color: pal.wrist,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matKeyIdle = makeMat('mat_sw_key_idle', 'primary_surface', {
    color: pal.keyIdle,
    roughness: 0.34,
    metalness: 0.04,
    emissive: pal.keyIdle,
    emissiveIntensity: nightMode ? 0.28 : 0.06,
    dayEmissive: pal.keyIdle,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.keyIdle,
    nightEmissiveIntensity: 0.28
  });
  const matKeyKeyer = makeMat('mat_sw_key_keyer', 'emissive_core', {
    color: pal.keyKeyer,
    roughness: 0.28,
    metalness: 0.04,
    emissive: pal.keyKeyer,
    emissiveIntensity: nightMode ? 0.72 : 0.14,
    dayEmissive: pal.keyKeyer,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.keyKeyer,
    nightEmissiveIntensity: 0.72
  });
  const matTallyRed = makeMat('mat_sw_tally_red', 'emissive_core', {
    color: '#FF3B4E',
    roughness: 0.20,
    metalness: 0.04,
    emissive: '#FF2A3C',
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: '#FF2A3C',
    dayEmissiveIntensity: 0.42,
    nightEmissive: '#FF2A3C',
    nightEmissiveIntensity: 1.55
  });
  const matTallyGreen = makeMat('mat_sw_tally_green', 'emissive_core', {
    color: '#2EE66B',
    roughness: 0.20,
    metalness: 0.04,
    emissive: '#22DD5E',
    emissiveIntensity: nightMode ? 1.45 : 0.36,
    dayEmissive: '#22DD5E',
    dayEmissiveIntensity: 0.36,
    nightEmissive: '#22DD5E',
    nightEmissiveIntensity: 1.45
  });
  const matAccentLed = makeMat('mat_sw_accent_led', 'emissive_core', {
    color: accentHex,
    roughness: 0.18,
    metalness: 0.06,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_sw_glass', 'glass_clear', {
    color: '#9AD8F5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const matMnemonicDecal = makeCanvasDecal('mat_sw_mnemonic_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2C3A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
    const labels = [
      'CAM 1', 'CAM 2', 'CAM 3', 'CAM 4',
      'CAM 5', 'CAM 6', 'GFX 1', 'DDR 1',
      'WIDE', 'CRANE', 'BARS', 'BLK'
    ];
    const cols = inputChannels;
    const cellW = (w - 16) / cols;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = cols >= 12 ? 'bold 16px sans-serif' : 'bold 20px sans-serif';
    for (let i = 0; i < cols; i++) {
      const cx = 8 + cellW * (i + 0.5);
      const isPgm = i === 1;
      const isPvw = i === Math.min(3, cols - 1);
      ctx2d.fillStyle = isPgm ? '#3A1118' : isPvw ? '#0F2E1A' : '#131D28';
      ctx2d.fillRect(8 + cellW * i + 3, 10, cellW - 6, h - 20);
      ctx2d.fillStyle = isPgm ? '#FF4757' : isPvw ? '#2EE66B' : '#00E5FF';
      ctx2d.fillRect(8 + cellW * i + 3, h - 16, cellW - 6, 6);
      ctx2d.fillStyle = '#EAF4FF';
      ctx2d.fillText(labels[i] || `IN ${i + 1}`, cx, h * 0.44, cellW - 10);
    }
  }, {
    width: 512,
    height: 96,
    transparent: false,
    roughness: 0.20,
    metalness: 0.05,
    dayEmissive: '#B8ECFF',
    dayEmissiveIntensity: 0.35,
    nightEmissive: '#D6F5FF',
    nightEmissiveIntensity: 0.95
  });

  const matStatusDecal = makeCanvasDecal('mat_sw_status_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253548';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(14, 14, 62, 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ON AIR', 45, 26, 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.textAlign = 'right';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('1080p59.94', w - 14, 26, 130);
    ctx2d.fillStyle = '#E8F2FF';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('TC 01:24:18:09', 14, 62, w - 28);
    const barColors = ['#2EE66B', '#2EE66B', '#2EE66B', '#2EE66B', '#FFCA3A', '#FFCA3A', '#FF3B4E'];
    for (let row = 0; row < 2; row++) {
      for (let b = 0; b < 7; b++) {
        ctx2d.fillStyle = b < (row === 0 ? 6 : 5) ? barColors[b] : '#1A2430';
        ctx2d.fillRect(14 + b * 31, 84 + row * 16, 26, 10);
      }
    }
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.18,
    metalness: 0.05,
    dayEmissive: '#B8E8FF',
    dayEmissiveIntensity: 0.32,
    nightEmissive: '#DCF4FF',
    nightEmissiveIntensity: 0.90
  });

  const matMultiviewDecal = makeCanvasDecal('mat_sw_multiview_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B0F15';
    ctx2d.fillRect(0, 0, w, h);
    const drawTile = (x, y, tw, th, bg, border, label, sub) => {
      ctx2d.fillStyle = bg;
      ctx2d.fillRect(x, y, tw, th);
      ctx2d.strokeStyle = border;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(x + 2, y + 2, tw - 4, th - 4);
      ctx2d.fillStyle = 'rgba(255,255,255,0.14)';
      ctx2d.beginPath();
      ctx2d.arc(x + tw * 0.5, y + th * 0.44, Math.min(tw, th) * 0.18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = 'rgba(8,12,18,0.82)';
      ctx2d.fillRect(x + 6, y + th - 26, tw - 12, 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 13px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(label, x + 12, y + th - 16, tw * 0.55);
      if (sub) {
        ctx2d.fillStyle = border;
        ctx2d.textAlign = 'right';
        ctx2d.fillText(sub, x + tw - 12, y + th - 16, tw * 0.35);
      }
    };
    drawTile(10, 10, 240, 126, '#18283A', '#2EE66B', 'PREVIEW · CAM 4', 'PVW');
    drawTile(262, 10, 240, 126, '#2E1A22', '#FF3B4E', 'PROGRAM · CAM 2', 'PGM');
    const cams = [
      ['CAM 1', '#1D2938', '#4A5D75'],
      ['CAM 2', '#2C1B24', '#FF3B4E'],
      ['CAM 3', '#1E2C2E', '#4A5D75'],
      ['CAM 4', '#172E22', '#2EE66B']
    ];
    for (let i = 0; i < 4; i++) {
      drawTile(10 + i * 124, 146, 118, 98, cams[i][1], cams[i][2], cams[i][0], '');
    }
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.05,
    dayEmissive: '#CFE8FF',
    dayEmissiveIntensity: 0.38,
    nightEmissive: '#E6F5FF',
    nightEmissiveIntensity: 0.92
  });

  const matRearPlateDecal = makeCanvasDecal('mat_sw_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2129';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF7';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY BROADCAST · 12G-SDI SWITCHER', 18, h * 0.36, w - 36);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('100-240V AC 50/60Hz · REF IN · GENLOCK · TALLY', 18, h * 0.70, w - 36);
  }, {
    width: 512,
    height: 96,
    roughness: 0.36,
    metalness: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_graphite;
    const acc = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sw_chassis) matByName.mat_sw_chassis.color.set(p.chassis);
    if (matByName.mat_sw_deck) matByName.mat_sw_deck.color.set(p.deck);
    if (matByName.mat_sw_cheek) matByName.mat_sw_cheek.color.set(p.cheek);
    if (matByName.mat_sw_metal) matByName.mat_sw_metal.color.set(p.metal);
    if (matByName.mat_sw_rubber) matByName.mat_sw_rubber.color.set(p.rubber);
    if (matByName.mat_sw_wrist) matByName.mat_sw_wrist.color.set(p.wrist);
    if (matByName.mat_sw_key_idle) {
      matByName.mat_sw_key_idle.color.set(p.keyIdle);
      setDayEmissive(matByName.mat_sw_key_idle, p.keyIdle, 0.06);
      setNightEmissive(matByName.mat_sw_key_idle, p.keyIdle, 0.28);
    }
    if (matByName.mat_sw_key_keyer) {
      matByName.mat_sw_key_keyer.color.set(p.keyKeyer);
      setDayEmissive(matByName.mat_sw_key_keyer, p.keyKeyer, 0.14);
      setNightEmissive(matByName.mat_sw_key_keyer, p.keyKeyer, 0.72);
    }
    if (matByName.mat_sw_tally_red) {
      setDayEmissive(matByName.mat_sw_tally_red, '#FF2A3C', 0.42);
      setNightEmissive(matByName.mat_sw_tally_red, '#FF2A3C', 1.55);
    }
    if (matByName.mat_sw_tally_green) {
      setDayEmissive(matByName.mat_sw_tally_green, '#22DD5E', 0.36);
      setNightEmissive(matByName.mat_sw_tally_green, '#22DD5E', 1.45);
    }
    if (matByName.mat_sw_accent_led) {
      matByName.mat_sw_accent_led.color.set(acc);
      setDayEmissive(matByName.mat_sw_accent_led, acc, 0.28);
      setNightEmissive(matByName.mat_sw_accent_led, acc, 1.40);
    }
  });

  // 1. Primary Wedge Chassis + Rubber Isolation Feet + Side Cheek Bumpers + Wrist Rest
  const chassisProfile = [
    [-L.halfD, L.footH],
    [L.halfD, L.footH],
    [L.halfD, L.frontH],
    [L.deckFrontZ, L.deckFrontY],
    [L.deckRearZ, L.deckRearY],
    [-L.halfD, L.rearH - 0.012]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisProfile, L.bodyW, 0.010, {
    axis: 'x',
    cornerRadius: 0.012,
    bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('switcher_chassis', chassisGeo, matChassis));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.55],
    [L.rFoot * 0.90, L.footH + 0.008],
    [0, L.footH + 0.008]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.52],
    [L.rFoot * 1.07, L.footH * 0.52],
    [L.rFoot * 1.05, L.footH * 0.88],
    [0, L.footH * 0.88]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.halfW - 0.056);
      const fz = sz * (L.halfD - 0.052);
      const foot = makeMesh(`switcher_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const ring = makeMesh(`switcher_foot_ring_${tag}`, footRingGeo, matMetal);
      ring.position.set(fx, 0, fz);
      animGroup.add(foot, ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const cheekProfile = [
    [-L.halfD - 0.006, L.footH + 0.004],
    [L.halfD + 0.008, L.footH + 0.004],
    [L.halfD + 0.008, L.frontH + 0.006],
    [L.deckFrontZ, L.deckFrontY + 0.008],
    [L.deckRearZ, L.deckRearY + 0.008],
    [-L.halfD - 0.006, L.rearH - 0.006]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.006, {
    axis: 'x',
    cornerRadius: 0.012,
    bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`switcher_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.halfW + L.cheekThick * 0.42), 0, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const wristGeo = makeRoundedBox(L.bodyW - 0.024, 0.024, 0.044, 0.010, 2, smoothVal);
  const wristMesh = markNamedPart(makeMesh('switcher_wrist_rest', wristGeo, matWrist));
  wristMesh.position.set(0, L.frontH + 0.002, L.halfD - 0.018);
  animGroup.add(wristMesh);
  wristGeo.dispose();

  // 2. Sloped Control Deck Frame (Local +Y = Deck Normal, Local +Z = Front/Down-Slope)
  const deckFrame = makeGroup('switcher_deck_frame');
  deckFrame.position.set(0, L.deckCenterY + 0.002, L.deckCenterZ);
  deckFrame.rotation.set(L.deckPitchRad, 0, 0);
  animGroup.add(deckFrame);

  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.036, 0.012, L.deckLenZ - 0.014, 0.006, 2, smoothVal));
  const deckPlate = markNamedPart(makeMesh('switcher_deck_plate', deckPlateGeo, matDeck));
  deckPlate.position.set(0, 0.001, 0);
  deckFrame.add(deckPlate);
  deckPlateGeo.dispose();

  // 2A. Program / Preview / Keyer Bus Matrix + OLED Source Mnemonic Strip
  const busBayGeo = makeRecessedPanel(L.busSectionW, 0.014, L.deckLenZ - 0.038, 0.010, 0.006, 0.003, { upAxis: '+y' });
  const busBay = markNamedPart(makeMesh('switcher_bus_bay', busBayGeo, matChassis));
  busBay.position.set(L.busCenterX, 0.008, 0.002);
  deckFrame.add(busBay);
  busBayGeo.dispose();

  const stripW = L.busSectionW - 0.028;
  const stripBarGeo = makeRoundedBox(stripW, 0.008, 0.032, 0.003, 1, 2.5);
  const stripBar = markNamedPart(makeMesh('switcher_mnemonic_bar', stripBarGeo, matRubber));
  stripBar.position.set(L.busCenterX, 0.013, -0.044);
  deckFrame.add(stripBar);
  stripBarGeo.dispose();

  mountSurfaceDecal('switcher_mnemonic_screen', stripBar, matMnemonicDecal, [stripW - 0.008, 0.024], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: deckFrame
  });

  const btnStepX = (L.busSectionW - 0.036) / inputChannels;
  const btnW = Math.min(0.034, btnStepX * 0.74);
  const btnD = 0.026;
  const keyerBtnD = 0.020;
  const bezelGeo = makeRoundedBox(btnW + 0.005, 0.006, btnD + 0.005, 0.002, 1, 2.5);
  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, 0.012, btnD, 0.004, 1, 2.4));
  const keyerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW * 0.88, 0.010, keyerBtnD, 0.003, 1, 2.4));

  const pgmActiveIdx = 1;
  const pvwActiveIdx = Math.min(3, inputChannels - 1);

  for (let i = 0; i < inputChannels; i++) {
    const bx = L.busCenterX - (L.busSectionW - 0.036) * 0.5 + btnStepX * (i + 0.5);

    const pgmMat = i === pgmActiveIdx ? matTallyRed : matKeyIdle;
    const pgmBez = makeMesh(`btn_pgm_bez_${i + 1}`, bezelGeo, matRubber);
    pgmBez.position.set(bx, 0.011, 0.020);
    const pgmCap = makeMesh(`btn_pgm_${i + 1}`, keyCapGeo, pgmMat);
    pgmCap.position.set(bx, 0.017, 0.020);
    deckFrame.add(pgmBez, pgmCap);

    const pvwMat = i === pvwActiveIdx ? matTallyGreen : matKeyIdle;
    const pvwBez = makeMesh(`btn_pvw_bez_${i + 1}`, bezelGeo, matRubber);
    pvwBez.position.set(bx, 0.011, 0.078);
    const pvwCap = makeMesh(`btn_pvw_${i + 1}`, keyCapGeo, pvwMat);
    pvwCap.position.set(bx, 0.017, 0.078);
    deckFrame.add(pvwBez, pvwCap);

    if (i % 2 === 0 || inputChannels <= 8) {
      const kMat = i === 0 ? matAccentLed : matKeyKeyer;
      const kCap = makeMesh(`btn_aux_${i + 1}`, keyerCapGeo, kMat);
      kCap.position.set(bx, 0.015, -0.092);
      deckFrame.add(kCap);
    }
  }
  bezelGeo.dispose();
  keyCapGeo.dispose();
  keyerCapGeo.dispose();

  // 2B. Upper-Right Status OLED + Rotary Encoders + DVE Joystick
  const statusHousingGeo = makeRoundedBox(L.tbarSectionW - 0.012, 0.012, 0.068, 0.004, 1, 2.5);
  const statusHousing = markNamedPart(makeMesh('switcher_status_oled_frame', statusHousingGeo, matRubber));
  statusHousing.position.set(L.tbarCenterX, 0.011, -0.096);
  deckFrame.add(statusHousing);
  statusHousingGeo.dispose();

  mountSurfaceDecal('switcher_status_oled', statusHousing, matStatusDecal, [L.tbarSectionW - 0.024, 0.054], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: deckFrame
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.12, 0.005],
    [L.rKnob, 0.007],
    [L.rKnob * 0.94, 0.022],
    [L.rKnob * 0.80, 0.025],
    [0, 0.025]
  ], 14);
  const knobCapGeo = makeLatheProfile([
    [0, 0.024],
    [L.rKnob * 0.74, 0.024],
    [L.rKnob * 0.70, 0.027],
    [0, 0.027]
  ], 12);
  for (let k = 0; k < 4; k++) {
    const kx = L.busCenterX - L.busSectionW * 0.42 + k * 0.048;
    const kz = -0.128;
    const knob = makeMesh(`switcher_encoder_${k + 1}`, knobGeo, matKnurl);
    knob.position.set(kx, 0.010, kz);
    const kCap = makeMesh(`switcher_encoder_cap_${k + 1}`, knobCapGeo, k === 0 ? matAccentLed : matMetal);
    kCap.position.set(kx, 0.010, kz);
    deckFrame.add(knob, kCap);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Mini DVE / PTZ Joystick (Macro Asymmetry Accent on Upper-Center Deck)
  const joyX = L.busCenterX + L.busSectionW * 0.38;
  const joyZ = -0.122;
  const joyBootGeo = makeLatheProfile([
    [0, 0],
    [0.022, 0],
    [0.019, 0.008],
    [0.013, 0.016],
    [0.008, 0.022],
    [0, 0.022]
  ], 12);
  const joyBoot = markNamedPart(makeMesh('switcher_dve_joystick_boot', joyBootGeo, matRubber));
  joyBoot.position.set(joyX, 0.010, joyZ);
  const joyShaft = makeStrutBetween('switcher_dve_joystick_shaft', [joyX, 0.020, joyZ], [joyX + 0.004, 0.056, joyZ - 0.003], 0.0045, matMetal, { parent: deckFrame, embed: 0.008 });
  const joyKnob = makeMesh('switcher_dve_joystick_knob', new THREE.SphereGeometry(0.013, 12, 10), matCheek);
  joyKnob.position.set(joyX + 0.004, 0.058, joyZ - 0.003);
  deckFrame.add(joyBoot, joyKnob);
  joyBootGeo.dispose();
  if (joyShaft) joyShaft.castShadow = true;

  // 2C. Articulated Broadcast T-Bar Fader Bay + CUT / AUTO Buttons (lever_pivot)
  const tbarBayGeo = makeRecessedPanel(L.tbarSectionW - 0.012, 0.016, 0.145, 0.012, 0.010, 0.003, { upAxis: '+y' });
  const tbarBay = markNamedPart(makeMesh('switcher_tbar_bay', tbarBayGeo, matMetal));
  tbarBay.position.set(L.tbarCenterX, 0.009, 0.024);
  deckFrame.add(tbarBay);
  tbarBayGeo.dispose();

  const tbarSlotGeo = makeRoundedBox(0.018, 0.006, 0.096, 0.002, 1, 2.5);
  const tbarSlot = makeMesh('switcher_tbar_slot', tbarSlotGeo, matRubber);
  tbarSlot.position.set(L.tbarCenterX + 0.010, 0.011, 0.024);
  deckFrame.add(tbarSlot);
  tbarSlotGeo.dispose();

  const ledSegGeo = makeRoundedBox(0.010, 0.004, 0.007, 0.0015, 1, 2.4);
  const activeSegs = Math.round(tbarPosition * 7);
  for (let s = 0; s < 7; s++) {
    const isLit = s <= activeSegs;
    const ledMat = isLit ? (s >= 5 ? matTallyRed : matAccentLed) : matRubber;
    const seg = makeMesh(`tbar_progress_led_${s + 1}`, ledSegGeo, ledMat, false);
    seg.position.set(L.tbarCenterX - 0.042, 0.016, 0.060 - s * 0.012);
    deckFrame.add(seg);
  }
  ledSegGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', deckFrame, [L.tbarCenterX + 0.010, 0.004, 0.024], {
    role: 'tbar_fader',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: tbarPosition
  }));
  const tbarAngle = (tbarPosition - 0.5) * 1.12;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tbar_offset', { rot: [tbarAngle, 0, 0] });

  const tbarShaftGeo = makeLatheProfile([
    [0, -0.008],
    [L.rTbarShaft * 1.45, -0.008],
    [L.rTbarShaft * 1.25, 0.012],
    [L.rTbarShaft, 0.018],
    [L.rTbarShaft * 0.88, 0.068],
    [0, 0.068]
  ], 12);
  const tbarShaft = markNamedPart(makeMesh('switcher_tbar_shaft', tbarShaftGeo, matMetal));
  leverOffset.add(tbarShaft);
  tbarShaftGeo.dispose();

  const tbarGripGeo = makeLatheProfile([
    [0, -0.044],
    [L.rTbarHandle * 0.85, -0.044],
    [L.rTbarHandle, -0.036],
    [L.rTbarHandle * 1.10, 0],
    [L.rTbarHandle, 0.036],
    [L.rTbarHandle * 0.85, 0.044],
    [0, 0.044]
  ], 14);
  const tbarGrip = markNamedPart(makeMesh('switcher_tbar_handle', tbarGripGeo, matKnurl));
  tbarGrip.rotation.z = -Math.PI * 0.5;
  tbarGrip.position.set(0, 0.072, 0);
  leverOffset.add(tbarGrip);
  tbarGripGeo.dispose();

  const tbarCapGeo = makeLatheProfile([
    [0, 0],
    [L.rTbarHandle * 0.92, 0],
    [L.rTbarHandle * 0.82, 0.008],
    [0, 0.008]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`switcher_tbar_endcap_${sx > 0 ? 'l' : 'r'}`, tbarCapGeo, matMetal);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * 0.043, 0.072, 0);
    leverOffset.add(cap);
  }
  tbarCapGeo.dispose();

  const cutAutoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.014, 0.028, 0.004, 1, 2.5));
  const cutBtn = markNamedPart(makeMesh('switcher_btn_cut', cutAutoGeo, matKeyIdle));
  cutBtn.position.set(L.tbarCenterX - 0.034, 0.016, 0.118);
  const autoBtn = markNamedPart(makeMesh('switcher_btn_auto', cutAutoGeo, matTallyRed));
  autoBtn.position.set(L.tbarCenterX + 0.034, 0.016, 0.118);
  deckFrame.add(cutBtn, autoBtn);
  cutAutoGeo.dispose();

  // 3. Optional Hinged Flip-Up Multiview Monitor Hood (lid_pivot on Rear Rim)
  let hoodOffset = null;
  if (hasMultiviewHood) {
    const hingeY = L.rearH - 0.006;
    const hingeZ = -L.halfD + 0.022;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 10] },
      defaultOpenRatio: 0.85
    }));
    const hoodTiltRad = -0.14 + (tbarPosition - 0.5) * 0.08;
    hoodOffset = makeOffsetGroup(lidPivot, 'hood_tilt_offset', { rot: [hoodTiltRad, 0, 0] });

    const knuckleGeo = makeLatheProfile([
      [0, -0.018],
      [0.014, -0.018],
      [0.014, 0.018],
      [0, 0.018]
    ], 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hx = sx * (L.hoodW * 0.34);
      const knuckle = makeMesh(`hood_hinge_knuckle_${tag}`, knuckleGeo, matMetal);
      knuckle.rotation.z = -Math.PI * 0.5;
      knuckle.position.set(hx, 0, 0);
      animGroup.add(knuckle);

      makeStrutBetween(`hood_arm_${tag}`, [hx, -0.004, 0], [hx, 0.034, 0.004], 0.010, matMetal, {
        parent: hoodOffset,
        embed: 0.010
      });
    }
    knuckleGeo.dispose();

    const monFrameGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.020, 0.014, 0.006, { upAxis: '+z' });
    const monFrame = markNamedPart(makeMesh('switcher_multiview_frame', monFrameGeo, matChassis));
    monFrame.position.set(0, 0.026 + L.hoodH * 0.5, 0.004);
    hoodOffset.add(monFrame);
    monFrameGeo.dispose();

    const screenBackGeo = makeRoundedBox(L.hoodW - 0.042, L.hoodH - 0.042, 0.008, 0.002, 1, 2.5);
    const screenBack = makeMesh('switcher_multiview_panel', screenBackGeo, matRubber);
    screenBack.position.set(0, 0.026 + L.hoodH * 0.5, 0.009);
    hoodOffset.add(screenBack);
    screenBackGeo.dispose();

    mountSurfaceDecal('switcher_multiview_screen', screenBack, matMultiviewDecal, [L.hoodW - 0.046, L.hoodH - 0.046], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: hoodOffset
    });

    const glassGeo = makeRoundedBox(L.hoodW - 0.042, L.hoodH - 0.042, 0.003, 0.002, 1, 2.5);
    const glassMesh = makeMesh('switcher_multiview_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, 0.026 + L.hoodH * 0.5, 0.019);
    hoodOffset.add(glassMesh);
    glassGeo.dispose();

    const visorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.012, 0.012, 0.068, 0.004, 1, 2.6));
    const visorTop = markNamedPart(makeMesh('switcher_sun_hood_top', visorTopGeo, matCheek));
    visorTop.position.set(0, 0.026 + L.hoodH + 0.004, 0.024);
    hoodOffset.add(visorTop);
    visorTopGeo.dispose();

    const tallyBarGeo = makeRoundedBox(L.hoodW * 0.38, 0.010, 0.012, 0.004, 1, 2.4);
    const tallyBar = markNamedPart(makeMesh('switcher_tally_bar', tallyBarGeo, matTallyRed, false));
    tallyBar.position.set(0, 0.026 + L.hoodH + 0.013, 0.050);
    hoodOffset.add(tallyBar);
    tallyBarGeo.dispose();

    // Rear monitor ribs so back_34 looks engineered
    const rearRibGeo = makeRoundedBox(L.hoodW * 0.62, 0.008, 0.010, 0.002, 1, 2.4);
    for (let r = 0; r < 3; r++) {
      const rib = makeMesh(`hood_rear_vent_${r + 1}`, rearRibGeo, matDeck);
      rib.position.set(0, 0.075 + r * 0.048, -L.hoodD * 0.5 - 0.001);
      hoodOffset.add(rib);
    }
    rearRibGeo.dispose();
  }

  // 4. Rear Broadcast I/O Bulkhead (-Z Face: SDI BNC Jacks, XLR, AC Power, Vents & Spec Plate)
  const rearBayW = L.bodyW - 0.056;
  const rearBayH = L.rearH - L.footH - 0.032;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.020, 0.012, 0.010, 0.004, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('switcher_rear_io_bay', rearBayGeo, matDeck));
  rearBay.position.set(0, L.footH + rearBayH * 0.5 + 0.012, -L.halfD - 0.002);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const bncGeo = makeLatheProfile([
    [0, 0],
    [L.rBnc * 1.25, 0],
    [L.rBnc * 1.25, 0.006],
    [L.rBnc, 0.008],
    [L.rBnc, 0.020],
    [L.rBnc * 0.72, 0.022],
    [0, 0.022]
  ], 10);
  const sdiSpanW = rearBayW * 0.58;
  const sdiStepX = sdiSpanW / inputChannels;
  for (let i = 0; i < inputChannels; i++) {
    const bx = -rearBayW * 0.44 + sdiStepX * (i + 0.5);
    const bnc = makeMesh(`rear_sdi_bnc_${i + 1}`, bncGeo, matMetal);
    bnc.rotation.x = -Math.PI * 0.5;
    bnc.position.set(bx, L.footH + 0.048, -L.halfD - 0.002);
    animGroup.add(bnc);
  }
  bncGeo.dispose();

  const xlrGeo = makeLatheProfile([
    [0, 0],
    [0.013, 0],
    [0.013, 0.009],
    [0.010, 0.011],
    [0, 0.011]
  ], 12);
  for (let a = 0; a < 2; a++) {
    const xlr = makeMesh(`rear_xlr_in_${a + 1}`, xlrGeo, matKnurl);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set(rearBayW * 0.22 + a * 0.036, L.footH + 0.050, -L.halfD - 0.002);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const acInletGeo = makeRecessedPanel(0.042, 0.030, 0.014, 0.005, 0.008, 0.002, { upAxis: '-z' });
  const acInlet = markNamedPart(makeMesh('rear_ac_inlet', acInletGeo, matRubber));
  acInlet.position.set(rearBayW * 0.40, L.footH + 0.050, -L.halfD - 0.003);
  const powerSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.014, 0.020, 0.010, 0.002, 1, 2.4), matTallyRed, false);
  powerSwitch.position.set(rearBayW * 0.40 + 0.032, L.footH + 0.050, -L.halfD - 0.008);
  animGroup.add(acInlet, powerSwitch);
  acInletGeo.dispose();

  mountSurfaceDecal('switcher_rear_spec_plate', rearBay, matRearPlateDecal, [rearBayW * 0.52, 0.024], {
    face: '-z',
    offsetUV: [-rearBayW * 0.14, rearBayH * 0.26],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [-L.halfW + 0.10, L.rearH, -L.halfD + 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + 0.052, -L.halfD - 0.024], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.halfW + L.cheekThick + 0.004, L.frontH + 0.024, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_switcher_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasMultiviewHood && hoodOffset) {
    addAutoCollider(hoodOffset, {
      name: 'col_switcher_hood',
      type: 'box',
      parentNode: hoodOffset,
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