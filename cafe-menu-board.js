// Asset: cafe_menu_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Artisan A-Frame Cafe Menu Chalkboard with Dual-Sided Menu Art, Brass Hinges & Optional Gooseneck Lamp
// Archetype: interactive_prop (#11) | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'cafe_menu_board',
  name: 'Cafe Menu Board',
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
  affordances: ['placeable_floor', 'readable_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['cafe', 'menu', 'chalkboard', 'signage', 'bistro', 'sidewalk', 'coffee', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex crest anchor for seasonal garlands, mini pennants, or status icons',
    slot_1: 'Front chalk ledge anchor for small props, coffee cups, or chalk tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'bistro_espresso', 'sage_patisserie']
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
      max: 0.84,
      step: 0.04
    },
    hasHeaderLamp: {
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
      label: 'Warm Walnut Bistro Board',
      values: { colorway: 'warm_walnut', accentColor: '', boardWidth: 0.68, hasHeaderLamp: true, hasChalkTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Easel',
      values: { colorway: 'bistro_espresso', accentColor: '', boardWidth: 0.56, hasHeaderLamp: false, hasChalkTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Patisserie Signboard',
      values: { colorway: 'sage_patisserie', accentColor: '', boardWidth: 0.84, hasHeaderLamp: true, hasChalkTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Espresso Lamp Board',
      values: { colorway: 'bistro_espresso', accentColor: '#FF9E2C', boardWidth: 0.72, hasHeaderLamp: true, hasChalkTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Daylight Patisserie Chalkboard',
      values: { colorway: 'sage_patisserie', accentColor: '#E05A47', boardWidth: 0.76, hasHeaderLamp: false, hasChalkTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sidewalk_bistro_table',
    'cafe_espresso_cart',
    'hanging_cafe_lantern',
    'potted_olive_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'bistro_espresso', 'sage_patisserie'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.56, 0.84, 0.68);
  const hasHeaderLamp = options.hasHeaderLamp !== undefined ? Boolean(options.hasHeaderLamp) : true;
  const hasChalkTray = options.hasChalkTray !== undefined ? Boolean(options.hasChalkTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasHeaderLamp, hasChalkTray, nightMode, scale: scaleVal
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
    warm_walnut:     { wood: '#8B5A32', darkWood: '#5A381E', slate: '#262C30', brass: '#D4A24C', enamel: '#2E6F40', accent: '#FF9E2C', felt: '#C94B3B' },
    bistro_espresso: { wood: '#4D3222', darkWood: '#2E1D13', slate: '#1F2428', brass: '#DFB15B', enamel: '#9E312B', accent: '#FFB347', felt: '#D4A24C' },
    sage_patisserie: { wood: '#6F8B74', darkWood: '#4A6150', slate: '#283034', brass: '#D9AE5F', enamel: '#D96B52', accent: '#FFE082', felt: '#E6B84C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.accent);
  const enamelHex = resolveHex(accentColor, pal.enamel);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const panelH = 0.92 * S;
  const frameBorder = 0.054 * S;
  const frameThick = 0.040 * S;
  const legW = 0.052 * S;
  const legExtend = 0.16 * S;
  const totalLeafLen = panelH + legExtend;
  const tiltRad = 0.21;
  const footH = 0.030 * S;
  const apexHalfGap = frameThick * 0.52;
  const apexY = footH * 0.65 + totalLeafLen * Math.cos(tiltRad);
  const footSpreadZ = apexHalfGap + totalLeafLen * Math.sin(tiltRad);
  const footSpreadX = boardW * 0.5 - legW * 0.5;
  const trayLocalY = -panelH + 0.012 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, boardW, panelH, frameBorder, frameThick, legW, legExtend,
    totalLeafLen, tiltRad, footH, apexHalfGap, apexY,
    footSpreadZ, footSpreadX, trayLocalY, smoothVal,
    hasHeaderLamp, hasChalkTray
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03
  });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matSlate = makeMat('mat_chalk_slate', 'primary_surface', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEnamel = makeMat('mat_lamp_enamel', 'cloth_accent', {
    color: enamelHex, roughness: 0.42, metalness: 0.08
  });
  const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
    color: '#2B2F36', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'secondary_trim', {
    color: '#F5F0E6', roughness: 0.90, metalness: 0.0
  });
  const matChalkWarm = makeMat('mat_chalk_warm', 'cloth_accent', {
    color: '#F2B880', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFF5E0', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF6E0', roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const drawMenuFront = (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23292D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(245, 240, 226, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.fillStyle = '#F7E7CE';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAFE MENU', w * 0.5, 96, w - 90);

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(76, 114);
    ctx2d.lineTo(w - 76, 114);
    ctx2d.stroke();

    // Stylized chalk coffee cup icon
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.5 - 32, 138, 56, 44, [4, 4, 18, 18]);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 26, 158, 12, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 44, 188);
    ctx2d.lineTo(w * 0.5 + 36, 188);
    ctx2d.stroke();

    const items = [
      ['ESPRESSO', '$3.50'],
      ['OAT LATTE', '$4.75'],
      ['FLAT WHITE', '$4.50'],
      ['MATCHA LATTE', '$5.00'],
      ['CROISSANT', '$3.75']
    ];
    ctx2d.font = 'bold 28px sans-serif';
    let rowY = 248;
    for (const [label, price] of items) {
      ctx2d.fillStyle = '#F5F0E6';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(label, 52, rowY, w - 180);
      ctx2d.fillStyle = '#F2C166';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(price, w - 52, rowY, 120);
      ctx2d.strokeStyle = 'rgba(245, 240, 226, 0.22)';
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(52, rowY + 12);
      ctx2d.lineTo(w - 52, rowY + 12);
      ctx2d.stroke();
      rowY += 54;
    }

    ctx2d.fillStyle = '#FFAD60';
    ctx2d.font = 'italic bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRESH ROAST DAILY · OPEN 7AM', w * 0.5, h - 54, w - 90);
  };

  const drawMenuRear = (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23292D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(245, 240, 226, 0.72)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#F2C166';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText("TODAY'S SPECIAL", w * 0.5, 98, w - 88);

    ctx2d.strokeStyle = 'rgba(245, 240, 226, 0.5)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 120);
    ctx2d.lineTo(w - 64, 120);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('COLD BREW', w * 0.5, 208, w - 90);
    ctx2d.fillText('& PASTRY', w * 0.5, 260, w - 90);

    ctx2d.fillStyle = '#FFAD60';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('$7.50', w * 0.5, 342, w - 100);

    ctx2d.fillStyle = '#DCE6E2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ICED CARAMEL LATTE', w * 0.5, 424, w - 90);
    ctx2d.fillText('ALMOND DANISH', w * 0.5, 466, w - 90);

    ctx2d.fillStyle = '#A8D5BA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('COME IN · FREE WI-FI', w * 0.5, h - 56, w - 90);
  };

  const matMenuFrontDecal = makeCanvasDecal('mat_menu_front_decal', drawMenuFront, {
    width: 512, height: 640, roughness: 0.86, metalness: 0.02,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.14
  });
  const matMenuRearDecal = makeCanvasDecal('mat_menu_rear_decal', drawMenuRear, {
    width: 512, height: 640, roughness: 0.86, metalness: 0.02,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.10
  });

  const matHeaderDecal = makeCanvasDecal('mat_cafe_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COFFEE & BAKERY', w * 0.5, h * 0.64, w - 36);
  }, { width: 384, height: 96, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.accent);
    const eHex = rHex(applied.accentColor, p.enamel);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_dark_wood) matByName.mat_board_dark_wood.color.set(p.darkWood);
    if (matByName.mat_chalk_slate) matByName.mat_chalk_slate.color.set(p.slate);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(eHex);
    if (matByName.mat_eraser_felt) matByName.mat_eraser_felt.color.set(p.felt);
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.15);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.85);
    }
    if (matByName.mat_menu_front_decal) {
      setDayEmissive(matByName.mat_menu_front_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_menu_front_decal, gHex, 0.14);
    }
    if (matByName.mat_menu_rear_decal) {
      setDayEmissive(matByName.mat_menu_rear_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_menu_rear_decal, gHex, 0.10);
    }
  });

  // Shared hardware geometries
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.012 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const legGeo = makeRoundedBox(L.legW, L.legExtend + 0.04 * S, L.frameThick * 0.92, 0.009 * S, 2, L.smoothVal);
  const slateW = L.boardW - L.frameBorder * 2.02;
  const slateH = L.panelH - L.frameBorder * 2.02;
  const slateGeo = makeRoundedBox(slateW, slateH, L.frameThick * 0.34, 0.004 * S, 1, 2.4);

  const buildBoardLeaf = (sideTag, dirZ, tiltAngleX, menuDecalMat) => {
    const leafGroup = markNamedPart(makeGroup(`board_leaf_${sideTag}`));
    leafGroup.position.set(0, L.apexY, dirZ * L.apexHalfGap);
    leafGroup.rotation.x = tiltAngleX;
    animGroup.add(leafGroup);

    const frameGeo = makeRecessedPanel(
      L.boardW, L.panelH, L.frameThick,
      L.frameBorder, L.frameThick * 0.36, 0.009 * S,
      { upAxis: dirZ > 0 ? '+z' : '-z' }
    );
    const frameMesh = markNamedPart(makeMesh(`board_frame_${sideTag}`, frameGeo, matWood));
    frameMesh.position.set(0, -L.panelH * 0.5, 0);
    leafGroup.add(frameMesh);
    frameGeo.dispose();

    const slateMesh = markNamedPart(makeMesh(`chalk_slate_${sideTag}`, slateGeo, matSlate));
    slateMesh.position.set(0, -L.panelH * 0.5, dirZ * (L.frameThick * 0.08));
    leafGroup.add(slateMesh);

    mountSurfaceDecal(`menu_decal_${sideTag}`, slateMesh, menuDecalMat, [slateW * 0.96, slateH * 0.96], {
      face: dirZ > 0 ? '+z' : '-z',
      surfaceOffset: 0.0035 * S,
      parent: leafGroup
    });

    for (const sx of [-1, 1]) {
      const legMesh = makeMesh(`board_leg_${sideTag}_${sx > 0 ? 'l' : 'r'}`, legGeo, matDarkWood);
      legMesh.position.set(sx * L.footSpreadX, -L.panelH - L.legExtend * 0.5 + 0.014 * S, 0);
      leafGroup.add(legMesh);

      for (const sy of [1, -1]) {
        const bracket = makeMesh(
          `corner_bracket_${sideTag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
          cornerBracketGeo,
          matBrass
        );
        bracket.position.set(
          sx * (L.boardW * 0.5 - 0.036 * S),
          -L.panelH * 0.5 + sy * (L.panelH * 0.5 - 0.036 * S),
          dirZ * (L.frameThick * 0.5 + 0.003 * S)
        );
        leafGroup.add(bracket);

        const rivet = makeMesh(
          `corner_rivet_${sideTag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
          rivetGeo,
          matBrass
        );
        rivet.position.set(
          sx * (L.boardW * 0.5 - 0.036 * S),
          -L.panelH * 0.5 + sy * (L.panelH * 0.5 - 0.036 * S),
          dirZ * (L.frameThick * 0.5 + 0.010 * S)
        );
        leafGroup.add(rivet);
      }
    }

    // Lower cross-stretcher bar for structural rigidity
    const stretcherGeo = makeRoundedBox(L.boardW - L.legW * 1.4, 0.034 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const stretcher = makeMesh(`leg_stretcher_${sideTag}`, stretcherGeo, matDarkWood);
    stretcher.position.set(0, -L.panelH - L.legExtend * 0.45, 0);
    leafGroup.add(stretcher);
    stretcherGeo.dispose();

    return leafGroup;
  };

  const frontLeaf = buildBoardLeaf('front', 1, -L.tiltRad, matMenuFrontDecal);
  buildBoardLeaf('rear', -1, L.tiltRad, matMenuRearDecal);

  cornerBracketGeo.dispose();
  legGeo.dispose();
  slateGeo.dispose();

  // Floor-planted rubber-capped brass feet at y = 0
  const footPadGeo = makeRoundedBox(L.legW + 0.016 * S, L.footH, L.frameThick + 0.018 * S, 0.008 * S, 2, 2.4);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.008 * S, 0.014 * S, L.frameThick + 0.010 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const foot = markNamedPart(makeMesh(`rubber_foot_${fTag}`, footPadGeo, matRubber));
      foot.position.set(sx * L.footSpreadX, L.footH * 0.5, sz * L.footSpreadZ);
      animGroup.add(foot);

      const collar = makeMesh(`brass_ferrule_${fTag}`, footCollarGeo, matBrass);
      collar.position.set(sx * L.footSpreadX, L.footH + 0.004 * S, sz * L.footSpreadZ);
      animGroup.add(collar);
    }
  }
  footPadGeo.dispose();
  footCollarGeo.dispose();

  // Top apex wooden ridge & twin brass barrel hinges
  const ridgeGeo = makeRoundedBox(L.boardW + 0.024 * S, 0.032 * S, L.frameThick * 2.15, 0.010 * S, 2, L.smoothVal);
  const ridgeMesh = markNamedPart(makeMesh('apex_ridge_cap', ridgeGeo, matDarkWood));
  ridgeMesh.position.set(0, L.apexY + 0.006 * S, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.082 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.012 * S, L.frameThick * 2.30, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hx = sx * (L.boardW * 0.34);
    const barrel = markNamedPart(makeMesh(`apex_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.apexY + 0.022 * S, 0);
    animGroup.add(barrel);

    const strap = makeMesh(`apex_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.apexY + 0.018 * S, 0);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // Side folding brass spreader stays bridging front & rear legs
  const stayY = L.apexY * 0.36;
  const stayDrop = L.apexY - stayY;
  const stayHalfZ = L.apexHalfGap + stayDrop * Math.tan(L.tiltRad);
  const stayPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 8);
  for (const sx of [-1, 1]) {
    const stayX = sx * (L.footSpreadX + L.legW * 0.42);
    const staySide = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `spreader_stay_f_${staySide}`,
      [stayX, stayY, stayHalfZ],
      [stayX, stayY + 0.018 * S, 0],
      0.007 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `spreader_stay_b_${staySide}`,
      [stayX, stayY, -stayHalfZ],
      [stayX, stayY + 0.018 * S, 0],
      0.007 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const pin = makeMesh(`spreader_pin_${staySide}`, stayPinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(stayX, stayY + 0.018 * S, 0);
    animGroup.add(pin);
  }
  stayPinGeo.dispose();

  // Asymmetric artisan mini-tag clipped to upper-right front frame corner
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.024 * S], [0.042 * S, 0.024 * S], [0.052 * S, 0], [0.042 * S, -0.024 * S], [-0.042 * S, -0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const tagMesh = markNamedPart(makeMesh('special_corner_tag', tagGeo, matEnamel));
  tagMesh.position.set(-L.boardW * 0.34, -0.042 * S, L.frameThick * 0.5 + 0.008 * S);
  tagMesh.rotation.z = 0.14 + (rand() - 0.5) * 0.04;
  frontLeaf.add(tagMesh);
  tagGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const clipMesh = makeMesh('special_tag_clip', clipGeo, matBrass);
  clipMesh.position.set(-L.boardW * 0.34, -0.016 * S, L.frameThick * 0.5 + 0.006 * S);
  frontLeaf.add(clipMesh);
  clipGeo.dispose();

  // Optional front chalk tray with colorful chalk sticks & felt eraser
  if (L.hasChalkTray) {
    const trayW = L.boardW - L.frameBorder * 1.1;
    const trayD = 0.068 * S;
    const trayH = 0.020 * S;

    const trayBaseGeo = makeRoundedBox(trayW, trayH, trayD, 0.006 * S, 2, L.smoothVal);
    const trayBase = markNamedPart(makeMesh('chalk_tray_ledge', trayBaseGeo, matWood));
    trayBase.position.set(0, L.trayLocalY, L.frameThick * 0.5 + trayD * 0.42);
    trayBase.rotation.x = L.tiltRad;
    frontLeaf.add(trayBase);
    trayBaseGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.008 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    const lipMesh = makeMesh('chalk_tray_lip', lipGeo, matBrass);
    lipMesh.position.set(0, 0.010 * S, trayD * 0.45);
    trayBase.add(lipMesh);
    lipGeo.dispose();

    const rChalk = 0.0075 * S;
    const chalkGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.072 * S, 8);
    const chalkSpecs = [
      ['chalk_stick_1', -trayW * 0.24, 0.012 * S, 0.08, matChalkWhite],
      ['chalk_stick_2', -trayW * 0.08, -0.006 * S, -0.14, matChalkWarm],
      ['chalk_stick_3', -trayW * 0.16, 0.018 * S, 0.22, matChalkWhite]
    ];
    for (const [cName, cx, cz, rotY, cMat] of chalkSpecs) {
      const stick = makeMesh(cName, chalkGeo, cMat);
      stick.rotation.set(0, rotY + (rand() - 0.5) * 0.08, Math.PI * 0.5);
      stick.position.set(cx, trayH * 0.5 + rChalk * 0.85, cz);
      trayBase.add(stick);
    }
    chalkGeo.dispose();

    const eraserWoodGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    const eraserWood = markNamedPart(makeMesh('chalk_eraser_handle', eraserWoodGeo, matDarkWood));
    eraserWood.position.set(trayW * 0.22, trayH * 0.5 + 0.020 * S, 0.004 * S);
    eraserWood.rotation.y = -0.12 + (rand() - 0.5) * 0.06;
    trayBase.add(eraserWood);
    eraserWoodGeo.dispose();

    const eraserFeltGeo = makeRoundedBox(0.084 * S, 0.014 * S, 0.034 * S, 0.003 * S, 1, 2.2);
    const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matFelt);
    eraserFelt.position.set(0, -0.013 * S, 0);
    eraserWood.add(eraserFelt);
    eraserFeltGeo.dispose();
  }

  // Optional brass gooseneck cafe lamp + header crest banner
  let topSocketY = L.apexY + 0.026 * S;
  if (L.hasHeaderLamp) {
    const crestW = L.boardW * 0.72;
    const crestH = 0.095 * S;
    const crestY = L.apexY + 0.020 * S + crestH * 0.5;
    topSocketY = crestY + crestH * 0.5 + 0.012 * S;

    const crestGeo = makeRoundedBox(crestW, crestH, 0.030 * S, 0.010 * S, 2, L.smoothVal);
    const crestMesh = markNamedPart(makeMesh('cafe_header_crest', crestGeo, matDarkWood));
    crestMesh.position.set(0, crestY, 0);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    mountSurfaceDecal('cafe_header_banner', crestMesh, matHeaderDecal, [crestW * 0.88, crestH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    // Turned brass finials flanking header crest
    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.016 * S, 0.016 * S],
      [0.009 * S, 0.028 * S],
      [0.017 * S, 0.044 * S],
      [0.012 * S, 0.058 * S],
      [0, 0.066 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`crest_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.position.set(sx * (crestW * 0.5 + 0.028 * S), L.apexY + 0.018 * S, 0);
      animGroup.add(finial);
    }
    finialGeo.dispose();

    // Gooseneck brass lamp arm arching forward over front chalkboard
    const armPts = [
      [0, crestY + 0.010 * S, 0.010 * S],
      [0, crestY + 0.115 * S, 0.045 * S],
      [0, crestY + 0.145 * S, 0.155 * S],
      [0, crestY + 0.112 * S, 0.235 * S],
      [0, crestY + 0.068 * S, 0.252 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.010 * S], 16, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lamp_gooseneck_arm', armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lampHeadY = crestY + 0.068 * S;
    const lampHeadZ = 0.252 * S;
    const lampGroup = markNamedPart(makeGroup('header_lamp_head'));
    lampGroup.position.set(0, lampHeadY, lampHeadZ);
    lampGroup.rotation.x = 0.26;
    animGroup.add(lampGroup);

    const shadeGeo = makeLatheProfile([
      [0, 0.022 * S],
      [0.022 * S, 0.022 * S],
      [0.036 * S, 0.004 * S],
      [0.072 * S, -0.034 * S],
      [0.088 * S, -0.056 * S],
      [0.082 * S, -0.060 * S],
      [0.062 * S, -0.036 * S],
      [0.026 * S, -0.004 * S],
      [0, -0.004 * S]
    ], 18);
    const shadeMesh = markNamedPart(makeMesh('lamp_enamel_shade', shadeGeo, matEnamel));
    lampGroup.add(shadeMesh);
    shadeGeo.dispose();

    const rBulb = 0.026 * S;
    const bulbMesh = markNamedPart(makeMesh('lamp_warm_bulb', new THREE.SphereGeometry(rBulb, 12, 10), matBulb, false));
    bulbMesh.position.set(0, -0.034 * S, 0);
    lampGroup.add(bulbMesh);

    const glassDomeGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
    const glassDome = makeMesh('lamp_glass_diffuser', glassDomeGeo, matGlass, false);
    glassDome.position.set(0, -0.036 * S, 0);
    lampGroup.add(glassDome);
    glassDomeGeo.dispose();
  }

  rivetGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.apexY - L.panelH * Math.cos(L.tiltRad) + 0.03 * S, L.apexHalfGap + L.panelH * Math.sin(L.tiltRad) + 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cafe_menu_board',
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