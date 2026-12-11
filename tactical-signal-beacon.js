// Asset: tactical_signal_beacon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Tripod armored base, recessed telemetry HUD, telescoping mast, rotating Fresnel beacon & modular transceiver array

export const meta = {
  id: 'tactical_signal_beacon',
  name: 'Tactical Signal Beacon',
  pack: 'military_tactics',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'signal_emitter', 'customizable_colorway'],
  sceneTags: ['military', 'tactical', 'beacon', 'radar', 'comms', 'signal', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Right-side armored power/comms umbilical port',
    port_b: 'Left-side auxiliary telemetry conduit port',
    vfx_origin: 'Center of rotating Fresnel emitter core for signal pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_sand', 'arctic_recon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    hasSolarWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dishCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Olive Beacon',
      values: { colorway: 'olive_drab', accentColor: '', mastHeight: 1.35, hasSolarWings: true, dishCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desert Relay',
      values: { colorway: 'desert_sand', accentColor: '', mastHeight: 0.95, hasSolarWings: false, dishCount: 1, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Arctic Long-Range Array',
      values: { colorway: 'arctic_recon', accentColor: '', mastHeight: 1.80, hasSolarWings: true, dishCount: 3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ops Active Strobe',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', mastHeight: 1.45, hasSolarWings: true, dishCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Tri-Dish Beacon',
      values: { colorway: 'desert_sand', accentColor: '#FF3B6B', mastHeight: 1.20, hasSolarWings: false, dishCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_command_generator',
    'armored_ammo_crate',
    'portable_radar_console',
    'tactical_comms_antenna'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_recon'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.95, 1.85, 1.35);
  const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
  const dishCount = clampInt(options.dishCount, 1, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasSolarWings, dishCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_drab:   { armor: '#4E5B44', trim: '#323832', brass: '#D4A24C', rubber: '#22262A', glow: '#FF9E2C', solar: '#1B2E4B' },
    desert_sand:  { armor: '#B89B6E', trim: '#463E34', brass: '#C99640', rubber: '#2A2724', glow: '#FF9E2C', solar: '#1E2D45' },
    arctic_recon: { armor: '#C8D2DC', trim: '#3A4552', brass: '#B8C4D0', rubber: '#262D36', glow: '#00E5FF', solar: '#1A3454' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBase = 0.24 * S;
  const rFootRing = 0.56 * S;
  const footH = 0.052 * S;
  const baseHubBotY = 0.045 * S;
  const baseHubTopY = 0.22 * S;
  const coreW = 0.44 * S;
  const coreH = 0.42 * S;
  const coreD = 0.38 * S;
  const coreCenterY = baseHubTopY + coreH * 0.5 - 0.015 * S;
  const coreTopY = coreCenterY + coreH * 0.5;
  const mastTopY = Math.max(coreTopY + 0.34 * S, mastHeight * S);
  const rMastBase = 0.072 * S;
  const rMastMid = 0.054 * S;
  const rMastTop = 0.038 * S;
  const rRotorHub = 0.135 * S;
  const rDome = 0.095 * S;
  const rDish = 0.135 * S;
  const rGauge = 0.068 * S;

  const L = strictLayout({
    S, rBase, rFootRing, footH, baseHubBotY, baseHubTopY,
    coreW, coreH, coreD, coreCenterY, coreTopY, mastTopY,
    rMastBase, rMastMid, rMastTop, rRotorHub, rDome, rDish, rGauge,
    hasSolarWings, dishCount
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matArmor = makeMat('mat_beacon_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.58, metalness: 0.14, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_beacon_frame', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRotaryFrame = makeMat('mat_beacon_rotary_frame', 'metal_hardware', {
    color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matRotaryArmor = makeMat('mat_beacon_rotary_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.52, metalness: 0.18, hdrMetalness: 0.32, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotaryBrass = makeMat('mat_beacon_rotary_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matChrome = makeMat('mat_beacon_chrome', 'metal_hardware', {
    color: '#CBD5DF', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_beacon_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSolar = makeMat('mat_beacon_solar', 'secondary_trim', {
    color: pal.solar, roughness: 0.20, metalness: 0.38, hdrMetalness: 0.55
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#A8DCF5', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beacon_armor) matByName.mat_beacon_armor.color.set(p.armor);
    if (matByName.mat_beacon_rotary_armor) matByName.mat_beacon_rotary_armor.color.set(p.armor);
    if (matByName.mat_beacon_frame) matByName.mat_beacon_frame.color.set(p.trim);
    if (matByName.mat_beacon_rotary_frame) matByName.mat_beacon_rotary_frame.color.set(p.trim);
    if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.brass);
    if (matByName.mat_beacon_rotary_brass) matByName.mat_beacon_rotary_brass.color.set(p.brass);
    if (matByName.mat_beacon_rubber) matByName.mat_beacon_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_solar) matByName.mat_beacon_solar.color.set(p.solar);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(g);
      setDayEmissive(matByName.mat_beacon_core, g, 0.32);
      setNightEmissive(matByName.mat_beacon_core, g, 1.65);
    }
    if (matByName.mat_beacon_hud) {
      setDayEmissive(matByName.mat_beacon_hud, g, 0.22);
      setNightEmissive(matByName.mat_beacon_hud, g, 1.15);
    }
  });

  // 1. Central Armored Base Hub & Ground Stabilizer Ring
  const baseHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.78, 0],
    [L.rBase * 0.86, 0.03 * S],
    [L.rBase * 1.04, 0.06 * S],
    [L.rBase * 1.04, 0.14 * S],
    [L.rBase * 0.92, 0.21 * S],
    [0, 0.21 * S]
  ], 12));
  const baseHub = markNamedPart(makeMesh('beacon_base_hub', baseHubGeo, matFrame));
  baseHub.position.set(0, 0.015 * S, 0);
  animGroup.add(baseHub);
  baseHubGeo.dispose();

  const centerFootGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.72, 0], [L.rBase * 0.74, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const centerFoot = makeMesh('beacon_center_pad', centerFootGeo, matRubber);
  centerFoot.position.set(0, 0, 0);
  animGroup.add(centerFoot);
  centerFootGeo.dispose();

  // 3 Deployable Tripod Stabilizer Outriggers (30°, 150°, 270° for heroic front-3/4 stance)
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.footH, 0.17 * S, 0.014 * S, 1, 2.6));
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const spikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]], 8);

  const legAnglesDeg = [30, 150, 270];
  for (let i = 0; i < legAnglesDeg.length; i++) {
    const rad = (legAnglesDeg[i] * Math.PI) / 180;
    const cx = Math.cos(rad);
    const sz = Math.sin(rad);

    const pKnuckle = [cx * (L.rBase * 0.92), 0.17 * S, sz * (L.rBase * 0.92)];
    const pFoot = [cx * L.rFootRing, L.footH * 0.55, sz * L.rFootRing];
    const pMidLeg = [
      pKnuckle[0] * 0.45 + pFoot[0] * 0.55,
      pKnuckle[1] * 0.45 + pFoot[1] * 0.55,
      pKnuckle[2] * 0.45 + pFoot[2] * 0.55
    ];
    const pLowerHub = [cx * (L.rBase * 0.76), 0.065 * S, sz * (L.rBase * 0.76)];

    const knuckle = makeMesh(`beacon_leg_knuckle_${i + 1}`, knuckleGeo, matArmor);
    knuckle.position.set(pKnuckle[0], pKnuckle[1], pKnuckle[2]);
    knuckle.rotation.y = -rad;
    animGroup.add(knuckle);

    makeStrutBetween(`beacon_leg_strut_${i + 1}`, pKnuckle, pFoot, [0.036 * S, 0.030 * S], matArmor, {
      embed: 0.022 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`beacon_leg_brace_${i + 1}`, pLowerHub, pMidLeg, [0.018 * S, 0.016 * S], matFrame, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const pad = markNamedPart(makeMesh(`beacon_foot_pad_${i + 1}`, footPadGeo, matRubber));
    pad.position.set(pFoot[0], L.footH * 0.5, pFoot[2]);
    pad.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(pad);

    const anchorCap = makeMesh(`beacon_foot_bolt_${i + 1}`, spikeGeo, matBrass);
    anchorCap.position.set(pFoot[0], L.footH - 0.006 * S, pFoot[2]);
    animGroup.add(anchorCap);
  }
  footPadGeo.dispose();
  knuckleGeo.dispose();
  spikeGeo.dispose();

  // 2. Main Armored Tactical Core Housing
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.032 * S, 2, smoothVal, 0.90));
  const coreMesh = markNamedPart(makeMesh('beacon_core_housing', coreGeo, matArmor));
  coreMesh.position.set(0, L.coreCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Corner bumper rails around core
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.coreH * 0.88, 0.044 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`beacon_corner_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railGeo, matFrame);
      rail.position.set(sx * (L.coreW * 0.46), L.coreCenterY, sz * (L.coreD * 0.45));
      animGroup.add(rail);
    }
  }
  railGeo.dispose();

  // Front (+Z) Recessed Telemetry HUD Bay
  const hudW = 0.29 * S;
  const hudH = 0.20 * S;
  const hudD = 0.064 * S;
  const hudRecess = 0.024 * S;
  const hudPanelGeo = makeRecessedPanel(hudW, hudH, hudD, 0.024 * S, hudRecess, 0.008 * S, { upAxis: '+z' });
  const hudPanel = markNamedPart(makeMesh('beacon_hud_bezel', hudPanelGeo, matFrame));
  hudPanel.position.set(0, L.coreCenterY + 0.055 * S, L.coreD * 0.5 + 0.008 * S);
  animGroup.add(hudPanel);
  hudPanelGeo.dispose();

  const matHudDecal = makeCanvasDecal('mat_beacon_hud', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0C161D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4A';
    ctx2d.lineWidth = 3;
    for (let gx = 40; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let px = 22; px <= w - 22; px += 8) {
      const t = (px - 22) / (w - 44);
      const py = h * 0.54 + Math.sin(t * Math.PI * 6) * (h * 0.18) * Math.sin(t * Math.PI);
      if (px === 22) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCEAF4';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('TX-LOCK 418.5 MHz', 24, 44, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SIGNAL: ACTIVE', 24, h - 22, w - 48);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('beacon_hud_screen', hudPanel, matHudDecal, [hudW - 0.056 * S, hudH - 0.056 * S], {
    face: '+z', insideRecess: true, recessDepth: hudRecess, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Lower front tactile switches & status LEDs
  const switchGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8);
  for (let bi = 0; bi < 3; bi++) {
    const sw = makeMesh(`beacon_front_switch_${bi + 1}`, switchGeo, bi === 1 ? matCore : matBrass, bi !== 1);
    sw.position.set((-0.075 + bi * 0.075) * S, L.coreCenterY - 0.11 * S, L.coreD * 0.5 + 0.008 * S);
    animGroup.add(sw);
  }
  switchGeo.dispose();

  // Back (-Z) Modular Battery Pack + Cooling Fins + Circular Charge Gauge (4-view polish)
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.09 * S, 0.016 * S, 1, 2.6));
  const battPack = markNamedPart(makeMesh('beacon_battery_pack', battGeo, matFrame));
  battPack.position.set(0, L.coreCenterY - 0.01 * S, -(L.coreD * 0.5 + 0.03 * S));
  animGroup.add(battPack);
  battGeo.dispose();

  const finGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.6);
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`beacon_rear_fin_${fi + 1}`, finGeo, matArmor);
    fin.position.set(0, L.coreCenterY - 0.095 * S + fi * 0.044 * S, -(L.coreD * 0.5 + 0.078 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.024 * S], [L.rGauge * 0.84, 0.028 * S], [0, 0.028 * S]
  ], 14);
  gaugeBezelGeo.rotateX(-Math.PI * 0.5);
  const gaugeBezel = makeMesh('beacon_charge_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.position.set(0, L.coreCenterY + 0.055 * S, -(L.coreD * 0.5 + 0.072 * S));
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_beacon_charge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PWR 94%', w * 0.5, h * 0.78, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });
  mountSurfaceDecal('beacon_charge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.50, L.rGauge * 1.50], {
    face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 3. Hero Asymmetry: Left (+X) Comms Junction + Cable + Short Whip | Right (-X) Handle + Hazard Stencil + Ports
  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.16 * S, 0.14 * S, 0.014 * S, 1, 2.6));
  const junctionBox = markNamedPart(makeMesh('beacon_comms_junction', junctionGeo, matFrame));
  junctionBox.position.set(L.coreW * 0.5 + 0.025 * S, L.coreCenterY - 0.02 * S, -0.02 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const cableGeo = makeTaperedTube([
    [L.rBase * 0.82, 0.14 * S, -0.02 * S],
    [L.coreW * 0.5 + 0.095 * S, 0.22 * S, -0.02 * S],
    [L.coreW * 0.5 + 0.085 * S, L.coreCenterY - 0.08 * S, -0.02 * S],
    [L.coreW * 0.5 + 0.04 * S, L.coreCenterY - 0.05 * S, -0.02 * S]
  ], 0.018 * S, 12, 8);
  animGroup.add(makeMesh('beacon_power_cable', cableGeo, matRubber));
  cableGeo.dispose();

  const whipTipY = Math.min(L.coreTopY + 0.24 * S, L.mastTopY - 0.12 * S);
  makeStrutBetween('beacon_side_whip', [L.coreW * 0.5 + 0.03 * S, L.coreCenterY + 0.05 * S, -0.04 * S], [L.coreW * 0.5 + 0.07 * S, whipTipY, -0.06 * S], [0.010 * S, 0.004 * S], matFrame, {
    embed: 0.015 * S, radialSeg: 6, parent: animGroup
  });

  const handleGeo = makeTaperedTube([
    [-(L.coreW * 0.5 - 0.01 * S), L.coreCenterY + 0.09 * S, 0.06 * S],
    [-(L.coreW * 0.5 + 0.055 * S), L.coreCenterY + 0.09 * S, 0.06 * S],
    [-(L.coreW * 0.5 + 0.055 * S), L.coreCenterY - 0.09 * S, 0.06 * S],
    [-(L.coreW * 0.5 - 0.01 * S), L.coreCenterY - 0.09 * S, 0.06 * S]
  ], 0.014 * S, 12, 8);
  animGroup.add(makeMesh('beacon_carry_handle', handleGeo, matFrame));
  handleGeo.dispose();

  const matHazard = makeCanvasDecal('mat_beacon_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h); ctx2d.lineTo(sx + 18, h);
      ctx2d.lineTo(sx + 18 + h * 0.45, 0); ctx2d.lineTo(sx + h * 0.45, 0);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(14, h * 0.24, w - 28, h * 0.52);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RF BEACON 04', w * 0.5, h * 0.61, w - 44);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.06 });
  mountSurfaceDecal('beacon_side_stencil', coreMesh, matHazard, [0.22 * S, 0.09 * S], {
    face: '-x', offsetUV: [-0.03 * S, 0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Side Flange Ports (port_a on -X, port_b on +X)
  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.034 * S, 0.055 * S], [0, 0.055 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const portMesh = makeMesh(`beacon_port_${sgn < 0 ? 'a' : 'b'}`, portFlangeGeo, matBrass);
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.coreW * 0.48), L.coreCenterY - 0.10 * S, -0.07 * S);
    animGroup.add(portMesh);
  }
  portFlangeGeo.dispose();

  // 4. Optional Deployable Solar Wings (Structure Knob)
  if (hasSolarWings) {
    const wingW = 0.34 * S;
    const wingH = 0.026 * S;
    const wingD = 0.26 * S;
    const wingFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(wingW, wingH, wingD, 0.022 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' }));
    const matSolarGrid = makeCanvasDecal('mat_beacon_solar_grid', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.solar;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7FB6E8';
      ctx2d.lineWidth = 4;
      for (let gx = 32; gx < w; gx += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
      }
      for (let gy = 48; gy < h; gy += 48) {
        ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
      }
    }, { width: 256, height: 192, transparent: false, roughness: 0.16, metalness: 0.35 });

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const wingTilt = -sgn * 0.44;
      const wingX = sgn * (L.coreW * 0.5 + wingW * 0.48);
      const wingY = L.coreTopY - 0.03 * S;

      const wingPanel = markNamedPart(makeMesh(`beacon_solar_wing_${sideTag}`, wingFrameGeo, matSolar));
      wingPanel.position.set(wingX, wingY, 0);
      wingPanel.rotation.z = wingTilt;
      animGroup.add(wingPanel);

      mountSurfaceDecal(`beacon_solar_cells_${sideTag}`, wingPanel, matSolarGrid, [wingW - 0.048 * S, wingD - 0.048 * S], {
        face: '+y', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: animGroup
      });

      makeStrutBetween(
        `beacon_solar_hinge_${sideTag}`,
        [sgn * (L.coreW * 0.46), L.coreTopY - 0.05 * S, 0],
        [sgn * (L.coreW * 0.5 + 0.06 * S), wingY + 0.02 * S, 0],
        [0.020 * S, 0.018 * S],
        matFrame,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `beacon_solar_brace_${sideTag}`,
        [sgn * (L.coreW * 0.46), L.coreCenterY - 0.04 * S, 0],
        [wingX + sgn * 0.03 * S, wingY - 0.045 * S, 0],
        [0.014 * S, 0.012 * S],
        matBrass,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
    wingFrameGeo.dispose();
  }

  // 5. Telescoping Mast Assembly + Coiled Umbilical Ribbon
  const mastSpan = L.mastTopY - L.coreTopY;
  const stage1Top = L.coreTopY + mastSpan * 0.36;
  const stage2Top = L.coreTopY + mastSpan * 0.72;

  const mastCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S],
    [L.rMastBase * 1.65, -0.02 * S],
    [L.rMastBase * 1.65, 0.04 * S],
    [L.rMastBase * 1.25, 0.075 * S],
    [L.rMastBase, 0.075 * S],
    [L.rMastBase, mastSpan * 0.36 + 0.02 * S],
    [0, mastSpan * 0.36 + 0.02 * S]
  ], 14));
  const mastStage1 = markNamedPart(makeMesh('beacon_mast_stage_1', mastCollarGeo, matFrame));
  mastStage1.position.set(0, L.coreTopY, 0);
  animGroup.add(mastStage1);
  mastCollarGeo.dispose();

  const stage2Geo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rMastMid * 1.32, -0.02 * S],
    [L.rMastMid * 1.32, 0.032 * S],
    [L.rMastMid, 0.036 * S],
    [L.rMastMid, mastSpan * 0.38],
    [0, mastSpan * 0.38]
  ], 12);
  const mastStage2 = markNamedPart(makeMesh('beacon_mast_stage_2', stage2Geo, matArmor));
  mastStage2.position.set(0, stage1Top, 0);
  animGroup.add(mastStage2);
  stage2Geo.dispose();

  const clampRingGeo = makeLatheProfile([
    [0, 0], [L.rMastMid * 1.38, 0], [L.rMastMid * 1.38, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const mastClamp = makeMesh('beacon_mast_clamp', clampRingGeo, matBrass);
  mastClamp.position.set(0, stage2Top - 0.015 * S, 0);
  animGroup.add(mastClamp);
  clampRingGeo.dispose();

  const stage3Geo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rMastTop, -0.02 * S],
    [L.rMastTop, mastSpan * 0.32 + 0.04 * S],
    [0, mastSpan * 0.32 + 0.04 * S]
  ], 12);
  const mastStage3 = markNamedPart(makeMesh('beacon_mast_stage_3', stage3Geo, matChrome));
  mastStage3.position.set(0, stage2Top, 0);
  animGroup.add(mastStage3);
  stage3Geo.dispose();

  const coilGeo = wrapRibbonOnSurface(
    (y) => (y < stage1Top ? L.rMastBase + 0.010 * S : L.rMastMid + 0.010 * S),
    L.coreTopY + 0.06 * S,
    stage2Top - 0.03 * S,
    { turns: 3.5, samples: 40, thickness: 0.012 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'round' }
  );
  animGroup.add(makeMesh('beacon_mast_coil_cable', coilGeo, matRubber));
  coilGeo.dispose();

  // 6. Rotating Signal Beacon & Transceiver Array (rotor_pivot -> core_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.mastTopY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S],
    [L.rMastTop * 1.55, -0.02 * S],
    [L.rRotorHub, 0.025 * S],
    [L.rRotorHub, 0.095 * S],
    [L.rRotorHub * 0.86, 0.115 * S],
    [0, 0.115 * S]
  ], 16));
  rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_hub', rotorHubGeo, matRotaryFrame)));
  rotorHubGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.11 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  // Stepped Fresnel Emitter Core (centered strictly on [0, y, 0])
  const fresnelGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 0.62, 0],
    [L.rDome * 0.72, 0.035 * S],
    [L.rDome * 0.56, 0.055 * S],
    [L.rDome * 0.76, 0.095 * S],
    [L.rDome * 0.56, 0.125 * S],
    [L.rDome * 0.68, 0.160 * S],
    [L.rDome * 0.36, 0.195 * S],
    [0, 0.205 * S]
  ], 14);
  corePivot.add(markNamedPart(makeMesh('beacon_fresnel_core', fresnelGeo, matCore, false)));
  fresnelGeo.dispose();

  // Protective Clear Glass Dome
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome, 0],
    [L.rDome, 0.155 * S],
    [L.rDome * 0.82, 0.205 * S],
    [L.rDome * 0.42, 0.232 * S],
    [0, 0.238 * S]
  ], 16);
  const glassDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
  corePivot.add(glassDome);
  domeGeo.dispose();

  // Top Armored Cap + 4 Protective Roll-Cage Ribs + GPS Finial
  const capY = 0.35 * S;
  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRotorHub * 0.90, 0],
    [L.rRotorHub * 0.94, 0.022 * S],
    [L.rRotorHub * 0.62, 0.052 * S],
    [L.rRotorHub * 0.30, 0.068 * S],
    [0, 0.072 * S]
  ], 14));
  const topCap = markNamedPart(makeMesh('beacon_top_cap', topCapGeo, matRotaryArmor));
  topCap.position.set(0, capY, 0);
  rotorPivot.add(topCap);
  topCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.010 * S, 0.15 * S], [0.018 * S, 0.175 * S], [0, 0.185 * S]
  ], 8);
  const finial = makeMesh('beacon_gps_finial', finialGeo, matRotaryBrass);
  finial.position.set(0, capY + 0.065 * S, 0);
  rotorPivot.add(finial);
  finialGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const ca = (ci * Math.PI) / 2 + Math.PI * 0.25;
    const rx = Math.cos(ca) * (L.rRotorHub * 0.84);
    const rz = Math.sin(ca) * (L.rRotorHub * 0.84);
    makeStrutBetween(
      `beacon_cage_rib_${ci + 1}`,
      [rx, 0.095 * S, rz],
      [rx * 0.94, capY + 0.015 * S, rz * 0.94],
      [0.012 * S, 0.011 * S],
      matRotaryFrame,
      { embed: 0.014 * S, radialSeg: 6, parent: rotorPivot }
    );
  }

  // Modular Directional Transceiver Dishes (dishCount: 1..3)
  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rDish * 0.35, 0.008 * S],
    [L.rDish * 0.78, 0.032 * S],
    [L.rDish, 0.062 * S],
    [L.rDish * 0.94, 0.068 * S],
    [L.rDish * 0.72, 0.042 * S],
    [0, 0.018 * S]
  ], 16);
  const feedGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.010 * S, 0.075 * S], [0.022 * S, 0.088 * S], [0, 0.095 * S]
  ], 8);
  const dishBackGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.038 * S, 0.048 * S, 0.035 * S, 8)));

  for (let di = 0; di < dishCount; di++) {
    const da = (di * Math.PI * 2) / dishCount;
    const dx = Math.sin(da);
    const dz = Math.cos(da);
    const boomDist = L.rRotorHub + 0.085 * S;

    makeStrutBetween(
      `beacon_dish_boom_${di + 1}`,
      [dx * (L.rRotorHub * 0.72), 0.06 * S, dz * (L.rRotorHub * 0.72)],
      [dx * boomDist, 0.085 * S, dz * boomDist],
      [0.020 * S, 0.018 * S],
      matRotaryFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: rotorPivot }
    );

    const dishMount = new THREE.Group();
    dishMount.name = `beacon_dish_group_${di + 1}`;
    dishMount.position.set(dx * boomDist, 0.095 * S, dz * boomDist);
    dishMount.rotation.y = da;
    rotorPivot.add(dishMount);

    const dishMesh = markNamedPart(makeMesh(`beacon_dish_${di + 1}`, dishGeo, matRotaryArmor));
    dishMesh.rotation.x = Math.PI * 0.44;
    dishMount.add(dishMesh);

    const feedMesh = makeMesh(`beacon_dish_feed_${di + 1}`, feedGeo, matRotaryBrass);
    feedMesh.rotation.x = Math.PI * 0.44;
    dishMount.add(feedMesh);

    const backPod = makeMesh(`beacon_dish_pod_${di + 1}`, dishBackGeo, matRotaryFrame);
    backPod.rotation.x = Math.PI * 0.44;
    backPod.position.set(0, -0.005 * S, -0.018 * S);
    dishMount.add(backPod);
  }
  dishGeo.dispose();
  feedGeo.dispose();
  dishBackGeo.dispose();

  // Counterweight Transceiver Box when dishCount === 1 so rotary assembly stays balanced
  if (dishCount === 1) {
    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.09 * S, 0.014 * S, 1, 2.6));
    const cwPod = makeMesh('beacon_counterweight_pod', cwGeo, matRotaryArmor);
    cwPod.position.set(0, 0.07 * S, -(L.rRotorHub + 0.04 * S));
    rotorPivot.add(cwPod);
    cwGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.coreW * 0.48 + 0.055 * S), L.coreCenterY - 0.10 * S, -0.07 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.coreW * 0.48 + 0.055 * S, L.coreCenterY - 0.10 * S, -0.07 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', corePivot, [0, 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_beacon_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_beacon_rotor',
    type: 'capsule',
    parentNode: rotorPivot,
    axis: 'y',
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}