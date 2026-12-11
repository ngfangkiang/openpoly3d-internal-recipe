// Asset: tactical_road_cone | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'tactical_road_cone',
  name: 'Tactical Road Cone',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'hazard_marker', 'beacon_light', 'customizable_colorway'],
  sceneTags: ['tactical', 'road', 'cone', 'hazard', 'traffic', 'urban', 'military', 'beacon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex mount for stacking warning signs, flags, or small status markers',
    slot_1: 'Left flank D-ring lug for attaching barrier tape, hazard chains, or tactical cables',
    slot_2: 'Right flank D-ring lug for attaching barrier tape, hazard chains, or tactical cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_orange',
      options: ['hazard_orange', 'tactical_olive', 'stealth_caution']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.62,
      max: 1.05,
      step: 0.05
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTacticalArmor: {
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
      label: 'Tactical Hazard Cone',
      values: { colorway: 'hazard_orange', accentColor: '', coneHeight: 0.80, hasStrobeBeacon: true, hasTacticalArmor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Cone',
      values: { colorway: 'tactical_olive', accentColor: '', coneHeight: 0.62, hasStrobeBeacon: false, hasTacticalArmor: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Highway Beacon Cone',
      values: { colorway: 'hazard_orange', accentColor: '', coneHeight: 1.05, hasStrobeBeacon: true, hasTacticalArmor: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Strobe Cone',
      values: { colorway: 'stealth_caution', accentColor: '#FF9E2C', coneHeight: 0.85, hasStrobeBeacon: true, hasTacticalArmor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armored Perimeter Cone',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', coneHeight: 0.90, hasStrobeBeacon: false, hasTacticalArmor: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_road_barrier',
    'portable_floodlight_tripod',
    'hazard_barricade_gate',
    'traffic_chevron_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_orange', 'tactical_olive', 'stealth_caution'], 'hazard_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.62, 1.05, 0.80);
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const hasTacticalArmor = options.hasTacticalArmor !== undefined ? Boolean(options.hasTacticalArmor) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, hasStrobeBeacon, hasTacticalArmor, nightMode, scale: scaleVal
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
    hazard_orange:   { body: '#E85D1A', rubber: '#2B3038', reflective: '#EEF4FA', steel: '#48505C', brass: '#D4A24C', beacon: '#FF9E2C', lens: '#FFE3B3' },
    tactical_olive:  { body: '#4D5E3C', rubber: '#262B28', reflective: '#E5D352', steel: '#3E4644', brass: '#C49A45', beacon: '#00E5FF', lens: '#B8F4FF' },
    stealth_caution: { body: '#3B424D', rubber: '#22262C', reflective: '#F4C430', steel: '#525B68', brass: '#D9A74A', beacon: '#FF9E2C', lens: '#FFD99E' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const footH = 0.022 * S;
  const baseW = 0.44 * S;
  const baseLowerH = 0.056 * S;
  const baseUpperW = 0.36 * S;
  const baseUpperH = 0.036 * S;
  const baseLowerY = footH + baseLowerH * 0.5;
  const baseUpperY = footH + baseLowerH - 0.008 * S + baseUpperH * 0.5;
  const baseTopY = footH + baseLowerH + baseUpperH - 0.008 * S;
  const collarH = 0.044 * S;
  const coneBaseY = baseTopY - 0.008 * S;
  const targetTopY = Math.max(coneHeight * S, coneBaseY + 0.42 * S);
  const coneH = targetTopY - coneBaseY;
  const coneTopY = coneBaseY + coneH;
  const rConeBot = 0.146 * S;
  const rConeTop = 0.048 * S;
  const rCollarBot = 0.168 * S;
  const rCollarTop = 0.144 * S;
  const beaconBaseY = coneTopY - 0.012 * S;
  const beaconCollarH = 0.042 * S;
  const beaconY = beaconBaseY + beaconCollarH;
  const rBeaconCollar = 0.054 * S;
  const rBeaconDome = 0.043 * S;
  const beaconDomeH = 0.070 * S;
  const rEmitter = 0.024 * S;
  const lugT = 0.78;
  const lugY = coneBaseY + coneH * lugT;
  const rLugAttachX = (rConeBot * (1 - lugT) + rConeTop * lugT + Math.sin(lugT * Math.PI) * 0.006 * S) + 0.026 * S;
  const topStackY = hasStrobeBeacon ? (beaconY + beaconDomeH + 0.026 * S) : (coneTopY + 0.014 * S);

  const L = strictLayout({
    S, footH, baseW, baseLowerH, baseUpperW, baseUpperH,
    baseLowerY, baseUpperY, baseTopY, collarH,
    coneBaseY, coneH, coneTopY, rConeBot, rConeTop, rCollarBot, rCollarTop,
    beaconBaseY, beaconCollarH, beaconY, rBeaconCollar, rBeaconDome, beaconDomeH, rEmitter,
    lugT, lugY, rLugAttachX, topStackY
  });

  const evalConeR = (t) => L.rConeBot * (1 - t) + L.rConeTop * t + Math.sin(t * Math.PI) * 0.006 * L.S;

  const smoothVal = roleProfile.smoothness || 2.55;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_cone_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: weatherMode
  });
  const matRubber = makeMat('mat_cone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: weatherMode
  });
  const matReflective = makeMat('mat_cone_reflective', 'cloth_accent', {
    color: pal.reflective, roughness: 0.26, metalness: 0.24,
    emissive: pal.reflective, emissiveIntensity: nightMode ? 0.24 : 0.04,
    dayEmissive: pal.reflective, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.reflective, nightEmissiveIntensity: 0.24
  });
  const matSteel = makeMat('mat_cone_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matBrass = makeMat('mat_cone_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cone_body) matByName.mat_cone_body.color.set(p.body);
    if (matByName.mat_cone_rubber) matByName.mat_cone_rubber.color.set(p.rubber);
    if (matByName.mat_cone_reflective) {
      matByName.mat_cone_reflective.color.set(p.reflective);
      setDayEmissive(matByName.mat_cone_reflective, p.reflective, 0.04);
      setNightEmissive(matByName.mat_cone_reflective, p.reflective, 0.24);
    }
    if (matByName.mat_cone_steel) matByName.mat_cone_steel.color.set(p.steel);
    if (matByName.mat_cone_brass) matByName.mat_cone_brass.color.set(p.brass);
    if (matByName.mat_beacon_lens) matByName.mat_beacon_lens.color.set(p.lens);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Heavy Weighted Rubber Base (2-Tier Plinth + 4 Foot Pads + 4 Corner Bumpers)
  const baseLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseLowerH, L.baseW, 0.016 * L.S, 2, smoothVal, 0.96));
  const baseLowerMesh = markNamedPart(makeMesh('cone_base_plinth', baseLowerGeo, matRubber));
  baseLowerMesh.position.set(0, L.baseLowerY, 0);
  animGroup.add(baseLowerMesh);
  baseLowerGeo.dispose();

  const baseUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseUpperW, L.baseUpperH, L.baseUpperW, 0.012 * L.S, 2, smoothVal, 0.92));
  const baseUpperMesh = markNamedPart(makeMesh('cone_base_deck', baseUpperGeo, matRubber));
  baseUpperMesh.position.set(0, L.baseUpperY, 0);
  animGroup.add(baseUpperMesh);
  baseUpperGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * L.S, L.footH + 0.008 * L.S, 0.095 * L.S, 0.008 * L.S, 1, 2.8);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, L.baseLowerH * 0.86, 0.068 * L.S, 0.010 * L.S, 1, 2.8));
  const cornerOff = L.baseW * 0.5 - 0.056 * L.S;
  const bumperOff = L.baseW * 0.5 - 0.022 * L.S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cone_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * cornerOff, (L.footH + 0.008 * L.S) * 0.5, sz * cornerOff);
      animGroup.add(foot);

      const bumper = makeMesh(`cone_bumper_${tag}`, bumperGeo, matSteel);
      bumper.position.set(sx * bumperOff, L.baseLowerY + 0.003 * L.S, sz * bumperOff);
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // 2. Base Collar Flange + 4 Securing Bolts
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollarBot, 0],
    [L.rCollarBot, L.collarH * 0.35],
    [L.rCollarTop + 0.012 * L.S, L.collarH * 0.72],
    [L.rCollarTop, L.collarH],
    [0, L.collarH]
  ], 20, null, 28));
  const collarMesh = markNamedPart(makeMesh('cone_base_collar', collarGeo, matRubber));
  collarMesh.position.set(0, L.baseTopY - 0.008 * L.S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * L.S, 0.011 * L.S, 0.014 * L.S, 6);
  const boltDist = L.baseUpperW * 0.38;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`cone_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * boltDist, L.baseTopY + 0.004 * L.S, Math.sin(ang) * boltDist);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3. Main Tapered Cone Body + Top Reinforced Rim & Inner Plug
  const conePts = [[0, 0], [L.rConeBot + 0.008 * L.S, 0], [L.rConeBot + 0.004 * L.S, 0.018 * L.S]];
  const coneSteps = 10;
  for (let i = 1; i <= coneSteps; i++) {
    const t = i / coneSteps;
    conePts.push([evalConeR(t), L.coneH * t]);
  }
  conePts.push([0, L.coneH]);

  const coneGeo = makeLatheProfile(conePts, 24, null, 38);
  const coneBodyMesh = markNamedPart(makeMesh('cone_body', coneGeo, matBody));
  coneBodyMesh.position.set(0, L.coneBaseY, 0);
  animGroup.add(coneBodyMesh);
  coneGeo.dispose();

  const rimH = 0.026 * L.S;
  const rRimOuter = L.rConeTop + 0.009 * L.S;
  const rRimInner = L.rConeTop - 0.012 * L.S;
  const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rRimOuter - 0.004 * L.S, 0],
    [rRimOuter, rimH * 0.32],
    [rRimOuter, rimH * 0.78],
    [rRimOuter - 0.005 * L.S, rimH],
    [rRimInner, rimH],
    [rRimInner, rimH * 0.35],
    [0, rimH * 0.35]
  ], 22, null, 30));
  const topRimMesh = markNamedPart(makeMesh('cone_top_rim', topRimGeo, matRubber));
  topRimMesh.position.set(0, L.coneTopY - 0.012 * L.S, 0);
  animGroup.add(topRimMesh);
  topRimGeo.dispose();

  const topPlugGeo = makeLatheProfile([
    [0, 0],
    [rRimInner + 0.002 * L.S, 0],
    [rRimInner + 0.002 * L.S, 0.012 * L.S],
    [0, 0.014 * L.S]
  ], 16, null, 28);
  const topPlugMesh = makeMesh('cone_top_plug', topPlugGeo, matSteel);
  topPlugMesh.position.set(0, L.coneTopY - 0.006 * L.S, 0);
  animGroup.add(topPlugMesh);
  topPlugGeo.dispose();

  // 4. Twin High-Visibility Reflective Collar Bands (Conformal Protruding Sleeves)
  const stripeSpans = [
    ['cone_stripe_lower', 0.34, 0.49],
    ['cone_stripe_upper', 0.61, 0.74]
  ];
  for (const [sName, t0, t1] of stripeSpans) {
    const r0 = evalConeR(t0) + 0.007 * L.S;
    const r1 = evalConeR(t1) + 0.007 * L.S;
    const y0 = L.coneH * t0;
    const y1 = L.coneH * t1;
    const bandGeo = makeLatheProfile([
      [0, y0],
      [r0 - 0.003 * L.S, y0],
      [r0, y0 + 0.005 * L.S],
      [r1, y1 - 0.005 * L.S],
      [r1 - 0.003 * L.S, y1],
      [0, y1]
    ], 24, null, 32);
    const bandMesh = markNamedPart(makeMesh(sName, bandGeo, matReflective));
    bandMesh.position.set(0, L.coneBaseY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 5. Base Plinth Front & Rear Hazard Stencil Decals (4-View Detail)
  const matBaseStencil = makeCanvasDecal('mat_cone_base_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    const stripeW = 24;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('cone_front_stencil', baseLowerMesh, matBaseStencil, [0.24 * L.S, 0.036 * L.S], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });
  mountSurfaceDecal('cone_back_stencil', baseLowerMesh, matBaseStencil, [0.24 * L.S, 0.036 * L.S], {
    face: '-z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // 6. Optional Tactical Armor Package (Corner Clamps, Vertical Ribs, Side D-Rings, Front ID Plate)
  if (hasTacticalArmor) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * L.S, 0.022 * L.S, 0.088 * L.S, 0.006 * L.S, 1, 2.8));
    const clampBoltGeo = new THREE.CylinderGeometry(0.008 * L.S, 0.009 * L.S, 0.014 * L.S, 6);
    const clampOff = L.baseW * 0.5 - 0.048 * L.S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const clampPlate = makeMesh(`cone_clamp_${tag}`, clampGeo, matSteel);
        clampPlate.position.set(sx * clampOff, L.footH + L.baseLowerH + 0.004 * L.S, sz * clampOff);
        animGroup.add(clampPlate);

        const cBolt = makeMesh(`cone_clamp_bolt_${tag}`, clampBoltGeo, matBrass);
        cBolt.position.set(sx * clampOff, L.footH + L.baseLowerH + 0.016 * L.S, sz * clampOff);
        animGroup.add(cBolt);
      }
    }
    clampGeo.dispose();
    clampBoltGeo.dispose();

    const ribH = L.coneH * 0.30;
    const ribPts = [
      [0, 0],
      [0.052 * L.S, 0],
      [0.044 * L.S, ribH * 0.32],
      [0.014 * L.S, ribH],
      [0, ribH]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.022 * L.S, 0.004 * L.S, {
      axis: 'z', cornerRadius: 0.005 * L.S, bevelSegments: 1
    }));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const rib = markNamedPart(makeMesh(`cone_rib_${i + 1}`, ribGeo, matSteel));
      const rStart = L.rConeBot - 0.014 * L.S;
      rib.position.set(Math.cos(ang) * rStart, L.coneBaseY + 0.006 * L.S, Math.sin(ang) * rStart);
      rib.rotation.y = -ang;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.032 * L.S, 0.030 * L.S, 0.006 * L.S, 1, 2.8));
    const ringGeo = new THREE.TorusGeometry(0.020 * L.S, 0.0055 * L.S, 8, 14);
    const rWallAtLug = evalConeR(L.lugT);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lug = markNamedPart(makeMesh(`cone_lug_${side}`, lugGeo, matSteel));
      lug.position.set(sx * (rWallAtLug + 0.004 * L.S), L.lugY, 0);
      animGroup.add(lug);

      const ring = makeMesh(`cone_ring_${side}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(sx * (rWallAtLug + 0.024 * L.S), L.lugY - 0.006 * L.S, 0);
      animGroup.add(ring);
    }
    lugGeo.dispose();
    ringGeo.dispose();

    const plateT = 0.21;
    const plateY = L.coneBaseY + L.coneH * plateT;
    const plateZ = evalConeR(plateT) + 0.008 * L.S;
    const coneSlopeAng = Math.atan2(L.rConeBot - L.rConeTop, L.coneH);
    const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * L.S, 0.072 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.8));
    const idPlateMesh = markNamedPart(makeMesh('cone_id_plate', idPlateGeo, matSteel));
    idPlateMesh.position.set(0, plateY, plateZ);
    idPlateMesh.rotation.x = -coneSlopeAng;
    animGroup.add(idPlateMesh);
    idPlateGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_cone_id_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252B33';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(14, 14, w - 28, 28);
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TACTICAL OPS', w * 0.5, 29, w - 36);
      ctx2d.fillStyle = '#EEF4FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('SEC-04', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.20 });

    mountSurfaceDecal('cone_id_plate_decal', idPlateMesh, matPlateDecal, [0.098 * L.S, 0.058 * L.S], {
      face: '+z',
      surfaceOffset: 0.004 * L.S,
      parent: animGroup
    });
  }

  // 7. Optional Top Strobe Beacon + Rotating Emitter + Protective Roll Cage
  const beaconColliderTargets = [];
  if (hasStrobeBeacon) {
    const bCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeaconCollar, 0],
      [L.rBeaconCollar, L.beaconCollarH * 0.72],
      [L.rBeaconCollar - 0.006 * L.S, L.beaconCollarH],
      [0, L.beaconCollarH]
    ], 20, null, 28));
    const bCollarMesh = markNamedPart(makeMesh('beacon_base_collar', bCollarGeo, matSteel));
    bCollarMesh.position.set(0, L.beaconBaseY, 0);
    animGroup.add(bCollarMesh);
    beaconColliderTargets.push(bCollarMesh);
    bCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));

    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmitter, 0)));
    const emitterMesh = markNamedPart(makeMesh('beacon_emitter', emitterGeo, matBeaconCore, false));
    emitterMesh.scale.set(1.0, 1.45, 1.0);
    emitterMesh.position.set(0, L.beaconDomeH * 0.44, 0);
    corePivot.add(emitterMesh);
    emitterGeo.dispose();

    const domePts = [[0, 0], [L.rBeaconDome, 0], [L.rBeaconDome, L.beaconDomeH * 0.48]];
    const domeArcSegs = 6;
    for (let i = 1; i <= domeArcSegs; i++) {
      const a = (i / domeArcSegs) * (Math.PI * 0.5);
      domePts.push([
        Math.cos(a) * L.rBeaconDome,
        L.beaconDomeH * 0.48 + Math.sin(a) * (L.beaconDomeH * 0.52)
      ]);
    }
    const lensGeo = makeLatheProfile(domePts, 20, null, 40);
    const lensMesh = markNamedPart(makeMesh('beacon_lens', lensGeo, matLens, false));
    lensMesh.position.set(0, L.beaconY - 0.004 * L.S, 0);
    animGroup.add(lensMesh);
    beaconColliderTargets.push(lensMesh);
    lensGeo.dispose();

    const cageCapY = L.beaconY + L.beaconDomeH + 0.012 * L.S;
    const rCageCap = L.rBeaconDome * 0.86;
    const cageCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rCageCap, 0],
      [rCageCap, 0.010 * L.S],
      [rCageCap - 0.006 * L.S, 0.016 * L.S],
      [0, 0.016 * L.S]
    ], 16, null, 28));
    const cageCapMesh = markNamedPart(makeMesh('beacon_cage_cap', cageCapGeo, matSteel));
    cageCapMesh.position.set(0, cageCapY, 0);
    animGroup.add(cageCapMesh);
    beaconColliderTargets.push(cageCapMesh);
    cageCapGeo.dispose();

    const rCageBot = L.rBeaconCollar - 0.004 * L.S;
    const rCageTop = rCageCap - 0.004 * L.S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const pA = [Math.cos(ang) * rCageBot, L.beaconY - 0.004 * L.S, Math.sin(ang) * rCageBot];
      const pB = [Math.cos(ang) * rCageTop, cageCapY + 0.006 * L.S, Math.sin(ang) * rCageTop];
      makeStrutBetween(`beacon_cage_strut_${i + 1}`, pA, pB, 0.0048 * L.S, matSteel, {
        embed: 0.006 * L.S,
        radialSeg: 6,
        parent: animGroup
      });
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rLugAttachX, L.lugY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [-L.rLugAttachX, L.lugY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider([baseLowerMesh, baseUpperMesh], {
    name: 'col_cone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([coneBodyMesh, topRimMesh, ...beaconColliderTargets], {
    name: 'col_cone_shaft',
    type: 'capsule',
    parentNode: animGroup,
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}