// Asset: bakery_chalk_menu | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding wooden A-frame bakery chalkboard menu with recessed dual slate boards,
// brass hinges/folding stays, optional striped cafe awning with warm gooseneck lamps, and chalk tray props.

export const meta = {
  id: 'bakery_chalk_menu',
  name: 'Bakery Chalk Menu',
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
  affordances: ['placeable_floor', 'illuminated_sign', 'customizable_colorway'],
  sceneTags: ['bakery', 'chalkboard', 'menu', 'sign', 'cafe', 'a_frame', 'sidewalk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the A-frame menu for clip-on toppers, ribbons, or status icons',
    slot_1: 'Front chalk tray ledge for small bakery props, chalk cups, or tabletop accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'french_cream', 'espresso_roast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.86,
      step: 0.04
    },
    hasAwningAndLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTrayAndProps: {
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
      label: 'Artisan Walnut Menu',
      values: {
        colorway: 'warm_walnut',
        accentColor: '',
        boardWidth: 0.68,
        hasAwningAndLight: true,
        hasChalkTrayAndProps: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bistro Board',
      values: {
        colorway: 'espresso_roast',
        accentColor: '',
        boardWidth: 0.56,
        hasAwningAndLight: false,
        hasChalkTrayAndProps: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Patisserie Sign',
      values: {
        colorway: 'french_cream',
        accentColor: '',
        boardWidth: 0.86,
        hasAwningAndLight: true,
        hasChalkTrayAndProps: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Evening Glow Bakery Sign',
      values: {
        colorway: 'warm_walnut',
        accentColor: '#FF9E2C',
        boardWidth: 0.72,
        hasAwningAndLight: true,
        hasChalkTrayAndProps: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimalist Roastery Board',
      values: {
        colorway: 'espresso_roast',
        accentColor: '#00E5FF',
        boardWidth: 0.64,
        hasAwningAndLight: false,
        hasChalkTrayAndProps: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'artisan_bread_basket',
    'cafe_pastry_display_case',
    'sidewalk_bistro_table',
    'bakery_hanging_wood_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'french_cream', 'espresso_roast'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.56, 0.86, 0.68);
  const hasAwningAndLight = options.hasAwningAndLight !== undefined ? Boolean(options.hasAwningAndLight) : true;
  const hasChalkTrayAndProps = options.hasChalkTrayAndProps !== undefined ? Boolean(options.hasChalkTrayAndProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    boardWidth,
    hasAwningAndLight,
    hasChalkTrayAndProps,
    nightMode,
    scale: scaleVal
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
    warm_walnut: {
      wood: '#8D5B34',
      trim: '#694022',
      slate: '#23292E',
      brass: '#D4A24C',
      awningA: '#C93B4B',
      awningB: '#FFF5E4',
      rubber: '#2B3036',
      bulb: '#FF9E2C',
      pastry: '#D98E3A'
    },
    french_cream: {
      wood: '#E8DEC8',
      trim: '#C7B496',
      slate: '#252B31',
      brass: '#D8AB54',
      awningA: '#2F6F5E',
      awningB: '#FFF8EC',
      rubber: '#343A40',
      bulb: '#FFB347',
      pastry: '#D48A3B'
    },
    espresso_roast: {
      wood: '#4A3122',
      trim: '#352217',
      slate: '#1F2429',
      brass: '#C99645',
      awningA: '#B85C38',
      awningB: '#F4E8D6',
      rubber: '#22262B',
      bulb: '#FF9E2C',
      pastry: '#D99341'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalW = boardWidth * S;
  const leafLen = 1.18 * S;
  const tiltRad = 0.21;
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  const stileW = 0.056 * S;
  const stileD = 0.042 * S;
  const footH = 0.028 * S;
  const footW = stileW + 0.014 * S;
  const footD = stileD + 0.022 * S;
  const hingeY = footH + leafLen * cosT - 0.012 * S;
  const footZ = leafLen * sinT;
  const legX = totalW * 0.5 - stileW * 0.5;
  const innerW = totalW - stileW * 2.0 + 0.012 * S;
  const boardH = 0.78 * S;
  const boardCenterAlongLeaf = -0.49 * S;
  const boardD = 0.030 * S;
  const recessDepth = 0.012 * S;
  const stayY = footH + 0.40 * S;
  const stayHalfZ = (hingeY - stayY) * Math.tan(tiltRad);
  const smoothness = roleProfile ? roleProfile.smoothness : 2.3;

  const L = strictLayout({
    S,
    totalW,
    leafLen,
    tiltRad,
    cosT,
    sinT,
    stileW,
    stileD,
    footH,
    footW,
    footD,
    hingeY,
    footZ,
    legX,
    innerW,
    boardH,
    boardCenterAlongLeaf,
    boardD,
    recessDepth,
    stayY,
    stayHalfZ,
    smoothness
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matTrimWood = makeMat('mat_frame_trim', 'wood_natural', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matSlate = makeMat('mat_chalk_slate', 'stone_mineral', {
    color: pal.slate,
    roughness: 0.90,
    metalness: 0.01,
    aoBottom: 0.90,
    aoTop: 1.0
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAwningA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.awningA,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
    color: pal.awningB,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPastry = makeMat('mat_pastry_charm', 'primary_surface', {
    color: pal.pastry,
    roughness: 0.56,
    metalness: 0.02
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'secondary_trim', {
    color: '#F4F1E8',
    roughness: 0.90,
    metalness: 0.0
  });
  const matChalkPink = makeMat('mat_chalk_pink', 'secondary_trim', {
    color: '#F29CB1',
    roughness: 0.89,
    metalness: 0.0
  });
  const matChalkYellow = makeMat('mat_chalk_yellow', 'secondary_trim', {
    color: '#F4D47C',
    roughness: 0.89,
    metalness: 0.0
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: '#4E565E',
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.85 : 0.16,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matFrontMenuDecal = makeCanvasDecal('mat_front_menu_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(248, 243, 232, 0.85)';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(244, 212, 124, 0.65)';
    ctx.strokeRect(28, 28, w - 56, h - 56);

    ctx.fillStyle = '#FFF6E5';
    ctx.textAlign = 'center';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('DAILY BAKERY', w * 0.5, 86, w - 90);

    ctx.strokeStyle = '#F4D47C';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(84, 106);
    ctx.lineTo(w - 84, 106);
    ctx.stroke();

    // Stylized chalk croissant sketch
    ctx.save();
    ctx.translate(w * 0.5, 166);
    ctx.strokeStyle = '#F4D47C';
    ctx.fillStyle = 'rgba(244, 212, 124, 0.18)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 12, 46, Math.PI * 1.12, Math.PI * 1.88);
    ctx.quadraticCurveTo(22, 6, 0, 8);
    ctx.quadraticCurveTo(-22, 6, -42, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (const sx of [-18, 0, 18]) {
      ctx.beginPath();
      ctx.moveTo(sx, -24);
      ctx.quadraticCurveTo(sx * 0.7, -6, sx * 0.8, 8);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = '#F29CB1';
    ctx.font = 'italic bold 24px Georgia, serif';
    ctx.fillText('Fresh From The Oven', w * 0.5, 224, w - 100);

    const items = [
      ['Butter Croissant', '$4.50'],
      ['Country Sourdough', '$7.00'],
      ['Cinnamon Brioche', '$5.00'],
      ['Almond Tartlet', '$5.50'],
      ['House Latte', '$4.00']
    ];
    ctx.font = '600 24px Georgia, serif';
    items.forEach(([label, price], idx) => {
      const y = 274 + idx * 42;
      ctx.fillStyle = '#F8F4EA';
      ctx.textAlign = 'left';
      ctx.fillText(label, 58, y, w * 0.56);
      ctx.fillStyle = '#F4D47C';
      ctx.textAlign = 'right';
      ctx.fillText(price, w - 58, y, w * 0.24);
    });

    ctx.fillStyle = 'rgba(242, 156, 177, 0.22)';
    ctx.fillRect(108, 462, w - 216, 26);
    ctx.fillStyle = '#FFF6E5';
    ctx.textAlign = 'center';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('OPEN DAILY  7AM - 6PM', w * 0.5, 481, w - 230);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: true });

  const matRearMenuDecal = makeCanvasDecal('mat_rear_menu_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(248, 243, 232, 0.80)';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.fillStyle = '#F4D47C';
    ctx.textAlign = 'center';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText('FRESH BREAD', w * 0.5, 118, w - 90);

    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'italic 30px Georgia, serif';
    ctx.fillText('& Hot Coffee Inside', w * 0.5, 168, w - 90);

    // Chalk coffee cup sketch
    ctx.strokeStyle = '#FFF6E5';
    ctx.lineWidth = 5;
    ctx.strokeRect(w * 0.5 - 46, 224, 92, 74);
    ctx.beginPath();
    ctx.arc(w * 0.5 + 46, 258, 22, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 64, 306);
    ctx.lineTo(w * 0.5 + 64, 306);
    ctx.stroke();

    ctx.strokeStyle = '#F29CB1';
    ctx.lineWidth = 3.5;
    for (const sx of [-20, 0, 20]) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + sx, 212);
      ctx.quadraticCurveTo(w * 0.5 + sx - 8, 198, w * 0.5 + sx + 4, 186);
      ctx.stroke();
    }

    ctx.fillStyle = '#F4D47C';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('WELCOME IN!', w * 0.5, 398, w - 90);
    ctx.fillStyle = '#F8F4EA';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('Warm Pastries Every Hour', w * 0.5, 444, w - 90);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: true });

  const matOpenPlaqueDecal = makeCanvasDecal('mat_open_plaque_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#FFF6E5';
    ctx.textAlign = 'center';
    ctx.font = 'bold 62px Georgia, serif';
    ctx.fillText('OPEN', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
    if (matByName.mat_chalk_slate) matByName.mat_chalk_slate.color.set(p.slate);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_foot_rubber) matByName.mat_foot_rubber.color.set(p.rubber);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.awningA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.awningB);
    if (matByName.mat_pastry_charm) matByName.mat_pastry_charm.color.set(p.pastry);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.85);
    }
  });

  // 1. Floor-Leveling Rubber & Brass Foot Caps (all 4 planted flat at y = 0)
  const footGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.footW, L.footH, L.footD, 0.008 * S, { segments: 2, smoothness: L.smoothness })
  );
  const footCollarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.footW + 0.006 * S, 0.012 * S, L.footD + 0.006 * S, 0.004 * S, { segments: 1, smoothness: 2.6 })
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`menu_foot_${sideTag}`, footGeo, matRubber);
      foot.position.set(sx * L.legX, L.footH * 0.5, sz * L.footZ);
      animGroup.add(foot);

      const collar = makeMesh(`menu_foot_collar_${sideTag}`, footCollarGeo, matBrass);
      collar.position.set(sx * L.legX, L.footH + 0.004 * S, sz * L.footZ);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Shared A-Frame Leaf Builder (Front & Rear Leaves Meet Cleanly at Top Hinge)
  const stileGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.stileW, L.leafLen, L.stileD, 0.010 * S, { segments: 2, smoothness: L.smoothness })
  );
  const topRailGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [
        [-L.innerW * 0.5, -0.036 * S],
        [L.innerW * 0.5, -0.036 * S],
        [L.innerW * 0.5, 0.020 * S],
        [L.innerW * 0.22, 0.044 * S],
        [0, 0.052 * S],
        [-L.innerW * 0.22, 0.044 * S],
        [-L.innerW * 0.5, 0.020 * S]
      ],
      L.stileD - 0.006 * S,
      0.006 * S,
      { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
    )
  );
  const botRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.innerW, 0.054 * S, L.stileD - 0.006 * S, 0.008 * S, { segments: 2, smoothness: L.smoothness })
  );
  const lowerBraceGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.innerW, 0.036 * S, L.stileD * 0.72, 0.007 * S, { segments: 1, smoothness: 2.5 })
  );
  const cornerBracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.036 * S, 0.036 * S, L.stileD + 0.008 * S, 0.005 * S, { segments: 1, smoothness: 2.8 })
  );

  const buildLeaf = (tag, tiltAngle, faceDir, decalMat) => {
    const leafGroup = makeGroup(`menu_leaf_${tag}`);
    leafGroup.position.set(0, L.hingeY, 0);
    leafGroup.rotation.x = tiltAngle;
    animGroup.add(leafGroup);

    for (const sx of [-1, 1]) {
      const stile = markNamedPart(makeMesh(`stile_${tag}_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood));
      stile.position.set(sx * L.legX, -L.leafLen * 0.5, 0);
      leafGroup.add(stile);

      for (const cy of [-0.095 * S, -0.885 * S]) {
        const brk = makeMesh(`corner_bracket_${tag}_${sx > 0 ? 'l' : 'r'}_${cy > -0.5 * S ? 't' : 'b'}`, cornerBracketGeo, matBrass);
        brk.position.set(sx * (L.legX - 0.006 * S), cy, 0);
        leafGroup.add(brk);
      }
    }

    const topRail = makeMesh(`top_rail_${tag}`, topRailGeo, matWood);
    topRail.position.set(0, -0.056 * S, 0);
    leafGroup.add(topRail);

    const botRail = makeMesh(`bot_rail_${tag}`, botRailGeo, matWood);
    botRail.position.set(0, -0.905 * S, 0);
    leafGroup.add(botRail);

    const lowerBrace = makeMesh(`lower_brace_${tag}`, lowerBraceGeo, matTrimWood);
    lowerBrace.position.set(0, -1.04 * S, 0);
    leafGroup.add(lowerBrace);

    const recessAxis = faceDir > 0 ? '+z' : '-z';
    const frameGeo = makeRecessedPanel(
      L.innerW,
      L.boardH,
      L.boardD,
      0.026 * S,
      L.recessDepth,
      0.006 * S,
      { upAxis: recessAxis }
    );
    const frameMesh = makeMesh(`board_casing_${tag}`, frameGeo, matTrimWood);
    frameMesh.position.set(0, L.boardCenterAlongLeaf, 0);
    leafGroup.add(frameMesh);
    frameGeo.dispose();

    const slateW = L.innerW - 0.056 * S;
    const slateH = L.boardH - 0.056 * S;
    const slateD = 0.010 * S;
    const slateGeo = makeRoundedBox(slateW, slateH, slateD, 0.003 * S, { segments: 1, smoothness: 2.8 });
    const slateMesh = markNamedPart(makeMesh(`chalkboard_slate_${tag}`, slateGeo, matSlate));
    slateMesh.position.set(0, L.boardCenterAlongLeaf, faceDir * (L.boardD * 0.5 - L.recessDepth + slateD * 0.5 - 0.001 * S));
    leafGroup.add(slateMesh);
    slateGeo.dispose();

    mountSurfaceDecal(`chalk_menu_art_${tag}`, slateMesh, decalMat, [slateW * 0.94, slateH * 0.94], {
      face: recessAxis,
      surfaceOffset: 0.0045 * S,
      parent: leafGroup
    });

    return leafGroup;
  };

  const frontLeaf = buildLeaf('front', -L.tiltRad, 1, matFrontMenuDecal);
  buildLeaf('rear', L.tiltRad, -1, matRearMenuDecal);

  stileGeo.dispose();
  topRailGeo.dispose();
  botRailGeo.dispose();
  lowerBraceGeo.dispose();
  cornerBracketGeo.dispose();

  // 3. Top Brass Barrel Hinges & Side Folding Spreader Stays
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.084 * S, 10);
  const hingePlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068 * S, 0.044 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.8 })
  );
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const hx = sx * (L.legX - 0.008 * S);
    const barrel = markNamedPart(makeMesh(`top_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.hingeY + 0.006 * S, 0);
    animGroup.add(barrel);

    for (const sz of [-1, 1]) {
      const plate = makeMesh(`top_hinge_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hingePlateGeo, matBrass);
      plate.position.set(hx, L.hingeY - 0.022 * S, sz * (L.stileD * 0.5 + 0.008 * S));
      plate.rotation.x = sz > 0 ? -L.tiltRad : L.tiltRad;
      animGroup.add(plate);
    }

    // Articulated Side Folding Stay Arm (2 links + central pivot rivet)
    const stayX = sx * (L.legX + L.stileW * 0.5 + 0.006 * S);
    const pFront = [stayX, L.stayY, L.stayHalfZ];
    const pMid = [stayX + sx * 0.008 * S, L.stayY + 0.026 * S, 0];
    const pRear = [stayX, L.stayY, -L.stayHalfZ];
    makeStrutBetween(`side_stay_front_${sx > 0 ? 'l' : 'r'}`, pFront, pMid, 0.0065 * S, matBrass, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: animGroup
    });
    makeStrutBetween(`side_stay_rear_${sx > 0 ? 'l' : 'r'}`, pRear, pMid, 0.0065 * S, matBrass, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const stayPin = makeMesh(`side_stay_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    stayPin.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(stayPin);
  }
  hingeBarrelGeo.dispose();
  hingePlateGeo.dispose();

  // 4. Optional Scalloped Striped Cafe Awning & Twin Brass Gooseneck Lamps
  if (hasAwningAndLight) {
    const awningGroup = markNamedPart(makeGroup('cafe_awning_assembly'));
    awningGroup.position.set(0, L.hingeY + 0.024 * S, 0);
    animGroup.add(awningGroup);

    const awningW = L.totalW + 0.08 * S;
    const awningD = 0.24 * S;
    const awningH = 0.078 * S;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;

    const ridgeBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(awningW + 0.02 * S, 0.026 * S, 0.032 * S, 0.006 * S, { segments: 1, smoothness: 2.6 })
    );
    const ridgeBar = makeMesh('awning_ridge_bar', ridgeBarGeo, matBrass);
    ridgeBar.position.set(0, 0.056 * S, -0.01 * S);
    awningGroup.add(ridgeBar);
    ridgeBarGeo.dispose();

    const stripeGeo = makeBeveledExtrude(
      [
        [-0.015 * S, 0.064 * S],
        [awningD, 0.0],
        [awningD, -0.028 * S],
        [-0.015 * S, 0.036 * S]
      ],
      stripeW - 0.002 * S,
      0.003 * S,
      { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const scallopGeo = makeLatheProfile(
      [
        [0, 0],
        [stripeW * 0.46, 0],
        [stripeW * 0.44, 0.014 * S],
        [0, 0.014 * S]
      ],
      10
    );

    for (let i = 0; i < stripeCount; i++) {
      const cx = -awningW * 0.5 + (i + 0.5) * stripeW;
      const sMat = i % 2 === 0 ? matAwningA : matAwningB;
      const stripe = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, sMat);
      stripe.position.set(cx, 0, 0);
      awningGroup.add(stripe);

      const scallop = makeMesh(`awning_scallop_${i + 1}`, scallopGeo, sMat);
      scallop.rotation.x = Math.PI * 0.5;
      scallop.position.set(cx, -0.022 * S, awningD - 0.006 * S);
      awningGroup.add(scallop);
    }
    stripeGeo.dispose();
    scallopGeo.dispose();

    // Side Brass Awning Support Arms
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `awning_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.legX), -0.032 * S, 0.010 * S],
        [sx * (awningW * 0.46), -0.016 * S, awningD * 0.85],
        0.008 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: awningGroup }
      );
    }

    // Twin Curved Brass Gooseneck Lamps Illuminating the Front Chalk Menu
    const shadeGeo = makeLatheProfile(
      [
        [0, 0.058 * S],
        [0.016 * S, 0.056 * S],
        [0.030 * S, 0.034 * S],
        [0.048 * S, 0.004 * S],
        [0.044 * S, 0.0],
        [0.024 * S, 0.028 * S],
        [0.012 * S, 0.048 * S],
        [0, 0.048 * S]
      ],
      12
    );
    const bulbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);

    for (const sx of [-1, 1]) {
      const lx = sx * (L.innerW * 0.28);
      const neckPts = [
        [lx, 0.048 * S, 0.012 * S],
        [lx, 0.072 * S, 0.12 * S],
        [lx, 0.046 * S, 0.24 * S],
        [lx, -0.010 * S, 0.285 * S]
      ];
      const neckGeo = makeTaperedTube(neckPts, [0.0075 * S, 0.007 * S, 0.0065 * S, 0.007 * S], 10, 8);
      const neck = makeMesh(`menu_lamp_neck_${sx > 0 ? 'l' : 'r'}`, neckGeo, matBrass);
      awningGroup.add(neck);
      neckGeo.dispose();

      const shade = markNamedPart(makeMesh(`menu_lamp_shade_${sx > 0 ? 'l' : 'r'}`, shadeGeo, matBrass));
      shade.position.set(lx, -0.054 * S, 0.282 * S);
      shade.rotation.x = -0.36;
      awningGroup.add(shade);

      const bulb = makeMesh(`menu_lamp_bulb_${sx > 0 ? 'l' : 'r'}`, bulbGeo, matBulb, false);
      bulb.position.set(lx, -0.046 * S, 0.274 * S);
      awningGroup.add(bulb);
    }
    shadeGeo.dispose();
    bulbGeo.dispose();
  } else {
    // Alternative Silhouette: Swinging Brass-Chained "OPEN" Crest Plaque
    const crestBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.innerW * 0.72, 0.022 * S, 0.022 * S, 0.005 * S, { segments: 1, smoothness: 2.6 })
    );
    const crestBar = makeMesh('crest_hanger_bar', crestBarGeo, matBrass);
    crestBar.position.set(0, L.hingeY + 0.105 * S, 0);
    animGroup.add(crestBar);
    crestBarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `crest_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.innerW * 0.30, L.hingeY - 0.010 * S, 0],
        [sx * L.innerW * 0.30, L.hingeY + 0.105 * S, 0],
        0.008 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const topperPivot = markNamedPart(
      mountPivotAtLocal('topper_pivot', animGroup, [0, L.hingeY + 0.095 * S, 0], {
        role: 'hanging_sign',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-25, 25] }
      })
    );
    const plaqueW = Math.min(L.innerW * 0.56, 0.30 * S);
    const plaqueH = 0.088 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, { segments: 2, smoothness: L.smoothness })
    );
    const plaqueMesh = markNamedPart(makeMesh('open_topper_plaque', plaqueGeo, matTrimWood));
    plaqueMesh.position.set(0, -0.052 * S, 0);
    topperPivot.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('open_plaque_art_f', plaqueMesh, matOpenPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: topperPivot
    });
    mountSurfaceDecal('open_plaque_art_b', plaqueMesh, matOpenPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
      face: '-z',
      surfaceOffset: 0.004 * S,
      parent: topperPivot
    });
  }

  // 5. Optional Front Chalk Tray, Pastel Chalk Sticks, Felt Eraser & Asymmetric Croissant Charm
  if (hasChalkTrayAndProps) {
    const trayW = L.innerW - 0.024 * S;
    const trayD = 0.068 * S;
    const trayY = -0.892 * S;
    const trayZ = L.stileD * 0.5 + trayD * 0.5 - 0.008 * S;

    const trayGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(trayW, 0.020 * S, trayD, 0.005 * S, { segments: 2, smoothness: L.smoothness })
    );
    const trayMesh = markNamedPart(makeMesh('chalk_tray_shelf', trayGeo, matWood));
    trayMesh.position.set(0, trayY, trayZ);
    frontLeaf.add(trayMesh);
    trayGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(trayW, 0.022 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.6 })
    );
    const lipMesh = makeMesh('chalk_tray_lip', lipGeo, matTrimWood);
    lipMesh.position.set(0, trayY + 0.010 * S, trayZ + trayD * 0.5 - 0.006 * S);
    frontLeaf.add(lipMesh);
    lipGeo.dispose();

    // 3 Pastel Chalk Sticks on the Left Side of the Tray
    const rChalk = 0.0065 * S;
    const chalkGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.066 * S, 8);
    const chalkSpecs = [
      { name: 'chalk_stick_white', x: -trayW * 0.28, zOff: -0.004 * S, rotY: 0.08 + (rand() - 0.5) * 0.08, mat: matChalkWhite },
      { name: 'chalk_stick_pink', x: -trayW * 0.14, zOff: 0.008 * S, rotY: -0.14 + (rand() - 0.5) * 0.08, mat: matChalkPink },
      { name: 'chalk_stick_yellow', x: -trayW * 0.02, zOff: -0.006 * S, rotY: 0.12 + (rand() - 0.5) * 0.08, mat: matChalkYellow }
    ];
    for (const c of chalkSpecs) {
      const stick = makeMesh(c.name, chalkGeo, c.mat);
      stick.rotation.set(0, c.rotY, Math.PI * 0.5);
      stick.position.set(c.x, trayY + 0.010 * S + rChalk, trayZ + c.zOff);
      frontLeaf.add(stick);
    }
    chalkGeo.dispose();

    // Chunky Wooden-Backed Felt Eraser on the Right Side of the Tray
    const eraserX = trayW * 0.26;
    const feltGeo = makeRoundedBox(0.086 * S, 0.014 * S, 0.036 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
    const felt = makeMesh('chalk_eraser_felt', feltGeo, matFelt);
    felt.position.set(eraserX, trayY + 0.010 * S + 0.007 * S, trayZ - 0.002 * S);
    felt.rotation.y = -0.09;
    frontLeaf.add(felt);
    feltGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.082 * S, 0.018 * S, 0.032 * S, 0.005 * S, { segments: 2, smoothness: L.smoothness })
    );
    const handle = markNamedPart(makeMesh('chalk_eraser_handle', handleGeo, matTrimWood));
    handle.position.set(eraserX, trayY + 0.010 * S + 0.022 * S, trayZ - 0.002 * S);
    handle.rotation.y = -0.09;
    frontLeaf.add(handle);
    handleGeo.dispose();

    // Asymmetric Carved Croissant Medallion Mounted at Upper-Left Corner of Front Frame
    const croissantPts = [
      [-0.044 * S, -0.018 * S, 0],
      [-0.024 * S, 0.014 * S, 0.006 * S],
      [0, 0.024 * S, 0.010 * S],
      [0.024 * S, 0.014 * S, 0.006 * S],
      [0.044 * S, -0.018 * S, 0]
    ];
    const croissantGeo = makeTaperedTube(
      croissantPts,
      [0.007 * S, 0.016 * S, 0.022 * S, 0.016 * S, 0.007 * S],
      12,
      10
    );
    const croissant = markNamedPart(makeMesh('bakery_croissant_emblem', croissantGeo, matPastry));
    croissant.position.set(-L.legX + 0.012 * S, -0.088 * S, L.stileD * 0.5 + 0.012 * S);
    croissant.rotation.z = 0.24;
    frontLeaf.add(croissant);
    croissantGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Sockets & Analytical Physics Collider
  const topSocketY = hasAwningAndLight ? L.hingeY + 0.115 * S : L.hingeY + 0.125 * S;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + 0.30 * S, L.footZ * 0.72 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bakery_chalk_menu',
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