// Asset: harbor_mooring_cleat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'harbor_mooring_cleat',
  name: 'Harbor Mooring Cleat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'dockside_prop', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'maritime', 'cleat', 'mooring', 'fishing', 'rope', 'coastal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cleat horn bar for perching small props, lanterns, or tackle',
    custom_mooring_tie: 'Center neck waist between the cleat legs for tying vessel mooring lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cast_iron',
      options: ['weathered_cast_iron', 'marine_brass', 'harbor_safety_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cleatSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    hasMooringRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockPlinth: {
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
      label: 'Cast Iron Pier Cleat',
      values: { colorway: 'weathered_cast_iron', accentColor: '', cleatSpan: 0.78, hasMooringRope: true, hasDockPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Cleat',
      values: { colorway: 'weathered_cast_iron', accentColor: '', cleatSpan: 0.55, hasMooringRope: false, hasDockPlinth: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Harbor Cleat',
      values: { colorway: 'marine_brass', accentColor: '', cleatSpan: 1.05, hasMooringRope: true, hasDockPlinth: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Beacon Pier Cleat',
      values: { colorway: 'harbor_safety_yellow', accentColor: '#FF9E2C', cleatSpan: 0.82, hasMooringRope: true, hasDockPlinth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unlashed Brass Deck Cleat',
      values: { colorway: 'marine_brass', accentColor: '#00E5FF', cleatSpan: 0.90, hasMooringRope: false, hasDockPlinth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'coiled_mooring_hawser',
    'harbor_lifebuoy_post',
    'fishing_tackle_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cast_iron', 'marine_brass', 'harbor_safety_yellow'], 'weathered_cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cleatSpan = clamp(options.cleatSpan, 0.55, 1.05, 0.78);
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const hasDockPlinth = options.hasDockPlinth !== undefined ? Boolean(options.hasDockPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cleatSpan, hasMooringRope, hasDockPlinth, nightMode, scale: scaleVal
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
    weathered_cast_iron: {
      body: '#434B56',
      trim: '#C99A49',
      wood: '#8B623D',
      rope: '#D2B484',
      whip: '#5B3A24',
      beacon: '#FF9E2C'
    },
    marine_brass: {
      body: '#CFA049',
      trim: '#525C68',
      wood: '#724D2E',
      rope: '#DFC79A',
      whip: '#4A2E1B',
      beacon: '#00E5FF'
    },
    harbor_safety_yellow: {
      body: '#E3A82B',
      trim: '#363D47',
      wood: '#7E5A3B',
      rope: '#C8A978',
      whip: '#3E2B1E',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cast_iron;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const span = cleatSpan * S;
  const halfSpan = span * 0.5;
  const plinthH = hasDockPlinth ? 0.115 * S : 0;
  const plinthW = Math.max(span * 1.12, 0.88 * S);
  const plinthD = 0.62 * S;
  const plankCount = 3;
  const plankGap = 0.010 * S;
  const plankD = (plinthD - plankGap * (plankCount - 1)) / plankCount;
  const flangeW = span * 0.66;
  const flangeD = 0.25 * S;
  const flangeH = 0.044 * S;
  const flangeBaseY = hasDockPlinth ? plinthH - 0.004 * S : 0;
  const flangeTopY = flangeBaseY + flangeH;
  const bossH = 0.028 * S;
  const legSpreadX = span * 0.145;
  const legH = 0.145 * S;
  const legW = 0.088 * S;
  const legD = 0.096 * S;
  const hornCenterY = flangeTopY + bossH + legH;
  const rHornMid = 0.056 * S;
  const rHornTip = 0.036 * S;
  const hornLiftY = 0.048 * S;
  const rBolt = 0.022 * S;
  const rWasher = 0.034 * S;
  const rRope = 0.021 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, span, halfSpan, plinthH, plinthW, plinthD, plankCount, plankGap, plankD,
    flangeW, flangeD, flangeH, flangeBaseY, flangeTopY, bossH,
    legSpreadX, legH, legW, legD, hornCenterY, rHornMid, rHornTip, hornLiftY,
    rBolt, rWasher, rRope, rBeacon
  });

  const matBody = makeMat('mat_cleat_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_cleat_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWhip = makeMat('mat_rope_whipping', 'secondary_trim', {
    color: pal.whip,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cast_iron;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cleat_body) matByName.mat_cleat_body.color.set(p.body);
    if (matByName.mat_cleat_trim) matByName.mat_cleat_trim.color.set(p.trim);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whip);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  const matBerthDecal = makeCanvasDecal('mat_berth_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    for (const [rx, ry] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42 });

  let frontPlankMesh = null;
  if (hasDockPlinth) {
    const plankGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plankD, 0.014 * S, {
      segments: 2,
      smoothness: 2.35
    });
    for (let i = 0; i < L.plankCount; i++) {
      const zPos = -L.plinthD * 0.5 + L.plankD * 0.5 + i * (L.plankD + L.plankGap);
      const plank = markNamedPart(makeMesh(`dock_plank_${i + 1}`, plankGeo, matWood));
      plank.position.set(0, L.plinthH * 0.5, zPos);
      animGroup.add(plank);
      if (i === L.plankCount - 1) frontPlankMesh = plank;
    }
    plankGeo.dispose();

    const sleeperGeo = makeRoundedBox(0.082 * S, L.plinthH * 0.52, L.plinthD - 0.024 * S, 0.010 * S, {
      segments: 1,
      smoothness: 2.4
    });
    for (const [si, sx] of [[1, -L.plinthW * 0.36], [2, L.plinthW * 0.36]]) {
      const sleeper = makeMesh(`dock_sleeper_${si}`, sleeperGeo, matTrim);
      sleeper.position.set(sx, L.plinthH * 0.26, 0);
      animGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthH + 0.010 * S, 0.088 * S, 0.010 * S, {
      segments: 1,
      smoothness: 2.5
    }));
    const deckRivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const brk = makeMesh(`dock_corner_bracket_${tag}`, bracketGeo, matTrim);
        brk.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.5 + 0.002 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
        animGroup.add(brk);

        const riv = makeMesh(`dock_corner_rivet_${tag}`, deckRivetGeo, matBody);
        riv.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
        animGroup.add(riv);
      }
    }
    bracketGeo.dispose();
    deckRivetGeo.dispose();
  }

  const stadiumPts = [];
  const straightHalf = Math.max(0.02 * S, L.flangeW * 0.5 - L.flangeD * 0.5);
  const rEnd = L.flangeD * 0.5;
  const arcSegs = lodSeg(10, 6);
  for (let i = 0; i <= arcSegs; i++) {
    const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
    stadiumPts.push([straightHalf + Math.cos(a) * rEnd, Math.sin(a) * rEnd]);
  }
  for (let i = 0; i <= arcSegs; i++) {
    const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
    stadiumPts.push([-straightHalf + Math.cos(a) * rEnd, Math.sin(a) * rEnd]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stadiumPts, L.flangeH, 0.010 * S, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true
  }));
  const flangeMesh = markNamedPart(makeMesh('cleat_base_flange', flangeGeo, matBody));
  flangeMesh.position.set(0, L.flangeBaseY + L.flangeH * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW * 0.64, L.bossH + 0.010 * S, L.flangeD * 0.66, 0.012 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.90
  }));
  const bossMesh = markNamedPart(makeMesh('cleat_center_boss', bossGeo, matBody));
  bossMesh.position.set(0, L.flangeTopY + L.bossH * 0.5 - 0.004 * S, 0);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, 0],
    [L.rWasher, 0],
    [L.rWasher, 0.008 * S],
    [L.rWasher * 0.85, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.06, 0.026 * S, 6));
  const boltOffX = L.flangeW * 0.36;
  const boltOffZ = L.flangeD * 0.27;
  let boltIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      boltIdx++;
      const bx = sx * boltOffX;
      const bz = sz * boltOffZ;
      const washer = makeMesh(`cleat_washer_${boltIdx}`, washerGeo, matTrim);
      washer.position.set(bx, L.flangeTopY - 0.003 * S, bz);
      animGroup.add(washer);

      const bolt = markNamedPart(makeMesh(`cleat_bolt_${boltIdx}`, boltGeo, matTrim));
      bolt.position.set(bx, L.flangeTopY + 0.018 * S, bz);
      bolt.rotation.y = (boltIdx * Math.PI) / 6;
      animGroup.add(bolt);
    }
  }
  washerGeo.dispose();
  boltGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.030 * S, L.legD, 0.018 * S, {
    segments: 2,
    smoothness: 2.30,
    taper: 0.86
  }));
  const gussetPts = [
    [0, 0],
    [0.056 * S, 0],
    [0.014 * S, L.legH * 0.72],
    [0, L.legH * 0.72]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.005 * S, {
    axis: 'z',
    bevelSegments: 1
  }));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const leg = markNamedPart(makeMesh(`cleat_leg_${sideTag}`, legGeo, matBody));
    leg.position.set(sx * L.legSpreadX, L.flangeTopY + L.bossH + L.legH * 0.5 - 0.012 * S, 0);
    animGroup.add(leg);

    const gusset = makeMesh(`cleat_gusset_${sideTag}`, gussetGeo, matBody);
    gusset.position.set(sx * (L.legSpreadX + L.legW * 0.42), L.flangeTopY + L.bossH - 0.006 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  legGeo.dispose();
  gussetGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpreadX * 2.15, 0.058 * S, L.legD * 0.88, 0.016 * S, {
    segments: 2,
    smoothness: 2.35
  }));
  const saddleMesh = markNamedPart(makeMesh('cleat_saddle_web', saddleGeo, matBody));
  saddleMesh.position.set(0, L.hornCenterY - 0.026 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const hornPath = [
    [-L.halfSpan, L.hornCenterY + L.hornLiftY, 0],
    [-L.halfSpan * 0.72, L.hornCenterY + L.hornLiftY * 0.36, 0],
    [-L.halfSpan * 0.34, L.hornCenterY + 0.004 * S, 0],
    [0, L.hornCenterY, 0],
    [L.halfSpan * 0.34, L.hornCenterY + 0.004 * S, 0],
    [L.halfSpan * 0.72, L.hornCenterY + L.hornLiftY * 0.36, 0],
    [L.halfSpan, L.hornCenterY + L.hornLiftY, 0]
  ];
  const hornStations = [
    { t: 0.0, profile: 'circle', scaleX: L.rHornTip * 0.82, scaleY: L.rHornTip * 0.76 },
    { t: 0.14, profile: 'circle', scaleX: L.rHornTip * 1.12, scaleY: L.rHornTip * 1.05 },
    { t: 0.34, profile: 'circle', scaleX: L.rHornMid * 0.96, scaleY: L.rHornMid * 1.06 },
    { t: 0.5, profile: 'circle', scaleX: L.rHornMid * 1.08, scaleY: L.rHornMid * 1.18 },
    { t: 0.66, profile: 'circle', scaleX: L.rHornMid * 0.96, scaleY: L.rHornMid * 1.06 },
    { t: 0.86, profile: 'circle', scaleX: L.rHornTip * 1.12, scaleY: L.rHornTip * 1.05 },
    { t: 1.0, profile: 'circle', scaleX: L.rHornTip * 0.82, scaleY: L.rHornTip * 0.76 }
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLoftSurface(hornPath, hornStations, {
    tubularSeg: lodSeg(22, 14),
    radialSeg: lodSeg(14, 10),
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const hornMesh = markNamedPart(makeMesh('cleat_horn_bar', hornGeo, matBody));
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const ridgePts = [
    [-L.halfSpan * 0.56, L.hornCenterY + L.rHornMid * 0.96 + 0.012 * S, 0],
    [-L.halfSpan * 0.24, L.hornCenterY + L.rHornMid * 1.04, 0],
    [0, L.hornCenterY + L.rHornMid * 1.06, 0],
    [L.halfSpan * 0.24, L.hornCenterY + L.rHornMid * 1.04, 0],
    [L.halfSpan * 0.56, L.hornCenterY + L.rHornMid * 0.96 + 0.012 * S, 0]
  ];
  const ridgeGeo = makeTaperedTube(ridgePts, [0.008 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.008 * S], {
    tubularSeg: lodSeg(14, 10),
    radialSeg: 8,
    profile: 'd_trim',
    normalHint: [0, 1, 0]
  });
  const ridgeMesh = markNamedPart(makeMesh('cleat_top_ridge', ridgeGeo, matTrim));
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const wearCollarGeo = new THREE.TorusGeometry(L.rHornMid * 0.96, 0.010 * S, 8, lodSeg(14, 10));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`cleat_wear_collar_${sideTag}`, wearCollarGeo, matTrim);
    collar.rotation.y = Math.PI * 0.5;
    collar.rotation.z = sx * 0.14;
    collar.position.set(sx * L.halfSpan * 0.44, L.hornCenterY + 0.008 * S, 0);
    animGroup.add(collar);
  }
  wearCollarGeo.dispose();

  const beaconX = hasDockPlinth ? L.plinthW * 0.39 : L.flangeW * 0.44;
  const beaconZ = hasDockPlinth ? L.plinthD * 0.34 : L.flangeD * 0.34;
  const beaconBaseY = hasDockPlinth ? L.plinthH - 0.004 * S : L.flangeTopY - 0.004 * S;

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.25, 0],
    [L.rBeacon * 1.18, 0.014 * S],
    [L.rBeacon * 0.98, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));
  const bezelMesh = markNamedPart(makeMesh('harbor_beacon_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(beaconX, beaconBaseY, beaconZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.62, 0],
    [L.rBeacon * 0.62, 0.020 * S],
    [L.rBeacon * 0.44, 0.032 * S],
    [0, 0.036 * S]
  ], lodSeg(12, 8));
  const coreMesh = markNamedPart(makeMesh('harbor_beacon_core', coreGeo, matBeaconCore, false));
  coreMesh.position.set(beaconX, beaconBaseY + 0.020 * S, beaconZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.88, 0],
    [L.rBeacon * 0.86, 0.022 * S],
    [L.rBeacon * 0.64, 0.044 * S],
    [L.rBeacon * 0.28, 0.054 * S],
    [0, 0.056 * S]
  ], lodSeg(14, 10));
  const domeMesh = markNamedPart(makeMesh('harbor_beacon_glass', domeGeo, matBeaconGlass, false));
  domeMesh.position.set(beaconX, beaconBaseY + 0.022 * S, beaconZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  if (hasDockPlinth && frontPlankMesh) {
    mountSurfaceDecal('dock_berth_plate', frontPlankMesh, matBerthDecal, [0.22 * S, 0.088 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    mountSurfaceDecal('cleat_berth_plate', bossMesh, matBerthDecal, [0.11 * S, 0.024 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  if (hasMooringRope) {
    const neckWrapRx = L.legSpreadX + L.legW * 0.5 + L.rRope * 0.82;
    const neckWrapRz = L.legD * 0.5 + L.rRope * 0.82;
    for (let tIdx = 0; tIdx < 2; tIdx++) {
      const yWrap = L.flangeTopY + L.bossH + L.rRope * (1.15 + tIdx * 1.95);
      const wrapPts = [];
      const segCount = 16;
      for (let i = 0; i < segCount; i++) {
        const ang = (i / segCount) * Math.PI * 2;
        wrapPts.push([
          Math.cos(ang) * neckWrapRx,
          yWrap + Math.sin(ang * 2) * 0.004 * S,
          Math.sin(ang) * neckWrapRz
        ]);
      }
      const wrapGeo = makeTaperedTube(wrapPts, L.rRope, {
        tubularSeg: lodSeg(24, 16),
        radialSeg: lodSeg(9, 7),
        closed: true
      });
      const wrapMesh = markNamedPart(makeMesh(`mooring_neck_wrap_${tIdx + 1}`, wrapGeo, matRope));
      animGroup.add(wrapMesh);
      wrapGeo.dispose();
    }

    const fig8A = [
      [-L.halfSpan * 0.54, L.hornCenterY - L.rHornMid * 0.72, L.rHornMid * 0.95],
      [-L.halfSpan * 0.62, L.hornCenterY + 0.012 * S, 0],
      [-L.halfSpan * 0.50, L.hornCenterY + L.rHornMid * 0.85, -L.rHornMid * 0.92],
      [0, L.hornCenterY + L.rHornMid * 1.18, 0.012 * S],
      [L.halfSpan * 0.50, L.hornCenterY - L.rHornMid * 0.68, L.rHornMid * 1.05],
      [L.halfSpan * 0.62, L.hornCenterY + 0.014 * S, 0],
      [L.halfSpan * 0.48, L.hornCenterY + L.rHornMid * 0.88, -L.rHornMid * 0.95],
      [0, L.hornCenterY + L.rHornMid * 1.24, -0.022 * S]
    ];
    const fig8GeoA = makeTaperedTube(fig8A, L.rRope * 0.96, {
      tubularSeg: lodSeg(30, 20),
      radialSeg: lodSeg(9, 7),
      closed: true
    });
    const fig8MeshA = markNamedPart(makeMesh('mooring_figure_eight_1', fig8GeoA, matRope));
    animGroup.add(fig8MeshA);
    fig8GeoA.dispose();

    const coilCenterX = hasDockPlinth ? -L.plinthW * 0.30 : -L.flangeW * 0.44;
    const coilCenterZ = hasDockPlinth ? L.plinthD * 0.25 : L.flangeD * 0.72;
    const coilBaseY = (hasDockPlinth ? L.plinthH : 0) + L.rRope * 0.86;
    const coilPts = [
      [-L.legSpreadX - L.legW * 0.38, L.flangeTopY + L.bossH + L.rRope * 1.6, L.legD * 0.56],
      [coilCenterX * 0.78, coilBaseY + 0.032 * S, coilCenterZ * 0.74]
    ];
    const coilSteps = 28;
    const totalTurns = 2.15;
    for (let i = 0; i <= coilSteps; i++) {
      const u = i / coilSteps;
      const ang = u * totalTurns * Math.PI * 2 + 0.4;
      const rSpiral = (0.115 - u * 0.072) * S;
      coilPts.push([
        coilCenterX + Math.cos(ang) * rSpiral,
        coilBaseY + u * 0.008 * S,
        coilCenterZ + Math.sin(ang) * rSpiral
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.94, {
      tubularSeg: lodSeg(36, 22),
      radialSeg: lodSeg(8, 6),
      closed: false,
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh('mooring_deck_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const whipEnd = coilPts[coilPts.length - 2];
    const whipGeo = new THREE.TorusGeometry(L.rRope * 0.96, 0.006 * S, 8, 12);
    const whipMesh = makeMesh('mooring_rope_whipping', whipGeo, matWhip);
    whipMesh.position.set(whipEnd[0], whipEnd[1], whipEnd[2]);
    whipMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.hornCenterY + L.rHornMid * 1.18, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_mooring_tie', animGroup, [0, L.flangeTopY + L.bossH + L.legH * 0.48, L.legD * 0.52], [0, 0, 0], {
    accepts: ['reins_anchor', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mooring_cleat',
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