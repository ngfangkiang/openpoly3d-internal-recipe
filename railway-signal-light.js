// Asset: railway_signal_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized trackside railway signal light with 2/3-aspect hooded Fresnel lenses,
// articulated semaphore arm, rear maintenance ladder/catwalk, and openable relay cabinet.

export const meta = {
  id: 'railway_signal_light',
  name: 'Railway Signal Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'signal_indicator',
    'openable_cabinet',
    'customizable_colorway',
    'night_luminaire'
  ],
  sceneTags: ['railway', 'signal', 'light', 'lamp', 'transit', 'industrial', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed trackside relay cabinet for fuse modules or diagnostic tools',
    top_stack: 'Top finial mount on signal mast cap for weathervane, antenna, or beacon props',
    wall_mount: 'Front mast bracket below signal head for route number plates or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_iron',
      options: ['heritage_iron', 'metro_cobalt', 'safety_amber']
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'go_green',
      options: ['stop_red', 'caution_amber', 'go_green']
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.40,
      max: 4.00,
      step: 0.20
    },
    aspectCount: {
      type: 'select',
      group: 'structure',
      default: '3',
      options: ['2', '3']
    },
    hasSemaphoreArm: {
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
      label: 'Heritage 3-Aspect Signal',
      values: {
        colorway: 'heritage_iron',
        signalState: 'go_green',
        mastHeight: 3.20,
        aspectCount: '3',
        hasSemaphoreArm: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact 2-Aspect Metro',
      values: {
        colorway: 'metro_cobalt',
        signalState: 'stop_red',
        mastHeight: 2.40,
        aspectCount: '2',
        hasSemaphoreArm: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Maintenance Open',
      values: {
        colorway: 'safety_amber',
        signalState: 'caution_amber',
        mastHeight: 4.00,
        aspectCount: '3',
        hasSemaphoreArm: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Stop Aspect',
      values: {
        colorway: 'heritage_iron',
        signalState: 'stop_red',
        mastHeight: 3.40,
        aspectCount: '3',
        hasSemaphoreArm: true,
        openAmount: 0.25,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mid 2-Aspect Semaphore',
      values: {
        colorway: 'metro_cobalt',
        signalState: 'caution_amber',
        mastHeight: 2.80,
        aspectCount: '2',
        hasSemaphoreArm: true,
        openAmount: 0.50,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'railway_crossing_gate',
    'station_platform_lamp',
    'trackside_junction_box',
    'railway_switch_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_iron', 'metro_cobalt', 'safety_amber'], 'heritage_iron');
  const signalState = pick(options.signalState, ['stop_red', 'caution_amber', 'go_green'], 'go_green');
  const mastHeight = clamp(options.mastHeight, 2.40, 4.00, 3.20);
  const aspectCount = pick(String(options.aspectCount ?? '3'), ['2', '3'], '3');
  const hasSemaphoreArm = options.hasSemaphoreArm !== undefined ? Boolean(options.hasSemaphoreArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    signalState,
    mastHeight,
    aspectCount,
    hasSemaphoreArm,
    openAmount,
    nightMode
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
    heritage_iron: {
      mast: '#4B5563',
      iron: '#2F3640',
      concrete: '#8D959E',
      border: '#F4F6F8',
      brass: '#D4A24C',
      blade: '#C93B4B',
      cabinet: '#5A6572'
    },
    metro_cobalt: {
      mast: '#2E5B9A',
      iron: '#28313D',
      concrete: '#929AA4',
      border: '#F7FAFC',
      brass: '#C8CFD8',
      blade: '#E0483E',
      cabinet: '#3969A8'
    },
    safety_amber: {
      mast: '#D99426',
      iron: '#323842',
      concrete: '#868D96',
      border: '#FFF6E5',
      brass: '#E2B44F',
      blade: '#C93B4B',
      cabinet: '#C4811E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_iron;

  const isThreeAspect = aspectCount === '3';
  const lensCount = isThreeAspect ? 3 : 2;
  const plinthW = 0.68;
  const plinthD = 0.68;
  const plinthH = 0.22;
  const flangeH = 0.20;
  const rMastBot = 0.088;
  const rMastTop = 0.064;
  const mastTopY = mastHeight;

  const lensSpacing = 0.245;
  const rLens = 0.082;
  const headW = 0.34;
  const headH = isThreeAspect ? 0.90 : 0.66;
  const headD = 0.26;
  const shieldW = 0.46;
  const shieldH = headH + 0.16;
  const headCenterY = mastTopY - 0.18 - headH * 0.5;
  const headCenterZ = rMastTop + headD * 0.5 + 0.065;

  const cabW = 0.38;
  const cabH = 0.48;
  const cabD = 0.24;
  const cabCenterY = plinthH + flangeH + 0.42;
  const cabCenterZ = rMastBot + cabD * 0.5 + 0.035;
  const cabFrontZ = cabCenterZ + cabD * 0.5;

  const deckY = headCenterY - headH * 0.5 - 0.14;
  const deckW = 0.56;
  const deckD = 0.44;
  const deckCenterZ = -(rMastTop + deckD * 0.5 + 0.03);

  const ladderHalfW = 0.145;
  const ladderZ = -(rMastBot + 0.14);
  const rLadderRail = 0.014;

  const semPivotY = headCenterY - headH * 0.5 - 0.16;
  const semPivotX = -(rMastTop + 0.065);
  const semBladeLen = 0.72;
  const semBladeH = 0.145;

  const L = strictLayout({
    lensCount,
    plinthW, plinthD, plinthH, flangeH,
    rMastBot, rMastTop, mastTopY,
    lensSpacing, rLens,
    headW, headH, headD, shieldW, shieldH, headCenterY, headCenterZ,
    cabW, cabH, cabD, cabCenterY, cabCenterZ, cabFrontZ,
    deckY, deckW, deckD, deckCenterZ,
    ladderHalfW, ladderZ, rLadderRail,
    semPivotY, semPivotX, semBladeLen, semBladeH
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matConcrete = makeMat('mat_sig_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matMast = makeMat('mat_sig_mast', 'primary_surface', {
    color: pal.mast, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.48, microKind: 'panel_lines'
  });
  const matCabinet = makeMat('mat_sig_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.45, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_sig_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBorder = makeMat('mat_sig_border', 'secondary_trim', {
    color: pal.border, roughness: 0.42, metalness: 0.06
  });
  const matBrass = makeMat('mat_sig_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_sig_blade', 'cloth_accent', {
    color: pal.blade, roughness: 0.40, metalness: 0.08
  });

  const computeLensVisuals = (state, threeAspect) => {
    const redOn = state === 'stop_red';
    const amberOn = state === 'caution_amber';
    const greenOn = state === 'go_green';
    const topColor = !threeAspect && amberOn ? '#FF9E2C' : '#FF3344';
    const topActive = threeAspect ? redOn : (redOn || amberOn);
    return {
      topColor,
      topActive,
      midActive: threeAspect && amberOn,
      botActive: greenOn
    };
  };

  const initVis = computeLensVisuals(signalState, isThreeAspect);

  const matLensTop = makeMat('mat_lens_top', 'emissive_core', {
    color: initVis.topActive ? initVis.topColor : '#44161B',
    roughness: 0.12, metalness: 0.10,
    emissive: initVis.topColor,
    emissiveIntensity: initVis.topActive ? (nightMode ? 2.15 : 0.85) : (nightMode ? 0.06 : 0.0),
    dayEmissive: initVis.topColor,
    dayEmissiveIntensity: initVis.topActive ? 0.85 : 0.0,
    nightEmissive: initVis.topColor,
    nightEmissiveIntensity: initVis.topActive ? 2.15 : 0.06
  });
  const matLensMid = makeMat('mat_lens_mid', 'emissive_core', {
    color: initVis.midActive ? '#FF9E2C' : '#452E10',
    roughness: 0.12, metalness: 0.10,
    emissive: '#FF9E2C',
    emissiveIntensity: initVis.midActive ? (nightMode ? 2.10 : 0.82) : (nightMode ? 0.06 : 0.0),
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: initVis.midActive ? 0.82 : 0.0,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: initVis.midActive ? 2.10 : 0.06
  });
  const matLensBot = makeMat('mat_lens_bot', 'emissive_core', {
    color: initVis.botActive ? '#22E584' : '#113A24',
    roughness: 0.12, metalness: 0.10,
    emissive: '#22E584',
    emissiveIntensity: initVis.botActive ? (nightMode ? 2.10 : 0.82) : (nightMode ? 0.06 : 0.0),
    dayEmissive: '#22E584',
    dayEmissiveIntensity: initVis.botActive ? 0.82 : 0.0,
    nightEmissive: '#22E584',
    nightEmissiveIntensity: initVis.botActive ? 2.10 : 0.06
  });
  const matStatusLed = makeMat('mat_cab_led', 'emissive_core', {
    color: '#00E5FF', roughness: 0.14, metalness: 0.12,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
    if (matByName.mat_sig_concrete) matByName.mat_sig_concrete.color.set(p.concrete);
    if (matByName.mat_sig_mast) matByName.mat_sig_mast.color.set(p.mast);
    if (matByName.mat_sig_cabinet) matByName.mat_sig_cabinet.color.set(p.cabinet);
    if (matByName.mat_sig_iron) matByName.mat_sig_iron.color.set(p.iron);
    if (matByName.mat_sig_border) matByName.mat_sig_border.color.set(p.border);
    if (matByName.mat_sig_brass) matByName.mat_sig_brass.color.set(p.brass);
    if (matByName.mat_sig_blade) matByName.mat_sig_blade.color.set(p.blade);

    const v = computeLensVisuals(applied.signalState || 'go_green', String(applied.aspectCount || '3') === '3');
    if (matByName.mat_lens_top) {
      matByName.mat_lens_top.color.set(v.topActive ? v.topColor : '#44161B');
      setDayEmissive(matByName.mat_lens_top, v.topColor, v.topActive ? 0.85 : 0.0);
      setNightEmissive(matByName.mat_lens_top, v.topColor, v.topActive ? 2.15 : 0.06);
    }
    if (matByName.mat_lens_mid) {
      matByName.mat_lens_mid.color.set(v.midActive ? '#FF9E2C' : '#452E10');
      setDayEmissive(matByName.mat_lens_mid, '#FF9E2C', v.midActive ? 0.82 : 0.0);
      setNightEmissive(matByName.mat_lens_mid, '#FF9E2C', v.midActive ? 2.10 : 0.06);
    }
    if (matByName.mat_lens_bot) {
      matByName.mat_lens_bot.color.set(v.botActive ? '#22E584' : '#113A24');
      setDayEmissive(matByName.mat_lens_bot, '#22E584', v.botActive ? 0.82 : 0.0);
      setNightEmissive(matByName.mat_lens_bot, '#22E584', v.botActive ? 2.10 : 0.06);
    }
    if (matByName.mat_cab_led) {
      setDayEmissive(matByName.mat_cab_led, '#00E5FF', 0.35);
      setNightEmissive(matByName.mat_cab_led, '#00E5FF', 1.55);
    }
  });

  // 1. Concrete Foundation Plinth & Bolted Cast-Iron Base Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028, {
    segments: 2, smoothness: smooth, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('signal_concrete_pad', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.24, 0],
    [0.24, 0.045],
    [0.19, 0.065],
    [0.145, 0.145],
    [0.115, L.flangeH],
    [0, L.flangeH]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('signal_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH - 0.012, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.036, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.195, L.plinthH + 0.034, Math.sin(ang) * 0.195);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.08, 0], [0.21, 0], [0.21, 0.035], [0.105, 0.18], [0.08, 0.18]],
    0.026, 0.005, { axis: 'z', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(0, L.plinthH + 0.02, 0);
    gusset.rotation.y = (i * Math.PI) / 2;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Tapered Signal Mast, Rings & Finial Cap
  const mastSpan = L.mastTopY - (L.plinthH + L.flangeH - 0.04);
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot, 0],
    [L.rMastBot * 0.96, mastSpan * 0.35],
    [L.rMastTop * 1.06, mastSpan * 0.78],
    [L.rMastTop, mastSpan],
    [0, mastSpan]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('signal_mast', mastGeo, matMast));
  mastMesh.position.set(0, L.plinthH + L.flangeH - 0.04, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const ringGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot + 0.018, 0],
    [L.rMastBot + 0.024, 0.022],
    [L.rMastBot + 0.018, 0.044],
    [0, 0.044]
  ], 16);
  for (const [ri, frac] of [[1, 0.28], [2, 0.62]]) {
    const ring = makeMesh(`mast_collar_ring_${ri}`, ringGeo, matIron);
    ring.position.set(0, L.plinthH + L.flangeH + mastSpan * frac, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rMastTop + 0.028, 0],
    [L.rMastTop + 0.032, 0.032],
    [L.rMastTop + 0.014, 0.055],
    [L.rMastTop * 0.72, 0.11],
    [0.026, 0.145],
    [0.018, 0.185],
    [0, 0.215]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('signal_finial_cap', finialGeo, matBrass));
  finialMesh.position.set(0, L.mastTopY - 0.015, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Rear Maintenance Ladder & Service Catwalk Platform (Back-3/4 & Top-Down Detail)
  const ladderTopY = L.deckY + 0.56;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const railPts = [
      [sx * L.ladderHalfW, L.plinthH - 0.01, L.ladderZ],
      [sx * L.ladderHalfW, L.deckY + 0.22, L.ladderZ],
      [sx * L.ladderHalfW, ladderTopY, L.ladderZ],
      [sx * L.ladderHalfW, ladderTopY + 0.11, L.ladderZ + 0.07],
      [sx * L.ladderHalfW, ladderTopY + 0.06, L.ladderZ + 0.16]
    ];
    const railGeo = makeTaperedTube(railPts, L.rLadderRail, 16, 8);
    const rail = makeMesh(`ladder_rail_${sideTag}`, railGeo, matIron);
    animGroup.add(rail);
    railGeo.dispose();
  }

  const rungStartY = L.plinthH + 0.26;
  const rungEndY = L.deckY + 0.02;
  const rungCount = Math.max(4, Math.floor((rungEndY - rungStartY) / 0.32) + 1);
  for (let i = 0; i < rungCount; i++) {
    const ry = rungStartY + i * ((rungEndY - rungStartY) / Math.max(1, rungCount - 1));
    makeStrutBetween(
      `ladder_rung_${i + 1}`,
      [-L.ladderHalfW, ry, L.ladderZ],
      [L.ladderHalfW, ry, L.ladderZ],
      0.011,
      matIron,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
  }

  for (const [si, sy] of [[1, L.plinthH + 0.65], [2, L.deckY - 0.38]]) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `ladder_tie_${si}_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.ladderHalfW, sy, L.ladderZ],
        [sx * 0.045, sy, -0.02],
        0.011,
        matIron,
        { embed: 0.018, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.048, L.deckD, 0.010, {
    segments: 2, smoothness: smooth
  }));
  const deckMesh = markNamedPart(makeMesh('signal_service_deck', deckGeo, matIron));
  deckMesh.position.set(0, L.deckY, L.deckCenterZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `deck_brace_${sideTag}`,
      [sx * 0.14, L.deckY - 0.01, L.deckCenterZ - 0.06],
      [sx * 0.04, L.deckY - 0.32, -0.02],
      0.016,
      matIron,
      { embed: 0.022, radialSeg: 8, parent: animGroup }
    );
  }

  const railHalfW = L.deckW * 0.5 - 0.025;
  const railBackZ = L.deckCenterZ - L.deckD * 0.5 + 0.025;
  const guardRailY = L.deckY + 0.44;
  const guardPts = [
    [railHalfW, L.deckY + 0.01, L.deckCenterZ + L.deckD * 0.35],
    [railHalfW, guardRailY, L.deckCenterZ + L.deckD * 0.35],
    [railHalfW, guardRailY, railBackZ],
    [-railHalfW, guardRailY, railBackZ],
    [-railHalfW, guardRailY, L.deckCenterZ + L.deckD * 0.35],
    [-railHalfW, L.deckY + 0.01, L.deckCenterZ + L.deckD * 0.35]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.013, 24, 8);
  const guardMesh = markNamedPart(makeMesh('service_guardrail', guardGeo, matMast));
  animGroup.add(guardMesh);
  guardGeo.dispose();

  for (const [pi, px] of [[1, railHalfW], [2, -railHalfW]]) {
    makeStrutBetween(
      `guard_post_${pi}`,
      [px, L.deckY + 0.01, railBackZ],
      [px, guardRailY, railBackZ],
      0.012,
      matMast,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Lower Trackside Relay Junction Cabinet (Hollow Recessed + Openable Door)
  const cabShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04, 0.036, L.cabD + 0.04, 0.008, {
    segments: 1, smoothness: smooth
  }));
  const cabShelf = makeMesh('relay_cabinet_shelf', cabShelfGeo, matIron);
  cabShelf.position.set(0, L.cabCenterY - L.cabH * 0.5 - 0.012, L.cabCenterZ - 0.01);
  animGroup.add(cabShelf);
  cabShelfGeo.dispose();

  makeStrutBetween(
    'relay_shelf_brace',
    [0, L.cabCenterY - L.cabH * 0.5 - 0.02, L.cabCenterZ + 0.04],
    [0, L.cabCenterY - L.cabH * 0.5 - 0.22, 0.02],
    0.018,
    matIron,
    { embed: 0.024, radialSeg: 8, parent: animGroup }
  );

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.032, L.cabD * 0.68, 0.014, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('relay_cabinet_body', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, L.cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabBackInnerZ = L.cabCenterZ - L.cabD * 0.5 + 0.045;
  const dinRailGeo = makeRoundedBox(L.cabW * 0.72, 0.032, 0.022, 0.004, 1, 2.4);
  const dinRail = makeMesh('relay_din_rail', dinRailGeo, matBrass);
  dinRail.position.set(0, L.cabCenterY + 0.04, cabBackInnerZ + 0.014);
  animGroup.add(dinRail);
  dinRailGeo.dispose();

  const breakerGeo = makeRoundedBox(0.056, 0.095, 0.048, 0.006, 1, 2.4);
  for (const [bi, bx] of [[1, -0.078], [2, 0], [3, 0.078]]) {
    const breaker = makeMesh(`relay_breaker_${bi}`, breakerGeo, matIron);
    breaker.position.set(bx, L.cabCenterY + 0.04, cabBackInnerZ + 0.034);
    animGroup.add(breaker);
  }
  breakerGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.016, 10, 8);
  const statusLed = markNamedPart(makeMesh('relay_status_led', ledGeo, matStatusLed, false));
  statusLed.position.set(-0.085, L.cabCenterY - 0.10, cabBackInnerZ + 0.026);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // Articulated Relay Cabinet Door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [-L.cabW * 0.5 + 0.016, L.cabCenterY, L.cabFrontZ + 0.008],
    {
      role: 'cabinet_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.48, 0]
  });

  const doorThick = 0.026;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.016, L.cabH - 0.016, doorThick, 0.008, {
    segments: 2, smoothness: smooth
  }));
  const doorMesh = markNamedPart(makeMesh('relay_cabinet_door', doorGeo, matCabinet));
  doorMesh.position.set((L.cabW - 0.016) * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014, 0.042], [0.014, 0.042], [0.014, -0.042], [-0.014, -0.042]],
    0.024, 0.004, { axis: 'z', bevelSegments: 1 }
  ));
  const doorHandle = makeMesh('relay_door_latch', handleGeo, matBrass);
  doorHandle.position.set(L.cabW - 0.056, 0, doorThick + 0.010);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_relay_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.64, 78);
    ctx2d.lineTo(w * 0.36, 78);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, 58, w * 0.24);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SIGNAL RELAY', w * 0.5, 108, w - 36);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('240V TRACK', w * 0.5, 138, w - 36);
  }, { width: 256, height: 160, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('relay_door_decal', doorMesh, matHazardDecal, [0.22, 0.14], {
    face: '+z',
    offsetUV: [-0.015, 0.02],
    surfaceOffset: 0.0045,
    parent: doorOffset
  });

  // External Power Conduit Pipe from Relay Cabinet up into Signal Head
  const conduitPts = [
    [L.cabW * 0.26, L.cabCenterY + L.cabH * 0.46, L.cabCenterZ - 0.03],
    [L.rMastBot + 0.025, L.cabCenterY + L.cabH * 0.68, 0.03],
    [L.rMastTop + 0.026, L.headCenterY - L.headH * 0.35, 0.04],
    [L.headW * 0.22, L.headCenterY - L.headH * 0.20, L.headCenterZ - L.headD * 0.32]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.015, 20, 8);
  const conduitMesh = markNamedPart(makeMesh('signal_power_conduit', conduitGeo, matIron));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Hero Signal Light Head, Target Shield & Hooded Fresnel Lenses
  const makeStadiumPts = (w, h, segs = 12) => {
    const r = w * 0.5;
    const straightHalf = Math.max(0.01, h * 0.5 - r);
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      pts.push([Math.cos(a) * r, straightHalf + Math.sin(a) * r]);
    }
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI + (i / segs) * Math.PI;
      pts.push([Math.cos(a) * r, -straightHalf + Math.sin(a) * r]);
    }
    return pts;
  };

  const shieldOuterPts = makeStadiumPts(L.shieldW, L.shieldH, 12);
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldOuterPts, 0.028, 0.006, {
    axis: 'z', bevelSegments: 1
  }));
  const shieldMesh = markNamedPart(makeMesh('signal_backing_plate', shieldGeo, matIron));
  shieldMesh.position.set(0, L.headCenterY, L.headCenterZ + L.headD * 0.5 - 0.042);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const borderOuter = makeStadiumPts(L.shieldW + 0.012, L.shieldH + 0.012, 12);
  const borderInner = makeStadiumPts(L.shieldW - 0.048, L.shieldH - 0.048, 12).reverse();
  const borderGeo = makeBeveledExtrude(borderOuter, 0.014, 0.003, {
    axis: 'z', bevelSegments: 1, holes: [borderInner]
  });
  const borderMesh = markNamedPart(makeMesh('signal_backing_rim', borderGeo, matBorder));
  borderMesh.position.set(0, L.headCenterY, L.headCenterZ + L.headD * 0.5 - 0.022);
  animGroup.add(borderMesh);
  borderGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.048, {
    segments: 2, smoothness: smooth
  }));
  const housingMesh = markNamedPart(makeMesh('signal_head_housing', housingGeo, matIron));
  housingMesh.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  for (const [mi, myOff] of [[1, L.headH * 0.28], [2, -L.headH * 0.28]]) {
    makeStrutBetween(
      `head_mount_arm_${mi}`,
      [0, L.headCenterY + myOff, -0.02],
      [0, L.headCenterY + myOff, L.headCenterZ - L.headD * 0.38],
      0.026,
      matIron,
      { embed: 0.025, radialSeg: 10, parent: animGroup }
    );
  }

  // Sun-visor arch geometry (watertight C-arch extruded along +Z)
  const makeVisorArchPts = (rIn, rOut, segs = 12) => {
    const pts = [];
    const aStart = -0.18;
    const aEnd = Math.PI + 0.18;
    for (let i = 0; i <= segs; i++) {
      const a = aStart + (i / segs) * (aEnd - aStart);
      pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = aStart + (i / segs) * (aEnd - aStart);
      pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    return pts;
  };
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeVisorArchPts(L.rLens + 0.012, L.rLens + 0.028, 12),
    0.165, 0.004, { axis: 'z', bevelSegments: 1 }
  ));
  const bezelGeo = new THREE.TorusGeometry(L.rLens + 0.008, 0.014, 8, 20);
  const lensDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.96, 0.018],
    [L.rLens * 0.72, 0.036],
    [L.rLens * 0.36, 0.048],
    [0, 0.052]
  ], 18);

  const lensSpecs = isThreeAspect
    ? [
      { id: 'red', y: L.headCenterY + L.lensSpacing, mat: matLensTop },
      { id: 'amber', y: L.headCenterY, mat: matLensMid },
      { id: 'green', y: L.headCenterY - L.lensSpacing, mat: matLensBot }
    ]
    : [
      { id: 'red', y: L.headCenterY + L.lensSpacing * 0.52, mat: matLensTop },
      { id: 'green', y: L.headCenterY - L.lensSpacing * 0.52, mat: matLensBot }
    ];

  const lensFaceZ = L.headCenterZ + L.headD * 0.5 - 0.004;
  for (const spec of lensSpecs) {
    const bezel = makeMesh(`signal_bezel_${spec.id}`, bezelGeo, matBrass);
    bezel.position.set(0, spec.y, lensFaceZ + 0.006);
    animGroup.add(bezel);

    const lens = markNamedPart(makeMesh(`signal_lens_${spec.id}`, lensDomeGeo, spec.mat, false));
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, spec.y, lensFaceZ - 0.008);
    animGroup.add(lens);

    const visor = makeMesh(`signal_visor_${spec.id}`, visorGeo, matIron);
    visor.position.set(0, spec.y + 0.006, lensFaceZ + 0.072);
    visor.rotation.x = 0.08;
    animGroup.add(visor);
  }
  visorGeo.dispose(); bezelGeo.dispose(); lensDomeGeo.dispose();

  // Route ID Number Plate below signal head
  const idPlateY = L.headCenterY - L.headH * 0.5 - 0.22;
  const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.13, 0.024, 0.006, 1, 2.6));
  const idPlateMesh = markNamedPart(makeMesh('signal_id_plate', idPlateGeo, matBorder));
  idPlateMesh.position.set(0, idPlateY, L.rMastTop + 0.024);
  animGroup.add(idPlateMesh);
  idPlateGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_signal_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 56px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIG-04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('signal_id_decal', idPlateMesh, matIdDecal, [0.21, 0.105], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Optional Articulated Semaphore Blade Arm (Hero Asymmetry)
  if (hasSemaphoreArm) {
    const semClampGeo = makeLatheProfile([
      [0, 0],
      [L.rMastTop + 0.032, 0],
      [L.rMastTop + 0.036, 0.045],
      [L.rMastTop + 0.032, 0.09],
      [0, 0.09]
    ], 14);
    const semClamp = makeMesh('semaphore_mast_clamp', semClampGeo, matIron);
    semClamp.position.set(0, L.semPivotY - 0.045, 0);
    animGroup.add(semClamp);
    semClampGeo.dispose();

    makeStrutBetween(
      'semaphore_axle_stub',
      [0, L.semPivotY, 0],
      [L.semPivotX, L.semPivotY, 0],
      0.022,
      matBrass,
      { embed: 0.020, radialSeg: 10, parent: animGroup }
    );

    const semPivot = markNamedPart(mountPivotAtLocal(
      'semaphore_pivot',
      animGroup,
      [L.semPivotX, L.semPivotY, 0],
      {
        role: 'semaphore_arm',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-45, 0] },
        defaultOpenRatio: openAmount
      }
    ));
    const semOffset = makeOffsetGroup(semPivot, 'semaphore_offset', {
      rot: [0, 0, -openAmount * 0.72]
    });

    const bladePts = [
      [0.02, -L.semBladeH * 0.34],
      [-L.semBladeLen, -L.semBladeH * 0.50],
      [-L.semBladeLen - 0.05, 0],
      [-L.semBladeLen, L.semBladeH * 0.50],
      [0.02, L.semBladeH * 0.34]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022, 0.004, {
      axis: 'z', cornerRadius: 0.012, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('semaphore_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, 0, 0.018);
    semOffset.add(bladeMesh);
    bladeGeo.dispose();

    const matBladeDecal = makeCanvasDecal('mat_semaphore_stripe_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(w * 0.18, 0, w * 0.16, h);
      ctx2d.fillRect(w * 0.44, 0, w * 0.08, h);
    }, { width: 256, height: 64, roughness: 0.40, metalness: 0.05 });
    mountSurfaceDecal('semaphore_blade_stripe', bladeMesh, matBladeDecal, [0.46, 0.10], {
      face: '+z',
      offsetUV: [-0.04, 0],
      surfaceOffset: 0.0045,
      parent: semOffset
    });

    const specGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.04, 0.055], [0.16, 0.095], [0.18, -0.045], [0.06, -0.095], [-0.04, -0.045]],
      0.026, 0.005, { axis: 'z', cornerRadius: 0.014, bevelSegments: 1 }
    ));
    const specCounterweight = makeMesh('semaphore_counterweight', specGeo, matIron);
    specCounterweight.position.set(0.02, 0, -0.018);
    semOffset.add(specCounterweight);
    specGeo.dispose();

    const hubCapGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.068, 12);
    const hubCap = makeMesh('semaphore_hub_cap', hubCapGeo, matBrass);
    hubCap.rotation.x = Math.PI / 2;
    semOffset.add(hubCap);
    hubCapGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cabCenterY - 0.04, L.cabCenterZ + 0.01], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mastTopY + 0.20, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, idPlateY, L.rMastTop + 0.045], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh], {
    name: 'col_signal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, housingMesh, shieldMesh, deckMesh], {
    name: 'col_signal_mast',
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