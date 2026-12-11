// Asset: cargo_pod_container | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Industrial pressurized cargo pod container with hinged vaulted hatch, hollow bay, and removable power supply cells.
export const meta = {
  id: 'cargo_pod_container',
  name: 'Cargo Pod Container',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['scifi', 'cargo', 'pod', 'container', 'industrial', 'storage', 'prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow cargo bay for supply canisters, batteries, or loot pickups',
    slot_1: 'Left interior cargo bay dock slot',
    slot_2: 'Right interior cargo bay dock slot',
    top_stack: 'Top center of reinforced hatch lid for stacking crates, beacons, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_orange',
      options: ['orbital_orange', 'hazmat_yellow', 'arctic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.84,
      max: 1.44,
      step: 0.06
    },
    hasSupplyCells: {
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
      label: 'Orbital Orange Cargo Pod',
      values: { colorway: 'orbital_orange', accentColor: '', podWidth: 1.12, hasSupplyCells: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Arctic Pod',
      values: { colorway: 'arctic_white', accentColor: '', podWidth: 0.84, hasSupplyCells: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Hazmat Freight Pod',
      values: { colorway: 'hazmat_yellow', accentColor: '', podWidth: 1.44, hasSupplyCells: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bay Active Pod',
      values: { colorway: 'orbital_orange', accentColor: '#00E5FF', podWidth: 1.16, hasSupplyCells: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Lab Container',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', podWidth: 1.32, hasSupplyCells: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'industrial_supply_crate',
    'hazard_beacon_post',
    'power_cell_canister',
    'cargo_forklift_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_orange', 'hazmat_yellow', 'arctic_white'], 'orbital_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podWidth = clamp(options.podWidth, 0.84, 1.44, 1.12);
  const hasSupplyCells = options.hasSupplyCells !== undefined ? Boolean(options.hasSupplyCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, podWidth, hasSupplyCells, openAmount, nightMode, scale: scaleVal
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
    orbital_orange: { hull: '#D9682B', frame: '#343B44', steel: '#A6B2C0', foam: '#2C323B', cell: '#3D6E7E', glow: '#00E5FF' },
    hazmat_yellow:  { hull: '#D8A82A', frame: '#2E333B', steel: '#9AA4B2', foam: '#292E36', cell: '#4A5D4E', glow: '#FF9E2C' },
    arctic_white:   { hull: '#D6DEE6', frame: '#3E4854', steel: '#B2BECB', foam: '#313944', cell: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = podWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.68 * S;
  const skidH = 0.068 * S;
  const wallT = 0.064 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const lidH = 0.14 * S;
  const archH = 0.095 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.011 * S;
  const rHinge = 0.026 * S;
  const rCanister = 0.088 * S;
  const rGauge = 0.044 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHinge, rCanister, rGauge
  });

  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.52);

  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.76, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_pod_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matFoam = makeMat('mat_pod_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matCell = makeMat('mat_pod_cell', 'secondary_trim', {
    color: pal.cell, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
    if (matByName.mat_pod_steel) matByName.mat_pod_steel.color.set(p.steel);
    if (matByName.mat_pod_foam) matByName.mat_pod_foam.color.set(p.foam);
    if (matByName.mat_pod_cell) matByName.mat_pod_cell.color.set(p.cell);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pod_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pod_glow, gHex, 1.40);
    }
  });

  // 1. Primary Lower Hull (Hollow Upward-Opening Bay) & Heavy Forklift Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.022 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pod_base_hull', baseGeo, matHull));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, L.baseD + 0.036 * S, 0.016 * S, 2, smooth));
  const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, L.skidH * 0.56, 0.075 * S, 0.012 * S, 1, smooth));
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`pod_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matFrame);
    skid.position.set(sx * (L.baseW * 0.5 - 0.10 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  for (const [idx, sz] of [-1, 1].entries()) {
    const tie = makeMesh(`pod_skid_crossbar_${idx === 0 ? 'b' : 'f'}`, tieBarGeo, matSteel);
    tie.position.set(0, L.skidH * 0.58, sz * (L.baseD * 0.32));
    animGroup.add(tie);
  }
  skidGeo.dispose();
  tieBarGeo.dispose();

  // Interior shock-foam tray with clearance from cavity walls
  const innerW = L.baseW - L.wallT * 2 - 0.020 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.020 * S;
  const foamGeo = makeRoundedBox(innerW, 0.036 * S, innerD, 0.010 * S, 1, 2.4);
  const foamTray = markNamedPart(makeMesh('pod_interior_foam', foamGeo, matFoam));
  foamTray.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(foamTray);
  foamGeo.dispose();

  // 2. Corner Armor Bumpers, Vertical Ribs & Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH + 0.024 * S, 0.088 * S, 0.016 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`pod_corner_bumper_${tag}`, cornerGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.026 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.026 * S));
      animGroup.add(bumper);

      for (const ry of [0.22, 0.78]) {
        const riv = makeMesh(`pod_corner_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matSteel);
        riv.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.skidH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGeo.dispose();

  // Structural ribs on both front (+Z) and rear (-Z) walls
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.78, 0.026 * S, 0.008 * S, 1, smooth));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`pod_wall_rib_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
      rib.position.set(sx * (L.baseW * 0.28), L.skidH + L.baseH * 0.50, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 3. Front Recessed Control Console, Screen Decal, Glass & Twin Latches (+Z)
  const consoleW = 0.28 * S;
  const consoleH = 0.17 * S;
  const consoleD = 0.036 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(consoleW, consoleH, consoleD, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }));
  const consoleMesh = markNamedPart(makeMesh('pod_control_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.skidH + L.baseH * 0.56, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_pod_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('POD-09 SEAL', 20, 46, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PRESS: 101.4 kPa', 20, 80, w - 40);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? '#3FB950' : '#263845';
      ctx2d.fillRect(20 + i * 34, 94, 24, 18);
    }
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('pod_console_screen', consoleMesh, matScreenDecal, [consoleW - 0.056 * S, consoleH - 0.056 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(consoleW - 0.048 * S, consoleH - 0.048 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('pod_console_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.skidH + L.baseH * 0.56, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const statusLedGeo = makeRoundedBox(consoleW * 0.56, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('pod_status_led', statusLedGeo, matGlow, false));
  statusLed.position.set(0, L.skidH + L.baseH * 0.86, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Twin heavy front compression latches
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.062 * S], [0.032 * S, 0.062 * S], [0.026 * S, -0.062 * S], [-0.026 * S, -0.062 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const [idx, sx] of [-1, 1].entries()) {
    const latch = markNamedPart(makeMesh(`pod_front_latch_${idx === 0 ? 'r' : 'l'}`, latchGeo, matSteel));
    latch.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // Front hazard stripe decal below console
  const matHazardDecal = makeCanvasDecal('mat_pod_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B830';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 20 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(w * 0.22, 8, w * 0.56, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CARGO-09', w * 0.5, h * 0.68, w * 0.50);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('pod_front_hazard_stripe', baseMesh, matHazardDecal, [L.baseW * 0.42, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.145 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Industrial Vent Louver, Spec Plate & Barrel Hinges (-Z back_34 polish)
  const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW * 0.34, 0.14 * S, 0.026 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }));
  const rearVent = markNamedPart(makeMesh('pod_rear_vent', ventGeo, matFrame));
  rearVent.position.set(0, L.skidH + L.baseH * 0.48, -(L.baseD * 0.5 + 0.010 * S));
  animGroup.add(rearVent);
  ventGeo.dispose();

  const finGeo = makeRoundedBox(L.baseW * 0.28, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`pod_rear_vent_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(0, L.skidH + L.baseH * 0.40 + i * 0.036 * S, -(L.baseD * 0.5 + 0.014 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S], [L.rHinge, -0.055 * S], [L.rHinge, -0.025 * S],
    [L.rHinge * 1.15, -0.022 * S], [L.rHinge * 1.15, 0.022 * S],
    [L.rHinge, 0.025 * S], [L.rHinge, 0.055 * S], [0, 0.055 * S]
  ], 12));
  for (const [idx, sx] of [-1, 1].entries()) {
    const knuckle = makeMesh(`pod_rear_hinge_${idx === 0 ? 'r' : 'l'}`, hingeBarrelGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeBarrelGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pod_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#A6B2C0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX LOAD 450 KG', w * 0.5, 36, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PRESSURE SEALED', w * 0.5, 62, w - 24);
  }, { width: 256, height: 80, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('pod_rear_spec_plate', baseMesh, matRearDecal, [L.baseW * 0.34, 0.088 * S], {
    face: '-z',
    offsetUV: [0, 0.135 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Side Lift Handles (±X) & Asymmetric Pressure Gauge + Comms Stub (+X)
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, smooth));
  for (const [idx, sx] of [-1, 1].entries()) {
    const sideTag = idx === 0 ? 'r' : 'l';
    const xOuter = sx * (L.baseW * 0.5 + 0.008 * S);
    const yHandle = L.skidH + L.baseH * 0.56;
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`pod_handle_brk_${sideTag}_${sz > 0 ? 'f' : 'b'}`, handleBracketGeo, matFrame);
      brk.position.set(xOuter, yHandle, sz * 0.125 * S);
      animGroup.add(brk);
    }
    const barGeo = makeTaperedTube([
      [xOuter, yHandle, -0.125 * S],
      [xOuter + sx * 0.042 * S, yHandle, -0.105 * S],
      [xOuter + sx * 0.042 * S, yHandle, 0.105 * S],
      [xOuter, yHandle, 0.125 * S]
    ], 0.015 * S, 12, 8);
    const bar = markNamedPart(makeMesh(`pod_lift_handle_${sideTag}`, barGeo, matSteel));
    animGroup.add(bar);
    barGeo.dispose();
  }
  handleBracketGeo.dispose();

  // Asymmetric pressure gauge + stubby transponder on +X side
  const gaugeHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [L.rGauge * 1.15, -0.016 * S], [L.rGauge * 1.15, 0.018 * S],
    [L.rGauge * 0.96, 0.024 * S], [0, 0.024 * S]
  ], 16));
  const gaugeMesh = markNamedPart(makeMesh('pod_pressure_gauge', gaugeHousingGeo, matSteel));
  gaugeMesh.rotation.z = -Math.PI * 0.5;
  gaugeMesh.position.set(L.baseW * 0.5 + 0.008 * S, L.skidH + L.baseH * 0.78, 0.18 * S);
  animGroup.add(gaugeMesh);
  gaugeHousingGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.10, clipCircle: true });
  mountSurfaceDecal('pod_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Optional Interior Supply Cells (Structure Knob)
  if (hasSupplyCells) {
    const cellLen = Math.min(innerD * 0.78, 0.38 * S);
    const cellGeo = makeLatheProfile([
      [0, -cellLen * 0.5], [L.rCanister * 0.84, -cellLen * 0.5], [L.rCanister, -cellLen * 0.42],
      [L.rCanister, cellLen * 0.42], [L.rCanister * 0.84, cellLen * 0.5], [0, cellLen * 0.5]
    ], 14);
    const ringGeo = new THREE.TorusGeometry(L.rCanister * 1.01, 0.011 * S, 8, 16);
    const capGeo = makeLatheProfile([
      [0, 0], [L.rCanister * 0.92, 0], [L.rCanister * 0.92, 0.028 * S],
      [L.rCanister * 0.62, 0.036 * S], [0, 0.036 * S]
    ], 12);

    const cellSpacing = Math.max(L.rCanister * 2.35, innerW * 0.46);
    const cellY = L.cavityFloorY + 0.036 * S + L.rCanister;
    for (const [idx, sx] of [-1, 1].entries()) {
      const cx = sx * Math.min(cellSpacing * 0.5, innerW * 0.5 - L.rCanister - 0.022 * S);
      const cell = markNamedPart(makeMesh(`pod_supply_cell_${idx + 1}`, cellGeo, matCell));
      cell.rotation.x = Math.PI * 0.5;
      cell.position.set(cx, cellY, 0);
      animGroup.add(cell);

      for (const rz of [-0.26, 0.26]) {
        const ring = makeMesh(`pod_cell_ring_${idx + 1}_${rz > 0 ? 'f' : 'b'}`, ringGeo, matGlow, false);
        ring.position.set(cx, cellY, rz * cellLen);
        animGroup.add(ring);
      }

      const capF = makeMesh(`pod_cell_cap_${idx + 1}_f`, capGeo, matSteel);
      capF.rotation.x = Math.PI * 0.5;
      capF.position.set(cx, cellY, cellLen * 0.48);
      animGroup.add(capF);

      const capB = makeMesh(`pod_cell_cap_${idx + 1}_b`, capGeo, matSteel);
      capB.rotation.x = -Math.PI * 0.5;
      capB.position.set(cx, cellY, -cellLen * 0.48);
      animGroup.add(capB);
    }
    cellGeo.dispose();
    ringGeo.dispose();
    capGeo.dispose();
  }

  // 7. Articulated Hinged Hatch Lid (Zeroed Rest Pose + Hollow Vaulted Shell)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('pod_hatch_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin heavy reinforcement ribs wrapping the hollow vaulted lid
  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.082 * S, 0.086 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.028 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  for (const [idx, sx] of [-1, 1].entries()) {
    const lidRib = makeMesh(`pod_lid_rib_${idx === 0 ? 'r' : 'l'}`, lidRibGeo, matFrame);
    lidRib.position.set(sx * (L.baseW * 0.28), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  // Top-down stacking pad, corner tie-down lugs, front latch strikers & beacon bar
  const padW = L.baseW * 0.42;
  const padD = L.baseD * 0.52;
  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, 0.024 * S, padD, 0.008 * S, 1, smooth));
  const topPad = markNamedPart(makeMesh('pod_top_stack_pad', topPadGeo, matFrame));
  topPad.position.set(0, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(topPad);
  topPadGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`pod_tie_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
      lug.rotation.y = Math.PI * 0.5;
      lug.position.set(sx * (L.baseW * 0.42), L.lidH + L.archH * 0.48, L.baseD * 0.5 + sz * (L.baseD * 0.34));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.028 * S, 0.008 * S, 1, smooth));
  for (const [idx, sx] of [-1, 1].entries()) {
    const striker = makeMesh(`pod_lid_striker_${idx === 0 ? 'r' : 'l'}`, strikerGeo, matSteel);
    striker.position.set(sx * (L.baseW * 0.28), 0.032 * S, L.baseD + 0.012 * S);
    lidOffset.add(striker);
  }
  strikerGeo.dispose();

  const lidBeaconGeo = makeRoundedBox(L.baseW * 0.24, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  const lidBeacon = markNamedPart(makeMesh('pod_lid_beacon', lidBeaconGeo, matGlow, false));
  lidBeacon.position.set(0, L.lidH * 0.65, L.baseD + 0.008 * S);
  lidOffset.add(lidBeacon);
  lidBeaconGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_pod_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A82A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POD-09', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#D8A82A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('STACK ZONE', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 160, roughness: 0.44, metalness: 0.10 });
  mountSurfaceDecal('pod_top_stencil', topPad, matTopDecal, [padW * 0.84, padD * 0.78], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  rivetGeo.dispose();

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.25, L.cavityFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.25, L.cavityFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_pod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_pod_lid',
    type: 'box',
    parentNode: lidOffset,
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