// Asset: banker_coin_vault | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Blueprint: G2-rounded armored banker vault on matte slate plinth with hinged circular door,
// spinning spoke wheel, recessed velvet bullion bay, 512px telemetry plaque & optional orbital coin crown.

export const meta = {
  id: 'banker_coin_vault',
  name: 'Banker Coin Vault',
  pack: 'fintech_business',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'openable_container', 'orbital_icon', 'customizable_colorway'],
  sceneTags: ['fintech', 'bank', 'vault', 'safe', 'coin', 'gold', 'bullion', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above vault crown for floating KPI badges, balance tags, or status UI',
    interior_socket: 'Inside recessed velvet vault bay for bullion bars, ledgers, or relic pickups',
    top_stack: 'Top center of vault roof for stacking coin piles, trophies, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sovereign_steel',
      options: ['sovereign_steel', 'emerald_reserve', 'obsidian_bullion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vaultDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.54,
      max: 0.80,
      step: 0.04
    },
    hasCoinCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    doorOpen: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 0.85,
      step: 0.15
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sovereign Steel Vault',
      values: { colorway: 'sovereign_steel', accentColor: '', vaultDepth: 0.66, hasCoinCrown: true, doorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Safe',
      values: { colorway: 'emerald_reserve', accentColor: '', vaultDepth: 0.54, hasCoinCrown: false, doorOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bullion Treasury',
      values: { colorway: 'obsidian_bullion', accentColor: '', vaultDepth: 0.80, hasCoinCrown: true, doorOpen: 0.60, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Security Vault',
      values: { colorway: 'sovereign_steel', accentColor: '#00E5FF', vaultDepth: 0.68, hasCoinCrown: true, doorOpen: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Emerald Safe',
      values: { colorway: 'emerald_reserve', accentColor: '#FF9E2C', vaultDepth: 0.72, hasCoinCrown: false, doorOpen: 0.30, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bullion_gold_bar_stack',
    'fintech_credit_terminal',
    'crypto_hardware_ledger',
    'executive_brass_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sovereign_steel', 'emerald_reserve', 'obsidian_bullion'], 'sovereign_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vaultDepth = clamp(options.vaultDepth, 0.54, 0.80, 0.66);
  const hasCoinCrown = options.hasCoinCrown !== undefined ? Boolean(options.hasCoinCrown) : true;
  const doorOpen = clamp(options.doorOpen, 0.0, 0.85, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, vaultDepth, hasCoinCrown, doorOpen, nightMode, scale: S });

  const PALETTES = {
    sovereign_steel:  { body: '#49586E', steel: '#B8C4D0', gold: '#E8B84B', plinth: '#232832', velvet: '#7A2434', glow: '#00E5FF' },
    emerald_reserve:  { body: '#275948', steel: '#C4CDD6', gold: '#DFB048', plinth: '#1E2826', velvet: '#5A1F2B', glow: '#3FB950' },
    obsidian_bullion: { body: '#2C313C', steel: '#8D98A8', gold: '#F5C445', plinth: '#1B1D24', velvet: '#6B1D2C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sovereign_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthH = 0.14 * S;
  const plinthW = 0.94 * S;
  const plinthD = (vaultDepth + 0.16) * S;
  const footH = 0.030 * S;
  const vaultW = 0.78 * S;
  const vaultH = 0.78 * S;
  const vaultD = vaultDepth * S;
  const vaultY = footH + plinthH + 0.022 * S + vaultH * 0.5;
  const rDoor = 0.255 * S;
  const doorThick = 0.058 * S;
  const rWheel = 0.135 * S;
  const rCoin = 0.068 * S;
  const rOrbit = 0.50 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, footH,
    vaultW, vaultH, vaultD, vaultY,
    rDoor, doorThick, rWheel, rCoin, rOrbit
  });

  const matBody = makeMat('mat_vault_body', 'primary_surface', {
    color: pal.body, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.72, hdrClearcoat: 0.50, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_vault_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_vault_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matPlinth = makeMat('mat_vault_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_vault_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sovereign_steel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vault_body) matByName.mat_vault_body.color.set(p.body);
    if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
    if (matByName.mat_vault_gold) matByName.mat_vault_gold.color.set(p.gold);
    if (matByName.mat_vault_plinth) matByName.mat_vault_plinth.color.set(p.plinth);
    if (matByName.mat_vault_velvet) matByName.mat_vault_velvet.color.set(p.velvet);
    if (matByName.mat_vault_glow) {
      matByName.mat_vault_glow.color.set(g);
      setDayEmissive(matByName.mat_vault_glow, g, 0.28);
      setNightEmissive(matByName.mat_vault_glow, g, 1.45);
    }
  });

  // 1. Matte Slate Plinth + Feet + Brass Collar + Mounted Telemetry Plaque
  const plinth = markNamedPart(makeMesh(
    'vault_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
    matPlinth
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH + 0.012 * S, 0.12 * S, 0.012 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vault_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.plinthW * 0.40), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthCollar = makeMesh(
    'vault_plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW + 0.05 * S, 0.034 * S, L.vaultD + 0.05 * S, 0.014 * S, 2, 2.5)),
    matGold
  );
  plinthCollar.position.set(0, L.footH + L.plinthH + 0.012 * S, 0);
  animGroup.add(plinthCollar);

  const plaqueBezel = markNamedPart(makeMesh(
    'vault_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6)),
    matGold
  ));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_vault_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.beginPath();
    ctx2d.arc(64, h * 0.5, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#10151E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$', 64, h * 0.52, 42);
    ctx2d.fillStyle = '#F2F6FC';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RESERVE VAULT', 112, h * 0.38, w - 140);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(112, h * 0.62, 180, 14);
    ctx2d.fillStyle = '#A8B8CC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AAA+ SECURED', 310, h * 0.68, w - 332);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  mountSurfaceDecal('vault_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.070 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Main Armored Vault Body + Recessed Velvet Bullion Bay + Rear Industrial Detail
  const vaultBody = markNamedPart(makeMesh(
    'vault_main_body',
    makeRoundedBox(L.vaultW, L.vaultH, L.vaultD, 0.075 * S, 3, 2.6),
    matBody
  ));
  vaultBody.position.set(0, L.vaultY, 0);
  animGroup.add(vaultBody);

  const frontRecess = markNamedPart(makeMesh(
    'vault_front_bay',
    makeRecessedPanel(L.vaultW * 0.78, L.vaultH * 0.78, 0.095 * S, 0.052 * S, 0.068 * S, 0.012 * S),
    matSteel
  ));
  frontRecess.position.set(0, L.vaultY, L.vaultD * 0.5 - 0.022 * S);
  animGroup.add(frontRecess);

  const velvetBack = makeMesh(
    'vault_velvet_lining',
    makeRoundedBox(L.vaultW * 0.62, L.vaultH * 0.62, 0.018 * S, 0.006 * S, 1, 2.4),
    matVelvet
  );
  velvetBack.position.set(0, L.vaultY, L.vaultD * 0.5 - 0.044 * S);
  animGroup.add(velvetBack);

  const interiorShelf = makeMesh(
    'vault_interior_shelf',
    makeRoundedBox(L.vaultW * 0.58, 0.020 * S, 0.064 * S, 0.006 * S, 1, 2.5),
    matGold
  );
  interiorShelf.position.set(0, L.vaultY - 0.04 * S, L.vaultD * 0.5 - 0.016 * S);
  animGroup.add(interiorShelf);

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.044 * S, 0.009 * S, 2, 2.4, 0.82));
  for (const [bIdx, bx, by] of [[1, -0.11, 0.0], [2, 0.0, 0.0], [3, 0.11, 0.0], [4, -0.055, 0.042], [5, 0.055, 0.042]]) {
    const bar = makeMesh(`vault_bullion_bar_${bIdx}`, barGeo, matGold);
    bar.position.set(bx * S, L.vaultY - 0.012 * S + by * S, L.vaultD * 0.5 - 0.014 * S);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const innerCoinGeo = makeLatheProfile(
    [[0, -0.010 * S], [0.046 * S, -0.010 * S], [0.050 * S, -0.006 * S], [0.050 * S, 0.006 * S], [0.046 * S, 0.010 * S], [0, 0.010 * S]],
    14
  );
  for (const [cIdx, cx, cy] of [[1, -0.12, -0.17], [2, -0.12, -0.15], [3, 0.0, -0.17], [4, 0.0, -0.15], [5, 0.12, -0.17], [6, 0.12, -0.15]]) {
    const ic = makeMesh(`vault_inner_coin_${cIdx}`, innerCoinGeo, matGold);
    ic.position.set(cx * S, L.vaultY + cy * S, L.vaultD * 0.5 - 0.014 * S);
    animGroup.add(ic);
  }
  innerCoinGeo.dispose();

  // Corner Armor Bumpers, Rivets, Side Rails & Rear Cooling Bay
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.vaultD + 0.022 * S, 0.018 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`vault_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matSteel);
      bumper.position.set(sx * (L.vaultW * 0.5 - 0.024 * S), L.vaultY + sy * (L.vaultH * 0.5 - 0.024 * S), 0);
      animGroup.add(bumper);

      const rivetF = makeMesh(`vault_rivet_f_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matGold);
      rivetF.position.set(sx * (L.vaultW * 0.5 - 0.024 * S), L.vaultY + sy * (L.vaultH * 0.5 - 0.024 * S), L.vaultD * 0.5 + 0.012 * S);
      animGroup.add(rivetF);

      const rivetB = makeMesh(`vault_rivet_b_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matGold);
      rivetB.position.set(sx * (L.vaultW * 0.5 - 0.024 * S), L.vaultY + sy * (L.vaultH * 0.5 - 0.024 * S), -L.vaultD * 0.5 - 0.012 * S);
      animGroup.add(rivetB);
    }

    const sideFin = makeMesh(
      `vault_side_plate_${sx > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(0.042 * S, L.vaultH * 0.54, L.vaultD * 0.56, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matSteel
    );
    sideFin.position.set(sx * (L.vaultW * 0.5 + 0.006 * S), L.vaultY, 0);
    animGroup.add(sideFin);
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  const rearVent = markNamedPart(makeMesh(
    'vault_rear_vent_bay',
    makeRecessedPanel(L.vaultW * 0.62, L.vaultH * 0.52, 0.048 * S, 0.036 * S, 0.028 * S, 0.008 * S),
    matPlinth
  ));
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.vaultY, -L.vaultD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);

  const louverGeo = makeRoundedBox(L.vaultW * 0.48, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [lvIdx, ly] of [[1, -0.10], [2, -0.033], [3, 0.033], [4, 0.10]]) {
    const louver = makeMesh(`vault_rear_louver_${lvIdx}`, louverGeo, matSteel);
    louver.position.set(0, L.vaultY + ly * S, -L.vaultD * 0.5 - 0.008 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `vault_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.24 * S, L.footH + L.plinthH, -L.vaultD * 0.5 - 0.015 * S],
      [sx * 0.24 * S, L.vaultY - 0.14 * S, -L.vaultD * 0.5 - 0.015 * S],
      0.018 * S, matGold, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // Top Security Bezel & Localized Status Light Strip
  const topCrownBezel = markNamedPart(makeMesh(
    'vault_top_crown',
    bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW * 0.64, 0.046 * S, L.vaultD * 0.58, 0.016 * S, 2, 2.6)),
    matSteel
  ));
  topCrownBezel.position.set(0, L.vaultY + L.vaultH * 0.5 + 0.018 * S, 0);
  animGroup.add(topCrownBezel);

  const statusStrip = makeMesh(
    'vault_status_strip',
    makeRoundedBox(0.24 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4),
    matGlow,
    false
  );
  statusStrip.position.set(0, L.vaultY + L.vaultH * 0.5 + 0.024 * S, L.vaultD * 0.28);
  animGroup.add(statusStrip);

  // 3. Hinged Circular Vault Door + Barrel Hinges + Spinning Wheel + Core Gem
  const hingeX = -L.rDoor - 0.024 * S;
  const doorFrontZ = L.vaultD * 0.5 + 0.026 * S;

  const knuckleGeo = makeLatheProfile(
    [[0, -0.052 * S], [0.028 * S, -0.052 * S], [0.032 * S, -0.044 * S], [0.032 * S, 0.044 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]],
    12
  );
  for (const [hIdx, hy] of [[1, 0.14], [2, -0.14]]) {
    const knuckle = makeMesh(`vault_hinge_knuckle_${hIdx}`, knuckleGeo, matGold);
    knuckle.position.set(hingeX, L.vaultY + hy * S, doorFrontZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_pivot', animGroup, [hingeX, L.vaultY, doorFrontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: doorOpen
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -doorOpen * 1.35, 0] });

  const doorCenterX = -hingeX;
  for (const [sIdx, sy] of [[1, 0.14], [2, -0.14]]) {
    makeStrutBetween(
      `vault_hinge_strap_${sIdx}`,
      [0, sy * S, 0],
      [doorCenterX * 0.42, sy * S, 0.012 * S],
      0.018 * S, matGold, { embed: 0.015 * S, radialSeg: 10, parent: doorOffset }
    );
  }

  const doorSlabGeo = makeLatheProfile([
    [0, -L.doorThick * 0.5],
    [L.rDoor * 0.94, -L.doorThick * 0.5],
    [L.rDoor, -L.doorThick * 0.30],
    [L.rDoor, L.doorThick * 0.30],
    [L.rDoor * 0.92, L.doorThick * 0.5],
    [L.rDoor * 0.80, L.doorThick * 0.5],
    [L.rDoor * 0.76, L.doorThick * 0.34],
    [0, L.doorThick * 0.34]
  ], 28);
  const doorSlab = markNamedPart(makeMesh('vault_door_slab', doorSlabGeo, matSteel));
  doorSlab.rotation.x = Math.PI * 0.5;
  doorSlab.position.set(doorCenterX, 0, 0);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const doorRimGeo = new THREE.TorusGeometry(L.rDoor * 0.85, 0.016 * S, 10, 28);
  const doorRim = makeMesh('vault_door_rim', doorRimGeo, matGold);
  doorRim.position.set(doorCenterX, 0, L.doorThick * 0.44);
  doorOffset.add(doorRim);
  doorRimGeo.dispose();

  const boltGeo = makeLatheProfile(
    [[0, -0.032 * S], [0.018 * S, -0.032 * S], [0.020 * S, -0.024 * S], [0.020 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]],
    10
  );
  for (const [blIdx, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
    const bolt = makeMesh(`vault_lock_bolt_${blIdx}`, boltGeo, matGold);
    bolt.position.set(doorCenterX + Math.cos(ang) * (L.rDoor + 0.008 * S), Math.sin(ang) * (L.rDoor + 0.008 * S), -0.006 * S);
    bolt.rotation.z = ang - Math.PI * 0.5;
    doorOffset.add(bolt);
  }
  boltGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOffset, [doorCenterX, 0, L.doorThick * 0.65], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 10, 24);
  const wheelRim = makeMesh('vault_wheel_rim', wheelRimGeo, matGold);
  wheelRim.position.set(0, 0, 0.036 * S);
  wheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelStemGeo = makeLatheProfile(
    [[0, -0.026 * S], [0.034 * S, -0.026 * S], [0.038 * S, 0.036 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]],
    14
  );
  const wheelStem = makeMesh('vault_wheel_hub', wheelStemGeo, matSteel);
  wheelStem.rotation.x = Math.PI * 0.5;
  wheelPivot.add(wheelStem);
  wheelStemGeo.dispose();

  for (const [spIdx, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
    makeStrutBetween(
      `vault_wheel_spoke_${spIdx}`,
      [0, 0, 0.032 * S],
      [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0.036 * S],
      0.012 * S, matGold, { embed: 0.010 * S, radialSeg: 8, parent: wheelPivot }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', wheelPivot, [0, 0, 0.056 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGem = makeMesh(
    'vault_core_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))),
    matGlow,
    false
  );
  corePivot.add(coreGem);

  // 4. Optional Hero Coin Crown & Orbital Fintech Halo Ring (Structure Knob)
  if (hasCoinCrown) {
    const matCoinDecal = makeCanvasDecal('mat_vault_coin_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8B84B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF0B8';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#9A6914';
      ctx2d.font = 'bold 132px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('$', w * 0.5, h * 0.53, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.55 });

    const heroCoinGeo = makeLatheProfile(
      [[0, -0.016 * S], [L.rCoin * 0.94, -0.016 * S], [L.rCoin, -0.010 * S], [L.rCoin, 0.010 * S], [L.rCoin * 0.94, 0.016 * S], [0, 0.016 * S]],
      20
    );
    const roofTopY = L.vaultY + L.vaultH * 0.5 + 0.041 * S;

    const topCoins = [
      [1, -0.12, 0.016, -0.04, 0],
      [2, -0.115, 0.048, -0.035, 0.2],
      [3, -0.122, 0.080, -0.042, -0.15],
      [4, 0.13, 0.016, -0.03, 0.1],
      [5, 0.125, 0.048, -0.025, -0.1]
    ];
    for (const [cIdx, cx, cy, cz, ry] of topCoins) {
      const coin = makeMesh(`vault_crown_coin_${cIdx}`, heroCoinGeo, matGold);
      coin.position.set(cx * S, roofTopY + cy * S, cz * S);
      coin.rotation.y = ry;
      animGroup.add(coin);
      if (cIdx === 3 || cIdx === 5) {
        mountSurfaceDecal(`vault_crown_coin_face_${cIdx}`, coin, matCoinDecal, [L.rCoin * 1.62, L.rCoin * 1.62], {
          face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
        });
      }
    }

    const standingCoin = markNamedPart(makeMesh('vault_hero_medallion', heroCoinGeo, matGold));
    standingCoin.scale.set(1.45, 1.25, 1.45);
    standingCoin.rotation.x = Math.PI * 0.5;
    standingCoin.position.set(0, roofTopY + L.rCoin * 1.32, -0.02 * S);
    animGroup.add(standingCoin);
    mountSurfaceDecal('vault_hero_medallion_face', standingCoin, matCoinDecal, [L.rCoin * 2.35, L.rCoin * 2.35], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.vaultY + 0.04 * S, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
    }));
    const orbitRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 32);
    const orbitRing = makeMesh('vault_orbit_ring', orbitRingGeo, matGlow, false);
    orbitRing.rotation.set(Math.PI * 0.44, 0, 0.16);
    ringPivot.add(orbitRing);
    orbitRingGeo.dispose();

    const miniCoinGeo = makeLatheProfile(
      [[0, -0.009 * S], [0.036 * S, -0.009 * S], [0.040 * S, 0], [0.036 * S, 0.009 * S], [0, 0.009 * S]],
      14
    );
    for (const [mIdx, ang] of [[1, 0.4], [2, 2.5], [3, 4.6]]) {
      const mCoin = makeMesh(`vault_orbit_coin_${mIdx}`, miniCoinGeo, matGold);
      const rx = Math.cos(ang) * L.rOrbit;
      const rz = Math.sin(ang) * L.rOrbit;
      mCoin.position.set(rx, Math.sin(ang) * 0.09 * S, rz);
      mCoin.rotation.set(Math.PI * 0.5, ang, 0);
      ringPivot.add(mCoin);
    }
    miniCoinGeo.dispose();
    heroCoinGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  const crownTopY = L.vaultY + L.vaultH * 0.5 + (hasCoinCrown ? 0.30 * S : 0.14 * S);
  addSocket('label_anchor', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.vaultY, L.vaultD * 0.5 - 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.vaultY + L.vaultH * 0.5 + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_vault_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}