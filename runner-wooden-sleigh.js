// Asset: runner_wooden_sleigh | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Cozy Artisan Wood Sleigh

export const meta = {
  id: 'runner_wooden_sleigh',
  name: 'Runner Wooden Sleigh',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'seatable',
    'illuminated_night',
    'customizable_colorway'
  ],
  sceneTags: ['holiday', 'sleigh', 'winter', 'wooden', 'runner', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Padded wooden bench center for seated rider or winter plush props',
    interior_socket: 'Inside rear hinged cargo boot for wrapped gifts or glowing relics',
    top_stack: 'Top center of rear cargo lid for stacking parcels or lanterns',
    reins_anchor: 'Front hitch crossbar center for attaching reindeer harness or tow ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_pine',
      options: ['nordic_pine', 'festive_crimson', 'frost_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sleighLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.05
    },
    hasRearCargoAndLantern: {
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
      label: 'Nordic Pine Sleigh',
      values: {
        colorway: 'nordic_pine',
        accentColor: '',
        sleighLength: 1.85,
        hasRearCargoAndLantern: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Birch Toboggan',
      values: {
        colorway: 'frost_birch',
        accentColor: '',
        sleighLength: 1.45,
        hasRearCargoAndLantern: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Festive Coach Sleigh',
      values: {
        colorway: 'festive_crimson',
        accentColor: '',
        sleighLength: 2.35,
        hasRearCargoAndLantern: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Midnight Sleigh',
      values: {
        colorway: 'nordic_pine',
        accentColor: '#FF9E2C',
        sleighLength: 1.95,
        hasRearCargoAndLantern: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Frost Utility Sled',
      values: {
        colorway: 'frost_birch',
        accentColor: '#00E5FF',
        sleighLength: 2.10,
        hasRearCargoAndLantern: false,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wrapped_holiday_gift_stack',
    'brass_winter_coach_lantern',
    'wooden_snow_signpost',
    'festive_evergreen_wreath'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_pine', 'festive_crimson', 'frost_birch'], 'nordic_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sleighLength = clamp(options.sleighLength, 1.45, 2.35, 1.85);
  const hasRearCargoAndLantern = options.hasRearCargoAndLantern !== undefined
    ? Boolean(options.hasRearCargoAndLantern)
    : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    sleighLength,
    hasRearCargoAndLantern,
    openAmount,
    nightMode,
    scale: scaleVal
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
    nordic_pine: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      panel: '#B83644',
      cushion: '#9E2A38',
      fur: '#FFF6E5',
      brass: '#D4A24C',
      iron: '#3A414A',
      giftA: '#3B8C5A',
      giftB: '#2F6FD6',
      glow: '#FF9E2C'
    },
    festive_crimson: {
      wood: '#7A4B2A',
      darkWood: '#52301A',
      panel: '#C93B4B',
      cushion: '#2B5B3F',
      fur: '#FFF4DC',
      brass: '#E4B853',
      iron: '#2F353E',
      giftA: '#D9A23B',
      giftB: '#B83644',
      glow: '#FFB347'
    },
    frost_birch: {
      wood: '#C8A982',
      darkWood: '#8E6D49',
      panel: '#2F6FD6',
      cushion: '#244F99',
      fur: '#EEF5FB',
      brass: '#B8C4D0',
      iron: '#45505E',
      giftA: '#56A846',
      giftB: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const runnerLen = sleighLength * S;
  const bodyLen = runnerLen * 0.76;
  const bodyW = 0.92 * S;
  const panelThick = 0.046 * S;
  const runnerX = bodyW * 0.46;
  const rRunnerHalf = 0.024 * S;
  const shoeDrop = 0.010 * S;
  const deckY = 0.29 * S;
  const deckThick = 0.044 * S;
  const deckTopY = deckY + deckThick;
  const bodyCenterZ = -0.05 * runnerLen;
  const bodyRearZ = bodyCenterZ - bodyLen * 0.5;
  const bodyFrontZ = bodyCenterZ + bodyLen * 0.5;

  const hitchBarY = 0.37 * S;
  const hitchBarZ = bodyFrontZ + runnerLen * 0.14;

  const bootD = bodyLen * 0.29;
  const bootW = bodyW - panelThick * 2 - 0.024 * S;
  const bootH = 0.25 * S;
  const bootRearZ = bodyRearZ + 0.028 * S;
  const bootCenterZ = bootRearZ + bootD * 0.5;
  const bootBaseY = deckTopY - 0.008 * S;
  const bootTopY = bootBaseY + bootH;
  const bootLidH = 0.065 * S;
  const bootArchH = 0.065 * S;

  const seatZ = bootRearZ + bootD + 0.23 * S;
  const seatBoxH = 0.16 * S;
  const seatCushionH = 0.085 * S;
  const seatTopY = deckTopY + seatBoxH + seatCushionH;
  const backrestZ = bootRearZ + bootD + 0.036 * S;

  const L = strictLayout({
    S,
    runnerLen,
    bodyLen,
    bodyW,
    panelThick,
    runnerX,
    rRunnerHalf,
    shoeDrop,
    deckY,
    deckThick,
    deckTopY,
    bodyCenterZ,
    bodyRearZ,
    bodyFrontZ,
    hitchBarY,
    hitchBarZ,
    bootD,
    bootW,
    bootH,
    bootRearZ,
    bootCenterZ,
    bootBaseY,
    bootTopY,
    bootLidH,
    bootArchH,
    seatZ,
    seatBoxH,
    seatCushionH,
    seatTopY,
    backrestZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_sleigh_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_sleigh_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matPanel = makeMat('mat_sleigh_panel', 'primary_surface', {
    color: pal.panel,
    roughness: 0.46,
    metalness: 0.05,
    weathering: 'subtle'
  });
  const matCushion = makeMat('mat_sleigh_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFur = makeMat('mat_sleigh_fur', 'secondary_trim', {
    color: pal.fur,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBrass = makeMat('mat_sleigh_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sleigh_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGiftA = makeMat('mat_sleigh_gift_a', 'cloth_accent', {
    color: pal.giftA,
    roughness: 0.62,
    metalness: 0.04
  });
  const matGiftB = makeMat('mat_sleigh_gift_b', 'cloth_accent', {
    color: pal.giftB,
    roughness: 0.62,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_sleigh_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_sleigh_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sleigh_wood) matByName.mat_sleigh_wood.color.set(p.wood);
    if (matByName.mat_sleigh_dark_wood) matByName.mat_sleigh_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sleigh_panel) matByName.mat_sleigh_panel.color.set(p.panel);
    if (matByName.mat_sleigh_cushion) matByName.mat_sleigh_cushion.color.set(p.cushion);
    if (matByName.mat_sleigh_fur) matByName.mat_sleigh_fur.color.set(p.fur);
    if (matByName.mat_sleigh_brass) matByName.mat_sleigh_brass.color.set(p.brass);
    if (matByName.mat_sleigh_iron) matByName.mat_sleigh_iron.color.set(p.iron);
    if (matByName.mat_sleigh_gift_a) matByName.mat_sleigh_gift_a.color.set(p.giftA);
    if (matByName.mat_sleigh_gift_b) matByName.mat_sleigh_gift_b.color.set(p.giftB);
    if (matByName.mat_sleigh_glow) {
      matByName.mat_sleigh_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sleigh_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sleigh_glow, gHex, 1.55);
    }
  });

  // --- Primary 1: Curved Wooden Runners, Forged Iron Shoes & Undercarriage ---
  const yRun = L.rRunnerHalf + L.shoeDrop;
  const runnerPts = [
    [0, yRun + 0.032 * S, L.bodyRearZ - 0.14 * S],
    [0, yRun, L.bodyRearZ - 0.04 * S],
    [0, yRun, L.bodyCenterZ],
    [0, yRun, L.bodyFrontZ - 0.06 * S],
    [0, yRun + 0.055 * S, L.bodyFrontZ + 0.09 * S],
    [0, yRun + 0.19 * S, L.bodyFrontZ + 0.21 * S],
    [0, L.hitchBarY + 0.02 * S, L.hitchBarZ + 0.03 * S],
    [0, L.hitchBarY + 0.12 * S, L.hitchBarZ - 0.02 * S],
    [0, L.hitchBarY + 0.13 * S, L.hitchBarZ - 0.10 * S],
    [0, L.hitchBarY + 0.06 * S, L.hitchBarZ - 0.11 * S]
  ];
  const runnerGeo = makeTaperedTube(runnerPts, [
    0.020 * S, 0.024 * S, 0.025 * S, 0.024 * S, 0.023 * S,
    0.022 * S, 0.021 * S, 0.019 * S, 0.017 * S, 0.015 * S
  ], 28, 8, { profile: 'rect', squareness: 0.72, aspect: 1.05, normalHint: [0, 1, 0], capEnds: true });

  const shoePts = [
    [0, L.shoeDrop * 0.6, L.bodyRearZ - 0.08 * S],
    [0, L.shoeDrop * 0.5, L.bodyCenterZ],
    [0, L.shoeDrop * 0.5, L.bodyFrontZ - 0.06 * S],
    [0, L.shoeDrop * 0.5 + 0.045 * S, L.bodyFrontZ + 0.085 * S],
    [0, L.shoeDrop * 0.5 + 0.165 * S, L.bodyFrontZ + 0.20 * S]
  ];
  const shoeGeo = makeTaperedTube(shoePts, 0.013 * S, 18, 6, {
    profile: 'rect', squareness: 0.85, aspect: 0.55, normalHint: [0, 1, 0], capEnds: true
  });

  const stanchionZList = [
    L.bodyRearZ + 0.14 * L.bodyLen,
    L.bodyCenterZ + 0.02 * L.bodyLen,
    L.bodyFrontZ - 0.14 * L.bodyLen
  ];
  const crossBearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const hitchRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`sleigh_runner_${tag}`, runnerGeo, matDarkWood));
    runner.position.set(sx * L.runnerX, 0, 0);
    animGroup.add(runner);

    const shoe = makeMesh(`sleigh_runner_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(sx * L.runnerX, 0, 0);
    animGroup.add(shoe);

    for (const [sIdx, sz] of stanchionZList.entries()) {
      makeStrutBetween(
        `sleigh_stanchion_${tag}_${sIdx + 1}`,
        [sx * L.runnerX, yRun + 0.006 * S, sz],
        [sx * (L.bodyW * 0.41), L.deckY + 0.018 * S, sz],
        [0.019 * S, 0.017 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      const kneeBolt = makeMesh(`sleigh_knee_bolt_${tag}_${sIdx + 1}`, boltGeo, matBrass);
      kneeBolt.position.set(sx * (L.runnerX + 0.018 * S), yRun + 0.004 * S, sz);
      animGroup.add(kneeBolt);
    }

    makeStrutBetween(
      `sleigh_prow_brace_${tag}`,
      [sx * L.runnerX, L.hitchBarY - 0.01 * S, L.hitchBarZ],
      [sx * (L.bodyW * 0.44), L.deckTopY + 0.14 * S, L.bodyFrontZ - 0.04 * S],
      [0.015 * S, 0.015 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const hRing = makeMesh(`sleigh_hitch_ring_${tag}`, hitchRingGeo, matBrass);
    hRing.position.set(sx * (L.runnerX * 0.62), L.hitchBarY, L.hitchBarZ + 0.032 * S);
    hRing.rotation.x = Math.PI * 0.35;
    animGroup.add(hRing);
    void sideIdx;
  }
  runnerGeo.dispose();
  shoeGeo.dispose();
  hitchRingGeo.dispose();

  for (const [cIdx, sz] of stanchionZList.entries()) {
    const bearer = makeMesh(`sleigh_cross_bearer_${cIdx + 1}`, crossBearerGeo, matDarkWood);
    bearer.position.set(0, L.deckY - 0.014 * S, sz);
    animGroup.add(bearer);
  }
  crossBearerGeo.dispose();

  const hitchBarGeo = makeTaperedTube([
    [-L.runnerX - 0.03 * S, L.hitchBarY, L.hitchBarZ],
    [0, L.hitchBarY, L.hitchBarZ + 0.025 * S],
    [L.runnerX + 0.03 * S, L.hitchBarY, L.hitchBarZ]
  ], 0.018 * S, 12, 8, { capEnds: true });
  const hitchBar = markNamedPart(makeMesh('sleigh_front_hitch_bar', hitchBarGeo, matWood));
  animGroup.add(hitchBar);
  hitchBarGeo.dispose();

  // --- Primary 2: Floor Deck, Slatted Footboard, Swooping Side Panels & Front Dash ---
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.deckThick, L.bodyLen, 0.016 * S, { smoothness: L.smoothness }));
  const deckMesh = markNamedPart(makeMesh('sleigh_floor_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckY + L.deckThick * 0.5, L.bodyCenterZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const slatW = L.bodyW - L.panelThick * 2 - 0.06 * S;
  const slatGeo = makeRoundedBox(slatW, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`sleigh_footboard_slat_${i + 1}`, slatGeo, matDarkWood);
    const sz = L.seatZ + 0.24 * S + i * 0.095 * S;
    if (sz < L.bodyFrontZ - 0.06 * S) {
      slat.position.set(0, L.deckTopY + 0.006 * S, sz);
      slat.rotation.y = (rand() - 0.5) * 0.035;
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  const zR = L.bodyRearZ;
  const zF = L.bodyFrontZ;
  const zM = L.seatZ + 0.04 * S;
  const yB = L.deckY + 0.014 * S;
  const sideProfile2D = [
    [zR, yB],
    [zF - 0.04 * S, yB],
    [zF + 0.05 * S, yB + 0.14 * S],
    [zF + 0.08 * S, yB + 0.34 * S],
    [zF + 0.02 * S, yB + 0.44 * S],
    [zF - 0.14 * S, yB + 0.38 * S],
    [zM + 0.12 * S, yB + 0.26 * S],
    [zM - 0.10 * S, yB + 0.28 * S],
    [L.backrestZ + 0.02 * S, yB + 0.48 * S],
    [zR + 0.05 * S, yB + 0.54 * S],
    [zR - 0.03 * S, yB + 0.42 * S]
  ];
  const sidePanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile2D, L.panelThick, 0.011 * S, {
    axis: 'x',
    cornerRadius: 0.028 * S,
    bevelSegments: 2
  }));

  const gunwalePts = [
    [0, yB + 0.545 * S, zR + 0.04 * S],
    [0, yB + 0.485 * S, L.backrestZ + 0.02 * S],
    [0, yB + 0.285 * S, zM - 0.08 * S],
    [0, yB + 0.268 * S, zM + 0.12 * S],
    [0, yB + 0.385 * S, zF - 0.13 * S],
    [0, yB + 0.448 * S, zF + 0.02 * S]
  ];
  const gunwaleGeo = makeTaperedTube(gunwalePts, 0.016 * S, 22, 8, { capEnds: true });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const panel = markNamedPart(makeMesh(`sleigh_side_panel_${tag}`, sidePanelGeo, matPanel));
    panel.position.set(sx * (L.bodyW * 0.5 - L.panelThick * 0.5), 0, 0);
    animGroup.add(panel);

    const rail = makeMesh(`sleigh_gunwale_trim_${tag}`, gunwaleGeo, matBrass);
    rail.position.set(sx * (L.bodyW * 0.5 - L.panelThick * 0.46), 0.010 * S, 0);
    animGroup.add(rail);

    for (const [rIdx, rz, ry] of [
      [1, zR + 0.10 * S, yB + 0.44 * S],
      [2, L.seatZ, yB + 0.18 * S],
      [3, zF - 0.18 * S, yB + 0.24 * S],
      [4, zF - 0.02 * S, yB + 0.36 * S]
    ]) {
      const rv = makeMesh(`sleigh_side_rivet_${tag}_${rIdx}`, boltGeo, matBrass);
      rv.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), ry, rz);
      animGroup.add(rv);
    }
  }
  sidePanelGeo.dispose();
  gunwaleGeo.dispose();
  boltGeo.dispose();

  // Front Curved Dashboard & Brass Handrail
  const dashH = 0.41 * S;
  const dashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.02 * S, dashH, 0.056 * S, 0.016 * S, { smoothness: L.smoothness }));
  const dashMesh = markNamedPart(makeMesh('sleigh_front_dash', dashGeo, matPanel));
  dashMesh.position.set(0, L.deckTopY + dashH * 0.46, L.bodyFrontZ + 0.015 * S);
  dashMesh.rotation.x = 0.18;
  animGroup.add(dashMesh);
  dashGeo.dispose();

  const dashRailGeo = makeTaperedTube([
    [-L.bodyW * 0.46, L.deckTopY + dashH * 0.90, L.bodyFrontZ + 0.055 * S],
    [0, L.deckTopY + dashH * 0.95, L.bodyFrontZ + 0.075 * S],
    [L.bodyW * 0.46, L.deckTopY + dashH * 0.90, L.bodyFrontZ + 0.055 * S]
  ], 0.016 * S, 12, 8, { capEnds: true });
  const dashRail = makeMesh('sleigh_dash_handrail', dashRailGeo, matBrass);
  animGroup.add(dashRail);
  dashRailGeo.dispose();

  // 256x128 Front Holiday Crest Decal
  const matFrontCrest = makeCanvasDecal('mat_sleigh_front_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B853';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    const cx = w * 0.5;
    const cy = h * 0.44;
    for (let a = 0; a < 6; a++) {
      const ang = (a * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(ang) * 26, cy + Math.sin(ang) * 26);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E4B853';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WINTER EXPRESS', cx, h - 18, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.24 });
  mountSurfaceDecal('sleigh_front_crest_decal', dashMesh, matFrontCrest, [0.34 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary: Upholstered Bench Seat, High Backrest & Asymmetric Fleece Throw ---
  const innerW = L.bodyW - L.panelThick * 2 - 0.018 * S;
  const seatBoxGeo = makeRoundedBox(innerW, L.seatBoxH, 0.36 * S, 0.016 * S, 1, 2.4);
  const seatBox = markNamedPart(makeMesh('sleigh_seat_bench', seatBoxGeo, matWood));
  seatBox.position.set(0, L.deckTopY + L.seatBoxH * 0.5 - 0.008 * S, L.seatZ);
  animGroup.add(seatBox);
  seatBoxGeo.dispose();

  const seatCushGeo = makeRoundedBox(innerW - 0.02 * S, L.seatCushionH, 0.38 * S, 0.032 * S, { smoothness: 2.15 });
  const seatCush = markNamedPart(makeMesh('sleigh_seat_cushion', seatCushGeo, matCushion));
  seatCush.position.set(0, L.deckTopY + L.seatBoxH + L.seatCushionH * 0.44, L.seatZ + 0.01 * S);
  animGroup.add(seatCush);
  seatCushGeo.dispose();

  const backBoardGeo = makeRoundedBox(innerW, 0.44 * S, 0.044 * S, 0.016 * S, { smoothness: 2.3 });
  const backBoard = markNamedPart(makeMesh('sleigh_backrest', backBoardGeo, matWood));
  backBoard.position.set(0, L.deckTopY + 0.25 * S, L.backrestZ);
  backBoard.rotation.x = -0.14;
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  const backCushGeo = makeRoundedBox(innerW - 0.04 * S, 0.32 * S, 0.072 * S, 0.028 * S, { smoothness: 2.15 });
  const backCush = makeMesh('sleigh_back_cushion', backCushGeo, matCushion);
  backCush.position.set(0, L.seatTopY + 0.14 * S, L.backrestZ + 0.048 * S);
  backCush.rotation.x = -0.14;
  animGroup.add(backCush);
  backCushGeo.dispose();

  // Asymmetric Cozy Rolled Fleece Blanket on Left (+X) Side of Seat
  const blanketGeo = makeTaperedTube([
    [innerW * 0.28, L.seatTopY + 0.055 * S, L.seatZ - 0.12 * S],
    [innerW * 0.30, L.seatTopY + 0.058 * S, L.seatZ],
    [innerW * 0.27, L.seatTopY + 0.052 * S, L.seatZ + 0.13 * S]
  ], [0.052 * S, 0.058 * S, 0.052 * S], 10, 10, { capEnds: true });
  const blanket = markNamedPart(makeMesh('sleigh_fleece_throw', blanketGeo, matFur));
  animGroup.add(blanket);
  blanketGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(0.060 * S, 0.008 * S, 6, 14);
  const blanketStrap = makeMesh('sleigh_blanket_strap', strapGeo, matDarkWood);
  blanketStrap.position.set(innerW * 0.295, L.seatTopY + 0.057 * S, L.seatZ);
  animGroup.add(blanketStrap);
  strapGeo.dispose();

  // --- Primary 3 (Hinged Mechanism): Rear Cargo Boot Cavity & Articulated Lid ---
  const bootGeo = makeRecessedPanel(L.bootW, L.bootH, L.bootD, 0.042 * S, L.bootH * 0.72, 0.014 * S, { upAxis: '+y' });
  const bootMesh = markNamedPart(makeMesh('sleigh_rear_boot', bootGeo, matWood));
  bootMesh.position.set(0, L.bootBaseY + L.bootH * 0.5, L.bootCenterZ);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  // Rear Maker's Nameplate Decal on Back (-Z) for Back-3/4 Polish
  const matRearPlate = makeCanvasDecal('mat_sleigh_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NOEL WORKSHOP', w * 0.5, h * 0.58, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('sleigh_rear_plate_decal', bootMesh, matRearPlate, [0.32 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Zeroed Rest Pose lid_pivot at upper-rear rim (Z <= bootCenterZ)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bootTopY, L.bootRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bootW, L.bootW * 1.01, L.bootLidH, L.bootD, L.bootD * 1.01, L.bootArchH, {
    hollow: true,
    wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('sleigh_boot_lid', lidGeo, matDarkWood));
  lidMesh.position.set(0, L.bootLidH * 0.5, L.bootD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.056 * S, L.bootLidH + 0.014 * S, L.bootD + 0.020 * S, L.bootD + 0.022 * S, L.bootArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [-L.bootW * 0.28, L.bootW * 0.28].entries()) {
    const band = makeMesh(`sleigh_lid_band_${bIdx + 1}`, lidBandGeo, matBrass);
    band.position.set(bx, L.bootLidH * 0.5, L.bootD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('sleigh_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.006 * S, L.bootD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const claspGem = makeMesh('sleigh_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
  claspGem.position.set(0, -0.006 * S, L.bootD + 0.026 * S);
  lidOffset.add(claspGem);

  // --- Structure Toggle: Rear Holiday Cargo Parcels + Front-Right Brass Coach Lantern ---
  if (hasRearCargoAndLantern) {
    const gift1W = 0.22 * S;
    const gift1H = 0.14 * S;
    const gift1D = 0.19 * S;
    const gift1Geo = makeRoundedBox(gift1W, gift1H, gift1D, 0.014 * S, 1, 2.5);
    const gift1 = markNamedPart(makeMesh('sleigh_gift_parcel_1', gift1Geo, matGiftA));
    gift1.position.set(-L.bootW * 0.22, L.bootBaseY + L.bootH * 0.30 + gift1H * 0.5, L.bootCenterZ);
    gift1.rotation.y = 0.12;
    animGroup.add(gift1);
    gift1Geo.dispose();

    const rib1XGeo = makeRoundedBox(gift1W + 0.014 * S, gift1H + 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    const rib1X = makeMesh('sleigh_gift_ribbon_1a', rib1XGeo, matBrass);
    rib1X.position.copy(gift1.position);
    rib1X.rotation.y = 0.12;
    animGroup.add(rib1X);
    rib1XGeo.dispose();

    const gift2W = 0.19 * S;
    const gift2H = 0.13 * S;
    const gift2D = 0.18 * S;
    const gift2Geo = makeRoundedBox(gift2W, gift2H, gift2D, 0.014 * S, 1, 2.5);
    const gift2 = makeMesh('sleigh_gift_parcel_2', gift2Geo, matGiftB);
    gift2.position.set(L.bootW * 0.21, L.bootBaseY + L.bootH * 0.30 + gift2H * 0.5, L.bootCenterZ + 0.01 * S);
    gift2.rotation.y = -0.15;
    animGroup.add(gift2);
    gift2Geo.dispose();

    const rib2ZGeo = makeRoundedBox(0.030 * S, gift2H + 0.014 * S, gift2D + 0.014 * S, 0.004 * S, 1, 2.5);
    const rib2Z = makeMesh('sleigh_gift_ribbon_2a', rib2ZGeo, matFur);
    rib2Z.position.copy(gift2.position);
    rib2Z.rotation.y = -0.15;
    animGroup.add(rib2Z);
    rib2ZGeo.dispose();

    const sackGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.0, scaleY: 0.72, scaleZ: 0.92, seed: 19
    });
    const sack = makeMesh('sleigh_gift_sack', sackGeo, matFur);
    sack.position.set(0.01 * S, L.bootBaseY + L.bootH * 0.34 + 0.07 * S, L.bootCenterZ - 0.01 * S);
    animGroup.add(sack);
    sackGeo.dispose();

    // Front-Right (-X) Asymmetric Brass Coach Lantern on Swan-Neck Iron Bracket
    const lanX = -(L.bodyW * 0.5 + 0.105 * S);
    const lanY = L.deckTopY + 0.42 * S;
    const lanZ = L.bodyFrontZ - 0.03 * S;
    const bracketGeo = makeTaperedTube([
      [-(L.bodyW * 0.5 - 0.025 * S), lanY - 0.15 * S, lanZ],
      [-(L.bodyW * 0.5 + 0.06 * S), lanY - 0.13 * S, lanZ],
      [lanX, lanY - 0.06 * S, lanZ],
      [lanX, lanY + 0.06 * S, lanZ]
    ], 0.012 * S, 14, 8, { capEnds: true });
    const bracket = markNamedPart(makeMesh('sleigh_lantern_bracket', bracketGeo, matIron));
    animGroup.add(bracket);
    bracketGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0.0],
      [0.068 * S, 0.0],
      [0.056 * S, 0.034 * S],
      [0.026 * S, 0.062 * S],
      [0.018 * S, 0.085 * S],
      [0, 0.092 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('sleigh_lantern_cap', capGeo, matBrass));
    lanCap.position.set(lanX, lanY + 0.125 * S, lanZ);
    animGroup.add(lanCap);
    capGeo.dispose();

    const baseLatheGeo = makeLatheProfile([
      [0, 0.0],
      [0.022 * S, 0.008 * S],
      [0.054 * S, 0.034 * S],
      [0.060 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 12);
    const lanBase = makeMesh('sleigh_lantern_base', baseLatheGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.048 * S, lanZ);
    animGroup.add(lanBase);
    baseLatheGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.092 * S, 0.122 * S, 0.092 * S, 0.012 * S, 1, 2.2);
    const lanGlass = makeMesh('sleigh_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY + 0.064 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0.0],
      [0.024 * S, 0.018 * S],
      [0.020 * S, 0.052 * S],
      [0.008 * S, 0.074 * S],
      [0, 0.084 * S]
    ], 10);
    const lanFlame = markNamedPart(makeMesh('sleigh_lantern_core', flameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanY + 0.022 * S, lanZ);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    for (const [mIdx, mx, mz] of [
      [1, -0.044 * S, -0.044 * S],
      [2, 0.044 * S, -0.044 * S],
      [3, -0.044 * S, 0.044 * S],
      [4, 0.044 * S, 0.044 * S]
    ]) {
      makeStrutBetween(
        `sleigh_lantern_mullion_${mIdx}`,
        [lanX + mx, lanY + 0.002 * S, lanZ + mz],
        [lanX + mx, lanY + 0.128 * S, lanZ + mz],
        0.007 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('seat_point', animGroup, [0, L.seatTopY, L.seatZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.bootBaseY + L.bootH * 0.45, L.bootCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.bootLidH + L.bootArchH, L.bootD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('reins_anchor', animGroup, [0, L.hitchBarY, L.hitchBarZ + 0.03 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sleigh_body',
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