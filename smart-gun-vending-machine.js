// Asset: smart_gun_vending_machine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Smart-Arms Cyberpunk Vending Kiosk
export const meta = {
  id: 'smart_gun_vending_machine',
  name: 'Smart Gun Vending Machine',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['scifi', 'cyberpunk', 'vending_machine', 'armory', 'kiosk', 'interactive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding dispensing tray for dispensed smart-blaster or ammo pickup',
    slot_1: 'Upper illuminated display rack slot inside the showcase bay',
    slot_2: 'Lower illuminated display rack slot inside the showcase bay',
    top_stack: 'Armored top deck for stacking beacons, crates, or rooftop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_tactical',
      options: ['neon_tactical', 'mil_olive', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.28,
      step: 0.06
    },
    addonTier: {
      type: 'select',
      group: 'structure',
      default: 'armored_full',
      options: ['minimal', 'holo_sign', 'armored_full']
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
      label: 'Neon Tactical Armory',
      values: { colorway: 'neon_tactical', accentColor: '', machineWidth: 1.04, addonTier: 'armored_full', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Dispenser',
      values: { colorway: 'mil_olive', accentColor: '', machineWidth: 0.86, addonTier: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hazard Kiosk',
      values: { colorway: 'hazard_amber', accentColor: '', machineWidth: 1.28, addonTier: 'armored_full', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night District Vendor',
      values: { colorway: 'neon_tactical', accentColor: '#FF3B6B', machineWidth: 1.04, addonTier: 'holo_sign', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Restock Showcase',
      values: { colorway: 'mil_olive', accentColor: '#FF9E2C', machineWidth: 1.16, addonTier: 'holo_sign', openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_pulse_pistol',
    'tactical_ammo_crate',
    'cyber_holo_terminal',
    'street_neon_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_tactical', 'mil_olive', 'hazard_amber'], 'neon_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineWidth = clamp(options.machineWidth, 0.86, 1.28, 1.04);
  const addonTier = pick(options.addonTier, ['minimal', 'holo_sign', 'armored_full'], 'armored_full');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineWidth, addonTier, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    neon_tactical: {
      body: '#2C3340', trim: '#525E70', armor: '#1E242E', metal: '#A9B6C6',
      rubber: '#242830', gunBody: '#3E4756', gunAccent: '#C93B4B', glow: '#00E5FF',
      signBg: '#101824', signAccent: '#FF3B6B'
    },
    mil_olive: {
      body: '#485642', trim: '#6E7A65', armor: '#2E362B', metal: '#9AA398',
      rubber: '#252924', gunBody: '#3A4038', gunAccent: '#D4A24C', glow: '#FF9E2C',
      signBg: '#182016', signAccent: '#FF9E2C'
    },
    hazard_amber: {
      body: '#D98E2B', trim: '#3A414A', armor: '#282D35', metal: '#B8C4D0',
      rubber: '#23262B', gunBody: '#343B44', gunAccent: '#E05A2B', glow: '#00E5FF',
      signBg: '#1D1A14', signAccent: '#FFB300'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = machineWidth * S;
  const bodyH = 1.88 * S;
  const bodyD = 0.72 * S;
  const footH = 0.08 * S;
  const coreD = 0.50 * S;
  const coreZ = -bodyD * 0.5 + coreD * 0.5;
  const fasciaD = 0.22 * S;
  const fasciaZ = bodyD * 0.5 - fasciaD * 0.5;
  const bayW = bodyW * 0.60;
  const bayH = bodyH * 0.55;
  const bayX = -bodyW * 0.5 + 0.036 * S + bayW * 0.5;
  const bayY = footH + bodyH * 0.66;
  const ctrlW = bodyW - bayW - 0.104 * S;
  const ctrlX = bayX + bayW * 0.5 + 0.022 * S + ctrlW * 0.5;
  const chuteH = bodyH * 0.27;
  const chuteY = footH + 0.045 * S + chuteH * 0.5;
  const roofY = footH + bodyH;
  const hasHoloSign = addonTier === 'holo_sign' || addonTier === 'armored_full';
  const hasAmmoLocker = addonTier === 'armored_full';
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, coreD, coreZ, fasciaD, fasciaZ,
    bayW, bayH, bayX, bayY, ctrlW, ctrlX, chuteH, chuteY, roofY,
    hasHoloSign, hasAmmoLocker, smooth
  });

  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.42,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.32, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.30, hdrMetalness: 0.62,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.24
  });
  const matArmor = makeMat('mat_vending_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.52
  });
  const matMetal = makeMat('mat_vending_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_vending_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matGunBody = makeMat('mat_gun_body', 'metal_hardware', {
    color: pal.gunBody, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGunAccent = makeMat('mat_gun_accent', 'cloth_accent', {
    color: pal.gunAccent, roughness: 0.44, metalness: 0.14
  });
  const matGlass = makeMat('mat_vending_glass', 'glass_clear', {
    color: '#9AE6FF', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vending_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_vending_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1320';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMART-ARMS', w * 0.5, 58, w - 44);
    ctx2d.fillStyle = '#D8F3FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('AUTO-AIM // MK-IV', w * 0.5, 96, w - 44);
    ctx2d.fillStyle = '#14263B';
    ctx2d.fillRect(28, 114, w - 56, 72);
    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 114, w - 56, 72);
    ctx2d.fillStyle = pal.signAccent;
    ctx2d.fillRect(58, 134, 130, 22);
    ctx2d.fillRect(88, 154, 34, 24);
    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CR 250  READY', w * 0.5, 222, w - 44);
  }, {
    width: 320, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#184A5E', dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_vending_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMART GUNS', w * 0.5, 78, w - 48);
    ctx2d.fillStyle = pal.signAccent;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('24H TACTICAL DISPENSER', w * 0.5, 124, w - 48);
  }, {
    width: 512, height: 152, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: '#22384A', dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_vending_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 18, h);
      ctx2d.lineTo(sx + 18 + h * 0.55, 0);
      ctx2d.lineTo(sx + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(26, 16, w - 52, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTHORIZED ID ONLY', w * 0.5, h * 0.5 + 8, w - 68);
  }, { width: 320, height: 72, roughness: 0.44, metalness: 0.12 });

  const matRearWarnDecal = makeCanvasDecal('mat_vending_rear_warn', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('COOLANT & ARMORY BUS', w * 0.5, 84, w - 32);
  }, { width: 256, height: 112, roughness: 0.48, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_tactical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.body);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_armor) matByName.mat_vending_armor.color.set(p.armor);
    if (matByName.mat_vending_metal) matByName.mat_vending_metal.color.set(p.metal);
    if (matByName.mat_vending_rubber) matByName.mat_vending_rubber.color.set(p.rubber);
    if (matByName.mat_gun_body) matByName.mat_gun_body.color.set(p.gunBody);
    if (matByName.mat_gun_accent) matByName.mat_gun_accent.color.set(p.gunAccent);
    if (matByName.mat_vending_glow) {
      matByName.mat_vending_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vending_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_vending_glow, gHex, 1.55);
    }
    if (matByName.mat_vending_screen) {
      setDayEmissive(matByName.mat_vending_screen, '#184A5E', 0.32);
      setNightEmissive(matByName.mat_vending_screen, gHex, 0.85);
    }
    if (matByName.mat_vending_sign) {
      setDayEmissive(matByName.mat_vending_sign, '#22384A', 0.28);
      setNightEmissive(matByName.mat_vending_sign, gHex, 0.95);
    }
  });

  // 1. Plinth & Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, L.footH * 0.72, L.bodyD * 0.88, 0.014 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('vending_plinth', plinthGeo, matArmor));
  plinthMesh.position.set(0, L.footH * 0.62, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.018 * S],
    [0.044 * S, 0.036 * S], [0.044 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.095 * S), 0, sz * (L.bodyD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Rear Armored Core + Side Armor Ribs + Top Crown
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.coreD, 0.026 * S, 2, L.smooth, 0.988));
  const coreMesh = markNamedPart(makeMesh('vending_chassis_core', coreGeo, matBody));
  coreMesh.position.set(0, L.footH + L.bodyH * 0.5, L.coreZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.068 * S, L.bodyD + 0.016 * S, 0.018 * S, 2, L.smooth));
  const roofCrown = markNamedPart(makeMesh('vending_roof_crown', collarGeo, matTrim));
  roofCrown.position.set(0, L.roofY - 0.022 * S, 0);
  animGroup.add(roofCrown);
  const baseSkirt = makeMesh('vending_base_skirt', collarGeo, matArmor);
  baseSkirt.position.set(0, L.footH + 0.030 * S, 0);
  animGroup.add(baseSkirt);
  collarGeo.dispose();

  const sideCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH * 0.88, L.fasciaD + 0.06 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`vending_side_cheek_${sx > 0 ? 'r' : 'l'}`, sideCheekGeo, matTrim);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.footH + L.bodyH * 0.5, L.fasciaZ - 0.02 * S);
    animGroup.add(cheek);
  }
  sideCheekGeo.dispose();

  // 3. Recessed Illuminated Showcase Bay (Front-Left) + Smart-Blaster Displays
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.fasciaD, 0.034 * S, 0.172 * S, 0.012 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('vending_display_bay', bayGeo, matArmor));
  bayMesh.position.set(L.bayX, L.bayY, L.fasciaZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const buildMiniSmartGun = (prefix, lenScale, gunParent, pos, rotY) => {
    const g = makeGroup(prefix);
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(0, rotY, 0.08);
    const rx = 0.24 * lenScale * S;
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(rx, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    const rec = makeMesh(`${prefix}_receiver`, recGeo, matGunBody);
    g.add(rec);
    recGeo.dispose();

    const shroudGeo = makeRoundedBox(rx * 0.58, 0.024 * S, 0.034 * S, 0.005 * S, 1, 2.8);
    const shroud = makeMesh(`${prefix}_shroud`, shroudGeo, matGunAccent);
    shroud.position.set(rx * 0.14, 0.032 * S, 0);
    g.add(shroud);
    shroudGeo.dispose();

    const barrelGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.012 * S, rx * 0.34], [0.016 * S, rx * 0.38], [0, rx * 0.38]
    ], 10);
    const barrel = makeMesh(`${prefix}_barrel`, barrelGeo, matMetal);
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(rx * 0.44, 0.006 * S, 0);
    g.add(barrel);
    barrelGeo.dispose();

    const gripGeo = makeRoundedBox(0.040 * S, 0.072 * S, 0.030 * S, 0.007 * S, 1, 2.8);
    const grip = makeMesh(`${prefix}_grip`, gripGeo, matRubber);
    grip.position.set(-rx * 0.28, -0.050 * S, 0);
    grip.rotation.z = -0.24;
    g.add(grip);
    gripGeo.dispose();

    const opticGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6);
    const optic = makeMesh(`${prefix}_optic`, opticGeo, matGlow, false);
    optic.position.set(-rx * 0.02, 0.048 * S, 0);
    g.add(optic);
    opticGeo.dispose();

    gunParent.add(g);
    return g;
  };

  const shelfW = L.bayW - 0.076 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.022 * S, 0.145 * S, 0.006 * S, 1, 2.8));
  const ledStripGeo = makeRoundedBox(shelfW - 0.024 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const rackStandGeo = makeRoundedBox(0.022 * S, 0.052 * S, 0.052 * S, 0.005 * S, 1, 2.6);
  const shelfYs = [L.bayY + L.bayH * 0.16, L.bayY - L.bayH * 0.18];

  for (const [si, sy] of shelfYs.entries()) {
    const shelf = markNamedPart(makeMesh(`vending_shelf_${si + 1}`, shelfGeo, matMetal));
    shelf.position.set(L.bayX, sy, L.fasciaZ + 0.015 * S);
    animGroup.add(shelf);

    const led = makeMesh(`vending_shelf_led_${si + 1}`, ledStripGeo, matGlow, false);
    led.position.set(L.bayX, sy - 0.012 * S, L.fasciaZ + 0.084 * S);
    animGroup.add(led);

    for (const sx of [-1, 1]) {
      const stand = makeMesh(`vending_rack_stand_${si + 1}_${sx > 0 ? 'r' : 'l'}`, rackStandGeo, matTrim);
      stand.position.set(L.bayX + sx * shelfW * 0.24, sy + 0.032 * S, L.fasciaZ + 0.012 * S);
      animGroup.add(stand);
    }
  }
  shelfGeo.dispose(); ledStripGeo.dispose(); rackStandGeo.dispose();

  buildMiniSmartGun('display_smart_rifle', 1.32, animGroup, [L.bayX - 0.01 * S, shelfYs[0] + 0.095 * S, L.fasciaZ + 0.015 * S], 0.12);
  buildMiniSmartGun('display_smart_smg', 0.96, animGroup, [L.bayX - shelfW * 0.16, shelfYs[1] + 0.088 * S, L.fasciaZ + 0.015 * S], 0.18);

  const ammoCellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.096 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  const cellCapGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.052 * S, 0.004 * S, 1, 2.5);
  for (let ci = 0; ci < 2; ci++) {
    const cx = L.bayX + shelfW * (0.20 + ci * 0.16);
    const cell = makeMesh(`display_ammo_cell_${ci + 1}`, ammoCellGeo, matGunAccent);
    cell.position.set(cx, shelfYs[1] + 0.058 * S, L.fasciaZ + 0.016 * S);
    animGroup.add(cell);
    const cap = makeMesh(`display_ammo_cap_${ci + 1}`, cellCapGeo, matGlow, false);
    cap.position.set(cx, shelfYs[1] + 0.108 * S, L.fasciaZ + 0.016 * S);
    animGroup.add(cap);
  }
  ammoCellGeo.dispose(); cellCapGeo.dispose();

  // 4. Hinged Armored Glass Showcase Door (`door_l_pivot` on -X edge, opens outward with -Y)
  const doorPivotX = L.bayX - L.bayW * 0.5 + 0.010 * S;
  const doorPivotZ = L.fasciaZ + L.fasciaD * 0.5 + 0.008 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorPivotX, L.bayY, doorPivotZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const frameT = 0.036 * S;
  const doorThick = 0.028 * S;
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, frameT, doorThick, 0.007 * S, 1, 2.8));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, L.bayH - frameT * 2 + 0.012 * S, doorThick, 0.007 * S, 1, 2.8));
  const topRail = makeMesh('door_frame_top', hRailGeo, matTrim);
  topRail.position.set(L.bayW * 0.5, L.bayH * 0.5 - frameT * 0.5, doorThick * 0.5);
  doorOffset.add(topRail);
  const botRail = makeMesh('door_frame_bot', hRailGeo, matTrim);
  botRail.position.set(L.bayW * 0.5, -L.bayH * 0.5 + frameT * 0.5, doorThick * 0.5);
  doorOffset.add(botRail);
  const leftRail = makeMesh('door_frame_left', vRailGeo, matTrim);
  leftRail.position.set(frameT * 0.5, 0, doorThick * 0.5);
  doorOffset.add(leftRail);
  const rightRail = makeMesh('door_frame_right', vRailGeo, matTrim);
  rightRail.position.set(L.bayW - frameT * 0.5, 0, doorThick * 0.5);
  doorOffset.add(rightRail);
  hRailGeo.dispose(); vRailGeo.dispose();

  const glassPaneGeo = makeRoundedBox(L.bayW - frameT * 1.75, L.bayH - frameT * 1.75, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('door_armored_glass', glassPaneGeo, matGlass, false));
  glassPane.position.set(L.bayW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(glassPane);
  glassPaneGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.022 * S, 0.22 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const doorHandle = markNamedPart(makeMesh('door_handle', handleBarGeo, matMetal));
  doorHandle.position.set(L.bayW - frameT * 0.5, 0, doorThick + 0.028 * S);
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  for (const hy of [-0.08 * S, 0.08 * S]) {
    makeStrutBetween(
      `door_handle_standoff_${hy > 0 ? 'top' : 'bot'}`,
      [L.bayW - frameT * 0.5, hy, doorThick * 0.6],
      [L.bayW - frameT * 0.5, hy, doorThick + 0.026 * S],
      0.009 * S, matArmor, { embed: 0.006 * S, parent: doorOffset }
    );
  }

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const ky of [-L.bayH * 0.34, L.bayH * 0.34]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${ky > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(doorPivotX, L.bayY + ky, doorPivotZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Right Control & Biometric Console Column
  const ctrlColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.bayH, L.fasciaD - 0.016 * S, 0.014 * S, 1, 2.8));
  const ctrlColMesh = markNamedPart(makeMesh('vending_control_column', ctrlColGeo, matTrim));
  ctrlColMesh.position.set(L.ctrlX, L.bayY, L.fasciaZ - 0.008 * S);
  animGroup.add(ctrlColMesh);
  ctrlColGeo.dispose();

  const screenBezelW = L.ctrlW - 0.036 * S;
  const screenBezelH = L.bayH * 0.34;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('vending_oled_bezel', screenBezelGeo, matArmor));
  screenBezel.position.set(L.ctrlX, L.bayY + L.bayH * 0.25, L.fasciaZ + L.fasciaD * 0.5 - 0.004 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('vending_oled_screen', screenBezel, matScreenDecal, [screenBezelW - 0.042 * S, screenBezelH - 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.015 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const btnCols = 3;
  const btnRows = 2;
  for (let r = 0; r < btnRows; r++) {
    for (let c = 0; c < btnCols; c++) {
      const bx = L.ctrlX + (c - 1) * 0.046 * S;
      const by = L.bayY - 0.02 * S - r * 0.040 * S;
      const isEnter = r === 1 && c === 2;
      const btn = makeMesh(`vending_keypad_${r}_${c}`, btnGeo, isEnter ? matGlow : matMetal, false);
      btn.position.set(bx, by, L.fasciaZ + L.fasciaD * 0.5 - 0.006 * S);
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  const bioPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.68, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const bioPad = markNamedPart(makeMesh('vending_biometric_pad', bioPadGeo, matArmor));
  bioPad.position.set(L.ctrlX, L.bayY - L.bayH * 0.26, L.fasciaZ + L.fasciaD * 0.5 - 0.004 * S);
  animGroup.add(bioPad);
  bioPadGeo.dispose();

  const bioGlowGeo = makeRoundedBox(L.ctrlW * 0.48, 0.095 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const bioGlow = makeMesh('vending_biometric_glow', bioGlowGeo, matGlow, false);
  bioGlow.position.set(L.ctrlX, L.bayY - L.bayH * 0.26, L.fasciaZ + L.fasciaD * 0.5 + 0.008 * S);
  animGroup.add(bioGlow);
  bioGlowGeo.dispose();

  const cardSlotGeo = makeRoundedBox(L.ctrlW * 0.62, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const cardSlot = makeMesh('vending_card_reader', cardSlotGeo, matMetal);
  cardSlot.position.set(L.ctrlX, L.bayY - L.bayH * 0.41, L.fasciaZ + L.fasciaD * 0.5 - 0.004 * S);
  animGroup.add(cardSlot);
  cardSlotGeo.dispose();

  // 6. Lower Dispensing Chute + Prismatic Sliding Pickup Drawer (`drawer_chute_pivot`)
  const chuteW = L.bodyW - 0.072 * S;
  const chuteGeo = makeRecessedPanel(chuteW, L.chuteH, L.fasciaD, 0.044 * S, 0.17 * S, 0.012 * S, { upAxis: '+z' });
  const chuteMesh = markNamedPart(makeMesh('vending_chute_housing', chuteGeo, matArmor));
  chuteMesh.position.set(0, L.chuteY, L.fasciaZ);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  mountSurfaceDecal('vending_hazard_strip', chuteMesh, matHazardDecal, [chuteW * 0.62, 0.056 * S], {
    face: '+z',
    offsetUV: [0, L.chuteH * 0.5 - 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chute_pivot', animGroup, [0, L.chuteY - L.chuteH * 0.22, L.fasciaZ + 0.015 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.20 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_chute_offset', { pos: [0, 0, openAmount * 0.18 * S] });

  const trayW = chuteW - 0.11 * S;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.048 * S, 0.145 * S, 0.008 * S, 1, 2.8));
  const trayMesh = markNamedPart(makeMesh('vending_pickup_tray', trayGeo, matRubber));
  trayMesh.position.set(0, 0, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.02 * S, 0.095 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const trayLip = makeMesh('vending_pickup_lip', trayLipGeo, matMetal);
  trayLip.position.set(0, 0.028 * S, 0.072 * S);
  drawerOffset.add(trayLip);
  trayLipGeo.dispose();

  const dispensedCaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.072 * S, 0.11 * S, 0.010 * S, 1, 2.6));
  const dispensedCase = makeMesh('vending_dispensed_case', dispensedCaseGeo, matGunAccent);
  dispensedCase.position.set(-0.04 * S, 0.056 * S, -0.004 * S);
  drawerOffset.add(dispensedCase);
  dispensedCaseGeo.dispose();

  // 7. Rear Cooling Louvers, Conduit & Top Service Hatch (4-View Polish)
  const rearVentW = L.bodyW * 0.76;
  const rearVentH = L.bodyH * 0.36;
  const rearVentGeo = makeRecessedPanel(rearVentW, rearVentH, 0.048 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('vending_rear_vent', rearVentGeo, matArmor));
  rearVent.position.set(0, L.footH + L.bodyH * 0.66, -L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(rearVentW - 0.08 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.6);
  for (let li = 0; li < 6; li++) {
    const slat = makeMesh(`vending_rear_slat_${li + 1}`, slatGeo, matTrim);
    const ly = L.footH + L.bodyH * 0.53 + li * 0.095 * S;
    slat.position.set(0, ly, -L.bodyD * 0.5 - 0.024 * S);
    slat.rotation.x = 0.32;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.075 * S, 0.010 * S, 1, 2.8));
  const jBox = markNamedPart(makeMesh('vending_rear_junction', jBoxGeo, matTrim));
  jBox.position.set(-L.bodyW * 0.20, L.footH + L.bodyH * 0.28, -L.bodyD * 0.5 - 0.028 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  mountSurfaceDecal('vending_rear_warning', coreMesh, matRearWarnDecal, [0.28 * S, 0.125 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.18, -L.bodyH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPipeGeo = makeTaperedTube([
    [-L.bodyW * 0.20, L.footH + L.bodyH * 0.36, -L.bodyD * 0.5 - 0.045 * S],
    [-L.bodyW * 0.20, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.082 * S],
    [L.bodyW * 0.18, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.082 * S],
    [L.bodyW * 0.18, L.footH + L.bodyH * 0.30, -L.bodyD * 0.5 - 0.010 * S]
  ], 0.018 * S, 14, 8);
  const rearPipe = makeMesh('vending_rear_coolant_pipe', rearPipeGeo, matMetal);
  animGroup.add(rearPipe);
  rearPipeGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.032 * S, L.bodyD * 0.50, 0.010 * S, 1, 2.8));
  const roofHatch = markNamedPart(makeMesh('vending_roof_hatch', hatchGeo, matArmor));
  roofHatch.position.set(0, L.roofY + 0.016 * S, -0.04 * S);
  animGroup.add(roofHatch);
  hatchGeo.dispose();

  const fanCowlGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.075 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const fan = makeMesh(`vending_roof_exhaust_${sx > 0 ? 'r' : 'l'}`, fanCowlGeo, matMetal);
    fan.position.set(sx * L.bodyW * 0.20, L.roofY + 0.022 * S, -L.bodyD * 0.16);
    animGroup.add(fan);
  }
  fanCowlGeo.dispose();

  // 8. Structure Tier A: Cantilevered Top Holo-Sign & Telemetry Mast
  if (L.hasHoloSign) {
    const signW = L.bodyW * 0.96;
    const signH = 0.28 * S;
    const signD = 0.14 * S;
    const signY = L.roofY + 0.08 * S + signH * 0.5;
    const signZ = L.bodyD * 0.5 - 0.11 * S;

    const signBoxGeo = makeRecessedPanel(signW, signH, signD, 0.026 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
    const signBox = markNamedPart(makeMesh('vending_holo_marquee', signBoxGeo, matArmor));
    signBox.position.set(0, signY, signZ);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    mountSurfaceDecal('vending_holo_sign_face', signBox, matSignDecal, [signW - 0.062 * S, signH - 0.062 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.020 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const sideGlowGeo = makeRoundedBox(0.018 * S, signH * 0.72, 0.024 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sGlow = makeMesh(`vending_sign_beacon_${sx > 0 ? 'r' : 'l'}`, sideGlowGeo, matGlow, false);
      sGlow.position.set(sx * (signW * 0.5 + 0.008 * S), signY, signZ + 0.015 * S);
      animGroup.add(sGlow);

      makeStrutBetween(
        `vending_sign_strut_${sx > 0 ? 'r' : 'l'}`,
        [sx * signW * 0.36, L.roofY - 0.005 * S, signZ - 0.12 * S],
        [sx * signW * 0.36, signY - signH * 0.32, signZ - 0.02 * S],
        0.018 * S, matMetal, { embed: 0.016 * S, parent: animGroup }
      );
    }
    sideGlowGeo.dispose();

    const mastGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.020 * S, 0.06 * S], [0.011 * S, 0.36 * S], [0.006 * S, 0.44 * S], [0, 0.44 * S]
    ], 10);
    const mast = markNamedPart(makeMesh('vending_telemetry_mast', mastGeo, matMetal));
    mast.position.set(-L.bodyW * 0.38, L.roofY + 0.01 * S, -L.bodyD * 0.24);
    animGroup.add(mast);
    mastGeo.dispose();

    const beaconTip = makeMesh('vending_mast_beacon', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    beaconTip.position.set(-L.bodyW * 0.38, L.roofY + 0.46 * S, -L.bodyD * 0.24);
    animGroup.add(beaconTip);
  }

  // 9. Structure Tier B: Right-Side Bolted Ammo Locker + Armored Crash Bumper (Asymmetry)
  if (L.hasAmmoLocker) {
    const lockerW = 0.20 * S;
    const lockerH = 0.56 * S;
    const lockerD = 0.38 * S;
    const lockerX = L.bodyW * 0.5 + lockerW * 0.5 + 0.018 * S;
    const lockerY = L.footH + L.bodyH * 0.44;
    const lockerZ = -0.02 * S;

    const lockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(lockerW, lockerH, lockerD, 0.016 * S, 2, L.smooth));
    const lockerMesh = markNamedPart(makeMesh('vending_side_ammo_locker', lockerGeo, matTrim));
    lockerMesh.position.set(lockerX, lockerY, lockerZ);
    animGroup.add(lockerMesh);
    lockerGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.028 * S, 0.045 * S], [0.028 * S, 0.045 * S], [0.022 * S, -0.045 * S], [-0.022 * S, -0.045 * S]],
      0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const latch = makeMesh('vending_locker_latch', latchGeo, matMetal);
    latch.position.set(lockerX + lockerW * 0.5 + 0.006 * S, lockerY + 0.06 * S, lockerZ);
    animGroup.add(latch);
    latchGeo.dispose();

    for (const ly of [-lockerH * 0.34, lockerH * 0.34]) {
      makeStrutBetween(
        `vending_locker_bracket_${ly > 0 ? 'top' : 'bot'}`,
        [L.bodyW * 0.5 - 0.02 * S, lockerY + ly, lockerZ],
        [lockerX - lockerW * 0.38, lockerY + ly, lockerZ],
        0.022 * S, matArmor, { embed: 0.016 * S, parent: animGroup }
      );
    }

    const conduitGeo = makeTaperedTube([
      [lockerX, lockerY + lockerH * 0.46, lockerZ - 0.06 * S],
      [lockerX + 0.02 * S, lockerY + lockerH * 0.62, lockerZ - 0.14 * S],
      [L.bodyW * 0.5 - 0.02 * S, lockerY + lockerH * 0.66, -L.bodyD * 0.30]
    ], 0.018 * S, 12, 8);
    const conduit = makeMesh('vending_locker_conduit', conduitGeo, matRubber);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const bumperGeo = makeTaperedTube([
      [-L.bodyW * 0.48, L.footH + 0.07 * S, L.bodyD * 0.5 - 0.01 * S],
      [-L.bodyW * 0.48, L.footH + 0.07 * S, L.bodyD * 0.5 + 0.072 * S],
      [L.bodyW * 0.48, L.footH + 0.07 * S, L.bodyD * 0.5 + 0.072 * S],
      [L.bodyW * 0.48, L.footH + 0.07 * S, L.bodyD * 0.5 - 0.01 * S]
    ], 0.020 * S, 16, 8);
    const bumper = markNamedPart(makeMesh('vending_crash_bumper', bumperGeo, matMetal));
    animGroup.add(bumper);
    bumperGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.bayX, shelfYs[0] + 0.04 * S, L.fasciaZ + 0.02 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.bayX, shelfYs[1] + 0.04 * S, L.fasciaZ + 0.02 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + 0.036 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([coreMesh, bayMesh, ctrlColMesh, chuteMesh], {
    name: 'col_vending_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([topRail, botRail, leftRail, rightRail], {
    name: 'col_vending_door',
    type: 'box',
    parentNode: doorOffset,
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