// Asset: smart_air_fryer | Pack: interior | OpenPoly3D V1.0 Recipe
// Countertop digital air fryer with sliding crisper basket, recessed heating bay, and LED console.

export const meta = {
  id: 'smart_air_fryer',
  name: 'Smart Digital Air Fryer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_drawer', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'air_fryer', 'interior', 'modern', 'cooking', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding crisper basket for food pickups or cooking props',
    top_stack: 'Top deck center for stacking kitchen utensils or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'cream_retro', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    capacityWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasCrispyFries: {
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
      label: 'Matte Obsidian Air Fryer',
      values: { colorway: 'matte_obsidian', accentColor: '', capacityWidth: 0.36, hasCrispyFries: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Solo',
      values: { colorway: 'cream_retro', accentColor: '', capacityWidth: 0.30, hasCrispyFries: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Family XL Sage Open',
      values: { colorway: 'sage_ceramic', accentColor: '', capacityWidth: 0.44, hasCrispyFries: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Cooking Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', capacityWidth: 0.38, hasCrispyFries: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retro Empty Basket',
      values: { colorway: 'cream_retro', accentColor: '#00E5FF', capacityWidth: 0.42, hasCrispyFries: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_coffee_machine',
    'kitchen_counter_island',
    'retro_pop_up_toaster',
    'ceramic_dining_plate_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'cream_retro', 'sage_ceramic'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const capacityWidth = clamp(options.capacityWidth, 0.30, 0.44, 0.36);
  const hasCrispyFries = options.hasCrispyFries !== undefined ? Boolean(options.hasCrispyFries) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, capacityWidth, hasCrispyFries, openAmount, nightMode, scale: scaleVal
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
    matte_obsidian: { body: '#2B3038', trim: '#C2CDD8', metal: '#3B424D', rubber: '#1F2329', glow: '#FF9E2C' },
    cream_retro:    { body: '#F2E7D3', trim: '#D4A24C', metal: '#4A4640', rubber: '#3A322C', glow: '#FF9E2C' },
    sage_ceramic:   { body: '#7C9A8B', trim: '#D8C7A0', metal: '#3D4644', rubber: '#282E2D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = capacityWidth * S;
  const bodyD = 0.36 * S;
  const footH = 0.022 * S;
  const plinthH = 0.030 * S;
  const bayH = 0.175 * S;
  const upperH = 0.172 * S;
  const totalH = footH + plinthH + bayH + upperH;
  const bayCenterY = footH + plinthH + bayH * 0.5;
  const upperCenterY = footH + plinthH + bayH + upperH * 0.5;
  const drawerW = bodyW - 0.056 * S;
  const drawerH = bayH - 0.020 * S;
  const drawerD = bodyD * 0.64;
  const drawerStroke = drawerD * 0.82;
  const rFoot = 0.024 * S;
  const rDial = 0.028 * S;
  const rVent = Math.min(bodyW, bodyD) * 0.28;
  const rCoil = Math.min(drawerW, drawerD) * 0.28;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, bayH, upperH, totalH,
    bayCenterY, upperCenterY, drawerW, drawerH, drawerD, drawerStroke,
    rFoot, rDial, rVent, rCoil
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_fryer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, clearcoat: 0.15, clearcoatRoughness: 0.32
  });
  const matTrim = makeMat('mat_fryer_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_fryer_dark_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_fryer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fryer_glass', 'glass_clear', {
    color: '#2A3844', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_fryer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFood = makeMat('mat_fryer_fries', 'organic_skin', {
    color: '#E8A838', roughness: 0.72, metalness: 0.02
  });
  const matHerb = makeMat('mat_fryer_herb', 'cloth_accent', {
    color: '#4F9A48', roughness: 0.80, metalness: 0.0
  });

  const matDisplayDecal = makeCanvasDecal('mat_fryer_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333C4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('200 C', 28, h * 0.40, w * 0.46);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('12:00', w - 28, h * 0.40, w * 0.42);

    const labels = ['FRIES', 'ROAST', 'BAKE', 'CRISP'];
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < labels.length; i++) {
      const bx = 28 + i * ((w - 56) / 4);
      const bw = ((w - 56) / 4) - 10;
      ctx2d.fillStyle = i === 0 ? '#FF9E2C' : '#252C38';
      ctx2d.fillRect(bx, h * 0.68, bw, 46);
      ctx2d.fillStyle = i === 0 ? '#12161E' : '#C8D2E0';
      ctx2d.fillText(labels[i], bx + bw * 0.5, h * 0.68 + 24, bw - 8);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fryer_body) matByName.mat_fryer_body.color.set(p.body);
    if (matByName.mat_fryer_trim) matByName.mat_fryer_trim.color.set(p.trim);
    if (matByName.mat_fryer_dark_metal) matByName.mat_fryer_dark_metal.color.set(p.metal);
    if (matByName.mat_fryer_rubber) matByName.mat_fryer_rubber.color.set(p.rubber);
    if (matByName.mat_fryer_glow) {
      matByName.mat_fryer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fryer_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_fryer_glow, gHex, 1.45);
    }
    if (matByName.mat_fryer_display_decal) {
      setDayEmissive(matByName.mat_fryer_display_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_fryer_display_decal, '#FFFFFF', 0.95);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fryer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'fryer_plinth_base',
    makeRoundedBox(L.bodyW - 0.012 * S, L.plinthH, L.bodyD - 0.012 * S, 0.014 * S, 2, smoothVal),
    matDarkMetal
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const lowerBayGeo = makeRecessedPanel(
    L.bodyW, L.bayH, L.bodyD,
    0.024 * S, L.bodyD * 0.72, 0.012 * S,
    { upAxis: '+z' }
  );
  const lowerBayMesh = markNamedPart(makeMesh('fryer_lower_bay', lowerBayGeo, matBody));
  lowerBayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const railGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.bodyD * 0.64, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`fryer_bay_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.026 * S), L.footH + L.plinthH + 0.024 * S, 0.02 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const coilMesh = makeMesh('fryer_heating_coil', new THREE.TorusGeometry(L.rCoil, 0.007 * S, 8, 20), matDarkMetal);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.set(0, L.footH + L.plinthH + L.bayH - 0.016 * S, 0.01 * S);
  const ovenLamp = makeMesh('fryer_oven_glow_bar', makeRoundedBox(L.drawerW * 0.56, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
  ovenLamp.position.set(0, L.footH + L.plinthH + L.bayH - 0.018 * S, 0.06 * S);
  animGroup.add(coilMesh, ovenLamp);

  const midTrimMesh = markNamedPart(makeMesh(
    'fryer_mid_trim_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.014 * S, L.bodyD + 0.010 * S, 0.006 * S, 2, smoothVal)),
    matTrim
  ));
  midTrimMesh.position.set(0, L.footH + L.plinthH + L.bayH, 0);
  animGroup.add(midTrimMesh);

  const upperHoodMesh = markNamedPart(makeMesh(
    'fryer_upper_hood',
    makeRoundedBox(L.bodyW, L.upperH, L.bodyD, 0.036 * S, 3, smoothVal, 0.96),
    matBody
  ));
  upperHoodMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperHoodMesh);

  const ventBezelGeo = makeLatheProfile([
    [0, 0], [L.rVent, 0], [L.rVent, 0.012 * S],
    [L.rVent * 0.84, 0.015 * S], [L.rVent * 0.80, 0.005 * S], [0, 0.005 * S]
  ], 20);
  const topVentBezel = markNamedPart(makeMesh('fryer_top_vent_bezel', ventBezelGeo, matTrim));
  topVentBezel.position.set(0, L.totalH - 0.004 * S, -0.02 * S);
  animGroup.add(topVentBezel);
  ventBezelGeo.dispose();

  for (const [ri, frac] of [[1, 0.62], [2, 0.36]]) {
    const ring = makeMesh(`fryer_top_vent_ring_${ri}`, new THREE.TorusGeometry(L.rVent * frac, 0.0045 * S, 6, 18), matDarkMetal);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.totalH + 0.006 * S, -0.02 * S);
    animGroup.add(ring);
  }
  const topCap = makeMesh('fryer_top_center_cap', makeRoundedBox(0.044 * S, 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.6), matDarkMetal);
  topCap.position.set(0, L.totalH + 0.005 * S, -0.02 * S);
  animGroup.add(topCap);

  const consoleW = L.bodyW * 0.62;
  const consoleH = L.upperH * 0.54;
  const consoleBezel = markNamedPart(makeMesh(
    'fryer_console_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, 0.024 * S, 0.008 * S, 2, 2.6)),
    matDarkMetal
  ));
  consoleBezel.position.set(-L.bodyW * 0.11, L.upperCenterY + 0.004 * S, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(consoleBezel);

  mountSurfaceDecal('fryer_display_screen', consoleBezel, matDisplayDecal, [consoleW * 0.88, consoleH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dialX = L.bodyW * 0.31;
  const dialY = L.upperCenterY + 0.004 * S;
  const dialZ = L.bodyD * 0.5 + 0.006 * S;
  const dialRing = makeMesh('fryer_dial_led_ring', new THREE.TorusGeometry(L.rDial + 0.006 * S, 0.004 * S, 8, 18), matGlow, false);
  dialRing.position.set(dialX, dialY, dialZ);
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.022 * S],
    [L.rDial * 0.88, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('fryer_rotary_dial', dialGeo, matTrim));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(dialX, dialY, dialZ - 0.004 * S);
  animGroup.add(dialRing, dialMesh);
  dialGeo.dispose();

  const exhaustW = L.bodyW * 0.56;
  const exhaustH = L.upperH * 0.48;
  const rearExhaust = markNamedPart(makeMesh(
    'fryer_rear_exhaust_bay',
    makeRecessedPanel(exhaustW, exhaustH, 0.028 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
    matDarkMetal
  ));
  rearExhaust.position.set(0, L.upperCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearExhaust);

  const louverGeo = makeRoundedBox(exhaustW - 0.034 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const ly = L.upperCenterY - exhaustH * 0.26 + li * (exhaustH * 0.17);
    const louver = makeMesh(`fryer_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, ly, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordCleat = makeMesh('fryer_rear_cord_cleat', makeRoundedBox(0.085 * S, 0.044 * S, 0.024 * S, 0.007 * S, 1, 2.5), matDarkMetal);
  cordCleat.position.set(0, L.bayCenterY - 0.02 * S, -L.bodyD * 0.5 - 0.008 * S);
  const cordGeo = makeTaperedTube([
    [0, L.bayCenterY - 0.045 * S, -L.bodyD * 0.5 + 0.005 * S],
    [0.055 * S, L.bayCenterY - 0.055 * S, -L.bodyD * 0.5 - 0.028 * S],
    [0.070 * S, L.bayCenterY - 0.010 * S, -L.bodyD * 0.5 - 0.026 * S],
    [0.015 * S, L.bayCenterY + 0.022 * S, -L.bodyD * 0.5 - 0.022 * S],
    [-0.055 * S, L.bayCenterY + 0.008 * S, -L.bodyD * 0.5 - 0.024 * S]
  ], 0.0065 * S, 16, 8);
  const powerCord = markNamedPart(makeMesh('fryer_rear_power_cord', cordGeo, matRubber));
  const plugBody = makeMesh('fryer_power_plug', makeRoundedBox(0.028 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5), matRubber);
  plugBody.position.set(-0.062 * S, L.bayCenterY + 0.006 * S, -L.bodyD * 0.5 - 0.024 * S);
  animGroup.add(cordCleat, powerCord, plugBody);
  cordGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_basket_pivot', animGroup, [0, L.bayCenterY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_basket_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  const basketTubGeo = makeRecessedPanel(
    L.drawerW, L.drawerH, L.drawerD,
    0.016 * S, L.drawerH * 0.80, 0.008 * S,
    { upAxis: '+y' }
  );
  const basketTub = markNamedPart(makeMesh('fryer_basket_tub', basketTubGeo, matDarkMetal));
  basketTub.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(basketTub);
  basketTubGeo.dispose();

  const crisperPlate = makeMesh(
    'fryer_crisper_plate',
    makeRoundedBox(L.drawerW - 0.044 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.004 * S, 1, 2.5),
    matTrim
  );
  crisperPlate.position.set(0, -L.drawerH * 0.30, -L.drawerD * 0.5);
  const crisperTab = makeMesh('fryer_crisper_tab', makeRoundedBox(0.042 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4), matDarkMetal);
  crisperTab.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
  drawerOff.add(crisperPlate, crisperTab);

  const fasciaW = L.bodyW - 0.010 * S;
  const fasciaH = L.bayH - 0.010 * S;
  const fasciaFrame = markNamedPart(makeMesh(
    'fryer_basket_fascia',
    makeRecessedPanel(fasciaW, fasciaH, 0.026 * S, 0.028 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' }),
    matBody
  ));
  fasciaFrame.position.set(0, 0, 0.008 * S);

  const fasciaTrim = makeMesh(
    'fryer_fascia_top_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(fasciaW - 0.016 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
    matTrim
  );
  fasciaTrim.position.set(0, fasciaH * 0.5 - 0.012 * S, 0.018 * S);

  const windowGlass = markNamedPart(makeMesh(
    'fryer_viewing_window',
    makeRoundedBox(fasciaW - 0.064 * S, fasciaH - 0.064 * S, 0.008 * S, 0.004 * S, 1, 2.5),
    matGlass,
    false
  ));
  windowGlass.position.set(0, -0.004 * S, 0.014 * S);
  drawerOff.add(fasciaFrame, fasciaTrim, windowGlass);

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const [mi, my] of [['top', fasciaH * 0.28], ['bot', -fasciaH * 0.28]]) {
    const mount = makeMesh(`fryer_handle_mount_${mi}`, handleMountGeo, matTrim);
    mount.position.set(0, my, 0.024 * S);
    drawerOff.add(mount);
  }
  handleMountGeo.dispose();

  const handleArchGeo = makeTaperedTube([
    [0, fasciaH * 0.28, 0.020 * S],
    [0, fasciaH * 0.24, 0.064 * S],
    [0, 0, 0.072 * S],
    [0, -fasciaH * 0.24, 0.064 * S],
    [0, -fasciaH * 0.28, 0.020 * S]
  ], 0.015 * S, 16, 10, { profile: 'strap', aspect: 0.62, widthHint: [1, 0, 0] });
  const handleArch = markNamedPart(makeMesh('fryer_basket_handle', handleArchGeo, matRubber));
  const releaseBtn = makeMesh('fryer_handle_release_btn', makeRoundedBox(0.024 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
  releaseBtn.position.set(0, fasciaH * 0.27, 0.048 * S);
  drawerOff.add(handleArch, releaseBtn);
  handleArchGeo.dispose();

  if (hasCrispyFries) {
    const fryGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.095 * S, 0.004 * S, 1, 2.3);
    const fryCount = 14;
    const innerHalfW = (L.drawerW - 0.085 * S) * 0.5;
    const innerHalfD = (L.drawerD - 0.115 * S) * 0.5;
    for (let fi = 0; fi < fryCount; fi++) {
      const layer = Math.floor(fi / 7);
      const fx = ((rand() - 0.5) * 1.75) * innerHalfW;
      const fz = -L.drawerD * 0.5 + ((rand() - 0.5) * 1.45) * innerHalfD;
      const fy = -L.drawerH * 0.21 + layer * 0.018 * S + rand() * 0.008 * S;
      const fry = makeMesh(`fryer_crispy_fry_${fi + 1}`, fryGeo, matFood);
      fry.position.set(fx, fy, fz);
      fry.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.30);
      drawerOff.add(fry);
    }
    fryGeo.dispose();

    const herbGeo = makeRoundedBox(0.012 * S, 0.004 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (let hi = 0; hi < 4; hi++) {
      const herb = makeMesh(`fryer_herb_garnish_${hi + 1}`, herbGeo, matHerb, false);
      herb.position.set(((hi - 1.5) * 0.036 * S), -L.drawerH * 0.16, -L.drawerD * 0.5 + ((hi % 2 === 0 ? 1 : -1) * 0.026 * S));
      herb.rotation.y = hi * 0.8;
      drawerOff.add(herb);
    }
    herbGeo.dispose();
  }

  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.14, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_air_fryer_body',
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