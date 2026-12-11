// Asset: street_fire_hydrant | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized cast-iron fire hydrant with stepped nozzles, pentagon valve nut, chains & optional guard bollards.
export const meta = {
  id: 'street_fire_hydrant',
  name: 'Street Fire Hydrant',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'water_source', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'hydrant', 'fire', 'emergency', 'urban', 'prop', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_front: 'Front pumper outlet for fire hose coupling or pressurized water jet VFX',
    nozzle_l: 'Left side hose outlet for hose coupling or spray VFX',
    nozzle_r: 'Right side hose outlet for hose coupling or spray VFX',
    top_stack: 'Top operating cap for small street props or warning markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'hazard_yellow', 'municipal_blue', 'vintage_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hydrantHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasSideChains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGuardBollards: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic Red Hydrant',
      values: { colorway: 'classic_red', accentColor: '', hydrantHeight: 0.86, hasSideChains: true, hasGuardBollards: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Hydrant',
      values: { colorway: 'vintage_iron', accentColor: '', hydrantHeight: 0.68, hasSideChains: false, hasGuardBollards: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Guarded Hazard Hydrant',
      values: { colorway: 'hazard_yellow', accentColor: '', hydrantHeight: 1.08, hasSideChains: true, hasGuardBollards: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Hydrant',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', hydrantHeight: 0.90, hasSideChains: true, hasGuardBollards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Guarded Municipal Blue',
      values: { colorway: 'municipal_blue', accentColor: '#00E5FF', hydrantHeight: 0.96, hasSideChains: false, hasGuardBollards: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'cast_iron_street_bollard',
    'sidewalk_trash_bin',
    'street_utility_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'hazard_yellow', 'municipal_blue', 'vintage_iron'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hydrantHeight = clamp(options.hydrantHeight, 0.68, 1.08, 0.86);
  const hasSideChains = options.hasSideChains !== undefined ? Boolean(options.hasSideChains) : true;
  const hasGuardBollards = options.hasGuardBollards !== undefined ? Boolean(options.hasGuardBollards) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hydrantHeight, hasSideChains, hasGuardBollards, nightMode, scale: scaleVal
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
    classic_red:    { body: '#C93B4B', trim: '#3A414A', brass: '#D4A24C', rubber: '#2B3038', beacon: '#FFF6E5' },
    hazard_yellow:  { body: '#E0A326', trim: '#353B44', brass: '#B8C4D0', rubber: '#272C33', beacon: '#FF9E2C' },
    municipal_blue: { body: '#2F6FD6', trim: '#3B4452', brass: '#D8B25C', rubber: '#292E36', beacon: '#00E5FF' },
    vintage_iron:   { body: '#525964', trim: '#323840', brass: '#C49448', rubber: '#252930', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = hydrantHeight * S;
  const basePlinthH = 0.068 * S;
  const rPlinth = 0.215 * S;
  const rBarrelBot = 0.145 * S;
  const rBarrelMid = 0.132 * S;
  const rBarrelTop = 0.140 * S;
  const rBonnetFlange = 0.172 * S;
  const midFlangeY = basePlinthH + (totalH - basePlinthH) * 0.24;
  const nozzleFrontY = basePlinthH + (totalH - basePlinthH) * 0.44;
  const nozzleSideY = basePlinthH + (totalH - basePlinthH) * 0.62;
  const bonnetY = basePlinthH + (totalH - basePlinthH) * 0.78;
  const bonnetTopY = totalH - 0.052 * S;
  const pumperLen = 0.122 * S;
  const sideNozzleLen = 0.112 * S;
  const rPumper = 0.068 * S;
  const rSideNozzle = 0.048 * S;
  const guardX = 0.345 * S;
  const guardZHalf = 0.118 * S;
  const guardH = totalH * 0.72;
  const rGuardTube = 0.023 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, totalH, basePlinthH, rPlinth, rBarrelBot, rBarrelMid, rBarrelTop, rBonnetFlange,
    midFlangeY, nozzleFrontY, nozzleSideY, bonnetY, bonnetTopY,
    pumperLen, sideNozzleLen, rPumper, rSideNozzle,
    guardX, guardZHalf, guardH, rGuardTube, smoothness,
    hasSideChains, hasGuardBollards
  });

  const matBody = makeMat('mat_hydrant_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hydrant_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.22, hdrMetalness: 0.52,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hydrant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_hydrant_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_hydrant_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.08,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_hydrant_body) matByName.mat_hydrant_body.color.set(p.body);
    if (matByName.mat_hydrant_trim) matByName.mat_hydrant_trim.color.set(p.trim);
    if (matByName.mat_hydrant_brass) matByName.mat_hydrant_brass.color.set(p.brass);
    if (matByName.mat_hydrant_rubber) matByName.mat_hydrant_rubber.color.set(p.rubber);
    if (matByName.mat_hydrant_beacon) {
      matByName.mat_hydrant_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hydrant_beacon, bHex, 0.08);
      setNightEmissive(matByName.mat_hydrant_beacon, bHex, 1.35);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(14, 10);

  // 1. Base Cast-Iron Plinth (watertight lathe)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.030 * S],
    [L.rPlinth * 0.93, 0.046 * S],
    [L.rBarrelBot * 1.18, 0.056 * S],
    [L.rBarrelBot * 1.08, L.basePlinthH + 0.012 * S],
    [0, L.basePlinthH + 0.012 * S]
  ], segLathe));
  const plinthMesh = markNamedPart(makeMesh('hydrant_base_plinth', plinthGeo, matTrim));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Hydrant Barrel & Stepped Bonnet Dome (watertight lathe)
  const barrelGeo = makeLatheProfile([
    [0, L.basePlinthH - 0.008 * S],
    [L.rBarrelBot * 1.02, L.basePlinthH - 0.008 * S],
    [L.rBarrelBot, L.basePlinthH + 0.025 * S],
    [L.rBarrelMid, L.midFlangeY - 0.022 * S],
    [L.rBarrelMid + 0.026 * S, L.midFlangeY - 0.014 * S],
    [L.rBarrelMid + 0.026 * S, L.midFlangeY + 0.014 * S],
    [L.rBarrelMid, L.midFlangeY + 0.022 * S],
    [L.rBarrelTop, L.bonnetY - 0.024 * S],
    [L.rBonnetFlange, L.bonnetY - 0.014 * S],
    [L.rBonnetFlange, L.bonnetY + 0.016 * S],
    [L.rBarrelTop * 0.95, L.bonnetY + 0.026 * S],
    [L.rBarrelTop * 0.86, L.bonnetY + (L.bonnetTopY - L.bonnetY) * 0.42],
    [L.rBarrelTop * 0.62, L.bonnetY + (L.bonnetTopY - L.bonnetY) * 0.78],
    [0.052 * S, L.bonnetTopY - 0.008 * S],
    [0.044 * S, L.bonnetTopY],
    [0, L.bonnetTopY]
  ], segLathe);
  const barrelMesh = markNamedPart(makeMesh('hydrant_main_barrel', barrelGeo, matBody));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 3. Rubber Seal Gaskets (stepped proud of flange seams, zero coplanar overlap)
  const gasketMidGeo = new THREE.TorusGeometry(L.rBarrelMid + 0.025 * S, 0.0065 * S, 8, segLathe);
  const gasketMid = makeMesh('hydrant_gasket_mid', gasketMidGeo, matRubber);
  gasketMid.rotation.x = Math.PI / 2;
  gasketMid.position.y = L.midFlangeY;
  animGroup.add(gasketMid);
  gasketMidGeo.dispose();

  const gasketBonnetGeo = new THREE.TorusGeometry(L.rBonnetFlange - 0.002 * S, 0.0075 * S, 8, segLathe);
  const gasketBonnet = makeMesh('hydrant_gasket_bonnet', gasketBonnetGeo, matRubber);
  gasketBonnet.rotation.x = Math.PI / 2;
  gasketBonnet.position.y = L.bonnetY;
  animGroup.add(gasketBonnet);
  gasketBonnetGeo.dispose();

  // 4. Reflective High-Visibility Collar Ring (localized night emissive <= 10%)
  const beaconBandGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrelTop + 0.008 * S, 0],
    [L.rBarrelTop + 0.010 * S, 0.006 * S],
    [L.rBarrelTop + 0.010 * S, 0.022 * S],
    [L.rBarrelTop + 0.008 * S, 0.028 * S],
    [0, 0.028 * S]
  ], segLathe);
  const beaconBand = markNamedPart(makeMesh('hydrant_reflective_collar', beaconBandGeo, matBeacon, false));
  beaconBand.position.y = L.bonnetY - 0.052 * S;
  animGroup.add(beaconBand);
  beaconBandGeo.dispose();

  // 5. Cast-Iron Vertical Barrel Flutes (6 ribs, avoiding front +Z & rear -Z)
  const ribH = (L.bonnetY - 0.068 * S) - (L.midFlangeY + 0.028 * S);
  const ribY = (L.midFlangeY + 0.028 * S) + ribH * 0.5;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, ribH, 0.024 * S, 0.005 * S, 1, L.smoothness));
  const ribAnglesDeg = [36, 90, 144, 216, 270, 324];
  for (const [idx, deg] of ribAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const rPlace = L.rBarrelMid - 0.003 * S;
    const rib = makeMesh(`hydrant_barrel_rib_${idx + 1}`, ribGeo, matBody);
    rib.position.set(Math.sin(rad) * rPlace, ribY, Math.cos(rad) * rPlace);
    rib.rotation.y = rad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 6. Chunky Anchor Bolts on Base Plinth (6) & Bonnet Flange (8)
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.022 * S, 6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rBolt = L.rPlinth * 0.80;
    const bolt = makeMesh(`hydrant_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * rBolt, 0.044 * S, Math.cos(ang) * rBolt);
    animGroup.add(bolt);
  }
  const bonnetBoltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.020 * S, 6));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rBolt = L.rBonnetFlange - 0.017 * S;
    const bolt = makeMesh(`hydrant_bonnet_bolt_${i + 1}`, bonnetBoltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * rBolt, L.bonnetY + 0.020 * S, Math.cos(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  bonnetBoltGeo.dispose();

  // 7. Bonnet Radial Stiffening Ribs (6 sculpted arches for top-down polish)
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);
    const ribPts = [
      [sx * L.rBarrelTop * 0.88, L.bonnetY + 0.018 * S, cz * L.rBarrelTop * 0.88],
      [sx * L.rBarrelTop * 0.78, L.bonnetY + (L.bonnetTopY - L.bonnetY) * 0.50, cz * L.rBarrelTop * 0.78],
      [sx * L.rBarrelTop * 0.56, L.bonnetY + (L.bonnetTopY - L.bonnetY) * 0.84, cz * L.rBarrelTop * 0.56],
      [sx * 0.042 * S, L.bonnetTopY - 0.008 * S, cz * 0.042 * S]
    ];
    const domeRibGeo = makeTaperedTube(ribPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 8, 6);
    const domeRib = makeMesh(`hydrant_dome_rib_${i + 1}`, domeRibGeo, matBody);
    animGroup.add(domeRib);
    domeRibGeo.dispose();
  }

  // 8. Front Pumper Nozzle (+Z, large) with Brass Cap & Hex Lug
  const pumperBaseZ = L.rBarrelMid - 0.028 * S;
  const pumperGeo = makeLatheProfile([
    [0, 0],
    [L.rPumper * 1.18, 0],
    [L.rPumper * 1.18, 0.036 * S],
    [L.rPumper * 1.02, 0.046 * S],
    [L.rPumper * 1.02, L.pumperLen - 0.034 * S],
    [L.rPumper * 1.14, L.pumperLen - 0.028 * S],
    [L.rPumper * 1.14, L.pumperLen - 0.012 * S],
    [L.rPumper * 0.96, L.pumperLen],
    [0, L.pumperLen]
  ], segSmall);
  const pumperMesh = markNamedPart(makeMesh('hydrant_pumper_nozzle', pumperGeo, matBody));
  pumperMesh.rotation.x = Math.PI / 2;
  pumperMesh.position.set(0, L.nozzleFrontY, pumperBaseZ);
  animGroup.add(pumperMesh);
  pumperGeo.dispose();

  const pumperCapZ = pumperBaseZ + L.pumperLen - 0.008 * S;
  const pumperCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPumper * 1.08, 0],
    [L.rPumper * 1.08, 0.024 * S],
    [L.rPumper * 0.88, 0.038 * S],
    [0, 0.042 * S]
  ], segSmall));
  const pumperCap = markNamedPart(makeMesh('hydrant_pumper_cap', pumperCapGeo, matBrass));
  pumperCap.rotation.x = Math.PI / 2;
  pumperCap.position.set(0, L.nozzleFrontY, pumperCapZ);
  animGroup.add(pumperCap);
  pumperCapGeo.dispose();

  const pentPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    pentPts.push([Math.cos(a) * 0.026 * S, Math.sin(a) * 0.026 * S]);
  }
  const pumperLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pentPts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const pumperLug = makeMesh('hydrant_pumper_lug', pumperLugGeo, matTrim);
  pumperLug.position.set(0, L.nozzleFrontY, pumperCapZ + 0.042 * S);
  animGroup.add(pumperLug);
  pumperLugGeo.dispose();

  // 9. Twin Side Hose Nozzles (±X) with Brass Caps & Pentagon Lugs
  const sideBaseX = L.rBarrelTop - 0.028 * S;
  const sideNozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.20, 0],
    [L.rSideNozzle * 1.20, 0.032 * S],
    [L.rSideNozzle * 1.00, 0.042 * S],
    [L.rSideNozzle * 1.00, L.sideNozzleLen - 0.028 * S],
    [L.rSideNozzle * 1.12, L.sideNozzleLen - 0.022 * S],
    [L.rSideNozzle * 1.12, L.sideNozzleLen - 0.008 * S],
    [L.rSideNozzle * 0.94, L.sideNozzleLen],
    [0, L.sideNozzleLen]
  ], segSmall);
  const sideCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.08, 0],
    [L.rSideNozzle * 1.08, 0.020 * S],
    [L.rSideNozzle * 0.86, 0.032 * S],
    [0, 0.035 * S]
  ], segSmall));
  const sideLugPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    sideLugPts.push([Math.cos(a) * 0.020 * S, Math.sin(a) * 0.020 * S]);
  }
  const sideLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideLugPts, 0.018 * S, 0.0035 * S, { axis: 'x', bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const noz = markNamedPart(makeMesh(`hydrant_side_nozzle_${tag}`, sideNozzleGeo, matBody));
    noz.rotation.z = -sx * Math.PI / 2;
    noz.position.set(sx * sideBaseX, L.nozzleSideY, 0);
    animGroup.add(noz);

    const capX = sideBaseX + L.sideNozzleLen - 0.006 * S;
    const cap = markNamedPart(makeMesh(`hydrant_side_cap_${tag}`, sideCapGeo, matBrass));
    cap.rotation.z = -sx * Math.PI / 2;
    cap.position.set(sx * capX, L.nozzleSideY, 0);
    animGroup.add(cap);

    const lug = makeMesh(`hydrant_side_lug_${tag}`, sideLugGeo, matTrim);
    lug.position.set(sx * (capX + 0.035 * S), L.nozzleSideY, 0);
    animGroup.add(lug);
  }
  sideNozzleGeo.dispose();
  sideCapGeo.dispose();
  sideLugGeo.dispose();

  // 10. Front Cast-Iron Foundry Badge Plate + 256x128 Decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, L.smoothness));
  const badgePlate = markNamedPart(makeMesh('hydrant_foundry_plate', badgePlateGeo, matTrim));
  badgePlate.position.set(0, L.nozzleSideY + 0.018 * S, L.rBarrelTop - 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_hydrant_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FD-04', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('150 PSI', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('hydrant_foundry_decal', badgePlate, matBadgeDecal, [0.112 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 11. Back-3/4 Detail: Inspection Cover Plate + Lower Drain Bleeder Valve (-Z)
  const backCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.140 * S, 0.026 * S, 0.008 * S, 1, L.smoothness));
  const backCover = markNamedPart(makeMesh('hydrant_back_inspection_cover', backCoverGeo, matTrim));
  backCover.position.set(0, L.nozzleFrontY + 0.035 * S, -(L.rBarrelMid - 0.006 * S));
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const smallBoltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 6);
  for (const bx of [-0.038 * S, 0.038 * S]) {
    for (const by of [-0.048 * S, 0.048 * S]) {
      const bb = makeMesh(`hydrant_back_bolt_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, smallBoltGeo, matBrass);
      bb.rotation.x = Math.PI / 2;
      bb.position.set(bx, L.nozzleFrontY + 0.035 * S + by, -(L.rBarrelMid + 0.009 * S));
      animGroup.add(bb);
    }
  }
  smallBoltGeo.dispose();

  const bleederGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0.038 * S],
    [0.015 * S, 0.045 * S],
    [0.015 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 10);
  const bleederValve = markNamedPart(makeMesh('hydrant_back_bleeder', bleederGeo, matBrass));
  bleederValve.rotation.x = -Math.PI / 2;
  bleederValve.position.set(0, L.basePlinthH + 0.072 * S, -(L.rBarrelBot - 0.016 * S));
  animGroup.add(bleederValve);
  bleederGeo.dispose();

  const bleederBarGeo = makeRoundedBox(0.064 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const bleederBar = makeMesh('hydrant_bleeder_handle', bleederBarGeo, matTrim);
  bleederBar.position.set(0, L.basePlinthH + 0.072 * S, -(L.rBarrelBot - 0.016 * S + 0.064 * S));
  animGroup.add(bleederBar);
  bleederBarGeo.dispose();

  // 12. Rotating Top Operating Valve Nut (Zeroed Rest Pose Pivot)
  const valveNutPivot = markNamedPart(mountPivotAtLocal('valve_nut_pivot', animGroup, [0, L.bonnetTopY - 0.006 * S, 0], {
    role: 'valve_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.054 * S, 0],
    [0.054 * S, 0.014 * S],
    [0.040 * S, 0.024 * S],
    [0, 0.024 * S]
  ], segSmall);
  const valveCollar = makeMesh('hydrant_valve_collar', collarGeo, matTrim);
  valveNutPivot.add(valveCollar);
  collarGeo.dispose();

  const topNutPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    topNutPts.push([Math.cos(a) * 0.036 * S, Math.sin(a) * 0.036 * S]);
  }
  const topNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topNutPts, 0.044 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  const topNut = markNamedPart(makeMesh('hydrant_operating_nut', topNutGeo, matBrass));
  topNut.position.y = 0.038 * S;
  valveNutPivot.add(topNut);
  topNutGeo.dispose();

  // 13. Structure Knob A: Draped Brass Security Chains
  if (L.hasSideChains) {
    const clevisGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 10);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const capAnchorX = sx * (sideBaseX + L.sideNozzleLen + 0.014 * S);
      const collarAnchorX = sx * (L.rBarrelTop - 0.004 * S);
      const chainPts = [
        [capAnchorX, L.nozzleSideY - 0.018 * S, 0.010 * S],
        [capAnchorX * 0.94, L.nozzleSideY - 0.078 * S, 0.032 * S],
        [sx * (L.rBarrelTop + 0.048 * S), L.nozzleSideY - 0.095 * S, 0.050 * S],
        [sx * (L.rBarrelTop + 0.024 * S), L.nozzleSideY - 0.028 * S, 0.048 * S],
        [collarAnchorX, L.bonnetY - 0.014 * S, 0.036 * S]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.0072 * S, 10, 6);
      const chainMesh = markNamedPart(makeMesh(`hydrant_side_chain_${tag}`, chainGeo, matBrass));
      animGroup.add(chainMesh);
      chainGeo.dispose();

      const clevis = makeMesh(`hydrant_chain_ring_${tag}`, clevisGeo, matBrass);
      clevis.position.set(capAnchorX, L.nozzleSideY - 0.014 * S, 0.006 * S);
      animGroup.add(clevis);
    }

    const frontChainPts = [
      [0.036 * S, L.nozzleFrontY - 0.018 * S, pumperCapZ + 0.024 * S],
      [0.068 * S, L.nozzleFrontY - 0.072 * S, pumperCapZ + 0.018 * S],
      [0.088 * S, L.nozzleFrontY - 0.088 * S, L.rBarrelMid + 0.048 * S],
      [0.082 * S, L.midFlangeY + 0.015 * S, L.rBarrelMid + 0.030 * S],
      [0.064 * S, L.midFlangeY - 0.004 * S, L.rBarrelMid + 0.004 * S]
    ];
    const frontChainGeo = makeTaperedTube(frontChainPts, 0.0075 * S, 10, 6);
    const frontChain = markNamedPart(makeMesh('hydrant_front_chain', frontChainGeo, matBrass));
    animGroup.add(frontChain);
    frontChainGeo.dispose();
    clevisGeo.dispose();
  }

  // 14. Structure Knob B: Twin Protective Sidewalk Guard Bollards
  const bollardNodes = [];
  if (L.hasGuardBollards) {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, L.smoothness));
    const bandGeo = new THREE.CylinderGeometry(L.rGuardTube + 0.004 * S, L.rGuardTube + 0.004 * S, 0.045 * S, 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const gx = sx * L.guardX;
      const archPts = [
        [gx, 0.014 * S, -L.guardZHalf],
        [gx, L.guardH * 0.52, -L.guardZHalf],
        [gx, L.guardH * 0.88, -L.guardZHalf * 0.92],
        [gx, L.guardH, -L.guardZHalf * 0.45],
        [gx, L.guardH, L.guardZHalf * 0.45],
        [gx, L.guardH * 0.88, L.guardZHalf * 0.92],
        [gx, L.guardH * 0.52, L.guardZHalf],
        [gx, 0.014 * S, L.guardZHalf]
      ];
      const guardGeo = makeTaperedTube(archPts, L.rGuardTube, 18, 10);
      const guardMesh = markNamedPart(makeMesh(`hydrant_guard_bollard_${tag}`, guardGeo, matTrim));
      animGroup.add(guardMesh);
      bollardNodes.push(guardMesh);
      guardGeo.dispose();

      for (const sz of [-1, 1]) {
        const pad = makeMesh(`hydrant_guard_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(gx, 0.011 * S, sz * L.guardZHalf);
        animGroup.add(pad);

        const gBand = makeMesh(`hydrant_guard_beacon_${tag}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matBeacon, false);
        gBand.position.set(gx, L.guardH * 0.68, sz * L.guardZHalf);
        animGroup.add(gBand);
      }
    }
    padGeo.dispose();
    bandGeo.dispose();
  }

  // 15. Standard Sockets & Analytical Colliders
  const frontTipZ = pumperCapZ + 0.056 * S;
  const sideTipX = sideBaseX + L.sideNozzleLen + 0.045 * S;
  addSocket('nozzle_front', animGroup, [0, L.nozzleFrontY, frontTipZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('nozzle_l', animGroup, [sideTipX, L.nozzleSideY, 0], [0, Math.PI / 2, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('nozzle_r', animGroup, [-sideTipX, L.nozzleSideY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('top_stack', valveNutPivot, [0, 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, barrelMesh, pumperCap], {
    name: 'col_hydrant_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bollardNodes.length > 0) {
    for (const [bIdx, bNode] of bollardNodes.entries()) {
      addAutoCollider(bNode, {
        name: `col_hydrant_guard_${bIdx === 0 ? 'r' : 'l'}`,
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
      });
    }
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