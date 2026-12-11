// Asset: office_coffee_brewer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Countertop office coffee brewer with hinged water-tank lid, sliding filter basket, glass carafe, and optional bean hopper.
export const meta = {
  id: 'office_coffee_brewer',
  name: 'Office Coffee Brewer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['appliance_brewer', 'openable_lid', 'sliding_basket', 'customizable_colorway'],
  sceneTags: ['office', 'coffee', 'brewer', 'appliance', 'pantry', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Warming plate center beneath brew spouts for carafe or coffee mug',
    interior_socket: 'Inside sliding filter basket for coffee grounds or brew pod',
    top_stack: 'Upper cup-warmer deck or hopper crown for stacked mugs or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_espresso',
      options: ['brushed_espresso', 'nordic_cream', 'midnight_barista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasBeanHopper: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Espresso Brewer',
      values: { colorway: 'brushed_espresso', accentColor: '', bodyWidth: 0.30, hasBeanHopper: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pantry Brewer',
      values: { colorway: 'nordic_cream', accentColor: '', bodyWidth: 0.24, hasBeanHopper: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Barista Station',
      values: { colorway: 'midnight_barista', accentColor: '', bodyWidth: 0.38, hasBeanHopper: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Shift Brew Mode',
      values: { colorway: 'midnight_barista', accentColor: '#FF9E2C', bodyWidth: 0.32, hasBeanHopper: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Nordic Cup-Warmer Edition',
      values: { colorway: 'nordic_cream', accentColor: '#00E5FF', bodyWidth: 0.34, hasBeanHopper: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_ceramic_mug_set',
    'office_water_dispenser',
    'pantry_snack_cabinet',
    'mini_office_fridge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_espresso', 'nordic_cream', 'midnight_barista'], 'brushed_espresso');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.38, 0.30);
  const hasBeanHopper = options.hasBeanHopper !== undefined ? Boolean(options.hasBeanHopper) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasBeanHopper, openAmount, nightMode, scale: S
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
    brushed_espresso: { body: '#3C424D', steel: '#C2CCD6', brass: '#D4A24C', wood: '#8A5A34', rubber: '#252930', glow: '#FF9E2C', uiBg: '#111922' },
    nordic_cream:     { body: '#EFE8DC', steel: '#B8C4D0', brass: '#C89B54', wood: '#A6784B', rubber: '#3A3E46', glow: '#00E5FF', uiBg: '#16222E' },
    midnight_barista: { body: '#242933', steel: '#8F9AA8', brass: '#E2A84B', wood: '#6A4224', rubber: '#181B20', glow: '#FF9E2C', uiBg: '#0E141C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_espresso;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const baseW = bodyWidth * S;
  const baseD = 0.34 * S;
  const footH = 0.016 * S;
  const plinthH = 0.052 * S;
  const plateTopY = footH + plinthH + 0.010 * S;
  const towerD = 0.145 * S;
  const towerH = 0.355 * S;
  const towerZ = -baseD * 0.5 + towerD * 0.5;
  const headH = 0.112 * S;
  const headD = 0.215 * S;
  const headY = footH + plinthH + towerH - headH * 0.5;
  const headZ = -baseD * 0.5 + towerD + headD * 0.5 - 0.018 * S;
  const headFrontZ = headZ + headD * 0.5;
  const topDeckY = footH + plinthH + towerH;
  const lidHingeZ = -baseD * 0.5 + 0.010 * S;
  const lidD = towerD - 0.016 * S;
  const basketW = baseW * 0.56;
  const basketH = 0.068 * S;
  const basketD = 0.125 * S;
  const basketY = headY - headH * 0.5 - basketH * 0.42;
  const basketFrontZ = headFrontZ - 0.014 * S;
  const basketStroke = 0.095 * S;
  const carafeZ = 0.072 * S;
  const rPlate = Math.min(baseW * 0.36, 0.102 * S);
  const rCarafe = rPlate * 0.88;
  const carafeH = 0.178 * S;
  const hopperZ = headZ + 0.016 * S;
  const hopperH = 0.118 * S;
  const rHopperTop = Math.min(baseW * 0.27, 0.082 * S);
  const rHopperBot = rHopperTop * 0.58;

  const L = strictLayout({
    S, smooth, baseW, baseD, footH, plinthH, plateTopY,
    towerD, towerH, towerZ, headH, headD, headY, headZ, headFrontZ,
    topDeckY, lidHingeZ, lidD, basketW, basketH, basketD, basketY,
    basketFrontZ, basketStroke, carafeZ, rPlate, rCarafe, carafeH,
    hopperZ, hopperH, rHopperTop, rHopperBot
  });

  const matBody = makeMat('mat_brewer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.34, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_brewer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brewer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_brewer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRubber = makeMat('mat_brewer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_brewer_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_brewer_water', 'secondary_trim', {
    color: '#5EBCE8', roughness: 0.14, metalness: 0.06
  });
  const matCoffee = makeMat('mat_brewer_coffee', 'secondary_trim', {
    color: '#2B170E', roughness: 0.16, metalness: 0.04
  });
  const matGlow = makeMat('mat_brewer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_brewer_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.uiBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4E64';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('93°C', 32, 92, w * 0.48);
    ctx2d.fillStyle = '#E6F0FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('BREW READY', 32, 152, w - 64);
    ctx2d.fillStyle = '#28384A';
    ctx2d.fillRect(32, 184, w - 64, 30);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(32, 184, (w - 64) * 0.78, 30);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#385870', dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_brewer_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#F6F3EB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A313C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2A313C';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.70), cy + Math.sin(a) * (r * 0.70));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A313C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.54, r * 0.9);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A313C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.05, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_espresso;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_brewer_body) matByName.mat_brewer_body.color.set(p.body);
    if (matByName.mat_brewer_steel) matByName.mat_brewer_steel.color.set(p.steel);
    if (matByName.mat_brewer_brass) matByName.mat_brewer_brass.color.set(p.brass);
    if (matByName.mat_brewer_wood) matByName.mat_brewer_wood.color.set(p.wood);
    if (matByName.mat_brewer_rubber) matByName.mat_brewer_rubber.color.set(p.rubber);
    if (matByName.mat_brewer_glow) {
      matByName.mat_brewer_glow.color.set(g);
      setDayEmissive(matByName.mat_brewer_glow, g, 0.22);
      setNightEmissive(matByName.mat_brewer_glow, g, 1.45);
    }
    if (matByName.mat_brewer_display) {
      setDayEmissive(matByName.mat_brewer_display, '#385870', 0.24);
      setNightEmissive(matByName.mat_brewer_display, g, 0.95);
    }
  });

  // 1. Base plinth, rubber feet, drip tray & heated warming plate
  const footGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, L.footH * 0.55], [0.018 * S, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`brewer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.016 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('brewer_base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const dripTrayGeo = makeRecessedPanel(L.baseW - 0.032 * S, 0.022 * S, L.baseD * 0.52, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('brewer_drip_tray', dripTrayGeo, matSteel));
  dripTray.position.set(0, L.footH + L.plinthH + 0.005 * S, L.carafeZ);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const plateRimGeo = makeLatheProfile([[0, 0], [L.rPlate + 0.006 * S, 0], [L.rPlate + 0.006 * S, 0.008 * S], [L.rPlate, 0.011 * S], [0, 0.011 * S]], 20);
  const plateRim = markNamedPart(makeMesh('brewer_warming_plate', plateRimGeo, matRubber));
  plateRim.position.set(0, L.footH + L.plinthH + 0.002 * S, L.carafeZ);
  animGroup.add(plateRim);
  plateRimGeo.dispose();

  const heatRing = makeMesh('brewer_heat_ring', new THREE.TorusGeometry(L.rPlate + 0.004 * S, 0.0035 * S, 8, 24), matGlow, false);
  heatRing.rotation.x = Math.PI / 2;
  heatRing.position.set(0, L.footH + L.plinthH + 0.008 * S, L.carafeZ);
  animGroup.add(heatRing);

  // 2. Rear tower, hollow water reservoir, side walnut inlays & water-level gauge
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.010 * S, L.towerH - 0.052 * S, L.towerD, 0.016 * S, 2, L.smooth, 0.97));
  const towerMesh = markNamedPart(makeMesh('brewer_rear_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.footH + L.plinthH + (L.towerH - 0.052 * S) * 0.5 - 0.006 * S, L.towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const tankCollarH = 0.064 * S;
  const tankGeo = makeRecessedPanel(L.baseW - 0.014 * S, tankCollarH, L.towerD - 0.006 * S, 0.018 * S, tankCollarH * 0.78, 0.006 * S, { upAxis: '+y' });
  const tankMesh = markNamedPart(makeMesh('brewer_water_tank', tankGeo, matSteel));
  tankMesh.position.set(0, L.topDeckY - tankCollarH * 0.5, L.towerZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterFillGeo = makeRoundedBox(L.baseW - 0.056 * S, 0.014 * S, L.towerD - 0.048 * S, 0.004 * S, 1, 2.4);
  const waterFill = makeMesh('brewer_tank_water', waterFillGeo, matWater, false);
  waterFill.position.set(0, L.topDeckY - tankCollarH * 0.52, L.towerZ);
  animGroup.add(waterFill);
  waterFillGeo.dispose();

  const inlayGeo = makeRoundedBox(0.012 * S, L.towerH * 0.68, L.towerD * 0.72, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const inlay = makeMesh(`brewer_side_inlay_${sgn > 0 ? 'l' : 'r'}`, inlayGeo, matWood);
    inlay.position.set(sgn * (L.baseW * 0.5 - 0.002 * S), L.footH + L.plinthH + L.towerH * 0.44, L.towerZ);
    animGroup.add(inlay);
  }
  inlayGeo.dispose();

  const sightGlassGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, L.towerH * 0.52], [0, L.towerH * 0.52]], 12);
  const sightGlass = markNamedPart(makeMesh('brewer_sight_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(L.baseW * 0.5 + 0.006 * S, L.footH + L.plinthH + 0.075 * S, L.towerZ + 0.018 * S);
  const sightCoreGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, L.towerH * 0.38], [0, L.towerH * 0.38]], 10);
  const sightCore = makeMesh('brewer_sight_water', sightCoreGeo, matWater, false);
  sightCore.position.set(L.baseW * 0.5 + 0.006 * S, L.footH + L.plinthH + 0.080 * S, L.towerZ + 0.018 * S);
  animGroup.add(sightGlass, sightCore);
  sightGlassGeo.dispose(); sightCoreGeo.dispose();

  // Rear service panel, louvers & power cord grommet (Back 3/4 polish)
  const rearPanelGeo = makeRecessedPanel(L.baseW * 0.74, L.towerH * 0.54, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S);
  const rearPanel = markNamedPart(makeMesh('brewer_rear_service_panel', rearPanelGeo, matSteel));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.footH + L.plinthH + L.towerH * 0.44, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.54, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`brewer_rear_louver_${i + 1}`, louverGeo, matRubber);
    lv.position.set(0, L.footH + L.plinthH + L.towerH * (0.34 + i * 0.075), -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const cordBootGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.022 * S], [0.007 * S, 0.036 * S], [0, 0.036 * S]], 10);
  const cordBoot = makeMesh('brewer_cord_grommet', cordBootGeo, matRubber);
  cordBoot.rotation.x = -Math.PI / 2;
  cordBoot.position.set(-L.baseW * 0.24, L.footH + L.plinthH * 0.65, -L.baseD * 0.5);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  // 3. Overhanging brew head, front control fascia, OLED display, gauge & rotary dial
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.008 * S, L.headH, L.headD, 0.016 * S, 2, L.smooth));
  const headMesh = markNamedPart(makeMesh('brewer_brew_head', headGeo, matBody));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.028 * S, L.headH - 0.020 * S, 0.014 * S, 0.008 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('brewer_front_fascia', fasciaGeo, matSteel));
  fasciaMesh.position.set(0, L.headY, L.headFrontZ + 0.004 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.baseW * 0.44, L.headH * 0.52, 0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S);
  const screenBezel = markNamedPart(makeMesh('brewer_oled_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(-L.baseW * 0.14, L.headY + 0.008 * S, L.headFrontZ + 0.012 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('brewer_oled_screen', screenBezel, matDisplay, [L.baseW * 0.37, L.headH * 0.39], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rDial = Math.min(L.baseW * 0.11, 0.032 * S);
  const dialBezelGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.88, 0.016 * S], [0, 0.016 * S]], 16);
  const dialBezel = markNamedPart(makeMesh('brewer_pressure_gauge', dialBezelGeo, matBrass));
  dialBezel.rotation.x = Math.PI / 2;
  dialBezel.position.set(L.baseW * 0.24, L.headY + 0.012 * S, L.headFrontZ + 0.008 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('brewer_gauge_face', dialBezel, matGauge, [rDial * 1.66, rDial * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rKnob = 0.016 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.016 * S], [rKnob * 0.82, 0.020 * S], [0, 0.020 * S]], 14);
  const strengthKnob = markNamedPart(makeMesh('brewer_strength_knob', knobGeo, matBrass));
  strengthKnob.rotation.x = Math.PI / 2;
  strengthKnob.position.set(L.baseW * 0.24, L.headY - 0.028 * S, L.headFrontZ + 0.008 * S);
  const knobHalo = makeMesh('brewer_knob_led', new THREE.TorusGeometry(rKnob + 0.003 * S, 0.0024 * S, 8, 16), matGlow, false);
  knobHalo.position.set(L.baseW * 0.24, L.headY - 0.028 * S, L.headFrontZ + 0.013 * S);
  animGroup.add(strengthKnob, knobHalo);
  knobGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const btn = makeMesh(`brewer_btn_${i + 1}`, btnGeo, i === 0 ? matGlow : matBrass, false);
    btn.position.set((-0.26 + i * 0.12) * L.baseW, L.headY - 0.029 * S, L.headFrontZ + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 4. Hinged Rear Water Tank Lid (lid_pivot at rear rim, opens -X cleanly away from front hopper)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topDeckY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.018 * S, 0.022 * S, L.lidD, 0.008 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('brewer_tank_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0.011 * S, L.lidD * 0.5);
  const lidTabGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const lidTab = makeMesh('brewer_lid_tab', lidTabGeo, matBrass);
  lidTab.position.set(0, 0.016 * S, L.lidD + 0.005 * S);
  lidOff.add(lidMesh, lidTab);
  lidGeo.dispose(); lidTabGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.032 * S], [0, 0.032 * S]], 10);
  for (const sgn of [-1, 1]) {
    const kn = makeMesh(`brewer_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    kn.rotation.z = Math.PI / 2;
    kn.position.set(sgn * (L.baseW * 0.28) + 0.016 * S, 0.004 * S, 0.002 * S);
    lidOff.add(kn);
  }
  knuckleGeo.dispose();

  // 5. Sliding Filter Basket Drawer (prismatic_slide along +Z)
  const basketPivot = markNamedPart(mountPivotAtLocal('drawer_basket_pivot', animGroup, [0, L.basketY, L.basketFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.basketStroke] },
    defaultOpenRatio: openAmount
  }));
  const basketOff = makeOffsetGroup(basketPivot, 'drawer_basket_offset', { pos: [0, 0, openAmount * L.basketStroke] });

  const basketGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.012 * S, L.basketH * 0.72, 0.005 * S, { upAxis: '+y' });
  const basketMesh = markNamedPart(makeMesh('brewer_filter_basket', basketGeo, matRubber));
  basketMesh.position.set(0, 0, -L.basketD * 0.5);
  const groundsGeo = makeRoundedBox(L.basketW - 0.030 * S, 0.014 * S, L.basketD - 0.030 * S, 0.004 * S, 1, 2.4);
  const groundsMesh = makeMesh('brewer_coffee_grounds', groundsGeo, matCoffee);
  groundsMesh.position.set(0, -L.basketH * 0.14, -L.basketD * 0.5);
  const basketPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basketW * 0.56, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const basketPull = makeMesh('brewer_basket_handle', basketPullGeo, matWood);
  basketPull.position.set(0, 0.004 * S, 0.010 * S);
  const spoutGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.011 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const sgn of [-1, 1]) {
    const sp = makeMesh(`brewer_spout_${sgn > 0 ? 'l' : 'r'}`, spoutGeo, matSteel);
    sp.position.set(sgn * 0.022 * S, -L.basketH * 0.5 - 0.018 * S, -L.basketD * 0.45);
    basketOff.add(sp);
  }
  basketOff.add(basketMesh, groundsMesh, basketPull);
  basketGeo.dispose(); groundsGeo.dispose(); basketPullGeo.dispose(); spoutGeo.dispose();

  // 6. Glass Thermal Carafe with Coffee Liquid & Sculpted Handle
  const carafeGeo = makeLatheProfile([
    [0, 0],
    [L.rCarafe * 0.86, 0],
    [L.rCarafe, L.carafeH * 0.24],
    [L.rCarafe * 0.94, L.carafeH * 0.62],
    [L.rCarafe * 0.72, L.carafeH * 0.82],
    [L.rCarafe * 0.78, L.carafeH],
    [0, L.carafeH]
  ], 20);
  const carafeMesh = markNamedPart(makeMesh('brewer_glass_carafe', carafeGeo, matGlass, false));
  carafeMesh.position.set(0, L.plateTopY, L.carafeZ);
  animGroup.add(carafeMesh);
  carafeGeo.dispose();

  const coffeeGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rCarafe * 0.79, 0.006 * S],
    [L.rCarafe * 0.91, L.carafeH * 0.24],
    [L.rCarafe * 0.86, L.carafeH * 0.54],
    [0, L.carafeH * 0.54]
  ], 18);
  const coffeeMesh = markNamedPart(makeMesh('brewer_coffee_liquid', coffeeGeo, matCoffee));
  coffeeMesh.position.set(0, L.plateTopY, L.carafeZ);
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.carafeH * 0.76],
    [L.rCarafe * 0.78, L.carafeH * 0.76],
    [L.rCarafe * 0.84, L.carafeH * 0.96],
    [L.rCarafe * 0.74, L.carafeH * 1.06],
    [0, L.carafeH * 1.06]
  ], 18);
  const carafeCap = markNamedPart(makeMesh('brewer_carafe_lid', collarGeo, matRubber));
  carafeCap.position.set(0, L.plateTopY, L.carafeZ);
  animGroup.add(carafeCap);
  collarGeo.dispose();

  const handlePts = [
    [0, L.plateTopY + L.carafeH * 0.84, L.carafeZ + L.rCarafe * 0.74],
    [0, L.plateTopY + L.carafeH * 0.80, L.carafeZ + L.rCarafe + 0.044 * S],
    [0, L.plateTopY + L.carafeH * 0.46, L.carafeZ + L.rCarafe + 0.048 * S],
    [0, L.plateTopY + L.carafeH * 0.20, L.carafeZ + L.rCarafe * 0.92]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 10, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
  const carafeHandle = markNamedPart(makeMesh('brewer_carafe_handle', handleGeo, matRubber));
  animGroup.add(carafeHandle);
  handleGeo.dispose();

  // 7. Structure Toggle: Top Smoked Bean Hopper vs. Cup-Warmer Guard Rail
  let topSocketY = L.topDeckY + 0.008 * S;
  if (hasBeanHopper) {
    const hopBaseGeo = makeLatheProfile([[0, 0], [L.rHopperBot + 0.008 * S, 0], [L.rHopperBot + 0.006 * S, 0.018 * S], [0, 0.018 * S]], 16);
    const hopBase = makeMesh('brewer_hopper_collar', hopBaseGeo, matSteel);
    hopBase.position.set(0, L.topDeckY - 0.004 * S, L.hopperZ);

    const hopGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rHopperBot, 0],
      [L.rHopperTop, L.hopperH],
      [0, L.hopperH]
    ], 18);
    const hopGlass = markNamedPart(makeMesh('brewer_bean_hopper', hopGlassGeo, matGlass, false));
    hopGlass.position.set(0, L.topDeckY + 0.010 * S, L.hopperZ);

    const beansGeo = makeSmoothBlob(L.rHopperTop * 0.74, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    });
    const beansMesh = markNamedPart(makeMesh('brewer_coffee_beans', beansGeo, matCoffee));
    beansMesh.position.set(0, L.topDeckY + 0.014 * S + L.hopperH * 0.42, L.hopperZ);

    const hopLidGeo = makeLatheProfile([
      [0, 0],
      [L.rHopperTop + 0.006 * S, 0],
      [L.rHopperTop + 0.004 * S, 0.014 * S],
      [L.rHopperTop * 0.84, 0.020 * S],
      [0, 0.020 * S]
    ], 18);
    const hopLid = markNamedPart(makeMesh('brewer_hopper_lid', hopLidGeo, matWood));
    hopLid.position.set(0, L.topDeckY + 0.010 * S + L.hopperH, L.hopperZ);

    const hopKnobGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.014 * S, 0.014 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]], 12);
    const hopKnob = makeMesh('brewer_hopper_knob', hopKnobGeo, matBrass);
    hopKnob.position.set(0, L.topDeckY + 0.028 * S + L.hopperH, L.hopperZ);

    animGroup.add(hopBase, hopGlass, beansMesh, hopLid, hopKnob);
    hopBaseGeo.dispose(); hopGlassGeo.dispose(); beansGeo.dispose(); hopLidGeo.dispose(); hopKnobGeo.dispose();
    topSocketY = L.topDeckY + 0.048 * S + L.hopperH;
  } else {
    const warmerPlateGeo = makeRoundedBox(L.baseW - 0.040 * S, 0.010 * S, L.headD * 0.72, 0.004 * S, 1, 2.5);
    const warmerPlate = markNamedPart(makeMesh('brewer_cup_warmer_deck', warmerPlateGeo, matSteel));
    warmerPlate.position.set(0, L.topDeckY + 0.004 * S, L.hopperZ);
    animGroup.add(warmerPlate);
    warmerPlateGeo.dispose();

    const railX = (L.baseW - 0.056 * S) * 0.5;
    const railZ0 = L.hopperZ - L.headD * 0.30;
    const railZ1 = L.hopperZ + L.headD * 0.30;
    const railY = L.topDeckY + 0.024 * S;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(`brewer_rail_post_${tag}_f`, [sgn * railX, L.topDeckY, railZ1], [sgn * railX, railY, railZ1], 0.004 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
      makeStrutBetween(`brewer_rail_post_${tag}_b`, [sgn * railX, L.topDeckY, railZ0], [sgn * railX, railY, railZ0], 0.004 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
      makeStrutBetween(`brewer_rail_bar_${tag}`, [sgn * railX, railY, railZ0], [sgn * railX, railY, railZ1], 0.004 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    }
    topSocketY = L.topDeckY + 0.009 * S;
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('cup_slot', animGroup, [0, L.plateTopY, L.carafeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', basketOff, [0, 0, -L.basketD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, L.hopperZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_office_coffee_brewer',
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