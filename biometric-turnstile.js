// Asset: biometric_turnstile | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Dual-pedestal biometric speed-gate turnstile with hinged acrylic wings, fingerprint/NFC pads, and optional facial-scan tower & overhead arch.

export const meta = {
  id: 'biometric_turnstile',
  name: 'Biometric Turnstile',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_gate', 'biometric_scanner', 'customizable_colorway'],
  sceneTags: ['security', 'turnstile', 'biometric', 'scifi', 'office', 'access_control', 'gate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of left pedestal for badge trays, sanitizers, or small signage',
    interior_socket: 'Center of passage lane floor for scan projection VFX or floor markers',
    slot_1: 'Rear deck of right pedestal for external security beacon or RFID module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'obsidian_cyber', 'clinical_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    hasFaceScannerTower: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOverheadArch: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Biometric Gate',
      values: {
        colorway: 'brushed_steel',
        accentColor: '',
        laneWidth: 0.68,
        hasFaceScannerTower: true,
        hasOverheadArch: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Card Gate',
      values: {
        colorway: 'clinical_white',
        accentColor: '',
        laneWidth: 0.55,
        hasFaceScannerTower: false,
        hasOverheadArch: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'ADA High-Security Portal',
      values: {
        colorway: 'obsidian_cyber',
        accentColor: '#00E5FF',
        laneWidth: 0.95,
        hasFaceScannerTower: true,
        hasOverheadArch: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Patrol Checkpoint',
      values: {
        colorway: 'obsidian_cyber',
        accentColor: '#00E5FF',
        laneWidth: 0.75,
        hasFaceScannerTower: true,
        hasOverheadArch: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Transit Archway',
      values: {
        colorway: 'clinical_white',
        accentColor: '#3FB950',
        laneWidth: 0.85,
        hasFaceScannerTower: false,
        hasOverheadArch: true,
        openAmount: 1.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'security_badge_kiosk',
    'retractable_stanchion_barrier',
    'wall_mounted_biometric_keypad',
    'overhead_security_dome_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'obsidian_cyber', 'clinical_white'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 0.55, 0.95, 0.68);
  const hasFaceScannerTower = options.hasFaceScannerTower !== undefined ? Boolean(options.hasFaceScannerTower) : true;
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, laneWidth, hasFaceScannerTower, hasOverheadArch, openAmount, nightMode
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
    brushed_steel: {
      body: '#B8C4D0',
      trim: '#363D47',
      deck: '#1E232B',
      metal: '#CED8E2',
      floor: '#464E59',
      glass: '#8FD3F4',
      glowLocked: '#FF4D5A',
      glowOpen: '#00E5FF'
    },
    obsidian_cyber: {
      body: '#323844',
      trim: '#1D2129',
      deck: '#141820',
      metal: '#8A96A8',
      floor: '#2A2F38',
      glass: '#6CC4F0',
      glowLocked: '#FF3B6B',
      glowOpen: '#00E5FF'
    },
    clinical_white: {
      body: '#E8EEF4',
      trim: '#4D5866',
      deck: '#222832',
      metal: '#B8C4D0',
      floor: '#5A6370',
      glass: '#9EE0FA',
      glowLocked: '#FF9E2C',
      glowOpen: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const defaultStatusHex = openAmount >= 0.2 ? pal.glowOpen : pal.glowLocked;
  const glowHex = resolveHex(accentColor, defaultStatusHex);

  const pedW = 0.24;
  const pedH = 0.90;
  const pedL = 1.24;
  const plinthH = 0.068;
  const topDeckH = 0.028;
  const floorH = 0.018;
  const pedCenterX = laneWidth * 0.5 + pedW * 0.5;
  const pedCenterY = plinthH + pedH * 0.5 - 0.004;
  const topDeckY = plinthH + pedH + topDeckH - 0.006;
  const wingH = 0.64;
  const wingCenterY = plinthH + 0.54;
  const wingPivotX = laneWidth * 0.5 - 0.014;
  const wingW = Math.max(0.20, wingPivotX - 0.018);
  const archTopY = topDeckY + 1.18;
  const rSpindle = 0.022;
  const rBolt = 0.011;
  const rNfc = 0.062;
  const rLens = 0.014;
  const rArchTube = 0.026;
  const smoothBody = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    laneWidth, pedW, pedH, pedL, plinthH, topDeckH, floorH,
    pedCenterX, pedCenterY, topDeckY, wingH, wingCenterY, wingPivotX, wingW,
    archTopY, rSpindle, rBolt, rNfc, rLens, rArchTube, smoothBody,
    hasFaceScannerTower, hasOverheadArch
  });

  const matBody = makeMat('mat_turnstile_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.28,
    metalness: 0.52,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_turnstile_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDeck = makeMat('mat_turnstile_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.16,
    metalness: 0.14
  });
  const matMetal = makeMat('mat_turnstile_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matFloor = makeMat('mat_turnstile_floor', 'stone_mineral', {
    color: pal.floor,
    roughness: 0.84,
    metalness: 0.08,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_turnstile_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_turnstile_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBioPadDecal = makeCanvasDecal('mat_turnstile_biopad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    for (let i = 1; i <= 5; i++) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.44, i * 12, i * 16, 0, Math.PI * 0.15, Math.PI * 1.85);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIOMETRIC', w * 0.5, h * 0.86, w - 36);
  }, {
    width: 256,
    height: 256,
    roughness: 0.18,
    metalness: 0.10,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matNfcDecal = makeCanvasDecal('mat_turnstile_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EE0FA';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let r = 24; r <= 72; r += 24) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.5, r, -Math.PI * 0.32, Math.PI * 0.32);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NFC', w * 0.5, h * 0.84, w * 0.65);
  }, {
    width: 256,
    height: 256,
    roughness: 0.22,
    metalness: 0.12,
    clipCircle: true,
    dayEmissive: '#4DC4FF',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#4DC4FF',
    nightEmissiveIntensity: 0.72
  });

  const matFaceHudDecal = makeCanvasDecal('mat_turnstile_face_hud', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.35)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.42, w * 0.21, h * 0.24, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.42);
    ctx2d.lineTo(w * 0.76, h * 0.42);
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.68);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    const bx0 = w * 0.22, bx1 = w * 0.78, by0 = h * 0.16, by1 = h * 0.68, corner = 34;
    for (const [cx, cy, dx, dy] of [
      [bx0, by0, 1, 1], [bx1, by0, -1, 1], [bx0, by1, 1, -1], [bx1, by1, -1, -1]
    ]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + dx * corner, cy);
      ctx2d.lineTo(cx, cy);
      ctx2d.lineTo(cx, cy + dy * corner);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(openAmount >= 0.2 ? 'ACCESS GRANTED' : 'FACE ID READY', w * 0.5, h * 0.80, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('LANE 01 · SEC-LEVEL 3', w * 0.5, h * 0.89, w - 64);
  }, {
    width: 512,
    height: 512,
    roughness: 0.14,
    metalness: 0.08,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matArchSignDecal = makeCanvasDecal('mat_turnstile_arch_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(58, h * 0.28);
    ctx2d.lineTo(94, h * 0.50);
    ctx2d.lineTo(58, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F0F8FF';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIOMETRIC LANE 01', w * 0.56, h * 0.62, w - 130);
  }, {
    width: 512,
    height: 128,
    roughness: 0.18,
    metalness: 0.10,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const isOpen = Number(applied.openAmount || 0) >= 0.2;
    const gHex = rHex(applied.accentColor, isOpen ? p.glowOpen : p.glowLocked);
    if (matByName.mat_turnstile_body) matByName.mat_turnstile_body.color.set(p.body);
    if (matByName.mat_turnstile_trim) matByName.mat_turnstile_trim.color.set(p.trim);
    if (matByName.mat_turnstile_deck) matByName.mat_turnstile_deck.color.set(p.deck);
    if (matByName.mat_turnstile_metal) matByName.mat_turnstile_metal.color.set(p.metal);
    if (matByName.mat_turnstile_floor) matByName.mat_turnstile_floor.color.set(p.floor);
    if (matByName.mat_turnstile_glass) matByName.mat_turnstile_glass.color.set(p.glass);
    if (matByName.mat_turnstile_glow) {
      matByName.mat_turnstile_glow.color.set(gHex);
      setDayEmissive(matByName.mat_turnstile_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_turnstile_glow, gHex, 1.45);
    }
    if (matByName.mat_turnstile_biopad_decal) {
      setDayEmissive(matByName.mat_turnstile_biopad_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_turnstile_biopad_decal, gHex, 0.95);
    }
    if (matByName.mat_turnstile_face_hud) {
      setDayEmissive(matByName.mat_turnstile_face_hud, gHex, 0.30);
      setNightEmissive(matByName.mat_turnstile_face_hud, gHex, 1.05);
    }
    if (matByName.mat_turnstile_arch_sign) {
      setDayEmissive(matByName.mat_turnstile_arch_sign, gHex, 0.28);
      setNightEmissive(matByName.mat_turnstile_arch_sign, gHex, 1.05);
    }
  });

  // 1. Floor Threshold Cable Bridge & Lane Guide Strips
  const floorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.laneWidth + 0.016, L.floorH, L.pedL * 0.72, 0.006, 1, 2.6));
  const floorPlate = markNamedPart(makeMesh('turnstile_floor_plate', floorGeo, matFloor));
  floorPlate.position.set(0, L.floorH * 0.5 + 0.002, 0);
  animGroup.add(floorPlate);
  floorGeo.dispose();

  const guideStripGeo = makeRoundedBox(0.018, 0.006, L.pedL * 0.56, 0.002, 1, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const strip = makeMesh(`turnstile_lane_strip_${sideTag}`, guideStripGeo, matGlow, false);
    strip.position.set(sx * (L.laneWidth * 0.5 - 0.042), L.floorH + 0.003, 0);
    animGroup.add(strip);
  }
  guideStripGeo.dispose();

  // 2. Twin Sculpted Pedestals (Left +X, Right -X)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.024, L.plinthH, L.pedL + 0.024, 0.018, 2, 2.5));
  const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedL, 0.056, 2, L.smoothBody));
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.026, L.topDeckH, L.pedL - 0.026, 0.010, 2, 2.4));
  const noseBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.64, L.pedH * 0.62, 0.036, 0.012, 1, 2.5));
  const statusBarGeo = makeRoundedBox(L.pedW * 0.42, 0.026, 0.014, 0.005, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.014, 6);
  const sensorLensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.012, 10);
  const keyLockGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 10);

  const pedGroups = {};
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pedGrp = makeGroup(`pedestal_${sideTag}_group`);
    pedGrp.position.set(sx * L.pedCenterX, 0, 0);
    animGroup.add(pedGrp);
    pedGroups[sideTag] = pedGrp;

    const plinth = makeMesh(`turnstile_plinth_${sideTag}`, plinthGeo, matTrim);
    plinth.position.set(0, L.plinthH * 0.5, 0);
    pedGrp.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`turnstile_bolt_${sideTag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(bx * (L.pedW * 0.44), L.plinthH + 0.004, bz * (L.pedL * 0.45));
        pedGrp.add(bolt);
      }
    }

    const hull = markNamedPart(makeMesh(`turnstile_pedestal_${sideTag}`, hullGeo, matBody));
    hull.position.set(0, L.pedCenterY, 0);
    pedGrp.add(hull);

    const deck = markNamedPart(makeMesh(`turnstile_top_deck_${sideTag}`, deckGeo, matDeck));
    deck.position.set(0, L.topDeckY - L.topDeckH * 0.5, 0);
    pedGrp.add(deck);

    // Front (+Z) and Rear (-Z) status bezel & LED indicators
    for (const [endTag, sz] of [['front', 1], ['rear', -1]]) {
      const nose = makeMesh(`turnstile_nose_${sideTag}_${endTag}`, noseBezelGeo, matTrim);
      nose.position.set(0, L.pedCenterY + 0.04, sz * (L.pedL * 0.5 - 0.002));
      pedGrp.add(nose);

      const led = makeMesh(`turnstile_status_${sideTag}_${endTag}`, statusBarGeo, matGlow, false);
      led.position.set(0, L.pedCenterY + 0.24, sz * (L.pedL * 0.5 + 0.015));
      pedGrp.add(led);
    }

    // Inner-lane recessed wing pocket (faces toward lane center)
    const pocketFace = sx > 0 ? '-x' : '+x';
    const pocketGeo = makeRecessedPanel(0.044, 0.58, 0.20, 0.022, 0.022, 0.006, { upAxis: pocketFace });
    const pocket = makeMesh(`turnstile_pocket_${sideTag}`, pocketGeo, matTrim);
    pocket.position.set(-sx * (L.pedW * 0.5 + 0.004), L.wingCenterY, 0);
    pedGrp.add(pocket);
    pocketGeo.dispose();

    // Outer-side maintenance service panel + keylock (rich side & back_34 detail)
    const serviceFace = sx > 0 ? '+x' : '-x';
    const serviceGeo = makeRecessedPanel(0.036, 0.50, 0.44, 0.024, 0.014, 0.006, { upAxis: serviceFace });
    const servicePanel = makeMesh(`turnstile_service_${sideTag}`, serviceGeo, matTrim);
    servicePanel.position.set(sx * (L.pedW * 0.5 + 0.004), L.pedCenterY - 0.04, -0.06);
    pedGrp.add(servicePanel);
    serviceGeo.dispose();

    const keyLock = makeMesh(`turnstile_keylock_${sideTag}`, keyLockGeo, matMetal);
    keyLock.rotation.z = Math.PI * 0.5;
    keyLock.position.set(sx * (L.pedW * 0.5 + 0.014), L.pedCenterY + 0.14, 0.08);
    pedGrp.add(keyLock);

    // Optical IR anti-tailgating beam sensors along inner wall
    for (const [si, szPos] of [[1, -0.36], [2, 0.0], [3, 0.36]]) {
      const lens = makeMesh(`turnstile_ir_sensor_${sideTag}_${si}`, sensorLensGeo, matDeck);
      lens.rotation.z = Math.PI * 0.5;
      lens.position.set(-sx * (L.pedW * 0.5 + 0.002), L.plinthH + 0.22, szPos);
      pedGrp.add(lens);
    }
  }
  plinthGeo.dispose(); hullGeo.dispose(); deckGeo.dispose(); noseBezelGeo.dispose();
  statusBarGeo.dispose(); boltGeo.dispose(); sensorLensGeo.dispose(); keyLockGeo.dispose();

  // 3. Asymmetric Top-Deck Scanners: Right Fingerprint/Palm Pad & Left NFC Reader Puck
  const bioPadGroup = makeGroup('biometric_pad_group');
  bioPadGroup.position.set(-L.pedCenterX, L.topDeckY + 0.012, L.pedL * 0.36);
  bioPadGroup.rotation.x = 0.24;
  animGroup.add(bioPadGroup);

  const bioHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.036, 0.19, 0.010, 2, 2.4));
  const bioHousing = markNamedPart(makeMesh('turnstile_bio_pad', bioHousingGeo, matTrim));
  bioPadGroup.add(bioHousing);
  bioHousingGeo.dispose();

  mountSurfaceDecal('turnstile_bio_pad_screen', bioHousing, matBioPadDecal, [0.118, 0.152], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: bioPadGroup
  });

  const bioRimGeo = makeRoundedBox(0.132, 0.008, 0.014, 0.003, 1, 2.4);
  const bioRim = makeMesh('turnstile_bio_led_rim', bioRimGeo, matGlow, false);
  bioRim.position.set(0, 0.020, 0.084);
  bioPadGroup.add(bioRim);
  bioRimGeo.dispose();

  const nfcPuckGeo = makeLatheProfile([
    [0, 0], [L.rNfc, 0], [L.rNfc, 0.016], [L.rNfc * 0.90, 0.024], [0, 0.024]
  ], 18);
  const nfcPuck = markNamedPart(makeMesh('turnstile_nfc_puck', nfcPuckGeo, matTrim));
  nfcPuck.position.set(L.pedCenterX, L.topDeckY - 0.004, L.pedL * 0.36);
  animGroup.add(nfcPuck);
  nfcPuckGeo.dispose();

  mountSurfaceDecal('turnstile_nfc_symbol', nfcPuck, matNfcDecal, [L.rNfc * 1.62, L.rNfc * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Optional Facial Recognition & Iris Scanner Tower (Structure Knob 1)
  if (L.hasFaceScannerTower) {
    const towerBaseX = -L.pedCenterX;
    const towerBaseZ = L.pedL * 0.16;
    const tabletY = L.topDeckY + 0.34;
    const tabletZ = towerBaseZ + 0.04;

    const neckCollarGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.048, 0.020], [0.032, 0.032], [0, 0.032]
    ], 14);
    const neckCollar = makeMesh('face_tower_collar', neckCollarGeo, matMetal);
    neckCollar.position.set(towerBaseX, L.topDeckY - 0.006, towerBaseZ);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    makeStrutBetween(
      'face_tower_stanchion',
      [towerBaseX, L.topDeckY + 0.01, towerBaseZ],
      [towerBaseX, tabletY - 0.04, tabletZ - 0.012],
      [0.024, 0.020],
      matMetal,
      { embedA: 0.022, embedB: 0.026, radialSeg: 12, parent: animGroup }
    );

    const tabletGroup = makeGroup('face_scanner_tablet_group');
    tabletGroup.position.set(towerBaseX, tabletY, tabletZ);
    tabletGroup.rotation.x = -0.22;
    animGroup.add(tabletGroup);

    const tabletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.20, 0.28, 0.044, 0.016, 0.012, 0.008, { upAxis: '+z' }));
    const tabletMesh = markNamedPart(makeMesh('face_scanner_housing', tabletGeo, matTrim));
    tabletGroup.add(tabletMesh);
    tabletGeo.dispose();

    mountSurfaceDecal('face_scanner_oled', tabletMesh, matFaceHudDecal, [0.162, 0.242], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012,
      surfaceOffset: 0.003,
      parent: tabletGroup
    });

    const screenGlassGeo = makeRoundedBox(0.166, 0.246, 0.005, 0.002, 1, 2.4);
    const screenGlass = makeMesh('face_scanner_glass', screenGlassGeo, matGlass, false);
    screenGlass.position.set(0, 0, 0.017);
    tabletGroup.add(screenGlass);
    screenGlassGeo.dispose();

    // Dual iris-tracking lenses on top bezel
    const irisGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.010, 10);
    for (const [ci, cx] of [[1, -0.028], [2, 0.028]]) {
      const cam = makeMesh(`face_scanner_iris_${ci}`, irisGeo, matMetal);
      cam.rotation.x = Math.PI * 0.5;
      cam.position.set(cx, 0.128, 0.022);
      tabletGroup.add(cam);
    }
    irisGeo.dispose();

    const irisGlowGeo = makeRoundedBox(0.036, 0.008, 0.008, 0.002, 1, 2.4);
    const irisGlow = makeMesh('face_scanner_status_bar', irisGlowGeo, matGlow, false);
    irisGlow.position.set(0, 0.128, 0.022);
    tabletGroup.add(irisGlow);
    irisGlowGeo.dispose();

    // Rear heatsink ribs for back_34 polish
    const finGeo = makeRoundedBox(0.13, 0.014, 0.016, 0.004, 1, 2.4);
    for (const [fi, fy] of [[1, -0.055], [2, 0.0], [3, 0.055]]) {
      const fin = makeMesh(`face_scanner_heatsink_${fi}`, finGeo, matMetal);
      fin.position.set(0, fy, -0.024);
      tabletGroup.add(fin);
    }
    finGeo.dispose();
  }

  // 5. Optional Overhead Security Status Arch (Structure Knob 2, strictly clear of swinging wings)
  if (L.hasOverheadArch) {
    const archZ = -0.18;
    const archBaseGeo = makeLatheProfile([
      [0, 0], [0.048, 0], [0.044, 0.022], [0.032, 0.034], [0, 0.034]
    ], 14);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const baseX = sx * L.pedCenterX;
      const flange = makeMesh(`arch_flange_${sideTag}`, archBaseGeo, matTrim);
      flange.position.set(baseX, L.topDeckY - 0.006, archZ);
      animGroup.add(flange);

      makeStrutBetween(
        `arch_post_${sideTag}`,
        [baseX, L.topDeckY + 0.01, archZ],
        [baseX, L.archTopY, archZ],
        L.rArchTube,
        matMetal,
        { embedA: 0.025, embedB: 0.025, radialSeg: 12, parent: animGroup }
      );
    }
    archBaseGeo.dispose();

    const headerW = L.pedCenterX * 2 + 0.10;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, 0.17, 0.11, 0.022, 2, 2.4));
    const headerBar = markNamedPart(makeMesh('turnstile_arch_header', headerGeo, matTrim));
    headerBar.position.set(0, L.archTopY + 0.06, archZ);
    animGroup.add(headerBar);
    headerGeo.dispose();

    mountSurfaceDecal('arch_sign_front', headerBar, matArchSignDecal, [headerW * 0.78, 0.118], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('arch_sign_rear', headerBar, matArchSignDecal, [headerW * 0.78, 0.118], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const underGlowGeo = makeRoundedBox(L.laneWidth * 0.72, 0.014, 0.032, 0.004, 1, 2.4);
    const underGlow = makeMesh('arch_lane_downlight', underGlowGeo, matGlow, false);
    underGlow.position.set(0, L.archTopY - 0.024, archZ);
    animGroup.add(underGlow);
    underGlowGeo.dispose();
  }

  // 6. Hinged Acrylic Biometric Barrier Wings (Zeroed Rest Pose + Offset Preview)
  const spindleGeo = makeLatheProfile([
    [0, -L.wingH * 0.44],
    [L.rSpindle, -L.wingH * 0.44],
    [L.rSpindle, L.wingH * 0.44],
    [0, L.wingH * 0.44]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.062, 0.044, 0.008, 1, 2.4));
  const edgeStripGeo = makeRoundedBox(0.014, L.wingH * 0.76, 0.020, 0.004, 1, 2.4);

  const wingOffsets = {};
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pivotName = `door_${sideTag}_pivot`;
    const wingPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.wingPivotX, L.wingCenterY, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-88, 88] },
      defaultOpenRatio: openAmount
    }));

    // Left (+X) wing extends toward -X; negative Y rotation swings it into -Z. Right (-X) wing mirrors with +Y.
    const openAngleY = -sx * openAmount * 1.45;
    const wingOffset = makeOffsetGroup(wingPivot, `door_${sideTag}_open_offset`, { rot: [0, openAngleY, 0] });
    wingOffsets[sideTag] = wingOffset;

    const spindle = makeMesh(`turnstile_spindle_${sideTag}`, spindleGeo, matMetal);
    wingOffset.add(spindle);

    for (const [ci, cy] of [[1, -L.wingH * 0.24], [2, L.wingH * 0.24]]) {
      const clampBracket = makeMesh(`turnstile_clamp_${sideTag}_${ci}`, clampGeo, matMetal);
      clampBracket.position.set(-sx * 0.036, cy, 0);
      wingOffset.add(clampBracket);
    }

    // Sculpted chamfered wing profile extending inward from spindle (0 -> -sx * wingW)
    const dir = -sx;
    const tipX = dir * L.wingW;
    const bevelX = dir * (L.wingW - 0.055);
    const halfH = L.wingH * 0.5;
    const wingPts = dir < 0
      ? [[0, -halfH], [bevelX, -halfH], [tipX, -halfH + 0.07], [tipX, halfH - 0.07], [bevelX, halfH], [0, halfH]]
      : [[0, -halfH], [0, halfH], [bevelX, halfH], [tipX, halfH - 0.07], [tipX, -halfH + 0.07], [bevelX, -halfH]];

    const wingGeo = makeBeveledExtrude(wingPts, 0.016, 0.004, {
      axis: 'z',
      cornerRadius: 0.016,
      bevelSegments: 2
    });
    const wingLeaf = markNamedPart(makeMesh(`turnstile_wing_${sideTag}`, wingGeo, matGlass, false));
    wingOffset.add(wingLeaf);
    wingGeo.dispose();

    const edgeStrip = makeMesh(`turnstile_wing_led_${sideTag}`, edgeStripGeo, matGlow, false);
    edgeStrip.position.set(tipX - dir * 0.006, 0, 0);
    wingOffset.add(edgeStrip);
  }
  spindleGeo.dispose(); clampGeo.dispose(); edgeStripGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.pedCenterX, L.topDeckY, -0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.floorH + 0.004, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.pedCenterX, L.topDeckY, -0.22], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pedGroups.l, {
    name: 'col_pedestal_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(pedGroups.r, {
    name: 'col_pedestal_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(wingOffsets.l, {
    name: 'col_wing_l',
    type: 'box',
    parentNode: wingOffsets.l,
    layer: 'mechanism'
  });
  addAutoCollider(wingOffsets.r, {
    name: 'col_wing_r',
    type: 'box',
    parentNode: wingOffsets.r,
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