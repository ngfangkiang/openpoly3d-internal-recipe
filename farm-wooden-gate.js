// Asset: farm_wooden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m double-leaf farm wooden gate with wrought-iron strap hinges,
// diagonal anti-sag braces, optional ranch timber arch, hanging sign, and night lantern.

export const meta = {
  id: 'farm_wooden_gate',
  name: 'Farm Wooden Gate',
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
  sceneTags: ['farm', 'wood', 'gate', 'fence', 'modular', 'ranch', 'pasture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence snap anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular fence snap anchor at x = +1.0m',
    top_stack: 'Right gatepost cap mount for small farm props or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'weathered_barn', 'whitewash_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.08,
      max: 1.56,
      step: 0.06
    },
    hasOverheadArch: {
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
      label: 'Warm Cedar Ranch Gate',
      values: { colorway: 'warm_cedar', accentColor: '', gateHeight: 1.32, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Pasture Gate',
      values: { colorway: 'weathered_barn', accentColor: '', gateHeight: 1.08, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Whitewash Estate Gate',
      values: { colorway: 'whitewash_ranch', accentColor: '', gateHeight: 1.56, hasOverheadArch: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Lantern Farm Gate',
      values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', gateHeight: 1.38, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Weathered Corral Gate',
      values: { colorway: 'weathered_barn', accentColor: '#3FB950', gateHeight: 1.26, hasOverheadArch: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'farm_wooden_fence_2m',
    'farm_corner_fence_post',
    'farm_hay_bale_stack',
    'farm_milk_churn_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeFlaredRoof,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'weathered_barn', 'whitewash_ranch'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.08, 1.56, 1.32);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, gateHeight, hasOverheadArch, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      signBg: '#5C3A1E',
      signInk: '#FFF6E5'
    },
    weathered_barn: {
      wood: '#7E6550',
      woodDark: '#524032',
      stone: '#6B727D',
      iron: '#323840',
      brass: '#C49545',
      glow: '#FFB347',
      signBg: '#463529',
      signInk: '#EFE4D2'
    },
    whitewash_ranch: {
      wood: '#E6DEC8',
      woodDark: '#9C7B5B',
      stone: '#8B929B',
      iron: '#2F3640',
      brass: '#D9A74A',
      glow: '#FFE082',
      signBg: '#4F3B2B',
      signInk: '#FFFDF7'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postX = 0.76;
  const postW = 0.17;
  const plinthW = 0.25;
  const plinthH = 0.20;
  const postBaseH = gateHeight + 0.18;
  const archBeamY = gateHeight + 0.86;
  const postH = hasOverheadArch ? archBeamY + 0.04 : postBaseH;
  const archTopY = hasOverheadArch ? archBeamY + 0.36 : postBaseH + 0.14;
  const hingeX = postX - postW * 0.5 - 0.015;
  const hingeZ = 0.036;
  const leafGap = 0.024;
  const leafW = hingeX - leafGap * 0.5;
  const leafBotY = 0.11;
  const leafH = gateHeight - leafBotY;
  const leafD = 0.062;
  const stubSpan = 1.0 - (postX + postW * 0.5 - 0.01);

  const L = strictLayout({
    spanW: 2.0,
    postX,
    postW,
    plinthW,
    plinthH,
    postH,
    gateHeight,
    archBeamY,
    archTopY,
    hingeX,
    hingeZ,
    leafGap,
    leafW,
    leafBotY,
    leafH,
    leafD,
    stubSpan,
    hasOverheadArch
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.archTopY]
  });
  const matWoodDark = makeMat('mat_gate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.03, aoYRange: [0, L.archTopY]
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.plinthH + 0.08]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_wood_dark) matByName.mat_gate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  const postGroups = [];
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.018, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.036, 0.042, L.plinthW - 0.036, 0.010, { segments: 1, smoothness: smooth }));
  const postGeo = makeRoundedBox(L.postW, L.postH - L.plinthH + 0.03, L.postW, 0.016, { segments: 2, smoothness: smooth });
  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.056, L.postW + 0.022, 0.008, { segments: 1, smoothness: 2.8 }));
  const stubRailGeo = makeRoundedBox(L.stubSpan, 0.088, 0.052, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const stubPicketGeo = makeBeveledExtrude(
    [[-0.034, 0], [0.034, 0], [0.034, L.gateHeight * 0.78], [0.018, L.gateHeight * 0.85], [-0.018, L.gateHeight * 0.85], [-0.034, L.gateHeight * 0.78]],
    0.036, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  );
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, 0.068, L.postW + 0.044, 0.014, { segments: 2, smoothness: smooth, taper: 0.72 }));
  const finialGeo = makeLatheProfile(
    [[0, 0], [0.036, 0], [0.042, 0.022], [0.024, 0.042], [0.044, 0.072], [0.028, 0.098], [0, 0.112]],
    12
  );
  const rRivet = 0.010;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const postGroup = K.makeGroup(`gate_post_assy_${tag}`);
    animGroup.add(postGroup);
    postGroups.push(postGroup);

    const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(sgn * L.postX, L.plinthH * 0.5, 0);
    postGroup.add(plinth);

    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matStone);
    collar.position.set(sgn * L.postX, L.plinthH + 0.016, 0);
    postGroup.add(collar);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWood));
    post.position.set(sgn * L.postX, L.plinthH - 0.015 + (L.postH - L.plinthH + 0.03) * 0.5, 0);
    postGroup.add(post);

    const baseBand = makeMesh(`post_iron_band_${tag}`, ironCollarGeo, matIron);
    baseBand.position.set(sgn * L.postX, L.plinthH + 0.095, 0);
    postGroup.add(baseBand);

    for (const rz of [-1, 1]) {
      const rv = makeMesh(`post_band_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sgn * L.postX, L.plinthH + 0.095, rz * (L.postW * 0.5 + 0.012));
      postGroup.add(rv);
    }

    if (!L.hasOverheadArch) {
      const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodDark));
      cap.position.set(sgn * L.postX, L.postH + 0.024, 0);
      postGroup.add(cap);

      const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(sgn * L.postX, L.postH + 0.052, 0);
      postGroup.add(finial);
    } else {
      const capital = makeMesh(`post_capital_${tag}`, ironCollarGeo, matIron);
      capital.position.set(sgn * L.postX, L.archBeamY - 0.06, 0);
      postGroup.add(capital);
    }

    const stubCenterX = sgn * (1.0 - L.stubSpan * 0.5);
    for (const [ri, ry] of [[1, L.leafBotY + 0.22], [2, L.gateHeight - 0.24]]) {
      const rail = makeMesh(`stub_rail_${tag}_${ri}`, stubRailGeo, matWood);
      rail.position.set(stubCenterX, ry, 0);
      postGroup.add(rail);
    }
    const stubPicket = makeMesh(`stub_picket_${tag}`, stubPicketGeo, matWoodDark);
    stubPicket.position.set(sgn * 0.925, L.leafBotY + 0.02, 0.036);
    stubPicket.rotation.z = (rand() - 0.5) * 0.035;
    postGroup.add(stubPicket);
  }

  const rRing = 0.044;
  const hitchPlate = makeMesh('hitch_plate_r', bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.088, 0.018, 0.008, 1, 2.8)), matIron);
  hitchPlate.position.set(-L.postX, 0.92, -(L.postW * 0.5 + 0.004));
  animGroup.add(hitchPlate);
  const hitchRing = makeMesh('hitch_ring_r', new THREE.TorusGeometry(rRing, 0.009, 8, 14), matIron);
  hitchRing.position.set(-L.postX, 0.875, -(L.postW * 0.5 + 0.020));
  hitchRing.rotation.x = 0.28;
  animGroup.add(hitchRing);

  const horseshoe = makeMesh('lucky_horseshoe_l', new THREE.TorusGeometry(0.048, 0.010, 8, 14, Math.PI * 1.35), matIron);
  horseshoe.position.set(L.postX, L.gateHeight - 0.16, L.postW * 0.5 + 0.010);
  horseshoe.rotation.z = Math.PI * 0.825;
  animGroup.add(horseshoe);

  plinthGeo.dispose(); collarGeo.dispose(); postGeo.dispose();
  ironCollarGeo.dispose(); stubRailGeo.dispose(); stubPicketGeo.dispose();
  capGeo.dispose(); finialGeo.dispose();

  const stileW = 0.072;
  const railH = 0.078;
  const rKnuckle = 0.016;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.068, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.044, 0.014, 0.005, 1, 2.8));
  const hingePostPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.105, 0.052, 0.005, 1, 2.8));

  const leafOffsets = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 100] : [-100, 0];
    const openRad = sgn > 0 ? openAmount * 1.42 : -openAmount * 1.42;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, L.hingeZ], {
      role: 'gate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });
    leafOffsets.push({ tag, offset: doorOff });

    const outerStileH = L.leafH + 0.06;
    const innerStileH = L.leafH - 0.05;
    const outerStile = markNamedPart(makeMesh(`gate_stile_outer_${tag}`, makeRoundedBox(stileW, outerStileH, L.leafD, 0.010, { segments: 1, smoothness: smooth }), matWood));
    outerStile.position.set(dir * (stileW * 0.5 + 0.012), L.leafBotY + outerStileH * 0.5, -L.leafD * 0.5);
    doorOff.add(outerStile);

    const innerStile = makeMesh(`gate_stile_inner_${tag}`, makeRoundedBox(stileW * 0.92, innerStileH, L.leafD, 0.010, { segments: 1, smoothness: smooth }), matWood);
    innerStile.position.set(dir * (L.leafW - stileW * 0.46), L.leafBotY + innerStileH * 0.5, -L.leafD * 0.5);
    doorOff.add(innerStile);

    const railSpan = L.leafW - stileW * 1.5;
    const railCenterX = dir * (L.leafW * 0.5);
    const botRailY = L.leafBotY + railH * 0.5 + 0.04;
    const midRailY = L.leafBotY + innerStileH * 0.52;
    const topRailY = L.leafBotY + innerStileH - railH * 0.5 - 0.02;

    const railGeo = makeRoundedBox(railSpan, railH, L.leafD * 0.78, 0.008, { segments: 1, smoothness: smooth });
    for (const [rName, ry] of [['bot', botRailY], ['mid', midRailY], ['top', topRailY]]) {
      const rail = makeMesh(`gate_rail_${rName}_${tag}`, railGeo, matWood);
      rail.position.set(railCenterX, ry, -L.leafD * 0.5);
      doorOff.add(rail);
    }
    railGeo.dispose();

    const braceA = [dir * (stileW + 0.01), botRailY + 0.01, -L.leafD * 0.5];
    const braceB = [dir * (L.leafW - stileW - 0.01), topRailY - 0.01, -L.leafD * 0.5];
    const brace = makeStrutBetween(`gate_diag_brace_${tag}`, braceA, braceB, 0.028, matWoodDark, {
      embed: 0.025, radialSeg: 8, parent: doorOff
    });
    brace.scale.z = 0.62;

    const slatCount = 3;
    const slatAvail = L.leafW - stileW * 2.0 - 0.02;
    for (let si = 0; si < slatCount; si++) {
      const frac = (si + 0.5) / slatCount;
      const sx = dir * (stileW + 0.01 + frac * slatAvail);
      const sH = innerStileH - 0.06 + (1 - frac) * 0.055;
      const slatGeo = makeRoundedBox(0.064, sH, 0.024, 0.006, { segments: 1, smoothness: smooth });
      const slat = makeMesh(`gate_slat_${tag}_${si + 1}`, slatGeo, matWoodDark);
      slat.position.set(sx, L.leafBotY + 0.04 + sH * 0.5, -L.leafD * 0.5 + 0.020);
      slat.rotation.z = (rand() - 0.5) * 0.026;
      doorOff.add(slat);
      slatGeo.dispose();
    }

    for (const [hi, hy] of [['bot', botRailY], ['top', topRailY]]) {
      const postPlate = makeMesh(`hinge_plate_${hi}_${tag}`, hingePostPlateGeo, matIron);
      postPlate.position.set(sgn * (L.postX - L.postW * 0.5 - 0.002), hy, L.hingeZ - 0.016);
      animGroup.add(postPlate);

      const knuckle = makeMesh(`hinge_knuckle_${hi}_${tag}`, knuckleGeo, matIron);
      knuckle.position.set(0, hy, 0);
      doorOff.add(knuckle);

      const strapFront = makeMesh(`hinge_strap_${hi}_${tag}`, hingeStrapGeo, matIron);
      strapFront.position.set(dir * 0.125, hy, 0.005);
      doorOff.add(strapFront);

      const strapBack = makeMesh(`hinge_strap_back_${hi}_${tag}`, hingeStrapGeo, matIron);
      strapBack.position.set(dir * 0.125, hy, -(L.leafD + 0.005));
      doorOff.add(strapBack);

      for (const rOff of [0.06, 0.14, 0.21]) {
        const rv = makeMesh(`hinge_rivet_${hi}_${tag}_${Math.round(rOff * 100)}`, rivetGeo, matBrass);
        rv.position.set(dir * rOff, hy, 0.012);
        doorOff.add(rv);
      }
    }

    if (sgn < 0) {
      const latchBar = markNamedPart(makeMesh('gate_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.036, 0.018, 0.006, 1, 2.8)), matIron));
      latchBar.position.set(dir * (L.leafW - 0.035), midRailY + 0.075, 0.012);
      doorOff.add(latchBar);

      const latchKnob = makeMesh('gate_latch_knob', new THREE.SphereGeometry(0.022, 10, 8), matBrass);
      latchKnob.position.set(dir * (L.leafW - 0.115), midRailY + 0.075, 0.028);
      doorOff.add(latchKnob);

      const backHandle = makeMesh('gate_handle_back_r', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.14, 0.026, 0.008, 1, 2.8)), matIron);
      backHandle.position.set(dir * (L.leafW - 0.055), midRailY + 0.04, -(L.leafD + 0.014));
      doorOff.add(backHandle);
    } else {
      const latchCatch = makeMesh('gate_latch_catch', bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.064, 0.024, 0.006, 1, 2.8)), matBrass);
      latchCatch.position.set(dir * (L.leafW - 0.042), midRailY + 0.075, 0.012);
      doorOff.add(latchCatch);

      const backHandleL = makeMesh('gate_handle_back_l', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.14, 0.026, 0.008, 1, 2.8)), matIron);
      backHandleL.position.set(dir * (L.leafW - 0.055), midRailY + 0.04, -(L.leafD + 0.014));
      doorOff.add(backHandleL);
    }
  }
  knuckleGeo.dispose(); hingeStrapGeo.dispose(); hingePostPlateGeo.dispose();

  if (L.hasOverheadArch) {
    const archBeamGeo = makeBeveledExtrude(
      [
        [-0.93, -0.06], [0.93, -0.06], [0.93, 0.07],
        [0.45, 0.125], [0, 0.145], [-0.45, 0.125], [-0.93, 0.07]
      ],
      0.16, 0.014, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 }
    );
    const archBeam = markNamedPart(makeMesh('ranch_arch_beam', archBeamGeo, matWoodDark));
    archBeam.position.set(0, L.archBeamY + 0.04, 0);
    animGroup.add(archBeam);
    archBeamGeo.dispose();

    const archRoofGeo = makeFlaredRoof(1.90, 0.18, 0.34, 0.048, 0.02, { ridgeAxis: 'x' });
    const archRoof = markNamedPart(makeMesh('ranch_arch_roof', archRoofGeo, matWood));
    archRoof.position.set(0, L.archBeamY + 0.145, 0);
    animGroup.add(archRoof);
    archRoofGeo.dispose();

    const ridgeCap = makeMesh('ranch_arch_ridge', bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.042, 0.076, 0.010, 1, 2.6)), matWoodDark);
    ridgeCap.position.set(0, L.archBeamY + 0.33, 0);
    animGroup.add(ridgeCap);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bracePtA = [sgn * (L.postX - L.postW * 0.45), L.archBeamY - 0.34, 0];
      const bracePtB = [sgn * (L.postX - 0.34), L.archBeamY - 0.01, 0];
      makeStrutBetween(`arch_knee_brace_${tag}`, bracePtA, bracePtB, 0.036, matWoodDark, {
        embed: 0.028, radialSeg: 8, parent: animGroup
      });

      const strap = makeMesh(`arch_iron_tie_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.15, 0.184, 0.008, 1, 2.8)), matIron);
      strap.position.set(sgn * L.postX, L.archBeamY + 0.04, 0);
      animGroup.add(strap);
    }

    const signW = 0.84;
    const signH = 0.24;
    const signY = L.archBeamY - 0.20;
    const signBoard = markNamedPart(makeMesh('ranch_sign_board', makeRoundedBox(signW, signH, 0.044, 0.010, { segments: 2, smoothness: smooth }), matWoodDark));
    signBoard.position.set(0, signY, 0);
    animGroup.add(signBoard);

    for (const sx of [-0.30, 0.30]) {
      const cTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`sign_chain_${cTag}`, [sx, L.archBeamY - 0.02, 0], [sx, signY + signH * 0.5 - 0.01, 0], 0.009, matIron, {
        embed: 0.016, radialSeg: 8, parent: animGroup
      });
    }

    const matSignDecal = makeCanvasDecal('mat_ranch_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = pal.signInk;
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUNNY ACRES', w * 0.5, h * 0.44, w - 76);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('EST. 1924 · FARM', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.06 });

    mountSurfaceDecal('ranch_sign_decal_front', signBoard, matSignDecal, [signW - 0.06, signH - 0.04], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('ranch_sign_decal_back', signBoard, matSignDecal, [signW - 0.06, signH - 0.04], {
      face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    const lantX = L.postX;
    const lantY = L.gateHeight + 0.34;
    const lantZ = L.postW * 0.5 + 0.16;
    const lantMount = makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.14, 0.022, 0.006, 1, 2.8)), matIron);
    lantMount.position.set(lantX, lantY + 0.08, L.postW * 0.5 + 0.006);
    animGroup.add(lantMount);

    makeStrutBetween('lantern_arm_top', [lantX, lantY + 0.12, L.postW * 0.5], [lantX, lantY + 0.12, lantZ], 0.011, matIron, {
      embed: 0.015, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_arm_brace', [lantX, lantY + 0.03, L.postW * 0.5], [lantX, lantY + 0.12, lantZ - 0.04], 0.009, matIron, {
      embed: 0.015, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_drop_link', [lantX, lantY + 0.12, lantZ], [lantX, lantY + 0.05, lantZ], 0.008, matIron, {
      embed: 0.010, radialSeg: 8, parent: animGroup
    });

    const lantCapGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.058, 0.036], [0.022, 0.064], [0, 0.072]], 8);
    const lantCap = markNamedPart(makeMesh('farm_lantern_cap', lantCapGeo, matBrass));
    lantCap.position.set(lantX, lantY - 0.01, lantZ);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBase = makeMesh('farm_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.028, 0.115, 0.008, 1, 2.6)), matIron);
    lantBase.position.set(lantX, lantY - 0.165, lantZ);
    animGroup.add(lantBase);

    const lantGlass = makeMesh('farm_lantern_glass', makeRoundedBox(0.096, 0.145, 0.096, 0.012, 1, 2.4), matGlass, false);
    lantGlass.position.set(lantX, lantY - 0.082, lantZ);
    animGroup.add(lantGlass);

    const lantCore = makeMesh('farm_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.028, 0)), matGlow, false);
    lantCore.position.set(lantX, lantY - 0.088, lantZ);
    animGroup.add(lantCore);
  }

  rivetGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [-L.postX, L.hasOverheadArch ? L.archBeamY + 0.18 : L.postH + 0.06, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(postGroups[0], { name: 'col_gate_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(postGroups[1], { name: 'col_gate_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  for (const lf of leafOffsets) {
    addAutoCollider(lf.offset, { name: `col_gate_leaf_${lf.tag}`, type: 'box', parentNode: lf.offset, layer: 'mechanism' });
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