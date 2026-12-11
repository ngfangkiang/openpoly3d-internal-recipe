// Asset: stone_mortar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Carved stone alchemical mortar & pestle with metal bands, rune inlays, and optional artisan herb-prep tray.

export const meta = {
  id: 'stone_mortar',
  name: 'Stone Mortar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'alchemy_grinder', 'customizable_colorway'],
  sceneTags: ['crafting', 'alchemy', 'mortar', 'pestle', 'stone', 'herbalism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the mortar grinding bowl for herbs, crystals, or glowing reagent VFX',
    top_stack: 'Top rim center of the mortar bowl for stacking lids or small props',
    pestle_grip: 'Upper handle grip of the stone pestle for tool or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_herbal',
      options: ['granite_herbal', 'obsidian_arcane', 'sandstone_spice']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasHerbTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlowingElixir: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Herbalist Granite Mortar',
      values: { colorway: 'granite_herbal', accentColor: '', bowlWidth: 0.48, hasHerbTray: true, hasGlowingElixir: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Field Mortar',
      values: { colorway: 'sandstone_spice', accentColor: '', bowlWidth: 0.36, hasHerbTray: false, hasGlowingElixir: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Alchemist Mortar',
      values: { colorway: 'obsidian_arcane', accentColor: '', bowlWidth: 0.64, hasHerbTray: true, hasGlowingElixir: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Runic Night Mortar',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', bowlWidth: 0.52, hasHerbTray: true, hasGlowingElixir: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Spice Grinder',
      values: { colorway: 'sandstone_spice', accentColor: '#FF9E2C', bowlWidth: 0.60, hasHerbTray: false, hasGlowingElixir: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemist_herb_rack',
    'apothecary_potion_shelf',
    'brass_balance_scale',
    'carved_wood_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_herbal', 'obsidian_arcane', 'sandstone_spice'], 'granite_herbal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.36, 0.64, 0.48);
  const hasHerbTray = options.hasHerbTray !== undefined ? Boolean(options.hasHerbTray) : true;
  const hasGlowingElixir = options.hasGlowingElixir !== undefined ? Boolean(options.hasGlowingElixir) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, hasHerbTray, hasGlowingElixir, nightMode, scale: scaleVal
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
    granite_herbal:  { stone: '#7A828E', stoneDark: '#525964', wood: '#9C6B3F', metal: '#D4A24C', iron: '#3A414A', herb: '#3B8C5A', glaze: '#2F6FD6', spice: '#D97B29', glow: '#3FB950', leather: '#5A3A22' },
    obsidian_arcane: { stone: '#3E4352', stoneDark: '#262A36', wood: '#6E4726', metal: '#C8A45D', iron: '#2B303A', herb: '#2E6F58', glaze: '#4B3B8A', spice: '#B84A8C', glow: '#00E5FF', leather: '#4A2E20' },
    sandstone_spice: { stone: '#C4A478', stoneDark: '#9A7C54', wood: '#8B5A32', metal: '#D49A42', iron: '#4A3F35', herb: '#56A846', glaze: '#C93B4B', spice: '#E6A82E', glow: '#FF9E2C', leather: '#6B4226' }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_herbal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRim = bowlWidth * 0.5 * S;
  const rBelly = rRim * 1.05;
  const rWaist = rRim * 0.76;
  const rFoot = rRim * 0.85;
  const rInner = rRim * 0.76;
  const bowlH = 0.31 * S;
  const cavityFloorY = 0.095 * S;
  const trayH = hasHerbTray ? 0.038 * S : 0;
  const trayW = rBelly * 2 + 0.44 * S;
  const trayD = rBelly * 2 + 0.24 * S;
  const mortarX = hasHerbTray ? -0.08 * S : 0;
  const mortarZ = hasHerbTray ? -0.015 * S : 0;
  const mortarBaseY = hasHerbTray ? trayH - 0.004 * S : 0;
  const pestleLen = 0.42 * S;
  const rPestleBulb = Math.min(0.054 * S, rInner * 0.35);
  const rPestleShaft = rPestleBulb * 0.54;
  const pestlePivotY = mortarBaseY + cavityFloorY + rPestleBulb * 0.68;
  const pestleLeanZ = -Math.min(0.50, Math.max(0.24, Math.atan2(Math.max(0.04 * S, rInner - rPestleShaft - 0.016 * S), bowlH - cavityFloorY)));
  const rDish = 0.072 * S;
  const dishX = mortarX + rBelly + rDish + 0.052 * S;
  const dishZ = 0.075 * S;
  const rPhial = 0.040 * S;
  const phialX = mortarX + rBelly + rPhial + 0.062 * S;
  const phialZ = -0.105 * S;

  const L = strictLayout({
    S, rRim, rBelly, rWaist, rFoot, rInner, bowlH, cavityFloorY,
    trayH, trayW, trayD, mortarX, mortarZ, mortarBaseY,
    pestleLen, rPestleBulb, rPestleShaft, pestlePivotY, pestleLeanZ,
    rDish, dishX, dishZ, rPhial, phialX, phialZ
  });

  const matStone = makeMat('mat_mortar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_mortar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matMetal = makeMat('mat_mortar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mortar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matHerb = makeMat('mat_herb_leaf', 'cloth_accent', {
    color: pal.herb, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_herb_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matCork = makeMat('mat_phial_cork', 'wood_natural', {
    color: '#B88D5A', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matGlaze = makeMat('mat_spice_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.06
  });
  const matSpice = makeMat('mat_spice_powder', 'stone_mineral', {
    color: pal.spice, roughness: 0.90, metalness: 0.0
  });
  const matGlass = makeMat('mat_phial_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_elixir_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_herbal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mortar_stone) matByName.mat_mortar_stone.color.set(p.stone);
    if (matByName.mat_mortar_stone_dark) matByName.mat_mortar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_mortar_metal) matByName.mat_mortar_metal.color.set(p.metal);
    if (matByName.mat_mortar_iron) matByName.mat_mortar_iron.color.set(p.iron);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.herb);
    if (matByName.mat_herb_leather) matByName.mat_herb_leather.color.set(p.leather);
    if (matByName.mat_spice_glaze) matByName.mat_spice_glaze.color.set(p.glaze);
    if (matByName.mat_spice_powder) matByName.mat_spice_powder.color.set(p.spice);
    if (matByName.mat_elixir_glow) {
      matByName.mat_elixir_glow.color.set(gHex);
      setDayEmissive(matByName.mat_elixir_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_elixir_glow, gHex, 1.40);
    }
  });

  // 1. Primary Carved Stone Mortar Bowl (watertight hollow lathe solid)
  const bowlProfile = [
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, 0.012 * S],
    [L.rFoot * 0.98, 0.036 * S],
    [L.rWaist, 0.068 * S],
    [L.rBelly * 0.92, L.bowlH * 0.36],
    [L.rBelly, L.bowlH * 0.58],
    [L.rBelly * 0.98, L.bowlH * 0.74],
    [L.rRim * 0.96, L.bowlH * 0.86],
    [L.rRim, L.bowlH * 0.94],
    [L.rRim * 0.96, L.bowlH],
    [L.rInner * 1.03, L.bowlH],
    [L.rInner, L.bowlH * 0.94],
    [L.rInner * 0.90, L.bowlH * 0.68],
    [L.rInner * 0.68, L.bowlH * 0.44],
    [L.rInner * 0.38, L.cavityFloorY + 0.016 * S],
    [0, L.cavityFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(28, 18), null, 34);
  const bowlMesh = markNamedPart(makeMesh('mortar_bowl', bowlGeo, matStone));
  bowlMesh.position.set(L.mortarX, L.mortarBaseY, L.mortarZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 2. Forged Metal Reinforcement Bands & Chunky 1.5x Rivets
  const upperBandY = L.mortarBaseY + L.bowlH * 0.80;
  const lowerBandY = L.mortarBaseY + L.bowlH * 0.28;
  const upperBandGeo = new THREE.TorusGeometry(L.rBelly * 0.96, 0.013 * S, 8, lodSeg(26, 16));
  const upperBand = markNamedPart(makeMesh('mortar_band_upper', upperBandGeo, matMetal));
  upperBand.rotation.x = Math.PI / 2;
  upperBand.position.set(L.mortarX, upperBandY, L.mortarZ);
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  const lowerBandGeo = new THREE.TorusGeometry(L.rBelly * 0.86, 0.012 * S, 8, lodSeg(24, 16));
  const lowerBand = markNamedPart(makeMesh('mortar_band_lower', lowerBandGeo, matIron));
  lowerBand.rotation.x = Math.PI / 2;
  lowerBand.position.set(L.mortarX, lowerBandY, L.mortarZ);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`mortar_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(
      L.mortarX + Math.sin(ang) * (L.rBelly * 0.96 + 0.008 * S),
      upperBandY,
      L.mortarZ + Math.cos(ang) * (L.rBelly * 0.96 + 0.008 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Sculpted Rim Lugs (Left/Right Grab Ears, Front Pouring Spout, Back Crest Lug)
  const earLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.026 * S], [0.044 * S, 0.026 * S], [0.032 * S, -0.028 * S], [-0.032 * S, -0.028 * S]],
    0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    const lug = markNamedPart(makeMesh(`mortar_lug_${sx > 0 ? 'l' : 'r'}`, earLugGeo, matStoneDark));
    lug.position.set(L.mortarX + sx * (L.rRim + 0.006 * S), L.mortarBaseY + L.bowlH * 0.87, L.mortarZ);
    animGroup.add(lug);
  }
  earLugGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.018 * S], [0.048 * S, 0.018 * S], [0.024 * S, -0.026 * S], [-0.024 * S, -0.026 * S]],
    0.042 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const frontSpout = markNamedPart(makeMesh('mortar_spout_front', spoutGeo, matStoneDark));
  frontSpout.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.91, L.mortarZ + L.rRim - 0.004 * S);
  animGroup.add(frontSpout);

  const backLug = markNamedPart(makeMesh('mortar_lug_back', spoutGeo, matStoneDark));
  backLug.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.88, L.mortarZ - L.rRim + 0.004 * S);
  animGroup.add(backLug);
  spoutGeo.dispose();

  // 4. Front & Back Carved Stone Medallions + Circular Alchemical Seal Decal
  const rMedal = 0.048 * S;
  const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rMedal, 0], [rMedal, 0.016 * S], [rMedal * 0.88, 0.024 * S], [0, 0.024 * S]
  ], 18));
  const frontMedal = markNamedPart(makeMesh('mortar_medallion_front', medalGeo, matStoneDark));
  frontMedal.rotation.x = Math.PI / 2;
  frontMedal.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.56, L.mortarZ + L.rBelly - 0.010 * S);
  animGroup.add(frontMedal);

  const backMedal = markNamedPart(makeMesh('mortar_medallion_back', medalGeo, matStoneDark));
  backMedal.rotation.x = -Math.PI / 2;
  backMedal.position.set(L.mortarX, L.mortarBaseY + L.bowlH * 0.56, L.mortarZ - L.rBelly + 0.010 * S);
  animGroup.add(backMedal);
  medalGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_mortar_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.54, cy + r * 0.36);
    ctx2d.lineTo(cx - r * 0.54, cy + r * 0.36);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + r * 0.06, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35
  });
  mountSurfaceDecal('mortar_front_seal_decal', frontMedal, matSealDecal, [rMedal * 1.62, rMedal * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Crushed Herb Bed & Optional Glowing Reagent Crystals + Rune Inlays
  const herbBedGeo = makeSmoothBlob(L.rInner * 0.58, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const herbBed = markNamedPart(makeMesh('mortar_herb_bed', herbBedGeo, hasGlowingElixir ? matHerb : matSpice));
  herbBed.position.set(L.mortarX, L.mortarBaseY + L.cavityFloorY + 0.018 * S, L.mortarZ);
  animGroup.add(herbBed);
  herbBedGeo.dispose();

  if (hasGlowingElixir) {
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const shardCoords = [
      [0.045, 0.026, 0.035, 0.95],
      [-0.052, 0.022, 0.028, 0.85],
      [0.018, 0.030, -0.048, 1.05],
      [-0.028, 0.020, -0.036, 0.80]
    ];
    for (const [idx, [sx, sy, sz, sc]] of shardCoords.entries()) {
      const shard = makeMesh(`mortar_crystal_shard_${idx + 1}`, shardGeo, matElixir, false);
      shard.scale.set(sc, sc * 1.25, sc);
      shard.position.set(L.mortarX + sx * S, L.mortarBaseY + L.cavityFloorY + sy * S, L.mortarZ + sz * S);
      shard.rotation.set(0.35 + rand() * 0.5, rand() * Math.PI, 0.25 + rand() * 0.4);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const [rIdx, rSign] of [[1, 1], [2, -1]]) {
      const rune = makeMesh(`mortar_rune_gem_${rIdx}`, runeGeo, matElixir, false);
      rune.scale.set(1.0, 1.35, 0.55);
      rune.position.set(L.mortarX + rSign * (L.rBelly - 0.002 * S), L.mortarBaseY + L.bowlH * 0.56, L.mortarZ);
      rune.rotation.y = Math.PI / 2;
      animGroup.add(rune);
    }
    runeGeo.dispose();
  }

  // 6. Articulated Stone Pestle (Zeroed Rest Pose pivot + analytical rim-safe lean offset)
  const pestlePivot = markNamedPart(mountPivotAtLocal('pestle_pivot', animGroup, [L.mortarX, L.pestlePivotY, L.mortarZ], {
    role: 'tool_grinder',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 18], y: [-180, 180], z: [-18, 18] }
  }));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_tilt_offset', { rot: [0.10, 0.35, L.pestleLeanZ] });

  const pestleProfile = [
    [0, -L.rPestleBulb * 0.62],
    [L.rPestleBulb * 0.68, -L.rPestleBulb * 0.52],
    [L.rPestleBulb, -L.rPestleBulb * 0.10],
    [L.rPestleBulb * 0.94, L.rPestleBulb * 0.55],
    [L.rPestleShaft * 1.15, L.pestleLen * 0.26],
    [L.rPestleShaft, L.pestleLen * 0.54],
    [L.rPestleShaft * 1.24, L.pestleLen * 0.80],
    [L.rPestleBulb * 0.82, L.pestleLen * 0.92],
    [L.rPestleBulb * 0.62, L.pestleLen],
    [0, L.pestleLen]
  ];
  const pestleGeo = makeLatheProfile(pestleProfile, lodSeg(20, 14), null, 36);
  const pestleMesh = markNamedPart(makeMesh('pestle_body', pestleGeo, matStoneDark));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  const pestleCollarGeo = new THREE.TorusGeometry(L.rPestleShaft * 1.18, 0.0085 * S, 8, 16);
  const pestleCollar = makeMesh('pestle_collar', pestleCollarGeo, matMetal);
  pestleCollar.rotation.x = Math.PI / 2;
  pestleCollar.position.set(0, L.pestleLen * 0.72, 0);
  pestleOffset.add(pestleCollar);
  pestleCollarGeo.dispose();

  const pestleCapGeo = makeLatheProfile([
    [0, 0], [L.rPestleBulb * 0.62, 0], [L.rPestleBulb * 0.52, 0.016 * S], [0, 0.022 * S]
  ], 16);
  const pestleCap = makeMesh('pestle_pommel_cap', pestleCapGeo, matMetal);
  pestleCap.position.set(0, L.pestleLen - 0.004 * S, 0);
  pestleOffset.add(pestleCap);
  pestleCapGeo.dispose();

  // 7. Optional Artisan Herb-Prep Tray & Sum-of-Radii Spaced Side Cluster
  if (hasHerbTray) {
    const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.012 * S, {
      segments: 2, smoothness: 2.35, taper: 0.97, taperAnchor: 'bottom'
    });
    const trayMesh = markNamedPart(makeMesh('herb_prep_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, L.trayD * 0.90, 0.007 * S, 1, 2.8));
    const trayRivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const cleat = makeMesh(`tray_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron);
      cleat.position.set(sx * (L.trayW * 0.5 - 0.018 * S), L.trayH * 0.5 + 0.002 * S, 0);
      animGroup.add(cleat);

      for (const sz of [-1, 1]) {
        const tRivet = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayRivetGeo, matMetal);
        tRivet.position.set(sx * (L.trayW * 0.5 - 0.018 * S), L.trayH + 0.005 * S, sz * (L.trayD * 0.36));
        animGroup.add(tRivet);
      }
    }
    cleatGeo.dispose();
    trayRivetGeo.dispose();

    // Glazed Ceramic Spice Dish (Right-Front)
    const dishH = 0.056 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.72, 0], [L.rDish, dishH * 0.55], [L.rDish * 0.96, dishH],
      [L.rDish * 0.80, dishH], [L.rDish * 0.66, dishH * 0.36], [0, dishH * 0.28]
    ], 18);
    const spiceDish = markNamedPart(makeMesh('spice_dish', dishGeo, matGlaze));
    spiceDish.position.set(L.dishX, L.trayH - 0.003 * S, L.dishZ);
    animGroup.add(spiceDish);
    dishGeo.dispose();

    const spiceMoundGeo = makeSmoothBlob(L.rDish * 0.66, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 31
    });
    const spiceMound = makeMesh('spice_dish_mound', spiceMoundGeo, matSpice);
    spiceMound.position.set(L.dishX, L.trayH + dishH * 0.48, L.dishZ);
    animGroup.add(spiceMound);
    spiceMoundGeo.dispose();

    // Corked Reagent Phial (Right-Back)
    const phialH = 0.115 * S;
    const phialGeo = makeLatheProfile([
      [0, 0], [L.rPhial * 0.78, 0], [L.rPhial, phialH * 0.30], [L.rPhial * 0.96, phialH * 0.56],
      [L.rPhial * 0.42, phialH * 0.78], [L.rPhial * 0.48, phialH], [L.rPhial * 0.34, phialH],
      [L.rPhial * 0.32, phialH * 0.74], [L.rPhial * 0.82, phialH * 0.50], [L.rPhial * 0.76, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const phialGlass = markNamedPart(makeMesh('reagent_phial_glass', phialGeo, matGlass, false));
    phialGlass.position.set(L.phialX, L.trayH - 0.003 * S, L.phialZ);
    animGroup.add(phialGlass);
    phialGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.014 * S], [L.rPhial * 0.70, 0.014 * S], [L.rPhial * 0.78, phialH * 0.34],
      [L.rPhial * 0.72, phialH * 0.50], [0, phialH * 0.50]
    ], 14);
    const phialLiquid = makeMesh('reagent_phial_liquid', liquidGeo, hasGlowingElixir ? matElixir : matHerb, false);
    phialLiquid.position.set(L.phialX, L.trayH - 0.003 * S, L.phialZ);
    animGroup.add(phialLiquid);
    liquidGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [L.rPhial * 0.30, 0], [L.rPhial * 0.40, 0.032 * S], [0, 0.034 * S]
    ], 12);
    const phialCork = makeMesh('reagent_phial_cork', corkGeo, matCork);
    phialCork.position.set(L.phialX, L.trayH + phialH * 0.86, L.phialZ);
    animGroup.add(phialCork);
    corkGeo.dispose();

    // Tied Herb Bundle (Back-Left Corner)
    const herbX = -L.trayW * 0.5 + 0.105 * S;
    const herbZ = -L.trayD * 0.5 + 0.085 * S;
    const herbGroup = makeOffsetGroup(animGroup, 'herb_bundle_offset', {
      pos: [herbX, L.trayH + 0.012 * S, herbZ],
      rot: [0, 0.55, 0]
    });
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      const offZ = (sIdx - 1) * 0.012 * S;
      const stemGeo = makeTaperedTube(
        [[-0.075 * S, 0, offZ], [0, 0.006 * S, offZ * 0.4], [0.078 * S, 0.008 * S, offZ * 1.1]],
        [0.0055 * S, 0.0065 * S, 0.004 * S], 8, 6
      );
      const stem = makeMesh(`herb_stem_${sIdx + 1}`, stemGeo, matHerb);
      herbGroup.add(stem);
      stemGeo.dispose();
    }
    const leafGeo = makeCurvedPatch(0.042 * S, 0.022 * S, 0.004 * S, 0.28, 0.14, { segX: 4, segY: 3, oval: 0.85 });
    for (let lIdx = 0; lIdx < 4; lIdx++) {
      const leaf = makeMesh(`herb_leaf_${lIdx + 1}`, leafGeo, matHerb);
      leaf.position.set((0.025 + lIdx * 0.014) * S, (0.012 + (lIdx % 2) * 0.008) * S, (lIdx % 2 === 0 ? 1 : -1) * 0.014 * S);
      leaf.rotation.set(-Math.PI * 0.38 + (rand() - 0.5) * 0.25, (lIdx - 1.5) * 0.45, (rand() - 0.5) * 0.25);
      herbGroup.add(leaf);
    }
    leafGeo.dispose();

    const wrapGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12);
    const herbWrap = makeMesh('herb_bundle_tie', wrapGeo, matLeather);
    herbWrap.rotation.y = Math.PI / 2;
    herbWrap.position.set(-0.015 * S, 0.006 * S, 0);
    herbGroup.add(herbWrap);
    wrapGeo.dispose();

    // Carved Wooden Measuring Scoop (Front-Right Edge)
    const scoopX = L.dishX - 0.015 * S;
    const scoopZ = L.trayD * 0.5 - 0.052 * S;
    const scoopHandleGeo = makeTaperedTube(
      [[-0.075 * S, 0.012 * S, 0], [0.035 * S, 0.014 * S, 0]],
      [0.007 * S, 0.009 * S], 6, 8
    );
    const scoopHandle = makeMesh('measuring_scoop_handle', scoopHandleGeo, matWood);
    scoopHandle.position.set(scoopX, L.trayH - 0.002 * S, scoopZ);
    animGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const scoopBowlGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.028 * S, 0.014 * S], [0.024 * S, 0.026 * S],
      [0.018 * S, 0.026 * S], [0.016 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const scoopBowl = makeMesh('measuring_scoop_bowl', scoopBowlGeo, matWood);
    scoopBowl.position.set(scoopX + 0.052 * S, L.trayH - 0.002 * S, scoopZ);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.mortarX, L.mortarBaseY + L.cavityFloorY + 0.038 * S, L.mortarZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.mortarX, L.mortarBaseY + L.bowlH, L.mortarZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pestle_grip', pestleOffset, [0, L.pestleLen * 0.72, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stone_mortar_body',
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