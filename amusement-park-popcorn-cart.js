// Asset: amusement_park_popcorn_cart | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vintage carnival popcorn push-cart with spoked wheels, glass popper chamber, tilting kettle, rear doors, sliding drawer, and striped awning.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_top_pivot, kettle_pivot)

export const meta = {
  id: 'amusement_park_popcorn_cart',
  name: 'Amusement Park Popcorn Cart',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'food_vendor', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'popcorn', 'cart', 'festival', 'holiday', 'food_stall', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass popper chamber above the golden popcorn bed',
    top_stack: 'Serving shelf or counter top surface for stacking popcorn cups or condiments',
    slot_1: 'Primary prep shelf slot for fresh popcorn boxes',
    slot_2: 'Secondary prep shelf slot for scoop or seasoning shaker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'royal_midway', 'mint_boardwalk']
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.84,
      max: 1.18,
      step: 0.02
    },
    hasStripedAwning: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideShelf: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Cart',
      values: { colorway: 'classic_carnival', cartWidth: 0.98, hasStripedAwning: true, hasSideShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Boardwalk Popper',
      values: { colorway: 'mint_boardwalk', cartWidth: 0.84, hasStripedAwning: false, hasSideShelf: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Midway Stand',
      values: { colorway: 'royal_midway', cartWidth: 1.18, hasStripedAwning: true, hasSideShelf: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Fairground Glow',
      values: { colorway: 'classic_carnival', cartWidth: 1.02, hasStripedAwning: true, hasSideShelf: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Crown Vintage Cart',
      values: { colorway: 'royal_midway', cartWidth: 1.08, hasStripedAwning: false, hasSideShelf: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carnival_cotton_candy_cart',
    'fairground_ticket_booth',
    'festive_string_light_arch',
    'vintage_carousel_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'royal_midway', 'mint_boardwalk'], 'classic_carnival');
  const cartWidth = clamp(options.cartWidth, 0.84, 1.18, 0.98);
  const hasStripedAwning = options.hasStripedAwning !== undefined ? Boolean(options.hasStripedAwning) : true;
  const hasSideShelf = options.hasSideShelf !== undefined ? Boolean(options.hasSideShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, cartWidth, hasStripedAwning, hasSideShelf, openAmount, nightMode, scale: scaleVal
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
    classic_carnival: {
      primary: '#C93B4B',
      stripe: '#FFF6E5',
      trim: '#D4A24C',
      iron: '#3A414A',
      wood: '#9C6B3F',
      steel: '#B8C4D0',
      glow: '#FF9E2C',
      signBg: '#8F1D2C'
    },
    royal_midway: {
      primary: '#2F6FD6',
      stripe: '#FFF6E5',
      trim: '#E6B84C',
      iron: '#323A46',
      wood: '#8A5A36',
      steel: '#C2CEDB',
      glow: '#FFB347',
      signBg: '#1D468C'
    },
    mint_boardwalk: {
      primary: '#3B8C5A',
      stripe: '#FFF6E5',
      trim: '#C97B4B',
      iron: '#3A4440',
      wood: '#A6754B',
      steel: '#B8C4D0',
      glow: '#FFAE42',
      signBg: '#235938'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;

  const S = scaleVal;
  const cabW = cartWidth * S;
  const cabD = 0.62 * S;
  const rWheel = 0.27 * S;
  const rCaster = 0.055 * S;
  const chassisBotY = 0.26 * S;
  const chassisH = 0.062 * S;
  const chassisTopY = chassisBotY + chassisH;
  const cabH = 0.60 * S;
  const counterH = 0.044 * S;
  const counterY = chassisTopY + cabH;
  const chamberBotY = counterY + counterH;
  const chamberH = 0.66 * S;
  const chamberTopY = chamberBotY + chamberH;
  const corniceH = 0.13 * S;
  const roofBaseY = chamberTopY + corniceH;
  const awningH = 0.34 * S;
  const wheelX = cabW * 0.5 + 0.056 * S;
  const wheelZ = -cabD * 0.14;
  const casterX = cabW * 0.35;
  const casterZ = cabD * 0.33;
  const shelfW = 0.30 * S;
  const shelfD = cabD * 0.84;
  const shelfY = counterY + counterH * 0.45;
  const postW = 0.044 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, cabW, cabD, rWheel, rCaster, chassisBotY, chassisH, chassisTopY,
    cabH, counterH, counterY, chamberBotY, chamberH, chamberTopY,
    corniceH, roofBaseY, awningH, wheelX, wheelZ, casterX, casterZ,
    shelfW, shelfD, shelfY, postW, smooth, hasStripedAwning, hasSideShelf
  });

  const matPrimary = makeMat('mat_cart_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
  });
  const matStripe = makeMat('mat_cart_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAwningRed = makeMat('mat_cart_awning_red', 'cloth_accent', {
    color: pal.primary, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matPopcorn = makeMat('mat_cart_popcorn', 'organic_skin', {
    color: '#FFE082', roughness: 0.80, metalness: 0.02, microKind: 'cork'
  });
  const matPopcornButter = makeMat('mat_cart_popcorn_butter', 'organic_skin', {
    color: '#F7C948', roughness: 0.74, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_cart_bulb', 'emissive_core', {
    color: '#FFF3D1', roughness: 0.16, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });
  const matWarmLamp = makeMat('mat_cart_warm_lamp', 'emissive_core', {
    color: '#FFE2A8', roughness: 0.14, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    if (matByName.mat_cart_primary) matByName.mat_cart_primary.color.set(p.primary);
    if (matByName.mat_cart_awning_red) matByName.mat_cart_awning_red.color.set(p.primary);
    if (matByName.mat_cart_stripe) matByName.mat_cart_stripe.color.set(p.stripe);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.trim);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_bulb) {
      setDayEmissive(matByName.mat_cart_bulb, p.glow, 0.18);
      setNightEmissive(matByName.mat_cart_bulb, p.glow, 1.55);
    }
    if (matByName.mat_cart_warm_lamp) {
      setDayEmissive(matByName.mat_cart_warm_lamp, p.glow, 0.28);
      setNightEmissive(matByName.mat_cart_warm_lamp, p.glow, 1.85);
    }
  });

  const bodyGroup = makeGroup('cart_body_group');
  animGroup.add(bodyGroup);

  // ---- 1. Undercarriage, Spoked Carnival Wheels & Front Caster Legs ----
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, L.chassisH, L.cabD + 0.04 * S, 0.014 * S, 2, L.smooth));
  const chassisMesh = markNamedPart(makeMesh('cart_chassis_deck', chassisGeo, matIron));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  bodyGroup.add(chassisMesh);
  chassisGeo.dispose();

  const axleBar = makeStrutBetween('cart_main_axle', [-L.wheelX, L.rWheel, L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], 0.018 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: bodyGroup });
  markNamedPart(axleBar);

  const rTireTube = 0.028 * S;
  const tireGeo = new THREE.TorusGeometry(L.rWheel - rTireTube, rTireTube, 10, 24);
  tireGeo.rotateY(Math.PI / 2);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - rTireTube * 1.95, 0.018 * S, 8, 22);
  rimGeo.rotateY(Math.PI / 2);
  const hubGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.042 * S, -0.042 * S],
    [0.046 * S, -0.012 * S],
    [0.038 * S, 0.032 * S],
    [0.022 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 14);
  const spokeGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, (L.rWheel - rTireTube * 2.0) * 1.92, 6);
  const axleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.075 * S, 0.065 * S, 0.008 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wGroup = makeGroup(`wheel_${tag}_assembly`);
    wGroup.position.set(sx * L.wheelX, L.rWheel, L.wheelZ);
    bodyGroup.add(wGroup);

    wGroup.add(markNamedPart(makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matRubber)));
    wGroup.add(makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matPrimary));

    const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
    hub.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    wGroup.add(hub);

    for (let si = 0; si < 4; si++) {
      const spoke = makeMesh(`cart_wheel_spoke_${tag}_${si}`, spokeGeo, matBrass);
      spoke.rotation.x = (si / 4) * Math.PI;
      wGroup.add(spoke);
    }

    const mount = makeMesh(`cart_axle_mount_${tag}`, axleMountGeo, matIron);
    mount.position.set(sx * (L.cabW * 0.42), L.chassisBotY - 0.012 * S, L.wheelZ);
    bodyGroup.add(mount);
  }
  tireGeo.dispose(); rimGeo.dispose(); hubGeo.dispose(); spokeGeo.dispose(); axleMountGeo.dispose();

  const casterTireGeo = new THREE.TorusGeometry(L.rCaster - 0.014 * S, 0.014 * S, 8, 16);
  casterTireGeo.rotateY(Math.PI / 2);
  const casterHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.036 * S, 10);
  casterHubGeo.rotateZ(Math.PI / 2);
  const casterFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const legX = sx * L.casterX;
    makeStrutBetween(
      `cart_front_leg_${tag}`,
      [legX, L.rCaster, L.casterZ],
      [legX, L.chassisBotY + 0.015 * S, L.casterZ],
      [0.018 * S, 0.024 * S],
      matIron,
      { embed: 0.01 * S, radialSeg: 8, parent: bodyGroup }
    );
    const flange = makeMesh(`cart_front_flange_${tag}`, casterFootGeo, matBrass);
    flange.position.set(legX, L.chassisBotY - 0.008 * S, L.casterZ);
    bodyGroup.add(flange);

    const cTire = makeMesh(`cart_caster_tire_${tag}`, casterTireGeo, matRubber);
    cTire.position.set(legX, L.rCaster, L.casterZ);
    bodyGroup.add(cTire);

    const cHub = makeMesh(`cart_caster_hub_${tag}`, casterHubGeo, matBrass);
    cHub.position.set(legX, L.rCaster, L.casterZ);
    bodyGroup.add(cHub);
  }
  casterTireGeo.dispose(); casterHubGeo.dispose(); casterFootGeo.dispose();

  // ---- 2. Lower Carnival Cabinet & Recessed Rear Operator Drawer ----
  const cabinetGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.052 * S, L.cabD * 0.44, 0.016 * S, { upAxis: '-z' });
  const cabinetMesh = markNamedPart(makeMesh('cart_lower_cabinet', cabinetGeo, matPrimary));
  cabinetMesh.position.set(0, L.chassisTopY + L.cabH * 0.5, 0);
  bodyGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const cabPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cabH + 0.008 * S, 0.052 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`cart_cab_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cabPilasterGeo, matBrass);
      pil.position.set(sx * (L.cabW * 0.5 - 0.014 * S), L.chassisTopY + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.014 * S));
      bodyGroup.add(pil);

      for (const ry of [0.18, 0.82]) {
        const riv = makeMesh(`cart_cab_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cabW * 0.5 - 0.014 * S), L.chassisTopY + L.cabH * ry, sz * (L.cabD * 0.5 + 0.013 * S));
        bodyGroup.add(riv);
      }
    }
  }
  cabPilasterGeo.dispose();

  // Front decorative brass trim frame around sign plaque
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, L.cabH * 0.72, 0.024 * S, 0.008 * S, 1, 2.5));
  const frontPlaque = markNamedPart(makeMesh('cart_front_plaque', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, L.chassisTopY + L.cabH * 0.5, L.cabD * 0.5 + 0.006 * S);
  bodyGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matFrontSign = makeCanvasDecal('mat_cart_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F6D365';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#FFE082';
    for (let i = 0; i < 9; i++) {
      const bx = 46 + (i * (w - 92)) / 8;
      ctx2d.beginPath();
      ctx2d.arc(bx, 40, 5, 0, Math.PI * 2);
      ctx2d.arc(bx, h - 40, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH HOT', w * 0.5, h * 0.34, w - 76);

    ctx2d.fillStyle = '#FFD15C';
    ctx2d.font = 'bold 68px Impact, Arial Black, sans-serif';
    ctx2d.fillText('POPCORN', w * 0.5, h * 0.64, w - 72);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('cart_front_sign_decal', frontPlaque, matFrontSign, [L.cabW * 0.72, L.cabH * 0.64], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  // Rear Sliding Operator Supply Drawer (prismatic_slide along -Z)
  const drawerW = L.cabW - 0.13 * S;
  const drawerH = L.cabH * 0.34;
  const drawerD = L.cabD * 0.42;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', bodyGroup, [0, L.chassisTopY + L.cabH * 0.70, -L.cabD * 0.5 + drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-0.20 * S, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, -openAmount * 0.16 * S]
  });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.022 * S, drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = makeMesh('cart_drawer_box', drawerBoxGeo, matWood);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.024 * S, drawerH + 0.020 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const drawerFace = markNamedPart(makeMesh('cart_drawer_face', drawerFaceGeo, matStripe));
  drawerFace.position.set(0, 0, -drawerD * 0.5 - 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = makeTaperedTube([
    [-0.075 * S, 0, -drawerD * 0.5 - 0.018 * S],
    [-0.068 * S, 0, -drawerD * 0.5 - 0.052 * S],
    [0.068 * S, 0, -drawerD * 0.5 - 0.052 * S],
    [0.075 * S, 0, -drawerD * 0.5 - 0.018 * S]
  ], 0.009 * S, 12, 8);
  drawerOffset.add(makeMesh('cart_drawer_pull', drawerPullGeo, matBrass));
  drawerPullGeo.dispose();

  // Countertop Slab
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, L.counterH, L.cabD + 0.06 * S, 0.014 * S, 2, L.smooth));
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matWood));
  counterMesh.position.set(0, L.counterY + L.counterH * 0.5, 0);
  bodyGroup.add(counterMesh);
  counterGeo.dispose();

  // ---- 3. Asymmetric Push Handle (-X) & Optional Serving Prep Shelf (+X) ----
  const pushBaseX = -L.cabW * 0.5;
  const pushOuterX = -L.cabW * 0.5 - 0.22 * S;
  const pushY = L.counterY + 0.02 * S;
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const armGeo = makeTaperedTube([
      [pushBaseX + 0.015 * S, L.counterY - 0.09 * S, sz * (L.cabD * 0.34)],
      [pushBaseX - 0.09 * S, L.counterY - 0.07 * S, sz * (L.cabD * 0.34)],
      [pushOuterX, pushY, sz * (L.cabD * 0.34)]
    ], [0.015 * S, 0.013 * S, 0.013 * S], 12, 8);
    bodyGroup.add(makeMesh(`cart_push_arm_${tag}`, armGeo, matIron));
    armGeo.dispose();
  }
  const gripLen = L.cabD * 0.78;
  const pushGripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.017 * S, -gripLen * 0.5],
    [0.022 * S, -gripLen * 0.36],
    [0.020 * S, 0],
    [0.022 * S, gripLen * 0.36],
    [0.017 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14);
  const pushGrip = markNamedPart(makeMesh('cart_push_handle', pushGripGeo, matWood));
  pushGrip.rotation.x = Math.PI / 2;
  pushGrip.position.set(pushOuterX, pushY, 0);
  bodyGroup.add(pushGrip);
  pushGripGeo.dispose();

  if (L.hasSideShelf) {
    const shelfCenterX = L.cabW * 0.5 + 0.024 * S + L.shelfW * 0.5;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.032 * S, L.shelfD, 0.010 * S, 2, L.smooth));
    const shelfMesh = markNamedPart(makeMesh('cart_side_shelf', shelfGeo, matWood));
    shelfMesh.position.set(shelfCenterX, L.shelfY, 0);
    bodyGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      const brGeo = makeTaperedTube([
        [L.cabW * 0.5 - 0.012 * S, L.shelfY - 0.22 * S, sz * (L.shelfD * 0.34)],
        [L.cabW * 0.5 + L.shelfW * 0.42, L.shelfY - 0.13 * S, sz * (L.shelfD * 0.34)],
        [L.cabW * 0.5 + L.shelfW * 0.86, L.shelfY - 0.010 * S, sz * (L.shelfD * 0.34)]
      ], 0.011 * S, 10, 8);
      bodyGroup.add(makeMesh(`cart_shelf_bracket_${sz > 0 ? 'f' : 'b'}`, brGeo, matIron));
      brGeo.dispose();
    }

    // Two striped carnival popcorn boxes sitting flush on the prep shelf
    const cupH = 0.145 * S;
    const cupGeo = makeRoundedBox(0.082 * S, cupH, 0.082 * S, 0.008 * S, 1, 2.4, 1.20);
    const cupTrimGeo = makeRoundedBox(0.092 * S, 0.024 * S, 0.092 * S, 0.006 * S, 1, 2.4);
    const cupPopGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 4.5, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.05, seed: 19 });
    const shelfTopY = L.shelfY + 0.016 * S;

    for (const [ci, cxOff, czOff, yaw] of [
      [1, -0.02 * S, 0.11 * S, 0.18],
      [2, 0.03 * S, -0.04 * S, -0.24]
    ]) {
      const cupGroup = makeGroup(`popcorn_box_${ci}`);
      cupGroup.position.set(shelfCenterX + cxOff, shelfTopY, czOff);
      cupGroup.rotation.y = yaw;
      bodyGroup.add(cupGroup);

      const cupMesh = makeMesh(`popcorn_box_body_${ci}`, cupGeo, ci === 1 ? matPrimary : matStripe);
      cupMesh.position.y = cupH * 0.5 - 0.004 * S;
      cupGroup.add(cupMesh);

      const cupBand = makeMesh(`popcorn_box_band_${ci}`, cupTrimGeo, ci === 1 ? matStripe : matPrimary);
      cupBand.position.y = cupH * 0.54;
      cupGroup.add(cupBand);

      const cupPop = makeMesh(`popcorn_box_crown_${ci}`, cupPopGeo, matPopcorn);
      cupPop.position.y = cupH + 0.016 * S;
      cupGroup.add(cupPop);
    }
    cupGeo.dispose(); cupTrimGeo.dispose(); cupPopGeo.dispose();

    // Brass popcorn scoop resting on rear of shelf
    const scoopGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.012 * S, 0.075 * S],
      [0.036 * S, 0.095 * S],
      [0.034 * S, 0.175 * S],
      [0.020 * S, 0.190 * S],
      [0, 0.190 * S]
    ], 10);
    const scoopMesh = makeMesh('cart_brass_scoop', scoopGeo, matSteel);
    scoopMesh.rotation.set(Math.PI / 2, 0, -0.42);
    scoopMesh.position.set(shelfCenterX - 0.04 * S, shelfTopY + 0.026 * S, -0.17 * S);
    bodyGroup.add(scoopMesh);
    scoopGeo.dispose();
  }

  // ---- 4. Glass Popper Chamber, Corner Pillars & Interior Popcorn Mound ----
  const postX = L.cabW * 0.5 - L.postW * 0.45;
  const postZ = L.cabD * 0.5 - L.postW * 0.45;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.chamberH + 0.016 * S, L.postW, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pMesh = makeMesh(`cart_chamber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
      pMesh.position.set(sx * postX, L.chamberBotY + L.chamberH * 0.5, sz * postZ);
      bodyGroup.add(pMesh);
    }
  }
  postGeo.dispose();

  // Fixed front (+Z) and side (±X) glass panes
  const glassThick = 0.010 * S;
  const frontGlassGeo = new THREE.BoxGeometry(L.cabW - L.postW * 1.9, L.chamberH - 0.02 * S, glassThick);
  const frontGlass = markNamedPart(makeMesh('cart_glass_front', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.chamberBotY + L.chamberH * 0.5, postZ);
  bodyGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const sideGlassGeo = new THREE.BoxGeometry(glassThick, L.chamberH - 0.02 * S, L.cabD - L.postW * 1.9);
  for (const sx of [-1, 1]) {
    const sGlass = makeMesh(`cart_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sGlass.position.set(sx * postX, L.chamberBotY + L.chamberH * 0.5, 0);
    bodyGroup.add(sGlass);
  }
  sideGlassGeo.dispose();

  // Interior warming tray & golden popcorn mound
  const trayGeo = makeRoundedBox(L.cabW - 0.09 * S, 0.026 * S, L.cabD - 0.09 * S, 0.006 * S, 1, 2.4);
  const trayMesh = makeMesh('cart_warming_tray', trayGeo, matBrass);
  trayMesh.position.set(0, L.chamberBotY + 0.013 * S, 0);
  bodyGroup.add(trayMesh);
  trayGeo.dispose();

  const moundGeo = makeSmoothBlob(L.cabW * 0.28, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 4.2, scaleX: 1.38, scaleY: 0.46, scaleZ: 0.88, seed: 31
  });
  const moundMesh = markNamedPart(makeMesh('cart_popcorn_mound', moundGeo, matPopcorn));
  moundMesh.position.set(0, L.chamberBotY + 0.095 * S, 0.015 * S);
  bodyGroup.add(moundMesh);
  moundGeo.dispose();

  const kernelGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 5.0, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.0, seed: 47 });
  for (let ki = 0; ki < 12; ki++) {
    const ang = (ki / 12) * Math.PI * 2 + rand() * 0.25;
    const radFrac = 0.25 + (ki % 3) * 0.24;
    const kx = Math.cos(ang) * (L.cabW * 0.34) * radFrac;
    const kz = Math.sin(ang) * (L.cabD * 0.30) * radFrac;
    const ky = L.chamberBotY + 0.145 * S + (1 - radFrac) * 0.065 * S;
    const kMesh = makeMesh(`cart_popcorn_puff_${ki}`, kernelGeo, ki % 3 === 0 ? matPopcornButter : matPopcorn);
    kMesh.position.set(kx, ky, kz);
    kMesh.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
    const ks = 0.82 + rand() * 0.45;
    kMesh.scale.set(ks, ks, ks);
    bodyGroup.add(kMesh);
  }
  kernelGeo.dispose();

  // ---- 5. Suspended Tilting Popcorn Kettle (kettle_pivot) & Ceiling Warming Lamp ----
  const kettleY = L.chamberTopY - 0.23 * S;
  const rKettle = 0.135 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cart_kettle_hanger_${sx > 0 ? 'l' : 'r'}`,
      [sx * (rKettle + 0.022 * S), kettleY, 0.02 * S],
      [sx * (rKettle + 0.022 * S), L.chamberTopY + 0.015 * S, 0.02 * S],
      0.010 * S,
      matSteel,
      { embed: 0.01 * S, radialSeg: 8, parent: bodyGroup }
    );
  }

  const kettlePivot = markNamedPart(mountPivotAtLocal('kettle_pivot', bodyGroup, [0, kettleY, 0.02 * S], {
    role: 'kettle_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 70] },
    defaultOpenRatio: openAmount
  }));
  const kettleOffset = makeOffsetGroup(kettlePivot, 'kettle_tilt_offset', {
    rot: [openAmount * 0.58, 0, 0]
  });

  const kettleBodyGeo = makeLatheProfile([
    [0, -0.105 * S],
    [rKettle * 0.72, -0.105 * S],
    [rKettle * 0.94, -0.072 * S],
    [rKettle, 0.028 * S],
    [rKettle * 1.08, 0.044 * S],
    [rKettle * 0.96, 0.052 * S],
    [0, 0.046 * S]
  ], 18);
  const kettleBody = markNamedPart(makeMesh('cart_popcorn_kettle', kettleBodyGeo, matSteel));
  kettleOffset.add(kettleBody);
  kettleBodyGeo.dispose();

  const kettleLidGeo = makeLatheProfile([
    [0, 0.044 * S],
    [rKettle * 0.98, 0.046 * S],
    [rKettle * 0.85, 0.074 * S],
    [0.024 * S, 0.088 * S],
    [0.028 * S, 0.104 * S],
    [0, 0.110 * S]
  ], 16);
  kettleOffset.add(makeMesh('cart_kettle_lid', kettleLidGeo, matBrass));
  kettleLidGeo.dispose();

  const crankGeo = makeTaperedTube([
    [rKettle - 0.01 * S, 0, 0],
    [rKettle + 0.065 * S, 0, 0],
    [rKettle + 0.065 * S, -0.055 * S, 0],
    [rKettle + 0.105 * S, -0.055 * S, 0]
  ], 0.008 * S, 10, 6);
  kettleOffset.add(makeMesh('cart_kettle_crank', crankGeo, matBrass));
  crankGeo.dispose();

  const lampHousingGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.046 * S, -0.028 * S],
    [0, -0.028 * S]
  ], 12);
  const lampHousing = makeMesh('cart_lamp_housing', lampHousingGeo, matBrass);
  lampHousing.position.set(0, L.chamberTopY - 0.004 * S, -0.10 * S);
  bodyGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const warmLamp = makeMesh('cart_warming_lamp', new THREE.SphereGeometry(0.036 * S, 10, 8), matWarmLamp, false);
  warmLamp.position.set(0, L.chamberTopY - 0.042 * S, -0.10 * S);
  bodyGroup.add(warmLamp);

  // ---- 6. Hinged Rear Operator Glass Doors (door_l_pivot, door_r_pivot) ----
  const doorClearW = L.cabW - L.postW * 2.0 - 0.016 * S;
  const doorHalfW = doorClearW * 0.5 - 0.006 * S;
  const doorH = L.chamberH - 0.026 * S;
  const doorZ = -postZ - 0.012 * S;
  const doorCenterY = L.chamberBotY + L.chamberH * 0.5;
  const frameBarW = 0.022 * S;

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorHalfW, frameBarW, 0.020 * S, 0.004 * S, 1, 2.5));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarW, doorH - frameBarW * 1.8, 0.020 * S, 0.004 * S, 1, 2.5));
  const doorGlassGeo = new THREE.BoxGeometry(doorHalfW - frameBarW * 1.6, doorH - frameBarW * 1.8, 0.008 * S);
  const knobGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hingeX = sx * (doorClearW * 0.5);
    const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, bodyGroup, [hingeX, doorCenterY, doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [-110, 0] } : { y: [0, 110] },
      defaultOpenRatio: openAmount
    }));
    const offset = makeOffsetGroup(pivot, `door_${tag}_open_offset`, {
      rot: [0, sx > 0 ? -openAmount * 1.45 : openAmount * 1.45, 0]
    });

    const cx = -sx * (doorHalfW * 0.5);
    const topRail = makeMesh(`cart_door_${tag}_top`, hRailGeo, matBrass);
    topRail.position.set(cx, doorH * 0.5 - frameBarW * 0.5, 0);
    offset.add(topRail);

    const botRail = makeMesh(`cart_door_${tag}_bot`, hRailGeo, matBrass);
    botRail.position.set(cx, -doorH * 0.5 + frameBarW * 0.5, 0);
    offset.add(botRail);

    const outerRail = makeMesh(`cart_door_${tag}_outer`, vRailGeo, matBrass);
    outerRail.position.set(-sx * (frameBarW * 0.5), 0, 0);
    offset.add(outerRail);

    const innerRail = makeMesh(`cart_door_${tag}_inner`, vRailGeo, matBrass);
    innerRail.position.set(-sx * (doorHalfW - frameBarW * 0.5), 0, 0);
    offset.add(innerRail);

    const dGlass = makeMesh(`cart_door_${tag}_glass`, doorGlassGeo, matGlass, false);
    dGlass.position.set(cx, 0, 0);
    offset.add(dGlass);

    const knob = makeMesh(`cart_door_${tag}_knob`, knobGeo, matBrass);
    knob.position.set(-sx * (doorHalfW - 0.032 * S), -0.02 * S, -0.020 * S);
    offset.add(knob);
  }
  hRailGeo.dispose(); vRailGeo.dispose(); doorGlassGeo.dispose(); knobGeo.dispose();

  // ---- 7. Upper Carnival Cornice, Marquee Lights & Striped Awning / Crown ----
  const corniceW = L.cabW + 0.08 * S;
  const corniceD = L.cabD + 0.08 * S;
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(corniceW, L.corniceH, corniceD, 0.016 * S, 2, L.smooth));
  const corniceMesh = markNamedPart(makeMesh('cart_upper_cornice', corniceGeo, matPrimary));
  corniceMesh.position.set(0, L.chamberTopY + L.corniceH * 0.5, 0);
  bodyGroup.add(corniceMesh);
  corniceGeo.dispose();

  const matMarqueeDecal = makeCanvasDecal('mat_cart_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD15C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Impact, Arial Black, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POPCORN', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 96, roughness: 0.34, metalness: 0.14 });

  mountSurfaceDecal('cart_marquee_front', corniceMesh, matMarqueeDecal, [corniceW * 0.62, L.corniceH * 0.64], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });
  mountSurfaceDecal('cart_marquee_back', corniceMesh, matMarqueeDecal, [corniceW * 0.62, L.corniceH * 0.64], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  // Marquee Bulbs around upper cornice
  const rBulb = 0.018 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
  const bulbY = L.chamberTopY + L.corniceH * 0.5;
  for (const sz of [-1, 1]) {
    for (const bx of [-corniceW * 0.42, corniceW * 0.42]) {
      const b = makeMesh(`cart_bulb_fb_${sz > 0 ? 'f' : 'b'}_${bx > 0 ? 'l' : 'r'}`, bulbGeo, matBulb, false);
      b.position.set(bx, bulbY, sz * (corniceD * 0.5 + rBulb * 0.55));
      bodyGroup.add(b);
    }
  }
  for (const sx of [-1, 1]) {
    for (const bz of [-corniceD * 0.28, 0, corniceD * 0.28]) {
      const b = makeMesh(`cart_bulb_side_${sx > 0 ? 'l' : 'r'}_${Math.round(bz * 100)}`, bulbGeo, matBulb, false);
      b.position.set(sx * (corniceW * 0.5 + rBulb * 0.55), bulbY, bz);
      bodyGroup.add(b);
    }
  }
  bulbGeo.dispose();
  rivetGeo.dispose();

  const canopyGroup = makeGroup('cart_roof_group');
  animGroup.add(canopyGroup);

  if (L.hasStripedAwning) {
    const awningW = corniceW + 0.18 * S;
    const awningD = corniceD + 0.16 * S;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;

    // Pitched alternating crimson/cream awning stripes
    const roofSlopeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.036 * S, awningD * 0.56, 0.008 * S, 1, 2.4);
    const roofPitchRad = Math.atan2(L.awningH, awningD * 0.48);
    const valFlapGeo = makeBeveledExtrude([
      [-stripeW * 0.48, 0],
      [stripeW * 0.48, 0],
      [stripeW * 0.46, -0.065 * S],
      [0, -0.105 * S],
      [-stripeW * 0.46, -0.065 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });

    for (let i = 0; i < stripeCount; i++) {
      const sx = -awningW * 0.5 + stripeW * (i + 0.5);
      const sMat = i % 2 === 0 ? matAwningRed : matStripe;

      for (const sz of [-1, 1]) {
        const panel = makeMesh(`cart_awning_panel_${i}_${sz > 0 ? 'f' : 'b'}`, roofSlopeGeo, sMat);
        panel.position.set(sx, L.roofBaseY + L.awningH * 0.48, sz * (awningD * 0.24));
        panel.rotation.x = sz * roofPitchRad;
        canopyGroup.add(panel);

        const flap = makeMesh(`cart_awning_valance_${i}_${sz > 0 ? 'f' : 'b'}`, valFlapGeo, sMat);
        flap.position.set(sx, L.roofBaseY + 0.018 * S, sz * (awningD * 0.5 - 0.010 * S));
        canopyGroup.add(flap);
      }
    }
    roofSlopeGeo.dispose();
    valFlapGeo.dispose();

    // Side gable infill triangles
    const gableGeo = makeBeveledExtrude([
      [-awningD * 0.48, 0],
      [awningD * 0.48, 0],
      [0, L.awningH]
    ], 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
    for (const sx of [-1, 1]) {
      const gable = makeMesh(`cart_awning_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matStripe);
      gable.position.set(sx * (awningW * 0.5 - 0.026 * S), L.roofBaseY + 0.008 * S, 0);
      canopyGroup.add(gable);
    }
    gableGeo.dispose();

    // Ridge beam & brass finial spire
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(awningW + 0.02 * S, 0.044 * S, 0.056 * S, 0.012 * S, 1, 2.5));
    const ridgeMesh = markNamedPart(makeMesh('cart_awning_ridge', ridgeGeo, matBrass));
    ridgeMesh.position.set(0, L.roofBaseY + L.awningH + 0.012 * S, 0);
    canopyGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.022 * S, 0.028 * S],
      [0.032 * S, 0.062 * S],
      [0.016 * S, 0.095 * S],
      [0.008 * S, 0.135 * S],
      [0, 0.150 * S]
    ], 12);
    const finial = markNamedPart(makeMesh('cart_roof_finial', finialGeo, matBrass));
    finial.position.set(0, L.roofBaseY + L.awningH + 0.026 * S, 0);
    canopyGroup.add(finial);
    finialGeo.dispose();
  } else {
    // Open Crown Victorian Steamer Roof (when awning is disabled)
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(corniceW - 0.04 * S, 0.042 * S, corniceD - 0.04 * S, 0.012 * S, 2, L.smooth));
    const crownCap = markNamedPart(makeMesh('cart_crown_cap', crownCapGeo, matBrass));
    crownCap.position.set(0, L.roofBaseY + 0.021 * S, 0);
    canopyGroup.add(crownCap);
    crownCapGeo.dispose();

    const ventGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.075 * S, 0.042 * S],
      [0.056 * S, 0.110 * S],
      [0.092 * S, 0.132 * S],
      [0.045 * S, 0.165 * S],
      [0, 0.175 * S]
    ], 14);
    const ventMesh = markNamedPart(makeMesh('cart_steam_vent', ventGeo, matSteel));
    ventMesh.position.set(0, L.roofBaseY + 0.036 * S, 0);
    canopyGroup.add(ventMesh);
    ventGeo.dispose();

    const railPostGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.088 * S, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rp = makeMesh(`cart_crown_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railPostGeo, matBrass);
        rp.position.set(sx * (corniceW * 0.44), L.roofBaseY + 0.078 * S, sz * (corniceD * 0.44));
        canopyGroup.add(rp);
      }
    }
    railPostGeo.dispose();

    const rx = corniceW * 0.44;
    const rz = corniceD * 0.44;
    const ry = L.roofBaseY + 0.114 * S;
    makeStrutBetween('cart_crown_rail_f', [-rx, ry, rz], [rx, ry, rz], 0.009 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: canopyGroup });
    makeStrutBetween('cart_crown_rail_b', [-rx, ry, -rz], [rx, ry, -rz], 0.009 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: canopyGroup });
    makeStrutBetween('cart_crown_rail_l', [rx, ry, -rz], [rx, ry, rz], 0.009 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: canopyGroup });
    makeStrutBetween('cart_crown_rail_r', [-rx, ry, -rz], [-rx, ry, rz], 0.009 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: canopyGroup });
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  const topStackPos = L.hasSideShelf
    ? [L.cabW * 0.5 + 0.024 * S + L.shelfW * 0.5, L.shelfY + 0.016 * S, 0]
    : [0, L.roofBaseY + (L.hasStripedAwning ? L.awningH + 0.04 * S : 0.042 * S), 0];
  addSocket('top_stack', animGroup, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasSideShelf) {
    const sx = L.cabW * 0.5 + 0.024 * S + L.shelfW * 0.5;
    addSocket('slot_1', animGroup, [sx, L.shelfY + 0.016 * S, 0.11 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_2', animGroup, [sx, L.shelfY + 0.016 * S, -0.11 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(bodyGroup, {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyGroup, {
    name: 'col_cart_canopy',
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