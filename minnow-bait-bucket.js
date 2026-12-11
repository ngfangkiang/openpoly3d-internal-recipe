// Asset: minnow_bait_bucket | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy stylized minnow bait bucket with hollow interior, hinged vented lid, pivoting bail handle, swimming minnows, and optional clip-on aerator pump.
// Rig: hinge_mechanism (lid_pivot, handle_pivot) | Alignment: bottom-only | PBR: vinyl_chibi cozy fishing gear

export const meta = {
  id: 'minnow_bait_bucket',
  name: 'Minnow Bait Bucket',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'bait', 'bucket', 'minnow', 'aerator', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bucket water cavity for live bait, ice packs, or status VFX',
    top_stack: 'Top center of the hinged flip-top lid for resting tackle tins or small props',
    slot_1: 'Rear dock cleat anchor for attaching fishing tools, nets, or lanyard lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_white',
      options: ['classic_red_white', 'lake_teal_cream', 'galvanized_brass']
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
      max: 0.46,
      step: 0.02
    },
    hasAeratorPump: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Aerated Minnow Bucket',
      values: { colorway: 'classic_red_white', accentColor: '', bucketHeight: 0.38, hasAeratorPump: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pond Pail',
      values: { colorway: 'galvanized_brass', accentColor: '', bucketHeight: 0.30, hasAeratorPump: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Tournament Livewell Bucket',
      values: { colorway: 'lake_teal_cream', accentColor: '', bucketHeight: 0.46, hasAeratorPump: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Fishing Illuminated Bucket',
      values: { colorway: 'lake_teal_cream', accentColor: '#00E5FF', bucketHeight: 0.40, hasAeratorPump: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Galvanized Bail Bucket',
      values: { colorway: 'galvanized_brass', accentColor: '#FF9E2C', bucketHeight: 0.44, hasAeratorPump: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fishing_tackle_box',
    'bamboo_fishing_rod',
    'wooden_dock_lantern',
    'wicker_fish_creel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_white', 'lake_teal_cream', 'galvanized_brass'], 'classic_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.30, 0.46, 0.38);
  const hasAeratorPump = options.hasAeratorPump !== undefined ? Boolean(options.hasAeratorPump) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasAeratorPump, openAmount, nightMode, scale: scaleVal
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
    classic_red_white: {
      body: '#FFF4E6',
      trim: '#C93B4B',
      pump: '#2F6FD6',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      cork: '#B8844E',
      rope: '#D8C29D',
      rubber: '#343B44',
      water: '#6AC8E8',
      minnow: '#9CC8D8',
      led: '#FF9E2C',
      bodyRough: 0.40,
      bodyMetal: 0.06
    },
    lake_teal_cream: {
      body: '#3B8C82',
      trim: '#F6EBD8',
      pump: '#E07A3C',
      steel: '#B4C0CC',
      brass: '#D8A852',
      cork: '#A67242',
      rope: '#DFCEAF',
      rubber: '#2E353E',
      water: '#7AD4EC',
      minnow: '#A6D2E0',
      led: '#00E5FF',
      bodyRough: 0.42,
      bodyMetal: 0.06
    },
    galvanized_brass: {
      body: '#9AA6B2',
      trim: '#4A5562',
      pump: '#3B7A57',
      steel: '#C2CDD8',
      brass: '#D8A248',
      cork: '#9C6B3F',
      rope: '#CBB58E',
      rubber: '#2F343C',
      water: '#62B8D6',
      minnow: '#B0CED8',
      led: '#FF9E2C',
      bodyRough: 0.34,
      bodyMetal: 0.50
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bucketH = bucketHeight * S;
  const rBot = 0.132 * S;
  const rTop = 0.168 * S;
  const wallThick = 0.013 * S;
  const floorThick = 0.020 * S;
  const bumperH = 0.016 * S;
  const rRimOuter = rTop + 0.014 * S;
  const rAperture = rTop * 0.68;
  const rimTopY = bucketH + 0.016 * S;
  const lidHingeY = rimTopY + 0.004 * S;
  const lidHingeZ = -(rAperture + 0.008 * S);
  const lidCenterZOffset = rAperture + 0.008 * S;
  const lidDomeH = 0.036 * S;
  const waterY = floorThick + (bucketH - floorThick) * 0.68;
  const rWater = rBot + (rTop - rBot) * (waterY / bucketH) - wallThick - 0.005 * S;
  const earY = bucketH - 0.034 * S;
  const earX = rTop + 0.012 * S;
  const rBail = rTop + 0.052 * S;
  const pumpAng = -0.96;
  const pumpY = bucketH * 0.68;
  const pumpW = 0.068 * S;
  const pumpH = 0.118 * S;
  const pumpD = 0.044 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bucketH, rBot, rTop, wallThick, floorThick, bumperH,
    rRimOuter, rAperture, rimTopY, lidHingeY, lidHingeZ, lidCenterZOffset, lidDomeH,
    waterY, rWater, earY, earX, rBail, pumpAng, pumpY, pumpW, pumpH, pumpD,
    hasAeratorPump: hasAeratorPump ? 1 : 0
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_bucket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.05
  });
  const matPump = makeMat('mat_aerator_pump', 'secondary_trim', {
    color: pal.pump, roughness: 0.44, metalness: 0.08
  });
  const matSteel = makeMat('mat_bucket_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bucket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_grip_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_bucket_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matMinnow = makeMat('mat_minnow_body', 'organic_skin', {
    color: pal.minnow, roughness: 0.28, metalness: 0.30
  });
  const matAirStone = makeMat('mat_air_stone', 'stone_mineral', {
    color: '#6E8EA4', roughness: 0.90, metalness: 0.0
  });
  const matLed = makeMat('mat_bucket_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bucket_body) {
      matByName.mat_bucket_body.color.set(p.body);
      setBasePbr(matByName.mat_bucket_body, { roughness: p.bodyRough, metalness: p.bodyMetal });
    }
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_aerator_pump) matByName.mat_aerator_pump.color.set(p.pump);
    if (matByName.mat_bucket_steel) matByName.mat_bucket_steel.color.set(p.steel);
    if (matByName.mat_bucket_brass) matByName.mat_bucket_brass.color.set(p.brass);
    if (matByName.mat_grip_cork) matByName.mat_grip_cork.color.set(p.cork);
    if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
    if (matByName.mat_bucket_rubber) matByName.mat_bucket_rubber.color.set(p.rubber);
    if (matByName.mat_bucket_water) matByName.mat_bucket_water.color.set(p.water);
    if (matByName.mat_minnow_body) matByName.mat_minnow_body.color.set(p.minnow);
    if (matByName.mat_bucket_led) {
      matByName.mat_bucket_led.color.set(lHex);
      setDayEmissive(matByName.mat_bucket_led, lHex, 0.18);
      setNightEmissive(matByName.mat_bucket_led, lHex, 1.45);
    }
  });

  const radialSegs = lodSeg(28, 16);
  const evalOuterR = (y) => L.rBot + (L.rTop - L.rBot) * (y / L.bucketH);

  // 1. Hollow double-walled outer bucket shell (watertight closed lathe)
  const yRib1 = L.bucketH * 0.30;
  const yRib2 = L.bucketH * 0.72;
  const rRib1 = evalOuterR(yRib1);
  const rRib2 = evalOuterR(yRib2);
  const bucketPairs = [
    [0, 0],
    [L.rBot - 0.008 * S, 0],
    [L.rBot, 0.008 * S],
    [evalOuterR(yRib1 - 0.012 * S), yRib1 - 0.012 * S],
    [rRib1 + 0.006 * S, yRib1],
    [evalOuterR(yRib1 + 0.012 * S), yRib1 + 0.012 * S],
    [evalOuterR(yRib2 - 0.012 * S), yRib2 - 0.012 * S],
    [rRib2 + 0.006 * S, yRib2],
    [evalOuterR(yRib2 + 0.012 * S), yRib2 + 0.012 * S],
    [L.rTop, L.bucketH - 0.010 * S],
    [L.rTop + 0.004 * S, L.bucketH],
    [L.rTop - L.wallThick, L.bucketH],
    [L.rBot - L.wallThick, L.floorThick + 0.006 * S],
    [L.rBot - L.wallThick - 0.008 * S, L.floorThick],
    [0, L.floorThick]
  ];
  const bucketGeo = makeLatheProfile(bucketPairs, radialSegs);
  const bucketBody = markNamedPart(makeMesh('bucket_body', bucketGeo, matBody));
  bucketBody.userData.aoOccluder = false;
  animGroup.add(bucketBody);
  bucketGeo.dispose();

  // Rubber anti-slip bottom chime ring
  const bumperPairs = [
    [L.rBot - 0.012 * S, 0],
    [L.rBot + 0.005 * S, 0],
    [L.rBot + 0.006 * S, L.bumperH * 0.75],
    [L.rBot + 0.001 * S, L.bumperH],
    [L.rBot - 0.012 * S, L.bumperH],
    [L.rBot - 0.012 * S, 0]
  ];
  const bumperGeo = makeLatheProfile(bumperPairs, radialSegs);
  const baseBumper = markNamedPart(makeMesh('bucket_base_bumper', bumperGeo, matRubber));
  animGroup.add(baseBumper);
  bumperGeo.dispose();

  // 2. Snap-on upper rim collar with true open circular aperture for the bait hatch
  const collarBotY = L.bucketH - 0.024 * S;
  const collarPairs = [
    [L.rAperture, L.rimTopY - 0.016 * S],
    [L.rAperture, L.rimTopY],
    [L.rTop + 0.004 * S, L.rimTopY],
    [L.rRimOuter, L.rimTopY - 0.006 * S],
    [L.rRimOuter, collarBotY + 0.006 * S],
    [L.rRimOuter - 0.006 * S, collarBotY],
    [L.rTop - 0.004 * S, collarBotY],
    [L.rTop - 0.004 * S, L.bucketH - 0.004 * S],
    [L.rAperture + 0.010 * S, L.rimTopY - 0.016 * S],
    [L.rAperture, L.rimTopY - 0.016 * S]
  ];
  const collarGeo = makeLatheProfile(collarPairs, radialSegs);
  const rimCollar = markNamedPart(makeMesh('bucket_rim_collar', collarGeo, matTrim));
  animGroup.add(rimCollar);
  collarGeo.dispose();

  // Inner floating-liner perforated ring visible inside the bucket rim
  const linerY = L.bucketH - 0.042 * S;
  const rLinerOuter = L.rTop - L.wallThick - 0.004 * S;
  const rLinerInner = L.rAperture + 0.004 * S;
  const linerPairs = [
    [rLinerInner, linerY],
    [rLinerOuter, linerY],
    [rLinerOuter, linerY + 0.018 * S],
    [rLinerInner, linerY + 0.018 * S],
    [rLinerInner, linerY]
  ];
  const linerGeo = makeLatheProfile(linerPairs, radialSegs);
  const innerLiner = makeMesh('bucket_inner_liner_ring', linerGeo, matBody);
  animGroup.add(innerLiner);
  linerGeo.dispose();

  // 3. Front vintage brand decal on the bucket belly
  const matFrontBadge = makeCanvasDecal('mat_bucket_front_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 22);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.roundRect(20, 20, w - 40, h - 40, 14);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE BAIT', w * 0.5, h * 0.36, w - 56);

    ctx2d.fillStyle = '#244A6E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MINNOW KEEPER', w * 0.5, h * 0.68, w - 60);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('bucket_front_badge', bucketBody, matFrontBadge, [0.145 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Front spring latch base & night-vis glowing indicator bead on the rim collar
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, smoothness));
  const frontLatchBase = markNamedPart(makeMesh('bucket_front_latch_base', latchBaseGeo, matBrass));
  frontLatchBase.position.set(0, L.bucketH - 0.006 * S, L.rRimOuter + 0.004 * S);
  animGroup.add(frontLatchBase);
  latchBaseGeo.dispose();

  const latchBeadGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const frontGlowBead = markNamedPart(makeMesh('bucket_front_glow_bead', latchBeadGeo, matLed, false));
  frontGlowBead.position.set(0, L.bucketH - 0.006 * S, L.rRimOuter + 0.014 * S);
  animGroup.add(frontGlowBead);
  latchBeadGeo.dispose();

  // 4. Rear dock lanyard cleat + coiled tie-off rope + brass capacity plate (back_34 detail)
  const rearCleatY = L.bucketH * 0.54;
  const rRearMid = evalOuterR(rearCleatY);
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, smoothness));
  const rearCleatBase = markNamedPart(makeMesh('bucket_rear_cleat_base', cleatBaseGeo, matSteel));
  rearCleatBase.position.set(0, rearCleatY, -(rRearMid + 0.004 * S));
  animGroup.add(rearCleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = makeTaperedTube([
    [-0.042 * S, rearCleatY + 0.002 * S, -(rRearMid + 0.018 * S)],
    [0, rearCleatY + 0.006 * S, -(rRearMid + 0.022 * S)],
    [0.042 * S, rearCleatY + 0.002 * S, -(rRearMid + 0.018 * S)]
  ], [0.005 * S, 0.008 * S, 0.005 * S], 10, 8);
  const rearCleatHorn = makeMesh('bucket_rear_cleat_horn', cleatHornGeo, matSteel);
  animGroup.add(rearCleatHorn);
  cleatHornGeo.dispose();

  const ropeCoilPts = [];
  const coilR = 0.036 * S;
  const coilCenterY = rearCleatY - 0.046 * S;
  const coilZ = -(rRearMid + 0.014 * S);
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    ropeCoilPts.push([
      Math.cos(a) * coilR * 0.85,
      coilCenterY + Math.sin(a) * coilR * 1.15,
      coilZ - Math.sin(a * 2) * 0.003 * S
    ]);
  }
  const ropeGeo = makeTaperedTube(ropeCoilPts, 0.0065 * S, 20, 7, { closed: true });
  const rearRope = markNamedPart(makeMesh('bucket_rear_dock_rope', ropeGeo, matRope));
  animGroup.add(rearRope);
  ropeGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, smoothness));
  const rearPlate = makeMesh('bucket_rear_spec_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.bucketH * 0.24, -(evalOuterR(L.bucketH * 0.24) + 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 5. Side Bail Ears + Rivets + Articulated Bail Handle Pivot (handle_pivot)
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.022 * S], [0.018 * S, -0.022 * S], [0.016 * S, 0.018 * S], [0, 0.028 * S], [-0.016 * S, 0.018 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`bail_ear_${sideTag}`, earGeo, matSteel));
    ear.position.set(sx * (L.rTop + 0.002 * S), L.earY, 0);
    animGroup.add(ear);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`bail_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rTop + 0.011 * S), L.earY - 0.010 * S, sz * 0.010 * S);
      animGroup.add(riv);
    }
  }
  earGeo.dispose();
  rivetGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.earY + 0.012 * S, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));
  // Rest handle tilted gracefully forward (+Z) so it clears the rear-hinged lid sweep arc completely
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.92, 0, 0] });

  const bailPts = [];
  const bailSegs = 20;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const bx = Math.cos(ang) * (L.earX + 0.008 * S);
    const by = Math.sin(ang) * L.rBail;
    bailPts.push([bx, by, 0]);
  }
  const bailWireGeo = makeTaperedTube(bailPts, 0.0052 * S, 24, 8);
  const bailWire = markNamedPart(makeMesh('bail_wire_arch', bailWireGeo, matSteel));
  handleOffset.add(bailWire);
  bailWireGeo.dispose();

  // Molded cork comfort grip & brass ferrules centered at top of bail arch
  const gripHalfL = 0.056 * S;
  const gripPairs = [
    [0, -gripHalfL],
    [0.013 * S, -gripHalfL],
    [0.016 * S, -gripHalfL * 0.55],
    [0.0175 * S, 0],
    [0.016 * S, gripHalfL * 0.55],
    [0.013 * S, gripHalfL],
    [0, gripHalfL]
  ];
  const gripGeo = makeLatheProfile(gripPairs, 14);
  const bailGrip = markNamedPart(makeMesh('bail_cork_grip', gripGeo, matCork));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, L.rBail, 0);
  handleOffset.add(bailGrip);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.0138 * S, 0.0138 * S, 0.010 * S, 10);
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`bail_grip_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = Math.PI * 0.5;
    ferrule.position.set(sx * (gripHalfL + 0.003 * S), L.rBail, 0);
    handleOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // 6. Interior Water Surface & 3 Stylized Vinyl Minnows
  const waterPairs = [
    [0, 0],
    [L.rWater, 0],
    [L.rWater, 0.008 * S],
    [L.rWater * 0.62, 0.011 * S],
    [L.rWater * 0.30, 0.0085 * S],
    [0, 0.0105 * S]
  ];
  const waterGeo = makeLatheProfile(waterPairs, radialSegs);
  const waterMesh = markNamedPart(makeMesh('bucket_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const minnowLen = 0.068 * S;
  const minnowBodyGeo = makeLatheProfile([
    [0, -minnowLen * 0.5],
    [0.005 * S, -minnowLen * 0.32],
    [0.011 * S, -minnowLen * 0.02],
    [0.012 * S, minnowLen * 0.22],
    [0.008 * S, minnowLen * 0.40],
    [0, minnowLen * 0.5]
  ], 10, [0.75, 1.0, 1.0]);
  const minnowTailGeo = makeBeveledExtrude(
    [[0, 0], [-0.018 * S, 0.013 * S], [-0.012 * S, 0], [-0.018 * S, -0.013 * S]],
    0.003 * S, 0.001 * S, { axis: 'x', bevelSegments: 1 }
  );
  const minnowConfigs = [
    [1, -0.036 * S, L.waterY - 0.014 * S, 0.024 * S, 0.65],
    [2, 0.038 * S, L.waterY - 0.018 * S, 0.018 * S, 2.35],
    [3, 0.004 * S, L.waterY - 0.015 * S, -0.038 * S, -1.25]
  ];
  for (const [mIdx, mx, my, mz, mYaw] of minnowConfigs) {
    const mBody = makeMesh(`minnow_body_${mIdx}`, minnowBodyGeo, matMinnow, false);
    mBody.rotation.set(Math.PI * 0.5, 0, -mYaw);
    mBody.position.set(mx, my, mz);
    animGroup.add(mBody);

    const mTail = makeMesh(`minnow_tail_${mIdx}`, minnowTailGeo, matMinnow, false);
    const tailDist = minnowLen * 0.46;
    mTail.position.set(mx - Math.sin(mYaw) * tailDist, my, mz - Math.cos(mYaw) * tailDist);
    mTail.rotation.y = mYaw;
    animGroup.add(mTail);
  }
  minnowBodyGeo.dispose();
  minnowTailGeo.dispose();

  // 7. Hinged Flip-Top Bait Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  // Hinge knuckle barrel & steel pin right at lid_pivot axis
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.058 * S, 10);
  const hingeBarrel = makeMesh('lid_hinge_barrel', hingeBarrelGeo, matTrim);
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, -0.002 * S, 0);
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.072 * S, 8);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, -0.002 * S, 0);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  // Domed flip-top hatch disc centered over the circular aperture
  const rLid = L.rAperture + 0.012 * S;
  const lidPairs = [
    [0, -0.006 * S],
    [rLid - 0.010 * S, -0.006 * S],
    [rLid, 0.002 * S],
    [rLid, 0.014 * S],
    [rLid * 0.84, L.lidDomeH * 0.78],
    [rLid * 0.56, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPairs, radialSegs);
  const lidMesh = markNamedPart(makeMesh('bucket_flip_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.lidCenterZOffset);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded ventilation louver ribs flanking the lid emblem
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, smoothness));
  for (const [vIdx, vz] of [[1, -0.052 * S], [2, 0.052 * S]]) {
    const vent = makeMesh(`lid_vent_rib_${vIdx}`, ventGeo, matTrim);
    vent.position.set(0, L.lidDomeH - 0.002 * S, L.lidCenterZOffset + vz);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  // Front thumb-lift grip tab on the lid
  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, smoothness));
  const thumbTab = markNamedPart(makeMesh('lid_thumb_tab', thumbTabGeo, matTrim));
  thumbTab.position.set(0, 0.004 * S, L.lidCenterZOffset + rLid + 0.006 * S);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  // Circular lid top emblem decal (clipCircle: true, shape: 'circle')
  const matLidDecal = makeCanvasDecal('mat_lid_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.46, h * 0.5, w * 0.20, h * 0.11, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.77, h * 0.38);
    ctx2d.lineTo(w * 0.77, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.47, w * 0.032, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

  const lidDecalDia = rLid * 0.72;
  mountSurfaceDecal('lid_top_emblem', lidMesh, matLidDecal, [lidDecalDia, lidDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Optional Side Clip-On Aerator Pump + Airline Hose + Air Stone + Rising Bubbles
  if (hasAeratorPump) {
    const rWallAtPump = evalOuterR(L.pumpY);
    const dirX = Math.sin(L.pumpAng);
    const dirZ = Math.cos(L.pumpAng);
    const pumpDist = rWallAtPump + L.pumpD * 0.5 + 0.006 * S;
    const pumpX = dirX * pumpDist;
    const pumpZ = dirZ * pumpDist;

    const pumpGroup = makeOffsetGroup(animGroup, 'aerator_pump_assembly', {
      rot: [0, L.pumpAng, 0],
      pos: [pumpX, L.pumpY, pumpZ]
    });

    const pumpBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.011 * S, 2, smoothness, 0.96));
    const pumpBody = markNamedPart(makeMesh('aerator_pump_body', pumpBodyGeo, matPump));
    pumpGroup.add(pumpBody);
    pumpBodyGeo.dispose();

    // Weatherproof rubber switch bezel & rocker toggle
    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, smoothness));
    const pumpSwitch = makeMesh('aerator_power_switch', switchGeo, matRubber);
    pumpSwitch.position.set(-0.012 * S, 0.014 * S, L.pumpD * 0.5 + 0.002 * S);
    pumpGroup.add(pumpSwitch);
    switchGeo.dispose();

    // Glowing aerator status LED
    const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const pumpLed = markNamedPart(makeMesh('aerator_status_led', ledGeo, matLed, false));
    pumpLed.position.set(0.015 * S, 0.022 * S, L.pumpD * 0.5 + 0.003 * S);
    pumpGroup.add(pumpLed);
    ledGeo.dispose();

    // Side battery latch band
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW + 0.005 * S, 0.012 * S, L.pumpD + 0.005 * S, 0.003 * S, 1, smoothness));
    const pumpBand = makeMesh('aerator_case_band', bandGeo, matRubber);
    pumpBand.position.set(0, -0.022 * S, 0);
    pumpGroup.add(pumpBand);
    bandGeo.dispose();

    // Brass air-outlet nozzle on top of pump
    const nozzleGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0075 * S, 0.020 * S, 10);
    const pumpNozzle = makeMesh('aerator_brass_nozzle', nozzleGeo, matBrass);
    pumpNozzle.position.set(0, L.pumpH * 0.5 + 0.008 * S, 0);
    pumpGroup.add(pumpNozzle);
    nozzleGeo.dispose();

    // Stainless spring clip hooking from pump back over the bucket rim collar
    const clipTopLocalY = (L.rimTopY + 0.005 * S) - L.pumpY;
    const clipPts = [
      [0, 0.015 * S, -(L.pumpD * 0.5 - 0.004 * S)],
      [0, clipTopLocalY, -(L.pumpD * 0.5 + 0.004 * S)],
      [0, clipTopLocalY + 0.004 * S, -(L.pumpD * 0.5 + 0.024 * S)],
      [0, clipTopLocalY - 0.032 * S, -(L.pumpD * 0.5 + 0.028 * S)]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.0055 * S, 14, 6, { profile: 'strap', aspect: 2.4 });
    const pumpClip = markNamedPart(makeMesh('aerator_rim_clip', clipGeo, matSteel));
    pumpGroup.add(pumpClip);
    clipGeo.dispose();

    // Flexible rubber airline hose arching from nozzle over the rim down to the submerged air stone
    const hosePts = [
      [dirX * pumpDist, L.pumpY + L.pumpH * 0.5 + 0.016 * S, dirZ * pumpDist],
      [dirX * (L.rRimOuter + 0.020 * S), L.rimTopY + 0.032 * S, dirZ * (L.rRimOuter + 0.020 * S)],
      [dirX * (L.rTop - 0.014 * S), L.rimTopY + 0.014 * S, dirZ * (L.rTop - 0.014 * S)],
      [dirX * (L.rWater * 0.72), L.waterY + 0.015 * S, dirZ * (L.rWater * 0.72)],
      [dirX * (L.rWater * 0.55), L.floorThick + 0.035 * S, dirZ * (L.rWater * 0.55)]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0042 * S, 20, 8);
    const airlineHose = markNamedPart(makeMesh('aerator_airline_hose', hoseGeo, matRubber));
    animGroup.add(airlineHose);
    hoseGeo.dispose();

    // Porous air stone at the bottom end of the airline hose
    const stoneX = dirX * (L.rWater * 0.55);
    const stoneZ = dirZ * (L.rWater * 0.55);
    const stoneGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.032 * S, 10);
    const airStone = makeMesh('aerator_air_stone', stoneGeo, matAirStone);
    airStone.position.set(stoneX, L.floorThick + 0.020 * S, stoneZ);
    animGroup.add(airStone);
    stoneGeo.dispose();

    // Rising glossy air bubbles emerging at the water surface above the air stone
    const bubbleGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const bubbleOffsets = [
      [1, 0.0, 0.004 * S, 0.0, 1.0],
      [2, 0.014 * S, 0.006 * S, -0.008 * S, 0.72],
      [3, -0.011 * S, 0.005 * S, 0.011 * S, 0.65],
      [4, 0.005 * S, 0.007 * S, 0.015 * S, 0.50]
    ];
    for (const [bIdx, bx, by, bz, bScale] of bubbleOffsets) {
      const bub = makeMesh(`aerator_bubble_${bIdx}`, bubbleGeo, matWater, false);
      bub.position.set(stoneX + bx, L.waterY + by, stoneZ + bz);
      bub.scale.setScalar(bScale);
      animGroup.add(bub);
    }
    bubbleGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.006 * S, L.lidCenterZOffset], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, rearCleatY, -(rRearMid + 0.024 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_minnow_bucket_body',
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