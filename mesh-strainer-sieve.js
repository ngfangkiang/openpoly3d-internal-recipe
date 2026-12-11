// Asset: mesh_strainer_sieve | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized culinary fine-mesh strainer sieve with woven concave basket, pot-rest hooks, ergonomic turned handle, and optional sifted flour contents.

export const meta = {
  id: 'mesh_strainer_sieve',
  name: 'Mesh Strainer Sieve',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'strainer', 'sieve', 'baking', 'culinary', 'utensil', 'food', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the center of the strainer basket',
    grip: 'Ergonomic handle grip anchor for equipping as a kitchen tool',
    interior_socket: 'Concave basket interior for sifted ingredients or small culinary pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_oak',
      options: ['stainless_oak', 'artisan_copper', 'matte_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.28,
      step: 0.02
    },
    hasRestHooks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlourContents: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Kitchen Strainer',
      values: { colorway: 'stainless_oak', accentColor: '', bowlDiameter: 0.22, hasRestHooks: true, hasFlourContents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tea Strainer',
      values: { colorway: 'stainless_oak', accentColor: '', bowlDiameter: 0.18, hasRestHooks: false, hasFlourContents: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Copper Baking Sieve',
      values: { colorway: 'artisan_copper', accentColor: '', bowlDiameter: 0.28, hasRestHooks: true, hasFlourContents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthlight Enamel Sieve',
      values: { colorway: 'matte_enamel', accentColor: '#FF9E2C', bowlDiameter: 0.24, hasRestHooks: true, hasFlourContents: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Copper Colander Sieve',
      values: { colorway: 'artisan_copper', accentColor: '#00E5FF', bowlDiameter: 0.26, hasRestHooks: true, hasFlourContents: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_rolling_pin',
    'ceramic_mixing_bowl',
    'brass_measuring_spoons',
    'artisan_flour_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_oak', 'artisan_copper', 'matte_enamel'], 'stainless_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.18, 0.28, 0.22);
  const hasRestHooks = options.hasRestHooks !== undefined ? Boolean(options.hasRestHooks) : true;
  const hasFlourContents = options.hasFlourContents !== undefined ? Boolean(options.hasFlourContents) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasRestHooks, hasFlourContents, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    stainless_oak:  { metal: '#B8C4D0', mesh: '#95A2B0', brass: '#D4A24C', handle: '#9C6B3F', berry: '#C93B4B', accent: '#FF9E2C' },
    artisan_copper: { metal: '#C8784A', mesh: '#A86D48', brass: '#E6B84C', handle: '#6E4726', berry: '#7A2E6E', accent: '#00E5FF' },
    matte_enamel:   { metal: '#3B6E8C', mesh: '#A6B2BE', brass: '#D4A24C', handle: '#E8DEC8', berry: '#D94B3D', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_oak;
  const accentHex = resolveHex(accentColor, pal.accent);

  const rBowl = bowlDiameter * 0.5 * S;
  const bowlDepth = rBowl * 0.78;
  const bowlBotY = 0.004 * S;
  const rimY = bowlBotY + bowlDepth;
  const rHub = rBowl * 0.22;
  const bowlZ = 0.085 * S;
  const tangLen = 0.056 * S;
  const ferruleZ = bowlZ - rBowl - tangLen;
  const handleLen = 0.165 * S;
  const handleY = rimY - 0.002 * S;
  const handleMidZ = ferruleZ - handleLen * 0.52;

  const L = strictLayout({
    S, rBowl, bowlDepth, bowlBotY, rimY, rHub, bowlZ,
    tangLen, ferruleZ, handleLen, handleY, handleMidZ,
    meshThick: 0.006 * S,
    rRimTube: 0.0095 * S,
    rWire: 0.0040 * S,
    rHandleBase: 0.0135 * S,
    rHandleMid: 0.0195 * S,
    rHandleEnd: 0.0155 * S,
    rLoop: 0.018 * S
  });

  const matMetal = makeMat('mat_strainer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matMesh = makeMat('mat_strainer_mesh', 'secondary_trim', {
    color: pal.mesh, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_strainer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHandle = makeMat('mat_strainer_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matFlour = makeMat('mat_strainer_flour', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.88, metalness: 0.0
  });
  const matBerry = makeMat('mat_strainer_berry', 'cloth_accent', {
    color: pal.berry, roughness: 0.14, metalness: 0.04
  });
  const matMint = makeMat('mat_strainer_mint', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.54, metalness: 0.0
  });
  const matAccent = makeMat('mat_strainer_accent', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_strainer_metal) matByName.mat_strainer_metal.color.set(p.metal);
    if (matByName.mat_strainer_mesh) matByName.mat_strainer_mesh.color.set(p.mesh);
    if (matByName.mat_strainer_brass) matByName.mat_strainer_brass.color.set(p.brass);
    if (matByName.mat_strainer_handle) matByName.mat_strainer_handle.color.set(p.handle);
    if (matByName.mat_strainer_berry) matByName.mat_strainer_berry.color.set(p.berry);
    if (matByName.mat_strainer_accent) {
      matByName.mat_strainer_accent.color.set(aHex);
      setDayEmissive(matByName.mat_strainer_accent, aHex, 0.18);
      setNightEmissive(matByName.mat_strainer_accent, aHex, 1.35);
    }
  });

  const evalBasketR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.bowlBotY) / L.bowlDepth));
    return L.rHub + (L.rBowl - L.rHub) * Math.pow(Math.sin(u * Math.PI * 0.5), 0.78);
  };

  const basketPts = [[0, L.bowlBotY]];
  for (let i = 0; i <= 8; i++) {
    const y = L.bowlBotY + (i / 8) * L.bowlDepth;
    basketPts.push([evalBasketR(y), y]);
  }
  for (let i = 8; i >= 0; i--) {
    const y = L.bowlBotY + L.meshThick + (i / 8) * (L.bowlDepth - L.meshThick);
    const rIn = Math.max(0.004 * S, evalBasketR(y) - L.meshThick);
    basketPts.push([rIn, y]);
  }
  basketPts.push([0, L.bowlBotY + L.meshThick]);

  const basketGeo = makeLatheProfile(basketPts, 24);
  const basketMesh = markNamedPart(makeMesh('strainer_mesh_basket', basketGeo, matMesh));
  basketMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const rInnerRim = L.rBowl - 0.008 * S;
  const rOuterRim = L.rBowl + 0.011 * S;
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rInnerRim, L.rimY - 0.012 * S],
    [rOuterRim, L.rimY - 0.010 * S],
    [rOuterRim + 0.003 * S, L.rimY],
    [rOuterRim, L.rimY + 0.008 * S],
    [rInnerRim, L.rimY + 0.008 * S],
    [rInnerRim - 0.002 * S, L.rimY],
    [rInnerRim, L.rimY - 0.012 * S]
  ], 24));
  const rimMesh = markNamedPart(makeMesh('strainer_rim_ring', rimGeo, matMetal));
  rimMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHub * 0.96, 0],
    [L.rHub * 1.06, 0.006 * S],
    [L.rHub * 0.92, 0.011 * S],
    [0, 0.011 * S]
  ], 16));
  const hubMesh = markNamedPart(makeMesh('strainer_bottom_hub', hubGeo, matMetal));
  hubMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  for (const [tag, uFrac] of [['bot', 0.28], ['mid', 0.60]]) {
    const ry = L.bowlBotY + L.bowlDepth * uFrac;
    const rRing = evalBasketR(ry) + 0.0028 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0032 * S, 8, 24);
    const ring = makeMesh(`strainer_wire_ring_${tag}`, ringGeo, matMetal);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, L.bowlZ);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const ribPts = [];
    for (let k = 0; k <= 7; k++) {
      const y = L.bowlBotY + (k / 7) * L.bowlDepth;
      const r = k === 0 ? L.rHub * 0.62 : evalBasketR(y) + 0.0032 * S;
      ribPts.push([c * r, y, L.bowlZ + s * r]);
    }
    const ribGeo = makeTaperedTube(ribPts, L.rWire, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh(`strainer_rib_${i + 1}`, ribGeo, matMetal));
    ribGeo.dispose();
  }

  const tangPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.6));
  const tangPlate = markNamedPart(makeMesh('strainer_tang_plate', tangPlateGeo, matMetal));
  tangPlate.position.set(0, L.rimY - 0.001 * S, L.bowlZ - L.rBowl - 0.012 * S);
  animGroup.add(tangPlate);
  tangPlateGeo.dispose();

  const matHallmarkDecal = makeCanvasDecal('mat_strainer_hallmark', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18/8 MESH', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('strainer_tang_hallmark', tangPlate, matHallmarkDecal, [0.032 * S, 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const armPts = [
      [sx * 0.014 * S, L.rimY - 0.002 * S, L.bowlZ - L.rBowl - 0.004 * S],
      [sx * 0.013 * S, L.handleY, L.bowlZ - L.rBowl - L.tangLen * 0.45],
      [sx * 0.008 * S, L.handleY, L.ferruleZ - 0.010 * S]
    ];
    const armGeo = makeTaperedTube(armPts, 0.0048 * S, 8, 6, { profile: 'round' });
    animGroup.add(makeMesh(`strainer_tang_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal));
    armGeo.dispose();

    const tRivet = makeMesh(`strainer_tang_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    tRivet.position.set(sx * 0.014 * S, L.rimY + 0.0055 * S, L.bowlZ - L.rBowl - 0.012 * S);
    animGroup.add(tRivet);
  }

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandleBase * 0.96, 0],
    [L.rHandleBase * 1.18, 0.008 * S],
    [L.rHandleBase * 1.16, 0.026 * S],
    [L.rHandleBase * 1.04, 0.030 * S],
    [0, 0.030 * S]
  ], 16));
  const ferruleMesh = markNamedPart(makeMesh('strainer_ferrule', ferruleGeo, matBrass));
  ferruleMesh.rotation.x = -Math.PI * 0.5;
  ferruleMesh.position.set(0, L.handleY, L.ferruleZ + 0.008 * S);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleBase, 0],
    [L.rHandleBase * 1.12, L.handleLen * 0.14],
    [L.rHandleMid * 0.96, L.handleLen * 0.36],
    [L.rHandleMid, L.handleLen * 0.58],
    [L.rHandleMid * 0.94, L.handleLen * 0.80],
    [L.rHandleEnd, L.handleLen * 0.94],
    [L.rHandleEnd * 0.82, L.handleLen],
    [0, L.handleLen]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('strainer_handle_grip', handleGeo, matHandle));
  handleMesh.rotation.x = -Math.PI * 0.5;
  handleMesh.position.set(0, L.handleY, L.ferruleZ - 0.014 * S);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  for (const [bIdx, bFrac, bRad] of [[1, 0.16, L.rHandleBase * 1.16], [2, 0.86, L.rHandleEnd * 1.08]]) {
    const bandGeo = new THREE.TorusGeometry(bRad, 0.0028 * S, 6, 16);
    const band = makeMesh(`strainer_grip_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(0, L.handleY, L.ferruleZ - 0.014 * S - L.handleLen * bFrac);
    animGroup.add(band);
    bandGeo.dispose();
  }

  const pommelZ = L.ferruleZ - 0.014 * S - L.handleLen;
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandleEnd * 0.96, 0],
    [L.rHandleEnd * 0.92, 0.012 * S],
    [L.rHandleEnd * 0.62, 0.020 * S],
    [0, 0.020 * S]
  ], 14));
  const pommelMesh = markNamedPart(makeMesh('strainer_pommel_cap', pommelGeo, matBrass));
  pommelMesh.rotation.x = -Math.PI * 0.5;
  pommelMesh.position.set(0, L.handleY, pommelZ + 0.006 * S);
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const gemMesh = makeMesh('strainer_pommel_gem', gemGeo, matAccent, false);
  gemMesh.position.set(0, L.handleY + L.rHandleEnd * 0.86, pommelZ - 0.002 * S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(L.rLoop, 0.0038 * S, 8, 16);
  const loopMesh = markNamedPart(makeMesh('strainer_hang_loop', loopGeo, matMetal));
  loopMesh.rotation.x = Math.PI * 0.5;
  loopMesh.position.set(0, L.handleY, pommelZ - L.rLoop - 0.006 * S);
  animGroup.add(loopMesh);
  loopGeo.dispose();

  if (hasRestHooks) {
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.6));
    const clipMesh = markNamedPart(makeMesh('strainer_front_clip', clipGeo, matMetal));
    clipMesh.position.set(0, L.rimY - 0.001 * S, L.bowlZ + L.rBowl + 0.007 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    for (const sx of [-1, 1]) {
      const hookPts = [
        [sx * 0.016 * S, L.rimY, L.bowlZ + L.rBowl],
        [sx * 0.022 * S, L.rimY + 0.003 * S, L.bowlZ + L.rBowl + 0.024 * S],
        [sx * 0.018 * S, L.rimY - 0.005 * S, L.bowlZ + L.rBowl + 0.036 * S],
        [sx * 0.014 * S, L.rimY - 0.016 * S, L.bowlZ + L.rBowl + 0.032 * S]
      ];
      const hookGeo = makeTaperedTube(hookPts, 0.0044 * S, 10, 6, { profile: 'round' });
      animGroup.add(makeMesh(`strainer_rest_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matMetal));
      hookGeo.dispose();

      const cRivet = makeMesh(`strainer_clip_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      cRivet.position.set(sx * 0.014 * S, L.rimY + 0.0055 * S, L.bowlZ + L.rBowl + 0.007 * S);
      animGroup.add(cRivet);
    }
  }
  rivetGeo.dispose();

  if (hasFlourContents) {
    const flourGeo = makeSmoothBlob(L.rBowl * 0.62, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
    });
    const flourMesh = markNamedPart(makeMesh('strainer_flour_mound', flourGeo, matFlour));
    flourMesh.position.set(0, L.bowlBotY + L.bowlDepth * 0.46, L.bowlZ);
    animGroup.add(flourMesh);
    flourGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    for (const [bi, bx, by, bz, bs] of [
      [1, -0.022, 0.68, 0.016, 1.05],
      [2, 0.018, 0.66, 0.022, 0.92],
      [3, -0.004, 0.72, -0.014, 0.96]
    ]) {
      const berry = makeMesh(`strainer_berry_${bi}`, berryGeo, matBerry);
      berry.position.set(bx * S, L.bowlBotY + L.bowlDepth * by, L.bowlZ + bz * S);
      berry.scale.set(bs, bs * 0.92, bs);
      animGroup.add(berry);
    }
    berryGeo.dispose();

    const leafGeo = makeRoundedBox(0.024 * S, 0.004 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (const [li, lx, lz, ry, rz] of [[1, 0.010, -0.004, 0.55, 0.22], [2, -0.016, 0.002, -0.65, -0.18]]) {
      const leaf = makeMesh(`strainer_mint_leaf_${li}`, leafGeo, matMint);
      leaf.position.set(lx * S, L.bowlBotY + L.bowlDepth * 0.76, L.bowlZ + lz * S);
      leaf.rotation.set(0.18, ry, rz);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const scoopHeadGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.017 * S, 0.016 * S], [0.014 * S, 0.016 * S], [0.011 * S, 0.003 * S], [0, 0.003 * S]
    ], 12);
    const scoopHead = makeMesh('strainer_scoop_bowl', scoopHeadGeo, matHandle);
    scoopHead.position.set(L.rBowl * 0.28, L.bowlBotY + L.bowlDepth * 0.58, L.bowlZ - 0.010 * S);
    scoopHead.rotation.set(0.15, -0.35, -0.38);
    animGroup.add(scoopHead);
    scoopHeadGeo.dispose();

    const scoopStemGeo = makeRoundedBox(0.044 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4);
    const scoopStem = makeMesh('strainer_scoop_handle', scoopStemGeo, matHandle);
    scoopStem.position.set(L.rBowl * 0.48, L.bowlBotY + L.bowlDepth * 0.74, L.bowlZ - 0.016 * S);
    scoopStem.rotation.set(0.12, -0.35, 0.42);
    animGroup.add(scoopStem);
    scoopStemGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.rimY * 0.5, L.bowlZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleY, L.handleMidZ], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('interior_socket', animGroup, [0, L.bowlBotY + L.bowlDepth * 0.48, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_strainer_main',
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