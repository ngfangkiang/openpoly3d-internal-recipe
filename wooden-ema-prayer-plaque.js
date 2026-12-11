// Asset: wooden_ema_prayer_plaque | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese Shinto pentagonal wooden ema wishing plaque with torii display stand, braided cord, painted art decal, and optional chochin lantern charm.
export const meta = {
  id: 'wooden_ema_prayer_plaque',
  name: 'Wooden Ema Prayer Plaque',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shrine_prop', 'night_lantern_glow', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'shrine', 'ema', 'plaque', 'wooden', 'prayer', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front display approach anchor facing the painted ema illustration',
    roof_mount: 'Top center of frame or plaque ridge for small charm or VFX accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_vermilion',
      options: ['hinoki_vermilion', 'cedar_indigo', 'lacquer_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasStandAndTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternCharm: {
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
      label: 'Hinoki Shrine Ema',
      values: {
        colorway: 'hinoki_vermilion',
        accentColor: '',
        plaqueWidth: 0.46,
        hasStandAndTassels: true,
        hasLanternCharm: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Tabletop Cedar Ema',
      values: {
        colorway: 'cedar_indigo',
        accentColor: '',
        plaqueWidth: 0.36,
        hasStandAndTassels: false,
        hasLanternCharm: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Lacquer Ema Shrine',
      values: {
        colorway: 'lacquer_gold',
        accentColor: '',
        plaqueWidth: 0.58,
        hasStandAndTassels: true,
        hasLanternCharm: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Evening Festival Ema',
      values: {
        colorway: 'hinoki_vermilion',
        accentColor: '#FF9E2C',
        plaqueWidth: 0.48,
        hasStandAndTassels: true,
        hasLanternCharm: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Indigo Easel & Lantern',
      values: {
        colorway: 'cedar_indigo',
        accentColor: '#00E5FF',
        plaqueWidth: 0.52,
        hasStandAndTassels: false,
        hasLanternCharm: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'shinto_torii_gate',
    'stone_toro_lantern',
    'shrine_omikuji_box',
    'bamboo_chozuya_basin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_vermilion', 'cedar_indigo', 'lacquer_gold'], 'hinoki_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.36, 0.58, 0.46);
  const hasStandAndTassels = options.hasStandAndTassels !== undefined ? Boolean(options.hasStandAndTassels) : true;
  const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    plaqueWidth,
    hasStandAndTassels,
    hasLanternCharm,
    nightMode,
    scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hinoki_vermilion: {
      plaqueWood: '#DFB98A',
      frameWood: '#B8362B',
      darkTrim: '#342A26',
      stone: '#7E848A',
      cord: '#C93B4B',
      brass: '#D8A84E',
      moss: '#4D8E46',
      glow: '#FF9E2C',
      artAccent: '#C93B4B',
      artSky: '#FFF4DE'
    },
    cedar_indigo: {
      plaqueWood: '#C99A6B',
      frameWood: '#2F4D75',
      darkTrim: '#272E3A',
      stone: '#737B84',
      cord: '#3A66A8',
      brass: '#C8B074',
      moss: '#4B7E52',
      glow: '#FFBE42',
      artAccent: '#2F5DA8',
      artSky: '#F3F1E6'
    },
    lacquer_gold: {
      plaqueWood: '#E6C697',
      frameWood: '#3A2320',
      darkTrim: '#1F1817',
      stone: '#6B6E74',
      cord: '#D49A3A',
      brass: '#EAB949',
      moss: '#568B44',
      glow: '#FF9E2C',
      artAccent: '#B52B2B',
      artSky: '#FFF6E2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_vermilion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const pW = plaqueWidth * S;
  const pEaveH = pW * 0.56;
  const pPeakH = pW * 0.78;
  const pThick = 0.036 * S;
  const plinthW = (hasStandAndTassels ? pW + 0.34 * S : pW + 0.22 * S) + (hasLanternCharm ? 0.08 * S : 0);
  const plinthH = 0.056 * S;
  const plinthD = (hasStandAndTassels ? 0.30 : 0.28) * S;
  const deckH = 0.032 * S;
  const deckTopY = plinthH + deckH - 0.004 * S;
  const frameSpanX = pW * 0.5 + 0.11 * S;
  const pillarH = hasStandAndTassels ? pPeakH + 0.24 * S : 0;
  const plaqueBotY = hasStandAndTassels ? deckTopY + 0.095 * S : deckTopY + 0.036 * S;
  const eyeletY = plaqueBotY + pPeakH * 0.81;
  const rPillar = 0.026 * S;
  const rGrommet = 0.017 * S;
  const rLantern = 0.052 * S;
  const rBell = 0.022 * S;

  const L = strictLayout({
    S,
    pW,
    pEaveH,
    pPeakH,
    pThick,
    plinthW,
    plinthH,
    plinthD,
    deckH,
    deckTopY,
    frameSpanX,
    pillarH,
    plaqueBotY,
    eyeletY,
    rPillar,
    rGrommet,
    rLantern,
    rBell,
    smoothness: roleProfile ? roleProfile.smoothness : 2.4
  });

  const matStone = makeMat('mat_ema_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matMoss = makeMat('mat_ema_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.85,
    metalness: 0.02
  });
  const matPlaqueWood = makeMat('mat_ema_plaque_wood', 'wood_natural', {
    color: pal.plaqueWood,
    roughness: 0.70,
    metalness: 0.02
  });
  const matFrameWood = makeMat('mat_ema_frame_wood', 'wood_natural', {
    color: pal.frameWood,
    roughness: 0.54,
    metalness: 0.04
  });
  const matDarkTrim = makeMat('mat_ema_dark_trim', 'secondary_trim', {
    color: pal.darkTrim,
    roughness: 0.38,
    metalness: 0.08
  });
  const matCord = makeMat('mat_ema_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_ema_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLanternGlow = makeMat('mat_ema_lantern_glow', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.22,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_vermilion;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ema_stone) matByName.mat_ema_stone.color.set(p.stone);
    if (matByName.mat_ema_moss) matByName.mat_ema_moss.color.set(p.moss);
    if (matByName.mat_ema_plaque_wood) matByName.mat_ema_plaque_wood.color.set(p.plaqueWood);
    if (matByName.mat_ema_frame_wood) matByName.mat_ema_frame_wood.color.set(p.frameWood);
    if (matByName.mat_ema_dark_trim) matByName.mat_ema_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_ema_cord) matByName.mat_ema_cord.color.set(p.cord);
    if (matByName.mat_ema_brass) matByName.mat_ema_brass.color.set(p.brass);
    if (matByName.mat_ema_lantern_glow) {
      setDayEmissive(matByName.mat_ema_lantern_glow, g, 0.22);
      setNightEmissive(matByName.mat_ema_lantern_glow, g, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothness);
  const plinthMesh = markNamedPart(makeMesh('ema_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.plinthW - 0.044 * S, L.deckH, L.plinthD - 0.044 * S, 0.014 * S, 2, 2.45);
  const deckMesh = markNamedPart(makeMesh('ema_wood_deck', deckGeo, matDarkTrim));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const mossGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 11
  });
  const mossLeftX = -(L.plinthW * 0.5 - 0.068 * S);
  const mossFrontZ = L.plinthD * 0.5 - 0.056 * S;
  const mossRearZ = -(L.plinthD * 0.5 - 0.056 * S);
  for (const [mi, mx, mz, ms] of [
    [1, mossLeftX, mossFrontZ, 1.0],
    [2, mossLeftX + 0.042 * S, mossRearZ, 0.82]
  ]) {
    const moss = makeMesh(`ema_moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, L.deckTopY + 0.006 * S, mz);
    moss.scale.set(ms, ms, ms);
    moss.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const halfPW = L.pW * 0.5;
  const plaquePts = [
    [-halfPW, 0],
    [halfPW, 0],
    [halfPW, L.pEaveH],
    [0, L.pPeakH],
    [-halfPW, L.pEaveH]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.pThick, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('ema_plaque_board', plaqueGeo, matPlaqueWood));
  plaqueMesh.position.set(0, L.plaqueBotY, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const slopeDx = halfPW;
  const slopeDy = L.pPeakH - L.pEaveH;
  const slopeLen = Math.hypot(slopeDx, slopeDy) + 0.026 * S;
  const slopeAng = Math.atan2(slopeDy, slopeDx);
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.024 * S, L.pThick + 0.018 * S, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`ema_roof_cap_${sx > 0 ? 'l' : 'r'}`, roofCapGeo, matDarkTrim);
    cap.position.set(sx * (halfPW * 0.5 + 0.004 * S), L.plaqueBotY + (L.pEaveH + L.pPeakH) * 0.5 + 0.008 * S, 0);
    cap.rotation.z = -sx * slopeAng;
    animGroup.add(cap);
  }
  roofCapGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, L.pThick + 0.024 * S, 0.007 * S, 2, 2.4));
  const finial = markNamedPart(makeMesh('ema_ridge_finial', finialGeo, matBrass));
  finial.position.set(0, L.plaqueBotY + L.pPeakH + 0.010 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0055 * S, 8, 16);
  for (const sz of [-1, 1]) {
    const grom = makeMesh(`ema_cord_grommet_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
    grom.position.set(0, L.eyeletY, sz * (L.pThick * 0.5 + 0.003 * S));
    animGroup.add(grom);
  }
  grommetGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`ema_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (halfPW - 0.026 * S), L.plaqueBotY + 0.026 * S, sz * (L.pThick * 0.5 + 0.002 * S));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  const matFrontArt = makeCanvasDecal('mat_ema_front_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.artSky;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.artAccent;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#F5C451';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 74, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3B567A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.80);
    ctx2d.lineTo(w * 0.42, h * 0.36);
    ctx2d.lineTo(w * 0.58, h * 0.36);
    ctx2d.lineTo(w * 0.86, h * 0.80);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.36);
    ctx2d.lineTo(w * 0.58, h * 0.36);
    ctx2d.lineTo(w * 0.64, h * 0.48);
    ctx2d.lineTo(w * 0.55, h * 0.44);
    ctx2d.lineTo(w * 0.50, h * 0.50);
    ctx2d.lineTo(w * 0.44, h * 0.44);
    ctx2d.lineTo(w * 0.36, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.artAccent;
    ctx2d.fillRect(w * 0.30, h * 0.54, w * 0.40, 14);
    ctx2d.fillRect(w * 0.34, h * 0.61, w * 0.32, 10);
    ctx2d.fillRect(w * 0.38, h * 0.56, 12, h * 0.25);
    ctx2d.fillRect(w * 0.62 - 12, h * 0.56, 12, h * 0.25);

    ctx2d.fillStyle = '#2B1F1A';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('祈願成就', w * 0.5, h * 0.90, w - 88);
  }, { width: 512, height: 384, roughness: 0.62, metalness: 0.04 });

  const decalW = L.pW * 0.80;
  const decalH = L.pEaveH * 0.78;
  const decalOffsetY = (L.pEaveH * 0.50 - L.pPeakH * 0.50);
  mountSurfaceDecal('ema_front_art', plaqueMesh, matFrontArt, [decalW, decalH], {
    face: '+z',
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackWish = makeCanvasDecal('mat_ema_back_wish', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueWood;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(90, 58, 34, 0.22)';
    ctx2d.lineWidth = 4;
    for (let y = 36; y < h; y += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3B2B22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#261D18';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('家内安全・心願成就', w * 0.5, h * 0.36, w - 90);
    ctx2d.font = '32px serif';
    ctx2d.fillText('May peace & good fortune', w * 0.5, h * 0.58, w - 90);
    ctx2d.fillText('bless this home', w * 0.5, h * 0.72, w - 90);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.12, h * 0.68, 52, 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px serif';
    ctx2d.fillText('印', w * 0.12 + 26, h * 0.68 + 37, 44);
  }, { width: 512, height: 384, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('ema_back_wish', plaqueMesh, matBackWish, [decalW, decalH], {
    face: '-z',
    offsetUV: [0, decalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knotCore = makeMesh('ema_knot_core', makeSmoothBlob(0.018 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, seed: 3
  }), matCord);
  knotCore.position.set(0, L.eyeletY + 0.020 * S, L.pThick * 0.5 + 0.012 * S);
  animGroup.add(knotCore);

  for (const sx of [-1, 1]) {
    const bowPts = [
      [0, L.eyeletY + 0.020 * S, L.pThick * 0.5 + 0.012 * S],
      [sx * 0.030 * S, L.eyeletY + 0.036 * S, L.pThick * 0.5 + 0.018 * S],
      [sx * 0.044 * S, L.eyeletY + 0.014 * S, L.pThick * 0.5 + 0.016 * S],
      [sx * 0.018 * S, L.eyeletY + 0.004 * S, L.pThick * 0.5 + 0.012 * S],
      [0, L.eyeletY + 0.020 * S, L.pThick * 0.5 + 0.012 * S]
    ];
    const bowGeo = makeTaperedTube(bowPts, 0.0055 * S, 12, 8);
    const bow = makeMesh(`ema_knot_loop_${sx > 0 ? 'l' : 'r'}`, bowGeo, matCord);
    animGroup.add(bow);
    bowGeo.dispose();
  }

  let roofSocketY = L.plaqueBotY + L.pPeakH + 0.026 * S;

  if (hasStandAndTassels) {
    const nukiY = L.deckTopY + L.pillarH - 0.072 * S;
    const kasagiY = L.deckTopY + L.pillarH;
    roofSocketY = kasagiY + 0.048 * S;

    const pillarGeo = makeLatheProfile([
      [0, 0],
      [L.rPillar * 1.12, 0],
      [L.rPillar * 1.04, L.pillarH * 0.35],
      [L.rPillar * 0.92, L.pillarH],
      [0, L.pillarH]
    ], 14);
    const nemakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.9, 0.056 * S, L.rPillar * 2.9, 0.009 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
      const px = sx * L.frameSpanX;
      const nemaki = makeMesh(`ema_pillar_shoe_${sx > 0 ? 'l' : 'r'}`, nemakiGeo, matDarkTrim);
      nemaki.position.set(px, L.deckTopY + 0.024 * S, 0);
      animGroup.add(nemaki);

      const pillar = markNamedPart(makeMesh(`ema_frame_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrameWood));
      pillar.position.set(px, L.deckTopY - 0.008 * S, 0);
      animGroup.add(pillar);
    }
    pillarGeo.dispose();
    nemakiGeo.dispose();

    const nukiW = L.frameSpanX * 2 + 0.14 * S;
    const nukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(nukiW, 0.032 * S, 0.038 * S, 0.007 * S, 2, 2.45));
    const nuki = markNamedPart(makeMesh('ema_frame_nuki', nukiGeo, matFrameWood));
    nuki.position.set(0, nukiY, 0);
    animGroup.add(nuki);
    nukiGeo.dispose();

    const kasagiHalfW = L.frameSpanX + 0.11 * S;
    const kasagiPts = [
      [-kasagiHalfW, 0.018 * S],
      [-kasagiHalfW * 0.72, 0.0],
      [kasagiHalfW * 0.72, 0.0],
      [kasagiHalfW, 0.018 * S],
      [kasagiHalfW * 0.96, 0.044 * S],
      [kasagiHalfW * 0.65, 0.032 * S],
      [-kasagiHalfW * 0.65, 0.032 * S],
      [-kasagiHalfW * 0.96, 0.044 * S]
    ];
    const kasagiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kasagiPts, 0.068 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const kasagi = markNamedPart(makeMesh('ema_frame_kasagi', kasagiGeo, matDarkTrim));
    kasagi.position.set(0, kasagiY - 0.008 * S, 0);
    animGroup.add(kasagi);
    kasagiGeo.dispose();

    const shimakiGeo = makeRoundedBox(L.frameSpanX * 2 + 0.16 * S, 0.020 * S, 0.052 * S, 0.005 * S, 1, 2.5);
    const shimaki = makeMesh('ema_frame_shimaki', shimakiGeo, matFrameWood);
    shimaki.position.set(0, kasagiY - 0.012 * S, 0);
    animGroup.add(shimaki);
    shimakiGeo.dispose();

    const gakuGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.064 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    const gaku = makeMesh('ema_frame_gakuzuka', gakuGeo, matDarkTrim);
    gaku.position.set(0, (nukiY + kasagiY) * 0.5 - 0.004 * S, 0.012 * S);
    animGroup.add(gaku);
    gakuGeo.dispose();

    const gakuCrest = makeMesh('ema_gaku_crest', new THREE.OctahedronGeometry(0.013 * S, 0), matBrass);
    gakuCrest.position.set(0, (nukiY + kasagiY) * 0.5 - 0.004 * S, 0.026 * S);
    animGroup.add(gakuCrest);

    const hangCordPts = [
      [0, L.eyeletY, 0],
      [-0.012 * S, L.eyeletY + (nukiY - L.eyeletY) * 0.55, 0.008 * S],
      [0, nukiY + 0.014 * S, 0.016 * S],
      [0, nukiY + 0.018 * S, -0.016 * S],
      [0.012 * S, L.eyeletY + (nukiY - L.eyeletY) * 0.55, -0.008 * S],
      [0, L.eyeletY, 0]
    ];
    const hangCordGeo = makeTaperedTube(hangCordPts, 0.006 * S, 20, 8, { closed: true });
    const hangCord = markNamedPart(makeMesh('ema_hanging_cord', hangCordGeo, matCord));
    animGroup.add(hangCord);
    hangCordGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.062 * S],
      [0.013 * S, -0.060 * S],
      [0.010 * S, -0.020 * S],
      [0.006 * S, -0.004 * S],
      [0.010 * S, 0.004 * S],
      [0, 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const tx = sx * (L.frameSpanX - 0.042 * S);
      const tTopY = nukiY - 0.012 * S;
      makeStrutBetween(`ema_tassel_cord_${sx > 0 ? 'l' : 'r'}`, [tx, tTopY + 0.012 * S, 0], [tx, tTopY - 0.048 * S, 0], 0.0045 * S, matCord, { parent: animGroup, embed: 0.008 * S });
      const tassel = makeMesh(`ema_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matCord);
      tassel.position.set(tx, tTopY - 0.046 * S, 0);
      animGroup.add(tassel);
    }
    tasselGeo.dispose();

    const miniW = 0.095 * S;
    const miniEaveH = 0.056 * S;
    const miniPeakH = 0.078 * S;
    const miniGeo = makeBeveledExtrude([
      [-miniW * 0.5, 0], [miniW * 0.5, 0], [miniW * 0.5, miniEaveH], [0, miniPeakH], [-miniW * 0.5, miniEaveH]
    ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const miniX = -(L.frameSpanX + 0.048 * S);
    const miniTopY = nukiY - 0.012 * S;
    makeStrutBetween('ema_mini_cord', [miniX, miniTopY + 0.010 * S, 0], [miniX, miniTopY - 0.042 * S, 0], 0.0038 * S, matCord, { parent: animGroup, embed: 0.008 * S });
    const miniPlaque = makeMesh('ema_mini_companion', miniGeo, matPlaqueWood);
    miniPlaque.position.set(miniX, miniTopY - 0.042 * S - miniPeakH * 0.85, 0);
    miniPlaque.rotation.set(0.05, 0.22, -0.06 + (rand() - 0.5) * 0.05);
    animGroup.add(miniPlaque);
    miniGeo.dispose();
  } else {
    const cradleCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.088 * S, 0],
      [0.076 * S, 0],
      [0.076 * S, 0.052 * S],
      [0.024 * S, 0.052 * S],
      [0.024 * S, 0.028 * S],
      [-0.024 * S, 0.028 * S],
      [-0.024 * S, 0.115 * S],
      [-0.066 * S, 0.115 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const cheek = markNamedPart(makeMesh(`ema_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cradleCheekGeo, matFrameWood));
      cheek.position.set(sx * (halfPW * 0.58), L.deckTopY - 0.004 * S, 0);
      animGroup.add(cheek);
    }
    cradleCheekGeo.dispose();

    const lipGeo = makeRoundedBox(L.pW * 0.72, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    const lip = makeMesh('ema_cradle_lip', lipGeo, matFrameWood);
    lip.position.set(0, L.deckTopY + 0.028 * S, L.pThick * 0.5 + 0.016 * S);
    animGroup.add(lip);
    lipGeo.dispose();

    const braceGeo = makeRoundedBox(L.pW * 0.68, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    const brace = makeMesh('ema_cradle_brace', braceGeo, matFrameWood);
    brace.position.set(0, L.deckTopY + 0.082 * S, -(L.pThick * 0.5 + 0.026 * S));
    animGroup.add(brace);
    braceGeo.dispose();

    const pegGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.042 * S], [0.015 * S, 0.048 * S], [0, 0.052 * S]], 10);
    const peg = makeMesh('ema_cord_peg', pegGeo, matBrass);
    peg.position.set(0, L.deckTopY + 0.082 * S, -(L.pThick * 0.5 + 0.036 * S));
    peg.rotation.x = -Math.PI * 0.5;
    animGroup.add(peg);
    pegGeo.dispose();

    const loopPts = [
      [0, L.eyeletY, 0],
      [-0.026 * S, L.eyeletY + 0.038 * S, -0.028 * S],
      [0, L.eyeletY + 0.058 * S, -0.042 * S],
      [0.026 * S, L.eyeletY + 0.038 * S, -0.028 * S],
      [0, L.eyeletY, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0055 * S, 18, 8, { closed: true });
    const loop = markNamedPart(makeMesh('ema_cord_loop', loopGeo, matCord));
    animGroup.add(loop);
    loopGeo.dispose();
  }

  if (hasLanternCharm) {
    const lantX = hasStandAndTassels
      ? Math.min(L.frameSpanX + 0.062 * S, L.plinthW * 0.5 - L.rLantern - 0.012 * S)
      : L.plinthW * 0.5 - L.rLantern - 0.018 * S;
    const lantZ = 0.026 * S;
    const lantTopY = hasStandAndTassels ? L.deckTopY + L.pillarH - 0.072 * S : L.deckTopY + 0.24 * S;

    if (!hasStandAndTassels) {
      makeStrutBetween('ema_lantern_post', [lantX - 0.032 * S, L.deckTopY - 0.008 * S, lantZ - 0.035 * S], [lantX - 0.032 * S, lantTopY + 0.016 * S, lantZ - 0.035 * S], 0.012 * S, matDarkTrim, { parent: animGroup, embed: 0.012 * S });
      makeStrutBetween('ema_lantern_arm', [lantX - 0.038 * S, lantTopY + 0.010 * S, lantZ - 0.035 * S], [lantX + 0.008 * S, lantTopY + 0.010 * S, lantZ], 0.009 * S, matDarkTrim, { parent: animGroup, embed: 0.010 * S });
    } else {
      makeStrutBetween('ema_lantern_bracket', [L.frameSpanX, lantTopY, 0], [lantX + 0.012 * S, lantTopY, lantZ], 0.009 * S, matDarkTrim, { parent: animGroup, embed: 0.012 * S });
    }

    const lantCenterY = lantTopY - 0.092 * S;
    makeStrutBetween('ema_lantern_rod', [lantX, lantTopY + 0.006 * S, lantZ], [lantX, lantCenterY + 0.056 * S, lantZ], 0.0045 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

    const lantBodyGeo = makeLatheProfile([
      [0, -0.056 * S],
      [L.rLantern * 0.56, -0.054 * S],
      [L.rLantern * 0.92, -0.030 * S],
      [L.rLantern * 1.0, 0],
      [L.rLantern * 0.92, 0.030 * S],
      [L.rLantern * 0.56, 0.054 * S],
      [0, 0.056 * S]
    ], 16);
    const lantBody = markNamedPart(makeMesh('ema_chochin_lantern', lantBodyGeo, matLanternGlow, false));
    lantBody.position.set(lantX, lantCenterY, lantZ);
    animGroup.add(lantBody);
    lantBodyGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rLantern * 0.62, -0.008 * S],
      [L.rLantern * 0.66, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`ema_lantern_cap_${sy > 0 ? 'top' : 'bot'}`, capGeo, matDarkTrim);
      cap.position.set(lantX, lantCenterY + sy * 0.056 * S, lantZ);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const bellY = lantCenterY - 0.096 * S;
    makeStrutBetween('ema_bell_cord', [lantX, lantCenterY - 0.056 * S, lantZ], [lantX, bellY + L.rBell * 0.7, lantZ], 0.004 * S, matCord, { parent: animGroup, embed: 0.008 * S });
    const bellMesh = markNamedPart(makeMesh('ema_suzu_bell', makeSmoothBlob(L.rBell, {
      wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.0, seed: 5
    }), matBrass));
    bellMesh.position.set(lantX, bellY, lantZ);
    animGroup.add(bellMesh);

    const bellBand = makeMesh('ema_suzu_band', new THREE.TorusGeometry(L.rBell * 0.98, 0.0038 * S, 6, 14), matBrass);
    bellBand.position.set(lantX, bellY, lantZ);
    bellBand.rotation.x = Math.PI * 0.5;
    animGroup.add(bellBand);
  }

  addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ema_plaque',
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