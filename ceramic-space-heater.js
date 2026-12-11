// Asset: ceramic_space_heater | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted oscillating PTC ceramic tower space heater with recessed louver grille, glowing ceramic core, 512px OLED thermostat, and optional carry handle + remote dock.

export const meta = {
  id: 'ceramic_space_heater',
  name: 'Ceramic Space Heater',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'web3d_showcase', 'oscillating_appliance', 'heat_source', 'customizable_colorway'],
  sceneTags: ['heater', 'ceramic', 'appliance', 'ecommerce', 'product', 'home', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the top control deck for floating product callouts or temperature status UI',
    vfx_exhaust: 'Front ceramic safety grille center for warm airflow or heat shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_ivory',
      options: ['matte_ivory', 'charcoal_titanium', 'terracotta_clay']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.96,
      step: 0.05
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    oscillateYaw: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -35,
      max: 35,
      step: 5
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
      label: 'Matte Ivory Ceramic Tower',
      values: { colorway: 'matte_ivory', accentColor: '', towerHeight: 0.76, hasCarryHandle: true, oscillateYaw: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charcoal Desk Heater',
      values: { colorway: 'charcoal_titanium', accentColor: '', towerHeight: 0.56, hasCarryHandle: false, oscillateYaw: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Terracotta Studio Heater',
      values: { colorway: 'terracotta_clay', accentColor: '', towerHeight: 0.96, hasCarryHandle: true, oscillateYaw: 20, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Night Heat Mode',
      values: { colorway: 'charcoal_titanium', accentColor: '#FF6B2C', towerHeight: 0.80, hasCarryHandle: true, oscillateYaw: -15, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Handleless Swivel',
      values: { colorway: 'matte_ivory', accentColor: '#00E5FF', towerHeight: 0.70, hasCarryHandle: false, oscillateYaw: 25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_air_purifier',
    'ultrasonic_cool_mist_humidifier',
    'minimalist_desk_fan',
    'digital_room_thermostat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_ivory', 'charcoal_titanium', 'terracotta_clay'], 'matte_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.56, 0.96, 0.76);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const oscillateYaw = clamp(options.oscillateYaw, -35, 35, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasCarryHandle, oscillateYaw, nightMode, scale: S
  });

  const PALETTES = {
    matte_ivory:       { shell: '#ECE7DF', trim: '#2B3038', metal: '#C6CDD4', grille: '#262A31', glow: '#FF6B2C', led: '#00E5FF', handle: '#5A3D28' },
    charcoal_titanium: { shell: '#363C46', trim: '#1F232A', metal: '#A8B3BE', grille: '#1A1E24', glow: '#FF7A2F', led: '#38BDF8', handle: '#2B2F36' },
    terracotta_clay:   { shell: '#C86D51', trim: '#322925', metal: '#D4A24C', grille: '#2A2320', glow: '#FF8C32', led: '#FFCA3A', handle: '#6E4726' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.016 * S;
  const baseH = 0.056 * S;
  const rBase = 0.165 * S;
  const rCollar = 0.118 * S;
  const bodyW = 0.235 * S;
  const bodyH = towerHeight * S;
  const bodyD = 0.205 * S;
  const bodyTaper = 0.94;
  const rBody = 0.048 * S;
  const grilleW = bodyW * 0.66;
  const grilleH = bodyH * 0.56;
  const grilleCenterY = bodyH * 0.44;
  const displayCenterY = bodyH * 0.82;
  const deckH = 0.024 * S;
  const rDial = 0.028 * S;
  const yawRad = (oscillateYaw * Math.PI) / 180;

  const L = strictLayout({
    S, footH, baseH, rBase, rCollar, bodyW, bodyH, bodyD, bodyTaper, rBody,
    grilleW, grilleH, grilleCenterY, displayCenterY, deckH, rDial, yawRad,
    baseTopY: footH + baseH,
    grilleFrontZ: bodyD * 0.5 * (1 - (1 - bodyTaper) * 0.44) + 0.014 * S
  });

  const evalBodyHalfW = (u) => L.bodyW * 0.5 * (1 - (1 - L.bodyTaper) * u);
  const evalBodyHalfD = (u) => L.bodyD * 0.5 * (1 - (1 - L.bodyTaper) * u);

  const matShell = makeMat('mat_heater_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_heater_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_heater_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrille = makeMat('mat_heater_grille', 'metal_hardware', {
    color: pal.grille, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHandle = makeMat('mat_heater_handle', 'secondary_trim', {
    color: pal.handle, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_heater_glass', 'glass_clear', {
    color: '#A8C8D8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matPtcCore = makeMat('mat_heater_ptc_core', 'emissive_core', {
    color: glowHex, roughness: 0.26, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_heater_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSwitchRed = makeMat('mat_heater_switch_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_heater_shell) matByName.mat_heater_shell.color.set(p.shell);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_metal) matByName.mat_heater_metal.color.set(p.metal);
    if (matByName.mat_heater_grille) matByName.mat_heater_grille.color.set(p.grille);
    if (matByName.mat_heater_handle) matByName.mat_heater_handle.color.set(p.handle);
    if (matByName.mat_heater_ptc_core) {
      matByName.mat_heater_ptc_core.color.set(gHex);
      setDayEmissive(matByName.mat_heater_ptc_core, gHex, 0.32);
      setNightEmissive(matByName.mat_heater_ptc_core, gHex, 1.55);
    }
    if (matByName.mat_heater_led) {
      matByName.mat_heater_led.color.set(lHex);
      setDayEmissive(matByName.mat_heater_led, lHex, 0.28);
      setNightEmissive(matByName.mat_heater_led, lHex, 1.45);
    }
  });

  // 1. Static Weighted Anti-Tip Base & Rear Power Cord Assembly
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.baseH * 0.22],
    [L.rBase * 0.98, L.baseH * 0.65],
    [L.rBase * 0.84, L.baseH],
    [0, L.baseH]
  ], 24);
  const baseMesh = markNamedPart(makeMesh('heater_base_plinth', baseGeo, matTrim));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.08, 0],
    [L.rCollar * 1.05, 0.016 * S],
    [L.rCollar * 0.96, 0.024 * S],
    [0, 0.024 * S]
  ], 22);
  const baseCollar = markNamedPart(makeMesh('heater_swivel_collar', collarGeo, matMetal));
  baseCollar.position.set(0, L.baseTopY - 0.006 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`heater_rubber_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * L.rBase * 0.72, (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * L.rBase * 0.72);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const tipSensor = makeMesh('heater_tip_sensor_nub', makeRoundedBox(0.026 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
  tipSensor.position.set(0, L.footH + L.baseH * 0.45, L.rBase - 0.004 * S);
  animGroup.add(tipSensor);

  const cordBootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.022 * S], [0.009 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const cordBoot = makeMesh('heater_cord_boot', cordBootGeo, matTrim);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(0, L.footH + L.baseH * 0.48, -L.rBase + 0.008 * S);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + L.baseH * 0.48, -L.rBase - 0.020 * S],
    [0.028 * S, L.footH + 0.018 * S, -L.rBase - 0.068 * S],
    [0.075 * S, 0.014 * S, -L.rBase - 0.088 * S],
    [0.115 * S, 0.016 * S, -L.rBase - 0.048 * S]
  ], 0.0065 * S, 14, 8);
  const cordMesh = makeMesh('heater_power_cord', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugBody = makeMesh('heater_power_plug', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.046 * S, 0.006 * S, 1, 2.5)), matTrim);
  plugBody.position.set(0.125 * S, 0.018 * S, -L.rBase - 0.036 * S);
  plugBody.rotation.y = 0.55;
  animGroup.add(plugBody);

  // 2. Oscillating Tower Pivot & Zeroed Offset Sink
  const oscillatorPivot = markNamedPart(mountPivotAtLocal('oscillator_pivot', animGroup, [0, L.baseTopY, 0], {
    role: 'oscillator_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] },
    idleMotion: { swayAmpDeg: 35, swayHz: 0.12 }
  }));
  const oscOff = makeOffsetGroup(oscillatorPivot, 'oscillator_yaw_offset', { rot: [0, L.yawRad, 0] });

  // 3. Primary Ceramic Tower Housing (G2 Rounded Tapered Monolith)
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, L.rBody, 3, roleProfile.smoothness, L.bodyTaper);
  const bodyMesh = markNamedPart(makeMesh('heater_tower_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyH * 0.5 + 0.008 * S, 0);
  oscOff.add(bodyMesh);
  bodyGeo.dispose();

  // Side Brushed Metal Accent Ribs (hugging tapered sides cleanly)
  const ribSlope = Math.atan2((L.bodyW * (1 - L.bodyTaper)) * 0.5, L.bodyH);
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.80, 0.026 * S, 0.005 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rib = markNamedPart(makeMesh(`heater_side_rib_${tag}`, sideRibGeo, matMetal));
    rib.position.set(sgn * (evalBodyHalfW(0.50) + 0.002 * S), L.bodyH * 0.50 + 0.008 * S, 0);
    rib.rotation.z = sgn * ribSlope;
    oscOff.add(rib);
  }
  sideRibGeo.dispose();

  // 4. Front Recessed Ceramic Heating Grille & Glowing PTC Core
  const grilleFaceZ = evalBodyHalfD(0.44);
  const grilleBezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.grilleW, L.grilleH, 0.036 * S, 0.016 * S, 0.026 * S, 0.007 * S, { upAxis: '+z' })
  );
  const grilleBezel = markNamedPart(makeMesh('heater_grille_bezel', grilleBezelGeo, matMetal));
  grilleBezel.position.set(0, L.grilleCenterY, grilleFaceZ - 0.004 * S);
  oscOff.add(grilleBezel);
  grilleBezelGeo.dispose();

  const cavityBackGeo = makeRoundedBox(L.grilleW - 0.030 * S, L.grilleH - 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const cavityBack = makeMesh('heater_cavity_reflector', cavityBackGeo, matTrim);
  cavityBack.position.set(0, L.grilleCenterY, grilleFaceZ - 0.010 * S);
  oscOff.add(cavityBack);
  cavityBackGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', oscOff, [0, L.grilleCenterY, grilleFaceZ - 0.001 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));
  const ptcBarGeo = makeRoundedBox(0.016 * S, L.grilleH - 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const ptcCount = 4;
  for (let i = 0; i < ptcCount; i++) {
    const px = ((i / (ptcCount - 1)) - 0.5) * (L.grilleW - 0.068 * S);
    const ptcBar = makeMesh(`heater_ptc_element_${i + 1}`, ptcBarGeo, matPtcCore, false);
    ptcBar.position.set(px, 0, 0);
    corePivot.add(ptcBar);
  }
  ptcBarGeo.dispose();

  const louverCount = 9;
  const louverGeo = makeRoundedBox(L.grilleW - 0.034 * S, 0.0075 * S, 0.014 * S, 0.0025 * S, 1, 2.5);
  for (let i = 0; i < louverCount; i++) {
    const frac = (i + 1) / (louverCount + 1);
    const ly = L.grilleCenterY + (frac - 0.5) * (L.grilleH - 0.036 * S);
    const louver = makeMesh(`heater_front_louver_${i + 1}`, louverGeo, matGrille);
    louver.position.set(0, ly, grilleFaceZ + 0.009 * S);
    louver.rotation.x = 0.22;
    oscOff.add(louver);
  }
  louverGeo.dispose();

  const tieRodGeo = makeRoundedBox(0.006 * S, L.grilleH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const rod = makeMesh(`heater_grille_rod_${sgn > 0 ? 'l' : 'r'}`, tieRodGeo, matGrille);
    rod.position.set(sgn * L.grilleW * 0.24, L.grilleCenterY, grilleFaceZ + 0.010 * S);
    oscOff.add(rod);
  }
  tieRodGeo.dispose();

  // 5. Upper Front OLED Thermostat Display & Glass Lens
  const dispFaceZ = evalBodyHalfD(0.82);
  const dispW = L.bodyW * 0.56;
  const dispH = 0.072 * S;
  const dispHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(dispW, dispH, 0.022 * S, 0.008 * S, 2, 2.5));
  const dispHousing = markNamedPart(makeMesh('heater_display_bezel', dispHousingGeo, matTrim));
  dispHousing.position.set(0, L.displayCenterY, dispFaceZ + 0.002 * S);
  oscOff.add(dispHousing);
  dispHousingGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_heater_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 118px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('22°C', 36, h * 0.52, w * 0.54);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('PTC HI', w - 34, h * 0.34, w * 0.32);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ECO · OSC', w - 34, h * 0.70, w * 0.34);
  }, {
    width: 512, height: 224, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('heater_display_oled', dispHousing, matDisplayDecal, [dispW * 0.86, dispH * 0.76], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: oscOff
  });

  const dispGlassGeo = makeRoundedBox(dispW * 0.90, dispH * 0.82, 0.004 * S, 0.002 * S, 1, 2.4);
  const dispGlass = makeMesh('heater_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, L.displayCenterY, dispFaceZ + 0.020 * S);
  oscOff.add(dispGlass);
  dispGlassGeo.dispose();

  // 6. Top Control Deck, Knurled Thermostat Dial & Tactile Buttons (Top-Down Hero Detail)
  const topY = L.bodyH + 0.008 * S;
  const topW = evalBodyHalfW(1.0) * 1.72;
  const topD = evalBodyHalfD(1.0) * 1.66;
  const deckGeo = makeRecessedPanel(topW, L.deckH, topD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('heater_top_control_deck', deckGeo, matTrim));
  deckMesh.position.set(0, topY + L.deckH * 0.35, 0);
  oscOff.add(deckMesh);
  deckGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.86, 0.022 * S], [0, 0.022 * S]
  ], 18));
  const dialMesh = markNamedPart(makeMesh('heater_thermostat_dial', dialGeo, matMetal));
  dialMesh.position.set(0, topY + L.deckH * 0.42, -0.012 * S);
  oscOff.add(dialMesh);
  dialGeo.dispose();

  const dialLedGeo = new THREE.TorusGeometry(L.rDial * 1.12, 0.0038 * S, 8, 22);
  const dialLed = makeMesh('heater_power_led_ring', dialLedGeo, matLed, false);
  dialLed.rotation.x = Math.PI * 0.5;
  dialLed.position.set(0, topY + L.deckH * 0.46, -0.012 * S);
  oscOff.add(dialLed);
  dialLedGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (const [idx, bx] of [[-0.042 * S], [0], [0.042 * S]].map((v, i) => [i + 1, v[0]])) {
    const btn = makeMesh(`heater_top_button_${idx}`, btnGeo, idx === 2 ? matLed : matMetal, idx !== 2);
    btn.position.set(bx, topY + L.deckH * 0.45, 0.044 * S);
    oscOff.add(btn);
  }
  btnGeo.dispose();

  // 7. Rear Air Intake Louvers, Rocker Switch & Rating Plate (Back 3/4 Polish)
  const rearIntakeZ = -evalBodyHalfD(0.46);
  const rearBayGeo = makeRecessedPanel(L.grilleW * 0.92, L.grilleH * 0.86, 0.028 * S, 0.014 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('heater_rear_intake_bay', rearBayGeo, matTrim));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.bodyH * 0.46, rearIntakeZ + 0.005 * S);
  oscOff.add(rearBay);
  rearBayGeo.dispose();

  const rearLouverGeo = makeRoundedBox(L.grilleW * 0.78, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const frac = (i + 1) / 7;
    const ry = L.bodyH * 0.46 + (frac - 0.5) * (L.grilleH * 0.72);
    const rl = makeMesh(`heater_rear_louver_${i + 1}`, rearLouverGeo, matGrille);
    rl.position.set(0, ry, rearIntakeZ - 0.006 * S);
    rl.rotation.x = -0.24;
    oscOff.add(rl);
  }
  rearLouverGeo.dispose();

  const switchZ = -evalBodyHalfD(0.14);
  const switchBezel = makeMesh('heater_rear_switch_bezel', makeRoundedBox(0.032 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.4), matTrim);
  switchBezel.position.set(0.048 * S, L.bodyH * 0.14, switchZ - 0.002 * S);
  const switchToggle = makeMesh('heater_rear_rocker_switch', makeRoundedBox(0.018 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4), matSwitchRed);
  switchToggle.position.set(0.048 * S, L.bodyH * 0.14, switchZ - 0.009 * S);
  switchToggle.rotation.x = 0.24;
  oscOff.add(switchBezel, switchToggle);

  const matSpecDecal = makeCanvasDecal('mat_heater_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1500W PTC CERAMIC', w * 0.5, h * 0.30, w - 28);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('220-240V · AUTO TIP-OFF', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('heater_rear_spec_plate', bodyMesh, matSpecDecal, [0.095 * S, 0.046 * S], {
    face: '-z', offsetUV: [-0.024 * S, -L.bodyH * 0.36], surfaceOffset: 0.0045 * S, parent: oscOff
  });

  // 8. Optional Arched Leather/Metal Carry Handle & Rear Remote Dock (Structure Knob)
  if (hasCarryHandle) {
    const hSpanX = topW * 0.46;
    const hCollarGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.018 * S], [0, 0.018 * S]], 12);
    for (const sgn of [-1, 1]) {
      const collar = makeMesh(`heater_handle_collar_${sgn > 0 ? 'l' : 'r'}`, hCollarGeo, matMetal);
      collar.position.set(sgn * hSpanX, topY + L.deckH * 0.55, 0);
      oscOff.add(collar);
    }
    hCollarGeo.dispose();

    const handleGeo = makeTaperedTube([
      [-hSpanX, topY + L.deckH * 0.62, 0],
      [-hSpanX * 0.88, topY + 0.068 * S, 0],
      [0, topY + 0.088 * S, 0],
      [hSpanX * 0.88, topY + 0.068 * S, 0],
      [hSpanX, topY + L.deckH * 0.62, 0]
    ], 0.011 * S, 18, 10, { profile: 'strap', aspect: 0.58, widthHint: [0, 0, 1] });
    const handleMesh = markNamedPart(makeMesh('heater_carry_handle', handleGeo, matHandle));
    oscOff.add(handleMesh);
    handleGeo.dispose();

    const dockZ = -evalBodyHalfD(0.84);
    const remoteDock = markNamedPart(makeMesh('heater_remote_dock', makeRoundedBox(0.052 * S, 0.098 * S, 0.020 * S, 0.006 * S, 1, 2.5), matTrim));
    remoteDock.position.set(0, L.bodyH * 0.84, dockZ - 0.005 * S);
    const remoteBody = makeMesh('heater_remote_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.092 * S, 0.014 * S, 0.005 * S, 1, 2.5)), matMetal);
    remoteBody.position.set(0, L.bodyH * 0.855, dockZ - 0.014 * S);
    const remoteBtnGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.006 * S, 8);
    const rBtnTop = makeMesh('heater_remote_btn_pwr', remoteBtnGeo, matSwitchRed);
    rBtnTop.rotation.x = Math.PI * 0.5;
    rBtnTop.position.set(0, L.bodyH * 0.875, dockZ - 0.022 * S);
    const rBtnMid = makeMesh('heater_remote_btn_osc', remoteBtnGeo, matTrim);
    rBtnMid.rotation.x = Math.PI * 0.5;
    rBtnMid.position.set(0, L.bodyH * 0.852, dockZ - 0.022 * S);
    oscOff.add(remoteDock, remoteBody, rBtnTop, rBtnMid);
    remoteBtnGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.baseTopY + L.bodyH + (hasCarryHandle ? 0.165 : 0.105) * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('vfx_exhaust', oscOff, [0, L.grilleCenterY, L.grilleFrontZ + 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_ceramic_heater',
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