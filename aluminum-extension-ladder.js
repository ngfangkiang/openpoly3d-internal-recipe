// Asset: aluminum_extension_ladder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Two-stage telescoping aluminum extension ladder with I-beam rails, D-rungs, gravity rung locks,
// swivel safety shoes, optional stabilizer bar + pulley/halyard rope + clip-on work lamp.

export const meta = {
  id: 'aluminum_extension_ladder',
  name: 'Aluminum Extension Ladder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'extendable_mechanism', 'climbable_prop', 'customizable_colorway'],
  sceneTags: ['ladder', 'aluminum', 'extension', 'construction', 'workshop', 'industrial', 'climbing', 'utility'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top wall-rest bumper anchor for hanging paint buckets or utility hooks',
    slot_1: 'Mid-height left side rail mount for clipping a tool pouch or work lamp',
    slot_2: 'Lower base rung anchor for accessory wheel kit or stabilizer attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_aluminum',
      options: ['brushed_aluminum', 'safety_yellow', 'tactical_anodized']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    hasPulleyAndStabilizer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extensionAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Standard 2.8m Extension Ladder',
      values: { colorway: 'brushed_aluminum', accentColor: '', ladderHeight: 2.8, hasPulleyAndStabilizer: true, extensionAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Ladder',
      values: { colorway: 'brushed_aluminum', accentColor: '', ladderHeight: 2.2, hasPulleyAndStabilizer: false, extensionAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Full-Reach Contractor Rig',
      values: { colorway: 'safety_yellow', accentColor: '', ladderHeight: 3.6, hasPulleyAndStabilizer: true, extensionAmount: 0.95, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Maintenance Ladder',
      values: { colorway: 'tactical_anodized', accentColor: '#FF9E2C', ladderHeight: 3.0, hasPulleyAndStabilizer: true, extensionAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Telescoping Frame',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', ladderHeight: 3.2, hasPulleyAndStabilizer: false, extensionAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_duty_toolbox',
    'portable_work_light',
    'paint_bucket_roller',
    'folding_step_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_aluminum', 'safety_yellow', 'tactical_anodized'], 'brushed_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.2, 3.6, 2.8);
  const hasPulleyAndStabilizer = options.hasPulleyAndStabilizer !== undefined ? Boolean(options.hasPulleyAndStabilizer) : true;
  const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasPulleyAndStabilizer, extensionAmount, nightMode, scale: scaleVal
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
    brushed_aluminum:  { alum: '#C4CDD6', steel: '#4A525D', rubber: '#272B31', accent: '#E86A24', rope: '#E2D6BE', glow: '#FF9E2C' },
    safety_yellow:     { alum: '#E8B624', steel: '#3B424C', rubber: '#22262C', accent: '#D6382C', rope: '#EDE5D0', glow: '#FFAE2B' },
    tactical_anodized: { alum: '#525B66', steel: '#313740', rubber: '#1F2329', accent: '#2E86DE', rope: '#B8BFC7', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_aluminum;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.068 * S;
  const baseH = ladderHeight * S;
  const baseW = 0.48 * S;
  const railW = 0.032 * S;
  const railD = 0.082 * S;
  const baseRailX = baseW * 0.5 - railW * 0.5;
  const flyW = baseW - 0.056 * S;
  const flyRailW = 0.028 * S;
  const flyRailD = 0.072 * S;
  const flyRailX = flyW * 0.5 - flyRailW * 0.5;
  const flyH = baseH * 0.92;
  const flyOffsetZ = railD * 0.5 + flyRailD * 0.5 + 0.012 * S;
  const rungSpacing = 0.305 * S;
  const firstRungY = footH + 0.24 * S;
  const baseRungCount = Math.max(6, Math.floor((baseH - 0.34 * S) / rungSpacing) + 1);
  const flyRungCount = Math.max(5, Math.floor((flyH - 0.32 * S) / rungSpacing) + 1);
  const maxSlideY = Math.max(0.6 * S, baseH - 0.92 * S);
  const flyBaseY = footH + 0.06 * S;
  const stabilizerW = baseW + 0.38 * S;
  const rPulley = 0.036 * S;
  const rRope = 0.008 * S;
  const rBolt = 0.0085 * S;
  const smoothness = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.5;

  const L = strictLayout({
    S, footH, baseH, baseW, railW, railD, baseRailX,
    flyW, flyRailW, flyRailD, flyRailX, flyH, flyOffsetZ,
    rungSpacing, firstRungY, baseRungCount, flyRungCount,
    maxSlideY, flyBaseY, stabilizerW, rPulley, rRope, rBolt, smoothness
  });

  const matAlum = makeMat('mat_ladder_alum', 'primary_surface', {
    color: pal.alum, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ladder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.35, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_ladder_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.04
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matPulley = makeMat('mat_ladder_pulley', 'metal_hardware', {
    color: '#9BA5B0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    aoAxis: 'radial_x'
  });
  const matGlow = makeMat('mat_ladder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_aluminum;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_alum) matByName.mat_ladder_alum.color.set(p.alum);
    if (matByName.mat_ladder_steel) matByName.mat_ladder_steel.color.set(p.steel);
    if (matByName.mat_ladder_rubber) matByName.mat_ladder_rubber.color.set(p.rubber);
    if (matByName.mat_ladder_accent) matByName.mat_ladder_accent.color.set(aHex);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_glow) {
      matByName.mat_ladder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ladder_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_ladder_glow, gHex, 1.45);
    }
  });

  const makeIBeamRailGeo = (w, h, d) => {
    const hw = w * 0.5;
    const hd = d * 0.5;
    const webW = w * 0.22;
    const flgD = d * 0.20;
    const pts = [
      [-hw, -hd], [hw, -hd], [hw, -hd + flgD], [webW, -hd + flgD],
      [webW, hd - flgD], [hw, hd - flgD], [hw, hd], [-hw, hd],
      [-hw, hd - flgD], [-webW, hd - flgD], [-webW, -hd + flgD], [-hw, -hd + flgD]
    ];
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, h, 0.0028 * S, {
      axis: 'y', cornerRadius: 0.002 * S, cornerSegments: 1, bevelSegments: 1
    }));
  };

  const makeDRungGeo = (spanX, rungW, rungH) => {
    const hrw = rungW * 0.5;
    const hrh = rungH * 0.5;
    const pts = [
      [-hrw, hrh], [hrw, hrh], [hrw, 0.0],
      [hrw * 0.72, -hrh * 0.82], [0, -hrh], [-hrw * 0.72, -hrh * 0.82],
      [-hrw, 0.0]
    ];
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, spanX, 0.0025 * S, {
      axis: 'x', cornerRadius: 0.002 * S, cornerSegments: 1, bevelSegments: 1
    }));
  };

  const baseRailGeo = makeIBeamRailGeo(L.railW, L.baseH, L.railD);
  const baseRailL = markNamedPart(makeMesh('base_rail_l', baseRailGeo, matAlum));
  baseRailL.position.set(L.baseRailX, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseRailL);

  const baseRailR = markNamedPart(makeMesh('base_rail_r', baseRailGeo, matAlum));
  baseRailR.position.set(-L.baseRailX, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseRailR);
  baseRailGeo.dispose();

  const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.010 * S, 0.036 * S, L.railD + 0.012 * S, 0.007 * S, 2, L.smoothness));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`base_top_cap_${side}`, baseCapGeo, matAccent);
    cap.position.set(sx * L.baseRailX, L.footH + L.baseH + 0.010 * S, 0);
    animGroup.add(cap);
  }
  baseCapGeo.dispose();

  const baseRungSpan = L.baseRailX * 2 - L.railW * 0.35;
  const baseRungGeo = makeDRungGeo(baseRungSpan, 0.034 * S, 0.030 * S);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.040 * S, 0.042 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < L.baseRungCount; i++) {
    const ry = L.firstRungY + i * L.rungSpacing;
    if (ry > L.footH + L.baseH - 0.14 * S) break;
    const rung = makeMesh(`base_rung_${i + 1}`, baseRungGeo, matAlum);
    rung.position.set(0, ry, 0);
    animGroup.add(rung);
    if (i === 0 || i === L.baseRungCount - 1) {
      for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const fer = makeMesh(`base_rung_ferrule_${i + 1}_${side}`, ferruleGeo, matSteel);
        fer.position.set(sx * (L.baseRailX - L.railW * 0.55), ry, 0);
        animGroup.add(fer);
      }
    }
  }
  baseRungGeo.dispose();
  ferruleGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.018 * S, 0.072 * S, 0.068 * S, 0.007 * S, 2, L.smoothness));
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.032 * S, 0.028 * S, 0.125 * S, 0.008 * S, 2, 2.2));
  const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.016 * S, 0.016 * S, 0.032 * S, 0.003 * S, 1, 3.0));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, L.railW + 0.028 * S, 8);
  boltGeo.rotateZ(Math.PI * 0.5);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const footPivot = markNamedPart(mountPivotAtLocal(`foot_${side}_pivot`, animGroup, [sx * L.baseRailX, L.footH * 0.65, 0], {
      role: 'swivel_shoe',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] }
    }));
    const clevis = makeMesh(`foot_clevis_${side}`, clevisGeo, matSteel);
    clevis.position.set(0, 0.018 * S, 0);
    footPivot.add(clevis);

    const bolt = makeMesh(`foot_bolt_${side}`, boltGeo, matPulley);
    bolt.position.set(0, 0.006 * S, 0);
    footPivot.add(bolt);

    const tread = makeMesh(`foot_tread_${side}`, treadGeo, matRubber);
    tread.position.set(0, -L.footH * 0.65 + 0.014 * S, 0.008 * S);
    footPivot.add(tread);

    const spur = makeMesh(`foot_spur_${side}`, spurGeo, matSteel);
    spur.position.set(0, -L.footH * 0.65 + 0.012 * S, -0.056 * S);
    footPivot.add(spur);
  }
  clevisGeo.dispose();
  treadGeo.dispose();
  spurGeo.dispose();
  boltGeo.dispose();

  const guideBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.075 * S, L.railD + L.flyRailD + 0.028 * S, 0.007 * S, 2, L.smoothness));
  const guideLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.062 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const guideY = L.footH + L.baseH - 0.22 * S;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const gSide = markNamedPart(makeMesh(`base_guide_bracket_${side}`, guideBackGeo, matSteel));
    gSide.position.set(sx * (L.baseRailX - 0.006 * S), guideY, L.flyOffsetZ * 0.5);
    animGroup.add(gSide);

    const gLip = makeMesh(`base_guide_lip_${side}`, guideLipGeo, matSteel);
    gLip.position.set(sx * (L.flyRailX + 0.004 * S), guideY, L.flyOffsetZ + L.flyRailD * 0.5 + 0.009 * S);
    animGroup.add(gLip);

    for (const dy of [-0.018 * S, 0.018 * S]) {
      const rv = makeMesh(`base_guide_rivet_${side}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matPulley);
      rv.position.set(sx * (L.baseRailX + L.railW * 0.5 + 0.006 * S), guideY + dy, 0);
      animGroup.add(rv);
    }
  }
  guideBackGeo.dispose();
  guideLipGeo.dispose();

  const safetyBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.008 * S, 0.048 * S, L.railD + 0.008 * S, 0.004 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bandBot = makeMesh(`safety_band_bot_${side}`, safetyBandGeo, matGlow, false);
    bandBot.position.set(sx * L.baseRailX, L.footH + 0.42 * S, 0);
    animGroup.add(bandBot);
  }
  safetyBandGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_ladder_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C423';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h * 0.30);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5C423';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · TYPE IA', w * 0.5, h * 0.16, w - 28);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MAX LOAD 136 KG', w * 0.5, h * 0.54, w - 28);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('75° CLIMB ANGLE · LOCK RUNGS', w * 0.5, h * 0.80, w - 28);
  }, { width: 384, height: 128, roughness: 0.36, metalness: 0.06 });

  const decalPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.24 * S, L.railD * 0.82, 0.002 * S, 1, 2.8));
  const decalPanel = makeMesh('warning_label_plate', decalPanelGeo, matSteel);
  decalPanel.position.set(L.baseRailX + L.railW * 0.5 + 0.004 * S, L.footH + L.baseH * 0.46, 0);
  animGroup.add(decalPanel);
  decalPanelGeo.dispose();

  mountSurfaceDecal('ladder_warning_decal', decalPanel, matWarningDecal, [L.railD * 0.74, 0.21 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasPulleyAndStabilizer) {
    const stabBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stabilizerW, 0.044 * S, 0.048 * S, 0.008 * S, 2, L.smoothness));
    const stabBar = markNamedPart(makeMesh('stabilizer_bar', stabBarGeo, matAlum));
    stabBar.position.set(0, 0.036 * S, -L.railD * 0.5 - 0.030 * S);
    animGroup.add(stabBar);
    stabBarGeo.dispose();

    const stabPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.072 * S, 0.009 * S, 2, 2.2));
    const stabClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.024 * S, 0.058 * S, 0.058 * S, 0.006 * S, 1, 2.6));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const sPad = makeMesh(`stabilizer_pad_${side}`, stabPadGeo, matRubber);
      sPad.position.set(sx * (L.stabilizerW * 0.5), 0.028 * S, -L.railD * 0.5 - 0.030 * S);
      animGroup.add(sPad);

      const sClamp = makeMesh(`stabilizer_clamp_${side}`, stabClampGeo, matSteel);
      sClamp.position.set(sx * L.baseRailX, 0.088 * S, -L.railD * 0.5 - 0.012 * S);
      animGroup.add(sClamp);

      makeStrutBetween(
        `stabilizer_brace_${side}`,
        [sx * L.baseRailX, 0.095 * S, -L.railD * 0.35],
        [sx * (L.stabilizerW * 0.38), 0.036 * S, -L.railD * 0.5 - 0.030 * S],
        0.012 * S,
        matSteel,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
    stabPadGeo.dispose();
    stabClampGeo.dispose();

    const topBaseRungY = L.firstRungY + (L.baseRungCount - 1) * L.rungSpacing;
    const clampedTopRungY = Math.min(topBaseRungY, L.footH + L.baseH - 0.18 * S);
    const pulleyY = clampedTopRungY - 0.045 * S;
    const pulleyZ = L.flyOffsetZ * 0.52;

    const pBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.082 * S, 0.074 * S, 0.006 * S, 1, 2.6));
    const pBracket = markNamedPart(makeMesh('pulley_bracket', pBracketGeo, matSteel));
    pBracket.position.set(0, clampedTopRungY - 0.022 * S, pulleyZ * 0.65);
    animGroup.add(pBracket);
    pBracketGeo.dispose();

    const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_wheel_pivot', animGroup, [0, pulleyY, pulleyZ], {
      role: 'pulley_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const pulleyProfile = [
      [0, -0.014 * S], [L.rPulley, -0.014 * S], [L.rPulley, -0.008 * S],
      [L.rPulley * 0.72, 0], [L.rPulley, 0.008 * S], [L.rPulley, 0.014 * S], [0, 0.014 * S]
    ];
    const pulleyGeo = makeLatheProfile(pulleyProfile, 16, null, 35);
    pulleyGeo.rotateZ(Math.PI * 0.5);
    const pulleyMesh = makeMesh('pulley_sheave', pulleyGeo, matPulley);
    pulleyPivot.add(pulleyMesh);
    pulleyGeo.dispose();

    const ropeBotY = L.firstRungY + 0.14 * S;
    const ropePts = [
      [0, ropeBotY, L.flyOffsetZ - 0.018 * S],
      [0, (ropeBotY + pulleyY) * 0.5, pulleyZ + 0.016 * S],
      [0, pulleyY + L.rPulley * 0.85, pulleyZ],
      [0, pulleyY, pulleyZ - L.rPulley * 0.85],
      [-0.032 * S, L.firstRungY + 0.32 * S, -0.014 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 8, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh('halyard_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.032 * S, 0.005 * S, 1, 2.6));
    const cleat = makeMesh('rope_tie_cleat', cleatGeo, matSteel);
    cleat.position.set(-L.baseRailX + L.railW * 0.6, L.firstRungY + 0.34 * S, -0.014 * S);
    animGroup.add(cleat);
    cleatGeo.dispose();

    const lampY = L.footH + L.baseH * 0.56;
    const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, L.railD + 0.024 * S, 0.007 * S, 2, L.smoothness));
    const lampClamp = makeMesh('work_lamp_clamp', lampClampGeo, matSteel);
    lampClamp.position.set(-L.baseRailX - 0.012 * S, lampY, 0);
    animGroup.add(lampClamp);
    lampClampGeo.dispose();

    const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.072 * S, 0.014 * S, 2, L.smoothness));
    const lampBody = markNamedPart(makeMesh('work_lamp_housing', lampBodyGeo, matAccent));
    lampBody.position.set(-L.baseRailX - 0.078 * S, lampY + 0.012 * S, 0.016 * S);
    animGroup.add(lampBody);
    lampBodyGeo.dispose();

    const lampLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.014 * S, 0.005 * S, 1, 2.4));
    const lampLens = makeMesh('work_lamp_lens', lampLensGeo, matGlow, false);
    lampLens.position.set(-L.baseRailX - 0.078 * S, lampY + 0.012 * S, 0.054 * S);
    animGroup.add(lampLens);
    lampLensGeo.dispose();
  }

  const flySectionPivot = markNamedPart(mountPivotAtLocal('fly_section_pivot', animGroup, [0, L.flyBaseY, L.flyOffsetZ], {
    role: 'extension_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxSlideY] },
    defaultOpenRatio: extensionAmount
  }));
  const flySlideOffset = makeOffsetGroup(flySectionPivot, 'fly_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, extensionAmount * L.maxSlideY, 0]
  });

  const flyRailGeo = makeIBeamRailGeo(L.flyRailW, L.flyH, L.flyRailD);
  const flyRailL = markNamedPart(makeMesh('fly_rail_l', flyRailGeo, matAlum));
  flyRailL.position.set(L.flyRailX, L.flyH * 0.5, 0);
  flySlideOffset.add(flyRailL);

  const flyRailR = markNamedPart(makeMesh('fly_rail_r', flyRailGeo, matAlum));
  flyRailR.position.set(-L.flyRailX, L.flyH * 0.5, 0);
  flySlideOffset.add(flyRailR);
  flyRailGeo.dispose();

  const flyRungSpan = L.flyRailX * 2 - L.flyRailW * 0.35;
  const flyRungGeo = makeDRungGeo(flyRungSpan, 0.032 * S, 0.028 * S);
  for (let i = 0; i < L.flyRungCount; i++) {
    const ry = 0.20 * S + i * L.rungSpacing;
    if (ry > L.flyH - 0.14 * S) break;
    const fRung = makeMesh(`fly_rung_${i + 1}`, flyRungGeo, matAlum);
    fRung.position.set(0, ry, 0);
    flySlideOffset.add(fRung);
  }
  flyRungGeo.dispose();

  const topBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flyRailW + 0.018 * S, 0.068 * S, L.flyRailD + 0.024 * S, 0.012 * S, 2, 2.2));
  const topBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flyRailW + 0.008 * S, 0.044 * S, L.flyRailD + 0.008 * S, 0.004 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bumper = markNamedPart(makeMesh(`fly_top_bumper_${side}`, topBumperGeo, matRubber));
    bumper.position.set(sx * L.flyRailX, L.flyH + 0.016 * S, -0.006 * S);
    flySlideOffset.add(bumper);

    const topBand = makeMesh(`safety_band_top_${side}`, topBandGeo, matGlow, false);
    topBand.position.set(sx * L.flyRailX, L.flyH - 0.16 * S, 0);
    flySlideOffset.add(topBand);
  }
  topBumperGeo.dispose();
  topBandGeo.dispose();

  const flyGuideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.068 * S, L.flyRailD + L.railD + 0.020 * S, 0.006 * S, 2, L.smoothness));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const fGuide = makeMesh(`fly_lower_guide_${side}`, flyGuideGeo, matSteel);
    fGuide.position.set(sx * (L.flyRailX + 0.008 * S), 0.12 * S, -L.flyOffsetZ * 0.5);
    flySlideOffset.add(fGuide);
  }
  flyGuideGeo.dispose();

  const hookPts = [
    [-0.018 * S, 0.048 * S], [0.022 * S, 0.048 * S], [0.022 * S, -0.010 * S],
    [0.056 * S, -0.010 * S], [0.056 * S, -0.046 * S], [0.032 * S, -0.046 * S],
    [0.032 * S, -0.028 * S], [-0.018 * S, -0.028 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.020 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, cornerSegments: 1, bevelSegments: 1
  }));
  const flipperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.036 * S, 0.004 * S, 1, 2.6));
  const lockY = 0.20 * S + L.rungSpacing;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lockPivot = markNamedPart(mountPivotAtLocal(`rung_lock_${side}_pivot`, flySlideOffset, [sx * (L.flyRailX - L.flyRailW * 0.72), lockY, -L.flyRailD * 0.35], {
      role: 'rung_lock',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-25, 25] }
    }));
    const hook = makeMesh(`rung_lock_hook_${side}`, hookGeo, matSteel);
    hook.rotation.y = Math.PI;
    lockPivot.add(hook);

    const flipper = makeMesh(`rung_lock_flipper_${side}`, flipperGeo, matAccent);
    flipper.position.set(0, 0.034 * S, 0.018 * S);
    lockPivot.add(flipper);
  }
  hookGeo.dispose();
  flipperGeo.dispose();
  rivetGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_ladder_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CDD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AL-6061 T6', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PRO EXTENSION', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.12 });

  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.18 * S, L.flyRailD * 0.80, 0.002 * S, 1, 2.8));
  const brandPlate = makeMesh('fly_brand_plate', brandPlateGeo, matSteel);
  brandPlate.position.set(-L.flyRailX - L.flyRailW * 0.5 - 0.004 * S, L.flyH * 0.58, 0);
  flySlideOffset.add(brandPlate);
  brandPlateGeo.dispose();

  mountSurfaceDecal('fly_brand_decal', brandPlate, matBrandDecal, [L.flyRailD * 0.72, 0.16 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: flySlideOffset
  });

  addSocket('top_stack', flySlideOffset, [0, L.flyH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.baseRailX + L.railW * 0.65, L.footH + L.baseH * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.firstRungY, -L.railD * 0.55], [0, Math.PI, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([baseRailL, baseRailR], {
    name: 'col_ladder_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  addAutoCollider([flyRailL, flyRailR], {
    name: 'col_ladder_fly',
    type: 'box',
    parentNode: flySlideOffset,
    pad: 0.02 * S,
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