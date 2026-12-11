// Asset: draft_beer_tap_tower | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted commercial draft beer tap tower with articulated faucet levers, backlit badges, drip tray & optional pint glass.

export const meta = {
  id: 'draft_beer_tap_tower',
  name: 'Draft Beer Tap Tower',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'pullable_tap_lever', 'beverage_dispenser', 'customizable_colorway'],
  sceneTags: ['bar', 'pub', 'beer', 'tap', 'tower', 'beverage', 'retail', 'craft', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    cup_slot: 'Primary drip tray grate position directly under the main faucet nozzle for a pint glass',
    slot_1: 'Left drip tray grate position for a secondary glass or mug',
    slot_2: 'Right drip tray grate position for a secondary glass or mug',
    top_stack: 'Top crown of the tap tower bridge for coasters or small bar signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_pub',
      options: ['brass_pub', 'chrome_craft', 'matte_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapCount: {
      type: 'select',
      group: 'structure',
      default: 'triple',
      options: ['single', 'double', 'triple']
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    hasPintGlass: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pourAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Brass Triple Tap',
      values: { colorway: 'brass_pub', accentColor: '', tapCount: 'triple', towerHeight: 0.48, hasPintGlass: true, pourAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Chrome Tap',
      values: { colorway: 'chrome_craft', accentColor: '', tapCount: 'single', towerHeight: 0.38, hasPintGlass: false, pourAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Grand Pub Tower',
      values: { colorway: 'brass_pub', accentColor: '', tapCount: 'triple', towerHeight: 0.58, hasPintGlass: true, pourAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Craft Tap Night',
      values: { colorway: 'chrome_craft', accentColor: '#00E5FF', tapCount: 'double', towerHeight: 0.50, hasPintGlass: true, pourAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Industrial Twin Tap',
      values: { colorway: 'matte_industrial', accentColor: '#FF6B2B', tapCount: 'double', towerHeight: 0.44, hasPintGlass: false, pourAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'pub_wooden_bar_stool',
    'oak_beer_barrel_keg',
    'neon_pub_wall_sign',
    'craft_beer_flight_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_pub', 'chrome_craft', 'matte_industrial'], 'brass_pub');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapCount = pick(options.tapCount, ['single', 'double', 'triple'], 'triple');
  const towerHeight = clamp(options.towerHeight, 0.38, 0.58, 0.48);
  const hasPintGlass = options.hasPintGlass !== undefined ? Boolean(options.hasPintGlass) : true;
  const pourAmount = clamp(options.pourAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, tapCount, towerHeight, hasPintGlass, pourAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brass_pub: {
      metal: '#D4A24C',
      iron: '#2F353F',
      wood: '#6B3E26',
      handle: '#F4ECDC',
      rubber: '#23272E',
      beer: '#E69F18',
      glow: '#FF9E2C',
      badgeBg: '#2B1B12'
    },
    chrome_craft: {
      metal: '#C2CDD8',
      iron: '#3B4450',
      wood: '#B88B5A',
      handle: '#2B7D8C',
      rubber: '#252A32',
      beer: '#F2B83B',
      glow: '#00E5FF',
      badgeBg: '#162834'
    },
    matte_industrial: {
      metal: '#48505C',
      iron: '#242931',
      wood: '#5A3825',
      handle: '#C8764B',
      rubber: '#1C2026',
      beer: '#C47022',
      glow: '#FF6B2B',
      badgeBg: '#1F1E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_pub;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tapNum = tapCount === 'single' ? 1 : (tapCount === 'double' ? 2 : 3);
  const tapSpacing = 0.112;
  const trayW = tapNum === 1 ? 0.24 : (tapNum === 2 ? 0.34 : 0.44);
  const trayD = 0.29;
  const trayH = 0.036;
  const footH = 0.008;
  const grateTopY = footH + trayH - 0.004;
  const colZ = -0.056;
  const rCol = tapNum === 1 ? 0.044 : 0.034;
  const rBaseFlange = rCol + 0.024;
  const colOffsetX = tapNum === 2 ? 0.095 : 0.145;
  const bridgeW = tapNum === 1 ? 0.115 : (tapNum === 2 ? 0.265 : 0.375);
  const bridgeH = 0.092;
  const bridgeD = 0.098;
  const bridgeY = towerHeight - bridgeH * 0.5;
  const faucetY = bridgeY - 0.012;
  const faucetFrontZ = colZ + bridgeD * 0.5 + 0.058;
  const nozzleZ = faucetFrontZ + 0.026;
  const nozzleTipY = faucetY - 0.054;
  const rBadge = 0.030;
  const rGauge = 0.026;
  const rPintTop = 0.041;
  const rPintBot = 0.029;
  const pintH = 0.158;

  const L = strictLayout({
    tapNum, tapSpacing, trayW, trayD, trayH, footH, grateTopY,
    colZ, rCol, rBaseFlange, colOffsetX,
    towerHeight, bridgeW, bridgeH, bridgeD, bridgeY,
    faucetY, faucetFrontZ, nozzleZ, nozzleTipY,
    rBadge, rGauge, rPintTop, rPintBot, pintH
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matMetal = makeMat('mat_tap_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', normalScale: 0.18
  });
  const matIron = makeMat('mat_tap_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86,
    microKind: 'metal', normalScale: 0.24
  });
  const matWood = makeMat('mat_tap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matHandle = makeMat('mat_tap_handle', 'primary_surface', {
    color: pal.handle, roughness: 0.42, metalness: 0.06
  });
  const matRubber = makeMat('mat_tap_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', normalScale: 0.32
  });
  const matGlass = makeMat('mat_pint_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBeer = makeMat('mat_beer_liquid', 'cloth_accent', {
    color: pal.beer, roughness: 0.14, metalness: 0.05
  });
  const matFoam = makeMat('mat_beer_foam', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.88, metalness: 0.01
  });
  const matGlow = makeMat('mat_tap_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_pub;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tap_metal) matByName.mat_tap_metal.color.set(p.metal);
    if (matByName.mat_tap_iron) matByName.mat_tap_iron.color.set(p.iron);
    if (matByName.mat_tap_wood) matByName.mat_tap_wood.color.set(p.wood);
    if (matByName.mat_tap_handle) matByName.mat_tap_handle.color.set(p.handle);
    if (matByName.mat_tap_rubber) matByName.mat_tap_rubber.color.set(p.rubber);
    if (matByName.mat_beer_liquid) matByName.mat_beer_liquid.color.set(p.beer);
    if (matByName.mat_tap_glow) {
      matByName.mat_tap_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tap_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_tap_glow, gHex, 1.45);
    }
    for (const k of ['mat_badge_decal_0', 'mat_badge_decal_1', 'mat_badge_decal_2']) {
      if (matByName[k]) {
        setDayEmissive(matByName[k], gHex, 0.08);
        setNightEmissive(matByName[k], gHex, 0.72);
      }
    }
  });

  // 1. Drip Tray Base Plinth & Non-Slip Feet
  const footGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.020, L.footH + 0.003], [0, L.footH + 0.003]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`drip_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.032), 0, sz * (L.trayD * 0.5 - 0.032));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016, L.trayH * 0.68, 0.006, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drip_tray_basin', trayGeo, matIron));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.010, 0.012, L.trayD + 0.010, 0.004, 1, 2.6));
  const trayTrim = makeMesh('drip_tray_trim', trayTrimGeo, matWood);
  trayTrim.position.set(0, L.footH + 0.008, 0);
  animGroup.add(trayTrim);
  trayTrimGeo.dispose();

  // Slotted Grate Bars in Front Pour Zone
  const grateW = L.trayW - 0.044;
  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW, 0.006, 0.010, 0.002, 1, 2.5));
  const grateCount = 6;
  for (let i = 0; i < grateCount; i++) {
    const gz = 0.018 + (i / (grateCount - 1)) * (L.trayD * 0.5 - 0.042);
    const bar = makeMesh(`drip_grate_bar_${i + 1}`, grateBarGeo, matMetal);
    bar.position.set(0, L.grateTopY - 0.003, gz);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // Rear Mounting Deck Plate spanning beneath tower column(s)
  const deckD = 0.118;
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.024, 0.014, deckD, 0.005, 1, 2.5));
  const deckMesh = markNamedPart(makeMesh('tower_mount_deck', deckGeo, matMetal));
  deckMesh.position.set(0, L.footH + L.trayH + 0.004, L.colZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Tower Column(s) & Cross-Bridge Housing
  const deckTopY = L.footH + L.trayH + 0.010;
  const colSpanH = L.bridgeY - deckTopY + 0.012;
  const colPositionsX = L.tapNum === 1 ? [0] : [-L.colOffsetX, L.colOffsetX];

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rBaseFlange, 0], [L.rBaseFlange, 0.012],
    [L.rBaseFlange * 0.84, 0.024], [L.rCol + 0.008, 0.032], [0, 0.032]
  ], 16);
  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol + 0.006, 0], [L.rCol + 0.004, 0.035],
    [L.rCol * 0.90, colSpanH * 0.22], [L.rCol * 0.96, colSpanH * 0.52],
    [L.rCol * 1.06, colSpanH * 0.55], [L.rCol * 0.96, colSpanH * 0.58],
    [L.rCol * 0.92, colSpanH * 0.84], [L.rCol * 1.12, colSpanH - 0.012],
    [L.rCol * 1.08, colSpanH], [0, colSpanH]
  ], 16);
  const boltGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.008, 6);

  for (const [ci, cx] of colPositionsX.entries()) {
    const tag = L.tapNum === 1 ? 'center' : (ci === 0 ? 'r' : 'l');
    const flange = makeMesh(`tower_base_flange_${tag}`, flangeGeo, matIron);
    flange.position.set(cx, deckTopY - 0.004, L.colZ);
    animGroup.add(flange);

    const col = markNamedPart(makeMesh(`tower_column_${tag}`, colGeo, matMetal));
    col.position.set(cx, deckTopY + 0.018, L.colZ);
    animGroup.add(col);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matMetal);
      bolt.position.set(
        cx + Math.cos(ang) * (L.rBaseFlange - 0.009),
        deckTopY + 0.010,
        L.colZ + Math.sin(ang) * (L.rBaseFlange - 0.009)
      );
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose(); colGeo.dispose(); boltGeo.dispose();

  // Horizontal Bridge / Crown Head
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.022, 2, smoothVal));
  const bridgeMesh = markNamedPart(makeMesh('tower_bridge_head', bridgeGeo, matMetal));
  bridgeMesh.position.set(0, L.bridgeY, L.colZ);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  // Top Decorative Crown Rail & Wood Inlay Plinth
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.026, 0.016, L.bridgeD - 0.024, 0.006, 1, 2.5));
  const crownMesh = makeMesh('tower_bridge_crown', crownGeo, matWood);
  crownMesh.position.set(0, L.bridgeY + L.bridgeH * 0.5 + 0.006, L.colZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Sculpted End-Cap Finials on Bridge Ends
  const endCapGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.032, 0.012], [0.022, 0.024], [0.012, 0.034], [0, 0.038]
  ], 14);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`bridge_end_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.bridgeW * 0.5 - 0.006), L.bridgeY, L.colZ);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Under-Bridge LED Accent Strip (Localized Emissive <= 10%)
  const ledStripGeo = makeRoundedBox(L.bridgeW - 0.044, 0.009, 0.014, 0.003, 1, 2.4);
  const ledStrip = makeMesh('bridge_under_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.bridgeY - L.bridgeH * 0.5 - 0.002, L.colZ + L.bridgeD * 0.24);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 3. Back 3/4 Service Panel, Pressure Gauge & Glycol Cooling Lines
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.68, L.bridgeH * 0.64, 0.012, 0.004, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('tower_rear_service_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.bridgeY, L.colZ - L.bridgeD * 0.5 - 0.002);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // Rear CO2 Pressure Gauge with Circular Canvas Decal
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge + 0.003, 0.008], [L.rGauge + 0.003, 0.018], [L.rGauge - 0.002, 0.020], [0, 0.020]
  ], 16);
  const gaugeX = L.tapNum === 1 ? 0 : -L.bridgeW * 0.22;
  const gaugeMesh = markNamedPart(makeMesh('rear_pressure_gauge', gaugeBezelGeo, matMetal));
  gaugeMesh.rotation.x = -Math.PI * 0.5;
  gaugeMesh.position.set(gaugeX, L.bridgeY, L.colZ - L.bridgeD * 0.5 - 0.004);
  animGroup.add(gaugeMesh);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.15, Math.PI * 0.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 5;
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.28) * rad * 0.66, cy + Math.sin(-Math.PI * 0.28) * rad * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E343D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.56, w * 0.55);
  }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.05 });

  mountSurfaceDecal('rear_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Braided Rear Cooling Lines Descending to Rear Deck Grommet
  const hoseOffsets = L.tapNum === 1 ? [-0.014, 0.014] : [-0.022, 0.022];
  for (const [hi, hx] of hoseOffsets.entries()) {
    const hosePts = [
      [hx, L.bridgeY - 0.015, L.colZ - L.bridgeD * 0.5 + 0.005],
      [hx * 1.35, L.bridgeY - 0.045, L.colZ - L.bridgeD * 0.5 - 0.028],
      [hx * 1.25, deckTopY + (L.bridgeY - deckTopY) * 0.45, L.colZ - L.bridgeD * 0.5 - 0.034],
      [hx * 0.85, deckTopY + 0.006, L.colZ - 0.036]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0075, 12, 8);
    const hoseMesh = makeMesh(`rear_glycol_hose_${hi + 1}`, hoseGeo, hi === 0 ? matRubber : matIron);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  // 4. Faucets, Backlit Brewery Badges & Articulated Tap Levers
  const tapXs = L.tapNum === 1 ? [0] : (L.tapNum === 2 ? [-L.tapSpacing * 0.5, L.tapSpacing * 0.5] : [-L.tapSpacing, 0, L.tapSpacing]);
  const primaryIdx = L.tapNum === 3 ? 1 : 0;
  const badgeLabels = ['LAGER', 'CRAFT', 'STOUT'];

  const shankGeo = makeLatheProfile([
    [0, 0], [0.023, 0], [0.023, 0.008], [0.018, 0.016], [0.014, 0.036], [0, 0.036]
  ], 14);
  const spoutGeo = makeTaperedTube([
    [0, 0, -0.008],
    [0, 0, 0.014],
    [0, -0.012, 0.025],
    [0, -0.054, 0.026]
  ], [0.013, 0.012, 0.010, 0.0072], 12, 10);
  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.013, 0.014], [0.009, 0.020], [0, 0.020]
  ], 12);
  const handleGeo = makeLatheProfile([
    [0, 0], [0.0065, 0], [0.0085, 0.022], [0.012, 0.032],
    [0.011, 0.054], [0.017, 0.115], [0.020, 0.148],
    [0.015, 0.168], [0.008, 0.174], [0, 0.176]
  ], 14);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.0075, 0], [0.011, 0.024], [0.013, 0.030], [0, 0.030]
  ], 12);
  const badgeBezelGeo = makeLatheProfile([
    [0, 0], [L.rBadge + 0.004, 0], [L.rBadge + 0.005, 0.008], [L.rBadge + 0.002, 0.014], [0, 0.014]
  ], 16);
  const handlePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.044, 0.008, 0.003, 1, 2.4));

  for (let i = 0; i < L.tapNum; i++) {
    const fx = tapXs[i];
    const isPrimary = i === primaryIdx;
    const tag = isPrimary ? 'main' : (fx < 0 ? 'r' : 'l');
    const pivotName = isPrimary ? 'lever_pivot' : `tap_${tag}_pivot`;

    // Shank & Escutcheon Flange
    const shank = makeMesh(`faucet_shank_${tag}`, shankGeo, matMetal);
    shank.rotation.x = Math.PI * 0.5;
    shank.position.set(fx, L.faucetY, L.colZ + L.bridgeD * 0.5 - 0.006);
    animGroup.add(shank);

    // Faucet Body & Curved Nozzle Spout
    const spout = markNamedPart(makeMesh(`faucet_spout_${tag}`, spoutGeo, matMetal));
    spout.position.set(fx, L.faucetY, L.faucetFrontZ);
    animGroup.add(spout);

    // Knurled Bonnet Collar
    const bonnet = makeMesh(`faucet_bonnet_${tag}`, bonnetGeo, matIron);
    bonnet.position.set(fx, L.faucetY + 0.006, L.faucetFrontZ);
    animGroup.add(bonnet);

    // Backlit Circular Medallion Badge on Front Bridge Above Faucet
    const badgeY = L.bridgeY + 0.026;
    const badgeZ = L.colZ + L.bridgeD * 0.5 - 0.002;
    const bezel = markNamedPart(makeMesh(`tap_badge_bezel_${tag}`, badgeBezelGeo, matMetal));
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(fx, badgeY, badgeZ);
    animGroup.add(bezel);

    const labelText = badgeLabels[i % badgeLabels.length];
    const matBadge = makeCanvasDecal(`mat_badge_decal_${i}`, (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
      ctx2d.fillStyle = pal.badgeBg;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5C451';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rad * 0.54);
      ctx2d.lineTo(cx + rad * 0.24, cy - rad * 0.14);
      ctx2d.lineTo(cx, cy + rad * 0.02);
      ctx2d.lineTo(cx - rad * 0.24, cy - rad * 0.14);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(labelText, cx, cy + rad * 0.44, w * 0.72);
    }, {
      size: 256,
      clipCircle: true,
      roughness: 0.20,
      metalness: 0.08,
      emissive: glowHex,
      emissiveIntensity: nightMode ? 0.72 : 0.08,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.72,
      nightUseAccent: true
    });

    mountSurfaceDecal(`tap_badge_face_${tag}`, bezel, matBadge, [L.rBadge * 1.76, L.rBadge * 1.76], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004,
      parent: animGroup
    });

    // Articulated Tap Handle Lever Pivot (Zeroed Rest Pose)
    const tapPullRatio = isPrimary ? pourAmount : 0.0;
    const leverPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [fx, L.faucetY + 0.022, L.faucetFrontZ], {
      role: 'lever_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 38] },
      defaultOpenRatio: tapPullRatio
    }));
    const leverPullAngle = tapPullRatio * (34 * Math.PI / 180);
    const leverOff = makeOffsetGroup(leverPivot, `${pivotName}_offset`, { rot: [leverPullAngle, 0, 0] });

    const ferrule = makeMesh(`tap_handle_ferrule_${tag}`, ferruleGeo, matMetal);
    const handleBody = markNamedPart(makeMesh(`tap_handle_grip_${tag}`, handleGeo, isPrimary ? matHandle : matWood));
    const plaque = makeMesh(`tap_handle_plaque_${tag}`, handlePlaqueGeo, matMetal);
    plaque.position.set(0, 0.118, 0.016);
    const handleTip = makeMesh(`tap_handle_finial_${tag}`, new THREE.SphereGeometry(0.011, 10, 8), matMetal);
    handleTip.position.set(0, 0.178, 0);
    leverOff.add(ferrule, handleBody, plaque, handleTip);
  }
  shankGeo.dispose(); spoutGeo.dispose(); bonnetGeo.dispose();
  handleGeo.dispose(); ferruleGeo.dispose(); badgeBezelGeo.dispose(); handlePlaqueGeo.dispose();

  // 5. Optional Chilled Pint Glass & Active Beer Pour Stream
  const primaryTapX = tapXs[primaryIdx];
  if (hasPintGlass) {
    const pintGroup = makeMesh('pint_beer_core', makeLatheProfile([
      [0, 0.010],
      [L.rPintBot - 0.004, 0.010],
      [L.rPintTop - 0.005, L.pintH * 0.66],
      [L.rPintTop - 0.006, L.pintH * 0.78],
      [0, L.pintH * 0.78]
    ], 16), matBeer);
    pintGroup.position.set(primaryTapX, L.grateTopY - 0.002, L.nozzleZ);
    animGroup.add(pintGroup);

    const foamGeo = makeSmoothBlob(L.rPintTop - 0.004, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.64, scaleZ: 1.0, seed: 19
    });
    const foamMesh = markNamedPart(makeMesh('pint_foam_head', foamGeo, matFoam));
    foamMesh.position.set(primaryTapX, L.grateTopY + L.pintH * 0.84, L.nozzleZ);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rPintBot, 0],
      [L.rPintBot + 0.002, 0.018],
      [L.rPintTop, L.pintH * 0.70],
      [L.rPintTop + 0.003, L.pintH * 0.76],
      [L.rPintTop - 0.001, L.pintH],
      [L.rPintTop - 0.004, L.pintH],
      [L.rPintTop - 0.004, L.pintH * 0.74],
      [L.rPintBot - 0.004, 0.014],
      [0, 0.014]
    ], 18);
    const glassMesh = markNamedPart(makeMesh('pint_glass_shell', glassGeo, matGlass, false));
    glassMesh.position.set(primaryTapX, L.grateTopY - 0.002, L.nozzleZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    if (pourAmount > 0.15) {
      const streamGeo = makeTaperedTube([
        [primaryTapX, L.nozzleTipY + 0.008, L.nozzleZ],
        [primaryTapX, (L.nozzleTipY + L.grateTopY + L.pintH * 0.82) * 0.5, L.nozzleZ + 0.003],
        [primaryTapX, L.grateTopY + L.pintH * 0.80, L.nozzleZ]
      ], [0.0048, 0.0038, 0.0052], 8, 8);
      const streamMesh = makeMesh('beer_pour_stream', streamGeo, matBeer, false);
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('cup_slot', animGroup, [primaryTapX, L.grateTopY, L.nozzleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.tapNum >= 2) {
    addSocket('slot_1', animGroup, [tapXs[0], L.grateTopY, L.nozzleZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_2', animGroup, [tapXs[L.tapNum - 1], L.grateTopY, L.nozzleZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('top_stack', animGroup, [0, L.bridgeY + L.bridgeH * 0.5 + 0.014, L.colZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(trayMesh, { name: 'col_tap_base_tray', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(bridgeMesh, { name: 'col_tap_tower_head', type: 'box', parentNode: animGroup, layer: 'prop' });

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