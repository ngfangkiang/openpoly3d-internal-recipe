// Asset: space_base_flag | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'space_base_flag',
  name: 'Space Base Flag',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['space', 'base', 'flag', 'colony', 'scifi', 'lunar', 'outpost', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex beacon mount above the orbital telemetry crown for status VFX or mini beacons',
    slot_1: 'Front anchor plinth deck pad for placing compact colony gear or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artemis_white',
      options: ['artemis_white', 'mars_pioneer', 'orbital_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.15
    },
    hasTelemetryPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStabilizerStruts: {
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
      label: 'Artemis Lunar Flag',
      values: { colorway: 'artemis_white', accentColor: '', mastHeight: 2.85, hasTelemetryPod: true, hasStabilizerStruts: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Marker',
      values: { colorway: 'mars_pioneer', accentColor: '', mastHeight: 2.20, hasTelemetryPod: false, hasStabilizerStruts: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Command Outpost Standard',
      values: { colorway: 'artemis_white', accentColor: '#FF9E2C', mastHeight: 3.60, hasTelemetryPod: true, hasStabilizerStruts: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Beacon',
      values: { colorway: 'orbital_stealth', accentColor: '#00E5FF', mastHeight: 3.00, hasTelemetryPod: true, hasStabilizerStruts: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tripod Survey Flag',
      values: { colorway: 'mars_pioneer', accentColor: '#FF3B6B', mastHeight: 2.55, hasTelemetryPod: false, hasStabilizerStruts: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lunar_comms_dish',
    'space_colony_supply_crate',
    'portable_solar_generator',
    'outpost_landing_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artemis_white', 'mars_pioneer', 'orbital_stealth'], 'artemis_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.20, 3.60, 2.85);
  const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
  const hasStabilizerStruts = options.hasStabilizerStruts !== undefined ? Boolean(options.hasStabilizerStruts) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasTelemetryPod, hasStabilizerStruts, nightMode, scale: scaleVal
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
    artemis_white:   { ceramic: '#EAEFF5', titanium: '#B8C4D0', darkAlloy: '#3B434F', cloth: '#2F6FD6', goldFoil: '#D4A24C', solar: '#1E3A5F', beacon: '#00E5FF' },
    mars_pioneer:    { ceramic: '#E3D7C8', titanium: '#9FA9B5', darkAlloy: '#433D3A', cloth: '#C94B38', goldFoil: '#E0A842', solar: '#223A52', beacon: '#FF9E2C' },
    orbital_stealth: { ceramic: '#525964', titanium: '#7D8896', darkAlloy: '#2B3038', cloth: '#2C3E57', goldFoil: '#C69546', solar: '#172C42', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artemis_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = mastHeight * S;
  const plinthH = 0.20 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.24 * S;
  const rMastLower = 0.052 * S;
  const rMastMid = 0.042 * S;
  const rMastUpper = 0.034 * S;
  const mastLowerTopY = plinthH + (totalH - plinthH) * 0.42;
  const mastMidTopY = plinthH + (totalH - plinthH) * 0.74;
  const mastTopY = totalH - 0.16 * S;
  const crossbarY = mastTopY - 0.06 * S;
  const flagW = Math.min(1.18 * S, totalH * 0.39);
  const flagH = flagW * 0.62;
  const crossbarLen = flagW + 0.14 * S;
  const rCrossbar = 0.020 * S;
  const beaconY = mastTopY + 0.095 * S;
  const rBeacon = 0.062 * S;
  const beaconTopY = beaconY + rBeacon + 0.04 * S;
  const outriggerReach = 0.54 * S;
  const podY = plinthH + (mastLowerTopY - plinthH) * 0.62;
  const podW = 0.24 * S;
  const podH = 0.34 * S;
  const podD = 0.16 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    rMastLower, rMastMid, rMastUpper,
    mastLowerTopY, mastMidTopY, mastTopY,
    crossbarY, flagW, flagH, crossbarLen, rCrossbar,
    beaconY, rBeacon, beaconTopY, outriggerReach,
    podY, podW, podH, podD, smooth
  });

  const matCeramic = makeMat('mat_flag_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTitanium = makeMat('mat_flag_titanium', 'metal_hardware', {
    color: pal.titanium, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkAlloy = makeMat('mat_flag_dark_alloy', 'secondary_trim', {
    color: pal.darkAlloy, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGoldFoil = makeMat('mat_flag_gold_foil', 'metal_hardware', {
    color: pal.goldFoil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSolar = makeMat('mat_flag_solar', 'glass_clear', {
    color: pal.solar, roughness: 0.14, metalness: 0.38, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_flag_glass', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matBeacon = makeMat('mat_flag_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_flag_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(18, 22, 16, h - 44);
    ctx2d.fillStyle = '#EAEFF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASE-01', 46, h * 0.38, w - 64);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ORBITAL CLAIM', 46, h * 0.70, w - 64);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.24 });

  const matTelemetryDecal = makeCanvasDecal('mat_flag_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#1E4A5C';
    ctx2d.lineWidth = 2;
    for (let gy = 48; gy < h - 24; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(18, gy);
      ctx2d.lineTo(w - 18, gy);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(22, h * 0.62);
    ctx2d.lineTo(w * 0.28, h * 0.52);
    ctx2d.lineTo(w * 0.45, h * 0.68);
    ctx2d.lineTo(w * 0.68, h * 0.36);
    ctx2d.lineTo(w - 22, h * 0.46);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('LINK OK 98%', 22, 20, w - 44);
    ctx2d.fillStyle = '#B8ECFF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SOLAR +4.2kW', 22, h - 42, w - 44);
  }, {
    width: 256, height: 256, roughness: 0.20, metalness: 0.10, transparent: false,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artemis_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_flag_ceramic) matByName.mat_flag_ceramic.color.set(p.ceramic);
    if (matByName.mat_flag_titanium) matByName.mat_flag_titanium.color.set(p.titanium);
    if (matByName.mat_flag_dark_alloy) matByName.mat_flag_dark_alloy.color.set(p.darkAlloy);
    if (matByName.mat_flag_gold_foil) matByName.mat_flag_gold_foil.color.set(p.goldFoil);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.cloth);
    if (matByName.mat_flag_solar) matByName.mat_flag_solar.color.set(p.solar);
    if (matByName.mat_flag_beacon) {
      matByName.mat_flag_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_flag_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_flag_beacon, bHex, 1.65);
    }
    if (matByName.mat_flag_telemetry_decal) {
      setDayEmissive(matByName.mat_flag_telemetry_decal, bHex, 0.18);
      setNightEmissive(matByName.mat_flag_telemetry_decal, bHex, 0.95);
    }
  });

  // 1. Primary Anchor Plinth & Collar (watertight lathe solids)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.045 * S],
    [L.rPlinthBot * 0.88, 0.085 * S],
    [L.rPlinthTop, L.plinthH - 0.025 * S],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('flag_base_plinth', plinthGeo, matCeramic));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rMastLower * 2.25, L.plinthH - 0.015 * S],
    [L.rMastLower * 2.15, L.plinthH + 0.055 * S],
    [L.rMastLower * 1.55, L.plinthH + 0.095 * S],
    [0, L.plinthH + 0.095 * S]
  ], lodSeg(12, 8)));
  const baseCollar = markNamedPart(makeMesh('flag_base_collar', baseCollarGeo, matDarkAlloy));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`flag_base_bolt_${i + 1}`, boltGeo, matGoldFoil);
    bolt.position.set(Math.cos(ang) * L.rPlinthTop * 0.80, L.plinthH + 0.005 * S, Math.sin(ang) * L.rPlinthTop * 0.80);
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const plaqueHost = makeMesh('flag_base_plaque_plate', plaqueHostGeo, matDarkAlloy);
  plaqueHost.position.set(0, L.plinthH * 0.48, L.rPlinthBot * 0.86);
  plaqueHost.rotation.x = -0.26;
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  mountSurfaceDecal('flag_base_plaque', plaqueHost, matPlaqueDecal, [0.155 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueHost
  });

  // 2. Optional 3-Way Stabilizer Outrigger Struts (Structure Knob 1)
  if (hasStabilizerStruts) {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.16 * S, 0.012 * S, 2, L.smooth));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.082 * S, 0.072 * S, 0.008 * S, 1, 2.8));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 2;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);

      const pad = markNamedPart(makeMesh(`flag_stabilizer_pad_${i + 1}`, padGeo, matDarkAlloy));
      pad.position.set(dx * L.outriggerReach, 0.022 * S, dz * L.outriggerReach);
      pad.rotation.y = -ang + Math.PI / 2;
      animGroup.add(pad);

      const gusset = makeMesh(`flag_stabilizer_gusset_${i + 1}`, gussetGeo, matGoldFoil);
      gusset.position.set(dx * (L.rPlinthTop * 0.92), L.plinthH + 0.04 * S, dz * (L.rPlinthTop * 0.92));
      gusset.rotation.y = -ang + Math.PI / 2;
      animGroup.add(gusset);

      makeStrutBetween(
        `flag_stabilizer_strut_${i + 1}`,
        [dx * (L.rPlinthTop * 0.82), L.plinthH + 0.055 * S, dz * (L.rPlinthTop * 0.82)],
        [dx * (L.outriggerReach - 0.02 * S), 0.032 * S, dz * (L.outriggerReach - 0.02 * S)],
        [0.022 * S, 0.018 * S],
        matTitanium,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    padGeo.dispose();
    gussetGeo.dispose();
  }

  // 3. Three-Stage Telescoping Mast & Machined Coupling Collars
  const lowerMastGeo = makeLatheProfile([
    [0, L.plinthH + 0.06 * S],
    [L.rMastLower, L.plinthH + 0.06 * S],
    [L.rMastLower, L.mastLowerTopY],
    [0, L.mastLowerTopY]
  ], lodSeg(14, 10));
  const lowerMast = markNamedPart(makeMesh('flag_mast_lower', lowerMastGeo, matCeramic));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastLowerTopY - 0.045 * S],
    [L.rMastLower * 1.38, L.mastLowerTopY - 0.045 * S],
    [L.rMastLower * 1.44, L.mastLowerTopY],
    [L.rMastLower * 1.28, L.mastLowerTopY + 0.045 * S],
    [0, L.mastLowerTopY + 0.045 * S]
  ], lodSeg(12, 8)));
  const lowerCollar = makeMesh('flag_collar_lower', lowerCollarGeo, matDarkAlloy);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const midMastGeo = makeLatheProfile([
    [0, L.mastLowerTopY - 0.02 * S],
    [L.rMastMid, L.mastLowerTopY - 0.02 * S],
    [L.rMastMid, L.mastMidTopY],
    [0, L.mastMidTopY]
  ], lodSeg(14, 10));
  const midMast = markNamedPart(makeMesh('flag_mast_mid', midMastGeo, matTitanium));
  animGroup.add(midMast);
  midMastGeo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastMidTopY - 0.036 * S],
    [L.rMastMid * 1.42, L.mastMidTopY - 0.036 * S],
    [L.rMastMid * 1.42, L.mastMidTopY + 0.036 * S],
    [0, L.mastMidTopY + 0.036 * S]
  ], lodSeg(12, 8)));
  const midCollar = makeMesh('flag_collar_mid', midCollarGeo, matGoldFoil);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, L.mastMidTopY - 0.02 * S],
    [L.rMastUpper, L.mastMidTopY - 0.02 * S],
    [L.rMastUpper, L.mastTopY],
    [0, L.mastTopY]
  ], lodSeg(14, 10));
  const upperMast = markNamedPart(makeMesh('flag_mast_upper', upperMastGeo, matTitanium));
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crossbarY - 0.055 * S],
    [L.rMastUpper * 1.58, L.crossbarY - 0.055 * S],
    [L.rMastUpper * 1.66, L.crossbarY],
    [L.rMastUpper * 1.52, L.crossbarY + 0.055 * S],
    [0, L.crossbarY + 0.055 * S]
  ], lodSeg(12, 8)));
  const topCollar = markNamedPart(makeMesh('flag_collar_top', topCollarGeo, matDarkAlloy));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // 4. Cantilevered Crossbar Arm, Grommets & Skinned Zero-G Banner
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.076 * S, 0.012 * S, 2, L.smooth));
  const knuckle = makeMesh('flag_crossbar_knuckle', knuckleGeo, matGoldFoil);
  knuckle.position.set(L.rMastUpper * 1.25, L.crossbarY, 0);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar, 0],
    [L.rCrossbar * 0.82, L.crossbarLen],
    [0, L.crossbarLen]
  ], lodSeg(10, 8));
  const crossbar = markNamedPart(makeMesh('flag_crossbar_arm', crossbarGeo, matTitanium));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(L.rMastUpper * 0.75, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.55, 0],
    [L.rCrossbar * 1.75, 0.025 * S],
    [L.rCrossbar * 0.65, 0.068 * S],
    [0, 0.075 * S]
  ], lodSeg(10, 8)));
  const finial = makeMesh('flag_crossbar_finial', finialGeo, matGoldFoil);
  finial.rotation.z = -Math.PI * 0.5;
  finial.position.set(L.rMastUpper * 0.75 + L.crossbarLen - 0.012 * S, L.crossbarY, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rCrossbar * 1.52, 0.0075 * S, 6, 12);
  for (let gi = 0; gi < 4; gi++) {
    const gx = L.rMastUpper + 0.08 * S + (gi / 3) * (L.flagW - 0.14 * S);
    const grommet = makeMesh(`flag_grommet_${gi + 1}`, grommetGeo, matDarkAlloy);
    grommet.rotation.y = Math.PI * 0.5;
    grommet.position.set(gx, L.crossbarY - 0.008 * S, 0);
    animGroup.add(grommet);
  }
  grommetGeo.dispose();

  const hoistRingGeo = new THREE.TorusGeometry(L.rMastUpper * 1.32, 0.008 * S, 6, 12);
  for (const [hi, hy] of [[1, L.crossbarY - L.flagH * 0.36], [2, L.crossbarY - L.flagH * 0.84]]) {
    const hRing = makeMesh(`flag_hoist_clasp_${hi}`, hoistRingGeo, matGoldFoil);
    hRing.rotation.x = Math.PI * 0.5;
    hRing.position.set(0, hy, 0);
    animGroup.add(hRing);
  }
  hoistRingGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.rMastUpper + 0.015 * S, L.crossbarY - 0.024 * S, 0], {
    role: 'flag_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-30, 30] },
    idleMotion: { swayAmpDeg: 6, swayHz: 0.45 }
  }));

  const bannerGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.014 * S, {
    segX: lodSeg(12, 8),
    segY: lodSeg(8, 6),
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.042 * S,
    pleatAmp: 0.024 * S,
    pleatCount: 2.5,
    centered: true
  });
  bannerGeo.translate(L.flagW * 0.5, -L.flagH * 0.5, 0);
  const bannerRig = bindAutoSkinByAxis('flag_banner', bannerGeo, matCloth, {
    boneCount: 3,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagPivot
  });
  markNamedPart(bannerRig.mesh);
  bannerGeo.dispose();

  // Sculpted 3D Hoist Hem Bar anchored to root bone for crisp zero-G frame contrast
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.flagH * 0.94, 0.024 * S, 0.006 * S, 1, 2.8));
  const hemBar = makeMesh('flag_hoist_hem_bar', hemBarGeo, matGoldFoil);
  hemBar.position.set(0.012 * S, -L.flagH * 0.49, 0);
  flagPivot.add(hemBar);
  hemBarGeo.dispose();

  // 5. Crown Orbital Beacon & Energy Core (core_pivot)
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastTopY - 0.02 * S],
    [L.rBeacon * 1.18, L.mastTopY - 0.02 * S],
    [L.rBeacon * 1.24, L.mastTopY + 0.032 * S],
    [L.rBeacon * 0.96, L.beaconY - L.rBeacon * 0.45],
    [0, L.beaconY - L.rBeacon * 0.45]
  ], lodSeg(12, 8)));
  const beaconBase = markNamedPart(makeMesh('flag_beacon_base', beaconBaseGeo, matDarkAlloy));
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.62, 0)));
  const beaconCore = markNamedPart(makeMesh('flag_beacon_core', beaconCoreGeo, matBeacon, false));
  corePivot.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, -L.rBeacon * 0.55],
    [L.rBeacon * 0.94, -L.rBeacon * 0.55],
    [L.rBeacon * 1.02, 0],
    [L.rBeacon * 0.82, L.rBeacon * 0.72],
    [L.rBeacon * 0.42, L.rBeacon * 1.02],
    [0, L.rBeacon * 1.12]
  ], lodSeg(14, 10));
  const beaconDome = markNamedPart(makeMesh('flag_beacon_dome', beaconDomeGeo, matGlass, false));
  beaconDome.position.set(0, L.beaconY, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  for (let ci = 0; ci < 3; ci++) {
    const cAng = (ci / 3) * Math.PI * 2;
    const cx = Math.cos(cAng) * L.rBeacon * 1.06;
    const cz = Math.sin(cAng) * L.rBeacon * 1.06;
    makeStrutBetween(
      `flag_beacon_cage_${ci + 1}`,
      [cx, L.mastTopY + 0.02 * S, cz],
      [cx * 0.45, L.beaconTopY - 0.015 * S, cz * 0.45],
      0.008 * S,
      matGoldFoil,
      { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 6. Optional Side Telemetry Pod, Solar Wing & Crown Comms Dipoles (Structure Knob 2 · Hero Asymmetry on -X)
  if (hasTelemetryPod) {
    const podX = -(L.rMastLower + L.podW * 0.5 + 0.025 * S);

    const podClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.115 * S, 0.012 * S, 1, 2.8));
    const podClamp = makeMesh('flag_telemetry_clamp', podClampGeo, matDarkAlloy);
    podClamp.position.set(-0.028 * S, L.podY, 0);
    animGroup.add(podClamp);
    podClampGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.podW, L.podH, L.podD, 0.028 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' }));
    const podMesh = markNamedPart(makeMesh('flag_telemetry_pod', podGeo, matCeramic));
    podMesh.position.set(podX, L.podY, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    mountSurfaceDecal('flag_telemetry_screen', podMesh, matTelemetryDecal, [L.podW - 0.068 * S, L.podH - 0.082 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.022 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const batGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.10 * S],
      [0.044 * S, -0.10 * S],
      [0.048 * S, -0.075 * S],
      [0.048 * S, 0.075 * S],
      [0.044 * S, 0.10 * S],
      [0, 0.10 * S]
    ], lodSeg(10, 8)));
    const batCanister = markNamedPart(makeMesh('flag_battery_canister', batGeo, matGoldFoil));
    batCanister.position.set(podX - L.podW * 0.12, L.podY - 0.02 * S, -(L.podD * 0.5 + 0.036 * S));
    animGroup.add(batCanister);
    batGeo.dispose();

    const cableGeo = makeTaperedTube([
      [podX + L.podW * 0.32, L.podY - L.podH * 0.42, -0.02 * S],
      [podX + L.podW * 0.55, L.podY - L.podH * 0.58, -0.035 * S],
      [-L.rMastLower * 0.92, L.plinthH + 0.12 * S, -0.025 * S],
      [-L.rMastLower * 0.65, L.plinthH + 0.03 * S, -0.01 * S]
    ], 0.011 * S, 10, 6);
    const cableMesh = makeMesh('flag_power_conduit', cableGeo, matDarkAlloy);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const solarArmX = podX - L.podW * 0.5 - 0.14 * S;
    const solarArmY = L.podY + L.podH * 0.48;
    makeStrutBetween(
      'flag_solar_strut',
      [podX - L.podW * 0.35, L.podY + L.podH * 0.25, 0],
      [solarArmX + 0.05 * S, solarArmY, 0],
      0.013 * S,
      matTitanium,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.024 * S, 0.20 * S, 0.006 * S, 1, 2.8));
    const solarFrame = markNamedPart(makeMesh('flag_solar_frame', solarFrameGeo, matDarkAlloy));
    solarFrame.position.set(solarArmX, solarArmY, 0);
    solarFrame.rotation.z = 0.42;
    solarFrame.rotation.x = 0.18;
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarCellGeo = makeRoundedBox(0.24 * S, 0.010 * S, 0.165 * S, 0.003 * S, 1, 2.8);
    const solarCell = makeMesh('flag_solar_cells', solarCellGeo, matSolar);
    solarCell.position.set(0, 0.014 * S, 0);
    solarFrame.add(solarCell);
    solarCellGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [ai, sz] of [[1, 1], [2, -1]]) {
      const basePt = [-L.rMastUpper * 1.15, L.crossbarY + 0.02 * S, sz * 0.032 * S];
      const tipPt = [-L.rMastUpper * 2.6 - 0.10 * S, L.beaconTopY + 0.12 * S, sz * 0.095 * S];
      makeStrutBetween(`flag_comms_dipole_${ai}`, basePt, tipPt, [0.009 * S, 0.005 * S], matTitanium, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
      const tip = makeMesh(`flag_comms_tip_${ai}`, tipGeo, matGoldFoil);
      tip.position.set(tipPt[0], tipPt[1], tipPt[2]);
      animGroup.add(tip);
    }
    tipGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beaconTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinthTop * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  const baseHalfExtent = hasStabilizerStruts ? L.outriggerReach + 0.08 * S : L.rPlinthBot + 0.04 * S;
  addCollider({
    name: 'col_flag_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.55, 0],
    halfExtents: [baseHalfExtent, L.plinthH * 0.55, baseHalfExtent],
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.totalH * 0.5, 0],
    radius: hasTelemetryPod ? 0.18 * S : L.rMastLower * 1.6,
    height: L.totalH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_banner',
    type: 'box',
    parentNode: flagPivot,
    center: [L.flagW * 0.5, -L.flagH * 0.5, 0],
    halfExtents: [L.flagW * 0.52, L.flagH * 0.52, 0.06 * S],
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