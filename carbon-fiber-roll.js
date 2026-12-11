// Asset: carbon_fiber_roll | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial 3K twill carbon fiber fabric roll with removable A-frame dispenser cradle,
// hinged laser-guided cutter bar (lever_pivot), rotatable spool axle (spool_pivot), and unrolled sheet flap.

export const meta = {
  id: 'carbon_fiber_roll',
  name: 'Carbon Fiber Roll',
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
  affordances: ['placeable_floor', 'crafting_material', 'interactive_dispenser', 'customizable_colorway'],
  sceneTags: ['crafting', 'carbon_fiber', 'industrial', 'composite', 'material', 'workshop', 'roll'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the roll or dispenser bar for stacking tools or gauges',
    slot_1: 'Front dispensing mat work zone for placing cut swatches or handheld shears'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aerospace_twill',
      options: ['aerospace_twill', 'motorsport_forged', 'stealth_kevlar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    hasDispenserCradle: {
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
      label: 'Aerospace 3K Dispenser',
      values: { colorway: 'aerospace_twill', accentColor: '', rollWidth: 0.78, hasDispenserCradle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Workshop Roll',
      values: { colorway: 'stealth_kevlar', accentColor: '', rollWidth: 0.56, hasDispenserCradle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Motorsport Spool',
      values: { colorway: 'motorsport_forged', accentColor: '', rollWidth: 1.04, hasDispenserCradle: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lab Laser-Cut Mode',
      values: { colorway: 'aerospace_twill', accentColor: '#00E5FF', rollWidth: 0.82, hasDispenserCradle: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Strapped Bulk Stock Roll',
      values: { colorway: 'motorsport_forged', accentColor: '#FF9E2C', rollWidth: 0.92, hasDispenserCradle: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'epoxy_resin_drum',
    'composite_curing_autoclave',
    'titanium_ingot_crate',
    'industrial_shears_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aerospace_twill', 'motorsport_forged', 'stealth_kevlar'], 'aerospace_twill');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollWidth = clamp(options.rollWidth, 0.56, 1.04, 0.78);
  const hasDispenserCradle = options.hasDispenserCradle !== undefined ? Boolean(options.hasDispenserCradle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollWidth, hasDispenserCradle, openAmount, nightMode, scale: scaleVal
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
    aerospace_twill:   { carbon: '#282E38', sheet: '#313844', frame: '#3C4552', steel: '#B6C2CF', core: '#9E774E', rubber: '#23272E', accent: '#E87A24', led: '#00E5FF' },
    motorsport_forged: { carbon: '#24272D', sheet: '#2E323A', frame: '#353942', steel: '#C2CBD6', core: '#8A6744', rubber: '#1F2228', accent: '#D63E3E', led: '#FF9E2C' },
    stealth_kevlar:    { carbon: '#2C3029', sheet: '#373C33', frame: '#3A4038', steel: '#A8B2BA', core: '#A58354', rubber: '#222624', accent: '#D4A24C', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.aerospace_twill;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const wRoll = rollWidth * S;
  const halfW = wRoll * 0.5;
  const rRoll = 0.205 * S;
  const rCore = 0.058 * S;
  const rBore = 0.042 * S;
  const rAxle = 0.022 * S;
  const rFlange = 0.118 * S;
  const footH = 0.032 * S;
  const deckH = 0.048 * S;
  const deckTopY = footH + deckH;
  const deckW = wRoll + 0.19 * S;
  const deckD = 0.68 * S;
  const chockH = 0.068 * S;
  const rollZ = hasDispenserCradle ? -0.055 * S : 0.0;
  const rollY = hasDispenserCradle ? deckTopY + rRoll + 0.055 * S : rRoll + 0.014 * S;
  const stanchionX = halfW + 0.056 * S;
  const cutterHingeZ = hasDispenserCradle ? rollZ + rRoll + 0.075 * S : 0.175 * S;
  const cutterHingeY = hasDispenserCradle ? deckTopY + 0.058 * S : chockH + 0.012 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, wRoll, halfW, rRoll, rCore, rBore, rAxle, rFlange,
    footH, deckH, deckTopY, deckW, deckD, chockH,
    rollZ, rollY, stanchionX, cutterHingeZ, cutterHingeY,
    hasDispenserCradle, smoothness
  });

  const matCarbon = makeMat('mat_carbon_weave', 'primary_surface', {
    color: pal.carbon, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.30, hdrClearcoat: 0.36,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.85
  });
  const matSheet = makeMat('mat_carbon_sheet', 'cloth_accent', {
    color: pal.sheet, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.24,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.72
  });
  const matFrame = makeMat('mat_cradle_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.54, metalness: 0.26, hdrMetalness: 0.44,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.45
  });
  const matSteel = makeMat('mat_machined_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.35
  });
  const matCore = makeMat('mat_kraft_core', 'wood_natural', {
    color: pal.core, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.5
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matKnurl = makeMat('mat_knurled_dial', 'metal_hardware', {
    color: '#343A44', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.78,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.75
  });
  const matAccent = makeMat('mat_anodized_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aerospace_twill;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_carbon_weave) matByName.mat_carbon_weave.color.set(p.carbon);
    if (matByName.mat_carbon_sheet) matByName.mat_carbon_sheet.color.set(p.sheet);
    if (matByName.mat_cradle_frame) matByName.mat_cradle_frame.color.set(p.frame);
    if (matByName.mat_machined_steel) matByName.mat_machined_steel.color.set(p.steel);
    if (matByName.mat_kraft_core) matByName.mat_kraft_core.color.set(p.core);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_anodized_accent) matByName.mat_anodized_accent.color.set(aHex);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // ---- 1. Spool Pivot & Carbon Fiber Roll Core Assembly ----
  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.rollY, L.rollZ], {
    role: 'spool_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const spoolOffset = makeOffsetGroup(spoolPivot, 'spool_spin_offset', { rot: [openAmount * 0.65, 0, 0] });

  const rollChamfer = 0.014 * S;
  const rollProfile = [
    [0, -L.halfW],
    [L.rRoll - rollChamfer, -L.halfW],
    [L.rRoll, -L.halfW + rollChamfer],
    [L.rRoll, L.halfW - rollChamfer],
    [L.rRoll - rollChamfer, L.halfW],
    [0, L.halfW]
  ];
  const rollGeo = makeLatheProfile(rollProfile, 28, null, 28);
  const rollMesh = markNamedPart(makeMesh('carbon_fiber_spool', rollGeo, matCarbon));
  rollMesh.rotation.z = -Math.PI * 0.5;
  spoolOffset.add(rollMesh);
  rollGeo.dispose();

  const coreExtend = 0.022 * S;
  const coreProfile = [
    [0, -L.halfW - coreExtend],
    [L.rCore - 0.005 * S, -L.halfW - coreExtend],
    [L.rCore, -L.halfW - coreExtend + 0.005 * S],
    [L.rCore, L.halfW + coreExtend - 0.005 * S],
    [L.rCore - 0.005 * S, L.halfW + coreExtend],
    [0, L.halfW + coreExtend]
  ];
  const coreGeo = makeLatheProfile(coreProfile, 22, null, 32);
  const coreMesh = markNamedPart(makeMesh('spool_kraft_core', coreGeo, matCore));
  coreMesh.rotation.z = -Math.PI * 0.5;
  spoolOffset.add(coreMesh);
  coreGeo.dispose();

  const matSpiralEndDecal = makeCanvasDecal('mat_carbon_spiral_end', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.48;
    ctx2d.fillStyle = '#252A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();
    for (let r = maxR * 0.34; r < maxR * 0.96; r += 6) {
      ctx2d.strokeStyle = (Math.floor(r / 6) % 2 === 0) ? '#3A4352' : '#1A1E25';
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#9E774E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.31, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#191C22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.21, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, roughness: 0.42, metalness: 0.14, clipCircle: true });

  const endCapDia = (L.rRoll - rollChamfer) * 2 * 0.88;
  for (const [sideTag, faceDir] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`spool_spiral_end_${sideTag}`, rollMesh, matSpiralEndDecal, [endCapDia, endCapDia], {
      face: faceDir,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: spoolOffset
    });
  }

  // ---- 2. Unrolled Carbon Fiber Sheet Flap (Embedded into Roll Lower-Front Tangent) ----
  const flapSpanZ = L.hasDispenserCradle ? 0.32 * S : 0.22 * S;
  const flapThick = 0.009 * S;
  const flapPts = L.hasDispenserCradle
    ? [
      [0.02 * S, 0.095 * S],
      [0.08 * S, 0.032 * S],
      [0.18 * S, 0.010 * S],
      [flapSpanZ, 0.008 * S],
      [flapSpanZ, 0.008 * S - flapThick],
      [0.18 * S, 0.010 * S - flapThick],
      [0.075 * S, 0.032 * S - flapThick],
      [0.012 * S, 0.095 * S - flapThick]
    ]
    : [
      [0.01 * S, 0.075 * S],
      [0.07 * S, 0.026 * S],
      [0.14 * S, 0.012 * S],
      [flapSpanZ, 0.010 * S],
      [flapSpanZ, 0.010 * S - flapThick],
      [0.14 * S, 0.012 * S - flapThick],
      [0.065 * S, 0.026 * S - flapThick],
      [0.004 * S, 0.075 * S - flapThick]
    ];
  const flapGeo = makeBeveledExtrude(flapPts, L.wRoll * 0.96, 0.0025 * S, {
    axis: 'x',
    cornerRadius: 0.003 * S,
    bevelSegments: 1
  });
  const flapMesh = markNamedPart(makeMesh('carbon_unrolled_sheet', flapGeo, matSheet));
  flapMesh.position.set(0, L.hasDispenserCradle ? L.deckTopY + 0.004 * S : 0.008 * S, L.rollZ + L.rRoll * 0.44);
  animGroup.add(flapMesh);
  flapGeo.dispose();

  // ---- 3. Structure Branch: Industrial Dispenser Cradle vs Strapped Workshop Chocks ----
  if (L.hasDispenserCradle) {
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.012 * S, 2, L.smoothness));
    const deckMesh = markNamedPart(makeMesh('cradle_base_deck', deckGeo, matFrame));
    deckMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.deckW * 0.5 - 0.068 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.deckD * 0.5 - 0.068 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const matW = L.wRoll * 0.98;
    const matD = 0.21 * S;
    const matH = 0.022 * S;
    const matGeo = makeRecessedPanel(matW, matH, matD, 0.018 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
    const cutMatMesh = markNamedPart(makeMesh('cutting_mat_apron', matGeo, matRubber));
    cutMatMesh.position.set(0, L.deckTopY + matH * 0.5 - 0.006 * S, L.deckD * 0.5 - matD * 0.5 - 0.018 * S);
    animGroup.add(cutMatMesh);
    matGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_ruler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E87A24';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#E6EDF5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CARBON 3K TWILL · 200 GSM', 18, 34, w - 36);
      ctx2d.strokeStyle = '#9BA8B8';
      ctx2d.lineWidth = 2;
      for (let i = 0; i <= 20; i++) {
        const tx = 20 + (w - 40) * (i / 20);
        const th = (i % 5 === 0) ? 26 : 14;
        ctx2d.beginPath();
        ctx2d.moveTo(tx, h - 10);
        ctx2d.lineTo(tx, h - 10 - th);
        ctx2d.stroke();
      }
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('cutting_mat_ruler', cutMatMesh, matRulerDecal, [matW * 0.88, matD * 0.42], {
      face: '+y',
      offsetUV: [0, -0.042 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const stanchionH = L.rollY - L.deckTopY + 0.055 * S;
    const stanchionPts = [
      [-0.175 * S, 0],
      [0.145 * S, 0],
      [0.068 * S, stanchionH],
      [-0.068 * S, stanchionH]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.036 * S, 0.008 * S, {
      axis: 'x',
      cornerRadius: 0.016 * S,
      bevelSegments: 2
    }));
    const bearingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.088 * S, 0.010 * S, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
    const flangeProfile = [
      [0, -0.010 * S],
      [L.rFlange - 0.006 * S, -0.010 * S],
      [L.rFlange, -0.004 * S],
      [L.rFlange, 0.004 * S],
      [L.rFlange - 0.006 * S, 0.010 * S],
      [0, 0.010 * S]
    ];
    const flangeGeo = makeLatheProfile(flangeProfile, 24, null, 30);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const stanchion = markNamedPart(makeMesh(`cradle_stanchion_${side}`, stanchionGeo, matFrame));
      stanchion.position.set(sx * L.stanchionX, L.deckTopY - 0.008 * S, L.rollZ);
      animGroup.add(stanchion);

      const cap = makeMesh(`axle_bearing_cap_${side}`, bearingCapGeo, matAccent);
      cap.position.set(sx * L.stanchionX, L.rollY + 0.018 * S, L.rollZ);
      animGroup.add(cap);

      const flange = makeMesh(`spool_flange_${side}`, flangeGeo, matAccent);
      flange.rotation.z = -Math.PI * 0.5;
      flange.position.set(sx * (L.halfW + 0.016 * S), 0, 0);
      spoolOffset.add(flange);

      for (const bz of [-0.12 * S, 0.095 * S]) {
        const bolt = makeMesh(`stanchion_bolt_${side}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(sx * (L.stanchionX + 0.020 * S), L.deckTopY + 0.022 * S, L.rollZ + bz);
        bolt.rotation.z = Math.PI * 0.5;
        animGroup.add(bolt);
      }
    }
    stanchionGeo.dispose(); bearingCapGeo.dispose(); boltGeo.dispose(); flangeGeo.dispose();

    const axleLen = (L.stanchionX + 0.048 * S) * 2;
    const axleProfile = [
      [0, -axleLen * 0.5],
      [L.rAxle - 0.004 * S, -axleLen * 0.5],
      [L.rAxle, -axleLen * 0.5 + 0.004 * S],
      [L.rAxle, axleLen * 0.5 - 0.004 * S],
      [L.rAxle - 0.004 * S, axleLen * 0.5],
      [0, axleLen * 0.5]
    ];
    const axleGeo = makeLatheProfile(axleProfile, 16, null, 32);
    const axleMesh = markNamedPart(makeMesh('spool_axle_shaft', axleGeo, matSteel));
    axleMesh.rotation.z = -Math.PI * 0.5;
    spoolOffset.add(axleMesh);
    axleGeo.dispose();

    // Asymmetric hero focal detail: knurled tension dial on +X axle end + swatch clip on -X stanchion
    const dialProfile = [
      [0, 0],
      [0.044 * S, 0],
      [0.048 * S, 0.008 * S],
      [0.048 * S, 0.036 * S],
      [0.040 * S, 0.042 * S],
      [0, 0.042 * S]
    ];
    const dialGeo = makeLatheProfile(dialProfile, 20, null, 30);
    const dialMesh = markNamedPart(makeMesh('tension_knurl_dial', dialGeo, matKnurl));
    dialMesh.rotation.z = -Math.PI * 0.5;
    dialMesh.position.set(L.stanchionX + 0.026 * S, 0, 0);
    spoolOffset.add(dialMesh);
    dialGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.072 * S, 0.006 * S, 1, 2.5));
    const clipMesh = makeMesh('side_swatch_holder', clipGeo, matSteel);
    clipMesh.position.set(-L.stanchionX - 0.024 * S, L.deckTopY + 0.125 * S, L.rollZ + 0.015 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // Rear cross-brace & industrial spec plate for back_34 polish
    const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionX * 2 - 0.016 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.6));
    const rearBrace = markNamedPart(makeMesh('cradle_rear_brace', rearBraceGeo, matFrame));
    rearBrace.position.set(0, L.deckTopY + 0.135 * S, L.rollZ - 0.135 * S);
    animGroup.add(rearBrace);
    rearBraceGeo.dispose();

    makeStrutBetween('rear_strut_l', [L.stanchionX - 0.01 * S, L.deckTopY + 0.02 * S, L.rollZ - 0.12 * S], [L.stanchionX - 0.01 * S, L.rollY - 0.04 * S, L.rollZ - 0.05 * S], 0.014 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('rear_strut_r', [-L.stanchionX + 0.01 * S, L.deckTopY + 0.02 * S, L.rollZ - 0.12 * S], [-L.stanchionX + 0.01 * S, L.rollY - 0.04 * S, L.rollZ - 0.05 * S], 0.014 * S, matSteel, { embed: 0.015 * S, parent: animGroup });

    const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#262C35';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E87A24';
      ctx2d.fillRect(0, 0, w, 18);
      ctx2d.fillRect(0, h - 18, w, 18);
      ctx2d.fillStyle = '#F0F4F8';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CF-3K INDUSTRIAL DISPENSER', w * 0.5, 56, w - 28);
      ctx2d.fillStyle = '#A8B6C6';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('LOT 09-A · MAX TENSION 45N', w * 0.5, 92, w - 28);
    }, { width: 384, height: 128, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('rear_spec_plate', rearBrace, matRearPlateDecal, [0.34 * S, 0.072 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Hinged Cutter Bar Bracket & Lever Pivot
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.058 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`cutter_hinge_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
      brk.position.set(sx * (L.halfW + 0.048 * S), L.deckTopY + 0.030 * S, L.cutterHingeZ);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cutterHingeY, L.cutterHingeZ], {
      role: 'cutter_bar_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const barW = L.wRoll + 0.11 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.028 * S, 0.048 * S, 0.007 * S, 1, 2.6));
    const barMesh = markNamedPart(makeMesh('cutter_guide_rail', barGeo, matSteel));
    barMesh.position.set(0, 0, 0.026 * S);
    leverOffset.add(barMesh);
    barGeo.dispose();

    const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.064 * S, 0.010 * S, 1, 2.4));
    const carriageMesh = markNamedPart(makeMesh('cutter_blade_carriage', carriageGeo, matAccent));
    carriageMesh.position.set(L.halfW * 0.42, 0.010 * S, 0.028 * S);
    leverOffset.add(carriageMesh);
    carriageGeo.dispose();

    const handleGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.009 * S, 1, 2.2);
    const handleMesh = makeMesh('cutter_lift_handle', handleGeo, matRubber);
    handleMesh.position.set(0, 0.006 * S, 0.068 * S);
    leverOffset.add(handleMesh);
    handleGeo.dispose();

    const ledGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const ledMesh = markNamedPart(makeMesh('cutter_laser_led', ledGeo, matLed, false));
    ledMesh.position.set(L.halfW * 0.42, 0.028 * S, 0.058 * S);
    leverOffset.add(ledMesh);
    ledGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.rollY + L.rRoll, L.rollZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, L.deckTopY + 0.016 * S, L.deckD * 0.5 - 0.09 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'tool']
    });
  } else {
    // Compact / Bulk Stock Mode: Twin rubber chock wedges + twin nylon cinch straps + hinged spec clamp
    const chockPts = [
      [-0.065 * S, 0],
      [0.065 * S, 0],
      [0.045 * S, L.chockH],
      [-0.045 * S, L.chockH * 0.42]
    ];
    const chockGeo = makeBeveledExtrude(chockPts, L.wRoll * 0.86, 0.008 * S, {
      axis: 'x',
      cornerRadius: 0.008 * S,
      bevelSegments: 1
    });
    for (const [tag, sz, flip] of [['front', 1, 0], ['rear', -1, Math.PI]]) {
      const chock = markNamedPart(makeMesh(`rubber_chock_${tag}`, chockGeo, matRubber));
      chock.position.set(0, 0, sz * 0.132 * S);
      chock.rotation.y = flip;
      animGroup.add(chock);
    }
    chockGeo.dispose();

    // Circumferential cinch straps wrapping the roll cleanly
    const strapPts = [];
    const strapR = L.rRoll + 0.006 * S;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      strapPts.push([0, Math.sin(a) * strapR, Math.cos(a) * strapR]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 24, 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.36,
      normalHint: [1, 0, 0]
    });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    for (const [bIdx, bx] of [[1, -L.halfW * 0.58], [2, L.halfW * 0.58]]) {
      const strap = makeMesh(`cinch_strap_${bIdx}`, strapGeo, matAccent);
      strap.position.set(bx, 0, 0);
      spoolOffset.add(strap);

      const buckle = makeMesh(`cinch_buckle_${bIdx}`, buckleGeo, matSteel);
      buckle.position.set(bx, 0.065 * S, L.rRoll + 0.004 * S);
      buckle.rotation.x = -0.30;
      spoolOffset.add(buckle);
    }
    strapGeo.dispose(); buckleGeo.dispose();

    // Recessed core plugs + steel end collars
    const plugProfile = [
      [0, -0.018 * S],
      [L.rCore + 0.018 * S, -0.018 * S],
      [L.rCore + 0.022 * S, 0.008 * S],
      [L.rCore + 0.012 * S, 0.018 * S],
      [0, 0.018 * S]
    ];
    const plugGeo = makeLatheProfile(plugProfile, 20, null, 30);
    for (const sx of [-1, 1]) {
      const plug = makeMesh(`core_end_plug_${sx > 0 ? 'l' : 'r'}`, plugGeo, matSteel);
      plug.rotation.z = -Math.PI * 0.5;
      plug.position.set(sx * (L.halfW + 0.024 * S), 0, 0);
      spoolOffset.add(plug);
    }
    plugGeo.dispose();

    // Hinged front clamp / RFID tag plate (keeps lever_pivot contract active across all presets)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cutterHingeY, L.cutterHingeZ], {
      role: 'clamp_tag_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-60, 0] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

    const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    const tagPlate = markNamedPart(makeMesh('stock_clamp_plate', tagPlateGeo, matFrame));
    tagPlate.position.set(0, 0, 0.028 * S);
    leverOffset.add(tagPlate);
    tagPlateGeo.dispose();

    const rfidLedGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const rfidLed = markNamedPart(makeMesh('rfid_status_led', rfidLedGeo, matLed, false));
    rfidLed.position.set(0.072 * S, 0.012 * S, 0.044 * S);
    leverOffset.add(rfidLed);
    rfidLedGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_stock_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#232830';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CF-3K BULK ROLL', w * 0.5, 42, w - 24);
    }, { width: 256, height: 64, roughness: 0.40, metalness: 0.20 });
    mountSurfaceDecal('stock_tag_label', tagPlate, matTagDecal, [0.16 * S, 0.042 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: leverOffset
    });

    addSocket('top_stack', animGroup, [0, L.rollY + L.rRoll, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, 0.018 * S, L.rRoll + 0.05 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'tool']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_carbon_roll_body',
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