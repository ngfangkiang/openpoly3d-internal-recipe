// Asset: sleeping_pad_rolled | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'sleeping_pad_rolled',
  name: 'Rolled Sleeping Pad',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'portable_gear', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'sleeping_pad', 'bedroll', 'gear', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rolled pad for stacking small camp props or lanterns',
    clip_slot: 'Front-left compression strap loop for clipping carabiners or beacons',
    pack_mount: 'Rear center attachment point for strapping onto a hiking backpack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_pine',
      options: ['ranger_pine', 'alpine_amber', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.02
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGearClip: {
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
      label: 'Ranger Camp Pad',
      values: { colorway: 'ranger_pine', accentColor: '', padLength: 0.62, hasCarryHandle: true, hasGearClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Minimal Roll',
      values: { colorway: 'midnight_slate', accentColor: '', padLength: 0.50, hasCarryHandle: false, hasGearClip: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Double Pad',
      values: { colorway: 'alpine_amber', accentColor: '', padLength: 0.78, hasCarryHandle: true, hasGearClip: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Trail Beacon Pad',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', padLength: 0.64, hasCarryHandle: true, hasGearClip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Strapless Roll',
      values: { colorway: 'alpine_amber', accentColor: '#FF9E2C', padLength: 0.70, hasCarryHandle: false, hasGearClip: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_dome_tent',
    'brass_camp_lantern',
    'hiking_backpack_rolled',
    'campfire_log_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_pine', 'alpine_amber', 'midnight_slate'], 'ranger_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padLength = clamp(options.padLength, 0.50, 0.78, 0.62);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasGearClip = options.hasGearClip !== undefined ? Boolean(options.hasGearClip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padLength, hasCarryHandle, hasGearClip, nightMode, scale: scaleVal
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
    ranger_pine:    { shell: '#3B7A57', foam: '#E8DCC4', strap: '#5A3A22', rubber: '#323842', metal: '#D4A24C', clip: '#C93B4B', glow: '#FF9E2C' },
    alpine_amber:   { shell: '#D97B29', foam: '#3B424D', strap: '#4E3422', rubber: '#2C313A', metal: '#C6B38E', clip: '#2F6FD6', glow: '#FF9E2C' },
    midnight_slate: { shell: '#3E536E', foam: '#DCE4EC', strap: '#3A3E48', rubber: '#262B33', metal: '#B8C4D0', clip: '#D4A24C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = padLength * S;
  const halfLen = len * 0.5;
  const rPad = 0.105 * S;
  const strapX = halfLen * 0.54;
  const strapW = 0.036 * S;
  const strapThick = 0.008 * S;
  const rollCenterY = rPad + strapThick;
  const buckleAng = 0.52;
  const rearSliderAng = Math.PI - 0.36;
  const valveX = halfLen * 0.80;
  const valveAng = 0.92;
  const L = strictLayout({
    S, len, halfLen, rPad, strapX, strapW, strapThick, rollCenterY,
    buckleAng, rearSliderAng, valveX, valveAng,
    hasCarryHandle: hasCarryHandle ? 1 : 0,
    hasGearClip: hasGearClip ? 1 : 0
  });

  const matShell = makeMat('mat_pad_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matFoam = makeMat('mat_pad_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.45
  });
  const matStrap = makeMat('mat_pad_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.60
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.50
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClip = makeMat('mat_pad_clip', 'metal_hardware', {
    color: pal.clip, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBeaconGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_shell) matByName.mat_pad_shell.color.set(p.shell);
    if (matByName.mat_pad_foam) matByName.mat_pad_foam.color.set(p.foam);
    if (matByName.mat_pad_strap) matByName.mat_pad_strap.color.set(p.strap);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_clip) matByName.mat_pad_clip.color.set(p.clip);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.35);
    }
  });

  // Primary rolled pad body with pinched cinch waists and recessed end cavities
  const rollProfile = [
    [0, -L.halfLen + 0.008 * S],
    [L.rPad * 0.80, -L.halfLen + 0.008 * S],
    [L.rPad * 0.87, -L.halfLen],
    [L.rPad * 0.96, -L.halfLen + 0.012 * S],
    [L.rPad * 1.01, -L.halfLen + 0.032 * S],
    [L.rPad * 1.00, -L.strapX - L.strapW * 0.88],
    [L.rPad * 0.92, -L.strapX - L.strapW * 0.34],
    [L.rPad * 0.92, -L.strapX + L.strapW * 0.34],
    [L.rPad * 1.01, -L.strapX + L.strapW * 0.88],
    [L.rPad * 1.03, 0],
    [L.rPad * 1.01, L.strapX - L.strapW * 0.88],
    [L.rPad * 0.92, L.strapX - L.strapW * 0.34],
    [L.rPad * 0.92, L.strapX + L.strapW * 0.34],
    [L.rPad * 1.00, L.strapX + L.strapW * 0.88],
    [L.rPad * 1.01, L.halfLen - 0.032 * S],
    [L.rPad * 0.96, L.halfLen - 0.012 * S],
    [L.rPad * 0.87, L.halfLen],
    [L.rPad * 0.80, L.halfLen - 0.008 * S],
    [0, L.halfLen - 0.008 * S]
  ];
  const rollGeo = makeLatheProfile(rollProfile, lodSeg(26, 16), null, 38);
  const rollMesh = markNamedPart(makeMesh('pad_roll_body', rollGeo, matShell));
  rollMesh.position.set(0, L.rollCenterY, 0);
  rollMesh.rotation.z = -Math.PI * 0.5;
  animGroup.add(rollMesh);
  rollGeo.dispose();

  // Recessed foam spiral coils and inner core plugs on both ends
  const corePlugGeo = new THREE.SphereGeometry(L.rPad * 0.14, 10, 8);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const spiralPts = [];
    const spiralSteps = 26;
    const turns = 2.65;
    for (let i = 0; i <= spiralSteps; i++) {
      const t = i / spiralSteps;
      const a = t * turns * Math.PI * 2 * sx;
      const rSpiral = L.rPad * (0.14 + 0.67 * t);
      spiralPts.push([
        sx * (L.halfLen - 0.002 * S),
        L.rollCenterY + Math.sin(a) * rSpiral,
        Math.cos(a) * rSpiral
      ]);
    }
    const spiralGeo = makeTaperedTube(spiralPts, 0.0075 * S, lodSeg(28, 18), lodSeg(7, 5), {
      profile: 'strap', aspect: 0.72, normalHint: [1, 0, 0]
    });
    const spiralMesh = markNamedPart(makeMesh(`pad_spiral_${sideTag}`, spiralGeo, matFoam));
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    const corePlug = makeMesh(`pad_core_plug_${sideTag}`, corePlugGeo, matRubber);
    corePlug.scale.set(0.32, 1.0, 1.0);
    corePlug.position.set(sx * (L.halfLen - 0.005 * S), L.rollCenterY, 0);
    animGroup.add(corePlug);
  }
  corePlugGeo.dispose();

  // Outer rolled edge overlap seam along front-lower arc
  const flapGeo = makeRoundedBox(L.len - 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
  const flapMesh = markNamedPart(makeMesh('pad_outer_flap', flapGeo, matShell));
  flapMesh.position.set(0, L.rollCenterY - L.rPad * 0.45, L.rPad * 0.86);
  flapMesh.rotation.x = 0.48;
  animGroup.add(flapMesh);
  flapGeo.dispose();

  // Quilted thermal baffle ribs across center span
  const baffleLen = L.strapX * 1.56;
  const baffleGeo = makeRoundedBox(baffleLen, 0.013 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const baffleAngles = [0.95, 1.62, 2.28, 2.95, 3.62, -0.82];
  for (let i = 0; i < baffleAngles.length; i++) {
    const a = baffleAngles[i];
    const rib = makeMesh(`pad_baffle_rib_${i + 1}`, baffleGeo, matShell);
    rib.position.set(0, L.rollCenterY + Math.sin(a) * (L.rPad * 0.995), Math.cos(a) * (L.rPad * 0.995));
    rib.rotation.x = -a;
    animGroup.add(rib);
  }
  baffleGeo.dispose();

  // Twin compression cinch straps, front quick-release buckles, strap tails & rear sliders
  const rLoop = L.rPad * 0.955;
  const buckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.24, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const buckleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.34, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const rearSliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.22, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const xPos = sx * L.strapX;

    const loopPts = [];
    const loopSegs = 24;
    for (let i = 0; i < loopSegs; i++) {
      const a = (i / loopSegs) * Math.PI * 2;
      loopPts.push([xPos, L.rollCenterY + Math.sin(a) * rLoop, Math.cos(a) * rLoop]);
    }
    const strapGeo = makeTaperedTube(loopPts, 0.0072 * S, lodSeg(26, 16), lodSeg(8, 6), {
      closed: true, profile: 'strap', aspect: 2.5, normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`pad_strap_${sideTag}`, strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const rBuckle = L.rPad * 0.985;
    const bx = xPos;
    const by = L.rollCenterY + Math.sin(L.buckleAng) * rBuckle;
    const bz = Math.cos(L.buckleAng) * rBuckle;

    const buckleBase = markNamedPart(makeMesh(`pad_buckle_${sideTag}`, buckleBaseGeo, matRubber));
    buckleBase.position.set(bx, by, bz);
    buckleBase.rotation.x = -L.buckleAng;
    animGroup.add(buckleBase);

    const buckleBar = makeMesh(`pad_buckle_bar_${sideTag}`, buckleBarGeo, matMetal);
    buckleBar.position.set(
      bx,
      L.rollCenterY + Math.sin(L.buckleAng + 0.04) * (rBuckle + 0.006 * S),
      Math.cos(L.buckleAng + 0.04) * (rBuckle + 0.006 * S)
    );
    buckleBar.rotation.x = -L.buckleAng;
    animGroup.add(buckleBar);

    const tailPts = [];
    for (let tIdx = 0; tIdx <= 4; tIdx++) {
      const u = tIdx / 4;
      const a = (L.buckleAng - 0.14) - u * 0.56;
      const rTail = L.rPad * (0.995 + 0.035 * u * u);
      tailPts.push([bx, L.rollCenterY + Math.sin(a) * rTail, Math.cos(a) * rTail]);
    }
    const tailGeo = makeTaperedTube(tailPts, 0.0052 * S, 10, 6, {
      profile: 'strap', aspect: 2.4, normalHint: [1, 0, 0]
    });
    const tailMesh = makeMesh(`pad_strap_tail_${sideTag}`, tailGeo, matStrap);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const rearSlider = makeMesh(`pad_rear_slider_${sideTag}`, rearSliderGeo, matMetal);
    rearSlider.position.set(
      bx,
      L.rollCenterY + Math.sin(L.rearSliderAng) * (L.rPad * 0.98),
      Math.cos(L.rearSliderAng) * (L.rPad * 0.98)
    );
    rearSlider.rotation.x = -L.rearSliderAng;
    animGroup.add(rearSlider);
  }
  buckleBaseGeo.dispose();
  buckleBarGeo.dispose();
  rearSliderGeo.dispose();

  // Self-inflating twist air valve assembly on +X top-front shoulder (asymmetric hero accent)
  const valveGroup = new THREE.Group();
  valveGroup.name = 'pad_valve_assembly';
  valveGroup.position.set(
    L.valveX,
    L.rollCenterY + Math.sin(L.valveAng) * (L.rPad * 0.93),
    Math.cos(L.valveAng) * (L.rPad * 0.93)
  );
  valveGroup.rotation.x = Math.PI * 0.5 - L.valveAng;
  animGroup.add(valveGroup);

  const valveCollarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S],
    [0.015 * S, 0.013 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10), null, 35);
  const valveCollar = markNamedPart(makeMesh('pad_valve_collar', valveCollarGeo, matRubber));
  valveGroup.add(valveCollar);
  valveCollarGeo.dispose();

  const valveNozzleGeo = makeLatheProfile([
    [0, 0.018 * S], [0.013 * S, 0.018 * S], [0.0145 * S, 0.026 * S],
    [0.0145 * S, 0.036 * S], [0.011 * S, 0.040 * S], [0, 0.040 * S]
  ], lodSeg(14, 10), null, 30);
  const valveNozzle = markNamedPart(makeMesh('pad_valve_nozzle', valveNozzleGeo, matMetal));
  valveGroup.add(valveNozzle);
  valveNozzleGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [0.012 * S, 0.014 * S, 0],
    [0.024 * S, 0.022 * S, 0.008 * S],
    [0.026 * S, 0.034 * S, 0.004 * S],
    [0.012 * S, 0.036 * S, 0]
  ], 0.0032 * S, 10, 6, { profile: 'round' });
  const valveTether = makeMesh('pad_valve_tether', tetherGeo, matRubber);
  valveGroup.add(valveTether);
  tetherGeo.dispose();

  // Optional top carry handle bridge with padded grip sleeve & brass rivets
  if (hasCarryHandle) {
    const handlePts = [
      [-L.strapX, L.rollCenterY + L.rPad * 0.90, 0],
      [-L.strapX * 0.65, L.rollCenterY + L.rPad * 1.38, 0],
      [0, L.rollCenterY + L.rPad * 1.46, 0],
      [L.strapX * 0.65, L.rollCenterY + L.rPad * 1.38, 0],
      [L.strapX, L.rollCenterY + L.rPad * 0.90, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0058 * S, lodSeg(18, 12), 8, {
      profile: 'strap', aspect: 2.3, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('pad_carry_handle', handleGeo, matStrap));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(0.135 * S, 0.026 * S, 0.034 * S, 0.009 * S, 2, 2.4);
    const gripMesh = markNamedPart(makeMesh('pad_handle_grip', gripGeo, matRubber));
    gripMesh.position.set(0, L.rollCenterY + L.rPad * 1.45, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const rivet = makeMesh(`pad_handle_rivet_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matMetal);
      rivet.position.set(sx * L.strapX, L.rollCenterY + L.rPad * 0.98, 0);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();
  }

  // Optional carabiner gear clip & glowing camp safety beacon on left strap
  if (hasGearClip) {
    const dRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, 14);
    const dRingL = markNamedPart(makeMesh('pad_d_ring_l', dRingGeo, matMetal));
    dRingL.position.set(-L.strapX, L.rollCenterY - 0.008 * S, L.rPad * 0.99);
    dRingL.rotation.y = Math.PI * 0.5;
    animGroup.add(dRingL);
    dRingGeo.dispose();

    const clipGroup = new THREE.Group();
    clipGroup.name = 'pad_carabiner_group';
    clipGroup.position.set(-L.strapX - 0.008 * S, L.rollCenterY - 0.022 * S, L.rPad * 1.07);
    clipGroup.rotation.set(0.12, -0.22, -0.14);
    animGroup.add(clipGroup);

    const carabinerPts = [
      [0, 0.016 * S, 0],
      [-0.018 * S, 0.008 * S, 0],
      [-0.020 * S, -0.022 * S, 0],
      [-0.008 * S, -0.044 * S, 0],
      [0.012 * S, -0.042 * S, 0],
      [0.018 * S, -0.014 * S, 0],
      [0.014 * S, 0.010 * S, 0]
    ];
    const carabinerGeo = makeTaperedTube(carabinerPts, 0.0052 * S, 18, 8, { closed: true, profile: 'round' });
    const carabinerMesh = markNamedPart(makeMesh('pad_carabiner', carabinerGeo, matClip));
    clipGroup.add(carabinerMesh);
    carabinerGeo.dispose();

    const gateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.030 * S, 0.009 * S, 0.003 * S, 1, 2.8));
    const gateMesh = makeMesh('pad_carabiner_gate', gateGeo, matMetal);
    gateMesh.position.set(0.016 * S, -0.014 * S, 0);
    gateMesh.rotation.z = 0.10;
    clipGroup.add(gateMesh);
    gateGeo.dispose();

    const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.016 * S, 0.007 * S, 2, 2.4));
    const beaconBody = markNamedPart(makeMesh('pad_beacon_housing', beaconBodyGeo, matRubber));
    beaconBody.position.set(-0.002 * S, -0.056 * S, 0.006 * S);
    clipGroup.add(beaconBody);
    beaconBodyGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.011 * S, 0.005 * S], [0.006 * S, 0.008 * S], [0, 0.009 * S]
    ], 12, null, 45);
    const beaconLens = markNamedPart(makeMesh('pad_beacon_lens', beaconLensGeo, matBeaconGlow, false));
    beaconLens.rotation.x = Math.PI * 0.5;
    beaconLens.position.set(-0.002 * S, -0.056 * S, 0.013 * S);
    clipGroup.add(beaconLens);
    beaconLensGeo.dispose();
  }

  // Woven mountain brand patch decal on front center between compression straps
  const matPatchDecal = makeCanvasDecal('mat_pad_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26302B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8DCC4';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 76);
    ctx2d.lineTo(90, 26);
    ctx2d.lineTo(132, 68);
    ctx2d.lineTo(166, 36);
    ctx2d.lineTo(214, 76);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP R-4.5', w * 0.5, h - 28, w - 36);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('pad_brand_patch', rollMesh, matPatchDecal, [0.125 * S, 0.064 * S], {
    face: '+z',
    offsetUV: [0, 0.016 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.rollCenterY + L.rPad + (hasCarryHandle ? 0.058 * S : 0.008 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('clip_slot', animGroup, [-L.strapX, L.rollCenterY, L.rPad + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('pack_mount', animGroup, [0, L.rollCenterY, -L.rPad - 0.010 * S], [0, Math.PI, 0], {
    accepts: ['backpack'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_sleeping_pad',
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