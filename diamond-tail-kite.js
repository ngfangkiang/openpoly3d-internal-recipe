// Asset: diamond_tail_kite | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Diamond Tail Kite tethered to a wooden crank winder spool with skinned flowing ribbon tail.
// Archetype: interactive_prop | Rig: static_diorama | 4-View Polished

export const meta = {
  id: 'diamond_tail_kite',
  name: 'Diamond Tail Kite',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'outdoor_prop', 'animated_tail', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kite', 'diamond_kite', 'wind', 'park', 'cozy', 'festival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front ledge of the wooden reel plinth for placing a small camp mug or lantern',
    slot_1: 'Tail-tip wind trail anchor for attaching ribbon or breeze VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_sun',
      options: ['festival_sun', 'coastal_breeze', 'autumn_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kiteSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasWingStreamers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tailBowCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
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
      label: 'Festival Sun Kite',
      values: { colorway: 'festival_sun', accentColor: '', kiteSpan: 0.96, hasWingStreamers: true, tailBowCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coastal Kite',
      values: { colorway: 'coastal_breeze', accentColor: '', kiteSpan: 0.75, hasWingStreamers: false, tailBowCount: 2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Autumn Festival Kite',
      values: { colorway: 'autumn_maple', accentColor: '', kiteSpan: 1.25, hasWingStreamers: true, tailBowCount: 6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Night-Glow Kite',
      values: { colorway: 'coastal_breeze', accentColor: '#00E5FF', kiteSpan: 1.00, hasWingStreamers: true, tailBowCount: 5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic Maple Kite',
      values: { colorway: 'autumn_maple', accentColor: '#FF9E2C', kiteSpan: 1.15, hasWingStreamers: false, tailBowCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_picnic_basket',
    'foldable_camp_chair',
    'windsock_pole_banner',
    'portable_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_sun', 'coastal_breeze', 'autumn_maple'], 'festival_sun');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kiteSpan = clamp(options.kiteSpan, 0.75, 1.25, 0.96);
  const hasWingStreamers = options.hasWingStreamers !== undefined ? Boolean(options.hasWingStreamers) : true;
  const tailBowCount = clampInt(options.tailBowCount, 2, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kiteSpan, hasWingStreamers, tailBowCount, nightMode, scale: scaleVal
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
    festival_sun: {
      sailA: '#D9434E',
      sailB: '#F5B841',
      ribbon: '#FFF3D6',
      bowA: '#2F6FD6',
      bowB: '#D9434E',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      leather: '#5A3A22',
      brass: '#D4A24C',
      cord: '#EFE6D5',
      glow: '#FF9E2C'
    },
    coastal_breeze: {
      sailA: '#2F6FD6',
      sailB: '#4CC3D9',
      ribbon: '#EEF7FC',
      bowA: '#FF7058',
      bowB: '#F5C451',
      wood: '#A67C52',
      woodDark: '#6F4E30',
      leather: '#5E4028',
      brass: '#D6B15C',
      cord: '#F4F0E6',
      glow: '#00E5FF'
    },
    autumn_maple: {
      sailA: '#C94A29',
      sailB: '#E69F3E',
      ribbon: '#FCECD2',
      bowA: '#3B8C5A',
      bowB: '#A63329',
      wood: '#8A5A36',
      woodDark: '#5C381E',
      leather: '#4E311D',
      brass: '#CFA049',
      cord: '#E8DEC8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_sun;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.44 * S;
  const plinthH = 0.048 * S;
  const plinthD = 0.34 * S;
  const standHalfX = 0.135 * S;
  const standH = 0.28 * S;
  const spoolY = plinthH + 0.21 * S;
  const spoolZ = -0.02 * S;
  const rFlange = 0.095 * S;
  const rTwine = 0.064 * S;
  const spoolLen = 0.21 * S;

  const towY = 1.06 * S;
  const towZ = 0.14 * S;
  const bridleDepth = 0.22 * S;
  const kiteW = kiteSpan * S;
  const kiteH = kiteSpan * 1.24 * S;
  const halfW = kiteW * 0.5;
  const topH = kiteH * 0.36;
  const botH = kiteH * 0.64;
  const sailCenterY = 0.24 * S;
  const sailZ = -bridleDepth;
  const dihedralRad = 0.085;
  const sailThick = 0.016 * S;
  const rSpar = 0.011 * S;
  const rCord = 0.0045 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, standHalfX, standH, spoolY, spoolZ,
    rFlange, rTwine, spoolLen, towY, towZ, bridleDepth,
    kiteW, kiteH, halfW, topH, botH, sailCenterY, sailZ,
    dihedralRad, sailThick, rSpar, rCord, tailBowCount, hasWingStreamers
  });

  const matSailA = makeMat('mat_kite_sail_a', 'cloth_accent', {
    color: pal.sailA, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matSailB = makeMat('mat_kite_sail_b', 'primary_surface', {
    color: pal.sailB, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matRibbon = makeMat('mat_kite_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02,
    side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold'
  });
  const matBowA = makeMat('mat_kite_bow_a', 'cloth_accent', {
    color: pal.bowA, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBowB = makeMat('mat_kite_bow_b', 'cloth_accent', {
    color: pal.bowB, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_kite_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_kite_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_kite_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matCord = makeMat('mat_kite_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_kite_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_kite_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_sun;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kite_sail_a) matByName.mat_kite_sail_a.color.set(p.sailA);
    if (matByName.mat_kite_sail_b) matByName.mat_kite_sail_b.color.set(p.sailB);
    if (matByName.mat_kite_ribbon) matByName.mat_kite_ribbon.color.set(p.ribbon);
    if (matByName.mat_kite_bow_a) matByName.mat_kite_bow_a.color.set(p.bowA);
    if (matByName.mat_kite_bow_b) matByName.mat_kite_bow_b.color.set(p.bowB);
    if (matByName.mat_kite_wood) matByName.mat_kite_wood.color.set(p.wood);
    if (matByName.mat_kite_wood_dark) matByName.mat_kite_wood_dark.color.set(p.woodDark);
    if (matByName.mat_kite_leather) matByName.mat_kite_leather.color.set(p.leather);
    if (matByName.mat_kite_cord) matByName.mat_kite_cord.color.set(p.cord);
    if (matByName.mat_kite_brass) matByName.mat_kite_brass.color.set(p.brass);
    if (matByName.mat_kite_glow) {
      matByName.mat_kite_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kite_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_kite_glow, gHex, 1.45);
    }
  });

  // 1. Grounded Wooden Winder Plinth & Spool Cradle
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.35, 0.96));
  const plinthMesh = markNamedPart(makeMesh('reel_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.062 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      f.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.62, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const uprightPts = [
    [-0.042 * S, 0], [0.042 * S, 0],
    [0.028 * S, L.standH], [-0.028 * S, L.standH]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uprightPts, 0.034 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const standL = markNamedPart(makeMesh('reel_stand_l', uprightGeo, matWood));
  standL.position.set(L.standHalfX, L.plinthH - 0.012 * S, L.spoolZ);
  animGroup.add(standL);
  const standR = markNamedPart(makeMesh('reel_stand_r', uprightGeo, matWood));
  standR.position.set(-L.standHalfX, L.plinthH - 0.012 * S, L.spoolZ);
  animGroup.add(standR);
  uprightGeo.dispose();

  const braceGeo = makeRoundedBox(L.standHalfX * 2 - 0.01 * S, 0.028 * S, 0.032 * S, 0.007 * S, 1, 2.5);
  const brace = makeMesh('reel_cross_brace', braceGeo, matWoodDark);
  brace.position.set(0, L.plinthH + 0.055 * S, L.spoolZ);
  animGroup.add(brace);
  braceGeo.dispose();

  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.spoolY, L.spoolZ], {
    role: 'reel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const axleGeo = makeLatheProfile([
    [0, -L.standHalfX - 0.05 * S], [0.014 * S, -L.standHalfX - 0.05 * S],
    [0.014 * S, L.standHalfX + 0.07 * S], [0, L.standHalfX + 0.07 * S]
  ], 12);
  const axleMesh = makeMesh('spool_axle', axleGeo, matBrass);
  axleMesh.rotation.z = -Math.PI * 0.5;
  spoolPivot.add(axleMesh);
  axleGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rFlange, -0.012 * S],
    [L.rFlange + 0.004 * S, 0], [L.rFlange, 0.012 * S], [0, 0.012 * S]
  ], 20);
  for (const [fTag, fx] of [['l', L.spoolLen * 0.5 - 0.012 * S], ['r', -L.spoolLen * 0.5 + 0.012 * S]]) {
    const fl = markNamedPart(makeMesh(`spool_flange_${fTag}`, flangeGeo, matWood));
    fl.rotation.z = -Math.PI * 0.5;
    fl.position.set(fx, 0, 0);
    spoolPivot.add(fl);
  }
  flangeGeo.dispose();

  const twineHalf = L.spoolLen * 0.5 - 0.018 * S;
  const twineGeo = makeLatheProfile([
    [0, -twineHalf], [L.rTwine * 0.92, -twineHalf],
    [L.rTwine, -twineHalf * 0.45], [L.rTwine * 1.04, 0],
    [L.rTwine, twineHalf * 0.45], [L.rTwine * 0.92, twineHalf], [0, twineHalf]
  ], 20);
  const twineDrum = markNamedPart(makeMesh('spool_twine_drum', twineGeo, matCord));
  twineDrum.rotation.z = -Math.PI * 0.5;
  spoolPivot.add(twineDrum);
  twineGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const crankArm = makeMesh('spool_crank_arm', crankArmGeo, matBrass);
  crankArm.position.set(L.standHalfX + 0.055 * S, 0.036 * S, 0);
  spoolPivot.add(crankArm);
  crankArmGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.018 * S, 0.025 * S],
    [0.016 * S, 0.058 * S], [0.009 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const crankKnob = makeMesh('spool_crank_knob', knobGeo, matWoodDark);
  crankKnob.rotation.z = -Math.PI * 0.5;
  crankKnob.position.set(L.standHalfX + 0.060 * S, 0.072 * S, 0);
  spoolPivot.add(crankKnob);
  knobGeo.dispose();

  // Taut Tether Line from Spool Drum to Kite Tow Ring
  const tetherMesh = markNamedPart(makeStrutBetween(
    'kite_tether_line',
    [0, L.spoolY + L.rTwine * 0.85, L.spoolZ + 0.02 * S],
    [0, L.towY, L.towZ],
    L.rCord,
    matCord,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  ));

  // 2. Hero Diamond Kite Assembly (Mounted at Tow Ring Pivot)
  const kitePivot = markNamedPart(mountPivotAtLocal('kite_pivot', animGroup, [0, L.towY, L.towZ], {
    role: 'kite_breeze_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.45, bobAmpMeters: 0.025, bobHz: 0.58 }
  }));

  const towRing = makeMesh('kite_tow_ring', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 16), matBrass);
  towRing.rotation.y = Math.PI * 0.5;
  kitePivot.add(towRing);

  const kiteOffset = makeOffsetGroup(kitePivot, 'kite_breeze_offset', {
    rot: [-0.26, 0.03, 0.04]
  });

  const topPt = [0, L.sailCenterY + L.topH, L.sailZ];
  const botPt = [0, L.sailCenterY - L.botH, L.sailZ];
  const bowBackZ = L.sailZ - Math.sin(L.dihedralRad) * L.halfW;
  const leftPt = [L.halfW, L.sailCenterY, bowBackZ];
  const rightPt = [-L.halfW, L.sailCenterY, bowBackZ];
  const centerPt = [0, L.sailCenterY, L.sailZ];

  // 3-Point Bridle Cords (Zero-Gap Bridge from Tow Ring to Kite Frame)
  makeStrutBetween('bridle_top', [0, 0, 0], [0, L.sailCenterY + L.topH * 0.62, L.sailZ], L.rCord * 0.88, matCord, { embed: 0.012 * S, radialSeg: 8, parent: kiteOffset });
  makeStrutBetween('bridle_bot', [0, 0, 0], [0, L.sailCenterY - L.botH * 0.36, L.sailZ], L.rCord * 0.88, matCord, { embed: 0.012 * S, radialSeg: 8, parent: kiteOffset });
  makeStrutBetween('bridle_left', [0, 0, 0], [L.halfW * 0.36, L.sailCenterY, L.sailZ - Math.sin(L.dihedralRad) * L.halfW * 0.36], L.rCord * 0.82, matCord, { embed: 0.012 * S, radialSeg: 8, parent: kiteOffset });
  makeStrutBetween('bridle_right', [0, 0, 0], [-L.halfW * 0.36, L.sailCenterY, L.sailZ - Math.sin(L.dihedralRad) * L.halfW * 0.36], L.rCord * 0.82, matCord, { embed: 0.012 * S, radialSeg: 8, parent: kiteOffset });

  // 4 Sculpted Color-Blocked Diamond Sail Quadrants with Aerodynamic Dihedral Bow
  const gap = 0.008 * S;
  const sailMeshes = [];
  const quadDefs = [
    { name: 'kite_sail_tl', sgnX: 1, pts: [[gap, gap], [L.halfW - gap, gap], [gap, L.topH - gap]], mat: matSailA },
    { name: 'kite_sail_tr', sgnX: -1, pts: [[-gap, gap], [-gap, L.topH - gap], [-L.halfW + gap, gap]], mat: matSailB },
    { name: 'kite_sail_bl', sgnX: 1, pts: [[gap, -gap], [gap, -L.botH + gap], [L.halfW - gap, -gap]], mat: matSailB },
    { name: 'kite_sail_br', sgnX: -1, pts: [[-gap, -gap], [-L.halfW + gap, -gap], [-gap, -L.botH + gap]], mat: matSailA }
  ];
  for (const q of quadDefs) {
    const qGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(q.pts, L.sailThick, 0.0045 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const qMesh = markNamedPart(makeMesh(q.name, qGeo, q.mat));
    qMesh.position.set(0, L.sailCenterY, L.sailZ);
    qMesh.rotation.y = q.sgnX * L.dihedralRad;
    kiteOffset.add(qMesh);
    sailMeshes.push(qMesh);
    qGeo.dispose();
  }

  // Front Stitched Seam Ribs & Center Sunburst Medallion
  const seamVertGeo = makeRoundedBox(0.015 * S, L.kiteH - 0.04 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const seamVert = makeMesh('kite_seam_vertical', seamVertGeo, matLeather);
  seamVert.position.set(0, L.sailCenterY + (L.topH - L.botH) * 0.5, L.sailZ + L.sailThick * 0.5 + 0.002 * S);
  kiteOffset.add(seamVert);
  seamVertGeo.dispose();

  const seamBowGeo = makeTaperedTube([
    [leftPt[0], leftPt[1], leftPt[2] + L.sailThick * 0.5 + 0.003 * S],
    [0, L.sailCenterY, L.sailZ + L.sailThick * 0.5 + 0.004 * S],
    [rightPt[0], rightPt[1], rightPt[2] + L.sailThick * 0.5 + 0.003 * S]
  ], 0.008 * S, 16, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1] });
  const seamBow = makeMesh('kite_seam_horizontal', seamBowGeo, matLeather);
  kiteOffset.add(seamBow);
  seamBowGeo.dispose();

  const rEmblem = 0.088 * S;
  const emblemBezelGeo = makeLatheProfile([
    [0, 0], [rEmblem, 0], [rEmblem + 0.006 * S, 0.007 * S],
    [rEmblem * 0.96, 0.016 * S], [0, 0.016 * S]
  ], 24);
  const emblemBezel = markNamedPart(makeMesh('kite_center_medallion', emblemBezelGeo, matBrass));
  emblemBezel.rotation.x = Math.PI * 0.5;
  emblemBezel.position.set(0, L.sailCenterY, L.sailZ + L.sailThick * 0.5 + 0.004 * S);
  kiteOffset.add(emblemBezel);
  emblemBezelGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_kite_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#2B2330';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F5C451';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const aL = a - 0.16;
      const aR = a + 0.16;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rOuter - 22), cy + Math.sin(a) * (rOuter - 22));
      ctx2d.lineTo(cx + Math.cos(aL) * (rOuter * 0.34), cy + Math.sin(aL) * (rOuter * 0.34));
      ctx2d.lineTo(cx + Math.cos(aR) * (rOuter * 0.34), cy + Math.sin(aR) * (rOuter * 0.34));
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('kite_emblem_art', emblemBezel, matEmblemDecal, [rEmblem * 1.72, rEmblem * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: kiteOffset
  });

  const centerGem = makeMesh('kite_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  centerGem.position.set(0, L.sailCenterY, L.sailZ + L.sailThick * 0.5 + 0.026 * S);
  kiteOffset.add(centerGem);

  // Back (-Z) Bamboo Spars, Cross-Lashing Hub & Perimeter Frame Cord
  const spineGeo = makeTaperedTube([
    [topPt[0], topPt[1] + 0.02 * S, topPt[2] - L.sailThick * 0.5 - L.rSpar * 0.7],
    [0, L.sailCenterY, L.sailZ - L.sailThick * 0.5 - L.rSpar * 0.7],
    [botPt[0], botPt[1] - 0.02 * S, botPt[2] - L.sailThick * 0.5 - L.rSpar * 0.7]
  ], [L.rSpar * 0.85, L.rSpar * 1.15, L.rSpar * 0.90], 14, 10, { profile: 'round' });
  const spineMesh = markNamedPart(makeMesh('kite_spine_spar', spineGeo, matWood));
  kiteOffset.add(spineMesh);
  spineGeo.dispose();

  const crossGeo = makeTaperedTube([
    [leftPt[0] + 0.02 * S, leftPt[1], leftPt[2] - L.sailThick * 0.5 - L.rSpar * 0.7],
    [0, L.sailCenterY, L.sailZ - L.sailThick * 0.5 - L.rSpar * 1.6],
    [rightPt[0] - 0.02 * S, rightPt[1], rightPt[2] - L.sailThick * 0.5 - L.rSpar * 0.7]
  ], [L.rSpar * 0.82, L.rSpar * 1.12, L.rSpar * 0.82], 16, 10, { profile: 'round' });
  const crossMesh = markNamedPart(makeMesh('kite_cross_spar', crossGeo, matWood));
  kiteOffset.add(crossMesh);
  crossGeo.dispose();

  const hubBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.036 * S, 0.012 * S, 2, 2.3));
  const hubBack = markNamedPart(makeMesh('kite_back_lashing_hub', hubBackGeo, matLeather));
  hubBack.position.set(0, L.sailCenterY, L.sailZ - L.sailThick * 0.5 - L.rSpar * 1.2);
  kiteOffset.add(hubBack);
  hubBackGeo.dispose();

  const lashStrapGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.4);
  for (const [lTag, lAng] of [['a', Math.PI * 0.25], ['b', -Math.PI * 0.25]]) {
    const lash = makeMesh(`kite_lashing_strap_${lTag}`, lashStrapGeo, matBrass);
    lash.position.set(0, L.sailCenterY, L.sailZ - L.sailThick * 0.5 - L.rSpar * 1.2);
    lash.rotation.z = lAng;
    kiteOffset.add(lash);
  }
  lashStrapGeo.dispose();

  const perimCordGeo = makeTaperedTube([
    [topPt[0], topPt[1] + 0.015 * S, topPt[2] - 0.004 * S],
    [leftPt[0] + 0.015 * S, leftPt[1], leftPt[2] - 0.004 * S],
    [botPt[0], botPt[1] - 0.015 * S, botPt[2] - 0.004 * S],
    [rightPt[0] - 0.015 * S, rightPt[1], rightPt[2] - 0.004 * S]
  ], L.rCord * 1.05, 24, 8, { closed: true, profile: 'round' });
  const perimCord = makeMesh('kite_perimeter_cord', perimCordGeo, matCord);
  kiteOffset.add(perimCord);
  perimCordGeo.dispose();

  // 4 Corner Brass Tip Nocks, Leather Patches & Firefly Accent Gems
  const nockGeo = makeLatheProfile([
    [0, -0.024 * S], [0.017 * S, -0.024 * S], [0.020 * S, 0],
    [0.015 * S, 0.026 * S], [0.007 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const cornerDefs = [
    { tag: 'top', pos: [topPt[0], topPt[1] + 0.012 * S, topPt[2]], rot: [0, 0, 0] },
    { tag: 'bot', pos: [botPt[0], botPt[1] - 0.012 * S, botPt[2]], rot: [0, 0, Math.PI] },
    { tag: 'l', pos: [leftPt[0] + 0.012 * S, leftPt[1], leftPt[2]], rot: [0, L.dihedralRad, -Math.PI * 0.5] },
    { tag: 'r', pos: [rightPt[0] - 0.012 * S, rightPt[1], rightPt[2]], rot: [0, -L.dihedralRad, Math.PI * 0.5] }
  ];
  for (const c of cornerDefs) {
    const nock = markNamedPart(makeMesh(`kite_nock_${c.tag}`, nockGeo, matBrass));
    nock.position.set(c.pos[0], c.pos[1], c.pos[2]);
    nock.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
    kiteOffset.add(nock);

    const gem = makeMesh(`kite_corner_gem_${c.tag}`, tipGemGeo, matGlow, false);
    gem.position.set(c.pos[0], c.pos[1], c.pos[2] + 0.018 * S);
    kiteOffset.add(gem);
  }
  nockGeo.dispose();
  tipGemGeo.dispose();

  // 3. Optional Wingtip Ribbon Streamers (Structure Knob)
  if (L.hasWingStreamers) {
    for (const [sTag, sgn] of [['l', 1], ['r', -1]]) {
      const tipX = sgn * (L.halfW + 0.018 * S);
      const tipY = L.sailCenterY;
      const tipZ = bowBackZ;
      const sPts = [
        [tipX, tipY, tipZ],
        [tipX + sgn * 0.05 * S, tipY - 0.16 * S, tipZ - 0.06 * S],
        [tipX + sgn * 0.02 * S, tipY - 0.34 * S, tipZ - 0.14 * S],
        [tipX + sgn * 0.08 * S, tipY - 0.52 * S, tipZ - 0.18 * S]
      ];
      const sGeo = makeTaperedTube(sPts, [0.018 * S, 0.024 * S, 0.020 * S, 0.008 * S], 18, 8, {
        profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1]
      });
      const sMesh = markNamedPart(makeMesh(`kite_wing_streamer_${sTag}`, sGeo, sgn > 0 ? matBowA : matBowB));
      kiteOffset.add(sMesh);
      sGeo.dispose();
    }
  }

  // 4. Skinned Flowing Kite Tail & Ribbon Bow-Tie Streamers
  const tailStartY = botPt[1] - 0.018 * S;
  const tailStartZ = botPt[2];
  const tailPts = [
    [0, tailStartY, tailStartZ],
    [0.05 * S, tailStartY - 0.22 * S, tailStartZ - 0.10 * S],
    [-0.06 * S, tailStartY - 0.44 * S, tailStartZ - 0.22 * S],
    [0.05 * S, tailStartY - 0.66 * S, tailStartZ - 0.34 * S],
    [-0.03 * S, tailStartY - 0.86 * S, tailStartZ - 0.46 * S]
  ];
  const tailRadii = [0.020 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.010 * S];
  const tailRig = makeSkinnedTube('kite_tail_ribbon', tailPts, tailRadii, matRibbon, {
    boneCount: 4,
    bonePrefix: 'tail',
    parent: kiteOffset,
    pinRoot: true,
    ignoreGroundAlign: true,
    profile: 'ribbon',
    aspect: 0.26,
    normalHint: [0, 0, 1],
    tubularSeg: 24,
    radialSeg: 8
  });
  tailRig.mesh.receiveShadow = false;
  markNamedPart(tailRig.mesh);

  for (let i = 0; i < tailRig.bones.length; i++) {
    registerJoint(tailRig.bones[i], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-24, 24], y: [-30, 30], z: [-30, 30] }
    });
  }

  // Sculpted Fabric Bow-Ties Mounted Directly onto Skinned Tail Bones
  const bowWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.012 * S], [0.068 * S, -0.034 * S], [0.074 * S, 0], [0.068 * S, 0.034 * S], [0, 0.012 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }));
  const bowKnotGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.5);

  const boneCount = tailRig.bones.length;
  for (let k = 0; k < L.tailBowCount; k++) {
    const u = (k + 0.65) / (L.tailBowCount + 0.45);
    const scaled = u * boneCount;
    const bIdx = Math.min(boneCount - 1, Math.floor(scaled));
    const localT = scaled - bIdx;
    const hostBone = tailRig.bones[bIdx];
    const nextBone = bIdx + 1 < boneCount ? tailRig.bones[bIdx + 1] : null;
    const localPos = nextBone
      ? [nextBone.position.x * localT, nextBone.position.y * localT, nextBone.position.z * localT]
      : [tailRig.tipLocalPos[0] * localT * 0.75, tailRig.tipLocalPos[1] * localT * 0.75, tailRig.tipLocalPos[2] * localT * 0.75];

    const bowMat = k % 2 === 0 ? matBowA : matBowB;
    const bowGroup = new THREE.Group();
    bowGroup.name = `tail_bow_${k + 1}`;
    bowGroup.position.set(localPos[0], localPos[1], localPos[2]);
    bowGroup.rotation.set(0.18, (rand() - 0.5) * 0.24, (k % 2 === 0 ? 1 : -1) * 0.14);

    const wingL = makeMesh(`tail_bow_${k + 1}_wing_l`, bowWingGeo, bowMat);
    const wingR = makeMesh(`tail_bow_${k + 1}_wing_r`, bowWingGeo, bowMat);
    wingR.rotation.y = Math.PI;
    const knot = makeMesh(`tail_bow_${k + 1}_knot`, bowKnotGeo, matLeather);
    bowGroup.add(wingL, wingR, knot);
    hostBone.add(bowGroup);
  }
  bowWingGeo.dispose();
  bowKnotGeo.dispose();

  // Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.plinthH, 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', tailRig.tipBone, tailRig.tipLocalPos, [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider([plinthMesh, standL, standR, tetherMesh], {
    name: 'col_reel_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sailMeshes, {
    name: 'col_kite_sail',
    type: 'box',
    parentNode: kiteOffset,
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