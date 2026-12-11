// Asset: urban_atm_machine | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban Freestanding ATM Kiosk — Recessed Screen, Keypad Shield, Articulated Vault Door & Cash Tray

export const meta = {
  id: 'urban_atm_machine',
  name: 'Urban ATM Machine',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_terminal',
    'openable_vault',
    'illuminated_night',
    'customizable_colorway'
  ],
  sceneTags: ['urban', 'city', 'atm', 'kiosk', 'banking', 'street', 'terminal', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower armored cash vault cavity for cash cassettes or loot pickups',
    slot_1: 'On sliding cash dispenser tray for dispensed banknotes or card pickups',
    top_stack: 'Top center of ATM marquee roof for mounting cameras, antennas, or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'vault_graphite', 'emerald_civic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    hasCanopy: {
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
      label: 'Metro Blue Street ATM',
      values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 0.84, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lobby ATM',
      values: { colorway: 'vault_graphite', accentColor: '', kioskWidth: 0.72, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Civic Cash Kiosk',
      values: { colorway: 'emerald_civic', accentColor: '', kioskWidth: 1.04, hasCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Illuminated ATM',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskWidth: 0.88, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Maintenance Vault',
      values: { colorway: 'vault_graphite', accentColor: '#FF9E2C', kioskWidth: 0.96, hasCanopy: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_parking_meter',
    'street_vending_machine',
    'sidewalk_safety_bollard',
    'city_bus_stop_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'vault_graphite', 'emerald_civic'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.72, 1.04, 0.84);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    metro_blue:     { body: '#244A7C', trim: '#2E3540', steel: '#B8C4D0', plinth: '#7A828E', accent: '#00E5FF', cash: '#56A846', signBg: '#163259' },
    vault_graphite: { body: '#414954', trim: '#252A32', steel: '#C2CCD6', plinth: '#6E7580', accent: '#FF9E2C', cash: '#4F9E5A', signBg: '#1F242B' },
    emerald_civic:  { body: '#246B53', trim: '#293338', steel: '#BCC8D2', plinth: '#7D858E', accent: '#38F2B0', cash: '#68B458', signBg: '#154436' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = kioskWidth * S;
  const bodyD = 0.62 * S;
  const plinthH = 0.08 * S;
  const lowerH = 0.84 * S;
  const deskY = plinthH + lowerH;
  const deskD = 0.24 * S;
  const upperH = 0.66 * S;
  const upperTopY = deskY + upperH;
  const topperH = 0.24 * S;
  const topperTopY = upperTopY + topperH;
  const canopyY = topperTopY + 0.06 * S;
  const vaultW = bodyW * 0.76;
  const vaultH = lowerH * 0.68;
  const vaultCenterY = plinthH + lowerH * 0.48;
  const vaultRecessD = 0.18 * S;
  const screenW = bodyW * 0.56;
  const screenH = upperH * 0.54;
  const screenCenterY = deskY + upperH * 0.56;
  const cashSlotY = deskY + 0.055 * S;
  const L = strictLayout({
    S, bodyW, bodyD, plinthH, lowerH, deskY, deskD, upperH, upperTopY,
    topperH, topperTopY, canopyY, vaultW, vaultH, vaultCenterY, vaultRecessD,
    screenW, screenH, screenCenterY, cashSlotY, hasCanopy: hasCanopy ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBody = makeMat('mat_atm_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_atm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_atm_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matDarkIron = makeMat('mat_atm_iron', 'metal_hardware', {
    color: '#343B45', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_atm_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_atm_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matCash = makeMat('mat_atm_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.76, metalness: 0.02
  });
  const matKeyRed = makeMat('mat_atm_key_red', 'cloth_accent', { color: '#D64545', roughness: 0.42, metalness: 0.04 });
  const matKeyYellow = makeMat('mat_atm_key_yellow', 'cloth_accent', { color: '#E8B638', roughness: 0.42, metalness: 0.04 });
  const matKeyGreen = makeMat('mat_atm_key_green', 'cloth_accent', { color: '#38A85B', roughness: 0.42, metalness: 0.04 });
  const matEmissive = makeMat('mat_atm_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_atm_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0C2340');
    grad.addColorStop(1, '#123A63');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#0A1D33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO BANK · 24H ATM', w * 0.5, 32, w - 32);

    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SELECT TRANSACTION', w * 0.5, 96, w - 40);

    const btns = [
      ['FAST CASH', 22, 132], ['WITHDRAW', 22, 206], ['BALANCE', 22, 280],
      ['DEPOSIT', w - 202, 132], ['TRANSFER', w - 202, 206], ['RECEIPT', w - 202, 280]
    ];
    for (const [label, bx, by] of btns) {
      ctx2d.fillStyle = '#1C5388';
      ctx2d.fillRect(bx, by, 180, 54);
      ctx2d.strokeStyle = '#6AEBFF';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(bx, by, 180, 54);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, bx + 90, by + 35, 162);
    }

    ctx2d.fillStyle = '#38F2B0';
    ctx2d.fillRect(w * 0.5 - 56, 154, 112, 152);
    ctx2d.fillStyle = '#0C2340';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('$', w * 0.5, 244, 90);
  }, {
    width: 512, height: 384, roughness: 0.24, metalness: 0.04, transparent: false,
    emissive: '#8CE8FF', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#8CE8FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#A8F2FF', nightEmissiveIntensity: 1.15
  });

  const matTopperDecal = makeCanvasDecal('mat_atm_topper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ATM', 36, 108, 220);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(284, 30, 196, 100);
    ctx2d.fillStyle = '#0C2340';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24H CASH', 382, 95, 180);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#D8F8FF', nightEmissiveIntensity: 1.05
  });

  const matSideDecal = makeCanvasDecal('mat_atm_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24/7 EXPRESS', w * 0.5, 52, w - 28);
    ctx2d.fillStyle = '#6AEBFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CONTACTLESS · PIN', w * 0.5, 92, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.10, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_atm_body) matByName.mat_atm_body.color.set(p.body);
    if (matByName.mat_atm_trim) matByName.mat_atm_trim.color.set(p.trim);
    if (matByName.mat_atm_steel) matByName.mat_atm_steel.color.set(p.steel);
    if (matByName.mat_atm_plinth) matByName.mat_atm_plinth.color.set(p.plinth);
    if (matByName.mat_atm_cash) matByName.mat_atm_cash.color.set(p.cash);
    if (matByName.mat_atm_emissive) {
      matByName.mat_atm_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_atm_emissive, aHex, 0.24);
      setNightEmissive(matByName.mat_atm_emissive, aHex, 1.45);
    }
    if (matByName.mat_atm_screen_decal) {
      setDayEmissive(matByName.mat_atm_screen_decal, '#8CE8FF', 0.32);
      setNightEmissive(matByName.mat_atm_screen_decal, '#A8F2FF', 1.15);
    }
    if (matByName.mat_atm_topper_decal) {
      setDayEmissive(matByName.mat_atm_topper_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_atm_topper_decal, '#D8F8FF', 1.05);
    }
  });

  // 1. Precast Concrete Plinth & Kickplate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.08 * S, L.plinthH, L.bodyD + 0.08 * S, 0.014 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('atm_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickGeo = makeRoundedBox(L.bodyW + 0.016 * S, 0.048 * S, L.bodyD + 0.016 * S, 0.008 * S, 1, 2.5);
  const kickMesh = makeMesh('atm_kickplate', kickGeo, matDarkIron);
  kickMesh.position.set(0, L.plinthH + 0.024 * S, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  // 2. Lower Armored Vault Body (Recessed +Z Cavity for Openable Vault Door)
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, (L.bodyW - L.vaultW) * 0.5, L.vaultRecessD, 0.018 * S, { face: '+z' });
  const lowerMesh = markNamedPart(makeMesh('atm_lower_vault', lowerGeo, matBody));
  lowerMesh.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Interior Cash Cassettes inside recessed vault cavity
  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW * 0.72, 0.13 * S, 0.12 * S, 0.012 * S, 1, 2.6));
  const cassetteHandleGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const [ci, cy] of [[1, L.plinthH + 0.22 * S], [2, L.plinthH + 0.40 * S]]) {
    const cas = makeMesh(`atm_vault_cassette_${ci}`, cassetteGeo, matDarkIron);
    cas.position.set(0, cy, L.bodyD * 0.5 - L.vaultRecessD + 0.068 * S);
    animGroup.add(cas);

    const ch = makeMesh(`atm_cassette_handle_${ci}`, cassetteHandleGeo, matSteel);
    ch.position.set(0, cy, L.bodyD * 0.5 - L.vaultRecessD + 0.132 * S);
    animGroup.add(ch);
  }
  cassetteGeo.dispose();
  cassetteHandleGeo.dispose();

  // Articulated Vault Maintenance Door (door_l_pivot on -X viewer-left, opens outward with -Y)
  const doorThick = 0.032 * S;
  const doorW = L.vaultW - 0.016 * S;
  const doorH = L.vaultH - 0.016 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -doorW * 0.5, L.vaultCenterY, L.bodyD * 0.5 + 0.004 * S
  ], {
    role: 'vault_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.35, 0] });

  const vaultDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.012 * S, 2, smooth));
  const vaultDoorMesh = markNamedPart(makeMesh('atm_vault_door', vaultDoorGeo, matSteel));
  vaultDoorMesh.position.set(doorW * 0.5, 0, -doorThick * 0.45);
  doorLOffset.add(vaultDoorMesh);
  vaultDoorGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.014 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const vaultDial = makeMesh('atm_vault_dial', dialGeo, matDarkIron);
  vaultDial.rotation.x = Math.PI * 0.5;
  vaultDial.position.set(doorW * 0.78, 0.06 * S, 0.004 * S);
  doorLOffset.add(vaultDial);
  dialGeo.dispose();

  const vaultHandleGeo = makeRoundedBox(0.026 * S, 0.13 * S, 0.032 * S, 0.008 * S, 1, 2.5);
  const vaultHandle = makeMesh('atm_vault_handle', vaultHandleGeo, matTrim);
  vaultHandle.position.set(doorW * 0.84, -0.08 * S, 0.018 * S);
  doorLOffset.add(vaultHandle);
  vaultHandleGeo.dispose();

  // Hinge knuckles bridging door_l_pivot to cabinet jamb
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.065 * S, 10);
  for (const [ki, ky] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
    const kn = makeMesh(`atm_vault_hinge_${ki}`, knuckleGeo, matDarkIron);
    kn.position.set(-doorW * 0.5 - 0.006 * S, L.vaultCenterY + ky, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 3. Ergonomic Cantilevered Desk Shelf, Keypad, Privacy Shroud & Cash Dispenser
  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.02 * S, 0.075 * S, L.bodyD + L.deskD, 0.016 * S, 2, smooth));
  const deskMesh = markNamedPart(makeMesh('atm_desk_console', deskGeo, matTrim));
  deskMesh.position.set(0, L.deskY, L.deskD * 0.5);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  // Recessed stainless keypad tray
  const padW = 0.24 * S;
  const padD = 0.16 * S;
  const padTrayGeo = makeRecessedPanel(padW, 0.028 * S, padD, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
  const padTray = markNamedPart(makeMesh('atm_keypad_tray', padTrayGeo, matSteel));
  padTray.position.set(-L.bodyW * 0.14, L.deskY + 0.044 * S, L.bodyD * 0.5 + L.deskD * 0.52);
  animGroup.add(padTray);
  padTrayGeo.dispose();

  // Tactile 4x4 PIN keys (including color-coded Cancel/Clear/Enter)
  const keyGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      let kMat = matSteel;
      if (col === 3 && row === 0) kMat = matKeyRed;
      else if (col === 3 && row === 1) kMat = matKeyYellow;
      else if (col === 3 && row === 2) kMat = matKeyGreen;
      const key = makeMesh(`atm_key_${row}_${col}`, keyGeo, kMat, false);
      key.position.set(
        -L.bodyW * 0.14 + (col - 1.5) * 0.046 * S,
        L.deskY + 0.054 * S,
        L.bodyD * 0.5 + L.deskD * 0.52 + (row - 1.5) * 0.032 * S
      );
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  // Keypad Privacy Hood cheeks (flanking keypad)
  const shroudPts = [[0, 0], [0.15 * S, 0], [0.15 * S, 0.06 * S], [0.04 * S, 0.125 * S], [0, 0.125 * S]];
  const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const [si, sx] of [['l', -L.bodyW * 0.14 + padW * 0.5 + 0.008 * S], ['r', -L.bodyW * 0.14 - padW * 0.5 - 0.008 * S]]) {
    const sh = makeMesh(`atm_pin_shield_${si}`, shroudGeo, matTrim);
    sh.position.set(sx, L.deskY + 0.036 * S, L.bodyD * 0.5 + L.deskD * 0.10);
    animGroup.add(sh);
  }
  shroudGeo.dispose();

  // Cash Dispenser Hood & Prismatic Sliding Cash Tray (drawer_cash_pivot)
  const dispHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.075 * S, 0.10 * S, 0.018 * S, 0.075 * S, 0.008 * S, { face: '+z' }));
  const dispHood = markNamedPart(makeMesh('atm_cash_dispenser_bezel', dispHoodGeo, matDarkIron));
  dispHood.position.set(L.bodyW * 0.21, L.cashSlotY + 0.022 * S, L.bodyD * 0.5 + 0.045 * S);
  animGroup.add(dispHood);
  dispHoodGeo.dispose();

  const drawerCashPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [
    L.bodyW * 0.21, L.cashSlotY + 0.018 * S, L.bodyD * 0.5 + 0.045 * S
  ], {
    role: 'cash_dispenser_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.095 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerCashOffset = makeOffsetGroup(drawerCashPivot, 'drawer_cash_open_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.095 * S] });

  const shutterGeo = makeRoundedBox(0.19 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const shutterMesh = makeMesh('atm_cash_shutter', shutterGeo, matSteel);
  shutterMesh.position.set(0, 0, 0.036 * S);
  drawerCashOffset.add(shutterMesh);
  shutterGeo.dispose();

  const billGeo = makeRoundedBox(0.155 * S, 0.014 * S, 0.088 * S, 0.003 * S, 1, 2.2);
  const billMesh = markNamedPart(makeMesh('atm_banknote_stack', billGeo, matCash));
  billMesh.position.set(0, 0.002 * S, -0.014 * S);
  drawerCashOffset.add(billMesh);
  billGeo.dispose();

  // 4. Upper Display Cabinet, Recessed Screen, Protective Glass, Card Reader & Receipt Slot
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, (L.bodyW - L.screenW - 0.14 * S) * 0.5, 0.095 * S, 0.018 * S, { face: '+z' });
  const upperMesh = markNamedPart(makeMesh('atm_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.deskY + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Inner Stainless Fascia Plate inside upper recess
  const fasciaZ = L.bodyD * 0.5 - 0.082 * S;
  const fasciaGeo = makeRoundedBox(L.screenW + 0.14 * S, L.upperH - 0.09 * S, 0.018 * S, 0.008 * S, 1, 2.4);
  const fasciaMesh = markNamedPart(makeMesh('atm_screen_fascia', fasciaGeo, matSteel));
  fasciaMesh.position.set(0, L.screenCenterY, fasciaZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Screen backing bezel + 512x384 UI Decal + Front Protective Glass
  const screenBackGeo = makeRoundedBox(L.screenW + 0.02 * S, L.screenH + 0.02 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('atm_screen_panel', screenBackGeo, matTrim));
  screenBack.position.set(-0.045 * S, L.screenCenterY, fasciaZ + 0.016 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('atm_screen_ui_decal', screenBack, matScreenDecal, [L.screenW - 0.01 * S, L.screenH - 0.01 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW, L.screenH, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('atm_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(-0.045 * S, L.screenCenterY, fasciaZ + 0.036 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Flanking Screen Function Soft-Keys (3 left, 3 right)
  const softKeyGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const sk = makeMesh(`atm_softkey_${sx > 0 ? 'l' : 'r'}_${i + 1}`, softKeyGeo, matDarkIron, false);
      sk.position.set(
        -0.045 * S + sx * (L.screenW * 0.5 + 0.028 * S),
        L.screenCenterY + (1 - i) * 0.088 * S,
        fasciaZ + 0.022 * S
      );
      animGroup.add(sk);
    }
  }
  softKeyGeo.dispose();

  // Motorized Card Reader Module + Illuminated Status Ring (right side of fascia)
  const cardX = L.bodyW * 0.34;
  const cardBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.042 * S, 0.012 * S, 1, 2.6));
  const cardBezel = markNamedPart(makeMesh('atm_card_reader', cardBezelGeo, matTrim));
  cardBezel.position.set(cardX, L.screenCenterY + 0.06 * S, fasciaZ + 0.032 * S);
  animGroup.add(cardBezel);
  cardBezelGeo.dispose();

  const cardLedGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const cardLed = makeMesh('atm_card_led', cardLedGeo, matEmissive, false);
  cardLed.position.set(cardX, L.screenCenterY + 0.088 * S, fasciaZ + 0.052 * S);
  animGroup.add(cardLed);
  cardLedGeo.dispose();

  // Receipt Printer Slot below card reader
  const receiptGeo = makeRoundedBox(0.105 * S, 0.052 * S, 0.028 * S, 0.008 * S, 1, 2.4);
  const receiptSlot = makeMesh('atm_receipt_slot', receiptGeo, matDarkIron);
  receiptSlot.position.set(cardX, L.screenCenterY - 0.085 * S, fasciaZ + 0.024 * S);
  animGroup.add(receiptSlot);
  receiptGeo.dispose();

  // Pinhole Security Camera above screen
  const camHousingGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const camHousing = makeMesh('atm_pinhole_camera', camHousingGeo, matDarkIron);
  camHousing.rotation.x = Math.PI * 0.5;
  camHousing.position.set(-0.045 * S, L.upperTopY - 0.048 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(camHousing);
  camHousingGeo.dispose();

  // 5. Illuminated Topper Sign Lightbox
  const topperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.02 * S, L.topperH, L.bodyD + 0.02 * S, 0.016 * S, 2, smooth));
  const topperMesh = markNamedPart(makeMesh('atm_topper_lightbox', topperGeo, matTrim));
  topperMesh.position.set(0, L.upperTopY + L.topperH * 0.5, 0);
  animGroup.add(topperMesh);
  topperGeo.dispose();

  mountSurfaceDecal('atm_topper_sign_decal', topperMesh, matTopperDecal, [L.bodyW - 0.06 * S, L.topperH - 0.05 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Glowing accent trim strip along topper brow
  const ledStripGeo = makeRoundedBox(L.bodyW - 0.04 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const ledStrip = makeMesh('atm_topper_led_strip', ledStripGeo, matEmissive, false);
  ledStrip.position.set(0, L.upperTopY + 0.014 * S, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 6. Side & Rear Architectural Polish (4-View Completeness + Hero Asymmetry)
  // Recessed side ventilation grilles on +X and -X
  const ventLGeo = makeRecessedPanel(0.036 * S, 0.24 * S, 0.28 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '+x' });
  const ventL = makeMesh('atm_side_vent_l', ventLGeo, matDarkIron);
  ventL.position.set(L.bodyW * 0.5 + 0.006 * S, L.plinthH + 0.36 * S, -0.04 * S);
  animGroup.add(ventL);
  ventLGeo.dispose();

  const ventRGeo = makeRecessedPanel(0.036 * S, 0.24 * S, 0.28 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '-x' });
  const ventR = makeMesh('atm_side_vent_r', ventRGeo, matDarkIron);
  ventR.position.set(-L.bodyW * 0.5 - 0.006 * S, L.plinthH + 0.36 * S, -0.04 * S);
  animGroup.add(ventR);
  ventRGeo.dispose();

  // Side branding plaque on +X left flank
  mountSurfaceDecal('atm_side_brand_decal', upperMesh, matSideDecal, [0.36 * S, 0.18 * S], {
    face: '+x',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hero Asymmetric Accent: Side-mounted Stainless Receipt Trash Bin on -X right flank
  const binW = 0.16 * S;
  const binH = 0.38 * S;
  const binD = 0.22 * S;
  const binGeo = makeRecessedPanel(binW, binH, binD, 0.018 * S, 0.22 * S, 0.012 * S, { upAxis: '+y' });
  const binMesh = markNamedPart(makeMesh('atm_receipt_bin', binGeo, matSteel));
  binMesh.position.set(-L.bodyW * 0.5 - binW * 0.5 - 0.008 * S, L.plinthH + 0.44 * S, 0.04 * S);
  animGroup.add(binMesh);
  binGeo.dispose();

  const binBracket = makeStrutBetween(
    'atm_bin_bracket',
    [-L.bodyW * 0.5 + 0.015 * S, L.plinthH + 0.44 * S, 0.04 * S],
    [-L.bodyW * 0.5 - binW * 0.5, L.plinthH + 0.44 * S, 0.04 * S],
    0.022 * S, matDarkIron, { parent: animGroup }
  );
  binBracket.castShadow = true;

  // Rear Service Panel & Armored Power Conduit (back_34 detail)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.72, L.lowerH * 0.64, 0.036 * S, 0.032 * S, 0.018 * S, 0.008 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('atm_rear_service_panel', rearPanelGeo, matDarkIron));
  rearPanel.position.set(0, L.plinthH + L.lowerH * 0.52, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  makeStrutBetween(
    'atm_rear_conduit',
    [L.bodyW * 0.28, L.plinthH, -L.bodyD * 0.5 - 0.032 * S],
    [L.bodyW * 0.28, L.upperTopY - 0.08 * S, -L.bodyD * 0.5 - 0.032 * S],
    0.020 * S, matSteel, { parent: animGroup }
  );

  // 7. Optional Cantilevered Weather Canopy, Struts & Downlight (Structure Knob)
  let roofTopY = L.topperTopY;
  if (hasCanopy) {
    const canopyW = L.bodyW + 0.22 * S;
    const canopyD = L.bodyD + 0.44 * S;
    const canopyRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.068 * S, canopyD, 0.018 * S, 2, smooth));
    const canopyRoof = markNamedPart(makeMesh('atm_weather_canopy', canopyRoofGeo, matBody));
    canopyRoof.position.set(0, L.canopyY, 0.16 * S);
    animGroup.add(canopyRoof);
    canopyRoofGeo.dispose();

    const downlightGeo = makeRoundedBox(L.bodyW * 0.70, 0.016 * S, 0.052 * S, 0.004 * S, 1, 2.2);
    const downlight = makeMesh('atm_canopy_downlight', downlightGeo, matEmissive, false);
    downlight.position.set(0, L.canopyY - 0.038 * S, L.bodyD * 0.5 + 0.16 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();

    for (const [si, sx] of [['l', L.bodyW * 0.44], ['r', -L.bodyW * 0.44]]) {
      makeStrutBetween(
        `atm_canopy_strut_${si}`,
        [sx, L.upperTopY + 0.02 * S, L.bodyD * 0.5 - 0.04 * S],
        [sx, L.canopyY - 0.01 * S, L.bodyD * 0.5 + 0.28 * S],
        0.022 * S, matSteel, { embed: 0.018 * S, parent: animGroup }
      );
      makeStrutBetween(
        `atm_canopy_post_${si}`,
        [sx, L.topperTopY - 0.02 * S, -0.06 * S],
        [sx, L.canopyY - 0.01 * S, -0.06 * S],
        0.026 * S, matDarkIron, { embed: 0.018 * S, parent: animGroup }
      );
    }
    roofTopY = L.canopyY + 0.034 * S;
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.30 * S, L.bodyD * 0.5 - L.vaultRecessD + 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerCashOffset, [0, 0.018 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerMesh, deskMesh, upperMesh, topperMesh], {
    name: 'col_atm_kiosk_body',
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