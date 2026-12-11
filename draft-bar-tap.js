// Asset: draft_bar_tap | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Commercial Draft Bar Tap Tower with articulated pull levers, recessed drip tray, illuminated medallions & optional side PSI regulator.

export const meta = {
  id: 'draft_bar_tap',
  name: 'Draft Bar Tap Tower',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'pullable_tap_lever', 'dispenses_beverage', 'customizable_colorway'],
  sceneTags: ['bar', 'tap', 'pub', 'draft', 'beverage', 'dispenser', 'tavern', 'countertop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Center of the drip tray grate beneath the primary tap spout for a pint glass or mug',
    slot_1: 'Left drip tray glass placement slot under the left tap spout',
    slot_2: 'Right drip tray glass placement slot under the right tap spout',
    top_stack: 'Top crown of the draft tower bridge for pub signage or decorative toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_brass',
      options: ['classic_brass', 'brushed_chrome', 'copper_craft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPressureGauge: {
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
      label: 'Classic Dual Brass Tap',
      values: { colorway: 'classic_brass', accentColor: '', tapCount: 2, hasPressureGauge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Chrome Pub Font',
      values: { colorway: 'brushed_chrome', accentColor: '', tapCount: 1, hasPressureGauge: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Triple Copper Craft Tower',
      values: { colorway: 'copper_craft', accentColor: '', tapCount: 3, hasPressureGauge: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Glowing Tap',
      values: { colorway: 'classic_brass', accentColor: '#FF9E2C', tapCount: 2, hasPressureGauge: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Triple Chrome Bar',
      values: { colorway: 'brushed_chrome', accentColor: '#00E5FF', tapCount: 3, hasPressureGauge: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'frothy_pint_glass',
    'oak_beer_keg',
    'pub_bar_stool',
    'neon_tavern_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_brass', 'brushed_chrome', 'copper_craft'], 'classic_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapCount = clampInt(options.tapCount, 1, 3, 2);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapCount, hasPressureGauge, openAmount, nightMode, scale: scaleVal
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
    classic_brass:  { metal: '#D4A24C', dark: '#3A414A', wood: '#7C4D2B', handle: '#5A2B1D', glow: '#FF9E2C', pour: '#E89B2D', trim: '#B8C4D0' },
    brushed_chrome: { metal: '#C4CFD9', dark: '#2E343D', wood: '#4A382B', handle: '#263859', glow: '#00E5FF', pour: '#F2AE30', trim: '#8E99A8' },
    copper_craft:   { metal: '#C8724B', dark: '#363230', wood: '#6E4726', handle: '#2E5E44', glow: '#FFB74D', pour: '#D97B24', trim: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tapSpacing = 0.118 * S;
  const plinthW = (tapCount === 1 ? 0.30 : tapCount === 2 ? 0.42 : 0.54) * S;
  const plinthH = 0.056 * S;
  const plinthD = 0.36 * S;
  const footH = 0.014 * S;
  const deckY = footH + plinthH;
  const trayW = plinthW - 0.056 * S;
  const trayD = 0.175 * S;
  const trayH = 0.036 * S;
  const trayZ = plinthD * 0.5 - trayD * 0.5 - 0.022 * S;
  const towerZ = -plinthD * 0.5 + 0.095 * S;
  const towerH = 0.36 * S;
  const bridgeW = (tapCount === 1 ? 0.11 : (tapCount - 1) * tapSpacing + 0.13) * S;
  const bridgeH = 0.072 * S;
  const bridgeD = 0.078 * S;
  const bridgeY = deckY + towerH;
  const rCol = (tapCount === 1 ? 0.044 : 0.036) * S;
  const rFlange = rCol * 1.52;
  const rFoot = 0.022 * S;
  const rBolt = 0.008 * S;
  const rMedallion = 0.034 * S;
  const rGauge = 0.042 * S;
  const rHose = 0.010 * S;
  const faucetY = bridgeY;
  const faucetFrontZ = towerZ + bridgeD * 0.5 + 0.088 * S;
  const handleLen = 0.145 * S;

  const L = strictLayout({
    S, tapCount, hasPressureGauge, tapSpacing,
    plinthW, plinthH, plinthD, footH, deckY,
    trayW, trayD, trayH, trayZ,
    towerZ, towerH, bridgeW, bridgeH, bridgeD, bridgeY,
    rCol, rFlange, rFoot, rBolt, rMedallion, rGauge, rHose,
    faucetY, faucetFrontZ, handleLen
  });

  const matWood = makeMat('mat_tap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_tap_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_tap_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_tap_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_tap_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matHandle = makeMat('mat_tap_handle', 'primary_surface', {
    color: pal.handle, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matGlass = makeMat('mat_tap_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tap_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPour = makeMat('mat_tap_pour', 'emissive_core', {
    color: pal.pour, roughness: 0.12, metalness: 0.06,
    emissive: pal.pour, emissiveIntensity: nightMode ? 0.55 : 0.16,
    dayEmissive: pal.pour, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.pour, nightEmissiveIntensity: 0.55
  });
  const matFoam = makeMat('mat_tap_foam', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.62, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tap_wood) matByName.mat_tap_wood.color.set(p.wood);
    if (matByName.mat_tap_metal) matByName.mat_tap_metal.color.set(p.metal);
    if (matByName.mat_tap_trim) matByName.mat_tap_trim.color.set(p.trim);
    if (matByName.mat_tap_dark) matByName.mat_tap_dark.color.set(p.dark);
    if (matByName.mat_tap_handle) matByName.mat_tap_handle.color.set(p.handle);
    if (matByName.mat_tap_glow) {
      matByName.mat_tap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tap_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tap_glow, gHex, 1.45);
    }
    if (matByName.mat_tap_pour) {
      matByName.mat_tap_pour.color.set(p.pour);
      setDayEmissive(matByName.mat_tap_pour, p.pour, 0.16);
      setNightEmissive(matByName.mat_tap_pour, p.pour, 0.55);
    }
  });

  const baseGroup = markNamedPart(new THREE.Group());
  baseGroup.name = 'tap_base_assembly';
  animGroup.add(baseGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.35, 0.96));
  const plinthMesh = markNamedPart(makeMesh('tap_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.4], [L.rFoot * 0.84, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tap_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.68, 0.005 * S, { upAxis: '+y' }));
  const trayMesh = markNamedPart(makeMesh('drip_tray_basin', trayGeo, matTrim));
  trayMesh.position.set(0, L.deckY + L.trayH * 0.5 - 0.010 * S, L.trayZ);
  baseGroup.add(trayMesh);
  trayGeo.dispose();

  const grateBarCount = 6;
  const grateBarW = L.trayW - 0.048 * S;
  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateBarW, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.5));
  const grateTopY = L.deckY + L.trayH - 0.014 * S;
  for (let i = 0; i < grateBarCount; i++) {
    const t = grateBarCount > 1 ? i / (grateBarCount - 1) - 0.5 : 0;
    const bar = makeMesh(`drip_grate_bar_${i + 1}`, grateBarGeo, matDark);
    bar.position.set(0, grateTopY - 0.003 * S, L.trayZ + t * (L.trayD - 0.056 * S));
    baseGroup.add(bar);
  }
  grateBarGeo.dispose();

  const rinserGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.005 * S], [0.016 * S, 0.009 * S], [0.009 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const rinserMesh = makeMesh('glass_rinser_nozzle', rinserGeo, matMetal);
  rinserMesh.position.set(0, grateTopY - 0.004 * S, L.trayZ);
  baseGroup.add(rinserMesh);
  rinserGeo.dispose();

  const plaqueW = Math.min(L.plinthW * 0.44, 0.17 * S);
  const plaqueH = L.plinthH * 0.56;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.003 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('front_brand_plaque', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.004 * S);
  baseGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tap_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRAFT CO.', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('front_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: baseGroup
  });

  const towerGroup = markNamedPart(new THREE.Group());
  towerGroup.name = 'tap_tower_assembly';
  animGroup.add(towerGroup);

  const colXs = tapCount === 1 ? [0] : [-L.bridgeW * 0.32, L.bridgeW * 0.32];
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, 0.014 * S], [L.rFlange * 0.84, 0.024 * S],
    [L.rCol * 1.16, 0.032 * S], [L.rCol * 1.06, 0.044 * S], [0, 0.044 * S]
  ], 18);
  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol, 0], [L.rCol * 1.08, L.towerH * 0.10], [L.rCol * 0.94, L.towerH * 0.20],
    [L.rCol * 0.94, L.towerH * 0.78], [L.rCol * 1.12, L.towerH * 0.88], [L.rCol * 1.02, L.towerH + 0.012 * S], [0, L.towerH + 0.012 * S]
  ], 18);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);

  colXs.forEach((cx, idx) => {
    const flange = makeMesh(`tower_flange_${idx + 1}`, flangeGeo, matDark);
    flange.position.set(cx, L.deckY - 0.008 * S, L.towerZ);
    towerGroup.add(flange);

    const col = markNamedPart(makeMesh(`tower_column_${idx + 1}`, colGeo, matMetal));
    col.position.set(cx, L.deckY, L.towerZ);
    towerGroup.add(col);

    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2 + 0.25;
      const bolt = makeMesh(`flange_bolt_${idx + 1}_${b + 1}`, boltGeo, matTrim);
      bolt.position.set(
        cx + Math.cos(ang) * L.rFlange * 0.78,
        L.deckY + 0.012 * S,
        L.towerZ + Math.sin(ang) * L.rFlange * 0.78
      );
      towerGroup.add(bolt);
    }
  });
  flangeGeo.dispose();
  colGeo.dispose();
  boltGeo.dispose();

  if (tapCount === 1) {
    const capGeo = makeLatheProfile([
      [0, 0], [L.rCol * 1.16, 0], [L.rCol * 1.16, 0.016 * S],
      [L.rCol * 0.88, 0.036 * S], [L.rCol * 0.42, 0.052 * S], [0.012 * S, 0.064 * S], [0, 0.068 * S]
    ], 18);
    const cap = markNamedPart(makeMesh('tower_crown_cap', capGeo, matMetal));
    cap.position.set(0, L.bridgeY + 0.022 * S, L.towerZ);
    towerGroup.add(cap);
    capGeo.dispose();
  } else {
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.018 * S, 2, 2.35));
    const bridgeMesh = markNamedPart(makeMesh('tower_t_bridge', bridgeGeo, matMetal));
    bridgeMesh.position.set(0, L.bridgeY, L.towerZ);
    towerGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const endCapGeo = makeLatheProfile([
      [0, 0], [L.bridgeH * 0.46, 0], [L.bridgeH * 0.48, 0.012 * S],
      [L.bridgeH * 0.34, 0.026 * S], [L.bridgeH * 0.16, 0.034 * S], [0, 0.036 * S]
    ], 16);
    for (const sx of [-1, 1]) {
      const endCap = makeMesh(`bridge_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matDark);
      endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      endCap.position.set(sx * (L.bridgeW * 0.5 - 0.006 * S), L.bridgeY, L.towerZ);
      towerGroup.add(endCap);
    }
    endCapGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.72, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    const rail = makeMesh('bridge_top_rail', railGeo, matTrim);
    rail.position.set(0, L.bridgeY + L.bridgeH * 0.5 + 0.005 * S, L.towerZ);
    towerGroup.add(rail);
    railGeo.dispose();
  }

  const rearPanelW = tapCount === 1 ? 0.056 * S : L.bridgeW * 0.46;
  const rearPanelH = 0.052 * S;
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(rearPanelW, rearPanelH, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }));
  const rearPanel = markNamedPart(makeMesh('rear_service_plate', rearPanelGeo, matDark));
  rearPanel.position.set(0, L.bridgeY - (tapCount === 1 ? 0.08 * S : 0), L.towerZ - (tapCount === 1 ? L.rCol : L.bridgeD * 0.5) - 0.002 * S);
  towerGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [L.rHose * 1.8, 0], [L.rHose * 1.7, 0.010 * S], [L.rHose * 1.2, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const hx = sx * (tapCount === 1 ? 0.024 * S : L.bridgeW * 0.16);
    const hosePts = [
      [hx, L.bridgeY - 0.02 * S, L.towerZ - L.rCol * 0.75],
      [hx, L.bridgeY - 0.06 * S, L.towerZ - L.rCol - 0.036 * S],
      [hx * 1.15, L.deckY + L.towerH * 0.42, L.towerZ - L.rCol - 0.044 * S],
      [hx * 1.15, L.deckY + 0.04 * S, L.towerZ - L.rCol - 0.026 * S],
      [hx * 1.15, L.deckY - 0.006 * S, L.towerZ - L.rCol - 0.018 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 16, 8);
    const hose = makeMesh(`rear_cooling_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matRubber);
    towerGroup.add(hose);
    hoseGeo.dispose();

    const grommet = makeMesh(`rear_hose_grommet_${sx > 0 ? 'l' : 'r'}`, grommetGeo, matDark);
    grommet.position.set(hx * 1.15, L.deckY - 0.004 * S, L.towerZ - L.rCol - 0.018 * S);
    towerGroup.add(grommet);
  }
  grommetGeo.dispose();

  const tapXs = tapCount === 1 ? [0] : tapCount === 2 ? [-L.tapSpacing * 0.5, L.tapSpacing * 0.5] : [-L.tapSpacing, 0, L.tapSpacing];
  const escutcheonGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0.021 * S, 0.022 * S], [0.017 * S, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const faucetBodyGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.018 * S], [0.018 * S, 0.056 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.012 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const spoutPts = [
    [0, -0.006 * S, 0.044 * S],
    [0, -0.022 * S, 0.056 * S],
    [0, -0.052 * S, 0.062 * S],
    [0, -0.082 * S, 0.060 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.013 * S, 0.011 * S, 0.0095 * S, 0.0105 * S], 12, 10);
  const ferruleGeo = makeLatheProfile([
    [0, -0.006 * S], [0.010 * S, -0.006 * S], [0.013 * S, 0.014 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const shaftGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.015 * S, L.handleLen * 0.35],
    [0.022 * S, L.handleLen * 0.78], [0.018 * S, L.handleLen], [0, L.handleLen]
  ], 14);
  const upperCollarGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.023 * S, 0.009 * S], [0.019 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const medallionBezelGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rMedallion, -0.010 * S], [L.rMedallion * 1.04, -0.002 * S],
    [L.rMedallion * 0.98, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const medallionGlowGeo = new THREE.TorusGeometry(L.rMedallion * 0.94, 0.0042 * S, 8, 20);

  const badgeLabels = ['LAGER', 'IPA', 'STOUT'];
  const badgeColors = ['#D48A22', '#2E7D4F', '#3C2822'];

  tapXs.forEach((tx, idx) => {
    const isPrimary = idx === 0;
    const baseZ = L.towerZ + (tapCount === 1 ? L.rCol * 0.85 : L.bridgeD * 0.5 - 0.006 * S);

    const escutcheon = makeMesh(`tap_escutcheon_${idx + 1}`, escutcheonGeo, matDark);
    escutcheon.rotation.x = Math.PI * 0.5;
    escutcheon.position.set(tx, L.faucetY, baseZ);
    towerGroup.add(escutcheon);

    const fBody = markNamedPart(makeMesh(`tap_faucet_body_${idx + 1}`, faucetBodyGeo, matMetal));
    fBody.rotation.x = Math.PI * 0.5;
    fBody.position.set(tx, L.faucetY, baseZ + 0.026 * S);
    towerGroup.add(fBody);

    const bonnet = makeMesh(`tap_bonnet_${idx + 1}`, bonnetGeo, matTrim);
    bonnet.position.set(tx, L.faucetY + 0.014 * S, baseZ + 0.056 * S);
    towerGroup.add(bonnet);

    const spout = markNamedPart(makeMesh(`tap_spout_${idx + 1}`, spoutGeo, matMetal));
    spout.position.set(tx, L.faucetY, baseZ + 0.026 * S);
    towerGroup.add(spout);

    const pivotName = isPrimary ? 'lever_pivot' : `tap_${idx + 1}_pivot`;
    const leverPivot = markNamedPart(mountPivotAtLocal(pivotName, towerGroup, [tx, L.faucetY + 0.032 * S, baseZ + 0.056 * S], {
      role: 'tap_lever_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 38] },
      defaultOpenRatio: isPrimary ? openAmount : 0
    }));
    const pullRad = isPrimary ? openAmount * 0.56 : 0;
    const leverOffset = makeOffsetGroup(leverPivot, `${pivotName}_offset`, { rot: [pullRad, 0, 0] });

    const ferrule = makeMesh(`tap_ferrule_${idx + 1}`, ferruleGeo, matMetal);
    leverOffset.add(ferrule);

    const shaft = markNamedPart(makeMesh(`tap_handle_${idx + 1}`, shaftGeo, matHandle));
    shaft.position.set(0, 0.024 * S, 0);
    leverOffset.add(shaft);

    const upperCollar = makeMesh(`tap_collar_${idx + 1}`, upperCollarGeo, matMetal);
    upperCollar.position.set(0, 0.020 * S + L.handleLen, 0);
    leverOffset.add(upperCollar);

    const medY = 0.028 * S + L.handleLen + L.rMedallion * 0.92;
    const medBezel = markNamedPart(makeMesh(`tap_medallion_${idx + 1}`, medallionBezelGeo, matMetal));
    medBezel.rotation.x = Math.PI * 0.5;
    medBezel.position.set(0, medY, 0);
    leverOffset.add(medBezel);

    const medGlow = makeMesh(`tap_medallion_glow_${idx + 1}`, medallionGlowGeo, matGlow, false);
    medGlow.position.set(0, medY, 0.008 * S);
    leverOffset.add(medGlow);

    const labelStr = badgeLabels[idx % badgeLabels.length];
    const bgHex = badgeColors[idx % badgeColors.length];
    const matBadgeDecal = makeCanvasDecal(`mat_tap_badge_${idx + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = bgHex;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF3D1';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFE082';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.34, w * 0.10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelStr, w * 0.5, h * 0.64, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

    mountSurfaceDecal(`tap_badge_decal_${idx + 1}`, medBezel, matBadgeDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: leverOffset
    });

    if (isPrimary && openAmount >= 0.35) {
      const nozzleY = L.faucetY - 0.080 * S;
      const nozzleZ = baseZ + 0.086 * S;
      const streamH = Math.max(0.08 * S, nozzleY - grateTopY);
      const streamGeo = makeTaperedTube([
        [tx, nozzleY + 0.006 * S, nozzleZ],
        [tx, nozzleY - streamH * 0.45, nozzleZ + 0.003 * S],
        [tx, grateTopY - 0.004 * S, nozzleZ + 0.005 * S]
      ], [0.0065 * S, 0.0055 * S, 0.0075 * S], 10, 8);
      const stream = markNamedPart(makeMesh('draft_pour_stream', streamGeo, matPour, false));
      towerGroup.add(stream);
      streamGeo.dispose();

      const foamGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.006 * S], [0.018 * S, 0.011 * S], [0, 0.012 * S]
      ], 14);
      const foam = makeMesh('draft_pour_foam', foamGeo, matFoam, false);
      foam.position.set(tx, grateTopY - 0.002 * S, nozzleZ + 0.005 * S);
      towerGroup.add(foam);
      foamGeo.dispose();
    }
  });

  escutcheonGeo.dispose();
  faucetBodyGeo.dispose();
  bonnetGeo.dispose();
  spoutGeo.dispose();
  ferruleGeo.dispose();
  shaftGeo.dispose();
  upperCollarGeo.dispose();
  medallionBezelGeo.dispose();
  medallionGlowGeo.dispose();

  if (hasPressureGauge) {
    const rightColX = tapCount === 1 ? 0 : colXs[0];
    const regX = rightColX - L.rCol - 0.068 * S;
    const regY = L.deckY + L.towerH * 0.56;
    const regZ = L.towerZ + 0.010 * S;

    const strut = makeStrutBetween(
      'regulator_mount_pipe',
      [rightColX - L.rCol * 0.65, regY, L.towerZ],
      [regX + 0.018 * S, regY, regZ],
      0.012 * S,
      matDark,
      { embed: 0.010 * S, parent: towerGroup }
    );
    markNamedPart(strut);

    const regBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    const regBlock = markNamedPart(makeMesh('psi_regulator_block', regBlockGeo, matDark));
    regBlock.position.set(regX, regY, regZ);
    towerGroup.add(regBlock);
    regBlockGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.010 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const knob = makeMesh('psi_adjust_knob', knobGeo, matHandle);
    knob.rotation.z = Math.PI * 0.5;
    knob.position.set(regX - 0.018 * S, regY, regZ);
    towerGroup.add(knob);
    knobGeo.dispose();

    const gaugeY = regY + 0.068 * S;
    makeStrutBetween(
      'gauge_stem_pipe',
      [regX, regY + 0.020 * S, regZ],
      [regX, gaugeY - L.rGauge * 0.72, regZ],
      0.009 * S,
      matMetal,
      { embed: 0.008 * S, parent: towerGroup }
    );

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rGauge, -0.016 * S], [L.rGauge * 1.04, 0],
      [L.rGauge * 0.98, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const gaugeCase = markNamedPart(makeMesh('psi_gauge_housing', gaugeCaseGeo, matMetal));
    gaugeCase.rotation.x = Math.PI * 0.5;
    gaugeCase.position.set(regX, gaugeY, regZ);
    towerGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_psi_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FAF3E0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2E343D';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.35, -0.45, 0.55);
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
        ctx2d.strokeStyle = '#2E343D';
        ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - w * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E343D';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + w * 0.24, w * 0.45);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.05 });

    mountSurfaceDecal('psi_gauge_dial', gaugeCase, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: towerGroup
    });

    const gaugeGlassGeo = makeLatheProfile([
      [0, 0], [L.rGauge * 0.88, 0], [L.rGauge * 0.84, 0.005 * S], [0, 0.008 * S]
    ], 18);
    const gaugeGlass = makeMesh('psi_gauge_crystal', gaugeGlassGeo, matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.position.set(regX, gaugeY, regZ + 0.015 * S);
    towerGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    const deckX = Math.max(-L.plinthW * 0.5 + 0.036 * S, regX + 0.020 * S);
    const co2Geo = makeTaperedTube([
      [regX, regY - 0.022 * S, regZ],
      [regX - 0.006 * S, regY - 0.088 * S, regZ - 0.012 * S],
      [deckX, L.deckY + 0.045 * S, regZ - 0.010 * S],
      [deckX, L.deckY - 0.008 * S, regZ - 0.006 * S]
    ], L.rHose * 0.92, 14, 8);
    const co2Line = makeMesh('co2_feed_line', co2Geo, matMetal);
    towerGroup.add(co2Line);
    co2Geo.dispose();
  }

  addSocket('cup_slot', animGroup, [0, grateTopY, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-Math.min(L.trayW * 0.28, L.tapSpacing), grateTopY, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [Math.min(L.trayW * 0.28, L.tapSpacing), grateTopY, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bridgeY + (tapCount === 1 ? 0.090 * S : L.bridgeH * 0.5 + 0.012 * S), L.towerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_tap_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(towerGroup, {
    name: 'col_tap_tower',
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