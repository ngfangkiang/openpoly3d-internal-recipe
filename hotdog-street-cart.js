// Asset: hotdog_street_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Stylized Vinyl Street Cart

export const meta = {
  id: 'hotdog_street_cart',
  name: 'Hotdog Street Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'retail_kiosk',
    'openable_container',
    'openable_drawer',
    'surface_placement',
    'customizable_colorway'
  ],
  sceneTags: ['street_food', 'hotdog', 'cart', 'retail', 'kiosk', 'city', 'umbrella', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Stainless prep counter surface for serving trays, orders, or cash register',
    interior_socket: 'Inside recessed hotdog steamer well for food props or steam VFX',
    top_stack: 'Top of closed steamer lid for resting tongs or wrapped orders',
    slot_1: 'Vendor rear prep ledge for extra napkins or condiment bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_nyc',
      options: ['classic_nyc', 'sunny_mustard', 'midnight_diner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 1.10,
      max: 1.50,
      step: 0.10
    },
    hasUmbrella: {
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
      label: 'Classic NYC Corner Cart',
      values: { colorway: 'classic_nyc', accentColor: '', cartWidth: 1.30, hasUmbrella: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Cart',
      values: { colorway: 'sunny_mustard', accentColor: '', cartWidth: 1.10, hasUmbrella: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Rush-Hour Cart',
      values: { colorway: 'classic_nyc', accentColor: '', cartWidth: 1.50, hasUmbrella: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Neon Diner Cart',
      values: { colorway: 'midnight_diner', accentColor: '#FF9E2C', cartWidth: 1.30, hasUmbrella: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Air Mustard Stand',
      values: { colorway: 'sunny_mustard', accentColor: '#00E5FF', cartWidth: 1.40, hasUmbrella: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_hotdog_tray',
    'street_patio_bistro_table',
    'retro_soda_vending_machine',
    'sidewalk_chalkboard_menu'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_nyc', 'sunny_mustard', 'midnight_diner'], 'classic_nyc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.10, 1.50, 1.30);
  const hasUmbrella = options.hasUmbrella !== undefined ? Boolean(options.hasUmbrella) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, cartWidth, hasUmbrella, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_nyc: {
      body: '#C93B4B', stripeA: '#C93B4B', stripeB: '#FFF6E5',
      steel: '#C4D0DC', brass: '#D4A24C', iron: '#343B46',
      wood: '#9C6B3F', rim: '#F2C14E', glow: '#FF9E2C'
    },
    sunny_mustard: {
      body: '#E8A828', stripeA: '#2F6FD6', stripeB: '#FFF6E5',
      steel: '#CBD6E2', brass: '#D9A74A', iron: '#3A414A',
      wood: '#8B5A32', rim: '#C93B4B', glow: '#FFF0A8'
    },
    midnight_diner: {
      body: '#255B6E', stripeA: '#1F7A8C', stripeB: '#FFF6E5',
      steel: '#B8C4D0', brass: '#E0AC48', iron: '#282E38',
      wood: '#6E4726', rim: '#FF9E2C', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_nyc;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cartW = cartWidth * S;
  const cartD = 0.72 * S;
  const counterY = 0.82 * S;
  const topThick = 0.048 * S;
  const bodyBotY = 0.24 * S;
  const bodyH = counterY - topThick - bodyBotY;
  const rWheel = 0.24 * S;
  const rCaster = 0.068 * S;
  const wheelX = -cartW * 0.26;
  const casterX = cartW * 0.36;
  const wellW = Math.min(0.56 * S, cartW * 0.44);
  const wellD = 0.40 * S;
  const wellH = 0.095 * S;
  const wellX = -cartW * 0.17;
  const wellZ = 0.02 * S;
  const wellTopY = counterY + wellH * 0.62;
  const lidH = 0.032 * S;
  const lidArchH = 0.068 * S;
  const drawerW = Math.min(0.46 * S, cartW * 0.38);
  const drawerH = 0.15 * S;
  const drawerD = 0.38 * S;
  const drawerStroke = 0.26 * S;
  const poleX = cartW * 0.37;
  const poleZ = -cartD * 0.30;
  const poleTopY = 2.08 * S;
  const rCanopy = Math.max(0.86 * S, cartW * 0.66);

  const L = strictLayout({
    S, cartW, cartD, counterY, topThick, bodyBotY, bodyH,
    rWheel, rCaster, wheelX, casterX,
    wellW, wellD, wellH, wellX, wellZ, wellTopY, lidH, lidArchH,
    drawerW, drawerH, drawerD, drawerStroke,
    poleX, poleZ, poleTopY, rCanopy,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.12, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.22
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRim = makeMat('mat_cart_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.68
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_z'
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matCanopyA = makeMat('mat_cart_canopy_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_cart_canopy_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#9EE0F8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matSausage = makeMat('mat_cart_sausage', 'organic_skin', {
    color: '#B84A2E', roughness: 0.34, metalness: 0.04
  });
  const matBun = makeMat('mat_cart_bun', 'secondary_trim', {
    color: '#E5B469', roughness: 0.82, metalness: 0.02
  });
  const matKetchup = makeMat('mat_cart_ketchup', 'secondary_trim', {
    color: '#D63238', roughness: 0.44, metalness: 0.04
  });
  const matMustard = makeMat('mat_cart_mustard', 'secondary_trim', {
    color: '#F2BE24', roughness: 0.44, metalness: 0.04
  });
  const matRelish = makeMat('mat_cart_relish', 'secondary_trim', {
    color: '#4CA344', roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = '900 78px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT DOGS', w * 0.5, h * 0.40, w - 76);

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = '700 32px sans-serif';
    ctx2d.fillText('FRESH GRILLED  •  $3', w * 0.5, h * 0.72, w - 84);
  }, {
    width: 512, height: 256, roughness: 0.30, metalness: 0.05, transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_cart_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#343B46';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#343B46';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.48, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.20, metalness: 0.10, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_nyc;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.rim);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_canopy_a) matByName.mat_cart_canopy_a.color.set(p.stripeA);
    if (matByName.mat_cart_canopy_b) matByName.mat_cart_canopy_b.color.set(p.stripeB);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.50);
    }
    if (matByName.mat_cart_sign_decal) {
      setDayEmissive(matByName.mat_cart_sign_decal, '#FFF6E5', 0.04);
      setNightEmissive(matByName.mat_cart_sign_decal, gHex, 0.85);
    }
  });

  // 1. Main Cart Cabinet & Steel Underframe
  const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.06 * S, 0.048 * S, L.cartD - 0.06 * S, 0.010 * S, 2, 2.5));
  const frameMesh = markNamedPart(makeMesh('cart_underframe', frameGeo, matIron));
  frameMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const bodyGeo = makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.028 * S, { segments: 2, smoothness: L.smoothness, taper: 1.02 });
  const bodyMesh = markNamedPart(makeMesh('cart_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bodyH + 0.012 * S, 0.046 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`cart_corner_guard_${tag}`, cornerGeo, matSteel);
      corner.position.set(sx * (L.cartW * 0.5 - 0.010 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [0.22, 0.78].entries()) {
        const riv = makeMesh(`cart_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cartW * 0.5 + 0.008 * S), L.bodyBotY + L.bodyH * ry, sz * (L.cartD * 0.5 + 0.008 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Horizontal decorative stainless beltline trim on front & sides
  const beltFront = makeMesh('cart_belt_trim_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.05 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matBrass);
  beltFront.position.set(0, L.bodyBotY + L.bodyH * 0.16, L.cartD * 0.5 + 0.008 * S);
  animGroup.add(beltFront);

  // Front Hero Lightbox Sign Plaque (+Z) mounted proud of cabinet
  const signW = Math.min(0.84 * S, L.cartW * 0.68);
  const signH = L.bodyH * 0.56;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.036 * S, 0.012 * S, 2, 2.5));
  const signFrame = markNamedPart(makeMesh('cart_front_sign_frame', signFrameGeo, matBrass));
  mountOnBounds(signFrame, bodyMesh, '+z', 0.008 * S, [0, 0.03 * S, 0], animGroup);
  signFrameGeo.dispose();

  mountSurfaceDecal('cart_front_sign_face', signFrame, matSignDecal, [signW - 0.044 * S, signH - 0.044 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Stainless Countertop & Rear Backsplash Lip
  const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.056 * S, L.topThick, L.cartD + 0.048 * S, 0.016 * S, 2, 2.4));
  const topMesh = markNamedPart(makeMesh('cart_countertop', topGeo, matSteel));
  topMesh.position.set(0, L.counterY - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  // 2. Spoked Street Wheels (-X) & Swivel Casters (+X)
  const axleY = L.rWheel;
  const wheelHalfZ = L.cartD * 0.5 + 0.052 * S;
  makeStrutBetween('cart_main_axle', [L.wheelX, axleY, -wheelHalfZ], [L.wheelX, axleY, wheelHalfZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.01 * S });
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(`cart_axle_hanger_${zTag}`, [L.wheelX, L.bodyBotY, sz * (L.cartD * 0.5 - 0.08 * S)], [L.wheelX, axleY, sz * (L.cartD * 0.5 - 0.04 * S)], 0.020 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const wheelGrp = makeGroup(`cart_wheel_${zTag}`);
    wheelGrp.position.set(L.wheelX, axleY, sz * wheelHalfZ);
    animGroup.add(wheelGrp);

    const tireMesh = markNamedPart(makeMesh(`cart_tire_${zTag}`, new THREE.TorusGeometry(L.rWheel - 0.028 * S, 0.028 * S, 10, 22), matRubber));
    const rimMesh = makeMesh(`cart_rim_${zTag}`, new THREE.TorusGeometry(L.rWheel - 0.052 * S, 0.015 * S, 8, 22), matRim);
    const hubGeo = makeLatheProfile([[0, -0.028 * S], [0.040 * S, -0.024 * S], [0.042 * S, 0.020 * S], [0.022 * S, 0.032 * S], [0, 0.034 * S]], 12);
    const hubMesh = makeMesh(`cart_hub_${zTag}`, hubGeo, matBrass);
    hubMesh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    wheelGrp.add(tireMesh, rimMesh, hubMesh);
    hubGeo.dispose();

    const spokeCount = 8;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sx2 = Math.cos(ang) * (L.rWheel - 0.054 * S);
      const sy2 = Math.sin(ang) * (L.rWheel - 0.054 * S);
      makeStrutBetween(`cart_spoke_${zTag}_${si}`, [0, 0, 0], [sx2, sy2, 0], 0.0075 * S, matSteel, { parent: wheelGrp, embed: 0.008 * S });
    }
  }

  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const cz = sz * (L.cartD * 0.5 - 0.11 * S);
    makeStrutBetween(`cart_caster_leg_${zTag}`, [L.casterX, L.bodyBotY, cz], [L.casterX, L.rCaster + 0.026 * S, cz], 0.022 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const fork = makeMesh(`cart_caster_fork_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.058 * S, 0.008 * S, 1, 2.5)), matSteel);
    fork.position.set(L.casterX, L.rCaster + 0.020 * S, cz);
    const cWheel = makeMesh(`cart_caster_wheel_${zTag}`, new THREE.TorusGeometry(L.rCaster - 0.018 * S, 0.018 * S, 8, 16), matRubber);
    cWheel.position.set(L.casterX, L.rCaster, cz);
    const cHub = makeMesh(`cart_caster_hub_${zTag}`, new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.044 * S, 10), matBrass);
    cHub.rotation.x = Math.PI * 0.5;
    cHub.position.set(L.casterX, L.rCaster, cz);
    animGroup.add(fork, cWheel, cHub);
  }

  // Tubular Push Handle on +X end
  const handleX = L.cartW * 0.5 + 0.14 * S;
  const handleY = L.counterY - 0.02 * S;
  const handleSpanZ = L.cartD * 0.34;
  makeStrutBetween('cart_handle_bar', [handleX, handleY, -handleSpanZ], [handleX, handleY, handleSpanZ], 0.016 * S, matWood, { parent: animGroup, embed: 0.012 * S });
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(`cart_handle_arm_${zTag}`, [L.cartW * 0.5 - 0.02 * S, L.counterY - 0.08 * S, sz * handleSpanZ], [handleX, handleY, sz * handleSpanZ], 0.013 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
  }

  // Side Beverage Cooler Canister on -X end (macro asymmetry)
  const coolerR = 0.115 * S;
  const coolerH = 0.28 * S;
  const coolerX = -L.cartW * 0.5 - coolerR - 0.018 * S;
  const coolerY = L.bodyBotY + L.bodyH * 0.52;
  const coolerShelf = makeMesh('cart_side_cooler_shelf', bakeConvexEdgeHighlight(makeRoundedBox(coolerR * 2.1, 0.022 * S, coolerR * 2.2, 0.006 * S, 1, 2.5)), matIron);
  coolerShelf.position.set(coolerX + 0.02 * S, coolerY - coolerH * 0.5, 0);
  const coolerGeo = makeLatheProfile([[0, 0], [coolerR, 0], [coolerR * 1.03, coolerH * 0.84], [coolerR * 0.96, coolerH], [0, coolerH]], 16);
  const coolerMesh = markNamedPart(makeMesh('cart_side_beverage_cooler', coolerGeo, matBody));
  coolerMesh.position.set(coolerX, coolerY - coolerH * 0.5 + 0.010 * S, 0);
  const coolerLidGeo = makeLatheProfile([[0, 0], [coolerR * 1.04, 0], [coolerR * 1.0, 0.032 * S], [0.03 * S, 0.048 * S], [0, 0.048 * S]], 16);
  const coolerLid = makeMesh('cart_side_cooler_lid', coolerLidGeo, matCanopyB);
  coolerLid.position.set(coolerX, coolerY + coolerH * 0.5 + 0.008 * S, 0);
  const coolerTap = makeMesh('cart_side_cooler_tap', makeRoundedBox(0.028 * S, 0.038 * S, 0.045 * S, 0.006 * S, 1, 2.5), matBrass);
  coolerTap.position.set(coolerX, coolerY - coolerH * 0.34, coolerR + 0.018 * S);
  animGroup.add(coolerShelf, coolerMesh, coolerLid, coolerTap);
  coolerGeo.dispose();
  coolerLidGeo.dispose();

  // 3. Recessed Hotdog Steamer Well, Roller Sausages & Hinged Lid (lid_pivot)
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.028 * S, L.wellH * 0.78, 0.008 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('cart_steamer_well', wellGeo, matSteel));
  wellMesh.position.set(L.wellX, L.counterY + L.wellH * 0.12, L.wellZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Interior rollers, plump hotdogs, and buns
  const rollerY = L.counterY + 0.012 * S;
  const rSausage = 0.020 * S;
  const sausageLen = 0.16 * S;
  const sausageGeo = makeLatheProfile([
    [0, -sausageLen * 0.5], [rSausage * 0.85, -sausageLen * 0.42], [rSausage, -sausageLen * 0.25],
    [rSausage, sausageLen * 0.25], [rSausage * 0.85, sausageLen * 0.42], [0, sausageLen * 0.5]
  ], 12);
  for (let ri = 0; ri < 4; ri++) {
    const rz = L.wellZ - L.wellD * 0.32 + ri * (L.wellD * 0.21);
    makeStrutBetween(`cart_grill_roller_${ri}`, [L.wellX - L.wellW * 0.42, rollerY, rz], [L.wellX + L.wellW * 0.08, rollerY, rz], 0.007 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
    if (ri < 3) {
      const dog = makeMesh(`cart_hotdog_sausage_${ri}`, sausageGeo, matSausage);
      dog.rotation.z = Math.PI * 0.5;
      dog.rotation.y = (rand() - 0.5) * 0.08;
      dog.position.set(L.wellX - L.wellW * 0.17 + (rand() - 0.5) * 0.02 * S, rollerY + rSausage + 0.004 * S, rz + L.wellD * 0.105);
      animGroup.add(dog);
    }
  }
  sausageGeo.dispose();

  const bunGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.15 * S, 0.018 * S, 2, 2.2);
  for (let bi = 0; bi < 2; bi++) {
    const bun = makeMesh(`cart_steamer_bun_${bi}`, bunGeo, matBun);
    bun.position.set(L.wellX + L.wellW * 0.26, rollerY + 0.022 * S, L.wellZ + (bi === 0 ? -0.085 * S : 0.085 * S));
    bun.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(bun);
  }
  bunGeo.dispose();

  // Warmer indicator LED on steamer front rim
  const warmerLed = makeMesh('cart_warmer_indicator', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
  warmerLed.position.set(L.wellX + L.wellW * 0.40, L.counterY + L.wellH * 0.34, L.wellZ + L.wellD * 0.5 + 0.006 * S);
  animGroup.add(warmerLed);

  // Hinged Hollow Steamer Lid (Zeroed Rest Pose + Full-Arc Clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, L.wellTopY, L.wellZ - L.wellD * 0.5], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.wellW + 0.012 * S, L.wellW, L.lidH, L.wellD + 0.012 * S, L.wellD, L.lidArchH, {
    hollow: true, wallThickness: 0.016 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_steamer_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidH * 0.5, L.wellD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidHandle = makeMesh('cart_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.5)), matBrass);
  lidHandle.position.set(0, L.lidH + 0.016 * S, L.wellD + 0.014 * S);
  lidOffset.add(lidHandle);

  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cart_lid_hinge_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 8), matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.wellW * 0.32, 0, 0);
    lidOffset.add(knuckle);
  }

  // 4. Curved Sneeze Guard & Condiment Caddy (+X counter side)
  const guardW = L.wellW + 0.06 * S;
  const guardH = 0.24 * S;
  const guardZ = L.cartD * 0.5 - 0.04 * S;
  for (const sx of [-1, 1]) {
    const gx = L.wellX + sx * (guardW * 0.46);
    makeStrutBetween(`cart_guard_post_${sx > 0 ? 'l' : 'r'}`, [gx, L.counterY - 0.01 * S, guardZ], [gx, L.counterY + guardH, guardZ - 0.03 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
  }
  const guardGlass = markNamedPart(makeMesh('cart_sneeze_guard_glass', makeRoundedBox(guardW, guardH * 0.88, 0.012 * S, 0.004 * S, 1, 2.6), matGlass, false));
  guardGlass.position.set(L.wellX, L.counterY + guardH * 0.54, guardZ - 0.016 * S);
  guardGlass.rotation.x = -0.12;
  animGroup.add(guardGlass);

  // Condiment Caddy + 3 Squeeze Bottles (Ketchup, Mustard, Relish)
  const caddyX = L.cartW * 0.26;
  const caddyZ = 0.08 * S;
  const caddyMesh = markNamedPart(makeMesh('cart_condiment_caddy', makeRecessedPanel(0.28 * S, 0.055 * S, 0.16 * S, 0.014 * S, 0.042 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
  caddyMesh.position.set(caddyX, L.counterY + 0.025 * S, caddyZ);
  animGroup.add(caddyMesh);

  const rBottle = 0.028 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle * 1.04, 0.115 * S], [rBottle * 0.62, 0.135 * S],
    [rBottle * 0.55, 0.148 * S], [rBottle * 0.16, 0.195 * S], [0, 0.198 * S]
  ], 12);
  const bottles = [
    ['ketchup', -0.078 * S, matKetchup],
    ['mustard', 0, matMustard],
    ['relish', 0.078 * S, matRelish]
  ];
  for (const [bName, bxOff, bMat] of bottles) {
    const bMesh = makeMesh(`cart_bottle_${bName}`, bottleGeo, bMat);
    bMesh.position.set(caddyX + bxOff, L.counterY + 0.012 * S, caddyZ);
    bMesh.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
    animGroup.add(bMesh);
  }
  bottleGeo.dispose();

  // Cutting Board & Napkin Dispenser on +X prep zone
  const boardMesh = makeMesh('cart_prep_board', makeRoundedBox(0.24 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.5), matWood);
  boardMesh.position.set(caddyX - 0.02 * S, L.counterY + 0.009 * S, -0.14 * S);
  boardMesh.rotation.y = 0.06;
  const napkinBox = makeMesh('cart_napkin_dispenser', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.095 * S, 0.010 * S, 2, 2.5)), matSteel);
  napkinBox.position.set(L.cartW * 0.40, L.counterY + 0.065 * S, 0.18 * S);
  animGroup.add(boardMesh, napkinBox);

  // 5. Vendor Rear Face (-Z): Prismatic Cash Drawer + Propane Louver Bay + Gauge
  const drawerX = L.cartW * 0.18;
  const drawerY = L.bodyBotY + L.bodyH * 0.68;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, -L.cartD * 0.5 + 0.02 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh('cart_cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matSteel));
  drawerBox.position.set(0, 0, L.drawerD * 0.5 - 0.01 * S);
  const drawerFace = makeMesh('cart_cash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matSteel);
  drawerFace.position.set(0, 0, -0.010 * S);
  const drawerPull = makeMesh('cart_cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
  drawerPull.position.set(0, 0, -0.028 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);

  // Rear Propane Service Louver Panel & Circular Pressure Gauge (-Z left side)
  const louverW = L.cartW * 0.34;
  const louverH = L.bodyH * 0.54;
  const louverX = -L.cartW * 0.24;
  const louverY = L.bodyBotY + L.bodyH * 0.46;
  const louverBay = markNamedPart(makeMesh('cart_rear_propane_bay', makeRecessedPanel(louverW, louverH, 0.032 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matIron));
  louverBay.position.set(louverX, louverY, -L.cartD * 0.5 - 0.004 * S);
  animGroup.add(louverBay);

  for (let li = 0; li < 4; li++) {
    const ly = louverY - louverH * 0.28 + li * (louverH * 0.18);
    const slat = makeMesh(`cart_rear_louver_${li}`, makeRoundedBox(louverW - 0.068 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matSteel);
    slat.position.set(louverX, ly, -L.cartD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.32;
    animGroup.add(slat);
  }

  const gaugeBodyGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.024 * S], [0, 0.026 * S]], 16);
  const gaugeMesh = makeMesh('cart_propane_gauge', gaugeBodyGeo, matBrass);
  gaugeMesh.rotation.x = -Math.PI * 0.5;
  gaugeMesh.position.set(louverX + louverW * 0.32, L.bodyBotY + L.bodyH * 0.84, -L.cartD * 0.5);
  animGroup.add(gaugeMesh);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('cart_propane_gauge_face', gaugeMesh, matGaugeDecal, [0.072 * S, 0.072 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Optional Striped Street Umbrella & Hanging Warm Lantern (hasUmbrella)
  if (hasUmbrella) {
    const clampMesh = makeMesh('cart_umbrella_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.14 * S, 0.072 * S, 0.012 * S, 1, 2.5)), matBrass);
    clampMesh.position.set(L.poleX, L.counterY - 0.05 * S, L.poleZ);
    animGroup.add(clampMesh);

    const poleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, L.poleTopY - L.counterY + 0.18 * S], [0, L.poleTopY - L.counterY + 0.18 * S]], 12);
    const poleMesh = markNamedPart(makeMesh('cart_umbrella_pole', poleGeo, matWood));
    poleMesh.position.set(L.poleX, L.counterY - 0.12 * S, L.poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const canopyCenterX = L.poleX - 0.18 * S;
    const canopyCenterZ = L.poleZ + 0.16 * S;
    const canopyApexY = L.poleTopY + 0.04 * S;
    makeStrutBetween('cart_umbrella_cantilever', [L.poleX, L.poleTopY - 0.10 * S, L.poleZ], [canopyCenterX, canopyApexY - 0.06 * S, canopyCenterZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

    const canopyGrp = markNamedPart(makeGroup('cart_umbrella_canopy'));
    canopyGrp.position.set(canopyCenterX, canopyApexY, canopyCenterZ);
    animGroup.add(canopyGrp);

    const panels = 8;
    const panelAng = (Math.PI * 2) / panels;
    const panelOuterW = 2 * L.rCanopy * Math.sin(panelAng * 0.5) * 1.02;
    const panelGeo = makeBeveledExtrude([
      [-0.024 * S, 0], [0.024 * S, 0],
      [panelOuterW * 0.5, -L.rCanopy * 0.94],
      [-panelOuterW * 0.5, -L.rCanopy * 0.94]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelOuterW * 0.96, 0.12 * S, 0.014 * S, 0.006 * S, 1, 2.4));

    for (let pi = 0; pi < panels; pi++) {
      const a = pi * panelAng;
      const pMat = pi % 2 === 0 ? matCanopyA : matCanopyB;
      const segGrp = makeGroup(`cart_canopy_panel_${pi}`);
      segGrp.rotation.y = a;
      canopyGrp.add(segGrp);

      const gore = makeMesh(`cart_canopy_gore_${pi}`, panelGeo, pMat);
      gore.rotation.x = -1.24;
      gore.position.set(0, 0, 0);
      segGrp.add(gore);

      const skirt = makeMesh(`cart_canopy_skirt_${pi}`, skirtGeo, pMat);
      skirt.position.set(0, -L.rCanopy * 0.30 - 0.055 * S, L.rCanopy * 0.89);
      segGrp.add(skirt);

      makeStrutBetween(`cart_canopy_rib_${pi}`, [0, -0.08 * S, 0], [0, -L.rCanopy * 0.30, L.rCanopy * 0.88], 0.007 * S, matBrass, { parent: segGrp, embed: 0.008 * S });
    }
    panelGeo.dispose();
    skirtGeo.dispose();

    const finialGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.030 * S, 0.04 * S], [0.036 * S, 0.075 * S], [0, 0.105 * S]], 12);
    const finial = makeMesh('cart_umbrella_finial', finialGeo, matBrass);
    finial.position.set(0, 0.010 * S, 0);
    canopyGrp.add(finial);
    finialGeo.dispose();

    // Under-Canopy Hanging Street Lantern
    const lanX = 0.06 * S;
    const lanZ = 0.14 * S;
    makeStrutBetween('cart_lantern_stem', [lanX, -0.06 * S, lanZ], [lanX, -0.26 * S, lanZ], 0.007 * S, matBrass, { parent: canopyGrp, embed: 0.008 * S });
    const lanCapGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.032 * S, 0.048 * S], [0, 0.055 * S]], 12);
    const lanCap = makeMesh('cart_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, -0.28 * S, lanZ);
    const lanBulb = makeMesh('cart_lantern_bulb', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    lanBulb.position.set(lanX, -0.32 * S, lanZ);
    canopyGrp.add(lanCap, lanBulb);
    lanCapGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('tabletop_center', animGroup, [L.cartW * 0.20, L.counterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.wellX, L.counterY + 0.025 * S, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOff, [0, 0, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([bodyMesh, topMesh, frameMesh], {
    name: 'col_cart_body',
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