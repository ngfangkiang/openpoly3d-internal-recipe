// Asset: stacked_paper_cups | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stacked disposable paper coffee cups with corrugated sleeve, rolled rims, and optional barista caddy tray + lid stack.

export const meta = {
  id: 'stacked_paper_cups',
  name: 'Stacked Paper Cups',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_tabletop', 'cafe_disposable', 'customizable_colorway'],
  sceneTags: ['food', 'cafe', 'coffee', 'paper_cup', 'stack', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up the paper cup stack',
    top_stack: 'Top rim center of the highest cup for stacking a lid or extra cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_kraft',
      options: ['artisan_kraft', 'pastel_cafe', 'midnight_roast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    hasHolderAndLids: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.155,
      min: 0.125,
      max: 0.185,
      step: 0.01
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Cafe Stack',
      values: { colorway: 'artisan_kraft', accentColor: '', cupCount: 6, hasHolderAndLids: true, cupHeight: 0.155, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Espresso Trio',
      values: { colorway: 'pastel_cafe', accentColor: '', cupCount: 3, hasHolderAndLids: false, cupHeight: 0.125, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Barista Rush Tower',
      values: { colorway: 'midnight_roast', accentColor: '', cupCount: 9, hasHolderAndLids: true, cupHeight: 0.185, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Night Espresso Bar',
      values: { colorway: 'midnight_roast', accentColor: '#FF9E2C', cupCount: 7, hasHolderAndLids: true, cupHeight: 0.165, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Pastel Stack',
      values: { colorway: 'pastel_cafe', accentColor: '#FF3B6B', cupCount: 5, hasHolderAndLids: false, cupHeight: 0.145, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kraft_coffee_sleeve',
    'cardboard_cup_carrier',
    'cafe_pastry_box',
    'insulated_coffee_carafe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_kraft', 'pastel_cafe', 'midnight_roast'], 'artisan_kraft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupCount = clampInt(options.cupCount, 3, 9, 6);
  const hasHolderAndLids = options.hasHolderAndLids !== undefined ? Boolean(options.hasHolderAndLids) : true;
  const cupHeight = clamp(options.cupHeight, 0.125, 0.185, 0.155);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupCount, hasHolderAndLids, cupHeight, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, rarity: 'common'
  });

  const PALETTES = {
    artisan_kraft: {
      paper: '#FFF6E5', rim: '#F2E5D0', sleeve: '#B58352', band: '#3B8C5A',
      liner: '#FFFFFF', lid: '#F7F4EE', tray: '#7A4E2D', brass: '#D4A24C',
      stir: '#D6B07A', glow: '#FF9E2C'
    },
    pastel_cafe: {
      paper: '#FFF8F2', rim: '#FCE4EC', sleeve: '#F4A9A8', band: '#5CB8B2',
      liner: '#FFFFFF', lid: '#FFFDF9', tray: '#A97850', brass: '#E2B86B',
      stir: '#DFC08E', glow: '#FF3B6B'
    },
    midnight_roast: {
      paper: '#383D47', rim: '#525964', sleeve: '#8B5A32', band: '#D4A24C',
      liner: '#F2EDE4', lid: '#262A32', tray: '#2F343D', brass: '#D4A24C',
      stir: '#C89B62', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_kraft;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBot = 0.044 * S;
  const rTop = 0.060 * S;
  const rLip = rTop + 0.0055 * S;
  const hCup = cupHeight * S;
  const stepY = 0.032 * S;
  const footH = hasHolderAndLids ? 0.012 * S : 0;
  const trayH = 0.042 * S;
  const trayRecess = 0.024 * S;
  const trayBorder = 0.018 * S;
  const trayW = 0.340 * S;
  const trayD = 0.204 * S;
  const trayFloorY = hasHolderAndLids ? (footH + trayH - trayRecess) : 0;
  const stackX = hasHolderAndLids ? -0.070 * S : 0;
  const lidX = 0.072 * S;
  const lidZ = -0.012 * S;
  const rLid = rTop * 1.03;
  const rStirCup = 0.015 * S;
  const stirCupX = lidX + 0.056 * S;
  const stirCupZ = 0.052 * S;
  const totalStackH = hCup + (cupCount - 1) * stepY;

  const L = strictLayout({
    S, rBot, rTop, rLip, hCup, stepY, footH, trayH, trayRecess, trayBorder,
    trayW, trayD, trayFloorY, stackX, lidX, lidZ, rLid, rStirCup, stirCupX, stirCupZ, totalStackH
  });

  const matPaper = makeMat('mat_cup_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth', normalScale: 0.16,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_cup_rim', 'primary_surface', {
    color: pal.rim, roughness: 0.78, metalness: 0.0, aoAxis: 'radial_y'
  });
  const matSleeve = makeMat('mat_cup_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.30
  });
  const matBand = makeMat('mat_cup_band', 'cloth_accent', {
    color: pal.band, roughness: 0.44, metalness: 0.02
  });
  const matLiner = makeMat('mat_cup_liner', 'organic_skin', {
    color: pal.liner, roughness: 0.18, metalness: 0.04
  });
  const matLid = makeMat('mat_cup_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.22, metalness: 0.04
  });
  const matTray = makeMat('mat_caddy_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_caddy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStir = makeMat('mat_stir_wood', 'wood_natural', {
    color: pal.stir, roughness: 0.76, metalness: 0.0
  });
  const matGlow = makeMat('mat_cafe_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_kraft;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cup_paper) matByName.mat_cup_paper.color.set(p.paper);
    if (matByName.mat_cup_rim) matByName.mat_cup_rim.color.set(p.rim);
    if (matByName.mat_cup_sleeve) matByName.mat_cup_sleeve.color.set(p.sleeve);
    if (matByName.mat_cup_band) matByName.mat_cup_band.color.set(p.band);
    if (matByName.mat_cup_liner) matByName.mat_cup_liner.color.set(p.liner);
    if (matByName.mat_cup_lid) matByName.mat_cup_lid.color.set(p.lid);
    if (matByName.mat_caddy_tray) matByName.mat_caddy_tray.color.set(p.tray);
    if (matByName.mat_caddy_brass) matByName.mat_caddy_brass.color.set(p.brass);
    if (matByName.mat_stir_wood) matByName.mat_stir_wood.color.set(p.stir);
    if (matByName.mat_cafe_led) {
      matByName.mat_cafe_led.color.set(gHex);
      setDayEmissive(matByName.mat_cafe_led, gHex, 0.14);
      setNightEmissive(matByName.mat_cafe_led, gHex, 1.35);
    }
  });

  const evalCupR = (yNorm) => L.rBot + (L.rTop - L.rBot) * yNorm;

  const stackGroup = makeGroup('cup_stack_group');
  stackGroup.position.set(L.stackX, L.trayFloorY, 0);
  animGroup.add(stackGroup);

  const heroCupGeo = makeLatheProfile([
    [0, 0.005 * S], [L.rBot * 0.86, 0.005 * S], [L.rBot * 0.94, 0],
    [L.rBot, 0], [L.rTop, L.hCup - 0.006 * S], [L.rTop - 0.006 * S, L.hCup - 0.006 * S],
    [L.rTop - 0.008 * S, L.hCup - 0.022 * S], [0, L.hCup - 0.022 * S]
  ], 20);
  const heroCup = markNamedPart(makeMesh('cup_body_1', heroCupGeo, matPaper));
  stackGroup.add(heroCup);
  heroCupGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [L.rBot * 0.84, 0], [L.rBot * 1.02, 0],
    [L.rBot * 1.03, 0.011 * S], [L.rBot * 0.84, 0.011 * S]
  ], 18);
  stackGroup.add(makeMesh('cup_base_foot_ring', footRingGeo, matRim));
  footRingGeo.dispose();

  const slY0 = L.hCup * 0.24;
  const slY1 = L.hCup * 0.72;
  const rSl0 = evalCupR(0.24) + 0.0045 * S;
  const rSl1 = evalCupR(0.72) + 0.0045 * S;
  const sleeveGeo = makeLatheProfile([
    [rSl0 - 0.003 * S, slY0], [rSl0, slY0],
    [rSl1, slY1], [rSl1 - 0.003 * S, slY1]
  ], 20);
  const sleeveMesh = markNamedPart(makeMesh('cup_kraft_sleeve', sleeveGeo, matSleeve));
  stackGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const slTrimGeo0 = makeLatheProfile([
    [rSl0 - 0.002 * S, slY0 - 0.002 * S], [rSl0 + 0.0025 * S, slY0 - 0.002 * S],
    [rSl0 + 0.0025 * S, slY0 + 0.005 * S], [rSl0 - 0.002 * S, slY0 + 0.005 * S]
  ], 18);
  stackGroup.add(makeMesh('cup_sleeve_trim_bot', slTrimGeo0, matBand));
  slTrimGeo0.dispose();

  const slTrimGeo1 = makeLatheProfile([
    [rSl1 - 0.002 * S, slY1 - 0.005 * S], [rSl1 + 0.0025 * S, slY1 - 0.005 * S],
    [rSl1 + 0.0025 * S, slY1 + 0.002 * S], [rSl1 - 0.002 * S, slY1 + 0.002 * S]
  ], 18);
  stackGroup.add(makeMesh('cup_sleeve_trim_top', slTrimGeo1, matBand));
  slTrimGeo1.dispose();

  const rMidSl = (rSl0 + rSl1) * 0.5;
  const slPin = makeMesh('cup_sleeve_badge_pip', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
  slPin.position.set(0, slY1 - 0.010 * S, rSl1 + 0.0025 * S);
  stackGroup.add(slPin);

  const seamGeo = makeRoundedBox(0.007 * S, L.hCup * 0.88, 0.004 * S, 0.0015 * S, 1, 2.4);
  const backSeam = makeMesh('cup_back_paper_seam', seamGeo, matRim);
  backSeam.position.set(0, L.hCup * 0.48, -(evalCupR(0.48) + 0.0015 * S));
  backSeam.rotation.x = Math.atan2(L.rTop - L.rBot, L.hCup);
  stackGroup.add(backSeam);
  seamGeo.dispose();

  const matCafeDecal = makeCanvasDecal('mat_cup_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2618';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2E5D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.44, w * 0.16, h * 0.11, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2618';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.39, h * 0.49);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.41, w * 0.61, h * 0.39);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROAST', w * 0.5, h * 0.74, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('cup_front_cafe_logo', sleeveMesh, matCafeDecal, [0.052 * S, 0.052 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.002 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: stackGroup
  });

  const matEcoDecal = makeCanvasDecal('mat_cup_eco_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E5D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E5E40';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('100% PAPER', w * 0.5, h * 0.44, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HOT & ICED', w * 0.5, h * 0.74, w - 28);
  }, { width: 192, height: 96, roughness: 0.68, metalness: 0.0 });

  mountSurfaceDecal('cup_back_eco_label', sleeveMesh, matEcoDecal, [0.044 * S, 0.024 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: stackGroup
  });

  const rolledRimGeo = makeLatheProfile([
    [L.rTop - 0.006 * S, -0.005 * S], [L.rLip, -0.004 * S],
    [L.rLip + 0.0015 * S, 0], [L.rLip, 0.005 * S],
    [L.rTop - 0.002 * S, 0.006 * S], [L.rTop - 0.006 * S, 0.002 * S]
  ], 20);

  const rim1 = markNamedPart(makeMesh('cup_rim_1', rolledRimGeo, matRim));
  rim1.position.set(0, L.hCup, 0);
  stackGroup.add(rim1);

  const upperCupBandGeo = makeLatheProfile([
    [L.rTop - 0.004 * S, -0.015 * S], [L.rTop + 0.0015 * S, -0.015 * S],
    [L.rTop + 0.0022 * S, -0.006 * S], [L.rTop - 0.003 * S, -0.006 * S]
  ], 20);

  const upperCupGeo = makeLatheProfile([
    [L.rTop - 0.010 * S, -L.stepY - 0.012 * S],
    [L.rTop - 0.007 * S, -L.stepY],
    [L.rTop, -0.004 * S],
    [L.rTop - 0.006 * S, -0.004 * S],
    [L.rTop - 0.009 * S, -L.stepY - 0.008 * S]
  ], 20);

  for (let i = 1; i < cupCount; i++) {
    const rimY = L.hCup + i * L.stepY;
    const isTop = i === cupCount - 1;
    const cupNode = makeGroup(`cup_tier_${i + 1}`);
    const tiltX = (rand() - 0.5) * 0.032;
    const tiltZ = (rand() - 0.5) * 0.032;
    cupNode.position.set(0, rimY, 0);
    cupNode.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
    stackGroup.add(cupNode);

    const bodyM = makeMesh(`cup_body_${i + 1}`, upperCupGeo, matPaper);
    cupNode.add(bodyM);

    const rimM = makeMesh(`cup_rim_${i + 1}`, rolledRimGeo, matRim);
    cupNode.add(rimM);

    const bandM = makeMesh(`cup_band_${i + 1}`, upperCupBandGeo, i % 2 === 1 ? matBand : matSleeve);
    cupNode.add(bandM);

    if (isTop) {
      const wellDepth = 0.052 * S;
      const linerGeo = makeLatheProfile([
        [0, -wellDepth], [L.rTop - 0.013 * S, -wellDepth],
        [L.rTop - 0.0065 * S, -0.003 * S], [L.rTop - 0.0085 * S, -0.003 * S],
        [L.rTop - 0.015 * S, -wellDepth + 0.003 * S], [0, -wellDepth + 0.003 * S]
      ], 20);
      cupNode.add(markNamedPart(makeMesh('cup_top_inner_liner', linerGeo, matLiner)));
      linerGeo.dispose();

      const innerDiscGeo = makeLatheProfile([
        [0, -wellDepth + 0.004 * S], [L.rTop - 0.016 * S, -wellDepth + 0.004 * S],
        [L.rTop - 0.016 * S, -wellDepth + 0.007 * S], [0, -wellDepth + 0.007 * S]
      ], 16);
      cupNode.add(makeMesh('cup_top_inner_disc', innerDiscGeo, matRim));
      innerDiscGeo.dispose();
    }
  }
  rolledRimGeo.dispose();
  upperCupGeo.dispose();
  upperCupBandGeo.dispose();

  if (hasHolderAndLids) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('caddy_base_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.footH, 0.032 * S, 0.005 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        ft.position.set(sx * (L.trayW * 0.5 - 0.024 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.024 * S));
        animGroup.add(ft);
      }
    }
    footGeo.dispose();

    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.trayRecess * 0.85, L.trayD - L.trayBorder * 2.1, 0.003 * S, 1, 2.6));
    const divider = makeMesh('caddy_bay_divider', dividerGeo, matBrass);
    divider.position.set(0.001 * S, L.trayFloorY + L.trayRecess * 0.42, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.trayW * 0.52, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('caddy_front_led_bar', ledStripGeo, matGlow, false));
    ledStrip.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.0015 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0.015 * S], [L.rLid * 0.72, 0.015 * S], [L.rLid * 0.86, 0.017 * S],
      [L.rLid * 0.90, 0.006 * S], [L.rLid, 0.005 * S], [L.rLid, 0],
      [L.rLid * 0.88, 0], [L.rLid * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 20);
    const sipBumpGeo = makeRoundedBox(0.016 * S, 0.007 * S, 0.012 * S, 0.0025 * S, 1, 2.4);
    for (let li = 0; li < 3; li++) {
      const lidG = makeGroup(`sip_lid_tier_${li + 1}`);
      lidG.position.set(L.lidX, L.trayFloorY + li * 0.013 * S, L.lidZ);
      lidG.rotation.set((rand() - 0.5) * 0.02, li * 0.45, (rand() - 0.5) * 0.02);
      animGroup.add(lidG);
      lidG.add(makeMesh(`cup_sip_lid_${li + 1}`, lidGeo, matLid));
      const sip = makeMesh(`cup_lid_sip_spout_${li + 1}`, sipBumpGeo, matLid);
      sip.position.set(0, 0.0165 * S, L.rLid * 0.74);
      lidG.add(sip);
    }
    lidGeo.dispose();
    sipBumpGeo.dispose();

    const stirCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rStirCup, 0], [L.rStirCup * 1.08, 0.054 * S],
      [L.rStirCup * 0.82, 0.054 * S], [L.rStirCup * 0.76, 0.008 * S], [0, 0.008 * S]
    ], 14));
    const stirCup = markNamedPart(makeMesh('caddy_stir_holder', stirCupGeo, matBrass));
    stirCup.position.set(L.stirCupX, L.trayFloorY, L.stirCupZ);
    animGroup.add(stirCup);
    stirCupGeo.dispose();

    const stickGeo = makeRoundedBox(0.007 * S, 0.115 * S, 0.0025 * S, 0.001 * S, 1, 2.2);
    for (const [si, ox, oz, rx, rz] of [
      [1, -0.003 * S, 0.001 * S, 0.08, 0.10],
      [2, 0.003 * S, -0.002 * S, -0.07, -0.09]
    ]) {
      const st = makeMesh(`wooden_stir_stick_${si}`, stickGeo, matStir);
      st.position.set(L.stirCupX + ox, L.trayFloorY + 0.058 * S, L.stirCupZ + oz);
      st.rotation.set(rx, si * 0.6, rz);
      animGroup.add(st);
    }
    stickGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.stackX, L.trayFloorY + L.totalStackH * 0.48, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', stackGroup, [0, L.totalStackH + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(stackGroup, {
    name: 'col_cup_stack',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });
  if (hasHolderAndLids) {
    addAutoCollider(animGroup, {
      name: 'col_caddy_base',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}