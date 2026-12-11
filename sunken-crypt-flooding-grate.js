// Asset: sunken_crypt_flooding_grate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Carved stone sunken crypt sump basin with hinged iron grate, rising floodwater, and optional side sluice lever.
// Rig: hinge_mechanism (lid_pivot, optional lever_pivot) | Alignment: bottom-only | Forward: +Z

export const meta = {
  id: 'sunken_crypt_flooding_grate',
  name: 'Sunken Crypt Flooding Grate',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_grate', 'flood_hazard_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'grate', 'flood', 'trap', 'water', 'sluice', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sunken flood basin for rising water VFX, drowned loot, or hazard emitters',
    top_stack: 'Top center of hinged iron grate for stacking crates, barrels, or dungeon props',
    slot_1: 'Top cap of front-right stone bollard for placing a crypt lantern or candle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'abyssal_basalt', 'gilded_ossuary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasSluiceValve: {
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
      label: 'Mossy Crypt Flood Grate',
      values: { colorway: 'mossy_crypt', accentColor: '', grateWidth: 1.15, hasSluiceValve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Sump',
      values: { colorway: 'abyssal_basalt', accentColor: '', grateWidth: 0.90, hasSluiceValve: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ossuary Sluice',
      values: { colorway: 'gilded_ossuary', accentColor: '', grateWidth: 1.45, hasSluiceValve: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Abyssal Flood Surge',
      values: { colorway: 'abyssal_basalt', accentColor: '#00E5FF', grateWidth: 1.20, hasSluiceValve: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gilded Drain',
      values: { colorway: 'gilded_ossuary', accentColor: '#FF9E2C', grateWidth: 1.30, hasSluiceValve: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crypt_sluice_lever',
    'mossy_stone_sarcophagus',
    'dungeon_wall_torch_sconce',
    'ironbound_drain_pipe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'abyssal_basalt', 'gilded_ossuary'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateWidth = clamp(options.grateWidth, 0.90, 1.45, 1.15);
  const hasSluiceValve = options.hasSluiceValve !== undefined ? Boolean(options.hasSluiceValve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grateWidth, hasSluiceValve, openAmount, nightMode, scale: scaleVal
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
    mossy_crypt: {
      stone: '#6D767E',
      slate: '#485058',
      iron: '#39414A',
      brass: '#B88E4A',
      wood: '#7A5030',
      moss: '#4D7B47',
      water: '#1F6E7A',
      rune: '#00E5FF'
    },
    abyssal_basalt: {
      stone: '#4E5563',
      slate: '#323844',
      iron: '#2B313B',
      brass: '#8D9AA8',
      wood: '#5A4132',
      moss: '#3A5E58',
      water: '#174B6E',
      rune: '#38D9FF'
    },
    gilded_ossuary: {
      stone: '#877E72',
      slate: '#5D554B',
      iron: '#3E3936',
      brass: '#D4A24C',
      wood: '#6E4326',
      moss: '#6B7E45',
      water: '#24736D',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const basinW = grateWidth * S;
  const basinD = Math.max(0.88, grateWidth * 0.86) * S;
  const plinthH = 0.075 * S;
  const basinH = 0.28 * S;
  const wallThick = 0.135 * S;
  const cavityDepth = basinH * 0.78;
  const rimY = plinthH + basinH;
  const grateW = basinW - wallThick * 1.65;
  const grateD = basinD - wallThick * 1.65;
  const grateFrameH = 0.036 * S;
  const grateFrameBar = 0.044 * S;
  const lidHingeY = rimY + grateFrameH * 0.5;
  const lidHingeZ = -grateD * 0.5;
  const bollardW = 0.125 * S;
  const bollardH = 0.145 * S;
  const sluiceX = basinW * 0.5 + 0.175 * S;
  const sluiceW = 0.24 * S;
  const sluiceD = 0.28 * S;
  const sluiceH = 0.44 * S;
  const waterFloorY = plinthH + basinH - cavityDepth;
  const waterY = waterFloorY + (0.045 + openAmount * 0.125) * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, basinW, basinD, plinthH, basinH, wallThick, cavityDepth, rimY,
    grateW, grateD, grateFrameH, grateFrameBar, lidHingeY, lidHingeZ,
    bollardW, bollardH, sluiceX, sluiceW, sluiceD, sluiceH,
    waterFloorY, waterY, smoothness, hasSluiceValve
  });

  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matSlate = makeMat('mat_crypt_slate', 'primary_surface', {
    color: pal.slate, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crypt_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_crypt_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matMoss = makeMat('mat_crypt_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.90, metalness: 0.01, microKind: 'stone'
  });
  const matWater = makeMat('mat_crypt_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.24,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.22
  });
  const matRune = makeMat('mat_crypt_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_crypt_slate) matByName.mat_crypt_slate.color.set(p.slate);
    if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
    if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
    if (matByName.mat_crypt_wood) matByName.mat_crypt_wood.color.set(p.wood);
    if (matByName.mat_crypt_moss) matByName.mat_crypt_moss.color.set(p.moss);
    if (matByName.mat_crypt_water) {
      matByName.mat_crypt_water.color.set(p.water);
      setDayEmissive(matByName.mat_crypt_water, p.water, 0.04);
      setNightEmissive(matByName.mat_crypt_water, p.water, 0.22);
    }
    if (matByName.mat_crypt_rune) {
      matByName.mat_crypt_rune.color.set(rCol);
      setDayEmissive(matByName.mat_crypt_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_crypt_rune, rCol, 1.45);
    }
  });

  // 1. Stepped Crypt Stone Plinth & Hollow Recessed Flood Basin
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.basinW + 0.11 * S, L.plinthH, L.basinD + 0.11 * S, 0.018 * S, 2, L.smoothness, 0.96
  ));
  const plinthMesh = markNamedPart(makeMesh('crypt_plinth_base', plinthGeo, matSlate));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('crypt_sump_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.plinthH + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Inner iron seating ledge around cavity top (recessed cleanly inside stone rim)
  const innerW = L.basinW - L.wallThick * 2;
  const innerD = L.basinD - L.wallThick * 2;
  const ledgeThick = 0.024 * S;
  const ledgeH = 0.022 * S;
  const ledgeFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.016 * S, ledgeH, ledgeThick, 0.005 * S, 1, 2.8));
  const ledgeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledgeThick, ledgeH, innerD - ledgeThick * 2, 0.005 * S, 1, 2.8));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const ledgeFB = makeMesh(`basin_ledge_${tag}`, ledgeFrontGeo, matIron);
    ledgeFB.position.set(0, L.rimY - ledgeH * 0.5 - 0.006 * S, sz * (innerD * 0.5 - ledgeThick * 0.5));
    animGroup.add(ledgeFB);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const ledgeLR = makeMesh(`basin_ledge_${tag}`, ledgeSideGeo, matIron);
    ledgeLR.position.set(sx * (innerW * 0.5 - ledgeThick * 0.5), L.rimY - ledgeH * 0.5 - 0.006 * S, 0);
    animGroup.add(ledgeLR);
  }
  ledgeFrontGeo.dispose();
  ledgeSideGeo.dispose();

  // 2. Interior Floodwater Surface, Culvert Drain & Submerged Arcane Crystal
  const waterGeo = makeRoundedBox(innerW - 0.016 * S, 0.036 * S, innerD - 0.016 * S, 0.008 * S, 2, 2.5);
  const waterMesh = markNamedPart(makeMesh('crypt_flood_water', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.6, scaleY: 0.16, scaleZ: 1.1, seed: 19
  });
  for (const [ri, rx, rz] of [[1, -0.16 * S, 0.08 * S], [2, 0.18 * S, -0.09 * S]]) {
    const rip = makeMesh(`water_ripple_${ri}`, rippleGeo, matWater, false);
    rip.position.set(rx, L.waterY + 0.016 * S, rz);
    animGroup.add(rip);
  }
  rippleGeo.dispose();

  const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const innerCrystal = markNamedPart(makeMesh('sump_arcane_crystal', innerCrystalGeo, matRune, false));
  innerCrystal.position.set(-0.08 * S, L.waterFloorY + 0.055 * S, -0.04 * S);
  innerCrystal.rotation.set(0.25, 0.65, -0.18);
  animGroup.add(innerCrystal);
  innerCrystalGeo.dispose();

  const culvertGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.064 * S, 0.025 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const culvert = makeMesh('inner_culvert_mouth', culvertGeo, matIron);
  culvert.rotation.x = Math.PI * 0.5;
  culvert.position.set(0, L.waterFloorY + 0.075 * S, -innerD * 0.5 - 0.012 * S);
  animGroup.add(culvert);
  culvertGeo.dispose();

  // 3. Corner Stone Bollards (Strictly outside grate sweep width for zero hinge clip)
  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bollardW, L.bollardH, L.bollardW, 0.014 * S, 2, L.smoothness, 0.90));
  const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bollardW * 1.14, 0.028 * S, L.bollardW * 1.14, 0.008 * S, 1, 2.8));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  const cornerX = L.basinW * 0.5 - L.bollardW * 0.42;
  const cornerZ = L.basinD * 0.5 - L.bollardW * 0.42;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bol = makeMesh(`crypt_bollard_${tag}`, bollardGeo, matStone);
      bol.position.set(sx * cornerX, L.rimY + L.bollardH * 0.5 - 0.012 * S, sz * cornerZ);
      animGroup.add(bol);

      const cap = makeMesh(`crypt_bollard_cap_${tag}`, bollardCapGeo, matSlate);
      cap.position.set(sx * cornerX, L.rimY + L.bollardH - 0.002 * S, sz * cornerZ);
      animGroup.add(cap);

      const bolt = makeMesh(`crypt_bollard_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * cornerX, L.rimY + L.bollardH + 0.014 * S, sz * cornerZ);
      animGroup.add(bolt);
    }
  }
  bollardGeo.dispose();
  bollardCapGeo.dispose();

  // 4. Front Warning Plaque, Bronze Spouts & Back Buttress Detail (4-View Polish)
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.16 * S, 0.075 * S], [0.16 * S, 0.075 * S], [0.135 * S, -0.075 * S], [-0.135 * S, -0.075 * S]],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const keystoneMesh = markNamedPart(makeMesh('crypt_front_keystone', keystoneGeo, matSlate));
  keystoneMesh.position.set(0, L.plinthH + L.basinH * 0.52, L.basinD * 0.5 + 0.010 * S);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_crypt_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.25, h * 0.52, w * 0.5, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.75, h * 0.84, w - 28, h * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8D8B8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLOOD GATE', w * 0.5, h * 0.34, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('crypt_warning_plaque', keystoneMesh, matWarningDecal, [0.23 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.025 * S], [0.026 * S, 0.052 * S], [0.032 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  const sideRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const spout = makeMesh(`front_drain_spout_${tag}`, spoutGeo, matBrass);
    spout.rotation.x = Math.PI * 0.5;
    spout.position.set(sx * (L.basinW * 0.31), L.plinthH + L.basinH * 0.46, L.basinD * 0.5 - 0.008 * S);
    animGroup.add(spout);

    const fRune = makeMesh(`front_warning_rune_${tag}`, sideRuneGeo, matRune, false);
    fRune.position.set(sx * 0.19 * S, L.plinthH + L.basinH * 0.54, L.basinD * 0.5 + 0.012 * S);
    animGroup.add(fRune);
  }
  spoutGeo.dispose();
  sideRuneGeo.dispose();

  // Rear masonry buttresses & iron hinge anchor plates (back_34 detail)
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.basinH * 0.88, 0.056 * S, 0.012 * S, 1, 2.8, 0.85));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const buttress = makeMesh(`rear_buttress_${tag}`, buttressGeo, matSlate);
    buttress.position.set(sx * (L.basinW * 0.24), L.plinthH + L.basinH * 0.44, -L.basinD * 0.5 - 0.016 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Moss clumps & weathered corner flagstones with subtle rand() micro-tilts
  const mossGeo = makeSmoothBlob(0.062 * S, {
    wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.4, scaleX: 1.4, scaleY: 0.48, scaleZ: 1.15, seed: 31
  });
  const mossSpots = [
    [-L.basinW * 0.38, L.plinthH + 0.008 * S, L.basinD * 0.5 + 0.025 * S],
    [L.basinW * 0.36, L.rimY + 0.004 * S, -L.basinD * 0.42],
    [-L.basinW * 0.44, L.plinthH + 0.008 * S, -L.basinD * 0.35]
  ];
  for (const [mi, pos] of mossSpots.entries()) {
    const moss = makeMesh(`crypt_moss_clump_${mi + 1}`, mossGeo, matMoss);
    moss.position.set(pos[0], pos[1], pos[2]);
    moss.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // 5. Rear Fixed Hinge Knuckles
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.044 * S, 0.058 * S, 0.012 * S, 1, 2.6));
  const hingeSpanX = L.grateW * 0.31;
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.position.set(sx * hingeSpanX, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.022 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Articulated Hinged Iron Grate (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Outer perimeter iron frame (non-overlapping front/rear & trimmed left/right rails)
  const frameFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateFrameH, L.grateFrameBar, 0.008 * S, 1, 2.8));
  const frameLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateFrameBar, L.grateFrameH, L.grateD - L.grateFrameBar * 2, 0.008 * S, 1, 2.8));

  const railRear = markNamedPart(makeMesh('grate_frame_rear', frameFBGeo, matIron));
  railRear.position.set(0, 0, L.grateFrameBar * 0.5);
  lidOffset.add(railRear);

  const railFront = makeMesh('grate_frame_front', frameFBGeo, matIron);
  railFront.position.set(0, 0, L.grateD - L.grateFrameBar * 0.5);
  lidOffset.add(railFront);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const railSide = makeMesh(`grate_frame_${tag}`, frameLRGeo, matIron);
    railSide.position.set(sx * (L.grateW * 0.5 - L.grateFrameBar * 0.5), 0, L.grateD * 0.5);
    lidOffset.add(railSide);
  }
  frameFBGeo.dispose();
  frameLRGeo.dispose();

  // Hinge pin rod bridging rear knuckles
  const hingePinGeo = makeLatheProfile([
    [0, -hingeSpanX - 0.055 * S], [0.014 * S, -hingeSpanX - 0.055 * S],
    [0.014 * S, hingeSpanX + 0.055 * S], [0, hingeSpanX + 0.055 * S]
  ], 10);
  const hingePin = makeMesh('grate_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  // Longitudinal & transverse iron bars (offset in Y and thickness for zero Z-fighting)
  const barCount = Math.max(4, Math.round(grateWidth * 4.5));
  const innerSpanW = L.grateW - L.grateFrameBar * 2;
  const innerSpanD = L.grateD - L.grateFrameBar * 2;
  const longBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, innerSpanD + 0.012 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < barCount; i++) {
    const u = (i + 1) / (barCount + 1);
    const bx = (u - 0.5) * innerSpanW;
    const bar = makeMesh(`grate_bar_z_${i + 1}`, longBarGeo, matIron);
    bar.position.set(bx, 0.002 * S, L.grateD * 0.5);
    lidOffset.add(bar);
  }
  longBarGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.012 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  for (const [ci, czFrac] of [[1, 0.28], [2, 0.50], [3, 0.72]]) {
    const crossBar = makeMesh(`grate_bar_x_${ci}`, crossBarGeo, matIron);
    crossBar.position.set(0, -0.008 * S, L.grateD * czFrac);
    lidOffset.add(crossBar);
  }
  crossBarGeo.dispose();

  // Central grate medallion, front pull-ring handle & glowing arcane seal gem
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [0.088 * S, -0.014 * S], [0.094 * S, 0], [0.082 * S, 0.016 * S], [0, 0.016 * S]
  ], 14));
  const medMesh = markNamedPart(makeMesh('grate_center_medallion', medGeo, matBrass));
  medMesh.position.set(0, 0.006 * S, L.grateD * 0.5);
  lidOffset.add(medMesh);
  medGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const sealGem = markNamedPart(makeMesh('grate_seal_gem', sealGemGeo, matRune, false));
  sealGem.position.set(0, 0.024 * S, L.grateD * 0.5);
  lidOffset.add(sealGem);
  sealGemGeo.dispose();

  const pullRing = makeMesh('grate_pull_ring', new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14), matBrass);
  pullRing.rotation.x = Math.PI * 0.42;
  pullRing.position.set(0, 0.018 * S, L.grateD - L.grateFrameBar * 0.5);
  lidOffset.add(pullRing);

  for (const sx of [-1, 1]) {
    for (const sz of [0.022 * S, L.grateD - 0.022 * S]) {
      const rivet = makeMesh(`grate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > L.grateD * 0.5 ? 'f' : 'b'}`, boltGeo, matBrass);
      rivet.position.set(sx * (L.grateW * 0.5 - 0.022 * S), L.grateFrameH * 0.5 + 0.003 * S, sz);
      lidOffset.add(rivet);
    }
  }
  boltGeo.dispose();

  // 7. Optional Side Sluice Valve Pedestal & Articulated Lever (hasSluiceValve)
  if (L.hasSluiceValve) {
    const sluiceBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sluiceW + 0.06 * S, L.plinthH, L.sluiceD + 0.06 * S, 0.014 * S, 1, 2.8));
    const sluiceBase = makeMesh('sluice_plinth_ext', sluiceBaseGeo, matSlate);
    sluiceBase.position.set(L.sluiceX, L.plinthH * 0.5, 0);
    animGroup.add(sluiceBase);
    sluiceBaseGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sluiceW, L.sluiceH, L.sluiceD, 0.018 * S, 2, L.smoothness, 0.92));
    const pedMesh = markNamedPart(makeMesh('sluice_valve_pedestal', pedGeo, matStone));
    pedMesh.position.set(L.sluiceX, L.plinthH + L.sluiceH * 0.5, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    // Bronze intake pipe bridging sluice housing into basin side wall
    makeStrutBetween(
      'sluice_intake_pipe',
      [L.basinW * 0.5 - 0.02 * S, L.plinthH + L.basinH * 0.55, 0],
      [L.sluiceX - L.sluiceW * 0.35, L.plinthH + L.basinH * 0.55, 0],
      [0.036 * S, 0.036 * S],
      matBrass,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    // Toothed ratchet cog on outer side (+X) of sluice pedestal
    const rCogOuter = 0.088 * S;
    const rCogInner = 0.064 * S;
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(10, rCogOuter, rCogInner, 0.45), 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const cogMesh = markNamedPart(makeMesh('sluice_ratchet_cog', cogGeo, matIron));
    cogMesh.position.set(L.sluiceX + L.sluiceW * 0.5 + 0.012 * S, L.plinthH + L.sluiceH * 0.68, 0);
    animGroup.add(cogMesh);
    cogGeo.dispose();

    // Circular pressure gauge dial on front (+Z) of sluice pedestal
    const bezelGeo = makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.064 * S, 0.020 * S], [0.056 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const bezelMesh = makeMesh('sluice_gauge_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(L.sluiceX, L.plinthH + L.sluiceH * 0.66, L.sluiceD * 0.5 - 0.004 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_sluice_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rDial = w * 0.46;
      ctx2d.fillStyle = '#1E252C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDial, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDial * 0.72, Math.PI * 0.85, Math.PI * 1.9);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF5252';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rDial * 0.52, cy - rDial * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.15 });

    mountSurfaceDecal('sluice_pressure_dial', bezelMesh, matDialDecal, [0.102 * S, 0.102 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Articulated Sluice Lever (Zeroed Rest Pose)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
      L.sluiceX, L.plinthH + L.sluiceH - 0.02 * S, 0
    ], {
      role: 'sluice_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 55] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(-0.48 + openAmount * 0.96), 0, 0] });

    const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.072 * S, 0.012 * S, 1, 2.8));
    const leverHub = makeMesh('sluice_lever_hub', leverHubGeo, matBrass);
    leverHub.position.set(0, 0.016 * S, 0);
    leverOffset.add(leverHub);
    leverHubGeo.dispose();

    const shaftGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.015 * S, 0.24 * S], [0.022 * S, 0.26 * S], [0, 0.26 * S]
    ], 10);
    const leverShaft = makeMesh('sluice_lever_shaft', shaftGeo, matIron);
    leverShaft.position.set(0, 0.025 * S, 0);
    leverOffset.add(leverShaft);
    shaftGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -0.072 * S], [0.022 * S, -0.072 * S], [0.026 * S, 0], [0.022 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const leverGrip = markNamedPart(makeMesh('sluice_lever_grip', gripGeo, matWood));
    leverGrip.rotation.z = -Math.PI * 0.5;
    leverGrip.position.set(0, 0.275 * S, 0);
    leverOffset.add(leverGrip);
    gripGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.basinH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.grateFrameH * 0.5 + 0.012 * S, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-cornerX, L.rimY + L.bollardH + 0.015 * S, cornerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_crypt_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_grate_lid',
    type: 'box',
    parentNode: lidOffset,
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