// Asset: rusted_iron_gate_chained | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m gothic rusted wrought-iron double gate with stone pillars, wrapped chains, padlock, and pillar lantern.
export const meta = {
  id: 'rusted_iron_gate_chained',
  name: 'Rusted Iron Gate Chained',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'locked_barrier', 'customizable_colorway'],
  sceneTags: ['gate', 'iron', 'rusted', 'chained', 'fence', 'gothic', 'boundary', 'barrier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular boundary fence mating socket at x = -1.0m',
    snap_right: 'Right 2m modular boundary fence mating socket at x = +1.0m',
    top_stack: 'Right pillar cap mount for placing a crow, gargoyle, or small lantern prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxidized_iron',
      options: ['oxidized_iron', 'mossy_crypt', 'weathered_manor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.90,
      max: 2.70,
      step: 0.10
    },
    picketCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasPadlockChain: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Chained Rusted Gate',
      values: { colorway: 'oxidized_iron', accentColor: '', gateHeight: 2.30, picketCount: 4, hasPadlockChain: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Unchained Gate',
      values: { colorway: 'weathered_manor', accentColor: '', gateHeight: 1.90, picketCount: 3, hasPadlockChain: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Estate Gate',
      values: { colorway: 'mossy_crypt', accentColor: '', gateHeight: 2.70, picketCount: 5, hasPadlockChain: false, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Haunted Night Gate',
      values: { colorway: 'oxidized_iron', accentColor: '#FF9E2C', gateHeight: 2.40, picketCount: 4, hasPadlockChain: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Strained Chained Gate',
      values: { colorway: 'mossy_crypt', accentColor: '#00E5FF', gateHeight: 2.50, picketCount: 5, hasPadlockChain: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'rusted_iron_fence_segment',
    'stone_cemetery_corner_pillar',
    'wrought_iron_lantern_post',
    'heavy_padlock_chain_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxidized_iron', 'mossy_crypt', 'weathered_manor'], 'oxidized_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.90, 2.70, 2.30);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasPadlockChain = options.hasPadlockChain !== undefined ? Boolean(options.hasPadlockChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasPadlockChain, openAmount, nightMode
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
    oxidized_iron:   { stone: '#6E747E', trim: '#4F555E', iron: '#353A42', rust: '#8F4628', chain: '#4E545E', brass: '#B8883C', glow: '#FF9E2C' },
    mossy_crypt:     { stone: '#5F6C62', trim: '#424E45', iron: '#2F363C', rust: '#7A452A', chain: '#475054', brass: '#A68846', glow: '#00E5FF' },
    weathered_manor: { stone: '#8B857C', trim: '#666058', iron: '#3D3E44', rust: '#9C5230', chain: '#585A60', brass: '#C89B48', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postW = 0.34;
  const postD = 0.34;
  const plinthH = 0.28;
  const capH = 0.10;
  const postH = gateHeight + 0.14;
  const openingW = 2.0 - postW * 2;
  const sillH = 0.055;
  const hingeX = openingW * 0.5 - 0.02;
  const leafW = hingeX - 0.016;
  const leafBotY = sillH + 0.035;
  const leafTopY = gateHeight - 0.18;
  const leafH = leafTopY - leafBotY;
  const lockY = leafBotY + leafH * 0.46;
  const maxSwingRad = hasPadlockChain ? 0.22 : 1.48;
  const effOpenRad = openAmount * maxSwingRad;
  const rPicket = 0.013;

  const L = strictLayout({
    wallW: 2.0,
    postW,
    postD,
    plinthH,
    capH,
    postH,
    openingW,
    sillH,
    hingeX,
    leafW,
    leafBotY,
    leafTopY,
    leafH,
    lockY,
    maxSwingRad,
    effOpenRad,
    rPicket,
    picketCount,
    hasPadlockChain
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.5);
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.postH]
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.86, metalness: 0.04, aoYRange: [0, L.postH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, weathering: weatherVal
  });
  const matRust = makeMat('mat_gate_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.78, metalness: 0.22, hdrMetalness: 0.36, microKind: 'metal', weathering: 'subtle'
  });
  const matChain = makeMat('mat_gate_chain', 'metal_hardware', {
    color: pal.chain, roughness: 0.30, metalness: 0.58, hdrMetalness: 0.88, weathering: weatherVal
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_rust) matByName.mat_gate_rust.color.set(p.rust);
    if (matByName.mat_gate_chain) matByName.mat_gate_chain.color.set(p.chain);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.50);
    }
  });

  const shaftH = L.postH - L.plinthH - L.capH;
  const plinthGeo = makeRoundedBox(L.postW, L.plinthH, L.postD + 0.04, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.postW, shaftH, L.postD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.016, L.capH, L.postD + 0.04, 0.014, 1, smoothVal));
  const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.075, 0.055, L.postD - 0.03, 0.012, 1, smoothVal));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.0, 0.0], [0.058, 0.0], [0.054, 0.025], [0.030, 0.045],
    [0.052, 0.088], [0.048, 0.132], [0.020, 0.165], [0.006, 0.215], [0.0, 0.225]
  ], 10));
  const ashlarGeo = makeRoundedBox(0.14, 0.11, 0.022, 0.008, 1, 2.4);

  const pillarRefs = [];
  let rightPillarMesh = null;
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const cx = sgn * (L.wallW * 0.5 - L.postW * 0.5);
    const capCx = sgn * (L.wallW * 0.5 - L.postW * 0.5 - 0.008);

    const plinth = markNamedPart(makeMesh(`pillar_plinth_${tag}`, plinthGeo, matStoneTrim));
    plinth.position.set(cx, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const shaft = markNamedPart(makeMesh(`pillar_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(cx, L.plinthH + shaftH * 0.5, 0);
    animGroup.add(shaft);
    pillarRefs.push(shaft);
    if (sgn > 0) rightPillarMesh = shaft;

    const cap = markNamedPart(makeMesh(`pillar_cap_${tag}`, capGeo, matStoneTrim));
    cap.position.set(capCx, L.postH - L.capH * 0.5, 0);
    animGroup.add(cap);

    const capTop = makeMesh(`pillar_cap_tier_${tag}`, capTopGeo, matStone);
    capTop.position.set(capCx, L.postH + 0.027, 0);
    animGroup.add(capTop);

    const finial = makeMesh(`pillar_finial_${tag}`, finialGeo, sgn < 0 ? matIron : matRust);
    finial.position.set(capCx, L.postH + 0.048, 0);
    animGroup.add(finial);

    const stoneCoords = [
      [capCx - sgn * 0.04, L.plinthH + shaftH * 0.26, L.postD * 0.5 + 0.008],
      [capCx + sgn * 0.02, L.plinthH + shaftH * 0.72, -L.postD * 0.5 - 0.008],
      [capCx - sgn * 0.03, L.plinthH + shaftH * 0.42, -L.postD * 0.5 - 0.008]
    ];
    for (let i = 0; i < stoneCoords.length; i++) {
      const blk = makeMesh(`pillar_ashlar_${tag}_${i + 1}`, ashlarGeo, matStoneTrim);
      blk.position.set(stoneCoords[i][0], stoneCoords[i][1], stoneCoords[i][2]);
      animGroup.add(blk);
    }
  }
  plinthGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); capTopGeo.dispose(); finialGeo.dispose(); ashlarGeo.dispose();

  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.openingW, L.sillH, 0.26, 0.010, 1, 2.6), matStoneTrim));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);

  const strikePlate = makeMesh('gate_strike_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.016, 0.12, 0.004, 1, 2.8)), matRust);
  strikePlate.position.set(0, L.sillH + 0.004, 0);
  animGroup.add(strikePlate);

  // Asymmetric wrought-iron bracket lantern mounted on left pillar front face
  const lanX = -0.82;
  const lanY = L.postH * 0.74;
  const lanZ = L.postD * 0.5 + 0.12;
  const lanWallPlate = makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.20, 0.024, 0.006, 1, 2.6)), matIron);
  lanWallPlate.position.set(lanX, lanY, L.postD * 0.5 + 0.008);
  animGroup.add(lanWallPlate);

  makeStrutBetween('lantern_arm_top', [lanX, lanY + 0.06, L.postD * 0.5], [lanX, lanY + 0.06, lanZ + 0.02], [0.011, 0.009], matIron, { embed: 0.015, parent: animGroup });
  makeStrutBetween('lantern_arm_brace', [lanX, lanY - 0.06, L.postD * 0.5], [lanX, lanY + 0.055, lanZ - 0.02], [0.009, 0.008], matRust, { embed: 0.015, parent: animGroup });

  const lanBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.024, 0.10, 0.006, 1, 2.6)), matIron);
  lanBase.position.set(lanX, lanY - 0.12, lanZ);
  animGroup.add(lanBase);

  const lanRoof = makeMesh('lantern_roof', bakeConvexEdgeHighlight(makeLatheProfile([
    [0.0, 0.0], [0.072, 0.0], [0.058, 0.026], [0.022, 0.064], [0.0, 0.082]
  ], 6)), matRust);
  lanRoof.position.set(lanX, lanY - 0.005, lanZ);
  animGroup.add(lanRoof);

  const lanCore = makeMesh('lantern_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.038, 0)), matGlow, false);
  lanCore.scale.set(1.0, 1.35, 1.0);
  lanCore.position.set(lanX, lanY - 0.062, lanZ);
  animGroup.add(lanCore);

  for (const lx of [-0.042, 0.042]) {
    for (const lz of [-0.042, 0.042]) {
      makeStrutBetween(`lantern_rib_${lx > 0 ? 'r' : 'l'}_${lz > 0 ? 'f' : 'b'}`,
        [lanX + lx, lanY - 0.115, lanZ + lz],
        [lanX + lx * 1.15, lanY - 0.004, lanZ + lz * 1.15],
        [0.005, 0.005], matIron, { embed: 0.008, parent: animGroup });
    }
  }

  // Weathered rusted iron warning plaque on right pillar front face
  const matPlaqueDecal = makeCanvasDecal('mat_gate_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2C1D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C5532';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D6C4A8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#B87846';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SEALED GATE', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.25 });

  if (rightPillarMesh) {
    mountSurfaceDecal('pillar_warning_plaque', rightPillarMesh, matPlaqueDecal, [0.22, 0.11], {
      face: '+z',
      offsetUV: [0, 0.22],
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  // Shared leaf geometries
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.leafH, 0.044, 0.008, 1, 2.8));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.044, 0.036, 0.036, 0.006, 1, 2.8));
  const kickPlateGeo = makeRoundedBox(L.leafW - 0.056, 0.34, 0.018, 0.004, 1, 2.6);
  const scrollRingGeo = new THREE.TorusGeometry(0.048, 0.009, 6, 12);
  const handleRingGeo = new THREE.TorusGeometry(0.044, 0.009, 6, 12);
  const handleBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, 0.022, 0.006, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.095, 8);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.038, 0.056, 0.006, 1, 2.8));
  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.046, 0.052, 0.006, 1, 2.8));
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.135], [0.026, 0.048], [0.014, 0.024], [0.022, 0.0],
    [-0.022, 0.0], [-0.014, 0.024], [-0.026, 0.048]
  ], 0.016, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.008, 6, 5);

  const doorOffsets = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn; // left leaf extends +X, right leaf extends -X
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn < 0 ? [-105, 0] : [0, 105];
    const openAngle = sgn < 0 ? -L.effOpenRad : L.effOpenRad;

    // Pillar-side hinge lugs & pins
    const hingeYs = [L.leafBotY + 0.24, L.leafTopY - 0.24];
    for (let hi = 0; hi < hingeYs.length; hi++) {
      const hy = hingeYs[hi];
      const lug = makeMesh(`hinge_lug_${tag}_${hi + 1}`, hingeLugGeo, matIron);
      lug.position.set(sgn * (L.openingW * 0.5 + 0.012), hy, 0);
      animGroup.add(lug);

      const pin = makeMesh(`hinge_pin_${tag}_${hi + 1}`, hingePinGeo, matRust);
      pin.position.set(sgn * L.hingeX, hy, 0);
      animGroup.add(pin);
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
    doorOffsets[tag] = doorOff;

    const outerStile = markNamedPart(makeMesh(`gate_outer_stile_${tag}`, stileGeo, matIron));
    outerStile.position.set(dir * 0.022, L.leafBotY + L.leafH * 0.5, 0);
    doorOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_inner_stile_${tag}`, stileGeo, matIron));
    innerStile.position.set(dir * (L.leafW - 0.022), L.leafBotY + L.leafH * 0.5, 0);
    doorOff.add(innerStile);

    const railYs = [L.leafBotY + 0.08, L.leafBotY + 0.44, L.lockY, L.leafTopY - 0.08];
    for (let ri = 0; ri < railYs.length; ri++) {
      const rail = makeMesh(`gate_rail_${tag}_${ri + 1}`, railGeo, ri % 2 === 0 ? matIron : matRust);
      rail.position.set(dir * (L.leafW * 0.5), railYs[ri], 0);
      doorOff.add(rail);
    }

    const kickPlate = makeMesh(`gate_kickplate_${tag}`, kickPlateGeo, matRust);
    kickPlate.position.set(dir * (L.leafW * 0.5), L.leafBotY + 0.26, 0);
    doorOff.add(kickPlate);

    // Diagonal structural brace across lower kick panel
    makeStrutBetween(`gate_brace_${tag}`,
      [dir * 0.04, L.leafBotY + 0.10, 0],
      [dir * (L.leafW - 0.04), L.leafBotY + 0.42, 0],
      [0.012, 0.012], matIron, { embed: 0.012, parent: doorOff });

    // Hinge straps mounted on leaf
    for (let hi = 0; hi < hingeYs.length; hi++) {
      const strap = makeMesh(`gate_hinge_strap_${tag}_${hi + 1}`, hingeStrapGeo, matRust);
      strap.position.set(dir * 0.085, hingeYs[hi], 0);
      doorOff.add(strap);

      const rv = makeMesh(`gate_hinge_rivet_${tag}_${hi + 1}`, rivetGeo, matBrass);
      rv.position.set(dir * 0.135, hingeYs[hi], 0.030);
      doorOff.add(rv);
    }

    // Vertical wrought-iron pickets with arched gothic height progression
    const innerSpan = L.leafW - 0.088;
    for (let pi = 0; pi < L.picketCount; pi++) {
      const frac = (pi + 1) / (L.picketCount + 1);
      const px = dir * (0.044 + frac * innerSpan);
      const archExtra = Math.pow(frac, 0.85) * 0.24;
      const pTopY = L.leafTopY + 0.05 + archExtra;
      const pLen = pTopY - (L.leafBotY + 0.42);

      const pGeo = new THREE.CylinderGeometry(L.rPicket, L.rPicket * 1.08, pLen, 8);
      const picket = makeMesh(`gate_picket_${tag}_${pi + 1}`, pGeo, pi % 2 === 1 ? matRust : matIron);
      picket.position.set(px, L.leafBotY + 0.42 + pLen * 0.5, 0);
      doorOff.add(picket);
      pGeo.dispose();

      const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, pi % 2 === 0 ? matIron : matRust);
      spear.position.set(px, pTopY - 0.012, 0);
      doorOff.add(spear);
    }

    // Ornate scrollwork rings along upper frieze band
    const scrollY = L.leafTopY - 0.20;
    const ringCount = L.picketCount - 1;
    for (let si = 0; si < ringCount; si++) {
      const fA = (si + 1) / (L.picketCount + 1);
      const fB = (si + 2) / (L.picketCount + 1);
      const sx = dir * (0.044 + (fA + fB) * 0.5 * innerSpan);
      const ring = makeMesh(`gate_scroll_${tag}_${si + 1}`, scrollRingGeo, matIron);
      ring.position.set(sx, scrollY, 0);
      doorOff.add(ring);
    }

    // Forged pull handles on both front (+Z) and back (-Z) faces for 4-view polish
    const hx = dir * (L.leafW - 0.075);
    for (const zSide of [-1, 1]) {
      const zTag = zSide > 0 ? 'f' : 'b';
      const boss = makeMesh(`gate_handle_boss_${tag}_${zTag}`, handleBossGeo, matRust);
      boss.position.set(hx, L.lockY - 0.06, zSide * 0.022);
      doorOff.add(boss);

      const hRing = makeMesh(`gate_handle_ring_${tag}_${zTag}`, handleRingGeo, matChain);
      hRing.position.set(hx, L.lockY - 0.105, zSide * 0.032);
      hRing.rotation.x = zSide * 0.18;
      doorOff.add(hRing);
    }
  }
  stileGeo.dispose(); railGeo.dispose(); kickPlateGeo.dispose(); scrollRingGeo.dispose();
  handleRingGeo.dispose(); handleBossGeo.dispose(); hingePinGeo.dispose();
  hingeStrapGeo.dispose(); hingeLugGeo.dispose(); spearGeo.dispose(); rivetGeo.dispose();

  // Heavy wrapped rusted iron chains + chunky central padlock
  if (L.hasPadlockChain) {
    // Compute exact world positions of the left & right inner meeting stiles after effOpenRad
    const cosA = Math.cos(L.effOpenRad);
    const sinA = Math.sin(L.effOpenRad);
    const stileSpan = L.leafW - 0.022;
    const leftStileX = -L.hingeX + stileSpan * cosA;
    const rightStileX = L.hingeX - stileSpan * cosA;
    const stileZ = stileSpan * sinA;
    const wrapHalfX = Math.max(Math.abs(leftStileX), 0.048) + 0.032;
    const wrapHalfZ = 0.042;

    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [-0.020, 0, -0.011], [0.020, 0, -0.011],
      [0.028, 0, 0], [0.020, 0, 0.011],
      [-0.020, 0, 0.011], [-0.028, 0, 0]
    ], 0.0085, 16, 6, { closed: true }));

    // Two heavy criss-cross chain wrap loops around both inner stiles
    const loopConfigs = [
      { yOff: 0.042, tilt: 0.10, count: 10 },
      { yOff: -0.022, tilt: -0.09, count: 10 }
    ];
    for (let li = 0; li < loopConfigs.length; li++) {
      const cfg = loopConfigs[li];
      for (let k = 0; k < cfg.count; k++) {
        const theta = (k / cfg.count) * Math.PI * 2;
        const lx = Math.cos(theta) * wrapHalfX;
        const lz = stileZ + Math.sin(theta) * wrapHalfZ;
        const ly = L.lockY + cfg.yOff + Math.cos(theta) * cfg.tilt * 0.25;
        const tangentYaw = Math.atan2(-Math.sin(theta) * wrapHalfX, Math.cos(theta) * wrapHalfZ);
        const link = makeMesh(`chain_wrap_${li + 1}_link_${k + 1}`, linkGeo, (k + li) % 3 === 0 ? matRust : matChain);
        link.position.set(lx, ly, lz);
        link.rotation.set((k % 2 === 0 ? 0.15 : Math.PI * 0.5), tangentYaw + Math.PI * 0.5, 0);
        animGroup.add(link);
      }
    }

    // Short dangling chain tail hanging from center-left
    for (let di = 0; di < 4; di++) {
      const dLink = makeMesh(`chain_tail_link_${di + 1}`, linkGeo, di % 2 === 0 ? matChain : matRust);
      dLink.position.set(-0.045 - di * 0.008, L.lockY - 0.065 - di * 0.044, stileZ + wrapHalfZ + 0.004);
      dLink.rotation.set(0, di % 2 === 0 ? 0.12 : Math.PI * 0.5, Math.PI * 0.5 + 0.12);
      animGroup.add(dLink);
    }
    linkGeo.dispose();

    // Chunky forged gothic padlock hanging at center front
    const padX = 0.012;
    const padY = L.lockY - 0.125;
    const padZ = stileZ + wrapHalfZ + 0.024;

    const shackleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [-0.028, 0.025, 0], [-0.028, 0.072, 0],
      [-0.016, 0.095, 0], [0.016, 0.095, 0],
      [0.028, 0.072, 0], [0.028, 0.025, 0]
    ], 0.010, 14, 7));
    const shackle = makeMesh('padlock_shackle', shackleGeo, matChain);
    shackle.position.set(padX, padY, padZ);
    shackle.rotation.z = -0.10;
    animGroup.add(shackle);
    shackleGeo.dispose();

    const padBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048, 0.042], [0.048, 0.042], [0.052, -0.028],
      [0.032, -0.058], [-0.032, -0.058], [-0.052, -0.028]
    ], 0.038, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }));
    const padBody = markNamedPart(makeMesh('padlock_body', padBodyGeo, matBrass));
    padBody.position.set(padX, padY - 0.012, padZ);
    padBody.rotation.z = -0.10;
    animGroup.add(padBody);
    padBodyGeo.dispose();

    const keyholePlate = makeMesh('padlock_keyhole_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.052, 0.010, 0.004, 1, 2.8)), matIron);
    keyholePlate.position.set(padX, padY - 0.014, padZ + 0.022);
    keyholePlate.rotation.z = -0.10;
    animGroup.add(keyholePlate);

    const wardGem = makeMesh('padlock_ward_rune', makeFaceted(new THREE.OctahedronGeometry(0.014, 0)), matGlow, false);
    wardGem.position.set(padX, padY - 0.014, padZ + 0.030);
    animGroup.add(wardGem);
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0.822, L.postH + 0.055, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  if (pillarRefs[0]) {
    addAutoCollider(pillarRefs[0], { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }
  if (pillarRefs[1]) {
    addAutoCollider(pillarRefs[1], { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }
  if (doorOffsets.l) {
    addAutoCollider(doorOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorOffsets.l, layer: 'architecture' });
  }
  if (doorOffsets.r) {
    addAutoCollider(doorOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorOffsets.r, layer: 'architecture' });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}