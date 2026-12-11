// Asset: creepy_iron_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Crooked gothic wrought-iron street lamp on octagonal stone plinth with swinging lantern cage(s)
// Rig: static_diorama + autonomous swinging lantern_pivot & core_pivot | Day/Night spectral flame

export const meta = {
  id: 'creepy_iron_lamp',
  name: 'Creepy Wrought Iron Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'lantern', 'gothic', 'creepy', 'iron', 'spooky', 'streetlamp', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Inside the primary swinging lantern cage for spectral flame, sparks, or moth particles',
    top_stack: 'Crown finial perch at top of the wrought-iron post for a raven or floating wisp',
    slot_1: 'Front stone plinth ledge for resting a skull, candle, or small offering'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'haunted_iron',
      options: ['haunted_iron', 'verdigris_crypt', 'blood_gothic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 3.8,
      step: 0.1
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasGothicSpikes: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Haunted Iron Lamp',
      values: { colorway: 'haunted_iron', accentColor: '', lampHeight: 3.1, lanternCount: 'single', hasGothicSpikes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Crypt Post',
      values: { colorway: 'verdigris_crypt', accentColor: '', lampHeight: 2.4, lanternCount: 'single', hasGothicSpikes: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Twin-Arm Gothic Lamp',
      values: { colorway: 'blood_gothic', accentColor: '', lampHeight: 3.8, lanternCount: 'double', hasGothicSpikes: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spectral Night Beacon',
      values: { colorway: 'haunted_iron', accentColor: '#00E5FF', lampHeight: 3.2, lanternCount: 'single', hasGothicSpikes: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdigris Twin Lantern',
      values: { colorway: 'verdigris_crypt', accentColor: '#A8FF3E', lampHeight: 2.9, lanternCount: 'double', hasGothicSpikes: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wrought_iron_grave_fence',
    'hanging_crypt_brazier',
    'gothic_stone_gargoyle_plinth',
    'cursed_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['haunted_iron', 'verdigris_crypt', 'blood_gothic'], 'haunted_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.4, 3.8, 3.1);
  const lanternCount = pick(options.lanternCount, ['single', 'double'], 'single');
  const hasGothicSpikes = options.hasGothicSpikes !== undefined ? Boolean(options.hasGothicSpikes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, lanternCount, hasGothicSpikes, nightMode, scale: scaleVal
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
    haunted_iron: {
      stone: '#5B606B',
      iron: '#2B3038',
      trim: '#8A7858',
      glass: '#9AD2C8',
      flame: '#FF9E2C',
      decalBg: '#232830',
      decalFg: '#C7B08A'
    },
    verdigris_crypt: {
      stone: '#525E5B',
      iron: '#2C3D3A',
      trim: '#5C8A7A',
      glass: '#8FD9C6',
      flame: '#64FFDA',
      decalBg: '#1F2D2A',
      decalFg: '#9ED4C2'
    },
    blood_gothic: {
      stone: '#4E4A54',
      iron: '#2A2229',
      trim: '#B87A4B',
      glass: '#D9A6B2',
      flame: '#FF3B6B',
      decalBg: '#261B22',
      decalFg: '#E2A679'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.haunted_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.34 * S;
  const pedestalH = 0.52 * S;
  const pedestalTopY = plinthH + pedestalH;
  const rPedestal = 0.165 * S;
  const postTopY = totalH - 0.18 * S;
  const rShaftBot = 0.068 * S;
  const rShaftTop = 0.044 * S;
  const armStartY = postTopY - 0.16 * S;
  const armPeakY = totalH + 0.06 * S;
  const armReachZ = 0.62 * S;
  const hookEyeY = postTopY - 0.08 * S;
  const chainDrop = 0.15 * S;
  const cageH = 0.36 * S;
  const rLanternTop = 0.145 * S;
  const rLanternBot = 0.095 * S;
  const rGlassTop = 0.118 * S;
  const rGlassBot = 0.076 * S;
  const rFlame = 0.036 * S;
  const isDouble = lanternCount === 'double';

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, pedestalH, pedestalTopY, rPedestal,
    postTopY, rShaftBot, rShaftTop, armStartY, armPeakY, armReachZ,
    hookEyeY, chainDrop, cageH, rLanternTop, rLanternBot, rGlassTop, rGlassBot, rFlame,
    isDouble
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.haunted_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, 0.32);
      setNightEmissive(matByName.mat_lamp_flame, fHex, 1.55);
    }
  });

  // 1. Octagonal weathered stone plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.38],
    [L.rPlinth * 0.86, L.plinthH * 0.52],
    [L.rPlinth * 0.84, L.plinthH * 0.88],
    [L.rPlinth * 0.74, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Cast-iron Gothic pedestal urn
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rPedestal * 1.18, L.plinthH - 0.015 * S],
    [L.rPedestal * 1.14, L.plinthH + 0.07 * S],
    [L.rPedestal * 0.92, L.plinthH + 0.14 * S],
    [L.rPedestal * 0.86, L.plinthH + L.pedestalH * 0.68],
    [L.rPedestal * 1.02, L.plinthH + L.pedestalH * 0.82],
    [L.rPedestal * 0.72, L.pedestalTopY],
    [0, L.pedestalTopY]
  ], 8));
  const pedMesh = markNamedPart(makeMesh('lamp_iron_pedestal', pedGeo, matIron));
  pedMesh.rotation.y = Math.PI / 8;
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // 4 forged iron claw buttresses anchoring pedestal to stone plinth
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.0, 0.0],
    [0.14 * S, 0.0],
    [0.12 * S, 0.07 * S],
    [0.065 * S, 0.22 * S],
    [0.025 * S, 0.36 * S],
    [0.0, 0.38 * S]
  ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const buttress = makeMesh(`lamp_claw_buttress_${i + 1}`, buttressGeo, matIron);
    const dist = L.rPedestal * 0.72;
    buttress.position.set(Math.sin(ang) * dist, L.plinthH - 0.01 * S, Math.cos(ang) * dist);
    buttress.rotation.y = ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Front pedestal foundry plaque + rear inspection hatch (4-view detail)
  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.032 * S, 0.007 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('lamp_front_plaque', plaqueHostGeo, matTrim));
  frontPlaque.position.set(0, L.plinthH + L.pedestalH * 0.44, L.rPedestal * 0.86);
  animGroup.add(frontPlaque);

  const rearHatch = makeMesh('lamp_rear_hatch', plaqueHostGeo, matIron);
  rearHatch.position.set(0, L.plinthH + L.pedestalH * 0.44, -L.rPedestal * 0.86);
  animGroup.add(rearHatch);
  plaqueHostGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.57, h * 0.33, 15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD XIII', w * 0.5, h * 0.74, w - 36);
  }, { width: 192, height: 224, roughness: 0.42, metalness: 0.3 });
  mountSurfaceDecal('lamp_ward_decal', frontPlaque, matPlaqueDecal, [0.115 * S, 0.132 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Chunky domed rivets on rear hatch & pedestal collar
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [rIdx, rx, ry] of [
    [1, -0.048, 0.052], [2, 0.048, 0.052], [3, -0.048, -0.052], [4, 0.048, -0.052]
  ]) {
    const rv = makeMesh(`lamp_hatch_rivet_${rIdx}`, rivetGeo, matTrim);
    rv.position.set(rx * S, L.plinthH + L.pedestalH * 0.44 + ry * S, -L.rPedestal * 0.86 - 0.018 * S);
    animGroup.add(rv);
  }
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rv = makeMesh(`lamp_base_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(ang) * L.rPedestal * 1.13, L.plinthH + 0.05 * S, Math.cos(ang) * L.rPedestal * 1.13);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Crooked Gothic tapered wrought-iron shaft
  const shaftSpan = L.postTopY - L.pedestalTopY;
  const shaftPts = [
    [0, L.pedestalTopY - 0.04 * S, 0],
    [0.012 * S, L.pedestalTopY + shaftSpan * 0.28, -0.014 * S],
    [-0.026 * S, L.pedestalTopY + shaftSpan * 0.58, 0.018 * S],
    [0.010 * S, L.pedestalTopY + shaftSpan * 0.84, 0.006 * S],
    [0, L.postTopY, 0]
  ];
  const shaftRadii = [
    L.rShaftBot,
    L.rShaftBot * 0.90,
    L.rShaftBot * 0.80,
    L.rShaftTop * 1.08,
    L.rShaftTop
  ];
  const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 20, 8, { capEnds: true });
  const shaftMesh = markNamedPart(makeMesh('lamp_iron_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Decorative cast-iron collar rings along the shaft
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rShaftBot * 1.24, -0.036 * S],
    [L.rShaftBot * 1.48, -0.012 * S],
    [L.rShaftBot * 1.48, 0.012 * S],
    [L.rShaftBot * 1.24, 0.036 * S],
    [0, 0.036 * S]
  ], 10));
  const collarFracs = [
    { name: 'lamp_collar_mid', x: -0.014 * S, y: L.pedestalTopY + shaftSpan * 0.46, z: 0.006 * S, s: 1.0 },
    { name: 'lamp_collar_upper', x: 0.008 * S, y: L.pedestalTopY + shaftSpan * 0.82, z: 0.005 * S, s: 0.88 }
  ];
  for (const col of collarFracs) {
    const cm = makeMesh(col.name, collarGeo, matTrim);
    cm.position.set(col.x, col.y, col.z);
    cm.scale.set(col.s, 1, col.s);
    animGroup.add(cm);
  }
  collarGeo.dispose();

  // Top Gothic crown cap & finial spire
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postTopY - 0.03 * S],
    [L.rShaftTop * 1.45, L.postTopY - 0.02 * S],
    [L.rShaftTop * 1.85, L.postTopY + 0.025 * S],
    [L.rShaftTop * 1.15, L.postTopY + 0.075 * S],
    [L.rShaftTop * 0.42, L.postTopY + 0.14 * S],
    [0, L.postTopY + 0.24 * S]
  ], 8));
  const crownMesh = markNamedPart(makeMesh('lamp_post_crown', crownGeo, matTrim));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Horizontal wrought-iron ladder rest crossbar (classic creepy streetlamp silhouette)
  const crossY = L.pedestalTopY + shaftSpan * 0.68;
  const crossbar = makeStrutBetween(
    'lamp_ladder_crossbar',
    [-0.24 * S, crossY, 0.01 * S],
    [0.24 * S, crossY, 0.01 * S],
    0.016 * S,
    matIron,
    { radialSeg: 8, parent: animGroup }
  );
  const crossKnobGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  for (const [kIdx, sx] of [[1, -1], [2, 1]]) {
    const knob = makeMesh(`lamp_crossbar_knob_${kIdx}`, crossKnobGeo, matTrim);
    knob.position.set(sx * 0.245 * S, crossY, 0.01 * S);
    animGroup.add(knob);
  }
  crossKnobGeo.dispose();

  // Helper to build a cantilevered gooseneck arm + S-scroll brace + swinging Gothic lantern cage
  function buildLanternArmAssembly(dirZ, suffix, isPrimary) {
    const armPts = [
      [0, L.armStartY, -dirZ * 0.02 * S],
      [0, L.armStartY + 0.14 * S, dirZ * L.armReachZ * 0.24],
      [0, L.armPeakY, dirZ * L.armReachZ * 0.62],
      [0, L.armPeakY - 0.04 * S, dirZ * L.armReachZ * 0.94],
      [0, L.hookEyeY + 0.04 * S, dirZ * L.armReachZ],
      [0, L.hookEyeY, dirZ * (L.armReachZ - 0.02 * S)]
    ];
    const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.028 * S, 0.024 * S, 0.020 * S, 0.016 * S, 0.014 * S], 18, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${suffix}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Wrought-iron S-scroll gusset supporting the arm
    const scrollPts = [
      [0, L.armStartY - 0.34 * S, -dirZ * 0.015 * S],
      [0, L.armStartY - 0.26 * S, dirZ * L.armReachZ * 0.30],
      [0, L.armStartY - 0.06 * S, dirZ * L.armReachZ * 0.20],
      [0, L.armStartY + 0.10 * S, dirZ * L.armReachZ * 0.44],
      [0, L.armPeakY - 0.02 * S, dirZ * L.armReachZ * 0.56]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.014 * S, 16, 6, { capEnds: true });
    const scrollMesh = makeMesh(`lamp_scroll_brace_${suffix}`, scrollGeo, matTrim);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    // Hook eye ring at arm tip
    const hookRing = makeMesh(`lamp_hook_ring_${suffix}`, new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 12), matTrim);
    hookRing.position.set(0, L.hookEyeY, dirZ * L.armReachZ);
    hookRing.rotation.y = Math.PI / 2;
    animGroup.add(hookRing);

    // Swinging lantern pivot (Zeroed Rest Pose)
    const pivotName = isPrimary ? 'lantern_pivot' : 'lantern_rear_pivot';
    const lanternPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.hookEyeY, dirZ * L.armReachZ], {
      role: 'lantern_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-24, 24], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.42 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, `lantern_sway_offset_${suffix}`, {
      rot: [0, 0, 0]
    });

    // Twin interlocking chain links bridging hook eye to lantern cap
    const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 6, 12);
    const link1 = makeMesh(`lantern_chain_a_${suffix}`, linkGeo, matIron);
    link1.position.set(0, -0.035 * S, 0);
    link1.scale.set(0.75, 1.35, 1.0);
    lanternOffset.add(link1);

    const link2 = makeMesh(`lantern_chain_b_${suffix}`, linkGeo, matIron);
    link2.position.set(0, -0.088 * S, 0);
    link2.rotation.y = Math.PI / 2;
    link2.scale.set(0.75, 1.35, 1.0);
    lanternOffset.add(link2);
    linkGeo.dispose();

    const hoodTopY = -L.chainDrop + 0.03 * S;
    const rimTopY = -L.chainDrop - 0.14 * S;
    const trayBotY = rimTopY - L.cageH;

    // Gothic hexagonal spired lantern hood
    const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, hoodTopY + 0.05 * S],
      [0.028 * S, hoodTopY],
      [0.068 * S, hoodTopY - 0.045 * S],
      [L.rLanternTop * 0.92, rimTopY + 0.035 * S],
      [L.rLanternTop * 1.16, rimTopY],
      [L.rLanternTop * 1.04, rimTopY - 0.024 * S],
      [0, rimTopY - 0.024 * S]
    ], 6)));
    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${suffix}`, hoodGeo, matIron));
    lanternOffset.add(hoodMesh);
    hoodGeo.dispose();

    // Bottom hexagonal drip pan & dangling iron spike finial
    const trayGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, trayBotY + 0.02 * S],
      [L.rLanternBot * 1.12, trayBotY + 0.02 * S],
      [L.rLanternBot * 1.18, trayBotY - 0.012 * S],
      [L.rLanternBot * 0.65, trayBotY - 0.055 * S],
      [0.022 * S, trayBotY - 0.095 * S],
      [0, trayBotY - 0.175 * S]
    ], 6)));
    const trayMesh = markNamedPart(makeMesh(`lantern_tray_${suffix}`, trayGeo, matIron));
    lanternOffset.add(trayMesh);
    trayGeo.dispose();

    // 6 angled iron cage mullions bridging hood rim to bottom tray
    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3;
      const pTop = [Math.sin(ang) * L.rLanternTop * 0.98, rimTopY - 0.01 * S, Math.cos(ang) * L.rLanternTop * 0.98];
      const pBot = [Math.sin(ang) * L.rLanternBot * 1.02, trayBotY + 0.01 * S, Math.cos(ang) * L.rLanternBot * 1.02];
      makeStrutBetween(`lantern_bar_${suffix}_${m + 1}`, pTop, pBot, 0.010 * S, matTrim, {
        embed: 0.014 * S,
        radialSeg: 6,
        parent: lanternOffset
      });
    }

    // Inner frosted hexagonal glass panels (closed FrontSide, depthWrite: false)
    const glassGeo = makeLatheProfile([
      [0, trayBotY + 0.022 * S],
      [L.rGlassBot, trayBotY + 0.022 * S],
      [L.rGlassTop, rimTopY - 0.026 * S],
      [0, rimTopY - 0.026 * S]
    ], 6);
    const glassMesh = makeMesh(`lantern_glass_${suffix}`, glassGeo, matGlass, false);
    lanternOffset.add(glassMesh);
    glassGeo.dispose();

    // Standard core_pivot for ghostly flickering flame inside cage
    const corePivotName = isPrimary ? 'core_pivot' : 'core_rear_pivot';
    const burnerY = trayBotY + 0.055 * S;
    const corePivot = markNamedPart(mountPivotAtLocal(corePivotName, lanternOffset, [0, burnerY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { bobAmpMeters: 0.012, bobHz: 1.6 }
    }));

    // Iron burner cup
    const cupGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.036 * S, -0.036 * S],
      [0.044 * S, 0.008 * S],
      [0.024 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 8);
    const cupMesh = makeMesh(`lantern_burner_${suffix}`, cupGeo, matTrim);
    corePivot.add(cupMesh);
    cupGeo.dispose();

    // Sculpted ghostly soul flame
    const flameGeo = makeLatheProfile([
      [0, 0.006 * S],
      [L.rFlame * 0.72, 0.022 * S],
      [L.rFlame, 0.068 * S],
      [L.rFlame * 0.68, 0.135 * S],
      [L.rFlame * 0.24, 0.195 * S],
      [0, 0.225 * S]
    ], 8);
    const flameMesh = markNamedPart(makeMesh(`lantern_flame_${suffix}`, flameGeo, matFlame, false));
    corePivot.add(flameMesh);
    flameGeo.dispose();

    // Optional creepy Gothic horn spikes on lantern hood corners
    if (hasGothicSpikes) {
      for (let sp = 0; sp < 6; sp += 2) {
        const ang = (sp * Math.PI) / 3;
        const hornPts = [
          [Math.sin(ang) * L.rLanternTop * 0.96, rimTopY, Math.cos(ang) * L.rLanternTop * 0.96],
          [Math.sin(ang) * (L.rLanternTop + 0.055 * S), rimTopY + 0.025 * S, Math.cos(ang) * (L.rLanternTop + 0.055 * S)],
          [Math.sin(ang) * (L.rLanternTop + 0.078 * S), rimTopY + 0.095 * S, Math.cos(ang) * (L.rLanternTop + 0.078 * S)]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.014 * S, 0.010 * S, 0.003 * S], 8, 6, { capEnds: true });
        const horn = makeMesh(`lantern_horn_${suffix}_${sp + 1}`, hornGeo, matTrim);
        lanternOffset.add(horn);
        hornGeo.dispose();
      }
    }

    return { lanternPivot, corePivot };
  }

  const primaryLantern = buildLanternArmAssembly(1, 'front', true);
  if (L.isDouble) {
    buildLanternArmAssembly(-1, 'rear', false);
  } else {
    // Rear wrought-iron counterweight scroll volute for back-3/4 silhouette richness
    const backVolutePts = [
      [0, L.armStartY - 0.16 * S, 0.01 * S],
      [0, L.armStartY - 0.08 * S, -0.18 * S],
      [0, L.armStartY + 0.08 * S, -0.22 * S],
      [0, L.armStartY + 0.14 * S, -0.10 * S],
      [0, L.armStartY + 0.04 * S, -0.06 * S]
    ];
    const backVoluteGeo = makeTaperedTube(backVolutePts, [0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.009 * S], 14, 6, { capEnds: true });
    const backVolute = makeMesh('lamp_rear_scroll_volute', backVoluteGeo, matTrim);
    animGroup.add(backVolute);
    backVoluteGeo.dispose();
  }

  // Optional Gothic wrought-iron spikes around plinth & draped decorative chains
  if (hasGothicSpikes) {
    const spikeGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.016 * S, 0.09 * S],
      [0.026 * S, 0.12 * S],
      [0.008 * S, 0.19 * S],
      [0, 0.22 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const spMesh = makeMesh(`lamp_base_spike_${i + 1}`, spikeGeo, matIron);
      const tilt = (rand() - 0.5) * 0.05;
      spMesh.position.set(Math.sin(ang) * L.rPlinth * 0.72, L.plinthH - 0.015 * S, Math.cos(ang) * L.rPlinth * 0.72);
      spMesh.rotation.set(tilt, ang, -tilt);
      animGroup.add(spMesh);
    }
    spikeGeo.dispose();

    // Draped iron chain swag from ladder crossbar to upper collar
    for (const [cIdx, sx] of [[1, -1], [2, 1]]) {
      const swagPts = [
        [sx * 0.21 * S, crossY, 0.01 * S],
        [sx * 0.14 * S, crossY - 0.16 * S, 0.02 * S],
        [sx * 0.05 * S, crossY - 0.24 * S, 0.01 * S],
        [0, crossY - 0.18 * S, 0]
      ];
      const swagGeo = makeTaperedTube(swagPts, 0.009 * S, 12, 6, { capEnds: true });
      const swag = makeMesh(`lamp_draped_chain_${cIdx}`, swagGeo, matTrim);
      animGroup.add(swag);
      swagGeo.dispose();
    }
  }

  // Standard sockets
  addSocket('vfx_emitter', primaryLantern.corePivot, [0, 0.09 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.postTopY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinth * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Low-poly analytical colliders
  addAutoCollider([plinthMesh, pedMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_full',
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