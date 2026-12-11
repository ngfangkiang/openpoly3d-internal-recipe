// Asset: extension_ladder_aluminum | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Two-section extruded aluminum extension ladder with prismatic fly slide, gravity rung locks, and optional pulley/roof hooks.
export const meta = {
  id: 'extension_ladder_aluminum',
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
  affordances: ['placeable_floor', 'telescoping_extension', 'climbable_prop', 'customizable_colorway'],
  sceneTags: ['ladder', 'aluminum', 'extension', 'construction', 'workshop', 'utility', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sliding fly section for mounting roof trays, beacons, or small utility props',
    interior_socket: 'Lower rung perch for hanging paint cans or utility buckets',
    slot_1: 'Right base rail tool-hook mount for hanging cordless drills or pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_alloy',
      options: ['brushed_alloy', 'safety_yellow', 'tactical_anodized']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 2.10,
      max: 3.30,
      step: 0.15
    },
    rungCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 1
    },
    hasPulleyAndHooks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Utility Ladder',
      values: {
        colorway: 'brushed_alloy',
        accentColor: '',
        baseHeight: 2.60,
        rungCount: 8,
        hasPulleyAndHooks: true,
        extendAmount: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Retracted Ladder',
      values: {
        colorway: 'brushed_alloy',
        accentColor: '',
        baseHeight: 2.10,
        rungCount: 6,
        hasPulleyAndHooks: false,
        extendAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Full-Reach Contractor Rig',
      values: {
        colorway: 'safety_yellow',
        accentColor: '',
        baseHeight: 3.30,
        rungCount: 10,
        hasPulleyAndHooks: true,
        extendAmount: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Maintenance Mode',
      values: {
        colorway: 'tactical_anodized',
        accentColor: '#00E5FF',
        baseHeight: 2.75,
        rungCount: 8,
        hasPulleyAndHooks: true,
        extendAmount: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mid-Reach Stripped Ladder',
      values: {
        colorway: 'safety_yellow',
        accentColor: '#FF9E2C',
        baseHeight: 2.40,
        rungCount: 7,
        hasPulleyAndHooks: false,
        extendAmount: 0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'aluminum_step_ladder',
    'painter_paint_bucket',
    'construction_tool_crate',
    'portable_work_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_alloy', 'safety_yellow', 'tactical_anodized'], 'brushed_alloy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseHeight = clamp(options.baseHeight, 2.10, 3.30, 2.60);
  const rungCount = clampInt(options.rungCount, 6, 10, 8);
  const hasPulleyAndHooks = options.hasPulleyAndHooks !== undefined ? Boolean(options.hasPulleyAndHooks) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, baseHeight, rungCount, hasPulleyAndHooks, extendAmount, nightMode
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
    brushed_alloy:     { rail: '#C4CED8', trim: '#3D4550', accent: '#F29F05', rubber: '#262A30', rope: '#D8C7A6', beacon: '#FF9E2C' },
    safety_yellow:     { rail: '#D8B432', trim: '#2E343D', accent: '#E04B2A', rubber: '#22262B', rope: '#E2D6BE', beacon: '#FF9E2C' },
    tactical_anodized: { rail: '#4B5563', trim: '#232931', accent: '#2F80ED', rubber: '#1C2026', rope: '#8B95A1', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_alloy;
  const accentHex = resolveHex(accentColor, pal.accent);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const footH = 0.068;
  const baseW = 0.48;
  const railWebW = 0.022;
  const railFlangeW = 0.034;
  const railD = 0.074;
  const railWebD = railD - 0.014;
  const baseRailLen = baseHeight - footH;
  const baseHalfSpan = baseW * 0.5 - railFlangeW * 0.5;
  const flyW = baseW - 0.088;
  const flyHalfSpan = flyW * 0.5 - railFlangeW * 0.5;
  const flyRailD = 0.068;
  const flyRailWebD = flyRailD - 0.014;
  const flyH = baseHeight * 0.92;
  const flyRestY = footH + 0.08;
  const flyOffsetZ = -(railD * 0.5 + flyRailD * 0.5 + 0.016);
  const maxExtendY = baseHeight * 0.68;
  const rungStartY = footH + 0.22;
  const rungEndY = baseHeight - 0.22;
  const rungStep = (rungEndY - rungStartY) / Math.max(1, rungCount - 1);
  const flyRungStartY = 0.20;
  const flyRungEndY = flyH - 0.20;
  const flyRungStep = (flyRungEndY - flyRungStartY) / Math.max(1, rungCount - 1);
  const rRung = 0.017;
  const rPulley = 0.038;
  const rRope = 0.0075;
  const rBolt = 0.010;
  const rHook = 0.012;

  const L = strictLayout({
    footH, baseHeight, baseW, railWebW, railFlangeW, railD, railWebD,
    baseRailLen, baseHalfSpan, flyW, flyHalfSpan, flyRailD, flyRailWebD,
    flyH, flyRestY, flyOffsetZ, maxExtendY,
    rungStartY, rungEndY, rungStep, flyRungStartY, flyRungEndY, flyRungStep,
    rRung, rPulley, rRope, rBolt, rHook, rungCount
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matRail = makeMat('mat_ladder_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ladder_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matAccent = makeMat('mat_ladder_accent', 'primary_surface', {
    color: accentHex, roughness: 0.44, metalness: 0.08
  });
  const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_ladder_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.12,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_alloy;
    const aHex = rHex(applied.accentColor, p.accent);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ladder_rail) matByName.mat_ladder_rail.color.set(p.rail);
    if (matByName.mat_ladder_steel) matByName.mat_ladder_steel.color.set(p.trim);
    if (matByName.mat_ladder_accent) matByName.mat_ladder_accent.color.set(aHex);
    if (matByName.mat_ladder_rubber) matByName.mat_ladder_rubber.color.set(p.rubber);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_beacon) {
      matByName.mat_ladder_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ladder_beacon, bHex, 0.12);
      setNightEmissive(matByName.mat_ladder_beacon, bHex, 1.45);
    }
  });

  const baseWebGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railWebW, L.baseRailLen, L.railWebD, 0.005, 1, smoothVal));
  const baseFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railFlangeW, L.baseRailLen - 0.016, 0.014, 0.004, 1, smoothVal));
  const shoePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.026, 0.118, 0.008, 1, 2.35));
  const shoeClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.052, 0.088, 0.008, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.062, 8);
  boltGeo.rotateZ(Math.PI / 2);
  const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railFlangeW + 0.010, 0.032, L.railD + 0.010, 0.008, 1, 2.3));

  let railBaseRightMesh = null;
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * L.baseHalfSpan;

    const web = markNamedPart(makeMesh(`rail_base_${tag}`, baseWebGeo, matRail));
    web.position.set(rx, L.footH + L.baseRailLen * 0.5, 0);
    animGroup.add(web);
    if (idx === 0) railBaseRightMesh = web;

    for (const [fIdx, sz] of [-1, 1].entries()) {
      const flange = makeMesh(`rail_base_flange_${tag}_${fIdx}`, baseFlangeGeo, matRail);
      flange.position.set(rx, L.footH + L.baseRailLen * 0.5, sz * (L.railD * 0.5 - 0.007));
      animGroup.add(flange);
    }

    const shoePad = markNamedPart(makeMesh(`foot_shoe_${tag}`, shoePadGeo, matRubber));
    shoePad.position.set(rx, 0.013, 0);
    animGroup.add(shoePad);

    const clevis = makeMesh(`foot_clevis_${tag}`, shoeClevisGeo, matSteel);
    clevis.position.set(rx, 0.048, 0);
    animGroup.add(clevis);

    const bolt = makeMesh(`foot_bolt_${tag}`, boltGeo, matAccent);
    bolt.position.set(rx, 0.054, 0);
    animGroup.add(bolt);

    const cap = makeMesh(`rail_base_cap_${tag}`, baseCapGeo, matRubber);
    cap.position.set(rx, L.baseHeight + 0.008, 0);
    animGroup.add(cap);
  }
  baseWebGeo.dispose();
  baseFlangeGeo.dispose();
  shoePadGeo.dispose();
  shoeClevisGeo.dispose();
  boltGeo.dispose();
  baseCapGeo.dispose();

  const baseRungSpan = L.baseHalfSpan * 2 - L.railWebW * 0.4;
  const baseRungGeo = makeTaperedTube(
    [[-baseRungSpan * 0.5, 0, 0], [baseRungSpan * 0.5, 0, 0]],
    L.rRung, 8, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true }
  );
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.044, 0.046, 0.005, 1, 2.5));
  for (let i = 0; i < L.rungCount; i++) {
    const ry = L.rungStartY + i * L.rungStep;
    const rung = makeMesh(`rung_base_${i + 1}`, baseRungGeo, matRail);
    rung.position.set(0, ry, 0);
    animGroup.add(rung);

    for (const sx of [-1, 1]) {
      const fer = makeMesh(`rung_base_ferrule_${i + 1}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matSteel);
      fer.position.set(sx * (L.baseHalfSpan - L.railWebW * 0.5 - 0.004), ry, 0);
      animGroup.add(fer);
    }
  }
  baseRungGeo.dispose();
  ferruleGeo.dispose();

  const guideBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.064, 0.016, 0.005, 1, 2.5));
  const guideArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.056, Math.abs(L.flyOffsetZ) + L.flyRailD * 0.5 + 0.026, 0.004, 1, 2.5));
  const guideHeights = [L.baseHeight * 0.54, L.baseHeight - 0.14];
  for (const [gIdx, gy] of guideHeights.entries()) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const arm = makeMesh(`guide_arm_${gIdx + 1}_${tag}`, guideArmGeo, matSteel);
      arm.position.set(sx * (L.baseHalfSpan + L.railFlangeW * 0.5 + 0.005), gy, (L.flyOffsetZ - L.flyRailD * 0.5) * 0.5);
      animGroup.add(arm);

      const back = makeMesh(`guide_keeper_${gIdx + 1}_${tag}`, guideBackGeo, matSteel);
      back.position.set(sx * (L.flyHalfSpan + 0.024), gy, L.flyOffsetZ - L.flyRailD * 0.5 - 0.010);
      animGroup.add(back);
    }
  }
  guideBackGeo.dispose();
  guideArmGeo.dispose();

  const matSafetyDecal = makeCanvasDecal('mat_ladder_safety_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C423';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B1F24';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.fillRect(14, 16, w - 28, 76);
    ctx2d.fillStyle = '#F5C423';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION', w * 0.5, 66, w - 40);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TYPE IA', w * 0.5, 146, w - 36);
    ctx2d.fillText('150 KG MAX', w * 0.5, 192, w - 36);
    ctx2d.fillStyle = '#D9381E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 232);
    ctx2d.lineTo(w * 0.78, 326);
    ctx2d.lineTo(w * 0.22, 326);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('!', w * 0.5, 314, 48);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LOCK RUNGS', w * 0.5, 386, w - 36);
    ctx2d.fillText('75 DEG SET', w * 0.5, 424, w - 36);
    ctx2d.fillText('AL-6061 T6', w * 0.5, 476, w - 36);
  }, { width: 192, height: 512, roughness: 0.42, metalness: 0.05 });

  if (railBaseRightMesh) {
    mountSurfaceDecal('ladder_safety_label', railBaseRightMesh, matSafetyDecal, [0.040, 0.28], {
      face: '-x',
      offsetUV: [0, -L.baseRailLen * 0.16],
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const flySlidePivot = markNamedPart(mountPivotAtLocal('fly_slide_pivot', animGroup, [0, L.flyRestY, L.flyOffsetZ], {
    role: 'ladder_extension_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    rotationMode: 'linear',
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxExtendY] },
    defaultOpenRatio: extendAmount
  }));
  const flySlideOffset = makeOffsetGroup(flySlidePivot, 'fly_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, extendAmount * L.maxExtendY, 0]
  });

  const flyWebGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railWebW, L.flyH, L.flyRailWebD, 0.005, 1, smoothVal));
  const flyFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railFlangeW, L.flyH - 0.016, 0.013, 0.004, 1, smoothVal));
  const flyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railFlangeW + 0.012, 0.044, L.flyRailD + 0.016, 0.010, 1, 2.3));
  const flyStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railFlangeW + 0.008, 0.028, L.flyRailD + 0.008, 0.006, 1, 2.3));
  const beaconStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.11, 0.026, 0.004, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.flyHalfSpan;

    const fWeb = markNamedPart(makeMesh(`rail_fly_${tag}`, flyWebGeo, matRail));
    fWeb.position.set(fx, L.flyH * 0.5, 0);
    flySlideOffset.add(fWeb);

    for (const [fIdx, sz] of [-1, 1].entries()) {
      const fFlange = makeMesh(`rail_fly_flange_${tag}_${fIdx}`, flyFlangeGeo, matRail);
      fFlange.position.set(fx, L.flyH * 0.5, sz * (L.flyRailD * 0.5 - 0.0065));
      flySlideOffset.add(fFlange);
    }

    const topCap = markNamedPart(makeMesh(`fly_bumper_cap_${tag}`, flyCapGeo, matRubber));
    topCap.position.set(fx, L.flyH + 0.014, 0);
    flySlideOffset.add(topCap);

    const botStop = makeMesh(`fly_bottom_stop_${tag}`, flyStopGeo, matRubber);
    botStop.position.set(fx, -0.006, 0);
    flySlideOffset.add(botStop);

    const beacon = makeMesh(`safety_beacon_${tag}`, beaconStripGeo, matBeacon, false);
    beacon.position.set(fx + sx * (L.railWebW * 0.5 + 0.007), L.flyH - 0.11, 0);
    flySlideOffset.add(beacon);
  }
  flyWebGeo.dispose();
  flyFlangeGeo.dispose();
  flyCapGeo.dispose();
  flyStopGeo.dispose();
  beaconStripGeo.dispose();

  const flyRungSpan = L.flyHalfSpan * 2 - L.railWebW * 0.4;
  const flyRungGeo = makeTaperedTube(
    [[-flyRungSpan * 0.5, 0, 0], [flyRungSpan * 0.5, 0, 0]],
    L.rRung * 0.96, 8, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true }
  );
  const flyFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.040, 0.042, 0.005, 1, 2.5));
  for (let i = 0; i < L.rungCount; i++) {
    const ry = L.flyRungStartY + i * L.flyRungStep;
    const rung = makeMesh(`rung_fly_${i + 1}`, flyRungGeo, matRail);
    rung.position.set(0, ry, 0);
    flySlideOffset.add(rung);

    for (const sx of [-1, 1]) {
      const fer = makeMesh(`rung_fly_ferrule_${i + 1}_${sx > 0 ? 'l' : 'r'}`, flyFerruleGeo, matSteel);
      fer.position.set(sx * (L.flyHalfSpan - L.railWebW * 0.5 - 0.004), ry, 0);
      flySlideOffset.add(fer);
    }
  }
  flyRungGeo.dispose();
  flyFerruleGeo.dispose();

  const lockHookPts = [
    [-0.016, 0.068], [0.020, 0.068], [0.044, 0.042], [0.044, -0.018],
    [0.024, -0.036], [0.018, -0.006], [0.018, 0.022], [-0.016, 0.022],
    [-0.024, -0.042], [-0.036, -0.042], [-0.030, 0.048]
  ];
  const lockHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockHookPts, 0.022, 0.004, {
    axis: 'x', cornerRadius: 0.005, bevelSegments: 1
  }));
  const lockPinGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.042, 8);
  lockPinGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lockPivot = markNamedPart(mountPivotAtLocal(
      `rung_lock_${tag}_pivot`,
      flySlideOffset,
      [sx * (L.flyHalfSpan - L.railFlangeW * 0.5 - 0.014), L.flyRungStartY + L.flyRungStep * 0.45, L.flyRailD * 0.5 + 0.006],
      {
        role: 'rung_lock_latch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 10] }
      }
    ));
    const hookMesh = makeMesh(`rung_lock_hook_${tag}`, lockHookGeo, matAccent);
    hookMesh.position.set(0, 0, 0.018);
    lockPivot.add(hookMesh);

    const pinMesh = makeMesh(`rung_lock_pin_${tag}`, lockPinGeo, matSteel);
    lockPivot.add(pinMesh);
  }
  lockHookGeo.dispose();
  lockPinGeo.dispose();

  if (hasPulleyAndHooks) {
    const pulleyY = L.rungStartY + (L.rungCount - 1) * L.rungStep;
    const pulleyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.072, 0.064, 0.006, 1, 2.5));
    const pulleyBracket = markNamedPart(makeMesh('pulley_bracket', pulleyBracketGeo, matSteel));
    pulleyBracket.position.set(0, pulleyY, -0.026);
    animGroup.add(pulleyBracket);
    pulleyBracketGeo.dispose();

    const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_pivot', animGroup, [0, pulleyY - 0.008, -0.048], {
      role: 'hoist_pulley',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const sheaveGeo = new THREE.CylinderGeometry(L.rPulley, L.rPulley, 0.022, 14);
    sheaveGeo.rotateZ(Math.PI / 2);
    const sheave = makeMesh('pulley_sheave', sheaveGeo, matAccent);
    pulleyPivot.add(sheave);
    sheaveGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.088, 0.030, 0.006, 1, 2.4));
    const cleat = makeMesh('rope_cleat', cleatGeo, matSteel);
    cleat.position.set(L.baseHalfSpan - L.railWebW * 0.5 - 0.016, L.rungStartY + L.rungStep * 1.5, -0.020);
    animGroup.add(cleat);
    cleatGeo.dispose();

    const ropeAttachY = L.flyRestY + extendAmount * L.maxExtendY + L.flyRungStartY;
    const ropeUpPts = [
      [0, ropeAttachY, L.flyOffsetZ + 0.016],
      [0, pulleyY - 0.012, -0.052],
      [0, pulleyY + 0.024, -0.048],
      [0.012, pulleyY - 0.020, -0.022],
      [L.baseHalfSpan - 0.032, L.rungStartY + L.rungStep * 1.5, -0.022]
    ];
    const ropeGeo = makeTaperedTube(ropeUpPts, L.rRope, 18, 6, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh('hoist_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const hookPts = [
      [0, -0.055, 0],
      [0, 0.025, 0],
      [0, 0.095, -0.036],
      [0, 0.115, -0.115],
      [0, 0.062, -0.178],
      [0, -0.018, -0.182]
    ];
    const roofHookGeo = makeTaperedTube(hookPts, L.rHook, 14, 8, { profile: 'round', capEnds: true });
    const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.056, 0.042, 0.006, 1, 2.4));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hook = markNamedPart(makeMesh(`roof_ridge_hook_${tag}`, roofHookGeo, matSteel));
      hook.position.set(sx * L.flyHalfSpan, L.flyH - 0.030, -L.flyRailD * 0.5 + 0.006);
      flySlideOffset.add(hook);

      const collar = makeMesh(`roof_hook_collar_${tag}`, hookCollarGeo, matAccent);
      collar.position.set(sx * L.flyHalfSpan, L.flyH - 0.072, -L.flyRailD * 0.5 + 0.004);
      flySlideOffset.add(collar);
    }
    roofHookGeo.dispose();
    hookCollarGeo.dispose();
  }

  addSocket('top_stack', flySlideOffset, [0, L.flyH + 0.036, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rungStartY + L.rungStep * 2, L.railD * 0.5 + 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.baseHalfSpan + L.railFlangeW * 0.5 + 0.02, L.baseHeight * 0.52, 0], [0, Math.PI / 2, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladder_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(flySlideOffset, {
    name: 'col_ladder_fly',
    type: 'box',
    parentNode: flySlideOffset,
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