// Asset: fine_mesh_strainer | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'fine_mesh_strainer',
  name: 'Fine Mesh Strainer',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'strainer', 'sieve', 'utensil', 'culinary', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of strainer basket for pickup interaction and world placement',
    grip: 'Ergonomic handle grip anchor for humanoid hand attachment',
    interior_socket: 'Inside hollow mesh basket for berries, tea leaves, or sifted ingredients'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'artisan_copper', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.085,
      max: 0.145,
      step: 0.01
    },
    basketStyle: {
      type: 'select',
      group: 'structure',
      default: 'hemisphere',
      options: ['hemisphere', 'conical_chinois']
    },
    hasGarnishContents: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Strainer',
      values: { colorway: 'brushed_steel', accentColor: '', basketRadius: 0.115, basketStyle: 'hemisphere', hasGarnishContents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tea Sieve',
      values: { colorway: 'matte_charcoal', accentColor: '', basketRadius: 0.085, basketStyle: 'hemisphere', hasGarnishContents: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Colander',
      values: { colorway: 'artisan_copper', accentColor: '', basketRadius: 0.145, basketStyle: 'hemisphere', hasGarnishContents: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Chef Chinois Night Mode',
      values: { colorway: 'matte_charcoal', accentColor: '#FF9E2C', basketRadius: 0.115, basketStyle: 'conical_chinois', hasGarnishContents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Copper Chinois',
      values: { colorway: 'artisan_copper', accentColor: '#3B8C5A', basketRadius: 0.105, basketStyle: 'conical_chinois', hasGarnishContents: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_mixing_bowl',
    'wooden_rolling_pin',
    'brass_measuring_spoons',
    'fresh_berry_punnet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'artisan_copper', 'matte_charcoal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketRadius = clamp(options.basketRadius, 0.085, 0.145, 0.115);
  const basketStyle = pick(options.basketStyle, ['hemisphere', 'conical_chinois'], 'hemisphere');
  const hasGarnishContents = options.hasGarnishContents !== undefined ? Boolean(options.hasGarnishContents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketRadius, basketStyle, hasGarnishContents, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C2CDD8',
      mesh: '#9CA8B5',
      trim: '#D4A24C',
      handle: '#8B5A32',
      berry: '#C93B4B',
      leaf: '#3B8C5A',
      accent: '#00E5FF'
    },
    artisan_copper: {
      metal: '#D48A5C',
      mesh: '#B8784E',
      trim: '#E6B84C',
      handle: '#5A3A22',
      berry: '#4A5FD9',
      leaf: '#4E9A51',
      accent: '#FF9E2C'
    },
    matte_charcoal: {
      metal: '#464E59',
      mesh: '#687382',
      trim: '#C99B4E',
      handle: '#9C6B3F',
      berry: '#E0485A',
      leaf: '#459B62',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);
  const isConical = basketStyle === 'conical_chinois';

  const S = scaleVal;
  const rRim = basketRadius * S;
  const bowlDepth = (isConical ? rRim * 1.18 : rRim * 0.84);
  const wallT = 0.0065 * S;
  const yBot = 0.012 * S;
  const yRim = yBot + bowlDepth;
  const zBowl = 0.055 * S;
  const yHandle = yRim + 0.006 * S;
  const zBolsterStart = zBowl - rRim - 0.036 * S;
  const bolsterLen = 0.028 * S;
  const gripLen = 0.165 * S;
  const pommelLen = 0.024 * S;
  const rBolster = 0.0185 * S;
  const rGripMid = 0.0215 * S;
  const rRib = 0.0042 * S;

  const L = strictLayout({
    S, rRim, bowlDepth, wallT, yBot, yRim, zBowl,
    yHandle, zBolsterStart, bolsterLen, gripLen, pommelLen,
    rBolster, rGripMid, rRib
  });

  const matMetal = makeMat('mat_strainer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matMesh = makeMat('mat_strainer_mesh', 'secondary_trim', {
    color: pal.mesh, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.15
  });
  const matTrim = makeMat('mat_strainer_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHandle = makeMat('mat_strainer_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBerry = makeMat('mat_strainer_berry', 'organic_skin', {
    color: pal.berry, roughness: 0.16, metalness: 0.04, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_strainer_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.64, metalness: 0.0, side: THREE.DoubleSide
  });
  const matAccent = makeMat('mat_strainer_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_strainer_metal) matByName.mat_strainer_metal.color.set(p.metal);
    if (matByName.mat_strainer_mesh) matByName.mat_strainer_mesh.color.set(p.mesh);
    if (matByName.mat_strainer_trim) matByName.mat_strainer_trim.color.set(p.trim);
    if (matByName.mat_strainer_handle) matByName.mat_strainer_handle.color.set(p.handle);
    if (matByName.mat_strainer_berry) matByName.mat_strainer_berry.color.set(p.berry);
    if (matByName.mat_strainer_leaf) matByName.mat_strainer_leaf.color.set(p.leaf);
    if (matByName.mat_strainer_accent) {
      matByName.mat_strainer_accent.color.set(aHex);
      setDayEmissive(matByName.mat_strainer_accent, aHex, 0.12);
      setNightEmissive(matByName.mat_strainer_accent, aHex, 1.35);
    }
  });

  const evalBasketOuterR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    if (isConical) {
      const rTip = L.rRim * 0.14;
      return rTip + (L.rRim - rTip) * Math.pow(t, 0.88);
    }
    const rBase = L.rRim * 0.24;
    return rBase + (L.rRim - rBase) * Math.pow(Math.sin(t * Math.PI * 0.5), 0.78);
  };

  const evalBasketY = (u) => L.yBot + Math.max(0, Math.min(1, u)) * L.bowlDepth;

  // 1. Watertight Double-Walled Fine Mesh Basket
  const basketPairs = [[0, L.yBot]];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    basketPairs.push([evalBasketOuterR(u), evalBasketY(u)]);
  }
  for (let i = steps; i >= 0; i--) {
    const u = i / steps;
    const rIn = Math.max(0.004 * S, evalBasketOuterR(u) - L.wallT);
    const yIn = Math.max(L.yBot + L.wallT, evalBasketY(u) - (i === steps ? 0 : L.wallT * 0.35));
    basketPairs.push([rIn, yIn]);
  }
  basketPairs.push([0, L.yBot + L.wallT]);

  const basketGeo = makeLatheProfile(basketPairs, 28);
  const basketMesh = markNamedPart(makeMesh('strainer_mesh_basket', basketGeo, matMesh));
  basketMesh.position.set(0, 0, L.zBowl);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  // 2. Rolled Metal Rim & Stepped Inner Crimp Ring
  const rimH = 0.020 * S;
  const rimPairs = [
    [L.rRim - 0.009 * S, L.yRim - rimH * 0.45],
    [L.rRim + 0.009 * S, L.yRim - rimH * 0.45],
    [L.rRim + 0.012 * S, L.yRim - rimH * 0.10],
    [L.rRim + 0.012 * S, L.yRim + rimH * 0.45],
    [L.rRim + 0.004 * S, L.yRim + rimH * 0.62],
    [L.rRim - 0.006 * S, L.yRim + rimH * 0.62],
    [L.rRim - 0.011 * S, L.yRim + rimH * 0.25],
    [L.rRim - 0.009 * S, L.yRim - rimH * 0.45]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimPairs, 32));
  const rimMesh = markNamedPart(makeMesh('strainer_rolled_rim', rimGeo, matMetal));
  rimMesh.position.set(0, 0, L.zBowl);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim - 0.014 * S, L.yRim - 0.004 * S],
    [L.rRim - 0.007 * S, L.yRim - 0.004 * S],
    [L.rRim - 0.007 * S, L.yRim + 0.005 * S],
    [L.rRim - 0.014 * S, L.yRim + 0.005 * S],
    [L.rRim - 0.014 * S, L.yRim - 0.004 * S]
  ], 28));
  const crimpMesh = makeMesh('strainer_inner_crimp_ring', crimpGeo, matTrim);
  crimpMesh.position.set(0, 0, L.zBowl);
  animGroup.add(crimpMesh);
  crimpGeo.dispose();

  // 3. Exterior Cross-Wire Structural Ribs & Underside Resting Ring
  const buildCrossRib = (name, axis) => {
    const pts = [];
    const nHalf = 7;
    for (let k = -nHalf; k <= nHalf; k++) {
      const sgn = k < 0 ? -1 : 1;
      const u = Math.abs(k) / nHalf;
      const r = u === 0 ? 0 : evalBasketOuterR(u) + 0.0022 * S;
      const y = u === 0 ? L.yBot - 0.0015 * S : evalBasketY(u);
      if (axis === 'z') pts.push([0, y, L.zBowl + sgn * r]);
      else pts.push([sgn * r, y, L.zBowl]);
    }
    const geo = makeTaperedTube(pts, L.rRib, 18, 6);
    const mesh = markNamedPart(makeMesh(name, geo, matMetal));
    animGroup.add(mesh);
    geo.dispose();
  };
  buildCrossRib('strainer_rib_ns', 'z');
  buildCrossRib('strainer_rib_ew', 'x');

  const rFootRing = isConical ? L.rRim * 0.22 : L.rRim * 0.34;
  const footRingGeo = new THREE.TorusGeometry(rFootRing, 0.0055 * S, 8, 22);
  footRingGeo.rotateX(Math.PI / 2);
  const footRingMesh = markNamedPart(makeMesh('strainer_base_foot_ring', footRingGeo, matTrim));
  footRingMesh.position.set(0, 0.006 * S, L.zBowl);
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  const baseRivetGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const baseRivet = makeMesh('strainer_base_rivet', baseRivetGeo, matTrim);
  baseRivet.position.set(0, L.yBot - 0.002 * S, L.zBowl);
  animGroup.add(baseRivet);
  baseRivetGeo.dispose();

  // 4. Front Pot-Rest Hook / Dual-Wire Ear (+Z) & Saddle Clamp
  const zFrontRim = L.zBowl + L.rRim;
  const hookPts = [
    [-0.022 * S, L.yRim, zFrontRim - 0.004 * S],
    [-0.024 * S, L.yRim + 0.002 * S, zFrontRim + 0.022 * S],
    [-0.018 * S, L.yRim - 0.009 * S, zFrontRim + 0.044 * S],
    [0, L.yRim - 0.013 * S, zFrontRim + 0.048 * S],
    [0.018 * S, L.yRim - 0.009 * S, zFrontRim + 0.044 * S],
    [0.024 * S, L.yRim + 0.002 * S, zFrontRim + 0.022 * S],
    [0.022 * S, L.yRim, zFrontRim - 0.004 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0048 * S, 18, 6);
  animGroup.add(markNamedPart(makeMesh('strainer_front_hook_loop', hookGeo, matMetal)));
  hookGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.024 * S, 0.020 * S, 0.005 * S, 2, 2.5));
  const frontClamp = makeMesh('strainer_front_clamp', clampGeo, matTrim);
  frontClamp.position.set(0, L.yRim + 0.001 * S, zFrontRim + 0.006 * S);
  animGroup.add(frontClamp);

  const zRearRim = L.zBowl - L.rRim;
  const rearClamp = makeMesh('strainer_rear_clamp', clampGeo, matTrim);
  rearClamp.position.set(0, L.yRim + 0.001 * S, zRearRim - 0.006 * S);
  animGroup.add(rearClamp);
  clampGeo.dispose();

  const clampRivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const fr = makeMesh(`strainer_front_rivet_${sx > 0 ? 'l' : 'r'}`, clampRivetGeo, matMetal);
    fr.position.set(sx * 0.020 * S, L.yRim + 0.002 * S, zFrontRim + 0.015 * S);
    animGroup.add(fr);

    const rr = makeMesh(`strainer_rear_rivet_${sx > 0 ? 'l' : 'r'}`, clampRivetGeo, matMetal);
    rr.position.set(sx * 0.020 * S, L.yRim + 0.002 * S, zRearRim - 0.015 * S);
    animGroup.add(rr);
  }
  clampRivetGeo.dispose();

  // 5. Twin Forged Wire Tangs & Ergonomic Turned Handle (-Z)
  for (const sx of [-1, 1]) {
    const tangPts = [
      [sx * 0.022 * S, L.yRim, zRearRim + 0.004 * S],
      [sx * 0.019 * S, L.yRim + 0.003 * S, zRearRim - 0.016 * S],
      [sx * 0.011 * S, L.yHandle, L.zBolsterStart - 0.008 * S]
    ];
    const tangGeo = makeTaperedTube(tangPts, 0.0052 * S, 10, 6);
    animGroup.add(makeMesh(`strainer_tang_${sx > 0 ? 'l' : 'r'}`, tangGeo, matMetal));
    tangGeo.dispose();
  }

  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBolster * 0.82, 0],
    [L.rBolster, L.bolsterLen * 0.25],
    [L.rBolster * 1.04, L.bolsterLen * 0.85],
    [L.rBolster * 0.92, L.bolsterLen],
    [0, L.bolsterLen]
  ], 18));
  bolsterGeo.rotateX(-Math.PI / 2);
  const bolsterMesh = markNamedPart(makeMesh('strainer_handle_bolster', bolsterGeo, matMetal));
  bolsterMesh.position.set(0, L.yHandle, L.zBolsterStart);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const zAccentStart = L.zBolsterStart - L.bolsterLen + 0.002 * S;
  const accentBandLen = 0.010 * S;
  const accentBandGeo = makeLatheProfile([
    [0, 0],
    [L.rBolster * 1.06, 0],
    [L.rBolster * 1.08, accentBandLen * 0.5],
    [L.rBolster * 1.06, accentBandLen],
    [0, accentBandLen]
  ], 18);
  accentBandGeo.rotateX(-Math.PI / 2);
  const accentBandMesh = markNamedPart(makeMesh('strainer_accent_ring', accentBandGeo, matAccent, false));
  accentBandMesh.position.set(0, L.yHandle, zAccentStart);
  animGroup.add(accentBandMesh);
  accentBandGeo.dispose();

  const zGripStart = zAccentStart - accentBandLen + 0.002 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rBolster * 0.92, 0],
    [L.rGripMid * 0.96, L.gripLen * 0.16],
    [L.rGripMid * 1.08, L.gripLen * 0.52],
    [L.rGripMid * 1.02, L.gripLen * 0.82],
    [L.rBolster * 0.94, L.gripLen],
    [0, L.gripLen]
  ], 20);
  gripGeo.rotateX(-Math.PI / 2);
  const gripMesh = markNamedPart(makeMesh('strainer_handle_grip', gripGeo, matHandle));
  gripMesh.position.set(0, L.yHandle, zGripStart);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const zPommelStart = zGripStart - L.gripLen + 0.003 * S;
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBolster * 0.96, 0],
    [L.rBolster * 1.02, L.pommelLen * 0.35],
    [L.rBolster * 0.78, L.pommelLen * 0.82],
    [L.rBolster * 0.36, L.pommelLen],
    [0, L.pommelLen]
  ], 18));
  pommelGeo.rotateX(-Math.PI / 2);
  const pommelMesh = markNamedPart(makeMesh('strainer_handle_pommel', pommelGeo, matTrim));
  pommelMesh.position.set(0, L.yHandle, zPommelStart);
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const zLoopBase = zPommelStart - L.pommelLen + 0.006 * S;
  const loopPts = [
    [-0.008 * S, L.yHandle, zLoopBase],
    [-0.014 * S, L.yHandle, zLoopBase - 0.016 * S],
    [0, L.yHandle, zLoopBase - 0.028 * S],
    [0.014 * S, L.yHandle, zLoopBase - 0.016 * S],
    [0.008 * S, L.yHandle, zLoopBase]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 14, 6);
  animGroup.add(markNamedPart(makeMesh('strainer_hanging_loop', loopGeo, matMetal)));
  loopGeo.dispose();

  // 6. Sculpted Thumb-Rest Medallion Plate + Circular Gauge Decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.008 * S, 0.026 * S, 0.003 * S, 2, 2.4, { flatAxes: ['y'] }));
  const badgePlate = makeMesh('strainer_thumb_badge_plate', badgePlateGeo, matTrim);
  badgePlate.position.set(0, L.yHandle + L.rBolster * 0.96, L.zBolsterStart - L.bolsterLen * 0.48);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_strainer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18/8', w * 0.5, h * 0.40, w * 0.68);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('FINE', w * 0.5, h * 0.68, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('strainer_handle_badge', badgePlate, matBadgeDecal, [0.020 * S, 0.020 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 7. Optional Freshly Rinsed Berry & Mint Garnish Contents Inside Basket
  if (hasGarnishContents) {
    const rBerry = Math.min(0.022 * S, L.rRim * 0.20);
    const yLayer1 = L.yBot + L.wallT + (isConical ? L.bowlDepth * 0.44 : L.bowlDepth * 0.28) + rBerry;
    const yLayer2 = yLayer1 + rBerry * 1.42;
    const maxR1 = Math.max(0.010 * S, evalBasketOuterR((yLayer1 - L.yBot) / L.bowlDepth) - L.wallT - rBerry - 0.008 * S);

    const berryCoords = [
      [0, yLayer1, 0, 1.04],
      [maxR1 * 0.72, yLayer1 + 0.004 * S, maxR1 * 0.28, 0.96],
      [-maxR1 * 0.68, yLayer1 + 0.005 * S, maxR1 * 0.36, 0.92],
      [maxR1 * 0.32, yLayer1 + 0.003 * S, -maxR1 * 0.72, 0.94],
      [-maxR1 * 0.46, yLayer1 + 0.004 * S, -maxR1 * 0.58, 0.90],
      [maxR1 * 0.26, yLayer2, maxR1 * 0.14, 0.96],
      [-maxR1 * 0.24, yLayer2 - 0.002 * S, -maxR1 * 0.16, 0.92]
    ];

    const berryGeo = makeSmoothBlob(rBerry, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.02, seed: 11 });
    for (let i = 0; i < berryCoords.length; i++) {
      const [bx, by, bz, bs] = berryCoords[i];
      const berry = makeMesh(`strainer_berry_${i + 1}`, berryGeo, matBerry);
      berry.position.set(bx, by, L.zBowl + bz);
      berry.scale.setScalar(bs);
      berry.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
      animGroup.add(berry);
    }
    berryGeo.dispose();

    const leafGeo = makeCurvedPatch(0.036 * S, 0.022 * S, 0.003 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.92 });
    const leafAngles = [0.35, 2.45, 4.55];
    for (let i = 0; i < leafAngles.length; i++) {
      const ang = leafAngles[i];
      const leaf = makeMesh(`strainer_mint_leaf_${i + 1}`, leafGeo, matLeaf);
      leaf.position.set(
        Math.cos(ang) * maxR1 * 0.42,
        yLayer2 + rBerry * 0.65,
        L.zBowl + Math.sin(ang) * maxR1 * 0.42
      );
      leaf.rotation.set(-Math.PI * 0.42 + (rand() - 0.5) * 0.18, ang, (rand() - 0.5) * 0.22);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('pickup_center', animGroup, [0, L.yBot + L.bowlDepth * 0.55, L.zBowl], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.yHandle, zGripStart - L.gripLen * 0.48], [Math.PI / 2, 0, 0], {
    provides: 'tool'
  });
  addSocket('interior_socket', animGroup, [0, L.yBot + L.bowlDepth * 0.52, L.zBowl], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([basketMesh, rimMesh], {
    name: 'col_strainer_bowl',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider([bolsterMesh, gripMesh, pommelMesh], {
    name: 'col_strainer_handle',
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