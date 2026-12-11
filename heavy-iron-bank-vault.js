// Asset: heavy_iron_bank_vault | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'heavy_iron_bank_vault',
  name: 'Heavy Iron Bank Vault',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['bank', 'vault', 'safe', 'iron', 'heist', 'industrial', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower vault chamber floor for gold bullion, relics, or heist loot pickups',
    slot_1: 'Upper interior steel shelf for lockboxes, documents, or small valuables',
    top_stack: 'Top crown of vault housing for alarm beacons, props, or stacked crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_reserve', 'cobalt_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vaultWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.04,
      max: 1.52,
      step: 0.06
    },
    hasGoldReserve: {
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
      label: 'Forged Iron Vault',
      values: { colorway: 'forged_iron', accentColor: '', vaultWidth: 1.28, hasGoldReserve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Safe',
      values: { colorway: 'cobalt_steel', accentColor: '', vaultWidth: 1.04, hasGoldReserve: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Reserve Vault',
      values: { colorway: 'gilded_reserve', accentColor: '', vaultWidth: 1.52, hasGoldReserve: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'After-Hours Alarm Vault',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', vaultWidth: 1.34, hasGoldReserve: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cobalt Chamber',
      values: { colorway: 'cobalt_steel', accentColor: '#FF9E2C', vaultWidth: 1.40, hasGoldReserve: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gold_bullion_stack',
    'bank_security_terminal',
    'armored_deposit_cart',
    'laser_tripwire_emitter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_reserve', 'cobalt_steel'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vaultWidth = clamp(options.vaultWidth, 1.04, 1.52, 1.28);
  const hasGoldReserve = options.hasGoldReserve !== undefined ? Boolean(options.hasGoldReserve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, vaultWidth, hasGoldReserve, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    forged_iron:    { body: '#3A414A', dark: '#262C34', steel: '#B6C2CE', brass: '#D4A24C', velvet: '#7A2430', gold: '#F2B83B', lamp: '#FF9E2C' },
    gilded_reserve: { body: '#2F3640', dark: '#1F242C', steel: '#C2CCD6', brass: '#E2B352', velvet: '#1F5C45', gold: '#FFCA3A', lamp: '#3FB950' },
    cobalt_steel:   { body: '#364963', dark: '#233044', steel: '#C0CEDC', brass: '#C9A258', velvet: '#5C2A4A', gold: '#F0BA42', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const plinthH = 0.10 * S;
  const vaultW = vaultWidth * S;
  const vaultH = 1.48 * S;
  const vaultD = 1.06 * S;
  const wallThick = 0.14 * S;
  const cavityD = vaultD * 0.72;
  const vaultCenterY = plinthH + vaultH * 0.5;
  const frontFaceZ = vaultD * 0.5;
  const backFaceZ = -vaultD * 0.5;
  const innerW = vaultW - wallThick * 2;
  const innerH = vaultH - wallThick * 2;
  const cavityFloorY = plinthH + wallThick;
  const cavityBackZ = frontFaceZ - cavityD;
  const cavityCenterZ = frontFaceZ - cavityD * 0.5;
  const shelfY = cavityFloorY + innerH * 0.52;
  const archProtrude = 0.026 * S;
  const doorW = innerW + 0.08 * S;
  const doorH = innerH + 0.08 * S;
  const doorThick = 0.105 * S;
  const doorHingeX = -doorW * 0.5 - 0.026 * S;
  const doorHingeZ = frontFaceZ + archProtrude + 0.010 * S;
  const doorOffsetX = doorW * 0.5 + 0.026 * S;
  const rDoorBoss = Math.min(doorW, doorH) * 0.37;
  const rWheel = rDoorBoss * 0.56;
  const rDial = Math.min(0.085 * S, rDoorBoss * 0.24);
  const rBolt = 0.024 * S;
  const rHinge = 0.036 * S;
  const rRivet = 0.013 * S;
  const rLamp = 0.052 * S;
  const topY = plinthH + vaultH;

  const L = strictLayout({
    S, plinthH, vaultW, vaultH, vaultD, wallThick, cavityD,
    vaultCenterY, frontFaceZ, backFaceZ, innerW, innerH,
    cavityFloorY, cavityBackZ, cavityCenterZ, shelfY, archProtrude,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ, doorOffsetX,
    rDoorBoss, rWheel, rDial, rBolt, rHinge, rRivet, rLamp, topY
  });

  const bodySmooth = roleProfile ? roleProfile.smoothness : 2.5;
  const matIronBody = makeMat('mat_vault_iron', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_vault_frame', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_vault_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_vault_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matVelvet = makeMat('mat_vault_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLampGlass = makeMat('mat_vault_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLampCore = makeMat('mat_vault_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_vault_iron) matByName.mat_vault_iron.color.set(p.body);
    if (matByName.mat_vault_frame) matByName.mat_vault_frame.color.set(p.dark);
    if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
    if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
    if (matByName.mat_vault_gold) matByName.mat_vault_gold.color.set(p.gold);
    if (matByName.mat_vault_velvet) matByName.mat_vault_velvet.color.set(p.velvet);
    if (matByName.mat_vault_lamp) {
      matByName.mat_vault_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_vault_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_vault_lamp, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Vault Chamber + Heavy Plinth Feet
  const bodyGeo = makeRecessedPanel(L.vaultW, L.vaultH, L.vaultD, L.wallThick, L.cavityD, 0.022 * S, { upAxis: '+z' });
  const vaultBody = markNamedPart(makeMesh('vault_body', bodyGeo, matIronBody));
  vaultBody.position.set(0, L.vaultCenterY, 0);
  animGroup.add(vaultBody);
  bodyGeo.dispose();

  const plinthBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW - 0.06 * S, L.plinthH * 0.74, L.vaultD - 0.06 * S, 0.016 * S, 2, bodySmooth));
  const plinthBeam = markNamedPart(makeMesh('vault_plinth_skid', plinthBeamGeo, matIronDark));
  plinthBeam.position.set(0, L.plinthH * 0.65, 0);
  animGroup.add(plinthBeam);
  plinthBeamGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.plinthH, 0.20 * S, 0.018 * S, 2, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vault_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIronDark);
      foot.position.set(sx * (L.vaultW * 0.5 - 0.12 * S), L.plinthH * 0.5, sz * (L.vaultD * 0.5 - 0.12 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Crown Cornice, Corner Armor Straps, Front Architrave & Lifting Eyebolts
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW + 0.044 * S, 0.072 * S, L.vaultD + 0.044 * S, 0.018 * S, 2, bodySmooth));
  const crownMesh = markNamedPart(makeMesh('vault_crown_cap', crownGeo, matIronDark));
  crownMesh.position.set(0, L.topY + 0.026 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const archHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW - 0.04 * S, L.wallThick * 0.82, L.archProtrude + 0.02 * S, 0.012 * S, 2, 2.8));
  const archTop = markNamedPart(makeMesh('vault_arch_top', archHGeo, matIronDark));
  archTop.position.set(0, L.topY - L.wallThick * 0.46, L.frontFaceZ + L.archProtrude * 0.5 - 0.008 * S);
  animGroup.add(archTop);

  const archBot = makeMesh('vault_arch_bottom', archHGeo, matIronDark);
  archBot.position.set(0, L.plinthH + L.wallThick * 0.46, L.frontFaceZ + L.archProtrude * 0.5 - 0.008 * S);
  animGroup.add(archBot);
  archHGeo.dispose();

  const archVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick * 0.78, L.innerH + 0.02 * S, L.archProtrude + 0.016 * S, 0.010 * S, 2, 2.8));
  for (const sx of [-1, 1]) {
    const archSide = makeMesh(`vault_arch_${sx > 0 ? 'l' : 'r'}`, archVGeo, matIronDark);
    archSide.position.set(sx * (L.vaultW * 0.5 - L.wallThick * 0.48), L.vaultCenterY, L.frontFaceZ + L.archProtrude * 0.5 - 0.008 * S);
    animGroup.add(archSide);
  }
  archVGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, L.vaultD - 0.08 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [L.plinthH + 0.28 * S, L.vaultCenterY, L.topY - 0.28 * S].entries()) {
      const rib = makeMesh(`vault_side_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideRibGeo, matIronDark);
      rib.position.set(sx * (L.vaultW * 0.5 + 0.008 * S), ry, 0);
      animGroup.add(rib);
    }
    for (const sz of [-0.34, 0, 0.34]) {
      const riv = makeMesh(`vault_side_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : sz < 0 ? 'b' : 'm'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.vaultW * 0.5 + 0.022 * S), L.vaultCenterY, sz * L.vaultD);
      animGroup.add(riv);
    }
  }
  sideRibGeo.dispose();

  // Rear Armor Ribs & Pressure Vent Grille (Back-3/4 Polish)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.vaultH - 0.14 * S, 0.032 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rRib = makeMesh(`vault_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matIronDark);
    rRib.position.set(sx * (L.vaultW * 0.32), L.vaultCenterY, L.backFaceZ - 0.008 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const ventGeo = makeRecessedPanel(0.38 * S, 0.26 * S, 0.044 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('vault_rear_vent', ventGeo, matIronDark));
  rearVent.position.set(0, L.vaultCenterY + 0.24 * S, L.backFaceZ - 0.016 * S);
  animGroup.add(rearVent);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(0.30 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (const [li, ly] of [-0.06, -0.02, 0.02, 0.06].entries()) {
    const louver = makeMesh(`vault_rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.vaultCenterY + 0.24 * S + ly * S, L.backFaceZ - 0.022 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Asymmetric Right-Side (+X) Alarm Junction Box & Armored Conduit
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.24 * S, 0.18 * S, 0.014 * S, 2, 2.6));
  const jbox = markNamedPart(makeMesh('vault_alarm_junction', jboxGeo, matIronDark));
  jbox.position.set(L.vaultW * 0.5 + 0.030 * S, L.vaultCenterY + 0.16 * S, -0.14 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const jboxLamp = makeMesh('vault_alarm_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matLampCore, false);
  jboxLamp.position.set(L.vaultW * 0.5 + 0.068 * S, L.vaultCenterY + 0.22 * S, -0.14 * S);
  animGroup.add(jboxLamp);

  makeStrutBetween(
    'vault_conduit_up',
    [L.vaultW * 0.5 + 0.030 * S, L.vaultCenterY + 0.26 * S, -0.14 * S],
    [L.vaultW * 0.5 + 0.030 * S, L.topY + 0.02 * S, -0.14 * S],
    0.016 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'vault_conduit_top',
    [L.vaultW * 0.5 + 0.030 * S, L.topY + 0.02 * S, -0.14 * S],
    [0, L.topY + 0.06 * S, L.frontFaceZ - 0.14 * S],
    0.015 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // Top Lifting Eyebolts & Status Lamp Beacon (Top-Down + Night Polish)
  const eyeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const eyeRingGeo = new THREE.TorusGeometry(0.040 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ex = sx * (L.vaultW * 0.5 - 0.14 * S);
      const ez = sz * (L.vaultD * 0.5 - 0.14 * S);
      const eBase = makeMesh(`vault_lift_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, eyeBaseGeo, matSteel);
      eBase.position.set(ex, L.topY + 0.068 * S, ez);
      animGroup.add(eBase);

      const eRing = makeMesh(`vault_lift_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, eyeRingGeo, matBrass);
      eRing.position.set(ex, L.topY + 0.104 * S, ez);
      eRing.rotation.y = Math.PI * 0.25 * sx * sz;
      animGroup.add(eRing);
    }
  }
  eyeBaseGeo.dispose(); eyeRingGeo.dispose();

  const lampPedestalGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.38, 0], [L.rLamp * 1.28, 0.036 * S], [L.rLamp * 1.05, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const lampPedestal = markNamedPart(makeMesh('vault_beacon_base', lampPedestalGeo, matBrass));
  lampPedestal.position.set(0, L.topY + 0.056 * S, L.frontFaceZ - 0.14 * S);
  animGroup.add(lampPedestal);
  lampPedestalGeo.dispose();

  const lampCoreMesh = makeMesh('vault_beacon_core', new THREE.SphereGeometry(L.rLamp * 0.58, 12, 10), matLampCore, false);
  lampCoreMesh.position.set(0, L.topY + 0.132 * S, L.frontFaceZ - 0.14 * S);
  animGroup.add(lampCoreMesh);

  const lampDomeGeo = new THREE.SphereGeometry(L.rLamp * 0.96, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.65);
  const lampDome = makeMesh('vault_beacon_glass', lampDomeGeo, matLampGlass, false);
  lampDome.position.set(0, L.topY + 0.120 * S, L.frontFaceZ - 0.14 * S);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  const lampCageGeo = new THREE.TorusGeometry(L.rLamp * 1.02, 0.007 * S, 6, 16);
  const lampCage = makeMesh('vault_beacon_cage', lampCageGeo, matIronDark);
  lampCage.rotation.x = Math.PI / 2;
  lampCage.position.set(0, L.topY + 0.140 * S, L.frontFaceZ - 0.14 * S);
  animGroup.add(lampCage);
  lampCageGeo.dispose();

  // 3. Interior Lining, Steel Mid-Shelf & Optional Gold Reserve Hoard
  const linerW = L.innerW - 0.024 * S;
  const linerD = L.cavityD - 0.06 * S;
  const floorLinerGeo = makeRoundedBox(linerW, 0.018 * S, linerD, 0.006 * S, 1, 2.4);
  const floorLiner = markNamedPart(makeMesh('vault_floor_velvet', floorLinerGeo, matVelvet));
  floorLiner.position.set(0, L.cavityFloorY + 0.009 * S, L.cavityCenterZ);
  animGroup.add(floorLiner);

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.030 * S, L.cavityD - 0.08 * S, 0.008 * S, 1, 2.8));
  const midShelf = markNamedPart(makeMesh('vault_mid_shelf', shelfGeo, matIronDark));
  midShelf.position.set(0, L.shelfY, L.cavityCenterZ - 0.01 * S);
  animGroup.add(midShelf);
  shelfGeo.dispose();

  const shelfLiner = makeMesh('vault_shelf_velvet', floorLinerGeo, matVelvet);
  shelfLiner.position.set(0, L.shelfY + 0.022 * S, L.cavityCenterZ - 0.01 * S);
  animGroup.add(shelfLiner);
  floorLinerGeo.dispose();

  if (hasGoldReserve) {
    const barW = 0.135 * S;
    const barH = 0.052 * S;
    const barD = 0.24 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barD, 0.010 * S, 1, 2.6, 0.80));
    const baseGoldY = L.cavityFloorY + 0.018 * S;
    const rows = [
      { y: baseGoldY + barH * 0.5, xs: [-0.165 * S, 0, 0.165 * S] },
      { y: baseGoldY + barH * 1.5, xs: [-0.082 * S, 0.082 * S] },
      { y: baseGoldY + barH * 2.5, xs: [0] }
    ];
    let barIdx = 0;
    for (const row of rows) {
      for (const bx of row.xs) {
        barIdx += 1;
        const bar = makeMesh(`vault_gold_bar_${barIdx}`, barGeo, matGold);
        bar.position.set(bx, row.y, L.cavityCenterZ + 0.02 * S);
        animGroup.add(bar);
      }
    }
    barGeo.dispose();

    const boxW = (L.innerW - 0.12 * S) * 0.45;
    const boxH = 0.145 * S;
    const boxD = L.cavityD * 0.56;
    const lockboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.010 * S, 1, 2.8));
    const pullGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    let lbIdx = 0;
    for (const sx of [-1, 1]) {
      for (const ly of [0, 1]) {
        lbIdx += 1;
        const lbx = sx * (boxW * 0.5 + 0.026 * S);
        const lby = L.shelfY + 0.032 * S + boxH * 0.5 + ly * (boxH + 0.014 * S);
        const lbz = L.cavityCenterZ - 0.02 * S;
        const lb = makeMesh(`vault_deposit_box_${lbIdx}`, lockboxGeo, matSteel);
        lb.position.set(lbx, lby, lbz);
        animGroup.add(lb);

        const pull = makeMesh(`vault_deposit_pull_${lbIdx}`, pullGeo, matBrass);
        pull.position.set(lbx, lby, lbz + boxD * 0.5 + 0.006 * S);
        animGroup.add(pull);
      }
    }
    lockboxGeo.dispose(); pullGeo.dispose();
  }

  // 4. Static Hinge Barrels on Frame + Hinged Vault Door Assembly
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.085 * S], [L.rHinge * 0.85, -0.085 * S], [L.rHinge, -0.068 * S],
    [L.rHinge, 0.068 * S], [L.rHinge * 0.85, 0.085 * S], [0, 0.085 * S]
  ], 14);
  for (const sy of [-1, 1]) {
    const hy = L.vaultCenterY + sy * (L.doorH * 0.30);
    const barrel = makeMesh(`vault_hinge_barrel_${sy > 0 ? 'top' : 'bot'}`, hingeBarrelGeo, matBrass);
    barrel.position.set(L.doorHingeX, hy, L.doorHingeZ);
    animGroup.add(barrel);

    makeStrutBetween(
      `vault_hinge_mount_${sy > 0 ? 'top' : 'bot'}`,
      [L.doorHingeX, hy, L.doorHingeZ],
      [L.doorHingeX - 0.01 * S, hy, L.frontFaceZ - 0.02 * S],
      0.026 * S, matIronDark, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  hingeBarrelGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.vaultCenterY, L.doorHingeZ], {
    role: 'vault_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.024 * S, 2, bodySmooth));
  const doorSlab = markNamedPart(makeMesh('vault_door_slab', doorSlabGeo, matIronBody));
  doorSlab.position.set(L.doorOffsetX, 0, L.doorThick * 0.5 + 0.004 * S);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  for (const sy of [-1, 1]) {
    const hy = sy * (L.doorH * 0.30);
    makeStrutBetween(
      `vault_hinge_arm_${sy > 0 ? 'top' : 'bot'}`,
      [0, hy, 0],
      [0.16 * S, hy, L.doorThick * 0.56],
      [0.024 * S, 0.020 * S], matBrass, { embed: 0.016 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  // Circular Machined Steel Vault Boss + Perimeter Rivets
  const bossDepth = 0.056 * S;
  const bossGeo = makeLatheProfile([
    [0, 0],
    [L.rDoorBoss * 1.06, 0],
    [L.rDoorBoss * 1.06, bossDepth * 0.45],
    [L.rDoorBoss * 0.96, bossDepth * 0.85],
    [L.rDoorBoss * 0.88, bossDepth],
    [0, bossDepth]
  ], 24);
  const doorBoss = markNamedPart(makeMesh('vault_door_boss', bossGeo, matSteel));
  doorBoss.rotation.x = Math.PI / 2;
  doorBoss.position.set(L.doorOffsetX, 0, L.doorThick - 0.004 * S);
  doorOffset.add(doorBoss);
  bossGeo.dispose();

  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
    const rDist = L.rDoorBoss * 0.94;
    const rv = makeMesh(`vault_door_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(
      L.doorOffsetX + Math.cos(ang) * rDist,
      Math.sin(ang) * rDist,
      L.doorThick + bossDepth * 0.72
    );
    doorOffset.add(rv);
  }
  rivetGeo.dispose();

  // Heavy Cylindrical Locking Bolts on Door Perimeter
  const boltRetract = openAmount * 0.024 * S;
  const boltLen = 0.088 * S;
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, boltLen * 0.82],
    [L.rBolt * 0.78, boltLen], [0, boltLen]
  ], 12);
  for (const [bi, by] of [-L.doorH * 0.28, 0, L.doorH * 0.28].entries()) {
    const bolt = makeMesh(`vault_lock_bolt_${bi + 1}`, boltGeo, matSteel);
    bolt.rotation.z = -Math.PI / 2;
    bolt.position.set(L.doorOffsetX + L.doorW * 0.5 - 0.036 * S - boltRetract, by, L.doorThick * 0.48);
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  // Combination Dial Bezel & Circular Gauge Decal
  const dialX = L.doorOffsetX + L.doorW * 0.30;
  const dialY = L.doorH * 0.34;
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.024 * S],
    [L.rDial * 0.92, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const dialMesh = markNamedPart(makeMesh('vault_combo_dial', dialGeo, matBrass));
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(dialX, dialY, L.doorThick - 0.004 * S);
  doorOffset.add(dialMesh);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_vault_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1B2028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
      const major = i % 5 === 0;
      ctx2d.strokeStyle = major ? '#FFF6E5' : '#8E99A8';
      ctx2d.lineWidth = major ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * (major ? 0.66 : 0.78)), cy + Math.sin(a) * (rad * (major ? 0.66 : 0.78)));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.90), cy + Math.sin(a) * (rad * 0.90));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.56);
    ctx2d.lineTo(cx - 10, cy - rad * 0.34);
    ctx2d.lineTo(cx + 10, cy - rad * 0.34);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  mountSurfaceDecal('vault_dial_face', dialMesh, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 5. Spoked Ship-Wheel Locking Handle (Zeroed Pivot + Turn Offset)
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOffset, [L.doorOffsetX, 0, L.doorThick + bossDepth + 0.048 * S], {
    role: 'lock_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, openAmount * Math.PI * 1.25] });

  const hubGeo = makeLatheProfile([
    [0, -0.068 * S], [0.040 * S, -0.068 * S], [0.056 * S, -0.012 * S],
    [0.062 * S, 0.018 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matBrass));
  wheelHub.rotation.x = Math.PI / 2;
  wheelOffset.add(wheelHub);
  hubGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', wheelRimGeo, matBrass));
  wheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.025 * S, 10, 8);
  for (let si = 0; si < 5; si++) {
    const ang = (si / 5) * Math.PI * 2;
    const dx = Math.cos(ang);
    const dy = Math.sin(ang);
    makeStrutBetween(
      `vault_wheel_spoke_${si + 1}`,
      [dx * 0.038 * S, dy * 0.038 * S, 0],
      [dx * (L.rWheel + 0.034 * S), dy * (L.rWheel + 0.034 * S), 0],
      [0.015 * S, 0.012 * S], matSteel, { embed: 0.012 * S, radialSeg: 8, parent: wheelOffset }
    );
    const knob = makeMesh(`vault_wheel_knob_${si + 1}`, knobGeo, matBrass);
    knob.position.set(dx * (L.rWheel + 0.044 * S), dy * (L.rWheel + 0.044 * S), 0);
    wheelOffset.add(knob);
  }
  knobGeo.dispose();

  // 6. Front & Rear Identification Decals
  const matFrontPlaque = makeCanvasDecal('mat_vault_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE VAULT 01', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('vault_front_plaque', archTop, matFrontPlaque, [0.46 * S, 0.076 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_vault_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY IRON MK-IV', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAX LOAD 4200 KG', w * 0.5, h * 0.70, w - 36);
  }, { width: 384, height: 144, roughness: 0.36, metalness: 0.30 });

  mountSurfaceDecal('vault_rear_plate', vaultBody, matRearPlate, [0.36 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, -0.22 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.024 * S, L.cavityCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.036 * S, L.cavityCenterZ - 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.064 * S, -0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(vaultBody, {
    name: 'col_vault_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_vault_door',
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