// Asset: duct_tape_roll | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial stylized vinyl-chibi duct tape roll with spiral kraft core, woven layers, peeled tail, and snap-on serrated dispenser clip.
export const meta = {
  id: 'duct_tape_roll',
  name: 'Industrial Duct Tape Roll',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_pickup', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['duct_tape', 'tape', 'crafting', 'resource', 'workshop', 'industrial', 'repair', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the tape roll rim for stacking spare rolls or small workshop tools',
    pickup_center: 'Geometric center of the duct tape roll for handheld pickup or inventory attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'hazard_yellow', 'tactical_olive', 'crimson_rescue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.085,
      min: 0.045,
      max: 0.115,
      step: 0.01
    },
    tapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.125,
      min: 0.09,
      max: 0.17,
      step: 0.01
    },
    hasTearClip: {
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
      label: 'Standard Silver Roll',
      values: { colorway: 'classic_silver', accentColor: '', rollThickness: 0.085, tapeWidth: 0.125, hasTearClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Nearly Empty Field Roll',
      values: { colorway: 'tactical_olive', accentColor: '', rollThickness: 0.045, tapeWidth: 0.095, hasTearClip: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Heavy-Duty Roll',
      values: { colorway: 'hazard_yellow', accentColor: '', rollThickness: 0.115, tapeWidth: 0.165, hasTearClip: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hi-Vis Rescue Roll',
      values: { colorway: 'crimson_rescue', accentColor: '#00E5FF', rollThickness: 0.090, tapeWidth: 0.130, hasTearClip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Hazard Roll',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', rollThickness: 0.075, tapeWidth: 0.155, hasTearClip: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'workshop_claw_hammer',
    'heavy_adjustable_wrench',
    'industrial_toolbox_case',
    'braided_utility_rope_coil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'hazard_yellow', 'tactical_olive', 'crimson_rescue'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollThickness = clamp(options.rollThickness, 0.045, 0.115, 0.085);
  const tapeWidth = clamp(options.tapeWidth, 0.09, 0.17, 0.125);
  const hasTearClip = options.hasTearClip !== undefined ? Boolean(options.hasTearClip) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, rollThickness, tapeWidth, hasTearClip, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_silver: { tape: '#B8C0C8', tapeEdge: '#8D96A0', core: '#B88652', coreRim: '#996A3B', clip: '#E0682A', metal: '#B8C4D0', glow: '#00E5FF' },
    hazard_yellow:  { tape: '#E6B830', tapeEdge: '#BD9220', core: '#A87846', coreRim: '#875B30', clip: '#353C46', metal: '#A8B4C0', glow: '#FF9E2C' },
    tactical_olive: { tape: '#526B4A', tapeEdge: '#3D5237', core: '#AE8050', coreRim: '#8C6238', clip: '#C99842', metal: '#58626E', glow: '#FF9E2C' },
    crimson_rescue: { tape: '#C93B4B', tapeEdge: '#9E2B38', core: '#C2925E', coreRim: '#9E7142', clip: '#E8EEF4', metal: '#B8C4D0', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rCoreInner = 0.072 * S;
  const rCoreOuter = 0.086 * S;
  const rRollOuter = rCoreOuter + rollThickness * S;
  const tapeH = tapeWidth * S;
  const peelAng = 0.42;
  const clipAng = -0.58;
  const backAng = Math.PI * 0.86;

  const L = strictLayout({
    S, rCoreInner, rCoreOuter, rRollOuter, tapeH,
    rollThick: rollThickness * S,
    peelAng, clipAng, backAng,
    hasTearClip: hasTearClip ? 1 : 0
  });

  const matTape = makeMat('mat_tape_surface', 'primary_surface', {
    color: pal.tape, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.32,
    microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
  });
  const matTapeEdge = makeMat('mat_tape_edge', 'secondary_trim', {
    color: pal.tapeEdge, roughness: 0.58, metalness: 0.06, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
    color: pal.core, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matCoreRim = makeMat('mat_cardboard_rim', 'wood_natural', {
    color: pal.coreRim, roughness: 0.84, metalness: 0.0, microKind: 'wood'
  });
  const matAdhesive = makeMat('mat_tape_adhesive', 'cloth_accent', {
    color: '#EDE8DC', roughness: 0.16, metalness: 0.02
  });
  const matClip = makeMat('mat_clip_housing', 'secondary_trim', {
    color: pal.clip, roughness: 0.46, metalness: 0.08
  });
  const matMetal = makeMat('mat_clip_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_safety_glow', 'emissive_core', {
    color: glowHex, roughness: 0.20, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tape_surface) matByName.mat_tape_surface.color.set(p.tape);
    if (matByName.mat_tape_edge) matByName.mat_tape_edge.color.set(p.tapeEdge);
    if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
    if (matByName.mat_cardboard_rim) matByName.mat_cardboard_rim.color.set(p.coreRim);
    if (matByName.mat_clip_housing) matByName.mat_clip_housing.color.set(p.clip);
    if (matByName.mat_clip_metal) matByName.mat_clip_metal.color.set(p.metal);
    if (matByName.mat_safety_glow) {
      matByName.mat_safety_glow.color.set(g);
      setDayEmissive(matByName.mat_safety_glow, g, 0.14);
      setNightEmissive(matByName.mat_safety_glow, g, 1.35);
    }
  });

  const bev = 0.003 * S;
  const coreGeo = makeLatheProfile([
    [L.rCoreInner + bev, 0],
    [L.rCoreOuter - bev, 0],
    [L.rCoreOuter, bev],
    [L.rCoreOuter, L.tapeH - bev],
    [L.rCoreOuter - bev, L.tapeH],
    [L.rCoreInner + bev, L.tapeH],
    [L.rCoreInner, L.tapeH - bev],
    [L.rCoreInner, bev],
    [L.rCoreInner + bev, 0]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('tape_cardboard_core', coreGeo, matCore)));
  coreGeo.dispose();

  const rimR1 = L.rCoreInner + 0.002 * S;
  const rimR2 = L.rCoreOuter - 0.002 * S;
  const coreRimTopGeo = makeLatheProfile([
    [rimR1, L.tapeH - 0.001 * S],
    [rimR2, L.tapeH - 0.001 * S],
    [rimR2 - 0.0015 * S, L.tapeH + 0.0025 * S],
    [rimR1 + 0.0015 * S, L.tapeH + 0.0025 * S],
    [rimR1, L.tapeH - 0.001 * S]
  ], 22);
  animGroup.add(makeMesh('tape_core_rim_top', coreRimTopGeo, matCoreRim));
  coreRimTopGeo.dispose();

  const coreRimBotGeo = makeLatheProfile([
    [rimR1, 0.001 * S],
    [rimR2, 0.001 * S],
    [rimR2 - 0.0015 * S, 0.004 * S],
    [rimR1 + 0.0015 * S, 0.004 * S],
    [rimR1, 0.001 * S]
  ], 22);
  animGroup.add(makeMesh('tape_core_rim_bot', coreRimBotGeo, matCoreRim));
  coreRimBotGeo.dispose();

  for (const [si, startDeg] of [[1, 0], [2, 180]]) {
    const spiralGeo = wrapRibbonOnSurface(L.rCoreInner - 0.0015 * S, 0.010 * S, L.tapeH - 0.010 * S, {
      turns: 0.75, samples: 16, thickness: 0.0025 * S, width: 0.0045 * S, embed: 0, startDeg, profile: 'strap'
    });
    animGroup.add(makeMesh(`tape_core_spiral_${si}`, spiralGeo, matCoreRim));
    spiralGeo.dispose();
  }

  const rIn = L.rCoreOuter - 0.0025 * S;
  const rOut = L.rRollOuter;
  const tBev = 0.005 * S;
  const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rIn, 0.002 * S],
    [rOut - tBev, 0.002 * S],
    [rOut, 0.002 * S + tBev],
    [rOut + 0.002 * S, L.tapeH * 0.5],
    [rOut, L.tapeH - 0.002 * S - tBev],
    [rOut - tBev, L.tapeH - 0.002 * S],
    [rIn, L.tapeH - 0.002 * S],
    [rIn, 0.002 * S]
  ], 28));
  animGroup.add(markNamedPart(makeMesh('tape_wound_body', bodyGeo, matTape)));
  bodyGeo.dispose();

  const layerFracs = [0.24, 0.50, 0.76];
  for (const [idx, frac] of layerFracs.entries()) {
    const rRing = L.rCoreOuter + L.rollThick * frac;
    const wRing = Math.max(0.003 * S, L.rollThick * 0.08);
    const topRingGeo = makeLatheProfile([
      [rRing - wRing * 0.5, L.tapeH - 0.003 * S],
      [rRing + wRing * 0.5, L.tapeH - 0.003 * S],
      [rRing + wRing * 0.35, L.tapeH + 0.0015 * S],
      [rRing - wRing * 0.35, L.tapeH + 0.0015 * S],
      [rRing - wRing * 0.5, L.tapeH - 0.003 * S]
    ], 24);
    animGroup.add(makeMesh(`tape_layer_ring_top_${idx + 1}`, topRingGeo, matTapeEdge));
    topRingGeo.dispose();

    if (idx < 2) {
      const botRingGeo = makeLatheProfile([
        [rRing - wRing * 0.5, 0.003 * S],
        [rRing + wRing * 0.5, 0.003 * S],
        [rRing + wRing * 0.35, 0.0005 * S],
        [rRing - wRing * 0.35, 0.0005 * S],
        [rRing - wRing * 0.5, 0.003 * S]
      ], 22);
      animGroup.add(makeMesh(`tape_layer_ring_bot_${idx + 1}`, botRingGeo, matTapeEdge));
      botRingGeo.dispose();
    }
  }

  const bandY0 = L.tapeH * 0.76;
  const bandY1 = L.tapeH * 0.85;
  const safetyBandGeo = makeLatheProfile([
    [L.rRollOuter - 0.001 * S, bandY0],
    [L.rRollOuter + 0.0035 * S, bandY0 + 0.001 * S],
    [L.rRollOuter + 0.0035 * S, bandY1 - 0.001 * S],
    [L.rRollOuter - 0.001 * S, bandY1],
    [L.rRollOuter - 0.001 * S, bandY0]
  ], 26);
  animGroup.add(markNamedPart(makeMesh('tape_reflective_band', safetyBandGeo, matGlow, false)));
  safetyBandGeo.dispose();

  const nx = Math.sin(L.peelAng), nz = Math.cos(L.peelAng);
  const tx = Math.cos(L.peelAng), tz = -Math.sin(L.peelAng);
  const evalTailPt = (rOff, tDist, yVal) => [
    nx * (L.rRollOuter + rOff) + tx * tDist,
    yVal,
    nz * (L.rRollOuter + rOff) + tz * tDist
  ];
  const tailY = L.tapeH * 0.5;
  const tailPts = [
    evalTailPt(-0.005 * S, 0.000 * S, tailY),
    evalTailPt(0.001 * S, 0.026 * S, tailY),
    evalTailPt(0.008 * S, 0.056 * S, tailY),
    evalTailPt(0.020 * S, 0.086 * S, tailY),
    evalTailPt(0.038 * S, 0.112 * S, tailY)
  ];
  const tailThick = 0.006 * S;
  const tailGeo = makeTaperedTube(tailPts, tailThick * 0.5, 16, 8, {
    profile: 'rect',
    aspect: (L.tapeH * 0.92) / tailThick,
    normalHint: [0, 1, 0],
    squareness: 0.88
  });
  animGroup.add(markNamedPart(makeMesh('tape_peel_tail', tailGeo, matTape)));
  tailGeo.dispose();

  const adhPts = [
    evalTailPt(-0.0022 * S, 0.026 * S, tailY),
    evalTailPt(0.0046 * S, 0.056 * S, tailY),
    evalTailPt(0.0166 * S, 0.086 * S, tailY),
    evalTailPt(0.0346 * S, 0.110 * S, tailY)
  ];
  const adhThick = 0.0026 * S;
  const adhGeo = makeTaperedTube(adhPts, adhThick * 0.5, 14, 6, {
    profile: 'rect',
    aspect: (L.tapeH * 0.84) / adhThick,
    normalHint: [0, 1, 0],
    squareness: 0.85
  });
  animGroup.add(makeMesh('tape_peel_adhesive', adhGeo, matAdhesive, false));
  adhGeo.dispose();

  const seamGeo = makeRoundedBox(0.009 * S, L.tapeH * 0.94, 0.009 * S, 0.003 * S, 1, 2.5);
  const seamMesh = makeMesh('tape_peel_seam', seamGeo, matTapeEdge);
  seamMesh.position.set(nx * (L.rRollOuter - 0.001 * S), tailY, nz * (L.rRollOuter - 0.001 * S));
  seamMesh.rotation.y = L.peelAng;
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const dogEarGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.0075 * S, 0.0025 * S, 1, 2.4);
  const dogEar = makeMesh('tape_peel_dogear', dogEarGeo, matAdhesive);
  const tipPos = tailPts[tailPts.length - 1];
  dogEar.position.set(tipPos[0] - nx * 0.004 * S, L.tapeH * 0.80, tipPos[2] - nz * 0.004 * S);
  dogEar.rotation.set(0.22, L.peelAng + 0.38, -0.35);
  animGroup.add(dogEar);
  dogEarGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_tape_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B830';
    ctx2d.fillRect(22, 22, w - 44, 34);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HD-500 DUCT', w * 0.5, 40, w - 56);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, 82, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    for (let i = 0; i < 12; i++) {
      const bw = (i % 3 === 0) ? 7 : 4;
      ctx2d.fillRect(36 + i * 16, 102, bw, 22);
    }
  }, { width: 256, height: 144, roughness: 0.36, metalness: 0.08 });

  const backBadgeGroup = makeGroup('tape_back_badge_group');
  backBadgeGroup.rotation.y = L.backAng;
  animGroup.add(backBadgeGroup);
  const badgeH = L.tapeH * 0.52;
  const badgeW = 0.086 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.010 * S, 0.003 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('tape_back_badge', badgeGeo, matTapeEdge));
  badgeMesh.position.set(0, L.tapeH * 0.44, L.rRollOuter + 0.002 * S);
  backBadgeGroup.add(badgeMesh);
  badgeGeo.dispose();

  mountSurfaceDecal('tape_back_spec_decal', badgeMesh, matBackDecal, [badgeW * 0.88, badgeH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: backBadgeGroup
  });

  const coreBadgeGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.024 * S, 0.002 * S, 1, 2.4);
  const coreBadge = makeMesh('tape_top_seal_tab', coreBadgeGeo, matClip);
  const sealR = L.rCoreOuter + L.rollThick * 0.52;
  coreBadge.position.set(Math.sin(L.backAng) * sealR, L.tapeH + 0.002 * S, Math.cos(L.backAng) * sealR);
  coreBadge.rotation.y = L.backAng;
  animGroup.add(coreBadge);
  coreBadgeGeo.dispose();

  if (hasTearClip) {
    const clipGroup = makeGroup('tape_dispenser_clip_group');
    clipGroup.rotation.y = L.clipAng;
    animGroup.add(clipGroup);

    const hookH = L.tapeH * 0.62;
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, hookH, 0.016 * S, 0.005 * S, 1, 2.5));
    const hookMesh = makeMesh('clip_core_hook', hookGeo, matClip);
    hookMesh.position.set(0, L.tapeH - hookH * 0.5 + 0.008 * S, L.rCoreInner - 0.005 * S);
    clipGroup.add(hookMesh);
    hookGeo.dispose();

    const bridgeLen = (L.rRollOuter - L.rCoreInner) + 0.036 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, bridgeLen, 0.006 * S, 1, 2.5));
    const bridgeMesh = markNamedPart(makeMesh('clip_top_bridge', bridgeGeo, matClip));
    bridgeMesh.position.set(0, L.tapeH + 0.008 * S, (L.rCoreInner + L.rRollOuter) * 0.5 + 0.006 * S);
    clipGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const housingH = L.tapeH * 0.86;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, housingH, 0.022 * S, 0.006 * S, 1, 2.5));
    const housingMesh = markNamedPart(makeMesh('clip_outer_housing', housingGeo, matClip));
    housingMesh.position.set(0, L.tapeH * 0.55, L.rRollOuter + 0.012 * S);
    clipGroup.add(housingMesh);
    housingGeo.dispose();

    const toothCount = 6;
    const bladeH = housingH * 0.82;
    const bladePts = [[-0.006 * S, -bladeH * 0.5], [0.004 * S, -bladeH * 0.5]];
    for (let i = 0; i < toothCount; i++) {
      const y0 = -bladeH * 0.5 + (i / toothCount) * bladeH;
      const yMid = -bladeH * 0.5 + ((i + 0.5) / toothCount) * bladeH;
      const y1 = -bladeH * 0.5 + ((i + 1) / toothCount) * bladeH;
      bladePts.push([0.004 * S, y0], [0.013 * S, yMid], [0.004 * S, y1]);
    }
    bladePts.push([-0.006 * S, bladeH * 0.5]);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
    const bladeMesh = markNamedPart(makeMesh('clip_serrated_blade', bladeGeo, matMetal));
    bladeMesh.position.set(0.026 * S, L.tapeH * 0.55, L.rRollOuter + 0.014 * S);
    clipGroup.add(bladeMesh);
    bladeGeo.dispose();

    const rollerH = housingH * 0.72;
    const rollerGeo = makeLatheProfile([
      [0, -rollerH * 0.5], [0.007 * S, -rollerH * 0.5],
      [0.007 * S, rollerH * 0.5], [0, rollerH * 0.5]
    ], 12);
    const rollerMesh = makeMesh('clip_guide_roller', rollerGeo, matMetal);
    rollerMesh.position.set(-0.024 * S, L.tapeH * 0.55, L.rRollOuter + 0.008 * S);
    clipGroup.add(rollerMesh);
    rollerGeo.dispose();

    const capGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.5);
    for (const [ci, sy] of [[1, 1], [2, -1]]) {
      const cap = makeMesh(`clip_roller_flange_${ci}`, capGeo, matMetal);
      cap.position.set(-0.020 * S, L.tapeH * 0.55 + sy * (rollerH * 0.5 + 0.002 * S), L.rRollOuter + 0.008 * S);
      clipGroup.add(cap);
    }
    capGeo.dispose();

    const glowStripGeo = makeRoundedBox(0.028 * S, 0.005 * S, 0.032 * S, 0.002 * S, 1, 2.4);
    const glowStrip = makeMesh('clip_status_strip', glowStripGeo, matGlow, false);
    glowStrip.position.set(0, L.tapeH + 0.018 * S, (L.rCoreInner + L.rRollOuter) * 0.5 + 0.006 * S);
    clipGroup.add(glowStrip);
    glowStripGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [ri, rx, ry, rz] of [
      [1, -0.014, L.tapeH + 0.017, L.rRollOuter + 0.004],
      [2,  0.014, L.tapeH + 0.017, L.rRollOuter + 0.004],
      [3, -0.016, L.tapeH * 0.84, L.rRollOuter + 0.023],
      [4,  0.016, L.tapeH * 0.26, L.rRollOuter + 0.023]
    ]) {
      const riv = makeMesh(`clip_rivet_${ri}`, rivetGeo, matMetal);
      riv.position.set(rx * S, ry, rz);
      clipGroup.add(riv);
    }
    rivetGeo.dispose();

    const matClipDecal = makeCanvasDecal('mat_clip_warning_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E6B830';
      ctx2d.fillRect(10, 10, w - 20, 26);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CUTTER', w * 0.5, 24, w - 28);
      ctx2d.fillStyle = '#EEF2F6';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('>>>', w * 0.5, h * 0.68, w - 28);
    }, { width: 128, height: 128, roughness: 0.34, metalness: 0.12 });

    mountSurfaceDecal('clip_front_decal', housingMesh, matClipDecal, [0.036 * S, housingH * 0.56], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: clipGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.tapeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.tapeH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_duct_tape_roll',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}