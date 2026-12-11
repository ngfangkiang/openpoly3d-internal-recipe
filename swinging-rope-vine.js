// Asset: swinging_rope_vine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Overhead gnarled jungle bough + forged iron shackle -> zeroed pendulum hinge -> braided rope, helical vine, leaves, crossbar grip, skinned tassel & firefly lantern.

export const meta = {
  id: 'swinging_rope_vine',
  name: 'Swinging Rope Vine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['swingable_traversal', 'pendulum_trigger', 'grab_handle', 'customizable_colorway'],
  sceneTags: ['jungle', 'vine', 'rope', 'swing', 'platformer', 'traversal', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    grip_handle: 'Center of the wooden crossbar handle for character grab IK or hanging charms',
    top_stack: 'Top of the overhead bough anchor for perching birds, moss props, or status VFX',
    slot_1: 'Mid-rope knot attachment point for climbing pickups or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'jungle_canopy',
      options: ['jungle_canopy', 'ancient_temple', 'pirate_rigging']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vineLength: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.9,
      max: 3.1,
      step: 0.15
    },
    hasLanternCharm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Jungle Canopy Vine',
      values: { colorway: 'jungle_canopy', accentColor: '', vineLength: 2.45, hasLanternCharm: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Bare Climbing Rope',
      values: { colorway: 'pirate_rigging', accentColor: '', vineLength: 1.9, hasLanternCharm: false, swingAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Swinging Temple Vine',
      values: { colorway: 'ancient_temple', accentColor: '', vineLength: 3.1, hasLanternCharm: true, swingAngle: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Night Vine',
      values: { colorway: 'jungle_canopy', accentColor: '#00E5FF', vineLength: 2.6, hasLanternCharm: true, swingAngle: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Swing Bare Rigging',
      values: { colorway: 'pirate_rigging', accentColor: '#FF9E2C', vineLength: 2.75, hasLanternCharm: false, swingAngle: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ancient_pressure_plate',
    'jungle_zipline_pulley',
    'mossy_stepping_pillar',
    'hanging_bridge_anchor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['jungle_canopy', 'ancient_temple', 'pirate_rigging'], 'jungle_canopy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vineLength = clamp(options.vineLength, 1.9, 3.1, 2.45);
  const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vineLength, hasLanternCharm, swingAngle, nightMode, scale: scaleVal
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
    jungle_canopy: {
      bough: '#6E4726',
      gripWood: '#9C6B3F',
      rope: '#C9A46A',
      vine: '#3B8C5A',
      leaf: '#56A846',
      leather: '#5A3A22',
      iron: '#3A414A',
      brass: '#D4A24C',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    ancient_temple: {
      bough: '#6B727E',
      gripWood: '#7E5734',
      rope: '#B89B72',
      vine: '#2E6F40',
      leaf: '#4E9A51',
      leather: '#4A3324',
      iron: '#2F3640',
      brass: '#E2B44F',
      glass: '#9EE6F5',
      glow: '#00E5FF'
    },
    pirate_rigging: {
      bough: '#5A3820',
      gripWood: '#8A5630',
      rope: '#D4B07A',
      vine: '#467D46',
      leaf: '#629E4A',
      leather: '#4E2A1A',
      iron: '#343A42',
      brass: '#DDA33E',
      glass: '#A4D8F0',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.jungle_canopy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const vineLen = vineLength * S;
  const rBeam = 0.088 * S;
  const beamHalfW = 0.44 * S;
  const shackleDrop = 0.115 * S;
  const tasselLen = 0.24 * S;
  const bottomClearY = 0.06 * S;
  const pivotY = bottomClearY + tasselLen + vineLen;
  const anchorY = pivotY + shackleDrop + rBeam * 0.62;
  const gripDrop = vineLen - 0.14 * S;
  const gripHalfW = 0.23 * S;
  const rRope = 0.035 * S;
  const rVine = 0.017 * S;
  const rGrip = 0.032 * S;
  const rKnot = 0.062 * S;
  const knot1Drop = vineLen * 0.30;
  const knot2Drop = vineLen * 0.58;
  const rLantern = 0.056 * S;
  const lanternH = 0.135 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    vineLen,
    rBeam,
    beamHalfW,
    shackleDrop,
    tasselLen,
    bottomClearY,
    pivotY,
    anchorY,
    gripDrop,
    gripHalfW,
    rRope,
    rVine,
    rGrip,
    rKnot,
    knot1Drop,
    knot2Drop,
    rLantern,
    lanternH,
    smoothVal
  });

  const matBough = makeMat('mat_vine_bough', 'wood_natural', {
    color: pal.bough,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: colorway === 'ancient_temple' ? 'stone' : 'bark',
    weathering: 'subtle'
  });
  const matGripWood = makeMat('mat_vine_grip_wood', 'wood_natural', {
    color: pal.gripWood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matRope = makeMat('mat_vine_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matVineStem = makeMat('mat_vine_stem', 'organic_skin', {
    color: pal.vine,
    roughness: 0.62,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matLeaf = makeMat('mat_vine_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.52,
    metalness: 0.02
  });
  const matLeather = makeMat('mat_vine_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matIron = makeMat('mat_vine_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_vine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_firefly_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matAnchorDecal = makeCanvasDecal('mat_anchor_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#56A846';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.46, w * 0.5, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.46, w * 0.5, h * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.34,
    metalness: 0.22,
    clipCircle: true,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.jungle_canopy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vine_bough) matByName.mat_vine_bough.color.set(p.bough);
    if (matByName.mat_vine_grip_wood) matByName.mat_vine_grip_wood.color.set(p.gripWood);
    if (matByName.mat_vine_rope) matByName.mat_vine_rope.color.set(p.rope);
    if (matByName.mat_vine_stem) matByName.mat_vine_stem.color.set(p.vine);
    if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.leaf);
    if (matByName.mat_vine_leather) matByName.mat_vine_leather.color.set(p.leather);
    if (matByName.mat_vine_iron) matByName.mat_vine_iron.color.set(p.iron);
    if (matByName.mat_vine_brass) matByName.mat_vine_brass.color.set(p.brass);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_firefly_core) {
      matByName.mat_firefly_core.color.set(gHex);
      setDayEmissive(matByName.mat_firefly_core, gHex, 0.28);
      setNightEmissive(matByName.mat_firefly_core, gHex, 1.65);
    }
    if (matByName.mat_anchor_rune_decal) {
      setDayEmissive(matByName.mat_anchor_rune_decal, p.glow, 0.08);
      setNightEmissive(matByName.mat_anchor_rune_decal, gHex, 0.65);
    }
  });

  // ---- 1. Static Overhead Anchor Bough & Iron Shackle ----
  const boughPts = [
    [-L.beamHalfW, L.anchorY + 0.028 * S, -0.025 * S],
    [-L.beamHalfW * 0.45, L.anchorY + 0.008 * S, 0.006 * S],
    [0, L.anchorY, 0],
    [L.beamHalfW * 0.48, L.anchorY - 0.010 * S, -0.008 * S],
    [L.beamHalfW, L.anchorY + 0.018 * S, 0.022 * S]
  ];
  const boughGeo = makeTaperedTube(
    boughPts,
    [L.rBeam * 0.82, L.rBeam * 0.96, L.rBeam * 1.06, L.rBeam * 0.94, L.rBeam * 0.74],
    18,
    12,
    { capEnds: true }
  );
  const boughMesh = markNamedPart(makeMesh('anchor_bough', boughGeo, matBough));
  animGroup.add(boughMesh);
  boughGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rBeam * 2.28, L.rBeam * 2.28, 0.016 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`anchor_collar_${tag}`, collarGeo, matIron);
    collar.position.set(sx * 0.105 * S, L.anchorY, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`anchor_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * 0.105 * S, L.anchorY + 0.036 * S, sz * (L.rBeam * 1.14));
      animGroup.add(riv);
    }
  }
  collarGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.088 * S, L.rBeam * 2.15, 0.018 * S, 2, L.smoothVal));
  const saddleMesh = markNamedPart(makeMesh('anchor_saddle', saddleGeo, matIron));
  saddleMesh.position.set(0, L.anchorY - L.rBeam * 0.72, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.068 * S, -0.016 * S],
    [0.072 * S, 0.0],
    [0.064 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const medallion = markNamedPart(makeMesh('anchor_medallion', medallionGeo, matBrass));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, L.anchorY + 0.005 * S, L.rBeam * 1.08);
  animGroup.add(medallion);
  medallionGeo.dispose();

  mountSurfaceDecal('anchor_rune_decal', medallion, matAnchorDecal, [0.112 * S, 0.112 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const mossGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.45, scaleY: 0.52, scaleZ: 0.92, seed: 19
  });
  const mossTuft = markNamedPart(makeMesh('anchor_moss_tuft', mossGeo, matLeaf));
  mossTuft.position.set(0.24 * S, L.anchorY + L.rBeam * 0.76, 0.012 * S);
  mossTuft.rotation.set(0.08, -0.15, -0.14);
  animGroup.add(mossTuft);
  mossGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.048 * S],
    [0.036 * S, 0.048 * S],
    [0.028 * S, -0.072 * S],
    [0, -0.092 * S],
    [-0.028 * S, -0.072 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`anchor_shackle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(sx * 0.056 * S, L.pivotY + 0.052 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.082 * S],
    [0.024 * S, -0.082 * S],
    [0.024 * S, -0.064 * S],
    [0.018 * S, -0.062 * S],
    [0.018 * S, 0.062 * S],
    [0.024 * S, 0.064 * S],
    [0.024 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 12);
  const shacklePin = markNamedPart(makeMesh('anchor_shackle_pin', pinGeo, matBrass));
  shacklePin.rotation.z = -Math.PI * 0.5;
  shacklePin.position.set(0, L.pivotY, 0);
  animGroup.add(shacklePin);
  pinGeo.dispose();

  // ---- 2. Articulated Pendulum Hinge (Zeroed Rest Pose) ----
  const vineSwingPivot = markNamedPart(mountPivotAtLocal('vine_swing_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-55, 55], z: [-25, 25] },
    defaultOpenRatio: swingAngle,
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.45 }
  }));
  const vineSwingOffset = makeOffsetGroup(vineSwingPivot, 'vine_swing_offset', {
    rot: [swingAngle * 0.78, 0, 0]
  });

  const eyeLoopGeo = new THREE.TorusGeometry(0.044 * S, 0.019 * S, 10, 18);
  const eyeLoop = markNamedPart(makeMesh('rope_eye_loop', eyeLoopGeo, matRope));
  eyeLoop.rotation.y = Math.PI * 0.5;
  eyeLoop.position.set(0, -0.026 * S, 0);
  vineSwingOffset.add(eyeLoop);
  eyeLoopGeo.dispose();

  const whipGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.042 * S, -0.055 * S],
    [0.048 * S, -0.032 * S],
    [0.045 * S, 0.0],
    [0.048 * S, 0.032 * S],
    [0.040 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 14);
  const topWhip = markNamedPart(makeMesh('rope_top_whipping', whipGeo, matLeather));
  topWhip.position.set(0, -0.105 * S, 0);
  vineSwingOffset.add(topWhip);
  whipGeo.dispose();

  const ropePts = [];
  const ropeSegs = 14;
  for (let i = 0; i <= ropeSegs; i++) {
    const t = i / ropeSegs;
    const y = -0.075 * S - t * (L.vineLen - 0.075 * S);
    const waveX = Math.sin(t * Math.PI * 2.0) * 0.018 * S * Math.sin(t * Math.PI);
    const waveZ = Math.cos(t * Math.PI * 1.5) * 0.012 * S * Math.sin(t * Math.PI);
    ropePts.push([waveX, y, waveZ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, [L.rRope * 1.06, L.rRope, L.rRope * 0.96, L.rRope * 1.02], 24, 10, { capEnds: true });
  const ropeMesh = markNamedPart(makeMesh('rope_main_strand', ropeGeo, matRope));
  vineSwingOffset.add(ropeMesh);
  ropeGeo.dispose();

  // ---- 3. Helical Living Vine & Sculpted Tropical Leaves ----
  const helixPts = [];
  const helixSamples = 32;
  const helixTurns = 3.25;
  for (let i = 0; i <= helixSamples; i++) {
    const t = i / helixSamples;
    const y = -0.12 * S - t * (L.gripDrop - 0.16 * S);
    const ang = t * Math.PI * 2.0 * helixTurns + 0.4;
    const rad = L.rRope + L.rVine * 0.58;
    const cx = Math.sin(t * Math.PI * 2.0) * 0.018 * S * Math.sin(t * Math.PI);
    const cz = Math.cos(t * Math.PI * 1.5) * 0.012 * S * Math.sin(t * Math.PI);
    helixPts.push([cx + Math.cos(ang) * rad, y, cz + Math.sin(ang) * rad]);
  }
  const vineGeo = makeTaperedTube(helixPts, [L.rVine * 1.15, L.rVine, L.rVine * 0.85, L.rVine * 0.55], 30, 8, { capEnds: true });
  const vineMesh = markNamedPart(makeMesh('vine_helix_main', vineGeo, matVineStem));
  vineSwingOffset.add(vineMesh);
  vineGeo.dispose();

  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.044 * S, 0.032 * S],
    [0.056 * S, 0.088 * S],
    [0.026 * S, 0.145 * S],
    [0, 0.175 * S],
    [-0.026 * S, 0.145 * S],
    [-0.056 * S, 0.088 * S],
    [-0.044 * S, 0.032 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  const leafCount = 9;
  for (let i = 0; i < leafCount; i++) {
    const t = 0.08 + (i / (leafCount - 1)) * 0.82;
    const idx = Math.min(helixPts.length - 1, Math.round(t * (helixPts.length - 1)));
    const p = helixPts[idx];
    const ang = t * Math.PI * 2.0 * helixTurns + 0.4;
    const leaf = makeMesh(`vine_leaf_${i + 1}`, leafGeo, matLeaf);
    leaf.position.set(p[0], p[1], p[2]);
    leaf.rotation.set(
      0.78 + (rand() - 0.5) * 0.22,
      -ang + Math.PI * 0.5,
      (rand() - 0.5) * 0.28
    );
    const lScale = 0.82 + (i % 3) * 0.16;
    leaf.scale.set(lScale, lScale, 1.0);
    vineSwingOffset.add(leaf);
  }
  leafGeo.dispose();

  // ---- 4. Mid-Rope Climbing Knots ----
  const knotGeo = makeLatheProfile([
    [0, -L.rKnot * 0.82],
    [L.rRope * 1.05, -L.rKnot * 0.82],
    [L.rKnot * 0.92, -L.rKnot * 0.42],
    [L.rKnot, 0],
    [L.rKnot * 0.92, L.rKnot * 0.42],
    [L.rRope * 1.05, L.rKnot * 0.82],
    [0, L.rKnot * 0.82]
  ], 14);
  for (const [kIdx, kDrop] of [[1, L.knot1Drop], [2, L.knot2Drop]]) {
    const kt = kDrop / L.vineLen;
    const kx = Math.sin(kt * Math.PI * 2.0) * 0.018 * S * Math.sin(kt * Math.PI);
    const kz = Math.cos(kt * Math.PI * 1.5) * 0.012 * S * Math.sin(kt * Math.PI);
    const knot = markNamedPart(makeMesh(`rope_climb_knot_${kIdx}`, knotGeo, matRope));
    knot.position.set(kx, -kDrop, kz);
    vineSwingOffset.add(knot);
  }

  // ---- 5. Crossbar Grip Handle Pivot ----
  const gripBarPivot = markNamedPart(mountPivotAtLocal('grip_bar_pivot', vineSwingOffset, [0, -L.gripDrop, 0], {
    role: 'grip_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-18, 18] }
  }));

  const barGeo = makeLatheProfile([
    [0, -L.gripHalfW],
    [L.rGrip * 1.15, -L.gripHalfW],
    [L.rGrip * 1.18, -L.gripHalfW * 0.82],
    [L.rGrip * 0.96, -L.gripHalfW * 0.55],
    [L.rGrip * 1.06, 0],
    [L.rGrip * 0.96, L.gripHalfW * 0.55],
    [L.rGrip * 1.18, L.gripHalfW * 0.82],
    [L.rGrip * 1.15, L.gripHalfW],
    [0, L.gripHalfW]
  ], 14);
  const gripBar = markNamedPart(makeMesh('grip_crossbar', barGeo, matGripWood));
  gripBar.rotation.z = -Math.PI * 0.5;
  gripBarPivot.add(gripBar);
  barGeo.dispose();

  const gripHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.092 * S, 0.092 * S, 0.022 * S, 2, L.smoothVal));
  const gripHub = markNamedPart(makeMesh('grip_lashing_hub', gripHubGeo, matLeather));
  gripBarPivot.add(gripHub);
  gripHubGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rGrip * 1.24, -0.024 * S],
    [L.rGrip * 1.28, 0.008 * S],
    [L.rGrip * 0.85, 0.026 * S],
    [0, 0.028 * S]
  ], 12);
  const wrapGeo = makeLatheProfile([
    [0, -0.058 * S],
    [L.rGrip * 1.08, -0.058 * S],
    [L.rGrip * 1.12, -0.020 * S],
    [L.rGrip * 1.08, 0.020 * S],
    [L.rGrip * 1.12, 0.058 * S],
    [0, 0.058 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wrap = makeMesh(`grip_leather_wrap_${tag}`, wrapGeo, matLeather);
    wrap.rotation.z = -Math.PI * 0.5;
    wrap.position.set(sx * L.gripHalfW * 0.54, 0, 0);
    gripBarPivot.add(wrap);

    const cap = makeMesh(`grip_endcap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.gripHalfW + 0.006 * S), 0, 0);
    gripBarPivot.add(cap);

    const endRiv = makeMesh(`grip_cap_rivet_${tag}`, rivetGeo, matIron);
    endRiv.position.set(sx * (L.gripHalfW + 0.032 * S), 0, 0);
    gripBarPivot.add(endRiv);
  }
  capGeo.dispose();
  wrapGeo.dispose();
  rivetGeo.dispose();

  // ---- 6. Bottom Counterweight Knot & Soft Skinned Tassel ----
  const botKnot = markNamedPart(makeMesh('rope_bottom_knot', knotGeo, matRope));
  botKnot.position.set(0, -L.vineLen, 0);
  botKnot.scale.set(1.18, 1.12, 1.18);
  vineSwingOffset.add(botKnot);
  knotGeo.dispose();

  makeSkinnedTube(
    'rope_tassel_tail',
    [
      [0, -L.vineLen - 0.02 * S, 0],
      [0.008 * S, -L.vineLen - L.tasselLen * 0.42, 0.006 * S],
      [-0.006 * S, -L.vineLen - L.tasselLen * 0.78, -0.008 * S],
      [0.004 * S, -L.vineLen - L.tasselLen, 0.004 * S]
    ],
    [0.032 * S, 0.044 * S, 0.036 * S, 0.012 * S],
    matRope,
    {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: vineSwingOffset,
      pinRoot: true,
      tubularSeg: 14,
      radialSeg: 8
    }
  );

  // ---- 7. Energy Core Node & Structural Toggle (Firefly Lantern Charm) ----
  if (hasLanternCharm) {
    const hookX = L.gripHalfW * 0.80;
    const lanternTopY = -0.105 * S;
    const lanternCenterY = lanternTopY - L.lanternH * 0.5;

    const chainStrut = makeStrutBetween(
      'lantern_hanger_chain',
      [hookX, -0.012 * S, 0],
      [hookX, lanternTopY + 0.012 * S, 0],
      [0.010 * S, 0.010 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: gripBarPivot }
    );
    markNamedPart(chainStrut);

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.16, 0],
      [L.rLantern * 0.96, 0.022 * S],
      [L.rLantern * 0.42, 0.044 * S],
      [0, 0.048 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(hookX, lanternTopY, 0);
    gripBarPivot.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.028 * S],
      [L.rLantern * 0.75, -0.024 * S],
      [L.rLantern * 1.12, 0],
      [L.rLantern * 1.04, 0.016 * S],
      [0, 0.016 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(hookX, lanternTopY - L.lanternH, 0);
    gripBarPivot.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -L.lanternH * 0.46],
      [L.rLantern * 0.86, -L.lanternH * 0.46],
      [L.rLantern * 0.94, 0],
      [L.rLantern * 0.86, L.lanternH * 0.46],
      [0, L.lanternH * 0.46]
    ], 12);
    const lanGlass = makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false);
    lanGlass.position.set(hookX, lanternCenterY, 0);
    gripBarPivot.add(lanGlass);
    lanGlassGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ca = (c * Math.PI) * 0.5 + Math.PI * 0.25;
      const rx = Math.cos(ca) * L.rLantern * 0.98;
      const rz = Math.sin(ca) * L.rLantern * 0.98;
      makeStrutBetween(
        `lantern_cage_rib_${c + 1}`,
        [hookX + rx, lanternTopY + 0.008 * S, rz],
        [hookX + rx, lanternTopY - L.lanternH - 0.006 * S, rz],
        [0.006 * S, 0.006 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: gripBarPivot }
      );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', gripBarPivot, [hookX, lanternCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.48, 0)));
    const coreOrb = markNamedPart(makeMesh('lantern_firefly_core', coreGeo, matGlow, false));
    corePivot.add(coreOrb);
    coreGeo.dispose();

    const tendrilGeo = makeTaperedTube([
      [-L.gripHalfW * 0.72, 0.008 * S, 0],
      [-L.gripHalfW * 0.86, -0.08 * S, 0.032 * S],
      [-L.gripHalfW * 0.76, -0.17 * S, -0.024 * S],
      [-L.gripHalfW * 0.84, -0.24 * S, 0.018 * S]
    ], [0.014 * S, 0.012 * S, 0.009 * S, 0.004 * S], 14, 7, { capEnds: true });
    const tendrilMesh = markNamedPart(makeMesh('grip_vine_tendril', tendrilGeo, matVineStem));
    gripBarPivot.add(tendrilMesh);
    tendrilGeo.dispose();
  } else {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.anchorY + 0.005 * S, L.rBeam * 1.24], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('anchor_rune_gem', gemGeo, matGlow, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();
  }

  // ---- 8. Standard Sockets & Analytical Colliders ----
  addSocket('grip_handle', gripBarPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'vfx_status'],
    provides: 'tool'
  });
  addSocket('top_stack', animGroup, [0, L.anchorY + L.rBeam * 1.04, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', vineSwingOffset, [0, -L.knot1Drop, L.rKnot * 0.95], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([boughMesh, saddleMesh], {
    name: 'col_anchor_bough',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([ropeMesh, gripBar], {
    name: 'col_vine_swing',
    type: 'capsule',
    parentNode: vineSwingOffset,
    axis: 'y',
    layer: 'mechanism'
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