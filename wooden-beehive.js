// Asset: wooden_beehive | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stacked Langstroth apiary beehive with hinged metal-clad pitched roof, hollow honey super, and honeycomb frames.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Sockets: interior_socket, top_stack, slot_1.

export const meta = {
  id: 'wooden_beehive',
  name: 'Wooden Apiary Beehive',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'resource_node', 'customizable_colorway'],
  sceneTags: ['beehive', 'apiary', 'honey', 'crafting', 'resource', 'wood', 'cozy', 'farm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow top honey super cavity for honeycomb frames or honey pickups',
    top_stack: 'Top center of hinged pitched roof for stacking small apiary props or bee VFX',
    slot_1: 'Front landing board anchor for perched bees, honey jars, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meadow_cedar',
      options: ['meadow_cedar', 'buttercup_cottage', 'pine_forest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    superTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasHoneyExtras: {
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
      label: 'Meadow Cedar Apiary',
      values: { colorway: 'meadow_cedar', accentColor: '', superTiers: 2, hasHoneyExtras: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Starter Hive',
      values: { colorway: 'pine_forest', accentColor: '', superTiers: 1, hasHoneyExtras: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harvest Stack',
      values: { colorway: 'buttercup_cottage', accentColor: '', superTiers: 3, hasHoneyExtras: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Amber Glow Apiary',
      values: { colorway: 'meadow_cedar', accentColor: '#FF9E2C', superTiers: 2, hasHoneyExtras: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Open Cottage Hive',
      values: { colorway: 'buttercup_cottage', accentColor: '#FFD54F', superTiers: 3, hasHoneyExtras: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'beekeeper_smoker',
    'golden_honey_jar',
    'wildflower_patch',
    'wooden_farm_fence'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeFlaredRoof,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meadow_cedar', 'buttercup_cottage', 'pine_forest'], 'meadow_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const superTiers = clampInt(options.superTiers, 1, 3, 2);
  const hasHoneyExtras = options.hasHoneyExtras !== undefined ? Boolean(options.hasHoneyExtras) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, superTiers, hasHoneyExtras, openAmount, nightMode, scale: scaleVal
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
    meadow_cedar: {
      wood: '#A97444', trim: '#6E4726', roof: '#8D9BA8', brass: '#D4A24C',
      honey: '#FF9E2C', wax: '#E8C56E', cloth: '#C93B4B'
    },
    buttercup_cottage: {
      wood: '#E8C872', trim: '#FFF6E5', roof: '#B8734B', brass: '#DFB04C',
      honey: '#FFB300', wax: '#F2D680', cloth: '#2F6FD6'
    },
    pine_forest: {
      wood: '#7E603F', trim: '#3B6E4C', roof: '#6A7885', brass: '#C99846',
      honey: '#FF8F1F', wax: '#DFB85C', cloth: '#D97B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.meadow_cedar;
  const honeyHex = resolveHex(accentColor, pal.honey);

  const S = scaleVal;
  const boxW = 0.56 * S;
  const boxD = 0.62 * S;
  const legH = 0.16 * S;
  const legW = 0.064 * S;
  const baseBoardH = 0.046 * S;
  const baseBoardW = boxW + 0.056 * S;
  const baseBoardD = boxD + 0.14 * S;
  const landingExtZ = 0.095 * S;
  const tierH = 0.215 * S;
  const stackBaseY = legH + baseBoardH;
  const stackTopY = stackBaseY + superTiers * tierH;
  const lidCollarH = 0.068 * S;
  const lidW = boxW + 0.044 * S;
  const lidD = boxD + 0.044 * S;
  const roofW = lidW + 0.11 * S;
  const roofD = lidD + 0.10 * S;
  const roofPitchH = 0.16 * S;
  const roofThick = 0.026 * S;
  const lidHingeY = stackTopY;
  const lidHingeZ = -boxD * 0.5;
  const rRivet = 0.0095 * S;
  const rJar = 0.052 * S;
  const rBee = 0.024 * S;

  const L = strictLayout({
    S, superTiers, boxW, boxD, legH, legW, baseBoardH, baseBoardW, baseBoardD,
    landingExtZ, tierH, stackBaseY, stackTopY, lidCollarH, lidW, lidD,
    roofW, roofD, roofPitchH, roofThick, lidHingeY, lidHingeZ, rRivet, rJar, rBee
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_hive_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hive_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_roof_metal', 'metal_hardware', {
    color: pal.roof, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hive_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_beeswax', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matHoney = makeMat('mat_honey_glow', 'emissive_core', {
    color: honeyHex, roughness: 0.14, metalness: 0.08,
    emissive: honeyHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: honeyHex, dayEmissiveIntensity: 0.16,
    nightEmissive: honeyHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matCloth = makeMat('mat_jar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matDark = makeMat('mat_hive_recess', 'stone_mineral', {
    color: '#2B2118', roughness: 0.90, metalness: 0.0
  });
  const matBeeYellow = makeMat('mat_bee_yellow', 'organic_skin', {
    color: '#F5C431', roughness: 0.38, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meadow_cedar;
    const hHex = rHex(applied.accentColor, p.honey);
    if (matByName.mat_hive_wood) matByName.mat_hive_wood.color.set(p.wood);
    if (matByName.mat_hive_trim) matByName.mat_hive_trim.color.set(p.trim);
    if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.roof);
    if (matByName.mat_hive_brass) matByName.mat_hive_brass.color.set(p.brass);
    if (matByName.mat_beeswax) matByName.mat_beeswax.color.set(p.wax);
    if (matByName.mat_jar_cloth) matByName.mat_jar_cloth.color.set(p.cloth);
    if (matByName.mat_honey_glow) {
      matByName.mat_honey_glow.color.set(hHex);
      setDayEmissive(matByName.mat_honey_glow, hHex, 0.16);
      setNightEmissive(matByName.mat_honey_glow, hHex, 1.25);
    }
  });

  // 1. Sturdy Stand (4 legs + cross stretchers + thick bottom board with front landing porch)
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.014 * S, L.legW, 0.011 * S, { segments: 2, smoothness: smoothVal }));
  const legOffX = L.boxW * 0.5 - L.legW * 0.65;
  const legOffZ = L.boxD * 0.5 - L.legW * 0.65;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(`hive_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matTrim);
      leg.position.set(sx * legOffX, (L.legH + 0.014 * S) * 0.5, sz * legOffZ);
      animGroup.add(leg);
    }
  }
  legGeo.dispose();

  const railXGeo = makeRoundedBox(legOffX * 2 - L.legW * 0.5, 0.036 * S, 0.030 * S, 0.007 * S, { segments: 1, smoothness: smoothVal });
  const railZGeo = makeRoundedBox(0.030 * S, 0.036 * S, legOffZ * 2 - L.legW * 0.5, 0.007 * S, { segments: 1, smoothness: smoothVal });
  for (const sz of [-1, 1]) {
    const railX = makeMesh(`stand_rail_x_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTrim);
    railX.position.set(0, L.legH * 0.44, sz * legOffZ);
    animGroup.add(railX);
  }
  for (const sx of [-1, 1]) {
    const railZ = makeMesh(`stand_rail_z_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTrim);
    railZ.position.set(sx * legOffX, L.legH * 0.44, 0);
    animGroup.add(railZ);
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const baseBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBoardW, L.baseBoardH, L.baseBoardD, 0.012 * S, { segments: 2, smoothness: smoothVal }));
  const baseBoard = markNamedPart(makeMesh('hive_bottom_board', baseBoardGeo, matTrim));
  baseBoard.position.set(0, L.legH + L.baseBoardH * 0.5, L.landingExtZ * 0.35);
  animGroup.add(baseBoard);
  baseBoardGeo.dispose();

  const landingRampGeo = makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0.095 * S, 0.010 * S], [0, 0.028 * S]],
    L.boxW - 0.06 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const landingRamp = markNamedPart(makeMesh('hive_landing_ramp', landingRampGeo, matWood));
  landingRamp.position.set(0, L.stackBaseY - 0.006 * S, L.boxD * 0.5 - 0.004 * S);
  animGroup.add(landingRamp);
  landingRampGeo.dispose();

  // 2. Stacked Hive Supers (lower solid rounded boxes + hollow top super via makeRecessedPanel)
  const lowerTierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.tierH - 0.004 * S, L.boxD, 0.014 * S, { segments: 2, smoothness: smoothVal }));
  const topSuperGeo = makeRecessedPanel(L.boxW, L.tierH, L.boxD, 0.040 * S, L.tierH * 0.78, 0.013 * S, { upAxis: '+y' });
  const seamBandGeo = makeRoundedBox(L.boxW + 0.016 * S, 0.014 * S, L.boxD + 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.6 });
  const gripCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.19 * S, 0.007 * S, { segments: 1, smoothness: smoothVal }));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.032 * S, 0.006 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  let decalHostBox = null;
  for (let t = 0; t < L.superTiers; t++) {
    const isTop = t === L.superTiers - 1;
    const tierY = L.stackBaseY + t * L.tierH + L.tierH * 0.5;
    const boxMesh = markNamedPart(makeMesh(`hive_super_tier_${t + 1}`, isTop ? topSuperGeo : lowerTierGeo, matWood));
    boxMesh.position.set(0, tierY, 0);
    if (!isTop) {
      boxMesh.rotation.y = (rand() - 0.5) * 0.014;
    }
    animGroup.add(boxMesh);
    if (t === 0) decalHostBox = boxMesh;

    if (t > 0) {
      const seam = makeMesh(`hive_tier_seam_${t}`, seamBandGeo, matTrim);
      seam.position.set(0, L.stackBaseY + t * L.tierH, 0);
      animGroup.add(seam);
    }

    for (const sx of [-1, 1]) {
      const grip = makeMesh(`hive_grip_t${t + 1}_${sx > 0 ? 'l' : 'r'}`, gripCleatGeo, matTrim);
      grip.position.set(sx * (L.boxW * 0.5 + 0.006 * S), tierY + 0.022 * S, 0);
      animGroup.add(grip);

      for (const sz of [-1, 1]) {
        const cb = makeMesh(`hive_bracket_t${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
        cb.position.set(sx * (L.boxW * 0.5 - 0.006 * S), tierY - L.tierH * 0.34, sz * (L.boxD * 0.5 - 0.006 * S));
        animGroup.add(cb);

        const rv = makeMesh(`hive_rivet_t${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.boxW * 0.5 - 0.002 * S), tierY - L.tierH * 0.34, sz * (L.boxD * 0.5 + 0.010 * S));
        animGroup.add(rv);
      }
    }
  }
  lowerTierGeo.dispose();
  topSuperGeo.dispose();
  seamBandGeo.dispose();
  gripCleatGeo.dispose();
  cornerBracketGeo.dispose();

  // 3. Interior Honeycomb Frames inside Hollow Top Super
  const frameCount = 5;
  const innerSpanX = L.boxW - 0.12 * S;
  const frameBarGeo = makeRoundedBox(0.028 * S, 0.018 * S, L.boxD - 0.072 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const combSlabGeo = makeRoundedBox(0.020 * S, L.tierH * 0.62, L.boxD - 0.115 * S, 0.006 * S, { segments: 1, smoothness: 2.2 });
  const honeyCellGeo = makeRoundedBox(0.024 * S, L.tierH * 0.28, L.boxD - 0.16 * S, 0.005 * S, { segments: 1, smoothness: 2.2 });
  for (let fi = 0; fi < frameCount; fi++) {
    const fx = -innerSpanX * 0.5 + (innerSpanX / (frameCount - 1)) * fi;
    const fTopY = L.stackTopY - 0.020 * S;
    const bar = makeMesh(`honey_frame_bar_${fi + 1}`, frameBarGeo, matTrim);
    bar.position.set(fx, fTopY, 0);
    animGroup.add(bar);

    const comb = makeMesh(`honey_comb_slab_${fi + 1}`, combSlabGeo, matWax);
    comb.position.set(fx, fTopY - L.tierH * 0.34, 0);
    animGroup.add(comb);

    if (fi === 1 || fi === 2 || fi === 3) {
      const glowComb = makeMesh(`honey_core_band_${fi + 1}`, honeyCellGeo, matHoney, false);
      glowComb.position.set(fx, fTopY - L.tierH * 0.24, 0);
      animGroup.add(glowComb);
    }
  }
  frameBarGeo.dispose();
  combSlabGeo.dispose();
  honeyCellGeo.dispose();

  // 4. Front Entrance Slot, Glow Strip, Clasp & Stencil Decal + Rear Inspection Louver & Hinges
  const entW = 0.24 * S;
  const entH = 0.044 * S;
  const entFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(entW + 0.05 * S, entH + 0.026 * S, 0.032 * S, 0.007 * S, { segments: 1, smoothness: smoothVal }));
  const entFrame = markNamedPart(makeMesh('hive_entrance_porch', entFrameGeo, matTrim));
  entFrame.position.set(0, L.stackBaseY + entH * 0.5 + 0.008 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(entFrame);
  entFrameGeo.dispose();

  const entRecessGeo = makeRoundedBox(entW, entH, 0.024 * S, 0.004 * S, { segments: 1, smoothness: 2.6 });
  const entRecess = makeMesh('hive_entrance_slot', entRecessGeo, matDark);
  entRecess.position.set(0, L.stackBaseY + entH * 0.5 + 0.004 * S, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(entRecess);
  entRecessGeo.dispose();

  const entGlowGeo = makeRoundedBox(entW * 0.78, entH * 0.36, 0.014 * S, 0.003 * S, { segments: 1, smoothness: 2.4 });
  const entGlow = makeMesh('hive_entrance_glow', entGlowGeo, matHoney, false);
  entGlow.position.set(0, L.stackBaseY + entH * 0.5 + 0.006 * S, L.boxD * 0.5 + 0.022 * S);
  animGroup.add(entGlow);
  entGlowGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.032 * S], [0.042 * S, 0.032 * S], [0.034 * S, -0.044 * S], [0, -0.062 * S], [-0.034 * S, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('hive_front_latch', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.stackTopY - 0.042 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const latchGemGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.75, seed: 3 });
  const latchGem = makeMesh('hive_latch_amber_gem', latchGemGeo, matHoney, false);
  latchGem.position.set(0, L.stackTopY - 0.046 * S, L.boxD * 0.5 + 0.018 * S);
  animGroup.add(latchGem);
  latchGemGeo.dispose();

  const matApiaryDecal = makeCanvasDecal('mat_apiary_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFAE2B';
    const cx = w * 0.5;
    const cy = h * 0.40;
    const hr = 36;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const px = cx + Math.cos(a) * hr;
      const py = cy + Math.sin(a) * hr;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APIARY 07', w * 0.5, h * 0.76, w - 64);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  if (decalHostBox) {
    mountSurfaceDecal('hive_front_stencil', decalHostBox, matApiaryDecal, [0.24 * S, 0.105 * S], {
      face: '+z',
      offsetUV: [0, 0.022 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Rear architectural detail (ventilation louver + twin brass strap hinges)
  const rearVentGeo = makeRecessedPanel(0.22 * S, 0.088 * S, 0.026 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = makeMesh('hive_rear_vent', rearVentGeo, matTrim);
  rearVent.position.set(0, L.stackBaseY + L.tierH * 0.52, -L.boxD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.084 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const hLeaf = makeMesh(`hive_rear_hinge_base_${hi}`, hingeLeafGeo, matBrass);
    hLeaf.position.set(hx, L.lidHingeY - 0.042 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hLeaf);

    const hPin = makeMesh(`hive_rear_hinge_pin_${hi}`, hingePinGeo, matBrass);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hPin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // 5. Hinged Pitched Roof Lid (lid_pivot at upper-rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidCollarGeo = makeVaultedChestBox(L.lidW, L.lidW * 1.01, L.lidCollarH, L.lidD, L.lidD * 1.01, 0.010 * S, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidCollar = markNamedPart(makeMesh('hive_lid_collar', lidCollarGeo, matTrim));
  lidCollar.position.set(0, L.lidCollarH * 0.5 - 0.010 * S, L.boxD * 0.5);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.016 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('hive_pitched_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.lidCollarH - 0.006 * S, L.boxD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.022 * S, 0.034 * S, 0.068 * S, 0.012 * S, { segments: 2, smoothness: smoothVal }));
  const ridgeCap = markNamedPart(makeMesh('hive_roof_ridge', ridgeCapGeo, matBrass));
  ridgeCap.position.set(0, L.lidCollarH + L.roofPitchH + 0.006 * S, L.boxD * 0.5);
  lidOffset.add(ridgeCap);
  ridgeCapGeo.dispose();

  const gableFillGeo = makeBeveledExtrude(
    [[-L.lidD * 0.48, 0], [L.lidD * 0.48, 0], [0, L.roofPitchH - 0.006 * S]],
    L.lidW - 0.012 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  const gableFill = makeMesh('hive_roof_gable_core', gableFillGeo, matWood);
  gableFill.position.set(0, L.lidCollarH - 0.004 * S, L.boxD * 0.5);
  lidOffset.add(gableFill);
  gableFillGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.064 * S, 0.020 * S, 0.006 * S, { segments: 1, smoothness: 2.8 }));
  const lidHasp = makeMesh('hive_lid_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.006 * S, L.boxD + 0.020 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  for (const [ri, rx] of [[1, -L.roofW * 0.34], [2, L.roofW * 0.34]]) {
    for (const [rzIdx, rz] of [[1, L.boxD * 0.5 - L.roofD * 0.36], [2, L.boxD * 0.5 + L.roofD * 0.36]]) {
      const rBolt = makeMesh(`roof_rivet_${ri}_${rzIdx}`, rivetGeo, matBrass);
      rBolt.position.set(rx, L.lidCollarH + 0.044 * S, rz);
      lidOffset.add(rBolt);
    }
  }
  rivetGeo.dispose();

  // 6. Hero Asymmetry & Honey Extras (side honey jar shelf, dripping honey globs, perched vinyl bumblebees)
  if (hasHoneyExtras) {
    const shelfW = 0.17 * S;
    const shelfD = 0.19 * S;
    const shelfY = L.stackBaseY + L.tierH * 0.34;
    const shelfX = L.boxW * 0.5 + shelfW * 0.5 - 0.012 * S;
    const shelfZ = 0.06 * S;

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.026 * S, shelfD, 0.007 * S, { segments: 1, smoothness: smoothVal }));
    const shelf = markNamedPart(makeMesh('hive_side_shelf', shelfGeo, matTrim));
    shelf.position.set(shelfX, shelfY, shelfZ);
    animGroup.add(shelf);
    shelfGeo.dispose();

    makeStrutBetween(
      'hive_shelf_brace',
      [L.boxW * 0.5 - 0.008 * S, shelfY - 0.11 * S, shelfZ],
      [shelfX + shelfW * 0.24, shelfY - 0.006 * S, shelfZ],
      0.015 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const jarBaseY = shelfY + 0.011 * S;
    const jarGlassGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.85, 0], [L.rJar, 0.018 * S], [L.rJar, 0.092 * S],
      [L.rJar * 0.72, 0.116 * S], [L.rJar * 0.72, 0.138 * S], [0, 0.138 * S]
    ], 14);
    const jarGlass = markNamedPart(makeMesh('honey_jar_glass', jarGlassGeo, matGlass, false));
    jarGlass.position.set(shelfX, jarBaseY, shelfZ);
    animGroup.add(jarGlass);
    jarGlassGeo.dispose();

    const jarCoreGeo = makeLatheProfile([
      [0, 0.008 * S], [L.rJar * 0.78, 0.008 * S], [L.rJar * 0.86, 0.022 * S],
      [L.rJar * 0.86, 0.088 * S], [L.rJar * 0.62, 0.104 * S], [0, 0.104 * S]
    ], 12);
    const jarCore = makeMesh('honey_jar_core', jarCoreGeo, matHoney, false);
    jarCore.position.set(shelfX, jarBaseY, shelfZ);
    animGroup.add(jarCore);
    jarCoreGeo.dispose();

    const jarClothGeo = makeLatheProfile([
      [0, 0.122 * S], [L.rJar * 0.86, 0.122 * S], [L.rJar * 0.82, 0.146 * S],
      [L.rJar * 0.68, 0.156 * S], [0, 0.158 * S]
    ], 14);
    const jarCloth = makeMesh('honey_jar_cloth_cap', jarClothGeo, matCloth);
    jarCloth.position.set(shelfX, jarBaseY, shelfZ);
    animGroup.add(jarCloth);
    jarClothGeo.dispose();

    const jarBandGeo = new THREE.TorusGeometry(L.rJar * 0.76, 0.006 * S, 6, 14);
    jarBandGeo.rotateX(Math.PI * 0.5);
    const jarBand = makeMesh('honey_jar_band', jarBandGeo, matBrass);
    jarBand.position.set(shelfX, jarBaseY + 0.124 * S, shelfZ);
    animGroup.add(jarBand);
    jarBandGeo.dispose();

    // Dripping golden honey globs along upper rim & landing porch
    const dripGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 1.65, scaleZ: 0.72, seed: 11 });
    const dripPositions = [
      [-L.boxW * 0.28, L.stackTopY - 0.026 * S, L.boxD * 0.5 + 0.002 * S, 1.0],
      [L.boxW * 0.22, L.stackTopY - 0.018 * S, L.boxD * 0.5 + 0.002 * S, 0.78],
      [-L.boxW * 0.34, L.stackBaseY + 0.014 * S, L.boxD * 0.5 + 0.048 * S, 0.85]
    ];
    for (let di = 0; di < dripPositions.length; di++) {
      const [dx, dy, dz, ds] = dripPositions[di];
      const drip = makeMesh(`honey_drip_${di + 1}`, dripGeo, matHoney, false);
      drip.position.set(dx, dy, dz);
      drip.scale.setScalar(ds);
      animGroup.add(drip);
    }
    dripGeo.dispose();

    // Perched chunky vinyl bumblebees (1 on landing ramp, 1 on roof ridge)
    const beeBodyGeo = makeSmoothBlob(L.rBee, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.32, seed: 5 });
    const beeStripeGeo = new THREE.TorusGeometry(L.rBee * 0.86, 0.0055 * S, 6, 12);
    const beeWingGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.22, scaleZ: 0.82, seed: 9 });

    const beeConfigs = [
      { id: 'landing', parent: animGroup, pos: [0.11 * S, L.stackBaseY + 0.022 * S, L.boxD * 0.5 + 0.044 * S], yaw: -0.45 },
      { id: 'roof', parent: lidOffset, pos: [-0.14 * S, L.lidCollarH + L.roofPitchH + 0.030 * S, L.boxD * 0.5], yaw: 0.65 }
    ];
    for (const cfg of beeConfigs) {
      const beeGrp = makeGroup(`vinyl_bee_${cfg.id}`);
      beeGrp.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      beeGrp.rotation.y = cfg.yaw;
      cfg.parent.add(beeGrp);

      const bBody = makeMesh(`bee_body_${cfg.id}`, beeBodyGeo, matBeeYellow);
      beeGrp.add(bBody);

      const bStripe = makeMesh(`bee_stripe_${cfg.id}`, beeStripeGeo, matDark);
      bStripe.position.set(0, 0, -0.002 * S);
      beeGrp.add(bStripe);

      for (const sx of [-1, 1]) {
        const bWing = makeMesh(`bee_wing_${cfg.id}_${sx > 0 ? 'l' : 'r'}`, beeWingGeo, matGlass, false);
        bWing.position.set(sx * 0.018 * S, 0.016 * S, 0.002 * S);
        bWing.rotation.z = sx * 0.38;
        beeGrp.add(bWing);
      }
    }
    beeBodyGeo.dispose();
    beeStripeGeo.dispose();
    beeWingGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.stackTopY - L.tierH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCollarH + L.roofPitchH + 0.024 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.stackBaseY + 0.024 * S, L.boxD * 0.5 + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_beehive_body',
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