// Asset: harbor_life_buoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Dockside harbor life buoy rescue station with scalloped grab-line, safety plaque, optional beacon lantern & coiled throw-line.

export const meta = {
  id: 'harbor_life_buoy',
  name: 'Harbor Life Buoy',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_safety', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'buoy', 'maritime', 'dock', 'rescue', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Dockside front interaction anchor facing the harbor life buoy',
    top_stack: 'Top cap or beacon finial anchor for seabird perches or status VFX',
    slot_1: 'Side mooring cleat anchor for hanging lanterns or docking lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'coast_guard_orange', 'navy_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasBeaconLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRopeCoil: {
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
      label: 'Classic Harbor Buoy',
      values: { colorway: 'classic_red', accentColor: '', postHeight: 1.55, hasBeaconLamp: true, hasRopeCoil: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Pier Ring Post',
      values: { colorway: 'navy_brass', accentColor: '', postHeight: 1.20, hasBeaconLamp: false, hasRopeCoil: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Coast Guard Station',
      values: { colorway: 'coast_guard_orange', accentColor: '', postHeight: 1.95, hasBeaconLamp: true, hasRopeCoil: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', postHeight: 1.60, hasBeaconLamp: true, hasRopeCoil: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Beaconless Rescue Post',
      values: { colorway: 'coast_guard_orange', accentColor: '#00E5FF', postHeight: 1.45, hasBeaconLamp: false, hasRopeCoil: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_harbor_bollard',
    'dockside_lantern_post',
    'cozy_tackle_box',
    'wooden_pier_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'coast_guard_orange', 'navy_brass'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.20, 1.95, 1.55);
  const hasBeaconLamp = options.hasBeaconLamp !== undefined ? Boolean(options.hasBeaconLamp) : true;
  const hasRopeCoil = options.hasRopeCoil !== undefined ? Boolean(options.hasRopeCoil) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasBeaconLamp, hasRopeCoil, nightMode, scale: scaleVal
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
    classic_red:        { buoy: '#D93B3B', stripe: '#F7F2E7', wood: '#8B6240', iron: '#3A414A', brass: '#D4A24C', rope: '#D8C39E', beacon: '#FF9E2C' },
    coast_guard_orange: { buoy: '#EB6424', stripe: '#FBF8F1', wood: '#6F5844', iron: '#333A42', brass: '#CFA049', rope: '#DFC9A4', beacon: '#00E5FF' },
    navy_brass:         { buoy: '#2C5AA0', stripe: '#F5EFE0', wood: '#754F32', iron: '#2F3640', brass: '#E2B454', rope: '#D2BC96', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const postH = postHeight * S;
  const postW = 0.135 * S;
  const plinthW = 0.46 * S;
  const plinthH = 0.082 * S;
  const plinthD = 0.44 * S;
  const flangeW = 0.25 * S;
  const flangeH = 0.048 * S;
  const capW = 0.195 * S;
  const capH = 0.052 * S;
  const rBuoyMajor = 0.275 * S;
  const rBuoyTube = 0.072 * S;
  const buoyCenterY = plinthH + Math.min(postH * 0.48, postH - 0.56 * S);
  const buoyCenterZ = postW * 0.5 + 0.045 * S + rBuoyTube;
  const signW = 0.36 * S;
  const signH = 0.175 * S;
  const signD = 0.030 * S;
  const signY = plinthH + postH - 0.125 * S;
  const signZ = postW * 0.5 + 0.026 * S;
  const cleatY = plinthH + postH * 0.35;
  const postTopY = plinthH + postH;
  const capTopY = postTopY + capH;

  const L = strictLayout({
    S, postH, postW, plinthW, plinthH, plinthD, flangeW, flangeH, capW, capH,
    rBuoyMajor, rBuoyTube, buoyCenterY, buoyCenterZ,
    signW, signH, signD, signY, signZ, cleatY, postTopY, capTopY,
    hasBeaconLamp, hasRopeCoil
  });

  const matBuoy = makeMat('mat_buoy_primary', 'primary_surface', {
    color: pal.buoy,
    roughness: 0.42,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.32,
    metalness: 0.06
  });
  const matWood = makeMat('mat_harbor_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_rescue_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_harbor_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#CBEFFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_primary) matByName.mat_buoy_primary.color.set(p.buoy);
    if (matByName.mat_buoy_stripe) matByName.mat_buoy_stripe.color.set(p.stripe);
    if (matByName.mat_harbor_wood) matByName.mat_harbor_wood.color.set(p.wood);
    if (matByName.mat_rescue_rope) matByName.mat_rescue_rope.color.set(p.rope);
    if (matByName.mat_harbor_iron) matByName.mat_harbor_iron.color.set(p.iron);
    if (matByName.mat_harbor_brass) matByName.mat_harbor_brass.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Dockside Timber Plinth & Cast-Iron Mounting Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.94 }));
  const plinthMesh = markNamedPart(makeMesh('dock_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.012 * S, { segments: 2, smoothness: 2.45, taper: 0.90 }));
  const flangeMesh = markNamedPart(makeMesh('post_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.010 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pBolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      pBolt.position.set(sx * (L.plinthW * 0.36), L.plinthH + 0.005 * S, sz * (L.plinthD * 0.36));
      animGroup.add(pBolt);

      const fBolt = makeMesh(`flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      fBolt.position.set(sx * (L.flangeW * 0.35), L.plinthH + L.flangeH - 0.006 * S, sz * (L.flangeW * 0.35));
      fBolt.scale.set(0.75, 0.85, 0.75);
      animGroup.add(fBolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Timber Post, Stepped Cap & Rear Engineering Brace (back_34 detail)
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.02 * S, L.postW, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.94 });
  const postMesh = markNamedPart(makeMesh('harbor_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5 - 0.01 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 0.86 }));
  const capMesh = markNamedPart(makeMesh('post_cap', capGeo, matBrass));
  capMesh.position.set(0, L.postTopY + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const rearShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const rearShoe = makeMesh('rear_brace_shoe', rearShoeGeo, matIron);
  rearShoe.position.set(0, L.plinthH + 0.012 * S, -L.plinthD * 0.35);
  animGroup.add(rearShoe);
  rearShoeGeo.dispose();

  const braceStart = [0, L.plinthH + 0.018 * S, -L.plinthD * 0.34];
  const braceEnd = [0, L.plinthH + L.postH * 0.44, -L.postW * 0.44];
  const rearBrace = markNamedPart(makeStrutBetween('rear_support_brace', braceStart, braceEnd, [0.026 * S, 0.022 * S], matIron, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  }));
  void rearBrace;

  const rearGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rearGusset = makeMesh('rear_brace_gusset', rearGussetGeo, matIron);
  rearGusset.position.set(0, L.plinthH + L.postH * 0.44, -L.postW * 0.48);
  animGroup.add(rearGusset);
  rearGussetGeo.dispose();

  const rearRingMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const rearRingMount = makeMesh('rear_mooring_plate', rearRingMountGeo, matBrass);
  rearRingMount.position.set(0, L.plinthH + L.postH * 0.68, -L.postW * 0.5 - 0.004 * S);
  animGroup.add(rearRingMount);
  rearRingMountGeo.dispose();

  const rearRing = makeMesh('rear_mooring_ring', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14), matIron);
  rearRing.position.set(0, L.plinthH + L.postH * 0.65, -L.postW * 0.5 - 0.024 * S);
  rearRing.rotation.x = 0.25;
  animGroup.add(rearRing);

  // 3. Upper Safety Signboard Plaque + 512px Nautical Decal
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  const signBoard = markNamedPart(makeMesh('safety_signboard', signBoardGeo, matBrass));
  signBoard.position.set(0, L.signY, L.signZ);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const bracketGeo = makeRoundedBox(0.028 * S, L.signH * 0.72, 0.044 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const br = makeMesh(`sign_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    br.position.set(sx * 0.042 * S, L.signY, L.postW * 0.5 + 0.006 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(sx * (L.signW * 0.42), L.signY + sy * (L.signH * 0.36), L.signZ + L.signD * 0.5 + 0.002 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_harbor_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B3B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#C93B3B';
    ctx2d.fillRect(24, 24, w - 48, 72);
    ctx2d.fillStyle = '#FFFDF8';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR RESCUE', w * 0.5, 62, w - 72);
    ctx2d.fillStyle = '#1F2A38';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('LIFE BUOY STATION', w * 0.5, 145, w - 72);
    ctx2d.fillStyle = '#C93B3B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EMERGENCY USE ONLY', w * 0.5, 200, w - 72);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('safety_sign_decal', signBoard, matSignDecal, [L.signW * 0.88, L.signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Brass J-Hook Cradle & Lower Bumper Pad
  const hookPlateY = L.buoyCenterY + L.rBuoyMajor - L.rBuoyTube * 0.65;
  const hookPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.13 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hookPlate = makeMesh('buoy_hook_plate', hookPlateGeo, matBrass);
  hookPlate.position.set(0, hookPlateY, L.postW * 0.5 + 0.004 * S);
  animGroup.add(hookPlate);
  hookPlateGeo.dispose();

  const hookPts = [
    [0, hookPlateY, L.postW * 0.36],
    [0, hookPlateY - 0.018 * S, L.buoyCenterZ - L.rBuoyTube * 0.35],
    [0, hookPlateY - 0.024 * S, L.buoyCenterZ + L.rBuoyTube * 0.35],
    [0, hookPlateY + 0.005 * S, L.buoyCenterZ + L.rBuoyTube * 0.82],
    [0, hookPlateY + 0.048 * S, L.buoyCenterZ + L.rBuoyTube * 0.88]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.017 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], lodSeg(16, 10), 8, {
    capEnds: true, normalHint: [1, 0, 0]
  });
  const hookMesh = markNamedPart(makeMesh('buoy_cradle_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.072 * S, 0.012 * S, 1, 2.8));
  const bumperMesh = makeMesh('buoy_lower_bumper', bumperGeo, matIron);
  bumperMesh.position.set(0, L.buoyCenterY - L.rBuoyMajor, L.postW * 0.5 + 0.022 * S);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 5. Hero Harbor Life Buoy (Torus + 4 Reflective Bands + 4 Rope Keepers + Scalloped Grab-Line)
  const buoyGeo = new THREE.TorusGeometry(L.rBuoyMajor, L.rBuoyTube, lodSeg(16, 10), lodSeg(30, 18));
  const buoyMesh = markNamedPart(makeMesh('life_buoy_ring', buoyGeo, matBuoy));
  buoyMesh.position.set(0, L.buoyCenterY, L.buoyCenterZ);
  animGroup.add(buoyMesh);
  buoyGeo.dispose();

  const bandArc = 0.34;
  const bandGeo = new THREE.TorusGeometry(L.rBuoyMajor, L.rBuoyTube + 0.007 * S, lodSeg(12, 8), 8, bandArc);
  const strapArc = 0.11;
  const strapGeo = new THREE.TorusGeometry(L.rBuoyMajor, L.rBuoyTube + 0.012 * S, lodSeg(10, 8), 6, strapArc);
  const keeperLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 10);
  const rRopeLoop = L.rBuoyMajor + L.rBuoyTube + 0.016 * S;

  for (let i = 0; i < 4; i++) {
    const bandAng = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const band = makeMesh(`buoy_reflective_band_${i + 1}`, bandGeo, matStripe);
    band.position.set(0, L.buoyCenterY, L.buoyCenterZ);
    band.rotation.z = bandAng - bandArc * 0.5;
    animGroup.add(band);

    const strapAng = i * (Math.PI * 0.5);
    const strap = makeMesh(`buoy_keeper_strap_${i + 1}`, strapGeo, matBrass);
    strap.position.set(0, L.buoyCenterY, L.buoyCenterZ);
    strap.rotation.z = strapAng - strapArc * 0.5;
    animGroup.add(strap);

    const loop = makeMesh(`buoy_rope_keeper_${i + 1}`, keeperLoopGeo, matBrass);
    loop.position.set(
      Math.cos(strapAng) * rRopeLoop,
      L.buoyCenterY + Math.sin(strapAng) * rRopeLoop,
      L.buoyCenterZ
    );
    loop.rotation.set(0, Math.PI * 0.5, strapAng);
    animGroup.add(loop);
  }
  bandGeo.dispose();
  strapGeo.dispose();
  keeperLoopGeo.dispose();

  const ropeSegs = lodSeg(48, 32);
  const grabRopePts = [];
  for (let i = 0; i < ropeSegs; i++) {
    const a = (i / ropeSegs) * Math.PI * 2;
    const scallop = Math.abs(Math.sin(2 * a));
    const rCur = rRopeLoop + scallop * 0.028 * S;
    const zWave = Math.sin(4 * a) * 0.006 * S;
    grabRopePts.push([
      Math.cos(a) * rCur,
      L.buoyCenterY + Math.sin(a) * rCur,
      L.buoyCenterZ + zWave
    ]);
  }
  const grabRopeGeo = makeTaperedTube(grabRopePts, 0.013 * S, ropeSegs, 8, {
    closed: true, normalHint: [0, 0, 1]
  });
  const grabRopeMesh = markNamedPart(makeMesh('buoy_grab_line', grabRopeGeo, matRope));
  animGroup.add(grabRopeMesh);
  grabRopeGeo.dispose();

  // 6. Optional Top Harbor Beacon Lantern (Structure Knob 1)
  if (L.hasBeaconLamp) {
    const lanternBaseY = L.capTopY - 0.012 * S;
    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.068 * S, 0.018 * S],
      [0.056 * S, 0.036 * S],
      [0.052 * S, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(16, 12));
    const lBase = markNamedPart(makeMesh('beacon_base', lBaseGeo, matBrass));
    lBase.position.set(0, lanternBaseY, 0);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.032 * S, 0.036 * S],
      [0.028 * S, 0.072 * S],
      [0.016 * S, 0.092 * S],
      [0, 0.098 * S]
    ], lodSeg(14, 10));
    const beaconCore = markNamedPart(makeMesh('beacon_core', bulbGeo, matBeacon, false));
    beaconCore.position.set(0, lanternBaseY + 0.038 * S, 0);
    animGroup.add(beaconCore);
    bulbGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.052 * S, 0.055 * S],
      [0.048 * S, 0.110 * S],
      [0.030 * S, 0.132 * S],
      [0, 0.138 * S]
    ], lodSeg(16, 12));
    const domeMesh = makeMesh('beacon_glass_dome', domeGeo, matGlass, false);
    domeMesh.position.set(0, lanternBaseY + 0.036 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const hoodY = lanternBaseY + 0.165 * S;
    const hoodGeo = makeLatheProfile([
      [0, 0],
      [0.076 * S, 0],
      [0.072 * S, 0.016 * S],
      [0.045 * S, 0.038 * S],
      [0.018 * S, 0.052 * S],
      [0.016 * S, 0.068 * S],
      [0, 0.078 * S]
    ], lodSeg(16, 12));
    const hoodMesh = markNamedPart(makeMesh('beacon_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, hoodY, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const rCage = 0.058 * S;
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * 0.25) + i * (Math.PI * 0.5);
      const cx = Math.cos(a) * rCage;
      const cz = Math.sin(a) * rCage;
      makeStrutBetween(
        `beacon_cage_rib_${i + 1}`,
        [cx, lanternBaseY + 0.032 * S, cz],
        [cx, hoodY + 0.010 * S, cz],
        0.0065 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 7. Optional Side Dock Cleat & Coiled Rescue Throw-Line (Structure Knob 2 · Hero Asymmetry)
  if (L.hasRopeCoil) {
    const cleatBaseX = L.postW * 0.5 + 0.006 * S;
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.058 * S, 0.115 * S, 0.007 * S, 1, 2.8));
    const cleatBase = markNamedPart(makeMesh('side_cleat_base', cleatBaseGeo, matIron));
    cleatBase.position.set(cleatBaseX, L.cleatY, 0);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatNeckGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.068 * S, 0.006 * S, 1, 2.6);
    const cleatNeck = makeMesh('side_cleat_neck', cleatNeckGeo, matIron);
    cleatNeck.position.set(cleatBaseX + 0.024 * S, L.cleatY, 0);
    animGroup.add(cleatNeck);
    cleatNeckGeo.dispose();

    const cleatBarPts = [
      [cleatBaseX + 0.054 * S, L.cleatY + 0.014 * S, -0.098 * S],
      [cleatBaseX + 0.048 * S, L.cleatY, -0.045 * S],
      [cleatBaseX + 0.048 * S, L.cleatY, 0.045 * S],
      [cleatBaseX + 0.054 * S, L.cleatY + 0.014 * S, 0.098 * S]
    ];
    const cleatBarGeo = makeTaperedTube(cleatBarPts, [0.009 * S, 0.014 * S, 0.014 * S, 0.009 * S], 12, 8, {
      capEnds: true, normalHint: [0, 1, 0]
    });
    const cleatBar = makeMesh('side_cleat_horns', cleatBarGeo, matIron);
    animGroup.add(cleatBar);
    cleatBarGeo.dispose();

    const coilOriginX = cleatBaseX + 0.030 * S;
    for (let c = 0; c < 3; c++) {
      const tilt = (rand() - 0.5) * 0.08;
      const loopH = (0.24 + c * 0.018) * S;
      const loopHalfZ = (0.048 + c * 0.008) * S;
      const cx = coilOriginX + c * 0.015 * S;
      const coilPts = [
        [cx, L.cleatY + 0.012 * S, -0.022 * S],
        [cx + 0.008 * S, L.cleatY - loopH * 0.45, -loopHalfZ],
        [cx + 0.004 * S, L.cleatY - loopH, 0],
        [cx + 0.008 * S, L.cleatY - loopH * 0.45, loopHalfZ],
        [cx, L.cleatY + 0.012 * S, 0.022 * S]
      ];
      const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 18, 7, {
        closed: true, normalHint: [1, 0, 0]
      });
      const coilMesh = makeMesh(`rescue_rope_coil_${c + 1}`, coilGeo, matRope);
      coilMesh.rotation.x = tilt;
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }

    const throwKnotGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const throwKnot = makeMesh('rescue_throw_knot', throwKnotGeo, matRope);
    throwKnot.position.set(coilOriginX + 0.026 * S, L.cleatY - 0.285 * S, 0.018 * S);
    animGroup.add(throwKnot);
    throwKnotGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  const topSocketY = L.hasBeaconLamp ? L.capTopY + 0.235 * S : L.capTopY;
  addSocket('front_entry', animGroup, [0, L.buoyCenterY, L.buoyCenterZ + L.rBuoyTube + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postW * 0.5 + 0.055 * S, L.cleatY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_life_buoy',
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