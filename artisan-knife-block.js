// Asset: artisan_knife_block | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'artisan_knife_block',
  name: 'Artisan Chef Knife Block',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_counter_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'knife', 'block', 'culinary', 'chef', 'wood', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass pickup anchor for countertop placement or character carry'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'nordic_bamboo', 'obsidian_chef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockTiltDeg: {
      type: 'number',
      group: 'proportion',
      default: 32,
      min: 24,
      max: 42,
      step: 2
    },
    knifeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasSideTools: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Set',
      values: { colorway: 'artisan_walnut', accentColor: '', blockTiltDeg: 32, knifeCount: 5, hasSideTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Trio',
      values: { colorway: 'nordic_bamboo', accentColor: '', blockTiltDeg: 26, knifeCount: 3, hasSideTools: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Chef 6-Piece',
      values: { colorway: 'obsidian_chef', accentColor: '', blockTiltDeg: 36, knifeCount: 6, hasSideTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Countertop Night Glow',
      values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', blockTiltDeg: 30, knifeCount: 5, hasSideTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Slung Minimalist',
      values: { colorway: 'nordic_bamboo', accentColor: '#00E5FF', blockTiltDeg: 40, knifeCount: 4, hasSideTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'cast_iron_skillet',
    'ceramic_spice_jars',
    'copper_saucepan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'nordic_bamboo', 'obsidian_chef'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockTiltDeg = clamp(options.blockTiltDeg, 24, 42, 32);
  const knifeCount = clampInt(options.knifeCount, 3, 6, 5);
  const hasSideTools = options.hasSideTools !== undefined ? Boolean(options.hasSideTools) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockTiltDeg, knifeCount, hasSideTools, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: { wood: '#8B5A32', inlay: '#5A371E', handle: '#3B281E', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#2C3138', led: '#FF9E2C' },
    nordic_bamboo:  { wood: '#C99E67', inlay: '#9A6F3E', handle: '#4E3A2B', steel: '#CCD6E0', brass: '#C8A458', rubber: '#353B42', led: '#FFD166' },
    obsidian_chef:  { wood: '#3A3E46', inlay: '#24282E', handle: '#1F2329', steel: '#CFD9E3', brass: '#D89B48', rubber: '#1C2026', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const tiltRad = (blockTiltDeg * Math.PI) / 180;
  const sinT = Math.sin(tiltRad);
  const cosT = Math.cos(tiltRad);

  const footH = 0.012 * S;
  const plinthH = 0.022 * S;
  const yBase = footH + plinthH - 0.004 * S;
  const blockW = 0.148 * S;
  const spineLen = 0.220 * S;
  const faceLen = 0.132 * S;
  const zRearBot = -0.112 * S;
  const zTR = zRearBot + spineLen * sinT;
  const yTR = yBase + spineLen * cosT;
  const zTF = zTR + faceLen * cosT;
  const yTF = yTR - faceLen * sinT;
  const zFrontBot = Math.max(0.112 * S, zTF + 0.008 * S);
  const plinthW = blockW + 0.024 * S;
  const plinthD = (zFrontBot - zRearBot) + 0.022 * S;
  const plinthZ = (zRearBot + zFrontBot) * 0.5;
  const faceCenterZ = (zTR + zTF) * 0.5;
  const faceCenterY = (yTR + yTF) * 0.5;

  const L = strictLayout({
    S, tiltRad, sinT, cosT, footH, plinthH, yBase,
    blockW, spineLen, faceLen, zRearBot, zFrontBot,
    zTR, yTR, zTF, yTF, plinthW, plinthD, plinthZ,
    faceCenterZ, faceCenterY, knifeCount, hasSideTools: hasSideTools ? 1 : 0
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matInlay = makeMat('mat_block_inlay', 'secondary_trim', {
    color: pal.inlay, roughness: 0.64, metalness: 0.04, microKind: 'wood'
  });
  const matHandle = makeMat('mat_handle_grip', 'primary_surface', {
    color: pal.handle, roughness: 0.44, metalness: 0.04, microKind: 'leather'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSlot = makeMat('mat_slot_dark', 'secondary_trim', {
    color: '#191C21', roughness: 0.86, metalness: 0.02
  });
  const matLed = makeMat('mat_led_strip', 'emissive_core', {
    color: ledHex, roughness: 0.18, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.0,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_inlay) matByName.mat_block_inlay.color.set(p.inlay);
    if (matByName.mat_handle_grip) matByName.mat_handle_grip.color.set(p.handle);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_led_strip) {
      matByName.mat_led_strip.color.set(gHex);
      setDayEmissive(matByName.mat_led_strip, gHex, 0.0);
      setNightEmissive(matByName.mat_led_strip, gHex, 1.35);
    }
  });

  // 1. Non-slip rubber feet, weighted plinth & subtle countertop night-glow strip
  const footGeo = makeRoundedBox(0.032 * S, L.footH, 0.032 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`block_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.plinthW * 0.5 - 0.022 * S),
        L.footH * 0.5,
        L.plinthZ + sz * (L.plinthD * 0.5 - 0.024 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.007 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('block_base_plinth', plinthGeo, matInlay));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.002 * S, L.plinthZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ledGeo = makeRoundedBox(L.plinthW - 0.008 * S, 0.005 * S, L.plinthD - 0.008 * S, 0.002 * S, 1, 2.4);
  const ledStrip = makeMesh('block_base_led_strip', ledGeo, matLed, false);
  ledStrip.position.set(0, L.footH + 0.002 * S, L.plinthZ);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  // 2. Main slanted hardwood block body + side inlay panels + rear service vent
  const profilePts = [
    [L.zRearBot, L.yBase],
    [L.zFrontBot, L.yBase],
    [L.zTF, L.yTF],
    [L.zTR, L.yTR]
  ];
  const blockGeo = makeBeveledExtrude(profilePts, L.blockW, 0.009 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const blockMesh = markNamedPart(makeMesh('knife_block_body', blockGeo, matWood));
  animGroup.add(blockMesh);
  blockGeo.dispose();

  const inlayPts = [
    [L.zRearBot + 0.024 * S, L.yBase + 0.018 * S],
    [L.zFrontBot - 0.022 * S, L.yBase + 0.018 * S],
    [L.zTF - 0.020 * S, L.yTF - 0.024 * S],
    [L.zTR + 0.016 * S, L.yTR - 0.026 * S]
  ];
  const inlayGeo = makeBeveledExtrude(inlayPts, 0.006 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  });
  for (const sx of [-1, 1]) {
    const inlay = makeMesh(`block_side_inlay_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matInlay);
    inlay.position.set(sx * (L.blockW * 0.5 + 0.003 * S), 0, 0);
    animGroup.add(inlay);
  }
  inlayGeo.dispose();

  // Rear craftsmanship detail: brass heel brace + vent bezel on the rear sloped spine
  const rearGroup = makeGroup('block_rear_detail_group');
  rearGroup.position.set(0, (L.yBase + L.yTR) * 0.5, (L.zRearBot + L.zTR) * 0.5);
  rearGroup.rotation.x = L.tiltRad;
  animGroup.add(rearGroup);

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.68, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('block_rear_brace', rearPlateGeo, matBrass);
  rearPlate.position.set(0, -0.048 * S, -0.002 * S);
  rearGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const ventGeo = makeRoundedBox(L.blockW * 0.48, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const rearVent = makeMesh('block_rear_vent_slot', ventGeo, matSlot);
  rearVent.position.set(0, 0.024 * S, -0.002 * S);
  rearGroup.add(rearVent);
  ventGeo.dispose();

  // Front brass brand plaque + crisp 256x128 etched chef emblem decal
  const frontMidY = (L.yBase + L.yTF) * 0.5;
  const frontMidZ = (L.zFrontBot + L.zTF) * 0.5;
  const frontTilt = Math.atan2(L.zFrontBot - L.zTF, L.yTF - L.yBase);
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const badgeMesh = markNamedPart(makeMesh('block_front_badge', badgeGeo, matBrass));
  badgeMesh.position.set(0, frontMidY, frontMidZ + 0.004 * S);
  badgeMesh.rotation.x = -frontTilt;
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_block_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332417';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B25A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SOLINGEN', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('block_front_brand_decal', badgeMesh, matBrandDecal, [0.076 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 3. Slanted top slot deck frame & sculpted knife collection
  const deckGroup = makeGroup('knife_slot_deck_group');
  deckGroup.position.set(0, L.faceCenterY, L.faceCenterZ);
  deckGroup.rotation.x = L.tiltRad;
  animGroup.add(deckGroup);

  const slotPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.020 * S, 0.008 * S, L.faceLen - 0.018 * S, 0.003 * S, 1, 2.5));
  const slotPlate = markNamedPart(makeMesh('block_top_slot_plate', slotPlateGeo, matInlay));
  slotPlate.position.set(0, 0.002 * S, 0);
  deckGroup.add(slotPlate);
  slotPlateGeo.dispose();

  const rRivet = 0.0038 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const KNIFE_SPECS = [
    { id: 'chef',    x: -0.038, z: -0.028, hLen: 0.118, hW: 0.017, hD: 0.026, heelH: 0.022, heelD: 0.036, rivets: 3 },
    { id: 'bread',   x:  0.000, z: -0.028, hLen: 0.114, hW: 0.016, hD: 0.023, heelH: 0.020, heelD: 0.030, rivets: 3 },
    { id: 'santoku', x:  0.038, z: -0.028, hLen: 0.106, hW: 0.016, hD: 0.024, heelH: 0.019, heelD: 0.032, rivets: 3 },
    { id: 'utility', x: -0.032, z:  0.026, hLen: 0.092, hW: 0.014, hD: 0.020, heelH: 0.015, heelD: 0.022, rivets: 2 },
    { id: 'paring',  x:  0.004, z:  0.026, hLen: 0.082, hW: 0.013, hD: 0.018, heelH: 0.013, heelD: 0.019, rivets: 2 },
    { id: 'steak',   x:  0.038, z:  0.026, hLen: 0.088, hW: 0.013, hD: 0.018, heelH: 0.014, heelD: 0.020, rivets: 2 }
  ];

  const activeKnives = KNIFE_SPECS.slice(0, L.knifeCount);
  for (let i = 0; i < activeKnives.length; i++) {
    const spec = activeKnives[i];
    const kx = spec.x * S;
    const kz = spec.z * S;
    const hLen = spec.hLen * S;
    const hW = spec.hW * S;
    const hD = spec.hD * S;
    const heelH = spec.heelH * S;
    const heelD = spec.heelD * S;

    // Machined dark slot opening flush on the slot plate
    const slotGeo = makeRoundedBox(0.008 * S, 0.004 * S, heelD + 0.008 * S, 0.0015 * S, 1, 2.2);
    const slotMesh = makeMesh(`knife_slot_${spec.id}`, slotGeo, matSlot);
    slotMesh.position.set(kx, 0.006 * S, kz);
    deckGroup.add(slotMesh);
    slotGeo.dispose();

    // Gleaming brushed-steel blade heel embedded into the wood block
    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0045 * S, heelH + 0.016 * S, heelD, 0.0015 * S, 1, 2.4));
    const heelMesh = makeMesh(`knife_blade_heel_${spec.id}`, heelGeo, matSteel);
    heelMesh.position.set(kx, heelH * 0.5 - 0.004 * S, kz);
    deckGroup.add(heelMesh);
    heelGeo.dispose();

    // Forged steel bolster collar
    const bolsterH = 0.014 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(hW * 0.94, bolsterH, hD * 1.04, 0.004 * S, 2, 2.5));
    const bolsterMesh = makeMesh(`knife_bolster_${spec.id}`, bolsterGeo, matSteel);
    bolsterMesh.position.set(kx, heelH + bolsterH * 0.5 - 0.002 * S, kz);
    deckGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // Sculpted ergonomic pakkawood handle
    const handleY = heelH + bolsterH + hLen * 0.5 - 0.004 * S;
    const handleGeo = makeRoundedBox(hW, hLen, hD, 0.006 * S, 2, 2.35, 1.08);
    const handleMesh = markNamedPart(makeMesh(`knife_handle_${spec.id}`, handleGeo, matHandle));
    handleMesh.position.set(kx, handleY, kz);
    deckGroup.add(handleMesh);
    handleGeo.dispose();

    // Brushed steel pommel cap
    const capH = 0.010 * S;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(hW * 0.96, capH, hD * 1.04, 0.003 * S, 1, 2.5));
    const capMesh = makeMesh(`knife_pommel_${spec.id}`, capGeo, matSteel);
    capMesh.position.set(kx, heelH + bolsterH + hLen - 0.002 * S, kz);
    deckGroup.add(capMesh);
    capGeo.dispose();

    // Chunky brass tang rivets on both sides of the handle
    for (let rIdx = 0; rIdx < spec.rivets; rIdx++) {
      const frac = spec.rivets === 3 ? (rIdx - 1) * 0.28 : (rIdx - 0.5) * 0.36;
      for (const sx of [-1, 1]) {
        const riv = makeMesh(`knife_rivet_${spec.id}_${rIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(kx + sx * (hW * 0.5 + 0.0008 * S), handleY + frac * hLen, kz);
        deckGroup.add(riv);
      }
    }
  }
  rivetGeo.dispose();

  // 4. Optional side tools: honing steel (-X) and kitchen shears (+X)
  if (hasSideTools) {
    // Right side (-X): Honing Steel in twin brass dock rings
    const steelGroup = makeGroup('honing_steel_group');
    steelGroup.position.set(-(L.blockW * 0.5 + 0.018 * S), L.faceCenterY - 0.025 * S, L.faceCenterZ - 0.012 * S);
    steelGroup.rotation.x = L.tiltRad;
    animGroup.add(steelGroup);

    const dockArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    const dockRingGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 8, 14);
    for (const [di, dy] of [[1, -0.020 * S], [2, -0.105 * S]]) {
      const arm = makeMesh(`honing_dock_arm_${di}`, dockArmGeo, matBrass);
      arm.position.set(0.010 * S, dy, 0);
      steelGroup.add(arm);
      const ring = makeMesh(`honing_dock_ring_${di}`, dockRingGeo, matBrass);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(0, dy, 0);
      steelGroup.add(ring);
    }
    dockArmGeo.dispose();
    dockRingGeo.dispose();

    const rRod = 0.0052 * S;
    const rodGeo = makeLatheProfile([
      [0, -0.145 * S], [rRod * 0.7, -0.145 * S], [rRod, -0.132 * S],
      [rRod, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const rodMesh = markNamedPart(makeMesh('honing_steel_rod', rodGeo, matSteel));
    steelGroup.add(rodMesh);
    rodGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.014 * S], [0.015 * S, 0.016 * S], [0.015 * S, 0.026 * S], [0, 0.028 * S]
    ], 14));
    const guardMesh = makeMesh('honing_steel_guard', guardGeo, matSteel);
    steelGroup.add(guardMesh);
    guardGeo.dispose();

    const honHandleGeo = makeLatheProfile([
      [0, 0.026 * S], [0.009 * S, 0.028 * S], [0.0125 * S, 0.072 * S],
      [0.0105 * S, 0.118 * S], [0, 0.122 * S]
    ], 14);
    const honHandle = markNamedPart(makeMesh('honing_steel_handle', honHandleGeo, matHandle));
    steelGroup.add(honHandle);
    honHandleGeo.dispose();

    const hangLoopGeo = new THREE.TorusGeometry(0.009 * S, 0.0025 * S, 8, 14);
    const hangLoop = makeMesh('honing_steel_loop', hangLoopGeo, matBrass);
    hangLoop.position.set(0, 0.129 * S, 0);
    steelGroup.add(hangLoop);
    hangLoopGeo.dispose();

    // Left side (+X): Kitchen Shears in brass side holster
    const shearGroup = makeGroup('kitchen_shears_group');
    shearGroup.position.set(L.blockW * 0.5 + 0.018 * S, L.faceCenterY - 0.020 * S, L.faceCenterZ + 0.004 * S);
    shearGroup.rotation.x = L.tiltRad;
    animGroup.add(shearGroup);

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.036 * S, 0.005 * S, 1, 2.5));
    const holster = markNamedPart(makeMesh('shears_side_holster', holsterGeo, matInlay));
    holster.position.set(-0.004 * S, -0.052 * S, 0);
    shearGroup.add(holster);
    holsterGeo.dispose();

    const holsterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.040 * S, 0.003 * S, 1, 2.5));
    const holsterBand = makeMesh('shears_holster_band', holsterBandGeo, matBrass);
    holsterBand.position.set(-0.004 * S, -0.012 * S, 0);
    shearGroup.add(holsterBand);
    holsterBandGeo.dispose();

    const shearNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.038 * S, 0.022 * S, 0.002 * S, 1, 2.4));
    const shearNeck = makeMesh('shears_steel_neck', shearNeckGeo, matSteel);
    shearNeck.position.set(0.002 * S, 0.012 * S, 0);
    shearGroup.add(shearNeck);
    shearNeckGeo.dispose();

    const pivotPinGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const pivotPin = makeMesh('shears_pivot_screw', pivotPinGeo, matBrass);
    pivotPin.position.set(0.006 * S, 0.016 * S, 0);
    shearGroup.add(pivotPin);
    pivotPinGeo.dispose();

    const rLoop = 0.016 * S;
    const loopGeo = new THREE.TorusGeometry(rLoop, 0.0048 * S, 10, 16);
    for (const [li, lz, sy] of [[1, -0.016 * S, 1.25], [2, 0.016 * S, 1.45]]) {
      const loop = markNamedPart(makeMesh(`shears_finger_loop_${li}`, loopGeo, matHandle));
      loop.rotation.y = Math.PI * 0.5;
      loop.scale.set(1.0, sy, 0.85);
      loop.position.set(0.002 * S, 0.048 * S, lz);
      shearGroup.add(loop);
    }
    loopGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.yTR * 0.5, L.plinthZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_knife_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}