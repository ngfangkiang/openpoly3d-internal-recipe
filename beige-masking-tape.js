// Asset: beige_masking_tape | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow crepe-paper tape roll + kraft core + curved peeled strip + snap-on metal cutter + spare roll
export const meta = {
  id: 'beige_masking_tape',
  name: 'Beige Masking Tape',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'tape', 'masking_tape', 'workshop', 'stationery', 'diy', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the main tape roll for stacking another roll or small workshop prop',
    interior_socket: 'Hollow cardboard core bore for resting brushes, pencils, or spindle rods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_beige',
      options: ['classic_beige', 'painter_cream', 'kraft_workshop']
    },
    tapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.12,
      max: 0.24,
      step: 0.02
    },
    peelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.14,
      max: 0.36,
      step: 0.02
    },
    hasCutterClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpareRoll: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Beige Masking Tape',
      values: { colorway: 'classic_beige', tapeWidth: 0.16, peelLength: 0.24, hasCutterClip: true, hasSpareRoll: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Narrow Roll',
      values: { colorway: 'painter_cream', tapeWidth: 0.12, peelLength: 0.14, hasCutterClip: false, hasSpareRoll: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Pro Workshop Set',
      values: { colorway: 'kraft_workshop', tapeWidth: 0.24, peelLength: 0.36, hasCutterClip: true, hasSpareRoll: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bench Guide Tape',
      values: { colorway: 'painter_cream', tapeWidth: 0.18, peelLength: 0.26, hasCutterClip: true, hasSpareRoll: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual Roll No Cutter',
      values: { colorway: 'classic_beige', tapeWidth: 0.20, peelLength: 0.30, hasCutterClip: false, hasSpareRoll: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'workshop_utility_knife',
    'wooden_paint_brush_set',
    'kraft_cardboard_box',
    'carpenter_measuring_tape'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'painter_cream', 'kraft_workshop'], 'classic_beige');
  const tapeWidth = clamp(options.tapeWidth, 0.12, 0.24, 0.16);
  const peelLength = clamp(options.peelLength, 0.14, 0.36, 0.24);
  const hasCutterClip = options.hasCutterClip !== undefined ? Boolean(options.hasCutterClip) : true;
  const hasSpareRoll = options.hasSpareRoll !== undefined ? Boolean(options.hasSpareRoll) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, tapeWidth, peelLength, hasCutterClip, hasSpareRoll, nightMode, scale: scaleVal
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
    classic_beige: {
      tape: '#E5D3B3',
      adhesive: '#D6BE96',
      core: '#A67B51',
      print: '#B84A39',
      steel: '#B8C4D0',
      blade: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    painter_cream: {
      tape: '#EFE4CE',
      adhesive: '#DECBA8',
      core: '#B58D63',
      print: '#2F6FD6',
      steel: '#9AA7B5',
      blade: '#2E343E',
      brass: '#C98A4B',
      glow: '#00E5FF'
    },
    kraft_workshop: {
      tape: '#D8BE94',
      adhesive: '#C5A778',
      core: '#855E3A',
      print: '#3B7A57',
      steel: '#7B8A82',
      blade: '#343B42',
      brass: '#E0AF48',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;

  const S = scaleVal;
  const tapeH = tapeWidth * S;
  const rRollOut = 0.21 * S;
  const rCoreOut = 0.108 * S;
  const rTapeIn = rCoreOut - 0.004 * S;
  const rCoreIn = 0.088 * S;
  const peelLen = peelLength * S;
  const stripThick = 0.009 * S;
  const peelTheta = 0.28;
  const rSpareOut = 0.145 * S;
  const rSpareCoreOut = 0.078 * S;
  const rSpareCoreIn = 0.064 * S;
  const spareH = Math.max(0.10 * S, tapeH * 0.72);
  const spareX = -(rRollOut + rSpareOut + 0.032 * S);
  const spareZ = -0.055 * S;

  const L = strictLayout({
    S, tapeH, rRollOut, rCoreOut, rTapeIn, rCoreIn,
    peelLen, stripThick, peelTheta,
    rSpareOut, rSpareCoreOut, rSpareCoreIn, spareH, spareX, spareZ,
    hasCutterClip, hasSpareRoll
  });

  const matTape = makeMat('mat_tape_crepe', 'primary_surface', {
    color: pal.tape,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matAdhesive = makeMat('mat_tape_adhesive', 'secondary_trim', {
    color: pal.adhesive,
    roughness: 0.36,
    metalness: 0.04
  });
  const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
    color: pal.core,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.45
  });
  const matPrint = makeMat('mat_core_print', 'cloth_accent', {
    color: pal.print,
    roughness: 0.72,
    metalness: 0.02
  });
  const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_cutter_blade', 'metal_hardware', {
    color: pal.blade,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_guide_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    if (matByName.mat_tape_crepe) matByName.mat_tape_crepe.color.set(p.tape);
    if (matByName.mat_tape_adhesive) matByName.mat_tape_adhesive.color.set(p.adhesive);
    if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
    if (matByName.mat_core_print) matByName.mat_core_print.color.set(p.print);
    if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.steel);
    if (matByName.mat_cutter_blade) matByName.mat_cutter_blade.color.set(p.blade);
    if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
    if (matByName.mat_guide_glow) {
      matByName.mat_guide_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_guide_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_guide_glow, p.glow, 1.35);
    }
  });

  const makeRingLathe = (rIn, rOut, yBot, yTop, bev, segs) => makeLatheProfile([
    [rIn + bev, yBot],
    [rOut - bev, yBot],
    [rOut, yBot + bev],
    [rOut, yTop - bev],
    [rOut - bev, yTop],
    [rIn + bev, yTop],
    [rIn, yTop - bev],
    [rIn, yBot + bev],
    [rIn + bev, yBot]
  ], segs, null, 42);

  const mainRollGroup = makeGroup('main_tape_roll_group');
  animGroup.add(mainRollGroup);

  const rollGeo = makeRingLathe(L.rTapeIn, L.rRollOut, 0, L.tapeH, 0.005 * S, 36);
  const rollMesh = markNamedPart(makeMesh('tape_roll_body', rollGeo, matTape));
  mainRollGroup.add(rollMesh);
  rollGeo.dispose();

  const coreGeo = makeRingLathe(L.rCoreIn, L.rCoreOut, 0.006 * S, L.tapeH - 0.006 * S, 0.003 * S, 32);
  const coreMesh = markNamedPart(makeMesh('tape_cardboard_core', coreGeo, matCore));
  mainRollGroup.add(coreMesh);
  coreGeo.dispose();

  const coreRimGeo = new THREE.TorusGeometry((L.rCoreIn + L.rCoreOut) * 0.5, 0.0065 * S, 8, 32);
  const coreRimTop = makeMesh('tape_core_rim_top', coreRimGeo, matCore);
  coreRimTop.rotation.x = Math.PI / 2;
  coreRimTop.position.y = L.tapeH - 0.006 * S;
  mainRollGroup.add(coreRimTop);

  const coreRimBot = makeMesh('tape_core_rim_bot', coreRimGeo, matCore);
  coreRimBot.rotation.x = Math.PI / 2;
  coreRimBot.position.y = 0.006 * S;
  mainRollGroup.add(coreRimBot);
  coreRimGeo.dispose();

  const innerStripeGeo = makeRingLathe(L.rCoreIn - 0.003 * S, L.rCoreIn + 0.003 * S, L.tapeH * 0.36, L.tapeH * 0.64, 0.0015 * S, 28);
  const innerStripe = makeMesh('tape_core_inner_stripe', innerStripeGeo, matPrint);
  mainRollGroup.add(innerStripe);
  innerStripeGeo.dispose();

  for (const [rIdx, frac] of [[1, 0.28], [2, 0.56], [3, 0.82]]) {
    const rRidge = L.rTapeIn + (L.rRollOut - L.rTapeIn) * frac;
    const ridgeGeo = new THREE.TorusGeometry(rRidge, 0.0032 * S, 6, 32);
    const ridge = makeMesh(`tape_wound_ridge_${rIdx}`, ridgeGeo, matAdhesive);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.y = L.tapeH + 0.001 * S;
    mainRollGroup.add(ridge);
    ridgeGeo.dispose();
  }

  const peelStartX = (L.rRollOut - 0.004 * S) * Math.sin(L.peelTheta);
  const peelStartZ = (L.rRollOut - 0.004 * S) * Math.cos(L.peelTheta);
  const tanX = Math.cos(L.peelTheta);
  const tanZ = -Math.sin(L.peelTheta);
  const outX = Math.sin(L.peelTheta);
  const outZ = Math.cos(L.peelTheta);
  const midY = L.tapeH * 0.5;

  const peelPts = [];
  const peelSamples = 7;
  for (let i = 0; i <= peelSamples; i++) {
    const t = i / peelSamples;
    const fwd = t * L.peelLen;
    const archOut = Math.sin(t * Math.PI * 0.85) * 0.028 * S + t * t * 0.022 * S;
    const tipWave = t > 0.7 ? Math.pow((t - 0.7) / 0.3, 2) * 0.014 * S : 0;
    peelPts.push([
      peelStartX + tanX * fwd + outX * (archOut + tipWave),
      midY + Math.sin(t * Math.PI) * 0.003 * S,
      peelStartZ + tanZ * fwd + outZ * (archOut + tipWave)
    ]);
  }

  const stripHalfH = L.tapeH * 0.46;
  const stripHalfT = L.stripThick * 0.5;
  const peelGeo = makeTaperedTube(peelPts, stripHalfT, 18, 8, {
    profile: 'strap',
    aspect: stripHalfH / stripHalfT,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const peelMesh = markNamedPart(makeMesh('tape_peel_strip', peelGeo, matTape));
  mainRollGroup.add(peelMesh);
  peelGeo.dispose();

  const adhesivePts = peelPts.slice(1).map((p) => [
    p[0] - outX * 0.0055 * S,
    p[1],
    p[2] - outZ * 0.0055 * S
  ]);
  const adhesiveGeo = makeTaperedTube(adhesivePts, stripHalfT * 0.55, 14, 6, {
    profile: 'strap',
    aspect: (stripHalfH * 0.88) / (stripHalfT * 0.55),
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const adhesiveMesh = makeMesh('tape_adhesive_sheen_strip', adhesiveGeo, matAdhesive);
  mainRollGroup.add(adhesiveMesh);
  adhesiveGeo.dispose();

  const seamRidgeGeo = makeRoundedBox(0.011 * S, L.tapeH * 0.94, 0.011 * S, 0.003 * S, 1, 2.5);
  const seamRidge = makeMesh('tape_peel_seam_ridge', seamRidgeGeo, matAdhesive);
  seamRidge.position.set(L.rRollOut * Math.sin(L.peelTheta), midY, L.rRollOut * Math.cos(L.peelTheta));
  seamRidge.rotation.y = L.peelTheta;
  mainRollGroup.add(seamRidge);
  seamRidgeGeo.dispose();

  const tipPt = peelPts[peelPts.length - 1];
  const prevPt = peelPts[peelPts.length - 2];
  const tipAngleY = Math.atan2(tipPt[0] - prevPt[0], tipPt[2] - prevPt[2]);

  const tipGroup = makeGroup('tape_tip_group');
  tipGroup.position.set(tipPt[0], tipPt[1], tipPt[2]);
  tipGroup.rotation.y = tipAngleY;
  mainRollGroup.add(tipGroup);

  const foldGeo = makeRoundedBox(0.012 * S, L.tapeH * 0.34, 0.024 * S, 0.003 * S, 1, 2.4);
  const starterFold = markNamedPart(makeMesh('tape_starter_fold', foldGeo, matTape));
  starterFold.position.set(0.009 * S, L.tapeH * 0.24, -0.008 * S);
  starterFold.rotation.set(0.18, 0.24, -0.22);
  tipGroup.add(starterFold);
  foldGeo.dispose();

  const toothPts = [[0, -0.011 * S], [0.014 * S, 0], [0, 0.011 * S]];
  const tearToothGeo = makeFaceted(makeBeveledExtrude(toothPts, L.stripThick * 0.85, 0.0015 * S, { axis: 'x', bevelSegments: 1 }));
  for (const [ti, yFrac] of [[1, -0.28], [2, 0.0], [3, 0.28]]) {
    const tooth = makeMesh(`tape_tear_tooth_${ti}`, tearToothGeo, matTape);
    tooth.position.set(0, L.tapeH * yFrac, -0.002 * S);
    tooth.rotation.y = -Math.PI / 2;
    tipGroup.add(tooth);
  }
  tearToothGeo.dispose();

  const bellyBandPts = [];
  for (let i = 0; i <= 10; i++) {
    const ang = Math.PI * 0.72 + (i / 10) * Math.PI * 0.78;
    const rBand = L.rRollOut + 0.003 * S;
    bellyBandPts.push([rBand * Math.sin(ang), midY, rBand * Math.cos(ang)]);
  }
  const bellyBandGeo = makeTaperedTube(bellyBandPts, 0.0038 * S, 18, 6, {
    profile: 'strap',
    aspect: (L.tapeH * 0.28) / (0.0038 * S),
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const bellyBand = markNamedPart(makeMesh('tape_belly_band', bellyBandGeo, matPrint));
  mainRollGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const tagTheta = -0.78;
  const tagGroup = makeGroup('tape_brand_tag_group');
  tagGroup.rotation.y = tagTheta;
  mainRollGroup.add(tagGroup);

  const tagW = 0.115 * S;
  const tagH = Math.min(L.tapeH * 0.72, 0.095 * S);
  const tagD = 0.016 * S;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 1, 2.8));
  const tagMesh = markNamedPart(makeMesh('tape_brand_tag', tagGeo, matCore));
  tagMesh.position.set(0, midY, L.rRollOut + 0.004 * S);
  tagGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_tape_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4E8D1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#B84A39';
    ctx2d.fillRect(16, 16, w - 32, 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASKING PRO', w * 0.5, 29, w - 44);
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('48mm CREPE', w * 0.5, 74, w - 40);
    ctx2d.fillStyle = '#6E4726';
    for (let tick = 0; tick < 9; tick++) {
      const tx = 24 + tick * ((w - 48) / 8);
      const th = tick % 2 === 0 ? 14 : 8;
      ctx2d.fillRect(tx - 1.5, h - 16 - th, 3, th);
    }
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
  mountSurfaceDecal('tape_brand_decal', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: tagGroup
  });

  const glowMarkerGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const glowMarker = makeMesh('tape_glow_marker', glowMarkerGeo, matGlow, false);
  glowMarker.position.set(tagW * 0.42, midY + tagH * 0.48, L.rRollOut + 0.006 * S);
  tagGroup.add(glowMarker);
  glowMarkerGeo.dispose();

  if (L.hasCutterClip) {
    const cutterGroup = makeGroup('cutter_clip_group');
    cutterGroup.rotation.y = L.peelTheta - 0.16;
    mainRollGroup.add(cutterGroup);

    const clipW = 0.056 * S;
    const bridgeD = (L.rRollOut - L.rCoreIn) + 0.036 * S;
    const bridgeZ = (L.rRollOut + L.rCoreIn) * 0.5 + 0.003 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(clipW, 0.018 * S, bridgeD, 0.005 * S, 1, 2.8));
    const bridgeMesh = markNamedPart(makeMesh('cutter_bridge_arch', bridgeGeo, matSteel));
    bridgeMesh.position.set(0, L.tapeH + 0.011 * S, bridgeZ);
    cutterGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const outerCheekH = L.tapeH * 0.84;
    const outerCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(clipW * 1.08, outerCheekH, 0.016 * S, 0.004 * S, 1, 2.8));
    const outerCheek = markNamedPart(makeMesh('cutter_outer_cheek', outerCheekGeo, matSteel));
    outerCheek.position.set(0, L.tapeH - outerCheekH * 0.5 + 0.012 * S, L.rRollOut + 0.013 * S);
    cutterGroup.add(outerCheek);
    outerCheekGeo.dispose();

    const innerCheekH = L.tapeH * 0.62;
    const innerCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(clipW * 0.88, innerCheekH, 0.014 * S, 0.004 * S, 1, 2.8));
    const innerCheek = makeMesh('cutter_inner_cheek', innerCheekGeo, matSteel);
    innerCheek.position.set(0, L.tapeH - innerCheekH * 0.5 + 0.010 * S, L.rCoreIn - 0.007 * S);
    cutterGroup.add(innerCheek);
    innerCheekGeo.dispose();

    const bladeBarH = L.tapeH * 0.78;
    const bladeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, bladeBarH, 0.028 * S, 0.003 * S, 1, 3.0));
    const bladeBar = markNamedPart(makeMesh('cutter_blade_bar', bladeBarGeo, matBlade));
    bladeBar.position.set(clipW * 0.56, L.tapeH - bladeBarH * 0.5 + 0.006 * S, L.rRollOut + 0.022 * S);
    bladeBar.rotation.y = 0.24;
    cutterGroup.add(bladeBar);
    bladeBarGeo.dispose();

    const metalToothGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      [[0, -0.0075 * S], [0.012 * S, 0], [0, 0.0075 * S]],
      0.006 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }
    )));
    for (let k = 0; k < 5; k++) {
      const fracY = -0.34 + (k / 4) * 0.68;
      const mTooth = makeMesh(`cutter_tooth_${k + 1}`, metalToothGeo, matBlade);
      mTooth.position.set(clipW * 0.66, L.tapeH - bladeBarH * 0.5 + 0.006 * S + bladeBarH * fracY, L.rRollOut + 0.026 * S);
      mTooth.rotation.y = 0.24;
      cutterGroup.add(mTooth);
    }
    metalToothGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [rIdx, ry] of [[1, L.tapeH * 0.78], [2, L.tapeH * 0.34]]) {
      const rivet = makeMesh(`cutter_rivet_${rIdx}`, rivetGeo, matBrass);
      rivet.position.set(-clipW * 0.22, ry, L.rRollOut + 0.021 * S);
      cutterGroup.add(rivet);
    }
    rivetGeo.dispose();

    const ledGeo = makeRoundedBox(clipW * 0.56, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.4);
    const ledStrip = makeMesh('cutter_led_strip', ledGeo, matGlow, false);
    ledStrip.position.set(0, L.tapeH + 0.022 * S, L.rRollOut - 0.016 * S);
    cutterGroup.add(ledStrip);
    ledGeo.dispose();
  }

  let spareRollGroup = null;
  if (L.hasSpareRoll) {
    spareRollGroup = makeGroup('spare_tape_roll_group');
    spareRollGroup.position.set(L.spareX, 0, L.spareZ);
    animGroup.add(spareRollGroup);

    const sRollGeo = makeRingLathe(L.rSpareCoreOut - 0.003 * S, L.rSpareOut, 0, L.spareH, 0.004 * S, 32);
    const sRoll = markNamedPart(makeMesh('spare_tape_roll', sRollGeo, matTape));
    spareRollGroup.add(sRoll);
    sRollGeo.dispose();

    const sCoreGeo = makeRingLathe(L.rSpareCoreIn, L.rSpareCoreOut, 0.005 * S, L.spareH - 0.005 * S, 0.0025 * S, 28);
    const sCore = makeMesh('spare_cardboard_core', sCoreGeo, matCore);
    spareRollGroup.add(sCore);
    sCoreGeo.dispose();

    const sStripeGeo = makeRingLathe(L.rSpareCoreIn - 0.0025 * S, L.rSpareCoreIn + 0.0025 * S, L.spareH * 0.35, L.spareH * 0.65, 0.0012 * S, 24);
    const sStripe = makeMesh('spare_core_stripe', sStripeGeo, matPrint);
    spareRollGroup.add(sStripe);
    sStripeGeo.dispose();

    for (const [si, frac] of [[1, 0.35], [2, 0.72]]) {
      const rSRidge = L.rSpareCoreOut + (L.rSpareOut - L.rSpareCoreOut) * frac;
      const sRidgeGeo = new THREE.TorusGeometry(rSRidge, 0.0026 * S, 6, 28);
      const sRidge = makeMesh(`spare_wound_ridge_${si}`, sRidgeGeo, matAdhesive);
      sRidge.rotation.x = Math.PI / 2;
      sRidge.position.y = L.spareH + 0.001 * S;
      spareRollGroup.add(sRidge);
      sRidgeGeo.dispose();
    }

    const sTabGeo = makeRoundedBox(0.036 * S, L.spareH * 0.90, 0.008 * S, 0.0025 * S, 1, 2.4);
    const sTab = makeMesh('spare_peel_tab', sTabGeo, matTape);
    sTab.position.set(L.rSpareOut * 0.74, L.spareH * 0.5, L.rSpareOut * 0.72);
    sTab.rotation.y = -0.62;
    spareRollGroup.add(sTab);
    sTabGeo.dispose();

    const sBadgeGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.006 * S, 12);
    const sBadge = makeMesh('spare_size_badge', sBadgeGeo, matBrass);
    sBadge.position.set(-L.rSpareOut * 0.62, L.spareH + 0.004 * S, L.rSpareOut * 0.38);
    spareRollGroup.add(sBadge);
    sBadgeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.tapeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.tapeH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider(mainRollGroup, {
    name: 'col_tape_roll_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (spareRollGroup) {
    addAutoCollider(spareRollGroup, {
      name: 'col_tape_roll_spare',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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