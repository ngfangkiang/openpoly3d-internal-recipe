// Asset: three_hole_paper_punch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty desktop 3-hole paper punch with articulated pressing lever,
// 3 C-frame punch turrets with return springs, pull-out confetti tray, and sliding paper guide.

export const meta = {
  id: 'three_hole_paper_punch',
  name: 'Three Hole Paper Punch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'desk', 'paper_punch', 'retro_tech', 'mechanism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the pressing lever handle for stacking lightweight desk items',
    interior_socket: 'Inside the pull-out confetti chip tray cavity',
    slot_1: 'Left punch station alignment point on the steel paper feed deck',
    slot_2: 'Center punch station alignment point on the steel paper feed deck',
    slot_3: 'Right punch station alignment point on the steel paper feed deck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_slate',
      options: ['classic_slate', 'studio_sage', 'brass_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    punchWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasPaperGuide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Classic Heavy-Duty Punch',
      values: { colorway: 'classic_slate', accentColor: '', punchWidth: 0.36, hasPaperGuide: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Punch',
      values: { colorway: 'studio_sage', accentColor: '', punchWidth: 0.28, hasPaperGuide: false, pressAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide-Format Studio Punch',
      values: { colorway: 'brass_archive', accentColor: '', punchWidth: 0.46, hasPaperGuide: true, pressAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alignment Edition',
      values: { colorway: 'classic_slate', accentColor: '#00E5FF', punchWidth: 0.38, hasPaperGuide: true, pressAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined No-Guide Punch',
      values: { colorway: 'brass_archive', accentColor: '#FF9E2C', punchWidth: 0.40, hasPaperGuide: false, pressAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_duty_desk_stapler',
    'rotary_tape_dispenser',
    'vintage_desk_calendar',
    'metal_document_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_slate', 'studio_sage', 'brass_archive'], 'classic_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const punchWidth = clamp(options.punchWidth, 0.28, 0.46, 0.36);
  const hasPaperGuide = options.hasPaperGuide !== undefined ? Boolean(options.hasPaperGuide) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, punchWidth, hasPaperGuide, pressAmount, nightMode, scale: scaleVal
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
    classic_slate: { body: '#3C4654', rubber: '#262B33', steel: '#C2CDD8', brass: '#D4A24C', dark: '#2E343D', led: '#00E5FF', paper: '#F7F3E8' },
    studio_sage:   { body: '#4D7362', rubber: '#2B332F', steel: '#C9D3DC', brass: '#D9AE5F', dark: '#313B36', led: '#FF9E2C', paper: '#FFF6E5' },
    brass_archive: { body: '#7C4233', rubber: '#2D2420', steel: '#B8C2CC', brass: '#E0B24C', dark: '#3A2E2A', led: '#FF9E2C', paper: '#F4EAD5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = punchWidth * S;
  const baseD = 0.16 * S;
  const footH = 0.008 * S;
  const padH = 0.010 * S;
  const baseH = 0.036 * S;
  const deckH = 0.008 * S;
  const baseBotY = footH + padH - 0.002 * S;
  const baseTopY = baseBotY + baseH;
  const deckTopY = baseTopY + deckH - 0.002 * S;
  const slotGap = 0.010 * S;
  const spineH = 0.042 * S;
  const spineD = 0.044 * S;
  const hingeY = deckTopY + 0.032 * S;
  const hingeZ = -baseD * 0.5 + 0.020 * S;
  const holeSpan = baseW * 0.34;
  const punchZ = 0.010 * S;
  const turretH = 0.036 * S;
  const turretW = 0.026 * S;
  const trayW = baseW - 0.040 * S;
  const trayH = baseH - 0.012 * S;
  const trayD = baseD * 0.56;
  const pressAngle = pressAmount * 0.16;
  const pressDrop = pressAmount * 0.011 * S;
  const leverArmX = baseW * 0.41;
  const handleW = baseW * 0.88;
  const handleH = 0.024 * S;
  const handleD = 0.046 * S;
  const rPin = 0.0046 * S;
  const rCollar = 0.0095 * S;
  const rAxle = 0.0052 * S;
  const rFoot = 0.014 * S;
  const rKnob = 0.0085 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, padH, baseH, deckH, baseBotY, baseTopY, deckTopY,
    slotGap, spineH, spineD, hingeY, hingeZ, holeSpan, punchZ, turretH, turretW,
    trayW, trayH, trayD, pressAngle, pressDrop, leverArmX, handleW, handleH, handleD,
    rPin, rCollar, rAxle, rFoot, rKnob, hasPaperGuide
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.4;
  const matBody = makeMat('mat_punch_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22
  });
  const matRubber = makeMat('mat_punch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matSteel = makeMat('mat_punch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_punch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_punch_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.24
  });
  const matWindow = makeMat('mat_punch_window', 'glass_clear', {
    color: '#A9CBE0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matPaper = makeMat('mat_punch_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matLed = makeMat('mat_punch_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_punch_body) matByName.mat_punch_body.color.set(p.body);
    if (matByName.mat_punch_rubber) matByName.mat_punch_rubber.color.set(p.rubber);
    if (matByName.mat_punch_steel) matByName.mat_punch_steel.color.set(p.steel);
    if (matByName.mat_punch_brass) matByName.mat_punch_brass.color.set(p.brass);
    if (matByName.mat_punch_dark) matByName.mat_punch_dark.color.set(p.dark);
    if (matByName.mat_punch_paper) matByName.mat_punch_paper.color.set(p.paper);
    if (matByName.mat_punch_led) {
      matByName.mat_punch_led.color.set(lHex);
      setDayEmissive(matByName.mat_punch_led, lHex, 0.18);
      setNightEmissive(matByName.mat_punch_led, lHex, 1.45);
    }
  });

  // 1. Non-slip rubber feet & cushioned base pad
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.86, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`punch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), 0, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const padGeo = makeRoundedBox(L.baseW * 1.01, L.padH, L.baseD * 1.01, 0.006 * S, 2, smoothVal);
  const padMesh = markNamedPart(makeMesh('punch_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.footH + L.padH * 0.5 - 0.001 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Recessed cast-metal lower chassis base (native +Z cavity for confetti tray)
  const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, 0.016 * S, L.baseD * 0.62, 0.006 * S, { upAxis: '+z' }
  ));
  const baseMesh = markNamedPart(makeMesh('punch_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Steel paper-feed anvil deck
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW - 0.014 * S, L.deckH, L.baseD - 0.012 * S, 0.003 * S, 2, 2.6
  ));
  const deckMesh = markNamedPart(makeMesh('punch_paper_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Rear structural spine, stiffening ribs, and rear spec plate (back_34 detail)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW * 0.96, L.spineH, L.spineD, 0.009 * S, 2, smoothVal
  ));
  const spineMesh = markNamedPart(makeMesh('punch_rear_spine', spineGeo, matBody));
  spineMesh.position.set(0, L.deckTopY + L.spineH * 0.5 - 0.006 * S, -L.baseD * 0.5 + L.spineD * 0.5);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.spineH * 0.72, 0.012 * S, 0.003 * S, 1, 2.8));
  for (const [ri, rx] of [[1, -L.holeSpan * 0.52], [2, 0], [3, L.holeSpan * 0.52]]) {
    const rib = makeMesh(`punch_rear_rib_${ri}`, ribGeo, matDark);
    rib.position.set(rx, L.deckTopY + L.spineH * 0.42, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_punch_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 3H-PRO', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('108MM · 20 SHEETS', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('punch_rear_spec_plate', baseMesh, matRearPlateDecal, [0.105 * S, 0.024 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear hinge clevis lugs & through-axle rod
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`punch_hinge_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.position.set(sx * (L.leverArmX + 0.015 * S), L.hingeY - 0.004 * S, L.hingeZ);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const axleLen = L.leverArmX * 2 + 0.052 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5], [L.rAxle * 1.4, -axleLen * 0.5], [L.rAxle * 1.4, -axleLen * 0.5 + 0.005 * S],
    [L.rAxle, -axleLen * 0.5 + 0.006 * S], [L.rAxle, axleLen * 0.5 - 0.006 * S],
    [L.rAxle * 1.4, axleLen * 0.5 - 0.005 * S], [L.rAxle * 1.4, axleLen * 0.5], [0, axleLen * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('punch_hinge_axle', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 3. Three C-frame punch turrets, die rings, collars, return springs, and steel punch pins
  const turretProfile = [
    [-L.baseD * 0.44, -0.006 * S],
    [-L.baseD * 0.44, L.turretH],
    [0.034 * S, L.turretH],
    [0.034 * S, L.slotGap],
    [-0.022 * S, L.slotGap],
    [-0.022 * S, -0.006 * S]
  ];
  const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    turretProfile, L.turretW, 0.003 * S, { axis: 'x', cornerRadius: 0.0035 * S, bevelSegments: 1 }
  ));
  const dieRingGeo = makeLatheProfile([
    [0, 0], [L.rPin * 1.65, 0], [L.rPin * 1.65, 0.003 * S], [L.rPin * 1.1, 0.003 * S], [0, 0.001 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 1.15, 0], [L.rCollar * 1.15, 0.004 * S],
    [L.rCollar * 0.92, 0.006 * S], [L.rCollar * 0.88, 0.011 * S], [0, 0.011 * S]
  ], 16);
  const pinLen = L.turretH + 0.022 * S;
  const pinGeo = makeLatheProfile([
    [0, 0], [L.rPin * 0.95, 0], [L.rPin, 0.004 * S],
    [L.rPin, pinLen - 0.005 * S], [L.rPin * 1.75, pinLen - 0.004 * S],
    [L.rPin * 1.75, pinLen], [0, pinLen]
  ], 14);
  const springGeo = makeLatheProfile([
    [0, 0], [L.rPin * 1.55, 0], [L.rPin * 1.35, 0.003 * S],
    [L.rPin * 1.60, 0.0055 * S], [L.rPin * 1.35, 0.008 * S],
    [L.rPin * 1.60, 0.0105 * S], [L.rPin * 1.35, 0.013 * S],
    [L.rPin * 1.55, 0.015 * S], [0, 0.015 * S]
  ], 14);

  const holeXs = [-L.holeSpan, 0, L.holeSpan];
  for (const [idx, hx] of holeXs.entries()) {
    const num = idx + 1;
    const turret = markNamedPart(makeMesh(`punch_turret_${num}`, turretGeo, matBody));
    turret.position.set(hx, L.deckTopY, 0);
    animGroup.add(turret);

    const dieRing = makeMesh(`punch_die_ring_${num}`, dieRingGeo, matDark);
    dieRing.position.set(hx, L.deckTopY - 0.001 * S, L.punchZ);
    animGroup.add(dieRing);

    const collar = makeMesh(`punch_collar_${num}`, collarGeo, matBrass);
    collar.position.set(hx, L.deckTopY + L.turretH - 0.002 * S, L.punchZ);
    animGroup.add(collar);

    const spring = makeMesh(`punch_spring_${num}`, springGeo, matSteel);
    spring.position.set(hx, L.deckTopY + L.turretH + 0.007 * S, L.punchZ);
    spring.scale.set(1, 1 - pressAmount * 0.25, 1);
    animGroup.add(spring);

    const pin = markNamedPart(makeMesh(`punch_pin_${num}`, pinGeo, matSteel));
    pin.position.set(hx, L.deckTopY + L.slotGap + 0.002 * S - L.pressDrop, L.punchZ);
    animGroup.add(pin);
  }
  turretGeo.dispose(); dieRingGeo.dispose(); collarGeo.dispose(); pinGeo.dispose(); springGeo.dispose();

  // Localized center front alignment bezel & LED indicator (nightMode roundtrip)
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const bezelMesh = makeMesh('punch_align_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.deckTopY + L.turretH * 0.68, 0.036 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const ledMesh = markNamedPart(makeMesh('punch_align_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.deckTopY + L.turretH * 0.68, 0.040 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 4. Pull-out confetti chip tray (prismatic_slide along +Z)
  const traySlidePivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, L.baseBotY + 0.006 * S, L.baseD * 0.5 - L.trayD * 0.5 - 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.075 * S] },
    defaultOpenRatio: 0.15
  }));
  const trayOffset = makeOffsetGroup(traySlidePivot, 'tray_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0.010 * S] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.007 * S, L.trayH * 0.72, 0.003 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('chip_tray_box', trayGeo, matDark));
  trayMesh.position.set(0, L.trayH * 0.5, 0);
  trayOffset.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.52, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const trayLip = makeMesh('chip_tray_handle', trayLipGeo, matBrass);
  trayLip.position.set(0, L.trayH * 0.45, L.trayD * 0.5 + 0.004 * S);
  trayOffset.add(trayLip);
  trayLipGeo.dispose();

  const windowGeo = makeRoundedBox(L.trayW * 0.28, L.trayH * 0.44, 0.004 * S, 0.0015 * S, 1, 2.2);
  const trayWindow = makeMesh('chip_tray_window', windowGeo, matWindow, false);
  trayWindow.position.set(-L.trayW * 0.30, L.trayH * 0.48, L.trayD * 0.5 + 0.002 * S);
  trayOffset.add(trayWindow);
  windowGeo.dispose();

  // Punched paper confetti mounds inside hollow tray
  const confettiGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.4, scaleY: 0.28, scaleZ: 0.9, seed: 11
  });
  for (const [ci, cx] of [[1, -L.holeSpan * 0.85], [2, 0], [3, L.holeSpan * 0.85]]) {
    const pile = makeMesh(`confetti_pile_${ci}`, confettiGeo, matPaper);
    pile.position.set(cx, L.trayH * 0.38, 0);
    trayOffset.add(pile);
  }
  confettiGeo.dispose();

  // 5. Optional sliding calibrated paper-alignment ruler (structure knob)
  if (L.hasPaperGuide) {
    const guidePivot = markNamedPart(mountPivotAtLocal('guide_slide_pivot', animGroup, [L.baseW * 0.5 - 0.012 * S, L.deckTopY + 0.002 * S, 0.004 * S], {
      role: 'ruler_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [0, 0.085 * S] },
      defaultOpenRatio: 0.45
    }));
    const guideOffset = makeOffsetGroup(guidePivot, 'guide_slide_offset', { rot: [0, 0, 0], pos: [0.036 * S, 0, 0] });

    const railLen = 0.095 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.005 * S, 0.026 * S, 0.0015 * S, 1, 2.8));
    const railMesh = markNamedPart(makeMesh('paper_guide_rail', railGeo, matSteel));
    railMesh.position.set(railLen * 0.25, 0, 0);
    guideOffset.add(railMesh);
    railGeo.dispose();

    const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.002 * S], [0.010 * S, -0.002 * S], [0.010 * S, 0.022 * S], [0.002 * S, 0.022 * S]],
      0.036 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const stopMesh = markNamedPart(makeMesh('paper_guide_stop', stopGeo, matBody));
    stopMesh.position.set(railLen * 0.72, 0.002 * S, 0);
    guideOffset.add(stopMesh);
    stopGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_punch_ruler_scale', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D5DEE6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E242B';
      for (let i = 0; i < 16; i++) {
        const tx = 14 + i * 14;
        const th = i % 4 === 0 ? 22 : 12;
        ctx2d.fillRect(tx, 4, 3, th);
      }
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('A4   LTR   B5', w * 0.5, h * 0.72, w - 20);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.20 });
    mountSurfaceDecal('paper_guide_ruler_decal', railMesh, matRulerDecal, [railLen * 0.82, 0.019 * S], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.003 * S,
      parent: guideOffset
    });

    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.006 * S],
      [L.rKnob, 0.007 * S], [L.rKnob, 0.014 * S], [L.rKnob * 0.85, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const knobMesh = markNamedPart(makeMesh('paper_guide_lock_knob', knobGeo, matBrass));
    knobMesh.position.set(L.baseW * 0.5 - 0.018 * S, L.deckTopY + 0.004 * S, 0.036 * S);
    animGroup.add(knobMesh);
    knobGeo.dispose();
  }

  // Asymmetric brass handle-lock latch on right (-X) rear shoulder
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.022 * S, 0.0025 * S, 1, 2.6));
  const latchMesh = makeMesh('punch_lock_latch', latchGeo, matBrass);
  latchMesh.position.set(-L.baseW * 0.5 + 0.004 * S, L.deckTopY + L.spineH * 0.55, -L.baseD * 0.28);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // 6. Articulated Pressing Lever (hinge_mechanism at rear hingeY/hingeZ)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 18] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [L.pressAngle, 0, 0] });

  const armProfile = [
    [-0.014 * S, -0.012 * S],
    [-0.014 * S, 0.016 * S],
    [0.042 * S, 0.044 * S],
    [0.132 * S, 0.054 * S],
    [0.144 * S, 0.038 * S],
    [0.120 * S, 0.026 * S],
    [0.042 * S, 0.022 * S],
    [0.006 * S, -0.012 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    armProfile, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const arm = markNamedPart(makeMesh(`lever_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBody));
    arm.position.set(sx * L.leverArmX, 0, 0);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  // Cross striker yoke bar directly over the 3 punch plunger caps
  const yokeZ = L.punchZ - L.hingeZ;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leverArmX * 2 + 0.006 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.5));
  const yokeMesh = markNamedPart(makeMesh('lever_striker_yoke', yokeGeo, matSteel));
  yokeMesh.position.set(0, 0.036 * S, yokeZ);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Cushioned ergonomic palm grip bar
  const handleGeo = makeRoundedBox(L.handleW, L.handleH, L.handleD, 0.010 * S, 2, 2.2);
  const handleMesh = markNamedPart(makeMesh('lever_palm_grip', handleGeo, matRubber));
  handleMesh.position.set(0, 0.045 * S, 0.126 * S);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  // Top metallic inlay plate + top-down alignment graphic decal
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.62, 0.006 * S, L.handleD * 0.56, 0.002 * S, 1, 2.6));
  const badgeMesh = markNamedPart(makeMesh('lever_top_badge', badgeGeo, matBody));
  badgeMesh.position.set(0, 0.045 * S + L.handleH * 0.5 + 0.001 * S, 0.126 * S);
  leverOffset.add(badgeMesh);
  badgeGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_punch_top_graphic', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (const cx of [w * 0.22, w * 0.5, w * 0.78]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.38, 10, 0, Math.PI * 2);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3-HOLE PRECISION PUNCH', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('lever_top_alignment_decal', badgeMesh, matTopDecal, [L.handleW * 0.54, L.handleD * 0.44], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: leverOffset
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, 0.045 * S + L.handleH * 0.5 + 0.004 * S, 0.126 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', trayOffset, [0, L.trayH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  for (const [idx, hx] of holeXs.entries()) {
    addSocket(`slot_${idx + 1}`, animGroup, [hx, L.deckTopY + 0.002 * S, L.punchZ], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_punch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_punch_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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