// Asset: space_base_battery_bank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Modular Space Base Battery Bank with racked fusion cells, telemetry console, cryo-impeller & optional top cooling turbine.
export const meta = {
  id: 'space_base_battery_bank',
  name: 'Space Base Battery Bank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'power_source', 'customizable_colorway'],
  sceneTags: ['space', 'sci-fi', 'battery', 'power', 'generator', 'colony', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left-side high-voltage power bus flange for modular cable or conduit hookup',
    port_b: 'Right-side cryo-coolant manifold flange for base thermal loop piping',
    top_stack: 'Upper service deck anchor for status beacons or small telemetry relays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'titanium_colony', 'mars_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasCoolingTurbine: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital 4-Cell Bank',
      values: { colorway: 'orbital_white', accentColor: '', cellCount: 4, hasCoolingTurbine: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Cell Aux Pack',
      values: { colorway: 'titanium_colony', accentColor: '', cellCount: 2, hasCoolingTurbine: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Mars 6-Cell Heavy Array',
      values: { colorway: 'mars_industrial', accentColor: '', cellCount: 6, hasCoolingTurbine: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Active Charge Bank',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', cellCount: 4, hasCoolingTurbine: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low-Profile 5-Cell Rack',
      values: { colorway: 'titanium_colony', accentColor: '#FF9E2C', cellCount: 5, hasCoolingTurbine: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'space_base_solar_array',
    'orbital_coolant_manifold',
    'lunar_habitat_airlock',
    'space_cargo_rover'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'titanium_colony', 'mars_industrial'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellCount = clampInt(options.cellCount, 2, 6, 4);
  const hasCoolingTurbine = options.hasCoolingTurbine !== undefined ? Boolean(options.hasCoolingTurbine) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, cellCount, hasCoolingTurbine, nightMode, scale: S });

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
    orbital_white:   { body: '#E2E8F0', frame: '#363E4A', trim: '#D4A24C', base: '#242933', cell: '#526072', glow: '#00E5FF' },
    titanium_colony: { body: '#8D9AA8', frame: '#2D333E', trim: '#E0A944', base: '#1E232B', cell: '#45515E', glow: '#3FB950' },
    mars_industrial: { body: '#C66A3E', frame: '#36383E', trim: '#D9B15A', base: '#272423', cell: '#574B44', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cellPitch = 0.29 * S;
  const rackInnerW = cellCount * cellPitch + 0.14 * S;
  const consoleW = 0.44 * S;
  const pumpW = 0.34 * S;
  const baseW = rackInnerW + consoleW + pumpW + 0.16 * S;
  const baseH = 0.15 * S;
  const baseD = 0.94 * S;
  const footH = 0.04 * S;
  const deckY = footH + baseH;
  const rackH = 1.04 * S;
  const rackD = 0.62 * S;
  const roofY = deckY + rackH;
  const rackCenterX = (consoleW - pumpW) * 0.5;
  const consoleX = -baseW * 0.5 + consoleW * 0.5 + 0.06 * S;
  const pumpX = baseW * 0.5 - pumpW * 0.5 - 0.06 * S;
  const rCell = 0.105 * S;
  const cellH = 0.78 * S;
  const rGear = 0.15 * S;
  const rTurbine = 0.24 * S;
  const rGauge = 0.095 * S;
  const portY = deckY + 0.42 * S;
  const L = strictLayout({
    S, cellCount, hasCoolingTurbine, cellPitch, rackInnerW, consoleW, pumpW,
    baseW, baseH, baseD, footH, deckY, rackH, rackD, roofY,
    rackCenterX, consoleX, pumpX, rCell, cellH, rGear, rTurbine, rGauge, portY
  });

  const matBase = makeMat('mat_bank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matBody = makeMat('mat_bank_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_bank_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'carbon_weave'
  });
  const matCell = makeMat('mat_bank_cell', 'secondary_trim', {
    color: pal.cell, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.82
  });
  const matMetal = makeMat('mat_bank_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotorX = makeMat('mat_bank_rotor_x', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matRotorY = makeMat('mat_bank_rotor_y', 'metal_hardware', {
    color: pal.body, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_bank_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_bank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bank_base) matByName.mat_bank_base.color.set(p.base);
    if (matByName.mat_bank_body) matByName.mat_bank_body.color.set(p.body);
    if (matByName.mat_bank_frame) matByName.mat_bank_frame.color.set(p.frame);
    if (matByName.mat_bank_cell) matByName.mat_bank_cell.color.set(p.cell);
    if (matByName.mat_bank_metal) matByName.mat_bank_metal.color.set(p.trim);
    if (matByName.mat_bank_rotor_x) matByName.mat_bank_rotor_x.color.set(p.trim);
    if (matByName.mat_bank_rotor_y) matByName.mat_bank_rotor_y.color.set(p.body);
    if (matByName.mat_bank_glow) {
      matByName.mat_bank_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bank_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_bank_glow, gHex, 1.48);
    }
  });

  // 1. Heavy Rubberized Base Plinth & Leveling Anchor Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, roleProfile.smoothness || 2.45));
  const plinthMesh = markNamedPart(makeMesh('bank_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH + 0.015 * S, 0.16 * S, 0.014 * S, 1, 2.6));
  const boltGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.12 * S);
      const fz = sz * (L.baseD * 0.5 - 0.12 * S);
      const foot = makeMesh(`bank_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(fx, (L.footH + 0.015 * S) * 0.5, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`bank_anchor_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(fx, L.deckY + 0.010 * S, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Central Battery Rack Spine & Recessed Cell Bay
  const spineGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.rackInnerW, L.rackH, L.rackD, 0.068 * S, L.rackD * 0.58, 0.018 * S, { upAxis: '+z' }));
  const spineMesh = markNamedPart(makeMesh('bank_rack_spine', spineGeo, matBody));
  spineMesh.position.set(L.rackCenterX, L.deckY + L.rackH * 0.5 - 0.012 * S, -0.04 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackInnerW + 0.05 * S, 0.064 * S, L.rackD + 0.06 * S, 0.016 * S, 2, 2.5));
  const capPlate = markNamedPart(makeMesh('bank_roof_deck', capPlateGeo, matFrame));
  capPlate.position.set(L.rackCenterX, L.roofY + 0.014 * S, -0.04 * S);
  animGroup.add(capPlate);
  capPlateGeo.dispose();

  // 3. Modular Cylindrical Fusion Battery Cells + Overhead Gold Busbar
  const cellGeo = makeLatheProfile([
    [0, 0], [L.rCell * 0.88, 0], [L.rCell, 0.03 * S],
    [L.rCell, L.cellH * 0.28], [L.rCell * 0.93, L.cellH * 0.30], [L.rCell * 0.93, L.cellH * 0.35],
    [L.rCell, L.cellH * 0.37], [L.rCell, L.cellH * 0.63], [L.rCell * 0.93, L.cellH * 0.65],
    [L.rCell * 0.93, L.cellH * 0.70], [L.rCell, L.cellH * 0.72], [L.rCell, L.cellH - 0.04 * S],
    [L.rCell * 0.84, L.cellH], [0, L.cellH]
  ], 18);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCell * 1.09, 0], [L.rCell * 1.09, 0.052 * S], [L.rCell * 0.98, 0.068 * S], [0, 0.068 * S]
  ], 16);
  const termGeo = makeLatheProfile([
    [0, 0], [L.rCell * 0.44, 0], [L.rCell * 0.44, 0.075 * S], [L.rCell * 0.34, 0.095 * S], [0, 0.095 * S]
  ], 12);
  const chargeBarGeo = makeRoundedBox(0.036 * S, L.cellH * 0.52, 0.022 * S, 0.006 * S, 1, 2.5);

  const cellStartX = L.rackCenterX - ((L.cellCount - 1) * L.cellPitch) * 0.5;
  const cellBaseY = L.deckY + 0.055 * S;
  const cellZ = 0.09 * S;

  for (let i = 0; i < L.cellCount; i++) {
    const cx = cellStartX + i * L.cellPitch;
    const cellMesh = makeMesh(`bank_battery_cell_${i + 1}`, cellGeo, matCell);
    cellMesh.position.set(cx, cellBaseY, cellZ);
    animGroup.add(cellMesh);

    const collar = makeMesh(`bank_cell_collar_${i + 1}`, collarGeo, matFrame);
    collar.position.set(cx, cellBaseY - 0.010 * S, cellZ);
    animGroup.add(collar);

    const terminal = makeMesh(`bank_cell_terminal_${i + 1}`, termGeo, matMetal);
    terminal.position.set(cx, cellBaseY + L.cellH - 0.012 * S, cellZ);
    animGroup.add(terminal);

    const chargeBar = makeMesh(`bank_cell_charge_bar_${i + 1}`, chargeBarGeo, matGlow, false);
    chargeBar.position.set(cx, cellBaseY + L.cellH * 0.50, cellZ + L.rCell + 0.002 * S);
    animGroup.add(chargeBar);
  }
  cellGeo.dispose();
  collarGeo.dispose();
  termGeo.dispose();
  chargeBarGeo.dispose();

  const busbarW = (L.cellCount - 1) * L.cellPitch + 0.18 * S;
  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(busbarW, 0.044 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  const busbar = markNamedPart(makeMesh('bank_top_busbar', busbarGeo, matMetal));
  busbar.position.set(L.rackCenterX, cellBaseY + L.cellH + 0.068 * S, cellZ);
  animGroup.add(busbar);
  busbarGeo.dispose();

  // Front safety retention bar across lower battery cells
  const guardRailGeo = makeTaperedTube([
    [cellStartX - 0.14 * S, cellBaseY + 0.16 * S, cellZ + 0.02 * S],
    [cellStartX - 0.14 * S, cellBaseY + 0.16 * S, cellZ + L.rCell + 0.07 * S],
    [cellStartX + (L.cellCount - 1) * L.cellPitch + 0.14 * S, cellBaseY + 0.16 * S, cellZ + L.rCell + 0.07 * S],
    [cellStartX + (L.cellCount - 1) * L.cellPitch + 0.14 * S, cellBaseY + 0.16 * S, cellZ + 0.02 * S]
  ], 0.018 * S, 18, 10);
  animGroup.add(makeMesh('bank_cell_guard_rail', guardRailGeo, matMetal));
  guardRailGeo.dispose();

  // 4. Left-Side Asymmetric Telemetry & Breaker Console Tower
  const consoleH = 0.88 * S;
  const consoleD = 0.68 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, consoleH, consoleD, 0.032 * S, 2, 2.5));
  const consoleMesh = markNamedPart(makeMesh('bank_telemetry_console', consoleGeo, matBody));
  consoleMesh.position.set(L.consoleX, L.deckY + consoleH * 0.5 - 0.012 * S, -0.02 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.consoleW * 0.78, 0.28 * S, 0.055 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
  const screenBezel = makeMesh('bank_console_bezel', screenBezelGeo, matFrame);
  screenBezel.position.set(L.consoleX, L.deckY + 0.58 * S, consoleD * 0.5 - 0.018 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matTelemetry = makeCanvasDecal('mat_bank_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText(`PWR BANK 0${L.cellCount}`, 26, 56, w - 52);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('98.4%  480V', 26, 118, w - 52);
    const barCount = L.cellCount;
    const barW = Math.floor((w - 64 - (barCount - 1) * 12) / barCount);
    for (let b = 0; b < barCount; b++) {
      ctx2d.fillStyle = '#1E3346';
      ctx2d.fillRect(32 + b * (barW + 12), 146, barW, 74);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(32 + b * (barW + 12), 162, barW, 58);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.28,
    nightUseAccent: true
  });
  mountSurfaceDecal('bank_telemetry_screen', screenBezel, matTelemetry, [L.consoleW * 0.64, 0.20 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.consoleW * 0.68, 0.22 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const screenGlass = makeMesh('bank_console_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(L.consoleX, L.deckY + 0.58 * S, consoleD * 0.5 + 0.010 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const breakerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  const breakerBox = makeMesh('bank_breaker_panel', breakerBoxGeo, matFrame);
  breakerBox.position.set(L.consoleX, L.deckY + 0.28 * S, consoleD * 0.5 - 0.006 * S);
  animGroup.add(breakerBox);
  breakerBoxGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.5));
  const breakerLever = makeMesh('bank_breaker_lever', leverGeo, matMetal);
  breakerLever.position.set(L.consoleX, L.deckY + 0.28 * S, consoleD * 0.5 + 0.032 * S);
  breakerLever.rotation.x = -0.35;
  animGroup.add(breakerLever);
  leverGeo.dispose();

  // 5. Right-Side Cryo-Coolant Pump Manifold, Circular Gauge & Spinning Impeller
  const pumpH = 0.74 * S;
  const pumpD = 0.62 * S;
  const pumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, pumpH, pumpD, 0.030 * S, 2, 2.5));
  const pumpMesh = markNamedPart(makeMesh('bank_coolant_manifold', pumpGeo, matFrame));
  pumpMesh.position.set(L.pumpX, L.deckY + pumpH * 0.5 - 0.012 * S, -0.04 * S);
  animGroup.add(pumpMesh);
  pumpGeo.dispose();

  const gaugeCapGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.038 * S], [L.rGauge * 0.98, 0.048 * S], [0, 0.048 * S]
  ], 18);
  gaugeCapGeo.rotateX(Math.PI * 0.5);
  const gaugeCap = makeMesh('bank_gauge_bezel', gaugeCapGeo, matMetal);
  gaugeCap.position.set(L.pumpX, L.deckY + 0.52 * S, pumpD * 0.5 - 0.048 * S);
  animGroup.add(gaugeCap);
  gaugeCapGeo.dispose();

  const matGauge = makeCanvasDecal('mat_bank_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 1.85); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.08, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('bank_pressure_gauge', gaugeCap, matGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Concentric X-axis spinning coolant impeller gear on right side of manifold
  const impellerPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pumpX + L.pumpW * 0.5 + 0.036 * S, L.deckY + 0.52 * S, -0.04 * S], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 26, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.74, 0.44), 0.052 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
  impellerPivot.add(markNamedPart(makeMesh('bank_coolant_impeller', impellerGeo, matRotorX)));
  impellerGeo.dispose();
  const impellerHubGeo = makeLatheProfile([[0, -0.042 * S], [0.056 * S, -0.042 * S], [0.056 * S, 0.042 * S], [0, 0.042 * S]], 12);
  impellerHubGeo.rotateZ(-Math.PI * 0.5);
  impellerPivot.add(makeMesh('bank_impeller_hub', impellerHubGeo, matFrame));
  impellerHubGeo.dispose();

  // 6. Standard Flanged Side Ports (port_a Left / port_b Right)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S],
    [0.105 * S, 0.036 * S], [0.105 * S, 0.14 * S], [0.072 * S, 0.14 * S], [0, 0.14 * S]
  ], 16);
  const portLeftX = L.consoleX - L.consoleW * 0.5 + 0.012 * S;
  const portLeft = markNamedPart(makeMesh('bank_port_flange_l', flangeGeo, matFrame));
  portLeft.rotation.z = Math.PI * 0.5;
  portLeft.position.set(portLeftX, L.portY, -0.02 * S);
  animGroup.add(portLeft);

  const portRightX = L.pumpX + L.pumpW * 0.5 - 0.012 * S;
  const portRight = markNamedPart(makeMesh('bank_port_flange_r', flangeGeo, matFrame));
  portRight.rotation.z = -Math.PI * 0.5;
  portRight.position.set(portRightX, L.deckY + 0.24 * S, -0.04 * S);
  animGroup.add(portRight);
  flangeGeo.dispose();

  // 7. Back-3/4 Detail: Radiator Fins, Curved Cryo Pipes & Hazard Stencil
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackInnerW * 0.84, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5));
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`bank_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
    fin.position.set(L.rackCenterX, L.deckY + 0.18 * S + f * 0.15 * S, -L.rackD * 0.5 - 0.052 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const [pIdx, zOff, yTop] of [[1, -0.14 * S, L.deckY + 0.64 * S], [2, -0.24 * S, L.deckY + 0.44 * S]]) {
    const pipeGeo = makeTaperedTube([
      [L.pumpX - L.pumpW * 0.30, yTop, -0.04 * S],
      [L.pumpX - L.pumpW * 0.30, yTop, -L.rackD * 0.5 + zOff],
      [L.consoleX + L.consoleW * 0.30, yTop, -L.rackD * 0.5 + zOff],
      [L.consoleX + L.consoleW * 0.30, yTop - 0.12 * S, -0.04 * S]
    ], 0.028 * S, 20, 10);
    animGroup.add(makeMesh(`bank_rear_coolant_pipe_${pIdx}`, pipeGeo, matMetal));
    pipeGeo.dispose();
  }

  const matHazard = makeCanvasDecal('mat_bank_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A944';
    for (let s = -h; s < w + h; s += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(s, 0); ctx2d.lineTo(s + 18, 0);
      ctx2d.lineTo(s + 18 - h * 0.5, h); ctx2d.lineTo(s - h * 0.5, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(22, 26, w - 44, h - 52);
    ctx2d.fillStyle = '#F0C050';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.5 + 10, w - 60);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.06 });
  mountSurfaceDecal('bank_rear_hazard_plate', consoleMesh, matHazard, [L.consoleW * 0.78, 0.16 * S], {
    face: '-z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 8. Asymmetric Energy Core Status Beacon (Outside Turbine Sweep Cylinder)
  const beaconX = L.consoleX;
  const beaconBaseY = L.deckY + consoleH - 0.018 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.075 * S, 0.045 * S], [0.056 * S, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const beaconBase = makeMesh('bank_beacon_pedestal', beaconBaseGeo, matFrame);
  beaconBase.position.set(beaconX, beaconBaseY, -0.02 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [beaconX, beaconBaseY + 0.125 * S, -0.02 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = makeLatheProfile([
    [0, -0.055 * S], [0.048 * S, -0.022 * S], [0.058 * S, 0], [0.048 * S, 0.028 * S], [0, 0.062 * S]
  ], 10);
  corePivot.add(markNamedPart(makeMesh('bank_status_beacon_core', coreGeo, matGlow, false)));
  coreGeo.dispose();

  // 9. Optional Top Rotary Cooling Turbine Assembly (or Low-Profile Thermal Louvers)
  if (hasCoolingTurbine) {
    const shroudY = L.roofY + 0.042 * S;
    const shroudRingGeo = new THREE.TorusGeometry(L.rTurbine + 0.036 * S, 0.034 * S, 10, 24);
    shroudRingGeo.rotateX(Math.PI * 0.5);
    const shroudRing = markNamedPart(makeMesh('bank_turbine_shroud', shroudRingGeo, matFrame));
    shroudRing.position.set(L.rackCenterX, shroudY + 0.068 * S, -0.04 * S);
    animGroup.add(shroudRing);
    shroudRingGeo.dispose();

    const housingBaseGeo = makeLatheProfile([
      [0, 0], [L.rTurbine + 0.055 * S, 0], [L.rTurbine + 0.055 * S, 0.042 * S], [L.rTurbine + 0.02 * S, 0.058 * S], [0, 0.058 * S]
    ], 20);
    const housingBase = makeMesh('bank_turbine_plinth', housingBaseGeo, matBody);
    housingBase.position.set(L.rackCenterX, shroudY - 0.012 * S, -0.04 * S);
    animGroup.add(housingBase);
    housingBaseGeo.dispose();

    for (let s = 0; s < 4; s++) {
      const ang = (s * Math.PI * 0.5) + Math.PI * 0.25;
      const rOut = L.rTurbine + 0.042 * S;
      makeStrutBetween(`bank_turbine_strut_${s + 1}`,
        [L.rackCenterX + Math.cos(ang) * rOut, shroudY + 0.018 * S, -0.04 * S + Math.sin(ang) * rOut],
        [L.rackCenterX + Math.cos(ang) * (L.rTurbine + 0.036 * S), shroudY + 0.068 * S, -0.04 * S + Math.sin(ang) * (L.rTurbine + 0.036 * S)],
        0.016 * S, matMetal, { embed: 0.012 * S, parent: animGroup });
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rackCenterX, shroudY + 0.068 * S, -0.04 * S], {
      role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([[0, -0.032 * S], [0.068 * S, -0.032 * S], [0.068 * S, 0.030 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 14);
    rotorPivot.add(makeMesh('bank_turbine_hub', hubGeo, matMetal));
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTurbine * 0.84, 0.016 * S, 0.062 * S, 0.005 * S, 1, 2.4));
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      const blade = makeMesh(`bank_turbine_blade_${b + 1}`, bladeGeo, matRotorY);
      blade.position.set(Math.cos(a) * (L.rTurbine * 0.46), 0, Math.sin(a) * (L.rTurbine * 0.46));
      blade.rotation.set(0.28, -a, 0);
      rotorPivot.add(blade);
    }
    bladeGeo.dispose();
  } else {
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackInnerW * 0.74, 0.030 * S, 0.068 * S, 0.008 * S, 1, 2.5));
    for (let v = 0; v < 4; v++) {
      const louver = makeMesh(`bank_top_louver_${v + 1}`, louverGeo, matBody);
      louver.position.set(L.rackCenterX, L.roofY + 0.056 * S, -0.20 * S + v * 0.11 * S);
      louver.rotation.x = 0.22;
      animGroup.add(louver);
    }
    louverGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [portLeftX - 0.14 * S, L.portY, -0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [portRightX + 0.14 * S, L.deckY + 0.24 * S, -0.04 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [L.pumpX, L.deckY + pumpH, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_battery_bank_main',
    type: 'box',
    parentNode: animGroup,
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