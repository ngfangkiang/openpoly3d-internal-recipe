// Asset: urban_cash_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized urban street ATM & cash dispenser kiosk with recessed display bay,
// articulated cash shutter + sliding banknote tray, rear service door, and optional weather canopy.

export const meta = {
  id: 'urban_cash_kiosk',
  name: 'Urban Cash Kiosk',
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
  affordances: ['placeable_floor', 'interactive_terminal', 'illuminated_signage', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'kiosk', 'atm', 'cash', 'terminal', 'street_prop', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding cash tray for banknote stacks, receipts, or loot pickups',
    top_stack: 'Top crown or canopy roof for security dome camera, beacon, or mini signage',
    slot_1: 'Front counter ledge for bank card, phone, or small handheld prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_cobalt',
      options: ['metro_cobalt', 'civic_emerald', 'midnight_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.55,
      max: 2.20,
      step: 0.05
    },
    hasWeatherCanopy: {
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
      label: 'Metro Cobalt Kiosk',
      values: { colorway: 'metro_cobalt', accentColor: '', kioskHeight: 1.88, hasWeatherCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Terminal',
      values: { colorway: 'civic_emerald', accentColor: '', kioskHeight: 1.55, hasWeatherCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plaza Cash Hub',
      values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', kioskHeight: 2.20, hasWeatherCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated ATM',
      values: { colorway: 'midnight_amber', accentColor: '#FF9E2C', kioskHeight: 1.95, hasWeatherCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Dispensing Kiosk',
      values: { colorway: 'civic_emerald', accentColor: '#3FB950', kioskHeight: 1.75, hasWeatherCanopy: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_ticket_machine',
    'urban_payphone_booth',
    'city_bus_stop_sign',
    'illuminated_street_bollard'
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

  const colorway = pick(options.colorway, ['metro_cobalt', 'civic_emerald', 'midnight_amber'], 'metro_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.55, 2.20, 1.88);
  const hasWeatherCanopy = options.hasWeatherCanopy !== undefined ? Boolean(options.hasWeatherCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasWeatherCanopy, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_cobalt:   { body: '#28528A', trim: '#2E3540', plinth: '#5C6470', steel: '#BCC6D1', brass: '#D4A24C', accent: '#00E5FF', cash: '#4EA664' },
    civic_emerald:  { body: '#266B56', trim: '#2A3338', plinth: '#626970', steel: '#C2CCD4', brass: '#DFB15B', accent: '#3FB950', cash: '#56B36E' },
    midnight_amber: { body: '#363D4D', trim: '#222730', plinth: '#4E5561', steel: '#AEB9C6', brass: '#E0A33E', accent: '#FF9E2C', cash: '#53A666' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_cobalt;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = kioskHeight * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.10 * S;
  const plinthD = 0.74 * S;
  const bodyW = 0.74 * S;
  const bodyD = 0.60 * S;
  const lowerCabH = totalH * 0.43;
  const ledgeH = 0.072 * S;
  const ledgeY = plinthH + lowerCabH + ledgeH * 0.42;
  const upperCabH = totalH * 0.39;
  const upperD = 0.46 * S;
  const upperZ = -0.055 * S;
  const upperFrontZ = upperZ + upperD * 0.5;
  const upperCenterY = ledgeY + ledgeH * 0.45 + upperCabH * 0.5;
  const crownH = totalH * 0.13;
  const crownY = ledgeY + ledgeH * 0.45 + upperCabH + crownH * 0.46;
  const topY = crownY + crownH * 0.5;
  const shutterW = 0.34 * S;
  const shutterH = 0.105 * S;
  const bayCenterY = plinthH + lowerCabH * 0.72;
  const bayFrontZ = bodyD * 0.5;
  const shutterHingeY = bayCenterY + shutterH * 0.5 + 0.008 * S;
  const shutterHingeZ = bayFrontZ + 0.058 * S;
  const rearDoorW = 0.44 * S;
  const rearDoorH = lowerCabH * 0.68;
  const rearBayY = plinthH + lowerCabH * 0.50;
  const rearBayZ = -bodyD * 0.5 - 0.020 * S;
  const canopyW = bodyW + 0.24 * S;
  const canopyD = bodyD + 0.34 * S;
  const canopyH = 0.068 * S;
  const canopyY = topY + 0.085 * S;
  const rBollard = 0.044 * S;
  const rCam = 0.014 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, bodyW, bodyD, lowerCabH, ledgeH, ledgeY,
    upperCabH, upperD, upperZ, upperFrontZ, upperCenterY, crownH, crownY, topY,
    shutterW, shutterH, bayCenterY, bayFrontZ, shutterHingeY, shutterHingeZ,
    rearDoorW, rearDoorH, rearBayY, rearBayZ, canopyW, canopyD, canopyH, canopyY,
    rBollard, rCam, hasWeatherCanopy
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.14,
    microTexture: true, microKind: 'rubber', normalScale: 0.32
  });
  const matPlinth = makeMat('mat_kiosk_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.48
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.24
  });
  const matBrass = makeMat('mat_kiosk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_kiosk_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCash = makeMat('mat_kiosk_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.28
  });
  const matBtnRed = makeMat('mat_btn_red', 'cloth_accent', { color: '#D94141', roughness: 0.46, metalness: 0.04 });
  const matBtnAmber = makeMat('mat_btn_amber', 'cloth_accent', { color: '#E6A12E', roughness: 0.46, metalness: 0.04 });
  const matBtnGreen = makeMat('mat_btn_green', 'cloth_accent', { color: '#38A85B', roughness: 0.46, metalness: 0.04 });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0C1E35');
    grad.addColorStop(1, '#123354');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.fillStyle = '#071829';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO BANK · 24H', 22, 28, w - 130);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ATM', w - 22, 28, 90);

    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SELECT FAST CASH', w * 0.5, 98, w - 48);

    const pills = [
      ['$20', 26, 134], ['$50', 26, 206], ['$100', 26, 278],
      ['$200', w - 186, 134], ['BALANCE', w - 186, 206], ['DEPOSIT', w - 186, 278]
    ];
    for (const [label, px, py] of pills) {
      ctx2d.fillStyle = '#194A75';
      ctx2d.fillRect(px, py, 160, 52);
      ctx2d.strokeStyle = '#5EE4FF';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(px, py, 160, 52);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, px + 80, py + 28, 144);
    }

    ctx2d.fillStyle = '#0A2540';
    ctx2d.fillRect(204, 152, 104, 158);
    ctx2d.strokeStyle = '#38A85B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(204, 152, 104, 158);
    ctx2d.fillStyle = '#7CFFB2';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('$', 256, 224, 84);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('READY', 256, 278, 90);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.18, metalness: 0.05,
    emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.95 : 0.32,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#6CE5FF', nightEmissiveIntensity: 0.95
  });

  const matMarqueeDecal = makeCanvasDecal('mat_kiosk_marquee_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111C2D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(26, 24, 78, h - 48);
    ctx2d.fillStyle = '#0A1624';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$', 65, h * 0.52, 66);
    ctx2d.fillStyle = '#F2FAFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CASH · ATM 24H', 124, h * 0.52, w - 148);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.20, metalness: 0.05,
    emissive: '#6EE7FF', emissiveIntensity: nightMode ? 1.10 : 0.25,
    dayEmissive: '#6EE7FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#6EE7FF', nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matServiceDecal = makeCanvasDecal('mat_kiosk_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(10, 10, w - 20, 52);
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, 36, w - 36);
    ctx2d.fillStyle = '#1D2228';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('240V · ALARMED', w * 0.5, 114, w - 36);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('UNIT #UK-042', w * 0.5, 168, w - 36);
  }, { width: 256, height: 224, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_cobalt;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_plinth) matByName.mat_kiosk_plinth.color.set(p.plinth);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_brass) matByName.mat_kiosk_brass.color.set(p.brass);
    if (matByName.mat_kiosk_cash) matByName.mat_kiosk_cash.color.set(p.cash);
    if (matByName.mat_kiosk_emissive) {
      matByName.mat_kiosk_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_kiosk_emissive, aHex, 0.24);
      setNightEmissive(matByName.mat_kiosk_emissive, aHex, 1.45);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#38B6FF', 0.32);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#6CE5FF', 0.95);
    }
    if (matByName.mat_kiosk_marquee_ui) {
      setDayEmissive(matByName.mat_kiosk_marquee_ui, aHex, 0.25);
      setNightEmissive(matByName.mat_kiosk_marquee_ui, aHex, 1.10);
    }
  });

  // 1. Primary Structural Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.020 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Lower Safe Vault & Side Trim Rails
  const vaultGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerCabH, L.bodyD, 0.024 * S, 2, smooth));
  const vaultMesh = markNamedPart(makeMesh('kiosk_lower_vault', vaultGeo, matBody));
  vaultMesh.position.set(0, L.plinthH + L.lowerCabH * 0.5 - 0.008 * S, 0);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  const kickGeo = makeRoundedBox(L.bodyW + 0.018 * S, 0.065 * S, L.bodyD + 0.018 * S, 0.012 * S, 2, smooth);
  const kickPlate = makeMesh('kiosk_kick_plate', kickGeo, matTrim);
  kickPlate.position.set(0, L.plinthH + 0.028 * S, 0);
  animGroup.add(kickPlate);
  kickGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.lowerCabH * 0.76, 0.055 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`vault_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.plinthH + L.lowerCabH * 0.50, 0.02 * S);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  // 3. Front Recessed Cash Dispenser Bay, Hinged Shutter & Sliding Cash Tray
  const cashBayGeo = makeRecessedPanel(L.shutterW + 0.08 * S, L.shutterH + 0.068 * S, 0.084 * S, 0.026 * S, 0.052 * S, 0.010 * S, { upAxis: '+z' });
  const cashBayMesh = markNamedPart(makeMesh('kiosk_cash_bay', cashBayGeo, matTrim));
  cashBayMesh.position.set(0, L.bayCenterY, L.bayFrontZ + 0.022 * S);
  animGroup.add(cashBayMesh);
  cashBayGeo.dispose();

  const cashTrayPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.bayCenterY - 0.024 * S, L.bayFrontZ + 0.022 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.13 * S] },
    defaultOpenRatio: openAmount
  }));
  const cashTrayOffset = makeOffsetGroup(cashTrayPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * 0.125 * S] });

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW - 0.028 * S, 0.020 * S, 0.095 * S, 0.006 * S, 1, 2.8));
  const trayMesh = makeMesh('cash_dispenser_tray', trayGeo, matSteel);
  trayMesh.position.set(0, 0, 0.012 * S);
  cashTrayOffset.add(trayMesh);
  trayGeo.dispose();

  const noteGeo = makeRoundedBox(0.145 * S, 0.008 * S, 0.066 * S, 0.002 * S, 1, 2.5);
  const bandGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.068 * S, 0.002 * S, 1, 2.5);
  for (const [bi, bx, by, rz] of [[1, -0.045, 0.014, 0.04], [2, 0.042, 0.016, -0.05]]) {
    const bill = makeMesh(`cash_banknote_stack_${bi}`, noteGeo, matCash);
    bill.position.set(bx * S, by * S, 0.018 * S);
    bill.rotation.y = rz;
    cashTrayOffset.add(bill);
    const band = makeMesh(`cash_band_${bi}`, bandGeo, matBrass);
    band.position.set(bx * S, by * S, 0.018 * S);
    band.rotation.y = rz;
    cashTrayOffset.add(band);
  }
  noteGeo.dispose();
  bandGeo.dispose();

  const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [0, L.shutterHingeY, L.shutterHingeZ], {
    role: 'shutter_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, 0.018 * S, 0.006 * S, 1, 2.8));
  const shutterMesh = markNamedPart(makeMesh('kiosk_cash_shutter', shutterGeo, matSteel));
  shutterMesh.position.set(0, -L.shutterH * 0.5, 0);
  shutterOffset.add(shutterMesh);
  shutterGeo.dispose();

  const shutterGripGeo = makeRoundedBox(L.shutterW * 0.48, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  const shutterGrip = makeMesh('cash_shutter_lip', shutterGripGeo, matEmissive, false);
  shutterGrip.position.set(0, -L.shutterH + 0.016 * S, 0.011 * S);
  shutterOffset.add(shutterGrip);
  shutterGripGeo.dispose();

  // 4. Rear (-Z) Recessed Service Bay, Interior Conduit & Outward-Swinging Service Door
  const rearBayGeo = makeRecessedPanel(L.rearDoorW + 0.06 * S, L.rearDoorH + 0.06 * S, 0.080 * S, 0.026 * S, 0.048 * S, 0.008 * S, { upAxis: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('kiosk_rear_service_bay', rearBayGeo, matTrim));
  rearBayMesh.position.set(0, L.rearBayY, L.rearBayZ);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const psuGeo = makeRoundedBox(L.rearDoorW * 0.52, L.rearDoorH * 0.34, 0.026 * S, 0.006 * S, 1, 2.6);
  const psuMesh = makeMesh('rear_power_module', psuGeo, matSteel);
  psuMesh.position.set(-0.04 * S, L.rearBayY + 0.04 * S, L.rearBayZ - 0.004 * S);
  animGroup.add(psuMesh);
  psuGeo.dispose();

  const cableGeo = makeTaperedTube(
    [[0.07 * S, L.rearBayY + 0.08 * S, L.rearBayZ - 0.006 * S], [0.09 * S, L.rearBayY - 0.02 * S, L.rearBayZ - 0.012 * S], [0.05 * S, L.rearBayY - 0.14 * S, L.rearBayZ - 0.004 * S]],
    0.011 * S, 10, 6
  );
  const cableMesh = makeMesh('rear_power_conduit', cableGeo, matBrass);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const rearDoorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.rearDoorW * 0.5, L.rearBayY, L.rearBayZ - 0.042 * S], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 0] },
    defaultOpenRatio: 0
  }));
  const rearDoorOffset = makeOffsetGroup(rearDoorPivot, 'door_l_offset', { rot: [0, -openAmount * 0.22, 0] });

  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.022 * S, 0.008 * S, 1, 2.8));
  const rearDoorMesh = markNamedPart(makeMesh('kiosk_rear_service_door', rearDoorGeo, matBody));
  rearDoorMesh.position.set(-L.rearDoorW * 0.5, 0, -0.011 * S);
  rearDoorOffset.add(rearDoorMesh);
  rearDoorGeo.dispose();

  const rearHandleGeo = makeRoundedBox(0.018 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const rearHandle = makeMesh('rear_door_handle', rearHandleGeo, matSteel);
  rearHandle.position.set(-L.rearDoorW + 0.042 * S, 0, -0.028 * S);
  rearDoorOffset.add(rearHandle);
  rearHandleGeo.dispose();

  mountSurfaceDecal('rear_service_warning', rearDoorMesh, matServiceDecal, [0.16 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: rearDoorOffset
  });

  // 5. Ergonomic Keypad Counter Ledge, Tactile PIN Pad & NFC Tap Reader
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04 * S, L.ledgeH, L.bodyD + 0.14 * S, 0.020 * S, 2, smooth));
  const ledgeMesh = markNamedPart(makeMesh('kiosk_counter_ledge', ledgeGeo, matTrim));
  ledgeMesh.position.set(0, L.ledgeY, 0.055 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const keypadPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.022 * S, 0.15 * S, 0.008 * S, 1, 2.8));
  const keypadPlate = markNamedPart(makeMesh('kiosk_keypad_plate', keypadPlateGeo, matSteel));
  keypadPlate.position.set(-0.09 * S, L.ledgeY + L.ledgeH * 0.5 + 0.006 * S, 0.255 * S);
  keypadPlate.rotation.x = 0.16;
  animGroup.add(keypadPlate);
  keypadPlateGeo.dispose();

  const keyRowGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.6);
  for (const [ri, rz] of [[1, -0.042], [2, -0.014], [3, 0.014], [4, 0.042]]) {
    const row = makeMesh(`keypad_row_${ri}`, keyRowGeo, matTrim);
    row.position.set(-0.125 * S, L.ledgeY + L.ledgeH * 0.5 + 0.016 * S - rz * 0.16 * S, 0.255 * S + rz * S);
    row.rotation.x = 0.16;
    animGroup.add(row);
  }
  keyRowGeo.dispose();

  const actionBtnGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (const [bn, bz, bMat] of [['cancel', -0.036, matBtnRed], ['clear', 0.0, matBtnAmber], ['enter', 0.036, matBtnGreen]]) {
    const btn = makeMesh(`keypad_btn_${bn}`, actionBtnGeo, bMat);
    btn.position.set(-0.022 * S, L.ledgeY + L.ledgeH * 0.5 + 0.016 * S - bz * 0.16 * S, 0.255 * S + bz * S);
    btn.rotation.x = 0.16;
    animGroup.add(btn);
  }
  actionBtnGeo.dispose();

  const nfcPadGeo = makeRoundedBox(0.13 * S, 0.018 * S, 0.12 * S, 0.008 * S, 1, 2.6);
  const nfcPad = markNamedPart(makeMesh('kiosk_nfc_pad', nfcPadGeo, matBody));
  nfcPad.position.set(0.18 * S, L.ledgeY + L.ledgeH * 0.5 + 0.006 * S, 0.255 * S);
  nfcPad.rotation.x = 0.14;
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(0.032 * S, 0.005 * S, 8, 16);
  const nfcRing = makeMesh('kiosk_nfc_ring', nfcRingGeo, matEmissive, false);
  nfcRing.position.set(0.18 * S, L.ledgeY + L.ledgeH * 0.5 + 0.017 * S, 0.255 * S);
  nfcRing.rotation.x = Math.PI * 0.5 + 0.14;
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  // 6. Upper Display Housing, Recessed Screen Bay, Softkeys, Card/Receipt Slots & Privacy Fins
  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.upperCabH, L.upperD, 0.024 * S, 2, smooth));
  const upperMesh = markNamedPart(makeMesh('kiosk_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.upperCenterY, L.upperZ);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const screenW = 0.42 * S;
  const screenH = Math.min(0.34 * S, L.upperCabH * 0.56);
  const screenY = L.upperCenterY + 0.02 * S;
  const screenX = -0.055 * S;

  const screenBayGeo = makeRecessedPanel(screenW + 0.056 * S, screenH + 0.056 * S, 0.064 * S, 0.026 * S, 0.038 * S, 0.010 * S, { upAxis: '+z' });
  const screenBayMesh = markNamedPart(makeMesh('kiosk_screen_bay', screenBayGeo, matTrim));
  screenBayMesh.position.set(screenX, screenY, L.upperFrontZ + 0.014 * S);
  animGroup.add(screenBayMesh);
  screenBayGeo.dispose();

  mountSurfaceDecal('kiosk_screen_ui', screenBayMesh, matScreenDecal, [screenW - 0.008 * S, screenH - 0.008 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.034 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW + 0.006 * S, screenH + 0.006 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassMesh = makeMesh('kiosk_screen_glass', glassGeo, matGlass, false);
  glassMesh.position.set(screenX, screenY, L.upperFrontZ + 0.032 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const softkeyGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let ki = 0; ki < 3; ki++) {
      const ky = screenY + (1 - ki) * (screenH * 0.25);
      const sk = makeMesh(`screen_softkey_${sx > 0 ? 'l' : 'r'}_${ki + 1}`, softkeyGeo, matSteel);
      sk.position.set(screenX + sx * (screenW * 0.5 + 0.014 * S), ky, L.upperFrontZ + 0.044 * S);
      animGroup.add(sk);
    }
  }
  softkeyGeo.dispose();

  // Right-side Card Reader & Receipt Dispenser Modules
  const cardModuleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const cardModule = markNamedPart(makeMesh('kiosk_card_reader', cardModuleGeo, matTrim));
  cardModule.position.set(0.245 * S, screenY - 0.045 * S, L.upperFrontZ + 0.014 * S);
  animGroup.add(cardModule);
  cardModuleGeo.dispose();

  const cardGlowGeo = makeRoundedBox(0.072 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const cardGlow = makeMesh('kiosk_card_slot_glow', cardGlowGeo, matEmissive, false);
  cardGlow.position.set(0.245 * S, screenY - 0.045 * S, L.upperFrontZ + 0.036 * S);
  animGroup.add(cardGlow);
  cardGlowGeo.dispose();

  const receiptModuleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.082 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const receiptModule = markNamedPart(makeMesh('kiosk_receipt_dispenser', receiptModuleGeo, matSteel));
  receiptModule.position.set(0.245 * S, screenY + 0.085 * S, L.upperFrontZ + 0.012 * S);
  animGroup.add(receiptModule);
  receiptModuleGeo.dispose();

  const receiptStubGeo = makeRoundedBox(0.056 * S, 0.005 * S, 0.034 * S, 0.001 * S, 1, 2.4);
  const receiptStub = makeMesh('kiosk_receipt_stub', receiptStubGeo, matCash);
  receiptStub.position.set(0.245 * S, screenY + 0.082 * S, L.upperFrontZ + 0.040 * S);
  receiptStub.rotation.x = 0.25;
  animGroup.add(receiptStub);
  receiptStubGeo.dispose();

  // Security Camera Lens & Privacy Side Fins
  const camBezelGeo = new THREE.CylinderGeometry(L.rCam * 1.45, L.rCam * 1.65, 0.022 * S, 12);
  const camBezel = makeMesh('kiosk_camera_bezel', camBezelGeo, matTrim);
  camBezel.rotation.x = Math.PI * 0.5;
  camBezel.position.set(screenX, screenY + screenH * 0.5 + 0.052 * S, L.upperFrontZ + 0.008 * S);
  animGroup.add(camBezel);
  camBezelGeo.dispose();

  const camLensGeo = new THREE.SphereGeometry(L.rCam, 10, 8);
  const camLens = makeMesh('kiosk_camera_lens', camLensGeo, matGlass, false);
  camLens.position.set(screenX, screenY + screenH * 0.5 + 0.052 * S, L.upperFrontZ + 0.016 * S);
  animGroup.add(camLens);
  camLensGeo.dispose();

  const finProfile = [
    [0, -L.upperCabH * 0.44],
    [0.14 * S, -L.upperCabH * 0.38],
    [0.18 * S, L.upperCabH * 0.28],
    [0.10 * S, L.upperCabH * 0.46],
    [0, L.upperCabH * 0.46]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.030 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`kiosk_privacy_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBody);
    fin.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.upperCenterY, L.upperFrontZ - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear Upper Cooling Louvers (Back-3/4 Polish)
  const louverGeo = makeRoundedBox(L.bodyW * 0.62, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.upperCenterY + (1.5 - li) * 0.055 * S, L.upperZ - L.upperD * 0.5 - 0.006 * S);
    louver.rotation.x = -0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 7. Crown Header Fascia, Illuminated Marquee & Roof Details
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.crownH, L.upperD + 0.06 * S, 0.020 * S, 2, smooth));
  const crownMesh = markNamedPart(makeMesh('kiosk_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.crownY, L.upperZ + 0.022 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const marqueeW = L.bodyW - 0.06 * S;
  const marqueeH = L.crownH * 0.68;
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.024 * S, 0.008 * S, 1, 2.8));
  const marqueeMesh = markNamedPart(makeMesh('kiosk_header_marquee', marqueeGeo, matSteel));
  marqueeMesh.position.set(0, L.crownY, L.upperZ + (L.upperD + 0.06 * S) * 0.5 + 0.024 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('kiosk_marquee_sign', marqueeMesh, matMarqueeDecal, [marqueeW - 0.024 * S, marqueeH - 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const accentStripGeo = makeRoundedBox(L.bodyW + 0.044 * S, 0.016 * S, L.upperD + 0.066 * S, 0.006 * S, 1, 2.6);
  const accentStrip = makeMesh('kiosk_crown_glow_strip', accentStripGeo, matEmissive, false);
  accentStrip.position.set(0, L.crownY - L.crownH * 0.5 + 0.006 * S, L.upperZ + 0.022 * S);
  animGroup.add(accentStrip);
  accentStripGeo.dispose();

  const roofHatchGeo = makeRoundedBox(L.bodyW * 0.44, 0.026 * S, L.upperD * 0.46, 0.008 * S, 1, 2.6);
  const roofHatch = makeMesh('kiosk_roof_hatch', roofHatchGeo, matSteel);
  roofHatch.position.set(-0.08 * S, L.topY + 0.006 * S, L.upperZ);
  animGroup.add(roofHatch);
  roofHatchGeo.dispose();

  const antennaGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.03 * S], [0.008 * S, 0.14 * S], [0.012 * S, 0.16 * S], [0, 0.17 * S]], 10);
  const antenna = makeMesh('kiosk_telemetry_antenna', antennaGeo, matTrim);
  antenna.position.set(0.22 * S, L.topY - 0.008 * S, L.upperZ - 0.08 * S);
  animGroup.add(antenna);
  antennaGeo.dispose();

  // 8. Optional Structure Extension: Overhead Weather Canopy, Stanchions, Downlight & Safety Bollards
  if (L.hasWeatherCanopy) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.020 * S, 2, smooth));
    const canopyMesh = markNamedPart(makeMesh('kiosk_weather_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.canopyY, 0.065 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const canopyRimGeo = makeRoundedBox(L.canopyW + 0.018 * S, 0.022 * S, L.canopyD + 0.018 * S, 0.008 * S, 1, 2.8);
    const canopyRim = makeMesh('kiosk_canopy_trim_rim', canopyRimGeo, matTrim);
    canopyRim.position.set(0, L.canopyY + L.canopyH * 0.34, 0.065 * S);
    animGroup.add(canopyRim);
    canopyRimGeo.dispose();

    const downlightGeo = makeRoundedBox(L.bodyW * 0.68, 0.016 * S, 0.075 * S, 0.006 * S, 1, 2.6);
    const downlight = makeMesh('kiosk_canopy_downlight', downlightGeo, matEmissive, false);
    downlight.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.002 * S, 0.34 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();

    for (const sx of [-1, 1]) {
      const postX = sx * (L.bodyW * 0.5 + 0.055 * S);
      makeStrutBetween(
        `canopy_pillar_${sx > 0 ? 'l' : 'r'}`,
        [postX, L.plinthH - 0.01 * S, -0.04 * S],
        [postX, L.canopyY - L.canopyH * 0.3, -0.04 * S],
        0.026 * S, matSteel, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `canopy_brace_${sx > 0 ? 'l' : 'r'}`,
        [postX, L.crownY, -0.04 * S],
        [postX, L.canopyY - L.canopyH * 0.3, 0.34 * S],
        0.018 * S, matTrim, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const bollardH = 0.68 * S;
    const bollardGeo = makeLatheProfile([
      [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.032 * S],
      [L.rBollard, 0.045 * S], [L.rBollard, bollardH - L.rBollard],
      [L.rBollard * 0.72, bollardH - 0.012 * S], [0, bollardH]
    ], 14);
    const collarGeo = new THREE.CylinderGeometry(L.rBollard * 1.07, L.rBollard * 1.07, 0.042 * S, 14);
    for (const sx of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.5 + 0.145 * S);
      const bz = L.plinthD * 0.34;
      const bollard = markNamedPart(makeMesh(`kiosk_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matTrim));
      bollard.position.set(bx, 0, bz);
      animGroup.add(bollard);

      const collar = makeMesh(`bollard_glow_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matEmissive, false);
      collar.position.set(bx, bollardH - 0.11 * S, bz);
      animGroup.add(collar);
    }
    bollardGeo.dispose();
    collarGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', cashTrayOffset, [0, 0.022 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasWeatherCanopy ? L.canopyY + L.canopyH * 0.5 : L.topY, L.hasWeatherCanopy ? 0.065 * S : L.upperZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.06 * S, L.ledgeY + L.ledgeH * 0.5, 0.28 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, vaultMesh, upperMesh, crownMesh], {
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