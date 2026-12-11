// Asset: wooden_water_trough | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'wooden_water_trough',
  name: 'Wooden Water Trough',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'interactive_pump', 'water_source', 'customizable_colorway'],
  sceneTags: ['camp', 'outdoor', 'farm', 'ranch', 'water', 'trough', 'wood', 'pump', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside trough water basin for floating props, buckets, or water status VFX',
    slot_1: 'Right-end rim perch for hanging a ladle, rag, or small camp prop',
    top_stack: 'Pump spout outlet anchor for water stream or splash VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_ranch',
      options: ['cedar_ranch', 'weathered_oak', 'mossy_stone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.00,
      max: 1.80,
      step: 0.08
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_station',
      options: ['minimal', 'lantern_only', 'bucket_only', 'full_station']
    },
    pumpAmount: {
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
      label: 'Cedar Ranch Trough',
      values: { colorway: 'cedar_ranch', accentColor: '', troughLength: 1.36, accessoryKit: 'full_station', pumpAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Trough',
      values: { colorway: 'weathered_oak', accentColor: '', troughLength: 1.00, accessoryKit: 'minimal', pumpAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Stable Trough',
      values: { colorway: 'weathered_oak', accentColor: '', troughLength: 1.80, accessoryKit: 'full_station', pumpAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Stone Trough',
      values: { colorway: 'mossy_stone', accentColor: '#FF9E2C', troughLength: 1.44, accessoryKit: 'lantern_only', pumpAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Spring Bucket Trough',
      values: { colorway: 'mossy_stone', accentColor: '#00E5FF', troughLength: 1.20, accessoryKit: 'bucket_only', pumpAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_water_bucket',
    'cast_iron_hand_pump',
    'ranch_hay_bale_stack',
    'camp_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_ranch', 'weathered_oak', 'mossy_stone'], 'cedar_ranch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.00, 1.80, 1.36);
  const accessoryKit = pick(options.accessoryKit, ['minimal', 'lantern_only', 'bucket_only', 'full_station'], 'full_station');
  const pumpAmount = clamp(options.pumpAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, accessoryKit, pumpAmount, nightMode, scale: scaleVal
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
    cedar_ranch:   { wood: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', brass: '#D4A24C', grip: '#C93B4B', water: '#4EC2E0', bed: '#2D6B7A', lantern: '#FF9E2C' },
    weathered_oak: { wood: '#7E654B', trim: '#54412E', iron: '#343A42', brass: '#C69748', grip: '#B84A39', water: '#48B0C8', bed: '#2C5C68', lantern: '#FFB24A' },
    mossy_stone:   { wood: '#7A828E', trim: '#58626E', iron: '#2F353D', brass: '#C9A45A', grip: '#3B8C5A', water: '#56D0E8', bed: '#2F6E64', lantern: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_ranch;
  const glowHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const legH = 0.24 * S;
  const troughW = troughLength * S;
  const troughH = 0.38 * S;
  const troughD = 0.62 * S;
  const wallT = 0.058 * S;
  const cavityDepth = troughH * 0.78;
  const troughBotY = legH;
  const troughTopY = troughBotY + troughH;
  const innerW = troughW - wallT * 2;
  const innerD = troughD - wallT * 2;
  const cavityFloorY = troughTopY - cavityDepth;
  const waterY = troughTopY - 0.072 * S;
  const pumpX = -troughW * 0.5 - 0.048 * S;
  const pumpBaseY = troughTopY + 0.02 * S;
  const pumpH = 0.42 * S;
  const rPump = 0.052 * S;
  const leverPivotX = pumpX - 0.055 * S;
  const leverPivotY = pumpBaseY + pumpH * 0.78;
  const spoutBaseY = pumpBaseY + pumpH * 0.56;
  const spoutTipX = -troughW * 0.5 + wallT + 0.14 * S;
  const spoutTipY = troughTopY + 0.19 * S;
  const rBucket = 0.145 * S;
  const bucketH = 0.27 * S;
  const hasLantern = accessoryKit === 'full_station' || accessoryKit === 'lantern_only';
  const hasBucket = accessoryKit === 'full_station' || accessoryKit === 'bucket_only';

  const L = strictLayout({
    S, smooth, legH, troughW, troughH, troughD, wallT, cavityDepth,
    troughBotY, troughTopY, innerW, innerD, cavityFloorY, waterY,
    pumpX, pumpBaseY, pumpH, rPump, leverPivotX, leverPivotY,
    spoutBaseY, spoutTipX, spoutTipY, rBucket, bucketH, hasLantern, hasBucket
  });

  const matBody = makeMat('mat_trough_body', 'wood_natural', {
    color: pal.wood,
    roughness: colorway === 'mossy_stone' ? 0.86 : 0.76,
    metalness: 0.02,
    microKind: colorway === 'mossy_stone' ? 'stone' : 'wood',
    weathering: 'subtle'
  });
  const matTrimWood = makeMat('mat_trough_trim_wood', 'wood_natural', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_pump_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matWaterBed = makeMat('mat_water_bed', 'stone_mineral', {
    color: pal.bed,
    roughness: 0.28,
    metalness: 0.08
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.80,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matRipple = makeMat('mat_water_ripple', 'glass_clear', {
    color: '#D8F6FF',
    roughness: 0.12,
    metalness: 0.05,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_ranch;
    const gHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_trough_body) matByName.mat_trough_body.color.set(p.wood);
    if (matByName.mat_trough_trim_wood) matByName.mat_trough_trim_wood.color.set(p.trim);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_pump_grip) matByName.mat_pump_grip.color.set(p.grip);
    if (matByName.mat_water_bed) matByName.mat_water_bed.color.set(p.bed);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // Primary hollow trough basin
  const basinGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.troughBotY + L.troughH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Top rim cap rails (non-overlapping corners)
  const rimThick = 0.024 * S;
  const rimW = L.wallT + 0.018 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.022 * S, rimThick, rimW, 0.008 * S, 2, L.smooth));
  for (const [idx, sz] of [-1, 1].entries()) {
    const rail = makeMesh(`trough_rim_fb_${idx}`, rimFBGeo, matTrimWood);
    rail.position.set(0, L.troughTopY + rimThick * 0.45, sz * (L.troughD * 0.5 - L.wallT * 0.5 + 0.004 * S));
    animGroup.add(rail);
  }
  rimFBGeo.dispose();

  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, rimThick, L.troughD - rimW * 2 - 0.004 * S, 0.008 * S, 2, L.smooth));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rail = makeMesh(`trough_rim_lr_${idx}`, rimLRGeo, matTrimWood);
    rail.position.set(sx * (L.troughW * 0.5 - L.wallT * 0.5 + 0.004 * S), L.troughTopY + rimThick * 0.45, 0);
    animGroup.add(rail);
  }
  rimLRGeo.dispose();

  // Corner iron L-brackets, horizontal cinch bands, and 1.5x domed rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, L.troughH - 0.024 * S, 0.050 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cMesh = makeMesh(`trough_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      cMesh.position.set(sx * (L.troughW * 0.5 - 0.014 * S), L.troughBotY + L.troughH * 0.5, sz * (L.troughD * 0.5 - 0.014 * S));
      animGroup.add(cMesh);

      for (const [ryIdx, ryFrac] of [0.28, 0.74].entries()) {
        const riv = makeMesh(`trough_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.troughW * 0.5 - 0.014 * S), L.troughBotY + L.troughH * ryFrac, sz * (L.troughD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGeo.dispose();

  const bandFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW - 0.036 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const bandLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.034 * S, L.troughD - 0.036 * S, 0.004 * S, 1, 2.6));
  for (const [bIdx, yFrac] of [0.28, 0.74].entries()) {
    const by = L.troughBotY + L.troughH * yFrac;
    for (const sz of [-1, 1]) {
      const bFB = makeMesh(`trough_band_fb_${bIdx}_${sz > 0 ? 'f' : 'b'}`, bandFBGeo, matIron);
      bFB.position.set(0, by, sz * (L.troughD * 0.5 + 0.003 * S));
      animGroup.add(bFB);
    }
    for (const sx of [-1, 1]) {
      const bLR = makeMesh(`trough_band_lr_${bIdx}_${sx > 0 ? 'r' : 'l'}`, bandLRGeo, matIron);
      bLR.position.set(sx * (L.troughW * 0.5 + 0.003 * S), by, 0);
      animGroup.add(bLR);
    }
  }
  bandFBGeo.dispose();
  bandLRGeo.dispose();
  rivetGeo.dispose();

  // Heavy timber trestle legs, floor skids, saddle beams, and cross stretcher
  const skidH = 0.054 * S;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, skidH, L.troughD * 0.96, 0.010 * S, 2, L.smooth));
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.legH - skidH + 0.028 * S, 0.082 * S, 0.010 * S, 1, L.smooth));
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.048 * S, L.troughD * 0.92, 0.009 * S, 1, L.smooth));
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4));

  for (const [tIdx, sx] of [-1, 1].entries()) {
    const tx = sx * (L.troughW * 0.31);
    const skid = markNamedPart(makeMesh(`trough_skid_${tIdx}`, skidGeo, matTrimWood));
    skid.position.set(tx, skidH * 0.5, 0);
    animGroup.add(skid);

    const saddle = makeMesh(`trough_saddle_${tIdx}`, saddleGeo, matTrimWood);
    saddle.position.set(tx, L.legH - 0.012 * S, 0);
    animGroup.add(saddle);

    for (const sz of [-1, 1]) {
      const riser = makeMesh(`trough_riser_${tIdx}_${sz > 0 ? 'f' : 'b'}`, riserGeo, matTrimWood);
      riser.position.set(tx, skidH + (L.legH - skidH) * 0.5, sz * (L.troughD * 0.30));
      riser.rotation.z = (rand() - 0.5) * 0.03;
      animGroup.add(riser);
    }

    const peg = makeMesh(`trough_stretcher_peg_${tIdx}`, pegGeo, matIron);
    peg.position.set(tx + sx * 0.056 * S, 0.115 * S, 0);
    animGroup.add(peg);
  }
  skidGeo.dispose();
  riserGeo.dispose();
  saddleGeo.dispose();
  pegGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW * 0.68, 0.058 * S, 0.068 * S, 0.009 * S, 1, L.smooth));
  const stretcher = markNamedPart(makeMesh('trough_stretcher_beam', stretcherGeo, matTrimWood));
  stretcher.position.set(0, 0.115 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // Interior wet bed, water surface, ripples, and resting wooden dipper
  const bedGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.020 * S, L.innerD - 0.008 * S, 0.004 * S, 1, 2.2);
  const bedMesh = makeMesh('trough_water_bed', bedGeo, matWaterBed);
  bedMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const waterGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.022 * S, L.innerD - 0.010 * S, 0.006 * S, 1, 2.2);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  for (const [rIdx, rRipple] of [0.055 * S, 0.105 * S].entries()) {
    const ripGeo = new THREE.TorusGeometry(rRipple, 0.0045 * S, 6, 18);
    const rip = makeMesh(`water_ripple_${rIdx}`, ripGeo, matRipple, false);
    rip.rotation.x = Math.PI / 2;
    rip.position.set(L.spoutTipX, L.waterY + 0.013 * S, 0);
    animGroup.add(rip);
    ripGeo.dispose();
  }

  // Floating wooden water dipper near right side of basin
  const dipperBowlGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0.006 * S], [0.068 * S, 0.048 * S],
    [0.060 * S, 0.052 * S], [0.044 * S, 0.014 * S], [0, 0.012 * S]
  ], 14);
  const dipperBowl = markNamedPart(makeMesh('trough_dipper_bowl', dipperBowlGeo, matTrimWood));
  dipperBowl.position.set(L.innerW * 0.24, L.waterY - 0.006 * S, -L.innerD * 0.10);
  dipperBowl.rotation.set(0.08, -0.35, -0.10);
  animGroup.add(dipperBowl);
  dipperBowlGeo.dispose();

  const dipperHandleGeo = makeTaperedTube([
    [L.innerW * 0.24 + 0.052 * S, L.waterY + 0.032 * S, -L.innerD * 0.10],
    [L.innerW * 0.36, L.troughTopY + 0.028 * S, -L.innerD * 0.02],
    [L.troughW * 0.5 + 0.04 * S, L.troughTopY + 0.052 * S, 0.02 * S]
  ], [0.011 * S, 0.013 * S, 0.014 * S], 10, 8);
  const dipperHandle = makeMesh('trough_dipper_handle', dipperHandleGeo, matTrimWood);
  animGroup.add(dipperHandle);
  dipperHandleGeo.dispose();

  // Right-end drainage bung plug and iron pull ring
  const bungGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const bungMesh = markNamedPart(makeMesh('trough_drain_bung', bungGeo, matTrimWood));
  bungMesh.rotation.z = -Math.PI / 2;
  bungMesh.position.set(L.troughW * 0.5 - 0.008 * S, L.troughBotY + 0.085 * S, 0);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const bungRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
  const bungRing = makeMesh('trough_drain_ring', bungRingGeo, matBrass);
  bungRing.rotation.y = Math.PI / 2;
  bungRing.position.set(L.troughW * 0.5 + 0.038 * S, L.troughBotY + 0.072 * S, 0);
  animGroup.add(bungRing);
  bungRingGeo.dispose();

  // Front maker's plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_trough_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DEB3';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH SPRING', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('EST. 1884', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('trough_front_plaque', basinMesh, matPlaqueDecal, [0.34 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Cast-iron hand pump standpipe & articulated lever_pivot (left end hero asymmetry)
  const pumpPostH = L.troughTopY + 0.03 * S;
  const pumpPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, pumpPostH, 0.14 * S, 0.012 * S, 2, L.smooth));
  const pumpPost = markNamedPart(makeMesh('pump_mount_post', pumpPostGeo, matTrimWood));
  pumpPost.position.set(L.pumpX, pumpPostH * 0.5, 0);
  animGroup.add(pumpPost);
  pumpPostGeo.dispose();

  const pumpShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.17 * S, 0.008 * S, 1, 2.6));
  const pumpShoe = makeMesh('pump_post_shoe', pumpShoeGeo, matIron);
  pumpShoe.position.set(L.pumpX, 0.018 * S, 0);
  animGroup.add(pumpShoe);
  pumpShoeGeo.dispose();

  const pumpBarrelGeo = makeLatheProfile([
    [0, 0], [L.rPump * 1.48, 0], [L.rPump * 1.48, 0.028 * S], [L.rPump * 1.15, 0.048 * S],
    [L.rPump * 0.94, 0.08 * S], [L.rPump * 0.94, L.pumpH * 0.42],
    [L.rPump * 1.18, L.pumpH * 0.48], [L.rPump * 1.18, L.pumpH * 0.78],
    [L.rPump * 0.98, L.pumpH * 0.88], [L.rPump * 0.72, L.pumpH * 0.96],
    [L.rPump * 0.28, L.pumpH], [0, L.pumpH]
  ], 16);
  const pumpBarrel = markNamedPart(makeMesh('pump_iron_barrel', pumpBarrelGeo, matIron));
  pumpBarrel.position.set(L.pumpX, L.pumpBaseY, 0);
  animGroup.add(pumpBarrel);
  pumpBarrelGeo.dispose();

  const pumpFinialGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const pumpFinial = makeMesh('pump_brass_finial', pumpFinialGeo, matBrass);
  pumpFinial.position.set(L.pumpX, L.pumpBaseY + L.pumpH + 0.014 * S, 0);
  animGroup.add(pumpFinial);
  pumpFinialGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [L.pumpX + L.rPump * 0.65, L.spoutBaseY, 0],
    [L.pumpX + 0.13 * S, L.spoutBaseY + 0.022 * S, 0],
    [L.spoutTipX, L.spoutTipY + 0.022 * S, 0],
    [L.spoutTipX + 0.015 * S, L.spoutTipY, 0]
  ], [0.028 * S, 0.024 * S, 0.020 * S, 0.018 * S], 14, 10);
  const spoutMesh = markNamedPart(makeMesh('pump_water_spout', spoutGeo, matIron));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const nozzleGeo = new THREE.TorusGeometry(0.021 * S, 0.006 * S, 8, 12);
  const nozzleMesh = makeMesh('pump_spout_nozzle', nozzleGeo, matBrass);
  nozzleMesh.rotation.x = Math.PI / 2;
  nozzleMesh.position.set(L.spoutTipX + 0.012 * S, L.spoutTipY + 0.006 * S, 0);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  if (pumpAmount > 0.05) {
    const streamGeo = makeTaperedTube([
      [L.spoutTipX + 0.012 * S, L.spoutTipY + 0.010 * S, 0],
      [L.spoutTipX + 0.036 * S, (L.spoutTipY + L.waterY) * 0.54, 0],
      [L.spoutTipX + 0.048 * S, L.waterY - 0.012 * S, 0]
    ], [0.012 * S, 0.015 * S, 0.018 * S], 10, 8);
    const streamMesh = markNamedPart(makeMesh('pump_water_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();
  }

  // Pump clevis yoke connecting barrel to lever_pivot
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.046 * S, 0.006 * S, 1, 2.4));
  const clevisMesh = makeMesh('pump_clevis_yoke', clevisGeo, matIron);
  clevisMesh.position.set(L.pumpX - L.rPump * 0.85, L.leverPivotY, 0);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, 0], {
    role: 'pump_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-42, 35] },
    defaultOpenRatio: pumpAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, -pumpAmount * 0.58] });

  const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.064 * S, 10);
  const pinMesh = makeMesh('pump_lever_pin', pinGeo, matBrass);
  pinMesh.rotation.x = Math.PI / 2;
  leverOffset.add(pinMesh);
  pinGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.035 * S, 0.012 * S, 0],
    [0, 0, 0],
    [-0.14 * S, -0.055 * S, 0],
    [-0.27 * S, -0.155 * S, 0],
    [-0.36 * S, -0.185 * S, 0]
  ], [0.014 * S, 0.017 * S, 0.015 * S, 0.014 * S, 0.015 * S], 14, 10);
  const leverArm = markNamedPart(makeMesh('pump_lever_arm', leverArmGeo, matIron));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.008 * S], [0.028 * S, 0.055 * S],
    [0.026 * S, 0.115 * S], [0.018 * S, 0.135 * S], [0, 0.140 * S]
  ], 12);
  const gripMesh = markNamedPart(makeMesh('pump_lever_grip', gripGeo, matGrip));
  gripMesh.rotation.z = Math.PI * 0.60;
  gripMesh.position.set(-0.345 * S, -0.180 * S, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // Optional forged-iron lantern post & hanging brass lantern
  if (L.hasLantern) {
    const postX = L.troughW * 0.5 + 0.044 * S;
    const postZ = -L.troughD * 0.34;
    const postH = L.troughTopY + 0.68 * S;

    const lPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, postH, 0.072 * S, 0.010 * S, 2, L.smooth));
    const lPost = markNamedPart(makeMesh('lantern_timber_post', lPostGeo, matTrimWood));
    lPost.position.set(postX, postH * 0.5, postZ);
    animGroup.add(lPost);
    lPostGeo.dispose();

    const lShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.007 * S, 1, 2.5));
    const lShoe = makeMesh('lantern_post_shoe', lShoeGeo, matIron);
    lShoe.position.set(postX, 0.016 * S, postZ);
    animGroup.add(lShoe);
    lShoeGeo.dispose();

    const lStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.092 * S, 0.005 * S, 1, 2.4));
    const lStrap = makeMesh('lantern_post_strap', lStrapGeo, matIron);
    lStrap.position.set(postX - 0.018 * S, L.troughBotY + L.troughH * 0.74, postZ);
    animGroup.add(lStrap);
    lStrapGeo.dispose();

    const hookZ = postZ + 0.25 * S;
    const hookY = postH - 0.03 * S;
    const crookGeo = makeTaperedTube([
      [postX, postH - 0.14 * S, postZ],
      [postX, postH + 0.03 * S, postZ + 0.04 * S],
      [postX, postH + 0.055 * S, postZ + 0.16 * S],
      [postX, hookY, hookZ]
    ], [0.014 * S, 0.013 * S, 0.011 * S, 0.010 * S], 14, 8);
    const crookMesh = markNamedPart(makeMesh('lantern_iron_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const lanternTopY = hookY - 0.075 * S;
    const chainMesh = makeStrutBetween('lantern_chain_link', [postX, hookY + 0.006 * S, hookZ], [postX, lanternTopY - 0.012 * S, hookZ], 0.007 * S, matIron, { embed: 0.008 * S, radialSeg: 8, parent: animGroup });
    markNamedPart(chainMesh);

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.056 * S, 0.032 * S], [0.024 * S, 0.052 * S], [0, 0.056 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(postX, lanternTopY - 0.048 * S, hookZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.052 * S, 0.055 * S], [0.044 * S, 0.110 * S], [0, 0.110 * S]
    ], 12);
    const lanCore = markNamedPart(makeMesh('lantern_glow_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(postX, lanternTopY - 0.155 * S, hookZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.064 * S, 0.026 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(postX, lanternTopY - 0.188 * S, hookZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ang = (g * Math.PI) / 2 + Math.PI / 4;
      const gx = postX + Math.cos(ang) * 0.058 * S;
      const gz = hookZ + Math.sin(ang) * 0.058 * S;
      makeStrutBetween(`lantern_guard_${g}`, [gx, lanternTopY - 0.156 * S, gz], [gx, lanternTopY - 0.044 * S, gz], 0.005 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    }
  }

  // Optional wooden side bucket (sum-of-radii spaced clear of trough & drain bung)
  if (L.hasBucket) {
    const buckX = L.troughW * 0.5 + L.rBucket + 0.095 * S;
    const buckZ = L.troughD * 0.24;

    const bucketGeo = makeLatheProfile([
      [0, 0], [L.rBucket * 0.78, 0], [L.rBucket, L.bucketH],
      [L.rBucket * 0.88, L.bucketH], [L.rBucket * 0.70, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('side_water_bucket', bucketGeo, matBody));
    bucketMesh.position.set(buckX, 0, buckZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const bWaterGeo = new THREE.CylinderGeometry(L.rBucket * 0.83, L.rBucket * 0.80, 0.016 * S, 14);
    const bWater = makeMesh('side_bucket_water', bWaterGeo, matWater, false);
    bWater.position.set(buckX, L.bucketH * 0.78, buckZ);
    animGroup.add(bWater);
    bWaterGeo.dispose();

    for (const [hIdx, frac] of [0.24, 0.76].entries()) {
      const rHoop = L.rBucket * (0.78 + 0.22 * frac) + 0.004 * S;
      const hoopGeo = new THREE.TorusGeometry(rHoop, 0.008 * S, 6, 16);
      const hoop = makeMesh(`side_bucket_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(buckX, L.bucketH * frac, buckZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bailGeo = makeTaperedTube([
      [buckX - L.rBucket * 0.96, L.bucketH * 0.92, buckZ],
      [buckX - L.rBucket * 0.75, L.bucketH + 0.105 * S, buckZ + 0.025 * S],
      [buckX, L.bucketH + 0.145 * S, buckZ + 0.035 * S],
      [buckX + L.rBucket * 0.75, L.bucketH + 0.105 * S, buckZ + 0.025 * S],
      [buckX + L.rBucket * 0.96, L.bucketH * 0.92, buckZ]
    ], [0.007 * S, 0.007 * S, 0.011 * S, 0.007 * S, 0.007 * S], 14, 6);
    const bailMesh = makeMesh('side_bucket_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.waterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.troughW * 0.36, L.troughTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.spoutTipX + 0.012 * S, L.spoutTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_trough_main',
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