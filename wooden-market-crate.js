// Asset: wooden_market_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_market_crate',
  name: 'Wooden Market Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['market', 'crate', 'wooden', 'produce', 'merchant', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for produce, pickups, or glowing quest goods',
    top_stack: 'Top center of slatted lid for stacking baskets, lanterns, or small market props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchard_oak',
      options: ['orchard_oak', 'harbor_pine', 'spice_bazaar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasProducePack: {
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
      label: 'Orchard Oak Market Crate',
      values: { colorway: 'orchard_oak', accentColor: '', crateWidth: 0.94, hasProducePack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Harbor Crate',
      values: { colorway: 'harbor_pine', accentColor: '', crateWidth: 0.72, hasProducePack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Spice Bazaar Crate',
      values: { colorway: 'spice_bazaar', accentColor: '', crateWidth: 1.16, hasProducePack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Market Lantern Crate',
      values: { colorway: 'spice_bazaar', accentColor: '#FF9E2C', crateWidth: 0.96, hasProducePack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Shipping Crate',
      values: { colorway: 'harbor_pine', accentColor: '#00E5FF', crateWidth: 1.08, hasProducePack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_market_barrel',
    'woven_produce_basket',
    'market_chalkboard_sign',
    'brass_hanging_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchard_oak', 'harbor_pine', 'spice_bazaar'], 'orchard_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.16, 0.94);
  const hasProducePack = options.hasProducePack !== undefined ? Boolean(options.hasProducePack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasProducePack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orchard_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      cloth: '#D8C39E',
      produceA: '#C93B4B',
      produceB: '#56A846',
      leaf: '#2E6F40',
      glow: '#FF9E2C',
      stampBg: '#B88450',
      stampInk: '#4A2B13'
    },
    harbor_pine: {
      wood: '#B08A5E',
      woodDark: '#7C5D3D',
      iron: '#45505E',
      brass: '#C5A059',
      cloth: '#C9C2B2',
      produceA: '#E58A3C',
      produceB: '#E2C285',
      leaf: '#3B8C5A',
      glow: '#00E5FF',
      stampBg: '#C4A074',
      stampInk: '#2F3A47'
    },
    spice_bazaar: {
      wood: '#7E4A2B',
      woodDark: '#522E1A',
      iron: '#34363D',
      brass: '#E2AE49',
      cloth: '#B84A39',
      produceA: '#E89B2D',
      produceB: '#C43E52',
      leaf: '#3B8C5A',
      glow: '#FF9E2C',
      stampBg: '#965D39',
      stampInk: '#3A1E0E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orchard_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.52 * S;
  const baseD = 0.62 * S;
  const footH = 0.044 * S;
  const wallT = 0.052 * S;
  const recessD = baseH * 0.78;
  const postW = 0.072 * S;
  const battenH = 0.068 * S;
  const battenT = 0.026 * S;
  const lidH = 0.054 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = lidHingeY - recessD;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, postW, battenH, battenT,
    lidH, lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, sm
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: '#C7A97B', roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matProduceA = makeMat('mat_produce_primary', 'organic_skin', {
    color: pal.produceA, roughness: 0.44, metalness: 0.02
  });
  const matProduceB = makeMat('mat_produce_secondary', 'organic_skin', {
    color: pal.produceB, roughness: 0.48, metalness: 0.02
  });
  const matLeaf = makeMat('mat_produce_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02
  });
  const matLatchGlow = makeMat('mat_crate_latch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchard_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_produce_primary) matByName.mat_produce_primary.color.set(p.produceA);
    if (matByName.mat_produce_secondary) matByName.mat_produce_secondary.color.set(p.produceB);
    if (matByName.mat_produce_leaf) matByName.mat_produce_leaf.color.set(p.leaf);
    if (matByName.mat_crate_latch_glow) {
      matByName.mat_crate_latch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_latch_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_crate_latch_glow, gHex, 1.35);
    }
  });

  // Primary hollow crate body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_body', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Floor-resting wooden runner skids (2 skids along X)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, L.footH, 0.088 * S, 0.011 * S, 2, L.sm));
  for (const [idx, sz] of [-1, 1].entries()) {
    const skid = makeMesh(`crate_skid_${idx + 1}`, skidGeo, matWoodDark);
    skid.position.set(0, L.footH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 4 chunky vertical corner posts + iron corner brackets + domed rivets
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.baseH + 0.008 * S, L.postW, 0.012 * S, 2, L.sm));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.058 * S, L.postW + 0.016 * S, 0.008 * S, 1, 2.5));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - L.postW * 0.34);
      const pz = sz * (L.baseD * 0.5 - L.postW * 0.34);
      const post = makeMesh(`crate_corner_post_${tag}`, postGeo, matWoodDark);
      post.position.set(px, L.footH + L.baseH * 0.5, pz);
      animGroup.add(post);

      for (const [bIdx, by] of [L.footH + 0.068 * S, L.footH + L.baseH - 0.068 * S].entries()) {
        const strap = makeMesh(`crate_corner_bracket_${tag}_${bIdx + 1}`, cornerStrapGeo, matIron);
        strap.position.set(px, by, pz);
        animGroup.add(strap);

        const rivetF = makeMesh(`crate_rivet_${tag}_${bIdx + 1}`, rivetGeo, matBrass);
        rivetF.position.set(px, by, pz + sz * (L.postW * 0.5 + 0.008 * S));
        animGroup.add(rivetF);
      }
    }
  }
  postGeo.dispose();
  cornerStrapGeo.dispose();

  // Horizontal rail battens on front/back (+Z/-Z) and left/right (+X/-X)
  const fbRailW = L.baseW - L.postW * 1.35;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbRailW, L.battenH, L.battenT, 0.007 * S, 2, L.sm));
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    for (const [rIdx, ry] of [L.footH + 0.068 * S, L.footH + L.baseH - 0.068 * S].entries()) {
      const rail = makeMesh(`crate_rail_${faceTag}_${rIdx + 1}`, fbRailGeo, matWoodDark);
      rail.position.set(0, ry, sz * (L.baseD * 0.5 + L.battenT * 0.42));
      animGroup.add(rail);
    }
  }
  fbRailGeo.dispose();

  const lrRailD = L.baseD - L.postW * 1.35;
  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenT, L.battenH, lrRailD, 0.007 * S, 2, L.sm));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, ry] of [L.footH + 0.068 * S, L.footH + L.baseH - 0.068 * S].entries()) {
      const rail = makeMesh(`crate_rail_side_${sideTag}_${rIdx + 1}`, lrRailGeo, matWoodDark);
      rail.position.set(sx * (L.baseW * 0.5 + L.battenT * 0.42), ry, 0);
      animGroup.add(rail);
    }
  }
  lrRailGeo.dispose();

  // Diagonal structural bracing on back (-Z) and sides (+/-X), cleanly stepped behind outer rail faces
  const backBraceZ = -(L.baseD * 0.5 + 0.007 * S);
  const backBrace = makeStrutBetween(
    'crate_back_diag_brace',
    [-fbRailW * 0.44, L.footH + 0.092 * S, backBraceZ],
    [fbRailW * 0.44, L.footH + L.baseH - 0.092 * S, backBraceZ],
    [0.014 * S, 0.014 * S],
    matWoodDark,
    { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
  );
  backBrace.scale.set(1, 1, 0.55);

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  const rRope = 0.015 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideBraceX = sx * (L.baseW * 0.5 + 0.007 * S);
    makeStrutBetween(
      `crate_side_diag_brace_${sideTag}`,
      [sideBraceX, L.footH + 0.092 * S, -lrRailD * 0.40],
      [sideBraceX, L.footH + L.baseH - 0.092 * S, lrRailD * 0.40],
      [0.013 * S, 0.013 * S],
      matWoodDark,
      { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );

    // Sculpted side rope carrying handles with iron cleat anchors
    const handleY = L.footH + L.baseH * 0.62;
    const handleSpanZ = 0.11 * S;
    const wallOutX = sx * (L.baseW * 0.5 + 0.006 * S);
    for (const [cIdx, cz] of [-handleSpanZ, handleSpanZ].entries()) {
      const cleat = makeMesh(`crate_handle_cleat_${sideTag}_${cIdx + 1}`, cleatGeo, matIron);
      cleat.position.set(wallOutX + sx * 0.006 * S, handleY, cz);
      animGroup.add(cleat);
    }
    const ropePts = [
      [wallOutX - sx * 0.008 * S, handleY, -handleSpanZ],
      [wallOutX + sx * 0.038 * S, handleY - 0.042 * S, -handleSpanZ * 0.72],
      [wallOutX + sx * 0.056 * S, handleY - 0.088 * S, 0],
      [wallOutX + sx * 0.038 * S, handleY - 0.042 * S, handleSpanZ * 0.72],
      [wallOutX - sx * 0.008 * S, handleY, handleSpanZ]
    ];
    const ropeGeo = makeTaperedTube(ropePts, rRope, 14, 8, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${sideTag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  cleatGeo.dispose();

  // Front wooden market nameplate plaque + stenciled market decal (unobstructed outer face)
  const plaqueW = Math.min(L.baseW * 0.56, 0.52 * S);
  const plaqueH = 0.19 * S;
  const plaqueT = 0.022 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueT, 0.007 * S, 2, L.sm));
  const plaqueMesh = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5 + plaqueT * 0.5 - 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.stampInk;
    ctx2d.beginPath();
    ctx2d.arc(82, h * 0.5, 30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(82, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.stampInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARKET FRESH', 130, h * 0.38, w - 168);

    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('GRADE A · LOT 04', 130, h * 0.68, w - 168);
  }, { width: 512, height: 224, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('crate_front_stencil', plaqueMesh, matFrontDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front focal affordance: brass latch escutcheon + glowing inspection bead
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.044 * S], [0.056 * S, 0.044 * S], [0.046 * S, -0.052 * S], [0, -0.076 * S], [-0.046 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('crate_front_latch', latchGeo, matBrass));
  latchMesh.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + L.battenT + 0.004 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const latchBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const latchBead = makeMesh('crate_latch_gem', latchBeadGeo, matLatchGlow, false);
  latchBead.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + L.battenT + 0.022 * S);
  animGroup.add(latchBead);
  latchBeadGeo.dispose();

  // Rear wrought-iron hinge lower leaves (back-3/4 mechanical continuity)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.115 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const [hIdx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const lowerLeaf = makeMesh(`crate_rear_hinge_base_${hIdx + 1}`, hingeLeafGeo, matIron);
    lowerLeaf.position.set(hx, L.lidHingeY - 0.062 * S, L.lidHingeZ - L.battenT * 0.85 - 0.005 * S);
    animGroup.add(lowerLeaf);
  }
  hingeLeafGeo.dispose();

  // Interior produce pack (conditional on hasProducePack)
  if (hasProducePack) {
    const linerH = 0.048 * S;
    const linerGeo = makeSmoothBlob(1.0, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.5,
      scaleX: L.innerW * 0.46, scaleY: linerH * 0.75, scaleZ: L.innerD * 0.46, seed: 11
    });
    const linerMesh = markNamedPart(makeMesh('crate_burlap_liner', linerGeo, matCloth));
    linerMesh.position.set(0, L.cavityFloorY + linerH * 0.45, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.recessD * 0.62, L.innerD - 0.016 * S, 0.004 * S, 1, 2.5));
    const dividerMesh = makeMesh('crate_interior_divider', dividerGeo, matWoodDark);
    dividerMesh.position.set(0, L.cavityFloorY + L.recessD * 0.31, 0);
    animGroup.add(dividerMesh);
    dividerGeo.dispose();

    const rFruitA = 0.074 * S;
    const rFruitB = 0.068 * S;
    const halfBayW = L.innerW * 0.5 - 0.026 * S;
    const packItems = [
      { id: 'f1', radius: rFruitA },
      { id: 'f2', radius: rFruitB },
      { id: 'f3', radius: rFruitA * 0.94 },
      { id: 'f4', radius: rFruitB * 0.96 }
    ];
    const packedLeft = packObjectsInBounds(packItems, halfBayW, L.innerD - 0.03 * S, 0.010 * S);
    const packedRight = packObjectsInBounds(packItems, halfBayW, L.innerD - 0.03 * S, 0.010 * S);

    const stemGeo = new THREE.CylinderGeometry(0.006 * S, 0.009 * S, 0.032 * S, 6);
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.024 * S, 0.012 * S], [0.042 * S, 0], [0.022 * S, -0.012 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));

    const bayConfigs = [
      { side: 'l', offsetX: -L.innerW * 0.25 - 0.006 * S, items: packedLeft, mat: matProduceA },
      { side: 'r', offsetX: L.innerW * 0.25 + 0.006 * S, items: packedRight, mat: matProduceB }
    ];

    const produceBaseY = L.cavityFloorY + linerH * 0.72;
    const maxProduceTopY = L.lidHingeY - 0.024 * S;

    for (const bay of bayConfigs) {
      for (const [fIdx, item] of bay.items.entries()) {
        if (item.overflow) continue;
        const rCur = item.radius;
        const fruitY = Math.min(produceBaseY + rCur * 0.88, maxProduceTopY - rCur);
        const fruitGeo = makeSmoothBlob(rCur, {
          wSeg: 10, hSeg: 8, amp: 0.055, freq: 2.8,
          scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 21 + fIdx * 7
        });
        const fruit = makeMesh(`crate_produce_${bay.side}_${fIdx + 1}`, fruitGeo, bay.mat);
        fruit.position.set(bay.offsetX + item.x, fruitY, item.z);
        fruit.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
        animGroup.add(fruit);
        fruitGeo.dispose();

        const stem = makeMesh(`crate_produce_stem_${bay.side}_${fIdx + 1}`, stemGeo, matWoodDark);
        stem.position.set(bay.offsetX + item.x, fruitY + rCur * 0.88, item.z);
        stem.rotation.z = (rand() - 0.5) * 0.35;
        animGroup.add(stem);

        if (fIdx % 2 === 0) {
          const leaf = makeMesh(`crate_produce_leaf_${bay.side}_${fIdx + 1}`, leafGeo, matLeaf);
          leaf.position.set(bay.offsetX + item.x + 0.004 * S, fruitY + rCur * 0.96, item.z);
          leaf.rotation.set(0.18, rand() * Math.PI * 2, 0.22);
          animGroup.add(leaf);
        }
      }
    }
    stemGeo.dispose();
    leafGeo.dispose();
  }

  // Zeroed Rest Pose hinged slatted lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Lid perimeter frame + 3 beveled wooden slats
  const lidW = L.baseW + 0.024 * S;
  const lidD = L.baseD + 0.024 * S;
  const lidRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(lidW, L.lidH * 0.72, lidD, 0.048 * S, L.lidH * 0.38, 0.009 * S, { upAxis: '+y' }));
  const lidRim = markNamedPart(makeMesh('crate_lid_frame', lidRimGeo, matWoodDark));
  lidRim.position.set(0, L.lidH * 0.36, L.baseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const slatCount = 3;
  const slatGap = 0.016 * S;
  const slatD = (lidD - 0.088 * S - slatGap * (slatCount - 1)) / slatCount;
  const slatW = lidW - 0.068 * S;
  const slatH = 0.026 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatD, 0.006 * S, 2, L.sm));
  let centerSlatMesh = null;
  for (let i = 0; i < slatCount; i++) {
    const zCenter = 0.044 * S + slatD * 0.5 + i * (slatD + slatGap);
    const slat = makeMesh(`crate_lid_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.lidH * 0.78, zCenter);
    slat.rotation.z = (rand() - 0.5) * 0.018;
    lidOffset.add(slat);
    if (i === 1) centerSlatMesh = slat;
  }
  slatGeo.dispose();

  // Top lid lot-number stencil decal (top-down polish)
  if (centerSlatMesh) {
    const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.stampInk;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.stampInk;
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('THIS SIDE UP · 04', w * 0.5, h * 0.5, w - 44);
    }, { width: 384, height: 96, roughness: 0.74, metalness: 0.02 });
    mountSurfaceDecal('crate_lid_top_stencil', centerSlatMesh, matTopDecal, [slatW * 0.44, slatD * 0.66], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // Twin forged-iron lid straps + rear hinge knuckles + brass rivets
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, lidD + 0.012 * S, 0.004 * S, 1, 2.5));
  const rKnuckle = 0.016 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.068 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);

  for (const [sIdx, sx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const strap = makeMesh(`crate_lid_strap_${sIdx + 1}`, lidStrapGeo, matIron);
    strap.position.set(sx, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(strap);

    const knuckle = makeMesh(`crate_hinge_knuckle_${sIdx + 1}`, knuckleGeo, matIron);
    knuckle.position.set(sx, 0, -0.012 * S);
    lidOffset.add(knuckle);

    for (const [rvIdx, rz] of [0.085 * S, L.baseD * 0.5, L.baseD - 0.085 * S].entries()) {
      const rv = makeMesh(`crate_lid_rivet_${sIdx + 1}_${rvIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(sx, L.lidH + 0.016 * S, rz);
      lidOffset.add(rv);
    }
  }
  lidStrapGeo.dispose();
  knuckleGeo.dispose();
  rivetGeo.dispose();

  // Front brass lid drop-hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.088 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010 * S, L.baseD + L.battenT * 0.85 + 0.004 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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