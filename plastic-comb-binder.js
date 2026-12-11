// Asset: plastic_comb_binder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop plastic comb binding machine with articulated punch lever, comb spreader rake, and waste chip drawer.

export const meta = {
  id: 'plastic_comb_binder',
  name: 'Plastic Comb Binder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_appliance', 'hinged_lever', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['office', 'binder', 'stationery', 'desk', 'equipment', 'print_shop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the slide-out waste chip tray for paper confetti or small pickups',
    top_stack: 'On the front paper feed platen for placing documents, folders, or small office props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'clean_ivory', 'cobalt_office']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.04
    },
    hasLoadedComb: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Binder',
      values: { colorway: 'studio_graphite', accentColor: '', binderWidth: 0.42, hasLoadedComb: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ivory',
      values: { colorway: 'clean_ivory', accentColor: '', binderWidth: 0.34, hasLoadedComb: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Cobalt Punching',
      values: { colorway: 'cobalt_office', accentColor: '', binderWidth: 0.50, hasLoadedComb: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Print Shop Active',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', binderWidth: 0.42, hasLoadedComb: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Ivory Deck',
      values: { colorway: 'clean_ivory', accentColor: '#FF9E2C', binderWidth: 0.46, hasLoadedComb: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desktop_paper_shredder',
    'heavy_duty_paper_guillotine',
    'office_thermal_laminator',
    'stacked_a4_ream_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'clean_ivory', 'cobalt_office'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binderWidth = clamp(options.binderWidth, 0.34, 0.50, 0.42);
  const hasLoadedComb = options.hasLoadedComb !== undefined ? Boolean(options.hasLoadedComb) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, binderWidth, hasLoadedComb, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_graphite: { body: '#3C434F', deck: '#D8DEE6', trim: '#262B34', chrome: '#C0CBD6', comb: '#2F6FD6', rubber: '#22262E', led: '#00E5FF' },
    clean_ivory:     { body: '#E8E4DA', deck: '#F4F1EA', trim: '#525964', chrome: '#B8C4D0', comb: '#C93B4B', rubber: '#333942', led: '#3FB950' },
    cobalt_office:   { body: '#2B4C7E', deck: '#E4EAF2', trim: '#1F2A3A', chrome: '#C4CFD9', comb: '#FF9E2C', rubber: '#242932', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);
  const combHex = resolveHex(accentColor, pal.comb);

  const bodyW = binderWidth * S;
  const bodyD = 0.32 * S;
  const footH = 0.014 * S;
  const baseH = 0.058 * S;
  const deckH = 0.016 * S;
  const deckD = 0.19 * S;
  const deckZ = bodyD * 0.5 - deckD * 0.5 - 0.006 * S;
  const deckTopY = footH + baseH + 0.010 * S;
  const upperH = 0.105 * S;
  const upperD = 0.135 * S;
  const upperZ = -bodyD * 0.5 + upperD * 0.5 + 0.006 * S;
  const upperTopY = footH + baseH + upperH - 0.008 * S;
  const upperFrontZ = upperZ + upperD * 0.5;
  const rakeZ = upperZ + 0.016 * S;
  const rakeHalfW = bodyW * 0.41;
  const toothCount = clampInt(Math.round(binderWidth * 36), 11, 19, 15);
  const leverPivotX = -(bodyW * 0.5 + 0.014 * S);
  const leverPivotY = footH + baseH + upperH * 0.52;
  const leverPivotZ = upperZ + 0.008 * S;
  const leverArmLen = 0.23 * S;
  const drawerW = bodyW * 0.56;
  const drawerH = 0.036 * S;
  const drawerD = 0.145 * S;
  const drawerY = footH + baseH * 0.46;
  const drawerStroke = 0.095 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, deckH, deckD, deckZ, deckTopY,
    upperH, upperD, upperZ, upperTopY, upperFrontZ, rakeZ, rakeHalfW, toothCount,
    leverPivotX, leverPivotY, leverPivotZ, leverArmLen,
    drawerW, drawerH, drawerD, drawerY, drawerStroke
  });

  const sm = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_binder_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matDeck = makeMat('mat_binder_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.48, metalness: 0.03
  });
  const matTrim = makeMat('mat_binder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.05, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_binder_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_binder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matComb = makeMat('mat_binder_comb', 'cloth_accent', {
    color: combHex, roughness: 0.30, metalness: 0.04
  });
  const matPaper = makeMat('mat_binder_paper', 'primary_surface', {
    color: '#F7F5EF', roughness: 0.88, metalness: 0.0
  });
  const matLed = makeMat('mat_binder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const lHex = rHex(applied.accentColor, p.led);
    const cHex = rHex(applied.accentColor, p.comb);
    if (matByName.mat_binder_body) matByName.mat_binder_body.color.set(p.body);
    if (matByName.mat_binder_deck) matByName.mat_binder_deck.color.set(p.deck);
    if (matByName.mat_binder_trim) matByName.mat_binder_trim.color.set(p.trim);
    if (matByName.mat_binder_chrome) matByName.mat_binder_chrome.color.set(p.chrome);
    if (matByName.mat_binder_rubber) matByName.mat_binder_rubber.color.set(p.rubber);
    if (matByName.mat_binder_comb) matByName.mat_binder_comb.color.set(cHex);
    if (matByName.mat_binder_led) {
      matByName.mat_binder_led.color.set(lHex);
      setDayEmissive(matByName.mat_binder_led, lHex, 0.22);
      setNightEmissive(matByName.mat_binder_led, lHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.005 * S], [0.018 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`binder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerMesh = markNamedPart(makeMesh(
    'binder_chassis_lower',
    makeRoundedBox(L.bodyW, L.baseH, L.bodyD, 0.014 * S, 2, sm),
    matBody
  ));
  lowerMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.003 * S, 0);
  animGroup.add(lowerMesh);

  const deckMesh = markNamedPart(makeMesh(
    'binder_paper_deck',
    makeRoundedBox(L.bodyW - 0.020 * S, L.deckH, L.deckD, 0.006 * S, 2, sm),
    matDeck
  ));
  deckMesh.position.set(0, L.deckTopY - L.deckH * 0.5, L.deckZ);
  animGroup.add(deckMesh);

  const upperMesh = markNamedPart(makeMesh(
    'binder_chassis_upper',
    makeRoundedBox(L.bodyW - 0.008 * S, L.upperH, L.upperD, 0.016 * S, 2, sm, 0.94),
    matBody
  ));
  upperMesh.position.set(0, L.footH + L.baseH + L.upperH * 0.5 - 0.008 * S, L.upperZ);
  animGroup.add(upperMesh);

  const throatRecess = markNamedPart(makeMesh(
    'binder_throat_recess',
    makeRecessedPanel(L.bodyW * 0.84, 0.028 * S, 0.018 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' }),
    matTrim
  ));
  throatRecess.position.set(0, L.deckTopY + 0.012 * S, L.upperFrontZ + 0.004 * S);
  animGroup.add(throatRecess);

  const dieBar = makeMesh(
    'binder_throat_die_bar',
    makeRoundedBox(L.bodyW * 0.78, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4),
    matChrome
  );
  dieBar.position.set(0, L.deckTopY + 0.018 * S, L.upperFrontZ + 0.005 * S);
  animGroup.add(dieBar);

  const marginRail = makeMesh(
    'binder_margin_rail',
    makeRoundedBox(0.016 * S, 0.008 * S, L.deckD * 0.78, 0.003 * S, 1, 2.4),
    matTrim
  );
  marginRail.position.set(L.bodyW * 0.40, L.deckTopY + 0.002 * S, L.deckZ - 0.008 * S);
  const marginSlider = markNamedPart(makeMesh(
    'binder_margin_slider',
    bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.020 * S, 0.056 * S, 0.005 * S, 1, 2.4)),
    matComb
  ));
  marginSlider.position.set(L.bodyW * 0.40, L.deckTopY + 0.010 * S, L.deckZ - 0.032 * S);
  const rKnob = 0.010 * S;
  const marginKnobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.012 * S], [rKnob * 0.85, 0.014 * S], [0, 0.014 * S]], 10);
  const marginKnob = makeMesh('binder_margin_knob', marginKnobGeo, matChrome);
  marginKnob.position.set(L.bodyW * 0.40, L.deckTopY + 0.018 * S, L.deckZ - 0.032 * S);
  animGroup.add(marginRail, marginSlider, marginKnob);
  marginKnobGeo.dispose();

  const combRail = markNamedPart(makeMesh(
    'binder_comb_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rakeHalfW * 2.08, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5)),
    matChrome
  ));
  combRail.position.set(0, L.upperTopY + 0.005 * S, L.rakeZ);
  animGroup.add(combRail);

  const toothPts = [
    [-0.005 * S, 0],
    [0.006 * S, 0],
    [0.009 * S, 0.015 * S],
    [0.015 * S, 0.025 * S],
    [0.006 * S, 0.029 * S],
    [-0.004 * S, 0.021 * S]
  ];
  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.0055 * S, 0.0012 * S, {
    axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
  }));
  for (let i = 0; i < L.toothCount; i++) {
    const frac = L.toothCount > 1 ? i / (L.toothCount - 1) : 0.5;
    const tx = -L.rakeHalfW + frac * (L.rakeHalfW * 2);
    const tooth = makeMesh(`binder_comb_tooth_${i + 1}`, toothGeo, matChrome);
    tooth.position.set(tx, L.upperTopY + 0.008 * S, L.rakeZ);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const openerPivot = markNamedPart(mountPivotAtLocal('comb_opener_pivot', animGroup, [0, L.upperTopY + 0.010 * S, L.rakeZ - 0.022 * S], {
    role: 'comb_spreader', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [-0.024 * S, 0] }, defaultOpenRatio: openAmount
  }));
  const openerOff = makeOffsetGroup(openerPivot, 'comb_opener_offset', { pos: [0, 0, -openAmount * 0.020 * S] });
  const spreaderBar = markNamedPart(makeMesh(
    'binder_spreader_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rakeHalfW * 2.02, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5)),
    matTrim
  ));
  spreaderBar.position.set(0, 0, 0);
  const spreaderTab = makeMesh(
    'binder_spreader_tab',
    makeRoundedBox(0.032 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5),
    matComb
  );
  spreaderTab.position.set(L.rakeHalfW * 0.88, 0.006 * S, -0.006 * S);
  openerOff.add(spreaderBar, spreaderTab);

  const ledBezel = makeMesh('binder_led_bezel', makeRoundedBox(0.034 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.4), matTrim);
  ledBezel.position.set(-L.bodyW * 0.36, L.upperTopY + 0.003 * S, L.upperFrontZ - 0.018 * S);
  const ledLens = makeMesh('binder_led_lens', makeRoundedBox(0.022 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4), matLed, false);
  ledLens.position.set(-L.bodyW * 0.36, L.upperTopY + 0.007 * S, L.upperFrontZ - 0.018 * S);
  const rDial = 0.013 * S;
  const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.010 * S], [rDial * 0.82, 0.013 * S], [0, 0.013 * S]], 12);
  const modeDial = makeMesh('binder_depth_dial', dialGeo, matChrome);
  modeDial.position.set(-L.bodyW * 0.42, L.deckTopY + 0.002 * S, L.deckZ - 0.048 * S);
  animGroup.add(ledBezel, ledLens, modeDial);
  dialGeo.dispose();

  const rearPanel = markNamedPart(makeMesh(
    'binder_rear_panel',
    makeRecessedPanel(L.bodyW * 0.78, L.upperH * 0.62, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearPanel.position.set(0, L.footH + L.baseH + L.upperH * 0.46, -L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(rearPanel);

  for (let v = 0; v < 3; v++) {
    const slat = makeMesh(
      `binder_rear_vent_${v + 1}`,
      makeRoundedBox(L.bodyW * 0.56, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4),
      matBody
    );
    slat.position.set(0, L.footH + L.baseH + L.upperH * (0.34 + v * 0.12), -L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(slat);
  }

  const rearCaddy = makeMesh(
    'binder_rear_comb_guide',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.4)),
    matTrim
  );
  rearCaddy.position.set(0, L.upperTopY + 0.012 * S, -L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(rearCaddy);

  const rBoss = 0.026 * S;
  const bossGeo = makeLatheProfile([[0, 0], [rBoss, 0], [rBoss, 0.018 * S], [rBoss * 0.78, 0.022 * S], [0, 0.022 * S]], 14);
  const leverBoss = makeMesh('binder_lever_boss', bossGeo, matTrim);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(-L.bodyW * 0.5 + 0.004 * S, L.leverPivotY, L.leverPivotZ);
  animGroup.add(leverBoss);
  bossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'punch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 82] }, defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 1.18, 0, 0] });

  const leverBoltGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const leverBolt = makeMesh('binder_lever_bolt', leverBoltGeo, matChrome);
  leverBolt.rotation.z = Math.PI * 0.5;
  leverBolt.position.set(-0.012 * S, 0, 0);
  leverBoltGeo.dispose();

  const armPts = [
    [-0.015 * S, -0.014 * S],
    [0.015 * S, -0.014 * S],
    [0.011 * S, L.leverArmLen],
    [-0.011 * S, L.leverArmLen]
  ];
  const leverArm = markNamedPart(makeMesh(
    'binder_lever_arm',
    bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 })),
    matChrome
  ));
  leverArm.position.set(-0.008 * S, 0, 0);

  const rGrip = 0.018 * S;
  const gripLen = 0.105 * S;
  const gripGeo = makeLatheProfile([
    [0, 0], [rGrip * 0.85, 0], [rGrip, 0.014 * S], [rGrip * 1.08, gripLen * 0.5],
    [rGrip, gripLen - 0.014 * S], [rGrip * 0.85, gripLen], [0, gripLen]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('binder_lever_grip', gripGeo, matRubber));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(-0.008 * S, L.leverArmLen - 0.008 * S, 0);
  gripGeo.dispose();

  const gripCap = makeMesh(
    'binder_lever_endcap',
    makeLatheProfile([[0, 0], [rGrip * 0.84, 0], [rGrip * 0.72, 0.008 * S], [0, 0.008 * S]], 12),
    matComb
  );
  gripCap.rotation.z = Math.PI * 0.5;
  gripCap.position.set(-0.008 * S - gripLen, L.leverArmLen - 0.008 * S, 0);
  leverOff.add(leverBolt, leverArm, leverGrip, gripCap);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_waste_pivot', animGroup, [0, L.drawerY, L.bodyD * 0.5 - 0.008 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh(
    'binder_waste_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.009 * S, L.drawerH * 0.76, 0.003 * S, { upAxis: '+y' }),
    matTrim
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh(
    'binder_waste_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.006 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
    matBody
  );
  drawerFront.position.set(0, 0, 0.010 * S);
  const drawerPull = makeMesh(
    'binder_waste_drawer_pull',
    makeRoundedBox(0.068 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4),
    matChrome
  );
  drawerPull.position.set(0, 0.002 * S, 0.018 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  if (hasLoadedComb) {
    const spineMesh = markNamedPart(makeMesh(
      'binder_plastic_comb_spine',
      makeRoundedBox(L.rakeHalfW * 2.02, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4),
      matComb
    ));
    spineMesh.position.set(0, L.upperTopY + 0.016 * S, L.rakeZ - 0.010 * S);
    animGroup.add(spineMesh);

    const ringPts = [
      [0, 0, -0.008 * S],
      [0, 0.015 * S, -0.003 * S],
      [0, 0.022 * S, 0.009 * S],
      [0, 0.014 * S, 0.020 * S],
      [0, 0.004 * S, 0.017 * S]
    ];
    const ringGeo = makeTaperedTube(ringPts, 0.0028 * S, 8, 6, { profile: 'strap', aspect: 0.65 });
    for (let i = 0; i < L.toothCount; i++) {
      const frac = L.toothCount > 1 ? i / (L.toothCount - 1) : 0.5;
      const rx = -L.rakeHalfW + frac * (L.rakeHalfW * 2);
      const ring = makeMesh(`binder_comb_ring_${i + 1}`, ringGeo, matComb);
      ring.position.set(rx, L.upperTopY + 0.016 * S, L.rakeZ);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    const paperW = L.bodyW * 0.68;
    const paperD = L.deckD * 0.54;
    const paperZ = L.upperFrontZ + 0.008 * S + paperD * 0.5;
    const paperStack = markNamedPart(makeMesh(
      'binder_paper_stack',
      makeRoundedBox(paperW, 0.011 * S, paperD, 0.0018 * S, 1, 2.6),
      matPaper
    ));
    paperStack.position.set(0.008 * S, L.deckTopY + 0.0055 * S, paperZ);
    animGroup.add(paperStack);

    const chipGeo = makeRoundedBox(0.009 * S, 0.002 * S, 0.005 * S, 0.0005 * S, 1, 2.4);
    for (const [ci, cx, cz, ry] of [
      [1, -0.055, -0.045, 0.4], [2, -0.015, -0.068, 1.1], [3, 0.024, -0.052, -0.6],
      [4, 0.062, -0.075, 0.9], [5, 0.004, -0.095, 0.2]
    ]) {
      const chip = makeMesh(`binder_waste_chip_${ci}`, chipGeo, matPaper, false);
      chip.position.set(cx * S, -L.drawerH * 0.26, cz * S);
      chip.rotation.y = ry;
      drawerOff.add(chip);
    }
    chipGeo.dispose();
  }

  const matRulerDecal = makeCanvasDecal('mat_binder_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4350';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#2B3440';
    for (let x = 24; x <= w - 24; x += 14) {
      const major = ((x - 24) % 56) === 0;
      ctx2d.fillRect(x, 6, major ? 3 : 2, major ? 22 : 12);
    }
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, h - 22, w * 0.28, 10);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(24 + w * 0.30, h - 22, w * 0.24, 10);
    ctx2d.fillStyle = '#1F2630';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('A4 / LTR · COMB GUIDE', w - 18, h - 11, w * 0.42);
  }, { width: 512, height: 64, roughness: 0.38, metalness: 0.05 });

  mountSurfaceDecal('binder_deck_ruler_decal', deckMesh, matRulerDecal, [L.bodyW * 0.76, 0.036 * S], {
    face: '+y',
    offsetUV: [0, -0.062 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_binder_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('COMB BINDER · 21-RING', 16, 30, w - 32);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('MAX 12 SHEETS · MANUAL PUNCH', 16, 50, w - 32);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('binder_rear_spec_decal', lowerMesh, matSpecDecal, [L.bodyW * 0.42, L.baseH * 0.62], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.deckTopY + (hasLoadedComb ? 0.012 * S : 0), L.deckZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.12, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_binder_main',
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