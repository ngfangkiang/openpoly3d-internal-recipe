// Asset: siege_fire_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Standing medieval siege fire brazier with stepped octagonal stone plinth, forged iron quad-legs,
// deep ribbed cauldron bowl, glowing ember bed, layered flame core, optional spiked crown & poker rack.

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
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'environmental_hazard', 'customizable_colorway'],
  sceneTags: ['siege', 'brazier', 'fire', 'medieval', 'dungeon', 'lighting', 'fortification'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of fire basin for dynamic flame, smoke, or ember VFX emitters',
    slot_1: 'Plinth side utility ledge for resting pitch buckets, tools, or small siege props',
    front_entry: 'Front ground approach anchor for fire-arrow ignition or guard interaction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'royal_bronze', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasSpikedCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPokerRack: {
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
      label: 'Forged Siege Brazier',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        brazierHeight: 1.45,
        hasSpikedCrown: true,
        hasPokerRack: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Watchtower Basin',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        brazierHeight: 1.15,
        hasSpikedCrown: false,
        hasPokerRack: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Citadel War Beacon',
      values: {
        colorway: 'royal_bronze',
        accentColor: '',
        brazierHeight: 1.80,
        hasSpikedCrown: true,
        hasPokerRack: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Wildfire Beacon',
      values: {
        colorway: 'arcane_obsidian',
        accentColor: '#00E5FF',
        brazierHeight: 1.50,
        hasSpikedCrown: true,
        hasPokerRack: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Bronze Cauldron',
      values: {
        colorway: 'royal_bronze',
        accentColor: '#FF3B6B',
        brazierHeight: 1.35,
        hasSpikedCrown: false,
        hasPokerRack: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wall_mounted_siege_torch',
    'pitch_oil_barrel_cluster',
    'iron_fire_arrow_rack',
    'medieval_battlement_crenel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'royal_bronze', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 1.15, 1.85, 1.45);
  const hasSpikedCrown = options.hasSpikedCrown !== undefined ? Boolean(options.hasSpikedCrown) : true;
  const hasPokerRack = options.hasPokerRack !== undefined ? Boolean(options.hasPokerRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasSpikedCrown, hasPokerRack, nightMode, scale: scaleVal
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
      stone: '#737B86',
      iron: '#3A414A',
      brass: '#D4A24C',
      coal: '#29272C',
      wood: '#7C4F2B',
      ember: '#FF6B1A',
      flame: '#FF9E2C',
      heraldryBg: '#3A2820'
    },
    royal_bronze: {
      stone: '#8C8478',
      iron: '#4C3D32',
      brass: '#E0AE4E',
      coal: '#2B2624',
      wood: '#6E3F24',
      ember: '#FF5E1A',
      flame: '#FFB338',
      heraldryBg: '#4A1F24'
    },
    arcane_obsidian: {
      stone: '#484D5C',
      iron: '#2D323E',
      brass: '#9AA8BA',
      coal: '#1F222B',
      wood: '#4E3B31',
      ember: '#00C8FF',
      flame: '#00E5FF',
      heraldryBg: '#1E2538'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthBaseH = 0.22 * S;
  const plinthCapH = 0.10 * S;
  const plinthTotalH = plinthBaseH + plinthCapH;
  const rPlinth = 0.46 * S;
  const rPlinthCap = 0.40 * S;
  const bowlH = 0.40 * S;
  const bowlBaseY = totalH - bowlH - (hasSpikedCrown ? 0.14 * S : 0.04 * S);
  const bowlTopY = bowlBaseY + bowlH;
  const rBowlBot = 0.20 * S;
  const rBowlMid = 0.34 * S;
  const rBowlTop = 0.41 * S;
  const rBowlRim = 0.45 * S;
  const rBowlInner = 0.35 * S;
  const braceY = plinthTotalH + (bowlBaseY - plinthTotalH) * 0.46;
  const rBrace = 0.24 * S;
  const crownY = bowlTopY + 0.14 * S;
  const rCrown = rBowlRim * 0.96;
  const rLeg = 0.044 * S;
  const rRivet = 0.015 * S;
  const rRing = 0.072 * S;
  const rCoal = 0.29 * S;
  const topSocketY = hasSpikedCrown ? crownY + 0.12 * S : bowlTopY + 0.28 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthBaseH,
    plinthCapH,
    plinthTotalH,
    rPlinth,
    rPlinthCap,
    bowlH,
    bowlBaseY,
    bowlTopY,
    rBowlBot,
    rBowlMid,
    rBowlTop,
    rBowlRim,
    rBowlInner,
    braceY,
    rBrace,
    crownY,
    rCrown,
    rLeg,
    rRivet,
    rRing,
    rCoal,
    topSocketY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', {
    color: pal.coal,
    roughness: 0.90,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_brazier_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
    if (matByName.mat_brazier_wood) matByName.mat_brazier_wood.color.set(p.wood);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (Primary Foundation)
  const makeOctPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(makeOctPts(L.rPlinth), L.plinthBaseH, 0.018 * S, {
      axis: 'y',
      cornerRadius: 0.022 * S,
      bevelSegments: 2
    })
  ));
  const plinthBase = markNamedPart(makeMesh('brazier_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(makeOctPts(L.rPlinthCap), L.plinthCapH, 0.014 * S, {
      axis: 'y',
      cornerRadius: 0.018 * S,
      bevelSegments: 2
    })
  ));
  const plinthCap = markNamedPart(makeMesh('brazier_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // Front heraldic iron plaque + 256px canvas decal, and rear forged vent plate
  const flatFaceZ = L.rPlinth * Math.cos(Math.PI / 8);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.028 * S, 0.008 * S, 2, smooth));
  const frontPlaque = markNamedPart(makeMesh('brazier_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.plinthBaseH * 0.52, flatFaceZ + 0.008 * S);
  animGroup.add(frontPlaque);

  const rearPlate = markNamedPart(makeMesh('brazier_rear_plate', plaqueGeo, matIron));
  rearPlate.position.set(0, L.plinthBaseH * 0.52, -(flatFaceZ + 0.008 * S));
  animGroup.add(rearPlate);
  plaqueGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_brazier_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.heraldryBg,
      primaryColor: pal.brass,
      accentColor: flameHex
    });
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('brazier_front_crest', frontPlaque, matHeraldryDecal, [0.19 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear vent slats on rear plate so back-3/4 view has crisp hardware detail
  const ventBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const [vi, vy] of [-0.036, 0, 0.036].entries()) {
    const bar = makeMesh(`brazier_rear_vent_${vi + 1}`, ventBarGeo, matBrass);
    bar.position.set(0, L.plinthBaseH * 0.52 + vy * S, -(flatFaceZ + 0.022 * S));
    animGroup.add(bar);
  }
  ventBarGeo.dispose();

  // 2. Forged Iron Quad-Legs, Foot Clamps & Cross-Brace Ring
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const footClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, lodSeg(8, 6), lodSeg(6, 4));
  const legBracePts = [];

  for (const [idx, ang] of legAngles.entries()) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rFoot = L.rPlinthCap * 0.76;
    const rKnee = L.rBrace * 1.02;
    const rAttach = L.rBowlMid * 0.96;

    const footClamp = makeMesh(`brazier_foot_clamp_${idx + 1}`, footClampGeo, matIron);
    footClamp.position.set(ca * rFoot, L.plinthTotalH + 0.016 * S, sa * rFoot);
    footClamp.rotation.y = -ang;
    animGroup.add(footClamp);

    const footRivet = makeMesh(`brazier_foot_rivet_${idx + 1}`, rivetGeo, matBrass);
    footRivet.position.set(ca * (rFoot + 0.045 * S), L.plinthTotalH + 0.036 * S, sa * (rFoot + 0.045 * S));
    animGroup.add(footRivet);

    const legPts = [
      [ca * rFoot, L.plinthTotalH - 0.015 * S, sa * rFoot],
      [ca * (rFoot * 0.88), L.plinthTotalH + (L.braceY - L.plinthTotalH) * 0.52, sa * (rFoot * 0.88)],
      [ca * rKnee, L.braceY, sa * rKnee],
      [ca * (rAttach * 0.96), L.bowlBaseY + L.bowlH * 0.22, sa * (rAttach * 0.96)],
      [ca * (L.rBowlTop * 1.01), L.bowlTopY - 0.04 * S, sa * (L.rBowlTop * 1.01)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [L.rLeg * 1.15, L.rLeg * 0.95, L.rLeg * 0.88, L.rLeg * 0.92, L.rLeg * 0.82],
      lodSeg(14, 8),
      lodSeg(8, 6),
      { profile: 'rect', squareness: 0.65, capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`brazier_leg_${idx + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    legBracePts.push([ca * rKnee, L.braceY, sa * rKnee]);
  }
  footClampGeo.dispose();

  // Structural forged brace ring + X cross struts
  const braceRingPts = [];
  const ringSegs = lodSeg(16, 10);
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    braceRingPts.push([Math.cos(a) * L.rBrace, L.braceY, Math.sin(a) * L.rBrace]);
  }
  const braceRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    braceRingPts,
    0.024 * S,
    lodSeg(24, 12),
    lodSeg(8, 6),
    { closed: true, profile: 'strap', aspect: 1.55 }
  ));
  const braceRing = markNamedPart(makeMesh('brazier_brace_ring', braceRingGeo, matBrass));
  animGroup.add(braceRing);
  braceRingGeo.dispose();

  makeStrutBetween('brazier_cross_strut_1', legBracePts[0], legBracePts[2], 0.018 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('brazier_cross_strut_2', legBracePts[1], legBracePts[3], 0.018 * S, matIron, { embed: 0.02 * S, parent: animGroup });

  const centerHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.04 * S],
    [0.052 * S, -0.025 * S],
    [0.062 * S, 0],
    [0.048 * S, 0.032 * S],
    [0, 0.045 * S]
  ], lodSeg(12, 8)));
  const centerHub = makeMesh('brazier_brace_hub', centerHubGeo, matBrass);
  centerHub.position.set(0, L.braceY, 0);
  animGroup.add(centerHub);
  centerHubGeo.dispose();

  // 3. Sculpted Thick-Walled Iron Fire Cauldron Bowl (Watertight Cavity)
  const bowlProfile = [
    [0, 0],
    [L.rBowlBot * 0.72, 0.008 * S],
    [L.rBowlBot, 0.045 * S],
    [L.rBowlMid * 0.92, L.bowlH * 0.36],
    [L.rBowlMid, L.bowlH * 0.56],
    [L.rBowlTop, L.bowlH * 0.88],
    [L.rBowlRim, L.bowlH],
    [L.rBowlRim, L.bowlH + 0.032 * S],
    [L.rBowlInner, L.bowlH + 0.032 * S],
    [L.rBowlInner * 0.94, L.bowlH * 0.78],
    [L.rBowlInner * 0.72, L.bowlH * 0.36],
    [0, L.bowlH * 0.30]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, lodSeg(20, 12), null, 38));
  const bowlMesh = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Heavy brass waist band + rivets around the fire bowl
  const bandY = L.bowlBaseY + L.bowlH * 0.64;
  const rBand = L.rBowlMid * 1.07;
  const bowlBandPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    bowlBandPts.push([Math.cos(a) * rBand, bandY, Math.sin(a) * rBand]);
  }
  const bowlBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    bowlBandPts,
    0.022 * S,
    lodSeg(24, 12),
    lodSeg(8, 6),
    { closed: true, profile: 'strap', aspect: 1.85 }
  ));
  const bowlBand = markNamedPart(makeMesh('brazier_bowl_band', bowlBandGeo, matBrass));
  animGroup.add(bowlBand);
  bowlBandGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rv = makeMesh(`brazier_bowl_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (rBand + 0.012 * S), bandY, Math.sin(a) * (rBand + 0.012 * S));
    animGroup.add(rv);
  }

  // Twin side forged carrying rings + heavy mount lugs (+/-X)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.076 * S, 0.012 * S, 1, smooth));
  const carryRingGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, lodSeg(8, 6), lodSeg(14, 10));
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`brazier_lug_${tag}`, lugGeo, matBrass);
    lug.position.set(sx * (rBand + 0.014 * S), bandY, 0);
    animGroup.add(lug);

    const ring = makeMesh(`brazier_carry_ring_${tag}`, carryRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (rBand + 0.048 * S), bandY - L.rRing * 0.78, 0);
    animGroup.add(ring);
    void sideIdx;
  }
  lugGeo.dispose();
  carryRingGeo.dispose();

  // 4. Coal Mound & Glowing Faceted Ember Chunks (Inside Bowl Cavity)
  const coalGeo = makeSmoothBlob(L.rCoal, {
    wSeg: lodSeg(14, 8),
    hSeg: lodSeg(10, 6),
    amp: 0.11,
    freq: 3.4,
    scaleX: 1.05,
    scaleY: 0.48,
    scaleZ: 1.05,
    seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('brazier_coal_bed', coalGeo, matCoal));
  coalMesh.position.set(0, L.bowlBaseY + L.bowlH * 0.72, 0);
  animGroup.add(coalMesh);
  coalGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const emberCoords = [
    [-0.14, 0.08, 0.10, 1.0],
    [0.15, 0.07, 0.08, 0.92],
    [-0.08, 0.09, -0.14, 1.05],
    [0.12, 0.08, -0.11, 0.88],
    [0.01, 0.12, 0.02, 1.15],
    [-0.17, 0.05, -0.02, 0.84]
  ];
  for (const [ei, [ex, ey, ez, esc]] of emberCoords.entries()) {
    const chunk = makeMesh(`brazier_ember_chunk_${ei + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(ex * S, L.bowlBaseY + L.bowlH * 0.78 + ey * S, ez * S);
    chunk.scale.set(esc, esc * 0.72, esc * 0.95);
    chunk.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  // 5. Layered Stylized Flame Core under Standard `core_pivot`
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlTopY - 0.02 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.018 * S, bobHz: 1.3 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.12 * S, 0.03 * S],
    [0.15 * S, 0.11 * S],
    [0.10 * S, 0.22 * S],
    [0.04 * S, 0.32 * S],
    [0, 0.38 * S]
  ], lodSeg(12, 8));
  const flameCore = markNamedPart(makeMesh('brazier_flame_core', flameCoreGeo, matFlame, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const lickSpecs = [
    { ang: 0.35, rOff: 0.095 * S, h: 0.28 * S, lean: 0.045 * S, r: 0.052 * S },
    { ang: 2.45, rOff: 0.088 * S, h: 0.24 * S, lean: 0.040 * S, r: 0.046 * S },
    { ang: 4.55, rOff: 0.092 * S, h: 0.26 * S, lean: 0.048 * S, r: 0.048 * S }
  ];
  for (const [li, lk] of lickSpecs.entries()) {
    const ca = Math.cos(lk.ang);
    const sa = Math.sin(lk.ang);
    const lickPts = [
      [ca * lk.rOff, 0, sa * lk.rOff],
      [ca * (lk.rOff + lk.lean), lk.h * 0.45, sa * (lk.rOff + lk.lean)],
      [ca * (lk.rOff * 0.55), lk.h * 0.82, sa * (lk.rOff * 0.55)],
      [ca * (lk.rOff * 0.22), lk.h, sa * (lk.rOff * 0.22)]
    ];
    const lickGeo = makeTaperedTube(
      lickPts,
      [lk.r, lk.r * 0.85, lk.r * 0.42, 0.004 * S],
      lodSeg(10, 6),
      lodSeg(7, 5),
      { capEnds: true }
    );
    const lickMesh = makeMesh(`brazier_flame_lick_${li + 1}`, lickGeo, li === 0 ? matFlame : matEmber, false);
    corePivot.add(lickMesh);
    lickGeo.dispose();
  }

  // 6. Optional Structure Knob #1: Spiked Iron Siege Crown Cage
  if (hasSpikedCrown) {
    const crownPts = [];
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      crownPts.push([Math.cos(a) * L.rCrown, L.crownY, Math.sin(a) * L.rCrown]);
    }
    const crownRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      crownPts,
      0.020 * S,
      lodSeg(24, 12),
      lodSeg(8, 6),
      { closed: true, profile: 'strap', aspect: 1.75 }
    ));
    const crownRing = markNamedPart(makeMesh('brazier_spiked_crown', crownRingGeo, matIron));
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    for (const [ci, ang] of legAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      makeStrutBetween(
        `brazier_crown_strut_${ci + 1}`,
        [ca * (L.rBowlRim * 0.94), L.bowlTopY + 0.01 * S, sa * (L.rBowlRim * 0.94)],
        [ca * L.rCrown, L.crownY, sa * L.rCrown],
        0.018 * S,
        matIron,
        { embed: 0.02 * S, parent: animGroup }
      );
    }

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.01 * S],
      [0.014 * S, 0.065 * S],
      [0, 0.115 * S]
    ], 4)));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const spike = makeMesh(`brazier_crown_spike_${i + 1}`, spikeGeo, i % 2 === 0 ? matBrass : matIron);
      spike.position.set(Math.cos(a) * L.rCrown, L.crownY + 0.018 * S, Math.sin(a) * L.rCrown);
      spike.rotation.y = -a;
      animGroup.add(spike);
    }
    spikeGeo.dispose();
  }

  // 7. Optional Structure Knob #2: Asymmetric Side Forged Fire-Poker & Rest Bracket
  if (hasPokerRack) {
    const rackBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, smooth));
    const rackBracket = markNamedPart(makeMesh('brazier_poker_bracket', rackBracketGeo, matBrass));
    rackBracket.position.set(L.rBowlMid * 1.06, L.bowlBaseY + L.bowlH * 0.34, 0.14 * S);
    animGroup.add(rackBracket);
    rackBracketGeo.dispose();

    const pBot = [L.rPlinthCap * 0.86, L.plinthTotalH + 0.005 * S, 0.22 * S];
    const pTop = [L.rBowlMid * 1.14, L.bowlTopY + 0.08 * S, 0.12 * S];
    makeStrutBetween('brazier_fire_poker_shaft', pBot, pTop, 0.014 * S, matIron, { embedA: 0.015 * S, embedB: 0.01 * S, parent: animGroup });

    const pokerGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.075 * S],
      [0.024 * S, -0.065 * S],
      [0.028 * S, 0],
      [0.022 * S, 0.065 * S],
      [0, 0.078 * S]
    ], lodSeg(10, 6)));
    const pokerGrip = markNamedPart(makeMesh('brazier_poker_handle', pokerGripGeo, matWood));
    pokerGrip.position.set(pTop[0], pTop[1], pTop[2]);
    pokerGrip.rotation.z = -0.09;
    pokerGrip.rotation.x = 0.08;
    animGroup.add(pokerGrip);
    pokerGripGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const hook = makeMesh('brazier_poker_hook', hookGeo, matIron);
    hook.position.set(pBot[0] + 0.028 * S, pBot[1] + 0.032 * S, pBot[2]);
    animGroup.add(hook);
    hookGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.rPlinthCap * 0.72, L.plinthTotalH, -L.rPlinthCap * 0.32], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, plinthCap], {
    name: 'col_brazier_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, bowlBand], {
    name: 'col_brazier_basin',
    type: 'capsule',
    axis: 'y',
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