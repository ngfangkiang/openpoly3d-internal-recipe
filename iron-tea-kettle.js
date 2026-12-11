// Asset: iron_tea_kettle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cast-iron tetsubin tea kettle with hinged domed lid, pivoting wrapped bail handle, and optional ember trivet stand.

export const meta = {
  id: 'iron_tea_kettle',
  name: 'Iron Tea Kettle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'heat_source', 'customizable_colorway'],
  sceneTags: ['camping', 'kettle', 'tea', 'iron', 'hearth', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside kettle cavity for brewed tea leaves, infuser, or rising steam VFX',
    top_stack: 'Top finial of kettle lid for stacking small accessories or steam wisps',
    slot_1: 'Spout mouth tip anchor for pouring liquid or steam jet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'verdigris_bronze', 'enamel_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kettleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.20,
      step: 0.05
    },
    hasTrivetStand: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast Iron Hearth Kettle',
      values: { colorway: 'cast_iron', accentColor: '', kettleWidth: 1.0, hasTrivetStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Kettle',
      values: { colorway: 'verdigris_bronze', accentColor: '', kettleWidth: 0.80, hasTrivetStand: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Tetsubin',
      values: { colorway: 'enamel_crimson', accentColor: '', kettleWidth: 1.20, hasTrivetStand: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ember Camp Kettle',
      values: { colorway: 'cast_iron', accentColor: '#FF9E2C', kettleWidth: 1.05, hasTrivetStand: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bronze Open Kettle',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', kettleWidth: 1.10, hasTrivetStand: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_tea_cup_set',
    'camp_iron_tripod_grill',
    'wooden_tea_serving_tray',
    'brass_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'verdigris_bronze', 'enamel_crimson'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kettleWidth = clamp(options.kettleWidth, 0.80, 1.20, 1.0);
  const hasTrivetStand = options.hasTrivetStand !== undefined ? Boolean(options.hasTrivetStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, kettleWidth, hasTrivetStand, openAmount, nightMode, scale: scaleVal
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
    cast_iron:        { iron: '#3A4048', ironDark: '#272C33', brass: '#D4A24C', wrap: '#9C6B3F', tea: '#6B4423', ember: '#FF9E2C' },
    verdigris_bronze: { iron: '#4B6B64', ironDark: '#304742', brass: '#DFB35C', wrap: '#7D5432', tea: '#4C7A52', ember: '#FF8C3A' },
    enamel_crimson:   { iron: '#9E323A', ironDark: '#362629', brass: '#E2B456', wrap: '#8C5B34', tea: '#7A3E1E', ember: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const trivetH = hasTrivetStand ? 0.135 * S : 0;
  const kettleFootH = hasTrivetStand ? 0.012 * S : 0.022 * S;
  const kettleBaseY = trivetH + kettleFootH;
  const rBelly = 0.215 * kettleWidth * S;
  const rBase = rBelly * 0.66;
  const rNeck = rBelly * 0.50;
  const rLid = rNeck * 0.96;
  const bellyH = 0.225 * S;
  const rimY = kettleBaseY + bellyH;
  const wallT = 0.014 * S;
  const lidDomeH = 0.048 * S;
  const finialH = 0.044 * S;
  const lugX = rNeck + 0.036 * S;
  const lugY = kettleBaseY + bellyH * 0.88;
  const handleH = Math.max(0.245 * S, rLid * 2.15 + finialH + 0.035 * S);
  const spoutTipY = kettleBaseY + bellyH * 1.04;
  const spoutTipZ = rBelly + 0.145 * S;
  const rTrivetRing = rBase * 1.08;
  const rTea = rBelly * 0.72;
  const rStud = 0.0115 * S;

  const L = strictLayout({
    S, trivetH, kettleFootH, kettleBaseY, rBelly, rBase, rNeck, rLid,
    bellyH, rimY, wallT, lidDomeH, finialH, lugX, lugY, handleH,
    spoutTipY, spoutTipZ, rTrivetRing, rTea, rStud,
    hasTrivetStand: hasTrivetStand ? 1 : 0
  });

  const matIron = makeMat('mat_kettle_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.56,
    metalness: 0.44,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.42,
    weathering: roleProfile.weatheringPreset
  });
  const matIronDark = makeMat('mat_kettle_iron_dark', 'secondary_trim', {
    color: pal.ironDark,
    roughness: 0.46,
    metalness: 0.50,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.35
  });
  const matBrass = makeMat('mat_kettle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matWrap = makeMat('mat_kettle_wrap', 'wood_natural', {
    color: pal.wrap,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.55
  });
  const matCharcoal = makeMat('mat_kettle_charcoal', 'stone_mineral', {
    color: '#2B2D32',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.65
  });
  const matTea = makeMat('mat_kettle_tea', 'glass_clear', {
    color: pal.tea,
    roughness: 0.10,
    metalness: 0.12
  });
  const matEmber = makeMat('mat_kettle_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_kettle_iron) matByName.mat_kettle_iron.color.set(p.iron);
    if (matByName.mat_kettle_iron_dark) matByName.mat_kettle_iron_dark.color.set(p.ironDark);
    if (matByName.mat_kettle_brass) matByName.mat_kettle_brass.color.set(p.brass);
    if (matByName.mat_kettle_wrap) matByName.mat_kettle_wrap.color.set(p.wrap);
    if (matByName.mat_kettle_tea) matByName.mat_kettle_tea.color.set(p.tea);
    if (matByName.mat_kettle_ember) {
      matByName.mat_kettle_ember.color.set(eHex);
      setDayEmissive(matByName.mat_kettle_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_kettle_ember, eHex, 1.45);
    }
  });

  // 1. Hollow watertight cast-iron kettle body
  const rInnerRim = L.rNeck - L.wallT;
  const rInnerBelly = L.rBelly - L.wallT * 1.4;
  const bodyProfile = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase, L.bellyH * 0.07],
    [L.rBelly * 0.90, L.bellyH * 0.22],
    [L.rBelly, L.bellyH * 0.42],
    [L.rBelly * 0.98, L.bellyH * 0.56],
    [L.rBelly * 0.84, L.bellyH * 0.76],
    [L.rNeck * 1.12, L.bellyH * 0.90],
    [L.rNeck, L.bellyH * 0.94],
    [L.rNeck + 0.011 * S, L.bellyH * 0.98],
    [L.rNeck + 0.008 * S, L.bellyH],
    [rInnerRim, L.bellyH],
    [rInnerRim, L.bellyH * 0.88],
    [rInnerBelly, L.bellyH * 0.52],
    [L.rBase * 0.76, L.wallT * 1.5],
    [0, L.wallT * 1.5]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(26, 16), null, 38);
  const bodyMesh = markNamedPart(makeMesh('kettle_body', bodyGeo, matIron));
  bodyMesh.position.set(0, L.kettleBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Equatorial forged seam ring & neck collar ring
  const seamGeo = new THREE.TorusGeometry(L.rBelly + 0.003 * S, 0.0075 * S, 8, lodSeg(24, 14));
  const seamMesh = makeMesh('kettle_belly_seam', seamGeo, matIronDark);
  seamMesh.rotation.x = Math.PI / 2;
  seamMesh.position.set(0, L.kettleBaseY + L.bellyH * 0.46, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const rimCollarGeo = new THREE.TorusGeometry(L.rNeck + 0.009 * S, 0.0085 * S, 8, lodSeg(22, 14));
  const rimCollar = makeMesh('kettle_rim_collar', rimCollarGeo, matIronDark);
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.set(0, L.rimY - 0.004 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // Interior brewed tea liquid surface
  const teaGeo = makeLatheProfile([
    [0, 0],
    [L.rTea, 0],
    [L.rTea, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(18, 12));
  const teaMesh = markNamedPart(makeMesh('kettle_tea_surface', teaGeo, matTea, false));
  teaMesh.position.set(0, L.kettleBaseY + L.bellyH * 0.62, 0);
  animGroup.add(teaMesh);
  teaGeo.dispose();

  // 3 stubby cast-iron base feet (seated on floor or nested inside trivet ring)
  const kFootGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, L.kettleFootH * 0.55],
    [0.022 * S, L.kettleFootH + 0.010 * S],
    [0, L.kettleFootH + 0.010 * S]
  ], 10);
  for (let i = 0; i < 3; i++) {
    const ang = (i * 120 + 60) * (Math.PI / 180);
    const kFoot = makeMesh(`kettle_base_foot_${i + 1}`, kFootGeo, matIronDark);
    kFoot.position.set(Math.sin(ang) * L.rBase * 0.74, L.trivetH, Math.cos(ang) * L.rBase * 0.74);
    animGroup.add(kFoot);
  }
  kFootGeo.dispose();

  // Traditional Arare hobnail stud bands (skipping front spout angular corridor)
  const studGeo = new THREE.SphereGeometry(L.rStud, 6, 5);
  const studRows = [
    { yFrac: 0.34, rFrac: 0.985, count: 14, phase: 0 },
    { yFrac: 0.56, rFrac: 0.975, count: 14, phase: Math.PI / 14 }
  ];
  let studIdx = 0;
  for (const row of studRows) {
    for (let i = 0; i < row.count; i++) {
      const ang = (i / row.count) * Math.PI * 2 + row.phase;
      const cosFront = Math.cos(ang);
      if (cosFront > 0.87) continue;
      studIdx++;
      const rRing = L.rBelly * row.rFrac;
      const stud = makeMesh(`kettle_hobnail_${studIdx}`, studGeo, matIron);
      stud.position.set(
        Math.sin(ang) * rRing,
        L.kettleBaseY + L.bellyH * row.yFrac,
        Math.cos(ang) * rRing
      );
      stud.scale.set(1.0, 0.88, 1.0);
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // 2. Curved gooseneck spout (+Z hero front)
  const spoutPts = [
    [0, L.kettleBaseY + L.bellyH * 0.38, L.rBelly * 0.62],
    [0, L.kettleBaseY + L.bellyH * 0.44, L.rBelly * 0.98],
    [0, L.kettleBaseY + L.bellyH * 0.62, L.rBelly + 0.068 * S],
    [0, L.kettleBaseY + L.bellyH * 0.88, L.rBelly + 0.105 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutGeo = makeTaperedTube(
    spoutPts,
    [0.040 * S, 0.036 * S, 0.028 * S, 0.023 * S, 0.019 * S],
    lodSeg(14, 10),
    lodSeg(10, 8),
    { profile: 'round', capEnds: true }
  );
  const spoutMesh = markNamedPart(makeMesh('kettle_spout', spoutGeo, matIron));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutCollarGeo = new THREE.TorusGeometry(0.038 * S, 0.010 * S, 8, 14);
  const spoutCollar = makeMesh('kettle_spout_collar', spoutCollarGeo, matIronDark);
  spoutCollar.position.set(0, L.kettleBaseY + L.bellyH * 0.44, L.rBelly * 0.96);
  spoutCollar.rotation.x = -0.22;
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutTipBandGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 12);
  const spoutTipBand = makeMesh('kettle_spout_tip_band', spoutTipBandGeo, matBrass);
  spoutTipBand.position.set(0, L.spoutTipY - 0.005 * S, L.spoutTipZ - 0.005 * S);
  spoutTipBand.rotation.x = 0.65;
  animGroup.add(spoutTipBand);
  spoutTipBandGeo.dispose();

  const spoutBoreGeo = new THREE.CylinderGeometry(0.013 * S, 0.011 * S, 0.016 * S, 10);
  const spoutBore = makeMesh('kettle_spout_bore', spoutBoreGeo, matCharcoal, false);
  spoutBore.position.set(0, L.spoutTipY - 0.002 * S, L.spoutTipZ - 0.002 * S);
  spoutBore.rotation.x = 0.65;
  animGroup.add(spoutBore);
  spoutBoreGeo.dispose();

  // Rear maker's emblem medallion decal (back_34 detail)
  const matStampDecal = makeCanvasDecal('mat_kettle_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.69, h * 0.62);
    ctx2d.lineTo(w * 0.31, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.64, w * 0.70, h * 0.72);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.38 });
  mountSurfaceDecal('kettle_rear_stamp', bodyMesh, matStampDecal, [0.095 * S, 0.095 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Twin shoulder handle lugs (±X)
  const lugPts = [
    [-0.022 * S, -0.024 * S],
    [0.022 * S, -0.024 * S],
    [0.020 * S, 0.018 * S],
    [0, 0.032 * S],
    [-0.020 * S, 0.018 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const bushingGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.028 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`kettle_lug_${tag}`, lugGeo, matIronDark));
    lug.position.set(sx * (L.lugX - 0.010 * S), L.lugY - 0.006 * S, 0);
    animGroup.add(lug);

    const bushing = makeMesh(`kettle_lug_bushing_${tag}`, bushingGeo, matBrass);
    bushing.rotation.z = Math.PI / 2;
    bushing.position.set(sx * L.lugX, L.lugY, 0);
    animGroup.add(bushing);
  }
  lugGeo.dispose();
  bushingGeo.dispose();

  // 4. Articulated pivoting bail handle (handle_pivot)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [0, 0, 0] });

  const archPts = [];
  const archSamples = 11;
  for (let i = 0; i < archSamples; i++) {
    const u = i / (archSamples - 1);
    const theta = Math.PI * (1 - u);
    const x = Math.cos(theta) * (L.lugX + 0.024 * S * Math.sin(theta));
    const y = Math.sin(theta) * L.handleH;
    archPts.push([x, y, 0]);
  }
  const archGeo = makeTaperedTube(archPts, 0.014 * S, lodSeg(20, 12), 8, {
    profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1], capEnds: true
  });
  const archMesh = markNamedPart(makeMesh('kettle_bail_arch', archGeo, matIronDark));
  handleOffset.add(archMesh);
  archGeo.dispose();

  const gripPts = [];
  for (let i = 0; i < 7; i++) {
    const u = 0.28 + (i / 6) * 0.44;
    const theta = Math.PI * (1 - u);
    const x = Math.cos(theta) * (L.lugX + 0.024 * S * Math.sin(theta));
    const y = Math.sin(theta) * L.handleH;
    gripPts.push([x, y, 0]);
  }
  const gripGeo = makeTaperedTube(gripPts, 0.020 * S, lodSeg(12, 8), 10, {
    profile: 'round', capEnds: true
  });
  const gripMesh = markNamedPart(makeMesh('kettle_handle_grip', gripGeo, matWrap));
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 12);
  for (const [fIdx, uPos] of [[1, 0.28], [2, 0.72]]) {
    const theta = Math.PI * (1 - uPos);
    const fx = Math.cos(theta) * (L.lugX + 0.024 * S * Math.sin(theta));
    const fy = Math.sin(theta) * L.handleH;
    const ferrule = makeMesh(`kettle_handle_ferrule_${fIdx}`, ferruleGeo, matBrass);
    ferrule.position.set(fx, fy, 0);
    ferrule.rotation.y = Math.PI / 2;
    ferrule.rotation.x = -(theta - Math.PI / 2) * 0.75;
    handleOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  const swivelGeo = new THREE.TorusGeometry(0.017 * S, 0.0055 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const swivel = makeMesh(`kettle_handle_swivel_${sx > 0 ? 'l' : 'r'}`, swivelGeo, matBrass);
    swivel.position.set(sx * L.lugX, 0, 0);
    swivel.rotation.y = Math.PI / 2;
    handleOffset.add(swivel);
  }
  swivelGeo.dispose();

  // 5. Rear lid hinge & articulated domed lid (lid_pivot at upper-rear rim Z <= 0)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const hingeBase = makeMesh('kettle_hinge_knuckle_base', hingeBaseGeo, matIronDark);
  hingeBase.position.set(0, L.rimY - 0.004 * S, -L.rLid - 0.012 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.056 * S, 8);
  const hingePin = makeMesh('kettle_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.rimY + 0.004 * S, -L.rLid - 0.006 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + 0.004 * S, -L.rLid - 0.006 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidCenterZ = L.rLid + 0.006 * S;
  const lidGeo = makeLatheProfile([
    [0, -0.012 * S],
    [rInnerRim * 0.92, -0.012 * S],
    [rInnerRim * 0.94, 0],
    [L.rLid, 0],
    [L.rLid, 0.010 * S],
    [L.rLid * 0.84, L.lidDomeH * 0.42],
    [L.rLid * 0.72, L.lidDomeH * 0.56],
    [L.rLid * 0.56, L.lidDomeH * 0.82],
    [L.rLid * 0.28, L.lidDomeH * 0.96],
    [0, L.lidDomeH]
  ], lodSeg(22, 14), null, 34);
  const lidMesh = markNamedPart(makeMesh('kettle_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.4));
  const lidStrap = makeMesh('kettle_lid_hinge_strap', lidStrapGeo, matBrass);
  lidStrap.position.set(0, 0.006 * S, 0.014 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const finialBaseGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.020 * S, 0.022 * S],
    [0.012 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const finialBase = markNamedPart(makeMesh('kettle_lid_finial_base', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.lidDomeH - 0.005 * S, lidCenterZ);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const finialGem = makeMesh('kettle_lid_finial_gem', finialGemGeo, matEmber, false);
  finialGem.position.set(0, L.lidDomeH + 0.032 * S, lidCenterZ);
  lidOffset.add(finialGem);
  finialGemGeo.dispose();

  const ventGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 10);
  const ventMesh = makeMesh('kettle_lid_steam_vent', ventGeo, matBrass);
  ventMesh.rotation.x = Math.PI / 2;
  ventMesh.position.set(L.rLid * 0.44, L.lidDomeH * 0.72, lidCenterZ + L.rLid * 0.24);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // 6. Optional cast-iron ember trivet stand (hasTrivetStand structure knob)
  if (hasTrivetStand) {
    const trivetRingGeo = new THREE.TorusGeometry(L.rTrivetRing, 0.013 * S, 8, lodSeg(24, 14));
    const trivetRing = markNamedPart(makeMesh('trivet_top_ring', trivetRingGeo, matIronDark));
    trivetRing.rotation.x = Math.PI / 2;
    trivetRing.position.set(0, L.trivetH, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const lowerRingGeo = new THREE.TorusGeometry(L.rTrivetRing * 0.94, 0.009 * S, 8, lodSeg(20, 12));
    const lowerRing = makeMesh('trivet_lower_ring', lowerRingGeo, matIronDark);
    lowerRing.rotation.x = Math.PI / 2;
    lowerRing.position.set(0, L.trivetH * 0.34, 0);
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    const restTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    const padGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.018 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 10);

    for (let i = 0; i < 3; i++) {
      const ang = (i * 120 + 60) * (Math.PI / 180);
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const legPts = [
        [sx * L.rTrivetRing, L.trivetH, sz * L.rTrivetRing],
        [sx * (L.rTrivetRing * 1.12), L.trivetH * 0.62, sz * (L.rTrivetRing * 1.12)],
        [sx * (L.rTrivetRing * 1.06), L.trivetH * 0.22, sz * (L.rTrivetRing * 1.06)],
        [sx * (L.rTrivetRing * 1.16), 0.008 * S, sz * (L.rTrivetRing * 1.16)]
      ];
      const legGeo = makeTaperedTube(legPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.014 * S], 10, 8, {
        profile: 'round', capEnds: true
      });
      const legMesh = makeMesh(`trivet_leg_${i + 1}`, legGeo, matIronDark);
      animGroup.add(legMesh);
      legGeo.dispose();

      const footPad = makeMesh(`trivet_foot_pad_${i + 1}`, padGeo, matBrass);
      footPad.position.set(sx * (L.rTrivetRing * 1.16), 0, sz * (L.rTrivetRing * 1.16));
      animGroup.add(footPad);

      const restTab = makeMesh(`trivet_support_tab_${i + 1}`, restTabGeo, matBrass);
      restTab.position.set(sx * (L.rTrivetRing - 0.014 * S), L.trivetH + 0.002 * S, sz * (L.rTrivetRing - 0.014 * S));
      restTab.rotation.y = ang;
      animGroup.add(restTab);
    }
    restTabGeo.dispose();
    padGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rTrivetRing * 0.56, 0.006 * S],
      [L.rTrivetRing * 0.88, 0.032 * S],
      [L.rTrivetRing * 0.92, 0.044 * S],
      [L.rTrivetRing * 0.82, 0.044 * S],
      [L.rTrivetRing * 0.54, 0.016 * S],
      [0, 0.014 * S]
    ], lodSeg(20, 12));
    const bowlMesh = markNamedPart(makeMesh('trivet_ember_bowl', bowlGeo, matIronDark));
    bowlMesh.position.set(0, L.trivetH * 0.24, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const coalGeo = makeSmoothBlob(L.rTrivetRing * 0.58, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 13
    });
    const coalMesh = makeMesh('trivet_charcoal_bed', coalGeo, matCharcoal);
    coalMesh.position.set(0, L.trivetH * 0.44, 0);
    animGroup.add(coalMesh);
    coalGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const emberSpots = [
      [0, 0.012, 0],
      [-0.042, 0.006, 0.028],
      [0.044, 0.008, 0.022],
      [-0.024, 0.005, -0.040],
      [0.032, 0.007, -0.034]
    ];
    for (let i = 0; i < emberSpots.length; i++) {
      const [ex, ey, ez] = emberSpots[i];
      const ember = makeMesh(`trivet_ember_coal_${i + 1}`, emberGeo, matEmber, false);
      ember.position.set(ex * S, L.trivetH * 0.50 + ey * S, ez * S);
      ember.rotation.set(0.4 * (i + 1), 0.9 * (i + 1), 0.3 * (i + 1));
      ember.scale.set(1.1, 0.72, 0.95);
      animGroup.add(ember);
    }
    emberGeo.dispose();
  }

  // 7. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.kettleBaseY + L.bellyH * 0.64, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.finialH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spoutTipY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_kettle_body',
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