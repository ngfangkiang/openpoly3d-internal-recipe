// Asset: stone_fire_pit_ring | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'stone_fire_pit_ring',
  name: 'Stone Fire Pit Ring',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'campfire', 'fire_pit', 'stone', 'hearth', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ember bed for fire VFX, cauldrons, or glowing runes',
    top_stack: 'Top of the cooking grate or central hearth for kettles, skillets, or pots',
    slot_1: 'Flat front-right hearth stone edge for camp mugs, bowls, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'river_cobble',
      options: ['river_cobble', 'mossy_granite', 'volcanic_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.80,
      step: 0.02
    },
    stoneCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 8,
      max: 14,
      step: 1
    },
    hasCookingGrate: {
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
      label: 'River Cobble Campfire',
      values: { colorway: 'river_cobble', accentColor: '', ringRadius: 0.62, stoneCount: 10, hasCookingGrate: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Trail Fire Pit',
      values: { colorway: 'mossy_granite', accentColor: '', ringRadius: 0.50, stoneCount: 8, hasCookingGrate: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Lodge Hearth Ring',
      values: { colorway: 'volcanic_basalt', accentColor: '', ringRadius: 0.80, stoneCount: 14, hasCookingGrate: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Night Campfire',
      values: { colorway: 'river_cobble', accentColor: '#FF9E2C', ringRadius: 0.65, stoneCount: 11, hasCookingGrate: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Mossy Hearth',
      values: { colorway: 'mossy_granite', accentColor: '#FF5722', ringRadius: 0.72, stoneCount: 12, hasCookingGrate: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_canvas_tent',
    'camp_log_bench',
    'cast_iron_camp_kettle',
    'camping_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['river_cobble', 'mossy_granite', 'volcanic_basalt'], 'river_cobble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.50, 0.80, 0.62);
  const stoneCount = clampInt(options.stoneCount, 8, 14, 10);
  const hasCookingGrate = options.hasCookingGrate !== undefined ? Boolean(options.hasCookingGrate) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, stoneCount, hasCookingGrate, nightMode, scale: scaleVal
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
    river_cobble: {
      stoneA: '#8A8F99', stoneB: '#6E747F', soil: '#5C4A3A', ash: '#3E4147',
      wood: '#8E5E36', bark: '#654023', charred: '#2B282A', iron: '#383E47',
      brass: '#D4A24C', enamel: '#C93B4B', moss: '#4E7A3E', ember: '#FF6A1A', flame: '#FF9E2C'
    },
    mossy_granite: {
      stoneA: '#7B8487', stoneB: '#5E686B', soil: '#4E4335', ash: '#3A3E42',
      wood: '#94673E', bark: '#5F3F26', charred: '#272629', iron: '#353C42',
      brass: '#CCA04E', enamel: '#3B8C5A', moss: '#4A8C3C', ember: '#FF6B22', flame: '#FFA733'
    },
    volcanic_basalt: {
      stoneA: '#545863', stoneB: '#3E424C', soil: '#3D3532', ash: '#2E3036',
      wood: '#7E502D', bark: '#4E311B', charred: '#222124', iron: '#2F343D',
      brass: '#E0A84B', enamel: '#2F6FD6', moss: '#647542', ember: '#FF4E1A', flame: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.river_cobble;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const rStone = clamp((2 * Math.PI * rRing) / (stoneCount * 2.08), 0.11 * S, 0.185 * S, 0.145 * S);
  const stoneH = rStone * 1.18;
  const rPad = rRing + rStone * 1.28;
  const rInner = Math.max(0.24 * S, rRing - rStone * 0.72);
  const padH = 0.036 * S;
  const grateY = stoneH * 1.48 + 0.08 * S;
  const grateHalfW = rRing * 0.86;
  const grateDepth = rRing * 0.82;
  const grateZ = -rRing * 0.16;
  const postH = grateY + 0.12 * S;
  const spareX = -(rRing + rStone * 1.15);
  const spareZ = -(rRing * 0.52);

  const L = strictLayout({
    S, rRing, rStone, stoneH, rPad, rInner, padH,
    grateY, grateHalfW, grateDepth, grateZ, postH, spareX, spareZ,
    stoneCount, hasCookingGrate, smoothness: roleProfile.smoothness || 2.35
  });

  const matStoneA = makeMat('mat_pit_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneB = makeMat('mat_pit_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSoil = makeMat('mat_pit_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matAsh = makeMat('mat_pit_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matWood = makeMat('mat_pit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
  });
  const matBark = makeMat('mat_pit_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matCharred = makeMat('mat_pit_charred', 'wood_natural', {
    color: pal.charred, roughness: 0.88, metalness: 0.02, microKind: 'bark'
  });
  const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_pit_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.18, metalness: 0.08, surfaceFinish: 'glossy'
  });
  const matLeather = makeMat('mat_pit_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matMoss = makeMat('mat_pit_moss', 'secondary_trim', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matEmber = makeMat('mat_fire_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_fire_flame', 'emissive_core', {
    color: flameHex, roughness: 0.32, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.15 : 0.85,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.river_cobble;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pit_stone_a) matByName.mat_pit_stone_a.color.set(p.stoneA);
    if (matByName.mat_pit_stone_b) matByName.mat_pit_stone_b.color.set(p.stoneB);
    if (matByName.mat_pit_soil) matByName.mat_pit_soil.color.set(p.soil);
    if (matByName.mat_pit_ash) matByName.mat_pit_ash.color.set(p.ash);
    if (matByName.mat_pit_wood) matByName.mat_pit_wood.color.set(p.wood);
    if (matByName.mat_pit_bark) matByName.mat_pit_bark.color.set(p.bark);
    if (matByName.mat_pit_charred) matByName.mat_pit_charred.color.set(p.charred);
    if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
    if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
    if (matByName.mat_pit_enamel) matByName.mat_pit_enamel.color.set(p.enamel);
    if (matByName.mat_pit_moss) matByName.mat_pit_moss.color.set(p.moss);
    if (matByName.mat_fire_ember) {
      matByName.mat_fire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_fire_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_fire_ember, eHex, 1.85);
    }
    if (matByName.mat_fire_flame) {
      matByName.mat_fire_flame.color.set(fHex);
      setDayEmissive(matByName.mat_fire_flame, fHex, 0.85);
      setNightEmissive(matByName.mat_fire_flame, fHex, 2.15);
    }
  });

  // 1. Earthen base pad, ash mound & glowing ember bed
  const soilGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad * 0.96, L.padH * 0.72],
    [L.rRing + L.rStone * 0.55, L.padH],
    [L.rInner * 0.92, L.padH * 0.62],
    [0, L.padH * 0.58]
  ], 22);
  const soilMesh = markNamedPart(makeMesh('pit_soil_bed', soilGeo, matSoil));
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rInner * 0.92, {
    wSeg: 14, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('pit_ash_mound', ashGeo, matAsh));
  ashMesh.position.set(0, L.padH * 0.55, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.rInner * 0.58, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.1, scaleX: 1.0, scaleY: 0.28, scaleZ: 0.96, seed: 23
  });
  const emberBed = markNamedPart(makeMesh('pit_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.padH * 0.92, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = L.rInner * (0.26 + (i % 3) * 0.14);
    const coalMat = i % 2 === 0 ? matEmber : matCharred;
    const coal = makeMesh(`pit_coal_${i + 1}`, coalGeo, coalMat, i % 2 !== 0);
    coal.position.set(Math.cos(ang) * dist, L.padH * 1.35 + (i % 2) * 0.015 * S, Math.sin(ang) * dist);
    coal.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    coal.scale.set(1.15, 0.65, 0.92);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 2. Primary sculpted cobblestone ring + secondary chinking stones & moss tufts
  let heroMugStonePos = [L.rRing * 0.72, L.stoneH * 0.95, L.rRing * 0.68];
  for (let i = 0; i < L.stoneCount; i++) {
    const frac = i / L.stoneCount;
    const ang = frac * Math.PI * 2 + 0.22;
    const jitterR = (rand() - 0.5) * 0.022 * S;
    const sx = 1.04 + (rand() - 0.5) * 0.18;
    const sy = 0.78 + (rand() - 0.5) * 0.16;
    const sz = 0.92 + (rand() - 0.5) * 0.14;
    const isHeroFlat = i === 1;
    const sGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rStone, {
      wSeg: 10, hSeg: 8,
      amp: isHeroFlat ? 0.07 : 0.13,
      freq: 2.1,
      scaleX: isHeroFlat ? 1.16 : sx,
      scaleY: isHeroFlat ? 0.84 : sy,
      scaleZ: isHeroFlat ? 1.08 : sz,
      seed: 100 + i * 17
    }));
    const sMat = i % 2 === 0 ? matStoneA : matStoneB;
    const stone = makeMesh(`pit_stone_${i + 1}`, sGeo, sMat);
    const px = Math.cos(ang) * (L.rRing + jitterR);
    const pz = Math.sin(ang) * (L.rRing + jitterR);
    const py = L.padH * 0.45 + L.rStone * (isHeroFlat ? 0.84 : sy) * 0.58;
    stone.position.set(px, py, pz);
    stone.rotation.set(
      isHeroFlat ? 0 : (rand() - 0.5) * 0.09,
      -ang + Math.PI * 0.5,
      isHeroFlat ? 0 : (rand() - 0.5) * 0.09
    );
    if (i === 0) markNamedPart(stone);
    animGroup.add(stone);
    sGeo.dispose();

    if (isHeroFlat) {
      heroMugStonePos = [px, py + L.rStone * 0.84 * 0.82, pz];
    }
  }

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.65;
    const rChink = L.rStone * (0.42 + (i % 2) * 0.10);
    const cGeo = makeSmoothBlob(rChink, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.95, seed: 220 + i * 13
    });
    const chink = makeMesh(`pit_chink_stone_${i + 1}`, cGeo, i % 2 === 0 ? matStoneB : matStoneA);
    const dist = L.rRing + L.rStone * 0.78;
    chink.position.set(Math.cos(ang) * dist, L.padH * 0.45 + rChink * 0.36, Math.sin(ang) * dist);
    chink.rotation.set(0.05 * i, ang, -0.04 * i);
    animGroup.add(chink);
    cGeo.dispose();
  }

  for (let i = 0; i < 3; i++) {
    const ang = [2.4, 3.6, 5.1][i];
    const mGeo = makeSmoothBlob(0.055 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.0, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.1, seed: 310 + i * 9
    });
    const moss = makeMesh(`pit_moss_tuft_${i + 1}`, mGeo, matMoss);
    const dist = L.rRing + L.rStone * 0.65;
    moss.position.set(Math.cos(ang) * dist, L.padH * 0.85, Math.sin(ang) * dist);
    moss.rotation.y = ang;
    animGroup.add(moss);
    mGeo.dispose();
  }

  // 3. Firewood logs & kindling stacked over the ember bed
  const logConfigs = [
    { a: 0.25, len: L.rInner * 1.42, r: 0.052 * S, tilt: 0.34, yBase: L.padH + 0.04 * S },
    { a: 1.48, len: L.rInner * 1.38, r: 0.048 * S, tilt: 0.38, yBase: L.padH + 0.05 * S },
    { a: 2.75, len: L.rInner * 1.44, r: 0.050 * S, tilt: 0.35, yBase: L.padH + 0.045 * S },
    { a: 4.02, len: L.rInner * 1.36, r: 0.046 * S, tilt: 0.40, yBase: L.padH + 0.052 * S },
    { a: 5.25, len: L.rInner * 1.30, r: 0.044 * S, tilt: 0.32, yBase: L.padH + 0.06 * S }
  ];
  for (let i = 0; i < logConfigs.length; i++) {
    const cfg = logConfigs[i];
    const dx = Math.cos(cfg.a);
    const dz = Math.sin(cfg.a);
    const p0 = [dx * cfg.len * 0.56, cfg.yBase, dz * cfg.len * 0.56];
    const p1 = [dx * cfg.len * 0.14, cfg.yBase + Math.sin(cfg.tilt) * cfg.len * 0.48, dz * cfg.len * 0.14];
    const p2 = [-dx * cfg.len * 0.22, cfg.yBase + Math.sin(cfg.tilt) * cfg.len * 0.78, -dz * cfg.len * 0.22];
    const logGeo = makeTaperedTube([p0, p1, p2], [cfg.r, cfg.r * 0.94, cfg.r * 0.80], 10, 8, { capEnds: true });
    const logMesh = makeMesh(`pit_firewood_log_${i + 1}`, logGeo, i % 2 === 0 ? matBark : matWood);
    if (i === 0) markNamedPart(logMesh);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.85;
    const dx = Math.cos(ang);
    const dz = Math.sin(ang);
    const kGeo = makeTaperedTube(
      [
        [dx * L.rInner * 0.58, L.padH + 0.025 * S, dz * L.rInner * 0.58],
        [-dx * L.rInner * 0.12, L.padH + 0.11 * S, -dz * L.rInner * 0.12]
      ],
      [0.022 * S, 0.015 * S], 6, 6, { capEnds: true }
    );
    const kindling = makeMesh(`pit_kindling_${i + 1}`, kGeo, matCharred);
    animGroup.add(kindling);
    kGeo.dispose();
  }

  // 4. Stylized campfire flames inside beacon_core pivot
  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.padH + 0.09 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.015 * S, bobHz: 1.4 }
  }));

  const flameSpecs = [
    { pts: [[0, 0, 0], [0.02 * S, 0.15 * S, 0.01 * S], [-0.015 * S, 0.30 * S, -0.01 * S], [0.01 * S, 0.42 * S, 0]], rads: [0.11 * S, 0.095 * S, 0.048 * S, 0.006 * S], mat: matFlame },
    { pts: [[0.06 * S, 0, 0.04 * S], [0.08 * S, 0.12 * S, 0.05 * S], [0.03 * S, 0.25 * S, 0.02 * S]], rads: [0.065 * S, 0.052 * S, 0.006 * S], mat: matEmber },
    { pts: [[-0.06 * S, 0, -0.03 * S], [-0.08 * S, 0.13 * S, -0.04 * S], [-0.03 * S, 0.27 * S, -0.01 * S]], rads: [0.068 * S, 0.050 * S, 0.006 * S], mat: matFlame },
    { pts: [[-0.03 * S, 0, 0.06 * S], [-0.04 * S, 0.10 * S, 0.07 * S], [0.0, 0.21 * S, 0.03 * S]], rads: [0.055 * S, 0.042 * S, 0.005 * S], mat: matEmber }
  ];
  for (let i = 0; i < flameSpecs.length; i++) {
    const fs = flameSpecs[i];
    const fGeo = makeTaperedTube(fs.pts, fs.rads, 10, 8, { capEnds: true });
    const fMesh = makeMesh(`pit_flame_tongue_${i + 1}`, fGeo, fs.mat, false);
    beaconCore.add(fMesh);
    fGeo.dispose();
  }

  // 5. Optional forged iron cooking grate assembly (structure knob)
  let grateGroup = null;
  if (L.hasCookingGrate) {
    grateGroup = new THREE.Group();
    grateGroup.name = 'cooking_grate_group';
    animGroup.add(grateGroup);

    const postX = L.grateHalfW + 0.025 * S;
    const postGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, L.postH, 8);
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.052 * S, 0.012 * S, 1, L.smoothness));
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const post = makeMesh(`grate_post_${side}`, postGeo, matIron);
      post.position.set(sx * postX, L.postH * 0.5, L.grateZ);
      grateGroup.add(post);

      const finial = makeMesh(`grate_finial_${side}`, finialGeo, matBrass);
      finial.position.set(sx * postX, L.postH + 0.016 * S, L.grateZ);
      grateGroup.add(finial);

      const collar = makeMesh(`grate_collar_${side}`, new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.048 * S, 8), matIron);
      collar.position.set(sx * postX, L.grateY, L.grateZ);
      grateGroup.add(collar);
    }
    postGeo.dispose();
    finialGeo.dispose();

    const railZFront = L.grateZ + L.grateDepth * 0.5;
    const railZBack = L.grateZ - L.grateDepth * 0.5;
    const frontRail = markNamedPart(makeStrutBetween(
      'grate_rail_front', [-L.grateHalfW, L.grateY, railZFront], [L.grateHalfW, L.grateY, railZFront],
      0.014 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: grateGroup }
    ));
    makeStrutBetween(
      'grate_rail_back', [-L.grateHalfW, L.grateY, railZBack], [L.grateHalfW, L.grateY, railZBack],
      0.014 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: grateGroup }
    );
    makeStrutBetween(
      'grate_rail_l', [L.grateHalfW, L.grateY, railZBack], [L.grateHalfW, L.grateY, railZFront],
      0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: grateGroup }
    );
    makeStrutBetween(
      'grate_rail_r', [-L.grateHalfW, L.grateY, railZBack], [-L.grateHalfW, L.grateY, railZFront],
      0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: grateGroup }
    );
    makeStrutBetween(
      'grate_brace_l', [postX, L.grateY, L.grateZ], [L.grateHalfW, L.grateY, L.grateZ],
      0.016 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: grateGroup }
    );
    makeStrutBetween(
      'grate_brace_r', [-postX, L.grateY, L.grateZ], [-L.grateHalfW, L.grateY, L.grateZ],
      0.016 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: grateGroup }
    );

    const barCount = 5;
    for (let b = 0; b < barCount; b++) {
      const t = (b + 1) / (barCount + 1);
      const bx = -L.grateHalfW + t * (L.grateHalfW * 2);
      makeStrutBetween(
        `grate_bar_${b + 1}`,
        [bx, L.grateY + 0.006 * S, railZBack],
        [bx, L.grateY + 0.006 * S, railZFront],
        0.008 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: grateGroup }
      );
    }
    void frontRail;
  }

  // 6. Hero asymmetric camp details: enamel mug on hero stone, spare firewood bundle & forged poker
  const rMug = 0.052 * S;
  const mugH = 0.095 * S;
  const mugGeo = makeLatheProfile([
    [0, 0],
    [rMug * 0.92, 0],
    [rMug, 0.012 * S],
    [rMug * 1.02, mugH - 0.012 * S],
    [rMug * 0.94, mugH],
    [rMug * 0.84, mugH],
    [rMug * 0.82, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const mugBody = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matEnamel));
  mugBody.position.set(heroMugStonePos[0], heroMugStonePos[1] - 0.010 * S, heroMugStonePos[2]);
  animGroup.add(mugBody);
  mugGeo.dispose();

  const mugRimGeo = new THREE.TorusGeometry(rMug * 0.95, 0.006 * S, 6, 14);
  const mugRim = makeMesh('camp_mug_rim', mugRimGeo, matBrass);
  mugRim.rotation.x = Math.PI * 0.5;
  mugRim.position.set(heroMugStonePos[0], heroMugStonePos[1] - 0.010 * S + mugH - 0.004 * S, heroMugStonePos[2]);
  animGroup.add(mugRim);
  mugRimGeo.dispose();

  const mugHandleGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12, Math.PI * 1.15);
  const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matEnamel);
  mugHandle.position.set(heroMugStonePos[0] + rMug * 0.95, heroMugStonePos[1] - 0.010 * S + mugH * 0.52, heroMugStonePos[2]);
  mugHandle.rotation.z = -Math.PI * 0.55;
  animGroup.add(mugHandle);
  mugHandleGeo.dispose();

  // Spare stacked firewood bundle (back-left outer ground, zero clipping)
  const rSpare = 0.056 * S;
  const spareLen = 0.44 * S;
  const spareLogGeo = makeTaperedTube(
    [[0, 0, -spareLen * 0.5], [0.008 * S, 0.005 * S, 0], [0, 0, spareLen * 0.5]],
    [rSpare, rSpare * 0.95, rSpare * 0.92], 8, 8, { capEnds: true }
  );
  const spareOffsets = [
    [-rSpare * 1.05, rSpare * 0.92, 0],
    [rSpare * 1.05, rSpare * 0.92, 0.02 * S],
    [0, rSpare * (0.92 + Math.sqrt(3) * 0.96), -0.01 * S]
  ];
  for (let i = 0; i < spareOffsets.length; i++) {
    const so = spareOffsets[i];
    const sLog = makeMesh(`spare_firewood_${i + 1}`, spareLogGeo, i === 2 ? matWood : matBark);
    sLog.position.set(L.spareX + so[0], so[1], L.spareZ + so[2]);
    sLog.rotation.y = 0.42;
    if (i === 0) markNamedPart(sLog);
    animGroup.add(sLog);
  }
  spareLogGeo.dispose();

  const strapGeo = makeTaperedTube([
    [L.spareX - rSpare * 2.15, rSpare * 0.55, L.spareZ],
    [L.spareX - rSpare * 1.25, rSpare * 2.55, L.spareZ],
    [L.spareX, rSpare * 3.45, L.spareZ],
    [L.spareX + rSpare * 1.25, rSpare * 2.55, L.spareZ],
    [L.spareX + rSpare * 2.15, rSpare * 0.55, L.spareZ],
    [L.spareX, rSpare * 0.15, L.spareZ]
  ], 0.014 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.8 });
  const strapMesh = makeMesh('spare_firewood_strap', strapGeo, matLeather);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  // Forged iron fire poker propped securely against front-left stone
  const pokerBot = [L.rRing + L.rStone * 1.08, 0.015 * S, L.rRing * 0.32];
  const pokerTop = [L.rRing * 0.72, L.stoneH * 1.92, L.rRing * 0.12];
  markNamedPart(makeStrutBetween('camp_fire_poker', pokerBot, pokerTop, 0.011 * S, matIron, {
    embed: 0.008 * S, radialSeg: 6, parent: animGroup
  }));
  const pokerHandle = makeMesh('camp_poker_handle', makeRoundedBox(0.036 * S, 0.11 * S, 0.036 * S, 0.012 * S, 1, 2.4), matWood);
  pokerHandle.position.set(pokerTop[0], pokerTop[1], pokerTop[2]);
  pokerHandle.rotation.z = 0.55;
  animGroup.add(pokerHandle);

  // Small trail hearth plaque on front outer stone rim with canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, L.smoothness));
  const plaqueMesh = markNamedPart(makeMesh('camp_hearth_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.padH + 0.068 * S, L.rRing + L.rStone * 0.96);
  plaqueMesh.rotation.x = -0.22;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_camp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 04', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('camp_plaque_label', plaqueMesh, matPlaqueDecal, [0.155 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.padH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasCookingGrate ? L.grateY + 0.015 * S : L.stoneH + 0.12 * S, L.hasCookingGrate ? L.grateZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [heroMugStonePos[0] - 0.08 * S, heroMugStonePos[1], heroMugStonePos[2] + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fire_pit_ring',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (grateGroup) {
    addAutoCollider(grateGroup, {
      name: 'col_cooking_grate',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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