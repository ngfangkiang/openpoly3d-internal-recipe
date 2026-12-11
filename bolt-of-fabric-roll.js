// Asset: bolt_of_fabric_roll | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized artisan bolt of rolled woven fabric on a carved oak cradle with draped cloth tail & optional tailor kit.

export const meta = {
  id: 'bolt_of_fabric_roll',
  name: 'Bolt of Fabric Roll',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['crafting', 'fabric', 'cloth', 'textile', 'tailor', 'workshop', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of rolled fabric bolt for stacking folded cloth or small tailor props',
    slot_1: 'Front draped fabric swatch surface for placing shears, chalk, or pattern tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'indigo_linen', 'emerald_brocade', 'cream_silk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boltWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.64,
      max: 1.16,
      step: 0.04
    },
    hasTailorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strapCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Royal Crimson Bolt',
      values: { colorway: 'royal_crimson', accentColor: '', boltWidth: 0.88, hasTailorKit: true, strapCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Indigo Roll',
      values: { colorway: 'indigo_linen', accentColor: '', boltWidth: 0.64, hasTailorKit: false, strapCount: 1, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Emerald Brocade',
      values: { colorway: 'emerald_brocade', accentColor: '', boltWidth: 1.16, hasTailorKit: true, strapCount: 3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Weave Bolt',
      values: { colorway: 'indigo_linen', accentColor: '#00E5FF', boltWidth: 0.92, hasTailorKit: true, strapCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Silk Bolt',
      values: { colorway: 'cream_silk', accentColor: '#FF9E2C', boltWidth: 1.04, hasTailorKit: false, strapCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tailor_sewing_table',
    'wooden_yarn_spindle_basket',
    'brass_tailor_shears',
    'folded_linen_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'indigo_linen', 'emerald_brocade', 'cream_silk'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boltWidth = clamp(options.boltWidth, 0.64, 1.16, 0.88);
  const hasTailorKit = options.hasTailorKit !== undefined ? Boolean(options.hasTailorKit) : true;
  const strapCount = clampInt(options.strapCount, 1, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boltWidth, hasTailorKit, strapCount, nightMode, scale: scaleVal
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
    royal_crimson:   { fabric: '#B83444', alt: '#E8C98A', wood: '#8B5A32', strap: '#5A3A22', brass: '#D4A24C', gem: '#FF9E2C' },
    indigo_linen:    { fabric: '#2F5696', alt: '#D9C5A0', wood: '#7C5230', strap: '#4E3524', brass: '#C9A45A', gem: '#00E5FF' },
    emerald_brocade: { fabric: '#2E7D52', alt: '#E2B857', wood: '#6E4726', strap: '#4A2F1C', brass: '#DFB04F', gem: '#FF9E2C' },
    cream_silk:      { fabric: '#EAE0CC', alt: '#C9565E', wood: '#9C6B3F', strap: '#6B462B', brass: '#D4A24C', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boltW = boltWidth * S;
  const rBolt = 0.175 * S;
  const rSpindle = 0.032 * S;
  const cradleFootH = 0.056 * S;
  const boltCenterY = cradleFootH + rBolt;
  const cradleHalfW = rBolt + 0.048 * S;
  const cradleThick = 0.044 * S;
  const cradleX = boltW * 0.33;
  const drapeW = boltW * 0.80;
  const rStrap = rBolt + 0.008 * S;
  const rMini = 0.078 * S;
  const miniLen = 0.34 * S;
  const rSpool = 0.044 * S;
  const rCup = 0.048 * S;

  const L = strictLayout({
    S, boltW, rBolt, rSpindle, cradleFootH, boltCenterY,
    cradleHalfW, cradleThick, cradleX, drapeW, rStrap,
    rMini, miniLen, rSpool, rCup, hasTailorKit, strapCount
  });

  const matFabric = makeMat('mat_fabric_primary', 'primary_surface', {
    color: pal.fabric,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.65,
    weathering: roleProfile.weatheringPreset
  });
  const matFabricAlt = makeMat('mat_fabric_alt', 'cloth_accent', {
    color: pal.alt,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.55
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matStrap = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.50
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_sigil_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_fabric_primary) matByName.mat_fabric_primary.color.set(p.fabric);
    if (matByName.mat_fabric_alt) matByName.mat_fabric_alt.color.set(p.alt);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.strap);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_sigil_gem) {
      matByName.mat_sigil_gem.color.set(gHex);
      setDayEmissive(matByName.mat_sigil_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_sigil_gem, gHex, 1.35);
    }
  });

  // 1. Primary Rolled Fabric Bolt (sculpted concentric stepped end-caps + soft barrel crown)
  const hw = L.boltW * 0.5;
  const boltPairs = [
    [0, -hw],
    [L.rSpindle * 1.15, -hw],
    [L.rSpindle * 1.18, -hw + 0.008 * S],
    [L.rBolt * 0.42, -hw + 0.008 * S],
    [L.rBolt * 0.44, -hw + 0.002 * S],
    [L.rBolt * 0.66, -hw + 0.002 * S],
    [L.rBolt * 0.68, -hw + 0.009 * S],
    [L.rBolt * 0.86, -hw + 0.009 * S],
    [L.rBolt * 0.94, -hw + 0.003 * S],
    [L.rBolt * 0.99, -hw + 0.018 * S],
    [L.rBolt * 1.02, -hw * 0.45],
    [L.rBolt * 1.03, 0],
    [L.rBolt * 1.02, hw * 0.45],
    [L.rBolt * 0.99, hw - 0.018 * S],
    [L.rBolt * 0.94, hw - 0.003 * S],
    [L.rBolt * 0.86, hw - 0.009 * S],
    [L.rBolt * 0.68, hw - 0.009 * S],
    [L.rBolt * 0.66, hw - 0.002 * S],
    [L.rBolt * 0.44, hw - 0.002 * S],
    [L.rBolt * 0.42, hw - 0.008 * S],
    [L.rSpindle * 1.18, hw - 0.008 * S],
    [L.rSpindle * 1.15, hw],
    [0, hw]
  ];
  const boltGeo = makeLatheProfile(boltPairs, 28, null, 38);
  const boltMesh = markNamedPart(makeMesh('fabric_bolt_main', boltGeo, matFabric));
  boltMesh.rotation.z = -Math.PI * 0.5;
  boltMesh.position.set(0, L.boltCenterY, 0);
  animGroup.add(boltMesh);
  boltGeo.dispose();

  // 2. Turned Wooden Core Spindle + Brass Ferrule Collars
  const spEnd = hw + 0.095 * S;
  const spindlePairs = [
    [0, -spEnd],
    [L.rSpindle * 0.72, -spEnd + 0.006 * S],
    [L.rSpindle * 1.38, -spEnd + 0.024 * S],
    [L.rSpindle * 1.24, -spEnd + 0.044 * S],
    [L.rSpindle * 0.88, -spEnd + 0.056 * S],
    [L.rSpindle * 1.16, -hw - 0.012 * S],
    [L.rSpindle * 1.05, -hw + 0.020 * S],
    [L.rSpindle * 1.05, hw - 0.020 * S],
    [L.rSpindle * 1.16, hw + 0.012 * S],
    [L.rSpindle * 0.88, spEnd - 0.056 * S],
    [L.rSpindle * 1.24, spEnd - 0.044 * S],
    [L.rSpindle * 1.38, spEnd - 0.024 * S],
    [L.rSpindle * 0.72, spEnd - 0.006 * S],
    [0, spEnd]
  ];
  const spindleGeo = makeLatheProfile(spindlePairs, 18, null, 40);
  const spindleMesh = markNamedPart(makeMesh('spindle_core', spindleGeo, matWood));
  spindleMesh.rotation.z = -Math.PI * 0.5;
  spindleMesh.position.set(0, L.boltCenterY, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rSpindle * 1.12, 0.008 * S, 8, 16));
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`spindle_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.y = Math.PI * 0.5;
    ferrule.position.set(sx * (hw + 0.024 * S), L.boltCenterY, 0);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  // 3. Sculpted Wooden Cradle Chocks + Stretcher Rail + Brass Pegs
  const chockPts = [
    [-L.cradleHalfW, 0],
    [L.cradleHalfW, 0],
    [L.cradleHalfW * 0.90, L.boltCenterY - 0.018 * S],
    [L.rBolt * 0.96, L.boltCenterY - 0.018 * S]
  ];
  const arcSteps = 8;
  for (let i = 0; i <= arcSteps; i++) {
    const a = (i / arcSteps) * Math.PI;
    const u = Math.cos(a) * (L.rBolt * 0.94);
    const v = L.boltCenterY - Math.sin(a) * (L.rBolt - 0.008 * S);
    chockPts.push([u, v]);
  }
  chockPts.push([-L.cradleHalfW * 0.90, L.boltCenterY - 0.018 * S]);

  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, L.cradleThick, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const pegGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const chock = markNamedPart(makeMesh(`cradle_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matWood));
    chock.position.set(sx * L.cradleX, 0, 0);
    animGroup.add(chock);

    for (const sz of [-1, 1]) {
      const peg = makeMesh(`cradle_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matBrass);
      peg.position.set(sx * (L.cradleX + L.cradleThick * 0.52), 0.036 * S, sz * (L.cradleHalfW * 0.68));
      animGroup.add(peg);
    }
  }
  chockGeo.dispose();
  pegGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cradleX * 2 + L.cradleThick * 0.5, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.5
  ));
  const stretcher = markNamedPart(makeMesh('cradle_stretcher', stretcherGeo, matWood));
  stretcher.position.set(0, 0.026 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // 4. Flowing Unrolled Fabric Drape Tail + Woven Hem Trim & Tassels
  const drapePath = [
    [0, L.boltCenterY + L.rBolt * 0.60, L.rBolt * 0.66],
    [0, L.boltCenterY + L.rBolt * 0.16, L.rBolt * 1.00],
    [0, L.boltCenterY - L.rBolt * 0.44, L.rBolt * 1.12],
    [0, 0.052 * S, L.rBolt + 0.14 * S],
    [0, 0.016 * S, L.rBolt + 0.27 * S],
    [0, 0.025 * S, L.rBolt + 0.37 * S],
    [0, 0.014 * S, L.rBolt + 0.46 * S]
  ];
  const drapeStations = [
    { t: 0.00, profile: 'rect', scaleX: L.drapeW * 0.98, scaleY: 0.014 * S },
    { t: 0.28, profile: 'rect', scaleX: L.drapeW, scaleY: 0.014 * S },
    { t: 0.62, profile: 'rect', scaleX: L.drapeW * 1.03, scaleY: 0.013 * S },
    { t: 1.00, profile: 'rect', scaleX: L.drapeW * 1.06, scaleY: 0.012 * S }
  ];
  const drapeGeo = makeLoftSurface(drapePath, drapeStations, {
    tubularSeg: 20, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
  });
  const drapeMesh = markNamedPart(makeMesh('fabric_drape_tail', drapeGeo, matFabric));
  animGroup.add(drapeMesh);
  drapeGeo.dispose();

  const hemZ = L.rBolt + 0.448 * S;
  const hemTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drapeW * 1.07, 0.019 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const hemTrim = markNamedPart(makeMesh('drape_hem_trim', hemTrimGeo, matFabricAlt));
  hemTrim.position.set(0, 0.015 * S, hemZ);
  animGroup.add(hemTrim);
  hemTrimGeo.dispose();

  const tasselGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.0, scaleX: 0.9, scaleY: 0.8, scaleZ: 1.5, seed: 5 });
  for (const [ti, tx] of [-L.drapeW * 0.42, 0, L.drapeW * 0.42].entries()) {
    const tassel = makeMesh(`drape_tassel_${ti + 1}`, tasselGeo, matBrass);
    tassel.position.set(tx, 0.013 * S, hemZ + 0.026 * S);
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  // 5. Woven Decorative End Border Bands (stepped proud to prevent Z-fighting)
  const makeRingPts = (rLoop, segs = 24) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([0, Math.sin(a) * rLoop, Math.cos(a) * rLoop]);
    }
    return pts;
  };
  const borderLoopGeo = makeTaperedTube(makeRingPts(L.rBolt + 0.005 * S, 24), 0.010 * S, 24, 8, {
    closed: true, profile: 'strap', aspect: 2.0, normalHint: [1, 0, 0]
  });
  for (const sx of [-1, 1]) {
    const borderBand = makeMesh(`bolt_border_band_${sx > 0 ? 'l' : 'r'}`, borderLoopGeo, matFabricAlt);
    borderBand.position.set(sx * (hw - 0.048 * S), L.boltCenterY, 0);
    animGroup.add(borderBand);
  }
  borderLoopGeo.dispose();

  // 6. Binding Leather Straps, Brass Buckles & Localized Enchanted Sigil Gem
  const strapXs = L.strapCount === 1
    ? [0]
    : L.strapCount === 2
      ? [-L.boltW * 0.23, L.boltW * 0.23]
      : [-L.boltW * 0.28, 0, L.boltW * 0.28];

  const strapGeo = makeTaperedTube(makeRingPts(L.rStrap, 26), 0.013 * S, 26, 8, {
    closed: true, profile: 'strap', aspect: 2.4, normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const buckleAng = Math.PI * 0.24;
  const buckleY = L.boltCenterY + Math.cos(buckleAng) * (L.rStrap + 0.006 * S);
  const buckleZ = Math.sin(buckleAng) * (L.rStrap + 0.006 * S);

  for (const [si, sx] of strapXs.entries()) {
    const strap = markNamedPart(makeMesh(`bolt_strap_${si + 1}`, strapGeo, matStrap));
    strap.position.set(sx, L.boltCenterY, 0);
    animGroup.add(strap);

    const buckle = makeMesh(`bolt_buckle_${si + 1}`, buckleGeo, matBrass);
    buckle.position.set(sx, buckleY, buckleZ);
    buckle.rotation.x = buckleAng - Math.PI * 0.5;
    animGroup.add(buckle);

    const rearKnot = makeMesh(`bolt_rear_clasp_${si + 1}`, buckleGeo, matBrass);
    rearKnot.position.set(sx, L.boltCenterY + 0.015 * S, -(L.rStrap + 0.004 * S));
    animGroup.add(rearKnot);
  }
  strapGeo.dispose();
  buckleGeo.dispose();

  const sigilX = strapXs[Math.floor(strapXs.length / 2)];
  const sigilGem = markNamedPart(makeMesh(
    'bolt_sigil_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))),
    matGem,
    false
  ));
  sigilGem.position.set(sigilX, buckleY + 0.010 * S, buckleZ + 0.012 * S);
  sigilGem.rotation.set(0.35, 0.45, 0.2);
  animGroup.add(sigilGem);

  // 7. Woven Artisan Maker's Tag + High-Res Canvas Decal
  const tagBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.012 * S, 0.088 * S, 0.004 * S, 1, 2.4));
  const tagBase = markNamedPart(makeMesh('maker_tag_base', tagBaseGeo, matFabricAlt));
  tagBase.position.set(-L.drapeW * 0.24, 0.025 * S, L.rBolt + 0.31 * S);
  tagBase.rotation.y = 0.14;
  animGroup.add(tagBase);
  tagBaseGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_maker_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6ECD4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#4A2F1C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD WEAVE', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GRADE A · 12 YD', w * 0.5, h * 0.70, w - 56);
  }, { width: 256, height: 160, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('maker_tag_decal', tagBase, matTagDecal, [0.122 * S, 0.074 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional Tailor Companion Kit (Sum-of-Radii Spaced Rear Mini-Roll, Thread Spool & Pin Cushion)
  if (L.hasTailorKit) {
    const miniZ = -(L.cradleHalfW + L.rMini + 0.024 * S);
    const miniX = -L.boltW * 0.16;
    const mhw = L.miniLen * 0.5;
    const miniPairs = [
      [0, -mhw],
      [L.rMini * 0.30, -mhw],
      [L.rMini * 0.34, -mhw + 0.005 * S],
      [L.rMini * 0.88, -mhw + 0.005 * S],
      [L.rMini * 0.99, -mhw + 0.014 * S],
      [L.rMini * 1.02, 0],
      [L.rMini * 0.99, mhw - 0.014 * S],
      [L.rMini * 0.88, mhw - 0.005 * S],
      [L.rMini * 0.34, mhw - 0.005 * S],
      [L.rMini * 0.30, mhw],
      [0, mhw]
    ];
    const miniGeo = makeLatheProfile(miniPairs, 20, null, 38);
    const miniRoll = markNamedPart(makeMesh('companion_mini_roll', miniGeo, matFabricAlt));
    miniRoll.rotation.set(0, 0.18, -Math.PI * 0.5);
    miniRoll.position.set(miniX, L.rMini, miniZ);
    animGroup.add(miniRoll);
    miniGeo.dispose();

    const miniTieGeo = makeTaperedTube(makeRingPts(L.rMini + 0.006 * S, 20), 0.009 * S, 20, 8, {
      closed: true, profile: 'strap', aspect: 2.0, normalHint: [1, 0, 0]
    });
    const miniTie = makeMesh('companion_mini_tie', miniTieGeo, matStrap);
    miniTie.rotation.y = 0.18;
    miniTie.position.set(miniX, L.rMini, miniZ);
    animGroup.add(miniTie);
    miniTieGeo.dispose();

    // Upright Wooden Thread Spool
    const spoolX = L.boltW * 0.18;
    const spoolZ = -(L.cradleHalfW + L.rSpool + 0.026 * S);
    const spoolH = 0.112 * S;
    const spoolWoodPairs = [
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.014 * S],
      [L.rSpool * 0.45, 0.020 * S],
      [L.rSpool * 0.45, spoolH - 0.020 * S],
      [L.rSpool, spoolH - 0.014 * S],
      [L.rSpool, spoolH],
      [0, spoolH]
    ];
    const spoolWoodGeo = makeLatheProfile(spoolWoodPairs, 16, null, 38);
    const spoolWood = markNamedPart(makeMesh('tailor_thread_spool', spoolWoodGeo, matWood));
    spoolWood.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const spoolThreadPairs = [
      [0, 0.018 * S],
      [L.rSpool * 0.86, 0.018 * S],
      [L.rSpool * 0.92, spoolH * 0.5],
      [L.rSpool * 0.86, spoolH - 0.018 * S],
      [0, spoolH - 0.018 * S]
    ];
    const spoolThreadGeo = makeLatheProfile(spoolThreadPairs, 16, null, 38);
    const spoolThread = makeMesh('tailor_spool_thread', spoolThreadGeo, matFabric);
    spoolThread.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolThread);
    spoolThreadGeo.dispose();

    // Plush Velvet Pin Cushion in Turned Wooden Cup
    const cupX = spoolX + L.rSpool + L.rCup + 0.032 * S;
    const cupZ = -(L.cradleHalfW + L.rCup + 0.024 * S);
    const cupPairs = [
      [0, 0],
      [L.rCup * 0.84, 0],
      [L.rCup, 0.018 * S],
      [L.rCup * 1.04, 0.042 * S],
      [L.rCup * 0.90, 0.046 * S],
      [0, 0.046 * S]
    ];
    const cupGeo = makeLatheProfile(cupPairs, 16, null, 38);
    const cupMesh = markNamedPart(makeMesh('tailor_pincushion_cup', cupGeo, matWood));
    cupMesh.position.set(cupX, 0, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const domeGeo = makeSmoothBlob(L.rCup * 0.94, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 11
    });
    const domeMesh = makeMesh('tailor_pincushion_dome', domeGeo, matFabric);
    domeMesh.position.set(cupX, 0.052 * S, cupZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const pinSpecs = [
      [[cupX - 0.014 * S, 0.068 * S, cupZ + 0.008 * S], [cupX - 0.034 * S, 0.118 * S, cupZ + 0.020 * S]],
      [[cupX + 0.012 * S, 0.070 * S, cupZ - 0.006 * S], [cupX + 0.032 * S, 0.122 * S, cupZ - 0.018 * S]],
      [[cupX, 0.072 * S, cupZ + 0.012 * S], [cupX + 0.004 * S, 0.128 * S, cupZ + 0.028 * S]]
    ];
    for (const [pi, [pA, pB]] of pinSpecs.entries()) {
      makeStrutBetween(`tailor_pin_shaft_${pi + 1}`, pA, pB, 0.0022 * S, matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
      });
      const pinHead = makeMesh(`tailor_pin_head_${pi + 1}`, pinHeadGeo, matBrass);
      pinHead.position.set(pB[0], pB[1], pB[2]);
      animGroup.add(pinHead);
    }
    pinHeadGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.boltCenterY + L.rBolt + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.drapeW * 0.18, 0.024 * S, L.rBolt + 0.30 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fabric_bolt_body',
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