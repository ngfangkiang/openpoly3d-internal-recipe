// Asset: retro_street_payphone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_street_payphone',
  name: 'Retro Street Payphone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_fixture', 'openable_flap', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['retro', 'payphone', 'telephone', 'kiosk', 'street', 'prop', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Directory shelf or coin tray ledge for coins, notes, or small props',
    top_stack: 'Top center of the kiosk canopy or phone crown for pigeons, signs, or props',
    slot_1: 'Coin return bay interior for collectible coins or glowing quest tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'vintage_red', 'cyber_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasAcousticHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDirectoryShelf: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', hasAcousticHood: true, hasDirectoryShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Post Payphone',
      values: { colorway: 'vintage_red', accentColor: '', hasAcousticHood: false, hasDirectoryShelf: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vintage Booth',
      values: { colorway: 'vintage_red', accentColor: '', hasAcousticHood: true, hasDirectoryShelf: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Payphone',
      values: { colorway: 'cyber_amber', accentColor: '#00E5FF', hasAcousticHood: true, hasDirectoryShelf: false, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Pedestal Directory',
      values: { colorway: 'metro_blue', accentColor: '#FF9E2C', hasAcousticHood: false, hasDirectoryShelf: true, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_vending_machine',
    'street_mailbox_post',
    'vintage_parking_meter',
    'neon_corner_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'vintage_red', 'cyber_amber'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasAcousticHood = options.hasAcousticHood !== undefined ? Boolean(options.hasAcousticHood) : true;
  const hasDirectoryShelf = options.hasDirectoryShelf !== undefined ? Boolean(options.hasDirectoryShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasAcousticHood, hasDirectoryShelf, openAmount, nightMode, scale: scaleVal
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
    metro_blue:  { body: '#2F6FD6', dark: '#343C48', chrome: '#C4CFD9', plinth: '#7A828E', brass: '#D4A24C', book: '#E8B931', glow: '#FFF2CC', signBg: '#1E468C' },
    vintage_red: { body: '#C93B4B', dark: '#3A383C', chrome: '#C9D1D8', plinth: '#7D8086', brass: '#D9A74A', book: '#E6A93B', glow: '#FFCC66', signBg: '#8A2130' },
    cyber_amber: { body: '#D97B29', dark: '#2C333F', chrome: '#B8C4D0', plinth: '#666E7A', brass: '#E2B659', book: '#3B8C5A', glow: '#00E5FF', signBg: '#252B36' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.64 * S;
  const plinthH = 0.08 * S;
  const plinthD = 0.56 * S;
  const flangeH = 0.035 * S;
  const postW = 0.14 * S;
  const postD = 0.14 * S;
  const postZ = -0.10 * S;
  const postH = (hasAcousticHood ? 1.82 : 1.56) * S;

  const phoneW = 0.32 * S;
  const phoneH = 0.54 * S;
  const phoneD = 0.19 * S;
  const phoneCenterY = 1.34 * S;
  const phoneCenterZ = postZ + postD * 0.5 + phoneD * 0.5 - 0.012 * S;
  const phoneFrontZ = phoneCenterZ + phoneD * 0.5;

  const hoodW = 0.68 * S;
  const hoodH = 0.96 * S;
  const hoodD = 0.52 * S;
  const hoodWallT = 0.036 * S;
  const hoodBotY = 1.04 * S;
  const hoodTopY = hoodBotY + hoodH;
  const hoodCenterZ = postZ + 0.14 * S;
  const marqueeH = 0.17 * S;

  const shelfY = 0.92 * S;
  const shelfW = 0.44 * S;
  const shelfD = 0.28 * S;
  const shelfZ = postZ + postD * 0.5 + shelfD * 0.5 - 0.010 * S;

  const coinBayW = 0.105 * S;
  const coinBayH = 0.115 * S;
  const coinBayD = 0.048 * S;
  const coinBayX = 0.068 * S;
  const coinBayY = phoneCenterY - 0.148 * S;
  const coinFlapHingeX = coinBayX - coinBayW * 0.44;
  const coinFlapHingeZ = phoneFrontZ + 0.016 * S;

  const leverPivotX = -0.072 * S;
  const leverPivotY = phoneCenterY - 0.135 * S;
  const leverPivotZ = phoneFrontZ + 0.014 * S;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD, flangeH,
    postW, postD, postZ, postH,
    phoneW, phoneH, phoneD, phoneCenterY, phoneCenterZ, phoneFrontZ,
    hoodW, hoodH, hoodD, hoodWallT, hoodBotY, hoodTopY, hoodCenterZ, marqueeH,
    shelfY, shelfW, shelfD, shelfZ,
    coinBayW, coinBayH, coinBayD, coinBayX, coinBayY, coinFlapHingeX, coinFlapHingeZ,
    leverPivotX, leverPivotY, leverPivotZ,
    hasAcousticHood, hasDirectoryShelf
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const wPreset = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matBody = makeMat('mat_payphone_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, weathering: wPreset
  });
  const matDark = makeMat('mat_payphone_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.58, metalness: 0.26, hdrMetalness: 0.62,
    microTexture: true, microKind: 'panel_lines', weathering: wPreset
  });
  const matChrome = makeMat('mat_payphone_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_payphone_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_payphone_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: wPreset
  });
  const matBook = makeMat('mat_payphone_book', 'cloth_accent', {
    color: pal.book, roughness: 0.78, metalness: 0.02
  });
  const matPages = makeMat('mat_payphone_pages', 'wood_natural', {
    color: '#F4EBD6', roughness: 0.84, metalness: 0.01
  });
  const matGlass = makeMat('mat_payphone_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_payphone_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_payphone_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 144, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_payphone_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(24, 24, w - 48, 86);
    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCAL CALL 25c', w * 0.5, 52, w - 68);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('DIAL 0 FOR OPERATOR', w * 0.5, 86, w - 68);

    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    const cols = 3;
    const rows = 4;
    const startX = 48;
    const startY = 138;
    const cellW = (w - 96) / cols;
    const cellH = (h - 164) / rows;
    for (let i = 0; i < labels.length; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const bx = startX + c * cellW + 8;
      const by = startY + r * cellH + 8;
      const bw = cellW - 16;
      const bh = cellH - 16;
      ctx2d.fillStyle = '#D6DEE6';
      ctx2d.fillRect(bx, by, bw, bh);
      ctx2d.strokeStyle = '#525964';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(bx, by, bw, bh);
      ctx2d.fillStyle = '#1B2028';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText(labels[i], bx + bw * 0.5, by + bh * 0.53, bw - 10);
    }
  }, {
    width: 320, height: 420, roughness: 0.30, metalness: 0.18, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matBookDecal = makeCanvasDecal('mat_payphone_book_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO DIRECTORY', w * 0.5, 28, w - 24);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('YELLOW', w * 0.5, h * 0.48, w - 32);
    ctx2d.fillText('PAGES', w * 0.5, h * 0.68, w - 32);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 66, w - 28, h - 80);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_payphone_body) matByName.mat_payphone_body.color.set(p.body);
    if (matByName.mat_payphone_dark) matByName.mat_payphone_dark.color.set(p.dark);
    if (matByName.mat_payphone_chrome) matByName.mat_payphone_chrome.color.set(p.chrome);
    if (matByName.mat_payphone_brass) matByName.mat_payphone_brass.color.set(p.brass);
    if (matByName.mat_payphone_plinth) matByName.mat_payphone_plinth.color.set(p.plinth);
    if (matByName.mat_payphone_book) matByName.mat_payphone_book.color.set(p.book);
    if (matByName.mat_payphone_glow) {
      matByName.mat_payphone_glow.color.set(gHex);
      setDayEmissive(matByName.mat_payphone_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_payphone_glow, gHex, 1.45);
    }
    if (matByName.mat_payphone_marquee_decal) {
      setDayEmissive(matByName.mat_payphone_marquee_decal, gHex, 0.10);
      setNightEmissive(matByName.mat_payphone_marquee_decal, gHex, 1.05);
    }
    if (matByName.mat_payphone_keypad_decal) {
      setDayEmissive(matByName.mat_payphone_keypad_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_payphone_keypad_decal, gHex, 0.55);
    }
  });

  // 1. Concrete Sidewalk Plinth, Steel Base Flange & Pedestal Column
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth, 0.94);
  const plinthMesh = markNamedPart(makeMesh('payphone_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.14 * S, L.flangeH, L.postD + 0.14 * S, 0.010 * S, 1, 2.5));
  const flangeMesh = markNamedPart(makeMesh('payphone_base_flange', flangeGeo, matDark));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, L.postZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  for (const [bIdx, bx, bz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
    const bolt = makeMesh(`payphone_anchor_bolt_${bIdx}`, boltGeo, matChrome);
    bolt.position.set(bx * (L.postW * 0.5 + 0.038 * S), L.plinthH + L.flangeH - 0.002 * S, L.postZ + bz * (L.postD * 0.5 + 0.038 * S));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.020 * S, 2, smooth, 0.96);
  const postMesh = markNamedPart(makeMesh('payphone_pedestal_post', postGeo, matDark));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5 - 0.010 * S, L.postZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  // Rear Service Conduit & Junction Box (Back 3/4 Polish)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.055 * S, 0.010 * S, 1, 2.5));
  const jboxMesh = markNamedPart(makeMesh('payphone_rear_junction_box', jboxGeo, matDark));
  jboxMesh.position.set(0, 0.58 * S, L.postZ - L.postD * 0.5 - 0.018 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.plinthH - 0.010 * S, L.postZ - L.postD * 0.5 - 0.022 * S],
    [0, 0.54 * S, L.postZ - L.postD * 0.5 - 0.022 * S],
    [0, 1.24 * S, L.postZ - L.postD * 0.5 - 0.022 * S],
    [0, 1.30 * S, L.postZ - L.postD * 0.5 + 0.015 * S]
  ], 0.016 * S, 16, 8);
  const conduitMesh = makeMesh('payphone_rear_conduit', conduitGeo, matChrome);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 2. Main Payphone Chassis, Recessed Faceplate, Coin Slot & Status LED
  const chassisGeo = makeRoundedBox(L.phoneW, L.phoneH, L.phoneD, 0.024 * S, 2, smooth, 0.98);
  const chassisMesh = markNamedPart(makeMesh('payphone_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.phoneCenterY, L.phoneCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const crownBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.phoneW + 0.016 * S, 0.056 * S, L.phoneD + 0.018 * S, 0.014 * S, 1, 2.4));
  const crownBezel = makeMesh('payphone_chassis_crown', crownBezelGeo, matChrome);
  crownBezel.position.set(0, L.phoneCenterY + L.phoneH * 0.5 - 0.018 * S, L.phoneCenterZ + 0.004 * S);
  animGroup.add(crownBezel);
  crownBezelGeo.dispose();

  // Chrome Upper Faceplate (proud of chassis front with clean Z step)
  const faceW = L.phoneW * 0.80;
  const faceH = L.phoneH * 0.56;
  const faceD = 0.026 * S;
  const faceGeo = makeRecessedPanel(faceW, faceH, faceD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const faceMesh = markNamedPart(makeMesh('payphone_faceplate', faceGeo, matChrome));
  faceMesh.position.set(0, L.phoneCenterY + 0.072 * S, L.phoneFrontZ + 0.006 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  mountSurfaceDecal('payphone_keypad_panel', faceMesh, matKeypadDecal, [faceW - 0.040 * S, faceH - 0.040 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Coin Entry Housing & Slot (Upper Right)
  const coinEntryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const coinEntry = markNamedPart(makeMesh('payphone_coin_entry', coinEntryGeo, matChrome));
  coinEntry.position.set(L.phoneW * 0.31, L.phoneCenterY + L.phoneH * 0.34, L.phoneFrontZ + 0.010 * S);
  animGroup.add(coinEntry);
  coinEntryGeo.dispose();

  const coinSlotLipGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const coinSlotLip = makeMesh('payphone_coin_slot_lip', coinSlotLipGeo, matDark);
  coinSlotLip.position.set(L.phoneW * 0.31, L.phoneCenterY + L.phoneH * 0.34, L.phoneFrontZ + 0.024 * S);
  animGroup.add(coinSlotLip);
  coinSlotLipGeo.dispose();

  // Status Indicator LED (Upper Left)
  const ledBezelGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 10);
  const ledBezel = makeMesh('payphone_status_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(-L.phoneW * 0.32, L.phoneCenterY + L.phoneH * 0.34, L.phoneFrontZ + 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('payphone_status_led', ledLensGeo, matGlow, false));
  ledLens.position.set(-L.phoneW * 0.32, L.phoneCenterY + L.phoneH * 0.34, L.phoneFrontZ + 0.016 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Lower Vault Plate
  const vaultGeo = makeRoundedBox(L.phoneW * 0.84, L.phoneH * 0.30, 0.022 * S, 0.010 * S, 1, 2.5);
  const vaultMesh = makeMesh('payphone_coin_vault', vaultGeo, matDark);
  vaultMesh.position.set(0, L.phoneCenterY - 0.148 * S, L.phoneFrontZ + 0.004 * S);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  // 3. Recessed Coin-Return Bay + Hinged Door Flap (door_l_pivot) + Brass Coin
  const coinBayGeo = makeRecessedPanel(L.coinBayW, L.coinBayH, L.coinBayD, 0.014 * S, 0.032 * S, 0.006 * S, { upAxis: '+z' });
  const coinBayMesh = markNamedPart(makeMesh('payphone_coin_bay', coinBayGeo, matChrome));
  coinBayMesh.position.set(L.coinBayX, L.coinBayY, L.phoneFrontZ + 0.014 * S);
  animGroup.add(coinBayMesh);
  coinBayGeo.dispose();

  const coinGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.005 * S, 14);
  const coinMesh = markNamedPart(makeMesh('payphone_return_coin', coinGeo, matBrass));
  coinMesh.position.set(L.coinBayX + 0.006 * S, L.coinBayY - L.coinBayH * 0.28, L.phoneFrontZ + 0.016 * S);
  coinMesh.rotation.set(0.15, 0.4, 0.22);
  animGroup.add(coinMesh);
  coinGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.coinFlapHingeX, L.coinBayY, L.coinFlapHingeZ], {
    role: 'coin_return_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.28, 0] });

  const flapW = L.coinBayW * 0.84;
  const flapH = L.coinBayH * 0.78;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.014 * S, 0.005 * S, 1, 2.5));
  const flapMesh = markNamedPart(makeMesh('payphone_coin_flap', flapGeo, matChrome));
  flapMesh.position.set(flapW * 0.5, 0, 0.018 * S);
  doorLOffset.add(flapMesh);
  flapGeo.dispose();

  const flapTabGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const flapTab = makeMesh('payphone_coin_flap_tab', flapTabGeo, matBrass);
  flapTab.position.set(flapW - 0.016 * S, 0, 0.026 * S);
  doorLOffset.add(flapTab);
  flapTabGeo.dispose();

  // 4. Hinged Coin-Release Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'coin_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.68, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.022 * S, 10);
  const leverHub = makeMesh('payphone_lever_hub', leverHubGeo, matChrome);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.022 * S, 0.007 * S, 1, 2.4));
  const leverArm = markNamedPart(makeMesh('payphone_coin_lever', leverArmGeo, matBody));
  leverArm.position.set(0, -0.024 * S, 0.018 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const leverKnob = makeMesh('payphone_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(0, -0.056 * S, 0.024 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 5. Left Cradle Fork, Sculpted Vintage Handset & Armoured Cord
  const cradleX = -L.phoneW * 0.5 - 0.032 * S;
  const cradleY = L.phoneCenterY + 0.095 * S;
  const cradleZ = L.phoneCenterZ + 0.022 * S;

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.056 * S, 0.010 * S, 1, 2.5));
  const cradleBase = markNamedPart(makeMesh('payphone_cradle_bracket', cradleBaseGeo, matChrome));
  cradleBase.position.set(-L.phoneW * 0.5 - 0.014 * S, cradleY, cradleZ);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const prongGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const [pIdx, pz] of [[1, -0.020 * S], [2, 0.020 * S]]) {
    const prong = makeMesh(`payphone_cradle_prong_${pIdx}`, prongGeo, matChrome);
    prong.position.set(cradleX - 0.012 * S, cradleY + 0.020 * S, cradleZ + pz);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const handsetX = cradleX - 0.024 * S;
  const handleGeo = makeTaperedTube([
    [handsetX, cradleY + 0.095 * S, cradleZ],
    [handsetX - 0.016 * S, cradleY + 0.020 * S, cradleZ],
    [handsetX - 0.018 * S, cradleY - 0.065 * S, cradleZ],
    [handsetX, cradleY - 0.145 * S, cradleZ]
  ], [0.022 * S, 0.019 * S, 0.019 * S, 0.022 * S], 14, 10);
  const handsetMesh = markNamedPart(makeMesh('payphone_handset_handle', handleGeo, matDark));
  animGroup.add(handsetMesh);
  handleGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.022 * S, -0.024 * S],
    [0.036 * S, 0.004 * S],
    [0.038 * S, 0.022 * S],
    [0.032 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  for (const [cName, cy] of [['payphone_handset_earpiece', cradleY + 0.105 * S], ['payphone_handset_mouthpiece', cradleY - 0.155 * S]]) {
    const cup = markNamedPart(makeMesh(cName, cupGeo, matDark));
    cup.rotation.z = -Math.PI * 0.5;
    cup.position.set(handsetX + 0.012 * S, cy, cradleZ);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  const cordGeo = makeTaperedTube([
    [handsetX, cradleY - 0.155 * S, cradleZ],
    [handsetX - 0.008 * S, cradleY - 0.285 * S, cradleZ + 0.018 * S],
    [handsetX + 0.036 * S, cradleY - 0.365 * S, cradleZ + 0.026 * S],
    [-L.phoneW * 0.32, L.phoneCenterY - L.phoneH * 0.46, L.phoneCenterZ + 0.015 * S]
  ], 0.012 * S, 20, 8);
  const cordMesh = markNamedPart(makeMesh('payphone_armoured_cord', cordGeo, matChrome));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 6. Optional Acoustic Hood Canopy, Side Glass Panels & Illuminated Marquee
  if (hasAcousticHood) {
    const hoodBackGeo = makeRoundedBox(L.hoodW, L.hoodH, L.hoodWallT, 0.014 * S, 2, smooth);
    const hoodBack = markNamedPart(makeMesh('payphone_hood_back', hoodBackGeo, matBody));
    hoodBack.position.set(0, L.hoodBotY + L.hoodH * 0.5, L.hoodCenterZ - L.hoodD * 0.5 + L.hoodWallT * 0.5);
    animGroup.add(hoodBack);
    hoodBackGeo.dispose();

    // Rear acoustic ribs for back_34 depth
    const ribGeo = makeRoundedBox(L.hoodW - 0.08 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rib = makeMesh(`payphone_hood_back_rib_${rIdx + 1}`, ribGeo, matChrome);
      rib.position.set(0, L.hoodBotY + (0.24 + rIdx * 0.24) * S, L.hoodCenterZ - L.hoodD * 0.5 - 0.004 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const hoodRoofGeo = makeRoundedBox(L.hoodW + 0.020 * S, 0.052 * S, L.hoodD + 0.020 * S, 0.016 * S, 2, smooth);
    const hoodRoof = markNamedPart(makeMesh('payphone_hood_roof', hoodRoofGeo, matBody));
    hoodRoof.position.set(0, L.hoodTopY - 0.018 * S, L.hoodCenterZ);
    animGroup.add(hoodRoof);
    hoodRoofGeo.dispose();

    // Overhead booth downlight lens
    const downlightGeo = new THREE.CylinderGeometry(0.095 * S, 0.085 * S, 0.022 * S, 16);
    const downlight = markNamedPart(makeMesh('payphone_booth_downlight', downlightGeo, matGlow, false));
    downlight.position.set(0, L.hoodTopY - 0.044 * S, L.hoodCenterZ + 0.04 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();

    // Tapered Side Wings with Recessed Glass Panels
    const wingShape = [
      [-L.hoodD * 0.5, -L.hoodH * 0.5],
      [L.hoodD * 0.24, -L.hoodH * 0.5],
      [L.hoodD * 0.5, L.hoodH * 0.05],
      [L.hoodD * 0.5, L.hoodH * 0.5],
      [-L.hoodD * 0.5, L.hoodH * 0.5]
    ];
    const wingGeo = makeBeveledExtrude(wingShape, L.hoodWallT, 0.008 * S, {
      axis: 'x', cornerRadius: 0.026 * S, bevelSegments: 1
    });
    const winFrameGeo = makeRoundedBox(L.hoodWallT + 0.012 * S, 0.44 * S, 0.26 * S, 0.010 * S, 1, 2.4);
    const winGlassGeo = makeRoundedBox(0.012 * S, 0.39 * S, 0.21 * S, 0.004 * S, 1, 2.5);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const wingX = sx * (L.hoodW * 0.5 - L.hoodWallT * 0.5);
      const wing = markNamedPart(makeMesh(`payphone_hood_wing_${sTag}`, wingGeo, matBody));
      wing.position.set(wingX, L.hoodBotY + L.hoodH * 0.5, L.hoodCenterZ);
      animGroup.add(wing);

      const frame = makeMesh(`payphone_side_frame_${sTag}`, winFrameGeo, matChrome);
      frame.position.set(wingX, L.hoodBotY + L.hoodH * 0.56, L.hoodCenterZ + 0.045 * S);
      animGroup.add(frame);

      const glass = makeMesh(`payphone_side_glass_${sTag}`, winGlassGeo, matGlass, false);
      glass.position.set(wingX + sx * 0.014 * S, L.hoodBotY + L.hoodH * 0.56, L.hoodCenterZ + 0.045 * S);
      animGroup.add(glass);
    }
    wingGeo.dispose();
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    // Top Illuminated "TELEPHONE" Marquee Lightbox
    const mqW = L.hoodW - 0.024 * S;
    const mqD = L.hoodD - 0.024 * S;
    const mqY = L.hoodTopY + L.marqueeH * 0.5 - 0.008 * S;
    const marqueeGeo = makeRoundedBox(mqW, L.marqueeH, mqD, 0.016 * S, 2, smooth);
    const marqueeMesh = markNamedPart(makeMesh('payphone_marquee_box', marqueeGeo, matDark));
    marqueeMesh.position.set(0, mqY, L.hoodCenterZ);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    mountSurfaceDecal('payphone_marquee_front', marqueeMesh, matMarqueeDecal, [mqW - 0.044 * S, L.marqueeH - 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('payphone_marquee_back', marqueeMesh, matMarqueeDecal, [mqW - 0.044 * S, L.marqueeH - 0.036 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(mqW + 0.032 * S, 0.032 * S, mqD + 0.032 * S, 0.010 * S, 1, 2.5));
    const roofCap = markNamedPart(makeMesh('payphone_marquee_cap', roofCapGeo, matChrome));
    roofCap.position.set(0, L.hoodTopY + L.marqueeH + 0.002 * S, L.hoodCenterZ);
    animGroup.add(roofCap);
    roofCapGeo.dispose();

    // Asymmetric Top-Down Antenna / Rain Finial
    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.022 * S, 0.026 * S],
      [0.010 * S, 0.048 * S],
      [0.006 * S, 0.135 * S],
      [0.014 * S, 0.152 * S],
      [0, 0.165 * S]
    ], 10);
    const finial = makeMesh('payphone_roof_finial', finialGeo, matChrome);
    finial.position.set(mqW * 0.34, L.hoodTopY + L.marqueeH + 0.012 * S, L.hoodCenterZ - mqD * 0.28);
    animGroup.add(finial);
    finialGeo.dispose();
  } else {
    // Compact Post Top Cap when Acoustic Hood is Disabled
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, 0.042 * S, L.postD + 0.044 * S, 0.012 * S, 1, 2.5));
    const capMesh = markNamedPart(makeMesh('payphone_post_cap', capGeo, matChrome));
    capMesh.position.set(0, L.plinthH + L.postH - 0.004 * S, L.postZ);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 7. Optional Stainless Directory Shelf & Tethered Yellow Pages Book
  if (hasDirectoryShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.032 * S, L.shelfD, 0.010 * S, 1, 2.5));
    const shelfMesh = markNamedPart(makeMesh('payphone_directory_shelf', shelfGeo, matChrome));
    shelfMesh.position.set(0, L.shelfY, L.shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const lipGeo = makeRoundedBox(L.shelfW - 0.020 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    const lipMesh = makeMesh('payphone_shelf_lip', lipGeo, matDark);
    lipMesh.position.set(0, L.shelfY + 0.018 * S, L.shelfZ + L.shelfD * 0.5 - 0.010 * S);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    for (const [stIdx, sx] of [[1, -1], [2, 1]]) {
      makeStrutBetween(
        `payphone_shelf_strut_${stIdx}`,
        [sx * (L.postW * 0.36), L.shelfY - 0.21 * S, L.postZ + L.postD * 0.42],
        [sx * (L.shelfW * 0.34), L.shelfY - 0.006 * S, L.shelfZ + L.shelfD * 0.24],
        0.013 * S,
        matDark,
        { embed: 0.016 * S, parent: animGroup }
      );
    }

    const bookW = 0.20 * S;
    const bookH = 0.044 * S;
    const bookD = 0.22 * S;
    const bookTiltY = (rand() - 0.5) * 0.14 - 0.08;
    const bookGeo = makeRoundedBox(bookW, bookH, bookD, 0.006 * S, 1, 2.4);
    const bookMesh = markNamedPart(makeMesh('payphone_directory_book', bookGeo, matBook));
    bookMesh.position.set(-0.045 * S, L.shelfY + 0.014 * S + bookH * 0.5, L.shelfZ + 0.004 * S);
    bookMesh.rotation.y = bookTiltY;
    animGroup.add(bookMesh);
    bookGeo.dispose();

    const pagesGeo = makeRoundedBox(bookW - 0.012 * S, bookH - 0.010 * S, bookD - 0.012 * S, 0.003 * S, 1, 2.5);
    const pagesMesh = makeMesh('payphone_directory_pages', pagesGeo, matPages);
    pagesMesh.position.set(-0.041 * S, L.shelfY + 0.014 * S + bookH * 0.5, L.shelfZ + 0.007 * S);
    pagesMesh.rotation.y = bookTiltY;
    animGroup.add(pagesMesh);
    pagesGeo.dispose();

    mountSurfaceDecal('payphone_book_cover_decal', bookMesh, matBookDecal, [bookW - 0.020 * S, bookD - 0.020 * S], {
      face: '+y',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const chainGeo = makeTaperedTube([
      [-0.045 * S - bookW * 0.45, L.shelfY + 0.036 * S, L.shelfZ - bookD * 0.35],
      [-L.shelfW * 0.38, L.shelfY + 0.055 * S, L.shelfZ - L.shelfD * 0.38],
      [-L.postW * 0.45, L.shelfY + 0.095 * S, L.postZ + L.postD * 0.42]
    ], 0.006 * S, 12, 6);
    const chainMesh = makeMesh('payphone_directory_tether', chainGeo, matChrome);
    animGroup.add(chainMesh);
    chainGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket(
    'interior_socket',
    animGroup,
    [0.08 * S, hasDirectoryShelf ? L.shelfY + 0.016 * S : L.phoneCenterY - L.phoneH * 0.5 - 0.02 * S, hasDirectoryShelf ? L.shelfZ : L.phoneFrontZ],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small', 'vfx_status'] }
  );
  addSocket(
    'top_stack',
    animGroup,
    [0, hasAcousticHood ? L.hoodTopY + L.marqueeH + 0.018 * S : L.plinthH + L.postH + 0.018 * S, hasAcousticHood ? L.hoodCenterZ : L.postZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'slot_1',
    animGroup,
    [L.coinBayX, L.coinBayY - 0.025 * S, L.phoneFrontZ + 0.018 * S],
    [0, 0, 0],
    { accepts: ['pickup', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_payphone_kiosk',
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