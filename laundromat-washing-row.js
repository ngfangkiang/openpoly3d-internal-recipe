// Asset: laundromat_washing_row | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial coin-op front-loading laundromat washing row with articulated porthole doors, recessed stainless drums, and optional overhead supply shelf.
export const meta = {
  id: 'laundromat_washing_row',
  name: 'Laundromat Washing Row',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['surface_placement', 'openable_door', 'commercial_appliance', 'customizable_colorway'],
  sceneTags: ['laundromat', 'washer', 'appliance', 'retail', 'interior', 'coin_op', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the folding countertop above the washing machines for laundry baskets or detergent props',
    interior_socket: 'Inside the primary washer drum cavity for laundry bundles or pickup items',
    top_stack: 'Uppermost usable horizontal shelf surface for stacking supplies or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_mint',
      options: ['retro_mint', 'classic_chrome', 'sunset_coin_op']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasOverheadShelf: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Mint 3-Bay Row',
      values: { colorway: 'retro_mint', accentColor: '', machineCount: 3, hasOverheadShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Bay Chrome',
      values: { colorway: 'classic_chrome', accentColor: '', machineCount: 2, hasOverheadShelf: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 4-Bay Laundromat',
      values: { colorway: 'sunset_coin_op', accentColor: '', machineCount: 4, hasOverheadShelf: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night 24H Wash',
      values: { colorway: 'retro_mint', accentColor: '#00E5FF', machineCount: 3, hasOverheadShelf: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Counter 3-Bay',
      values: { colorway: 'sunset_coin_op', accentColor: '#FF9E2C', machineCount: 3, hasOverheadShelf: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'laundromat_folding_table',
    'coin_change_machine',
    'rolling_laundry_cart',
    'detergent_vending_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_mint', 'classic_chrome', 'sunset_coin_op'], 'retro_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineCount = clampInt(options.machineCount, 2, 4, 3);
  const hasOverheadShelf = options.hasOverheadShelf !== undefined ? Boolean(options.hasOverheadShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineCount, hasOverheadShelf, openAmount, nightMode, scale: S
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
    retro_mint:     { body: '#8FD6C4', trim: '#2E5E5A', counter: '#D9B482', plinth: '#68717C', cloth: '#F48FB1', jug: '#2F6FD6', glow: '#00E5FF' },
    classic_chrome: { body: '#DCE3EA', trim: '#38414C', counter: '#B68A58', plinth: '#565E68', cloth: '#56A846', jug: '#E85D4A', glow: '#38E8FF' },
    sunset_coin_op: { body: '#F4C98B', trim: '#C9483B', counter: '#8E5A34', plinth: '#5C5754', cloth: '#4EA8DE', jug: '#FF9E2C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_mint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const unitW = 0.72 * S;
  const unitGap = 0.04 * S;
  const unitH = 1.02 * S;
  const unitD = 0.74 * S;
  const plinthH = 0.14 * S;
  const plinthD = unitD + 0.08 * S;
  const rowSpanW = machineCount * unitW + (machineCount - 1) * unitGap;
  const rowW = rowSpanW + 0.12 * S;
  const counterThick = 0.042 * S;
  const counterTopY = plinthH + unitH + counterThick;
  const shelfY = counterTopY + 0.56 * S;
  const shelfThick = 0.034 * S;
  const shelfD = 0.44 * S;
  const shelfTopY = shelfY + shelfThick * 0.5;
  const signH = 0.24 * S;
  const drumCenterY = plinthH + 0.43 * S;
  const rDrum = 0.22 * S;
  const rDoor = 0.248 * S;
  const rDial = 0.036 * S;
  const rPipe = 0.020 * S;
  const rBasket = 0.16 * S;
  const recessDepth = 0.17 * S;

  const L = strictLayout({
    S, machineCount, hasOverheadShelf,
    unitW, unitGap, unitH, unitD, plinthH, plinthD, rowSpanW, rowW,
    counterThick, counterTopY, shelfY, shelfThick, shelfD, shelfTopY, signH,
    drumCenterY, rDrum, rDoor, rDial, rPipe, rBasket, recessDepth
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_laundry_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_laundry_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.12
  });
  const matChrome = makeMat('mat_laundry_chrome', 'metal_hardware', {
    color: '#CBD5DF', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_laundry_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCopper = makeMat('mat_laundry_copper', 'metal_hardware', {
    color: '#C87E4A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPlinth = makeMat('mat_laundry_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02
  });
  const matCounter = makeMat('mat_laundry_counter', 'wood_natural', {
    color: pal.counter, roughness: 0.70, metalness: 0.02
  });
  const matRubber = makeMat('mat_laundry_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_laundry_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCloth = makeMat('mat_laundry_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matJug = makeMat('mat_laundry_jug', 'primary_surface', {
    color: pal.jug, roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_laundry_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPanelDecal = makeCanvasDecal('mat_laundry_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A6578';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASH 28m', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HEAVY CYCLE · $2.50', w * 0.5, h * 0.76, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.24, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_laundry_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4C98B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPIN & SUDS · 24H', w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = '#8FD6C4';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('COIN-OP SELF SERVICE LAUNDRY', w * 0.5, h * 0.78, w - 56);
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.08, transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_laundry_body) matByName.mat_laundry_body.color.set(p.body);
    if (matByName.mat_laundry_trim) matByName.mat_laundry_trim.color.set(p.trim);
    if (matByName.mat_laundry_counter) matByName.mat_laundry_counter.color.set(p.counter);
    if (matByName.mat_laundry_plinth) matByName.mat_laundry_plinth.color.set(p.plinth);
    if (matByName.mat_laundry_cloth) matByName.mat_laundry_cloth.color.set(p.cloth);
    if (matByName.mat_laundry_jug) matByName.mat_laundry_jug.color.set(p.jug);
    if (matByName.mat_laundry_glow) {
      matByName.mat_laundry_glow.color.set(gHex);
      setDayEmissive(matByName.mat_laundry_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_laundry_glow, gHex, 1.45);
    }
    if (matByName.mat_laundry_panel_decal) {
      setDayEmissive(matByName.mat_laundry_panel_decal, '#00E5FF', 0.14);
      setNightEmissive(matByName.mat_laundry_panel_decal, gHex, 0.95);
    }
    if (matByName.mat_laundry_sign_decal) {
      setDayEmissive(matByName.mat_laundry_sign_decal, '#FFF6E5', 0.10);
      setNightEmissive(matByName.mat_laundry_sign_decal, gHex, 0.85);
    }
  });

  // 1. Shared Plinth Base & Rear Utility Plumbing Manifold
  const plinthMesh = markNamedPart(makeMesh(
    'laundry_plinth',
    makeRoundedBox(L.rowW, L.plinthH, L.plinthD, 0.018 * S, 2, smoothVal),
    matPlinth
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const toeKickMesh = makeMesh(
    'laundry_plinth_toekick',
    makeRoundedBox(L.rowW - 0.10 * S, 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.5),
    matDarkMetal
  );
  toeKickMesh.position.set(0, 0.044 * S, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(toeKickMesh);

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH + 0.008 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matDarkMetal);
      cap.position.set(sx * (L.rowW * 0.5 - 0.022 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  const pipeZ = -L.unitD * 0.5 - 0.032 * S;
  makeStrutBetween('rear_pipe_hot', [-L.rowSpanW * 0.48, L.plinthH + 0.24 * S, pipeZ], [L.rowSpanW * 0.48, L.plinthH + 0.24 * S, pipeZ], L.rPipe, matCopper, { parent: animGroup, embed: 0.01 * S });
  makeStrutBetween('rear_pipe_drain', [-L.rowSpanW * 0.48, L.plinthH + 0.12 * S, pipeZ], [L.rowSpanW * 0.48, L.plinthH + 0.12 * S, pipeZ], L.rPipe * 1.35, matDarkMetal, { parent: animGroup, embed: 0.01 * S });

  // 2. Shared Geometries for Washer Units
  const cabinetGeo = makeRecessedPanel(L.unitW, L.unitH, L.unitD, 0.052 * S, L.recessDepth, 0.020 * S, { upAxis: '+z' });
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW - 0.115 * S, 0.18 * S, 0.09 * S, 0.014 * S, 2, 2.5));
  const drumDepth = L.recessDepth - 0.018 * S;
  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rDrum, 0],
    [L.rDrum, drumDepth],
    [L.rDrum - 0.022 * S, drumDepth],
    [L.rDrum - 0.022 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const gasketGeo = new THREE.TorusGeometry(L.rDrum - 0.006 * S, 0.020 * S, 8, 18);
  const baffleGeo = makeRoundedBox(0.024 * S, 0.036 * S, drumDepth - 0.038 * S, 0.008 * S, 1, 2.5);
  const tumbleGeo = makeSmoothBlob(L.rDrum * 0.44, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.8, scaleX: 1.22, scaleY: 0.65, scaleZ: 0.72, seed: 11 });
  const doorRingGeo = new THREE.TorusGeometry(L.rDoor, 0.030 * S, 10, 20);
  const glassDomeGeo = makeLatheProfile([
    [0, 0.052 * S],
    [L.rDoor * 0.55, 0.044 * S],
    [L.rDoor * 0.88, 0.018 * S],
    [L.rDoor - 0.014 * S, 0],
    [L.rDoor - 0.024 * S, 0],
    [L.rDoor * 0.84, 0.014 * S],
    [L.rDoor * 0.52, 0.036 * S],
    [0, 0.042 * S]
  ], 14);
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.115 * S, 0.044 * S, 0.010 * S, 2, 2.5));
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.046 * S, 0.008 * S, 1, 2.6));
  const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial * 0.86, 0.032 * S], [0, 0.034 * S]], 12);
  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.088 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const ledGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const rearPanelGeo = makeRecessedPanel(L.unitW - 0.14 * S, L.unitH * 0.44, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const ventSlatGeo = makeRoundedBox(L.unitW * 0.48, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);

  let firstMachineX = 0;

  for (let i = 0; i < L.machineCount; i++) {
    const ux = (i - (L.machineCount - 1) * 0.5) * (L.unitW + L.unitGap);
    if (i === 0) firstMachineX = ux;

    const cabMesh = markNamedPart(makeMesh(`washer_cabinet_${i + 1}`, cabinetGeo, matBody));
    cabMesh.position.set(ux, L.plinthH + L.unitH * 0.5, 0);
    animGroup.add(cabMesh);

    const fasciaY = L.plinthH + L.unitH - 0.148 * S;
    const fasciaZ = L.unitD * 0.5 - L.recessDepth + 0.082 * S;
    const fascia = makeMesh(`washer_fascia_${i + 1}`, fasciaGeo, matTrim);
    fascia.position.set(ux, fasciaY, fasciaZ);
    animGroup.add(fascia);

    mountSurfaceDecal(`washer_display_${i + 1}`, fascia, matPanelDecal, [0.19 * S, 0.095 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const dial = makeMesh(`washer_dial_${i + 1}`, dialGeo, matChrome);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(ux - 0.185 * S, fasciaY, fasciaZ + 0.042 * S);
    animGroup.add(dial);

    const coinBox = makeMesh(`washer_coinbox_${i + 1}`, coinSlotGeo, matChrome);
    coinBox.position.set(ux + 0.185 * S, fasciaY, fasciaZ + 0.044 * S);
    animGroup.add(coinBox);

    const statusLed = makeMesh(`washer_led_${i + 1}`, ledGeo, matGlow, false);
    statusLed.position.set(ux - 0.185 * S, fasciaY + 0.056 * S, fasciaZ + 0.046 * S);
    animGroup.add(statusLed);

    const drumBackZ = L.unitD * 0.5 - L.recessDepth + 0.008 * S;
    const drumMesh = makeMesh(`washer_drum_${i + 1}`, drumGeo, matChrome);
    drumMesh.rotation.x = Math.PI * 0.5;
    drumMesh.position.set(ux, L.drumCenterY, drumBackZ);
    animGroup.add(drumMesh);

    const gasket = makeMesh(`washer_gasket_${i + 1}`, gasketGeo, matRubber);
    gasket.position.set(ux, L.drumCenterY, drumBackZ + drumDepth - 0.004 * S);
    animGroup.add(gasket);

    for (let b = 0; b < 3; b++) {
      const ang = (b * Math.PI * 2) / 3 + 0.35;
      const baf = makeMesh(`washer_baffle_${i + 1}_${b + 1}`, baffleGeo, matDarkMetal);
      baf.position.set(
        ux + Math.cos(ang) * (L.rDrum - 0.036 * S),
        L.drumCenterY + Math.sin(ang) * (L.rDrum - 0.036 * S),
        drumBackZ + drumDepth * 0.52
      );
      baf.rotation.z = ang + Math.PI * 0.5;
      animGroup.add(baf);
    }

    const tumble = makeMesh(`washer_laundry_${i + 1}`, tumbleGeo, matCloth);
    tumble.position.set(ux, L.drumCenterY - L.rDrum * 0.38, drumBackZ + drumDepth * 0.48);
    animGroup.add(tumble);

    // Articulated Porthole Door (Zeroed Rest Pose, outward -Y rotation swings +X door face toward +Z)
    const doorPivotName = i === 0 ? 'door_l_pivot' : (i === L.machineCount - 1 ? 'door_r_pivot' : `door_${i + 1}_pivot`);
    const staggerRatio = i === 0 ? 1.0 : (i === L.machineCount - 1 ? 0.85 : 0.65);
    const effectiveOpen = openAmount * staggerRatio;
    const doorHingeX = ux - L.rDoor;
    const doorHingeZ = L.unitD * 0.5 + 0.010 * S;

    const doorPivot = markNamedPart(mountPivotAtLocal(doorPivotName, animGroup, [doorHingeX, L.drumCenterY, doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-95, 0] },
      defaultOpenRatio: effectiveOpen
    }));
    const doorOff = makeOffsetGroup(doorPivot, `${doorPivotName.replace('_pivot', '')}_offset`, {
      rot: [0, -effectiveOpen * 1.48, 0]
    });

    const hingeKnuckle = makeMesh(`washer_hinge_${i + 1}`, hingeGeo, matDarkMetal);
    hingeKnuckle.position.set(-0.008 * S, 0, -0.012 * S);
    const doorRing = markNamedPart(makeMesh(`washer_door_ring_${i + 1}`, doorRingGeo, matChrome));
    doorRing.position.set(L.rDoor, 0, 0.012 * S);
    const doorGlass = makeMesh(`washer_door_glass_${i + 1}`, glassDomeGeo, matGlass, false);
    doorGlass.rotation.x = Math.PI * 0.5;
    doorGlass.position.set(L.rDoor, 0, 0.012 * S);
    const doorHandle = makeMesh(`washer_door_handle_${i + 1}`, handleGeo, matTrim);
    doorHandle.position.set(L.rDoor * 2 - 0.014 * S, 0, 0.036 * S);
    doorOff.add(hingeKnuckle, doorRing, doorGlass, doorHandle);

    // Rear Service Panel & Exhaust Louvers (-Z Face)
    const rearPanel = makeMesh(`washer_rear_panel_${i + 1}`, rearPanelGeo, matDarkMetal);
    rearPanel.position.set(ux, L.plinthH + L.unitH * 0.62, -L.unitD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    for (let v = 0; v < 3; v++) {
      const slat = makeMesh(`washer_vent_${i + 1}_${v + 1}`, ventSlatGeo, matChrome);
      slat.position.set(ux, L.plinthH + L.unitH * (0.52 + v * 0.075), -L.unitD * 0.5 - 0.014 * S);
      animGroup.add(slat);
    }

    makeStrutBetween(
      `washer_hose_${i + 1}`,
      [ux, L.plinthH + 0.36 * S, -L.unitD * 0.5 + 0.01 * S],
      [ux, L.plinthH + 0.14 * S, pipeZ],
      0.014 * S, matRubber, { parent: animGroup, embed: 0.012 * S }
    );
  }

  cabinetGeo.dispose(); fasciaGeo.dispose(); drumGeo.dispose(); gasketGeo.dispose();
  baffleGeo.dispose(); tumbleGeo.dispose(); doorRingGeo.dispose(); glassDomeGeo.dispose();
  handleGeo.dispose(); hingeGeo.dispose(); dialGeo.dispose(); coinSlotGeo.dispose();
  ledGeo.dispose(); rearPanelGeo.dispose(); ventSlatGeo.dispose();

  // 3. Continuous Folding Countertop & Backsplash
  const counterMesh = markNamedPart(makeMesh(
    'laundry_folding_counter',
    makeRoundedBox(L.rowW - 0.02 * S, L.counterThick, L.unitD + 0.04 * S, 0.014 * S, 2, smoothVal),
    matCounter
  ));
  counterMesh.position.set(0, L.plinthH + L.unitH + L.counterThick * 0.5, 0.01 * S);
  animGroup.add(counterMesh);

  const backsplash = makeMesh(
    'laundry_backsplash',
    makeRoundedBox(L.rowW - 0.04 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.5),
    matTrim
  );
  backsplash.position.set(0, L.counterTopY + 0.040 * S, -L.unitD * 0.5 + 0.008 * S);
  animGroup.add(backsplash);

  // 4. Optional Overhead Supply Shelf, Illuminated Header Sign & Asymmetric Laundry Props
  if (L.hasOverheadShelf) {
    const postZ = -L.unitD * 0.5 + 0.036 * S;
    const postTopY = L.shelfY + L.signH + 0.05 * S;
    for (const sgn of [-1, 1]) {
      const px = sgn * (L.rowW * 0.5 - 0.06 * S);
      makeStrutBetween(
        `shelf_upright_${sgn > 0 ? 'l' : 'r'}`,
        [px, L.counterTopY - 0.02 * S, postZ],
        [px, postTopY, postZ],
        0.022 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S }
      );
      makeStrutBetween(
        `shelf_brace_${sgn > 0 ? 'l' : 'r'}`,
        [px, L.shelfY - 0.14 * S, postZ],
        [px, L.shelfY - 0.01 * S, postZ + L.shelfD * 0.72],
        0.014 * S, matDarkMetal, { parent: animGroup, embed: 0.014 * S }
      );
    }

    const shelfMesh = markNamedPart(makeMesh(
      'laundry_overhead_shelf',
      makeRoundedBox(L.rowW - 0.04 * S, L.shelfThick, L.shelfD, 0.012 * S, 2, 2.5),
      matChrome
    ));
    shelfMesh.position.set(0, L.shelfY, postZ + L.shelfD * 0.5 - 0.02 * S);
    animGroup.add(shelfMesh);

    const lightBar = makeMesh(
      'shelf_under_lightbar',
      makeRoundedBox(L.rowW * 0.78, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.4),
      matGlow, false
    );
    lightBar.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.008 * S, postZ + L.shelfD * 0.65);
    animGroup.add(lightBar);

    const signW = Math.min(L.rowW - 0.14 * S, 1.85 * S);
    const signBox = markNamedPart(makeMesh(
      'laundry_header_sign',
      bakeConvexEdgeHighlight(makeRoundedBox(signW, L.signH, 0.065 * S, 0.014 * S, 2, 2.5)),
      matTrim
    ));
    signBox.position.set(0, L.shelfTopY + L.signH * 0.5 + 0.028 * S, postZ + 0.032 * S);
    animGroup.add(signBox);

    mountSurfaceDecal('laundry_header_sign_face', signBox, matSignDecal, [signW - 0.06 * S, L.signH - 0.045 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric Prop 1 (Left): Chunky Laundry Basket + Folded Towels
    const bx = -L.rowW * 0.30;
    const bz = postZ + L.shelfD * 0.56;
    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.78, 0],
      [L.rBasket, 0.18 * S],
      [L.rBasket * 1.06, 0.20 * S],
      [L.rBasket * 0.92, 0.20 * S],
      [L.rBasket * 0.70, 0.022 * S],
      [0, 0.022 * S]
    ], 14);
    const basket = markNamedPart(makeMesh('shelf_laundry_basket', basketGeo, matBody));
    basket.position.set(bx, L.shelfTopY - 0.004 * S, bz);
    animGroup.add(basket);
    basketGeo.dispose();

    const towelStack = makeMesh('shelf_folded_towels', makeRoundedBox(0.20 * S, 0.085 * S, 0.16 * S, 0.024 * S, 2, 2.2), matCloth);
    towelStack.position.set(bx, L.shelfTopY + 0.155 * S, bz);
    towelStack.rotation.y = 0.18;
    animGroup.add(towelStack);

    // Asymmetric Prop 2 (Right): Commercial Detergent Jug
    const jx = L.rowW * 0.32;
    const jugBody = markNamedPart(makeMesh('shelf_detergent_jug', makeRoundedBox(0.14 * S, 0.20 * S, 0.10 * S, 0.024 * S, 2, 2.3), matJug));
    jugBody.position.set(jx, L.shelfTopY + 0.098 * S, bz);
    jugBody.rotation.y = -0.24;
    const jugCapGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.044 * S], [0, 0.046 * S]], 10);
    const jugCap = makeMesh('shelf_detergent_cap', jugCapGeo, matChrome);
    jugCap.position.set(jx, L.shelfTopY + 0.194 * S, bz);
    animGroup.add(jugBody, jugCap);
    jugCapGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [firstMachineX, L.drumCenterY, 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasOverheadShelf ? L.shelfTopY : L.counterTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_laundry_row_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.counterTopY * 0.5, 0],
    halfExtents: [L.rowW * 0.5, L.counterTopY * 0.5, L.plinthD * 0.5],
    layer: 'prop'
  });

  if (L.hasOverheadShelf) {
    addCollider({
      name: 'col_laundry_shelf_canopy',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.shelfY + L.signH * 0.5, -L.unitD * 0.5 + L.shelfD * 0.5],
      halfExtents: [L.rowW * 0.5, (L.signH + L.shelfThick) * 0.5 + 0.04 * S, L.shelfD * 0.5],
      layer: 'prop'
    });
  } else {
    addAutoCollider(counterMesh, {
      name: 'col_laundry_countertop',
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