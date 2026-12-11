// Asset: undermount_kitchen_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing undermount kitchen sink vanity with recessed stone cutout, deep stainless/granite basin, articulated gooseneck faucet, and openable plumbing cabinet.
export const meta = {
  id: 'undermount_kitchen_sink',
  name: 'Undermount Kitchen Sink',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['kitchen_fixture', 'openable_cabinet', 'articulated_faucet', 'surface_placement'],
  sceneTags: ['kitchen', 'sink', 'undermount', 'faucet', 'interior', 'cabinet', 'plumbing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Countertop work surface center for kitchen utensils, dishes, or small appliances',
    interior_socket: 'Inside the recessed undermount sink basin for cookware or water VFX',
    slot_1: 'Under-sink cabinet floor bay for cleaning supplies or storage caddies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel_quartz',
      options: ['brushed_steel_quartz', 'matte_black_walnut', 'brass_marble_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sinkWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.08
    },
    basinLayout: {
      type: 'select',
      group: 'structure',
      default: 'single_deep',
      options: ['single_deep', 'double_bowl']
    },
    hasWorkstationRack: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Quartz Single Undermount',
      values: {
        colorway: 'brushed_steel_quartz',
        accentColor: '',
        sinkWidth: 0.96,
        basinLayout: 'single_deep',
        hasWorkstationRack: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Walnut Bar Sink',
      values: {
        colorway: 'matte_black_walnut',
        accentColor: '',
        sinkWidth: 0.76,
        basinLayout: 'single_deep',
        hasWorkstationRack: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Chef Double-Bowl Open',
      values: {
        colorway: 'brass_marble_sage',
        accentColor: '',
        sinkWidth: 1.24,
        basinLayout: 'double_bowl',
        hasWorkstationRack: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Kitchen Glow',
      values: {
        colorway: 'matte_black_walnut',
        accentColor: '#FF9E2C',
        sinkWidth: 1.04,
        basinLayout: 'single_deep',
        hasWorkstationRack: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Clean Double-Bowl Station',
      values: {
        colorway: 'brushed_steel_quartz',
        accentColor: '#00E5FF',
        sinkWidth: 1.12,
        basinLayout: 'double_bowl',
        hasWorkstationRack: false,
        openAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'kitchen_island_counter',
    'induction_cooktop_range',
    'wall_mounted_dish_rack',
    'under_counter_dishwasher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel_quartz', 'matte_black_walnut', 'brass_marble_sage'], 'brushed_steel_quartz');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sinkWidth = clamp(options.sinkWidth, 0.76, 1.24, 0.96);
  const basinLayout = pick(options.basinLayout, ['single_deep', 'double_bowl'], 'single_deep');
  const hasWorkstationRack = options.hasWorkstationRack !== undefined ? Boolean(options.hasWorkstationRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, sinkWidth, basinLayout, hasWorkstationRack, openAmount, nightMode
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
    brushed_steel_quartz: {
      cabinet: '#E8E4DC',
      toeKick: '#363C45',
      stone: '#F2EFEA',
      basin: '#B8C4D0',
      faucet: '#C2CDD8',
      wood: '#A97848',
      plumbing: '#8B96A4',
      soap: '#3B8C5A',
      glow: '#FF9E2C'
    },
    matte_black_walnut: {
      cabinet: '#6B4629',
      toeKick: '#252930',
      stone: '#484E57',
      basin: '#3A4049',
      faucet: '#2B3038',
      wood: '#8F6038',
      plumbing: '#788290',
      soap: '#D4A24C',
      glow: '#FF9E2C'
    },
    brass_marble_sage: {
      cabinet: '#6F8575',
      toeKick: '#344038',
      stone: '#F5F2EB',
      basin: '#AEB9C4',
      faucet: '#D4A24C',
      wood: '#9C6B3F',
      plumbing: '#98A2AE',
      soap: '#C93B4B',
      glow: '#FFF2A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel_quartz;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const smoothEdge = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const cabW = sinkWidth * S;
  const cabD = 0.62 * S;
  const counterH = 0.82 * S;
  const counterThick = 0.042 * S;
  const counterBotY = counterH - counterThick;
  const toeH = 0.095 * S;
  const cabH = counterBotY - toeH;
  const topW = cabW + 0.036 * S;
  const topD = cabD + 0.044 * S;
  const topBackZ = -topD * 0.5;
  const topFrontZ = topD * 0.5;
  const rearDeckD = 0.145 * S;
  const frontLipD = 0.078 * S;
  const cutoutD = topD - rearDeckD - frontLipD;
  const cutoutW = Math.min(cabW - 0.16 * S, Math.max(0.50 * S, cabW * 0.76));
  const cutoutBackZ = topBackZ + rearDeckD;
  const cutoutFrontZ = topFrontZ - frontLipD;
  const basinZ = (cutoutBackZ + cutoutFrontZ) * 0.5;
  const basinW = cutoutW + 0.028 * S;
  const basinD = cutoutD + 0.028 * S;
  const basinH = 0.215 * S;
  const basinFloorY = counterBotY - basinH + 0.018 * S;
  const faucetZ = topBackZ + rearDeckD * 0.52;
  const isDouble = basinLayout === 'double_bowl';

  const L = strictLayout({
    S, smoothEdge, cabW, cabD, counterH, counterThick, counterBotY, toeH, cabH,
    topW, topD, topBackZ, topFrontZ, rearDeckD, frontLipD,
    cutoutW, cutoutD, cutoutBackZ, cutoutFrontZ,
    basinZ, basinW, basinD, basinH, basinFloorY, faucetZ, isDouble
  });

  const matCab = makeMat('mat_sink_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.72, metalness: 0.02,
    microKind: colorway === 'matte_black_walnut' ? 'wood' : 'panel_lines'
  });
  const matToe = makeMat('mat_sink_toekick', 'secondary_trim', {
    color: pal.toeKick, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matStone = makeMat('mat_sink_countertop', 'stone_mineral', {
    color: pal.stone, roughness: 0.36, metalness: 0.04, microKind: 'stone'
  });
  const matBasin = makeMat('mat_sink_basin', 'metal_hardware', {
    color: pal.basin, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matFaucet = makeMat('mat_sink_faucet', 'metal_hardware', {
    color: pal.faucet, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_sink_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matPlumb = makeMat('mat_sink_plumbing', 'metal_hardware', {
    color: pal.plumbing, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.82
  });
  const matSoap = makeMat('mat_sink_soap_ceramic', 'cloth_accent', {
    color: pal.soap, roughness: 0.16, metalness: 0.06
  });
  const matGlow = makeMat('mat_sink_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel_quartz;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sink_cabinet) matByName.mat_sink_cabinet.color.set(p.cabinet);
    if (matByName.mat_sink_toekick) matByName.mat_sink_toekick.color.set(p.toeKick);
    if (matByName.mat_sink_countertop) matByName.mat_sink_countertop.color.set(p.stone);
    if (matByName.mat_sink_basin) matByName.mat_sink_basin.color.set(p.basin);
    if (matByName.mat_sink_faucet) matByName.mat_sink_faucet.color.set(p.faucet);
    if (matByName.mat_sink_board_wood) matByName.mat_sink_board_wood.color.set(p.wood);
    if (matByName.mat_sink_plumbing) matByName.mat_sink_plumbing.color.set(p.plumbing);
    if (matByName.mat_sink_soap_ceramic) matByName.mat_sink_soap_ceramic.color.set(p.soap);
    if (matByName.mat_sink_led_glow) {
      matByName.mat_sink_led_glow.color.set(g);
      setDayEmissive(matByName.mat_sink_led_glow, g, 0.12);
      setNightEmissive(matByName.mat_sink_led_glow, g, 1.45);
    }
  });

  const toeKick = markNamedPart(makeMesh('sink_toekick_plinth', makeRoundedBox(L.cabW - 0.04 * S, L.toeH, L.cabD - 0.08 * S, 0.008 * S, 2, L.smoothEdge), matToe));
  toeKick.position.set(0, L.toeH * 0.5, -0.02 * S);
  animGroup.add(toeKick);

  const toeLedStrip = makeMesh('sink_toekick_led_strip', makeRoundedBox(L.cabW - 0.14 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
  toeLedStrip.position.set(0, L.toeH - 0.008 * S, L.cabD * 0.5 - 0.056 * S);
  animGroup.add(toeLedStrip);

  const cabinetCarcass = markNamedPart(makeMesh(
    'sink_cabinet_carcass',
    makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.036 * S, L.cabD - 0.044 * S, 0.008 * S, { upAxis: '+z' }),
    matCab
  ));
  cabinetCarcass.position.set(0, L.toeH + L.cabH * 0.5, 0);
  animGroup.add(cabinetCarcass);

  const falseFrontH = 0.145 * S;
  const falseFrontY = L.counterBotY - falseFrontH * 0.5 - 0.006 * S;
  const falseDrawerFront = markNamedPart(makeMesh(
    'sink_apron_false_front',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW - 0.024 * S, falseFrontH, 0.024 * S, 0.024 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' })),
    matCab
  ));
  falseDrawerFront.position.set(0, falseFrontY, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(falseDrawerFront);

  const rearServicePanel = markNamedPart(makeMesh(
    'sink_rear_service_panel',
    makeRecessedPanel(L.cabW - 0.08 * S, L.cabH - 0.08 * S, 0.024 * S, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
    matToe
  ));
  rearServicePanel.rotation.y = Math.PI;
  rearServicePanel.position.set(0, L.toeH + L.cabH * 0.5, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearServicePanel);

  const rearCleat = makeMesh('sink_rear_wall_cleat', makeRoundedBox(L.cabW - 0.04 * S, 0.055 * S, 0.022 * S, 0.005 * S, 1, 2.5), matWood);
  rearCleat.position.set(0, L.counterBotY - 0.042 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearCleat);

  const rStub = 0.014 * S;
  const stubGeo = makeLatheProfile([[0, 0], [rStub * 1.45, 0], [rStub * 1.45, 0.010 * S], [rStub, 0.012 * S], [rStub, 0.048 * S], [0, 0.048 * S]], 10);
  for (const [sTag, sx, sy] of [['hot', 0.14 * S, 0.42 * S], ['cold', -0.14 * S, 0.42 * S], ['drain', 0, 0.30 * S]]) {
    const stub = makeMesh(`sink_rear_stub_${sTag}`, stubGeo, sTag === 'drain' ? matPlumb : matFaucet);
    stub.rotation.x = -Math.PI * 0.5;
    stub.position.set(sx, sy, -L.cabD * 0.5 - 0.014 * S);
    animGroup.add(stub);
  }
  stubGeo.dispose();

  const topY = L.counterBotY + L.counterThick * 0.5;
  const wingW = (L.topW - L.cutoutW) * 0.5;
  const counterRearDeck = markNamedPart(makeMesh('sink_counter_rear_deck', makeRoundedBox(L.topW, L.counterThick, L.rearDeckD, 0.008 * S, 2, L.smoothEdge), matStone));
  counterRearDeck.position.set(0, topY, L.topBackZ + L.rearDeckD * 0.5);
  const counterFrontLip = markNamedPart(makeMesh('sink_counter_front_lip', makeRoundedBox(L.topW, L.counterThick, L.frontLipD, 0.008 * S, 2, L.smoothEdge), matStone));
  counterFrontLip.position.set(0, topY, L.topFrontZ - L.frontLipD * 0.5);
  const counterWingL = makeMesh('sink_counter_wing_l', makeRoundedBox(wingW, L.counterThick, L.cutoutD, 0.008 * S, 2, L.smoothEdge), matStone);
  counterWingL.position.set(L.cutoutW * 0.5 + wingW * 0.5, topY, L.basinZ);
  const counterWingR = makeMesh('sink_counter_wing_r', makeRoundedBox(wingW, L.counterThick, L.cutoutD, 0.008 * S, 2, L.smoothEdge), matStone);
  counterWingR.position.set(-L.cutoutW * 0.5 - wingW * 0.5, topY, L.basinZ);
  const backsplash = markNamedPart(makeMesh('sink_counter_backsplash', makeRoundedBox(L.topW - 0.008 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, L.smoothEdge), matStone));
  backsplash.position.set(0, L.counterH + 0.030 * S, L.topBackZ + 0.013 * S);
  animGroup.add(counterRearDeck, counterFrontLip, counterWingL, counterWingR, backsplash);

  const basinShell = markNamedPart(makeMesh(
    'sink_undermount_basin',
    makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.016 * S, L.basinH - 0.018 * S, 0.008 * S, { upAxis: '+y' }),
    matBasin
  ));
  basinShell.position.set(0, L.counterBotY - L.basinH * 0.5 + 0.004 * S, L.basinZ);
  animGroup.add(basinShell);

  const acousticPad = makeMesh('sink_acoustic_underpad', makeRoundedBox(L.basinW * 0.78, 0.012 * S, L.basinD * 0.72, 0.004 * S, 1, 2.5), matToe);
  acousticPad.position.set(0, L.counterBotY - L.basinH - 0.002 * S, L.basinZ);
  animGroup.add(acousticPad);

  const rDrain = 0.044 * S;
  const strainerGeo = makeLatheProfile([
    [0, 0], [rDrain, 0], [rDrain, 0.006 * S], [rDrain * 0.74, 0.006 * S],
    [rDrain * 0.58, -0.012 * S], [0, -0.012 * S]
  ], 14);
  const drainCenterXs = L.isDouble ? [L.cutoutW * 0.25, -L.cutoutW * 0.25] : [0];
  for (const [dIdx, dx] of drainCenterXs.entries()) {
    const strainer = markNamedPart(makeMesh(`sink_drain_strainer_${dIdx + 1}`, strainerGeo, matFaucet));
    strainer.position.set(dx, L.basinFloorY + 0.005 * S, L.basinZ - 0.02 * S);
    const drainCap = makeMesh(`sink_drain_basket_${dIdx + 1}`, new THREE.CylinderGeometry(rDrain * 0.42, rDrain * 0.36, 0.010 * S, 10), matToe);
    drainCap.position.set(dx, L.basinFloorY + 0.004 * S, L.basinZ - 0.02 * S);
    animGroup.add(strainer, drainCap);
  }
  strainerGeo.dispose();

  if (L.isDouble) {
    const dividerWall = markNamedPart(makeMesh(
      'sink_double_bowl_divider',
      bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.basinH - 0.048 * S, L.cutoutD + 0.012 * S, 0.007 * S, 2, L.smoothEdge)),
      matBasin
    ));
    dividerWall.position.set(0, L.basinFloorY + (L.basinH - 0.048 * S) * 0.5 - 0.004 * S, L.basinZ);
    animGroup.add(dividerWall);
  } else {
    const gridW = L.cutoutW - 0.075 * S;
    const gridD = L.cutoutD - 0.075 * S;
    const gridY = L.basinFloorY + 0.012 * S;
    for (let gi = -2; gi <= 2; gi++) {
      const gz = L.basinZ + (gi / 2) * (gridD * 0.44);
      makeStrutBetween(`sink_grid_bar_${gi + 3}`, [-gridW * 0.5, gridY, gz], [gridW * 0.5, gridY, gz], 0.0038 * S, matPlumb, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
    }
    for (const gx of [-gridW * 0.46, gridW * 0.46]) {
      makeStrutBetween(`sink_grid_rail_${gx > 0 ? 'l' : 'r'}`, [gx, gridY, L.basinZ - gridD * 0.46], [gx, gridY, L.basinZ + gridD * 0.46], 0.0042 * S, matPlumb, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
    }
  }

  const faucetBaseGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.014 * S], [0.022 * S, 0.020 * S],
    [0.020 * S, 0.115 * S], [0, 0.115 * S]
  ], 14);
  const faucetBody = markNamedPart(makeMesh('sink_faucet_body', faucetBaseGeo, matFaucet));
  faucetBody.position.set(0, L.counterH - 0.004 * S, L.faucetZ);
  animGroup.add(faucetBody);
  faucetBaseGeo.dispose();

  const faucetLedRing = makeMesh('sink_faucet_led_ring', new THREE.TorusGeometry(0.0215 * S, 0.0032 * S, 8, 18), matGlow, false);
  faucetLedRing.rotation.x = Math.PI * 0.5;
  faucetLedRing.position.set(0, L.counterH + 0.018 * S, L.faucetZ);
  animGroup.add(faucetLedRing);

  const spoutPivot = markNamedPart(mountPivotAtLocal('faucet_spout_pivot', animGroup, [0, L.counterH + 0.105 * S, L.faucetZ], {
    role: 'faucet_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-65, 65] },
    defaultOpenRatio: openAmount
  }));
  const spoutOff = makeOffsetGroup(spoutPivot, 'faucet_spout_offset', { rot: [0, openAmount * 0.38, 0] });

  const rSpout = 0.0115 * S;
  const gooseneckGeo = makeTaperedTube([
    [0, -0.008 * S, 0],
    [0, 0.145 * S, 0.006 * S],
    [0, 0.235 * S, 0.058 * S],
    [0, 0.252 * S, 0.135 * S],
    [0, 0.212 * S, 0.198 * S],
    [0, 0.138 * S, 0.218 * S]
  ], [rSpout * 1.15, rSpout, rSpout, rSpout * 0.96, rSpout * 0.96, rSpout * 1.05], 20, 10, { capEnds: true });
  const gooseneckMesh = markNamedPart(makeMesh('sink_faucet_gooseneck', gooseneckGeo, matFaucet));
  spoutOff.add(gooseneckMesh);
  gooseneckGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, -0.056 * S], [0.018 * S, -0.056 * S], [0.019 * S, -0.044 * S],
    [0.014 * S, -0.008 * S], [0.012 * S, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const sprayNozzle = markNamedPart(makeMesh('sink_faucet_spray_nozzle', nozzleGeo, matFaucet));
  sprayNozzle.position.set(0, 0.138 * S, 0.218 * S);
  sprayNozzle.rotation.x = 0.14;
  spoutOff.add(sprayNozzle);
  nozzleGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('faucet_handle_pivot', animGroup, [-0.022 * S, L.counterH + 0.068 * S, L.faucetZ], {
    role: 'mixer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-28, 0] },
    defaultOpenRatio: openAmount
  }));
  const handleOff = makeOffsetGroup(handlePivot, 'faucet_handle_offset', { rot: [openAmount * 0.28, 0, -openAmount * 0.34] });
  const handleHubGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const handleHub = makeMesh('sink_handle_hub', handleHubGeo, matFaucet);
  handleHub.rotation.z = Math.PI * 0.5;
  handleOff.add(handleHub);
  handleHubGeo.dispose();
  makeStrutBetween('sink_handle_lever', [-0.016 * S, 0, 0], [-0.018 * S, 0.064 * S, 0.012 * S], [0.007 * S, 0.0055 * S], matFaucet, { parent: handleOff, embed: 0.006 * S });

  const matTempBadge = makeCanvasDecal('mat_faucet_temp_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E04848';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.5, w * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A9BFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.66, h * 0.5, w * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('H  C', w * 0.5, h * 0.86, w * 0.84);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.2 });
  mountSurfaceDecal('sink_faucet_temp_decal', faucetBody, matTempBadge, [0.020 * S, 0.020 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const dispenserX = 0.145 * S;
  const pumpBodyGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]], 10);
  const soapPump = markNamedPart(makeMesh('sink_soap_dispenser', pumpBodyGeo, matFaucet));
  soapPump.position.set(dispenserX, L.counterH - 0.004 * S, L.faucetZ + 0.006 * S);
  animGroup.add(soapPump);
  pumpBodyGeo.dispose();
  makeStrutBetween('sink_soap_spout', [dispenserX, L.counterH + 0.056 * S, L.faucetZ + 0.006 * S], [dispenserX, L.counterH + 0.050 * S, L.faucetZ + 0.064 * S], 0.0048 * S, matFaucet, { parent: animGroup, embed: 0.005 * S });

  if (hasWorkstationRack) {
    const boardW = Math.min(0.28 * S, L.cutoutW * 0.38);
    const boardD = L.cutoutD + 0.042 * S;
    const boardX = -L.cutoutW * 0.5 + boardW * 0.5 - 0.008 * S;
    const cuttingBoard = markNamedPart(makeMesh(
      'sink_cutting_board',
      makeRecessedPanel(boardW, 0.024 * S, boardD, 0.018 * S, 0.006 * S, 0.005 * S, { upAxis: '+y' }),
      matWood
    ));
    cuttingBoard.position.set(boardX, L.counterH + 0.011 * S, L.basinZ);
    animGroup.add(cuttingBoard);

    const rackW = Math.min(0.22 * S, L.cutoutW * 0.30);
    const rackX = L.cutoutW * 0.5 - rackW * 0.5 + 0.008 * S;
    const rackY = L.counterH + 0.008 * S;
    for (let ri = -2; ri <= 2; ri++) {
      const rx = rackX + (ri / 2) * (rackW * 0.42);
      makeStrutBetween(`sink_drying_rod_${ri + 3}`, [rx, rackY, L.cutoutBackZ - 0.012 * S], [rx, rackY, L.cutoutFrontZ + 0.012 * S], 0.0052 * S, matPlumb, { parent: animGroup, embed: 0.004 * S, radialSeg: 8 });
    }
    for (const [eTag, ez] of [['b', L.cutoutBackZ - 0.012 * S], ['f', L.cutoutFrontZ + 0.012 * S]]) {
      const rail = makeMesh(`sink_drying_end_${eTag}`, makeRoundedBox(rackW + 0.016 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4), matToe);
      rail.position.set(rackX, rackY, ez);
      animGroup.add(rail);
    }

    const rBottle = 0.032 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle * 1.04, 0.055 * S], [rBottle * 0.72, 0.115 * S],
      [rBottle * 0.34, 0.132 * S], [rBottle * 0.34, 0.155 * S], [0, 0.155 * S]
    ], 12);
    const soapBottle = makeMesh('sink_dish_soap_bottle', bottleGeo, matSoap);
    soapBottle.position.set(-L.topW * 0.5 + 0.072 * S, L.counterH - 0.002 * S, L.faucetZ + 0.006 * S);
    soapBottle.rotation.y = (rand() - 0.5) * 0.18;
    animGroup.add(soapBottle);
    bottleGeo.dispose();
  }

  const rPipe = 0.018 * S;
  const ptrapMainGeo = makeTaperedTube([
    [0, L.basinFloorY - 0.018 * S, L.basinZ - 0.02 * S],
    [0, L.basinFloorY - 0.165 * S, L.basinZ - 0.02 * S],
    [0, L.basinFloorY - 0.215 * S, L.basinZ - 0.065 * S],
    [0, L.basinFloorY - 0.195 * S, L.basinZ - 0.125 * S],
    [0, L.basinFloorY - 0.135 * S, L.basinZ - 0.165 * S],
    [0, L.basinFloorY - 0.135 * S, -L.cabD * 0.5 + 0.036 * S]
  ], rPipe, 20, 10, { capEnds: true });
  const ptrapMesh = markNamedPart(makeMesh('sink_under_ptrap', ptrapMainGeo, matPlumb));
  animGroup.add(ptrapMesh);
  ptrapMainGeo.dispose();

  if (L.isDouble) {
    for (const [bIdx, bx] of drainCenterXs.entries()) {
      const branchGeo = makeTaperedTube([
        [bx, L.basinFloorY - 0.015 * S, L.basinZ - 0.02 * S],
        [bx, L.basinFloorY - 0.085 * S, L.basinZ - 0.02 * S],
        [0, L.basinFloorY - 0.095 * S, L.basinZ - 0.02 * S]
      ], rPipe * 0.85, 12, 8, { capEnds: true });
      animGroup.add(makeMesh(`sink_under_branch_${bIdx + 1}`, branchGeo, matPlumb));
      branchGeo.dispose();
    }
  }

  for (const [vTag, vx] of [['hot', 0.14 * S], ['cold', -0.14 * S]]) {
    const valve = makeMesh(`sink_shutoff_valve_${vTag}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.5), matFaucet);
    valve.position.set(vx, 0.42 * S, -L.cabD * 0.5 + 0.056 * S);
    animGroup.add(valve);
    const flexGeo = makeTaperedTube([
      [vx, 0.43 * S, -L.cabD * 0.5 + 0.068 * S],
      [vx * 0.68, 0.58 * S, L.faucetZ + 0.02 * S],
      [vx * 0.12, L.counterBotY + 0.004 * S, L.faucetZ]
    ], 0.0065 * S, 12, 6, { capEnds: true });
    animGroup.add(makeMesh(`sink_supply_line_${vTag}`, flexGeo, matPlumb));
    flexGeo.dispose();
  }

  const caddyTray = makeMesh('sink_under_caddy_tray', makeRecessedPanel(L.cabW * 0.36, 0.068 * S, 0.24 * S, 0.012 * S, 0.052 * S, 0.005 * S, { upAxis: '+y' }), matWood);
  caddyTray.position.set(L.cabW * 0.20, L.toeH + 0.036 * S + 0.034 * S, 0.05 * S);
  animGroup.add(caddyTray);

  const doorH = L.cabH - falseFrontH - 0.024 * S;
  const doorW = (L.cabW - 0.036 * S) * 0.5;
  const doorY = L.toeH + 0.012 * S + doorH * 0.5;
  const doorZ = L.cabD * 0.5 + 0.010 * S;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.cabW * 0.5 - 0.014 * S);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorY, doorZ], {
      role: 'cabinet_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * 1.42, 0] });

    const leafPanel = markNamedPart(makeMesh(
      `sink_door_panel_${tag}`,
      bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, 0.024 * S, 0.038 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' })),
      matCab
    ));
    leafPanel.position.set(-sgn * doorW * 0.5, 0, 0);
    doorOff.add(leafPanel);

    const pullX = -sgn * (doorW - 0.036 * S);
    const pullBar = makeMesh(`sink_door_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.135 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matFaucet);
    pullBar.position.set(pullX, doorH * 0.24, 0.028 * S);
    doorOff.add(pullBar);
    for (const py of [doorH * 0.24 - 0.048 * S, doorH * 0.24 + 0.048 * S]) {
      makeStrutBetween(`sink_pull_post_${tag}_${py > doorH * 0.24 ? 't' : 'b'}`, [pullX, py, 0.006 * S], [pullX, py, 0.028 * S], 0.0052 * S, matFaucet, { parent: doorOff, embed: 0.004 * S });
    }
  }

  addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.02 * S, L.basinZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
  addSocket('slot_1', animGroup, [-L.cabW * 0.20, L.toeH + 0.038 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, { name: 'col_sink_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });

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