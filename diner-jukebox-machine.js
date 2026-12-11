// Asset: diner_jukebox_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Classic 1950s vinyl-chibi diner jukebox with neon arch tubes, spinning 45 RPM turntable, and hinged speaker service door.
// Rig: hinge_mechanism (door_l_pivot + autonomous turntable_pivot) | Align: bottom-only

export const meta = {
  id: 'diner_jukebox_machine',
  name: 'Diner Jukebox Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_prop',
    'openable_service_door',
    'night_illuminated',
    'customizable_colorway'
  ],
  sceneTags: ['diner', 'jukebox', 'retro', 'music', 'vinyl', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the jukebox arch for small diner figurines or trophies',
    interior_socket: 'Inside lower service cavity for spare 45 RPM records or coin box',
    slot_1: 'Front coin-slot and song-selector console point for character interaction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_chrome',
      options: ['cherry_chrome', 'mint_diner', 'midnight_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    hasSidePilasters: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cherry Diner Jukebox',
      values: { colorway: 'cherry_chrome', accentColor: '', cabinetWidth: 0.86, hasSidePilasters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Tabletop',
      values: { colorway: 'mint_diner', accentColor: '', cabinetWidth: 0.72, hasSidePilasters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Service-Open Jukebox',
      values: { colorway: 'cherry_chrome', accentColor: '#FF3B6B', cabinetWidth: 1.04, hasSidePilasters: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'midnight_walnut', accentColor: '#00E5FF', cabinetWidth: 0.88, hasSidePilasters: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Mint Service',
      values: { colorway: 'mint_diner', accentColor: '#FF9E2C', cabinetWidth: 0.96, hasSidePilasters: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_diner_neon_sign',
    'chrome_diner_barstool',
    'vintage_payphone_booth',
    'vinyl_record_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_chrome', 'mint_diner', 'midnight_walnut'], 'cherry_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 1.04, 0.86);
  const hasSidePilasters = options.hasSidePilasters !== undefined ? Boolean(options.hasSidePilasters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSidePilasters, openAmount, nightMode, scale: scaleVal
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
    cherry_chrome: {
      wood: '#9E2A2B',
      trim: '#F5EAD6',
      grille: '#6E2024',
      chrome: '#C8D2DC',
      iron: '#2E343D',
      neon: '#FF3B6B',
      warm: '#FF9E2C',
      btnA: '#D93B3B',
      btnB: '#FFF4DC'
    },
    mint_diner: {
      wood: '#4FA392',
      trim: '#FFF7E8',
      grille: '#2E6258',
      chrome: '#CDD6E0',
      iron: '#333A42',
      neon: '#00E5FF',
      warm: '#FFB84D',
      btnA: '#FF6B6B',
      btnB: '#FFF7E8'
    },
    midnight_walnut: {
      wood: '#5E3A24',
      trim: '#E5CFA8',
      grille: '#3A2318',
      chrome: '#C4B59A',
      iron: '#262B33',
      neon: '#00E5FF',
      warm: '#FF9E2C',
      btnA: '#E85D4A',
      btnB: '#F2E2C4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_chrome;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.54 * S;
  const plinthH = 0.08 * S;
  const lowerH = 0.68 * S;
  const consoleH = 0.24 * S;
  const lowerTopY = plinthH + lowerH;
  const archBaseY = lowerTopY + consoleH;
  const rArch = cabW * 0.47;
  const archBackD = cabD * 0.52;
  const doorW = cabW - 0.13 * S;
  const doorH = lowerH - 0.12 * S;
  const doorCenterY = plinthH + lowerH * 0.5;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = cabD * 0.5 + 0.006 * S;
  const rPlatter = Math.min(0.145 * S, cabW * 0.185);
  const rRecord = rPlatter * 0.90;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, cabW, cabD, plinthH, lowerH, consoleH, lowerTopY, archBaseY,
    rArch, archBackD, doorW, doorH, doorCenterY, doorHingeX, doorHingeZ,
    rPlatter, rRecord, smooth, hasSidePilasters
  });

  const matWood = makeMat('mat_jukebox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.52, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_jukebox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.05
  });
  const matGrille = makeMat('mat_jukebox_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matChrome = makeMat('mat_jukebox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_jukebox_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matVinyl = makeMat('mat_jukebox_vinyl', 'primary_surface', {
    color: '#1C1E24', roughness: 0.28, metalness: 0.08
  });
  const matBtnA = makeMat('mat_jukebox_btn_a', 'cloth_accent', {
    color: pal.btnA, roughness: 0.38, metalness: 0.06
  });
  const matBtnB = makeMat('mat_jukebox_btn_b', 'secondary_trim', {
    color: pal.btnB, roughness: 0.40, metalness: 0.04
  });
  const matGlass = makeMat('mat_jukebox_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_jukebox_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.08,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarmGlow = makeMat('mat_jukebox_warm_glow', 'emissive_core', {
    color: pal.warm, roughness: 0.18, metalness: 0.08,
    emissive: pal.warm, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pal.warm, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.warm, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_chrome;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_jukebox_wood) matByName.mat_jukebox_wood.color.set(p.wood);
    if (matByName.mat_jukebox_trim) matByName.mat_jukebox_trim.color.set(p.trim);
    if (matByName.mat_jukebox_grille) matByName.mat_jukebox_grille.color.set(p.grille);
    if (matByName.mat_jukebox_chrome) matByName.mat_jukebox_chrome.color.set(p.chrome);
    if (matByName.mat_jukebox_iron) matByName.mat_jukebox_iron.color.set(p.iron);
    if (matByName.mat_jukebox_btn_a) matByName.mat_jukebox_btn_a.color.set(p.btnA);
    if (matByName.mat_jukebox_btn_b) matByName.mat_jukebox_btn_b.color.set(p.btnB);
    if (matByName.mat_jukebox_neon) {
      matByName.mat_jukebox_neon.color.set(nHex);
      setDayEmissive(matByName.mat_jukebox_neon, nHex, 0.28);
      setNightEmissive(matByName.mat_jukebox_neon, nHex, 1.55);
    }
    if (matByName.mat_jukebox_warm_glow) {
      matByName.mat_jukebox_warm_glow.color.set(p.warm);
      setDayEmissive(matByName.mat_jukebox_warm_glow, p.warm, 0.22);
      setNightEmissive(matByName.mat_jukebox_warm_glow, p.warm, 1.35);
    }
  });

  // 1. Base Plinth & Chrome Kickband
  const plinthGeo = makeRoundedBox(L.cabW + 0.04 * S, L.plinthH, L.cabD + 0.04 * S, 0.016 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('jukebox_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, 0.022 * S, L.cabD + 0.052 * S, 0.008 * S, 1, 2.8));
  const kickTrim = makeMesh('jukebox_kick_trim', kickTrimGeo, matChrome);
  kickTrim.position.set(0, L.plinthH - 0.014 * S, 0);
  animGroup.add(kickTrim);
  kickTrimGeo.dispose();

  // 2. Lower Cabinet with True Recessed Service Cavity (+Z)
  const lowerGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.062 * S, 0.22 * S, 0.020 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('jukebox_lower_cabinet', lowerGeo, matWood));
  lowerMesh.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Internal Service Bay Details (Shelf, Vacuum Tubes, Vinyl Sleeves, Coin Box)
  const innerShelfGeo = makeRoundedBox(L.doorW - 0.04 * S, 0.022 * S, 0.18 * S, 0.006 * S, 1, 2.6);
  const innerShelf = makeMesh('jukebox_inner_shelf', innerShelfGeo, matIron);
  innerShelf.position.set(0, L.plinthH + L.lowerH * 0.46, L.cabD * 0.5 - 0.12 * S);
  animGroup.add(innerShelf);
  innerShelfGeo.dispose();

  const ampChassisGeo = makeRoundedBox(L.doorW * 0.62, 0.045 * S, 0.13 * S, 0.008 * S, 1, 2.8);
  const ampChassis = makeMesh('jukebox_amp_chassis', ampChassisGeo, matChrome);
  ampChassis.position.set(-L.doorW * 0.12, L.plinthH + L.lowerH * 0.46 + 0.032 * S, L.cabD * 0.5 - 0.12 * S);
  animGroup.add(ampChassis);
  ampChassisGeo.dispose();

  const tubeGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.017 * S, 0.065 * S], [0.012 * S, 0.088 * S], [0, 0.095 * S]
  ], 10);
  for (let i = 0; i < 3; i++) {
    const tx = -L.doorW * 0.28 + i * (L.doorW * 0.16);
    const tube = makeMesh(`jukebox_vacuum_tube_${i + 1}`, tubeGeo, matWarmGlow, false);
    tube.position.set(tx, L.plinthH + L.lowerH * 0.46 + 0.052 * S, L.cabD * 0.5 - 0.12 * S);
    animGroup.add(tube);
  }
  tubeGeo.dispose();

  const coinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.34, 0.15 * S, 0.14 * S, 0.010 * S, 1, 2.8));
  const coinBox = makeMesh('jukebox_coin_vault', coinBoxGeo, matIron);
  coinBox.position.set(L.doorW * 0.22, L.plinthH + 0.14 * S, L.cabD * 0.5 - 0.12 * S);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  const sleeveGeo = makeRoundedBox(0.014 * S, 0.18 * S, 0.15 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const sleeveMat = i % 2 === 0 ? matBtnA : matTrim;
    const sleeve = makeMesh(`jukebox_vinyl_sleeve_${i + 1}`, sleeveGeo, sleeveMat);
    sleeve.position.set(-L.doorW * 0.32 + i * 0.026 * S, L.plinthH + 0.155 * S, L.cabD * 0.5 - 0.12 * S);
    sleeve.rotation.z = (i - 2) * 0.04;
    animGroup.add(sleeve);
  }
  sleeveGeo.dispose();

  // 3. Hinged Front Speaker Service Door (door_l_pivot)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, 0.036 * S, 0.038 * S, 0.016 * S, 0.009 * S, { upAxis: '+z' });
  const doorFrame = markNamedPart(makeMesh('jukebox_service_door', doorFrameGeo, matChrome));
  doorFrame.position.set(L.doorW * 0.5, 0, 0);
  doorLOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const grilleClothGeo = makeRoundedBox(L.doorW - 0.08 * S, L.doorH - 0.08 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const grilleCloth = makeMesh('jukebox_speaker_cloth', grilleClothGeo, matGrille);
  grilleCloth.position.set(L.doorW * 0.5, 0, 0.006 * S);
  doorLOffset.add(grilleCloth);
  grilleClothGeo.dispose();

  // Speaker Grille Horizontal Chrome Ribs & Center V-Chevron Badge
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.09 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ry = -L.doorH * 0.34 + i * (L.doorH * 0.68 / 5);
    const rib = makeMesh(`jukebox_grille_rib_${i + 1}`, ribGeo, matChrome);
    rib.position.set(L.doorW * 0.5, ry, 0.018 * S);
    doorLOffset.add(rib);
  }
  ribGeo.dispose();

  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0.045 * S], [0, -0.025 * S], [0.12 * S, 0.045 * S],
    [0.12 * S, 0.015 * S], [0, -0.055 * S], [-0.12 * S, 0.015 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const chevronMesh = makeMesh('jukebox_grille_chevron', chevronGeo, matChrome);
  chevronMesh.position.set(L.doorW * 0.5, 0.02 * S, 0.028 * S);
  doorLOffset.add(chevronMesh);
  chevronGeo.dispose();

  const doorBadgeGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.028 * S, 0.016 * S], [0, 0.018 * S]
  ], 14);
  const doorBadge = makeMesh('jukebox_grille_medallion', doorBadgeGeo, matWarmGlow, false);
  doorBadge.rotation.x = Math.PI * 0.5;
  doorBadge.position.set(L.doorW * 0.5, 0.035 * S, 0.028 * S);
  doorLOffset.add(doorBadge);
  doorBadgeGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.085 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const doorHandle = makeMesh('jukebox_door_handle', handleGeo, matChrome);
  doorHandle.position.set(L.doorW - 0.026 * S, 0.02 * S, 0.024 * S);
  doorLOffset.add(doorHandle);
  handleGeo.dispose();

  // 4. Mid Control Console & Song-Title Selector Deck
  const consoleGeo = makeRoundedBox(L.cabW + 0.02 * S, L.consoleH, L.cabD + 0.04 * S, 0.022 * S, 2, L.smooth);
  const consoleMesh = markNamedPart(makeMesh('jukebox_control_console', consoleGeo, matWood));
  consoleMesh.position.set(0, L.lowerTopY + L.consoleH * 0.5, 0.016 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleBezelGeo = makeRecessedPanel(L.cabW * 0.84, L.consoleH * 0.56, 0.034 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const consoleBezel = makeMesh('jukebox_selector_bezel', consoleBezelGeo, matChrome);
  consoleBezel.position.set(-0.04 * S, L.lowerTopY + L.consoleH * 0.62, L.cabD * 0.5 + 0.036 * S);
  animGroup.add(consoleBezel);
  consoleBezelGeo.dispose();

  const matTitlesDecal = makeCanvasDecal('mat_jukebox_titles_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cols = 3;
    const rows = 2;
    const cellW = (w - 28) / cols;
    const cellH = (h - 24) / rows;
    const songs = [
      'A1 ROCK AROUND', 'B1 BLUE SUEDE', 'C1 JOHNNY B.',
      'A2 TWIST SHOUT', 'B2 DREAM LOVER', 'C2 GREAT BALLS'
    ];
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = 14 + c * cellW;
        const y = 12 + r * cellH;
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#FFE6D4' : '#E2F5F0';
        ctx2d.fillRect(x + 4, y + 4, cellW - 8, cellH - 8);
        ctx2d.strokeStyle = '#2E343D';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(x + 4, y + 4, cellW - 8, cellH - 8);
        ctx2d.fillStyle = '#1E242B';
        ctx2d.fillText(songs[r * cols + c], x + cellW * 0.5, y + cellH * 0.5, cellW - 18);
      }
    }
  }, {
    width: 512, height: 128, roughness: 0.25, metalness: 0.05, transparent: false,
    dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF2D6', nightEmissiveIntensity: 0.85
  });

  const titleScreenGeo = makeRoundedBox(L.cabW * 0.78, L.consoleH * 0.44, 0.008 * S, 0.002 * S, 1, 2.2);
  const titleScreen = makeMesh('jukebox_title_strip', titleScreenGeo, matTrim);
  titleScreen.position.set(-0.04 * S, L.lowerTopY + L.consoleH * 0.62, L.cabD * 0.5 + 0.042 * S);
  animGroup.add(titleScreen);
  titleScreenGeo.dispose();

  mountSurfaceDecal('jukebox_title_decal', titleScreen, matTitlesDecal, [L.cabW * 0.76, L.consoleH * 0.40], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Selector Button Bank & Chrome Coin Slot
  const btnGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6);
  const btnCount = 8;
  const btnSpan = L.cabW * 0.64;
  for (let i = 0; i < btnCount; i++) {
    const bx = -0.04 * S - btnSpan * 0.5 + (i / (btnCount - 1)) * btnSpan;
    const btn = makeMesh(`jukebox_selector_btn_${i + 1}`, btnGeo, i < 4 ? matBtnA : matBtnB);
    btn.position.set(bx, L.lowerTopY + L.consoleH * 0.22, L.cabD * 0.5 + 0.042 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.13 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const coinPlate = markNamedPart(makeMesh('jukebox_coin_slot_plate', coinPlateGeo, matChrome));
  coinPlate.position.set(L.cabW * 0.41, L.lowerTopY + L.consoleH * 0.46, L.cabD * 0.5 + 0.040 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const coinSlitGeo = makeRoundedBox(0.008 * S, 0.038 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const coinSlit = makeMesh('jukebox_coin_slit', coinSlitGeo, matIron);
  coinSlit.position.set(L.cabW * 0.41, L.lowerTopY + L.consoleH * 0.56, L.cabD * 0.5 + 0.052 * S);
  animGroup.add(coinSlit);
  coinSlitGeo.dispose();

  // 5. Upper Arched Display Bay (Back Shell, Marquee Backdrop, Turntable, Tonearm, Curved Glass)
  const archPts = [];
  const archSegs = 20;
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    archPts.push([Math.cos(a) * L.rArch, Math.sin(a) * L.rArch]);
  }
  archPts.push([-L.rArch, -0.02 * S], [L.rArch, -0.02 * S]);

  const archBackGeo = makeBeveledExtrude(archPts, L.archBackD, 0.020 * S, { axis: 'z', bevelSegments: 2 });
  const archBackMesh = markNamedPart(makeMesh('jukebox_arch_back', archBackGeo, matWood));
  archBackMesh.position.set(0, L.archBaseY, -L.cabD * 0.5 + L.archBackD * 0.5 + 0.02 * S);
  animGroup.add(archBackMesh);
  archBackGeo.dispose();

  // Upper Stage Deck
  const stageDeckGeo = makeRoundedBox(L.rArch * 1.88, 0.032 * S, L.cabD * 0.52, 0.010 * S, 1, 2.4);
  const stageDeck = makeMesh('jukebox_stage_deck', stageDeckGeo, matTrim);
  stageDeck.position.set(0, L.archBaseY + 0.016 * S, 0.04 * S);
  animGroup.add(stageDeck);
  stageDeckGeo.dispose();

  // Backlit Marquee Graphic Panel inside Arch
  const matMarqueeDecal = makeCanvasDecal('mat_jukebox_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#2B142C');
    grad.addColorStop(0.55, '#591B3A');
    grad.addColorStop(1, '#1E1624');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Equalizer bars
    const barCount = 12;
    for (let i = 0; i < barCount; i++) {
      const bh = 30 + ((i * 37) % 75);
      const bx = 42 + i * 36;
      ctx2d.fillStyle = i % 2 === 0 ? '#00E5FF' : '#FF3B6B';
      ctx2d.fillRect(bx, h - 30 - bh, 22, bh);
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI 45 RPM', w * 0.5, 62, w - 56);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('DINER STEREO CLASSIC', w * 0.5, 106, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFD08A', nightEmissiveIntensity: 0.95
  });

  const marqueeBoardGeo = makeRoundedBox(L.rArch * 1.48, L.rArch * 0.66, 0.014 * S, 0.004 * S, 1, 2.2);
  const marqueeBoard = makeMesh('jukebox_marquee_panel', marqueeBoardGeo, matIron);
  marqueeBoard.position.set(0, L.archBaseY + L.rArch * 0.50, 0.025 * S);
  animGroup.add(marqueeBoard);
  marqueeBoardGeo.dispose();

  mountSurfaceDecal('jukebox_marquee_decal', marqueeBoard, matMarqueeDecal, [L.rArch * 1.42, L.rArch * 0.60], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Autonomous Rotary Turntable (45 RPM Vinyl Platter)
  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [-0.04 * S, L.archBaseY + 0.048 * S, 0.11 * S], {
    role: 'rotary_turntable',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rPlatter * 0.85, -0.014 * S], [L.rPlatter, -0.004 * S],
    [L.rPlatter, 0.010 * S], [L.rPlatter * 0.96, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const platterMesh = makeMesh('jukebox_turntable_platter', platterGeo, matChrome);
  turntablePivot.add(platterMesh);
  platterGeo.dispose();

  const vinylGeo = makeLatheProfile([
    [0, 0.014 * S], [L.rRecord, 0.014 * S], [L.rRecord, 0.021 * S], [0, 0.021 * S]
  ], 22);
  const vinylMesh = makeMesh('jukebox_vinyl_record', vinylGeo, matVinyl);
  turntablePivot.add(vinylMesh);
  vinylGeo.dispose();

  const labelGeo = makeLatheProfile([
    [0, 0.021 * S], [L.rRecord * 0.36, 0.021 * S], [L.rRecord * 0.36, 0.025 * S], [0, 0.025 * S]
  ], 16);
  const labelMesh = makeMesh('jukebox_vinyl_label', labelGeo, matBtnA);
  turntablePivot.add(labelMesh);
  labelGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0.024 * S], [0.008 * S, 0.024 * S], [0.006 * S, 0.046 * S], [0, 0.050 * S]
  ], 10);
  const spindleMesh = makeMesh('jukebox_vinyl_spindle', spindleGeo, matChrome);
  turntablePivot.add(spindleMesh);
  spindleGeo.dispose();

  // Tonearm Assembly next to Turntable
  const toneBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.042 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const toneBase = makeMesh('jukebox_tonearm_base', toneBaseGeo, matChrome);
  toneBase.position.set(L.rPlatter + 0.04 * S, L.archBaseY + 0.030 * S, 0.09 * S);
  animGroup.add(toneBase);
  toneBaseGeo.dispose();

  const toneArmGeo = makeTaperedTube([
    [L.rPlatter + 0.04 * S, L.archBaseY + 0.078 * S, 0.09 * S],
    [L.rPlatter * 0.72, L.archBaseY + 0.084 * S, 0.14 * S],
    [L.rPlatter * 0.30, L.archBaseY + 0.074 * S, 0.16 * S]
  ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 8);
  const toneArm = makeMesh('jukebox_tonearm_wand', toneArmGeo, matChrome);
  animGroup.add(toneArm);
  toneArmGeo.dispose();

  const headshellGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  const headshell = makeMesh('jukebox_tonearm_cartridge', headshellGeo, matBtnA);
  headshell.position.set(L.rPlatter * 0.25, L.archBaseY + 0.072 * S, 0.162 * S);
  headshell.rotation.y = 0.42;
  animGroup.add(headshell);
  headshellGeo.dispose();

  // Curved Front Glass Window Panel
  const glassArchPts = [];
  const rGlass = L.rArch * 0.86;
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI;
    glassArchPts.push([Math.cos(a) * rGlass, Math.sin(a) * rGlass]);
  }
  glassArchPts.push([-rGlass, 0], [rGlass, 0]);
  const glassGeo = makeBeveledExtrude(glassArchPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const glassMesh = markNamedPart(makeMesh('jukebox_glass_window', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.archBaseY + 0.010 * S, L.cabD * 0.5 - 0.028 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Iconic Neon Arch Bubble-Tubes & Chrome Clamping Collars
  const outerTubePts = [];
  const innerChromePts = [];
  const archZFront = L.cabD * 0.5 - 0.014 * S;
  const rOuterNeon = L.rArch + 0.012 * S;
  const rInnerChrome = L.rArch * 0.89;
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI;
    outerTubePts.push([Math.cos(a) * rOuterNeon, L.archBaseY + Math.sin(a) * rOuterNeon, archZFront]);
    innerChromePts.push([Math.cos(a) * rInnerChrome, L.archBaseY + Math.sin(a) * rInnerChrome, archZFront + 0.008 * S]);
  }
  const outerNeonGeo = makeTaperedTube(outerTubePts, 0.026 * S, 24, 10);
  const outerNeonMesh = markNamedPart(makeMesh('jukebox_neon_arch_tube', outerNeonGeo, matNeon, false));
  animGroup.add(outerNeonMesh);
  outerNeonGeo.dispose();

  const innerBezelGeo = makeTaperedTube(innerChromePts, 0.016 * S, 24, 10);
  const innerBezelMesh = makeMesh('jukebox_chrome_arch_bezel', innerBezelGeo, matChrome);
  animGroup.add(innerBezelMesh);
  innerBezelGeo.dispose();

  // Chunky Chrome Arch Collars
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  for (const [ci, deg] of [20, 55, 90, 125, 160].entries()) {
    const rad = (deg * Math.PI) / 180;
    const collar = makeMesh(`jukebox_arch_collar_${ci + 1}`, collarGeo, matChrome);
    collar.position.set(Math.cos(rad) * rOuterNeon, L.archBaseY + Math.sin(rad) * rOuterNeon, archZFront);
    collar.rotation.z = rad - Math.PI * 0.5;
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 7. Conditional Structure Knob: Side Neon Pilasters + Top Crown Crest Fin
  if (L.hasSidePilasters) {
    const pilasterH = L.lowerH + L.consoleH - 0.04 * S;
    const pilasterCapGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.046 * S, 0.025 * S], [0.032 * S, 0.060 * S], [0, 0.072 * S]
    ], 12);
    const finRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.cabW * 0.5 + 0.022 * S);
      const pz = L.cabD * 0.5 - 0.055 * S;

      const pilasterTubeGeo = makeTaperedTube([
        [px, L.plinthH + 0.05 * S, pz],
        [px, L.plinthH + 0.05 * S + pilasterH, pz]
      ], 0.030 * S, 8, 10);
      const pilasterTube = markNamedPart(makeMesh(`jukebox_side_pilaster_${sideTag}`, pilasterTubeGeo, matWarmGlow, false));
      animGroup.add(pilasterTube);
      pilasterTubeGeo.dispose();

      const topCap = makeMesh(`jukebox_pilaster_topcap_${sideTag}`, pilasterCapGeo, matChrome);
      topCap.position.set(px, L.plinthH + 0.045 * S + pilasterH, pz);
      animGroup.add(topCap);

      const botCap = makeMesh(`jukebox_pilaster_botcap_${sideTag}`, pilasterCapGeo, matChrome);
      botCap.rotation.x = Math.PI;
      botCap.position.set(px, L.plinthH + 0.055 * S, pz);
      animGroup.add(botCap);

      for (let r = 0; r < 3; r++) {
        const ry = L.plinthH + 0.18 * S + r * (pilasterH * 0.30);
        const fin = makeMesh(`jukebox_pilaster_fin_${sideTag}_${r + 1}`, finRibGeo, matChrome);
        fin.position.set(px + sx * 0.012 * S, ry, pz - 0.012 * S);
        animGroup.add(fin);
      }
    }
    pilasterCapGeo.dispose();
    finRibGeo.dispose();

    // Retro Crown Crest Fin on Top Apex
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.14 * S, 0], [-0.09 * S, 0.068 * S], [0, 0.092 * S], [0.09 * S, 0.068 * S], [0.14 * S, 0]
    ], 0.048 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const crestMesh = markNamedPart(makeMesh('jukebox_crown_crest', crestGeo, matChrome));
    crestMesh.position.set(0, L.archBaseY + L.rArch + 0.016 * S, archZFront - 0.03 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const crestJewelGeo = makeRoundedBox(0.08 * S, 0.032 * S, 0.022 * S, 0.008 * S, 1, 2.6);
    const crestJewel = makeMesh('jukebox_crown_jewel', crestJewelGeo, matNeon, false);
    crestJewel.position.set(0, L.archBaseY + L.rArch + 0.054 * S, archZFront - 0.004 * S);
    animGroup.add(crestJewel);
    crestJewelGeo.dispose();
  }

  // 8. Back-3/4 Polish: Rear Cooling Louvers, Power Box, Coiled Cord & Serial Spec Plate
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.72, L.lowerH * 0.62, 0.028 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('jukebox_rear_vent_panel', rearPanelGeo, matIron);
  rearPanel.position.set(0, L.plinthH + L.lowerH * 0.54, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.62, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`jukebox_rear_louver_${i + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.plinthH + L.lowerH * 0.36 + i * 0.082 * S, -L.cabD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  const powerBox = makeMesh('jukebox_rear_power_box', powerBoxGeo, matIron);
  powerBox.position.set(-L.cabW * 0.26, L.plinthH + 0.11 * S, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.cabW * 0.26, L.plinthH + 0.075 * S, -L.cabD * 0.5 - 0.022 * S],
    [-L.cabW * 0.20, L.plinthH + 0.035 * S, -L.cabD * 0.5 - 0.042 * S],
    [-L.cabW * 0.12, L.plinthH + 0.055 * S, -L.cabD * 0.5 - 0.034 * S],
    [-L.cabW * 0.06, L.plinthH + 0.025 * S, -L.cabD * 0.5 - 0.022 * S]
  ], 0.009 * S, 12, 8);
  const cordMesh = makeMesh('jukebox_power_cord', cordGeo, matVinyl);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matBackPlate = makeCanvasDecal('mat_jukebox_backplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EAD6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 1015 HI-FI', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('115V AC • 60HZ • 45 RPM', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

  mountSurfaceDecal('jukebox_serial_plate', consoleMesh, matBackPlate, [0.24 * S, 0.11 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 9. Standard Sockets & Analytical Colliders
  const topSocketY = L.archBaseY + L.rArch + (L.hasSidePilasters ? 0.11 * S : 0.03 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.lowerH * 0.34, L.cabD * 0.5 - 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.41, L.lowerTopY + L.consoleH * 0.50, L.cabD * 0.5 + 0.07 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_jukebox_body',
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