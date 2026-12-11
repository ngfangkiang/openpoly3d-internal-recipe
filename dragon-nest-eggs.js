// Asset: dragon_nest_eggs | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dragon_nest_eggs',
  name: 'Dragon Nest & Eggs',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dragon', 'nest', 'eggs', 'fantasy', 'volcanic', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow hatching hero dragon egg cavity for relics or ember VFX',
    slot_1: 'Front-right stone nest ledge for placing small dungeon pickups or torches',
    top_stack: 'Crown apex of the hinged upper hero eggshell cap'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'magma_drake',
      options: ['magma_drake', 'frost_wyrm', 'emerald_brood']
    },
    nestRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    eggCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasEmberCrystals: {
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
      label: 'Magma Drake Clutch',
      values: { colorway: 'magma_drake', nestRadius: 0.78, eggCount: 3, hasEmberCrystals: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solitary Frost Egg',
      values: { colorway: 'frost_wyrm', nestRadius: 0.62, eggCount: 1, hasEmberCrystals: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hatching Brood',
      values: { colorway: 'magma_drake', nestRadius: 0.98, eggCount: 4, hasEmberCrystals: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Emerald Clutch',
      values: { colorway: 'emerald_brood', nestRadius: 0.82, eggCount: 3, hasEmberCrystals: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Frost Nest',
      values: { colorway: 'frost_wyrm', nestRadius: 0.90, eggCount: 2, hasEmberCrystals: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'obsidian_dragon_totem',
    'ember_brazier_stand',
    'drake_scale_chest',
    'ancient_rune_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['magma_drake', 'frost_wyrm', 'emerald_brood'], 'magma_drake');
  const nestRadius = clamp(options.nestRadius, 0.62, 0.98, 0.78);
  const eggCount = clampInt(options.eggCount, 1, 4, 3);
  const hasEmberCrystals = options.hasEmberCrystals !== undefined ? Boolean(options.hasEmberCrystals) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, nestRadius, eggCount, hasEmberCrystals, openAmount, nightMode, scale: scaleVal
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
    magma_drake: {
      stone: '#484D56',
      wood: '#5E4230',
      ash: '#5A4A42',
      bone: '#DDD2BC',
      eggPrimary: '#A82E34',
      eggSecondary: '#C45A32',
      trim: '#D4A24C',
      ember: '#FF7B29',
      decalBg: '#342B28'
    },
    frost_wyrm: {
      stone: '#5E6D7E',
      wood: '#677482',
      ash: '#B7C8D8',
      bone: '#E6ECF2',
      eggPrimary: '#2F6FD6',
      eggSecondary: '#5EA2DE',
      trim: '#B8C8D8',
      ember: '#00E5FF',
      decalBg: '#233348'
    },
    emerald_brood: {
      stone: '#4E5854',
      wood: '#6B4F35',
      ash: '#4A6344',
      bone: '#D9D1B8',
      eggPrimary: '#2D7D53',
      eggSecondary: '#4B9B64',
      trim: '#CFA44E',
      ember: '#42F58D',
      decalBg: '#22362B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.magma_drake;

  const S = scaleVal;
  const rNest = nestRadius * S;
  const rInnerBowl = rNest * 0.66;
  const bowlRimY = 0.24 * S;
  const bowlFloorY = 0.11 * S;
  const rHeroEgg = 0.175 * S;
  const heroEggH = 0.44 * S;
  const heroSplitY = heroEggH * 0.56;
  const rHeroSplit = rHeroEgg * 0.90;
  const heroWallThick = 0.024 * S;
  const heroCenterZ = -0.02 * S;
  const heroBaseY = bowlFloorY + 0.015 * S;
  const rSubEgg = 0.125 * S;
  const subEggH = 0.31 * S;
  const rCrystalBase = 0.048 * S;

  const L = strictLayout({
    S,
    rNest,
    rInnerBowl,
    bowlRimY,
    bowlFloorY,
    rHeroEgg,
    heroEggH,
    heroSplitY,
    rHeroSplit,
    heroWallThick,
    heroCenterZ,
    heroBaseY,
    rSubEgg,
    subEggH,
    rCrystalBase,
    eggCount,
    hasEmberCrystals,
    openAmount
  });

  const matStone = makeMat('mat_nest_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_nest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matAsh = makeMat('mat_nest_bed', 'secondary_trim', {
    color: pal.ash, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBone = makeMat('mat_nest_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matEggPrimary = makeMat('mat_egg_primary', 'organic_skin', {
    color: pal.eggPrimary, roughness: 0.36, metalness: 0.14,
    microTexture: true, microKind: 'scales'
  });
  const matEggSecondary = makeMat('mat_egg_secondary', 'primary_surface', {
    color: pal.eggSecondary, roughness: 0.42, metalness: 0.10,
    microTexture: true, microKind: 'scales'
  });
  const matTrim = makeMat('mat_egg_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matEmber = makeMat('mat_nest_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.12, metalness: 0.15,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.magma_drake;
    if (matByName.mat_nest_stone) matByName.mat_nest_stone.color.set(p.stone);
    if (matByName.mat_nest_wood) matByName.mat_nest_wood.color.set(p.wood);
    if (matByName.mat_nest_bed) matByName.mat_nest_bed.color.set(p.ash);
    if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
    if (matByName.mat_egg_primary) matByName.mat_egg_primary.color.set(p.eggPrimary);
    if (matByName.mat_egg_secondary) matByName.mat_egg_secondary.color.set(p.eggSecondary);
    if (matByName.mat_egg_trim) matByName.mat_egg_trim.color.set(p.trim);
    if (matByName.mat_nest_ember) {
      matByName.mat_nest_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_nest_ember, p.ember, 0.24);
      setNightEmissive(matByName.mat_nest_ember, p.ember, 1.45);
    }
  });

  // 1. Primary Volcanic Stone Crater Bowl & Ash Nesting Bed
  const bowlProfile = [
    [0, 0],
    [L.rNest * 0.94, 0],
    [L.rNest * 1.00, L.bowlRimY * 0.28],
    [L.rNest * 0.96, L.bowlRimY * 0.72],
    [L.rNest * 0.86, L.bowlRimY],
    [L.rInnerBowl * 1.04, L.bowlRimY * 0.94],
    [L.rInnerBowl * 0.82, L.bowlFloorY + 0.02 * S],
    [0, L.bowlFloorY]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, lodSeg(22, 14), null, 38));
  const bowlMesh = markNamedPart(makeMesh('nest_bowl_base', bowlGeo, matStone));
  bowlMesh.position.set(0, 0, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bedGeo = makeSmoothBlob(L.rInnerBowl * 0.86, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(9, 6), amp: 0.07, freq: 3.4,
    scaleX: 1.0, scaleY: 0.20, scaleZ: 1.0, seed: 11
  });
  const bedMesh = markNamedPart(makeMesh('nest_bed_lining', bedGeo, matAsh));
  bedMesh.position.set(0, L.bowlFloorY + 0.022 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // 2. Perimeter Faceted Basalt Boulders & Woven Timber Rim
  const boulderCount = 8;
  for (let i = 0; i < boulderCount; i++) {
    const ang = (i / boulderCount) * Math.PI * 2 + 0.24;
    const isFrontWard = Math.abs(Math.sin(ang - Math.PI * 0.5)) < 0.22 && Math.cos(ang) > 0;
    const rB = (0.145 + rand() * 0.045) * S * (isFrontWard ? 0.85 : 1.0);
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6,
      scaleX: 1.15, scaleY: 0.78 + rand() * 0.24, scaleZ: 0.95, seed: 30 + i * 7
    })));
    const boulder = makeMesh(`nest_boulder_${i + 1}`, bGeo, matStone);
    const radialDist = L.rNest * 0.88;
    const by = rB * 0.58;
    boulder.position.set(Math.sin(ang) * radialDist, by, Math.cos(ang) * radialDist);
    boulder.rotation.set((rand() - 0.5) * 0.12, ang + rand() * 0.4, (rand() - 0.5) * 0.12);
    animGroup.add(boulder);
    bGeo.dispose();
  }

  const branchCount = 8;
  for (let i = 0; i < branchCount; i++) {
    const a0 = (i / branchCount) * Math.PI * 2;
    const aMid = a0 + 0.48;
    const a1 = a0 + 0.96;
    const rOuter = L.rNest * (0.80 + (i % 2) * 0.06);
    const yBase = L.bowlRimY * (0.84 + (i % 2) * 0.10);
    const pts = [
      [Math.sin(a0) * (rOuter - 0.03 * S), yBase - 0.03 * S, Math.cos(a0) * (rOuter - 0.03 * S)],
      [Math.sin(aMid) * (rOuter + 0.03 * S), yBase + 0.035 * S, Math.cos(aMid) * (rOuter + 0.03 * S)],
      [Math.sin(a1) * (rOuter - 0.02 * S), yBase - 0.015 * S, Math.cos(a1) * (rOuter - 0.02 * S)]
    ];
    const brGeo = makeTaperedTube(pts, [0.038 * S, 0.030 * S, 0.018 * S], lodSeg(10, 7), lodSeg(7, 6), {
      profile: 'round', capEnds: true
    });
    const branch = makeMesh(`nest_branch_${i + 1}`, brGeo, matWood);
    animGroup.add(branch);
    brGeo.dispose();
  }

  // 3. Asymmetric Macro Accents: Ancient Bone Spurs & Front Ward Stone w/ Crest Decal
  const boneSpecs = [
    { ang: -2.28, len: 0.42 * S, lift: 0.34 * S, rBase: 0.044 * S },
    { ang: -2.68, len: 0.32 * S, lift: 0.26 * S, rBase: 0.036 * S },
    { ang: 2.35, len: 0.38 * S, lift: 0.30 * S, rBase: 0.040 * S }
  ];
  boneSpecs.forEach((sp, idx) => {
    const rStart = L.rNest * 0.78;
    const sx = Math.sin(sp.ang);
    const sz = Math.cos(sp.ang);
    const tx = Math.cos(sp.ang);
    const tz = -Math.sin(sp.ang);
    const pts = [
      [sx * rStart, L.bowlRimY * 0.45, sz * rStart],
      [sx * (rStart + sp.len * 0.42) + tx * 0.04 * S, L.bowlRimY + sp.lift * 0.55, sz * (rStart + sp.len * 0.42) + tz * 0.04 * S],
      [sx * (rStart + sp.len * 0.24) + tx * 0.06 * S, L.bowlRimY + sp.lift, sz * (rStart + sp.len * 0.24) + tz * 0.06 * S]
    ];
    const hornGeo = makeTaperedTube(pts, [sp.rBase, sp.rBase * 0.62, 0.008 * S], lodSeg(10, 7), lodSeg(8, 6), {
      profile: 'round', capEnds: true
    });
    const horn = markNamedPart(makeMesh(`nest_bone_spur_${idx + 1}`, hornGeo, matBone));
    animGroup.add(horn);
    hornGeo.dispose();
  });

  const wardStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.14 * S, 0.022 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88
  }));
  const wardStone = markNamedPart(makeMesh('nest_front_ward_stone', wardStoneGeo, matStone));
  wardStone.position.set(0, 0.11 * S, L.rNest * 0.88);
  animGroup.add(wardStone);
  wardStoneGeo.dispose();

  const matWardDecal = makeCanvasDecal('mat_dragon_ward_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.ember;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.72, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.28, h * 0.52);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ember;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.ember, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('nest_front_ward_crest', wardStone, matWardDecal, [0.15 * S, 0.15 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional Structure Knob: Faceted Ember Crystal Clusters & Glowing Coals
  if (L.hasEmberCrystals) {
    const crystalProfile = [
      [0, 0],
      [L.rCrystalBase * 0.85, 0],
      [L.rCrystalBase, 0.09 * S],
      [L.rCrystalBase * 0.72, 0.21 * S],
      [0, 0.28 * S]
    ];
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
    const crystalAngles = [-1.45, -0.58, 0.62, 1.48, 2.95];
    crystalAngles.forEach((ang, idx) => {
      const rPos = L.rNest * 0.83;
      const cx = Math.sin(ang) * rPos;
      const cz = Math.cos(ang) * rPos;
      const mainScale = 0.82 + (idx % 3) * 0.16;
      const spire = makeMesh(`nest_crystal_main_${idx + 1}`, crystalGeo, matEmber, false);
      spire.position.set(cx, L.bowlRimY * 0.68, cz);
      spire.scale.set(mainScale, mainScale, mainScale);
      spire.rotation.set(Math.cos(ang) * 0.24, ang, -Math.sin(ang) * 0.24);
      animGroup.add(spire);

      const subSpire = makeMesh(`nest_crystal_sub_${idx + 1}`, crystalGeo, matEmber, false);
      subSpire.position.set(cx + Math.cos(ang) * 0.045 * S, L.bowlRimY * 0.60, cz - Math.sin(ang) * 0.045 * S);
      subSpire.scale.set(mainScale * 0.58, mainScale * 0.62, mainScale * 0.58);
      subSpire.rotation.set(Math.cos(ang) * 0.42, ang + 0.5, -Math.sin(ang) * 0.42);
      animGroup.add(subSpire);
    });
    crystalGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 3.0, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 91
    })));
    const coalSpots = [[-0.24, 0.22], [0.26, 0.18], [-0.22, -0.24], [0.24, -0.22]];
    coalSpots.forEach(([kx, kz], idx) => {
      const coal = makeMesh(`nest_ember_coal_${idx + 1}`, coalGeo, matEmber, false);
      coal.position.set(kx * L.rInnerBowl * 1.45, L.bowlFloorY + 0.038 * S, kz * L.rInnerBowl * 1.45);
      coal.rotation.set(0.2 * idx, 0.8 * idx, 0.15 * idx);
      animGroup.add(coal);
    });
    coalGeo.dispose();
  }

  // 5. Hero Centerpiece: Hollow Lower Dragon Egg, Embryonic Core & Hinged Hatching Cap
  const lowerEggProfile = [
    [0, 0],
    [L.rHeroEgg * 0.46, 0.020 * S],
    [L.rHeroEgg * 0.84, L.heroEggH * 0.16],
    [L.rHeroEgg * 1.00, L.heroEggH * 0.36],
    [L.rHeroSplit, L.heroSplitY],
    [L.rHeroSplit - L.heroWallThick, L.heroSplitY],
    [L.rHeroEgg * 0.82 - L.heroWallThick, L.heroEggH * 0.34],
    [L.rHeroEgg * 0.45, L.heroEggH * 0.14],
    [0, L.heroEggH * 0.12]
  ];
  const lowerEggGeo = makeLatheProfile(lowerEggProfile, lodSeg(22, 14), null, 34);
  const lowerEggMesh = markNamedPart(makeMesh('hero_egg_lower', lowerEggGeo, matEggPrimary));
  lowerEggMesh.position.set(0, L.heroBaseY, L.heroCenterZ);
  animGroup.add(lowerEggMesh);
  lowerEggGeo.dispose();

  // Metallic sculpted scale bands hugging the lower hero egg
  for (const [bIdx, bandFrac, bandRScale] of [[1, 0.24, 0.94], [2, 0.45, 0.985]]) {
    const rBand = L.rHeroEgg * bandRScale + 0.005 * S;
    const bandPts = [];
    const ringSegs = 14;
    for (let k = 0; k < ringSegs; k++) {
      const a = (k / ringSegs) * Math.PI * 2;
      const waveY = Math.sin(a * 6) * 0.008 * S;
      bandPts.push([Math.sin(a) * rBand, L.heroBaseY + L.heroEggH * bandFrac + waveY, L.heroCenterZ + Math.cos(a) * rBand]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.014 * S, lodSeg(22, 14), 6, {
      closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    });
    const bandMesh = makeMesh(`hero_egg_band_${bIdx}`, bandGeo, matTrim);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // Standard core_pivot inside the hollow lower hero egg
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.heroBaseY + L.heroEggH * 0.36, L.heroCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHeroEgg * 0.44, 1)));
  const coreMesh = markNamedPart(makeMesh('hero_egg_core', coreGeo, matEmber, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Hinged Upper Hatching Cap (lid_pivot at upper-rear rim Z <= baseCenter.z, opens around -X)
  const capH = L.heroEggH - L.heroSplitY;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.heroBaseY + L.heroSplitY, L.heroCenterZ - L.rHeroSplit], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const upperEggProfile = [
    [L.rHeroSplit - L.heroWallThick, 0],
    [L.rHeroSplit, 0],
    [L.rHeroEgg * 0.78, capH * 0.34],
    [L.rHeroEgg * 0.48, capH * 0.74],
    [L.rHeroEgg * 0.16, capH * 0.96],
    [0, capH],
    [0, capH - L.heroWallThick],
    [L.rHeroEgg * 0.38, capH * 0.66],
    [L.rHeroEgg * 0.70 - L.heroWallThick, capH * 0.30],
    [L.rHeroSplit - L.heroWallThick, 0]
  ];
  const upperEggGeo = makeLatheProfile(upperEggProfile, lodSeg(22, 14), null, 34);
  const upperEggMesh = markNamedPart(makeMesh('hero_egg_upper_cap', upperEggGeo, matEggPrimary));
  upperEggMesh.position.set(0, 0, L.rHeroSplit);
  lidOffset.add(upperEggMesh);
  upperEggGeo.dispose();

  // Sculpted dorsal scale crest along the upper cap for silhouette richness
  const crestPts = [
    [-0.015 * S, 0.015 * S],
    [0.015 * S, 0.015 * S],
    [0.022 * S, 0.055 * S],
    [0, 0.088 * S],
    [-0.022 * S, 0.055 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const [cIdx, czOff, cyOff, rotX] of [
    [1, L.rHeroSplit - 0.04 * S, capH * 0.86, -0.35],
    [2, L.rHeroSplit + 0.04 * S, capH * 0.82, 0.35]
  ]) {
    const crest = makeMesh(`hero_egg_crest_${cIdx}`, crestGeo, matTrim);
    crest.position.set(0, cyOff, czOff);
    crest.rotation.x = rotX;
    lidOffset.add(crest);
  }
  crestGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 3.0));
  const hingeKnuckle = makeMesh('hero_egg_hinge_knuckle', hingeKnuckleGeo, matTrim);
  hingeKnuckle.position.set(0, 0, -0.004 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // 6. Surrounding Secondary Clutch Eggs (Structure Knob: eggCount = 1..4)
  if (L.eggCount > 1) {
    const subEggProfile = [
      [0, 0],
      [L.rSubEgg * 0.48, 0.014 * S],
      [L.rSubEgg * 0.88, L.subEggH * 0.18],
      [L.rSubEgg * 1.00, L.subEggH * 0.40],
      [L.rSubEgg * 0.84, L.subEggH * 0.68],
      [L.rSubEgg * 0.44, L.subEggH * 0.90],
      [0, L.subEggH]
    ];
    const subEggGeo = makeLatheProfile(subEggProfile, lodSeg(18, 12), null, 34);
    const subBandPts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      subBandPts.push([Math.sin(a) * (L.rSubEgg * 0.98 + 0.004 * S), L.subEggH * 0.42, Math.cos(a) * (L.rSubEgg * 0.98 + 0.004 * S)]);
    }
    const subBandGeo = makeTaperedTube(subBandPts, 0.010 * S, lodSeg(16, 12), 6, {
      closed: true, profile: 'd_trim', aspect: 1.3, normalHint: [0, 1, 0]
    });

    const minOrbit = L.rHeroEgg + L.rSubEgg + 0.032 * S;
    const maxOrbit = Math.max(minOrbit, L.rInnerBowl - L.rSubEgg * 0.72);
    const subOrbit = Math.min(maxOrbit, minOrbit + 0.025 * S);
    const subSlots = [
      { ang: 0.78, tiltX: 0.14, tiltZ: -0.16, scale: 1.00 },
      { ang: -0.92, tiltX: 0.12, tiltZ: 0.18, scale: 0.94 },
      { ang: 2.32, tiltX: -0.14, tiltZ: -0.12, scale: 0.96 }
    ];

    for (let i = 0; i < L.eggCount - 1; i++) {
      const sl = subSlots[i];
      const ex = Math.sin(sl.ang) * subOrbit;
      const ez = L.heroCenterZ + Math.cos(sl.ang) * subOrbit;
      const eggPivot = makeOffsetGroup(animGroup, `clutch_egg_wrap_${i + 1}`, {
        pos: [ex, L.bowlFloorY + 0.010 * S, ez],
        rot: [sl.tiltX, sl.ang, sl.tiltZ]
      });
      const eggMesh = markNamedPart(makeMesh(`clutch_egg_${i + 1}`, subEggGeo, i % 2 === 0 ? matEggSecondary : matEggPrimary));
      eggMesh.scale.set(sl.scale, sl.scale, sl.scale);
      eggPivot.add(eggMesh);

      const bandMesh = makeMesh(`clutch_egg_band_${i + 1}`, subBandGeo, matTrim);
      bandMesh.scale.set(sl.scale, sl.scale, sl.scale);
      eggPivot.add(bandMesh);
    }
    subEggGeo.dispose();
    subBandGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.heroBaseY + L.heroSplitY * 0.55, L.heroCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rNest * 0.62, L.bowlRimY * 0.92, L.rNest * 0.52], [0, 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, capH, L.rHeroSplit], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dragon_nest',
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