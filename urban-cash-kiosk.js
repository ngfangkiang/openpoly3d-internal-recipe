// Asset: urban_cash_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban self-service ATM & cash kiosk with recessed screen, keypad, prismatic cash tray, and hinged service vault.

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
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_terminal', 'openable_dispenser', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'kiosk', 'atm', 'cash', 'street', 'terminal', 'signage', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower armored vault alcove for cash cassettes, loot, or security pickups',
    top_stack: 'Top surface of kiosk roof or header canopy for security domes, beacons, or props',
    slot_1: 'Front ergonomic keypad ledge for resting a wallet, coffee cup, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'civic_emerald', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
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
      label: 'Metro Blue Street ATM',
      values: { colorway: 'metro_blue', accentColor: '', kioskHeight: 2.05, hasWeatherCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lobby Terminal',
      values: { colorway: 'midnight_steel', accentColor: '', kioskHeight: 1.75, hasWeatherCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Civic Boulevard Cash Kiosk',
      values: { colorway: 'civic_emerald', accentColor: '', kioskHeight: 2.35, hasWeatherCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Illuminated Terminal',
      values: { colorway: 'midnight_steel', accentColor: '#00E5FF', kioskHeight: 2.10, hasWeatherCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Open-Air Kiosk',
      values: { colorway: 'civic_emerald', accentColor: '#FF9E2C', kioskHeight: 1.90, hasWeatherCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_bus_shelter',
    'street_ticket_vending_machine',
    'municipal_waste_bin',
    'led_street_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'civic_emerald', 'midnight_steel'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.75, 2.35, 2.05);
  const hasWeatherCanopy = options.hasWeatherCanopy !== undefined ? Boolean(options.hasWeatherCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasWeatherCanopy, openAmount, nightMode, scale: scaleVal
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
    metro_blue:     { body: '#2B5EA8', trim: '#2E3540', concrete: '#7D848F', steel: '#B9C4D0', glow: '#00E5FF', cash: '#3B9C62', screenBg: '#0E2442' },
    civic_emerald:  { body: '#2E7D5B', trim: '#2A3330', concrete: '#858B88', steel: '#C2CCD4', glow: '#4CE09B', cash: '#46A86B', screenBg: '#0E3026' },
    midnight_steel: { body: '#3B4452', trim: '#222730', concrete: '#727882', steel: '#B4C0CC', glow: '#FF9E2C', cash: '#3D9960', screenBg: '#181E2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = kioskHeight * S;
  const plinthH = 0.095 * S;
  const bodyW = 0.78 * S;
  const bodyD = 0.66 * S;
  const plinthW = hasWeatherCanopy ? bodyW + 0.44 * S : bodyW + 0.16 * S;
  const plinthD = bodyD + 0.24 * S;
  const lowerH = Math.max(0.76 * S, totalH * 0.42);
  const deskH = 0.13 * S;
  const deskY = plinthH + lowerH;
  const upperTopY = totalH - (hasWeatherCanopy ? 0.28 * S : 0.06 * S);
  const upperH = Math.max(0.68 * S, upperTopY - (deskY + deskH));
  const upperD = bodyD * 0.88;
  const upperZ = -(bodyD - upperD) * 0.5;
  const vaultDoorW = bodyW - 0.16 * S;
  const vaultDoorH = lowerH - 0.18 * S;
  const vaultMidY = plinthH + lowerH * 0.5;
  const drawerY = deskY + deskH * 0.34;
  const drawerW = 0.28 * S;
  const drawerSlideMax = 0.13 * S;
  const canopyH = 0.24 * S;
  const canopyOverhang = 0.36 * S;
  const rBollard = 0.056 * S;
  const rBolt = 0.012 * S;
  const rLens = 0.024 * S;
  const rCable = 0.018 * S;

  const L = strictLayout({
    S, totalH, plinthH, bodyW, bodyD, plinthW, plinthD,
    lowerH, deskH, deskY, upperTopY, upperH, upperD, upperZ,
    vaultDoorW, vaultDoorH, vaultMidY, drawerY, drawerW, drawerSlideMax,
    canopyH, canopyOverhang, rBollard, rBolt, rLens, rCable,
    hasWeatherCanopy
  });

  const smooth = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

  const matConcrete = makeMat('mat_kiosk_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.14
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCash = makeMat('mat_kiosk_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.78, metalness: 0.02
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.01
  });
  const matKeyRed = makeMat('mat_kiosk_key_red', 'primary_surface', {
    color: '#D64545', roughness: 0.36, metalness: 0.06
  });
  const matKeyYellow = makeMat('mat_kiosk_key_yellow', 'primary_surface', {
    color: '#E5B23A', roughness: 0.36, metalness: 0.06
  });
  const matKeyGreen = makeMat('mat_kiosk_key_green', 'primary_surface', {
    color: '#34A853', roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(0, 0, w, 74);
    ctx2d.fillStyle = '#0B1726';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URBAN CASH · ATM', w * 0.5, 38, w - 48);

    ctx2d.fillStyle = '#EBF5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SELECT AMOUNT', w * 0.5, 130, w - 56);

    const tiles = [
      [36, 178, '$20'], [268, 178, '$50'],
      [36, 274, '$100'], [268, 274, '$200']
    ];
    for (const [tx, ty, label] of tiles) {
      ctx2d.fillStyle = '#1C3B63';
      ctx2d.fillRect(tx, ty, 208, 72);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(tx, ty, 208, 72);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.fillText(label, tx + 104, ty + 38, 180);
    }

    ctx2d.fillStyle = '#142E4F';
    ctx2d.fillRect(36, 382, w - 72, 92);
    ctx2d.strokeStyle = '#62B6FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 382, w - 72, 92);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TAP NFC OR INSERT CARD', w * 0.5, 428, w - 96);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.05,
    dayEmissive: '#A8DCFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#C4EAFF', nightEmissiveIntensity: 1.25
  });

  const matSignDecal = makeCanvasDecal('mat_kiosk_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#152236';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASH · 24H ATM', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.08,
    dayEmissive: '#B8E4FF', dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_kiosk_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B23A';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTHORIZED SERVICE ONLY', w * 0.5, 18, w - 20);
    ctx2d.fillStyle = '#D2DAE4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('UNIT ID: UK-402 · 240V AC', w * 0.5, 68, w - 24);
    ctx2d.fillText('24/7 CCTV MONITORED', w * 0.5, 100, w - 24);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.16 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_concrete) matByName.mat_kiosk_concrete.color.set(p.concrete);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_cash) matByName.mat_kiosk_cash.color.set(p.cash);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.45);
    }
    if (matByName.mat_kiosk_screen) {
      setDayEmissive(matByName.mat_kiosk_screen, '#A8DCFF', 0.35);
      setNightEmissive(matByName.mat_kiosk_screen, '#C4EAFF', 1.25);
    }
    if (matByName.mat_kiosk_sign) {
      setDayEmissive(matByName.mat_kiosk_sign, '#B8E4FF', 0.28);
      setNightEmissive(matByName.mat_kiosk_sign, gHex, 1.35);
    }
  });

  // 1. Concrete Curb Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickGeo = makeRoundedBox(L.bodyW + 0.03 * S, 0.045 * S, L.bodyD + 0.03 * S, 0.010 * S, 1, smooth);
  const kickMesh = makeMesh('kiosk_kickplate', kickGeo, matTrim);
  kickMesh.position.set(0, L.plinthH + 0.016 * S, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.038 * S), L.plinthH + 0.005 * S, sz * (L.bodyD * 0.5 + 0.048 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Lower Armored Pedestal with True Recessed Vault Cavity (+Z)
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.075 * S, 0.20 * S, 0.018 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('kiosk_lower_pedestal', lowerGeo, matBody));
  lowerMesh.position.set(0, L.vaultMidY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Interior Cash Cassette Cartridges inside Vault Cavity
  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultDoorW * 0.72, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.4));
  const cassHandleGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const [ci, cy] of [[1, L.vaultMidY - 0.10 * S], [2, L.vaultMidY + 0.08 * S]]) {
    const cass = makeMesh(`vault_cassette_${ci}`, cassetteGeo, matTrim);
    cass.position.set(0, cy, L.bodyD * 0.5 - 0.11 * S);
    animGroup.add(cass);

    const ch = makeMesh(`vault_cassette_handle_${ci}`, cassHandleGeo, matSteel);
    ch.position.set(0, cy, L.bodyD * 0.5 - 0.034 * S);
    animGroup.add(ch);
  }
  cassetteGeo.dispose();
  cassHandleGeo.dispose();

  // Hinged Armored Vault Service Door (door_l_pivot)
  const doorLPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [-L.vaultDoorW * 0.5, L.vaultMidY, L.bodyD * 0.5 + 0.008 * S],
    {
      role: 'vault_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-95, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.42, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultDoorW, L.vaultDoorH, 0.036 * S, 0.010 * S, 2, smooth));
  const doorMesh = markNamedPart(makeMesh('kiosk_vault_door', doorGeo, matTrim));
  doorMesh.position.set(L.vaultDoorW * 0.5, 0, 0.012 * S);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const doorTrimGeo = makeRoundedBox(L.vaultDoorW * 0.86, L.vaultDoorH * 0.84, 0.012 * S, 0.006 * S, 1, smooth);
  const doorTrim = makeMesh('kiosk_vault_door_plate', doorTrimGeo, matBody);
  doorTrim.position.set(L.vaultDoorW * 0.5, 0, 0.028 * S);
  doorLOffset.add(doorTrim);
  doorTrimGeo.dispose();

  const handleBaseGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.020 * S, 0.006 * S, 1, 2.5);
  const handleBase = makeMesh('vault_lock_escutcheon', handleBaseGeo, matSteel);
  handleBase.position.set(L.vaultDoorW - 0.08 * S, 0.02 * S, 0.036 * S);
  doorLOffset.add(handleBase);
  handleBaseGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.022 * S, 0.075 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const handleBar = makeMesh('vault_door_handle', handleBarGeo, matSteel);
  handleBar.position.set(L.vaultDoorW - 0.08 * S, 0.0, 0.052 * S);
  doorLOffset.add(handleBar);
  handleBarGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.065 * S, 8);
  for (const [hi, hy] of [[1, -L.vaultDoorH * 0.30], [2, L.vaultDoorH * 0.30]]) {
    const kn = makeMesh(`vault_hinge_${hi}`, hingeKnuckleGeo, matSteel);
    kn.position.set(-L.vaultDoorW * 0.5 - 0.006 * S, L.vaultMidY + hy, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 3. Ergonomic Console Ledge, PIN Keypad & Prismatic Cash Dispenser Tray
  const deskProfile = [
    [-L.bodyD * 0.5, 0],
    [L.bodyD * 0.5 + 0.15 * S, 0],
    [L.bodyD * 0.5 + 0.16 * S, L.deskH * 0.52],
    [L.bodyD * 0.5 + 0.04 * S, L.deskH],
    [-L.bodyD * 0.5, L.deskH]
  ];
  const deskGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deskProfile, L.bodyW + 0.02 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const deskMesh = markNamedPart(makeMesh('kiosk_console_ledge', deskGeo, matTrim));
  deskMesh.position.set(0, L.deskY, 0);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  // PIN Keypad Plate & Sculpted Button Grid (Left-Center on Console Slope)
  const keypadGroup = new THREE.Group();
  keypadGroup.name = 'kiosk_keypad_assembly';
  keypadGroup.position.set(-0.11 * S, L.deskY + L.deskH * 0.86, L.bodyD * 0.5 + 0.068 * S);
  keypadGroup.rotation.x = 0.44;
  animGroup.add(keypadGroup);

  const kpPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.018 * S, 0.155 * S, 0.005 * S, 1, 2.5));
  const kpPlate = markNamedPart(makeMesh('kiosk_keypad_plate', kpPlateGeo, matSteel));
  keypadGroup.add(kpPlate);
  kpPlateGeo.dispose();

  const keyGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.2);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const k = makeMesh(`keypad_num_${row}_${col}`, keyGeo, matTrim);
      k.position.set((-0.075 + col * 0.042) * S, 0.012 * S, (-0.046 + row * 0.031) * S);
      keypadGroup.add(k);
    }
  }
  const actionKeyGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.2);
  const actionMats = [matKeyRed, matKeyYellow, matKeyGreen];
  for (let ai = 0; ai < 3; ai++) {
    const ak = makeMesh(`keypad_action_${ai + 1}`, actionKeyGeo, actionMats[ai]);
    ak.position.set(0.072 * S, 0.012 * S, (-0.046 + ai * 0.036) * S);
    keypadGroup.add(ak);
  }
  keyGeo.dispose();
  actionKeyGeo.dispose();

  // Keypad Privacy Hood Shield
  const shieldGeo = makeBeveledExtrude(
    [[-0.135 * S, 0], [0.135 * S, 0], [0.135 * S, 0.068 * S], [0.115 * S, 0.088 * S], [-0.115 * S, 0.088 * S], [-0.135 * S, 0.068 * S]],
    0.155 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [[[-0.112 * S, 0.008 * S], [0.112 * S, 0.008 * S], [0.105 * S, 0.068 * S], [-0.105 * S, 0.068 * S]]] }
  );
  const shieldMesh = makeMesh('kiosk_pin_shield', shieldGeo, matTrim);
  shieldMesh.position.set(0, 0.002 * S, -0.008 * S);
  keypadGroup.add(shieldMesh);
  shieldGeo.dispose();

  // Contactless NFC Reader Pad (Right Side of Console)
  const nfcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.11 * S, 0.008 * S, 1, 2.4));
  const nfcMesh = markNamedPart(makeMesh('kiosk_nfc_pad', nfcGeo, matTrim));
  nfcMesh.position.set(0.18 * S, L.deskY + L.deskH * 0.86, L.bodyD * 0.5 + 0.068 * S);
  nfcMesh.rotation.x = 0.44;
  animGroup.add(nfcMesh);
  nfcGeo.dispose();

  const nfcLedGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const nfcLed = makeMesh('kiosk_nfc_led', nfcLedGeo, matGlow, false);
  nfcLed.position.set(0.18 * S, L.deskY + L.deskH * 0.96, L.bodyD * 0.5 + 0.042 * S);
  nfcLed.rotation.x = 0.44;
  animGroup.add(nfcLed);
  nfcLedGeo.dispose();

  // Cash Dispenser Slot Bezel + Prismatic Cash Tray (drawer_cash_pivot)
  const slotBezelGeo = makeRecessedPanel(L.drawerW + 0.055 * S, 0.072 * S, 0.055 * S, 0.014 * S, 0.040 * S, 0.006 * S, { upAxis: '+z' });
  const slotBezel = markNamedPart(makeMesh('kiosk_cash_slot_bezel', slotBezelGeo, matSteel));
  slotBezel.position.set(-0.08 * S, L.drawerY, L.bodyD * 0.5 + 0.145 * S);
  animGroup.add(slotBezel);
  slotBezelGeo.dispose();

  const drawerCashPivot = markNamedPart(mountPivotAtLocal(
    'drawer_cash_pivot',
    animGroup,
    [-0.08 * S, L.drawerY, L.bodyD * 0.5 + 0.115 * S],
    {
      role: 'cash_dispenser_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerCashOffset = makeOffsetGroup(drawerCashPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const trayGeo = makeRoundedBox(L.drawerW * 0.86, 0.018 * S, 0.15 * S, 0.005 * S, 1, 2.4);
  const trayMesh = markNamedPart(makeMesh('kiosk_cash_tray', trayGeo, matSteel));
  trayMesh.position.set(0, -0.014 * S, 0.01 * S);
  drawerCashOffset.add(trayMesh);
  trayGeo.dispose();

  const noteGeo = makeRoundedBox(0.155 * S, 0.016 * S, 0.076 * S, 0.003 * S, 1, 2.2);
  const noteBandGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.080 * S, 0.002 * S, 1, 2.2);
  const noteStack = makeMesh('kiosk_dispensed_cash', noteGeo, matCash);
  noteStack.position.set(0, 0.004 * S, 0.032 * S);
  noteStack.rotation.y = 0.06;
  drawerCashOffset.add(noteStack);
  const noteBand = makeMesh('kiosk_cash_band', noteBandGeo, matPaper);
  noteBand.position.set(0, 0.004 * S, 0.032 * S);
  noteBand.rotation.y = 0.06;
  drawerCashOffset.add(noteBand);
  noteGeo.dispose();
  noteBandGeo.dispose();

  // 4. Upper Terminal Head with True Recessed Screen Alcove (+Z)
  const upperCenterY = L.deskY + L.deskH + L.upperH * 0.5;
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.upperD, 0.064 * S, 0.14 * S, 0.018 * S, { upAxis: '+z' });
  const upperMesh = markNamedPart(makeMesh('kiosk_upper_head', upperGeo, matBody));
  upperMesh.position.set(0, upperCenterY, L.upperZ);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Recessed Screen Backing, 512px ATM Display Decal & Protective Glass
  const screenW = L.bodyW * 0.54;
  const screenH = L.upperH * 0.58;
  const screenX = -0.075 * S;
  const screenY = upperCenterY + 0.01 * S;
  const recessBackZ = L.upperZ + L.upperD * 0.5 - 0.132 * S;

  const screenBackGeo = makeRoundedBox(screenW + 0.036 * S, screenH + 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('kiosk_screen_bezel', screenBackGeo, matTrim));
  screenBack.position.set(screenX, screenY, recessBackZ + 0.012 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('kiosk_screen_display', screenBack, matScreenDecal, [screenW, screenH], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW + 0.012 * S, screenH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(screenX, screenY, recessBackZ + 0.036 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Tactile Screen-Edge Function Buttons (4 Left + 4 Right)
  const fnKeyGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (let bi = 0; bi < 4; bi++) {
      const btn = makeMesh(`screen_fn_btn_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, fnKeyGeo, matSteel);
      btn.position.set(
        screenX + sx * (screenW * 0.5 + 0.036 * S),
        screenY + (1.5 - bi) * (screenH * 0.21),
        recessBackZ + 0.024 * S
      );
      animGroup.add(btn);
    }
  }
  fnKeyGeo.dispose();

  // Right-Side Card Reader, Receipt Printer & Protruding Paper Receipt
  const rightColX = L.bodyW * 0.30;
  const cardHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.048 * S, 0.010 * S, 1, 2.4));
  const cardHousing = markNamedPart(makeMesh('kiosk_card_reader', cardHousingGeo, matTrim));
  cardHousing.position.set(rightColX, upperCenterY - 0.07 * S, recessBackZ + 0.030 * S);
  animGroup.add(cardHousing);
  cardHousingGeo.dispose();

  const cardGlowGeo = makeRoundedBox(0.078 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const cardGlow = makeMesh('kiosk_card_slot_led', cardGlowGeo, matGlow, false);
  cardGlow.position.set(rightColX, upperCenterY - 0.055 * S, recessBackZ + 0.058 * S);
  animGroup.add(cardGlow);
  cardGlowGeo.dispose();

  const receiptGeo = makeRoundedBox(0.110 * S, 0.088 * S, 0.038 * S, 0.008 * S, 1, 2.4);
  const receiptUnit = markNamedPart(makeMesh('kiosk_receipt_printer', receiptGeo, matSteel));
  receiptUnit.position.set(rightColX, upperCenterY + 0.11 * S, recessBackZ + 0.024 * S);
  animGroup.add(receiptUnit);
  receiptGeo.dispose();

  const paperStubGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.005 * S, 0.001 * S, 1, 2.0);
  const paperStub = makeMesh('kiosk_receipt_stub', paperStubGeo, matPaper);
  paperStub.position.set(rightColX, upperCenterY + 0.082 * S, recessBackZ + 0.052 * S);
  paperStub.rotation.x = 0.36;
  animGroup.add(paperStub);
  paperStubGeo.dispose();

  // Top Bezel Security Camera Dome & Speaker Bar
  const camRingGeo = new THREE.CylinderGeometry(L.rLens, L.rLens * 1.15, 0.022 * S, 12);
  const camRing = makeMesh('kiosk_camera_bezel', camRingGeo, matSteel);
  camRing.rotation.x = Math.PI * 0.5;
  camRing.position.set(screenX, upperCenterY + L.upperH * 0.38, recessBackZ + 0.018 * S);
  animGroup.add(camRing);
  camRingGeo.dispose();

  const camLensGeo = new THREE.SphereGeometry(L.rLens * 0.72, 10, 8);
  const camLens = makeMesh('kiosk_camera_lens', camLensGeo, matGlass, false);
  camLens.position.set(screenX, upperCenterY + L.upperH * 0.38, recessBackZ + 0.028 * S);
  animGroup.add(camLens);
  camLensGeo.dispose();

  // 5. Weather Canopy, Privacy Wings, Illuminated Header Lightbox & Safety Bollards (Structure Knob)
  let roofTopY = L.upperTopY;
  if (L.hasWeatherCanopy) {
    const canopyProfile = [
      [L.upperZ - L.upperD * 0.5 - 0.02 * S, 0],
      [L.upperZ + L.upperD * 0.5 + L.canopyOverhang, 0.03 * S],
      [L.upperZ + L.upperD * 0.5 + L.canopyOverhang + 0.02 * S, L.canopyH * 0.82],
      [L.upperZ + L.upperD * 0.5 + 0.08 * S, L.canopyH],
      [L.upperZ - L.upperD * 0.5 - 0.02 * S, L.canopyH * 0.92]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyProfile, L.bodyW + 0.14 * S, 0.018 * S, {
      axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    const canopyMesh = markNamedPart(makeMesh('kiosk_weather_canopy', canopyGeo, matTrim));
    canopyMesh.position.set(0, L.upperTopY - 0.015 * S, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    // Front Illuminated Header Sign Box
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04 * S, L.canopyH * 0.66, 0.06 * S, 0.010 * S, 1, smooth));
    const signBox = markNamedPart(makeMesh('kiosk_header_lightbox', signBoxGeo, matBody));
    signBox.position.set(0, L.upperTopY + L.canopyH * 0.44, L.upperZ + L.upperD * 0.5 + L.canopyOverhang + 0.008 * S);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    mountSurfaceDecal('kiosk_header_sign_decal', signBox, matSignDecal, [L.bodyW - 0.04 * S, L.canopyH * 0.50], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Under-Canopy Downlight LED Strip
    const downlightGeo = makeRoundedBox(L.bodyW * 0.72, 0.016 * S, 0.045 * S, 0.005 * S, 1, 2.2);
    const downlight = makeMesh('kiosk_canopy_downlight', downlightGeo, matGlow, false);
    downlight.position.set(0, L.upperTopY + 0.006 * S, L.upperZ + L.upperD * 0.5 + L.canopyOverhang * 0.52);
    animGroup.add(downlight);
    downlightGeo.dispose();

    // Twin Contoured Side Privacy Wings
    const wingProfile = [
      [L.upperZ + L.upperD * 0.5 - 0.04 * S, 0],
      [L.upperZ + L.upperD * 0.5 + L.canopyOverhang * 0.72, 0.08 * S],
      [L.upperZ + L.upperD * 0.5 + L.canopyOverhang * 0.88, L.upperH + 0.02 * S],
      [L.upperZ + L.upperD * 0.5 - 0.04 * S, L.upperH + 0.02 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingProfile, 0.036 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    const wingGlassGeo = makeRoundedBox(0.012 * S, L.upperH * 0.52, L.canopyOverhang * 0.44, 0.004 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`kiosk_privacy_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBody);
      wing.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), L.deskY + L.deskH, 0);
      animGroup.add(wing);

      const wg = makeMesh(`kiosk_wing_window_${sx > 0 ? 'l' : 'r'}`, wingGlassGeo, matGlass, false);
      wg.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), upperCenterY + 0.04 * S, L.upperZ + L.upperD * 0.5 + L.canopyOverhang * 0.36);
      animGroup.add(wg);
    }
    wingGeo.dispose();
    wingGlassGeo.dispose();

    // Twin Flanking Curb Safety Bollards (Cleared Outside Vault Door Arc)
    const bollardPts = [
      [0, 0],
      [L.rBollard * 1.18, 0],
      [L.rBollard * 1.18, 0.045 * S],
      [L.rBollard, 0.055 * S],
      [L.rBollard * 0.96, 0.62 * S],
      [L.rBollard * 0.76, 0.68 * S],
      [0, 0.70 * S]
    ];
    const bollardGeo = makeLatheProfile(bollardPts, 14);
    const bollardStripeGeo = new THREE.CylinderGeometry(L.rBollard * 1.02, L.rBollard * 1.02, 0.045 * S, 14);
    for (const sx of [-1, 1]) {
      const bx = sx * (L.bodyW * 0.5 + 0.145 * S);
      const bz = L.bodyD * 0.34;
      const bol = makeMesh(`kiosk_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matSteel);
      bol.position.set(bx, L.plinthH - 0.008 * S, bz);
      animGroup.add(bol);

      const stripe = makeMesh(`kiosk_bollard_stripe_${sx > 0 ? 'l' : 'r'}`, bollardStripeGeo, matKeyYellow);
      stripe.position.set(bx, L.plinthH + 0.52 * S, bz);
      animGroup.add(stripe);
    }
    bollardGeo.dispose();
    bollardStripeGeo.dispose();

    roofTopY = L.upperTopY + L.canopyH;
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.05 * S, 0.068 * S, L.upperD + 0.08 * S, 0.014 * S, 2, smooth));
    const capMesh = markNamedPart(makeMesh('kiosk_compact_cap', capGeo, matTrim));
    capMesh.position.set(0, L.upperTopY + 0.024 * S, L.upperZ + 0.02 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    const compactLedGeo = makeRoundedBox(L.bodyW * 0.68, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.2);
    const compactLed = makeMesh('kiosk_compact_beacon', compactLedGeo, matGlow, false);
    compactLed.position.set(0, L.upperTopY + 0.026 * S, L.upperZ + L.upperD * 0.5 + 0.062 * S);
    animGroup.add(compactLed);
    compactLedGeo.dispose();

    roofTopY = L.upperTopY + 0.060 * S;
  }

  // 6. Side Accent Strips, Roof Telemetry Stub & Rear Service Details (Back-3/4 & Top-Down Polish)
  const sideBarGeo = makeRoundedBox(0.022 * S, L.lowerH + L.upperH * 0.85, 0.065 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sb = makeMesh(`kiosk_side_trim_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matSteel);
    sb.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.plinthH + (L.lowerH + L.upperH) * 0.48, -L.bodyD * 0.16);
    animGroup.add(sb);
  }
  sideBarGeo.dispose();

  // Asymmetric Roof Telemetry Antenna Stub (-X Rear Corner)
  const antBaseGeo = new THREE.CylinderGeometry(0.028 * S, 0.036 * S, 0.04 * S, 10);
  const antBase = makeMesh('kiosk_antenna_base', antBaseGeo, matSteel);
  antBase.position.set(-L.bodyW * 0.34, roofTopY + 0.012 * S, L.upperZ - L.upperD * 0.28);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antMastGeo = new THREE.CylinderGeometry(0.008 * S, 0.012 * S, 0.18 * S, 8);
  const antMast = makeMesh('kiosk_antenna_mast', antMastGeo, matTrim);
  antMast.position.set(-L.bodyW * 0.34, roofTopY + 0.11 * S, L.upperZ - L.upperD * 0.28);
  animGroup.add(antMast);
  antMastGeo.dispose();

  // Rear Ventilation Louver Panel & Armored Power Conduit (-Z)
  const rearZ = -L.bodyD * 0.5;
  const ventFrameGeo = makeRecessedPanel(L.bodyW * 0.64, 0.34 * S, 0.048 * S, 0.026 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const ventFrame = markNamedPart(makeMesh('kiosk_rear_vent', ventFrameGeo, matTrim));
  ventFrame.position.set(0, upperCenterY + 0.06 * S, rearZ - 0.012 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.54, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.2);
  for (let si = 0; si < 5; si++) {
    const slat = makeMesh(`rear_vent_slat_${si + 1}`, slatGeo, matSteel);
    slat.position.set(0, upperCenterY + 0.16 * S - si * 0.052 * S, rearZ - 0.022 * S);
    slat.rotation.x = 0.42;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear Armored Junction Box & Curved Power Cable to Plinth
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.075 * S, 0.010 * S, 1, 2.4));
  const jbox = markNamedPart(makeMesh('kiosk_rear_junction_box', jboxGeo, matSteel));
  jbox.position.set(L.bodyW * 0.22, L.plinthH + 0.36 * S, rearZ - 0.028 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const cableGeo = makeTaperedTube(
    [
      [L.bodyW * 0.22, L.plinthH + 0.26 * S, rearZ - 0.032 * S],
      [L.bodyW * 0.22, L.plinthH + 0.14 * S, rearZ - 0.068 * S],
      [L.bodyW * 0.16, L.plinthH + 0.05 * S, rearZ - 0.064 * S],
      [L.bodyW * 0.12, L.plinthH - 0.01 * S, rearZ - 0.042 * S]
    ],
    L.rCable, 12, 8
  );
  const cableMesh = makeMesh('kiosk_power_conduit', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  mountSurfaceDecal('kiosk_rear_service_plate', lowerMesh, matRearDecal, [0.30 * S, 0.15 * S], {
    face: '-z',
    offsetUV: [-0.14 * S, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.vaultMidY, L.bodyD * 0.5 - 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.18 * S, L.deskY + L.deskH + 0.01 * S, L.bodyD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0.06 * S, roofTopY, L.upperZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, lowerMesh, deskMesh, upperMesh], {
    name: 'col_kiosk_body',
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