// Asset: cafe_chalk_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Double-sided cozy artisan A-frame cafe chalkboard sign with chalk tray, fairy lights, and lower herb planter bridge.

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
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'double_sided_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'chalkboard', 'sign', 'a_frame', 'street', 'bakery', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex crest of the A-frame sign for small mascots, birds, or status icons',
    slot_1: 'Lower bridge shelf between A-frame legs for potted herbs, lanterns, or cafe props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'mint_patisserie', 'espresso_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasFairyLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlanterTray: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Warm Walnut Cafe Sign',
      values: { colorway: 'warm_walnut', accentColor: '', signWidth: 0.68, hasFairyLights: true, hasPlanterTray: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Stand',
      values: { colorway: 'espresso_bistro', accentColor: '', signWidth: 0.56, hasFairyLights: false, hasPlanterTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Patisserie Sign',
      values: { colorway: 'mint_patisserie', accentColor: '', signWidth: 0.84, hasFairyLights: true, hasPlanterTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'espresso_bistro', accentColor: '#FF9E2C', signWidth: 0.72, hasFairyLights: true, hasPlanterTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Botanical Bakery Board',
      values: { colorway: 'mint_patisserie', accentColor: '#FF6B8B', signWidth: 0.80, hasFairyLights: false, hasPlanterTray: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sidewalk_bistro_table',
    'cafe_espresso_cup',
    'bakery_awning_sign',
    'potted_olive_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'mint_patisserie', 'espresso_bistro'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.56, 0.84, 0.68);
  const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
  const hasPlanterTray = options.hasPlanterTray !== undefined ? Boolean(options.hasPlanterTray) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasFairyLights, hasPlanterTray, nightMode, scale: scaleVal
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
    warm_walnut:     { wood: '#96633B', trim: '#EEDBC2', brass: '#D4A24C', iron: '#3A414A', slate: '#262C33', bulb: '#FFAD42', clay: '#C76D4B', leaf: '#4D8E54' },
    mint_patisserie: { wood: '#6FA69A', trim: '#FFF5E6', brass: '#DEB159', iron: '#4B5560', slate: '#2A323A', bulb: '#FFD166', clay: '#D9866A', leaf: '#5AA45E' },
    espresso_bistro: { wood: '#4F3424', trim: '#D8C2A6', brass: '#C89643', iron: '#2B3038', slate: '#1F242B', bulb: '#FF9E2C', clay: '#B65E42', leaf: '#3D7B47' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const W = signWidth * S;
  const leafLen = 1.08 * S;
  const halfAngle = 14.5 * Math.PI / 180;
  const cosA = Math.cos(halfAngle);
  const sinA = Math.sin(halfAngle);
  const footH = 0.042 * S;
  const apexY = footH + leafLen * cosA;
  const footZ = leafLen * sinA;
  const stileW = 0.056 * S;
  const stileD = 0.042 * S;
  const topRailH = 0.074 * S;
  const botRailH = 0.064 * S;
  const legClear = 0.14 * S;
  const boardW = W - stileW * 2 + 0.012 * S;
  const boardH = leafLen - legClear - topRailH - botRailH + 0.012 * S;
  const boardD = 0.018 * S;
  const boardCenterFromApex = topRailH + boardH * 0.5 - 0.006 * S;
  const stileX = W * 0.5 - stileW * 0.5;
  const stayDist = leafLen * 0.62;
  const stayY = apexY - stayDist * cosA;
  const stayZ = stayDist * sinA;
  const shelfDist = leafLen * 0.80;
  const shelfY = apexY - shelfDist * cosA;
  const shelfZ = shelfDist * sinA;
  const shelfThick = 0.026 * S;
  const crestH = 0.088 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, W, leafLen, halfAngle, cosA, sinA, footH, apexY, footZ,
    stileW, stileD, topRailH, botRailH, legClear, boardW, boardH, boardD,
    boardCenterFromApex, stileX, stayDist, stayY, stayZ,
    shelfDist, shelfY, shelfZ, shelfThick, crestH, smoothness
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.03, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSlate = makeMat('mat_sign_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBulb = makeMat('mat_sign_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matClay = makeMat('mat_sign_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_sign_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
  });
  const matChalkA = makeMat('mat_chalk_white', 'primary_surface', {
    color: '#F6F3EA', roughness: 0.90, metalness: 0.0
  });
  const matChalkB = makeMat('mat_chalk_pink', 'cloth_accent', {
    color: '#F4A6B8', roughness: 0.88, metalness: 0.0
  });
  const matChalkC = makeMat('mat_chalk_sky', 'cloth_accent', {
    color: '#9AD4E8', roughness: 0.88, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_slate) matByName.mat_sign_slate.color.set(p.slate);
    if (matByName.mat_sign_clay) matByName.mat_sign_clay.color.set(p.clay);
    if (matByName.mat_sign_leaf) matByName.mat_sign_leaf.color.set(p.leaf);
    if (matByName.mat_sign_bulb) {
      matByName.mat_sign_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_sign_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_sign_bulb, bHex, 1.55);
    }
  });

  const matFrontMenu = makeCanvasDecal('mat_front_menu_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(248, 243, 232, 0.86)';
    ctx.lineWidth = 6;
    ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.strokeStyle = 'rgba(244, 198, 122, 0.72)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(34, 34, w - 68, h - 68);

    ctx.fillStyle = '#FFF6E5';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText('CAFE BREW', w * 0.5, 86, w - 96);

    ctx.strokeStyle = '#F4C67A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(96, 120);
    ctx.lineTo(w - 96, 120);
    ctx.stroke();

    // Stylized chalk coffee cup doodle
    ctx.strokeStyle = '#FFF6E5';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(w * 0.5 - 42, 162, 84, 58, [6, 6, 26, 26]);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w * 0.5 + 44, 188, 16, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 56, 226);
    ctx.lineTo(w * 0.5 + 56, 226);
    ctx.stroke();
    for (const sx of [-18, 0, 18]) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + sx, 152);
      ctx.quadraticCurveTo(w * 0.5 + sx - 8, 140, w * 0.5 + sx + 4, 130);
      ctx.stroke();
    }

    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillStyle = '#F8D488';
    ctx.fillText('DAILY SPECIALS', w * 0.5, 272, w - 100);

    ctx.font = 'bold 25px sans-serif';
    ctx.fillStyle = '#F5F0E4';
    ctx.textAlign = 'left';
    ctx.fillText('OAT LATTE', 70, 326, 230);
    ctx.fillText('ICED MOCHA', 70, 372, 230);
    ctx.fillText('CROISSANT', 70, 418, 230);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F4C67A';
    ctx.fillText('$4.50', w - 70, 326, 110);
    ctx.fillText('$5.00', w - 70, 372, 110);
    ctx.fillText('$3.50', w - 70, 418, 110);

    ctx.textAlign = 'center';
    ctx.font = 'italic 21px Georgia, serif';
    ctx.fillStyle = '#C9E7D2';
    ctx.fillText('Freshly Roasted Every Morning', w * 0.5, 464, w - 100);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  const matRearMenu = makeCanvasDecal('mat_rear_menu_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(248, 243, 232, 0.80)';
    ctx.lineWidth = 5;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.fillStyle = '#FFF6E5';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText('OPEN', w * 0.5, 112, w - 96);

    ctx.font = 'bold 28px sans-serif';
    ctx.fillStyle = '#F4C67A';
    ctx.fillText('7:00 AM - 8:00 PM', w * 0.5, 174, w - 96);

    ctx.strokeStyle = 'rgba(244, 198, 122, 0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(100, 218);
    ctx.lineTo(w - 100, 218);
    ctx.stroke();

    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillStyle = '#E8F4EA';
    ctx.fillText('FREE WIFI', w * 0.5, 280, w - 100);
    ctx.fillText('WARM PASTRIES', w * 0.5, 332, w - 100);
    ctx.fillText('COZY PATIO', w * 0.5, 384, w - 100);

    ctx.font = 'italic 24px Georgia, serif';
    ctx.fillStyle = '#F8D488';
    ctx.fillText('Come Say Hello!', w * 0.5, 444, w - 100);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  const stileGeo = makeRoundedBox(L.stileW, L.leafLen + L.footH * 0.35, L.stileD, 0.011 * S, 2, L.smoothness);
  const topRailGeo = makeRoundedBox(L.W - L.stileW * 1.4, L.topRailH, L.stileD * 0.94, 0.010 * S, 2, L.smoothness);
  const botRailGeo = makeRoundedBox(L.W - L.stileW * 1.4, L.botRailH, L.stileD * 0.94, 0.010 * S, 2, L.smoothness);
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.005 * S, 1, 2.6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  const buildLeaf = (sideTag, isFront) => {
    const leafGroup = makeGroup(`sign_leaf_${sideTag}`);
    leafGroup.position.set(0, L.apexY, 0);
    animGroup.add(leafGroup);

    for (const sx of [-1, 1]) {
      const stile = makeMesh(`stile_${sideTag}_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood);
      stile.position.set(sx * L.stileX, -L.leafLen * 0.5, 0);
      leafGroup.add(stile);
    }

    const topRail = makeMesh(`top_rail_${sideTag}`, topRailGeo, matWood);
    topRail.position.set(0, -L.topRailH * 0.5 - 0.006 * S, 0);
    leafGroup.add(topRail);

    const botRail = makeMesh(`bot_rail_${sideTag}`, botRailGeo, matWood);
    botRail.position.set(0, -(L.leafLen - L.legClear - L.botRailH * 0.5), 0);
    leafGroup.add(botRail);

    const board = markNamedPart(makeMesh(`chalkboard_${sideTag}`, boardGeo, matSlate));
    board.position.set(0, -L.boardCenterFromApex, 0);
    leafGroup.add(board);

    const faceDir = isFront ? 1 : -1;
    for (const sx of [-1, 1]) {
      for (const sy of [0, 1]) {
        const by = sy === 0 ? -L.topRailH * 0.55 : -(L.leafLen - L.legClear - L.botRailH * 0.55);
        const brk = makeMesh(`corner_bracket_${sideTag}_${sx > 0 ? 'l' : 'r'}_${sy}`, bracketGeo, matBrass);
        brk.position.set(sx * (L.stileX - 0.004 * S), by, faceDir * (L.stileD * 0.5 + 0.003 * S));
        leafGroup.add(brk);

        const riv = makeMesh(`corner_rivet_${sideTag}_${sx > 0 ? 'l' : 'r'}_${sy}`, rivetGeo, matIron);
        riv.position.set(sx * (L.stileX - 0.004 * S), by, faceDir * (L.stileD * 0.5 + 0.011 * S));
        leafGroup.add(riv);
      }
    }

    // Mount chalkboard menu decal while leafGroup is axis-aligned, then apply A-frame tilt
    mountSurfaceDecal(
      isFront ? 'front_menu_decal' : 'rear_menu_decal',
      board,
      isFront ? matFrontMenu : matRearMenu,
      [L.boardW * 0.90, L.boardH * 0.92],
      {
        face: isFront ? '+z' : '-z',
        surfaceOffset: 0.0045 * S,
        parent: leafGroup
      }
    );

    if (isFront) {
      // Sculpted wooden chalk ledge + corbels + felt eraser + 3 chalk sticks
      const trayW = L.boardW * 0.86;
      const trayD = 0.064 * S;
      const trayH = 0.022 * S;
      const trayY = -(L.leafLen - L.legClear - L.botRailH * 0.65);
      const trayZ = L.stileD * 0.5 + trayD * 0.5 - 0.006 * S;

      const trayGeo = makeRoundedBox(trayW, trayH, trayD, 0.006 * S, 2, L.smoothness);
      const trayMesh = markNamedPart(makeMesh('chalk_tray_ledge', trayGeo, matWood));
      trayMesh.position.set(0, trayY, trayZ);
      leafGroup.add(trayMesh);
      trayGeo.dispose();

      const lipGeo = makeRoundedBox(trayW, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
      const lipMesh = makeMesh('chalk_tray_lip', lipGeo, matTrim);
      lipMesh.position.set(0, trayY + trayH * 0.5 + 0.005 * S, trayZ + trayD * 0.5 - 0.007 * S);
      leafGroup.add(lipMesh);
      lipGeo.dispose();

      const corbelGeo = makeBeveledExtrude(
        [[0, 0], [trayD * 0.78, 0], [0, -0.048 * S]],
        0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
      );
      for (const sx of [-1, 1]) {
        const corbel = makeMesh(`chalk_tray_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWood);
        corbel.position.set(sx * trayW * 0.34, trayY - trayH * 0.42, L.stileD * 0.5 - 0.004 * S);
        leafGroup.add(corbel);
      }
      corbelGeo.dispose();

      // Asymmetric felt chalkboard eraser (left side of tray)
      const eraserTopGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4);
      const eraserPadGeo = makeRoundedBox(0.092 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.4);
      const eraserX = -trayW * 0.24;
      const eraserPad = makeMesh('chalk_eraser_felt', eraserPadGeo, matIron);
      eraserPad.position.set(eraserX, trayY + trayH * 0.5 + 0.007 * S, trayZ - 0.002 * S);
      eraserPad.rotation.y = 0.08;
      leafGroup.add(eraserPad);
      const eraserTop = markNamedPart(makeMesh('chalk_eraser_wood', eraserTopGeo, matTrim));
      eraserTop.position.set(eraserX, trayY + trayH * 0.5 + 0.022 * S, trayZ - 0.002 * S);
      eraserTop.rotation.y = 0.08;
      leafGroup.add(eraserTop);
      eraserTopGeo.dispose();
      eraserPadGeo.dispose();

      // 3 pastel chalk sticks (right side of tray, subtle micro-tilts)
      const rChalk = 0.0072 * S;
      const chalkGeo = makeLatheProfile(
        [[0, -0.036 * S], [rChalk, -0.035 * S], [rChalk, 0.035 * S], [0, 0.036 * S]],
        10
      );
      const chalkSpecs = [
        { name: 'chalk_stick_1', mat: matChalkA, x: trayW * 0.10, z: trayZ - 0.006 * S, ry: 0.06 },
        { name: 'chalk_stick_2', mat: matChalkB, x: trayW * 0.22, z: trayZ + 0.006 * S, ry: -0.09 },
        { name: 'chalk_stick_3', mat: matChalkC, x: trayW * 0.31, z: trayZ - 0.002 * S, ry: 0.14 }
      ];
      for (const cs of chalkSpecs) {
        const stick = makeMesh(cs.name, chalkGeo, cs.mat);
        stick.rotation.set(0, cs.ry + (rand() - 0.5) * 0.08, Math.PI * 0.5);
        stick.position.set(cs.x, trayY + trayH * 0.5 + rChalk * 0.92, cs.z);
        leafGroup.add(stick);
      }
      chalkGeo.dispose();
    }

    leafGroup.rotation.x = isFront ? -L.halfAngle : L.halfAngle;
    return leafGroup;
  };

  buildLeaf('front', true);
  buildLeaf('rear', false);
  stileGeo.dispose();
  topRailGeo.dispose();
  botRailGeo.dispose();
  boardGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Arched wooden top crest crowning the A-frame apex
  const crestPts = [];
  const crestHalfW = L.W * 0.44;
  crestPts.push([-crestHalfW, 0]);
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const ang = Math.PI * (1 - t);
    crestPts.push([Math.cos(ang) * crestHalfW, Math.sin(ang) * L.crestH + 0.012 * S]);
  }
  crestPts.push([crestHalfW, 0]);
  const crestGeo = makeBeveledExtrude(crestPts, L.stileD * 1.15, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const crestMesh = markNamedPart(makeMesh('sign_apex_crest', crestGeo, matWood));
  crestMesh.position.set(0, L.apexY - 0.016 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  // Asymmetric decorative brass coffee-cup badge on top crest
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.010 * S], [0.036 * S, -0.010 * S], [0.040 * S, 0], [0.036 * S, 0.010 * S], [0, 0.010 * S]],
    14
  ));
  const badgeMesh = makeMesh('crest_medallion', badgeGeo, matBrass);
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(L.W * 0.14, L.apexY + L.crestH * 0.42, L.stileD * 0.56);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // Top apex brass hinges bridging front & rear stiles
  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.032 * S], [0.014 * S, -0.032 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]],
    12
  );
  const hingeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.058 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`apex_hinge_pin_${side}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.stileX, L.apexY + 0.004 * S, 0);
    animGroup.add(barrel);

    const cap = makeMesh(`apex_hinge_cap_${side}`, hingeCapGeo, matBrass);
    cap.position.set(sx * L.stileX, L.apexY - 0.006 * S, 0);
    animGroup.add(cap);
  }
  hingeBarrelGeo.dispose();
  hingeCapGeo.dispose();

  // 4x Floor-resting iron foot shoes with brass ferrules (flat at y = 0)
  const footShoeGeo = makeRoundedBox(L.stileW + 0.018 * S, L.footH, L.stileD + 0.024 * S, 0.010 * S, 2, 2.6);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.022 * S, 0.014 * S, L.stileD + 0.028 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const shoe = makeMesh(`foot_shoe_${tag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.stileX, L.footH * 0.5, sz * L.footZ);
      animGroup.add(shoe);

      const ferrule = makeMesh(`foot_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(sx * L.stileX, L.footH - 0.005 * S, sz * L.footZ);
      animGroup.add(ferrule);
    }
  }
  footShoeGeo.dispose();
  ferruleGeo.dispose();

  // Twin side folding brass stay bars bridging front and rear legs
  const knuckleGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.stileX + L.stileW * 0.5 + 0.006 * S);
    const midY = L.stayY + 0.018 * S;
    makeStrutBetween(
      `side_stay_front_${side}`,
      [armX, L.stayY, L.stayZ],
      [armX, midY, 0],
      0.0075 * S, matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `side_stay_rear_${side}`,
      [armX, L.stayY, -L.stayZ],
      [armX, midY, 0],
      0.0075 * S, matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    for (const [kTag, kz, ky] of [['f', L.stayZ, L.stayY], ['m', 0, midY], ['b', -L.stayZ, L.stayY]]) {
      const k = makeMesh(`stay_knuckle_${side}_${kTag}`, knuckleGeo, matIron);
      k.position.set(armX, ky, kz);
      animGroup.add(k);
    }
  }
  knuckleGeo.dispose();

  // Optional Structure 1: Bistro string fairy lights draped across the top crest
  if (hasFairyLights) {
    const bulbCount = 7;
    const wirePts = [];
    const wireSpanX = L.W * 0.46;
    const wireZ = L.stileD * 0.72;
    for (let i = 0; i <= 18; i++) {
      const u = i / 18;
      const x = (u - 0.5) * 2 * wireSpanX;
      const arch = Math.cos((u - 0.5) * Math.PI) * L.crestH * 0.88;
      const sag = Math.sin(u * Math.PI * 3) * 0.008 * S;
      wirePts.push([x, L.apexY + arch - 0.010 * S - Math.abs(sag), wireZ]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0042 * S, 24, 6, { profile: 'round' });
    const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matIron));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const rBulb = 0.017 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);
    const socketGeo = makeLatheProfile(
      [[0, 0], [0.009 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]],
      10
    );
    for (let i = 0; i < bulbCount; i++) {
      const u = (i + 0.5) / bulbCount;
      const x = (u - 0.5) * 2 * wireSpanX * 0.92;
      const arch = Math.cos((u - 0.5) * Math.PI) * L.crestH * 0.88;
      const wy = L.apexY + arch - 0.012 * S;

      const sock = makeMesh(`fairy_socket_${i + 1}`, socketGeo, matBrass);
      sock.position.set(x, wy - 0.014 * S, wireZ);
      animGroup.add(sock);

      const bulb = makeMesh(`fairy_bulb_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(x, wy - 0.014 * S - rBulb * 0.82, wireZ);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
    socketGeo.dispose();
  }

  // Optional Structure 2: Lower slatted wooden planter bridge with terracotta herb pots
  if (hasPlanterTray) {
    const shelfW = L.W - L.stileW * 1.5;
    const shelfD = L.shelfZ * 2 + 0.032 * S;
    const shelfGeo = makeRoundedBox(shelfW, L.shelfThick, shelfD, 0.007 * S, 2, L.smoothness);
    const shelfMesh = markNamedPart(makeMesh('planter_bridge_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // Rim rails around the planter tray
    const rimFrontGeo = makeRoundedBox(shelfW, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const rim = makeMesh(`planter_rim_${sz > 0 ? 'f' : 'b'}`, rimFrontGeo, matTrim);
      rim.position.set(0, L.shelfY + L.shelfThick * 0.5 + 0.012 * S, sz * (shelfD * 0.5 - 0.010 * S));
      animGroup.add(rim);
    }
    rimFrontGeo.dispose();

    // 2 stylized terracotta herb pots with chunky vinyl foliage clusters
    const potH = 0.095 * S;
    const rPotBot = 0.044 * S;
    const rPotTop = 0.062 * S;
    const potGeo = makeLatheProfile([
      [0, 0],
      [rPotBot, 0],
      [rPotTop * 0.94, potH * 0.78],
      [rPotTop * 1.06, potH * 0.80],
      [rPotTop * 1.06, potH],
      [0, potH]
    ], 14);
    const potCount = L.W >= 0.78 * S ? 3 : 2;
    const potSpan = shelfW * 0.56;
    for (let p = 0; p < potCount; p++) {
      const px = potCount === 1 ? 0 : ((p / (potCount - 1)) - 0.5) * potSpan;
      const pz = (p % 2 === 0 ? 1 : -1) * 0.018 * S;
      const potBaseY = L.shelfY + L.shelfThick * 0.5 - 0.004 * S;

      const pot = makeMesh(`herb_pot_${p + 1}`, potGeo, matClay);
      pot.position.set(px, potBaseY, pz);
      animGroup.add(pot);

      const bushGeo = makeSmoothBlob(0.062 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.04, seed: 21 + p * 7
      });
      const bush = makeMesh(`herb_foliage_${p + 1}`, bushGeo, matLeaf);
      bush.position.set(px, potBaseY + potH + 0.032 * S, pz);
      bush.rotation.y = p * 1.1;
      animGroup.add(bush);
      bushGeo.dispose();
    }
    potGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.apexY + L.crestH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + L.shelfThick * 0.5, 0], [0, 0, 0], {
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