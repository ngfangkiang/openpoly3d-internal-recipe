// Asset: camping_tent_pegs | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized camping tent peg kit: driven stakes with luminous caps & guy-line, canvas gear roll, and optional camp mallet.

export const meta = {
  id: 'camping_tent_pegs',
  name: 'Camping Tent Pegs',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camping_gear', 'ground_anchor', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tent', 'pegs', 'stakes', 'mallet', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Guy-line hook anchor on the primary driven tent peg',
    top_stack: 'Unrolled canvas gear mat center for stacking small camping tools',
    interior_socket: 'Kit center anchor for pairing with tent lines or camp lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_canvas',
      options: ['ranger_canvas', 'alpine_orange', 'titanium_ultralight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pegLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    pegCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasMallet: {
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
      label: 'Ranger Peg Kit',
      values: { colorway: 'ranger_canvas', accentColor: '', pegLength: 0.36, pegCount: 5, hasMallet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Pocket Stakes',
      values: { colorway: 'titanium_ultralight', accentColor: '', pegLength: 0.26, pegCount: 3, hasMallet: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Stake Set',
      values: { colorway: 'alpine_orange', accentColor: '', pegLength: 0.48, pegCount: 6, hasMallet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glow Stakes',
      values: { colorway: 'ranger_canvas', accentColor: '#00E5FF', pegLength: 0.38, pegCount: 5, hasMallet: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Alpine Roll Only',
      values: { colorway: 'alpine_orange', accentColor: '#FF9E2C', pegLength: 0.42, pegCount: 4, hasMallet: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camping_dome_tent',
    'brass_camp_lantern',
    'camp_sleeping_roll',
    'camp_folding_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_canvas', 'alpine_orange', 'titanium_ultralight'], 'ranger_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pegLength = clamp(options.pegLength, 0.26, 0.48, 0.36);
  const pegCount = clampInt(options.pegCount, 3, 6, 5);
  const hasMallet = options.hasMallet !== undefined ? Boolean(options.hasMallet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pegLength, pegCount, hasMallet, nightMode, scale: scaleVal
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
    ranger_canvas: {
      canvas: '#3B6E4C', leather: '#5E3A22', wood: '#9C6B3F', steel: '#B6C2CE',
      brass: '#D4A24C', earth: '#6D5844', turf: '#56A846', cord: '#E85D3F', glow: '#76FF03'
    },
    alpine_orange: {
      canvas: '#D96432', leather: '#4B2E1B', wood: '#8B5A32', steel: '#9AA8B8',
      brass: '#E0AE4B', earth: '#75614C', turf: '#4C9A42', cord: '#F4D03F', glow: '#FF9E2C'
    },
    titanium_ultralight: {
      canvas: '#4A5564', leather: '#383E48', wood: '#7D5435', steel: '#C8D3DF',
      brass: '#C99B49', earth: '#66584B', turf: '#4E8F4B', cord: '#2F9CE6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_canvas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spareCount = Math.max(1, pegCount - 2);
  const pegLen = pegLength * S;
  const rPeg = 0.014 * S;
  const pegPitchX = 0.072 * S;
  const matW = Math.max(0.24 * S, spareCount * pegPitchX + 0.09 * S);
  const matD = pegLen + 0.08 * S;
  const matH = 0.018 * S;
  const rBolster = 0.036 * S;
  const rMound = 0.145 * S;
  const moundH = 0.072 * S;
  const matCenterX = rMound * 0.72;
  const moundCenterX = matCenterX - matW * 0.5 - rMound - 0.022 * S;
  const moundCenterZ = -0.02 * S;
  const malletHeadW = 0.135 * S;
  const malletHeadR = 0.044 * S;
  const malletHandleLen = 0.30 * S;
  const rHandle = 0.016 * S;
  const malletCenterX = -0.02 * S;
  const malletCenterZ = matD * 0.5 + malletHeadR + 0.055 * S;

  const L = strictLayout({
    S, spareCount, pegLen, rPeg, pegPitchX,
    matW, matD, matH, rBolster, rMound, moundH,
    matCenterX, moundCenterX, moundCenterZ,
    malletHeadW, malletHeadR, malletHandleLen, rHandle,
    malletCenterX, malletCenterZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCanvas = makeMat('mat_peg_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_peg_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_peg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matSteel = makeMat('mat_peg_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_peg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEarth = makeMat('mat_peg_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.02
  });
  const matTurf = makeMat('mat_peg_turf', 'organic_skin', {
    color: pal.turf, roughness: 0.88, metalness: 0.01
  });
  const matCord = makeMat('mat_peg_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'cloth'
  });
  const matGlowCap = makeMat('mat_peg_glow_cap', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_canvas;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_peg_canvas) matByName.mat_peg_canvas.color.set(p.canvas);
    if (matByName.mat_peg_leather) matByName.mat_peg_leather.color.set(p.leather);
    if (matByName.mat_peg_wood) matByName.mat_peg_wood.color.set(p.wood);
    if (matByName.mat_peg_steel) matByName.mat_peg_steel.color.set(p.steel);
    if (matByName.mat_peg_brass) matByName.mat_peg_brass.color.set(p.brass);
    if (matByName.mat_peg_earth) matByName.mat_peg_earth.color.set(p.earth);
    if (matByName.mat_peg_turf) matByName.mat_peg_turf.color.set(p.turf);
    if (matByName.mat_peg_cord) matByName.mat_peg_cord.color.set(p.cord);
    if (matByName.mat_peg_glow_cap) {
      matByName.mat_peg_glow_cap.color.set(gHex);
      setDayEmissive(matByName.mat_peg_glow_cap, gHex, 0.14);
      setNightEmissive(matByName.mat_peg_glow_cap, gHex, 1.35);
    }
  });

  // Reusable peg geometry (oriented along +Y from tip y=0 to head y=L.pegLen)
  const tipLen = L.pegLen * 0.20;
  const shaftLen = L.pegLen * 0.68;
  const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPeg * 0.38, tipLen * 0.35],
    [L.rPeg * 0.96, tipLen],
    [0, tipLen]
  ], 6));
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rPeg * 1.95, shaftLen, L.rPeg * 1.95, L.rPeg * 0.38, 1, 2.5, 1.04
  ));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPeg * 1.38, 0],
    [L.rPeg * 1.46, 0.014 * S],
    [L.rPeg * 1.24, 0.028 * S],
    [0, 0.028 * S]
  ], 10));
  const hookPts = [
    [0, tipLen + shaftLen - 0.010 * S, 0],
    [0, L.pegLen - 0.012 * S, 0.002 * S],
    [0, L.pegLen + 0.018 * S, 0.018 * S],
    [0, L.pegLen + 0.006 * S, 0.044 * S],
    [0, L.pegLen - 0.016 * S, 0.048 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    hookPts,
    [L.rPeg * 0.86, L.rPeg * 0.82, L.rPeg * 0.78, L.rPeg * 0.74, L.rPeg * 0.62],
    12, 8, { capEnds: true }
  ));

  function buildSinglePeg(prefix, parentNode) {
    const grp = makeGroup(`${prefix}_group`);
    const tip = makeMesh(`${prefix}_tip`, tipGeo, matSteel);
    grp.add(tip);
    const shaft = makeMesh(`${prefix}_shaft`, shaftGeo, matSteel);
    shaft.position.set(0, tipLen + shaftLen * 0.5 - 0.006 * S, 0);
    grp.add(shaft);
    const collar = makeMesh(`${prefix}_glow_cap`, collarGeo, matGlowCap);
    collar.position.set(0, tipLen + shaftLen - 0.012 * S, 0);
    grp.add(collar);
    const hook = makeMesh(`${prefix}_hook`, hookGeo, matSteel);
    grp.add(hook);
    parentNode.add(grp);
    return grp;
  }

  // 1. Earthen Camp Turf Mound (flat bottom at y = 0)
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.34],
    [L.rMound * 0.78, L.moundH * 0.76],
    [L.rMound * 0.42, L.moundH * 0.96],
    [0, L.moundH]
  ], 14);
  const moundMesh = markNamedPart(makeMesh('stake_earth_mound', moundGeo, matEarth));
  moundMesh.position.set(L.moundCenterX, 0, L.moundCenterZ);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const turfCapGeo = makeLatheProfile([
    [0, 0],
    [L.rMound * 0.84, 0],
    [L.rMound * 0.76, 0.018 * S],
    [L.rMound * 0.40, 0.026 * S],
    [0, 0.028 * S]
  ], 12);
  const turfCap = makeMesh('stake_turf_cap', turfCapGeo, matTurf);
  turfCap.position.set(L.moundCenterX, L.moundH - 0.016 * S, L.moundCenterZ);
  animGroup.add(turfCap);
  turfCapGeo.dispose();

  const pebbleSpecs = [
    [-0.105, 0.075, 0.026, 0.4],
    [0.088, 0.085, 0.022, 1.2],
    [-0.085, -0.095, 0.024, 2.1],
    [0.095, -0.072, 0.020, 3.0]
  ];
  for (const [idx, [px, pz, pr, pYaw]] of pebbleSpecs.entries()) {
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pr * S, {
      wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.4, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 11 + idx
    })));
    const pebble = makeMesh(`camp_pebble_${idx + 1}`, pGeo, matEarth);
    pebble.position.set(L.moundCenterX + px * S, pr * S * 0.48, L.moundCenterZ + pz * S);
    pebble.rotation.y = pYaw;
    animGroup.add(pebble);
    pGeo.dispose();
  }

  // 2. Two Driven Hero Tent Pegs staked into the turf mound (tips buried safely above y = 0.018*S)
  const drivenPeg1 = markNamedPart(buildSinglePeg('driven_peg_hero', animGroup));
  drivenPeg1.position.set(L.moundCenterX - 0.015 * S, 0.022 * S, L.moundCenterZ + 0.010 * S);
  drivenPeg1.rotation.set(-0.34, 0.28, 0.22);

  const drivenPeg2 = markNamedPart(buildSinglePeg('driven_peg_aux', animGroup));
  drivenPeg2.position.set(L.moundCenterX + 0.052 * S, 0.024 * S, L.moundCenterZ - 0.048 * S);
  drivenPeg2.rotation.set(-0.26, -0.55, -0.18);

  // 3. Reflective Guy-Line Cord Loop, Tensioner Toggle & Coiled Tail on Primary Driven Peg
  const notchLocal = new THREE.Vector3(0, L.pegLen - 0.008 * S, 0.020 * S);
  drivenPeg1.updateMatrixWorld(true);
  const notchWorld = notchLocal.clone().applyMatrix4(drivenPeg1.matrixWorld);

  const guyPts = [
    [notchWorld.x, notchWorld.y, notchWorld.z],
    [notchWorld.x + 0.028 * S, notchWorld.y - 0.032 * S, notchWorld.z + 0.038 * S],
    [notchWorld.x + 0.052 * S, L.moundH + 0.024 * S, notchWorld.z + 0.072 * S],
    [L.moundCenterX + 0.068 * S, 0.024 * S, L.moundCenterZ + L.rMound * 0.72]
  ];
  const guyCordGeo = makeTaperedTube(guyPts, 0.0065 * S, 14, 7, { capEnds: true });
  const guyCord = markNamedPart(makeMesh('guy_line_cord', guyCordGeo, matCord));
  animGroup.add(guyCord);
  guyCordGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, -0.010 * S],
    [0.024 * S, -0.010 * S],
    [0.020 * S, 0.010 * S],
    [-0.020 * S, 0.010 * S]
  ], 0.009 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const toggleMesh = markNamedPart(makeMesh('guy_line_tensioner', toggleGeo, matBrass));
  toggleMesh.position.set(
    (guyPts[1][0] + guyPts[2][0]) * 0.5,
    (guyPts[1][1] + guyPts[2][1]) * 0.5,
    (guyPts[1][2] + guyPts[2][2]) * 0.5
  );
  toggleMesh.rotation.set(0.45, 0.52, -0.25);
  animGroup.add(toggleMesh);
  toggleGeo.dispose();

  const coilPts = [];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI * 2.15;
    const r = (0.026 + (i / 14) * 0.010) * S;
    coilPts.push([
      L.moundCenterX + 0.078 * S + Math.cos(a) * r,
      0.012 * S + (i / 14) * 0.006 * S,
      L.moundCenterZ + L.rMound * 0.80 + Math.sin(a) * r
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0055 * S, 18, 6, { capEnds: true });
  const coilMesh = makeMesh('guy_line_coil', coilGeo, matCord);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 4. Unrolled Heavy Canvas Gear Mat & Rear Bolster
  const canvasMatGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.007 * S, 2, L.smoothness);
  const canvasMatMesh = markNamedPart(makeMesh('canvas_peg_roll_mat', canvasMatGeo, matCanvas));
  canvasMatMesh.position.set(L.matCenterX, L.matH * 0.5, 0);
  animGroup.add(canvasMatMesh);
  canvasMatGeo.dispose();

  const bolsterGeo = makeLatheProfile([
    [0, -L.matW * 0.49],
    [L.rBolster * 0.92, -L.matW * 0.49],
    [L.rBolster, -L.matW * 0.44],
    [L.rBolster, L.matW * 0.44],
    [L.rBolster * 0.92, L.matW * 0.49],
    [0, L.matW * 0.49]
  ], 14);
  const bolsterMesh = markNamedPart(makeMesh('canvas_roll_bolster', bolsterGeo, matCanvas));
  bolsterMesh.rotation.z = Math.PI * 0.5;
  bolsterMesh.position.set(L.matCenterX, L.rBolster, -L.matD * 0.5 - L.rBolster * 0.55);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // Leather edge binding & cinch strap across bolster and mat
  const strapGeo = makeRoundedBox(L.matW + 0.012 * S, 0.007 * S, 0.032 * S, 0.0025 * S, 1, 2.4);
  const strapMesh = markNamedPart(makeMesh('canvas_keeper_strip', strapGeo, matLeather));
  strapMesh.position.set(L.matCenterX, L.matH + 0.002 * S, 0.012 * S);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const cinchPts = [
    [L.matCenterX, L.matH + 0.004 * S, -L.matD * 0.5 + 0.02 * S],
    [L.matCenterX, L.rBolster * 2.02, -L.matD * 0.5 - L.rBolster * 0.55],
    [L.matCenterX, L.rBolster * 0.72, -L.matD * 0.5 - L.rBolster * 1.56],
    [L.matCenterX, 0.010 * S, -L.matD * 0.5 - L.rBolster * 0.65]
  ];
  const cinchGeo = makeTaperedTube(cinchPts, 0.013 * S, 14, 6, { profile: 'strap', aspect: 0.36, capEnds: true });
  const cinchStrap = makeMesh('canvas_cinch_strap', cinchGeo, matLeather);
  animGroup.add(cinchStrap);
  cinchGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.015 * S],
    [0.018 * S, -0.015 * S],
    [0.018 * S, 0.015 * S],
    [-0.018 * S, 0.015 * S]
  ], 0.008 * S, 0.0025 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1,
    holes: [[[-0.011 * S, -0.008 * S], [0.011 * S, -0.008 * S], [0.011 * S, 0.008 * S], [-0.011 * S, 0.008 * S]]]
  }));
  const buckleMesh = markNamedPart(makeMesh('canvas_strap_buckle', buckleGeo, matBrass));
  buckleMesh.position.set(L.matCenterX, L.rBolster * 1.98, -L.matD * 0.5 - L.rBolster * 0.35);
  buckleMesh.rotation.x = 0.25;
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // Rear tie cords & rivets for back_34 richness
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [rIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const rv = makeMesh(`canvas_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(L.matCenterX + sx * (L.matW * 0.44), L.matH + 0.005 * S, 0.012 * S);
    animGroup.add(rv);

    const tiePts = [
      [L.matCenterX + sx * (L.matW * 0.26), L.rBolster * 1.15, -L.matD * 0.5 - L.rBolster * 1.48],
      [L.matCenterX + sx * (L.matW * 0.30), L.rBolster * 0.48, -L.matD * 0.5 - L.rBolster * 1.82],
      [L.matCenterX + sx * (L.matW * 0.36), 0.010 * S, -L.matD * 0.5 - L.rBolster * 2.05]
    ];
    const tieGeo = makeTaperedTube(tiePts, 0.005 * S, 10, 6, { capEnds: true });
    const tie = makeMesh(`canvas_rear_tie_${rIdx + 1}`, tieGeo, matLeather);
    animGroup.add(tie);
    tieGeo.dispose();
  }

  // Brand patch decal on front corner of canvas mat
  const matBrandDecal = makeCanvasDecal('mat_peg_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5E3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B6E4C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.68, 66);
    ctx2d.lineTo(w * 0.32, 66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP PRO', w * 0.5, h - 26, w - 28);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('canvas_brand_patch', canvasMatMesh, matBrandDecal, [0.095 * S, 0.048 * S], {
    face: '+y',
    offsetUV: [L.matW * 0.24, -L.matD * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Spare Tent Pegs arrayed neatly on the Canvas Roll with Leather Keeper Loops
  const startX = L.matCenterX - ((L.spareCount - 1) * L.pegPitchX) * 0.5;
  for (let i = 0; i < L.spareCount; i++) {
    const px = startX + i * L.pegPitchX;
    const sparePeg = buildSinglePeg(`spare_peg_${i + 1}`, animGroup);
    sparePeg.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.04);
    sparePeg.position.set(px, L.matH + L.rPeg * 0.96, -L.pegLen * 0.48);

    const loopPts = [
      [px - L.rPeg * 1.65, L.matH + 0.002 * S, 0.012 * S],
      [px - L.rPeg * 1.15, L.matH + L.rPeg * 2.15, 0.012 * S],
      [px + L.rPeg * 1.15, L.matH + L.rPeg * 2.15, 0.012 * S],
      [px + L.rPeg * 1.65, L.matH + 0.002 * S, 0.012 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0085 * S, 10, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
    const loopMesh = makeMesh(`peg_keeper_loop_${i + 1}`, loopGeo, matLeather);
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // 6. Optional Wooden Camp Mallet (Structure Toggle)
  if (hasMallet) {
    const malletGrp = markNamedPart(makeGroup('camp_mallet'));
    malletGrp.position.set(L.malletCenterX, L.malletHeadR, L.malletCenterZ);
    malletGrp.rotation.y = -0.22;

    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.malletHeadR * 2.0, L.malletHeadR * 2.0, L.malletHeadW, 0.014 * S, 2, 2.3
    ));
    const headMesh = makeMesh('mallet_head', headGeo, matWood);
    headMesh.position.set(-L.malletHandleLen * 0.36, 0, 0);
    malletGrp.add(headMesh);
    headGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [L.malletHeadR * 0.94, -0.012 * S],
      [L.malletHeadR * 0.96, 0.012 * S],
      [0, 0.012 * S]
    ], 12));
    for (const [fIdx, sz] of [[-1, -1], [1, 1]].entries()) {
      const fer = makeMesh(`mallet_ferrule_${fIdx + 1}`, ferruleGeo, matBrass);
      fer.rotation.x = Math.PI * 0.5;
      fer.position.set(-L.malletHandleLen * 0.36, 0, sz * (L.malletHeadW * 0.5 - 0.010 * S));
      malletGrp.add(fer);
    }
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, -L.malletHandleLen * 0.48],
      [L.rHandle * 0.92, -L.malletHandleLen * 0.48],
      [L.rHandle * 1.15, -L.malletHandleLen * 0.25],
      [L.rHandle * 0.88, L.malletHandleLen * 0.15],
      [L.rHandle * 1.24, L.malletHandleLen * 0.42],
      [L.rHandle * 0.96, L.malletHandleLen * 0.50],
      [0, L.malletHandleLen * 0.50]
    ], 12);
    const handleMesh = makeMesh('mallet_handle', handleGeo, matWood);
    handleMesh.rotation.z = -Math.PI * 0.5;
    handleMesh.position.set(L.malletHandleLen * 0.10, 0, 0);
    malletGrp.add(handleMesh);
    handleGeo.dispose();

    const gripWrapGeo = makeLatheProfile([
      [0, -0.048 * S],
      [L.rHandle * 1.26, -0.048 * S],
      [L.rHandle * 1.32, 0],
      [L.rHandle * 1.26, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const gripWrap = makeMesh('mallet_grip_wrap', gripWrapGeo, matLeather);
    gripWrap.rotation.z = -Math.PI * 0.5;
    gripWrap.position.set(L.malletHandleLen * 0.34, 0, 0);
    malletGrp.add(gripWrap);
    gripWrapGeo.dispose();

    const capPin = makeMesh('mallet_head_pin', rivetGeo, matBrass);
    capPin.position.set(-L.malletHandleLen * 0.36, L.malletHeadR + 0.002 * S, 0);
    malletGrp.add(capPin);

    animGroup.add(malletGrp);
  }

  tipGeo.dispose();
  shaftGeo.dispose();
  collarGeo.dispose();
  hookGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [notchWorld.x, notchWorld.y, notchWorld.z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.matCenterX, L.matH + L.rPeg * 2.0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.matH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_camping_tent_pegs',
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