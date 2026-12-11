// Asset: blacksmith_quenching_trough | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'crafting', 'trough', 'medieval', 'prop', 'quench'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside quench basin at liquid level for submerging hot blades or steam VFX',
    top_stack: 'Top center of closed lid for stacking smithing hammers, ingots, or small props',
    slot_1: 'Side forge tool rack anchor for hanging tongs, hammers, or quenching hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_water',
      options: ['oak_water', 'iron_oil', 'dwarven_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasSideToolRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Oak Water Quench Trough',
      values: { colorway: 'oak_water', accentColor: '', troughWidth: 1.10, hasSideToolRack: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Oil Tank',
      values: { colorway: 'iron_oil', accentColor: '', troughWidth: 0.85, hasSideToolRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Forge Vat',
      values: { colorway: 'dwarven_runic', accentColor: '', troughWidth: 1.40, hasSideToolRack: true, openAmount: 0.80, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Quench',
      values: { colorway: 'iron_oil', accentColor: '#FF5E1A', troughWidth: 1.15, hasSideToolRack: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Runic Basin',
      values: { colorway: 'dwarven_runic', accentColor: '#00E5FF', troughWidth: 1.25, hasSideToolRack: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_stone_forge',
    'heavy_iron_anvil',
    'forged_smithing_hammer',
    'glowing_steel_ingot_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_water', 'iron_oil', 'dwarven_runic'], 'oak_water');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughWidth = clamp(options.troughWidth, 0.85, 1.45, 1.10);
  const hasSideToolRack = options.hasSideToolRack !== undefined ? Boolean(options.hasSideToolRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughWidth, hasSideToolRack, openAmount, nightMode, scale: scaleVal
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
    oak_water: {
      wood: '#8F5E36', darkWood: '#633E22', iron: '#3A414A', brass: '#D4A24C',
      liquid: '#2A6F8E', ember: '#FF6B1A', leather: '#5A3A22', steel: '#B4C0CC'
    },
    iron_oil: {
      wood: '#5A4434', darkWood: '#3D2E24', iron: '#333942', brass: '#C68F3C',
      liquid: '#3B2C1E', ember: '#FF5E1A', leather: '#472D1C', steel: '#9AA6B4'
    },
    dwarven_runic: {
      wood: '#6E4C36', darkWood: '#4B3224', iron: '#434C59', brass: '#E2B44F',
      liquid: '#1F5E78', ember: '#00E5FF', leather: '#5C3B28', steel: '#C2CEDB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_water;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const troughW = troughWidth * S;
  const troughH = 0.44 * S;
  const troughD = 0.56 * S;
  const legH = 0.32 * S;
  const wallThick = 0.056 * S;
  const cavityDepth = troughH * 0.78;
  const innerW = troughW - wallThick * 2 - 0.008 * S;
  const innerD = troughD - wallThick * 2 - 0.008 * S;
  const liquidY = legH + troughH - 0.075 * S;
  const lidThick = 0.042 * S;
  const lidHingeY = legH + troughH;
  const lidHingeZ = -troughD * 0.5;
  const legSpanX = troughW * 0.38;
  const legSpreadZ = troughD * 0.38;
  const L = strictLayout({
    S, troughW, troughH, troughD, legH, wallThick, cavityDepth,
    innerW, innerD, liquidY, lidThick, lidHingeY, lidHingeZ,
    legSpanX, legSpreadZ, hasSideToolRack
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_trough_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_trough_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_trough_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_trough_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matLiquid = makeMat('mat_quench_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.12, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.10
  });
  const matEmber = makeMat('mat_hot_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_water;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_trough_wood) matByName.mat_trough_wood.color.set(p.wood);
    if (matByName.mat_trough_dark_wood) matByName.mat_trough_dark_wood.color.set(p.darkWood);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_steel) matByName.mat_trough_steel.color.set(p.steel);
    if (matByName.mat_trough_leather) matByName.mat_trough_leather.color.set(p.leather);
    if (matByName.mat_quench_liquid) matByName.mat_quench_liquid.color.set(p.liquid);
    if (matByName.mat_hot_ember) {
      matByName.mat_hot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hot_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hot_ember, eHex, 1.45);
    }
  });

  // 1. Trestle Stand & Timber Legs
  const footShoeH = 0.045 * S;
  const legGeo = makeRoundedBox(0.088 * S, L.legH + 0.022 * S, 0.088 * S, 0.012 * S, 2, smooth, 0.90);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, footShoeH, 0.104 * S, 0.012 * S, 1, 2.8));
  const sideBeamGeo = makeRoundedBox(0.072 * S, 0.068 * S, L.troughD * 0.86, 0.010 * S, 2, smooth);
  const pegGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xLeg = sx * L.legSpanX;
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const zLeg = sz * L.legSpreadZ;
      const leg = makeMesh(`trough_leg_${sideTag}_${zTag}`, legGeo, matDarkWood);
      leg.position.set(xLeg, (L.legH + 0.022 * S) * 0.5, zLeg);
      animGroup.add(leg);

      const shoe = makeMesh(`trough_foot_shoe_${sideTag}_${zTag}`, footShoeGeo, matIron);
      shoe.position.set(xLeg, footShoeH * 0.5, zLeg);
      animGroup.add(shoe);
    }

    const sideBeam = makeMesh(`trough_side_rail_${sideTag}`, sideBeamGeo, matDarkWood);
    sideBeam.position.set(xLeg, L.legH * 0.42, 0);
    animGroup.add(sideBeam);

    const peg = makeMesh(`trough_stretcher_peg_${sideTag}`, pegGeo, matBrass);
    peg.position.set(xLeg + sx * 0.052 * S, L.legH * 0.42, 0);
    animGroup.add(peg);

    makeStrutBetween(
      `trough_knee_brace_${sideTag}`,
      [xLeg - sx * 0.02 * S, L.legH * 0.44, 0],
      [xLeg - sx * 0.18 * S, L.legH + 0.015 * S, 0],
      0.024 * S,
      matDarkWood,
      { embed: 0.016 * S, parent: animGroup }
    );
  }
  legGeo.dispose(); footShoeGeo.dispose(); sideBeamGeo.dispose(); pegGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.legSpanX * 2 + 0.07 * S, 0.064 * S, 0.076 * S, 0.010 * S, 2, smooth);
  const stretcher = markNamedPart(makeMesh('trough_stretcher', stretcherGeo, matDarkWood));
  stretcher.position.set(0, L.legH * 0.42, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // 2. Hollow Trough Basin
  const basinGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matWood));
  basinMesh.position.set(0, L.legH + L.troughH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 3. Forged Iron Bands, Corner Brackets & Rivets
  const bandH = 0.044 * S;
  const bandThick = 0.014 * S;
  const bandYList = [L.legH + L.troughH * 0.24, L.legH + L.troughH * 0.80];
  const fbBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + bandThick * 2, bandH, bandThick, 0.005 * S, 1, 2.8));
  const lrBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandThick, bandH, L.troughD - 0.004 * S, 0.005 * S, 1, 2.8));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.troughH + 0.008 * S, 0.054 * S, 0.010 * S, 1, 2.8));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [bIdx, by] of bandYList.entries()) {
    for (const sz of [-1, 1]) {
      const fbBand = makeMesh(`trough_band_fb_${bIdx}_${sz > 0 ? 'f' : 'b'}`, fbBandGeo, matIron);
      fbBand.position.set(0, by, sz * (L.troughD * 0.5 + bandThick * 0.5 - 0.002 * S));
      animGroup.add(fbBand);

      for (const rx of [-0.36, -0.14, 0.14, 0.36]) {
        const riv = makeMesh(`trough_rivet_fb_${bIdx}_${sz > 0 ? 'f' : 'b'}_${Math.round((rx + 1) * 10)}`, rivetGeo, matBrass);
        riv.position.set(rx * L.troughW, by, sz * (L.troughD * 0.5 + bandThick + 0.001 * S));
        animGroup.add(riv);
      }
    }
    for (const sx of [-1, 1]) {
      const lrBand = makeMesh(`trough_band_lr_${bIdx}_${sx > 0 ? 'l' : 'r'}`, lrBandGeo, matIron);
      lrBand.position.set(sx * (L.troughW * 0.5 + bandThick * 0.5 - 0.002 * S), by, 0);
      animGroup.add(lrBand);
    }
  }

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cBr = makeMesh(`trough_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      cBr.position.set(sx * (L.troughW * 0.5 - 0.014 * S), L.legH + L.troughH * 0.5, sz * (L.troughD * 0.5 - 0.014 * S));
      animGroup.add(cBr);
    }
  }
  fbBandGeo.dispose(); lrBandGeo.dispose(); cornerBracketGeo.dispose(); rivetGeo.dispose();

  // 4. Front Brass Drain Spigot & Valve Wheel + Front Forge Crest Decal
  const spigotFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.020 * S, 0.022 * S],
    [0.020 * S, 0.072 * S], [0.026 * S, 0.078 * S], [0.024 * S, 0.092 * S], [0, 0.092 * S]
  ], 14));
  const spigot = markNamedPart(makeMesh('trough_drain_spigot', spigotFlangeGeo, matBrass));
  spigot.rotation.x = Math.PI * 0.5;
  spigot.position.set(L.troughW * 0.28, L.legH + L.troughH * 0.24, L.troughD * 0.5 + 0.004 * S);
  animGroup.add(spigot);
  spigotFlangeGeo.dispose();

  const valveWheel = makeMesh('trough_valve_wheel', new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, 14), matIron);
  valveWheel.rotation.x = Math.PI * 0.5;
  valveWheel.position.set(L.troughW * 0.28, L.legH + L.troughH * 0.24 + 0.034 * S, L.troughD * 0.5 + 0.056 * S);
  animGroup.add(valveWheel);

  makeStrutBetween(
    'trough_valve_stem',
    [L.troughW * 0.28, L.legH + L.troughH * 0.24, L.troughD * 0.5 + 0.056 * S],
    [L.troughW * 0.28, L.legH + L.troughH * 0.24 + 0.034 * S, L.troughD * 0.5 + 0.056 * S],
    0.008 * S,
    matBrass,
    { embed: 0.008 * S, parent: animGroup }
  );

  const matCrestDecal = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.44);
    ctx2d.lineTo(w * 0.76, h * 0.44);
    ctx2d.lineTo(w * 0.68, h * 0.60);
    ctx2d.lineTo(w * 0.34, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUENCH', w * 0.5, h * 0.28, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('trough_front_crest', basinMesh, matCrestDecal, [0.24 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Overflow Spout & Hinge Knuckles (Back-3/4 Polish)
  const rearSpoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.046 * S, 0.058 * S, 0.008 * S, 1, 2.8));
  const rearSpout = makeMesh('trough_rear_overflow', rearSpoutGeo, matIron);
  rearSpout.position.set(0, L.legH + L.troughH * 0.78, -L.troughD * 0.5 - 0.022 * S);
  animGroup.add(rearSpout);
  rearSpoutGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.036 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`trough_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(sx * L.troughW * 0.32, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Interior Quench Liquid, Grate & Glowing Steel Billet
  const liquidGeo = makeRoundedBox(L.innerW, 0.036 * S, L.innerD, 0.008 * S, 1, 2.4);
  const liquidMesh = markNamedPart(makeMesh('trough_quench_liquid', liquidGeo, matLiquid, false));
  liquidMesh.position.set(0, L.liquidY - 0.018 * S, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const grateBarGeo = makeRoundedBox(L.innerW - 0.02 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (const [gIdx, gz] of [[-0.12, -0.12], [0, 0], [1, 0.12]].entries()) {
    const bar = makeMesh(`trough_grate_bar_${gIdx}`, grateBarGeo, matIron, false);
    bar.position.set(0, L.liquidY - 0.002 * S, gz[1] * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const billetGeo = makeRoundedBox(0.32 * S, 0.034 * S, 0.068 * S, 0.009 * S, 2, 2.2);
  const billetMesh = markNamedPart(makeMesh('trough_hot_billet', billetGeo, matEmber, false));
  billetMesh.position.set(-0.04 * S, L.liquidY + 0.014 * S, 0.02 * S);
  billetMesh.rotation.set(0.03, 0.22 + (rand() - 0.5) * 0.08, -0.04);
  animGroup.add(billetMesh);
  billetGeo.dispose();

  const rippleMesh = makeMesh('trough_thermal_ripple', new THREE.TorusGeometry(0.115 * S, 0.008 * S, 6, 18), matEmber, false);
  rippleMesh.rotation.x = Math.PI * 0.5;
  rippleMesh.scale.set(1.45, 0.72, 0.35);
  rippleMesh.position.set(-0.04 * S, L.liquidY + 0.004 * S, 0.02 * S);
  animGroup.add(rippleMesh);

  // 7. Hinged Snuffing Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.troughW + 0.024 * S, L.lidThick, L.troughD + 0.024 * S, 0.012 * S, 2, smooth);
  const lidMesh = markNamedPart(makeMesh('trough_lid', lidSlabGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.troughD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, L.troughD + 0.032 * S, 0.005 * S, 1, 2.8));
  const lidRivGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`lid_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matIron);
    strap.position.set(sx * L.troughW * 0.32, L.lidThick + 0.006 * S, L.troughD * 0.5);
    lidOffset.add(strap);

    for (const rz of [0.16, 0.50, 0.84]) {
      const lRiv = makeMesh(`lid_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(rz * 10)}`, lidRivGeo, matBrass);
      lRiv.position.set(sx * L.troughW * 0.32, L.lidThick + 0.014 * S, rz * L.troughD);
      lidOffset.add(lRiv);
    }
  }
  lidStrapGeo.dispose(); lidRivGeo.dispose();

  const handlePts = [
    [-0.085 * S, L.lidThick - 0.006 * S, L.troughD - 0.055 * S],
    [-0.072 * S, L.lidThick + 0.048 * S, L.troughD - 0.055 * S],
    [0, L.lidThick + 0.056 * S, L.troughD - 0.055 * S],
    [0.072 * S, L.lidThick + 0.048 * S, L.troughD - 0.055 * S],
    [0.085 * S, L.lidThick - 0.006 * S, L.troughD - 0.055 * S]
  ];
  const lidHandleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8);
  const lidHandle = markNamedPart(makeMesh('lid_handle', lidHandleGeo, matIron));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 8. Optional Side Tool Rack, Blacksmith Tongs & Forged Blade Cradle
  if (L.hasSideToolRack) {
    const rackXLeft = L.troughW * 0.5 + 0.032 * S;
    const rackHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    for (const sz of [-1, 1]) {
      const hook = makeMesh(`tongs_rack_hook_${sz > 0 ? 'f' : 'b'}`, rackHookGeo, matIron);
      hook.position.set(L.troughW * 0.5 + 0.018 * S, L.legH + L.troughH * 0.72, sz * 0.11 * S);
      animGroup.add(hook);
    }

    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.28 * S, 0.005 * S, 1, 2.6));
    const rackBar = markNamedPart(makeMesh('side_tool_rack_bar', rackBarGeo, matIron));
    rackBar.position.set(rackXLeft + 0.012 * S, L.legH + L.troughH * 0.72, 0);
    animGroup.add(rackBar);
    rackBarGeo.dispose();

    const tongsTopY = L.legH + L.troughH * 0.72;
    for (const sz of [-1, 1]) {
      const reinPts = [
        [rackXLeft + 0.024 * S, tongsTopY + 0.035 * S, sz * 0.022 * S],
        [rackXLeft + 0.024 * S, tongsTopY - 0.020 * S, -sz * 0.006 * S],
        [rackXLeft + 0.028 * S, tongsTopY - 0.20 * S, sz * 0.028 * S],
        [rackXLeft + 0.028 * S, tongsTopY - 0.42 * S, sz * 0.036 * S]
      ];
      const reinGeo = makeTaperedTube(reinPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.011 * S], 10, 7);
      const rein = makeMesh(`tongs_rein_${sz > 0 ? 'f' : 'b'}`, reinGeo, matIron);
      animGroup.add(rein);
      reinGeo.dispose();
    }
    const tongsPin = makeMesh('tongs_pivot_pin', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    tongsPin.position.set(rackXLeft + 0.026 * S, tongsTopY - 0.018 * S, 0);
    animGroup.add(tongsPin);

    // Right side (-X): Forged Blade Cradle + Resting Broadsword
    const rackXRight = -L.troughW * 0.5 - 0.044 * S;
    const cradleY = L.legH + L.troughH * 0.62;
    for (const sz of [-1, 1]) {
      const arm = makeMesh(`blade_cradle_arm_${sz > 0 ? 'f' : 'b'}`, rackHookGeo, matIron);
      arm.position.set(-L.troughW * 0.5 - 0.022 * S, cradleY, sz * 0.14 * S);
      animGroup.add(arm);

      const lip = makeMesh(`blade_cradle_lip_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.018 * S, 0.046 * S, 0.026 * S, 0.005 * S, 1, 2.6), matIron);
      lip.position.set(rackXRight - 0.014 * S, cradleY + 0.016 * S, sz * 0.14 * S);
      animGroup.add(lip);
    }
    rackHookGeo.dispose();

    const bladeGeo = makeDiamondBlade(0.46 * S, 0.056 * S, 0.048 * S, 0.016 * S, 0.78);
    const bladeMesh = markNamedPart(makeMesh('quench_side_blade', bladeGeo, matSteel));
    bladeMesh.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    bladeMesh.position.set(rackXRight + 0.008 * S, cradleY + 0.028 * S, -0.14 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.12 * S, 0.028 * S, 0.006 * S, 1, 2.6));
    const guard = makeMesh('quench_blade_guard', guardGeo, matBrass);
    guard.position.set(rackXRight + 0.008 * S, cradleY + 0.028 * S, -0.14 * S);
    animGroup.add(guard);
    guardGeo.dispose();

    const gripGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.13 * S, 0.009 * S, 2, 2.2);
    const grip = makeMesh('quench_blade_grip', gripGeo, matLeather);
    grip.position.set(rackXRight + 0.008 * S, cradleY + 0.028 * S, -0.215 * S);
    animGroup.add(grip);
    gripGeo.dispose();

    const pommel = makeMesh('quench_blade_pommel', new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
    pommel.position.set(rackXRight + 0.008 * S, cradleY + 0.028 * S, -0.285 * S);
    animGroup.add(pommel);
  }

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.troughD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.troughW * 0.5 + 0.055 * S, L.legH + L.troughH * 0.65, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_trough_body',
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