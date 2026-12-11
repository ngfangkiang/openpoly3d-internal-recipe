// Asset: racing_tire_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted motorsport tire stack barrier with alloy spare slick, pallet rig, tie-down straps & LED beacon.

export const meta = {
  id: 'racing_tire_pile',
  name: 'Racing Tire Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_barrier', 'destructible_obstacle', 'customizable_colorway'],
  sceneTags: ['racing', 'tire', 'pile', 'barrier', 'motorsport', 'pitlane', 'debris', 'obstacle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the tallest tire stack for stacking cones, trophies, or pit gear',
    slot_1: 'Front-right floor pad beside the leaning tire for fuel cans, jacks, or tools',
    slot_2: 'Top center of the secondary tire stack for flags or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red_white',
      options: ['apex_red_white', 'pit_hazard_yellow', 'midnight_slick']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasSafetyRig: {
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
      label: 'Apex Red-White Barrier',
      values: { colorway: 'apex_red_white', accentColor: '', stackHeight: 3, hasSafetyRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slick Stack',
      values: { colorway: 'midnight_slick', accentColor: '', stackHeight: 2, hasSafetyRig: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pit-Wall Stack',
      values: { colorway: 'pit_hazard_yellow', accentColor: '', stackHeight: 5, hasSafetyRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Endurance Beacon',
      values: { colorway: 'apex_red_white', accentColor: '#00E5FF', stackHeight: 4, hasSafetyRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unstrapped Pile',
      values: { colorway: 'pit_hazard_yellow', accentColor: '#FF9E2C', stackHeight: 4, hasSafetyRig: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'racing_traffic_cone',
    'pit_lane_fuel_can',
    'checkered_track_barrier',
    'motorsport_tool_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red_white', 'pit_hazard_yellow', 'midnight_slick'], 'apex_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clampInt(options.stackHeight, 2, 5, 3);
  const hasSafetyRig = options.hasSafetyRig !== undefined ? Boolean(options.hasSafetyRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackHeight, hasSafetyRig, nightMode, scale: scaleVal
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
    apex_red_white: {
      rubber: '#2A2F38',
      paintPrimary: '#D93848',
      paintAlt: '#F3F5F8',
      pallet: '#8C6239',
      steel: '#3B424D',
      alloy: '#C4CFD9',
      brass: '#D8A448',
      strap: '#2F6FD6',
      cone: '#F26422',
      beacon: '#FF9E2C'
    },
    pit_hazard_yellow: {
      rubber: '#272C34',
      paintPrimary: '#F2B82E',
      paintAlt: '#2E333B',
      pallet: '#7A5430',
      steel: '#353C46',
      alloy: '#B8C4D0',
      brass: '#E2B44C',
      strap: '#C93B4B',
      cone: '#FF7A24',
      beacon: '#FF9E2C'
    },
    midnight_slick: {
      rubber: '#232830',
      paintPrimary: '#3B82F6',
      paintAlt: '#E2E8F0',
      pallet: '#5E4632',
      steel: '#2F3640',
      alloy: '#D0DBE5',
      brass: '#C99846',
      strap: '#38BDF8',
      cone: '#EF4444',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rTire = 0.31 * S;
  const rInner = 0.162 * S;
  const tireW = 0.235 * S;
  const palletW = 1.56 * S;
  const palletD = 1.48 * S;
  const palletH = 0.095 * S;
  const floorY = hasSafetyRig ? palletH : 0.0;
  const countA = stackHeight;
  const countB = Math.max(2, stackHeight - 1);
  const countC = Math.max(1, stackHeight - 2);
  const stackAX = -0.34 * S;
  const stackAZ = -0.22 * S;
  const stackBX = 0.35 * S;
  const stackBZ = -0.17 * S;
  const stackCX = -0.22 * S;
  const stackCZ = 0.43 * S;
  const leanTilt = 0.27;
  const leanX = 0.37 * S;
  const leanZ = 0.35 * S;
  const leanCenterY = floorY + rTire * Math.cos(leanTilt) + (tireW * 0.5) * Math.sin(leanTilt) - 0.006 * S;
  const signPostX = 0.62 * S;
  const signPostZ = -0.56 * S;
  const signPostH = Math.max(1.22 * S, floorY + countA * tireW + 0.34 * S);
  const coneX = 0.56 * S;
  const coneZ = 0.54 * S;

  const L = strictLayout({
    S, rTire, rInner, tireW, palletW, palletD, palletH, floorY,
    countA, countB, countC,
    stackAX, stackAZ, stackBX, stackBZ, stackCX, stackCZ,
    leanTilt, leanX, leanZ, leanCenterY,
    signPostX, signPostZ, signPostH, coneX, coneZ,
    hasSafetyRig: hasSafetyRig ? 1 : 0
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.55;
  const weatherMode = roleProfile ? roleProfile.weatheringPreset : 'subtle';

  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: weatherMode,
    aoMode: 'warm'
  });
  const matPaintPrimary = makeMat('mat_tire_paint_primary', 'secondary_trim', {
    color: pal.paintPrimary,
    roughness: 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: weatherMode
  });
  const matPaintAlt = makeMat('mat_tire_paint_alt', 'secondary_trim', {
    color: pal.paintAlt,
    roughness: 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: weatherMode
  });
  const matPalletWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet,
    roughness: 0.76,
    metalness: 0.02,
    weathering: weatherMode
  });
  const matSteel = makeMat('mat_steel_dark', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matAlloy = makeMat('mat_alloy_rim', 'metal_hardware', {
    color: pal.alloy,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_strap_cloth', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCone = makeMat('mat_safety_cone', 'secondary_trim', {
    color: pal.cone,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_paint_primary) matByName.mat_tire_paint_primary.color.set(p.paintPrimary);
    if (matByName.mat_tire_paint_alt) matByName.mat_tire_paint_alt.color.set(p.paintAlt);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.steel);
    if (matByName.mat_alloy_rim) matByName.mat_alloy_rim.color.set(p.alloy);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_strap_cloth) matByName.mat_strap_cloth.color.set(p.strap);
    if (matByName.mat_safety_cone) matByName.mat_safety_cone.color.set(p.cone);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_glow, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, bHex, 1.55);
    }
  });

  const tireSeg = lodSeg(20, 12);
  const hw = L.tireW * 0.5;
  const tireProfile = [
    [L.rInner, -hw * 0.72],
    [L.rInner + 0.024 * S, -hw * 0.88],
    [L.rTire - 0.048 * S, -hw],
    [L.rTire - 0.014 * S, -hw * 0.90],
    [L.rTire, -hw * 0.64],
    [L.rTire + 0.004 * S, 0],
    [L.rTire, hw * 0.64],
    [L.rTire - 0.014 * S, hw * 0.90],
    [L.rTire - 0.048 * S, hw],
    [L.rInner + 0.024 * S, hw * 0.88],
    [L.rInner, hw * 0.72],
    [L.rInner - 0.008 * S, hw * 0.35],
    [L.rInner - 0.008 * S, -hw * 0.35],
    [L.rInner, -hw * 0.72]
  ];
  const tireGeo = makeLatheProfile(tireProfile, tireSeg, null, 38);

  const rBandIn = L.rInner + 0.042 * S;
  const rBandOut = L.rTire - 0.056 * S;
  const bandH = 0.009 * S;
  const sidewallBandProfile = [
    [rBandIn, 0],
    [rBandOut, 0],
    [rBandOut - 0.006 * S, bandH],
    [rBandIn + 0.006 * S, bandH],
    [rBandIn, 0]
  ];
  const sidewallBandGeo = makeLatheProfile(sidewallBandProfile, lodSeg(16, 10), null, 45);

  const treadGrooveProfile = [
    [L.rTire - 0.002 * S, -0.016 * S],
    [L.rTire + 0.008 * S, -0.012 * S],
    [L.rTire + 0.008 * S, 0.012 * S],
    [L.rTire - 0.002 * S, 0.016 * S],
    [L.rTire - 0.002 * S, -0.016 * S]
  ];
  const treadRibGeo = makeLatheProfile(treadGrooveProfile, tireSeg, null, 45);

  const stacksSpec = [
    { key: 'a', x: L.stackAX, z: L.stackAZ, count: L.countA },
    { key: 'b', x: L.stackBX, z: L.stackBZ, count: L.countB },
    { key: 'c', x: L.stackCX, z: L.stackCZ, count: L.countC }
  ];

  let topStackATire = null;
  let topStackBTire = null;

  for (const st of stacksSpec) {
    for (let i = 0; i < st.count; i++) {
      const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.036 * S;
      const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.036 * S;
      const ty = L.floorY + i * (L.tireW - 0.005 * S) + L.tireW * 0.5 - (i === 0 ? 0.004 * S : 0);
      const isPainted = (st.key === 'a' && i % 2 === 1) || (st.key === 'b' && i % 2 === 0) || (st.key === 'c' && i === st.count - 1);
      const tMat = isPainted ? ((i + (st.key === 'b' ? 1 : 0)) % 2 === 0 ? matPaintPrimary : matPaintAlt) : matRubber;
      const tireName = `tire_stack_${st.key}_${i + 1}`;
      const tireMesh = makeMesh(tireName, tireGeo, tMat);
      if (i === 0 || i === st.count - 1) markNamedPart(tireMesh);
      tireMesh.position.set(st.x + jitterX, ty, st.z + jitterZ);
      tireMesh.rotation.y = rand() * Math.PI * 2;
      animGroup.add(tireMesh);

      if (i === st.count - 1) {
        const bandMat = isPainted ? matRubber : matPaintPrimary;
        const topBand = makeMesh(`tire_band_${st.key}_${i + 1}`, sidewallBandGeo, bandMat);
        topBand.position.set(st.x + jitterX, ty + hw - 0.002 * S, st.z + jitterZ);
        animGroup.add(topBand);
        if (st.key === 'a') topStackATire = { x: st.x + jitterX, y: ty + hw, z: st.z + jitterZ };
        if (st.key === 'b') topStackBTire = { x: st.x + jitterX, y: ty + hw, z: st.z + jitterZ };
      } else if (!isPainted) {
        const rib = makeMesh(`tire_rib_${st.key}_${i + 1}`, treadRibGeo, matPaintPrimary);
        rib.position.set(st.x + jitterX, ty, st.z + jitterZ);
        animGroup.add(rib);
      }
    }
  }

  const leaningGroup = markNamedPart(makeGroup('leaning_hero_tire'));
  leaningGroup.position.set(L.leanX, L.leanCenterY, L.leanZ);
  leaningGroup.rotation.set(-L.leanTilt, -0.34, 0.04);
  animGroup.add(leaningGroup);

  const leaningTire = markNamedPart(makeMesh('tire_leaning_slick', tireGeo, matRubber));
  leaningTire.rotation.x = Math.PI * 0.5;
  leaningGroup.add(leaningTire);

  const leaningBandF = makeMesh('tire_leaning_band_f', sidewallBandGeo, matPaintPrimary);
  leaningBandF.rotation.x = Math.PI * 0.5;
  leaningBandF.position.set(0, 0, hw - 0.002 * S);
  leaningGroup.add(leaningBandF);

  const leaningBandB = makeMesh('tire_leaning_band_b', sidewallBandGeo, matPaintAlt);
  leaningBandB.rotation.x = -Math.PI * 0.5;
  leaningBandB.position.set(0, 0, -(hw - 0.002 * S));
  leaningGroup.add(leaningBandB);

  const rimBarrelProfile = [
    [0, -hw * 0.52],
    [L.rInner * 0.92, -hw * 0.52],
    [L.rInner + 0.008 * S, -hw * 0.62],
    [L.rInner + 0.008 * S, hw * 0.62],
    [L.rInner * 0.88, hw * 0.54],
    [L.rInner * 0.84, hw * 0.24],
    [L.rInner * 0.34, hw * 0.22],
    [L.rInner * 0.34, hw * 0.42],
    [0, hw * 0.42]
  ];
  const rimBarrelGeo = makeLatheProfile(rimBarrelProfile, lodSeg(18, 12), null, 35);
  const rimBarrel = markNamedPart(makeMesh('leaning_alloy_rim', rimBarrelGeo, matAlloy));
  rimBarrel.rotation.x = Math.PI * 0.5;
  leaningGroup.add(rimBarrel);

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.rInner * 0.86, 0.022 * S, 0.005 * S, 1, 2.8));
  for (let si = 0; si < 5; si++) {
    const ang = (si / 5) * Math.PI * 2;
    const spoke = makeMesh(`leaning_rim_spoke_${si + 1}`, spokeGeo, matAlloy);
    spoke.position.set(Math.cos(ang) * L.rInner * 0.48, Math.sin(ang) * L.rInner * 0.48, hw * 0.34);
    spoke.rotation.z = ang - Math.PI * 0.5;
    leaningGroup.add(spoke);
  }

  const centerNutProfile = [
    [0, 0],
    [0.044 * S, 0],
    [0.038 * S, 0.032 * S],
    [0.026 * S, 0.046 * S],
    [0, 0.046 * S]
  ];
  const centerNutGeo = makeLatheProfile(centerNutProfile, 6, null, 20);
  const centerNut = makeMesh('leaning_center_lock', centerNutGeo, matBrass);
  centerNut.rotation.x = Math.PI * 0.5;
  centerNut.position.set(0, 0, hw * 0.36);
  leaningGroup.add(centerNut);

  const matRimDecal = makeCanvasDecal('mat_tire_sidewall_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.paintPrimary;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, -0.65, 0.65);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI - 0.65, Math.PI + 0.65);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX GT', w * 0.5, h * 0.16, w * 0.52);
    ctx2d.fillText('SLICK', w * 0.5, h * 0.84, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('leaning_tire_decal', leaningTire, matRimDecal, [L.rTire * 1.72, L.rTire * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leaningTire
  });

  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.075 * S, 0], [0.062 * S, 0.068 * S], [-0.045 * S, 0.022 * S]],
    0.11 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const chockF = markNamedPart(makeMesh('rubber_chock_front', chockGeo, matSteel));
  chockF.position.set(L.leanX + 0.08 * S, L.floorY - 0.002 * S, L.leanZ + 0.18 * S);
  chockF.rotation.y = 0.65;
  animGroup.add(chockF);

  const chockL = makeMesh('rubber_chock_side', chockGeo, matSteel);
  chockL.position.set(L.stackCX - 0.24 * S, L.floorY - 0.002 * S, L.stackCZ + 0.24 * S);
  chockL.rotation.y = -0.55;
  animGroup.add(chockL);

  if (hasSafetyRig) {
    const stringerH = L.palletH * 0.66;
    const slatH = L.palletH * 0.34;
    const stringerGeo = makeRoundedBox(0.11 * S, stringerH, L.palletD - 0.06 * S, 0.012 * S, 1, smoothVal);
    for (const [si, sx] of [-0.62 * S, 0, 0.62 * S].entries()) {
      const str = makeMesh(`pallet_stringer_${si + 1}`, stringerGeo, matPalletWood);
      str.position.set(sx, stringerH * 0.5, 0);
      animGroup.add(str);
    }

    const slatGeo = makeRoundedBox(L.palletW, slatH, 0.22 * S, 0.009 * S, 1, smoothVal);
    for (let i = 0; i < 5; i++) {
      const sz = -0.58 * S + i * 0.29 * S;
      const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matPalletWood);
      if (i === 0) markNamedPart(slat);
      slat.position.set(0, stringerH + slatH * 0.5, sz);
      animGroup.add(slat);
    }

    const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.palletH + 0.014 * S, 0.14 * S, 0.014 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bumper = makeMesh(`pallet_corner_${tag}`, cornerBumperGeo, matSteel);
        bumper.position.set(sx * (L.palletW * 0.5 - 0.055 * S), L.palletH * 0.5 + 0.004 * S, sz * (L.palletD * 0.5 - 0.055 * S));
        animGroup.add(bumper);

        const riv = makeMesh(`pallet_rivet_${tag}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.palletW * 0.5 - 0.03 * S), L.palletH + 0.008 * S, sz * (L.palletD * 0.5 - 0.03 * S));
        animGroup.add(riv);
      }
    }
    stringerGeo.dispose();
    slatGeo.dispose();
    cornerBumperGeo.dispose();
    rivetGeo.dispose();

    const strapY = L.floorY + Math.min(L.countA, L.countB) * L.tireW * 0.55;
    const strapPts = [
      [L.stackAX - L.rTire - 0.012 * S, strapY, L.stackAZ],
      [L.stackAX - 0.14 * S, strapY, L.stackAZ + L.rTire + 0.022 * S],
      [L.stackBX + 0.14 * S, strapY, L.stackBZ + L.rTire + 0.022 * S],
      [L.stackBX + L.rTire + 0.012 * S, strapY, L.stackBZ],
      [L.stackBX + 0.14 * S, strapY, L.stackBZ - L.rTire - 0.022 * S],
      [L.stackAX - 0.14 * S, strapY, L.stackAZ - L.rTire - 0.022 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 24, 6, {
      closed: true,
      profile: 'strap',
      aspect: 2.2,
      normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('tie_down_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.058 * S, 0.036 * S, 0.008 * S, 1, 3.0));
    const buckleF = markNamedPart(makeMesh('strap_buckle_front', buckleGeo, matBrass));
    buckleF.position.set(0.0, strapY, (L.stackAZ + L.stackBZ) * 0.5 + L.rTire + 0.026 * S);
    animGroup.add(buckleF);

    const buckleB = makeMesh('strap_buckle_back', buckleGeo, matBrass);
    buckleB.position.set(0.0, strapY, (L.stackAZ + L.stackBZ) * 0.5 - L.rTire - 0.026 * S);
    animGroup.add(buckleB);
    buckleGeo.dispose();

    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.18 * S, 0.010 * S, 1, 3.0));
    const postBase = makeMesh('sign_post_flange', postBaseGeo, matSteel);
    postBase.position.set(L.signPostX, L.floorY + 0.018 * S, L.signPostZ);
    animGroup.add(postBase);
    postBaseGeo.dispose();

    const postMesh = markNamedPart(makeStrutBetween(
      'barrier_sign_post',
      [L.signPostX, L.floorY + 0.02 * S, L.signPostZ],
      [L.signPostX, L.signPostH, L.signPostZ],
      [0.028 * S, 0.024 * S],
      matSteel,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    ));
    void postMesh;

    const signBoardW = 0.48 * S;
    const signBoardH = 0.24 * S;
    const signBoardD = 0.042 * S;
    const signBoardGeo = makeRecessedPanel(signBoardW, signBoardH, signBoardD, 0.024 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' });
    const signBoard = markNamedPart(makeMesh('pit_chevron_sign', signBoardGeo, matSteel));
    signBoard.position.set(L.signPostX - 0.04 * S, L.signPostH - 0.22 * S, L.signPostZ + 0.028 * S);
    signBoard.rotation.y = -0.22;
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_pit_chevron_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paintAlt;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.paintPrimary;
      for (let sx = -h; sx < w + h; sx += 72) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h);
        ctx2d.lineTo(sx + 34, h);
        ctx2d.lineTo(sx + 34 + h * 0.55, 0);
        ctx2d.lineTo(sx + h * 0.55, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E242D';
      ctx2d.fillRect(28, h * 0.28, w - 56, h * 0.44);
      ctx2d.strokeStyle = '#F8FAFC';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(32, h * 0.30, w - 64, h * 0.40);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIT BARRIER', w * 0.5, h * 0.51, w - 92);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.1 });

    mountSurfaceDecal('pit_sign_face', signBoard, matSignDecal, [signBoardW * 0.86, signBoardH * 0.78], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.004 * S,
      parent: signBoard
    });

    const beaconBaseProfile = [
      [0, 0],
      [0.068 * S, 0],
      [0.072 * S, 0.022 * S],
      [0.056 * S, 0.044 * S],
      [0, 0.044 * S]
    ];
    const beaconBaseGeo = makeLatheProfile(beaconBaseProfile, lodSeg(14, 10), null, 35);
    const beaconBase = makeMesh('beacon_housing', beaconBaseGeo, matSteel);
    beaconBase.position.set(L.signPostX, L.signPostH - 0.008 * S, L.signPostZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeProfile = [
      [0, 0],
      [0.050 * S, 0],
      [0.052 * S, 0.065 * S],
      [0.042 * S, 0.115 * S],
      [0.022 * S, 0.138 * S],
      [0, 0.144 * S]
    ];
    const beaconDomeGeo = makeLatheProfile(beaconDomeProfile, lodSeg(14, 10), null, 45);
    const beaconDome = markNamedPart(makeMesh('beacon_lens', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(L.signPostX, L.signPostH + 0.032 * S, L.signPostZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const beaconCapGeo = makeRoundedBox(0.066 * S, 0.018 * S, 0.066 * S, 0.006 * S, 1, 2.5);
    const beaconCap = makeMesh('beacon_cap', beaconCapGeo, matSteel);
    beaconCap.position.set(L.signPostX, L.signPostH + 0.174 * S, L.signPostZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const coneBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.8));
    const coneBase = markNamedPart(makeMesh('safety_cone_base', coneBaseGeo, matRubber));
    coneBase.position.set(L.coneX, L.floorY + 0.012 * S, L.coneZ);
    coneBase.rotation.y = 0.22;
    animGroup.add(coneBase);
    coneBaseGeo.dispose();

    const coneBodyProfile = [
      [0, 0],
      [0.095 * S, 0],
      [0.032 * S, 0.34 * S],
      [0.022 * S, 0.355 * S],
      [0, 0.355 * S]
    ];
    const coneBodyGeo = makeLatheProfile(coneBodyProfile, lodSeg(14, 10), null, 35);
    const coneBody = markNamedPart(makeMesh('safety_cone_body', coneBodyGeo, matCone));
    coneBody.position.set(L.coneX, L.floorY + 0.022 * S, L.coneZ);
    animGroup.add(coneBody);
    coneBodyGeo.dispose();

    const coneStripeProfile = [
      [0.072 * S, 0.11 * S],
      [0.076 * S, 0.112 * S],
      [0.056 * S, 0.22 * S],
      [0.052 * S, 0.218 * S],
      [0.072 * S, 0.11 * S]
    ];
    const coneStripeGeo = makeLatheProfile(coneStripeProfile, lodSeg(14, 10), null, 45);
    const coneStripe = makeMesh('safety_cone_stripe', coneStripeGeo, matPaintAlt);
    coneStripe.position.set(L.coneX, L.floorY + 0.022 * S, L.coneZ);
    animGroup.add(coneStripe);
    coneStripeGeo.dispose();
  }

  tireGeo.dispose();
  sidewallBandGeo.dispose();
  treadRibGeo.dispose();
  rimBarrelGeo.dispose();
  spokeGeo.dispose();
  centerNutGeo.dispose();
  chockGeo.dispose();

  const topA = topStackATire || { x: L.stackAX, y: L.floorY + L.countA * L.tireW, z: L.stackAZ };
  const topB = topStackBTire || { x: L.stackBX, y: L.floorY + L.countB * L.tireW, z: L.stackBZ };

  addSocket('top_stack', animGroup, [topA.x, topA.y, topA.z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.coneX - 0.16 * S, L.floorY, L.coneZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_2', animGroup, [topB.x, topB.y, topB.z], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tire_pile_main',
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