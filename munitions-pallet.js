// Asset: munitions_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical munitions pallet with hollow openable ordnance crate, brass shells, ratchet straps, and hazard beacon.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'munitions_pallet',
  name: 'Tactical Munitions Pallet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.80,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'loot_source', 'customizable_colorway'],
  sceneTags: ['munitions', 'pallet', 'ammo', 'crate', 'ordnance', 'military', 'destructible', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top ordnance crate cavity for ammo pickups or detonator charges',
    top_stack: 'Top surface of closed ordnance crate lid for stacking small tactical props',
    slot_1: 'Pallet corner deck mount for attaching field radios, jerrycans, or hazard beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_sand', 'hazard_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.96,
      max: 1.40,
      step: 0.04
    },
    hasShellRack: {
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
      label: 'Olive Tactical Pallet',
      values: { colorway: 'olive_drab', accentColor: '', palletWidth: 1.18, hasShellRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desert Crate Stack',
      values: { colorway: 'desert_sand', accentColor: '', palletWidth: 0.96, hasShellRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Artillery Supply Stack',
      values: { colorway: 'olive_drab', accentColor: '', palletWidth: 1.40, hasShellRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Hazard Depot',
      values: { colorway: 'hazard_black', accentColor: '#FF9E2C', palletWidth: 1.22, hasShellRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Ordnance Cache',
      values: { colorway: 'desert_sand', accentColor: '#FF3B6B', palletWidth: 1.12, hasShellRack: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'explosive_fuel_barrel',
    'field_ammo_crate',
    'sandbag_barricade',
    'tactical_detonator_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'hazard_black'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 0.96, 1.40, 1.18);
  const hasShellRack = options.hasShellRack !== undefined ? Boolean(options.hasShellRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, hasShellRack, openAmount, nightMode, scale: scaleVal
  });

  const rp = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_drab:   { wood: '#8D643D', crate: '#4F5E43', trim: '#394432', iron: '#383F48', brass: '#D4A24C', strap: '#D9A738', beacon: '#FF9E2C', stencil: '#F2E5C6' },
    desert_sand:  { wood: '#9E774D', crate: '#B59B72', trim: '#7A6547', iron: '#434952', brass: '#D9AA4E', strap: '#5D6B4A', beacon: '#FF5A36', stencil: '#2B2620' },
    hazard_black: { wood: '#6E5035', crate: '#343A42', trim: '#23282F', iron: '#555F6D', brass: '#E0AE48', strap: '#E8B931', beacon: '#00E5FF', stencil: '#F0C43E' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const palletW = palletWidth * S;
  const palletD = 0.96 * S;
  const skidH = 0.026 * S;
  const blockH = 0.088 * S;
  const deckH = 0.030 * S;
  const deckTopY = skidH + blockH + deckH;

  const crateW = hasShellRack ? palletW * 0.52 : palletW * 0.72;
  const crateD = palletD * 0.72;
  const crateCenterX = hasShellRack ? -palletW * 0.18 : 0;
  const lowerCrateH = 0.31 * S;
  const tier1TopY = deckTopY + lowerCrateH - 0.004 * S;

  const dunnageH = 0.022 * S;
  const topCrateW = crateW * 0.90;
  const topCrateD = crateD * 0.84;
  const topCrateH = 0.24 * S;
  const topCrateBaseY = tier1TopY + dunnageH - 0.004 * S;
  const lidH = 0.048 * S;
  const lidHingeY = topCrateBaseY + topCrateH;
  const lidHingeZ = -topCrateD * 0.5;

  const rackW = palletW * 0.28;
  const rackD = palletD * 0.64;
  const rackCenterX = palletW * 0.28;
  const rackBaseH = 0.036 * S;
  const rackCollarY = deckTopY + 0.29 * S;
  const rShell = Math.min(rackW * 0.18, rackD * 0.16, 0.056 * S);

  const L = strictLayout({
    S, palletW, palletD, skidH, blockH, deckH, deckTopY,
    crateW, crateD, crateCenterX, lowerCrateH, tier1TopY,
    dunnageH, topCrateW, topCrateD, topCrateH, topCrateBaseY,
    lidH, lidHingeY, lidHingeZ,
    rackW, rackD, rackCenterX, rackBaseH, rackCollarY, rShell
  });

  const smooth = clamp(rp.smoothness, 2.2, 2.65, 2.45);
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matCrate = makeMat('mat_crate_primary', 'primary_surface', {
    color: pal.crate, roughness: 0.56, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.06, weathering: 'subtle'
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ordnance_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFoam = makeMat('mat_liner_foam', 'stone_mineral', {
    color: '#2B3038', roughness: 0.90, metalness: 0.0
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_crate_primary) matByName.mat_crate_primary.color.set(p.crate);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_ordnance_brass) matByName.mat_ordnance_brass.color.set(p.brass);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  // 1. Wooden Pallet Base (3 skids, 9 spacer blocks, 5 top planks, 4 steel corner bumpers)
  const skidGeo = makeRoundedBox(L.palletW, L.skidH, 0.12 * S, 0.006 * S, 1, smooth);
  const skidZs = [-L.palletD * 0.40, 0, L.palletD * 0.40];
  for (const [idx, sz] of skidZs.entries()) {
    const skid = makeMesh(`pallet_skid_${idx + 1}`, skidGeo, matWood);
    skid.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const blockGeo = makeRoundedBox(0.11 * S, L.blockH + 0.008 * S, 0.104 * S, 0.008 * S, 1, smooth);
  const blockXs = [-L.palletW * 0.43, 0, L.palletW * 0.43];
  for (const [ix, bx] of blockXs.entries()) {
    for (const [iz, bz] of skidZs.entries()) {
      const blk = makeMesh(`pallet_block_${ix + 1}_${iz + 1}`, blockGeo, matWood);
      blk.position.set(bx, L.skidH + L.blockH * 0.5, bz);
      animGroup.add(blk);
    }
  }
  blockGeo.dispose();

  const plankD = 0.145 * S;
  const plankGeo = makeRoundedBox(L.palletW - 0.006 * S, L.deckH, plankD, 0.007 * S, 1, smooth);
  for (let i = 0; i < 5; i++) {
    const t = i / 4 - 0.5;
    const plank = markNamedPart(makeMesh(`pallet_deck_plank_${i + 1}`, plankGeo, matWood));
    plank.position.set(0, L.skidH + L.blockH + L.deckH * 0.5, t * (L.palletD - plankD));
    if (i > 0 && i < 4) plank.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const palletCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.deckH + 0.022 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`pallet_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, palletCornerGeo, matIron);
      cap.position.set(sx * (L.palletW * 0.5 - 0.020 * S), L.deckTopY - L.deckH * 0.5, sz * (L.palletD * 0.5 - 0.020 * S));
      animGroup.add(cap);
    }
  }
  palletCornerGeo.dispose();

  // 2. Tier 1 Heavy Lower Munitions Crate
  const lowerCrateGeo = makeRoundedBox(L.crateW, L.lowerCrateH, L.crateD, 0.015 * S, 2, smooth);
  const lowerCrate = markNamedPart(makeMesh('lower_munitions_crate', lowerCrateGeo, matCrate));
  lowerCrate.position.set(L.crateCenterX, L.deckTopY + L.lowerCrateH * 0.5 - 0.004 * S, 0);
  animGroup.add(lowerCrate);
  lowerCrateGeo.dispose();

  const battenGeo = makeRoundedBox(0.044 * S, L.lowerCrateH - 0.022 * S, 0.020 * S, 0.006 * S, 1, smooth);
  const cornerBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.lowerCrateH + 0.008 * S, 0.046 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const batten = makeMesh(`lower_batten_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, battenGeo, matTrim);
      batten.position.set(L.crateCenterX + sx * L.crateW * 0.34, L.deckTopY + L.lowerCrateH * 0.5 - 0.004 * S, sz * (L.crateD * 0.5 + 0.004 * S));
      animGroup.add(batten);

      const brk = makeMesh(`lower_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBrkGeo, matIron);
      brk.position.set(L.crateCenterX + sx * (L.crateW * 0.5 - 0.014 * S), L.deckTopY + L.lowerCrateH * 0.5 - 0.004 * S, sz * (L.crateD * 0.5 - 0.014 * S));
      animGroup.add(brk);

      const rv = makeMesh(`lower_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(L.crateCenterX + sx * (L.crateW * 0.5 - 0.014 * S), L.tier1TopY - 0.036 * S, sz * (L.crateD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
    const handleGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 12);
    const handle = makeMesh(`lower_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(L.crateCenterX + sx * (L.crateW * 0.5 + 0.010 * S), L.deckTopY + L.lowerCrateH * 0.54, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  battenGeo.dispose();
  cornerBrkGeo.dispose();

  // Hazard & Ordnance Stencil Decals on Tier 1 Front (+Z) & Back (-Z)
  const matHazardDecal = makeCanvasDecal('mat_ordnance_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#23262B';
    ctx2d.fillRect(0, 0, w, h * 0.26);
    ctx2d.fillStyle = '#E8B931';
    for (let x = -h; x < w + h; x += 38) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x + 2, h * 0.26);
      ctx2d.lineTo(x - 18, h * 0.26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, h * 0.30, w - 20, h * 0.64);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ORDNANCE 155MM', w * 0.5, h * 0.60, w - 40);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('EXPLOSIVES · CLASS 1.1D', w * 0.5, h * 0.84, w - 40);
  }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

  mountSurfaceDecal('lower_crate_front_stencil', lowerCrate, matHazardDecal, [L.crateW * 0.56, L.lowerCrateH * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('lower_crate_back_stencil', lowerCrate, matHazardDecal, [L.crateW * 0.56, L.lowerCrateH * 0.58], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Timber Dunnage Battens + Ratchet Tie-Down Straps around Tier 1
  const dunnageGeo = makeRoundedBox(0.052 * S, L.dunnageH, L.topCrateD - 0.02 * S, 0.005 * S, 1, smooth);
  for (const [di, dx] of [[-L.topCrateW * 0.38], [L.topCrateW * 0.38]].map((v, i) => [i + 1, v[0]])) {
    const dun = makeMesh(`tier_dunnage_${di}`, dunnageGeo, matWood);
    dun.position.set(L.crateCenterX + dx, L.tier1TopY + L.dunnageH * 0.5 - 0.002 * S, 0);
    animGroup.add(dun);
  }
  dunnageGeo.dispose();

  const strapXOffsets = [-L.crateW * 0.22, L.crateW * 0.22];
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (const [si, sxOff] of strapXOffsets.entries()) {
    const sx = L.crateCenterX + sxOff;
    const zOut = L.crateD * 0.5 + 0.011 * S;
    const yBot = L.deckTopY - 0.014 * S;
    const yTop = L.tier1TopY + 0.008 * S;
    const strapPts = [
      [sx, yBot, zOut],
      [sx, yTop, zOut],
      [sx, yTop, -zOut],
      [sx, yBot, -zOut]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, lodSeg(24, 16), lodSeg(8, 6), {
      closed: true, profile: 'strap', aspect: 0.24, normalHint: [1, 0, 0]
    });
    const strap = markNamedPart(makeMesh(`cargo_ratchet_strap_${si + 1}`, strapGeo, matStrap));
    animGroup.add(strap);
    strapGeo.dispose();

    const buckle = makeMesh(`strap_ratchet_buckle_${si + 1}`, buckleGeo, matIron);
    buckle.position.set(sx, L.deckTopY + L.lowerCrateH * 0.26, zOut + 0.008 * S);
    animGroup.add(buckle);
  }
  buckleGeo.dispose();

  // 4. Tier 2 Openable Hero Ordnance Crate (True Hollow Cavity + Foam Cradle + 4 Brass Rounds)
  const topCrateGeo = makeRecessedPanel(L.topCrateW, L.topCrateH, L.topCrateD, 0.042 * S, L.topCrateH * 0.78, 0.014 * S, { upAxis: '+y' });
  const topCrate = markNamedPart(makeMesh('top_ordnance_crate', topCrateGeo, matCrate));
  topCrate.position.set(L.crateCenterX, L.topCrateBaseY + L.topCrateH * 0.5, 0);
  animGroup.add(topCrate);
  topCrateGeo.dispose();

  const foamGeo = makeRoundedBox(L.topCrateW - 0.094 * S, 0.044 * S, L.topCrateD - 0.094 * S, 0.006 * S, 1, 2.4);
  const foam = makeMesh('top_crate_foam_liner', foamGeo, matFoam);
  foam.position.set(L.crateCenterX, L.topCrateBaseY + L.topCrateH * 0.30, 0);
  animGroup.add(foam);
  foamGeo.dispose();

  // 4 Sculpted Brass Ordnance Rounds resting inside hollow cavity
  const roundLen = L.topCrateD - 0.135 * S;
  const rRound = Math.min((L.topCrateW - 0.14 * S) / 10.5, 0.036 * S);
  const roundProfile = [
    [0, 0],
    [rRound * 0.94, 0.006 * S],
    [rRound, 0.018 * S],
    [rRound, roundLen * 0.62],
    [rRound * 0.88, roundLen * 0.66],
    [rRound * 0.86, roundLen * 0.80],
    [rRound * 0.48, roundLen * 0.93],
    [rRound * 0.18, roundLen * 0.985],
    [0, roundLen]
  ];
  const roundGeo = makeLatheProfile(roundProfile, lodSeg(14, 10));
  const roundSpan = L.topCrateW - 0.16 * S - 2 * rRound;
  for (let i = 0; i < 4; i++) {
    const frac = i / 3 - 0.5;
    const rnd = markNamedPart(makeMesh(`crate_ordnance_round_${i + 1}`, roundGeo, matBrass));
    rnd.rotation.x = Math.PI * 0.5;
    rnd.position.set(L.crateCenterX + frac * roundSpan, L.topCrateBaseY + L.topCrateH * 0.30 + 0.022 * S + rRound * 0.88, -roundLen * 0.5);
    animGroup.add(rnd);
  }
  roundGeo.dispose();

  // Front Lock Clasp + Status LED on Tier 2 Crate
  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const claspBase = markNamedPart(makeMesh('top_crate_clasp_base', claspBaseGeo, matIron));
  claspBase.position.set(L.crateCenterX, L.lidHingeY - 0.044 * S, L.topCrateD * 0.5 + 0.008 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspLedGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const claspLed = makeMesh('top_crate_status_led', claspLedGeo, matBeacon, false);
  claspLed.position.set(L.crateCenterX, L.lidHingeY - 0.044 * S, L.topCrateD * 0.5 + 0.021 * S);
  animGroup.add(claspLed);
  claspLedGeo.dispose();

  // 5. Hinged Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.crateCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRoundedBox(L.topCrateW + 0.016 * S, L.lidH, L.topCrateD + 0.016 * S, 0.012 * S, 2, smooth);
  const lidMesh = markNamedPart(makeMesh('top_crate_lid', lidGeo, matCrate));
  lidMesh.position.set(0, L.lidH * 0.5, L.topCrateD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = makeRoundedBox(0.046 * S, 0.018 * S, L.topCrateD - 0.024 * S, 0.005 * S, 1, smooth);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [li, lx] of [[-L.topCrateW * 0.34], [L.topCrateW * 0.34]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`lid_top_rib_${li}`, lidRibGeo, matTrim);
    rib.position.set(lx, L.lidH + 0.006 * S, L.topCrateD * 0.5);
    lidOffset.add(rib);

    const knuckle = makeMesh(`lid_hinge_knuckle_${li}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(lx, 0.004 * S, -0.004 * S);
    lidOffset.add(knuckle);

    const latch = makeMesh(`lid_front_latch_${li}`, latchGeo, matBrass);
    latch.position.set(lx, -0.008 * S, L.topCrateD + 0.014 * S);
    lidOffset.add(latch);
  }
  lidRibGeo.dispose();
  hingeKnuckleGeo.dispose();
  latchGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TACTICAL LOT 04-B', w * 0.5, h * 0.44, w - 44);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('THIS SIDE UP · DRY STORE', w * 0.5, h * 0.74, w - 44);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06 });
  mountSurfaceDecal('lid_top_stencil', lidMesh, matLidDecal, [L.topCrateW * 0.52, L.topCrateD * 0.46], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Optional Heavy Artillery Shell Rack (`hasShellRack`)
  if (hasShellRack) {
    const rackBaseGeo = makeRoundedBox(L.rackW, L.rackBaseH, L.rackD, 0.008 * S, 1, smooth);
    const rackBase = markNamedPart(makeMesh('shell_rack_base', rackBaseGeo, matTrim));
    rackBase.position.set(L.rackCenterX, L.deckTopY + L.rackBaseH * 0.5 - 0.004 * S, 0);
    animGroup.add(rackBase);
    rackBaseGeo.dispose();

    const collarGeo = makeRecessedPanel(L.rackW, 0.032 * S, L.rackD, 0.026 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' });
    const collar = markNamedPart(makeMesh('shell_rack_collar', collarGeo, matIron));
    collar.position.set(L.rackCenterX, L.rackCollarY, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = L.rackCenterX + sx * (L.rackW * 0.5 - 0.018 * S);
        const pz = sz * (L.rackD * 0.5 - 0.018 * S);
        makeStrutBetween(
          `shell_rack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, L.deckTopY + L.rackBaseH * 0.5, pz],
          [px, L.rackCollarY, pz],
          0.012 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }

    const shellH = 0.44 * S;
    const shellProfile = [
      [0, 0],
      [L.rShell * 0.94, 0.008 * S],
      [L.rShell, 0.022 * S],
      [L.rShell, shellH * 0.58],
      [L.rShell * 0.90, shellH * 0.62],
      [L.rShell * 0.88, shellH * 0.74],
      [L.rShell * 0.54, shellH * 0.88],
      [L.rShell * 0.22, shellH * 0.96],
      [0, shellH]
    ];
    const shellGeo = makeLatheProfile(shellProfile, lodSeg(14, 10));
    const fuseRingGeo = new THREE.TorusGeometry(L.rShell * 0.94, 0.007 * S, 6, 14);
    const dxShell = Math.max(L.rShell + 0.014 * S, L.rackW * 0.23);
    const dzShell = Math.max(L.rShell + 0.024 * S, L.rackD * 0.25);

    let sIdx = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sh = markNamedPart(makeMesh(`artillery_shell_${sIdx}`, shellGeo, matBrass));
        sh.position.set(L.rackCenterX + sx * dxShell, L.deckTopY + L.rackBaseH - 0.006 * S, sz * dzShell);
        animGroup.add(sh);

        const band = makeMesh(`artillery_shell_band_${sIdx}`, fuseRingGeo, matCrate);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(L.rackCenterX + sx * dxShell, L.deckTopY + L.rackBaseH + shellH * 0.60, sz * dzShell);
        animGroup.add(band);
        sIdx++;
      }
    }
    shellGeo.dispose();
    fuseRingGeo.dispose();
  }

  // 7. Ruggedized Corner Hazard Beacon (Night Mode Focal Emissive <= 10%)
  const beaconX = hasShellRack ? L.rackCenterX : L.palletW * 0.42;
  const beaconZ = L.palletD * 0.41;
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.088 * S, 0.010 * S, 1, 2.6));
  const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(beaconX, L.deckTopY + 0.018 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const rBeacon = 0.032 * S;
  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [rBeacon, 0.004 * S],
    [rBeacon * 0.96, 0.044 * S],
    [rBeacon * 0.65, 0.068 * S],
    [0, 0.078 * S]
  ], lodSeg(14, 10));
  const beaconDome = markNamedPart(makeMesh('hazard_beacon_dome', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(beaconX, L.deckTopY + 0.036 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();
  rivetGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.crateCenterX, L.topCrateBaseY + L.topCrateH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.015 * S, L.topCrateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.palletW * 0.42, L.deckTopY, L.palletD * 0.41], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_munitions_pallet_body',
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