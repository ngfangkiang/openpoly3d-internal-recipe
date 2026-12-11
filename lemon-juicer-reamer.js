// Asset: lemon_juicer_reamer | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase
export const meta = {
  id: 'lemon_juicer_reamer',
  name: 'Lemon Juicer Reamer',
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
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['lemon', 'juicer', 'reamer', 'citrus', 'kitchen', 'food', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for picking up or placing the citrus juicer',
    top_stack: 'Apex of the ribbed reamer dome for placing a citrus half or small garnish'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_ceramic',
      options: ['sunlit_ceramic', 'olive_wood', 'vintage_glass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.155,
      min: 0.125,
      max: 0.190,
      step: 0.01
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasLemonGarnish: {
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
      label: 'Sunlit Ceramic Juicer',
      values: { colorway: 'sunlit_ceramic', accentColor: '', bowlRadius: 0.155, ribCount: 8, hasLemonGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Olive Wood Reamer',
      values: { colorway: 'olive_wood', accentColor: '', bowlRadius: 0.125, ribCount: 6, hasLemonGarnish: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Citrus Press',
      values: { colorway: 'sunlit_ceramic', accentColor: '', bowlRadius: 0.190, ribCount: 10, hasLemonGarnish: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Vintage Glass',
      values: { colorway: 'vintage_glass', accentColor: '#FFCA28', bowlRadius: 0.155, ribCount: 8, hasLemonGarnish: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Key-Lime Reamer',
      values: { colorway: 'olive_wood', accentColor: '#76C945', bowlRadius: 0.175, ribCount: 6, hasLemonGarnish: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fresh_lemon_wedge_plate',
    'glass_lemonade_pitcher',
    'wooden_cutting_board_knife',
    'honey_dipper_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeLoftSurface, makeRoundedBox,
    makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_ceramic', 'olive_wood', 'vintage_glass'], 'sunlit_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.125, 0.190, 0.155);
  const ribCount = clampInt(options.ribCount, 6, 10, 8);
  const hasLemonGarnish = options.hasLemonGarnish !== undefined ? Boolean(options.hasLemonGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bowlRadius, ribCount, hasLemonGarnish, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    sunlit_ceramic: {
      bowl: '#FFF4D6', reamer: '#F8E3A3', trim: '#D4A24C', foot: '#4A433C',
      juice: '#FFD43B', rind: '#F6D02F', pith: '#FFF9E8', leaf: '#4E9A42', seed: '#F3E5C2'
    },
    olive_wood: {
      bowl: '#F4EDE0', reamer: '#A67342', trim: '#B8C4D0', foot: '#3C352E',
      juice: '#F7C931', rind: '#E8C52E', pith: '#FAF5E4', leaf: '#3B8C5A', seed: '#EFE0BC'
    },
    vintage_glass: {
      bowl: '#D8EFE8', reamer: '#C4E4DA', trim: '#D4A24C', foot: '#344048',
      juice: '#FFCA28', rind: '#F5CB2A', pith: '#FFF8E6', leaf: '#4AA854', seed: '#F5E8C8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_ceramic;
  const juiceHex = resolveHex(accentColor, pal.juice);
  const rindHex = resolveHex(accentColor, pal.rind);

  const L = strictLayout({
    S,
    rBowl: bowlRadius * S,
    rFoot: bowlRadius * 0.70 * S,
    bowlH: 0.122 * S,
    footH: 0.016 * S,
    rReamerBase: bowlRadius * 0.48 * S,
    reamerH: 0.132 * S,
    rLemon: 0.056 * S,
    lemonH: 0.052 * S,
    ribCount
  });

  const isWoodReamer = colorway === 'olive_wood';

  const matBowl = makeMat('mat_juicer_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.62, hdrClearcoatRoughness: 0.18
  });
  const matReamer = makeMat('mat_juicer_reamer', isWoodReamer ? 'wood_natural' : 'primary_surface', {
    color: pal.reamer,
    roughness: isWoodReamer ? 0.70 : 0.38,
    metalness: 0.02,
    microKind: isWoodReamer ? 'wood' : undefined
  });
  const matTrim = makeMat('mat_juicer_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoot = makeMat('mat_juicer_foot', 'secondary_trim', {
    color: pal.foot, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSlotDark = makeMat('mat_juicer_slot', 'secondary_trim', {
    color: '#3A3128', roughness: 0.88, metalness: 0.04
  });
  const matJuice = makeMat('mat_juicer_juice', 'emissive_core', {
    color: juiceHex, roughness: 0.12, metalness: 0.04,
    emissive: juiceHex, emissiveIntensity: nightMode ? 1.15 : 0.10,
    dayEmissive: juiceHex, dayEmissiveIntensity: 0.10,
    nightEmissive: juiceHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matRind = makeMat('mat_lemon_rind', 'organic_skin', {
    color: rindHex, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
  });
  const matPith = makeMat('mat_lemon_pith', 'organic_skin', {
    color: pal.pith, roughness: 0.76, metalness: 0.0, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_citrus_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
  });
  const matSeed = makeMat('mat_lemon_seed', 'organic_skin', {
    color: pal.seed, roughness: 0.22, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_ceramic;
    const jHex = rHex(applied.accentColor, p.juice);
    const rHexCol = rHex(applied.accentColor, p.rind);
    if (matByName.mat_juicer_bowl) matByName.mat_juicer_bowl.color.set(p.bowl);
    if (matByName.mat_juicer_reamer) matByName.mat_juicer_reamer.color.set(p.reamer);
    if (matByName.mat_juicer_trim) matByName.mat_juicer_trim.color.set(p.trim);
    if (matByName.mat_juicer_foot) matByName.mat_juicer_foot.color.set(p.foot);
    if (matByName.mat_lemon_rind) matByName.mat_lemon_rind.color.set(rHexCol);
    if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
    if (matByName.mat_juicer_juice) {
      matByName.mat_juicer_juice.color.set(jHex);
      setDayEmissive(matByName.mat_juicer_juice, jHex, 0.10);
      setNightEmissive(matByName.mat_juicer_juice, jHex, 1.15);
    }
  });

  // 1. Primary: Non-slip foot ring + sculpted concave catch bowl
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot * 1.03, L.footH * 0.45],
    [L.rFoot * 1.00, L.footH],
    [0, L.footH]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('juicer_base_foot_ring', footGeo, matFoot)));
  footGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, L.footH * 0.60],
    [L.rFoot * 0.96, L.footH * 0.60],
    [L.rBowl * 0.86, L.bowlH * 0.34],
    [L.rBowl * 0.98, L.bowlH * 0.72],
    [L.rBowl, L.bowlH * 0.96],
    [L.rBowl * 0.97, L.bowlH],
    [L.rBowl * 0.90, L.bowlH],
    [L.rBowl * 0.87, L.bowlH * 0.84],
    [L.rBowl * 0.78, L.bowlH * 0.38],
    [L.rFoot * 0.74, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('juicer_catch_bowl', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Opaque glossy fresh lemon juice pool inside the catch basin
  const juiceTopY = L.bowlH * 0.64;
  const juiceGeo = makeLatheProfile([
    [0, L.footH + 0.018 * S],
    [L.rFoot * 0.70, L.footH + 0.018 * S],
    [L.rBowl * 0.81, juiceTopY - 0.004 * S],
    [L.rBowl * 0.79, juiceTopY],
    [0, juiceTopY - 0.002 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('juicer_juice_pool', juiceGeo, matJuice, false)));
  juiceGeo.dispose();

  // Sculpted pouring spout (+Z front) via U-channel loft
  const spoutProfile = [
    [-0.036 * S, 0.014 * S],
    [-0.022 * S, -0.014 * S],
    [0, -0.018 * S],
    [0.022 * S, -0.014 * S],
    [0.036 * S, 0.014 * S],
    [0.026 * S, 0.016 * S],
    [0.014 * S, -0.004 * S],
    [0, -0.007 * S],
    [-0.014 * S, -0.004 * S],
    [-0.026 * S, 0.016 * S]
  ];
  const spoutY = L.bowlH - 0.018 * S;
  const spoutGeo = makeLoftSurface(
    [
      [0, spoutY - 0.006 * S, L.rBowl - 0.022 * S],
      [0, spoutY + 0.004 * S, L.rBowl + 0.014 * S],
      [0, spoutY + 0.012 * S, L.rBowl + 0.044 * S]
    ],
    [
      { t: 0, profile: spoutProfile, scaleX: 1.08, scaleY: 1.05 },
      { t: 0.55, profile: spoutProfile, scaleX: 0.78, scaleY: 0.82 },
      { t: 1.0, profile: spoutProfile, scaleX: 0.44, scaleY: 0.52 }
    ],
    { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );
  animGroup.add(markNamedPart(makeMesh('juicer_pour_spout', spoutGeo, matBowl)));
  spoutGeo.dispose();

  // Ergonomic loop handle (-Z back) with brushed metal thumb ferrule
  const handlePts = [
    [0, L.bowlH * 0.80, -(L.rBowl * 0.94 - 0.016 * S)],
    [0, L.bowlH * 0.86, -(L.rBowl + 0.052 * S)],
    [0, L.bowlH * 0.56, -(L.rBowl + 0.078 * S)],
    [0, L.bowlH * 0.27, -(L.rBowl + 0.048 * S)],
    [0, L.bowlH * 0.24, -(L.rBowl * 0.82 - 0.016 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.013 * S, 0.015 * S, 0.013 * S, 0.012 * S, 0.013 * S], 16, 8, {
    profile: 'strap', aspect: 1.75, widthHint: [1, 0, 0]
  });
  animGroup.add(markNamedPart(makeMesh('juicer_loop_handle', handleGeo, matBowl)));
  handleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.5));
  const ferrule = makeMesh('juicer_handle_ferrule', ferruleGeo, matTrim);
  ferrule.position.set(0, L.bowlH * 0.84, -(L.rBowl + 0.030 * S));
  ferrule.rotation.x = 0.22;
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  // 2. Secondary: Brushed collar rim, perforated strainer deck, and ribbed citrus reamer dome
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl * 0.87, L.bowlH - 0.008 * S],
    [L.rBowl * 1.045, L.bowlH - 0.008 * S],
    [L.rBowl * 1.055, L.bowlH + 0.008 * S],
    [L.rBowl * 1.02, L.bowlH + 0.018 * S],
    [L.rBowl * 0.88, L.bowlH + 0.018 * S],
    [L.rBowl * 0.87, L.bowlH - 0.008 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('juicer_strainer_rim', rimGeo, matTrim)));
  rimGeo.dispose();

  const deckY = L.bowlH + 0.004 * S;
  const deckGeo = makeLatheProfile([
    [0, deckY - 0.016 * S],
    [L.rBowl * 0.90, deckY - 0.008 * S],
    [L.rBowl * 0.90, deckY + 0.005 * S],
    [L.rBowl * 0.72, deckY + 0.001 * S],
    [L.rReamerBase * 0.95, deckY + 0.006 * S],
    [0, deckY + 0.006 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('juicer_strainer_deck', deckGeo, matReamer)));
  deckGeo.dispose();

  // Reamer dome contour evaluator for exact rib conformance
  const evalReamerR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rReamerBase * Math.pow(1 - t, 0.78) + 0.014 * S * t;
  };
  const domePairs = [[0, deckY - 0.008 * S]];
  for (let k = 0; k <= 10; k++) {
    const u = k / 10;
    domePairs.push([evalReamerR(u), deckY + u * L.reamerH]);
  }
  domePairs.push([0, deckY + L.reamerH + 0.006 * S]);
  const domeGeo = makeLatheProfile(domePairs, 20);
  animGroup.add(markNamedPart(makeMesh('juicer_reamer_core', domeGeo, matReamer)));
  domeGeo.dispose();

  const tipGeo = makeLatheProfile([
    [0, deckY + L.reamerH - 0.004 * S],
    [0.018 * S, deckY + L.reamerH - 0.004 * S],
    [0.015 * S, deckY + L.reamerH + 0.010 * S],
    [0, deckY + L.reamerH + 0.014 * S]
  ], 12);
  animGroup.add(makeMesh('juicer_reamer_tip', tipGeo, matTrim));
  tipGeo.dispose();

  // Radial citrus reamer ribs + strainer drainage slots + raised seed-catcher nibs
  const slotGeo = makeRoundedBox(0.010 * S, 0.009 * S, 0.036 * S, 0.003 * S, 1, 2.4);
  const nibGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const slotR = (L.rReamerBase + L.rBowl * 0.88) * 0.50;

  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
    const c = Math.cos(ang);
    const s = Math.sin(ang);

    const ribPts = [];
    const ribRadii = [];
    for (let k = 0; k <= 7; k++) {
      const u = k / 7;
      const y = deckY + 0.002 * S + u * (L.reamerH - 0.006 * S);
      const r = evalReamerR(u) + 0.007 * S * (1 - u * 0.55);
      ribPts.push([c * r, y, s * r]);
      ribRadii.push((0.0115 - u * 0.0065) * S);
    }
    const ribGeo = makeTaperedTube(ribPts, ribRadii, 10, 6, { profile: 'd_trim', aspect: 1.25 });
    animGroup.add(makeMesh(`juicer_reamer_rib_${i + 1}`, ribGeo, matReamer));
    ribGeo.dispose();

    const slotAng = (i / L.ribCount) * Math.PI * 2;
    const sc = Math.cos(slotAng);
    const ss = Math.sin(slotAng);
    const slot = makeMesh(`juicer_drain_slot_${i + 1}`, slotGeo, matSlotDark, false);
    slot.position.set(sc * slotR, deckY + 0.0025 * S, ss * slotR);
    slot.rotation.y = -slotAng + Math.PI * 0.5;
    animGroup.add(slot);

    const nib = makeMesh(`juicer_seed_nib_${i + 1}`, nibGeo, matTrim);
    nib.position.set(c * (slotR + 0.012 * S), deckY + 0.006 * S, s * (slotR + 0.012 * S));
    animGroup.add(nib);
  }
  slotGeo.dispose();
  nibGeo.dispose();

  // 3. Tertiary: Twin lift grip ears (+/-X) with rivets + side brand plaque with 256px decal
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.052 * S, 0.006 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = makeMesh(`juicer_grip_ear_${tag}`, earGeo, matTrim);
    ear.position.set(sx * (L.rBowl + 0.014 * S), L.bowlH + 0.006 * S, 0);
    animGroup.add(ear);

    const rivet = makeMesh(`juicer_ear_rivet_${tag}`, rivetGeo, matBowl);
    rivet.position.set(sx * (L.rBowl + 0.022 * S), L.bowlH + 0.014 * S, 0);
    animGroup.add(rivet);
  }
  earGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.048 * S, 0.082 * S, 0.005 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('juicer_brand_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(L.rBowl * 0.94, L.bowlH * 0.52, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_juicer_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFD43B';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.24, h * 0.50, 22, 15, -0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4E9A42';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.34, h * 0.34, 12, 6, 0.4, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITRUS', w * 0.42, h * 0.52, w * 0.50);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('juicer_brand_decal', plaqueMesh, matBrandDecal, [0.068 * S, 0.036 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Optional Structure: Fresh Halved Lemon, Citrus Leaves, Strainer Seeds & Spout Droplet
  if (hasLemonGarnish) {
    const lemonX = L.rBowl + L.rLemon + 0.018 * S;
    const lemonZ = 0.052 * S;

    const rindGeo = makeLatheProfile([
      [0, 0.001 * S],
      [L.rLemon * 0.46, 0.001 * S],
      [L.rLemon * 0.86, L.lemonH * 0.28],
      [L.rLemon, L.lemonH * 0.72],
      [L.rLemon * 0.96, L.lemonH],
      [0, L.lemonH]
    ], 18);
    const lemonRind = markNamedPart(makeMesh('garnish_lemon_rind', rindGeo, matRind));
    lemonRind.position.set(lemonX, 0, lemonZ);
    animGroup.add(lemonRind);
    rindGeo.dispose();

    const pithGeo = makeLatheProfile([
      [0, L.lemonH - 0.002 * S],
      [L.rLemon * 0.92, L.lemonH - 0.002 * S],
      [L.rLemon * 0.91, L.lemonH + 0.004 * S],
      [0, L.lemonH + 0.004 * S]
    ], 18);
    const lemonPith = makeMesh('garnish_lemon_pith', pithGeo, matPith);
    lemonPith.position.set(lemonX, 0, lemonZ);
    animGroup.add(lemonPith);
    pithGeo.dispose();

    const pulpGeo = makeLatheProfile([
      [0, L.lemonH + 0.002 * S],
      [L.rLemon * 0.80, L.lemonH + 0.002 * S],
      [L.rLemon * 0.79, L.lemonH + 0.007 * S],
      [0, L.lemonH + 0.007 * S]
    ], 18);
    const lemonPulp = makeMesh('garnish_lemon_pulp', pulpGeo, matJuice, false);
    lemonPulp.position.set(lemonX, 0, lemonZ);
    animGroup.add(lemonPulp);
    pulpGeo.dispose();

    const matLemonFace = makeCanvasDecal('mat_lemon_slice_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rOuter = w * 0.46;
      ctx2d.fillStyle = '#FFF9E8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
      ctx2d.fill();
      for (let seg = 0; seg < 8; seg++) {
        const a0 = (seg / 8) * Math.PI * 2 + 0.07;
        const a1 = ((seg + 1) / 8) * Math.PI * 2 - 0.07;
        ctx2d.fillStyle = seg % 2 === 0 ? '#FFD43B' : '#F8C626';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rOuter * 0.86, a0, a1);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#FFF9E8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F3E5C2';
      for (const a of [0.4, 2.0, 4.3]) {
        ctx2d.beginPath();
        ctx2d.ellipse(cx + Math.cos(a) * rOuter * 0.30, cy + Math.sin(a) * rOuter * 0.30, 7, 4, a, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.02 });
    const pulpDiam = L.rLemon * 0.79 * 2 * 0.90;
    mountSurfaceDecal('garnish_lemon_face_decal', lemonPulp, matLemonFace, [pulpDiam, pulpDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    // Twin sculpted citrus leaves tucked beside the lemon half
    const leafPts = [
      [0, 0], [0.016 * S, 0.012 * S], [0.019 * S, 0.034 * S],
      [0, 0.056 * S], [-0.019 * S, 0.034 * S], [-0.016 * S, 0.012 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.005 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    for (const [idx, rotY, tiltX, offX, offZ] of [
      [1, 0.45, 0.78, -0.028, -0.028],
      [2, 1.35, 0.92, -0.012, -0.040]
    ]) {
      const leaf = makeMesh(`garnish_citrus_leaf_${idx}`, leafGeo, matLeaf);
      leaf.position.set(lemonX + offX * S, L.lemonH * 0.56, lemonZ + offZ * S);
      leaf.rotation.set(tiltX + (rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.08);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Stray lemon seeds caught on the strainer deck
    const seedGeo = makeSmoothBlob(0.0065 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 0.55, scaleZ: 1.45, seed: 11 });
    for (const [si, sa, sr] of [[1, 0.65, 0.72], [2, 2.35, 0.68], [3, 4.50, 0.75]]) {
      const seed = makeMesh(`garnish_strainer_seed_${si}`, seedGeo, matSeed);
      seed.position.set(Math.cos(sa) * L.rBowl * sr, deckY + 0.006 * S, Math.sin(sa) * L.rBowl * sr);
      seed.rotation.y = sa + 0.8;
      animGroup.add(seed);
    }
    seedGeo.dispose();

    // Fresh glossy juice droplet clinging to the pouring spout tip
    const dropGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.82, scaleY: 1.28, scaleZ: 0.82, seed: 5 });
    const drop = makeMesh('garnish_spout_droplet', dropGeo, matJuice, false);
    drop.position.set(0, spoutY + 0.001 * S, L.rBowl + 0.041 * S);
    animGroup.add(drop);
    dropGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, deckY + L.reamerH + 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, { name: 'col_lemon_juicer_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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