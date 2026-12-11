// Asset: c4_explosive_charge | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized tactical C4 demolition charge with hinged keypad safety cover, recessed LCD countdown, braided det-wires & optional remote receiver.
// Rig: hinge_mechanism (lid_pivot, core_pivot) | Align: bottom-only | Vinyl-Chibi Tactical Prop

export const meta = {
  id: 'c4_explosive_charge',
  name: 'C4 Explosive Charge',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['tactical', 'c4', 'explosive', 'trigger', 'timer', 'demolition', 'prop', 'gameplay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed keypad bay for status VFX or arming indicator',
    top_stack: 'Top of protective cover for stacking small tactical markers or beacons',
    slot_1: 'Side accessory rail mount for remote telemetry or status modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'desert_sand', 'cyber_specops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brickCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRemoteAntenna: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Tactical Olive C4 Pack',
      values: { colorway: 'tactical_olive', accentColor: '', brickCount: 3, hasRemoteAntenna: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dual-Brick Charge',
      values: { colorway: 'desert_sand', accentColor: '', brickCount: 2, hasRemoteAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Quad-Brick Breacher',
      values: { colorway: 'cyber_specops', accentColor: '', brickCount: 4, hasRemoteAntenna: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Armed Night-Op Charge',
      values: { colorway: 'cyber_specops', accentColor: '#FF3B6B', brickCount: 3, hasRemoteAntenna: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Desert Quad Satchel',
      values: { colorway: 'desert_sand', accentColor: '#FF9E2C', brickCount: 4, hasRemoteAntenna: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_detonator_remote',
    'industrial_hazard_crate',
    'defusal_toolkit_case',
    'portable_emp_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'desert_sand', 'cyber_specops'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brickCount = clampInt(options.brickCount, 2, 4, 3);
  const hasRemoteAntenna = options.hasRemoteAntenna !== undefined ? Boolean(options.hasRemoteAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brickCount, hasRemoteAntenna, openAmount, nightMode, scale: scaleVal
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
    tactical_olive: {
      brick: '#6B7356',
      strap: '#2F332B',
      housing: '#3E454C',
      iron: '#2B3038',
      hardware: '#C69C48',
      wireA: '#D93B3B',
      wireB: '#E6B83A',
      led: '#FF3B3B',
      lcd: '#4AF27A'
    },
    desert_sand: {
      brick: '#C4A878',
      strap: '#4F4234',
      housing: '#595047',
      iron: '#36322E',
      hardware: '#D4A24C',
      wireA: '#D9483B',
      wireB: '#3B8CD9',
      led: '#FF9E2C',
      lcd: '#FFB84D'
    },
    cyber_specops: {
      brick: '#454C59',
      strap: '#232730',
      housing: '#2F3642',
      iron: '#1F242D',
      hardware: '#B8C4D0',
      wireA: '#FF3B6B',
      wireB: '#00E5FF',
      led: '#FF3B6B',
      lcd: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const ledHex = resolveHex(accentColor, pal.led);
  const lcdHex = resolveHex(accentColor, pal.lcd);

  const S = scaleVal;
  const footH = 0.014 * S;
  const plateH = 0.024 * S;
  const brickW = 0.145 * S;
  const brickGap = 0.008 * S;
  const brickH = 0.135 * S;
  const brickD = 0.30 * S;
  const packW = brickCount * brickW + (brickCount - 1) * brickGap;
  const plateW = packW + 0.044 * S;
  const plateD = brickD + 0.036 * S;
  const brickBotY = footH + plateH;
  const brickTopY = brickBotY + brickH;
  const modW = Math.min(packW * 0.72, 0.255 * S);
  const modH = 0.068 * S;
  const modD = 0.205 * S;
  const modBorder = 0.018 * S;
  const recessD = 0.022 * S;
  const modBotY = brickTopY - 0.008 * S;
  const modTopY = modBotY + modH;
  const recessFloorY = modTopY - recessD;
  const lidHingeY = modTopY + 0.004 * S;
  const lidHingeZ = -modD * 0.5;
  const lidThick = 0.018 * S;
  const rWire = 0.0065 * S;
  const rBeacon = 0.018 * S;
  const rFerrule = 0.012 * S;
  const rRivet = 0.008 * S;
  const rAnt = 0.0055 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, plateH, brickW, brickGap, brickH, brickD, packW, plateW, plateD,
    brickBotY, brickTopY, modW, modH, modD, modBorder, recessD, modBotY, modTopY,
    recessFloorY, lidHingeY, lidHingeZ, lidThick, rWire, rBeacon, rFerrule, rRivet, rAnt,
    smooth, brickCount, hasRemoteAntenna
  });

  const matBrick = makeMat('mat_c4_brick', 'primary_surface', {
    color: pal.brick, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_c4_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matHousing = makeMat('mat_c4_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.48, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_c4_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHardware = makeMat('mat_c4_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWireA = makeMat('mat_c4_wire_a', 'secondary_trim', {
    color: pal.wireA, roughness: 0.44, metalness: 0.04
  });
  const matWireB = makeMat('mat_c4_wire_b', 'secondary_trim', {
    color: pal.wireB, roughness: 0.44, metalness: 0.04
  });
  const matLed = makeMat('mat_c4_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_c4_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1714';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A4A3E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = lcdHex;
    ctx2d.font = 'bold 104px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00:40', w * 0.5, h * 0.46, w - 56);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('ARMED // CH-04', w * 0.5, h * 0.80, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.10,
    transparent: false,
    emissive: lcdHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: lcdHex, dayEmissiveIntensity: 0.35,
    nightEmissive: lcdHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_c4_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(16, 14, w - 32, 22);
    ctx2d.fillRect(16, h - 36, w - 32, 22);
    ctx2d.fillStyle = '#1C2026';
    for (let x = 24; x < w - 36; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 14);
      ctx2d.lineTo(x + 22, 14);
      ctx2d.lineTo(x + 10, 36);
      ctx2d.lineTo(x - 12, 36);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 36);
      ctx2d.lineTo(x + 22, h - 36);
      ctx2d.lineTo(x + 10, h - 14);
      ctx2d.lineTo(x - 12, h - 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('M112-C4', w * 0.5, h * 0.50, w - 48);
  }, {
    width: 512, height: 192, roughness: 0.62, metalness: 0.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gLed = rHex(applied.accentColor, p.led);
    const gLcd = rHex(applied.accentColor, p.lcd);
    if (matByName.mat_c4_brick) matByName.mat_c4_brick.color.set(p.brick);
    if (matByName.mat_c4_strap) matByName.mat_c4_strap.color.set(p.strap);
    if (matByName.mat_c4_housing) matByName.mat_c4_housing.color.set(p.housing);
    if (matByName.mat_c4_iron) matByName.mat_c4_iron.color.set(p.iron);
    if (matByName.mat_c4_hardware) matByName.mat_c4_hardware.color.set(p.hardware);
    if (matByName.mat_c4_wire_a) matByName.mat_c4_wire_a.color.set(p.wireA);
    if (matByName.mat_c4_wire_b) matByName.mat_c4_wire_b.color.set(p.wireB);
    if (matByName.mat_c4_led) {
      matByName.mat_c4_led.color.set(gLed);
      setDayEmissive(matByName.mat_c4_led, gLed, 0.42);
      setNightEmissive(matByName.mat_c4_led, gLed, 1.55);
    }
    if (matByName.mat_c4_lcd_decal) {
      setDayEmissive(matByName.mat_c4_lcd_decal, gLcd, 0.35);
      setNightEmissive(matByName.mat_c4_lcd_decal, gLcd, 1.15);
    }
  });

  // Base magnetic clamp plate & rubberized feet
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, L.smooth));
  const plateMesh = markNamedPart(makeMesh('c4_base_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.footH + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const footGeo = makeRoundedBox(0.058 * S, L.footH + 0.004 * S, 0.058 * S, 0.006 * S, 1, 2.4);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`c4_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matStrap);
      foot.position.set(sx * (L.plateW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.plateD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
    const rearClamp = makeMesh(`c4_rear_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matHardware);
    rearClamp.position.set(sx * (L.packW * 0.32), L.footH + L.plateH * 0.65, -L.plateD * 0.5 - 0.004 * S);
    animGroup.add(rearClamp);
  }
  footGeo.dispose();
  clampGeo.dispose();

  // Composite C4 bricks (variable 2..4 bricks along X)
  const brickGeo = makeRoundedBox(L.brickW, L.brickH, L.brickD, 0.018 * S, 2, L.smooth);
  const brickXs = [];
  let centerBrickMesh = null;
  for (let i = 0; i < L.brickCount; i++) {
    const bx = -L.packW * 0.5 + L.brickW * 0.5 + i * (L.brickW + L.brickGap);
    brickXs.push(bx);
    const brick = markNamedPart(makeMesh(`c4_brick_${i + 1}`, brickGeo, matBrick));
    brick.position.set(bx, L.brickBotY + L.brickH * 0.5, 0);
    animGroup.add(brick);
    if (i === Math.floor(L.brickCount / 2)) centerBrickMesh = brick;
  }
  brickGeo.dispose();

  // Twin perimeter cinch straps & heavy tactical buckles
  const strapW = 0.036 * S;
  const strapGeo = makeRoundedBox(strapW, L.brickH + 0.018 * S, L.brickD + 0.018 * S, 0.008 * S, 1, 2.6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW + 0.016 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const strapOffsetX = L.packW * 0.30;

  for (const [idx, sx] of [[-1], [1]].map((v, i) => [i + 1, v[0]])) {
    const strap = markNamedPart(makeMesh(`c4_cinch_strap_${idx}`, strapGeo, matStrap));
    strap.position.set(sx * strapOffsetX, L.brickBotY + L.brickH * 0.5, 0);
    animGroup.add(strap);

    const buckleFront = makeMesh(`c4_buckle_front_${idx}`, buckleGeo, matHardware);
    buckleFront.position.set(sx * strapOffsetX, L.brickBotY + L.brickH * 0.52, L.brickD * 0.5 + 0.012 * S);
    animGroup.add(buckleFront);

    const buckleRear = makeMesh(`c4_buckle_rear_${idx}`, buckleGeo, matHardware);
    buckleRear.position.set(sx * strapOffsetX, L.brickBotY + L.brickH * 0.52, -L.brickD * 0.5 - 0.012 * S);
    animGroup.add(buckleRear);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`c4_plate_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rv.position.set(sx * (L.plateW * 0.5 - 0.018 * S), L.footH + L.plateH + 0.002 * S, sz * (L.plateD * 0.5 - 0.018 * S));
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  rivetGeo.dispose();

  // Front hazard stencil decal on unobstructed front face of center brick (or base plate front rim)
  if (centerBrickMesh) {
    mountSurfaceDecal('c4_front_stencil', centerBrickMesh, matStencilDecal, [L.brickW * 0.82, L.brickH * 0.42], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Side D-ring handle on left flank for back/side silhouette balance
  const dRingMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.072 * S, 0.005 * S, 1, 2.8));
  const dRingMount = makeMesh('c4_side_ring_mount_l', dRingMountGeo, matIron);
  dRingMount.position.set(-L.packW * 0.5 - 0.004 * S, L.brickBotY + L.brickH * 0.5, 0);
  animGroup.add(dRingMount);
  dRingMountGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 14);
  const dRing = makeMesh('c4_side_ring_l', dRingGeo, matHardware);
  dRing.rotation.y = Math.PI / 2;
  dRing.position.set(-L.packW * 0.5 - 0.016 * S, L.brickBotY + L.brickH * 0.48, 0);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // Top-mounted ruggedized digital timer & keypad housing (hollow recessed bay)
  const modGeo = makeRecessedPanel(L.modW, L.modH, L.modD, L.modBorder, L.recessD, 0.008 * S, { upAxis: '+y' });
  const modMesh = markNamedPart(makeMesh('c4_timer_module', modGeo, matHousing));
  modMesh.position.set(0, L.modBotY + L.modH * 0.5, 0);
  animGroup.add(modMesh);
  modGeo.dispose();

  // Rear cylindrical power capacitor pack tucked under hinge axis (back-3/4 detail, zero lid clip)
  const capPts = [[0, 0], [0.018 * S, 0], [0.020 * S, 0.010 * S], [0.020 * S, L.modW * 0.62], [0.018 * S, L.modW * 0.64], [0, L.modW * 0.64]];
  const capGeo = makeLatheProfile(capPts, 14);
  const capMesh = markNamedPart(makeMesh('c4_rear_power_cell', capGeo, matIron));
  capMesh.rotation.z = Math.PI / 2;
  capMesh.position.set(L.modW * 0.31, L.modBotY + L.modH * 0.42, -L.modD * 0.5 - 0.016 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  // LCD screen backing plate + high-res digital countdown decal inside recessed bay
  const innerW = L.modW - L.modBorder * 2 - 0.012 * S;
  const lcdD = L.modD * 0.34;
  const lcdBackGeo = makeRoundedBox(innerW, 0.008 * S, lcdD, 0.002 * S, 1, 2.6);
  const lcdBack = markNamedPart(makeMesh('c4_lcd_backing', lcdBackGeo, matIron));
  lcdBack.position.set(0, L.recessFloorY + 0.003 * S, -L.modD * 0.21);
  animGroup.add(lcdBack);
  lcdBackGeo.dispose();

  mountSurfaceDecal('c4_lcd_screen_decal', lcdBack, matLcdDecal, [innerW * 0.94, lcdD * 0.88], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tactile 3x3 keypad buttons + oversized ARM button inside recessed bay
  const keyW = innerW * 0.20;
  const keyH = 0.011 * S;
  const keyD = 0.016 * S;
  const keyGeo = makeRoundedBox(keyW, keyH, keyD, 0.003 * S, 1, 2.6);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const kx = -innerW * 0.34 + col * (keyW + 0.008 * S);
      const kz = L.modD * 0.06 + row * (keyD + 0.008 * S);
      const key = makeMesh(`c4_key_${row + 1}_${col + 1}`, keyGeo, matStrap);
      key.position.set(kx, L.recessFloorY + keyH * 0.5 - 0.002 * S, kz);
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  const armBtnGeo = makeRoundedBox(innerW * 0.24, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.5);
  const armBtn = markNamedPart(makeMesh('c4_arm_button', armBtnGeo, matWireA));
  armBtn.position.set(innerW * 0.32, L.recessFloorY + 0.006 * S, L.modD * 0.18);
  animGroup.add(armBtn);
  armBtnGeo.dispose();

  // Side-mounted armed status LED beacon pod (always visible even when lid is closed!)
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.056 * S, 0.007 * S, 1, 2.6));
  const beaconPod = markNamedPart(makeMesh('c4_beacon_pod', podGeo, matIron));
  beaconPod.position.set(-L.modW * 0.5 - 0.018 * S, L.modBotY + L.modH * 0.52, -L.modD * 0.18);
  animGroup.add(beaconPod);
  podGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.modW * 0.5 - 0.018 * S, L.modBotY + L.modH * 0.52 + 0.022 * S, -L.modD * 0.18], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const collarGeo = new THREE.CylinderGeometry(L.rBeacon * 1.18, L.rBeacon * 1.28, 0.012 * S, 12);
  const beaconCollar = makeMesh('c4_beacon_collar', collarGeo, matHardware);
  beaconCollar.position.set(0, 0.004 * S, 0);
  corePivot.add(beaconCollar);
  collarGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const beaconDome = markNamedPart(makeMesh('c4_armed_beacon', domeGeo, matLed, false));
  beaconDome.position.set(0, 0.008 * S, 0);
  corePivot.add(beaconDome);
  domeGeo.dispose();

  // Hinged protective flip-up safety cover (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.modW + 0.008 * S, L.lidThick, L.modD + 0.008 * S, 0.006 * S, 2, L.smooth));
  const lidPanel = markNamedPart(makeMesh('c4_safety_lid', lidPanelGeo, matHousing));
  lidPanel.position.set(0, L.lidThick * 0.5, L.modD * 0.5);
  lidOffset.add(lidPanel);
  lidPanelGeo.dispose();

  const ribGeo = makeRoundedBox(L.modW * 0.78, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.8);
  for (const [rIdx, rz] of [[1, L.modD * 0.28], [2, L.modD * 0.72]]) {
    const rib = makeMesh(`c4_lid_rib_${rIdx}`, ribGeo, matIron);
    rib.position.set(0, L.lidThick + 0.003 * S, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.036 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`c4_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.modW * 0.32), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.012 * S], [0.034 * S, 0.012 * S], [0.026 * S, -0.020 * S], [-0.026 * S, -0.020 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lidLatch = makeMesh('c4_lid_latch', latchGeo, matHardware);
  lidLatch.position.set(0, 0.004 * S, L.modD + 0.008 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Twin brass blasting-cap ferrules & braided detonator wires
  const ferruleGeo = new THREE.CylinderGeometry(L.rFerrule, L.rFerrule * 1.15, 0.032 * S, 10);
  const leftBrickX = brickXs[0];
  const rightBrickX = brickXs[brickXs.length - 1];
  const capZ = L.brickD * 0.28;

  for (const [cIdx, cx] of [[1, leftBrickX], [2, rightBrickX]]) {
    const ferrule = markNamedPart(makeMesh(`c4_cap_ferrule_${cIdx}`, ferruleGeo, matHardware));
    ferrule.position.set(cx, L.brickTopY + 0.008 * S, capZ);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  const wireAStart = [-L.modW * 0.26, L.modBotY + L.modH * 0.45, L.modD * 0.46];
  const wireAPts = [
    wireAStart,
    [-L.modW * 0.34, L.modBotY + L.modH * 0.56, L.modD * 0.58],
    [(leftBrickX - L.modW * 0.24) * 0.5, L.brickTopY + 0.056 * S, capZ + 0.028 * S],
    [leftBrickX, L.brickTopY + 0.032 * S, capZ],
    [leftBrickX, L.brickTopY - 0.006 * S, capZ]
  ];
  const wireAGeo = makeTaperedTube(wireAPts, L.rWire, 18, 8);
  const wireA = markNamedPart(makeMesh('c4_det_wire_red', wireAGeo, matWireA));
  animGroup.add(wireA);
  wireAGeo.dispose();

  const wireBStart = [L.modW * 0.26, L.modBotY + L.modH * 0.45, L.modD * 0.46];
  const wireBPts = [
    wireBStart,
    [L.modW * 0.34, L.modBotY + L.modH * 0.54, L.modD * 0.60],
    [(rightBrickX + L.modW * 0.24) * 0.5, L.brickTopY + 0.052 * S, capZ + 0.032 * S],
    [rightBrickX, L.brickTopY + 0.032 * S, capZ],
    [rightBrickX, L.brickTopY - 0.006 * S, capZ]
  ];
  const wireBGeo = makeTaperedTube(wireBPts, L.rWire, 18, 8);
  const wireB = markNamedPart(makeMesh('c4_det_wire_yellow', wireBGeo, matWireB));
  animGroup.add(wireB);
  wireBGeo.dispose();

  const wireCStart = [0, L.modBotY + L.modH * 0.40, L.modD * 0.46];
  const wireCPts = [
    wireCStart,
    [0, L.modBotY + L.modH * 0.44, L.modD * 0.58],
    [rightBrickX * 0.55, L.brickTopY + 0.036 * S, capZ + 0.044 * S],
    [rightBrickX, L.brickTopY + 0.022 * S, capZ],
    [rightBrickX, L.brickTopY - 0.006 * S, capZ]
  ];
  const wireCGeo = makeTaperedTube(wireCPts, L.rWire * 0.85, 16, 8);
  const wireC = makeMesh('c4_det_wire_ground', wireCGeo, matStrap);
  animGroup.add(wireC);
  wireCGeo.dispose();

  // Optional side-mounted remote radio receiver & whip antenna (strictly clear of lid sweep)
  if (L.hasRemoteAntenna) {
    const rxX = L.packW * 0.5 + 0.018 * S;
    const rxY = L.brickBotY + L.brickH * 0.54;
    const rxZ = -L.brickD * 0.14;
    const rxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.096 * S, 0.105 * S, 0.008 * S, 1, 2.5));
    const rxMesh = markNamedPart(makeMesh('c4_radio_receiver', rxGeo, matHousing));
    rxMesh.position.set(rxX, rxY, rxZ);
    animGroup.add(rxMesh);
    rxGeo.dispose();

    const antCollarGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.026 * S, 10);
    const antCollar = makeMesh('c4_antenna_collar', antCollarGeo, matHardware);
    antCollar.position.set(rxX + 0.004 * S, rxY + 0.054 * S, rxZ - 0.018 * S);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const antRodGeo = new THREE.CylinderGeometry(L.rAnt * 0.65, L.rAnt, 0.21 * S, 8);
    const antRod = markNamedPart(makeMesh('c4_antenna_whip', antRodGeo, matIron));
    antRod.position.set(rxX + 0.004 * S, rxY + 0.054 * S + 0.108 * S, rxZ - 0.018 * S);
    animGroup.add(antRod);
    antRodGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const antTip = makeMesh('c4_antenna_tip', antTipGeo, matLed, false);
    antTip.position.set(rxX + 0.004 * S, rxY + 0.054 * S + 0.214 * S, rxZ - 0.018 * S);
    animGroup.add(antTip);
    antTipGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.recessFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.modD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.packW * 0.5 + 0.028 * S, L.brickBotY + L.brickH * 0.5, L.brickD * 0.20], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_c4_charge_body',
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