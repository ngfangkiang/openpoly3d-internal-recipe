// Asset: metal_lunchbox | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'metal_lunchbox',
  name: 'Metal Lunchbox',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'lunchbox', 'metal', 'retro', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower tray cavity for food pickups, flasks, or small survival supplies',
    top_stack: 'Top of closed lunchbox lid above handle clearance for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_red',
      options: ['vintage_red', 'mint_enamel', 'brushed_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasLunchContents: {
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
      label: 'Vintage Red Lunchbox',
      values: { colorway: 'vintage_red', accentColor: '', boxWidth: 0.46, hasLunchContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tin',
      values: { colorway: 'brushed_steel', accentColor: '', boxWidth: 0.36, hasLunchContents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Camp Picnic Lunchbox',
      values: { colorway: 'mint_enamel', accentColor: '', boxWidth: 0.58, hasLunchContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Lunchbox',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', boxWidth: 0.48, hasLunchContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Mint Tin',
      values: { colorway: 'mint_enamel', accentColor: '#00E5FF', boxWidth: 0.54, hasLunchContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'insulated_camp_thermos',
    'enamel_camp_mug',
    'picnic_blanket_roll',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_red', 'mint_enamel', 'brushed_steel'], 'vintage_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.58, 0.46);
  const hasLunchContents = options.hasLunchContents !== undefined ? Boolean(options.hasLunchContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLunchContents, openAmount, nightMode, scale: scaleVal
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
    vintage_red: {
      body: '#C93B4B', trim: '#D8E0E8', grip: '#3A414A', liner: '#FFF6E5',
      thermos: '#2F6FD6', apple: '#D9433B', badge: '#FF9E2C'
    },
    mint_enamel: {
      body: '#4FA88E', trim: '#D4A24C', grip: '#4A3B31', liner: '#FFF6E5',
      thermos: '#C93B4B', apple: '#6AB04C', badge: '#FF9E2C'
    },
    brushed_steel: {
      body: '#9DA8B4', trim: '#D4A24C', grip: '#2E333B', liner: '#D7DCE2',
      thermos: '#3B8C5A', apple: '#D9433B', badge: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_red;
  const badgeHex = resolveHex(accentColor, pal.badge);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const baseH = 0.175 * S;
  const boxD = 0.275 * S;
  const footH = 0.018 * S;
  const wallT = 0.024 * S;
  const recessD = baseH * 0.78;
  const cavityFloorY = footH + baseH - recessD;
  const lidH = 0.052 * S;
  const archH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const handleSpan = Math.min(boxW * 0.44, 0.21 * S);
  const handleH = 0.072 * S;
  const L = strictLayout({
    S, boxW, baseH, boxD, footH, wallT, recessD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, handleSpan, handleH
  });

  const matBody = makeMat('mat_lunchbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.74,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lunchbox_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matGrip = makeMat('mat_lunchbox_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.80, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_lunchbox_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matThermos = makeMat('mat_lunchbox_thermos', 'metal_hardware', {
    color: pal.thermos, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBread = makeMat('mat_lunchbox_bread', 'wood_natural', {
    color: '#D49A5A', roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'cork'
  });
  const matFilling = makeMat('mat_lunchbox_filling', 'organic_skin', {
    color: '#56A846', roughness: 0.58, metalness: 0.02
  });
  const matCheese = makeMat('mat_lunchbox_cheese', 'organic_skin', {
    color: '#F2B83B', roughness: 0.48, metalness: 0.02
  });
  const matApple = makeMat('mat_lunchbox_apple', 'organic_skin', {
    color: pal.apple, roughness: 0.16, metalness: 0.04
  });
  const matBadgeCore = makeMat('mat_lunchbox_badge_core', 'emissive_core', {
    color: badgeHex, roughness: 0.14, metalness: 0.12,
    emissive: badgeHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: badgeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: badgeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_red;
    const bHex = rHex(applied.accentColor, p.badge);
    if (matByName.mat_lunchbox_body) matByName.mat_lunchbox_body.color.set(p.body);
    if (matByName.mat_lunchbox_trim) matByName.mat_lunchbox_trim.color.set(p.trim);
    if (matByName.mat_lunchbox_grip) matByName.mat_lunchbox_grip.color.set(p.grip);
    if (matByName.mat_lunchbox_liner) matByName.mat_lunchbox_liner.color.set(p.liner);
    if (matByName.mat_lunchbox_thermos) matByName.mat_lunchbox_thermos.color.set(p.thermos);
    if (matByName.mat_lunchbox_apple) matByName.mat_lunchbox_apple.color.set(p.apple);
    if (matByName.mat_lunchbox_badge_core) {
      matByName.mat_lunchbox_badge_core.color.set(bHex);
      setDayEmissive(matByName.mat_lunchbox_badge_core, bHex, 0.14);
      setNightEmissive(matByName.mat_lunchbox_badge_core, bHex, 1.25);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lunchbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rimThick = 0.014 * S;
  const rimH = 0.016 * S;
  const rimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.014 * S, rimH, rimThick, 0.004 * S, 1, 2.5));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.boxD - 0.012 * S, 0.004 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const rimZ = makeMesh(`lunchbox_rim_${sz > 0 ? 'f' : 'b'}`, rimFrontGeo, matTrim);
    rimZ.position.set(0, L.lidHingeY - rimH * 0.42, sz * (L.boxD * 0.5 + 0.003 * S));
    animGroup.add(rimZ);
  }
  for (const sx of [-1, 1]) {
    const rimX = makeMesh(`lunchbox_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rimX.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.lidHingeY - rimH * 0.42, 0);
    animGroup.add(rimX);
  }
  rimFrontGeo.dispose();
  rimSideGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.footH, 0.048 * S, 0.007 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.72, 0.032 * S, 0.007 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lunchbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.boxW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const corner = makeMesh(`lunchbox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.44, sz * (L.boxD * 0.5 - 0.006 * S));
      animGroup.add(corner);

      const rivetTop = makeMesh(`lunchbox_rivet_t_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivetTop.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.72, sz * (L.boxD * 0.5 + 0.009 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`lunchbox_rivet_b_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivetBot.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.18, sz * (L.boxD * 0.5 + 0.009 * S));
      animGroup.add(rivetBot);
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.boxD * 0.56, 0.004 * S, 1, 2.4));
    const sideRib = makeMesh(`lunchbox_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.064 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.boxW * 0.28);
    const leaf = makeMesh(`lunchbox_hinge_leaf_${tag}`, hingeLeafGeo, matTrim);
    leaf.position.set(hx, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`lunchbox_hinge_pin_${tag}`, hingePinGeo, matGrip);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.007 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0.026 * S], [0.038 * S, 0.026 * S], [0.032 * S, -0.026 * S], [-0.032 * S, -0.026 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('lunchbox_catch_plate', catchGeo, matTrim));
  catchPlate.position.set(0, L.lidHingeY - 0.036 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  const latchBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const latchBtn = markNamedPart(makeMesh('lunchbox_latch_indicator', latchBtnGeo, matBadgeCore, false));
  latchBtn.position.set(0, L.lidHingeY - 0.038 * S, L.boxD * 0.5 + 0.016 * S);
  animGroup.add(latchBtn);
  latchBtnGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_lunchbox_front_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 26);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.roundRect(22, 22, w - 44, h - 44, 18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.44, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.76);
    ctx2d.lineTo(w * 0.22, h * 0.48);
    ctx2d.lineTo(w * 0.32, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP LUNCH', w * 0.62, h * 0.44, w * 0.56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1974', w * 0.62, h * 0.72, w * 0.48);
  }, { width: 512, height: 224, roughness: 0.32, metalness: 0.12 });

  mountSurfaceDecal('lunchbox_front_badge', baseMesh, matFrontBadge, [Math.min(L.boxW * 0.52, 0.23 * S), 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearTag = makeCanvasDecal('mat_lunchbox_rear_tag', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF2F5';
    ctx2d.beginPath();
    ctx2d.roundRect(8, 8, w - 16, h - 16, 16);
    ctx2d.fill();
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PROPERTY OF', w * 0.5, h * 0.36, w - 36);
    ctx2d.strokeStyle = '#7A828E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.70);
    ctx2d.lineTo(w - 32, h * 0.70);
    ctx2d.stroke();
  }, { width: 256, height: 112, roughness: 0.44, metalness: 0.10 });

  mountSurfaceDecal('lunchbox_rear_nametag', baseMesh, matRearTag, [0.14 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasLunchContents) {
    const innerW = L.boxW - L.wallT * 2.25;
    const innerD = L.boxD - L.wallT * 2.25;

    const linerGeo = makeRoundedBox(innerW, 0.010 * S, innerD, 0.004 * S, 1, 2.4);
    const liner = markNamedPart(makeMesh('lunchbox_tray_liner', linerGeo, matLiner));
    liner.position.set(0, L.cavityFloorY + 0.005 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    const rThermos = 0.036 * S;
    const thermosLen = Math.min(innerW * 0.86, 0.23 * S);
    const thermosPairs = [
      [0, -thermosLen * 0.5],
      [rThermos * 0.92, -thermosLen * 0.5],
      [rThermos, -thermosLen * 0.44],
      [rThermos, thermosLen * 0.24],
      [rThermos * 0.82, thermosLen * 0.32],
      [rThermos * 0.82, thermosLen * 0.48],
      [0, thermosLen * 0.5]
    ];
    const thermosGeo = makeLatheProfile(thermosPairs, 16);
    thermosGeo.rotateZ(-Math.PI * 0.5);
    const thermos = markNamedPart(makeMesh('lunchbox_thermos', thermosGeo, matThermos));
    thermos.position.set(-innerW * 0.02, L.cavityFloorY + 0.010 * S + rThermos, -innerD * 0.24);
    animGroup.add(thermos);
    thermosGeo.dispose();

    const cupPairs = [
      [0, 0],
      [rThermos * 0.96, 0],
      [rThermos * 1.02, 0.048 * S],
      [rThermos * 0.92, 0.056 * S],
      [0, 0.056 * S]
    ];
    const cupGeo = makeLatheProfile(cupPairs, 16);
    cupGeo.rotateZ(-Math.PI * 0.5);
    const thermosCup = makeMesh('lunchbox_thermos_cup', cupGeo, matTrim);
    thermosCup.position.set(-innerW * 0.02 + thermosLen * 0.24, L.cavityFloorY + 0.010 * S + rThermos, -innerD * 0.24);
    animGroup.add(thermosCup);
    cupGeo.dispose();

    const bandGeo = new THREE.CylinderGeometry(rThermos * 1.03, rThermos * 1.03, 0.024 * S, 16);
    bandGeo.rotateZ(-Math.PI * 0.5);
    const thermosBand = makeMesh('lunchbox_thermos_band', bandGeo, matGrip);
    thermosBand.position.set(-innerW * 0.14, L.cavityFloorY + 0.010 * S + rThermos, -innerD * 0.24);
    animGroup.add(thermosBand);
    bandGeo.dispose();

    const swW = Math.min(innerW * 0.38, 0.115 * S);
    const swD = Math.min(innerD * 0.42, 0.092 * S);
    const breadPts = [
      [-swW * 0.5, -swD * 0.48],
      [swW * 0.5, -swD * 0.48],
      [swW * 0.52, swD * 0.28],
      [swW * 0.34, swD * 0.50],
      [-swW * 0.34, swD * 0.50],
      [-swW * 0.52, swD * 0.28]
    ];
    const sliceGeo = makeBeveledExtrude(breadPts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const sandX = innerW * 0.21;
    const sandZ = innerD * 0.20;
    const sandY = L.cavityFloorY + 0.018 * S;

    const breadBot = markNamedPart(makeMesh('lunchbox_sandwich_bot', sliceGeo, matBread));
    breadBot.position.set(sandX, sandY, sandZ);
    breadBot.rotation.y = -0.12;
    animGroup.add(breadBot);

    const cheeseGeo = makeRoundedBox(swW * 0.96, 0.008 * S, swD * 0.92, 0.002 * S, 1, 2.4);
    const cheese = makeMesh('lunchbox_sandwich_cheese', cheeseGeo, matCheese);
    cheese.position.set(sandX, sandY + 0.013 * S, sandZ);
    cheese.rotation.y = 0.06;
    animGroup.add(cheese);
    cheeseGeo.dispose();

    const lettuceGeo = makeRoundedBox(swW * 1.02, 0.009 * S, swD * 0.96, 0.004 * S, 1, 2.2);
    const lettuce = makeMesh('lunchbox_sandwich_lettuce', lettuceGeo, matFilling);
    lettuce.position.set(sandX, sandY + 0.022 * S, sandZ);
    lettuce.rotation.y = -0.05;
    animGroup.add(lettuce);
    lettuceGeo.dispose();

    const breadTop = makeMesh('lunchbox_sandwich_top', sliceGeo, matBread);
    breadTop.position.set(sandX, sandY + 0.034 * S, sandZ);
    breadTop.rotation.y = -0.10;
    animGroup.add(breadTop);
    sliceGeo.dispose();

    const rApple = 0.036 * S;
    const applePairs = [
      [0, 0.004 * S],
      [rApple * 0.62, 0],
      [rApple * 0.98, rApple * 0.68],
      [rApple * 1.02, rApple * 1.24],
      [rApple * 0.74, rApple * 1.72],
      [rApple * 0.24, rApple * 1.78],
      [0, rApple * 1.62]
    ];
    const appleGeo = makeLatheProfile(applePairs, 14);
    const appleX = -innerW * 0.24;
    const appleZ = innerD * 0.20;
    const apple = markNamedPart(makeMesh('lunchbox_apple', appleGeo, matApple));
    apple.position.set(appleX, L.cavityFloorY + 0.010 * S, appleZ);
    animGroup.add(apple);
    appleGeo.dispose();

    const stemGeo = makeTaperedTube(
      [[0, rApple * 1.56, 0], [0.004 * S, rApple * 1.96, 0.002 * S], [0.010 * S, rApple * 2.18, 0.004 * S]],
      [0.0036 * S, 0.0032 * S, 0.0026 * S], 6, 6
    );
    const stem = makeMesh('lunchbox_apple_stem', stemGeo, matGrip);
    stem.position.set(appleX, L.cavityFloorY + 0.010 * S, appleZ);
    animGroup.add(stem);
    stemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.lidH, L.boxD, L.boxD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('lunchbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.032 * S, 0.032 * S, L.lidH + 0.008 * S, L.boxD + 0.014 * S, L.boxD * 0.96 + 0.014 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const band = makeMesh(`lunchbox_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const claspTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const claspTongue = markNamedPart(makeMesh('lunchbox_lid_clasp', claspTongueGeo, matTrim));
  claspTongue.position.set(0, 0.002 * S, L.boxD + 0.010 * S);
  lidOffset.add(claspTongue);
  claspTongueGeo.dispose();

  const claspLoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const claspLoop = makeMesh('lunchbox_clasp_loop', claspLoopGeo, matGrip);
  claspLoop.position.set(0, -0.020 * S, L.boxD + 0.016 * S);
  lidOffset.add(claspLoop);
  claspLoopGeo.dispose();

  const topCrownY = L.lidH + L.archH;
  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.034 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const mount = makeMesh(`lunchbox_handle_mount_${sx > 0 ? 'l' : 'r'}`, mountGeo, matTrim);
    mount.position.set(sx * (L.handleSpan * 0.5), topCrownY - 0.002 * S, L.boxD * 0.5);
    lidOffset.add(mount);
  }
  mountGeo.dispose();

  const bailPts = [
    [-L.handleSpan * 0.5, topCrownY + 0.004 * S, L.boxD * 0.5],
    [-L.handleSpan * 0.48, topCrownY + L.handleH * 0.84, L.boxD * 0.5],
    [-L.handleSpan * 0.30, topCrownY + L.handleH, L.boxD * 0.5],
    [L.handleSpan * 0.30, topCrownY + L.handleH, L.boxD * 0.5],
    [L.handleSpan * 0.48, topCrownY + L.handleH * 0.84, L.boxD * 0.5],
    [L.handleSpan * 0.5, topCrownY + 0.004 * S, L.boxD * 0.5]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 18, 8);
  const handleBail = markNamedPart(makeMesh('lunchbox_handle_bail', bailGeo, matTrim));
  lidOffset.add(handleBail);
  bailGeo.dispose();

  const gripLen = L.handleSpan * 0.62;
  const rGrip = 0.0155 * S;
  const gripPairs = [
    [0, -gripLen * 0.5],
    [rGrip * 0.78, -gripLen * 0.5],
    [rGrip * 0.96, -gripLen * 0.42],
    [rGrip * 1.06, -gripLen * 0.18],
    [rGrip * 0.98, 0],
    [rGrip * 1.06, gripLen * 0.18],
    [rGrip * 0.96, gripLen * 0.42],
    [rGrip * 0.78, gripLen * 0.5],
    [0, gripLen * 0.5]
  ];
  const gripGeo = makeLatheProfile(gripPairs, 14);
  gripGeo.rotateZ(-Math.PI * 0.5);
  const handleGrip = markNamedPart(makeMesh('lunchbox_handle_grip', gripGeo, matGrip));
  handleGrip.position.set(0, topCrownY + L.handleH, L.boxD * 0.5);
  lidOffset.add(handleGrip);
  gripGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topCrownY + L.handleH + rGrip, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lunchbox_body',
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