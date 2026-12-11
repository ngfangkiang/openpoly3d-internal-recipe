// Asset: commercial_wok_stove | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial restaurant wok stove with recessed water deck, cast-iron jet burner(s),
// articulated swing faucet, knee gas lever, sliding grease drip tray, and optional wok pan.

export const meta = {
  id: 'commercial_wok_stove',
  name: 'Commercial Wok Stove',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['kitchen', 'wok', 'stove', 'restaurant', 'commercial', 'appliance', 'stainless', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the stainless stove deck for utensils or prep vessels',
    slot_1: 'Primary cast-iron wok ring seat for wok pans, steamers, or flame VFX',
    interior_socket: 'Inside the sliding stainless grease drip tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_stainless',
      options: ['brushed_stainless', 'blackened_bistro', 'vintage_diner']
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.95,
      max: 1.55,
      step: 0.10
    },
    burnerCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasWokPan: {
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
      label: 'Classic Single Wok Range',
      values: { colorway: 'brushed_stainless', widthSpan: 1.20, burnerCount: 1, hasWokPan: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Burner',
      values: { colorway: 'brushed_stainless', widthSpan: 0.95, burnerCount: 1, hasWokPan: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Twin Bistro Wok Station',
      values: { colorway: 'blackened_bistro', widthSpan: 1.55, burnerCount: 2, hasWokPan: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Peak Service Jet Flame',
      values: { colorway: 'blackened_bistro', widthSpan: 1.35, burnerCount: 2, hasWokPan: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Dual Range',
      values: { colorway: 'vintage_diner', widthSpan: 1.45, burnerCount: 2, hasWokPan: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stainless_prep_table',
    'commercial_range_hood',
    'bamboo_steamer_stack',
    'kitchen_spice_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_stainless', 'blackened_bistro', 'vintage_diner'], 'brushed_stainless');
  const widthSpan = clamp(options.widthSpan, 0.95, 1.55, 1.20);
  const burnerCount = clampInt(options.burnerCount, 1, 2, 1);
  const hasWokPan = options.hasWokPan !== undefined ? Boolean(options.hasWokPan) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, widthSpan, burnerCount, hasWokPan, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_stainless: {
      steel: '#B8C4D0', trim: '#525964', iron: '#343A42', brass: '#D4A24C',
      wok: '#2B323C', wood: '#9C6B3F', grip: '#C93B4B', ceramic: '#FFF6E5', flame: '#00D4FF'
    },
    blackened_bistro: {
      steel: '#3E4550', trim: '#282D35', iron: '#23272E', brass: '#DE9B46',
      wok: '#242B34', wood: '#6E4726', grip: '#D6453A', ceramic: '#E8DAC2', flame: '#FF8A2B'
    },
    vintage_diner: {
      steel: '#5A8C8E', trim: '#B8C4D0', iron: '#353C45', brass: '#D9A74A',
      wok: '#2D343E', wood: '#A47144', grip: '#C93B4B', ceramic: '#FFF6E5', flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_stainless;

  const stoveW = widthSpan * S;
  const stoveD = 0.84 * S;
  const deckH = 0.80 * S;
  const bodyH = 0.24 * S;
  const legH = deckH - bodyH;
  const shelfY = 0.21 * S;
  const backH = 0.52 * S;
  const backD = 0.11 * S;
  const rWokRing = Math.min(0.215 * S, (stoveW - 0.22 * S) / (burnerCount * 2.28));
  const ringH = 0.085 * S;
  const rLeg = 0.028 * S;
  const trayW = Math.min(0.56 * S, stoveW * 0.56);
  const trayH = 0.068 * S;
  const trayD = 0.42 * S;
  const trayStroke = 0.24 * S;

  const L = strictLayout({
    S, stoveW, stoveD, deckH, bodyH, legH, shelfY, backH, backD,
    rWokRing, ringH, rLeg, trayW, trayH, trayD, trayStroke, burnerCount,
    smooth: roleProfile.smoothness || 2.45
  });

  const matSteel = makeMat('mat_stove_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_stove_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_cast_iron', 'stone_mineral', {
    color: pal.iron, roughness: 0.80, metalness: 0.24, hdrMetalness: 0.42,
    microKind: 'stone', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWok = makeMat('mat_wok_carbon', 'metal_hardware', {
    color: pal.wok, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_wood_handle', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matGrip = makeMat('mat_valve_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_condiment_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.12, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_stainless;
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.steel);
    if (matByName.mat_stove_trim) matByName.mat_stove_trim.color.set(p.trim);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
    if (matByName.mat_wok_carbon) matByName.mat_wok_carbon.color.set(p.wok);
    if (matByName.mat_wood_handle) matByName.mat_wood_handle.color.set(p.wood);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.grip);
    if (matByName.mat_condiment_ceramic) matByName.mat_condiment_ceramic.color.set(p.ceramic);
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_burner_flame, p.flame, 0.28);
      setNightEmissive(matByName.mat_burner_flame, p.flame, 1.60);
    }
  });

  // 1. Primary Chassis Deck & Water-Cooled Top Basin
  const chassisY = L.legH + L.bodyH * 0.5;
  const chassisGeo = makeRoundedBox(L.stoveW, L.bodyH, L.stoveD, 0.018 * S, 2, L.smooth);
  const chassisMesh = markNamedPart(makeMesh('stove_chassis_body', chassisGeo, matSteel));
  chassisMesh.position.set(0, chassisY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const basinH = 0.042 * S;
  const basinGeo = makeRecessedPanel(L.stoveW - 0.024 * S, basinH, L.stoveD - L.backD - 0.02 * S, 0.045 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('stove_water_deck', basinGeo, matSteel));
  basinMesh.position.set(0, L.deckH + basinH * 0.36, L.backD * 0.5);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Front drainage trough grate slats
  const drainZ = L.stoveD * 0.5 - 0.075 * S;
  const drainFrameGeo = makeRoundedBox(L.stoveW - 0.14 * S, 0.014 * S, 0.064 * S, 0.004 * S, 1, 2.6);
  const drainFrame = makeMesh('stove_drain_trough', drainFrameGeo, matTrim);
  drainFrame.position.set(0, L.deckH + 0.008 * S, drainZ);
  animGroup.add(drainFrame);
  drainFrameGeo.dispose();

  const slatCount = Math.max(6, Math.round(L.stoveW / (0.11 * S)));
  const slatGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.052 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? (i / (slatCount - 1)) - 0.5 : 0;
    const slat = makeMesh(`stove_drain_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(t * (L.stoveW - 0.20 * S), L.deckH + 0.016 * S, drainZ);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 2. Heavy-Duty Tubular Legs, Adjustable Feet, Under-Shelf & Cross-Braces
  const legGeo = makeLatheProfile([
    [0, 0], [L.rLeg * 1.18, 0], [L.rLeg * 1.24, 0.018 * S], [L.rLeg * 0.92, 0.042 * S],
    [L.rLeg, 0.065 * S], [L.rLeg, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
  ], 12);
  const footPadGeo = makeLatheProfile([
    [0, 0], [L.rLeg * 1.32, 0], [L.rLeg * 1.26, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const legOffX = L.stoveW * 0.5 - 0.085 * S;
  const legOffZ = L.stoveD * 0.5 - 0.085 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legOffX;
      const lz = sz * legOffZ;
      const leg = markNamedPart(makeMesh(`stove_leg_${tag}`, legGeo, matSteel));
      leg.position.set(lx, 0, lz);
      const pad = makeMesh(`stove_foot_pad_${tag}`, footPadGeo, matGrip);
      pad.position.set(lx, 0, lz);
      animGroup.add(leg, pad);
    }
    makeStrutBetween(
      `stove_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * legOffX, L.shelfY, -legOffZ],
      [sx * legOffX, L.shelfY, legOffZ],
      0.015 * S, matTrim, { parent: animGroup, embed: 0.018 * S }
    );
  }
  makeStrutBetween(
    'stove_rear_brace',
    [-legOffX, L.shelfY, -legOffZ],
    [legOffX, L.shelfY, -legOffZ],
    0.015 * S, matTrim, { parent: animGroup, embed: 0.018 * S }
  );
  legGeo.dispose();
  footPadGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW - 0.14 * S, 0.030 * S, L.stoveD - 0.16 * S, 0.009 * S, 2, 2.5));
  const shelfMesh = markNamedPart(makeMesh('stove_under_shelf', shelfGeo, matSteel));
  shelfMesh.position.set(0, L.shelfY + 0.016 * S, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // 3. High Commercial Backsplash, Rear Service Louvers & Gas Manifold (-Z Detail)
  const backZ = -L.stoveD * 0.5 + L.backD * 0.5;
  const backGeo = makeRoundedBox(L.stoveW, L.backH, L.backD, 0.016 * S, 2, L.smooth);
  const backMesh = markNamedPart(makeMesh('stove_backsplash', backGeo, matSteel));
  backMesh.position.set(0, L.deckH + L.backH * 0.5 - 0.012 * S, backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW + 0.014 * S, 0.028 * S, L.backD + 0.024 * S, 0.008 * S, 2, 2.5));
  const capMesh = makeMesh('stove_backsplash_cap', capGeo, matTrim);
  capMesh.position.set(0, L.deckH + L.backH - 0.004 * S, backZ + 0.004 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.stoveW * 0.68, L.backH * 0.56, 0.028 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('stove_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.deckH + L.backH * 0.44, -L.stoveD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Rear gas manifold pipe & brass shutoff valve for rich BACK 3/4 view
  const rearPipeZ = -L.stoveD * 0.5 - 0.032 * S;
  const rearPipeY = L.legH + 0.08 * S;
  makeStrutBetween('stove_rear_gas_manifold', [-L.stoveW * 0.34, rearPipeY, rearPipeZ], [L.stoveW * 0.34, rearPipeY, rearPipeZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('stove_rear_gas_riser_l', [-L.stoveW * 0.24, rearPipeY, rearPipeZ], [-L.stoveW * 0.24, rearPipeY + 0.02 * S, -L.stoveD * 0.5 + 0.02 * S], 0.016 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('stove_rear_gas_riser_r', [L.stoveW * 0.24, rearPipeY, rearPipeZ], [L.stoveW * 0.24, rearPipeY + 0.02 * S, -L.stoveD * 0.5 + 0.02 * S], 0.016 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

  const shutoffGeo = makeRoundedBox(0.062 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const shutoffHandle = makeMesh('stove_rear_shutoff_valve', shutoffGeo, matGrip);
  shutoffHandle.position.set(L.stoveW * 0.34, rearPipeY + 0.028 * S, rearPipeZ - 0.012 * S);
  shutoffHandle.rotation.z = 0.22;
  animGroup.add(shutoffHandle);
  shutoffGeo.dispose();

  // 4. Front Control Bezel, Rating Plate Decal, Pilot LED & Rotary Knobs
  const bezelH = 0.115 * S;
  const bezelZ = L.stoveD * 0.5 + 0.008 * S;
  const bezelY = L.deckH - 0.082 * S;
  const bezelGeo = makeRecessedPanel(L.stoveW - 0.12 * S, bezelH, 0.032 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('stove_front_control_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, bezelY, bezelZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_stove_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('JET WOK 120K BTU', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PILOT  |  MAIN GAS  |  WATER', w * 0.5, 86, w - 32);
    ctx2d.fillStyle = '#00D4FF';
    ctx2d.fillRect(28, 100, w - 56, 8);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.20, transparent: false });
  mountSurfaceDecal('stove_rating_plate', bezelMesh, matBadgeDecal, [0.24 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pilotLed = makeMesh('stove_pilot_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matFlame, false);
  pilotLed.position.set(0.155 * S, bezelY + 0.022 * S, bezelZ + 0.018 * S);
  animGroup.add(pilotLed);

  // 5. Sliding Stainless Grease Drip Tray (prismatic_slide)
  const trayY = L.legH + 0.052 * S;
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, trayY, L.stoveD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'drawer_drip_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('stove_drip_tray_box', trayBoxGeo, matSteel));
  trayBox.position.set(0, 0, -L.trayD * 0.5 + 0.012 * S);
  const trayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.018 * S, L.trayH + 0.012 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const trayFront = makeMesh('stove_drip_tray_front', trayFrontGeo, matSteel);
  trayFront.position.set(0, 0, 0.012 * S);
  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const trayPull = makeMesh('stove_drip_tray_pull', trayPullGeo, matBrass);
  trayPull.position.set(0, 0, 0.032 * S);
  trayOff.add(trayBox, trayFront, trayPull);
  trayBoxGeo.dispose(); trayFrontGeo.dispose(); trayPullGeo.dispose();

  // 6. Cast-Iron Wok Burner Chambers, Flue Risers, Knee Gas Levers & Swing Faucets
  const burnerXs = L.burnerCount === 2 ? [-L.stoveW * 0.245, L.stoveW * 0.245] : [0];
  const burnerZ = 0.02 * S;
  const ringTopY = L.deckH + 0.018 * S + L.ringH;

  // Double-walled watertight cast-iron wok ring lathe
  const rOut = L.rWokRing;
  const rIn = L.rWokRing * 0.76;
  const ringGeo = makeLatheProfile([
    [rIn * 0.92, 0], [rOut * 1.04, 0], [rOut, L.ringH * 0.45],
    [rOut * 0.90, L.ringH], [rIn * 1.04, L.ringH], [rIn * 0.92, L.ringH * 0.25], [rIn * 0.92, 0]
  ], 20);
  const burnerCoreGeo = makeLatheProfile([
    [0, 0], [rIn * 0.64, 0], [rIn * 0.68, 0.028 * S], [rIn * 0.48, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const jetNozzleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.009 * S, 0.020 * S], [0, 0.020 * S]
  ], 8);
  const flameRingGeo = new THREE.TorusGeometry(rIn * 0.42, 0.016 * S, 8, 16);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.024 * S], [0.020 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.085 * S, 0.012 * S, 2, 2.5));

  for (const [bIdx, bx] of burnerXs.entries()) {
    const bTag = L.burnerCount === 2 ? (bIdx === 0 ? 'l' : 'r') : 'main';

    const ringMesh = markNamedPart(makeMesh(`wok_ring_${bTag}`, ringGeo, matIron));
    ringMesh.position.set(bx, L.deckH + 0.014 * S, burnerZ);
    animGroup.add(ringMesh);

    const coreMesh = makeMesh(`wok_burner_core_${bTag}`, burnerCoreGeo, matIron);
    coreMesh.position.set(bx, L.deckH + 0.012 * S, burnerZ);
    animGroup.add(coreMesh);

    for (let j = 0; j < 6; j++) {
      const ang = (j / 6) * Math.PI * 2;
      const nozzle = makeMesh(`wok_jet_nozzle_${bTag}_${j + 1}`, jetNozzleGeo, matBrass);
      nozzle.position.set(bx + Math.cos(ang) * rIn * 0.44, L.deckH + 0.038 * S, burnerZ + Math.sin(ang) * rIn * 0.44);
      animGroup.add(nozzle);
    }

    const flame = makeMesh(`wok_jet_flame_${bTag}`, flameRingGeo, matFlame, false);
    flame.rotation.x = Math.PI * 0.5;
    flame.position.set(bx, L.deckH + 0.060 * S, burnerZ);
    animGroup.add(flame);

    // Rear exhaust flue vent behind burner
    const flue = markNamedPart(makeMesh(`stove_flue_${bTag}`, flueGeo, matTrim));
    flue.position.set(bx, L.deckH + 0.085 * S, backZ + L.backD * 0.5 + 0.028 * S);
    animGroup.add(flue);

    // Rotary gas knob on front bezel
    const knobX = L.burnerCount === 2 ? bx + (bIdx === 0 ? -0.16 * S : 0.16 * S) : -0.26 * S;
    const knob = makeMesh(`stove_gas_knob_${bTag}`, knobGeo, matGrip);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(knobX, bezelY, bezelZ + 0.010 * S);
    animGroup.add(knob);

    // Articulated Swing Water Faucet on Backsplash (primary burner uses lever_pivot / faucet_pivot)
    const faucetName = bIdx === 0 ? 'faucet_pivot' : `faucet_${bTag}_pivot`;
    const faucetPivot = markNamedPart(mountPivotAtLocal(faucetName, animGroup, [bx, L.deckH + L.backH * 0.64, backZ + L.backD * 0.5], {
      role: 'faucet_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-55, 55] },
      defaultOpenRatio: openAmount
    }));
    const faucetOff = makeOffsetGroup(faucetPivot, `${faucetName}_offset`, {
      rot: [0, (bIdx === 0 ? 1 : -1) * (openAmount * 0.55 - 0.18), 0]
    });
    const spoutGeo = makeTaperedTube([
      [0, 0, 0], [0, 0.07 * S, 0.04 * S], [0, 0.13 * S, 0.13 * S],
      [0, 0.10 * S, 0.24 * S], [0, 0.01 * S, 0.28 * S]
    ], [0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 10);
    const spoutMesh = makeMesh(`stove_faucet_spout_${bTag}`, spoutGeo, matBrass);
    const faucetBase = makeMesh(`stove_faucet_collar_${bTag}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.036 * S, 0.010 * S, 1, 2.5), matSteel);
    faucetBase.position.set(0, 0, 0.008 * S);
    faucetOff.add(spoutMesh, faucetBase);
    spoutGeo.dispose();

    // Articulated Knee-Operated Gas Lever (signature commercial wok stove control!)
    const leverName = bIdx === 0 ? 'lever_pivot' : `lever_${bTag}_pivot`;
    const leverX = L.burnerCount === 2 ? bx + (bIdx === 0 ? 0.06 * S : -0.06 * S) : 0.26 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal(leverName, animGroup, [leverX, bezelY - 0.042 * S, bezelZ + 0.012 * S], {
      role: 'knee_gas_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-35, 35] },
      defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, `${leverName}_offset`, {
      rot: [0, openAmount * 0.45, 0]
    });
    const leverStemGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.11 * S, 0.005 * S, 1, 2.6);
    const leverStem = makeMesh(`stove_knee_stem_${bTag}`, leverStemGeo, matBrass);
    leverStem.position.set(0, 0, 0.052 * S);
    const leverPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const leverPaddle = makeMesh(`stove_knee_paddle_${bTag}`, leverPaddleGeo, matGrip);
    leverPaddle.position.set(0, 0, 0.105 * S);
    leverOff.add(leverStem, leverPaddle);
    leverStemGeo.dispose(); leverPaddleGeo.dispose();
  }
  ringGeo.dispose(); burnerCoreGeo.dispose(); jetNozzleGeo.dispose();
  flameRingGeo.dispose(); knobGeo.dispose(); flueGeo.dispose();

  // 7. Optional Seasoned Carbon-Steel Wok Pan, Ladle, Oil Cruet & Under-Shelf Prep Bowls
  if (hasWokPan) {
    const primaryBx = burnerXs[0];
    const rWok = L.rWokRing * 1.18;
    const wokH = 0.125 * S;
    const wokGeo = makeLatheProfile([
      [0, 0], [rWok * 0.44, 0.010 * S], [rWok * 0.80, wokH * 0.45],
      [rWok, wokH], [rWok * 0.96, wokH + 0.008 * S],
      [rWok * 0.75, wokH * 0.46], [rWok * 0.40, 0.022 * S], [0, 0.014 * S]
    ], 22);
    const wokMesh = markNamedPart(makeMesh('wok_pan_body', wokGeo, matWok));
    wokMesh.position.set(primaryBx, ringTopY - 0.048 * S, burnerZ);
    animGroup.add(wokMesh);
    wokGeo.dispose();

    // Long riveted wooden wok handle (asymmetric angle for hero silhouette)
    const handleAng = -0.34;
    const handleGroup = new THREE.Group();
    handleGroup.name = 'wok_handle_group';
    handleGroup.position.set(primaryBx, ringTopY + 0.068 * S, burnerZ);
    handleGroup.rotation.y = handleAng;
    const tangGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.075 * S, 0.004 * S, 1, 2.6);
    const tang = makeMesh('wok_handle_tang', tangGeo, matSteel);
    tang.position.set(0, 0.008 * S, rWok + 0.024 * S);
    const woodHandleGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.018 * S, 0.09 * S], [0.021 * S, 0.21 * S], [0.014 * S, 0.23 * S], [0, 0.23 * S]
    ], 12);
    const woodHandle = markNamedPart(makeMesh('wok_handle_wood', woodHandleGeo, matWood));
    woodHandle.rotation.x = Math.PI * 0.5 - 0.18;
    woodHandle.position.set(0, 0.012 * S, rWok + 0.050 * S);
    const helperEar = makeMesh('wok_helper_ear', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 12, Math.PI), matSteel);
    helperEar.rotation.x = Math.PI * 0.5;
    helperEar.rotation.z = Math.PI;
    helperEar.position.set(0, 0.002 * S, -rWok + 0.006 * S);
    handleGroup.add(tang, woodHandle, helperEar);
    animGroup.add(handleGroup);
    tangGeo.dispose(); woodHandleGeo.dispose();

    // Side condiment cruet & stainless ladle cup (asymmetric focal accent)
    const sideX = L.stoveW * 0.5 - 0.105 * S;
    const cruetGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.08 * S], [0.020 * S, 0.12 * S],
      [0.015 * S, 0.155 * S], [0.022 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const cruet = markNamedPart(makeMesh('stove_oil_cruet', cruetGeo, matCeramic));
    cruet.position.set(sideX, L.deckH + 0.016 * S, -0.14 * S);
    cruet.rotation.y = (rand() - 0.5) * 0.2;
    animGroup.add(cruet);
    cruetGeo.dispose();

    // Stacked stainless prep bowls on lower under-shelf
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.082 * S, 0], [0.125 * S, 0.082 * S], [0.118 * S, 0.086 * S],
      [0.076 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const bowl1 = markNamedPart(makeMesh('shelf_prep_bowl_1', bowlGeo, matSteel));
    bowl1.position.set(-L.stoveW * 0.24, L.shelfY + 0.030 * S, 0.04 * S);
    const bowl2 = makeMesh('shelf_prep_bowl_2', bowlGeo, matSteel);
    bowl2.position.set(-L.stoveW * 0.24 + (rand() - 0.5) * 0.012 * S, L.shelfY + 0.056 * S, 0.04 * S);
    bowl2.rotation.z = 0.04;
    animGroup.add(bowl1, bowl2);
    bowlGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [burnerXs[0], ringTopY, burnerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', trayOff, [0, -0.01 * S, -L.trayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([chassisMesh, basinMesh, shelfMesh], {
    name: 'col_stove_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(backMesh, {
    name: 'col_stove_backsplash',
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