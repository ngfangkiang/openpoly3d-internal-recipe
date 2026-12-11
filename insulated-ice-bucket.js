// Asset: insulated_ice_bucket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Double-walled insulated ice bucket with watertight hollow cavity, hinged domed lid,
// front thermal status badge, draped bail carry handle, interior ice cube bed, and side-holstered tongs.

export const meta = {
  id: 'insulated_ice_bucket',
  name: 'Insulated Ice Bucket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'interactive_prop'],
  sceneTags: ['camping', 'outdoor', 'ice_bucket', 'cooler', 'drinkware', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated ice cavity for chilled bottles, cans, or ice scoops',
    top_stack: 'Top center of closed lid for stacking cups, coasters, or barware props',
    slot_1: 'Side holster mount for ice tongs or outdoor bottle opener'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'alpine_sage', 'midnight_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.165,
      min: 0.13,
      max: 0.21,
      step: 0.01
    },
    hasIceAndTongs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Hero',
      values: { colorway: 'brushed_steel', accentColor: '', bucketRadius: 0.165, hasIceAndTongs: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Bucket',
      values: { colorway: 'alpine_sage', accentColor: '', bucketRadius: 0.135, hasIceAndTongs: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Copper Party Bucket',
      values: { colorway: 'midnight_copper', accentColor: '', bucketRadius: 0.205, hasIceAndTongs: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Chill Indicator Open',
      values: { colorway: 'midnight_copper', accentColor: '#00E5FF', bucketRadius: 0.175, hasIceAndTongs: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Alpine Empty Bucket',
      values: { colorway: 'alpine_sage', accentColor: '#FF9E2C', bucketRadius: 0.190, hasIceAndTongs: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_insulated_tumbler',
    'foldable_camp_cooler',
    'stainless_ice_tongs',
    'portable_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'alpine_sage', 'midnight_copper'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketRadius = clamp(options.bucketRadius, 0.13, 0.21, 0.165);
  const hasIceAndTongs = options.hasIceAndTongs !== undefined ? Boolean(options.hasIceAndTongs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketRadius, hasIceAndTongs, openAmount, nightMode, scale: scaleVal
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
    brushed_steel:   { body: '#C4CDD6', trim: '#DCE4EC', rubber: '#2F3640', liner: '#B6C2CE', led: '#00E5FF', bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.90 },
    alpine_sage:     { body: '#4A7C66', trim: '#D0D8E0', rubber: '#2C333B', liner: '#BCC7D2', led: '#56E39F', bodyRough: 0.46, bodyMetal: 0.16, bodyHdrMetal: 0.28 },
    midnight_copper: { body: '#2C3545', trim: '#D4945A', rubber: '#222730', liner: '#C2CCD6', led: '#FF9E2C', bodyRough: 0.42, bodyMetal: 0.28, bodyHdrMetal: 0.52 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rTop = bucketRadius * S;
  const rBody = rTop * 1.03;
  const rBase = rTop * 0.91;
  const rInner = rTop - 0.022 * S;
  const baseFootH = 0.024 * S;
  const bodyH = 0.315 * S;
  const innerFloorY = baseFootH + 0.036 * S;
  const cavityH = baseFootH + bodyH - innerFloorY;
  const lidH = 0.056 * S;
  const lidHingeY = baseFootH + bodyH;
  const lidHingeZ = -(rTop + 0.012 * S);
  const bailY = baseFootH + bodyH * 0.76;
  const rBail = rTop + 0.022 * S;
  const bailReach = rTop + 0.052 * S;
  const holsterAng = (116 * Math.PI) / 180;
  const holsterY = baseFootH + bodyH * 0.50;

  const L = strictLayout({
    S, rTop, rBody, rBase, rInner, baseFootH, bodyH, innerFloorY, cavityH,
    lidH, lidHingeY, lidHingeZ, bailY, rBail, bailReach, holsterAng, holsterY,
    hasIceAndTongs: hasIceAndTongs ? 1 : 0
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bucket_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_bucket_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_bucket_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matIce = makeMat('mat_ice_cube', 'glass_clear', {
    color: '#DFF5FF',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFrostBed = makeMat('mat_frost_bed', 'primary_surface', {
    color: '#CBEAF8',
    roughness: 0.32,
    metalness: 0.05
  });
  const matLed = makeMat('mat_chill_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bucket_body) {
      matByName.mat_bucket_body.color.set(p.body);
      setBasePbr(matByName.mat_bucket_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_rubber) matByName.mat_bucket_rubber.color.set(p.rubber);
    if (matByName.mat_bucket_liner) matByName.mat_bucket_liner.color.set(p.liner);
    if (matByName.mat_chill_led) {
      matByName.mat_chill_led.color.set(gHex);
      setDayEmissive(matByName.mat_chill_led, gHex, 0.20);
      setNightEmissive(matByName.mat_chill_led, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Double-Walled Hollow Barrel (Watertight Lathe Profile)
  const bodyGeo = makeLatheProfile([
    [0, L.baseFootH * 0.5],
    [L.rBase * 0.90, L.baseFootH * 0.5],
    [L.rBase, L.baseFootH + 0.012 * S],
    [L.rBody, L.baseFootH + L.bodyH * 0.52],
    [L.rTop, L.baseFootH + L.bodyH - 0.022 * S],
    [L.rTop + 0.005 * S, L.baseFootH + L.bodyH - 0.006 * S],
    [L.rTop + 0.002 * S, L.baseFootH + L.bodyH],
    [L.rInner + 0.004 * S, L.baseFootH + L.bodyH],
    [L.rInner, L.baseFootH + L.bodyH - 0.012 * S],
    [L.rInner * 0.97, L.innerFloorY + 0.018 * S],
    [L.rInner * 0.88, L.innerFloorY],
    [0, L.innerFloorY]
  ], radialSeg);
  const bodyMesh = markNamedPart(makeMesh('bucket_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Non-Slip Matte Rubber Base Ring
  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase + 0.009 * S, 0.006 * S],
    [L.rBase + 0.010 * S, L.baseFootH + 0.014 * S],
    [L.rBase + 0.002 * S, L.baseFootH + 0.022 * S],
    [L.rBase - 0.010 * S, L.baseFootH + 0.018 * S],
    [L.rBase - 0.012 * S, 0.006 * S],
    [0, 0.006 * S]
  ], radialSeg);
  const baseRing = markNamedPart(makeMesh('bucket_base_ring', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // 3. Upper Stainless Rim Collar & Lower Accent Band
  const rimCollarGeo = makeLatheProfile([
    [L.rInner + 0.003 * S, L.lidHingeY + 0.004 * S],
    [L.rTop + 0.010 * S, L.lidHingeY + 0.004 * S],
    [L.rTop + 0.012 * S, L.lidHingeY - 0.008 * S],
    [L.rTop + 0.010 * S, L.lidHingeY - 0.024 * S],
    [L.rTop - 0.002 * S, L.lidHingeY - 0.028 * S],
    [L.rTop - 0.002 * S, L.lidHingeY - 0.002 * S],
    [L.rInner + 0.003 * S, L.lidHingeY - 0.002 * S]
  ], radialSeg);
  const rimCollar = markNamedPart(makeMesh('bucket_rim_collar', rimCollarGeo, matTrim));
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const midBandY = L.baseFootH + L.bodyH * 0.24;
  const rMidBand = L.rBase + (L.rBody - L.rBase) * 0.56;
  const midBandGeo = makeLatheProfile([
    [rMidBand - 0.004 * S, midBandY - 0.012 * S],
    [rMidBand + 0.008 * S, midBandY - 0.008 * S],
    [rMidBand + 0.009 * S, midBandY + 0.008 * S],
    [rMidBand - 0.004 * S, midBandY + 0.012 * S]
  ], radialSeg);
  const midBand = markNamedPart(makeMesh('bucket_mid_band', midBandGeo, matTrim));
  animGroup.add(midBand);
  midBandGeo.dispose();

  // Inner thermal liner floor disc for clean metallic contrast inside cavity
  const linerDiscGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.003 * S],
    [L.rInner * 0.90, L.innerFloorY + 0.003 * S],
    [L.rInner * 0.94, L.innerFloorY + 0.016 * S],
    [L.rInner * 0.92, L.innerFloorY + 0.020 * S],
    [L.rInner * 0.88, L.innerFloorY + 0.007 * S],
    [0, L.innerFloorY + 0.007 * S]
  ], lodSeg(22, 14));
  const linerDisc = makeMesh('bucket_inner_liner', linerDiscGeo, matLiner);
  animGroup.add(linerDisc);
  linerDiscGeo.dispose();

  // 4. Front Thermal Escutcheon Plate, Chill LED & Canvas Decal
  const plateW = 0.118 * S;
  const plateH = 0.072 * S;
  const plateD = 0.022 * S;
  const plateY = L.baseFootH + L.bodyH * 0.56;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008 * S, 2, 2.4));
  const frontPlate = markNamedPart(makeMesh('bucket_front_plate', plateGeo, matTrim));
  frontPlate.position.set(0, plateY, L.rBody + 0.004 * S);
  animGroup.add(frontPlate);
  plateGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.008 * S, 0.004 * S, 1, 2.4));
  const chillLed = markNamedPart(makeMesh('bucket_chill_led', ledGeo, matLed, false));
  chillLed.position.set(0, plateY + plateH * 0.28, L.rBody + plateD * 0.5 + 0.005 * S);
  animGroup.add(chillLed);
  ledGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bucket_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BB8D3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    const cx = 44;
    const cy = h * 0.5;
    for (let a = 0; a < 3; a++) {
      const ang = (a * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - Math.cos(ang) * 20, cy - Math.sin(ang) * 20);
      ctx2d.lineTo(cx + Math.cos(ang) * 20, cy + Math.sin(ang) * 20);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ICE 0°C', 80, h * 0.42, w - 96);
    ctx2d.fillStyle = '#8FB2CC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('VACUUM SEAL', 80, h * 0.74, w - 96);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('bucket_front_decal', frontPlate, matBadgeDecal, [plateW * 0.82, plateH * 0.48], {
    face: '+z',
    offsetUV: [0, -plateH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Front Catch Plate, Rear Hinge Block & Side Bail Lugs
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const frontCatch = markNamedPart(makeMesh('bucket_front_catch', catchGeo, matTrim));
  frontCatch.position.set(0, L.lidHingeY - 0.022 * S, L.rTop + 0.010 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.026 * S, 0.007 * S, 1, 2.5));
  const rearHingeBlock = markNamedPart(makeMesh('bucket_rear_hinge_block', rearBlockGeo, matTrim));
  rearHingeBlock.position.set(0, L.lidHingeY - 0.016 * S, L.lidHingeZ + 0.004 * S);
  animGroup.add(rearHingeBlock);
  rearBlockGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.082 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('bucket_hinge_pin', pinGeo, matRubber);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.038 * S, 0.008 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`handle_lug_${tag}`, lugGeo, matTrim));
    lug.position.set(sx * (L.rTop + 0.006 * S), L.bailY, 0);
    animGroup.add(lug);

    for (const sz of [-1, 1]) {
      const rvt = makeMesh(`lug_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matRubber);
      rvt.position.set(sx * (L.rTop + 0.018 * S), L.bailY, sz * 0.011 * S);
      animGroup.add(rvt);
    }

    const catchRvt = makeMesh(`catch_rivet_${tag}`, rivetGeo, matRubber);
    catchRvt.position.set(sx * 0.018 * S, L.lidHingeY - 0.022 * S, L.rTop + 0.019 * S);
    animGroup.add(catchRvt);
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  // 6. Articulated Hinged Lid (Zeroed Rest Pose via makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidDomeGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rInner * 0.92, 0.006 * S],
    [L.rTop + 0.008 * S, 0.004 * S],
    [L.rTop + 0.011 * S, 0.016 * S],
    [L.rTop + 0.004 * S, 0.032 * S],
    [L.rTop * 0.84, L.lidH - 0.004 * S],
    [L.rTop * 0.68, L.lidH],
    [L.rTop * 0.56, L.lidH - 0.007 * S],
    [0, L.lidH - 0.007 * S]
  ], radialSeg);
  const lidDome = markNamedPart(makeMesh('bucket_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidTrimRingGeo = makeLatheProfile([
    [L.rTop * 0.68, L.lidH - 0.004 * S],
    [L.rTop * 0.74, L.lidH + 0.003 * S],
    [L.rTop * 0.64, L.lidH + 0.003 * S],
    [L.rTop * 0.60, L.lidH - 0.005 * S]
  ], radialSeg);
  const lidTrimRing = makeMesh('bucket_lid_trim_ring', lidTrimRingGeo, matTrim);
  lidTrimRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidTrimRing);
  lidTrimRingGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rInner - 0.014 * S, -0.014 * S],
    [L.rInner - 0.003 * S, -0.014 * S],
    [L.rInner - 0.002 * S, 0.006 * S],
    [L.rInner - 0.014 * S, 0.006 * S]
  ], lodSeg(24, 14));
  const lidGasket = markNamedPart(makeMesh('bucket_lid_gasket', gasketGeo, matRubber));
  lidGasket.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  const lidHandlePts = [
    [-0.052 * S, L.lidH - 0.010 * S, lidCenterZ],
    [-0.048 * S, L.lidH + 0.024 * S, lidCenterZ],
    [-0.022 * S, L.lidH + 0.036 * S, lidCenterZ],
    [0.022 * S, L.lidH + 0.036 * S, lidCenterZ],
    [0.048 * S, L.lidH + 0.024 * S, lidCenterZ],
    [0.052 * S, L.lidH - 0.010 * S, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.0075 * S, lodSeg(16, 10), 8, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('bucket_lid_handle', lidHandleGeo, matTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidGripGeo = makeTaperedTube([
    [-0.026 * S, L.lidH + 0.036 * S, lidCenterZ],
    [0, L.lidH + 0.037 * S, lidCenterZ],
    [0.026 * S, L.lidH + 0.036 * S, lidCenterZ]
  ], 0.0115 * S, 8, 8, { profile: 'round' });
  const lidGrip = makeMesh('bucket_lid_handle_grip', lidGripGeo, matRubber);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.020 * S, 0.042 * S, 0.005 * S, 1, 2.6));
  const lidHingeLeaf = makeMesh('bucket_lid_hinge_leaf', hingeLeafGeo, matTrim);
  lidHingeLeaf.position.set(0, 0.011 * S, 0.016 * S);
  lidOffset.add(lidHingeLeaf);
  hingeLeafGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const lidLatchTab = markNamedPart(makeMesh('bucket_lid_latch_tab', latchTabGeo, matRubber));
  lidLatchTab.position.set(0, 0.004 * S, lidCenterZ + L.rTop + 0.011 * S);
  lidOffset.add(lidLatchTab);
  latchTabGeo.dispose();

  // 7. Articulated Bail Carry Handle (Draped Forward for 100% Lid Sweep Clearance)
  const bailPivot = markNamedPart(mountPivotAtLocal('handle_bail_pivot', animGroup, [0, L.bailY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'handle_bail_offset', { rot: [1.36, 0, 0] });

  const bailPts = [];
  const bailSteps = 14;
  for (let i = 0; i <= bailSteps; i++) {
    const t = i / bailSteps;
    const ang = Math.PI * (1 - t);
    const bx = Math.cos(ang) * L.rBail;
    const by = Math.sin(ang) * L.bailReach;
    bailPts.push([bx, by, 0]);
  }
  const bailRodGeo = makeTaperedTube(bailPts, 0.0065 * S, lodSeg(22, 12), 8, { profile: 'round' });
  const bailRod = markNamedPart(makeMesh('bucket_bail_rod', bailRodGeo, matTrim));
  bailOffset.add(bailRod);
  bailRodGeo.dispose();

  const bailGripPts = [];
  for (let i = 4; i <= 10; i++) {
    bailGripPts.push(bailPts[i]);
  }
  const bailGripGeo = makeTaperedTube(bailGripPts, 0.0125 * S, lodSeg(12, 8), 10, { profile: 'round' });
  const bailGrip = markNamedPart(makeMesh('bucket_bail_grip', bailGripGeo, matRubber));
  bailOffset.add(bailGrip);
  bailGripGeo.dispose();

  // 8. Structure Knob: Interior Ice Cube Cluster + Side-Holstered Ice Tongs
  const holsterX = Math.sin(L.holsterAng) * (L.rBody + 0.010 * S);
  const holsterZ = Math.cos(L.holsterAng) * (L.rBody + 0.010 * S);

  if (hasIceAndTongs) {
    const frostBedGeo = makeSmoothBlob(L.rInner * 0.78, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11
    });
    const frostBed = markNamedPart(makeMesh('bucket_frost_bed', frostBedGeo, matFrostBed));
    frostBed.position.set(0, L.innerFloorY + L.cavityH * 0.46, 0);
    animGroup.add(frostBed);
    frostBedGeo.dispose();

    const cubeSize = Math.min(0.052 * S, L.rInner * 0.42);
    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cubeSize, cubeSize * 0.92, cubeSize, 0.008 * S, 1, 2.2)));
    const maxIceR = Math.max(0.02 * S, L.rInner - cubeSize * 0.85);
    const iceLayout = [
      [0.00, 0.74, 0.00],
      [0.58, 0.68, 0.12],
      [-0.56, 0.66, 0.22],
      [0.24, 0.65, -0.58],
      [-0.36, 0.64, -0.48],
      [0.44, 0.62, 0.46],
      [-0.12, 0.62, 0.56],
      [0.06, 0.76, -0.18]
    ];
    for (const [idx, [nx, ny, nz]] of iceLayout.entries()) {
      const cube = makeMesh(`ice_cube_${idx + 1}`, cubeGeo, matIce, false);
      cube.position.set(
        nx * maxIceR,
        L.innerFloorY + L.cavityH * ny,
        nz * maxIceR
      );
      cube.rotation.set(
        (rand() - 0.5) * 0.75,
        rand() * Math.PI * 2,
        (rand() - 0.5) * 0.75
      );
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    // Side Tong Holster Bracket
    const holsterGroup = new THREE.Group();
    holsterGroup.name = 'tong_holster_group';
    holsterGroup.position.set(holsterX, L.holsterY, holsterZ);
    holsterGroup.rotation.y = L.holsterAng;
    animGroup.add(holsterGroup);

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.030 * S, 0.006 * S, 1, 2.4));
    const holsterClip = markNamedPart(makeMesh('tong_holster_clip', clipGeo, matRubber));
    holsterClip.position.set(0, 0, -0.004 * S);
    holsterGroup.add(holsterClip);
    clipGeo.dispose();

    // Sculpted U-Shaped Stainless Ice Tongs seated cleanly in holster
    const tongPts = [
      [-0.015 * S, -0.088 * S, 0.014 * S],
      [-0.012 * S, 0.010 * S, 0.014 * S],
      [-0.009 * S, 0.072 * S, 0.014 * S],
      [0, 0.088 * S, 0.014 * S],
      [0.009 * S, 0.072 * S, 0.014 * S],
      [0.012 * S, 0.010 * S, 0.014 * S],
      [0.015 * S, -0.088 * S, 0.014 * S]
    ];
    const tongBodyGeo = makeTaperedTube(tongPts, 0.0045 * S, lodSeg(18, 10), 6, { profile: 'strap', aspect: 2.2 });
    const tongBody = markNamedPart(makeMesh('ice_tongs_body', tongBodyGeo, matTrim));
    holsterGroup.add(tongBody);
    tongBodyGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.2));
    for (const sx of [-1, 1]) {
      const claw = makeMesh(`ice_tongs_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matTrim);
      claw.position.set(sx * 0.015 * S, -0.096 * S, 0.014 * S);
      holsterGroup.add(claw);
    }
    clawGeo.dispose();
  }

  // 9. Standard Interactive Prop Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.cavityH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.042 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [holsterX, L.holsterY, holsterZ], [0, L.holsterAng, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_insulated_ice_bucket',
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