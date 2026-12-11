// Asset: factory_cardboard_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Four-flap articulated factory shipping carton

export const meta = {
  id: 'factory_cardboard_box',
  name: 'Factory Cardboard Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['factory', 'cardboard', 'box', 'shipping', 'warehouse', 'industrial', 'crate', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cardboard box cavity for factory components, foam inserts, or pickups',
    top_stack: 'Top center of rear top flap for stacking small props, clipboards, or parcels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_standard',
      options: ['kraft_standard', 'bleached_parcel', 'heavy_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.48,
      max: 0.96,
      step: 0.04
    },
    hasInnerParts: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Factory Parcel',
      values: { colorway: 'kraft_standard', accentColor: '', boxWidth: 0.68, hasInnerParts: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Carton',
      values: { colorway: 'bleached_parcel', accentColor: '', boxWidth: 0.48, hasInnerParts: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Freight Carton',
      values: { colorway: 'heavy_industrial', accentColor: '#FF9E2C', boxWidth: 0.96, hasInnerParts: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart RFID Night Parcel',
      values: { colorway: 'heavy_industrial', accentColor: '#00E5FF', boxWidth: 0.72, hasInnerParts: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Archive Box',
      values: { colorway: 'bleached_parcel', accentColor: '#FF3B6B', boxWidth: 0.88, hasInnerParts: false, openAmount: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'industrial_packing_crate',
    'factory_tape_dispenser',
    'hazard_steel_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_standard', 'bleached_parcel', 'heavy_industrial'], 'kraft_standard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.96, 0.68);
  const hasInnerParts = options.hasInnerParts !== undefined ? Boolean(options.hasInnerParts) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasInnerParts, openAmount, nightMode, scale: scaleVal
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
    kraft_standard:   { outer: '#B88958', inner: '#8C6239', tape: '#D9B67A', strap: '#2F6FD6', guard: '#363C45', metal: '#B4C0CC', foam: '#3D434D', led: '#FF9E2C' },
    bleached_parcel:  { outer: '#DFD6C5', inner: '#B8A88E', tape: '#C9974C', strap: '#3B8C5A', guard: '#48505C', metal: '#C2CCD6', foam: '#4A515C', led: '#00E5FF' },
    heavy_industrial: { outer: '#8F6A46', inner: '#684A2E', tape: '#E0A838', strap: '#D98A2B', guard: '#2B3038', metal: '#9EAAB8', foam: '#31363E', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_standard;
  const ledHex = resolveHex(accentColor, pal.led);
  const strapHex = resolveHex(accentColor, pal.strap);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.46 * S;
  const baseD = 0.52 * S;
  const wallT = 0.024 * S;
  const flapT = 0.016 * S;
  const flapD = baseD * 0.492;
  const sideFlapW = Math.min(baseW * 0.34, baseD * 0.42);
  const sideFlapD = baseD - wallT * 2.2;
  const lidHingeY = baseH;
  const lidHingeZ = -baseD * 0.5 + wallT * 0.5;
  const frontHingeZ = baseD * 0.5 - wallT * 0.5;
  const innerW = baseW - wallT * 2.0;
  const innerD = baseD - wallT * 2.0;
  const foamH = 0.055 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, flapT, flapD, sideFlapW, sideFlapD,
    lidHingeY, lidHingeZ, frontHingeZ, innerW, innerD, foamH, smoothness
  });

  const matOuter = makeMat('mat_cardboard_outer', 'primary_surface', {
    color: pal.outer, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.35, weathering: 'subtle'
  });
  const matInner = makeMat('mat_cardboard_inner', 'wood_natural', {
    color: pal.inner, roughness: 0.89, metalness: 0.01,
    microTexture: true, microKind: 'wood', normalScale: 0.4
  });
  const matTape = makeMat('mat_packing_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.36, metalness: 0.04
  });
  const matStrap = makeMat('mat_poly_strap', 'cloth_accent', {
    color: strapHex, roughness: 0.48, metalness: 0.06,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.3
  });
  const matGuard = makeMat('mat_corner_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.62, metalness: 0.05,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matMetal = makeMat('mat_metal_clip', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_foam_insert', 'stone_mineral', {
    color: pal.foam, roughness: 0.88, metalness: 0.02
  });
  const matLed = makeMat('mat_rfid_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_standard;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.strap);
    if (matByName.mat_cardboard_outer) matByName.mat_cardboard_outer.color.set(p.outer);
    if (matByName.mat_cardboard_inner) matByName.mat_cardboard_inner.color.set(p.inner);
    if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
    if (matByName.mat_poly_strap) matByName.mat_poly_strap.color.set(sHex);
    if (matByName.mat_corner_guard) matByName.mat_corner_guard.color.set(p.guard);
    if (matByName.mat_metal_clip) matByName.mat_metal_clip.color.set(p.metal);
    if (matByName.mat_foam_insert) matByName.mat_foam_insert.color.set(p.foam);
    if (matByName.mat_rfid_led) {
      matByName.mat_rfid_led.color.set(lHex);
      setDayEmissive(matByName.mat_rfid_led, lHex, 0.20);
      setNightEmissive(matByName.mat_rfid_led, lHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH - L.wallT, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('box_body', baseGeo, matOuter));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const floorLinerGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.010 * S, L.innerD - 0.006 * S, 0.003 * S, 1, L.smoothness);
  const floorLiner = makeMesh('box_inner_liner', floorLinerGeo, matInner);
  floorLiner.position.set(0, L.wallT + 0.005 * S, 0);
  animGroup.add(floorLiner);
  floorLinerGeo.dispose();

  const guardThick = 0.018 * S;
  const guardW = 0.046 * S;
  const guardH = L.baseH - 0.024 * S;
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(guardW, guardH, guardW, 0.008 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gMesh = makeMesh(`box_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matGuard);
      gMesh.position.set(
        sx * (L.baseW * 0.5 - guardW * 0.5 + 0.008 * S),
        L.baseH * 0.5,
        sz * (L.baseD * 0.5 - guardW * 0.5 + 0.008 * S)
      );
      animGroup.add(gMesh);
    }
  }
  guardGeo.dispose();

  const strapH = 0.022 * S;
  const strapT = 0.008 * S;
  const strapFrontGeo = makeRoundedBox(L.baseW + 0.020 * S, strapH, strapT, 0.002 * S, 1, L.smoothness);
  const strapSideGeo = makeRoundedBox(strapT, strapH, L.baseD + 0.020 * S, 0.002 * S, 1, L.smoothness);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, strapH + 0.008 * S, 0.014 * S, 0.004 * S, 1, L.smoothness));

  for (const [bIdx, yFrac] of [[1, 0.24], [2, 0.72]]) {
    const sy = L.baseH * yFrac;
    const sf = makeMesh(`box_strap_f_${bIdx}`, strapFrontGeo, matStrap);
    sf.position.set(0, sy, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(sf);

    const sb = makeMesh(`box_strap_b_${bIdx}`, strapFrontGeo, matStrap);
    sb.position.set(0, sy, -(L.baseD * 0.5 + 0.008 * S));
    animGroup.add(sb);

    for (const sx of [-1, 1]) {
      const ss = makeMesh(`box_strap_s_${sx > 0 ? 'l' : 'r'}_${bIdx}`, strapSideGeo, matStrap);
      ss.position.set(sx * (L.baseW * 0.5 + 0.008 * S), sy, 0);
      animGroup.add(ss);
    }

    const bf = makeMesh(`box_strap_buckle_f_${bIdx}`, buckleGeo, matMetal);
    bf.position.set(L.baseW * 0.22, sy, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(bf);

    const bb = makeMesh(`box_strap_buckle_b_${bIdx}`, buckleGeo, matMetal);
    bb.position.set(-L.baseW * 0.22, sy, -(L.baseD * 0.5 + 0.012 * S));
    animGroup.add(bb);
  }
  strapFrontGeo.dispose();
  strapSideGeo.dispose();
  buckleGeo.dispose();

  const handleBezelW = 0.022 * S;
  const handleBezelH = 0.068 * S;
  const handleBezelD = 0.145 * S;
  for (const sx of [-1, 1]) {
    const hGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      handleBezelW, handleBezelH, handleBezelD,
      0.012 * S, 0.014 * S, 0.005 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    ));
    const hMesh = markNamedPart(makeMesh(`box_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matGuard));
    hMesh.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.baseH * 0.50, 0);
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, L.smoothness));
  for (let i = 0; i < 4; i++) {
    const st = makeMesh(`box_seam_staple_${i + 1}`, stapleGeo, matMetal);
    st.position.set(-L.baseW * 0.38, L.baseH * (0.16 + i * 0.22), -(L.baseD * 0.5 + 0.006 * S));
    st.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(st);
  }
  stapleGeo.dispose();

  const tapeTailGeo = makeRoundedBox(0.062 * S, 0.088 * S, 0.006 * S, 0.002 * S, 1, L.smoothness);
  for (const [sz, tag] of [[1, 'front'], [-1, 'back']]) {
    const tt = makeMesh(`box_tape_tail_${tag}`, tapeTailGeo, matTape);
    tt.position.set(0, L.baseH - 0.046 * S, sz * (L.baseD * 0.5 + 0.005 * S));
    tt.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(tt);
  }
  tapeTailGeo.dispose();

  const rfidPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2, L.smoothness));
  const rfidPod = markNamedPart(makeMesh('box_rfid_pod', rfidPodGeo, matGuard));
  rfidPod.position.set(L.baseW * 0.28, L.baseH * 0.48, L.baseD * 0.5 + 0.007 * S);
  animGroup.add(rfidPod);
  rfidPodGeo.dispose();

  const rfidLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const rfidLed = markNamedPart(makeMesh('box_rfid_led', rfidLedGeo, matLed, false));
  rfidLed.position.set(L.baseW * 0.28, L.baseH * 0.48, L.baseD * 0.5 + 0.017 * S);
  animGroup.add(rfidLed);
  rfidLedGeo.dispose();

  const matShipLabel = makeCanvasDecal('mat_shipping_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F4EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(14, 14, w - 28, 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FACTORY LOGISTICS // LOT-402', 26, 48, w - 52);
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DEST: BAY-07  WT: 18.5 KG', 26, 98, w - 52);
    ctx2d.fillRect(24, 114, w - 48, 4);
    for (let x = 32; x < w - 36; x += 14) {
      const bw = ((x * 7) % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(x, 132, bw, 82);
    }
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('OP3D-8841-902-K', 148, 236, w - 180);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('box_shipping_label', baseMesh, matShipLabel, [Math.min(0.24 * S, L.baseW * 0.42), 0.125 * S], {
    face: '+z',
    offsetUV: [-L.baseW * 0.14, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_back_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E2620';
    ctx2d.fillStyle = '#2E2620';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    for (const ax of [74, 118]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 132);
      ctx2d.lineTo(ax, 54);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 38);
      ctx2d.lineTo(ax - 16, 66);
      ctx2d.lineTo(ax + 16, 66);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillRect(54, 142, 84, 10);
    ctx2d.strokeRect(162, 48, 56, 76);
    ctx2d.beginPath();
    ctx2d.moveTo(190, 124);
    ctx2d.lineTo(190, 150);
    ctx2d.moveTo(168, 150);
    ctx2d.lineTo(212, 150);
    ctx2d.stroke();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('THIS SIDE UP', 36, 206, w - 72);
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.02 });

  mountSurfaceDecal('box_back_stencil', baseMesh, matBackStencil, [0.16 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [L.baseW * 0.14, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasInnerParts) {
    const foamGeo = makeRoundedBox(L.innerW - 0.014 * S, L.foamH, L.innerD - 0.014 * S, 0.008 * S, 1, L.smoothness);
    const foamTray = markNamedPart(makeMesh('box_foam_tray', foamGeo, matFoam));
    foamTray.position.set(0, L.wallT + L.foamH * 0.5 + 0.008 * S, 0);
    animGroup.add(foamTray);
    foamGeo.dispose();

    const divH1 = L.baseH * 0.52;
    const divH2 = L.baseH * 0.50;
    const divXGeo = makeRoundedBox(L.innerW - 0.018 * S, divH1, 0.012 * S, 0.003 * S, 1, L.smoothness);
    const divZGeo = makeRoundedBox(0.012 * S, divH2, L.innerD - 0.018 * S, 0.003 * S, 1, L.smoothness);
    const divX = makeMesh('box_divider_x', divXGeo, matInner);
    divX.position.set(0, L.wallT + L.foamH + divH1 * 0.5, 0);
    animGroup.add(divX);
    const divZ = makeMesh('box_divider_z', divZGeo, matInner);
    divZ.position.set(0, L.wallT + L.foamH + divH2 * 0.5, 0);
    animGroup.add(divZ);
    divXGeo.dispose();
    divZGeo.dispose();

    const partBaseY = L.wallT + L.foamH + 0.008 * S;
    const rCog = Math.min(L.innerW * 0.18, 0.088 * S);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(10, rCog, rCog * 0.76, 0.48),
      0.042 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const cogPart = markNamedPart(makeMesh('box_inner_gear', cogGeo, matMetal));
    cogPart.position.set(-L.innerW * 0.24, partBaseY + 0.022 * S, L.innerD * 0.22);
    cogPart.rotation.y = 0.35;
    animGroup.add(cogPart);
    cogGeo.dispose();

    const rSpool = Math.min(L.innerW * 0.14, 0.068 * S);
    const spoolH = 0.14 * S;
    const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rSpool, 0], [rSpool, spoolH * 0.16],
      [rSpool * 0.58, spoolH * 0.22], [rSpool * 0.58, spoolH * 0.78],
      [rSpool, spoolH * 0.84], [rSpool, spoolH], [0, spoolH]
    ], 16));
    const spoolPart = makeMesh('box_inner_spool', spoolGeo, matMetal);
    spoolPart.position.set(L.innerW * 0.24, partBaseY, L.innerD * 0.22);
    animGroup.add(spoolPart);
    spoolGeo.dispose();

    const rCoil = Math.min(L.innerW * 0.14, 0.064 * S);
    const coilPart = makeMesh('box_inner_coil', new THREE.TorusGeometry(rCoil, 0.018 * S, 8, 16), matStrap);
    coilPart.rotation.x = Math.PI / 2;
    coilPart.position.set(-L.innerW * 0.24, partBaseY + 0.022 * S, -L.innerD * 0.22);
    animGroup.add(coilPart);

    const modGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.32, 0.12 * S, L.innerD * 0.30, 0.012 * S, 2, L.smoothness));
    const modPart = makeMesh('box_inner_module', modGeo, matGuard);
    modPart.position.set(L.innerW * 0.24, partBaseY + 0.060 * S, -L.innerD * 0.22);
    animGroup.add(modPart);
    modGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.10, 0, 0] });

  const mainFlapGeo = makeRoundedBox(L.baseW - 0.008 * S, L.flapT, L.flapD, 0.005 * S, 1, L.smoothness);
  const rearFlap = markNamedPart(makeMesh('lid_flap_rear', mainFlapGeo, matOuter));
  rearFlap.position.set(0, L.flapT * 0.5, L.flapD * 0.5);
  lidOffset.add(rearFlap);

  const flapTapeGeo = makeRoundedBox(L.baseW - 0.018 * S, 0.005 * S, 0.044 * S, 0.0015 * S, 1, L.smoothness);
  const rearTape = makeMesh('lid_tape_rear', flapTapeGeo, matTape);
  rearTape.position.set(0, L.flapT + 0.003 * S, L.flapD - 0.022 * S);
  lidOffset.add(rearTape);

  const lidFrontPivot = markNamedPart(mountPivotAtLocal('lid_front_pivot', animGroup, [0, L.lidHingeY, L.frontHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const lidFrontOffset = makeOffsetGroup(lidFrontPivot, 'lid_front_open_offset', { rot: [openAmount * 1.98, 0, 0] });

  const frontFlap = markNamedPart(makeMesh('lid_flap_front', mainFlapGeo, matOuter));
  frontFlap.position.set(0, L.flapT * 0.5, -L.flapD * 0.5);
  lidFrontOffset.add(frontFlap);

  const frontTape = makeMesh('lid_tape_front', flapTapeGeo, matTape);
  frontTape.position.set(0, L.flapT + 0.003 * S, -(L.flapD - 0.022 * S));
  lidFrontOffset.add(frontTape);

  mainFlapGeo.dispose();
  flapTapeGeo.dispose();

  const dustFlapGeo = makeRoundedBox(L.sideFlapW, L.flapT * 0.85, L.sideFlapD, 0.004 * S, 1, L.smoothness);
  for (const [side, sx, zSign] of [['l', 1, -1], ['r', -1, 1]]) {
    const dustPivot = markNamedPart(mountPivotAtLocal(
      `dust_flap_${side}_pivot`,
      animGroup,
      [sx * (L.baseW * 0.5 - L.wallT * 0.5), L.lidHingeY - L.flapT * 1.05, 0],
      {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: side === 'l' ? { z: [-110, 0] } : { z: [0, 110] },
        defaultOpenRatio: openAmount
      }
    ));
    const dustOffset = makeOffsetGroup(dustPivot, `dust_flap_${side}_offset`, { rot: [0, 0, zSign * openAmount * 1.48] });
    const dustMesh = makeMesh(`lid_dust_flap_${side}`, dustFlapGeo, matInner);
    dustMesh.position.set(-sx * L.sideFlapW * 0.5, L.flapT * 0.42, 0);
    dustOffset.add(dustMesh);
  }
  dustFlapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapT, L.flapD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_box_body',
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