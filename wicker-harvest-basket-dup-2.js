// Asset: wicker_harvest_basket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan wicker harvest hamper with hollow cavity, folded cloth liner,
// hinged vaulted lid, side braided handles, harvest bounty, and brass foraging lantern.

export const meta = {
  id: 'wicker_harvest_basket',
  name: 'Wicker Harvest Basket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['wicker', 'harvest', 'basket', 'cozy', 'foraging', 'farm', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wicker basket cavity for produce, herbs, or foraging pickups',
    top_stack: 'Top center of woven lid for stacking folded cloth, twine, or small props',
    slot_1: 'Side strap clip point for hanging pruning shears, pouch, or trail charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_willow',
      options: ['golden_willow', 'honey_rattan', 'smoked_reed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.82,
      step: 0.04
    },
    hasHarvestBounty: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Willow Harvest',
      values: { colorway: 'golden_willow', accentColor: '', basketWidth: 0.64, hasHarvestBounty: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Forager',
      values: { colorway: 'smoked_reed', accentColor: '', basketWidth: 0.50, hasHarvestBounty: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Orchard Hamper',
      values: { colorway: 'honey_rattan', accentColor: '', basketWidth: 0.82, hasHarvestBounty: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Dusk Harvest',
      values: { colorway: 'smoked_reed', accentColor: '#FF9E2C', basketWidth: 0.68, hasHarvestBounty: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Meadow Picnic',
      values: { colorway: 'honey_rattan', accentColor: '#3B8C5A', basketWidth: 0.78, hasHarvestBounty: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_orchard_crate',
    'brass_foraging_lantern',
    'canvas_picnic_blanket',
    'iron_garden_trowel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_willow', 'honey_rattan', 'smoked_reed'], 'golden_willow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.50, 0.82, 0.64);
  const hasHarvestBounty = options.hasHarvestBounty !== undefined ? Boolean(options.hasHarvestBounty) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasHarvestBounty, openAmount, nightMode, scale: scaleVal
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
    golden_willow: { wicker: '#C48B4B', rim: '#8C592C', leather: '#5A3A22', cloth: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
    honey_rattan:  { wicker: '#D6A462', rim: '#9C6B3F', leather: '#6E4528', cloth: '#2F6FD6', brass: '#E0B25A', glow: '#FFB347' },
    smoked_reed:   { wicker: '#8F6A48', rim: '#5E4229', leather: '#422B1A', cloth: '#3B8C5A', brass: '#C89B48', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_willow;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = basketWidth * S;
  const baseD = 0.46 * S;
  const baseH = 0.34 * S;
  const footH = 0.024 * S;
  const wallT = 0.038 * S;
  const rimH = 0.036 * S;
  const lidH = 0.056 * S;
  const archH = 0.048 * S;
  const lidHingeY = footH + baseH + rimH * 0.45;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.22;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, rimH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, hasHarvestBounty
  });

  const matWicker = makeMat('mat_wicker_body', 'wood_natural', {
    color: pal.wicker, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_wicker_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_leather_strap', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_cloth_lining', 'cloth_accent', {
    color: clothHex, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4D8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matApple = makeMat('mat_harvest_apple', 'organic_skin', {
    color: '#C8343A', roughness: 0.28, metalness: 0.04, aoMode: 'warm'
  });
  const matPumpkin = makeMat('mat_harvest_pumpkin', 'organic_skin', {
    color: '#E5852C', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_harvest_leaf', 'cloth_accent', {
    color: '#488F42', roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matWheat = makeMat('mat_harvest_wheat', 'wood_natural', {
    color: '#E2C278', roughness: 0.84, metalness: 0.0, aoMode: 'warm'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_willow;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wicker_body) matByName.mat_wicker_body.color.set(p.wicker);
    if (matByName.mat_wicker_rim) matByName.mat_wicker_rim.color.set(p.rim);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_cloth_lining) matByName.mat_cloth_lining.color.set(cHex);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Hollow wicker basket body + corner rattan feet
  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.026 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.014 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`basket_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Braided upper rim loop + mid weave rib + lower trim loop
  const makeLoopPts = (hw, hd, yVal, cornerInset) => [
    [-hw + cornerInset, yVal, hd], [hw - cornerInset, yVal, hd],
    [hw, yVal, hd - cornerInset], [hw, yVal, -hd + cornerInset],
    [hw - cornerInset, yVal, -hd], [-hw + cornerInset, yVal, -hd],
    [-hw, yVal, -hd + cornerInset], [-hw, yVal, hd - cornerInset]
  ];

  const rimLoopGeo = makeTaperedTube(
    makeLoopPts(L.baseW * 0.5 + 0.006 * S, L.baseD * 0.5 + 0.006 * S, L.footH + L.baseH - 0.004 * S, 0.036 * S),
    0.021 * S,
    { closed: true, tubularSeg: 36, radialSeg: 10, profile: 'round' }
  );
  const rimLoop = markNamedPart(makeMesh('basket_rim_braid', rimLoopGeo, matRim));
  animGroup.add(rimLoop);
  rimLoopGeo.dispose();

  const midBandGeo = makeTaperedTube(
    makeLoopPts(L.baseW * 0.5 + 0.005 * S, L.baseD * 0.5 + 0.005 * S, L.footH + L.baseH * 0.50, 0.032 * S),
    0.012 * S,
    { closed: true, tubularSeg: 32, radialSeg: 8, profile: 'round' }
  );
  animGroup.add(makeMesh('basket_mid_weave_band', midBandGeo, matRim));
  midBandGeo.dispose();

  const botBandGeo = makeTaperedTube(
    makeLoopPts(L.baseW * 0.5 + 0.004 * S, L.baseD * 0.5 + 0.004 * S, L.footH + 0.026 * S, 0.032 * S),
    0.013 * S,
    { closed: true, tubularSeg: 32, radialSeg: 8, profile: 'round' }
  );
  animGroup.add(makeMesh('basket_base_weave_band', botBandGeo, matRim));
  botBandGeo.dispose();

  // 3. Cozy folded cloth liner inside cavity + draped rim flaps
  const linerPadGeo = makeRoundedBox(L.baseW - L.wallT * 2.15, 0.022 * S, L.baseD - L.wallT * 2.15, 0.008 * S, 1, 2.4);
  const linerPad = markNamedPart(makeMesh('basket_cloth_liner', linerPadGeo, matCloth));
  linerPad.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(linerPad);
  linerPadGeo.dispose();

  const frontFlapGeo = makeSubdividedSheet(L.baseW * 0.62, 0.095 * S, 0.010 * S, {
    segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.94, curveZ: 0.012 * S, pleatAmp: 0.005 * S, pleatCount: 4, centered: false
  });
  const frontFlap = makeMesh('basket_liner_flap_f', frontFlapGeo, matCloth);
  frontFlap.position.set(0, L.footH + L.baseH + 0.008 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(frontFlap);
  frontFlapGeo.dispose();

  const sideFlapGeo = makeSubdividedSheet(L.baseD * 0.52, 0.082 * S, 0.010 * S, {
    segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92, curveZ: 0.010 * S, pleatAmp: 0.004 * S, pleatCount: 3, centered: false
  });
  for (const sx of [-1, 1]) {
    const sFlap = makeMesh(`basket_liner_flap_${sx > 0 ? 'l' : 'r'}`, sideFlapGeo, matCloth);
    sFlap.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    sFlap.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH + 0.006 * S, -0.02 * S);
    animGroup.add(sFlap);
  }
  sideFlapGeo.dispose();

  // 4. Twin side braided carrying handles (outside lid sweep arc)
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.5 - 0.004 * S);
    const hOut = sx * (L.baseW * 0.5 + 0.088 * S);
    const hy = L.footH + L.baseH * 0.64;
    const handlePts = [
      [hx, hy - 0.02 * S, -0.095 * S],
      [hOut, hy + 0.025 * S, -0.062 * S],
      [hOut + sx * 0.012 * S, hy + 0.042 * S, 0],
      [hOut, hy + 0.025 * S, 0.062 * S],
      [hx, hy - 0.02 * S, 0.095 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, [0.016 * S, 0.020 * S, 0.022 * S, 0.020 * S, 0.016 * S], {
      tubularSeg: 18, radialSeg: 8, profile: 'round', capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`basket_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matRim));
    animGroup.add(handleMesh);
    hGeo.dispose();
  }

  // 5. Front leather buckle straps, brass rivets & rear brass strap hinges
  const strapGeo = makeRoundedBox(0.042 * S, L.baseH * 0.62, 0.014 * S, 0.005 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.014 * S, 0.005 * S, 1, 3.0));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.056 * S, 10);

  for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
    const xPos = sx[0] * L.baseW * 0.27;
    const strapF = makeMesh(`basket_front_strap_${idx + 1}`, strapGeo, matLeather);
    strapF.position.set(xPos, L.footH + L.baseH * 0.64, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(strapF);

    const buckle = makeMesh(`basket_front_buckle_${idx + 1}`, buckleGeo, matBrass);
    buckle.position.set(xPos, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.015 * S);
    animGroup.add(buckle);

    const rivF = makeMesh(`basket_front_rivet_${idx + 1}`, rivetGeo, matBrass);
    rivF.position.set(xPos, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(rivF);

    // Rear strap hinges for back_34 polish
    const hingeB = makeMesh(`basket_rear_hinge_${idx + 1}`, hingePlateGeo, matBrass);
    hingeB.position.set(xPos, L.footH + L.baseH * 0.84, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(hingeB);

    const knuckle = makeMesh(`basket_hinge_knuckle_${idx + 1}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(xPos, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  strapGeo.dispose(); buckleGeo.dispose(); rivetGeo.dispose(); hingePlateGeo.dispose(); hingeKnuckleGeo.dispose();

  // 6. Front harvest tag decal
  const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7ECD5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C592C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#488F42';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.25, h * 0.30, 12, 6, -0.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.62, h * 0.52, w * 0.58);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('basket_harvest_tag', bodyMesh, matTagDecal, [0.16 * S, 0.08 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Asymmetric side-mounted brass foraging lantern (+X front-side lug)
  const lantX = L.baseW * 0.5 + 0.068 * S;
  const lantY = L.footH + L.baseH * 0.52;
  const lantZ = L.baseD * 0.28;

  const hookMesh = makeStrutBetween(
    'lantern_mount_hook',
    [L.baseW * 0.5 - 0.012 * S, lantY + 0.085 * S, lantZ],
    [lantX, lantY + 0.072 * S, lantZ],
    0.008 * S, matBrass, { embed: 0.008 * S, parent: animGroup }
  );
  markNamedPart(hookMesh);

  const lantCapGeo = makeLatheProfile([
    [0, 0.048 * S], [0.012 * S, 0.046 * S], [0.036 * S, 0.018 * S],
    [0.044 * S, 0.006 * S], [0.042 * S, 0], [0, 0]
  ], 12);
  const lantCap = makeMesh('lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantX, lantY + 0.030 * S, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.012 * S], [0.034 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const lantBase = makeMesh('lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantX, lantY - 0.054 * S, lantZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0.002 * S], [0.037 * S, 0.032 * S], [0.031 * S, 0.060 * S], [0, 0.060 * S]
  ], 12);
  const lantGlass = makeMesh('lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantY - 0.030 * S, lantZ);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const flameGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 11 });
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
  flameMesh.position.set(lantX, lantY - 0.002 * S, lantZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  for (let ci = 0; ci < 3; ci++) {
    const ang = (ci / 3) * Math.PI * 2 + 0.3;
    const cx = lantX + Math.cos(ang) * 0.039 * S;
    const cz = lantZ + Math.sin(ang) * 0.039 * S;
    makeStrutBetween(
      `lantern_cage_bar_${ci + 1}`,
      [cx, lantY - 0.040 * S, cz],
      [cx, lantY + 0.036 * S, cz],
      0.0042 * S, matBrass, { embed: 0.004 * S, parent: animGroup }
    );
  }

  // 8. Interior harvest bounty (tucked cleanly inside hollow cavity + vaulted lid clearance)
  if (L.hasHarvestBounty) {
    const innerHalfW = L.baseW * 0.5 - L.wallT - 0.045 * S;
    const innerHalfD = L.baseD * 0.5 - L.wallT - 0.045 * S;
    const produceY = L.cavityFloorY + 0.062 * S;

    // 2 sculpted harvest gourds/pumpkins
    const gourdSpecs = [
      { id: 1, x: -innerHalfW * 0.42, y: produceY + 0.022 * S, z: -innerHalfD * 0.14, r: 0.068 * S, sy: 0.82 },
      { id: 2, x: innerHalfW * 0.46, y: produceY + 0.012 * S, z: -innerHalfD * 0.22, r: 0.056 * S, sy: 0.86 }
    ];
    for (const gs of gourdSpecs) {
      const gGeo = makeSmoothBlob(gs.r, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 5.0, scaleX: 1.05, scaleY: gs.sy, scaleZ: 1.02, seed: 20 + gs.id });
      const gourd = markNamedPart(makeMesh(`harvest_pumpkin_${gs.id}`, gGeo, matPumpkin));
      gourd.position.set(gs.x, gs.y, gs.z);
      gourd.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(gourd);
      gGeo.dispose();

      const stemGeo = makeTaperedTube(
        [[0, 0, 0], [0.006 * S, 0.022 * S, 0.004 * S], [0.016 * S, 0.034 * S, 0.008 * S]],
        [0.011 * S, 0.008 * S, 0.005 * S],
        { tubularSeg: 8, radialSeg: 6, capEnds: true }
      );
      const stem = makeMesh(`harvest_pumpkin_stem_${gs.id}`, stemGeo, matRim);
      stem.position.set(gs.x, gs.y + gs.r * gs.sy * 0.78, gs.z);
      animGroup.add(stem);
      stemGeo.dispose();
    }

    // 5 glossy orchard apples + leaves
    const appleSpots = [
      [0.02 * S, produceY + 0.036 * S, innerHalfD * 0.28],
      [-innerHalfW * 0.56, produceY + 0.020 * S, innerHalfD * 0.42],
      [innerHalfW * 0.34, produceY + 0.032 * S, innerHalfD * 0.38],
      [-0.06 * S, produceY + 0.068 * S, -0.02 * S],
      [innerHalfW * 0.14, produceY + 0.058 * S, 0.06 * S]
    ];
    const appleGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 0.90, scaleZ: 1.0, seed: 41 });
    const leafGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.45, scaleY: 0.22, scaleZ: 0.72, seed: 55 });

    for (const [ai, [ax, ay, az]] of appleSpots.entries()) {
      const apple = makeMesh(`harvest_apple_${ai + 1}`, appleGeo, matApple);
      apple.position.set(ax, ay, az);
      apple.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      animGroup.add(apple);

      if (ai < 3) {
        const leaf = makeMesh(`harvest_leaf_${ai + 1}`, leafGeo, matLeaf);
        leaf.position.set(ax + 0.018 * S, ay + 0.038 * S, az + 0.008 * S);
        leaf.rotation.set(0.25, ai * 1.1, 0.35);
        animGroup.add(leaf);
      }
    }
    appleGeo.dispose(); leafGeo.dispose();

    // Tied golden wheat sheaf tucked across the rear-left cavity
    const sheafGroup = markNamedPart(makeMesh(
      'harvest_wheat_sheaf',
      makeTaperedTube(
        [
          [-innerHalfW * 0.65, produceY + 0.035 * S, innerHalfD * 0.08],
          [-innerHalfW * 0.20, produceY + 0.068 * S, -innerHalfD * 0.18],
          [innerHalfW * 0.22, produceY + 0.072 * S, -innerHalfD * 0.36]
        ],
        [0.036 * S, 0.022 * S, 0.042 * S],
        { tubularSeg: 14, radialSeg: 8, capEnds: true }
      ),
      matWheat
    ));
    animGroup.add(sheafGroup);

    const wheatBandGeo = new THREE.TorusGeometry(0.025 * S, 0.006 * S, 8, 14);
    const wheatBand = makeMesh('harvest_wheat_tie', wheatBandGeo, matCloth);
    wheatBand.position.set(-innerHalfW * 0.20, produceY + 0.068 * S, -innerHalfD * 0.18);
    wheatBand.rotation.set(0.25, 0.95, 0.15);
    animGroup.add(wheatBand);
    wheatBandGeo.dispose();
  }

  // 9. Hinged hollow vaulted woven lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW * 1.02, L.baseW * 0.96, L.lidH,
    L.baseD * 1.02, L.baseD * 0.96, L.archH,
    { hollow: true, wallThickness: 0.028 * S }
  );
  const lidMesh = markNamedPart(makeMesh('basket_lid', lidGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = makeTaperedTube(
    makeLoopPts(L.baseW * 0.51, L.baseD * 0.51, 0.008 * S, 0.036 * S).map(([x, y, z]) => [x, y, z + L.baseD * 0.5]),
    0.016 * S,
    { closed: true, tubularSeg: 34, radialSeg: 8, profile: 'round' }
  );
  lidOffset.add(makeMesh('basket_lid_rim', lidRimGeo, matRim));
  lidRimGeo.dispose();

  // Twin leather lid straps + brass center clasp tab
  const lidStrapGeo = makeVaultedChestBox(
    0.044 * S, 0.044 * S, L.lidH + 0.010 * S,
    L.baseD * 1.04, L.baseD * 0.98, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.016 * S }
  );
  for (const [bIdx, sx] of [[1, -1], [2, 1]]) {
    const lStrap = makeMesh(`basket_lid_strap_${bIdx}`, lidStrapGeo, matLeather);
    lStrap.position.set(sx * L.baseW * 0.27, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lStrap);
  }
  lidStrapGeo.dispose();

  // Woven top crown handle loop on lid
  const topHandleGeo = makeTaperedTube(
    [
      [-0.09 * S, L.lidH + L.archH - 0.008 * S, L.baseD * 0.5],
      [-0.06 * S, L.lidH + L.archH + 0.046 * S, L.baseD * 0.5],
      [0, L.lidH + L.archH + 0.056 * S, L.baseD * 0.5],
      [0.06 * S, L.lidH + L.archH + 0.046 * S, L.baseD * 0.5],
      [0.09 * S, L.lidH + L.archH - 0.008 * S, L.baseD * 0.5]
    ],
    [0.013 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S],
    { tubularSeg: 16, radialSeg: 8, capEnds: true }
  );
  lidOffset.add(markNamedPart(makeMesh('basket_lid_handle', topHandleGeo, matRim)));
  topHandleGeo.dispose();

  // Center leather pull tab + brass stud on front lip of lid
  const pullTabGeo = makeRoundedBox(0.046 * S, 0.058 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const pullTab = makeMesh('basket_lid_pull_tab', pullTabGeo, matLeather);
  pullTab.position.set(0, 0.004 * S, L.baseD + 0.014 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  const pullStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const pullStud = makeMesh('basket_lid_pull_stud', pullStudGeo, matBrass);
  pullStud.position.set(0, 0.002 * S, L.baseD + 0.024 * S);
  lidOffset.add(pullStud);
  pullStudGeo.dispose();

  // 10. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.022 * S, L.footH + L.baseH * 0.60, 0.08 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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