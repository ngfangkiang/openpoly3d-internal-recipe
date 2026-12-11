// Asset: urban_pier_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Grounded waterfront piling with cast-iron plinth, forged bands, cleat, berth plaque, optional rope coil & harbor beacon.

export const meta = {
  id: 'urban_pier_post',
  name: 'Urban Pier Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['urban', 'pier', 'harbor', 'post', 'bollard', 'waterfront', 'dock', 'prop', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of pier post for perching a seagull, beacon attachment, or small harbor prop',
    mooring_ring: 'Front forged mooring ring for attaching boat lines or harbor safety chains',
    side_mount: 'Left-side forged J-hook for hanging a life buoy, lantern, or coiled line'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_timber',
      options: ['harbor_timber', 'cast_iron_civic', 'coastal_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.75,
      step: 0.05
    },
    hasRopeWrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconTop: {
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
      label: 'Harbor Timber Beacon Post',
      values: { colorway: 'harbor_timber', accentColor: '', postHeight: 1.28, hasRopeWrap: true, hasBeaconTop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Civic Mooring Bollard',
      values: { colorway: 'cast_iron_civic', accentColor: '', postHeight: 0.95, hasRopeWrap: false, hasBeaconTop: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Coastal Brass Piling',
      values: { colorway: 'coastal_brass', accentColor: '', postHeight: 1.75, hasRopeWrap: true, hasBeaconTop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Harbor Cyan Beacon',
      values: { colorway: 'cast_iron_civic', accentColor: '#00E5FF', postHeight: 1.40, hasRopeWrap: true, hasBeaconTop: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Roped Brass Medallion Bollard',
      values: { colorway: 'coastal_brass', accentColor: '#FF9E2C', postHeight: 1.15, hasRopeWrap: true, hasBeaconTop: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_life_buoy_rack',
    'wooden_pier_bench',
    'waterfront_cast_iron_lamp',
    'harbor_mooring_cleat_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRecessedPanel, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_timber', 'cast_iron_civic', 'coastal_brass'], 'harbor_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.95, 1.75, 1.28);
  const hasRopeWrap = options.hasRopeWrap !== undefined ? Boolean(options.hasRopeWrap) : true;
  const hasBeaconTop = options.hasBeaconTop !== undefined ? Boolean(options.hasBeaconTop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasRopeWrap, hasBeaconTop, nightMode, scale: scaleVal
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
    harbor_timber:   { shaft: '#8B5E3C', plinth: '#6E757F', iron: '#383F49', brass: '#D4A24C', rope: '#C8A97E', beacon: '#FF9E2C', reflector: '#F2A93B' },
    cast_iron_civic: { shaft: '#444C58', plinth: '#7B828D', iron: '#2A3038', brass: '#B8C4D0', rope: '#B89E78', beacon: '#00E5FF', reflector: '#4DD8F0' },
    coastal_brass:   { shaft: '#6E472B', plinth: '#787E86', iron: '#3A3E46', brass: '#E2B354', rope: '#D4B98C', beacon: '#FFB347', reflector: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_timber;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const reflectorHex = resolveHex(accentColor, pal.reflector);

  const S = scaleVal;
  const postTopY = postHeight * S;
  const plinthH = 0.14 * S;
  const rBase = 0.24 * S;
  const rFlange = 0.20 * S;
  const rShaftBot = 0.148 * S;
  const rShaftTop = 0.128 * S;
  const rCap = rShaftTop + 0.036 * S;
  const bandLowY = Math.max(plinthH + 0.14 * S, postTopY * 0.28);
  const bandMidY = postTopY * 0.62;
  const bandHighY = postTopY - 0.13 * S;
  const reflectorY = postTopY - 0.23 * S;
  const plaqueY = postTopY * 0.74;
  const ringY = bandLowY;
  const cleatY = postTopY * 0.50;
  const hookY = bandHighY;
  const beaconBaseY = postTopY + 0.042 * S;
  const lensH = 0.16 * S;
  const rLens = 0.080 * S;
  const rCore = 0.034 * S;
  const hoodBaseY = beaconBaseY + 0.036 * S + lensH;
  const domeBaseY = postTopY + 0.044 * S;
  const domeTopY = domeBaseY + 0.078 * S;
  const topSocketY = hasBeaconTop ? (hoodBaseY + 0.102 * S) : domeTopY;

  const L = strictLayout({
    S, postTopY, plinthH, rBase, rFlange, rShaftBot, rShaftTop, rCap,
    bandLowY, bandMidY, bandHighY, reflectorY, plaqueY, ringY, cleatY, hookY,
    beaconBaseY, lensH, rLens, rCore, hoodBaseY, domeBaseY, domeTopY, topSocketY
  });

  const shaftRadiusAt = (y) => {
    const t = Math.max(0, Math.min(1, (y - 0.10 * S) / Math.max(0.1, L.postTopY - 0.10 * S)));
    return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;
  };

  const matShaft = makeMat('mat_pier_shaft', colorway === 'cast_iron_civic' ? 'primary_surface' : 'wood_natural', {
    color: pal.shaft,
    roughness: colorway === 'cast_iron_civic' ? 0.56 : 0.76,
    metalness: colorway === 'cast_iron_civic' ? 0.36 : 0.02,
    microTexture: true,
    microKind: colorway === 'cast_iron_civic' ? 'panel_lines' : 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPlinth = makeMat('mat_pier_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#AEE4F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_reflector_band', 'secondary_trim', {
    color: reflectorHex,
    roughness: 0.26,
    metalness: 0.22,
    emissive: reflectorHex,
    emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: reflectorHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: reflectorHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_timber;
    const bHex = rHex(applied.accentColor, p.beacon);
    const refHex = rHex(applied.accentColor, p.reflector);
    if (matByName.mat_pier_shaft) matByName.mat_pier_shaft.color.set(p.shaft);
    if (matByName.mat_pier_plinth) matByName.mat_pier_plinth.color.set(p.plinth);
    if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
    if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
    if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.14);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_reflector_band) {
      matByName.mat_reflector_band.color.set(refHex);
      setDayEmissive(matByName.mat_reflector_band, refHex, 0.04);
      setNightEmissive(matByName.mat_reflector_band, refHex, 0.55);
    }
  });

  // 1. Primary Base Plinth, Gussets & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.046 * S],
    [L.rFlange, 0.064 * S],
    [L.rFlange, 0.104 * S],
    [L.rShaftBot + 0.032 * S, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(12, 8)));
  const plinthMesh = markNamedPart(makeMesh('pier_base_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rShaftBot + 0.038 * S, L.plinthH - 0.015 * S],
    [L.rShaftBot + 0.038 * S, L.plinthH + 0.026 * S],
    [L.rShaftBot + 0.018 * S, L.plinthH + 0.052 * S],
    [0, L.plinthH + 0.052 * S]
  ], lodSeg(14, 10)));
  const collarBaseMesh = markNamedPart(makeMesh('pier_base_collar', collarBaseGeo, matIron));
  animGroup.add(collarBaseMesh);
  collarBaseGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.068 * S, 0],
    [0.068 * S, 0.022 * S],
    [0.020 * S, 0.115 * S],
    [0, 0.115 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.026 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 8);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const gusset = makeMesh(`pier_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(ca * (L.rShaftBot - 0.008 * S), L.plinthH - 0.042 * S, sa * (L.rShaftBot - 0.008 * S));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);

    const boltAng = i * Math.PI * 0.5;
    const bRad = L.rBase - 0.036 * S;
    const washer = makeMesh(`pier_anchor_washer_${i + 1}`, washerGeo, matIron);
    washer.position.set(Math.cos(boltAng) * bRad, 0.048 * S, Math.sin(boltAng) * bRad);
    animGroup.add(washer);

    const bolt = makeMesh(`pier_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(boltAng) * bRad, 0.060 * S, Math.sin(boltAng) * bRad);
    animGroup.add(bolt);
  }
  gussetGeo.dispose(); boltGeo.dispose(); washerGeo.dispose();

  // 2. Main Sculpted Tapered Pier Shaft
  const shaftGeo = makeLatheProfile([
    [0, 0.08 * S],
    [L.rShaftBot, 0.08 * S],
    [L.rShaftBot * 0.985, L.postTopY * 0.34],
    [L.rShaftBot * 0.94, L.postTopY * 0.66],
    [L.rShaftTop, L.postTopY - 0.028 * S],
    [L.rShaftTop * 0.92, L.postTopY],
    [0, L.postTopY]
  ], lodSeg(16, 12));
  const shaftMesh = markNamedPart(makeMesh('pier_post_shaft', shaftGeo, matShaft));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 3. Forged Reinforcement Bands, Domed Rivets & Safety Reflector Band
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const bandHeights = [
    ['low', L.bandLowY],
    ['mid', L.bandMidY],
    ['high', L.bandHighY]
  ];
  for (const [tag, by] of bandHeights) {
    const rBand = shaftRadiusAt(by) + 0.013 * S;
    const bandH = 0.042 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -bandH * 0.5],
      [rBand - 0.005 * S, -bandH * 0.5],
      [rBand, -bandH * 0.35],
      [rBand, bandH * 0.35],
      [rBand - 0.005 * S, bandH * 0.5],
      [0, bandH * 0.5]
    ], lodSeg(16, 12)));
    const bandMesh = markNamedPart(makeMesh(`pier_iron_band_${tag}`, bandGeo, matIron));
    bandMesh.position.set(0, by, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const rAng = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const rivet = makeMesh(`pier_band_${tag}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(rAng) * (rBand + 0.003 * S), by, Math.sin(rAng) * (rBand + 0.003 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const rRef = shaftRadiusAt(L.reflectorY) + 0.008 * S;
  const refGeo = makeLatheProfile([
    [0, -0.022 * S],
    [rRef, -0.022 * S],
    [rRef + 0.003 * S, -0.016 * S],
    [rRef + 0.003 * S, 0.016 * S],
    [rRef, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 12));
  const reflectorMesh = markNamedPart(makeMesh('pier_reflector_band', refGeo, matReflector));
  reflectorMesh.position.set(0, L.reflectorY, 0);
  animGroup.add(reflectorMesh);
  refGeo.dispose();

  // 4. Front Harbor Berth Plaque (+Z) + Decal & Rear Inspection Hatch (-Z)
  const rPlaqueHost = shaftRadiusAt(L.plaqueY);
  const plaqueW = 0.165 * S;
  const plaqueH = 0.092 * S;
  const plaqueD = 0.024 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('pier_berth_plate', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plaqueY, rPlaqueHost + plaqueD * 0.25);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBerthDecal = makeCanvasDecal('mat_pier_berth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B354';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04', w * 0.5, h * 0.44, w - 34);
    ctx2d.fillStyle = '#E2B354';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BERTH NORTH', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });

  mountSurfaceDecal('pier_berth_decal', plaqueMesh, matBerthDecal, [plaqueW * 0.86, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearHatchY = L.plinthH + 0.28 * S;
  const rRearHost = shaftRadiusAt(rearHatchY);
  const rearHatchGeo = makeRecessedPanel(0.115 * S, 0.165 * S, 0.032 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearHatchMesh = markNamedPart(makeMesh('pier_rear_hatch', rearHatchGeo, matIron));
  rearHatchMesh.position.set(0, rearHatchY, -(rRearHost + 0.006 * S));
  animGroup.add(rearHatchMesh);
  rearHatchGeo.dispose();

  const conduitPts = [
    [0, L.plinthH - 0.02 * S, -(L.rShaftBot + 0.016 * S)],
    [0, rearHatchY - 0.06 * S, -(rRearHost + 0.014 * S)],
    [0, L.postTopY - 0.06 * S, -(L.rShaftTop + 0.014 * S)],
    [0, L.postTopY - 0.02 * S, -(L.rShaftTop - 0.012 * S)]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.012 * S, 10, 8);
  const conduitMesh = markNamedPart(makeMesh('pier_rear_conduit', conduitGeo, matIron));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Asymmetric Hardware: Front Mooring Ring (+Z), Side Horn Cleat (+X), Safety Hook (-X)
  const rRingHost = shaftRadiusAt(L.ringY);
  const eyePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const eyePlate = markNamedPart(makeMesh('pier_mooring_eye_plate', eyePlateGeo, matBrass));
  eyePlate.position.set(0, L.ringY, rRingHost + 0.014 * S);
  animGroup.add(eyePlate);
  eyePlateGeo.dispose();

  const eyeLoop = makeMesh('pier_mooring_eye_loop', new THREE.TorusGeometry(0.020 * S, 0.007 * S, 8, 12), matBrass);
  eyeLoop.rotation.y = Math.PI * 0.5;
  eyeLoop.position.set(0, L.ringY, rRingHost + 0.032 * S);
  animGroup.add(eyeLoop);

  const mooringRing = markNamedPart(makeMesh('pier_mooring_ring', new THREE.TorusGeometry(0.056 * S, 0.012 * S, 10, 18), matIron));
  mooringRing.position.set(0, L.ringY - 0.052 * S, rRingHost + 0.046 * S);
  mooringRing.rotation.x = -0.24;
  animGroup.add(mooringRing);

  const rCleatHost = shaftRadiusAt(L.cleatY);
  const cleatPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.115 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const cleatPad = markNamedPart(makeMesh('pier_cleat_pad', cleatPadGeo, matIron));
  cleatPad.position.set(rCleatHost + 0.006 * S, L.cleatY, 0);
  animGroup.add(cleatPad);
  cleatPadGeo.dispose();

  const cleatNeck = makeStrutBetween(
    'pier_cleat_neck',
    [rCleatHost, L.cleatY, 0],
    [rCleatHost + 0.056 * S, L.cleatY, 0],
    0.016 * S,
    matBrass,
    { embed: 0.012 * S, parent: animGroup }
  );
  markNamedPart(cleatNeck);

  const cleatHornPts = [
    [rCleatHost + 0.068 * S, L.cleatY - 0.095 * S, 0],
    [rCleatHost + 0.056 * S, L.cleatY - 0.042 * S, 0],
    [rCleatHost + 0.056 * S, L.cleatY + 0.042 * S, 0],
    [rCleatHost + 0.068 * S, L.cleatY + 0.095 * S, 0]
  ];
  const cleatHornGeo = makeTaperedTube(cleatHornPts, [0.009 * S, 0.017 * S, 0.017 * S, 0.009 * S], 12, 8);
  const cleatHorn = markNamedPart(makeMesh('pier_cleat_horn', cleatHornGeo, matBrass));
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const rHookHost = shaftRadiusAt(L.hookY);
  const hookPts = [
    [-(rHookHost - 0.008 * S), L.hookY, 0],
    [-(rHookHost + 0.048 * S), L.hookY - 0.006 * S, 0],
    [-(rHookHost + 0.072 * S), L.hookY + 0.014 * S, 0],
    [-(rHookHost + 0.068 * S), L.hookY + 0.046 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.008 * S], 10, 8);
  const sideHook = markNamedPart(makeMesh('pier_side_hook', hookGeo, matBrass));
  animGroup.add(sideHook);
  hookGeo.dispose();

  // 6. Structure Knob 1: Braided Mooring Rope Wrap, Draped Tail & Deck Coil
  if (hasRopeWrap) {
    const ropeY0 = L.bandLowY + 0.032 * S;
    const ropeY1 = Math.min(L.bandMidY - 0.032 * S, ropeY0 + 0.24 * S);
    const wrapGeo = wrapRibbonOnSurface((y) => shaftRadiusAt(y), ropeY0, ropeY1, {
      turns: 3.5,
      samples: lodSeg(64, 40),
      thickness: 0.022 * S,
      width: 0.022 * S,
      embed: 0.004 * S,
      startDeg: 18,
      profile: 'round'
    });
    const wrapMesh = markNamedPart(makeMesh('pier_rope_wrap', wrapGeo, matRope));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const rTailTop = shaftRadiusAt(ropeY1);
    const tailPts = [
      [rTailTop + 0.010 * S, ropeY1 - 0.010 * S, 0.022 * S],
      [rCleatHost + 0.062 * S, L.cleatY + 0.028 * S, 0.026 * S],
      [rCleatHost + 0.070 * S, L.cleatY - 0.045 * S, 0.040 * S],
      [L.rBase + 0.018 * S, L.plinthH + 0.060 * S, 0.115 * S],
      [0.245 * S, 0.046 * S, 0.195 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.014 * S, 0.015 * S, 0.015 * S, 0.015 * S, 0.014 * S], 18, 8);
    const tailMesh = markNamedPart(makeMesh('pier_rope_tail', tailGeo, matRope));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const coilCenterX = 0.250 * S;
    const coilCenterZ = 0.210 * S;
    const rTubeCoil = 0.016 * S;
    const coilPts = [];
    const coilSamples = lodSeg(34, 22);
    for (let i = 0; i <= coilSamples; i++) {
      const u = i / coilSamples;
      const theta = u * Math.PI * 4.0;
      const rLoop = (0.056 - 0.014 * u) * S;
      const yLoop = rTubeCoil + u * (rTubeCoil * 1.85);
      coilPts.push([
        coilCenterX + Math.cos(theta) * rLoop,
        yLoop,
        coilCenterZ + Math.sin(theta) * rLoop
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, rTubeCoil, coilSamples, 8);
    const coilMesh = markNamedPart(makeMesh('pier_deck_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  // 7. Crown Cap + Structure Knob 2: Caged Harbor Beacon Lantern vs. Medallion Bollard Dome
  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postTopY - 0.040 * S],
    [L.rShaftTop + 0.016 * S, L.postTopY - 0.040 * S],
    [L.rCap, L.postTopY - 0.008 * S],
    [L.rCap, L.postTopY + 0.026 * S],
    [L.rCap - 0.022 * S, L.postTopY + 0.048 * S],
    [0, L.postTopY + 0.048 * S]
  ], lodSeg(16, 12)));
  const crownCapMesh = markNamedPart(makeMesh('pier_crown_cap', crownCapGeo, matIron));
  animGroup.add(crownCapMesh);
  crownCapGeo.dispose();

  if (hasBeaconTop) {
    const beaconPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.beaconBaseY - 0.010 * S],
      [L.rLens + 0.026 * S, L.beaconBaseY - 0.010 * S],
      [L.rLens + 0.024 * S, L.beaconBaseY + 0.022 * S],
      [L.rLens + 0.010 * S, L.beaconBaseY + 0.038 * S],
      [0, L.beaconBaseY + 0.038 * S]
    ], lodSeg(14, 10)));
    const beaconPed = markNamedPart(makeMesh('pier_beacon_base', beaconPedGeo, matBrass));
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const coreY0 = L.beaconBaseY + 0.032 * S;
    const coreGeo = makeLatheProfile([
      [0, coreY0],
      [L.rCore * 0.85, coreY0],
      [L.rCore, coreY0 + L.lensH * 0.45],
      [L.rCore * 0.72, coreY0 + L.lensH * 0.82],
      [0, coreY0 + L.lensH * 0.90]
    ], lodSeg(12, 8));
    const coreMesh = markNamedPart(makeMesh('pier_beacon_core', coreGeo, matBeacon, false));
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, coreY0],
      [L.rLens, coreY0],
      [L.rLens * 1.03, coreY0 + L.lensH * 0.5],
      [L.rLens, coreY0 + L.lensH],
      [0, coreY0 + L.lensH]
    ], lodSeg(16, 12));
    const glassMesh = markNamedPart(makeMesh('pier_beacon_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const cageR = L.rLens + 0.018 * S;
    for (let ci = 0; ci < 4; ci++) {
      const cAng = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(cAng) * cageR;
      const cz = Math.sin(cAng) * cageR;
      makeStrutBetween(
        `pier_beacon_cage_strut_${ci + 1}`,
        [cx, L.beaconBaseY + 0.018 * S, cz],
        [cx, L.hoodBaseY + 0.014 * S, cz],
        0.008 * S,
        matIron,
        { embed: 0.008 * S, parent: animGroup }
      );
    }

    const cageRing = makeMesh('pier_beacon_cage_ring', new THREE.TorusGeometry(cageR, 0.007 * S, 8, 18), matIron);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, coreY0 + L.lensH * 0.5, 0);
    animGroup.add(cageRing);

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.hoodBaseY - 0.006 * S],
      [L.rLens + 0.036 * S, L.hoodBaseY - 0.006 * S],
      [L.rLens + 0.036 * S, L.hoodBaseY + 0.016 * S],
      [L.rLens + 0.010 * S, L.hoodBaseY + 0.048 * S],
      [0.032 * S, L.hoodBaseY + 0.072 * S],
      [0.022 * S, L.hoodBaseY + 0.094 * S],
      [0, L.hoodBaseY + 0.102 * S]
    ], lodSeg(16, 12)));
    const hoodMesh = markNamedPart(makeMesh('pier_beacon_hood', hoodGeo, matIron));
    animGroup.add(hoodMesh);
    hoodGeo.dispose();
  } else {
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.domeBaseY - 0.008 * S],
      [L.rCap - 0.020 * S, L.domeBaseY - 0.008 * S],
      [L.rCap - 0.024 * S, L.domeBaseY + 0.024 * S],
      [0.092 * S, L.domeBaseY + 0.056 * S],
      [0.076 * S, L.domeTopY],
      [0, L.domeTopY]
    ], lodSeg(16, 12)));
    const domeMesh = markNamedPart(makeMesh('pier_bollard_dome', domeGeo, matBrass));
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_pier_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#2B333E',
        primaryColor: '#E2B354',
        accentColor: '#F8FAFC'
      });
    }, { size: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });

    mountSurfaceDecal('pier_top_medallion', domeMesh, matCompassDecal, [0.122 * S, 0.122 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('mooring_ring', animGroup, [0, L.ringY - 0.052 * S, rRingHost + 0.058 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('side_mount', animGroup, [-(rHookHost + 0.068 * S), L.hookY + 0.018 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pier_post',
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