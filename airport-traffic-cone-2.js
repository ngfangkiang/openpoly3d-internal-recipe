// Asset: airport_traffic_cone | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Airport tarmac safety cone with weighted jet-blast rubber ballast, dual reflective collars,
// aviation apron ID stencils, barrier-tape eyelets, and optional solar LED strobe beacon.

export const meta = {
  id: 'airport_traffic_cone',
  name: 'Airport Traffic Cone',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'hazard_marker', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['airport', 'apron', 'tarmac', 'traffic_cone', 'aviation', 'safety', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex mount for warning beacons, barrier tape cartridges, or stacked cones',
    side_strap_l: 'Left collar eyelet for retractable tarmac hazard barrier tape or chain',
    side_strap_r: 'Right collar eyelet for retractable tarmac hazard barrier tape or chain'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tarmac_orange',
      options: ['tarmac_orange', 'runway_yellow', 'apron_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBallastRing: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tarmac Orange Beacon Cone',
      values: { colorway: 'tarmac_orange', accentColor: '', coneHeight: 0.78, hasStrobeBeacon: true, hasBallastRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apron Marker',
      values: { colorway: 'runway_yellow', accentColor: '', coneHeight: 0.55, hasStrobeBeacon: false, hasBallastRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Jet-Blast Cone',
      values: { colorway: 'tarmac_orange', accentColor: '', coneHeight: 1.05, hasStrobeBeacon: true, hasBallastRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Apron Strobe Cone',
      values: { colorway: 'apron_blue', accentColor: '#FF9E2C', coneHeight: 0.85, hasStrobeBeacon: true, hasBallastRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Runway Ballast Cone',
      values: { colorway: 'runway_yellow', accentColor: '#00E5FF', coneHeight: 0.90, hasStrobeBeacon: false, hasBallastRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_wheel_chock',
    'tarmac_barrier_stanchion',
    'runway_edge_light',
    'apron_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tarmac_orange', 'runway_yellow', 'apron_blue'], 'tarmac_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.55, 1.05, 0.78);
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const hasBallastRing = options.hasBallastRing !== undefined ? Boolean(options.hasBallastRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, hasStrobeBeacon, hasBallastRing, nightMode, scale: scaleVal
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
    tarmac_orange: { body: '#F25C19', reflective: '#F2F6FA', rubber: '#2B3038', ballast: '#21262D', metal: '#B8C4D0', hazard: '#F2B824', beacon: '#FF9E2C' },
    runway_yellow: { body: '#F2B824', reflective: '#F5F8FC', rubber: '#2D323B', ballast: '#22272F', metal: '#AEB9C6', hazard: '#2B3038', beacon: '#FF7A1A' },
    apron_blue:    { body: '#2F6FD6', reflective: '#EEF5FB', rubber: '#282E38', ballast: '#1F242C', metal: '#C0CCD8', hazard: '#F2B824', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tarmac_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const footH = 0.014 * S;
  const baseW = 0.44 * S;
  const baseH = 0.068 * S;
  const baseTopY = footH * 0.6 + baseH;
  const bodyH = coneHeight * S;
  const bodyBotY = baseTopY - 0.012 * S;
  const bodyTopY = bodyBotY + bodyH;
  const rBodyBot = 0.162 * S;
  const rBodyTop = 0.044 * S;
  const ballastH = 0.042 * S;
  const rBallastOuter = 0.212 * S;
  const rBallastInner = 0.146 * S;
  const collarY = bodyTopY - 0.052 * S;
  const rCollar = rBodyTop + (rBodyBot - rBodyTop) * (0.052 * S / bodyH) + 0.010 * S;
  const eyeletX = rCollar + 0.022 * S;
  const beaconBaseY = bodyTopY - 0.016 * S;
  const beaconH = 0.145 * S;
  const rBeaconBase = 0.056 * S;
  const rLens = 0.046 * S;
  const rCore = 0.024 * S;
  const topStackY = hasStrobeBeacon ? beaconBaseY + beaconH + 0.014 * S : bodyTopY;

  const L = strictLayout({
    S, footH, baseW, baseH, baseTopY, bodyH, bodyBotY, bodyTopY,
    rBodyBot, rBodyTop, ballastH, rBallastOuter, rBallastInner,
    collarY, rCollar, eyeletX, beaconBaseY, beaconH, rBeaconBase, rLens, rCore, topStackY
  });

  const matBody = makeMat('mat_cone_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matReflect = makeMat('mat_cone_reflective', 'secondary_trim', {
    color: pal.reflective,
    roughness: 0.18,
    metalness: 0.24,
    dayEmissive: pal.reflective,
    dayEmissiveIntensity: 0.02,
    nightEmissive: pal.reflective,
    nightEmissiveIntensity: 0.14
  });
  const matRubber = makeMat('mat_cone_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBallast = makeMat('mat_cone_ballast', 'secondary_trim', {
    color: pal.ballast,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cone_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matHazard = makeMat('mat_cone_hazard', 'cloth_accent', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.04
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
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
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tarmac_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cone_body) matByName.mat_cone_body.color.set(p.body);
    if (matByName.mat_cone_reflective) {
      matByName.mat_cone_reflective.color.set(p.reflective);
      setDayEmissive(matByName.mat_cone_reflective, p.reflective, 0.02);
      setNightEmissive(matByName.mat_cone_reflective, p.reflective, 0.14);
    }
    if (matByName.mat_cone_rubber) matByName.mat_cone_rubber.color.set(p.rubber);
    if (matByName.mat_cone_ballast) matByName.mat_cone_ballast.color.set(p.ballast);
    if (matByName.mat_cone_metal) matByName.mat_cone_metal.color.set(p.metal);
    if (matByName.mat_cone_hazard) matByName.mat_cone_hazard.color.set(p.hazard);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
  });

  const radialSeg = lodSeg(24, 14);
  const evalConeRadius = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.bodyBotY) / L.bodyH));
    return L.rBodyBot + (L.rBodyTop - L.rBodyBot) * t;
  };

  // Weighted vulcanized rubber plinth base + 4 drainage feet + 4 corner bumper ribs
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.020 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.93
  }));
  const plinthMesh = markNamedPart(makeMesh('cone_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH * 0.6 + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.008 * S, { segments: 1, smoothness: 2.4 });
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cone_foot_${tag}`, footGeo, matBallast);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseW * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`cone_base_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.36), L.baseTopY + 0.004 * S, sz * (L.baseW * 0.36));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.024 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  for (const [bName, bx, bz, ry] of [
    ['cone_bumper_l', L.baseW * 0.49, 0, Math.PI * 0.5],
    ['cone_bumper_r', -L.baseW * 0.49, 0, Math.PI * 0.5],
    ['cone_bumper_f', 0, L.baseW * 0.49, 0],
    ['cone_bumper_b', 0, -L.baseW * 0.49, 0]
  ]) {
    const bumper = makeMesh(bName, bumperGeo, matHazard);
    bumper.position.set(bx, L.footH * 0.6 + L.baseH * 0.28, bz);
    bumper.rotation.y = ry;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Front & rear aviation apron stencil decals on plinth faces
  const matApronDecal = makeCanvasDecal('mat_apron_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 12, h);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 12, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(36, 8, w - 72, h - 16);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(38, 10, w - 76, h - 20);
    ctx2d.fillStyle = '#F5F8FC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APRON 04', w * 0.5, h * 0.52, w - 92);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('cone_decal_front', plinthMesh, matApronDecal, [0.22 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.011 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('cone_decal_back', plinthMesh, matApronDecal, [0.22 * S, 0.036 * S], {
    face: '-z',
    offsetUV: [0, 0.011 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Base-to-cone reinforcement transition flange
  const baseCollarGeo = makeLatheProfile([
    [0, L.baseTopY - 0.010 * S],
    [L.rBodyBot + 0.022 * S, L.baseTopY - 0.010 * S],
    [L.rBodyBot + 0.022 * S, L.baseTopY + 0.014 * S],
    [L.rBodyBot + 0.008 * S, L.baseTopY + 0.028 * S],
    [0, L.baseTopY + 0.028 * S]
  ], radialSeg);
  const baseCollar = markNamedPart(makeMesh('cone_base_collar', baseCollarGeo, matRubber));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // Optional heavy jet-blast rubber ballast ring + 4 corner steel tie-down cleats
  if (hasBallastRing) {
    const ballastY0 = L.baseTopY - 0.006 * S;
    const ballastY1 = ballastY0 + L.ballastH;
    const ballastGeo = makeLatheProfile([
      [0, ballastY0],
      [L.rBallastOuter, ballastY0],
      [L.rBallastOuter, ballastY0 + L.ballastH * 0.62],
      [L.rBallastOuter - 0.018 * S, ballastY1],
      [L.rBallastInner, ballastY1],
      [0, ballastY1]
    ], radialSeg);
    const ballastMesh = markNamedPart(makeMesh('cone_ballast_ring', ballastGeo, matBallast));
    animGroup.add(ballastMesh);
    ballastGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.030 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci + 0.5) * Math.PI * 0.5;
      const dist = L.rBallastOuter - 0.006 * S;
      const cleat = makeMesh(`cone_ballast_cleat_${ci + 1}`, cleatGeo, matMetal);
      cleat.position.set(Math.cos(ang) * dist, ballastY0 + L.ballastH * 0.52, Math.sin(ang) * dist);
      cleat.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(cleat);
    }
    cleatGeo.dispose();
  }

  // Primary tapered vinyl PVC cone body (watertight with recessed top socket)
  const coneGeo = makeLatheProfile([
    [0, L.bodyBotY],
    [L.rBodyBot, L.bodyBotY],
    [evalConeRadius(L.bodyBotY + L.bodyH * 0.35) + 0.003 * S, L.bodyBotY + L.bodyH * 0.35],
    [evalConeRadius(L.bodyBotY + L.bodyH * 0.72) + 0.002 * S, L.bodyBotY + L.bodyH * 0.72],
    [L.rBodyTop + 0.004 * S, L.bodyTopY - 0.014 * S],
    [L.rBodyTop, L.bodyTopY],
    [L.rBodyTop * 0.64, L.bodyTopY],
    [L.rBodyTop * 0.58, L.bodyTopY - 0.028 * S],
    [0, L.bodyTopY - 0.028 * S]
  ], radialSeg);
  const coneMesh = markNamedPart(makeMesh('cone_body', coneGeo, matBody));
  animGroup.add(coneMesh);
  coneGeo.dispose();

  // 4 molded anti-stacking structural skirt ribs
  const ribH = L.bodyH * 0.24;
  const ribSlopeRad = Math.atan2(L.rBodyBot - L.rBodyTop, L.bodyH);
  const ribGeo = makeRoundedBox(0.018 * S, ribH, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.3 });
  for (let ri = 0; ri < 4; ri++) {
    const ang = ri * Math.PI * 0.5;
    const yMid = L.bodyBotY + ribH * 0.56;
    const rMid = evalConeRadius(yMid) + 0.002 * S;
    const rib = makeMesh(`cone_skirt_rib_${ri + 1}`, ribGeo, matBody);
    rib.position.set(Math.sin(ang) * rMid, yMid, Math.cos(ang) * rMid);
    rib.rotation.order = 'YXZ';
    rib.rotation.y = ang;
    rib.rotation.x = -ribSlopeRad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Dual high-visibility prismatic reflective sleeves (stepped +0.007*S proud to prevent Z-fighting)
  const sleeveSpecs = [
    ['cone_reflect_lower', 0.34, 0.50],
    ['cone_reflect_upper', 0.60, 0.78]
  ];
  for (const [sName, t0, t1] of sleeveSpecs) {
    const y0 = L.bodyBotY + L.bodyH * t0;
    const y1 = L.bodyBotY + L.bodyH * t1;
    const r0 = evalConeRadius(y0) + 0.007 * S;
    const r1 = evalConeRadius(y1) + 0.007 * S;
    const sleeveGeo = makeLatheProfile([
      [0, y0],
      [r0 - 0.004 * S, y0],
      [r0, y0 + 0.004 * S],
      [r1, y1 - 0.004 * S],
      [r1 - 0.004 * S, y1],
      [0, y1]
    ], radialSeg);
    const sleeve = markNamedPart(makeMesh(sName, sleeveGeo, matReflect));
    animGroup.add(sleeve);
    sleeveGeo.dispose();
  }

  // Top grab collar + twin barrier-tape eyelets
  const topCollarGeo = makeLatheProfile([
    [0, L.collarY - 0.016 * S],
    [L.rCollar, L.collarY - 0.016 * S],
    [L.rCollar + 0.004 * S, L.collarY],
    [L.rCollar - 0.002 * S, L.collarY + 0.016 * S],
    [0, L.collarY + 0.016 * S]
  ], radialSeg);
  const topCollar = markNamedPart(makeMesh('cone_top_collar', topCollarGeo, matRubber));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.0065 * S, 8, 14);
  for (const [eName, sx] of [['cone_eyelet_l', 1], ['cone_eyelet_r', -1]]) {
    const eyelet = makeMesh(eName, eyeletGeo, matMetal);
    eyelet.position.set(sx * (L.rCollar + 0.010 * S), L.collarY, 0);
    animGroup.add(eyelet);
  }
  eyeletGeo.dispose();

  // Optional aviation solar LED strobe beacon with protective stainless cage
  if (hasStrobeBeacon) {
    const bY0 = L.beaconBaseY;
    const bHousingTop = bY0 + 0.044 * S;
    const bLensTop = bHousingTop + 0.088 * S;
    const bCapTop = bLensTop + 0.018 * S;

    const beaconBaseGeo = makeLatheProfile([
      [0, bY0 - 0.012 * S],
      [L.rBodyTop * 0.72, bY0 - 0.012 * S],
      [L.rBeaconBase, bY0 + 0.010 * S],
      [L.rBeaconBase, bHousingTop - 0.006 * S],
      [L.rBeaconBase - 0.006 * S, bHousingTop],
      [0, bHousingTop]
    ], radialSeg);
    const beaconBase = markNamedPart(makeMesh('beacon_base_collar', beaconBaseGeo, matRubber));
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const solarRingGeo = makeLatheProfile([
      [0, bHousingTop - 0.002 * S],
      [L.rBeaconBase - 0.007 * S, bHousingTop - 0.002 * S],
      [L.rBeaconBase - 0.009 * S, bHousingTop + 0.008 * S],
      [0, bHousingTop + 0.008 * S]
    ], radialSeg);
    const solarRing = makeMesh('beacon_solar_ring', solarRingGeo, matMetal);
    animGroup.add(solarRing);
    solarRingGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rCore * 0.85, L.rCore, 0.062 * S, 8)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, bHousingTop + 0.040 * S, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, bHousingTop + 0.004 * S],
      [L.rLens, bHousingTop + 0.004 * S],
      [L.rLens, bLensTop - 0.018 * S],
      [L.rLens * 0.76, bLensTop],
      [0, bLensTop]
    ], radialSeg);
    const beaconLens = markNamedPart(makeMesh('beacon_lens_dome', lensGeo, matBeaconGlass, false));
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, bLensTop - 0.006 * S],
      [L.rLens * 0.86, bLensTop - 0.006 * S],
      [L.rLens * 0.90, bLensTop + 0.006 * S],
      [L.rLens * 0.56, bCapTop],
      [0, bCapTop]
    ], radialSeg);
    const beaconCap = markNamedPart(makeMesh('beacon_top_cap', capGeo, matMetal));
    animGroup.add(beaconCap);
    capGeo.dispose();

    for (let gi = 0; gi < 3; gi++) {
      const ang = gi * ((Math.PI * 2) / 3) + Math.PI / 6;
      const rBotGuard = L.rBeaconBase - 0.005 * S;
      const rTopGuard = L.rLens * 0.82;
      makeStrutBetween(
        `beacon_guard_${gi + 1}`,
        [Math.cos(ang) * rBotGuard, bHousingTop - 0.006 * S, Math.sin(ang) * rBotGuard],
        [Math.cos(ang) * rTopGuard, bLensTop + 0.006 * S, Math.sin(ang) * rTopGuard],
        0.0045 * S,
        matMetal,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('side_strap_l', animGroup, [L.eyeletX, L.collarY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('side_strap_r', animGroup, [-L.eyeletX, L.collarY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_cone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_cone_body',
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