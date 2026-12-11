// Asset: cafe_bean_grinder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Commercial countertop espresso bean grinder with conical glass hopper, hinged lid, doser lever, and optional docked portafilter.

export const meta = {
  id: 'cafe_bean_grinder',
  name: 'Cafe Bean Grinder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'grinder', 'espresso', 'retro_tech', 'kitchen', 'barista'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of closed bean hopper lid for stacking small cafe signage or accessories',
    interior_socket: 'Inside clear bean hopper cavity for coffee bean refills or aroma VFX',
    slot_1: 'Front stainless portafilter fork cradle for docking an espresso portafilter or dosing cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_brass',
      options: ['espresso_brass', 'mint_retro', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hopperHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.14,
      max: 0.30,
      step: 0.02
    },
    hasPortafilterAndTray: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Brass Barista',
      values: { colorway: 'espresso_brass', accentColor: '', hopperHeight: 0.22, hasPortafilterAndTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Home Grinder',
      values: { colorway: 'mint_retro', accentColor: '', hopperHeight: 0.14, hasPortafilterAndTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Commercial Obsidian Tower',
      values: { colorway: 'matte_obsidian', accentColor: '', hopperHeight: 0.30, hasPortafilterAndTray: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Shift Espresso Bar',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', hopperHeight: 0.24, hasPortafilterAndTray: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Fork Retro Mint',
      values: { colorway: 'mint_retro', accentColor: '#00E5FF', hopperHeight: 0.26, hasPortafilterAndTray: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_espresso_machine',
    'barista_tamper_station',
    'ceramic_latte_cup_set',
    'roasted_coffee_bean_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_brass', 'mint_retro', 'matte_obsidian'], 'espresso_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hopperHeight = clamp(options.hopperHeight, 0.14, 0.30, 0.22);
  const hasPortafilterAndTray = options.hasPortafilterAndTray !== undefined ? Boolean(options.hasPortafilterAndTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hopperHeight, hasPortafilterAndTray, openAmount, nightMode, scale: scaleVal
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
    espresso_brass: { body: '#6B2C24', trim: '#D4A24C', steel: '#B8C4D0', dark: '#2B2F36', wood: '#7C4B27', led: '#FF9E2C', screenBg: '#191412' },
    mint_retro:     { body: '#6BB8A8', trim: '#DCE4EC', steel: '#C2CDD8', dark: '#363E47', wood: '#9C6B3F', led: '#00E5FF', screenBg: '#122026' },
    matte_obsidian: { body: '#2E333B', trim: '#C89B4B', steel: '#9BA6B2', dark: '#1D2026', wood: '#5A3A22', led: '#FF9E2C', screenBg: '#14171D' }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.020 * S;
  const rFoot = 0.022 * S;
  const baseW = 0.22 * S;
  const baseH = 0.044 * S;
  const baseD = 0.33 * S;
  const deckY = footH + baseH;
  const bodyW = 0.176 * S;
  const bodyH = 0.255 * S;
  const bodyD = 0.172 * S;
  const bodyZ = -0.056 * S;
  const bodyTopY = deckY + bodyH;
  const collarH = 0.032 * S;
  const rCollarOuter = 0.072 * S;
  const rCollarInner = 0.062 * S;
  const hopperBotY = bodyTopY + collarH - 0.008 * S;
  const hopperH = hopperHeight * S;
  const hopperTopY = hopperBotY + hopperH;
  const rHopperBot = 0.052 * S;
  const rHopperTop = 0.098 * S;
  const hopperWall = 0.007 * S;
  const lidH = 0.022 * S;
  const knobH = 0.024 * S;
  const rKnob = 0.020 * S;
  const chuteY = deckY + bodyH * 0.68;
  const chuteZ = bodyZ + bodyD * 0.5 + 0.056 * S;
  const forkY = deckY + 0.098 * S;
  const forkZ = bodyZ + bodyD * 0.5 + 0.076 * S;
  const rBasket = 0.038 * S;
  const trayW = 0.156 * S;
  const trayH = 0.022 * S;
  const trayD = 0.118 * S;
  const trayZ = baseD * 0.5 - trayD * 0.5 - 0.016 * S;
  const leverX = -(bodyW * 0.5 + 0.012 * S);
  const leverY = deckY + bodyH * 0.72;
  const leverZ = bodyZ + 0.018 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.55, 2.32);

  const L = strictLayout({
    S, footH, rFoot, baseW, baseH, baseD, deckY,
    bodyW, bodyH, bodyD, bodyZ, bodyTopY,
    collarH, rCollarOuter, rCollarInner,
    hopperBotY, hopperH, hopperTopY, rHopperBot, rHopperTop, hopperWall,
    lidH, knobH, rKnob,
    chuteY, chuteZ, forkY, forkZ, rBasket,
    trayW, trayH, trayD, trayZ,
    leverX, leverY, leverZ, smoothness,
    hasPortafilterAndTray
  });

  const matBody = makeMat('mat_grinder_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_grinder_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_grinder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_grinder_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_grinder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03
  });
  const matBeans = makeMat('mat_coffee_beans', 'secondary_trim', {
    color: '#3D2416', roughness: 0.48, metalness: 0.04
  });
  const matGrounds = makeMat('mat_coffee_grounds', 'secondary_trim', {
    color: '#4A2B18', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_hopper_glass', 'glass_clear', {
    color: '#E6F4FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_grinder_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_grinder_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('18.5g', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ESPRESSO · FINE', w * 0.5, h * 0.72, w - 48);
    for (let i = 0; i < 9; i++) {
      ctx2d.fillStyle = i < 6 ? ledHex : '#4A525E';
      ctx2d.fillRect(42 + i * 32, h * 0.82, 22, 12);
    }
  }, {
    width: 384, height: 224, roughness: 0.16, metalness: 0.08,
    transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_grinder_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D399';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BARISTA CB-64', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V · 64MM BURR', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_grinder_body) matByName.mat_grinder_body.color.set(p.body);
    if (matByName.mat_grinder_trim) matByName.mat_grinder_trim.color.set(p.trim);
    if (matByName.mat_grinder_steel) matByName.mat_grinder_steel.color.set(p.steel);
    if (matByName.mat_grinder_rubber) matByName.mat_grinder_rubber.color.set(p.dark);
    if (matByName.mat_grinder_wood) matByName.mat_grinder_wood.color.set(p.wood);
    if (matByName.mat_grinder_led) {
      matByName.mat_grinder_led.color.set(lHex);
      setDayEmissive(matByName.mat_grinder_led, lHex, 0.20);
      setNightEmissive(matByName.mat_grinder_led, lHex, 1.45);
    }
    if (matByName.mat_grinder_display_decal) {
      setDayEmissive(matByName.mat_grinder_display_decal, lHex, 0.14);
      setNightEmissive(matByName.mat_grinder_display_decal, lHex, 0.85);
    }
  });

  // 1. Four Rubber Feet + Cast Base Deck
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`grinder_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.95
  }));
  const baseMesh = markNamedPart(makeMesh('grinder_base_deck', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.008 * S, 0.012 * S, L.baseD + 0.008 * S, 0.006 * S, {
    segments: 1, smoothness: 2.4
  }));
  const baseTrim = makeMesh('grinder_base_trim', baseTrimGeo, matTrim);
  baseTrim.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // 2. Sculpted Motor Column & Side Cooling Fins
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH + 0.014 * S, L.bodyD, 0.030 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.90
  }));
  const bodyMesh = markNamedPart(makeMesh('grinder_motor_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.deckY + L.bodyH * 0.5 - 0.004 * S, L.bodyZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, L.bodyD * 0.54, 0.004 * S, {
    segments: 1, smoothness: 2.3
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let i = 0; i < 4; i++) {
      const fin = makeMesh(`grinder_cooling_fin_${tag}_${i + 1}`, finGeo, matTrim);
      const fy = L.deckY + 0.045 * S + i * 0.024 * S;
      fin.position.set(sx * (L.bodyW * 0.485), fy, L.bodyZ - 0.008 * S);
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  // 3. Front Recessed Control Panel, Timer Display, Buttons & Power LED
  const panelW = 0.094 * S;
  const panelH = 0.062 * S;
  const panelD = 0.022 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.010 * S, 0.008 * S, 0.004 * S, { face: '+z' });
  const panelMesh = markNamedPart(makeMesh('grinder_control_panel', panelGeo, matRubber));
  panelMesh.position.set(0, L.deckY + L.bodyH * 0.83, L.bodyZ + L.bodyD * 0.46 + 0.008 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  mountSurfaceDecal('grinder_timer_display', panelMesh, matDisplayDecal, [panelW * 0.78, panelH * 0.68], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const btnGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.007 * S, 0.010 * S], [0, 0.010 * S]
  ], 10);
  for (const [bIdx, bx] of [-0.026 * S, 0.026 * S].entries()) {
    const btn = makeMesh(`grinder_dose_btn_${bIdx + 1}`, btnGeo, matSteel);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(bx, L.deckY + L.bodyH * 0.64, L.bodyZ + L.bodyD * 0.475);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.006 * S], [0, 0.006 * S]
  ], 10);
  const ledBezel = makeMesh('grinder_led_bezel', ledBezelGeo, matTrim);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0.056 * S, L.deckY + L.bodyH * 0.83, L.bodyZ + L.bodyD * 0.465);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledMesh = markNamedPart(makeMesh('grinder_power_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matLed, false));
  ledMesh.position.set(0.056 * S, L.deckY + L.bodyH * 0.83, L.bodyZ + L.bodyD * 0.473);
  animGroup.add(ledMesh);

  // 4. Front Grounds Chute & Portafilter Fork Cradle
  const chuteHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.074 * S, 0.088 * S, 0.014 * S, {
    segments: 2, smoothness: 2.25, taper: 0.88
  }));
  const chuteHood = markNamedPart(makeMesh('grinder_spout_hood', chuteHoodGeo, matSteel));
  chuteHood.position.set(0, L.chuteY - 0.010 * S, L.chuteZ - 0.014 * S);
  animGroup.add(chuteHood);
  chuteHoodGeo.dispose();

  const spoutGeo = makeBeveledExtrude([
    [-0.022 * S, 0.030 * S], [0.022 * S, 0.030 * S],
    [0.016 * S, -0.028 * S], [-0.016 * S, -0.028 * S]
  ], 0.032 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const spoutMesh = makeMesh('grinder_spout_nozzle', spoutGeo, matTrim);
  spoutMesh.rotation.x = 0.28;
  spoutMesh.position.set(0, L.chuteY - 0.044 * S, L.chuteZ + 0.014 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const forkPts = [
    [-0.048 * S, -0.056 * S], [-0.028 * S, -0.056 * S],
    [-0.028 * S, 0.016 * S], [-0.018 * S, 0.030 * S],
    [0.018 * S, 0.030 * S], [0.028 * S, 0.016 * S],
    [0.028 * S, -0.056 * S], [0.048 * S, -0.056 * S],
    [0.048 * S, 0.046 * S], [-0.048 * S, 0.046 * S]
  ];
  const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.012 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const forkMesh = markNamedPart(makeMesh('grinder_portafilter_fork', forkGeo, matSteel));
  forkMesh.position.set(0, L.forkY, L.forkZ - 0.010 * S);
  animGroup.add(forkMesh);
  forkGeo.dispose();

  const forkStemGeo = makeRoundedBox(0.054 * S, 0.034 * S, 0.044 * S, 0.008 * S, { segments: 1, smoothness: 2.3 });
  const forkStem = makeMesh('grinder_fork_bracket', forkStemGeo, matRubber);
  forkStem.position.set(0, L.forkY - 0.006 * S, L.bodyZ + L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(forkStem);
  forkStemGeo.dispose();

  // 5. Rear Louver Vent Panel, Brass Spec Nameplate & Power Cord Gland (Back-3/4 Polish)
  const rearVentGeo = makeRecessedPanel(0.104 * S, 0.072 * S, 0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('grinder_rear_vent', rearVentGeo, matRubber));
  rearVent.position.set(0, L.deckY + L.bodyH * 0.34, L.bodyZ - L.bodyD * 0.47);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(0.078 * S, 0.006 * S, 0.010 * S, 0.002 * S, { segments: 1, smoothness: 2.4 });
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`grinder_rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.rotation.x = -0.35;
    slat.position.set(0, L.deckY + L.bodyH * 0.25 + i * 0.014 * S, L.bodyZ - L.bodyD * 0.48 - 0.002 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  mountSurfaceDecal('grinder_rear_nameplate', bodyMesh, matRearPlateDecal, [0.096 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0, 0.048 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const cordPts = [
    [0, L.deckY + 0.022 * S, L.bodyZ - L.bodyD * 0.46],
    [0, L.deckY + 0.018 * S, L.bodyZ - L.bodyD * 0.5 - 0.024 * S],
    [0.014 * S, L.footH + 0.016 * S, L.bodyZ - L.bodyD * 0.5 - 0.046 * S],
    [0.032 * S, L.footH + 0.010 * S, L.bodyZ - L.bodyD * 0.5 - 0.040 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.010 * S, 0.007 * S, 0.006 * S, 0.006 * S], 12, 8);
  const cordMesh = makeMesh('grinder_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 6. Micrometer Grind Adjustment Collar & Calibration Pointer
  const collarPts = makeCogPoints(22, L.rCollarOuter, L.rCollarInner, 0.54);
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, L.collarH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const collarMesh = markNamedPart(makeMesh('grinder_adjust_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bodyTopY + L.collarH * 0.5 - 0.004 * S, L.bodyZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0], [L.rHopperBot + 0.012 * S, 0],
    [L.rHopperBot + 0.012 * S, L.collarH + 0.012 * S],
    [0, L.collarH + 0.012 * S]
  ], 18);
  const neckMesh = makeMesh('grinder_burr_neck', neckGeo, matSteel);
  neckMesh.position.set(0, L.bodyTopY - 0.008 * S, L.bodyZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const pointerGeo = makeBeveledExtrude([
    [-0.008 * S, 0], [0.008 * S, 0], [0, 0.020 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const pointerMesh = makeMesh('grinder_collar_pointer', pointerGeo, matSteel);
  pointerMesh.position.set(0, L.bodyTopY - 0.006 * S, L.bodyZ + L.rCollarOuter + 0.004 * S);
  animGroup.add(pointerMesh);
  pointerGeo.dispose();

  // 7. Clear Conical Bean Hopper & Roasted Coffee Beans Inside
  const hopperGroup = makeGroup('grinder_hopper_group');
  animGroup.add(hopperGroup);

  const hopperGeo = makeLatheProfile([
    [0, 0],
    [L.rHopperBot, 0],
    [L.rHopperBot * 1.04, L.hopperH * 0.16],
    [L.rHopperTop, L.hopperH],
    [L.rHopperTop - L.hopperWall, L.hopperH],
    [L.rHopperBot * 1.04 - L.hopperWall, L.hopperH * 0.16],
    [L.rHopperBot - L.hopperWall, L.hopperWall],
    [0, L.hopperWall]
  ], 24);
  const hopperMesh = markNamedPart(makeMesh('grinder_hopper_shell', hopperGeo, matGlass, false));
  hopperMesh.position.set(0, L.hopperBotY, L.bodyZ);
  hopperGroup.add(hopperMesh);
  hopperGeo.dispose();

  const hopperRimGeo = makeLatheProfile([
    [L.rHopperTop - L.hopperWall * 1.2, 0],
    [L.rHopperTop + 0.004 * S, 0],
    [L.rHopperTop + 0.004 * S, 0.012 * S],
    [L.rHopperTop - L.hopperWall * 1.2, 0.012 * S],
    [L.rHopperTop - L.hopperWall * 1.2, 0]
  ], 24);
  const hopperRim = makeMesh('grinder_hopper_rim', hopperRimGeo, matTrim);
  hopperRim.position.set(0, L.hopperTopY - 0.008 * S, L.bodyZ);
  hopperGroup.add(hopperRim);
  hopperRimGeo.dispose();

  const fillH = L.hopperH * 0.56;
  const rFillTop = L.rHopperBot + (L.rHopperTop - L.rHopperBot) * 0.54 - L.hopperWall - 0.006 * S;
  const beanMoundGeo = makeLatheProfile([
    [0, 0],
    [L.rHopperBot - L.hopperWall - 0.005 * S, 0],
    [rFillTop, fillH * 0.88],
    [rFillTop * 0.65, fillH],
    [0, fillH * 1.04]
  ], 18);
  const beanMound = markNamedPart(makeMesh('grinder_bean_mound', beanMoundGeo, matBeans));
  beanMound.position.set(0, L.hopperBotY + L.hopperWall + 0.002 * S, L.bodyZ);
  hopperGroup.add(beanMound);
  beanMoundGeo.dispose();

  const singleBeanGeo = makeSmoothBlob(0.010 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.4, scaleX: 0.78, scaleY: 0.58, scaleZ: 1.28, seed: 11
  });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.3;
    const rad = (i % 2 === 0 ? 0.55 : 0.30) * rFillTop;
    const bean = makeMesh(`grinder_hero_bean_${i + 1}`, singleBeanGeo, matBeans);
    bean.position.set(
      Math.cos(ang) * rad,
      L.hopperBotY + L.hopperWall + fillH * 0.96 + (rand() - 0.5) * 0.006 * S,
      L.bodyZ + Math.sin(ang) * rad
    );
    bean.rotation.set((rand() - 0.5) * 0.5, ang + 0.7, (rand() - 0.5) * 0.5);
    hopperGroup.add(bean);
  }
  singleBeanGeo.dispose();

  // 8. Articulated Hinged Hopper Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hopperTopY, L.bodyZ - L.rHopperTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.020 * S, 0.005 * S, {
    segments: 1, smoothness: 2.3
  }));
  const hingeKnuckle = makeMesh('grinder_lid_hinge', hingeKnuckleGeo, matTrim);
  hingeKnuckle.position.set(0, 0.002 * S, 0.002 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rHopperTop - L.hopperWall - 0.002 * S, -0.004 * S],
    [L.rHopperTop + 0.005 * S, 0],
    [L.rHopperTop + 0.005 * S, L.lidH * 0.45],
    [L.rHopperTop * 0.78, L.lidH],
    [0, L.lidH * 1.12]
  ], 24);
  const lidMesh = markNamedPart(makeMesh('grinder_hopper_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rHopperTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.52, 0],
    [L.rKnob * 0.44, L.knobH * 0.45],
    [L.rKnob, L.knobH * 0.75],
    [L.rKnob * 0.85, L.knobH],
    [0, L.knobH * 1.05]
  ], 16);
  const lidKnob = markNamedPart(makeMesh('grinder_lid_knob', knobGeo, matTrim));
  lidKnob.position.set(0, L.lidH - 0.002 * S, L.rHopperTop);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  // 9. Articulated Side Doser Pull Lever
  const leverBossGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const leverBoss = makeMesh('grinder_lever_boss', leverBossGeo, matTrim);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(L.leverX + 0.012 * S, L.leverY, L.leverZ);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'doser_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.65, 0, 0] });

  const leverTipPos = [-0.018 * S, -0.022 * S, 0.096 * S];
  makeStrutBetween('grinder_lever_arm', [0.006 * S, 0, 0], leverTipPos, [0.006 * S, 0.005 * S], matSteel, {
    embed: 0.008 * S, radialSeg: 10, parent: leverOffset
  });

  const leverHandleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0.005 * S], [0.015 * S, 0.022 * S],
    [0.013 * S, 0.044 * S], [0, 0.048 * S]
  ], 14);
  const leverHandle = markNamedPart(makeMesh('grinder_lever_handle', leverHandleGeo, matWood));
  leverHandle.rotation.x = Math.PI * 0.5;
  leverHandle.position.set(leverTipPos[0], leverTipPos[1], leverTipPos[2] - 0.006 * S);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // 10. Conditional Structure: Stainless Catch Tray + Docked Espresso Portafilter
  if (L.hasPortafilterAndTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, L.trayH * 0.55, 0.004 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('grinder_catch_tray', trayGeo, matSteel));
    trayMesh.position.set(0, L.deckY + L.trayH * 0.5 - 0.003 * S, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const grateBarGeo = makeRoundedBox(L.trayW - 0.028 * S, 0.004 * S, 0.008 * S, 0.0015 * S, { segments: 1, smoothness: 2.3 });
    for (let i = 0; i < 4; i++) {
      const bar = makeMesh(`grinder_tray_grate_${i + 1}`, grateBarGeo, matTrim);
      bar.position.set(0, L.deckY + L.trayH - 0.005 * S, L.trayZ - L.trayD * 0.30 + i * (L.trayD * 0.20));
      animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.82, 0],
      [L.rBasket * 0.94, 0.036 * S],
      [L.rBasket * 1.12, 0.042 * S],
      [L.rBasket * 1.12, 0.048 * S],
      [L.rBasket * 0.92, 0.048 * S],
      [L.rBasket * 0.82, 0.012 * S],
      [0, 0.012 * S]
    ], 22);
    const basketMesh = markNamedPart(makeMesh('grinder_portafilter_basket', basketGeo, matSteel));
    basketMesh.position.set(0, L.forkY - 0.034 * S, L.forkZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const groundsGeo = makeSmoothBlob(L.rBasket * 0.84, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 23
    });
    const groundsMesh = makeMesh('grinder_portafilter_grounds', groundsGeo, matGrounds);
    groundsMesh.position.set(0, L.forkY + 0.012 * S, L.forkZ);
    animGroup.add(groundsMesh);
    groundsGeo.dispose();

    const pfCollarGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0], [0.011 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const pfCollar = makeMesh('grinder_portafilter_collar', pfCollarGeo, matTrim);
    pfCollar.rotation.x = Math.PI * 0.5;
    pfCollar.position.set(0, L.forkY - 0.010 * S, L.forkZ + L.rBasket * 0.86);
    animGroup.add(pfCollar);
    pfCollarGeo.dispose();

    const pfHandleGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.015 * S, 0.048 * S],
      [0.018 * S, 0.102 * S], [0.014 * S, 0.116 * S], [0, 0.120 * S]
    ], 16);
    const pfHandle = markNamedPart(makeMesh('grinder_portafilter_handle', pfHandleGeo, matWood));
    pfHandle.rotation.x = Math.PI * 0.5;
    pfHandle.position.set(0, L.forkY - 0.010 * S, L.forkZ + L.rBasket * 0.86 + 0.016 * S);
    animGroup.add(pfHandle);
    pfHandleGeo.dispose();

    const pfCapGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.011 * S, 0.010 * S], [0, 0.012 * S]
    ], 14);
    const pfCap = makeMesh('grinder_portafilter_cap', pfCapGeo, matTrim);
    pfCap.rotation.x = Math.PI * 0.5;
    pfCap.position.set(0, L.forkY - 0.010 * S, L.forkZ + L.rBasket * 0.86 + 0.128 * S);
    animGroup.add(pfCap);
    pfCapGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH, L.rHopperTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hopperBotY + L.hopperH * 0.48, L.bodyZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.forkY + 0.012 * S, L.forkZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, bodyMesh, chuteHood, forkMesh], {
    name: 'col_grinder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hopperGroup, {
    name: 'col_grinder_hopper',
    type: 'capsule',
    axis: 'y',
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