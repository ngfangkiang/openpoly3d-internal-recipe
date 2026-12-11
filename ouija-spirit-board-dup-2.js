// Asset: ouija_spirit_board | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop Ouija spirit board with recessed inlaid deck, arched alphabet decal, sliding planchette & optional ritual candles.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'ouija_spirit_board',
  name: 'Ouija Spirit Board',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_boardgame', 'customizable_colorway'],
  sceneTags: ['ouija', 'boardgame', 'spirit_board', 'planchette', 'parlor', 'mystery', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for carrying or inspecting the spirit board',
    top_stack: 'Above planchette magnifying lens for spirit wisps or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_walnut',
      options: ['antique_walnut', 'ebony_silver', 'crimson_parlor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasRitualCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerFiligree: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Walnut Seance',
      values: { colorway: 'antique_walnut', accentColor: '', boardWidth: 0.56, hasRitualCandles: true, hasCornerFiligree: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Pocket Board',
      values: { colorway: 'ebony_silver', accentColor: '', boardWidth: 0.44, hasRitualCandles: false, hasCornerFiligree: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Parlor Edition',
      values: { colorway: 'crimson_parlor', accentColor: '', boardWidth: 0.64, hasRitualCandles: true, hasCornerFiligree: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Midnight Spirit Glow',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', boardWidth: 0.56, hasRitualCandles: true, hasCornerFiligree: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Gilded Bare Board',
      values: { colorway: 'crimson_parlor', accentColor: '#FF9E2C', boardWidth: 0.60, hasRitualCandles: false, hasCornerFiligree: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tarot_deck_velvet_box',
    'brass_magnifying_glass',
    'antique_pocket_compass',
    'parlor_crystal_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_walnut', 'ebony_silver', 'crimson_parlor'], 'antique_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.44, 0.64, 0.56);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const hasCornerFiligree = options.hasCornerFiligree !== undefined ? Boolean(options.hasCornerFiligree) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasRitualCandles, hasCornerFiligree, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'crimson_parlor' ? 'legendary' : 'epic'
  });

  const PALETTES = {
    antique_walnut: {
      frameWood: '#6E4528',
      planchetteWood: '#8A5A36',
      deckTint: '#E5CFA6',
      inkHex: '#2B1A10',
      metal: '#D4A24C',
      velvet: '#4A1E2B',
      wax: '#F2E8D5',
      rune: '#00E5FF',
      flame: '#FF9E2C'
    },
    ebony_silver: {
      frameWood: '#2E2C36',
      planchetteWood: '#3F3C4A',
      deckTint: '#D8D4CC',
      inkHex: '#1C1B24',
      metal: '#B8C4D0',
      velvet: '#2A2342',
      wax: '#E8E4EC',
      rune: '#00E5FF',
      flame: '#FF9E2C'
    },
    crimson_parlor: {
      frameWood: '#5A2524',
      planchetteWood: '#753330',
      deckTint: '#ECD5B0',
      inkHex: '#2D1412',
      metal: '#E2B450',
      velvet: '#3B141D',
      wax: '#EFE0C6',
      rune: '#FF3B6B',
      flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_walnut;
  const runeHex = resolveHex(accentColor, pal.rune);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = boardWidth * 0.68 * S;
  const footH = 0.014 * S;
  const frameH = 0.028 * S;
  const borderW = 0.042 * S;
  const recessDepth = 0.011 * S;
  const deckThick = 0.006 * S;
  const innerW = boardW - borderW * 2;
  const innerD = boardD - borderW * 2;
  const rimTopY = footH + frameH;
  const deckTopY = rimTopY - recessDepth + deckThick;
  const planchetteLen = 0.145 * S;
  const planchetteW = 0.105 * S;
  const planchetteH = 0.016 * S;
  const planchetteLegH = 0.012 * S;
  const rFoot = 0.018 * S;
  const rLens = 0.022 * S;
  const rSaucer = 0.024 * S;
  const rCandle = 0.013 * S;
  const rRivet = 0.0055 * S;

  const L = strictLayout({
    S, boardW, boardD, footH, frameH, borderW, recessDepth, deckThick,
    innerW, innerD, rimTopY, deckTopY,
    planchetteLen, planchetteW, planchetteH, planchetteLegH,
    rFoot, rLens, rSaucer, rCandle, rRivet
  });

  const matFrameWood = makeMat('mat_ouija_frame_wood', 'wood_natural', {
    color: pal.frameWood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPlanchetteWood = makeMat('mat_ouija_planchette_wood', 'wood_natural', {
    color: pal.planchetteWood,
    roughness: 0.66,
    metalness: 0.04
  });
  const matDeckBase = makeMat('mat_ouija_deck_base', 'primary_surface', {
    color: pal.deckTint,
    roughness: 0.78,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_ouija_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_ouija_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_ouija_wax', 'organic_skin', {
    color: pal.wax,
    roughness: 0.62,
    metalness: 0.01
  });
  const matWick = makeMat('mat_ouija_wick', 'secondary_trim', {
    color: '#2A2522',
    roughness: 0.90,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_ouija_lens_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matRune = makeMat('mat_ouija_spirit_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_ouija_candle_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_walnut;
    const rCol = rHex(applied.accentColor, p.rune);
    const fCol = rHex(applied.accentColor, p.flame);
    if (matByName.mat_ouija_frame_wood) matByName.mat_ouija_frame_wood.color.set(p.frameWood);
    if (matByName.mat_ouija_planchette_wood) matByName.mat_ouija_planchette_wood.color.set(p.planchetteWood);
    if (matByName.mat_ouija_deck_base) matByName.mat_ouija_deck_base.color.set(p.deckTint);
    if (matByName.mat_ouija_brass) matByName.mat_ouija_brass.color.set(p.metal);
    if (matByName.mat_ouija_velvet) matByName.mat_ouija_velvet.color.set(p.velvet);
    if (matByName.mat_ouija_wax) matByName.mat_ouija_wax.color.set(p.wax);
    if (matByName.mat_ouija_spirit_rune) {
      matByName.mat_ouija_spirit_rune.color.set(rCol);
      setDayEmissive(matByName.mat_ouija_spirit_rune, rCol, 0.16);
      setNightEmissive(matByName.mat_ouija_spirit_rune, rCol, 1.45);
    }
    if (matByName.mat_ouija_candle_flame) {
      matByName.mat_ouija_candle_flame.color.set(fCol);
      setDayEmissive(matByName.mat_ouija_candle_flame, fCol, 0.42);
      setNightEmissive(matByName.mat_ouija_candle_flame, fCol, 1.65);
    }
  });

  const frameGeo = makeRecessedPanel(L.boardW, L.frameH, L.boardD, L.borderW, L.recessDepth, 0.007 * S, { upAxis: '+y' });
  const frameMesh = markNamedPart(makeMesh('ouija_board_frame', frameGeo, matFrameWood));
  frameMesh.position.set(0, L.footH + L.frameH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const deckGeo = makeRoundedBox(L.innerW - 0.004 * S, L.deckThick, L.innerD - 0.004 * S, 0.0025 * S, 1, 2.5);
  const deckMesh = markNamedPart(makeMesh('ouija_board_deck', deckGeo, matDeckBase));
  deckMesh.position.set(0, L.deckTopY - L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.boardW * 0.84, 0.005 * S, L.boardD * 0.80, 0.002 * S, 1, 2.4);
  const velvetPad = makeMesh('ouija_underside_velvet', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, L.footH - 0.001 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.footH * 0.48],
    [L.rFoot * 0.82, L.footH],
    [L.rFoot * 0.65, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ouija_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.boardW * 0.5 - 0.036 * S), 0, sz * (L.boardD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matBoardFaceDecal = makeCanvasDecal('mat_ouija_face_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, pal.deckTint);
    grad.addColorStop(1, '#B89B72');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.inkHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.inkHex;
    ctx2d.strokeStyle = pal.inkHex;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';

    // Top-left Sun + YES
    const sunX = 76;
    const sunY = 66;
    ctx2d.beginPath();
    ctx2d.arc(sunX, sunY, 15, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let r = 0; r < 8; r++) {
      const a = (r * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(sunX + Math.cos(a) * 18, sunY + Math.sin(a) * 18);
      ctx2d.lineTo(sunX + Math.cos(a) * 26, sunY + Math.sin(a) * 26);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('YES', 148, 68, 90);

    // Top-right Crescent Moon + NO
    const moonX = w - 76;
    const moonY = 66;
    ctx2d.beginPath();
    ctx2d.arc(moonX, moonY, 16, 0.35 * Math.PI, 1.65 * Math.PI, false);
    ctx2d.arc(moonX + 7, moonY, 12, 1.55 * Math.PI, 0.45 * Math.PI, true);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillText('NO', w - 144, 68, 80);

    // Top center star emblem
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? 14 : 5;
      const px = w * 0.5 + Math.cos(a) * rad;
      const py = 58 + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    // Row 1 Arched Alphabet A-M
    const row1 = 'ABCDEFGHIJKLM';
    ctx2d.font = 'bold 25px Georgia, serif';
    for (let i = 0; i < row1.length; i++) {
      const t = i / (row1.length - 1);
      const ang = -0.62 + t * 1.24;
      const rx = w * 0.5 + Math.sin(ang) * 285;
      const ry = 178 - Math.cos(ang) * 44;
      ctx2d.save();
      ctx2d.translate(rx, ry);
      ctx2d.rotate(ang * 0.55);
      ctx2d.fillText(row1[i], 0, 0, 26);
      ctx2d.restore();
    }

    // Row 2 Arched Alphabet N-Z
    const row2 = 'NOPQRSTUVWXYZ';
    for (let i = 0; i < row2.length; i++) {
      const t = i / (row2.length - 1);
      const ang = -0.60 + t * 1.20;
      const rx = w * 0.5 + Math.sin(ang) * 272;
      const ry = 232 - Math.cos(ang) * 38;
      ctx2d.save();
      ctx2d.translate(rx, ry);
      ctx2d.rotate(ang * 0.5);
      ctx2d.fillText(row2[i], 0, 0, 26);
      ctx2d.restore();
    }

    // Numbers 1 2 3 4 5 6 7 8 9 0
    ctx2d.font = 'bold 24px Georgia, serif';
    const nums = '1 2 3 4 5 6 7 8 9 0';
    ctx2d.fillText(nums, w * 0.5, 278, w - 120);

    // Bottom GOODBYE banner
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, 308);
    ctx2d.lineTo(w * 0.72, 308);
    ctx2d.stroke();
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('GOODBYE', w * 0.5, 334, 210);
  }, { width: 512, height: 384, roughness: 0.74, metalness: 0.04 });

  mountSurfaceDecal('ouija_board_face_decal', deckMesh, matBoardFaceDecal, [L.innerW * 0.96, L.innerD * 0.96], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front & rear brass rim crest plaques + spirit cabochons
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const plaque = makeMesh(`ouija_rim_plaque_${tag}`, plaqueGeo, matBrass);
    plaque.position.set(0, L.footH + L.frameH * 0.54, sz * (L.boardD * 0.5 + 0.003 * S));
    animGroup.add(plaque);

    const cab = makeMesh(`ouija_rim_gem_${tag}`, gemGeo, matRune, false);
    cab.position.set(0, L.footH + L.frameH * 0.54, sz * (L.boardD * 0.5 + 0.0095 * S));
    animGroup.add(cab);
  }
  plaqueGeo.dispose();
  gemGeo.dispose();

  if (hasCornerFiligree) {
    const armLen = 0.056 * S;
    const armThick = 0.018 * S;
    const bracketPts = [
      [0, 0],
      [armLen, 0],
      [armLen, armThick],
      [armThick, armThick],
      [armThick, armLen],
      [0, armLen]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.006 * S, 0.0018 * S, {
      axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const cornerConfigs = [
      ['fl', -1, 1, 0],
      ['fr', 1, 1, Math.PI * 0.5],
      ['br', 1, -1, Math.PI],
      ['bl', -1, -1, -Math.PI * 0.5]
    ];
    for (const [cTag, sx, sz, ry] of cornerConfigs) {
      const cx = sx * (L.boardW * 0.5 + 0.001 * S);
      const cz = sz * (L.boardD * 0.5 + 0.001 * S);
      const bracket = makeMesh(`ouija_corner_bracket_${cTag}`, bracketGeo, matBrass);
      bracket.position.set(cx, L.rimTopY + 0.0015 * S, cz);
      bracket.rotation.y = ry;
      animGroup.add(bracket);

      const rivA = makeMesh(`ouija_corner_rivet_${cTag}_a`, rivetGeo, matBrass);
      rivA.position.set(cx - sx * (armLen * 0.72), L.rimTopY + 0.0055 * S, cz - sz * (armThick * 0.52));
      animGroup.add(rivA);

      const rivB = makeMesh(`ouija_corner_rivet_${cTag}_b`, rivetGeo, matBrass);
      rivB.position.set(cx - sx * (armThick * 0.52), L.rimTopY + 0.0055 * S, cz - sz * (armLen * 0.72));
      animGroup.add(rivB);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();
  }

  // Articulated Planchette on zeroed pivot
  const planchettePivot = markNamedPart(mountPivotAtLocal('planchette_pivot', animGroup, [0, L.deckTopY, 0], {
    role: 'planchette_glide',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-65, 65] }
  }));
  const planchetteOffset = makeOffsetGroup(planchettePivot, 'planchette_offset', {
    rot: [0, -0.34, 0],
    pos: [L.innerW * 0.16, 0, L.innerD * 0.09]
  });

  // Sculpted teardrop planchette with hollow circular viewing window
  const pOuter = [];
  const pSegs = 20;
  for (let i = 0; i < pSegs; i++) {
    const a = (i / pSegs) * Math.PI * 2;
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);
    const px = sinA * (L.planchetteW * 0.5) * (1 - 0.34 * Math.max(0, cosA));
    const pz = cosA > 0
      ? cosA * (L.planchetteLen * 0.58)
      : cosA * (L.planchetteLen * 0.42);
    pOuter.push([px, pz]);
  }
  const lensZOffset = -0.004 * S;
  const pHole = [];
  const hSegs = 14;
  for (let i = 0; i < hSegs; i++) {
    const a = -(i / hSegs) * Math.PI * 2;
    pHole.push([Math.cos(a) * L.rLens, lensZOffset + Math.sin(a) * L.rLens]);
  }

  const planchetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pOuter, L.planchetteH, 0.0035 * S, {
    axis: 'y',
    bevelSegments: 2,
    holes: [pHole]
  }));
  const planchetteMesh = markNamedPart(makeMesh('ouija_planchette_body', planchetteGeo, matPlanchetteWood));
  planchetteMesh.position.set(0, L.planchetteLegH + L.planchetteH * 0.5, 0);
  planchetteOffset.add(planchetteMesh);
  planchetteGeo.dispose();

  const lensBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLens * 0.88, 0],
    [L.rLens * 1.24, 0],
    [L.rLens * 1.24, L.planchetteH + 0.005 * S],
    [L.rLens * 0.88, L.planchetteH + 0.005 * S],
    [L.rLens * 0.88, 0]
  ], 18));
  const lensBezel = markNamedPart(makeMesh('ouija_planchette_bezel', lensBezelGeo, matBrass));
  lensBezel.position.set(0, L.planchetteLegH - 0.001 * S, -lensZOffset);
  planchetteOffset.add(lensBezel);
  lensBezelGeo.dispose();

  const lensGlassGeo = makeLatheProfile([
    [0, 0.003 * S],
    [L.rLens * 0.92, 0.003 * S],
    [L.rLens * 0.92, 0.007 * S],
    [L.rLens * 0.50, 0.011 * S],
    [0, 0.012 * S]
  ], 16);
  const lensGlass = markNamedPart(makeMesh('ouija_planchette_lens', lensGlassGeo, matGlass, false));
  lensGlass.position.set(0, L.planchetteLegH + 0.002 * S, -lensZOffset);
  planchetteOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const pointerPts = [
    [0, 0.022 * S],
    [0.011 * S, -0.006 * S],
    [0, -0.002 * S],
    [-0.011 * S, -0.006 * S]
  ];
  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pointerPts, 0.006 * S, 0.0016 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const pointerFinial = makeMesh('ouija_planchette_pointer', pointerGeo, matBrass);
  pointerFinial.position.set(0, L.planchetteLegH + L.planchetteH + 0.0015 * S, -L.planchetteLen * 0.45);
  planchetteOffset.add(pointerFinial);
  pointerGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.002 * S],
    [0.0065 * S, -0.002 * S],
    [0.0055 * S, L.planchetteLegH * 0.45],
    [0.0075 * S, L.planchetteLegH + 0.003 * S],
    [0, L.planchetteLegH + 0.003 * S]
  ], 10));
  const padGeo = new THREE.CylinderGeometry(0.0072 * S, 0.0072 * S, 0.003 * S, 8);
  const legCoords = [
    ['front', 0, -L.planchetteLen * 0.34],
    ['back_l', -L.planchetteW * 0.28, L.planchetteLen * 0.24],
    ['back_r', L.planchetteW * 0.28, L.planchetteLen * 0.24]
  ];
  for (const [lTag, lx, lz] of legCoords) {
    const leg = makeMesh(`ouija_planchette_leg_${lTag}`, legGeo, matBrass);
    leg.position.set(lx, 0, lz);
    planchetteOffset.add(leg);

    const pad = makeMesh(`ouija_planchette_felt_${lTag}`, padGeo, matVelvet);
    pad.position.set(lx, 0.0005 * S, lz);
    planchetteOffset.add(pad);
  }
  legGeo.dispose();
  padGeo.dispose();

  // Standard energy core pivot at the planchette viewing lens
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', planchetteOffset, [0, L.planchetteLegH + L.planchetteH * 0.65, -lensZOffset], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const runeRingGeo = new THREE.TorusGeometry(L.rLens * 0.90, 0.0022 * S, 8, 18);
  const runeRing = makeMesh('ouija_lens_spirit_ring', runeRingGeo, matRune, false);
  runeRing.rotation.x = Math.PI * 0.5;
  corePivot.add(runeRing);
  runeRingGeo.dispose();

  if (hasRitualCandles) {
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.002 * S],
      [L.rSaucer * 0.72, -0.002 * S],
      [L.rSaucer, 0.006 * S],
      [L.rSaucer * 0.90, 0.008 * S],
      [L.rSaucer * 0.55, 0.003 * S],
      [0, 0.003 * S]
    ], 14));
    const dripGeo = makeSmoothBlob(0.0055 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 0.7, scaleY: 2.2, scaleZ: 0.7, seed: 19 });
    const wickGeo = new THREE.CylinderGeometry(0.0014 * S, 0.0016 * S, 0.011 * S, 6);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.0042 * S, 0.004 * S],
      [0.0062 * S, 0.011 * S],
      [0.0032 * S, 0.022 * S],
      [0, 0.030 * S]
    ], 10);

    const candleConfigs = [
      ['l', -1, 0.078 * S, 1],
      ['r', 1, 0.060 * S, -1]
    ];
    for (const [cSide, sx, cH, tiltDir] of candleConfigs) {
      const cx = sx * (L.boardW * 0.5 - L.borderW * 0.54);
      const cz = -(L.boardD * 0.5 - L.borderW * 0.54);
      const baseY = L.rimTopY + (hasCornerFiligree ? 0.0035 * S : 0.0);

      const saucer = markNamedPart(makeMesh(`ouija_candle_saucer_${cSide}`, saucerGeo, matBrass));
      saucer.position.set(cx, baseY, cz);
      animGroup.add(saucer);

      const candleGeo = makeLatheProfile([
        [0, 0.002 * S],
        [L.rCandle, 0.002 * S],
        [L.rCandle * 0.96, cH * 0.65],
        [L.rCandle * 1.04, cH],
        [L.rCandle * 0.70, cH - 0.004 * S],
        [0, cH - 0.005 * S]
      ], 12);
      const candle = markNamedPart(makeMesh(`ouija_candle_wax_${cSide}`, candleGeo, matWax));
      candle.position.set(cx, baseY + 0.002 * S, cz);
      candle.rotation.z = tiltDir * (0.018 + rand() * 0.015);
      animGroup.add(candle);
      candleGeo.dispose();

      const drip = makeMesh(`ouija_candle_drip_${cSide}`, dripGeo, matWax);
      drip.position.set(cx - sx * (L.rCandle * 0.88), baseY + cH * 0.72, cz + 0.005 * S);
      animGroup.add(drip);

      const wick = makeMesh(`ouija_candle_wick_${cSide}`, wickGeo, matWick);
      wick.position.set(cx, baseY + cH + 0.002 * S, cz);
      animGroup.add(wick);

      const flame = markNamedPart(makeMesh(`ouija_candle_flame_${cSide}`, flameGeo, matFlame, false));
      flame.position.set(cx, baseY + cH + 0.006 * S, cz);
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    dripGeo.dispose();
    wickGeo.dispose();
    flameGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', planchetteOffset, [0, L.planchetteLegH + L.planchetteH + 0.010 * S, -lensZOffset], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ouija_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}