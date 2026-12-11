// Asset: tumble_clothes_dryer | Pack: interior | OpenPoly3D V1.0 Recipe
// Front-load tumble clothes dryer with articulated porthole door, hollow tumbling drum, slide-out condenser drawer, rotary dial, OLED display & optional laundry basket.

export const meta = {
  id: 'tumble_clothes_dryer',
  name: 'Tumble Clothes Dryer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['laundry', 'dryer', 'appliance', 'interior', 'home', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Flat top worktop surface for stacking laundry baskets, detergent bottles, or a matching appliance',
    interior_socket: 'Inside the stainless steel tumbling drum for placing clothes bundles or pickup props',
    exhaust_port: 'Rear circular exhaust vent collar for attaching flexible dryer ducting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_white',
      options: ['nordic_white', 'graphite_steel', 'sage_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dryerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.56,
      max: 0.72,
      step: 0.02
    },
    hasLaundryBasket: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic White Dryer',
      values: { colorway: 'nordic_white', accentColor: '', dryerWidth: 0.62, hasLaundryBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apartment Dryer',
      values: { colorway: 'nordic_white', accentColor: '', dryerWidth: 0.56, hasLaundryBasket: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Graphite Open Drum',
      values: { colorway: 'graphite_steel', accentColor: '', dryerWidth: 0.72, hasLaundryBasket: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cycle Running',
      values: { colorway: 'graphite_steel', accentColor: '#00E5FF', dryerWidth: 0.64, hasLaundryBasket: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Sage Bare Top',
      values: { colorway: 'sage_retro', accentColor: '#FF9E2C', dryerWidth: 0.68, hasLaundryBasket: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'front_load_washing_machine',
    'folding_ironing_board',
    'woven_laundry_hamper',
    'utility_sink_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_white', 'graphite_steel', 'sage_retro'], 'nordic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dryerWidth = clamp(options.dryerWidth, 0.56, 0.72, 0.62);
  const hasLaundryBasket = options.hasLaundryBasket !== undefined ? Boolean(options.hasLaundryBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, dryerWidth, hasLaundryBasket, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    nordic_white: {
      body: '#EEF2F6', fascia: '#DCE3EC', trim: '#2E343E', chrome: '#C6D1DC',
      back: '#8B95A3', glass: '#8FD3F4', basket: '#C79B68', towelA: '#6FA8DC',
      towelB: '#F4E3C1', led: '#00E5FF'
    },
    graphite_steel: {
      body: '#3C434F', fascia: '#292E37', trim: '#1E222A', chrome: '#B8C4D0',
      back: '#646D7A', glass: '#76B9E0', basket: '#A97C50', towelA: '#D96B52',
      towelB: '#E9DFCE', led: '#00E5FF'
    },
    sage_retro: {
      body: '#88A793', fascia: '#F2EAD9', trim: '#383E42', chrome: '#D6D9DE',
      back: '#7D8785', glass: '#9ED8E8', basket: '#C69760', towelA: '#E8A87C',
      towelB: '#FFF6E5', led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = dryerWidth * S;
  const bodyH = 0.85 * S;
  const bodyD = 0.62 * S;
  const footH = 0.032 * S;
  const topLidH = 0.036 * S;
  const fasciaH = 0.145 * S;
  const cabinetH = bodyH - footH - topLidH - fasciaH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const drumY = footH + cabinetH * 0.52;
  const rDrum = Math.min(bodyW * 0.35, cabinetH * 0.37);
  const rDoorOuter = rDrum + 0.056 * S;
  const rDoorInner = rDrum - 0.012 * S;
  const drumDepth = bodyD * 0.64;
  const fasciaY = footH + cabinetH + fasciaH * 0.5;
  const drawerW = bodyW * 0.28;
  const drawerH = fasciaH * 0.72;
  const drawerD = bodyD * 0.48;
  const drawerStroke = 0.20 * S;
  const rDial = 0.038 * S;
  const rVent = 0.068 * S;
  const rFoot = 0.028 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, topLidH, fasciaH, cabinetH,
    frontZ, rearZ, drumY, rDrum, rDoorOuter, rDoorInner, drumDepth,
    fasciaY, drawerW, drawerH, drawerD, drawerStroke, rDial, rVent, rFoot,
    hasLaundryBasket
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_dryer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, clearcoat: 0.22, clearcoatRoughness: 0.35
  });
  const matFascia = makeMat('mat_dryer_fascia', 'primary_surface', {
    color: pal.fascia, roughness: 0.36, metalness: 0.12
  });
  const matTrim = makeMat('mat_dryer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_dryer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBack = makeMat('mat_dryer_back', 'metal_hardware', {
    color: pal.back, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_dryer_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBasket = makeMat('mat_dryer_basket', 'wood_natural', {
    color: pal.basket, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matTowelA = makeMat('mat_dryer_towel_a', 'cloth_accent', {
    color: pal.towelA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowelB = makeMat('mat_dryer_towel_b', 'cloth_accent', {
    color: pal.towelB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_dryer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_dryer_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3448';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 96px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0:45', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#9EC6E0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('COTTON • ECO DRY', w * 0.5, h * 0.78, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.25,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  const matDialRing = makeCanvasDecal('mat_dryer_dial_ring', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4554';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.strokeStyle = i === 0 ? ledHex : '#5E6B7B';
      ctx2d.lineWidth = i === 0 ? 10 : 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
  }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.15 });

  const matRatingPlate = makeCanvasDecal('mat_dryer_rating_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D5DCE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333C48';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL TD-850 HEAT PUMP', 18, 36, w - 36);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('230V ~ 50Hz  850W  IPX4', 18, 68, w - 36);
    ctx2d.fillText('CAPACITY: 8.5 KG DRY', 18, 96, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_dryer_body) matByName.mat_dryer_body.color.set(p.body);
    if (matByName.mat_dryer_fascia) matByName.mat_dryer_fascia.color.set(p.fascia);
    if (matByName.mat_dryer_trim) matByName.mat_dryer_trim.color.set(p.trim);
    if (matByName.mat_dryer_chrome) matByName.mat_dryer_chrome.color.set(p.chrome);
    if (matByName.mat_dryer_back) matByName.mat_dryer_back.color.set(p.back);
    if (matByName.mat_dryer_glass) matByName.mat_dryer_glass.color.set(p.glass);
    if (matByName.mat_dryer_basket) matByName.mat_dryer_basket.color.set(p.basket);
    if (matByName.mat_dryer_towel_a) matByName.mat_dryer_towel_a.color.set(p.towelA);
    if (matByName.mat_dryer_towel_b) matByName.mat_dryer_towel_b.color.set(p.towelB);
    if (matByName.mat_dryer_led) {
      matByName.mat_dryer_led.color.set(lHex);
      setDayEmissive(matByName.mat_dryer_led, lHex, 0.30);
      setNightEmissive(matByName.mat_dryer_led, lHex, 1.55);
    }
    if (matByName.mat_dryer_display) {
      setDayEmissive(matByName.mat_dryer_display, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_dryer_display, '#FFFFFF', 1.10);
    }
  });

  // 1. Primary Cabinet Shell (Recessed Front Bay for True Hollow Drum Cavity)
  const cabinetGeo = makeRecessedPanel(L.bodyW, L.cabinetH, L.bodyD, 0.048 * S, L.bodyD * 0.72, 0.016 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('dryer_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.footH + L.cabinetH * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Front circular drum bezel shroud (frames the hollow cavity without Z-fighting)
  const shroudOuter = [
    [-L.bodyW * 0.48, -L.cabinetH * 0.48],
    [L.bodyW * 0.48, -L.cabinetH * 0.48],
    [L.bodyW * 0.48, L.cabinetH * 0.48],
    [-L.bodyW * 0.48, L.cabinetH * 0.48]
  ];
  const drumHolePts = [];
  const holeSeg = 24;
  const holeCenterY = L.drumY - (L.footH + L.cabinetH * 0.5);
  for (let i = 0; i < holeSeg; i++) {
    const a = -(i / holeSeg) * Math.PI * 2;
    drumHolePts.push([Math.cos(a) * L.rDrum, holeCenterY + Math.sin(a) * L.rDrum]);
  }
  const shroudGeo = makeBeveledExtrude(shroudOuter, 0.022 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [drumHolePts]
  });
  const shroudMesh = markNamedPart(makeMesh('dryer_front_shroud', shroudGeo, matBody));
  shroudMesh.position.set(0, L.footH + L.cabinetH * 0.5, L.frontZ - 0.004 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Rubber door boot gasket & lint filter lip around drum mouth
  const gasketMesh = makeMesh('dryer_rubber_gasket', new THREE.TorusGeometry(L.rDrum + 0.004 * S, 0.016 * S, 10, 24), matTrim);
  gasketMesh.position.set(0, L.drumY, L.frontZ + 0.004 * S);
  animGroup.add(gasketMesh);

  const lintFilter = makeMesh('dryer_lint_filter', makeRoundedBox(0.11 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5), matTrim);
  lintFilter.position.set(0, L.drumY - L.rDrum + 0.012 * S, L.frontZ - 0.018 * S);
  animGroup.add(lintFilter);

  // Lower kickplate / heat-exchanger service flap
  const kickplate = makeMesh('dryer_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matFascia);
  kickplate.position.set(0, L.footH + 0.046 * S, L.frontZ + 0.008 * S);
  animGroup.add(kickplate);

  // Side vibration-damping stamped ribs (proud >= 0.008 * S to prevent Z-fighting)
  const sideRibGeo = makeRoundedBox(0.012 * S, L.cabinetH * 0.72, L.bodyD * 0.68, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`dryer_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matBody);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.footH + L.cabinetH * 0.5, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 4 Leveling feet + metallic collars
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.65, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.84, 0], [L.rFoot * 0.84, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.068 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.068 * S);
      const foot = makeMesh(`dryer_foot_${tag}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`dryer_foot_collar_${tag}`, collarGeo, matChrome);
      collar.position.set(fx, L.footH * 0.55, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  collarGeo.dispose();

  // 2. Hollow Stainless Steel Tumbling Drum (Rotary Pivot)
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.frontZ - 0.014 * S], {
    role: 'drum_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: nightMode ? 28 : 0, spinAxis: 'z' }
  }));
  const rDrumOuter = L.rDrum + 0.016 * S;
  const rDrumInner = L.rDrum - 0.008 * S;
  const drumWallT = 0.018 * S;
  const drumGeo = makeLatheProfile([
    [0, -L.drumDepth],
    [rDrumOuter, -L.drumDepth],
    [rDrumOuter, -0.004 * S],
    [rDrumInner, -0.004 * S],
    [rDrumInner, -L.drumDepth + drumWallT],
    [0, -L.drumDepth + drumWallT]
  ], 24);
  const drumMesh = markNamedPart(makeMesh('dryer_drum_shell', drumGeo, matChrome));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumPivot.add(drumMesh);
  drumGeo.dispose();

  const drumHub = makeMesh('dryer_drum_rear_hub', makeLatheProfile([
    [0, 0], [rDrumInner * 0.42, 0], [rDrumInner * 0.36, 0.022 * S], [0, 0.024 * S]
  ], 16), matBack);
  drumHub.rotation.x = Math.PI * 0.5;
  drumHub.position.set(0, 0, -L.drumDepth + drumWallT + 0.002 * S);
  drumPivot.add(drumHub);

  // 3 Interior Tumbling Paddles (120 deg intervals)
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, L.drumDepth * 0.78, 0.010 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const rPad = rDrumInner - 0.016 * S;
    const paddle = makeMesh(`dryer_drum_paddle_${i + 1}`, paddleGeo, matChrome);
    paddle.position.set(Math.cos(ang) * rPad, Math.sin(ang) * rPad, -L.drumDepth * 0.48);
    paddle.rotation.z = ang + Math.PI * 0.5;
    drumPivot.add(paddle);
  }
  paddleGeo.dispose();

  // 3. Articulated Front Porthole Door (Hinged on -X Viewer-Left, Swings Outward via -Y)
  const doorHingeX = -L.rDoorOuter - 0.006 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.drumY, L.frontZ + 0.016 * S], {
    role: 'front_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-115, 0] }, defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });
  const doorCenterX = -doorHingeX;

  // Hinge knuckle bridging cabinet to door frame
  const hingeKnuckle = makeMesh('dryer_door_hinge', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.088 * S, 0.034 * S, 0.008 * S, 1, 2.5)), matChrome);
  hingeKnuckle.position.set(0.008 * S, 0, -0.004 * S);
  doorOffset.add(hingeKnuckle);

  // Outer sculpted chrome porthole bezel ring
  const ringSeg = 28;
  const ringOuterPts = [];
  const ringInnerPts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    ringOuterPts.push([Math.cos(a) * L.rDoorOuter, Math.sin(a) * L.rDoorOuter]);
    ringInnerPts.push([Math.cos(-a) * L.rDoorInner, Math.sin(-a) * L.rDoorInner]);
  }
  const doorRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringOuterPts, 0.036 * S, 0.010 * S, {
    axis: 'z', bevelSegments: 2, holes: [ringInnerPts]
  }));
  const doorRing = markNamedPart(makeMesh('dryer_door_ring', doorRingGeo, matChrome));
  doorRing.position.set(doorCenterX, 0, 0.016 * S);
  doorOffset.add(doorRing);
  doorRingGeo.dispose();

  // Dark inner backing trim ring
  const doorInnerTrim = makeMesh('dryer_door_inner_trim', new THREE.TorusGeometry(L.rDoorInner + 0.006 * S, 0.014 * S, 8, 24), matTrim);
  doorInnerTrim.position.set(doorCenterX, 0, 0.002 * S);
  doorOffset.add(doorInnerTrim);

  // Transparent porthole glass dome (FrontSide, depthWrite: false)
  const glassDomeGeo = makeLatheProfile([
    [L.rDoorInner + 0.004 * S, 0],
    [L.rDoorInner * 0.78, 0.024 * S],
    [L.rDoorInner * 0.40, 0.034 * S],
    [0, 0.038 * S]
  ], 24);
  const glassDome = markNamedPart(makeMesh('dryer_door_glass', glassDomeGeo, matGlass, false));
  glassDome.rotation.x = Math.PI * 0.5;
  glassDome.position.set(doorCenterX, 0, 0.006 * S);
  doorOffset.add(glassDome);
  glassDomeGeo.dispose();

  // Ergonomic scoop handle on +X side & inner catch latch
  const doorHandle = makeMesh('dryer_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.115 * S, 0.028 * S, 0.010 * S, 2, 2.4)), matTrim);
  doorHandle.position.set(doorCenterX + L.rDoorOuter - 0.014 * S, 0, 0.036 * S);
  const doorLatch = makeMesh('dryer_door_latch', makeRoundedBox(0.018 * S, 0.032 * S, 0.026 * S, 0.004 * S, 1, 2.6), matChrome);
  doorLatch.position.set(doorCenterX + L.rDoorOuter - 0.022 * S, 0, -0.012 * S);
  doorOffset.add(doorHandle, doorLatch);

  // 4. Upper Control Fascia, Slide-Out Condenser Drawer, Rotary Dial & OLED Display
  const fasciaGeo = makeRoundedBox(L.bodyW, L.fasciaH, L.bodyD, 0.016 * S, 2, smooth);
  const fasciaMesh = markNamedPart(makeMesh('dryer_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.fasciaY, 0);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Top Worktop Lid
  const topLidGeo = makeRoundedBox(L.bodyW + 0.008 * S, L.topLidH, L.bodyD + 0.012 * S, 0.014 * S, 2, smooth);
  const topLidMesh = markNamedPart(makeMesh('dryer_top_lid', topLidGeo, matBody));
  topLidMesh.position.set(0, L.bodyH - L.topLidH * 0.5, 0.002 * S);
  animGroup.add(topLidMesh);
  topLidGeo.dispose();

  // Slide-out Condenser Water Tank Drawer (Upper-Left, -X)
  const drawerX = -L.bodyW * 0.31;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_condenser_pivot', animGroup, [drawerX, L.fasciaY, L.frontZ], {
    role: 'condenser_drawer', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.65
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.65] });
  const drawerBox = makeMesh('dryer_condenser_tank', makeRecessedPanel(L.drawerW * 0.86, L.drawerH * 0.82, L.drawerD, 0.012 * S, L.drawerH * 0.65, 0.004 * S, { upAxis: '+y' }), matBack);
  drawerBox.position.set(0, -0.004 * S, -L.drawerD * 0.5 - 0.004 * S);
  const drawerFace = markNamedPart(makeMesh('dryer_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.022 * S, 0.008 * S, 2, 2.5)), matBody));
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('dryer_drawer_pull', makeRoundedBox(L.drawerW * 0.52, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
  drawerPull.position.set(0, -L.drawerH * 0.22, 0.019 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);

  // Center Rotary Program Dial
  const dialBase = makeMesh('dryer_dial_base', makeLatheProfile([
    [0, 0], [L.rDial * 1.38, 0], [L.rDial * 1.38, 0.010 * S], [0, 0.010 * S]
  ], 20), matFascia);
  dialBase.rotation.x = Math.PI * 0.5;
  dialBase.position.set(0, L.fasciaY, L.frontZ + 0.002 * S);
  animGroup.add(dialBase);

  mountSurfaceDecal('dryer_dial_ring_decal', dialBase, matDialRing, [L.rDial * 2.45, L.rDial * 2.45], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, L.fasciaY, L.frontZ + 0.014 * S], {
    role: 'program_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const dialKnob = makeMesh('dryer_dial_knob', makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.026 * S], [L.rDial * 0.88, 0.032 * S], [0, 0.032 * S]
  ], 20), matChrome);
  dialKnob.rotation.x = Math.PI * 0.5;
  const dialDot = makeMesh('dryer_dial_indicator', makeRoundedBox(0.008 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false);
  dialDot.position.set(0, L.rDial * 0.55, 0.032 * S);
  dialPivot.add(dialKnob, dialDot);

  // Right Recessed OLED Digital Display & Tactile Buttons
  const dispX = L.bodyW * 0.28;
  const dispW = L.bodyW * 0.32;
  const dispH = L.fasciaH * 0.52;
  const dispBezel = markNamedPart(makeMesh('dryer_display_bezel', makeRecessedPanel(dispW, dispH, 0.020 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matTrim));
  dispBezel.position.set(dispX, L.fasciaY + 0.014 * S, L.frontZ + 0.008 * S);
  animGroup.add(dispBezel);

  const dispScreen = makeMesh('dryer_display_screen', makeRoundedBox(dispW - 0.022 * S, dispH - 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.6), matTrim);
  dispScreen.position.set(dispX, L.fasciaY + 0.014 * S, L.frontZ + 0.012 * S);
  animGroup.add(dispScreen);

  mountSurfaceDecal('dryer_oled_decal', dispScreen, matDisplay, [dispW - 0.026 * S, dispH - 0.026 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const bx = dispX + (i - 1) * 0.044 * S;
    const btn = makeMesh(`dryer_btn_${i + 1}`, btnGeo, i === 2 ? matLed : matChrome, i !== 2);
    btn.position.set(bx, L.fasciaY - 0.038 * S, L.frontZ + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 5. Back 3/4 Detail: Recessed Galvanized Panel, Exhaust Vent Collar, Louvers, Rating Plate & Power Cord
  const rearPanel = markNamedPart(makeMesh('dryer_rear_panel', makeRecessedPanel(L.bodyW * 0.86, L.cabinetH * 0.84, 0.022 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }), matBack));
  rearPanel.position.set(0, L.footH + L.cabinetH * 0.5, L.rearZ - 0.006 * S);
  animGroup.add(rearPanel);

  mountSurfaceDecal('dryer_rating_plate_decal', rearPanel, matRatingPlate, [0.15 * S, 0.075 * S], {
    face: '-z', offsetUV: [-L.bodyW * 0.22, L.cabinetH * 0.26], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ventX = L.bodyW * 0.20;
  const ventY = L.footH + 0.14 * S;
  const ventGeo = makeLatheProfile([
    [0, 0], [L.rVent + 0.014 * S, 0], [L.rVent + 0.014 * S, 0.012 * S],
    [L.rVent, 0.014 * S], [L.rVent, 0.046 * S], [L.rVent * 0.84, 0.046 * S],
    [L.rVent * 0.84, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const ventCollar = markNamedPart(makeMesh('dryer_exhaust_vent', ventGeo, matBack));
  ventCollar.rotation.x = -Math.PI * 0.5;
  ventCollar.position.set(ventX, ventY, L.rearZ - 0.012 * S);
  animGroup.add(ventCollar);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.rVent * 1.45, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`dryer_vent_louver_${i + 1}`, louverGeo, matTrim);
    lv.position.set(ventX, ventY + (i - 1.5) * 0.024 * S, L.rearZ - 0.036 * S);
    lv.rotation.x = 0.35;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const cordPts = [
    [-L.bodyW * 0.26, L.footH + L.cabinetH * 0.68, L.rearZ - 0.008 * S],
    [-L.bodyW * 0.28, L.footH + L.cabinetH * 0.42, L.rearZ - 0.036 * S],
    [-L.bodyW * 0.18, L.footH + L.cabinetH * 0.24, L.rearZ - 0.044 * S],
    [-L.bodyW * 0.24, L.footH + 0.08 * S, L.rearZ - 0.026 * S]
  ];
  const cordMesh = makeMesh('dryer_power_cord', makeTaperedTube(cordPts, 0.008 * S, 14, 8), matTrim);
  animGroup.add(cordMesh);

  // 6. Optional Structure: Woven Laundry Basket + Folded Towels on Top Worktop
  if (L.hasLaundryBasket) {
    const bW = L.bodyW * 0.66;
    const bH = 0.17 * S;
    const bD = L.bodyD * 0.58;
    const bx = -0.02 * S;
    const bz = -0.02 * S;
    const basketGeo = makeRecessedPanel(bW, bH, bD, 0.022 * S, bH * 0.78, 0.014 * S, { upAxis: '+y' });
    const basketMesh = markNamedPart(makeMesh('dryer_laundry_basket', basketGeo, matBasket));
    basketMesh.position.set(bx, L.bodyH + bH * 0.5 - 0.004 * S, bz);
    basketMesh.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const towelSpecs = [
      { name: 'dryer_towel_bottom', w: bW * 0.78, h: 0.048 * S, d: bD * 0.72, y: L.bodyH + 0.056 * S, mat: matTowelA, ry: 0.04 },
      { name: 'dryer_towel_mid', w: bW * 0.74, h: 0.046 * S, d: bD * 0.68, y: L.bodyH + 0.104 * S, mat: matTowelB, ry: -0.05 },
      { name: 'dryer_towel_top', w: bW * 0.68, h: 0.044 * S, d: bD * 0.64, y: L.bodyH + 0.150 * S, mat: matTowelA, ry: 0.07 }
    ];
    for (const ts of towelSpecs) {
      const tMesh = makeMesh(ts.name, makeRoundedBox(ts.w, ts.h, ts.d, 0.016 * S, 2, 2.2), ts.mat);
      tMesh.position.set(bx, ts.y, bz);
      tMesh.rotation.set((rand() - 0.5) * 0.04, ts.ry, (rand() - 0.5) * 0.04);
      animGroup.add(tMesh);
    }
  }

  // 7. Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.drumY, -0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('exhaust_port', animGroup, [ventX, ventY, L.rearZ - 0.058 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([cabinetMesh, fasciaMesh, topLidMesh], {
    name: 'col_dryer_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_dryer_door',
    type: 'box',
    parentNode: doorOffset,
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