// Asset: farm_fresh_egg_carton | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase + hinged lid_pivot

export const meta = {
  id: 'farm_fresh_egg_carton',
  name: 'Farm Fresh Egg Carton',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'openable_container', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['food', 'egg', 'carton', 'farm', 'grocery', 'kitchen', 'breakfast', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying, gifting, or shelving the egg carton',
    top_stack: 'Top center of the hinged carton lid for stacking another carton or kitchen prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_brown',
      options: ['kraft_brown', 'pastel_blue', 'organic_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eggColumns: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 6,
      step: 1
    },
    hasTwineAndSeal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Half-Dozen Farm Carton',
      values: { colorway: 'kraft_brown', accentColor: '', eggColumns: 3, hasTwineAndSeal: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini 4-Egg Closed Box',
      values: { colorway: 'pastel_blue', accentColor: '', eggColumns: 2, hasTwineAndSeal: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full Dozen Market Carton',
      values: { colorway: 'organic_sage', accentColor: '', eggColumns: 6, hasTwineAndSeal: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Golden Egg Night Batch',
      values: { colorway: 'kraft_brown', accentColor: '#FF9E2C', eggColumns: 3, hasTwineAndSeal: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare 8-Egg Open Tray',
      values: { colorway: 'pastel_blue', accentColor: '#2F6FD6', eggColumns: 4, hasTwineAndSeal: false, openAmount: 0.90, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rustic_milk_bottle_crate',
    'artisan_sourdough_loaf',
    'ceramic_butter_dish',
    'farmhouse_jam_jar_trio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_brown', 'pastel_blue', 'organic_sage'], 'kraft_brown');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eggColumns = clampInt(options.eggColumns, 2, 6, 3);
  const hasTwineAndSeal = options.hasTwineAndSeal !== undefined ? Boolean(options.hasTwineAndSeal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, eggColumns, hasTwineAndSeal, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    kraft_brown: {
      pulp: '#C8A882', rim: '#A6845E',
      eggA: '#D99B66', eggB: '#E8C29B', eggGloss: '#FFF6E5',
      band: '#F5E9D3', labelInk: '#C93B4B', twine: '#9C6B3F',
      seal: '#D4A24C', glow: '#FF9E2C'
    },
    pastel_blue: {
      pulp: '#9FC3DC', rim: '#7B9EB8',
      eggA: '#F7F3EA', eggB: '#B8DFD8', eggGloss: '#E6D5B8',
      band: '#FFF6E5', labelInk: '#2F6FD6', twine: '#A88966',
      seal: '#D4A24C', glow: '#00E5FF'
    },
    organic_sage: {
      pulp: '#9EB698', rim: '#789172',
      eggA: '#C9825B', eggB: '#F2DFC4', eggGloss: '#E5B98A',
      band: '#FAF0DC', labelInk: '#3B8C5A', twine: '#8B5A32',
      seal: '#E6B84C', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_brown;
  const accentHex = resolveHex(accentColor, pal.labelInk);
  const sealGlowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rows = 2;
  const cellPitch = 0.094 * S;
  const wallThick = 0.016 * S;
  const baseW = eggColumns * cellPitch + 0.056 * S;
  const baseD = rows * cellPitch + 0.052 * S;
  const baseH = 0.072 * S;
  const recessDepth = baseH * 0.78;
  const floorY = baseH - recessDepth;
  const lidH = 0.068 * S;
  const lidArchH = 0.018 * S;
  const lidWallThick = 0.014 * S;
  const lidHingeY = baseH;
  const lidHingeZ = -baseD * 0.5;
  const rEgg = 0.035 * S;
  const eggH = 0.092 * S;
  const rCup = 0.041 * S;
  const rSeal = 0.026 * S;
  const rBtn = 0.012 * S;

  const L = strictLayout({
    S, rows, eggColumns, cellPitch, wallThick,
    baseW, baseD, baseH, recessDepth, floorY,
    lidH, lidArchH, lidWallThick, lidHingeY, lidHingeZ,
    rEgg, eggH, rCup, rSeal, rBtn
  });

  const matPulp = makeMat('mat_carton_pulp', 'primary_surface', {
    color: pal.pulp, roughness: 0.88, metalness: 0.0,
    microKind: 'cork', aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_carton_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.84, metalness: 0.0,
    microKind: 'woven_basket', aoMode: 'warm'
  });
  const matEggA = makeMat('mat_egg_shell_a', 'organic_skin', {
    color: pal.eggA, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matEggB = makeMat('mat_egg_shell_b', 'organic_skin', {
    color: pal.eggB, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matEggGloss = makeMat('mat_egg_gloss', 'organic_skin', {
    color: pal.eggGloss, roughness: 0.22, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matBand = makeMat('mat_paper_band', 'cloth_accent', {
    color: pal.band, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
  });
  const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.82, metalness: 0.0,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_carton_brass', 'metal_hardware', {
    color: pal.seal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSealGlow = makeMat('mat_fresh_seal_glow', 'emissive_core', {
    color: sealGlowHex, roughness: 0.18, metalness: 0.35, hdrMetalness: 0.78,
    emissive: sealGlowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: sealGlowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: sealGlowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_brown;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carton_pulp) matByName.mat_carton_pulp.color.set(p.pulp);
    if (matByName.mat_carton_rim) matByName.mat_carton_rim.color.set(p.rim);
    if (matByName.mat_egg_shell_a) matByName.mat_egg_shell_a.color.set(p.eggA);
    if (matByName.mat_egg_shell_b) matByName.mat_egg_shell_b.color.set(p.eggB);
    if (matByName.mat_egg_gloss) matByName.mat_egg_gloss.color.set(p.eggGloss);
    if (matByName.mat_paper_band) matByName.mat_paper_band.color.set(p.band);
    if (matByName.mat_hemp_twine) matByName.mat_hemp_twine.color.set(p.twine);
    if (matByName.mat_carton_brass) matByName.mat_carton_brass.color.set(p.seal);
    if (matByName.mat_fresh_seal_glow) {
      matByName.mat_fresh_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fresh_seal_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_fresh_seal_glow, gHex, 1.25);
    }
  });

  // 1. Primary Lower Molded Pulp Tray (true hollow upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('carton_base_tray', baseGeo, matPulp));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Base perimeter stepped lip flange (non-coplanar, +0.006*S proud)
  const rimH = 0.014 * S;
  const rimW = 0.012 * S;
  const frontBackRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, rimH, rimW, 0.004 * S, 1, 2.6));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const bar = makeMesh(`carton_base_rim_${rTag}`, frontBackRimGeo, matRim);
    bar.position.set(0, L.baseH - rimH * 0.5 - 0.002 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(bar);
  }
  frontBackRimGeo.dispose();

  const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, rimH, L.baseD - 0.006 * S, 0.004 * S, 1, 2.6));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const bar = makeMesh(`carton_base_rim_${sTag}`, sideRimGeo, matRim);
    bar.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.baseH - rimH * 0.5 - 0.002 * S, 0);
    animGroup.add(bar);
  }
  sideRimGeo.dispose();

  // Front locking flap & twin pulp clasp nubs
  const flapW = Math.min(L.baseW * 0.72, 0.28 * S);
  const flapGeo = makeRoundedBox(flapW, 0.036 * S, 0.011 * S, 0.004 * S, 1, 2.4, 0.92);
  const flapMesh = markNamedPart(makeMesh('carton_front_flap', flapGeo, matRim));
  flapMesh.position.set(0, L.baseH + 0.012 * S, L.baseD * 0.5 - 0.006 * S);
  flapMesh.rotation.x = -0.08;
  animGroup.add(flapMesh);
  flapGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBtn * 1.05, 0], [L.rBtn, 0.010 * S], [L.rBtn * 0.72, 0.015 * S], [0, 0.016 * S]
  ], 12));
  const btnSpanX = flapW * 0.30;
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const btn = makeMesh(`carton_clasp_btn_${bTag}`, btnGeo, matPulp);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(sx * btnSpanX, L.baseH + 0.016 * S, L.baseD * 0.5 - 0.002 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Rear structural molding ribs (for back_34 richness)
  const ribCount = Math.max(3, L.eggColumns);
  const ribGeo = makeRoundedBox(0.016 * S, L.baseH * 0.72, 0.010 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < ribCount; i++) {
    const u = ribCount === 1 ? 0.5 : i / (ribCount - 1);
    const rx = (u - 0.5) * (L.baseW - 0.08 * S);
    const rib = makeMesh(`carton_rear_rib_${i + 1}`, ribGeo, matRim);
    rib.position.set(rx, L.baseH * 0.44, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Molded Pulp Egg Cups, Center Support Cones & Sculpted Ovoid Eggs
  const cupGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.76, 0], [L.rCup * 0.98, 0.022 * S], [L.rCup * 1.04, 0.044 * S],
    [L.rCup * 0.88, 0.046 * S], [L.rCup * 0.72, 0.016 * S], [0, 0.010 * S]
  ], 14);
  const coneGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.018 * S, L.recessDepth * 0.58],
    [0.011 * S, L.recessDepth + 0.018 * S], [0.006 * S, L.recessDepth + 0.024 * S], [0, L.recessDepth + 0.025 * S]
  ], 10);
  const eggGeo = makeLatheProfile([
    [0, 0],
    [L.rEgg * 0.46, L.eggH * 0.05],
    [L.rEgg * 0.82, L.eggH * 0.16],
    [L.rEgg * 1.00, L.eggH * 0.36],
    [L.rEgg * 0.94, L.eggH * 0.58],
    [L.rEgg * 0.74, L.eggH * 0.78],
    [L.rEgg * 0.44, L.eggH * 0.93],
    [0, L.eggH]
  ], 16);

  const eggMats = [matEggA, matEggB, matEggGloss];
  const leaveOneEmpty = (L.eggColumns === 4 && !hasTwineAndSeal);

  for (let c = 0; c < L.eggColumns; c++) {
    const cx = (c - (L.eggColumns - 1) * 0.5) * L.cellPitch;

    if (c < L.eggColumns - 1) {
      const cone = makeMesh(`carton_center_cone_${c + 1}`, coneGeo, matRim);
      cone.position.set(cx + L.cellPitch * 0.5, L.floorY - 0.003 * S, 0);
      animGroup.add(cone);
    }

    for (let r = 0; r < L.rows; r++) {
      const rz = (r === 0 ? -0.5 : 0.5) * L.cellPitch;
      const cup = makeMesh(`carton_cup_${c + 1}_${r + 1}`, cupGeo, matRim);
      cup.position.set(cx, L.floorY - 0.002 * S, rz);
      animGroup.add(cup);

      if (leaveOneEmpty && c === 1 && r === 1) continue;

      const isGoldenPrize = nightMode && c === Math.floor(L.eggColumns * 0.5) && r === 1;
      const chosenMat = isGoldenPrize ? matSealGlow : eggMats[(c + r * 2) % eggMats.length];
      const eggMesh = makeMesh(`carton_egg_${c + 1}_${r + 1}`, eggGeo, chosenMat);
      eggMesh.position.set(cx, L.floorY + 0.008 * S, rz);
      eggMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
      if (c === 0 && r === 1) markNamedPart(eggMesh);
      animGroup.add(eggMesh);
    }
  }
  cupGeo.dispose();
  coneGeo.dispose();
  eggGeo.dispose();

  // 3. Hinged Upper Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.008 * S, L.baseW * 0.88,
    L.lidH,
    L.baseD + 0.008 * S, L.baseD * 0.84,
    L.lidArchH,
    { hollow: true, wallThickness: L.lidWallThick }
  );
  const lidMesh = markNamedPart(makeMesh('carton_lid_shell', lidGeo, matPulp));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded hinge knuckles bridging rear seam
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const knuckleXs = L.eggColumns >= 5 ? [-L.baseW * 0.34, 0, L.baseW * 0.34] : [-L.baseW * 0.28, L.baseW * 0.28];
  for (const [ki, kx] of knuckleXs.entries()) {
    const knuckle = makeMesh(`carton_hinge_knuckle_${ki + 1}`, knuckleGeo, matRim);
    knuckle.position.set(kx, 0.002 * S, -0.002 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Lid front latch bezel rings
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  for (const [lTag, sx] of [['l', 1], ['r', -1]]) {
    const latch = makeMesh(`carton_lid_latch_${lTag}`, latchGeo, matRim);
    latch.position.set(sx * btnSpanX, 0.018 * S, L.baseD + 0.005 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Top recessed farm label plateau + 512x256 Farm Fresh Label Decal
  const plaqueW = L.baseW * 0.72;
  const plaqueD = L.baseD * 0.62;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, 0.010 * S, plaqueD, 0.004 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('carton_lid_plaque', plaqueGeo, matBand));
  plaqueMesh.position.set(0, L.lidH + L.lidArchH - 0.001 * S, L.baseD * 0.5);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const eggCountNum = L.eggColumns * L.rows;
  const matLabelDecal = makeCanvasDecal('mat_carton_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Stylized egg emblem on left
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.18, h * 0.52, 26, 36, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.17, h * 0.44, 7, 12, -0.25, 0, Math.PI * 2);
    ctx2d.fill();

    // Crisp typography with explicit maxWidth
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FARM FRESH', w * 0.58, h * 0.44, w * 0.62);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(`GRADE A • ${eggCountNum} EGGS`, w * 0.58, h * 0.68, w * 0.62);

    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('PASTURE RAISED · FREE RANGE', w * 0.58, h * 0.84, w * 0.62);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04 });

  mountSurfaceDecal('carton_farm_label', plaqueMesh, matLabelDecal, [plaqueW * 0.90, plaqueD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  // 4. Optional Structure: Rustic Hemp Twine Bow & Embossed Freshness Seal on Lid
  if (hasTwineAndSeal) {
    const bandX = -L.baseW * 0.28;
    const strapPts = [
      [bandX, 0.008 * S, 0.006 * S],
      [bandX, L.lidH * 0.96, 0.016 * S],
      [bandX, L.lidH + L.lidArchH + 0.008 * S, L.baseD * 0.5],
      [bandX, L.lidH * 0.96, L.baseD - 0.016 * S],
      [bandX, 0.008 * S, L.baseD - 0.006 * S]
    ];
    const twineStrapGeo = makeTaperedTube(strapPts, 0.0055 * S, 18, 6, { profile: 'round' });
    const twineStrap = markNamedPart(makeMesh('carton_twine_wrap', twineStrapGeo, matTwine));
    lidOffset.add(twineStrap);
    twineStrapGeo.dispose();

    const bowY = L.lidH + L.lidArchH + 0.011 * S;
    const bowZ = L.baseD * 0.5;
    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      const loopGeo = makeTaperedTube([
        [bandX, bowY, bowZ],
        [bandX + sx * 0.018 * S, bowY + 0.015 * S, bowZ + 0.016 * S],
        [bandX + sx * 0.026 * S, bowY + 0.005 * S, bowZ],
        [bandX + sx * 0.018 * S, bowY + 0.012 * S, bowZ - 0.016 * S],
        [bandX, bowY, bowZ]
      ], 0.0045 * S, 12, 6, { profile: 'round' });
      lidOffset.add(makeMesh(`carton_twine_bow_${bTag}`, loopGeo, matTwine));
      loopGeo.dispose();
    }

    const sealX = L.baseW * 0.28;
    const sealZ = L.baseD * 0.68;
    const sealY = L.lidH + L.lidArchH + 0.003 * S;
    const sealRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rSeal * 1.05, 0], [L.rSeal, 0.007 * S], [L.rSeal * 0.86, 0.009 * S], [0, 0.008 * S]
    ], 16));
    const sealMesh = markNamedPart(makeMesh('carton_fresh_seal', sealRimGeo, matBrass));
    sealMesh.position.set(sealX, sealY, sealZ);
    lidOffset.add(sealMesh);
    sealRimGeo.dispose();

    const sealCoreGeo = makeLatheProfile([
      [0, 0.006 * S], [L.rSeal * 0.72, 0.006 * S], [L.rSeal * 0.68, 0.011 * S], [0, 0.012 * S]
    ], 14);
    const sealCore = makeMesh('carton_fresh_seal_core', sealCoreGeo, matSealGlow, false);
    sealCore.position.set(sealX, sealY, sealZ);
    lidOffset.add(sealCore);
    sealCoreGeo.dispose();

    const matSealDecal = makeCanvasDecal('mat_fresh_seal_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2B83B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('100%', w * 0.5, h * 0.48, w * 0.68);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('FRESH', w * 0.5, h * 0.72, w * 0.68);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.30 });

    mountSurfaceDecal('carton_seal_badge', sealCore, matSealDecal, [L.rSeal * 1.24, L.rSeal * 1.24], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: lidOffset
    });
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.baseH * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_egg_carton',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}