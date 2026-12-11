// Asset: table_steak_knife | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized artisan bistro table steak knife with full-tang riveted handle, forged bolster, serrated blade, and optional tabletop knife rest.
export const meta = {
  id: 'table_steak_knife',
  name: 'Table Steak Knife',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_cutlery', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['cutlery', 'steak_knife', 'dining', 'tableware', 'food', 'kitchen', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the table steak knife'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_bistro',
      options: ['walnut_bistro', 'obsidian_chef', 'ivory_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.21,
      min: 0.16,
      max: 0.27,
      step: 0.01
    },
    hasKnifeRest: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSerrationAndBolster: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Bistro Steak Knife',
      values: { colorway: 'walnut_bistro', accentColor: '', bladeLength: 0.21, hasKnifeRest: true, hasSerrationAndBolster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Paring Steak Knife',
      values: { colorway: 'obsidian_chef', accentColor: '', bladeLength: 0.16, hasKnifeRest: false, hasSerrationAndBolster: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ivory Carving Steak Knife',
      values: { colorway: 'ivory_brass', accentColor: '', bladeLength: 0.27, hasKnifeRest: true, hasSerrationAndBolster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Bistro Steak Knife',
      values: { colorway: 'walnut_bistro', accentColor: '#FF9E2C', bladeLength: 0.22, hasKnifeRest: true, hasSerrationAndBolster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Chef Bolster Knife (No Rest)',
      values: { colorway: 'obsidian_chef', accentColor: '#D4A24C', bladeLength: 0.24, hasKnifeRest: false, hasSerrationAndBolster: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dining_dinner_fork',
    'ceramic_steak_plate',
    'grilled_ribeye_steak',
    'crystal_wine_goblet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_bistro', 'obsidian_chef', 'ivory_brass'], 'walnut_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.16, 0.27, 0.21);
  const hasKnifeRest = options.hasKnifeRest !== undefined ? Boolean(options.hasKnifeRest) : true;
  const hasSerrationAndBolster = options.hasSerrationAndBolster !== undefined ? Boolean(options.hasSerrationAndBolster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasKnifeRest, hasSerrationAndBolster, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    walnut_bistro: {
      blade: '#C5D0DC',
      bolster: '#8D99A8',
      handle: '#6E4726',
      brass: '#D4A24C',
      linen: '#EFE6D5',
      rest: '#525964',
      emblem: '#FF9E2C'
    },
    obsidian_chef: {
      blade: '#B8C4D0',
      bolster: '#3A414A',
      handle: '#2B3038',
      brass: '#C9A255',
      linen: '#D8DDE3',
      rest: '#3E4550',
      emblem: '#00E5FF'
    },
    ivory_brass: {
      blade: '#D2DCE6',
      bolster: '#A2AEBC',
      handle: '#F2E8D5',
      brass: '#E2B44F',
      linen: '#C93B4B',
      rest: '#7A5434',
      emblem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_bistro;
  const emblemHex = resolveHex(accentColor, pal.emblem);

  const bladeLen = bladeLength * S;
  const handleLen = 0.155 * S;
  const bolsterLen = hasSerrationAndBolster ? 0.022 * S : 0.010 * S;
  const handleH = 0.038 * S;
  const bladeH = 0.036 * S;
  const tangThick = 0.007 * S;
  const scaleThick = 0.011 * S;
  const handleTotalThick = tangThick + scaleThick * 2 - 0.002 * S;
  const bladeThick = 0.0055 * S;
  const padH = hasKnifeRest ? 0.014 * S : 0;
  const knifeY = padH + handleH * 0.5 - (hasKnifeRest ? 0.002 * S : 0);
  const totalLen = handleLen + bolsterLen + bladeLen;
  const centerShiftX = (handleLen - bladeLen) * 0.25;
  const bolsterX = centerShiftX;
  const bladeStartX = bolsterX + bolsterLen * 0.42;
  const restX = bolsterX + bolsterLen * 0.65;
  const rRivet = 0.0052 * S;
  const rRestFoot = 0.012 * S;
  const rRestBar = 0.0075 * S;
  const rPommelInlay = 0.0085 * S;

  const L = strictLayout({
    S,
    bladeLen,
    handleLen,
    bolsterLen,
    handleH,
    bladeH,
    tangThick,
    scaleThick,
    handleTotalThick,
    bladeThick,
    padH,
    knifeY,
    totalLen,
    bolsterX,
    bladeStartX,
    restX,
    rRivet,
    rRestFoot,
    rRestBar,
    rPommelInlay
  });

  const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
    color: pal.blade,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBolster = makeMat('mat_knife_bolster', 'secondary_trim', {
    color: pal.bolster,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
    color: pal.handle,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLinen = makeMat('mat_table_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matRest = makeMat('mat_knife_rest', 'stone_mineral', {
    color: pal.rest,
    roughness: 0.76,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matEmblem = makeMat('mat_knife_emblem', 'emissive_core', {
    color: emblemHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: emblemHex,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: emblemHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: emblemHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_bistro;
    const eHex = rHex(applied.accentColor, p.emblem);
    if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
    if (matByName.mat_knife_bolster) matByName.mat_knife_bolster.color.set(p.bolster);
    if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
    if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
    if (matByName.mat_table_linen) matByName.mat_table_linen.color.set(p.linen);
    if (matByName.mat_knife_rest) matByName.mat_knife_rest.color.set(p.rest);
    if (matByName.mat_knife_emblem) {
      matByName.mat_knife_emblem.color.set(eHex);
      setDayEmissive(matByName.mat_knife_emblem, eHex, 0.12);
      setNightEmissive(matByName.mat_knife_emblem, eHex, 1.25);
    }
  });

  // 1. Full-tang steel core running through the handle into the ricasso
  const tangPts = [
    [-L.handleLen + 0.003 * S, -L.handleH * 0.40],
    [-L.handleLen * 0.50, -L.handleH * 0.36],
    [0.012 * S, -L.handleH * 0.36],
    [0.012 * S, L.handleH * 0.38],
    [-L.handleLen * 0.46, L.handleH * 0.46],
    [-L.handleLen + 0.003 * S, L.handleH * 0.34]
  ];
  const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangPts, L.tangThick, 0.0018 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const tangMesh = markNamedPart(makeMesh('knife_full_tang', tangGeo, matBolster));
  tangMesh.position.set(L.bolsterX, L.knifeY, 0);
  animGroup.add(tangMesh);
  tangGeo.dispose();

  // 2. Sculpted ergonomic handle scales (front +Z and back -Z)
  const scalePts = [
    [-L.handleLen * 0.04, L.handleH * 0.36],
    [-L.handleLen * 0.46, L.handleH * 0.48],
    [-L.handleLen * 0.92, L.handleH * 0.36],
    [-L.handleLen, L.handleH * 0.04],
    [-L.handleLen * 0.90, -L.handleH * 0.48],
    [-L.handleLen * 0.48, -L.handleH * 0.38],
    [-L.handleLen * 0.14, -L.handleH * 0.34],
    [-L.handleLen * 0.04, -L.handleH * 0.38]
  ];
  const scaleGeo = makeBeveledExtrude(scalePts, L.scaleThick, 0.0036 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const scaleMesh = markNamedPart(makeMesh(`knife_handle_scale_${tag}`, scaleGeo, matHandle));
    scaleMesh.position.set(L.bolsterX, L.knifeY, sz * (L.tangThick * 0.5 + L.scaleThick * 0.5 - 0.0012 * S));
    animGroup.add(scaleMesh);
  }
  scaleGeo.dispose();

  // 3. Chunky brass through-rivets (front & back domed caps)
  const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRivet, 0],
    [L.rRivet * 0.92, 0.0024 * S],
    [L.rRivet * 0.50, 0.0040 * S],
    [0, 0.0044 * S]
  ], 12));
  const rivetFracs = [0.22, 0.52, 0.80];
  for (let i = 0; i < rivetFracs.length; i++) {
    const rx = L.bolsterX - L.handleLen * rivetFracs[i];
    const ry = L.knifeY + (i === 1 ? 0.002 * S : 0);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const riv = makeMesh(`knife_rivet_${i + 1}_${tag}`, rivetGeo, matBrass);
      riv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      riv.position.set(rx, ry, sz * (L.handleTotalThick * 0.5 - 0.0008 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 4. Finger heel guard & glowing/brass pommel maker's medallion
  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.handleH * 0.92, L.handleTotalThick + 0.003 * S, 0.004 * S, 2, 2.3));
  const heelMesh = makeMesh('knife_heel_guard', heelGeo, matBolster);
  heelMesh.position.set(L.bolsterX - 0.002 * S, L.knifeY - 0.002 * S, 0);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const pommelInlayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPommelInlay, 0],
    [L.rPommelInlay * 0.88, 0.0032 * S],
    [0, 0.0046 * S]
  ], 12));
  const pommelInlay = markNamedPart(makeMesh('knife_pommel_medallion', pommelInlayGeo, matEmblem, false));
  pommelInlay.rotation.z = Math.PI * 0.5;
  pommelInlay.position.set(L.bolsterX - L.handleLen - 0.001 * S, L.knifeY + 0.001 * S, 0);
  animGroup.add(pommelInlay);
  pommelInlayGeo.dispose();

  // 5. Primary upswept steak knife blade
  const bladePts = [
    [0, -L.bladeH * 0.42],
    [L.bladeLen * 0.56, -L.bladeH * 0.38],
    [L.bladeLen * 0.84, -L.bladeH * 0.14],
    [L.bladeLen, L.bladeH * 0.36],
    [L.bladeLen * 0.50, L.bladeH * 0.46],
    [0, L.bladeH * 0.46]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.0016 * S, {
    axis: 'z',
    cornerRadius: 0.003 * S,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
  bladeMesh.position.set(L.bladeStartX, L.knifeY, 0);
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  // 6. Sculpted spine ridge & gleaming cutting edge bevel strip
  const spinePts = [
    [L.bladeStartX + 0.002 * S, L.knifeY + L.bladeH * 0.44, 0],
    [L.bladeStartX + L.bladeLen * 0.50, L.knifeY + L.bladeH * 0.44, 0],
    [L.bladeStartX + L.bladeLen * 0.96, L.knifeY + L.bladeH * 0.36, 0]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.0036 * S, 0.0032 * S, 0.0016 * S], 12, 8, { profile: 'd_trim' });
  animGroup.add(makeMesh('knife_blade_spine', spineGeo, matBolster));
  spineGeo.dispose();

  const edgePts = [
    [L.bladeStartX + 0.006 * S, L.knifeY - L.bladeH * 0.42, 0],
    [L.bladeStartX + L.bladeLen * 0.56, L.knifeY - L.bladeH * 0.38, 0],
    [L.bladeStartX + L.bladeLen * 0.84, L.knifeY - L.bladeH * 0.14, 0],
    [L.bladeStartX + L.bladeLen * 0.99, L.knifeY + L.bladeH * 0.34, 0]
  ];
  const edgeGeo = makeTaperedTube(edgePts, [0.0024 * S, 0.0022 * S, 0.0018 * S, 0.0010 * S], 16, 6, { profile: 'blade_lock' });
  animGroup.add(makeMesh('knife_cutting_bevel', edgeGeo, matBlade));
  edgeGeo.dispose();

  // 7. Recessed-style upper blade fuller accent (front & back)
  const fullerGeo = makeRoundedBox(L.bladeLen * 0.48, 0.0046 * S, 0.0016 * S, 0.0008 * S, 1, 2.2);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const fuller = makeMesh(`knife_blade_fuller_${tag}`, fullerGeo, matBolster);
    fuller.position.set(L.bladeStartX + L.bladeLen * 0.34, L.knifeY + L.bladeH * 0.24, sz * (L.bladeThick * 0.5 + 0.0008 * S));
    animGroup.add(fuller);
  }
  fullerGeo.dispose();

  // 8. Artisan maker's stamp decal on blade flat (+Z unobstructed face)
  const matStampDecal = makeCanvasDecal('mat_blade_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B323C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 12, w - 20, h - 24);
    ctx2d.fillStyle = '#2B323C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BISTRO 1894', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.40, transparent: true });
  mountSurfaceDecal('knife_blade_brand_stamp', bladeMesh, matStampDecal, [L.bladeLen * 0.32, L.bladeH * 0.34], {
    face: '+z',
    offsetUV: [-L.bladeLen * 0.16, -0.003 * S],
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  // 9. Optional forged bolster collar, brass ferrule, pommel cap & steak-knife serration teeth
  if (hasSerrationAndBolster) {
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bolsterLen,
      L.handleH * 1.06,
      L.handleTotalThick + 0.006 * S,
      0.005 * S,
      2,
      2.35
    ));
    const bolsterMesh = markNamedPart(makeMesh('knife_forged_bolster', bolsterGeo, matBolster));
    bolsterMesh.position.set(L.bolsterX + L.bolsterLen * 0.10, L.knifeY - 0.001 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.006 * S,
      L.handleH * 1.02,
      L.handleTotalThick + 0.007 * S,
      0.002 * S,
      1,
      2.4
    ));
    const ferruleMesh = makeMesh('knife_brass_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(L.bolsterX - L.bolsterLen * 0.42, L.knifeY - 0.001 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.012 * S,
      L.handleH * 0.88,
      L.handleTotalThick + 0.004 * S,
      0.004 * S,
      2,
      2.3
    ));
    const pommelCap = makeMesh('knife_pommel_cap', pommelCapGeo, matBolster);
    pommelCap.position.set(L.bolsterX - L.handleLen + 0.003 * S, L.knifeY - 0.002 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const toothPts = [
      [-0.0055 * S, 0.004 * S],
      [0.0055 * S, 0.004 * S],
      [0, -0.0048 * S]
    ];
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, L.bladeThick * 0.82, 0.0008 * S, {
      axis: 'z',
      cornerRadius: 0.001 * S,
      bevelSegments: 1
    }));
    const toothCount = 6;
    for (let t = 0; t < toothCount; t++) {
      const frac = 0.14 + (t / (toothCount - 1)) * 0.44;
      const tx = L.bladeStartX + L.bladeLen * frac;
      const ty = L.knifeY - L.bladeH * (0.42 - 0.04 * frac);
      const tooth = makeMesh(`knife_serration_tooth_${t + 1}`, toothGeo, matBlade);
      tooth.position.set(tx, ty, 0);
      animGroup.add(tooth);
    }
    toothGeo.dispose();
  }

  // 10. Optional folded bistro linen pad & sculpted tabletop knife rest (porte-couteau)
  if (hasKnifeRest) {
    const padW = L.totalLen * 1.06;
    const padD = 0.115 * S;
    const padGeo = makeRoundedBox(padW, L.padH, padD, 0.006 * S, 2, 2.35);
    const padMesh = markNamedPart(makeMesh('table_linen_pad', padGeo, matLinen));
    padMesh.position.set(L.bolsterX + (L.bladeLen - L.handleLen) * 0.5, L.padH * 0.5, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const trimGeo = makeRoundedBox(padW - 0.024 * S, 0.003 * S, padD - 0.022 * S, 0.002 * S, 1, 2.2);
    const trimMesh = makeMesh('table_linen_stitch_trim', trimGeo, matBrass);
    trimMesh.position.set(L.bolsterX + (L.bladeLen - L.handleLen) * 0.5, L.padH + 0.0012 * S, 0);
    animGroup.add(trimMesh);
    trimGeo.dispose();

    const restBarSpan = 0.068 * S;
    const restBarY = L.knifeY - L.bladeH * 0.36 - L.rRestBar * 0.55;
    const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rRestBar * 1.6, restBarSpan, 0.0035 * S, 2, 2.3));
    const restBar = markNamedPart(makeMesh('knife_rest_bar', restBarGeo, matRest));
    restBar.position.set(L.restX, restBarY, 0);
    animGroup.add(restBar);
    restBarGeo.dispose();

    const footH = restBarY + L.rRestBar * 0.85 - (L.padH - 0.002 * S);
    const restFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rRestFoot, 0],
      [L.rRestFoot * 0.92, footH * 0.35],
      [L.rRestFoot * 0.70, footH * 0.78],
      [L.rRestFoot * 0.86, footH],
      [0, footH]
    ], 14));
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rRestFoot * 0.76, 0],
      [L.rRestFoot * 0.62, 0.005 * S],
      [0, 0.007 * S]
    ], 12));

    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const fz = sz * (restBarSpan * 0.5);
      const foot = makeMesh(`knife_rest_foot_${tag}`, restFootGeo, matRest);
      foot.position.set(L.restX, L.padH - 0.002 * S, fz);
      animGroup.add(foot);

      const cap = makeMesh(`knife_rest_cap_${tag}`, finialGeo, matBrass);
      cap.position.set(L.restX, L.padH - 0.002 * S + footH - 0.001 * S, fz);
      animGroup.add(cap);
    }
    restFootGeo.dispose();
    finialGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.bolsterX - 0.02 * S, L.knifeY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_steak_knife_main',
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