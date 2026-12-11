// Asset: wooden_sea_chest | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_sea_chest',
  name: 'Wooden Sea Chest',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['maritime', 'nautical', 'sea', 'chest', 'wooden', 'harbor', 'prop', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow sea chest cavity for nautical loot or glowing tide relics',
    slot_1: 'Front-left interior slot for compass, chart scroll, or small harbor pickup',
    slot_2: 'Front-right interior slot for spyglass, bottled message, or small prop',
    top_stack: 'Top crown of vaulted lid for stacking lanterns, rope coils, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_teak',
      options: ['weathered_teak', 'salt_driftwood', 'captain_mahogany']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    bandCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasSeaLoot: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Teak Sea Chest',
      values: { colorway: 'weathered_teak', chestWidth: 0.94, bandCount: 2, hasSeaLoot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Strongbox',
      values: { colorway: 'salt_driftwood', chestWidth: 0.72, bandCount: 2, hasSeaLoot: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Captain Quarterdeck Coffer',
      values: { colorway: 'captain_mahogany', chestWidth: 1.20, bandCount: 3, hasSeaLoot: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Tide Chest',
      values: { colorway: 'salt_driftwood', chestWidth: 0.98, bandCount: 3, hasSeaLoot: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cargo Trunk',
      values: { colorway: 'weathered_teak', chestWidth: 1.12, bandCount: 3, hasSeaLoot: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_brass_lantern',
    'coiled_hemp_mooring_rope',
    'wooden_cargo_barrel',
    'nautical_glass_float_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_teak', 'salt_driftwood', 'captain_mahogany'], 'weathered_teak');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasSeaLoot = options.hasSeaLoot !== undefined ? Boolean(options.hasSeaLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, chestWidth, bandCount, hasSeaLoot, openAmount, nightMode, scale: scaleVal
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
    weathered_teak: {
      wood: '#8D5E38',
      woodDark: '#5B3A20',
      brass: '#D4A24C',
      iron: '#3A424D',
      rope: '#C4A574',
      velvet: '#1E3A52',
      gold: '#EBB844',
      glass: '#64D2C8',
      glow: '#00E5FF',
      ribbon: '#B83A3A'
    },
    salt_driftwood: {
      wood: '#887B6C',
      woodDark: '#595046',
      brass: '#B89B5E',
      iron: '#363E47',
      rope: '#D0BA94',
      velvet: '#23444D',
      gold: '#DFB352',
      glass: '#7CE8D8',
      glow: '#00E5FF',
      ribbon: '#2E6F8E'
    },
    captain_mahogany: {
      wood: '#6B3624',
      woodDark: '#421F14',
      brass: '#E0AE49',
      iron: '#2F343D',
      rope: '#BA9662',
      velvet: '#5C1E2A',
      gold: '#F5C443',
      glass: '#8FD3F4',
      glow: '#FF9E2C',
      ribbon: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_teak;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.56 * S;
  const skidH = 0.044 * S;
  const wallT = 0.052 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = skidH + baseH - cavityD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.135 * S;
  const archH = 0.115 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.0115 * S;
  const rRope = 0.013 * S;
  const rFloat = 0.064 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityD, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ,
    rRivet, rRope, rFloat, bandCount, hasSeaLoot
  });

  const matWood = makeMat('mat_sea_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_sea_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sea_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sea_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_sea_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matVelvet = makeMat('mat_sea_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_sea_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_sea_parchment', 'primary_surface', {
    color: '#EADAC0', roughness: 0.80, metalness: 0.0
  });
  const matRibbon = makeMat('mat_sea_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.72, metalness: 0.04
  });
  const matGlass = makeMat('mat_sea_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_sea_gem', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.15,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_teak;
    if (matByName.mat_sea_wood) matByName.mat_sea_wood.color.set(p.wood);
    if (matByName.mat_sea_wood_dark) matByName.mat_sea_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sea_brass) matByName.mat_sea_brass.color.set(p.brass);
    if (matByName.mat_sea_iron) matByName.mat_sea_iron.color.set(p.iron);
    if (matByName.mat_sea_rope) matByName.mat_sea_rope.color.set(p.rope);
    if (matByName.mat_sea_velvet) matByName.mat_sea_velvet.color.set(p.velvet);
    if (matByName.mat_sea_gold) matByName.mat_sea_gold.color.set(p.gold);
    if (matByName.mat_sea_ribbon) matByName.mat_sea_ribbon.color.set(p.ribbon);
    if (matByName.mat_sea_glass) matByName.mat_sea_glass.color.set(p.glass);
    if (matByName.mat_sea_gem) {
      matByName.mat_sea_gem.color.set(p.glow);
      setDayEmissive(matByName.mat_sea_gem, p.glow, 0.20);
      setNightEmissive(matByName.mat_sea_gem, p.glow, 1.45);
    }
  });

  // 1. Hollow Upward-Opening Chest Base & Deck Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.016 * S, L.innerD - 0.014 * S, 0.005 * S, 1, 2.4);
  const linerMesh = makeMesh('chest_inner_liner', linerGeo, matVelvet);
  linerMesh.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH, L.baseD + 0.036 * S, 0.010 * S, 2, 2.5));
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, L.skidH * 0.72, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.baseW * 0.5 - 0.082 * S);
    const skid = makeMesh(`chest_skid_${tag}`, skidGeo, matWoodDark);
    skid.position.set(skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`chest_skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(skidX, L.skidH * 0.44, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(cap);
    }
  }
  skidGeo.dispose();
  skidCapGeo.dispose();

  // 2. Horizontal Plank Seam Battens (Front, Back & Sides for 4-View Articulation)
  const fbPlankGeo = makeRoundedBox(L.baseW - 0.09 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const sidePlankGeo = makeRoundedBox(0.014 * S, 0.018 * S, L.baseD - 0.09 * S, 0.004 * S, 1, 2.5);
  for (const [pi, yFrac] of [[1, 0.34], [2, 0.67]]) {
    const py = L.skidH + L.baseH * yFrac;
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`chest_plank_seam_${sz > 0 ? 'f' : 'b'}_${pi}`, fbPlankGeo, matWoodDark);
      strip.position.set(0, py, sz * (L.baseD * 0.5 + 0.003 * S));
      animGroup.add(strip);
    }
    for (const sx of [-1, 1]) {
      const strip = makeMesh(`chest_plank_seam_${sx > 0 ? 'l' : 'r'}_${pi}`, sidePlankGeo, matWoodDark);
      strip.position.set(sx * (L.baseW * 0.5 + 0.003 * S), py, 0);
      animGroup.add(strip);
    }
  }
  fbPlankGeo.dispose();
  sidePlankGeo.dispose();

  // 3. Forged Corner Straps, Bottom Collar Trim & 1.5x Domed Brass Rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bottomRailFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, 0.032 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`chest_bottom_rail_${sz > 0 ? 'f' : 'b'}`, bottomRailFBGeo, matIron);
    rail.position.set(0, L.skidH + 0.022 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(rail);
  }
  bottomRailFBGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`chest_corner_${cTag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [ri, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivetF = makeMesh(`chest_rivet_fb_${cTag}_${ri}`, rivetGeo, matBrass);
        rivetF.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivetF);

        const rivetS = makeMesh(`chest_rivet_side_${cTag}_${ri}`, rivetGeo, matBrass);
        rivetS.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * ryFrac, sz * (L.baseD * 0.5 - 0.014 * S));
        animGroup.add(rivetS);
      }
    }
  }
  cornerPostGeo.dispose();

  // 4. Braided Hemp Rope Becket Side Handles (Left & Right)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.18 * S, 0.008 * S, 2, 2.4));
  const ferruleGeo = new THREE.CylinderGeometry(L.rRope * 1.38, L.rRope * 1.38, 0.022 * S, 10);
  ferruleGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.baseW * 0.5);
    const handleY = L.skidH + L.baseH * 0.58;

    const cleat = markNamedPart(makeMesh(`chest_rope_cleat_${tag}`, cleatGeo, matWoodDark));
    cleat.position.set(wallX + sx * 0.008 * S, handleY, 0);
    animGroup.add(cleat);

    for (const sz of [-1, 1]) {
      const fer = makeMesh(`chest_rope_ferrule_${tag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
      fer.position.set(wallX + sx * 0.024 * S, handleY, sz * 0.056 * S);
      animGroup.add(fer);
    }

    const ropePts = [
      [wallX + sx * 0.016 * S, handleY, -0.056 * S],
      [wallX + sx * 0.052 * S, handleY - 0.036 * S, -0.048 * S],
      [wallX + sx * 0.064 * S, handleY - 0.088 * S, 0],
      [wallX + sx * 0.052 * S, handleY - 0.036 * S, 0.048 * S],
      [wallX + sx * 0.016 * S, handleY, 0.056 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 16, 8, { profile: 'round' });
    const ropeMesh = makeMesh(`chest_rope_handle_${tag}`, ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  cleatGeo.dispose();
  ferruleGeo.dispose();

  // 5. Front Anchor-Shield Lock Escutcheon, Compass Jewel & Maritime Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.072 * S, 0.054 * S],
      [0.072 * S, 0.054 * S],
      [0.062 * S, -0.042 * S],
      [0.026 * S, -0.086 * S],
      [0, -0.102 * S],
      [-0.026 * S, -0.086 * S],
      [-0.062 * S, -0.042 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 16);
  const lockBezel = makeMesh('chest_lock_bezel', lockBezelGeo, matIron);
  lockBezel.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.023 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_sea_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#243442',
      primaryColor: '#D4A24C',
      accentColor: '#F5E6C4',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24, clipCircle: true });
  mountSurfaceDecal('chest_front_compass_crest', baseMesh, matCompassDecal, [0.155 * S, 0.155 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Band X Positions (Shared by Rear Hinges, Body Straps & Vaulted Lid Bands)
  const bandXs = L.bandCount === 3
    ? [-L.baseW * 0.34, 0, L.baseW * 0.34]
    : [-L.baseW * 0.31, L.baseW * 0.31];

  const rearHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.074 * S, 12);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);

  for (const [hi, bx] of bandXs.entries()) {
    const leaf = makeMesh(`chest_rear_hinge_leaf_${hi + 1}`, rearHingeLeafGeo, matBrass);
    leaf.position.set(bx, L.lidHingeY - 0.076 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(leaf);

    const knuckle = makeMesh(`chest_rear_hinge_knuckle_${hi + 1}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);

    const hRivet = makeMesh(`chest_rear_hinge_rivet_${hi + 1}`, rivetGeo, matIron);
    hRivet.position.set(bx, L.lidHingeY - 0.115 * S, L.lidHingeZ - 0.017 * S);
    animGroup.add(hRivet);
  }
  rearHingeLeafGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 7. Interior Nautical Treasure & Sea Gear (Structure Knob: hasSeaLoot)
  if (L.hasSeaLoot) {
    const hoardGeo = makeSmoothBlob(L.innerW * 0.24, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.15, scaleY: 0.36, scaleZ: 0.72, seed: 19
    });
    const hoardMesh = markNamedPart(makeMesh('chest_doubloon_mound', hoardGeo, matGold));
    hoardMesh.position.set(-L.innerW * 0.14, L.cavityFloorY + 0.055 * S, -L.innerD * 0.04);
    animGroup.add(hoardMesh);
    hoardGeo.dispose();

    // Watertight rolled nautical sea chart scrolls
    const scrollLen = Math.min(L.innerD * 0.68, 0.28 * S);
    const scrollGeo = makeLatheProfile([
      [0, -scrollLen * 0.5],
      [0.025 * S, -scrollLen * 0.5],
      [0.028 * S, -scrollLen * 0.32],
      [0.026 * S, 0],
      [0.028 * S, scrollLen * 0.32],
      [0.025 * S, scrollLen * 0.5],
      [0, scrollLen * 0.5]
    ], 12);
    scrollGeo.rotateX(Math.PI / 2);

    const tieGeo = new THREE.TorusGeometry(0.028 * S, 0.005 * S, 8, 14);
    for (const [si, sxOff, syOff, yaw] of [
      [1, -L.innerW * 0.24, 0.102 * S, 0.18 + (rand() - 0.5) * 0.08],
      [2, -L.innerW * 0.14, 0.128 * S, -0.14 + (rand() - 0.5) * 0.08]
    ]) {
      const scroll = makeMesh(`chest_sea_chart_${si}`, scrollGeo, matParchment);
      scroll.position.set(sxOff, L.cavityFloorY + syOff, 0.01 * S);
      scroll.rotation.set(0.06 * si, yaw, 0.05);
      animGroup.add(scroll);

      const tie = makeMesh(`chest_chart_tie_${si}`, tieGeo, matRibbon);
      tie.position.copy(scroll.position);
      tie.rotation.copy(scroll.rotation);
      animGroup.add(tie);
    }
    scrollGeo.dispose();
    tieGeo.dispose();

    // Netted Glass Harbor Fishing Float with Bioluminescent Core
    const floatPos = [L.innerW * 0.22, L.cavityFloorY + L.rFloat + 0.024 * S, -L.innerD * 0.06];
    const floatCoreGeo = new THREE.IcosahedronGeometry(L.rFloat * 0.46, 1);
    const floatCore = markNamedPart(makeMesh('chest_float_core', floatCoreGeo, matGem, false));
    floatCore.position.set(floatPos[0], floatPos[1], floatPos[2]);
    animGroup.add(floatCore);
    floatCoreGeo.dispose();

    const floatGlassGeo = new THREE.SphereGeometry(L.rFloat, 16, 12);
    const floatGlass = makeMesh('chest_glass_float', floatGlassGeo, matGlass, false);
    floatGlass.position.set(floatPos[0], floatPos[1], floatPos[2]);
    animGroup.add(floatGlass);
    floatGlassGeo.dispose();

    const netRingGeo = new THREE.TorusGeometry(L.rFloat + 0.006 * S, 0.0055 * S, 8, 16);
    for (const [ni, rx, ry] of [[1, Math.PI / 2, 0], [2, 0, Math.PI / 4], [3, 0, -Math.PI / 4]]) {
      const netRing = makeMesh(`chest_float_net_${ni}`, netRingGeo, matRope);
      netRing.position.set(floatPos[0], floatPos[1], floatPos[2]);
      netRing.rotation.set(rx, ry, 0);
      animGroup.add(netRing);
    }
    netRingGeo.dispose();

    // Collapsible Brass Maritime Spyglass
    const spyLen = Math.min(L.innerW * 0.38, 0.26 * S);
    const spyGeo = makeLatheProfile([
      [0, -spyLen * 0.5],
      [0.015 * S, -spyLen * 0.5],
      [0.016 * S, -spyLen * 0.16],
      [0.021 * S, -spyLen * 0.15],
      [0.022 * S, spyLen * 0.18],
      [0.028 * S, spyLen * 0.19],
      [0.030 * S, spyLen * 0.5],
      [0, spyLen * 0.5]
    ], 12);
    spyGeo.rotateZ(-Math.PI / 2);
    const spyglass = markNamedPart(makeMesh('chest_brass_spyglass', spyGeo, matBrass));
    spyglass.position.set(L.innerW * 0.12, L.cavityFloorY + 0.044 * S, L.innerD * 0.24);
    spyglass.rotation.set(0, -0.22, 0.08);
    animGroup.add(spyglass);
    spyGeo.dispose();
  }

  // 8. Hinged Hollow Vaulted Lid Assembly (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Lower Lip Molding (Clean Step Over Base Rim)
  const lidLipFBGeo = makeRoundedBox(L.baseW + 0.018 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const lip = makeMesh(`chest_lid_lip_${sz > 0 ? 'f' : 'b'}`, lidLipFBGeo, matWoodDark);
    lip.position.set(0, 0.014 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 + 0.002 * S));
    lidOffset.add(lip);
  }
  lidLipFBGeo.dispose();

  // Hollow Vaulted Brass Reinforcement Bands (2 or 3 via bandCount)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S,
    L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bi + 1}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_crown_rivet_${bi + 1}`, rivetGeo, matIron);
    topRivet.position.set(bx, L.lidH + L.archH + 0.015 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);

    for (const sz of [-1, 1]) {
      const bandRivet = makeMesh(`chest_lid_band_rivet_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      bandRivet.position.set(bx, L.lidH * 0.45, L.baseD * 0.5 + sz * (L.baseD * 0.5 + 0.016 * S));
      lidOffset.add(bandRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Top Crown Brass Ship Plaque (Top-Down Focal Detail, Clears Center Band When bandCount === 3)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.8));
  const plaqueXs = L.bandCount === 3 ? [-L.baseW * 0.17, L.baseW * 0.17] : [0];
  for (const [qi, qx] of plaqueXs.entries()) {
    const plaque = makeMesh(`chest_lid_plaque_${qi + 1}`, plaqueGeo, matBrass);
    plaque.position.set(qx, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(plaque);
  }
  plaqueGeo.dispose();

  // Front Hinged Brass Hasp Tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.098 * S, 0.024 * S, 0.008 * S, 2, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 9. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.08 * S, L.innerD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.08 * S, L.innerD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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