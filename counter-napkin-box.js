// Asset: counter_napkin_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tabletop counter napkin dispenser with hinged refill lid, peeking folded napkin stack, and optional side condiment caddy.

export const meta = {
  id: 'counter_napkin_box',
  name: 'Counter Napkin Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'dispenser_prop', 'customizable_colorway'],
  sceneTags: ['counter', 'napkin', 'box', 'dispenser', 'diner', 'cafe', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside napkin dispenser cavity for folded napkin stacks or refill packs',
    top_stack: 'Top surface of closed dispenser lid for small counter signage or condiments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'diner_chrome',
      options: ['diner_chrome', 'walnut_cafe', 'mint_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasCondimentCaddy: {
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
      label: 'Classic Diner Chrome',
      values: { colorway: 'diner_chrome', accentColor: '', boxWidth: 0.24, hasCondimentCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Solo',
      values: { colorway: 'mint_bistro', accentColor: '', boxWidth: 0.18, hasCondimentCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Refill',
      values: { colorway: 'walnut_cafe', accentColor: '', boxWidth: 0.34, hasCondimentCaddy: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Diner',
      values: { colorway: 'diner_chrome', accentColor: '#00E5FF', boxWidth: 0.26, hasCondimentCaddy: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cafe Minimal',
      values: { colorway: 'walnut_cafe', accentColor: '#FF9E2C', boxWidth: 0.30, hasCondimentCaddy: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'diner_salt_pepper_shakers',
    'retro_counter_bell',
    'ceramic_coffee_mug_stack',
    'cafe_menu_tent_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['diner_chrome', 'walnut_cafe', 'mint_bistro'], 'diner_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.18, 0.34, 0.24);
  const hasCondimentCaddy = options.hasCondimentCaddy !== undefined ? Boolean(options.hasCondimentCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCondimentCaddy, openAmount, nightMode, scale: scaleVal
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
    diner_chrome: {
      body: '#C6D0DA', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88,
      trim: '#E0E7EF', rubber: '#2B3038', paper: '#F7F2E6',
      wood: '#B88450', packet: '#D85C5C', glow: '#FF3B6B', badgeBg: '#232A34'
    },
    walnut_cafe: {
      body: '#8B5A34', bodyRough: 0.72, bodyMetal: 0.03, bodyHdrMetal: 0.05,
      trim: '#D4A24C', rubber: '#2A2522', paper: '#F5EFE0',
      wood: '#C79B68', packet: '#4C8B6A', glow: '#FF9E2C', badgeBg: '#3D2614'
    },
    mint_bistro: {
      body: '#7CC4B2', bodyRough: 0.42, bodyMetal: 0.08, bodyHdrMetal: 0.14,
      trim: '#DCE4EC', rubber: '#323A42', paper: '#FFFBF2',
      wood: '#C29562', packet: '#E8A848', glow: '#00E5FF', badgeBg: '#25453E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.diner_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.128 * S;
  const boxD = 0.168 * S;
  const footH = 0.014 * S;
  const wallT = 0.014 * S;
  const lidH = 0.022 * S;
  const slotW = boxW * 0.66;
  const slotD = 0.026 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallT * 2 - 0.010 * S;
  const innerD = boxD - wallT * 2 - 0.010 * S;
  const caddyW = 0.072 * S;
  const caddyH = 0.096 * S;
  const caddyD = 0.132 * S;
  const caddyX = boxW * 0.5 + caddyW * 0.5 + 0.008 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, lidH, slotW, slotD,
    lidHingeY, lidHingeZ, innerW, innerD, caddyW, caddyH, caddyD, caddyX, smooth
  });

  const matBody = makeMat('mat_napkin_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_napkin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_napkin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_napkin_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_napkin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matPacket = makeMat('mat_napkin_packet', 'secondary_trim', {
    color: pal.packet, roughness: 0.80, metalness: 0.02
  });
  const matAccent = makeMat('mat_napkin_accent', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.diner_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_napkin_body) {
      matByName.mat_napkin_body.color.set(p.body);
      setBasePbr(matByName.mat_napkin_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_napkin_trim) matByName.mat_napkin_trim.color.set(p.trim);
    if (matByName.mat_napkin_rubber) matByName.mat_napkin_rubber.color.set(p.rubber);
    if (matByName.mat_napkin_paper) matByName.mat_napkin_paper.color.set(p.paper);
    if (matByName.mat_napkin_wood) matByName.mat_napkin_wood.color.set(p.wood);
    if (matByName.mat_napkin_packet) matByName.mat_napkin_packet.color.set(p.packet);
    if (matByName.mat_napkin_accent) {
      matByName.mat_napkin_accent.color.set(gHex);
      setDayEmissive(matByName.mat_napkin_accent, gHex, 0.16);
      setNightEmissive(matByName.mat_napkin_accent, gHex, 1.35);
    }
  });

  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.78, 0.006 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('napkin_box_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.012 * S, 0.018 * S, L.boxD + 0.012 * S, 0.006 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('napkin_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + 0.009 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, 0.005 * S], [0.011 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.boxH - 0.012 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`napkin_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.024 * S), 0, sz * (L.boxD * 0.5 - 0.024 * S));
      animGroup.add(foot);

      const rib = makeMesh(`napkin_corner_rib_${tag}`, cornerRibGeo, matTrim);
      rib.position.set(sx * (L.boxW * 0.5 - 0.002 * S), L.footH + L.boxH * 0.5 + 0.004 * S, sz * (L.boxD * 0.5 - 0.002 * S));
      animGroup.add(rib);

      const rivetTop = makeMesh(`napkin_rivet_top_${tag}`, rivetGeo, matTrim);
      rivetTop.position.set(sx * (L.boxW * 0.5 - 0.002 * S), L.footH + L.boxH * 0.84, sz * (L.boxD * 0.5 + 0.006 * S));
      const rivetBot = makeMesh(`napkin_rivet_bot_${tag}`, rivetGeo, matTrim);
      rivetBot.position.set(sx * (L.boxW * 0.5 - 0.002 * S), L.footH + L.boxH * 0.24, sz * (L.boxD * 0.5 + 0.006 * S));
      animGroup.add(rivetTop, rivetBot);
    }
  }
  footGeo.dispose();
  cornerRibGeo.dispose();
  rivetGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.58, L.boxH * 0.36, 0.010 * S, 0.004 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('napkin_front_plaque', frontPlaqueGeo, matTrim));
  frontPlaque.position.set(0, L.footH + L.boxH * 0.44, L.boxD * 0.5 + 0.003 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_napkin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0C280';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NAPKINS', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#E0C280';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('PULL FROM TOP', w * 0.5, h * 0.74, w - 42);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('napkin_front_decal', frontPlaque, matFrontDecal, [L.boxW * 0.52, L.boxH * 0.30], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const claspMesh = markNamedPart(makeMesh('napkin_front_clasp', claspGeo, matTrim));
  claspMesh.position.set(0, L.lidHingeY - 0.018 * S, L.boxD * 0.5 + 0.006 * S);
  const claspJewelGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const claspJewel = makeMesh('napkin_clasp_indicator', claspJewelGeo, matAccent, false);
  claspJewel.position.set(0, L.lidHingeY - 0.018 * S, L.boxD * 0.5 + 0.013 * S);
  animGroup.add(claspMesh, claspJewel);
  claspGeo.dispose();
  claspJewelGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.014 * S], [0.007 * S, -0.014 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`napkin_hinge_barrel_${hIdx}`, hingeBarrelGeo, matTrim);
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const louverGeo = makeRoundedBox(L.boxW * 0.54, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`napkin_rear_louver_${i + 1}`, louverGeo, matRubber);
    louver.position.set(0, L.footH + L.boxH * (0.34 + i * 0.16), -L.boxD * 0.5 - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const followerGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.008 * S, L.innerD - 0.006 * S, 0.003 * S, 1, 2.5);
  const followerMesh = markNamedPart(makeMesh('napkin_spring_plate', followerGeo, matRubber));
  followerMesh.position.set(0, L.footH + L.boxH * 0.28, 0);
  animGroup.add(followerMesh);
  followerGeo.dispose();

  for (const [spIdx, spX] of [[1, -L.innerW * 0.24], [2, L.innerW * 0.24]]) {
    makeStrutBetween(`napkin_spring_post_${spIdx}`, [spX, L.footH + 0.018 * S, 0], [spX, L.footH + L.boxH * 0.28, 0], 0.007 * S, matTrim, { parent: animGroup, embed: 0.004 * S });
  }

  const stackLayers = 4;
  const layerH = (L.boxH * 0.58) / stackLayers;
  const layerBaseY = L.footH + L.boxH * 0.30;
  for (let i = 0; i < stackLayers; i++) {
    const jitterX = (rand() - 0.5) * 0.003 * S;
    const jitterZ = (rand() - 0.5) * 0.003 * S;
    const nGeo = makeRoundedBox(L.innerW - 0.004 * S, layerH * 0.92, L.innerD - 0.004 * S, 0.003 * S, 1, 2.3);
    const nMesh = makeMesh(`napkin_stack_tier_${i + 1}`, nGeo, matPaper);
    nMesh.position.set(jitterX, layerBaseY + (i + 0.5) * layerH, jitterZ);
    nMesh.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(nMesh);
    nGeo.dispose();
  }

  const sheetGeo = makeSubdividedSheet(L.slotW * 0.84, 0.056 * S, 0.0032 * S, {
    segX: 8, segY: 6, topWidthRatio: 1.08, bottomWidthRatio: 0.90,
    curveZ: 0.016 * S, pleatAmp: 0.0028 * S, pleatCount: 2, centered: false
  });
  const peekNapkin = markNamedPart(makeMesh('napkin_pull_sheet', sheetGeo, matPaper));
  peekNapkin.position.set(0, layerBaseY + stackLayers * layerH - 0.004 * S, 0);
  peekNapkin.rotation.x = 0.08;
  animGroup.add(peekNapkin);
  sheetGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidW = L.boxW + 0.008 * S;
  const lidD = L.boxD + 0.008 * S;
  const deckD = (lidD - L.slotD) * 0.5;
  const sideRailW = (lidW - L.slotW) * 0.5;

  const frontDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidH, deckD, 0.006 * S, 2, L.smooth));
  const lidFrontDeck = markNamedPart(makeMesh('napkin_lid_front', frontDeckGeo, matBody));
  lidFrontDeck.position.set(0, L.lidH * 0.5, lidD - deckD * 0.5 - 0.004 * S);
  const lidRearDeck = markNamedPart(makeMesh('napkin_lid_rear', frontDeckGeo, matBody));
  lidRearDeck.position.set(0, L.lidH * 0.5, deckD * 0.5 - 0.004 * S);
  lidOffset.add(lidFrontDeck, lidRearDeck);
  frontDeckGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideRailW, L.lidH - 0.002 * S, L.slotD + 0.008 * S, 0.005 * S, 1, L.smooth));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`napkin_lid_side_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
    rail.position.set(sgn * (lidW * 0.5 - sideRailW * 0.5), L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(rail);
  }
  sideRailGeo.dispose();

  const slotLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.008 * S, 0.008 * S, 0.010 * S, 0.0035 * S, 1, 2.4));
  for (const [lipIdx, lipOffZ] of [[1, -L.slotD * 0.5 - 0.003 * S], [2, L.slotD * 0.5 + 0.003 * S]]) {
    const lip = makeMesh(`napkin_slot_lip_${lipIdx}`, slotLipGeo, matTrim);
    lip.position.set(0, L.lidH + 0.002 * S, L.boxD * 0.5 + lipOffZ);
    lidOffset.add(lip);
  }
  slotLipGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const lidTab = makeMesh('napkin_lid_tab', lidTabGeo, matTrim);
  lidTab.position.set(0, L.lidH * 0.35, lidD + 0.003 * S);
  const nightBarGeo = makeRoundedBox(L.boxW * 0.36, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const nightBar = makeMesh('napkin_lid_glow_bar', nightBarGeo, matAccent, false);
  nightBar.position.set(0, L.lidH * 0.72, lidD - 0.002 * S);
  lidOffset.add(lidTab, nightBar);
  lidTabGeo.dispose();
  nightBarGeo.dispose();

  if (hasCondimentCaddy) {
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.008 * S, L.caddyH * 0.80, 0.004 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('condiment_caddy_body', caddyGeo, matBody));
    caddyMesh.position.set(L.caddyX, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyFootGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.009 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]], 8);
    for (const [cfIdx, cfZ] of [[1, -L.caddyD * 0.30], [2, L.caddyD * 0.30]]) {
      const cf = makeMesh(`caddy_foot_${cfIdx}`, caddyFootGeo, matRubber);
      cf.position.set(L.caddyX, 0, cfZ);
      animGroup.add(cf);
      makeStrutBetween(
        `caddy_bridge_${cfIdx}`,
        [L.boxW * 0.5 - 0.004 * S, L.footH + L.caddyH * 0.68, cfZ],
        [L.caddyX - L.caddyW * 0.5 + 0.004 * S, L.footH + L.caddyH * 0.68, cfZ],
        0.006 * S, matTrim, { parent: animGroup, embed: 0.006 * S }
      );
    }
    caddyFootGeo.dispose();

    const dividerGeo = makeRoundedBox(L.caddyW - 0.016 * S, L.caddyH * 0.74, 0.006 * S, 0.002 * S, 1, 2.5);
    const divider = makeMesh('caddy_divider', dividerGeo, matTrim);
    divider.position.set(L.caddyX, L.footH + L.caddyH * 0.54, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    const packetGeo = makeRoundedBox(L.caddyW * 0.62, 0.068 * S, 0.009 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const pkt = makeMesh(`caddy_sugar_packet_${i + 1}`, packetGeo, i === 1 ? matPaper : matPacket);
      pkt.position.set(L.caddyX + (i - 1) * 0.003 * S, L.footH + L.caddyH * 0.66, 0.018 * S + i * 0.013 * S);
      pkt.rotation.set(0.06 - i * 0.03, (rand() - 0.5) * 0.08, (i - 1) * 0.04);
      animGroup.add(pkt);
    }
    packetGeo.dispose();

    const stirrerGeo = makeRoundedBox(0.006 * S, 0.118 * S, 0.003 * S, 0.0012 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
      const st = makeMesh(`caddy_stirrer_${i + 1}`, stirrerGeo, matWood);
      const t = (i - 2) * 0.007 * S;
      st.position.set(L.caddyX + t, L.footH + L.caddyH * 0.84, -0.030 * S + (rand() - 0.5) * 0.014 * S);
      st.rotation.set(-0.08 + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.25, -t * 2.2);
      animGroup.add(st);
    }
    stirrerGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.boxH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_napkin_box',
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