// Asset: cinema_popcorn_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (door_l_pivot, door_r_pivot, lid_pivot)
// Vintage Art-Deco cinema popcorn machine with optional spoked cart, glass doors, kettle & marquee glow

export const meta = {
  id: 'cinema_popcorn_machine',
  name: 'Cinema Popcorn Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_marquee', 'customizable_colorway'],
  sceneTags: ['cinema', 'popcorn', 'retro', 'concession', 'arcade', 'vintage', 'machine'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside heated glass showcase chamber above the popcorn deck',
    top_stack: 'Top center of the Art-Deco marquee crown for small signage or props',
    slot_1: 'Side serving shelf or base deck corner for staging a popcorn bucket or cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'art_deco_teal', 'royal_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasCartBase: {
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
      min: 0.75,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cinema Cart',
      values: { colorway: 'classic_crimson', accentColor: '', cabinetWidth: 0.68, hasCartBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Countertop Popper',
      values: { colorway: 'art_deco_teal', accentColor: '', cabinetWidth: 0.56, hasCartBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Lobby Cart',
      values: { colorway: 'royal_navy', accentColor: '', cabinetWidth: 0.84, hasCartBase: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Matinee Glow Cart',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', cabinetWidth: 0.72, hasCartBase: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Countertop Unit',
      values: { colorway: 'art_deco_teal', accentColor: '#00E5FF', cabinetWidth: 0.80, hasCartBase: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cinema_ticket_booth',
    'striped_popcorn_bucket',
    'vintage_film_projector',
    'velvet_stanchion_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'art_deco_teal', 'royal_navy'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.84, 0.68);
  const hasCartBase = options.hasCartBase !== undefined ? Boolean(options.hasCartBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasCartBase, openAmount, nightMode, scale: scaleVal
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
    classic_crimson: { paint: '#B82935', cream: '#F5EBD6', brass: '#D8A648', steel: '#C2CCD6', iron: '#2F343C', bulb: '#FFAE38' },
    art_deco_teal:   { paint: '#227C7E', cream: '#F3E9D2', brass: '#DEB155', steel: '#C5CFD8', iron: '#2D343B', bulb: '#FFC14D' },
    royal_navy:      { paint: '#26467A', cream: '#F4ECDC', brass: '#E0B454', steel: '#BFCAD4', iron: '#2A303A', bulb: '#FFB444' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.52 * S;
  const cartW = cabW * 0.92;
  const cartD = cabD * 0.92;
  const cartH = 0.62 * S;
  const cartFloorY = 0.16 * S;
  const rWheel = 0.22 * S;
  const footH = 0.044 * S;
  const deckBaseY = hasCartBase ? (cartFloorY + cartH) : footH;
  const baseDeckH = 0.12 * S;
  const chamberBotY = deckBaseY + baseDeckH;
  const chamberH = 0.64 * S;
  const chamberTopY = chamberBotY + chamberH;
  const pillarW = 0.042 * S;
  const canopyH = 0.23 * S;
  const canopyTopY = chamberTopY + canopyH;
  const rKettle = Math.min(cabW, cabD) * 0.20;
  const kettleY = chamberBotY + chamberH * 0.60;
  const doorW = (cabW - pillarW * 2) * 0.5 - 0.004 * S;
  const doorH = chamberH - 0.016 * S;

  const L = strictLayout({
    S, cabW, cabD, cartW, cartD, cartH, cartFloorY, rWheel, footH,
    deckBaseY, baseDeckH, chamberBotY, chamberH, chamberTopY,
    pillarW, canopyH, canopyTopY, rKettle, kettleY, doorW, doorH, hasCartBase
  });

  const matPaint = makeMat('mat_popper_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.34, metalness: 0.14,
    clearcoat: 0.45, clearcoatRoughness: 0.18, weathering: roleProfile.weatheringPreset
  });
  const matCream = makeMat('mat_popper_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_popper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_popper_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_popper_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.76, metalness: 0.08,
    microTexture: true, microKind: 'rubber'
  });
  const matPopcorn = makeMat('mat_popcorn_kernels', 'cloth_accent', {
    color: '#F6DF98', roughness: 0.88, metalness: 0.0
  });
  const matPopcornButter = makeMat('mat_popcorn_butter', 'cloth_accent', {
    color: '#F2C14E', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_popper_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.16, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF1C9';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.font = 'bold 78px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POPCORN', w * 0.5, h * 0.52, w - 72);
    ctx2d.fillStyle = '#FFB838';
    for (const sx of [48, w - 48]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, h * 0.5, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.10, transparent: false,
    emissive: bulbHex, emissiveIntensity: nightMode ? 0.72 : 0.08,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.08,
    nightEmissive: bulbHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_cart_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8F1D26';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CINEMA', w * 0.5, h * 0.34, w - 44);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH POPPED', w * 0.5, h * 0.62, w - 44);
    ctx2d.fillStyle = '#C9963B';
    ctx2d.font = 'bold 22px serif';
    ctx2d.fillText('EST. 1954', w * 0.5, h * 0.80, w - 60);
  }, { width: 256, height: 224, roughness: 0.36, metalness: 0.08, transparent: false });

  const matControlDecal = makeCanvasDecal('mat_control_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAT   STIR   LAMP', w * 0.5, h * 0.32, w - 32);
    for (const [idx, col] of ['#E04343', '#D8A648', '#44B86E'].entries()) {
      ctx2d.fillStyle = col;
      ctx2d.fillRect(42 + idx * 72, h * 0.56, 32, 26);
    }
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_popper_paint) matByName.mat_popper_paint.color.set(p.paint);
    if (matByName.mat_popper_cream) matByName.mat_popper_cream.color.set(p.cream);
    if (matByName.mat_popper_brass) matByName.mat_popper_brass.color.set(p.brass);
    if (matByName.mat_popper_steel) matByName.mat_popper_steel.color.set(p.steel);
    if (matByName.mat_popper_iron) matByName.mat_popper_iron.color.set(p.iron);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.55);
    }
    if (matByName.mat_marquee_sign_decal) {
      setDayEmissive(matByName.mat_marquee_sign_decal, bHex, 0.08);
      setNightEmissive(matByName.mat_marquee_sign_decal, bHex, 0.72);
    }
  });

  // ---- 1. Cart Base OR Countertop Feet ----
  if (L.hasCartBase) {
    const cartGeo = makeRecessedPanel(L.cartW, L.cartH, L.cartD, 0.048 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' });
    const cartBody = markNamedPart(makeMesh('cart_cabinet_body', cartGeo, matPaint));
    cartBody.position.set(0, L.cartFloorY + L.cartH * 0.5, 0);
    animGroup.add(cartBody);
    cartGeo.dispose();

    mountSurfaceDecal('cart_front_crest', cartBody, matCrestDecal, [L.cartW * 0.54, L.cartH * 0.56], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.024 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const backDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 0.76, L.cartH * 0.78, 0.018 * S, 0.007 * S, 1, 2.5));
    const backDoor = makeMesh('cart_back_service_door', backDoorGeo, matCream);
    backDoor.position.set(0, L.cartFloorY + L.cartH * 0.5, -L.cartD * 0.5 - 0.008 * S);
    animGroup.add(backDoor);
    backDoorGeo.dispose();

    const backKnobGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const backKnob = makeMesh('cart_back_door_knob', backKnobGeo, matBrass);
    backKnob.position.set(L.cartW * 0.26, L.cartFloorY + L.cartH * 0.52, -L.cartD * 0.5 - 0.024 * S);
    animGroup.add(backKnob);
    backKnobGeo.dispose();

    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.022 * S, 0.026 * S, L.cartD + 0.022 * S, 0.008 * S, 1, 2.4));
    const trimBot = makeMesh('cart_lower_molding', trimBandGeo, matBrass);
    trimBot.position.set(0, L.cartFloorY + 0.016 * S, 0);
    animGroup.add(trimBot);
    trimBandGeo.dispose();

    const wheelX = -(L.cartW * 0.5 + 0.052 * S);
    const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.016 * S, 0.016 * S, 10, 22);
    const rimGeo = new THREE.TorusGeometry(L.rWheel - 0.036 * S, 0.012 * S, 8, 20);
    const hubGeo = makeLatheProfile([
      [0, -0.026 * S], [0.038 * S, -0.026 * S], [0.044 * S, -0.012 * S],
      [0.044 * S, 0.012 * S], [0.034 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    for (const [wi, sz] of [[-1, -1], [1, 1]].entries()) {
      const wz = sz * L.cartD * 0.34;
      const wTag = sz > 0 ? 'f' : 'b';
      const tire = markNamedPart(makeMesh(`cart_wheel_tire_${wTag}`, tireGeo, matIron));
      tire.rotation.y = Math.PI / 2;
      tire.position.set(wheelX, L.rWheel, wz);
      animGroup.add(tire);

      const rim = makeMesh(`cart_wheel_rim_${wTag}`, rimGeo, matBrass);
      rim.rotation.y = Math.PI / 2;
      rim.position.set(wheelX, L.rWheel, wz);
      animGroup.add(rim);

      const hub = makeMesh(`cart_wheel_hub_${wTag}`, hubGeo, matBrass);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(wheelX, L.rWheel, wz);
      animGroup.add(hub);

      makeStrutBetween(`cart_axle_${wTag}`, [-(L.cartW * 0.5 - 0.01 * S), L.rWheel, wz], [wheelX, L.rWheel, wz], 0.016 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

      for (let sp = 0; sp < 8; sp++) {
        const ang = (sp / 8) * Math.PI * 2 + wi * 0.2;
        const py = L.rWheel + Math.sin(ang) * (L.rWheel - 0.036 * S);
        const pz = wz + Math.cos(ang) * (L.rWheel - 0.036 * S);
        makeStrutBetween(`cart_spoke_${wTag}_${sp}`, [wheelX, L.rWheel, wz], [wheelX, py, pz], 0.006 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
      }
    }
    tireGeo.dispose(); rimGeo.dispose(); hubGeo.dispose();

    const legGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.018 * S, 0.035 * S],
      [0.022 * S, L.cartFloorY + 0.02 * S], [0, L.cartFloorY + 0.02 * S]
    ], 12);
    const legFootGeo = new THREE.CylinderGeometry(0.030 * S, 0.032 * S, 0.022 * S, 12);
    for (const sz of [-1, 1]) {
      const lx = L.cartW * 0.5 - 0.068 * S;
      const lz = sz * (L.cartD * 0.5 - 0.068 * S);
      const lTag = sz > 0 ? 'f' : 'b';
      const leg = makeMesh(`cart_support_leg_${lTag}`, legGeo, matBrass);
      leg.position.set(lx, 0, lz);
      animGroup.add(leg);

      const pad = makeMesh(`cart_leg_foot_${lTag}`, legFootGeo, matIron);
      pad.position.set(lx, 0.011 * S, lz);
      animGroup.add(pad);
    }
    legGeo.dispose(); legFootGeo.dispose();

    // Side serving shelf (-X side, well above wheel top)
    const shelfW = 0.18 * S;
    const shelfY = L.deckBaseY - 0.06 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.024 * S, L.cartD * 0.84, 0.008 * S, 1, 2.4));
    const shelf = markNamedPart(makeMesh('cart_side_shelf', shelfGeo, matPaint));
    shelf.position.set(-(L.cartW * 0.5 + shelfW * 0.5 - 0.006 * S), shelfY, 0);
    animGroup.add(shelf);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `cart_shelf_brace_${sz > 0 ? 'f' : 'b'}`,
        [-(L.cartW * 0.5 - 0.01 * S), shelfY - 0.14 * S, sz * L.cartD * 0.28],
        [-(L.cartW * 0.5 + shelfW * 0.72), shelfY - 0.006 * S, sz * L.cartD * 0.28],
        0.010 * S, matBrass, { embed: 0.014 * S, parent: animGroup }
      );
    }

    // Push handle (+X side)
    const handleX = L.cartW * 0.5 + 0.115 * S;
    const handleY = L.deckBaseY - 0.03 * S;
    const handlePts = [
      [L.cartW * 0.5 - 0.01 * S, handleY - 0.04 * S, -L.cartD * 0.34],
      [handleX, handleY, -L.cartD * 0.34],
      [handleX, handleY, L.cartD * 0.34],
      [L.cartW * 0.5 - 0.01 * S, handleY - 0.04 * S, L.cartD * 0.34]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 20, 10);
    const pushHandle = markNamedPart(makeMesh('cart_push_handle', handleGeo, matSteel));
    animGroup.add(pushHandle);
    handleGeo.dispose();
  } else {
    const cFootGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S],
      [0.028 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cFootGeo, matIron);
        foot.position.set(sx * (L.cabW * 0.5 - 0.06 * S), 0, sz * (L.cabD * 0.5 - 0.06 * S));
        animGroup.add(foot);
      }
    }
    cFootGeo.dispose();
  }

  // ---- 2. Popper Base Deck & Back Control Panel ----
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022 * S, L.baseDeckH, L.cabD + 0.022 * S, 0.016 * S, 2, 2.5));
  const baseDeck = markNamedPart(makeMesh('popper_base_deck', deckGeo, matPaint));
  baseDeck.position.set(0, L.deckBaseY + L.baseDeckH * 0.5, 0);
  animGroup.add(baseDeck);
  deckGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - L.pillarW * 1.6, 0.022 * S, L.cabD - L.pillarW * 1.6, 0.006 * S, 1, 2.4));
  const warmTray = makeMesh('popper_warming_tray', trayGeo, matSteel);
  warmTray.position.set(0, L.chamberBotY + 0.008 * S, 0);
  animGroup.add(warmTray);
  trayGeo.dispose();

  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.082 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const ctrlBox = markNamedPart(makeMesh('popper_back_control_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(0, L.deckBaseY + L.baseDeckH * 0.52, -(L.cabD * 0.5 + 0.016 * S));
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  mountSurfaceDecal('popper_control_decal', ctrlBox, matControlDecal, [0.19 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Corner Pillars & Fixed Glass Walls ----
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.chamberH + 0.02 * S, L.pillarW, 0.009 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`chamber_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBrass);
      pillar.position.set(sx * (L.cabW * 0.5 - L.pillarW * 0.5), L.chamberBotY + L.chamberH * 0.5, sz * (L.cabD * 0.5 - L.pillarW * 0.5));
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  const sideGlassGeo = new THREE.BoxGeometry(0.006 * S, L.chamberH - 0.012 * S, L.cabD - L.pillarW * 1.8);
  for (const sx of [-1, 1]) {
    const sg = makeMesh(`chamber_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sg.position.set(sx * (L.cabW * 0.5 - L.pillarW * 0.5), L.chamberBotY + L.chamberH * 0.5, 0);
    animGroup.add(sg);
  }
  sideGlassGeo.dispose();

  const backGlassGeo = new THREE.BoxGeometry(L.cabW - L.pillarW * 1.8, L.chamberH - 0.012 * S, 0.006 * S);
  const backGlass = makeMesh('chamber_glass_back', backGlassGeo, matGlass, false);
  backGlass.position.set(0, L.chamberBotY + L.chamberH * 0.5, -(L.cabD * 0.5 - L.pillarW * 0.5));
  animGroup.add(backGlass);
  backGlassGeo.dispose();

  // ---- 4. Interior Popcorn Mound, Kernels, Scoop, Kettle & Hinged Kettle Lid ----
  const moundGeo = makeSmoothBlob(Math.min(L.cabW, L.cabD) * 0.30, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.8,
    scaleX: (L.cabW / L.cabD) * 1.02, scaleY: 0.42, scaleZ: 0.92, seed: 19
  });
  const popcornMound = markNamedPart(makeMesh('popcorn_mound', moundGeo, matPopcorn));
  popcornMound.position.set(0, L.chamberBotY + 0.068 * S, 0);
  animGroup.add(popcornMound);
  moundGeo.dispose();

  const kernelGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 4.5, seed: 31 });
  for (let ki = 0; ki < 14; ki++) {
    const ang = (ki / 14) * Math.PI * 2 + rand() * 0.4;
    const dist = (0.04 + rand() * 0.13) * S;
    const km = makeMesh(`popcorn_cluster_${ki + 1}`, kernelGeo, ki % 3 === 0 ? matPopcornButter : matPopcorn);
    km.position.set(
      Math.cos(ang) * dist * (L.cabW / L.cabD),
      L.chamberBotY + 0.088 * S + (1 - dist / (0.18 * S)) * 0.048 * S,
      Math.sin(ang) * dist
    );
    km.rotation.set(rand() * 3.1, rand() * 3.1);
    animGroup.add(km);
  }
  kernelGeo.dispose();

  // Stainless steel scoop resting on popcorn mound
  const scoopBowlGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0.008 * S], [0.036 * S, 0.085 * S], [0.028 * S, 0.085 * S], [0.024 * S, 0.018 * S], [0, 0.012 * S]
  ], 12);
  const scoopBowl = makeMesh('popcorn_scoop_bowl', scoopBowlGeo, matSteel);
  scoopBowl.position.set(L.cabW * 0.18, L.chamberBotY + 0.125 * S, L.cabD * 0.12);
  scoopBowl.rotation.set(1.22, -0.45, 0.25);
  animGroup.add(scoopBowl);
  scoopBowlGeo.dispose();

  // Suspended kettle pot
  const kettleGeo = makeLatheProfile([
    [0, -0.068 * S], [L.rKettle * 0.72, -0.068 * S], [L.rKettle * 0.94, -0.042 * S],
    [L.rKettle, 0.038 * S], [L.rKettle * 1.08, 0.048 * S], [L.rKettle * 0.92, 0.048 * S],
    [L.rKettle * 0.88, -0.044 * S], [0, -0.046 * S]
  ], 18);
  const kettlePot = markNamedPart(makeMesh('popper_kettle_pot', kettleGeo, matSteel));
  kettlePot.position.set(0, L.kettleY, 0);
  animGroup.add(kettlePot);
  kettleGeo.dispose();

  const kettleBandGeo = new THREE.TorusGeometry(L.rKettle * 1.02, 0.009 * S, 8, 20);
  const kettleBand = makeMesh('popper_kettle_collar', kettleBandGeo, matBrass);
  kettleBand.rotation.x = Math.PI / 2;
  kettleBand.position.set(0, L.kettleY + 0.028 * S, 0);
  animGroup.add(kettleBand);
  kettleBandGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `kettle_hanger_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rKettle * 0.88), L.chamberTopY + 0.01 * S, 0],
      [sx * (L.rKettle * 1.02), L.kettleY + 0.03 * S, 0],
      0.009 * S, matSteel, { embed: 0.012 * S, parent: animGroup }
    );
  }

  // Kettle dump crank handle
  const crankPts = [
    [L.rKettle * 0.96, L.kettleY + 0.01 * S, 0],
    [L.rKettle + 0.055 * S, L.kettleY + 0.01 * S, 0],
    [L.rKettle + 0.055 * S, L.kettleY + 0.045 * S, 0.042 * S]
  ];
  const crankGeo = makeTaperedTube(crankPts, 0.008 * S, 12, 8);
  const kettleCrank = makeMesh('kettle_dump_crank', crankGeo, matBrass);
  animGroup.add(kettleCrank);
  crankGeo.dispose();

  // Articulated kettle lid (lid_pivot on rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.kettleY + 0.050 * S, -L.rKettle * 0.96], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  const kLidGeo = makeLatheProfile([
    [0, 0], [L.rKettle * 1.02, 0], [L.rKettle * 0.96, 0.022 * S],
    [L.rKettle * 0.45, 0.036 * S], [0, 0.040 * S]
  ], 18);
  const kLidMesh = markNamedPart(makeMesh('kettle_lid', kLidGeo, matSteel));
  kLidMesh.position.set(0, 0, L.rKettle * 0.96);
  lidOffset.add(kLidMesh);
  kLidGeo.dispose();

  const kLidKnobGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const kLidKnob = makeMesh('kettle_lid_knob', kLidKnobGeo, matPaint);
  kLidKnob.position.set(0, 0.048 * S, L.rKettle * 0.96);
  lidOffset.add(kLidKnob);
  kLidKnobGeo.dispose();

  // Interior warmer heat lamp
  const lampShadeGeo = makeLatheProfile([
    [0, 0.035 * S], [0.022 * S, 0.035 * S], [0.048 * S, 0], [0.042 * S, 0], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const lampShade = makeMesh('chamber_warmer_shade', lampShadeGeo, matBrass);
  lampShade.position.set(-L.cabW * 0.24, L.chamberTopY - 0.042 * S, -L.cabD * 0.18);
  animGroup.add(lampShade);
  lampShadeGeo.dispose();

  const warmBulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const warmBulb = makeMesh('chamber_warmer_bulb', warmBulbGeo, matBulb, false);
  warmBulb.position.set(-L.cabW * 0.24, L.chamberTopY - 0.046 * S, -L.cabD * 0.18);
  animGroup.add(warmBulb);
  warmBulbGeo.dispose();

  // ---- 5. Twin Hinged Front Glass Doors (door_l_pivot, door_r_pivot) ----
  const frameW = 0.022 * S;
  const doorT = 0.018 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, L.doorH, doorT, 0.005 * S, 1, 2.4));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - frameW * 2 + 0.002 * S, frameW, doorT - 0.004 * S,1, 2.4));
  const doorGlassGeo = new THREE.BoxGeometry(L.doorW - frameW * 2 + 0.008 * S, L.doorH - frameW * 2 + 0.008 * S, 0.005 * S);
  const doorKnobGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);

  const doorConfigs = [
    { side: 'l', sx: 1, pivotName: 'door_l_pivot', limitsY: [0, 115], openRotY: openAmount * 1.45 },
    { side: 'r', sx: -1, pivotName: 'door_r_pivot', limitsY: [-115, 0], openRotY: -openAmount * 1.45 }
  ];

  for (const cfg of doorConfigs) {
    const hingeX = cfg.sx * (L.cabW * 0.5 - L.pillarW);
    const hingeZ = L.cabD * 0.5 - L.pillarW * 0.45;
    const dPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [hingeX, L.chamberBotY + L.chamberH * 0.5, hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: cfg.limitsY },
      defaultOpenRatio: openAmount
    }));
    const dOffset = makeOffsetGroup(dPivot, `${cfg.pivotName}_offset`, { rot: [0, cfg.openRotY, 0] });
    const dirIn = -cfg.sx;

    const outerStile = makeMesh(`door_${cfg.side}_outer_stile`, stileGeo, matBrass);
    outerStile.position.set(dirIn * (frameW * 0.5), 0, 0);
    dOffset.add(outerStile);

    const innerStile = makeMesh(`door_${cfg.side}_inner_stile`, stileGeo, matBrass);
    innerStile.position.set(dirIn * (L.doorW - frameW * 0.5), 0, 0);
    dOffset.add(innerStile);

    for (const [ri, sy] of [[-1, -1], [1, 1]].entries()) {
      const rail = makeMesh(`door_${cfg.side}_rail_${ri === 0 ? 'bot' : 'top'}`, railGeo, matBrass);
      rail.position.set(dirIn * (L.doorW * 0.5), sy * (L.doorH * 0.5 - frameW * 0.5), 0);
      dOffset.add(rail);
    }

    const dGlass = makeMesh(`door_${cfg.side}_glass`, doorGlassGeo, matGlass, false);
    dGlass.position.set(dirIn * (L.doorW * 0.5), 0, 0);
    dOffset.add(dGlass);

    const dKnob = makeMesh(`door_${cfg.side}_knob`, doorKnobGeo, matBrass);
    dKnob.position.set(dirIn * (L.doorW - frameW * 0.55), -0.02 * S, doorT * 0.5 + 0.012 * S);
    dOffset.add(dKnob);
  }
  stileGeo.dispose(); railGeo.dispose(); doorGlassGeo.dispose(); doorKnobGeo.dispose();

  // ---- 6. Art-Deco Marquee Canopy, Chase Bulbs & Finial ----
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, 0.044 * S, L.cabD + 0.044 * S, 0.012 * S, 2, 2.4));
  const cornice = makeMesh('canopy_lower_cornice', corniceGeo, matBrass);
  cornice.position.set(0, L.chamberTopY + 0.022 * S, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const friezeH = L.canopyH - 0.078 * S;
  const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, friezeH, L.cabD + 0.026 * S, 0.014 * S, 2, 2.5));
  const frieze = markNamedPart(makeMesh('canopy_marquee_frieze', friezeGeo, matPaint));
  frieze.position.set(0, L.chamberTopY + 0.044 * S + friezeH * 0.5, 0);
  animGroup.add(frieze);
  friezeGeo.dispose();

  for (const face of ['+z', '-z']) {
    mountSurfaceDecal(`marquee_sign_${face === '+z' ? 'front' : 'back'}`, frieze, matMarqueeDecal, [L.cabW * 0.84, friezeH * 0.72], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, 0.036 * S, L.cabD - 0.024 * S, 0.012 * S, 2, 2.4));
  const roofCap = markNamedPart(makeMesh('canopy_stepped_cap', roofCapGeo, matCream));
  roofCap.position.set(0, L.canopyTopY - 0.018 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.024 * S], [0.045 * S, 0.042 * S],
    [0.024 * S, 0.068 * S], [0.032 * S, 0.088 * S], [0, 0.102 * S]
  ], 16);
  const finial = markNamedPart(makeMesh('canopy_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.canopyTopY - 0.004 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const rBulb = 0.011 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
  const bulbY = L.chamberTopY + 0.022 * S;
  const frontBackZ = L.cabD * 0.5 + 0.024 * S;
  const leftRightX = L.cabW * 0.5 + 0.024 * S;
  for (const sz of [-1, 1]) {
    for (let bi = 0; bi < 6; bi++) {
      const bx = -L.cabW * 0.40 + (bi / 5) * (L.cabW * 0.80);
      const b = makeMesh(`marquee_bulb_${sz > 0 ? 'f' : 'b'}_${bi + 1}`, bulbGeo, matBulb, false);
      b.position.set(bx, bulbY, sz * frontBackZ);
      animGroup.add(b);
    }
  }
  for (const sx of [-1, 1]) {
    for (let bi = 0; bi < 4; bi++) {
      const bz = -L.cabD * 0.34 + (bi / 3) * (L.cabD * 0.68);
      const b = makeMesh(`marquee_bulb_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, bulbGeo, matBulb, false);
      b.position.set(sx * leftRightX, bulbY, bz);
      animGroup.add(b);
    }
  }
  bulbGeo.dispose();

  // ---- 7. Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY + 0.098 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasCartBase
      ? [-(L.cartW * 0.5 + 0.09 * S), L.deckBaseY - 0.048 * S, 0]
      : [L.cabW * 0.5 + 0.08 * S, 0, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_cinema_popcorn_machine',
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