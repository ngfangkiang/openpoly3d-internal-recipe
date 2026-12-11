// Asset: caution_tape_reel | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Portable heavy-duty industrial caution tape reel with rotating spool, ratchet brake lever, and skinned tape ribbon.

export const meta = {
  id: 'caution_tape_reel',
  name: 'Caution Tape Reel',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_dispenser', 'hazard_signage', 'customizable_colorway'],
  sceneTags: ['caution', 'tape', 'reel', 'hazard', 'construction', 'safety', 'signage', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of carry arch for clipping a small work lamp or tag',
    slot_1: 'Front tape-guide outlet anchor for tying off barrier tape or attaching status VFX',
    slot_2: 'Rear cross-brace storage clip for spare ground stakes or small hand tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'danger_red', 'police_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    hasBeaconLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    unspoolAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Site Hazard Yellow Reel',
      values: { colorway: 'hazard_yellow', accentColor: '', drumWidth: 0.34, hasBeaconLight: true, unspoolAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Police Tape Reel',
      values: { colorway: 'police_blue', accentColor: '', drumWidth: 0.26, hasBeaconLight: false, unspoolAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Danger Red Reel',
      values: { colorway: 'danger_red', accentColor: '', drumWidth: 0.46, hasBeaconLight: true, unspoolAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Strobe Site Reel',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', drumWidth: 0.36, hasBeaconLight: true, unspoolAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Utility Reel (No Beacon)',
      values: { colorway: 'danger_red', accentColor: '#00E5FF', drumWidth: 0.40, hasBeaconLight: false, unspoolAmount: 0.20, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'portable_work_floodlight',
    'folding_hazard_barricade',
    'safety_hard_hat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCogPoints,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'danger_red', 'police_blue'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.26, 0.46, 0.34);
  const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
  const unspoolAmount = clamp(options.unspoolAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, hasBeaconLight, unspoolAmount, nightMode, scale: scaleVal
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
    hazard_yellow: { frame: '#2E343D', flange: '#E5A812', tape: '#F7C91C', brake: '#D93B3B', beacon: '#FF9E2C', label: 'CAUTION' },
    danger_red:    { frame: '#323842', flange: '#C9383E', tape: '#EA454B', brake: '#F2B83B', beacon: '#FF3B3B', label: 'DANGER' },
    police_blue:   { frame: '#262E3A', flange: '#2B6FD6', tape: '#3A86FF', brake: '#F2B83B', beacon: '#00E5FF', label: 'DO NOT CROSS' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const reelW = drumWidth * S;
  const frameHalfW = reelW * 0.5 + 0.068 * S;
  const baseHalfD = 0.26 * S;
  const footH = 0.042 * S;
  const footW = 0.072 * S;
  const footD = 0.115 * S;
  const rTube = 0.019 * S;
  const axleY = 0.39 * S;
  const rFlange = 0.215 * S;
  const rTapeRoll = rFlange * 0.83;
  const rHub = 0.068 * S;
  const rAxle = 0.022 * S;
  const archTopY = axleY + rFlange + 0.135 * S;
  const baseCrossY = footH + 0.055 * S;
  const guideY = footH + 0.185 * S;
  const guideZ = baseHalfD + 0.045 * S;
  const rGuide = 0.016 * S;
  const crankLen = 0.145 * S;
  const rRatchet = 0.062 * S;
  const rBeacon = 0.044 * S;
  const tapeW = Math.min(0.11 * S, reelW * 0.42);
  const L = strictLayout({
    S, reelW, frameHalfW, baseHalfD, footH, footW, footD, rTube,
    axleY, rFlange, rTapeRoll, rHub, rAxle, archTopY, baseCrossY,
    guideY, guideZ, rGuide, crankLen, rRatchet, rBeacon, tapeW,
    hasBeaconLight
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matFrame = makeMat('mat_reel_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.42, weathering: 'subtle'
  });
  const matFlange = makeMat('mat_reel_flange', 'secondary_trim', {
    color: pal.flange, roughness: 0.42, metalness: 0.12, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_reel_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_reel_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_reel_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_reel_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_reel_grip', 'secondary_trim', {
    color: '#2B3038', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matBrake = makeMat('mat_reel_brake', 'cloth_accent', {
    color: pal.brake, roughness: 0.44, metalness: 0.06
  });
  const matBeaconCore = makeMat('mat_reel_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.18, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_reel_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });

  const matTape = makeCanvasDecal('mat_caution_tape', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#181B20';
    const stripeW = 44;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.65, h);
      ctx2d.lineTo(x - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, h * 0.30, w, h * 0.40);
    ctx2d.fillStyle = '#14171C';
    ctx2d.fillRect(0, h * 0.28, w, 5);
    ctx2d.fillRect(0, h * 0.70 - 5, w, 5);
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION  •  CAUTION', w * 0.5, h * 0.51, w - 36);
  }, { width: 512, height: 256, tint: pal.tape, roughness: 0.42, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_reel_frame) matByName.mat_reel_frame.color.set(p.frame);
    if (matByName.mat_reel_flange) matByName.mat_reel_flange.color.set(p.flange);
    if (matByName.mat_reel_brake) matByName.mat_reel_brake.color.set(p.brake);
    if (matByName.mat_caution_tape) matByName.mat_caution_tape.color.set(p.tape);
    if (matByName.mat_reel_beacon_glass) matByName.mat_reel_beacon_glass.color.set(bHex);
    if (matByName.mat_reel_beacon_core) {
      matByName.mat_reel_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_reel_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_reel_beacon_core, bHex, 1.55);
    }
  });

  // --- 1. Heavy-Duty Tubular A-Frame Stand ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, smooth, 0.90));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`reel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.frameHalfW, L.footH * 0.5, sz * L.baseHalfD);
      animGroup.add(foot);
    }

    const sideSkid = makeStrutBetween(
      `frame_skid_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.frameHalfW, L.baseCrossY, L.baseHalfD],
      [sx * L.frameHalfW, L.baseCrossY, -L.baseHalfD],
      L.rTube * 0.95, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(sideSkid);

    const sideLoopPts = [
      [sx * L.frameHalfW, L.footH * 0.65, L.baseHalfD],
      [sx * L.frameHalfW, L.axleY * 0.55, L.baseHalfD * 0.66],
      [sx * L.frameHalfW, L.axleY, 0],
      [sx * L.frameHalfW, L.axleY * 0.55, -L.baseHalfD * 0.66],
      [sx * L.frameHalfW, L.footH * 0.65, -L.baseHalfD]
    ];
    const sideLoopGeo = makeTaperedTube(sideLoopPts, L.rTube, 20, 10, { capEnds: true });
    const sideLoop = markNamedPart(makeMesh(`frame_upright_${sx > 0 ? 'l' : 'r'}`, sideLoopGeo, matFrame));
    animGroup.add(sideLoop);
    sideLoopGeo.dispose();
  }
  footGeo.dispose();

  // Top carry handle arch
  const archPts = [
    [L.frameHalfW, L.axleY, 0],
    [L.frameHalfW, L.archTopY - 0.055 * S, 0],
    [L.frameHalfW - 0.05 * S, L.archTopY, 0],
    [0, L.archTopY + 0.008 * S, 0],
    [-(L.frameHalfW - 0.05 * S), L.archTopY, 0],
    [-L.frameHalfW, L.archTopY - 0.055 * S, 0],
    [-L.frameHalfW, L.axleY, 0]
  ];
  const archGeo = makeTaperedTube(archPts, L.rTube * 0.96, 22, 10, { capEnds: true });
  const archMesh = markNamedPart(makeMesh('frame_carry_arch', archGeo, matFrame));
  animGroup.add(archMesh);
  archGeo.dispose();

  const gripLen = Math.min(0.18 * S, L.reelW * 0.56);
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rTube * 1.15, -gripLen * 0.5],
    [L.rTube * 1.48, -gripLen * 0.36],
    [L.rTube * 1.54, 0],
    [L.rTube * 1.48, gripLen * 0.36],
    [L.rTube * 1.15, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14);
  const carryGrip = markNamedPart(makeMesh('frame_carry_grip', gripGeo, matGrip));
  carryGrip.rotation.z = -Math.PI * 0.5;
  carryGrip.position.set(0, L.archTopY + 0.008 * S, 0);
  animGroup.add(carryGrip);
  gripGeo.dispose();

  // Front & rear lower cross-braces
  makeStrutBetween('frame_cross_front', [L.frameHalfW, L.baseCrossY, L.baseHalfD * 0.82], [-L.frameHalfW, L.baseCrossY, L.baseHalfD * 0.82], L.rTube * 0.92, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('frame_cross_rear', [L.frameHalfW, L.baseCrossY, -L.baseHalfD * 0.82], [-L.frameHalfW, L.baseCrossY, -L.baseHalfD * 0.82], L.rTube * 0.92, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

  // Front hazard bumper plate + decal
  const bumperW = L.frameHalfW * 1.82;
  const bumperH = 0.072 * S;
  const bumperD = 0.026 * S;
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(bumperW, bumperH, bumperD, 0.006 * S, 1, 2.8));
  const bumperMesh = markNamedPart(makeMesh('front_hazard_bumper', bumperGeo, matDarkIron));
  bumperMesh.position.set(0, L.baseCrossY + 0.012 * S, L.baseHalfD * 0.82 + L.rTube * 0.65);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_front_bumper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C400';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#181B20';
    for (let x = -h; x < w + h; x += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 26, 0);
      ctx2d.lineTo(x + 26 - h * 0.55, h);
      ctx2d.lineTo(x - h * 0.55, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(w * 0.16, h * 0.14, w * 0.68, h * 0.72);
    ctx2d.strokeStyle = '#F5C400';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.16 + 4, h * 0.14 + 4, w * 0.68 - 8, h * 0.72 - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFETY BARRIER', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });
  mountSurfaceDecal('front_bumper_decal', bumperMesh, matFrontStencil, [bumperW * 0.90, bumperH * 0.78], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear spec-plate housing (back-3/4 detail) + twin stake clips
  const rearBoxW = L.frameHalfW * 1.48;
  const rearBoxH = 0.088 * S;
  const rearBoxD = 0.032 * S;
  const rearBoxGeo = makeRecessedPanel(rearBoxW, rearBoxH, rearBoxD, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearBox = markNamedPart(makeMesh('rear_spec_housing', rearBoxGeo, matDarkIron));
  rearBox.position.set(0, L.baseCrossY + 0.016 * S, -(L.baseHalfD * 0.82 + L.rTube * 0.65));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5C400';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HD-300 BARRIER REEL', 18, 42, w - 36);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('LOCK RATCHET BEFORE LIFT', 18, 78, w - 36);
    ctx2d.fillText('TAPE CAPACITY: 100M MAX', 18, 106, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.18, transparent: false });
  mountSurfaceDecal('rear_spec_decal', rearBox, matRearSpec, [rearBoxW * 0.78, rearBoxH * 0.68], {
    face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const clipGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`rear_stake_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matSteel);
    clip.position.set(sx * (rearBoxW * 0.42), L.baseCrossY + 0.056 * S, -(L.baseHalfD * 0.82 + 0.012 * S));
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Bearing pillow blocks + hex bolts
  const bearPts = [
    [-0.042 * S, 0.054 * S], [0.042 * S, 0.054 * S],
    [0.058 * S, 0.026 * S], [0.058 * S, -0.048 * S],
    [-0.058 * S, -0.048 * S], [-0.058 * S, 0.026 * S]
  ];
  const bearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bearPts, 0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    const block = markNamedPart(makeMesh(`bearing_block_${sx > 0 ? 'l' : 'r'}`, bearGeo, matDarkIron));
    block.position.set(sx * L.frameHalfW, L.axleY, 0);
    animGroup.add(block);

    for (const [bi, by, bz] of [[1, 0.032, 0.032], [2, 0.032, -0.032], [3, -0.030, 0.036], [4, -0.030, -0.036]]) {
      const bolt = makeMesh(`bearing_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matBrass);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.frameHalfW + 0.025 * S), L.axleY + by * S, bz * S);
      animGroup.add(bolt);
    }
  }
  bearGeo.dispose();
  boltGeo.dispose();

  // Status indicator LED on right bearing block (always-present localized emissive)
  const ledGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0.007 * S, 0.013 * S], [0, 0.015 * S]], 10);
  const statusLed = makeMesh('status_indicator_led', ledGeo, matBeaconCore, false);
  statusLed.rotation.x = Math.PI * 0.5;
  statusLed.position.set(L.frameHalfW, L.axleY + 0.032 * S, 0.056 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // Front tape-guide roller + cutter lip
  const guideBrktGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.115 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const brkt = makeMesh(`guide_bracket_${sx > 0 ? 'l' : 'r'}`, guideBrktGeo, matDarkIron);
    brkt.position.set(sx * L.frameHalfW, L.guideY, L.guideZ - 0.042 * S);
    animGroup.add(brkt);
  }
  guideBrktGeo.dispose();

  const rollerLen = L.frameHalfW * 2.04;
  const rollerGeo = makeLatheProfile([
    [0, -rollerLen * 0.5],
    [L.rGuide * 0.72, -rollerLen * 0.5],
    [L.rGuide * 0.72, -rollerLen * 0.44],
    [L.rGuide, -rollerLen * 0.42],
    [L.rGuide, rollerLen * 0.42],
    [L.rGuide * 0.72, rollerLen * 0.44],
    [L.rGuide * 0.72, rollerLen * 0.5],
    [0, rollerLen * 0.5]
  ], 14);
  const rollerMesh = markNamedPart(makeMesh('tape_guide_roller', rollerGeo, matSteel));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  rollerMesh.position.set(0, L.guideY, L.guideZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const cutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.reelW * 0.96, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.8));
  const cutterBar = makeMesh('tape_cutter_lip', cutterGeo, matBrass);
  cutterBar.position.set(0, L.guideY + L.rGuide + 0.016 * S, L.guideZ + 0.006 * S);
  cutterBar.rotation.x = 0.24;
  animGroup.add(cutterBar);
  cutterGeo.dispose();

  // --- 2. Optional Safety Strobe Beacon (Structure Knob) ---
  if (L.hasBeaconLight) {
    const bx = L.frameHalfW * 0.62;
    const by = L.archTopY + 0.006 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const ped = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matDarkIron));
    ped.position.set(bx, by + 0.012 * S, 0);
    animGroup.add(ped);
    pedGeo.dispose();

    const bezelGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.08, 0.024 * S], [L.rBeacon * 0.94, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const bezel = makeMesh('beacon_bezel', bezelGeo, matBrass);
    bezel.position.set(bx, by + 0.026 * S, 0);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.56, 0], [L.rBeacon * 0.52, 0.048 * S], [L.rBeacon * 0.34, 0.068 * S], [0, 0.072 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('beacon_lamp_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(bx, by + 0.052 * S, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.95, 0], [L.rBeacon * 0.92, 0.056 * S], [L.rBeacon * 0.74, 0.088 * S], [L.rBeacon * 0.42, 0.104 * S], [0, 0.108 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('beacon_lamp_dome', domeGeo, matBeaconGlass, false));
    beaconDome.position.set(bx, by + 0.050 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    for (const ang of [0, Math.PI * 0.5]) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rCage = L.rBeacon * 1.12;
      const cagePts = [
        [bx - ca * rCage, by + 0.042 * S, -sa * rCage],
        [bx - ca * rCage * 0.92, by + 0.132 * S, -sa * rCage * 0.92],
        [bx, by + 0.168 * S, 0],
        [bx + ca * rCage * 0.92, by + 0.132 * S, sa * rCage * 0.92],
        [bx + ca * rCage, by + 0.042 * S, sa * rCage]
      ];
      const cageGeo = makeTaperedTube(cagePts, 0.0055 * S, 14, 6, { capEnds: true });
      animGroup.add(makeMesh(`beacon_cage_${ang === 0 ? 'x' : 'z'}`, cageGeo, matSteel));
      cageGeo.dispose();
    }
  }

  // --- 3. Articulated Rotating Spool Drum (rotor_pivot -> rotor_spin_offset) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'reel_spool',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: unspoolAmount
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [unspoolAmount * Math.PI * 1.5, 0, 0] });

  const axleSpan = L.frameHalfW * 2.18;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [L.rAxle, -axleSpan * 0.5],
    [L.rAxle, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('spool_axle_shaft', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorOffset.add(axleMesh);
  axleGeo.dispose();

  const flangeThick = 0.022 * S;
  const flangeGeo = makeLatheProfile([
    [0, -flangeThick * 0.5],
    [L.rFlange * 0.94, -flangeThick * 0.5],
    [L.rFlange, -flangeThick * 0.25],
    [L.rFlange, flangeThick * 0.25],
    [L.rFlange * 0.94, flangeThick * 0.5],
    [L.rHub, flangeThick * 0.5],
    [L.rHub * 0.92, flangeThick * 0.85],
    [0, flangeThick * 0.85]
  ], 24);
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rFlange * 1.72, 0.026 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  let leftFlangeMesh = null;
  for (const sx of [-1, 1]) {
    const fl = markNamedPart(makeMesh(`spool_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFlange));
    fl.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fl.position.set(sx * (L.reelW * 0.5), 0, 0);
    rotorOffset.add(fl);
    if (sx > 0) leftFlangeMesh = fl;

    for (let si = 0; si < 2; si++) {
      const spoke = makeMesh(`spool_spoke_${sx > 0 ? 'l' : 'r'}_${si + 1}`, spokeGeo, matDarkIron);
      spoke.rotation.x = si * Math.PI * 0.5 + Math.PI * 0.25;
      spoke.position.set(sx * (L.reelW * 0.5 + flangeThick * 0.42), 0, 0);
      rotorOffset.add(spoke);
    }

    for (let ri = 0; ri < 4; ri++) {
      const ra = ri * Math.PI * 0.5;
      const rv = makeMesh(`spool_rivet_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.reelW * 0.5 + flangeThick * 0.52), Math.cos(ra) * L.rFlange * 0.72, Math.sin(ra) * L.rFlange * 0.72);
      rotorOffset.add(rv);
    }
  }
  flangeGeo.dispose();
  spokeGeo.dispose();
  rivetGeo.dispose();

  // Circular hub badge decal on left outer flange
  const matHubDecal = makeCanvasDecal('mat_spool_hub_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F5C400';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFE', cx, cy - 16, w * 0.62);
    ctx2d.fillStyle = '#F5C400';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('REEL', cx, cy + 20, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });
  if (leftFlangeMesh) {
    mountSurfaceDecal('spool_hub_badge', leftFlangeMesh, matHubDecal, [L.rHub * 1.65, L.rHub * 1.65], {
      face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorOffset
    });
  }

  // Wound caution tape roll
  const tapeRollW = L.reelW - flangeThick * 1.15;
  const tapeRollGeo = makeLatheProfile([
    [0, -tapeRollW * 0.5],
    [L.rTapeRoll * 0.96, -tapeRollW * 0.5],
    [L.rTapeRoll, -tapeRollW * 0.46],
    [L.rTapeRoll, tapeRollW * 0.46],
    [L.rTapeRoll * 0.96, tapeRollW * 0.5],
    [0, tapeRollW * 0.5]
  ], 24);
  const tapeRollMesh = markNamedPart(makeMesh('caution_tape_roll', tapeRollGeo, matTape));
  tapeRollMesh.rotation.z = -Math.PI * 0.5;
  rotorOffset.add(tapeRollMesh);
  tapeRollGeo.dispose();

  // Ratchet gear wheel on left inner axle
  const ratchetPts = makeCogPoints(12, L.rRatchet, L.rRatchet * 0.80, 0.46);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetMesh = markNamedPart(makeMesh('spool_ratchet_gear', ratchetGeo, matSteel));
  ratchetMesh.position.set(L.frameHalfW - 0.036 * S, 0, 0);
  rotorOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  // Side hand-crank arm + rotating grip knob (right side -X)
  const crankX = -(L.frameHalfW + 0.044 * S);
  const crankPts = [
    [-0.022 * S, 0.022 * S], [0.022 * S, 0.022 * S],
    [0.016 * S, -L.crankLen - 0.016 * S], [-0.016 * S, -L.crankLen - 0.016 * S]
  ];
  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankPts, 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const crankArm = markNamedPart(makeMesh('spool_crank_arm', crankArmGeo, matDarkIron));
  crankArm.position.set(crankX, 0, 0);
  rotorOffset.add(crankArm);
  crankArmGeo.dispose();

  const knobLen = 0.088 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.022 * S, knobLen * 0.25], [0.025 * S, knobLen * 0.72], [0.018 * S, knobLen], [0, knobLen]
  ], 14);
  const crankKnob = markNamedPart(makeMesh('spool_crank_knob', knobGeo, matGrip));
  crankKnob.rotation.z = Math.PI * 0.5;
  crankKnob.position.set(crankX - 0.008 * S, -L.crankLen, 0);
  rotorOffset.add(crankKnob);
  knobGeo.dispose();

  // --- 4. Articulated Safety Ratchet Brake Lever (lever_pivot -> lever_offset) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.frameHalfW + 0.034 * S, L.axleY + 0.046 * S, -0.042 * S], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: unspoolAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-unspoolAmount * 0.72, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const leverArm = makeMesh('brake_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0, 0.052 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.022 * S], [0.020 * S, 0.058 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('brake_lever_grip', leverGripGeo, matBrake));
  leverGrip.position.set(0, 0.095 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // --- 5. Skinned Trailing Caution Tape Ribbon ---
  const tailReach = (0.16 + unspoolAmount * 0.24) * S;
  const tapePts = [
    [0, L.axleY - L.rTapeRoll * 0.72, L.rTapeRoll * 0.56],
    [0, L.guideY + L.rGuide + 0.006 * S, L.guideZ - 0.015 * S],
    [0, L.guideY + L.rGuide + 0.005 * S, L.guideZ + tailReach * 0.35],
    [0, Math.max(0.075 * S, L.guideY - 0.055 * S), L.guideZ + tailReach * 0.72],
    [0, Math.max(0.045 * S, L.guideY - 0.105 * S), L.guideZ + tailReach]
  ];
  const tapeRig = makeSkinnedTube('caution_tape_ribbon', tapePts, L.tapeW * 0.5, matTape, {
    boneCount: 3,
    bonePrefix: 'tape_tail',
    parent: animGroup,
    pinRoot: true,
    profile: 'ribbon',
    aspect: 0.07,
    normalHint: [0, 1, 0],
    tubularSeg: 18,
    radialSeg: 8
  });
  tapeRig.mesh.receiveShadow = false;
  markNamedPart(tapeRig.mesh);

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.archTopY + L.rTube * 1.6, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.guideY + L.rGuide + 0.015 * S, L.guideZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.baseCrossY + 0.04 * S, -(L.baseHalfD * 0.82 + 0.025 * S)], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_reel_stand',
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