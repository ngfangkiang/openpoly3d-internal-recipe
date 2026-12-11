// Asset: ornate_brass_door_knocker | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted ornate baroque brass door knocker with hinged striker ring, optional sculpted lion-head boss, dark-oak backing plaque, and engraved heraldic decal.
// Rig: hinge_mechanism (lever_pivot X-axis swing [-72, 0] deg) | Pivot: wall-back | Align: wall-back

export const meta = {
  id: 'ornate_brass_door_knocker',
  name: 'Ornate Brass Door Knocker',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_hinge', 'customizable_colorway'],
  sceneTags: ['dungeon', 'door', 'knocker', 'brass', 'ornate', 'baroque', 'lion', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting plane flush against wooden door or masonry wall',
    vfx_impact: 'Striker anvil contact point for knock shockwave or arcane chime VFX',
    top_stack: 'Top crown crest anchor for status signifiers or hanging wreaths'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'burnished_gold', 'verdigris_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasLionCrest: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Brass Lion Knocker',
      values: { colorway: 'aged_brass', accentColor: '', plateHeight: 0.36, hasLionCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Verdigris Medallion',
      values: { colorway: 'verdigris_bronze', accentColor: '', plateHeight: 0.28, hasLionCrest: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Manor Knocker',
      values: { colorway: 'burnished_gold', accentColor: '', plateHeight: 0.46, hasLionCrest: true, openAmount: 0.4, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Sanctum Knocker',
      values: { colorway: 'aged_brass', accentColor: '#00E5FF', plateHeight: 0.38, hasLionCrest: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Gilded Heraldic Ring',
      values: { colorway: 'burnished_gold', accentColor: '#FF9E2C', plateHeight: 0.42, hasLionCrest: false, openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'ornate_iron_door_hinge',
    'wall_mounted_brass_sconce',
    'dungeon_keyhole_escutcheon',
    'heavy_oak_castle_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'burnished_gold', 'verdigris_bronze'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateHeight = clamp(options.plateHeight, 0.28, 0.46, 0.36);
  const hasLionCrest = options.hasLionCrest !== undefined ? Boolean(options.hasLionCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateHeight, hasLionCrest, openAmount, nightMode, scale: scaleVal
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
    aged_brass:       { brass: '#D4A24C', patina: '#7A5B2E', iron: '#3A414A', wood: '#5A3A22', velvet: '#6B1F2B', gem: '#FF3B6B' },
    burnished_gold:   { brass: '#E8BC52', patina: '#9E7428', iron: '#443B34', wood: '#6E4726', velvet: '#1F3A68', gem: '#FF9E2C' },
    verdigris_bronze: { brass: '#B08954', patina: '#4A786C', iron: '#333C45', wood: '#4A3628', velvet: '#2E473E', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plateH = plateHeight * S;
  const plateW = plateH * 0.62;
  const plaqueD = 0.022 * S;
  const plateD = 0.024 * S;
  const plaqueFrontZ = plaqueD;
  const plateFrontZ = plaqueD + plateD;
  const inlayFrontZ = plateFrontZ + 0.008 * S;
  const rimFrontZ = plateFrontZ + 0.016 * S;
  const hingeY = plateH * 0.12;
  const hingeZ = plateFrontZ + 0.052 * S;
  const ringDrop = plateH * 0.44;
  const ringHalfW = plateW * 0.37;
  const rRingTube = 0.015 * S;
  const rStrikerBoss = 0.026 * S;
  const anvilY = hingeY - ringDrop;
  const lugHalfSpan = 0.032 * S;
  const rPin = 0.009 * S;

  const L = strictLayout({
    S, plateH, plateW, plaqueD, plateD, plaqueFrontZ, plateFrontZ, inlayFrontZ, rimFrontZ,
    hingeY, hingeZ, ringDrop, ringHalfW, rRingTube, rStrikerBoss, anvilY, lugHalfSpan, rPin
  });

  const matWood = makeMat('mat_knocker_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_knocker_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matPatina = makeMat('mat_knocker_patina', 'secondary_trim', {
    color: pal.patina,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.72,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_knocker_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_knocker_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_knocker_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_knocker_wood) matByName.mat_knocker_wood.color.set(p.wood);
    if (matByName.mat_knocker_brass) matByName.mat_knocker_brass.color.set(p.brass);
    if (matByName.mat_knocker_patina) matByName.mat_knocker_patina.color.set(p.patina);
    if (matByName.mat_knocker_iron) matByName.mat_knocker_iron.color.set(p.iron);
    if (matByName.mat_knocker_velvet) matByName.mat_knocker_velvet.color.set(p.velvet);
    if (matByName.mat_knocker_gem) {
      matByName.mat_knocker_gem.color.set(gHex);
      setDayEmissive(matByName.mat_knocker_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_knocker_gem, gHex, 1.35);
    }
  });

  // 1. Dark-oak beveled mounting plaque (flush back at z = 0)
  const hwPlaque = L.plateW * 0.54;
  const hhPlaque = L.plateH * 0.54;
  const plaquePts = [
    [0, hhPlaque],
    [hwPlaque * 0.68, hhPlaque * 0.88],
    [hwPlaque, hhPlaque * 0.44],
    [hwPlaque * 0.94, -hhPlaque * 0.42],
    [hwPlaque * 0.64, -hhPlaque * 0.88],
    [0, -hhPlaque],
    [-hwPlaque * 0.64, -hhPlaque * 0.88],
    [-hwPlaque * 0.94, -hhPlaque * 0.42],
    [-hwPlaque, hhPlaque * 0.44],
    [-hwPlaque * 0.68, hhPlaque * 0.88]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const woodPlaque = markNamedPart(makeMesh('knocker_wood_plaque', plaqueGeo, matWood));
  woodPlaque.position.set(0, 0, L.plaqueD * 0.5);
  animGroup.add(woodPlaque);
  plaqueGeo.dispose();

  // Back-3/4 hardware detail: recessed forged iron wall hanger bracket & rear fastening nuts
  const backMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.42, L.plateH * 0.56, 0.008 * S, 0.003 * S, 1, 2.4));
  const backMount = makeMesh('knocker_back_bracket', backMountGeo, matIron);
  backMount.position.set(0, 0, 0.004 * S);
  animGroup.add(backMount);
  backMountGeo.dispose();

  const rearNutGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.007 * S, 6);
  for (const [ni, ny] of [[1, L.plateH * 0.18], [2, -L.plateH * 0.18]]) {
    const nut = makeMesh(`knocker_rear_nut_${ni}`, rearNutGeo, matBrass);
    nut.rotation.x = Math.PI * 0.5;
    nut.position.set(0, ny, 0.0035 * S);
    animGroup.add(nut);
  }
  rearNutGeo.dispose();

  // 2. Primary ornate baroque brass escutcheon backplate
  const hwPlate = L.plateW * 0.46;
  const hhPlate = L.plateH * 0.48;
  const escPts = [
    [0, hhPlate],
    [hwPlate * 0.56, hhPlate * 0.90],
    [hwPlate * 0.96, hhPlate * 0.52],
    [hwPlate * 0.82, hhPlate * 0.08],
    [hwPlate * 0.94, -hhPlate * 0.34],
    [hwPlate * 0.62, -hhPlate * 0.82],
    [0, -hhPlate],
    [-hwPlate * 0.62, -hhPlate * 0.82],
    [-hwPlate * 0.94, -hhPlate * 0.34],
    [-hwPlate * 0.82, hhPlate * 0.08],
    [-hwPlate * 0.96, hhPlate * 0.52],
    [-hwPlate * 0.56, hhPlate * 0.90]
  ];
  const escDepth = L.plateD + 0.006 * S;
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escPts, escDepth, 0.006 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const escutcheon = markNamedPart(makeMesh('knocker_escutcheon_base', escGeo, matBrass));
  escutcheon.position.set(0, 0, L.plateFrontZ - escDepth * 0.5);
  animGroup.add(escutcheon);
  escGeo.dispose();

  // 3. Recessed velvet inlay & raised patina inner frame
  const inlayPts = escPts.map(([x, y]) => [x * 0.74, y * 0.76]);
  const inlayDepth = 0.012 * S;
  const inlayGeo = makeBeveledExtrude(inlayPts, inlayDepth, 0.002 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  const velvetInlay = markNamedPart(makeMesh('knocker_velvet_inlay', inlayGeo, matVelvet));
  velvetInlay.position.set(0, 0, L.inlayFrontZ - inlayDepth * 0.5);
  animGroup.add(velvetInlay);
  inlayGeo.dispose();

  const rimOuter = escPts.map(([x, y]) => [x * 0.84, y * 0.85]);
  const rimHole = escPts.map(([x, y]) => [x * 0.68, y * 0.70]).reverse();
  const rimDepth = 0.014 * S;
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuter, rimDepth, 0.003 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1, holes: [rimHole]
  }));
  const escRim = markNamedPart(makeMesh('knocker_escutcheon_rim', rimGeo, matPatina));
  escRim.position.set(0, 0, L.rimFrontZ - rimDepth * 0.5);
  animGroup.add(escRim);
  rimGeo.dispose();

  // 4. Top baroque crown finial & lower apron pendant
  const crownPts = [
    [0, 0.056 * S],
    [0.022 * S, 0.032 * S],
    [0.052 * S, 0.036 * S],
    [0.044 * S, 0.006 * S],
    [0.024 * S, -0.012 * S],
    [-0.024 * S, -0.012 * S],
    [-0.044 * S, 0.006 * S],
    [-0.052 * S, 0.036 * S],
    [-0.022 * S, 0.032 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('knocker_crown_finial', crownGeo, matBrass));
  crownMesh.position.set(0, hhPlate - 0.006 * S, L.plateFrontZ - 0.002 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const finialOrbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0.002 * S], [0.009 * S, 0.012 * S],
    [0.018 * S, 0.026 * S], [0.015 * S, 0.040 * S], [0.006 * S, 0.050 * S], [0, 0.054 * S]
  ], lodSeg(14, 10)));
  const topFinial = makeMesh('knocker_top_orb', finialOrbGeo, matBrass);
  topFinial.position.set(0, hhPlate + 0.036 * S, L.plateFrontZ - 0.002 * S);
  animGroup.add(topFinial);

  const botFinial = makeMesh('knocker_bottom_pendant', finialOrbGeo, matPatina);
  botFinial.rotation.z = Math.PI;
  botFinial.position.set(0, -hhPlate + 0.008 * S, L.plateFrontZ - 0.002 * S);
  animGroup.add(botFinial);
  finialOrbGeo.dispose();

  // 5. Flanking baroque S-scroll volutes & 4 chunky mounting bolts
  for (const [si, sx] of [[0, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const scrollPts = [
      [sx * (hwPlate * 0.42), hhPlate * 0.80, L.plateFrontZ + 0.002 * S],
      [sx * (hwPlate * 0.88), hhPlate * 0.72, L.plateFrontZ + 0.008 * S],
      [sx * (hwPlate * 1.02), hhPlate * 0.34, L.plateFrontZ + 0.006 * S],
      [sx * (hwPlate * 0.86), hhPlate * 0.06, L.plateFrontZ + 0.003 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.007 * S, 0.011 * S, 0.010 * S, 0.006 * S], {
      tubularSeg: lodSeg(14, 10), radialSeg: 8, profile: 'd_trim', normalHint: [0, 0, 1]
    });
    const scrollMesh = makeMesh(`knocker_scroll_${tag}`, scrollGeo, matBrass);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  const boltWasherGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.009 * S, 6);
  const boltDomeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const boltCoords = [
    ['tl', -hwPlate * 0.66, hhPlate * 0.64],
    ['tr', hwPlate * 0.66, hhPlate * 0.64],
    ['bl', -hwPlate * 0.62, -hhPlate * 0.56],
    ['br', hwPlate * 0.62, -hhPlate * 0.56]
  ];
  for (const [bTag, bx, by] of boltCoords) {
    const washer = makeMesh(`knocker_bolt_washer_${bTag}`, boltWasherGeo, matIron);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(bx, by, L.plateFrontZ + 0.003 * S);
    animGroup.add(washer);

    const dome = makeMesh(`knocker_bolt_head_${bTag}`, boltDomeGeo, matBrass);
    dome.position.set(bx, by, L.plateFrontZ + 0.008 * S);
    animGroup.add(dome);
  }
  boltWasherGeo.dispose();
  boltDomeGeo.dispose();

  // 6. Striker anvil stud at bottom apron (flush contact with ring striker boss at openAmount = 0)
  const anvilLen = Math.max(0.022 * S, (L.hingeZ - L.rStrikerBoss * 0.82) - (L.plateFrontZ - 0.008 * S));
  const anvilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.001 * S],
    [0.030 * S, anvilLen * 0.24],
    [0.020 * S, anvilLen * 0.42],
    [0.024 * S, anvilLen * 0.72],
    [0.021 * S, anvilLen * 0.90],
    [0.012 * S, anvilLen * 0.98],
    [0, anvilLen]
  ], lodSeg(16, 12)));
  const strikerAnvil = markNamedPart(makeMesh('knocker_striker_anvil', anvilGeo, matPatina));
  strikerAnvil.rotation.x = Math.PI * 0.5;
  strikerAnvil.position.set(0, L.anvilY, L.plateFrontZ - 0.008 * S);
  animGroup.add(strikerAnvil);
  anvilGeo.dispose();

  const anvilCollarGeo = new THREE.TorusGeometry(0.025 * S, 0.005 * S, 8, lodSeg(16, 10));
  const anvilCollar = makeMesh('knocker_anvil_collar', anvilCollarGeo, matBrass);
  anvilCollar.position.set(0, L.anvilY, L.plateFrontZ + 0.008 * S);
  animGroup.add(anvilCollar);
  anvilCollarGeo.dispose();

  // 7. Upper hinge trunnion brackets & forged iron hinge pin
  const lugD = (L.hingeZ - L.plateFrontZ) + 0.024 * S;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, lugD, 0.004 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`knocker_hinge_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matPatina);
    lug.position.set(sx * L.lugHalfSpan, L.hingeY, L.plateFrontZ + lugD * 0.5 - 0.010 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const pinHalfLen = L.lugHalfSpan + 0.020 * S;
  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -pinHalfLen],
    [L.rPin * 1.35, -pinHalfLen + 0.004 * S],
    [L.rPin * 1.45, -pinHalfLen + 0.011 * S],
    [L.rPin, -pinHalfLen + 0.014 * S],
    [L.rPin, pinHalfLen - 0.014 * S],
    [L.rPin * 1.45, pinHalfLen - 0.011 * S],
    [L.rPin * 1.35, pinHalfLen - 0.004 * S],
    [0, pinHalfLen]
  ], lodSeg(12, 8)));
  const hingePin = markNamedPart(makeMesh('knocker_hinge_pin', pinGeo, matIron));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 8. Conditional Sculpted Lion-Head Boss vs. Engraved Heraldic Medallion
  const bossCenterY = L.hingeY + 0.042 * S;
  const matHeraldicDecal = makeCanvasDecal('mat_knocker_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E8BC52';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rOuter * 0.42), cy + Math.sin(a) * (rOuter * 0.42));
      ctx2d.lineTo(cx + Math.cos(a) * (rOuter * 0.80), cy + Math.sin(a) * (rOuter * 0.80));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REX', cx, cy, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });

  if (hasLionCrest) {
    // 12-petal baroque sunburst mane medallion
    const manePts = [];
    const manePetals = 12;
    const rManeOuter = L.plateW * 0.33;
    const rManeInner = L.plateW * 0.25;
    for (let i = 0; i < manePetals * 2; i++) {
      const a = (i / (manePetals * 2)) * Math.PI * 2;
      const rad = i % 2 === 0 ? rManeOuter : rManeInner;
      manePts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const maneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(manePts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const lionMane = markNamedPart(makeMesh('knocker_lion_mane', maneGeo, matPatina));
    lionMane.position.set(0, bossCenterY, L.plateFrontZ + 0.010 * S);
    animGroup.add(lionMane);
    maneGeo.dispose();

    // Sculpted stylized lion cranium
    const craniumGeo = makeSmoothBlob(0.044 * S, {
      wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 8),
      amp: 0.05, freq: 2.6, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.82, seed: 11
    });
    const lionHead = markNamedPart(makeMesh('knocker_lion_head', craniumGeo, matBrass));
    lionHead.position.set(0, bossCenterY + 0.004 * S, L.plateFrontZ + 0.028 * S);
    animGroup.add(lionHead);
    craniumGeo.dispose();

    // Sculpted broad snout & brow ridge
    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.030 * S, 0.036 * S, 0.011 * S, 2, 2.3));
    const lionSnout = makeMesh('knocker_lion_snout', snoutGeo, matBrass);
    lionSnout.position.set(0, bossCenterY - 0.016 * S, L.plateFrontZ + 0.050 * S);
    animGroup.add(lionSnout);
    snoutGeo.dispose();

    const noseGeo = makeSmoothBlob(0.012 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.85, seed: 19
    });
    const lionNose = makeMesh('knocker_lion_nose', noseGeo, matPatina);
    lionNose.position.set(0, bossCenterY - 0.010 * S, L.plateFrontZ + 0.068 * S);
    animGroup.add(lionNose);
    noseGeo.dispose();

    const earGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.016 * S, 0.007 * S, 2, 2.2);
    const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ear = makeMesh(`knocker_lion_ear_${tag}`, earGeo, matBrass);
      ear.position.set(sx * 0.034 * S, bossCenterY + 0.034 * S, L.plateFrontZ + 0.028 * S);
      ear.rotation.z = -sx * 0.32;
      animGroup.add(ear);

      const eye = makeMesh(`knocker_lion_eye_${tag}`, eyeGeo, matGem, false);
      eye.position.set(sx * 0.018 * S, bossCenterY + 0.012 * S, L.plateFrontZ + 0.058 * S);
      animGroup.add(eye);
    }
    earGeo.dispose();
    eyeGeo.dispose();

    // Forehead cabochon gem
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    const browGem = makeMesh('knocker_lion_brow_gem', browGemGeo, matGem, false);
    browGem.position.set(0, bossCenterY + 0.028 * S, L.plateFrontZ + 0.055 * S);
    animGroup.add(browGem);
    browGemGeo.dispose();
  } else {
    // Turned brass medallion bezel + circular heraldic decal
    const rMed = L.plateW * 0.28;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rMed, 0.001 * S],
      [rMed * 0.96, 0.018 * S],
      [rMed * 0.80, 0.024 * S],
      [rMed * 0.72, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(20, 14)));
    const medBoss = markNamedPart(makeMesh('knocker_medallion_boss', medGeo, matBrass));
    medBoss.rotation.x = Math.PI * 0.5;
    medBoss.position.set(0, bossCenterY, L.plateFrontZ + 0.004 * S);
    animGroup.add(medBoss);
    medGeo.dispose();

    const decalDiam = rMed * 1.36;
    mountSurfaceDecal('knocker_medallion_decal', medBoss, matHeraldicDecal, [decalDiam, decalDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const centerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const centerGem = makeMesh('knocker_medallion_gem', centerGemGeo, matGem, false);
    centerGem.position.set(0, bossCenterY, L.plateFrontZ + 0.026 * S);
    animGroup.add(centerGem);
    centerGemGeo.dispose();
  }

  // Lower apron heraldic badge decal (always visible on the flat velvet inlay below hinge)
  const lowerBadgeDiam = L.plateW * 0.34;
  mountSurfaceDecal('knocker_apron_heraldry', velvetInlay, matHeraldicDecal, [lowerBadgeDiam, lowerBadgeDiam], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -L.plateH * 0.10],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Articulated Swinging Knocker Ring Assembly (Zeroed Rest Pose on lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'knocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const knockerRingOffset = makeOffsetGroup(leverPivot, 'knocker_ring_offset', {
    rot: [-openAmount * 1.18, 0, 0]
  });

  // Hinge sleeve yoke gripping the pin cleanly
  const yokeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.lugHalfSpan * 0.68],
    [L.rPin * 1.85, -L.lugHalfSpan * 0.65],
    [L.rPin * 2.05, -L.lugHalfSpan * 0.35],
    [L.rPin * 1.75, 0],
    [L.rPin * 2.05, L.lugHalfSpan * 0.35],
    [L.rPin * 1.85, L.lugHalfSpan * 0.65],
    [0, L.lugHalfSpan * 0.68]
  ], lodSeg(14, 10)));
  const ringYoke = markNamedPart(makeMesh('knocker_ring_yoke', yokeGeo, matBrass));
  ringYoke.rotation.z = Math.PI * 0.5;
  knockerRingOffset.add(ringYoke);
  yokeGeo.dispose();

  // Baroque teardrop/oval heavy brass ring (thickened at bottom striker weight)
  const ringSegs = 24;
  const ringPts = [];
  const ringRadii = [];
  const ringCenterY = -L.ringDrop * 0.5;
  const ringRy = L.ringDrop * 0.5;
  for (let i = 0; i < ringSegs; i++) {
    const theta = (i / ringSegs) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    // Subtle baroque waist & generous lower curve
    const xFlare = 1.0 - 0.12 * cosT;
    const px = sinT * L.ringHalfW * xFlare;
    const py = ringCenterY + cosT * ringRy;
    ringPts.push([px, py, 0]);
    // Taper thicker toward the bottom striking weight (cosT = -1)
    const bottomWeight = 0.5 * (1.0 - cosT);
    ringRadii.push(L.rRingTube * (0.78 + 0.42 * bottomWeight));
  }
  const ringGeo = makeTaperedTube(ringPts, ringRadii, {
    tubularSeg: lodSeg(32, 20),
    radialSeg: lodSeg(12, 8),
    closed: true,
    profile: 'round',
    normalHint: [0, 0, 1]
  });
  const ringMesh = markNamedPart(makeMesh('knocker_ring_main', ringGeo, matBrass));
  knockerRingOffset.add(ringMesh);
  ringGeo.dispose();

  // Molded side collar clasps & decorative lower beads on the swinging ring
  const collarGeo = new THREE.TorusGeometry(L.rRingTube * 1.18, 0.0055 * S, 8, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`knocker_ring_collar_${tag}`, collarGeo, matPatina);
    collar.rotation.x = Math.PI * 0.5;
    collar.rotation.y = sx * 0.14;
    collar.position.set(sx * L.ringHalfW * 0.99, ringCenterY, 0);
    knockerRingOffset.add(collar);
  }
  collarGeo.dispose();

  // Heavy bottom striker boss (contacts strikerAnvil cleanly at openAmount = 0)
  const bossHalfD = L.rStrikerBoss * 0.85;
  const strikerBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -bossHalfD],
    [L.rStrikerBoss * 0.65, -bossHalfD + 0.003 * S],
    [L.rStrikerBoss, -bossHalfD * 0.25],
    [L.rStrikerBoss * 1.06, bossHalfD * 0.25],
    [L.rStrikerBoss * 0.72, bossHalfD * 0.78],
    [0, bossHalfD]
  ], lodSeg(16, 12)));
  const strikerBoss = markNamedPart(makeMesh('knocker_ring_striker_boss', strikerBossGeo, matBrass));
  strikerBoss.rotation.x = Math.PI * 0.5;
  strikerBoss.position.set(0, -L.ringDrop, 0);
  knockerRingOffset.add(strikerBoss);
  strikerBossGeo.dispose();

  const ringGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const ringGem = makeMesh('knocker_ring_gem', ringGemGeo, matGem, false);
  ringGem.position.set(0, -L.ringDrop, bossHalfD + 0.002 * S);
  knockerRingOffset.add(ringGem);
  ringGemGeo.dispose();

  // 10. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('vfx_impact', animGroup, [0, L.anvilY, L.hingeZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hhPlate + 0.090 * S, L.plateFrontZ * 0.5], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([woodPlaque, escutcheon], {
    name: 'col_knocker_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(knockerRingOffset, {
    name: 'col_knocker_ring',
    type: 'box',
    parentNode: knockerRingOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}