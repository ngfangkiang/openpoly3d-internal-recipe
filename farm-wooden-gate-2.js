// Asset: farm_wooden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m rustic farm wooden double gate with swinging hinge leaves, wrought-iron hardware,
// optional timber overhead arch with chained signboard, and asymmetric warm amber farm lantern.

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
  sceneTags: ['farm', 'wooden', 'gate', 'fence', 'rural', 'ranch', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular fence snap connector at x = -1.0m',
    snap_right: 'Right 2m modular fence snap connector at x = +1.0m',
    top_stack: 'Top of left gate post cap for small props, birdhouses, or planters'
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
      default: 1.35,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    picketCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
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
      label: 'Cedar Arch Farm Gate',
      values: { colorway: 'warm_cedar', accentColor: '', gateHeight: 1.35, picketCount: 4, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Barn Paddock Gate',
      values: { colorway: 'weathered_barn', accentColor: '', gateHeight: 1.10, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Ranch Arch',
      values: { colorway: 'warm_cedar', accentColor: '', gateHeight: 1.65, picketCount: 5, hasOverheadArch: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Gate',
      values: { colorway: 'weathered_barn', accentColor: '#FF9E2C', gateHeight: 1.40, picketCount: 4, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Whitewash Open Ranch Gate',
      values: { colorway: 'whitewash_ranch', accentColor: '#56A846', gateHeight: 1.30, picketCount: 5, hasOverheadArch: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'farm_wooden_fence_segment',
    'farm_corner_fence_post',
    'rustic_wooden_mailbox',
    'wooden_hay_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFlaredRoof,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'weathered_barn', 'whitewash_ranch'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.10, 1.65, 1.35);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasOverheadArch, openAmount, nightMode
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
    warm_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      signBg: '#5A3A22'
    },
    weathered_barn: {
      wood: '#8C533B',
      woodDark: '#543728',
      stone: '#68717E',
      iron: '#2E333B',
      brass: '#C49A45',
      glow: '#FF9E2C',
      signBg: '#42291D'
    },
    whitewash_ranch: {
      wood: '#EDE4D3',
      woodDark: '#B89C7A',
      stone: '#88909A',
      iron: '#3E4652',
      brass: '#D4A24C',
      glow: '#FFD166',
      signBg: '#3B5E42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postX = 0.78;
  const postW = 0.16;
  const postD = 0.16;
  const postH = hasOverheadArch ? gateHeight + 0.88 : gateHeight + 0.28;
  const archTopY = hasOverheadArch ? postH + 0.24 : postH + 0.08;
  const gateW = (postX - postW * 0.5) * 2.0;
  const hingeGap = 0.016;
  const centerGap = 0.022;
  const leafW = (gateW - hingeGap * 2.0 - centerGap) * 0.5;
  const leafBotY = 0.14;
  const leafTopY = gateHeight;
  const leafH = leafTopY - leafBotY;
  const railLowY = leafBotY + 0.14;
  const railHighY = leafTopY - 0.16;
  const stubW = (1.0 - (postX + postW * 0.5)) + 0.02;
  const stubX = 1.0 - stubW * 0.5;

  const L = strictLayout({
    wallW: 2.0,
    postX,
    postW,
    postD,
    postH,
    archTopY,
    plinthW: 0.24,
    plinthH: 0.16,
    plinthD: 0.24,
    gateW,
    hingeGap,
    centerGap,
    leafW,
    leafBotY,
    leafTopY,
    leafH,
    railLowY,
    railHighY,
    railH: 0.088,
    railD: 0.044,
    stileW: 0.074,
    stileD: 0.056,
    picketCount,
    hasOverheadArch,
    stubW,
    stubX,
    hingeZ: postD * 0.5 - 0.028,
    rBarrel: 0.015,
    rRivet: 0.009,
    rLantern: 0.068
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.archTopY]
  });
  const matWoodDark = makeMat('mat_gate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.archTopY]
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.plinthH + 0.06]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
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
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_gate_glow, gHex, 1.55);
    }
  });

  // --- Primary Gate Posts, Stone Footings & Seamless 2.0m Side Fence Stubs ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, 2, smoothVal, 0.92));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.044, L.postD + 0.036, 0.010, 1, smoothVal));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - 0.04, L.postD, 0.016, 2, smoothVal));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.056, 0.054, L.postD + 0.056, 0.014, 2, smoothVal, 0.84));
  const stubRailGeo = makeRoundedBox(L.stubW, 0.086, 0.048, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.034, L.postD + 0.018, 0.006, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const plinth = markNamedPart(makeMesh(`gate_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`gate_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.014, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matWoodDark));
    post.position.set(px, L.plinthH * 0.5 + (L.postH - 0.04) * 0.5, 0);
    animGroup.add(post);

    const cap = markNamedPart(makeMesh(`gate_post_cap_${tag}`, capGeo, matWood));
    cap.position.set(px, L.postH + 0.018, 0);
    animGroup.add(cap);

    const band = makeMesh(`gate_post_band_${tag}`, ironBandGeo, matIron);
    band.position.set(px, L.railHighY + 0.14, 0);
    animGroup.add(band);

    for (const [ri, ry] of [[1, L.railLowY + 0.04], [2, L.railHighY - 0.04]]) {
      const stub = makeMesh(`fence_stub_${tag}_${ri}`, stubRailGeo, matWood);
      stub.position.set(sgn * L.stubX, ry, 0);
      animGroup.add(stub);
    }
  }
  plinthGeo.dispose();
  collarGeo.dispose();
  postGeo.dispose();
  capGeo.dispose();
  stubRailGeo.dispose();
  ironBandGeo.dispose();

  // --- Shared Gate Leaf Geometries ---
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.03, L.railH, L.railD, 0.010, 1, smoothVal));
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.stileD, 0.012, 2, smoothVal));
  const picketW = Math.min(0.095, (L.leafW - L.stileW * 1.4) / L.picketCount - 0.018);
  const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-picketW * 0.5, 0],
      [picketW * 0.5, 0],
      [picketW * 0.5, L.leafH - 0.075],
      [0, L.leafH + 0.025],
      [-picketW * 0.5, L.leafH - 0.075]
    ],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const strapLen = L.leafW * 0.62;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.052, L.stileD + 0.022, 0.007, 1, 2.8));
  const barrelGeo = new THREE.CylinderGeometry(L.rBarrel, L.rBarrel, 0.076, 10);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const buildGateLeaf = (side) => {
    const isLeft = side === 'l';
    const dir = isLeft ? 1 : -1;
    const pivotX = isLeft ? (-L.postX + L.postW * 0.5 + L.hingeGap) : (L.postX - L.postW * 0.5 - L.hingeGap);
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const limitsY = isLeft ? [-105, 0] : [0, 105];
    const openRotY = isLeft ? -openAmount * 1.45 : openAmount * 1.45;

    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, 0, L.hingeZ], {
      role: 'gate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const leafOff = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, openRotY, 0] });

    const leafCenterX = dir * (L.leafW * 0.5);
    const leafCenterY = L.leafBotY + L.leafH * 0.5;

    const topRail = markNamedPart(makeMesh(`gate_rail_top_${side}`, railGeo, matWoodDark));
    topRail.position.set(leafCenterX, L.railHighY, 0);
    leafOff.add(topRail);

    const botRail = makeMesh(`gate_rail_bot_${side}`, railGeo, matWoodDark);
    botRail.position.set(leafCenterX, L.railLowY, 0);
    leafOff.add(botRail);

    const hingeStile = markNamedPart(makeMesh(`gate_stile_hinge_${side}`, stileGeo, matWoodDark));
    hingeStile.position.set(dir * (L.stileW * 0.5), leafCenterY, 0);
    leafOff.add(hingeStile);

    const latchStile = makeMesh(`gate_stile_latch_${side}`, stileGeo, matWoodDark);
    latchStile.position.set(dir * (L.leafW - L.stileW * 0.5), leafCenterY, 0);
    leafOff.add(latchStile);

    // Diagonal structural Z-brace on back face so back_34 view has authentic carpentry detail
    const braceStart = [dir * (L.stileW * 0.65), L.railLowY + 0.02, -0.024];
    const braceEnd = [dir * (L.leafW - L.stileW * 0.65), L.railHighY - 0.02, -0.024];
    const brace = makeStrutBetween(`gate_diag_brace_${side}`, braceStart, braceEnd, [0.026, 0.026], matWood, {
      embed: 0.025, radialSeg: 8, parent: leafOff
    });
    brace.scale.z = 0.65;

    // Front vertical wooden pickets with subtle artisanal micro-tilts
    const innerSpan = L.leafW - L.stileW * 1.5;
    for (let i = 0; i < L.picketCount; i++) {
      const u = L.picketCount === 1 ? 0.5 : i / (L.picketCount - 1);
      const pxLocal = dir * (L.stileW * 0.75 + u * innerSpan);
      const archLift = Math.sin(u * Math.PI) * 0.045;
      const picket = makeMesh(`gate_picket_${side}_${i + 1}`, picketGeo, matWood);
      picket.position.set(pxLocal, L.leafBotY + archLift, L.railD * 0.5 + 0.012);
      picket.rotation.z = (rand() - 0.5) * 0.032;
      leafOff.add(picket);
    }

    // Wrought-iron strap hinges, hinge barrels & brass rivets
    for (const [hi, hy] of [[1, L.railLowY], [2, L.railHighY]]) {
      const strap = makeMesh(`gate_hinge_strap_${side}_${hi}`, strapGeo, matIron);
      strap.position.set(dir * (strapLen * 0.5 - 0.008), hy, 0);
      leafOff.add(strap);

      const barrel = makeMesh(`gate_hinge_barrel_${side}_${hi}`, barrelGeo, matIron);
      barrel.position.set(-dir * 0.008, hy, 0);
      leafOff.add(barrel);

      for (const [rIdx, frac] of [[1, 0.25], [2, 0.72]]) {
        const rivet = makeMesh(`gate_rivet_${side}_${hi}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(dir * (strapLen * frac), hy, L.stileD * 0.5 + 0.012);
        leafOff.add(rivet);
      }
    }

    // Center latch hardware (right leaf carries bar + brass handle, left leaf carries iron keeper)
    const latchY = L.railHighY - 0.14;
    if (isLeft) {
      const keeper = makeMesh('gate_latch_keeper', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.11, 0.046, 0.008, 1, 2.8)), matIron);
      keeper.position.set(dir * (L.leafW - 0.036), latchY, L.stileD * 0.5 + 0.012);
      leafOff.add(keeper);
    } else {
      const latchBar = markNamedPart(makeMesh('gate_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.022, 0.006, 1, 2.8)), matIron));
      latchBar.position.set(dir * (L.leafW - 0.045), latchY, L.stileD * 0.5 + 0.022);
      leafOff.add(latchBar);

      const handleRing = makeMesh('gate_latch_handle', new THREE.TorusGeometry(0.042, 0.010, 8, 14), matBrass);
      handleRing.position.set(dir * (L.leafW - 0.095), latchY - 0.035, L.stileD * 0.5 + 0.028);
      leafOff.add(handleRing);
    }

    addAutoCollider(leafOff, {
      name: `col_gate_leaf_${side}`,
      type: 'box',
      parentNode: leafOff,
      layer: 'mechanism'
    });
    return { pivot, leafOff };
  };

  buildGateLeaf('l');
  buildGateLeaf('r');

  railGeo.dispose();
  stileGeo.dispose();
  picketGeo.dispose();
  strapGeo.dispose();
  barrelGeo.dispose();
  rivetGeo.dispose();

  // --- Optional Rustic Overhead Timber Arch, Knee Braces & Chained Farm Signboard ---
  if (L.hasOverheadArch) {
    const beamY = L.postH - 0.05;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.13, 0.17, 0.016, 2, smoothVal));
    const archBeam = markNamedPart(makeMesh('gate_arch_beam', beamGeo, matWoodDark));
    archBeam.position.set(0, beamY, 0);
    animGroup.add(archBeam);
    beamGeo.dispose();

    const roofCapGeo = makeFlaredRoof(1.94, 0.14, 0.28, 0.034, 0.02, { ridgeAxis: 'x' });
    const archRoof = markNamedPart(makeMesh('gate_arch_roof_cap', roofCapGeo, matWood));
    archRoof.position.set(0, beamY + 0.10, 0);
    animGroup.add(archRoof);
    roofCapGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      makeStrutBetween(
        `gate_knee_brace_${tag}`,
        [sgn * (L.postX - L.postW * 0.45), beamY - 0.34, 0],
        [sgn * (L.postX - 0.36), beamY - 0.03, 0],
        [0.032, 0.032],
        matWood,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
      );
    }

    const signY = beamY - 0.25;
    const signW = 0.66;
    const signH = 0.21;
    const signD = 0.042;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.010, 2, smoothVal));
    const signBoard = markNamedPart(makeMesh('gate_farm_sign', signGeo, matWood));
    signBoard.position.set(0, signY, 0);
    animGroup.add(signBoard);
    signGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      makeStrutBetween(
        `gate_sign_chain_${tag}`,
        [sgn * (signW * 0.36), beamY - 0.05, 0],
        [sgn * (signW * 0.36), signY + signH * 0.46, 0],
        [0.011, 0.011],
        matIron,
        { embed: 0.016, radialSeg: 6, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_farm_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUNNY ACRES', w * 0.5, h * 0.46, w - 44);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('EST. 1928', w * 0.5, h * 0.76, w - 60);
    }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04 });

    mountSurfaceDecal('gate_sign_decal_front', signBoard, matSignDecal, [signW * 0.88, signH * 0.82], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('gate_sign_decal_back', signBoard, matSignDecal, [signW * 0.88, signH * 0.82], {
      face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });
  }

  // --- Hero Asymmetric Warm Amber Farm Lantern (Right Post Side-Bracket or Cap) ---
  const lanternX = L.hasOverheadArch ? (L.postX - 0.16) : L.postX;
  const lanternY = L.hasOverheadArch ? (L.postH - 0.44) : (L.postH + 0.16);
  const lanternZ = L.hasOverheadArch ? (L.postD * 0.5 + 0.09) : 0;

  if (L.hasOverheadArch) {
    makeStrutBetween(
      'lantern_arm_bracket',
      [L.postX, lanternY + 0.14, L.postD * 0.4],
      [lanternX, lanternY + 0.14, lanternZ],
      [0.014, 0.012],
      matIron,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_hang_rod',
      [lanternX, lanternY + 0.14, lanternZ],
      [lanternX, lanternY + 0.075, lanternZ],
      [0.009, 0.009],
      matIron,
      { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
  }

  const hoodGeo = makeLatheProfile([
    [0, 0.072],
    [0.022, 0.064],
    [0.086, 0.018],
    [0.088, 0.0],
    [0, 0.0]
  ], 12);
  const lanternHood = markNamedPart(makeMesh('farm_lantern_hood', hoodGeo, matBrass));
  lanternHood.position.set(lanternX, lanternY + 0.046, lanternZ);
  animGroup.add(lanternHood);
  hoodGeo.dispose();

  const lanternGlass = makeMesh('farm_lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.72, 0.115, 10), matGlass, false);
  lanternGlass.position.set(lanternX, lanternY - 0.012, lanternZ);
  animGroup.add(lanternGlass);

  const lanternCore = markNamedPart(makeMesh('farm_lantern_core', new THREE.OctahedronGeometry(L.rLantern * 0.42, 1), matGlow, false));
  lanternCore.position.set(lanternX, lanternY - 0.012, lanternZ);
  animGroup.add(lanternCore);

  const lanternBase = makeMesh('farm_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.034, 0.12, 0.010, 1, 2.8)), matIron);
  lanternBase.position.set(lanternX, lanternY - 0.082, lanternZ);
  animGroup.add(lanternBase);

  // --- Modular 2.0m Snap Sockets, Top Stack Socket & Main Frame Collider ---
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [-L.postX, L.postH + 0.045, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_gate_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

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