// Asset: coin_sorting_tray | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'coin_sorting_tray',
  name: 'Coin Sorting Tray',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'currency_sorter', 'customizable_colorway'],
  sceneTags: ['coin', 'tray', 'sorter', 'cashier', 'teller', 'bank', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear sorting hopper deck for loose coins or currency tokens',
    slot_1: 'Primary denomination coin trough slot (left)',
    slot_2: 'Central denomination coin trough slot (middle)',
    slot_3: 'Outer denomination coin trough slot (right)',
    top_stack: 'Top center of closed lid for stacking receipts, ledgers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'teller_steel',
      options: ['teller_steel', 'banker_mahogany', 'mint_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.04
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasCoinStacks: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Teller Steel Sorter',
      values: { colorway: 'teller_steel', accentColor: '', trayWidth: 0.58, slotCount: 5, hasCoinStacks: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 4-Slot Tray',
      values: { colorway: 'mint_enamel', accentColor: '', trayWidth: 0.46, slotCount: 4, hasCoinStacks: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Banker 6-Slot Tray',
      values: { colorway: 'banker_mahogany', accentColor: '', trayWidth: 0.74, slotCount: 6, hasCoinStacks: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Tally Tray',
      values: { colorway: 'teller_steel', accentColor: '#00E5FF', trayWidth: 0.62, slotCount: 5, hasCoinStacks: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Mahogany Tray',
      values: { colorway: 'banker_mahogany', accentColor: '#FF9E2C', trayWidth: 0.66, slotCount: 6, hasCoinStacks: false, openAmount: 0.15, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_cash_register',
    'banker_desk_lamp',
    'brass_coin_roller_tube',
    'ledger_tally_clipboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['teller_steel', 'banker_mahogany', 'mint_enamel'], 'teller_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.46, 0.74, 0.58);
  const slotCount = clampInt(options.slotCount, 4, 6, 5);
  const hasCoinStacks = options.hasCoinStacks !== undefined ? Boolean(options.hasCoinStacks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trayWidth, slotCount, hasCoinStacks, openAmount, nightMode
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
    teller_steel:    { body: '#4A5564', trim: '#2E3540', felt: '#24593E', hardware: '#B8C4D0', led: '#00E5FF', bodyRough: 0.44, bodyMetal: 0.28 },
    banker_mahogany: { body: '#7A462B', trim: '#52301C', felt: '#7C2634', hardware: '#D4A24C', led: '#FF9E2C', bodyRough: 0.72, bodyMetal: 0.04 },
    mint_enamel:     { body: '#4C8E7A', trim: '#2E4A42', felt: '#284A5E', hardware: '#C4CED8', led: '#3FB950', bodyRough: 0.42, bodyMetal: 0.18 }
  };
  const pal = PALETTES[colorway] || PALETTES.teller_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseW = trayWidth;
  const baseD = 0.42;
  const baseH = 0.115;
  const footH = 0.018;
  const wallT = 0.028;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const hopperD = innerD * 0.30;
  const channelD = innerD - hopperD - 0.016;
  const channelCenterZ = (innerD * 0.5) - (channelD * 0.5) - 0.004;
  const hopperCenterZ = -(innerD * 0.5) + (hopperD * 0.5) + 0.004;
  const lidH = 0.028;
  const lidFrameW = 0.036;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const slotPitch = (innerW - 0.016) / slotCount;

  const L = strictLayout({
    baseW, baseD, baseH, footH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, hopperD, channelD, channelCenterZ, hopperCenterZ,
    lidH, lidFrameW, lidHingeY, lidHingeZ, slotPitch, slotCount,
    smooth: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    microTexture: true,
    microKind: colorway === 'banker_mahogany' ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.14
  });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCoinGold = makeMat('mat_coin_gold', 'metal_hardware', {
    color: '#E6B84C',
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCoinSilver = makeMat('mat_coin_silver', 'metal_hardware', {
    color: '#C8D2DC',
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCoinCopper = makeMat('mat_coin_copper', 'metal_hardware', {
    color: '#C97848',
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#A8DFF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const denomLabelsAll = ['1c', '5c', '10c', '25c', '50c', '$1'];
  const activeDenoms = denomLabelsAll.slice(0, L.slotCount);

  const matDenomDecal = makeCanvasDecal('mat_denom_strip_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const cellW = (w - 16) / activeDenoms.length;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px monospace';
    for (let i = 0; i < activeDenoms.length; i++) {
      const cx = 8 + cellW * (i + 0.5);
      if (i > 0) {
        ctx2d.strokeStyle = '#525E70';
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        ctx2d.moveTo(8 + cellW * i, 10);
        ctx2d.lineTo(8 + cellW * i, h - 10);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#F2E7C9';
      ctx2d.fillText(activeDenoms[i], cx, h * 0.52, cellW - 10);
    }
  }, { width: 512, height: 64, roughness: 0.34, metalness: 0.15, transparent: false });

  const matTallyDecal = makeCanvasDecal('mat_tally_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384B61';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#7FB6C8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TALLY COUNTER', 16, 26, w - 32);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText(hasCoinStacks ? '$48.75' : '$00.00', w - 16, 62, w - 32);
  }, {
    width: 256,
    height: 80,
    roughness: 0.20,
    metalness: 0.08,
    transparent: false,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.teller_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.body);
      setBasePbr(matByName.mat_tray_body, { roughness: p.bodyRough, metalness: p.bodyMetal });
    }
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.hardware);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(lHex);
      setDayEmissive(matByName.mat_led_accent, lHex, 0.20);
      setNightEmissive(matByName.mat_led_accent, lHex, 1.45);
    }
    if (matByName.mat_tally_screen_decal) {
      setDayEmissive(matByName.mat_tally_screen_decal, lHex, 0.14);
      setNightEmissive(matByName.mat_tally_screen_decal, lHex, 0.95);
    }
  });

  // 1. Primary Hollow Tray Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.012, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tray_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Front ergonomic scoop lip & back spine reinforcement
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04, 0.026, 0.024, 0.006, 2, L.smooth));
  const frontLip = makeMesh('tray_front_lip', frontLipGeo, matTrim);
  frontLip.position.set(0, L.footH + 0.020, L.baseD * 0.5 + 0.008);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06, L.baseH * 0.66, 0.016, 0.004, 2, L.smooth));
  const backPlate = markNamedPart(makeMesh('tray_back_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.005);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // Rubber feet, corner bumper guards & 1.5x domed rivets
  const footGeo = makeRoundedBox(0.064, L.footH, 0.064, 0.008, 2, 2.5);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.baseH + 0.008, 0.036, 0.007, 2, L.smooth));
  const rRivet = 0.0065;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.044));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.010), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010));
      animGroup.add(corner);

      const rivet = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.008));
      animGroup.add(rivet);
    }

    // Side carry handles with twin lug mounts
    const handleX = sx * (L.baseW * 0.5 + 0.016);
    const handleY = L.footH + L.baseH * 0.54;
    const handleBar = makeStrutBetween(
      `tray_handle_bar_${sx > 0 ? 'l' : 'r'}`,
      [handleX, handleY, -0.065],
      [handleX, handleY, 0.065],
      0.008,
      matHardware,
      { embed: 0.004, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(handleBar);
    for (const [lIdx, lz] of [[1, -0.058], [2, 0.058]]) {
      makeStrutBetween(
        `tray_handle_lug_${sx > 0 ? 'l' : 'r'}_${lIdx}`,
        [sx * (L.baseW * 0.5 - 0.008), handleY, lz],
        [handleX, handleY, lz],
        0.007,
        matTrim,
        { embed: 0.005, radialSeg: 8, parent: animGroup }
      );
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Front denomination decal strip on base front wall
  mountSurfaceDecal('tray_denom_strip', baseMesh, matDenomDecal, [L.innerW * 0.94, 0.036], {
    face: '+z',
    offsetUV: [0, 0.016],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Front latch catch + localized status LED indicator (focal affordance)
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034, 0.020], [0.034, 0.020], [0.026, -0.022], [-0.026, -0.022]],
    0.016, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const latchCatch = markNamedPart(makeMesh('tray_latch_catch', catchGeo, matHardware));
  latchCatch.position.set(0, L.lidHingeY - 0.018, L.baseD * 0.5 + 0.006);
  animGroup.add(latchCatch);
  catchGeo.dispose();

  const ledGeo = makeRoundedBox(0.026, 0.009, 0.008, 0.003, 1, 2.2);
  const latchLed = markNamedPart(makeMesh('tray_latch_led', ledGeo, matLed, false));
  latchLed.position.set(0, L.lidHingeY - 0.018, L.baseD * 0.5 + 0.015);
  animGroup.add(latchLed);
  ledGeo.dispose();

  // Rear brass hinge knuckles bridging base to lid_pivot
  const rHinge = 0.011;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056, 12);
  hingeGeo.rotateZ(Math.PI / 2);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`hinge_knuckle_${hIdx}`, hingeGeo, matHardware);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 2. Interior Felt Liner, Hopper Ramp & Tally Bezel
  const feltGeo = makeRoundedBox(L.innerW - 0.008, 0.008, L.innerD - 0.008, 0.002, 1, 2.4);
  const feltMesh = markNamedPart(makeMesh('tray_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + 0.004, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const hopperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012, 0.026, L.hopperD, 0.005, 2, L.smooth));
  const hopperMesh = markNamedPart(makeMesh('tray_hopper_deck', hopperGeo, matTrim));
  hopperMesh.position.set(0, L.cavityFloorY + 0.017, L.hopperCenterZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  // Rear tally counter module nestled on the left-rear hopper shoulder (asymmetric hero focal)
  const tallyW = Math.min(0.155, L.innerW * 0.34);
  const tallyH = 0.036;
  const tallyD = 0.048;
  const tallyGeo = bakeConvexEdgeHighlight(makeRoundedBox(tallyW, tallyH, tallyD, 0.006, 2, L.smooth));
  const tallyBox = markNamedPart(makeMesh('tray_tally_module', tallyGeo, matTrim));
  tallyBox.position.set(-L.innerW * 0.5 + tallyW * 0.5 + 0.014, L.cavityFloorY + 0.042, L.hopperCenterZ - L.hopperD * 0.22);
  animGroup.add(tallyBox);
  tallyGeo.dispose();

  mountSurfaceDecal('tray_tally_screen', tallyBox, matTallyDecal, [tallyW * 0.86, tallyH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Small hopper baffle rail separating rear hopper from front coin troughs
  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010, 0.038, 0.012, 0.004, 1, L.smooth));
  const baffleMesh = makeMesh('tray_hopper_baffle', baffleGeo, matHardware);
  baffleMesh.position.set(0, L.cavityFloorY + 0.024, L.hopperCenterZ + L.hopperD * 0.5 + 0.006);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // 3. Coin Trough Divider Fins & Cradle Rails
  const divH = L.cavityDepth * 0.78;
  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, divH, L.channelD, 0.003, 1, L.smooth));
  for (let i = 1; i < L.slotCount; i++) {
    const dx = -L.innerW * 0.5 + 0.008 + i * L.slotPitch;
    const divMesh = makeMesh(`tray_divider_${i}`, divGeo, matTrim);
    divMesh.position.set(dx, L.cavityFloorY + divH * 0.5 + 0.004, L.channelCenterZ);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  const railGeo = makeRoundedBox(0.009, 0.012, L.channelD - 0.014, 0.003, 1, 2.4);
  const slotCentersX = [];
  for (let i = 0; i < L.slotCount; i++) {
    const cx = -L.innerW * 0.5 + 0.008 + (i + 0.5) * L.slotPitch;
    slotCentersX.push(cx);
    for (const sgn of [-1, 1]) {
      const rail = makeMesh(`tray_cradle_rail_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, railGeo, matHardware);
      rail.position.set(cx + sgn * (L.slotPitch * 0.34), L.cavityFloorY + 0.012, L.channelCenterZ);
      animGroup.add(rail);
    }
  }
  railGeo.dispose();

  // 4. Optional Sorted Coin Stacks & Loose Hopper Coins
  if (hasCoinStacks) {
    const coinMats = [matCoinCopper, matCoinSilver, matCoinSilver, matCoinSilver, matCoinGold, matCoinGold];
    const fillRatios = [0.68, 0.84, 0.76, 0.90, 0.62, 0.78];

    for (let i = 0; i < L.slotCount; i++) {
      const cx = slotCentersX[i];
      const rCoin = Math.min(L.slotPitch * 0.35, 0.022 + i * 0.0022);
      const stackLen = (L.channelD - 0.036) * fillRatios[i % fillRatios.length];
      const halfLen = stackLen * 0.5;
      const coinStackGeo = makeLatheProfile([
        [0, -halfLen],
        [rCoin * 0.92, -halfLen],
        [rCoin, -halfLen + 0.003],
        [rCoin * 0.985, -halfLen * 0.35],
        [rCoin, 0],
        [rCoin * 0.985, halfLen * 0.35],
        [rCoin, halfLen - 0.003],
        [rCoin * 0.92, halfLen],
        [0, halfLen]
      ], 16);
      coinStackGeo.rotateX(Math.PI / 2);
      const stackMesh = makeMesh(`coin_stack_${i + 1}`, coinStackGeo, coinMats[i % coinMats.length]);
      stackMesh.position.set(cx, L.cavityFloorY + 0.014 + rCoin, L.channelCenterZ - (L.channelD - 0.036 - stackLen) * 0.35);
      animGroup.add(stackMesh);
      coinStackGeo.dispose();
    }

    // Loose coins resting flat on the right side of the rear sorting hopper
    const looseCoinGeo = makeLatheProfile([
      [0, -0.0025],
      [0.015, -0.0025],
      [0.016, 0],
      [0.015, 0.0025],
      [0, 0.0025]
    ], 14);
    const looseOffsets = [
      [L.innerW * 0.16, 0.000, -0.012],
      [L.innerW * 0.28, 0.000, 0.014],
      [L.innerW * 0.21, 0.005, 0.002],
      [L.innerW * 0.34, 0.000, -0.018]
    ];
    for (let li = 0; li < looseOffsets.length; li++) {
      const [lx, ly, lz] = looseOffsets[li];
      const coin = makeMesh(`hopper_loose_coin_${li + 1}`, looseCoinGeo, li % 2 === 0 ? matCoinGold : matCoinSilver);
      coin.position.set(lx, L.cavityFloorY + 0.033 + ly, L.hopperCenterZ + lz);
      coin.rotation.y = (rand() - 0.5) * 0.4;
      animGroup.add(coin);
    }
    looseCoinGeo.dispose();
  }

  // 5. Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // 4-rail hollow frame around clear acrylic viewing pane
  const frontBackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.lidH, L.lidFrameW, 0.006, 2, L.smooth));
  const sideRailLen = L.baseD - L.lidFrameW * 2 - 0.004;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidFrameW, L.lidH - 0.002, sideRailLen, 0.005, 2, L.smooth));

  const lidBackRail = markNamedPart(makeMesh('lid_frame_back', frontBackRailGeo, matBody));
  lidBackRail.position.set(0, L.lidH * 0.5, L.lidFrameW * 0.5);
  lidOffset.add(lidBackRail);

  const lidFrontRail = markNamedPart(makeMesh('lid_frame_front', frontBackRailGeo, matBody));
  lidFrontRail.position.set(0, L.lidH * 0.5, L.baseD - L.lidFrameW * 0.5);
  lidOffset.add(lidFrontRail);

  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`lid_frame_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
    sideRail.position.set(sx * (L.baseW * 0.5 - L.lidFrameW * 0.5), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(sideRail);
  }
  frontBackRailGeo.dispose(); sideRailGeo.dispose();

  // Recessed clear acrylic viewing window
  const glassW = L.baseW - L.lidFrameW * 2 + 0.008;
  const glassD = L.baseD - L.lidFrameW * 2 + 0.008;
  const glassGeo = makeRoundedBox(glassW, 0.008, glassD, 0.002, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('lid_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.lidH * 0.55, L.baseD * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  // Lid reinforcement straps, lift handle & front latch hasp
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.lidH + 0.006, L.lidFrameW + 0.010, 0.004, 1, 2.6));
  for (const [sIdx, sx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const strapBack = makeMesh(`lid_hinge_strap_${sIdx}`, strapGeo, matHardware);
    strapBack.position.set(sx, L.lidH * 0.5, L.lidFrameW * 0.5);
    lidOffset.add(strapBack);
  }
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.042, 0.012, 0.004, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('lid_latch_hasp', haspGeo, matHardware));
  lidHasp.position.set(0, -0.006, L.baseD + 0.006);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const liftHandleY = L.lidH + 0.016;
  const liftHandleZ = L.baseD - L.lidFrameW * 0.5;
  markNamedPart(makeStrutBetween(
    'lid_lift_handle',
    [-0.068, liftHandleY, liftHandleZ],
    [0.068, liftHandleY, liftHandleZ],
    0.007,
    matHardware,
    { embed: 0.004, radialSeg: 10, parent: lidOffset }
  ));
  for (const [pIdx, px] of [[1, -0.060], [2, 0.060]]) {
    makeStrutBetween(
      `lid_handle_post_${pIdx}`,
      [px, L.lidH - 0.004, liftHandleZ],
      [px, liftHandleY, liftHandleZ],
      0.006,
      matTrim,
      { embed: 0.004, radialSeg: 8, parent: lidOffset }
    );
  }

  // 6. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.034, L.hopperCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  const midIdx = Math.floor(L.slotCount / 2);
  addSocket('slot_1', animGroup, [slotCentersX[0], L.cavityFloorY + 0.032, L.channelCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [slotCentersX[midIdx], L.cavityFloorY + 0.032, L.channelCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [slotCentersX[L.slotCount - 1], L.cavityFloorY + 0.032, L.channelCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tray_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_tray_lid',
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