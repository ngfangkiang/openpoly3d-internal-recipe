// Asset: desktop_hole_punch | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (lever_pivot, drawer_tray_pivot, guide_slide_pivot)
// Proportions: Stylized desktop 2/3-hole punch with hollow confetti tray & sliding paper guide

export const meta = {
  id: 'desktop_hole_punch',
  name: 'Desktop Hole Punch',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_stationery', 'hinged_lever', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'hole_punch', 'desk', 'tool', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Paper throat slot between die deck and upper stripper bridge',
    top_stack: 'Top palm pad of hinged handle lever'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cobalt',
      options: ['classic_cobalt', 'studio_graphite', 'cherry_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    punchWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.38,
      step: 0.02
    },
    holeCount: {
      type: 'select',
      group: 'structure',
      default: '2_hole',
      options: ['2_hole', '3_hole']
    },
    hasPaperGuide: {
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
      label: 'Classic Cobalt 2-Hole',
      values: { colorway: 'classic_cobalt', accentColor: '', punchWidth: 0.32, holeCount: '2_hole', hasPaperGuide: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Graphite Punch',
      values: { colorway: 'studio_graphite', accentColor: '', punchWidth: 0.26, holeCount: '2_hole', hasPaperGuide: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Cherry 3-Hole',
      values: { colorway: 'cherry_enamel', accentColor: '', punchWidth: 0.38, holeCount: '3_hole', hasPaperGuide: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Late Office Pressed',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', punchWidth: 0.34, holeCount: '2_hole', hasPaperGuide: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide 3-Hole No Guide',
      values: { colorway: 'cherry_enamel', accentColor: '#FF9E2C', punchWidth: 0.36, holeCount: '3_hole', hasPaperGuide: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'desktop_heavy_stapler',
    'acrylic_tape_dispenser',
    'desk_pen_organizer_cup',
    'ring_binder_folder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cobalt', 'studio_graphite', 'cherry_enamel'], 'classic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const punchWidth = clamp(options.punchWidth, 0.26, 0.38, 0.32);
  const holeCount = pick(options.holeCount, ['2_hole', '3_hole'], '2_hole');
  const hasPaperGuide = options.hasPaperGuide !== undefined ? Boolean(options.hasPaperGuide) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, punchWidth, holeCount, hasPaperGuide, openAmount, nightMode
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
    classic_cobalt:  { body: '#2F6FD6', rubber: '#2B3038', steel: '#C2CDD8', dark: '#3A414A', led: '#00E5FF', paper: '#FFF6E5' },
    studio_graphite: { body: '#464E59', rubber: '#22262C', steel: '#BCC7D2', dark: '#2E343D', led: '#3FB950', paper: '#F7F3EA' },
    cherry_enamel:   { body: '#C93B4B', rubber: '#2C282C', steel: '#C8D1DA', dark: '#3E3840', led: '#FF9E2C', paper: '#FFF8EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const W = punchWidth;
  const D = 0.22;
  const footH = 0.012;
  const baseH = 0.046;
  const skirtW = 0.028;
  const rearWallD = 0.048;
  const deckH = 0.012;
  const throatY = footH + baseH;
  const throatGap = 0.015;
  const bridgeBotY = throatY + throatGap;
  const bridgeH = 0.022;
  const dieZ = 0.038;
  const hingeY = 0.130;
  const hingeZ = -D * 0.5 + 0.036;
  const trayW = W - skirtW * 2 - 0.008;
  const trayH = baseH - deckH - 0.004;
  const trayD = D - rearWallD - 0.010;
  const trayStroke = 0.095;
  const guideStroke = 0.105;
  const holeSpan = W * 0.29;
  const isThreeHole = holeCount === '3_hole';
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    W, D, footH, baseH, skirtW, rearWallD, deckH,
    throatY, throatGap, bridgeBotY, bridgeH, dieZ,
    hingeY, hingeZ, trayW, trayH, trayD, trayStroke,
    guideStroke, holeSpan, isThreeHole, sm
  });

  const matBody = makeMat('mat_punch_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.38,
    clearcoat: 0.32, clearcoatRoughness: 0.26, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_punch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_punch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_punch_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
  });
  const matPaper = makeMat('mat_punch_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.90, metalness: 0.0
  });
  const matLed = makeMat('mat_punch_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cobalt;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_punch_body) matByName.mat_punch_body.color.set(p.body);
    if (matByName.mat_punch_rubber) matByName.mat_punch_rubber.color.set(p.rubber);
    if (matByName.mat_punch_steel) matByName.mat_punch_steel.color.set(p.steel);
    if (matByName.mat_punch_dark) matByName.mat_punch_dark.color.set(p.dark);
    if (matByName.mat_punch_led) {
      matByName.mat_punch_led.color.set(lHex);
      setDayEmissive(matByName.mat_punch_led, lHex, 0.22);
      setNightEmissive(matByName.mat_punch_led, lHex, 1.45);
    }
  });

  // 1. Non-slip rubber feet grounded at y = 0
  const footGeo = makeRoundedBox(0.044, L.footH + 0.004, 0.044, 0.006, 2, L.sm);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`punch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.W * 0.5 - 0.026), L.footH * 0.5 + 0.001, sz * (L.D * 0.5 - 0.026));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted U-frame die-cast base (hollow front bay for confetti tray)
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtW, L.baseH, L.D, 0.007, 2, L.sm));
  for (const sgn of [-1, 1]) {
    const skirt = markNamedPart(makeMesh(`punch_base_skirt_${sgn > 0 ? 'l' : 'r'}`, skirtGeo, matBody));
    skirt.position.set(sgn * (L.W * 0.5 - L.skirtW * 0.5), L.footH + L.baseH * 0.5, 0);
    animGroup.add(skirt);
  }
  skirtGeo.dispose();

  const rearBlockW = L.W - L.skirtW * 2 + 0.016;
  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBlockW, L.baseH, L.rearWallD, 0.007, 2, L.sm));
  const rearBlock = markNamedPart(makeMesh('punch_base_rear', rearBlockGeo, matBody));
  rearBlock.position.set(0, L.footH + L.baseH * 0.5, -L.D * 0.5 + L.rearWallD * 0.5);
  animGroup.add(rearBlock);
  rearBlockGeo.dispose();

  const dieDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.010, L.deckH, L.D - 0.010, 0.004, 2, L.sm));
  const dieDeck = markNamedPart(makeMesh('punch_die_deck', dieDeckGeo, matSteel));
  dieDeck.position.set(0, L.throatY - L.deckH * 0.5, 0);
  animGroup.add(dieDeck);
  dieDeckGeo.dispose();

  const centerMarkGeo = makeRoundedBox(0.016, 0.003, 0.014, 0.0015, 1, 2.5);
  const centerMark = makeMesh('punch_deck_center_mark', centerMarkGeo, matDark);
  centerMark.position.set(0, L.throatY + 0.0012, L.D * 0.5 - 0.018);
  animGroup.add(centerMark);
  centerMarkGeo.dispose();

  // Rear spec plate decal for BACK 3/4 polish
  const matRearDecal = makeCanvasDecal('mat_punch_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D PRO-PUNCH', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('CAP: 30 SHEETS · 80MM', w * 0.5, 88, w - 28);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('punch_rear_plate', rearBlock, matRearDecal, [Math.min(0.11, rearBlockW * 0.65), 0.032], {
    face: '-z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  // 3. Sliding hollow confetti tray (prismatic_slide along +Z)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.trayH * 0.5 + 0.001, L.D * 0.5 - 0.006], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: 0
  }));
  const trayPreviewSlide = openAmount > 0.5 ? (openAmount - 0.5) * 0.7 * L.trayStroke : 0;
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, trayPreviewSlide] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.008, L.trayH * 0.76, 0.003, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('punch_confetti_tray', trayGeo, matRubber));
  trayMesh.position.set(0, 0, -L.trayD * 0.5);
  trayOffset.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = makeRoundedBox(L.trayW * 0.42, 0.012, 0.012, 0.004, 2, 2.4);
  const trayLip = makeMesh('punch_tray_pull_lip', trayLipGeo, matDark);
  trayLip.position.set(0, -0.002, 0.004);
  trayOffset.add(trayLip);
  trayLipGeo.dispose();

  const rDot = 0.0075;
  const confettiGeo = new THREE.CylinderGeometry(rDot, rDot, 0.0024, 8);
  const confettiSpots = [
    [-0.055, -0.045], [-0.024, -0.068], [0.008, -0.052],
    [0.036, -0.072], [0.058, -0.042], [-0.008, -0.095]
  ];
  for (const [idx, [cx, cz]] of confettiSpots.entries()) {
    const dot = makeMesh(`punch_confetti_dot_${idx + 1}`, confettiGeo, matPaper, false);
    dot.position.set(clamp(cx, -L.trayW * 0.36, L.trayW * 0.36, 0), -L.trayH * 0.5 + 0.0085 + (idx % 2) * 0.0018, cz);
    dot.rotation.set((idx % 3 - 1) * 0.05, idx * 0.7, 0);
    trayOffset.add(dot);
  }
  confettiGeo.dispose();

  // 4. Stanchions, upper stripper bridge, rear gussets, hinge axle & lock latch
  const stanchionH = L.hingeY - L.throatY + 0.022;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, stanchionH, 0.118, 0.005, 2, L.sm));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0], [0.028, 0], [-0.012, 0.046], [-0.032, 0.046]],
    0.012, 0.0025, { axis: 'x', cornerRadius: 0.003, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.W * 0.5 - 0.022);
    const stanchion = markNamedPart(makeMesh(`punch_stanchion_${tag}`, stanchionGeo, matDark));
    stanchion.position.set(sx, L.throatY + stanchionH * 0.5 - 0.010, -0.022);
    animGroup.add(stanchion);

    const gusset = makeMesh(`punch_rear_gusset_${tag}`, gussetGeo, matBody);
    gusset.position.set(sgn * (L.W * 0.5 - 0.042), L.throatY - 0.004, L.hingeZ + 0.010);
    animGroup.add(gusset);
  }
  stanchionGeo.dispose();
  gussetGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.032, L.bridgeH, 0.064, 0.005, 2, L.sm));
  const bridge = markNamedPart(makeMesh('punch_stripper_bridge', bridgeGeo, matBody));
  bridge.position.set(0, L.bridgeBotY + L.bridgeH * 0.5, L.dieZ);
  animGroup.add(bridge);
  bridgeGeo.dispose();

  const rAxle = 0.010;
  makeStrutBetween('punch_hinge_axle', [-L.W * 0.5 + 0.006, L.hingeY, L.hingeZ], [L.W * 0.5 - 0.006, L.hingeY, L.hingeZ], rAxle, matSteel, { parent: animGroup, embed: 0.008, radialSeg: 12 });

  const axleCapGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.006], [0.011, 0.010], [0, 0.010]], 12);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`punch_axle_cap_${sgn > 0 ? 'l' : 'r'}`, axleCapGeo, matSteel);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.W * 0.5 - 0.008), L.hingeY, L.hingeZ);
    animGroup.add(cap);
  }
  axleCapGeo.dispose();

  // Asymmetric handle lock-down latch on rear-left stanchion
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.014, 0.028, 0.003, 1, 2.5));
  const lockLatch = markNamedPart(makeMesh('punch_lock_latch', latchGeo, matSteel));
  lockLatch.position.set(L.W * 0.5 - 0.006, L.hingeY - 0.024, L.hingeZ + 0.024);
  animGroup.add(lockLatch);
  latchGeo.dispose();

  // 5. Precision punch die collars, bores, plungers, return springs & plunger caps
  const holeXs = L.isThreeHole ? [-L.holeSpan, 0, L.holeSpan] : [-L.holeSpan, L.holeSpan];
  const rPin = 0.009;
  const plungerTravel = openAmount * 0.014;
  const plungerH = 0.044;
  const plungerBaseY = L.throatY + 0.012 - plungerTravel;

  const dieRingGeo = new THREE.TorusGeometry(rPin + 0.004, 0.0028, 8, 16);
  const dieBoreGeo = new THREE.CylinderGeometry(rPin + 0.001, rPin + 0.001, 0.004, 12);
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, plungerH, 12);
  const capGeo = makeLatheProfile([[0, 0], [0.0145, 0], [0.0145, 0.005], [0.011, 0.009], [0, 0.009]], 12);
  const springCoilGeo = new THREE.TorusGeometry(rPin + 0.0045, 0.0022, 6, 14);

  for (const [idx, hx] of holeXs.entries()) {
    const n = idx + 1;
    const dieRing = makeMesh(`punch_die_ring_${n}`, dieRingGeo, matSteel);
    dieRing.rotation.x = Math.PI * 0.5;
    dieRing.position.set(hx, L.throatY + 0.001, L.dieZ);
    animGroup.add(dieRing);

    const dieBore = makeMesh(`punch_die_bore_${n}`, dieBoreGeo, matRubber, false);
    dieBore.position.set(hx, L.throatY + 0.0005, L.dieZ);
    animGroup.add(dieBore);

    const pin = markNamedPart(makeMesh(`punch_pin_${n}`, pinGeo, matSteel));
    pin.position.set(hx, plungerBaseY + plungerH * 0.5, L.dieZ);
    animGroup.add(pin);

    const pCap = makeMesh(`punch_plunger_cap_${n}`, capGeo, matDark);
    pCap.position.set(hx, plungerBaseY + plungerH - 0.002, L.dieZ);
    animGroup.add(pCap);

    const springBotY = L.bridgeBotY + L.bridgeH + 0.002;
    const springTopY = plungerBaseY + plungerH - 0.006;
    const coilCount = 4;
    for (let c = 0; c < coilCount; c++) {
      const t = (c + 0.5) / coilCount;
      const coil = makeMesh(`punch_spring_${n}_${c + 1}`, springCoilGeo, matDark, false);
      coil.rotation.x = Math.PI * 0.5 + 0.08;
      coil.position.set(hx, springBotY + t * Math.max(0.012, springTopY - springBotY), L.dieZ);
      animGroup.add(coil);
    }
  }
  dieRingGeo.dispose(); dieBoreGeo.dispose(); pinGeo.dispose(); capGeo.dispose(); springCoilGeo.dispose();

  // 6. Optional sliding paper-size alignment guide (prismatic_slide along +X)
  if (hasPaperGuide) {
    const guidePivot = markNamedPart(mountPivotAtLocal('guide_slide_pivot', animGroup, [L.W * 0.5 - 0.014, L.throatY - 0.006, L.dieZ - 0.018], {
      role: 'guide_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [0, L.guideStroke] },
      defaultOpenRatio: 0.5
    }));
    const guideOffset = makeOffsetGroup(guidePivot, 'guide_slide_offset', { pos: [0.048, 0, 0] });

    const barLen = 0.135;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.0055, 0.026, 0.0018, 1, 2.5));
    const guideBar = markNamedPart(makeMesh('paper_guide_bar', barGeo, matSteel));
    guideBar.position.set(barLen * 0.5 - 0.062, 0, 0);
    guideOffset.add(guideBar);
    barGeo.dispose();

    const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.028, 0.044, 0.003, 2, 2.4));
    const guideStop = markNamedPart(makeMesh('paper_guide_stop', stopGeo, matRubber));
    guideStop.position.set(barLen - 0.066, 0.012, 0.008);
    guideOffset.add(guideStop);
    stopGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_paper_guide_ruler', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262C';
      for (let i = 1; i < 16; i++) {
        const x = (i / 16) * w;
        const th = i % 4 === 0 ? 22 : 12;
        ctx2d.fillRect(x - 1.5, 0, 3, th);
      }
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('A4   B5   A5   LTR', w * 0.5, 50, w - 16);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('paper_guide_ruler_decal', guideBar, matRulerDecal, [0.092, 0.020], {
      face: '+y',
      offsetUV: [0.012, 0],
      surfaceOffset: 0.0022,
      parent: guideOffset
    });
  }

  // 7. Hinged ergonomic handle lever (Zeroed Rest Pose + makeOffsetGroup preview press)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.28, 0, 0] });

  const cheekPts = [
    [-0.020, -0.015], [-0.020, 0.018], [0.042, 0.042], [0.132, 0.058],
    [0.184, 0.054], [0.196, 0.034], [0.180, 0.014], [0.128, 0.002],
    [0.092, -0.002], [0.042, 0.010], [0.006, -0.014]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.018, 0.0035, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 2
  }));
  const cheekX = L.W * 0.5 - 0.044;
  for (const sgn of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`lever_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(sgn * cheekX, 0, 0);
    leverOffset.add(cheek);
  }
  cheekGeo.dispose();

  const shellW = cheekX * 2 + 0.018;
  const handleShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(shellW, 0.028, 0.165, 0.009, 2, L.sm));
  const handleShell = markNamedPart(makeMesh('lever_handle_shell', handleShellGeo, matBody));
  handleShell.position.set(0, 0.044, 0.112);
  handleShell.rotation.x = -0.14;
  leverOffset.add(handleShell);
  handleShellGeo.dispose();

  const palmPadGeo = makeRoundedBox(shellW * 0.78, 0.014, 0.122, 0.006, 2, 2.3);
  const palmPad = markNamedPart(makeMesh('lever_palm_pad', palmPadGeo, matRubber));
  palmPad.position.set(0, 0.056, 0.118);
  palmPad.rotation.x = -0.14;
  leverOffset.add(palmPad);
  palmPadGeo.dispose();

  // Tactile finger-grip ribs at the front edge of the palm pad
  const ribGeo = makeRoundedBox(shellW * 0.56, 0.004, 0.005, 0.0018, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`lever_grip_rib_${i + 1}`, ribGeo, matDark);
    rib.position.set(0, 0.062 + i * 0.0014, 0.152 + i * 0.010);
    rib.rotation.x = -0.14;
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  // Internal cam bar bridging both cheeks to press all 2 or 3 punch plungers evenly
  const camBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(shellW - 0.012, 0.016, 0.032, 0.004, 1, 2.5));
  const camBar = markNamedPart(makeMesh('lever_cam_bar', camBarGeo, matDark));
  camBar.position.set(0, 0.006, L.dieZ - L.hingeZ);
  leverOffset.add(camBar);
  camBarGeo.dispose();

  // Localized front alignment LED bar (day/night decoupled)
  const ledGeo = makeRoundedBox(0.054, 0.007, 0.009, 0.0025, 1, 2.4);
  const alignLed = markNamedPart(makeMesh('punch_align_led', ledGeo, matLed, false));
  alignLed.position.set(0, 0.044, 0.194);
  leverOffset.add(alignLed);
  ledGeo.dispose();

  // Top-down brand & capacity badge decal
  const matTopBadge = makeCanvasDecal('mat_punch_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(L.isThreeHole ? 'PRO-PUNCH 3H' : 'PRO-PUNCH 2H', w * 0.5, 58, w - 28);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HEAVY DUTY · A4/LTR', w * 0.5, 96, w - 28);
  }, { width: 256, height: 120, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('punch_top_badge', palmPad, matTopBadge, [Math.min(0.11, shellW * 0.48), 0.048], {
    face: '+y',
    offsetUV: [0, 0.014],
    surfaceOffset: 0.0032,
    parent: leverOffset
  });

  // 8. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.throatY + L.throatGap * 0.5, L.dieZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, 0.065, 0.118], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_hole_punch_main',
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