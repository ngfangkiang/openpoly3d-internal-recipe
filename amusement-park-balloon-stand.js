// Asset: amusement_park_balloon_stand | Pack: holiday | OpenPoly3D V1.0 Recipe
// Amusement Park Balloon Stand — festive carnival push-cart with scalloped striped awning,
// backlit marquee bulbs, side helium tank with brass gauge, and floating balloon bouquet.

export const meta = {
  id: 'amusement_park_balloon_stand',
  name: 'Amusement Park Balloon Stand',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vendor_kiosk', 'ambient_light', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'balloon', 'stand', 'cart', 'festive', 'holiday', 'vendor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Customer-facing front service zone in front of the balloon stand counter',
    slot_1: 'Countertop left display spot for extra prizes, plushies, or cash props',
    slot_2: 'Countertop right display spot near the service bell for small items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'pastel_fairytale', 'sunset_boardwalk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.65,
      step: 0.05
    },
    balloonCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 5,
      max: 13,
      step: 2
    },
    hasSideHeliumTank: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Stand',
      values: { colorway: 'classic_carnival', accentColor: '', standWidth: 1.28, balloonCount: 9, hasSideHeliumTank: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fairytale Cart',
      values: { colorway: 'pastel_fairytale', accentColor: '', standWidth: 1.00, balloonCount: 5, hasSideHeliumTank: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boardwalk Kiosk',
      values: { colorway: 'sunset_boardwalk', accentColor: '', standWidth: 1.65, balloonCount: 13, hasSideHeliumTank: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Night Fair',
      values: { colorway: 'classic_carnival', accentColor: '#FF9E2C', standWidth: 1.35, balloonCount: 11, hasSideHeliumTank: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Pastel Booth',
      values: { colorway: 'pastel_fairytale', accentColor: '#00E5FF', standWidth: 1.45, balloonCount: 7, hasSideHeliumTank: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carnival_popcorn_cart',
    'festive_ticket_booth',
    'theme_park_trash_bin',
    'wooden_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'pastel_fairytale', 'sunset_boardwalk'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 1.00, 1.65, 1.28);
  const balloonCount = clampInt(options.balloonCount, 5, 13, 9);
  const hasSideHeliumTank = options.hasSideHeliumTank !== undefined ? Boolean(options.hasSideHeliumTank) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, balloonCount, hasSideHeliumTank, nightMode, scale: scaleVal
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
      wood: '#9C5E36', trim: '#FFF5E1', awningA: '#D6384B', awningB: '#FFF7E8',
      brass: '#D8A648', iron: '#3A414C', tank: '#2E8B9E',
      balA: '#E83B52', balB: '#2E86DE', balC: '#FFD147', balD: '#3BB273',
      glow: '#FFAE38'
    },
    pastel_fairytale: {
      wood: '#C98F6B', trim: '#FFF9F0', awningA: '#F075A0', awningB: '#F2FBFF',
      brass: '#E2B85B', iron: '#4A4E61', tank: '#6EC1D4',
      balA: '#FF85B3', balB: '#74C7F5', balC: '#FFE066', balD: '#8BE0B0',
      glow: '#FFE08A'
    },
    sunset_boardwalk: {
      wood: '#7E4A2A', trim: '#FCECD2', awningA: '#E5633A', awningB: '#FFF4DC',
      brass: '#DFA340', iron: '#363942', tank: '#3F72AF',
      balA: '#FF5E5B', balB: '#FFBE0B', balC: '#3A86FF', balD: '#9B5DE5',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = standWidth * S;
  const cartD = 0.68 * S;
  const cartH = 0.66 * S;
  const cartFloorY = 0.30 * S;
  const counterThick = 0.056 * S;
  const counterY = cartFloorY + cartH;
  const counterTopY = counterY + counterThick;
  const counterW = cartW + 0.14 * S;
  const counterD = cartD + 0.14 * S;
  const rWheel = 0.19 * S;
  const wheelW = 0.054 * S;
  const wheelZ = -0.12 * S;
  const rPost = 0.024 * S;
  const canopyEaveY = 2.06 * S;
  const canopyArchH = 0.32 * S;
  const canopyW = cartW + 0.24 * S;
  const canopyD = cartD + 0.28 * S;
  const rTank = 0.102 * S;
  const tankH = 0.68 * S;
  const hitchX = cartW * 0.48;
  const hitchY = canopyEaveY + 0.02 * S;
  const hitchZ = 0.12 * S;

  const L = strictLayout({
    S, cartW, cartD, cartH, cartFloorY, counterThick, counterY, counterTopY,
    counterW, counterD, rWheel, wheelW, wheelZ, rPost,
    canopyEaveY, canopyArchH, canopyW, canopyD, rTank, tankH,
    hitchX, hitchY, hitchZ, balloonCount, hasSideHeliumTank
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04
  });
  const matAwningA = makeMat('mat_awning_primary', 'cloth_accent', {
    color: pal.awningA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_awning_stripe', 'cloth_accent', {
    color: pal.awningB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTank = makeMat('mat_helium_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.78
  });
  const matString = makeMat('mat_balloon_string', 'cloth_accent', {
    color: '#F4EDE2', roughness: 0.86, metalness: 0.0
  });
  const matBalA = makeMat('mat_balloon_a', 'primary_surface', {
    color: pal.balA, roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  const matBalB = makeMat('mat_balloon_b', 'primary_surface', {
    color: pal.balB, roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  const matBalC = makeMat('mat_balloon_c', 'primary_surface', {
    color: pal.balC, roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  const matBalD = makeMat('mat_balloon_d', 'primary_surface', {
    color: pal.balD, roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: '#FFF9E8', roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_stand_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF3D1';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFD147';
    for (const sx of [54, w - 54]) {
      ctx2d.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? 18 : 8;
        const px = sx + Math.cos(ang) * rad;
        const py = h * 0.5 + Math.sin(ang) * rad;
        if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALLOONS', w * 0.5, h * 0.52, w - 156);
  }, {
    width: 512, height: 160, roughness: 0.34, metalness: 0.12,
    dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  const matPriceDecal = makeCanvasDecal('mat_price_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8E7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6384B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D6384B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FUN PARK', w * 0.5, 48, w - 40);
    ctx2d.fillStyle = '#2B2D42';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('1 BALLOON  $2', w * 0.5, 102, w - 40);
    ctx2d.fillText('3 BUNDLE   $5', w * 0.5, 146, w - 40);
  }, { width: 256, height: 192, roughness: 0.52, metalness: 0.02 });

  const matGaugeDecal = makeCanvasDecal('mat_helium_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFFDF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3BB273';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.85, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D6384B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.85, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#22262E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D8A648';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.10, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.awningA);
    if (matByName.mat_awning_stripe) matByName.mat_awning_stripe.color.set(p.awningB);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_helium_tank) matByName.mat_helium_tank.color.set(p.tank);
    if (matByName.mat_balloon_a) matByName.mat_balloon_a.color.set(p.balA);
    if (matByName.mat_balloon_b) matByName.mat_balloon_b.color.set(p.balB);
    if (matByName.mat_balloon_c) matByName.mat_balloon_c.color.set(p.balC);
    if (matByName.mat_balloon_d) matByName.mat_balloon_d.color.set(p.balD);
    if (matByName.mat_marquee_bulb) {
      setDayEmissive(matByName.mat_marquee_bulb, gHex, 0.16);
      setNightEmissive(matByName.mat_marquee_bulb, gHex, 1.55);
    }
    if (matByName.mat_stand_sign_decal) {
      setDayEmissive(matByName.mat_stand_sign_decal, '#FFE8B0', 0.04);
      setNightEmissive(matByName.mat_stand_sign_decal, gHex, 0.42);
    }
  });

  // 1. Undercarriage: Axle, 2 Spoked Carnival Wheels & 4 Floor-Resting Support Legs
  const baseColNodes = [];
  const chassisFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.06 * S, 0.055 * S, L.cartD - 0.06 * S, 0.012 * S, 1, 2.5));
  const chassisFrame = markNamedPart(makeMesh('cart_chassis_frame', chassisFrameGeo, matIron));
  chassisFrame.position.set(0, L.cartFloorY - 0.015 * S, 0);
  animGroup.add(chassisFrame);
  baseColNodes.push(chassisFrame);
  chassisFrameGeo.dispose();

  const axleBar = makeStrutBetween(
    'cart_wheel_axle',
    [-(L.cartW * 0.5 + 0.065 * S), L.rWheel, L.wheelZ],
    [L.cartW * 0.5 + 0.065 * S, L.rWheel, L.wheelZ],
    0.018 * S, matIron, { radialSeg: 8, parent: animGroup }
  );
  baseColNodes.push(axleBar);

  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.42],
    [L.rWheel * 0.72, -L.wheelW * 0.42],
    [L.rWheel * 0.88, -L.wheelW * 0.50],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.88, L.wheelW * 0.50],
    [L.rWheel * 0.72, L.wheelW * 0.42],
    [0, L.wheelW * 0.42]
  ], 18, null, 38);
  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel * 0.82, 0.014 * S, 8, 18);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.036 * S], [0.042 * S, -0.036 * S], [0.046 * S, 0.016 * S], [0.026 * S, 0.038 * S], [0, 0.042 * S]
  ], 12);

  for (const [wSide, sx] of [['l', 1], ['r', -1]]) {
    const wx = sx * (L.cartW * 0.5 + 0.052 * S);
    const tire = markNamedPart(makeMesh(`cart_wheel_${wSide}`, tireGeo, matIron));
    tire.rotation.z = Math.PI * 0.5;
    tire.position.set(wx, L.rWheel, L.wheelZ);
    animGroup.add(tire);
    baseColNodes.push(tire);

    const rim = makeMesh(`cart_wheel_rim_${wSide}`, wheelRimGeo, matBrass);
    rim.rotation.y = Math.PI * 0.5;
    rim.position.set(wx + sx * 0.018 * S, L.rWheel, L.wheelZ);
    animGroup.add(rim);

    const hub = makeMesh(`cart_wheel_hub_${wSide}`, wheelHubGeo, matBrass);
    hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hub.position.set(wx + sx * 0.014 * S, L.rWheel, L.wheelZ);
    animGroup.add(hub);

    for (let sp = 0; sp < 8; sp++) {
      const ang = (sp / 8) * Math.PI * 2;
      const sy = L.rWheel + Math.sin(ang) * (L.rWheel * 0.80);
      const sz = L.wheelZ + Math.cos(ang) * (L.rWheel * 0.80);
      makeStrutBetween(
        `cart_spoke_${wSide}_${sp}`,
        [wx + sx * 0.016 * S, L.rWheel, L.wheelZ],
        [wx + sx * 0.016 * S, sy, sz],
        0.007 * S, matBrass, { radialSeg: 6, embed: 0.006 * S, parent: animGroup }
      );
    }

    makeStrutBetween(
      `cart_axle_bracket_${wSide}`,
      [sx * (L.cartW * 0.42), L.rWheel, L.wheelZ],
      [sx * (L.cartW * 0.42), L.cartFloorY + 0.01 * S, L.wheelZ],
      0.018 * S, matIron, { radialSeg: 6, parent: animGroup }
    );
  }
  tireGeo.dispose(); wheelRimGeo.dispose(); wheelHubGeo.dispose();

  const legGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.028 * S], [0.022 * S, 0.055 * S],
    [0.028 * S, L.cartFloorY * 0.52], [0.022 * S, L.cartFloorY + 0.02 * S], [0, L.cartFloorY + 0.02 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.035 * S, 0], [0.036 * S, 0.036 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [sx, tagX] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, tagZ] of [[-1, 'b'], [1, 'f']]) {
      const lx = sx * (L.cartW * 0.38);
      const lz = sz * (L.cartD * 0.36);
      const leg = makeMesh(`cart_leg_${tagX}_${tagZ}`, legGeo, matWood);
      leg.position.set(lx, 0, lz);
      animGroup.add(leg);
      const ferrule = makeMesh(`cart_leg_foot_${tagX}_${tagZ}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      animGroup.add(ferrule);
    }
  }
  legGeo.dispose(); ferruleGeo.dispose();

  // 2. Cart Cabinet Body, Front Wainscoting, Back Vendor Cubby & Countertop
  const bodyGeo = makeRoundedBox(L.cartW, L.cartH, L.cartD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.035
  });
  const bodyMesh = markNamedPart(makeMesh('cart_cabinet_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.cartFloorY + L.cartH * 0.5, 0);
  animGroup.add(bodyMesh);
  baseColNodes.push(bodyMesh);
  bodyGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.038 * S, 0.058 * S, L.cartD + 0.038 * S, 0.012 * S, 1, 2.6));
  const plinthTrim = makeMesh('cart_base_molding', plinthTrimGeo, matTrim);
  plinthTrim.position.set(0, L.cartFloorY + 0.028 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const panelCount = standWidth >= 1.38 ? 3 : 2;
  const frontPanelW = (L.cartW - 0.18 * S - (panelCount - 1) * 0.05 * S) / panelCount;
  const frontPanelH = L.cartH - 0.18 * S;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, 0.034 * S, 0.034 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const frontPanelZ = L.cartD * 0.5 + 0.014 * S;
  for (let i = 0; i < panelCount; i++) {
    const px = -((panelCount - 1) * 0.5) * (frontPanelW + 0.05 * S) + i * (frontPanelW + 0.05 * S);
    const panel = makeMesh(`cart_front_panel_${i + 1}`, frontPanelGeo, matTrim);
    panel.position.set(px, L.cartFloorY + L.cartH * 0.5 + 0.01 * S, frontPanelZ);
    animGroup.add(panel);
  }
  frontPanelGeo.dispose();

  const cornerPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cartH - 0.02 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`cart_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPilasterGeo, matTrim);
      pil.position.set(sx * (L.cartW * 0.5 - 0.004 * S), L.cartFloorY + L.cartH * 0.5, sz * (L.cartD * 0.5 - 0.004 * S));
      animGroup.add(pil);

      const riv = makeMesh(`cart_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.cartW * 0.5 + 0.018 * S), L.counterY - 0.055 * S, sz * (L.cartD * 0.5 + 0.018 * S));
      animGroup.add(riv);
    }
  }
  cornerPilasterGeo.dispose(); rivetGeo.dispose();

  // Back-3/4 Vendor Cubby, Cash Box & Supply Bin
  const backCubbyW = L.cartW * 0.68;
  const backCubbyH = L.cartH * 0.68;
  const backCubbyGeo = makeRecessedPanel(backCubbyW, backCubbyH, 0.095 * S, 0.042 * S, 0.072 * S, 0.010 * S, { face: '-z' });
  const backCubby = markNamedPart(makeMesh('vendor_back_cubby', backCubbyGeo, matTrim));
  backCubby.position.set(0, L.cartFloorY + L.cartH * 0.52, -(L.cartD * 0.5 + 0.034 * S));
  animGroup.add(backCubby);
  backCubbyGeo.dispose();

  const cashBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.10 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const cashBox = makeMesh('vendor_cash_box', cashBoxGeo, matIron);
  cashBox.position.set(-backCubbyW * 0.22, L.cartFloorY + L.cartH * 0.28, -(L.cartD * 0.5 + 0.026 * S));
  animGroup.add(cashBox);
  cashBoxGeo.dispose();

  const cashLockGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const cashLock = makeMesh('vendor_cash_lock', cashLockGeo, matBrass);
  cashLock.position.set(-backCubbyW * 0.22, L.cartFloorY + L.cartH * 0.30, -(L.cartD * 0.5 + 0.098 * S));
  animGroup.add(cashLock);
  cashLockGeo.dispose();

  const supplyBoxGeo = makeRoundedBox(0.24 * S, 0.13 * S, 0.13 * S, 0.014 * S, 1, 2.5);
  const supplyBox = makeMesh('vendor_supply_box', supplyBoxGeo, matAwningA);
  supplyBox.position.set(backCubbyW * 0.20, L.cartFloorY + L.cartH * 0.30, -(L.cartD * 0.5 + 0.024 * S));
  supplyBox.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(supplyBox);
  supplyBoxGeo.dispose();

  // Push Handle on -X (Right) Side
  const handleX = -(L.cartW * 0.5 + 0.13 * S);
  const handleY = L.counterY - 0.04 * S;
  for (const [hz, tag] of [[-0.18 * S, 'b'], [0.18 * S, 'f']]) {
    makeStrutBetween(
      `cart_push_arm_${tag}`,
      [-(L.cartW * 0.48), handleY - 0.06 * S, hz],
      [handleX, handleY, hz],
      0.014 * S, matIron, { radialSeg: 8, parent: animGroup }
    );
  }
  const pushGrip = markNamedPart(makeStrutBetween(
    'cart_push_handle',
    [handleX, handleY, -0.21 * S],
    [handleX, handleY, 0.21 * S],
    0.018 * S, matBrass, { radialSeg: 10, parent: animGroup }
  ));
  baseColNodes.push(pushGrip);

  // Countertop Slab & Tabletop Props (Service Bell + Price Menu Easel)
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.016 * S, 2, 2.3));
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matTrim));
  counterMesh.position.set(0, L.counterY + L.counterThick * 0.5, 0);
  animGroup.add(counterMesh);
  baseColNodes.push(counterMesh);
  counterGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.012 * S], [0.048 * S, 0.022 * S],
    [0.036 * S, 0.044 * S], [0.012 * S, 0.056 * S], [0.014 * S, 0.066 * S], [0, 0.068 * S]
  ], 14);
  const bellMesh = makeMesh('counter_service_bell', bellGeo, matBrass);
  bellMesh.position.set(-L.cartW * 0.26, L.counterTopY - 0.004 * S, L.cartD * 0.20);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const easelW = 0.22 * S;
  const easelH = 0.17 * S;
  const easelBoardGeo = makeRoundedBox(easelW, easelH, 0.018 * S, 0.006 * S, 1, 2.6);
  const easelBoard = markNamedPart(makeMesh('counter_price_sign', easelBoardGeo, matWood));
  easelBoard.position.set(L.cartW * 0.22, L.counterTopY + easelH * 0.46, L.cartD * 0.16);
  easelBoard.rotation.set(-0.22, -0.18, 0);
  animGroup.add(easelBoard);
  easelBoardGeo.dispose();

  makeStrutBetween(
    'counter_price_stand',
    [L.cartW * 0.22, L.counterTopY + easelH * 0.44, L.cartD * 0.14],
    [L.cartW * 0.22, L.counterTopY - 0.004 * S, L.cartD * 0.07],
    0.008 * S, matBrass, { radialSeg: 6, parent: animGroup }
  );

  mountSurfaceDecal('counter_price_decal', easelBoard, matPriceDecal, [easelW * 0.88, easelH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: easelBoard
  });

  // 3. Canopy Posts, Curved Striped Carnival Awning, Scalloped Valance, Marquee Sign & Bulbs
  const canopyColNodes = [];
  const postBaseGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.65, 0], [L.rPost * 1.50, 0.032 * S], [L.rPost * 1.25, 0.062 * S], [0, 0.068 * S]
  ], 10);
  const postTopGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.35, 0], [L.rPost * 1.55, 0.035 * S], [L.rPost * 1.35, 0.068 * S], [0, 0.070 * S]
  ], 10);

  for (const [sx, tagX] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, tagZ] of [[-1, 'b'], [1, 'f']]) {
      const px = sx * (L.cartW * 0.48);
      const pz = sz * (L.cartD * 0.46);
      const post = markNamedPart(makeStrutBetween(
        `canopy_post_${tagX}_${tagZ}`,
        [px, L.counterTopY - 0.015 * S, pz],
        [px, L.canopyEaveY + 0.04 * S, pz],
        L.rPost, matBrass, { radialSeg: 10, parent: animGroup }
      ));
      canopyColNodes.push(post);

      const collarBot = makeMesh(`canopy_post_base_${tagX}_${tagZ}`, postBaseGeo, matBrass);
      collarBot.position.set(px, L.counterTopY - 0.004 * S, pz);
      animGroup.add(collarBot);

      const collarTop = makeMesh(`canopy_post_cap_${tagX}_${tagZ}`, postTopGeo, matBrass);
      collarTop.position.set(px, L.canopyEaveY - 0.05 * S, pz);
      animGroup.add(collarTop);
    }
  }
  postBaseGeo.dispose(); postTopGeo.dispose();

  // Horizontal canopy tie-frame beams
  const frameY = L.canopyEaveY + 0.01 * S;
  for (const [sz, tagZ] of [[-1, 'b'], [1, 'f']]) {
    makeStrutBetween(
      `canopy_beam_${tagZ}`,
      [-(L.cartW * 0.48), frameY, sz * (L.cartD * 0.46)],
      [L.cartW * 0.48, frameY, sz * (L.cartD * 0.46)],
      0.018 * S, matIron, { radialSeg: 8, parent: animGroup }
    );
  }
  for (const [sx, tagX] of [[-1, 'r'], [1, 'l']]) {
    makeStrutBetween(
      `canopy_side_beam_${tagX}`,
      [sx * (L.cartW * 0.48), frameY, -(L.cartD * 0.46)],
      [sx * (L.cartW * 0.48), frameY, L.cartD * 0.46],
      0.018 * S, matIron, { radialSeg: 8, parent: animGroup }
    );
  }

  // Curved Alternating Striped Carnival Awning Panels (7 or 9 stripes along X)
  const stripeCount = standWidth >= 1.40 ? 9 : 7;
  const stripeW = L.canopyW / stripeCount;
  const halfD = L.canopyD * 0.5;
  const roofThick = 0.048 * S;
  const awningProfile = [];
  const archSteps = 8;
  for (let i = 0; i <= archSteps; i++) {
    const t = i / archSteps;
    const zPos = -halfD + t * L.canopyD;
    const archY = Math.sin(t * Math.PI) * L.canopyArchH;
    awningProfile.push([zPos, archY + roofThick]);
  }
  for (let i = archSteps; i >= 0; i--) {
    const t = i / archSteps;
    const zPos = -halfD + t * L.canopyD;
    const archY = Math.sin(t * Math.PI) * L.canopyArchH;
    awningProfile.push([zPos, archY]);
  }

  const stripeGeo = makeBeveledExtrude(awningProfile, stripeW - 0.004 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const scallopH = 0.115 * S;
  const scallopGeo = makeBeveledExtrude([
    [-stripeW * 0.48, 0],
    [stripeW * 0.48, 0],
    [stripeW * 0.48, -scallopH * 0.52],
    [stripeW * 0.30, -scallopH * 0.88],
    [0, -scallopH],
    [-stripeW * 0.30, -scallopH * 0.88],
    [-stripeW * 0.48, -scallopH * 0.52]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });

  for (let i = 0; i < stripeCount; i++) {
    const sx = -L.canopyW * 0.5 + (i + 0.5) * stripeW;
    const matStripe = i % 2 === 0 ? matAwningA : matAwningB;
    const roofSeg = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, matStripe);
    roofSeg.position.set(sx, L.canopyEaveY, 0);
    animGroup.add(roofSeg);
    canopyColNodes.push(roofSeg);

    const valF = makeMesh(`awning_valance_f_${i + 1}`, scallopGeo, matStripe);
    valF.position.set(sx, L.canopyEaveY + 0.008 * S, halfD - 0.012 * S);
    animGroup.add(valF);

    const valB = makeMesh(`awning_valance_b_${i + 1}`, scallopGeo, matStripe);
    valB.position.set(sx, L.canopyEaveY + 0.008 * S, -(halfD - 0.012 * S));
    animGroup.add(valB);
  }
  stripeGeo.dispose(); scallopGeo.dispose();

  // Top Ridge Finial Bar & Brass End Spheres (Top-Down Polish)
  const ridgeY = L.canopyEaveY + L.canopyArchH + roofThick + 0.018 * S;
  const ridgeBar = markNamedPart(makeStrutBetween(
    'awning_ridge_bar',
    [-(L.canopyW * 0.5 + 0.03 * S), ridgeY, 0],
    [L.canopyW * 0.5 + 0.03 * S, ridgeY, 0],
    0.016 * S, matBrass, { radialSeg: 8, parent: animGroup }
  ));
  canopyColNodes.push(ridgeBar);

  const finialGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const fin = makeMesh(`awning_ridge_finial_${tag}`, finialGeo, matBrass);
    fin.position.set(sx * (L.canopyW * 0.5 + 0.04 * S), ridgeY, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Front Carnival Marquee Signboard & Illuminated Valance Bulbs
  const signW = L.cartW * 0.78;
  const signH = 0.22 * S;
  const signD = 0.044 * S;
  const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.012 * S, 1, 2.6));
  const signBoard = markNamedPart(makeMesh('stand_marquee_sign', signGeo, matBrass));
  signBoard.position.set(0, L.canopyEaveY + 0.095 * S, halfD + 0.018 * S);
  animGroup.add(signBoard);
  canopyColNodes.push(signBoard);
  signGeo.dispose();

  mountSurfaceDecal('stand_marquee_decal', signBoard, matSignDecal, [signW * 0.90, signH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signBoard
  });

  const bulbGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  const bulbSocketGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.018 * S, 8);
  const frontBulbCount = 7;
  for (let b = 0; b < frontBulbCount; b++) {
    const bx = -L.canopyW * 0.44 + (b / (frontBulbCount - 1)) * (L.canopyW * 0.88);
    const by = L.canopyEaveY - 0.018 * S;
    const bz = halfD + 0.016 * S;
    const sock = makeMesh(`marquee_socket_f_${b + 1}`, bulbSocketGeo, matBrass);
    sock.position.set(bx, by + 0.016 * S, bz);
    animGroup.add(sock);
    const bulb = makeMesh(`marquee_bulb_f_${b + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(bx, by - 0.004 * S, bz);
    animGroup.add(bulb);
  }
  for (const [bIdx, bx] of [[1, -L.canopyW * 0.34], [2, 0], [3, L.canopyW * 0.34]]) {
    const by = L.canopyEaveY - 0.018 * S;
    const bz = -(halfD + 0.016 * S);
    const sock = makeMesh(`marquee_socket_b_${bIdx}`, bulbSocketGeo, matBrass);
    sock.position.set(bx, by + 0.016 * S, bz);
    animGroup.add(sock);
    const bulb = makeMesh(`marquee_bulb_b_${bIdx}`, bulbGeo, matBulb, false);
    bulb.position.set(bx, by - 0.004 * S, bz);
    animGroup.add(bulb);
  }
  bulbGeo.dispose(); bulbSocketGeo.dispose();

  // 4. Optional Side Helium Tank, Brass Regulator Gauge & Ribbon Spool Rack (+X Asymmetric Detail)
  if (L.hasSideHeliumTank) {
    const tankX = L.cartW * 0.5 + 0.135 * S;
    const tankZ = 0.21 * S;
    const tankBaseY = L.cartFloorY + 0.04 * S;

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.6));
    const cradle = makeMesh('helium_tank_cradle', cradleGeo, matIron);
    cradle.position.set(tankX, tankBaseY - 0.014 * S, tankZ);
    animGroup.add(cradle);
    baseColNodes.push(cradle);
    cradleGeo.dispose();

    makeStrutBetween(
      'helium_cradle_brace',
      [L.cartW * 0.48, L.cartFloorY + 0.01 * S, tankZ],
      [tankX + 0.04 * S, tankBaseY - 0.018 * S, tankZ],
      0.014 * S, matIron, { radialSeg: 6, parent: animGroup }
    );

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.94, 0], [L.rTank, 0.03 * S],
      [L.rTank, L.tankH * 0.78], [L.rTank * 0.86, L.tankH * 0.89],
      [L.rTank * 0.34, L.tankH * 0.96], [L.rTank * 0.34, L.tankH], [0, L.tankH]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('helium_tank_cylinder', tankGeo, matTank));
    tankMesh.position.set(tankX, tankBaseY, tankZ);
    animGroup.add(tankMesh);
    baseColNodes.push(tankMesh);
    tankGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.010 * S, 6, 16);
    for (const [sIdx, sy] of [[1, tankBaseY + L.tankH * 0.26], [2, tankBaseY + L.tankH * 0.62]]) {
      const strap = makeMesh(`helium_tank_strap_${sIdx}`, strapGeo, matIron);
      strap.rotation.x = Math.PI * 0.5;
      strap.position.set(tankX, sy, tankZ);
      animGroup.add(strap);
      makeStrutBetween(
        `helium_strap_mount_${sIdx}`,
        [L.cartW * 0.48, sy, tankZ],
        [tankX - L.rTank * 0.85, sy, tankZ],
        0.010 * S, matIron, { radialSeg: 6, parent: animGroup }
      );
    }
    strapGeo.dispose();

    const valveY = tankBaseY + L.tankH + 0.045 * S;
    const valveGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.055 * S], [0.016 * S, 0.075 * S], [0, 0.078 * S]
    ], 10);
    const valveMesh = makeMesh('helium_valve_stem', valveGeo, matBrass);
    valveMesh.position.set(tankX, tankBaseY + L.tankH - 0.008 * S, tankZ);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    const wheelKnob = makeMesh('helium_valve_wheel', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 6, 12), matIron);
    wheelKnob.rotation.x = Math.PI * 0.5;
    wheelKnob.position.set(tankX, valveY + 0.032 * S, tankZ);
    animGroup.add(wheelKnob);

    const gaugeBodyGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.022 * S, 14);
    const gaugeBody = markNamedPart(makeMesh('helium_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(tankX, valveY, tankZ + 0.046 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('helium_gauge_face', gaugeBody, matGaugeDecal, [0.062 * S, 0.062 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const hoseGeo = makeTaperedTube([
      [tankX - 0.015 * S, valveY - 0.01 * S, tankZ - 0.01 * S],
      [tankX - 0.06 * S, valveY + 0.04 * S, tankZ - 0.09 * S],
      [L.cartW * 0.5 + 0.02 * S, L.counterTopY + 0.08 * S, tankZ - 0.14 * S],
      [L.cartW * 0.48, L.counterTopY + 0.03 * S, 0.02 * S]
    ], 0.008 * S, 12, 6);
    const hoseMesh = makeMesh('helium_filler_hose', hoseGeo, matIron);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  // 5. Floating Balloon Bouquet (Zeroed Sway Pivot at Brass Hitch Ring on +X Canopy Eave)
  const hitchRing = makeMesh('balloon_hitch_ring', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 12), matBrass);
  hitchRing.rotation.y = Math.PI * 0.5;
  hitchRing.position.set(L.hitchX, L.hitchY, L.hitchZ);
  animGroup.add(hitchRing);

  const balloonPivot = markNamedPart(mountPivotAtLocal('canopy_balloon_pivot', animGroup, [L.hitchX, L.hitchY, L.hitchZ], {
    role: 'balloon_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-8, 8], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
  }));

  const balloonMats = [matBalA, matBalB, matBalC, matBalD];
  const rBalloonBase = 0.135 * S;
  const pearGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.020 * S, -0.020 * S],
    [0.010 * S, -0.004 * S],
    [rBalloonBase * 0.42, 0.032 * S],
    [rBalloonBase * 0.82, 0.095 * S],
    [rBalloonBase * 1.00, 0.165 * S],
    [rBalloonBase * 0.94, 0.235 * S],
    [rBalloonBase * 0.68, 0.292 * S],
    [rBalloonBase * 0.32, 0.322 * S],
    [0, 0.330 * S]
  ], 14);

  const starPts = [];
  const rStarOut = 0.175 * S;
  const rStarIn = 0.082 * S;
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
    const rad = i % 2 === 0 ? rStarOut : rStarIn;
    starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const starGeo = makeBeveledExtrude(starPts, 0.068 * S, 0.024 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  });

  // Hero Star Foil Balloon at Bouquet Apex
  const apexPos = [0.06 * S, 0.96 * S, -0.04 * S];
  const starBalloon = markNamedPart(makeMesh('balloon_hero_star', starGeo, matBrass));
  starBalloon.position.set(apexPos[0], apexPos[1] + rStarOut * 0.85, apexPos[2]);
  starBalloon.rotation.set(0.08, -0.26, 0.06);
  balloonPivot.add(starBalloon);

  const apexStringGeo = makeTaperedTube([
    [0, 0, 0],
    [apexPos[0] * 0.42, apexPos[1] * 0.45, apexPos[2] * 0.35 + 0.02 * S],
    [apexPos[0], apexPos[1], apexPos[2]]
  ], 0.0045 * S, 8, 5);
  balloonPivot.add(makeMesh('balloon_string_star', apexStringGeo, matString, false));
  apexStringGeo.dispose();

  // Golden-Angle Tiered Spherical Bouquet for Latex Balloons (Zero Overlap)
  const latexCount = L.balloonCount - 1;
  const goldenAngle = 2.3999632;
  for (let i = 0; i < latexCount; i++) {
    const t = latexCount > 1 ? i / (latexCount - 1) : 0.5;
    const tierY = (0.34 + t * 0.48) * S;
    const ringRadius = (0.16 + Math.sin(t * Math.PI) * 0.14) * S;
    const theta = i * goldenAngle + 0.45;
    const bx = 0.08 * S + Math.cos(theta) * ringRadius;
    const bz = -0.02 * S + Math.sin(theta) * ringRadius * 0.85;
    const scaleJitter = 0.92 + ((i * 37) % 10) * 0.018;

    const bMesh = makeMesh(`balloon_latex_${i + 1}`, pearGeo, balloonMats[i % balloonMats.length]);
    bMesh.position.set(bx, tierY, bz);
    bMesh.scale.setScalar(scaleJitter);
    bMesh.rotation.set(Math.sin(theta) * 0.16, theta * 0.3, -Math.cos(theta) * 0.18);
    balloonPivot.add(bMesh);

    const midX = bx * 0.48 + Math.cos(theta) * 0.025 * S;
    const midY = tierY * 0.50;
    const midZ = bz * 0.48 + Math.sin(theta) * 0.025 * S;
    const strGeo = makeTaperedTube([
      [0, 0, 0],
      [midX, midY, midZ],
      [bx, tierY - 0.012 * S, bz]
    ], 0.004 * S, 8, 5);
    balloonPivot.add(makeMesh(`balloon_string_${i + 1}`, strGeo, matString, false));
    strGeo.dispose();
  }
  pearGeo.dispose(); starGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.cartD * 0.5 + 0.35 * S], [0, 0, 0], {
    accepts: ['character_driver', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.cartW * 0.06, L.counterTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.cartW * 0.34, L.counterTopY, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseColNodes, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyColNodes, {
    name: 'col_stand_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(balloonPivot, {
    name: 'col_balloon_bouquet',
    type: 'sphere',
    parentNode: balloonPivot,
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