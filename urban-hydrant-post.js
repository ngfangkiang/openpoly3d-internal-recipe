// Asset: urban_hydrant_post | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized municipal fire hydrant post with ribbed cast-iron barrel, steamer & side nozzles,
// optional brass pressure gauge & retaining chains, twin guard bollards, and night beacon collar.

export const meta = {
  id: 'urban_hydrant_post',
  name: 'Urban Hydrant Post',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'water_source', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'hydrant', 'fire', 'municipal', 'prop', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_front: 'Front pumper steamer nozzle (+Z) for fire hose coupling or pressurized water VFX',
    nozzle_l: 'Left side hose outlet (+X) for auxiliary fire hose coupling',
    nozzle_r: 'Right side hose outlet (-X) for auxiliary fire hose coupling',
    top_stack: 'Top operating nut cap for status marker or small urban prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_municipal',
      options: ['crimson_municipal', 'safety_amber', 'vintage_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasGuardBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPressureGauge: {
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
      label: 'Crimson Municipal Hydrant',
      values: { colorway: 'crimson_municipal', accentColor: '', postHeight: 0.96, hasGuardBollards: true, hasPressureGauge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Hydrant',
      values: { colorway: 'vintage_iron', accentColor: '', postHeight: 0.76, hasGuardBollards: false, hasPressureGauge: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Hydrant',
      values: { colorway: 'safety_amber', accentColor: '', postHeight: 1.24, hasGuardBollards: true, hasPressureGauge: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Hydrant',
      values: { colorway: 'crimson_municipal', accentColor: '#FF9E2C', postHeight: 1.0, hasGuardBollards: true, hasPressureGauge: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gauged Amber Post',
      values: { colorway: 'safety_amber', accentColor: '#00E5FF', postHeight: 0.88, hasGuardBollards: false, hasPressureGauge: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_bollard_post',
    'municipal_trash_bin',
    'sidewalk_utility_box',
    'traffic_cone_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_municipal', 'safety_amber', 'vintage_iron'], 'crimson_municipal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.76, 1.24, 0.96);
  const hasGuardBollards = options.hasGuardBollards !== undefined ? Boolean(options.hasGuardBollards) : true;
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasGuardBollards, hasPressureGauge, nightMode, scale: scaleVal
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
    crimson_municipal: {
      body: '#C93B4B',
      trim: '#3A414A',
      brass: '#D4A24C',
      concrete: '#8A919B',
      hazard: '#F2B83B',
      glow: '#FF9E2C',
      plaqueBg: '#2B3038'
    },
    safety_amber: {
      body: '#E09A2B',
      trim: '#343B44',
      brass: '#B8C4D0',
      concrete: '#828A94',
      hazard: '#C93B4B',
      glow: '#00E5FF',
      plaqueBg: '#262C34'
    },
    vintage_iron: {
      body: '#3B6E5C',
      trim: '#2F363E',
      brass: '#C99642',
      concrete: '#7D838B',
      hazard: '#E2C285',
      glow: '#FF9E2C',
      plaqueBg: '#2A2F35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_municipal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.058 * S;
  const rPlinth = 0.255 * S;
  const rFlange = 0.195 * S;
  const flangeH = 0.046 * S;
  const rBarrel = 0.132 * S;
  const rWaist = 0.116 * S;
  const rBonnetFlange = 0.162 * S;
  const barrelY0 = plinthH + flangeH * 0.72;
  const bonnetY0 = totalH * 0.72;
  const bonnetTopY = totalH * 0.895;
  const nutTopY = totalH;
  const nozzleY = totalH * 0.56;
  const rNozzleFront = 0.068 * S;
  const nozzleFrontLen = 0.105 * S;
  const rNozzleSide = 0.050 * S;
  const nozzleSideLen = 0.092 * S;
  const rBollard = 0.056 * S;
  const bollardH = Math.min(totalH * 0.84, 0.78 * S);
  const bollardX = rBarrel + nozzleSideLen + rBollard + 0.085 * S;
  const bollardZ = 0.075 * S;
  const rGauge = 0.046 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rFlange, flangeH, rBarrel, rWaist, rBonnetFlange,
    barrelY0, bonnetY0, bonnetTopY, nutTopY, nozzleY,
    rNozzleFront, nozzleFrontLen, rNozzleSide, nozzleSideLen,
    rBollard, bollardH, bollardX, bollardZ, rGauge
  });

  const matConcrete = makeMat('mat_hydrant_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_hydrant_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.18,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matDarkIron = makeMat('mat_hydrant_iron', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.78
  });
  const matBrass = makeMat('mat_hydrant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_hydrant_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.08
  });
  const matGlass = makeMat('mat_hydrant_glass', 'glass_clear', {
    color: '#A8DEF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matReflector = makeMat('mat_hydrant_reflector', 'emissive_core', {
    color: glowHex, roughness: 0.20, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_municipal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hydrant_concrete) matByName.mat_hydrant_concrete.color.set(p.concrete);
    if (matByName.mat_hydrant_body) matByName.mat_hydrant_body.color.set(p.body);
    if (matByName.mat_hydrant_iron) matByName.mat_hydrant_iron.color.set(p.trim);
    if (matByName.mat_hydrant_brass) matByName.mat_hydrant_brass.color.set(p.brass);
    if (matByName.mat_hydrant_hazard) matByName.mat_hydrant_hazard.color.set(p.hazard);
    if (matByName.mat_hydrant_reflector) {
      matByName.mat_hydrant_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_hydrant_reflector, gHex, 0.10);
      setNightEmissive(matByName.mat_hydrant_reflector, gHex, 1.25);
    }
  });

  // 1. Octagonal Sidewalk Concrete Plinth & Bolted Base Flange
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('hydrant_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.58],
    [L.rFlange * 0.94, L.flangeH],
    [L.rBarrel * 1.12, L.flangeH * 1.18],
    [L.rBarrel * 1.04, L.flangeH * 1.65],
    [0, L.flangeH * 1.65]
  ], 20);
  const flangeMesh = markNamedPart(makeMesh('hydrant_base_flange', flangeGeo, matDarkIron));
  flangeMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.024 * S, 6);
  const rBoltRing = L.rFlange * 0.80;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * rBoltRing, L.plinthH + L.flangeH * 0.98, Math.sin(a) * rBoltRing);
    bolt.rotation.y = a;
    animGroup.add(bolt);
  }

  // 2. Sculpted Cast-Iron Barrel, Structural Fluting & Reflective Night Collar
  const barrelH = L.bonnetY0 - L.barrelY0;
  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.06, 0],
    [L.rBarrel * 1.02, barrelH * 0.14],
    [L.rWaist, barrelH * 0.34],
    [L.rWaist * 1.04, barrelH * 0.56],
    [L.rBarrel * 1.01, barrelH * 0.78],
    [L.rBarrel * 1.08, barrelH * 0.88],
    [L.rBarrel * 1.02, barrelH * 0.96],
    [0, barrelH]
  ], 22);
  const barrelMesh = markNamedPart(makeMesh('hydrant_barrel', barrelGeo, matBody));
  barrelMesh.position.set(0, L.barrelY0, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, barrelH * 0.58, 0.032 * S, 0.007 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`barrel_rib_${i + 1}`, ribGeo, matBody);
    const rRib = L.rWaist * 0.96;
    rib.position.set(Math.sin(a) * rRib, L.barrelY0 + barrelH * 0.36, Math.cos(a) * rRib);
    rib.rotation.y = a;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.13, 0],
    [L.rBarrel * 1.15, 0.014 * S],
    [L.rBarrel * 1.13, 0.030 * S],
    [0, 0.030 * S]
  ], 20);
  const midCollar = markNamedPart(makeMesh('hydrant_mid_collar', midCollarGeo, matDarkIron));
  midCollar.position.set(0, L.barrelY0 + barrelH * 0.74, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const reflectorBandGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.09, 0],
    [L.rBarrel * 1.10, 0.026 * S],
    [L.rBarrel * 1.09, 0.034 * S],
    [0, 0.034 * S]
  ], 20);
  const reflectorBand = markNamedPart(makeMesh('hydrant_reflector_collar', reflectorBandGeo, matReflector, false));
  reflectorBand.position.set(0, L.bonnetY0 - 0.056 * S, 0);
  animGroup.add(reflectorBand);
  reflectorBandGeo.dispose();

  // 3. Bolted Bonnet Flange, Domed Cap, Top Beacon Ring & Pentagon Operating Nut
  const bonnetFlangeH = 0.038 * S;
  const bonnetFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rBonnetFlange, 0],
    [L.rBonnetFlange * 1.02, bonnetFlangeH * 0.5],
    [L.rBonnetFlange * 0.96, bonnetFlangeH],
    [0, bonnetFlangeH]
  ], 22);
  const bonnetFlange = markNamedPart(makeMesh('hydrant_bonnet_flange', bonnetFlangeGeo, matDarkIron));
  bonnetFlange.position.set(0, L.bonnetY0 - 0.010 * S, 0);
  animGroup.add(bonnetFlange);
  bonnetFlangeGeo.dispose();

  const rBonnetBolt = L.rBonnetFlange * 0.84;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const b = makeMesh(`bonnet_bolt_${i + 1}`, boltGeo, matBrass);
    b.position.set(Math.cos(a) * rBonnetBolt, L.bonnetY0 + bonnetFlangeH * 0.88, Math.sin(a) * rBonnetBolt);
    b.rotation.y = a;
    animGroup.add(b);
  }
  boltGeo.dispose();

  const domeH = L.bonnetTopY - (L.bonnetY0 + bonnetFlangeH * 0.65);
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.06, 0],
    [L.rBarrel * 1.02, domeH * 0.25],
    [L.rBarrel * 0.86, domeH * 0.58],
    [L.rBarrel * 0.56, domeH * 0.86],
    [L.rBarrel * 0.34, domeH],
    [0, domeH]
  ], 22);
  const domeMesh = markNamedPart(makeMesh('hydrant_bonnet_dome', domeGeo, matBody));
  domeMesh.position.set(0, L.bonnetY0 + bonnetFlangeH * 0.65, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const beaconRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.42, 0],
    [L.rBarrel * 0.44, 0.016 * S],
    [L.rBarrel * 0.38, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const beaconRing = markNamedPart(makeMesh('hydrant_top_beacon', beaconRingGeo, matReflector, false));
  beaconRing.position.set(0, L.bonnetTopY - 0.008 * S, 0);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  const pentPts = [];
  const rPent = 0.036 * S;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
    pentPts.push([Math.cos(a) * rPent, Math.sin(a) * rPent]);
  }
  const nutH = Math.max(0.042 * S, L.nutTopY - L.bonnetTopY);
  const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pentPts, nutH, 0.007 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const nutMesh = markNamedPart(makeMesh('hydrant_operating_nut', nutGeo, matBrass));
  nutMesh.position.set(0, L.bonnetTopY + nutH * 0.5, 0);
  animGroup.add(nutMesh);
  nutGeo.dispose();

  // 4. Front Pumper Steamer Nozzle (+Z) & Twin Side Hose Nozzles (±X)
  const steamerGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleFront * 1.18, 0],
    [L.rNozzleFront * 1.16, L.nozzleFrontLen * 0.26],
    [L.rNozzleFront * 0.94, L.nozzleFrontLen * 0.34],
    [L.rNozzleFront * 0.96, L.nozzleFrontLen * 0.72],
    [L.rNozzleFront * 1.08, L.nozzleFrontLen * 0.78],
    [L.rNozzleFront * 1.06, L.nozzleFrontLen * 0.94],
    [L.rNozzleFront * 0.88, L.nozzleFrontLen],
    [0, L.nozzleFrontLen]
  ], 18);
  const frontNozzle = markNamedPart(makeMesh('nozzle_front_steamer', steamerGeo, matBrass));
  frontNozzle.rotation.x = Math.PI * 0.5;
  frontNozzle.position.set(0, L.nozzleY, L.rBarrel * 0.76);
  animGroup.add(frontNozzle);
  steamerGeo.dispose();

  const frontCapZ = L.rBarrel * 0.76 + L.nozzleFrontLen;
  const frontLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const frontLug = makeMesh('nozzle_front_lug', frontLugGeo, matDarkIron);
  frontLug.position.set(0, L.nozzleY, frontCapZ + 0.006 * S);
  animGroup.add(frontLug);
  frontLugGeo.dispose();

  const sideNozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleSide * 1.20, 0],
    [L.rNozzleSide * 1.16, L.nozzleSideLen * 0.26],
    [L.rNozzleSide * 0.92, L.nozzleSideLen * 0.34],
    [L.rNozzleSide * 0.95, L.nozzleSideLen * 0.72],
    [L.rNozzleSide * 1.10, L.nozzleSideLen * 0.80],
    [L.rNozzleSide * 1.04, L.nozzleSideLen * 0.96],
    [L.rNozzleSide * 0.84, L.nozzleSideLen],
    [0, L.nozzleSideLen]
  ], 16);
  const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sNoz = markNamedPart(makeMesh(`nozzle_side_${sideTag}`, sideNozzleGeo, matBrass));
    sNoz.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    sNoz.position.set(sx * L.rBarrel * 0.76, L.nozzleY + 0.015 * S, 0);
    animGroup.add(sNoz);

    const sLug = makeMesh(`nozzle_lug_${sideTag}`, sideLugGeo, matDarkIron);
    sLug.position.set(sx * (L.rBarrel * 0.76 + L.nozzleSideLen + 0.005 * S), L.nozzleY + 0.015 * S, 0);
    animGroup.add(sLug);
  }
  sideNozzleGeo.dispose();
  sideLugGeo.dispose();

  // 5. Front Municipal Plaque (+Z) & Rear Inspection Plate (-Z) for 360-Degree Detail
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('hydrant_front_plaque', frontPlaqueGeo, matDarkIron));
  frontPlaque.position.set(0, L.barrelY0 + barrelH * 0.24, L.rWaist + 0.008 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_hydrant_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FD-04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WATER MAIN', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('hydrant_front_decal', frontPlaque, matFrontDecal, [0.104 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124 * S, 0.148 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('hydrant_rear_plate', rearPlateGeo, matDarkIron));
  rearPlate.position.set(0, L.barrelY0 + barrelH * 0.42, -(L.rWaist + 0.008 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const smallBoltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.014 * S, 6);
  for (const [bi, bx, by] of [[1, -0.044, 0.054], [2, 0.044, 0.054], [3, -0.044, -0.054], [4, 0.044, -0.054]]) {
    const rb = makeMesh(`rear_plate_bolt_${bi}`, smallBoltGeo, matBrass);
    rb.rotation.x = Math.PI * 0.5;
    rb.position.set(bx * S, L.barrelY0 + barrelH * 0.42 + by * S, -(L.rWaist + 0.022 * S));
    animGroup.add(rb);
  }
  smallBoltGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_hydrant_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('150 PSI', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSPECTED', w * 0.5, h * 0.66, w - 32);
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.22 });
  mountSurfaceDecal('hydrant_rear_decal', rearPlate, matRearDecal, [0.096 * S, 0.106 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Brass Pressure Gauge (Hero Asymmetry) & Retaining Chains
  if (hasPressureGauge) {
    const gaugeX = L.rBarrel * 0.92 + 0.045 * S;
    const gaugeY = L.nozzleY + 0.115 * S;
    const gaugeZ = 0.055 * S;

    const elbowGeo = makeTaperedTube([
      [L.rBarrel * 0.55, L.nozzleY + 0.075 * S, 0.025 * S],
      [gaugeX - 0.018 * S, L.nozzleY + 0.088 * S, 0.045 * S],
      [gaugeX, gaugeY - L.rGauge * 0.65, gaugeZ]
    ], 0.013 * S, 10, 8, { capEnds: true });
    const elbowMesh = markNamedPart(makeMesh('pressure_gauge_pipe', elbowGeo, matBrass));
    animGroup.add(elbowMesh);
    elbowGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rGauge * 0.94, -0.018 * S],
      [L.rGauge * 1.04, -0.010 * S],
      [L.rGauge * 1.04, 0.016 * S],
      [L.rGauge * 0.90, 0.022 * S],
      [0, 0.022 * S]
    ], 18);
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBodyGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const dialPlateGeo = new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.006 * S, 18);
    const dialPlate = makeMesh('pressure_gauge_backing', dialPlateGeo, matDarkIron);
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(gaugeX, gaugeY, gaugeZ + 0.018 * S);
    animGroup.add(dialPlate);
    dialPlateGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_hydrant_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
        ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333B';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(-0.65) * rad * 0.68, cy + Math.sin(-0.65) * rad * 0.68);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E333B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rad * 0.42, rad * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });

    mountSurfaceDecal('pressure_gauge_dial', dialPlate, matDialDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.005 * S, 18);
    const lensMesh = makeMesh('pressure_gauge_glass', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(gaugeX, gaugeY, gaugeZ + 0.025 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Draped brass retaining chains from upper collar to front & side caps
    const chainFrontGeo = makeTaperedTube([
      [0.055 * S, L.barrelY0 + barrelH * 0.74, L.rBarrel * 0.98],
      [0.068 * S, L.nozzleY - 0.085 * S, frontCapZ - 0.015 * S],
      [0.012 * S, L.nozzleY - 0.018 * S, frontCapZ + 0.002 * S]
    ], 0.0065 * S, 12, 6, { capEnds: true });
    animGroup.add(makeMesh('cap_chain_front', chainFrontGeo, matBrass));
    chainFrontGeo.dispose();

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const sideCapX = sx * (L.rBarrel * 0.76 + L.nozzleSideLen);
      const chainSideGeo = makeTaperedTube([
        [sx * L.rBarrel * 0.98, L.barrelY0 + barrelH * 0.74, 0.032 * S],
        [sideCapX - sx * 0.018 * S, L.nozzleY - 0.072 * S, 0.036 * S],
        [sideCapX, L.nozzleY - 0.008 * S, 0.006 * S]
      ], 0.006 * S, 12, 6, { capEnds: true });
      animGroup.add(makeMesh(`cap_chain_${tag}`, chainSideGeo, matBrass));
      chainSideGeo.dispose();
    }
  }

  // 7. Optional Twin Protective Guard Bollards (Sum-of-Radii Spaced)
  const bollardNodesL = [];
  const bollardNodesR = [];
  if (hasGuardBollards) {
    const footingGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.65, 0],
      [L.rBollard * 1.56, 0.042 * S],
      [L.rBollard * 1.18, 0.056 * S],
      [0, 0.056 * S]
    ], 16);
    const postGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard, 0],
      [L.rBollard, L.bollardH - L.rBollard * 0.95],
      [L.rBollard * 0.86, L.bollardH - L.rBollard * 0.35],
      [L.rBollard * 0.48, L.bollardH - L.rBollard * 0.08],
      [0, L.bollardH]
    ], 16);
    const stripeGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.07, 0],
      [L.rBollard * 1.07, 0.085 * S],
      [0, 0.085 * S]
    ], 16);
    const bRefGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.08, 0],
      [L.rBollard * 1.08, 0.032 * S],
      [0, 0.032 * S]
    ], 16);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * L.bollardX;
      const bz = L.bollardZ;

      const footing = makeMesh(`guard_bollard_foot_${tag}`, footingGeo, matConcrete);
      footing.position.set(bx, 0, bz);
      animGroup.add(footing);

      const post = markNamedPart(makeMesh(`guard_bollard_${tag}`, postGeo, matDarkIron));
      post.position.set(bx, 0.042 * S, bz);
      animGroup.add(post);

      const stripe = makeMesh(`guard_bollard_band_${tag}`, stripeGeo, matHazard);
      stripe.position.set(bx, L.bollardH * 0.56, bz);
      animGroup.add(stripe);

      const bRef = makeMesh(`guard_bollard_reflector_${tag}`, bRefGeo, matReflector, false);
      bRef.position.set(bx, L.bollardH * 0.78, bz);
      animGroup.add(bRef);

      if (sx > 0) bollardNodesL.push(footing, post);
      else bollardNodesR.push(footing, post);
    }
    footingGeo.dispose();
    postGeo.dispose();
    stripeGeo.dispose();
    bRefGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('nozzle_front', animGroup, [0, L.nozzleY, frontCapZ + 0.020 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('nozzle_l', animGroup, [L.rBarrel * 0.76 + L.nozzleSideLen + 0.018 * S, L.nozzleY + 0.015 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('nozzle_r', animGroup, [-(L.rBarrel * 0.76 + L.nozzleSideLen + 0.018 * S), L.nozzleY + 0.015 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('top_stack', animGroup, [0, L.nutTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, barrelMesh, domeMesh, nutMesh, frontNozzle], {
    name: 'col_hydrant_core',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasGuardBollards) {
    addAutoCollider(bollardNodesL, {
      name: 'col_bollard_l',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
    addAutoCollider(bollardNodesR, {
      name: 'col_bollard_r',
      type: 'capsule',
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