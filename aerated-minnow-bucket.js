// Asset: aerated_minnow_bucket | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Aerated insulated live-bait minnow bucket with hinged flip-top viewing lid,
// clip-on battery aerator pump, silicone air line, pivoting bail handle, and live minnow chamber.

export const meta = {
  id: 'aerated_minnow_bucket',
  name: 'Aerated Minnow Bucket',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'bucket', 'minnow', 'bait', 'aerator', 'cozy', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside aerated live-bait chamber for minnows, bait scoop net, or water VFX',
    top_stack: 'Top center of flip-top lid for stacking tackle boxes, bobbers, or small props',
    slot_1: 'Side rim clip anchor for attaching a bait dip net or fishing pliers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_angler',
      options: ['classic_angler', 'lake_teal', 'vintage_galvanized']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasLiveMinnows: {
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
      label: 'Classic Angler Bucket',
      values: { colorway: 'classic_angler', accentColor: '', bucketHeight: 0.38, hasLiveMinnows: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bait Pail',
      values: { colorway: 'lake_teal', accentColor: '', bucketHeight: 0.30, hasLiveMinnows: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Live-Well',
      values: { colorway: 'classic_angler', accentColor: '', bucketHeight: 0.48, hasLiveMinnows: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pier Aerator Active',
      values: { colorway: 'lake_teal', accentColor: '#00E5FF', bucketHeight: 0.40, hasLiveMinnows: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Galvanized Heritage Pail',
      values: { colorway: 'vintage_galvanized', accentColor: '#FF9E2C', bucketHeight: 0.44, hasLiveMinnows: false, openAmount: 0.4, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'tackle_box_organizer',
    'cork_fishing_bobber',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_angler', 'lake_teal', 'vintage_galvanized'], 'classic_angler');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.30, 0.48, 0.38);
  const hasLiveMinnows = options.hasLiveMinnows !== undefined ? Boolean(options.hasLiveMinnows) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasLiveMinnows, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_angler: {
      body: '#F2ECE1',
      lid: '#E8A825',
      trim: '#2A4D69',
      rubber: '#343A42',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      water: '#3FA7B8',
      minnow: '#8FB8CC',
      net: '#4E8C62',
      led: '#2EE6A8',
      badgeBg: '#233D52'
    },
    lake_teal: {
      body: '#2F7D85',
      lid: '#F4EFE4',
      trim: '#E06D3B',
      rubber: '#2B3138',
      steel: '#BCC7D2',
      brass: '#D9A74A',
      water: '#4BC2CF',
      minnow: '#A6CBE0',
      net: '#D6B87A',
      led: '#00E5FF',
      badgeBg: '#1E4F56'
    },
    vintage_galvanized: {
      body: '#9DA7B2',
      lid: '#C9463D',
      trim: '#3E4652',
      rubber: '#2E333B',
      steel: '#C4CFD9',
      brass: '#CFA049',
      water: '#3C8FA3',
      minnow: '#98B4C4',
      net: '#6B7D5C',
      led: '#FF9E2C',
      badgeBg: '#3A3F47'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_angler;
  const ledHex = resolveHex(accentColor, pal.led);
  const isMetalBody = colorway === 'vintage_galvanized';

  const S = scaleVal;
  const bucketH = bucketHeight * S;
  const rBot = 0.132 * S;
  const rTop = 0.168 * S;
  const rLip = rTop + 0.015 * S;
  const wallT = 0.016 * S;
  const rInnerBot = rBot - wallT;
  const rInnerTop = rTop - wallT;
  const innerFloorY = 0.032 * S;
  const waterY = bucketH * 0.68;
  const lidH = 0.044 * S;
  const lidDomeH = 0.024 * S;
  const lidHingeY = bucketH - 0.004 * S;
  const lidHingeZ = -(rTop + 0.006 * S);
  const bailY = bucketH - 0.038 * S;
  const aeratorW = 0.068 * S;
  const aeratorH = 0.118 * S;
  const aeratorD = 0.088 * S;
  const aeratorY = bucketH * 0.64;
  const aeratorX = rTop + aeratorW * 0.5 + 0.014 * S;

  const L = strictLayout({
    S, bucketH, rBot, rTop, rLip, wallT, rInnerBot, rInnerTop,
    innerFloorY, waterY, lidH, lidDomeH, lidHingeY, lidHingeZ,
    bailY, aeratorW, aeratorH, aeratorD, aeratorY, aeratorX,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body,
    roughness: isMetalBody ? 0.34 : 0.44,
    metalness: isMetalBody ? 0.48 : 0.04,
    hdrMetalness: isMetalBody ? 0.78 : 0.08,
    weathering: 'subtle'
  });
  const matLid = makeMat('mat_bucket_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.38,
    metalness: 0.05
  });
  const matTrim = makeMat('mat_bucket_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.08
  });
  const matRubber = makeMat('mat_bucket_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_bucket_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bucket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_bucket_water', 'primary_surface', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.32 : 0.04,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.04,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.32
  });
  const matGlass = makeMat('mat_bucket_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matHose = makeMat('mat_bucket_hose', 'secondary_trim', {
    color: '#D8E8EE',
    roughness: 0.28,
    metalness: 0.04
  });
  const matStone = makeMat('mat_air_stone', 'stone_mineral', {
    color: '#6E8CA0',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matMinnow = makeMat('mat_minnow_body', 'organic_skin', {
    color: pal.minnow,
    roughness: 0.26,
    metalness: 0.34,
    microTexture: true,
    microKind: 'scales'
  });
  const matBubble = makeMat('mat_water_bubble', 'glass_clear', {
    color: '#EEF9FF',
    roughness: 0.10,
    metalness: 0.14
  });
  const matNet = makeMat('mat_dip_net', 'cloth_accent', {
    color: pal.net,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matLed = makeMat('mat_aerator_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_angler;
    const gHex = rHex(applied.accentColor, p.led);
    const metalNow = applied.colorway === 'vintage_galvanized';
    if (matByName.mat_bucket_body) {
      matByName.mat_bucket_body.color.set(p.body);
      setBasePbr(matByName.mat_bucket_body, {
        roughness: metalNow ? 0.34 : 0.44,
        metalness: metalNow ? 0.48 : 0.04,
        hdrMetalness: metalNow ? 0.78 : 0.08
      });
    }
    if (matByName.mat_bucket_lid) matByName.mat_bucket_lid.color.set(p.lid);
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_rubber) matByName.mat_bucket_rubber.color.set(p.rubber);
    if (matByName.mat_bucket_steel) matByName.mat_bucket_steel.color.set(p.steel);
    if (matByName.mat_bucket_brass) matByName.mat_bucket_brass.color.set(p.brass);
    if (matByName.mat_minnow_body) matByName.mat_minnow_body.color.set(p.minnow);
    if (matByName.mat_dip_net) matByName.mat_dip_net.color.set(p.net);
    if (matByName.mat_bucket_water) {
      matByName.mat_bucket_water.color.set(p.water);
      setDayEmissive(matByName.mat_bucket_water, p.water, 0.04);
      setNightEmissive(matByName.mat_bucket_water, gHex, 0.32);
    }
    if (matByName.mat_aerator_led) {
      matByName.mat_aerator_led.color.set(gHex);
      setDayEmissive(matByName.mat_aerator_led, gHex, 0.22);
      setNightEmissive(matByName.mat_aerator_led, gHex, 1.45);
    }
  });

  // 1. Hollow double-walled insulated bucket shell (watertight lathe profile)
  const latheSeg = lodSeg(28, 18);
  const rMidLow = L.rBot + (L.rTop - L.rBot) * 0.32;
  const rMidHigh = L.rBot + (L.rTop - L.rBot) * 0.78;
  const bucketProfile = [
    [0, 0.008 * S],
    [L.rBot - 0.012 * S, 0.008 * S],
    [L.rBot, 0.016 * S],
    [rMidLow, L.bucketH * 0.32],
    [rMidHigh, L.bucketH * 0.78],
    [L.rTop, L.bucketH - 0.022 * S],
    [L.rLip, L.bucketH - 0.014 * S],
    [L.rLip, L.bucketH - 0.002 * S],
    [L.rTop - 0.002 * S, L.bucketH],
    [L.rInnerTop, L.bucketH - 0.004 * S],
    [L.rInnerTop - 0.004 * S, L.bucketH * 0.78],
    [L.rInnerBot, L.innerFloorY + 0.010 * S],
    [L.rInnerBot - 0.012 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bucketGeo = makeLatheProfile(bucketProfile, latheSeg);
  const bucketMesh = markNamedPart(makeMesh('bucket_shell', bucketGeo, matBody));
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  // Non-slip rubber base bumper ring (sits flat at y = 0)
  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBot + 0.006 * S, 0],
    [L.rBot + 0.009 * S, 0.009 * S],
    [L.rBot + 0.007 * S, 0.026 * S],
    [L.rBot - 0.002 * S, 0.028 * S],
    [L.rBot - 0.014 * S, 0.012 * S],
    [0, 0.012 * S]
  ], latheSeg);
  const baseRing = markNamedPart(makeMesh('bucket_base_bumper', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Upper & lower reinforcing collar ribs
  const rCollarU = L.rBot + (L.rTop - L.rBot) * 0.84;
  const collarUpperGeo = new THREE.TorusGeometry(rCollarU + 0.005 * S, 0.008 * S, 8, latheSeg);
  const collarUpper = makeMesh('bucket_collar_upper', collarUpperGeo, matTrim);
  collarUpper.rotation.x = Math.PI * 0.5;
  collarUpper.position.set(0, L.bucketH * 0.84, 0);
  animGroup.add(collarUpper);
  collarUpperGeo.dispose();

  const rCollarL = L.rBot + (L.rTop - L.rBot) * 0.26;
  const collarLowerGeo = new THREE.TorusGeometry(rCollarL + 0.004 * S, 0.007 * S, 8, latheSeg);
  const collarLower = makeMesh('bucket_collar_lower', collarLowerGeo, matTrim);
  collarLower.rotation.x = Math.PI * 0.5;
  collarLower.position.set(0, L.bucketH * 0.26, 0);
  animGroup.add(collarLower);
  collarLowerGeo.dispose();

  // Front branded live-bait badge decal
  const matBadgeDecal = makeCanvasDecal('mat_bucket_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE BAIT', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#7CE0F4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('O2 AERATED', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('bucket_front_badge', bucketMesh, matBadgeDecal, [0.145 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Front rim latch catch & rear hinge base + pour grip (back_34 detail)
  const frontCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.020 * S, 0.005 * S, 2, L.smoothness));
  const frontCatch = makeMesh('bucket_front_catch', frontCatchGeo, matTrim);
  frontCatch.position.set(0, L.bucketH - 0.024 * S, L.rTop + 0.010 * S);
  animGroup.add(frontCatch);
  frontCatchGeo.dispose();

  const rearHingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, L.smoothness));
  const rearHingeBlock = markNamedPart(makeMesh('rear_hinge_block', rearHingeBlockGeo, matTrim));
  rearHingeBlock.position.set(0, L.bucketH - 0.016 * S, -(L.rTop + 0.004 * S));
  animGroup.add(rearHingeBlock);
  rearHingeBlockGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.098 * S, 8);
  const hingePin = makeMesh('rear_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Rear drain plug + pour grab lug
  const drainPlugGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.012 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const drainPlug = makeMesh('rear_drain_plug', drainPlugGeo, matRubber);
  drainPlug.rotation.x = -Math.PI * 0.5;
  drainPlug.position.set(0, 0.056 * S, -(L.rBot + 0.006 * S));
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  const rearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, L.smoothness));
  const rearLug = makeMesh('rear_pour_lug', rearLugGeo, matRubber);
  rearLug.position.set(0, 0.095 * S, -(L.rBot + 0.016 * S));
  animGroup.add(rearLug);
  rearLugGeo.dispose();

  // 2. Bail handle ears & articulated wire bail handle (tilted forward to clear lid sweep)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.034 * S, 0.006 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ear = makeMesh(`bail_ear_${sideTag}`, earGeo, matTrim);
    ear.position.set(sx * (L.rTop + 0.008 * S), L.bailY, 0);
    animGroup.add(ear);

    const earRivet = makeMesh(`bail_ear_rivet_${sideTag}`, rivetGeo, matBrass);
    earRivet.position.set(sx * (L.rTop + 0.019 * S), L.bailY, 0);
    animGroup.add(earRivet);
  }
  earGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bailY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.58, 0, 0] });

  const bailSpanX = L.rTop + 0.018 * S;
  const bailArchH = L.rTop + 0.068 * S;
  const bailPts = [];
  const bailSteps = 14;
  for (let i = 0; i <= bailSteps; i++) {
    const a = Math.PI * (i / bailSteps);
    bailPts.push([Math.cos(a) * bailSpanX, Math.sin(a) * bailArchH, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, lodSeg(22, 14), 8, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('bail_wire', bailGeo, matSteel));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.012 * S, -0.054 * S],
    [0.016 * S, -0.042 * S],
    [0.014 * S, -0.022 * S],
    [0.017 * S, 0],
    [0.014 * S, 0.022 * S],
    [0.016 * S, 0.042 * S],
    [0.012 * S, 0.054 * S],
    [0, 0.056 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('bail_rubber_grip', gripGeo, matRubber));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, bailArchH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 3. Clip-on battery aerator pump assembly (right side +X, macro asymmetry)
  const aeratorGroup = makeGroup('aerator_assembly');
  animGroup.add(aeratorGroup);

  const pumpGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.aeratorW, L.aeratorH, L.aeratorD, 0.010 * S, 0.010 * S, 0.006 * S, { upAxis: '+x' }
  ));
  const pumpBody = markNamedPart(makeMesh('aerator_pump_body', pumpGeo, matLid));
  pumpBody.position.set(L.aeratorX, L.aeratorY, 0);
  aeratorGroup.add(pumpBody);
  pumpGeo.dispose();

  const pumpBumperGeo = makeRoundedBox(L.aeratorW * 0.72, L.aeratorH + 0.010 * S, L.aeratorD + 0.010 * S, 0.010 * S, 2, L.smoothness);
  const pumpBumper = makeMesh('aerator_rubber_bumper', pumpBumperGeo, matRubber);
  pumpBumper.position.set(L.aeratorX - 0.008 * S, L.aeratorY, 0);
  aeratorGroup.add(pumpBumper);
  pumpBumperGeo.dispose();

  // Aerator rocker switch & glowing O2 status LED
  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.018 * S, 0.003 * S, 1, 2.6));
  const switchMesh = makeMesh('aerator_power_switch', switchGeo, matTrim);
  switchMesh.position.set(L.aeratorX + L.aeratorW * 0.5 - 0.004 * S, L.aeratorY + 0.018 * S, 0.016 * S);
  aeratorGroup.add(switchMesh);
  switchGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.010 * S, 10);
  const ledBezel = makeMesh('aerator_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.z = -Math.PI * 0.5;
  ledBezel.position.set(L.aeratorX + L.aeratorW * 0.5 - 0.004 * S, L.aeratorY + 0.018 * S, -0.016 * S);
  aeratorGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('aerator_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(L.aeratorX + L.aeratorW * 0.5 + 0.001 * S, L.aeratorY + 0.018 * S, -0.016 * S);
  aeratorGroup.add(ledLens);
  ledLensGeo.dispose();

  // Aerator vent louver ribs on lower half of pump face
  const louverGeo = makeRoundedBox(0.008 * S, 0.005 * S, L.aeratorD * 0.56, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`aerator_vent_${i + 1}`, louverGeo, matRubber);
    lv.position.set(L.aeratorX + L.aeratorW * 0.5 - 0.004 * S, L.aeratorY - 0.016 * S - i * 0.011 * S, 0);
    aeratorGroup.add(lv);
  }
  louverGeo.dispose();

  // Stainless rim hook clip bridging aerator solidly over bucket rim
  const clipPts = [
    [L.aeratorX - L.aeratorW * 0.35, L.aeratorY - 0.012 * S, 0],
    [L.aeratorX - L.aeratorW * 0.48, L.bucketH - 0.018 * S, 0],
    [L.rLip + 0.006 * S, L.bucketH + 0.002 * S, 0],
    [L.rInnerTop + 0.002 * S, L.bucketH - 0.006 * S, 0],
    [L.rInnerTop - 0.002 * S, L.bucketH - 0.044 * S, 0]
  ];
  const clipGeo = makeTaperedTube(clipPts, 0.008 * S, 14, 6, { profile: 'strap', aspect: 2.6, normalHint: [0, 0, 1] });
  const clipMesh = markNamedPart(makeMesh('aerator_rim_clip', clipGeo, matSteel));
  aeratorGroup.add(clipMesh);
  clipGeo.dispose();

  // Brass hose barb & rubber rim grommet + flexible silicone air line into water
  const barbGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.008 * S],
    [0.007 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 10);
  const barbMesh = makeMesh('aerator_hose_barb', barbGeo, matBrass);
  barbMesh.position.set(L.aeratorX, L.aeratorY + L.aeratorH * 0.5 - 0.004 * S, 0.014 * S);
  aeratorGroup.add(barbMesh);
  barbGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.011 * S, 0.0045 * S, 8, 12);
  const grommetMesh = makeMesh('hose_rim_grommet', grommetGeo, matRubber);
  grommetMesh.rotation.y = Math.PI * 0.5;
  grommetMesh.position.set(L.rTop + 0.004 * S, L.bucketH - 0.042 * S, 0.036 * S);
  aeratorGroup.add(grommetMesh);
  grommetGeo.dispose();

  const hosePts = [
    [L.aeratorX, L.aeratorY + L.aeratorH * 0.5 + 0.014 * S, 0.014 * S],
    [L.aeratorX + 0.004 * S, L.bucketH - 0.012 * S, 0.028 * S],
    [L.rTop + 0.018 * S, L.bucketH - 0.036 * S, 0.038 * S],
    [L.rInnerTop - 0.006 * S, L.bucketH - 0.048 * S, 0.036 * S],
    [L.rInnerBot - 0.014 * S, L.waterY, 0.028 * S],
    [L.rInnerBot * 0.42, L.innerFloorY + 0.018 * S, 0.014 * S]
  ];
  const hoseGeo = makeTaperedTube(hosePts, 0.0055 * S, lodSeg(22, 14), 8, { profile: 'round' });
  const hoseMesh = markNamedPart(makeMesh('aerator_air_hose', hoseGeo, matHose));
  aeratorGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 4. Interior water chamber, porous ceramic air-stone, and optional live minnows + dip net
  const rWater = L.rInnerBot + (L.rInnerTop - L.rInnerBot) * (L.waterY / L.bucketH) - 0.004 * S;
  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.016 * S],
    [rWater, L.waterY - 0.016 * S],
    [rWater, L.waterY],
    [rWater * 0.5, L.waterY + 0.002 * S],
    [0, L.waterY]
  ], latheSeg);
  const waterMesh = markNamedPart(makeMesh('bucket_water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const airStoneGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.020 * S, 0.012 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 12);
  const airStone = makeMesh('ceramic_air_stone', airStoneGeo, matStone);
  airStone.position.set(L.rInnerBot * 0.36, L.innerFloorY, 0.012 * S);
  animGroup.add(airStone);
  airStoneGeo.dispose();

  if (hasLiveMinnows) {
    // Rising aerated bubble cluster on water surface above air-stone
    const bubbleSpecs = [
      [0.044, 0.012, 0.013],
      [0.028, 0.024, 0.009],
      [0.056, -0.006, 0.010],
      [0.036, -0.012, 0.0075],
      [0.016, 0.008, 0.0085]
    ];
    for (let bi = 0; bi < bubbleSpecs.length; bi++) {
      const [bx, bz, br] = bubbleSpecs[bi];
      const bGeo = new THREE.SphereGeometry(br * S, 10, 8);
      const bMesh = makeMesh(`water_bubble_${bi + 1}`, bGeo, matBubble, false);
      bMesh.position.set(bx * S, L.waterY + br * 0.45 * S, bz * S);
      animGroup.add(bMesh);
      bGeo.dispose();
    }

    // 3 stylized swimming minnows peeking at the water meniscus
    const minnowBodyGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.004 * S, -0.028 * S],
      [0.011 * S, -0.008 * S],
      [0.013 * S, 0.010 * S],
      [0.009 * S, 0.026 * S],
      [0, 0.034 * S]
    ], 10, [0.68, 1.0, 1.0]);
    const tailFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.016 * S, 0.014 * S], [-0.011 * S, 0], [-0.016 * S, -0.014 * S]],
      0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
    );
    const minnowPlacements = [
      [-0.042, 0.032, 0.55],
      [-0.012, -0.052, 2.35],
      [-0.054, -0.024, -1.15]
    ];
    for (let mi = 0; mi < minnowPlacements.length; mi++) {
      const [mx, mz, myaw] = minnowPlacements[mi];
      const mGrp = makeGroup(`live_minnow_${mi + 1}`);
      mGrp.position.set(mx * S, L.waterY + 0.002 * S, mz * S);
      mGrp.rotation.y = myaw;

      const mBody = makeMesh(`minnow_body_${mi + 1}`, minnowBodyGeo, matMinnow, false);
      mBody.rotation.x = Math.PI * 0.5;
      mGrp.add(mBody);

      const mTail = makeMesh(`minnow_tail_${mi + 1}`, tailFinGeo, matTrim, false);
      mTail.rotation.y = Math.PI * 0.5;
      mTail.position.set(0, 0, -0.034 * S);
      mGrp.add(mTail);

      animGroup.add(mGrp);
    }
    minnowBodyGeo.dispose();
    tailFinGeo.dispose();

    // Side-clipped mini bait dip net on -X side (structural silhouette accent)
    const netGroup = makeGroup('bait_dip_net');
    const netX = -(L.rTop + 0.018 * S);
    const netClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.034 * S, 0.026 * S, 0.005 * S, 2, L.smoothness));
    const netClip = makeMesh('dip_net_clip', netClipGeo, matTrim);
    netClip.position.set(netX + 0.008 * S, L.bucketH * 0.72, -0.024 * S);
    netGroup.add(netClip);
    netClipGeo.dispose();

    const netHandleGeo = makeLatheProfile([
      [0, 0],
      [0.008 * S, 0.004 * S],
      [0.009 * S, 0.145 * S],
      [0.006 * S, 0.155 * S],
      [0, 0.158 * S]
    ], 10);
    const netHandle = markNamedPart(makeMesh('dip_net_handle', netHandleGeo, matRubber));
    netHandle.position.set(netX - 0.004 * S, L.bucketH * 0.24, -0.024 * S);
    netGroup.add(netHandle);
    netHandleGeo.dispose();

    const netHoopGeo = new THREE.TorusGeometry(0.044 * S, 0.0045 * S, 8, 16);
    const netHoop = makeMesh('dip_net_hoop', netHoopGeo, matSteel);
    netHoop.rotation.y = Math.PI * 0.5;
    netHoop.position.set(netX - 0.006 * S, L.bucketH * 0.24 + 0.198 * S, -0.024 * S);
    netGroup.add(netHoop);
    netHoopGeo.dispose();

    const netBagGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.024 * S, -0.022 * S],
      [0.038 * S, -0.008 * S],
      [0.042 * S, 0],
      [0, 0]
    ], 14);
    const netBag = makeMesh('dip_net_bag', netBagGeo, matNet);
    netBag.rotation.z = Math.PI * 0.5;
    netBag.position.set(netX - 0.008 * S, L.bucketH * 0.24 + 0.198 * S, -0.024 * S);
    netGroup.add(netBag);
    netBagGeo.dispose();

    animGroup.add(netGroup);
  }

  // 5. Hinged flip-top bait lid (Zeroed Rest Pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLidOuter = L.rLip + 0.004 * S;
  const rHatch = L.rTop * 0.54;
  const lidProfile = [
    [0, L.lidH - 0.010 * S],
    [rHatch - 0.008 * S, L.lidH - 0.010 * S],
    [rHatch, L.lidH + 0.004 * S],
    [rLidOuter - 0.018 * S, L.lidH],
    [rLidOuter, L.lidH - 0.012 * S],
    [rLidOuter, -0.008 * S],
    [L.rTop + 0.003 * S, -0.008 * S],
    [L.rTop + 0.003 * S, 0.008 * S],
    [L.rInnerTop - 0.004 * S, 0.012 * S],
    [0, 0.012 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, latheSeg);
  const lidMesh = markNamedPart(makeMesh('bucket_lid_shell', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rear hinge knuckles bridging lid cleanly onto hinge pin
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matLid);
    kn.position.set(sx * 0.028 * S, 0.004 * S, 0.012 * S);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  // Top-down hero detail: circular viewing hatch bezel, clear dome, bolts, and front thumb latch
  const bezelGeo = new THREE.TorusGeometry(rHatch + 0.004 * S, 0.010 * S, 8, lodSeg(22, 14));
  const bezelMesh = markNamedPart(makeMesh('lid_hatch_bezel', bezelGeo, matTrim));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.lidH + 0.004 * S, lidCenterZ);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.lidH + L.lidDomeH],
    [rHatch * 0.45, L.lidH + L.lidDomeH * 0.92],
    [rHatch * 0.85, L.lidH + L.lidDomeH * 0.50],
    [rHatch, L.lidH + 0.002 * S],
    [0, L.lidH + 0.002 * S]
  ], lodSeg(20, 14));
  const domeMesh = markNamedPart(makeMesh('lid_viewing_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`lid_bezel_rivet_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(
      Math.cos(ang) * (rHatch + 0.004 * S),
      L.lidH + 0.012 * S,
      lidCenterZ + Math.sin(ang) * (rHatch + 0.004 * S)
    );
    lidOffset.add(bolt);
  }
  rivetGeo.dispose();

  const ventGeo = makeRoundedBox(0.026 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [vi, vx, vz, vrot] of [
    [1, rHatch + 0.036 * S, 0, Math.PI * 0.5],
    [2, -(rHatch + 0.036 * S), 0, Math.PI * 0.5],
    [3, 0, -(rHatch + 0.036 * S), 0]
  ]) {
    const vent = makeMesh(`lid_air_vent_${vi}`, ventGeo, matRubber);
    vent.rotation.y = vrot;
    vent.position.set(vx, L.lidH + 0.002 * S, lidCenterZ + vz);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.038 * S, 0.018 * S, 0.005 * S, 2, L.smoothness));
  const latchMesh = markNamedPart(makeMesh('lid_front_latch', latchGeo, matTrim));
  latchMesh.position.set(0, 0.006 * S, lidCenterZ + rLidOuter + 0.004 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 6. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidDomeH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rTop + 0.016 * S), L.bucketH * 0.72, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_minnow_bucket',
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