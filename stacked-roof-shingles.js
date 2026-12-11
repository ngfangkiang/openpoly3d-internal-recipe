// Asset: stacked_roof_shingles | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted architectural roof shingle bundles cross-stacked on a reinforced timber pallet with tension straps, shipping decals, optional roofing tools, and corner safety beacon.

export const meta = {
  id: 'stacked_roof_shingles',
  name: 'Stacked Roof Shingles',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_stack', 'stackable_surface', 'customizable_colorway'],
  sceneTags: ['roofing', 'shingles', 'construction', 'materials', 'pallet', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the shingle stack for placing tools, extra bundles, or small props',
    slot_1: 'Front-left corner deck ledge for small supply items or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_slate',
      options: ['charcoal_slate', 'terracotta_clay', 'cedar_shake']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackTiers: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasWorkTools: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Charcoal Slate Pallet',
      values: { colorway: 'charcoal_slate', accentColor: '', stackTiers: 3, hasWorkTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cedar Stack',
      values: { colorway: 'cedar_shake', accentColor: '', stackTiers: 2, hasWorkTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Terracotta Delivery',
      values: { colorway: 'terracotta_clay', accentColor: '', stackTiers: 5, hasWorkTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Beacon Stack',
      values: { colorway: 'charcoal_slate', accentColor: '#FF9E2C', stackTiers: 4, hasWorkTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Terracotta Bulk',
      values: { colorway: 'terracotta_clay', accentColor: '#00E5FF', stackTiers: 4, hasWorkTools: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'timber_plank_stack',
    'red_brick_pallet',
    'roofing_tool_crate',
    'construction_barrier_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_slate', 'terracotta_clay', 'cedar_shake'], 'charcoal_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackTiers = clampInt(options.stackTiers, 2, 5, 3);
  const hasWorkTools = options.hasWorkTools !== undefined ? Boolean(options.hasWorkTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackTiers, hasWorkTools, nightMode, scale: scaleVal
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
    charcoal_slate:  { shingle: '#464E59', shingleAlt: '#56606E', wood: '#9C6B3F', woodDark: '#754C28', wrapper: '#D6B98C', strap: '#2F6FD6', beacon: '#FF9E2C' },
    terracotta_clay: { shingle: '#B8543B', shingleAlt: '#C96649', wood: '#9A6C42', woodDark: '#6E4826', wrapper: '#DFC7A0', strap: '#3B8C5A', beacon: '#FF9E2C' },
    cedar_shake:     { shingle: '#8E5A38', shingleAlt: '#A36B44', wood: '#A87C4F', woodDark: '#785431', wrapper: '#D8C29D', strap: '#C93B4B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_slate;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const strapHex = resolveHex(accentColor, pal.strap);

  const S = scaleVal;
  const palletW = 1.16 * S;
  const palletD = 0.96 * S;
  const skidH = 0.026 * S;
  const blockH = 0.082 * S;
  const deckH = 0.026 * S;
  const palletH = skidH + blockH + deckH;
  const bundleL = 0.96 * S;
  const bundleW = 0.42 * S;
  const bundleH = 0.125 * S;
  const tierGap = 0.004 * S;
  const stackTopY = palletH + stackTiers * bundleH + Math.max(0, stackTiers - 1) * tierGap;
  const rRivet = 0.009 * S;
  const rTin = 0.068 * S;
  const tinH = 0.115 * S;
  const rLens = 0.032 * S;

  const L = strictLayout({
    S, palletW, palletD, skidH, blockH, deckH, palletH,
    bundleL, bundleW, bundleH, tierGap, stackTopY,
    rRivet, rTin, tinH, rLens, stackTiers, hasWorkTools
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matShingle = makeMat('mat_shingle_primary', 'primary_surface', {
    color: pal.shingle, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'roof_tiles'
  });
  const matShingleAlt = makeMat('mat_shingle_tab', 'primary_surface', {
    color: pal.shingleAlt, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'roof_tiles'
  });
  const matPalletWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_wood_handle', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.02
  });
  const matWrapper = makeMat('mat_bundle_wrapper', 'secondary_trim', {
    color: pal.wrapper, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_tension_strap', 'cloth_accent', {
    color: strapHex, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: '#A8B5C4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_brass_fastener', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_slate;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = rHex(applied.accentColor, p.strap);
    if (matByName.mat_shingle_primary) matByName.mat_shingle_primary.color.set(p.shingle);
    if (matByName.mat_shingle_tab) matByName.mat_shingle_tab.color.set(p.shingleAlt);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_wood_handle) matByName.mat_wood_handle.color.set(p.woodDark);
    if (matByName.mat_bundle_wrapper) matByName.mat_bundle_wrapper.color.set(p.wrapper);
    if (matByName.mat_tension_strap) matByName.mat_tension_strap.color.set(sHex);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.45);
    }
  });

  const skidGeo = makeRoundedBox(0.115 * S, L.skidH, L.palletD, 0.006 * S, { segments: 1, smoothness: smoothVal, flatAxes: ['y'] });
  const blockGeo = makeRoundedBox(0.115 * S, L.blockH + 0.012 * S, 0.125 * S, 0.008 * S, { segments: 1, smoothness: smoothVal });
  const deckPlankGeo = makeRoundedBox(L.palletW, L.deckH, 0.128 * S, 0.006 * S, { segments: 1, smoothness: smoothVal, flatAxes: ['y'] });
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.palletH - 0.008 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const skidXs = [-L.palletW * 0.43, 0, L.palletW * 0.43];
  const blockZs = [-L.palletD * 0.41, 0, L.palletD * 0.41];

  for (const [si, sx] of skidXs.entries()) {
    const skid = makeMesh(`pallet_skid_${si + 1}`, skidGeo, matPalletWood);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);
    for (const [bi, bz] of blockZs.entries()) {
      const blk = makeMesh(`pallet_block_${si + 1}_${bi + 1}`, blockGeo, matWoodDark);
      blk.position.set(sx, L.skidH + L.blockH * 0.5, bz);
      animGroup.add(blk);
    }
  }

  const plankCount = 6;
  const plankSpanZ = L.palletD - 0.132 * S;
  let frontDeckPlank = null;
  for (let pi = 0; pi < plankCount; pi++) {
    const u = pi / (plankCount - 1) - 0.5;
    const plank = makeMesh(`pallet_deck_plank_${pi + 1}`, deckPlankGeo, matPalletWood);
    plank.position.set(0, L.skidH + L.blockH + L.deckH * 0.5, u * plankSpanZ);
    plank.rotation.y = (rand() - 0.5) * 0.012;
    animGroup.add(plank);
    if (pi === plankCount - 1) frontDeckPlank = markNamedPart(plank);
  }

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`pallet_corner_bracket_${tag}`, bracketGeo, matDarkIron);
      brk.position.set(sx * (L.palletW * 0.5 - 0.022 * S), L.palletH * 0.5, sz * (L.palletD * 0.5 - 0.022 * S));
      animGroup.add(brk);

      const rv = makeMesh(`pallet_corner_rivet_${tag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.palletW * 0.5 + 0.008 * S), L.palletH * 0.68, sz * (L.palletD * 0.5 - 0.022 * S));
      animGroup.add(rv);
    }
  }
  skidGeo.dispose();
  blockGeo.dispose();
  deckPlankGeo.dispose();
  bracketGeo.dispose();

  const bundleCoreGeo = makeRoundedBox(L.bundleL, L.bundleH, L.bundleW, 0.012 * S, { segments: 2, smoothness: smoothVal });
  const wrapperGeo = makeRoundedBox(L.bundleL * 0.44, L.bundleH + 0.012 * S, L.bundleW + 0.014 * S, 0.010 * S, { segments: 1, smoothness: smoothVal });

  const tabStripPts = [
    [-L.bundleL * 0.48, -0.014 * S],
    [-L.bundleL * 0.18, -0.014 * S],
    [-L.bundleL * 0.16, 0.002 * S],
    [-L.bundleL * 0.13, 0.002 * S],
    [-L.bundleL * 0.11, -0.014 * S],
    [L.bundleL * 0.11, -0.014 * S],
    [L.bundleL * 0.13, 0.002 * S],
    [L.bundleL * 0.16, 0.002 * S],
    [L.bundleL * 0.18, -0.014 * S],
    [L.bundleL * 0.48, -0.014 * S],
    [L.bundleL * 0.48, 0.018 * S],
    [-L.bundleL * 0.48, 0.018 * S]
  ];
  const tabStripGeo = makeBeveledExtrude(tabStripPts, 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });

  let frontLabelHost = null;
  let rearLabelHost = null;

  for (let t = 0; t < L.stackTiers; t++) {
    const tierY = L.palletH + t * (L.bundleH + L.tierGap) + L.bundleH * 0.5;
    const isCross = t % 2 === 1;
    const bLen = isCross ? L.palletD * 0.90 : L.bundleL;
    const scaleL = bLen / L.bundleL;
    const pairOffset = isCross ? L.palletW * 0.235 : L.palletD * 0.235;

    for (const [bi, side] of [-1, 1].entries()) {
      const jitterYaw = (rand() - 0.5) * 0.032;
      const jitterA = (rand() - 0.5) * 0.012 * S;
      const bGroup = new THREE.Group();
      bGroup.name = `shingle_bundle_t${t + 1}_${bi + 1}`;
      if (isCross) {
        bGroup.position.set(side * pairOffset + jitterA, tierY, (rand() - 0.5) * 0.012 * S);
        bGroup.rotation.y = Math.PI * 0.5 + jitterYaw;
      } else {
        bGroup.position.set((rand() - 0.5) * 0.012 * S, tierY, side * pairOffset + jitterA);
        bGroup.rotation.y = jitterYaw;
      }

      const core = makeMesh(`shingle_core_t${t + 1}_${bi + 1}`, bundleCoreGeo, (t + bi) % 2 === 0 ? matShingle : matShingleAlt);
      core.scale.set(scaleL, 1, 1);
      bGroup.add(core);

      const wrap = makeMesh(`shingle_wrapper_t${t + 1}_${bi + 1}`, wrapperGeo, matWrapper);
      wrap.scale.set(scaleL, 1, 1);
      bGroup.add(wrap);

      for (const [li, ly] of [-0.032 * S, 0.024 * S].entries()) {
        const frontTab = makeMesh(`shingle_tabs_f_t${t + 1}_${bi + 1}_${li + 1}`, tabStripGeo, li === 0 ? matShingleAlt : matShingle);
        frontTab.scale.set(scaleL * 0.98, 1, 1);
        frontTab.position.set(0, ly, L.bundleW * 0.5 + 0.004 * S);
        bGroup.add(frontTab);

        const rearTab = makeMesh(`shingle_tabs_b_t${t + 1}_${bi + 1}_${li + 1}`, tabStripGeo, li === 0 ? matShingle : matShingleAlt);
        rearTab.scale.set(scaleL * 0.98, 1, 1);
        rearTab.position.set(0, ly, -L.bundleW * 0.5 - 0.004 * S);
        rearTab.rotation.y = Math.PI;
        bGroup.add(rearTab);
      }

      if (t === 0 && side === 1) frontLabelHost = markNamedPart(wrap);
      if (t === 0 && side === -1) rearLabelHost = markNamedPart(wrap);
      animGroup.add(bGroup);
    }
  }
  bundleCoreGeo.dispose();
  wrapperGeo.dispose();
  tabStripGeo.dispose();

  const strapHalfZ = L.palletD * 0.47;
  const strapBotY = L.skidH + L.blockH + 0.006 * S;
  const strapTopY = L.stackTopY + 0.012 * S;
  const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.6));

  for (const [si, sx] of [-L.palletW * 0.26, L.palletW * 0.26].entries()) {
    const strapPts = [
      [sx, strapBotY, -strapHalfZ],
      [sx, strapTopY, -strapHalfZ],
      [sx, strapTopY + 0.004 * S, 0],
      [sx, strapTopY, strapHalfZ],
      [sx, strapBotY, strapHalfZ],
      [sx, strapBotY - 0.004 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.28, normalHint: [1, 0, 0]
    });
    const strap = markNamedPart(makeMesh(`pallet_tension_strap_${si + 1}`, strapGeo, matStrap));
    animGroup.add(strap);
    strapGeo.dispose();

    const crimp = makeMesh(`strap_crimp_seal_${si + 1}`, crimpGeo, matSteel);
    crimp.position.set(sx, strapTopY + 0.008 * S, 0.04 * S);
    animGroup.add(crimp);
  }
  crimpGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_shingle_manifest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROOF SHINGLES', w * 0.5, 38, w - 40);
    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('3-TAB CLASS A · 32 KG', w * 0.5, 74, w - 40);
    ctx2d.fillStyle = '#242933';
    for (let bi = 0; bi < 18; bi++) {
      const bw = bi % 3 === 0 ? 5 : 2;
      ctx2d.fillRect(36 + bi * 10, 88, bw, 24);
    }
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.02 });

  if (frontLabelHost) {
    mountSurfaceDecal('shingle_front_manifest', frontLabelHost, matSpecDecal, [0.24 * S, 0.095 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: frontLabelHost.parent || animGroup
    });
  }
  if (rearLabelHost) {
    mountSurfaceDecal('shingle_rear_manifest', rearLabelHost, matSpecDecal, [0.22 * S, 0.088 * S], {
      face: '-z',
      surfaceOffset: 0.005 * S,
      parent: rearLabelHost.parent || animGroup
    });
  }

  const beaconX = L.palletW * 0.5 - 0.028 * S;
  const beaconZ = L.palletD * 0.5 - 0.028 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const beaconClamp = markNamedPart(makeMesh('safety_beacon_clamp', clampGeo, matDarkIron));
  beaconClamp.position.set(beaconX, L.palletH + 0.018 * S, beaconZ);
  animGroup.add(beaconClamp);
  clampGeo.dispose();

  const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rLens * 0.85, L.rLens, 0.064 * S, 8)));
  const beaconLens = markNamedPart(makeMesh('safety_beacon_lens', lensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, L.palletH + 0.068 * S, beaconZ);
  animGroup.add(beaconLens);
  lensGeo.dispose();

  const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.052 * S, 0.005 * S, 1, 2.4));
  const beaconCap = makeMesh('safety_beacon_cap', beaconCapGeo, matBrass);
  beaconCap.position.set(beaconX, L.palletH + 0.104 * S, beaconZ);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  if (L.hasWorkTools) {
    const loosePts = [
      [-0.36 * S, -0.14 * S],
      [-0.13 * S, -0.14 * S],
      [-0.12 * S, -0.05 * S],
      [-0.10 * S, -0.05 * S],
      [-0.09 * S, -0.14 * S],
      [0.09 * S, -0.14 * S],
      [0.10 * S, -0.05 * S],
      [0.12 * S, -0.05 * S],
      [0.13 * S, -0.14 * S],
      [0.36 * S, -0.14 * S],
      [0.36 * S, 0.14 * S],
      [-0.36 * S, 0.14 * S]
    ];
    const looseShingleGeo = makeBeveledExtrude(loosePts, 0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const looseSpecs = [
      [-0.08 * S, 0.06 * S, 0.08],
      [-0.04 * S, 0.09 * S, -0.14],
      [0.02 * S, 0.05 * S, 0.22]
    ];
    for (const [li, [lx, lz, lYaw]] of looseSpecs.entries()) {
      const sh = makeMesh(`loose_top_shingle_${li + 1}`, looseShingleGeo, li === 1 ? matShingleAlt : matShingle);
      sh.position.set(lx, L.stackTopY + 0.008 * S + li * 0.018 * S, lz);
      sh.rotation.y = lYaw;
      animGroup.add(sh);
    }

    const leanTilt = 0.26;
    const leanHeight = 0.28 * S;
    const leanShingle = markNamedPart(makeMesh('leaning_spare_shingle', looseShingleGeo, matShingleAlt));
    leanShingle.rotation.set(0, Math.PI * 0.5, Math.PI * 0.5 - leanTilt);
    leanShingle.position.set(
      L.palletW * 0.5 + 0.052 * S,
      leanHeight * 0.5 * Math.cos(leanTilt) + 0.012 * S,
      -0.06 * S
    );
    animGroup.add(leanShingle);
    looseShingleGeo.dispose();

    const hammerGroup = markNamedPart(new THREE.Group());
    hammerGroup.name = 'roofing_hammer_group';
    hammerGroup.position.set(-0.26 * S, L.stackTopY + 0.024 * S, -0.16 * S);
    hammerGroup.rotation.y = 0.52;

    const handleGeo = makeTaperedTube(
      [[-0.17 * S, 0, 0], [-0.04 * S, 0.004 * S, 0], [0.14 * S, 0, 0]],
      [0.016 * S, 0.013 * S, 0.014 * S],
      12, 8, { profile: 'round' }
    );
    const handleMesh = makeMesh('hammer_handle', handleGeo, matWoodDark);
    hammerGroup.add(handleMesh);
    handleGeo.dispose();

    const headPts = [
      [-0.032 * S, -0.072 * S],
      [0.032 * S, -0.072 * S],
      [0.024 * S, -0.018 * S],
      [0.024 * S, 0.038 * S],
      [0.036 * S, 0.078 * S],
      [-0.012 * S, 0.088 * S],
      [-0.028 * S, 0.032 * S],
      [-0.024 * S, -0.018 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.034 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const headMesh = makeMesh('hammer_steel_head', headGeo, matSteel);
    headMesh.position.set(0.135 * S, 0, 0);
    hammerGroup.add(headMesh);
    headGeo.dispose();

    const collarGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.024 * S, 8);
    const collarMesh = makeMesh('hammer_brass_collar', collarGeo, matBrass);
    collarMesh.rotation.z = Math.PI * 0.5;
    collarMesh.position.set(0.095 * S, 0, 0);
    hammerGroup.add(collarMesh);
    collarGeo.dispose();
    animGroup.add(hammerGroup);

    const tinProfile = [
      [0, 0],
      [L.rTin * 0.96, 0],
      [L.rTin, 0.010 * S],
      [L.rTin, L.tinH - 0.012 * S],
      [L.rTin * 1.04, L.tinH - 0.004 * S],
      [L.rTin * 0.92, L.tinH],
      [0, L.tinH]
    ];
    const tinGeo = makeLatheProfile(tinProfile, 16);
    const nailTin = markNamedPart(makeMesh('galvanized_nail_tin', tinGeo, matSteel));
    nailTin.position.set(0.30 * S, L.stackTopY + 0.002 * S, -0.18 * S);
    animGroup.add(nailTin);
    tinGeo.dispose();

    const nailPileGeo = makeSmoothBlob(L.rTin * 0.62, {
      wSeg: 10, hSeg: 6, amp: 0.14, freq: 4.5, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
    });
    const nailPile = makeMesh('galvanized_nail_mound', nailPileGeo, matDarkIron);
    nailPile.position.set(0.30 * S, L.stackTopY + L.tinH + 0.004 * S, -0.18 * S);
    animGroup.add(nailPile);
    nailPileGeo.dispose();

    const matTinDecal = makeCanvasDecal('mat_nail_tin_badge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#242933';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.fillStyle = '#242933';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NAILS', w * 0.5, h * 0.48, w * 0.68);
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText('38 MM', w * 0.5, h * 0.68, w * 0.68);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.22 });

    mountSurfaceDecal('nail_tin_top_badge', nailTin, matTinDecal, [L.rTin * 1.4, L.rTin * 1.4], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.088 * S, 0.005 * S, 1, 2.4));
    for (const [gi, gx] of [-L.palletW * 0.26, L.palletW * 0.26].entries()) {
      const guard = makeMesh(`strap_edge_guard_${gi + 1}`, guardGeo, matDarkIron);
      guard.position.set(gx, L.stackTopY + 0.006 * S, strapHalfZ - 0.025 * S);
      animGroup.add(guard);
    }
    guardGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.stackTopY + (L.hasWorkTools ? 0.055 * S : 0.012 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', frontDeckPlank || animGroup, [-L.palletW * 0.36, L.palletH + 0.004 * S, L.palletD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shingle_pallet',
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