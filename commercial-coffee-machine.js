// Asset: commercial_coffee_machine | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial 1-3 group espresso coffee machine with pull-out drip tray, hinged boiler hatch, and articulated steam wands.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'commercial_coffee_machine',
  name: 'Commercial Espresso Coffee Machine',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'brew_station', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'espresso', 'machine', 'retail_shop', 'barista', 'appliance', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot_1: 'Primary drip-tray cup zone beneath the left brew group for espresso or latte cups',
    cup_slot_2: 'Secondary drip-tray cup zone beneath the right brew group on multi-group machines',
    top_stack: 'Heated top cup-warmer deck for stacked ceramic cups and saucers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'italian_rosso',
      options: ['italian_rosso', 'brushed_chrome', 'matte_espresso']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    groupCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCupWarmerRail: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '2-Group Italian Rosso',
      values: { colorway: 'italian_rosso', accentColor: '', groupCount: 2, hasCupWarmerRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 1-Group Chrome',
      values: { colorway: 'brushed_chrome', accentColor: '', groupCount: 1, hasCupWarmerRail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Group Barista Open',
      values: { colorway: 'matte_espresso', accentColor: '', groupCount: 3, hasCupWarmerRail: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Cafe Bar',
      values: { colorway: 'italian_rosso', accentColor: '#FF9E2C', groupCount: 2, hasCupWarmerRail: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Matte 2-Group',
      values: { colorway: 'matte_espresso', accentColor: '#00E5FF', groupCount: 2, hasCupWarmerRail: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cafe_espresso_grinder',
    'ceramic_latte_cup_set',
    'barista_knock_box',
    'cafe_pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['italian_rosso', 'brushed_chrome', 'matte_espresso'], 'italian_rosso');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const groupCount = clampInt(options.groupCount, 1, 3, 2);
  const hasCupWarmerRail = options.hasCupWarmerRail !== undefined ? Boolean(options.hasCupWarmerRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, groupCount, hasCupWarmerRail, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    italian_rosso:  { body: '#B8292F', chrome: '#C6D0DA', dark: '#2B3038', wood: '#6E4526', brass: '#D4A24C', ceramic: '#F6F0E6', glow: '#FF9E2C' },
    brushed_chrome: { body: '#B8C3CE', chrome: '#D4DCE4', dark: '#2F3640', wood: '#5A3A22', brass: '#C99A45', ceramic: '#EEF5FB', glow: '#00E5FF' },
    matte_espresso: { body: '#2D2725', chrome: '#C0C9D2', dark: '#1E2126', wood: '#8B5A32', brass: '#D9A74A', ceramic: '#F4E8D8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.italian_rosso;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = (0.24 + groupCount * 0.26) * S;
  const footH = 0.032 * S;
  const bodyH = 0.44 * S;
  const totalD = 0.54 * S;
  const rearD = 0.34 * S;
  const rearCenterZ = -totalD * 0.5 + rearD * 0.5;
  const splashZ = rearCenterZ + rearD * 0.5;
  const hoodH = 0.135 * S;
  const hoodD = 0.21 * S;
  const hoodCenterY = footH + bodyH - hoodH * 0.5;
  const hoodCenterZ = splashZ + hoodD * 0.5 - 0.03 * S;
  const trayH = 0.088 * S;
  const trayD = 0.205 * S;
  const trayStroke = 0.14 * S;
  const trayCenterZ = splashZ + trayD * 0.5 - 0.01 * S;
  const grateTopY = footH + trayH + 0.010 * S;
  const topDeckY = footH + bodyH;
  const lidW = Math.min(bodyW * 0.54, 0.36 * S);
  const lidD = 0.14 * S;
  const lidHingeZ = -totalD * 0.5 + 0.045 * S;
  const railH = 0.056 * S;
  const rFoot = 0.024 * S;
  const rGroup = 0.044 * S;
  const rGauge = 0.034 * S;
  const rCup = 0.032 * S;
  const groupPitch = 0.23 * S;

  const L = strictLayout({
    S, groupCount, bodyW, footH, bodyH, totalD, rearD, rearCenterZ, splashZ,
    hoodH, hoodD, hoodCenterY, hoodCenterZ, trayH, trayD, trayStroke, trayCenterZ,
    grateTopY, topDeckY, lidW, lidD, lidHingeZ, railH, rFoot, rGroup, rGauge, rCup, groupPitch
  });

  const bodyRough = colorway === 'matte_espresso' ? 0.58 : (colorway === 'brushed_chrome' ? 0.28 : 0.36);
  const bodyMetal = colorway === 'brushed_chrome' ? 0.54 : 0.12;
  const matBody = makeMat('mat_coffee_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: bodyMetal,
    hdrMetalness: colorway === 'brushed_chrome' ? 0.88 : 0.22,
    hdrClearcoat: colorway === 'italian_rosso' ? 0.55 : 0.12,
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_coffee_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_coffee_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.60, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_coffee_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRubber = makeMat('mat_coffee_rubber', 'secondary_trim', {
    color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_coffee_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_coffee_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.18, metalness: 0.04
  });
  const matGlass = makeMat('mat_coffee_glass', 'glass_clear', {
    color: '#CFEAF8', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_coffee_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.italian_rosso;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_coffee_body) {
      matByName.mat_coffee_body.color.set(p.body);
      const rgh = applied.colorway === 'matte_espresso' ? 0.58 : (applied.colorway === 'brushed_chrome' ? 0.28 : 0.36);
      const met = applied.colorway === 'brushed_chrome' ? 0.54 : 0.12;
      setBasePbr(matByName.mat_coffee_body, { roughness: rgh, metalness: met, hdrMetalness: applied.colorway === 'brushed_chrome' ? 0.88 : 0.22 });
    }
    if (matByName.mat_coffee_chrome) matByName.mat_coffee_chrome.color.set(p.chrome);
    if (matByName.mat_coffee_dark) matByName.mat_coffee_dark.color.set(p.dark);
    if (matByName.mat_coffee_wood) matByName.mat_coffee_wood.color.set(p.wood);
    if (matByName.mat_coffee_brass) matByName.mat_coffee_brass.color.set(p.brass);
    if (matByName.mat_coffee_ceramic) matByName.mat_coffee_ceramic.color.set(p.ceramic);
    if (matByName.mat_coffee_glow) {
      matByName.mat_coffee_glow.color.set(gHex);
      setDayEmissive(matByName.mat_coffee_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_coffee_glow, gHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.45],
    [L.rFoot * 0.74, L.footH * 0.65], [L.rFoot * 0.74, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`coffee_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.totalD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.02 * S, 0.048 * S, L.totalD - 0.03 * S, 0.012 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('coffee_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + 0.024 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rearBodyGeo = makeRoundedBox(L.bodyW, L.bodyH - 0.025 * S, L.rearD, 0.024 * S, 2, 2.35);
  const rearBodyMesh = markNamedPart(makeMesh('coffee_boiler_tower', rearBodyGeo, matBody));
  rearBodyMesh.position.set(0, L.footH + (L.bodyH - 0.025 * S) * 0.5 + 0.025 * S, L.rearCenterZ);
  animGroup.add(rearBodyMesh);
  rearBodyGeo.dispose();

  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.07 * S, L.bodyH - L.hoodH - 0.04 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const splashMesh = markNamedPart(makeMesh('coffee_chrome_splashback', splashGeo, matChrome));
  splashMesh.position.set(0, L.footH + (L.bodyH - L.hoodH) * 0.5 + 0.01 * S, L.splashZ + 0.002 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  const sideCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH - 0.02 * S, L.totalD - 0.05 * S, 0.016 * S, 2, 2.35));
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.026 * S, L.totalD - 0.14 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`coffee_side_cheek_${tag}`, sideCheekGeo, matBody));
    cheek.position.set(sgn * (L.bodyW * 0.5 - 0.012 * S), L.footH + L.bodyH * 0.5 + 0.008 * S, -0.01 * S);
    const trim = makeMesh(`coffee_side_trim_${tag}`, sideTrimGeo, matChrome);
    trim.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.footH + L.bodyH * 0.62, -0.01 * S);
    animGroup.add(cheek, trim);
  }
  sideCheekGeo.dispose();
  sideTrimGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.03 * S, L.hoodH, L.hoodD, 0.022 * S, 2, 2.35));
  const hoodMesh = markNamedPart(makeMesh('coffee_brew_hood', hoodGeo, matChrome));
  hoodMesh.position.set(0, L.hoodCenterY, L.hoodCenterZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const fasciaGeo = makeRecessedPanel(L.bodyW - 0.09 * S, L.hoodH * 0.68, 0.026 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('coffee_control_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, L.hoodCenterY + 0.004 * S, L.hoodCenterZ + L.hoodD * 0.5 + 0.002 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.bodyW - 0.14 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const ledBar = makeMesh('coffee_barista_worklight', ledBarGeo, matGlow, false);
  ledBar.position.set(0, L.hoodCenterY - L.hoodH * 0.5 - 0.002 * S, L.splashZ + 0.045 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const warmerDeckGeo = makeRecessedPanel(L.bodyW - 0.08 * S, 0.028 * S, L.rearD + L.hoodD * 0.52, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
  const warmerDeck = markNamedPart(makeMesh('coffee_cup_warmer_deck', warmerDeckGeo, matChrome));
  warmerDeck.position.set(0, L.topDeckY - 0.002 * S, L.rearCenterZ + L.hoodD * 0.24);
  animGroup.add(warmerDeck);
  warmerDeckGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topDeckY + 0.010 * S, L.lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.016 * S, L.lidD, 0.006 * S, 2, 2.4));
  const lidMesh = markNamedPart(makeMesh('coffee_boiler_hatch', lidGeo, matDark));
  lidMesh.position.set(0, 0.008 * S, L.lidD * 0.5);
  const lidTab = makeMesh('coffee_hatch_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matBrass);
  lidTab.position.set(0, 0.018 * S, L.lidD - 0.024 * S);
  lidOffset.add(lidMesh, lidTab);
  lidGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.bodyW - 0.12 * S, L.bodyH * 0.66, 0.024 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('coffee_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.footH + L.bodyH * 0.48, -L.totalD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.52, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louv = makeMesh(`coffee_rear_louver_${li + 1}`, louverGeo, matChrome);
    louv.position.set(0, L.footH + 0.10 * S + li * 0.026 * S, -L.totalD * 0.5 - 0.010 * S);
    louv.rotation.x = 0.25;
    animGroup.add(louv);
  }
  louverGeo.dispose();

  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.082 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const badgeFrame = markNamedPart(makeMesh('coffee_rear_brand_plaque', badgeFrameGeo, matBrass));
  badgeFrame.position.set(0, L.footH + L.bodyH * 0.72, -L.totalD * 0.5 - 0.010 * S);
  animGroup.add(badgeFrame);
  badgeFrameGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_coffee_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E2B3';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MILANO BAR', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('ESPRESSO 1961', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('coffee_rear_brand_decal', badgeFrame, matBrandDecal, [0.21 * S, 0.068 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cordFitting = makeMesh('coffee_rear_cord_bulkhead', makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.022 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
  ], 10), matRubber);
  cordFitting.rotation.x = -Math.PI * 0.5;
  cordFitting.position.set(L.bodyW * 0.34, L.footH + 0.055 * S, -L.totalD * 0.5);
  animGroup.add(cordFitting);

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.016 * S],
    [L.rGauge * 0.96, 0.020 * S], [0, 0.018 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('coffee_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  const gaugeX = L.groupCount === 1 ? -L.bodyW * 0.28 : -L.bodyW * 0.36;
  const gaugeZ = L.hoodCenterZ + L.hoodD * 0.5 + 0.006 * S;
  gaugeBezel.position.set(gaugeX, L.hoodCenterY + 0.004 * S, gaugeZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_coffee_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038'; ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#2E8B57'; ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.65, -Math.PI * 0.20); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B'; ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.20, Math.PI * 0.12); ctx2d.stroke();
    for (let ti = 0; ti <= 10; ti++) {
      const a = Math.PI * 0.75 + (ti / 10) * Math.PI * 1.5;
      ctx2d.strokeStyle = '#22262E'; ctx2d.lineWidth = ti % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#22262E'; ctx2d.font = 'bold 20px sans-serif'; ctx2d.textAlign = 'center';
    ctx2d.fillText('9 BAR', cx, cy + rad * 0.44, rad * 1.1);
    ctx2d.strokeStyle = '#B8292F'; ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.36); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C'; ctx2d.beginPath(); ctx2d.arc(cx, cy, 8, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('coffee_pressure_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.75, L.rGauge * 1.75], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pidHousing = markNamedPart(makeMesh('coffee_pid_display_bezel', makeRoundedBox(0.082 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.5), matChrome));
  const pidX = L.groupCount === 1 ? L.bodyW * 0.27 : L.bodyW * 0.35;
  pidHousing.position.set(pidX, L.hoodCenterY + 0.004 * S, gaugeZ + 0.004 * S);
  animGroup.add(pidHousing);

  const matPidDecal = makeCanvasDecal('mat_coffee_pid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4A'; ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF'; ctx2d.font = 'bold 42px monospace'; ctx2d.textAlign = 'center';
    ctx2d.fillText('93.5°C', w * 0.5, h * 0.48, w - 20);
    ctx2d.fillStyle = '#FF9E2C'; ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SHOT 27.4s', w * 0.5, h * 0.84, w - 20);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.05,
    dayEmissive: '#66E8FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('coffee_pid_screen', pidHousing, matPidDecal, [0.068 * S, 0.032 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  const pidGlass = makeMesh('coffee_pid_glass', makeRoundedBox(0.070 * S, 0.034 * S, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  pidGlass.position.set(pidX, L.hoodCenterY + 0.004 * S, gaugeZ + 0.015 * S);
  animGroup.add(pidGlass);

  const groupHeadGeo = makeLatheProfile([
    [0, 0], [L.rGroup * 0.88, 0], [L.rGroup * 0.96, 0.016 * S],
    [L.rGroup * 1.05, 0.022 * S], [L.rGroup * 1.05, 0.056 * S],
    [L.rGroup * 0.90, 0.068 * S], [L.rGroup * 0.90, 0.092 * S], [0, 0.092 * S]
  ], 16);
  const pfBasketGeo = makeLatheProfile([
    [0, 0], [L.rGroup * 0.34, 0], [L.rGroup * 0.78, 0.016 * S],
    [L.rGroup * 0.94, 0.044 * S], [L.rGroup * 0.94, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const handleGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.012 * S, 0.024 * S],
    [0.017 * S, 0.095 * S], [0.014 * S, 0.132 * S], [0, 0.138 * S]
  ], 12);
  const btnGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5);

  const groupXs = [];
  for (let gi = 0; gi < L.groupCount; gi++) {
    const gx = (gi - (L.groupCount - 1) * 0.5) * L.groupPitch;
    groupXs.push(gx);
    const gz = L.hoodCenterZ + 0.032 * S;
    const headBaseY = L.hoodCenterY - L.hoodH * 0.5 - 0.072 * S;

    const headMesh = markNamedPart(makeMesh(`coffee_brew_group_${gi + 1}`, groupHeadGeo, matChrome));
    headMesh.position.set(gx, headBaseY, gz);
    animGroup.add(headMesh);

    const pfBasket = makeMesh(`coffee_portafilter_basket_${gi + 1}`, pfBasketGeo, matChrome);
    pfBasket.position.set(gx, headBaseY - 0.044 * S, gz);
    animGroup.add(pfBasket);

    for (const spSgn of [-1, 1]) {
      const spoutGeo = makeTaperedTube([
        [0, 0, 0], [spSgn * 0.014 * S, -0.010 * S, 0], [spSgn * 0.018 * S, -0.024 * S, 0]
      ], [0.006 * S, 0.0048 * S], 8, 6, { capEnds: true });
      const spout = makeMesh(`coffee_pf_spout_${gi + 1}_${spSgn > 0 ? 'l' : 'r'}`, spoutGeo, matChrome);
      spout.position.set(gx, headBaseY - 0.040 * S, gz);
      animGroup.add(spout);
      spoutGeo.dispose();
    }

    const pfHandle = markNamedPart(makeMesh(`coffee_portafilter_handle_${gi + 1}`, handleGeo, matWood));
    pfHandle.rotation.x = Math.PI * 0.5 + 0.08;
    pfHandle.rotation.z = -0.10;
    pfHandle.position.set(gx, headBaseY - 0.020 * S, gz + L.rGroup * 0.82);
    animGroup.add(pfHandle);

    const collar = makeMesh(`coffee_pf_collar_${gi + 1}`, new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.022 * S, 10), matBrass);
    collar.rotation.x = Math.PI * 0.5 + 0.08;
    collar.position.set(gx, headBaseY - 0.020 * S, gz + L.rGroup * 0.88);
    animGroup.add(collar);

    for (let bi = 0; bi < 4; bi++) {
      const bx = gx + (bi - 1.5) * 0.022 * S;
      const btn = makeMesh(`coffee_group_${gi + 1}_btn_${bi + 1}`, btnGeo, bi === 1 ? matGlow : matChrome, false);
      btn.position.set(bx, L.hoodCenterY + 0.006 * S, gaugeZ + 0.008 * S);
      animGroup.add(btn);
    }
  }
  groupHeadGeo.dispose();
  pfBasketGeo.dispose();
  handleGeo.dispose();
  btnGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wandX = sgn * (L.bodyW * 0.5 - 0.056 * S);
    const wandY = L.hoodCenterY - L.hoodH * 0.5 + 0.006 * S;
    const wandZ = L.hoodCenterZ + 0.042 * S;

    const steamPivot = markNamedPart(mountPivotAtLocal(`steam_wand_${tag}_pivot`, animGroup, [wandX, wandY, wandZ], {
      role: 'steam_wand', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
      limitsDeg: { x: [-35, 25], z: [-25, 25] }, defaultOpenRatio: openAmount
    }));
    const steamOff = makeOffsetGroup(steamPivot, `steam_wand_${tag}_offset`, {
      rot: [-openAmount * 0.32, 0, sgn * openAmount * 0.14]
    });

    const ballJoint = makeMesh(`coffee_steam_ball_${tag}`, new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
    steamOff.add(ballJoint);

    const wandGeo = makeTaperedTube([
      [0, 0, 0], [sgn * 0.012 * S, -0.055 * S, 0.018 * S],
      [sgn * 0.004 * S, -0.125 * S, 0.036 * S], [-sgn * 0.010 * S, -0.175 * S, 0.048 * S]
    ], [0.0068 * S, 0.0056 * S], 14, 8, { capEnds: true });
    const wandMesh = makeMesh(`coffee_steam_tube_${tag}`, wandGeo, matChrome);
    steamOff.add(wandMesh);
    wandGeo.dispose();

    const sleeveGeo = makeTaperedTube([
      [sgn * 0.011 * S, -0.048 * S, 0.016 * S], [sgn * 0.007 * S, -0.095 * S, 0.028 * S]
    ], 0.0105 * S, 8, 8, { capEnds: true });
    const sleeve = makeMesh(`coffee_steam_grip_${tag}`, sleeveGeo, matRubber);
    steamOff.add(sleeve);
    sleeveGeo.dispose();

    const tipGeo = makeLatheProfile([[0, 0], [0.0072 * S, 0.006 * S], [0.0085 * S, 0.018 * S], [0, 0.020 * S]], 10);
    const tip = makeMesh(`coffee_steam_tip_${tag}`, tipGeo, matChrome);
    tip.position.set(-sgn * 0.010 * S, -0.192 * S, 0.048 * S);
    steamOff.add(tip);
    tipGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.018 * S, 0.020 * S],
      [0.026 * S, 0.032 * S], [0.024 * S, 0.046 * S], [0, 0.048 * S]
    ], 12);
    const steamKnob = makeMesh(`coffee_steam_knob_${tag}`, knobGeo, matWood);
    steamKnob.rotation.z = -sgn * Math.PI * 0.5;
    steamKnob.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.hoodCenterY + 0.006 * S, L.hoodCenterZ + 0.024 * S);
    animGroup.add(steamKnob);
    knobGeo.dispose();
  }

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drip_tray_pivot', animGroup, [0, L.footH + L.trayH * 0.5 + 0.006 * S, L.trayCenterZ], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_drip_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBasinGeo = makeRecessedPanel(L.bodyW - 0.072 * S, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.72, 0.006 * S, { upAxis: '+y' });
  const trayBasin = markNamedPart(makeMesh('coffee_drip_tray_basin', trayBasinGeo, matChrome));
  drawerOff.add(trayBasin);
  trayBasinGeo.dispose();

  const trayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.064 * S, L.trayH + 0.008 * S, 0.022 * S, 0.009 * S, 2, 2.4));
  const trayFront = makeMesh('coffee_drip_tray_front', trayFrontGeo, matChrome);
  trayFront.position.set(0, 0.002 * S, L.trayD * 0.5 + 0.004 * S);
  drawerOff.add(trayFront);
  trayFrontGeo.dispose();

  const grateBarGeo = makeRoundedBox(L.bodyW - 0.11 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let ri = 0; ri < 5; ri++) {
    const rz = -L.trayD * 0.34 + ri * (L.trayD * 0.17);
    const bar = makeMesh(`coffee_drip_grate_bar_${ri + 1}`, grateBarGeo, matDark);
    bar.position.set(0, L.trayH * 0.5 + 0.002 * S, rz);
    drawerOff.add(bar);
  }
  grateBarGeo.dispose();

  if (hasCupWarmerRail) {
    const railY = L.topDeckY + L.railH;
    const rx = L.bodyW * 0.5 - 0.048 * S;
    const rzFront = L.hoodCenterZ + L.hoodD * 0.5 - 0.042 * S;
    const rzBack = L.lidHingeZ - 0.022 * S;

    const postPts = [
      [-rx, L.topDeckY, rzFront], [rx, L.topDeckY, rzFront],
      [-rx, L.topDeckY, rzBack], [rx, L.topDeckY, rzBack]
    ];
    for (let pi = 0; pi < postPts.length; pi++) {
      const p = postPts[pi];
      makeStrutBetween(`coffee_rail_post_${pi + 1}`, p, [p[0], railY, p[2]], 0.0075 * S, matChrome, { parent: animGroup, embed: 0.010 * S });
    }
    makeStrutBetween('coffee_rail_bar_front', [-rx, railY, rzFront], [rx, railY, rzFront], 0.007 * S, matChrome, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('coffee_rail_bar_l', [rx, railY, rzBack], [rx, railY, rzFront], 0.007 * S, matChrome, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('coffee_rail_bar_r', [-rx, railY, rzBack], [-rx, railY, rzFront], 0.007 * S, matChrome, { parent: animGroup, embed: 0.008 * S });

    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.96, 0.048 * S],
      [L.rCup * 1.00, 0.058 * S], [L.rCup * 0.84, 0.058 * S], [L.rCup * 0.62, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const cupHandleGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 10, Math.PI * 1.3);
    const cupCoords = L.groupCount === 1
      ? [[-0.08 * S, L.hoodCenterZ + 0.01 * S, 0], [0.06 * S, L.hoodCenterZ + 0.02 * S, 0]]
      : [
          [-L.bodyW * 0.28, L.hoodCenterZ + 0.01 * S, 0],
          [-L.bodyW * 0.28 + 0.085 * S, L.hoodCenterZ + 0.015 * S, 0],
          [-L.bodyW * 0.28 + 0.042 * S, L.hoodCenterZ + 0.012 * S, 0.056 * S]
        ];
    for (let ci = 0; ci < cupCoords.length; ci++) {
      const [cx, cz, cyOff] = cupCoords[ci];
      const cup = makeMesh(`coffee_warmer_cup_${ci + 1}`, cupGeo, matCeramic);
      cup.position.set(cx, L.topDeckY + 0.004 * S + cyOff, cz);
      const yaw = (rand() - 0.5) * 1.4;
      cup.rotation.y = yaw;
      const ch = makeMesh(`coffee_warmer_cup_handle_${ci + 1}`, cupHandleGeo, matCeramic);
      ch.position.set(L.rCup * 0.92, 0.032 * S, 0);
      ch.rotation.z = -Math.PI * 0.15;
      cup.add(ch);
      animGroup.add(cup);
    }
    cupGeo.dispose();
    cupHandleGeo.dispose();
  }

  addSocket('cup_slot_1', drawerOff, [groupXs[0], L.trayH * 0.5 + 0.006 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (groupXs.length >= 2) {
    addSocket('cup_slot_2', drawerOff, [groupXs[groupXs.length - 1], L.trayH * 0.5 + 0.006 * S, 0.015 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('top_stack', animGroup, [L.bodyW * 0.18, L.topDeckY + 0.004 * S, L.hoodCenterZ + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffee_machine_main',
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