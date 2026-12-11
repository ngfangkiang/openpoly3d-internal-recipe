// Asset: coal_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'coal_grill',
  name: 'Backyard Coal Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'cooking_station', 'emissive_embers', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'grill', 'barbecue', 'charcoal', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cooking grate inside firebox for grilled food or smoke VFX',
    top_stack: 'Top crown of kettle lid above the vent damper',
    slot_1: 'Side prep shelf surface (or lower rack when shelf is hidden) for utensils or condiments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enamel_red',
      options: ['enamel_red', 'matte_obsidian', 'forest_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasSideShelf: {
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
      label: 'Classic Red Kettle',
      values: { colorway: 'enamel_red', accentColor: '', bowlDiameter: 0.62, hasSideShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Kettle',
      values: { colorway: 'matte_obsidian', accentColor: '', bowlDiameter: 0.50, hasSideShelf: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Backyard Chef',
      values: { colorway: 'forest_sage', accentColor: '', bowlDiameter: 0.76, hasSideShelf: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Sear Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF6A1A', bowlDiameter: 0.66, hasSideShelf: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Kettle Solo',
      values: { colorway: 'enamel_red', accentColor: '#FF9E2C', bowlDiameter: 0.70, hasSideShelf: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'picnic_cooler_box',
    'wooden_picnic_table',
    'brass_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enamel_red', 'matte_obsidian', 'forest_sage'], 'enamel_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.50, 0.78, 0.62);
  const hasSideShelf = options.hasSideShelf !== undefined ? Boolean(options.hasSideShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasSideShelf, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    enamel_red:     { enamel: '#C4363E', wood: '#9C6B3F', iron: '#363C45', steel: '#C2CCD6', brass: '#D4A24C', ember: '#FF6A1A', spice: '#E2A83B' },
    matte_obsidian: { enamel: '#2E343D', wood: '#875A34', iron: '#252930', steel: '#B8C4D0', brass: '#CFA04A', ember: '#FF5E14', spice: '#C9443A' },
    forest_sage:    { enamel: '#3B6E52', wood: '#A47549', iron: '#353C42', steel: '#C0CAD4', brass: '#D8A94E', ember: '#FF7A24', spice: '#D9B64E' }
  };
  const pal = PALETTES[colorway] || PALETTES.enamel_red;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBowl = bowlDiameter * 0.5 * S;
  const bowlDepth = rBowl * 0.74;
  const lidDomeH = rBowl * 0.68;
  const wallThick = 0.018 * S;
  const rimY = 0.76 * S;
  const bowlBotY = rimY - bowlDepth;
  const rWheel = 0.095 * S;
  const wheelW = 0.042 * S;
  const rLeg = 0.015 * S;
  const legSpreadX = rBowl * 0.78;
  const legRearZ = -rBowl * 0.64;
  const legFrontZ = rBowl * 0.82;
  const shelfY = 0.22 * S;
  const ashPanY = bowlBotY - 0.14 * S;
  const rAshPan = rBowl * 0.56;
  const grateY = rimY - 0.028 * S;
  const rGrate = rBowl - wallThick - 0.010 * S;
  const hingeZ = -rBowl - 0.014 * S;
  const shelfW = 0.28 * S;
  const shelfD = rBowl * 1.18;
  const shelfInnerX = rBowl + 0.032 * S;

  const L = strictLayout({
    S, rBowl, bowlDepth, lidDomeH, wallThick, rimY, bowlBotY,
    rWheel, wheelW, rLeg, legSpreadX, legRearZ, legFrontZ,
    shelfY, ashPanY, rAshPan, grateY, rGrate, hingeZ,
    shelfW, shelfD, shelfInnerX, hasSideShelf
  });

  const matEnamel = makeMat('mat_grill_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.28, metalness: 0.14, clearcoat: 0.60, clearcoatRoughness: 0.20,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_grill_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.74
  });
  const matBrass = makeMat('mat_grill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_grill_rubber', 'secondary_trim', {
    color: '#262A30', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matCoal = makeMat('mat_grill_coal', 'stone_mineral', {
    color: '#2B2D32', roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: emberHex, roughness: 0.44, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSpice = makeMat('mat_grill_spice', 'cloth_accent', {
    color: pal.spice, roughness: 0.46, metalness: 0.05
  });

  const matGaugeDecal = makeCanvasDecal('mat_grill_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, Math.PI * 0.82, Math.PI * 1.30);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, Math.PI * 1.30, Math.PI * 1.72);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D63838';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, Math.PI * 1.72, Math.PI * 2.18);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (0.82 + (i / 8) * 1.36);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GRILL', cx, cy + r * 0.42, w * 0.58);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('425°F', cx, cy + r * 0.64, w * 0.52);

    const needleA = Math.PI * 1.68;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleA) * r * 0.68, cy + Math.sin(needleA) * r * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.35
  });

  const matBadgeDecal = makeCanvasDecal('mat_grill_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E8C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMOKE', cx, cy - 4, w * 0.68);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CRAFT', cx, cy + 26, w * 0.62);
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enamel_red;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grill_enamel) matByName.mat_grill_enamel.color.set(p.enamel);
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_iron) matByName.mat_grill_iron.color.set(p.iron);
    if (matByName.mat_grill_steel) matByName.mat_grill_steel.color.set(p.steel);
    if (matByName.mat_grill_brass) matByName.mat_grill_brass.color.set(p.brass);
    if (matByName.mat_grill_spice) matByName.mat_grill_spice.color.set(p.spice);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grill_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_grill_ember, eHex, 1.55);
    }
    if (matByName.mat_grill_gauge_decal) {
      setDayEmissive(matByName.mat_grill_gauge_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_grill_gauge_decal, '#FFE8B8', 0.35);
    }
  });

  // 1. Hollow Double-Walled Firebox Kettle Bowl
  const latheSegs = lodSeg(26, 16);
  const bowlPts = [];
  const bowlSteps = 8;
  bowlPts.push([0, L.bowlBotY]);
  for (let i = 1; i <= bowlSteps; i++) {
    const t = i / bowlSteps;
    const ang = t * Math.PI * 0.5;
    bowlPts.push([Math.sin(ang) * L.rBowl, L.rimY - Math.cos(ang) * L.bowlDepth]);
  }
  bowlPts.push([L.rBowl + 0.008 * S, L.rimY + 0.005 * S]);
  bowlPts.push([L.rBowl - L.wallThick * 0.4, L.rimY + 0.010 * S]);
  bowlPts.push([L.rBowl - L.wallThick, L.rimY - 0.002 * S]);
  for (let i = bowlSteps - 1; i >= 1; i--) {
    const t = i / bowlSteps;
    const ang = t * Math.PI * 0.5;
    bowlPts.push([
      Math.max(0.01 * S, Math.sin(ang) * (L.rBowl - L.wallThick)),
      L.rimY - Math.cos(ang) * (L.bowlDepth - L.wallThick)
    ]);
  }
  bowlPts.push([0, L.bowlBotY + L.wallThick]);
  const bowlGeo = makeLatheProfile(bowlPts, latheSegs);
  const bowlMesh = markNamedPart(makeMesh('grill_firebox_bowl', bowlGeo, matEnamel));
  bowlMesh.userData._isConcave = true;
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rBowl + 0.004 * S, 0.011 * S, 8, latheSegs);
  const rimBand = markNamedPart(makeMesh('grill_rim_collar', rimBandGeo, matSteel));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.rimY + 0.004 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // Front Enamel Brand Medallion + Decal
  const badgeDiscGeo = makeLatheProfile([
    [0, -0.006 * S], [0.044 * S, -0.006 * S], [0.048 * S, 0.002 * S], [0.042 * S, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const badgeDisc = makeMesh('grill_front_badge_disc', badgeDiscGeo, matBrass);
  badgeDisc.rotation.x = Math.PI * 0.5 + 0.24;
  badgeDisc.position.set(0, L.rimY - L.bowlDepth * 0.34, L.rBowl * 0.94);
  animGroup.add(badgeDisc);
  badgeDiscGeo.dispose();
  mountSurfaceDecal('grill_front_badge_decal', badgeDisc, matBadgeDecal, [0.074 * S, 0.074 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: badgeDisc
  });

  // Front Bowl Handle
  const frontHandleGroup = makeGroup('grill_front_handle');
  const fhY = L.rimY - 0.036 * S;
  const fhZ = L.rBowl + 0.052 * S;
  const fhSpan = 0.072 * S;
  const fhBarGeo = makeTaperedTube([
    [-fhSpan, fhY, L.rBowl - 0.025 * S],
    [-fhSpan, fhY, fhZ],
    [fhSpan, fhY, fhZ],
    [fhSpan, fhY, L.rBowl - 0.025 * S]
  ], 0.0085 * S, 16, 8);
  frontHandleGroup.add(makeMesh('grill_front_handle_bar', fhBarGeo, matSteel));
  fhBarGeo.dispose();
  const fhGripGeo = makeRoundedBox(fhSpan * 1.45, 0.028 * S, 0.028 * S, 0.009 * S, 2, 2.3);
  const fhGrip = makeMesh('grill_front_handle_grip', fhGripGeo, matWood);
  fhGrip.position.set(0, fhY, fhZ);
  frontHandleGroup.add(fhGrip);
  fhGripGeo.dispose();
  animGroup.add(frontHandleGroup);

  // 2. Interior Charcoal Bed, Glowing Embers & Cooking Grate
  const emberBedY = L.bowlBotY + L.bowlDepth * 0.34;
  const coalGrateGeo = new THREE.CylinderGeometry(L.rGrate * 0.72, L.rGrate * 0.72, 0.010 * S, 18);
  const coalGrate = makeMesh('grill_coal_grate', coalGrateGeo, matIron);
  coalGrate.position.set(0, emberBedY - 0.010 * S, 0);
  animGroup.add(coalGrate);
  coalGrateGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.rGrate * 0.56, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 0.96, seed: 11
  });
  const emberMound = markNamedPart(makeMesh('grill_ember_bed', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, emberBedY + 0.012 * S, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const coalChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
  const coalCoords = [
    [-0.10, 0.028, -0.06], [0.09, 0.030, -0.05], [-0.02, 0.038, 0.02],
    [-0.08, 0.024, 0.08], [0.07, 0.026, 0.07], [0.00, 0.028, -0.10],
    [-0.13, 0.020, 0.01], [0.12, 0.022, 0.01], [0.02, 0.034, 0.09]
  ];
  const coalScaleFactor = L.rBowl / (0.31 * S);
  for (let i = 0; i < coalCoords.length; i++) {
    const [cx, cy, cz] = coalCoords[i];
    const isGlowing = i === 2 || i === 5;
    const chunk = makeMesh(`grill_coal_chunk_${i + 1}`, coalChunkGeo, isGlowing ? matEmber : matCoal, !isGlowing);
    chunk.position.set(cx * S * coalScaleFactor, emberBedY + cy * S, cz * S * coalScaleFactor);
    chunk.rotation.set(rand() * 2.4, rand() * 3.1, rand() * 2.0);
    const sc = 0.78 + rand() * 0.42;
    chunk.scale.set(sc * 1.15, sc * 0.72, sc * 0.95);
    animGroup.add(chunk);
  }
  coalChunkGeo.dispose();

  const grateGroup = markNamedPart(makeGroup('grill_cooking_grate'));
  const grateRingGeo = new THREE.TorusGeometry(L.rGrate, 0.007 * S, 8, latheSegs);
  const grateRing = makeMesh('grill_grate_ring', grateRingGeo, matSteel);
  grateRing.rotation.x = Math.PI * 0.5;
  grateRing.position.set(0, L.grateY, 0);
  grateGroup.add(grateRing);
  grateRingGeo.dispose();

  const barCount = 9;
  for (let i = 0; i < barCount; i++) {
    const frac = -0.82 + (i / (barCount - 1)) * 1.64;
    const bx = frac * L.rGrate;
    const halfChord = Math.sqrt(Math.max(0.0001, L.rGrate * L.rGrate - bx * bx));
    grateGroup.add(makeStrutBetween(
      `grill_grate_bar_${i + 1}`,
      [bx, L.grateY, -halfChord],
      [bx, L.grateY, halfChord],
      0.0036 * S, matSteel, { embed: 0.002 * S, radialSeg: 6 }
    ));
  }
  grateGroup.add(makeStrutBetween(
    'grill_grate_cross_bar',
    [-L.rGrate, L.grateY - 0.005 * S, 0],
    [L.rGrate, L.grateY - 0.005 * S, 0],
    0.0042 * S, matSteel, { embed: 0.002 * S, radialSeg: 6 }
  ));
  animGroup.add(grateGroup);

  // 3. Tripod Legs, Ash Catcher, Lower Rack & Rear Wheels (Grounded at y = 0)
  const legTopY = L.bowlBotY + L.bowlDepth * 0.30;
  const legTopR = L.rBowl * 0.56;
  const frontLegTop = [0, legTopY, legTopR];
  const frontLegBot = [0, 0.022 * S, L.legFrontZ];
  const rearLegLTop = [legTopR * 0.86, legTopY, -legTopR * 0.50];
  const rearLegLBot = [L.legSpreadX, L.rWheel, L.legRearZ];
  const rearLegRTop = [-legTopR * 0.86, legTopY, -legTopR * 0.50];
  const rearLegRBot = [-L.legSpreadX, L.rWheel, L.legRearZ];

  animGroup.add(makeStrutBetween('grill_leg_front', frontLegTop, frontLegBot, L.rLeg, matSteel, { embedA: 0.025 * S, embedB: 0.012 * S, radialSeg: 10 }));
  animGroup.add(makeStrutBetween('grill_leg_rear_l', rearLegLTop, rearLegLBot, L.rLeg, matSteel, { embedA: 0.025 * S, embedB: 0.012 * S, radialSeg: 10 }));
  animGroup.add(makeStrutBetween('grill_leg_rear_r', rearLegRTop, rearLegRBot, L.rLeg, matSteel, { embedA: 0.025 * S, embedB: 0.012 * S, radialSeg: 10 }));

  const footCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const footCap = markNamedPart(makeMesh('grill_front_foot_cap', footCapGeo, matRubber));
  footCap.position.set(0, 0, L.legFrontZ);
  animGroup.add(footCap);
  footCapGeo.dispose();

  // Rear Axle & Wheels
  const axleHalfW = L.legSpreadX + L.wheelW * 0.85;
  animGroup.add(makeStrutBetween(
    'grill_rear_axle',
    [-axleHalfW, L.rWheel, L.legRearZ],
    [axleHalfW, L.rWheel, L.legRearZ],
    0.011 * S, matIron, { embed: 0.006 * S, radialSeg: 10 }
  ));

  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.88, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], lodSeg(20, 14));
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.56, -L.wheelW * 0.56],
    [L.rWheel * 0.60, -L.wheelW * 0.38],
    [L.rWheel * 0.60, L.wheelW * 0.38],
    [L.rWheel * 0.56, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], lodSeg(16, 12));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wx = sx * (L.legSpreadX + L.wheelW * 0.62);
    const wheel = markNamedPart(makeMesh(`grill_wheel_${sideTag}`, tireGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, L.rWheel, L.legRearZ);
    animGroup.add(wheel);

    const hub = makeMesh(`grill_wheel_hub_${sideTag}`, hubGeo, matSteel);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, L.rWheel, L.legRearZ);
    animGroup.add(hub);
  }
  tireGeo.dispose();
  hubGeo.dispose();

  // Lower Triangular Wire Storage Rack
  const lerpPt = (a, b, targetY) => {
    const t = (targetY - a[1]) / (b[1] - a[1]);
    return [a[0] + (b[0] - a[0]) * t, targetY, a[2] + (b[2] - a[2]) * t];
  };
  const rackF = lerpPt(frontLegTop, frontLegBot, L.shelfY);
  const rackL = lerpPt(rearLegLTop, rearLegLBot, L.shelfY);
  const rackR = lerpPt(rearLegRTop, rearLegRBot, L.shelfY);
  const rackGroup = markNamedPart(makeGroup('grill_lower_rack'));
  rackGroup.add(makeStrutBetween('grill_rack_rail_fl', rackF, rackL, 0.008 * S, matSteel, { embed: 0.010 * S, radialSeg: 8 }));
  rackGroup.add(makeStrutBetween('grill_rack_rail_fr', rackF, rackR, 0.008 * S, matSteel, { embed: 0.010 * S, radialSeg: 8 }));
  rackGroup.add(makeStrutBetween('grill_rack_rail_back', rackL, rackR, 0.008 * S, matSteel, { embed: 0.010 * S, radialSeg: 8 }));
  for (let i = 1; i <= 4; i++) {
    const u = i / 5;
    const pLeft = [rackL[0] + (rackF[0] - rackL[0]) * u, L.shelfY + 0.004 * S, rackL[2] + (rackF[2] - rackL[2]) * u];
    const pRight = [rackR[0] + (rackF[0] - rackR[0]) * u, L.shelfY + 0.004 * S, rackR[2] + (rackF[2] - rackR[2]) * u];
    rackGroup.add(makeStrutBetween(`grill_rack_bar_${i}`, pLeft, pRight, 0.0045 * S, matSteel, { embed: 0.006 * S, radialSeg: 6 }));
  }
  animGroup.add(rackGroup);

  // Suspended Circular Ash Catcher Pan
  const ashPanGeo = makeLatheProfile([
    [0, L.ashPanY],
    [L.rAshPan * 0.86, L.ashPanY],
    [L.rAshPan, L.ashPanY + 0.026 * S],
    [L.rAshPan - 0.010 * S, L.ashPanY + 0.030 * S],
    [L.rAshPan * 0.84, L.ashPanY + 0.010 * S],
    [0, L.ashPanY + 0.010 * S]
  ], lodSeg(20, 14));
  const ashPan = markNamedPart(makeMesh('grill_ash_catcher', ashPanGeo, matSteel));
  animGroup.add(ashPan);
  ashPanGeo.dispose();

  const ashF = lerpPt(frontLegTop, frontLegBot, L.ashPanY + 0.022 * S);
  const ashL = lerpPt(rearLegLTop, rearLegLBot, L.ashPanY + 0.022 * S);
  const ashR = lerpPt(rearLegRTop, rearLegRBot, L.ashPanY + 0.022 * S);
  animGroup.add(makeStrutBetween('grill_ash_clip_f', [0, L.ashPanY + 0.018 * S, L.rAshPan * 0.86], ashF, 0.0055 * S, matIron, { embed: 0.010 * S, radialSeg: 6 }));
  animGroup.add(makeStrutBetween('grill_ash_clip_l', [L.rAshPan * 0.74, L.ashPanY + 0.018 * S, -L.rAshPan * 0.44], ashL, 0.0055 * S, matIron, { embed: 0.010 * S, radialSeg: 6 }));
  animGroup.add(makeStrutBetween('grill_ash_clip_r', [-L.rAshPan * 0.74, L.ashPanY + 0.018 * S, -L.rAshPan * 0.44], ashR, 0.0055 * S, matIron, { embed: 0.010 * S, radialSeg: 6 }));

  // Lower Vent Damper Lever under Firebox
  const ventLeverGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.095 * S, 0.004 * S, 1, 2.5);
  const ventLever = makeMesh('grill_bottom_vent_lever', ventLeverGeo, matBrass);
  ventLever.position.set(0.06 * S, L.bowlBotY - 0.012 * S, 0.08 * S);
  ventLever.rotation.y = 0.45;
  animGroup.add(ventLever);
  ventLeverGeo.dispose();

  // Rear Hinge Knuckle & Mounting Straps
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.092 * S, 12);
  const hingeKnuckle = markNamedPart(makeMesh('grill_hinge_knuckle', hingeKnuckleGeo, matIron));
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.rimY + 0.004 * S, L.hingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lowerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const lowerStrap = makeMesh('grill_hinge_strap_lower', lowerStrapGeo, matIron);
  lowerStrap.position.set(0, L.rimY - 0.024 * S, L.hingeZ + 0.014 * S);
  animGroup.add(lowerStrap);
  lowerStrapGeo.dispose();

  // 4. Optional Asymmetric Side Prep Shelf + Utensil Bar + Spatula + Spice Jar
  if (L.hasSideShelf) {
    const shelfGroup = markNamedPart(makeGroup('grill_side_shelf'));
    const shelfCenterX = L.shelfInnerX + L.shelfW * 0.5;
    const shelfTopY = L.rimY - 0.012 * S;
    const slatCount = 4;
    const slatW = (L.shelfW - 0.036 * S) / slatCount;
    const slatGeo = makeRoundedBox(slatW, 0.022 * S, L.shelfD, 0.006 * S, 2, 2.3);
    for (let i = 0; i < slatCount; i++) {
      const sx = L.shelfInnerX + 0.012 * S + slatW * 0.5 + i * (slatW + 0.008 * S);
      const slat = makeMesh(`grill_shelf_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(sx, shelfTopY - 0.011 * S, 0);
      shelfGroup.add(slat);
    }
    slatGeo.dispose();

    const frameRailGeo = makeRoundedBox(L.shelfW + 0.028 * S, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.6);
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const rail = makeMesh(`grill_shelf_rail_${zTag}`, frameRailGeo, matIron);
      rail.position.set(shelfCenterX - 0.014 * S, shelfTopY - 0.026 * S, sz * (L.shelfD * 0.36));
      shelfGroup.add(rail);

      shelfGroup.add(makeStrutBetween(
        `grill_shelf_brace_${zTag}`,
        [L.rBowl * 0.80, L.rimY - L.bowlDepth * 0.56, sz * (L.shelfD * 0.32)],
        [L.shelfInnerX + L.shelfW * 0.72, shelfTopY - 0.026 * S, sz * (L.shelfD * 0.36)],
        0.008 * S, matIron, { embed: 0.014 * S, radialSeg: 8 }
      ));
    }
    frameRailGeo.dispose();

    // Utensil Bar & Hanging Spatula on Outer Edge
    const barX = L.shelfInnerX + L.shelfW + 0.024 * S;
    const barY = shelfTopY - 0.020 * S;
    shelfGroup.add(makeStrutBetween('grill_utensil_bar', [barX, barY, -L.shelfD * 0.40], [barX, barY, L.shelfD * 0.40], 0.0065 * S, matSteel, { embed: 0.004 * S, radialSeg: 8 }));
    shelfGroup.add(makeStrutBetween('grill_utensil_mount_f', [barX - 0.032 * S, barY, L.shelfD * 0.36], [barX, barY, L.shelfD * 0.36], 0.006 * S, matIron, { embed: 0.008 * S, radialSeg: 6 }));
    shelfGroup.add(makeStrutBetween('grill_utensil_mount_b', [barX - 0.032 * S, barY, -L.shelfD * 0.36], [barX, barY, -L.shelfD * 0.36], 0.006 * S, matIron, { embed: 0.008 * S, radialSeg: 6 }));

    const spatulaZ = 0.05 * S;
    const spatHandleGeo = makeRoundedBox(0.018 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.3);
    const spatHandle = makeMesh('grill_spatula_handle', spatHandleGeo, matWood);
    spatHandle.position.set(barX + 0.008 * S, barY - 0.065 * S, spatulaZ);
    shelfGroup.add(spatHandle);
    spatHandleGeo.dispose();

    shelfGroup.add(makeStrutBetween(
      'grill_spatula_neck',
      [barX + 0.008 * S, barY - 0.115 * S, spatulaZ],
      [barX + 0.012 * S, barY - 0.215 * S, spatulaZ],
      0.005 * S, matSteel, { embed: 0.010 * S, radialSeg: 6 }
    ));

    const spatBladeGeo = makeBeveledExtrude([
      [-0.030 * S, 0], [0.030 * S, 0], [0.036 * S, -0.075 * S], [-0.036 * S, -0.075 * S]
    ], 0.005 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const spatBlade = makeMesh('grill_spatula_blade', spatBladeGeo, matSteel);
    spatBlade.position.set(barX + 0.014 * S, barY - 0.212 * S, spatulaZ);
    shelfGroup.add(spatBlade);
    spatBladeGeo.dispose();

    // Tabletop Spice Shaker resting on Side Shelf
    const spiceGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.032 * S, 0.072 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const spiceBody = makeMesh('grill_spice_jar', spiceGeo, matSpice);
    spiceBody.position.set(shelfCenterX, shelfTopY, -L.shelfD * 0.24);
    shelfGroup.add(spiceBody);
    spiceGeo.dispose();

    const spiceCapGeo = makeLatheProfile([
      [0, 0.084 * S], [0.027 * S, 0.084 * S], [0.027 * S, 0.106 * S], [0.022 * S, 0.110 * S], [0, 0.110 * S]
    ], 14);
    const spiceCap = makeMesh('grill_spice_cap', spiceCapGeo, matBrass);
    spiceCap.position.set(shelfCenterX, shelfTopY, -L.shelfD * 0.24);
    shelfGroup.add(spiceCap);
    spiceCapGeo.dispose();

    animGroup.add(shelfGroup);
  }

  // 5. Articulated Hinged Dome Lid (`lid_pivot` Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + 0.006 * S, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.hingeZ;
  const lidPts = [];
  const lidSteps = 8;
  lidPts.push([0, L.lidDomeH]);
  for (let i = 1; i <= lidSteps; i++) {
    const t = i / lidSteps;
    const ang = t * Math.PI * 0.5;
    lidPts.push([Math.sin(ang) * (L.rBowl + 0.006 * S), Math.cos(ang) * L.lidDomeH]);
  }
  lidPts.push([L.rBowl + 0.012 * S, -0.006 * S]);
  lidPts.push([L.rBowl - L.wallThick * 0.6, -0.006 * S]);
  for (let i = lidSteps - 1; i >= 1; i--) {
    const t = i / lidSteps;
    const ang = t * Math.PI * 0.5;
    lidPts.push([
      Math.max(0.01 * S, Math.sin(ang) * (L.rBowl - L.wallThick)),
      Math.cos(ang) * (L.lidDomeH - L.wallThick)
    ]);
  }
  lidPts.push([0, L.lidDomeH - L.wallThick]);
  const lidGeo = makeLatheProfile(lidPts, latheSegs);
  const lidMesh = markNamedPart(makeMesh('grill_dome_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const upperStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const upperStrap = makeMesh('grill_hinge_strap_upper', upperStrapGeo, matIron);
  upperStrap.position.set(0, 0.022 * S, 0.014 * S);
  lidOffset.add(upperStrap);
  upperStrapGeo.dispose();

  // Top Vent Damper Disc & Brass Adjustment Tab
  const ventY = L.lidDomeH + 0.006 * S;
  const ventDiscGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.068 * S, 0.008 * S], [0.060 * S, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const ventDisc = markNamedPart(makeMesh('grill_top_vent_disc', ventDiscGeo, matSteel));
  ventDisc.position.set(0, ventY - 0.004 * S, lidCenterZ);
  lidOffset.add(ventDisc);
  ventDiscGeo.dispose();

  const ventKnobGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.020 * S, 10);
  const ventKnob = makeMesh('grill_top_vent_pin', ventKnobGeo, matBrass);
  ventKnob.position.set(0, ventY + 0.012 * S, lidCenterZ);
  lidOffset.add(ventKnob);
  ventKnobGeo.dispose();

  const ventTabGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  const ventTab = makeMesh('grill_top_vent_tab', ventTabGeo, matBrass);
  ventTab.position.set(0.046 * S, ventY + 0.008 * S, lidCenterZ - 0.046 * S);
  ventTab.rotation.y = -Math.PI * 0.25;
  lidOffset.add(ventTab);
  ventTabGeo.dispose();

  // Lid Front-Upper Handle with Wooden Grip
  const lhY = L.lidDomeH * 0.72;
  const lhZ = lidCenterZ + L.rBowl * 0.68;
  const lhSpan = 0.076 * S;
  const lidHandleBarGeo = makeTaperedTube([
    [-lhSpan, lhY - 0.020 * S, lhZ - 0.048 * S],
    [-lhSpan, lhY + 0.036 * S, lhZ + 0.014 * S],
    [lhSpan, lhY + 0.036 * S, lhZ + 0.014 * S],
    [lhSpan, lhY - 0.020 * S, lhZ - 0.048 * S]
  ], 0.009 * S, 18, 8);
  lidOffset.add(makeMesh('grill_lid_handle_bar', lidHandleBarGeo, matSteel));
  lidHandleBarGeo.dispose();

  const lidGripGeo = makeRoundedBox(lhSpan * 1.48, 0.030 * S, 0.030 * S, 0.010 * S, 2, 2.3);
  const lidGrip = markNamedPart(makeMesh('grill_lid_handle_grip', lidGripGeo, matWood));
  lidGrip.position.set(0, lhY + 0.036 * S, lhZ + 0.014 * S);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  // Lid Thermometer Bezel + Circular Gauge Decal
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.012 * S], [0.038 * S, -0.012 * S], [0.042 * S, 0.004 * S], [0.036 * S, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('grill_thermometer_bezel', gaugeBezelGeo, matSteel));
  gaugeBezel.rotation.x = Math.PI * 0.5 - 0.42;
  gaugeBezel.position.set(0, L.lidDomeH * 0.36, lidCenterZ + L.rBowl * 0.90);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();
  mountSurfaceDecal('grill_thermometer_dial', gaugeBezel, matGaugeDecal, [0.064 * S, 0.064 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: gaugeBezel
  });

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.grateY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, ventY + 0.022 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasSideShelf ? [L.shelfInnerX + L.shelfW * 0.5, L.rimY - 0.010 * S, L.shelfD * 0.16] : [0, L.shelfY + 0.012 * S, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_coal_grill_body',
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