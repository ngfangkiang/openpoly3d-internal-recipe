// Asset: spoked_wooden_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi spoked wooden wagon wheel with turned nave hub, segmented beveled felloes, forged iron tire, strakes & rotary axle pivot.
// Rig: rotary_mechanism (rotor_pivot at wheel center, Z-axis spin) | Align: bottom-only

export const meta = {
  id: 'spoked_wooden_wheel',
  name: 'Spoked Wooden Wheel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_prop', 'crafting_component', 'customizable_colorway'],
  sceneTags: ['wheel', 'wagon', 'wood', 'medieval', 'farm', 'crafting', 'prop', 'spoked'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    axle_center: 'Central hub axle bore for mounting onto carts, axles, or wall brackets',
    top_stack: 'Top rim crest for hanging lanterns, ropes, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'frontier_pine', 'charred_ironwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasIronTire: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Wagon Wheel',
      values: { colorway: 'aged_oak', accentColor: '', wheelDiameter: 1.15, spokeCount: 8, hasIronTire: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Handcart Wheel',
      values: { colorway: 'frontier_pine', accentColor: '', wheelDiameter: 0.85, spokeCount: 6, hasIronTire: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Carriage Wheel',
      values: { colorway: 'charred_ironwood', accentColor: '', wheelDiameter: 1.45, spokeCount: 12, hasIronTire: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runed Mill Wheel',
      values: { colorway: 'charred_ironwood', accentColor: '#FF9E2C', wheelDiameter: 1.20, spokeCount: 10, hasIronTire: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rustic Timber Wheel',
      values: { colorway: 'frontier_pine', accentColor: '#D4A24C', wheelDiameter: 1.05, spokeCount: 6, hasIronTire: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'wooden_storage_barrel',
    'iron_axle_assembly',
    'timber_cart_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'frontier_pine', 'charred_ironwood'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.85, 1.45, 1.15);
  const spokeCount = Math.round(clampInt(options.spokeCount, 6, 12, 8) / 2) * 2;
  const hasIronTire = options.hasIronTire !== undefined ? Boolean(options.hasIronTire) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, spokeCount, hasIronTire, nightMode, scale: scaleVal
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
    aged_oak:         { woodMain: '#9C6B3F', woodWarm: '#B07B4B', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', rune: '#FF9E2C' },
    frontier_pine:    { woodMain: '#B98A54', woodWarm: '#CCA06A', woodDark: '#875C34', iron: '#4A525D', brass: '#DFB15B', leather: '#6B4628', rune: '#FFB347' },
    charred_ironwood: { woodMain: '#5C4636', woodWarm: '#6E5543', woodDark: '#3E2E24', iron: '#2F353E', brass: '#C99642', leather: '#442D1E', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rOuter = (wheelDiameter * 0.5) * S;
  const tireThick = hasIronTire ? 0.022 * S : 0.0;
  const rFelloeOuter = rOuter - tireThick;
  const felloeRadialH = rOuter * 0.165;
  const rFelloeInner = rFelloeOuter - felloeRadialH;
  const rimDepth = rOuter * 0.205;
  const hubLen = rimDepth * 2.15;
  const rHubMid = rOuter * 0.215;
  const rHubEnd = rOuter * 0.142;
  const rAxleBore = rOuter * 0.058;
  const rSpokeBase = rOuter * 0.044;
  const rSpokeMid = rOuter * 0.036;
  const rSpokeTip = rOuter * 0.030;
  const felloeCount = Math.max(3, spokeCount / 2);
  const centerY = rOuter;

  const L = strictLayout({
    S, rOuter, tireThick, rFelloeOuter, felloeRadialH, rFelloeInner,
    rimDepth, hubLen, rHubMid, rHubEnd, rAxleBore,
    rSpokeBase, rSpokeMid, rSpokeTip,
    spokeCount, felloeCount, hasIronTire, centerY
  });

  const matWoodMain = makeMat('mat_wheel_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodWarm = makeMat('mat_wheel_wood_warm', 'wood_natural', {
    color: pal.woodWarm, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_wheel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03,
    aoAxis: 'radial_y', microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_wheel_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRune = makeMat('mat_wheel_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_wheel_wood_main) matByName.mat_wheel_wood_main.color.set(p.woodMain);
    if (matByName.mat_wheel_wood_warm) matByName.mat_wheel_wood_warm.color.set(p.woodWarm);
    if (matByName.mat_wheel_wood_dark) matByName.mat_wheel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_leather) matByName.mat_wheel_leather.color.set(p.leather);
    if (matByName.mat_wheel_rune) {
      matByName.mat_wheel_rune.color.set(rCol);
      setDayEmissive(matByName.mat_wheel_rune, rCol, 0.12);
      setNightEmissive(matByName.mat_wheel_rune, rCol, 1.35);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, 0], {
    role: 'wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));

  // 1. Turned Wooden Nave (Hub)
  const hubFrontZ = L.hubLen * 0.52;
  const hubBackZ = -L.hubLen * 0.48;
  const hubProfile = [
    [0, hubBackZ],
    [L.rHubEnd * 0.88, hubBackZ],
    [L.rHubEnd, hubBackZ + L.hubLen * 0.04],
    [L.rHubEnd * 1.03, hubBackZ + L.hubLen * 0.15],
    [L.rHubEnd * 0.95, hubBackZ + L.hubLen * 0.22],
    [L.rHubMid * 0.96, -L.rimDepth * 0.52],
    [L.rHubMid, -L.rimDepth * 0.30],
    [L.rHubMid * 1.02, 0],
    [L.rHubMid, L.rimDepth * 0.30],
    [L.rHubMid * 0.96, L.rimDepth * 0.52],
    [L.rHubEnd * 0.96, hubFrontZ - L.hubLen * 0.22],
    [L.rHubEnd * 1.04, hubFrontZ - L.hubLen * 0.14],
    [L.rHubEnd, hubFrontZ - L.hubLen * 0.04],
    [L.rHubEnd * 0.86, hubFrontZ],
    [0, hubFrontZ]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(24, 14), null, 42);
  const hubMesh = markNamedPart(makeMesh('wheel_hub_wood', hubGeo, matWoodDark));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  // Front & Back Axle Bore Collars + Front Brass Boss Cap
  const capGeoF = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHubEnd * 0.72, 0],
    [L.rHubEnd * 0.76, 0.014 * S],
    [L.rHubEnd * 0.64, 0.028 * S],
    [L.rAxleBore * 1.15, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(18, 12), null, 35));
  const capMeshF = markNamedPart(makeMesh('wheel_hub_cap_f', capGeoF, matBrass));
  capMeshF.rotation.x = Math.PI * 0.5;
  capMeshF.position.set(0, 0, hubFrontZ - 0.008 * S);
  rotorPivot.add(capMeshF);
  capGeoF.dispose();

  const capGeoB = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHubEnd * 0.74, 0],
    [L.rHubEnd * 0.76, 0.016 * S],
    [L.rAxleBore * 1.25, 0.022 * S],
    [L.rAxleBore * 0.85, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10), null, 35));
  const capMeshB = markNamedPart(makeMesh('wheel_hub_cap_b', capGeoB, matIron));
  capMeshB.rotation.x = -Math.PI * 0.5;
  capMeshB.position.set(0, 0, hubBackZ + 0.008 * S);
  rotorPivot.add(capMeshB);
  capGeoB.dispose();

  // Localized Emissive Accent Ring recessed around Front Brass Cap (<= 5% surface area)
  const runeRingGeo = new THREE.TorusGeometry(L.rHubEnd * 0.56, 0.0075 * S, 8, lodSeg(20, 12));
  const runeRingMesh = markNamedPart(makeMesh('wheel_hub_rune_ring', runeRingGeo, matRune, false));
  runeRingMesh.position.set(0, 0, hubFrontZ + 0.022 * S);
  rotorPivot.add(runeRingMesh);
  runeRingGeo.dispose();

  // Circular Wheelwright Medallion Decal on Front Hub Cap
  const matHubDecal = makeCanvasDecal('mat_wheel_hub_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.46;
    ctx2d.fillStyle = '#3B2816';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

  const decalDiam = L.rHubEnd * 0.96;
  mountSurfaceDecal('wheel_hub_medallion', capMeshF, matHubDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  // Forged Iron Hub Bands & Linchpin when hasIronTire is active
  if (L.hasIronTire) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rHubEnd * 0.98, -0.016 * S],
      [L.rHubEnd * 1.11, -0.016 * S],
      [L.rHubEnd * 1.12, 0.016 * S],
      [L.rHubEnd * 0.98, 0.016 * S]
    ], lodSeg(20, 12), null, 30));

    const hubBandF = markNamedPart(makeMesh('wheel_hub_band_f', hoopGeo, matIron));
    hubBandF.rotation.x = Math.PI * 0.5;
    hubBandF.position.set(0, 0, hubFrontZ - L.hubLen * 0.13);
    rotorPivot.add(hubBandF);

    const hubBandB = markNamedPart(makeMesh('wheel_hub_band_b', hoopGeo, matIron));
    hubBandB.rotation.x = Math.PI * 0.5;
    hubBandB.position.set(0, 0, hubBackZ + L.hubLen * 0.13);
    rotorPivot.add(hubBandB);
    hoopGeo.dispose();

    const linchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rHubEnd * 1.25, 0.018 * S, 0.005 * S, 1, 2.5));
    const linchMesh = markNamedPart(makeMesh('wheel_hub_linchpin', linchGeo, matIron));
    linchMesh.position.set(L.rHubEnd * 0.22, 0.018 * S, hubFrontZ - L.hubLen * 0.04);
    linchMesh.rotation.z = -0.22;
    rotorPivot.add(linchMesh);
    linchGeo.dispose();
  }

  // 2. Sculpted Turned Wooden Spokes
  const spokeStartY = L.rHubMid - 0.028 * S;
  const spokeEndY = L.rFelloeInner + 0.028 * S;
  const spokeSpan = spokeEndY - spokeStartY;
  const spokeProfile = [
    [0, spokeStartY],
    [L.rSpokeBase * 1.12, spokeStartY],
    [L.rSpokeBase * 1.12, spokeStartY + spokeSpan * 0.10],
    [L.rSpokeBase * 0.86, spokeStartY + spokeSpan * 0.16],
    [L.rSpokeBase * 1.04, spokeStartY + spokeSpan * 0.21],
    [L.rSpokeMid * 0.94, spokeStartY + spokeSpan * 0.28],
    [L.rSpokeMid * 1.05, spokeStartY + spokeSpan * 0.54],
    [L.rSpokeTip * 0.96, spokeStartY + spokeSpan * 0.80],
    [L.rSpokeTip * 1.14, spokeStartY + spokeSpan * 0.88],
    [L.rSpokeTip * 0.92, spokeEndY],
    [0, spokeEndY]
  ];
  const spokeGeo = makeLatheProfile(spokeProfile, lodSeg(12, 8), [1.0, 1.0, 0.86], 42);
  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const sMat = i % 2 === 0 ? matWoodMain : matWoodWarm;
    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, sMat);
    spoke.rotation.z = ang;
    rotorPivot.add(spoke);
  }
  spokeGeo.dispose();

  // Asymmetric Craft Detail: Hand-Tied Leather Repair Wrap on Spoke #2
  const wrapSpokeAng = (1 / L.spokeCount) * Math.PI * 2;
  const wrapBaseR = spokeStartY + spokeSpan * 0.64;
  const wrapGroup = new THREE.Group();
  wrapGroup.name = 'wheel_spoke_leather_wrap';
  wrapGroup.rotation.z = wrapSpokeAng;
  rotorPivot.add(wrapGroup);

  for (let wIdx = 0; wIdx < 3; wIdx++) {
    const wy = wrapBaseR + (wIdx - 1) * 0.022 * S;
    const wrapR = L.rSpokeMid * 1.06;
    const ringPts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      ringPts.push([Math.cos(a) * wrapR, wy + Math.sin(a) * 0.004 * S, Math.sin(a) * wrapR * 0.88]);
    }
    const strapGeo = makeTaperedTube(ringPts, 0.0085 * S, 12, 6, { closed: true, profile: 'strap', aspect: 1.35 });
    const strapMesh = makeMesh(`wheel_spoke_wrap_${wIdx + 1}`, strapGeo, matLeather);
    wrapGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // 3. Segmented Beveled Wooden Felloe Rim
  const segArc = (Math.PI * 2) / L.felloeCount;
  const seamGapRad = 0.012;
  const arcSteps = lodSeg(10, 6);

  for (let f = 0; f < L.felloeCount; f++) {
    const a0 = f * segArc + seamGapRad * 0.5;
    const a1 = (f + 1) * segArc - seamGapRad * 0.5;
    const pts = [];
    for (let k = 0; k <= arcSteps; k++) {
      const a = a0 + (a1 - a0) * (k / arcSteps);
      pts.push([Math.cos(a) * L.rFelloeOuter, Math.sin(a) * L.rFelloeOuter]);
    }
    for (let k = arcSteps; k >= 0; k--) {
      const a = a0 + (a1 - a0) * (k / arcSteps);
      pts.push([Math.cos(a) * L.rFelloeInner, Math.sin(a) * L.rFelloeInner]);
    }
    const depthJitter = (rand() - 0.5) * 0.003 * S;
    const felloeGeo = makeBeveledExtrude(pts, L.rimDepth + depthJitter, 0.009 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 2,
      bevelHighlight: 0.14
    });
    const fMat = f % 2 === 0 ? matWoodMain : matWoodWarm;
    const felloeMesh = makeMesh(`wheel_felloe_${f + 1}`, felloeGeo, fMat);
    if (f === 0) markNamedPart(felloeMesh);
    rotorPivot.add(felloeMesh);
    felloeGeo.dispose();
  }

  // 4. Forged Iron Outer Tire Band, Joint Strakes & Rivets (or Wooden Joint Cleats when hasIronTire === false)
  const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
  const rMidRim = (L.rFelloeOuter + L.rFelloeInner) * 0.5;

  if (L.hasIronTire) {
    const tireSegs = lodSeg(36, 20);
    const outerPts = [];
    const innerPts = [];
    for (let k = 0; k < tireSegs; k++) {
      const a = (k / tireSegs) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
    }
    for (let k = tireSegs - 1; k >= 0; k--) {
      const a = (k / tireSegs) * Math.PI * 2;
      innerPts.push([Math.cos(a) * (L.rFelloeOuter - 0.005 * S), Math.sin(a) * (L.rFelloeOuter - 0.005 * S)]);
    }
    const tireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimDepth - 0.014 * S, 0.006 * S, {
      axis: 'z',
      bevelSegments: 2,
      holes: [innerPts]
    }));
    const tireMesh = markNamedPart(makeMesh('wheel_iron_tire', tireGeo, matIron));
    rotorPivot.add(tireMesh);
    tireGeo.dispose();

    const strakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.felloeRadialH * 0.74,
      0.068 * S,
      0.016 * S,
      0.005 * S,
      1,
      roleProfile.smoothness
    ));

    for (let f = 0; f < L.felloeCount; f++) {
      const aJoint = f * segArc;
      const jx = Math.cos(aJoint) * rMidRim;
      const jy = Math.sin(aJoint) * rMidRim;
      for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const strake = makeMesh(`wheel_strake_${f + 1}_${tag}`, strakeGeo, matIron);
        strake.position.set(jx, jy, sz * (L.rimDepth * 0.5 + 0.004 * S));
        strake.rotation.z = aJoint;
        rotorPivot.add(strake);

        for (const rOff of [-0.018 * S, 0.018 * S]) {
          const rx = jx - Math.sin(aJoint) * rOff;
          const ry = jy + Math.cos(aJoint) * rOff;
          const rivet = makeMesh(`wheel_rivet_${f + 1}_${tag}_${rOff > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
          rivet.position.set(rx, ry, sz * (L.rimDepth * 0.5 + 0.012 * S));
          rotorPivot.add(rivet);
        }
      }
    }
    strakeGeo.dispose();
  } else {
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.felloeRadialH * 0.62,
      0.064 * S,
      0.016 * S,
      0.006 * S,
      1,
      roleProfile.smoothness
    ));
    for (let f = 0; f < L.felloeCount; f++) {
      const aJoint = f * segArc;
      const jx = Math.cos(aJoint) * rMidRim;
      const jy = Math.sin(aJoint) * rMidRim;
      for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const cleat = makeMesh(`wheel_timber_cleat_${f + 1}_${tag}`, cleatGeo, matWoodDark);
        cleat.position.set(jx, jy, sz * (L.rimDepth * 0.5 + 0.004 * S));
        cleat.rotation.z = aJoint;
        rotorPivot.add(cleat);

        const peg = makeMesh(`wheel_timber_peg_${f + 1}_${tag}`, rivetGeo, matBrass);
        peg.position.set(jx, jy, sz * (L.rimDepth * 0.5 + 0.012 * S));
        rotorPivot.add(peg);
      }
    }
    cleatGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Sockets & Analytical Collider
  addSocket('axle_center', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.rOuter * 2, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_wheel',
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