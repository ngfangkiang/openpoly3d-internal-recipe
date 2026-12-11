// Asset: rts_target_board | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hinged RTS barracks archery & tactical training target board with knockback axle, bullseye decal, embedded arrows & optional side quiver/lantern rack.
export const meta = {
  id: 'rts_target_board',
  name: 'RTS Target Board',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hit_trigger', 'hinge_knockback', 'customizable_colorway'],
  sceneTags: ['rts', 'target', 'archery', 'training', 'barracks', 'trigger', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bullseye impact center on the hinged target face for arrows or hit VFX',
    top_stack: 'Top rim of the target board for mounting faction crests or status markers',
    interior_socket: 'Base frame tray center for placing spare quivers, sandbags, or trigger props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_barracks',
      options: ['royal_barracks', 'iron_vanguard', 'ranger_outpost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasArrowRack: {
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
      label: 'Royal Barracks Target',
      values: { colorway: 'royal_barracks', accentColor: '', boardDiameter: 1.05, hasArrowRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Target',
      values: { colorway: 'ranger_outpost', accentColor: '', boardDiameter: 0.80, hasArrowRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Vanguard Range Target',
      values: { colorway: 'iron_vanguard', accentColor: '', boardDiameter: 1.30, hasArrowRack: true, openAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Drill Knockback',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', boardDiameter: 1.00, hasArrowRack: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Range Board',
      values: { colorway: 'ranger_outpost', accentColor: '#00E5FF', boardDiameter: 1.20, hasArrowRack: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rts_training_dummy',
    'rts_weapon_rack',
    'rts_supply_crate',
    'rts_barracks_banner'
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
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_barracks', 'iron_vanguard', 'ranger_outpost'], 'royal_barracks');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardDiameter = clamp(options.boardDiameter, 0.80, 1.30, 1.05);
  const hasArrowRack = options.hasArrowRack !== undefined ? Boolean(options.hasArrowRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardDiameter, hasArrowRack, openAmount, nightMode, scale: scaleVal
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
    royal_barracks: {
      wood: '#8E5D36', darkWood: '#623D22', straw: '#D9B675',
      iron: '#3C434E', brass: '#D4A24C', leather: '#5E3B24',
      cloth: '#2F6FD6', ringOuter: '#2F6FD6', ringMid: '#C93B4B', core: '#FF9E2C'
    },
    iron_vanguard: {
      wood: '#6A4E38', darkWood: '#4A3526', straw: '#C8A86C',
      iron: '#343A44', brass: '#C89B48', leather: '#4B3222',
      cloth: '#C93B4B', ringOuter: '#3A414A', ringMid: '#C93B4B', core: '#FF3B6B'
    },
    ranger_outpost: {
      wood: '#9A6C40', darkWood: '#6B4828', straw: '#E0C080',
      iron: '#424A52', brass: '#CFA04E', leather: '#6A4528',
      cloth: '#3B8C5A', ringOuter: '#3B8C5A', ringMid: '#D4A24C', core: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_barracks;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rBoard = boardDiameter * 0.5 * S;
  const boardThick = 0.16 * S;
  const runnerH = 0.085 * S;
  const runnerW = 0.115 * S;
  const runnerLen = 0.88 * S;
  const stanceHalfX = Math.max(rBoard * 0.78, 0.40 * S);
  const hingeY = runnerH + 0.56 * S;
  const hingeZ = 0.04 * S;
  const boardCenterLocalY = rBoard * 0.86 + 0.07 * S;
  const boardCenterLocalZ = 0.055 * S;
  const rAxle = 0.032 * S;
  const rRimTube = 0.034 * S;
  const rackPostX = stanceHalfX + 0.18 * S;
  const rackPostH = hingeY + rBoard * 1.15;

  const L = strictLayout({
    S, rBoard, boardThick, runnerH, runnerW, runnerLen,
    stanceHalfX, hingeY, hingeZ, boardCenterLocalY, boardCenterLocalZ,
    rAxle, rRimTube, rackPostX, rackPostH, hasArrowRack
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_target_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_target_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matStraw = makeMat('mat_target_straw', 'wood_natural', {
    color: pal.straw, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matIron = makeMat('mat_target_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_target_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matCloth = makeMat('mat_target_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_target_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.12, metalness: 0.15,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matCore = makeMat('mat_target_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matBullseye = makeCanvasDecal('mat_target_bullseye', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;

    ctx2d.fillStyle = '#E6C98F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    const rings = [
      { r: 0.96, fill: '#FFF6E5' },
      { r: 0.78, fill: pal.ringOuter },
      { r: 0.58, fill: '#FFF6E5' },
      { r: 0.38, fill: pal.ringMid },
      { r: 0.19, fill: '#F2B83B' }
    ];
    for (const rg of rings) {
      ctx2d.fillStyle = rg.fill;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * rg.r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(42,32,22,0.45)';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(60,44,24,0.22)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.22, cy + Math.sin(a) * rMax * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.96, cy + Math.sin(a) * rMax * 0.96);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10', cx, cy - rMax * 0.87, 60);
    ctx2d.fillText('25', cx, cy - rMax * 0.68, 60);
    ctx2d.fillText('50', cx, cy - rMax * 0.48, 60);
  }, { width: 512, height: 512, roughness: 0.64, metalness: 0.04, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_barracks;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_target_wood) matByName.mat_target_wood.color.set(p.wood);
    if (matByName.mat_target_dark_wood) matByName.mat_target_dark_wood.color.set(p.darkWood);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_target_iron) matByName.mat_target_iron.color.set(p.iron);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_target_leather) matByName.mat_target_leather.color.set(p.leather);
    if (matByName.mat_target_cloth) matByName.mat_target_cloth.color.set(p.cloth);
    if (matByName.mat_target_core) {
      matByName.mat_target_core.color.set(cHex);
      setDayEmissive(matByName.mat_target_core, cHex, 0.18);
      setNightEmissive(matByName.mat_target_core, cHex, 1.50);
    }
  });

  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.runnerLen, 0.018 * S, 2, smoothVal, 0.96);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.022 * S, L.runnerH * 0.72, 0.11 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`stand_runner_${tag}`, runnerGeo, matWood));
    runner.position.set(sx * L.stanceHalfX, L.runnerH * 0.5, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`runner_shoe_${tag}_${zTag}`, shoeGeo, matIron);
      shoe.position.set(sx * L.stanceHalfX, L.runnerH * 0.38, sz * (L.runnerLen * 0.5 - 0.062 * S));
      animGroup.add(shoe);

      const bolt = makeMesh(`runner_bolt_${tag}_${zTag}`, rivetGeo, matBrass);
      bolt.position.set(sx * L.stanceHalfX, L.runnerH * 0.76, sz * (L.runnerLen * 0.5 - 0.062 * S));
      animGroup.add(bolt);
    }
  }
  runnerGeo.dispose();
  shoeGeo.dispose();

  const crossSpanX = L.stanceHalfX * 2 + L.runnerW * 0.45;
  const crossBeamGeo = makeRoundedBox(crossSpanX, L.runnerH * 0.78, 0.095 * S, 0.014 * S, 2, smoothVal);
  for (const [cTag, cz] of [['front', L.runnerLen * 0.30], ['rear', -L.runnerLen * 0.30]]) {
    const beam = markNamedPart(makeMesh(`stand_crossbeam_${cTag}`, crossBeamGeo, matDarkWood));
    beam.position.set(0, L.runnerH * 0.82, cz);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const trayGeo = makeRoundedBox(L.stanceHalfX * 1.48, 0.036 * S, L.runnerLen * 0.50, 0.008 * S, 1, 2.6);
  const trayMesh = markNamedPart(makeMesh('stand_base_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.runnerH * 0.88, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, 0.115 * S, 0.016 * S, 2, 2.8));
  const collarGeo = new THREE.CylinderGeometry(L.rAxle * 1.48, L.rAxle * 1.48, 0.045 * S, 12);
  collarGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ax = sx * L.stanceHalfX;
    makeStrutBetween(
      `aframe_leg_front_${tag}`,
      [ax, L.runnerH * 0.72, L.runnerLen * 0.32],
      [ax, L.hingeY, L.hingeZ],
      [0.044 * S, 0.038 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `aframe_leg_rear_${tag}`,
      [ax, L.runnerH * 0.72, -L.runnerLen * 0.34],
      [ax, L.hingeY, L.hingeZ],
      [0.044 * S, 0.038 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const bearing = markNamedPart(makeMesh(`axle_bearing_${tag}`, bearingGeo, matIron));
    bearing.position.set(ax, L.hingeY, L.hingeZ);
    animGroup.add(bearing);

    const collar = makeMesh(`axle_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(ax + sx * 0.048 * S, L.hingeY, L.hingeZ);
    animGroup.add(collar);
  }
  bearingGeo.dispose();
  collarGeo.dispose();

  makeStrutBetween(
    'stand_rear_brace_diag',
    [-L.stanceHalfX, L.runnerH + 0.08 * S, -L.runnerLen * 0.30],
    [L.stanceHalfX, L.hingeY - 0.10 * S, L.hingeZ - 0.08 * S],
    [0.024 * S, 0.024 * S],
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const axleBar = markNamedPart(makeStrutBetween(
    'hinge_axle_bar',
    [-L.stanceHalfX - 0.08 * S, L.hingeY, L.hingeZ],
    [L.stanceHalfX + 0.08 * S, L.hingeY, L.hingeZ],
    [L.rAxle, L.rAxle],
    matIron,
    { embed: 0.0, radialSeg: 12, parent: animGroup }
  ));

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 8] },
    defaultOpenRatio: openAmount
  }));
  const targetOffset = makeOffsetGroup(leverPivot, 'target_tilt_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(L.rAxle * 1.55, L.rAxle * 1.55, 0.078 * S, 12);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.boardCenterLocalY * 0.58, 0.028 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sxPos = sx * L.rBoard * 0.44;
    const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.position.set(sxPos, 0, 0);
    targetOffset.add(knuckle);

    const strap = makeMesh(`hinge_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sxPos, L.boardCenterLocalY * 0.28, L.boardCenterLocalZ - L.boardThick * 0.46);
    targetOffset.add(strap);

    const strapRivet = makeMesh(`hinge_strap_rivet_${tag}`, rivetGeo, matBrass);
    strapRivet.position.set(sxPos, L.boardCenterLocalY * 0.42, L.boardCenterLocalZ - L.boardThick * 0.56);
    targetOffset.add(strapRivet);
  }
  knuckleGeo.dispose();
  strapGeo.dispose();

  const halfT = L.boardThick * 0.5;
  const strawProfile = [
    [0, -halfT],
    [L.rBoard * 0.88, -halfT],
    [L.rBoard * 0.96, -halfT * 0.72],
    [L.rBoard, -halfT * 0.25],
    [L.rBoard, halfT * 0.25],
    [L.rBoard * 0.96, halfT * 0.72],
    [L.rBoard * 0.88, halfT],
    [0, halfT]
  ];
  const targetDiscGeo = makeLatheProfile(strawProfile, 28, null, 38);
  targetDiscGeo.rotateX(Math.PI * 0.5);
  const targetDisc = markNamedPart(makeMesh('target_straw_disc', targetDiscGeo, matStraw));
  targetDisc.position.set(0, L.boardCenterLocalY, L.boardCenterLocalZ);
  targetOffset.add(targetDisc);
  targetDiscGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rBoard * 0.99, L.rRimTube, 10, 28);
  const rimMesh = markNamedPart(makeMesh('target_iron_rim', rimGeo, matIron));
  rimMesh.position.set(0, L.boardCenterLocalY, L.boardCenterLocalZ);
  targetOffset.add(rimMesh);
  rimGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, L.boardThick + 0.036 * S, 0.012 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const cl = makeMesh(`target_rim_clamp_${i + 1}`, clampGeo, matBrass);
    cl.position.set(
      Math.cos(ang) * L.rBoard * 0.99,
      L.boardCenterLocalY + Math.sin(ang) * L.rBoard * 0.99,
      L.boardCenterLocalZ
    );
    cl.rotation.z = ang + Math.PI * 0.5;
    targetOffset.add(cl);
  }
  clampGeo.dispose();

  const backPlankGeo = makeRoundedBox(L.rBoard * 1.54, 0.13 * S, 0.034 * S, 0.009 * S, 1, 2.5);
  for (const [pIdx, py] of [[1, -L.rBoard * 0.42], [2, 0], [3, L.rBoard * 0.42]]) {
    const plank = makeMesh(`target_back_plank_${pIdx}`, backPlankGeo, matDarkWood);
    plank.position.set(0, L.boardCenterLocalY + py, L.boardCenterLocalZ - halfT - 0.010 * S);
    plank.rotation.z = (rand() - 0.5) * 0.035;
    targetOffset.add(plank);
  }
  backPlankGeo.dispose();

  const backBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.rBoard * 1.38, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bTag = sx > 0 ? 'l' : 'r';
    const band = makeMesh(`target_back_band_${bTag}`, backBandGeo, matIron);
    band.position.set(sx * L.rBoard * 0.44, L.boardCenterLocalY, L.boardCenterLocalZ - halfT - 0.024 * S);
    targetOffset.add(band);

    for (const [rIdx, ry] of [[1, -L.rBoard * 0.42], [2, 0], [3, L.rBoard * 0.42]]) {
      const br = makeMesh(`target_back_rivet_${bTag}_${rIdx}`, rivetGeo, matBrass);
      br.position.set(sx * L.rBoard * 0.44, L.boardCenterLocalY + ry, L.boardCenterLocalZ - halfT - 0.036 * S);
      targetOffset.add(br);
    }
  }
  backBandGeo.dispose();

  const decalDiam = L.rBoard * 1.72;
  mountSurfaceDecal('target_bullseye_decal', targetDisc, matBullseye, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: targetOffset
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', targetOffset, [0, L.boardCenterLocalY, L.boardCenterLocalZ + halfT + 0.010 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const bezelGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  const coreBezel = makeMesh('bullseye_core_bezel', bezelGeo, matBrass);
  corePivot.add(coreBezel);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const coreGem = markNamedPart(makeMesh('bullseye_core_gem', gemGeo, matCore, false));
  coreGem.position.set(0, 0, 0.012 * S);
  coreGem.scale.set(1, 1, 0.65);
  corePivot.add(coreGem);
  gemGeo.dispose();

  const arrowShaftGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0095 * S, 0.36 * S, 6);
  arrowShaftGeo.rotateX(Math.PI * 0.5);
  const fletchGeo = makeRoundedBox(0.006 * S, 0.044 * S, 0.095 * S, 0.002 * S, 1, 2.2);
  const nockGeo = new THREE.SphereGeometry(0.012 * S, 6, 5);

  const arrowHits = [
    { id: 1, x: -L.rBoard * 0.16, y: L.rBoard * 0.14, rx: 0.10, ry: -0.14 },
    { id: 2, x: L.rBoard * 0.34, y: -L.rBoard * 0.22, rx: -0.08, ry: 0.16 },
    { id: 3, x: -L.rBoard * 0.42, y: -L.rBoard * 0.10, rx: 0.12, ry: 0.10 }
  ];
  for (const ah of arrowHits) {
    const aGroup = new THREE.Group();
    aGroup.name = `embedded_arrow_grp_${ah.id}`;
    aGroup.position.set(ah.x, L.boardCenterLocalY + ah.y, L.boardCenterLocalZ + halfT - 0.035 * S);
    aGroup.rotation.set(ah.rx, ah.ry, 0);

    const shaft = makeMesh(`embedded_arrow_shaft_${ah.id}`, arrowShaftGeo, matDarkWood);
    shaft.position.set(0, 0, 0.16 * S);
    aGroup.add(shaft);

    const nock = makeMesh(`embedded_arrow_nock_${ah.id}`, nockGeo, matBrass);
    nock.position.set(0, 0, 0.34 * S);
    aGroup.add(nock);

    for (let f = 0; f < 3; f++) {
      const fMesh = makeMesh(`embedded_arrow_fletch_${ah.id}_${f + 1}`, fletchGeo, matCloth);
      const fAng = (f / 3) * Math.PI * 2;
      fMesh.position.set(Math.sin(fAng) * 0.016 * S, Math.cos(fAng) * 0.016 * S, 0.28 * S);
      fMesh.rotation.z = -fAng;
      aGroup.add(fMesh);
    }
    targetOffset.add(aGroup);
  }

  if (L.hasArrowRack) {
    const sideBaseGeo = makeRoundedBox(0.28 * S, L.runnerH * 0.90, 0.34 * S, 0.014 * S, 2, smoothVal);
    const sideBase = markNamedPart(makeMesh('arrow_rack_plinth', sideBaseGeo, matDarkWood));
    sideBase.position.set(L.rackPostX, L.runnerH * 0.45, 0.02 * S);
    animGroup.add(sideBase);
    sideBaseGeo.dispose();

    const postGeo = makeRoundedBox(0.088 * S, L.rackPostH, 0.088 * S, 0.014 * S, 2, smoothVal, 0.92);
    const rackPost = markNamedPart(makeMesh('arrow_rack_post', postGeo, matWood));
    rackPost.position.set(L.rackPostX, L.rackPostH * 0.5 + 0.02 * S, -0.06 * S);
    animGroup.add(rackPost);
    postGeo.dispose();

    makeStrutBetween(
      'arrow_rack_tie_strut',
      [L.stanceHalfX, L.hingeY - 0.12 * S, L.hingeZ],
      [L.rackPostX, L.hingeY - 0.12 * S, -0.06 * S],
      [0.026 * S, 0.026 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const quiverProfile = [
      [0, 0],
      [0.095 * S, 0],
      [0.108 * S, 0.06 * S],
      [0.118 * S, 0.36 * S],
      [0.130 * S, 0.41 * S],
      [0.105 * S, 0.42 * S],
      [0.088 * S, 0.36 * S],
      [0.075 * S, 0.06 * S],
      [0, 0.06 * S]
    ];
    const quiverGeo = makeLatheProfile(quiverProfile, 16, null, 35);
    const quiverMesh = markNamedPart(makeMesh('arrow_quiver_bucket', quiverGeo, matLeather));
    quiverMesh.position.set(L.rackPostX + 0.02 * S, L.runnerH * 0.86, 0.08 * S);
    animGroup.add(quiverMesh);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(0.118 * S, 0.012 * S, 8, 18);
    qBandGeo.rotateX(Math.PI * 0.5);
    for (const [qbIdx, qy] of [[1, 0.14 * S], [2, 0.34 * S]]) {
      const qBand = makeMesh(`quiver_band_${qbIdx}`, qBandGeo, matBrass);
      qBand.position.set(L.rackPostX + 0.02 * S, L.runnerH * 0.86 + qy, 0.08 * S);
      animGroup.add(qBand);
    }
    qBandGeo.dispose();

    const spareShaftGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.48 * S, 6);
    for (let s = 0; s < 5; s++) {
      const ang = (s / 5) * Math.PI * 2 + 0.4;
      const rad = 0.042 * S;
      const sArrow = makeMesh(`quiver_arrow_${s + 1}`, spareShaftGeo, matDarkWood);
      sArrow.position.set(
        L.rackPostX + 0.02 * S + Math.cos(ang) * rad,
        L.runnerH * 0.86 + 0.34 * S + (s % 2) * 0.03 * S,
        0.08 * S + Math.sin(ang) * rad
      );
      sArrow.rotation.set((rand() - 0.5) * 0.14, 0, (rand() - 0.5) * 0.14);
      animGroup.add(sArrow);

      const sFletch = makeMesh(`quiver_fletch_${s + 1}`, fletchGeo, matCloth);
      sFletch.position.set(
        sArrow.position.x,
        sArrow.position.y + 0.20 * S,
        sArrow.position.z
      );
      sFletch.rotation.set(Math.PI * 0.5, ang, 0);
      animGroup.add(sFletch);
    }
    spareShaftGeo.dispose();

    const armY = L.rackPostH - 0.10 * S;
    const lanternX = L.rackPostX + 0.22 * S;
    makeStrutBetween(
      'lantern_arm_bar',
      [L.rackPostX, armY, -0.06 * S],
      [lanternX, armY, 0.02 * S],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_arm_brace',
      [L.rackPostX, armY - 0.18 * S, -0.06 * S],
      [L.rackPostX + 0.13 * S, armY, -0.01 * S],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_hang_link',
      [lanternX, armY, 0.02 * S],
      [lanternX, armY - 0.10 * S, 0.02 * S],
      [0.010 * S, 0.010 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternY = armY - 0.20 * S;
    const lCapGeo = makeLatheProfile([
      [0, 0.065 * S],
      [0.032 * S, 0.048 * S],
      [0.095 * S, 0.008 * S],
      [0.095 * S, 0],
      [0, 0]
    ], 8);
    const lCap = markNamedPart(makeMesh('training_lantern_cap', lCapGeo, matIron));
    lCap.position.set(lanternX, lanternY + 0.065 * S, 0.02 * S);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.6);
    const lBase = makeMesh('training_lantern_base', lBaseGeo, matIron);
    lBase.position.set(lanternX, lanternY - 0.08 * S, 0.02 * S);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeRoundedBox(0.115 * S, 0.13 * S, 0.115 * S, 0.014 * S, 1, 2.4);
    const lGlass = makeMesh('training_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lanternX, lanternY, 0.02 * S);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lFlame = markNamedPart(makeMesh('training_lantern_flame', lFlameGeo, matCore, false));
    lFlame.position.set(lanternX, lanternY, 0.02 * S);
    lFlame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lFlame);
    lFlameGeo.dispose();

    const pennantGeo = makeBeveledExtrude(
      [[0, 0.09 * S], [0.28 * S, 0.02 * S], [0.20 * S, 0], [0.28 * S, -0.02 * S], [0, -0.09 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const pennant = markNamedPart(makeMesh('faction_pennant_flag', pennantGeo, matCloth));
    pennant.position.set(L.rackPostX + 0.035 * S, L.rackPostH + 0.01 * S, -0.06 * S);
    pennant.rotation.y = -0.22;
    animGroup.add(pennant);
    pennantGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    const finial = makeMesh('rack_post_finial', finialGeo, matBrass);
    finial.position.set(L.rackPostX, L.rackPostH + 0.055 * S, -0.06 * S);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  arrowShaftGeo.dispose();
  fletchGeo.dispose();
  nockGeo.dispose();
  rivetGeo.dispose();

  addSocket('slot_1', targetOffset, [0, L.boardCenterLocalY, L.boardCenterLocalZ + halfT + 0.02 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', targetOffset, [0, L.boardCenterLocalY + L.rBoard + L.rRimTube, L.boardCenterLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.runnerH * 1.10, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_target_board',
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