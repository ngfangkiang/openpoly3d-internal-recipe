// Asset: pool_ball_rack | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized wooden billiard triangle/diamond rack with racked numbered phenolic balls,
// optional tournament baize display mat, cue ball, chalk cube, and liftable rack slide.

export const meta = {
  id: 'pool_ball_rack',
  name: 'Pool Ball Rack',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_minigame', 'liftable_rack', 'customizable_colorway'],
  sceneTags: ['billiards', 'pool', 'tabletop', 'minigame', 'lounge', 'bar', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cue_ball_spot: 'Front apex break spot for placing the cue ball or aim signifier',
    chalk_slot: 'Side resting spot for billiard chalk cube or small tabletop prop',
    top_stack: 'Center top above the racked balls for a game status icon or trophy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_club',
      options: ['mahogany_club', 'walnut_brass', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.056,
      max: 0.084,
      step: 0.004
    },
    rackStyle: {
      type: 'select',
      group: 'structure',
      default: 'eight_ball_15',
      options: ['eight_ball_15', 'nine_ball_9', 'empty_frame']
    },
    hasChalkAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rackLift: {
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
      label: 'Classic 8-Ball Club Rack',
      values: {
        colorway: 'mahogany_club',
        accentColor: '',
        ballDiameter: 0.068,
        rackStyle: 'eight_ball_15',
        hasChalkAndTray: true,
        rackLift: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact 9-Ball Diamond',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        ballDiameter: 0.058,
        rackStyle: 'nine_ball_9',
        hasChalkAndTray: false,
        rackLift: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Tournament Break',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        ballDiameter: 0.082,
        rackStyle: 'eight_ball_15',
        hasChalkAndTray: true,
        rackLift: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Arcade Lounge',
      values: {
        colorway: 'neon_arcade',
        accentColor: '#00E5FF',
        ballDiameter: 0.070,
        rackStyle: 'eight_ball_15',
        hasChalkAndTray: true,
        rackLift: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Empty Wooden Triangle',
      values: {
        colorway: 'mahogany_club',
        accentColor: '#FF9E2C',
        ballDiameter: 0.072,
        rackStyle: 'empty_frame',
        hasChalkAndTray: false,
        rackLift: 0.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'billiard_cue_stand',
    'chalk_cube_and_bridge',
    'pub_pool_table',
    'dartboard_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_club', 'walnut_brass', 'neon_arcade'], 'mahogany_club');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.056, 0.084, 0.068);
  const rackStyle = pick(options.rackStyle, ['eight_ball_15', 'nine_ball_9', 'empty_frame'], 'eight_ball_15');
  const hasChalkAndTray = options.hasChalkAndTray !== undefined ? Boolean(options.hasChalkAndTray) : true;
  const rackLift = clamp(options.rackLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, rackStyle, hasChalkAndTray, rackLift, nightMode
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
    mahogany_club: {
      wood: '#7A3E24',
      woodDark: '#4F2515',
      metal: '#D4A24C',
      felt: '#266B45',
      chalk: '#2E78C9',
      inlay: '#FF9E2C'
    },
    walnut_brass: {
      wood: '#6B4C35',
      woodDark: '#422E20',
      metal: '#E0B45A',
      felt: '#1F5C4A',
      chalk: '#3588D6',
      inlay: '#FFD166'
    },
    neon_arcade: {
      wood: '#2F3645',
      woodDark: '#1E232E',
      metal: '#B8C4D0',
      felt: '#1B3A5C',
      chalk: '#00B8D4',
      inlay: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_club;
  const inlayHex = resolveHex(accentColor, pal.inlay);

  const rBall = ballDiameter * 0.5;
  const pitch = ballDiameter + 0.0008;
  const rowStep = pitch * Math.sqrt(3) * 0.5;
  const innerGap = 0.0028;
  const frameH = ballDiameter * 0.72;
  const frameWall = Math.max(0.016, ballDiameter * 0.28);
  const rCorner = frameWall * 0.68;
  const rRivet = Math.max(0.0038, frameWall * 0.22);
  const rInlay = Math.max(0.0052, frameWall * 0.30);
  const matH = hasChalkAndTray ? 0.016 : 0;
  const matTopY = matH;
  const maxLiftY = ballDiameter * 1.45;

  const isDiamond = rackStyle === 'nine_ball_9';
  const triInnerApothem = (4 / 3) * rowStep + rBall + innerGap;
  const triMidApothem = triInnerApothem + frameWall * 0.5;
  const triMidR = 2 * triMidApothem;

  const diaInnerD = rowStep + rBall + innerGap;
  const diaMidD = diaInnerD + frameWall * 0.5;
  const diaHalfZ = 2 * diaMidD;
  const diaHalfX = (2 / Math.sqrt(3)) * diaMidD;

  const rackHalfW = isDiamond ? (diaHalfX + rCorner) : (triMidR * Math.sqrt(3) * 0.5 + rCorner);
  const rackFrontZ = isDiamond ? (diaHalfZ + rCorner) : (triMidR + rCorner);
  const rackRearZ = isDiamond ? (diaHalfZ + rCorner) : (triMidApothem + frameWall * 0.5);

  const matW = rackHalfW * 2 + ballDiameter * 2.1;
  const matD = (rackFrontZ + rackRearZ) + ballDiameter * 1.7;
  const matCenterZ = (rackFrontZ - rackRearZ) * 0.5;
  const chalkSize = ballDiameter * 0.48;
  const chalkX = -(rackHalfW * 0.76 + chalkSize * 1.15);
  const chalkZ = rackFrontZ * 0.42;
  const cueBallX = rackHalfW * 0.76 + rBall * 1.45;
  const cueBallZ = rackFrontZ * 0.48;

  const L = strictLayout({
    ballDiameter, rBall, pitch, rowStep, innerGap,
    frameH, frameWall, rCorner, rRivet, rInlay,
    matH, matTopY, maxLiftY,
    triInnerApothem, triMidApothem, triMidR,
    diaInnerD, diaMidD, diaHalfZ, diaHalfX,
    rackHalfW, rackFrontZ, rackRearZ,
    matW, matD, matCenterZ,
    chalkSize, chalkX, chalkZ, cueBallX, cueBallZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matFelt = makeMat('mat_baize_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matChalk = makeMat('mat_chalk_powder', 'stone_mineral', {
    color: pal.chalk,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matChalkWrap = makeMat('mat_chalk_wrap', 'secondary_trim', {
    color: '#EDE4D3',
    roughness: 0.80,
    metalness: 0.0
  });
  const matInlay = makeMat('mat_rack_inlay', 'emissive_core', {
    color: inlayHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: inlayHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: inlayHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: inlayHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_club;
    const iHex = rHex(applied.accentColor, p.inlay);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_baize_felt) matByName.mat_baize_felt.color.set(p.felt);
    if (matByName.mat_chalk_powder) matByName.mat_chalk_powder.color.set(p.chalk);
    if (matByName.mat_rack_inlay) {
      matByName.mat_rack_inlay.color.set(iHex);
      setDayEmissive(matByName.mat_rack_inlay, iHex, 0.16);
      setNightEmissive(matByName.mat_rack_inlay, iHex, 1.35);
    }
  });

  // ---- 1. Optional Tournament Baize Display Mat, Cue Ball & Chalk Cube ----
  if (hasChalkAndTray) {
    const feltGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.006, 2, smoothVal);
    const feltMesh = markNamedPart(makeMesh('baize_display_mat', feltGeo, matFelt));
    feltMesh.position.set(0, L.matH * 0.5, L.matCenterZ);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const trimH = L.matH * 0.82;
    const trimT = 0.014;
    const trimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(trimT, trimH, L.matD + trimT * 0.4, 0.004, 1, 2.5));
    const trimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW + trimT * 1.4, trimH, trimT, 0.004, 1, 2.5));
    for (const [idx, sx] of [-1, 1].entries()) {
      const sideTrim = makeMesh(`mat_trim_side_${idx + 1}`, trimLRGeo, matWoodDark);
      sideTrim.position.set(sx * (L.matW * 0.5 + trimT * 0.35), trimH * 0.5, L.matCenterZ);
      animGroup.add(sideTrim);
    }
    for (const [idx, sz] of [-1, 1].entries()) {
      const fbTrim = makeMesh(`mat_trim_end_${idx + 1}`, trimFBGeo, matWoodDark);
      fbTrim.position.set(0, trimH * 0.5, L.matCenterZ + sz * (L.matD * 0.5 + trimT * 0.35));
      animGroup.add(fbTrim);
    }
    trimLRGeo.dispose();
    trimFBGeo.dispose();

    const cornerTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, trimH + 0.004, 0.028, 0.004, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tab = makeMesh(`mat_brass_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTabGeo, matMetal);
        tab.position.set(
          sx * (L.matW * 0.5 + trimT * 0.25),
          (trimH + 0.004) * 0.5,
          L.matCenterZ + sz * (L.matD * 0.5 + trimT * 0.25)
        );
        animGroup.add(tab);
      }
    }
    cornerTabGeo.dispose();

    const breakStripGeo = makeRoundedBox(L.matW * 0.56, 0.003, 0.008, 0.0012, 1, 2.4);
    const breakStrip = makeMesh('mat_break_line_glow', breakStripGeo, matInlay, false);
    breakStrip.position.set(0, L.matTopY + 0.0012, L.matCenterZ + L.matD * 0.44);
    animGroup.add(breakStrip);
    breakStripGeo.dispose();

    const matSpotDecal = makeCanvasDecal('mat_foot_spot_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.85)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.78, metalness: 0.0 });
    const apexSpotZ = isDiamond ? (2 * L.rowStep) : ((8 / 3) * L.rowStep);
    mountSurfaceDecal('baize_foot_spot', feltMesh, matSpotDecal, [L.ballDiameter * 0.62, L.ballDiameter * 0.62], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, -(apexSpotZ - L.matCenterZ)],
      surfaceOffset: 0.0025,
      parent: animGroup
    });

    // Cue Ball (ivory phenolic with subtle red pro-cup spots)
    const matCueBall = makeCanvasDecal('mat_cue_ball', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF8EB';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D63A3A';
      for (const [ux, uy] of [[0.25, 0.5], [0.75, 0.5], [0.5, 0.25], [0.5, 0.75]]) {
        ctx2d.beginPath();
        ctx2d.arc(w * ux, h * uy, w * 0.022, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 128, roughness: 0.11, metalness: 0.08, transparent: false, polygonOffset: false });
    const cueBallGeo = new THREE.SphereGeometry(L.rBall, lodSeg(18, 12), lodSeg(12, 8));
    const cueBallMesh = markNamedPart(makeMesh('cue_ball', cueBallGeo, matCueBall));
    cueBallMesh.position.set(L.cueBallX, L.matTopY + L.rBall, L.cueBallZ);
    cueBallMesh.rotation.set(0.25, 0.4, -0.15);
    animGroup.add(cueBallMesh);
    cueBallGeo.dispose();

    // Billiard Chalk Cube (recessed top cavity + paper wrap + side label)
    const chalkGroup = makeOffsetGroup(animGroup, 'chalk_cube_group', {
      rot: [0, 0.42, 0],
      pos: [L.chalkX, L.matTopY, L.chalkZ]
    });
    const chalkBodyGeo = makeRecessedPanel(
      L.chalkSize, L.chalkSize, L.chalkSize,
      L.chalkSize * 0.18, L.chalkSize * 0.28, 0.003,
      { upAxis: '+y' }
    );
    const chalkBody = markNamedPart(makeMesh('chalk_cube', chalkBodyGeo, matChalk));
    chalkBody.position.set(0, L.chalkSize * 0.5, 0);
    chalkGroup.add(chalkBody);
    chalkBodyGeo.dispose();

    const wrapGeo = makeRoundedBox(L.chalkSize + 0.0024, L.chalkSize * 0.68, L.chalkSize + 0.0024, 0.0028, 1, 2.5);
    const wrapMesh = makeMesh('chalk_paper_wrap', wrapGeo, matChalkWrap);
    wrapMesh.position.set(0, L.chalkSize * 0.38, 0);
    chalkGroup.add(wrapMesh);
    wrapGeo.dispose();

    const matChalkLabel = makeCanvasDecal('mat_chalk_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E4E8C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLUB', w * 0.5, h * 0.36, w - 28);
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('CHALK', w * 0.5, h * 0.68, w - 28);
    }, { width: 128, height: 96, roughness: 0.72, metalness: 0.0 });
    mountSurfaceDecal('chalk_front_label', wrapMesh, matChalkLabel, [L.chalkSize * 0.82, L.chalkSize * 0.54], {
      face: '+z',
      surfaceOffset: 0.0022,
      parent: chalkGroup
    });
  }

  // ---- 2. Racked Numbered Billiard Balls (15-Ball or 9-Ball) ----
  const BALL_COLORS = {
    1: '#F2C94C',
    2: '#2F6FD6',
    3: '#D63A3A',
    4: '#7B42BC',
    5: '#F27D26',
    6: '#2E8B57',
    7: '#8B2635',
    8: '#1E2229',
    9: '#F2C94C',
    10: '#2F6FD6',
    11: '#D63A3A',
    12: '#7B42BC',
    13: '#F27D26',
    14: '#2E8B57',
    15: '#8B2635'
  };

  function makeBallMaterial(num) {
    const hex = BALL_COLORS[num] || '#F2C94C';
    const isStripe = num >= 9;
    return makeCanvasDecal(`mat_pool_ball_${num}`, (ctx2d, w, h) => {
      if (isStripe) {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = hex;
        ctx2d.fillRect(0, h * 0.24, w, h * 0.52);
      } else {
        ctx2d.fillStyle = hex;
        ctx2d.fillRect(0, 0, w, h);
      }
      for (const cx of [w * 0.25, w * 0.75]) {
        ctx2d.fillStyle = '#FFF8EE';
        ctx2d.beginPath();
        ctx2d.arc(cx, h * 0.5, h * 0.21, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#1E2229';
        ctx2d.lineWidth = 2;
        ctx2d.stroke();
        ctx2d.fillStyle = '#181B20';
        ctx2d.font = `bold ${num >= 10 ? 22 : 26}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(num), cx, h * 0.51, h * 0.34);
      }
    }, { width: 256, height: 128, roughness: 0.12, metalness: 0.08, transparent: false, polygonOffset: false });
  }

  if (rackStyle !== 'empty_frame') {
    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(18, 12), lodSeg(12, 8));
    const placements = [];

    if (rackStyle === 'eight_ball_15') {
      const rows = [
        [1],
        [9, 2],
        [3, 8, 10],
        [11, 4, 12, 5],
        [6, 13, 7, 14, 15]
      ];
      const apexZ = (8 / 3) * L.rowStep;
      for (let r = 0; r < rows.length; r++) {
        const rowBalls = rows[r];
        for (let c = 0; c < rowBalls.length; c++) {
          const bx = (c - r * 0.5) * L.pitch;
          const bz = apexZ - r * L.rowStep;
          placements.push({ num: rowBalls[c], x: bx, z: bz });
        }
      }
    } else if (rackStyle === 'nine_ball_9') {
      const rows = [
        { zOff: 2, nums: [1] },
        { zOff: 1, nums: [2, 3] },
        { zOff: 0, nums: [4, 9, 5] },
        { zOff: -1, nums: [6, 7] },
        { zOff: -2, nums: [8] }
      ];
      for (const rowDef of rows) {
        const count = rowDef.nums.length;
        for (let c = 0; c < count; c++) {
          const bx = (c - (count - 1) * 0.5) * L.pitch;
          const bz = rowDef.zOff * L.rowStep;
          placements.push({ num: rowDef.nums[c], x: bx, z: bz });
        }
      }
    }

    for (const item of placements) {
      const bMat = makeBallMaterial(item.num);
      const bMesh = makeMesh(`pool_ball_${item.num}`, ballGeo, bMat);
      if (item.num === 1 || item.num === 8 || item.num === 9) markNamedPart(bMesh);
      bMesh.position.set(item.x, L.matTopY + L.rBall, item.z);
      bMesh.rotation.set(
        -0.55 + (rand() - 0.5) * 0.35,
        (rand() - 0.5) * 0.65,
        (rand() - 0.5) * 0.25
      );
      animGroup.add(bMesh);
    }
    ballGeo.dispose();
  }

  // ---- 3. Liftable Hardwood Rack Frame (Prismatic Slide Pivot) ----
  const rackLiftPivot = markNamedPart(mountPivotAtLocal('rack_lift_pivot', animGroup, [0, 0, 0], {
    role: 'rack_lift',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxLiftY] },
    defaultOpenRatio: rackLift
  }));
  const rackLiftOffset = makeOffsetGroup(rackLiftPivot, 'rack_lift_offset', {
    pos: [0, rackLift * L.maxLiftY, 0]
  });

  const vertices = isDiamond
    ? [
        [0, L.diaHalfZ],
        [L.diaHalfX, 0],
        [0, -L.diaHalfZ],
        [-L.diaHalfX, 0]
      ]
    : [
        [0, L.triMidR],
        [L.triMidR * Math.sqrt(3) * 0.5, -L.triMidApothem],
        [-L.triMidR * Math.sqrt(3) * 0.5, -L.triMidApothem]
      ];

  const railCenterY = L.matTopY + L.frameH * 0.5;

  // Sculpted Corner Joinery Posts, Brass Caps & Emissive Corner Inlays
  const cornerPostGeo = makeLatheProfile([
    [0, 0],
    [L.rCorner * 0.96, 0],
    [L.rCorner, 0.004],
    [L.rCorner, L.frameH - 0.004],
    [L.rCorner * 0.90, L.frameH + 0.002],
    [0, L.frameH + 0.002]
  ], lodSeg(16, 10));
  const brassCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCorner * 0.84, 0],
    [L.rCorner * 0.88, 0.003],
    [L.rCorner * 0.78, 0.007],
    [0, 0.007]
  ], lodSeg(14, 10)));
  const inlayGeo = new THREE.SphereGeometry(L.rInlay, 10, 8);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < vertices.length; i++) {
    const [vx, vz] = vertices[i];
    const post = makeMesh(`frame_corner_post_${i + 1}`, cornerPostGeo, matWoodDark);
    post.position.set(vx, L.matTopY, vz);
    rackLiftOffset.add(post);

    const cap = makeMesh(`frame_brass_cap_${i + 1}`, brassCapGeo, matMetal);
    cap.position.set(vx, L.matTopY + L.frameH + 0.001, vz);
    rackLiftOffset.add(cap);

    const inlay = makeMesh(`frame_corner_inlay_${i + 1}`, inlayGeo, matInlay, false);
    inlay.position.set(vx, L.matTopY + L.frameH + 0.0075, vz);
    inlay.scale.set(1, 0.55, 1);
    rackLiftOffset.add(inlay);
  }
  cornerPostGeo.dispose();
  brassCapGeo.dispose();
  inlayGeo.dispose();

  // Hardwood Rails, Inner Felt Bumper Strips, Brass Corner Straps & Rivets
  let rearRailMesh = null;
  let rearRailLen = 0;

  for (let i = 0; i < vertices.length; i++) {
    const [ax, az] = vertices[i];
    const [bx, bz] = vertices[(i + 1) % vertices.length];
    const dx = bx - ax;
    const dz = bz - az;
    const edgeLen = Math.hypot(dx, dz);
    const railLen = edgeLen - L.rCorner * 0.85;
    const mx = (ax + bx) * 0.5;
    const mz = (az + bz) * 0.5;
    const yaw = Math.atan2(-dz, dx);

    const railGeo = makeRoundedBox(railLen, L.frameH, L.frameWall, 0.005, 2, smoothVal);
    const railMesh = makeMesh(`frame_rail_${i + 1}`, railGeo, matWood);
    if (i === 0) markNamedPart(railMesh);
    railMesh.position.set(mx, railCenterY, mz);
    railMesh.rotation.y = yaw;
    rackLiftOffset.add(railMesh);
    railGeo.dispose();

    // Unit inward normal pointing from rail midpoint toward centroid (0, 0)
    const distM = Math.hypot(mx, mz) || 1;
    const inX = -mx / distM;
    const inZ = -mz / distM;

    const bumperGeo = makeRoundedBox(railLen * 0.88, L.frameH * 0.60, 0.0042, 0.0014, 1, 2.2);
    const bumperMesh = makeMesh(`frame_felt_bumper_${i + 1}`, bumperGeo, matFelt);
    bumperMesh.position.set(
      mx + inX * (L.frameWall * 0.5 + 0.0006),
      railCenterY,
      mz + inZ * (L.frameWall * 0.5 + 0.0006)
    );
    bumperMesh.rotation.y = yaw;
    rackLiftOffset.add(bumperMesh);
    bumperGeo.dispose();

    // Brass wrap straps + 2 chunky domed brass rivets near both rail ends
    const strapGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.frameWall * 0.95, L.frameH + 0.005, L.frameWall + 0.005, 0.003, 1, 2.8)
    );
    const ux = dx / edgeLen;
    const uz = dz / edgeLen;
    const endDist = edgeLen * 0.5 - L.rCorner * 1.15;

    for (const [rIdx, sgn] of [-1, 1].entries()) {
      const sx = mx + ux * (sgn * endDist);
      const sz = mz + uz * (sgn * endDist);
      const strap = makeMesh(`frame_brass_strap_${i + 1}_${rIdx + 1}`, strapGeo, matMetal);
      strap.position.set(sx, railCenterY, sz);
      strap.rotation.y = yaw;
      rackLiftOffset.add(strap);

      const rivet = makeMesh(`frame_rivet_${i + 1}_${rIdx + 1}`, rivetGeo, matMetal);
      rivet.position.set(
        sx - inX * (L.frameWall * 0.5 + 0.003),
        railCenterY,
        sz - inZ * (L.frameWall * 0.5 + 0.003)
      );
      rackLiftOffset.add(rivet);
    }
    strapGeo.dispose();

    if ((!isDiamond && i === 1) || (isDiamond && i === 2)) {
      rearRailMesh = railMesh;
      rearRailLen = railLen;
    }
  }
  rivetGeo.dispose();

  // Rear Brass Club Nameplate + Stencil Decal (Polishes back_34 View)
  if (rearRailMesh) {
    const plateW = Math.min(rearRailLen * 0.42, 0.14);
    const plateH = L.frameH * 0.56;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.007, 0.002, 1, 2.8));
    const plateMesh = markNamedPart(makeMesh('frame_club_nameplate', plateGeo, matMetal));
    const backZ = isDiamond ? (-L.diaHalfZ * 0.5) : (-L.triMidApothem);
    const backX = isDiamond ? (-L.diaHalfX * 0.5) : 0;
    const distB = Math.hypot(backX, backZ) || 1;
    const outX = backX / distB;
    const outZ = backZ / distB;
    plateMesh.position.set(
      backX + outX * (L.frameWall * 0.5 + 0.0025),
      railCenterY,
      backZ + outZ * (L.frameWall * 0.5 + 0.0025)
    );
    plateMesh.rotation.y = rearRailMesh.rotation.y;
    rackLiftOffset.add(plateMesh);
    plateGeo.dispose();

    const matClubDecal = makeCanvasDecal('mat_club_plate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3A2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFE08A';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BILLIARD CLUB', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('frame_club_decal', plateMesh, matClubDecal, [plateW * 0.88, plateH * 0.78], {
      face: isDiamond ? '+z' : '-z',
      surfaceOffset: 0.0025,
      parent: rackLiftOffset
    });
  }

  // ---- 4. Standard Sockets & Analytical Colliders ----
  addSocket('cue_ball_spot', animGroup, [0, L.matTopY, L.rackFrontZ + L.rBall * 1.4], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('chalk_slot', animGroup, [L.chalkX, L.matTopY, L.chalkZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.matTopY + L.ballDiameter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pool_rack_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rackLiftOffset, {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: rackLiftPivot,
    layer: 'mechanism'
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