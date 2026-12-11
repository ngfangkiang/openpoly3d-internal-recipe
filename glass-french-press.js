// Asset: glass_french_press | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial borosilicate glass French press with articulated plunger, sculpted walnut handle, and display plinth.

export const meta = {
  id: 'glass_french_press',
  name: 'Glass French Press',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'interactive_plunger', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'coffee', 'french_press', 'glass', 'kitchen', 'barista', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Upper callout anchor for product specification label or AR badge',
    pour_spout_fx: 'Front-right pouring lip anchor for steam or coffee pour VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_walnut',
      options: ['copper_walnut', 'brushed_chrome', 'matte_obsidian']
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
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'ribbed_frame',
      options: ['ribbed_frame', 'minimal_collar']
    },
    plungeAmount: {
      type: 'number',
      group: 'state',
      default: 0.20,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Copper & Walnut Press',
      values: { colorway: 'copper_walnut', accentColor: '', carafeHeight: 0.78, cageStyle: 'ribbed_frame', plungeAmount: 0.20, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome 4-Cup',
      values: { colorway: 'brushed_chrome', accentColor: '', carafeHeight: 0.62, cageStyle: 'minimal_collar', plungeAmount: 0.85, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Artisan 12-Cup',
      values: { colorway: 'copper_walnut', accentColor: '', carafeHeight: 0.96, cageStyle: 'ribbed_frame', plungeAmount: 0.0, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Obsidian Barista Night',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', carafeHeight: 0.82, cageStyle: 'ribbed_frame', plungeAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Obsidian Collar',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', carafeHeight: 0.74, cageStyle: 'minimal_collar', plungeAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pour_over_gooseneck_kettle',
    'ceramic_espresso_cup_set',
    'manual_burr_coffee_grinder',
    'artisan_wooden_serving_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_walnut', 'brushed_chrome', 'matte_obsidian'], 'copper_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carafeHeight = clamp(options.carafeHeight, 0.62, 0.96, 0.78);
  const cageStyle = pick(options.cageStyle, ['ribbed_frame', 'minimal_collar'], 'ribbed_frame');
  const plungeAmount = clamp(options.plungeAmount, 0.0, 1.0, 0.20);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, carafeHeight, cageStyle, plungeAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    copper_walnut:  { metal: '#C97B4B', steel: '#C8D2DC', wood: '#6E4528', plinth: '#262930', glass: '#DCF2FA', glow: '#FF9E2C' },
    brushed_chrome: { metal: '#B8C4D0', steel: '#D8E2EC', wood: '#9C6B3F', plinth: '#2B303A', glass: '#E2F5FC', glow: '#00E5FF' },
    matte_obsidian: { metal: '#343A44', steel: '#B2BECB', wood: '#4A3426', plinth: '#1E222A', glass: '#D4ECF8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.022 * S;
  const plinthH = 0.095 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.305 * S;
  const baseY = footH + plinthH - 0.008 * S;
  const rCarafe = 0.195 * S;
  const glassThick = 0.012 * S;
  const rInner = rCarafe - glassThick;
  const rBaseOuter = rCarafe + 0.024 * S;
  const baseCradleH = 0.088 * S;
  const carafeBotY = baseY + baseCradleH * 0.44;
  const carafeH = carafeHeight * S;
  const carafeTopY = carafeBotY + carafeH;
  const lidH = 0.068 * S;
  const plungerPivotY = carafeTopY + lidH;
  const maxPlunge = carafeH * 0.44;
  const liquidTopY = carafeBotY + carafeH * 0.68;
  const collarY = carafeTopY - 0.115 * S;
  const midBandY = carafeBotY + carafeH * 0.42;

  const L = strictLayout({
    S, footH, plinthH, rPlinthBot, rPlinthTop, baseY, rCarafe, glassThick, rInner,
    rBaseOuter, baseCradleH, carafeBotY, carafeH, carafeTopY, lidH, plungerPivotY,
    maxPlunge, liquidTopY, collarY, midBandY
  });

  const matMetal = makeMat('mat_press_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_press_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matWood = makeMat('mat_press_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matPlinth = makeMat('mat_press_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_press_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
  });
  const matCoffee = makeMat('mat_press_coffee', 'primary_surface', {
    color: '#3A1D0E', roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy', hdrClearcoat: 0.85
  });
  const matCrema = makeMat('mat_press_crema', 'secondary_trim', {
    color: '#C78848', roughness: 0.56, metalness: 0.02
  });
  const matGrounds = makeMat('mat_press_grounds', 'stone_mineral', {
    color: '#2A170D', roughness: 0.90, metalness: 0.02
  });
  const matGlow = makeMat('mat_press_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_press_metal) matByName.mat_press_metal.color.set(p.metal);
    if (matByName.mat_press_steel) matByName.mat_press_steel.color.set(p.steel);
    if (matByName.mat_press_wood) matByName.mat_press_wood.color.set(p.wood);
    if (matByName.mat_press_plinth) matByName.mat_press_plinth.color.set(p.plinth);
    if (matByName.mat_press_glass) matByName.mat_press_glass.color.set(p.glass);
    if (matByName.mat_press_glow) {
      matByName.mat_press_glow.color.set(gHex);
      setDayEmissive(matByName.mat_press_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_press_glow, gHex, 1.45);
    }
    if (matByName.mat_press_plaque_decal) {
      setDayEmissive(matByName.mat_press_plaque_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_press_plaque_decal, gHex, 1.15);
    }
  });

  // 1. Showcase Plinth, Feet, LED Accent Ring & Front Spec Plaque
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthBot * 0.96, 0],
    [L.rPlinthBot, 0.012 * S],
    [L.rPlinthBot * 0.99, L.plinthH * 0.34],
    [L.rPlinthBot * 0.955, L.plinthH * 0.40],
    [L.rPlinthBot * 0.955, L.plinthH * 0.48],
    [L.rPlinthTop + 0.012 * S, L.plinthH * 0.56],
    [L.rPlinthTop, L.plinthH * 0.88],
    [L.rPlinthTop - 0.014 * S, L.plinthH],
    [L.rBaseOuter + 0.014 * S, L.plinthH],
    [L.rBaseOuter + 0.008 * S, L.plinthH - 0.010 * S],
    [0, L.plinthH - 0.010 * S]
  ], 32);
  const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (const [fi, angDeg] of [[1, 45], [2, 135], [3, 225], [4, 315]]) {
    const rad = (angDeg * Math.PI) / 180;
    const foot = makeMesh(`plinth_foot_${fi}`, footGeo, matMetal);
    foot.position.set(Math.cos(rad) * (L.rPlinthBot * 0.72), L.footH * 0.5, Math.sin(rad) * (L.rPlinthBot * 0.72));
    foot.rotation.y = -rad;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rPlinthBot * 0.968, 0.0065 * S, 8, 36);
  const ledRing = makeMesh('plinth_led_ring', ledRingGeo, matGlow, false);
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.footH + L.plinthH * 0.44, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('plinth_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.012 * S, [0, -0.004 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_press_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FRENCH PRESS · 1000ML', 32, 68, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('BOROSILICATE · 8-CUP BREW', 32, 114, w - 64);
    ctx2d.fillStyle = '#3B4252';
    ctx2d.fillRect(32, 134, w - 64, 14);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(32, 134, (w - 64) * 0.72, 14);
  }, {
    width: 512, height: 176, transparent: false, roughness: 0.30, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaqueDecal, [0.215 * S, 0.054 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. French Press Base Cradle & Heat Pad
  const basePadGeo = makeLatheProfile([
    [0, 0], [L.rBaseOuter * 0.94, 0], [L.rBaseOuter * 0.96, 0.012 * S], [0, 0.012 * S]
  ], 28);
  const basePad = makeMesh('press_base_pad', basePadGeo, matPlinth);
  basePad.position.set(0, L.baseY, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const cradleGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseOuter + 0.014 * S, 0],
    [L.rBaseOuter + 0.016 * S, 0.018 * S],
    [L.rBaseOuter + 0.004 * S, 0.042 * S],
    [L.rBaseOuter, L.baseCradleH - 0.012 * S],
    [L.rCarafe + 0.006 * S, L.baseCradleH],
    [L.rCarafe - 0.002 * S, L.baseCradleH - 0.008 * S],
    [L.rCarafe - 0.002 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 32);
  const cradleMesh = markNamedPart(makeMesh('press_base_cradle', cradleGeo, matMetal));
  cradleMesh.position.set(0, L.baseY + 0.008 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 3. Inner Coffee Grounds, Glossy Coffee Liquid & Crema Foam
  const groundsH = 0.072 * S;
  const groundsGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.008 * S, 0],
    [L.rInner - 0.008 * S, groundsH * 0.82],
    [L.rInner - 0.022 * S, groundsH],
    [0, groundsH + 0.006 * S]
  ], 24);
  const groundsMesh = markNamedPart(makeMesh('coffee_grounds_bed', groundsGeo, matGrounds));
  groundsMesh.position.set(0, L.carafeBotY + 0.014 * S, 0);
  animGroup.add(groundsMesh);
  groundsGeo.dispose();

  const liquidBotY = L.carafeBotY + groundsH + 0.008 * S;
  const liquidH = Math.max(0.12 * S, L.liquidTopY - liquidBotY);
  const liquidGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.006 * S, 0],
    [L.rInner - 0.006 * S, liquidH],
    [0, liquidH]
  ], 28);
  const liquidMesh = markNamedPart(makeMesh('coffee_liquid_body', liquidGeo, matCoffee));
  liquidMesh.position.set(0, liquidBotY, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const cremaGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.007 * S, 0],
    [L.rInner - 0.009 * S, 0.014 * S],
    [L.rInner * 0.65, 0.020 * S],
    [0, 0.022 * S]
  ], 28);
  const cremaMesh = markNamedPart(makeMesh('coffee_crema_layer', cremaGeo, matCrema));
  cremaMesh.position.set(0, L.liquidTopY + 0.004 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  // 4. Borosilicate Glass Carafe, Sculpted Pour Spout & Measurement Scale Decal
  const carafeGeo = makeLatheProfile([
    [0, 0],
    [L.rCarafe - 0.018 * S, 0],
    [L.rCarafe, 0.024 * S],
    [L.rCarafe, L.carafeH - 0.028 * S],
    [L.rCarafe + 0.008 * S, L.carafeH - 0.006 * S],
    [L.rCarafe + 0.002 * S, L.carafeH],
    [L.rInner, L.carafeH - 0.006 * S],
    [L.rInner, 0.022 * S],
    [0, 0.016 * S]
  ], 36);
  const carafeMesh = markNamedPart(makeMesh('carafe_glass_wall', carafeGeo, matGlass, false));
  carafeMesh.position.set(0, L.carafeBotY, 0);
  animGroup.add(carafeMesh);
  carafeGeo.dispose();

  const spoutPath = [
    [L.rCarafe - 0.014 * S, L.carafeTopY - 0.036 * S, 0],
    [L.rCarafe + 0.024 * S, L.carafeTopY - 0.016 * S, 0],
    [L.rCarafe + 0.062 * S, L.carafeTopY + 0.005 * S, 0]
  ];
  const spoutStations = [
    { t: 0.0, profile: 'd_trim', scaleX: 0.026 * S, scaleY: 0.044 * S },
    { t: 0.55, profile: 'd_trim', scaleX: 0.020 * S, scaleY: 0.032 * S },
    { t: 1.0, profile: 'd_trim', scaleX: 0.012 * S, scaleY: 0.018 * S }
  ];
  const spoutGeo = makeLoftSurface(spoutPath, spoutStations, {
    tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
  });
  const spoutMesh = markNamedPart(makeMesh('carafe_pour_spout', spoutGeo, matGlass, false));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_press_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 250, 240, 0.92)';
    ctx2d.fillStyle = 'rgba(255, 250, 240, 0.95)';
    ctx2d.lineWidth = 5;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    const marks = [['8 CUP', 0.16], ['6 CUP', 0.38], ['4 CUP', 0.60], ['2 CUP', 0.82]];
    for (const [label, frac] of marks) {
      const y = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(28, y);
      ctx2d.lineTo(108, y);
      ctx2d.stroke();
      ctx2d.fillText(label, 120, y + 10, w - 136);
    }
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const yMid = h * (0.27 + i * 0.22);
      ctx2d.beginPath();
      ctx2d.moveTo(52, yMid);
      ctx2d.lineTo(108, yMid);
      ctx2d.stroke();
    }
  }, { width: 256, height: 512, transparent: true, alphaTest: 0.12, roughness: 0.26, metalness: 0.10 });
  mountSurfaceDecal('carafe_scale_decal', carafeMesh, matScaleDecal, [0.115 * S, L.carafeH * 0.52], {
    face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 5. Metal Frame Collar, Spine & Conditional Ribbed Cage
  const rCollarIn = L.rCarafe + 0.003 * S;
  const rCollarOut = L.rCarafe + 0.019 * S;
  const collarGeo = makeLatheProfile([
    [rCollarIn, 0],
    [rCollarOut - 0.004 * S, 0],
    [rCollarOut, 0.006 * S],
    [rCollarOut, 0.042 * S],
    [rCollarOut - 0.004 * S, 0.048 * S],
    [rCollarIn, 0.048 * S],
    [rCollarIn, 0]
  ], 32);
  const topCollar = markNamedPart(makeMesh('cage_top_collar', collarGeo, matMetal));
  topCollar.position.set(0, L.collarY, 0);
  animGroup.add(topCollar);
  collarGeo.dispose();

  const spineH = (L.collarY + 0.044 * S) - (L.baseY + 0.024 * S);
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, spineH, 0.058 * S, 0.007 * S, 2, 2.5));
  const spineMesh = markNamedPart(makeMesh('cage_handle_spine', spineGeo, matMetal));
  spineMesh.position.set(-(L.rCarafe + 0.012 * S), L.baseY + 0.024 * S + spineH * 0.5, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [si, ry] of [[1, L.collarY + 0.024 * S], [2, L.baseY + L.baseCradleH * 0.62]]) {
    const sr = makeMesh(`spine_rivet_${si}`, rivetGeo, matSteel);
    sr.position.set(-(L.rCarafe + 0.025 * S), ry, 0);
    animGroup.add(sr);
  }

  if (cageStyle === 'ribbed_frame') {
    const midBandGeo = makeLatheProfile([
      [rCollarIn, 0],
      [rCollarOut - 0.005 * S, 0],
      [rCollarOut - 0.002 * S, 0.005 * S],
      [rCollarOut - 0.002 * S, 0.027 * S],
      [rCollarOut - 0.005 * S, 0.032 * S],
      [rCollarIn, 0.032 * S],
      [rCollarIn, 0]
    ], 32);
    const midBand = markNamedPart(makeMesh('cage_mid_band', midBandGeo, matMetal));
    midBand.position.set(0, L.midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const ribH = (L.collarY + 0.036 * S) - (L.baseY + 0.028 * S);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, ribH, 0.024 * S, 0.005 * S, 2, 2.5));
    for (const [ri, deg] of [[1, 46], [2, 134], [3, 226], [4, 314]]) {
      const ang = (deg * Math.PI) / 180;
      const rib = makeMesh(`cage_rib_${ri}`, ribGeo, matMetal);
      rib.position.set(Math.cos(ang) * (L.rCarafe + 0.011 * S), L.baseY + 0.028 * S + ribH * 0.5, Math.sin(ang) * (L.rCarafe + 0.011 * S));
      rib.rotation.y = -ang;
      animGroup.add(rib);

      const rTop = makeMesh(`cage_rivet_top_${ri}`, rivetGeo, matSteel);
      rTop.position.set(Math.cos(ang) * (L.rCarafe + 0.021 * S), L.collarY + 0.024 * S, Math.sin(ang) * (L.rCarafe + 0.021 * S));
      const rBot = makeMesh(`cage_rivet_bot_${ri}`, rivetGeo, matSteel);
      rBot.position.set(Math.cos(ang) * (L.rCarafe + 0.022 * S), L.baseY + L.baseCradleH * 0.62, Math.sin(ang) * (L.rCarafe + 0.022 * S));
      animGroup.add(rTop, rBot);
    }
    ribGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Sculpted Ergonomic Arched Handle (Mounted on -X)
  const hTopY = L.collarY + 0.022 * S;
  const hBotY = L.baseY + L.baseCradleH + 0.065 * S;
  const hMidY = (hTopY + hBotY) * 0.5;
  const hOutX = -(L.rCarafe + 0.145 * S);

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.046 * S, 0.008 * S, 2, 2.5));
  const upperBracket = markNamedPart(makeMesh('handle_upper_bracket', bracketGeo, matMetal));
  upperBracket.position.set(-(L.rCarafe + 0.026 * S), hTopY, 0);
  const lowerBracket = markNamedPart(makeMesh('handle_lower_bracket', bracketGeo, matMetal));
  lowerBracket.position.set(-(L.rCarafe + 0.026 * S), hBotY, 0);
  animGroup.add(upperBracket, lowerBracket);
  bracketGeo.dispose();

  const handlePts = [
    [-(L.rCarafe + 0.032 * S), hTopY, 0],
    [-(L.rCarafe + 0.098 * S), hTopY + 0.008 * S, 0],
    [hOutX, hTopY - 0.048 * S, 0],
    [hOutX - 0.008 * S, hMidY, 0],
    [hOutX + 0.006 * S, hBotY + 0.045 * S, 0],
    [-(L.rCarafe + 0.092 * S), hBotY - 0.006 * S, 0],
    [-(L.rCarafe + 0.032 * S), hBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.020 * S, 0.022 * S, 0.023 * S, 0.021 * S, 0.019 * S, 0.018 * S], 28, 12, {
    profile: 'strap', aspect: 0.62, widthHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('handle_arch_grip', handleGeo, matWood));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbRestGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.032 * S, 0.007 * S, 2, 2.4);
  const thumbRest = makeMesh('handle_thumb_rest', thumbRestGeo, matMetal);
  thumbRest.position.set(-(L.rCarafe + 0.088 * S), hTopY + 0.024 * S, 0);
  thumbRest.rotation.z = 0.16;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // 7. Domed Filter Lid, Bezel, Spout Guard & Stem Grommet
  const lidDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rCarafe + 0.010 * S, 0],
    [L.rCarafe + 0.014 * S, 0.018 * S],
    [L.rCarafe * 0.88, 0.038 * S],
    [L.rCarafe * 0.56, L.lidH - 0.010 * S],
    [0.036 * S, L.lidH],
    [0, L.lidH]
  ], 32);
  const lidDome = markNamedPart(makeMesh('lid_dome_shell', lidDomeGeo, matMetal));
  lidDome.position.set(0, L.carafeTopY - 0.006 * S, 0);
  animGroup.add(lidDome);
  lidDomeGeo.dispose();

  const lidBezelGeo = new THREE.TorusGeometry(L.rCarafe + 0.013 * S, 0.008 * S, 8, 32);
  const lidBezel = makeMesh('lid_rim_bezel', lidBezelGeo, matSteel);
  lidBezel.rotation.x = Math.PI * 0.5;
  lidBezel.position.set(0, L.carafeTopY + 0.008 * S, 0);
  animGroup.add(lidBezel);
  lidBezelGeo.dispose();

  const spoutGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.048 * S, 0.006 * S, 2, 2.5));
  const spoutGuard = makeMesh('lid_spout_guard', spoutGuardGeo, matSteel);
  spoutGuard.position.set(L.rCarafe + 0.004 * S, L.carafeTopY - 0.014 * S, 0);
  animGroup.add(spoutGuard);
  spoutGuardGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.016 * S], [0.019 * S, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const grommetMesh = markNamedPart(makeMesh('lid_stem_grommet', grommetGeo, matSteel));
  grommetMesh.position.set(0, L.carafeTopY + L.lidH - 0.006 * S, 0);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  // 8. Articulated Plunger Assembly (Zeroed Prismatic Slide Joint)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerPivotY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.maxPlunge, 0] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: plungeAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -plungeAmount * L.maxPlunge, 0]
  });

  const yKnobBase = L.maxPlunge + 0.042 * S;
  const yFilterLocal = -(L.lidH + L.carafeH * 0.28);
  const rodLen = (yKnobBase + 0.020 * S) - (yFilterLocal - 0.016 * S);

  const rodGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, rodLen], [0, rodLen]
  ], 14);
  const rodMesh = markNamedPart(makeMesh('plunger_rod', rodGeo, matSteel));
  rodMesh.position.set(0, yFilterLocal - 0.016 * S, 0);
  plungerOffset.add(rodMesh);
  rodGeo.dispose();

  const knobCollarGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], 20);
  const knobCollar = makeMesh('plunger_knob_collar', knobCollarGeo, matMetal);
  knobCollar.position.set(0, yKnobBase - 0.014 * S, 0);
  plungerOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.048 * S, 0.018 * S],
    [0.052 * S, 0.036 * S],
    [0.044 * S, 0.054 * S],
    [0.022 * S, 0.064 * S],
    [0, 0.066 * S]
  ], 24);
  const finialKnob = markNamedPart(makeMesh('plunger_finial_knob', finialGeo, matWood));
  finialKnob.position.set(0, yKnobBase + 0.008 * S, 0);
  plungerOffset.add(finialKnob);
  finialGeo.dispose();

  const spiralPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.018 * S, 0],
    [L.rInner - 0.014 * S, 0.008 * S],
    [L.rInner - 0.024 * S, 0.016 * S],
    [0.028 * S, 0.018 * S],
    [0, 0.022 * S]
  ], 28);
  const spiralPlate = markNamedPart(makeMesh('plunger_spiral_plate', spiralPlateGeo, matSteel));
  spiralPlate.position.set(0, yFilterLocal, 0);
  plungerOffset.add(spiralPlate);
  spiralPlateGeo.dispose();

  const meshSpringGeo = new THREE.TorusGeometry(L.rInner - 0.016 * S, 0.008 * S, 8, 28);
  const meshSpring = makeMesh('plunger_mesh_filter', meshSpringGeo, matSteel);
  meshSpring.rotation.x = Math.PI * 0.5;
  meshSpring.position.set(0, yFilterLocal + 0.004 * S, 0);
  plungerOffset.add(meshSpring);
  meshSpringGeo.dispose();

  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.014 * S, 6)));
  const filterNut = makeMesh('plunger_filter_nut', nutGeo, matMetal);
  filterNut.position.set(0, yFilterLocal - 0.010 * S, 0);
  plungerOffset.add(filterNut);
  nutGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.plungerPivotY + L.maxPlunge + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pour_spout_fx', animGroup, [L.rCarafe + 0.068 * S, L.carafeTopY + 0.010 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, plaqueBezel], {
    name: 'col_press_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cradleMesh, carafeMesh, handleMesh, lidDome], {
    name: 'col_press_carafe',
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