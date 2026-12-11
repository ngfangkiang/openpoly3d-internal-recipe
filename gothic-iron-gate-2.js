// Asset: gothic_iron_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gothic_iron_gate',
  name: 'Gothic Iron Gate',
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
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'customizable_colorway'],
  sceneTags: ['gothic', 'iron', 'gate', 'fence', 'modular', 'manor', 'graveyard', 'victorian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular boundary mating face at x = -1.0m',
    snap_right: 'Right 2m modular boundary mating face at x = +1.0m'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'verdigris_manor', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.4,
      max: 3.2,
      step: 0.2
    },
    picketCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLanterns: {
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
      label: 'Obsidian Manor Gate',
      values: { colorway: 'obsidian_iron', accentColor: '', wallHeight: 2.8, picketCount: 4, hasLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Spire Courtyard Gate',
      values: { colorway: 'obsidian_iron', accentColor: '', wallHeight: 2.4, picketCount: 3, hasLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cathedral Gate',
      values: { colorway: 'gilded_cathedral', accentColor: '', wallHeight: 3.2, picketCount: 5, hasLanterns: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Spectral Night Gate',
      values: { colorway: 'verdigris_manor', accentColor: '#00E5FF', wallHeight: 3.0, picketCount: 4, hasLanterns: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Verdigris Estate Gate',
      values: { colorway: 'verdigris_manor', accentColor: '#FF9E2C', wallHeight: 3.0, picketCount: 5, hasLanterns: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'gothic_iron_fence_segment',
    'gothic_stone_pillar',
    'wrought_iron_street_lamp',
    'gothic_graveyard_crypt'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'verdigris_manor', 'gilded_cathedral'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, picketCount, hasLanterns, openAmount, nightMode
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
    obsidian_iron:    { stone: '#626A76', trim: '#434A55', iron: '#2B3038', brass: '#C99A4B', glass: '#B8DCF2', flame: '#FF9E2C' },
    verdigris_manor:  { stone: '#7B8278', trim: '#525B53', iron: '#354948', brass: '#B88450', glass: '#A2E3DF', flame: '#00E5FF' },
    gilded_cathedral: { stone: '#9B9284', trim: '#766E62', iron: '#282D38', brass: '#E6B84C', glass: '#DDEEFF', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const wallW = 2.0;
  const pierW = 0.34;
  const pierD = 0.38;
  const pierCenterX = wallW * 0.5 - pierW * 0.5;
  const gateOpenW = wallW - pierW * 2;
  const dadoH = 0.44;
  const capH = 0.14;
  const pierTopY = wallHeight;
  const transomY = wallHeight - 0.34;
  const archPeakY = wallHeight + 0.42;
  const leafW = gateOpenW * 0.5 - 0.044;
  const gateBotY = 0.085;
  const gateOuterTopY = transomY - 0.38;
  const gateInnerTopY = transomY - 0.18;
  const kickH = 0.42;

  const L = strictLayout({
    wallW, pierW, pierD, pierCenterX, gateOpenW, dadoH, capH, pierTopY,
    transomY, archPeakY, leafW, gateBotY, gateOuterTopY, gateInnerTopY, kickH,
    picketCount, hasLanterns
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', aoYRange: [0, L.pierTopY], weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microKind: 'stone', aoYRange: [0, L.pierTopY], weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_flame) {
      matByName.mat_gate_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gate_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_gate_flame, fHex, 1.65);
    }
  });

  // 1. Stone Threshold Curb (between piers, recessed in Z)
  const thresholdGeo = makeRoundedBox(L.gateOpenW, 0.064, 0.30, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const thresholdMesh = markNamedPart(makeMesh('gate_threshold', thresholdGeo, matTrim));
  thresholdMesh.position.set(0, 0.032, 0);
  animGroup.add(thresholdMesh);
  thresholdGeo.dispose();

  // 2. Twin Gothic Stone Piers (strictly flush at x = +-1.000m, caps inset |x| <= 0.996m)
  const shaftH = L.pierTopY - L.dadoH - L.capH;
  const dadoGeo = makeRoundedBox(L.pierW, L.dadoH, L.pierD + 0.06, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.pierW, shaftH, L.pierD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const neckBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, 0.085, L.pierD + 0.05, 0.010, 1, 2.6));
  const capLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.capH * 0.55, L.pierD + 0.08, 0.012, 1, 2.6));
  const capUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.036, L.capH * 0.45, L.pierD + 0.03, 0.012, 1, 2.6));
  const ashlarGeo = makeRoundedBox(0.20, 0.13, 0.024, 0.008, 1, 2.5);

  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.115, 0], [0.105, 0.045], [0.065, 0.075], [0.042, 0.24], [0.016, 0.34], [0, 0.39]
  ], 4, null, 28));
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.095, 0], [0.082, 0.04], [0.056, 0.075], [0.088, 0.11], [0, 0.11]
  ], 8, null, 30));
  const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.125, 0], [0.105, 0.04], [0.052, 0.12], [0.018, 0.17], [0, 0.22]
  ], 4, null, 28));
  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.064, 0], [0.082, 0.22], [0, 0.22]
  ], 4, null, 28);
  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.pierCenterX;

    const dado = makeMesh(`pier_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(px, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const shaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(px, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(shaft);

    const midBand = makeMesh(`pier_band_${tag}`, neckBandGeo, matTrim);
    midBand.position.set(px, L.dadoH + shaftH * 0.52, 0);
    animGroup.add(midBand);

    const capLo = makeMesh(`pier_cap_lower_${tag}`, capLowerGeo, matTrim);
    capLo.position.set(px, L.pierTopY - L.capH + L.capH * 0.275, 0);
    animGroup.add(capLo);

    const capHi = makeMesh(`pier_cap_upper_${tag}`, capUpperGeo, matStone);
    capHi.position.set(px, L.pierTopY - L.capH * 0.225, 0);
    animGroup.add(capHi);

    // Protruding ashlar stones on front (+Z) and back (-Z) for 4-view depth
    for (const [ai, ay, az] of [[1, 0.88, 1], [2, 1.56, -1], [3, 2.02, 1]]) {
      const ash = makeMesh(`pier_ashlar_${tag}_${ai}`, ashlarGeo, matTrim);
      ash.position.set(px, Math.min(ay, L.pierTopY - 0.32), az * (L.pierD * 0.5 + 0.008));
      animGroup.add(ash);
    }

    if (L.hasLanterns) {
      const lBase = markNamedPart(makeMesh(`pier_lantern_base_${tag}`, lanternBaseGeo, matIron));
      lBase.position.set(px, L.pierTopY - 0.012, 0);
      animGroup.add(lBase);

      const glassY = L.pierTopY + 0.095;
      const lGlass = makeMesh(`pier_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(px, glassY, 0);
      lGlass.rotation.y = Math.PI * 0.25;
      animGroup.add(lGlass);

      const lFlame = markNamedPart(makeMesh(`pier_lantern_flame_${tag}`, flameGeo, matFlame, false));
      lFlame.position.set(px, glassY + 0.11, 0);
      lFlame.scale.set(0.85, 1.35, 0.85);
      animGroup.add(lFlame);

      for (let ci = 0; ci < 4; ci++) {
        const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
        const pBot = [px + Math.cos(ang) * 0.068, glassY - 0.005, Math.sin(ang) * 0.068];
        const pTop = [px + Math.cos(ang) * 0.088, glassY + 0.228, Math.sin(ang) * 0.088];
        makeStrutBetween(`pier_lantern_bar_${tag}_${ci + 1}`, pBot, pTop, 0.011, matIron, {
          embed: 0.012, radialSeg: 6, parent: animGroup
        });
      }

      const lRoof = makeMesh(`pier_lantern_roof_${tag}`, lanternRoofGeo, matIron);
      lRoof.position.set(px, glassY + 0.215, 0);
      lRoof.rotation.y = Math.PI * 0.25;
      animGroup.add(lRoof);
    } else {
      const spire = markNamedPart(makeMesh(`pier_spire_${tag}`, spireGeo, matTrim));
      spire.position.set(px, L.pierTopY - 0.010, 0);
      spire.rotation.y = Math.PI * 0.25;
      animGroup.add(spire);
    }
  }
  dadoGeo.dispose(); shaftGeo.dispose(); neckBandGeo.dispose(); capLowerGeo.dispose();
  capUpperGeo.dispose(); ashlarGeo.dispose(); spireGeo.dispose();
  lanternBaseGeo.dispose(); lanternRoofGeo.dispose(); lanternGlassGeo.dispose(); flameGeo.dispose();

  // 3. Overhead Pointed Gothic Iron Arch & Heraldic Crest
  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateOpenW + 0.06, 0.055, 0.058, 0.008, 1, 2.8));
  const transom = markNamedPart(makeMesh('gate_arch_transom', transomGeo, matIron));
  transom.position.set(0, L.transomY, 0);
  animGroup.add(transom);
  transomGeo.dispose();

  const halfSpan = L.gateOpenW * 0.5 + 0.03;
  const scrollGeo = new THREE.TorusGeometry(0.085, 0.014, 6, 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const outerPts = [
      [sgn * halfSpan, L.transomY + 0.01, 0],
      [sgn * halfSpan * 0.72, L.transomY + (L.archPeakY - L.transomY) * 0.56, 0],
      [sgn * halfSpan * 0.34, L.transomY + (L.archPeakY - L.transomY) * 0.88, 0],
      [0, L.archPeakY, 0]
    ];
    const outerArch = markNamedPart(makeMesh(
      `gate_arch_outer_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube(outerPts, 0.024, 14, 6, { profile: 'rect', normalHint: [0, 0, 1] })),
      matIron
    ));
    animGroup.add(outerArch);

    const innerPts = [
      [sgn * (halfSpan - 0.04), L.transomY + 0.01, 0],
      [sgn * halfSpan * 0.62, L.transomY + (L.archPeakY - L.transomY) * 0.34, 0],
      [sgn * halfSpan * 0.28, L.transomY + (L.archPeakY - L.transomY) * 0.58, 0],
      [0, L.transomY + (L.archPeakY - L.transomY) * 0.68, 0]
    ];
    const innerArch = makeMesh(
      `gate_arch_inner_${tag}`,
      makeTaperedTube(innerPts, 0.016, 12, 6, { profile: 'rect', normalHint: [0, 0, 1] }),
      matIron
    );
    animGroup.add(innerArch);

    const scroll = makeMesh(`gate_arch_scroll_${tag}`, scrollGeo, matIron);
    scroll.position.set(sgn * 0.32, L.transomY + (L.archPeakY - L.transomY) * 0.42, 0);
    animGroup.add(scroll);
  }
  scrollGeo.dispose();

  // Gothic Crest Shield & Fleur-de-Lis Apex Finial
  const crestPts = [
    [-0.125, 0.135], [0.125, 0.135], [0.115, -0.02], [0, -0.155], [-0.115, -0.02]
  ];
  const crestFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.056, 0.010, {
    axis: 'z', cornerRadius: 0.012, bevelSegments: 1
  }));
  const crestMesh = markNamedPart(makeMesh('gate_arch_crest', crestFrameGeo, matBrass));
  crestMesh.position.set(0, L.transomY + (L.archPeakY - L.transomY) * 0.58, 0);
  animGroup.add(crestMesh);
  crestFrameGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gate_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#232832',
      primaryColor: '#D4A24C',
      accentColor: '#EEF2F8'
    });
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('gate_crest_decal_front', crestMesh, matCrestDecal, [0.175, 0.195], {
    face: '+z',
    surfaceOffset: 0.005,
    offsetUV: [0, 0.012],
    parent: animGroup
  });
  mountSurfaceDecal('gate_crest_decal_back', crestMesh, matCrestDecal, [0.175, 0.195], {
    face: '-z',
    surfaceOffset: 0.005,
    offsetUV: [0, 0.012],
    parent: animGroup
  });

  const apexFinialPts = [
    [0, 0.24], [0.055, 0.11], [0.024, 0.06], [0.072, 0.04], [0.036, 0.0],
    [-0.036, 0.0], [-0.072, 0.04], [-0.024, 0.06], [-0.055, 0.11]
  ];
  const apexFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apexFinialPts, 0.028, 0.006, {
    axis: 'z', cornerRadius: 0.006, bevelSegments: 1
  }));
  const apexFinial = markNamedPart(makeMesh('gate_apex_finial', apexFinialGeo, matBrass));
  apexFinial.position.set(0, L.archPeakY - 0.015, 0);
  animGroup.add(apexFinial);
  apexFinialGeo.dispose();

  // 4. Double-Leaf Hinged Wrought-Iron Gates (door_l_pivot & door_r_pivot)
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.052, 0.064, 0.008, 1, 2.8));
  const picketSpearPts = [
    [0, 0.165], [0.036, 0.075], [0.016, 0.045], [0.040, 0.028], [0.020, 0],
    [-0.020, 0], [-0.040, 0.028], [-0.016, 0.045], [-0.036, 0.075]
  ];
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(picketSpearPts, 0.022, 0.005, {
    axis: 'z', cornerRadius: 0.004, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const ringHandleGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 14);
  const leafScrollGeo = new THREE.TorusGeometry(0.056, 0.011, 6, 12);

  const leafOffsets = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn; // +1 for left leaf (-X -> 0), -1 for right leaf (+X -> 0)
    const hingeX = sgn * (L.gateOpenW * 0.5 - 0.032);

    // Mechanical pier-mounted hinge knuckles bridging pier into hinge stile
    for (const [hi, hy] of [[1, 0.36], [2, L.gateOuterTopY - 0.22]]) {
      const hb = makeMesh(`gate_hinge_${tag}_${hi}`, hingeBracketGeo, matBrass);
      hb.position.set(sgn * (L.gateOpenW * 0.5 - 0.006), hy, 0);
      animGroup.add(hb);
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, 0, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 110] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
    leafOffsets.push({ tag, node: doorOff });

    // Outer hinge stile & inner meeting stile
    const outerStileH = L.gateOuterTopY - L.gateBotY;
    const outerStile = markNamedPart(makeMesh(
      `gate_stile_outer_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.044, outerStileH, 0.044, 0.008, 1, 2.8)),
      matIron
    ));
    outerStile.position.set(0, L.gateBotY + outerStileH * 0.5, 0);
    doorOff.add(outerStile);

    const innerStileH = L.gateInnerTopY - L.gateBotY;
    const innerStile = makeMesh(
      `gate_stile_inner_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.042, innerStileH, 0.044, 0.008, 1, 2.8)),
      matIron
    );
    innerStile.position.set(dir * L.leafW, L.gateBotY + innerStileH * 0.5, 0);
    doorOff.add(innerStile);

    // Lower forged kickplate panel with recessed relief on front (+Z) and back (-Z)
    const kickW = L.leafW - 0.036;
    const kickPanel = makeMesh(
      `gate_kickplate_${tag}`,
      makeRecessedPanel(kickW, L.kickH, 0.038, 0.042, 0.012, 0.006, { upAxis: '+z' }),
      matIron
    );
    kickPanel.position.set(dir * L.leafW * 0.5, L.gateBotY + L.kickH * 0.5 + 0.015, 0);
    doorOff.add(kickPanel);

    for (const sz of [-1, 1]) {
      for (const rxFrac of [0.16, 0.84]) {
        const rv = makeMesh(`gate_kick_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${rxFrac > 0.5 ? 2 : 1}`, rivetGeo, matBrass);
        rv.position.set(dir * L.leafW * rxFrac, L.gateBotY + L.kickH * 0.5 + 0.015, sz * 0.022);
        doorOff.add(rv);
      }
    }

    // Horizontal bottom, mid-rail, and upper frieze rail
    const railMidY = L.gateBotY + L.kickH + 0.035;
    const railUpperY = L.gateOuterTopY - 0.18;
    for (const [ri, ry] of [[1, L.gateBotY + 0.020], [2, railMidY], [3, railUpperY]]) {
      const rail = makeMesh(
        `gate_rail_${tag}_${ri}`,
        bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.016, 0.042, 0.048, 0.007, 1, 2.8)),
        matIron
      );
      rail.position.set(dir * L.leafW * 0.5, ry, 0);
      doorOff.add(rail);
    }

    // Swept arched top bar rising from outer stile to inner meeting stile
    const topArcPts = [
      [0, L.gateOuterTopY, 0],
      [dir * L.leafW * 0.35, L.gateOuterTopY + (L.gateInnerTopY - L.gateOuterTopY) * 0.45, 0],
      [dir * L.leafW * 0.70, L.gateOuterTopY + (L.gateInnerTopY - L.gateOuterTopY) * 0.82, 0],
      [dir * L.leafW, L.gateInnerTopY, 0]
    ];
    const topArc = makeMesh(
      `gate_top_arc_${tag}`,
      bakeConvexEdgeHighlight(makeTaperedTube(topArcPts, 0.022, 10, 6, { profile: 'rect', normalHint: [0, 0, 1] })),
      matIron
    );
    doorOff.add(topArc);

    // Vertical wrought-iron pickets + gothic spearhead finials following top arch
    for (let pi = 0; pi < L.picketCount; pi++) {
      const frac = (pi + 1) / (L.picketCount + 1);
      const pxLocal = dir * L.leafW * frac;
      const topY = L.gateOuterTopY + (L.gateInnerTopY - L.gateOuterTopY) * Math.pow(frac, 0.82);
      const barH = topY - railMidY + 0.04;

      const picket = makeMesh(
        `gate_picket_${tag}_${pi + 1}`,
        makeRoundedBox(0.024, barH, 0.024, 0.005, 1, 2.8),
        matIron
      );
      picket.position.set(pxLocal, railMidY + barH * 0.5 - 0.01, 0);
      doorOff.add(picket);

      const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, matBrass);
      spear.position.set(pxLocal, topY + 0.006, 0);
      doorOff.add(spear);
    }

    // Upper frieze filigree scroll rings between rails
    for (const sFrac of [0.28, 0.72]) {
      const sc = makeMesh(`gate_frieze_scroll_${tag}_${sFrac > 0.5 ? 2 : 1}`, leafScrollGeo, matIron);
      sc.position.set(dir * L.leafW * sFrac, railUpperY + 0.088, 0);
      doorOff.add(sc);
    }

    // Forged lock plate & dual-sided ring handles near meeting stile
    const lockPlate = markNamedPart(makeMesh(
      `gate_lock_plate_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.18, 0.056, 0.008, 1, 2.8)),
      matBrass
    ));
    lockPlate.position.set(dir * (L.leafW - 0.055), 1.04, 0);
    doorOff.add(lockPlate);

    for (const sz of [-1, 1]) {
      const handle = makeMesh(`gate_ring_${tag}_${sz > 0 ? 'f' : 'b'}`, ringHandleGeo, matBrass);
      handle.position.set(dir * (L.leafW - 0.055), 0.99, sz * 0.036);
      doorOff.add(handle);
    }
  }
  hingeBracketGeo.dispose(); spearGeo.dispose(); rivetGeo.dispose();
  ringHandleGeo.dispose(); leafScrollGeo.dispose();

  // 5. Modular 2m Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

  addCollider({
    name: 'col_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pierCenterX, L.pierTopY * 0.5, 0],
    halfExtents: [L.pierW * 0.5, L.pierTopY * 0.5, L.pierD * 0.5 + 0.03],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.pierCenterX, L.pierTopY * 0.5, 0],
    halfExtents: [L.pierW * 0.5, L.pierTopY * 0.5, L.pierD * 0.5 + 0.03],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_arch_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.transomY + L.archPeakY) * 0.5, 0],
    halfExtents: [L.gateOpenW * 0.5, (L.archPeakY - L.transomY) * 0.5 + 0.04, 0.06],
    layer: 'architecture'
  });
  for (const lf of leafOffsets) {
    addAutoCollider(lf.node, {
      name: `col_gate_${lf.tag}`,
      type: 'box',
      parentNode: lf.node,
      layer: 'architecture'
    });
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