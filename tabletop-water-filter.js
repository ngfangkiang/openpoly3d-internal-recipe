// Asset: tabletop_water_filter | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Countertop gravity & UV-C water filter dispenser with hinged refill lid, articulated spigot lever,
// visible ceramic filter cartridge inside borosilicate tank, and optional side pre-filter module.

export const meta = {
  id: 'tabletop_water_filter',
  name: 'Tabletop Water Filter',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'water_dispenser', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'water', 'filter', 'purifier', 'dispenser', 'appliance', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed drip tray grate under spigot for placing mugs, cups, or bottles',
    top_stack: 'Top center of closed refill lid for stacking small containers or camp accessories',
    slot_1: 'Interior filtration chamber core for water bubble or UV purification status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_cream',
      options: ['alpine_cream', 'slate_steel', 'forest_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasSidePreFilter: {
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
      label: 'Alpine Dual-Stage Filter',
      values: { colorway: 'alpine_cream', accentColor: '', tankHeight: 0.44, hasSidePreFilter: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Purifier',
      values: { colorway: 'slate_steel', accentColor: '', tankHeight: 0.34, hasSidePreFilter: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Base Dispenser',
      values: { colorway: 'forest_sage', accentColor: '', tankHeight: 0.56, hasSidePreFilter: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV-C Sterilizing Mode',
      values: { colorway: 'slate_steel', accentColor: '#00E5FF', tankHeight: 0.48, hasSidePreFilter: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sage Refill Open',
      values: { colorway: 'forest_sage', accentColor: '#FF9E2C', tankHeight: 0.42, hasSidePreFilter: false, openAmount: 0.6, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'insulated_camp_mug',
    'collapsible_water_jug',
    'camp_folding_table',
    'solar_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_cream', 'slate_steel', 'forest_sage'], 'alpine_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.34, 0.56, 0.44);
  const hasSidePreFilter = options.hasSidePreFilter !== undefined ? Boolean(options.hasSidePreFilter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasSidePreFilter, openAmount, nightMode, scale: scaleVal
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
    alpine_cream: { body: '#F2ECE1', trim: '#39404A', metal: '#B8C4D0', brass: '#D4A24C', water: '#4DC8E8', led: '#00E5FF' },
    slate_steel:  { body: '#4D5663', trim: '#282E36', metal: '#C6D0DA', brass: '#D4A24C', water: '#3FB8E6', led: '#00E5FF' },
    forest_sage:  { body: '#4F7762', trim: '#323A36', metal: '#BDC7CE', brass: '#D8A852', water: '#58D1DF', led: '#3FE8B5' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.026 * S;
  const baseW = 0.34 * S;
  const baseD = 0.42 * S;
  const baseH = 0.082 * S;
  const baseTopY = footH + baseH;

  const tankZ = -0.055 * S;
  const rTank = 0.145 * S;
  const rCollar = 0.156 * S;
  const lowerH = 0.225 * S;
  const lowerTopY = baseTopY + lowerH;

  const upperH = tankHeight * S;
  const upperTopY = lowerTopY + upperH;
  const rGlass = 0.136 * S;
  const rWater = 0.120 * S;
  const rFilter = 0.044 * S;
  const rRim = 0.150 * S;
  const rLid = 0.154 * S;

  const dripW = 0.23 * S;
  const dripD = 0.13 * S;
  const dripH = 0.032 * S;
  const dripZ = 0.132 * S;

  const spigotY = baseTopY + 0.158 * S;
  const spigotBaseZ = tankZ + rTank;
  const leverPivotY = spigotY + 0.032 * S;
  const leverPivotZ = spigotBaseZ + 0.046 * S;

  const lidHingeY = upperTopY + 0.012 * S;
  const lidHingeZ = tankZ - rRim + 0.008 * S;
  const lidCenterOffsetZ = rRim - 0.008 * S;
  const lidTopLocalY = 0.092 * S;

  const rPre = 0.044 * S;
  const preH = 0.23 * S;
  const preX = -(rTank + rPre + 0.026 * S);
  const preZ = tankZ - 0.015 * S;
  const preBaseY = baseTopY + 0.055 * S;

  const L = strictLayout({
    S, footH, baseW, baseD, baseH, baseTopY,
    tankZ, rTank, rCollar, lowerH, lowerTopY,
    upperH, upperTopY, rGlass, rWater, rFilter, rRim, rLid,
    dripW, dripD, dripH, dripZ,
    spigotY, spigotBaseZ, leverPivotY, leverPivotZ,
    lidHingeY, lidHingeZ, lidCenterOffsetZ, lidTopLocalY,
    rPre, preH, preX, preZ, preBaseY,
    hasSidePreFilter
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_filter_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_filter_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_filter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_filter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_filter_ceramic', 'stone_mineral', {
    color: '#EAE4D8', roughness: 0.88, metalness: 0.02
  });
  const matGlass = makeMat('mat_filter_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
  });
  const matWater = makeMat('mat_filter_water', 'primary_surface', {
    color: pal.water, roughness: 0.12, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matEmissive = makeMat('mat_filter_uv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_cream;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_filter_body) matByName.mat_filter_body.color.set(p.body);
    if (matByName.mat_filter_trim) matByName.mat_filter_trim.color.set(p.trim);
    if (matByName.mat_filter_metal) matByName.mat_filter_metal.color.set(p.metal);
    if (matByName.mat_filter_brass) matByName.mat_filter_brass.color.set(p.brass);
    if (matByName.mat_filter_water) {
      matByName.mat_filter_water.color.set(p.water);
      setDayEmissive(matByName.mat_filter_water, p.water, 0.04);
      setNightEmissive(matByName.mat_filter_water, eHex, 0.45);
    }
    if (matByName.mat_filter_uv_led) {
      matByName.mat_filter_uv_led.color.set(eHex);
      setDayEmissive(matByName.mat_filter_uv_led, eHex, 0.22);
      setNightEmissive(matByName.mat_filter_uv_led, eHex, 1.45);
    }
  });

  // 1. Plinth Base, Rubber Feet & Recessed Drip Tray
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, {
    segments: 2, smoothness: smooth, taper: 0.96, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('filter_plinth_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.024 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`filter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.38), 0, sz * (L.baseD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const dripTrayGeo = makeRecessedPanel(L.dripW, L.dripH, L.dripD, 0.016 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' });
  const dripTrayMesh = markNamedPart(makeMesh('filter_drip_tray', dripTrayGeo, matTrim));
  dripTrayMesh.position.set(0, L.baseTopY + L.dripH * 0.32, L.dripZ);
  animGroup.add(dripTrayMesh);
  dripTrayGeo.dispose();

  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dripW - 0.044 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 5; i++) {
    const gz = L.dripZ - 0.036 * S + i * 0.018 * S;
    const bar = makeMesh(`drip_grate_bar_${i + 1}`, grateBarGeo, matMetal);
    bar.position.set(0, L.baseTopY + L.dripH * 0.70, gz);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 2. Lower Filtered-Water Housing & Structural Collars
  const lowerGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 1.03, 0],
    [L.rTank * 1.04, 0.018 * S],
    [L.rTank * 0.99, 0.034 * S],
    [L.rTank, L.lowerH - 0.022 * S],
    [L.rTank * 0.96, L.lowerH],
    [0, L.lowerH]
  ], 28);
  const lowerTank = markNamedPart(makeMesh('filter_lower_housing', lowerGeo, matBody));
  lowerTank.position.set(0, L.baseTopY - 0.008 * S, L.tankZ);
  animGroup.add(lowerTank);
  lowerGeo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.97, 0],
    [L.rCollar, 0.012 * S],
    [L.rCollar, 0.034 * S],
    [L.rCollar * 0.95, 0.044 * S],
    [0, 0.044 * S]
  ], 28));
  const midCollar = markNamedPart(makeMesh('filter_mid_collar', midCollarGeo, matMetal));
  midCollar.position.set(0, L.lowerTopY - 0.022 * S, L.tankZ);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  // 3. Upper Borosilicate Tank, Filtered Water Volume, Ceramic Cartridge & UV-C Core
  const waterH = L.upperH * 0.72;
  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rWater, 0],
    [L.rWater, waterH - 0.008 * S],
    [L.rWater * 0.94, waterH],
    [0, waterH]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('filter_water_volume', waterGeo, matWater, false));
  waterMesh.position.set(0, L.lowerTopY + 0.016 * S, L.tankZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const cartH = L.upperH * 0.78;
  const cartGeo = makeLatheProfile([
    [0, 0],
    [L.rFilter * 0.85, 0],
    [L.rFilter, 0.016 * S],
    [L.rFilter * 0.95, cartH * 0.30],
    [L.rFilter * 1.03, cartH * 0.34],
    [L.rFilter * 0.95, cartH * 0.64],
    [L.rFilter * 1.03, cartH * 0.68],
    [L.rFilter * 0.96, cartH - 0.018 * S],
    [L.rFilter * 0.78, cartH],
    [0, cartH]
  ], 20);
  const cartMesh = markNamedPart(makeMesh('filter_ceramic_cartridge', cartGeo, matCeramic));
  cartMesh.position.set(0, L.lowerTopY + 0.020 * S, L.tankZ);
  animGroup.add(cartMesh);
  cartGeo.dispose();

  const cartCapGeo = makeLatheProfile([
    [0, 0], [L.rFilter * 1.06, 0], [L.rFilter * 1.06, 0.024 * S], [L.rFilter * 0.92, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const cartCap = makeMesh('filter_cartridge_cap', cartCapGeo, matTrim);
  cartCap.position.set(0, L.lowerTopY + 0.020 * S + cartH - 0.010 * S, L.tankZ);
  animGroup.add(cartCap);
  cartCapGeo.dispose();

  const cartNutGeo = makeLatheProfile([
    [0, 0], [L.rFilter * 1.18, 0], [L.rFilter * 1.18, 0.022 * S], [0, 0.022 * S]
  ], 6);
  const cartNut = makeMesh('filter_cartridge_nut', cartNutGeo, matBrass);
  cartNut.position.set(0, L.lowerTopY + 0.018 * S, L.tankZ);
  animGroup.add(cartNut);
  cartNutGeo.dispose();

  const uvRingGeo = new THREE.TorusGeometry(L.rFilter * 1.18, 0.0085 * S, 10, 24);
  const uvRing = markNamedPart(makeMesh('filter_uv_core_ring', uvRingGeo, matEmissive, false));
  uvRing.rotation.x = Math.PI / 2;
  uvRing.position.set(0, L.lowerTopY + 0.048 * S, L.tankZ);
  animGroup.add(uvRing);
  uvRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass, 0],
    [L.rGlass, L.upperH],
    [0, L.upperH]
  ], 28);
  const glassTank = markNamedPart(makeMesh('filter_glass_tank', glassGeo, matGlass, false));
  glassTank.position.set(0, L.lowerTopY + 0.010 * S, L.tankZ);
  animGroup.add(glassTank);
  glassGeo.dispose();

  const upperRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRim * 0.95, 0],
    [L.rRim, 0.010 * S],
    [L.rRim, 0.032 * S],
    [L.rRim * 0.94, 0.040 * S],
    [0, 0.040 * S]
  ], 28));
  const upperRim = markNamedPart(makeMesh('filter_upper_rim', upperRimGeo, matMetal));
  upperRim.position.set(0, L.upperTopY - 0.024 * S, L.tankZ);
  animGroup.add(upperRim);
  upperRimGeo.dispose();

  // 3 Protective Brushed-Metal Guard Ribs (Rear & Side-Rear, keeping +Z front view unobstructed)
  for (const [idx, deg] of [[-122, 1], [122, 2], [180, 3]].map(([d, i]) => [i, d])) {
    const rad = (deg * Math.PI) / 180;
    const rx = Math.sin(rad) * (L.rGlass + 0.011 * S);
    const rz = L.tankZ + Math.cos(rad) * (L.rGlass + 0.011 * S);
    makeStrutBetween(
      `tank_guard_rib_${idx}`,
      [rx, L.lowerTopY + 0.008 * S, rz],
      [rx, L.upperTopY - 0.008 * S, rz],
      0.009 * S,
      matMetal,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 4. Front Instrument Pod (Circular Purity Gauge Decal + UV Status LED)
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.094 * S, 0.046 * S, 0.012 * S, 2, 2.4));
  const podMesh = markNamedPart(makeMesh('filter_gauge_pod', podGeo, matBody));
  podMesh.position.set(0, L.lowerTopY + 0.004 * S, L.spigotBaseZ + 0.006 * S);
  animGroup.add(podMesh);
  podGeo.dispose();

  const rGauge = 0.030 * S;
  const bezelGeo = makeLatheProfile([
    [0, 0], [rGauge + 0.006 * S, 0], [rGauge + 0.006 * S, 0.014 * S], [rGauge, 0.018 * S], [0, 0.018 * S]
  ], 20);
  const gaugeBezel = markNamedPart(makeMesh('filter_gauge_bezel', bezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(0, L.lowerTopY + 0.014 * S, L.spigotBaseZ + 0.022 * S);
  animGroup.add(gaugeBezel);
  bezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_filter_purity_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#18222C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#38C8E8';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.80, Math.PI * 1.95);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.95, Math.PI * 2.20);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F5F7FA';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - rad * 0.48, cy - rad * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PURE', cx, cy + rad * 0.48, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10 });

  mountSurfaceDecal('filter_purity_dial_decal', gaugeBezel, matGaugeDecal, [rGauge * 1.76, rGauge * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const ledStripGeo = makeRoundedBox(0.058 * S, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('filter_status_led', ledStripGeo, matEmissive, false));
  ledStrip.position.set(0, L.lowerTopY - 0.028 * S, L.spigotBaseZ + 0.028 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 5. Front Spigot & Articulated Pour Lever (`lever_pivot`)
  const escGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.016 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 18);
  const spigotEsc = markNamedPart(makeMesh('spigot_escutcheon', escGeo, matMetal));
  spigotEsc.rotation.x = Math.PI / 2;
  spigotEsc.position.set(0, L.spigotY, L.spigotBaseZ - 0.010 * S);
  animGroup.add(spigotEsc);
  escGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [0, L.spigotY, L.spigotBaseZ - 0.008 * S],
    [0, L.spigotY, L.spigotBaseZ + 0.048 * S],
    [0, L.spigotY - 0.008 * S, L.dripZ - 0.012 * S],
    [0, L.spigotY - 0.036 * S, L.dripZ - 0.004 * S]
  ], [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], 18, 12);
  const spoutMesh = markNamedPart(makeMesh('spigot_spout', spoutGeo, matMetal));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const aeratorGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const aerator = makeMesh('spigot_aerator', aeratorGeo, matBrass);
  aerator.position.set(0, L.spigotY - 0.044 * S, L.dripZ - 0.004 * S);
  animGroup.add(aerator);
  aeratorGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'spigot_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 12] }
  }));
  const leverStemGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.009 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const leverStem = makeMesh('spigot_lever_stem', leverStemGeo, matBrass);
  leverStem.position.set(0, -0.024 * S, 0);
  leverPivot.add(leverStem);
  leverStemGeo.dispose();

  const leverPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.4));
  const leverPaddle = markNamedPart(makeMesh('spigot_lever_paddle', leverPaddleGeo, matTrim));
  leverPaddle.position.set(0, 0.008 * S, 0.022 * S);
  leverPivot.add(leverPaddle);
  leverPaddleGeo.dispose();

  // 6. Hinged Top Refill Lid (`lid_pivot` at upper-rear rim)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const hingeBase = makeMesh('lid_hinge_bracket', hingeBaseGeo, matMetal);
  hingeBase.position.set(0, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0.041 * S, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLid, 0],
    [L.rLid, 0.016 * S],
    [L.rLid * 0.92, 0.036 * S],
    [L.rLid * 0.62, 0.052 * S],
    [0, 0.056 * S]
  ], 28));
  const lidDome = markNamedPart(makeMesh('filter_top_lid', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, L.lidCenterOffsetZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rRim * 0.88, 0], [L.rRim * 0.88, 0.014 * S], [0, 0.014 * S]
  ], 22);
  const lidGasket = makeMesh('filter_lid_gasket', gasketGeo, matTrim);
  lidGasket.position.set(0, -0.012 * S, L.lidCenterOffsetZ);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  const lidKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.018 * S, 0.016 * S],
    [0.036 * S, 0.026 * S],
    [0.034 * S, 0.038 * S],
    [0, 0.042 * S]
  ], 18));
  const lidKnob = markNamedPart(makeMesh('filter_lid_knob', lidKnobGeo, matBrass));
  lidKnob.position.set(0, 0.050 * S, L.lidCenterOffsetZ);
  lidOffset.add(lidKnob);
  lidKnobGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const latchTab = makeMesh('filter_lid_latch_tab', latchTabGeo, matMetal);
  latchTab.position.set(0, -0.004 * S, L.lidCenterOffsetZ + L.rLid + 0.003 * S);
  lidOffset.add(latchTab);
  latchTabGeo.dispose();

  // 7. Back-3/4 Polish: Rear Service Plate, Drain Valve & Carry Bar
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.4));
  const rearPlate = makeMesh('filter_rear_service_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.baseTopY + 0.085 * S, L.tankZ - L.rTank - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const drainKnobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const drainKnob = makeMesh('filter_rear_drain_valve', drainKnobGeo, matBrass);
  drainKnob.rotation.x = -Math.PI / 2;
  drainKnob.position.set(0.026 * S, L.baseTopY + 0.085 * S, L.tankZ - L.rTank - 0.010 * S);
  animGroup.add(drainKnob);
  drainKnobGeo.dispose();

  const rearHandleGeo = makeTaperedTube([
    [-0.075 * S, L.baseTopY + 0.165 * S, L.tankZ - L.rTank + 0.012 * S],
    [-0.075 * S, L.baseTopY + 0.165 * S, L.tankZ - L.rTank - 0.042 * S],
    [0.075 * S, L.baseTopY + 0.165 * S, L.tankZ - L.rTank - 0.042 * S],
    [0.075 * S, L.baseTopY + 0.165 * S, L.tankZ - L.rTank + 0.012 * S]
  ], 0.010 * S, 18, 10);
  const rearHandle = makeMesh('filter_rear_carry_bar', rearHandleGeo, matMetal);
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  // 8. Optional Side Pre-Filter Module (`hasSidePreFilter` Structure Knob — Macro Asymmetry)
  if (hasSidePreFilter) {
    const preBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPre * 0.86, 0],
      [L.rPre, 0.014 * S],
      [L.rPre, L.preH - 0.016 * S],
      [L.rPre * 0.84, L.preH],
      [0, L.preH]
    ], 20));
    const preBody = markNamedPart(makeMesh('prefilter_canister', preBodyGeo, matMetal));
    preBody.position.set(L.preX, L.preBaseY, L.preZ);
    animGroup.add(preBody);
    preBodyGeo.dispose();

    const preCapGeo = makeLatheProfile([
      [0, 0], [L.rPre * 1.06, 0], [L.rPre * 1.06, 0.024 * S], [L.rPre * 0.72, 0.036 * S], [0, 0.036 * S]
    ], 18);
    const preCap = makeMesh('prefilter_top_cap', preCapGeo, matTrim);
    preCap.position.set(L.preX, L.preBaseY + L.preH - 0.008 * S, L.preZ);
    animGroup.add(preCap);
    preCapGeo.dispose();

    const purgeValveGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.016 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const purgeValve = makeMesh('prefilter_purge_valve', purgeValveGeo, matBrass);
    purgeValve.position.set(L.preX, L.preBaseY + L.preH + 0.024 * S, L.preZ);
    animGroup.add(purgeValve);
    purgeValveGeo.dispose();

    for (const [cIdx, cy] of [[1, L.preBaseY + 0.055 * S], [2, L.preBaseY + L.preH - 0.055 * S]]) {
      makeStrutBetween(
        `prefilter_clamp_${cIdx}`,
        [L.preX + L.rPre * 0.65, cy, L.preZ],
        [-L.rTank * 0.86, cy, L.preZ],
        0.013 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const upperHoseGeo = makeTaperedTube([
      [L.preX, L.preBaseY + L.preH + 0.014 * S, L.preZ],
      [L.preX - 0.014 * S, L.upperTopY - 0.030 * S, L.preZ - 0.018 * S],
      [-L.rRim * 1.08, L.upperTopY - 0.006 * S, L.tankZ - 0.022 * S],
      [-L.rRim * 0.85, L.upperTopY - 0.006 * S, L.tankZ - 0.022 * S]
    ], 0.009 * S, 18, 10);
    const upperHose = markNamedPart(makeMesh('prefilter_bypass_hose', upperHoseGeo, matTrim));
    animGroup.add(upperHose);
    upperHoseGeo.dispose();

    const lowerHoseGeo = makeTaperedTube([
      [L.preX, L.preBaseY + 0.014 * S, L.preZ],
      [L.preX + 0.012 * S, L.baseTopY + 0.018 * S, L.preZ],
      [-L.rTank * 0.88, L.baseTopY + 0.032 * S, L.preZ]
    ], 0.009 * S, 12, 10);
    const lowerHose = makeMesh('prefilter_feed_hose', lowerHoseGeo, matTrim);
    animGroup.add(lowerHose);
    lowerHoseGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.baseTopY + L.dripH * 0.82, L.dripZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopLocalY, L.lidCenterOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lowerTopY + L.upperH * 0.45, L.tankZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([baseMesh, dripTrayMesh], {
    name: 'col_filter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerTank, glassTank, upperRim], {
    name: 'col_filter_tower',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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