// Asset: siege_camp_fire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi siege campfire diorama with faceted stone ring, glowing ember bed,
// crisscrossed charred timber, forged tripod with swaying war cauldron, and asymmetric siege camp gear.

export const meta = {
  id: 'siege_camp_fire',
  name: 'Siege Camp Fire',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'rest_checkpoint', 'customizable_colorway'],
  sceneTags: ['siege', 'campfire', 'camp', 'fire', 'medieval', 'outdoor', 'cauldron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hearth fire pit for custom flame, smoke, or heat VFX emitters',
    top_stack: 'Hanging cauldron rim or central hearth top for stew props, ladles, or steam VFX',
    slot_1: 'Camp sitting log surface for resting mugs, rations, or small camp tools',
    slot_2: 'Perimeter gear anchor for leaning siege shields, spears, or melee weapons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_siege',
      options: ['iron_siege', 'ember_bastion', 'frost_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSiegeGear: {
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
      label: 'Iron Siege Hearth',
      values: { colorway: 'iron_siege', accentColor: '', pitRadius: 0.56, hasCookingTripod: true, hasSiegeGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Fire Ring',
      values: { colorway: 'ember_bastion', accentColor: '', pitRadius: 0.44, hasCookingTripod: false, hasSiegeGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Warlord Grand Bonfire',
      values: { colorway: 'ember_bastion', accentColor: '#FF9E2C', pitRadius: 0.76, hasCookingTripod: true, hasSiegeGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Blaze',
      values: { colorway: 'iron_siege', accentColor: '#FF7A18', pitRadius: 0.60, hasCookingTripod: true, hasSiegeGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vanguard Watch Camp',
      values: { colorway: 'frost_vanguard', accentColor: '#00E5FF', pitRadius: 0.52, hasCookingTripod: false, hasSiegeGear: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_command_tent',
    'wooden_weapon_rack',
    'iron_camp_cauldron_stand',
    'timber_palisade_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_siege', 'ember_bastion', 'frost_vanguard'], 'iron_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadiusVal = clamp(options.pitRadius, 0.44, 0.76, 0.56);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasSiegeGear = options.hasSiegeGear !== undefined ? Boolean(options.hasSiegeGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius: pitRadiusVal, hasCookingTripod, hasSiegeGear, nightMode, scale: scaleVal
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
    iron_siege: {
      stone: '#767E8A', ash: '#3A3D44', wood: '#7E5330', charWood: '#382B24',
      iron: '#3A414B', brass: '#D4A24C', leather: '#5A3A22', banner: '#B8333E',
      stew: '#A85C28', ember: '#FF6B1A', flameOuter: '#FF8A1E', flameCore: '#FFD166'
    },
    ember_bastion: {
      stone: '#6B6260', ash: '#342E30', wood: '#8C5B34', charWood: '#332520',
      iron: '#453C38', brass: '#E0AC48', leather: '#663B24', banner: '#C94B2B',
      stew: '#9A4E22', ember: '#FF5412', flameOuter: '#FF7B1C', flameCore: '#FFE066'
    },
    frost_vanguard: {
      stone: '#8793A2', ash: '#444B56', wood: '#6E5039', charWood: '#2F2C30',
      iron: '#465262', brass: '#C8A85A', leather: '#4D3B32', banner: '#2F6FD6',
      stew: '#8F5A34', ember: '#FF7C2B', flameOuter: '#FF9E2C', flameCore: '#FFF0A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_siege;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);

  const S = scaleVal;
  const rPit = pitRadiusVal * S;
  const ashH = 0.085 * S;
  const stoneCount = Math.max(8, Math.round(pitRadiusVal * 16));
  const rStone = Math.min(0.135 * S, (Math.PI * rPit) / stoneCount * 0.92);
  const rOuterStone = rPit + rStone * 1.05;
  const rTripodBase = rOuterStone + 0.14 * S;
  const tripodApexY = 1.24 * S + (pitRadiusVal - 0.56) * 0.35 * S;
  const rCauldron = 0.21 * S;
  const cauldronH = 0.22 * S;
  const cauldronRimY = 0.68 * S;
  const cauldronBotY = cauldronRimY - cauldronH;
  const flameBaseY = ashH + 0.06 * S;
  const flameMaxH = hasCookingTripod ? Math.max(0.24 * S, cauldronBotY - flameBaseY - 0.015 * S) : 0.42 * S;
  const rGearRing = rTripodBase + 0.22 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rPit, ashH, stoneCount, rStone, rOuterStone,
    rTripodBase, tripodApexY, rCauldron, cauldronH, cauldronRimY, cauldronBotY,
    flameBaseY, flameMaxH, rGearRing, smooth
  });

  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.02, aoBottom: 0.65, aoTop: 1.0
  });
  const matStone = makeMat('mat_ring_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matCharWood = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.charWood, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_strap_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matBanner = makeMat('mat_siege_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStew = makeMat('mat_cauldron_stew', 'organic_skin', {
    color: pal.stew, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex, roughness: 0.38, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameOuterHex, roughness: 0.18, metalness: 0.02,
    emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
    dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore, roughness: 0.12, metalness: 0.02,
    emissive: pal.flameCore, emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: pal.flameCore, dayEmissiveIntensity: 0.85,
    nightEmissive: pal.flameCore, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_siege;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flameOuter);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_ring_stone) matByName.mat_ring_stone.color.set(p.stone);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.charWood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
    if (matByName.mat_cauldron_stew) matByName.mat_cauldron_stew.color.set(p.stew);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.45);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.55);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.65);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.85);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.85);
    }
  });

  const pitGroup = makeGroup('fire_pit_group');
  animGroup.add(pitGroup);

  const ashProfile = [
    [0, 0],
    [L.rPit * 1.12, 0],
    [L.rPit * 1.06, L.ashH * 0.45],
    [L.rPit * 0.86, L.ashH * 0.92],
    [L.rPit * 0.58, L.ashH],
    [L.rPit * 0.25, L.ashH * 0.88],
    [0, L.ashH * 0.82]
  ];
  const ashGeo = makeLatheProfile(ashProfile, 20);
  const ashMesh = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  pitGroup.add(ashMesh);
  ashGeo.dispose();

  const emberMoundGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rPit * 0.46, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  })));
  const emberBed = markNamedPart(makeMesh('ember_bed_core', emberMoundGeo, matEmber, false));
  emberBed.position.set(0, L.ashH * 0.88, 0);
  pitGroup.add(emberBed);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = (0.14 + (i % 2) * 0.11) * L.rPit;
    const coal = makeMesh(`ember_chunk_${i + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.cos(ang) * dist, L.ashH + 0.028 * S, Math.sin(ang) * dist);
    coal.rotation.set(rand() * 1.4, rand() * 2.2, rand() * 1.1);
    coal.scale.set(0.85 + rand() * 0.35, 0.65 + rand() * 0.25, 0.85 + rand() * 0.35);
    pitGroup.add(coal);
  }
  coalGeo.dispose();

  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const rPlace = L.rPit + (rand() - 0.5) * 0.025 * S;
    const stoneScaleH = 0.68 + rand() * 0.26;
    const stoneScaleW = 0.92 + rand() * 0.24;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8,
      scaleX: stoneScaleW, scaleY: stoneScaleH, scaleZ: 0.88 + rand() * 0.20, seed: 100 + i * 7
    })));
    const stone = makeMesh(`fire_stone_${i + 1}`, stoneGeo, matStone);
    const yHalf = L.rStone * stoneScaleH * 0.78;
    stone.position.set(Math.cos(ang) * rPlace, Math.max(0.01 * S, yHalf), Math.sin(ang) * rPlace);
    stone.rotation.set((rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
    pitGroup.add(stone);
    stoneGeo.dispose();
  }

  const logCount = 5;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.22;
    const rStart = L.rPit * 0.76;
    const rEnd = L.rPit * 0.10;
    const yStart = L.ashH * 0.72 + (i % 2) * 0.022 * S;
    const yEnd = L.ashH + (0.16 + (i % 3) * 0.032) * S;
    const pA = [Math.cos(ang) * rStart, yStart, Math.sin(ang) * rStart];
    const pMid = [Math.cos(ang + 0.06) * (rStart * 0.48), (yStart + yEnd) * 0.54, Math.sin(ang + 0.06) * (rStart * 0.48)];
    const pB = [Math.cos(ang + 0.18) * rEnd, yEnd, Math.sin(ang + 0.18) * rEnd];
    const logGeo = makeTaperedTube([pA, pMid, pB], [0.056 * S, 0.048 * S, 0.038 * S], 8, 8, { capEnds: true });
    const logMesh = makeMesh(`fire_log_${i + 1}`, logGeo, i % 2 === 0 ? matCharWood : matWood);
    pitGroup.add(logMesh);
    logGeo.dispose();
  }

  const flamePivot = markNamedPart(mountPivotAtLocal('beacon_core', pitGroup, [0, L.flameBaseY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.8 }
  }));

  const flameSpecs = [
    { name: 'flame_core_main', h: L.flameMaxH * 0.82, r: 0.095 * S, x: 0, z: 0, leanX: 0.02 * S, leanZ: 0.01 * S, mat: matFlameCore },
    { name: 'flame_tongue_1', h: L.flameMaxH * 0.98, r: 0.088 * S, x: 0.055 * S, z: 0.042 * S, leanX: 0.05 * S, leanZ: 0.02 * S, mat: matFlameOuter },
    { name: 'flame_tongue_2', h: L.flameMaxH * 0.88, r: 0.082 * S, x: -0.062 * S, z: 0.035 * S, leanX: -0.04 * S, leanZ: 0.04 * S, mat: matFlameOuter },
    { name: 'flame_tongue_3', h: L.flameMaxH * 0.92, r: 0.078 * S, x: 0.012 * S, z: -0.068 * S, leanX: 0.03 * S, leanZ: -0.05 * S, mat: matFlameOuter }
  ];
  for (const fs of flameSpecs) {
    const pts = [
      [fs.x, 0, fs.z],
      [fs.x + fs.leanX * 0.4, fs.h * 0.36, fs.z + fs.leanZ * 0.4],
      [fs.x - fs.leanX * 0.25, fs.h * 0.72, fs.z - fs.leanZ * 0.25],
      [fs.x + fs.leanX * 0.65, fs.h, fs.z + fs.leanZ * 0.65]
    ];
    const fGeo = makeTaperedTube(pts, [fs.r * 0.85, fs.r, fs.r * 0.54, 0.008 * S], 10, 8, { capEnds: true });
    const fMesh = makeMesh(fs.name, fGeo, fs.mat, false);
    flamePivot.add(fMesh);
    fGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
  for (let i = 0; i < 3; i++) {
    const ang = i * 2.1 + 0.5;
    const spark = makeMesh(`flame_spark_${i + 1}`, sparkGeo, matFlameCore, false);
    spark.position.set(Math.cos(ang) * 0.11 * S, L.flameMaxH * (0.78 + i * 0.14), Math.sin(ang) * 0.11 * S);
    spark.rotation.set(0.4 * i, 0.9 * i, 0.2 * i);
    spark.userData.allowFloat = true;
    flamePivot.add(spark);
  }
  sparkGeo.dispose();

  let cauldronOffset = null;
  if (hasCookingTripod) {
    const tripodGroup = makeGroup('cooking_tripod_group');
    animGroup.add(tripodGroup);

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.095 * S, 0.012 * S, 1, L.smooth));
    const apexPos = [0, L.tripodApexY, 0];
    const legAngles = [Math.PI * 0.18, Math.PI * 0.85, -Math.PI * 0.48];

    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const bx = Math.cos(ang) * L.rTripodBase;
      const bz = Math.sin(ang) * L.rTripodBase;

      const shoe = makeMesh(`tripod_shoe_${i + 1}`, shoeGeo, matIron);
      shoe.position.set(bx, 0.024 * S, bz);
      shoe.rotation.y = -ang;
      tripodGroup.add(shoe);

      makeStrutBetween(
        `tripod_leg_${i + 1}`,
        [bx, 0.032 * S, bz],
        apexPos,
        [0.024 * S, 0.019 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: tripodGroup }
      );
    }
    shoeGeo.dispose();

    const apexRingGeo = new THREE.TorusGeometry(0.048 * S, 0.015 * S, 8, 14);
    const apexRing = markNamedPart(makeMesh('tripod_apex_ring', apexRingGeo, matBrass));
    apexRing.position.set(0, L.tripodApexY, 0);
    apexRing.rotation.x = Math.PI * 0.5;
    tripodGroup.add(apexRing);
    apexRingGeo.dispose();

    const apexFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.042 * S, 0.035 * S], [0.024 * S, 0.075 * S], [0, 0.095 * S]
    ], 12));
    const apexFinial = makeMesh('tripod_apex_finial', apexFinialGeo, matIron);
    apexFinial.position.set(0, L.tripodApexY + 0.008 * S, 0);
    tripodGroup.add(apexFinial);
    apexFinialGeo.dispose();

    const cauldronPivot = markNamedPart(mountPivotAtLocal('cauldron_pivot', tripodGroup, [0, L.tripodApexY - 0.02 * S, 0], {
      role: 'hanging_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-12, 12], z: [-12, 12] },
      idleMotion: { swayAmpDeg: 2.5, swayHz: 0.45 }
    }));
    cauldronOffset = makeOffsetGroup(cauldronPivot, 'cauldron_rest_offset', { rot: [0, 0, 0] });

    const chainTopY = 0;
    const bailTopY = -(L.tripodApexY - 0.02 * S - (L.cauldronRimY + 0.14 * S));
    const chainSpan = Math.max(0.08 * S, chainTopY - bailTopY);
    const linkCount = Math.max(3, Math.round(chainSpan / (0.068 * S)));
    const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.0085 * S, 6, 12);
    for (let i = 0; i < linkCount; i++) {
      const t = (i + 0.5) / linkCount;
      const link = makeMesh(`cauldron_chain_${i + 1}`, linkGeo, matIron);
      link.position.set(0, chainTopY - t * chainSpan, 0);
      link.rotation.y = (i % 2) * (Math.PI * 0.5);
      cauldronOffset.add(link);
    }
    linkGeo.dispose();

    const cauldronLocalBotY = L.cauldronBotY - (L.tripodApexY - 0.02 * S);
    const cauldronLocalRimY = L.cauldronRimY - (L.tripodApexY - 0.02 * S);
    const potProfile = [
      [0, 0],
      [L.rCauldron * 0.62, 0.012 * S],
      [L.rCauldron * 0.96, L.cauldronH * 0.34],
      [L.rCauldron * 1.02, L.cauldronH * 0.62],
      [L.rCauldron * 0.88, L.cauldronH * 0.86],
      [L.rCauldron * 1.04, L.cauldronH],
      [L.rCauldron * 0.94, L.cauldronH],
      [L.rCauldron * 0.80, L.cauldronH * 0.84],
      [L.rCauldron * 0.78, L.cauldronH * 0.72],
      [0, L.cauldronH * 0.70]
    ];
    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile(potProfile, 18));
    const potMesh = markNamedPart(makeMesh('war_cauldron_body', potGeo, matIron));
    potMesh.position.set(0, cauldronLocalBotY, 0);
    cauldronOffset.add(potMesh);
    potGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0], [L.rCauldron * 0.82, 0], [L.rCauldron * 0.82, 0.024 * S], [L.rCauldron * 0.45, 0.032 * S], [0, 0.028 * S]
    ], 16);
    const stewMesh = makeMesh('cauldron_stew_surface', stewGeo, matStew);
    stewMesh.position.set(0, cauldronLocalBotY + L.cauldronH * 0.74, 0);
    cauldronOffset.add(stewMesh);
    stewGeo.dispose();

    const bailPts = [
      [-L.rCauldron * 0.96, cauldronLocalRimY - 0.012 * S, 0],
      [-L.rCauldron * 0.78, cauldronLocalRimY + 0.095 * S, 0],
      [0, cauldronLocalRimY + 0.145 * S, 0],
      [L.rCauldron * 0.78, cauldronLocalRimY + 0.095 * S, 0],
      [L.rCauldron * 0.96, cauldronLocalRimY - 0.012 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.012 * S, 12, 8, { capEnds: true });
    const bailMesh = makeMesh('cauldron_bail_handle', bailGeo, matBrass);
    cauldronOffset.add(bailMesh);
    bailGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 6, 5);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const riv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(ang) * L.rCauldron * 0.98, cauldronLocalBotY + L.cauldronH * 0.62, Math.sin(ang) * L.rCauldron * 0.98);
      cauldronOffset.add(riv);
    }
    rivetGeo.dispose();

    addAutoCollider(tripodGroup, {
      name: 'col_cooking_tripod',
      type: 'box',
      parentNode: tripodGroup,
      layer: 'prop'
    });
  }

  let sitLogPos = [-(L.rOuterStone + 0.24 * S), 0.18 * S, 0.22 * S];
  let rackSlotPos = [L.rOuterStone + 0.24 * S, 0.42 * S, -0.18 * S];

  if (hasSiegeGear) {
    const gearGroup = makeGroup('siege_camp_gear_group');
    animGroup.add(gearGroup);

    const rSitLog = 0.135 * S;
    const sitLen = 0.68 * S;
    const sitX = -L.rGearRing * 0.78;
    const sitZ = L.rGearRing * 0.66;
    const sitYaw = 0.62;
    const sitGeo = makeTaperedTube(
      [[-sitLen * 0.5, 0, 0], [0, 0.008 * S, 0], [sitLen * 0.5, 0, 0]],
      [rSitLog * 1.04, rSitLog, rSitLog * 0.96],
      8, 10, { capEnds: true }
    );
    const sitLog = markNamedPart(makeMesh('camp_sitting_log', sitGeo, matWood));
    sitLog.position.set(sitX, rSitLog * 0.98, sitZ);
    sitLog.rotation.y = sitYaw;
    gearGroup.add(sitLog);
    sitGeo.dispose();

    const mugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.088 * S], [0.040 * S, 0.088 * S], [0.036 * S, 0.015 * S], [0, 0.015 * S]
    ], 12));
    const mug = makeMesh('camp_brass_mug', mugGeo, matBrass);
    mug.position.set(sitX + Math.cos(sitYaw) * 0.18 * S, rSitLog * 1.92, sitZ - Math.sin(sitYaw) * 0.18 * S);
    gearGroup.add(mug);
    mugGeo.dispose();
    sitLogPos = [sitX - Math.cos(sitYaw) * 0.10 * S, rSitLog * 1.96, sitZ + Math.sin(sitYaw) * 0.10 * S];

    const stackGroup = makeGroup('firewood_stack_group');
    const stackX = -L.rGearRing * 0.64;
    const stackZ = -L.rGearRing * 0.76;
    stackGroup.position.set(stackX, 0, stackZ);
    stackGroup.rotation.y = -0.45;
    gearGroup.add(stackGroup);

    const rStackLog = 0.056 * S;
    const stackLen = 0.44 * S;
    const stackLogGeo = makeTaperedTube(
      [[0, 0, -stackLen * 0.5], [0, 0, stackLen * 0.5]],
      [rStackLog * 1.04, rStackLog * 0.96],
      6, 8, { capEnds: true }
    );
    const stackCoords = [
      [-rStackLog * 1.06, rStackLog],
      [rStackLog * 1.06, rStackLog],
      [0, rStackLog + rStackLog * Math.sqrt(3)]
    ];
    for (let i = 0; i < stackCoords.length; i++) {
      const [lx, ly] = stackCoords[i];
      const sLog = makeMesh(`reserve_log_${i + 1}`, stackLogGeo, matWood);
      sLog.position.set(lx, ly, 0);
      stackGroup.add(sLog);
    }
    stackLogGeo.dispose();

    const strapPts = [
      [-rStackLog * 2.15, rStackLog * 0.65, 0],
      [-rStackLog * 1.35, rStackLog * 2.45, 0],
      [0, rStackLog * 3.85, 0],
      [rStackLog * 1.35, rStackLog * 2.45, 0],
      [rStackLog * 2.15, rStackLog * 0.65, 0],
      [0, rStackLog * 0.10, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 16, 6, { closed: true, profile: 'strap', aspect: 2.2 });
    const strapMesh = makeMesh('reserve_log_strap', strapGeo, matLeather);
    stackGroup.add(strapMesh);
    strapGeo.dispose();

    const rackGroup = makeGroup('siege_shield_rack');
    const rackX = L.rGearRing * 0.76;
    const rackZ = -L.rGearRing * 0.54;
    rackGroup.position.set(rackX, 0, rackZ);
    rackGroup.rotation.y = -0.78;
    gearGroup.add(rackGroup);

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, L.smooth));
    const chock = makeMesh('shield_timber_chock', chockGeo, matCharWood);
    chock.position.set(0, 0.0275 * S, 0);
    rackGroup.add(chock);
    chockGeo.dispose();

    const shieldPts = [
      [-0.22 * S, 0.28 * S],
      [0.22 * S, 0.28 * S],
      [0.21 * S, -0.04 * S],
      [0.12 * S, -0.22 * S],
      [0, -0.31 * S],
      [-0.12 * S, -0.22 * S],
      [-0.21 * S, -0.04 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.042 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('siege_heater_shield', shieldGeo, matBanner));
    shieldMesh.position.set(0, 0.34 * S, 0.025 * S);
    shieldMesh.rotation.x = -0.24;
    rackGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.058 * S, 0.024 * S], [0.028 * S, 0.042 * S], [0, 0.048 * S]
    ], 14));
    const bossMesh = makeMesh('siege_shield_boss', bossGeo, matBrass);
    bossMesh.position.set(0, 0.35 * S, 0.048 * S);
    bossMesh.rotation.x = Math.PI * 0.5 - 0.24;
    rackGroup.add(bossMesh);
    bossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_siege_emblem_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, h * 0.14);
      ctx2d.lineTo(w * 0.84, h * 0.14);
      ctx2d.lineTo(w * 0.80, h * 0.58);
      ctx2d.lineTo(w * 0.50, h * 0.88);
      ctx2d.lineTo(w * 0.20, h * 0.58);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF2CC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VII', w * 0.5, h * 0.30, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('siege_shield_emblem', shieldMesh, matShieldDecal, [0.34 * S, 0.42 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: rackGroup
    });

    makeStrutBetween(
      'camp_spear_shaft',
      [0.14 * S, 0.02 * S, -0.06 * S],
      [0.24 * S, 1.18 * S, -0.18 * S],
      [0.017 * S, 0.015 * S],
      matWood,
      { embed: 0.015 * S, radialSeg: 8, parent: rackGroup }
    );
    const spearHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.14 * S], [0.036 * S, 0.02 * S], [0.018 * S, -0.03 * S], [-0.018 * S, -0.03 * S], [-0.036 * S, 0.02 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const spearHead = makeMesh('camp_spear_head', spearHeadGeo, matIron);
    spearHead.position.set(0.24 * S, 1.22 * S, -0.18 * S);
    spearHead.rotation.z = -0.08;
    rackGroup.add(spearHead);
    spearHeadGeo.dispose();

    rackSlotPos = [rackX, 0.48 * S, rackZ];

    addAutoCollider(gearGroup, {
      name: 'col_siege_gear',
      type: 'box',
      parentNode: gearGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.flameBaseY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  if (cauldronOffset) {
    addSocket('top_stack', cauldronOffset, [0, L.cauldronRimY - (L.tripodApexY - 0.02 * S), 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  } else {
    addSocket('top_stack', animGroup, [0, L.flameBaseY + L.flameMaxH, 0], [0, 0, 0], {
      accepts: ['vfx_status', 'prop_small']
    });
  }
  addSocket('slot_1', animGroup, sitLogPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, rackSlotPos, [0, -0.78, 0], {
    accepts: ['weapon_melee', 'shield', 'tool']
  });

  addAutoCollider(pitGroup, {
    name: 'col_fire_pit',
    type: 'box',
    parentNode: pitGroup,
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