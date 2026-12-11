// Asset: canvas_cabin_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy vinyl_chibi canvas cabin tent with articulated entrance flaps, recessed cabin interior, guy-ropes, and optional porch awning with hanging brass lantern.
export const meta = {
  id: 'canvas_cabin_tent',
  name: 'Canvas Cabin Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'night_windows', 'customizable_colorway'],
  sceneTags: ['camping', 'tent', 'cabin', 'outdoor', 'shelter', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed tent cabin floor for sleeping gear, packs, or glowing camp props',
    top_stack: 'Ridge pole peak mount for pennants, birds, or weather signifiers',
    slot_1: 'Front porch entrance mat for camp lanterns, boots, or firewood bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'canvas_cream',
      options: ['canvas_cream', 'ranger_olive', 'sunset_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.8,
      max: 2.6,
      step: 0.2
    },
    hasPorchAwning: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cream Cabin Tent',
      values: { colorway: 'canvas_cream', accentColor: '', tentWidth: 2.2, hasPorchAwning: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Shelter',
      values: { colorway: 'ranger_olive', accentColor: '', tentWidth: 1.8, hasPorchAwning: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Expedition Basecamp',
      values: { colorway: 'sunset_ochre', accentColor: '', tentWidth: 2.6, hasPorchAwning: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Camp Night',
      values: { colorway: 'canvas_cream', accentColor: '#FF9E2C', tentWidth: 2.4, hasPorchAwning: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Flap Bare Cabin',
      values: { colorway: 'ranger_olive', accentColor: '#FFBE42', tentWidth: 2.4, hasPorchAwning: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'wooden_camp_stool',
    'brass_camp_lantern',
    'canvas_hiking_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['canvas_cream', 'ranger_olive', 'sunset_ochre'], 'canvas_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 1.8, 2.6, 2.2);
  const hasPorchAwning = options.hasPorchAwning !== undefined ? Boolean(options.hasPorchAwning) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentWidth, hasPorchAwning, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    canvas_cream: { canvas: '#EFE4CE', trim: '#3B7A57', floor: '#4B574E', wood: '#8E5E36', leather: '#5E3A22', brass: '#D4A24C', blanket: '#C94A3E', glow: '#FF9E2C' },
    ranger_olive: { canvas: '#6C7D58', trim: '#C99B5E', floor: '#3F4A3E', wood: '#7A4F2B', leather: '#4D301C', brass: '#D8AA52', blanket: '#3B6E8C', glow: '#FFAE38' },
    sunset_ochre: { canvas: '#D88D48', trim: '#465B6B', floor: '#464C54', wood: '#764B2A', leather: '#59341E', brass: '#E2B458', blanket: '#3A7D5C', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.canvas_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = tentWidth * S;
  const wallH = 1.22 * S;
  const wallD = 2.45 * S;
  const baseH = 0.14 * S;
  const wallBorder = 0.24 * S;
  const vestibuleDepth = wallD * 0.62;
  const roofW = wallW + 0.44 * S;
  const roofD = wallD + 0.42 * S;
  const pitchH = 1.02 * S;
  const roofThick = 0.095 * S;
  const roofSag = 0.065 * S;
  const awningLen = 0.92 * S;
  const doorOpenW = wallW - wallBorder * 2;
  const doorPanelW = doorOpenW * 0.5 - 0.012 * S;
  const doorH = wallH - wallBorder * 1.15;
  const rPole = 0.036 * S;
  const rPeg = 0.020 * S;
  const rRope = 0.009 * S;

  const L = strictLayout({
    S, wallW, wallH, wallD, baseH, wallBorder, vestibuleDepth,
    roofW, roofD, pitchH, roofThick, roofSag, awningLen,
    doorOpenW, doorPanelW, doorH, rPole, rPeg, rRope,
    hasPorchAwning
  });

  const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tent_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matFloor = makeMat('mat_tent_floor', 'stone_mineral', {
    color: pal.floor, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlanket = makeMat('mat_tent_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_tent_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.canvas_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
    if (matByName.mat_tent_floor) matByName.mat_tent_floor.color.set(p.floor);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
    if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
    if (matByName.mat_tent_blanket) matByName.mat_tent_blanket.color.set(p.blanket);
    if (matByName.mat_tent_lantern_glow) {
      matByName.mat_tent_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_tent_lantern_glow, gHex, 1.55);
    }
  });

  // Groundsheet tub base
  const groundsheet = markNamedPart(makeMesh(
    'tent_groundsheet',
    makeRoundedBox(L.wallW + 0.14 * S, L.baseH, L.wallD + 0.14 * S, 0.04 * S, 2, 2.4),
    matFloor
  ));
  groundsheet.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(groundsheet);

  // Recessed cabin tent walls (true hollow front alcove for openable flaps)
  const wallBaseY = L.baseH - 0.015 * S;
  const wallsGeo = makeRecessedPanel(L.wallW, L.wallH, L.wallD, L.wallBorder, L.vestibuleDepth, 0.03 * S, { upAxis: '+z' });
  const wallsMesh = markNamedPart(makeMesh('tent_walls', wallsGeo, matCanvas));
  wallsMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
  animGroup.add(wallsMesh);
  wallsGeo.dispose();

  // Lower mud-skirt canvas trim band around left, right, and rear walls
  const skirtH = 0.24 * S;
  const skirtSideGeo = makeRoundedBox(0.032 * S, skirtH, L.wallD + 0.04 * S, 0.012 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const skirt = makeMesh(`tent_skirt_${sgn > 0 ? 'l' : 'r'}`, skirtSideGeo, matTrim);
    skirt.position.set(sgn * (L.wallW * 0.5 + 0.008 * S), wallBaseY + skirtH * 0.5, 0);
    animGroup.add(skirt);
  }
  skirtSideGeo.dispose();
  const skirtBack = makeMesh('tent_skirt_back', makeRoundedBox(L.wallW + 0.04 * S, skirtH, 0.032 * S, 0.012 * S, 1, 2.4), matTrim);
  skirtBack.position.set(0, wallBaseY + skirtH * 0.5, -(L.wallD * 0.5 + 0.008 * S));
  animGroup.add(skirtBack);

  // Cozy interior sleeping mat, pillow & subtle warm floor lamp inside alcove
  const matInnerY = wallBaseY + L.wallBorder;
  const sleepMat = markNamedPart(makeMesh('tent_sleeping_mat', makeRoundedBox(L.doorOpenW * 0.72, 0.08 * S, L.vestibuleDepth * 0.78, 0.03 * S, 2, 2.3), matBlanket));
  sleepMat.position.set(-0.08 * S, matInnerY + 0.035 * S, L.wallD * 0.5 - L.vestibuleDepth * 0.52);
  animGroup.add(sleepMat);

  const pillow = makeMesh('tent_pillow', makeRoundedBox(0.46 * S, 0.11 * S, 0.28 * S, 0.045 * S, 2, 2.2), matCanvas);
  pillow.position.set(-0.08 * S, matInnerY + 0.105 * S, L.wallD * 0.5 - L.vestibuleDepth * 0.76);
  animGroup.add(pillow);

  const interiorGlow = makeMesh('tent_interior_glow', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.04 * S, 1, 2.4), matGlow, false);
  interiorGlow.position.set(L.doorOpenW * 0.30, matInnerY + 0.12 * S, L.wallD * 0.5 - L.vestibuleDepth * 0.65);
  animGroup.add(interiorGlow);

  // Corner timber wall posts
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.wallH + 0.04 * S, 0.085 * S, 0.02 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`tent_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matWood);
      post.position.set(sx * (L.wallW * 0.5 - 0.015 * S), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.5 - 0.015 * S));
      animGroup.add(post);
    }
  }
  cornerPostGeo.dispose();

  // Pitched flared cabin roof (ridge along Z so gables face +Z front and -Z back)
  const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
  const roofMesh = markNamedPart(makeMesh(
    'tent_flared_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }),
    matTrim
  ));
  roofMesh.position.set(0, roofBaseY, 0);
  animGroup.add(roofMesh);

  // Front and rear canvas gables conforming to roof profile
  const gHalfW = L.wallW * 0.485;
  const gablePts = [[-gHalfW, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gx = -gHalfW + (k / 8) * gHalfW * 2;
    const gy = evalFlaredRoofY(gx, L.wallD * 0.46, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.03 * S;
    gablePts.push([gx, gy]);
  }
  gablePts.push([gHalfW, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
  const gableFront = markNamedPart(makeMesh('tent_gable_front', gableGeo, matCanvas));
  gableFront.position.set(0, roofBaseY, L.wallD * 0.5 - 0.08 * S);
  const gableBack = makeMesh('tent_gable_back', gableGeo, matCanvas);
  gableBack.position.set(0, roofBaseY, -(L.wallD * 0.5 - 0.08 * S));
  animGroup.add(gableFront, gableBack);
  gableGeo.dispose();

  // Ridge pole & brass finials
  const ridgePoleLen = L.roofD + (L.hasPorchAwning ? L.awningLen + 0.12 * S : 0.24 * S);
  const ridgePoleZ = L.hasPorchAwning ? L.awningLen * 0.5 : 0;
  const ridgeY = roofBaseY + L.pitchH + 0.04 * S;
  const ridgeGeo = makeLatheProfile([[0, -ridgePoleLen * 0.5], [L.rPole, -ridgePoleLen * 0.5], [L.rPole, ridgePoleLen * 0.5], [0, ridgePoleLen * 0.5]], 10);
  ridgeGeo.rotateX(Math.PI * 0.5);
  const ridgePole = markNamedPart(makeMesh('tent_ridge_pole', ridgeGeo, matWood));
  ridgePole.position.set(0, ridgeY, ridgePoleZ);
  animGroup.add(ridgePole);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([[0, -0.04 * S], [L.rPole * 1.25, -0.03 * S], [L.rPole * 1.35, 0.02 * S], [L.rPole * 0.65, 0.065 * S], [0, 0.08 * S]], 10);
  const finialF = makeMesh('tent_ridge_finial_f', finialGeo, matBrass);
  finialF.rotation.x = Math.PI * 0.5;
  finialF.position.set(0, ridgeY, ridgePoleZ + ridgePoleLen * 0.5);
  const finialB = makeMesh('tent_ridge_finial_b', finialGeo, matBrass);
  finialB.rotation.x = -Math.PI * 0.5;
  finialB.position.set(0, ridgeY, ridgePoleZ - ridgePoleLen * 0.5);
  animGroup.add(finialF, finialB);
  finialGeo.dispose();

  // Rear vertical king-pole supporting back ridge
  makeStrutBetween('tent_rear_king_pole', [0, L.baseH * 0.5, -(L.wallD * 0.5 + 0.06 * S)], [0, ridgeY, -(L.wallD * 0.5 + 0.06 * S)], L.rPole, matWood, { parent: animGroup, embed: 0.03 * S });

  // Articulated Front Canvas Door Flaps (door_l_pivot & door_r_pivot)
  const openRad = openAmount * 1.75;
  const flapThick = 0.045 * S;
  const flapY = wallBaseY + L.wallBorder * 0.72 + L.doorH * 0.5;
  const flapZ = L.wallD * 0.5 + 0.015 * S;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorOpenW * 0.5, flapY, flapZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openRad, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorOpenW * 0.5, flapY, flapZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openRad, 0] });

  const flapGeo = makeRoundedBox(L.doorPanelW, L.doorH, flapThick, 0.014 * S, 2, 2.3);
  const flapTrimGeo = makeRoundedBox(0.055 * S, L.doorH + 0.01 * S, flapThick + 0.012 * S, 0.01 * S, 1, 2.5);
  const toggleGeo = makeRoundedBox(0.09 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.6);

  const flapL = makeMesh('tent_door_flap_l', flapGeo, matCanvas);
  flapL.position.set(-L.doorPanelW * 0.5, 0, 0);
  const flapLTrim = makeMesh('tent_door_trim_l', flapTrimGeo, matLeather);
  flapLTrim.position.set(-L.doorPanelW + 0.028 * S, 0, 0);
  const flapLToggle = makeMesh('tent_door_toggle_l', toggleGeo, matBrass);
  flapLToggle.position.set(-L.doorPanelW + 0.045 * S, 0.04 * S, flapThick * 0.5 + 0.008 * S);
  doorLOffset.add(flapL, flapLTrim, flapLToggle);

  const flapR = makeMesh('tent_door_flap_r', flapGeo, matCanvas);
  flapR.position.set(L.doorPanelW * 0.5, 0, 0);
  const flapRTrim = makeMesh('tent_door_trim_r', flapTrimGeo, matLeather);
  flapRTrim.position.set(L.doorPanelW - 0.028 * S, 0, 0);
  const flapRToggle = makeMesh('tent_door_toggle_r', toggleGeo, matBrass);
  flapRToggle.position.set(L.doorPanelW - 0.045 * S, 0.04 * S, flapThick * 0.5 + 0.008 * S);
  doorROffset.add(flapR, flapRTrim, flapRToggle);
  flapGeo.dispose(); flapTrimGeo.dispose(); toggleGeo.dispose();

  // Side recessed mesh windows + rolled-up canvas shades
  const sideWinY = wallBaseY + L.wallH * 0.58;
  const winPaneGeo = makeRoundedBox(0.03 * S, 0.44 * S, 0.64 * S, 0.01 * S, 1, 2.6);
  const shadeRollGeo = makeLatheProfile([[0, -0.44 * S], [0.055 * S, -0.44 * S], [0.055 * S, 0.44 * S], [0, 0.44 * S]], 10);
  shadeRollGeo.rotateX(Math.PI * 0.5);
  const strapLoopGeo = makeRoundedBox(0.125 * S, 0.125 * S, 0.042 * S, 0.015 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const face = sgn > 0 ? '+x' : '-x';
    const sideFrameGeo = makeRecessedPanel(0.12 * S, 0.58 * S, 0.80 * S, 0.065 * S, 0.07 * S, 0.014 * S, { upAxis: face });
    const winFrame = makeMesh(`tent_side_window_${sgn > 0 ? 'l' : 'r'}`, sideFrameGeo, matTrim);
    winFrame.position.set(sgn * (L.wallW * 0.5 + 0.025 * S), sideWinY, 0.06 * S);
    const winPane = makeMesh(`tent_side_pane_${sgn > 0 ? 'l' : 'r'}`, winPaneGeo, matGlow, false);
    winPane.position.set(sgn * (L.wallW * 0.5 + 0.04 * S), sideWinY, 0.06 * S);
    const shadeRoll = makeMesh(`tent_shade_roll_${sgn > 0 ? 'l' : 'r'}`, shadeRollGeo, matCanvas);
    shadeRoll.position.set(sgn * (L.wallW * 0.5 + 0.075 * S), sideWinY + 0.34 * S, 0.06 * S);
    animGroup.add(winFrame, winPane, shadeRoll);
    for (const dz of [-0.24 * S, 0.24 * S]) {
      const strap = makeMesh(`tent_shade_strap_${sgn > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, strapLoopGeo, matLeather);
      strap.position.set(sgn * (L.wallW * 0.5 + 0.072 * S), sideWinY + 0.34 * S, 0.06 * S + dz);
      animGroup.add(strap);
    }
    sideFrameGeo.dispose();
  }
  winPaneGeo.dispose(); shadeRollGeo.dispose(); strapLoopGeo.dispose();

  // Rear vent window so back_34 view has rich architectural detail
  const rearVentFrame = makeMesh('tent_rear_vent_frame', makeRecessedPanel(0.76 * S, 0.44 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
  rearVentFrame.position.set(0, wallBaseY + L.wallH * 0.64, -(L.wallD * 0.5 + 0.02 * S));
  const rearVentGlow = makeMesh('tent_rear_vent_pane', makeRoundedBox(0.60 * S, 0.30 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
  rearVentGlow.position.set(0, wallBaseY + L.wallH * 0.64, -(L.wallD * 0.5 + 0.035 * S));
  animGroup.add(rearVentFrame, rearVentGlow);

  // Side guy-ropes, brass eave grommets & angled timber pegs
  const grommetGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 12);
  const pegGeo = makeLatheProfile([[0, 0], [L.rPeg * 0.55, 0.04 * S], [L.rPeg, 0.22 * S], [L.rPeg * 1.25, 0.24 * S], [0, 0.26 * S]], 8);
  const eaveY = roofBaseY + 0.02 * S;
  const eaveX = L.roofW * 0.48;
  const pegX = L.roofW * 0.5 + 0.46 * S;
  for (const sgn of [-1, 1]) {
    for (const [gi, gz] of [[1, -L.wallD * 0.42], [2, 0], [3, L.wallD * 0.42]]) {
      const grom = makeMesh(`tent_grommet_${sgn > 0 ? 'l' : 'r'}_${gi}`, grommetGeo, matBrass);
      grom.position.set(sgn * eaveX, eaveY, gz);
      grom.rotation.y = Math.PI * 0.5;
      animGroup.add(grom);

      const peg = makeMesh(`tent_peg_${sgn > 0 ? 'l' : 'r'}_${gi}`, pegGeo, matWood);
      const tilt = sgn * (0.28 + (rand() - 0.5) * 0.06);
      peg.position.set(sgn * pegX, 0, gz);
      peg.rotation.z = -tilt;
      animGroup.add(peg);

      makeStrutBetween(`tent_guyrope_${sgn > 0 ? 'l' : 'r'}_${gi}`, [sgn * eaveX, eaveY, gz], [sgn * pegX, 0.16 * S, gz], L.rRope, matLeather, { parent: animGroup, embed: 0.015 * S });
    }
  }
  grommetGeo.dispose();

  // Asymmetric camp gear accent: rolled canvas bedroll + leather straps on right flank
  const bedrollX = -(L.wallW * 0.5 + 0.20 * S);
  const bedrollR = 0.14 * S;
  const bedrollGeo = makeLatheProfile([[0, -0.44 * S], [bedrollR, -0.44 * S], [bedrollR * 0.96, 0], [bedrollR, 0.44 * S], [0, 0.44 * S]], 12);
  bedrollGeo.rotateX(Math.PI * 0.5);
  const bedroll = markNamedPart(makeMesh('camp_side_bedroll', bedrollGeo, matBlanket));
  bedroll.position.set(bedrollX, bedrollR, -0.18 * S);
  bedroll.rotation.y = 0.08;
  animGroup.add(bedroll);
  bedrollGeo.dispose();

  const cinchGeo = new THREE.TorusGeometry(bedrollR + 0.008 * S, 0.014 * S, 8, 16);
  for (const dz of [-0.22 * S, 0.22 * S]) {
    const cinch = makeMesh(`bedroll_strap_${dz > 0 ? 'f' : 'b'}`, cinchGeo, matLeather);
    cinch.position.set(bedrollX + Math.sin(0.08) * dz, bedrollR, -0.18 * S + Math.cos(0.08) * dz);
    cinch.rotation.y = 0.08;
    animGroup.add(cinch);
  }
  cinchGeo.dispose();

  // Front gable camp emblem decal (512px canvas with explicit maxWidth)
  const matCampCrest = makeCanvasDecal('mat_tent_camp_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.74, h * 0.64);
    ctx2d.lineTo(w * 0.26, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 01', w * 0.5, h * 0.78, w * 0.68);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tent_gable_emblem', gableFront, matCampCrest, [0.42 * S, 0.42 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.008 * S,
    parent: animGroup
  });

  // Optional Porch Awning, Front Timber Poles & Hanging Brass Camp Lantern
  if (L.hasPorchAwning) {
    const porchFrontZ = L.wallD * 0.5 + L.awningLen;
    const awningPitchH = L.pitchH * 0.55;
    const awningBaseY = roofBaseY + L.pitchH * 0.42;
    const awningMesh = markNamedPart(makeMesh(
      'tent_porch_awning',
      makeFlaredRoof(L.wallW + 0.24 * S, awningPitchH, L.awningLen + 0.16 * S, 0.065 * S, 0.045 * S, { ridgeAxis: 'z' }),
      matCanvas
    ));
    awningMesh.position.set(0, awningBaseY, L.wallD * 0.5 + L.awningLen * 0.5);
    animGroup.add(awningMesh);

    const poleX = L.wallW * 0.5 + 0.06 * S;
    for (const sgn of [-1, 1]) {
      makeStrutBetween(`awning_pole_${sgn > 0 ? 'l' : 'r'}`, [sgn * poleX, 0, porchFrontZ], [sgn * poleX, awningBaseY + 0.04 * S, porchFrontZ], L.rPole * 0.92, matWood, { parent: animGroup, embed: 0.02 * S });
      const ferrule = makeMesh(`awning_ferrule_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
      ferrule.position.set(sgn * poleX, 0.035 * S, porchFrontZ);
      animGroup.add(ferrule);

      const fPeg = makeMesh(`awning_peg_${sgn > 0 ? 'l' : 'r'}`, pegGeo, matWood);
      fPeg.position.set(sgn * (poleX + 0.24 * S), 0, porchFrontZ + 0.42 * S);
      fPeg.rotation.x = 0.25;
      animGroup.add(fPeg);
      makeStrutBetween(`awning_guyrope_${sgn > 0 ? 'l' : 'r'}`, [sgn * poleX, awningBaseY + 0.02 * S, porchFrontZ], [sgn * (poleX + 0.24 * S), 0.16 * S, porchFrontZ + 0.42 * S], L.rRope, matLeather, { parent: animGroup, embed: 0.015 * S });
    }

    // Hanging brass camp lantern suspended from front ridge pole extension
    const lanternZ = porchFrontZ - 0.12 * S;
    const lanternTopY = ridgeY - 0.04 * S;
    const lanternBodyY = lanternTopY - 0.26 * S;
    makeStrutBetween('lantern_hang_hook', [0, ridgeY, lanternZ], [0, lanternBodyY + 0.11 * S, lanternZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    const lanternCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.03 * S], [0.04 * S, 0.06 * S], [0, 0.07 * S]], 10);
    const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternBodyY + 0.065 * S, lanternZ);
    const lanternBase = makeMesh('camp_lantern_base', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.092 * S, 0.045 * S], [0.07 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
    lanternBase.position.set(0, lanternBodyY - 0.11 * S, lanternZ);
    const lanternCore = markNamedPart(makeMesh('camp_lantern_core', makeLatheProfile([[0, -0.055 * S], [0.042 * S, -0.04 * S], [0.046 * S, 0.015 * S], [0.022 * S, 0.055 * S], [0, 0.062 * S]], 10), matGlow, false));
    lanternCore.position.set(0, lanternBodyY, lanternZ);
    const lanternGlass = makeMesh('camp_lantern_glass', makeLatheProfile([[0, -0.065 * S], [0.072 * S, -0.06 * S], [0.078 * S, 0], [0.068 * S, 0.065 * S], [0, 0.068 * S]], 12), matGlass, false);
    lanternGlass.position.set(0, lanternBodyY, lanternZ);
    animGroup.add(lanternCap, lanternBase, lanternCore, lanternGlass);
    lanternCapGeo.dispose();

    // Porch welcome camp mat
    const porchMat = makeMesh('tent_porch_mat', makeRoundedBox(L.doorOpenW * 0.85, 0.036 * S, 0.56 * S, 0.014 * S, 1, 2.4), matWood);
    porchMat.position.set(0, 0.018 * S, L.wallD * 0.5 + L.awningLen * 0.52);
    animGroup.add(porchMat);
  }
  pegGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, matInnerY + 0.08 * S, L.wallD * 0.5 - L.vestibuleDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, ridgeY + L.rPole, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hasPorchAwning ? 0.04 * S : 0.02 * S, L.wallD * 0.5 + (L.hasPorchAwning ? L.awningLen * 0.52 : 0.36 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tent_main',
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