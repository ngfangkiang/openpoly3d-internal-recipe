// Asset: kitchen_measuring_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted tapered borosilicate measuring cup with pour spout, C-handle, dual-unit decals, opaque liquid meniscus, and toggleable vented lid & clip-on scoop.

export const meta = {
  id: 'kitchen_measuring_cup',
  name: 'Kitchen Measuring Cup',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'measuring_cup', 'baking', 'culinary', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary hand pickup and placement anchor at the center of the measuring cup',
    interior_socket: 'Inside cup cavity for pouring liquids, ingredients, or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pyrex',
      options: ['classic_pyrex', 'matcha_studio', 'midnight_barista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.20,
      max: 0.88,
      step: 0.08
    },
    hasLidAndSpoon: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Baker Pitcher',
      values: { colorway: 'classic_pyrex', accentColor: '', cupHeight: 0.34, fillRatio: 0.68, hasLidAndSpoon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Espresso Shot Cup',
      values: { colorway: 'midnight_barista', accentColor: '', cupHeight: 0.26, fillRatio: 0.28, hasLidAndSpoon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Matcha Pitcher',
      values: { colorway: 'matcha_studio', accentColor: '', cupHeight: 0.44, fillRatio: 0.84, hasLidAndSpoon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Night-Glow Pitcher',
      values: { colorway: 'midnight_barista', accentColor: '#00E5FF', cupHeight: 0.36, fillRatio: 0.72, hasLidAndSpoon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Batter Jug',
      values: { colorway: 'classic_pyrex', accentColor: '#FF9E2C', cupHeight: 0.32, fillRatio: 0.56, hasLidAndSpoon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_mixing_bowl',
    'stainless_balloon_whisk',
    'ceramic_flour_canister',
    'digital_kitchen_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pyrex', 'matcha_studio', 'midnight_barista'], 'classic_pyrex');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.26, 0.44, 0.34);
  const fillRatio = clamp(options.fillRatio, 0.20, 0.88, 0.68);
  const hasLidAndSpoon = options.hasLidAndSpoon !== undefined ? Boolean(options.hasLidAndSpoon) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, fillRatio, hasLidAndSpoon, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_pyrex:    { glass: '#DCEFF7', grip: '#C93B4B', metal: '#B8C4D0', liquid: '#F2B83B', lid: '#FFF6E5', scaleInk: '#D6333F', led: '#FF9E2C' },
    matcha_studio:    { glass: '#D8F2E4', grip: '#3B8C5A', metal: '#D4A24C', liquid: '#7BC462', lid: '#EEF5FB', scaleInk: '#2E6F40', led: '#3FB950' },
    midnight_barista: { glass: '#C6D4E1', grip: '#3A414A', metal: '#9AA7B6', liquid: '#A64B2A', lid: '#525964', scaleInk: '#FFF6E5', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pyrex;
  const ledHex = resolveHex(accentColor, pal.led);

  const cupH = cupHeight * S;
  const baseRingH = 0.022 * S;
  const cupBotY = 0.010 * S;
  const cupTopY = cupBotY + cupH;
  const rBot = 0.096 * S;
  const rTop = 0.126 * S;
  const wallThick = 0.011 * S;
  const baseGlassThick = 0.015 * S;
  const liqBotY = cupBotY + baseGlassThick + 0.005 * S;
  const liqTopY = liqBotY + (cupTopY - liqBotY - 0.036 * S) * fillRatio;
  const handleTopY = cupBotY + cupH * 0.80;
  const handleBotY = cupBotY + cupH * 0.24;
  const handleOutX = -(rTop + 0.072 * S);

  const L = strictLayout({
    S, cupH, baseRingH, cupBotY, cupTopY,
    rBot, rTop, wallThick, baseGlassThick,
    liqBotY, liqTopY, handleTopY, handleBotY, handleOutX,
    hasLidAndSpoon
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.cupBotY) / L.cupH));
    return L.rBot + (L.rTop - L.rBot) * u;
  };
  const evalInnerR = (y) => evalOuterR(y) - L.wallThick;

  const matGlass = makeMat('mat_cup_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matGrip = makeMat('mat_cup_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cup_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiquid = makeMat('mat_cup_liquid', 'organic_skin', {
    color: pal.liquid, roughness: 0.14, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.12
  });
  const matLid = makeMat('mat_cup_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.44, metalness: 0.04
  });
  const matLed = makeMat('mat_cup_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pyrex;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cup_glass) matByName.mat_cup_glass.color.set(p.glass);
    if (matByName.mat_cup_grip) matByName.mat_cup_grip.color.set(p.grip);
    if (matByName.mat_cup_metal) matByName.mat_cup_metal.color.set(p.metal);
    if (matByName.mat_cup_liquid) matByName.mat_cup_liquid.color.set(p.liquid);
    if (matByName.mat_cup_lid) matByName.mat_cup_lid.color.set(p.lid);
    if (matByName.mat_cup_led) {
      matByName.mat_cup_led.color.set(gHex);
      setDayEmissive(matByName.mat_cup_led, gHex, 0.12);
      setNightEmissive(matByName.mat_cup_led, gHex, 1.45);
    }
  });

  // 1. Primary Tapered Borosilicate Glass Body (Watertight Double-Walled Lathe)
  const glassGeo = makeLatheProfile([
    [0, L.cupBotY],
    [L.rBot - 0.008 * S, L.cupBotY],
    [L.rBot, L.cupBotY + 0.010 * S],
    [L.rTop, L.cupTopY - 0.010 * S],
    [L.rTop + 0.006 * S, L.cupTopY - 0.002 * S],
    [L.rTop + 0.002 * S, L.cupTopY + 0.005 * S],
    [L.rTop - L.wallThick * 0.55, L.cupTopY + 0.005 * S],
    [L.rTop - L.wallThick, L.cupTopY - 0.006 * S],
    [L.rBot - L.wallThick, L.cupBotY + L.baseGlassThick + 0.004 * S],
    [L.rBot - L.wallThick - 0.008 * S, L.cupBotY + L.baseGlassThick],
    [0, L.cupBotY + L.baseGlassThick]
  ], 24);
  const cupMesh = markNamedPart(makeMesh('cup_outer_glass', glassGeo, matGlass, false));
  animGroup.add(cupMesh);
  glassGeo.dispose();

  // 2. Sculpted Front-Left (+X) Pouring Spout Beak
  const spoutPts = [
    [L.rTop - 0.012 * S, L.cupTopY - 0.022 * S, 0],
    [L.rTop + 0.014 * S, L.cupTopY - 0.006 * S, 0],
    [L.rTop + 0.036 * S, L.cupTopY + 0.006 * S, 0]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.026 * S, 0.020 * S, 0.009 * S], 10, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  });
  const spoutMesh = markNamedPart(makeMesh('cup_pour_spout', spoutGeo, matGlass, false));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutRimPts = [
    [L.rTop - 0.004 * S, L.cupTopY - 0.002 * S, -0.024 * S],
    [L.rTop + 0.035 * S, L.cupTopY + 0.007 * S, 0],
    [L.rTop - 0.004 * S, L.cupTopY - 0.002 * S, 0.024 * S]
  ];
  const spoutRimGeo = makeTaperedTube(spoutRimPts, [0.005 * S, 0.006 * S, 0.005 * S], 12, 8);
  animGroup.add(makeMesh('cup_spout_lip', spoutRimGeo, matMetal));
  spoutRimGeo.dispose();

  // 3. Non-Slip Matte Silicone Base Ring, Foot Pads & Brushed Metal Heel Collar
  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBot + 0.005 * S, 0],
    [L.rBot + 0.009 * S, 0.006 * S],
    [L.rBot + 0.008 * S, L.baseRingH],
    [L.rBot - 0.004 * S, L.baseRingH + 0.003 * S],
    [L.rBot - 0.004 * S, L.cupBotY + 0.002 * S],
    [0, L.cupBotY + 0.002 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('cup_base_ring', baseRingGeo, matGrip)));
  baseRingGeo.dispose();

  const heelY = L.baseRingH + 0.003 * S;
  const rHeel = evalOuterR(heelY);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rHeel - 0.001 * S, heelY],
    [rHeel + 0.005 * S, heelY + 0.002 * S],
    [rHeel + 0.006 * S, heelY + 0.014 * S],
    [rHeel + 0.001 * S, heelY + 0.017 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('cup_collar_band', collarGeo, matMetal)));
  collarGeo.dispose();

  const padGeo = makeRoundedBox(0.026 * S, 0.006 * S, 0.014 * S, 0.0025 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const pad = makeMesh(`cup_base_pad_${i + 1}`, padGeo, matMetal);
    pad.position.set(Math.cos(a) * (L.rBot * 0.72), 0.003 * S, Math.sin(a) * (L.rBot * 0.72));
    pad.rotation.y = -a;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 4. Sculpted Ergonomic C-Handle (-X), Rubber Grip Sleeve, Ferrules, Rivets & Smart LED Jewel
  const rAtTopH = evalOuterR(L.handleTopY);
  const rAtBotH = evalOuterR(L.handleBotY);
  const handlePts = [
    [-(rAtTopH - 0.006 * S), L.handleTopY, 0],
    [-(rAtTopH + 0.044 * S), L.handleTopY + 0.006 * S, 0],
    [L.handleOutX, L.handleTopY - L.cupH * 0.14, 0],
    [L.handleOutX + 0.006 * S, (L.handleTopY + L.handleBotY) * 0.5, 0],
    [L.handleOutX + 0.018 * S, L.handleBotY + L.cupH * 0.10, 0],
    [-(rAtBotH + 0.032 * S), L.handleBotY - 0.004 * S, 0],
    [-(rAtBotH - 0.006 * S), L.handleBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.015 * S, 0.014 * S, 0.014 * S, 0.013 * S, 0.013 * S, 0.013 * S, 0.015 * S], 18, 10, {
    profile: 'rect', aspect: 0.78, squareness: 0.35, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('cup_handle_main', handleGeo, matMetal)));
  handleGeo.dispose();

  const gripPts = [
    [L.handleOutX - 0.001 * S, L.handleTopY - L.cupH * 0.12, 0],
    [L.handleOutX + 0.005 * S, (L.handleTopY + L.handleBotY) * 0.5, 0],
    [L.handleOutX + 0.017 * S, L.handleBotY + L.cupH * 0.11, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.017 * S, 0.018 * S, 0.016 * S], 12, 10, {
    profile: 'rect', aspect: 0.82, squareness: 0.30, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('cup_handle_grip', gripGeo, matGrip)));
  gripGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.038 * S, 0.006 * S, 1, 2.8));
  const topFerrule = makeMesh('cup_handle_ferrule_top', ferruleGeo, matMetal);
  topFerrule.position.set(-(rAtTopH + 0.002 * S), L.handleTopY, 0);
  animGroup.add(topFerrule);
  const botFerrule = makeMesh('cup_handle_ferrule_bot', ferruleGeo, matMetal);
  botFerrule.position.set(-(rAtBotH + 0.002 * S), L.handleBotY, 0);
  animGroup.add(botFerrule);
  ferruleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, -(rAtTopH + 0.011 * S), L.handleTopY + 0.009 * S, 0.010 * S],
    [2, -(rAtTopH + 0.011 * S), L.handleTopY + 0.009 * S, -0.010 * S],
    [3, -(rAtBotH + 0.011 * S), L.handleBotY - 0.009 * S, 0.010 * S],
    [4, -(rAtBotH + 0.011 * S), L.handleBotY - 0.009 * S, -0.010 * S]
  ]) {
    const rv = makeMesh(`cup_handle_rivet_${ri}`, rivetGeo, matMetal);
    rv.position.set(rx, ry, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Thumb-rest pad + localized Smart LED Volume Indicator (<= 10% emissive accent)
  const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  const thumbRest = makeMesh('cup_handle_thumb_rest', thumbGeo, matGrip);
  thumbRest.position.set(-(rAtTopH + 0.038 * S), L.handleTopY + 0.017 * S, 0);
  thumbRest.rotation.z = 0.22;
  animGroup.add(thumbRest);
  thumbGeo.dispose();

  const ledGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('cup_led_indicator', ledGeo, matLed, false));
  ledMesh.position.set(-(rAtTopH + 0.036 * S), L.handleTopY + 0.024 * S, 0);
  ledMesh.rotation.z = 0.22;
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 5. Opaque Glossy Inner Liquid, Concave Meniscus Rim & Surface Bubbles (Zero Double-Transparent Flicker)
  const rLiqBot = evalInnerR(L.liqBotY) - 0.004 * S;
  const rLiqTop = evalInnerR(L.liqTopY) - 0.004 * S;
  const liqGeo = makeLatheProfile([
    [0, L.liqBotY],
    [rLiqBot * 0.92, L.liqBotY],
    [rLiqBot, L.liqBotY + 0.006 * S],
    [rLiqTop, L.liqTopY],
    [rLiqTop * 0.86, L.liqTopY - 0.003 * S],
    [0, L.liqTopY - 0.004 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cup_inner_liquid', liqGeo, matLiquid, false)));
  liqGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(rLiqTop - 0.003 * S, 0.0035 * S, 8, 20);
  const meniscus = makeMesh('cup_liquid_meniscus', meniscusGeo, matLiquid, false);
  meniscus.rotation.x = Math.PI * 0.5;
  meniscus.position.set(0, L.liqTopY, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [
    [1, 0.028, 0.022, 1.0],
    [2, -0.032, -0.016, 0.82],
    [3, 0.012, -0.036, 0.68],
    [4, -0.018, 0.034, 0.76]
  ]) {
    const bub = makeMesh(`cup_liquid_bubble_${bi}`, bubbleGeo, matLiquid, false);
    bub.position.set(bx * S, L.liqTopY - 0.001 * S, bz * S);
    bub.scale.set(bs, bs * 0.55, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 6. Dual-Unit Measurement Scale Decals (+Z Imperial Cups, -Z Metric mL)
  const matFrontScale = makeCanvasDecal('mat_cup_scale_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.fillStyle = pal.scaleInk;
    ctx2d.lineWidth = 6;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.12);
    ctx2d.lineTo(w * 0.34, h * 0.88);
    ctx2d.stroke();

    const ticks = [
      { y: 0.16, len: 0.24, label: '2 CUP' },
      { y: 0.34, len: 0.18, label: '1 1/2' },
      { y: 0.52, len: 0.24, label: '1 CUP' },
      { y: 0.70, len: 0.16, label: '1/2' },
      { y: 0.84, len: 0.14, label: '1/4' }
    ];
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.textAlign = 'left';
    for (const tk of ticks) {
      const py = h * tk.y;
      ctx2d.beginPath();
      ctx2d.moveTo(w * (0.34 - tk.len * 0.45), py);
      ctx2d.lineTo(w * (0.34 + tk.len * 0.55), py);
      ctx2d.stroke();
      ctx2d.fillText(tk.label, w * 0.52, py, w * 0.42);
    }
  }, { width: 256, height: 256, roughness: 0.35, metalness: 0.05 });

  mountSurfaceDecal('cup_scale_front', cupMesh, matFrontScale, [L.rBot * 1.18, L.cupH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackScale = makeCanvasDecal('mat_cup_scale_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.fillStyle = pal.scaleInk;
    ctx2d.lineWidth = 6;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.32, h * 0.12);
    ctx2d.lineTo(w * 0.32, h * 0.88);
    ctx2d.stroke();

    const ticks = [
      { y: 0.16, len: 0.22, label: '500 mL' },
      { y: 0.34, len: 0.16, label: '400' },
      { y: 0.52, len: 0.22, label: '300 mL' },
      { y: 0.70, len: 0.16, label: '200' },
      { y: 0.84, len: 0.18, label: '100 mL' }
    ];
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.textAlign = 'left';
    for (const tk of ticks) {
      const py = h * tk.y;
      ctx2d.beginPath();
      ctx2d.moveTo(w * (0.32 - tk.len * 0.40), py);
      ctx2d.lineTo(w * (0.32 + tk.len * 0.55), py);
      ctx2d.stroke();
      ctx2d.fillText(tk.label, w * 0.50, py, w * 0.44);
    }
  }, { width: 256, height: 256, roughness: 0.35, metalness: 0.05 });

  mountSurfaceDecal('cup_scale_back', cupMesh, matBackScale, [L.rBot * 1.18, L.cupH * 0.68], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Structure Toggle: Snap-On Vented Pour Lid & Clip-On Mini Measuring Scoop
  if (L.hasLidAndSpoon) {
    const lidRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rTop - L.wallThick * 0.6, L.cupTopY - 0.004 * S],
      [L.rTop + 0.009 * S, L.cupTopY - 0.004 * S],
      [L.rTop + 0.011 * S, L.cupTopY + 0.014 * S],
      [L.rTop + 0.002 * S, L.cupTopY + 0.019 * S],
      [L.rTop - 0.016 * S, L.cupTopY + 0.019 * S],
      [L.rTop - 0.016 * S, L.cupTopY + 0.008 * S],
      [L.rTop - L.wallThick * 0.6, L.cupTopY + 0.008 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('cup_lid_ring', lidRingGeo, matGrip)));
    lidRingGeo.dispose();

    const lidDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.cupTopY + 0.005 * S],
      [L.rTop - 0.012 * S, L.cupTopY + 0.005 * S],
      [L.rTop - 0.010 * S, L.cupTopY + 0.014 * S],
      [L.rTop * 0.45, L.cupTopY + 0.016 * S],
      [0, L.cupTopY + 0.016 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cup_lid_deck', lidDeckGeo, matLid)));
    lidDeckGeo.dispose();

    const lidTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0], [0.022 * S, 0], [0.016 * S, 0.022 * S], [-0.016 * S, 0.022 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const lidTab = markNamedPart(makeMesh('cup_lid_tab', lidTabGeo, matGrip));
    lidTab.position.set(0, L.cupTopY + 0.013 * S, 0);
    animGroup.add(lidTab);
    lidTabGeo.dispose();

    const ventGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.2);
    for (const [vi, vz] of [[1, -0.022], [2, 0], [3, 0.022]]) {
      const vent = makeMesh(`cup_lid_vent_${vi}`, ventGeo, matMetal);
      vent.position.set(L.rTop * 0.58, L.cupTopY + 0.016 * S, vz * S);
      animGroup.add(vent);
    }
    ventGeo.dispose();

    // Clip-On Mini Measuring Scoop mounted cleanly on the outer spine of the -X handle
    const scoopAnchorX = L.handleOutX - 0.014 * S;
    const scoopMidY = (L.handleTopY + L.handleBotY) * 0.5;

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.004 * S, 1, 2.4));
    const scoopClip = makeMesh('cup_mini_scoop_clip', clipGeo, matMetal);
    scoopClip.position.set(L.handleOutX - 0.004 * S, scoopMidY + 0.016 * S, 0);
    animGroup.add(scoopClip);
    clipGeo.dispose();

    const scoopHandlePts = [
      [scoopAnchorX, scoopMidY + 0.036 * S, 0],
      [scoopAnchorX - 0.004 * S, scoopMidY - 0.036 * S, 0]
    ];
    const scoopHandleGeo = makeTaperedTube(scoopHandlePts, [0.006 * S, 0.005 * S], 8, 8, {
      profile: 'strap', aspect: 0.55, normalHint: [1, 0, 0]
    });
    animGroup.add(makeMesh('cup_mini_scoop_handle', scoopHandleGeo, matLid));
    scoopHandleGeo.dispose();

    const scoopBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.020 * S, 0.010 * S],
      [0.021 * S, 0.020 * S],
      [0.016 * S, 0.020 * S],
      [0.015 * S, 0.007 * S],
      [0, 0.005 * S]
    ], 14));
    const scoopBowl = markNamedPart(makeMesh('cup_mini_scoop_bowl', scoopBowlGeo, matLid));
    scoopBowl.position.set(scoopAnchorX - 0.008 * S, scoopMidY - 0.056 * S, 0);
    scoopBowl.rotation.z = -Math.PI * 0.5;
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.cupBotY + L.cupH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.liqTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_measuring_cup',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}