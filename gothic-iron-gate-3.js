// Asset: gothic_iron_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular Gothic wrought-iron double gate with 3-tier stone piers, pointed overhead arch, and optional pillar lanterns.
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
  affordances: [
    'modular_2m_snap',
    'openable_gate',
    'boundary_barrier',
    'night_lantern',
    'customizable_colorway'
  ],
  sceneTags: ['gothic', 'iron', 'gate', 'fence', 'modular', 'victorian', 'manor', 'arch', 'boundary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular boundary fence snap connector at x = -1.0m',
    snap_right: 'Right 2.0m modular boundary fence snap connector at x = +1.0m',
    lantern_top_l: 'Left stone pier cap mount for lanterns, gargoyles, or finials',
    lantern_top_r: 'Right stone pier cap mount for lanterns, gargoyles, or finials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_manor',
      options: ['obsidian_manor', 'verdigris_crypt', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.2,
      max: 3.0,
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
      label: 'Obsidian Manor Gate',
      values: {
        colorway: 'obsidian_manor',
        accentColor: '',
        wallHeight: 2.6,
        picketCount: 4,
        hasLanterns: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Bare Crypt Gate',
      values: {
        colorway: 'obsidian_manor',
        accentColor: '',
        wallHeight: 2.2,
        picketCount: 3,
        hasLanterns: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Cathedral Gate Open',
      values: {
        colorway: 'gilded_cathedral',
        accentColor: '',
        wallHeight: 3.0,
        picketCount: 5,
        hasLanterns: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Spectral Crypt Night',
      values: {
        colorway: 'verdigris_crypt',
        accentColor: '#00E5FF',
        wallHeight: 2.8,
        picketCount: 4,
        hasLanterns: true,
        openAmount: 0.35,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Verdigris Estate Entry',
      values: {
        colorway: 'verdigris_crypt',
        accentColor: '#FF9E2C',
        wallHeight: 2.4,
        picketCount: 5,
        hasLanterns: false,
        openAmount: 0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'gothic_iron_fence_panel',
    'gothic_stone_pillar_post',
    'gothic_wall_lantern',
    'gothic_manor_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_manor', 'verdigris_crypt', 'gilded_cathedral'], 'obsidian_manor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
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
    obsidian_manor:   { stone: '#68707C', trim: '#4B525E', iron: '#2D333C', brass: '#C99A48', glass: '#A7D8F0', flame: '#FF9E2C' },
    verdigris_crypt:  { stone: '#5F6C68', trim: '#434E4B', iron: '#2A3A38', brass: '#7FA896', glass: '#9CE3D8', flame: '#00E5FF' },
    gilded_cathedral: { stone: '#8B857C', trim: '#666057', iron: '#2B2E36', brass: '#DFB04A', glass: '#F6E2B3', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_manor;
  const flameHex = resolveHex(accentColor, pal.flame);

  const totalW = 2.0;
  const pierW = 0.34;
  const pierD = 0.36;
  const pierCenterX = totalW * 0.5 - pierW * 0.5;
  const gateClearW = totalW - pierW * 2;
  const gateHalfW = gateClearW * 0.5;
  const plinthH = 0.44;
  const capH = 0.14;
  const neckH = 0.09;
  const shaftH = wallHeight - plinthH - neckH - capH;
  const capTopY = wallHeight;
  const thresholdH = 0.065;
  const gateBaseY = thresholdH + 0.025;
  const hingeInsetX = 0.026;
  const leafSpanW = gateHalfW - hingeInsetX - 0.012;
  const leafSideH = wallHeight - 0.54;
  const leafPeakH = wallHeight - 0.14;
  const archSpringY = wallHeight - 0.14;
  const archApexY = wallHeight + 0.46;

  const L = strictLayout({
    totalW,
    wallH: wallHeight,
    pierW,
    pierD,
    pierCenterX,
    gateClearW,
    gateHalfW,
    plinthH,
    shaftH,
    neckH,
    capH,
    capTopY,
    thresholdH,
    gateBaseY,
    hingeInsetX,
    leafSpanW,
    leafSideH,
    leafPeakH,
    archSpringY,
    archApexY,
    picketCount,
    rBar: 0.014,
    rStile: 0.022,
    rArch: 0.024,
    rScroll: 0.011
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    aoYRange: [0, L.wallH]
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    aoYRange: [0, L.wallH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_manor;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_flame) {
      matByName.mat_gate_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gate_flame, fHex, 0.28);
      setNightEmissive(matByName.mat_gate_flame, fHex, 1.55);
    }
  });

  // 1. Stone Threshold Curb & Center Stop
  const curbGeo = makeRoundedBox(L.gateClearW - 0.008, L.thresholdH, L.pierD - 0.04, 0.012, { segments: 1, smoothness: smoothVal });
  const curbMesh = markNamedPart(makeMesh('gate_threshold_curb', curbGeo, matStoneTrim));
  curbMesh.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.036, 0.064, 0.008, 1, 2.8));
  const centerStop = makeMesh('gate_center_stop', stopGeo, matIron);
  centerStop.position.set(0, L.thresholdH + 0.014, 0);
  animGroup.add(centerStop);
  stopGeo.dispose();

  // 2. Twin 3-Tier Gothic Stone Piers (strictly locked to x in [-1.000, +1.000])
  const plinthGeo = makeRoundedBox(L.pierW, L.plinthH, L.pierD + 0.036, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.pierW - 0.016, L.shaftH, L.pierD, 0.012, { segments: 1, smoothness: smoothVal });
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.010, L.neckH, L.pierD + 0.028, 0.010, { segments: 1, smoothness: smoothVal }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.006, L.capH, L.pierD + 0.056, 0.016, { segments: 1, smoothness: smoothVal }));
  const nicheFrontGeo = makeRecessedPanel(L.pierW * 0.62, L.shaftH * 0.72, 0.044, 0.034, 0.024, 0.008, { upAxis: '+z' });
  const nicheBackGeo = makeRecessedPanel(L.pierW * 0.62, L.shaftH * 0.72, 0.044, 0.034, 0.024, 0.008, { upAxis: '-z' });
  const ashlarGeo = makeRoundedBox(0.11, 0.075, 0.022, 0.007, 1, 2.4);
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.052, 0.068, 0.008, 1, 2.8));
  const pintleGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.078, lodSeg(8, 6));
  const pyramidGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0.0, 0.0],
    [0.145, 0.0],
    [0.135, 0.028],
    [0.088, 0.075],
    [0.044, 0.145],
    [0.024, 0.185],
    [0.0, 0.215]
  ], 4)));

  const pierGroups = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.pierCenterX;
    const pGrp = makeGroup(`pier_group_${tag}`);
    animGroup.add(pGrp);
    pierGroups[tag] = pGrp;

    const plinth = markNamedPart(makeMesh(`pillar_plinth_${tag}`, plinthGeo, matStoneTrim));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGrp.add(plinth);

    const shaftY = L.plinthH + L.shaftH * 0.5;
    const shaft = markNamedPart(makeMesh(`pillar_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(px, shaftY, 0);
    pGrp.add(shaft);

    const neck = makeMesh(`pillar_neck_${tag}`, neckGeo, matStoneTrim);
    neck.position.set(px, L.plinthH + L.shaftH + L.neckH * 0.5, 0);
    pGrp.add(neck);

    const cap = markNamedPart(makeMesh(`pillar_cap_${tag}`, capGeo, matStoneTrim));
    cap.position.set(px, L.wallH - L.capH * 0.5, 0);
    pGrp.add(cap);

    const nicheF = makeMesh(`pillar_niche_f_${tag}`, nicheFrontGeo, matStoneTrim);
    nicheF.position.set(px, shaftY, L.pierD * 0.5 + 0.008);
    pGrp.add(nicheF);

    const nicheB = makeMesh(`pillar_niche_b_${tag}`, nicheBackGeo, matStoneTrim);
    nicheB.position.set(px, shaftY, -(L.pierD * 0.5 + 0.008));
    pGrp.add(nicheB);

    const ashlarSpecs = [
      [px - sgn * 0.075, L.plinthH + 0.24, L.pierD * 0.5 + 0.006],
      [px + sgn * 0.068, L.plinthH + L.shaftH - 0.22, -(L.pierD * 0.5 + 0.006)]
    ];
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
      const ash = makeMesh(`pillar_ashlar_${tag}_${ai + 1}`, ashlarGeo, matStoneTrim);
      ash.position.set(ashlarSpecs[ai][0], ashlarSpecs[ai][1], ashlarSpecs[ai][2]);
      pGrp.add(ash);
    }

    const innerFaceX = sgn * L.gateHalfW;
    const hingeX = sgn * (L.gateHalfW - L.hingeInsetX);
    for (const [hi, hy] of [['bot', L.gateBaseY + 0.24], ['top', L.gateBaseY + L.leafSideH - 0.22]]) {
      const brk = makeMesh(`hinge_bracket_${tag}_${hi}`, hingeBracketGeo, matIron);
      brk.position.set(innerFaceX - sgn * 0.008, hy, 0);
      pGrp.add(brk);

      const pin = makeMesh(`hinge_pintle_${tag}_${hi}`, pintleGeo, matBrass);
      pin.position.set(hingeX, hy, 0);
      pGrp.add(pin);
    }

    if (!hasLanterns) {
      const pyr = markNamedPart(makeMesh(`pillar_finial_${tag}`, pyramidGeo, matStoneTrim));
      pyr.position.set(px, L.capTopY - 0.006, 0);
      pyr.rotation.y = Math.PI * 0.25;
      pGrp.add(pyr);
    } else {
      const lBaseY = L.capTopY;
      const lFootSpread = 0.078;
      const lDeckY = lBaseY + 0.085;
      for (const lx of [-1, 1]) {
        for (const lz of [-1, 1]) {
          makeStrutBetween(
            `lantern_leg_${tag}_${lx > 0 ? 'a' : 'b'}_${lz > 0 ? 'f' : 'r'}`,
            [px + lx * lFootSpread, lBaseY - 0.012, lz * lFootSpread],
            [px + lx * 0.056, lDeckY + 0.008, lz * 0.056],
            0.011, matIron, { parent: pGrp }
          );
        }
      }
      const lDeck = makeMesh(`lantern_deck_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.156, 0.028, 0.156, 0.006, 1, 2.8)), matIron);
      lDeck.position.set(px, lDeckY, 0);
      pGrp.add(lDeck);

      const cageH = 0.21;
      const cageTopY = lDeckY + 0.014 + cageH;
      const glassBox = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.118, cageH - 0.016, 0.118, 0.012, 1, 2.4), matGlass, false);
      glassBox.position.set(px, lDeckY + 0.014 + cageH * 0.5, 0);
      pGrp.add(glassBox);

      const flameCore = makeMesh(`lantern_flame_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0))), matFlame, false);
      flameCore.scale.set(0.85, 1.35, 0.85);
      flameCore.position.set(px, lDeckY + 0.014 + cageH * 0.48, 0);
      pGrp.add(flameCore);

      for (const lx of [-1, 1]) {
        for (const lz of [-1, 1]) {
          makeStrutBetween(
            `lantern_post_${tag}_${lx > 0 ? 'a' : 'b'}_${lz > 0 ? 'f' : 'r'}`,
            [px + lx * 0.062, lDeckY, lz * 0.062],
            [px + lx * 0.072, cageTopY + 0.012, lz * 0.072],
            0.009, matIron, { parent: pGrp }
          );
        }
      }

      const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.0, 0.0],
        [0.125, 0.0],
        [0.108, 0.032],
        [0.068, 0.088],
        [0.032, 0.135],
        [0.016, 0.175],
        [0.024, 0.195],
        [0.0, 0.245]
      ], 4));
      const hood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron));
      hood.position.set(px, cageTopY - 0.008, 0);
      hood.rotation.y = Math.PI * 0.25;
      pGrp.add(hood);
      hoodGeo.dispose();
    }
  }
  plinthGeo.dispose(); shaftGeo.dispose(); neckGeo.dispose(); capGeo.dispose();
  nicheFrontGeo.dispose(); nicheBackGeo.dispose(); ashlarGeo.dispose();
  hingeBracketGeo.dispose(); pintleGeo.dispose(); pyramidGeo.dispose();

  // 3. Overhead Pointed Gothic Iron Archway & Crest Medallion
  const archGroup = makeGroup('gate_overhead_arch_group');
  animGroup.add(archGroup);

  const buildArchCurve = (riseY, spanInset = 0) => {
    const xEnd = L.gateHalfW + 0.03 - spanInset;
    return [
      [-xEnd, L.archSpringY, 0],
      [-xEnd * 0.72, L.archSpringY + riseY * 0.44, 0],
      [-xEnd * 0.36, L.archSpringY + riseY * 0.80, 0],
      [0, L.archSpringY + riseY, 0],
      [xEnd * 0.36, L.archSpringY + riseY * 0.80, 0],
      [xEnd * 0.72, L.archSpringY + riseY * 0.44, 0],
      [xEnd, L.archSpringY, 0]
    ];
  };

  const outerArchPts = buildArchCurve(L.archApexY - L.archSpringY, 0);
  const innerArchPts = buildArchCurve((L.archApexY - L.archSpringY) - 0.16, 0.01);
  const outerArchGeo = makeTaperedTube(outerArchPts, L.rArch, lodSeg(24, 16), lodSeg(8, 6), { profile: 'rect', aspect: 1.25, capEnds: true });
  const outerArch = markNamedPart(makeMesh('gate_arch_outer', outerArchGeo, matIron));
  archGroup.add(outerArch);
  outerArchGeo.dispose();

  const innerArchGeo = makeTaperedTube(innerArchPts, L.rArch * 0.72, lodSeg(22, 14), lodSeg(8, 6), { profile: 'rect', aspect: 1.2, capEnds: true });
  const innerArch = markNamedPart(makeMesh('gate_arch_inner', innerArchGeo, matIron));
  archGroup.add(innerArch);
  innerArchGeo.dispose();

  for (const frac of [-0.72, -0.36, 0, 0.36, 0.72]) {
    const absF = Math.abs(frac);
    const xPos = frac * (L.gateHalfW + 0.02);
    const yOut = L.archSpringY + (L.archApexY - L.archSpringY) * (1 - absF * absF * 0.82);
    const yIn = L.archSpringY + (L.archApexY - L.archSpringY - 0.16) * (1 - absF * absF * 0.82);
    makeStrutBetween(
      `arch_web_strut_${Math.round((frac + 1) * 10)}`,
      [xPos, yIn - 0.01, 0],
      [xPos, yOut + 0.01, 0],
      0.011, matIron, { parent: archGroup }
    );
  }

  const crestFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.0, 0.28],
    [0.036, 0.16],
    [0.020, 0.13],
    [0.068, 0.095],
    [0.046, 0.055],
    [0.022, 0.045],
    [0.026, -0.02],
    [-0.026, -0.02],
    [-0.022, 0.045],
    [-0.046, 0.055],
    [-0.068, 0.095],
    [-0.020, 0.13],
    [-0.036, 0.16]
  ], 0.032, 0.006, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  const crestFinial = markNamedPart(makeMesh('gate_arch_crest_finial', crestFinialGeo, matBrass));
  crestFinial.position.set(0, L.archApexY - 0.01, 0);
  archGroup.add(crestFinial);
  crestFinialGeo.dispose();

  const medRadius = 0.105;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.0, -0.024],
    [medRadius * 0.92, -0.024],
    [medRadius, -0.012],
    [medRadius, 0.012],
    [medRadius * 0.92, 0.024],
    [0.0, 0.024]
  ], lodSeg(18, 12)));
  medGeo.rotateX(Math.PI * 0.5);
  const archMedallion = markNamedPart(makeMesh('gate_arch_medallion', medGeo, matIron));
  archMedallion.position.set(0, L.archApexY - 0.085, 0);
  archGroup.add(archMedallion);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#252A33',
      primaryColor: '#D4A24C',
      accentColor: '#E8D2A0',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('gate_medallion_crest_f', archMedallion, matCrestDecal, [medRadius * 1.65, medRadius * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: archGroup
  });
  mountSurfaceDecal('gate_medallion_crest_b', archMedallion, matCrestDecal, [medRadius * 1.65, medRadius * 1.65], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: archGroup
  });

  // 4. Double Swinging Gothic Iron Gate Leaves (Zeroed Rest Pose + Offset Preview)
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.0, 0.145],
    [0.028, 0.068],
    [0.016, 0.048],
    [0.036, 0.028],
    [0.014, 0.012],
    [0.014, -0.018],
    [-0.014, -0.018],
    [-0.014, 0.012],
    [-0.036, 0.028],
    [-0.016, 0.048],
    [-0.028, 0.068]
  ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.010, 6, 5);
  const ringGeo = new THREE.TorusGeometry(0.046, 0.010, 7, 14);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028, 0.085],
    [0.028, 0.085],
    [0.022, -0.075],
    [0.0, -0.105],
    [-0.022, -0.075]
  ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));

  const doorOffsets = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dirX = -sgn;
    const hingeX = sgn * (L.gateHalfW - L.hingeInsetX);
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn < 0 ? [-105, 0] : [0, 105];
    const previewYaw = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.gateBaseY, 0], {
      role: 'gate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewYaw, 0] });
    doorOffsets[tag] = doorOff;

    const evalTopRailY = (u) => L.leafSideH + (L.leafPeakH - L.leafSideH) * Math.pow(u, 0.78);

    // Outer hinge stile & inner meeting stile
    const outerStile = markNamedPart(makeMesh(`gate_stile_outer_${tag}`, makeRoundedBox(L.rStile * 2, L.leafSideH, L.rStile * 2.1, 0.006, 1, 2.8), matIron));
    outerStile.position.set(0, L.leafSideH * 0.5, 0);
    doorOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_stile_inner_${tag}`, makeRoundedBox(L.rStile * 2, L.leafPeakH, L.rStile * 2.1, 0.006, 1, 2.8), matIron));
    innerStile.position.set(dirX * L.leafSpanW, L.leafPeakH * 0.5, 0);
    doorOff.add(innerStile);

    // Bottom rail, lock rail, and gothic kick plate
    const kickH = 0.42;
    const midRailY = 0.96;
    const botRail = makeMesh(`gate_rail_bot_${tag}`, makeRoundedBox(L.leafSpanW, 0.044, 0.036, 0.006, 1, 2.8), matIron);
    botRail.position.set(dirX * L.leafSpanW * 0.5, 0.022, 0);
    doorOff.add(botRail);

    const kickTopRail = makeMesh(`gate_rail_kick_${tag}`, makeRoundedBox(L.leafSpanW, 0.038, 0.036, 0.006, 1, 2.8), matIron);
    kickTopRail.position.set(dirX * L.leafSpanW * 0.5, kickH, 0);
    doorOff.add(kickTopRail);

    const kickPanel = makeMesh(`gate_kick_panel_${tag}`, makeRoundedBox(L.leafSpanW - 0.02, kickH - 0.03, 0.022, 0.004, 1, 2.6), matIron);
    kickPanel.position.set(dirX * L.leafSpanW * 0.5, kickH * 0.5, 0);
    doorOff.add(kickPanel);

    for (const rz of [-1, 1]) {
      for (const ru of [0.22, 0.50, 0.78]) {
        const riv = makeMesh(`gate_kick_rivet_${tag}_${rz > 0 ? 'f' : 'b'}_${Math.round(ru * 10)}`, rivetGeo, matBrass);
        riv.position.set(dirX * L.leafSpanW * ru, kickH * 0.5, rz * 0.015);
        doorOff.add(riv);
      }
    }

    const midRail = makeMesh(`gate_rail_mid_${tag}`, makeRoundedBox(L.leafSpanW, 0.040, 0.038, 0.006, 1, 2.8), matIron);
    midRail.position.set(dirX * L.leafSpanW * 0.5, midRailY, 0);
    doorOff.add(midRail);

    // Curved Gothic arch top rail
    const topCurvePts = [];
    for (let si = 0; si <= 6; si++) {
      const u = si / 6;
      topCurvePts.push([dirX * L.leafSpanW * u, evalTopRailY(u), 0]);
    }
    const topRailGeo = makeTaperedTube(topCurvePts, 0.020, lodSeg(14, 10), lodSeg(8, 6), { profile: 'rect', aspect: 1.15, capEnds: true });
    const topRail = markNamedPart(makeMesh(`gate_rail_top_${tag}`, topRailGeo, matIron));
    doorOff.add(topRail);
    topRailGeo.dispose();

    // Parametric vertical wrought-iron pickets + gothic spearhead finials
    for (let pi = 1; pi <= L.picketCount; pi++) {
      const u = pi / (L.picketCount + 1);
      const bx = dirX * L.leafSpanW * u;
      const topY = evalTopRailY(u);
      const barH = topY - kickH;

      const bar = makeMesh(`gate_picket_${tag}_${pi}`, new THREE.CylinderGeometry(L.rBar, L.rBar, barH + 0.04, lodSeg(8, 6)), matIron);
      bar.position.set(bx, kickH + barH * 0.5, 0);
      doorOff.add(bar);

      const spear = makeMesh(`gate_spear_${tag}_${pi}`, spearGeo, pi === L.picketCount ? matBrass : matIron);
      spear.position.set(bx, topY + 0.012, 0);
      doorOff.add(spear);
    }

    // Inner meeting-stile spearhead crown
    const peakSpear = makeMesh(`gate_peak_spear_${tag}`, spearGeo, matBrass);
    peakSpear.scale.set(1.18, 1.22, 1.15);
    peakSpear.position.set(dirX * L.leafSpanW, L.leafPeakH + 0.015, 0);
    doorOff.add(peakSpear);

    // Gothic S-scroll filigree in upper bay
    const scrollPts = [
      [dirX * L.leafSpanW * 0.14, midRailY + 0.08, 0],
      [dirX * L.leafSpanW * 0.34, midRailY + 0.30, 0],
      [dirX * L.leafSpanW * 0.52, midRailY + 0.18, 0],
      [dirX * L.leafSpanW * 0.72, midRailY + 0.44, 0],
      [dirX * L.leafSpanW * 0.88, evalTopRailY(0.86) - 0.14, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, L.rScroll, lodSeg(16, 10), lodSeg(6, 5), { profile: 'round', capEnds: true });
    const scrollMesh = makeMesh(`gate_scroll_${tag}`, scrollGeo, matBrass);
    doorOff.add(scrollMesh);
    scrollGeo.dispose();

    // Escutcheon lock plate & brass pull rings (front & back for 360-deg detail)
    const lockX = dirX * (L.leafSpanW - 0.055);
    for (const rz of [-1, 1]) {
      const fTag = rz > 0 ? 'f' : 'b';
      const esc = makeMesh(`gate_lock_plate_${tag}_${fTag}`, escutcheonGeo, matBrass);
      esc.position.set(lockX, midRailY, rz * 0.024);
      doorOff.add(esc);

      const ring = makeMesh(`gate_ring_pull_${tag}_${fTag}`, ringGeo, matBrass);
      ring.position.set(lockX, midRailY - 0.048, rz * 0.040);
      ring.rotation.x = rz * 0.16;
      doorOff.add(ring);
    }
  }
  spearGeo.dispose(); rivetGeo.dispose(); ringGeo.dispose(); escutcheonGeo.dispose();

  // 5. Modular 2.0m Snap Sockets & Pillar Cap Mounts
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('lantern_top_l', animGroup, [-L.pierCenterX, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_top_r', animGroup, [L.pierCenterX, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // 6. Analytical Colliders (Piers, Overhead Arch, & Swinging Gate Leaves)
  addAutoCollider(pierGroups.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierGroups.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(archGroup, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorOffsets.l, layer: 'mechanism' });
  addAutoCollider(doorOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorOffsets.r, layer: 'mechanism' });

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