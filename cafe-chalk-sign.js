// Asset: cafe_chalk_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Double-sided sidewalk A-frame cafe chalkboard sign with hinged brass hardware, chalk tray, optional bistro string lights, and lower herb-planter shelf.

export const meta = {
  id: 'cafe_chalk_sign',
  name: 'Cafe Chalk Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['cafe', 'chalkboard', 'sign', 'sidewalk', 'coffee', 'bistro', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the A-frame arch for festive toppers or small café lanterns',
    slot_1: 'Front wooden chalk tray for extra chalk sticks, menu cards, or small tokens',
    slot_2: 'Lower slatted cross-shelf center for potted herbs, coffee sacks, or baskets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_oak',
      options: ['espresso_oak', 'parisian_cream', 'bistro_forest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    hasStringLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlanterShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Espresso Oak Bistro Sign',
      values: { colorway: 'espresso_oak', accentColor: '', signHeight: 1.15, hasStringLights: true, hasPlanterShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk A-Frame',
      values: { colorway: 'parisian_cream', accentColor: '', signHeight: 0.90, hasStringLights: false, hasPlanterShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bistro Feature Board',
      values: { colorway: 'bistro_forest', accentColor: '', signHeight: 1.40, hasStringLights: true, hasPlanterShelf: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Fairy-Lit Cafe Sign',
      values: { colorway: 'espresso_oak', accentColor: '#FF9E2C', signHeight: 1.20, hasStringLights: true, hasPlanterShelf: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Parisian Herb-Shelf Board',
      values: { colorway: 'parisian_cream', accentColor: '#FF3B6B', signHeight: 1.10, hasStringLights: false, hasPlanterShelf: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_bistro_table',
    'vintage_espresso_cart',
    'hanging_cafe_lantern',
    'potted_coffee_shrub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeGroundFoliageClump, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_oak', 'parisian_cream', 'bistro_forest'], 'espresso_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 0.90, 1.40, 1.15);
  const hasStringLights = options.hasStringLights !== undefined ? Boolean(options.hasStringLights) : true;
  const hasPlanterShelf = options.hasPlanterShelf !== undefined ? Boolean(options.hasPlanterShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasStringLights, hasPlanterShelf, nightMode, scale: scaleVal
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
    espresso_oak:   { wood: '#7C4F2C', woodDark: '#54341C', slate: '#252A30', brass: '#D4A24C', iron: '#353B44', ceramic: '#F2E7D5', terracotta: '#B85D3B', glow: '#FF9E2C' },
    parisian_cream: { wood: '#E5D8C5', woodDark: '#BFA98E', slate: '#283038', brass: '#C99742', iron: '#3E4652', ceramic: '#FFF6E5', terracotta: '#C66B49', glow: '#FFB84D' },
    bistro_forest:  { wood: '#2F5C45', woodDark: '#204231', slate: '#22272D', brass: '#DFAF52', iron: '#2C323B', ceramic: '#F6EEDF', terracotta: '#B55B3C', glow: '#FFAD3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.5, 2.35);
  const totalH = signHeight * S;
  const archH = 0.085 * S;
  const apexY = totalH - archH;
  const theta = 0.215;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);
  const footH = 0.028 * S;
  const legLen = (apexY - footH * 0.5) / cosT;
  const boardW = clamp(signHeight * 0.58, 0.56, 0.76, 0.66) * S;
  const stileW = 0.056 * S;
  const frameD = 0.042 * S;
  const topRailH = 0.068 * S;
  const botRailH = 0.064 * S;
  const legClearLen = 0.14 * S;
  const panelTopOff = topRailH;
  const panelBotOff = legLen - legClearLen - botRailH;
  const panelH = Math.max(0.36 * S, panelBotOff - panelTopOff);
  const panelW = boardW - stileW * 2 + 0.012 * S;
  const panelD = 0.020 * S;
  const footSpreadZ = legLen * sinT;
  const shelfY = 0.25 * S;
  const shelfSpanZ = 2 * ((apexY - shelfY) * Math.tan(theta));
  const shelfThick = 0.020 * S;
  const shelfTopY = shelfY + shelfThick * 0.5;
  const trayDistAlong = panelBotOff + botRailH * 0.45;
  const trayY = apexY - trayDistAlong * cosT;
  const trayZ = trayDistAlong * sinT + frameD * 0.55;

  const L = strictLayout({
    S, smooth, totalH, archH, apexY, theta, cosT, sinT, footH, legLen,
    boardW, stileW, frameD, topRailH, botRailH, legClearLen,
    panelTopOff, panelBotOff, panelH, panelW, panelD,
    footSpreadZ, shelfY, shelfSpanZ, shelfThick, shelfTopY,
    trayDistAlong, trayY, trayZ
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matSlate = makeMat('mat_sign_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#2A2E34', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTerracotta = makeMat('mat_sign_terracotta', 'primary_surface', {
    color: pal.terracotta, roughness: 0.78, metalness: 0.02, microKind: 'stone'
  });
  const matSoil = makeMat('mat_sign_soil', 'stone_mineral', {
    color: '#3B2B20', roughness: 0.92, metalness: 0.0
  });
  const matFoliage = makeMat('mat_sign_foliage', 'cloth_accent', {
    color: '#468C48', roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_sign_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.32, metalness: 0.04
  });
  const matChalkWhite = makeMat('mat_sign_chalk_w', 'secondary_trim', {
    color: '#F7F3EA', roughness: 0.90, metalness: 0.0
  });
  const matChalkRose = makeMat('mat_sign_chalk_r', 'cloth_accent', {
    color: '#E88C9A', roughness: 0.88, metalness: 0.0
  });
  const matChalkGold = makeMat('mat_sign_chalk_g', 'cloth_accent', {
    color: '#F2C96B', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_slate) matByName.mat_sign_slate.color.set(p.slate);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_ceramic) matByName.mat_sign_ceramic.color.set(p.ceramic);
    if (matByName.mat_sign_terracotta) matByName.mat_sign_terracotta.color.set(p.terracotta);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.65);
    }
  });

  const matFrontChalk = makeCanvasDecal('mat_chalk_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(255, 250, 240, 0.04)';
    for (let i = 0; i < 18; i++) {
      ctx2d.beginPath();
      ctx2d.arc(40 + ((i * 73) % (w - 80)), 50 + ((i * 97) % (h - 100)), 22 + (i % 5) * 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.strokeStyle = '#F5ECD7';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = '#E8C678';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.fillStyle = '#E8C678';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.fillText('CAFE BISTRO', w * 0.5, 108, w - 100);

    ctx2d.strokeStyle = '#F5ECD7';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 38, 168);
    ctx2d.lineTo(w * 0.5 + 38, 168);
    ctx2d.lineTo(w * 0.5 + 28, 220);
    ctx2d.lineTo(w * 0.5 - 28, 220);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 38, 192, 14, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 48, 228);
    ctx2d.lineTo(w * 0.5 + 48, 228);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2B880';
    ctx2d.lineWidth = 3;
    for (const sx of [-16, 0, 16]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + sx, 158);
      ctx2d.quadraticCurveTo(w * 0.5 + sx - 7, 144, w * 0.5 + sx + 4, 130);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('TODAY\'S MENU', w * 0.5, 290, w - 100);

    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 30px monospace';
    const items = [
      ['ESPRESSO', '$3.50'],
      ['OAT LATTE', '$5.00'],
      ['COLD BREW', '$4.50'],
      ['CROISSANT', '$4.00']
    ];
    items.forEach(([label, price], idx) => {
      const yPos = 355 + idx * 54;
      ctx2d.fillStyle = '#F5ECD7';
      ctx2d.fillText(label, 62, yPos, w * 0.54);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.fillText(price, w - 62, yPos, w * 0.28);
      ctx2d.textAlign = 'left';
    });

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#E88C9A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('FRESH ROASTED DAILY', w * 0.5, h - 56, w - 100);
  }, { width: 512, height: 640, roughness: 0.86, metalness: 0.02, transparent: false });

  const matBackChalk = makeCanvasDecal('mat_chalk_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#F5ECD7';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = '#88C999';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('GOOD VIBES', w * 0.5, 130, w - 100);
    ctx2d.fillStyle = '#F5ECD7';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('& HOT BREWS', w * 0.5, 188, w - 100);

    ctx2d.strokeStyle = '#E8C678';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 286, 36, 52, 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 14, 240);
    ctx2d.quadraticCurveTo(w * 0.5 + 8, 286, w * 0.5 + 14, 332);
    ctx2d.stroke();

    ctx2d.fillStyle = '#88C999';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STEP INSIDE ->', w * 0.5, 420, w - 100);

    ctx2d.fillStyle = '#F5ECD7';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('FREE WI-FI  |  PATIO', w * 0.5, 488, w - 100);
    ctx2d.fillStyle = '#E88C9A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('OPEN 7 AM - 9 PM', w * 0.5, h - 62, w - 100);
  }, { width: 512, height: 640, roughness: 0.86, metalness: 0.02, transparent: false });

  const stileGeo = makeRoundedBox(L.stileW, L.legLen, L.frameD, 0.008 * S, 2, L.smooth);
  const topRailGeo = makeRoundedBox(L.boardW - L.stileW * 1.6, L.topRailH, L.frameD - 0.006 * S, 0.007 * S, 2, L.smooth);
  const botRailGeo = makeRoundedBox(L.boardW - L.stileW * 1.6, L.botRailH, L.frameD - 0.006 * S, 0.007 * S, 2, L.smooth);
  const slateGeo = makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.004 * S, 1, 2.5);
  const trimBarVGeo = makeRoundedBox(0.014 * S, L.panelH - 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const trimBarHGeo = makeRoundedBox(L.panelW - 0.024 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, L.frameD + 0.010 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  const wings = [
    { key: 'front', yaw: 0, decalMat: matFrontChalk, isFront: true },
    { key: 'back', yaw: Math.PI, decalMat: matBackChalk, isFront: false }
  ];

  const wingGroups = {};
  for (const wCfg of wings) {
    const wg = makeGroup(`sign_wing_${wCfg.key}`);
    wg.position.set(0, L.apexY, 0);
    wg.rotation.order = 'YXZ';
    wg.rotation.set(-L.theta, wCfg.yaw, 0);
    animGroup.add(wg);
    wingGroups[wCfg.key] = wg;

    for (const sx of [-1, 1]) {
      const stile = markNamedPart(makeMesh(`sign_stile_${wCfg.key}_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood));
      stile.position.set(sx * (L.boardW * 0.5 - L.stileW * 0.5), -L.legLen * 0.5, 0);
      wg.add(stile);

      const brk = makeMesh(`sign_corner_brk_${wCfg.key}_${sx > 0 ? 'l' : 'r'}`, cornerBracketGeo, matBrass);
      brk.position.set(sx * (L.boardW * 0.5 - L.stileW * 0.45), -L.panelBotOff - L.botRailH * 0.45, 0);
      wg.add(brk);

      const riv = makeMesh(`sign_corner_riv_${wCfg.key}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      riv.position.set(sx * (L.boardW * 0.5 - L.stileW * 0.45), -L.panelBotOff - L.botRailH * 0.45, L.frameD * 0.5 + 0.007 * S);
      wg.add(riv);
    }

    const topRail = markNamedPart(makeMesh(`sign_top_rail_${wCfg.key}`, topRailGeo, matWood));
    topRail.position.set(0, -L.topRailH * 0.5, 0);
    wg.add(topRail);

    const botRail = markNamedPart(makeMesh(`sign_bot_rail_${wCfg.key}`, botRailGeo, matWood));
    botRail.position.set(0, -(L.panelBotOff + L.botRailH * 0.5), 0);
    wg.add(botRail);

    const panelCenterY = -(L.panelTopOff + L.panelH * 0.5);
    const slate = markNamedPart(makeMesh(`sign_slate_${wCfg.key}`, slateGeo, matSlate));
    slate.position.set(0, panelCenterY, 0);
    wg.add(slate);

    for (const sx of [-1, 1]) {
      const tv = makeMesh(`sign_trim_v_${wCfg.key}_${sx > 0 ? 'l' : 'r'}`, trimBarVGeo, matWoodDark);
      tv.position.set(sx * (L.panelW * 0.5 - 0.010 * S), panelCenterY, L.panelD * 0.5 + 0.003 * S);
      wg.add(tv);
    }
    for (const sy of [-1, 1]) {
      const th = makeMesh(`sign_trim_h_${wCfg.key}_${sy > 0 ? 't' : 'b'}`, trimBarHGeo, matWoodDark);
      th.position.set(0, panelCenterY + sy * (L.panelH * 0.5 - 0.009 * S), L.panelD * 0.5 + 0.003 * S);
      wg.add(th);
    }

    mountSurfaceDecal(`sign_chalk_art_${wCfg.key}`, slate, wCfg.decalMat, [L.panelW * 0.90, L.panelH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: wg
    });

    if (wCfg.isFront) {
      const archHalfW = L.boardW * 0.44;
      const archPts = [
        [-archHalfW, -0.008 * S],
        [archHalfW, -0.008 * S],
        [archHalfW * 0.92, L.archH * 0.42],
        [archHalfW * 0.62, L.archH * 0.78],
        [archHalfW * 0.25, L.archH * 0.98],
        [-archHalfW * 0.25, L.archH * 0.98],
        [-archHalfW * 0.62, L.archH * 0.78],
        [-archHalfW * 0.92, L.archH * 0.42]
      ];
      const crestGeo = makeBeveledExtrude(archPts, L.frameD * 0.82, 0.007 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
      });
      const crest = markNamedPart(makeMesh('sign_header_crest', crestGeo, matWood));
      crest.position.set(0, 0.002 * S, 0);
      wg.add(crest);
      crestGeo.dispose();

      const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.34, 0.036 * S, 0.014 * S, 0.006 * S, 1, 2.8));
      const badge = makeMesh('sign_crest_badge', badgeGeo, matBrass);
      badge.position.set(0, L.archH * 0.46, L.frameD * 0.42);
      wg.add(badge);
      badgeGeo.dispose();

      const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.8));
      const clipMesh = makeMesh('sign_menu_clip', clipGeo, matBrass);
      clipMesh.position.set(L.boardW * 0.33, -L.topRailH * 0.55, L.frameD * 0.5 + 0.004 * S);
      clipMesh.rotation.z = -0.12;
      wg.add(clipMesh);
      clipGeo.dispose();
    }
  }

  stileGeo.dispose(); topRailGeo.dispose(); botRailGeo.dispose();
  slateGeo.dispose(); trimBarVGeo.dispose(); trimBarHGeo.dispose();
  cornerBracketGeo.dispose();

  const footCapGeo = makeRoundedBox(L.stileW + 0.014 * S, L.footH, L.frameD + 0.022 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = markNamedPart(makeMesh(`sign_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matRubber));
      foot.position.set(sx * (L.boardW * 0.5 - L.stileW * 0.5), L.footH * 0.5, sz * L.footSpreadZ);
      animGroup.add(foot);
    }
  }
  footCapGeo.dispose();

  const rHinge = 0.013 * S;
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [rHinge * 1.15, -0.032 * S], [rHinge * 1.15, -0.025 * S],
    [rHinge, -0.024 * S], [rHinge, 0.024 * S],
    [rHinge * 1.15, 0.025 * S], [rHinge * 1.15, 0.032 * S], [0, 0.032 * S]
  ], 12));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hx = sx * (L.boardW * 0.30);
    const barrel = markNamedPart(makeMesh(`sign_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.apexY + 0.002 * S, 0);
    animGroup.add(barrel);

    for (const sz of [-1, 1]) {
      const strap = makeMesh(`sign_hinge_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hingeStrapGeo, matBrass);
      strap.position.set(hx, L.apexY - 0.018 * S, sz * (L.frameD * 0.5 + 0.005 * S));
      strap.rotation.x = sz > 0 ? -L.theta : L.theta;
      animGroup.add(strap);
    }
  }
  hingeBarrelGeo.dispose(); hingeStrapGeo.dispose();

  const stayY = L.apexY * 0.44;
  const stayHalfZ = (L.apexY - stayY) * Math.tan(L.theta);
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 10);
  for (const sx of [-1, 1]) {
    const stayX = sx * (L.boardW * 0.5 + 0.003 * S);
    const pFront = [stayX, stayY, stayHalfZ];
    const pMid = [stayX + sx * 0.006 * S, stayY + 0.014 * S, 0];
    const pBack = [stayX, stayY, -stayHalfZ];
    makeStrutBetween(`sign_stay_f_${sx > 0 ? 'l' : 'r'}`, pFront, pMid, 0.0065 * S, matBrass, { embed: 0.014 * S, parent: animGroup });
    makeStrutBetween(`sign_stay_b_${sx > 0 ? 'l' : 'r'}`, pBack, pMid, 0.0065 * S, matBrass, { embed: 0.014 * S, parent: animGroup });

    const kn = makeMesh(`sign_stay_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const trayGroup = makeGroup('sign_chalk_tray_group');
  trayGroup.position.set(0, L.trayY, L.trayZ);
  animGroup.add(trayGroup);

  const trayW = L.boardW * 0.72;
  const trayD = 0.068 * S;
  const trayBaseGeo = makeRoundedBox(trayW, 0.016 * S, trayD, 0.004 * S, 1, 2.4);
  const trayBase = markNamedPart(makeMesh('sign_chalk_tray', trayBaseGeo, matWoodDark));
  trayBase.position.set(0, 0, trayD * 0.25);
  trayGroup.add(trayBase);
  trayBaseGeo.dispose();

  const trayLipGeo = makeRoundedBox(trayW, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const trayLip = makeMesh('sign_chalk_tray_lip', trayLipGeo, matWood);
  trayLip.position.set(0, 0.011 * S, trayD * 0.72);
  trayGroup.add(trayLip);
  trayLipGeo.dispose();

  const rChalk = 0.0065 * S;
  const chalkGeo = makeLatheProfile([
    [0, -0.032 * S], [rChalk, -0.032 * S], [rChalk, 0.030 * S], [rChalk * 0.85, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const chalkSpecs = [
    { id: 'w', x: -trayW * 0.26, z: trayD * 0.26, yaw: 0.14, mat: matChalkWhite },
    { id: 'g', x: -trayW * 0.11, z: trayD * 0.30, yaw: -0.09, mat: matChalkGold },
    { id: 'r', x: 0.02 * S, z: trayD * 0.24, yaw: 0.22, mat: matChalkRose }
  ];
  for (const ch of chalkSpecs) {
    const stick = makeMesh(`sign_chalk_${ch.id}`, chalkGeo, ch.mat);
    stick.rotation.set(0, ch.yaw, Math.PI * 0.5);
    stick.position.set(ch.x, 0.008 * S + rChalk, ch.z);
    trayGroup.add(stick);
  }
  chalkGeo.dispose();

  const eraserWoodGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.4);
  const eraserFeltGeo = makeRoundedBox(0.084 * S, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.2);
  const eraserGroup = makeGroup('sign_chalk_eraser');
  eraserGroup.position.set(trayW * 0.24, 0.008 * S, trayD * 0.26);
  eraserGroup.rotation.y = -0.10;
  trayGroup.add(eraserGroup);

  const eraserFelt = makeMesh('sign_eraser_felt', eraserFeltGeo, matRubber);
  eraserFelt.position.set(0, 0.007 * S, 0);
  eraserGroup.add(eraserFelt);
  const eraserWood = makeMesh('sign_eraser_handle', eraserWoodGeo, matWood);
  eraserWood.position.set(0, 0.022 * S, 0);
  eraserGroup.add(eraserWood);
  eraserWoodGeo.dispose(); eraserFeltGeo.dispose();

  if (hasPlanterShelf) {
    const shelfW = L.boardW - L.stileW * 1.4;
    const slatCount = 3;
    const slatD = Math.min(0.072 * S, (L.shelfSpanZ - 0.04 * S) / slatCount);
    const slatGeo = makeRoundedBox(shelfW, L.shelfThick, slatD, 0.004 * S, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
      const zOff = (i - (slatCount - 1) * 0.5) * (slatD + 0.016 * S);
      const slat = markNamedPart(makeMesh(`sign_shelf_slat_${i + 1}`, slatGeo, matWood));
      slat.position.set(0, L.shelfY, zOff);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const bearerGeo = makeRoundedBox(0.026 * S, 0.022 * S, L.shelfSpanZ + 0.024 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const bearer = makeMesh(`sign_shelf_bearer_${sx > 0 ? 'l' : 'r'}`, bearerGeo, matWoodDark);
      bearer.position.set(sx * (shelfW * 0.42), L.shelfY - L.shelfThick * 0.78, 0);
      animGroup.add(bearer);
    }
    bearerGeo.dispose();

    const rPot = 0.072 * S;
    const potH = 0.125 * S;
    const potGeo = makeLatheProfile([
      [0, 0], [rPot * 0.68, 0], [rPot * 0.76, potH * 0.15],
      [rPot * 0.94, potH * 0.80], [rPot * 1.04, potH * 0.84],
      [rPot * 1.04, potH], [rPot * 0.88, potH], [rPot * 0.84, potH * 0.86], [0, potH * 0.86]
    ], 14);
    const potGroup = makeGroup('sign_herb_planter');
    potGroup.position.set(-shelfW * 0.22, L.shelfTopY - 0.002 * S, 0.008 * S);
    potGroup.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(potGroup);

    const potMesh = markNamedPart(makeMesh('sign_terracotta_pot', potGeo, matTerracotta));
    potGroup.add(potMesh);
    potGeo.dispose();

    const soilGeo = makeSmoothBlob(rPot * 0.84, { wSeg: 10, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11 });
    const soilMesh = makeMesh('sign_pot_soil', soilGeo, matSoil);
    soilMesh.position.set(0, potH * 0.88, 0);
    potGroup.add(soilMesh);
    soilGeo.dispose();

    const herbClump = markNamedPart(makeGroundFoliageClump('sign_herb_foliage', matFoliage, {
      blades: 9, width: rPot * 1.65, height: 0.135 * S, tiltDeg: 28
    }));
    herbClump.position.set(0, potH * 0.86, 0);
    potGroup.add(herbClump);

    const rMug = 0.044 * S;
    const mugH = 0.088 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug * 0.88, 0], [rMug, mugH * 0.12],
      [rMug * 1.02, mugH * 0.94], [rMug * 0.96, mugH],
      [rMug * 0.82, mugH], [rMug * 0.78, mugH * 0.20], [0, mugH * 0.20]
    ], 12);
    const mugGroup = makeGroup('sign_coffee_canister');
    mugGroup.position.set(shelfW * 0.24, L.shelfTopY - 0.002 * S, -0.006 * S);
    mugGroup.rotation.y = 0.35;
    animGroup.add(mugGroup);

    const mugMesh = markNamedPart(makeMesh('sign_ceramic_mug', mugGeo, matCeramic));
    mugGroup.add(mugMesh);
    mugGeo.dispose();

    const handleGeo = makeTaperedTube([
      [rMug * 0.86, mugH * 0.76, 0],
      [rMug * 1.48, mugH * 0.72, 0],
      [rMug * 1.48, mugH * 0.28, 0],
      [rMug * 0.86, mugH * 0.24, 0]
    ], 0.008 * S, 10, 8);
    const mugHandle = makeMesh('sign_mug_handle', handleGeo, matCeramic);
    mugGroup.add(mugHandle);
    handleGeo.dispose();
  }

  if (hasStringLights) {
    const frontWing = wingGroups.front;
    const lightGroup = makeGroup('sign_string_lights');
    frontWing.add(lightGroup);

    const hookSpanX = L.boardW * 0.44;
    const hookY = 0.018 * S;
    const hookZ = L.frameD * 0.5 + 0.022 * S;
    for (const sx of [-1, 1]) {
      const hookGeo = makeTaperedTube([
        [sx * (hookSpanX - 0.012 * S), -0.010 * S, L.frameD * 0.25],
        [sx * hookSpanX, hookY + 0.022 * S, L.frameD * 0.52],
        [sx * hookSpanX, hookY, hookZ]
      ], 0.0055 * S, 8, 8);
      const hook = makeMesh(`sign_light_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matBrass);
      lightGroup.add(hook);
      hookGeo.dispose();
    }

    const cordPts = [];
    const cordSegs = 12;
    for (let i = 0; i <= cordSegs; i++) {
      const u = i / cordSegs;
      const x = -hookSpanX + u * hookSpanX * 2;
      const sag = Math.sin(u * Math.PI) * 0.062 * S;
      cordPts.push([x, hookY - sag, hookZ]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 18, 6);
    const cordMesh = markNamedPart(makeMesh('sign_light_cord', cordGeo, matIron));
    lightGroup.add(cordMesh);
    cordGeo.dispose();

    const rBulb = 0.018 * S;
    const bulbSocketGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.018 * S, 8);
    const bulbGlassGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const bulbCoreGeo = new THREE.SphereGeometry(rBulb * 0.52, 8, 6);

    const bulbCount = 5;
    for (let i = 0; i < bulbCount; i++) {
      const u = (i + 0.5) / bulbCount;
      const bx = -hookSpanX + u * hookSpanX * 2;
      const by = hookY - Math.sin(u * Math.PI) * 0.062 * S;

      const sock = makeMesh(`sign_bulb_sock_${i + 1}`, bulbSocketGeo, matBrass);
      sock.position.set(bx, by - 0.009 * S, hookZ);
      lightGroup.add(sock);

      const core = makeMesh(`sign_bulb_core_${i + 1}`, bulbCoreGeo, matGlow, false);
      core.position.set(bx, by - 0.026 * S, hookZ);
      lightGroup.add(core);

      const glass = makeMesh(`sign_bulb_glass_${i + 1}`, bulbGlassGeo, matGlass, false);
      glass.position.set(bx, by - 0.026 * S, hookZ);
      lightGroup.add(glass);
    }
    bulbSocketGeo.dispose(); bulbGlassGeo.dispose(); bulbCoreGeo.dispose();

    const sconceArmGeo = makeTaperedTube([
      [0, L.archH * 0.72, 0.004 * S],
      [0, L.archH + 0.048 * S, 0.055 * S],
      [0, L.archH + 0.016 * S, 0.115 * S]
    ], 0.007 * S, 10, 8);
    const sconceArm = makeMesh('sign_sconce_arm', sconceArmGeo, matBrass);
    lightGroup.add(sconceArm);
    sconceArmGeo.dispose();

    const rHood = 0.046 * S;
    const hoodGeo = makeLatheProfile([
      [0, 0.036 * S], [rHood * 0.34, 0.034 * S], [rHood * 0.78, 0.018 * S],
      [rHood, 0], [rHood * 0.90, 0], [rHood * 0.65, 0.014 * S], [0, 0.020 * S]
    ], 12);
    const hood = markNamedPart(makeMesh('sign_sconce_hood', hoodGeo, matIron));
    hood.position.set(0, L.archH - 0.008 * S, 0.115 * S);
    hood.rotation.x = 0.22;
    lightGroup.add(hood);
    hoodGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(rHood * 0.42, 10, 6);
    const lens = makeMesh('sign_sconce_lens', lensGeo, matGlow, false);
    lens.position.set(0, L.archH - 0.006 * S, 0.114 * S);
    lightGroup.add(lens);
    lensGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.apexY + L.archH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.trayY + 0.014 * S, L.trayZ + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.shelfTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cafe_sign_body',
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