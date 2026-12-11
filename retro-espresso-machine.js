// Asset: retro_espresso_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Dual-boiler Italian retro espresso machine with hinged top reservoir lid, pull lever, swivel steam wand, and articulated portafilter.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'retro_espresso_machine',
  name: 'Retro Espresso Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'openable_container', 'interactive_appliance', 'customizable_colorway'],
  sceneTags: ['espresso', 'coffee', 'cafe', 'retro_tech', 'kitchen', 'appliance', 'barista', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Drip tray grate center directly beneath the portafilter spouts for espresso cups',
    top_stack: 'Top cup-warmer deck inside the chrome guard rail for stacking ceramic cups',
    interior_socket: 'Inside the top water reservoir bay when the rear lid is opened'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'roma_crimson',
      options: ['roma_crimson', 'mint_crema', 'espresso_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    hasCupAndRail: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Roma Crimson Barista',
      values: { colorway: 'roma_crimson', accentColor: '', bodyWidth: 0.38, hasCupAndRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Solo',
      values: { colorway: 'mint_crema', accentColor: '', bodyWidth: 0.32, hasCupAndRail: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Cafe',
      values: { colorway: 'espresso_obsidian', accentColor: '', bodyWidth: 0.48, hasCupAndRail: true, openAmount: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Espresso Bar',
      values: { colorway: 'espresso_obsidian', accentColor: '#00E5FF', bodyWidth: 0.40, hasCupAndRail: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Mint Wide',
      values: { colorway: 'mint_crema', accentColor: '#FF9E2C', bodyWidth: 0.44, hasCupAndRail: false, openAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'burr_coffee_grinder',
    'ceramic_espresso_cup_set',
    'barista_tamper_station',
    'retro_cafe_menu_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['roma_crimson', 'mint_crema', 'espresso_obsidian'], 'roma_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.32, 0.48, 0.38);
  const hasCupAndRail = options.hasCupAndRail !== undefined ? Boolean(options.hasCupAndRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCupAndRail, openAmount, nightMode, scale: scaleVal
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
    roma_crimson:      { enamel: '#B82E3A', steel: '#C2CCD6', dark: '#2F353E', brass: '#D4A24C', wood: '#7A4B2A', ceramic: '#FFF6E5', glow: '#FF9E2C' },
    mint_crema:        { enamel: '#69B5A0', steel: '#CBD4DC', dark: '#39414A', brass: '#D8AB56', wood: '#96633A', ceramic: '#FFF8EE', glow: '#FF9E2C' },
    espresso_obsidian: { enamel: '#2E343D', steel: '#B6C0CA', dark: '#1F2329', brass: '#DDA84A', wood: '#693E22', ceramic: '#F2E8DA', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.roma_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const W = bodyWidth * S;
  const footH = 0.026 * S;
  const plinthH = 0.056 * S;
  const plinthD = 0.38 * S;
  const towerD = 0.21 * S;
  const towerH = 0.34 * S;
  const towerZ = -plinthD * 0.5 + towerD * 0.5 + 0.012 * S;
  const dripD = plinthD - towerD - 0.022 * S;
  const dripH = 0.058 * S;
  const dripZ = plinthD * 0.5 - dripD * 0.5 - 0.008 * S;
  const dripTopY = footH + plinthH * 0.35 + dripH;
  const headH = 0.125 * S;
  const headD = 0.165 * S;
  const headY = footH + plinthH + towerH - headH * 0.5 - 0.006 * S;
  const headZ = towerZ + towerD * 0.5 + headD * 0.5 - 0.018 * S;
  const topDeckY = footH + plinthH + towerH;
  const lidW = W - 0.048 * S;
  const lidD = towerD - 0.036 * S;
  const lidH = 0.016 * S;
  const lidHingeZ = towerZ - lidD * 0.5;
  const groupX = 0;
  const groupY = headY - headH * 0.5;
  const groupZ = headZ + headD * 0.16;
  const rGroup = 0.042 * S;
  const rGauge = 0.038 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.6, 2.35);

  const L = strictLayout({
    S, W, footH, plinthH, plinthD, towerD, towerH, towerZ,
    dripD, dripH, dripZ, dripTopY, headH, headD, headY, headZ,
    topDeckY, lidW, lidD, lidH, lidHingeZ, groupX, groupY, groupZ,
    rGroup, rGauge, smooth
  });

  const matEnamel = makeMat('mat_espresso_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
  });
  const matSteel = makeMat('mat_espresso_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matDark = makeMat('mat_espresso_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.62
  });
  const matRubber = makeMat('mat_espresso_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_espresso_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_espresso_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matCeramic = makeMat('mat_espresso_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12
  });
  const matCrema = makeMat('mat_espresso_crema', 'organic_skin', {
    color: '#6B3818', roughness: 0.20, metalness: 0.04
  });
  const matWater = makeMat('mat_espresso_water', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_espresso_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.roma_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_espresso_enamel) matByName.mat_espresso_enamel.color.set(p.enamel);
    if (matByName.mat_espresso_steel) matByName.mat_espresso_steel.color.set(p.steel);
    if (matByName.mat_espresso_dark) matByName.mat_espresso_dark.color.set(p.dark);
    if (matByName.mat_espresso_brass) matByName.mat_espresso_brass.color.set(p.brass);
    if (matByName.mat_espresso_wood) matByName.mat_espresso_wood.color.set(p.wood);
    if (matByName.mat_espresso_ceramic) matByName.mat_espresso_ceramic.color.set(p.ceramic);
    if (matByName.mat_espresso_glow) {
      matByName.mat_espresso_glow.color.set(gHex);
      setDayEmissive(matByName.mat_espresso_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_espresso_glow, gHex, 1.45);
    }
  });

  // 1. Feet (4 rubber pads + brass ferrules)
  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.04, L.footH * 0.45],
    [rFoot * 0.86, L.footH * 0.65], [rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  const ferruleGeo = makeLatheProfile([
    [0, L.footH * 0.52], [rFoot * 0.94, L.footH * 0.52], [rFoot * 0.90, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.W * 0.5 - 0.046 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.048 * S);
      const foot = makeMesh(`espresso_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ferrule = makeMesh(`espresso_ferrule_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(ferrule);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  // 2. Lower Plinth & Drip Tray Basin
  const plinthGeo = makeRoundedBox(L.W, L.plinthH, L.plinthD, 0.016 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('espresso_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const dripW = L.W - 0.036 * S;
  const dripGeo = makeRecessedPanel(dripW, L.dripH, L.dripD, 0.014 * S, L.dripH * 0.58, 0.008 * S, { upAxis: '+y' });
  const dripMesh = markNamedPart(makeMesh('espresso_drip_tray', dripGeo, matSteel));
  dripMesh.position.set(0, L.footH + L.plinthH * 0.35 + L.dripH * 0.5, L.dripZ);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const grateGeo = makeRoundedBox(dripW - 0.034 * S, 0.008 * S, L.dripD - 0.034 * S, 0.003 * S, 1, 2.5);
  const grateMesh = makeMesh('espresso_drip_grate', grateGeo, matSteel);
  grateMesh.position.set(0, L.dripTopY - 0.006 * S, L.dripZ);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const matGrateDecal = makeCanvasDecal('mat_espresso_grate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    const cols = 10;
    const rows = 4;
    const padX = w * 0.08;
    const padY = h * 0.14;
    const cellW = (w - padX * 2) / cols;
    const cellH = (h - padY * 2) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillRect(padX + c * cellW + cellW * 0.18, padY + r * cellH + cellH * 0.22, cellW * 0.64, cellH * 0.52);
      }
    }
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45 });
  mountSurfaceDecal('espresso_grate_slots', grateMesh, matGrateDecal, [dripW - 0.056 * S, L.dripD - 0.056 * S], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 3. Main Vertical Boiler Tower (Hollow top reservoir cavity for hinged lid)
  const towerGeo = makeRecessedPanel(L.W - 0.016 * S, L.towerH, L.towerD, 0.024 * S, L.towerH * 0.42, 0.014 * S, { upAxis: '+y' });
  const towerMesh = markNamedPart(makeMesh('espresso_tower_body', towerGeo, matSteel));
  towerMesh.position.set(0, L.footH + L.plinthH + L.towerH * 0.5 - 0.008 * S, L.towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  // Translucent water inside top reservoir
  const waterGeo = makeRoundedBox(L.W - 0.072 * S, 0.014 * S, L.towerD - 0.058 * S, 0.004 * S, 1, 2.2);
  const waterMesh = makeMesh('espresso_reservoir_water', waterGeo, matWater, false);
  waterMesh.position.set(0, L.topDeckY - 0.068 * S, L.towerZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // Enamel Wrap-Around Cheek Panels (stepped proud >= 0.008*S on +/-X)
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.towerH - 0.022 * S, L.towerD + 0.014 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`espresso_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matEnamel);
    cheek.position.set(sx * (L.W * 0.5 - 0.002 * S), L.footH + L.plinthH + L.towerH * 0.5 - 0.008 * S, L.towerZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Brushed Back Splash Shield behind drip tray
  const splashGeo = makeRoundedBox(L.W - 0.052 * S, L.towerH - L.headH - 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const splashMesh = makeMesh('espresso_backsplash', splashGeo, matSteel);
  splashMesh.position.set(0, L.footH + L.plinthH + (L.towerH - L.headH) * 0.5 - 0.006 * S, L.towerZ + L.towerD * 0.5 + 0.004 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // Rear Polish (back_34): Recessed Vent Louver Panel + Serial Plate + Power Cord Grommet & Coil
  const rearVentGeo = makeRecessedPanel(L.W * 0.62, L.towerH * 0.48, 0.022 * S, 0.014 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = makeMesh('espresso_rear_vent', rearVentGeo, matDark);
  rearVent.position.set(0, L.footH + L.plinthH + L.towerH * 0.54, L.towerZ - L.towerD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.W * 0.52, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`espresso_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.footH + L.plinthH + L.towerH * (0.40 + i * 0.09), L.towerZ - L.towerD * 0.5 - 0.006 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_espresso_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E8DA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MILANO 1961', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('15 BAR · 230V', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('espresso_rear_serial', towerMesh, matRearPlateDecal, [L.W * 0.46, 0.056 * S], {
    face: '-z', offsetUV: [0, -L.towerH * 0.28], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cordGeo = makeTaperedTube([
    [-L.W * 0.26, L.footH + L.plinthH * 0.55, L.towerZ - L.towerD * 0.5 + 0.012 * S],
    [-L.W * 0.26, L.footH + L.plinthH * 0.52, L.towerZ - L.towerD * 0.5 - 0.045 * S],
    [-L.W * 0.16, L.footH + L.plinthH * 0.36, L.towerZ - L.towerD * 0.5 - 0.058 * S],
    [-L.W * 0.08, L.footH + L.plinthH * 0.44, L.towerZ - L.towerD * 0.5 - 0.025 * S]
  ], [0.009 * S, 0.007 * S, 0.007 * S, 0.008 * S], 14, 8);
  const cordMesh = makeMesh('espresso_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Overhanging Grouphead Canopy & Front Control Fascia
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.008 * S, L.headH, L.headD, 0.016 * S, 2, L.smooth));
  const headMesh = markNamedPart(makeMesh('espresso_head_canopy', headGeo, matEnamel));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const fasciaGeo = makeRoundedBox(L.W - 0.036 * S, L.headH - 0.024 * S, 0.016 * S, 0.008 * S, 1, 2.5);
  const fasciaMesh = makeMesh('espresso_front_fascia', fasciaGeo, matSteel);
  fasciaMesh.position.set(0, L.headY, L.headZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Pressure Gauge Bezel (Lathe) + Circular Dial Decal
  const gaugeZ = L.headZ + L.headD * 0.5 + 0.012 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.14, 0.012 * S],
    [L.rGauge * 1.02, 0.018 * S], [L.rGauge * 0.94, 0.015 * S], [0, 0.015 * S]
  ], 20);
  const gaugeBezel = markNamedPart(makeMesh('espresso_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.headY + 0.002 * S, gaugeZ - 0.004 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_espresso_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.85, -Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.12);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.56, rad * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.58) * rad * 0.70, cy + Math.sin(-Math.PI * 0.58) * rad * 0.70);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08,
    dayEmissive: '#FFF7E8', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('espresso_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: gaugeBezel
  });

  // Flanking Chrome Toggle Switches & Glowing Pilot Jewel
  const switchBaseGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.010 * S, 0.010 * S], [0, 0.010 * S]], 10);
  const switchBatGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.0065 * S, 0.022 * S], [0.003 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const [idx, sx] of [[1, -L.W * 0.30], [2, L.W * 0.30]]) {
    const swBase = makeMesh(`espresso_switch_base_${idx}`, switchBaseGeo, matBrass);
    swBase.rotation.x = Math.PI * 0.5;
    swBase.position.set(sx, L.headY - 0.014 * S, gaugeZ - 0.002 * S);
    animGroup.add(swBase);

    const swBat = makeMesh(`espresso_switch_bat_${idx}`, switchBatGeo, matSteel);
    swBat.rotation.x = Math.PI * 0.5 + (idx === 1 ? -0.32 : 0.28);
    swBat.position.set(sx, L.headY - 0.014 * S, gaugeZ + 0.006 * S);
    animGroup.add(swBat);
  }
  switchBaseGeo.dispose();
  switchBatGeo.dispose();

  const pilotBezelGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.011 * S, 0.009 * S], [0, 0.009 * S]], 12);
  const pilotBezel = makeMesh('espresso_pilot_bezel', pilotBezelGeo, matBrass);
  pilotBezel.rotation.x = Math.PI * 0.5;
  pilotBezel.position.set(-L.W * 0.30, L.headY + 0.024 * S, gaugeZ - 0.002 * S);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotJewel = markNamedPart(makeMesh('espresso_pilot_lamp', new THREE.SphereGeometry(0.0085 * S, 10, 8), matGlow, false));
  pilotJewel.position.set(-L.W * 0.30, L.headY + 0.024 * S, gaugeZ + 0.007 * S);
  animGroup.add(pilotJewel);

  // Warm Under-Canopy Cup Bay Light Strip
  const bayLightGeo = makeRoundedBox(L.W * 0.44, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  const bayLight = makeMesh('espresso_bay_light', bayLightGeo, matGlow, false);
  bayLight.position.set(0, L.headY - L.headH * 0.5 - 0.001 * S, L.headZ - L.headD * 0.18);
  animGroup.add(bayLight);
  bayLightGeo.dispose();

  // Brand Crest Badge on right upper fascia
  const matBrandDecal = makeCanvasDecal('mat_espresso_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROMA', w * 0.5, h * 0.66, w - 24);
  }, { width: 160, height: 64, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('espresso_brand_badge', fasciaMesh, matBrandDecal, [0.068 * S, 0.026 * S], {
    face: '+z', offsetUV: [L.W * 0.30, 0.024 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 5. E61 Grouphead Bell & Articulated Portafilter (portafilter_pivot)
  const bellGeo = makeLatheProfile([
    [0, 0.014 * S], [L.rGroup * 1.18, 0.014 * S], [L.rGroup * 1.12, -0.016 * S],
    [L.rGroup * 0.94, -0.032 * S], [L.rGroup * 1.04, -0.048 * S], [0, -0.048 * S]
  ], 18);
  const groupBell = markNamedPart(makeMesh('espresso_grouphead', bellGeo, matSteel));
  groupBell.position.set(L.groupX, L.groupY, L.groupZ);
  animGroup.add(groupBell);
  bellGeo.dispose();

  const portafilterPivot = markNamedPart(mountPivotAtLocal('portafilter_pivot', animGroup, [L.groupX, L.groupY - 0.048 * S, L.groupZ], {
    role: 'portafilter_lock',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));

  const pfBasketGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rGroup * 0.98, 0.008 * S], [L.rGroup * 1.02, -0.008 * S],
    [L.rGroup * 0.86, -0.038 * S], [L.rGroup * 0.32, -0.048 * S], [0, -0.048 * S]
  ], 16);
  const pfBasket = makeMesh('espresso_portafilter_basket', pfBasketGeo, matSteel);
  portafilterPivot.add(pfBasket);
  pfBasketGeo.dispose();

  // Twin Espresso Spouts
  for (const sx of [-1, 1]) {
    const spoutGeo = makeTaperedTube([
      [0, -0.042 * S, 0],
      [sx * 0.016 * S, -0.056 * S, 0.002 * S],
      [sx * 0.022 * S, -0.072 * S, 0.002 * S]
    ], [0.0075 * S, 0.006 * S, 0.0045 * S], 10, 8);
    const spout = makeMesh(`espresso_spout_${sx > 0 ? 'l' : 'r'}`, spoutGeo, matSteel);
    portafilterPivot.add(spout);
    spoutGeo.dispose();
  }

  // Ergonomic Turned Walnut Portafilter Handle (angled slightly down along +Z)
  const pfHandleOffset = makeOffsetGroup(portafilterPivot, 'portafilter_handle_offset', { rot: [0.14, 0, 0], pos: [0, -0.020 * S, L.rGroup * 0.92] });
  const pfHandleGeo = makeLatheProfile([
    [0, -0.012 * S], [0.010 * S, -0.012 * S], [0.013 * S, 0.018 * S],
    [0.016 * S, 0.068 * S], [0.018 * S, 0.116 * S], [0.012 * S, 0.132 * S], [0, 0.134 * S]
  ], 14);
  const pfHandle = markNamedPart(makeMesh('espresso_portafilter_handle', pfHandleGeo, matWood));
  pfHandle.rotation.x = Math.PI * 0.5;
  pfHandleOffset.add(pfHandle);
  pfHandleGeo.dispose();

  const pfPommelGeo = makeLatheProfile([[0, 0.126 * S], [0.014 * S, 0.126 * S], [0.011 * S, 0.138 * S], [0, 0.140 * S]], 12);
  const pfPommel = makeMesh('espresso_portafilter_pommel', pfPommelGeo, matBrass);
  pfPommel.rotation.x = Math.PI * 0.5;
  pfHandleOffset.add(pfPommel);
  pfPommelGeo.dispose();

  // 6. Articulated Manual Brew Lever (lever_pivot on +X side)
  const leverX = L.W * 0.5 + 0.014 * S;
  const leverY = L.headY - 0.006 * S;
  const leverZ = L.headZ + 0.010 * S;
  const trunnionGeo = makeLatheProfile([[0, -0.018 * S], [0.022 * S, -0.018 * S], [0.019 * S, 0.018 * S], [0, 0.018 * S]], 14);
  const trunnion = makeMesh('espresso_lever_trunnion', trunnionGeo, matBrass);
  trunnion.rotation.z = -Math.PI * 0.5;
  trunnion.position.set(leverX - 0.006 * S, leverY, leverZ);
  animGroup.add(trunnion);
  trunnionGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX + 0.008 * S, leverY, leverZ], {
    role: 'brew_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.95, 0, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [0.014 * S, 0.055 * S, 0.018 * S],
    [0.018 * S, 0.125 * S, 0.048 * S]
  ], [0.009 * S, 0.0075 * S, 0.0065 * S], 12, 8);
  const leverArm = makeMesh('espresso_lever_arm', leverArmGeo, matSteel);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.006 * S], [0.022 * S, 0.022 * S],
    [0.020 * S, 0.042 * S], [0.010 * S, 0.052 * S], [0, 0.054 * S]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('espresso_lever_knob', leverKnobGeo, matWood));
  leverKnob.position.set(0.018 * S, 0.122 * S, 0.046 * S);
  leverKnob.rotation.x = 0.36;
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Articulated Steam Wand & Rotary Valve Knob (-X side)
  const steamX = -L.W * 0.5 - 0.010 * S;
  const steamKnobGeo = makeLatheProfile([
    [0, -0.016 * S], [0.016 * S, -0.016 * S], [0.026 * S, 0.004 * S],
    [0.028 * S, 0.024 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const steamKnob = markNamedPart(makeMesh('espresso_steam_knob', steamKnobGeo, matWood));
  steamKnob.rotation.z = Math.PI * 0.5;
  steamKnob.position.set(steamX, L.headY + 0.004 * S, L.headZ + 0.008 * S);
  animGroup.add(steamKnob);
  steamKnobGeo.dispose();

  const steamPivot = markNamedPart(mountPivotAtLocal('steam_wand_pivot', animGroup, [-L.W * 0.34, L.groupY - 0.006 * S, L.headZ + 0.016 * S], {
    role: 'steam_wand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 35], z: [-35, 10] }
  }));

  const wandBall = makeMesh('espresso_wand_swivel', new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass);
  steamPivot.add(wandBall);

  const wandTubeGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.018 * S, -0.055 * S, 0.016 * S],
    [-0.032 * S, -0.128 * S, 0.034 * S],
    [-0.038 * S, -0.168 * S, 0.042 * S]
  ], [0.0065 * S, 0.0058 * S, 0.0055 * S, 0.0072 * S], 14, 8);
  const wandTube = makeMesh('espresso_steam_wand', wandTubeGeo, matSteel);
  steamPivot.add(wandTube);
  wandTubeGeo.dispose();

  const sleeveGeo = makeTaperedTube([
    [-0.011 * S, -0.034 * S, 0.010 * S],
    [-0.022 * S, -0.078 * S, 0.022 * S]
  ], [0.0095 * S, 0.0095 * S], 8, 8);
  const wandSleeve = makeMesh('espresso_wand_sleeve', sleeveGeo, matRubber);
  steamPivot.add(wandSleeve);
  sleeveGeo.dispose();

  // 8. Hinged Top Water Reservoir Lid (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topDeckY - 0.006 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.006 * S, 1, 2.5));
  const lidMesh = markNamedPart(makeMesh('espresso_reservoir_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTabGeo = makeBeveledExtrude(
    [[-0.034 * S, 0], [0.034 * S, 0], [0.026 * S, 0.014 * S], [-0.026 * S, 0.014 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const lidTab = makeMesh('espresso_lid_tab', lidTabGeo, matBrass);
  lidTab.position.set(0, L.lidH - 0.002 * S, L.lidD - 0.022 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 9. Optional Structure: Top Chrome Cup-Warmer Rail + Stacked Warmer Cup + Active Demitasse Cup & Saucer
  if (hasCupAndRail) {
    const railY = L.topDeckY + 0.032 * S;
    const railHalfW = L.W * 0.44;
    const railBackZ = L.headZ - L.headD * 0.36;
    const railFrontZ = L.headZ + L.headD * 0.40;
    const railGeo = makeTaperedTube([
      [-railHalfW, railY, railBackZ],
      [-railHalfW, railY, railFrontZ],
      [railHalfW, railY, railFrontZ],
      [railHalfW, railY, railBackZ]
    ], 0.0055 * S, 18, 8);
    const cupRail = markNamedPart(makeMesh('espresso_cup_rail', railGeo, matSteel));
    animGroup.add(cupRail);
    railGeo.dispose();

    for (const [pi, px, pz] of [
      [1, -railHalfW, railBackZ],
      [2, -railHalfW, railFrontZ],
      [3, railHalfW, railFrontZ],
      [4, railHalfW, railBackZ]
    ]) {
      makeStrutBetween(`espresso_rail_post_${pi}`, [px, L.topDeckY - 0.012 * S, pz], [px, railY, pz], 0.006 * S, matBrass, {
        embed: 0.004 * S, parent: animGroup
      });
    }

    // Active Ceramic Demitasse Cup, Saucer & Rich Crema on Drip Grate
    const rCup = 0.034 * S;
    const saucerGeo = makeLatheProfile([
      [0, 0], [rCup * 1.15, 0], [rCup * 1.62, 0.011 * S],
      [rCup * 1.54, 0.014 * S], [rCup * 1.05, 0.005 * S], [0, 0.005 * S]
    ], 18);
    const saucer = makeMesh('espresso_demitasse_saucer', saucerGeo, matCeramic);
    saucer.position.set(0, L.dripTopY - 0.003 * S, L.groupZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const cupH = 0.064 * S;
    const cupGeo = makeLatheProfile([
      [0, 0.004 * S], [rCup * 0.72, 0.004 * S], [rCup * 0.96, cupH * 0.55],
      [rCup * 1.02, cupH], [rCup * 0.88, cupH], [rCup * 0.78, cupH * 0.25], [0, cupH * 0.22]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('espresso_demitasse_cup', cupGeo, matCeramic));
    cupMesh.position.set(0, L.dripTopY, L.groupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupHandleGeo = makeTaperedTube([
      [rCup * 0.86, L.dripTopY + cupH * 0.78, L.groupZ],
      [rCup * 1.44, L.dripTopY + cupH * 0.68, L.groupZ],
      [rCup * 1.38, L.dripTopY + cupH * 0.34, L.groupZ],
      [rCup * 0.76, L.dripTopY + cupH * 0.28, L.groupZ]
    ], 0.0052 * S, 12, 8);
    const cupHandle = makeMesh('espresso_demitasse_handle', cupHandleGeo, matCeramic);
    animGroup.add(cupHandle);
    cupHandleGeo.dispose();

    const cremaGeo = makeLatheProfile([[0, 0], [rCup * 0.86, 0], [rCup * 0.86, 0.006 * S], [0, 0.007 * S]], 16);
    const cremaMesh = makeMesh('espresso_crema_surface', cremaGeo, matCrema);
    cremaMesh.position.set(0, L.dripTopY + cupH * 0.76, L.groupZ);
    animGroup.add(cremaMesh);
    cremaGeo.dispose();

    // Upside-Down Warmer Cup on Top Canopy Deck (offset off-center for hero asymmetry)
    const warmCupGeo = makeLatheProfile([
      [0, 0], [rCup * 0.92, 0], [rCup * 0.88, cupH * 0.45],
      [rCup * 0.66, cupH * 0.92], [0, cupH * 0.92]
    ], 16);
    const warmCup = makeMesh('espresso_warmer_cup', warmCupGeo, matCeramic);
    warmCup.position.set(L.W * 0.16, L.topDeckY - 0.008 * S, L.headZ + 0.006 * S);
    animGroup.add(warmCup);
    warmCupGeo.dispose();
  }

  // 10. Sockets & Colliders
  addSocket('cup_slot', animGroup, [0, L.dripTopY, L.groupZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.W * 0.12, L.topDeckY - 0.004 * S, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY - 0.055 * S, L.towerZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, towerMesh, headMesh], {
    name: 'col_espresso_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(dripMesh, {
    name: 'col_espresso_drip_tray',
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