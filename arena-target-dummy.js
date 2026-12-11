// Asset: arena_target_dummy | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Spring-hinged stylized arena training dummy with bullseye target, optional armor kit, embedded arrows, and glowing hit-sensor base.
export const meta = {
  id: 'arena_target_dummy',
  name: 'Arena Target Dummy',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'recoil_target', 'hit_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'training', 'target', 'dummy', 'combat', 'trigger', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front chest bullseye impact center for projectile sticks or hit VFX',
    slot_2: 'Left sparring crossbar tip for hanging shields, flags, or training gear',
    top_stack: 'Crown of dummy head or helmet for status VFX or decorative hats',
    interior_socket: 'Base spring-sensor hub for trigger status rings or arena pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_oak',
      options: ['arena_oak', 'iron_gladiator', 'arcane_construct']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.70,
      min: 1.45,
      max: 1.95,
      step: 0.05
    },
    hasArmorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    arrowCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    recoilAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Arena Champion Dummy',
      values: { colorway: 'arena_oak', accentColor: '', dummyHeight: 1.70, hasArmorKit: true, arrowCount: 2, recoilAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Squire Practice Post',
      values: { colorway: 'arena_oak', accentColor: '', dummyHeight: 1.45, hasArmorKit: false, arrowCount: 0, recoilAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Gladiator Heavy Dummy',
      values: { colorway: 'iron_gladiator', accentColor: '', dummyHeight: 1.95, hasArmorKit: true, arrowCount: 3, recoilAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Target Construct',
      values: { colorway: 'arcane_construct', accentColor: '#00E5FF', dummyHeight: 1.75, hasArmorKit: true, arrowCount: 1, recoilAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Riddled Archer Target',
      values: { colorway: 'iron_gladiator', accentColor: '#FF9E2C', dummyHeight: 1.60, hasArmorKit: false, arrowCount: 3, recoilAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'wooden_practice_sword',
    'archery_straw_butt',
    'arena_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_oak', 'iron_gladiator', 'arcane_construct'], 'arena_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.45, 1.95, 1.70);
  const hasArmorKit = options.hasArmorKit !== undefined ? Boolean(options.hasArmorKit) : true;
  const arrowCount = clampInt(options.arrowCount, 0, 3, 2);
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasArmorKit, arrowCount, recoilAmount, nightMode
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
    arena_oak: {
      wood: '#946238',
      woodDark: '#684223',
      burlap: '#C9AD82',
      straw: '#DFB654',
      leather: '#5E3822',
      iron: '#3E4550',
      steel: '#A6B3C2',
      brass: '#D4A24C',
      fletch: '#C93B4B',
      rune: '#FF9E2C'
    },
    iron_gladiator: {
      wood: '#6D4A30',
      woodDark: '#4B311E',
      burlap: '#A99780',
      straw: '#CFA44C',
      leather: '#4A2C1D',
      iron: '#2E343E',
      steel: '#8E9BAA',
      brass: '#C9963F',
      fletch: '#2F6FD6',
      rune: '#FF5E3A'
    },
    arcane_construct: {
      wood: '#564E66',
      woodDark: '#3A3448',
      burlap: '#9EA6B8',
      straw: '#B8C4D4',
      leather: '#3E3652',
      iron: '#2E3244',
      steel: '#B2C0D4',
      brass: '#D4B05C',
      fletch: '#7C4DFF',
      rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = dummyHeight / 1.70;
  const plinthH = 0.095 * S;
  const rPlinth = 0.34 * S;
  const skidLen = 0.78 * S;
  const skidW = 0.13 * S;
  const skidH = 0.072 * S;
  const springBaseY = plinthH;
  const springH = 0.145 * S;
  const rSpring = 0.068 * S;
  const hingeY = springBaseY + springH + 0.025 * S;
  const rPost = 0.046 * S;
  const postTopRelY = 1.24 * S;
  const torsoBotRelY = 0.32 * S;
  const torsoH = 0.64 * S;
  const torsoMidRelY = torsoBotRelY + torsoH * 0.5;
  const rTorso = 0.215 * S;
  const shoulderRelY = torsoBotRelY + torsoH * 0.78;
  const armSpan = 1.06 * S;
  const rArm = 0.038 * S;
  const neckRelY = torsoBotRelY + torsoH + 0.035 * S;
  const rHead = 0.148 * S;
  const headCenterRelY = neckRelY + rHead * 1.02;
  const rTarget = 0.165 * S;
  const targetDepth = 0.036 * S;
  const rBuckler = 0.185 * S;
  const rArrow = 0.0085 * S;
  const L = strictLayout({
    S, plinthH, rPlinth, skidLen, skidW, skidH,
    springBaseY, springH, rSpring, hingeY,
    rPost, postTopRelY, torsoBotRelY, torsoH, torsoMidRelY, rTorso,
    shoulderRelY, armSpan, rArm, neckRelY, rHead, headCenterRelY,
    rTarget, targetDepth, rBuckler, rArrow
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: wPreset
  });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: wPreset
  });
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', weathering: wPreset
  });
  const matStraw = makeMat('mat_dummy_straw', 'secondary_trim', {
    color: pal.straw, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: wPreset
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: wPreset
  });
  const matSteel = makeMat('mat_dummy_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: wPreset
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFletch = makeMat('mat_dummy_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.72, metalness: 0.02
  });
  const matRune = makeMat('mat_dummy_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_steel) matByName.mat_dummy_steel.color.set(p.steel);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_fletch) matByName.mat_dummy_fletch.color.set(p.fletch);
    if (matByName.mat_dummy_rune) {
      matByName.mat_dummy_rune.color.set(rCol);
      setDayEmissive(matByName.mat_dummy_rune, rCol, 0.24);
      setNightEmissive(matByName.mat_dummy_rune, rCol, 1.40);
    }
  });

  // ---- 1. Weighted Arena Plinth & Spring Sensor Base ----
  const baseParts = [];
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  baseParts.push(plinthMesh);
  plinthGeo.dispose();

  const skidXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidLen, L.skidH, L.skidW, 0.014 * S, 2, smoothVal));
  const skidX = markNamedPart(makeMesh('base_skid_x', skidXGeo, matWoodDark));
  skidX.position.set(0, L.skidH * 0.5, 0);
  animGroup.add(skidX);
  baseParts.push(skidX);
  skidXGeo.dispose();

  const skidZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW - 0.014 * S, L.skidH + 0.010 * S, L.skidLen, 0.014 * S, 2, smoothVal));
  const skidZ = markNamedPart(makeMesh('base_skid_z', skidZGeo, matWoodDark));
  skidZ.position.set(0, (L.skidH + 0.010 * S) * 0.5, 0);
  animGroup.add(skidZ);
  baseParts.push(skidZ);
  skidZGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.skidH + 0.024 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const footAnchors = [
    [L.skidLen * 0.43, 0, 'l'], [-L.skidLen * 0.43, 0, 'r'],
    [0, L.skidLen * 0.43, 'f'], [0, -L.skidLen * 0.43, 'b']
  ];
  for (const [bx, bz, tag] of footAnchors) {
    const br = makeMesh(`base_bracket_${tag}`, bracketGeo, matIron);
    br.position.set(bx, (L.skidH + 0.024 * S) * 0.5, bz);
    animGroup.add(br);
    baseParts.push(br);

    const bolt = makeMesh(`base_bolt_${tag}`, boltGeo, matBrass);
    bolt.position.set(bx, L.skidH + 0.026 * S, bz);
    animGroup.add(bolt);
  }
  bracketGeo.dispose();

  const housingGeo = makeLatheProfile([
    [0, 0],
    [0.155 * S, 0],
    [0.165 * S, 0.018 * S],
    [0.135 * S, 0.048 * S],
    [0.105 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 18);
  const springHousing = markNamedPart(makeMesh('base_spring_housing', housingGeo, matIron));
  springHousing.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(springHousing);
  baseParts.push(springHousing);
  housingGeo.dispose();

  const runeRingGeo = new THREE.TorusGeometry(0.146 * S, 0.012 * S, 8, 24);
  const runeRing = markNamedPart(makeMesh('base_hit_rune_ring', runeRingGeo, matRune, false));
  runeRing.rotation.x = Math.PI / 2;
  runeRing.position.set(0, L.plinthH + 0.018 * S, 0);
  animGroup.add(runeRing);
  runeRingGeo.dispose();

  const springGeo = wrapRibbonOnSurface(L.rSpring, L.springBaseY + 0.015 * S, L.hingeY + 0.008 * S, {
    turns: 4.5, samples: 54, thickness: 0.018 * S, width: 0.020 * S, profile: 'round'
  });
  const recoilSpring = markNamedPart(makeMesh('base_recoil_spring', springGeo, matSteel));
  animGroup.add(recoilSpring);
  springGeo.dispose();

  // ---- 2. Recoil Hinge Pivot (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-38, 12], z: [-18, 18] },
    defaultOpenRatio: recoilAmount
  }));
  const dummyOffset = makeOffsetGroup(leverPivot, 'dummy_recoil_offset', {
    rot: [-recoilAmount * 0.56, 0, 0]
  });

  const dummyColliderParts = [];

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.09 * S, 0.12 * S, 0.015 * S, 2, smoothVal));
  const hingeYoke = markNamedPart(makeMesh('hinge_yoke', yokeGeo, matIron));
  hingeYoke.position.set(0, 0.022 * S, 0);
  dummyOffset.add(hingeYoke);
  yokeGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.082 * S], [0.020 * S, -0.082 * S], [0.022 * S, -0.070 * S],
    [0.016 * S, -0.068 * S], [0.016 * S, 0.068 * S],
    [0.022 * S, 0.070 * S], [0.020 * S, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const hingePin = makeMesh('hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = -Math.PI / 2;
  hingePin.position.set(0, 0.008 * S, 0);
  dummyOffset.add(hingePin);
  pinGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.15, 0],
    [L.rPost * 1.05, 0.28 * S],
    [L.rPost * 0.96, L.torsoMidRelY],
    [L.rPost * 0.88, L.neckRelY],
    [L.rPost * 0.72, L.postTopRelY],
    [0, L.postTopRelY]
  ], 14);
  const spinePost = markNamedPart(makeMesh('spine_post', postGeo, matWood));
  spinePost.position.set(0, 0.01 * S, 0);
  dummyOffset.add(spinePost);
  dummyColliderParts.push(spinePost);
  postGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.55, 0], [L.rPost * 1.60, 0.025 * S],
    [L.rPost * 1.48, 0.072 * S], [0, 0.072 * S]
  ], 14);
  const waistCollar = makeMesh('post_reinforce_collar', collarGeo, matIron);
  waistCollar.position.set(0, L.torsoBotRelY - 0.048 * S, 0);
  dummyOffset.add(waistCollar);
  collarGeo.dispose();

  // Stuffed Burlap Torso Sack
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [L.rTorso * 0.42, 0.015 * S],
    [L.rTorso * 0.78, 0.08 * S],
    [L.rTorso * 0.72, 0.17 * S],
    [L.rTorso * 0.94, 0.32 * S],
    [L.rTorso * 1.04, 0.48 * S],
    [L.rTorso * 0.92, 0.58 * S],
    [L.rTorso * 0.52, L.torsoH],
    [0, L.torsoH]
  ], 22, [1.06, 1.0, 0.90]);
  const torsoMesh = markNamedPart(makeMesh('dummy_torso', torsoGeo, matBurlap));
  torsoMesh.position.set(0, L.torsoBotRelY, 0);
  dummyOffset.add(torsoMesh);
  dummyColliderParts.push(torsoMesh);
  torsoGeo.dispose();

  // Waist Cinch Rope + Back Knot & Hanging Tails
  const waistRopePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    waistRopePts.push([
      Math.cos(a) * L.rTorso * 0.79 * 1.06,
      L.torsoBotRelY + 0.165 * S + Math.sin(a * 2) * 0.006 * S,
      Math.sin(a) * L.rTorso * 0.79 * 0.90
    ]);
  }
  const waistRopeGeo = makeTaperedTube(waistRopePts, 0.022 * S, 24, 8, { closed: true, profile: 'round' });
  const waistRope = markNamedPart(makeMesh('waist_cinch_rope', waistRopeGeo, matStraw));
  dummyOffset.add(waistRope);
  waistRopeGeo.dispose();

  const knotGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.046 * S, 0.016 * S, 2, 2.2);
  const backKnot = makeMesh('back_rope_knot', knotGeo, matStraw);
  backKnot.position.set(0, L.torsoBotRelY + 0.165 * S, -L.rTorso * 0.76);
  dummyOffset.add(backKnot);
  knotGeo.dispose();

  for (const [ti, sx] of [[1, -1], [2, 1]]) {
    const tailPts = [
      [sx * 0.012 * S, L.torsoBotRelY + 0.155 * S, -L.rTorso * 0.76],
      [sx * 0.042 * S, L.torsoBotRelY + 0.085 * S, -L.rTorso * 0.80],
      [sx * 0.058 * S, L.torsoBotRelY + 0.015 * S, -L.rTorso * 0.75]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.015 * S, 0.012 * S, 0.016 * S], 10, 6);
    dummyOffset.add(makeMesh(`back_rope_tail_${ti}`, tailGeo, matStraw));
    tailGeo.dispose();
  }

  // Leather Cross-Harness Straps & Rear Buckle
  for (const [si, sx] of [[1, -1], [2, 1]]) {
    const strapPts = [
      [sx * 0.13 * S, L.torsoBotRelY + L.torsoH * 0.92, -0.05 * S],
      [sx * 0.14 * S, L.torsoBotRelY + L.torsoH * 0.90, 0.09 * S],
      [0, L.torsoBotRelY + L.torsoH * 0.56, L.rTorso * 0.94],
      [-sx * 0.14 * S, L.torsoBotRelY + 0.18 * S, 0.11 * S],
      [-sx * 0.15 * S, L.torsoBotRelY + 0.18 * S, -0.09 * S],
      [0, L.torsoBotRelY + L.torsoH * 0.54, -L.rTorso * 0.92]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 24, 6, { profile: 'strap', aspect: 2.2 });
    dummyOffset.add(makeMesh(`harness_strap_${si}`, strapGeo, matLeather));
    strapGeo.dispose();
  }
  const backBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const backBuckle = makeMesh('back_harness_buckle', backBuckleGeo, matBrass);
  backBuckle.position.set(0, L.torsoBotRelY + L.torsoH * 0.54, -L.rTorso * 0.93);
  dummyOffset.add(backBuckle);
  backBuckleGeo.dispose();

  // Bursting Straw Tufts at Waist & Neck
  const strawSpecs = [
    [-0.14, L.torsoBotRelY + 0.09, 0.08, -0.45, 0.25, 0.42],
    [0.15, L.torsoBotRelY + 0.10, -0.07, 0.35, -0.30, -0.52],
    [-0.08, L.torsoBotRelY + 0.08, -0.14, 0.48, 0.15, 0.18],
    [0.10, L.neckRelY - 0.01, 0.05, -0.22, 0.12, -0.55],
    [-0.09, L.neckRelY - 0.01, -0.05, 0.25, -0.18, 0.52]
  ];
  for (let i = 0; i < strawSpecs.length; i++) {
    const [tx, ty, tz, rx, ry, rz] = strawSpecs[i];
    const tuftGeo = makeFaceted(makeLatheProfile([
      [0, 0], [0.016 * S, 0.012 * S], [0.028 * S, 0.065 * S], [0.018 * S, 0.115 * S], [0, 0.128 * S]
    ], 6));
    const tuft = makeMesh(`straw_tuft_${i + 1}`, tuftGeo, matStraw);
    tuft.position.set(tx * S, ty, tz * S);
    tuft.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
    dummyOffset.add(tuft);
    tuftGeo.dispose();
  }

  // Front Painted Target Bullseye Board + Circular Decal + Center Rune Stud
  const boardGeo = makeLatheProfile([
    [0, -L.targetDepth * 0.5],
    [L.rTarget * 0.96, -L.targetDepth * 0.5],
    [L.rTarget, -L.targetDepth * 0.15],
    [L.rTarget, L.targetDepth * 0.25],
    [L.rTarget * 0.90, L.targetDepth * 0.5],
    [0, L.targetDepth * 0.5]
  ], 24);
  const targetBoard = markNamedPart(makeMesh('chest_target_board', boardGeo, matWood));
  targetBoard.rotation.x = Math.PI / 2;
  targetBoard.position.set(0, L.torsoMidRelY + 0.045 * S, L.rTorso * 0.89);
  dummyOffset.add(targetBoard);
  boardGeo.dispose();

  const boardRimGeo = new THREE.TorusGeometry(L.rTarget * 0.98, 0.012 * S, 8, 24);
  const boardRim = makeMesh('chest_target_rim', boardRimGeo, matIron);
  boardRim.position.set(0, L.torsoMidRelY + 0.045 * S, L.rTorso * 0.89);
  dummyOffset.add(boardRim);
  boardRimGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_dummy_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const rings = [
      [1.0, '#FFF4E0'],
      [0.78, '#C93B4B'],
      [0.54, '#FFF4E0'],
      [0.32, '#C93B4B'],
      [0.14, '#F2B83B']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(58, 38, 22, 0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.66, metalness: 0.04 });

  const bullseyeDiam = L.rTarget * 1.72;
  mountSurfaceDecal('chest_bullseye_decal', targetBoard, matBullseyeDecal, [bullseyeDiam, bullseyeDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dummyOffset
  });

  const bullseyeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const bullseyeCore = makeMesh('chest_bullseye_core', bullseyeCoreGeo, matRune, false);
  bullseyeCore.scale.set(1.0, 1.0, 0.55);
  bullseyeCore.position.set(0, L.torsoMidRelY + 0.045 * S, L.rTorso * 0.89 + L.targetDepth * 0.5 + 0.009 * S);
  dummyOffset.add(bullseyeCore);
  bullseyeCoreGeo.dispose();

  // Rear Arena Stencil Tag on Back of Torso
  const matBackTagDecal = makeCanvasDecal('mat_dummy_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA 01', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.05 });

  const backBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const backBoard = makeMesh('back_arena_plaque', backBoardGeo, matWoodDark);
  backBoard.position.set(0, L.torsoMidRelY + 0.14 * S, -L.rTorso * 0.86);
  dummyOffset.add(backBoard);
  backBoardGeo.dispose();

  mountSurfaceDecal('back_arena_decal', backBoard, matBackTagDecal, [0.155 * S, 0.075 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: dummyOffset
  });

  // ---- 3. Sculpted Burlap Head & Optional Helmet ----
  const neckRopeGeo = new THREE.TorusGeometry(L.rPost * 1.38, 0.018 * S, 8, 16);
  const neckRope = makeMesh('neck_cinch_rope', neckRopeGeo, matStraw);
  neckRope.rotation.x = Math.PI / 2;
  neckRope.position.set(0, L.neckRelY, 0);
  dummyOffset.add(neckRope);
  neckRopeGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, -L.rHead * 0.92],
    [L.rHead * 0.55, -L.rHead * 0.88],
    [L.rHead * 0.96, -L.rHead * 0.40],
    [L.rHead * 1.04, 0.04 * S],
    [L.rHead * 0.92, L.rHead * 0.62],
    [L.rHead * 0.58, L.rHead * 0.94],
    [0, L.rHead * 1.02]
  ], 20, [1.0, 1.04, 0.96]);
  const headMesh = markNamedPart(makeMesh('dummy_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headCenterRelY, 0);
  headMesh.rotation.z = 0.045;
  dummyOffset.add(headMesh);
  dummyColliderParts.push(headMesh);
  headGeo.dispose();

  // Stitched X-Button Eyes
  const stitchBarGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [ei, sx] of [[1, 1], [2, -1]]) {
    for (const [bi, ang] of [[1, Math.PI / 4], [2, -Math.PI / 4]]) {
      const bar = makeMesh(`head_eye_x_${ei}_${bi}`, stitchBarGeo, matIron);
      bar.position.set(sx * 0.056 * S, L.headCenterRelY + 0.012 * S, L.rHead * 0.94);
      bar.rotation.z = ang;
      bar.rotation.y = sx * 0.28;
      dummyOffset.add(bar);
    }
  }
  stitchBarGeo.dispose();

  const mouthGeo = makeRoundedBox(0.072 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const mouthBar = makeMesh('head_stitch_mouth', mouthGeo, matLeather);
  mouthBar.position.set(0, L.headCenterRelY - 0.052 * S, L.rHead * 0.94);
  mouthBar.rotation.z = -0.06;
  dummyOffset.add(mouthBar);
  mouthGeo.dispose();

  let topSocketY = L.headCenterRelY + L.rHead * 1.12;

  if (hasArmorKit) {
    // Stylized Iron Kettle-Helm with Brass Trim & Top Finial
    const helmGeo = makeLatheProfile([
      [0, 0.01 * S],
      [L.rHead * 1.04, 0.01 * S],
      [L.rHead * 1.42, -0.024 * S],
      [L.rHead * 1.46, -0.008 * S],
      [L.rHead * 1.14, 0.032 * S],
      [L.rHead * 1.06, 0.115 * S],
      [L.rHead * 0.74, 0.175 * S],
      [L.rHead * 0.24, 0.205 * S],
      [0, 0.212 * S]
    ], 22);
    const dummyHelm = markNamedPart(makeMesh('dummy_kettle_helm', helmGeo, matSteel));
    dummyHelm.position.set(0, L.headCenterRelY + 0.018 * S, 0);
    dummyHelm.rotation.set(-0.08, 0, -0.09);
    dummyOffset.add(dummyHelm);
    helmGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.020 * S, 0.024 * S], [0.008 * S, 0.062 * S], [0, 0.072 * S]
    ], 10);
    const helmFinial = makeMesh('helm_brass_finial', finialGeo, matBrass);
    helmFinial.position.set(0.018 * S, L.headCenterRelY + 0.215 * S, -0.016 * S);
    helmFinial.rotation.set(-0.08, 0, -0.09);
    dummyOffset.add(helmFinial);
    finialGeo.dispose();

    topSocketY = L.headCenterRelY + 0.285 * S;

    // Asymmetric Riveted Left Shoulder Pauldron (+X)
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.18 * S, 0.024 * S, 0.85, 0.65, {
      segX: 10, segY: 8, oval: 0.75
    }));
    const pauldronL = markNamedPart(makeMesh('dummy_pauldron_l', pauldronGeo, matSteel));
    pauldronL.position.set(L.rTorso * 1.05, L.shoulderRelY + 0.055 * S, 0);
    pauldronL.rotation.set(0, Math.PI / 2, 0.42);
    dummyOffset.add(pauldronL);
    pauldronGeo.dispose();

    for (const [ri, rz] of [[1, 0.055], [2, -0.055]]) {
      const rv = makeMesh(`pauldron_rivet_${ri}`, boltGeo, matBrass);
      rv.position.set(L.rTorso * 1.15, L.shoulderRelY + 0.048 * S, rz * S);
      dummyOffset.add(rv);
    }
  } else {
    // Bare Tied Sack Crown Knot + Straw Crown Tuft
    const crownKnotGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0.008 * S], [0.024 * S, 0.032 * S], [0.052 * S, 0.078 * S], [0, 0.090 * S]
    ], 12);
    const crownKnot = markNamedPart(makeMesh('head_sack_knot', crownKnotGeo, matBurlap));
    crownKnot.position.set(0.012 * S, L.headCenterRelY + L.rHead * 0.92, -0.01 * S);
    crownKnot.rotation.z = -0.18;
    dummyOffset.add(crownKnot);
    crownKnotGeo.dispose();
    topSocketY = L.headCenterRelY + L.rHead * 1.02 + 0.09 * S;
  }

  // ---- 4. Swinging Sparring Crossbar Pivot ----
  const crossbarPivot = markNamedPart(mountPivotAtLocal('crossbar_pivot', dummyOffset, [0, L.shoulderRelY, 0], {
    role: 'arm_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.13 * S, 0.014 * S, 2, smoothVal));
  const shoulderClamp = makeMesh('shoulder_clamp', clampGeo, matIron);
  crossbarPivot.add(shoulderClamp);
  clampGeo.dispose();

  const barHalf = L.armSpan * 0.5;
  const barGeo = makeLatheProfile([
    [0, -barHalf],
    [L.rArm * 0.88, -barHalf],
    [L.rArm * 1.02, -barHalf * 0.45],
    [L.rArm * 1.08, 0],
    [L.rArm * 1.02, barHalf * 0.45],
    [L.rArm * 0.88, barHalf],
    [0, barHalf]
  ], 14);
  const sparringBar = markNamedPart(makeMesh('sparring_crossbar', barGeo, matWood));
  sparringBar.rotation.z = -Math.PI / 2;
  crossbarPivot.add(sparringBar);
  barGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, -0.085 * S], [L.rArm * 1.32, -0.085 * S], [L.rArm * 1.56, -0.052 * S],
    [L.rArm * 1.56, 0.052 * S], [L.rArm * 1.32, 0.085 * S], [0, 0.085 * S]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rArm * 1.04, 0], [L.rArm * 0.96, 0.028 * S], [0, 0.036 * S]
  ], 12);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pad = makeMesh(`arm_pad_${sideTag}`, padGeo, matLeather);
    pad.rotation.z = -Math.PI / 2;
    pad.position.set(sx * (barHalf - 0.115 * S), 0, 0);
    crossbarPivot.add(pad);

    const wrap = makeMesh(`arm_rope_${sideTag}`, new THREE.TorusGeometry(L.rArm * 1.48, 0.011 * S, 8, 14), matStraw);
    wrap.rotation.y = Math.PI / 2;
    wrap.position.set(sx * (barHalf - 0.115 * S), 0, 0);
    crossbarPivot.add(wrap);

    const cap = makeMesh(`arm_cap_${sideTag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * (barHalf - 0.008 * S), 0, 0);
    crossbarPivot.add(cap);
  }
  padGeo.dispose();
  capGeo.dispose();

  if (hasArmorKit) {
    // Studded Wooden Buckler Shield on Right Arm (-X)
    const bucklerGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rBuckler * 0.94, -0.018 * S],
      [L.rBuckler, 0],
      [L.rBuckler * 0.96, 0.020 * S],
      [L.rBuckler * 0.34, 0.036 * S],
      [0, 0.042 * S]
    ], 22);
    const armBuckler = markNamedPart(makeMesh('arm_training_buckler', bucklerGeo, matWoodDark));
    armBuckler.rotation.x = Math.PI / 2;
    armBuckler.position.set(-(barHalf - 0.13 * S), -0.035 * S, 0.068 * S);
    crossbarPivot.add(armBuckler);
    bucklerGeo.dispose();

    const bucklerRim = makeMesh('buckler_iron_rim', new THREE.TorusGeometry(L.rBuckler * 0.98, 0.013 * S, 8, 22), matIron);
    bucklerRim.position.set(-(barHalf - 0.13 * S), -0.035 * S, 0.068 * S);
    crossbarPivot.add(bucklerRim);

    const bossGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.046 * S, 0.032 * S], [0, 0.044 * S]
    ], 14);
    const bucklerBoss = makeMesh('buckler_steel_boss', bossGeo, matSteel);
    bucklerBoss.rotation.x = Math.PI / 2;
    bucklerBoss.position.set(-(barHalf - 0.13 * S), -0.035 * S, 0.095 * S);
    crossbarPivot.add(bucklerBoss);
    bossGeo.dispose();

    for (let bi = 0; bi < 6; bi++) {
      const ba = (bi / 6) * Math.PI * 2;
      const stud = makeMesh(`buckler_stud_${bi + 1}`, boltGeo, matBrass);
      stud.position.set(
        -(barHalf - 0.13 * S) + Math.cos(ba) * L.rBuckler * 0.78,
        -0.035 * S + Math.sin(ba) * L.rBuckler * 0.78,
        0.092 * S
      );
      crossbarPivot.add(stud);
    }
  }

  boltGeo.dispose();

  // ---- 5. Embedded Practice Arrows (Structure Knob: 0..3) ----
  const arrowSpecs = [
    { pos: [0.055 * S, L.torsoMidRelY + 0.085 * S, L.rTorso * 0.88], rot: [0.18, -0.22, 0] },
    { pos: [-0.072 * S, L.torsoMidRelY - 0.015 * S, L.rTorso * 0.87], rot: [-0.14, 0.28, 0] },
    { pos: [0.115 * S, L.torsoBotRelY + L.torsoH * 0.76, L.rTorso * 0.72], rot: [0.24, -0.34, 0] }
  ];
  if (arrowCount > 0) {
    const shaftGeo = makeLatheProfile([
      [0, -0.04 * S], [L.rArrow, -0.04 * S], [L.rArrow, 0.34 * S], [L.rArrow * 1.25, 0.36 * S], [0, 0.365 * S]
    ], 8);
    const fletchGeo = makeBeveledExtrude([
      [0, 0], [0.034 * S, 0.018 * S], [0.030 * S, 0.088 * S], [0, 0.076 * S]
    ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });

    for (let i = 0; i < arrowCount; i++) {
      const sp = arrowSpecs[i];
      const arrowGrp = makeOffsetGroup(dummyOffset, `embedded_arrow_${i + 1}`, {
        pos: sp.pos,
        rot: sp.rot
      });
      const shaft = makeMesh(`arrow_shaft_${i + 1}`, shaftGeo, matWoodDark);
      shaft.rotation.x = Math.PI / 2;
      arrowGrp.add(shaft);

      for (let fi = 0; fi < 3; fi++) {
        const vane = makeMesh(`arrow_fletch_${i + 1}_${fi + 1}`, fletchGeo, matFletch);
        vane.position.set(0, 0, 0.255 * S);
        vane.rotation.x = Math.PI / 2;
        vane.rotation.y = (fi / 3) * Math.PI * 2;
        arrowGrp.add(vane);
      }
    }
    shaftGeo.dispose();
    fletchGeo.dispose();
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('slot_1', dummyOffset, [0, L.torsoMidRelY + 0.045 * S, L.rTorso * 0.89 + L.targetDepth * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', crossbarPivot, [barHalf, 0, 0], [0, Math.PI / 2, 0], {
    accepts: ['shield', 'weapon_melee', 'prop_small']
  });
  addSocket('top_stack', dummyOffset, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(baseParts, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(dummyColliderParts, {
    name: 'col_dummy_body',
    type: 'capsule',
    parentNode: dummyOffset,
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