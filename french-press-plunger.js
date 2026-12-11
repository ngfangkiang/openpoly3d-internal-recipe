// Asset: french_press_plunger | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Prismatic Plunger Mechanism

export const meta = {
  id: 'french_press_plunger',
  name: 'French Press Coffee Plunger',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'prismatic_plunger', 'customizable_colorway'],
  sceneTags: ['coffee', 'french_press', 'plunger', 'kitchenware', 'cafe', 'product', 'glass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top showcase callout anchor above plunger knob for UI labels or product specs',
    pour_spout_fx: 'Pouring spout tip on +X for coffee stream or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_walnut',
      options: ['copper_walnut', 'matte_obsidian', 'brushed_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carafeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.76,
      step: 0.04
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plungeDepth: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper Atelier Press',
      values: { colorway: 'copper_walnut', accentColor: '', carafeHeight: 0.62, hasPedestal: true, plungeDepth: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome 3-Cup',
      values: { colorway: 'brushed_chrome', accentColor: '', carafeHeight: 0.50, hasPedestal: false, plungeDepth: 0.9, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cafe 8-Cup',
      values: { colorway: 'copper_walnut', accentColor: '', carafeHeight: 0.76, hasPedestal: true, plungeDepth: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Night Brew',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', carafeHeight: 0.62, hasPedestal: true, plungeDepth: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Minimal Carafe',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', carafeHeight: 0.70, hasPedestal: false, plungeDepth: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pour_over_gooseneck_kettle',
    'ceramic_espresso_cup_saucer',
    'burr_coffee_grinder',
    'artisan_coffee_bean_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_walnut', 'matte_obsidian', 'brushed_chrome'], 'copper_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carafeHeight = clamp(options.carafeHeight, 0.50, 0.76, 0.62);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const plungeDepth = clamp(options.plungeDepth, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, carafeHeight, hasPedestal, plungeDepth, nightMode, scale: S
  });

  const PALETTES = {
    copper_walnut:  { metal: '#C87D4B', steel: '#CFD8E2', wood: '#7A4C2A', rubber: '#262930', glass: '#D8EEF8', glow: '#FF9E2C' },
    matte_obsidian: { metal: '#30353E', steel: '#B8C4D0', wood: '#5C3A21', rubber: '#1D2026', glass: '#CFE6F2', glow: '#00E5FF' },
    brushed_chrome: { metal: '#C2CCD6', steel: '#DCE4EC', wood: '#8B5A32', rubber: '#2A2F38', glass: '#DFF2FA', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rPedestal = 0.285 * S;
  const pedestalH = hasPedestal ? 0.072 * S : 0;
  const footH = 0.022 * S;
  const pressBaseY = hasPedestal ? pedestalH - 0.008 * S : 0;
  const cradleBotY = pressBaseY + footH;
  const cradleH = 0.088 * S;
  const rCarafe = 0.185 * S;
  const rGlass = rCarafe - 0.007 * S;
  const rCoffee = rGlass - 0.015 * S;
  const rFilter = rGlass - 0.017 * S;
  const carafeBotY = cradleBotY + 0.016 * S;
  const carafeH = carafeHeight * S;
  const carafeTopY = carafeBotY + carafeH;
  const lidH = 0.078 * S;
  const lidTopY = carafeTopY + lidH;
  const bushingH = 0.030 * S;
  const rRod = 0.011 * S;
  const rKnob = 0.056 * S;
  const plungeStroke = Math.max(0.24 * S, carafeH - 0.215 * S);
  const knobLocalY = plungeStroke + bushingH + 0.022 * S;
  const filterLocalY = -(lidH + 0.125 * S);
  const upperBandY = carafeTopY - 0.078 * S;
  const lowerBandY = cradleBotY + cradleH * 0.56;

  const L = strictLayout({
    S, rPedestal, pedestalH, footH, pressBaseY, cradleBotY, cradleH,
    rCarafe, rGlass, rCoffee, rFilter, carafeBotY, carafeH, carafeTopY,
    lidH, lidTopY, bushingH, rRod, rKnob, plungeStroke, knobLocalY,
    filterLocalY, upperBandY, lowerBandY
  });

  const matMetal = makeMat('mat_fp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_fp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matWood = makeMat('mat_fp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matRubber = makeMat('mat_fp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
  });
  const matCoffee = makeMat('mat_fp_coffee', 'primary_surface', {
    color: '#2B150B', roughness: 0.12, metalness: 0.06, hdrClearcoat: 0.85
  });
  const matCrema = makeMat('mat_fp_crema', 'primary_surface', {
    color: '#C78A4A', roughness: 0.44, metalness: 0.02
  });
  const matGrounds = makeMat('mat_fp_grounds', 'stone_mineral', {
    color: '#22130C', roughness: 0.90, metalness: 0.0
  });
  const matGlow = makeMat('mat_fp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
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
    if (matByName.mat_fp_wood) matByName.mat_fp_wood.color.set(p.wood);
    if (matByName.mat_fp_rubber) matByName.mat_fp_rubber.color.set(p.rubber);
    if (matByName.mat_fp_glass) matByName.mat_fp_glass.color.set(p.glass);
    if (matByName.mat_fp_glow) {
      matByName.mat_fp_glow.color.set(g);
      setDayEmissive(matByName.mat_fp_glow, g, 0.22);
      setNightEmissive(matByName.mat_fp_glow, g, 1.45);
    }
  });

  if (hasPedestal) {
    const pedGeo = makeLatheProfile([
      [0, 0],
      [L.rPedestal * 0.94, 0],
      [L.rPedestal, 0.012 * S],
      [L.rPedestal, L.pedestalH - 0.014 * S],
      [L.rPedestal * 0.96, L.pedestalH],
      [L.rCarafe + 0.036 * S, L.pedestalH],
      [L.rCarafe + 0.024 * S, L.pedestalH - 0.010 * S],
      [0, L.pedestalH - 0.010 * S]
    ], 32);
    const pedestal = markNamedPart(makeMesh('press_coaster_pedestal', pedGeo, matWood));
    animGroup.add(pedestal);
    pedGeo.dispose();

    const pedFootGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const pf = makeMesh(`pedestal_pad_${i + 1}`, pedFootGeo, matRubber);
      pf.position.set(Math.cos(ang) * (L.rPedestal * 0.72), 0.008 * S, Math.sin(ang) * (L.rPedestal * 0.72));
      animGroup.add(pf);
    }
    pedFootGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'pedestal_brand_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.048 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness)),
      matMetal
    ));
    mountOnBounds(plaqueHousing, pedestal, '+z', 0.012 * S, [0, -0.004 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_fp_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#191412';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F7EFE6';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER PRESS', w * 0.5, h * 0.42, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('BOROSILICATE · 1000 ML', w * 0.5, h * 0.74, w - 56);
    }, {
      width: 512, height: 144, roughness: 0.30, metalness: 0.22,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('pedestal_brand_face', plaqueHousing, matPlaque, [0.155 * S, 0.036 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const baseFootGeo = makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bf = makeMesh(`press_base_foot_${i + 1}`, baseFootGeo, matRubber);
    bf.position.set(Math.cos(ang) * (L.rCarafe * 0.78), L.pressBaseY + L.footH * 0.5, Math.sin(ang) * (L.rCarafe * 0.78));
    animGroup.add(bf);
  }
  baseFootGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cradleBotY],
    [L.rCarafe * 0.90, L.cradleBotY],
    [L.rCarafe + 0.012 * S, L.cradleBotY + 0.016 * S],
    [L.rCarafe + 0.014 * S, L.cradleBotY + L.cradleH],
    [L.rCarafe - 0.004 * S, L.cradleBotY + L.cradleH],
    [L.rCarafe - 0.006 * S, L.cradleBotY + 0.022 * S],
    [0, L.cradleBotY + 0.022 * S]
  ], 32));
  const cradleMesh = markNamedPart(makeMesh('press_base_cradle', cradleGeo, matMetal));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const glowRing = makeMesh('press_warming_led_ring', new THREE.TorusGeometry(L.rCarafe + 0.013 * S, 0.0055 * S, 8, 32), matGlow, false);
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.cradleBotY + 0.020 * S, 0);
  animGroup.add(glowRing);

  const upperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCarafe - 0.002 * S, L.upperBandY - 0.022 * S],
    [L.rCarafe + 0.013 * S, L.upperBandY - 0.020 * S],
    [L.rCarafe + 0.013 * S, L.upperBandY + 0.020 * S],
    [L.rCarafe - 0.002 * S, L.upperBandY + 0.022 * S],
    [L.rCarafe - 0.002 * S, L.upperBandY - 0.022 * S]
  ], 32));
  const upperBand = markNamedPart(makeMesh('press_upper_cage_band', upperBandGeo, matMetal));
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  const ribSpanH = (L.upperBandY - L.lowerBandY) + 0.028 * S;
  const ribMidY = (L.upperBandY + L.lowerBandY) * 0.5;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, ribSpanH, 0.016 * S, 0.005 * S, 2, roleProfile.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (let i = 0; i < ribAngles.length; i++) {
    const ang = ribAngles[i];
    const rib = makeMesh(`press_cage_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(Math.cos(ang) * (L.rCarafe + 0.006 * S), ribMidY, Math.sin(ang) * (L.rCarafe + 0.006 * S));
    rib.rotation.y = -ang + Math.PI / 2;
    animGroup.add(rib);

    for (const [rTag, ry] of [['top', L.upperBandY], ['bot', L.lowerBandY]]) {
      const riv = makeMesh(`press_rib_rivet_${i + 1}_${rTag}`, rivetGeo, matSteel);
      riv.position.set(Math.cos(ang) * (L.rCarafe + 0.015 * S), ry, Math.sin(ang) * (L.rCarafe + 0.015 * S));
      animGroup.add(riv);
    }
  }
  ribGeo.dispose();

  const groundsH = 0.062 * S;
  const groundsGeo = makeLatheProfile([
    [0, L.carafeBotY + 0.012 * S],
    [L.rCoffee * 0.96, L.carafeBotY + 0.012 * S],
    [L.rCoffee, L.carafeBotY + 0.024 * S],
    [L.rCoffee, L.carafeBotY + groundsH],
    [L.rCoffee * 0.92, L.carafeBotY + groundsH + 0.006 * S],
    [0, L.carafeBotY + groundsH + 0.008 * S]
  ], 24);
  const groundsMesh = markNamedPart(makeMesh('press_coffee_grounds', groundsGeo, matGrounds));
  animGroup.add(groundsMesh);
  groundsGeo.dispose();

  const coffeeTopY = L.carafeBotY + L.carafeH * 0.74;
  const coffeeGeo = makeLatheProfile([
    [0, L.carafeBotY + groundsH + 0.002 * S],
    [L.rCoffee, L.carafeBotY + groundsH + 0.002 * S],
    [L.rCoffee, coffeeTopY - 0.014 * S],
    [L.rCoffee * 0.98, coffeeTopY],
    [0, coffeeTopY]
  ], 28);
  const coffeeMesh = markNamedPart(makeMesh('press_brewed_coffee', coffeeGeo, matCoffee));
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const cremaGeo = makeLatheProfile([
    [0, coffeeTopY - 0.004 * S],
    [L.rCoffee * 0.98, coffeeTopY - 0.004 * S],
    [L.rCoffee * 0.99, coffeeTopY + 0.012 * S],
    [L.rCoffee * 0.90, coffeeTopY + 0.020 * S],
    [0, coffeeTopY + 0.016 * S]
  ], 28);
  const cremaMesh = makeMesh('press_coffee_crema', cremaGeo, matCrema);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.carafeBotY],
    [L.rGlass * 0.88, L.carafeBotY],
    [L.rGlass, L.carafeBotY + 0.024 * S],
    [L.rGlass, L.carafeTopY - 0.016 * S],
    [L.rGlass + 0.010 * S, L.carafeTopY],
    [L.rGlass - 0.002 * S, L.carafeTopY + 0.006 * S],
    [L.rGlass - 0.010 * S, L.carafeTopY - 0.012 * S],
    [L.rGlass - 0.010 * S, L.carafeBotY + 0.028 * S],
    [0, L.carafeBotY + 0.016 * S]
  ], 32);
  const glassMesh = markNamedPart(makeMesh('press_glass_carafe', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_fp_gauge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 246, 232, 0.92)';
    ctx2d.fillStyle = 'rgba(255, 246, 232, 0.92)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, 34);
    ctx2d.lineTo(w * 0.34, h - 34);
    ctx2d.stroke();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    const marks = ['8 CUP', '6 CUP', '4 CUP', '2 CUP'];
    for (let i = 0; i < marks.length; i++) {
      const y = 62 + i * ((h - 124) / 3);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, y);
      ctx2d.lineTo(w * 0.44, y);
      ctx2d.stroke();
      ctx2d.fillText(marks[i], w * 0.49, y, w * 0.46);
    }
  }, { width: 256, height: 384, roughness: 0.22, metalness: 0.08, transparent: true });
  mountSurfaceDecal('press_carafe_gauge', glassMesh, matScaleDecal, [0.105 * S, L.carafeH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const spoutGeo = makeBeveledExtrude([
    [-0.010 * S, -0.042 * S],
    [0.068 * S, 0.018 * S],
    [0.058 * S, 0.032 * S],
    [-0.012 * S, 0.026 * S]
  ], 0.064 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const spoutMesh = markNamedPart(makeMesh('press_pouring_spout', spoutGeo, matGlass, false));
  spoutMesh.position.set(L.rGlass - 0.008 * S, L.carafeTopY - 0.024 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.072 * S, 0.008 * S, 2, roleProfile.smoothness));
  const spoutGuard = makeMesh('press_spout_guard_lip', spoutGuardGeo, matMetal);
  spoutGuard.position.set(L.rGlass + 0.018 * S, L.carafeTopY + 0.008 * S, 0);
  spoutGuard.rotation.z = 0.18;
  animGroup.add(spoutGuard);
  spoutGuardGeo.dispose();

  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.054 * S, 0.008 * S, 2, roleProfile.smoothness));
  const handleTopBracket = makeMesh('press_handle_bracket_top', handleBracketGeo, matMetal);
  handleTopBracket.position.set(-(L.rCarafe + 0.016 * S), L.upperBandY, 0);
  const handleBotBracket = makeMesh('press_handle_bracket_bot', handleBracketGeo, matMetal);
  handleBotBracket.position.set(-(L.rCarafe + 0.016 * S), L.lowerBandY, 0);
  animGroup.add(handleTopBracket, handleBotBracket);
  handleBracketGeo.dispose();

  for (const [bTag, by] of [['top', L.upperBandY], ['bot', L.lowerBandY]]) {
    for (const sz of [-1, 1]) {
      const hr = makeMesh(`press_handle_rivet_${bTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      hr.position.set(-(L.rCarafe + 0.024 * S), by, sz * 0.026 * S);
      animGroup.add(hr);
    }
  }
  rivetGeo.dispose();

  const handleOutX = -(L.rCarafe + 0.148 * S);
  const handlePts = [
    [-(L.rCarafe + 0.010 * S), L.upperBandY, 0],
    [-(L.rCarafe + 0.095 * S), L.upperBandY + 0.006 * S, 0],
    [handleOutX, L.upperBandY - 0.045 * S, 0],
    [handleOutX - 0.010 * S, (L.upperBandY + L.lowerBandY) * 0.5, 0],
    [handleOutX, L.lowerBandY + 0.045 * S, 0],
    [-(L.rCarafe + 0.095 * S), L.lowerBandY - 0.006 * S, 0],
    [-(L.rCarafe + 0.010 * S), L.lowerBandY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.022 * S, 28, 12, {
    profile: 'strap', aspect: 0.46, widthHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('press_d_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleInlayGeo = makeRoundedBox(0.024 * S, (L.upperBandY - L.lowerBandY) * 0.56, 0.046 * S, 0.010 * S, 2, roleProfile.smoothness);
  const handleInlay = makeMesh('press_handle_wood_inlay', handleInlayGeo, matWood);
  handleInlay.position.set(handleOutX - 0.008 * S, (L.upperBandY + L.lowerBandY) * 0.5, 0);
  animGroup.add(handleInlay);
  handleInlayGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.carafeTopY - 0.012 * S],
    [L.rGlass - 0.014 * S, L.carafeTopY - 0.012 * S],
    [L.rGlass - 0.014 * S, L.carafeTopY + 0.004 * S],
    [L.rCarafe + 0.016 * S, L.carafeTopY + 0.004 * S],
    [L.rCarafe + 0.018 * S, L.carafeTopY + 0.022 * S],
    [L.rCarafe * 0.86, L.carafeTopY + 0.046 * S],
    [L.rCarafe * 0.52, L.lidTopY - 0.008 * S],
    [0.036 * S, L.lidTopY],
    [0, L.lidTopY]
  ], 32));
  const lidMesh = markNamedPart(makeMesh('press_domed_lid', lidGeo, matMetal));
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const bushingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidTopY - 0.008 * S],
    [0.036 * S, L.lidTopY - 0.008 * S],
    [0.036 * S, L.lidTopY + 0.010 * S],
    [0.026 * S, L.lidTopY + L.bushingH],
    [0, L.lidTopY + L.bushingH]
  ], 24));
  const bushingMesh = markNamedPart(makeMesh('press_lid_bushing', bushingGeo, matSteel));
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const ventSlotGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (let i = -2; i <= 2; i++) {
    const slot = makeMesh(`press_lid_vent_${i + 3}`, ventSlotGeo, matRubber);
    slot.position.set(L.rCarafe + 0.012 * S, L.carafeTopY + 0.014 * S, i * 0.016 * S);
    animGroup.add(slot);
  }
  ventSlotGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.lidTopY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.plungeStroke, 0] },
    defaultOpenRatio: plungeDepth
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    pos: [0, -plungeDepth * L.plungeStroke, 0]
  });

  const rodSpan = L.knobLocalY - L.filterLocalY;
  const rodGeo = makeLatheProfile([
    [0, L.filterLocalY - 0.016 * S],
    [L.rRod * 1.45, L.filterLocalY - 0.016 * S],
    [L.rRod * 1.45, L.filterLocalY],
    [L.rRod, L.filterLocalY + 0.006 * S],
    [L.rRod, L.knobLocalY],
    [0, L.knobLocalY]
  ], 16);
  const rodMesh = markNamedPart(makeMesh('plunger_steel_rod', rodGeo, matSteel));
  plungerOffset.add(rodMesh);
  rodGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.knobLocalY - 0.012 * S],
    [0.022 * S, L.knobLocalY - 0.012 * S],
    [0.026 * S, L.knobLocalY + 0.008 * S],
    [L.rKnob, L.knobLocalY + 0.024 * S],
    [L.rKnob * 1.04, L.knobLocalY + 0.044 * S],
    [L.rKnob * 0.86, L.knobLocalY + 0.062 * S],
    [0, L.knobLocalY + 0.066 * S]
  ], 28));
  const knobMesh = markNamedPart(makeMesh('plunger_top_knob', knobGeo, matMetal));
  plungerOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, L.knobLocalY + 0.056 * S],
    [L.rKnob * 0.72, L.knobLocalY + 0.056 * S],
    [L.rKnob * 0.68, L.knobLocalY + 0.072 * S],
    [0, L.knobLocalY + 0.076 * S]
  ], 24);
  const knobCap = makeMesh('plunger_knob_wood_cap', knobCapGeo, matWood);
  plungerOffset.add(knobCap);
  knobCapGeo.dispose();

  const spiralPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.filterLocalY + 0.018 * S],
    [L.rFilter * 0.90, L.filterLocalY + 0.018 * S],
    [L.rFilter * 0.90, L.filterLocalY + 0.030 * S],
    [0.024 * S, L.filterLocalY + 0.034 * S],
    [0, L.filterLocalY + 0.036 * S]
  ], 28));
  const spiralPlate = markNamedPart(makeMesh('plunger_filter_plate', spiralPlateGeo, matSteel));
  plungerOffset.add(spiralPlate);
  spiralPlateGeo.dispose();

  const meshDiscGeo = makeLatheProfile([
    [0, L.filterLocalY - 0.002 * S],
    [L.rFilter, L.filterLocalY - 0.002 * S],
    [L.rFilter, L.filterLocalY + 0.014 * S],
    [0, L.filterLocalY + 0.014 * S]
  ], 28);
  const meshDisc = markNamedPart(makeMesh('plunger_mesh_screen', meshDiscGeo, matMetal));
  plungerOffset.add(meshDisc);
  meshDiscGeo.dispose();

  const coilRing = makeMesh('plunger_coil_spring_ring', new THREE.TorusGeometry(L.rFilter - 0.008 * S, 0.0085 * S, 8, 28), matSteel);
  coilRing.rotation.x = Math.PI / 2;
  coilRing.position.set(0, L.filterLocalY + 0.020 * S, 0);
  plungerOffset.add(coilRing);

  const spokeGeo = makeRoundedBox(L.rFilter * 1.72, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 2; i++) {
    const spoke = makeMesh(`plunger_cross_spoke_${i + 1}`, spokeGeo, matSteel);
    spoke.position.set(0, L.filterLocalY + 0.032 * S, 0);
    spoke.rotation.y = (i * Math.PI) / 2;
    plungerOffset.add(spoke);
  }
  spokeGeo.dispose();

  const lockNutGeo = makeLatheProfile([
    [0, L.filterLocalY - 0.022 * S],
    [0.022 * S, L.filterLocalY - 0.022 * S],
    [0.024 * S, L.filterLocalY - 0.004 * S],
    [0, L.filterLocalY - 0.004 * S]
  ], 12);
  const lockNut = makeMesh('plunger_bottom_locknut', lockNutGeo, matMetal);
  plungerOffset.add(lockNut);
  lockNutGeo.dispose();

  const rodTipY = L.lidTopY + L.knobLocalY + 0.076 * S + (rodSpan > 0 ? 0.10 * S : 0.10 * S);
  addSocket('label_anchor', animGroup, [0, rodTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pour_spout_fx', animGroup, [L.rGlass + 0.056 * S, L.carafeTopY - 0.004 * S, 0], [0, Math.PI / 2, 0], {
    accepts: ['vfx_trail', 'vfx_status']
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