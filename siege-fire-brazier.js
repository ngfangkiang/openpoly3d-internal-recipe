// Asset: siege_fire_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal masonry plinth + 4-leg forged iron tripod-buttress frame + flared riveted fire cauldron + spark cage + blazing ember core.

export const meta = {
  id: 'siege_fire_brazier',
  name: 'Siege Fire Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'brazier', 'fire', 'torch', 'castle', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the fire bowl for ember, smoke, or flame VFX emitters',
    top_stack: 'Top crown above the brazier or spark cage for rising smoke or signal VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'imperial_bronze', 'obsidian_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    hasSparkCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFirewoodLogs: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Battlement Iron Brazier',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        brazierHeight: 1.35,
        hasSparkCage: true,
        hasFirewoodLogs: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Campfire Brazier',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        brazierHeight: 0.95,
        hasSparkCage: false,
        hasFirewoodLogs: true,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Citadel Beacon',
      values: {
        colorway: 'imperial_bronze',
        accentColor: '',
        brazierHeight: 1.85,
        hasSparkCage: true,
        hasFirewoodLogs: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Siege Watchfire',
      values: {
        colorway: 'obsidian_siege',
        accentColor: '#FF6B1A',
        brazierHeight: 1.45,
        hasSparkCage: true,
        hasFirewoodLogs: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Extinguished Bronze Cauldron',
      values: {
        colorway: 'imperial_bronze',
        accentColor: '#00E5FF',
        brazierHeight: 1.20,
        hasSparkCage: false,
        hasFirewoodLogs: false,
        nightMode: true,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'castle_wall_torch',
    'iron_fire_poker_rack',
    'siege_oil_cauldron',
    'stone_watchtower_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'imperial_bronze', 'obsidian_siege'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 0.95, 1.85, 1.35);
  const hasSparkCage = options.hasSparkCage !== undefined ? Boolean(options.hasSparkCage) : true;
  const hasFirewoodLogs = options.hasFirewoodLogs !== undefined ? Boolean(options.hasFirewoodLogs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    brazierHeight,
    hasSparkCage,
    hasFirewoodLogs,
    nightMode,
    scale: scaleVal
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
    forged_iron: {
      stone: '#767D88',
      iron: '#3B424D',
      trim: '#C99646',
      wood: '#4A3426',
      charcoal: '#262930',
      ember: '#FF6A1A',
      flame: '#FF9E2C'
    },
    imperial_bronze: {
      stone: '#8B8578',
      iron: '#5A4632',
      trim: '#DFB054',
      wood: '#563925',
      charcoal: '#2C2724',
      ember: '#FF5E1A',
      flame: '#FFB636'
    },
    obsidian_siege: {
      stone: '#525864',
      iron: '#2A2F38',
      trim: '#8C97A8',
      wood: '#3A2B22',
      charcoal: '#1D2026',
      ember: '#FF4518',
      flame: '#FF7E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthH = Math.max(0.16 * S, totalH * 0.14);
  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.36 * S;
  const bowlH = 0.34 * S;
  const bowlRimY = totalH;
  const bowlBotY = bowlRimY - bowlH;
  const rBowlBot = 0.21 * S;
  const rBowlBelly = 0.36 * S;
  const rBowlTop = 0.43 * S;
  const collarY = bowlBotY - 0.04 * S;
  const braceY = plinthH + (collarY - plinthH) * 0.46;
  const cageH = hasSparkCage ? 0.34 * S : 0;
  const rRivet = 0.015 * S;
  const rRing = 0.068 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthH,
    rPlinthBot,
    rPlinthTop,
    bowlH,
    bowlRimY,
    bowlBotY,
    rBowlBot,
    rBowlBelly,
    rBowlTop,
    collarY,
    braceY,
    cageH,
    rRivet,
    rRing,
    hasSparkCage,
    hasFirewoodLogs
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_brazier_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matCharcoal = makeMat('mat_brazier_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.26,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.55,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.78,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.78,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlame, {
    pulseHz: 1.75,
    pulseAmpRange: [0.85, 1.18]
  });
  registerMaterialEffect(matEmber, {
    pulseHz: 0.95,
    pulseAmpRange: [0.88, 1.12]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_charcoal) matByName.mat_brazier_charcoal.color.set(p.charcoal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.78);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.85);
    }
  });

  // 1. Primary Masonry Plinth (Octagonal Stepped Stone Base)
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.45],
    [L.rPlinthBot * 0.92, L.plinthH * 0.56],
    [L.rPlinthTop, L.plinthH * 0.56],
    [L.rPlinthTop * 0.95, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 35)));
  const plinthMesh = markNamedPart(makeMesh('brazier_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop * 0.88, 0],
    [L.rPlinthTop * 0.88, 0.026 * S],
    [L.rPlinthTop * 0.76, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(16, 12)));
  const plinthCap = makeMesh('brazier_plinth_cap', plinthRingGeo, matIron);
  plinthCap.position.y = L.plinthH - 0.008 * S;
  animGroup.add(plinthCap);
  plinthRingGeo.dispose();

  // 2. Central Forged Pedestal Column, Brace Ring & 4 Buttress Legs
  const centerShaftGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.072 * S, (L.collarY - L.plinthH) * 0.25],
    [0.088 * S, (L.collarY - L.plinthH) * 0.50],
    [0.068 * S, (L.collarY - L.plinthH) * 0.78],
    [0.125 * S, L.collarY - L.plinthH + 0.03 * S],
    [0, L.collarY - L.plinthH + 0.03 * S]
  ], lodSeg(14, 10));
  const centerShaft = markNamedPart(makeMesh('brazier_pedestal_column', centerShaftGeo, matIron));
  centerShaft.position.y = L.plinthH - 0.01 * S;
  animGroup.add(centerShaft);
  centerShaftGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBowlBot * 0.92, 0],
    [L.rBowlBot * 1.12, 0.03 * S],
    [L.rBowlBot * 1.16, 0.075 * S],
    [L.rBowlBot * 0.98, 0.095 * S],
    [0, 0.095 * S]
  ], lodSeg(16, 12)));
  const collarMesh = markNamedPart(makeMesh('brazier_cradle_collar', collarGeo, matTrim));
  collarMesh.position.y = L.collarY - 0.02 * S;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const braceRingGeo = new THREE.TorusGeometry(0.24 * S, 0.022 * S, 8, lodSeg(20, 14));
  const braceRing = markNamedPart(makeMesh('brazier_brace_ring', braceRingGeo, matIron));
  braceRing.rotation.x = Math.PI / 2;
  braceRing.position.y = L.braceY;
  animGroup.add(braceRing);
  braceRingGeo.dispose();

  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.13 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const footR = L.rPlinthTop * 0.80;
    const midR = 0.245 * S;
    const topR = L.rBowlBelly * 0.96;

    const legPts = [
      [ca * footR, L.plinthH + 0.01 * S, sa * footR],
      [ca * (midR + 0.03 * S), L.braceY, sa * (midR + 0.03 * S)],
      [ca * (L.rBowlBot * 1.06), L.collarY + 0.02 * S, sa * (L.rBowlBot * 1.06)],
      [ca * topR, L.bowlBotY + L.bowlH * 0.52, sa * topR],
      [ca * (L.rBowlTop * 1.01), L.bowlRimY - 0.015 * S, sa * (L.rBowlTop * 1.01)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.038 * S, 0.030 * S, 0.028 * S, 0.030 * S, 0.026 * S],
      lodSeg(14, 10),
      6,
      { profile: 'rect', aspect: 1.25, capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const shoe = makeMesh(`brazier_foot_shoe_${i + 1}`, footShoeGeo, matTrim);
    shoe.position.set(ca * footR, L.plinthH + 0.018 * S, sa * footR);
    shoe.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(shoe);

    makeStrutBetween(
      `brazier_strut_${i + 1}`,
      [0, L.braceY - 0.04 * S, 0],
      [ca * midR, L.braceY, sa * midR],
      0.016 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }
  footShoeGeo.dispose();

  // 3. Flared Iron Fire Bowl, Belly Band & Riveted Rim
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot * 0.85, 0],
    [L.rBowlBot, 0.03 * S],
    [L.rBowlBelly, L.bowlH * 0.45],
    [L.rBowlTop * 0.96, L.bowlH * 0.86],
    [L.rBowlTop * 1.04, L.bowlH * 0.94],
    [L.rBowlTop * 1.04, L.bowlH],
    [L.rBowlTop * 0.88, L.bowlH],
    [L.rBowlBelly * 0.82, L.bowlH * 0.42],
    [L.rBowlBot * 0.65, 0.065 * S],
    [0, 0.065 * S]
  ], lodSeg(20, 14), null, 38);
  const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
  bowlMesh.position.y = L.bowlBotY;
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowlTop * 1.02, 0.024 * S, 8, lodSeg(24, 16));
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matTrim));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.y = L.bowlRimY - 0.018 * S;
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBowlBelly * 1.01, 0.020 * S, 8, lodSeg(24, 16));
  const bellyBand = markNamedPart(makeMesh('brazier_belly_band', bellyBandGeo, matTrim));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.y = L.bowlBotY + L.bowlH * 0.46;
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // Chunky 1.5x Brass Rivets around rim and belly
  const rivetCount = 8;
  for (let i = 0; i < rivetCount; i++) {
    const ang = (i / rivetCount) * Math.PI * 2;
    const rimRivet = makeMesh(`brazier_rim_rivet_${i + 1}`, rivetGeo, matTrim);
    rimRivet.position.set(
      Math.cos(ang) * (L.rBowlTop * 1.045),
      L.bowlRimY - 0.018 * S,
      Math.sin(ang) * (L.rBowlTop * 1.045)
    );
    animGroup.add(rimRivet);
  }
  rivetGeo.dispose();

  // 4. Secondary Hardware: Side Carrying Rings (-X / +X) & Front/Rear Siege Crest Shields (+Z / -Z)
  const ringClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.072 * S, 0.010 * S, 1, 2.6));
  const carryRingGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const clasp = makeMesh(`brazier_ring_clasp_${sideTag}`, ringClaspGeo, matTrim);
    clasp.position.set(sx * (L.rBowlBelly + 0.012 * S), L.bowlBotY + L.bowlH * 0.48, 0);
    animGroup.add(clasp);

    const carryRing = markNamedPart(makeMesh(`brazier_carry_ring_${sideTag}`, carryRingGeo, matIron));
    carryRing.rotation.y = Math.PI / 2;
    carryRing.rotation.z = sx * 0.14;
    carryRing.position.set(sx * (L.rBowlBelly + 0.044 * S), L.bowlBotY + L.bowlH * 0.34, 0);
    animGroup.add(carryRing);
  }
  ringClaspGeo.dispose();
  carryRingGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.088 * S, 0.078 * S],
      [0.088 * S, 0.078 * S],
      [0.078 * S, -0.042 * S],
      [0, -0.105 * S],
      [-0.078 * S, -0.042 * S]
    ],
    0.026 * S,
    0.007 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  const frontCrest = markNamedPart(makeMesh('brazier_front_crest', crestGeo, matTrim));
  frontCrest.position.set(0, L.bowlBotY + L.bowlH * 0.56, L.rBowlBelly + 0.026 * S);
  frontCrest.rotation.x = -0.22;
  animGroup.add(frontCrest);

  const rearCrest = makeMesh('brazier_rear_crest', crestGeo, matTrim);
  rearCrest.position.set(0, L.bowlBotY + L.bowlH * 0.56, -(L.rBowlBelly + 0.026 * S));
  rearCrest.rotation.y = Math.PI;
  rearCrest.rotation.x = -0.22;
  animGroup.add(rearCrest);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF7E24';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.50, w * 0.5, h * 0.84);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.50, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.54, w * 0.5, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.54, w * 0.5, h * 0.34);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('brazier_crest_emblem', frontCrest, matCrestDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Cast-Iron Grate (always visible in top-down view)
  const grateBarGeo = makeRoundedBox(L.rBowlTop * 1.48, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4);
  for (let g = -1; g <= 1; g++) {
    const bar = makeMesh(`brazier_grate_bar_${g + 2}`, grateBarGeo, matIron);
    bar.position.set(0, L.bowlBotY + L.bowlH * 0.54, g * 0.11 * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 6. Optional Structure Knob: Arched Iron Spark-Arrester Cage & Finial Crown
  if (L.hasSparkCage) {
    const finY = L.bowlRimY + L.cageH;
    const crownRingGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
    const crownRing = markNamedPart(makeMesh('brazier_cage_crown_ring', crownRingGeo, matTrim));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.y = finY;
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.042 * S, 0.012 * S],
      [0.026 * S, 0.055 * S],
      [0.046 * S, 0.088 * S],
      [0.014 * S, 0.145 * S],
      [0, 0.165 * S]
    ], 10));
    const finial = markNamedPart(makeMesh('brazier_cage_finial', finialGeo, matTrim));
    finial.position.y = finY - 0.005 * S;
    animGroup.add(finial);
    finialGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.085 * S, 4)));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const archPts = [
        [ca * (L.rBowlTop * 0.96), L.bowlRimY - 0.015 * S, sa * (L.rBowlTop * 0.96)],
        [ca * (L.rBowlTop * 0.92), L.bowlRimY + L.cageH * 0.42, sa * (L.rBowlTop * 0.92)],
        [ca * (L.rBowlTop * 0.62), L.bowlRimY + L.cageH * 0.84, sa * (L.rBowlTop * 0.62)],
        [ca * 0.11 * S, finY, sa * 0.11 * S]
      ];
      const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        archPts,
        [0.020 * S, 0.018 * S, 0.016 * S, 0.015 * S],
        lodSeg(12, 8),
        6,
        { profile: 'rect', capEnds: true }
      ));
      const archMesh = markNamedPart(makeMesh(`brazier_cage_arch_${i + 1}`, archGeo, matIron));
      animGroup.add(archMesh);
      archGeo.dispose();

      const rimSpike = makeMesh(`brazier_rim_spike_${i + 1}`, spikeGeo, matTrim);
      const sAng = i * Math.PI * 0.5;
      rimSpike.position.set(
        Math.cos(sAng) * (L.rBowlTop * 0.97),
        L.bowlRimY + 0.036 * S,
        Math.sin(sAng) * (L.rBowlTop * 0.97)
      );
      rimSpike.rotation.y = Math.PI * 0.25;
      animGroup.add(rimSpike);
    }
    spikeGeo.dispose();
  }

  // 7. Optional Structure Knob: Glowing Ember Bed, Charred Siege Logs & Stylized Flame Core
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlRimY - 0.04 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.014 * S, bobHz: 1.4 }
  }));

  if (L.hasFirewoodLogs) {
    const emberBedGeo = makeSmoothBlob(L.rBowlTop * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
    });
    const emberBed = markNamedPart(makeMesh('brazier_ember_bed', emberBedGeo, matEmber, false));
    emberBed.position.y = L.bowlRimY - 0.065 * S;
    animGroup.add(emberBed);
    emberBedGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.055 * S, 0)));
    for (let c = 0; c < 6; c++) {
      const cAng = (c / 6) * Math.PI * 2 + 0.3;
      const cRad = (0.14 + (c % 2) * 0.09) * S;
      const coal = makeMesh(`brazier_coal_chunk_${c + 1}`, coalGeo, matCharcoal);
      coal.position.set(
        Math.cos(cAng) * cRad,
        L.bowlRimY - 0.03 * S + (c % 3) * 0.012 * S,
        Math.sin(cAng) * cRad
      );
      coal.rotation.set(rand() * 0.5, cAng, rand() * 0.4);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const lAng = (k / 4) * Math.PI * 2 + 0.45;
      const ca = Math.cos(lAng);
      const sa = Math.sin(lAng);
      const logGeo = makeTaperedTube(
        [
          [ca * 0.28 * S, L.bowlRimY - 0.03 * S, sa * 0.28 * S],
          [ca * 0.08 * S, L.bowlRimY + 0.035 * S, sa * 0.08 * S],
          [-ca * 0.12 * S, L.bowlRimY + 0.065 * S, -sa * 0.12 * S]
        ],
        [0.044 * S, 0.040 * S, 0.034 * S],
        8,
        7,
        { capEnds: true }
      );
      const logMesh = markNamedPart(makeMesh(`brazier_firewood_log_${k + 1}`, logGeo, matWood));
      animGroup.add(logMesh);
      logGeo.dispose();
    }

    // Center hero flame + 3 swirling outer flame licks mounted on core_pivot
    const mainFlameGeo = makeLatheProfile([
      [0, 0],
      [0.115 * S, 0.025 * S],
      [0.132 * S, 0.085 * S],
      [0.092 * S, 0.175 * S],
      [0.038 * S, 0.255 * S],
      [0, 0.305 * S]
    ], lodSeg(12, 8));
    const mainFlame = markNamedPart(makeMesh('brazier_flame_core', mainFlameGeo, matFlame, false));
    mainFlame.position.y = 0.02 * S;
    corePivot.add(mainFlame);
    mainFlameGeo.dispose();

    for (let f = 0; f < 3; f++) {
      const fAng = (f / 3) * Math.PI * 2 + 0.2;
      const ca = Math.cos(fAng);
      const sa = Math.sin(fAng);
      const lickGeo = makeTaperedTube(
        [
          [ca * 0.11 * S, 0.03 * S, sa * 0.11 * S],
          [ca * 0.13 * S, 0.12 * S, sa * 0.13 * S],
          [ca * 0.05 * S, 0.21 * S, sa * 0.05 * S],
          [ca * 0.02 * S, 0.25 * S, sa * 0.02 * S]
        ],
        [0.052 * S, 0.042 * S, 0.020 * S, 0.004 * S],
        10,
        7,
        { capEnds: true }
      );
      const lickMesh = makeMesh(`brazier_flame_lick_${f + 1}`, lickGeo, matEmber, false);
      corePivot.add(lickMesh);
      lickGeo.dispose();
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlRimY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bowlRimY + (L.hasSparkCage ? L.cageH + 0.16 * S : 0.28 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_brazier_body',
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