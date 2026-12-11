// Asset: aquarium_tank | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Openable rear-hinged LED canopy hood, front cabinet service doors, recessed interior aquascape (gravel bed, volcanic rocks, coral/kelp, sunken ruin arch, rear filter & heater), 512px digital temp controller decal, FrontSide outer glass vitrine.

export const meta = {
  id: 'aquarium_tank',
  name: 'Aquarium Tank',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['display_fixture', 'openable_lid', 'openable_cabinet', 'night_illuminated'],
  sceneTags: ['aquarium', 'fish_tank', 'interior', 'furniture', 'display', 'aquascape', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the closed aquarium canopy hood for small decor or fish food cans',
    interior_socket: 'Center of the underwater gravel aquascape for spawning fish or bubble VFX',
    slot_1: 'Inside lower cabinet sump shelf for filter canisters or maintenance supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'reef_walnut',
      options: ['reef_walnut', 'planted_nordic', 'abyssal_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.60,
      step: 0.05
    },
    hasCoralScenery: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Reef Walnut Aquarium',
      values: { colorway: 'reef_walnut', accentColor: '', widthSpan: 1.25, hasCoralScenery: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Tank',
      values: { colorway: 'planted_nordic', accentColor: '', widthSpan: 0.90, hasCoralScenery: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Reef Showcase',
      values: { colorway: 'reef_walnut', accentColor: '', widthSpan: 1.60, hasCoralScenery: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Reef',
      values: { colorway: 'abyssal_slate', accentColor: '#00E5FF', widthSpan: 1.30, hasCoralScenery: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Aquascape',
      values: { colorway: 'planted_nordic', accentColor: '#FF9E2C', widthSpan: 1.45, hasCoralScenery: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tropical_clownfish',
    'coral_reef_cluster',
    'wooden_display_cabinet',
    'cozy_floor_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['reef_walnut', 'planted_nordic', 'abyssal_slate'], 'reef_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.90, 1.60, 1.25);
  const hasCoralScenery = options.hasCoralScenery !== undefined ? Boolean(options.hasCoralScenery) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasCoralScenery, openAmount, nightMode, scale: S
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
    reef_walnut: {
      wood: '#7A4F2B',
      frame: '#2B313A',
      brass: '#D4A24C',
      gravel: '#E2C285',
      rock: '#6C7480',
      coral: '#FF3B6B',
      kelp: '#3B8C5A',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    planted_nordic: {
      wood: '#D8B98E',
      frame: '#424A56',
      brass: '#B8C4D0',
      gravel: '#C4A878',
      rock: '#7A828E',
      coral: '#FF8A80',
      kelp: '#56A846',
      glass: '#9EE0F8',
      glow: '#FF9E2C'
    },
    abyssal_slate: {
      wood: '#3A414A',
      frame: '#1E232A',
      brass: '#D4A24C',
      gravel: '#525964',
      rock: '#2E333B',
      coral: '#FF3B6B',
      kelp: '#2E6F40',
      glass: '#74C2E8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.reef_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tankW = widthSpan * S;
  const tankD = 0.56 * S;
  const footH = 0.06 * S;
  const plinthH = 0.05 * S;
  const cabH = 0.58 * S;
  const counterH = 0.045 * S;
  const collarH = 0.048 * S;
  const glassH = 0.54 * S;
  const hoodH = 0.095 * S;
  const cabBaseY = footH + plinthH;
  const counterTopY = cabBaseY + cabH + counterH;
  const tankBottomY = counterTopY + collarH * 0.65;
  const hoodHingeY = counterTopY + collarH + glassH - 0.012 * S;
  const hoodHingeZ = -tankD * 0.5 + 0.018 * S;
  const totalH = hoodHingeY + hoodH;

  const L = strictLayout({
    S,
    tankW,
    tankD,
    footH,
    plinthH,
    cabH,
    counterH,
    collarH,
    glassH,
    hoodH,
    cabBaseY,
    counterTopY,
    tankBottomY,
    hoodHingeY,
    hoodHingeZ,
    totalH,
    hasCoralScenery: hasCoralScenery ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_aqua_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_aqua_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_aqua_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGravel = makeMat('mat_aqua_gravel', 'stone_mineral', {
    color: pal.gravel,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cork'
  });
  const matRock = makeMat('mat_aqua_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.86,
    metalness: 0.03
  });
  const matCoral = makeMat('mat_aqua_coral', 'organic_skin', {
    color: pal.coral,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'scales',
    emissive: pal.coral,
    emissiveIntensity: nightMode ? 0.45 : 0.06,
    dayEmissive: pal.coral,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.coral,
    nightEmissiveIntensity: 0.45
  });
  const matKelp = makeMat('mat_aqua_kelp', 'cloth_accent', {
    color: pal.kelp,
    roughness: 0.64,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_aqua_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_aqua_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.reef_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_aqua_wood) matByName.mat_aqua_wood.color.set(p.wood);
    if (matByName.mat_aqua_frame) matByName.mat_aqua_frame.color.set(p.frame);
    if (matByName.mat_aqua_brass) matByName.mat_aqua_brass.color.set(p.brass);
    if (matByName.mat_aqua_gravel) matByName.mat_aqua_gravel.color.set(p.gravel);
    if (matByName.mat_aqua_rock) matByName.mat_aqua_rock.color.set(p.rock);
    if (matByName.mat_aqua_coral) {
      matByName.mat_aqua_coral.color.set(p.coral);
      setDayEmissive(matByName.mat_aqua_coral, p.coral, 0.06);
      setNightEmissive(matByName.mat_aqua_coral, p.coral, 0.45);
    }
    if (matByName.mat_aqua_kelp) matByName.mat_aqua_kelp.color.set(p.kelp);
    if (matByName.mat_aqua_glass) matByName.mat_aqua_glass.color.set(p.glass);
    if (matByName.mat_aqua_glow) {
      matByName.mat_aqua_glow.color.set(gHex);
      setDayEmissive(matByName.mat_aqua_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_aqua_glow, gHex, 1.55);
    }
  });

  // 1. Turned Legs & Lower Plinth Base (continuous structural support, zero floating legs)
  const rFootBot = 0.032 * S;
  const rFootTop = 0.044 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFootBot, 0],
    [rFootTop, L.footH * 0.72],
    [rFootTop * 0.92, L.footH + 0.015 * S],
    [0, L.footH + 0.015 * S]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [rFootBot + 0.003 * S, 0],
    [rFootBot + 0.005 * S, L.footH * 0.38],
    [0, L.footH * 0.38]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.tankW * 0.5 - 0.085 * S);
      const fz = sz * (L.tankD * 0.5 - 0.075 * S);
      const foot = markNamedPart(makeMesh(`bench_leg_${tag}`, footGeo, matWood));
      foot.position.set(fx, 0, fz);
      const ferrule = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(foot, ferrule);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tankW + 0.024 * S, L.plinthH, L.tankD + 0.024 * S, 0.012 * S, 2, L.smoothness)
  );
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Recessed Cabinet Body (True hollow +Z cavity for openable front doors + interior sump shelf)
  const cabWallBorder = 0.055 * S;
  const cabRecessD = L.tankD * 0.76;
  const cabGeo = makeRecessedPanel(
    L.tankW,
    L.cabH,
    L.tankD,
    cabWallBorder,
    cabRecessD,
    0.014 * S,
    { upAxis: '+z' }
  );
  const cabMesh = markNamedPart(makeMesh('cabinet_carcass', cabGeo, matWood));
  cabMesh.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Interior sump shelf & canister filter inside cabinet recess
  const innerShelfW = L.tankW - cabWallBorder * 2.2;
  const innerShelfD = cabRecessD - 0.03 * S;
  const shelfGeo = makeRoundedBox(innerShelfW, 0.024 * S, innerShelfD, 0.006 * S, 1, 2.4);
  const shelfMesh = makeMesh('cabinet_sump_shelf', shelfGeo, matFrame);
  shelfMesh.position.set(0, L.cabBaseY + L.cabH * 0.44, L.tankD * 0.5 - cabRecessD * 0.5 - 0.01 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const rCanister = 0.068 * S;
  const canisterH = L.cabH * 0.34;
  const canisterGeo = makeLatheProfile([
    [0, 0],
    [rCanister, 0],
    [rCanister, canisterH * 0.85],
    [rCanister * 1.08, canisterH * 0.90],
    [rCanister * 0.92, canisterH],
    [0, canisterH]
  ], 12);
  const canisterMesh = makeMesh('cabinet_sump_canister', canisterGeo, matFrame);
  canisterMesh.position.set(-innerShelfW * 0.26, L.cabBaseY + cabWallBorder, L.tankD * 0.5 - cabRecessD * 0.55);
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  // 3. Back 3/4 Service Paneling, Plumbing Manifold & Cable Routing
  const rearPanelGeo = makeRecessedPanel(
    L.tankW * 0.78,
    L.cabH * 0.72,
    0.028 * S,
    0.032 * S,
    0.014 * S,
    0.006 * S,
    { upAxis: '-z' }
  );
  const rearPanel = markNamedPart(makeMesh('cabinet_rear_service_bay', rearPanelGeo, matFrame));
  rearPanel.position.set(0, L.cabBaseY + L.cabH * 0.5, -L.tankD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  for (const [pIdx, px] of [[-1, -L.tankW * 0.22], [1, L.tankW * 0.22]]) {
    const tag = pIdx < 0 ? 'inflow' : 'outflow';
    makeStrutBetween(
      `rear_plumbing_pipe_${tag}`,
      [px, L.cabBaseY + L.cabH * 0.35, -L.tankD * 0.5 - 0.012 * S],
      [px, L.hoodHingeY - 0.02 * S, -L.tankD * 0.5 - 0.018 * S],
      0.016 * S,
      matFrame,
      { parent: animGroup, embed: 0.015 * S }
    );
    const valve = makeMesh(
      `rear_plumbing_valve_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5)),
      matBrass
    );
    valve.position.set(px, L.counterTopY, -L.tankD * 0.5 - 0.016 * S);
    animGroup.add(valve);
  }

  // 4. Articulated Front Cabinet Doors (door_l_pivot on +X, door_r_pivot on -X, swinging outward +Z)
  const doorOpenPreviewRad = openAmount * 1.15;
  const doorBayW = L.tankW - cabWallBorder * 2.0;
  const singleDoorW = doorBayW * 0.5 - 0.006 * S;
  const doorH = L.cabH - cabWallBorder * 1.6;
  const doorThick = 0.026 * S;
  const doorHingeZ = L.tankD * 0.5 + 0.008 * S;
  const doorCenterY = L.cabBaseY + L.cabH * 0.5;

  const doorPanelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(singleDoorW, doorH, doorThick, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })
  );
  const handleGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.020 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.6)
  );

  for (const sgn of [1, -1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (doorBayW * 0.5);
    const doorPivot = markNamedPart(mountPivotAtLocal(
      `door_${sideTag}_pivot`,
      animGroup,
      [hingeX, doorCenterY, doorHingeZ],
      {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sgn > 0 ? { y: [-105, 0] } : { y: [0, 105] },
        defaultOpenRatio: openAmount
      }
    ));
    const doorOff = makeOffsetGroup(doorPivot, `door_${sideTag}_offset`, {
      rot: [0, -sgn * doorOpenPreviewRad, 0]
    });

    const doorPanel = markNamedPart(makeMesh(`cabinet_door_${sideTag}`, doorPanelGeo, matWood));
    doorPanel.position.set(-sgn * (singleDoorW * 0.5), 0, doorThick * 0.5);
    const doorHandle = makeMesh(`cabinet_handle_${sideTag}`, handleGeo, matBrass);
    doorHandle.position.set(-sgn * (singleDoorW - 0.045 * S), 0.04 * S, doorThick + 0.010 * S);
    doorOff.add(doorPanel, doorHandle);
  }
  doorPanelGeo.dispose();
  handleGeo.dispose();

  // 5. Countertop Slab & Tank Base Collar Frame + Digital Controller Plaque
  const counterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tankW + 0.032 * S, L.counterH, L.tankD + 0.032 * S, 0.014 * S, 2, L.smoothness)
  );
  const counterMesh = markNamedPart(makeMesh('cabinet_countertop', counterGeo, matWood));
  counterMesh.position.set(0, L.counterTopY - L.counterH * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tankW + 0.008 * S, L.collarH, L.tankD + 0.008 * S, 0.010 * S, 2, L.smoothness)
  );
  const collarMesh = markNamedPart(makeMesh('tank_bottom_collar', collarGeo, matFrame));
  collarMesh.position.set(0, L.counterTopY + L.collarH * 0.5 - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Digital temperature & reef controller screen mounted on front of tank collar
  const ctrlFrameGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.18 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.5)
  );
  const ctrlFrame = makeMesh('tank_controller_bezel', ctrlFrameGeo, matBrass);
  mountOnBounds(ctrlFrame, collarMesh, '+z', 0.004 * S, [L.tankW * 0.30, 0, 0], animGroup);
  ctrlFrameGeo.dispose();

  const matCtrlDecal = makeCanvasDecal('mat_aqua_ctrl_decal', (ctx, w, h) => {
    ctx.fillStyle = '#0D1824';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 44px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('25.4°C  pH 8.1', 24, h * 0.5, w - 48);
  }, {
    width: 256,
    height: 96,
    transparent: false,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('tank_controller_screen', ctrlFrame, matCtrlDecal, [0.155 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4 Vertical Corner Mullion Struts framing the glass tank (stepped outside glass to prevent coplanar Z-fighting)
  const postW = 0.030 * S;
  const postGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(postW, L.glassH + 0.016 * S, postW, 0.007 * S, 1, 2.6)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`tank_corner_post_${tag}`, postGeo, matFrame);
      post.position.set(
        sx * (L.tankW * 0.5 - postW * 0.35),
        L.counterTopY + L.collarH + L.glassH * 0.5 - 0.008 * S,
        sz * (L.tankD * 0.5 - postW * 0.35)
      );
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  // 6. Underwater Interior Aquascape (Gravel bed, rocks, internal filter, heater, optional coral & sunken arch)
  const innerW = L.tankW - 0.056 * S;
  const innerD = L.tankD - 0.056 * S;
  const gravelH = 0.075 * S;
  const gravelGeo = makeRoundedBox(innerW, gravelH, innerD, 0.018 * S, 2, 2.2);
  const gravelMesh = markNamedPart(makeMesh('aquascape_gravel_bed', gravelGeo, matGravel));
  gravelMesh.position.set(0, L.tankBottomY + gravelH * 0.5, 0);
  animGroup.add(gravelMesh);
  gravelGeo.dispose();

  const gravelTopY = L.tankBottomY + gravelH - 0.012 * S;

  // Sculpted volcanic stones (faceted + highlighted)
  const rockMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.6, scaleX: 1.35, scaleY: 1.15, scaleZ: 0.95, seed: 19
  })));
  const rockMain = markNamedPart(makeMesh('aquascape_rock_main', rockMainGeo, matRock));
  rockMain.position.set(-innerW * 0.22, gravelTopY + 0.08 * S, -innerD * 0.08);
  rockMain.rotation.set(0.05, 0.35, -0.06);
  animGroup.add(rockMain);
  rockMainGeo.dispose();

  const rockSecGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.8, scaleX: 1.15, scaleY: 0.90, scaleZ: 1.10, seed: 31
  })));
  const rockSec = makeMesh('aquascape_rock_secondary', rockSecGeo, matRock);
  rockSec.position.set(innerW * 0.24, gravelTopY + 0.055 * S, innerD * 0.12);
  rockSec.rotation.set(-0.04, -0.45, 0.05);
  animGroup.add(rockSec);
  rockSecGeo.dispose();

  // Internal corner water filter & glowing aerator bar
  const intFilterH = L.glassH * 0.64;
  const intFilterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068 * S, intFilterH, 0.068 * S, 0.012 * S, 1, 2.5)
  );
  const intFilter = markNamedPart(makeMesh('aquarium_internal_filter', intFilterGeo, matFrame));
  intFilter.position.set(
    -innerW * 0.5 + 0.052 * S,
    gravelTopY + intFilterH * 0.5,
    -innerD * 0.5 + 0.052 * S
  );
  animGroup.add(intFilter);
  intFilterGeo.dispose();

  const aeratorGeo = makeRoundedBox(innerW * 0.46, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.4);
  const aeratorBar = makeMesh('aquarium_aerator_bar', aeratorGeo, matGlow, false);
  aeratorBar.position.set(0, gravelTopY + 0.008 * S, -innerD * 0.34);
  animGroup.add(aeratorBar);
  aeratorGeo.dispose();

  // Optional Coral Reef, Kelp & Sunken Arch Scenery (`hasCoralScenery` structure knob)
  if (hasCoralScenery) {
    const archPts = [
      [-0.13 * S, 0],
      [-0.11 * S, 0.22 * S],
      [0, 0.28 * S],
      [0.11 * S, 0.22 * S],
      [0.13 * S, 0],
      [0.075 * S, 0],
      [0.065 * S, 0.15 * S],
      [0, 0.19 * S],
      [-0.065 * S, 0.15 * S],
      [-0.075 * S, 0]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      archPts,
      0.065 * S,
      0.008 * S,
      { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const archMesh = markNamedPart(makeMesh('aquascape_sunken_arch', archGeo, matRock));
    archMesh.position.set(0.04 * S, gravelTopY - 0.005 * S, -0.02 * S);
    archMesh.rotation.y = -0.22;
    animGroup.add(archMesh);
    archGeo.dispose();

    // Branching coral tubes
    const coralBranch1 = makeTaperedTube(
      [
        [-innerW * 0.20, gravelTopY + 0.12 * S, -innerD * 0.06],
        [-innerW * 0.24, gravelTopY + 0.22 * S, -innerD * 0.02],
        [-innerW * 0.28, gravelTopY + 0.31 * S, 0.02 * S]
      ],
      [0.028 * S, 0.022 * S, 0.014 * S],
      10,
      8
    );
    const coralMesh1 = markNamedPart(makeMesh('aquascape_coral_branch_l', coralBranch1, matCoral));
    animGroup.add(coralMesh1);

    const coralBranch2 = makeTaperedTube(
      [
        [-innerW * 0.18, gravelTopY + 0.12 * S, -innerD * 0.08],
        [-innerW * 0.12, gravelTopY + 0.24 * S, -innerD * 0.04],
        [-innerW * 0.09, gravelTopY + 0.33 * S, -0.01 * S]
      ],
      [0.025 * S, 0.019 * S, 0.012 * S],
      10,
      8
    );
    const coralMesh2 = makeMesh('aquascape_coral_branch_r', coralBranch2, matCoral);
    animGroup.add(coralMesh2);

    // Glowing reef anemone crown
    const anemoneGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.5, scaleX: 1.25, scaleY: 0.75, scaleZ: 1.25, seed: 42
    });
    const anemoneMesh = makeMesh('aquascape_glow_anemone', anemoneGeo, matGlow, false);
    anemoneMesh.position.set(innerW * 0.23, gravelTopY + 0.11 * S, innerD * 0.11);
    animGroup.add(anemoneMesh);
    anemoneGeo.dispose();

    // Wavy kelp ribbons
    for (const [kIdx, kx, kz, kh] of [
      [1, innerW * 0.34, -innerD * 0.18, 0.34],
      [2, innerW * 0.30, -innerD * 0.26, 0.28],
      [3, -innerW * 0.34, innerD * 0.14, 0.30]
    ]) {
      const kelpGeo = makeTaperedTube(
        [
          [kx, gravelTopY, kz],
          [kx + 0.022 * S, gravelTopY + kh * 0.35 * S, kz + 0.015 * S],
          [kx - 0.018 * S, gravelTopY + kh * 0.70 * S, kz - 0.012 * S],
          [kx + 0.012 * S, gravelTopY + kh * S, kz + 0.008 * S]
        ],
        [0.016 * S, 0.022 * S, 0.018 * S, 0.006 * S],
        10,
        8,
        { profile: 'ribbon', aspect: 2.4, normalHint: [0, 0, 1] }
      );
      const kelpMesh = makeMesh(`aquascape_kelp_frond_${kIdx}`, kelpGeo, matKelp);
      animGroup.add(kelpMesh);
    }
  }

  // 7. Outer Watertight Glass Enclosure (FrontSide, depthWrite: false, stepped inside corner posts)
  const glassGeo = makeRoundedBox(
    L.tankW - 0.016 * S,
    L.glassH,
    L.tankD - 0.016 * S,
    0.010 * S,
    1,
    2.4
  );
  const glassMesh = markNamedPart(makeMesh('tank_glass_vitrine', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.counterTopY + L.collarH + L.glassH * 0.5 - 0.008 * S, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 8. Hinged Top Canopy Hood (`lid_pivot` at upper-rear rim `Z <= baseCenter.z`, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [0, L.hoodHingeY, L.hoodHingeZ],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.15, 0, 0]
  });

  // Hollow downward-recessed canopy hood so open state reveals underside LED array without solid bottom clipping
  const hoodW = L.tankW + 0.014 * S;
  const hoodD = L.tankD + 0.014 * S;
  const hoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    hoodW,
    L.hoodH,
    hoodD,
    0.042 * S,
    L.hoodH * 0.62,
    0.014 * S,
    { upAxis: '-y' }
  ));
  const hoodMesh = markNamedPart(makeMesh('tank_canopy_hood', hoodGeo, matFrame));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.tankD * 0.5 - 0.018 * S);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Top decorative wood crown insert & brass feeder hatch on top of canopy
  const hoodCrownGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(hoodW * 0.84, 0.018 * S, hoodD * 0.72, 0.006 * S, 1, 2.5)
  );
  const hoodCrown = makeMesh('tank_canopy_crown', hoodCrownGeo, matWood);
  hoodCrown.position.set(0, L.hoodH + 0.006 * S, L.tankD * 0.5 - 0.018 * S);
  lidOffset.add(hoodCrown);
  hoodCrownGeo.dispose();

  const feederHatchGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.16 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.6)
  );
  const feederHatch = makeMesh('tank_feeder_hatch', feederHatchGeo, matBrass);
  feederHatch.position.set(-hoodW * 0.22, L.hoodH + 0.018 * S, L.tankD * 0.5 + 0.06 * S);
  lidOffset.add(feederHatch);
  feederHatchGeo.dispose();

  // Underside LED light bar inside canopy recess
  const ledBarGeo = makeRoundedBox(hoodW * 0.76, 0.020 * S, 0.065 * S, 0.006 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('tank_canopy_led_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.hoodH * 0.42, L.tankD * 0.5 - 0.018 * S);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', lidOffset, [0, L.hoodH + 0.015 * S, L.tankD * 0.5 - 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, gravelTopY + L.glassH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [innerShelfW * 0.22, L.cabBaseY + L.cabH * 0.44 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_aquarium_main',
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