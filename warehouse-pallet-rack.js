// Asset: warehouse_pallet_rack | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular heavy-duty selective pallet rack with upright trusses, seated wooden pallets, cargo crates/drums, and safety guards.

export const meta = {
  id: 'warehouse_pallet_rack',
  name: 'Warehouse Pallet Rack',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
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
  affordances: ['modular_2m_snap', 'pallet_storage', 'industrial_rack', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'pallet', 'rack', 'industrial', 'storage', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular rack bay mating connector (-X)',
    snap_right: 'Right 2.0m modular rack bay mating connector (+X)',
    shelf_slot_1: 'Primary tier left pallet bay slot for crates or pickups',
    shelf_slot_2: 'Primary tier right pallet bay slot for crates or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'logistics_blue',
      options: ['logistics_blue', 'safety_amber', 'galvanized_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.4,
      max: 3.6,
      step: 0.3
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCargoPallets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyGuards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Loaded Logistics Bay',
      values: { colorway: 'logistics_blue', accentColor: '', rackHeight: 3.0, shelfTiers: 2, hasCargoPallets: true, hasSafetyGuards: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Frame',
      values: { colorway: 'galvanized_steel', accentColor: '', rackHeight: 2.4, shelfTiers: 1, hasCargoPallets: false, hasSafetyGuards: false, nightMode: false }
    },
    grand_max: {
      label: 'High-Bay 3-Tier Loaded',
      values: { colorway: 'safety_amber', accentColor: '', rackHeight: 3.6, shelfTiers: 3, hasCargoPallets: true, hasSafetyGuards: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Aisle Bay',
      values: { colorway: 'logistics_blue', accentColor: '#00E5FF', rackHeight: 3.0, shelfTiers: 2, hasCargoPallets: true, hasSafetyGuards: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty High-Vis 3-Tier',
      values: { colorway: 'safety_amber', accentColor: '#FF9E2C', rackHeight: 3.3, shelfTiers: 3, hasCargoPallets: false, hasSafetyGuards: true, nightMode: false }
    }
  },
  relatedAssets: [
    'warehouse_forklift',
    'wooden_shipping_pallet',
    'industrial_cargo_crate',
    'warehouse_conveyor_belt'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['logistics_blue', 'safety_amber', 'galvanized_steel'], 'logistics_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 2.4, 3.6, 3.0);
  const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
  const hasCargoPallets = options.hasCargoPallets !== undefined ? Boolean(options.hasCargoPallets) : true;
  const hasSafetyGuards = options.hasSafetyGuards !== undefined ? Boolean(options.hasSafetyGuards) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackHeight, shelfTiers, hasCargoPallets, hasSafetyGuards, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    logistics_blue: {
      upright: '#26538D',
      beam: '#E86A24',
      galv: '#B4BFC9',
      guard: '#F2B824',
      wood: '#A97B4F',
      cardboard: '#C69C6D',
      crateWood: '#8A5D36',
      drum: '#2E6796',
      strap: '#2B313A',
      led: '#00E5FF'
    },
    safety_amber: {
      upright: '#39414C',
      beam: '#F0A824',
      galv: '#AEB8C2',
      guard: '#E6B422',
      wood: '#9F7246',
      cardboard: '#C29A6A',
      crateWood: '#7D5431',
      drum: '#C9443B',
      strap: '#252A32',
      led: '#FF9E2C'
    },
    galvanized_steel: {
      upright: '#7C8794',
      beam: '#4B5563',
      galv: '#C2CCD6',
      guard: '#E8B828',
      wood: '#A4784E',
      cardboard: '#BEA078',
      crateWood: '#845E3B',
      drum: '#3B7A57',
      strap: '#2E343D',
      led: '#38BDF8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.logistics_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const rackW = 2.0;
  const rackH = rackHeight;
  const rackD = 1.04;
  const postW = 0.084;
  const postD = 0.084;
  const postX = rackW * 0.5 - postW * 0.5;
  const postZ = rackD * 0.5 - postD * 0.5;
  const innerSpan = rackW - postW * 2;
  const beamH = 0.104;
  const beamD = 0.066;
  const barH = 0.042;
  const barW = 0.044;
  const deckPlateH = 0.014;
  const footH = 0.024;
  const palletW = 0.78;
  const palletD = 0.88;
  const palletH = 0.128;
  const tierTopMargin = 0.34;
  const tierStep = (rackH - tierTopMargin) / (shelfTiers + 0.15);

  const L = strictLayout({
    rackW,
    rackH,
    rackD,
    postW,
    postD,
    postX,
    postZ,
    innerSpan,
    beamH,
    beamD,
    barH,
    barW,
    deckPlateH,
    footH,
    palletW,
    palletD,
    palletH,
    tierStep,
    smoothness: roleProfile.smoothness || 2.55,
    shelfTiers,
    hasCargoPallets,
    hasSafetyGuards
  });

  const matUpright = makeMat('mat_rack_upright', 'primary_surface', {
    color: pal.upright,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    aoYRange: [0, L.rackH],
    weathering: 'subtle',
    microKind: 'panel_lines'
  });
  const matBeam = makeMat('mat_rack_beam', 'secondary_trim', {
    color: pal.beam,
    roughness: 0.34,
    metalness: 0.46,
    hdrMetalness: 0.78,
    aoYRange: [0, L.rackH],
    weathering: 'subtle'
  });
  const matGalv = makeMat('mat_rack_galv', 'metal_hardware', {
    color: pal.galv,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90,
    aoYRange: [0, L.rackH]
  });
  const matGuard = makeMat('mat_rack_guard', 'secondary_trim', {
    color: pal.guard,
    roughness: 0.40,
    metalness: 0.36,
    hdrMetalness: 0.62,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matCrateWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.crateWood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matCardboard = makeMat('mat_cargo_cardboard', 'cloth_accent', {
    color: pal.cardboard,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matStrap = makeMat('mat_cargo_strap', 'primary_surface', {
    color: pal.strap,
    roughness: 0.46,
    metalness: 0.06
  });
  const matDrum = makeMat('mat_cargo_drum', 'metal_hardware', {
    color: pal.drum,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLed = makeMat('mat_aisle_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.logistics_blue;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_upright) matByName.mat_rack_upright.color.set(p.upright);
    if (matByName.mat_rack_beam) matByName.mat_rack_beam.color.set(p.beam);
    if (matByName.mat_rack_galv) matByName.mat_rack_galv.color.set(p.galv);
    if (matByName.mat_rack_guard) matByName.mat_rack_guard.color.set(p.guard);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.crateWood);
    if (matByName.mat_cargo_cardboard) matByName.mat_cargo_cardboard.color.set(p.cardboard);
    if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
    if (matByName.mat_aisle_led) {
      matByName.mat_aisle_led.color.set(lHex);
      setDayEmissive(matByName.mat_aisle_led, lHex, 0.20);
      setNightEmissive(matByName.mat_aisle_led, lHex, 1.45);
    }
  });

  // 1. Primary Upright Frames (strictly locked to x = +-1.000m with flatAxes: ['x'])
  const postGeo = makeRoundedBox(L.postW, L.rackH - L.footH, L.postD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112, L.footH, 0.136, 0.006, 1, 2.8));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.008, 0.018, L.postD - 0.008, 0.005, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.014, 6);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'r' : 'l';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeMesh(`rack_upright_${xTag}_${zTag}`, postGeo, matUpright));
      post.position.set(sx * L.postX, L.footH + (L.rackH - L.footH) * 0.5, sz * L.postZ);
      animGroup.add(post);

      const foot = makeMesh(`rack_footplate_${xTag}_${zTag}`, footGeo, matGalv);
      foot.position.set(sx * (L.rackW * 0.5 - 0.060), L.footH * 0.5, sz * L.postZ);
      animGroup.add(foot);

      const cap = makeMesh(`rack_post_cap_${xTag}_${zTag}`, capGeo, matStrap);
      cap.position.set(sx * (L.postX - 0.002), L.rackH - 0.005, sz * L.postZ);
      animGroup.add(cap);

      const bolt = makeMesh(`rack_anchor_bolt_${xTag}_${zTag}`, boltGeo, matGalv);
      bolt.position.set(sx * (L.rackW * 0.5 - 0.095), L.footH + 0.005, sz * (L.postZ + 0.042));
      animGroup.add(bolt);
    }

    // Side-frame horizontal & zigzag diagonal bracing trusses
    const braceCount = Math.max(3, Math.round(L.rackH / 0.72));
    const yBottom = 0.22;
    const yTop = L.rackH - 0.18;
    const stepY = (yTop - yBottom) / braceCount;

    makeStrutBetween(
      `rack_brace_bot_${xTag}`,
      [sx * L.postX, yBottom, -L.postZ],
      [sx * L.postX, yBottom, L.postZ],
      0.016,
      matGalv,
      { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `rack_brace_top_${xTag}`,
      [sx * L.postX, yTop, -L.postZ],
      [sx * L.postX, yTop, L.postZ],
      0.016,
      matGalv,
      { embed: 0.02, radialSeg: 6, parent: animGroup }
    );

    for (let bi = 0; bi < braceCount; bi++) {
      const y0 = yBottom + bi * stepY;
      const y1 = y0 + stepY;
      const zA = bi % 2 === 0 ? -L.postZ : L.postZ;
      const zB = bi % 2 === 0 ? L.postZ : -L.postZ;
      makeStrutBetween(
        `rack_brace_diag_${xTag}_${bi + 1}`,
        [sx * L.postX, y0, zA],
        [sx * L.postX, y1, zB],
        0.015,
        matGalv,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
    }
  }
  postGeo.dispose();
  footGeo.dispose();
  capGeo.dispose();
  boltGeo.dispose();

  // Top tie-bar & overhead aisle LED status housing
  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.016, 0.056, 0.052, 0.008, 1, 2.8));
  const topBarFront = markNamedPart(makeMesh('rack_header_front', topBarGeo, matUpright));
  topBarFront.position.set(0, L.rackH - 0.068, L.postZ);
  animGroup.add(topBarFront);
  const topBarRear = makeMesh('rack_header_rear', topBarGeo, matUpright);
  topBarRear.position.set(0, L.rackH - 0.068, -L.postZ);
  animGroup.add(topBarRear);
  topBarGeo.dispose();

  const ledHousingGeo = makeRecessedPanel(0.46, 0.048, 0.044, 0.010, 0.018, 0.006, { upAxis: '+z' });
  const ledHousing = markNamedPart(makeMesh('rack_led_housing', ledHousingGeo, matStrap));
  ledHousing.position.set(0, L.rackH - 0.068, L.postZ + 0.036);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.40, 0.018, 0.014, 0.004, 1, 2.4);
  const ledStrip = makeMesh('rack_led_strip', ledStripGeo, matLed, false);
  ledStrip.position.set(0, L.rackH - 0.068, L.postZ + 0.052);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 2. Load Beams, End Connectors, Deck Crossbars & Wire Decking per Tier
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.016, L.beamH, L.beamD, 0.010, 1, 2.6));
  const connGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, L.beamH + 0.056, L.beamD + 0.014, 0.006, 1, 2.8));
  const crossbarGeo = makeRoundedBox(L.barW, L.barH, L.rackD - L.postD * 0.72, 0.006, 1, 2.6);
  const deckGeo = makeRoundedBox(L.innerSpan * 0.46, L.deckPlateH, L.rackD - L.postD * 1.15, 0.004, 1, 2.6);

  const tierDeckYs = [];
  const crossbarXs = [-0.70, -0.44, -0.18, 0.18, 0.44, 0.70];
  let primaryFrontBeam = null;

  for (let ti = 0; ti < L.shelfTiers; ti++) {
    const beamY = Math.min(L.rackH - 0.42, (ti + 1) * L.tierStep);
    const beamTopY = beamY + L.beamH * 0.5;
    const deckTopY = beamTopY + L.deckPlateH + 0.004;
    tierDeckYs.push(deckTopY);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const beam = markNamedPart(makeMesh(`rack_beam_t${ti + 1}_${zTag}`, beamGeo, matBeam));
      beam.position.set(0, beamY, sz * L.postZ);
      animGroup.add(beam);
      if (ti === 0 && sz > 0) primaryFrontBeam = beam;

      for (const sx of [-1, 1]) {
        const conn = makeMesh(`rack_beam_conn_t${ti + 1}_${sx > 0 ? 'r' : 'l'}_${zTag}`, connGeo, matBeam);
        conn.position.set(sx * (L.innerSpan * 0.5 - 0.006), beamY, sz * L.postZ);
        animGroup.add(conn);
      }
    }

    for (let ci = 0; ci < crossbarXs.length; ci++) {
      const bar = makeMesh(`rack_crossbar_t${ti + 1}_${ci + 1}`, crossbarGeo, matGalv);
      bar.position.set(crossbarXs[ci], beamTopY - L.barH * 0.5 + 0.004, 0);
      animGroup.add(bar);
    }

    for (const [di, dx] of [[-1, -0.44], [1, 0.44]]) {
      const deck = makeMesh(`rack_deck_t${ti + 1}_${di < 0 ? 'l' : 'r'}`, deckGeo, matGalv);
      deck.position.set(dx, beamTopY + L.deckPlateH * 0.5 + 0.004, 0);
      animGroup.add(deck);
    }
  }
  beamGeo.dispose();
  connGeo.dispose();
  crossbarGeo.dispose();
  deckGeo.dispose();

  // Bay capacity & aisle sign decals
  const matLoadDecal = makeCanvasDecal('mat_rack_load_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX 2500 KG / BAY', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ZONE A-04  |  SEC 02', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });

  if (primaryFrontBeam) {
    mountSurfaceDecal('rack_load_plate_decal', primaryFrontBeam, matLoadDecal, [0.34, 0.082], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 3. Safety Bumper Guards & Aisle Marker Sign
  if (L.hasSafetyGuards) {
    const guardShape = [
      [-0.068, 0], [0.068, 0], [0.068, 0.28], [0.048, 0.32], [-0.048, 0.32], [-0.068, 0.28]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardShape, 0.135, 0.008, {
      axis: 'z', cornerRadius: 0.008, bevelSegments: 1
    }));

    const matHazardDecal = makeCanvasDecal('mat_rack_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2229';
      for (let i = -h; i < w + h; i += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, h);
        ctx2d.lineTo(i + 18, h);
        ctx2d.lineTo(i + 18 + h * 0.65, 0);
        ctx2d.lineTo(i + h * 0.65, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }, { width: 128, height: 256, roughness: 0.44, metalness: 0.10 });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'r' : 'l';
      const gx = sx * (L.rackW * 0.5 - 0.072);
      const guard = markNamedPart(makeMesh(`rack_bumper_guard_${tag}`, guardGeo, matGuard));
      guard.position.set(gx, 0, L.postZ + 0.056);
      animGroup.add(guard);

      mountSurfaceDecal(`rack_bumper_stripe_${tag}`, guard, matHazardDecal, [0.105, 0.24], {
        face: '+z',
        offsetUV: [0, 0.01],
        surfaceOffset: 0.0045,
        parent: animGroup
      });
    }
    guardGeo.dispose();

    // High-visibility aisle bay sign on left front upright (inset strictly inside x > -0.996m)
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.16, 0.018, 0.005, 1, 2.6));
    const signBoard = markNamedPart(makeMesh('rack_aisle_sign', signBoardGeo, matGuard));
    signBoard.position.set(-L.rackW * 0.5 + 0.145, L.rackH - 0.28, L.postZ + 0.052);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const matAisleSignDecal = makeCanvasDecal('mat_aisle_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2229';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E2229';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('A-04', w * 0.5, h * 0.62, w - 32);
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('HEAVY RACK', w * 0.5, h * 0.86, w - 32);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('rack_aisle_sign_decal', signBoard, matAisleSignDecal, [0.21, 0.135], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 4. Seated Wooden Pallets & Varied Cargo (Cardboard Boxes, Wooden Crates, Steel Drums)
  if (L.hasCargoPallets) {
    const stringerGeo = makeRoundedBox(0.066, 0.098, L.palletD, 0.006, 1, 2.6);
    const boardGeo = makeRoundedBox(L.palletW, 0.024, 0.122, 0.005, 1, 2.6);
    const stringerOffs = [-L.palletW * 0.41, 0, L.palletW * 0.41];
    const boardZs = [-0.36, -0.18, 0, 0.18, 0.36];

    const matBarcodeDecal = makeCanvasDecal('mat_cargo_barcode_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#252A32';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#1D2228';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('SKU-8842-MY', 14, 30, w - 28);
      for (let bx = 16; bx < w - 16; bx += 8) {
        const bw = (bx * 7) % 5 === 0 ? 5 : 3;
        ctx2d.fillRect(bx, 42, bw, 46);
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('HANDLE WITH CARE', 14, 112, w - 28);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

    const buildPalletAt = (tag, px, deckY, isFloor) => {
      const embed = isFloor ? 0.0 : 0.010;
      const baseY = deckY - embed;
      for (let si = 0; si < stringerOffs.length; si++) {
        const st = makeMesh(`pallet_${tag}_str_${si + 1}`, stringerGeo, matWood);
        st.position.set(px + stringerOffs[si], baseY + 0.049, 0);
        animGroup.add(st);
      }
      for (let bi = 0; bi < boardZs.length; bi++) {
        const bd = makeMesh(`pallet_${tag}_brd_${bi + 1}`, boardGeo, matWood);
        bd.position.set(px, baseY + 0.098 + 0.008, boardZs[bi]);
        animGroup.add(bd);
      }
      return baseY + L.palletH - 0.008;
    };

    const addBoxStack = (tag, px, palletTopY, maxH, variant) => {
      const h1 = Math.min(maxH * 0.54, variant === 0 ? 0.42 : 0.36);
      const w1 = variant === 0 ? 0.68 : 0.64;
      const d1 = variant === 0 ? 0.72 : 0.68;
      const yaw1 = (rand() - 0.5) * 0.06;

      const box1Geo = makeRoundedBox(w1, h1, d1, 0.014, 1, 2.5);
      const box1 = markNamedPart(makeMesh(`cargo_box_${tag}_a`, box1Geo, matCardboard));
      box1.position.set(px, palletTopY + h1 * 0.5 - 0.008, 0);
      box1.rotation.y = yaw1;
      animGroup.add(box1);
      box1Geo.dispose();

      // Packing straps around lower box
      const strapGeo = makeRoundedBox(0.028, h1 + 0.012, d1 + 0.014, 0.003, 1, 2.8);
      for (const sx of [-0.18, 0.18]) {
        const sp = makeMesh(`cargo_strap_${tag}_${sx > 0 ? 'r' : 'l'}`, strapGeo, matStrap);
        sp.position.set(sx, 0, 0);
        box1.add(sp);
      }
      strapGeo.dispose();

      mountSurfaceDecal(`cargo_label_${tag}`, box1, matBarcodeDecal, [0.22, 0.11], {
        face: '+z',
        offsetUV: [0.12, 0.02],
        surfaceOffset: 0.0045,
        parent: box1
      });

      const remH = maxH - h1;
      if (remH >= 0.22) {
        const h2 = Math.min(remH - 0.04, variant === 0 ? 0.30 : 0.26);
        const w2 = w1 * 0.84;
        const d2 = d1 * 0.82;
        const box2Geo = makeRoundedBox(w2, h2, d2, 0.012, 1, 2.5);
        const box2 = makeMesh(`cargo_box_${tag}_b`, box2Geo, variant === 0 ? matCardboard : matCrateWood);
        box2.position.set(px + (variant === 0 ? -0.03 : 0.03), palletTopY + h1 - 0.016 + h2 * 0.5, 0.02);
        box2.rotation.y = -yaw1 * 1.2;
        animGroup.add(box2);
        box2Geo.dispose();
      }
    };

    const addSteelDrums = (tag, px, palletTopY, maxH) => {
      const drumH = Math.min(maxH - 0.05, 0.68);
      const rDrum = 0.165;
      const drumProfile = [
        [0, 0],
        [rDrum * 0.96, 0],
        [rDrum, 0.02],
        [rDrum, drumH * 0.31],
        [rDrum * 1.045, drumH * 0.33],
        [rDrum, drumH * 0.35],
        [rDrum, drumH * 0.65],
        [rDrum * 1.045, drumH * 0.67],
        [rDrum, drumH * 0.69],
        [rDrum, drumH - 0.02],
        [rDrum * 0.96, drumH],
        [rDrum * 0.88, drumH - 0.012],
        [0, drumH - 0.012]
      ];
      const drumGeo = makeLatheProfile(drumProfile, 16);
      const bungGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.018, 8);
      for (const [di, dx, dz] of [[1, -0.185, 0.14], [2, 0.185, -0.12]]) {
        const drum = markNamedPart(makeMesh(`cargo_drum_${tag}_${di}`, drumGeo, matDrum));
        drum.position.set(px + dx, palletTopY - 0.008, dz);
        animGroup.add(drum);

        const bung = makeMesh(`cargo_drum_bung_${tag}_${di}`, bungGeo, matGalv);
        bung.position.set(0.07, drumH - 0.004, 0.04);
        drum.add(bung);
      }
      drumGeo.dispose();
      bungGeo.dispose();
    };

    const addSlattedCrate = (tag, px, palletTopY, maxH) => {
      const ch = Math.min(maxH - 0.06, 0.56);
      const cw = 0.68;
      const cd = 0.72;
      const crateGeo = makeRecessedPanel(cw, ch, cd, 0.058, 0.034, 0.010, { upAxis: '+z' });
      const crate = markNamedPart(makeMesh(`cargo_crate_${tag}`, crateGeo, matCrateWood));
      crate.position.set(px, palletTopY + ch * 0.5 - 0.008, 0);
      crate.rotation.y = (rand() - 0.5) * 0.05;
      animGroup.add(crate);
      crateGeo.dispose();

      const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw + 0.014, 0.036, cd + 0.014, 0.004, 1, 2.8));
      const band = makeMesh(`cargo_crate_band_${tag}`, bandGeo, matGalv);
      band.position.set(0, 0, 0);
      crate.add(band);
      bandGeo.dispose();
    };

    // Floor bay cargo
    const floorClearH = Math.max(0.45, (tierDeckYs[0] - L.beamH - L.deckPlateH) - L.palletH - 0.08);
    const floorTopL = buildPalletAt('f_l', -0.44, 0, true);
    addBoxStack('f_l', -0.44, floorTopL, floorClearH, 0);
    const floorTopR = buildPalletAt('f_r', 0.44, 0, true);
    addSteelDrums('f_r', 0.44, floorTopR, floorClearH);

    // Upper shelf tier cargo
    for (let ti = 0; ti < tierDeckYs.length; ti++) {
      const deckY = tierDeckYs[ti];
      const nextCeiling = ti + 1 < tierDeckYs.length
        ? tierDeckYs[ti + 1] - L.beamH - L.deckPlateH - 0.06
        : L.rackH + 0.24;
      const availH = Math.max(0.28, nextCeiling - deckY - L.palletH);

      const topL = buildPalletAt(`t${ti + 1}_l`, -0.44, deckY, false);
      if (ti % 2 === 0) {
        addSlattedCrate(`t${ti + 1}_l`, -0.44, topL, availH);
      } else {
        addBoxStack(`t${ti + 1}_l`, -0.44, topL, availH, 1);
      }

      // Keep top-right bay slightly varied for natural warehouse rhythm
      if (ti < 2 || L.shelfTiers === 3) {
        const topR = buildPalletAt(`t${ti + 1}_r`, 0.44, deckY, false);
        addBoxStack(`t${ti + 1}_r`, 0.44, topR, availH * (ti === tierDeckYs.length - 1 ? 0.78 : 1.0), ti % 2);
      }
    }

    stringerGeo.dispose();
    boardGeo.dispose();
  }

  // 5. Modular Snap Sockets & Shelf Cargo Slots
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  const primaryDeckY = tierDeckYs[0] || 1.2;
  addSocket('shelf_slot_1', animGroup, [-0.44, primaryDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_2', animGroup, [0.44, primaryDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // 6. Analytical Physics Collider
  addAutoCollider(animGroup, {
    name: 'col_rack_main',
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