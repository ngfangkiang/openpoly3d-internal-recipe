// Asset: hanging_meat_hook | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Overhead timber-beam & forged-iron hanging meat hook with articulated pendulum shackle,
// interlocking chain links, 360-degree swivel collar, and selectable butcher/gambrel/barbed hook styles.

export const meta = {
  id: 'hanging_meat_hook',
  name: 'Hanging Meat Hook',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hanging_fixture', 'pendulum_swing', 'customizable_colorway'],
  sceneTags: ['dungeon', 'butcher', 'hook', 'chain', 'iron', 'medieval', 'prop', 'kitchen'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the forged hook belly curve for hanging provisions, lanterns, or loot sacks',
    top_stack: 'Top center of the overhead timber beam for mounting candles, chains, or ceiling props',
    slot_1: 'Swivel collar ring above the hook for attaching tags, charms, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'butcher_steel', 'crypt_bronze']
    },
    hookStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_butcher',
      options: ['single_butcher', 'double_gambrel', 'barbed_dungeon']
    },
    chainLinks: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasTrolleyPulley: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Butcher Trolley Hook',
      values: { colorway: 'forged_iron', hookStyle: 'single_butcher', chainLinks: 5, hasTrolleyPulley: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fixed Cellar Hook',
      values: { colorway: 'butcher_steel', hookStyle: 'single_butcher', chainLinks: 3, hasTrolleyPulley: false, swingAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Double Gambrel Rig',
      values: { colorway: 'butcher_steel', hookStyle: 'double_gambrel', chainLinks: 7, hasTrolleyPulley: true, swingAmount: 0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Crypt Rune Barbed Hook',
      values: { colorway: 'crypt_bronze', hookStyle: 'barbed_dungeon', chainLinks: 5, hasTrolleyPulley: true, swingAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Fixed Barbed Dungeon Hook',
      values: { colorway: 'forged_iron', hookStyle: 'barbed_dungeon', chainLinks: 4, hasTrolleyPulley: false, swingAmount: -0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'butcher_chopping_block',
    'wall_mounted_torch',
    'iron_dungeon_cage',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'butcher_steel', 'crypt_bronze'], 'forged_iron');
  const hookStyle = pick(options.hookStyle, ['single_butcher', 'double_gambrel', 'barbed_dungeon'], 'single_butcher');
  const chainLinks = clampInt(options.chainLinks, 3, 7, 5);
  const hasTrolleyPulley = options.hasTrolleyPulley !== undefined ? Boolean(options.hasTrolleyPulley) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, hookStyle, chainLinks, hasTrolleyPulley, swingAmount, nightMode, scale: scaleVal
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
    forged_iron:   { wood: '#7C5230', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', leather: '#5A3A22', rune: '#FF9E2C' },
    butcher_steel: { wood: '#8F7356', iron: '#454E59', steel: '#C8D2DC', brass: '#C98A4B', leather: '#6A472C', rune: '#00E5FF' },
    crypt_bronze:  { wood: '#4E3728', iron: '#4A433B', steel: '#9CA6AD', brass: '#CFA14E', leather: '#472E1E', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;

  const S = scaleVal;
  const beamW = (hasTrolleyPulley ? 0.78 : 0.62) * S;
  const beamH = 0.16 * S;
  const beamD = 0.18 * S;
  const linkPitch = 0.095 * S;
  const linkHalfH = 0.056 * S;
  const linkHalfW = 0.028 * S;
  const rLinkWire = 0.0135 * S;
  const shackleDrop = 0.095 * S;
  const chainLen = chainLinks * linkPitch;
  const swivelH = 0.115 * S;
  const hookDrop = (hookStyle === 'double_gambrel' ? 0.42 : 0.46) * S;
  const hingeY = hookDrop + swivelH + chainLen + shackleDrop + 0.03 * S;
  const rPulley = 0.078 * S;
  const pulleyY = hingeY + 0.125 * S;
  const railY = hasTrolleyPulley ? (pulleyY + rPulley - 0.012 * S) : (hingeY + 0.06 * S);
  const beamY = hasTrolleyPulley ? (railY + 0.135 * S + beamH * 0.5) : (hingeY + 0.095 * S + beamH * 0.5);
  const swingRad = swingAmount * 0.52;

  const L = strictLayout({
    S, beamW, beamH, beamD, linkPitch, linkHalfH, linkHalfW, rLinkWire,
    shackleDrop, chainLen, swivelH, hookDrop, hingeY, rPulley, pulleyY,
    railY, beamY, swingRad
  });

  const matWood = makeMat('mat_beam_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_iron_dark', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_hook', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather_wrap', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRune = makeMat('mat_rune_core', 'emissive_core', {
    color: pal.rune,
    roughness: 0.14,
    metalness: 0.15,
    emissive: pal.rune,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.rune,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.rune,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
    if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.iron);
    if (matByName.mat_steel_hook) matByName.mat_steel_hook.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(p.rune);
      setDayEmissive(matByName.mat_rune_core, p.rune, 0.16);
      setNightEmissive(matByName.mat_rune_core, p.rune, 1.35);
    }
  });

  // ---- Overhead Timber Beam & Forged Hardware (Static Mount) ----
  const mountGroup = makeGroup('overhead_mount_group');
  animGroup.add(mountGroup);

  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, { segments: 2, smoothness: 2.35 });
  const beamMesh = markNamedPart(makeMesh('overhead_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  mountGroup.add(beamMesh);
  beamGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.beamH + 0.016 * S, L.beamD + 0.016 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.position.set(sx * (L.beamW * 0.5 - 0.022 * S), L.beamY, 0);
    mountGroup.add(cap);

    for (const sz of [-1, 1]) {
      for (const sy of [-0.042, 0.042]) {
        const riv = makeMesh(`beam_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.beamW * 0.5 - 0.022 * S), L.beamY + sy * S, sz * (L.beamD * 0.5 + 0.008 * S));
        mountGroup.add(riv);
      }
    }
  }
  endCapGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_butcher_lot_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C46A';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #07', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('beam_lot_plate', beamMesh, matStampDecal, [0.22 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: mountGroup
  });

  if (hasTrolleyPulley) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.04 * S, 0.036 * S, 0.048 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
    const railMesh = markNamedPart(makeMesh('iron_track_rail', railGeo, matIron));
    railMesh.position.set(0, L.railY, 0);
    mountGroup.add(railMesh);
    railGeo.dispose();

    const bracketH = (L.beamY - L.beamH * 0.5) - L.railY + 0.05 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, bracketH, 0.072 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`rail_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.beamW * 0.34), L.railY + bracketH * 0.5 - 0.015 * S, 0);
      mountGroup.add(brk);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`rail_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        bolt.position.set(sx * (L.beamW * 0.34), L.railY + 0.022 * S, sz * 0.036 * S);
        mountGroup.add(bolt);
      }
    }
    bracketGeo.dispose();

    const pulleyProfile = [
      [0, -0.026 * S], [L.rPulley, -0.026 * S], [L.rPulley, -0.014 * S],
      [L.rPulley * 0.80, -0.009 * S], [L.rPulley * 0.80, 0.009 * S],
      [L.rPulley, 0.014 * S], [L.rPulley, 0.026 * S], [0, 0.026 * S]
    ];
    const pulleyGeo = makeLatheProfile(pulleyProfile, 22);
    const pulleyWheel = markNamedPart(makeMesh('trolley_pulley_wheel', pulleyGeo, matSteel));
    pulleyWheel.rotation.x = Math.PI * 0.5;
    pulleyWheel.position.set(0, L.pulleyY, 0);
    mountGroup.add(pulleyWheel);
    pulleyGeo.dispose();

    const yokePts = [
      [-0.052 * S, 0.045 * S], [0.052 * S, 0.045 * S],
      [0.036 * S, -0.145 * S], [-0.036 * S, -0.145 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    for (const sz of [-1, 1]) {
      const yoke = makeMesh(`trolley_yoke_${sz > 0 ? 'f' : 'b'}`, yokeGeo, matIron);
      yoke.position.set(0, L.pulleyY, sz * 0.036 * S);
      mountGroup.add(yoke);

      const hubStud = makeMesh(`trolley_hub_gem_${sz > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.018 * S, 0.021 * S, 0.016 * S, 10), matRune, false);
      hubStud.rotation.x = Math.PI * 0.5;
      hubStud.position.set(0, L.pulleyY, sz * 0.049 * S);
      mountGroup.add(hubStud);
    }
    yokeGeo.dispose();

    const axlePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.105 * S, 10);
    const axlePin = makeMesh('trolley_axle_pin', axlePinGeo, matBrass);
    axlePin.rotation.x = Math.PI * 0.5;
    axlePin.position.set(0, L.pulleyY, 0);
    mountGroup.add(axlePin);

    const clevisPin = makeMesh('trolley_clevis_pin', axlePinGeo, matBrass);
    clevisPin.rotation.x = Math.PI * 0.5;
    clevisPin.position.set(0, L.hingeY, 0);
    mountGroup.add(clevisPin);
    axlePinGeo.dispose();
  } else {
    const platePts = [
      [0, 0.085 * S], [0.115 * S, 0], [0, -0.085 * S], [-0.115 * S, 0]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.024 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 }));
    const ceilingPlate = markNamedPart(makeMesh('fixed_ceiling_plate', plateGeo, matIron));
    ceilingPlate.position.set(0, L.beamY - L.beamH * 0.5 - 0.006 * S, 0);
    mountGroup.add(ceilingPlate);
    plateGeo.dispose();

    const eyeStemGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.075 * S, 10);
    const eyeStem = makeMesh('fixed_eyebolt_stem', eyeStemGeo, matIron);
    eyeStem.position.set(0, L.hingeY + 0.055 * S, 0);
    mountGroup.add(eyeStem);
    eyeStemGeo.dispose();

    const eyeRingGeo = new THREE.TorusGeometry(0.036 * S, 0.012 * S, 8, 16);
    const eyeRing = markNamedPart(makeMesh('fixed_eyebolt_ring', eyeRingGeo, matSteel));
    eyeRing.position.set(0, L.hingeY + 0.015 * S, 0);
    mountGroup.add(eyeRing);
    eyeRingGeo.dispose();

    for (const sx of [-0.078, 0.078]) {
      const bolt = makeMesh(`plate_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bolt.position.set(sx * S, L.beamY - L.beamH * 0.5 - 0.018 * S, 0);
      mountGroup.add(bolt);
    }
  }
  rivetGeo.dispose();

  // ---- Articulated Pendulum Hinge (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-35, 35] },
    defaultOpenRatio: swingAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, L.swingRad] });

  // Forged U-Shackle gripping the hinge pin / eyebolt
  const shacklePts = [
    [0, 0.015 * S, -0.024 * S],
    [0, -0.022 * S, -0.034 * S],
    [0, -0.068 * S, -0.026 * S],
    [0, -L.shackleDrop, 0],
    [0, -0.068 * S, 0.026 * S],
    [0, -0.022 * S, 0.034 * S],
    [0, 0.015 * S, 0.024 * S]
  ];
  const shackleGeo = makeTaperedTube(shacklePts, 0.014 * S, 18, 10);
  const shackleMesh = markNamedPart(makeMesh('forged_shackle', shackleGeo, matIron));
  leverOffset.add(shackleMesh);
  shackleGeo.dispose();

  // Interlocking Forged Chain Links (Structure Knob: chainLinks)
  const linkPts = [
    [-L.linkHalfW,  L.linkHalfH * 0.45, 0],
    [-L.linkHalfW * 0.65, L.linkHalfH, 0],
    [ L.linkHalfW * 0.65, L.linkHalfH, 0],
    [ L.linkHalfW,  L.linkHalfH * 0.45, 0],
    [ L.linkHalfW, -L.linkHalfH * 0.45, 0],
    [ L.linkHalfW * 0.65, -L.linkHalfH, 0],
    [-L.linkHalfW * 0.65, -L.linkHalfH, 0],
    [-L.linkHalfW, -L.linkHalfH * 0.45, 0]
  ];
  const chainLinkGeo = makeTaperedTube(linkPts, L.rLinkWire, 20, 8, { closed: true });
  for (let i = 0; i < chainLinks; i++) {
    const linkMesh = makeMesh(`chain_link_${i + 1}`, chainLinkGeo, i % 2 === 0 ? matIron : matSteel);
    const yLink = -(L.shackleDrop + 0.032 * S + i * L.linkPitch);
    linkMesh.position.set(0, yLink, 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5) + (rand() - 0.5) * 0.06;
    leverOffset.add(linkMesh);
  }
  chainLinkGeo.dispose();

  // ---- 360-Degree Swivel Collar & Hook Pivot ----
  const swivelTopY = -(L.shackleDrop + 0.032 * S + (chainLinks - 1) * L.linkPitch + L.linkHalfH * 0.72);
  const swivelPivotY = swivelTopY - L.swivelH;

  const swivelProfile = [
    [0, 0.015 * S], [0.022 * S, 0.015 * S], [0.034 * S, -0.008 * S],
    [0.038 * S, -0.034 * S], [0.028 * S, -0.056 * S], [0.036 * S, -0.082 * S],
    [0.032 * S, -L.swivelH], [0, -L.swivelH]
  ];
  const swivelGeo = makeLatheProfile(swivelProfile, 16);
  const swivelBarrel = markNamedPart(makeMesh('swivel_barrel', swivelGeo, matBrass));
  swivelBarrel.position.set(0, swivelTopY, 0);
  leverOffset.add(swivelBarrel);
  swivelGeo.dispose();

  const runeBandGeo = new THREE.TorusGeometry(0.033 * S, 0.0065 * S, 8, 18);
  const runeBand = makeMesh('swivel_rune_band', runeBandGeo, matRune, false);
  runeBand.rotation.x = Math.PI * 0.5;
  runeBand.position.set(0, swivelTopY - 0.056 * S, 0);
  leverOffset.add(runeBand);
  runeBandGeo.dispose();

  const hookSwivelPivot = markNamedPart(mountPivotAtLocal('hook_swivel_pivot', leverOffset, [0, swivelPivotY, 0], {
    role: 'hook_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  // Forged collar shoulder at top of hook
  const collarGeo = makeLatheProfile([
    [0, 0.020 * S], [0.026 * S, 0.020 * S], [0.032 * S, -0.018 * S],
    [0.024 * S, -0.048 * S], [0, -0.048 * S]
  ], 14);
  const hookCollar = markNamedPart(makeMesh('hook_forged_collar', collarGeo, matIron));
  hookSwivelPivot.add(hookCollar);
  collarGeo.dispose();

  // Leather grip wrap around upper hook shank
  const wrapGeo = wrapRibbonOnSurface(0.021 * S, -0.135 * S, -0.042 * S, {
    turns: 4.5,
    samples: 44,
    thickness: 0.007 * S,
    width: 0.018 * S,
    embed: 0.002 * S,
    profile: 'strap'
  });
  const shankWrap = makeMesh('hook_leather_wrap', wrapGeo, matLeather);
  hookSwivelPivot.add(shankWrap);
  wrapGeo.dispose();

  let hookSocketPos = [0, -0.34 * S, 0.055 * S];

  if (hookStyle === 'double_gambrel') {
    const stemGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.14 * S, 10);
    const stem = makeMesh('gambrel_center_stem', stemGeo, matIron);
    stem.position.set(0, -0.105 * S, 0);
    hookSwivelPivot.add(stem);
    stemGeo.dispose();

    const barPts = [
      [-0.24 * S, -0.028 * S], [-0.14 * S, 0.034 * S], [0, 0.052 * S],
      [0.14 * S, 0.034 * S], [0.24 * S, -0.028 * S], [0.21 * S, -0.052 * S],
      [0.11 * S, -0.008 * S], [0, -0.004 * S], [-0.11 * S, -0.008 * S], [-0.21 * S, -0.052 * S]
    ];
    const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barPts, 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const gambrelBar = markNamedPart(makeMesh('gambrel_spreader_bar', barGeo, matIron));
    gambrelBar.position.set(0, -0.185 * S, 0);
    hookSwivelPivot.add(gambrelBar);
    barGeo.dispose();

    const hubBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.052 * S, 0.012 * S, { segments: 1, smoothness: 2.6 }));
    const hubBoss = makeMesh('gambrel_center_boss', hubBossGeo, matBrass);
    hubBoss.position.set(0, -0.165 * S, 0);
    hookSwivelPivot.add(hubBoss);
    hubBossGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideHookPts = [
        [sx * 0.215 * S, -0.215 * S, 0],
        [sx * 0.225 * S, -0.285 * S, 0],
        [sx * 0.215 * S, -0.355 * S, 0.025 * S],
        [sx * 0.185 * S, -0.405 * S, 0.072 * S],
        [sx * 0.145 * S, -0.395 * S, 0.118 * S],
        [sx * 0.125 * S, -0.335 * S, 0.132 * S],
        [sx * 0.120 * S, -0.285 * S, 0.115 * S]
      ];
      const sideHookRadii = [0.017 * S, 0.019 * S, 0.022 * S, 0.021 * S, 0.016 * S, 0.009 * S, 0.003 * S];
      const sideHookGeo = makeTaperedTube(sideHookPts, sideHookRadii, 24, 10);
      const sideHook = markNamedPart(makeMesh(`gambrel_hook_${sx > 0 ? 'l' : 'r'}`, sideHookGeo, matSteel));
      hookSwivelPivot.add(sideHook);
      sideHookGeo.dispose();
    }
    hookSocketPos = [0, -0.34 * S, 0.065 * S];
  } else {
    const hookPts = [
      [0, -0.025 * S, 0],
      [0, -0.145 * S, 0],
      [0, -0.255 * S, -0.024 * S],
      [0, -0.355 * S, -0.012 * S],
      [0, -0.435 * S, 0.042 * S],
      [0, -0.445 * S, 0.118 * S],
      [0, -0.395 * S, 0.175 * S],
      [0, -0.315 * S, 0.188 * S],
      [0, -0.248 * S, 0.162 * S]
    ];
    const hookRadii = [
      0.020 * S, 0.019 * S, 0.022 * S, 0.026 * S,
      0.028 * S, 0.024 * S, 0.017 * S, 0.0095 * S, 0.003 * S
    ];
    const mainHookGeo = makeTaperedTube(hookPts, hookRadii, 30, 12);
    const mainHook = markNamedPart(makeMesh('meat_hook_spine', mainHookGeo, matSteel));
    hookSwivelPivot.add(mainHook);
    mainHookGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.115 * S, 0.048 * S, 0.010 * S, { segments: 1, smoothness: 2.6 }));
    const spineRib = makeMesh('hook_reinforce_rib', spineRibGeo, matIron);
    spineRib.position.set(0, -0.215 * S, -0.014 * S);
    hookSwivelPivot.add(spineRib);
    spineRibGeo.dispose();

    if (hookStyle === 'barbed_dungeon') {
      const barbPts = [
        [0, -0.335 * S, 0.178 * S],
        [0, -0.365 * S, 0.128 * S],
        [0, -0.388 * S, 0.095 * S]
      ];
      const barbGeo = makeTaperedTube(barbPts, [0.012 * S, 0.008 * S, 0.0025 * S], 10, 8);
      const barbMesh = markNamedPart(makeMesh('hook_reverse_barb', barbGeo, matSteel));
      hookSwivelPivot.add(barbMesh);
      barbGeo.dispose();

      const spurPts = [
        [0, -0.385 * S, -0.008 * S],
        [0, -0.405 * S, -0.068 * S],
        [0, -0.378 * S, -0.112 * S]
      ];
      const spurGeo = makeTaperedTube(spurPts, [0.016 * S, 0.011 * S, 0.003 * S], 10, 8);
      const spurMesh = markNamedPart(makeMesh('hook_rear_spur', spurGeo, matIron));
      hookSwivelPivot.add(spurMesh);
      spurGeo.dispose();

      const gussetPts = [
        [-0.022 * S, 0.055 * S], [0.028 * S, 0.022 * S],
        [0.022 * S, -0.055 * S], [-0.028 * S, -0.022 * S]
      ];
      const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
      for (const sx of [-1, 1]) {
        const gusset = makeMesh(`hook_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matBrass);
        gusset.position.set(sx * 0.022 * S, -0.215 * S, -0.012 * S);
        hookSwivelPivot.add(gusset);
      }
      gussetGeo.dispose();
    }
    hookSocketPos = [0, -0.385 * S, 0.088 * S];
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', hookSwivelPivot, hookSocketPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', hookSwivelPivot, [0, -0.02 * S, 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(mountGroup, {
    name: 'col_overhead_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_hanging_hook',
    type: 'box',
    parentNode: leverOffset,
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