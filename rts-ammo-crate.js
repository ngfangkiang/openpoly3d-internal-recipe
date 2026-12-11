// Asset: rts_ammo_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rts_ammo_crate',
  name: 'RTS Tactical Ammo Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['rts', 'military', 'ammo', 'crate', 'supply', 'tactical', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed ammo bay for munition racks, power cells, or supply pickups',
    slot_1: 'Left interior bay slot for spare magazines or tactical gear',
    slot_2: 'Right interior bay slot for spare magazines or tactical gear',
    top_stack: 'Top center of armored lid for stacking secondary crates or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_spec']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.76,
      max: 1.32,
      step: 0.04
    },
    hasAmmoLoad: {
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
      label: 'Standard Olive Supply Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 1.04, hasAmmoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Case',
      values: { colorway: 'arctic_spec', accentColor: '', crateWidth: 0.76, hasAmmoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Artillery Munitions Box',
      values: { colorway: 'desert_tan', accentColor: '', crateWidth: 1.32, hasAmmoLoad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active Supply Drop',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', crateWidth: 1.08, hasAmmoLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Tactical Footlocker',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', crateWidth: 1.20, hasAmmoLoad: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rts_fuel_drum_cluster',
    'rts_sandbag_barricade',
    'rts_supply_drop_pod',
    'rts_comms_relay_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_spec'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.32, 1.04);
  const hasAmmoLoad = options.hasAmmoLoad !== undefined ? Boolean(options.hasAmmoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasAmmoLoad, openAmount, nightMode, scale: scaleVal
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
    olive_drab:  { body: '#4D5D41', frame: '#343B44', hardware: '#9AA6B4', hazard: '#E5A924', foam: '#282D34', brass: '#D9A742', tip: '#C85A32', led: '#38E56B' },
    desert_tan:  { body: '#B5986B', frame: '#443C34', hardware: '#A5AEBA', hazard: '#E88B28', foam: '#2E2B27', brass: '#DEB04A', tip: '#B84A2D', led: '#FF9E2C' },
    arctic_spec: { body: '#8D9AA6', frame: '#2E3742', hardware: '#BCC7D4', hazard: '#F0B429', foam: '#252B33', brass: '#CFA244', tip: '#C44536', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const skidH = 0.055 * S;
  const wallT = 0.052 * S;
  const recessD = baseH * 0.74;
  const lidH = 0.115 * S;
  const lidCrownH = 0.032 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.15;
  const innerD = baseD - wallT * 2.15;
  const cavityFloorY = skidH + baseH - recessD;
  const latchOffsetX = baseW * 0.27;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, recessD, lidH, lidCrownH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, latchOffsetX
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_crate_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.44, metalness: 0.10
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.02
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTip = makeMat('mat_ammo_tip', 'secondary_trim', {
    color: pal.tip, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const activeLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_crate_hazard) matByName.mat_crate_hazard.color.set(p.hazard);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_tip) matByName.mat_ammo_tip.color.set(p.tip);
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(activeLed);
      setDayEmissive(matByName.mat_crate_led, activeLed, 0.22);
      setNightEmissive(matByName.mat_crate_led, activeLed, 1.45);
    }
  });

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.baseD * 0.96, 0.012 * S, 2, smooth));
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`crate_skid_${sIdx === 0 ? 'r' : 'l'}`, skidGeo, matFrame);
    skid.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.24 * S, L.skidH * 0.52, 0.075 * S, 0.008 * S, 1, smooth));
  for (const [cIdx, sz] of [-1, 1].entries()) {
    const tie = makeMesh(`crate_skid_tie_${cIdx === 0 ? 'b' : 'f'}`, crossTieGeo, matFrame);
    tie.position.set(0, L.skidH * 0.72, sz * (L.baseD * 0.34));
    animGroup.add(tie);
  }
  crossTieGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.014 * S, 0.068 * S, 0.012 * S, 2, smooth));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_corner_${tag}`, cornerGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(bumper);

      for (const [rIdx, ry] of [0.22, 0.80].entries()) {
        const rivet = makeMesh(`crate_rivet_${tag}_${rIdx + 1}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.skidH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, smooth));
  for (const [fIdx, sz] of [-1, 1].entries()) {
    const rail = makeMesh(`crate_bumper_rail_${fIdx === 0 ? 'b' : 'f'}`, railGeo, matFrame);
    rail.position.set(0, L.skidH + 0.055 * S, sz * (L.baseD * 0.5 + 0.009 * S));
    animGroup.add(rail);
  }
  railGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.72, 0.024 * S, 0.007 * S, 1, smooth));
  for (const [bIdx, bx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const rib = makeMesh(`crate_rear_rib_${bIdx + 1}`, rearRibGeo, matFrame);
    rib.position.set(bx, L.skidH + L.baseH * 0.54, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [lIdx, sz] of [-1, 1].entries()) {
      const lug = makeMesh(`crate_handle_lug_${sideTag}_${lIdx + 1}`, lugGeo, matFrame);
      lug.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.56, sz * 0.105 * S);
      animGroup.add(lug);
    }
    const gripPts = [
      [sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.56, -0.105 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.50, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.052 * S), L.skidH + L.baseH * 0.49, 0.0],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.50, 0.095 * S],
      [sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.56, 0.105 * S]
    ];
    const handleGeo = makeTaperedTube(gripPts, 0.011 * S, 14, 8, { profile: 'round' });
    const handle = markNamedPart(makeMesh(`crate_handle_${sideTag}`, handleGeo, matHardware));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  lugGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.105 * S, 0.026 * S, 0.007 * S, 1, smooth));
  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, smooth));
  for (const [lIdx, lx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const lTag = lIdx === 0 ? 'r' : 'l';
    const housing = makeMesh(`crate_latch_base_${lTag}`, latchHousingGeo, matFrame);
    housing.position.set(lx, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(housing);

    const lever = makeMesh(`crate_latch_clasp_${lTag}`, latchLeverGeo, matHazard);
    lever.position.set(lx, L.lidHingeY - 0.070 * S, L.baseD * 0.5 + 0.024 * S);
    animGroup.add(lever);
  }
  latchHousingGeo.dispose();
  latchLeverGeo.dispose();

  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.052 * S, 0.026 * S, 0.007 * S, 1, smooth));
  const statusBezel = markNamedPart(makeMesh('crate_status_bezel', statusBezelGeo, matFrame));
  statusBezel.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.092 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('crate_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 18);
      ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 22, w - 12, h - 28);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO 30MM', w * 0.5, h * 0.54, w - 30);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('RTS SUPPLY // EXPLOSIVE', w * 0.5, h * 0.82, w - 30);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.42, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const foamGeo = makeRoundedBox(L.innerW * 0.96, 0.036 * S, L.innerD * 0.94, 0.008 * S, 1, 2.2);
  const foamMesh = markNamedPart(makeMesh('crate_foam_liner', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  if (hasAmmoLoad) {
    const cradleGeo = makeRoundedBox(L.innerW * 0.92, 0.056 * S, 0.034 * S, 0.006 * S, 1, 2.2);
    for (const [cIdx, cz] of [-L.innerD * 0.24, L.innerD * 0.24].entries()) {
      const cradle = makeMesh(`crate_ammo_cradle_${cIdx + 1}`, cradleGeo, matFoam);
      cradle.position.set(0, L.cavityFloorY + 0.048 * S, cz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const rShell = Math.min(0.044 * S, L.innerW / 9.8);
    const shellLen = L.innerD * 0.78;
    const casingLen = shellLen * 0.68;
    const casingGeo = makeLatheProfile([
      [0, -shellLen * 0.5],
      [rShell * 1.04, -shellLen * 0.5],
      [rShell * 1.04, -shellLen * 0.46],
      [rShell * 0.94, -shellLen * 0.45],
      [rShell, -shellLen * 0.42],
      [rShell * 0.98, -shellLen * 0.5 + casingLen * 0.85],
      [rShell * 0.84, -shellLen * 0.5 + casingLen],
      [0, -shellLen * 0.5 + casingLen]
    ], 12);
    const tipGeo = makeLatheProfile([
      [0, -shellLen * 0.5 + casingLen - 0.008 * S],
      [rShell * 0.84, -shellLen * 0.5 + casingLen - 0.008 * S],
      [rShell * 0.82, -shellLen * 0.5 + casingLen + shellLen * 0.12],
      [rShell * 0.52, -shellLen * 0.5 + casingLen + shellLen * 0.24],
      [rShell * 0.18, shellLen * 0.48],
      [0, shellLen * 0.5]
    ], 12);

    const pitchX = rShell * 2.18;
    const yRow1 = L.cavityFloorY + 0.036 * S + rShell;
    const yRow2 = yRow1 + rShell * Math.sqrt(3);
    const shellSlots = [
      [-1.5 * pitchX, yRow1], [-0.5 * pitchX, yRow1], [0.5 * pitchX, yRow1], [1.5 * pitchX, yRow1],
      [-1.0 * pitchX, yRow2], [0.0, yRow2], [1.0 * pitchX, yRow2]
    ];

    for (const [idx, [sx, sy]] of shellSlots.entries()) {
      const shellCasing = makeMesh(`crate_shell_casing_${idx + 1}`, casingGeo, matBrass);
      shellCasing.rotation.x = Math.PI * 0.5;
      shellCasing.position.set(sx, sy, 0);
      animGroup.add(shellCasing);

      const shellTip = makeMesh(`crate_shell_tip_${idx + 1}`, tipGeo, matTip);
      shellTip.rotation.x = Math.PI * 0.5;
      shellTip.position.set(sx, sy, 0);
      animGroup.add(shellTip);
    }
    casingGeo.dispose();
    tipGeo.dispose();
  }

  const rHinge = 0.017 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.088 * S, 8);
  for (const [hIdx, hx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const barrel = makeMesh(`crate_hinge_barrel_${hIdx + 1}`, hingeBarrelGeo, matHardware);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW * 1.015, L.baseW * 0.94, L.lidH,
    L.baseD * 1.015, L.baseD * 0.94, L.lidCrownH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.014 * S,
    L.baseD * 1.032, L.baseD * 0.96, L.lidCrownH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const band = makeMesh(`crate_lid_band_${bIdx + 1}`, lidBandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const stackPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_lid_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackPadGeo, matFrame);
      pad.position.set(
        sx * (L.baseW * 0.39),
        L.lidH + L.lidCrownH * 0.72,
        L.baseD * 0.5 + sz * (L.baseD * 0.34)
      );
      lidOffset.add(pad);
    }
  }
  stackPadGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.024 * S, 0.006 * S, 1, smooth));
  for (const [cIdx, cx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const catchHook = makeMesh(`crate_lid_catch_${cIdx + 1}`, catchGeo, matHardware);
    catchHook.position.set(cx, 0.028 * S, L.baseD + 0.014 * S);
    lidOffset.add(catchHook);
  }
  catchGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04 // AMMO', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('STACK MAX 3 HIGH', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('crate_lid_top_stencil', lidMesh, matTopStencil, [L.baseW * 0.38, L.baseD * 0.36], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidCrownH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rts_ammo_crate',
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