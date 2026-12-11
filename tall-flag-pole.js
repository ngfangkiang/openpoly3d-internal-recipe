// Asset: tall_flag_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Civic plaza tall flagpole with stepped octagonal stone plinth, cast-brass collar, horned cleat & halyard, skinned waving banner, optional swallowtail pennant, and night uplights.

export const meta = {
  id: 'tall_flag_pole',
  name: 'Tall Flag Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'civic_landmark', 'wind_animated_flag', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['flagpole', 'flag', 'civic', 'plaza', 'signage', 'outdoor', 'landmark'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_finial: 'Apex finial mount at the top of the mast for custom toppers or weather vanes',
    base_plinth_front: 'Front plinth face for commemorative plaques or civic lanterns',
    flag_tip_fx: 'Trailing edge of the waving flag for wind ribbons or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_royal',
      options: ['civic_royal', 'crimson_ceremonial', 'emerald_park']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 5.6,
      min: 4.2,
      max: 7.0,
      step: 0.2
    },
    hasUplightRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPennant: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hoistRatio: {
      type: 'number',
      group: 'state',
      default: 0.95,
      min: 0.45,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Plaza Flagpole',
      values: { colorway: 'civic_royal', accentColor: '', poleHeight: 5.6, hasUplightRing: true, hasPennant: true, hoistRatio: 0.95, nightMode: false }
    },
    compact_min: {
      label: 'Compact Courtyard Pole',
      values: { colorway: 'emerald_park', accentColor: '', poleHeight: 4.2, hasUplightRing: false, hasPennant: false, hoistRatio: 0.90, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ceremonial Mast',
      values: { colorway: 'crimson_ceremonial', accentColor: '#FFD166', poleHeight: 7.0, hasUplightRing: true, hasPennant: true, hoistRatio: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Illuminated Half-Staff',
      values: { colorway: 'civic_royal', accentColor: '#FF9E2C', poleHeight: 5.8, hasUplightRing: true, hasPennant: false, hoistRatio: 0.50, nightMode: true }
    },
    alt_silhouette: {
      label: 'Park Pennant Mast',
      values: { colorway: 'emerald_park', accentColor: '#00E5FF', poleHeight: 5.0, hasUplightRing: false, hasPennant: true, hoistRatio: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'civic_plaza_lamp_post',
    'wooden_park_notice_board',
    'stone_plaza_bollard',
    'street_direction_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_royal', 'crimson_ceremonial', 'emerald_park'], 'civic_royal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 4.2, 7.0, 5.6);
  const hasUplightRing = options.hasUplightRing !== undefined ? Boolean(options.hasUplightRing) : true;
  const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
  const hoistRatio = clamp(options.hoistRatio, 0.45, 1.0, 0.95);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasUplightRing, hasPennant, hoistRatio, nightMode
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
    civic_royal: {
      stone: '#808894',
      stoneTrim: '#9AA3B0',
      pole: '#C4CFD9',
      brass: '#D8A64A',
      iron: '#3A414A',
      flag: '#2F6FD6',
      pennant: '#E5B84B',
      rope: '#EFE6D5',
      glow: '#FF9E2C'
    },
    crimson_ceremonial: {
      stone: '#7B7572',
      stoneTrim: '#98908A',
      pole: '#CFD5DC',
      brass: '#E2B14B',
      iron: '#363A42',
      flag: '#C93B4B',
      pennant: '#F2C96B',
      rope: '#F5ECDC',
      glow: '#FFB347'
    },
    emerald_park: {
      stone: '#76827B',
      stoneTrim: '#92A097',
      pole: '#B8C4D0',
      brass: '#C99B48',
      iron: '#38423F',
      flag: '#3B8C5A',
      pennant: '#F0C75E',
      rope: '#ECE4D2',
      glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_royal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthLowerH = 0.22;
  const plinthUpperH = 0.30;
  const plinthCapH = 0.08;
  const plinthTopY = plinthLowerH + plinthUpperH + plinthCapH - 0.04;
  const rPlinthLower = 0.74;
  const rPlinthUpper = 0.54;
  const rPlinthCap = 0.58;
  const collarBaseY = plinthTopY - 0.02;
  const collarH = 0.44;
  const mastBaseY = collarBaseY + collarH - 0.06;
  const mastSpan = poleHeight - mastBaseY;
  const rMastBase = 0.072;
  const rMastTop = 0.036;
  const finialBaseY = poleHeight;
  const finialH = 0.36;
  const finialTopY = finialBaseY + finialH;
  const flagH = clamp(poleHeight * 0.165, 0.72, 1.12, 0.92);
  const flagW = flagH * 1.62;
  const flagTopMaxY = poleHeight - 0.16;
  const flagTopMinY = mastBaseY + flagH + 0.55;
  const flagTopY = flagTopMinY + (flagTopMaxY - flagTopMinY) * hoistRatio;
  const flagBotY = flagTopY - flagH;
  const cleatY = Math.min(1.62, mastBaseY + 0.68);
  const pennantH = flagH * 0.28;
  const pennantW = flagW * 0.68;
  const pennantTopY = flagBotY - 0.14;

  const L = strictLayout({
    poleHeight,
    plinthLowerH,
    plinthUpperH,
    plinthCapH,
    plinthTopY,
    rPlinthLower,
    rPlinthUpper,
    rPlinthCap,
    collarBaseY,
    collarH,
    mastBaseY,
    mastSpan,
    rMastBase,
    rMastTop,
    finialBaseY,
    finialH,
    finialTopY,
    flagH,
    flagW,
    flagTopY,
    flagBotY,
    cleatY,
    pennantH,
    pennantW,
    pennantTopY,
    hasUplightRing,
    hasPennant
  });

  const evalMastRadiusAtY = (y) => {
    const t = clamp((y - L.mastBaseY) / L.mastSpan, 0, 1, 0);
    return L.rMastBase + (L.rMastTop - L.rMastBase) * t;
  };

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_plinth_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matPole = makeMat('mat_mast_steel', 'primary_surface', {
    color: pal.pole,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matRope = makeMat('mat_halyard_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matPennant = makeMat('mat_pennant_cloth', 'cloth_accent', {
    color: pal.pennant,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGlow = makeMat('mat_uplight_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_uplight_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const matFlagBanner = makeCanvasDecal('mat_flag_banner', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#E4E8EE';
    ctx2d.fillRect(0, h * 0.14, w, h * 0.11);
    ctx2d.fillRect(0, h * 0.75, w, h * 0.11);

    ctx2d.fillStyle = '#D2D9E3';
    ctx2d.fillRect(0, 0, w * 0.36, h * 0.54);

    ctx2d.strokeStyle = '#FFF3CC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const cx = w * 0.18;
    const cy = h * 0.27;
    const rOuter = h * 0.16;
    const rInner = h * 0.065;
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
      const r = i % 2 === 0 ? rOuter : rInner;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.50, h * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    tint: pal.flag,
    roughness: 0.78,
    metalness: 0.02,
    transparent: false,
    doubleSide: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2E1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B256';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CIVIC PLAZA', w * 0.5, h * 0.42, w - 56);

    ctx2d.fillStyle = '#D8B468';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('EST. HARMONY SQUARE', w * 0.5, h * 0.68, w - 56);
  }, {
    width: 256,
    height: 128,
    roughness: 0.32,
    metalness: 0.45,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_royal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.stoneTrim);
    if (matByName.mat_mast_steel) matByName.mat_mast_steel.color.set(p.pole);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_halyard_rope) matByName.mat_halyard_rope.color.set(p.rope);
    if (matByName.mat_flag_banner) matByName.mat_flag_banner.color.set(p.flag);
    if (matByName.mat_pennant_cloth) matByName.mat_pennant_cloth.color.set(p.pennant);
    if (matByName.mat_uplight_core) {
      matByName.mat_uplight_core.color.set(gHex);
      setDayEmissive(matByName.mat_uplight_core, gHex, 0.08);
      setNightEmissive(matByName.mat_uplight_core, gHex, 1.55);
    }
  });

  // ---- 1. Stepped Octagonal Stone Plinth ----
  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const lowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthLower, 0],
    [L.rPlinthLower, L.plinthLowerH * 0.72],
    [L.rPlinthLower - 0.04, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8, null, 35));
  const plinthLower = markNamedPart(makeMesh('plinth_lower_tier', lowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  plinthGroup.add(plinthLower);
  lowerGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthLowerH - 0.02],
    [L.rPlinthUpper, L.plinthLowerH - 0.02],
    [L.rPlinthUpper - 0.02, L.plinthLowerH + L.plinthUpperH - 0.02],
    [0, L.plinthLowerH + L.plinthUpperH - 0.02]
  ], 8, null, 35));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper_tier', upperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  plinthGroup.add(plinthUpper);
  upperGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - L.plinthCapH],
    [L.rPlinthCap - 0.025, L.plinthTopY - L.plinthCapH],
    [L.rPlinthCap, L.plinthTopY - L.plinthCapH * 0.55],
    [L.rPlinthCap - 0.03, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 35));
  const plinthCap = markNamedPart(makeMesh('plinth_cap_slab', capGeo, matStoneTrim));
  plinthCap.rotation.y = Math.PI / 8;
  plinthGroup.add(plinthCap);
  capGeo.dispose();

  const octApothemUpper = (L.rPlinthUpper - 0.01) * Math.cos(Math.PI / 8);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.026, 0.008, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.46, octApothemUpper + 0.004);
  plinthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('plinth_plaque_inscription', plaqueMesh, matPlaqueDecal, [0.27, 0.125], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: plinthGroup
  });

  // ---- 2. Cast-Brass Base Collar, Anchor Bolts & Tapered Mast ----
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.245, 0],
    [0.245, 0.045],
    [0.225, 0.065],
    [0.165, 0.095],
    [0.145, 0.18],
    [0.118, 0.29],
    [0.128, 0.32],
    [0.102, 0.36],
    [0.092, L.collarH],
    [0, L.collarH]
  ], 18, null, 38);
  const collarMesh = markNamedPart(makeMesh('mast_base_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022, 0],
    [0.022, 0.024],
    [0.014, 0.036],
    [0, 0.038]
  ], 6, null, 30));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(Math.cos(ang) * 0.205, L.collarBaseY + 0.042, Math.sin(ang) * 0.205);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBase, 0],
    [L.rMastBase * 0.82 + L.rMastTop * 0.18, L.mastSpan * 0.35],
    [L.rMastBase * 0.48 + L.rMastTop * 0.52, L.mastSpan * 0.68],
    [L.rMastTop, L.mastSpan],
    [0, L.mastSpan]
  ], 16, null, 45);
  const mastMesh = markNamedPart(makeMesh('flagpole_mast', mastGeo, matPole));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  for (const [idx, frac] of [[1, 0.35], [2, 0.68]]) {
    const ry = L.mastBaseY + L.mastSpan * frac;
    const rRing = evalMastRadiusAtY(ry);
    const ringGeo = makeLatheProfile([
      [0, -0.022],
      [rRing + 0.012, -0.022],
      [rRing + 0.016, 0],
      [rRing + 0.012, 0.022],
      [0, 0.022]
    ], 16, null, 38);
    const ringMesh = makeMesh(`mast_joint_ring_${idx}`, ringGeo, matBrass);
    ringMesh.position.set(0, ry, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // ---- 3. Pulley Truck & Gilded Finial Crown ----
  const truckGeo = makeLatheProfile([
    [0, -0.05],
    [L.rMastTop + 0.016, -0.05],
    [L.rMastTop + 0.032, 0.02],
    [L.rMastTop + 0.042, 0.06],
    [L.rMastTop + 0.018, 0.095],
    [0, 0.095]
  ], 16, null, 38);
  const truckMesh = markNamedPart(makeMesh('pulley_truck_cap', truckGeo, matBrass));
  truckMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(truckMesh);
  truckGeo.dispose();

  const pulleyHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.072, 0.046, 0.010, 2, 2.4));
  const pulleyHousing = markNamedPart(makeMesh('pulley_housing', pulleyHousingGeo, matIron));
  pulleyHousing.position.set(L.rMastTop + 0.042, L.finialBaseY + 0.018, 0);
  animGroup.add(pulleyHousing);
  pulleyHousingGeo.dispose();

  const pulleyWheelGeo = new THREE.TorusGeometry(0.028, 0.009, 8, 14);
  const pulleyWheel = makeMesh('pulley_wheel', pulleyWheelGeo, matBrass);
  pulleyWheel.position.set(L.rMastTop + 0.068, L.finialBaseY + 0.018, 0);
  animGroup.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0.07],
    [0.032, 0.07],
    [0.026, 0.125],
    [0.058, 0.155],
    [0.096, 0.205],
    [0.105, 0.245],
    [0.092, 0.292],
    [0.052, 0.328],
    [0.018, 0.348],
    [0, L.finialH]
  ], 18, null, 45);
  const finialMesh = markNamedPart(makeMesh('finial_orb_crown', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(0.046, 0.009, 8, 16);
  const beaconRing = makeMesh('finial_beacon_ring', beaconRingGeo, matGlow, false);
  beaconRing.rotation.x = Math.PI / 2;
  beaconRing.position.set(0, L.finialBaseY + 0.135, 0);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  // ---- 4. Horned Cleat & Braided Halyard Rope ----
  const rMastCleat = evalMastRadiusAtY(L.cleatY);
  const cleatPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.16, 0.052, 0.008, 2, 2.4));
  const cleatPlate = markNamedPart(makeMesh('halyard_cleat_plate', cleatPlateGeo, matBrass));
  cleatPlate.position.set(rMastCleat + 0.008, L.cleatY, 0);
  animGroup.add(cleatPlate);
  cleatPlateGeo.dispose();

  const cleatHornGeo = makeTaperedTube([
    [0, -0.095, 0],
    [0.024, -0.045, 0],
    [0.030, 0, 0],
    [0.024, 0.045, 0],
    [0, 0.095, 0]
  ], [0.008, 0.013, 0.015, 0.013, 0.008], 12, 8);
  const cleatHorn = markNamedPart(makeMesh('halyard_cleat_horn', cleatHornGeo, matBrass));
  cleatHorn.position.set(rMastCleat + 0.026, L.cleatY, 0);
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const cleatBoltGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const [bIdx, by] of [[1, -0.048], [2, 0.048]]) {
    const cb = makeMesh(`cleat_bolt_${bIdx}`, cleatBoltGeo, matIron);
    cb.position.set(rMastCleat + 0.024, L.cleatY + by, 0);
    animGroup.add(cb);
  }
  cleatBoltGeo.dispose();

  const rMastFlagTop = evalMastRadiusAtY(L.flagTopY);
  const pulleyX = L.rMastTop + 0.072;
  const ropeSpanFrontGeo = makeTaperedTube([
    [rMastCleat + 0.042, L.cleatY + 0.015, 0.012],
    [rMastFlagTop + 0.042, L.flagBotY, 0.014],
    [rMastFlagTop + 0.038, L.flagTopY, 0.012],
    [pulleyX, L.finialBaseY + 0.018, 0.010],
    [pulleyX + 0.012, L.finialBaseY + 0.038, 0],
    [pulleyX, L.finialBaseY + 0.018, -0.010],
    [rMastFlagTop + 0.032, L.flagTopY, -0.012],
    [rMastCleat + 0.038, L.cleatY + 0.015, -0.012]
  ], 0.0075, 28, 7);
  const halyardRope = markNamedPart(makeMesh('halyard_rope_loop', ropeSpanFrontGeo, matRope));
  animGroup.add(halyardRope);
  ropeSpanFrontGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.048, 0.012, 8, 16);
  const ropeCoil = makeMesh('halyard_rope_coil', ropeCoilGeo, matRope);
  ropeCoil.rotation.y = Math.PI / 2;
  ropeCoil.position.set(rMastCleat + 0.048, L.cleatY - 0.055, 0);
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  // ---- 5. Skinned Waving Main Flag (makeSubdividedSheet + bindAutoSkinByAxis) ----
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [rMastFlagTop + 0.042, L.flagTopY, 0], {
    role: 'flag_hoist',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.014, {
    segX: 16,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.0,
    curveZ: -0.08,
    pleatAmp: 0.068,
    pleatCount: 2.5,
    centered: false
  });
  flagGeo.translate(L.flagW * 0.5, 0, 0);

  const flagRig = bindAutoSkinByAxis('flag_banner', flagGeo, matFlagBanner, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  flagGeo.dispose();
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);

  for (let i = 0; i < flagRig.bones.length; i++) {
    registerJoint(flagRig.bones[i], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-28, 28], z: [-12, 12] }
    });
  }

  const headingGeo = makeRoundedBox(0.036, L.flagH + 0.012, 0.022, 0.006, 2, 2.4);
  const headingSleeve = makeMesh('flag_hoist_sleeve', headingGeo, matRope);
  headingSleeve.position.set(0.012, -L.flagH * 0.5, 0);
  flagPivot.add(headingSleeve);
  headingGeo.dispose();

  const clipGeo = new THREE.TorusGeometry(0.018, 0.005, 6, 12);
  for (const [cIdx, cy] of [[1, -0.045], [2, -L.flagH + 0.045]]) {
    const clip = makeMesh(`flag_grommet_clip_${cIdx}`, clipGeo, matBrass);
    clip.position.set(-0.008, cy, 0);
    flagPivot.add(clip);
  }
  clipGeo.dispose();

  // ---- 6. Optional Swallowtail Pennant (Structure Knob) ----
  if (L.hasPennant) {
    const rMastPennant = evalMastRadiusAtY(L.pennantTopY);
    const pennantRingGeo = new THREE.TorusGeometry(rMastPennant + 0.014, 0.008, 8, 16);
    const pennantRing = makeMesh('pennant_swivel_ring', pennantRingGeo, matBrass);
    pennantRing.rotation.x = Math.PI / 2;
    pennantRing.position.set(0, L.pennantTopY - L.pennantH * 0.5, 0);
    animGroup.add(pennantRing);
    pennantRingGeo.dispose();

    const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [rMastPennant + 0.022, L.pennantTopY, 0], {
      role: 'flag_hoist',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));

    const pennantGeo = makeSubdividedSheet(L.pennantW, L.pennantH, 0.010, {
      segX: 10,
      segY: 4,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.72,
      curveZ: -0.06,
      pleatAmp: 0.042,
      pleatCount: 2.0,
      centered: false
    });
    pennantGeo.translate(L.pennantW * 0.5, 0, 0);

    const pennantRig = bindAutoSkinByAxis('pennant_streamer', pennantGeo, matPennant, {
      boneCount: 3,
      bonePrefix: 'pennant',
      axis: 'x',
      pinRoot: true,
      parent: pennantPivot,
      shadow: true
    });
    pennantGeo.dispose();
    pennantRig.mesh.receiveShadow = false;
    markNamedPart(pennantRig.mesh);

    for (let i = 0; i < pennantRig.bones.length; i++) {
      registerJoint(pennantRig.bones[i], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-32, 32], z: [-14, 14] }
      });
    }
  }

  // ---- 7. Optional Twin Ground Uplight Floodlamps (Structure Knob) ----
  if (L.hasUplightRing) {
    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.032, 0.11, 0.008, 2, 2.4));
    const lampBodyGeo = makeLatheProfile([
      [0, -0.075],
      [0.042, -0.075],
      [0.056, -0.045],
      [0.068, 0.045],
      [0.074, 0.072],
      [0.060, 0.072],
      [0.054, 0.048],
      [0, 0.048]
    ], 14, null, 38);
    const lensCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.050, 0.046, 0.016, 12)));
    const lensGlassGeo = new THREE.SphereGeometry(0.056, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);

    const lampAngles = [-0.72, 0.72];
    for (const [idx, ang] of lampAngles.entries()) {
      const sideTag = idx === 0 ? 'r' : 'l';
      const lx = Math.sin(ang) * 0.59;
      const lz = Math.cos(ang) * 0.59;
      const lampRoot = makeGroup(`uplight_${sideTag}_group`);
      lampRoot.position.set(lx, L.plinthLowerH - 0.006, lz);
      lampRoot.rotation.y = ang + Math.PI;
      animGroup.add(lampRoot);

      const base = makeMesh(`uplight_base_${sideTag}`, lampBaseGeo, matIron);
      base.position.set(0, 0.016, 0);
      lampRoot.add(base);

      makeStrutBetween(`uplight_yoke_l_${sideTag}`, [-0.048, 0.022, 0], [-0.056, 0.105, 0], 0.010, matIron, { parent: lampRoot, embed: 0.008 });
      makeStrutBetween(`uplight_yoke_r_${sideTag}`, [0.048, 0.022, 0], [0.056, 0.105, 0], 0.010, matIron, { parent: lampRoot, embed: 0.008 });

      const headGroup = makeGroup(`uplight_head_${sideTag}`);
      headGroup.position.set(0, 0.115, 0);
      headGroup.rotation.x = 0.52;
      lampRoot.add(headGroup);

      const body = markNamedPart(makeMesh(`uplight_housing_${sideTag}`, lampBodyGeo, matBrass));
      headGroup.add(body);

      const core = makeMesh(`uplight_core_${sideTag}`, lensCoreGeo, matGlow, false);
      core.position.set(0, 0.054, 0);
      headGroup.add(core);

      const glass = makeMesh(`uplight_glass_${sideTag}`, lensGlassGeo, matGlass, false);
      glass.position.set(0, 0.052, 0);
      headGroup.add(glass);

      const conduitGeo = makeTaperedTube([
        [0, 0.018, -0.032],
        [0, 0.022, -0.075],
        [0, -0.015, -0.105]
      ], 0.009, 8, 6);
      const conduit = makeMesh(`uplight_conduit_${sideTag}`, conduitGeo, matIron);
      lampRoot.add(conduit);
      conduitGeo.dispose();
    }

    lampBaseGeo.dispose();
    lampBodyGeo.dispose();
    lensCoreGeo.dispose();
    lensGlassGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('top_finial', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('base_plinth_front', animGroup, [0, L.plinthLowerH + L.plinthUpperH * 0.46, octApothemUpper + 0.025], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('flag_tip_fx', flagRig.tipBone, flagRig.tipLocalPos, [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_flagpole_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(mastMesh, {
    name: 'col_flagpole_mast',
    type: 'capsule',
    axis: 'y',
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