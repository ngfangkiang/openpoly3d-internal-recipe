// Asset: capsule_toy_bank | Pack: retail_shop | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'capsule_toy_bank',
  name: 'Capsule Toy Bank',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retail_dispenser', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['gachapon', 'capsule_toy', 'vending', 'retail', 'arcade', 'toy_shop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top display deck for promotional standees or plush mascots',
    slot_1: 'Left lower dispenser tray bay for dispensed toy capsules',
    slot_2: 'Right lower dispenser tray bay for dispensed toy capsules',
    interior_socket: 'Inside lower coin collection drawer for tokens or loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_arcade',
      options: ['tokyo_arcade', 'pastel_pop', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bankColumns: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasTopSignboard: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tokyo Arcade 3-Bank',
      values: { colorway: 'tokyo_arcade', accentColor: '', bankColumns: 3, hasTopSignboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint 2-Bank',
      values: { colorway: 'retro_mint', accentColor: '', bankColumns: 2, hasTopSignboard: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Pastel Service Open',
      values: { colorway: 'pastel_pop', accentColor: '', bankColumns: 3, hasTopSignboard: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Night Arcade Bank',
      values: { colorway: 'tokyo_arcade', accentColor: '#00E5FF', bankColumns: 3, hasTopSignboard: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Twin Retro Sign Bank',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', bankColumns: 2, hasTopSignboard: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_token_changer',
    'plush_claw_machine',
    'retail_checkout_counter',
    'toy_display_gondola'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_arcade', 'pastel_pop', 'retro_mint'], 'tokyo_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bankColumns = clampInt(options.bankColumns, 2, 3, 3);
  const hasTopSignboard = options.hasTopSignboard !== undefined ? Boolean(options.hasTopSignboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, bankColumns, hasTopSignboard, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tokyo_arcade: {
      body: '#F4F6FA', trim: '#E53948', plinth: '#2F3644', back: '#414A5C',
      chrome: '#C8D2DC', brass: '#E2AC44', glow: '#FF9E2C',
      caps: ['#FF4D6D', '#FFD166', '#38B6FF', '#4CC9A0']
    },
    pastel_pop: {
      body: '#FFF6EC', trim: '#FF7AA2', plinth: '#5C5470', back: '#746B8C',
      chrome: '#D2DAE2', brass: '#F2C14E', glow: '#FF5CA8',
      caps: ['#FF85A1', '#FFE066', '#72EFDD', '#B388FF']
    },
    retro_mint: {
      body: '#E4F4EE', trim: '#2E9E83', plinth: '#37474F', back: '#4B5E68',
      chrome: '#BFCAD4', brass: '#D9A443', glow: '#00E5FF',
      caps: ['#FF6B6B', '#FFD93D', '#4D96FF', '#6BCB77']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_arcade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const unitW = 0.35 * S;
  const unitH = 0.60 * S;
  const unitD = 0.42 * S;
  const colGap = 0.014 * S;
  const sideFrameW = 0.036 * S;
  const bankW = bankColumns * unitW + (bankColumns - 1) * colGap + sideFrameW * 2;
  const bankD = unitD + 0.04 * S;
  const footH = 0.036 * S;
  const plinthH = 0.16 * S;
  const midDeckH = 0.030 * S;
  const topCapH = 0.038 * S;
  const tier0Y = footH + plinthH;
  const tier1Y = tier0Y + unitH + midDeckH;
  const topDeckY = tier1Y + unitH + topCapH;
  const drawerW = Math.min(bankW * 0.44, 0.42 * S);
  const drawerH = 0.105 * S;
  const drawerD = 0.28 * S;
  const drawerStroke = 0.22 * S;
  const rCapsule = 0.032 * S;
  const rDial = 0.044 * S;
  const rFoot = 0.024 * S;
  const signH = 0.24 * S;
  const signW = bankW * 0.90;

  const L = strictLayout({
    S, bankColumns, unitW, unitH, unitD, colGap, sideFrameW,
    bankW, bankD, footH, plinthH, midDeckH, topCapH,
    tier0Y, tier1Y, topDeckY, drawerW, drawerH, drawerD, drawerStroke,
    rCapsule, rDial, rFoot, signH, signW
  });

  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);
  const matBody = makeMat('mat_bank_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.04 });
  const matTrim = makeMat('mat_bank_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.06 });
  const matPlinth = makeMat('mat_bank_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.62, metalness: 0.12 });
  const matBack = makeMat('mat_bank_back', 'secondary_trim', { color: pal.back, roughness: 0.68, metalness: 0.08, microKind: 'panel_lines' });
  const matRubber = makeMat('mat_bank_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matChrome = makeMat('mat_bank_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_bank_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
  const matGlass = makeMat('mat_bank_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matHopperInner = makeMat('mat_bank_hopper_inner', 'primary_surface', { color: '#FFFBF2', roughness: 0.54, metalness: 0.02 });
  const matGlow = makeMat('mat_bank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCaps = pal.caps.map((hex, i) =>
    makeMat(`mat_capsule_${i}`, 'cloth_accent', { color: hex, roughness: 0.34, metalness: 0.04 })
  );
  const matCapWhite = makeMat('mat_capsule_shell', 'primary_surface', { color: '#F8FAFC', roughness: 0.36, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_arcade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bank_body) matByName.mat_bank_body.color.set(p.body);
    if (matByName.mat_bank_trim) matByName.mat_bank_trim.color.set(p.trim);
    if (matByName.mat_bank_plinth) matByName.mat_bank_plinth.color.set(p.plinth);
    if (matByName.mat_bank_back) matByName.mat_bank_back.color.set(p.back);
    if (matByName.mat_bank_chrome) matByName.mat_bank_chrome.color.set(p.chrome);
    if (matByName.mat_bank_brass) matByName.mat_bank_brass.color.set(p.brass);
    p.caps.forEach((hex, idx) => {
      if (matByName[`mat_capsule_${idx}`]) matByName[`mat_capsule_${idx}`].color.set(hex);
    });
    if (matByName.mat_bank_glow) {
      matByName.mat_bank_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bank_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bank_glow, gHex, 1.45);
    }
  });

  // 1. Plinth base, leveling feet & side frame columns
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.55], [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bank_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bankW * 0.5 - 0.06 * S), 0, sz * (L.bankD * 0.5 - 0.06 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.bankW, L.plinthH, L.bankD, 0.028 * S, L.drawerD * 0.85, 0.010 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('bank_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sideColH = L.topDeckY - L.tier0Y - L.topCapH;
  const sideColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideFrameW, sideColH, L.bankD - 0.012 * S, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const colMesh = markNamedPart(makeMesh(`bank_side_pillar_${sx > 0 ? 'l' : 'r'}`, sideColGeo, matTrim));
    colMesh.position.set(sx * (L.bankW * 0.5 - L.sideFrameW * 0.5), L.tier0Y + sideColH * 0.5, -0.004 * S);
    animGroup.add(colMesh);
  }
  sideColGeo.dispose();

  const midDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bankW - L.sideFrameW * 1.6, L.midDeckH, L.bankD - 0.016 * S, 0.008 * S, 2, smooth));
  const midDeck = markNamedPart(makeMesh('bank_mid_deck', midDeckGeo, matPlinth));
  midDeck.position.set(0, L.tier0Y + L.unitH + L.midDeckH * 0.5, -0.004 * S);
  animGroup.add(midDeck);
  midDeckGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bankW + 0.018 * S, L.topCapH, L.bankD + 0.014 * S, 0.014 * S, 2, smooth));
  const topCap = markNamedPart(makeMesh('bank_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.topDeckY - L.topCapH * 0.5, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const topLedStrip = makeMesh('bank_top_led_strip', makeRoundedBox(L.bankW - 0.08 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
  topLedStrip.position.set(0, L.topDeckY - L.topCapH - 0.004 * S, L.bankD * 0.5 - 0.002 * S);
  animGroup.add(topLedStrip);

  // 2. Coin collection drawer in plinth (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_coin_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.bankD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_coin_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('coin_drawer_box', drawerBoxGeo, matBack));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, smooth));
  const drawerFront = makeMesh('coin_drawer_front', drawerFrontGeo, matTrim);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerHandle = makeMesh('coin_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matChrome);
  drawerHandle.position.set(0, 0, 0.024 * S);
  drawerOffset.add(drawerFront, drawerHandle);
  drawerFrontGeo.dispose();

  const coinStackGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 8);
  for (const [ci, cx, cz] of [[1, -0.07, -0.10], [2, 0.0, -0.13], [3, 0.06, -0.09], [4, -0.03, -0.17]]) {
    const stack = makeMesh(`coin_stack_${ci}`, coinStackGeo, matBrass);
    stack.position.set(cx * S, -L.drawerH * 0.36, cz * S);
    drawerOffset.add(stack);
  }
  coinStackGeo.dispose();

  // 3. Capsule vending unit grid (bankColumns x 2 tiers)
  const matUnitStripDecal = makeCanvasDecal('mat_unit_strip_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E53948';
    ctx2d.fillRect(0, 0, w, 14);
    ctx2d.fillStyle = '#1E2430';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GACHAPON · 200', w * 0.5, h * 0.58, w - 24);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.05, transparent: false });

  const hopperW = L.unitW - 0.034 * S;
  const hopperH = L.unitH * 0.54;
  const hopperD = L.unitD - 0.024 * S;
  const ctrlH = L.unitH * 0.42;
  const capTopGeo = new THREE.SphereGeometry(L.rCapsule, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const capBotGeo = new THREE.SphereGeometry(L.rCapsule, 8, 6, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52);
  const dialBaseGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial * 0.96, 0.024 * S], [L.rDial * 0.72, 0.032 * S], [0, 0.032 * S]], 12);
  const dialGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDial * 1.9, 0.020 * S, 0.026 * S, 0.006 * S, 2, 2.4));
  const unitShellGeo = makeRoundedBox(L.unitW, L.unitH, L.unitD, 0.014 * S, 2, smooth);
  const hopperBayGeo = makeRecessedPanel(hopperW, hopperH, 0.16 * S, 0.018 * S, 0.135 * S, 0.006 * S, { upAxis: '+z' });
  const glassPaneGeo = makeRoundedBox(hopperW - 0.026 * S, hopperH - 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const chuteBayGeo = makeRecessedPanel(0.11 * S, 0.105 * S, 0.075 * S, 0.012 * S, 0.062 * S, 0.005 * S, { upAxis: '+z' });
  const flapGeo = makeRoundedBox(0.082 * S, 0.074 * S, 0.009 * S, 0.003 * S, 1, 2.4);
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const slotLipGeo = makeRoundedBox(0.010 * S, 0.034 * S, 0.010 * S, 0.002 * S, 1, 2.4);

  const unitSpanW = L.bankColumns * L.unitW + (L.bankColumns - 1) * L.colGap;
  const startX = -unitSpanW * 0.5 + L.unitW * 0.5;
  const heroCol = Math.floor(L.bankColumns / 2);

  for (let tier = 0; tier < 2; tier++) {
    const baseY = tier === 0 ? L.tier0Y : L.tier1Y;
    for (let col = 0; col < L.bankColumns; col++) {
      const ux = startX + col * (L.unitW + L.colGap);
      const uy = baseY + L.unitH * 0.5;
      const uTag = `c${col}_t${tier}`;

      const shell = markNamedPart(makeMesh(`unit_shell_${uTag}`, unitShellGeo, matBody));
      shell.position.set(ux, uy, 0);
      animGroup.add(shell);

      // Upper recessed hopper + packed two-tone capsules + front acrylic glass
      const hopY = baseY + L.unitH - hopperH * 0.5 - 0.018 * S;
      const hopZ = L.unitD * 0.5 - 0.072 * S;
      const hopperBay = makeMesh(`unit_hopper_${uTag}`, hopperBayGeo, matHopperInner);
      hopperBay.position.set(ux, hopY, hopZ);
      animGroup.add(hopperBay);

      const capCols = 3;
      const capRows = 2;
      for (let r = 0; r < capRows; r++) {
        for (let c = 0; c < capCols; c++) {
          const matCap = matCaps[(col + tier * 2 + r * 3 + c) % matCaps.length];
          const cx = ux + (c - 1) * (L.rCapsule * 2.15) + (r % 2 === 0 ? -0.006 : 0.006) * S;
          const cy = hopY - hopperH * 0.30 + r * (L.rCapsule * 1.92) + (rand() - 0.5) * 0.006 * S;
          const cz = hopZ + 0.012 * S + (rand() - 0.5) * 0.022 * S;
          const tiltX = (rand() - 0.5) * 0.55;
          const tiltZ = (rand() - 0.5) * 0.65;

          const topHalf = makeMesh(`cap_top_${uTag}_${r}_${c}`, capTopGeo, matCap);
          topHalf.position.set(cx, cy, cz);
          topHalf.rotation.set(tiltX, 0, tiltZ);
          const botHalf = makeMesh(`cap_bot_${uTag}_${r}_${c}`, capBotGeo, matCapWhite);
          botHalf.position.set(cx, cy, cz);
          botHalf.rotation.set(tiltX, 0, tiltZ);
          animGroup.add(topHalf, botHalf);
        }
      }

      const glassPane = makeMesh(`unit_glass_${uTag}`, glassPaneGeo, matGlass, false);
      glassPane.position.set(ux, hopY, L.unitD * 0.5 + 0.002 * S);
      animGroup.add(glassPane);

      // Header graphic strip decal between hopper and control fascia
      mountSurfaceDecal(`unit_strip_${uTag}`, shell, matUnitStripDecal, [L.unitW * 0.84, 0.048 * S], {
        face: '+z',
        offsetUV: [0, -0.052 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      // Lower control fascia: chrome coin plate + rotary crank + chute bay
      const ctrlY = baseY + ctrlH * 0.44;
      const frontZ = L.unitD * 0.5;
      const coinPlate = makeMesh(`unit_coinplate_${uTag}`, coinPlateGeo, matChrome);
      coinPlate.position.set(ux + 0.068 * S, ctrlY + 0.010 * S, frontZ + 0.008 * S);
      animGroup.add(coinPlate);

      const coinSlot = makeMesh(`unit_coinslot_${uTag}`, slotLipGeo, matBrass);
      coinSlot.position.set(ux + 0.106 * S, ctrlY + 0.042 * S, frontZ + 0.018 * S);
      animGroup.add(coinSlot);

      const pip = makeMesh(`unit_led_${uTag}`, new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
      pip.position.set(ux + 0.032 * S, ctrlY + 0.056 * S, frontZ + 0.018 * S);
      animGroup.add(pip);

      // Crank dial: hero unit articulated on crank_main_pivot
      const dialX = ux + 0.062 * S;
      const dialY = ctrlY - 0.006 * S;
      const dialZ = frontZ + 0.017 * S;
      if (tier === 0 && col === heroCol) {
        const crankPivot = markNamedPart(mountPivotAtLocal('crank_main_pivot', animGroup, [dialX, dialY, dialZ], {
          role: 'crank_dial',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['z'],
          limitsDeg: { z: [-360, 360] },
          defaultOpenRatio: openAmount
        }));
        const crankOff = makeOffsetGroup(crankPivot, 'crank_turn_offset', { rot: [0, 0, -openAmount * Math.PI * 0.75] });
        const dBase = makeMesh(`unit_dial_base_${uTag}`, dialBaseGeo, matChrome);
        dBase.rotation.x = Math.PI * 0.5;
        const dGrip = makeMesh(`unit_dial_grip_${uTag}`, dialGripGeo, matTrim);
        dGrip.position.set(0, 0, 0.030 * S);
        crankOff.add(dBase, dGrip);
      } else {
        const dBase = makeMesh(`unit_dial_base_${uTag}`, dialBaseGeo, matChrome);
        dBase.rotation.x = Math.PI * 0.5;
        dBase.position.set(dialX, dialY, dialZ);
        const dGrip = makeMesh(`unit_dial_grip_${uTag}`, dialGripGeo, matTrim);
        dGrip.position.set(dialX, dialY, dialZ + 0.030 * S);
        dGrip.rotation.z = (col * 0.35 + tier * 0.5);
        animGroup.add(dBase, dGrip);
      }

      // Dispenser chute bay & push flap
      const chuteX = ux - 0.072 * S;
      const chuteY = ctrlY - 0.014 * S;
      const chuteBay = makeMesh(`unit_chute_${uTag}`, chuteBayGeo, matPlinth);
      chuteBay.position.set(chuteX, chuteY, frontZ - 0.026 * S);
      animGroup.add(chuteBay);

      if (tier === 0 && col === heroCol) {
        const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_main_pivot', animGroup, [chuteX, chuteY + 0.038 * S, frontZ + 0.004 * S], {
          role: 'dispenser_flap',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['x'],
          limitsDeg: { x: [-70, 0] },
          defaultOpenRatio: openAmount
        }));
        const hatchOff = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [-openAmount * 0.95, 0, 0] });
        const flap = makeMesh(`unit_flap_${uTag}`, flapGeo, matGlass, false);
        flap.position.set(0, -0.038 * S, 0);
        hatchOff.add(flap);
      } else {
        const flap = makeMesh(`unit_flap_${uTag}`, flapGeo, matGlass, false);
        flap.position.set(chuteX, chuteY, frontZ + 0.004 * S);
        animGroup.add(flap);
      }
    }
  }
  capTopGeo.dispose(); capBotGeo.dispose(); dialBaseGeo.dispose(); dialGripGeo.dispose();
  unitShellGeo.dispose(); hopperBayGeo.dispose(); glassPaneGeo.dispose();
  chuteBayGeo.dispose(); flapGeo.dispose(); coinPlateGeo.dispose(); slotLipGeo.dispose();

  // 4. Optional illuminated top marquee signboard + asymmetric side capsule caddy
  if (hasTopSignboard) {
    const stanchionH = 0.065 * S;
    const signCenterY = L.topDeckY + stanchionH + L.signH * 0.5;
    for (const sx of [-1, 1]) {
      const px = sx * (L.signW * 0.34);
      makeStrutBetween(`sign_stanchion_${sx > 0 ? 'l' : 'r'}`, [px, L.topDeckY - 0.012 * S, 0], [px, L.topDeckY + stanchionH + 0.018 * S, 0], 0.016 * S, matChrome, { parent: animGroup });
    }

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.064 * S, 0.016 * S, 2, smooth));
    const signFrame = markNamedPart(makeMesh('bank_top_signboard', signFrameGeo, matTrim));
    signFrame.position.set(0, signCenterY, 0);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_bank_marquee_decal', (ctx2d, w, h) => {
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1D2B4A');
      grad.addColorStop(1, '#2D1B4E');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFD166';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAPSULE TOY', w * 0.5, h * 0.52, w - 56);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.05, transparent: false,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    mountSurfaceDecal('bank_marquee_front', signFrame, matSignDecal, [L.signW * 0.90, L.signH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const signGlowTrim = makeMesh('bank_sign_glow_bar', makeRoundedBox(L.signW * 0.88, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
    signGlowTrim.position.set(0, signCenterY + L.signH * 0.5 + 0.006 * S, 0);
    animGroup.add(signGlowTrim);

    // Asymmetric side empty-capsule recycling bin on +X flank
    const binW = 0.18 * S;
    const binH = 0.42 * S;
    const binD = 0.24 * S;
    const binX = L.bankW * 0.5 + binW * 0.5 - 0.008 * S;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.018 * S, binH * 0.78, 0.010 * S, { upAxis: '+y' });
    const binMesh = markNamedPart(makeMesh('side_recycle_bin', binGeo, matBody));
    binMesh.position.set(binX, L.footH + binH * 0.5 + 0.06 * S, 0);
    animGroup.add(binMesh);
    binGeo.dispose();

    const binRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-binW * 0.48, -binD * 0.48], [binW * 0.48, -binD * 0.48], [binW * 0.48, binD * 0.48], [-binW * 0.48, binD * 0.48]],
      0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 }
    ));
    const binRim = makeMesh('side_recycle_rim', binRimGeo, matTrim);
    binRim.position.set(binX, L.footH + binH + 0.062 * S, 0);
    animGroup.add(binRim);
    binRimGeo.dispose();
  }

  // 5. Rear service panel, outward-swinging maintenance door & cooling louvers (-Z)
  const rearW = L.bankW - L.sideFrameW * 2.2;
  const rearH = sideColH - 0.04 * S;
  const rearBayGeo = makeRecessedPanel(rearW, rearH, 0.055 * S, 0.032 * S, 0.040 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('bank_rear_panel', rearBayGeo, matBack));
  rearBay.position.set(0, L.tier0Y + sideColH * 0.5, -L.bankD * 0.5 + 0.016 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const doorW = Math.min(rearW * 0.52, 0.46 * S);
  const doorH = rearH * 0.54;
  const doorHingeX = doorW * 0.5;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', animGroup, [doorHingeX, L.tier0Y + doorH * 0.5 + 0.06 * S, -L.bankD * 0.5 - 0.006 * S], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_rear_offset', { rot: [0, openAmount * 0.72, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.022 * S, 0.008 * S, 2, smooth));
  const rearDoor = markNamedPart(makeMesh('bank_rear_service_door', doorGeo, matPlinth));
  rearDoor.position.set(-doorW * 0.5, 0, -0.006 * S);
  const rearKnob = makeMesh('bank_rear_latch', makeRoundedBox(0.022 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.4), matChrome);
  rearKnob.position.set(-doorW + 0.042 * S, 0, -0.022 * S);
  doorOff.add(rearDoor, rearKnob);
  doorGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262D38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2AC44';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, h * 0.36, w - 30);
    ctx2d.fillStyle = '#E2AC44';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('100V · RETAIL UNIT', w * 0.5, h * 0.70, w - 30);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });
  mountSurfaceDecal('bank_rear_plate_decal', rearDoor, matRearPlate, [doorW * 0.68, doorH * 0.30], {
    face: '-z', offsetUV: [0, 0.05 * S], surfaceOffset: 0.0045 * S, parent: doorOff
  });

  const louverGeo = makeRoundedBox(rearW * 0.62, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`bank_rear_louver_${i + 1}`, louverGeo, matRubber);
    slat.position.set(0, L.tier1Y + L.unitH * 0.42 + i * 0.042 * S, -L.bankD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 6. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [startX - 0.072 * S, L.tier0Y + L.unitH * 0.14, L.unitD * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [startX + (L.bankColumns - 1) * (L.unitW + L.colGap) - 0.072 * S, L.tier0Y + L.unitH * 0.14, L.unitD * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_capsule_bank_main',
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