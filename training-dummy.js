// Asset: training_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Combat Training Dummy — Stylized Vinyl-Chibi Interactive Prop (hinge_mechanism)
// Spring-hinged rocking post, stuffed burlap torso, rotating sparring bar & modular armor tiers.

export const meta = {
  id: 'training_dummy',
  name: 'Combat Training Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'spring_rocker', 'customizable_colorway'],
  sceneTags: ['dungeon', 'training', 'dummy', 'target', 'combat', 'sparring', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the dummy head for equipping practice helmets or hats',
    slot_1: 'Left sparring crossbar mount for bucklers, shields, or hanging gear',
    slot_2: 'Right sparring crossbar mount for practice weapons or clubs',
    slot_3: 'Front chest bullseye center for impact VFX or embedded projectiles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'knight_courtyard',
      options: ['knight_courtyard', 'iron_dungeon', 'dojo_master']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    armorGear: {
      type: 'select',
      group: 'structure',
      default: 'padded_shield',
      options: ['basic_straw', 'padded_shield', 'heavy_sparring']
    },
    hitRecoil: {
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
      label: 'Courtyard Sparring Dummy',
      values: { colorway: 'knight_courtyard', accentColor: '', dummyHeight: 1.65, armorGear: 'padded_shield', hitRecoil: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Straw Recruit Dummy',
      values: { colorway: 'dojo_master', accentColor: '', dummyHeight: 1.35, armorGear: 'basic_straw', hitRecoil: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Armored Knight Dummy',
      values: { colorway: 'iron_dungeon', accentColor: '', dummyHeight: 1.95, armorGear: 'heavy_sparring', hitRecoil: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Rune Impact Dummy',
      values: { colorway: 'iron_dungeon', accentColor: '#00E5FF', dummyHeight: 1.70, armorGear: 'heavy_sparring', hitRecoil: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dojo Recoil Straw Dummy',
      values: { colorway: 'dojo_master', accentColor: '#FF9E2C', dummyHeight: 1.55, armorGear: 'basic_straw', hitRecoil: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weapon_rack',
    'archery_straw_target',
    'practice_wooden_sword',
    'dungeon_torch_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['knight_courtyard', 'iron_dungeon', 'dojo_master'], 'knight_courtyard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.35, 1.95, 1.65);
  const armorGear = pick(options.armorGear, ['basic_straw', 'padded_shield', 'heavy_sparring'], 'padded_shield');
  const hitRecoil = clamp(options.hitRecoil, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, armorGear, hitRecoil, nightMode, scale: scaleVal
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
    knight_courtyard: {
      wood: '#8E5E36',
      woodDark: '#633E20',
      burlap: '#D7BC90',
      straw: '#E3C37A',
      leather: '#5A3A22',
      iron: '#3A414A',
      brass: '#D4A24C',
      target: '#C93B4B',
      rune: '#FF9E2C'
    },
    iron_dungeon: {
      wood: '#5E4736',
      woodDark: '#3E2E22',
      burlap: '#8A8F99',
      straw: '#C9AE74',
      leather: '#3E2B22',
      iron: '#4C5562',
      brass: '#B8C4D0',
      target: '#2F6FD6',
      rune: '#00E5FF'
    },
    dojo_master: {
      wood: '#734828',
      woodDark: '#4D2D17',
      burlap: '#E5DAC4',
      straw: '#E6CA7E',
      leather: '#4B2E1E',
      iron: '#333942',
      brass: '#D4A24C',
      target: '#D13B2E',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.knight_courtyard;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const baseSpan = 0.78 * S;
  const baseBeamW = 0.115 * S;
  const baseBeamH = 0.072 * S;
  const plinthH = 0.14 * S;
  const hingeY = baseBeamH + plinthH;
  const postTopLocalY = totalH - hingeY - 0.18 * S;
  const torsoBotLocalY = Math.max(0.24 * S, postTopLocalY * 0.34);
  const torsoH = Math.max(0.54 * S, postTopLocalY * 0.56);
  const torsoMidLocalY = torsoBotLocalY + torsoH * 0.50;
  const shoulderLocalY = torsoBotLocalY + torsoH * 0.80;
  const neckLocalY = torsoBotLocalY + torsoH + 0.03 * S;
  const headH = 0.29 * S;
  const rPost = 0.044 * S;
  const rTorso = 0.205 * S;
  const rHead = 0.128 * S;
  const rBar = 0.034 * S;
  const barHalfSpan = 0.48 * S;
  const rShield = 0.21 * S;
  const hasShieldAndBat = armorGear === 'padded_shield' || armorGear === 'heavy_sparring';
  const hasHeavyHelm = armorGear === 'heavy_sparring';
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, baseSpan, baseBeamW, baseBeamH, plinthH, hingeY,
    postTopLocalY, torsoBotLocalY, torsoH, torsoMidLocalY,
    shoulderLocalY, neckLocalY, headH,
    rPost, rTorso, rHead, rBar, barHalfSpan, rShield,
    hasShieldAndBat, hasHeavyHelm, smoothK
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'wood'
  });
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStraw = makeMat('mat_dummy_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFletch = makeMat('mat_dummy_fletch', 'cloth_accent', {
    color: pal.target, roughness: 0.72, metalness: 0.0
  });
  const matRune = makeMat('mat_dummy_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.knight_courtyard;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_fletch) matByName.mat_dummy_fletch.color.set(p.target);
    if (matByName.mat_dummy_rune) {
      matByName.mat_dummy_rune.color.set(rCol);
      setDayEmissive(matByName.mat_dummy_rune, rCol, 0.16);
      setNightEmissive(matByName.mat_dummy_rune, rCol, 1.40);
    }
  });

  // 1. Heavy Crossed Timber Base & Iron Spring-Hinge Plinth (animGroup)
  const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseSpan, L.baseBeamH, L.baseBeamW, 0.014 * S, 2, L.smoothK));
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matWood));
  beamX.position.set(0, L.baseBeamH * 0.5, 0);
  animGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW - 0.008 * S, L.baseBeamH + 0.010 * S, L.baseSpan, 0.014 * S, 2, L.smoothK));
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWood));
  beamZ.position.set(0, (L.baseBeamH + 0.010 * S) * 0.5, 0);
  animGroup.add(beamZ);
  beamZGeo.dispose();

  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW + 0.016 * S, L.baseBeamH + 0.014 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const footEnds = [
    ['l', L.baseSpan * 0.5 - 0.024 * S, 0, Math.PI * 0.5],
    ['r', -L.baseSpan * 0.5 + 0.024 * S, 0, Math.PI * 0.5],
    ['f', 0, L.baseSpan * 0.5 - 0.024 * S, 0],
    ['b', 0, -L.baseSpan * 0.5 + 0.024 * S, 0]
  ];
  for (const [tag, fx, fz, fyRot] of footEnds) {
    const cap = makeMesh(`base_iron_cap_${tag}`, footCapGeo, matIron);
    cap.position.set(fx, L.baseBeamH * 0.5 + 0.004 * S, fz);
    cap.rotation.y = fyRot;
    animGroup.add(cap);

    const bolt = makeMesh(`base_cap_bolt_${tag}`, rivetGeo, matBrass);
    bolt.position.set(fx, L.baseBeamH + 0.014 * S, fz);
    animGroup.add(bolt);
  }
  footCapGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.135 * S, 0],
    [0.128 * S, 0.035 * S],
    [0.105 * S, 0.065 * S],
    [0.095 * S, L.plinthH - 0.025 * S],
    [0.112 * S, L.plinthH - 0.012 * S],
    [0.088 * S, L.plinthH],
    [0, L.plinthH]
  ], 10));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.baseBeamH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const braceAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  for (const [bi, ang] of braceAngles.entries()) {
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const pA = [cx * (L.baseSpan * 0.37), L.baseBeamH * 0.72, cz * (L.baseSpan * 0.37)];
    const pB = [cx * (0.075 * S), L.hingeY - 0.025 * S, cz * (0.075 * S)];
    makeStrutBetween(`base_brace_${bi + 1}`, pA, pB, [0.024 * S, 0.022 * S], matWoodDark, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
  }

  const springGeo = wrapRibbonOnSurface(0.068 * S, L.hingeY - 0.045 * S, L.hingeY + 0.048 * S, {
    turns: 3.5, samples: 44, thickness: 0.014 * S, width: 0.016 * S, profile: 'round'
  });
  const springMesh = markNamedPart(makeMesh('recoil_spring_coil', springGeo, matBrass));
  animGroup.add(springMesh);
  springGeo.dispose();

  // 2. Spring-Hinged Rocker Hierarchy (lever_pivot -> recoil_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'impact_rocker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-36, 36], z: [-28, 28] },
    defaultOpenRatio: hitRecoil
  }));
  const recoilOffset = makeOffsetGroup(leverPivot, 'recoil_offset', {
    rot: [-hitRecoil * 0.42, 0, hitRecoil * 0.14]
  });

  const postGeo = makeLatheProfile([
    [0, -0.04 * S],
    [L.rPost * 1.15, -0.04 * S],
    [L.rPost * 1.05, 0.08 * S],
    [L.rPost, L.torsoBotLocalY],
    [L.rPost * 0.96, L.neckLocalY],
    [L.rPost * 0.90, L.postTopLocalY],
    [0, L.postTopLocalY]
  ], 12);
  const postMesh = markNamedPart(makeMesh('center_post', postGeo, matWood));
  recoilOffset.add(postMesh);
  postGeo.dispose();

  // 3. Stuffed Burlap Torso Barrel & Straw Tufts
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [L.rTorso * 0.56, 0.02 * S],
    [L.rTorso * 0.80, L.torsoH * 0.14],
    [L.rTorso * 0.74, L.torsoH * 0.24],
    [L.rTorso * 0.96, L.torsoH * 0.48],
    [L.rTorso * 1.04, L.torsoH * 0.72],
    [L.rTorso * 0.92, L.torsoH * 0.90],
    [L.rTorso * 0.58, L.torsoH * 0.98],
    [0, L.torsoH]
  ], 20, [1.10, 1.0, 0.88]);
  const torsoMesh = markNamedPart(makeMesh('dummy_torso', torsoGeo, matBurlap));
  torsoMesh.position.set(0, L.torsoBotLocalY, 0);
  recoilOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Lower straw skirt tufts poking out below waist cinch
  const strawCount = 8;
  for (let i = 0; i < strawCount; i++) {
    const a = (i / strawCount) * Math.PI * 2 + (rand() - 0.5) * 0.18;
    const rx = L.rTorso * 0.76;
    const rz = L.rTorso * 0.62;
    const sx = Math.cos(a) * rx;
    const sz = Math.sin(a) * rz;
    const len = (0.12 + rand() * 0.05) * S;
    const tuftGeo = makeTaperedTube([
      [0, 0.03 * S, 0],
      [Math.cos(a) * 0.03 * S, -len * 0.55, Math.sin(a) * 0.03 * S],
      [Math.cos(a) * 0.065 * S, -len, Math.sin(a) * 0.065 * S]
    ], [0.032 * S, 0.026 * S, 0.010 * S], 6, 7);
    const tuft = makeMesh(`waist_straw_tuft_${i + 1}`, tuftGeo, matStraw);
    tuft.position.set(sx, L.torsoBotLocalY + 0.04 * S, sz);
    recoilOffset.add(tuft);
    tuftGeo.dispose();
  }

  // Waist & neck cinch ropes
  const waistRopeGeo = wrapRibbonOnSurface(
    () => L.rTorso * 0.84,
    L.torsoBotLocalY + L.torsoH * 0.17,
    L.torsoBotLocalY + L.torsoH * 0.27,
    { turns: 2.5, samples: 48, thickness: 0.016 * S, width: 0.018 * S, profile: 'round' }
  );
  const waistRope = markNamedPart(makeMesh('waist_cinch_rope', waistRopeGeo, matLeather));
  waistRope.scale.set(1.06, 1.0, 0.88);
  recoilOffset.add(waistRope);
  waistRopeGeo.dispose();

  const neckRopeGeo = wrapRibbonOnSurface(
    () => L.rPost * 1.48,
    L.neckLocalY - 0.035 * S,
    L.neckLocalY + 0.030 * S,
    { turns: 2.5, samples: 36, thickness: 0.015 * S, width: 0.016 * S, profile: 'round' }
  );
  const neckRope = makeMesh('neck_cinch_rope', neckRopeGeo, matLeather);
  recoilOffset.add(neckRope);
  neckRopeGeo.dispose();

  // Front Bullseye Target Decal (unobstructed circular canvas decal on +Z torso face)
  const matTargetDecal = makeCanvasDecal('mat_dummy_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    const rings = [
      [1.00, '#FFF6E5'],
      [0.82, pal.target],
      [0.60, '#FFF6E5'],
      [0.38, pal.target],
      [0.18, '#F2B83B']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(42, 26, 16, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.92, cy);
    ctx2d.lineTo(cx - rMax * 0.44, cy);
    ctx2d.moveTo(cx + rMax * 0.44, cy);
    ctx2d.lineTo(cx + rMax * 0.92, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.92);
    ctx2d.lineTo(cx, cy - rMax * 0.44);
    ctx2d.moveTo(cx, cy + rMax * 0.44);
    ctx2d.lineTo(cx, cy + rMax * 0.92);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('chest_target_decal', torsoMesh, matTargetDecal, [L.rTorso * 1.18, L.rTorso * 1.18], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: recoilOffset
  });

  // Back-3/4 Stitched Canvas Repair Patch Decal
  const matBackPatchDecal = makeCanvasDecal('mat_dummy_back_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B89A6C';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#4A311C';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 10]);
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.30);
    ctx2d.lineTo(w * 0.72, h * 0.70);
    ctx2d.moveTo(w * 0.72, h * 0.30);
    ctx2d.lineTo(w * 0.28, h * 0.70);
    ctx2d.stroke();
  }, { width: 192, height: 192, roughness: 0.86, metalness: 0.0 });

  mountSurfaceDecal('back_repair_patch', torsoMesh, matBackPatchDecal, [L.rTorso * 0.88, L.rTorso * 0.88], {
    face: '-z',
    offsetUV: [0.02 * S, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: recoilOffset
  });

  // Collar Rune Medallion Clasp (localized nightMode emissive affordance)
  const claspFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.036 * S], [0.042 * S, 0.036 * S], [0.032 * S, -0.036 * S], [0, -0.052 * S], [-0.032 * S, -0.036 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspFrame = markNamedPart(makeMesh('collar_rune_clasp', claspFrameGeo, matBrass));
  claspFrame.position.set(0, L.neckLocalY - 0.015 * S, L.rTorso * 0.56);
  recoilOffset.add(claspFrame);
  claspFrameGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const runeGem = makeMesh('collar_rune_gem', runeGemGeo, matRune, false);
  runeGem.position.set(0, L.neckLocalY - 0.015 * S, L.rTorso * 0.56 + 0.016 * S);
  recoilOffset.add(runeGem);

  // 4. Articulated Sparring Crossbar (arm_bar_pivot -> arm_bar_offset)
  const armBarPivot = markNamedPart(mountPivotAtLocal('arm_bar_pivot', recoilOffset, [0, L.shoulderLocalY, 0], {
    role: 'sparring_bar',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const armBarOffset = makeOffsetGroup(armBarPivot, 'arm_bar_offset', {
    rot: [0, hitRecoil * 0.35, 0]
  });

  const barGeo = makeLatheProfile([
    [0, -L.barHalfSpan],
    [L.rBar * 0.90, -L.barHalfSpan],
    [L.rBar * 1.05, -L.barHalfSpan + 0.04 * S],
    [L.rBar, 0],
    [L.rBar * 1.05, L.barHalfSpan - 0.04 * S],
    [L.rBar * 0.90, L.barHalfSpan],
    [0, L.barHalfSpan]
  ], 12);
  const barMesh = markNamedPart(makeMesh('crossbar_beam', barGeo, matWood));
  barMesh.rotation.z = -Math.PI * 0.5;
  armBarOffset.add(barMesh);
  barGeo.dispose();

  const endRingGeo = new THREE.TorusGeometry(L.rBar * 1.08, 0.009 * S, 8, 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ring = makeMesh(`crossbar_ring_${sideTag}`, endRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.barHalfSpan - 0.045 * S), 0, 0);
    armBarOffset.add(ring);
  }
  endRingGeo.dispose();

  if (L.hasShieldAndBat) {
    // Left Arm (+X): Wooden Training Buckler Shield
    const shieldGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rShield, -0.022 * S],
      [L.rShield * 1.02, 0.012 * S],
      [L.rShield * 0.92, 0.022 * S],
      [0, 0.026 * S]
    ], 18);
    const shieldMesh = markNamedPart(makeMesh('training_buckler', shieldGeo, matWoodDark));
    shieldMesh.rotation.x = Math.PI * 0.5;
    shieldMesh.position.set(L.barHalfSpan - 0.05 * S, 0, 0.052 * S);
    armBarOffset.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield, 0.014 * S, 8, 20);
    const shieldRim = makeMesh('buckler_iron_rim', shieldRimGeo, matIron);
    shieldRim.position.set(L.barHalfSpan - 0.05 * S, 0, 0.052 * S);
    armBarOffset.add(shieldRim);
    shieldRimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.052 * S, 0.016 * S],
      [0.036 * S, 0.032 * S],
      [0, 0.038 * S]
    ], 12));
    const boss = makeMesh('buckler_brass_boss', bossGeo, matBrass);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(L.barHalfSpan - 0.05 * S, 0, 0.074 * S);
    armBarOffset.add(boss);
    bossGeo.dispose();

    const strapGeo = makeRoundedBox(0.038 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.4);
    const shieldStrap = makeMesh('buckler_mount_strap', strapGeo, matLeather);
    shieldStrap.position.set(L.barHalfSpan - 0.05 * S, 0, 0.018 * S);
    armBarOffset.add(shieldStrap);
    strapGeo.dispose();

    // Right Arm (-X): Padded Leather Sparring Baton & Asymmetric Pauldron
    const batGeo = makeLatheProfile([
      [0, -0.05 * S],
      [0.024 * S, -0.05 * S],
      [0.022 * S, 0.06 * S],
      [0.044 * S, 0.14 * S],
      [0.054 * S, 0.34 * S],
      [0.042 * S, 0.42 * S],
      [0, 0.44 * S]
    ], 12);
    const batMesh = markNamedPart(makeMesh('sparring_baton', batGeo, matLeather));
    batMesh.rotation.set(Math.PI * 0.42, 0, 0.12);
    batMesh.position.set(-(L.barHalfSpan - 0.05 * S), 0.01 * S, 0.02 * S);
    armBarOffset.add(batMesh);
    batGeo.dispose();

    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.16 * S, 0.020 * S, 1.8, 1.2, { segX: 8, segY: 6, oval: 0.7 }));
    const pauldron = markNamedPart(makeMesh('asymmetric_pauldron_r', pauldronGeo, matIron));
    pauldron.position.set(-(L.rTorso * 1.16), 0.035 * S, 0.01 * S);
    pauldron.rotation.set(0.12, -Math.PI * 0.48, -0.32);
    armBarOffset.add(pauldron);
    pauldronGeo.dispose();

    const pauldronStud = makeMesh('pauldron_rivet_r', rivetGeo, matBrass);
    pauldronStud.position.set(-(L.rTorso * 1.24), 0.065 * S, 0.025 * S);
    armBarOffset.add(pauldronStud);
  } else {
    // Basic straw arm pads on left/right crossbar ends
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const padGeo = makeSmoothBlob(0.055 * S, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.35, scaleY: 0.92, scaleZ: 0.92, seed: sx > 0 ? 11 : 17
      });
      const pad = makeMesh(`arm_straw_pad_${sideTag}`, padGeo, matStraw);
      pad.position.set(sx * (L.barHalfSpan - 0.06 * S), 0, 0);
      armBarOffset.add(pad);
      padGeo.dispose();
    }
  }

  // Heavy Sparring Iron Rib Bands on Torso
  if (L.hasHeavyHelm) {
    const ribGeo = makeTaperedTube([
      [0, 0, L.rTorso * 0.92],
      [L.rTorso * 1.12, 0, 0],
      [0, 0, -L.rTorso * 0.92],
      [-L.rTorso * 1.12, 0, 0]
    ], 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.8 });
    const ribLow = makeMesh('torso_iron_band_low', ribGeo, matIron);
    ribLow.position.set(0, L.torsoBotLocalY + L.torsoH * 0.34, 0);
    recoilOffset.add(ribLow);
    const ribHigh = makeMesh('torso_iron_band_high', ribGeo, matIron);
    ribHigh.position.set(0, L.torsoBotLocalY + L.torsoH * 0.74, 0);
    recoilOffset.add(ribHigh);
    ribGeo.dispose();
  }

  // 5. Stuffed Burlap Sack Head, Painted Face & Optional Iron Pot-Helm
  const headGroup = makeOffsetGroup(recoilOffset, 'dummy_head_offset', {
    rot: [0.03, -0.04, 0.05],
    pos: [0, L.neckLocalY + 0.02 * S, 0]
  });

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.56, 0.015 * S],
    [L.rHead * 0.98, L.headH * 0.36],
    [L.rHead * 1.02, L.headH * 0.58],
    [L.rHead * 0.78, L.headH * 0.84],
    [L.rHead * 0.28, L.headH * 0.94],
    [L.rHead * 0.42, L.headH * 1.04],
    [0, L.headH * 1.08]
  ], 18, [0.98, 1.0, 0.95]);
  const headMesh = markNamedPart(makeMesh('dummy_head', headGeo, matBurlap));
  headGroup.add(headMesh);
  headGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_dummy_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1D14';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    // Left & right stitched X-eyes
    for (const ex of [w * 0.34, w * 0.66]) {
      const ey = h * 0.42;
      const d = w * 0.08;
      ctx2d.beginPath();
      ctx2d.moveTo(ex - d, ey - d);
      ctx2d.lineTo(ex + d, ey + d);
      ctx2d.moveTo(ex + d, ey - d);
      ctx2d.lineTo(ex - d, ey + d);
      ctx2d.stroke();
    }
    // Stitched grin
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.78, w * 0.70, h * 0.68);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    for (const sx of [0.38, 0.46, 0.54, 0.62]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * sx, h * 0.66);
      ctx2d.lineTo(w * sx, h * 0.77);
      ctx2d.stroke();
    }
  }, { width: 192, height: 192, roughness: 0.85, metalness: 0.0 });

  mountSurfaceDecal('head_stitched_face', headMesh, matFaceDecal, [L.rHead * 1.25, L.headH * 0.62], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: headGroup
  });

  if (L.hasHeavyHelm) {
    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rHead * 1.18, 0],
      [L.rHead * 1.38, 0.018 * S],
      [L.rHead * 1.16, 0.032 * S],
      [L.rHead * 1.12, L.headH * 0.34],
      [L.rHead * 0.94, L.headH * 0.54],
      [L.rHead * 0.46, L.headH * 0.66],
      [0, L.headH * 0.70]
    ], 18));
    const helmMesh = markNamedPart(makeMesh('training_kettle_helm', helmGeo, matIron));
    helmMesh.position.set(0, L.headH * 0.48, 0);
    helmMesh.rotation.set(-0.08, 0, -0.10);
    headGroup.add(helmMesh);
    helmGeo.dispose();

    const helmFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, 0], [0.09 * S, 0], [0.06 * S, 0.058 * S], [-0.05 * S, 0.052 * S]],
      0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const helmFin = makeMesh('helm_brass_crest', helmFinGeo, matBrass);
    helmFin.position.set(0.012 * S, L.headH * 1.10, 0);
    helmFin.rotation.set(-0.08, 0, -0.10);
    headGroup.add(helmFin);
    helmFinGeo.dispose();

    const helmRune = makeMesh('helm_brow_rune', runeGemGeo, matRune, false);
    helmRune.scale.setScalar(0.75);
    helmRune.position.set(0, L.headH * 0.66, L.rHead * 1.14);
    headGroup.add(helmRune);
  } else {
    // Top straw crest poking out of tied sack crown
    for (let ti = 0; ti < 3; ti++) {
      const a = (ti / 3) * Math.PI * 2 + 0.4;
      const strawTopGeo = makeTaperedTube([
        [0, 0, 0],
        [Math.cos(a) * 0.025 * S, 0.055 * S, Math.sin(a) * 0.025 * S],
        [Math.cos(a) * 0.055 * S, 0.095 * S, Math.sin(a) * 0.055 * S]
      ], [0.022 * S, 0.016 * S, 0.006 * S], 5, 6);
      const strawTop = makeMesh(`head_straw_tuft_${ti + 1}`, strawTopGeo, matStraw);
      strawTop.position.set(0, L.headH * 0.96, 0);
      headGroup.add(strawTop);
      strawTopGeo.dispose();
    }
  }
  runeGemGeo.dispose();
  rivetGeo.dispose();

  // 6. Asymmetric Storytelling Prop: Embedded Practice Arrow(s)
  const addEmbeddedArrow = (namePrefix, tipPos, tailPos, host) => {
    makeStrutBetween(`${namePrefix}_shaft`, tipPos, tailPos, [0.007 * S, 0.006 * S], matWoodDark, {
      embedA: 0.025 * S, embedB: 0, radialSeg: 6, parent: host
    });
    const dir = new THREE.Vector3(tailPos[0] - tipPos[0], tailPos[1] - tipPos[1], tailPos[2] - tipPos[2]).normalize();
    const fletchGeo = makeBeveledExtrude(
      [[0, 0], [0.068 * S, 0], [0.052 * S, 0.026 * S], [0.010 * S, 0.020 * S]],
      0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
    );
    const fletchAnchor = new THREE.Group();
    fletchAnchor.position.set(
      tailPos[0] - dir.x * 0.072 * S,
      tailPos[1] - dir.y * 0.072 * S,
      tailPos[2] - dir.z * 0.072 * S
    );
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
    fletchAnchor.quaternion.copy(q);
    for (let fi = 0; fi < 3; fi++) {
      const vane = makeMesh(`${namePrefix}_fletch_${fi + 1}`, fletchGeo, matFletch, false);
      vane.rotation.x = (fi / 3) * Math.PI * 2;
      fletchAnchor.add(vane);
    }
    host.add(fletchAnchor);
    fletchGeo.dispose();
  };

  addEmbeddedArrow(
    'practice_arrow_1',
    [L.rTorso * 0.56, L.torsoBotLocalY + L.torsoH * 0.72, L.rTorso * 0.58],
    [L.rTorso * 0.56 + 0.14 * S, L.torsoBotLocalY + L.torsoH * 0.72 + 0.09 * S, L.rTorso * 0.58 + 0.28 * S],
    recoilOffset
  );

  if (L.hasHeavyHelm) {
    addEmbeddedArrow(
      'practice_arrow_2',
      [L.barHalfSpan - 0.12 * S, 0.07 * S, 0.06 * S],
      [L.barHalfSpan - 0.16 * S, 0.13 * S, 0.34 * S],
      armBarOffset
    );
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', headGroup, [0, L.headH * 1.06, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small']
  });
  addSocket('slot_1', armBarOffset, [L.barHalfSpan, 0, 0], [0, 0, 0], {
    accepts: ['shield', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_2', armBarOffset, [-L.barHalfSpan, 0, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('slot_3', recoilOffset, [0, L.torsoMidLocalY + 0.03 * S, L.rTorso * 0.90], [0, 0, 0], {
    accepts: ['vfx_impact', 'projectile', 'vfx_status']
  });

  addAutoCollider([beamX, beamZ, plinthMesh], {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, barMesh, headMesh], {
    name: 'col_dummy_body',
    type: 'box',
    parentNode: recoilOffset,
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