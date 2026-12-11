// Asset: bakery_chalkboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi A-frame bakery chalkboard with dual 512px chalk menus, awning canopy, lanterns, and chalk tray.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'bakery_chalkboard',
  name: 'Bakery Chalkboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'chalkboard', 'sign', 'a_frame', 'menu', 'street', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex crest mount for a decorative bell, topper sign, or small potted herb',
    slot_1: 'Front chalk tray surface for extra chalk sticks, duster, or miniature bakery prop',
    slot_2: 'Side frame hook anchor for hanging a menu tag, bell, or small satchel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'parisian_walnut', 'pastel_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasCanopyAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTray: {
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
      label: 'Artisan Boulangerie Sign',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 0.72, hasCanopyAndLantern: true, hasChalkTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Board',
      values: { colorway: 'parisian_walnut', accentColor: '', boardWidth: 0.56, hasCanopyAndLantern: false, hasChalkTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Patisserie Display',
      values: { colorway: 'pastel_cream', accentColor: '#E85D75', boardWidth: 0.92, hasCanopyAndLantern: true, hasChalkTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Menu',
      values: { colorway: 'parisian_walnut', accentColor: '#FF9E2C', boardWidth: 0.76, hasCanopyAndLantern: true, hasChalkTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Crest Cafe Easel',
      values: { colorway: 'pastel_cream', accentColor: '#D4A24C', boardWidth: 0.80, hasCanopyAndLantern: false, hasChalkTray: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_pastry_display_case',
    'cafe_bistro_table',
    'wall_mounted_bakery_sign',
    'woven_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'parisian_walnut', 'pastel_cream'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.56, 0.92, 0.72);
  const hasCanopyAndLantern = options.hasCanopyAndLantern !== undefined ? Boolean(options.hasCanopyAndLantern) : true;
  const hasChalkTray = options.hasChalkTray !== undefined ? Boolean(options.hasChalkTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasCanopyAndLantern, hasChalkTray, nightMode, scale: scaleVal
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
    warm_oak:        { wood: '#9C6B3F', trim: '#6E4726', awning: '#C93B4B', cream: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', bulb: '#FF9E2C' },
    parisian_walnut: { wood: '#5E3D26', trim: '#3E2718', awning: '#2F6F4E', cream: '#F7EFE1', brass: '#DFB054', iron: '#2C313A', bulb: '#FFB347' },
    pastel_cream:    { wood: '#E8D5BC', trim: '#C29A70', awning: '#D96B7E', cream: '#FFF9F0', brass: '#D8A852', iron: '#4B525E', bulb: '#FFAA4C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const awningHex = resolveHex(accentColor, pal.awning);
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const halfAng = 0.25;
  const cosA = Math.cos(halfAng);
  const sinA = Math.sin(halfAng);
  const frameW = boardWidth * S;
  const legLen = 1.24 * S;
  const stileW = 0.056 * S;
  const stileD = 0.044 * S;
  const railD = 0.036 * S;
  const slateThick = 0.018 * S;
  const stileX = frameW * 0.5 - stileW * 0.5;
  const hingeY = legLen * cosA;
  const footZ = legLen * sinA;
  const footH = 0.032 * S;
  const topRailLocalY = -0.068 * S;
  const topRailH = 0.062 * S;
  const botRailLocalY = -legLen + 0.24 * S;
  const botRailH = 0.064 * S;
  const stretcherLocalY = -legLen + 0.11 * S;
  const slateW = frameW - stileW * 2 + 0.012 * S;
  const slateTopY = topRailLocalY - topRailH * 0.5 + 0.008 * S;
  const slateBotY = botRailLocalY + botRailH * 0.5 - 0.008 * S;
  const slateH = slateTopY - slateBotY;
  const slateCenterY = (slateTopY + slateBotY) * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, halfAng, cosA, sinA, frameW, legLen, stileW, stileD, railD, slateThick,
    stileX, hingeY, footZ, footH, topRailLocalY, topRailH, botRailLocalY, botRailH,
    stretcherLocalY, slateW, slateTopY, slateBotY, slateH, slateCenterY, smooth
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_frame_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matSlate = makeMat('mat_chalk_slate', 'stone_mineral', {
    color: '#262B30', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matAwning = makeMat('mat_awning_stripe', 'cloth_accent', {
    color: awningHex, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_awning_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matPastry = makeMat('mat_pastry_gold', 'primary_surface', {
    color: '#E6A84C', roughness: 0.46, metalness: 0.04
  });
  const matChalkW = makeMat('mat_chalk_white', 'primary_surface', {
    color: '#F5F2EB', roughness: 0.90, metalness: 0.0
  });
  const matChalkP = makeMat('mat_chalk_pink', 'cloth_accent', {
    color: '#FF9AA2', roughness: 0.90, metalness: 0.0
  });
  const matChalkY = makeMat('mat_chalk_yellow', 'primary_surface', {
    color: '#FFE599', roughness: 0.90, metalness: 0.0
  });
  const matBulb = makeMat('mat_lantern_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.06,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });

  const matMenuFront = makeCanvasDecal('mat_bakery_menu_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292E';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.82)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#FFE599';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('BOULANGERIE', w * 0.5, 92, w - 88);

    ctx2d.strokeStyle = '#FF9AA2';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(86, 112);
    ctx2d.lineTo(w - 86, 112);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F7C97E';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 162, 54, 24, 0, Math.PI * 0.12, Math.PI * 0.88, true);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 174, 42, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText("TODAY'S FRESH BAKES", w * 0.5, 222, w - 92);

    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 26px sans-serif';
    const items = [
      ['Butter Croissant', '$3.50'],
      ['Country Sourdough', '$6.00'],
      ['Cinnamon Brioche', '$4.25'],
      ['Almond Tartlet', '$4.75']
    ];
    let yCursor = 278;
    for (const [label, price] of items) {
      ctx2d.fillStyle = '#F5F2EB';
      ctx2d.fillText(label, 56, yCursor, w - 180);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = '#FFE599';
      ctx2d.fillText(price, w - 56, yCursor, 104);
      ctx2d.textAlign = 'left';
      yCursor += 48;
    }

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FF9AA2';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('WARM OUT OF THE OVEN!', w * 0.5, h - 48, w - 88);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

  const matMenuBack = makeCanvasDecal('mat_bakery_menu_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292E';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = '#FFE599';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('MORNING COMBO', w * 0.5, 96, w - 88);

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.5 - 42, 138, 84, 62);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 44, 168, 18, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('LATTE + CROISSANT', w * 0.5, 268, w - 88);

    ctx2d.fillStyle = '#FF9AA2';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.fillText('$6.50', w * 0.5, 344, w - 100);

    ctx2d.fillStyle = '#F5F2EB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPEN DAILY 7AM - 6PM', w * 0.5, h - 68, w - 88);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const aHex = rHex(applied.accentColor, p.awning);
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
    if (matByName.mat_awning_stripe) matByName.mat_awning_stripe.color.set(aHex);
    if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.cream);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_lantern_bulb) {
      matByName.mat_lantern_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lantern_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_lantern_bulb, bHex, 1.55);
    }
  });

  const stileGeo = makeRoundedBox(L.stileW, L.legLen - 0.012 * S, L.stileD, 0.010 * S, 2, L.smooth);
  const topRailGeo = makeRoundedBox(L.frameW - L.stileW * 2 + 0.018 * S, L.topRailH, L.railD, 0.008 * S, 2, L.smooth);
  const botRailGeo = makeRoundedBox(L.frameW - L.stileW * 2 + 0.018 * S, L.botRailH, L.railD, 0.008 * S, 2, L.smooth);
  const stretcherGeo = makeRoundedBox(L.frameW - L.stileW * 2 + 0.018 * S, 0.028 * S, L.railD * 0.72, 0.006 * S, 1, L.smooth);
  const slateGeo = makeRoundedBox(L.slateW, L.slateH, L.slateThick, 0.005 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.008 * S, 0.004 * S, 1, 2.8));

  const frontFrame = markNamedPart(makeGroup('front_board_frame'));
  frontFrame.position.set(0, L.hingeY, 0);
  frontFrame.rotation.x = -L.halfAng;
  animGroup.add(frontFrame);

  const rearFrame = markNamedPart(makeGroup('rear_board_frame'));
  rearFrame.position.set(0, L.hingeY, 0);
  rearFrame.rotation.x = L.halfAng;
  animGroup.add(rearFrame);

  const sides = [
    { tag: 'front', group: frontFrame, face: '+z', decalMat: matMenuFront, zSign: 1 },
    { tag: 'rear', group: rearFrame, face: '-z', decalMat: matMenuBack, zSign: -1 }
  ];

  for (const sInfo of sides) {
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const stile = makeMesh(`${sInfo.tag}_stile_${sTag}`, stileGeo, matWood);
      stile.position.set(sx * L.stileX, -L.legLen * 0.5 - 0.004 * S, 0);
      sInfo.group.add(stile);

      const plateTop = makeMesh(`${sInfo.tag}_corner_top_${sTag}`, cornerPlateGeo, matBrass);
      plateTop.position.set(sx * L.stileX, L.topRailLocalY, sInfo.zSign * (L.stileD * 0.5 + 0.002 * S));
      sInfo.group.add(plateTop);

      const plateBot = makeMesh(`${sInfo.tag}_corner_bot_${sTag}`, cornerPlateGeo, matBrass);
      plateBot.position.set(sx * L.stileX, L.botRailLocalY, sInfo.zSign * (L.stileD * 0.5 + 0.002 * S));
      sInfo.group.add(plateBot);

      const rvTop = makeMesh(`${sInfo.tag}_rivet_top_${sTag}`, rivetGeo, matBrass);
      rvTop.position.set(sx * L.stileX, L.topRailLocalY, sInfo.zSign * (L.stileD * 0.5 + 0.007 * S));
      sInfo.group.add(rvTop);
    }

    const topRail = makeMesh(`${sInfo.tag}_top_rail`, topRailGeo, matTrim);
    topRail.position.set(0, L.topRailLocalY, 0);
    sInfo.group.add(topRail);

    const botRail = makeMesh(`${sInfo.tag}_bot_rail`, botRailGeo, matTrim);
    botRail.position.set(0, L.botRailLocalY, 0);
    sInfo.group.add(botRail);

    const stretcher = makeMesh(`${sInfo.tag}_stretcher`, stretcherGeo, matWood);
    stretcher.position.set(0, L.stretcherLocalY, 0);
    sInfo.group.add(stretcher);

    const slate = markNamedPart(makeMesh(`${sInfo.tag}_slate_panel`, slateGeo, matSlate));
    slate.position.set(0, L.slateCenterY, 0);
    sInfo.group.add(slate);

    mountSurfaceDecal(`${sInfo.tag}_chalk_menu`, slate, sInfo.decalMat, [L.slateW * 0.90, L.slateH * 0.92], {
      face: sInfo.face,
      surfaceOffset: 0.0045 * S,
      parent: sInfo.group
    });
  }
  stileGeo.dispose(); topRailGeo.dispose(); botRailGeo.dispose();
  stretcherGeo.dispose(); slateGeo.dispose(); cornerPlateGeo.dispose();

  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.016 * S, L.footH, L.stileD + 0.022 * S, 0.009 * S, 1, 2.6));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const shoe = makeMesh(`foot_shoe_${xTag}_${zTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.stileX, L.footH * 0.5, sz * L.footZ);
      animGroup.add(shoe);
    }
  }
  footShoeGeo.dispose();

  const rHinge = 0.014 * S;
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.042 * S], [rHinge, -0.042 * S], [rHinge * 1.12, -0.036 * S], [rHinge, -0.028 * S], [rHinge, 0.028 * S], [rHinge * 1.12, 0.036 * S], [rHinge, 0.042 * S], [0, 0.042 * S]],
    12
  ));
  for (const [hTag, hx] of [['l', L.frameW * 0.30], ['r', -L.frameW * 0.30]]) {
    const barrel = markNamedPart(makeMesh(`apex_hinge_${hTag}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.hingeY + 0.006 * S, 0);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const stayLocalY = -L.legLen * 0.64;
  const stayWorldY = L.hingeY + stayLocalY * L.cosA;
  const stayWorldZ = Math.abs(stayLocalY) * L.sinA;
  const rStay = 0.0085 * S;
  const knuckleGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const stayX = sx * (L.stileX + L.stileW * 0.36);
    makeStrutBetween(`spreader_stay_f_${sTag}`, [stayX, stayWorldY, stayWorldZ], [stayX, stayWorldY + 0.018 * S, 0], [rStay, rStay], matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`spreader_stay_b_${sTag}`, [stayX, stayWorldY + 0.018 * S, 0], [stayX, stayWorldY, -stayWorldZ], [rStay, rStay], matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    const knuckle = makeMesh(`spreader_knuckle_${sTag}`, knuckleGeo, matBrass);
    knuckle.position.set(stayX, stayWorldY + 0.018 * S, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const crestH = 0.115 * S;
  const crestPts = [
    [-L.frameW * 0.44, 0],
    [-L.frameW * 0.36, crestH * 0.58],
    [-L.frameW * 0.16, crestH * 0.96],
    [0, crestH],
    [L.frameW * 0.16, crestH * 0.96],
    [L.frameW * 0.36, crestH * 0.58],
    [L.frameW * 0.44, 0]
  ];
  const crestGeo = makeBeveledExtrude(crestPts, 0.046 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
  const crestMesh = markNamedPart(makeMesh('bakery_arch_crest', crestGeo, matTrim));
  crestMesh.position.set(0, L.hingeY - 0.008 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  let topSocketY = L.hingeY + crestH;

  if (hasCanopyAndLantern) {
    const canopyGroup = markNamedPart(makeGroup('bakery_awning_canopy'));
    canopyGroup.position.set(0, L.hingeY + crestH * 0.52, 0);
    animGroup.add(canopyGroup);

    const stripeCount = 5;
    const totalAwningW = L.frameW + 0.08 * S;
    const stripeW = totalAwningW / stripeCount;
    const awningSlopeLen = 0.24 * S;
    const awningThick = 0.028 * S;
    const awningPitch = 0.42;
    const stripeGeo = makeRoundedBox(stripeW - 0.003 * S, awningThick, awningSlopeLen, 0.008 * S, 2, 2.4);
    const scallopGeo = makeRoundedBox(stripeW - 0.006 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.2);

    for (const [aTag, az] of [['f', 1], ['b', -1]]) {
      for (let i = 0; i < stripeCount; i++) {
        const sx = -totalAwningW * 0.5 + stripeW * (i + 0.5);
        const sMat = i % 2 === 0 ? matAwning : matCream;
        const stripe = makeMesh(`awning_stripe_${aTag}_${i + 1}`, stripeGeo, sMat);
        stripe.rotation.x = az * awningPitch;
        stripe.position.set(sx, 0.018 * S, az * awningSlopeLen * 0.44);
        canopyGroup.add(stripe);

        const scallop = makeMesh(`awning_scallop_${aTag}_${i + 1}`, scallopGeo, sMat);
        scallop.position.set(sx, -0.044 * S, az * (awningSlopeLen * 0.86));
        canopyGroup.add(scallop);
      }
    }
    stripeGeo.dispose(); scallopGeo.dispose();

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(totalAwningW + 0.016 * S, 0.036 * S, 0.056 * S, 0.012 * S, 2, 2.4));
    const ridgeCap = makeMesh('awning_ridge_cap', ridgeCapGeo, matBrass);
    ridgeCap.position.set(0, 0.068 * S, 0);
    canopyGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    topSocketY = L.hingeY + crestH * 0.52 + 0.086 * S;

    const rBulb = 0.024 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);
    const glassGeo = new THREE.SphereGeometry(rBulb * 1.48, 12, 10);
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0.028 * S], [rBulb * 0.65, 0.024 * S], [rBulb * 1.65, 0.004 * S], [rBulb * 1.72, -0.006 * S], [0, -0.006 * S]],
      12
    ));

    for (const [lTag, lx] of [['l', L.frameW * 0.34], ['r', -L.frameW * 0.34]]) {
      const armCurve = [
        [lx, L.hingeY - 0.015 * S, 0.022 * S],
        [lx, L.hingeY + 0.012 * S, 0.125 * S],
        [lx, L.hingeY - 0.018 * S, 0.215 * S],
        [lx, L.hingeY - 0.055 * S, 0.225 * S]
      ];
      const armGeo = makeTaperedTube(armCurve, [0.009 * S, 0.008 * S, 0.007 * S, 0.008 * S], 12, 8);
      const armMesh = makeMesh(`lantern_arm_${lTag}`, armGeo, matBrass);
      animGroup.add(armMesh);
      armGeo.dispose();

      const lxPos = lx;
      const lyPos = L.hingeY - 0.078 * S;
      const lzPos = 0.225 * S;

      const cap = markNamedPart(makeMesh(`lantern_cap_${lTag}`, capGeo, matBrass));
      cap.position.set(lxPos, lyPos + 0.022 * S, lzPos);
      animGroup.add(cap);

      const bulb = markNamedPart(makeMesh(`lantern_bulb_${lTag}`, bulbGeo, matBulb, false));
      bulb.position.set(lxPos, lyPos - 0.004 * S, lzPos);
      animGroup.add(bulb);

      const glass = makeMesh(`lantern_glass_${lTag}`, glassGeo, matGlass, false);
      glass.position.set(lxPos, lyPos - 0.004 * S, lzPos);
      animGroup.add(glass);
    }
    bulbGeo.dispose(); glassGeo.dispose(); capGeo.dispose();
  }

  let trayWorldY = L.hingeY + L.botRailLocalY * L.cosA;
  let trayWorldZ = Math.abs(L.botRailLocalY) * L.sinA + 0.048 * S;

  if (hasChalkTray) {
    const trayGroup = markNamedPart(makeGroup('front_chalk_tray_group'));
    trayGroup.position.set(0, L.botRailLocalY, L.railD * 0.5 - 0.006 * S);
    trayGroup.rotation.x = L.halfAng;
    frontFrame.add(trayGroup);

    const trayW = L.frameW - L.stileW * 2 - 0.02 * S;
    const trayD = 0.076 * S;
    const trayFloorGeo = makeRoundedBox(trayW, 0.020 * S, trayD, 0.006 * S, 1, L.smooth);
    const trayFloor = makeMesh('chalk_tray_floor', trayFloorGeo, matTrim);
    trayFloor.position.set(0, 0, trayD * 0.5);
    trayGroup.add(trayFloor);
    trayFloorGeo.dispose();

    const trayLipGeo = makeRoundedBox(trayW + 0.008 * S, 0.032 * S, 0.014 * S, 0.005 * S, 1, L.smooth);
    const trayLip = makeMesh('chalk_tray_lip', trayLipGeo, matWood);
    trayLip.position.set(0, 0.010 * S, trayD + 0.003 * S);
    trayGroup.add(trayLip);
    trayLipGeo.dispose();

    const rChalk = 0.0075 * S;
    const chalkGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.068 * S, 8);
    const chalkSpecs = [
      { id: 'w', x: -trayW * 0.28, z: trayD * 0.48, rotY: 0.14 + (rand() - 0.5) * 0.12, mat: matChalkW },
      { id: 'p', x: -trayW * 0.14, z: trayD * 0.56, rotY: -0.18 + (rand() - 0.5) * 0.12, mat: matChalkP },
      { id: 'y', x: -trayW * 0.02, z: trayD * 0.44, rotY: 0.08 + (rand() - 0.5) * 0.12, mat: matChalkY }
    ];
    for (const c of chalkSpecs) {
      const stick = makeMesh(`chalk_stick_${c.id}`, chalkGeo, c.mat);
      stick.rotation.set(0, c.rotY, Math.PI * 0.5);
      stick.position.set(c.x, 0.010 * S + rChalk, c.z);
      trayGroup.add(stick);
    }
    chalkGeo.dispose();

    const eraserWoodGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.4);
    const eraserWood = makeMesh('chalk_eraser_handle', eraserWoodGeo, matWood);
    eraserWood.position.set(trayW * 0.25, 0.028 * S, trayD * 0.50);
    eraserWood.rotation.y = -0.08;
    trayGroup.add(eraserWood);
    eraserWoodGeo.dispose();

    const eraserFeltGeo = makeRoundedBox(0.084 * S, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.4);
    const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matSlate);
    eraserFelt.position.set(trayW * 0.25, 0.014 * S, trayD * 0.50);
    eraserFelt.rotation.y = -0.08;
    trayGroup.add(eraserFelt);
    eraserFeltGeo.dispose();

    const croissantPts = [
      [-0.082 * S, -0.014 * S, 0],
      [-0.048 * S, 0.014 * S, 0.008 * S],
      [0, 0.026 * S, 0.014 * S],
      [0.048 * S, 0.014 * S, 0.008 * S],
      [0.082 * S, -0.014 * S, 0]
    ];
    const croissantGeo = makeTaperedTube(croissantPts, [0.011 * S, 0.022 * S, 0.029 * S, 0.022 * S, 0.011 * S], 14, 10, {
      capEnds: true
    });
    const croissantMesh = markNamedPart(makeMesh('bakery_croissant_emblem', croissantGeo, matPastry));
    croissantMesh.position.set(0, L.topRailLocalY, L.railD * 0.5 + 0.014 * S);
    frontFrame.add(croissantMesh);
    croissantGeo.dispose();

    trayWorldY = L.hingeY + L.botRailLocalY * L.cosA + 0.018 * S;
    trayWorldZ = Math.abs(L.botRailLocalY) * L.sinA + trayD * 0.52;
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, trayWorldY, trayWorldZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.frameW * 0.5 + 0.026 * S, L.hingeY * 0.66, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bakery_chalkboard',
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