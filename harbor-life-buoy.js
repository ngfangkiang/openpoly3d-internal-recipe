// Asset: harbor_life_buoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Stylized harbor dockside life buoy station with swing-mounted lifebuoy ring,
// grab-line ropes, safety signage, optional solar rescue beacon, and side throw-rope coil.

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
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harbor_safety_prop', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'lifebuoy', 'rescue', 'nautical', 'maritime', 'coastal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    buoy_mount: 'Front hook cradle where the harbor life buoy hangs or swaps with rescue gear',
    top_stack: 'Top cap of the harbor post for mounting a lantern, seagull, or small prop',
    side_cleat: 'Side mooring cleat anchor for hanging throw-rope coils or dock lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'coast_orange', 'navy_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.52,
      min: 1.25,
      max: 1.90,
      step: 0.05
    },
    hasBeaconLantern: {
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
      values: { colorway: 'classic_red', accentColor: '', postHeight: 1.52, hasBeaconLantern: true, hasRopeCoil: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Post',
      values: { colorway: 'coast_orange', accentColor: '', postHeight: 1.25, hasBeaconLantern: false, hasRopeCoil: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Harbor Station',
      values: { colorway: 'navy_heritage', accentColor: '', postHeight: 1.85, hasBeaconLantern: true, hasRopeCoil: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Fog Beacon',
      values: { colorway: 'coast_orange', accentColor: '#FF9E2C', postHeight: 1.60, hasBeaconLantern: true, hasRopeCoil: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Rescue Stanchion',
      values: { colorway: 'navy_heritage', accentColor: '#00E5FF', postHeight: 1.40, hasBeaconLantern: false, hasRopeCoil: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_dock_lantern',
    'cozy_fishing_crate',
    'harbor_pier_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'coast_orange', 'navy_heritage'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.25, 1.90, 1.52);
  const hasBeaconLantern = options.hasBeaconLantern !== undefined ? Boolean(options.hasBeaconLantern) : true;
  const hasRopeCoil = options.hasRopeCoil !== undefined ? Boolean(options.hasRopeCoil) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasBeaconLantern, hasRopeCoil, nightMode, scale: scaleVal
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
    classic_red: {
      buoy: '#D63B3B',
      band: '#F4EFE6',
      wood: '#8C6239',
      stone: '#7E8690',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#C9AE7E',
      rubber: '#2D3238',
      beacon: '#FF9E2C',
      signBg: '#1E3A5F'
    },
    coast_orange: {
      buoy: '#E86A24',
      band: '#F5F7FA',
      wood: '#7C6854',
      stone: '#757D86',
      iron: '#363D46',
      brass: '#CFA049',
      rope: '#CEB688',
      rubber: '#2A2E34',
      beacon: '#FFAE34',
      signBg: '#B83924'
    },
    navy_heritage: {
      buoy: '#244C7A',
      band: '#EDE4D3',
      wood: '#7A4E2D',
      stone: '#848A92',
      iron: '#343B44',
      brass: '#DCA94A',
      rope: '#C6AA78',
      rubber: '#2B3036',
      beacon: '#00E5FF',
      signBg: '#19324D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = 0.56 * S;
  const plinthD = 0.56 * S;
  const plinthH = 0.082 * S;
  const flangeW = 0.35 * S;
  const flangeD = 0.35 * S;
  const flangeH = 0.040 * S;
  const postW = 0.205 * S;
  const postD = 0.205 * S;
  const postH = postHeight * S;
  const postBaseY = plinthH + flangeH - 0.026 * S;
  const postTopY = postBaseY + postH;
  const capH = 0.056 * S;
  const capTopY = postTopY + capH - 0.014 * S;

  const rBuoyMajor = 0.285 * S;
  const rBuoyTube = 0.086 * S;
  const rRope = 0.014 * S;
  const buoyCenterY = plinthH + postH * 0.49;
  const buoyCenterZ = postD * 0.5 + 0.135 * S;
  const hookCradleY = buoyCenterY + rBuoyMajor - rBuoyTube * 0.84;
  const ringLocalY = buoyCenterY - hookCradleY;

  const signY = postTopY - 0.115 * S;
  const cleatY = buoyCenterY + 0.08 * S;
  const beaconBaseY = capTopY - 0.008 * S;
  const beaconCenterY = beaconBaseY + 0.145 * S;
  const beaconTopY = beaconBaseY + 0.275 * S;

  const L = strictLayout({
    S, smooth, hasBeaconLantern, hasRopeCoil,
    plinthW, plinthD, plinthH, flangeW, flangeD, flangeH,
    postW, postD, postH, postBaseY, postTopY, capH, capTopY,
    rBuoyMajor, rBuoyTube, rRope, buoyCenterY, buoyCenterZ, hookCradleY, ringLocalY,
    signY, cleatY, beaconBaseY, beaconCenterY, beaconTopY
  });

  const matBuoy = makeMat('mat_buoy_body', 'primary_surface', {
    color: pal.buoy, roughness: 0.42, metalness: 0.04, microKind: 'rubber', surfaceFinish: 'satin'
  });
  const matBand = makeMat('mat_buoy_band', 'secondary_trim', {
    color: pal.band, roughness: 0.34, metalness: 0.06,
    emissive: beaconHex, emissiveIntensity: nightMode ? 0.26 : 0.0,
    dayEmissive: pal.band, dayEmissiveIntensity: 0.0,
    nightEmissive: beaconHex, nightEmissiveIntensity: 0.26
  });
  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_rope_manila', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_body) matByName.mat_buoy_body.color.set(p.buoy);
    if (matByName.mat_buoy_band) {
      matByName.mat_buoy_band.color.set(p.band);
      setDayEmissive(matByName.mat_buoy_band, p.band, 0.0);
      setNightEmissive(matByName.mat_buoy_band, bHex, 0.26);
    }
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rope_manila) matByName.mat_rope_manila.color.set(p.rope);
    if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.85);
    }
  });

  // 1. Grounded Dock Plinth & Bolted Iron Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.92));
  const plinthMesh = markNamedPart(makeMesh('dock_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.012 * S, 1, 2.45, 0.94));
  const flangeMesh = markNamedPart(makeMesh('post_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * 0.125 * S, L.plinthH + L.flangeH - 0.008 * S, sz * 0.125 * S);
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Main Timber Harbor Post, Iron Straps, Cap & Rear Berth Plaque
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.030 * S, 2, L.smooth, 0.95);
  const postMesh = markNamedPart(makeMesh('harbor_timber_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.044 * S, L.postD + 0.024 * S, 0.012 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const strapYs = [L.plinthH + 0.16 * S, L.postTopY - 0.255 * S];
  for (const [sIdx, sy] of strapYs.entries()) {
    const strap = makeMesh(`post_iron_strap_${sIdx + 1}`, strapGeo, matIron);
    strap.position.set(0, sy, 0);
    animGroup.add(strap);
    for (const [rIdx, rx, rz] of [[1, 0, L.postD * 0.5 + 0.013 * S], [2, 0, -(L.postD * 0.5 + 0.013 * S)], [3, L.postW * 0.5 + 0.013 * S, 0], [4, -(L.postW * 0.5 + 0.013 * S), 0]]) {
      const rv = makeMesh(`strap_${sIdx + 1}_rivet_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(rx, sy, rz);
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048 * S, L.capH, L.postD + 0.048 * S, 0.016 * S, 2, 2.4, 0.86));
  const capMesh = markNamedPart(makeMesh('post_top_cap', capGeo, matIron));
  capMesh.position.set(0, L.postTopY + L.capH * 0.5 - 0.014 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Rear vertical iron spine + berth plaque for back_34 richness
  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.postH * 0.62, 0.022 * S, 0.008 * S, 1, 2.4));
  const rearSpine = makeMesh('post_rear_spine', rearSpineGeo, matIron);
  rearSpine.position.set(0, L.postBaseY + L.postH * 0.46, -(L.postD * 0.5 + 0.005 * S));
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.105 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const rearPlaque = markNamedPart(makeMesh('rear_berth_plaque', rearPlaqueGeo, matBrass));
  rearPlaque.position.set(0, L.buoyCenterY + 0.04 * S, -(L.postD * 0.5 + 0.016 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_berth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#203248';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4EFE6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HARBOR SAFETY', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 160, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('rear_berth_decal', rearPlaque, matRearDecal, [0.145 * S, 0.088 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Front Upper Safety Signboard & Lower Rubber Bumper
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.125 * S, 0.028 * S, 0.009 * S, 1, 2.4));
  const signBoard = markNamedPart(makeMesh('harbor_safety_sign', signBoardGeo, matIron));
  signBoard.position.set(0, L.signY, L.postD * 0.5 + 0.010 * S);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_harbor_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4EFE6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 50px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIFE BUOY', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EMERGENCY USE ONLY', w * 0.5, h * 0.74, w - 44);
  }, { width: 384, height: 172, roughness: 0.32, metalness: 0.14 });
  mountSurfaceDecal('harbor_sign_decal', signBoard, matSignDecal, [0.255 * S, 0.106 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bumperGeo = makeRoundedBox(0.14 * S, 0.072 * S, 0.068 * S, 0.016 * S, 2, 2.3);
  const bumperMesh = markNamedPart(makeMesh('buoy_lower_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.buoyCenterY - L.rBuoyMajor, L.postD * 0.5 + 0.024 * S);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 4. Forged Iron Hook Bracket & J-Hook
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.185 * S, 0.030 * S, 0.008 * S, 1, 2.4));
  const bracketMesh = markNamedPart(makeMesh('buoy_hook_bracket', bracketGeo, matIron));
  bracketMesh.position.set(0, L.hookCradleY + 0.02 * S, L.postD * 0.5 + 0.006 * S);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  for (const [bIdx, by] of [[1, L.hookCradleY + 0.082 * S], [2, L.hookCradleY - 0.042 * S]]) {
    const bBolt = makeMesh(`bracket_bolt_${bIdx}`, rivetGeo, matBrass);
    bBolt.position.set(0, by, L.postD * 0.5 + 0.022 * S);
    animGroup.add(bBolt);
  }

  const hookPts = [
    [0, L.hookCradleY + 0.025 * S, L.postD * 0.5 + 0.004 * S],
    [0, L.hookCradleY + 0.015 * S, L.postD * 0.5 + 0.065 * S],
    [0, L.hookCradleY - 0.010 * S, L.buoyCenterZ - 0.018 * S],
    [0, L.hookCradleY - 0.008 * S, L.buoyCenterZ + 0.045 * S],
    [0, L.hookCradleY + 0.035 * S, L.buoyCenterZ + 0.072 * S],
    [0, L.hookCradleY + 0.078 * S, L.buoyCenterZ + 0.068 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.017 * S, 0.016 * S, 0.014 * S], {
    tubularSeg: lodSeg(20, 14), radialSeg: lodSeg(10, 8), capEnds: true
  }));
  const hookMesh = markNamedPart(makeMesh('buoy_j_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // 5. Swinging Hero Life Buoy Ring (`buoy_pivot` — Zeroed Rest Pose)
  const buoyPivot = markNamedPart(mountPivotAtLocal('buoy_pivot', animGroup, [0, L.hookCradleY, L.buoyCenterZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-15, 25], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const buoyOffset = makeOffsetGroup(buoyPivot, 'buoy_rest_offset', { rot: [0.045, 0, 0] });

  const ringPts = [];
  const ringSegs = lodSeg(32, 24);
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push([Math.cos(a) * L.rBuoyMajor, L.ringLocalY + Math.sin(a) * L.rBuoyMajor, 0]);
  }
  const buoyRingGeo = makeTaperedTube(ringPts, L.rBuoyTube, {
    closed: true, tubularSeg: lodSeg(40, 28), radialSeg: lodSeg(16, 12),
    profile: 'round', aspect: 0.86, normalHint: [0, 0, 1]
  });
  const buoyRingMesh = markNamedPart(makeMesh('life_buoy_ring', buoyRingGeo, matBuoy));
  buoyOffset.add(buoyRingMesh);
  buoyRingGeo.dispose();

  // 4 High-Visibility Reflective Bands (45, 135, 225, 315 deg)
  const bandAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const bandHalfArc = 0.23;
  for (const [bIdx, bAng] of bandAngles.entries()) {
    const bPts = [];
    for (let k = 0; k <= 8; k++) {
      const a = bAng - bandHalfArc + (k / 8) * (bandHalfArc * 2);
      bPts.push([Math.cos(a) * L.rBuoyMajor, L.ringLocalY + Math.sin(a) * L.rBuoyMajor, 0]);
    }
    const bandGeo = makeTaperedTube(bPts, L.rBuoyTube + 0.008 * S, {
      tubularSeg: 10, radialSeg: lodSeg(14, 10),
      profile: 'round', aspect: 0.86, normalHint: [0, 0, 1], capEnds: true
    });
    const bandMesh = makeMesh(`buoy_reflective_band_${bIdx + 1}`, bandGeo, matBand);
    buoyOffset.add(bandMesh);
    bandGeo.dispose();
  }

  // 4 Retaining Straps, Brass Grommets & Draped Grab-Line Rope Loops (0, 90, 180, 270 deg)
  const cardAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
  const grommetPositions = [];
  for (const [cIdx, cAng] of cardAngles.entries()) {
    const cx = Math.cos(cAng) * L.rBuoyMajor;
    const cy = L.ringLocalY + Math.sin(cAng) * L.rBuoyMajor;
    const strapPts = [];
    for (let k = 0; k < 12; k++) {
      const phi = (k / 12) * Math.PI * 2;
      const radOut = (L.rBuoyTube + 0.011 * S) * Math.cos(phi);
      const zOut = (L.rBuoyTube * 0.86 + 0.011 * S) * Math.sin(phi);
      strapPts.push([cx + Math.cos(cAng) * radOut, cy + Math.sin(cAng) * radOut, zOut]);
    }
    const cStrapGeo = makeTaperedTube(strapPts, 0.014 * S, {
      closed: true, tubularSeg: 16, radialSeg: 8, profile: 'strap', aspect: 0.45
    });
    const cStrap = makeMesh(`buoy_rope_strap_${cIdx + 1}`, cStrapGeo, matBand);
    buoyOffset.add(cStrap);
    cStrapGeo.dispose();

    const gx = Math.cos(cAng) * (L.rBuoyMajor + L.rBuoyTube + 0.010 * S);
    const gy = L.ringLocalY + Math.sin(cAng) * (L.rBuoyMajor + L.rBuoyTube + 0.010 * S);
    grommetPositions.push([gx, gy, 0]);

    const grommet = makeMesh(`buoy_grommet_${cIdx + 1}`, grommetGeo, matBrass);
    grommet.position.set(gx, gy, 0);
    grommet.rotation.z = cAng;
    buoyOffset.add(grommet);
  }
  grommetGeo.dispose();

  for (let q = 0; q < 4; q++) {
    const a0 = cardAngles[q];
    const a1 = a0 + Math.PI * 0.5;
    const rOuter = L.rBuoyMajor + L.rBuoyTube + 0.010 * S;
    const loopPts = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const a = a0 + t * (a1 - a0);
      const bulge = Math.sin(t * Math.PI) * 0.042 * S;
      const sagY = -Math.sin(t * Math.PI) * 0.022 * S;
      const zWave = Math.sin(t * Math.PI) * 0.014 * S;
      loopPts.push([
        Math.cos(a) * (rOuter + bulge),
        L.ringLocalY + Math.sin(a) * (rOuter + bulge) + sagY,
        zWave
      ]);
    }
    const grabRopeGeo = makeTaperedTube(loopPts, L.rRope, {
      tubularSeg: lodSeg(16, 12), radialSeg: lodSeg(8, 6), capEnds: true
    });
    const grabRope = makeMesh(`buoy_grab_rope_${q + 1}`, grabRopeGeo, matRope);
    buoyOffset.add(grabRope);
    grabRopeGeo.dispose();
  }

  // 6. Optional Solar Marine Rescue Beacon Lantern (`hasBeaconLantern`)
  if (L.hasBeaconLantern) {
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.092 * S, 0.018 * S],
      [0.072 * S, 0.042 * S],
      [0.068 * S, 0.068 * S],
      [0, 0.068 * S]
    ], lodSeg(18, 12));
    const lanternBase = markNamedPart(makeMesh('beacon_pedestal', lanternBaseGeo, matIron));
    lanternBase.position.set(0, L.beaconBaseY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconCenterY, 0], {
      role: 'beacon_light',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));

    const coreGeo = makeLatheProfile([
      [0, -0.056 * S],
      [0.036 * S, -0.056 * S],
      [0.044 * S, -0.015 * S],
      [0.042 * S, 0.025 * S],
      [0.028 * S, 0.052 * S],
      [0, 0.058 * S]
    ], lodSeg(16, 12));
    const coreMesh = markNamedPart(makeMesh('beacon_fresnel_core', coreGeo, matBeaconCore, false));
    beaconPivot.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.082 * S],
      [0.064 * S, -0.082 * S],
      [0.068 * S, 0.0],
      [0.064 * S, 0.062 * S],
      [0.046 * S, 0.084 * S],
      [0, 0.088 * S]
    ], lodSeg(18, 12));
    const glassMesh = markNamedPart(makeMesh('beacon_glass_dome', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.beaconCenterY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const topCapGeo = makeLatheProfile([
      [0, 0],
      [0.086 * S, 0],
      [0.078 * S, 0.024 * S],
      [0.046 * S, 0.044 * S],
      [0.018 * S, 0.058 * S],
      [0, 0.062 * S]
    ], lodSeg(18, 12));
    const topCap = markNamedPart(makeMesh('beacon_weather_cap', topCapGeo, matBrass));
    topCap.position.set(0, L.beaconCenterY + 0.072 * S, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rCage = 0.075 * S;
      const ribPts = [
        [Math.cos(ang) * (rCage - 0.008 * S), L.beaconBaseY + 0.056 * S, Math.sin(ang) * (rCage - 0.008 * S)],
        [Math.cos(ang) * (rCage + 0.006 * S), L.beaconCenterY, Math.sin(ang) * (rCage + 0.006 * S)],
        [Math.cos(ang) * (rCage - 0.004 * S), L.beaconCenterY + 0.082 * S, Math.sin(ang) * (rCage - 0.004 * S)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.008 * S, { tubularSeg: 10, radialSeg: 6, capEnds: true });
      const ribMesh = makeMesh(`beacon_cage_rib_${c + 1}`, ribGeo, matBrass);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 7. Optional Side Mooring Cleat & Coiled Throw-Rope (`hasRopeCoil` — Hero Asymmetry on -X)
  if (L.hasRopeCoil) {
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.058 * S, 0.008 * S, 1, 2.4));
    const cleatBase = markNamedPart(makeMesh('side_mooring_cleat_base', cleatBaseGeo, matBrass));
    cleatBase.position.set(-(L.postW * 0.5 + 0.006 * S), L.cleatY, 0);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatStemGeo = makeTaperedTube([
      [-(L.postW * 0.5), L.cleatY, 0],
      [-(L.postW * 0.5 + 0.058 * S), L.cleatY, 0]
    ], [0.018 * S, 0.016 * S], { tubularSeg: 6, radialSeg: 8, capEnds: true });
    const cleatStem = makeMesh('side_mooring_cleat_stem', cleatStemGeo, matBrass);
    animGroup.add(cleatStem);
    cleatStemGeo.dispose();

    const hornPts = [
      [-(L.postW * 0.5 + 0.068 * S), L.cleatY + 0.012 * S, -0.095 * S],
      [-(L.postW * 0.5 + 0.058 * S), L.cleatY, -0.042 * S],
      [-(L.postW * 0.5 + 0.058 * S), L.cleatY, 0.042 * S],
      [-(L.postW * 0.5 + 0.068 * S), L.cleatY + 0.012 * S, 0.095 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.010 * S, 0.016 * S, 0.016 * S, 0.010 * S], {
      tubularSeg: 14, radialSeg: 8, capEnds: true
    }));
    const cleatHorn = markNamedPart(makeMesh('side_mooring_cleat_horns', hornGeo, matBrass));
    animGroup.add(cleatHorn);
    hornGeo.dispose();

    for (let lp = 0; lp < 3; lp++) {
      const loopR = 0.092 * S + lp * 0.008 * S;
      const loopH = 0.165 * S + lp * 0.014 * S;
      const xOff = -(L.postW * 0.5 + 0.046 * S + lp * 0.018 * S);
      const zTilt = (rand() - 0.5) * 0.016 * S;
      const coilPts = [];
      for (let k = 0; k < 18; k++) {
        const a = (k / 18) * Math.PI * 2;
        coilPts.push([
          xOff + Math.sin(a) * 0.008 * S,
          L.cleatY - loopH * 0.48 + Math.cos(a) * loopH * 0.50,
          zTilt + Math.sin(a) * loopR * 0.62
        ]);
      }
      const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.96, {
        closed: true, tubularSeg: 22, radialSeg: 8
      });
      const coilMesh = makeMesh(`throw_rope_coil_${lp + 1}`, coilGeo, matRope);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }

    const handleGeo = makeLatheProfile([
      [0, -0.052 * S],
      [0.018 * S, -0.052 * S],
      [0.024 * S, -0.020 * S],
      [0.024 * S, 0.020 * S],
      [0.018 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 12);
    const throwHandle = markNamedPart(makeMesh('throw_rope_wood_handle', handleGeo, matWood));
    throwHandle.position.set(-(L.postW * 0.5 + 0.064 * S), L.cleatY - 0.205 * S, 0.028 * S);
    throwHandle.rotation.set(0.32, 0.15, 0.18);
    animGroup.add(throwHandle);
    handleGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('buoy_mount', buoyPivot, [0, L.ringLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hasBeaconLantern ? L.beaconTopY : L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('side_cleat', animGroup, [-(L.postW * 0.5 + 0.06 * S), L.cleatY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, postMesh, capMesh], {
    name: 'col_harbor_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(buoyOffset, {
    name: 'col_life_buoy',
    type: 'box',
    parentNode: buoyPivot,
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