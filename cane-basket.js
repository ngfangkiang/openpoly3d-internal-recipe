// Asset: cane_basket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan woven cane basket with hollow cavity, braided rim, hinged vaulted lid, leather straps, and optional harvest contents.
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cane_basket',
  name: 'Woven Cane Basket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_prop', 'customizable_colorway'],
  sceneTags: ['basket', 'cane', 'wicker', 'camping', 'picnic', 'harvest', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside woven basket cavity for picnic items, produce, or small pickups',
    top_stack: 'Top center of the woven lid for stacking folded cloth, mugs, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_rattan',
      options: ['natural_rattan', 'toasted_wicker', 'coastal_driftwood']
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
      min: 0.48,
      max: 0.84,
      step: 0.04
    },
    hasContents: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Rattan Picnic Basket',
      values: { colorway: 'natural_rattan', accentColor: '', basketWidth: 0.64, hasContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Driftwood Basket',
      values: { colorway: 'coastal_driftwood', accentColor: '', basketWidth: 0.48, hasContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Toasted Harvest Hamper',
      values: { colorway: 'toasted_wicker', accentColor: '', basketWidth: 0.84, hasContents: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Firefly Basket',
      values: { colorway: 'toasted_wicker', accentColor: '#FF9E2C', basketWidth: 0.68, hasContents: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Coastal Basket',
      values: { colorway: 'coastal_driftwood', accentColor: '#00E5FF', basketWidth: 0.76, hasContents: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'checkered_picnic_blanket',
    'brass_camp_lantern',
    'wooden_harvest_crate',
    'corked_honey_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_rattan', 'toasted_wicker', 'coastal_driftwood'], 'natural_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.48, 0.84, 0.64);
  const hasContents = options.hasContents !== undefined ? Boolean(options.hasContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasContents, openAmount, nightMode, scale: scaleVal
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
    natural_rattan:    { cane: '#C6975B', caneTrim: '#8F5E32', leather: '#6B3F24', linen: '#F5EBD6', brass: '#D4A24C', fruit: '#D64541', leaf: '#4B8B42', honey: '#E69F2E', glow: '#FF9E2C' },
    toasted_wicker:    { cane: '#9E6A3A', caneTrim: '#6A4120', leather: '#4C2B18', linen: '#EDE0C8', brass: '#E2B454', fruit: '#C93B4B', leaf: '#3B7A3E', honey: '#F0A830', glow: '#FF9E2C' },
    coastal_driftwood: { cane: '#B9A68E', caneTrim: '#85735E', leather: '#5A4A3E', linen: '#F0F4F7', brass: '#C4AE78', fruit: '#E06D3B', leaf: '#4F9A65', honey: '#E8B84B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_rattan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = basketWidth * S;
  const baseD = basketWidth * 0.76 * S;
  const baseH = 0.36 * S;
  const footH = 0.024 * S;
  const wallThick = 0.044 * S;
  const lidH = 0.048 * S;
  const archH = 0.046 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.49;
  const rBraid = 0.015 * S;
  const rRib = 0.0085 * S;
  const rRivet = 0.0085 * S;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallThick, lidH, archH,
    lidHingeY, lidHingeZ, rBraid, rRib, rRivet, hasContents: hasContents ? 1 : 0
  });

  const matCane = makeMat('mat_basket_cane', 'wood_natural', {
    color: pal.cane,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matCaneTrim = makeMat('mat_basket_cane_trim', 'secondary_trim', {
    color: pal.caneTrim,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.9
  });
  const matLeather = makeMat('mat_basket_leather', 'primary_surface', {
    color: pal.leather,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.65
  });
  const matLinen = makeMat('mat_basket_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.55
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFruit = makeMat('mat_harvest_fruit', 'organic_skin', {
    color: pal.fruit,
    roughness: 0.40,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_harvest_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.62,
    metalness: 0.0
  });
  const matBread = makeMat('mat_harvest_bread', 'wood_natural', {
    color: pal.honey,
    roughness: 0.76,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.5
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matGlow = makeMat('mat_basket_charm_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_rattan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_cane) matByName.mat_basket_cane.color.set(p.cane);
    if (matByName.mat_basket_cane_trim) matByName.mat_basket_cane_trim.color.set(p.caneTrim);
    if (matByName.mat_basket_leather) matByName.mat_basket_leather.color.set(p.leather);
    if (matByName.mat_basket_linen) matByName.mat_basket_linen.color.set(p.linen);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_harvest_fruit) matByName.mat_harvest_fruit.color.set(p.fruit);
    if (matByName.mat_harvest_leaf) matByName.mat_harvest_leaf.color.set(p.leaf);
    if (matByName.mat_harvest_bread) matByName.mat_harvest_bread.color.set(p.honey);
    if (matByName.mat_basket_charm_glow) {
      matByName.mat_basket_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_basket_charm_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_basket_charm_glow, gHex, 1.35);
    }
  });

  const makePerimeterLoop = (halfW, halfD, yPos, cornerFrac = 0.24) => {
    const pts = [];
    const steps = 24;
    const rx = halfW;
    const rz = halfD;
    const exp = 2.0 / (2.0 - cornerFrac * 2.2);
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * rx;
      const z = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * rz;
      pts.push([x, yPos, z]);
    }
    return pts;
  };

  // Primary hollow woven cane body
  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.80, 0.024 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matCane));
  bodyMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Woven base foot ring & floor pad
  const footRingPts = makePerimeterLoop(L.baseW * 0.47, L.baseD * 0.47, L.footH * 0.58, 0.22);
  const footRingGeo = makeTaperedTube(footRingPts, L.footH * 0.58, 28, 10, { closed: true, profile: 'round' });
  const footRingMesh = markNamedPart(makeMesh('basket_foot_ring', footRingGeo, matCaneTrim));
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  // Horizontal woven cane ribs wrapping the exterior
  const ribFracs = [0.22, 0.50, 0.78];
  for (let i = 0; i < ribFracs.length; i++) {
    const yRib = L.footH + L.baseH * ribFracs[i];
    const ribPts = makePerimeterLoop(L.baseW * 0.50 + 0.005 * S, L.baseD * 0.50 + 0.005 * S, yRib, 0.20);
    const ribGeo = makeTaperedTube(ribPts, L.rRib, 28, 8, { closed: true, profile: 'round' });
    const ribMesh = makeMesh(`basket_weave_rib_${i + 1}`, ribGeo, i === 1 ? matCaneTrim : matCane);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Vertical rattan stave uprights around front, back, and sides for sculptural weave relief
  const staveGeo = makeTaperedTube([[0, L.footH + 0.015 * S, 0], [0, L.lidHingeY - 0.010 * S, 0]], [0.009 * S, 0.0105 * S], 6, 8);
  const staveXList = [-L.baseW * 0.34, -L.baseW * 0.14, L.baseW * 0.14, L.baseW * 0.34];
  for (const [szIdx, sz] of [-1, 1].entries()) {
    for (let xi = 0; xi < staveXList.length; xi++) {
      const st = makeMesh(`basket_stave_${sz > 0 ? 'f' : 'b'}_${xi + 1}`, staveGeo, matCaneTrim);
      st.position.set(staveXList[xi], 0, sz * (L.baseD * 0.50 + 0.003 * S));
      st.rotation.z = (rand() - 0.5) * 0.035;
      animGroup.add(st);
    }
  }
  for (const [sxIdx, sx] of [-1, 1].entries()) {
    for (const [zi, zOff] of [-L.baseD * 0.24, L.baseD * 0.24].entries()) {
      const st = makeMesh(`basket_stave_${sx > 0 ? 'l' : 'r'}_${zi + 1}`, staveGeo, matCaneTrim);
      st.position.set(sx * (L.baseW * 0.50 + 0.003 * S), 0, zOff);
      st.rotation.x = (rand() - 0.5) * 0.035;
      animGroup.add(st);
    }
  }
  staveGeo.dispose();

  // Chunky braided upper rim collar
  const rimPts = makePerimeterLoop(L.baseW * 0.505, L.baseD * 0.505, L.lidHingeY - 0.006 * S, 0.20);
  const rimGeo = makeTaperedTube(rimPts, L.rBraid, 32, 10, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('basket_rim_braid', rimGeo, matCaneTrim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Interior linen cloth liner + front/side folded linen drape accents
  const linerFloorGeo = makeRoundedBox(L.baseW - L.wallThick * 2.25, 0.022 * S, L.baseD - L.wallThick * 2.25, 0.009 * S, 1, 2.4);
  const linerFloor = markNamedPart(makeMesh('basket_linen_liner', linerFloorGeo, matLinen));
  linerFloor.position.set(0, L.footH + L.baseH * 0.22, 0);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  const drapeGeo = makeRoundedBox(L.baseW * 0.26, 0.046 * S, 0.016 * S, 0.007 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const drape = makeMesh(`basket_linen_drape_${sx > 0 ? 'l' : 'r'}`, drapeGeo, matLinen);
    drape.position.set(sx * L.baseW * 0.24, L.lidHingeY - 0.028 * S, L.baseD * 0.50 + 0.011 * S);
    drape.rotation.z = sx * -0.04;
    animGroup.add(drape);
  }
  drapeGeo.dispose();

  // Twin braided cane side ear handles with leather grip wraps (clear of lid sweep!)
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.baseW * 0.50 - 0.015 * S);
    const xApex = sx * (L.baseW * 0.50 + 0.072 * S);
    const yMid = L.footH + L.baseH * 0.72;
    const hPts = [
      [xBase, yMid - 0.010 * S, -0.095 * S],
      [xApex, yMid + 0.016 * S, -0.068 * S],
      [xApex + sx * 0.012 * S, yMid + 0.024 * S, 0],
      [xApex, yMid + 0.016 * S, 0.068 * S],
      [xBase, yMid - 0.010 * S, 0.095 * S]
    ];
    const hGeo = makeTaperedTube(hPts, [0.014 * S, 0.016 * S, 0.017 * S, 0.016 * S, 0.014 * S], 18, 10);
    const hMesh = markNamedPart(makeMesh(`basket_handle_${tag}`, hGeo, matCaneTrim));
    animGroup.add(hMesh);
    hGeo.dispose();

    const wrapPts = [
      [xApex + sx * 0.008 * S, yMid + 0.021 * S, -0.042 * S],
      [xApex + sx * 0.013 * S, yMid + 0.024 * S, 0],
      [xApex + sx * 0.008 * S, yMid + 0.021 * S, 0.042 * S]
    ];
    const wrapGeo = makeTaperedTube(wrapPts, 0.021 * S, 10, 10);
    const wrapMesh = makeMesh(`basket_handle_wrap_${tag}`, wrapGeo, matLeather);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sz of [-1, 1]) {
      const mountRivet = makeMesh(`basket_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      mountRivet.position.set(sx * (L.baseW * 0.50 + 0.008 * S), yMid - 0.008 * S, sz * 0.092 * S);
      animGroup.add(mountRivet);
    }
  }

  // Front leather clasp escutcheon + glowing artisan charm toggle (affordance + night accent)
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.042 * S], [0.046 * S, 0.042 * S], [0.036 * S, -0.048 * S], [0, -0.066 * S], [-0.036 * S, -0.048 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('basket_clasp_plate', claspPlateGeo, matLeather));
  claspPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.50 + 0.009 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const brassLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const brassLoop = makeMesh('basket_clasp_ring', brassLoopGeo, matBrass);
  brassLoop.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.50 + 0.022 * S);
  animGroup.add(brassLoop);
  brassLoopGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const charmMesh = markNamedPart(makeMesh('basket_clasp_charm', charmGeo, matGlow, false));
  charmMesh.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.50 + 0.026 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // Front artisan maker badge decal
  const matBadgeDecal = makeCanvasDecal('mat_basket_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4E8D1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4B26';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C6975B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#5E371B';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#8F5E32';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HANDWOVEN CANE', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('basket_front_badge', bodyMesh, matBadgeDecal, [0.18 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Optional cozy harvest & picnic contents tucked cleanly inside the hollow cavity
  if (L.hasContents) {
    const innerY = L.footH + L.baseH * 0.26;
    const innerHalfW = L.baseW * 0.5 - L.wallThick - 0.022 * S;
    const innerHalfD = L.baseD * 0.5 - L.wallThick - 0.022 * S;

    // Artisan sourdough loaf (left-rear)
    const breadGeo = makeSmoothBlob(Math.min(innerHalfW * 0.52, 0.11 * S), {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.88, seed: 11
    });
    const breadMesh = markNamedPart(makeMesh('basket_content_loaf', breadGeo, matBread));
    breadMesh.position.set(-innerHalfW * 0.36, innerY + 0.062 * S, -innerHalfD * 0.18);
    breadMesh.rotation.y = 0.22;
    animGroup.add(breadMesh);
    breadGeo.dispose();

    // Folded linen napkin roll (front-left)
    const rollGeo = makeRoundedBox(innerHalfW * 0.62, 0.064 * S, 0.078 * S, 0.024 * S, 2, 2.2);
    const rollMesh = makeMesh('basket_content_cloth_roll', rollGeo, matLinen);
    rollMesh.position.set(-innerHalfW * 0.28, innerY + 0.036 * S, innerHalfD * 0.44);
    rollMesh.rotation.y = -0.14;
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // Corked glass honey jar (right-rear) — watertight closed lathe
    const rJar = Math.min(innerHalfW * 0.26, 0.052 * S);
    const jarH = 0.125 * S;
    const jarGeo = makeLatheProfile([
      [0, 0],
      [rJar * 0.86, 0],
      [rJar, jarH * 0.14],
      [rJar * 0.98, jarH * 0.68],
      [rJar * 0.72, jarH * 0.82],
      [rJar * 0.76, jarH * 0.96],
      [rJar * 0.66, jarH],
      [0, jarH]
    ], 16);
    const jarMesh = markNamedPart(makeMesh('basket_content_honey_jar', jarGeo, matGlass, false));
    jarMesh.position.set(innerHalfW * 0.44, innerY + 0.008 * S, -innerHalfD * 0.22);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const honeyGeo = makeLatheProfile([
      [0, 0],
      [rJar * 0.76, 0],
      [rJar * 0.84, jarH * 0.16],
      [rJar * 0.82, jarH * 0.64],
      [0, jarH * 0.66]
    ], 14);
    const honeyMesh = makeMesh('basket_content_honey_core', honeyGeo, matBread);
    honeyMesh.position.set(innerHalfW * 0.44, innerY + 0.014 * S, -innerHalfD * 0.22);
    animGroup.add(honeyMesh);
    honeyGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0],
      [rJar * 0.56, 0],
      [rJar * 0.62, 0.028 * S],
      [0, 0.028 * S]
    ], 12);
    const corkMesh = makeMesh('basket_content_jar_cork', corkGeo, matLeather);
    corkMesh.position.set(innerHalfW * 0.44, innerY + jarH + 0.002 * S, -innerHalfD * 0.22);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    // 3 chunky vinyl orchard apples (right-front cluster, sum-of-radii spaced)
    const rFruit = Math.min(innerHalfW * 0.21, 0.044 * S);
    const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 23 });
    const stemGeo = makeTaperedTube([[0, 0, 0], [0.006 * S, 0.020 * S, 0.004 * S]], [0.0038 * S, 0.0024 * S], 5, 6);
    const leafGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.4, scaleY: 0.25, scaleZ: 0.75, seed: 3 });
    const fruitOffsets = [
      [innerHalfW * 0.14, 0, innerHalfD * 0.36],
      [innerHalfW * 0.52, 0, innerHalfD * 0.32],
      [innerHalfW * 0.32, rFruit * 1.45, innerHalfD * 0.20]
    ];
    for (let fi = 0; fi < fruitOffsets.length; fi++) {
      const [fx, fy, fz] = fruitOffsets[fi];
      const fMesh = makeMesh(`basket_content_apple_${fi + 1}`, fruitGeo, matFruit);
      fMesh.position.set(fx, innerY + rFruit * 0.92 + fy, fz);
      fMesh.rotation.set((rand() - 0.5) * 0.2, fi * 1.1, (rand() - 0.5) * 0.2);
      animGroup.add(fMesh);

      const sMesh = makeMesh(`basket_content_apple_stem_${fi + 1}`, stemGeo, matCaneTrim);
      sMesh.position.set(fx, innerY + rFruit * 1.65 + fy, fz);
      animGroup.add(sMesh);

      const lMesh = makeMesh(`basket_content_apple_leaf_${fi + 1}`, leafGeo, matLeaf);
      lMesh.position.set(fx + 0.012 * S, innerY + rFruit * 1.72 + fy, fz + 0.006 * S);
      lMesh.rotation.set(0.25, fi * 0.9, -0.3);
      animGroup.add(lMesh);
    }
    fruitGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();
  }

  // Zeroed rear-hinged lid pivot (opens upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hollow vaulted woven cane lid (prevents interior loot clipping)
  const lidGeo = makeVaultedChestBox(L.baseW * 1.02, L.baseW * 0.97, L.lidH, L.baseD * 1.02, L.baseD * 0.97, L.archH, {
    hollow: true,
    wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('basket_lid', lidGeo, matCane));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.49);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid perimeter braided trim
  const lidRimPts = makePerimeterLoop(L.baseW * 0.51, L.baseD * 0.51, 0.010 * S, 0.20).map(([x, y, z]) => [x, y, z + L.baseD * 0.49]);
  const lidRimGeo = makeTaperedTube(lidRimPts, L.rBraid * 0.92, 30, 10, { closed: true, profile: 'round' });
  const lidRimMesh = makeMesh('basket_lid_rim_braid', lidRimGeo, matCaneTrim);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  // Twin leather cross-straps arching over the lid + rear leather hinges + front buckles
  const strapXPositions = [-L.baseW * 0.26, L.baseW * 0.26];
  for (let si = 0; si < strapXPositions.length; si++) {
    const sx = strapXPositions[si];
    const sTag = si === 0 ? 'l' : 'r';
    const strapPts = [
      [sx, 0.008 * S, -0.010 * S],
      [sx, L.lidH + L.archH * 0.55 + 0.008 * S, L.baseD * 0.14],
      [sx, L.lidH + L.archH + 0.008 * S, L.baseD * 0.49],
      [sx, L.lidH + L.archH * 0.55 + 0.008 * S, L.baseD * 0.84],
      [sx, 0.008 * S, L.baseD * 0.99]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.017 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
    const strapMesh = makeMesh(`basket_lid_strap_${sTag}`, strapGeo, matLeather);
    lidOffset.add(strapMesh);
    strapGeo.dispose();

    // Rear hinge knuckle & brass rivets (back_34 detail)
    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const hingeMesh = makeMesh(`basket_rear_hinge_${sTag}`, hingeGeo, matLeather);
    hingeMesh.position.set(sx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(hingeMesh);
    hingeGeo.dispose();

    const rearRivet = makeMesh(`basket_rear_rivet_${sTag}`, rivetGeo, matBrass);
    rearRivet.position.set(sx, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.022 * S);
    animGroup.add(rearRivet);

    // Front brass strap buckle on lid
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const buckleMesh = makeMesh(`basket_lid_buckle_${sTag}`, buckleGeo, matBrass);
    buckleMesh.position.set(sx, 0.022 * S, L.baseD * 0.99 + 0.008 * S);
    lidOffset.add(buckleMesh);
    buckleGeo.dispose();
  }

  // Front lid clasp tongue (mates above front brass ring)
  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.062 * S, 0.014 * S, 0.006 * S, 1, 2.6));
  const tongueMesh = makeMesh('basket_lid_clasp_tongue', tongueGeo, matLeather);
  tongueMesh.position.set(0, -0.004 * S, L.baseD * 0.99 + 0.014 * S);
  lidOffset.add(tongueMesh);
  tongueGeo.dispose();

  // Low-profile top woven lid pull handle (top_down silhouette focal point)
  const topHandleY = L.lidH + L.archH;
  const topHandlePts = [
    [-0.105 * S, topHandleY - 0.010 * S, L.baseD * 0.49],
    [-0.072 * S, topHandleY + 0.034 * S, L.baseD * 0.49],
    [0, topHandleY + 0.044 * S, L.baseD * 0.49],
    [0.072 * S, topHandleY + 0.034 * S, L.baseD * 0.49],
    [0.105 * S, topHandleY - 0.010 * S, L.baseD * 0.49]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, [0.012 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.012 * S], 14, 8);
  const topHandleMesh = markNamedPart(makeMesh('basket_lid_top_handle', topHandleGeo, matCaneTrim));
  lidOffset.add(topHandleMesh);
  topHandleGeo.dispose();

  for (const sx of [-1, 1]) {
    const capRivet = makeMesh(`basket_lid_handle_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    capRivet.position.set(sx * 0.105 * S, topHandleY + 0.004 * S, L.baseD * 0.49);
    lidOffset.add(capRivet);
  }
  rivetGeo.dispose();

  // Standard sockets & collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.044 * S, L.baseD * 0.49], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cane_basket_body',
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