// Asset: sealed_supply_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized heavy-duty hermetic supply case with hollow recessed cavity, hinged lid, cam latches & interior kit

export const meta = {
  id: 'sealed_supply_box',
  name: 'Sealed Supply Box',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['supply', 'box', 'crate', 'sealed', 'container', 'storage', 'prop', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hermetic cavity for supply drops, tools, or glowing resource pickups',
    top_stack: 'Top deck center of closed lid for stacking secondary crates or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_expedition',
      options: ['olive_expedition', 'hazard_rescue', 'arctic_medical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.18,
      step: 0.05
    },
    hasSupplyKit: {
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
      label: 'Expedition Supply Case',
      values: { colorway: 'olive_expedition', accentColor: '', boxWidth: 0.88, hasSupplyKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Med Case',
      values: { colorway: 'arctic_medical', accentColor: '', boxWidth: 0.68, hasSupplyKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Rescue Supply Crate',
      values: { colorway: 'hazard_rescue', accentColor: '', boxWidth: 1.18, hasSupplyKit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Beacon Supply Case',
      values: { colorway: 'olive_expedition', accentColor: '#00E5FF', boxWidth: 0.92, hasSupplyKit: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cargo Case',
      values: { colorway: 'hazard_rescue', accentColor: '#FF9E2C', boxWidth: 1.08, hasSupplyKit: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pressurized_supply_canister',
    'field_ration_pack',
    'heavy_cargo_pallet',
    'electronic_padlock_seal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_expedition', 'hazard_rescue', 'arctic_medical'], 'olive_expedition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.68, 1.18, 0.88);
  const hasSupplyKit = options.hasSupplyKit !== undefined ? Boolean(options.hasSupplyKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSupplyKit, openAmount, nightMode, scale: scaleVal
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
    olive_expedition: { body: '#4B5D46', bumper: '#2A2F36', metal: '#B8C4D0', accent: '#E6A136', led: '#3FB950', stencil: '#F2E8CF' },
    hazard_rescue:    { body: '#D4732A', bumper: '#24282E', metal: '#AEB9C6', accent: '#363E48', led: '#FF9E2C', stencil: '#FFF6E5' },
    arctic_medical:   { body: '#DCE4EC', bumper: '#3A4654', metal: '#9AA7B6', accent: '#C93B4B', led: '#00E5FF', stencil: '#2C3744' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_expedition;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.54 * S;
  const footH = 0.028 * S;
  const gasketH = 0.016 * S;
  const lidH = 0.116 * S;
  const wallT = 0.044 * S;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidHingeY = footH + baseH + gasketH * 0.5;
  const lidHingeZ = -baseD * 0.5;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, gasketH, lidH, wallT,
    innerW, innerD, cavityDepth, cavityFloorY, lidHingeY, lidHingeZ, smoothK
  });

  const matBody = makeMat('mat_supply_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.05,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBumper = makeMat('mat_supply_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_supply_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_supply_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFoam = makeMat('mat_supply_foam', 'secondary_trim', {
    color: '#232830', roughness: 0.90, metalness: 0.0
  });
  const matLed = makeMat('mat_supply_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_expedition;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_supply_body) matByName.mat_supply_body.color.set(p.body);
    if (matByName.mat_supply_bumper) matByName.mat_supply_bumper.color.set(p.bumper);
    if (matByName.mat_supply_hardware) matByName.mat_supply_hardware.color.set(p.metal);
    if (matByName.mat_supply_accent) matByName.mat_supply_accent.color.set(p.accent);
    if (matByName.mat_supply_led) {
      matByName.mat_supply_led.color.set(gHex);
      setDayEmissive(matByName.mat_supply_led, gHex, 0.24);
      setNightEmissive(matByName.mat_supply_led, gHex, 1.35);
    }
  });

  // 1. Hollow base shell
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('supply_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Perimeter hermetic rubber gasket
  const gThick = 0.022 * S;
  const gSpanW = L.baseW - 0.024 * S;
  const gSpanD = L.baseD - 0.024 * S - gThick * 2;
  const gY = L.footH + L.baseH + L.gasketH * 0.36;
  const gFrontGeo = makeRoundedBox(gSpanW, L.gasketH, gThick, 0.005 * S, 2, L.smoothK);
  const gSideGeo = makeRoundedBox(gThick, L.gasketH, gSpanD, 0.005 * S, 2, L.smoothK);
  for (const sz of [-1, 1]) {
    const gBar = makeMesh(`supply_gasket_${sz > 0 ? 'f' : 'b'}`, gFrontGeo, matBumper);
    gBar.position.set(0, gY, sz * (L.baseD * 0.5 - 0.012 * S - gThick * 0.5));
    animGroup.add(gBar);
  }
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`supply_gasket_${sx > 0 ? 'l' : 'r'}`, gSideGeo, matBumper);
    gSide.position.set(sx * (L.baseW * 0.5 - 0.012 * S - gThick * 0.5), gY, 0);
    animGroup.add(gSide);
  }
  gFrontGeo.dispose();
  gSideGeo.dispose();

  // 3. Corner rubber feet, corner armor bumpers & rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.012 * S, 2, L.smoothK));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.016 * S, 0.068 * S, 0.014 * S, 2, L.smoothK));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`supply_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const corner = makeMesh(`supply_corner_${tag}`, cornerGeo, matBumper);
      corner.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(corner);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`supply_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 4. Exterior structural ribs (front & back)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.78, 0.026 * S, 0.008 * S, 2, L.smoothK));
  const ribX = L.baseW * 0.27;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`supply_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBody);
      rib.position.set(sx * ribX, L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 + 0.005 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 5. Side heavy-duty carry handles
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.22 * S, 0.007 * S, 2, L.smoothK));
  const gripGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.145 * S, 0.010 * S, 2, L.smoothK);
  const handleY = L.footH + L.baseH * 0.56;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`supply_handle_plate_${sideTag}`, plateGeo, matHardware);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), handleY, 0);
    animGroup.add(plate);

    const gripX = sx * (L.baseW * 0.5 + 0.044 * S);
    const grip = markNamedPart(makeMesh(`supply_handle_grip_${sideTag}`, gripGeo, matBumper));
    grip.position.set(gripX, handleY - 0.024 * S, 0);
    animGroup.add(grip);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `supply_handle_arm_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.baseW * 0.5 + 0.006 * S), handleY + 0.010 * S, sz * 0.072 * S],
        [gripX, handleY - 0.024 * S, sz * 0.068 * S],
        0.010 * S,
        matHardware,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  plateGeo.dispose();
  gripGeo.dispose();

  // 6. Front twin cam-latch bases & central electronic tamper seal
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.092 * S, 0.030 * S, 0.008 * S, 2, L.smoothK));
  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.016 * S, 0.005 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lBase = markNamedPart(makeMesh(`supply_latch_base_${sideTag}`, latchBaseGeo, matHardware));
    lBase.position.set(sx * ribX, L.footH + L.baseH - 0.046 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(lBase);

    const lLever = makeMesh(`supply_latch_lever_${sideTag}`, latchLeverGeo, matAccent);
    lLever.position.set(sx * ribX, L.footH + L.baseH - 0.064 * S, L.baseD * 0.5 + 0.028 * S);
    animGroup.add(lLever);
  }
  latchBaseGeo.dispose();
  latchLeverGeo.dispose();

  const sealBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.042 * S], [0.068 * S, 0.042 * S], [0.056 * S, -0.052 * S], [-0.056 * S, -0.052 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const sealBezel = markNamedPart(makeMesh('supply_seal_bezel', sealBezelGeo, matBumper));
  sealBezel.position.set(0, L.footH + L.baseH - 0.036 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(sealBezel);
  sealBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, L.smoothK);
  const sealLed = markNamedPart(makeMesh('supply_seal_led', ledBarGeo, matLed, false));
  sealLed.position.set(0, L.footH + L.baseH - 0.026 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(sealLed);
  ledBarGeo.dispose();

  const sealTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.030 * S, 0.018 * S, 0.005 * S, 2, L.smoothK));
  const sealTab = makeMesh('supply_seal_tab', sealTabGeo, matAccent);
  sealTab.position.set(0, L.footH + L.baseH - 0.062 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(sealTab);
  sealTabGeo.dispose();

  // 7. Rear barrel hinges & pressure equalization purge valve
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.034 * S, 0.010 * S, 2, L.smoothK));
  const rPin = 0.011 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.112 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * ribX;
    const knuckle = makeMesh(`supply_hinge_knuckle_${sideTag}`, knuckleGeo, matBumper);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`supply_hinge_pin_${sideTag}`, pinGeo, matHardware);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.018 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const rValve = 0.026 * S;
  const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rValve, 0],
    [rValve, 0.012 * S],
    [rValve * 0.72, 0.016 * S],
    [rValve * 0.72, 0.026 * S],
    [rValve * 0.45, 0.030 * S],
    [0, 0.030 * S]
  ], 14));
  valveGeo.rotateX(-Math.PI * 0.5);
  const purgeValve = markNamedPart(makeMesh('supply_purge_valve', valveGeo, matHardware));
  purgeValve.position.set(0, L.footH + L.baseH * 0.72, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(purgeValve);
  valveGeo.dispose();

  // 8. Front & rear stenciled decals
  const matFrontDecal = makeCanvasDecal('mat_supply_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(20, 20, w - 40, 46);
    ctx2d.fillStyle = '#14181D';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEALED SUPPLY', w * 0.5, 44, w - 64);
    ctx2d.fillStyle = '#EAEFF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HERMETIC // CAT-04', w * 0.5, 110, w - 64);
    for (let i = 0; i < 18; i++) {
      const bw = i % 3 === 0 ? 10 : 5;
      ctx2d.fillRect(46 + i * 22, 152, bw, 54);
    }
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.10 });

  mountSurfaceDecal('supply_front_stencil', baseMesh, matFrontDecal, [L.baseW * 0.34, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_supply_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B7';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IP68 PRESSURE SEAL', w * 0.5, 48, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('SN-0482-OP3D // MAX 40KG', w * 0.5, 92, w - 48);
  }, { width: 384, height: 128, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('supply_rear_spec_decal', baseMesh, matRearDecal, [L.baseW * 0.32, L.baseH * 0.26], {
    face: '-z',
    offsetUV: [0, -0.062 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 9. Interior packed supply kit (structure toggle)
  if (hasSupplyKit) {
    const foamH = 0.042 * S;
    const foamGeo = makeRoundedBox(L.innerW - 0.012 * S, foamH, L.innerD - 0.012 * S, 0.008 * S, 1, L.smoothK);
    const foamTray = markNamedPart(makeMesh('supply_foam_tray', foamGeo, matFoam));
    foamTray.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamTray);
    foamGeo.dispose();

    const trayTopY = L.cavityFloorY + foamH;
    const rCanister = Math.min(0.052 * S, L.innerD * 0.16);
    const canLen = L.innerW * 0.36;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -canLen * 0.5],
      [rCanister * 0.85, -canLen * 0.5],
      [rCanister, -canLen * 0.42],
      [rCanister, canLen * 0.42],
      [rCanister * 0.85, canLen * 0.5],
      [0, canLen * 0.5]
    ], 14));
    canGeo.rotateZ(Math.PI * 0.5);

    const canCapGeo = new THREE.CylinderGeometry(rCanister * 1.03, rCanister * 1.03, 0.022 * S, 12);
    canCapGeo.rotateZ(Math.PI * 0.5);

    for (const [ci, cz] of [[1, -L.innerD * 0.22], [2, L.innerD * 0.10]]) {
      const canX = -L.innerW * 0.22;
      const canY = trayTopY + rCanister - 0.006 * S;
      const canister = markNamedPart(makeMesh(`supply_canister_${ci}`, canGeo, matAccent));
      canister.position.set(canX, canY, cz);
      animGroup.add(canister);

      const band = makeMesh(`supply_canister_band_${ci}`, canCapGeo, matHardware);
      band.position.set(canX, canY, cz);
      animGroup.add(band);
    }
    canGeo.dispose();
    canCapGeo.dispose();

    const rationW = L.innerW * 0.34;
    const rationH = 0.088 * S;
    const rationD = L.innerD * 0.42;
    const rationGeo = bakeConvexEdgeHighlight(makeRoundedBox(rationW, rationH, rationD, 0.012 * S, 2, L.smoothK));
    const rationPack = markNamedPart(makeMesh('supply_ration_pack', rationGeo, matBody));
    rationPack.position.set(L.innerW * 0.24, trayTopY + rationH * 0.5 - 0.006 * S, -L.innerD * 0.18);
    animGroup.add(rationPack);
    rationGeo.dispose();

    const cellW = L.innerW * 0.28;
    const cellH = 0.072 * S;
    const cellD = L.innerD * 0.26;
    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, cellH, cellD, 0.010 * S, 2, L.smoothK));
    const powerCell = markNamedPart(makeMesh('supply_power_cell', cellGeo, matBumper));
    powerCell.position.set(L.innerW * 0.24, trayTopY + cellH * 0.5 - 0.006 * S, L.innerD * 0.24);
    animGroup.add(powerCell);
    cellGeo.dispose();

    const cellLedGeo = makeRoundedBox(cellW * 0.48, 0.010 * S, 0.016 * S, 0.003 * S, 1, L.smoothK);
    const cellLed = makeMesh('supply_power_cell_led', cellLedGeo, matLed, false);
    cellLed.position.set(L.innerW * 0.24, trayTopY + cellH - 0.004 * S, L.innerD * 0.24);
    animGroup.add(cellLed);
    cellLedGeo.dispose();
  }

  // 10. Articulated hinged lid (Zeroed Rest Pose + offset group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW * 1.01, L.lidH, L.baseD * 1.01, L.wallT * 0.90, L.lidH * 0.54, 0.016 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('supply_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid top reinforcement ribs, corner stacking lugs, front clasps & tie-down rings
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, L.baseD * 0.82, 0.007 * S, 2, L.smoothK));
  const lidLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.072 * S, 0.010 * S, 2, L.smoothK));
  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.028 * S, 0.007 * S, 2, L.smoothK));
  const rTie = 0.020 * S;
  const tieRingGeo = new THREE.TorusGeometry(rTie, 0.0055 * S, 8, 12);
  tieRingGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lRib = makeMesh(`supply_lid_rib_${sideTag}`, lidRibGeo, matBumper);
    lRib.position.set(sx * ribX, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(lRib);

    const clasp = makeMesh(`supply_lid_clasp_${sideTag}`, lidClaspGeo, matHardware);
    clasp.position.set(sx * ribX, L.lidH * 0.36, L.baseD + 0.012 * S);
    lidOffset.add(clasp);

    const tie = makeMesh(`supply_lid_tiedown_${sideTag}`, tieRingGeo, matHardware);
    tie.position.set(sx * (L.baseW * 0.40), L.lidH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(tie);

    for (const sz of [-1, 1]) {
      const lug = makeMesh(`supply_lid_lug_${sideTag}_${sz > 0 ? 'f' : 'b'}`, lidLugGeo, matBumper);
      lug.position.set(
        sx * (L.baseW * 0.5 - 0.054 * S),
        L.lidH + 0.007 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.054 * S)
      );
      lidOffset.add(lug);
    }
  }
  lidRibGeo.dispose();
  lidLugGeo.dispose();
  lidClaspGeo.dispose();
  tieRingGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_supply_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(24, 24, w - 48, 36);
    ctx2d.fillStyle = '#14181D';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, 42, w - 64);
    ctx2d.fillStyle = '#EAEFF5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('S-04', w * 0.5, 130, w - 64);
    ctx2d.fillStyle = pal.accent;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DO NOT BREAK SEAL', w * 0.5, 198, w - 64);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('supply_top_stencil', lidMesh, matTopDecal, [L.baseW * 0.34, L.baseD * 0.44], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 11. Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_supply_body',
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