// Asset: bamboo_basket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Woven split-bamboo forage basket with hollow lathe cavity, hinged domed lid, folding arched handle, and cozy harvest contents.

export const meta = {
  id: 'bamboo_basket',
  name: 'Woven Bamboo Basket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'forage_storage', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bamboo', 'basket', 'wicker', 'cozy', 'forage', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow woven basket cavity for forage items, fruit, or small pickups',
    top_stack: 'Center crown of the closed woven lid for stacking folded cloth or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_rattan', 'jade_woven']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.38,
      step: 0.02
    },
    hasContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryHandle: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Harvest Basket',
      values: { colorway: 'natural_bamboo', accentColor: '', basketRadius: 0.30, hasContents: true, hasCarryHandle: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Hamper',
      values: { colorway: 'smoked_rattan', accentColor: '', basketRadius: 0.22, hasContents: false, hasCarryHandle: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Open Picnic Basket',
      values: { colorway: 'natural_bamboo', accentColor: '#C93B4B', basketRadius: 0.38, hasContents: true, hasCarryHandle: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Campfire Firefly Basket',
      values: { colorway: 'smoked_rattan', accentColor: '#FF9E2C', basketRadius: 0.32, hasContents: true, hasCarryHandle: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Jade Market Basket',
      values: { colorway: 'jade_woven', accentColor: '#E2C285', basketRadius: 0.26, hasContents: false, hasCarryHandle: true, openAmount: 0.30, nightMode: false }
    }
  },
  relatedAssets: [
    'woven_picnic_blanket',
    'camp_brass_lantern',
    'bamboo_water_canteen',
    'wooden_forage_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_rattan', 'jade_woven'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketRadius = clamp(options.basketRadius, 0.22, 0.38, 0.30);
  const hasContents = options.hasContents !== undefined ? Boolean(options.hasContents) : true;
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, basketRadius, hasContents, hasCarryHandle, openAmount, nightMode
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
    natural_bamboo: {
      weave: '#C79B58',
      rim: '#A6783C',
      bind: '#6E4726',
      cloth: '#F2E5CF',
      brass: '#D4A24C',
      fruit: '#E6684C',
      leaf: '#4E9448',
      glow: '#FF9E2C'
    },
    smoked_rattan: {
      weave: '#8F623A',
      rim: '#6B4423',
      bind: '#4A2E19',
      cloth: '#D9C3A3',
      brass: '#C99640',
      fruit: '#D9534F',
      leaf: '#3D7A42',
      glow: '#FF9E2C'
    },
    jade_woven: {
      weave: '#7BA16B',
      rim: '#587A4B',
      bind: '#4D5C3B',
      cloth: '#FFF6E5',
      brass: '#D9AE59',
      fruit: '#F2994A',
      leaf: '#2E6F40',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = basketRadius / 0.30;
  const rMid = basketRadius;
  const rBot = rMid * 0.76;
  const rTop = rMid * 0.93;
  const wallThick = 0.022 * S;
  const rInnerTop = rTop - wallThick;
  const footH = 0.024 * S;
  const bodyH = 0.34 * S;
  const floorY = footH + 0.032 * S;
  const rimY = footH + bodyH;
  const lidH = 0.092 * S;
  const lidOverhang = 0.014 * S;
  const rLid = rTop + lidOverhang;
  const handleH = 0.30 * S;
  const rHandleTube = 0.017 * S;
  const maxOpenRad = 1.40;
  const handleFoldRad = openAmount > 0.02 ? Math.min(1.0, openAmount * 1.45) * 1.32 : 0.0;

  const L = strictLayout({
    S, rMid, rBot, rTop, wallThick, rInnerTop, footH, bodyH, floorY, rimY,
    lidH, lidOverhang, rLid, handleH, rHandleTube, maxOpenRad, handleFoldRad
  });

  const matWeave = makeMat('mat_bamboo_weave', 'wood_natural', {
    color: pal.weave,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_bamboo_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.66,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.45
  });
  const matBind = makeMat('mat_rattan_bind', 'wood_natural', {
    color: pal.bind,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.55
  });
  const matCloth = makeMat('mat_cloth_liner', 'cloth_accent', {
    color: clothHex,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.50
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFruit = makeMat('mat_harvest_fruit', 'organic_skin', {
    color: pal.fruit,
    roughness: 0.38,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_bamboo_leaf', 'primary_surface', {
    color: pal.leaf,
    roughness: 0.54,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_charm_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bamboo_weave) matByName.mat_bamboo_weave.color.set(p.weave);
    if (matByName.mat_bamboo_rim) matByName.mat_bamboo_rim.color.set(p.rim);
    if (matByName.mat_rattan_bind) matByName.mat_rattan_bind.color.set(p.bind);
    if (matByName.mat_cloth_liner) matByName.mat_cloth_liner.color.set(cHex);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_harvest_fruit) matByName.mat_harvest_fruit.color.set(p.fruit);
    if (matByName.mat_bamboo_leaf) matByName.mat_bamboo_leaf.color.set(p.leaf);
    if (matByName.mat_charm_glow) {
      matByName.mat_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_charm_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Double-Walled Woven Basket Body (Watertight Lathe Profile)
  const bodyProfile = [
    [0, L.footH * 0.45],
    [L.rBot * 0.94, L.footH * 0.45],
    [L.rBot, L.footH],
    [L.rMid * 0.96, L.footH + L.bodyH * 0.28],
    [L.rMid, L.footH + L.bodyH * 0.56],
    [L.rMid * 0.97, L.footH + L.bodyH * 0.82],
    [L.rTop, L.rimY - 0.008 * L.S],
    [L.rTop - 0.004 * L.S, L.rimY],
    [L.rInnerTop + 0.004 * L.S, L.rimY],
    [L.rInnerTop, L.rimY - 0.012 * L.S],
    [L.rMid - L.wallThick, L.footH + L.bodyH * 0.56],
    [L.rBot - L.wallThick * 0.9, L.floorY + 0.012 * L.S],
    [L.rBot - L.wallThick * 1.4, L.floorY],
    [0, L.floorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 28, null, 38);
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matWeave));
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Grounded Foot Ring & 4 Cross-Splint Pads
  const footRingGeo = new THREE.TorusGeometry(L.rBot * 0.97, 0.015 * L.S, 10, 28);
  const footRing = markNamedPart(makeMesh('basket_foot_ring', footRingGeo, matBind));
  footRing.rotation.x = Math.PI * 0.5;
  footRing.position.set(0, L.footH * 0.62, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, L.footH, 0.036 * L.S, 0.008 * L.S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const pad = makeMesh(`basket_foot_pad_${i + 1}`, footPadGeo, matRim);
    pad.position.set(Math.cos(ang) * L.rBot * 0.88, L.footH * 0.5, Math.sin(ang) * L.rBot * 0.88);
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // 3. Horizontal Structural Split-Bamboo Hoops (3 Tiers)
  const hoopSpecs = [
    { name: 'basket_hoop_lower', y: L.footH + L.bodyH * 0.24, r: L.rMid * 0.955, tube: 0.011 * L.S, mat: matRim },
    { name: 'basket_hoop_belly', y: L.footH + L.bodyH * 0.56, r: L.rMid * 1.006, tube: 0.012 * L.S, mat: matBind },
    { name: 'basket_hoop_rim', y: L.rimY - 0.006 * L.S, r: L.rTop + 0.006 * L.S, tube: 0.017 * L.S, mat: matRim }
  ];
  for (const h of hoopSpecs) {
    const hGeo = new THREE.TorusGeometry(h.r, h.tube, 10, 28);
    const hMesh = markNamedPart(makeMesh(h.name, hGeo, h.mat));
    hMesh.rotation.x = Math.PI * 0.5;
    hMesh.position.set(0, h.y, 0);
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  // 4. Vertical Split-Bamboo Staves & Rim Rattan Lashings (8 Intervals)
  const ribPts = [
    [0, L.footH + 0.004 * L.S, L.rBot + 0.006 * L.S],
    [0, L.footH + L.bodyH * 0.28, L.rMid * 0.965 + 0.007 * L.S],
    [0, L.footH + L.bodyH * 0.56, L.rMid + 0.007 * L.S],
    [0, L.footH + L.bodyH * 0.82, L.rMid * 0.975 + 0.007 * L.S],
    [0, L.rimY - 0.006 * L.S, L.rTop + 0.007 * L.S]
  ];
  const ribGeo = makeTaperedTube(ribPts, [0.009 * L.S, 0.011 * L.S, 0.011 * L.S, 0.010 * L.S, 0.009 * L.S], 10, 6, {
    profile: 'strap',
    aspect: 0.52,
    normalHint: [0, 0, 1]
  });
  const lashGeo = new THREE.TorusGeometry(0.020 * L.S, 0.0055 * L.S, 6, 12);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const microTilt = (rand() - 0.5) * 0.028;
    const rib = makeMesh(`basket_rib_${i + 1}`, ribGeo, matRim);
    rib.rotation.set(0, ang, microTilt);
    animGroup.add(rib);

    const lash = makeMesh(`basket_rim_lash_${i + 1}`, lashGeo, matBind);
    lash.position.set(Math.sin(ang) * (L.rTop + 0.006 * L.S), L.rimY - 0.006 * L.S, Math.cos(ang) * (L.rTop + 0.006 * L.S));
    lash.rotation.set(0, ang, 0.32);
    animGroup.add(lash);
  }
  ribGeo.dispose();
  lashGeo.dispose();

  // 5. Front Artisan Bamboo Plaque + Canvas Decal (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * L.S, 0.072 * L.S, 0.016 * L.S, 0.009 * L.S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('basket_front_plaque', plaqueGeo, matRim));
  plaqueMesh.position.set(0, L.footH + L.bodyH * 0.42, L.rMid + 0.006 * L.S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bamboo_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E5CF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#4E9448';
    ctx2d.beginPath();
    ctx2d.ellipse(48, h * 0.5, 22, 10, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w - 48, h * 0.5, 22, 10, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4A2E19';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.52, w - 110);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('basket_front_decal', plaqueMesh, matPlaqueDecal, [0.122 * L.S, 0.058 * L.S], {
    face: '+z',
    surfaceOffset: 0.004 * L.S,
    parent: animGroup
  });

  // 6. Front Brass Clasp & Glowing Firefly Charm Affordance (+Z)
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * L.S, 0.028 * L.S], [0.036 * L.S, 0.028 * L.S], [0.028 * L.S, -0.032 * L.S], [0, -0.048 * L.S], [-0.028 * L.S, -0.032 * L.S]],
    0.016 * L.S, 0.005 * L.S, { axis: 'z', cornerRadius: 0.006 * L.S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('basket_clasp_plate', claspGeo, matBrass));
  claspMesh.position.set(0, L.rimY - 0.036 * L.S, L.rTop + 0.016 * L.S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const charmBezelGeo = new THREE.TorusGeometry(0.020 * L.S, 0.0055 * L.S, 8, 16);
  const charmBezel = makeMesh('basket_charm_bezel', charmBezelGeo, matBrass);
  charmBezel.position.set(0, L.rimY - 0.044 * L.S, L.rTop + 0.028 * L.S);
  animGroup.add(charmBezel);
  charmBezelGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * L.S, 1)));
  const charmGem = markNamedPart(makeMesh('basket_charm_glow', charmGemGeo, matGlow, false));
  charmGem.position.set(0, L.rimY - 0.044 * L.S, L.rTop + 0.031 * L.S);
  animGroup.add(charmGem);
  charmGemGeo.dispose();

  // 7. Rear Brass Strap Hinges & Rivets (-Z, Back-3/4 Polish)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, 0.068 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * L.S, 8, 6);
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const hx = sx * L.rTop * 0.34;
    const hBase = makeMesh(`basket_hinge_base_${idx}`, hingeBaseGeo, matBrass);
    hBase.position.set(hx, L.rimY - 0.036 * L.S, -L.rTop - 0.004 * L.S);
    animGroup.add(hBase);

    for (const [rIdx, ry] of [[1, -0.022], [2, -0.052]]) {
      const riv = makeMesh(`basket_hinge_rivet_${idx}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(hx, L.rimY + ry * L.S, -L.rTop - 0.014 * L.S);
      animGroup.add(riv);
    }
  }
  hingeBaseGeo.dispose();
  rivetGeo.dispose();

  // 8. Interior Cozy Cloth Liner & Harvest Contents (hasContents = true)
  if (hasContents) {
    const linerProfile = [
      [0, L.floorY + 0.006 * L.S],
      [L.rBot - L.wallThick * 1.5, L.floorY + 0.008 * L.S],
      [L.rMid - L.wallThick - 0.008 * L.S, L.footH + L.bodyH * 0.56],
      [L.rInnerTop - 0.007 * L.S, L.rimY - 0.016 * L.S],
      [L.rInnerTop - 0.015 * L.S, L.rimY - 0.016 * L.S],
      [L.rMid - L.wallThick - 0.016 * L.S, L.footH + L.bodyH * 0.56],
      [L.rBot - L.wallThick * 1.8, L.floorY + 0.014 * L.S],
      [0, L.floorY + 0.014 * L.S]
    ];
    const linerGeo = makeLatheProfile(linerProfile, 24, null, 45);
    const linerMesh = markNamedPart(makeMesh('basket_cloth_liner', linerGeo, matCloth));
    linerMesh.userData.aoOccluder = false;
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const rFruit = 0.068 * L.S;
    const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.6, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.02, seed: 11 });
    const leafGeo = makeBeveledExtrude(
      [[0, 0], [0.022 * L.S, 0.018 * L.S], [0.058 * L.S, 0.006 * L.S], [0.024 * L.S, -0.014 * L.S]],
      0.005 * L.S, 0.0018 * L.S, { axis: 'y', cornerRadius: 0.004 * L.S, bevelSegments: 1 }
    );
    const fruitPlacements = [
      [-0.088 * L.S, L.rimY - 0.072 * L.S, 0.052 * L.S, 0.25],
      [0.082 * L.S, L.rimY - 0.068 * L.S, 0.044 * L.S, -0.40],
      [-0.005 * L.S, L.rimY - 0.060 * L.S, -0.078 * L.S, 0.85]
    ];
    for (let i = 0; i < fruitPlacements.length; i++) {
      const [fx, fy, fz, yaw] = fruitPlacements[i];
      const fMesh = makeMesh(`harvest_fruit_${i + 1}`, fruitGeo, matFruit);
      fMesh.position.set(fx, fy, fz);
      fMesh.rotation.set((rand() - 0.5) * 0.2, yaw, (rand() - 0.5) * 0.2);
      animGroup.add(fMesh);

      const lf = makeMesh(`harvest_leaf_${i + 1}`, leafGeo, matLeaf);
      lf.position.set(fx, fy + rFruit * 0.82, fz);
      lf.rotation.set(0.28, yaw + 0.5, -0.18);
      animGroup.add(lf);
    }
    fruitGeo.dispose();
    leafGeo.dispose();

    const shootGeo = makeLatheProfile([
      [0, 0],
      [0.030 * L.S, 0.004 * L.S],
      [0.032 * L.S, 0.055 * L.S],
      [0.025 * L.S, 0.115 * L.S],
      [0.014 * L.S, 0.175 * L.S],
      [0, 0.205 * L.S]
    ], 12, null, 35);
    const shootSpecs = [
      { x: 0.068 * L.S, z: -0.046 * L.S, rx: -0.22, rz: -0.28 },
      { x: -0.064 * L.S, z: -0.032 * L.S, rx: -0.15, rz: 0.30 }
    ];
    for (let i = 0; i < shootSpecs.length; i++) {
      const sc = shootSpecs[i];
      const sh = makeMesh(`bamboo_shoot_${i + 1}`, shootGeo, matLeaf);
      sh.position.set(sc.x, L.rimY - 0.165 * L.S, sc.z);
      sh.rotation.set(sc.rx, i * 1.1, sc.rz);
      animGroup.add(sh);
    }
    shootGeo.dispose();
  }

  // 9. Hinged Woven Domed Lid (lid_pivot at Upper-Rear Rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

  const lidProfile = [
    [0, L.lidH - 0.022 * L.S],
    [L.rLid * 0.52, L.lidH - 0.030 * L.S],
    [L.rLid * 0.88, 0.012 * L.S],
    [L.rLid - 0.014 * L.S, 0.0],
    [L.rLid, 0.008 * L.S],
    [L.rLid * 0.94, L.lidH * 0.42],
    [L.rLid * 0.62, L.lidH * 0.88],
    [L.rLid * 0.24, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 28, null, 38);
  const lidMesh = markNamedPart(makeMesh('basket_lid_dome', lidGeo, matWeave));
  lidMesh.position.set(0, 0.004 * L.S, L.rTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid, 0.013 * L.S, 10, 28);
  const lidRim = makeMesh('basket_lid_rim', lidRimGeo, matRim);
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.010 * L.S, L.rTop);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Radial Lid Splint Ribs (Top-Down Polish)
  const lidRibPts = [
    [0, 0.012 * L.S, -L.rLid + 0.004 * L.S],
    [0, L.lidH * 0.72, -L.rLid * 0.55],
    [0, L.lidH + 0.006 * L.S, 0],
    [0, L.lidH * 0.72, L.rLid * 0.55],
    [0, 0.012 * L.S, L.rLid - 0.004 * L.S]
  ];
  const lidRibGeo = makeTaperedTube(lidRibPts, 0.0085 * L.S, 14, 6, { profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0] });
  for (let i = 0; i < 2; i++) {
    const lRib = makeMesh(`basket_lid_rib_${i + 1}`, lidRibGeo, matRim);
    lRib.position.set(0, 0.004 * L.S, L.rTop);
    lRib.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // Turned Bamboo Lid Knob + Front Brass Hasp + Rear Brass Hinge Knuckles
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.022 * L.S, 0],
    [0.016 * L.S, 0.014 * L.S],
    [0.032 * L.S, 0.030 * L.S],
    [0.028 * L.S, 0.044 * L.S],
    [0, 0.048 * L.S]
  ], 16, null, 35);
  const knobMesh = markNamedPart(makeMesh('basket_lid_knob', knobGeo, matBind));
  knobMesh.position.set(0, L.lidH + 0.002 * L.S, L.rTop);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * L.S, 0.048 * L.S, 0.016 * L.S, 0.005 * L.S, 1, 2.8));
  const haspMesh = makeMesh('basket_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.008 * L.S, L.rTop * 2 + L.lidOverhang + 0.006 * L.S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const lidHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * L.S, 0.022 * L.S, 0.052 * L.S, 0.005 * L.S, 1, 2.8));
  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const lh = makeMesh(`basket_lid_hinge_${idx}`, lidHingeGeo, matBrass);
    lh.position.set(sx * L.rTop * 0.34, 0.014 * L.S, 0.020 * L.S);
    lidOffset.add(lh);
  }
  lidHingeGeo.dispose();

  // 10. Folding Arched Bamboo Carry Handle (Articulated handle_pivot for Zero-Clip Clearance)
  if (hasCarryHandle) {
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.rimY - 0.020 * L.S, 0], {
      role: 'handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 90] },
      defaultOpenRatio: openAmount
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_fold_offset', { rot: [L.handleFoldRad, 0, 0] });

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.S, 0.048 * L.S, 0.042 * L.S, 0.006 * L.S, 1, 2.8));
    const pinGeo = new THREE.CylinderGeometry(0.009 * L.S, 0.009 * L.S, 0.038 * L.S, 10);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const lug = makeMesh(`handle_lug_${tag}`, lugGeo, matBrass);
      lug.position.set(sx * (L.rTop + 0.014 * L.S), L.rimY - 0.022 * L.S, 0);
      animGroup.add(lug);

      const pin = makeMesh(`handle_pin_${tag}`, pinGeo, matBrass);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(sx * (L.rTop + 0.022 * L.S), L.rimY - 0.020 * L.S, 0);
      animGroup.add(pin);
    }
    lugGeo.dispose();
    pinGeo.dispose();

    const archSpanX = L.rTop + 0.026 * L.S;
    const archPts = [];
    const archSteps = 14;
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const theta = Math.PI * (1 - t);
      const ax = Math.cos(theta) * archSpanX;
      const ay = Math.sin(theta) * L.handleH;
      archPts.push([ax, ay, 0]);
    }
    const archGeo = makeTaperedTube(archPts, L.rHandleTube, 22, 10, {
      profile: 'round',
      normalHint: [0, 0, 1]
    });
    const archMesh = markNamedPart(makeMesh('handle_arch', archGeo, matRim));
    handleOffset.add(archMesh);
    archGeo.dispose();

    const gripPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = 0.36 + (i / 6) * 0.28;
      const theta = Math.PI * (1 - t);
      gripPts.push([Math.cos(theta) * archSpanX, Math.sin(theta) * L.handleH, 0]);
    }
    const gripGeo = makeTaperedTube(gripPts, L.rHandleTube * 1.24, 12, 10, {
      profile: 'round',
      normalHint: [0, 0, 1]
    });
    const gripMesh = markNamedPart(makeMesh('handle_grip_wrap', gripGeo, matBind));
    handleOffset.add(gripMesh);
    gripGeo.dispose();

    const hLashGeo = new THREE.TorusGeometry(L.rHandleTube * 1.22, 0.0055 * L.S, 6, 12);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const hl = makeMesh(`handle_lash_${tag}`, hLashGeo, matBind);
      hl.position.set(sx * archSpanX * 0.96, L.handleH * 0.26, 0);
      hl.rotation.set(Math.PI * 0.5, 0, sx * 0.28);
      handleOffset.add(hl);
    }
    hLashGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.06 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.048 * L.S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_basket_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_basket_lid',
    type: 'box',
    parentNode: lidOffset,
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