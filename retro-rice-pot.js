// Asset: retro_rice_pot | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_rice_pot',
  name: 'Retro Electric Rice Pot',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['rice_pot', 'rice_cooker', 'kitchen', 'appliance', 'retro_tech', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable inner cooking pot for steamed rice, soup, or food pickups',
    top_stack: 'Top center of closed lid for stacking small bowls or cloth mitts',
    slot_1: 'Right-side caddy slot for docking a rice paddle or serving spoon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'sakura_pastel', 'sage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    hasSteamedRice: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cream Rice Pot',
      values: { colorway: 'cream_retro', accentColor: '', potWidth: 0.42, hasSteamedRice: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Empty Sakura Pot',
      values: { colorway: 'sakura_pastel', accentColor: '', potWidth: 0.36, hasSteamedRice: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Family Feast Sage Pot',
      values: { colorway: 'sage_enamel', accentColor: '', potWidth: 0.52, hasSteamedRice: true, openAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Keep-Warm Pot',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', potWidth: 0.44, hasSteamedRice: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Cooker',
      values: { colorway: 'sakura_pastel', accentColor: '#FF3B6B', potWidth: 0.48, hasSteamedRice: false, openAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_rice_bowl',
    'bamboo_steamer_basket',
    'retro_electric_kettle',
    'wooden_chopstick_rest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'sakura_pastel', 'sage_enamel'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.36, 0.52, 0.42);
  const hasSteamedRice = options.hasSteamedRice !== undefined ? Boolean(options.hasSteamedRice) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasSteamedRice, openAmount, nightMode, scale: scaleVal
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
    cream_retro:   { body: '#F4ECD8', trim: '#525964', chrome: '#C8D2DC', inner: '#343A42', wood: '#B6834D', cookLed: '#FF6B4A', warmLed: '#3FB950', latch: '#C93B4B' },
    sakura_pastel: { body: '#F4C6CC', trim: '#635664', chrome: '#D4DCE4', inner: '#383B44', wood: '#C4925A', cookLed: '#FF3B6B', warmLed: '#00D4B4', latch: '#E05A78' },
    sage_enamel:   { body: '#8FB59B', trim: '#3D4744', chrome: '#C2CCD4', inner: '#2F363B', wood: '#A3703C', cookLed: '#FF9E2C', warmLed: '#38C8E8', latch: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const cookHex = resolveHex(accentColor, pal.cookLed);

  const S = scaleVal;
  const rBody = potWidth * 0.5 * S;
  const footH = 0.026 * S;
  const baseH = 0.044 * S;
  const bodyH = 0.238 * S;
  const rimY = footH + baseH + bodyH;
  const rInner = rBody * 0.80;
  const cavityDepth = bodyH * 0.78;
  const lidH = 0.086 * S;
  const lidHingeY = rimY + 0.008 * S;
  const lidHingeZ = -rBody * 0.94;
  const panelW = rBody * 0.92;
  const panelH = bodyH * 0.56;
  const panelD = 0.046 * S;
  const smooth = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, rBody, footH, baseH, bodyH, rimY, rInner, cavityDepth,
    lidH, lidHingeY, lidHingeZ, panelW, panelH, panelD, smooth
  });

  const matEnamel = makeMat('mat_pot_enamel', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.06,
    clearcoat: 0.36, clearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_pot_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matInnerPot = makeMat('mat_pot_inner', 'metal_hardware', {
    color: pal.inner, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.70
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRice = makeMat('mat_steamed_rice', 'organic_skin', {
    color: '#FFF9EE', roughness: 0.74, metalness: 0.0,
    aoMode: 'warm'
  });
  const matLatch = makeMat('mat_pot_latch', 'cloth_accent', {
    color: pal.latch, roughness: 0.38, metalness: 0.08
  });
  const matGlass = makeMat('mat_pot_glass', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLedCook = makeMat('mat_led_cook', 'emissive_core', {
    color: cookHex, roughness: 0.14, metalness: 0.10,
    emissive: cookHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: cookHex, dayEmissiveIntensity: 0.26,
    nightEmissive: cookHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_led_warm', 'emissive_core', {
    color: pal.warmLed, roughness: 0.14, metalness: 0.10,
    emissive: pal.warmLed, emissiveIntensity: nightMode ? 1.10 : 0.16,
    dayEmissive: pal.warmLed, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.warmLed, nightEmissiveIntensity: 1.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const cHex = rHex(applied.accentColor, p.cookLed);
    if (matByName.mat_pot_enamel) matByName.mat_pot_enamel.color.set(p.body);
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_pot_chrome) matByName.mat_pot_chrome.color.set(p.chrome);
    if (matByName.mat_pot_inner) matByName.mat_pot_inner.color.set(p.inner);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_latch) matByName.mat_pot_latch.color.set(p.latch);
    if (matByName.mat_led_cook) {
      matByName.mat_led_cook.color.set(cHex);
      setDayEmissive(matByName.mat_led_cook, cHex, 0.26);
      setNightEmissive(matByName.mat_led_cook, cHex, 1.45);
    }
    if (matByName.mat_led_warm) {
      matByName.mat_led_warm.color.set(p.warmLed);
      setDayEmissive(matByName.mat_led_warm, p.warmLed, 0.16);
      setNightEmissive(matByName.mat_led_warm, p.warmLed, 1.10);
    }
  });

  // 1. Rubber Feet & Lower Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, 0.008 * S],
    [0.030 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 14);
  const footOrbit = L.rBody * 0.68;
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const foot = makeMesh(`pot_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * footOrbit, 0, Math.sin(ang) * footOrbit);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBody * 0.88, L.footH],
    [L.rBody * 0.95, L.footH + L.baseH * 0.28],
    [L.rBody * 0.96, L.footH + L.baseH + 0.010 * S],
    [0, L.footH + L.baseH + 0.010 * S]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('pot_base_plinth', plinthGeo, matTrim));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Hollow Double-Walled Enamel Body
  const bodyBotY = L.footH + L.baseH;
  const cavityFloorY = L.rimY - L.cavityDepth;
  const bodyGeo = makeLatheProfile([
    [0, bodyBotY],
    [L.rBody * 0.95, bodyBotY],
    [L.rBody * 1.01, bodyBotY + L.bodyH * 0.14],
    [L.rBody * 1.03, bodyBotY + L.bodyH * 0.50],
    [L.rBody * 1.00, bodyBotY + L.bodyH * 0.88],
    [L.rBody * 0.97, L.rimY],
    [L.rInner + 0.014 * S, L.rimY],
    [L.rInner + 0.010 * S, L.rimY - 0.016 * S],
    [L.rInner + 0.010 * S, cavityFloorY + 0.014 * S],
    [L.rInner - 0.010 * S, cavityFloorY],
    [0, cavityFloorY]
  ], 32);
  const bodyMesh = markNamedPart(makeMesh('pot_body_shell', bodyGeo, matEnamel));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Chrome Waist Accent Ring & Upper Rim Collar
  const waistGeo = new THREE.TorusGeometry(L.rBody * 1.024, 0.008 * S, 8, 32);
  const waistMesh = makeMesh('pot_waist_band', waistGeo, matChrome);
  waistMesh.rotation.x = Math.PI * 0.5;
  waistMesh.position.set(0, bodyBotY + L.bodyH * 0.20, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const rimRingGeo = makeLatheProfile([
    [L.rInner + 0.012 * S, L.rimY - 0.002 * S],
    [L.rBody * 0.985, L.rimY - 0.002 * S],
    [L.rBody * 0.992, L.rimY + 0.008 * S],
    [L.rInner + 0.016 * S, L.rimY + 0.008 * S],
    [L.rInner + 0.012 * S, L.rimY - 0.002 * S]
  ], 32);
  const rimRingMesh = markNamedPart(makeMesh('pot_rim_ring', rimRingGeo, matChrome));
  animGroup.add(rimRingMesh);
  rimRingGeo.dispose();

  // 3. Removable Inner Non-Stick Cooking Vessel
  const innerFloorY = cavityFloorY + 0.010 * S;
  const innerTopY = L.rimY + 0.002 * S;
  const innerGeo = makeLatheProfile([
    [0, innerFloorY],
    [L.rInner - 0.018 * S, innerFloorY],
    [L.rInner, innerFloorY + 0.022 * S],
    [L.rInner, innerTopY - 0.012 * S],
    [L.rInner + 0.018 * S, innerTopY],
    [L.rInner + 0.018 * S, innerTopY + 0.006 * S],
    [L.rInner - 0.012 * S, innerTopY + 0.006 * S],
    [L.rInner - 0.014 * S, innerFloorY + 0.026 * S],
    [L.rInner - 0.030 * S, innerFloorY + 0.012 * S],
    [0, innerFloorY + 0.012 * S]
  ], 28);
  const innerPotMesh = markNamedPart(makeMesh('pot_inner_vessel', innerGeo, matInnerPot));
  animGroup.add(innerPotMesh);
  innerGeo.dispose();

  // 4. Optional Steamed White Rice Mound & Side-Docked Bamboo Rice Paddle
  if (hasSteamedRice) {
    const riceBaseY = innerFloorY + L.cavityDepth * 0.54;
    const riceGeo = makeSmoothBlob(L.rInner * 0.88, {
      wSeg: 16, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
    });
    const riceMesh = markNamedPart(makeMesh('pot_rice_mound', riceGeo, matRice));
    riceMesh.position.set(0, riceBaseY, 0);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const clumpGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 4.0, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.0, seed: 42
    });
    const clumpOffsets = [
      [-0.055, 0.032, 0.035],
      [0.052, 0.035, -0.028],
      [-0.015, 0.044, -0.048],
      [0.030, 0.038, 0.052],
      [0.0, 0.048, 0.006]
    ];
    for (let i = 0; i < clumpOffsets.length; i++) {
      const [cx, cy, cz] = clumpOffsets[i];
      const clump = makeMesh(`pot_rice_clump_${i + 1}`, clumpGeo, matRice);
      clump.position.set(cx * S, riceBaseY + cy * S, cz * S);
      clump.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      animGroup.add(clump);
    }
    clumpGeo.dispose();

    // Side Paddle Caddy + Sculpted Bamboo Rice Paddle (Macro Asymmetry on +X)
    const caddyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.042 * S, 0.062 * S, 0.052 * S, 0.008 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' }));
    const caddyMesh = markNamedPart(makeMesh('pot_paddle_caddy', caddyGeo, matTrim));
    caddyMesh.position.set(L.rBody + 0.012 * S, bodyBotY + L.bodyH * 0.44, 0.032 * S);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.009 * S, -0.095 * S],
      [0.009 * S, -0.095 * S],
      [0.012 * S, -0.010 * S],
      [0.032 * S, 0.042 * S],
      [0.028 * S, 0.088 * S],
      [0, 0.102 * S],
      [-0.028 * S, 0.088 * S],
      [-0.032 * S, 0.042 * S],
      [-0.012 * S, -0.010 * S]
    ], 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const paddleMesh = markNamedPart(makeMesh('pot_rice_paddle', paddleGeo, matWood));
    paddleMesh.position.set(L.rBody + 0.018 * S, bodyBotY + L.bodyH * 0.68, 0.032 * S);
    paddleMesh.rotation.set(0.08, Math.PI * 0.5, -0.10);
    animGroup.add(paddleMesh);
    paddleGeo.dispose();
  }

  // 5. Front Recessed Control Panel, Cook Lever, LEDs & 512px Canvas Decal
  const panelY = bodyBotY + L.bodyH * 0.50;
  const panelZ = L.rBody * 0.96;
  const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.panelW, L.panelH, L.panelD, 0.014 * S, 0.010 * S, 0.008 * S, { face: '+z' }
  ));
  const panelMesh = markNamedPart(makeMesh('pot_control_panel', panelGeo, matTrim));
  panelMesh.position.set(0, panelY, panelZ);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_pot_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F4ECD8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RICE POT', w * 0.5, h * 0.27, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('COOK', w * 0.28, h * 0.72, w * 0.36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('WARM', w * 0.72, h * 0.72, w * 0.36);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.15, transparent: false });

  mountSurfaceDecal('pot_panel_graphic', panelMesh, matPanelDecal, [L.panelW * 0.80, L.panelH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const bezelGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 8, 16);
  const ledGeo = new THREE.SphereGeometry(0.010 * S, 12, 8);
  const ledZ = panelZ + L.panelD * 0.5 - 0.006 * S;
  const ledY = panelY + L.panelH * 0.04;

  const cookBezel = makeMesh('pot_led_cook_bezel', bezelGeo, matChrome);
  cookBezel.position.set(-L.panelW * 0.24, ledY, ledZ);
  animGroup.add(cookBezel);
  const cookLed = markNamedPart(makeMesh('pot_led_cook', ledGeo, matLedCook, false));
  cookLed.position.set(-L.panelW * 0.24, ledY, ledZ + 0.003 * S);
  animGroup.add(cookLed);

  const warmBezel = makeMesh('pot_led_warm_bezel', bezelGeo, matChrome);
  warmBezel.position.set(L.panelW * 0.24, ledY, ledZ);
  animGroup.add(warmBezel);
  const warmLed = markNamedPart(makeMesh('pot_led_warm', ledGeo, matLedWarm, false));
  warmLed.position.set(L.panelW * 0.24, ledY, ledZ + 0.003 * S);
  animGroup.add(warmLed);
  bezelGeo.dispose();
  ledGeo.dispose();

  const leverSlotGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, L.smooth);
  const leverSlot = makeMesh('pot_lever_collar', leverSlotGeo, matChrome);
  leverSlot.position.set(0, panelY - L.panelH * 0.22, ledZ + 0.002 * S);
  animGroup.add(leverSlot);
  leverSlotGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.034 * S, 0.005 * S, 1, L.smooth));
  const leverMesh = markNamedPart(makeMesh('pot_cook_lever', leverGeo, matLatch));
  leverMesh.position.set(0, panelY - L.panelH * 0.22, ledZ + 0.016 * S);
  leverMesh.rotation.x = 0.22;
  animGroup.add(leverMesh);
  leverGeo.dispose();

  // 6. Side Carry Ear Handles
  const earBossGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.068 * S, 0.008 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`pot_handle_boss_${tag}`, earBossGeo, matChrome);
    boss.position.set(sx * (L.rBody * 0.99), bodyBotY + L.bodyH * 0.72, 0);
    animGroup.add(boss);

    const earGeo = makeTaperedTube([
      [sx * (L.rBody * 0.94), bodyBotY + L.bodyH * 0.76, -0.028 * S],
      [sx * (L.rBody * 1.18), bodyBotY + L.bodyH * 0.73, -0.030 * S],
      [sx * (L.rBody * 1.22), bodyBotY + L.bodyH * 0.68, 0],
      [sx * (L.rBody * 1.18), bodyBotY + L.bodyH * 0.73, 0.030 * S],
      [sx * (L.rBody * 0.94), bodyBotY + L.bodyH * 0.76, 0.028 * S]
    ], 0.013 * S, 18, 10);
    const earMesh = markNamedPart(makeMesh(`pot_side_handle_${tag}`, earGeo, matTrim));
    animGroup.add(earMesh);
    earGeo.dispose();
  }
  earBossGeo.dispose();

  // 7. Back-3/4 Details: Rear Hinge Housing, Condensation Cup & Power Inlet
  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.064 * S, 0.056 * S, 0.012 * S, 2, L.smooth));
  const hingeBlock = markNamedPart(makeMesh('pot_rear_hinge_housing', hingeBlockGeo, matTrim));
  hingeBlock.position.set(0, L.rimY - 0.016 * S, -L.rBody * 0.96);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const cupGeo = makeRoundedBox(0.052 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, L.smooth);
  const cupMesh = markNamedPart(makeMesh('pot_condensation_cup', cupGeo, matGlass, false));
  cupMesh.position.set(-L.rBody * 0.44, bodyBotY + L.bodyH * 0.72, -L.rBody * 0.88);
  cupMesh.rotation.y = 0.42;
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const powerBoxGeo = makeRecessedPanel(0.056 * S, 0.040 * S, 0.028 * S, 0.008 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const powerBox = markNamedPart(makeMesh('pot_power_socket', powerBoxGeo, matTrim));
  powerBox.position.set(L.rBody * 0.36, bodyBotY + L.bodyH * 0.24, -L.rBody * 0.92);
  powerBox.rotation.y = -0.35;
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 8. Articulated Hinged Lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow Double-Walled Domed Lid Shell
  const lidDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rInner * 0.96, -0.004 * S],
    [L.rBody * 0.98, 0.0],
    [L.rBody * 0.99, 0.016 * S],
    [L.rBody * 0.92, L.lidH * 0.56],
    [L.rBody * 0.64, L.lidH * 0.92],
    [L.rBody * 0.28, L.lidH],
    [0, L.lidH]
  ], 32);
  const lidDomeMesh = markNamedPart(makeMesh('pot_lid_dome', lidDomeGeo, matEnamel));
  lidDomeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  // Underside Stainless Steam Shield Plate (visible when openAmount > 0)
  const shieldGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rInner * 0.88, -0.012 * S],
    [L.rInner * 0.92, -0.004 * S],
    [0, -0.004 * S]
  ], 24);
  const shieldMesh = markNamedPart(makeMesh('pot_lid_steam_plate', shieldGeo, matChrome));
  shieldMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(shieldMesh);
  shieldGeo.dispose();

  // Lid Perimeter Chrome Rim & Hinge Bridge Arm
  const lidRimGeo = new THREE.TorusGeometry(L.rBody * 0.985, 0.009 * S, 8, 32);
  const lidRimMesh = makeMesh('pot_lid_rim', lidRimGeo, matChrome);
  lidRimMesh.rotation.x = Math.PI * 0.5;
  lidRimMesh.position.set(0, 0.004 * S, lidCenterZ);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.068 * S, 0.008 * S, 1, L.smooth));
  const hingeArm = makeMesh('pot_lid_hinge_arm', hingeArmGeo, matChrome);
  hingeArm.position.set(0, 0.012 * S, 0.018 * S);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  // Top Steam Vent Assembly & Circular Caution Decal
  const rVent = 0.042 * S;
  const ventZ = lidCenterZ - L.rBody * 0.26;
  const ventGeo = makeLatheProfile([
    [0, L.lidH * 0.72],
    [rVent * 1.18, L.lidH * 0.72],
    [rVent * 1.18, L.lidH + 0.012 * S],
    [rVent * 0.96, L.lidH + 0.022 * S],
    [0, L.lidH + 0.022 * S]
  ], 20);
  const ventMesh = markNamedPart(makeMesh('pot_steam_vent', ventGeo, matChrome));
  ventMesh.position.set(0, 0, ventZ);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  const matVentDecal = makeCanvasDecal('mat_steam_vent_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#343A42';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4ECD8';
    for (let i = -1; i <= 1; i++) {
      ctx2d.fillRect(w * (0.5 + i * 0.16) - 8, h * 0.30, 16, h * 0.28);
    }
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEAM', w * 0.5, h * 0.74, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.20, clipCircle: true });

  mountSurfaceDecal('pot_steam_vent_graphic', ventMesh, matVentDecal, [rVent * 1.65, rVent * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Top Arched Lid Handle & Front Release Latch Button
  const lidHandleGeo = makeTaperedTube([
    [-L.rBody * 0.38, L.lidH * 0.78, lidCenterZ + L.rBody * 0.14],
    [-L.rBody * 0.32, L.lidH + 0.044 * S, lidCenterZ + L.rBody * 0.14],
    [0, L.lidH + 0.052 * S, lidCenterZ + L.rBody * 0.14],
    [L.rBody * 0.32, L.lidH + 0.044 * S, lidCenterZ + L.rBody * 0.14],
    [L.rBody * 0.38, L.lidH * 0.78, lidCenterZ + L.rBody * 0.14]
  ], 0.015 * S, 20, 10);
  const lidHandleMesh = markNamedPart(makeMesh('pot_lid_handle', lidHandleGeo, matWood));
  lidOffset.add(lidHandleMesh);
  lidHandleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, L.smooth));
  const latchMesh = markNamedPart(makeMesh('pot_lid_latch', latchGeo, matLatch));
  latchMesh.position.set(0, 0.014 * S, lidCenterZ + L.rBody * 0.99);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, innerFloorY + L.cavityDepth * 0.50, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.056 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody + 0.018 * S, bodyBotY + L.bodyH * 0.56, 0.032 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_rice_pot_body',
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