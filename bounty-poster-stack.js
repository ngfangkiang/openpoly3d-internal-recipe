// Asset: bounty_poster_stack | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Tabletop stylized bounty poster stack on a brass-bound wooden sorting board with twine wrap, sheriff star paperweight, wax seal, and optional sealing kit.

export const meta = {
  id: 'bounty_poster_stack',
  name: 'Bounty Poster Stack',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'readable_signage', 'customizable_colorway'],
  sceneTags: ['bounty', 'wanted', 'poster', 'stack', 'wild_west', 'tavern', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bounty poster stack for placing small coins, daggers, or notes',
    slot_1: 'Right-hand wooden tray ledge for inkwells, lanterns, or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frontier_wanted',
      options: ['frontier_wanted', 'pirate_bounty', 'royal_decree']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasSheriffWeight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSealingKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Frontier Wanted Stack',
      values: {
        colorway: 'frontier_wanted',
        accentColor: '',
        stackCount: 6,
        hasSheriffWeight: true,
        hasSealingKit: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Slim Bare Stack',
      values: {
        colorway: 'frontier_wanted',
        accentColor: '',
        stackCount: 4,
        hasSheriffWeight: false,
        hasSealingKit: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Outlaw Ledger',
      values: {
        colorway: 'frontier_wanted',
        accentColor: '#FF9E2C',
        stackCount: 9,
        hasSheriffWeight: true,
        hasSealingKit: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Candlelit Pirate Bounty',
      values: {
        colorway: 'pirate_bounty',
        accentColor: '#FF9E2C',
        stackCount: 7,
        hasSheriffWeight: true,
        hasSealingKit: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Royal Decree Bundle',
      values: {
        colorway: 'royal_decree',
        accentColor: '#2F6FD6',
        stackCount: 8,
        hasSheriffWeight: true,
        hasSealingKit: false,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'wooden_bounty_notice_board',
    'sheriff_brass_desk_lamp',
    'outlaw_wanted_scroll_tube',
    'frontier_inkwell_quill_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frontier_wanted', 'pirate_bounty', 'royal_decree'], 'frontier_wanted');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackCount = clampInt(options.stackCount, 4, 9, 6);
  const hasSheriffWeight = options.hasSheriffWeight !== undefined ? Boolean(options.hasSheriffWeight) : true;
  const hasSealingKit = options.hasSealingKit !== undefined ? Boolean(options.hasSealingKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackCount, hasSheriffWeight, hasSealingKit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    frontier_wanted: {
      paper: '#EBD7B2',
      paperAlt: '#DFC597',
      wood: '#8C5B34',
      woodDark: '#613D20',
      brass: '#D4A24C',
      iron: '#3A414A',
      twine: '#8B6B43',
      wax: '#B8323B',
      flame: '#FF9E2C',
      ink: '#2C2119'
    },
    pirate_bounty: {
      paper: '#E2C99A',
      paperAlt: '#CFAF7B',
      wood: '#6E4726',
      woodDark: '#4B2F18',
      brass: '#C9963B',
      iron: '#323842',
      twine: '#755B3B',
      wax: '#9E2438',
      flame: '#FF8A2B',
      ink: '#241B14'
    },
    royal_decree: {
      paper: '#F4EBD6',
      paperAlt: '#E6D8B8',
      wood: '#7A462B',
      woodDark: '#522C1A',
      brass: '#E2B454',
      iron: '#3F4754',
      twine: '#5C3A28',
      wax: '#2F6FD6',
      flame: '#FFB74D',
      ink: '#1E2530'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.frontier_wanted;
  const flameHex = resolveHex(accentColor, pal.flame);
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const footH = 0.016 * S;
  const boardW = (hasSealingKit ? 0.62 : 0.48) * S;
  const boardH = 0.036 * S;
  const boardD = 0.50 * S;
  const boardTopY = footH + boardH;

  const posterW = 0.34 * S;
  const posterD = 0.41 * S;
  const sheetH = 0.015 * S;
  const sheetStep = 0.0135 * S;
  const stackCenterX = (hasSealingKit ? -0.075 : 0.0) * S;
  const stackCenterZ = 0.012 * S;
  const stackBaseY = boardTopY - 0.004 * S;
  const stackTopY = stackBaseY + (stackCount - 1) * sheetStep + sheetH;

  const trayLedgeX = stackCenterX + posterW * 0.5 + 0.088 * S;
  const rRiv = 0.0085 * S;
  const rStar = 0.052 * S;
  const rSeal = 0.030 * S;
  const rSaucer = 0.054 * S;
  const rCandle = 0.026 * S;
  const rStamp = 0.022 * S;
  const rCoin = 0.017 * S;

  const L = strictLayout({
    S, footH, boardW, boardH, boardD, boardTopY,
    posterW, posterD, sheetH, sheetStep, stackCenterX, stackCenterZ, stackBaseY, stackTopY,
    trayLedgeX, rRiv, rStar, rSeal, rSaucer, rCandle, rStamp, rCoin,
    stackCount, hasSheriffWeight, hasSealingKit
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matPaper = makeMat('mat_poster_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaperAlt = makeMat('mat_poster_paper_alt', 'primary_surface', {
    color: pal.paperAlt, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_clip', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTwine = makeMat('mat_bundle_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matWax = makeMat('mat_wax_seal', 'secondary_trim', {
    color: waxHex, roughness: 0.38, metalness: 0.04
  });
  const matCandleWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: '#FFF4DE', roughness: 0.44, metalness: 0.02
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frontier_wanted;
    const fHex = rHex(applied.accentColor, p.flame);
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_poster_paper) matByName.mat_poster_paper.color.set(p.paper);
    if (matByName.mat_poster_paper_alt) matByName.mat_poster_paper_alt.color.set(p.paperAlt);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_clip) matByName.mat_iron_clip.color.set(p.iron);
    if (matByName.mat_bundle_twine) matByName.mat_bundle_twine.color.set(p.twine);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(wHex);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.38);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.55);
    }
  });

  // 1. Primary Wooden Bounty Sorting Board + Feet + Corner Brass Brackets
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, {
    segments: 2, smoothness: smooth, taper: 0.97
  });
  const boardMesh = markNamedPart(makeMesh('bounty_board_base', boardGeo, matWood));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.boardH + 0.010 * S, 0.054 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.boardW * 0.5 - 0.055 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.boardD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`board_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.boardW * 0.5 - 0.018 * S), L.footH + L.boardH * 0.5 + 0.002 * S, sz * (L.boardD * 0.5 - 0.018 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardTopY + 0.006 * S, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Rear brass carry ring & nameplate for back_34 visual richness
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  const rearPlate = markNamedPart(makeMesh('board_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(L.stackCenterX, L.footH + L.boardH * 0.5, -L.boardD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
  const rearRing = makeMesh('board_rear_ring', rearRingGeo, matIron);
  rearRing.position.set(L.stackCenterX, L.footH + L.boardH * 0.45, -L.boardD * 0.5 - 0.018 * S);
  rearRing.rotation.x = 0.25;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // Top-edge heavy forged clipboard clasp
  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.044 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  const clipBase = markNamedPart(makeMesh('board_clip_base', clipBaseGeo, matIron));
  clipBase.position.set(L.stackCenterX, L.boardTopY + 0.008 * S, -L.boardD * 0.5 + 0.028 * S);
  animGroup.add(clipBase);
  clipBaseGeo.dispose();

  const clipBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.046 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  const clipBridge = makeMesh('board_clip_bridge', clipBridgeGeo, matBrass);
  clipBridge.position.set(L.stackCenterX, L.boardTopY + 0.022 * S, -L.boardD * 0.5 + 0.046 * S);
  clipBridge.rotation.x = 0.14;
  animGroup.add(clipBridge);
  clipBridgeGeo.dispose();

  const clipGemGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const clipGem = makeMesh('board_clip_indicator', clipGemGeo, matFlame, false);
  clipGem.position.set(L.stackCenterX, L.boardTopY + 0.031 * S, -L.boardD * 0.5 + 0.036 * S);
  animGroup.add(clipGem);
  clipGemGeo.dispose();

  // 2. Fanned Stack of Thick Parchment Bounty Posters
  let topPosterMesh = null;
  let peekPosterMesh = null;

  for (let i = 0; i < L.stackCount; i++) {
    const isTop = i === L.stackCount - 1;
    const isPeek = i === Math.floor(L.stackCount * 0.5);
    const jitterW = isTop ? 0 : (rand() - 0.5) * 0.014 * S;
    const jitterD = isTop ? 0 : (rand() - 0.5) * 0.014 * S;
    const wSheet = L.posterW + jitterW;
    const dSheet = L.posterD + jitterD;
    const hSheet = isTop ? L.sheetH * 1.08 : L.sheetH;

    const pGeo = makeRoundedBox(wSheet, hSheet, dSheet, 0.0045 * S, {
      segments: 1, smoothness: 2.4
    });
    const pMat = i % 2 === 0 ? matPaper : matPaperAlt;
    const pMesh = markNamedPart(makeMesh(isTop ? 'poster_top_hero' : `poster_sheet_${i + 1}`, pGeo, pMat));

    const yaw = isTop ? 0.018 : isPeek ? -0.24 : (rand() - 0.5) * 0.11;
    const offX = isTop ? 0 : isPeek ? 0.042 * S : (rand() - 0.5) * 0.018 * S;
    const offZ = isTop ? 0 : isPeek ? 0.028 * S : (rand() - 0.5) * 0.016 * S;
    const yPos = L.stackBaseY + i * L.sheetStep + hSheet * 0.5;

    pMesh.position.set(L.stackCenterX + offX, yPos, L.stackCenterZ + offZ);
    pMesh.rotation.y = yaw;
    animGroup.add(pMesh);
    pGeo.dispose();

    if (isTop) topPosterMesh = pMesh;
    if (isPeek) peekPosterMesh = pMesh;
  }

  // Hero 512x512 WANTED Poster Canvas Decal on Top Sheet
  const matWantedDecal = makeCanvasDecal('mat_wanted_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);

    // Aged vignette border
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    // Corner stars
    ctx2d.fillStyle = pal.ink;
    for (const [cx, cy] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Header banner
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 68px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const headline = colorway === 'royal_decree' ? 'DECREE' : 'WANTED';
    ctx2d.fillText(headline, w * 0.5, 86, w - 96);

    // Sub-rule
    ctx2d.fillRect(58, 124, w - 116, 4);

    // Portrait frame
    ctx2d.fillStyle = pal.paperAlt;
    ctx2d.fillRect(92, 144, w - 184, 200);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(92, 144, w - 184, 200);

    // Stylized outlaw silhouette (hat + head + bandana + shoulders)
    ctx2d.fillStyle = pal.ink;
    // Shoulders
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 342, 108, 46, 0, Math.PI, Math.PI * 2);
    ctx2d.fill();
    // Head
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 250, 46, 0, Math.PI * 2);
    ctx2d.fill();
    // Bandana highlight
    ctx2d.fillStyle = pal.wax;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 40, 260);
    ctx2d.lineTo(w * 0.5 + 40, 260);
    ctx2d.lineTo(w * 0.5, 304);
    ctx2d.closePath();
    ctx2d.fill();
    // Wide cowboy/pirate hat brim & crown
    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 214, 92, 16, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.5 - 48, 164, 96, 48);

    // Eyes gleam
    ctx2d.fillStyle = pal.paper;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 16, 244, 5, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 16, 244, 5, 0, Math.PI * 2);
    ctx2d.fill();

    // Bottom reward text
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('DEAD OR ALIVE', w * 0.5, 378, w - 96);

    ctx2d.fillStyle = pal.wax;
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('$5,000 GOLD', w * 0.5, 434, w - 96);
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

  if (topPosterMesh) {
    mountSurfaceDecal('poster_top_wanted_decal', topPosterMesh, matWantedDecal, [L.posterW * 0.90, L.posterD * 0.90], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: topPosterMesh
    });
  }

  // Secondary Peeking Poster Decal
  const matPeekDecal = makeCanvasDecal('mat_peek_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paperAlt;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNTY', w * 0.5, 64, w - 48);
    ctx2d.fillRect(36, 98, w - 72, 4);
    ctx2d.fillStyle = pal.wax;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('REWARD', w * 0.5, 196, w - 48);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });

  if (peekPosterMesh) {
    mountSurfaceDecal('poster_peek_decal', peekPosterMesh, matPeekDecal, [L.posterW * 0.88, L.posterD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: peekPosterMesh
    });
  }

  // 3. Crossed Perimeter Twine Straps + Sculpted Knot
  const strapLowY = L.stackBaseY + 0.010 * S;
  const strapHighY = L.stackTopY - L.sheetH * 0.55;
  const strapHalfW = L.posterW * 0.5 + 0.010 * S;
  const strapHalfD = L.posterD * 0.5 + 0.010 * S;

  const twineLoopXGeo = makeTaperedTube([
    [L.stackCenterX - strapHalfW, strapLowY, L.stackCenterZ + 0.055 * S],
    [L.stackCenterX - strapHalfW, strapHighY, L.stackCenterZ + 0.055 * S],
    [L.stackCenterX + strapHalfW, strapHighY, L.stackCenterZ + 0.055 * S],
    [L.stackCenterX + strapHalfW, strapLowY, L.stackCenterZ + 0.055 * S]
  ], 0.0065 * S, 24, 8, { profile: 'strap', aspect: 0.55, closed: true });
  const twineLoopX = markNamedPart(makeMesh('bundle_twine_x', twineLoopXGeo, matTwine));
  animGroup.add(twineLoopX);
  twineLoopXGeo.dispose();

  const twineLoopZGeo = makeTaperedTube([
    [L.stackCenterX - 0.075 * S, strapLowY, L.stackCenterZ - strapHalfD],
    [L.stackCenterX - 0.075 * S, strapHighY, L.stackCenterZ - strapHalfD],
    [L.stackCenterX - 0.075 * S, strapHighY, L.stackCenterZ + strapHalfD],
    [L.stackCenterX - 0.075 * S, strapLowY, L.stackCenterZ + strapHalfD]
  ], 0.0065 * S, 24, 8, { profile: 'strap', aspect: 0.55, closed: true });
  const twineLoopZ = markNamedPart(makeMesh('bundle_twine_z', twineLoopZGeo, matTwine));
  animGroup.add(twineLoopZ);
  twineLoopZGeo.dispose();

  const knotGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const knotMesh = makeMesh('bundle_twine_knot', knotGeo, matTwine);
  knotMesh.scale.set(1.2, 0.72, 1.1);
  knotMesh.position.set(L.stackCenterX - strapHalfW - 0.003 * S, (strapLowY + strapHighY) * 0.5, L.stackCenterZ + 0.055 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const tailGeo = makeTaperedTube([
    [L.stackCenterX - strapHalfW - 0.004 * S, (strapLowY + strapHighY) * 0.5, L.stackCenterZ + 0.055 * S],
    [L.stackCenterX - strapHalfW - 0.020 * S, strapLowY + 0.014 * S, L.stackCenterZ + 0.078 * S],
    [L.stackCenterX - strapHalfW - 0.026 * S, L.boardTopY + 0.004 * S, L.stackCenterZ + 0.112 * S]
  ], [0.0055 * S, 0.0045 * S, 0.003 * S], 10, 6, { profile: 'round' });
  const tailMesh = makeMesh('bundle_twine_tail', tailGeo, matTwine);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // 4. Optional Hero Brass Sheriff Star Paperweight + Crimson Wax Seal
  if (L.hasSheriffWeight) {
    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const ang = (k * Math.PI) / 5 - Math.PI * 0.5;
      const rad = k % 2 === 0 ? L.rStar : L.rStar * 0.46;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.012 * S, 0.0035 * S, {
      axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 2
    }));
    const starX = L.stackCenterX + L.posterW * 0.27;
    const starZ = L.stackCenterZ - L.posterD * 0.27;
    const starY = L.stackTopY + 0.004 * S;

    const starMesh = markNamedPart(makeMesh('sheriff_star_weight', starGeo, matBrass));
    starMesh.position.set(starX, starY, starZ);
    starMesh.rotation.y = 0.28;
    animGroup.add(starMesh);
    starGeo.dispose();

    const tipBallGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let k = 0; k < 5; k++) {
      const ang = (k * 2 * Math.PI) / 5 - Math.PI * 0.5 + 0.28;
      const bx = starX + Math.cos(ang) * (L.rStar + 0.002 * S);
      const bz = starZ - Math.sin(ang) * (L.rStar + 0.002 * S);
      const tipBall = makeMesh(`sheriff_star_tip_${k + 1}`, tipBallGeo, matBrass);
      tipBall.position.set(bx, starY + 0.003 * S, bz);
      animGroup.add(tipBall);
    }
    tipBallGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.008 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const hubMesh = makeMesh('sheriff_star_hub', hubGeo, matIron);
    hubMesh.position.set(starX, starY + 0.004 * S, starZ);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    // Crimson wax seal + tucked ribbon on bottom-left corner of top poster
    const sealX = L.stackCenterX - L.posterW * 0.28;
    const sealZ = L.stackCenterZ + L.posterD * 0.30;
    const sealGeo = makeLatheProfile([
      [0, 0], [L.rSeal, 0], [L.rSeal * 0.96, 0.008 * S],
      [L.rSeal * 0.72, 0.010 * S], [L.rSeal * 0.65, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const sealMesh = markNamedPart(makeMesh('bounty_wax_seal', sealGeo, matWax));
    sealMesh.position.set(sealX, L.stackTopY - 0.002 * S, sealZ);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const ribbonGeo = makeTaperedTube([
      [sealX, L.stackTopY + 0.002 * S, sealZ],
      [sealX - 0.018 * S, L.stackTopY + 0.002 * S, sealZ + 0.036 * S],
      [sealX - 0.036 * S, L.stackTopY + 0.001 * S, sealZ + 0.068 * S]
    ], 0.011 * S, 10, 6, { profile: 'ribbon', aspect: 0.25 });
    const ribbonMesh = makeMesh('bounty_seal_ribbon', ribbonGeo, matWax);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();
  }

  // 5. Optional Wax-Sealing Kit (Brass Saucer + Glowing Candle + Wax Stamp + Bounty Coins)
  if (L.hasSealingKit) {
    const candleX = L.trayLedgeX;
    const candleZ = -0.095 * S;

    const saucerGeo = makeLatheProfile([
      [0, 0], [L.rSaucer * 0.85, 0], [L.rSaucer, 0.010 * S],
      [L.rSaucer * 0.92, 0.018 * S], [L.rSaucer * 0.74, 0.012 * S],
      [L.rCandle + 0.005 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const saucerMesh = markNamedPart(makeMesh('sealing_candle_saucer', saucerGeo, matBrass));
    saucerMesh.position.set(candleX, L.boardTopY - 0.004 * S, candleZ);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const candleH = 0.088 * S;
    const candleGeo = makeLatheProfile([
      [0, 0], [L.rCandle, 0], [L.rCandle * 0.98, candleH * 0.78],
      [L.rCandle * 0.86, candleH], [L.rCandle * 0.45, candleH * 0.94], [0, candleH * 0.94]
    ], 16);
    const candleMesh = markNamedPart(makeMesh('sealing_candle_body', candleGeo, matCandleWax));
    candleMesh.position.set(candleX, L.boardTopY + 0.005 * S, candleZ);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const wickGeo = makeLatheProfile([
      [0, 0], [0.0028 * S, 0], [0.0022 * S, 0.014 * S], [0, 0.014 * S]
    ], 6);
    const wickMesh = makeMesh('sealing_candle_wick', wickGeo, matIron);
    wickMesh.position.set(candleX, L.boardTopY + 0.005 * S + candleH * 0.90, candleZ);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0.006 * S], [0.011 * S, 0.016 * S],
      [0.007 * S, 0.032 * S], [0.002 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const flameMesh = markNamedPart(makeMesh('sealing_candle_flame', flameGeo, matFlame, false));
    flameMesh.position.set(candleX, L.boardTopY + 0.005 * S + candleH * 0.98, candleZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // Turned wooden wax stamp resting cleanly in front of candle (sum-of-radii spaced)
    const stampX = L.trayLedgeX + 0.004 * S;
    const stampZ = 0.042 * S;
    const stampHeadGeo = makeLatheProfile([
      [0, 0], [L.rStamp, 0], [L.rStamp, 0.012 * S], [L.rStamp * 0.62, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const stampHead = markNamedPart(makeMesh('wax_stamp_head', stampHeadGeo, matBrass));
    stampHead.position.set(stampX, L.boardTopY - 0.004 * S, stampZ);
    animGroup.add(stampHead);
    stampHeadGeo.dispose();

    const stampHandleGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.009 * S, 0.022 * S],
      [0.018 * S, 0.056 * S], [0.014 * S, 0.072 * S], [0, 0.076 * S]
    ], 14);
    const stampHandle = markNamedPart(makeMesh('wax_stamp_handle', stampHandleGeo, matWoodDark));
    stampHandle.position.set(stampX, L.boardTopY + 0.014 * S, stampZ);
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();

    // Small stack of 3 brass bounty coins near front-right corner
    const coinGeo = makeLatheProfile([
      [0, 0], [L.rCoin, 0], [L.rCoin, 0.0055 * S], [0, 0.0055 * S]
    ], 14);
    for (const [ci, cx, cy, cz] of [
      [1, L.trayLedgeX - 0.016 * S, L.boardTopY - 0.002 * S, 0.135 * S],
      [2, L.trayLedgeX - 0.012 * S, L.boardTopY + 0.003 * S, 0.138 * S],
      [3, L.trayLedgeX + 0.018 * S, L.boardTopY - 0.002 * S, 0.148 * S]
    ]) {
      const coin = makeMesh(`bounty_coin_${ci}`, coinGeo, matBrass);
      coin.position.set(cx, cy, cz);
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [L.stackCenterX, L.stackTopY, L.stackCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayLedgeX, L.boardTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_bounty_poster_stack',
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