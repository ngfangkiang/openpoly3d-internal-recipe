// Asset: cast_iron_teapot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Traditional Japanese Tetsubin cast-iron teapot with hollow belly, hobnail bands, hinged lid & bail handle, and optional ember warmer trivet.
export const meta = {
  id: 'cast_iron_teapot',
  name: 'Cast Iron Teapot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'brew_vessel', 'customizable_colorway'],
  sceneTags: ['teapot', 'tetsubin', 'cast_iron', 'tea', 'camping', 'cozy', 'hearth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow teapot cavity for brewed tea infuser or rising steam VFX',
    top_stack: 'Top finial of lid for stacking small tea charms or status indicators',
    slot_1: 'Spout pouring lip for steam wisps or pouring liquid stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_black_iron',
      options: ['classic_black_iron', 'indigo_tetsubin', 'vermilion_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasWarmerTrivet: {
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
      label: 'Classic Black Tetsubin',
      values: { colorway: 'classic_black_iron', accentColor: '', potWidth: 0.44, hasWarmerTrivet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Indigo Pot',
      values: { colorway: 'indigo_tetsubin', accentColor: '', potWidth: 0.36, hasWarmerTrivet: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Vermilion Hearth Pot',
      values: { colorway: 'vermilion_lacquer', accentColor: '', potWidth: 0.54, hasWarmerTrivet: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Glowing Ember Tea Warmer',
      values: { colorway: 'classic_black_iron', accentColor: '#FF9E2C', potWidth: 0.46, hasWarmerTrivet: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Hearth Kettle (No Trivet)',
      values: { colorway: 'indigo_tetsubin', accentColor: '#00E5FF', potWidth: 0.50, hasWarmerTrivet: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_tea_cup_set',
    'wooden_tea_tray',
    'bamboo_matcha_whisk',
    'campfire_iron_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_black_iron', 'indigo_tetsubin', 'vermilion_lacquer'], 'classic_black_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.36, 0.54, 0.44);
  const hasWarmerTrivet = options.hasWarmerTrivet !== undefined ? Boolean(options.hasWarmerTrivet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasWarmerTrivet, openAmount, nightMode, scale: scaleVal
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
    classic_black_iron: {
      iron: '#343A42',
      darkIron: '#252A30',
      brass: '#D4A24C',
      wood: '#8B5A32',
      tea: '#B8641C',
      ember: '#FF9E2C',
      charm: '#C93B4B'
    },
    indigo_tetsubin: {
      iron: '#2E4663',
      darkIron: '#233142',
      brass: '#E0B25A',
      wood: '#634128',
      tea: '#4B8A5B',
      ember: '#00E5FF',
      charm: '#2F6FD6'
    },
    vermilion_lacquer: {
      iron: '#9E3131',
      darkIron: '#362B28',
      brass: '#E6B84C',
      wood: '#A67843',
      tea: '#C97B24',
      ember: '#FF9E2C',
      charm: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_black_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = potWidth * 0.5 * S;
  const potH = 0.255 * S;
  const rBase = rBelly * 0.62;
  const rMouthOuter = rBelly * 0.50;
  const rMouthInner = rMouthOuter * 0.84;
  const footH = 0.022 * S;
  const trivetH = hasWarmerTrivet ? 0.115 * S : 0;
  const rTrivet = rBelly * 0.86;
  const potBaseY = hasWarmerTrivet ? (trivetH - 0.008 * S) : footH;
  const lidHingeY = potBaseY + potH;
  const lidHingeZ = -rMouthOuter;
  const lidArchH = 0.056 * S;
  const knobH = 0.044 * S;
  const spoutReach = rBelly * 0.72;
  const spoutTipY = potBaseY + potH * 0.94;
  const spoutTipZ = rBelly + spoutReach;
  const lugY = potBaseY + potH * 0.86;
  const lugX = rMouthOuter + 0.032 * S;
  const handleArchH = rBelly * 1.12;
  const rStud = 0.0115 * S;

  const L = strictLayout({
    S, rBelly, potH, rBase, rMouthOuter, rMouthInner, footH,
    trivetH, rTrivet, potBaseY, lidHingeY, lidHingeZ, lidArchH, knobH,
    spoutReach, spoutTipY, spoutTipZ, lugY, lugX, handleArchH, rStud
  });

  const matIron = makeMat('mat_teapot_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.64,
    metalness: 0.46,
    hdrMetalness: 0.76,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.75,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkIron = makeMat('mat_teapot_dark_iron', 'secondary_trim', {
    color: pal.darkIron,
    roughness: 0.56,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.65
  });
  const matBrass = makeMat('mat_teapot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_teapot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matTea = makeMat('mat_teapot_tea', 'glass_clear', {
    color: pal.tea,
    roughness: 0.10,
    metalness: 0.12,
    transparent: false
  });
  const matCharm = makeMat('mat_teapot_charm', 'cloth_accent', {
    color: pal.charm,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_teapot_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.24,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_black_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_teapot_iron) matByName.mat_teapot_iron.color.set(p.iron);
    if (matByName.mat_teapot_dark_iron) matByName.mat_teapot_dark_iron.color.set(p.darkIron);
    if (matByName.mat_teapot_brass) matByName.mat_teapot_brass.color.set(p.brass);
    if (matByName.mat_teapot_wood) matByName.mat_teapot_wood.color.set(p.wood);
    if (matByName.mat_teapot_tea) matByName.mat_teapot_tea.color.set(p.tea);
    if (matByName.mat_teapot_charm) matByName.mat_teapot_charm.color.set(p.charm);
    if (matByName.mat_teapot_ember) {
      matByName.mat_teapot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_teapot_ember, eHex, 0.20);
      setNightEmissive(matByName.mat_teapot_ember, eHex, 1.45);
    }
  });

  // 1. Optional Charcoal Warmer Trivet Stand
  if (hasWarmerTrivet) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rTrivet * 0.96, 0],
      [L.rTrivet * 1.02, 0.009 * S],
      [L.rTrivet * 0.98, 0.024 * S],
      [L.rTrivet * 0.84, 0.028 * S],
      [L.rTrivet * 0.68, 0.022 * S],
      [0, 0.022 * S]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('warmer_wood_base', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const ringGeo = makeLatheProfile([
      [L.rBase * 0.88, L.trivetH - 0.024 * S],
      [L.rBase * 1.12, L.trivetH - 0.024 * S],
      [L.rBase * 1.16, L.trivetH - 0.012 * S],
      [L.rBase * 1.10, L.trivetH],
      [L.rBase * 0.90, L.trivetH],
      [L.rBase * 0.86, L.trivetH - 0.012 * S],
      [L.rBase * 0.88, L.trivetH - 0.024 * S]
    ], 24);
    const ringMesh = markNamedPart(makeMesh('warmer_iron_ring', ringGeo, matDarkIron));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const legAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
    for (let i = 0; i < legAngles.length; i++) {
      const a = legAngles[i];
      const cx = Math.sin(a);
      const cz = Math.cos(a);
      const legPts = [
        [cx * L.rTrivet * 0.82, 0.014 * S, cz * L.rTrivet * 0.82],
        [cx * L.rTrivet * 0.92, L.trivetH * 0.48, cz * L.rTrivet * 0.92],
        [cx * L.rBase * 1.02, L.trivetH - 0.010 * S, cz * L.rBase * 1.02]
      ];
      const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(legPts, [0.018 * S, 0.015 * S, 0.014 * S], 10, 8, { profile: 'strap', aspect: 1.3 }));
      const legMesh = makeMesh(`warmer_leg_${i + 1}`, legGeo, matDarkIron);
      animGroup.add(legMesh);
      legGeo.dispose();

      const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
      const boltMesh = makeMesh(`warmer_rivet_${i + 1}`, boltGeo, matBrass);
      boltMesh.position.set(cx * L.rBase * 1.14, L.trivetH - 0.012 * S, cz * L.rBase * 1.14);
      animGroup.add(boltMesh);
      boltGeo.dispose();
    }

    const dishGeo = makeLatheProfile([
      [0, 0.018 * S],
      [L.rBase * 0.72, 0.018 * S],
      [L.rBase * 0.80, 0.040 * S],
      [L.rBase * 0.74, 0.044 * S],
      [L.rBase * 0.64, 0.028 * S],
      [0, 0.028 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('warmer_ember_dish', dishGeo, matDarkIron));
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.028 * S, 0)));
    const coalOffsets = [
      [0, 0.044 * S, 0, 1.15],
      [0.036 * S, 0.040 * S, 0.022 * S, 0.92],
      [-0.034 * S, 0.039 * S, 0.024 * S, 0.88],
      [0.020 * S, 0.038 * S, -0.034 * S, 0.95],
      [-0.024 * S, 0.041 * S, -0.030 * S, 0.85]
    ];
    for (let i = 0; i < coalOffsets.length; i++) {
      const [cx, cy, cz, cs] = coalOffsets[i];
      const coal = makeMesh(`warmer_ember_${i + 1}`, coalGeo, matEmber, false);
      coal.position.set(cx, cy, cz);
      coal.scale.set(cs, cs * 0.72, cs);
      coal.rotation.set(rand() * 0.6, rand() * 3.1, rand() * 0.5);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  // 2. Primary Hollow Cast-Iron Teapot Body (Watertight Double-Walled Lathe)
  const bellyGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase * 1.04, L.potH * 0.07],
    [L.rBelly * 0.94, L.potH * 0.26],
    [L.rBelly * 1.00, L.potH * 0.46],
    [L.rBelly * 0.96, L.potH * 0.66],
    [L.rBelly * 0.78, L.potH * 0.84],
    [L.rMouthOuter * 1.06, L.potH * 0.92],
    [L.rMouthOuter * 1.04, L.potH * 1.00],
    [L.rMouthInner, L.potH * 1.00],
    [L.rMouthInner, L.potH * 0.88],
    [L.rBelly * 0.84, L.potH * 0.50],
    [L.rBase * 0.76, L.potH * 0.20],
    [0, L.potH * 0.20]
  ], 28);
  const bellyMesh = markNamedPart(makeMesh('teapot_belly', bellyGeo, matIron));
  bellyMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // 3 Sculpted Bottom Foot Pads
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.footH + 0.012 * S, 0.048 * S, 0.010 * S, 2, 2.35));
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const foot = makeMesh(`teapot_foot_${i + 1}`, footGeo, matDarkIron);
    foot.position.set(Math.sin(a) * L.rBase * 0.76, L.potBaseY - L.footH * 0.46, Math.cos(a) * L.rBase * 0.76);
    foot.rotation.y = a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Equatorial Brass Trim Band & Upper Neck Collar
  const waistGeo = new THREE.TorusGeometry(L.rBelly * 0.992, 0.0085 * S, 8, 28);
  const waistMesh = makeMesh('teapot_waist_band', waistGeo, matDarkIron);
  waistMesh.rotation.x = Math.PI / 2;
  waistMesh.position.set(0, L.potBaseY + L.potH * 0.47, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rMouthOuter * 1.05, 0.010 * S, 8, 24);
  const collarMesh = markNamedPart(makeMesh('teapot_neck_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.potBaseY + L.potH * 0.95, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Signature Arare (Hobnail) Cast-Iron Stud Bands
  const studGeo = new THREE.SphereGeometry(L.rStud, 6, 5);
  const studRows = [
    { yFrac: 0.34, rFrac: 0.965, count: 16, phase: 0 },
    { yFrac: 0.60, rFrac: 0.965, count: 16, phase: Math.PI / 16 }
  ];
  let studIdx = 1;
  for (const row of studRows) {
    for (let i = 0; i < row.count; i++) {
      const ang = (i / row.count) * Math.PI * 2 + row.phase;
      // Leave clean clearance around front spout (+Z) and back maker's medallion (-Z)
      const cosA = Math.cos(ang);
      if (cosA > 0.88 || cosA < -0.92) continue;
      const sx = Math.sin(ang) * L.rBelly * row.rFrac;
      const sz = cosA * L.rBelly * row.rFrac;
      const stud = makeMesh(`teapot_hobnail_${studIdx++}`, studGeo, matIron, false);
      stud.position.set(sx, L.potBaseY + L.potH * row.yFrac, sz);
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // Interior Brewed Tea Surface & Brass Strainer Basket Rim
  const teaGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.76, 0],
    [L.rBelly * 0.76, 0.014 * S],
    [0, 0.014 * S]
  ], 20);
  const teaMesh = markNamedPart(makeMesh('teapot_tea_surface', teaGeo, matTea, false));
  teaMesh.position.set(0, L.potBaseY + L.potH * 0.66, 0);
  animGroup.add(teaMesh);
  teaGeo.dispose();

  const strainerGeo = new THREE.TorusGeometry(L.rMouthInner * 0.94, 0.007 * S, 8, 22);
  const strainerMesh = makeMesh('teapot_strainer_rim', strainerGeo, matBrass, false);
  strainerMesh.rotation.x = Math.PI / 2;
  strainerMesh.position.set(0, L.potBaseY + L.potH * 0.91, 0);
  animGroup.add(strainerMesh);
  strainerGeo.dispose();

  const teaCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const teaCoreMesh = makeMesh('teapot_infuser_bead', teaCoreGeo, matEmber, false);
  teaCoreMesh.position.set(0, L.potBaseY + L.potH * 0.68, 0);
  animGroup.add(teaCoreMesh);
  teaCoreGeo.dispose();

  // Back-3/4 Artisan Maker's Medallion + Circular Canvas Seal Decal (-Z)
  const rSeal = 0.044 * S;
  const sealBaseGeo = makeLatheProfile([
    [0, 0],
    [rSeal, 0],
    [rSeal * 1.04, 0.010 * S],
    [rSeal * 0.94, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  const sealMesh = markNamedPart(makeMesh('teapot_back_medallion', sealBaseGeo, matBrass));
  sealMesh.rotation.x = -Math.PI / 2;
  sealMesh.position.set(0, L.potBaseY + L.potH * 0.50, -L.rBelly * 0.96);
  animGroup.add(sealMesh);
  sealBaseGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_teapot_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 96px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('茶', w * 0.5, h * 0.53, w * 0.62);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('teapot_seal_decal', sealMesh, matSealDecal, [rSeal * 1.65, rSeal * 1.65], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Curved S-Shape Pouring Spout (+Z Front)
  const spoutPts = [
    [0, L.potBaseY + L.potH * 0.38, L.rBelly * 0.78],
    [0, L.potBaseY + L.potH * 0.48, L.rBelly + L.spoutReach * 0.36],
    [0, L.potBaseY + L.potH * 0.74, L.rBelly + L.spoutReach * 0.72],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.044 * S, 0.032 * S, 0.024 * S, 0.019 * S], 16, 12, { profile: 'round' });
  const spoutMesh = markNamedPart(makeMesh('teapot_spout', spoutGeo, matIron));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutCollarGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
  const spoutCollar = makeMesh('teapot_spout_collar', spoutCollarGeo, matBrass);
  spoutCollar.position.set(0, L.potBaseY + L.potH * 0.41, L.rBelly * 0.94);
  spoutCollar.rotation.x = -0.22;
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutLipGeo = new THREE.TorusGeometry(0.0185 * S, 0.0055 * S, 8, 14);
  const spoutLip = makeMesh('teapot_spout_lip', spoutLipGeo, matBrass);
  spoutLip.position.set(0, L.spoutTipY, L.spoutTipZ);
  spoutLip.rotation.x = -0.78;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  const spoutBoreGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.004 * S], [0, 0.004 * S]], 12);
  const spoutBore = makeMesh('teapot_spout_bore', spoutBoreGeo, matDarkIron, false);
  spoutBore.position.set(0, L.spoutTipY - 0.002 * S, L.spoutTipZ - 0.002 * S);
  spoutBore.rotation.x = 0.78;
  animGroup.add(spoutBore);
  spoutBoreGeo.dispose();

  // 4. Articulated Hinged Lid (lid_pivot at upper-rear rim -Z, Zeroed Rest Pose)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, 2.4));
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rMouthInner * 0.94, -0.014 * S],
    [L.rMouthInner * 0.96, 0.002 * S],
    [L.rMouthOuter * 1.06, 0.004 * S],
    [L.rMouthOuter * 1.02, 0.018 * S],
    [L.rMouthOuter * 0.72, L.lidArchH * 0.72],
    [L.rMouthOuter * 0.34, L.lidArchH],
    [0, L.lidArchH]
  ], 24);
  const lidMesh = markNamedPart(makeMesh('teapot_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, L.rMouthOuter);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rMouthOuter * 0.76, 0.006 * S, 8, 22);
  const lidRim = makeMesh('teapot_lid_ring', lidRimGeo, matDarkIron);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, L.lidArchH * 0.64, L.rMouthOuter);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.012 * S, L.knobH * 0.35],
    [0.026 * S, L.knobH * 0.68],
    [0.018 * S, L.knobH * 0.92],
    [0, L.knobH]
  ], 16);
  const knobMesh = markNamedPart(makeMesh('teapot_lid_knob', knobGeo, matBrass));
  knobMesh.position.set(0, L.lidArchH - 0.004 * S, L.rMouthOuter);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(0.008 * S, 0.003 * S, 6, 10);
  const ventMesh = makeMesh('teapot_steam_vent', ventGeo, matBrass, false);
  ventMesh.rotation.x = Math.PI / 2;
  ventMesh.position.set(L.rMouthOuter * 0.38, L.lidArchH * 0.76, L.rMouthOuter + L.rMouthOuter * 0.24);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // 5. Twin Brass Handle Lugs + Articulated Bail Handle (handle_pivot, Zeroed Rest Pose)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.030 * S, 0.009 * S, 2, 2.3));
  const pinGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = markNamedPart(makeMesh(`handle_lug_${side}`, lugGeo, matBrass));
    lug.position.set(sx * L.lugX, L.lugY, 0);
    animGroup.add(lug);

    const pin = makeMesh(`handle_pin_${side}`, pinGeo, matDarkIron);
    pin.position.set(sx * (L.lugX + 0.014 * S), L.lugY + 0.006 * S, 0);
    animGroup.add(pin);
  }
  lugGeo.dispose();
  pinGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY + 0.006 * S, 0], {
    role: 'bail_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [openAmount * 0.38, 0, 0] });

  const bailPts = [];
  const bailSegs = 12;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = t * Math.PI;
    const x = Math.cos(ang) * L.lugX;
    const y = Math.sin(ang) * L.handleArchH;
    bailPts.push([x, y, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, [0.010 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.010 * S], 22, 10, { profile: 'strap', aspect: 1.25 });
  const bailMesh = markNamedPart(makeMesh('teapot_bail_handle', bailGeo, matDarkIron));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  // Top Rattan/Wood Grip Wrap + Twin Brass Ferrules
  const gripPts = [];
  for (let i = 0; i <= 8; i++) {
    const t = 0.28 + (i / 8) * 0.44;
    const ang = t * Math.PI;
    gripPts.push([Math.cos(ang) * L.lugX, Math.sin(ang) * L.handleArchH, 0]);
  }
  const gripGeo = makeTaperedTube(gripPts, [0.019 * S, 0.022 * S, 0.022 * S, 0.019 * S], 14, 10, { profile: 'round' });
  const gripMesh = markNamedPart(makeMesh('teapot_handle_wrap', gripGeo, matWood));
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12);
  for (const [side, ang] of [['l', 0.28 * Math.PI], ['r', 0.72 * Math.PI]]) {
    const ferrule = makeMesh(`handle_ferrule_${side}`, ferruleGeo, matBrass);
    ferrule.position.set(Math.cos(ang) * L.lugX, Math.sin(ang) * L.handleArchH, 0);
    ferrule.rotation.y = Math.PI / 2;
    ferrule.rotation.x = side === 'l' ? -0.62 : 0.62;
    handleOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // Asymmetric Hanging Tea-Tag Charm on Left Lug (+X)
  const cordGeo = makeTaperedTube(
    [[L.lugX + 0.008 * S, L.lugY + 0.004 * S, 0.006 * S], [L.lugX + 0.026 * S, L.lugY - 0.036 * S, 0.016 * S]],
    0.0045 * S, 6, 6
  );
  const cordMesh = makeMesh('teapot_charm_cord', cordGeo, matCharm, false);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.009 * S, 0.003 * S, 1, 2.4));
  const tagMesh = markNamedPart(makeMesh('teapot_charm_tag', tagGeo, matCharm));
  tagMesh.position.set(L.lugX + 0.028 * S, L.lugY - 0.056 * S, 0.018 * S);
  tagMesh.rotation.set(0.08, 0.35, -0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidArchH + L.knobH, L.rMouthOuter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spoutTipY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_teapot_body',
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