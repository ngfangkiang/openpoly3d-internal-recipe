// Asset: yard_flag_mast | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'yard_flag_mast',
  name: 'Yard Flag Mast',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'wind_reactive_flag', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['yard', 'flag', 'mast', 'flagpole', 'courtyard', 'signage', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach beside the dedication plaque',
    top_stack: 'Top finial apex for status beacons or celebratory VFX',
    slot_1: 'Rear plinth ledge for wreaths, planters, or small courtyard props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_white',
      options: ['civic_white', 'nautical_brass', 'heritage_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasYardarm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBaseLights: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Courtyard Mast',
      values: { colorway: 'civic_white', accentColor: '', mastHeight: 3.6, hasYardarm: true, hasBaseLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Heritage Pole',
      values: { colorway: 'heritage_bronze', accentColor: '', mastHeight: 2.6, hasYardarm: false, hasBaseLights: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Nautical Signal Mast',
      values: { colorway: 'nautical_brass', accentColor: '', mastHeight: 4.4, hasYardarm: true, hasBaseLights: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Illuminated Night Mast',
      values: { colorway: 'civic_white', accentColor: '#FF9E2C', mastHeight: 3.8, hasYardarm: true, hasBaseLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Uplighted Flagpole',
      values: { colorway: 'nautical_brass', accentColor: '#2F6FD6', mastHeight: 3.4, hasYardarm: false, hasBaseLights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'courtyard_stone_planter',
    'decorative_park_lantern',
    'wooden_garden_bench',
    'municipal_wayfinding_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_white', 'nautical_brass', 'heritage_bronze'], 'civic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.6, 4.4, 3.6);
  const hasYardarm = options.hasYardarm !== undefined ? Boolean(options.hasYardarm) : true;
  const hasBaseLights = options.hasBaseLights !== undefined ? Boolean(options.hasBaseLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasYardarm, hasBaseLights, nightMode, scale: scaleVal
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
    civic_white:     { stone: '#7D8591', stoneDark: '#5A616D', mast: '#EAEFF5', brass: '#D4A24C', iron: '#3A414A', flag: '#2F6FD6', pennantA: '#C93B4B', pennantB: '#E6B84C', rope: '#E2D4B7', glow: '#FF9E2C' },
    nautical_brass:  { stone: '#737B87', stoneDark: '#4F5763', mast: '#DCE4EC', brass: '#E2B44F', iron: '#2F3844', flag: '#C93B4B', pennantA: '#2F6FD6', pennantB: '#FFF6E5', rope: '#D9C8A9', glow: '#00E5FF' },
    heritage_bronze: { stone: '#847B70', stoneDark: '#5E574E', mast: '#5C4B3B', brass: '#C79642', iron: '#383430', flag: '#3B8C5A', pennantA: '#D4A24C', pennantB: '#C93B4B', rope: '#CFC0A3', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const flagHex = resolveHex(accentColor, pal.flag);

  const S = scaleVal;
  const totalH = mastHeight * S;
  const plinthH1 = 0.16 * S;
  const plinthH2 = 0.36 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinth1 = 0.58 * S;
  const rPlinth2 = 0.35 * S;
  const shoeH = 0.18 * S;
  const mastBaseY = plinthTopY + shoeH * 0.55;
  const mastTopY = totalH - 0.22 * S;
  const mastLen = mastTopY - mastBaseY;
  const rMastBot = 0.068 * S;
  const rMastTop = 0.036 * S;
  const finialTopY = mastTopY + 0.24 * S;
  const cleatY = plinthTopY + 0.72 * S;
  const flagH = clamp(mastHeight * 0.21, 0.56, 0.88, 0.74) * S;
  const flagW = flagH * 1.58;
  const flagCenterY = mastTopY - flagH * 0.5 - 0.12 * S;
  const flagFrac = clamp((flagCenterY - mastBaseY) / Math.max(0.1, mastLen), 0, 1, 0.82);
  const rMastAtFlag = rMastBot + (rMastTop - rMastBot) * flagFrac;
  const yardarmY = mastBaseY + mastLen * 0.64;
  const yardarmHalfW = clamp(mastHeight * 0.23, 0.62, 0.96, 0.82) * S;
  const rYardarm = 0.026 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, rPlinth1, rPlinth2,
    shoeH, mastBaseY, mastTopY, mastLen, rMastBot, rMastTop, finialTopY,
    cleatY, flagH, flagW, flagCenterY, rMastAtFlag,
    yardarmY, yardarmHalfW, rYardarm, hasYardarm, hasBaseLights
  });

  const matStone = makeMat('mat_mast_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_mast_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matMast = makeMat('mat_mast_shaft', 'primary_surface', {
    color: pal.mast, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mast_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mast_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matFlag = makeMat('mat_mast_flag', 'cloth_accent', {
    color: flagHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHoist = makeMat('mat_mast_hoist', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPennantA = makeMat('mat_mast_pennant_a', 'cloth_accent', {
    color: pal.pennantA, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPennantB = makeMat('mat_mast_pennant_b', 'cloth_accent', {
    color: pal.pennantB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_mast_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0
  });
  const matLightLens = makeMat('mat_mast_light_lens', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_mast_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.32, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.flag);
    if (matByName.mat_mast_stone) matByName.mat_mast_stone.color.set(p.stone);
    if (matByName.mat_mast_stone_dark) matByName.mat_mast_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_mast_shaft) matByName.mat_mast_shaft.color.set(p.mast);
    if (matByName.mat_mast_brass) matByName.mat_mast_brass.color.set(p.brass);
    if (matByName.mat_mast_iron) matByName.mat_mast_iron.color.set(p.iron);
    if (matByName.mat_mast_flag) matByName.mat_mast_flag.color.set(fHex);
    if (matByName.mat_mast_pennant_a) matByName.mat_mast_pennant_a.color.set(p.pennantA);
    if (matByName.mat_mast_pennant_b) matByName.mat_mast_pennant_b.color.set(p.pennantB);
    if (matByName.mat_mast_rope) matByName.mat_mast_rope.color.set(p.rope);
    if (matByName.mat_mast_light_lens) {
      matByName.mat_mast_light_lens.color.set(gHex);
      setDayEmissive(matByName.mat_mast_light_lens, gHex, 0.14);
      setNightEmissive(matByName.mat_mast_light_lens, gHex, 1.65);
    }
  });

  // --- Primary Massing: Multi-Tier Octagonal Stone Plinth ---
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1, L.plinthH1 * 0.72],
    [L.rPlinth1 - 0.03 * S, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinth1 = markNamedPart(makeMesh('mast_plinth_lower', plinth1Geo, matStoneDark));
  plinth1.rotation.y = Math.PI / 8;
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rPlinth2 + 0.025 * S, L.plinthH1 - 0.015 * S],
    [L.rPlinth2 + 0.025 * S, L.plinthH1 + 0.04 * S],
    [L.rPlinth2, L.plinthH1 + 0.06 * S],
    [L.rPlinth2 - 0.02 * S, L.plinthTopY - 0.035 * S],
    [L.rPlinth2 - 0.045 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinth2 = markNamedPart(makeMesh('mast_plinth_upper', plinth2Geo, matStone));
  plinth2.rotation.y = Math.PI / 8;
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  // Cast-iron & brass mast shoe collar + 6 hex anchor bolts
  const shoeGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.012 * S],
    [0.21 * S, L.plinthTopY - 0.012 * S],
    [0.21 * S, L.plinthTopY + 0.036 * S],
    [0.16 * S, L.plinthTopY + 0.052 * S],
    [0.115 * S, L.plinthTopY + L.shoeH * 0.76],
    [L.rMastBot + 0.024 * S, L.plinthTopY + L.shoeH],
    [0, L.plinthTopY + L.shoeH]
  ], 16);
  const shoeMesh = markNamedPart(makeMesh('mast_base_shoe', shoeGeo, matIron));
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.028 * S, 6);
  const rBoltRing = 0.172 * S;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`mast_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * rBoltRing, L.plinthTopY + 0.042 * S, Math.sin(ang) * rBoltRing);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Front brass dedication plaque + decal (+Z) & rear service plate (-Z)
  const plaqueZ = (L.rPlinth2 - 0.01 * S) * Math.cos(Math.PI / 8);
  const plaqueY = L.plinthH1 + L.plinthH2 * 0.52;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.024 * S, 0.006 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('mast_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, plaqueZ + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_mast_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YARD MAST', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COURTYARD · 01', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 160, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('mast_plaque_emblem', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const rearPlate = makeMesh('mast_rear_access_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, plaqueY, -(plaqueZ + 0.006 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 6, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`mast_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.068 * S, plaqueY + sy * 0.048 * S, -(plaqueZ + 0.017 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // --- Primary Massing: Tapered Mast Shaft, Section Collars, Truck & Finial ---
  const shaftGeo = makeLatheProfile([
    [0, L.mastBaseY - 0.04 * S],
    [L.rMastBot, L.mastBaseY - 0.04 * S],
    [L.rMastBot * 0.84, L.mastBaseY + L.mastLen * 0.38],
    [L.rMastBot * 0.68, L.mastBaseY + L.mastLen * 0.72],
    [L.rMastTop, L.mastTopY],
    [0, L.mastTopY]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('mast_main_shaft', shaftGeo, matMast));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarFracs = [0.36, 0.72];
  for (const [idx, frac] of collarFracs.entries()) {
    const cy = L.mastBaseY + L.mastLen * frac;
    const rAtC = L.rMastBot + (L.rMastTop - L.rMastBot) * frac;
    const collarGeo = makeLatheProfile([
      [0, cy - 0.032 * S],
      [rAtC + 0.014 * S, cy - 0.026 * S],
      [rAtC + 0.018 * S, cy],
      [rAtC + 0.014 * S, cy + 0.026 * S],
      [0, cy + 0.032 * S]
    ], 16);
    const collar = makeMesh(`mast_section_collar_${idx + 1}`, collarGeo, matBrass);
    animGroup.add(collar);
    collarGeo.dispose();
  }

  // Top truck cap, pulley sheave, glowing beacon ring, and brass finial orb
  const truckGeo = makeLatheProfile([
    [0, L.mastTopY - 0.03 * S],
    [L.rMastTop + 0.028 * S, L.mastTopY - 0.02 * S],
    [L.rMastTop + 0.036 * S, L.mastTopY + 0.035 * S],
    [L.rMastTop + 0.018 * S, L.mastTopY + 0.062 * S],
    [0, L.mastTopY + 0.062 * S]
  ], 16);
  const truckMesh = markNamedPart(makeMesh('mast_top_truck', truckGeo, matIron));
  animGroup.add(truckMesh);
  truckGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(L.rMastTop + 0.032 * S, 0.008 * S, 8, 16);
  const beaconRing = makeMesh('mast_truck_beacon_ring', beaconRingGeo, matLightLens, false);
  beaconRing.rotation.x = Math.PI / 2;
  beaconRing.position.set(0, L.mastTopY + 0.012 * S, 0);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  const pulleyWheelGeo = new THREE.TorusGeometry(0.022 * S, 0.008 * S, 8, 12);
  const pulleyWheel = makeMesh('mast_top_pulley', pulleyWheelGeo, matBrass);
  pulleyWheel.position.set(L.rMastTop + 0.038 * S, L.mastTopY + 0.008 * S, 0);
  animGroup.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.mastTopY + 0.045 * S],
    [0.022 * S, L.mastTopY + 0.055 * S],
    [0.018 * S, L.mastTopY + 0.095 * S],
    [0.062 * S, L.mastTopY + 0.135 * S],
    [0.068 * S, L.mastTopY + 0.165 * S],
    [0.048 * S, L.mastTopY + 0.205 * S],
    [0.012 * S, L.finialTopY - 0.012 * S],
    [0, L.finialTopY]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('mast_finial_orb', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // --- Secondary Detail: Halyard Cleat, Rope Lines, Coil & Asymmetric Inspection Ring ---
  const rMastAtCleat = L.rMastBot + (L.rMastTop - L.rMastBot) * clamp((L.cleatY - L.mastBaseY) / L.mastLen, 0, 1, 0.2);
  const cleatBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.13 * S, 0.048 * S, 0.006 * S, 1, 2.8));
  const cleatBack = makeMesh('mast_cleat_plate', cleatBackGeo, matIron);
  cleatBack.position.set(rMastAtCleat + 0.004 * S, L.cleatY, 0);
  animGroup.add(cleatBack);
  cleatBackGeo.dispose();

  const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.024 * S], [0.048 * S, -0.095 * S], [0.062 * S, -0.080 * S], [0.036 * S, -0.016 * S], [0.036 * S, 0.016 * S], [0.062 * S, 0.080 * S], [0.048 * S, 0.095 * S], [0, 0.024 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const cleatHorn = markNamedPart(makeMesh('mast_halyard_cleat', cleatHornGeo, matBrass));
  cleatHorn.position.set(rMastAtCleat + 0.010 * S, L.cleatY, 0);
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 16);
  const ropeCoil = makeMesh('mast_rope_coil', ropeCoilGeo, matRope);
  ropeCoil.rotation.y = Math.PI / 2;
  ropeCoil.position.set(rMastAtCleat + 0.034 * S, L.cleatY - 0.02 * S, 0);
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  // Twin vertical halyard lines running from cleat to top pulley
  makeStrutBetween('mast_halyard_outer',
    [rMastAtCleat + 0.038 * S, L.cleatY, 0.014 * S],
    [L.rMastTop + 0.042 * S, L.mastTopY + 0.008 * S, 0.012 * S],
    0.0065 * S, matRope, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween('mast_halyard_inner',
    [rMastAtCleat + 0.038 * S, L.cleatY, -0.014 * S],
    [L.rMastTop + 0.042 * S, L.mastTopY + 0.008 * S, -0.012 * S],
    0.0065 * S, matRope, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  // Asymmetric lower mast brass inspection ring + signal bell bracket (-X side)
  const bellArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const bellArm = makeMesh('mast_bell_bracket', bellArmGeo, matIron);
  bellArm.position.set(-(rMastAtCleat + 0.038 * S), L.cleatY + 0.14 * S, 0);
  animGroup.add(bellArm);
  bellArmGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.046 * S, -0.068 * S],
    [0.034 * S, -0.034 * S],
    [0.026 * S, -0.008 * S],
    [0.014 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 12);
  const bellMesh = markNamedPart(makeMesh('mast_courtyard_bell', bellGeo, matBrass));
  bellMesh.position.set(-(rMastAtCleat + 0.072 * S), L.cleatY + 0.132 * S, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // --- Skinned Hero Flag (flag_pivot -> flag_1..4_bone) ---
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.rMastAtFlag + 0.042 * S, L.flagCenterY, 0], {
    role: 'flag_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] },
    idleMotion: { swayAmpDeg: 10, swayHz: 0.65 }
  }));

  const hoistBandGeo = makeRoundedBox(0.042 * S, L.flagH + 0.012 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const hoistBand = makeMesh('flag_hoist_sleeve', hoistBandGeo, matHoist);
  hoistBand.position.set(0.016 * S, 0, 0);
  flagPivot.add(hoistBand);
  hoistBandGeo.dispose();

  const clipRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
  for (const sy of [-1, 1]) {
    const clip = makeMesh(`flag_snap_clip_${sy > 0 ? 'top' : 'bot'}`, clipRingGeo, matBrass);
    clip.position.set(-0.006 * S, sy * (L.flagH * 0.44), 0);
    flagPivot.add(clip);
  }
  clipRingGeo.dispose();

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.014 * S, {
    segX: 12, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
    curveZ: 0.028 * S, slopeZ: 0.0, wrapCurvX: 0.0, pleatAmp: 0.032 * S, pleatCount: 2.5, centered: true
  });
  flagGeo.translate(L.flagW * 0.5 + 0.026 * S, 0, 0);

  const flagRig = bindAutoSkinByAxis('main_flag', flagGeo, matFlag, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    invert: false,
    pinRoot: true,
    parent: flagPivot
  });
  flagGeo.dispose();

  if (flagRig && flagRig.bones) {
    for (const bone of flagRig.bones) {
      registerJoint(bone, {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-24, 24], z: [-10, 10] }
      });
    }
  }

  // --- Structure Knob 1: Optional Nautical / Civic Yardarm Crossbar (along Z) ---
  if (L.hasYardarm) {
    const rAtYard = L.rMastBot + (L.rMastTop - L.rMastBot) * clamp((L.yardarmY - L.mastBaseY) / L.mastLen, 0, 1, 0.64);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox((rAtYard + 0.024 * S) * 2, 0.11 * S, (rAtYard + 0.026 * S) * 2, 0.010 * S, 2, 2.5));
    const clampMesh = markNamedPart(makeMesh('mast_yardarm_clamp', clampGeo, matIron));
    clampMesh.position.set(0, L.yardarmY, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const sparGeo = makeLatheProfile([
      [0, -L.yardarmHalfW],
      [L.rYardarm * 0.62, -L.yardarmHalfW],
      [L.rYardarm, -L.yardarmHalfW * 0.35],
      [L.rYardarm * 1.15, 0],
      [L.rYardarm, L.yardarmHalfW * 0.35],
      [L.rYardarm * 0.62, L.yardarmHalfW],
      [0, L.yardarmHalfW]
    ], 12);
    const sparMesh = markNamedPart(makeMesh('mast_yardarm_spar', sparGeo, matMast));
    sparMesh.rotation.x = Math.PI / 2;
    sparMesh.position.set(0, L.yardarmY, 0);
    animGroup.add(sparMesh);
    sparGeo.dispose();

    const tipCapGeo = makeLatheProfile([
      [0, 0],
      [L.rYardarm * 0.85, 0],
      [L.rYardarm * 1.05, 0.024 * S],
      [L.rYardarm * 0.45, 0.056 * S],
      [0, 0.068 * S]
    ], 10);
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const pennantGeo = makeBeveledExtrude(
      [[0, 0.075 * S], [0.34 * S, 0.008 * S], [0, -0.075 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );

    for (const sz of [-1, 1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const tipCap = makeMesh(`yardarm_tip_${sideTag}`, tipCapGeo, matBrass);
      tipCap.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
      tipCap.position.set(0, L.yardarmY, sz * (L.yardarmHalfW - 0.008 * S));
      animGroup.add(tipCap);

      makeStrutBetween(`yardarm_brace_${sideTag}`,
        [0, L.yardarmY - 0.28 * S, sz * (rAtYard - 0.008 * S)],
        [0, L.yardarmY - 0.008 * S, sz * (L.yardarmHalfW * 0.46)],
        0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );

      const zHalyard = sz * (L.yardarmHalfW * 0.80);
      const pulleyBlock = makeMesh(`yardarm_pulley_${sideTag}`, blockGeo, matBrass);
      pulleyBlock.position.set(0, L.yardarmY - L.rYardarm - 0.016 * S, zHalyard);
      animGroup.add(pulleyBlock);

      makeStrutBetween(`yardarm_halyard_${sideTag}`,
        [0, L.yardarmY - L.rYardarm - 0.02 * S, zHalyard],
        [0, L.yardarmY - 0.52 * S, zHalyard],
        0.0055 * S, matRope, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );

      const pennant = makeMesh(`yardarm_pennant_${sideTag}`, pennantGeo, sz > 0 ? matPennantA : matPennantB);
      pennant.position.set(0.004 * S, L.yardarmY - 0.26 * S, zHalyard);
      pennant.rotation.y = sz * 0.14;
      animGroup.add(pennant);
    }
    tipCapGeo.dispose();
    blockGeo.dispose();
    pennantGeo.dispose();
  }

  // --- Structure Knob 2: Optional Twin Ground Uplight Floodlights ---
  if (L.hasBaseLights) {
    const lightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.032 * S, 0.095 * S, 0.008 * S, 1, 2.8));
    const lampHoodGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.044 * S, -0.055 * S],
      [0.058 * S, 0.025 * S],
      [0.064 * S, 0.072 * S],
      [0.052 * S, 0.072 * S],
      [0.046 * S, 0.035 * S],
      [0, 0.035 * S]
    ], 14);
    const lensGeo = new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.014 * S, 14);
    const glassGeo = new THREE.CylinderGeometry(0.053 * S, 0.053 * S, 0.008 * S, 14);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lx = sx * 0.33 * S;
      const lz = 0.33 * S;
      const ly = L.plinthH1;

      const lBase = makeMesh(`uplight_base_${sideTag}`, lightBaseGeo, matIron);
      lBase.position.set(lx, ly + 0.010 * S, lz);
      animGroup.add(lBase);

      const headY = ly + 0.095 * S;
      makeStrutBetween(`uplight_yoke_a_${sideTag}`,
        [lx - 0.032 * S, ly + 0.018 * S, lz],
        [lx - 0.046 * S, headY, lz],
        0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(`uplight_yoke_b_${sideTag}`,
        [lx + 0.032 * S, ly + 0.018 * S, lz],
        [lx + 0.046 * S, headY, lz],
        0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );

      const headGroup = new THREE.Group();
      headGroup.name = `uplight_head_${sideTag}`;
      headGroup.position.set(lx, headY, lz);
      headGroup.rotation.set(-0.32, sx * -0.45, sx * 0.32);
      animGroup.add(headGroup);

      const hood = markNamedPart(makeMesh(`uplight_hood_${sideTag}`, lampHoodGeo, matIron));
      headGroup.add(hood);

      const lens = makeMesh(`uplight_lens_${sideTag}`, lensGeo, matLightLens, false);
      lens.position.set(0, 0.042 * S, 0);
      headGroup.add(lens);

      const glass = makeMesh(`uplight_glass_${sideTag}`, glassGeo, matGlass, false);
      glass.position.set(0, 0.062 * S, 0);
      headGroup.add(glass);
    }
    lightBaseGeo.dispose();
    lampHoodGeo.dispose();
    lensGeo.dispose();
    glassGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth1 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH1, -L.rPlinth1 * 0.72], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_mast_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinth1, L.plinthTopY * 0.5, L.rPlinth1],
    layer: 'prop'
  });
  addCollider({
    name: 'col_mast_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.finialTopY - L.plinthTopY) * 0.5, 0],
    radius: L.rMastBot * 1.45,
    height: L.finialTopY - L.plinthTopY,
    axis: 'y',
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