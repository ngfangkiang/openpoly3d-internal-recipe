// Asset: blacksmith_quenching_trough | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blacksmith quenching trough with hollow water/oil basin, hinged splash lid, drain spigot lever, and forge tools.
// Rig: hinge_mechanism (lid_pivot, lever_pivot) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'blacksmith_quenching_trough',
  name: 'Blacksmith Quenching Trough',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'quenching', 'trough', 'crafting', 'workshop', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the quenching bath for dipping heated blades, ingots, or steam VFX',
    top_stack: 'Top center of the hinged lid for resting tools or small workshop props when closed',
    slot_1: 'Lower timber utility shelf for storing coal buckets, ingots, or spare tongs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak_iron',
      options: ['aged_oak_iron', 'cast_iron_forge', 'dwarven_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.82,
      max: 1.42,
      step: 0.05
    },
    hasForgeTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Blacksmith Quenching Trough',
      values: { colorway: 'aged_oak_iron', accentColor: '', troughWidth: 1.12, hasForgeTools: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apprentice Trough',
      values: { colorway: 'cast_iron_forge', accentColor: '', troughWidth: 0.82, hasForgeTools: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Master Forge Trough',
      values: { colorway: 'dwarven_bronze', accentColor: '', troughWidth: 1.42, hasForgeTools: true, openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Red-Hot Night Quench',
      values: { colorway: 'aged_oak_iron', accentColor: '#FF5E1A', troughWidth: 1.15, hasForgeTools: true, openAmount: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Covered Cast-Iron Vat',
      values: { colorway: 'cast_iron_forge', accentColor: '#00E5FF', troughWidth: 1.25, hasForgeTools: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_stone_forge',
    'heavy_iron_anvil',
    'forging_hammer_rack',
    'charcoal_fuel_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeDiamondBlade, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak_iron', 'cast_iron_forge', 'dwarven_bronze'], 'aged_oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughWidth = clamp(options.troughWidth, 0.82, 1.42, 1.12);
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughWidth, hasForgeTools, openAmount, nightMode, scale: scaleVal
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
    aged_oak_iron:   { wood: '#8C5B34', woodDark: '#5E3A1F', iron: '#3A414A', brass: '#D4A24C', steel: '#A8B4C2', liquid: '#1F5C6E', ripple: '#7CC6D9', ember: '#FF6A1A', valve: '#C93B4B' },
    cast_iron_forge: { wood: '#4A4E57', woodDark: '#31363E', iron: '#2A2F37', brass: '#B68B46', steel: '#B8C4D0', liquid: '#263834', ripple: '#6DA69A', ember: '#FF7B29', valve: '#D95338' },
    dwarven_bronze:  { wood: '#6E4226', woodDark: '#472815', iron: '#3E3632', brass: '#E2B14E', steel: '#C2CDD8', liquid: '#1E4E68', ripple: '#8AD0E6', ember: '#FF9E2C', valve: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const troughW = troughWidth * S;
  const troughD = 0.62 * S;
  const troughH = 0.44 * S;
  const legH = 0.30 * S;
  const rimY = legH + troughH;
  const wallThick = 0.068 * S;
  const cavityDepth = troughH * 0.78;
  const innerW = troughW - wallThick * 2;
  const innerD = troughD - wallThick * 2;
  const liquidY = rimY - 0.088 * S;
  const legSize = 0.082 * S;
  const legInsetX = troughW * 0.5 - 0.095 * S;
  const legInsetZ = troughD * 0.5 - 0.085 * S;
  const shelfY = 0.13 * S;
  const lidThick = 0.036 * S;
  const lidHingeZ = -troughD * 0.5;
  const spigotX = -troughW * 0.26;
  const spigotY = legH + 0.092 * S;
  const spigotZ = troughD * 0.5;

  const L = strictLayout({
    S, troughW, troughD, troughH, legH, rimY, wallThick, cavityDepth,
    innerW, innerD, liquidY, legSize, legInsetX, legInsetZ, shelfY,
    lidThick, lidHingeZ, spigotX, spigotY, spigotZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_trough_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_trough_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_trough_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_trough_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.44, metalness: 0.08
  });
  const matLiquid = makeMat('mat_trough_liquid', 'glass_clear', {
    color: pal.liquid, roughness: 0.10, metalness: 0.28, clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.24 : 0.04,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.04,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });
  const matRipple = makeMat('mat_trough_ripple', 'primary_surface', {
    color: pal.ripple, roughness: 0.14, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.32 : 0.05,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.05,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_trough_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.18,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_trough_wood) matByName.mat_trough_wood.color.set(p.wood);
    if (matByName.mat_trough_wood_dark) matByName.mat_trough_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_steel) matByName.mat_trough_steel.color.set(p.steel);
    if (matByName.mat_trough_valve) matByName.mat_trough_valve.color.set(p.valve);
    if (matByName.mat_trough_liquid) {
      matByName.mat_trough_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_trough_liquid, eHex, 0.04);
      setNightEmissive(matByName.mat_trough_liquid, eHex, 0.24);
    }
    if (matByName.mat_trough_ripple) {
      matByName.mat_trough_ripple.color.set(p.ripple);
      setDayEmissive(matByName.mat_trough_ripple, eHex, 0.05);
      setNightEmissive(matByName.mat_trough_ripple, eHex, 0.32);
    }
    if (matByName.mat_trough_ember) {
      matByName.mat_trough_ember.color.set(eHex);
      setDayEmissive(matByName.mat_trough_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_trough_ember, eHex, 1.55);
    }
  });

  // 1. Trestle Stand: 4 Timber Legs, Iron Foot Shoes, Stretchers & Lower Shelf
  const footShoeH = 0.042 * S;
  const legGeo = makeRoundedBox(L.legSize, L.legH + 0.022 * S, L.legSize, 0.012 * S, { segments: 2, smoothness: smoothVal, taper: 0.92 });
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSize + 0.014 * S, footShoeH, L.legSize + 0.014 * S, 0.010 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * L.legInsetX;
      const lz = sz * L.legInsetZ;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const leg = makeMesh(`trough_leg_${tag}`, legGeo, matWoodDark);
      leg.position.set(lx, L.legH * 0.5 + 0.010 * S, lz);
      animGroup.add(leg);

      const shoe = makeMesh(`trough_shoe_${tag}`, shoeGeo, matIron);
      shoe.position.set(lx, footShoeH * 0.5, lz);
      animGroup.add(shoe);

      makeStrutBetween(
        `trough_brace_${tag}`,
        [lx, L.shelfY + 0.018 * S, lz],
        [lx - sx * 0.14 * S, L.legH + 0.015 * S, lz - sz * 0.04 * S],
        0.014 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  legGeo.dispose();
  shoeGeo.dispose();

  const longStretcherGeo = makeRoundedBox(L.legInsetX * 2 - L.legSize * 0.4, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const [sIdx, sz] of [[1, L.legInsetZ], [2, -L.legInsetZ]]) {
    const rail = makeMesh(`trough_stretcher_long_${sIdx}`, longStretcherGeo, matWoodDark);
    rail.position.set(0, L.shelfY - 0.020 * S, sz);
    animGroup.add(rail);
  }
  longStretcherGeo.dispose();

  const sideStretcherGeo = makeRoundedBox(0.046 * S, 0.046 * S, L.legInsetZ * 2 - L.legSize * 0.4, 0.008 * S, 1, 2.6);
  for (const [sIdx, sx] of [[1, L.legInsetX], [2, -L.legInsetX]]) {
    const rail = makeMesh(`trough_stretcher_side_${sIdx}`, sideStretcherGeo, matWoodDark);
    rail.position.set(sx, L.shelfY - 0.020 * S, 0);
    animGroup.add(rail);
  }
  sideStretcherGeo.dispose();

  const plankW = L.legInsetX * 2 - 0.02 * S;
  const plankD = (L.legInsetZ * 2 - 0.06 * S) / 3 - 0.012 * S;
  const shelfPlankGeo = makeRoundedBox(plankW, 0.024 * S, plankD, 0.006 * S, 1, 2.4);
  for (let i = -1; i <= 1; i++) {
    const plank = makeMesh(`trough_shelf_plank_${i + 2}`, shelfPlankGeo, matWood);
    plank.position.set(0, L.shelfY + 0.008 * S, i * (plankD + 0.014 * S));
    animGroup.add(plank);
  }
  shelfPlankGeo.dispose();

  // 2. Hollow Quenching Basin & Glossy Quench Bath
  const basinGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matWood));
  basinMesh.position.set(0, L.legH + L.troughH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const liquidGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.026 * S, L.innerD - 0.008 * S, 0.006 * S, 1, 2.2);
  const liquidMesh = markNamedPart(makeMesh('trough_liquid', liquidGeo, matLiquid, false));
  liquidMesh.position.set(0, L.liquidY, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  for (const [rIdx, rRad, rTube] of [[1, 0.075 * S, 0.0055 * S], [2, 0.135 * S, 0.0042 * S]]) {
    const ripGeo = new THREE.TorusGeometry(rRad, rTube, 6, 18);
    ripGeo.scale(1.15, 0.85, 0.35);
    const rip = makeMesh(`trough_ripple_${rIdx}`, ripGeo, matRipple, false);
    rip.rotation.x = Math.PI * 0.5;
    rip.position.set(0.06 * S, L.liquidY + 0.013 * S, 0.02 * S);
    animGroup.add(rip);
    ripGeo.dispose();
  }

  // 3. Forged Iron Binding Hoops, Corner Brackets, Rivets & Carrying Rings
  const bandH = 0.044 * S;
  const bandThick = 0.014 * S;
  const bandFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + bandThick * 2, bandH, bandThick, 0.005 * S, 1, 2.8));
  const bandSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandThick, bandH, L.troughD - 0.012 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const [bIdx, by] of [[1, L.legH + 0.095 * S], [2, L.rimY - 0.075 * S]]) {
    for (const sz of [-1, 1]) {
      const bandFB = makeMesh(`trough_band_fb_${bIdx}_${sz > 0 ? 'f' : 'b'}`, bandFrontGeo, matIron);
      bandFB.position.set(0, by, sz * (L.troughD * 0.5 + bandThick * 0.5 - 0.002 * S));
      animGroup.add(bandFB);

      for (const rx of [-0.36, -0.14, 0.14, 0.36]) {
        const riv = makeMesh(`trough_rivet_${bIdx}_${sz > 0 ? 'f' : 'b'}_${Math.round((rx + 1) * 10)}`, rivetGeo, matBrass);
        riv.position.set(rx * L.troughW, by, sz * (L.troughD * 0.5 + bandThick + 0.002 * S));
        animGroup.add(riv);
      }
    }
    for (const sx of [-1, 1]) {
      const bandLR = makeMesh(`trough_band_lr_${bIdx}_${sx > 0 ? 'l' : 'r'}`, bandSideGeo, matIron);
      bandLR.position.set(sx * (L.troughW * 0.5 + bandThick * 0.5 - 0.002 * S), by, 0);
      animGroup.add(bandLR);
    }
  }
  bandFrontGeo.dispose();
  bandSideGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.troughH + 0.014 * S, 0.054 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`trough_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      cb.position.set(sx * (L.troughW * 0.5 - 0.008 * S), L.legH + L.troughH * 0.5, sz * (L.troughD * 0.5 - 0.008 * S));
      animGroup.add(cb);

      const cRiv = makeMesh(`trough_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      cRiv.position.set(sx * (L.troughW * 0.5 + 0.012 * S), L.rimY - 0.036 * S, sz * (L.troughD * 0.5 + 0.018 * S));
      animGroup.add(cRiv);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const hp = makeMesh(`trough_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matBrass);
    hp.position.set(sx * (L.troughW * 0.5 + 0.008 * S), L.legH + L.troughH * 0.52, 0);
    animGroup.add(hp);

    const hr = makeMesh(`trough_handle_ring_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron);
    hr.rotation.y = Math.PI * 0.5;
    hr.position.set(sx * (L.troughW * 0.5 + 0.022 * S), L.legH + L.troughH * 0.46, 0);
    animGroup.add(hr);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // Front Guild Emblem Decal
  const matGuildDecal = makeCanvasDecal('mat_trough_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E2014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.42);
    ctx2d.lineTo(w * 0.70, h * 0.42);
    ctx2d.lineTo(w * 0.62, h * 0.58);
    ctx2d.lineTo(w * 0.38, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUENCH', w * 0.5, h * 0.76, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('trough_guild_crest', basinMesh, matGuildDecal, [0.24 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0.06 * S, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Front-Right Brass Drain Spigot, Valve Lever (lever_pivot) & Drip Catch-Pail
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const flangeMesh = makeMesh('trough_drain_flange', flangeGeo, matBrass);
  flangeMesh.rotation.x = Math.PI * 0.5;
  flangeMesh.position.set(L.spigotX, L.spigotY, L.spigotZ - 0.004 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [[0, 0, -0.01 * S], [0, 0, 0.075 * S], [0, -0.015 * S, 0.112 * S], [0, -0.055 * S, 0.122 * S]],
    [0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S],
    12, 10, { capEnds: true }
  );
  const spoutMesh = markNamedPart(makeMesh('trough_drain_spout', spoutGeo, matBrass));
  spoutMesh.position.set(L.spigotX, L.spigotY, L.spigotZ);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.spigotX, L.spigotY + 0.024 * S, L.spigotZ + 0.052 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0] });
  const valveStemGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const valveStem = makeMesh('trough_valve_stem', valveStemGeo, matIron);
  valveStem.position.set(0, 0.008 * S, 0);
  leverOffset.add(valveStem);
  valveStemGeo.dispose();

  const valveGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const valveGrip = makeMesh('trough_valve_grip', valveGripGeo, matValve);
  valveGrip.position.set(0.026 * S, 0.024 * S, 0);
  leverOffset.add(valveGrip);
  valveGripGeo.dispose();

  // Drip catch-pail seated cleanly on lower shelf under spout
  const pailH = 0.155 * S;
  const rPailBot = 0.068 * S;
  const rPailTop = 0.088 * S;
  const pailGeo = makeLatheProfile([
    [0, 0], [rPailBot, 0], [rPailTop, pailH], [rPailTop - 0.012 * S, pailH],
    [rPailBot - 0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const pailMesh = markNamedPart(makeMesh('trough_drip_pail', pailGeo, matWoodDark));
  pailMesh.position.set(L.spigotX, L.shelfY + 0.018 * S, L.legInsetZ - 0.015 * S);
  animGroup.add(pailMesh);
  pailGeo.dispose();

  const pailHoopGeo = new THREE.TorusGeometry(rPailTop - 0.004 * S, 0.006 * S, 6, 16);
  const pailHoop = makeMesh('trough_pail_hoop', pailHoopGeo, matIron);
  pailHoop.rotation.x = Math.PI * 0.5;
  pailHoop.position.set(L.spigotX, L.shelfY + 0.018 * S + pailH * 0.78, L.legInsetZ - 0.015 * S);
  animGroup.add(pailHoop);
  pailHoopGeo.dispose();

  // 5. Hinged Planked Splash Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (100 * Math.PI / 180), 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.troughW + 0.020 * S, L.lidThick, L.troughD + 0.020 * S, 0.010 * S, { segments: 2, smoothness: smoothVal });
  const lidSlab = markNamedPart(makeMesh('trough_lid', lidSlabGeo, matWood));
  lidSlab.position.set(0, L.lidThick * 0.5, L.troughD * 0.5);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  const battenGeo = makeRoundedBox(L.troughW - 0.06 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.4);
  for (const [bi, bz] of [[1, 0.14], [2, 0.50], [3, 0.86]]) {
    const batten = makeMesh(`trough_lid_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(0, L.lidThick + 0.005 * S, bz * L.troughD);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.026 * S, L.troughD * 0.84], [0, L.troughD * 0.90], [-0.026 * S, L.troughD * 0.84]],
    0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.082 * S, 10);

  for (const [hIdx, hx] of [[1, -L.troughW * 0.30], [2, L.troughW * 0.30]]) {
    const strap = makeMesh(`trough_lid_strap_${hIdx}`, strapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.016 * S, 0.015 * S);
    lidOffset.add(strap);

    const knuckle = makeMesh(`trough_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.rimY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  strapGeo.dispose();
  knuckleGeo.dispose();

  const pullGeo = makeTaperedTube(
    [[-0.075 * S, 0, 0], [-0.065 * S, 0.042 * S, 0.012 * S], [0.065 * S, 0.042 * S, 0.012 * S], [0.075 * S, 0, 0]],
    0.011 * S, 12, 8, { capEnds: true }
  );
  const pullHandle = makeMesh('trough_lid_pull', pullGeo, matBrass);
  pullHandle.position.set(0, L.lidThick + 0.004 * S, L.troughD - 0.045 * S);
  lidOffset.add(pullHandle);
  pullGeo.dispose();

  // 6. Structure Knob: Forge Tools (Hot Quenching Blade, Quench Rest, Side Rack + Tongs + Hammer)
  if (hasForgeTools) {
    const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, L.innerD + 0.028 * S, 0.005 * S, 1, 2.6));
    for (const [ri, rx] of [[1, -L.innerW * 0.24], [2, L.innerW * 0.24]]) {
      const restBar = makeMesh(`trough_quench_rest_${ri}`, restBarGeo, matIron);
      restBar.position.set(rx, L.rimY - 0.046 * S, 0);
      animGroup.add(restBar);
    }
    restBarGeo.dispose();

    // Glowing Red-Hot Forged Blade resting below rim (zero lid clipping when closed)
    const bladeGroup = makeGroup('quench_hot_blade');
    const bladeLen = Math.min(L.innerW * 0.56, 0.52 * S);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.046 * S, 0.056 * S, 0.012 * S, 0.22));
    const bladeMesh = makeMesh('quench_blade_steel', bladeGeo, matEmber, false);
    bladeMesh.rotation.z = Math.PI * 0.5;
    bladeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.145 * S, 0.005 * S, 1, 2.6));
    const guardMesh = makeMesh('quench_blade_guard', guardGeo, matIron);
    guardMesh.position.set(0.010 * S, 0, 0);
    bladeGroup.add(guardMesh);
    guardGeo.dispose();

    const tangGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const tangMesh = makeMesh('quench_blade_tang', tangGeo, matSteel);
    tangMesh.position.set(0.082 * S, 0, 0);
    bladeGroup.add(tangMesh);
    tangGeo.dispose();

    bladeGroup.position.set(L.innerW * 0.14, L.liquidY + 0.022 * S, 0.015 * S);
    bladeGroup.rotation.set(0.08, 0.14, 0.16);
    animGroup.add(markNamedPart(bladeGroup));

    // Partially submerged glowing heated ingot on left side of bath
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.038 * S, 0.068 * S, 0.008 * S, { segments: 1, smoothness: 2.5, taper: 0.84 }));
    const ingotMesh = makeMesh('quench_ember_ingot', ingotGeo, matEmber, false);
    ingotMesh.position.set(-L.innerW * 0.22, L.liquidY + 0.004 * S, -0.04 * S);
    ingotMesh.rotation.y = -0.28;
    animGroup.add(ingotMesh);
    ingotGeo.dispose();

    // Left-Side (+X) Forged Tool Rack with Hanging Blacksmith Tongs & Hammer
    const rackX = L.troughW * 0.5 + 0.028 * S;
    const rackY = L.rimY - 0.12 * S;
    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, L.troughD * 0.68, 0.006 * S, 1, 2.6));
    const rackBar = markNamedPart(makeMesh('trough_tool_rack', rackBarGeo, matIron));
    rackBar.position.set(rackX, rackY, 0);
    animGroup.add(rackBar);
    rackBarGeo.dispose();

    for (const [bi, bz] of [[1, -L.troughD * 0.24], [2, L.troughD * 0.24]]) {
      makeStrutBetween(
        `trough_rack_mount_${bi}`,
        [L.troughW * 0.5 - 0.012 * S, rackY, bz],
        [rackX, rackY, bz],
        0.010 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Hanging Blacksmith Tongs (at z = +0.11 * S)
    const tongsGroup = makeGroup('trough_hanging_tongs');
    const reinGeo = makeTaperedTube([[0, 0.04 * S, 0], [0, -0.18 * S, -0.018 * S], [0, -0.34 * S, -0.028 * S]], 0.008 * S, 10, 8, { capEnds: true });
    for (const [ti, sgn] of [[1, 1], [2, -1]]) {
      const rein = makeMesh(`tongs_rein_${ti}`, reinGeo, matIron);
      rein.rotation.x = sgn * 0.09;
      tongsGroup.add(rein);
    }
    reinGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.075 * S, 0.036 * S, 0.005 * S, 1, 2.4));
    const jawMesh = makeMesh('tongs_jaw', jawGeo, matSteel);
    jawMesh.position.set(0, 0.048 * S, 0);
    tongsGroup.add(jawMesh);
    jawGeo.dispose();

    tongsGroup.position.set(rackX + 0.020 * S, rackY - 0.018 * S, 0.11 * S);
    animGroup.add(markNamedPart(tongsGroup));

    // Hanging Forging Hammer (at z = -0.11 * S)
    const hammerGroup = makeGroup('trough_hanging_hammer');
    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.050 * S, 0.115 * S, 0.008 * S, 1, 2.8));
    const hHead = makeMesh('hammer_head', hHeadGeo, matIron);
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    const hShaftGeo = makeRoundedBox(0.022 * S, 0.30 * S, 0.026 * S, 0.006 * S, { segments: 1, smoothness: 2.3, taper: 0.90 });
    const hShaft = makeMesh('hammer_shaft', hShaftGeo, matWood);
    hShaft.position.set(0, -0.15 * S, 0);
    hammerGroup.add(hShaft);
    hShaftGeo.dispose();

    hammerGroup.position.set(rackX + 0.022 * S, rackY - 0.008 * S, -0.11 * S);
    animGroup.add(markNamedPart(hammerGroup));
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.020 * S, L.troughD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.12 * S, L.shelfY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trough_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_trough_lid',
    type: 'box',
    parentNode: lidOffset,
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