// Asset: french_press | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase (prismatic plunger_pivot)
export const meta = {
  id: 'french_press',
  name: 'Artisan French Press',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'customizable_colorway', 'interactive_plunger'],
  sceneTags: ['coffee', 'french_press', 'kitchen', 'cafe', 'ecommerce', 'product', 'glass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above plunger knob for product callout or brand label',
    spout_fx: 'At pouring spout tip for steam or pour stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_walnut',
      options: ['copper_walnut', 'chrome_ebony', 'matte_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carafeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.94,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plungerPress: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper & Walnut Hero',
      values: { colorway: 'copper_walnut', accentColor: '', carafeHeight: 0.78, hasProtectiveCage: true, plungerPress: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frameless Press',
      values: { colorway: 'matte_sage', accentColor: '', carafeHeight: 0.64, hasProtectiveCage: false, plungerPress: 0.8, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Barista Carafe',
      values: { colorway: 'chrome_ebony', accentColor: '', carafeHeight: 0.94, hasProtectiveCage: true, plungerPress: 0.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Cafe Spotlight',
      values: { colorway: 'copper_walnut', accentColor: '#FF9E2C', carafeHeight: 0.82, hasProtectiveCage: true, plungerPress: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Glass Edition',
      values: { colorway: 'chrome_ebony', accentColor: '#00E5FF', carafeHeight: 0.74, hasProtectiveCage: false, plungerPress: 0.1, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pour_over_kettle',
    'ceramic_espresso_cup',
    'manual_coffee_grinder',
    'artisan_coffee_tin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_walnut', 'chrome_ebony', 'matte_sage'], 'copper_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carafeHeight = clamp(options.carafeHeight, 0.64, 0.94, 0.78);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const plungerPress = clamp(options.plungerPress, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, carafeHeight, hasProtectiveCage, plungerPress, nightMode, scale: S
  });

  const PALETTES = {
    copper_walnut: { metal: '#C97B4B', steel: '#C8D2DC', handle: '#7A4B2A', plinth: '#272B33', coffee: '#341D11', crema: '#BC7E46', glow: '#FF9E2C' },
    chrome_ebony:  { metal: '#BCC6D1', steel: '#D8E0E8', handle: '#38302B', plinth: '#232830', coffee: '#2F1A10', crema: '#B57842', glow: '#00E5FF' },
    matte_sage:    { metal: '#6E8C7A', steel: '#C2CCD6', handle: '#A6784E', plinth: '#2E3438', coffee: '#3A2114', crema: '#C4884E', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const plinthH = 0.13 * S;
  const plinthW = 0.66 * S;
  const plinthD = 0.56 * S;
  const carafeH = carafeHeight * S;
  const rCarafe = 0.205 * S;
  const rCoffee = rCarafe - 0.018 * S;
  const rFilter = rCarafe - 0.022 * S;
  const rRod = 0.011 * S;
  const rKnob = 0.068 * S;
  const carafeBotY = plinthH + 0.032 * S;
  const carafeTopY = carafeBotY + carafeH;
  const coffeeH = carafeH * 0.68;
  const coffeeTopY = carafeBotY + 0.018 * S + coffeeH;
  const lidDomeH = 0.082 * S;
  const lidTopY = carafeTopY + lidDomeH;
  const filterTopY = carafeBotY + carafeH * 0.60;
  const filterBotY = carafeBotY + 0.072 * S;
  const plungerTravel = Math.max(0.18 * S, filterTopY - filterBotY);
  const knobBotLocalY = plungerTravel + 0.042 * S;
  const knobH = 0.076 * S;
  const knobTopLocalY = knobBotLocalY + knobH;
  const L = strictLayout({
    S, plinthH, plinthW, plinthD, carafeH, rCarafe, rCoffee, rFilter, rRod, rKnob,
    carafeBotY, carafeTopY, coffeeH, coffeeTopY, lidDomeH, lidTopY,
    filterTopY, filterBotY, plungerTravel, knobBotLocalY, knobH, knobTopLocalY
  });

  const matMetal = makeMat('mat_fp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_fp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matHandle = makeMat('mat_fp_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matPlinth = makeMat('mat_fp_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fp_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6, transparentLayer: 'outer'
  });
  const matCoffee = makeMat('mat_fp_coffee', 'primary_surface', {
    color: pal.coffee, roughness: 0.14, metalness: 0.05, hdrClearcoat: 0.72
  });
  const matCrema = makeMat('mat_fp_crema', 'organic_skin', {
    color: pal.crema, roughness: 0.52, metalness: 0.02, microKind: 'cork'
  });
  const matGlow = makeMat('mat_fp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fp_metal) matByName.mat_fp_metal.color.set(p.metal);
    if (matByName.mat_fp_steel) matByName.mat_fp_steel.color.set(p.steel);
    if (matByName.mat_fp_handle) matByName.mat_fp_handle.color.set(p.handle);
    if (matByName.mat_fp_plinth) matByName.mat_fp_plinth.color.set(p.plinth);
    if (matByName.mat_fp_coffee) matByName.mat_fp_coffee.color.set(p.coffee);
    if (matByName.mat_fp_crema) matByName.mat_fp_crema.color.set(p.crema);
    if (matByName.mat_fp_glow) {
      matByName.mat_fp_glow.color.set(g);
      setDayEmissive(matByName.mat_fp_glow, g, 0.22);
      setNightEmissive(matByName.mat_fp_glow, g, 1.45);
    }
  });

  // Showcase plinth & front/rear hardware
  const plinth = markNamedPart(makeMesh(
    'showcase_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
    matPlinth
  ));
  plinth.position.set(0, L.plinthH * 0.5 + 0.012 * S, 0);
  animGroup.add(plinth);

  const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthRingGeo = new THREE.TorusGeometry(L.rCarafe + 0.044 * S, 0.008 * S, 8, 28);
  const plinthRing = markNamedPart(makeMesh('plinth_led_ring', plinthRingGeo, matGlow, false));
  plinthRing.rotation.x = Math.PI / 2;
  plinthRing.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  const rearVent = makeMesh(
    'plinth_rear_vent',
    makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.54, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S),
    matMetal
  );
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.plinthH * 0.5 + 0.012 * S, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(rearVent);

  const plaqueBezel = markNamedPart(makeMesh(
    'plinth_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.078 * S, 0.032 * S, 0.010 * S, 2, 2.6)),
    matMetal
  ));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_fp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7F3EC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN PRESS', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('1000 ML · BOROSILICATE', w * 0.5, h * 0.72, w - 56);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Base cradle & heat pad
  const basePadGeo = makeLatheProfile([
    [0, 0], [L.rCarafe + 0.022 * S, 0], [L.rCarafe + 0.026 * S, 0.014 * S],
    [L.rCarafe + 0.018 * S, 0.026 * S], [0, 0.026 * S]
  ], 28);
  const basePad = makeMesh('carafe_base_pad', basePadGeo, matPlinth);
  basePad.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const cradleH = 0.072 * S;
  const cradleGeo = makeLatheProfile([
    [0, 0], [L.rCarafe + 0.012 * S, 0], [L.rCarafe + 0.018 * S, 0.018 * S],
    [L.rCarafe + 0.016 * S, cradleH - 0.008 * S], [L.rCarafe + 0.008 * S, cradleH],
    [0, cradleH]
  ], 28);
  const cradleMesh = markNamedPart(makeMesh('carafe_base_cradle', cradleGeo, matMetal));
  cradleMesh.position.set(0, L.carafeBotY - 0.014 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // Inner coffee liquid & golden crema
  const coffeeGeo = makeLatheProfile([
    [0, 0], [L.rCoffee - 0.006 * S, 0], [L.rCoffee, 0.016 * S],
    [L.rCoffee, L.coffeeH - 0.006 * S], [L.rCoffee - 0.006 * S, L.coffeeH], [0, L.coffeeH]
  ], 24);
  const coffeeMesh = markNamedPart(makeMesh('coffee_liquid_body', coffeeGeo, matCoffee));
  coffeeMesh.position.set(0, L.carafeBotY + 0.018 * S, 0);
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const cremaGeo = makeLatheProfile([
    [0, 0], [L.rCoffee - 0.004 * S, 0], [L.rCoffee - 0.004 * S, 0.016 * S],
    [L.rCoffee * 0.72, 0.024 * S], [0, 0.026 * S]
  ], 24);
  const cremaMesh = makeMesh('coffee_crema_cap', cremaGeo, matCrema);
  cremaMesh.position.set(0, L.coffeeTopY - 0.004 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  // Borosilicate glass carafe & pouring spout (+X)
  const glassGeo = makeLatheProfile([
    [0, 0], [L.rCarafe - 0.014 * S, 0], [L.rCarafe, 0.022 * S],
    [L.rCarafe, L.carafeH - 0.030 * S], [L.rCarafe + 0.010 * S, L.carafeH - 0.006 * S],
    [L.rCarafe + 0.006 * S, L.carafeH], [0, L.carafeH]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('carafe_glass_body', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.carafeBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const spoutPts = [
    [-0.032 * S, 0.032 * S], [0.048 * S, 0.044 * S],
    [0.068 * S, 0.018 * S], [0.022 * S, -0.048 * S], [-0.032 * S, -0.036 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutPts, 0.062 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });
  const spoutMesh = markNamedPart(makeMesh('carafe_pour_spout', spoutGeo, matGlass, false));
  spoutMesh.position.set(L.rCarafe + 0.002 * S, L.carafeTopY - 0.036 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Structural clamping collars (always present to anchor handle cleanly)
  const collarTopY = L.carafeBotY + L.carafeH * 0.80;
  const collarBotY = L.carafeBotY + L.carafeH * 0.16;
  const collarBandGeo = makeLatheProfile([
    [L.rCarafe + 0.005 * S, 0], [L.rCarafe + 0.017 * S, 0.005 * S],
    [L.rCarafe + 0.017 * S, 0.034 * S], [L.rCarafe + 0.005 * S, 0.039 * S],
    [L.rCarafe + 0.005 * S, 0]
  ], 28);
  const collarTop = markNamedPart(makeMesh('collar_band_top', collarBandGeo, matMetal));
  collarTop.position.set(0, collarTopY, 0);
  const collarBot = makeMesh('collar_band_bot', collarBandGeo, matMetal);
  collarBot.position.set(0, collarBotY, 0);
  animGroup.add(collarTop, collarBot);
  collarBandGeo.dispose();

  // Optional protective wrap-around metal cage
  if (hasProtectiveCage) {
    const collarMidY = L.carafeBotY + L.carafeH * 0.48;
    const midBandGeo = makeLatheProfile([
      [L.rCarafe + 0.005 * S, 0], [L.rCarafe + 0.016 * S, 0.004 * S],
      [L.rCarafe + 0.016 * S, 0.026 * S], [L.rCarafe + 0.005 * S, 0.030 * S],
      [L.rCarafe + 0.005 * S, 0]
    ], 28);
    const midBand = markNamedPart(makeMesh('cage_band_mid', midBandGeo, matMetal));
    midBand.position.set(0, collarMidY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const ribH = (collarTopY + 0.036 * S) - (L.carafeBotY + 0.016 * S);
    const ribMidY = (L.carafeBotY + 0.016 * S) + ribH * 0.5;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, ribH, 0.016 * S, 0.005 * S, 2, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const ribAngles = [
      ['fl', Math.PI * 0.25],
      ['fr', -Math.PI * 0.25],
      ['bl', Math.PI * 0.75],
      ['br', -Math.PI * 0.75]
    ];
    for (const [tag, ang] of ribAngles) {
      const rRib = L.rCarafe + 0.012 * S;
      const rib = makeMesh(`cage_rib_${tag}`, ribGeo, matMetal);
      rib.position.set(Math.sin(ang) * rRib, ribMidY, Math.cos(ang) * rRib);
      rib.rotation.y = ang;
      animGroup.add(rib);

      const rRiv = L.rCarafe + 0.021 * S;
      const riv = makeMesh(`cage_rivet_${tag}`, rivetGeo, matSteel);
      riv.position.set(Math.sin(ang) * rRiv, collarMidY + 0.015 * S, Math.cos(ang) * rRiv);
      animGroup.add(riv);
    }
    const handleSpine = makeMesh('cage_spine_handle', ribGeo, matMetal);
    handleSpine.position.set(-(L.rCarafe + 0.012 * S), ribMidY, 0);
    handleSpine.rotation.y = Math.PI / 2;
    animGroup.add(handleSpine);
    ribGeo.dispose();
    rivetGeo.dispose();
  }

  // Ergonomic sculpted wooden handle (-X side)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, 2.6));
  const brkTop = markNamedPart(makeMesh('handle_bracket_top', bracketGeo, matMetal));
  brkTop.position.set(-(L.rCarafe + 0.032 * S), collarTopY + 0.019 * S, 0);
  const brkBot = makeMesh('handle_bracket_bot', bracketGeo, matMetal);
  brkBot.position.set(-(L.rCarafe + 0.032 * S), collarBotY + 0.019 * S, 0);
  animGroup.add(brkTop, brkBot);
  bracketGeo.dispose();

  const hTopY = collarTopY + 0.019 * S;
  const hBotY = collarBotY + 0.019 * S;
  const hMidY = (hTopY + hBotY) * 0.5;
  const hOuterX = -(L.rCarafe + 0.168 * S);
  const handlePts = [
    [-(L.rCarafe + 0.042 * S), hTopY, 0],
    [-(L.rCarafe + 0.125 * S), hTopY + 0.012 * S, 0],
    [hOuterX, hTopY - 0.055 * S, 0],
    [hOuterX - 0.008 * S, hMidY, 0],
    [hOuterX + 0.006 * S, hBotY + 0.055 * S, 0],
    [-(L.rCarafe + 0.120 * S), hBotY - 0.006 * S, 0],
    [-(L.rCarafe + 0.042 * S), hBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [
    0.018 * S, 0.022 * S, 0.025 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.017 * S
  ], 24, 10, { profile: 'strap', aspect: 0.72, widthHint: [0, 0, 1], capEnds: true });
  const handleMesh = markNamedPart(makeMesh('handle_grip_arch', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.046 * S, 0.008 * S, 2, 2.5));
  const thumbRest = makeMesh('handle_thumb_rest', bolsterGeo, matMetal);
  thumbRest.position.set(-(L.rCarafe + 0.112 * S), hTopY + 0.022 * S, 0);
  thumbRest.rotation.z = 0.22;
  animGroup.add(thumbRest);
  bolsterGeo.dispose();

  // Domed barista lid assembly
  const lidRimGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCarafe - 0.016 * S, -0.022 * S], [L.rCarafe - 0.012 * S, 0],
    [L.rCarafe + 0.016 * S, 0], [L.rCarafe + 0.018 * S, 0.020 * S],
    [L.rCarafe + 0.008 * S, 0.028 * S], [0, 0.028 * S]
  ], 28);
  const lidRim = markNamedPart(makeMesh('lid_rim_collar', lidRimGeo, matMetal));
  lidRim.position.set(0, L.carafeTopY - 0.004 * S, 0);
  animGroup.add(lidRim);
  lidRimGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, 0], [L.rCarafe + 0.006 * S, 0], [L.rCarafe - 0.018 * S, L.lidDomeH * 0.42],
    [L.rCarafe * 0.62, L.lidDomeH * 0.80], [0.056 * S, L.lidDomeH], [0, L.lidDomeH]
  ], 28);
  const lidDome = markNamedPart(makeMesh('lid_dome_cap', lidDomeGeo, matMetal));
  lidDome.position.set(0, L.carafeTopY + 0.016 * S, 0);
  animGroup.add(lidDome);
  lidDomeGeo.dispose();

  const spoutGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.056 * S, 0.006 * S, 2, 2.6));
  const spoutGuard = makeMesh('lid_spout_guard', spoutGuardGeo, matSteel);
  spoutGuard.position.set(L.rCarafe + 0.012 * S, L.carafeTopY + 0.006 * S, 0);
  animGroup.add(spoutGuard);
  spoutGuardGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.024 * S],
    [0.024 * S, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const bushing = makeMesh('lid_rod_bushing', bushingGeo, matSteel);
  bushing.position.set(0, L.lidTopY - 0.004 * S, 0);
  animGroup.add(bushing);
  bushingGeo.dispose();

  // Articulated prismatic plunger assembly (zeroed rest pose)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.lidTopY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    defaultOpenRatio: plungerPress
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -plungerPress * L.plungerTravel, 0]
  });

  const filterLocalY = L.filterTopY - L.lidTopY;
  const rodGeo = makeLatheProfile([
    [0, filterLocalY - 0.022 * S], [L.rRod, filterLocalY - 0.022 * S],
    [L.rRod, L.knobBotLocalY + 0.020 * S], [0, L.knobBotLocalY + 0.020 * S]
  ], 14);
  const rodMesh = markNamedPart(makeMesh('plunger_rod', rodGeo, matSteel));
  plungerOffset.add(rodMesh);
  rodGeo.dispose();

  const knobCollarGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const knobCollar = makeMesh('plunger_knob_collar', knobCollarGeo, matMetal);
  knobCollar.position.set(0, L.knobBotLocalY - 0.016 * S, 0);
  plungerOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.56, 0], [L.rKnob, L.knobH * 0.42],
    [L.rKnob * 0.96, L.knobH * 0.80], [L.rKnob * 0.72, L.knobH], [0, L.knobH]
  ], 24);
  const knobMesh = markNamedPart(makeMesh('plunger_knob', knobGeo, matHandle));
  knobMesh.position.set(0, L.knobBotLocalY, 0);
  plungerOffset.add(knobMesh);
  knobGeo.dispose();

  const matKnobEmblem = makeCanvasDecal('mat_fp_knob_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2A1D15';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E6D3';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FP', cx, cy + 2, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });
  const emblemDia = L.rKnob * 1.24;
  mountSurfaceDecal('plunger_knob_emblem', knobMesh, matKnobEmblem, [emblemDia, emblemDia], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plungerOffset
  });

  // Internal filter disc, spiral retainer & bottom nut
  const crossPlateGeo = makeLatheProfile([
    [0, 0], [L.rFilter * 0.88, 0], [L.rFilter * 0.90, 0.012 * S],
    [L.rFilter * 0.42, 0.022 * S], [0, 0.022 * S]
  ], 22);
  const crossPlate = markNamedPart(makeMesh('filter_cross_plate', crossPlateGeo, matSteel));
  crossPlate.position.set(0, filterLocalY + 0.006 * S, 0);
  plungerOffset.add(crossPlate);
  crossPlateGeo.dispose();

  const meshDiscGeo = makeLatheProfile([
    [0, 0], [L.rFilter, 0], [L.rFilter, 0.010 * S], [0, 0.010 * S]
  ], 24);
  const meshDisc = makeMesh('filter_mesh_disc', meshDiscGeo, matMetal);
  meshDisc.position.set(0, filterLocalY - 0.006 * S, 0);
  plungerOffset.add(meshDisc);
  meshDiscGeo.dispose();

  const spiralGeo = new THREE.TorusGeometry(L.rFilter - 0.006 * S, 0.008 * S, 8, 24);
  const spiralRing = makeMesh('filter_spiral_ring', spiralGeo, matSteel);
  spiralRing.rotation.x = Math.PI / 2;
  spiralRing.position.set(0, filterLocalY + 0.002 * S, 0);
  plungerOffset.add(spiralRing);
  spiralGeo.dispose();

  const nutGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const bottomNut = makeMesh('filter_bottom_nut', nutGeo, matSteel);
  bottomNut.position.set(0, filterLocalY - 0.022 * S, 0);
  plungerOffset.add(bottomNut);
  nutGeo.dispose();

  // Sockets & analytical collider
  addSocket('label_anchor', plungerOffset, [0, L.knobTopLocalY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('spout_fx', animGroup, [L.rCarafe + 0.064 * S, L.carafeTopY - 0.012 * S, 0], [0, Math.PI / 2, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_french_press_main',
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