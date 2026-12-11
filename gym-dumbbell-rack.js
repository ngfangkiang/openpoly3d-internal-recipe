// Asset: gym_dumbbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial 2/3-tier heavy-duty steel dumbbell rack with rubber cradles, rear truss & sculpted hex dumbbells
export const meta = {
  id: 'gym_dumbbell_rack',
  name: 'Gym Dumbbell Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'storage_rack', 'fitness_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'rack', 'weights', 'industrial', 'steel', 'rubber'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper rack frame for towels, water bottles, or gym timer',
    shelf_slot_1: 'Bottom tier heavy dumbbell cradle slot',
    shelf_slot_2: 'Middle or upper tier dumbbell cradle slot',
    shelf_slot_3: 'Top tier light dumbbell cradle slot when 3-tier mode is active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_steel',
      options: ['obsidian_steel', 'pro_crimson', 'cyber_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 1.90,
      step: 0.10
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasDumbbells: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro 3-Tier Obsidian Rack',
      values: { colorway: 'obsidian_steel', accentColor: '', rackWidth: 1.50, tierCount: 3, hasDumbbells: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Home Rack',
      values: { colorway: 'obsidian_steel', accentColor: '', rackWidth: 1.10, tierCount: 2, hasDumbbells: true, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Commercial Wide Crimson Rack',
      values: { colorway: 'pro_crimson', accentColor: '', rackWidth: 1.90, tierCount: 3, hasDumbbells: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Neon Gym Rack',
      values: { colorway: 'cyber_volt', accentColor: '#00E5FF', rackWidth: 1.60, tierCount: 3, hasDumbbells: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty 2-Tier Steel Frame',
      values: { colorway: 'pro_crimson', accentColor: '#FF9E2C', rackWidth: 1.50, tierCount: 2, hasDumbbells: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'olympic_barbell_rack',
    'kettlebell_storage_stand',
    'gym_rubber_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_steel', 'pro_crimson', 'cyber_volt'], 'obsidian_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.10, 1.90, 1.50);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasDumbbells = options.hasDumbbells !== undefined ? Boolean(options.hasDumbbells) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, tierCount, hasDumbbells, nightMode, scale: S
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
    obsidian_steel: { steel: '#343A44', trim: '#D4A24C', rubber: '#22262C', chrome: '#C6D0DA', glow: '#FF9E2C' },
    pro_crimson:    { steel: '#2D323A', trim: '#C93B4B', rubber: '#1E2126', chrome: '#CFD8E0', glow: '#FF4D5E' },
    cyber_volt:     { steel: '#2A303B', trim: '#2F6FD6', rubber: '#1F2329', chrome: '#C4D2E0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rackW = rackWidth * S;
  const rackD = 0.62 * S;
  const rackH = (tierCount === 3 ? 1.00 : 0.72) * S;
  const footH = 0.032 * S;
  const baseBeamH = 0.056 * S;
  const baseBeamW = 0.062 * S;
  const frameX = rackW * 0.5 - 0.068 * S;
  const trayW = rackW - 0.06 * S;
  const trayD = 0.23 * S;
  const trayTilt = 0.16;
  const dumbCount = rackWidth >= 1.65 ? 6 : 4;
  const L = strictLayout({
    S, rackW, rackD, rackH, footH, baseBeamH, baseBeamW,
    frameX, trayW, trayD, trayTilt, tierCount, dumbCount
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.55;
  const matSteel = makeMat('mat_rack_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.62
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  const tiers = L.tierCount === 3
    ? [
        { idx: 1, y: 0.25 * S, z: 0.125 * S, rHead: 0.066 * S, headThick: 0.056 * S, gripLen: 0.125 * S, rGrip: 0.017 * S },
        { idx: 2, y: 0.58 * S, z: 0.015 * S, rHead: 0.056 * S, headThick: 0.048 * S, gripLen: 0.122 * S, rGrip: 0.016 * S },
        { idx: 3, y: 0.89 * S, z: -0.095 * S, rHead: 0.046 * S, headThick: 0.042 * S, gripLen: 0.118 * S, rGrip: 0.015 * S }
      ]
    : [
        { idx: 1, y: 0.28 * S, z: 0.095 * S, rHead: 0.064 * S, headThick: 0.054 * S, gripLen: 0.125 * S, rGrip: 0.017 * S },
        { idx: 2, y: 0.64 * S, z: -0.045 * S, rHead: 0.050 * S, headThick: 0.044 * S, gripLen: 0.120 * S, rGrip: 0.015 * S }
      ];
  const topTier = tiers[tiers.length - 1];

  const footGeo = makeRoundedBox(0.092 * S, L.footH, 0.115 * S, 0.010 * S, 2, smoothVal);
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW, L.baseBeamH, L.rackD - 0.05 * S, 0.010 * S, 2, smoothVal));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW + 0.014 * S, 0.042 * S, 0.155 * S, 0.010 * S, 2, smoothVal));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045 * S, -0.045 * S], [0.055 * S, -0.045 * S], [0.055 * S, 0.015 * S], [-0.045 * S, 0.055 * S]],
    0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.014 * S, 6);
  boltGeo.rotateZ(Math.PI * 0.5);

  const runnerY = L.footH + L.baseBeamH * 0.5 - 0.006 * S;
  const topCapY = topTier.y + 0.032 * S;
  const topCapZ = topTier.z - 0.045 * S;
  const frontFootZ = L.rackD * 0.5 - 0.075 * S;
  const rearFootZ = -L.rackD * 0.5 + 0.075 * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.frameX;

    const fFront = makeMesh(`rack_foot_${tag}_f`, footGeo, matRubber);
    fFront.position.set(fx, L.footH * 0.5, frontFootZ);
    const fRear = makeMesh(`rack_foot_${tag}_b`, footGeo, matRubber);
    fRear.position.set(fx, L.footH * 0.5, rearFootZ);
    const runner = markNamedPart(makeMesh(`rack_runner_${tag}`, runnerGeo, matSteel));
    runner.position.set(fx, runnerY, 0);
    animGroup.add(fFront, fRear, runner);

    makeStrutBetween(
      `rack_upright_front_${tag}`,
      [fx, runnerY, frontFootZ - 0.015 * S],
      [fx, topCapY, topCapZ + 0.025 * S],
      0.029 * S, matSteel, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_upright_rear_${tag}`,
      [fx, runnerY, rearFootZ + 0.015 * S],
      [fx, topCapY, topCapZ - 0.035 * S],
      0.029 * S, matSteel, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_side_brace_${tag}`,
      [fx, runnerY + (topCapY - runnerY) * 0.44, 0.08 * S],
      [fx, runnerY + (topCapY - runnerY) * 0.44, rearFootZ + 0.03 * S],
      0.019 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
    );

    const topCap = markNamedPart(makeMesh(`rack_top_cap_${tag}`, capGeo, matTrim));
    topCap.position.set(fx, topCapY + 0.008 * S, topCapZ);
    animGroup.add(topCap);

    const gusset = makeMesh(`rack_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(fx + sgn * 0.032 * S, runnerY + 0.055 * S, rearFootZ + 0.045 * S);
    animGroup.add(gusset);

    for (const [bi, by, bz] of [[1, topCapY + 0.008 * S, topCapZ + 0.035 * S], [2, topCapY + 0.008 * S, topCapZ - 0.035 * S], [3, runnerY + 0.028 * S, rearFootZ + 0.04 * S]]) {
      const bolt = makeMesh(`rack_bolt_${tag}_${bi}`, boltGeo, matChrome, false);
      bolt.position.set(fx + sgn * 0.038 * S, by, bz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); runnerGeo.dispose(); capGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const lowerCrossFront = markNamedPart(makeMesh(
    'rack_crossbar_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameX * 2 - 0.02 * S, 0.052 * S, 0.052 * S, 0.009 * S, 2, smoothVal)),
    matSteel
  ));
  lowerCrossFront.position.set(0, runnerY + 0.004 * S, frontFootZ - 0.065 * S);

  const lowerCrossRear = markNamedPart(makeMesh(
    'rack_crossbar_rear',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameX * 2 - 0.02 * S, 0.052 * S, 0.052 * S, 0.009 * S, 2, smoothVal)),
    matSteel
  ));
  lowerCrossRear.position.set(0, runnerY + 0.004 * S, rearFootZ + 0.02 * S);

  const upperCrossRear = markNamedPart(makeMesh(
    'rack_crossbar_upper_rear',
    bakeConvexEdgeHighlight(makeRoundedBox(L.frameX * 2 - 0.02 * S, 0.046 * S, 0.046 * S, 0.008 * S, 2, smoothVal)),
    matSteel
  ));
  upperCrossRear.position.set(0, topCapY - 0.06 * S, rearFootZ + 0.055 * S);
  animGroup.add(lowerCrossFront, lowerCrossRear, upperCrossRear);

  const centerFoot = makeMesh('rack_center_foot', makeRoundedBox(0.085 * S, L.footH, 0.095 * S, 0.009 * S, 2, smoothVal), matRubber);
  centerFoot.position.set(0, L.footH * 0.5, rearFootZ + 0.02 * S);
  animGroup.add(centerFoot);

  makeStrutBetween('rack_rear_spine_post', [0, runnerY, rearFootZ + 0.02 * S], [0, topCapY - 0.05 * S, rearFootZ + 0.055 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
  makeStrutBetween('rack_rear_truss_l', [L.frameX * 0.92, runnerY + 0.02 * S, rearFootZ + 0.025 * S], [0, topCapY - 0.06 * S, rearFootZ + 0.055 * S], 0.014 * S, matTrim, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
  makeStrutBetween('rack_rear_truss_r', [-L.frameX * 0.92, runnerY + 0.02 * S, rearFootZ + 0.025 * S], [0, topCapY - 0.06 * S, rearFootZ + 0.055 * S], 0.014 * S, matTrim, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

  const rearPanelW = Math.min(0.46 * S, L.rackW * 0.36);
  const rearPanelH = (topCapY - runnerY) * 0.52;
  const rearPanel = markNamedPart(makeMesh(
    'rack_rear_spec_panel',
    makeRecessedPanel(rearPanelW, rearPanelH, 0.028 * S, 0.022 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
    matSteel
  ));
  rearPanel.position.set(0, runnerY + (topCapY - runnerY) * 0.48, rearFootZ + 0.032 * S);
  animGroup.add(rearPanel);

  const frontPlaque = markNamedPart(makeMesh(
    'rack_front_brand_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.072 * S, 0.018 * S, 0.005 * S, 2, smoothVal)),
    matTrim
  ));
  frontPlaque.position.set(0, runnerY + 0.004 * S, frontFootZ - 0.032 * S);
  animGroup.add(frontPlaque);

  const matFrontDecal = makeCanvasDecal('mat_rack_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONCORE PRO', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HEX SERIES  5 - 30 KG', w * 0.5, h * 0.72, w - 44);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });
  mountSurfaceDecal('rack_front_brand_decal', frontPlaque, matFrontDecal, [0.33 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_rack_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A94A2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMMERCIAL SPEC', w * 0.5, h * 0.30, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX LOAD 450 KG', w * 0.5, h * 0.55, w - 36);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('ANSI / EN957 CLASS S', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.15, transparent: false });
  mountSurfaceDecal('rack_rear_spec_decal', rearPanel, matRearDecal, [rearPanelW * 0.76, rearPanelH * 0.72], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const makeHexHeadGeo = (rHead, headThick) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      pts.push([Math.cos(a) * rHead, Math.sin(a) * rHead]);
    }
    return makeBeveledExtrude(pts, headThick, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 1, bevelSegments: 1
    });
  };

  const makeHandleGeo = (gripLen, rGrip) => {
    const halfL = gripLen * 0.5 + 0.012 * S;
    const pts = [
      [0, -halfL],
      [rGrip * 1.18, -halfL],
      [rGrip * 1.18, -halfL * 0.74],
      [rGrip * 0.92, -halfL * 0.55],
      [rGrip * 1.06, 0],
      [rGrip * 0.92, halfL * 0.55],
      [rGrip * 1.18, halfL * 0.74],
      [rGrip * 1.18, halfL],
      [0, halfL]
    ];
    const g = makeLatheProfile(pts, 10);
    g.rotateX(Math.PI * 0.5);
    return g;
  };

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.026 * S, L.trayD, 0.006 * S, 2, smoothVal));
  const linerGeo = makeRoundedBox(L.trayW - 0.03 * S, 0.010 * S, L.trayD - 0.04 * S, 0.004 * S, 1, 2.6);
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.056 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  const bumperGeo = makeRoundedBox(L.trayW - 0.02 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, L.trayD + 0.02 * S, 0.007 * S, 2, smoothVal));

  for (const tier of tiers) {
    const tierGroup = makeGroup(`rack_tier_${tier.idx}_group`);
    tierGroup.position.set(0, tier.y, tier.z);
    tierGroup.rotation.x = L.trayTilt;
    animGroup.add(tierGroup);

    const deck = markNamedPart(makeMesh(`rack_tier_${tier.idx}_deck`, deckGeo, matSteel));
    const liner = makeMesh(`rack_tier_${tier.idx}_liner`, linerGeo, matRubber);
    liner.position.set(0, 0.015 * S, 0);
    const lip = markNamedPart(makeMesh(`rack_tier_${tier.idx}_lip`, lipGeo, matSteel));
    lip.position.set(0, 0.018 * S, L.trayD * 0.5 + 0.005 * S);
    const bumper = makeMesh(`rack_tier_${tier.idx}_bumper`, bumperGeo, matRubber);
    bumper.position.set(0, 0.024 * S, L.trayD * 0.5 - 0.008 * S);
    tierGroup.add(deck, liner, lip, bumper);

    for (const sgn of [-1, 1]) {
      const br = makeMesh(`rack_tier_${tier.idx}_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
      br.position.set(sgn * (L.frameX - 0.004 * S), -0.018 * S, 0);
      tierGroup.add(br);
    }

    if (tier.idx === tiers.length) {
      const ledStrip = makeMesh(
        'rack_top_led_strip',
        makeRoundedBox(L.trayW * 0.78, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.6),
        matGlow,
        false
      );
      ledStrip.position.set(0, -0.010 * S, L.trayD * 0.5 + 0.014 * S);
      tierGroup.add(ledStrip);
    }

    if (hasDumbbells) {
      const usableW = L.trayW - 0.18 * S;
      const stepX = L.dumbCount > 1 ? usableW / (L.dumbCount - 1) : 0;
      const hexGeo = makeHexHeadGeo(tier.rHead, tier.headThick);
      const handleGeo = makeHandleGeo(tier.gripLen, tier.rGrip);
      const endCapGeo = new THREE.CylinderGeometry(tier.rHead * 0.38, tier.rHead * 0.42, 0.008 * S, 8);
      endCapGeo.rotateX(Math.PI * 0.5);

      const hexFlatH = tier.rHead * 0.866;
      const restY = 0.020 * S + hexFlatH;
      const restZ = 0.004 * S;
      const headOffsetZ = tier.gripLen * 0.5 + tier.headThick * 0.5 - 0.006 * S;

      for (let d = 0; d < L.dumbCount; d++) {
        const dx = L.dumbCount > 1 ? -usableW * 0.5 + d * stepX : 0;
        const sizeScale = 1.0 - Math.abs((d / Math.max(1, L.dumbCount - 1)) - 0.5) * 0.10;
        const dbGroup = makeGroup(`dumbbell_t${tier.idx}_${d + 1}`);
        dbGroup.position.set(dx, restY - (1 - sizeScale) * hexFlatH, restZ);
        dbGroup.scale.set(sizeScale, sizeScale, 1.0);
        tierGroup.add(dbGroup);

        const grip = makeMesh(`dumbbell_t${tier.idx}_${d + 1}_grip`, handleGeo, matChrome);
        const headF = makeMesh(`dumbbell_t${tier.idx}_${d + 1}_head_f`, hexGeo, matRubber);
        headF.position.set(0, 0, headOffsetZ);
        const headB = makeMesh(`dumbbell_t${tier.idx}_${d + 1}_head_b`, hexGeo, matRubber);
        headB.position.set(0, 0, -headOffsetZ);
        const capF = makeMesh(`dumbbell_t${tier.idx}_${d + 1}_cap_f`, endCapGeo, matChrome, false);
        capF.position.set(0, 0, headOffsetZ + tier.headThick * 0.5 + 0.002 * S);
        const capB = makeMesh(`dumbbell_t${tier.idx}_${d + 1}_cap_b`, endCapGeo, matChrome, false);
        capB.position.set(0, 0, -(headOffsetZ + tier.headThick * 0.5 + 0.002 * S));

        dbGroup.add(grip, headF, headB, capF, capB);
      }

      hexGeo.dispose();
      handleGeo.dispose();
      endCapGeo.dispose();
    }

    addSocket(`shelf_slot_${tier.idx}`, tierGroup, [0, 0.03 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'tool']
    });
  }
  deckGeo.dispose(); linerGeo.dispose(); lipGeo.dispose(); bumperGeo.dispose(); bracketGeo.dispose();

  const statusLed = makeMesh(
    'rack_front_status_led',
    makeRoundedBox(0.052 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.6),
    matGlow,
    false
  );
  statusLed.position.set(0, runnerY + 0.044 * S, frontFootZ - 0.032 * S);
  animGroup.add(statusLed);

  addSocket('top_stack', animGroup, [0, topCapY + 0.03 * S, topCapZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rack_main',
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