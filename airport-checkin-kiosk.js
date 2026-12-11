// Asset: airport_checkin_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Self-service airport check-in kiosk with recessed service bay, hinged door, scanner deck & beacon

export const meta = {
  id: 'airport_checkin_kiosk',
  name: 'Airport Check-In Kiosk',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['airport', 'kiosk', 'terminal', 'checkin', 'signage', 'modern', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower printer service bay for thermal roll or diagnostic module',
    slot_1: 'Passenger bag-tag resting shelf or counter deck for small carry-on props',
    top_stack: 'Top header center for status beacon or camera attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airline_blue',
      options: ['airline_blue', 'terminal_slate', 'lounge_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_beacon_shelf',
      options: ['full_beacon_shelf', 'beacon_only', 'minimal_slim']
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'International Check-In Kiosk',
      values: {
        colorway: 'airline_blue',
        accentColor: '',
        kioskWidth: 0.62,
        accessoryKit: 'full_beacon_shelf',
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Express Terminal',
      values: {
        colorway: 'terminal_slate',
        accentColor: '',
        kioskWidth: 0.50,
        accessoryKit: 'minimal_slim',
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Wide Service-Open Kiosk',
      values: {
        colorway: 'lounge_amber',
        accentColor: '',
        kioskWidth: 0.78,
        accessoryKit: 'full_beacon_shelf',
        openAmount: 0.6,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Terminal Active',
      values: {
        colorway: 'terminal_slate',
        accentColor: '#00E5FF',
        kioskWidth: 0.64,
        accessoryKit: 'beacon_only',
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'VIP Lounge Beacon Kiosk',
      values: {
        colorway: 'lounge_amber',
        accentColor: '#FF9E2C',
        kioskWidth: 0.72,
        accessoryKit: 'beacon_only',
        openAmount: 0.0,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'airport_baggage_drop_scale',
    'terminal_retractable_stanchion',
    'flight_departure_board',
    'airport_boarding_gate_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airline_blue', 'terminal_slate', 'lounge_amber'], 'airline_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.50, 0.78, 0.62);
  const accessoryKit = pick(options.accessoryKit, ['full_beacon_shelf', 'beacon_only', 'minimal_slim'], 'full_beacon_shelf');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, accessoryKit, openAmount, nightMode, scale: scaleVal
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
    airline_blue: {
      body: '#E8EEF5',
      trim: '#2563C9',
      steel: '#B8C4D0',
      darkMetal: '#37404C',
      rubber: '#2B3038',
      glow: '#00E5FF',
      screenBg: '#0E2447'
    },
    terminal_slate: {
      body: '#D4DCE6',
      trim: '#3D4859',
      steel: '#BCC7D4',
      darkMetal: '#2B323D',
      rubber: '#23272E',
      glow: '#38E8B0',
      screenBg: '#122238'
    },
    lounge_amber: {
      body: '#EFE9DE',
      trim: '#B86B2B',
      steel: '#C8BEB0',
      darkMetal: '#3C3631',
      rubber: '#2C2824',
      glow: '#FF9E2C',
      screenBg: '#1F2433'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.airline_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasTopBeacon = accessoryKit !== 'minimal_slim';
  const hasSideShelf = accessoryKit === 'full_beacon_shelf';

  const footH = 0.018 * S;
  const baseH = 0.068 * S;
  const pedW = kioskWidth * S;
  const pedH = 0.86 * S;
  const pedD = 0.42 * S;
  const baseW = pedW + 0.14 * S;
  const baseD = pedD + 0.20 * S;
  const baseCenterY = footH + baseH * 0.5 - 0.004 * S;
  const pedBotY = footH + baseH - 0.012 * S;
  const pedCenterY = pedBotY + pedH * 0.5;
  const pedTopY = pedBotY + pedH;

  const doorW = pedW - 0.072 * S;
  const doorH = pedH - 0.072 * S;
  const doorD = 0.024 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = pedD * 0.5 + 0.008 * S;

  const deskW = pedW + 0.05 * S;
  const deskH = 0.074 * S;
  const deskD = pedD + 0.18 * S;
  const deskCenterY = pedTopY + deskH * 0.5 - 0.008 * S;
  const deskCenterZ = 0.08 * S;
  const deskTopY = deskCenterY + deskH * 0.5;

  const headW = pedW + 0.02 * S;
  const headH = 0.62 * S;
  const headD = 0.18 * S;
  const headCenterY = deskTopY + headH * 0.5 + 0.025 * S;
  const headCenterZ = -0.045 * S;
  const headTiltX = -0.15;
  const headTopY = headCenterY + headH * 0.5 * Math.cos(headTiltX);

  const beaconW = headW * 0.88;
  const beaconH = 0.16 * S;
  const beaconD = 0.056 * S;
  const beaconCenterY = headTopY + 0.19 * S;
  const beaconCenterZ = headCenterZ - 0.03 * S;

  const shelfW = 0.28 * S;
  const shelfH = 0.032 * S;
  const shelfD = 0.34 * S;
  const shelfCenterX = pedW * 0.5 + shelfW * 0.5 + 0.016 * S;
  const shelfCenterY = deskCenterY - 0.16 * S;
  const shelfCenterZ = 0.01 * S;

  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, hasTopBeacon, hasSideShelf, smooth,
    footH, baseW, baseH, baseD, baseCenterY,
    pedW, pedH, pedD, pedBotY, pedCenterY, pedTopY,
    doorW, doorH, doorD, doorHingeX, doorHingeZ,
    deskW, deskH, deskD, deskCenterY, deskCenterZ, deskTopY,
    headW, headH, headD, headCenterY, headCenterZ, headTiltX, headTopY,
    beaconW, beaconH, beaconD, beaconCenterY, beaconCenterZ,
    shelfW, shelfH, shelfD, shelfCenterX, shelfCenterY, shelfCenterZ
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.10
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_kiosk_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#F7F4EC', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenUI = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, 78);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SELF CHECK-IN', 28, 50, w - 160);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('GATE A12', w - 28, 48, 125);

    ctx2d.fillStyle = '#183661';
    ctx2d.fillRect(28, 102, w - 56, 134);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 102, w - 56, 134);

    ctx2d.fillStyle = '#9BC2EB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLIGHT MY-804  ·  ON TIME', 46, 136, w - 92);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('KUL  >  NRT', 46, 198, w - 92);

    ctx2d.fillStyle = '#E6F2FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SEAT 14A   ·   BOARDING 15:40', 46, 224, w - 92);

    ctx2d.fillStyle = '#1E467A';
    ctx2d.fillRect(28, 258, 210, 120);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('1. SCAN PASSPORT', 42, 298, 182);
    ctx2d.fillStyle = '#9BC2EB';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('Place photo page', 42, 330, 182);
    ctx2d.fillText('on lower glass bed', 42, 354, 182);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(262, 258, 222, 120);
    ctx2d.fillStyle = '#101824';
    for (let i = 0; i < 16; i++) {
      const bx = 278 + i * 12;
      const bw = (i % 3 === 0) ? 7 : 4;
      ctx2d.fillRect(bx, 274, bw, 68);
    }
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BP-80492-KUL', 373, 364, 200);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 404, w - 56, 78);
    ctx2d.fillStyle = '#0B1628';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRINT BOARDING PASS', w * 0.5, 454, w - 88);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matNfcDecal = makeCanvasDecal('mat_kiosk_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    for (let r = 24; r <= 60; r += 18) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, r, -Math.PI * 0.35, Math.PI * 0.35);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD / NFC', w * 0.5, h - 22, w - 24);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.30, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
  });

  const matDoorBadge = makeCanvasDecal('mat_kiosk_door_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24344D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TERMINAL 1', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#9BC2EB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('KIOSK #04 · BAG TAG', w * 0.5, 86, w - 28);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.15 });

  const matRearPlate = makeCanvasDecal('mat_kiosk_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240V AC · SERVICE PANEL', w * 0.5, 50, w - 32);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('ASSET ID: APT-CK-042', w * 0.5, 88, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.18 });

  const matBeaconSign = makeCanvasDecal('mat_kiosk_beacon_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHECK-IN', w * 0.5, 84, w - 44);
  }, {
    width: 384, height: 128, transparent: false, roughness: 0.28, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airline_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_dark_metal) matByName.mat_kiosk_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.45);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 1.15);
    }
    if (matByName.mat_kiosk_nfc_decal) {
      setDayEmissive(matByName.mat_kiosk_nfc_decal, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_kiosk_nfc_decal, '#FFFFFF', 0.65);
    }
    if (matByName.mat_kiosk_beacon_sign) {
      setDayEmissive(matByName.mat_kiosk_beacon_sign, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_kiosk_beacon_sign, '#FFFFFF', 0.92);
    }
  });

  // 1. Floor Leveling Feet & Weighted Plinth Base
  const footGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, L.footH, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kiosk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smooth, 0.92));
  const plinthMesh = markNamedPart(makeMesh('kiosk_base_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, 0.014 * S, L.baseD - 0.04 * S, 0.006 * S, 1, 2.5));
  const plinthTrim = makeMesh('kiosk_plinth_trim', plinthTrimGeo, matSteel);
  plinthTrim.position.set(0, L.footH + L.baseH - 0.002 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  // 2. Lower Pedestal Cabinet with True Hollow Front Service Bay
  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.044 * S, 0.15 * S, 0.014 * S, { upAxis: '+z' });
  const pedMesh = markNamedPart(makeMesh('kiosk_pedestal_cabinet', pedGeo, matBody));
  pedMesh.position.set(0, L.pedCenterY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Interior Printer Mechanism inside Hollow Service Bay
  const innerShelfGeo = makeRoundedBox(L.pedW - 0.11 * S, 0.020 * S, 0.12 * S, 0.005 * S, 1, 2.4);
  const innerShelf = markNamedPart(makeMesh('kiosk_printer_tray', innerShelfGeo, matDarkMetal));
  innerShelf.position.set(0, L.pedCenterY - 0.04 * S, L.pedD * 0.5 - 0.082 * S);
  animGroup.add(innerShelf);
  innerShelfGeo.dispose();

  const rRoll = 0.068 * S;
  const rollW = Math.min(0.24 * S, L.pedW - 0.20 * S);
  const paperRollGeo = new THREE.CylinderGeometry(rRoll, rRoll, rollW, 14);
  paperRollGeo.rotateZ(Math.PI / 2);
  const paperRoll = markNamedPart(makeMesh('kiosk_thermal_paper_roll', paperRollGeo, matPaper));
  paperRoll.position.set(0, L.pedCenterY + 0.055 * S, L.pedD * 0.5 - 0.082 * S);
  animGroup.add(paperRoll);
  paperRollGeo.dispose();

  const spindleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, rollW + 0.05 * S, 8);
  spindleGeo.rotateZ(Math.PI / 2);
  const spindle = makeMesh('kiosk_paper_spindle', spindleGeo, matSteel);
  spindle.position.set(0, L.pedCenterY + 0.055 * S, L.pedD * 0.5 - 0.082 * S);
  animGroup.add(spindle);
  spindleGeo.dispose();

  const psuGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.16 * S, 0.16 * S, 0.10 * S, 0.010 * S, 1, 2.5));
  const psuBox = markNamedPart(makeMesh('kiosk_power_module', psuGeo, matDarkMetal));
  psuBox.position.set(0, L.pedBotY + 0.15 * S, L.pedD * 0.5 - 0.088 * S);
  animGroup.add(psuBox);
  psuGeo.dispose();

  const psuLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const psuLed = makeMesh('kiosk_psu_led', psuLedGeo, matGlow, false);
  psuLed.position.set(L.pedW * 0.22, L.pedBotY + 0.18 * S, L.pedD * 0.5 - 0.036 * S);
  animGroup.add(psuLed);
  psuLedGeo.dispose();

  // 3. Articulated Front Service Door (Zeroed Rest Pose + Offset Sink)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.pedCenterY, L.doorHingeZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.010 * S, 2, L.smooth));
  const doorMesh = markNamedPart(makeMesh('kiosk_service_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorD * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
  for (const [ki, ky] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`kiosk_door_hinge_${ki}`, knuckleGeo, matSteel);
    knuckle.position.set(-0.004 * S, ky, 0.002 * S);
    doorLPivot.add(knuckle);
  }
  knuckleGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.016 * S, 10);
  lockCylGeo.rotateX(Math.PI / 2);
  const lockCyl = makeMesh('kiosk_door_lock', lockCylGeo, matSteel);
  lockCyl.position.set(L.doorW - 0.046 * S, 0.08 * S, L.doorD + 0.006 * S);
  doorLOffset.add(lockCyl);
  lockCylGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const doorHandle = makeMesh('kiosk_door_handle', handleGeo, matDarkMetal);
  doorHandle.position.set(L.doorW - 0.046 * S, -0.02 * S, L.doorD + 0.012 * S);
  doorLOffset.add(doorHandle);
  handleGeo.dispose();

  const louverGeo = makeRoundedBox(L.doorW * 0.68, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`kiosk_door_louver_${i + 1}`, louverGeo, matDarkMetal);
    louver.position.set(L.doorW * 0.5, -L.doorH * 0.22 - i * 0.036 * S, L.doorD + 0.005 * S);
    doorLOffset.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('kiosk_door_badge_decal', doorMesh, matDoorBadge, [L.doorW * 0.62, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 4. Swept Side Architectural Cheek Fins (Cohesive Full-Height Silhouette)
  const cheekPts = [
    [-L.pedD * 0.48, L.pedBotY + 0.02 * S],
    [L.pedD * 0.44, L.pedBotY + 0.02 * S],
    [L.deskCenterZ + L.deskD * 0.46, L.deskCenterY],
    [L.headCenterZ + L.headD * 0.42, L.headTopY - 0.04 * S],
    [L.headCenterZ - L.headD * 0.52, L.headTopY - 0.02 * S],
    [-L.pedD * 0.48, L.deskCenterY]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`kiosk_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
    cheek.position.set(sx * (L.pedW * 0.5 + 0.010 * S), 0, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 5. Passenger Counter Desk, Passport Scanner, NFC Terminal & Ticket Dispenser
  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.deskH, L.deskD, 0.018 * S, 2, L.smooth));
  const deskMesh = markNamedPart(makeMesh('kiosk_counter_desk', deskGeo, matBody));
  deskMesh.position.set(0, L.deskCenterY, L.deskCenterZ);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  // Center Boarding Pass & Baggage Tag Dispenser
  const slotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.040 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  const slotBezel = markNamedPart(makeMesh('kiosk_ticket_dispenser', slotBezelGeo, matSteel));
  slotBezel.position.set(0, L.deskCenterY, L.deskCenterZ + L.deskD * 0.5 + 0.006 * S);
  animGroup.add(slotBezel);
  slotBezelGeo.dispose();

  const slotLipGeo = makeRoundedBox(0.105 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const slotLip = makeMesh('kiosk_ticket_slot_lip', slotLipGeo, matRubber);
  slotLip.position.set(0, L.deskCenterY, L.deskCenterZ + L.deskD * 0.5 + 0.017 * S);
  animGroup.add(slotLip);
  slotLipGeo.dispose();

  const ticketGeo = makeRoundedBox(0.088 * S, 0.004 * S, 0.072 * S, 0.0015 * S, 1, 2.0);
  const ticketMesh = markNamedPart(makeMesh('kiosk_boarding_pass', ticketGeo, matPaper));
  ticketMesh.position.set(0, L.deskCenterY - 0.006 * S, L.deskCenterZ + L.deskD * 0.5 + 0.042 * S);
  ticketMesh.rotation.x = 0.22;
  animGroup.add(ticketMesh);
  ticketGeo.dispose();

  // Left Side: Recessed Passport Optical Scanner
  const scanW = Math.min(0.19 * S, L.deskW * 0.34);
  const scanD = 0.14 * S;
  const scanH = 0.028 * S;
  const scanX = -L.deskW * 0.26;
  const scanZ = L.deskCenterZ + L.deskD * 0.5 - 0.095 * S;
  const scanHousingGeo = makeRecessedPanel(scanW, scanH, scanD, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const scanHousing = markNamedPart(makeMesh('kiosk_passport_scanner', scanHousingGeo, matDarkMetal));
  scanHousing.position.set(scanX, L.deskTopY + scanH * 0.5 - 0.006 * S, scanZ);
  animGroup.add(scanHousing);
  scanHousingGeo.dispose();

  const scanBarGeo = makeRoundedBox(scanW - 0.048 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.0);
  const scanBar = makeMesh('kiosk_scanner_led_bar', scanBarGeo, matGlow, false);
  scanBar.position.set(scanX, L.deskTopY + scanH * 0.5 - 0.004 * S, scanZ);
  animGroup.add(scanBar);
  scanBarGeo.dispose();

  const scanGlassGeo = makeRoundedBox(scanW - 0.038 * S, 0.004 * S, scanD - 0.038 * S, 0.001 * S, 1, 2.0);
  const scanGlass = makeMesh('kiosk_scanner_glass', scanGlassGeo, matGlass, false);
  scanGlass.position.set(scanX, L.deskTopY + scanH - 0.009 * S, scanZ);
  animGroup.add(scanGlass);
  scanGlassGeo.dispose();

  // Right Side: Angled Contactless NFC / Payment Pad
  const nfcX = L.deskW * 0.26;
  const nfcZ = L.deskCenterZ + L.deskD * 0.5 - 0.095 * S;
  const nfcGroup = makeGroup('kiosk_nfc_reader_group');
  nfcGroup.position.set(nfcX, L.deskTopY + 0.016 * S, nfcZ);
  nfcGroup.rotation.x = 0.24;
  animGroup.add(nfcGroup);

  const nfcW = Math.min(0.15 * S, L.deskW * 0.26);
  const nfcH = 0.026 * S;
  const nfcD = 0.13 * S;
  const nfcGeo = bakeConvexEdgeHighlight(makeRoundedBox(nfcW, nfcH, nfcD, 0.008 * S, 1, 2.4));
  const nfcMesh = markNamedPart(makeMesh('kiosk_nfc_reader', nfcGeo, matDarkMetal));
  nfcGroup.add(nfcMesh);
  nfcGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_pad_decal', nfcMesh, matNfcDecal, [nfcW * 0.78, nfcD * 0.74], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: nfcGroup
  });

  // 6. Upper Slanted Touchscreen Display Head
  const neckGeo = makeRoundedBox(L.pedW * 0.76, 0.10 * S, L.headD * 0.92, 0.012 * S, 1, 2.3);
  const neckMesh = makeMesh('kiosk_head_riser', neckGeo, matDarkMetal);
  neckMesh.position.set(0, L.deskTopY + 0.032 * S, L.headCenterZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGroup = makeGroup('kiosk_display_head_group');
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  headGroup.rotation.x = L.headTiltX;
  animGroup.add(headGroup);

  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.040 * S, 0.030 * S, 0.014 * S, { upAxis: '+z' });
  const headMesh = markNamedPart(makeMesh('kiosk_display_housing', headGeo, matBody));
  headGroup.add(headMesh);
  headGeo.dispose();

  const screenW = L.headW - 0.088 * S;
  const screenH = L.headH - 0.092 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.010 * S, 0.002 * S, 1, 2.0);
  const screenBack = markNamedPart(makeMesh('kiosk_touchscreen_panel', screenBackGeo, matDarkMetal));
  screenBack.position.set(0, -0.008 * S, L.headD * 0.5 - 0.024 * S);
  headGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('kiosk_screen_ui_decal', screenBack, matScreenUI, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: headGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW + 0.006 * S, screenH + 0.006 * S, 0.005 * S, 0.002 * S, 1, 2.0);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, -0.008 * S, L.headD * 0.5 - 0.006 * S);
  headGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Biometric Camera & Status LED Bar on Top Bezel
  const camBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const camBar = markNamedPart(makeMesh('kiosk_camera_bar', camBarGeo, matDarkMetal));
  camBar.position.set(0, L.headH * 0.5 - 0.022 * S, L.headD * 0.5 + 0.004 * S);
  headGroup.add(camBar);
  camBarGeo.dispose();

  const rLens = 0.007 * S;
  const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.010 * S, 10);
  lensGeo.rotateX(Math.PI / 2);
  const camLens = makeMesh('kiosk_camera_lens', lensGeo, matGlass, false);
  camLens.position.set(0, L.headH * 0.5 - 0.022 * S, L.headD * 0.5 + 0.013 * S);
  headGroup.add(camLens);
  lensGeo.dispose();

  const camLedGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
  const camLed = makeMesh('kiosk_camera_led', camLedGeo, matGlow, false);
  camLed.position.set(0.036 * S, L.headH * 0.5 - 0.022 * S, L.headD * 0.5 + 0.014 * S);
  headGroup.add(camLed);
  camLedGeo.dispose();

  // Rear Head Service Access Plate + 4 Fasteners + Asset Stencil (Back-3/4 Polish)
  const rearHeadPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, L.headH * 0.72, 0.018 * S, 0.008 * S, 1, 2.4));
  const rearHeadPlate = markNamedPart(makeMesh('kiosk_rear_head_plate', rearHeadPlateGeo, matSteel));
  rearHeadPlate.position.set(0, 0, -L.headD * 0.5 - 0.008 * S);
  headGroup.add(rearHeadPlate);
  rearHeadPlateGeo.dispose();

  const rBolt = 0.009 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`kiosk_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matDarkMetal);
      bolt.position.set(sx * (L.headW * 0.33), sy * (L.headH * 0.29), -L.headD * 0.5 - 0.017 * S);
      headGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  mountSurfaceDecal('kiosk_rear_plate_decal', rearHeadPlate, matRearPlate, [L.headW * 0.54, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: headGroup
  });

  // 7. Rear Pedestal Ventilation Grille & Floor Power Conduit (Back-3/4 Polish)
  const rearVentGeo = makeRecessedPanel(L.pedW * 0.66, 0.28 * S, 0.026 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('kiosk_rear_vent_grille', rearVentGeo, matDarkMetal));
  rearVent.position.set(0, L.pedCenterY + 0.12 * S, -L.pedD * 0.5 - 0.010 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearSlatGeo = makeRoundedBox(L.pedW * 0.54, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`kiosk_rear_slat_${i + 1}`, rearSlatGeo, matSteel);
    slat.position.set(0, L.pedCenterY + 0.20 * S - i * 0.052 * S, -L.pedD * 0.5 - 0.018 * S);
    animGroup.add(slat);
  }
  rearSlatGeo.dispose();

  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const conduitBox = makeMesh('kiosk_rear_conduit_box', conduitBoxGeo, matDarkMetal);
  conduitBox.position.set(0, L.pedBotY + 0.10 * S, -L.pedD * 0.5 - 0.018 * S);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const grommetGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.042 * S, 10);
  const grommet = makeMesh('kiosk_cable_grommet', grommetGeo, matRubber);
  grommet.position.set(0, L.footH + L.baseH + 0.014 * S, -L.pedD * 0.5 - 0.036 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 8. Optional Overhead Illuminated Status Beacon (Structure Toggle)
  if (L.hasTopBeacon) {
    for (const sx of [-1, 1]) {
      const mastX = sx * (L.beaconW * 0.34);
      makeStrutBetween(
        `kiosk_beacon_mast_${sx > 0 ? 'l' : 'r'}`,
        [mastX, L.headTopY - 0.03 * S, L.beaconCenterZ],
        [mastX, L.beaconCenterY - L.beaconH * 0.40, L.beaconCenterZ],
        0.014 * S,
        matSteel,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beaconW, L.beaconH, L.beaconD, 0.016 * S, 2, L.smooth));
    const beaconMesh = markNamedPart(makeMesh('kiosk_top_beacon_blade', beaconGeo, matTrim));
    beaconMesh.position.set(0, L.beaconCenterY, L.beaconCenterZ);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();

    const beaconLightGeo = makeRoundedBox(L.beaconW * 0.82, 0.024 * S, L.beaconD * 0.72, 0.008 * S, 1, 2.2);
    const beaconLight = markNamedPart(makeMesh('kiosk_beacon_status_bar', beaconLightGeo, matGlow, false));
    beaconLight.position.set(0, L.beaconCenterY + L.beaconH * 0.5 + 0.008 * S, L.beaconCenterZ);
    animGroup.add(beaconLight);
    beaconLightGeo.dispose();

    mountSurfaceDecal('kiosk_beacon_front_sign', beaconMesh, matBeaconSign, [L.beaconW * 0.86, L.beaconH * 0.74], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('kiosk_beacon_rear_sign', beaconMesh, matBeaconSign, [L.beaconW * 0.86, L.beaconH * 0.74], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 9. Optional Asymmetric Side Luggage-Tag Shelf (Structure Toggle)
  if (L.hasSideShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.012 * S, 2, L.smooth));
    const shelfMesh = markNamedPart(makeMesh('kiosk_side_luggage_shelf', shelfGeo, matSteel));
    shelfMesh.position.set(L.shelfCenterX, L.shelfCenterY, L.shelfCenterZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const matPadGeo = makeRoundedBox(L.shelfW - 0.036 * S, 0.008 * S, L.shelfD - 0.036 * S, 0.004 * S, 1, 2.2);
    const matPad = makeMesh('kiosk_shelf_rubber_pad', matPadGeo, matRubber);
    matPad.position.set(L.shelfCenterX, L.shelfCenterY + L.shelfH * 0.5 + 0.004 * S, L.shelfCenterZ);
    animGroup.add(matPad);
    matPadGeo.dispose();

    for (const sz of [-1, 1]) {
      const braceZ = L.shelfCenterZ + sz * (L.shelfD * 0.30);
      makeStrutBetween(
        `kiosk_shelf_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.pedW * 0.5, L.shelfCenterY - 0.16 * S, braceZ],
        [L.shelfCenterX + L.shelfW * 0.24, L.shelfCenterY - L.shelfH * 0.30, braceZ],
        0.012 * S,
        matDarkMetal,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pedCenterY, L.pedD * 0.5 - 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  const slot1Pos = L.hasSideShelf
    ? [L.shelfCenterX, L.shelfCenterY + L.shelfH * 0.5 + 0.010 * S, L.shelfCenterZ]
    : [0, L.deskTopY + 0.006 * S, L.deskCenterZ + L.deskD * 0.25];
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const topStackY = L.hasTopBeacon ? (L.beaconCenterY + L.beaconH * 0.5 + 0.022 * S) : (L.headTopY + 0.010 * S);
  const topStackZ = L.hasTopBeacon ? L.beaconCenterZ : L.headCenterZ;
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kiosk_main',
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