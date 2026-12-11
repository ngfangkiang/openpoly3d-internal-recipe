// Asset: chopstick_dispenser | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical tabletop chopstick dispenser with hinged vaulted refill lid, push-dispense lever,
// viewing window gauge, stacked bamboo chopsticks, UV indicator LED, and optional side caddy.

export const meta = {
  id: 'chopstick_dispenser',
  name: 'Mechanical Chopstick Dispenser',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'dispensing_lever', 'customizable_colorway'],
  sceneTags: ['chopstick', 'dispenser', 'diner', 'ramen', 'tabletop', 'prop', 'retro_tech', 'kitchen'],
  region: ['east_asia', 'southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top hopper cavity for chopstick refill bundles',
    top_stack: 'Top center of closed refill lid for stacking small condiment jars or coasters',
    slot_1: 'Front dispensing cradle where a freshly dispensed pair of chopsticks rests'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'izakaya_cedar',
      options: ['izakaya_cedar', 'kopitiam_chrome', 'lacquer_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hopperWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.40,
      step: 0.02
    },
    hasSideCaddy: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Izakaya Cedar Dispenser',
      values: { colorway: 'izakaya_cedar', accentColor: '', hopperWidth: 0.30, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Counter Unit',
      values: { colorway: 'kopitiam_chrome', accentColor: '', hopperWidth: 0.24, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Banquet Unit',
      values: { colorway: 'lacquer_crimson', accentColor: '', hopperWidth: 0.40, hasSideCaddy: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night UV Sanitizer Mode',
      values: { colorway: 'kopitiam_chrome', accentColor: '#00E5FF', hopperWidth: 0.32, hasSideCaddy: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solo Lacquer Dispenser',
      values: { colorway: 'lacquer_crimson', accentColor: '#FF9E2C', hopperWidth: 0.36, hasSideCaddy: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ramen_condiment_tray',
    'ceramic_soy_sauce_cruet',
    'vintage_table_napkin_holder',
    'countertop_tea_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['izakaya_cedar', 'kopitiam_chrome', 'lacquer_crimson'], 'izakaya_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hopperWidth = clamp(options.hopperWidth, 0.24, 0.40, 0.30);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, hopperWidth, hasSideCaddy, openAmount, nightMode, scale: scaleVal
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
    izakaya_cedar:   { body: '#9C6B3F', bodyRough: 0.72, bodyMetal: 0.03, trim: '#D4A24C', dark: '#3A322C', stick: '#E2C285', ceramic: '#FFF6E5', led: '#FF9E2C', badgeBg: '#3E2718', badgeFg: '#F4D58D' },
    kopitiam_chrome: { body: '#B8C4D0', bodyRough: 0.32, bodyMetal: 0.54, trim: '#525964', dark: '#2E333B', stick: '#D9B67A', ceramic: '#E8F0F2', led: '#00E5FF', badgeBg: '#23303E', badgeFg: '#8FD3F4' },
    lacquer_crimson: { body: '#A62C37', bodyRough: 0.42, bodyMetal: 0.06, trim: '#D4A24C', dark: '#2A2224', stick: '#E6C994', ceramic: '#FFF4E6', led: '#FF9E2C', badgeBg: '#261418', badgeFg: '#F2C14E' }
  };
  const pal = PALETTES[colorway] || PALETTES.izakaya_cedar;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.012 * S;
  const plinthH = 0.022 * S;
  const bodyW = hopperWidth * S;
  const bodyH = 0.235 * S;
  const bodyD = 0.145 * S;
  const wallT = 0.016 * S;
  const cavityDepth = bodyH * 0.78;
  const cavityFloorY = footH + plinthH + bodyH - cavityDepth;
  const lidH = 0.026 * S;
  const lidArchH = 0.032 * S;
  const lidHingeY = footH + plinthH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const chuteH = 0.058 * S;
  const chuteD = 0.062 * S;
  const leverY = footH + plinthH + 0.056 * S;
  const leverZ = bodyD * 0.5 + 0.012 * S;
  const winW = bodyW * 0.64;
  const winH = 0.064 * S;
  const winD = 0.016 * S;
  const winY = footH + plinthH + bodyH * 0.72;
  const stickLen = bodyW - wallT * 2 - 0.018 * S;
  const rStick = 0.0046 * S;
  const rRivet = 0.0048 * S;
  const caddyW = 0.092 * S;
  const caddyH = 0.132 * S;
  const caddyD = 0.122 * S;
  const caddyX = bodyW * 0.5 + caddyW * 0.5 + 0.014 * S;
  const rJar = 0.022 * S;

  const L = strictLayout({
    S, footH, plinthH, bodyW, bodyH, bodyD, wallT, cavityDepth, cavityFloorY,
    lidH, lidArchH, lidHingeY, lidHingeZ, chuteH, chuteD, leverY, leverZ,
    winW, winH, winD, winY, stickLen, rStick, rRivet,
    caddyW, caddyH, caddyD, caddyX, rJar, hasSideCaddy
  });

  const matBody = makeMat('mat_dispenser_body', colorway === 'izakaya_cedar' ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'kopitiam_chrome' ? 0.86 : 0.12,
    microTexture: true,
    microKind: colorway === 'izakaya_cedar' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_dispenser_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_dispenser_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStick = makeMat('mat_dispenser_stick', 'wood_natural', {
    color: pal.stick,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matNapkin = makeMat('mat_dispenser_napkin', 'cloth_accent', {
    color: '#F7EFE2',
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_dispenser_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.34,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_dispenser_glass', 'glass_clear', {
    color: '#A9DFF7',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_dispenser_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.izakaya_cedar;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_dispenser_body) {
      matByName.mat_dispenser_body.color.set(p.body);
      setBasePbr(matByName.mat_dispenser_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'kopitiam_chrome' ? 0.86 : 0.12
      });
    }
    if (matByName.mat_dispenser_trim) matByName.mat_dispenser_trim.color.set(p.trim);
    if (matByName.mat_dispenser_dark) matByName.mat_dispenser_dark.color.set(p.dark);
    if (matByName.mat_dispenser_stick) matByName.mat_dispenser_stick.color.set(p.stick);
    if (matByName.mat_dispenser_ceramic) matByName.mat_dispenser_ceramic.color.set(p.ceramic);
    if (matByName.mat_dispenser_led) {
      matByName.mat_dispenser_led.color.set(gHex);
      setDayEmissive(matByName.mat_dispenser_led, gHex, 0.18);
      setNightEmissive(matByName.mat_dispenser_led, gHex, 1.40);
    }
  });

  // 1. Stepped rubberized plinth & 4 floor-resting feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.020 * S, L.plinthH, L.bodyD + L.chuteD + 0.016 * S, 0.007 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('dispenser_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.chuteD * 0.44);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, L.footH * 0.45], [0.015 * S, L.footH], [0, L.footH]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.018 * S);
      const fz = sz > 0 ? (L.bodyD * 0.5 + L.chuteD * 0.72) : (-L.bodyD * 0.5 + 0.018 * S);
      const foot = makeMesh(`dispenser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow main hopper body (true upward-opening cavity)
  const hopperGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.009 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('dispenser_hopper', hopperGeo, matBody));
  hopperMesh.position.set(0, L.footH + L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  // 4 corner trim pilasters & chunky rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH + 0.004 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`hopper_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.footH + L.plinthH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.004 * S));
      animGroup.add(post);

      for (const ry of [0.18, 0.84]) {
        const rivet = makeMesh(`hopper_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matTrim);
        rivet.position.set(
          sx * (L.bodyW * 0.5 - 0.003 * S),
          L.footH + L.plinthH + L.bodyH * ry,
          sz * (L.bodyD * 0.5 + 0.005 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  // 3. Front recessed viewing window bay with visible chopstick gauge bars & glass pane
  const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.winW, L.winH, L.winD, 0.011 * S, L.winD * 0.52, 0.004 * S, { upAxis: '+z' }));
  const winFrame = markNamedPart(makeMesh('front_window_frame', winFrameGeo, matTrim));
  winFrame.position.set(0, L.winY, L.bodyD * 0.5 + L.winD * 0.5 + 0.001 * S);
  animGroup.add(winFrame);
  winFrameGeo.dispose();

  const winBackGeo = makeRoundedBox(L.winW - 0.022 * S, L.winH - 0.022 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const winBack = makeMesh('front_window_backing', winBackGeo, matDark, false);
  winBack.position.set(0, L.winY, L.bodyD * 0.5 + L.winD * 0.52);
  animGroup.add(winBack);
  winBackGeo.dispose();

  const gaugeStickGeo = makeRoundedBox(L.winW - 0.032 * S, 0.0065 * S, 0.0055 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const bar = makeMesh(`window_gauge_stick_${i + 1}`, gaugeStickGeo, matStick, false);
    const barY = L.winY - L.winH * 0.26 + i * 0.0105 * S;
    bar.position.set(0, barY, L.bodyD * 0.5 + L.winD * 0.72);
    animGroup.add(bar);
  }
  gaugeStickGeo.dispose();

  const glowStripGeo = makeRoundedBox(L.winW - 0.028 * S, 0.0045 * S, 0.004 * S, 0.0015 * S, 1, 2.0);
  const glowStrip = markNamedPart(makeMesh('window_uv_strip', glowStripGeo, matLed, false));
  glowStrip.position.set(0, L.winY + L.winH * 0.30, L.bodyD * 0.5 + L.winD * 0.74);
  animGroup.add(glowStrip);
  glowStripGeo.dispose();

  const winGlassGeo = makeRoundedBox(L.winW - 0.022 * S, L.winH - 0.022 * S, 0.003 * S, 0.001 * S, 1, 2.0);
  const winGlass = markNamedPart(makeMesh('front_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(0, L.winY, L.bodyD * 0.5 + L.winD - 0.002 * S);
  animGroup.add(winGlass);
  winGlassGeo.dispose();

  // UV indicator LED bezel on upper-right front corner
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.006 * S], [0.008 * S, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(12, 8));
  const ledBezel = makeMesh('uv_led_bezel', ledBezelGeo, matTrim);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.bodyW * 0.39, L.winY + 0.016 * S, L.bodyD * 0.5 - 0.001 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0068 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('uv_led_lens', ledLensGeo, matLed, false));
  ledLens.scale.set(1, 1, 0.65);
  ledLens.position.set(L.bodyW * 0.39, L.winY + 0.016 * S, L.bodyD * 0.5 + 0.007 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 4. Lower front dispensing chute hood & curved chopstick cradle prongs
  const chuteProfile = [
    [-L.chuteD * 0.15, L.chuteH * 0.5],
    [L.chuteD * 0.85, L.chuteH * 0.12],
    [L.chuteD * 0.95, -L.chuteH * 0.32],
    [L.chuteD * 0.58, -L.chuteH * 0.5],
    [-L.chuteD * 0.15, -L.chuteH * 0.5]
  ];
  const chuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chuteProfile, L.bodyW * 0.88, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const chuteMesh = markNamedPart(makeMesh('dispense_chute_hood', chuteGeo, matTrim));
  chuteMesh.position.set(0, L.footH + L.plinthH + L.chuteH * 0.52, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const prongProfile = [
    [-0.010 * S, 0.022 * S],
    [0.026 * S, 0.006 * S],
    [0.044 * S, 0.018 * S],
    [0.048 * S, 0.008 * S],
    [0.030 * S, -0.008 * S],
    [-0.010 * S, -0.008 * S]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongProfile, 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const prong = makeMesh(`dispense_cradle_prong_${idx === 0 ? 'r' : 'l'}`, prongGeo, matTrim);
    prong.position.set(sx * L.bodyW * 0.32, L.footH + L.plinthH + 0.014 * S, L.bodyD * 0.5 + L.chuteD * 0.42);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 5. Tapered chopstick geometry (closed watertight lathe along Y, rotated onto X)
  const makeChopstickGeo = (len) => makeLatheProfile([
    [0, -len * 0.5],
    [L.rStick, -len * 0.5],
    [L.rStick * 0.96, -len * 0.15],
    [L.rStick * 0.72, len * 0.25],
    [L.rStick * 0.48, len * 0.48],
    [0, len * 0.5]
  ], lodSeg(10, 8));

  const stickGeo = makeChopstickGeo(L.stickLen);

  // Ready-to-grab dispensed pair resting in the front cradle prongs
  for (const [idx, dz] of [-0.0065 * S, 0.0065 * S].entries()) {
    const dStick = markNamedPart(makeMesh(`dispensed_chopstick_${idx + 1}`, stickGeo, matStick));
    dStick.rotation.z = -Math.PI * 0.5;
    dStick.rotation.y = (idx === 0 ? 0.02 : -0.018);
    dStick.position.set(0, L.footH + L.plinthH + 0.025 * S, L.bodyD * 0.5 + L.chuteD * 0.68 + dz);
    animGroup.add(dStick);
  }

  // Interior stacked chopsticks inside the hollow hopper cavity (pyramid layers)
  const rowCounts = [5, 4, 3];
  const zStep = L.rStick * 2.4;
  const yStep = L.rStick * Math.sqrt(3) * 1.08;
  let sCount = 0;
  for (let row = 0; row < rowCounts.length; row++) {
    const cnt = rowCounts[row];
    const rowY = L.cavityFloorY + L.rStick + 0.004 * S + row * yStep;
    const zStart = -((cnt - 1) * zStep) * 0.5;
    for (let col = 0; col < cnt; col++) {
      sCount++;
      const st = makeMesh(`hopper_chopstick_${sCount}`, stickGeo, matStick, false);
      st.rotation.z = -Math.PI * 0.5;
      st.rotation.y = (rand() - 0.5) * 0.03;
      st.position.set((rand() - 0.5) * 0.004 * S, rowY, zStart + col * zStep);
      animGroup.add(st);
    }
  }
  stickGeo.dispose();

  // 6. Articulated front push-dispense lever (lever_pivot -> lever_press_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
    role: 'dispense_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 38] },
    defaultOpenRatio: openAmount * 0.6
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.42, 0, 0] });

  const leverBarW = L.bodyW * 0.54;
  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(leverBarW, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const leverBar = markNamedPart(makeMesh('dispense_lever_paddle', leverBarGeo, matBody));
  leverBar.position.set(0, 0.022 * S, 0.032 * S);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  const leverAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(leverBarW * 0.84, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2));
  const leverAccent = makeMesh('dispense_lever_grip', leverAccentGeo, matTrim);
  leverAccent.position.set(0, 0.022 * S, 0.041 * S);
  leverOffset.add(leverAccent);
  leverAccentGeo.dispose();

  for (const [idx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `lever_arm_${idx === 0 ? 'r' : 'l'}`,
      [sx * leverBarW * 0.38, 0, -0.012 * S],
      [sx * leverBarW * 0.38, 0.022 * S, 0.030 * S],
      0.0065 * S,
      matTrim,
      { embed: 0.006 * S, radialSeg: 8, parent: leverOffset }
    );
  }

  // 7. Articulated vaulted hollow top refill lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW + 0.008 * S, L.bodyW * 0.96, L.lidH, L.bodyD + 0.008 * S, L.bodyD * 0.96, L.lidArchH, {
    hollow: true,
    wallThickness: 0.015 * S
  });
  const lidMesh = markNamedPart(makeMesh('dispenser_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.022 * S, 0.024 * S, L.lidH + 0.006 * S,
    L.bodyD + 0.014 * S, L.bodyD + 0.016 * S, L.lidArchH + 0.005 * S,
    { hollow: true, wallThickness: 0.010 * S }
  ));
  for (const [bIdx, bx] of [-L.bodyW * 0.30, L.bodyW * 0.30].entries()) {
    const band = makeMesh(`lid_strap_band_${bIdx + 1}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const lidTab = markNamedPart(makeMesh('lid_thumb_tab', lidTabGeo, matTrim));
  lidTab.position.set(0, 0.008 * S, L.bodyD + 0.010 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // Rear hinge knuckles & back-3/4 wall-mount bracket
  const knuckleGeo = makeLatheProfile([
    [0, -0.016 * S], [0.008 * S, -0.016 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(10, 8));
  for (const [kIdx, kx] of [-L.bodyW * 0.30, L.bodyW * 0.30].entries()) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.095 * S, 0.044 * S, 0.012 * S, 0.010 * S, 0.005 * S, 0.003 * S, { upAxis: '-z' }));
  const rearBracket = markNamedPart(makeMesh('rear_mount_bracket', rearBracketGeo, matTrim));
  rearBracket.position.set(0, L.footH + L.plinthH + L.bodyH * 0.72, -L.bodyD * 0.5 - 0.007 * S);
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  // 8. Canvas Decals (Front shop emblem, top lid badge, rear serial plate)
  const matFrontBadge = makeCanvasDecal('mat_dispenser_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HASHI • PUSH', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('dispenser_front_badge', hopperMesh, matFrontBadge, [L.bodyW * 0.56, 0.040 * S], {
    face: '+z',
    offsetUV: [0, -0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_dispenser_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL HD-08', w * 0.5, h * 0.36, w - 28);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('SANITARY DISPENSER', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.38 });
  mountSurfaceDecal('dispenser_rear_plate', hopperMesh, matRearPlate, [0.105 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopCrest = makeCanvasDecal('mat_dispenser_top_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = pal.badgeFg;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(36, h * 0.36);
    ctx2d.lineTo(w - 36, h * 0.44);
    ctx2d.moveTo(36, h * 0.64);
    ctx2d.lineTo(w - 36, h * 0.56);
    ctx2d.stroke();
  }, { width: 192, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('dispenser_top_badge', lidMesh, matTopCrest, [0.095 * S, 0.048 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 9. Optional Asymmetric Side Napkin & Toothpick Caddy (structure knob)
  let caddyMesh = null;
  if (L.hasSideCaddy) {
    const caddyPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.008 * S, L.plinthH, L.caddyD + 0.008 * S, 0.005 * S, 1, 2.4));
    const caddyPlinth = makeMesh('side_caddy_plinth', caddyPlinthGeo, matDark);
    caddyPlinth.position.set(L.caddyX, L.footH + L.plinthH * 0.5, -0.006 * S);
    animGroup.add(caddyPlinth);
    caddyPlinthGeo.dispose();

    const caddyFootGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.013 * S, L.footH], [0, L.footH]
    ], lodSeg(8, 8));
    for (const sz of [-1, 1]) {
      const cFoot = makeMesh(`caddy_foot_${sz > 0 ? 'f' : 'b'}`, caddyFootGeo, matDark);
      cFoot.position.set(L.caddyX, 0, -0.006 * S + sz * (L.caddyD * 0.36));
      animGroup.add(cFoot);
    }
    caddyFootGeo.dispose();

    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.011 * S, L.caddyH * 0.78, 0.006 * S, { upAxis: '+y' });
    caddyMesh = markNamedPart(makeMesh('side_caddy_box', caddyGeo, matBody));
    caddyMesh.position.set(L.caddyX, L.footH + L.plinthH + L.caddyH * 0.5, -0.006 * S);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    // Twin metallic mounting brackets joining caddy to main hopper
    for (const [bIdx, bz] of [-0.036 * S, 0.024 * S].entries()) {
      makeStrutBetween(
        `caddy_bracket_${bIdx + 1}`,
        [L.bodyW * 0.5 - 0.006 * S, L.footH + L.plinthH + L.caddyH * 0.58, bz],
        [L.caddyX - L.caddyW * 0.5 + 0.006 * S, L.footH + L.plinthH + L.caddyH * 0.58, bz],
        0.007 * S,
        matTrim,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Folded paper napkins fanned in rear compartment of caddy
    const napkinGeo = makeRoundedBox(L.caddyW - 0.030 * S, 0.115 * S, 0.007 * S, 0.002 * S, 1, 2.0);
    for (let ni = 0; ni < 3; ni++) {
      const nap = makeMesh(`caddy_napkin_${ni + 1}`, napkinGeo, matNapkin);
      nap.position.set(L.caddyX, L.footH + L.plinthH + L.caddyH * 0.62, -0.034 * S + ni * 0.011 * S);
      nap.rotation.x = -0.06 + ni * 0.04;
      nap.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(nap);
    }
    napkinGeo.dispose();

    // Ceramic toothpick shaker resting in front compartment of caddy
    const jarGeo = makeLatheProfile([
      [0, 0],
      [L.rJar * 0.88, 0],
      [L.rJar, 0.012 * S],
      [L.rJar * 0.96, 0.064 * S],
      [L.rJar * 0.78, 0.078 * S],
      [L.rJar * 0.82, 0.088 * S],
      [0, 0.088 * S]
    ], lodSeg(14, 10));
    const jarMesh = markNamedPart(makeMesh('caddy_toothpick_jar', jarGeo, matCeramic));
    jarMesh.position.set(L.caddyX, L.footH + L.plinthH + L.caddyH * 0.24, 0.024 * S);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.84, 0], [L.rJar * 0.84, 0.012 * S], [L.rJar * 0.72, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(12, 8));
    const capMesh = makeMesh('caddy_toothpick_cap', capGeo, matTrim);
    capMesh.position.set(L.caddyX, L.footH + L.plinthH + L.caddyH * 0.24 + 0.084 * S, 0.024 * S);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 10. Strongly-bound sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH + 0.026 * S, L.bodyD * 0.5 + L.chuteD * 0.68], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, hopperMesh, chuteMesh], {
    name: 'col_dispenser_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (caddyMesh) {
    addAutoCollider(caddyMesh, {
      name: 'col_side_caddy',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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