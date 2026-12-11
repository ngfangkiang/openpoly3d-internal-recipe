// Asset: kitchen_range_hood | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted pyramid kitchen range hood with pull-out tempered glass vapor visor, removable grease tray, recessed underside baffle filters, exhaust impeller, and optional chef gallery rail.

export const meta = {
  id: 'kitchen_range_hood',
  name: 'Kitchen Range Hood',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['kitchen_appliance', 'exhaust_ventilation', 'retractable_visor', 'task_lighting', 'customizable_colorway'],
  sceneTags: ['kitchen', 'range_hood', 'appliance', 'interior', 'ventilation', 'cooktop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Top circular flue exhaust duct collar for ceiling vent pipe connection',
    top_stack: 'Front canopy ledge mount for small spice jars or kitchen timers',
    interior_socket: 'Removable underside grease catch tray interior slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_black_brass', 'copper_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.60,
      max: 1.20,
      step: 0.15
    },
    hasGalleryRail: {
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
      step: 0.2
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
      label: 'Brushed Steel 90cm',
      values: { colorway: 'brushed_steel', accentColor: '', widthSpan: 0.90, hasGalleryRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 60cm Apartment',
      values: { colorway: 'brushed_steel', accentColor: '', widthSpan: 0.60, hasGalleryRail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 120cm Artisan Copper',
      values: { colorway: 'copper_artisan', accentColor: '', widthSpan: 1.20, hasGalleryRail: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Matte Black Evening Cook',
      values: { colorway: 'matte_black_brass', accentColor: '#FF9E2C', widthSpan: 0.90, hasGalleryRail: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist 105cm Matte Black',
      values: { colorway: 'matte_black_brass', accentColor: '#00E5FF', widthSpan: 1.05, hasGalleryRail: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_gas_stove',
    'kitchen_island_counter',
    'kitchen_wall_cabinet',
    'stainless_stock_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_black_brass', 'copper_artisan'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.60, 1.20, 0.90);
  const hasGalleryRail = options.hasGalleryRail !== undefined ? Boolean(options.hasGalleryRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasGalleryRail, openAmount, nightMode, scale: S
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
    brushed_steel:     { body: '#C4CED8', trim: '#D8E0E8', accentMetal: '#D4A24C', dark: '#363C45', filter: '#9BA6B2', glass: '#8FD3F4', led: '#FFF2CC', uiGlow: '#00E5FF', bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.88 },
    matte_black_brass: { body: '#2F343D', trim: '#D4A24C', accentMetal: '#E0B25A', dark: '#1F232A', filter: '#525A66', glass: '#7AA8C4', led: '#FFD27D', uiGlow: '#FF9E2C', bodyRough: 0.58, bodyMetal: 0.16, bodyHdrMetal: 0.24 },
    copper_artisan:    { body: '#B86B43', trim: '#D4A24C', accentMetal: '#E6B85C', dark: '#3A312C', filter: '#8F8A84', glass: '#9ACCE6', led: '#FFE3A8', uiGlow: '#FF9E2C', bodyRough: 0.30, bodyMetal: 0.54, bodyHdrMetal: 0.86 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const uiGlowHex = resolveHex(accentColor, pal.uiGlow);

  const hoodW = widthSpan * S;
  const hoodD = 0.50 * S;
  const apronH = 0.095 * S;
  const crownH = 0.24 * S;
  const chimW = Math.min(0.32 * S, hoodW * 0.44);
  const chimD = 0.25 * S;
  const chimLowerH = 0.36 * S;
  const chimUpperH = 0.34 * S;
  const chimZ = -hoodD * 0.5 + chimD * 0.5 + 0.024 * S;
  const canopyTopY = apronH + crownH;
  const chimTopY = canopyTopY + chimLowerH + chimUpperH - 0.04 * S;
  const stubH = 0.075 * S;
  const totalH = chimTopY + stubH;
  const visorSlide = 0.17 * S;
  const greaseSlide = 0.13 * S;
  const filterCount = widthSpan >= 1.05 ? 3 : 2;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, hoodW, hoodD, apronH, crownH, chimW, chimD, chimLowerH, chimUpperH,
    chimZ, canopyTopY, chimTopY, stubH, totalH, visorSlide, greaseSlide,
    filterCount, smooth, hasGalleryRail: hasGalleryRail ? 1 : 0
  });

  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal, microTexture: true, microKind: colorway === 'matte_black_brass' ? 'panel_lines' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hood_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccentMetal = makeMat('mat_hood_accent_metal', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_hood_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matFilter = makeMat('mat_hood_filter', 'metal_hardware', {
    color: pal.filter, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_hood_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matControlDecal = makeCanvasDecal('mat_hood_control_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384456';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.fillStyle = '#1E2633';
    ctx2d.fillRect(16, 18, 138, h - 36);
    ctx2d.fillStyle = uiGlowHex;
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18:45', 85, h * 0.52, 122);

    const labels = ['PWR', 'LOW', 'MED', 'MAX', 'LED'];
    for (let i = 0; i < labels.length; i++) {
      const bx = 186 + i * 62;
      ctx2d.fillStyle = i === 2 || i === 4 ? uiGlowHex : '#2D3748';
      ctx2d.beginPath();
      ctx2d.arc(bx, h * 0.44, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#D8E4F0';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(labels[i], bx, h * 0.78, 54);
    }
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.16, metalness: 0.12,
    emissive: uiGlowHex, emissiveIntensity: nightMode ? 1.10 : 0.22,
    dayEmissive: uiGlowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: uiGlowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    const uHex = rHex(applied.accentColor, p.uiGlow);
    if (matByName.mat_hood_body) {
      matByName.mat_hood_body.color.set(p.body);
      setBasePbr(matByName.mat_hood_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_accent_metal) matByName.mat_hood_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_filter) matByName.mat_hood_filter.color.set(p.filter);
    if (matByName.mat_hood_glass) matByName.mat_hood_glass.color.set(p.glass);
    if (matByName.mat_hood_led) {
      matByName.mat_hood_led.color.set(lHex);
      setDayEmissive(matByName.mat_hood_led, lHex, 0.20);
      setNightEmissive(matByName.mat_hood_led, lHex, 1.55);
    }
    if (matByName.mat_hood_control_ui) {
      setDayEmissive(matByName.mat_hood_control_ui, uHex, 0.22);
      setNightEmissive(matByName.mat_hood_control_ui, uHex, 1.10);
    }
  });

  const canopyGroup = [];

  // 1. Primary Canopy Apron (true hollow underside cavity via upAxis: '-y')
  const apronGeo = makeRecessedPanel(L.hoodW, L.apronH, L.hoodD, 0.044 * S, L.apronH * 0.78, 0.014 * S, { upAxis: '-y' });
  const apronMesh = markNamedPart(makeMesh('hood_canopy_apron', apronGeo, matBody));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  canopyGroup.push(apronMesh);
  apronGeo.dispose();

  // Front accent trim band wrapping the lower apron edge
  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.012 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, L.smooth));
  const frontTrim = makeMesh('hood_apron_front_trim', frontTrimGeo, matTrim);
  frontTrim.position.set(0, 0.022 * S, L.hoodD * 0.5 + 0.005 * S);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  // 2. Tapered Pyramid Canopy Crown
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.hoodW - 0.020 * S, L.crownH + 0.016 * S, L.hoodD - 0.020 * S, 0.024 * S,
    { segments: 2, smoothness: L.smooth, taper: 0.54, taperAnchor: 'bottom' }
  ));
  const crownMesh = markNamedPart(makeMesh('hood_canopy_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.apronH + L.crownH * 0.5 - 0.008 * S, -0.008 * S);
  animGroup.add(crownMesh);
  canopyGroup.push(crownMesh);
  crownGeo.dispose();

  // Canopy-to-chimney collar transition flange
  const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimW + 0.048 * S, 0.032 * S, L.chimD + 0.048 * S, 0.009 * S, 2, L.smooth));
  const neckCollar = markNamedPart(makeMesh('hood_chimney_neck_collar', neckCollarGeo, matTrim));
  neckCollar.position.set(0, L.canopyTopY + 0.006 * S, L.chimZ);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // 3. Telescoping Chimney Flue Stack (Lower + Upper + Ceiling Flange + Exhaust Stub)
  const chimneyGroup = [];
  const chimLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimW, L.chimLowerH, L.chimD, 0.014 * S, 2, L.smooth));
  const chimLower = markNamedPart(makeMesh('hood_chimney_lower', chimLowerGeo, matBody));
  chimLower.position.set(0, L.canopyTopY + L.chimLowerH * 0.5 - 0.012 * S, L.chimZ);
  animGroup.add(chimLower);
  chimneyGroup.push(chimLower);
  chimLowerGeo.dispose();

  const chimUpperW = L.chimW - 0.018 * S;
  const chimUpperD = L.chimD - 0.018 * S;
  const chimUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(chimUpperW, L.chimUpperH, chimUpperD, 0.012 * S, 2, L.smooth));
  const chimUpper = markNamedPart(makeMesh('hood_chimney_upper', chimUpperGeo, matBody));
  chimUpper.position.set(0, L.canopyTopY + L.chimLowerH + L.chimUpperH * 0.5 - 0.040 * S, L.chimZ);
  animGroup.add(chimUpper);
  chimneyGroup.push(chimUpper);
  chimUpperGeo.dispose();

  const ceilingCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimW + 0.038 * S, 0.030 * S, L.chimD + 0.038 * S, 0.008 * S, 2, L.smooth));
  const ceilingCollar = markNamedPart(makeMesh('hood_ceiling_collar', ceilingCollarGeo, matTrim));
  ceilingCollar.position.set(0, L.chimTopY - 0.010 * S, L.chimZ);
  animGroup.add(ceilingCollar);
  chimneyGroup.push(ceilingCollar);
  ceilingCollarGeo.dispose();

  // Watertight top circular exhaust flue stub (top-down silhouette polish)
  const rStub = Math.min(0.088 * S, chimUpperD * 0.38);
  const stubGeo = makeLatheProfile([
    [0, 0], [rStub * 1.14, 0], [rStub * 1.14, 0.014 * S],
    [rStub, 0.018 * S], [rStub, L.stubH - 0.012 * S],
    [rStub * 1.07, L.stubH - 0.006 * S], [rStub * 1.07, L.stubH],
    [rStub * 0.88, L.stubH], [rStub * 0.88, 0.016 * S], [0, 0.016 * S]
  ], 18);
  const exhaustStub = markNamedPart(makeMesh('hood_exhaust_stub', stubGeo, matFilter));
  exhaustStub.position.set(0, L.chimTopY, L.chimZ);
  animGroup.add(exhaustStub);
  chimneyGroup.push(exhaustStub);
  stubGeo.dispose();

  // Side chimney recirculation vent louvers (+X and -X)
  const ventY = L.chimTopY - 0.11 * S;
  const louverSlatGeo = makeRoundedBox(0.012 * S, 0.010 * S, chimUpperD * 0.62, 0.003 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(0.022 * S, 0.11 * S, chimUpperD * 0.72, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const ventFrame = makeMesh(`hood_chimney_vent_${tag}`, ventGeo, matDark);
    ventFrame.position.set(sgn * (chimUpperW * 0.5 + 0.002 * S), ventY, L.chimZ);
    animGroup.add(ventFrame);
    ventGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const slat = makeMesh(`hood_chimney_slat_${tag}_${si + 1}`, louverSlatGeo, matTrim);
      slat.position.set(sgn * (chimUpperW * 0.5 + 0.007 * S), ventY - 0.030 * S + si * 0.020 * S, L.chimZ);
      slat.rotation.z = sgn * 0.24;
      animGroup.add(slat);
    }
  }
  louverSlatGeo.dispose();

  // 4. Front Control Fascia Panel + 512px Digital Display + Tactile Buttons
  const fasciaW = Math.min(0.46 * S, L.hoodW * 0.64);
  const fasciaH = L.apronH * 0.56;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.018 * S, 0.006 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('hood_control_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, L.apronH * 0.56, L.hoodD * 0.5 + 0.007 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  mountSurfaceDecal('hood_control_display', fasciaMesh, matControlDecal, [fasciaW * 0.72, fasciaH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rBtn = 0.011 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn, 0.010 * S], [rBtn * 0.84, 0.014 * S], [0, 0.014 * S]], 12);
  for (const [idx, bx] of [[-1, -fasciaW * 0.43], [1, fasciaW * 0.43]].entries()) {
    const btn = makeMesh(`hood_control_dial_${idx + 1}`, btnGeo, matAccentMetal);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(bx[1], L.apronH * 0.56, L.hoodD * 0.5 + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 5. Recessed Underside Baffle Filters + Twin Under-Hood LED Task Lights
  const innerBayW = L.hoodW - 0.11 * S;
  const filterGap = 0.014 * S;
  const filterW = (innerBayW - filterGap * (L.filterCount - 1)) / L.filterCount;
  const filterD = L.hoodD * 0.58;
  const filterY = 0.028 * S;
  const filterZ = -0.025 * S;

  const filterFrameGeo = makeRecessedPanel(filterW, 0.022 * S, filterD, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' });
  const baffleBarGeo = makeRoundedBox(filterW * 0.13, 0.014 * S, filterD - 0.036 * S, 0.003 * S, 1, 2.4);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4));

  for (let fi = 0; fi < L.filterCount; fi++) {
    const fx = -innerBayW * 0.5 + filterW * 0.5 + fi * (filterW + filterGap);
    const frame = markNamedPart(makeMesh(`hood_baffle_filter_${fi + 1}`, filterFrameGeo, matFilter));
    frame.position.set(fx, filterY, filterZ);
    animGroup.add(frame);

    for (let bi = -1; bi <= 1; bi++) {
      const bar = makeMesh(`hood_baffle_slat_${fi + 1}_${bi + 2}`, baffleBarGeo, matTrim);
      bar.position.set(fx + bi * (filterW * 0.24), filterY - 0.003 * S, filterZ);
      animGroup.add(bar);
    }

    const latch = makeMesh(`hood_filter_latch_${fi + 1}`, latchGeo, matAccentMetal);
    latch.position.set(fx, filterY - 0.010 * S, filterZ + filterD * 0.5 - 0.018 * S);
    animGroup.add(latch);
  }
  filterFrameGeo.dispose(); baffleBarGeo.dispose(); latchGeo.dispose();

  // Twin Under-Hood LED Task Lights
  const rLed = 0.028 * S;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [rLed * 1.24, 0], [rLed * 1.24, 0.012 * S], [rLed * 1.05, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const ledLensGeo = makeLatheProfile([[0, 0], [rLed * 0.94, 0], [rLed * 0.88, 0.010 * S], [0, 0.012 * S]], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * (L.hoodW * 0.34);
    const lz = L.hoodD * 0.32;
    const bezel = makeMesh(`hood_led_bezel_${tag}`, ledBezelGeo, matTrim);
    bezel.rotation.x = Math.PI;
    bezel.position.set(lx, 0.030 * S, lz);
    const lens = markNamedPart(makeMesh(`hood_led_lens_${tag}`, ledLensGeo, matLed, false));
    lens.rotation.x = Math.PI;
    lens.position.set(lx, 0.024 * S, lz);
    animGroup.add(bezel, lens);
  }
  ledBezelGeo.dispose(); ledLensGeo.dispose();

  // 6. Articulated Exhaust Impeller Rotor inside Plenum
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0.064 * S, filterZ], {
    role: 'exhaust_fan',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 140, spinAxis: 'y' }
  }));
  const rHub = 0.036 * S;
  const hubGeo = makeLatheProfile([[0, -0.018 * S], [rHub, -0.018 * S], [rHub, 0.018 * S], [0, 0.022 * S]], 12);
  const hubMesh = makeMesh('hood_impeller_hub', hubGeo, matDark);
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeGeo = makeBeveledExtrude(
    [[0, -0.012 * S], [0.095 * S, -0.022 * S], [0.105 * S, 0.014 * S], [0.015 * S, 0.016 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  );
  for (let i = 0; i < 6; i++) {
    const blade = makeMesh(`hood_impeller_blade_${i + 1}`, bladeGeo, matFilter, false);
    blade.rotation.y = (i / 6) * Math.PI * 2;
    blade.rotation.z = 0.28;
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // 7. Articulated Pull-Out Tempered Glass Vapor Visor (prismatic_slide)
  const visorPivot = markNamedPart(mountPivotAtLocal('drawer_visor_pivot', animGroup, [0, 0.016 * S, L.hoodD * 0.5 - 0.032 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.visorSlide] },
    defaultOpenRatio: openAmount
  }));
  const visorOff = makeOffsetGroup(visorPivot, 'drawer_visor_offset', { pos: [0, 0, openAmount * L.visorSlide] });

  const visorW = L.hoodW - 0.056 * S;
  const visorD = 0.21 * S;
  const visorGlassGeo = makeRoundedBox(visorW - 0.024 * S, 0.010 * S, visorD, 0.004 * S, 1, 2.4);
  const visorGlass = markNamedPart(makeMesh('hood_visor_glass', visorGlassGeo, matGlass, false));
  visorGlass.position.set(0, 0, -visorD * 0.5 + 0.032 * S);
  visorOff.add(visorGlass);
  visorGlassGeo.dispose();

  const visorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorW, 0.022 * S, 0.026 * S, 0.006 * S, 2, L.smooth));
  const visorBar = markNamedPart(makeMesh('hood_visor_handle_bar', visorBarGeo, matTrim));
  visorBar.position.set(0, 0, 0.036 * S);
  visorOff.add(visorBar);
  visorBarGeo.dispose();

  const railGeo = makeRoundedBox(0.016 * S, 0.016 * S, visorD + 0.03 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`hood_visor_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFilter);
    rail.position.set(sgn * (visorW * 0.5 - 0.010 * S), 0, -visorD * 0.5 + 0.022 * S);
    visorOff.add(rail);
  }
  railGeo.dispose();

  // 8. Articulated Removable Rear Grease Catch Tray (prismatic_slide)
  const greaseW = Math.min(0.42 * S, L.hoodW * 0.56);
  const greaseH = 0.028 * S;
  const greaseD = 0.072 * S;
  const greasePivot = markNamedPart(mountPivotAtLocal('drawer_grease_pivot', animGroup, [0, 0.020 * S, -L.hoodD * 0.5 + 0.072 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.greaseSlide] },
    defaultOpenRatio: openAmount * 0.6
  }));
  const greaseOff = makeOffsetGroup(greasePivot, 'drawer_grease_offset', { pos: [0, 0, openAmount * 0.6 * L.greaseSlide] });
  const greaseTrayGeo = makeRecessedPanel(greaseW, greaseH, greaseD, 0.010 * S, greaseH * 0.72, 0.003 * S, { upAxis: '+y' });
  const greaseTray = markNamedPart(makeMesh('hood_grease_tray', greaseTrayGeo, matFilter));
  greaseOff.add(greaseTray);
  greaseTrayGeo.dispose();

  const greasePullGeo = makeRoundedBox(0.072 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const greasePull = makeMesh('hood_grease_pull', greasePullGeo, matAccentMetal);
  greasePull.position.set(0, -0.004 * S, greaseD * 0.5 + 0.006 * S);
  greaseOff.add(greasePull);
  greasePullGeo.dispose();

  // 9. Rear Wall-Mount Cleat, Service Panel & Power Conduit (BACK 3/4 Polish)
  const rearZ = -L.hoodD * 0.5;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.76, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const rearCleat = markNamedPart(makeMesh('hood_rear_wall_cleat', cleatGeo, matFilter));
  rearCleat.position.set(0, L.apronH + 0.052 * S, rearZ - 0.004 * S);
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const rBolt = 0.012 * S;
  const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.014 * S], [0, 0.018 * S]], 6);
  for (const sgn of [-1, 1]) {
    const bolt = makeMesh(`hood_rear_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matAccentMetal);
    bolt.rotation.x = -Math.PI * 0.5;
    bolt.position.set(sgn * (L.hoodW * 0.30), L.apronH + 0.052 * S, rearZ - 0.008 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const servicePanelGeo = makeRecessedPanel(L.chimW * 0.74, 0.16 * S, 0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const servicePanel = markNamedPart(makeMesh('hood_rear_service_panel', servicePanelGeo, matDark));
  servicePanel.position.set(0, L.canopyTopY + 0.14 * S, L.chimZ - L.chimD * 0.5 - 0.005 * S);
  animGroup.add(servicePanel);
  servicePanelGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.chimW * 0.16, L.canopyTopY + 0.11 * S, L.chimZ - L.chimD * 0.5 - 0.008 * S],
    [L.chimW * 0.22, L.canopyTopY + 0.06 * S, L.chimZ - L.chimD * 0.5 - 0.026 * S],
    [L.chimW * 0.26, L.canopyTopY - 0.02 * S, rearZ - 0.008 * S]
  ], 0.008 * S, 10, 8);
  const powerCord = makeMesh('hood_rear_power_cord', cordGeo, matDark, false);
  animGroup.add(powerCord);
  cordGeo.dispose();

  const rearBracketGeo = makeRoundedBox(L.chimW + 0.032 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const [idx, by] of [[1, L.canopyTopY + 0.28 * S], [2, L.chimTopY - 0.06 * S]]) {
    const brk = makeMesh(`hood_rear_chimney_bracket_${idx}`, rearBracketGeo, matFilter);
    brk.position.set(0, by, L.chimZ - L.chimD * 0.5 - 0.008 * S);
    animGroup.add(brk);
  }
  rearBracketGeo.dispose();

  // Chunky decorative corner rivets along canopy crown seams
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (let ri = 0; ri < 2; ri++) {
      const t = 0.28 + ri * 0.44;
      const rx = sx * (L.hoodW * 0.5 * (1 - t * 0.44) - 0.012 * S);
      const ry = L.apronH + L.crownH * t;
      const rz = L.hoodD * 0.5 * (1 - t * 0.44) - 0.010 * S;
      const rivet = makeMesh(`hood_crown_rivet_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matAccentMetal, false);
      rivet.position.set(rx, ry, rz);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 10. Optional Structure Knob: Chef Gallery Rail & Hanging Utensil Hooks
  if (hasGalleryRail) {
    const railY = L.apronH + 0.044 * S;
    const railFrontZ = L.hoodD * 0.5 - 0.014 * S;
    const railSideX = L.hoodW * 0.5 - 0.020 * S;
    const railBackZ = -L.hoodD * 0.5 + 0.08 * S;
    const rPost = 0.010 * S;

    const postGeo = makeLatheProfile([
      [0, 0], [rPost * 1.45, 0], [rPost * 1.35, 0.010 * S],
      [rPost * 0.85, 0.018 * S], [rPost * 0.90, 0.046 * S],
      [rPost * 1.35, 0.052 * S], [0, 0.058 * S]
    ], 10);

    const postCoords = [
      [-railSideX, railFrontZ], [railSideX, railFrontZ],
      [-railSideX, railBackZ], [railSideX, railBackZ]
    ];
    for (let pi = 0; pi < postCoords.length; pi++) {
      const [px, pz] = postCoords[pi];
      const post = markNamedPart(makeMesh(`hood_gallery_post_${pi + 1}`, postGeo, matAccentMetal));
      post.position.set(px, L.apronH - 0.006 * S, pz);
      animGroup.add(post);
    }
    postGeo.dispose();

    makeStrutBetween('hood_gallery_rail_front', [-railSideX, railY, railFrontZ], [railSideX, railY, railFrontZ], 0.008 * S, matAccentMetal, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('hood_gallery_rail_l', [railSideX, railY, railFrontZ], [railSideX, railY, railBackZ], 0.008 * S, matAccentMetal, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('hood_gallery_rail_r', [-railSideX, railY, railFrontZ], [-railSideX, railY, railBackZ], 0.008 * S, matAccentMetal, { parent: animGroup, embed: 0.008 * S });

    // Subtle hero asymmetry: 2 decorative utensil hooks + brass mini pot-holder ring on the right side rail
    const hookRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
    for (let hi = 0; hi < 2; hi++) {
      const hx = -L.hoodW * 0.24 - hi * 0.08 * S;
      const hook = makeMesh(`hood_gallery_hook_${hi + 1}`, hookRingGeo, matTrim);
      hook.position.set(hx, railY - 0.014 * S, railFrontZ);
      animGroup.add(hook);
    }
    hookRingGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [0, L.totalH, L.chimZ], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.apronH + 0.012 * S, L.hoodD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', greaseOff, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(canopyGroup, {
    name: 'col_hood_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(chimneyGroup, {
    name: 'col_hood_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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