// Asset: urban_atm_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted urban ATM kiosk with backlit marquee, recessed touchscreen bay, keypad deck, hinged vault door, and sliding cash dispenser.

export const meta = {
  id: 'urban_atm_kiosk',
  name: 'Urban ATM Kiosk',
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
  affordances: ['placeable_floor', 'interactive_terminal', 'openable_vault', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'atm', 'kiosk', 'banking', 'signage', 'terminal', 'street_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower armored vault cavity for cash cassettes or maintenance tools',
    slot_1: 'On front transaction ledge for placing a phone, wallet, or coffee cup',
    top_stack: 'Top of kiosk marquee header for mounting security cameras or rooftop beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'civic_emerald', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.85,
      max: 2.45,
      step: 0.05
    },
    hasPrivacyHood: {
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
      label: 'Metro Blue Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', kioskHeight: 2.15, hasPrivacyHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Terminal',
      values: { colorway: 'civic_emerald', accentColor: '', kioskHeight: 1.85, hasPrivacyHood: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Service & Dispense',
      values: { colorway: 'obsidian_gold', accentColor: '', kioskHeight: 2.45, hasPrivacyHood: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Illuminated ATM',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskHeight: 2.20, hasPrivacyHood: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hoodless Gold Vault',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', kioskHeight: 2.00, hasPrivacyHood: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_street_bollard',
    'sidewalk_trash_bin',
    'metro_ticket_kiosk',
    'street_lamp_modern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'civic_emerald', 'obsidian_gold'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.85, 2.45, 2.15);
  const hasPrivacyHood = options.hasPrivacyHood !== undefined ? Boolean(options.hasPrivacyHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasPrivacyHood, openAmount, nightMode, scale: scaleVal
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
    metro_blue: {
      shell: '#2B4C7E',
      trim: '#353C47',
      steel: '#B8C4D0',
      plinth: '#4C525C',
      accent: '#00E5FF',
      marqueeBg: '#16325C',
      cash: '#4CAF6E'
    },
    civic_emerald: {
      shell: '#256B52',
      trim: '#2E383B',
      steel: '#C0CAC8',
      plinth: '#50565B',
      accent: '#4EFFA1',
      marqueeBg: '#134636',
      cash: '#56B870'
    },
    obsidian_gold: {
      shell: '#2E323A',
      trim: '#1E2128',
      steel: '#D4A24C',
      plinth: '#474A52',
      accent: '#FF9E2C',
      marqueeBg: '#1B1D24',
      cash: '#55B56F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.65, 2.4);
  const totalH = kioskHeight * S;
  const plinthH = 0.085 * S;
  const plinthW = 0.96 * S;
  const plinthD = 0.84 * S;
  const bodyW = 0.82 * S;
  const bodyD = 0.68 * S;
  const headerH = 0.34 * S;
  const headerW = bodyW + 0.044 * S;
  const headerD = bodyD + 0.044 * S;
  const revealH = 0.014 * S;
  const midDeckH = 0.16 * S;
  const bodyCoreH = totalH - plinthH - headerH - revealH * 2;
  const vaultH = bodyCoreH * 0.44;
  const upperH = bodyCoreH - vaultH - midDeckH;
  const vaultCenterY = plinthH + vaultH * 0.5;
  const midCenterY = plinthH + vaultH + revealH + midDeckH * 0.5;
  const upperCenterY = plinthH + vaultH + revealH + midDeckH + revealH + upperH * 0.5;
  const headerCenterY = plinthH + vaultH + revealH + midDeckH + revealH + upperH + headerH * 0.5;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const ledgeD = 0.145 * S;
  const vaultDoorW = bodyW * 0.72;
  const vaultDoorH = vaultH * 0.76;
  const vaultDoorD = 0.034 * S;
  const vaultHingeX = -vaultDoorW * 0.5;
  const cashSlotX = 0.19 * S;
  const cashSlotY = midCenterY;
  const cashTrayW = 0.22 * S;
  const cashTrayH = 0.042 * S;
  const cashTrayD = 0.14 * S;
  const rBolt = 0.012 * S;
  const rLens = 0.018 * S;
  const rConduit = 0.020 * S;

  const L = strictLayout({
    S, smoothVal, totalH, plinthH, plinthW, plinthD, bodyW, bodyD,
    headerH, headerW, headerD, revealH, midDeckH, vaultH, upperH,
    vaultCenterY, midCenterY, upperCenterY, headerCenterY,
    frontZ, backZ, ledgeD, vaultDoorW, vaultDoorH, vaultDoorD, vaultHingeX,
    cashSlotX, cashSlotY, cashTrayW, cashTrayH, cashTrayD,
    rBolt, rLens, rConduit, hasPrivacyHood
  });

  const matShell = makeMat('mat_atm_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.35,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_atm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.40,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_atm_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_atm_dark_iron', 'metal_hardware', {
    color: '#2A3038', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_atm_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_atm_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_atm_led', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matDownlight = makeMat('mat_atm_downlight', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.04,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.35
  });
  const matCash = makeMat('mat_atm_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.72, metalness: 0.02
  });
  const matPaper = makeMat('mat_atm_paper', 'cloth_accent', {
    color: '#F5F2EA', roughness: 0.82, metalness: 0.01
  });
  const matBtnRed = makeMat('mat_atm_btn_red', 'cloth_accent', { color: '#D63B45', roughness: 0.38, metalness: 0.05 });
  const matBtnAmber = makeMat('mat_atm_btn_amber', 'cloth_accent', { color: '#E8A32C', roughness: 0.38, metalness: 0.05 });
  const matBtnGreen = makeMat('mat_atm_btn_green', 'cloth_accent', { color: '#2FA861', roughness: 0.38, metalness: 0.05 });

  const matScreenDecal = makeCanvasDecal('mat_atm_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0C254A');
    grad.addColorStop(1, '#123B72');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#081A36';
    ctx2d.fillRect(0, 0, w, 62);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 58, w, 4);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO BANK 24H', 22, 40, w - 130);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ONLINE', w - 22, 38, 96);

    ctx2d.fillStyle = '#D8EEFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SELECT QUICK CASH', w * 0.5, 108, w - 48);

    const pills = [
      [26, 134, '$ 50'], [w - 206, 134, '$ 100'],
      [26, 206, '$ 200'], [w - 206, 206, '$ 500'],
      [26, 278, 'BALANCE'], [w - 206, 278, 'DEPOSIT']
    ];
    for (const [px, py, label] of pills) {
      ctx2d.fillStyle = '#1D569E';
      ctx2d.fillRect(px, py, 180, 52);
      ctx2d.strokeStyle = '#53D4FF';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(px, py, 180, 52);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, px + 90, py + 34, 160);
    }

    ctx2d.fillStyle = '#0A1E3D';
    ctx2d.fillRect(26, h - 42, w - 52, 28);
    ctx2d.fillStyle = '#8FE9FF';
    ctx2d.font = '15px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INSERT CHIP CARD OR TAP NFC', w * 0.5, h - 22, w - 68);
  }, {
    width: 512, height: 384, roughness: 0.16, metalness: 0.04, transparent: false,
    emissive: '#38B6FF', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#38B6FF', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_atm_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(36, 46, 84, 100);
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('$', 78, 114, 72);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ATM', 148, 124, 210);

    ctx2d.fillStyle = '#A8ECFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('24H CASH', w - 34, 86, 140);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NFC · CHIP', w - 34, 126, 140);
  }, {
    width: 512, height: 192, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
  });

  const matNfcDecal = makeCanvasDecal('mat_atm_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    for (let i = 1; i <= 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.36, h * 0.5, i * 16, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP', w * 0.5, h - 14, w - 24);
  }, {
    width: 128, height: 128, roughness: 0.28, metalness: 0.1, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matRearPlateDecal = makeCanvasDecal('mat_atm_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A32C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A32C';
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE · SERVICE', w * 0.5, 40, w - 44);
    ctx2d.fillStyle = '#D0D8E2';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('UNIT ID: ATM-042-URB', w * 0.5, 82, w - 44);
    ctx2d.fillText('240V AC · 50/60HZ', w * 0.5, 108, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_atm_shell) matByName.mat_atm_shell.color.set(p.shell);
    if (matByName.mat_atm_trim) matByName.mat_atm_trim.color.set(p.trim);
    if (matByName.mat_atm_steel) matByName.mat_atm_steel.color.set(p.steel);
    if (matByName.mat_atm_plinth) matByName.mat_atm_plinth.color.set(p.plinth);
    if (matByName.mat_atm_cash) matByName.mat_atm_cash.color.set(p.cash);
    if (matByName.mat_atm_led) {
      matByName.mat_atm_led.color.set(gHex);
      setDayEmissive(matByName.mat_atm_led, gHex, 0.28);
      setNightEmissive(matByName.mat_atm_led, gHex, 1.55);
    }
    if (matByName.mat_atm_downlight) {
      setDayEmissive(matByName.mat_atm_downlight, '#FFF6E5', 0.12);
      setNightEmissive(matByName.mat_atm_downlight, '#FFF6E5', 1.35);
    }
    if (matByName.mat_atm_screen_decal) {
      setDayEmissive(matByName.mat_atm_screen_decal, '#38B6FF', 0.32);
      setNightEmissive(matByName.mat_atm_screen_decal, '#38B6FF', 1.15);
    }
    if (matByName.mat_atm_marquee_decal) {
      setDayEmissive(matByName.mat_atm_marquee_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_atm_marquee_decal, '#FFFFFF', 1.25);
    }
    if (matByName.mat_atm_nfc_decal) {
      setDayEmissive(matByName.mat_atm_nfc_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_atm_nfc_decal, gHex, 0.95);
    }
  });

  // 1. Anchored Urban Plinth & Corner Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('atm_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.04 * S, L.bodyD + 0.024 * S, 0.008 * S, 1, 2.6));
  const kickPlate = makeMesh('atm_kick_plate', kickPlateGeo, matDarkIron);
  kickPlate.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Lower Armored Vault Housing (True Hollow Cavity via makeRecessedPanel)
  const vaultGeo = makeRecessedPanel(L.bodyW, L.vaultH, L.bodyD, 0.085 * S, 0.24 * S, 0.016 * S, { face: '+z' });
  const vaultMesh = markNamedPart(makeMesh('atm_vault_body', vaultGeo, matShell));
  vaultMesh.position.set(0, L.vaultCenterY, 0);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  // Interior Cash Cassettes (Visible when vault door opens)
  const cassetteW = L.bodyW * 0.56;
  const cassetteH = L.vaultH * 0.24;
  const cassetteD = 0.16 * S;
  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(cassetteW, cassetteH, cassetteD, 0.012 * S, 1, 2.6));
  const cHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(cassetteW * 0.36, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const [ci, cyOff] of [[1, -cassetteH * 0.62], [2, cassetteH * 0.62]]) {
    const cas = makeMesh(`vault_cassette_${ci}`, cassetteGeo, ci === 1 ? matDarkIron : matTrim);
    cas.position.set(0, L.vaultCenterY + cyOff, L.frontZ - 0.14 * S);
    animGroup.add(cas);
    const ch = makeMesh(`vault_cassette_handle_${ci}`, cHandleGeo, matSteel);
    ch.position.set(0, L.vaultCenterY + cyOff, L.frontZ - 0.052 * S);
    animGroup.add(ch);
  }
  cassetteGeo.dispose();
  cHandleGeo.dispose();

  // Hinged Lower Vault Service Door (door_l_pivot on -X left jamb, opens outward via -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.vaultHingeX, L.vaultCenterY, L.frontZ + 0.008 * S], {
    role: 'vault_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const vaultDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultDoorW, L.vaultDoorH, L.vaultDoorD, 0.012 * S, 2, L.smoothVal));
  const vaultDoorMesh = markNamedPart(makeMesh('atm_vault_door', vaultDoorGeo, matTrim));
  vaultDoorMesh.position.set(L.vaultDoorW * 0.5, 0, L.vaultDoorD * 0.5);
  doorOffset.add(vaultDoorMesh);
  vaultDoorGeo.dispose();

  const doorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultDoorW * 0.84, L.vaultDoorH * 0.78, 0.012 * S, 0.006 * S, 1, 2.6));
  const doorPlate = makeMesh('vault_door_armor_plate', doorPlateGeo, matSteel);
  doorPlate.position.set(L.vaultDoorW * 0.5, 0, L.vaultDoorD + 0.004 * S);
  doorOffset.add(doorPlate);
  doorPlateGeo.dispose();

  const handleEscGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const handleEsc = makeMesh('vault_lock_escutcheon', handleEscGeo, matDarkIron);
  handleEsc.position.set(L.vaultDoorW - 0.075 * S, 0, L.vaultDoorD + 0.014 * S);
  doorOffset.add(handleEsc);
  handleEscGeo.dispose();

  const tHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.075 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const tHandle = makeMesh('vault_lock_handle', tHandleGeo, matSteel);
  tHandle.position.set(L.vaultDoorW - 0.075 * S, 0, L.vaultDoorD + 0.032 * S);
  doorOffset.add(tHandle);
  tHandleGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.055 * S, 8);
  for (const [ki, ky] of [[1, L.vaultDoorH * 0.30], [2, -L.vaultDoorH * 0.30]]) {
    const kn = makeMesh(`vault_hinge_knuckle_${ki}`, knuckleGeo, matSteel);
    kn.position.set(0.004 * S, ky, L.vaultDoorD * 0.45);
    doorOffset.add(kn);
  }
  knuckleGeo.dispose();

  // 3. Mid Transaction Deck, Keypad Console & Prismatic Cash Dispenser
  const revealGeo = makeRoundedBox(L.bodyW - 0.032 * S, L.revealH + 0.008 * S, L.bodyD - 0.032 * S, 0.006 * S, 1, 2.6);
  const reveal1 = makeMesh('atm_reveal_lower', revealGeo, matDarkIron);
  reveal1.position.set(0, L.plinthH + L.vaultH + L.revealH * 0.5, 0);
  animGroup.add(reveal1);
  const reveal2 = makeMesh('atm_reveal_upper', revealGeo, matDarkIron);
  reveal2.position.set(0, L.plinthH + L.vaultH + L.revealH + L.midDeckH + L.revealH * 0.5, 0);
  animGroup.add(reveal2);
  revealGeo.dispose();

  const midBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.midDeckH, L.bodyD, 0.016 * S, 2, L.smoothVal));
  const midBody = markNamedPart(makeMesh('atm_mid_console', midBodyGeo, matShell));
  midBody.position.set(0, L.midCenterY, 0);
  animGroup.add(midBody);
  midBodyGeo.dispose();

  // Protruding Ergonomic Transaction Ledge
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.02 * S, L.midDeckH * 0.88, L.ledgeD + 0.04 * S, 0.018 * S, 2, L.smoothVal));
  const ledgeMesh = markNamedPart(makeMesh('atm_transaction_ledge', ledgeGeo, matTrim));
  ledgeMesh.position.set(0, L.midCenterY, L.frontZ + L.ledgeD * 0.5 - 0.012 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  // Left-Center Keypad Deck + Tactile Keys + Privacy Cowl
  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.022 * S, 0.115 * S, 0.006 * S, 1, 2.6));
  const keypadBase = markNamedPart(makeMesh('atm_keypad_plate', keypadBaseGeo, matSteel));
  keypadBase.position.set(-0.14 * S, L.midCenterY + L.midDeckH * 0.46, L.frontZ + L.ledgeD * 0.52);
  keypadBase.rotation.x = 0.18;
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const key = makeMesh(`keypad_num_${row}_${col}`, keyGeo, matDarkIron);
      key.position.set(
        -0.21 * S + col * 0.034 * S,
        L.midCenterY + L.midDeckH * 0.54 - row * 0.005 * S,
        L.frontZ + L.ledgeD * 0.30 + row * 0.028 * S
      );
      key.rotation.x = 0.18;
      animGroup.add(key);
    }
  }
  const fnMats = [matBtnRed, matBtnAmber, matBtnGreen];
  for (let fi = 0; fi < 3; fi++) {
    const fkey = makeMesh(`keypad_fn_${fi}`, keyGeo, fnMats[fi]);
    fkey.position.set(
      -0.068 * S,
      L.midCenterY + L.midDeckH * 0.54 - fi * 0.005 * S,
      L.frontZ + L.ledgeD * 0.30 + fi * 0.028 * S
    );
    fkey.rotation.x = 0.18;
    animGroup.add(fkey);
  }
  keyGeo.dispose();

  // Prismatic Sliding Cash Dispenser Pocket + Drawer + Banknote Fan
  const cashBezelGeo = makeRecessedPanel(L.cashTrayW + 0.05 * S, 0.078 * S, 0.048 * S, 0.018 * S, 0.032 * S, 0.006 * S, { face: '+z' });
  const cashBezel = markNamedPart(makeMesh('atm_cash_dispenser_bezel', cashBezelGeo, matDarkIron));
  cashBezel.position.set(L.cashSlotX, L.cashSlotY, L.frontZ + L.ledgeD - 0.004 * S);
  animGroup.add(cashBezel);
  cashBezelGeo.dispose();

  const cashLedGeo = makeRoundedBox(L.cashTrayW + 0.02 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const cashLed = makeMesh('atm_cash_led_strip', cashLedGeo, matLed, false);
  cashLed.position.set(L.cashSlotX, L.cashSlotY + 0.044 * S, L.frontZ + L.ledgeD + 0.016 * S);
  animGroup.add(cashLed);
  cashLedGeo.dispose();

  const drawerCashPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.cashSlotX, L.cashSlotY, L.frontZ + L.ledgeD - 0.016 * S], {
    role: 'cash_dispenser_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, 0.12 * S] },
    defaultOpenRatio: openAmount
  }));
  const cashOffset = makeOffsetGroup(drawerCashPivot, 'drawer_cash_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.11 * S] });

  const shuttleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cashTrayW * 0.92, L.cashTrayH * 0.55, L.cashTrayD, 0.006 * S, 1, 2.5));
  const shuttle = makeMesh('cash_dispenser_shuttle', shuttleGeo, matSteel);
  shuttle.position.set(0, -0.006 * S, -L.cashTrayD * 0.32);
  cashOffset.add(shuttle);
  shuttleGeo.dispose();

  const billGeo = makeRoundedBox(L.cashTrayW * 0.78, 0.006 * S, 0.088 * S, 0.002 * S, 1, 2.4);
  for (let bi = 0; bi < 3; bi++) {
    const bill = makeMesh(`cash_banknote_${bi + 1}`, billGeo, matCash);
    bill.position.set((bi - 1) * 0.006 * S, 0.008 * S + bi * 0.007 * S, 0.022 * S + bi * 0.006 * S);
    bill.rotation.y = (bi - 1) * 0.05;
    cashOffset.add(bill);
  }
  billGeo.dispose();

  const billBandGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.092 * S, 0.003 * S, 1, 2.4);
  const billBand = makeMesh('cash_currency_band', billBandGeo, matPaper);
  billBand.position.set(0, 0.015 * S, 0.026 * S);
  cashOffset.add(billBand);
  billBandGeo.dispose();

  // 4. Upper Terminal Bay (Recessed Touchscreen, Card Reader, NFC Pad, Receipt Chute)
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, 0.068 * S, 0.115 * S, 0.018 * S, { face: '+z' });
  const upperMesh = markNamedPart(makeMesh('atm_upper_terminal', upperGeo, matShell));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const recessBackZ = L.frontZ - 0.115 * S;
  const screenW = L.bodyW * 0.50;
  const screenH = L.upperH * 0.58;
  const screenX = -0.095 * S;
  const screenY = L.upperCenterY + 0.015 * S;

  const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(screenW + 0.044 * S, screenH + 0.044 * S, 0.036 * S, 0.010 * S, 1, 2.6));
  const screenBezel = markNamedPart(makeMesh('atm_screen_bezel', screenBezelGeo, matDarkIron));
  screenBezel.position.set(screenX, screenY, recessBackZ + 0.018 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('atm_screen_display', screenBezel, matScreenDecal, [screenW, screenH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW + 0.008 * S, screenH + 0.008 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const screenGlass = makeMesh('atm_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(screenX, screenY, recessBackZ + 0.046 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Side Tactile Function Buttons Flanking Screen
  const sideBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (let bi = 0; bi < 4; bi++) {
      const by = screenY + (1.5 - bi) * (screenH * 0.21);
      const sbtn = makeMesh(`screen_btn_${sx > 0 ? 'l' : 'r'}_${bi}`, sideBtnGeo, matSteel);
      sbtn.position.set(screenX + sx * (screenW * 0.5 + 0.034 * S), by, recessBackZ + 0.028 * S);
      animGroup.add(sbtn);
    }
  }
  sideBtnGeo.dispose();

  // Right Hardware Column: Card Reader + Glowing Guide + NFC Pad + Receipt Chute
  const colX = 0.225 * S;
  const cardHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.055 * S, 0.010 * S, 1, 2.5));
  const cardHousing = markNamedPart(makeMesh('atm_card_reader', cardHousingGeo, matTrim));
  cardHousing.position.set(colX, screenY + screenH * 0.28, recessBackZ + 0.028 * S);
  animGroup.add(cardHousing);
  cardHousingGeo.dispose();

  const cardSlotLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  const cardSlotLip = makeMesh('atm_card_slot_bezel', cardSlotLipGeo, matLed, false);
  cardSlotLip.position.set(colX, screenY + screenH * 0.28, recessBackZ + 0.058 * S);
  animGroup.add(cardSlotLip);
  cardSlotLipGeo.dispose();

  const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.115 * S, 0.026 * S, 0.010 * S, 1, 2.5));
  const nfcPad = markNamedPart(makeMesh('atm_nfc_pad', nfcPadGeo, matDarkIron));
  nfcPad.position.set(colX, screenY - 0.012 * S, recessBackZ + 0.016 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  mountSurfaceDecal('atm_nfc_decal', nfcPad, matNfcDecal, [0.102 * S, 0.094 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const receiptGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.058 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const receiptChute = markNamedPart(makeMesh('atm_receipt_chute', receiptGeo, matSteel));
  receiptChute.position.set(colX, screenY - screenH * 0.34, recessBackZ + 0.022 * S);
  animGroup.add(receiptChute);
  receiptGeo.dispose();

  const receiptStubGeo = makeRoundedBox(0.068 * S, 0.005 * S, 0.042 * S, 0.001 * S, 1, 2.2);
  const receiptStub = makeMesh('atm_receipt_paper', receiptStubGeo, matPaper);
  receiptStub.position.set(colX, screenY - screenH * 0.34 - 0.004 * S, recessBackZ + 0.052 * S);
  receiptStub.rotation.x = 0.22;
  animGroup.add(receiptStub);
  receiptStubGeo.dispose();

  // Top Security Camera Lens & Speaker Bar inside Upper Bay
  const camPodGeo = makeLatheProfile(
    [[0, 0], [L.rLens * 1.45, 0], [L.rLens * 1.35, 0.024 * S], [L.rLens * 0.9, 0.032 * S], [0, 0.032 * S]],
    14
  );
  const camPod = makeMesh('atm_security_cam', camPodGeo, matDarkIron);
  camPod.rotation.x = Math.PI * 0.5;
  camPod.position.set(screenX, screenY + screenH * 0.5 + 0.052 * S, recessBackZ + 0.006 * S);
  animGroup.add(camPod);
  camPodGeo.dispose();

  const camLensGeo = new THREE.SphereGeometry(L.rLens * 0.72, 10, 8);
  const camLens = makeMesh('atm_cam_lens', camLensGeo, matGlass, false);
  camLens.position.set(screenX, screenY + screenH * 0.5 + 0.052 * S, recessBackZ + 0.036 * S);
  animGroup.add(camLens);
  camLensGeo.dispose();

  // 5. Illuminated Marquee Header + Rooftop Hardware & Asymmetric Antenna
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.022 * S, 2, L.smoothVal));
  const headerMesh = markNamedPart(makeMesh('atm_marquee_header', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('atm_marquee_front_sign', headerMesh, matMarqueeDecal, [L.headerW * 0.88, L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideLightGeo = makeRoundedBox(0.016 * S, L.headerH * 0.62, L.headerD * 0.76, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sl = makeMesh(`atm_marquee_side_glow_${sx > 0 ? 'l' : 'r'}`, sideLightGeo, matLed, false);
    sl.position.set(sx * (L.headerW * 0.5 + 0.004 * S), L.headerCenterY, 0);
    animGroup.add(sl);
  }
  sideLightGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.036 * S, 0.034 * S, L.headerD + 0.036 * S, 0.012 * S, 1, 2.6));
  const roofCap = markNamedPart(makeMesh('atm_roof_cap', roofCapGeo, matSteel));
  roofCap.position.set(0, L.headerCenterY + L.headerH * 0.5 + 0.014 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const roofTopY = L.headerCenterY + L.headerH * 0.5 + 0.030 * S;
  const hvacGeo = makeRecessedPanel(0.32 * S, 0.075 * S, 0.24 * S, 0.032 * S, 0.022 * S, 0.008 * S, { face: '+y' });
  const hvac = makeMesh('atm_roof_hvac_unit', hvacGeo, matDarkIron);
  hvac.position.set(-0.18 * S, roofTopY + 0.032 * S, -0.10 * S);
  animGroup.add(hvac);
  hvacGeo.dispose();

  // Asymmetric 5G Telemetry Antenna on +X Rear Corner
  const antBaseGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.035 * S], [0.012 * S, 0.042 * S], [0, 0.042 * S]], 10);
  const antBase = makeMesh('atm_antenna_base', antBaseGeo, matSteel);
  antBase.position.set(0.28 * S, roofTopY - 0.004 * S, -0.16 * S);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antMastGeo = makeTaperedTube(
    [[0.28 * S, roofTopY + 0.028 * S, -0.16 * S], [0.28 * S, roofTopY + 0.24 * S, -0.16 * S]],
    [0.011 * S, 0.006 * S], 6, 8
  );
  const antMast = makeMesh('atm_antenna_mast', antMastGeo, matDarkIron);
  animGroup.add(antMast);
  antMastGeo.dispose();

  const antTipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const antTip = makeMesh('atm_antenna_beacon', antTipGeo, matLed, false);
  antTip.position.set(0.28 * S, roofTopY + 0.245 * S, -0.16 * S);
  animGroup.add(antTip);
  antTipGeo.dispose();

  // 6. Optional Privacy Hood, Overhead Canopy Downlight & Asymmetric Side Receipt Bin
  let canopyRoof = null;
  if (L.hasPrivacyHood) {
    const canopyD = 0.38 * S;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.028 * S, 0.062 * S, canopyD, 0.016 * S, 2, L.smoothVal));
    canopyRoof = markNamedPart(makeMesh('atm_privacy_canopy', canopyGeo, matShell));
    canopyRoof.position.set(0, L.headerCenterY - L.headerH * 0.5 + 0.018 * S, L.frontZ + canopyD * 0.5 - 0.025 * S);
    canopyRoof.rotation.x = 0.06;
    animGroup.add(canopyRoof);
    canopyGeo.dispose();

    const downlightGeo = makeRoundedBox(L.bodyW * 0.66, 0.014 * S, 0.055 * S, 0.005 * S, 1, 2.4);
    const downlight = makeMesh('atm_canopy_downlight', downlightGeo, matDownlight, false);
    downlight.position.set(0, L.headerCenterY - L.headerH * 0.5 - 0.012 * S, L.frontZ + 0.16 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();

    // Sculpted Side Privacy Wings (2D Beveled Extrude along X)
    const wingH = L.upperH + 0.04 * S;
    const wingPts = [
      [0, -wingH * 0.5],
      [0.24 * S, -wingH * 0.5 + 0.06 * S],
      [0.32 * S, wingH * 0.5 - 0.03 * S],
      [0, wingH * 0.5]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.034 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`atm_privacy_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matTrim));
      wing.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.upperCenterY, L.frontZ - 0.018 * S);
      animGroup.add(wing);
    }
    wingGeo.dispose();

    // Asymmetric Side-Mounted Stainless Receipt Bin on -X Flank
    const binW = 0.18 * S;
    const binH = 0.42 * S;
    const binD = 0.22 * S;
    const binX = -(L.bodyW * 0.5 + binW * 0.5 + 0.036 * S);
    const binY = L.vaultCenterY + 0.06 * S;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.028 * S, 0.08 * S, 0.010 * S, { face: '+y' });
    const binMesh = markNamedPart(makeMesh('atm_side_receipt_bin', binGeo, matSteel));
    binMesh.position.set(binX, binY, 0.04 * S);
    animGroup.add(binMesh);
    binGeo.dispose();

    const binCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(binW + 0.018 * S, 0.032 * S, binD + 0.018 * S, 0.008 * S, 1, 2.5));
    const binCap = makeMesh('atm_side_bin_rim', binCapGeo, matDarkIron);
    binCap.position.set(binX, binY + binH * 0.5 + 0.008 * S, 0.04 * S);
    animGroup.add(binCap);
    binCapGeo.dispose();

    for (const [bi, byOff] of [[1, binH * 0.30], [2, -binH * 0.30]]) {
      makeStrutBetween(
        `side_bin_bracket_${bi}`,
        [-L.bodyW * 0.5 + 0.015 * S, binY + byOff, 0.04 * S],
        [binX + binW * 0.5 - 0.015 * S, binY + byOff, 0.04 * S],
        0.014 * S, matDarkIron, { embed: 0.012 * S, parent: animGroup }
      );
    }
  }

  // 7. Side Flank Accent Ribs & Back-3/4 Industrial Service Details
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.vaultH * 0.80, L.bodyD * 0.72, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`atm_side_armor_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.vaultCenterY, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.64, L.upperH * 0.42, 0.042 * S, 0.032 * S, 0.024 * S, 0.008 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('atm_rear_vent_panel', rearVentGeo, matDarkIron));
  rearVent.position.set(0, L.upperCenterY + 0.04 * S, L.backZ - 0.012 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.54, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`rear_vent_louver_${li}`, louverGeo, matSteel);
    lv.position.set(0, L.upperCenterY + 0.11 * S - li * 0.048 * S, L.backZ - 0.022 * S);
    lv.rotation.x = 0.35;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  mountSurfaceDecal('atm_rear_service_plate', vaultMesh, matRearPlateDecal, [0.34 * S, 0.17 * S], {
    face: '-z',
    offsetUV: [0.08 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Armored Rear Power Conduit Pipe Entering Plinth
  const conduitGeo = makeTaperedTube(
    [
      [-0.24 * S, L.upperCenterY - 0.14 * S, L.backZ + 0.02 * S],
      [-0.24 * S, L.upperCenterY - 0.14 * S, L.backZ - 0.055 * S],
      [-0.24 * S, L.plinthH + 0.06 * S, L.backZ - 0.055 * S],
      [-0.24 * S, L.plinthH * 0.65, L.backZ - 0.01 * S]
    ],
    L.rConduit, 12, 8
  );
  const conduitMesh = makeMesh('atm_rear_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.055 * S, 0.008 * S, 1, 2.5));
  const junctionBox = makeMesh('atm_rear_junction_box', junctionGeo, matTrim);
  junctionBox.position.set(-0.24 * S, L.upperCenterY - 0.14 * S, L.backZ - 0.020 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.vaultCenterY, L.frontZ - 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.22 * S, L.midCenterY + L.midDeckH * 0.45, L.frontZ + L.ledgeD * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, roofTopY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, vaultMesh, midBody, upperMesh, headerMesh, roofCap], {
    name: 'col_atm_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(vaultDoorMesh, {
    name: 'col_atm_vault_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });
  if (canopyRoof) {
    addAutoCollider(canopyRoof, {
      name: 'col_atm_canopy',
      type: 'box',
      parentNode: animGroup,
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