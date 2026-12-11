// Asset: hanging_macrame_planter | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy boho hanging macrame planter with turned wood ring, diamond-knotted cotton cords, ceramic pot, cascading vines & fairy lights.

export const meta = {
  id: 'hanging_macrame_planter',
  name: 'Hanging Macrame Planter',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_hanging_decor', 'botanical_accent', 'customizable_colorway', 'night_ambient_glow'],
  sceneTags: ['interior', 'planter', 'macrame', 'boho', 'plant', 'hanging', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of planter soil crown for small botanical ornaments or ambient VFX',
    wall_mount: 'Top ceiling rosette anchor point for ceiling beam or hook attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_boho',
      options: ['terracotta_boho', 'sage_ceramic', 'indigo_glaze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cordLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.25,
      step: 0.05
    },
    potDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasTrailingVines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFairyLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Boho Planter',
      values: { colorway: 'terracotta_boho', accentColor: '', cordLength: 0.96, potDiameter: 0.28, hasTrailingVines: true, hasFairyLights: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Sage Mini Pot',
      values: { colorway: 'sage_ceramic', accentColor: '', cordLength: 0.72, potDiameter: 0.22, hasTrailingVines: false, hasFairyLights: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Indigo Cascade',
      values: { colorway: 'indigo_glaze', accentColor: '', cordLength: 1.25, potDiameter: 0.36, hasTrailingVines: true, hasFairyLights: true, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Fairy-Lit Planter',
      values: { colorway: 'terracotta_boho', accentColor: '#FF9E2C', cordLength: 1.02, potDiameter: 0.30, hasTrailingVines: true, hasFairyLights: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Bowl Botanical',
      values: { colorway: 'sage_ceramic', accentColor: '#FFF2A6', cordLength: 0.85, potDiameter: 0.34, hasTrailingVines: true, hasFairyLights: false, nightMode: false }
    }
  },
  relatedAssets: [
    'woven_rattan_armchair',
    'ceramic_floor_planter_stand',
    'boho_macrame_wall_tapestry',
    'warm_brass_pendant_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_boho', 'sage_ceramic', 'indigo_glaze'], 'terracotta_boho');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cordLength = clamp(options.cordLength, 0.72, 1.25, 0.96);
  const potDiameter = clamp(options.potDiameter, 0.22, 0.36, 0.28);
  const hasTrailingVines = options.hasTrailingVines !== undefined ? Boolean(options.hasTrailingVines) : true;
  const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cordLength, potDiameter, hasTrailingVines, hasFairyLights, nightMode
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
    terracotta_boho: {
      pot: '#C66B49', potBand: '#F2E4D0', cord: '#EFE4D2', wood: '#9C6B3F',
      brass: '#D4A24C', soil: '#463325', leaf: '#478C4A', leafLight: '#6EB35E',
      pebble: '#9C988E', glow: '#FF9E2C'
    },
    sage_ceramic: {
      pot: '#86A38E', potBand: '#F7F1E3', cord: '#F4EDE1', wood: '#B58454',
      brass: '#C9A45C', soil: '#3F2F24', leaf: '#3B7D48', leafLight: '#68A85B',
      pebble: '#A8A296', glow: '#FFE28A'
    },
    indigo_glaze: {
      pot: '#36557C', potBand: '#E8D8BE', cord: '#EAE0CE', wood: '#7D512D',
      brass: '#D9A74A', soil: '#3A2C22', leaf: '#3E824F', leafLight: '#64AD64',
      pebble: '#8D959E', glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_boho;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPot = potDiameter * 0.5;
  const potH = potDiameter * 0.82;
  const tasselH = 0.165;
  const potBaseY = tasselH + 0.015;
  const potRimY = potBaseY + potH;
  const hookY = potBaseY + cordLength;
  const rRing = 0.036;
  const ringY = hookY - 0.056;
  const knotTopY = ringY - rRing - 0.014;
  const rCord = 0.0072;
  const rBead = 0.017;

  const L = strictLayout({
    potDiameter, rPot, potH, tasselH, potBaseY, potRimY,
    cordLength, hookY, rRing, ringY, knotTopY, rCord, rBead,
    hasTrailingVines, hasFairyLights
  });

  const potRough = colorway === 'terracotta_boho' ? 0.62 : 0.40;
  const matPot = makeMat('mat_planter_pot', 'primary_surface', {
    color: pal.pot, roughness: potRough, metalness: 0.03,
    microTexture: true, microKind: colorway === 'terracotta_boho' ? 'cork' : 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPotBand = makeMat('mat_planter_band', 'secondary_trim', {
    color: pal.potBand, roughness: 0.44, metalness: 0.03
  });
  const matCord = makeMat('mat_macrame_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_wood_beads', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0
  });
  const matPebble = makeMat('mat_planter_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.78, metalness: 0.02
  });
  const matLeaf = makeMat('mat_foliage_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.46, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeafLight = makeMat('mat_foliage_shoot', 'organic_skin', {
    color: pal.leafLight, roughness: 0.42, metalness: 0.02
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_boho;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_pot) {
      matByName.mat_planter_pot.color.set(p.pot);
      matByName.mat_planter_pot.roughness = applied.colorway === 'terracotta_boho' ? 0.62 : 0.40;
    }
    if (matByName.mat_planter_band) matByName.mat_planter_band.color.set(p.potBand);
    if (matByName.mat_macrame_cord) matByName.mat_macrame_cord.color.set(p.cord);
    if (matByName.mat_wood_beads) matByName.mat_wood_beads.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_pebble) matByName.mat_planter_pebble.color.set(p.pebble);
    if (matByName.mat_foliage_leaf) matByName.mat_foliage_leaf.color.set(p.leaf);
    if (matByName.mat_foliage_shoot) matByName.mat_foliage_shoot.color.set(p.leafLight);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_fairy_bulb, gHex, 1.65);
    }
  });

  // 1. Ceiling Rosette & Brass J-Hook (Static on animGroup)
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.052, 0.008], [0.050, 0.018], [0.036, 0.024], [0, 0.024]
  ], 16);
  const rosetteMesh = markNamedPart(makeMesh('ceiling_rosette', rosetteGeo, matWood));
  rosetteMesh.position.set(0, L.hookY - 0.002, 0);
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  const collarPlateGeo = makeLatheProfile([
    [0, 0], [0.018, 0], [0.020, 0.008], [0.012, 0.012], [0, 0.012]
  ], 12);
  const collarPlate = makeMesh('ceiling_hook_collar', collarPlateGeo, matBrass);
  collarPlate.position.set(0, L.hookY - 0.010, 0);
  animGroup.add(collarPlate);
  collarPlateGeo.dispose();

  const hookPts = [
    [0, L.hookY + 0.006, 0],
    [0, L.hookY - 0.018, 0],
    [0.015, L.hookY - 0.032, 0],
    [0.012, L.hookY - 0.048, 0],
    [-0.006, L.hookY - 0.050, 0],
    [-0.016, L.hookY - 0.038, 0]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, 0.0052, { tubularSeg: 18, radialSeg: 8 }));
  const hookMesh = markNamedPart(makeMesh('ceiling_brass_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // 2. Pendulum Sway Pivot at Wooden Hanging Ring
  const swayPivot = markNamedPart(mountPivotAtLocal('sway_pivot', animGroup, [0, L.ringY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.42 }
  }));
  const toSwayY = (worldY) => worldY - L.ringY;

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0105, 10, 20);
  const ringMesh = markNamedPart(makeMesh('macrame_wood_ring', ringGeo, matWood));
  ringMesh.position.set(0, 0, 0);
  swayPivot.add(ringMesh);
  ringGeo.dispose();

  const topWrapGeo = makeLatheProfile([
    [0, -0.026], [0.017, -0.026], [0.021, -0.018], [0.019, -0.009],
    [0.022, 0.0], [0.019, 0.009], [0.021, 0.018], [0.016, 0.026], [0, 0.026]
  ], 14);
  const topWrap = markNamedPart(makeMesh('macrame_top_knot', topWrapGeo, matCord));
  topWrap.position.set(0, toSwayY(L.knotTopY), 0);
  swayPivot.add(topWrap);
  topWrapGeo.dispose();

  // 3. Hand-Thrown Ceramic / Terracotta Planter Pot (Hollow Rim + Raised Glaze Band + Medallion)
  const rFoot = L.rPot * 0.62;
  const rBelly = L.rPot * 1.04;
  const rInner = L.rPot * 0.86;
  const potPairs = [
    [0, 0],
    [rFoot, 0],
    [rFoot * 1.08, L.potH * 0.14],
    [rBelly, L.potH * 0.46],
    [L.rPot * 1.01, L.potH * 0.80],
    [L.rPot * 1.06, L.potH * 0.90],
    [L.rPot * 1.05, L.potH * 0.98],
    [L.rPot * 0.94, L.potH],
    [rInner, L.potH * 0.97],
    [rInner * 0.96, L.potH * 0.74],
    [0, L.potH * 0.72]
  ];
  const potGeo = makeLatheProfile(potPairs, 24);
  const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
  potMesh.position.set(0, toSwayY(L.potBaseY), 0);
  swayPivot.add(potMesh);
  potGeo.dispose();

  const bandGeo = makeLatheProfile([
    [L.rPot * 0.99, L.potH * 0.58],
    [rBelly + 0.0045, L.potH * 0.60],
    [rBelly + 0.0045, L.potH * 0.72],
    [L.rPot * 0.99, L.potH * 0.74]
  ], 24);
  const bandMesh = markNamedPart(makeMesh('planter_pot_band', bandGeo, matPotBand));
  bandMesh.position.set(0, toSwayY(L.potBaseY), 0);
  swayPivot.add(bandMesh);
  bandGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_pot_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F5EAD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9C5133';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C66B49';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.70, cy + Math.sin(a) * r * 0.70);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#478C4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, roughness: 0.48, metalness: 0.04, clipCircle: true });
  mountSurfaceDecal('planter_front_medallion', potMesh, matMedallion, [L.potDiameter * 0.26, L.potDiameter * 0.26], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -L.potH * 0.04],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: swayPivot
  });

  // 4. 4-Strand Macrame Suspension Cords, Turned Wood Beads & Diamond Cross-Netting
  const beadGeo = makeLatheProfile([
    [0, -0.015], [0.008, -0.015], [L.rBead, -0.008], [L.rBead * 1.04, 0],
    [L.rBead, 0.008], [0.008, 0.015], [0, 0.015]
  ], 12);
  const knotNodeGeo = makeSmoothBlob(0.0135, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.12, seed: 11 });

  const spanH = L.knotTopY - L.potRimY;
  const upperMidY = L.potRimY + spanH * 0.62;
  const lowerMidY = L.potRimY + spanH * 0.26;
  const rUpperMid = L.rPot * 0.42;
  const rLowerMid = L.rPot * 0.88;
  const rRimCord = L.rPot * 1.07;
  const rBellyCord = rBelly + L.rCord * 0.85;
  const potMidY = L.potBaseY + L.potH * 0.48;
  const botKnotY = L.potBaseY - 0.014;

  const strandAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const strandNodes = [];

  for (let i = 0; i < 4; i++) {
    const ang = strandAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [
      [ca * 0.012, toSwayY(L.knotTopY + 0.012), sa * 0.012],
      [ca * rUpperMid, toSwayY(upperMidY), sa * rUpperMid],
      [ca * rLowerMid, toSwayY(lowerMidY), sa * rLowerMid],
      [ca * rRimCord, toSwayY(L.potRimY), sa * rRimCord],
      [ca * rBellyCord, toSwayY(potMidY), sa * rBellyCord],
      [ca * (rFoot + 0.012), toSwayY(L.potBaseY + 0.015), sa * (rFoot + 0.012)],
      [ca * 0.012, toSwayY(botKnotY), sa * 0.012]
    ];
    const cordGeo = makeTaperedTube(pts, L.rCord, { tubularSeg: 26, radialSeg: 7 });
    const cordMesh = markNamedPart(makeMesh(`macrame_cord_${i + 1}`, cordGeo, matCord));
    swayPivot.add(cordMesh);
    cordGeo.dispose();

    const beadMesh = makeMesh(`macrame_wood_bead_${i + 1}`, beadGeo, matWood);
    beadMesh.position.set(ca * rUpperMid, toSwayY(upperMidY), sa * rUpperMid);
    beadMesh.rotation.set(sa * 0.24, 0, -ca * 0.24);
    swayPivot.add(beadMesh);

    const upperKnot = makeMesh(`macrame_upper_knot_${i + 1}`, knotNodeGeo, matCord);
    upperKnot.position.set(ca * rLowerMid, toSwayY(lowerMidY), sa * rLowerMid);
    swayPivot.add(upperKnot);

    const rimKnot = makeMesh(`macrame_rim_knot_${i + 1}`, knotNodeGeo, matCord);
    rimKnot.position.set(ca * rRimCord, toSwayY(L.potRimY), sa * rRimCord);
    swayPivot.add(rimKnot);

    strandNodes.push({ ang, ca, sa });
  }

  // Diamond macrame cross-netting between adjacent cords
  const crossMidY = L.potRimY + (lowerMidY - L.potRimY) * 0.5;
  const crossPotY = L.potBaseY + L.potH * 0.34;
  for (let i = 0; i < 4; i++) {
    const a = strandNodes[i];
    const b = strandNodes[(i + 1) % 4];
    const midAng = a.ang + Math.PI * 0.25;
    const cm = Math.cos(midAng);
    const sm = Math.sin(midAng);

    const rDiamondTop = L.rPot * 0.98;
    const rDiamondPot = rBelly + L.rCord * 0.85;

    const webUpper1 = makeTaperedTube([
      [a.ca * rLowerMid, toSwayY(lowerMidY), a.sa * rLowerMid],
      [cm * rDiamondTop, toSwayY(crossMidY), sm * rDiamondTop],
      [b.ca * rRimCord, toSwayY(L.potRimY), b.sa * rRimCord]
    ], L.rCord * 0.82, { tubularSeg: 10, radialSeg: 6 });
    swayPivot.add(makeMesh(`macrame_web_upper_a_${i + 1}`, webUpper1, matCord));
    webUpper1.dispose();

    const webUpper2 = makeTaperedTube([
      [b.ca * rLowerMid, toSwayY(lowerMidY), b.sa * rLowerMid],
      [cm * rDiamondTop, toSwayY(crossMidY), sm * rDiamondTop],
      [a.ca * rRimCord, toSwayY(L.potRimY), a.sa * rRimCord]
    ], L.rCord * 0.82, { tubularSeg: 10, radialSeg: 6 });
    swayPivot.add(makeMesh(`macrame_web_upper_b_${i + 1}`, webUpper2, matCord));
    webUpper2.dispose();

    const midDiamondKnot = makeMesh(`macrame_diamond_knot_${i + 1}`, knotNodeGeo, matCord);
    midDiamondKnot.position.set(cm * rDiamondTop, toSwayY(crossMidY), sm * rDiamondTop);
    swayPivot.add(midDiamondKnot);

    const webLower1 = makeTaperedTube([
      [a.ca * rRimCord, toSwayY(L.potRimY), a.sa * rRimCord],
      [cm * rDiamondPot, toSwayY(crossPotY), sm * rDiamondPot],
      [b.ca * (rFoot + 0.012), toSwayY(L.potBaseY + 0.015), b.sa * (rFoot + 0.012)]
    ], L.rCord * 0.78, { tubularSeg: 12, radialSeg: 6 });
    swayPivot.add(makeMesh(`macrame_web_lower_a_${i + 1}`, webLower1, matCord));
    webLower1.dispose();

    const webLower2 = makeTaperedTube([
      [b.ca * rRimCord, toSwayY(L.potRimY), b.sa * rRimCord],
      [cm * rDiamondPot, toSwayY(crossPotY), sm * rDiamondPot],
      [a.ca * (rFoot + 0.012), toSwayY(L.potBaseY + 0.015), a.sa * (rFoot + 0.012)]
    ], L.rCord * 0.78, { tubularSeg: 12, radialSeg: 6 });
    swayPivot.add(makeMesh(`macrame_web_lower_b_${i + 1}`, webLower2, matCord));
    webLower2.dispose();
  }
  beadGeo.dispose();
  knotNodeGeo.dispose();

  // 5. Bottom Gathering Knot & Sculpted Cotton Tassel
  const botWrapGeo = makeLatheProfile([
    [0, -0.022], [0.020, -0.022], [0.024, -0.012], [0.021, 0],
    [0.024, 0.012], [0.019, 0.022], [0, 0.022]
  ], 14);
  const botWrap = markNamedPart(makeMesh('macrame_bottom_knot', botWrapGeo, matCord));
  botWrap.position.set(0, toSwayY(botKnotY), 0);
  swayPivot.add(botWrap);
  botWrapGeo.dispose();

  const tasselCoreGeo = makeLatheProfile([
    [0, 0], [0.024, 0.008], [0.032, 0.038], [0.025, 0.095], [0.016, L.tasselH - 0.022], [0, L.tasselH - 0.018]
  ], 14);
  const tasselCore = markNamedPart(makeMesh('macrame_tassel_core', tasselCoreGeo, matCord));
  tasselCore.position.set(0, toSwayY(0.012), 0);
  swayPivot.add(tasselCore);
  tasselCoreGeo.dispose();

  for (let t = 0; t < 6; t++) {
    const tang = (t / 6) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const flare = 0.026 + rand() * 0.010;
    const tLen = L.tasselH - 0.025 + (rand() - 0.5) * 0.018;
    const tuftGeo = makeTaperedTube([
      [Math.cos(tang) * 0.010, toSwayY(botKnotY - 0.012), Math.sin(tang) * 0.010],
      [Math.cos(tang) * flare * 0.72, toSwayY(botKnotY - tLen * 0.52), Math.sin(tang) * flare * 0.72],
      [Math.cos(tang) * flare, toSwayY(Math.max(0.010, botKnotY - tLen)), Math.sin(tang) * flare]
    ], [0.0068, 0.0052, 0.0032], { tubularSeg: 8, radialSeg: 6 });
    swayPivot.add(makeMesh(`macrame_tassel_strand_${t + 1}`, tuftGeo, matCord));
    tuftGeo.dispose();
  }

  // 6. Potting Soil Mound, River Pebbles & Lush Crown Rosette Foliage
  const soilGeo = makeSmoothBlob(rInner * 0.96, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 5
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, toSwayY(L.potRimY - 0.024), 0);
  swayPivot.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.016, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.9, seed: 19 });
  for (let p = 0; p < 5; p++) {
    const pang = (p / 5) * Math.PI * 2 + 0.35;
    const pr = rInner * (0.38 + (p % 2) * 0.24);
    const peb = makeMesh(`planter_pebble_${p + 1}`, pebbleGeo, matPebble);
    peb.position.set(Math.cos(pang) * pr, toSwayY(L.potRimY - 0.010), Math.sin(pang) * pr);
    peb.rotation.set((rand() - 0.5) * 0.3, pang, (rand() - 0.5) * 0.3);
    swayPivot.add(peb);
  }
  pebbleGeo.dispose();

  const leafPts = [
    [0, 0], [0.026, 0.016], [0.034, 0.048], [0.018, 0.088],
    [0, 0.110], [-0.018, 0.088], [-0.034, 0.048], [-0.026, 0.016]
  ];
  const crownLeafGeo = makeBeveledExtrude(leafPts, 0.006, 0.0025, {
    axis: 'z', cornerRadius: 0.010, bevelSegments: 1
  });
  const crownBaseY = toSwayY(L.potRimY - 0.016);

  for (let k = 0; k < 10; k++) {
    const isInner = k < 4;
    const ang = isInner ? (k / 4) * Math.PI * 2 + 0.4 : ((k - 4) / 6) * Math.PI * 2 + (rand() - 0.5) * 0.2;
    const sc = (isInner ? 0.78 : 1.08) * (L.potDiameter / 0.28);
    const rStart = isInner ? 0.018 : 0.044;
    const leafMat = isInner ? matLeafLight : matLeaf;
    const leaf = makeMesh(`plant_crown_leaf_${k + 1}`, crownLeafGeo, leafMat);
    leaf.position.set(Math.cos(ang) * rStart, crownBaseY + (isInner ? 0.016 : 0.008), Math.sin(ang) * rStart);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
    leaf.rotation.x = isInner ? 0.55 + rand() * 0.15 : 1.05 + rand() * 0.22;
    leaf.rotation.z = (rand() - 0.5) * 0.22;
    leaf.scale.set(sc, sc, sc);
    swayPivot.add(leaf);
  }

  // 7. Cascading Trailing Pothos / Ivy Vines (Structure Toggle: hasTrailingVines)
  if (L.hasTrailingVines) {
    const smallLeafGeo = makeBeveledExtrude([
      [0, 0], [0.018, 0.010], [0.023, 0.030], [0.012, 0.056],
      [0, 0.068], [-0.012, 0.056], [-0.023, 0.030], [-0.018, 0.010]
    ], 0.0045, 0.0018, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });

    const vineSpecs = [
      { ang: 0.05, drop: L.potH * 1.48, sway: 0.032, leaves: 5 },
      { ang: 1.08, drop: L.potH * 1.18, sway: -0.028, leaves: 4 },
      { ang: 2.12, drop: L.potH * 1.38, sway: 0.026, leaves: 5 },
      { ang: 3.18, drop: L.potH * 1.24, sway: -0.024, leaves: 4 },
      { ang: 4.28, drop: L.potH * 1.54, sway: 0.030, leaves: 5 },
      { ang: 5.36, drop: L.potH * 1.08, sway: -0.022, leaves: 4 }
    ];

    for (let v = 0; v < vineSpecs.length; v++) {
      const vs = vineSpecs[v];
      const ca = Math.cos(vs.ang);
      const sa = Math.sin(vs.ang);
      const tx = -sa;
      const tz = ca;
      const rEdge = L.rPot * 1.08;
      const rHang = rBelly + 0.028;

      const vPts = [
        [ca * rInner * 0.52, toSwayY(L.potRimY - 0.018), sa * rInner * 0.52],
        [ca * rEdge, toSwayY(L.potRimY + 0.018), sa * rEdge],
        [ca * rHang + tx * vs.sway * 0.5, toSwayY(L.potRimY - vs.drop * 0.34), sa * rHang + tz * vs.sway * 0.5],
        [ca * (rHang + 0.012) - tx * vs.sway * 0.6, toSwayY(L.potRimY - vs.drop * 0.68), sa * (rHang + 0.012) - tz * vs.sway * 0.6],
        [ca * (rHang - 0.008) + tx * vs.sway * 0.3, toSwayY(L.potRimY - vs.drop), sa * (rHang - 0.008) + tz * vs.sway * 0.3]
      ];
      const stemGeo = makeTaperedTube(vPts, [0.0052, 0.0044, 0.0036, 0.0028, 0.0020], { tubularSeg: 18, radialSeg: 5 });
      const stemMesh = markNamedPart(makeMesh(`trailing_vine_stem_${v + 1}`, stemGeo, matLeaf));
      swayPivot.add(stemMesh);
      stemGeo.dispose();

      for (let lf = 0; lf < vs.leaves; lf++) {
        const u = (lf + 1) / (vs.leaves + 0.35);
        const segIdx = Math.min(3, Math.floor(u * 3) + 1);
        const segT = (u * 3) - Math.floor(u * 3);
        const p0 = vPts[segIdx];
        const p1 = vPts[Math.min(4, segIdx + 1)];
        const lx = p0[0] + (p1[0] - p0[0]) * segT;
        const ly = p0[1] + (p1[1] - p0[1]) * segT;
        const lz = p0[2] + (p1[2] - p0[2]) * segT;
        const sideFlip = lf % 2 === 0 ? 1 : -1;
        const lfScale = (1.05 - u * 0.42) * (L.potDiameter / 0.28);
        const vLeaf = makeMesh(`trailing_vine_${v + 1}_leaf_${lf + 1}`, smallLeafGeo, lf === vs.leaves - 1 ? matLeafLight : matLeaf);
        vLeaf.position.set(lx, ly, lz);
        vLeaf.rotation.order = 'YXZ';
        vLeaf.rotation.y = Math.atan2(ca, sa) + sideFlip * 0.55;
        vLeaf.rotation.x = 1.72 + (rand() - 0.5) * 0.28;
        vLeaf.rotation.z = sideFlip * 0.38;
        vLeaf.scale.set(lfScale, lfScale, lfScale);
        swayPivot.add(vLeaf);
      }
    }
    smallLeafGeo.dispose();
  }
  crownLeafGeo.dispose();

  // 8. Delicate Copper Fairy Lights (Structure Toggle: hasFairyLights)
  if (L.hasFairyLights) {
    const wirePts = [];
    const wireSteps = 18;
    const wireTopY = upperMidY;
    const wireBotY = L.potRimY - L.potH * 0.14;
    for (let s = 0; s <= wireSteps; s++) {
      const t = s / wireSteps;
      const a = t * Math.PI * 3.4 + 0.35;
      const wy = wireTopY + (wireBotY - wireTopY) * t;
      const wr = rUpperMid + (rRimCord + 0.008 - rUpperMid) * Math.pow(t, 0.85);
      wirePts.push([Math.cos(a) * wr, toSwayY(wy), Math.sin(a) * wr]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0022, { tubularSeg: 32, radialSeg: 5 });
    const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matBrass));
    swayPivot.add(wireMesh);
    wireGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.0095, 8, 6);
    const capGeo = makeRoundedBox(0.008, 0.009, 0.008, 0.002, 1, 2.4);
    for (let b = 1; b <= 10; b++) {
      const idx = Math.min(wirePts.length - 1, Math.round((b / 10.5) * (wirePts.length - 1)));
      const bp = wirePts[idx];
      const cap = makeMesh(`fairy_bulb_cap_${b}`, capGeo, matBrass, false);
      cap.position.set(bp[0], bp[1] - 0.003, bp[2]);
      const bulb = makeMesh(`fairy_bulb_${b}`, bulbGeo, matBulb, false);
      bulb.position.set(bp[0], bp[1] - 0.011, bp[2]);
      swayPivot.add(cap, bulb);
    }
    bulbGeo.dispose();
    capGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', swayPivot, [0, toSwayY(L.potRimY + 0.02), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.hookY + 0.022, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(swayPivot, {
    name: 'col_planter_body',
    type: 'capsule',
    parentNode: swayPivot,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([rosetteMesh, hookMesh], {
    name: 'col_ceiling_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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