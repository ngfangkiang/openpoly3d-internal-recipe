// Asset: wooden_apple_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy orchard slatted crate with corner brackets, burlap cushion, sculpted apples, chalkboard sign & clip-on lantern.
// Strict OpenPoly3D V1.0 compliance: zeroed static_diorama rig, bottom-only alignment, day/night lantern roundtrip.

export const meta = {
  id: 'wooden_apple_crate',
  name: 'Wooden Apple Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_container', 'harvest_prop', 'customizable_colorway'],
  sceneTags: ['crate', 'apple', 'wood', 'orchard', 'harvest', 'market', 'farm', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity for harvest pickups or small produce props',
    top_stack: 'Top center above crate rim for stacking another crate or lantern',
    slot_1: 'Front-left upper rim slot for market tags or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchard_red',
      options: ['orchard_red', 'golden_harvest', 'crisp_granny']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.96,
      step: 0.02
    },
    fillLevel: {
      type: 'select',
      group: 'structure',
      default: 'brimming',
      options: ['brimming', 'half_full', 'empty']
    },
    hasPriceSign: {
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
      label: 'Orchard Red Harvest',
      values: { colorway: 'orchard_red', accentColor: '', crateWidth: 0.76, fillLevel: 'brimming', hasPriceSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'crisp_granny', accentColor: '', crateWidth: 0.58, fillLevel: 'empty', hasPriceSign: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Bushel',
      values: { colorway: 'golden_harvest', accentColor: '', crateWidth: 0.96, fillLevel: 'brimming', hasPriceSign: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Market Lantern Crate',
      values: { colorway: 'orchard_red', accentColor: '#FF9E2C', crateWidth: 0.78, fillLevel: 'brimming', hasPriceSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Half-Full Granny Crate',
      values: { colorway: 'crisp_granny', accentColor: '#56A846', crateWidth: 0.86, fillLevel: 'half_full', hasPriceSign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_harvest_barrel',
    'woven_apple_basket',
    'orchard_market_stall',
    'wooden_cider_press'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchard_red', 'golden_harvest', 'crisp_granny'], 'orchard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.58, 0.96, 0.76);
  const fillLevel = pick(options.fillLevel, ['brimming', 'half_full', 'empty'], 'brimming');
  const hasPriceSign = options.hasPriceSign !== undefined ? Boolean(options.hasPriceSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, fillLevel, hasPriceSign, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    orchard_red:    { wood: '#9C6B3F', woodDark: '#6E4726', burlap: '#C8A978', metal: '#4A5058', brass: '#D4A24C', appleA: '#C93B4B', appleB: '#E06C3E', leaf: '#4D9442', glow: '#FF9E2C' },
    golden_harvest: { wood: '#A87645', woodDark: '#754C29', burlap: '#D4BA8A', metal: '#53473D', brass: '#E2B44F', appleA: '#E5AE32', appleB: '#D96B38', leaf: '#5EA344', glow: '#FFB84D' },
    crisp_granny:   { wood: '#8E6947', woodDark: '#5E422B', burlap: '#C2AD88', metal: '#3F4852', brass: '#C89E52', appleA: '#68B447', appleB: '#9CC84D', leaf: '#2E6F40', glow: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.orchard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const crateW = crateWidth * S;
  const crateD = 0.52 * S;
  const crateH = 0.40 * S;
  const skidH = 0.036 * S;
  const plankT = 0.024 * S;
  const postW = 0.052 * S;
  const slatH = 0.098 * S;
  const slatGap = 0.028 * S;
  const floorTopY = skidH + plankT;
  const rimTopY = skidH + crateH;
  const innerW = crateW - plankT * 2 - postW * 0.45;
  const innerD = crateD - plankT * 2 - postW * 0.45;
  const rApple = 0.058 * S;
  const rRope = 0.013 * S;
  const rRivet = 0.0095 * S;
  const rLantern = 0.044 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    S, crateW, crateD, crateH, skidH, plankT, postW, slatH, slatGap,
    floorTopY, rimTopY, innerW, innerD, rApple, rRope, rRivet, rLantern, smooth
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBurlap = makeMat('mat_crate_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matAppleA = makeMat('mat_apple_primary', 'primary_surface', {
    color: pal.appleA, roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matAppleB = makeMat('mat_apple_secondary', 'secondary_trim', {
    color: pal.appleB, roughness: 0.18, metalness: 0.04, clearcoat: 0.60, clearcoatRoughness: 0.16
  });
  const matLeaf = makeMat('mat_apple_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.54, metalness: 0.02
  });
  const matChalkboard = makeMat('mat_crate_chalkboard', 'stone_mineral', {
    color: '#2B3138', roughness: 0.86, metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_crate_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_burlap) matByName.mat_crate_burlap.color.set(p.burlap);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.metal);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_apple_primary) matByName.mat_apple_primary.color.set(p.appleA);
    if (matByName.mat_apple_secondary) matByName.mat_apple_secondary.color.set(p.appleB);
    if (matByName.mat_apple_leaf) matByName.mat_apple_leaf.color.set(p.leaf);
    if (matByName.mat_crate_lantern_glow) {
      matByName.mat_crate_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_lantern_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_crate_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Primary Structure: Bottom Skids, Floor Planks & 4 Interior Corner Posts
  const skidGeo = makeRoundedBox(L.crateW - 0.02 * S, L.skidH, 0.068 * S, 0.009 * S, 1, L.smooth);
  for (const [idx, sz] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${idx + 1}`, skidGeo, matWoodDark));
    skid.position.set(0, L.skidH * 0.5, sz * (L.crateD * 0.5 - 0.068 * S));
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const floorPlankD = (L.crateD - 0.064 * S) / 3;
  const floorPlankGeo = makeRoundedBox(L.crateW - L.plankT * 1.6, L.plankT, floorPlankD - 0.008 * S, 0.007 * S, 1, L.smooth);
  for (let i = 0; i < 3; i++) {
    const fp = makeMesh(`crate_floor_plank_${i + 1}`, floorPlankGeo, matWoodDark);
    fp.position.set(0, L.skidH + L.plankT * 0.5 - 0.003 * S, (i - 1) * floorPlankD);
    animGroup.add(fp);
  }
  floorPlankGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.crateH - 0.008 * S, L.postW, 0.010 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = markNamedPart(makeMesh(`crate_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWoodDark));
      post.position.set(
        sx * (L.crateW * 0.5 - L.plankT - L.postW * 0.44),
        L.skidH + L.crateH * 0.5,
        sz * (L.crateD * 0.5 - L.plankT - L.postW * 0.44)
      );
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  // 2. Slatted Outer Walls (3 horizontal tiers, inset side slats for zero corner Z-fighting)
  const slatLongGeo = makeRoundedBox(L.crateW, L.slatH, L.plankT, 0.008 * S, 1, L.smooth);
  const slatShortGeo = makeRoundedBox(L.plankT, L.slatH, L.crateD - L.plankT * 2.15, 0.008 * S, 1, L.smooth);
  let frontMidSlat = null;
  let backMidSlat = null;

  for (let tier = 0; tier < 3; tier++) {
    const slatY = L.skidH + 0.068 * S + tier * (L.slatH + L.slatGap);
    for (const sz of [-1, 1]) {
      const sMesh = makeMesh(`crate_slat_${sz > 0 ? 'front' : 'back'}_${tier + 1}`, slatLongGeo, matWood);
      sMesh.position.set(0, slatY, sz * (L.crateD * 0.5 - L.plankT * 0.5));
      if (tier !== 1) sMesh.rotation.z = (rand() - 0.5) * 0.022;
      animGroup.add(sMesh);
      if (sz > 0 && tier === 1) frontMidSlat = markNamedPart(sMesh);
      if (sz < 0 && tier === 1) backMidSlat = markNamedPart(sMesh);
    }
    for (const sx of [-1, 1]) {
      const sideSlat = makeMesh(`crate_slat_${sx > 0 ? 'left' : 'right'}_${tier + 1}`, slatShortGeo, matWood);
      sideSlat.position.set(sx * (L.crateW * 0.5 - L.plankT * 0.5), slatY, 0);
      sideSlat.rotation.x = (rand() - 0.5) * 0.022;
      animGroup.add(sideSlat);
    }
  }
  slatLongGeo.dispose();
  slatShortGeo.dispose();

  // Back-view vertical battens for 4-view back_34 richness
  const battenGeo = makeRoundedBox(0.036 * S, L.crateH - 0.03 * S, 0.014 * S, 0.005 * S, 1, L.smooth);
  for (const [bIdx, bx] of [-L.crateW * 0.28, L.crateW * 0.28].entries()) {
    const batten = makeMesh(`crate_back_batten_${bIdx + 1}`, battenGeo, matWoodDark);
    batten.position.set(bx, L.skidH + L.crateH * 0.5, -(L.crateD * 0.5 + 0.005 * S));
    animGroup.add(batten);
  }
  battenGeo.dispose();

  // 3. Secondary Hardware: Corner Angle Brackets, 1.5x Domed Brass Rivets & Side Rope Handles
  const bracketXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const bracketZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.048 * S, 0.082 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [bTier, by] of [L.skidH + 0.068 * S, L.rimTopY - 0.064 * S].entries()) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bTier + 1}`;
        const bxMesh = makeMesh(`crate_bracket_x_${tag}`, bracketXGeo, matMetal);
        bxMesh.position.set(sx * (L.crateW * 0.5 - 0.036 * S), by, sz * (L.crateD * 0.5 + 0.005 * S));
        animGroup.add(bxMesh);

        const bzMesh = makeMesh(`crate_bracket_z_${tag}`, bracketZGeo, matMetal);
        bzMesh.position.set(sx * (L.crateW * 0.5 + 0.005 * S), by, sz * (L.crateD * 0.5 - 0.036 * S));
        animGroup.add(bzMesh);

        const riv = makeMesh(`crate_rivet_${tag}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.crateW * 0.5 - 0.056 * S), by, sz * (L.crateD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }
  }
  bracketXGeo.dispose();
  bracketZGeo.dispose();
  rivetGeo.dispose();

  // Side Braided Rope Handles + Brass Grommets
  const grommetGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
  const handleY = L.skidH + L.crateH * 0.68;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.crateW * 0.5 + 0.004 * S);
    for (const [gIdx, gz] of [-0.085 * S, 0.085 * S].entries()) {
      const grom = makeMesh(`crate_grommet_${sideTag}_${gIdx + 1}`, grommetGeo, matBrass);
      grom.rotation.y = Math.PI * 0.5;
      grom.position.set(wallX, handleY, gz);
      animGroup.add(grom);
    }
    const ropePts = [
      [sx * (L.crateW * 0.5 - 0.006 * S), handleY, -0.085 * S],
      [sx * (L.crateW * 0.5 + 0.036 * S), handleY - 0.036 * S, -0.055 * S],
      [sx * (L.crateW * 0.5 + 0.048 * S), handleY - 0.056 * S, 0],
      [sx * (L.crateW * 0.5 + 0.036 * S), handleY - 0.036 * S, 0.055 * S],
      [sx * (L.crateW * 0.5 - 0.006 * S), handleY, 0.085 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 12, 6, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${sideTag}`, ropeGeo, matBurlap));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  grommetGeo.dispose();

  // 4. Crisp Orchard Stencil Decals (Front Hero Label + Back Batch Stamp)
  const matFrontDecal = makeCanvasDecal('mat_crate_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E8CE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A361A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B83939';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    // Stylized apple emblem on left
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(82, h * 0.54, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4D9442';
    ctx2d.beginPath();
    ctx2d.ellipse(98, h * 0.30, 16, 8, -0.5, 0, Math.PI * 2);
    ctx2d.fill();
    // Crisp text with explicit maxWidth
    ctx2d.fillStyle = '#3A2312';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORCHARD FRESH', w * 0.58, h * 0.42, w * 0.64);
    ctx2d.fillStyle = '#8C4327';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GRADE A  •  SWEET HARVEST', w * 0.58, h * 0.72, w * 0.64);
  }, { width: 512, height: 160, roughness: 0.72, metalness: 0.02 });

  if (frontMidSlat) {
    mountSurfaceDecal('crate_front_stencil', frontMidSlat, matFrontDecal, [Math.min(0.42 * S, L.crateW * 0.62), L.slatH * 0.80], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const matBackStamp = makeCanvasDecal('mat_crate_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#3B2312';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #04 - FARM PACK', w * 0.5, h * 0.5, w - 48);
  }, { width: 320, height: 96, roughness: 0.76, metalness: 0.02 });

  if (backMidSlat) {
    mountSurfaceDecal('crate_back_stamp', backMidSlat, matBackStamp, [Math.min(0.32 * S, L.crateW * 0.48), L.slatH * 0.68], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Interior Burlap Liner & Sculpted Harvest Apples (driven by fillLevel structure knob)
  if (fillLevel !== 'empty') {
    const bedHeight = fillLevel === 'brimming' ? 0.22 * S : 0.11 * S;
    const bedGeo = makeSmoothBlob(L.innerW * 0.36, {
      wSeg: 10, hSeg: 7, amp: 0.06, freq: 2.6,
      scaleX: 1.24, scaleY: bedHeight / (L.innerW * 0.36), scaleZ: (L.innerD * 0.45) / (L.innerW * 0.36),
      seed: 19
    });
    const bedMesh = markNamedPart(makeMesh('crate_burlap_bed', bedGeo, matBurlap));
    bedMesh.position.set(0, L.floorTopY + bedHeight * 0.46, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    // Asymmetric draped burlap corner flap over back-right rim
    const drapeGeo = makeCurvedPatch(0.18 * S, 0.14 * S, 0.012 * S, 0.32, 0.18, { segX: 6, segY: 5, oval: 0.25 });
    const drape = markNamedPart(makeMesh('crate_burlap_drape', drapeGeo, matBurlap));
    drape.position.set(-L.crateW * 0.24, L.rimTopY - 0.032 * S, -(L.crateD * 0.5 + 0.008 * S));
    drape.rotation.set(0.18, Math.PI, 0.12);
    animGroup.add(drape);
    drapeGeo.dispose();

    // Shared watertight sculpted apple profile (dimpled top & bottom, closed [0, y0]..[0, y1])
    const rA = L.rApple;
    const appleGeo = makeLatheProfile([
      [0, -rA * 0.78],
      [rA * 0.44, -rA * 0.92],
      [rA * 0.86, -rA * 0.62],
      [rA * 1.02, -rA * 0.05],
      [rA * 0.96, rA * 0.56],
      [rA * 0.54, rA * 0.92],
      [rA * 0.16, rA * 0.74],
      [0, rA * 0.66]
    ], 10, [1.0, 0.96, 1.0], 45);

    const stemGeo = makeTaperedTube(
      [[0, rA * 0.62, 0], [0.006 * S, rA * 0.95, 0.004 * S], [0.014 * S, rA * 1.24, 0.008 * S]],
      [0.006 * S, 0.0045 * S, 0.0035 * S],
      4, 5, { profile: 'round' }
    );
    const leafGeo = makeCurvedPatch(0.044 * S, 0.024 * S, 0.004 * S, 0.25, 0.15, { segX: 3, segY: 2, oval: 0.85 });

    const cols = Math.max(3, Math.min(4, Math.floor((L.innerW - 0.02 * S) / (rA * 2.02))));
    const rows = 2;
    const stepX = (L.innerW - rA * 2.15) / Math.max(1, cols - 1);
    const stepZ = (L.innerD - rA * 2.15) / Math.max(1, rows - 1);
    const layer1Y = fillLevel === 'brimming' ? L.floorTopY + bedHeight * 0.84 + rA * 0.65 : L.floorTopY + bedHeight * 0.75 + rA * 0.68;

    let appleIdx = 0;
    const spawnApple = (ax, ay, az, isSecondary) => {
      appleIdx += 1;
      const tiltX = (rand() - 0.5) * 0.42;
      const tiltZ = (rand() - 0.5) * 0.42;
      const yawY = rand() * Math.PI * 2;
      const aMesh = makeMesh(`crate_apple_${appleIdx}`, appleGeo, isSecondary ? matAppleB : matAppleA);
      aMesh.position.set(ax, ay, az);
      aMesh.rotation.set(tiltX, yawY, tiltZ);
      animGroup.add(aMesh);

      const stem = makeMesh(`crate_apple_stem_${appleIdx}`, stemGeo, matWoodDark, false);
      stem.position.set(0, 0, 0);
      aMesh.add(stem);

      if (appleIdx % 2 === 1) {
        const leaf = makeMesh(`crate_apple_leaf_${appleIdx}`, leafGeo, matLeaf, false);
        leaf.position.set(0.022 * S, rA * 1.02, 0.008 * S);
        leaf.rotation.set(0.45, 0.4, -0.35);
        aMesh.add(leaf);
      }
    };

    // Layer 1 packed strictly inside inner crate bounds
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const ax = -stepX * (cols - 1) * 0.5 + c * stepX + (rand() - 0.5) * 0.012 * S;
        const az = -stepZ * (rows - 1) * 0.5 + r * stepZ + (rand() - 0.5) * 0.012 * S;
        spawnApple(ax, layer1Y + (rand() - 0.5) * 0.008 * S, az, (c + r) % 3 === 1);
      }
    }

    // Layer 2 pyramid crown for brimming harvest
    if (fillLevel === 'brimming') {
      const layer2Y = layer1Y + rA * 1.44;
      const topCols = Math.max(2, cols - 1);
      for (let c = 0; c < topCols; c++) {
        const ax = -stepX * (topCols - 1) * 0.5 + c * stepX + (rand() - 0.5) * 0.014 * S;
        const az = (rand() - 0.5) * 0.032 * S;
        spawnApple(ax, layer2Y + (c === Math.floor(topCols * 0.5) ? 0.014 * S : 0), az, c % 2 === 0);
      }
      // Hero center peak apple
      spawnApple(0.01 * S, layer2Y + rA * 0.72, 0.01 * S, false);
    }

    appleGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();
  }

  // 6. Optional Chalkboard Market Price Sign (structure knob)
  if (hasPriceSign) {
    const signX = L.crateW * 0.34;
    const signZ = L.crateD * 0.5 - L.plankT - L.postW * 0.42;
    const stakeGeo = makeRoundedBox(0.024 * S, 0.28 * S, 0.018 * S, 0.004 * S, 1, L.smooth);
    const stake = markNamedPart(makeMesh('crate_sign_stake', stakeGeo, matWoodDark));
    stake.position.set(signX, L.rimTopY + 0.075 * S, signZ);
    stake.rotation.set(-0.14, -0.18, 0.05);
    animGroup.add(stake);
    stakeGeo.dispose();

    const boardFrameGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.020 * S, 0.008 * S, 1, L.smooth);
    const boardFrame = markNamedPart(makeMesh('crate_sign_board', boardFrameGeo, matWood));
    boardFrame.position.set(0, 0.135 * S, 0.010 * S);
    stake.add(boardFrame);
    boardFrameGeo.dispose();

    const boardFaceGeo = makeRoundedBox(0.188 * S, 0.108 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    const boardFace = makeMesh('crate_sign_slate', boardFaceGeo, matChalkboard);
    boardFace.position.set(0, 0, 0.010 * S);
    boardFrame.add(boardFace);
    boardFaceGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_crate_price_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3138';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8DFCA';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH APPLES', w * 0.5, h * 0.36, w - 36);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('2 COINS / BAG', w * 0.5, h * 0.72, w - 36);
    }, { width: 320, height: 180, roughness: 0.84, metalness: 0.02, transparent: false });

    mountSurfaceDecal('crate_price_chalk_decal', boardFace, matSignDecal, [0.178 * S, 0.098 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: boardFrame
    });
  }

  // 7. Clip-On Brass Harvest Lantern (Asymmetric Focal Accent + Day/Night Emissive)
  const lantX = -(L.crateW * 0.5 + 0.068 * S);
  const lantY = L.rimTopY - 0.075 * S;
  const lantZ = L.crateD * 0.5 - 0.065 * S;

  makeStrutBetween(
    'crate_lantern_hook',
    [-(L.crateW * 0.5 - 0.012 * S), L.rimTopY - 0.018 * S, lantZ],
    [lantX, lantY + 0.078 * S, lantZ],
    0.0085 * S, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const lantCapGeo = makeLatheProfile([
    [0, 0.044 * S],
    [0.014 * S, 0.040 * S],
    [L.rLantern * 1.15, 0.008 * S],
    [L.rLantern * 1.18, 0],
    [0, 0]
  ], 10, null, 38);
  const lantCap = markNamedPart(makeMesh('crate_lantern_cap', lantCapGeo, matBrass));
  lantCap.position.set(lantX, lantY + 0.042 * S, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rLantern * 0.96, -0.022 * S],
    [L.rLantern * 1.12, 0],
    [0, 0]
  ], 10, null, 38);
  const lantBase = makeMesh('crate_lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantX, lantY - 0.040 * S, lantZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantCoreGeo = makeLatheProfile([
    [0, -0.040 * S],
    [L.rLantern * 0.78, -0.038 * S],
    [L.rLantern * 0.88, 0],
    [L.rLantern * 0.78, 0.042 * S],
    [0, 0.044 * S]
  ], 10, null, 45);
  const lantCore = markNamedPart(makeMesh('crate_lantern_core', lantCoreGeo, matLanternGlow, false));
  lantCore.position.set(lantX, lantY, lantZ);
  animGroup.add(lantCore);
  lantCoreGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + (fillLevel === 'brimming' ? 0.14 * S : 0.0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.crateW * 0.34, L.rimTopY, L.crateD * 0.5 - 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_apple_crate',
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