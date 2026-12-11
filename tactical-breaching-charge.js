// Asset: tactical_breaching_charge | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted tactical breaching charge with articulated arming lever, recessed LCD telemetry bay,
// twin strapped charge blocks, detonator core_pivot, and optional asymmetric comms antenna.

export const meta = {
  id: 'tactical_breaching_charge',
  name: 'Tactical Breaching Charge',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'armed_state_toggle', 'customizable_colorway'],
  sceneTags: ['tactical', 'breaching', 'charge', 'trigger', 'gadget', 'military', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front recessed bay anchor for status VFX or tactical module attachments',
    top_stack: 'Top frame mount above the carry handle for beacons or small props',
    slot_1: 'Arming lever tip anchor for hand interaction or trigger spark VFX',
    wall_mount: 'Rear magnetic mounting plane flush against doors or walls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spec_ops_olive',
      options: ['spec_ops_olive', 'hazard_rescue', 'cyber_breach']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chargeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasCommsAntenna: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spec-Ops Breacher',
      values: { colorway: 'spec_ops_olive', accentColor: '', chargeWidth: 0.46, hasCommsAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Entry Charge',
      values: { colorway: 'hazard_rescue', accentColor: '', chargeWidth: 0.36, hasCommsAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Door Buster',
      values: { colorway: 'cyber_breach', accentColor: '', chargeWidth: 0.58, hasCommsAntenna: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Armed Night Breach',
      values: { colorway: 'cyber_breach', accentColor: '#FF3B6B', chargeWidth: 0.48, hasCommsAntenna: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Rescue Cutter',
      values: { colorway: 'hazard_rescue', accentColor: '#FF9E2C', chargeWidth: 0.52, hasCommsAntenna: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'remote_detonator_fob',
    'tactical_door_jammer',
    'reinforced_breach_door',
    'ammo_equipment_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spec_ops_olive', 'hazard_rescue', 'cyber_breach'], 'spec_ops_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chargeWidth = clamp(options.chargeWidth, 0.36, 0.58, 0.46);
  const hasCommsAntenna = options.hasCommsAntenna !== undefined ? Boolean(options.hasCommsAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chargeWidth, hasCommsAntenna, openAmount, nightMode, scale: scaleVal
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
    spec_ops_olive: {
      body: '#4A5745',
      block: '#363E34',
      rubber: '#262B31',
      strap: '#6E5A3E',
      metal: '#5A636E',
      brass: '#D4A24C',
      lever: '#D93B3B',
      led: '#FF3B30',
      screenFg: '#4ADE80'
    },
    hazard_rescue: {
      body: '#D98E2B',
      block: '#3A414A',
      rubber: '#252930',
      strap: '#2F3640',
      metal: '#6B7480',
      brass: '#E2B659',
      lever: '#E63946',
      led: '#FF9E2C',
      screenFg: '#FBBF24'
    },
    cyber_breach: {
      body: '#353C4A',
      block: '#252A36',
      rubber: '#1C2029',
      strap: '#48556A',
      metal: '#8A96A8',
      brass: '#C99B49',
      lever: '#E03E68',
      led: '#00E5FF',
      screenFg: '#38BDF8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.spec_ops_olive;
  const ledHex = resolveHex(accentColor, pal.led);
  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const S = scaleVal;
  const bodyW = chargeWidth * S;
  const bodyH = 0.56 * S;
  const backPadD = 0.014 * S;
  const backPlateD = 0.022 * S;
  const chassisD = 0.098 * S;
  const chassisZ = backPadD + backPlateD * 0.55 + chassisD * 0.5;
  const chassisFrontZ = chassisZ + chassisD * 0.5;
  const recessDepth = 0.032 * S;
  const recessFloorZ = chassisFrontZ - recessDepth;
  const blockW = Math.max(0.088 * S, bodyW * 0.22);
  const blockH = bodyH * 0.64;
  const blockD = 0.084 * S;
  const blockX = bodyW * 0.5 - blockW * 0.44;
  const blockZ = chassisZ + chassisD * 0.24;
  const centerBayW = Math.max(0.14 * S, bodyW - blockW * 2.0 - 0.048 * S);
  const lcdY = bodyH * 0.72;
  const coreY = bodyH * 0.48;
  const leverY = bodyH * 0.25;
  const handleRise = 0.068 * S;

  const L = strictLayout({
    S, bodyW, bodyH, backPadD, backPlateD, chassisD,
    chassisZ, chassisFrontZ, recessDepth, recessFloorZ,
    blockW, blockH, blockD, blockX, blockZ, centerBayW,
    lcdY, coreY, leverY, handleRise, hasCommsAntenna
  });

  const matBody = makeMat('mat_charge_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.05,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBlock = makeMat('mat_charge_block', 'primary_surface', {
    color: pal.block, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_charge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_charge_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_charge_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_charge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLever = makeMat('mat_charge_lever', 'secondary_trim', {
    color: pal.lever, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_charge_glass', 'glass_clear', {
    color: '#9ADCF4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_charge_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spec_ops_olive;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_charge_body) matByName.mat_charge_body.color.set(p.body);
    if (matByName.mat_charge_block) matByName.mat_charge_block.color.set(p.block);
    if (matByName.mat_charge_rubber) matByName.mat_charge_rubber.color.set(p.rubber);
    if (matByName.mat_charge_strap) matByName.mat_charge_strap.color.set(p.strap);
    if (matByName.mat_charge_metal) matByName.mat_charge_metal.color.set(p.metal);
    if (matByName.mat_charge_brass) matByName.mat_charge_brass.color.set(p.brass);
    if (matByName.mat_charge_lever) matByName.mat_charge_lever.color.set(p.lever);
    if (matByName.mat_charge_led) {
      matByName.mat_charge_led.color.set(gHex);
      setDayEmissive(matByName.mat_charge_led, gHex, 0.35);
      setNightEmissive(matByName.mat_charge_led, gHex, 1.55);
    }
  });

  // 1. Rear magnetic mounting plate & suction clamp pads (flush at z = 0)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.bodyH + 0.018 * S, L.backPlateD, 0.012 * S, 2, sm));
  const backPlate = markNamedPart(makeMesh('charge_backplate', backPlateGeo, matMetal));
  backPlate.position.set(0, L.bodyH * 0.5, L.backPadD + L.backPlateD * 0.5 - 0.004 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rearGelGeo = makeRoundedBox(L.bodyW * 0.56, L.bodyH * 0.52, L.backPadD * 0.85, 0.010 * S, 2, sm);
  const rearGel = makeMesh('charge_rear_gel_pad', rearGelGeo, matRubber);
  rearGel.position.set(0, L.bodyH * 0.5, L.backPadD * 0.58);
  animGroup.add(rearGel);
  rearGelGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, L.backPadD * 0.55],
    [0.028 * S, L.backPadD],
    [0, L.backPadD]
  ], 14);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.chassisD + 0.018 * S, 0.010 * S, 2, sm));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const pad = makeMesh(`charge_mag_pad_${tag}`, padGeo, matRubber);
      pad.rotation.x = Math.PI * 0.5;
      pad.position.set(sx * (L.bodyW * 0.5 - 0.026 * S), L.bodyH * 0.5 + sy * (L.bodyH * 0.5 - 0.028 * S), 0);
      animGroup.add(pad);

      const guard = makeMesh(`charge_corner_guard_${tag}`, cornerGuardGeo, matMetal);
      guard.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyH * 0.5 + sy * (L.bodyH * 0.5 - 0.014 * S), L.chassisZ + 0.002 * S);
      animGroup.add(guard);

      const rivet = makeMesh(`charge_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyH * 0.5 + sy * (L.bodyH * 0.5 - 0.012 * S), L.chassisFrontZ + 0.010 * S);
      animGroup.add(rivet);
    }
  }
  padGeo.dispose();
  cornerGuardGeo.dispose();

  // Rear heatsink ribs for back_34 visual richness
  const ribGeo = makeRoundedBox(L.bodyW * 0.42, 0.012 * S, 0.009 * S, 0.003 * S, 1, 2.5);
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`charge_rear_rib_${ri + 1}`, ribGeo, matMetal);
    rib.position.set(0, L.bodyH * (0.36 + ri * 0.14), L.backPadD * 0.35);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Main recessed armored chassis (+Z open control bay)
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.chassisD, 0.038 * S, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('charge_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyH * 0.5, L.chassisZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 3. Twin shaped-charge blocks + braided cinch straps + brass buckles
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.014 * S, 2, sm, 0.96));
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const strapW = L.blockW + 0.014 * S;
  const strapD = L.blockD + 0.014 * S;
  const strapBandGeo = makeRoundedBox(strapW, 0.026 * S, strapD, 0.006 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const blk = markNamedPart(makeMesh(`charge_block_${side}`, blockGeo, matBlock));
    blk.position.set(sx * L.blockX, L.bodyH * 0.52, L.blockZ);
    animGroup.add(blk);

    for (const [si, syFrac] of [[1, 0.34], [2, 0.70]]) {
      const syPos = L.bodyH * syFrac;
      const strap = makeMesh(`charge_strap_${side}_${si}`, strapBandGeo, matStrap);
      strap.position.set(sx * L.blockX, syPos, L.blockZ);
      animGroup.add(strap);

      const buckle = makeMesh(`charge_buckle_${side}_${si}`, buckleGeo, matBrass);
      buckle.position.set(sx * L.blockX, syPos, L.blockZ + strapD * 0.5 + 0.004 * S);
      animGroup.add(buckle);
    }
  }
  blockGeo.dispose();
  strapBandGeo.dispose();
  buckleGeo.dispose();

  // 4. Upper recessed digital LCD status screen + protective glass
  const lcdW = L.centerBayW * 0.94;
  const lcdH = 0.088 * S;
  const lcdBackingGeo = makeRoundedBox(lcdW, lcdH, 0.016 * S, 0.005 * S, 1, 2.5);
  const lcdBacking = markNamedPart(makeMesh('charge_lcd_module', lcdBackingGeo, matRubber));
  lcdBacking.position.set(0, L.lcdY, L.recessFloorZ + 0.008 * S);
  animGroup.add(lcdBacking);
  lcdBackingGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_charge_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.screenFg;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    const labelText = openAmount > 0.35 ? 'ARMED 03.0s' : 'STBY CH-04';
    ctx2d.fillText(labelText, 28, h * 0.38, w - 56);
    for (let bi = 0; bi < 7; bi++) {
      ctx2d.fillStyle = bi < 5 ? pal.screenFg : '#EF4444';
      ctx2d.fillRect(28 + bi * 32, h * 0.64, 22, 24);
    }
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SYNC OK', w - 28, h * 0.72, 160);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: pal.screenFg,
    emissiveIntensity: nightMode ? 0.85 : 0.28,
    dayEmissive: pal.screenFg,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.screenFg,
    nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('charge_lcd_decal', lcdBacking, matLcdDecal, [lcdW * 0.88, lcdH * 0.82], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(lcdW * 0.96, lcdH * 0.92, 0.006 * S, 0.002 * S, 1, 2.2);
  const lcdGlass = makeMesh('charge_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(0, L.lcdY, L.recessFloorZ + 0.025 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  // 5. Central blasting-cap detonator manifold (core_pivot) + braided lead cables
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.recessFloorZ + 0.014 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const octPts = [];
  const rCoreOct = 0.044 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * rCoreOct, Math.sin(a) * rCoreOct]);
  }
  const coreCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.024 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const coreCollar = makeMesh('charge_core_collar', coreCollarGeo, matMetal);
  coreCollar.position.set(0, 0, 0);
  corePivot.add(coreCollar);
  coreCollarGeo.dispose();

  const coreDomeGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.014 * S],
    [0.020 * S, 0.024 * S],
    [0, 0.028 * S]
  ], 16);
  const coreDome = makeMesh('charge_core_dome', coreDomeGeo, matBrass);
  coreDome.rotation.x = Math.PI * 0.5;
  coreDome.position.set(0, 0, 0.012 * S);
  corePivot.add(coreDome);
  coreDomeGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.023 * S, 0.0055 * S, 8, 18);
  const coreRing = makeMesh('charge_core_led_ring', coreRingGeo, matLed, false);
  coreRing.position.set(0, 0, 0.026 * S);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const rCable = 0.0075 * S;
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cableGeo = makeTaperedTube([
      [sx * 0.032 * S, L.coreY, L.recessFloorZ + 0.022 * S],
      [sx * (L.blockX * 0.45), L.coreY + 0.022 * S, L.recessFloorZ + 0.038 * S],
      [sx * (L.blockX * 0.78), L.coreY + 0.012 * S, L.blockZ + 0.016 * S],
      [sx * (L.blockX - L.blockW * 0.12), L.coreY - 0.004 * S, L.blockZ]
    ], rCable, 14, 8);
    const cable = makeMesh(`charge_det_cable_${side}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 6. Articulated arming lever (lever_pivot -> lever_offset)
  const leverW = Math.min(L.centerBayW * 0.78, 0.14 * S);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.recessFloorZ + 0.018 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.032 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const clevis = makeMesh(`charge_lever_clevis_${side}`, clevisGeo, matMetal);
    clevis.position.set(sx * (leverW * 0.5 + 0.004 * S), L.leverY, L.recessFloorZ + 0.012 * S);
    animGroup.add(clevis);

    const arm = makeStrutBetween(
      `charge_lever_arm_${side}`,
      [sx * (leverW * 0.42), 0, 0],
      [sx * (leverW * 0.42), 0.012 * S, 0.068 * S],
      0.0075 * S,
      matMetal,
      { embed: 0.006 * S, parent: leverOffset }
    );
    void arm;
  }
  clevisGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(leverW + 0.012 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, sm));
  const leverGrip = markNamedPart(makeMesh('charge_lever_grip', leverGripGeo, matLever));
  leverGrip.position.set(0, 0.012 * S, 0.072 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Twin side status LEDs flanking the lever bay
  const ledDotGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const dot = makeMesh(`charge_status_led_${sx > 0 ? 'l' : 'r'}`, ledDotGeo, matLed, false);
    dot.position.set(sx * (L.centerBayW * 0.42), L.coreY - 0.082 * S, L.recessFloorZ + 0.008 * S);
    animGroup.add(dot);
  }
  ledDotGeo.dispose();

  // 7. Lower hazard stencil plate
  const chinW = L.centerBayW * 0.96;
  const chinH = 0.054 * S;
  const chinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(chinW, chinH, 0.016 * S, 0.005 * S, 1, 2.5));
  const chinPlate = markNamedPart(makeMesh('charge_hazard_plate', chinPlateGeo, matMetal));
  chinPlate.position.set(0, 0.052 * S, L.chassisFrontZ + 0.004 * S);
  animGroup.add(chinPlate);
  chinPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_charge_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAB308';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#18181B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#18181B';
    ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLAST FACE', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.08 });
  mountSurfaceDecal('charge_hazard_stencil', chinPlate, matHazardDecal, [chinW * 0.90, chinH * 0.80], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 8. Top deployment carry handle (embedded into top chassis shoulders)
  const rHandle = 0.011 * S;
  const handleSpan = L.bodyW * 0.34;
  const handleGeo = makeTaperedTube([
    [-handleSpan, L.bodyH - 0.014 * S, L.chassisZ],
    [-handleSpan, L.bodyH + L.handleRise * 0.82, L.chassisZ],
    [-handleSpan * 0.68, L.bodyH + L.handleRise, L.chassisZ],
    [handleSpan * 0.68, L.bodyH + L.handleRise, L.chassisZ],
    [handleSpan, L.bodyH + L.handleRise * 0.82, L.chassisZ],
    [handleSpan, L.bodyH - 0.014 * S, L.chassisZ]
  ], rHandle, 22, 10);
  const handleMesh = markNamedPart(makeMesh('charge_carry_handle', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleGripGeo = makeRoundedBox(handleSpan * 1.12, 0.030 * S, 0.032 * S, 0.010 * S, 2, sm);
  const handleGrip = makeMesh('charge_handle_grip', handleGripGeo, matRubber);
  handleGrip.position.set(0, L.bodyH + L.handleRise, L.chassisZ);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // 9. Optional asymmetric top-right comms receiver & stub antenna (structure knob)
  if (L.hasCommsAntenna) {
    const antX = -L.bodyW * 0.36;
    const antPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.068 * S, 0.008 * S, 2, sm));
    const antPod = markNamedPart(makeMesh('charge_comms_pod', antPodGeo, matMetal));
    antPod.position.set(antX, L.bodyH + 0.012 * S, L.chassisZ);
    animGroup.add(antPod);
    antPodGeo.dispose();

    const antMastGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.014 * S, 0.018 * S],
      [0.009 * S, 0.022 * S],
      [0.007 * S, 0.145 * S],
      [0.011 * S, 0.155 * S],
      [0, 0.168 * S]
    ], 12);
    const antMast = markNamedPart(makeMesh('charge_comms_antenna', antMastGeo, matRubber));
    antMast.position.set(antX, L.bodyH + 0.028 * S, L.chassisZ);
    animGroup.add(antMast);
    antMastGeo.dispose();

    const antCollarGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const antCollar = makeMesh('charge_comms_collar', antCollarGeo, matBrass);
    antCollar.position.set(antX, L.bodyH + 0.026 * S, L.chassisZ);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const antTip = makeMesh('charge_comms_beacon', rivetGeo, matLed, false);
    antTip.position.set(antX, L.bodyH + 0.196 * S, L.chassisZ);
    animGroup.add(antTip);
  }
  rivetGeo.dispose();

  // 10. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.coreY, L.recessFloorZ + 0.042 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH + L.handleRise + 0.018 * S, L.chassisZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, 0.012 * S, 0.088 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.bodyH * 0.5, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_charge_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}