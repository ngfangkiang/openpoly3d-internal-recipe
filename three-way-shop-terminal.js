// Asset: three_way_shop_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tri-radial 3-way interactive shop terminal with recessed UI bays, sliding front pickup drawer,
// barcode scanner holster, and optional illuminated 3-way canopy + rotating holo-crown beacon.

export const meta = {
  id: 'three_way_shop_terminal',
  name: 'Three-Way Shop Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'three_way_vendor', 'customizable_colorway'],
  sceneTags: ['shop', 'terminal', 'kiosk', 'three_way', 'retro_tech', 'interactive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside front (+Z) sliding pickup dispenser tray for purchased item or receipt drops',
    top_stack: 'Top apex mount on the terminal mast/crown for extra antennas or status beacons',
    slot_1: 'Front (+Z) counter shelf for payment card or handheld prop placement',
    slot_2: 'Rear-right (120 deg) counter shelf for secondary shop prop placement',
    slot_3: 'Rear-left (240 deg) counter shelf for secondary shop prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'cyber_slate', 'arcade_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.85,
      max: 2.55,
      step: 0.05
    },
    hasCrownCanopy: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Retro Terminal',
      values: { colorway: 'cream_retro', accentColor: '', terminalHeight: 2.15, hasCrownCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Kiosk',
      values: { colorway: 'cyber_slate', accentColor: '', terminalHeight: 1.85, hasCrownCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Arcade Hub',
      values: { colorway: 'arcade_coral', accentColor: '', terminalHeight: 2.50, hasCrownCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Night Terminal',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', terminalHeight: 2.20, hasCrownCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Coral Kiosk',
      values: { colorway: 'arcade_coral', accentColor: '#FF9E2C', terminalHeight: 2.05, hasCrownCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_token_changer',
    'wall_vending_kiosk',
    'cyber_receipt_printer',
    'neon_shop_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'cyber_slate', 'arcade_coral'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalHeight = clamp(options.terminalHeight, 1.85, 2.55, 2.15);
  const hasCrownCanopy = options.hasCrownCanopy !== undefined ? Boolean(options.hasCrownCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalHeight, hasCrownCanopy, openAmount, nightMode, scale: scaleVal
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
    cream_retro:  { body: '#EDE4D3', trim: '#3A414A', accent: '#2E8B8A', metal: '#B8C4D0', glow: '#00E5FF', screenBg: '#102430', parcel: '#D4A24C' },
    cyber_slate:  { body: '#454E5C', trim: '#252A33', accent: '#3B6FD6', metal: '#A6B4C4', glow: '#00E5FF', screenBg: '#0E1929', parcel: '#C93B4B' },
    arcade_coral: { body: '#F4EDE4', trim: '#383B48', accent: '#E05A47', metal: '#C6CED8', glow: '#FF9E2C', screenBg: '#231624', parcel: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = terminalHeight * S;
  const plinthH = 0.095 * S;
  const stepH = 0.055 * S;
  const baseTopY = plinthH + stepH;
  const rPlinth = 0.78 * S;
  const rStep = 0.71 * S;
  const rCore = 0.34 * S;
  const mastH = totalH - baseTopY - (hasCrownCanopy ? 0.34 * S : 0.14 * S);
  const colTopY = baseTopY + mastH;
  const bayRadialZ = 0.36 * S;
  const bayW = 0.56 * S;
  const bayH = 1.08 * S;
  const bayD = 0.34 * S;
  const deckY = baseTopY + 0.78 * S;
  const screenY = baseTopY + 1.18 * S;
  const screenW = 0.48 * S;
  const screenH = 0.36 * S;
  const screenD = 0.14 * S;
  const screenRecess = 0.044 * S;
  const drawerW = 0.32 * S;
  const drawerH = 0.16 * S;
  const drawerD = 0.22 * S;
  const drawerY = baseTopY + 0.32 * S;
  const drawerTravel = 0.16 * S;
  const canopyY = colTopY - 0.06 * S;
  const crownBaseY = colTopY + 0.06 * S;
  const rCrown = 0.24 * S;
  const rCoreGem = 0.075 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, plinthH, stepH, baseTopY, rPlinth, rStep, rCore, mastH, colTopY,
    bayRadialZ, bayW, bayH, bayD, deckY, screenY, screenW, screenH, screenD, screenRecess,
    drawerW, drawerH, drawerD, drawerY, drawerTravel, canopyY, crownBaseY, rCrown, rCoreGem,
    hasCrownCanopy, openAmount, smoothness
  });

  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_term_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.05, microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_term_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matMetal = makeMat('mat_term_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParcel = makeMat('mat_term_parcel', 'wood_natural', {
    color: pal.parcel, roughness: 0.68, metalness: 0.04
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_term_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBtnGreen = makeMat('mat_btn_confirm', 'secondary_trim', { color: '#3FB950', roughness: 0.36, metalness: 0.05 });
  const matBtnAmber = makeMat('mat_btn_cart', 'secondary_trim', { color: '#F2B83B', roughness: 0.36, metalness: 0.05 });
  const matBtnRed = makeMat('mat_btn_cancel', 'secondary_trim', { color: '#E04F5F', roughness: 0.36, metalness: 0.05 });

  const makeHexPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 6) + (i * Math.PI / 3);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // Screen UI decals (opaque full-bleed displays behind front glass)
  const bayLabels = ['BAY 01 · GEAR', 'BAY 02 · TECH', 'BAY 03 · ITEM'];
  const canopyLabels = ['SHOP 01', 'PAY & GO', 'PICKUP'];
  const screenMats = bayLabels.map((title, idx) => makeCanvasDecal(`mat_screen_ui_${idx + 1}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(14, 14, w - 28, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(title, 26, 38, w - 120);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w - 38, 37, 10, 0, Math.PI * 2);
    ctx2d.fill();

    for (let c = 0; c < 3; c++) {
      const cx = 20 + c * 160;
      ctx2d.fillStyle = '#1D3344';
      ctx2d.fillRect(cx, 78, 148, 152);
      ctx2d.strokeStyle = c === idx ? glowHex : '#486882';
      ctx2d.lineWidth = c === idx ? 5 : 2;
      ctx2d.strokeRect(cx + 2, 80, 144, 148);
      ctx2d.fillStyle = c === 0 ? '#F2B83B' : (c === 1 ? '#00E5FF' : '#FF6B6B');
      ctx2d.fillRect(cx + 34, 100, 80, 62);
      ctx2d.fillStyle = '#E6F1F8';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(`$${(c + 1) * 25}`, cx + 74, 198, 128);
    }

    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(20, h - 68, w - 40, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD OR SELECT', w * 0.5, h - 44, w - 64);
  }, {
    width: 512, height: 320, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.72 : 0.26,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.26,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  }));

  const signMats = canopyLabels.map((label, idx) => makeCanvasDecal(`mat_canopy_sign_${idx + 1}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(label, w * 0.5, h * 0.52, w - 48);
  }, {
    width: 384, height: 96, roughness: 0.30, metalness: 0.10, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
    if (matByName.mat_term_accent) matByName.mat_term_accent.color.set(p.accent);
    if (matByName.mat_term_metal) matByName.mat_term_metal.color.set(p.metal);
    if (matByName.mat_term_parcel) matByName.mat_term_parcel.color.set(p.parcel);
    if (matByName.mat_term_glow) {
      matByName.mat_term_glow.color.set(gHex);
      setDayEmissive(matByName.mat_term_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_term_glow, gHex, 1.35);
    }
    for (let i = 1; i <= 3; i++) {
      const sMat = matByName[`mat_screen_ui_${i}`];
      if (sMat) {
        setDayEmissive(sMat, '#FFFFFF', 0.26);
        setNightEmissive(sMat, '#FFFFFF', 0.72);
      }
      const cMat = matByName[`mat_canopy_sign_${i}`];
      if (cMat) {
        setDayEmissive(cMat, '#FFFFFF', 0.14);
        setNightEmissive(cMat, '#FFFFFF', 0.65);
      }
    }
  });

  // 1. Stepped Hexagonal Plinth & Central Tri-Core Mast
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rPlinth), L.plinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('terminal_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rStep), L.stepH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2
  }));
  const stepMesh = makeMesh('terminal_plinth_step', stepGeo, matBody);
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const mastGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rCore), L.mastH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2
  }));
  const mastMesh = markNamedPart(makeMesh('terminal_core_mast', mastGeo, matTrim));
  mastMesh.position.set(0, L.baseTopY + L.mastH * 0.5, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // 3 Corner Bumper Ribs, Leveling Pods & Vertical Glow Strips (at 60, 180, 300 deg)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.mastH * 0.94, 0.075 * S, 0.016 * S, 2, L.smoothness));
  const stripGeo = makeRoundedBox(0.022 * S, L.mastH * 0.78, 0.018 * S, 0.006 * S, 1, 2.4);
  const footPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH * 0.96, 0.14 * S, 0.024 * S, 2, 2.5));
  const ventGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4);

  for (let c = 0; c < 3; c++) {
    const ang = (Math.PI / 3) + c * ((2 * Math.PI) / 3);
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);

    const pod = makeMesh(`corner_bumper_${c + 1}`, footPodGeo, matMetal);
    pod.position.set(sinA * (L.rPlinth * 0.88), L.plinthH * 0.48, cosA * (L.rPlinth * 0.88));
    pod.rotation.y = ang;
    animGroup.add(pod);

    const rib = makeMesh(`core_corner_rib_${c + 1}`, ribGeo, matAccent);
    rib.position.set(sinA * (L.rCore * 0.88), L.baseTopY + L.mastH * 0.49, cosA * (L.rCore * 0.88));
    rib.rotation.y = ang;
    animGroup.add(rib);

    const strip = makeMesh(`core_glow_strip_${c + 1}`, stripGeo, matGlow, false);
    strip.position.set(sinA * (L.rCore * 0.88 + 0.038 * S), L.baseTopY + L.mastH * 0.50, cosA * (L.rCore * 0.88 + 0.038 * S));
    strip.rotation.y = ang;
    animGroup.add(strip);

    for (let v = 0; v < 3; v++) {
      const vent = makeMesh(`core_vent_${c + 1}_${v + 1}`, ventGeo, matMetal);
      vent.position.set(sinA * (L.rCore * 0.92), L.colTopY - (0.14 + v * 0.042) * S, cosA * (L.rCore * 0.92));
      vent.rotation.y = ang;
      animGroup.add(vent);
    }
  }
  ribGeo.dispose(); stripGeo.dispose(); footPodGeo.dispose(); ventGeo.dispose();

  // 2. Three Radial Shop Terminal Bays (0 deg = +Z hero front, 120 deg, 240 deg)
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.036 * S, 2, L.smoothness, 0.94));
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.06 * S, 0.068 * S, 0.28 * S, 0.020 * S, 2, L.smoothness));
  const keypadGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.13 * S, 0.006 * S, 1, 2.4);
  const btnGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  const nfcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.6));
  const nfcLedGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  const screenHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.036 * S, L.screenRecess, 0.012 * S, { upAxis: '+z' }));
  const glassGeo = makeRoundedBox(L.screenW - 0.074 * S, L.screenH - 0.074 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const dispBayGeo = makeRecessedPanel(L.drawerW + 0.048 * S, L.drawerH + 0.048 * S, 0.16 * S, 0.024 * S, 0.11 * S, 0.008 * S, { upAxis: '+z' });
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.012 * S, L.drawerH - 0.016 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const handleGeo = makeRoundedBox(0.12 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.4);

  let drawerOffsetRef = null;

  for (let i = 0; i < 3; i++) {
    const ang = i * ((2 * Math.PI) / 3);
    const bayGroup = makeGroup(`shop_bay_${i + 1}`);
    bayGroup.rotation.y = ang;
    animGroup.add(bayGroup);

    // Pedestal cabinet embedded cleanly into central core mast
    const pedMesh = markNamedPart(makeMesh(`bay_pedestal_${i + 1}`, pedGeo, matBody));
    pedMesh.position.set(0, L.baseTopY + L.bayH * 0.5, L.bayRadialZ);
    bayGroup.add(pedMesh);

    // Cantilevered control counter shelf
    const deckMesh = makeMesh(`bay_counter_deck_${i + 1}`, deckGeo, matTrim);
    deckMesh.position.set(0, L.deckY, L.bayRadialZ + L.bayD * 0.5 + 0.07 * S);
    bayGroup.add(deckMesh);

    // Keypad + 3 tactile action buttons
    const keypad = makeMesh(`bay_keypad_${i + 1}`, keypadGeo, matMetal);
    keypad.position.set(-0.11 * S, L.deckY + 0.040 * S, L.bayRadialZ + L.bayD * 0.5 + 0.095 * S);
    keypad.rotation.x = 0.14;
    bayGroup.add(keypad);

    const btnMats = [matBtnGreen, matBtnAmber, matBtnRed];
    for (let b = 0; b < 3; b++) {
      const btn = makeMesh(`bay_btn_${i + 1}_${b + 1}`, btnGeo, btnMats[b]);
      btn.position.set((-0.16 + b * 0.05) * S, L.deckY + 0.052 * S, L.bayRadialZ + L.bayD * 0.5 + 0.125 * S);
      btn.rotation.x = 0.14;
      bayGroup.add(btn);
    }

    // NFC Card Reader Puck + Glowing Indicator
    const nfc = makeMesh(`bay_nfc_reader_${i + 1}`, nfcGeo, matAccent);
    nfc.position.set(0.14 * S, L.deckY + 0.044 * S, L.bayRadialZ + L.bayD * 0.5 + 0.09 * S);
    bayGroup.add(nfc);

    const nfcLed = makeMesh(`bay_nfc_led_${i + 1}`, nfcLedGeo, matGlow, false);
    nfcLed.position.set(0.14 * S, L.deckY + 0.058 * S, L.bayRadialZ + L.bayD * 0.5 + 0.055 * S);
    bayGroup.add(nfcLed);

    // Tilted Screen Housing + Recessed UI Decal + Protective Glass
    const screenTilt = makeGroup(`bay_screen_tilt_${i + 1}`);
    screenTilt.position.set(0, L.screenY, L.bayRadialZ + 0.06 * S);
    screenTilt.rotation.x = -0.20;
    bayGroup.add(screenTilt);

    const screenHood = markNamedPart(makeMesh(`bay_screen_hood_${i + 1}`, screenHoodGeo, matBody));
    screenTilt.add(screenHood);

    mountSurfaceDecal(`bay_screen_ui_${i + 1}`, screenHood, screenMats[i], [L.screenW - 0.076 * S, L.screenH - 0.076 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: L.screenRecess,
      surfaceOffset: 0.004 * S,
      parent: screenTilt
    });

    const glassPane = makeMesh(`bay_screen_glass_${i + 1}`, glassGeo, matGlass, false);
    glassPane.position.set(0, 0, L.screenD * 0.5 - 0.012 * S);
    screenTilt.add(glassPane);

    // Lower Dispenser Alcove (True Recessed Cavity)
    const dispAlcove = makeMesh(`bay_dispenser_alcove_${i + 1}`, dispBayGeo, matTrim);
    dispAlcove.position.set(0, L.drawerY, L.bayRadialZ + L.bayD * 0.5 - 0.03 * S);
    bayGroup.add(dispAlcove);

    if (i === 0) {
      // Hero Front (+Z) Articulated Prismatic Slide Pickup Drawer
      const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pickup_pivot', bayGroup, [0, L.drawerY, L.bayRadialZ + L.bayD * 0.5 + 0.02 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerTravel] },
        defaultOpenRatio: openAmount
      }));
      const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_pickup_offset', { pos: [0, 0, openAmount * L.drawerTravel] });
      drawerOffsetRef = drawerOffset;

      const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
      const trayMesh = markNamedPart(makeMesh('pickup_drawer_tray', trayGeo, matMetal));
      trayMesh.position.set(0, 0, -L.drawerD * 0.35);
      drawerOffset.add(trayMesh);
      trayGeo.dispose();

      const drawerFace = makeMesh('pickup_drawer_face', flapGeo, matAccent);
      drawerFace.position.set(0, 0, L.drawerD * 0.15 + 0.010 * S);
      drawerOffset.add(drawerFace);

      const drawerHandle = makeMesh('pickup_drawer_handle', handleGeo, matMetal);
      drawerHandle.position.set(0, 0, L.drawerD * 0.15 + 0.032 * S);
      drawerOffset.add(drawerHandle);

      // Stylized mystery parcel resting cleanly inside the pickup tray
      const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.10 * S, 0.012 * S, 2, 2.5));
      const parcelMesh = makeMesh('pickup_parcel_box', parcelGeo, matParcel);
      parcelMesh.position.set(0, 0.016 * S, -L.drawerD * 0.32);
      parcelMesh.rotation.y = 0.24;
      drawerOffset.add(parcelMesh);
      parcelGeo.dispose();
    } else {
      // Secondary Bays: Push-Flap Dispenser Door + Handle
      const flap = makeMesh(`bay_dispenser_flap_${i + 1}`, flapGeo, matMetal);
      flap.position.set(0, L.drawerY, L.bayRadialZ + L.bayD * 0.5 + 0.042 * S);
      bayGroup.add(flap);

      const hdl = makeMesh(`bay_dispenser_handle_${i + 1}`, handleGeo, matAccent);
      hdl.position.set(0, L.drawerY, L.bayRadialZ + L.bayD * 0.5 + 0.062 * S);
      bayGroup.add(hdl);
    }

    // Counter shelf sockets (world-aligned on animGroup)
    const sockDist = L.bayRadialZ + L.bayD * 0.5 + 0.10 * S;
    addSocket(`slot_${i + 1}`, animGroup, [Math.sin(ang) * sockDist, L.deckY + 0.036 * S, Math.cos(ang) * sockDist], [0, ang, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  pedGeo.dispose(); deckGeo.dispose(); keypadGeo.dispose(); btnGeo.dispose();
  nfcGeo.dispose(); nfcLedGeo.dispose(); screenHoodGeo.dispose(); glassGeo.dispose();
  dispBayGeo.dispose(); flapGeo.dispose(); handleGeo.dispose();

  // 3. Asymmetric Hero Detail: Side-Mounted Handheld Barcode Scanner on Bay 0 Right Cheek (-X)
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.13 * S, 0.085 * S, 0.012 * S, 2, 2.6));
  const holsterMesh = markNamedPart(makeMesh('scanner_holster', holsterGeo, matTrim));
  holsterMesh.position.set(-L.bayW * 0.5 - 0.024 * S, L.deckY + 0.04 * S, L.bayRadialZ + 0.06 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const scanHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.11 * S, 0.014 * S, 2, 2.4));
  const scanHead = makeMesh('barcode_scanner_head', scanHeadGeo, matAccent);
  scanHead.position.set(-L.bayW * 0.5 - 0.028 * S, L.deckY + 0.125 * S, L.bayRadialZ + 0.075 * S);
  scanHead.rotation.x = -0.35;
  animGroup.add(scanHead);
  scanHeadGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bayW * 0.5 - 0.024 * S, L.deckY - 0.02 * S, L.bayRadialZ + 0.06 * S],
    [-L.bayW * 0.5 - 0.065 * S, L.deckY - 0.14 * S, L.bayRadialZ + 0.08 * S],
    [-L.bayW * 0.5 - 0.055 * S, L.deckY - 0.24 * S, L.bayRadialZ + 0.03 * S],
    [-L.bayW * 0.5 + 0.015 * S, L.deckY - 0.20 * S, L.bayRadialZ + 0.02 * S]
  ], 0.010 * S, 12, 8);
  const cordMesh = makeMesh('scanner_cable', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Overhead 3-Way Illuminated Canopy & Rotating Holo-Crown (Structure Knob)
  let topStackY = L.colTopY + 0.14 * S;

  if (L.hasCrownCanopy) {
    const canopyCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rCore * 1.12), 0.08 * S, 0.014 * S, {
      axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const canopyHub = markNamedPart(makeMesh('canopy_central_hub', canopyCapGeo, matBody));
    canopyHub.position.set(0, L.canopyY + 0.04 * S, 0);
    animGroup.add(canopyHub);
    canopyCapGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.12 * S, 0.42 * S, 0.022 * S, 2, L.smoothness));
    const underLightGeo = makeRoundedBox(0.36 * S, 0.014 * S, 0.065 * S, 0.004 * S, 1, 2.2);

    for (let w = 0; w < 3; w++) {
      const ang = w * ((2 * Math.PI) / 3);
      const wingGroup = makeGroup(`canopy_wing_${w + 1}`);
      wingGroup.rotation.y = ang;
      animGroup.add(wingGroup);

      const wingMesh = makeMesh(`canopy_fascia_${w + 1}`, wingGeo, matAccent);
      wingMesh.position.set(0, L.canopyY + 0.04 * S, L.bayRadialZ + 0.12 * S);
      wingGroup.add(wingMesh);

      mountSurfaceDecal(`canopy_sign_decal_${w + 1}`, wingMesh, signMats[w], [0.48 * S, 0.085 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: wingGroup
      });

      const downLight = makeMesh(`canopy_downlight_${w + 1}`, underLightGeo, matGlow, false);
      downLight.position.set(0, L.canopyY - 0.022 * S, L.bayRadialZ + 0.16 * S);
      wingGroup.add(downLight);

      // Twin support struts bridging mast to canopy wing
      for (const sx of [-0.15 * S, 0.15 * S]) {
        const strut = makeStrutBetween(
          `canopy_strut_${w + 1}_${sx > 0 ? 'l' : 'r'}`,
          [sx, L.canopyY - 0.18 * S, L.rCore * 0.72],
          [sx * 1.15, L.canopyY + 0.01 * S, L.bayRadialZ + 0.18 * S],
          0.016 * S, matMetal, { embed: 0.02 * S, radialSeg: 8, parent: wingGroup }
        );
        wingGroup.add(strut);
      }
    }
    wingGeo.dispose(); underLightGeo.dispose();

    // Rotating Crown Topper Pivot (Autonomous Rotary Extension)
    const crownPivot = markNamedPart(mountPivotAtLocal('crown_rotor_pivot', animGroup, [0, L.crownBaseY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));

    const collarGeo = makeLatheProfile([
      [0, 0], [0.16 * S, 0], [0.18 * S, 0.03 * S], [0.12 * S, 0.06 * S], [0, 0.06 * S]
    ], 16);
    const collarMesh = makeMesh('crown_pedestal_collar', collarGeo, matMetal);
    crownPivot.add(collarMesh);
    collarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.19 * S, 0.14 * S, 0.008 * S, 1, 2.5));
    for (let f = 0; f < 3; f++) {
      const a = f * ((2 * Math.PI) / 3);
      const fin = makeMesh(`crown_orbital_fin_${f + 1}`, finGeo, matMetal);
      fin.position.set(Math.sin(a) * L.rCrown * 0.78, 0.16 * S, Math.cos(a) * L.rCrown * 0.78);
      fin.rotation.y = a;
      crownPivot.add(fin);
    }
    finGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rCrown * 0.85, 0.016 * S, 8, 24);
    const ringMesh = makeMesh('crown_halo_ring', ringGeo, matAccent);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0, 0.16 * S, 0);
    crownPivot.add(ringMesh);
    ringGeo.dispose();

    // Standard core_pivot Energy / Holo Beacon Core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', crownPivot, [0, 0.16 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)));
    const coreGem = makeMesh('crown_beacon_core', coreGemGeo, matGlow, false);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    topStackY = L.crownBaseY + 0.27 * S;
  } else {
    // Sleek Low-Profile Cap Dome & Antenna Finial when Canopy is Disabled
    const capGeo = makeLatheProfile([
      [0, 0], [L.rCore * 0.96, 0], [L.rCore * 0.92, 0.045 * S], [L.rCore * 0.56, 0.095 * S], [0, 0.11 * S]
    ], 18);
    const capMesh = markNamedPart(makeMesh('terminal_top_cap', capGeo, matBody));
    capMesh.position.set(0, L.colTopY - 0.01 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.022 * S, 0.07 * S], [0.012 * S, 0.14 * S], [0, 0.15 * S]
    ], 12);
    const finial = makeMesh('terminal_cap_finial', finialGeo, matMetal);
    finial.position.set(0, L.colTopY + 0.08 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.colTopY + 0.23 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const pip = makeMesh('terminal_status_beacon', pipGeo, matGlow, false);
    corePivot.add(pip);
    pipGeo.dispose();

    topStackY = L.colTopY + 0.27 * S;
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffsetRef || animGroup, [0, 0.02 * S, -L.drawerD * 0.32], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_terminal_body',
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