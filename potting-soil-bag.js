// Asset: potting_soil_bag | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Grounded vinyl-chibi potting soil sack with rolled-open soil mound / sealed crimped top & gardening vignette.
export const meta = {
  id: 'potting_soil_bag',
  name: 'Potting Soil Bag',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'crafting_material', 'gardening_supply', 'customizable_colorway'],
  sceneTags: ['garden', 'soil', 'bag', 'sack', 'farming', 'horticulture', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the potting soil bag for stacking seed packets or small garden tools',
    interior_socket: 'Open soil cavity at the top of the bag for seedlings, scoops, or status VFX',
    slot_1: 'Adjacent floor slot beside the sack for pairing a trowel or watering can'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'organic_kraft',
      options: ['organic_kraft', 'emerald_botanical', 'terracotta_nursery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    isBagOpen: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideAccessories: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Organic Kraft Open Sack',
      values: { colorway: 'organic_kraft', accentColor: '', bagPlumpness: 1.0, isBagOpen: true, hasSideAccessories: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Nursery Bag',
      values: { colorway: 'terracotta_nursery', accentColor: '', bagPlumpness: 0.82, isBagOpen: false, hasSideAccessories: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Botanical Potting Mix',
      values: { colorway: 'emerald_botanical', accentColor: '', bagPlumpness: 1.22, isBagOpen: true, hasSideAccessories: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Greenhouse Bio-Mix',
      values: { colorway: 'emerald_botanical', accentColor: '#3FB950', bagPlumpness: 1.04, isBagOpen: true, hasSideAccessories: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sealed Terracotta Sack & Kit',
      values: { colorway: 'terracotta_nursery', accentColor: '#FF9E2C', bagPlumpness: 0.92, isBagOpen: false, hasSideAccessories: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'terracotta_seedling_pot',
    'garden_hand_trowel',
    'wooden_seed_crate',
    'copper_watering_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, registerStyleUpdater,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeTaperedTube, makeCurvedPatch, makeLoftSurface, inferSpatialPropRoleProfile,
    makeCanvasDecal, mountSurfaceDecal,
    setAppliedOptions, markNamedPart, addSocket, addAutoCollider, finalizeAsset, animGroup
  } = K;

  const colorway = pick(options.colorway, ['organic_kraft', 'emerald_botanical', 'terracotta_nursery'], 'organic_kraft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagPlumpness = clamp(options.bagPlumpness, 0.78, 1.22, 1.0);
  const isBagOpen = options.isBagOpen !== undefined ? Boolean(options.isBagOpen) : true;
  const hasSideAccessories = options.hasSideAccessories !== undefined ? Boolean(options.hasSideAccessories) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagPlumpness, isBagOpen, hasSideAccessories, nightMode, scale: scaleVal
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
    organic_kraft: {
      bag: '#C9A472', trim: '#3B8C5A', soil: '#3E2B1E', perlite: '#EAE4D5',
      pot: '#C76B45', wood: '#9C6B3F', metal: '#B8C4D0', brass: '#D4A24C',
      leaf: '#56A846', twine: '#A68353', tag: '#FFF6E5', glow: '#7CE868'
    },
    emerald_botanical: {
      bag: '#2F7A4D', trim: '#E6B84C', soil: '#352318', perlite: '#E6E2D8',
      pot: '#D47D52', wood: '#8B5A32', metal: '#B8C4D0', brass: '#E2B44B',
      leaf: '#6EC955', twine: '#C8A56A', tag: '#FFF6E5', glow: '#00E5FF'
    },
    terracotta_nursery: {
      bag: '#D9C5A3', trim: '#B85334', soil: '#432F21', perlite: '#F0ECE0',
      pot: '#9E4A32', wood: '#6E4726', metal: '#94A0AD', brass: '#D4A24C',
      leaf: '#4CA350', twine: '#8C6941', tag: '#FFF4E0', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.organic_kraft;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bagH = (isBagOpen ? 0.62 : 0.72) * S;
  const bagRx = 0.24 * bagPlumpness * S;
  const bagRz = 0.145 * bagPlumpness * S;
  const rPotTop = 0.095 * S;
  const rPotBot = 0.062 * S;
  const potH = 0.165 * S;
  const potX = bagRx * 1.06 + rPotTop + 0.036 * S;
  const potZ = bagRz * 0.36;
  const trowelX = -(bagRx * 1.06 + 0.085 * S);
  const trowelZ = bagRz * 0.24;

  const L = strictLayout({
    S, bagH, bagRx, bagRz, rPotTop, rPotBot, potH, potX, potZ, trowelX, trowelZ,
    isBagOpen, hasSideAccessories, smoothness: roleProfile.smoothness
  });

  const makePillowProfile = (rx, rz, exp = 2.45, segs = 22) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * rx;
      const z = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * rz;
      pts.push([x, z]);
    }
    return pts;
  };

  const sBot = makePillowProfile(L.bagRx * 0.90, L.bagRz * 0.88, 2.6, 22);
  const sBelly = makePillowProfile(L.bagRx * 1.06, L.bagRz * 1.08, 2.35, 22);
  const sMid = makePillowProfile(L.bagRx * 1.00, L.bagRz * 0.98, 2.40, 22);
  const sUpper = makePillowProfile(L.bagRx * 0.91, L.bagRz * (L.isBagOpen ? 0.80 : 0.64), 2.35, 22);
  const sTop = makePillowProfile(L.bagRx * (L.isBagOpen ? 0.85 : 0.94), L.bagRz * (L.isBagOpen ? 0.68 : 0.22), 2.55, 22);

  const matBag = makeMat('mat_soil_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.35
  });
  const matTrim = makeMat('mat_soil_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.25
  });
  const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone', normalScale: 0.55
  });
  const matPerlite = makeMat('mat_soil_perlite', 'stone_mineral', {
    color: pal.perlite, roughness: 0.86, metalness: 0.0
  });
  const matPot = makeMat('mat_nursery_pot', 'stone_mineral', {
    color: pal.pot, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'stone', normalScale: 0.22
  });
  const matWood = makeMat('mat_trowel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matMetal = makeMat('mat_trowel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLeaf = makeMat('mat_sprout_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.44, metalness: 0.02
  });
  const matTwine = makeMat('mat_bag_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.0
  });
  const matTag = makeMat('mat_nursery_tag', 'primary_surface', {
    color: pal.tag, roughness: 0.68, metalness: 0.0
  });
  const matGlow = makeMat('mat_soil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.organic_kraft;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_soil_bag) matByName.mat_soil_bag.color.set(p.bag);
    if (matByName.mat_soil_trim) matByName.mat_soil_trim.color.set(p.trim);
    if (matByName.mat_potting_soil) matByName.mat_potting_soil.color.set(p.soil);
    if (matByName.mat_soil_perlite) matByName.mat_soil_perlite.color.set(p.perlite);
    if (matByName.mat_nursery_pot) matByName.mat_nursery_pot.color.set(p.pot);
    if (matByName.mat_trowel_wood) matByName.mat_trowel_wood.color.set(p.wood);
    if (matByName.mat_trowel_metal) matByName.mat_trowel_metal.color.set(p.metal);
    if (matByName.mat_bag_brass) matByName.mat_bag_brass.color.set(p.brass);
    if (matByName.mat_sprout_leaf) matByName.mat_sprout_leaf.color.set(p.leaf);
    if (matByName.mat_bag_twine) matByName.mat_bag_twine.color.set(p.twine);
    if (matByName.mat_nursery_tag) matByName.mat_nursery_tag.color.set(p.tag);
    if (matByName.mat_soil_glow) {
      matByName.mat_soil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_soil_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_soil_glow, gHex, 1.4);
    }
  });

  // 1. Primary Plump Sack Body
  const bagPath = [
    [0, 0.008 * S, 0],
    [0, L.bagH * 0.20, 0.006 * S],
    [0, L.bagH * 0.50, 0.002 * S],
    [0, L.bagH * 0.80, -0.003 * S],
    [0, L.bagH, 0]
  ];
  const bagGeo = makeLoftSurface(bagPath, [
    { t: 0.0, profile: sBot },
    { t: 0.20, profile: sBelly },
    { t: 0.50, profile: sMid },
    { t: 0.80, profile: sUpper },
    { t: 1.0, profile: sTop }
  ], {
    tubularSeg: 16, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true
  });
  const bagMesh = markNamedPart(makeMesh('soil_bag_body', bagGeo, matBag));
  animGroup.add(bagMesh);
  bagGeo.dispose();

  // Base fold plinth seam & bottom corner gusset ears
  const baseSeamGeo = makeRoundedBox(L.bagRx * 1.72, 0.022 * S, L.bagRz * 1.66, 0.008 * S, 2, 2.4);
  const baseSeam = makeMesh('bag_base_seam', baseSeamGeo, matTrim);
  baseSeam.position.set(0, 0.011 * S, 0);
  animGroup.add(baseSeam);
  baseSeamGeo.dispose();

  const botEarGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.072 * S, 0.018 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`bag_ear_bot_${sx > 0 ? 'l' : 'r'}`, botEarGeo, matBag);
    ear.position.set(sx * (L.bagRx * 0.94), 0.036 * S, 0);
    ear.rotation.set(0, 0, -sx * 0.34);
    animGroup.add(ear);

    const gussetPts = [
      [sx * L.bagRx * 0.92, 0.03 * S, 0],
      [sx * L.bagRx * 1.055, L.bagH * 0.22, 0.004 * S],
      [sx * L.bagRx * 1.005, L.bagH * 0.52, 0.001 * S],
      [sx * L.bagRx * 0.915, L.bagH * 0.80, -0.002 * S],
      [sx * L.bagRx * (L.isBagOpen ? 0.855 : 0.935), L.bagH * 0.97, 0]
    ];
    const gussetGeo = makeTaperedTube(gussetPts, 0.011 * S, 12, 6, { profile: 'd_trim', normalHint: [sx, 0, 0] });
    const gusset = makeMesh(`bag_gusset_seam_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    animGroup.add(gusset);
    gussetGeo.dispose();
  }
  botEarGeo.dispose();

  // Decorative lower-belly botanical stripe wrap
  const stripePts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / 2.38) * (L.bagRx * 1.052);
    const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / 2.38) * (L.bagRz * 1.062) + 0.005 * S;
    stripePts.push([px, L.bagH * 0.16, pz]);
  }
  const stripeGeo = makeTaperedTube(stripePts, 0.013 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.65, normalHint: [0, 1, 0] });
  const stripeMesh = makeMesh('bag_lower_band', stripeGeo, matTrim);
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  // 2. Front & Back Canvas Labels (Hero + Back-3/4 Polish)
  const matFrontLabel = makeCanvasDecal('mat_soil_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    // Header banner
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(46, 52, w - 92, 86);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POTTING SOIL', w * 0.5, 96, w - 116);

    // Botanical emblem circle
    ctx2d.fillStyle = '#E8F3E4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 258, 92, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Stylized pot + sprout icon
    ctx2d.fillStyle = '#C76B45';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 42, 272);
    ctx2d.lineTo(w * 0.5 + 42, 272);
    ctx2d.lineTo(w * 0.5 + 30, 328);
    ctx2d.lineTo(w * 0.5 - 30, 328);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#A85232';
    ctx2d.fillRect(w * 0.5 - 48, 258, 96, 18);

    ctx2d.strokeStyle = '#2E6F40';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 258);
    ctx2d.lineTo(w * 0.5, 206);
    ctx2d.stroke();

    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 - 28, 214, 30, 15, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 + 28, 214, 30, 15, 0.45, 0, Math.PI * 2);
    ctx2d.fill();

    // Subtitle & NPK badges
    ctx2d.fillStyle = '#3E2B1E';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('ORGANIC HUMUS MIX', w * 0.5, 392, w - 108);

    const badges = ['N+', 'P+', 'K+', '25L'];
    badges.forEach((txt, idx) => {
      const bx = 92 + idx * 108;
      ctx2d.fillStyle = idx === 3 ? '#D4A24C' : '#3B8C5A';
      ctx2d.fillRect(bx - 38, 422, 76, 44);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(txt, bx, 445, 68);
    });
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.0 });

  mountSurfaceDecal('bag_front_label', bagMesh, matFrontLabel, [L.bagRx * 1.24, L.bagH * 0.46], {
    face: '+z',
    offsetUV: [0, -L.bagH * 0.03],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_soil_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6ECDA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3E2B1E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PLANTING GUIDE', w * 0.5, 42, w - 40);

    for (let i = 0; i < 3; i++) {
      const y = 76 + i * 38;
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.fillRect(28, y, 22, 22);
      ctx2d.fillStyle = '#6E4726';
      ctx2d.fillRect(62, y + 6, w - 92, 10);
    }
    // Barcode strip
    ctx2d.fillStyle = '#2E333B';
    for (let i = 0; i < 16; i++) {
      ctx2d.fillRect(34 + i * 12, 198, (i % 3 === 0 ? 7 : 4), 34);
    }
  }, { width: 256, height: 256, roughness: 0.66, metalness: 0.0 });

  mountSurfaceDecal('bag_back_label', bagMesh, matBackLabel, [L.bagRx * 0.96, L.bagH * 0.36], {
    face: '-z',
    offsetUV: [0, -L.bagH * 0.02],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Top Structure: Rolled-Open Soil Mound vs Sealed Crimped Sack
  const rGem = 0.017 * S;
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));

  if (L.isBagOpen) {
    // Rolled-down cuff collar around open mouth
    const cuffPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / 2.45) * (L.bagRx * 0.87);
      const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / 2.45) * (L.bagRz * 0.72);
      const waveY = Math.sin(a * 3) * 0.007 * S;
      cuffPts.push([px, L.bagH - 0.018 * S + waveY, pz]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, 0.032 * S, 24, 10, { closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] });
    const cuffMesh = markNamedPart(makeMesh('bag_rolled_cuff', cuffGeo, matTrim));
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    // Rich dark potting soil mound inside open cuff
    const moundGeo = makeSmoothBlob(L.bagRx * 0.78, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.44, scaleZ: (L.bagRz / L.bagRx) * 0.84, seed: 19
    });
    const moundMesh = markNamedPart(makeMesh('bag_soil_mound', moundGeo, matSoil));
    moundMesh.position.set(0, L.bagH - 0.004 * S, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    // Perlite mineral flecks & compost pebbles on top of mound
    const rPerlite = 0.011 * S;
    const perliteGeo = makeFaceted(new THREE.IcosahedronGeometry(rPerlite, 0));
    const perliteOffsets = [
      [-0.08, 0.036, 0.03], [0.06, 0.044, -0.02], [-0.02, 0.056, 0.04],
      [0.10, 0.028, 0.03], [-0.11, 0.024, -0.03], [0.02, 0.052, -0.04]
    ];
    for (const [idx, [px, py, pz]] of perliteOffsets.entries()) {
      const speck = makeMesh(`soil_perlite_${idx + 1}`, perliteGeo, matPerlite);
      speck.position.set(px * S * bagPlumpness, L.bagH + py * S, pz * S * bagPlumpness);
      speck.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      animGroup.add(speck);
    }
    perliteGeo.dispose();

    // Hero asymmetric baby sprout emerging from the soil mound
    const stemPts = [
      [0.03 * S, L.bagH + 0.015 * S, 0.01 * S],
      [0.038 * S, L.bagH + 0.085 * S, 0.018 * S],
      [0.052 * S, L.bagH + 0.145 * S, 0.012 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.011 * S, 0.008 * S, 0.005 * S], 10, 6);
    const stemMesh = markNamedPart(makeMesh('soil_sprout_stem', stemGeo, matLeaf));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const leafGeo = makeCurvedPatch(0.068 * S, 0.038 * S, 0.009 * S, 0.35, 0.25, { segX: 6, segY: 4, oval: 0.92 });
    for (const [lIdx, lSide, yaw, pitch] of [[1, 1, 0.45, -0.45], [2, -1, -2.55, -0.35]]) {
      const leaf = makeMesh(`soil_sprout_leaf_${lIdx}`, leafGeo, matLeaf);
      leaf.position.set(0.052 * S + lSide * 0.030 * S, L.bagH + 0.142 * S, 0.012 * S + (lIdx === 1 ? 0.010 : -0.006) * S);
      leaf.rotation.set(pitch, yaw, lSide * 0.22);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Botanical moisture-marker stake embedded into soil mound (holds nightMode bio-glow gem)
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.145 * S, 0.012 * S, 0.004 * S, 1, 2.5));
    const stakeMesh = markNamedPart(makeMesh('soil_marker_stake', stakeGeo, matWood));
    stakeMesh.position.set(-0.075 * S, L.bagH + 0.062 * S, -0.015 * S);
    stakeMesh.rotation.set(0.08, 0.22, 0.16);
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.4));
    const capMesh = makeMesh('soil_marker_board', capGeo, matTag);
    capMesh.position.set(-0.088 * S, L.bagH + 0.132 * S, -0.008 * S);
    capMesh.rotation.set(0.08, 0.22, 0.16);
    animGroup.add(capMesh);
    capGeo.dispose();

    const bioGem = markNamedPart(makeMesh('soil_moisture_gem', gemGeo, matGlow, false));
    bioGem.position.set(-0.088 * S, L.bagH + 0.134 * S, 0.008 * S);
    animGroup.add(bioGem);
  } else {
    // Sealed crimped kraft top hem + stitch cord + flared sack ears
    const hemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagRx * 1.92, 0.044 * S, 0.042 * S, 0.010 * S, 2, 2.4));
    const hemMesh = markNamedPart(makeMesh('bag_sealed_hem', hemGeo, matTrim));
    hemMesh.position.set(0, L.bagH + 0.014 * S, 0);
    animGroup.add(hemMesh);
    hemGeo.dispose();

    const stitchGeo = makeTaperedTube(
      [[-L.bagRx * 0.94, L.bagH + 0.022 * S, 0.022 * S], [0, L.bagH + 0.025 * S, 0.024 * S], [L.bagRx * 0.94, L.bagH + 0.022 * S, 0.022 * S]],
      0.006 * S, 10, 6
    );
    const stitchMesh = makeMesh('bag_stitch_cord', stitchGeo, matTwine);
    animGroup.add(stitchMesh);
    stitchGeo.dispose();

    const topEarGeo = makeRoundedBox(0.064 * S, 0.064 * S, 0.040 * S, 0.014 * S, 2, 2.3);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const topEar = makeMesh(`bag_top_ear_${sx > 0 ? 'l' : 'r'}`, topEarGeo, matBag);
      topEar.position.set(sx * (L.bagRx * 0.94), L.bagH + 0.018 * S, 0);
      topEar.rotation.set(0, 0, -sx * 0.42);
      animGroup.add(topEar);

      const rivet = makeMesh(`bag_hem_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bagRx * 0.80), L.bagH + 0.014 * S, 0.022 * S);
      animGroup.add(rivet);
    }
    topEarGeo.dispose();
    rivetGeo.dispose();

    // Twine neck tie + hanging nursery tag + moisture seal gem
    const twinePts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      twinePts.push([Math.cos(a) * L.bagRx * 0.94, L.bagH - 0.055 * S, Math.sin(a) * L.bagRz * 0.44]);
    }
    const twineGeo = makeTaperedTube(twinePts, 0.008 * S, 20, 6, { closed: true });
    const twineMesh = markNamedPart(makeMesh('bag_neck_twine', twineGeo, matTwine));
    animGroup.add(twineMesh);
    twineGeo.dispose();

    const grommet = makeMesh('bag_tag_grommet', new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12), matBrass);
    grommet.position.set(L.bagRx * 0.56, L.bagH - 0.068 * S, L.bagRz * 0.40);
    grommet.rotation.y = 0.25;
    animGroup.add(grommet);

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0.042 * S], [0.036 * S, 0.042 * S], [0.036 * S, -0.038 * S], [0, -0.056 * S], [-0.036 * S, -0.038 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('bag_hanging_tag', tagGeo, matTag));
    tagMesh.position.set(L.bagRx * 0.58, L.bagH - 0.118 * S, L.bagRz * 0.44);
    tagMesh.rotation.set(-0.14, 0.24, -0.18);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const sealGem = markNamedPart(makeMesh('bag_seal_gem', gemGeo, matGlow, false));
    sealGem.position.set(L.bagRx * 0.59, L.bagH - 0.120 * S, L.bagRz * 0.44 + 0.014 * S);
    animGroup.add(sealGem);
  }
  gemGeo.dispose();

  // 4. Optional Side Accessories Cluster (Sum-of-Radii Spaced, Grounded Flat at y = 0)
  let potGroup = null;
  if (L.hasSideAccessories) {
    potGroup = makeGroup('nursery_pot_group');
    potGroup.position.set(L.potX, 0, L.potZ);
    animGroup.add(potGroup);

    const potPairs = [
      [0, 0],
      [L.rPotBot, 0],
      [L.rPotBot * 1.04, 0.016 * S],
      [L.rPotTop * 0.90, L.potH * 0.74],
      [L.rPotTop, L.potH * 0.76],
      [L.rPotTop, L.potH],
      [L.rPotTop * 0.80, L.potH],
      [L.rPotTop * 0.78, L.potH * 0.86],
      [0, L.potH * 0.86]
    ];
    const potGeo = makeLatheProfile(potPairs, 18);
    const potMesh = markNamedPart(makeMesh('side_terracotta_pot', potGeo, matPot));
    potGroup.add(potMesh);
    potGeo.dispose();

    const potSoilGeo = makeSmoothBlob(L.rPotTop * 0.74, {
      wSeg: 10, hSeg: 6, amp: 0.07, freq: 3.0, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 41
    });
    const potSoil = makeMesh('side_pot_soil', potSoilGeo, matSoil);
    potSoil.position.set(0, L.potH * 0.88, 0);
    potGroup.add(potSoil);
    potSoilGeo.dispose();

    const miniLeafGeo = makeCurvedPatch(0.044 * S, 0.024 * S, 0.006 * S, 0.30, 0.20, { segX: 5, segY: 3, oval: 0.9 });
    for (const [mIdx, sgn] of [[1, 1], [2, -1]]) {
      const mLeaf = makeMesh(`side_pot_leaf_${mIdx}`, miniLeafGeo, matLeaf);
      mLeaf.position.set(sgn * 0.020 * S, L.potH + 0.022 * S, 0);
      mLeaf.rotation.set(-0.35, sgn * 0.55, sgn * 0.25);
      potGroup.add(mLeaf);
    }
    miniLeafGeo.dispose();

    // Resting Garden Hand Trowel on -X side (flat on floor, zero floor lift)
    const trowelGroup = makeGroup('garden_trowel_group');
    trowelGroup.position.set(L.trowelX, 0.022 * S, L.trowelZ);
    trowelGroup.rotation.set(0, 0.38, 0);
    animGroup.add(trowelGroup);

    const bladeGeo = makeCurvedPatch(0.074 * S, 0.145 * S, 0.008 * S, 0.52, 0.14, { segX: 6, segY: 6, oval: 0.82 });
    const bladeMesh = markNamedPart(makeMesh('trowel_blade', bladeGeo, matMetal));
    bladeMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    bladeMesh.position.set(0, 0.004 * S, 0.075 * S);
    trowelGroup.add(bladeMesh);
    bladeGeo.dispose();

    const rHandle = 0.017 * S;
    const handlePairs = [
      [0, 0],
      [0.011 * S, 0],
      [0.013 * S, 0.024 * S],
      [rHandle * 0.88, 0.040 * S],
      [rHandle * 1.10, 0.095 * S],
      [rHandle * 0.96, 0.132 * S],
      [0, 0.142 * S]
    ];
    const handleGeo = makeLatheProfile(handlePairs, 12);
    const handleMesh = markNamedPart(makeMesh('trowel_handle', handleGeo, matWood));
    handleMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    handleMesh.position.set(0, 0.006 * S, -0.002 * S);
    trowelGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const ferruleMesh = makeMesh('trowel_ferrule', ferruleGeo, matBrass);
    ferruleMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    ferruleMesh.position.set(0, 0.006 * S, 0.006 * S);
    trowelGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Small grounded spilled soil clods between bag and terracotta pot
    const clodGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.2, scaleY: 0.55, scaleZ: 1.0, seed: 83 });
    for (const [cIdx, cx, cz, sc] of [
      [1, L.bagRx * 0.88, L.bagRz * 0.96, 1.0],
      [2, L.bagRx * 1.12, L.bagRz * 1.14, 0.78],
      [3, L.bagRx * 0.62, L.bagRz * 1.12, 0.65]
    ]) {
      const clod = makeMesh(`soil_spill_clod_${cIdx}`, clodGeo, matSoil);
      clod.position.set(cx, 0.012 * S * sc, cz);
      clod.scale.setScalar(sc);
      animGroup.add(clod);
    }
    clodGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.bagH + (L.isBagOpen ? 0.06 : 0.04) * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bagH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.potX, 0, L.potZ + 0.14 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(bagMesh, {
    name: 'col_soil_bag',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (potGroup) {
    addAutoCollider(potGroup, {
      name: 'col_nursery_pot',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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