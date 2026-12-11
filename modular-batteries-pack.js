// Asset: modular_batteries_pack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Multi-cell industrial rechargeable battery pack with hollow bay, cylindrical cells,
// brass busbars, charge-gauge LED console, and zeroed articulated protective lid.

export const meta = {
  id: 'modular_batteries_pack',
  name: 'Modular Batteries Pack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['battery', 'batteries', 'power', 'industrial', 'crafting', 'energy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside battery bay for spare cells, fuses, or glowing energy cores',
    top_stack: 'Top center of protective lid for stacking small tools or power modules',
    power_port_pos: 'Side positive output terminal port for power cables or status sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'tactical_olive', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard 4-Cell Pack',
      values: { colorway: 'hazard_amber', accentColor: '', cellCount: 4, hasCarryHandle: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Cell Field Pack',
      values: { colorway: 'tactical_olive', accentColor: '', cellCount: 2, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 6-Cell Array',
      values: { colorway: 'cyber_cobalt', accentColor: '', cellCount: 6, hasCarryHandle: true, openAmount: 0.65, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Overcharged Night Cell Pack',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', cellCount: 4, hasCarryHandle: true, openAmount: 0.5, nightMode: true, scale: 1.1 }
    },
    alt_silhouette: {
      label: 'Sealed 6-Cell Reserve Case',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', cellCount: 6, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'portable_solar_charger',
    'industrial_power_cable_reel',
    'spare_energy_cell_pickup',
    'diagnostic_multimeter_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'tactical_olive', 'cyber_cobalt'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawCells = clampInt(options.cellCount, 2, 6, 4);
  const cellCount = rawCells <= 2 ? 2 : rawCells >= 6 ? 6 : 4;
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cellCount, hasCarryHandle, openAmount, nightMode, scale: scaleVal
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
    hazard_amber:   { body: '#D98E26', rubber: '#2C313A', frame: '#444C58', brass: '#D8A648', cell: '#C93B4B', led: '#3FB950', labelBg: '#232830', labelInk: '#FFD166' },
    tactical_olive: { body: '#4F6A4A', rubber: '#262B28', frame: '#3C4440', brass: '#CFA052', cell: '#D9822B', led: '#FF9E2C', labelBg: '#1F2621', labelInk: '#D9E5D6' },
    cyber_cobalt:   { body: '#2F6FD6', rubber: '#232936', frame: '#3A4354', brass: '#C8D2DE', cell: '#1E3A5F', led: '#00E5FF', labelBg: '#172030', labelInk: '#7CE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCell = 0.056 * S;
  const cellPitch = rCell * 2 + 0.022 * S;
  const wallT = 0.044 * S;
  const innerW = cellCount * cellPitch + 0.036 * S;
  const baseW = innerW + wallT * 2;
  const baseD = 0.48 * S;
  const innerD = baseD - wallT * 2;
  const footH = 0.028 * S;
  const baseH = 0.25 * S;
  const recessD = 0.165 * S;
  const recessFloorY = footH + baseH - recessD;
  const cellLen = innerD - 0.048 * S;
  const cellCenterY = recessFloorY + 0.016 * S + rCell;
  const lidH = 0.064 * S;
  const archH = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, cellCount, rCell, cellPitch, wallT, innerW, baseW, baseD, innerD,
    footH, baseH, recessD, recessFloorY, cellLen, cellCenterY,
    lidH, archH, lidHingeY, lidHingeZ, smoothness
  });

  const matBody = makeMat('mat_pack_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_pack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_pack_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCellWrap = makeMat('mat_cell_wrap', 'cloth_accent', {
    color: pal.cell, roughness: 0.40, metalness: 0.08
  });
  const matCellBand = makeMat('mat_cell_band', 'secondary_trim', {
    color: '#EEF5FB', roughness: 0.34, metalness: 0.12
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_charge_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pack_body) matByName.mat_pack_body.color.set(p.body);
    if (matByName.mat_pack_rubber) matByName.mat_pack_rubber.color.set(p.rubber);
    if (matByName.mat_pack_frame) matByName.mat_pack_frame.color.set(p.frame);
    if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
    if (matByName.mat_cell_wrap) matByName.mat_cell_wrap.color.set(p.cell);
    if (matByName.mat_charge_led) {
      matByName.mat_charge_led.color.set(lHex);
      setDayEmissive(matByName.mat_charge_led, lHex, 0.32);
      setNightEmissive(matByName.mat_charge_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Battery Bay Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pack_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Corner Feet, Protective Rubber Bumpers & 1.5x Brass Rivets
  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, L.smoothness);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.92, 0.056 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, lodSeg(8, 6), 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`pack_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`pack_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`pack_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 3. Interior Battery Bay Busbars, Cradles & Cylindrical Cells
  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.02 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [bName, bz] of [['busbar_pos', L.innerD * 0.5 - 0.009 * S], ['busbar_neg', -L.innerD * 0.5 + 0.009 * S]]) {
    const bar = markNamedPart(makeMesh(bName, busbarGeo, matBrass));
    bar.position.set(0, L.cellCenterY, bz);
    animGroup.add(bar);
  }
  busbarGeo.dispose();

  const halfCellLen = L.cellLen * 0.5;
  const cellBodyGeo = makeLatheProfile([
    [0, -halfCellLen],
    [L.rCell * 0.86, -halfCellLen],
    [L.rCell, -halfCellLen + 0.014 * S],
    [L.rCell, halfCellLen - 0.018 * S],
    [L.rCell * 0.84, halfCellLen - 0.004 * S],
    [0, halfCellLen - 0.004 * S]
  ], lodSeg(16, 10));

  const cellBandGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCell + 0.0028 * S, -0.022 * S],
    [L.rCell + 0.0028 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));

  const cellCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCell * 0.44, 0],
    [L.rCell * 0.42, 0.016 * S],
    [L.rCell * 0.34, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(12, 8));

  const cradleGeo = makeRoundedBox(L.rCell * 1.45, 0.022 * S, L.cellLen * 0.68, 0.006 * S, 1, 2.5);
  const startX = -((L.cellCount - 1) * L.cellPitch) * 0.5;

  for (let i = 0; i < L.cellCount; i++) {
    const cx = startX + i * L.cellPitch;

    const cradle = makeMesh(`cell_cradle_${i + 1}`, cradleGeo, matFrame);
    cradle.position.set(cx, L.recessFloorY + 0.011 * S, 0);
    animGroup.add(cradle);

    const cellMesh = markNamedPart(makeMesh(`battery_cell_${i + 1}`, cellBodyGeo, matCellWrap));
    cellMesh.rotation.x = Math.PI * 0.5;
    cellMesh.position.set(cx, L.cellCenterY, 0);
    animGroup.add(cellMesh);

    const bandMesh = makeMesh(`battery_band_${i + 1}`, cellBandGeo, matCellBand);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(cx, L.cellCenterY, halfCellLen * 0.44);
    animGroup.add(bandMesh);

    const posCap = makeMesh(`battery_cap_pos_${i + 1}`, cellCapGeo, matBrass);
    posCap.rotation.x = Math.PI * 0.5;
    posCap.position.set(cx, L.cellCenterY, halfCellLen - 0.005 * S);
    animGroup.add(posCap);

    const negCap = makeMesh(`battery_cap_neg_${i + 1}`, cellCapGeo, matFrame);
    negCap.rotation.x = -Math.PI * 0.5;
    negCap.position.set(cx, L.cellCenterY, -halfCellLen + 0.005 * S);
    animGroup.add(negCap);
  }
  cellBodyGeo.dispose();
  cellBandGeo.dispose();
  cellCapGeo.dispose();
  cradleGeo.dispose();

  // 4. Front Charge-Gauge Console, LED Bar, Latch Keeper & Spec Decal
  const consoleW = Math.min(L.baseW * 0.56, 0.34 * S);
  const consoleH = L.baseH * 0.52;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, 0.026 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('front_gauge_console', consoleGeo, matFrame));
  consoleMesh.position.set(-L.baseW * 0.12, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const ledSegGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let s = 0; s < 4; s++) {
    const led = makeMesh(`charge_led_${s + 1}`, ledSegGeo, matLed, false);
    led.position.set(
      -L.baseW * 0.12 - 0.054 * S + s * 0.036 * S,
      L.footH + L.baseH * 0.52,
      L.baseD * 0.5 + 0.018 * S
    );
    animGroup.add(led);
  }
  ledSegGeo.dispose();

  const keeperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0.032 * S], [0.038 * S, 0.032 * S], [0.032 * S, -0.042 * S], [0, -0.054 * S], [-0.032 * S, -0.042 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchKeeper = markNamedPart(makeMesh('front_latch_keeper', keeperGeo, matBrass));
  latchKeeper.position.set(L.baseW * 0.24, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(latchKeeper);
  keeperGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_pack_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${cellCount * 6}V LI-CELL PACK`, w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText(`HIGH-DRAIN ${cellCount}x ARRAY`, w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('pack_front_spec_decal', consoleMesh, matFrontDecal, [consoleW * 0.80, consoleH * 0.40], {
    face: '+z',
    offsetUV: [0, -consoleH * 0.16],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Asymmetric Side Output Terminals (+X Positive Brass Post, -X Negative Shielded Post)
  const collarGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  const postGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.036 * S], [0.010 * S, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(10, 8));

  const posCollar = markNamedPart(makeMesh('terminal_pos_collar', collarGeo, matCellWrap));
  posCollar.rotation.z = -Math.PI * 0.5;
  posCollar.position.set(L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.62, L.baseD * 0.18);
  animGroup.add(posCollar);

  const posPost = markNamedPart(makeMesh('terminal_pos_post', postGeo, matBrass));
  posPost.rotation.z = -Math.PI * 0.5;
  posPost.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.62, L.baseD * 0.18);
  animGroup.add(posPost);

  const negCollar = makeMesh('terminal_neg_collar', collarGeo, matRubber);
  negCollar.rotation.z = Math.PI * 0.5;
  negCollar.position.set(-L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.62, L.baseD * 0.18);
  animGroup.add(negCollar);

  const negPost = makeMesh('terminal_neg_post', postGeo, matFrame);
  negPost.rotation.z = Math.PI * 0.5;
  negPost.position.set(-L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.62, L.baseD * 0.18);
  animGroup.add(negPost);

  collarGeo.dispose();
  postGeo.dispose();

  // 6. Optional Heavy-Duty Side Carry Handles (Zero Lid-Sweep Interference)
  if (hasCarryHandle) {
    const mountLugGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    const gripSleeveGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.115 * S, 0.008 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hx = sx * (L.baseW * 0.5 + 0.006 * S);
      const hy = L.footH + L.baseH * 0.36;

      for (const sz of [-1, 1]) {
        const lug = makeMesh(`handle_lug_${sideTag}_${sz > 0 ? 'f' : 'b'}`, mountLugGeo, matFrame);
        lug.position.set(hx, hy, sz * 0.095 * S);
        animGroup.add(lug);
      }

      const bailPts = [
        [hx, hy, -0.095 * S],
        [hx + sx * 0.048 * S, hy - 0.016 * S, -0.088 * S],
        [hx + sx * 0.052 * S, hy - 0.020 * S, 0],
        [hx + sx * 0.048 * S, hy - 0.016 * S, 0.088 * S],
        [hx, hy, 0.095 * S]
      ];
      const bailGeo = makeTaperedTube(bailPts, 0.0095 * S, lodSeg(14, 8), lodSeg(8, 6));
      const bail = markNamedPart(makeMesh(`carry_handle_${sideTag}`, bailGeo, matFrame));
      animGroup.add(bail);
      bailGeo.dispose();

      const grip = makeMesh(`carry_handle_grip_${sideTag}`, gripSleeveGeo, matRubber);
      grip.position.set(hx + sx * 0.052 * S, hy - 0.020 * S, 0);
      animGroup.add(grip);
    }
    mountLugGeo.dispose();
    gripSleeveGeo.dispose();
  }

  // 7. Rear Detail: Cooling Heatsink Fins, Twin Hinge Knuckles & Rear Rating Plate
  const finGeo = makeRoundedBox(0.014 * S, L.baseH * 0.56, 0.022 * S, 0.004 * S, 1, 2.5);
  const finCount = 5;
  const finSpan = Math.min(L.baseW * 0.42, 0.24 * S);
  for (let f = 0; f < finCount; f++) {
    const fx = -finSpan * 0.5 + (f / (finCount - 1)) * finSpan;
    const fin = makeMesh(`rear_heatsink_fin_${f + 1}`, finGeo, matFrame);
    fin.position.set(fx, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.054 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.6);
  for (const [kIdx, kx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${kIdx}`, knuckleGeo, matFrame);
    knuckle.position.set(kx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pack_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: HIGH CURRENT', w * 0.5, h * 0.34, w - 28);
    ctx2d.fillStyle = '#C8D2DE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DO NOT SHORT TERMINALS', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.40, metalness: 0.10 });
  mountSurfaceDecal('pack_rear_warning_decal', baseMesh, matRearDecal, [Math.min(L.baseW * 0.44, 0.24 * S), 0.064 * S], {
    face: '-z',
    offsetUV: [0, -L.baseH * 0.32],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Articulated Zeroed Protective Lid (Hollow Vaulted Shell + Inspection Window + Clasp)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('pack_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.012 * S, L.baseD + 0.018 * S, L.baseD + 0.020 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const rib = makeMesh(`lid_rib_${rIdx}`, ribGeo, matFrame);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Top Inspection Window Frame & Glass Panel (Top-Down Detail)
  const winW = Math.min(L.baseW * 0.42, 0.24 * S);
  const winD = L.baseD * 0.44;
  const winFrameGeo = makeRecessedPanel(winW, 0.020 * S, winD, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  const winFrame = markNamedPart(makeMesh('lid_window_frame', winFrameGeo, matFrame));
  winFrame.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.032 * S, 0.008 * S, winD - 0.032 * S, 0.002 * S, 1, 2.5);
  const winGlass = makeMesh('lid_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(0, L.lidH + L.archH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const clasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  clasp.position.set(L.baseW * 0.24, -0.008 * S, L.baseD + 0.014 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // Rear hinge bridge pins connecting lid to rear knuckles
  for (const [pIdx, px] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    makeStrutBetween(
      `lid_hinge_pin_${pIdx}`,
      [px - 0.028 * S, 0, 0],
      [px + 0.028 * S, 0, 0],
      0.009 * S,
      matBrass,
      { embed: 0.008 * S, parent: lidOffset }
    );
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cellCenterY + L.rCell + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('power_port_pos', animGroup, [L.baseW * 0.5 + 0.054 * S, L.footH + L.baseH * 0.62, L.baseD * 0.18], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_battery_pack_body',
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