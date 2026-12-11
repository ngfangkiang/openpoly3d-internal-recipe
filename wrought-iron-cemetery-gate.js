// Asset: wrought_iron_cemetery_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m gothic wrought-iron cemetery double gate with stone piers, curved archway, and optional post lanterns.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid-Locked 2.000m | WebGL2 & WebGPU Safe

export const meta = {
  id: 'wrought_iron_cemetery_gate',
  name: 'Wrought Iron Cemetery Gate',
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
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'night_lantern'],
  sceneTags: ['cemetery', 'gothic', 'wrought_iron', 'gate', 'fence', 'modular', 'victorian', 'spooky'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular boundary fence mating anchor (-X)',
    snap_right: 'Right 2.0m modular boundary fence mating anchor (+X)',
    top_stack: 'Overhead iron archway apex for crest plaques or perched props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_slate',
      options: ['victorian_slate', 'mossy_crypt', 'weathered_obsidian']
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
      type: 'integer',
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
      label: 'Victorian Cemetery Gate',
      values: { colorway: 'victorian_slate', accentColor: '', wallHeight: 2.8, picketCount: 4, hasLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Mossy Crypt Gate',
      values: { colorway: 'mossy_crypt', accentColor: '', wallHeight: 2.4, picketCount: 3, hasLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Archway',
      values: { colorway: 'weathered_obsidian', accentColor: '', wallHeight: 3.2, picketCount: 5, hasLanterns: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Lantern Vigil',
      values: { colorway: 'victorian_slate', accentColor: '#FF9E2C', wallHeight: 2.8, picketCount: 5, hasLanterns: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Spectral Ruin Gate',
      values: { colorway: 'mossy_crypt', accentColor: '#00E5FF', wallHeight: 3.0, picketCount: 4, hasLanterns: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_fence_segment',
    'gothic_stone_tombstone',
    'cemetery_iron_streetlamp',
    'weathered_mausoleum_crypt'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_slate', 'mossy_crypt', 'weathered_obsidian'], 'victorian_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, hasLanterns, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    victorian_slate:    { stone: '#757D89', trim: '#535A66', iron: '#2E333B', brass: '#C49A4A', glass: '#B8DCEB', glow: '#FF9E2C' },
    mossy_crypt:        { stone: '#647267', trim: '#47544A', iron: '#2B3135', brass: '#A98A48', glass: '#A7E0D2', glow: '#4CE0B3' },
    weathered_obsidian: { stone: '#545963', trim: '#3B4049', iron: '#23272E', brass: '#D4A24C', glass: '#9FC5E8', glow: '#FF7A2F' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const pierW = 0.34;
  const pierD = 0.36;
  const pierH = wallHeight * 0.72;
  const plinthH = 0.30;
  const capH = 0.11;
  const pyrH = 0.07;
  const pierTopY = pierH + capH + pyrH;
  const openingW = wallW - pierW * 2;
  const hingeX = openingW * 0.5 - 0.035;
  const leafW = hingeX - 0.014;
  const leafBotY = 0.085;
  const leafOuterH = pierH - 0.28;
  const leafCenterH = pierH - 0.06;
  const archSpringY = pierH - 0.10;
  const archTopY = wallHeight;
  const thresholdH = 0.055;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    wallW, wallH: wallHeight, pierW, pierD, pierH, plinthH, capH, pyrH, pierTopY,
    openingW, hingeX, leafW, leafBotY, leafOuterH, leafCenterH,
    archSpringY, archTopY, thresholdH, picketCount, hasLanterns, smooth
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.65);
    }
  });

  // ---- Primary: Stone Gate Piers (2.000m flush mating on ±X, caps inset <= 0.996m) ----
  const pierCenterX = L.wallW * 0.5 - L.pierW * 0.5;
  const pierShaftGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.plinthH, L.pierD + 0.06, 0.014, 1, L.smooth));
  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, 0.085, L.pierD + 0.04, 0.010, 1, L.smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.006, L.capH, L.pierD + 0.08, 0.014, 1, L.smooth));
  const pyrGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.06, L.pyrH, L.pierD - 0.02, 0.012, { segments: 1, smoothness: L.smooth, taper: 0.72 }));
  const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.022, 0.007, 1, 2.5);

  const pierMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * pierCenterX;
    const insetX = sgn * (pierCenterX - 0.002);

    const shaft = markNamedPart(makeMesh(`stone_pier_${tag}`, pierShaftGeo, matStone));
    shaft.position.set(px, L.pierH * 0.5, 0);
    animGroup.add(shaft);
    pierMeshes[tag] = shaft;

    const plinth = makeMesh(`stone_plinth_${tag}`, plinthGeo, matTrim);
    plinth.position.set(insetX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const midBand = makeMesh(`stone_midband_${tag}`, midBandGeo, matTrim);
    midBand.position.set(insetX, L.pierH * 0.56, 0);
    animGroup.add(midBand);

    const cap = markNamedPart(makeMesh(`stone_cap_${tag}`, capGeo, matTrim));
    cap.position.set(insetX, L.pierH + L.capH * 0.5, 0);
    animGroup.add(cap);

    const pyr = makeMesh(`stone_cap_pyr_${tag}`, pyrGeo, matStone);
    pyr.position.set(px, L.pierH + L.capH + L.pyrH * 0.5, 0);
    animGroup.add(pyr);

    const stoneBlocks = [
      [px - sgn * 0.04, L.plinthH + 0.24, L.pierD * 0.5 + 0.006],
      [px + sgn * 0.03, L.pierH * 0.78, L.pierD * 0.5 + 0.006],
      [px + sgn * 0.03, L.plinthH + 0.32, -L.pierD * 0.5 - 0.006],
      [px - sgn * 0.04, L.pierH * 0.74, -L.pierD * 0.5 - 0.006]
    ];
    for (let bi = 0; bi < stoneBlocks.length; bi++) {
      const blk = makeMesh(`pier_ashlar_${tag}_${bi + 1}`, ashlarGeo, matTrim);
      blk.position.set(stoneBlocks[bi][0], stoneBlocks[bi][1], stoneBlocks[bi][2]);
      animGroup.add(blk);
    }

    // Twin forged hinge pintle brackets protruding toward center opening
    for (const [hi, hy] of [[1, 0.36], [2, L.pierH - 0.38]]) {
      const bracket = makeMesh(`hinge_bracket_${tag}_${hi}`, makeRoundedBox(0.065, 0.046, 0.046, 0.007, 1, 2.8), matIron);
      bracket.position.set(sgn * (L.openingW * 0.5 - 0.016), hy, 0);
      animGroup.add(bracket);

      const pin = makeMesh(`hinge_pin_${tag}_${hi}`, new THREE.CylinderGeometry(0.012, 0.012, 0.072, lodSeg(8, 6)), matBrass);
      pin.position.set(sgn * L.hingeX, hy, 0);
      animGroup.add(pin);
    }
  }
  pierShaftGeo.dispose(); plinthGeo.dispose(); midBandGeo.dispose();
  capGeo.dispose(); pyrGeo.dispose(); ashlarGeo.dispose();

  // Weather-worn stone threshold curb bridging piers (inset in Z vs piers -> zero coplanar Z-fighting)
  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + 0.03, L.thresholdH, L.pierD - 0.06, 0.010, 1, 2.6));
  const threshold = markNamedPart(makeMesh('stone_threshold_curb', thresholdGeo, matTrim));
  threshold.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(threshold);
  thresholdGeo.dispose();

  const stopPlate = makeMesh('gate_floor_stop', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.022, 0.08, 0.006, 1, 2.6)), matIron);
  stopPlate.position.set(0, L.thresholdH + 0.008, 0);
  animGroup.add(stopPlate);

  // Asymmetric stone estate plaque decal on left pier front
  const matPierPlaque = makeCanvasDecal('mat_pier_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2E35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C49A4A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ST. JUDE', w * 0.5, h * 0.36, w - 34);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillStyle = '#C49A4A';
    ctx2d.fillText('EST. 1884', w * 0.5, h * 0.68, w - 34);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35 });
  mountSurfaceDecal('pier_estate_plaque', pierMeshes.l, matPierPlaque, [0.22, 0.11], {
    face: '+z',
    offsetUV: [0, 0.06],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // ---- Secondary: Overhead Gothic Wrought-Iron Archway ----
  const archSpanHalf = L.openingW * 0.5 + 0.02;
  const archRise = L.archTopY - L.archSpringY;
  const outerArchPts = [];
  const innerArchPts = [];
  const archSamples = 14;
  for (let i = 0; i <= archSamples; i++) {
    const t = i / archSamples;
    const ang = Math.PI * (1 - t);
    const x = Math.cos(ang) * archSpanHalf;
    const yOuter = L.archSpringY + Math.sin(ang) * archRise;
    const yInner = L.archSpringY - 0.13 + Math.sin(ang) * (archRise - 0.03);
    outerArchPts.push([x, yOuter, 0]);
    innerArchPts.push([x, yInner, 0]);
  }

  const outerArchGeo = makeTaperedTube(outerArchPts, 0.022, { tubularSeg: lodSeg(20, 12), radialSeg: 6, profile: 'rect', normalHint: [0, 0, 1] });
  const outerArch = markNamedPart(makeMesh('iron_arch_outer', outerArchGeo, matIron));
  animGroup.add(outerArch);
  outerArchGeo.dispose();

  const innerArchGeo = makeTaperedTube(innerArchPts, 0.017, { tubularSeg: lodSeg(20, 12), radialSeg: 6, profile: 'rect', normalHint: [0, 0, 1] });
  const innerArch = markNamedPart(makeMesh('iron_arch_inner', innerArchGeo, matIron));
  animGroup.add(innerArch);
  innerArchGeo.dispose();

  // Radial wrought-iron scroll rings nestled inside the twin arch ribs
  const rArchRing = 0.056;
  const archRingGeo = new THREE.TorusGeometry(rArchRing, 0.009, 6, lodSeg(14, 10));
  for (let ri = 1; ri <= 5; ri++) {
    const t = ri / 6;
    const ang = Math.PI * (1 - t);
    const rx = Math.cos(ang) * archSpanHalf;
    const ry = (L.archSpringY - 0.065) + Math.sin(ang) * (archRise - 0.015);
    const ring = makeMesh(`arch_scroll_ring_${ri}`, archRingGeo, matIron);
    ring.position.set(rx, ry, 0);
    animGroup.add(ring);
  }
  archRingGeo.dispose();

  // Gothic fleur-de-lis crest finial at archway apex
  const crestPts = [
    [0.0, 0.24], [0.042, 0.14], [0.022, 0.10], [0.072, 0.11], [0.082, 0.06],
    [0.036, 0.02], [0.044, -0.04], [-0.044, -0.04], [-0.036, 0.02],
    [-0.082, 0.06], [-0.072, 0.11], [-0.022, 0.10], [-0.042, 0.14]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.026, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  const archCrest = markNamedPart(makeMesh('arch_apex_finial', crestGeo, matBrass));
  archCrest.position.set(0, L.archTopY + 0.02, 0);
  animGroup.add(archCrest);
  crestGeo.dispose();

  // ---- Secondary/Structure: Pier Top Lanterns OR Gothic Urn Finials ----
  if (L.hasLanterns) {
    const lantBaseGeo = makeLatheProfile([
      [0, 0], [0.072, 0], [0.078, 0.022], [0.042, 0.052], [0.056, 0.082], [0, 0.082]
    ], lodSeg(12, 8));
    const lantRoofGeo = makeLatheProfile([
      [0, 0], [0.115, 0], [0.095, 0.036], [0.042, 0.095], [0.016, 0.135], [0.022, 0.155], [0, 0.215]
    ], lodSeg(8, 6));
    const glassGeo = new THREE.CylinderGeometry(0.076, 0.056, 0.18, 6);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const lx = sgn * pierCenterX;
      const ly = L.pierTopY - 0.008;

      const lBase = markNamedPart(makeMesh(`lantern_base_${tag}`, lantBaseGeo, matIron));
      lBase.position.set(lx, ly, 0);
      animGroup.add(lBase);

      const glassY = ly + 0.082 + 0.09;
      const lGlass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      lGlass.position.set(lx, glassY, 0);
      animGroup.add(lGlass);

      const lFlame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matGlow, false));
      lFlame.position.set(lx, glassY - 0.01, 0);
      lFlame.scale.set(0.85, 1.35, 0.85);
      animGroup.add(lFlame);

      const lRoof = markNamedPart(makeMesh(`lantern_roof_${tag}`, lantRoofGeo, matIron));
      lRoof.position.set(lx, ly + 0.082 + 0.175, 0);
      animGroup.add(lRoof);

      for (let mi = 0; mi < 4; mi++) {
        const ma = (mi + 0.5) * Math.PI * 0.5;
        const pBot = [lx + Math.cos(ma) * 0.056, ly + 0.075, Math.sin(ma) * 0.056];
        const pTop = [lx + Math.cos(ma) * 0.084, ly + 0.268, Math.sin(ma) * 0.084];
        makeStrutBetween(`lantern_mullion_${tag}_${mi + 1}`, pBot, pTop, 0.0075, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });
      }
    }
    lantBaseGeo.dispose(); lantRoofGeo.dispose(); glassGeo.dispose(); flameGeo.dispose();
  } else {
    const urnGeo = makeLatheProfile([
      [0, 0], [0.078, 0], [0.068, 0.032], [0.036, 0.064], [0.072, 0.125],
      [0.066, 0.185], [0.032, 0.225], [0.016, 0.275], [0, 0.315]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const urn = markNamedPart(makeMesh(`pier_urn_finial_${tag}`, urnGeo, matTrim));
      urn.position.set(sgn * pierCenterX, L.pierTopY - 0.008, 0);
      animGroup.add(urn);
    }
    urnGeo.dispose();
  }

  // ---- Primary Articulated Rig: Twin Hinged Wrought-Iron Gate Leaves ----
  const spearPts = [
    [0.0, 0.125], [0.026, 0.045], [0.014, 0.022], [0.030, 0.006],
    [0.014, -0.018], [-0.014, -0.018], [-0.030, 0.006], [-0.014, 0.022], [-0.026, 0.045]
  ];
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.016, 0.003, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }));
  const rHandleRing = 0.042;
  const handleRingGeo = new THREE.TorusGeometry(rHandleRing, 0.008, 6, 12);
  const rivetGeo = new THREE.SphereGeometry(0.009, 6, 5);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn; // Left leaf (-1) extends +X; Right leaf (+1) extends -X
    const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.hingeX, 0, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn < 0 ? [-105, 0] : [0, 105] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;
    const leafOff = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });

    const leafTopAtU = (u) => L.leafOuterH + (L.leafCenterH - L.leafOuterH) * Math.pow(u, 1.35);

    // Outer hinge stile & inner center meeting stile
    const outerStile = markNamedPart(makeMesh(`gate_outer_stile_${tag}`, makeRoundedBox(0.034, L.leafOuterH - L.leafBotY, 0.032, 0.006, 1, 2.8), matIron));
    outerStile.position.set(dir * 0.017, (L.leafBotY + L.leafOuterH) * 0.5, 0);
    leafOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_inner_stile_${tag}`, makeRoundedBox(0.034, L.leafCenterH - L.leafBotY, 0.032, 0.006, 1, 2.8), matIron));
    innerStile.position.set(dir * (L.leafW - 0.017), (L.leafBotY + L.leafCenterH) * 0.5, 0);
    leafOff.add(innerStile);

    // Bottom solid riveted kickplate & horizontal cross-rails (0.028m Z depth > 0.018m pickets -> zero Z-fighting)
    const kickH = 0.26;
    const kickPlate = markNamedPart(makeMesh(`gate_kickplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.036, kickH, 0.020, 0.005, 1, 2.8)), matIron));
    kickPlate.position.set(dir * L.leafW * 0.5, L.leafBotY + kickH * 0.5 + 0.016, 0);
    leafOff.add(kickPlate);

    const railHeights = [L.leafBotY + 0.016, L.leafBotY + kickH + 0.024, L.leafOuterH * 0.66];
    for (let rIdx = 0; rIdx < railHeights.length; rIdx++) {
      const rail = makeMesh(`gate_rail_${tag}_${rIdx + 1}`, makeRoundedBox(L.leafW - 0.012, 0.028, 0.028, 0.005, 1, 2.8), matIron);
      rail.position.set(dir * L.leafW * 0.5, railHeights[rIdx], 0);
      leafOff.add(rail);
    }

    // Swooping curved top rail following gothic leaf arch
    const topRailPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      topRailPts.push([dir * (0.012 + u * (L.leafW - 0.024)), leafTopAtU(u), 0]);
    }
    const topRailGeo = makeTaperedTube(topRailPts, 0.016, { tubularSeg: 12, radialSeg: 6, profile: 'rect', normalHint: [0, 0, 1] });
    const topRail = markNamedPart(makeMesh(`gate_top_rail_${tag}`, topRailGeo, matIron));
    leafOff.add(topRail);
    topRailGeo.dispose();

    // Vertical wrought-iron pickets + gothic spearhead finials (controlled by picketCount)
    for (let pi = 0; pi < L.picketCount; pi++) {
      const u = (pi + 1) / (L.picketCount + 1);
      const px = dir * (0.032 + u * (L.leafW - 0.064));
      const topY = leafTopAtU(u);
      const pBot = L.leafBotY + kickH + 0.016;
      const pH = topY - pBot + 0.075;
      const picket = makeMesh(`gate_picket_${tag}_${pi + 1}`, makeRoundedBox(0.016, pH, 0.018, 0.004, 1, 2.8), matIron);
      picket.position.set(px, pBot + pH * 0.5, 0);
      leafOff.add(picket);

      const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, matBrass);
      spear.position.set(px, topY + 0.092, 0);
      leafOff.add(spear);
    }

    // Decorative S-scroll wrought-iron filigree inside the upper bay
    const midY = L.leafOuterH * 0.66;
    const scrollPts = [];
    for (let si = 0; si <= 10; si++) {
      const t = si / 10;
      const sx = dir * (0.08 + t * (L.leafW - 0.16));
      const sy = midY + 0.11 + Math.sin(t * Math.PI * 2) * 0.068 + t * 0.06;
      scrollPts.push([sx, sy, 0]);
    }
    const scrollGeo = makeTaperedTube(scrollPts, 0.0085, { tubularSeg: 14, radialSeg: 6, profile: 'round' });
    const scroll = makeMesh(`gate_scroll_${tag}`, scrollGeo, matIron);
    leafOff.add(scroll);
    scrollGeo.dispose();

    // Forged brass rivets on kickplate (front + back) & double-sided ring pull handles
    for (const sz of [-1, 1]) {
      for (const rxFrac of [0.22, 0.50, 0.78]) {
        const rv = makeMesh(`gate_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${Math.round(rxFrac * 10)}`, rivetGeo, matBrass);
        rv.position.set(dir * L.leafW * rxFrac, L.leafBotY + kickH * 0.5 + 0.016, sz * 0.012);
        leafOff.add(rv);
      }

      const handlePlate = makeMesh(`gate_handle_plate_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.048, 0.13, 0.014, 0.004, 1, 2.8), matBrass);
      handlePlate.position.set(dir * (L.leafW - 0.062), 0.98, sz * 0.020);
      leafOff.add(handlePlate);

      const handleRing = makeMesh(`gate_handle_ring_${tag}_${sz > 0 ? 'f' : 'b'}`, handleRingGeo, matIron);
      handleRing.position.set(dir * (L.leafW - 0.062), 0.94, sz * 0.032);
      leafOff.add(handleRing);
    }

    // Asymmetric weathered iron padlock on the right leaf meeting stile
    if (sgn > 0) {
      const lockBody = markNamedPart(makeMesh('gate_padlock_body', bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.056, 0.028, 0.007, 1, 2.6)), matBrass));
      lockBody.position.set(dir * (L.leafW - 0.016), 0.84, 0.026);
      leafOff.add(lockBody);
    }
  }
  spearGeo.dispose(); handleRingGeo.dispose(); rivetGeo.dispose();

  // ---- Standard Modular 2.0m Sockets & Analytical Colliders ----
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.archTopY + 0.26, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider([pierMeshes.l], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([pierMeshes.r], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([outerArch, innerArch], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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