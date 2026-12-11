// Asset: coin_counting_tray | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Commercial teller coin counting tray with graduated channels, stacked coins, LCD totalizer, and hinged dust cover.
// Archetype: web3d_showcase | Rig: handheld_showcase (+ hinged lid_pivot) | Align: bottom-only

export const meta = {
  id: 'coin_counting_tray',
  name: 'Coin Counting Tray',
  pack: 'fintech_business',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'fintech_hardware', 'customizable_colorway'],
  sceneTags: ['fintech', 'business', 'coin', 'tray', 'bank', 'teller', 'cashier', 'commercial_product'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 30, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above rear header for floating UI price or telemetry callouts',
    interior_socket: 'Center of coin sorting cavity for loose coin piles or small pickups',
    top_stack: 'Top center of hinged acrylic dust cover for stacking receipts or bank slips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'teller_slate',
      options: ['teller_slate', 'banker_ivory', 'vault_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.16,
      step: 0.04
    },
    channelCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasCoins: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidOpen: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Teller Slate 5-Lane',
      values: { colorway: 'teller_slate', accentColor: '', trayWidth: 0.96, channelCount: 5, hasCoins: true, lidOpen: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 4-Lane',
      values: { colorway: 'banker_ivory', accentColor: '', trayWidth: 0.78, channelCount: 4, hasCoins: false, lidOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vault 6-Lane',
      values: { colorway: 'vault_emerald', accentColor: '', trayWidth: 1.16, channelCount: 6, hasCoins: true, lidOpen: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Backlit Counter',
      values: { colorway: 'teller_slate', accentColor: '#00E5FF', trayWidth: 1.00, channelCount: 5, hasCoins: true, lidOpen: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty 6-Lane',
      values: { colorway: 'banker_ivory', accentColor: '#FF9E2C', trayWidth: 1.08, channelCount: 6, hasCoins: false, lidOpen: 0.15, nightMode: false }
    }
  },
  relatedAssets: [
    'banknote_counter_machine',
    'cash_register_drawer',
    'digital_payment_terminal',
    'brass_coin_roller_tube'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['teller_slate', 'banker_ivory', 'vault_emerald'], 'teller_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.78, 1.16, 0.96);
  const channelCount = clampInt(options.channelCount, 4, 6, 5);
  const hasCoins = options.hasCoins !== undefined ? Boolean(options.hasCoins) : true;
  const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, trayWidth, channelCount, hasCoins, lidOpen, nightMode });

  const PALETTES = {
    teller_slate:  { body: '#3B4452', trim: '#B8C4D0', rubber: '#232830', lane: '#4D5768', glow: '#00E5FF', glass: '#B8E4F8' },
    banker_ivory:  { body: '#E6E2D8', trim: '#C89B46', rubber: '#333840', lane: '#CFC9BC', glow: '#FF9E2C', glass: '#D8EEF8' },
    vault_emerald: { body: '#274E42', trim: '#D4A24C', rubber: '#1D2522', lane: '#356657', glow: '#3FB950', glass: '#C4F0E2' }
  };
  const pal = PALETTES[colorway] || PALETTES.teller_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = 1.0;
  const footH = 0.024 * S;
  const basePadH = 0.032 * S;
  const trayW = trayWidth * S;
  const trayH = 0.145 * S;
  const trayD = 0.64 * S;
  const wallT = 0.042 * S;
  const cavityDepth = trayH * 0.68;
  const trayBotY = footH + basePadH - 0.006 * S;
  const trayTopY = trayBotY + trayH;
  const cavityFloorY = trayTopY - cavityDepth;
  const headerH = 0.056 * S;
  const headerD = 0.125 * S;
  const lidHingeY = trayTopY + headerH - 0.008 * S;
  const lidHingeZ = -trayD * 0.5 + 0.014 * S;
  const innerW = trayW - wallT * 2.0;
  const innerD = trayD - wallT * 2.0;
  const laneD = innerD - headerD * 0.45;
  const laneCenterZ = headerD * 0.22;

  const L = strictLayout({
    S, footH, basePadH, trayW, trayH, trayD, wallT, cavityDepth,
    trayBotY, trayTopY, cavityFloorY, headerH, headerD,
    lidHingeY, lidHingeZ, innerW, innerD, laneD, laneCenterZ, channelCount
  });

  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, hdrClearcoat: 0.35
  });
  const matLane = makeMat('mat_tray_lane', 'secondary_trim', {
    color: pal.lane, roughness: 0.58, metalness: 0.05, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_tray_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoinGold = makeMat('mat_coin_gold', 'metal_hardware', {
    color: '#E5B44A', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoinSilver = makeMat('mat_coin_silver', 'metal_hardware', {
    color: '#CBD4DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoinCopper = makeMat('mat_coin_copper', 'metal_hardware', {
    color: '#C97B4B', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWrapper = makeMat('mat_coin_wrapper', 'cloth_accent', {
    color: '#D8B878', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lid_acrylic', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tray_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const denomLabels = ['$1', '50¢', '25¢', '10¢', '5¢', '1¢'].slice(0, L.channelCount);
  const matDenomDecal = makeCanvasDecal('mat_denom_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7888';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const colW = (w - 24) / L.channelCount;
    for (let i = 0; i < L.channelCount; i++) {
      const cx = 12 + colW * (i + 0.5);
      if (i > 0) {
        ctx2d.strokeStyle = '#4A5566';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(12 + colW * i, 14);
        ctx2d.lineTo(12 + colW * i, h - 14);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(denomLabels[i], cx, h * 0.42, colW - 14);
      ctx2d.fillStyle = '#9AA8B8';
      ctx2d.font = '600 18px sans-serif';
      ctx2d.fillText('MAX 50', cx, h * 0.78, colW - 14);
    }
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

  const totalAmountStr = hasCoins ? (L.channelCount === 6 ? '$64.80' : L.channelCount === 5 ? '$48.75' : '$32.50') : '$0.00';
  const matDisplayDecal = makeCanvasDecal('mat_totalizer_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('TOTAL COUNT', 28, 22, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText(totalAmountStr, w - 28, h - 20, w - 56);
    ctx2d.fillStyle = '#2B3B4A';
    ctx2d.fillRect(28, h - 42, 140, 14);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, h - 42, hasCoins ? 112 : 14, 14);
  }, {
    width: 512, height: 160, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.teller_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_body) matByName.mat_tray_body.color.set(p.body);
    if (matByName.mat_tray_lane) matByName.mat_tray_lane.color.set(p.lane);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_lid_acrylic) matByName.mat_lid_acrylic.color.set(p.glass);
    if (matByName.mat_tray_glow) {
      matByName.mat_tray_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tray_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_tray_glow, gHex, 1.45);
    }
    if (matByName.mat_totalizer_display_decal) {
      setDayEmissive(matByName.mat_totalizer_display_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_totalizer_display_decal, gHex, 1.35);
    }
  });

  // 1. Primary Base & Rubberized Plinth
  const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.43), L.footH * 0.5, sz * (L.trayD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rubberBase = markNamedPart(makeMesh(
    'tray_rubber_base',
    makeRoundedBox(L.trayW + 0.020 * S, L.basePadH, L.trayD + 0.020 * S, 0.014 * S, 2, roleProfile.smoothness),
    matRubber
  ));
  rubberBase.position.set(0, L.footH + L.basePadH * 0.5, 0);
  animGroup.add(rubberBase);

  const trayBody = markNamedPart(makeMesh(
    'tray_cavity_body',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' }),
    matBody
  ));
  trayBody.position.set(0, L.trayBotY + L.trayH * 0.5, 0);
  animGroup.add(trayBody);

  // Raised rear denomination header bridge
  const headerBar = markNamedPart(makeMesh(
    'tray_header_bar',
    makeRoundedBox(L.trayW - 0.012 * S, L.headerH, L.headerD, 0.014 * S, 2, roleProfile.smoothness),
    matBody
  ));
  headerBar.position.set(0, L.trayTopY + L.headerH * 0.5 - 0.008 * S, -L.trayD * 0.5 + L.headerD * 0.5 + 0.004 * S);
  animGroup.add(headerBar);

  mountSurfaceDecal('tray_denom_label', headerBar, matDenomDecal, [L.innerW * 0.96, L.headerD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back 3/4 details: recessed service bay, corner bumpers, and power port
  const rearBay = makeMesh(
    'tray_rear_service_bay',
    makeRecessedPanel(L.trayW * 0.52, L.trayH * 0.56, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matRubber
  );
  rearBay.position.set(-0.04 * S, L.trayBotY + L.trayH * 0.52, -L.trayD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.trayH * 0.72, 0.022 * S, 0.008 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`tray_rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.trayW * 0.43), L.trayBotY + L.trayH * 0.52, -L.trayD * 0.5 - 0.008 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const portCollar = makeMesh('tray_usb_port_collar', makeRoundedBox(0.052 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.5), matTrim);
  portCollar.position.set(L.trayW * 0.30, L.trayBotY + L.trayH * 0.48, -L.trayD * 0.5 - 0.006 * S);
  animGroup.add(portCollar);

  // 2. Front Totalizer Console & Controls
  const displayBezel = markNamedPart(makeMesh(
    'tray_display_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness)),
    matTrim
  ));
  mountOnBounds(displayBezel, trayBody, '+z', 0.008 * S, [0, -0.006 * S, 0], animGroup);

  mountSurfaceDecal('tray_display_screen', displayBezel, matDisplayDecal, [0.275 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.044 * S, 0.030 * S, 0.020 * S, 0.006 * S, 2, 2.5);
  for (const [bIdx, bx] of [[1, 0.21 * S], [2, 0.27 * S]]) {
    const btn = makeMesh(`tray_control_btn_${bIdx}`, btnGeo, matRubber);
    btn.position.set(bx, L.trayBotY + L.trayH * 0.48, L.trayD * 0.5 + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusLed = makeMesh('tray_status_led', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
  statusLed.position.set(-0.21 * S, L.trayBotY + L.trayH * 0.50, L.trayD * 0.5 + 0.008 * S);
  animGroup.add(statusLed);

  // Asymmetric right-side coin wrapper holder (+X)
  const holderTray = markNamedPart(makeMesh(
    'tray_wrapper_holder',
    makeRoundedBox(0.072 * S, 0.068 * S, 0.26 * S, 0.012 * S, 2, roleProfile.smoothness),
    matTrim
  ));
  holderTray.position.set(L.trayW * 0.5 + 0.026 * S, L.trayBotY + 0.048 * S, 0.05 * S);
  animGroup.add(holderTray);

  const rollGeo = makeLatheProfile([
    [0, -0.095 * S], [0.017 * S, -0.095 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
  ], 12);
  rollGeo.rotateX(Math.PI * 0.5);
  for (const [rIdx, ry, rx] of [[1, 0.092 * S, 0.018 * S], [2, 0.092 * S, 0.052 * S]]) {
    const roll = makeMesh(`tray_coin_wrapper_${rIdx}`, rollGeo, matWrapper);
    roll.position.set(L.trayW * 0.5 + rx, L.trayBotY + ry, 0.05 * S);
    roll.rotation.y = (rIdx === 1 ? 0.04 : -0.03);
    animGroup.add(roll);
  }
  rollGeo.dispose();

  // 3. Graduated Coin Channels, Dividers & Coin Stacks
  const dividerT = 0.016 * S;
  const laneW = (L.innerW - dividerT * (L.channelCount - 1)) / L.channelCount;
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(dividerT, L.cavityDepth * 0.86, L.laneD - 0.012 * S, 0.005 * S, 2, roleProfile.smoothness));

  for (let d = 1; d < L.channelCount; d++) {
    const dx = -L.innerW * 0.5 + d * laneW + (d - 0.5) * dividerT;
    const divMesh = makeMesh(`tray_divider_${d}`, dividerGeo, matTrim);
    divMesh.position.set(dx, L.cavityFloorY + L.cavityDepth * 0.43 - 0.004 * S, L.laneCenterZ);
    animGroup.add(divMesh);
  }
  dividerGeo.dispose();

  const coinMats = [matCoinGold, matCoinSilver, matCoinSilver, matCoinSilver, matCoinCopper, matCoinCopper];
  const cradleGeo = makeRoundedBox(laneW - 0.008 * S, 0.014 * S, L.laneD - 0.020 * S, 0.004 * S, 1, 2.4);

  for (let c = 0; c < L.channelCount; c++) {
    const cx = -L.innerW * 0.5 + (c + 0.5) * laneW + c * dividerT;
    const cradle = makeMesh(`tray_lane_cradle_${c + 1}`, cradleGeo, matLane);
    cradle.position.set(cx, L.cavityFloorY + 0.005 * S, L.laneCenterZ);
    animGroup.add(cradle);

    if (hasCoins) {
      const rCoin = Math.min(laneW * 0.42, (0.046 - c * 0.0038) * S);
      const coinMat = coinMats[c] || matCoinSilver;
      const stackSegs = 3;
      const fillRatio = 0.82 - (c % 3) * 0.14;
      const totalStackLen = (L.laneD - 0.06 * S) * fillRatio;
      const segLen = totalStackLen / stackSegs;
      const startZ = L.laneCenterZ - L.laneD * 0.5 + 0.032 * S;

      const segGeo = makeLatheProfile([
        [0, -segLen * 0.47],
        [rCoin * 0.96, -segLen * 0.47],
        [rCoin, -segLen * 0.36],
        [rCoin * 0.985, 0],
        [rCoin, segLen * 0.36],
        [rCoin * 0.96, segLen * 0.47],
        [0, segLen * 0.47]
      ], 16);
      segGeo.rotateX(Math.PI * 0.5);

      for (let sIdx = 0; sIdx < stackSegs; sIdx++) {
        const cz = startZ + (sIdx + 0.5) * segLen;
        const jitterX = (rand() - 0.5) * 0.004 * S;
        const coinChunk = makeMesh(`coin_stack_${c + 1}_${sIdx + 1}`, segGeo, coinMat);
        coinChunk.position.set(cx + jitterX, L.cavityFloorY + 0.010 * S + rCoin, cz);
        coinChunk.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, 0);
        animGroup.add(coinChunk);
      }
      segGeo.dispose();
    }
  }
  cradleGeo.dispose();

  // 4. Hinged Clear Acrylic Dust Cover (Zeroed Rest Pose)
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.015 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * (L.trayW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: lidOpen
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpen * 1.35, 0, 0] });

  const lidW = L.trayW - 0.020 * S;
  const lidD = L.trayD - 0.018 * S;
  const lidThick = 0.016 * S;
  const rimW = 0.022 * S;

  const lidGlass = markNamedPart(makeMesh(
    'tray_lid_acrylic',
    makeRoundedBox(lidW - rimW * 1.4, lidThick * 0.65, lidD - rimW * 1.4, 0.004 * S, 1, 2.5),
    matGlass,
    false
  ));
  lidGlass.position.set(0, lidThick * 0.5 + 0.006 * S, lidD * 0.5);
  lidOffset.add(lidGlass);

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, lidThick, rimW, 0.005 * S, 2, roleProfile.smoothness));
  const lidFrontRail = makeMesh('lid_frame_front', railFBGeo, matTrim);
  lidFrontRail.position.set(0, lidThick * 0.5 + 0.006 * S, lidD - rimW * 0.5);
  const lidRearRail = makeMesh('lid_frame_rear', railFBGeo, matTrim);
  lidRearRail.position.set(0, lidThick * 0.5 + 0.006 * S, rimW * 0.5);
  lidOffset.add(lidFrontRail, lidRearRail);
  railFBGeo.dispose();

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, lidThick, lidD - rimW * 2.0, 0.005 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`lid_frame_side_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matTrim);
    sideRail.position.set(sx * (lidW * 0.5 - rimW * 0.5), lidThick * 0.5 + 0.006 * S, lidD * 0.5);
    lidOffset.add(sideRail);
  }
  railSideGeo.dispose();

  const pullTab = makeMesh('lid_pull_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.6)), matTrim);
  pullTab.position.set(0, lidThick * 0.5 + 0.006 * S, lidD + 0.014 * S);
  lidOffset.add(pullTab);

  // 5. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.trayTopY + L.headerH + 0.14 * S, -L.trayD * 0.36], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, L.laneCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidThick + 0.008 * S, lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coin_tray_main',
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