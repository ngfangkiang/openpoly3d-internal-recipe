// Asset: copper_saucepan | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hammered copper saucepan with tin lining, riveted walnut-grip handle, optional helper loop & simmering broth, and hinged domed lid.
export const meta = {
  id: 'copper_saucepan',
  name: 'Artisan Copper Saucepan',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cookware', 'copper', 'saucepan', 'culinary', 'crafting', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside saucepan cavity for simmering ingredients, ladles, or steam VFX',
    top_stack: 'Top center of closed lid for stacking trivets, spice jars, or small props',
    slot_1: 'Distal handle hanging eyelet for pot-rack hook attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_copper',
      options: ['burnished_copper', 'antique_patina', 'rose_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasSimmeringBroth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHelperHandle: {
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
      label: 'Burnished Copper Saucepan',
      values: { colorway: 'burnished_copper', accentColor: '', panDiameter: 0.36, hasSimmeringBroth: true, hasHelperHandle: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Petite Butter Warmer',
      values: { colorway: 'rose_brass', accentColor: '', panDiameter: 0.28, hasSimmeringBroth: false, hasHelperHandle: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Chef Stockpan',
      values: { colorway: 'burnished_copper', accentColor: '', panDiameter: 0.48, hasSimmeringBroth: true, hasHelperHandle: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Hearth Simmer Night',
      values: { colorway: 'antique_patina', accentColor: '#FF9E2C', panDiameter: 0.38, hasSimmeringBroth: true, hasHelperHandle: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Empty Saucier',
      values: { colorway: 'antique_patina', accentColor: '#E86A33', panDiameter: 0.42, hasSimmeringBroth: false, hasHelperHandle: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_soup_ladle',
    'cast_iron_skillet',
    'herb_spice_rack',
    'stone_hearth_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_copper', 'antique_patina', 'rose_brass'], 'burnished_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panDiameter = clamp(options.panDiameter, 0.28, 0.48, 0.36);
  const hasSimmeringBroth = options.hasSimmeringBroth !== undefined ? Boolean(options.hasSimmeringBroth) : true;
  const hasHelperHandle = options.hasHelperHandle !== undefined ? Boolean(options.hasHelperHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, panDiameter, hasSimmeringBroth, hasHelperHandle, openAmount, nightMode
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
    burnished_copper: {
      copper: '#C96D42',
      tin: '#C6CDD4',
      brass: '#D8A64A',
      iron: '#3A3F47',
      wood: '#6B4226',
      broth: '#E68A2E',
      herb: '#438A4B',
      veggie: '#D95A2B'
    },
    antique_patina: {
      copper: '#9E5A3C',
      tin: '#B3BAC2',
      brass: '#B8934A',
      iron: '#30363E',
      wood: '#4E301B',
      broth: '#D97B29',
      herb: '#3B7844',
      veggie: '#C74B24'
    },
    rose_brass: {
      copper: '#D9866A',
      tin: '#D0D6DC',
      brass: '#E2B85C',
      iron: '#454B54',
      wood: '#7C5032',
      broth: '#F09B38',
      herb: '#4F9954',
      veggie: '#E36634'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_copper;
  const brothHex = resolveHex(accentColor, pal.broth);

  const S = panDiameter / 0.36;
  const rBelly = panDiameter * 0.50;
  const rBase = rBelly * 0.85;
  const rRim = rBelly * 1.04;
  const rInner = rBelly * 0.88;
  const baseH = 0.022 * S;
  const potH = panDiameter * 0.54;
  const rimY = baseH + potH;
  const floorY = baseH + 0.024 * S;
  const brothY = floorY + (rimY - floorY) * 0.66;
  const handleY = baseH + potH * 0.72;
  const rWallHandle = rBase + (rBelly - rBase) * 0.86;
  const handleTilt = 0.25;
  const shankLen = 0.095 * S;
  const gripLen = 0.205 * S;
  const lidDomeH = 0.072 * S;
  const lidArchH = 0.052 * S;

  const L = strictLayout({
    S, panDiameter, rBelly, rBase, rRim, rInner,
    baseH, potH, rimY, floorY, brothY,
    handleY, rWallHandle, handleTilt, shankLen, gripLen,
    lidDomeH, lidArchH
  });

  const matCopper = makeMat('mat_copper_body', 'primary_surface', {
    color: pal.copper,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.16,
    weathering: roleProfile.weatheringPreset
  });
  const matTin = makeMat('mat_tin_lining', 'secondary_trim', {
    color: pal.tin,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.10
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.56,
    metalness: 0.46,
    hdrMetalness: 0.76,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.24
  });
  const matWood = makeMat('mat_walnut_grip', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.22
  });
  const matBroth = makeMat('mat_simmer_core', 'emissive_core', {
    color: brothHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: brothHex,
    emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: brothHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: brothHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matHerb = makeMat('mat_herb_accent', 'cloth_accent', {
    color: pal.herb,
    roughness: 0.72,
    metalness: 0.02
  });
  const matVeggie = makeMat('mat_veggie_accent', 'organic_skin', {
    color: pal.veggie,
    roughness: 0.48,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
    const bHex = rHex(applied.accentColor, p.broth);
    if (matByName.mat_copper_body) matByName.mat_copper_body.color.set(p.copper);
    if (matByName.mat_tin_lining) matByName.mat_tin_lining.color.set(p.tin);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_walnut_grip) matByName.mat_walnut_grip.color.set(p.wood);
    if (matByName.mat_herb_accent) matByName.mat_herb_accent.color.set(p.herb);
    if (matByName.mat_veggie_accent) matByName.mat_veggie_accent.color.set(p.veggie);
    if (matByName.mat_simmer_core) {
      matByName.mat_simmer_core.color.set(bHex);
      setDayEmissive(matByName.mat_simmer_core, bHex, 0.12);
      setNightEmissive(matByName.mat_simmer_core, bHex, 1.15);
    }
  });

  const radSeg = lodSeg(32, 16);

  const diffuserGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 0.98, L.baseH * 0.35],
    [L.rBase * 0.96, L.baseH * 0.85],
    [L.rBase * 0.90, L.baseH + 0.008 * S],
    [0, L.baseH + 0.008 * S]
  ], radSeg);
  const diffuserMesh = markNamedPart(makeMesh('saucepan_base_diffuser', diffuserGeo, matIron));
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  const bodyOuterGeo = makeLatheProfile([
    [0, L.baseH * 0.65],
    [L.rBase * 0.96, L.baseH * 0.65],
    [L.rBase * 1.02, L.baseH + L.potH * 0.08],
    [L.rBelly * 0.97, L.baseH + L.potH * 0.36],
    [L.rBelly, L.baseH + L.potH * 0.68],
    [L.rBelly * 1.01, L.rimY - 0.022 * S],
    [L.rRim, L.rimY - 0.006 * S],
    [L.rRim * 0.99, L.rimY],
    [L.rInner + 0.010 * S, L.rimY],
    [L.rInner + 0.008 * S, L.rimY - 0.012 * S],
    [L.rInner + 0.008 * S, L.floorY - 0.008 * S],
    [0, L.floorY - 0.008 * S]
  ], radSeg);
  const bodyMesh = markNamedPart(makeMesh('saucepan_body', bodyOuterGeo, matCopper));
  animGroup.add(bodyMesh);
  bodyOuterGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, L.floorY],
    [L.rInner * 0.92, L.floorY],
    [L.rInner, L.floorY + 0.016 * S],
    [L.rInner, L.rimY - 0.010 * S],
    [L.rInner - 0.005 * S, L.rimY - 0.010 * S],
    [L.rInner - 0.006 * S, L.floorY + 0.018 * S],
    [L.rInner * 0.88, L.floorY + 0.004 * S],
    [0, L.floorY + 0.004 * S]
  ], radSeg);
  const linerMesh = markNamedPart(makeMesh('saucepan_tin_liner', linerGeo, matTin));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const girthRingGeo = new THREE.TorusGeometry(L.rBelly * 0.995, 0.0065 * S, 8, radSeg);
  const girthRing = markNamedPart(makeMesh('saucepan_girth_band', girthRingGeo, matBrass));
  girthRing.rotation.x = Math.PI * 0.5;
  girthRing.position.set(0, L.baseH + L.potH * 0.24, 0);
  animGroup.add(girthRing);
  girthRingGeo.dispose();

  const emberRingGeo = new THREE.TorusGeometry(L.rBase * 0.975, 0.005 * S, 8, radSeg);
  const emberRing = makeMesh('saucepan_hearth_ring', emberRingGeo, matBroth, false);
  emberRing.rotation.x = Math.PI * 0.5;
  emberRing.position.set(0, L.baseH * 0.72, 0);
  animGroup.add(emberRing);
  emberRingGeo.dispose();

  const badgeW = 0.072 * S;
  const badgeH = 0.044 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.012 * S, 0.005 * S, 2, 2.4));
  const frontBadge = markNamedPart(makeMesh('saucepan_maker_badge', badgeGeo, matBrass));
  frontBadge.position.set(0, L.baseH + L.potH * 0.54, L.rBelly - 0.003 * S);
  animGroup.add(frontBadge);
  badgeGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_maker_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D38E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CUIVRE', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('1894', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('saucepan_maker_decal', frontBadge, matMakerDecal, [badgeW * 0.82, badgeH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.026 * S],
    [0.036 * S, 0.026 * S],
    [0.044 * S, 0.0],
    [0.028 * S, -0.028 * S],
    [-0.028 * S, -0.028 * S],
    [-0.044 * S, 0.0]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const mainFlange = markNamedPart(makeMesh('handle_flange_plate', flangeGeo, matBrass));
  mainFlange.position.set(L.rWallHandle + 0.002 * S, L.handleY, 0);
  animGroup.add(mainFlange);

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const innerRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [ri, rz, ry] of [[1, -0.020, 0.008], [2, 0.020, 0.008], [3, 0.0, -0.012]]) {
    const outerRivet = makeMesh(`handle_rivet_${ri}`, rivetGeo, matBrass);
    outerRivet.position.set(L.rWallHandle + 0.011 * S, L.handleY + ry * S, rz * S);
    animGroup.add(outerRivet);

    const innerRivet = makeMesh(`handle_inner_rivet_${ri}`, innerRivetGeo, matCopper);
    innerRivet.position.set(L.rInner - 0.004 * S, L.handleY + ry * S, rz * S);
    animGroup.add(innerRivet);
  }

  const cosT = Math.cos(L.handleTilt);
  const sinT = Math.sin(L.handleTilt);
  const shankGeo = makeTaperedTube([
    [L.rWallHandle - 0.004 * S, L.handleY, 0],
    [L.rWallHandle + L.shankLen * 0.45 * cosT, L.handleY + L.shankLen * 0.45 * sinT + 0.008 * S, 0],
    [L.rWallHandle + L.shankLen * cosT, L.handleY + L.shankLen * sinT, 0]
  ], [0.016 * S, 0.013 * S, 0.014 * S], 12, 10, {
    profile: 'strap',
    aspect: 0.55,
    normalHint: [0, 1, 0]
  });
  const shankMesh = markNamedPart(makeMesh('handle_neck_arm', shankGeo, matIron));
  animGroup.add(shankMesh);
  shankGeo.dispose();

  const handleGripGroup = makeGroup('handle_grip_assembly');
  handleGripGroup.position.set(
    L.rWallHandle + (L.shankLen - 0.008 * S) * cosT,
    L.handleY + (L.shankLen - 0.008 * S) * sinT,
    0
  );
  handleGripGroup.rotation.z = -Math.PI * 0.5 + L.handleTilt;
  animGroup.add(handleGripGroup);

  const ferruleFrontGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.018 * S, 0.012 * S],
    [0.017 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const ferruleFront = makeMesh('handle_ferrule_front', ferruleFrontGeo, matBrass);
  handleGripGroup.add(ferruleFront);
  ferruleFrontGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0.022 * S],
    [0.016 * S, 0.022 * S],
    [0.020 * S, 0.022 * S + L.gripLen * 0.25],
    [0.022 * S, 0.022 * S + L.gripLen * 0.58],
    [0.019 * S, 0.022 * S + L.gripLen * 0.88],
    [0.015 * S, 0.022 * S + L.gripLen],
    [0, 0.022 * S + L.gripLen]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('handle_walnut_grip', gripGeo, matWood));
  handleGripGroup.add(gripMesh);
  gripGeo.dispose();

  const endCapY = 0.022 * S + L.gripLen - 0.005 * S;
  const ferruleRearGeo = makeLatheProfile([
    [0, endCapY],
    [0.016 * S, endCapY],
    [0.017 * S, endCapY + 0.016 * S],
    [0.012 * S, endCapY + 0.026 * S],
    [0, endCapY + 0.028 * S]
  ], 14);
  const ferruleRear = makeMesh('handle_ferrule_rear', ferruleRearGeo, matBrass);
  handleGripGroup.add(ferruleRear);
  ferruleRearGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  const hangLoop = markNamedPart(makeMesh('handle_hang_eyelet', hangLoopGeo, matBrass));
  hangLoop.position.set(0, endCapY + 0.036 * S, 0);
  handleGripGroup.add(hangLoop);
  hangLoopGeo.dispose();

  if (hasHelperHandle) {
    const helperFlange = markNamedPart(makeMesh('helper_flange_plate', flangeGeo, matBrass));
    helperFlange.position.set(-L.rWallHandle - 0.002 * S, L.handleY, 0);
    animGroup.add(helperFlange);

    for (const [hi, hz] of [[1, -0.020], [2, 0.020]]) {
      const hRivet = makeMesh(`helper_rivet_${hi}`, rivetGeo, matBrass);
      hRivet.position.set(-L.rWallHandle - 0.011 * S, L.handleY + 0.004 * S, hz * S);
      animGroup.add(hRivet);
    }

    const helperLoopGeo = makeTaperedTube([
      [-L.rWallHandle + 0.006 * S, L.handleY - 0.002 * S, -0.024 * S],
      [-L.rWallHandle - 0.036 * S, L.handleY + 0.010 * S, -0.032 * S],
      [-L.rWallHandle - 0.056 * S, L.handleY + 0.018 * S, 0],
      [-L.rWallHandle - 0.036 * S, L.handleY + 0.010 * S, 0.032 * S],
      [-L.rWallHandle + 0.006 * S, L.handleY - 0.002 * S, 0.024 * S]
    ], 0.009 * S, 16, 10);
    const helperLoop = markNamedPart(makeMesh('helper_loop_handle', helperLoopGeo, matIron));
    animGroup.add(helperLoop);
    helperLoopGeo.dispose();
  }
  flangeGeo.dispose();
  rivetGeo.dispose();
  innerRivetGeo.dispose();

  if (hasSimmeringBroth) {
    const brothGeo = makeLatheProfile([
      [0, L.brothY - 0.012 * S],
      [L.rInner * 0.97, L.brothY - 0.012 * S],
      [L.rInner * 0.97, L.brothY],
      [L.rInner * 0.60, L.brothY + 0.006 * S],
      [0, L.brothY + 0.008 * S]
    ], radSeg);
    const brothMesh = markNamedPart(makeMesh('simmer_broth_surface', brothGeo, matBroth, false));
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleY: 0.65, seed: 11 });
    for (const [bi, bx, bz, bs] of [[1, -0.045, 0.035, 1.0], [2, 0.052, -0.028, 0.85], [3, -0.012, -0.055, 0.72], [4, 0.024, 0.048, 0.90]]) {
      const bubble = makeMesh(`simmer_bubble_${bi}`, bubbleGeo, matBroth, false);
      bubble.position.set(bx * S, L.brothY + 0.004 * S, bz * S);
      bubble.scale.setScalar(bs);
      animGroup.add(bubble);
    }
    bubbleGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0.020 * S],
      [0.011 * S, 0.006 * S],
      [0.009 * S, -0.012 * S],
      [0, -0.020 * S],
      [-0.009 * S, -0.012 * S],
      [-0.011 * S, 0.006 * S]
    ], 0.004 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 });
    for (const [li, lx, lz, lyaw] of [[1, -0.022, 0.012, 0.5], [2, 0.030, -0.015, 2.1], [3, -0.005, -0.032, -1.1]]) {
      const leaf = makeMesh(`simmer_herb_${li}`, leafGeo, matHerb);
      leaf.position.set(lx * S, L.brothY + 0.007 * S, lz * S);
      leaf.rotation.set((rand() - 0.5) * 0.08, lyaw, (rand() - 0.5) * 0.08);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const vegGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.4);
    for (const [vi, vx, vz] of [[1, 0.042, 0.022], [2, -0.052, -0.016], [3, 0.008, 0.054]]) {
      const veg = makeMesh(`simmer_veggie_${vi}`, vegGeo, matVeggie);
      veg.position.set(vx * S, L.brothY + 0.004 * S, vz * S);
      veg.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(veg);
    }
    vegGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.068 * S, 10);
  const hingePin = markNamedPart(makeMesh('lid_hinge_knuckle', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  lidPivot.add(hingePin);
  hingePinGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.010 * S],
    [L.rInner * 0.72, L.lidDomeH * 0.72],
    [L.rInner * 0.96, 0.004 * S],
    [L.rInner * 0.96, -0.012 * S],
    [L.rRim * 0.99, -0.004 * S],
    [L.rRim * 1.02, 0.006 * S],
    [L.rBelly * 0.92, L.lidDomeH * 0.34],
    [L.rBelly * 0.56, L.lidDomeH * 0.84],
    [L.rBelly * 0.22, L.lidDomeH],
    [0, L.lidDomeH]
  ], radSeg);
  const lidMesh = markNamedPart(makeMesh('saucepan_lid_dome', lidDomeGeo, matCopper));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidDomeGeo.dispose();

  const lidBeadGeo = new THREE.TorusGeometry(L.rRim * 1.01, 0.0055 * S, 8, radSeg);
  const lidBead = makeMesh('lid_rim_bead', lidBeadGeo, matBrass);
  lidBead.rotation.x = Math.PI * 0.5;
  lidBead.position.set(0, 0.004 * S, L.rRim);
  lidOffset.add(lidBead);
  lidBeadGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.008 * S],
    [0.008 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const ventCollar = markNamedPart(makeMesh('lid_steam_vent', ventGeo, matBrass));
  ventCollar.position.set(L.rBelly * 0.44, L.lidDomeH * 0.58, L.rRim + L.rBelly * 0.26);
  ventCollar.rotation.set(0.18, 0, -0.32);
  lidOffset.add(ventCollar);
  ventGeo.dispose();

  const lidArchGeo = makeTaperedTube([
    [-0.068 * S, L.lidDomeH * 0.86, L.rRim],
    [-0.056 * S, L.lidDomeH + L.lidArchH * 0.78, L.rRim],
    [0, L.lidDomeH + L.lidArchH, L.rRim],
    [0.056 * S, L.lidDomeH + L.lidArchH * 0.78, L.rRim],
    [0.068 * S, L.lidDomeH * 0.86, L.rRim]
  ], [0.009 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 10);
  const lidArch = markNamedPart(makeMesh('lid_bridge_handle', lidArchGeo, matBrass));
  lidOffset.add(lidArch);
  lidArchGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 12);
  for (const [si, sx] of [['l', 1], ['r', -1]]) {
    const boss = makeMesh(`lid_handle_boss_${si}`, bossGeo, matIron);
    boss.position.set(sx * 0.068 * S, L.lidDomeH * 0.82, L.rRim);
    boss.rotation.z = -sx * 0.24;
    lidOffset.add(boss);
  }
  bossGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.brothY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.lidArchH + 0.010 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', handleGripGroup, [0, endCapY + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_saucepan_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_saucepan_lid',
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