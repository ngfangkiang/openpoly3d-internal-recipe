// Asset: food_processor_bowl | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted Tritan work bowl with twist-lock collar, ergonomic D-handle, spinning dual S-blade, optional feed-chute lid & prep veggies.

export const meta = {
  id: 'food_processor_bowl',
  name: 'Food Processor Work Bowl',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'kitchen_appliance'],
  sceneTags: ['kitchen', 'appliance', 'food_processor', 'bowl', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above bowl top for Web3D product callout badge or status tag',
    interior_socket: 'Inside work bowl cavity for ingredient packs or food pickups',
    top_stack: 'Top center of lid or bowl rim for stacking attachments or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_frost',
      options: ['studio_frost', 'chef_graphite', 'vintage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasFeedChuteLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIngredientPrep: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Frost 12-Cup Bowl',
      values: { colorway: 'studio_frost', accentColor: '', bowlHeight: 0.56, hasFeedChuteLid: true, hasIngredientPrep: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Blade Bowl',
      values: { colorway: 'chef_graphite', accentColor: '', bowlHeight: 0.44, hasFeedChuteLid: false, hasIngredientPrep: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'XL Chef Prep Work Bowl',
      values: { colorway: 'vintage_cream', accentColor: '', bowlHeight: 0.72, hasFeedChuteLid: true, hasIngredientPrep: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Graphite Interlock Showcase',
      values: { colorway: 'chef_graphite', accentColor: '#00E5FF', bowlHeight: 0.56, hasFeedChuteLid: true, hasIngredientPrep: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Prep Bowl With Veggies',
      values: { colorway: 'vintage_cream', accentColor: '#FF9E2C', bowlHeight: 0.48, hasFeedChuteLid: false, hasIngredientPrep: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'food_processor_motor_base',
    'stainless_mixing_bowl_set',
    'kitchen_cutting_board_knife',
    'countertop_blender_pitcher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_frost', 'chef_graphite', 'vintage_cream'], 'studio_frost');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlHeight = clamp(options.bowlHeight, 0.44, 0.72, 0.56);
  const hasFeedChuteLid = options.hasFeedChuteLid !== undefined ? Boolean(options.hasFeedChuteLid) : true;
  const hasIngredientPrep = options.hasIngredientPrep !== undefined ? Boolean(options.hasIngredientPrep) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlHeight, hasFeedChuteLid, hasIngredientPrep, nightMode, scale: S
  });

  const PALETTES = {
    studio_frost:  { body: '#E8EEF4', rubber: '#2B313B', steel: '#C9D3DE', darkMetal: '#444C58', glass: '#D8F0FA', glow: '#00E5FF' },
    chef_graphite: { body: '#3B424D', rubber: '#1F242C', steel: '#BFC9D4', darkMetal: '#2A3039', glass: '#CFE6F2', glow: '#3FB950' },
    vintage_cream: { body: '#F2E7D5', rubber: '#4E4137', steel: '#D8B36A', darkMetal: '#5B4C3E', glass: '#E2F3F8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_frost;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const baseH = 0.095 * S;
  const bowlH = bowlHeight * S;
  const rBase = 0.205 * S;
  const rBowlBot = 0.215 * S;
  const rBowlTop = 0.246 * S;
  const wallT = 0.015 * S;
  const bowlBotY = baseH;
  const bowlTopY = baseH + bowlH;
  const rChimneyBot = 0.036 * S;
  const rChimneyTop = 0.028 * S;
  const chimneyH = bowlH * 0.66;
  const lidDomeH = 0.076 * S;
  const chuteH = 0.155 * S;
  const rChute = 0.076 * S;

  const L = strictLayout({
    S, baseH, bowlH, rBase, rBowlBot, rBowlTop, wallT,
    bowlBotY, bowlTopY, rChimneyBot, rChimneyTop, chimneyH,
    lidDomeH, chuteH, rChute
  });

  const matBody = makeMat('mat_fpb_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matRubber = makeMat('mat_fpb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_fpb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_fpb_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_fpb_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_fpb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCarrot = makeMat('mat_fpb_carrot', 'organic_skin', { color: '#F27929', roughness: 0.44, metalness: 0.02 });
  const matHerb = makeMat('mat_fpb_herb', 'cloth_accent', { color: '#3E9B4F', roughness: 0.58, metalness: 0.02 });
  const matPepper = makeMat('mat_fpb_pepper', 'primary_surface', { color: '#E03C31', roughness: 0.32, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_frost;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fpb_body) matByName.mat_fpb_body.color.set(p.body);
    if (matByName.mat_fpb_rubber) matByName.mat_fpb_rubber.color.set(p.rubber);
    if (matByName.mat_fpb_steel) matByName.mat_fpb_steel.color.set(p.steel);
    if (matByName.mat_fpb_dark_metal) matByName.mat_fpb_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_fpb_glass) matByName.mat_fpb_glass.color.set(p.glass);
    if (matByName.mat_fpb_glow) {
      matByName.mat_fpb_glow.color.set(g);
      setDayEmissive(matByName.mat_fpb_glow, g, 0.22);
      setNightEmissive(matByName.mat_fpb_glow, g, 1.45);
    }
  });

  // 1. Base Collar, Anti-Slip Foot Ring, Drive Clutch & Bayonet Lock Lugs
  const rubberRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 0.98, 0.012 * S],
    [L.rBase * 0.96, 0.024 * S],
    [0, 0.024 * S]
  ], 28);
  const rubberRing = markNamedPart(makeMesh('bowl_rubber_ring', rubberRingGeo, matRubber));
  animGroup.add(rubberRing);
  rubberRingGeo.dispose();

  const clutchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, 0.058 * S, 0.040 * S, 0.45),
    0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const clutchMesh = markNamedPart(makeMesh('bowl_drive_clutch', clutchGeo, matDarkMetal));
  clutchMesh.position.set(0, 0.012 * S, 0);
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const baseCollarGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rBase * 0.92, 0.018 * S],
    [L.rBase, 0.032 * S],
    [L.rBase * 1.03, L.baseH * 0.68],
    [L.rBowlBot * 1.01, L.baseH],
    [0, L.baseH]
  ], 32);
  const baseCollar = markNamedPart(makeMesh('bowl_base_collar', baseCollarGeo, matBody));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const trimBandGeo = makeLatheProfile([
    [0, L.baseH - 0.026 * S],
    [L.rBase * 1.045, L.baseH - 0.026 * S],
    [L.rBowlBot * 1.032, L.baseH - 0.004 * S],
    [L.rBowlBot * 1.022, L.baseH + 0.006 * S],
    [0, L.baseH + 0.006 * S]
  ], 32);
  const trimBand = markNamedPart(makeMesh('bowl_trim_band', trimBandGeo, matSteel));
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const lug = makeMesh(`bowl_lock_lug_${i + 1}`, lugGeo, matRubber);
    lug.position.set(Math.cos(ang) * (L.rBase + 0.004 * S), 0.042 * S, Math.sin(ang) * (L.rBase + 0.004 * S));
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 2. Sculpted Thick-Walled Tritan Work Bowl & Center Drive Chimney
  const innerFloorGeo = makeLatheProfile([
    [0, L.bowlBotY - 0.004 * S],
    [L.rBowlBot - L.wallT - 0.008 * S, L.bowlBotY - 0.004 * S],
    [L.rBowlBot - L.wallT - 0.008 * S, L.bowlBotY + 0.006 * S],
    [0, L.bowlBotY + 0.006 * S]
  ], 28);
  const innerFloor = makeMesh('bowl_inner_floor', innerFloorGeo, matBody);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const bowlGlassGeo = makeLatheProfile([
    [0, L.bowlBotY + 0.008 * S],
    [L.rBowlBot * 0.96, L.bowlBotY + 0.008 * S],
    [L.rBowlBot, L.bowlBotY + 0.024 * S],
    [L.rBowlBot + (L.rBowlTop - L.rBowlBot) * 0.45, L.bowlBotY + L.bowlH * 0.45],
    [L.rBowlTop, L.bowlTopY - 0.014 * S],
    [L.rBowlTop + 0.009 * S, L.bowlTopY - 0.002 * S],
    [L.rBowlTop - L.wallT * 0.4, L.bowlTopY + 0.006 * S],
    [L.rBowlTop - L.wallT, L.bowlTopY - 0.010 * S],
    [L.rBowlBot - L.wallT, L.bowlBotY + 0.026 * S],
    [L.rBowlBot - L.wallT * 1.4, L.bowlBotY + 0.016 * S],
    [0, L.bowlBotY + 0.016 * S]
  ], 36);
  const bowlGlass = markNamedPart(makeMesh('bowl_glass_wall', bowlGlassGeo, matGlass, false));
  animGroup.add(bowlGlass);
  bowlGlassGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, L.bowlBotY + 0.006 * S],
    [L.rChimneyBot * 1.18, L.bowlBotY + 0.006 * S],
    [L.rChimneyBot, L.bowlBotY + 0.032 * S],
    [L.rChimneyTop, L.bowlBotY + L.chimneyH],
    [0, L.bowlBotY + L.chimneyH]
  ], 20);
  const chimneyMesh = markNamedPart(makeMesh('bowl_center_chimney', chimneyGeo, matGlass, false));
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const spindleCapGeo = makeLatheProfile([
    [0, L.bowlBotY + L.chimneyH - 0.014 * S],
    [L.rChimneyTop * 1.12, L.bowlBotY + L.chimneyH - 0.014 * S],
    [L.rChimneyTop * 1.05, L.bowlBotY + L.chimneyH + 0.016 * S],
    [L.rChimneyTop * 0.65, L.bowlBotY + L.chimneyH + 0.024 * S],
    [0, L.bowlBotY + L.chimneyH + 0.024 * S]
  ], 18);
  const spindleCap = makeMesh('bowl_spindle_cap', spindleCapGeo, matSteel);
  animGroup.add(spindleCap);
  spindleCapGeo.dispose();

  // 3. Ergonomic D-Handle (+X), Soft Rubber Grip, Safety Interlock Channel & Pour Spout (-X)
  const mountTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.072 * S, 0.014 * S, 2, roleProfile.smoothness));
  const mountTop = markNamedPart(makeMesh('bowl_handle_mount_top', mountTopGeo, matSteel));
  mountTop.position.set(L.rBowlTop - 0.004 * S, L.bowlTopY - 0.064 * S, 0);
  const mountBot = markNamedPart(makeMesh('bowl_handle_mount_bot', mountTopGeo, matSteel));
  mountBot.position.set(L.rBowlBot + 0.002 * S, L.bowlBotY + 0.072 * S, 0);
  animGroup.add(mountTop, mountBot);
  mountTopGeo.dispose();

  const handlePts = [
    [L.rBowlTop - 0.006 * S, L.bowlTopY - 0.062 * S, 0],
    [L.rBowlTop + 0.078 * S, L.bowlTopY - 0.056 * S, 0],
    [L.rBowlTop + 0.126 * S, L.bowlBotY + L.bowlH * 0.70, 0],
    [L.rBowlTop + 0.122 * S, L.bowlBotY + L.bowlH * 0.36, 0],
    [L.rBowlBot + 0.078 * S, L.bowlBotY + 0.078 * S, 0],
    [L.rBowlBot - 0.006 * S, L.bowlBotY + 0.072 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.026 * S, 0.028 * S, 0.030 * S, 0.029 * S, 0.027 * S, 0.025 * S], 22, 12, {
    profile: 'strap', aspect: 0.52, widthHint: [0, 0, 1]
  });
  const handleArch = markNamedPart(makeMesh('bowl_handle_arch', handleGeo, matBody));
  animGroup.add(handleArch);
  handleGeo.dispose();

  const gripPts = [
    [L.rBowlTop + 0.104 * S, L.bowlBotY + L.bowlH * 0.78, 0],
    [L.rBowlTop + 0.132 * S, L.bowlBotY + L.bowlH * 0.56, 0],
    [L.rBowlTop + 0.128 * S, L.bowlBotY + L.bowlH * 0.34, 0],
    [L.rBowlBot + 0.098 * S, L.bowlBotY + L.bowlH * 0.18, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.022 * S, 0.026 * S, 0.025 * S, 0.021 * S], 16, 10, {
    profile: 'strap', aspect: 0.44, widthHint: [0, 0, 1]
  });
  const handleGrip = markNamedPart(makeMesh('bowl_handle_grip', gripGeo, matRubber));
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const interlockChannelGeo = makeRoundedBox(0.036 * S, L.bowlH * 0.88, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness);
  const interlockChannel = makeMesh('bowl_interlock_sleeve', interlockChannelGeo, matBody);
  interlockChannel.position.set(L.rBowlBot + 0.014 * S, L.bowlBotY + L.bowlH * 0.46, 0);
  animGroup.add(interlockChannel);
  interlockChannelGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.042 * S], [0.006 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const interlockPin = makeMesh('bowl_interlock_pin', pinGeo, matDarkMetal);
  interlockPin.position.set(L.rBowlBot + 0.020 * S, L.bowlTopY - 0.032 * S, 0);
  animGroup.add(interlockPin);
  pinGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, L.rBowlTop + 0.012 * S, L.bowlTopY - 0.056 * S, 0.035 * S],
    [2, L.rBowlTop + 0.012 * S, L.bowlTopY - 0.056 * S, -0.035 * S],
    [3, L.rBowlBot + 0.016 * S, L.bowlBotY + 0.076 * S, 0.035 * S],
    [4, L.rBowlBot + 0.016 * S, L.bowlBotY + 0.076 * S, -0.035 * S]
  ]) {
    const rivet = makeMesh(`bowl_handle_rivet_${ri}`, rivetGeo, matSteel);
    rivet.position.set(rx, ry, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const spoutGeo = makeBeveledExtrude([
    [-0.045 * S, 0.022 * S], [0.045 * S, 0.022 * S], [0.024 * S, -0.036 * S], [0, -0.048 * S], [-0.024 * S, -0.036 * S]
  ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const pourSpout = makeMesh('bowl_pour_spout', spoutGeo, matGlass, false);
  pourSpout.position.set(-(L.rBowlTop + 0.004 * S), L.bowlTopY - 0.022 * S, 0);
  animGroup.add(pourSpout);
  spoutGeo.dispose();

  // 4. Front Interlock LED Indicator, Front Measurement Decal & Rear Spec Badge (4-View Polish)
  const ledBezelGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, roleProfile.smoothness);
  const ledBezel = markNamedPart(makeMesh('bowl_status_led_bezel', ledBezelGeo, matDarkMetal));
  ledBezel.position.set(0, L.baseH * 0.52, L.rBase + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4);
  const ledPip = makeMesh('bowl_status_led', ledGeo, matGlow, false);
  ledPip.position.set(0, L.baseH * 0.52, L.rBase + 0.014 * S);
  animGroup.add(ledPip);
  ledGeo.dispose();

  const matMeasureDecal = makeCanvasDecal('mat_fpb_measure_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.10);
    ctx2d.lineTo(w * 0.50, h * 0.90);
    ctx2d.stroke();

    const marks = [
      { y: 0.16, left: 'MAX 12C', right: '2800 mL' },
      { y: 0.34, left: '8 CUP', right: '2000 mL' },
      { y: 0.54, left: '6 CUP', right: '1500 mL' },
      { y: 0.72, left: '4 CUP', right: '1000 mL' },
      { y: 0.88, left: '2 CUP', right: '500 mL' }
    ];
    ctx2d.font = 'bold 28px sans-serif';
    for (const m of marks) {
      const py = h * m.y;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.40, py);
      ctx2d.lineTo(w * 0.60, py);
      ctx2d.stroke();
      ctx2d.textAlign = 'right';
      ctx2d.fillText(m.left, w * 0.36, py + 10, w * 0.32);
      ctx2d.textAlign = 'left';
      ctx2d.fillText(m.right, w * 0.64, py + 10, w * 0.32);
    }
  }, {
    width: 512, height: 512, roughness: 0.25, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
  });
  mountSurfaceDecal('bowl_measure_scale', bowlGlass, matMeasureDecal, [0.22 * S, L.bowlH * 0.72], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.056 * S, 0.020 * S, 0.008 * S, 2, roleProfile.smoothness));
  const rearPlate = markNamedPart(makeMesh('bowl_rear_spec_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.baseH * 0.54, -(L.rBase + 0.004 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_fpb_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRITAN BPA-FREE', w * 0.5, h * 0.44, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#A8B7C9';
    ctx2d.fillText('DISHWASHER SAFE', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.25, transparent: false });
  mountSurfaceDecal('bowl_rear_spec_decal', rearPlate, matRearSpec, [0.125 * S, 0.042 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Spinning Dual-Level S-Blade Assembly (Zeroed Rotary Pivot)
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_rotor_pivot', animGroup, [0, L.bowlBotY + 0.022 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubH = L.chimneyH + 0.036 * S;
  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.048 * S, 0.048 * S],
    [0.042 * S, hubH * 0.72],
    [0.038 * S, hubH],
    [0, hubH]
  ], 22);
  const hubMesh = markNamedPart(makeMesh('blade_hub_shaft', hubGeo, matBody));
  bladePivot.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.044 * S, 0.037 * S, 0.5),
    0.032 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const hubCap = makeMesh('blade_hub_grip_top', hubCapGeo, matRubber);
  hubCap.position.set(0, hubH + 0.012 * S, 0);
  bladePivot.add(hubCap);
  hubCapGeo.dispose();

  const bladeMaxR = L.rBowlBot - L.wallT - 0.022 * S;
  const bladePts = [
    [0.026 * S, -0.016 * S],
    [bladeMaxR * 0.55, -0.024 * S],
    [bladeMaxR * 0.94, -0.006 * S],
    [bladeMaxR, 0.014 * S],
    [bladeMaxR * 0.76, 0.036 * S],
    [bladeMaxR * 0.36, 0.028 * S],
    [0.026 * S, 0.016 * S]
  ];
  const bladeWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.008 * S, 0.0022 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const bladeLower = markNamedPart(makeMesh('blade_wing_lower', bladeWingGeo, matSteel));
  bladeLower.position.set(0, 0.024 * S, 0);
  bladePivot.add(bladeLower);

  const bladeUpper = markNamedPart(makeMesh('blade_wing_upper', bladeWingGeo, matSteel));
  bladeUpper.position.set(0, 0.068 * S, 0);
  bladeUpper.rotation.y = Math.PI;
  bladePivot.add(bladeUpper);
  bladeWingGeo.dispose();

  const bladeRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [bi, bx, by] of [[1, 0.056 * S, 0.029 * S], [2, -0.056 * S, 0.073 * S]]) {
    const br = makeMesh(`blade_rivet_${bi}`, bladeRivetGeo, matDarkMetal);
    br.position.set(bx, by, 0);
    bladePivot.add(br);
  }
  bladeRivetGeo.dispose();

  // 6. Optional Fresh Chopped Ingredients Inside Bowl (Structure Knob #2)
  if (hasIngredientPrep) {
    const carrotGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.032 * S, 0.008 * S], [0.030 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const pepperGeo = makeSmoothBlob(0.028 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 11
    });
    const herbGeo = makeBeveledExtrude([
      [0, 0.028 * S], [0.018 * S, 0.008 * S], [0.012 * S, -0.022 * S], [0, -0.028 * S], [-0.012 * S, -0.022 * S], [-0.018 * S, 0.008 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });

    const rRing = (L.rChimneyBot + (L.rBowlBot - L.wallT)) * 0.50;
    const prepY = L.bowlBotY + 0.044 * S;
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6 + 0.25;
      const rOff = rRing + (i % 2 === 0 ? 0.014 * S : -0.012 * S);
      const px = Math.cos(ang) * rOff;
      const pz = Math.sin(ang) * rOff;
      const py = prepY + (i % 3) * 0.022 * S;
      const kind = i % 3;
      const mesh = makeMesh(
        `bowl_prep_piece_${i + 1}`,
        kind === 0 ? carrotGeo : (kind === 1 ? pepperGeo : herbGeo),
        kind === 0 ? matCarrot : (kind === 1 ? matPepper : matHerb)
      );
      mesh.position.set(px, py, pz);
      mesh.rotation.set((rand() - 0.5) * 0.6, ang, (rand() - 0.5) * 0.5);
      animGroup.add(mesh);
    }
    carrotGeo.dispose(); pepperGeo.dispose(); herbGeo.dispose();
  }

  // 7. Optional Twist-Lock Lid, Silicone Gasket, Oval Feed Chute & Food Pusher (Structure Knob #1)
  let topStackHost = animGroup;
  let topStackY = L.bowlTopY + 0.008 * S;
  let labelY = L.bowlTopY + 0.14 * S;

  if (hasFeedChuteLid) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bowlTopY, 0], {
      role: 'lid_twist_lock',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-35, 35] }
    }));
    topStackHost = lidPivot;
    topStackY = L.lidDomeH + 0.012 * S;
    labelY = L.bowlTopY + L.lidDomeH + L.chuteH + 0.16 * S;

    const gasket = makeMesh('lid_gasket_ring', new THREE.TorusGeometry(L.rBowlTop - 0.004 * S, 0.008 * S, 8, 32), matRubber);
    gasket.rotation.x = Math.PI * 0.5;
    gasket.position.set(0, 0.002 * S, 0);
    lidPivot.add(gasket);

    const lidCollarGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rBowlTop + 0.016 * S, -0.012 * S],
      [L.rBowlTop + 0.018 * S, 0.018 * S],
      [L.rBowlTop + 0.006 * S, 0.026 * S],
      [L.rBowlTop - 0.012 * S, 0.022 * S],
      [L.rBowlTop - 0.012 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 32);
    const lidCollar = markNamedPart(makeMesh('lid_rim_collar', lidCollarGeo, matBody));
    lidPivot.add(lidCollar);
    lidCollarGeo.dispose();

    const lidDomeGeo = makeLatheProfile([
      [0, 0.010 * S],
      [L.rBowlTop + 0.004 * S, 0.010 * S],
      [L.rBowlTop * 0.86, L.lidDomeH * 0.68],
      [L.rBowlTop * 0.45, L.lidDomeH * 0.96],
      [0, L.lidDomeH]
    ], 32);
    const lidDome = markNamedPart(makeMesh('lid_dome_shell', lidDomeGeo, matGlass, false));
    lidPivot.add(lidDome);
    lidDomeGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.056 * S, 0.008 * S, 2, roleProfile.smoothness));
    for (const [ti, sx] of [[1, 1], [2, -1]]) {
      const tab = makeMesh(`lid_lock_tab_${ti}`, tabGeo, matBody);
      tab.position.set(sx * (L.rBowlTop + 0.018 * S), 0.006 * S, 0);
      lidPivot.add(tab);
    }
    tabGeo.dispose();

    const chuteX = -0.078 * S;
    const chuteZ = 0.044 * S;
    const chuteBaseY = L.lidDomeH * 0.56;
    const chuteGeo = makeLatheProfile([
      [0, 0],
      [L.rChute, 0],
      [L.rChute * 0.96, L.chuteH],
      [L.rChute * 0.84, L.chuteH],
      [L.rChute * 0.84, 0.012 * S],
      [0, 0.012 * S]
    ], 24, [1.0, 1.0, 0.72]);
    const feedChute = markNamedPart(makeMesh('lid_feed_chute', chuteGeo, matGlass, false));
    feedChute.position.set(chuteX, chuteBaseY, chuteZ);
    lidPivot.add(feedChute);
    chuteGeo.dispose();

    const chuteRimGeo = makeLatheProfile([
      [0, L.chuteH - 0.014 * S],
      [L.rChute * 1.04, L.chuteH - 0.014 * S],
      [L.rChute * 1.02, L.chuteH + 0.008 * S],
      [L.rChute * 0.84, L.chuteH + 0.008 * S],
      [0, L.chuteH + 0.004 * S]
    ], 24, [1.0, 1.0, 0.72]);
    const chuteRim = makeMesh('lid_chute_rim', chuteRimGeo, matSteel);
    chuteRim.position.set(chuteX, chuteBaseY, chuteZ);
    lidPivot.add(chuteRim);
    chuteRimGeo.dispose();

    const pusherGeo = makeLatheProfile([
      [0, 0.024 * S],
      [L.rChute * 0.78, 0.024 * S],
      [L.rChute * 0.80, L.chuteH + 0.036 * S],
      [L.rChute * 0.88, L.chuteH + 0.046 * S],
      [0, L.chuteH + 0.046 * S]
    ], 22, [1.0, 1.0, 0.72]);
    const pusherBody = markNamedPart(makeMesh('lid_pusher_body', pusherGeo, matBody));
    pusherBody.position.set(chuteX, chuteBaseY, chuteZ);
    lidPivot.add(pusherBody);
    pusherGeo.dispose();

    const pusherGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.036 * S, 0.012 * S, 2, roleProfile.smoothness));
    const pusherGrip = makeMesh('lid_pusher_handle', pusherGripGeo, matRubber);
    pusherGrip.position.set(chuteX, chuteBaseY + L.chuteH + 0.056 * S, chuteZ);
    lidPivot.add(pusherGrip);
    pusherGripGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bowlBotY + L.bowlH * 0.36, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', topStackHost, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_food_processor_bowl',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}