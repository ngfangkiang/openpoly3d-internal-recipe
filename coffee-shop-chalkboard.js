// Asset: coffee_shop_chalkboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// A-frame vinyl-chibi cafe sidewalk chalkboard with hinged rear panel, dual-sided 512px chalk menus, overhead bistro string lights, and chalk tray props.
// Rig: hinge_mechanism (lid_pivot at top apex hinge -> lid_open_offset) | Align: bottom-only

export const meta = {
  id: 'coffee_shop_chalkboard',
  name: 'Coffee Shop Chalkboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_sign', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'chalkboard', 'menu', 'signage', 'sidewalk', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex rail center for a small potted plant, cafe bell, or decorative topper',
    slot_1: 'Front chalk tray left slot for chalk box, mini cup, or small prop',
    slot_2: 'Front chalk tray right slot for eraser, coffee cup, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_oak',
      options: ['espresso_oak', 'parisian_bistro', 'matcha_cream']
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.52,
      max: 0.86,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasStringLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTrayProps: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Oak Sidewalk Menu',
      values: {
        colorway: 'espresso_oak',
        boardWidth: 0.66,
        scale: 1.0,
        hasStringLights: true,
        hasChalkTrayProps: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Matcha Easel',
      values: {
        colorway: 'matcha_cream',
        boardWidth: 0.52,
        scale: 0.80,
        hasStringLights: false,
        hasChalkTrayProps: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Parisian Bistro Board',
      values: {
        colorway: 'parisian_bistro',
        boardWidth: 0.86,
        scale: 1.25,
        hasStringLights: true,
        hasChalkTrayProps: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Cafe Lights On',
      values: {
        colorway: 'espresso_oak',
        boardWidth: 0.70,
        scale: 1.05,
        hasStringLights: true,
        hasChalkTrayProps: true,
        openAmount: 0.2,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Open Bistro Stand',
      values: {
        colorway: 'parisian_bistro',
        boardWidth: 0.78,
        scale: 1.0,
        hasStringLights: false,
        hasChalkTrayProps: true,
        openAmount: 0.7,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'cafe_patio_bistro_table',
    'ceramic_espresso_cup',
    'vintage_hanging_cafe_sign',
    'potted_olive_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_oak', 'parisian_bistro', 'matcha_cream'], 'espresso_oak');
  const boardWidth = clamp(options.boardWidth, 0.52, 0.86, 0.66);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasStringLights = options.hasStringLights !== undefined ? Boolean(options.hasStringLights) : true;
  const hasChalkTrayProps = options.hasChalkTrayProps !== undefined ? Boolean(options.hasChalkTrayProps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, boardWidth, scale: scaleVal, hasStringLights, hasChalkTrayProps, openAmount, nightMode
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
    espresso_oak: {
      wood: '#7E5233',
      woodDark: '#593720',
      slate: '#24292E',
      brass: '#D4A24C',
      iron: '#363C44',
      accent: '#C96A3B',
      cream: '#FFF5E4',
      chalkPink: '#F497A9',
      chalkMint: '#8AD6B5',
      chalkGold: '#F7D279',
      glow: '#FFAE42'
    },
    parisian_bistro: {
      wood: '#533425',
      woodDark: '#382217',
      slate: '#1F242B',
      brass: '#E0B252',
      iron: '#2E333B',
      accent: '#C93B4B',
      cream: '#FFF4E2',
      chalkPink: '#F2A3B3',
      chalkMint: '#8FC8D8',
      chalkGold: '#F7D070',
      glow: '#FFA636'
    },
    matcha_cream: {
      wood: '#AE7D4F',
      woodDark: '#7C5633',
      slate: '#22322A',
      brass: '#CFA05E',
      iron: '#3E4648',
      accent: '#5A9A68',
      cream: '#FAF4E6',
      chalkPink: '#F5A69E',
      chalkMint: '#99DBAC',
      chalkGold: '#F6DA84',
      glow: '#FFCC66'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_oak;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const frameH = 1.16 * S;
  const legExt = 0.17 * S;
  const panelH = frameH - legExt;
  const frameThick = 0.044 * S;
  const stileW = 0.054 * S;
  const footPadH = 0.024 * S;
  const tiltRad = 0.21;
  const rearRotX = tiltRad + openAmount * 0.26;
  const apexY = frameH * Math.cos(tiltRad) + footPadH * 0.45;
  const hingeZ = -0.012 * S;
  const stayDrop = frameH * 0.64;
  const trayDrop = panelH + 0.016 * S;
  const trayD = 0.105 * S;
  const trayH = 0.024 * S;
  const L = strictLayout({
    S, boardW, frameH, legExt, panelH, frameThick, stileW, footPadH,
    tiltRad, rearRotX, apexY, hingeZ, stayDrop, trayDrop, trayD, trayH,
    hasStringLights, hasChalkTrayProps
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matSlate = makeMat('mat_board_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.89, metalness: 0.01
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matAccent = makeMat('mat_board_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_board_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.44, metalness: 0.04
  });
  const matChalkPink = makeMat('mat_chalk_pink', 'secondary_trim', {
    color: pal.chalkPink, roughness: 0.86, metalness: 0.0
  });
  const matChalkMint = makeMat('mat_chalk_mint', 'secondary_trim', {
    color: pal.chalkMint, roughness: 0.86, metalness: 0.0
  });
  const matChalkGold = makeMat('mat_chalk_gold', 'secondary_trim', {
    color: pal.chalkGold, roughness: 0.86, metalness: 0.0
  });
  const matBulbGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#FFF7E6', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matBulbCore = makeMat('mat_bulb_core', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.06,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_board_slate) matByName.mat_board_slate.color.set(p.slate);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_accent) matByName.mat_board_accent.color.set(p.accent);
    if (matByName.mat_board_cream) matByName.mat_board_cream.color.set(p.cream);
    if (matByName.mat_chalk_pink) matByName.mat_chalk_pink.color.set(p.chalkPink);
    if (matByName.mat_chalk_mint) matByName.mat_chalk_mint.color.set(p.chalkMint);
    if (matByName.mat_chalk_gold) matByName.mat_chalk_gold.color.set(p.chalkGold);
    if (matByName.mat_bulb_core) {
      matByName.mat_bulb_core.color.set(p.glow);
      setDayEmissive(matByName.mat_bulb_core, p.glow, 0.14);
      setNightEmissive(matByName.mat_bulb_core, p.glow, 1.55);
    }
  });

  const matFrontMenu = makeCanvasDecal('mat_front_menu_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 246, 228, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(247, 210, 121, 0.65)';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.strokeStyle = '#F7D279';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 118, 34, 0, Math.PI, false);
    ctx2d.lineTo(w * 0.5 - 34, 92);
    ctx2d.lineTo(w * 0.5 + 34, 92);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 38, 108, 12, -Math.PI * 0.45, Math.PI * 0.45, false);
    ctx2d.stroke();
    for (const sx of [-14, 0, 14]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + sx, 80);
      ctx2d.quadraticCurveTo(w * 0.5 + sx - 7, 68, w * 0.5 + sx + 2, 56);
      ctx2d.stroke();
    }

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('DAILY BREW', w * 0.5, 200, w - 88);

    ctx2d.fillStyle = '#F7D279';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('~ FRESH ROASTED ~', w * 0.5, 232, w - 96);

    ctx2d.strokeStyle = 'rgba(255, 246, 228, 0.55)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(56, 254);
    ctx2d.lineTo(w - 56, 254);
    ctx2d.stroke();

    const rows = [
      ['ESPRESSO', '$3.50'],
      ['OAT LATTE', '$4.75'],
      ['COLD BREW', '$4.25'],
      ['CROISSANT', '$3.80']
    ];
    ctx2d.font = 'bold 25px sans-serif';
    rows.forEach(([item, price], idx) => {
      const y = 304 + idx * 44;
      ctx2d.textAlign = 'left';
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillText(item, 58, y, 250);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = '#8AD6B5';
      ctx2d.fillText(price, w - 58, y, 120);
    });

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F497A9';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('OPEN NOW', w * 0.5, 466, w - 96);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0 });

  const matRearMenu = makeCanvasDecal('mat_rear_menu_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 246, 228, 0.82)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F7D279';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.fillText('FRESH BAKERY', w * 0.5, 118, w - 88);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PASTRIES & CAKES', w * 0.5, 174, w - 96);

    ctx2d.strokeStyle = '#8AD6B5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 256, 64, 34, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 26, 226);
    ctx2d.lineTo(w * 0.5 - 16, 286);
    ctx2d.moveTo(w * 0.5 + 26, 226);
    ctx2d.lineTo(w * 0.5 + 16, 286);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FREE WI-FI', w * 0.5, 356, w - 96);

    ctx2d.fillStyle = '#F497A9';
    ctx2d.font = 'bold 32px Georgia, serif';
    ctx2d.fillText('COME ON IN!', w * 0.5, 424, w - 88);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0 });

  const legGeo = makeRoundedBox(L.stileW, L.legExt + 0.045 * S, L.frameThick * 0.94, 0.008 * S, 1, smoothVal);
  const footCapGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, L.footPadH * 0.45],
    [0.023 * S, L.footPadH],
    [0, L.footPadH]
  ], 10);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, L.frameThick + 0.012 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const crossRailGeo = makeRoundedBox(L.boardW - L.stileW * 1.4, 0.036 * S, L.frameThick * 0.62, 0.006 * S, 1, smoothVal);

  const buildBoardPanel = (prefix, host, faceDir, decalMat) => {
    const frameGeo = makeRecessedPanel(L.boardW, L.panelH, L.frameThick, L.stileW, 0.014 * S, 0.009 * S, {
      upAxis: faceDir > 0 ? '+z' : '-z'
    });
    const frameMesh = markNamedPart(makeMesh(`${prefix}_frame`, frameGeo, matWood));
    frameMesh.position.set(0, -L.panelH * 0.5, 0);
    host.add(frameMesh);
    frameGeo.dispose();

    const slateW = L.boardW - L.stileW * 1.94;
    const slateH = L.panelH - L.stileW * 1.94;
    const slateGeo = makeRoundedBox(slateW, slateH, 0.012 * S, 0.003 * S, 1, 2.4);
    const slateMesh = markNamedPart(makeMesh(`${prefix}_slate`, slateGeo, matSlate));
    slateMesh.position.set(0, -L.panelH * 0.5, faceDir * (L.frameThick * 0.5 - 0.012 * S));
    host.add(slateMesh);
    slateGeo.dispose();

    const innerRimGeo = makeRoundedBox(slateW + 0.012 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (const sy of [-1, 1]) {
      const trim = makeMesh(`${prefix}_trim_${sy > 0 ? 't' : 'b'}`, innerRimGeo, matWoodDark);
      trim.position.set(0, -L.panelH * 0.5 + sy * (slateH * 0.5 + 0.004 * S), faceDir * (L.frameThick * 0.5 - 0.005 * S));
      host.add(trim);
    }
    innerRimGeo.dispose();

    mountSurfaceDecal(`${prefix}_menu_decal`, slateMesh, decalMat, [slateW * 0.94, slateH * 0.94], {
      face: faceDir > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: host
    });

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const legX = sx * (L.boardW * 0.5 - L.stileW * 0.5);

      const leg = makeMesh(`${prefix}_leg_${sideTag}`, legGeo, matWoodDark);
      leg.position.set(legX, -L.panelH - L.legExt * 0.5 + 0.018 * S, 0);
      host.add(leg);

      const foot = makeMesh(`${prefix}_foot_${sideTag}`, footCapGeo, matIron);
      foot.position.set(legX, -L.frameH - L.footPadH * 0.45, 0);
      host.add(foot);

      for (const sy of [-1, 1]) {
        const cy = sy > 0 ? -0.024 * S : -L.panelH + 0.024 * S;
        const bracket = makeMesh(`${prefix}_corner_${sideTag}_${sy > 0 ? 't' : 'b'}`, cornerBracketGeo, matBrass);
        bracket.position.set(sx * (L.boardW * 0.5 - 0.024 * S), cy, 0);
        host.add(bracket);

        const rivet = makeMesh(`${prefix}_rivet_${sideTag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boardW * 0.5 - 0.026 * S), cy, faceDir * (L.frameThick * 0.5 + 0.008 * S));
        host.add(rivet);
      }
    }

    const rail = makeMesh(`${prefix}_cross_rail`, crossRailGeo, matWoodDark);
    rail.position.set(0, -L.panelH - L.legExt * 0.48, 0);
    host.add(rail);

    return { frameMesh, slateMesh };
  };

  // Front standing panel
  const frontGroup = markNamedPart(makeGroup('front_panel_group'));
  frontGroup.position.set(0, L.apexY, 0.012 * S);
  frontGroup.rotation.x = -L.tiltRad;
  animGroup.add(frontGroup);
  buildBoardPanel('front', frontGroup, 1, matFrontMenu);

  // Arched wooden cafe header crest on front top rail
  const crestW = L.boardW * 0.62;
  const crestH = 0.095 * S;
  const crestPts = [
    [-crestW * 0.5, 0],
    [-crestW * 0.42, crestH * 0.65],
    [-crestW * 0.18, crestH * 0.96],
    [0, crestH],
    [crestW * 0.18, crestH * 0.96],
    [crestW * 0.42, crestH * 0.65],
    [crestW * 0.5, 0]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.frameThick * 0.72, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('cafe_header_crest', crestGeo, matWood));
  crestMesh.position.set(0, -0.010 * S, 0);
  frontGroup.add(crestMesh);
  crestGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.034 * S, 0.008 * S],
    [0.026 * S, 0.015 * S],
    [0, 0.016 * S]
  ], 14);
  const medallion = markNamedPart(makeMesh('cafe_brass_medallion', medallionGeo, matBrass));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, crestH * 0.46, L.frameThick * 0.36);
  frontGroup.add(medallion);
  medallionGeo.dispose();

  // Hinged rear panel (lid_pivot at upper-rear apex)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.apexY, L.hingeZ], {
    role: 'easel_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 32] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [L.rearRotX, 0, 0] });
  buildBoardPanel('rear', lidOffset, -1, matRearMenu);

  // Top brass barrel hinges bridging front & rear panels
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.013 * S, -0.028 * S],
    [0.015 * S, -0.020 * S],
    [0.015 * S, 0.020 * S],
    [0.013 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.052 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hx = sx * L.boardW * 0.33;
    const tag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`apex_hinge_barrel_${tag}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.apexY + 0.006 * S, 0);
    animGroup.add(barrel);

    const strap = makeMesh(`apex_hinge_strap_${tag}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.apexY + 0.002 * S, 0);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // Side brass folding stay-struts bridging front & rear legs dynamically at any openAmount
  const stayPinGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const pFrontY = L.apexY - L.stayDrop * Math.cos(L.tiltRad);
  const pFrontZ = 0.012 * S + L.stayDrop * Math.sin(L.tiltRad);
  const pRearY = L.apexY - L.stayDrop * Math.cos(L.rearRotX);
  const pRearZ = L.hingeZ - L.stayDrop * Math.sin(L.rearRotX);
  const midStayY = (pFrontY + pRearY) * 0.5 + 0.014 * S;
  const midStayZ = (pFrontZ + pRearZ) * 0.5;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stayX = sx * (L.boardW * 0.5 - L.stileW * 0.12);
    makeStrutBetween(`side_stay_front_${tag}`, [stayX, pFrontY, pFrontZ], [stayX, midStayY, midStayZ], 0.0065 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`side_stay_rear_${tag}`, [stayX, midStayY, midStayZ], [stayX, pRearY, pRearZ], 0.0065 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    const pin = makeMesh(`side_stay_pin_${tag}`, stayPinGeo, matIron);
    pin.position.set(stayX, midStayY, midStayZ);
    animGroup.add(pin);
  }
  stayPinGeo.dispose();

  // Structure knob 1: Overhead bistro string lights arch
  if (L.hasStringLights) {
    const archHalfW = L.boardW * 0.44;
    const archH = 0.20 * S;
    const armPts = [
      [-archHalfW, -0.02 * S, 0],
      [-archHalfW - 0.02 * S, archH * 0.65, 0.02 * S],
      [-archHalfW * 0.72, archH, 0.04 * S],
      [0, archH + 0.025 * S, 0.05 * S],
      [archHalfW * 0.72, archH, 0.04 * S],
      [archHalfW + 0.02 * S, archH * 0.65, 0.02 * S],
      [archHalfW, -0.02 * S, 0]
    ];
    const archGeo = makeTaperedTube(armPts, 0.0085 * S, 20, 8, { capEnds: true });
    const archMesh = markNamedPart(makeMesh('bistro_light_arch', archGeo, matIron));
    frontGroup.add(archMesh);
    archGeo.dispose();

    const cordPts = [
      [-archHalfW * 0.78, archH * 0.94, 0.038 * S],
      [-archHalfW * 0.40, archH * 0.80, 0.048 * S],
      [0, archH * 0.74, 0.054 * S],
      [archHalfW * 0.40, archH * 0.80, 0.048 * S],
      [archHalfW * 0.78, archH * 0.94, 0.038 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 16, 6, { capEnds: true });
    const cordMesh = makeMesh('bistro_light_cord', cordGeo, matIron);
    frontGroup.add(cordMesh);
    cordGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.011 * S, -0.016 * S],
      [0.008 * S, -0.018 * S],
      [0, -0.018 * S]
    ], 10);
    const bulbGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
    const coreGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    const bulbCount = 5;
    for (let bi = 0; bi < bulbCount; bi++) {
      const u = (bi / (bulbCount - 1)) * 2 - 1;
      const bx = u * archHalfW * 0.72;
      const sag = (1 - u * u) * 0.042 * S;
      const by = archH * 0.94 - sag;
      const bz = 0.042 * S + (1 - u * u) * 0.012 * S;

      const cap = makeMesh(`string_bulb_cap_${bi + 1}`, capGeo, matBrass);
      cap.position.set(bx, by, bz);
      frontGroup.add(cap);

      const core = makeMesh(`string_bulb_core_${bi + 1}`, coreGeo, matBulbCore, false);
      core.position.set(bx, by - 0.031 * S, bz);
      frontGroup.add(core);

      const glass = makeMesh(`string_bulb_glass_${bi + 1}`, bulbGeo, matBulbGlass, false);
      glass.position.set(bx, by - 0.031 * S, bz);
      frontGroup.add(glass);
    }
    capGeo.dispose();
    bulbGeo.dispose();
    coreGeo.dispose();
  }

  // Structure knob 2: Front level chalk tray + chalk sticks + wooden eraser + mini coffee cup
  const trayYLocal = -L.trayDrop;
  const trayZLocal = L.frameThick * 0.5 + L.trayD * 0.44;
  if (L.hasChalkTrayProps) {
    const trayGroup = markNamedPart(makeGroup('chalk_tray_group'));
    trayGroup.position.set(0, trayYLocal, trayZLocal);
    trayGroup.rotation.x = L.tiltRad;
    frontGroup.add(trayGroup);

    const trayW = L.boardW - L.stileW * 0.9;
    const trayShelfGeo = makeRoundedBox(trayW, L.trayH, L.trayD, 0.006 * S, 1, smoothVal);
    const trayShelf = markNamedPart(makeMesh('chalk_tray_shelf', trayShelfGeo, matWood));
    trayGroup.add(trayShelf);
    trayShelfGeo.dispose();

    const lipGeo = makeRoundedBox(trayW, 0.018 * S, 0.012 * S, 0.003 * S, 1, smoothVal);
    const lip = makeMesh('chalk_tray_lip', lipGeo, matWoodDark);
    lip.position.set(0, L.trayH * 0.5 + 0.004 * S, L.trayD * 0.5 - 0.007 * S);
    trayGroup.add(lip);
    lipGeo.dispose();

    const trayBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.042 * S, L.trayD * 0.72, 0.003 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const tb = makeMesh(`tray_bracket_${sx > 0 ? 'l' : 'r'}`, trayBracketGeo, matBrass);
      tb.position.set(sx * trayW * 0.36, -L.trayH * 0.5 - 0.014 * S, -0.014 * S);
      trayGroup.add(tb);
    }
    trayBracketGeo.dispose();

    // 3 pastel chalk sticks on left side of tray
    const rChalk = 0.0075 * S;
    const chalkGeo = makeLatheProfile([
      [0, -0.036 * S],
      [rChalk, -0.036 * S],
      [rChalk, 0.036 * S],
      [0, 0.036 * S]
    ], 8);
    const chalkSpecs = [
      { id: 'pink', mat: matChalkPink, x: -trayW * 0.28, z: -0.012 * S, ry: 0.08 + (rand() - 0.5) * 0.08 },
      { id: 'mint', mat: matChalkMint, x: -trayW * 0.22, z: 0.010 * S, ry: -0.14 + (rand() - 0.5) * 0.08 },
      { id: 'gold', mat: matChalkGold, x: -trayW * 0.14, z: -0.004 * S, ry: 0.22 + (rand() - 0.5) * 0.08 }
    ];
    for (const c of chalkSpecs) {
      const ch = makeMesh(`chalk_stick_${c.id}`, chalkGeo, c.mat);
      ch.rotation.set(0, c.ry, Math.PI * 0.5);
      ch.position.set(c.x, L.trayH * 0.5 + rChalk * 0.92, c.z);
      trayGroup.add(ch);
    }
    chalkGeo.dispose();

    // Wooden-backed felt chalkboard eraser in center
    const eraserWoodGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.040 * S, 0.005 * S, 1, smoothVal);
    const eraserFeltGeo = makeRoundedBox(0.092 * S, 0.012 * S, 0.038 * S, 0.003 * S, 1, 2.2);
    const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matAccent);
    eraserFelt.position.set(0.015 * S, L.trayH * 0.5 + 0.006 * S, 0.002 * S);
    eraserFelt.rotation.y = -0.08;
    trayGroup.add(eraserFelt);
    const eraserWood = markNamedPart(makeMesh('chalk_eraser_handle', eraserWoodGeo, matWoodDark));
    eraserWood.position.set(0.015 * S, L.trayH * 0.5 + 0.021 * S, 0.002 * S);
    eraserWood.rotation.y = -0.08;
    trayGroup.add(eraserWood);
    eraserWoodGeo.dispose();
    eraserFeltGeo.dispose();

    // Miniature vinyl-chibi takeaway coffee cup on right side of tray
    const cupX = trayW * 0.30;
    const cupBaseY = L.trayH * 0.5;
    const cupBodyGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.031 * S, 0.082 * S],
      [0, 0.082 * S]
    ], 12);
    const cupSleeveGeo = makeLatheProfile([
      [0, 0.024 * S],
      [0.0275 * S, 0.024 * S],
      [0.030 * S, 0.058 * S],
      [0, 0.058 * S]
    ], 12);
    const cupLidGeo = makeLatheProfile([
      [0, 0.078 * S],
      [0.034 * S, 0.078 * S],
      [0.035 * S, 0.088 * S],
      [0.030 * S, 0.098 * S],
      [0.026 * S, 0.102 * S],
      [0, 0.102 * S]
    ], 12);
    const cupBody = markNamedPart(makeMesh('cafe_takeaway_cup', cupBodyGeo, matCream));
    cupBody.position.set(cupX, cupBaseY, 0);
    trayGroup.add(cupBody);
    const cupSleeve = makeMesh('cafe_cup_sleeve', cupSleeveGeo, matAccent);
    cupSleeve.position.set(cupX, cupBaseY, 0);
    trayGroup.add(cupSleeve);
    const cupLid = makeMesh('cafe_cup_lid', cupLidGeo, matWoodDark);
    cupLid.position.set(cupX, cupBaseY, 0);
    trayGroup.add(cupLid);
    cupBodyGeo.dispose();
    cupSleeveGeo.dispose();
    cupLidGeo.dispose();
  }

  legGeo.dispose();
  footCapGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();
  crossRailGeo.dispose();

  // Sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.apexY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', frontGroup, [-L.boardW * 0.24, trayYLocal + L.trayH * 0.5, trayZLocal], [L.tiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', frontGroup, [L.boardW * 0.24, trayYLocal + L.trayH * 0.5, trayZLocal], [L.tiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(frontGroup, {
    name: 'col_chalkboard_front',
    type: 'box',
    parentNode: frontGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_chalkboard_rear',
    type: 'box',
    parentNode: lidOffset,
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