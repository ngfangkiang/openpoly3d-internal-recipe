// Asset: cafe_napkin_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized Cafe Napkin Box with hinged slotted refill lid, layered paper stack & optional side condiment caddy.

export const meta = {
  id: 'cafe_napkin_box',
  name: 'Cafe Napkin Box',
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
  affordances: ['placeable_tabletop', 'openable_container', 'cafe_dispenser', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee_shop', 'napkin_box', 'dispenser', 'tabletop', 'prop', 'cozy', 'diner'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside napkin box cavity for tissue stacks or hidden tabletop pickups',
    top_stack: 'Top center of closed dispenser lid for small cafe props or table numbers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_walnut',
      options: ['espresso_walnut', 'mint_bistro', 'diner_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Walnut Box',
      values: { colorway: 'espresso_walnut', accentColor: '', boxWidth: 0.26, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Diner Dispenser',
      values: { colorway: 'diner_chrome', accentColor: '', boxWidth: 0.20, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bistro Station',
      values: { colorway: 'mint_bistro', accentColor: '', boxWidth: 0.34, hasSideCaddy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Espresso Bar',
      values: { colorway: 'espresso_walnut', accentColor: '#FF9E2C', boxWidth: 0.28, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Mint Counter Box',
      values: { colorway: 'mint_bistro', accentColor: '#00E5FF', boxWidth: 0.30, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_espresso_cup_saucer',
    'wooden_table_menu_stand',
    'brass_sugar_jar_spoon',
    'retro_counter_service_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_walnut', 'mint_bistro', 'diner_chrome'], 'espresso_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.20, 0.34, 0.26);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSideCaddy, openAmount, nightMode, scale: scaleVal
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
    espresso_walnut: {
      body: '#7D4E2D', trim: '#D4A24C', foot: '#333840', napkin: '#FFF6E5',
      packetA: '#C98A4B', packetB: '#C93B4B', plaqueBg: '#3D2616', glow: '#FF9E2C'
    },
    mint_bistro: {
      body: '#58AE9C', trim: '#E0B45A', foot: '#3C454D', napkin: '#FFF9EE',
      packetA: '#E3B463', packetB: '#D9535F', plaqueBg: '#274C45', glow: '#00E5FF'
    },
    diner_chrome: {
      body: '#9BA9B8', trim: '#D8E1EB', foot: '#2B3038', napkin: '#F7F4EC',
      packetA: '#D64550', packetB: '#2F6FD6', plaqueBg: '#232933', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.112 * S;
  const boxD = 0.172 * S;
  const footH = 0.014 * S;
  const plinthH = 0.016 * S;
  const lidH = 0.024 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const slotW = boxW * 0.52;
  const slotD = 0.036 * S;
  const caddyW = 0.068 * S;
  const caddyH = boxH * 0.78;
  const caddyD = boxD * 0.82;
  const L = strictLayout({
    S, boxW, boxH, boxD, footH, plinthH, lidH, lidHingeY, lidHingeZ,
    slotW, slotD, caddyW, caddyH, caddyD, hasSideCaddy
  });

  const matBody = makeMat('mat_napkin_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.04,
    microKind: colorway === 'diner_chrome' ? 'metal' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_napkin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoot = makeMat('mat_napkin_foot', 'secondary_trim', {
    color: pal.foot, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matNapkin = makeMat('mat_napkin_paper', 'cloth_accent', {
    color: pal.napkin, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPacketA = makeMat('mat_packet_kraft', 'cloth_accent', {
    color: pal.packetA, roughness: 0.78, metalness: 0.02
  });
  const matPacketB = makeMat('mat_packet_bistro', 'cloth_accent', {
    color: pal.packetB, roughness: 0.74, metalness: 0.02
  });
  const matStirrer = makeMat('mat_wood_stirrer', 'wood_natural', {
    color: '#D8B589', roughness: 0.76, metalness: 0.02
  });
  const matGlow = makeMat('mat_napkin_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_napkin_body) matByName.mat_napkin_body.color.set(p.body);
    if (matByName.mat_napkin_trim) matByName.mat_napkin_trim.color.set(p.trim);
    if (matByName.mat_napkin_foot) matByName.mat_napkin_foot.color.set(p.foot);
    if (matByName.mat_napkin_paper) matByName.mat_napkin_paper.color.set(p.napkin);
    if (matByName.mat_packet_kraft) matByName.mat_packet_kraft.color.set(p.packetA);
    if (matByName.mat_packet_bistro) matByName.mat_packet_bistro.color.set(p.packetB);
    if (matByName.mat_napkin_indicator) {
      matByName.mat_napkin_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_napkin_indicator, gHex, 0.16);
      setNightEmissive(matByName.mat_napkin_indicator, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.016 * S, L.boxH * 0.78, 0.007 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('napkin_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.014 * S, L.plinthH, L.boxD + 0.014 * S, 0.005 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('napkin_box_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFootBot = 0.013 * S;
  const rFootTop = 0.017 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot * 1.12, L.footH * 0.42], [rFootTop, L.footH], [0, L.footH]
  ], 10);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.boxH - L.plinthH + 0.004 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const rRivet = 0.0038 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`napkin_foot_${tag}`, footGeo, matFoot);
      foot.position.set(sx * (L.boxW * 0.5 - 0.022 * S), 0, sz * (L.boxD * 0.5 - 0.022 * S));
      animGroup.add(foot);

      const guard = makeMesh(`napkin_corner_${tag}`, cornerGuardGeo, matTrim);
      guard.position.set(
        sx * (L.boxW * 0.5 - 0.004 * S),
        L.footH + L.plinthH + (L.boxH - L.plinthH) * 0.5 - 0.002 * S,
        sz * (L.boxD * 0.5 - 0.004 * S)
      );
      animGroup.add(guard);

      const rivet = makeMesh(`napkin_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(
        sx * (L.boxW * 0.5 - 0.004 * S),
        L.footH + L.boxH * 0.78,
        sz * (L.boxD * 0.5 + 0.004 * S)
      );
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  const plaqueW = Math.min(L.boxW * 0.54, 0.145 * S);
  const plaqueH = 0.044 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.009 * S, 0.003 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('napkin_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.footH + L.boxH * 0.47, L.boxD * 0.5 + 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCafeDecal = makeCanvasDecal('mat_cafe_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.56, 16, 0, Math.PI);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22 + 16, h * 0.54, 7, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE', w * 0.38, h * 0.40, w * 0.52);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NAPKINS', w * 0.38, h * 0.68, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('napkin_front_decal', plaqueMesh, matCafeDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const latchMesh = markNamedPart(makeMesh('napkin_front_latch', latchGeo, matTrim));
  latchMesh.position.set(0, L.lidHingeY - 0.014 * S, L.boxD * 0.5 + 0.005 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const statusGem = makeMesh('napkin_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0))), matGlow, false);
  statusGem.position.set(0, L.lidHingeY - 0.014 * S, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(statusGem);

  const rHinge = 0.0065 * S;
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.016 * S], [rHinge, -0.016 * S], [rHinge * 1.12, -0.008 * S],
    [rHinge * 1.12, 0.008 * S], [rHinge, 0.016 * S], [0, 0.016 * S]
  ], 10);
  hingeBarrelGeo.rotateZ(-Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const hinge = makeMesh(`napkin_rear_hinge_${hIdx}`, hingeBarrelGeo, matTrim);
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.003 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, 0.026 * S, 0.007 * S, 0.0025 * S, 1, 2.6));
  const rearPlate = makeMesh('napkin_rear_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.footH + L.boxH * 0.44, -L.boxD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const innerW = L.boxW - 0.044 * S;
  const innerD = L.boxD - 0.044 * S;
  const cavityFloorY = L.footH + L.boxH * 0.24;
  const stackH = L.boxH * 0.48;
  const stackGeo = makeRoundedBox(innerW, stackH, innerD, 0.005 * S, 2, 2.4);
  const stackMesh = markNamedPart(makeMesh('napkin_stack_main', stackGeo, matNapkin));
  stackMesh.position.set(0, cavityFloorY + stackH * 0.5, 0);
  animGroup.add(stackMesh);
  stackGeo.dispose();

  const layerGeo = makeRoundedBox(innerW * 0.96, 0.006 * S, innerD * 0.94, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const layer = makeMesh(`napkin_sheet_layer_${i + 1}`, layerGeo, matNapkin);
    layer.position.set((rand() - 0.5) * 0.005 * S, cavityFloorY + stackH + (i + 0.5) * 0.0065 * S, (rand() - 0.5) * 0.005 * S);
    layer.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(layer);
  }
  layerGeo.dispose();

  const pullW = L.slotW * 0.72;
  const pullH = 0.062 * S;
  const pullGeo = makeSubdividedSheet(pullW, pullH, 0.0025 * S, {
    segX: 10, segY: 8, topWidthRatio: 1.08, bottomWidthRatio: 0.90,
    curveZ: 0.014 * S, slopeZ: 0.006 * S, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
  });
  const pullWave = markNamedPart(makeMesh('napkin_pull_wave', pullGeo, matNapkin));
  pullWave.position.set(0, cavityFloorY + stackH + 0.014 * S, -0.002 * S);
  pullWave.rotation.set(0.08, 0.04, -0.05);
  animGroup.add(pullWave);
  pullGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hw = L.boxW * 0.51;
  const hd = L.boxD * 0.51;
  const lidOuterPts = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
  const slotPts = [];
  const slotSegs = 16;
  const rxSlot = L.slotW * 0.5;
  const rzSlot = L.slotD * 0.5;
  for (let i = 0; i < slotSegs; i++) {
    const a = (1 - i / slotSegs) * Math.PI * 2;
    slotPts.push([Math.cos(a) * rxSlot, Math.sin(a) * rzSlot]);
  }
  const lidGeo = makeBeveledExtrude(lidOuterPts, L.lidH, 0.0045 * S, {
    axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2, holes: [slotPts]
  });
  const lidMesh = markNamedPart(makeMesh('napkin_lid_body', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bezelPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    bezelPts.push([
      Math.cos(a) * (rxSlot + 0.004 * S),
      L.lidH + 0.002 * S,
      L.boxD * 0.5 + Math.sin(a) * (rzSlot + 0.004 * S)
    ]);
  }
  const bezelGeo = makeTaperedTube(bezelPts, 0.0052 * S, 24, 8, { closed: true, profile: 'round' });
  const bezelMesh = markNamedPart(makeMesh('napkin_lid_slot_bezel', bezelGeo, matTrim));
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  const lidTab = makeMesh('napkin_lid_front_tab', lidTabGeo, matTrim);
  lidTab.position.set(0, L.lidH * 0.42, L.boxD + 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.004 * S, 0.018 * S, 0.002 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const inlay = makeMesh(`napkin_lid_inlay_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, inlayGeo, matTrim);
      inlay.position.set(sx * (L.boxW * 0.42), L.lidH + 0.0015 * S, L.boxD * 0.5 + sz * (L.boxD * 0.36));
      lidOffset.add(inlay);
    }
  }
  inlayGeo.dispose();

  if (L.hasSideCaddy) {
    const caddyX = L.boxW * 0.5 + L.caddyW * 0.5 - 0.004 * S;
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.009 * S, L.caddyH * 0.78, 0.004 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('napkin_side_caddy', caddyGeo, matBody));
    caddyMesh.position.set(caddyX, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.008 * S, 0.012 * S, L.caddyD + 0.008 * S, 0.003 * S, 1, 2.5));
    const caddyBand = makeMesh('napkin_caddy_trim_band', caddyBandGeo, matTrim);
    caddyBand.position.set(caddyX, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(caddyBand);
    caddyBandGeo.dispose();

    const packetGeo = makeRoundedBox(0.009 * S, 0.072 * S, 0.048 * S, 0.0025 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
      const pMat = i % 2 === 0 ? matPacketA : matPacketB;
      const pkt = makeMesh(`napkin_sugar_packet_${i + 1}`, packetGeo, pMat);
      pkt.position.set(caddyX + (i - 1) * 0.012 * S, L.footH + L.caddyH * 0.62, -L.caddyD * 0.18 + (i - 1) * 0.004 * S);
      pkt.rotation.set(-0.08 + i * 0.04, 0.05 * (i - 1), -0.06 + i * 0.05);
      animGroup.add(pkt);
    }
    packetGeo.dispose();

    const stirGeo = makeRoundedBox(0.005 * S, 0.118 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const stir = makeMesh(`napkin_coffee_stirrer_${i + 1}`, stirGeo, matStirrer);
      stir.position.set(caddyX + (i - 1.5) * 0.008 * S, L.footH + L.caddyH * 0.72, L.caddyD * 0.20 + (rand() - 0.5) * 0.008 * S);
      stir.rotation.set(0.10 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.25, -0.08 + i * 0.05);
      animGroup.add(stir);
    }
    stirGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.boxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_napkin_box_main',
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