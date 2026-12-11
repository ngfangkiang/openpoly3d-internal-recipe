// Asset: wooden_house_toy | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated heirloom wooden toy house with hinged gabled roof, front door, and interior wooden blocks.

export const meta = {
  id: 'wooden_house_toy',
  name: 'Wooden House Toy',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_glow'],
  sceneTags: ['toy', 'wooden', 'house', 'holiday', 'gift', 'craft', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow wooden toy house for storing wooden blocks, figurines, or small treasures',
    top_stack: 'On the hinged roof ridge for stacking small toy figurines or miniature props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_birch',
      options: ['nordic_birch', 'cherry_cottage', 'pastel_nursery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    houseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasChimneyAndBlocks: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Birch Toy House',
      values: { colorway: 'nordic_birch', accentColor: '', houseWidth: 0.54, hasChimneyAndBlocks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Cottage',
      values: { colorway: 'pastel_nursery', accentColor: '', houseWidth: 0.42, hasChimneyAndBlocks: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cherry Play House',
      values: { colorway: 'cherry_cottage', accentColor: '', houseWidth: 0.68, hasChimneyAndBlocks: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night-Light House',
      values: { colorway: 'cherry_cottage', accentColor: '#FF9E2C', houseWidth: 0.56, hasChimneyAndBlocks: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Nursery Shell',
      values: { colorway: 'pastel_nursery', accentColor: '#4CC9F0', houseWidth: 0.64, hasChimneyAndBlocks: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_toy_train',
    'stacking_rainbow_rings',
    'wooden_rocking_horse',
    'painted_toy_blocks_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_birch', 'cherry_cottage', 'pastel_nursery'], 'nordic_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const houseWidth = clamp(options.houseWidth, 0.42, 0.68, 0.54);
  const hasChimneyAndBlocks = options.hasChimneyAndBlocks !== undefined ? Boolean(options.hasChimneyAndBlocks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, houseWidth, hasChimneyAndBlocks, openAmount, nightMode, scale: scaleVal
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
    nordic_birch: {
      wood: '#D9B382',
      woodDark: '#8A5A32',
      roof: '#C85A4A',
      trim: '#5A8F6B',
      door: '#E09F3E',
      felt: '#4D7C5D',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    cherry_cottage: {
      wood: '#BA7E49',
      woodDark: '#693F20',
      roof: '#366E4D',
      trim: '#F2E5CF',
      door: '#B84A39',
      felt: '#8C3B32',
      brass: '#D9A74A',
      glow: '#FF9E2C'
    },
    pastel_nursery: {
      wood: '#E6CFAF',
      woodDark: '#9A6940',
      roof: '#5C94C4',
      trim: '#E8B84B',
      door: '#E58A8A',
      felt: '#7BA9A9',
      brass: '#D4A24C',
      glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_birch;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.016 * S;
  const plinthH = 0.032 * S;
  const houseW = houseWidth * S;
  const houseD = 0.42 * S;
  const wallH = 0.34 * S;
  const wallThick = 0.036 * S;
  const plinthW = houseW + 0.056 * S;
  const plinthD = houseD + 0.072 * S;
  const baseFloorY = footH + plinthH;
  const cavityFloorY = baseFloorY + wallH * 0.16;
  const roofOverhangX = 0.048 * S;
  const roofOverhangFront = 0.048 * S;
  const roofRearMargin = 0.010 * S;
  const roofW = houseW + roofOverhangX * 2;
  const roofD = houseD + roofOverhangFront + roofRearMargin;
  const roofPitchH = 0.21 * S;
  const roofThick = 0.028 * S;
  const lidHingeY = baseFloorY + wallH;
  const lidHingeZ = -houseD * 0.5 - roofRearMargin;
  const roofCenterZLocal = roofD * 0.5;
  const doorW = 0.122 * S;
  const doorH = 0.192 * S;
  const doorThick = 0.018 * S;
  const doorFrameD = 0.034 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = baseFloorY + doorH * 0.5 + 0.010 * S;
  const doorHingeZ = houseD * 0.5 + 0.026 * S;

  const L = strictLayout({
    S, footH, plinthH, houseW, houseD, wallH, wallThick,
    plinthW, plinthD, baseFloorY, cavityFloorY,
    roofOverhangX, roofOverhangFront, roofRearMargin,
    roofW, roofD, roofPitchH, roofThick,
    lidHingeY, lidHingeZ, roofCenterZLocal,
    doorW, doorH, doorThick, doorFrameD,
    doorHingeX, doorHingeY, doorHingeZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_toy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_toy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matRoof = makeMat('mat_toy_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_toy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.04, aoMode: 'warm'
  });
  const matDoor = makeMat('mat_toy_door', 'secondary_trim', {
    color: pal.door, roughness: 0.52, metalness: 0.04, aoMode: 'warm'
  });
  const matFelt = makeMat('mat_toy_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_toy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_toy_window_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_birch;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toy_wood) matByName.mat_toy_wood.color.set(p.wood);
    if (matByName.mat_toy_wood_dark) matByName.mat_toy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_toy_roof) matByName.mat_toy_roof.color.set(p.roof);
    if (matByName.mat_toy_trim) matByName.mat_toy_trim.color.set(p.trim);
    if (matByName.mat_toy_door) matByName.mat_toy_door.color.set(p.door);
    if (matByName.mat_toy_felt) matByName.mat_toy_felt.color.set(p.felt);
    if (matByName.mat_toy_brass) matByName.mat_toy_brass.color.set(p.brass);
    if (matByName.mat_toy_window_glow) {
      matByName.mat_toy_window_glow.color.set(gHex);
      setDayEmissive(matByName.mat_toy_window_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_toy_window_glow, gHex, 1.35);
    }
  });

  // 1. Base Plinth & Bun Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.011 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('house_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0.012 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.45],
    [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(
        sx * (L.plinthW * 0.5 - 0.044 * S),
        0,
        0.012 * S + sz * (L.plinthD * 0.5 - 0.044 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow House Body & Interior Felt Mat
  const bodyGeo = makeRecessedPanel(L.houseW, L.wallH, L.houseD, L.wallThick, L.wallH * 0.84, 0.012 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('house_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.baseFloorY + L.wallH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const feltMatGeo = makeRoundedBox(
    L.houseW - L.wallThick * 2 - 0.014 * S,
    0.012 * S,
    L.houseD - L.wallThick * 2 - 0.014 * S,
    0.004 * S, 1, 2.4
  );
  const feltMat = markNamedPart(makeMesh('house_interior_mat', feltMatGeo, matFelt));
  feltMat.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(feltMat);
  feltMatGeo.dispose();

  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.wallH - 0.008 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`house_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matWoodDark);
      post.position.set(
        sx * (L.houseW * 0.5 - 0.006 * S),
        L.baseFloorY + L.wallH * 0.5,
        sz * (L.houseD * 0.5 - 0.006 * S)
      );
      animGroup.add(post);
    }
  }
  cornerPostGeo.dispose();

  // 3. Recessed Front Door Alcove & Articulated Door
  const alcoveGeo = makeRecessedPanel(
    L.doorW + 0.034 * S,
    L.doorH + 0.024 * S,
    L.doorFrameD,
    0.017 * S,
    0.020 * S,
    0.005 * S,
    { upAxis: '+z' }
  );
  const alcoveMesh = markNamedPart(makeMesh('door_frame_alcove', alcoveGeo, matTrim));
  alcoveMesh.position.set(0, L.doorHingeY, L.houseD * 0.5 + 0.012 * S);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const alcoveGlowGeo = makeRoundedBox(L.doorW - 0.008 * S, L.doorH - 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const alcoveGlow = makeMesh('door_alcove_glow', alcoveGlowGeo, matGlow, false);
  alcoveGlow.position.set(0, L.doorHingeY, L.houseD * 0.5 + 0.012 * S);
  animGroup.add(alcoveGlow);
  alcoveGlowGeo.dispose();

  const porchStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.050 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const porchStep = makeMesh('front_porch_step', porchStepGeo, matWood);
  porchStep.position.set(0, L.baseFloorY + 0.009 * S, L.houseD * 0.5 + 0.028 * S);
  animGroup.add(porchStep);
  porchStepGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount * 0.65
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.15, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.006 * S, L.doorH - 0.006 * S, L.doorThick, 0.006 * S, 1, 2.4));
  const doorPanel = markNamedPart(makeMesh('door_panel', doorPanelGeo, matDoor));
  doorPanel.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorWindowGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.008 * S, 0.006 * S, 1, 2.4);
  const doorWindow = makeMesh('door_window_pane', doorWindowGeo, matGlow, false);
  doorWindow.position.set(L.doorW * 0.5, L.doorH * 0.22, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorWindow);
  doorWindowGeo.dispose();

  const rKnob = 0.011 * S;
  const knobMesh = makeMesh('door_brass_knob', new THREE.SphereGeometry(rKnob, 10, 8), matBrass);
  knobMesh.position.set(L.doorW - 0.022 * S, -0.006 * S, L.doorThick * 0.5 + rKnob * 0.85);
  doorOffset.add(knobMesh);

  const strapGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (const [hi, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const strap = makeMesh(`door_hinge_strap_${hi}`, strapGeo, matBrass);
    strap.position.set(0.012 * S, hy, L.doorThick * 0.5 + 0.003 * S);
    doorOffset.add(strap);
  }
  strapGeo.dispose();

  // 4. Front, Side & Back Windows + Flower Boxes
  const frontWinW = 0.076 * S;
  const frontWinH = 0.088 * S;
  const winFrameD = 0.022 * S;
  const frontWinGeo = makeRecessedPanel(frontWinW, frontWinH, winFrameD, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const frontGlassGeo = makeRoundedBox(frontWinW - 0.026 * S, frontWinH - 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const mullionVGeo = makeRoundedBox(0.008 * S, frontWinH - 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const mullionHGeo = makeRoundedBox(frontWinW - 0.020 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontWinW + 0.018 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wx = sx * (L.houseW * 0.315);
    const wy = L.baseFloorY + L.wallH * 0.58;
    const wz = L.houseD * 0.5 + 0.008 * S;

    const wf = makeMesh(`front_window_frame_${tag}`, frontWinGeo, matTrim);
    wf.position.set(wx, wy, wz);
    animGroup.add(wf);

    const wg = makeMesh(`front_window_glass_${tag}`, frontGlassGeo, matGlow, false);
    wg.position.set(wx, wy, wz + 0.001 * S);
    animGroup.add(wg);

    const mv = makeMesh(`front_window_mullion_v_${tag}`, mullionVGeo, matTrim);
    mv.position.set(wx, wy, wz + 0.008 * S);
    animGroup.add(mv);

    const mh = makeMesh(`front_window_mullion_h_${tag}`, mullionHGeo, matTrim);
    mh.position.set(wx, wy, wz + 0.009 * S);
    animGroup.add(mh);

    const sill = makeMesh(`front_window_sill_${tag}`, sillGeo, matWoodDark);
    sill.position.set(wx, wy - frontWinH * 0.5 - 0.006 * S, L.houseD * 0.5 + 0.012 * S);
    animGroup.add(sill);
  }
  frontWinGeo.dispose(); frontGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose();

  const sideWinW = 0.112 * S;
  const sideWinH = 0.104 * S;
  const sideGlassGeo = makeRoundedBox(0.006 * S, sideWinH - 0.028 * S, sideWinW - 0.028 * S, 0.002 * S, 1, 2.4);
  const sideMulVGeo = makeRoundedBox(0.008 * S, sideWinH - 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const sideMulHGeo = makeRoundedBox(0.008 * S, 0.008 * S, sideWinW - 0.022 * S, 0.002 * S, 1, 2.4);
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, sideWinH - 0.004 * S, 0.032 * S, 0.003 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const faceAxis = sx > 0 ? '+x' : '-x';
    const swGeo = makeRecessedPanel(winFrameD, sideWinH, sideWinW, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: faceAxis });
    const swx = sx * (L.houseW * 0.5 + 0.008 * S);
    const swy = L.baseFloorY + L.wallH * 0.56;

    const sw = makeMesh(`side_window_frame_${tag}`, swGeo, matTrim);
    sw.position.set(swx, swy, 0);
    animGroup.add(sw);
    swGeo.dispose();

    const sg = makeMesh(`side_window_glass_${tag}`, sideGlassGeo, matGlow, false);
    sg.position.set(swx + sx * 0.001 * S, swy, 0);
    animGroup.add(sg);

    const smv = makeMesh(`side_window_mullion_v_${tag}`, sideMulVGeo, matTrim);
    smv.position.set(swx + sx * 0.008 * S, swy, 0);
    animGroup.add(smv);

    const smh = makeMesh(`side_window_mullion_h_${tag}`, sideMulHGeo, matTrim);
    smh.position.set(swx + sx * 0.009 * S, swy, 0);
    animGroup.add(smh);

    for (const sz of [-1, 1]) {
      const sh = makeMesh(`side_shutter_${tag}_${sz > 0 ? 'f' : 'b'}`, shutterGeo, matRoof);
      sh.position.set(
        sx * (L.houseW * 0.5 + 0.009 * S),
        swy,
        sz * (sideWinW * 0.5 + 0.020 * S)
      );
      animGroup.add(sh);
    }
  }
  sideGlassGeo.dispose(); sideMulVGeo.dispose(); sideMulHGeo.dispose(); shutterGeo.dispose();

  // Back wall round cottage window + brass hinge knuckles + maker plaque decal
  const rBackWin = 0.056 * S;
  const backRingGeo = new THREE.TorusGeometry(rBackWin, 0.011 * S, 10, 20);
  const backRing = markNamedPart(makeMesh('back_round_window_frame', backRingGeo, matTrim));
  backRing.position.set(0, L.baseFloorY + L.wallH * 0.60, -L.houseD * 0.5 - 0.006 * S);
  animGroup.add(backRing);
  backRingGeo.dispose();

  const backGlassGeo = makeLatheProfile([
    [0, 0], [rBackWin - 0.006 * S, 0], [rBackWin - 0.006 * S, 0.008 * S], [0, 0.008 * S]
  ], 18);
  const backGlass = makeMesh('back_round_window_glass', backGlassGeo, matGlow, false);
  backGlass.rotation.x = Math.PI * 0.5;
  backGlass.position.set(0, L.baseFloorY + L.wallH * 0.60, -L.houseD * 0.5 - 0.008 * S);
  animGroup.add(backGlass);
  backGlassGeo.dispose();

  const backCrossGeo = makeRoundedBox(rBackWin * 1.85, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const backCrossH = makeMesh('back_window_cross_h', backCrossGeo, matTrim);
  backCrossH.position.set(0, L.baseFloorY + L.wallH * 0.60, -L.houseD * 0.5 - 0.012 * S);
  animGroup.add(backCrossH);
  const backCrossV = makeMesh('back_window_cross_v', backCrossGeo, matTrim);
  backCrossV.rotation.z = Math.PI * 0.5;
  backCrossV.position.set(0, L.baseFloorY + L.wallH * 0.60, -L.houseD * 0.5 - 0.013 * S);
  animGroup.add(backCrossV);
  backCrossGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.026 * S], [0.012 * S, -0.026 * S], [0.014 * S, -0.020 * S],
    [0.014 * S, 0.020 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`roof_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (L.houseW * 0.30), L.lidHingeY - 0.006 * S, L.lidHingeZ + 0.004 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_toy_maker_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WOODCRAFT', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TOY HOUSE · NO. 04', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });
  mountSurfaceDecal('back_maker_plaque', bodyMesh, matMakerDecal, [0.16 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Asymmetric Side Flower Planter & Interior Wooden Toy Blocks
  if (hasChimneyAndBlocks) {
    const planterW = 0.036 * S;
    const planterH = 0.044 * S;
    const planterD = 0.145 * S;
    const planterGeo = makeRecessedPanel(planterW, planterH, planterD, 0.007 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' });
    const planter = markNamedPart(makeMesh('side_flower_planter', planterGeo, matWoodDark));
    planter.position.set(-(L.houseW * 0.5 + planterW * 0.5 - 0.006 * S), L.baseFloorY + L.wallH * 0.24, 0);
    animGroup.add(planter);
    planterGeo.dispose();

    const stemGeo = makeLatheProfile([
      [0, 0], [0.004 * S, 0], [0.004 * S, 0.026 * S], [0, 0.026 * S]
    ], 8);
    const bloomGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [fi, fz, fMat] of [[1, -0.040, matDoor], [2, 0.0, matRoof], [3, 0.040, matTrim]]) {
      const fx = -(L.houseW * 0.5 + planterW * 0.45);
      const fy = L.baseFloorY + L.wallH * 0.24 + planterH * 0.20;
      const stem = makeMesh(`planter_stem_${fi}`, stemGeo, matTrim);
      stem.position.set(fx, fy, fz * S);
      animGroup.add(stem);

      const bloom = makeMesh(`planter_bloom_${fi}`, bloomGeo, fMat);
      bloom.position.set(fx, fy + 0.028 * S, fz * S);
      animGroup.add(bloom);
    }
    stemGeo.dispose(); bloomGeo.dispose();

    const innerW = L.houseW - L.wallThick * 2 - 0.036 * S;
    const innerD = L.houseD - L.wallThick * 2 - 0.036 * S;
    const packed = packObjectsInBounds([
      { id: 'peg_tree', radius: 0.044 * S },
      { id: 'block_cube', radius: 0.042 * S },
      { id: 'block_arch', radius: 0.046 * S },
      { id: 'block_cyl', radius: 0.036 * S }
    ], innerW, innerD, 0.014 * S);
    const matFloorY = L.cavityFloorY + 0.012 * S;

    for (const item of packed) {
      if (item.overflow) continue;
      if (item.id === 'peg_tree') {
        const treeGeo = makeLatheProfile([
          [0, 0], [0.024 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.028 * S],
          [0.038 * S, 0.036 * S], [0.018 * S, 0.088 * S], [0.030 * S, 0.094 * S],
          [0.010 * S, 0.145 * S], [0, 0.158 * S]
        ], 12);
        const tree = markNamedPart(makeMesh('interior_toy_tree', treeGeo, matTrim));
        tree.position.set(item.x, matFloorY, item.z);
        tree.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(tree);
        treeGeo.dispose();
      } else if (item.id === 'block_cube') {
        const cubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.009 * S, 1, 2.4));
        const cube = markNamedPart(makeMesh('interior_toy_cube', cubeGeo, matDoor));
        cube.position.set(item.x, matFloorY + 0.034 * S, item.z);
        cube.rotation.y = 0.25 + (rand() - 0.5) * 0.2;
        animGroup.add(cube);
        cubeGeo.dispose();
      } else if (item.id === 'block_arch') {
        const archPts = [
          [-0.042 * S, 0], [0.042 * S, 0], [0.042 * S, 0.056 * S],
          [0.022 * S, 0.082 * S], [-0.022 * S, 0.082 * S], [-0.042 * S, 0.056 * S]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
        const arch = markNamedPart(makeMesh('interior_toy_arch', archGeo, matRoof));
        arch.position.set(item.x, matFloorY, item.z);
        arch.rotation.y = -0.35 + (rand() - 0.5) * 0.2;
        animGroup.add(arch);
        archGeo.dispose();
      } else if (item.id === 'block_cyl') {
        const cylGeo = makeLatheProfile([
          [0, 0], [0.028 * S, 0], [0.030 * S, 0.010 * S],
          [0.030 * S, 0.095 * S], [0.024 * S, 0.105 * S], [0, 0.105 * S]
        ], 14);
        const cyl = makeMesh('interior_toy_cylinder', cylGeo, matWood);
        cyl.position.set(item.x, matFloorY, item.z);
        animGroup.add(cyl);
        cylGeo.dispose();
      }
    }
  }

  // 6. Hinged Gabled Roof Assembly (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.012 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('roof_shell', roofGeo, matRoof));
  roofMesh.position.set(0, 0.004 * S, L.roofCenterZLocal);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const gableHalfD = L.houseD * 0.5 - 0.004 * S;
  const gablePts = [
    [-gableHalfD, 0],
    [gableHalfD, 0],
    [0, L.roofPitchH - 0.012 * S]
  ];
  const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const atticMedGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.012 * S], [0, 0.012 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gable = makeMesh(`roof_gable_${tag}`, gableGeo, matWood);
    gable.position.set(sx * (L.houseW * 0.5 - 0.014 * S), 0.002 * S, L.roofRearMargin + L.houseD * 0.5);
    lidOffset.add(gable);

    const med = makeMesh(`roof_gable_medallion_${tag}`, atticMedGeo, matGlow, false);
    med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    med.position.set(sx * (L.houseW * 0.5 - 0.002 * S), L.roofPitchH * 0.42, L.roofRearMargin + L.houseD * 0.5);
    lidOffset.add(med);
  }
  gableGeo.dispose(); atticMedGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.022 * S, 0.028 * S, 0.034 * S, 0.009 * S, 1, 2.4));
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matWoodDark));
  ridgeMesh.position.set(0, L.roofPitchH + 0.012 * S, L.roofCenterZLocal);
  lidOffset.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`roof_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(sx * (L.roofW * 0.5 + 0.012 * S), L.roofPitchH + 0.012 * S, L.roofCenterZLocal);
    lidOffset.add(finial);
  }
  finialGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const clasp = markNamedPart(makeMesh('roof_front_clasp', claspGeo, matBrass));
  clasp.position.set(0, -0.012 * S, L.roofRearMargin + L.houseD + 0.014 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  if (hasChimneyAndBlocks) {
    const chimX = L.houseW * 0.26;
    const chimZOffsetFromRoofCenter = -L.roofD * 0.16;
    const chimZLocal = L.roofCenterZLocal + chimZOffsetFromRoofCenter;
    const roofSurfaceY = evalFlaredRoofY(chimX, chimZOffsetFromRoofCenter, L.roofW, L.roofPitchH, L.roofD, 0.012 * S, 'x');
    const chimH = 0.135 * S;
    const chimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, chimH, 0.068 * S, 0.009 * S, 1, 2.4));
    const chim = markNamedPart(makeMesh('roof_chimney', chimGeo, matWoodDark));
    chim.position.set(chimX, roofSurfaceY + chimH * 0.5 - 0.022 * S, chimZLocal);
    lidOffset.add(chim);
    chimGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.022 * S, 0.084 * S, 0.007 * S, 1, 2.4));
    const crown = makeMesh('roof_chimney_crown', crownGeo, matTrim);
    crown.position.set(chimX, roofSurfaceY + chimH - 0.016 * S, chimZLocal);
    lidOffset.add(crown);
    crownGeo.dispose();

    const rPuff = 0.022 * S;
    const puffGeo = new THREE.SphereGeometry(rPuff, 10, 8);
    const puff = makeMesh('roof_chimney_smoke_peg', puffGeo, matWood);
    puff.position.set(chimX, roofSurfaceY + chimH + 0.008 * S, chimZLocal);
    lidOffset.add(puff);
    puffGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.roofPitchH + 0.026 * S, L.roofCenterZLocal], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_house_toy',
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