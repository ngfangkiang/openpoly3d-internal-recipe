// Asset: toy_domino_tile | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tabletop toy domino tile with 3D inlaid pips, brass spinner, carved back crest, and optional display cradle.

export const meta = {
  id: 'toy_domino_tile',
  name: 'Toy Domino Tile',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_game_piece', 'customizable_colorway'],
  sceneTags: ['domino', 'toy', 'boardgame', 'tile', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip point for picking up or placing the domino tile'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'rainbow_wood', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasBrassTrimAndStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pipStyle: {
      type: 'select',
      group: 'structure',
      default: 'double_six',
      options: ['double_six', 'lucky_five_three', 'royal_four_two']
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Double-Six',
      values: {
        colorway: 'classic_ivory',
        accentColor: '',
        tileHeight: 0.44,
        hasBrassTrimAndStand: true,
        pipStyle: 'double_six',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Four-Two',
      values: {
        colorway: 'rainbow_wood',
        accentColor: '',
        tileHeight: 0.34,
        hasBrassTrimAndStand: false,
        pipStyle: 'royal_four_two',
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Heirloom Double-Six',
      values: {
        colorway: 'midnight_gold',
        accentColor: '',
        tileHeight: 0.54,
        hasBrassTrimAndStand: true,
        pipStyle: 'double_six',
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Luminous Arcade Five-Three',
      values: {
        colorway: 'midnight_gold',
        accentColor: '#00E5FF',
        tileHeight: 0.46,
        hasBrassTrimAndStand: true,
        pipStyle: 'lucky_five_three',
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Bare Five-Three',
      values: {
        colorway: 'rainbow_wood',
        accentColor: '#FF3B6B',
        tileHeight: 0.50,
        hasBrassTrimAndStand: false,
        pipStyle: 'lucky_five_three',
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'wooden_polyhedral_dice_set',
    'stylized_chess_king_piece',
    'tabletop_card_deck_box',
    'brass_hourglass_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'rainbow_wood', 'midnight_gold'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileHeight = clamp(options.tileHeight, 0.34, 0.54, 0.44);
  const hasBrassTrimAndStand = options.hasBrassTrimAndStand !== undefined ? Boolean(options.hasBrassTrimAndStand) : true;
  const pipStyle = pick(options.pipStyle, ['double_six', 'lucky_five_three', 'royal_four_two'], 'double_six');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tileHeight, hasBrassTrimAndStand, pipStyle, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_ivory: {
      body: '#FFF6E5',
      trim: '#2F6FD6',
      stand: '#9C6B3F',
      metal: '#D4A24C',
      pipTop: '#D93848',
      pipBot: '#2F6FD6',
      decalBg: '#234C9A',
      decalInk: '#F6D37B'
    },
    rainbow_wood: {
      body: '#E8C594',
      trim: '#C93B4B',
      stand: '#8B5A32',
      metal: '#B8C4D0',
      pipTop: '#3B8C5A',
      pipBot: '#E68A2E',
      decalBg: '#8E2836',
      decalInk: '#FFF2D6'
    },
    midnight_gold: {
      body: '#2E333B',
      trim: '#4A3B5E',
      stand: '#5A3A22',
      metal: '#E6B84C',
      pipTop: '#FF9E2C',
      pipBot: '#00D4E6',
      decalBg: '#1D222B',
      decalInk: '#F0C15A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const pipTopHex = resolveHex(accentColor, pal.pipTop);
  const pipBotHex = resolveHex(accentColor, pal.pipBot);

  const S = scaleVal;
  const tileH = tileHeight * S;
  const tileW = tileH * 0.54;
  const tileD = tileH * 0.21;
  const bevelR = 0.018 * S;
  const footH = hasBrassTrimAndStand ? 0.016 * S : 0;
  const standH = hasBrassTrimAndStand ? 0.052 * S : 0;
  const standW = tileW + 0.072 * S;
  const standD = tileD + 0.086 * S;
  const standWall = 0.024 * S;
  const standRecessD = standH * 0.62;
  const tileBotY = hasBrassTrimAndStand ? (footH + standH - standRecessD - 0.008 * S) : 0;
  const tileCenterY = tileBotY + tileH * 0.5;
  const rSpinner = 0.022 * S;
  const rPip = 0.0185 * S;
  const rStud = 0.0075 * S;

  const L = strictLayout({
    S, tileH, tileW, tileD, bevelR,
    footH, standH, standW, standD, standWall, standRecessD,
    tileBotY, tileCenterY, rSpinner, rPip, rStud
  });

  const matBody = makeMat('mat_domino_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'rainbow_wood' ? 0.58 : 0.42,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_domino_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.52,
    metalness: 0.06
  });
  const matStand = makeMat('mat_domino_stand', 'wood_natural', {
    color: pal.stand,
    roughness: 0.78,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_domino_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPipTop = makeMat('mat_domino_pip_top', 'emissive_core', {
    color: pipTopHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pipTopHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: pipTopHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pipTopHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matPipBot = makeMat('mat_domino_pip_bot', 'emissive_core', {
    color: pipBotHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pipBotHex,
    emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: pipBotHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pipBotHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const topHex = rHex(applied.accentColor, p.pipTop);
    const botHex = rHex(applied.accentColor, p.pipBot);
    if (matByName.mat_domino_body) {
      matByName.mat_domino_body.color.set(p.body);
      matByName.mat_domino_body.roughness = applied.colorway === 'rainbow_wood' ? 0.58 : 0.42;
    }
    if (matByName.mat_domino_trim) matByName.mat_domino_trim.color.set(p.trim);
    if (matByName.mat_domino_stand) matByName.mat_domino_stand.color.set(p.stand);
    if (matByName.mat_domino_metal) matByName.mat_domino_metal.color.set(p.metal);
    if (matByName.mat_domino_pip_top) {
      matByName.mat_domino_pip_top.color.set(topHex);
      setDayEmissive(matByName.mat_domino_pip_top, topHex, 0.08);
      setNightEmissive(matByName.mat_domino_pip_top, topHex, 1.25);
    }
    if (matByName.mat_domino_pip_bot) {
      matByName.mat_domino_pip_bot.color.set(botHex);
      setDayEmissive(matByName.mat_domino_pip_bot, botHex, 0.06);
      setNightEmissive(matByName.mat_domino_pip_bot, botHex, 1.15);
    }
  });

  // Primary Domino Body
  const bodyGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD, L.bevelR, { segments: 3, smoothness: 2.35 });
  const bodyMesh = markNamedPart(makeMesh('domino_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.tileCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Secondary Side Grip Rails & End Trim Caps
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.tileH - 0.105 * S, L.tileD * 0.42, 0.005 * S, 2, 2.5));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = markNamedPart(makeMesh(`domino_side_rail_${sideTag}`, sideRailGeo, matTrim));
    rail.position.set(sx * (L.tileW * 0.5 - 0.002 * S), L.tileCenterY, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW * 0.58, 0.014 * S, L.tileD * 0.46, 0.004 * S, 2, 2.5));
  const topCap = markNamedPart(makeMesh('domino_end_cap_top', endCapGeo, matTrim));
  topCap.position.set(0, L.tileBotY + L.tileH - 0.002 * S, 0);
  animGroup.add(topCap);

  const botCap = markNamedPart(makeMesh('domino_end_cap_bot', endCapGeo, matTrim));
  botCap.position.set(0, L.tileBotY + 0.004 * S, 0);
  animGroup.add(botCap);
  endCapGeo.dispose();

  // Center Divider Bar & Brass Spinner
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.042 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const dividerMesh = markNamedPart(makeMesh('domino_divider_bar', dividerGeo, matBrass));
  dividerMesh.position.set(0, L.tileCenterY, L.tileD * 0.5 + 0.001 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const spinnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpinner, 0],
    [L.rSpinner * 0.94, 0.007 * S],
    [L.rSpinner * 0.62, 0.014 * S],
    [0, 0.017 * S]
  ], 16));
  const spinnerMesh = markNamedPart(makeMesh('domino_center_spinner', spinnerGeo, matBrass));
  spinnerMesh.rotation.x = Math.PI * 0.5;
  spinnerMesh.position.set(0, L.tileCenterY, L.tileD * 0.5 + 0.005 * S);
  animGroup.add(spinnerMesh);
  spinnerGeo.dispose();

  const spinnerRingGeo = new THREE.TorusGeometry(L.rSpinner * 1.12, 0.0042 * S, 8, 18);
  const spinnerRing = markNamedPart(makeMesh('domino_center_spinner_ring', spinnerRingGeo, matPipTop, false));
  spinnerRing.position.set(0, L.tileCenterY, L.tileD * 0.5 + 0.009 * S);
  animGroup.add(spinnerRing);
  spinnerRingGeo.dispose();

  // 3D Sculpted Pips with Inlaid Brass Bezels
  const PIP_GRID = {
    2: [[-1, 1], [1, -1]],
    3: [[-1, 1], [0, 0], [1, -1]],
    4: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
    5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
    6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]]
  };
  const PIP_PRESET_MAP = {
    double_six: [6, 6],
    lucky_five_three: [5, 3],
    royal_four_two: [4, 2]
  };
  const [topCount, botCount] = PIP_PRESET_MAP[pipStyle] || [6, 6];
  const pipDx = L.tileW * 0.245;
  const pipDy = L.tileH * 0.112;
  const yTopCenter = L.tileCenterY + L.tileH * 0.235;
  const yBotCenter = L.tileCenterY - L.tileH * 0.235;

  const pipDomeGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
  const pipBezelGeo = new THREE.TorusGeometry(L.rPip * 1.02, 0.0032 * S, 6, 14);

  const topCoords = PIP_GRID[topCount] || PIP_GRID[6];
  for (let i = 0; i < topCoords.length; i++) {
    const [gx, gy] = topCoords[i];
    const px = gx * pipDx;
    const py = yTopCenter + gy * pipDy;

    const pip = makeMesh(`domino_pip_top_${i + 1}`, pipDomeGeo, matPipTop, false);
    pip.scale.set(1, 1, 0.54);
    pip.position.set(px, py, L.tileD * 0.5 + 0.0015 * S);
    animGroup.add(pip);

    const bezel = makeMesh(`domino_pip_top_bezel_${i + 1}`, pipBezelGeo, matBrass, false);
    bezel.position.set(px, py, L.tileD * 0.5 + 0.001 * S);
    animGroup.add(bezel);
  }

  const botCoords = PIP_GRID[botCount] || PIP_GRID[6];
  for (let i = 0; i < botCoords.length; i++) {
    const [gx, gy] = botCoords[i];
    const px = gx * pipDx;
    const py = yBotCenter + gy * pipDy;

    const pip = makeMesh(`domino_pip_bot_${i + 1}`, pipDomeGeo, matPipBot, false);
    pip.scale.set(1, 1, 0.54);
    pip.position.set(px, py, L.tileD * 0.5 + 0.0015 * S);
    animGroup.add(pip);

    const bezel = makeMesh(`domino_pip_bot_bezel_${i + 1}`, pipBezelGeo, matBrass, false);
    bezel.position.set(px, py, L.tileD * 0.5 + 0.001 * S);
    animGroup.add(bezel);
  }
  pipDomeGeo.dispose();
  pipBezelGeo.dispose();

  // Back Face Ornamental Plaque, Corner Studs & Vintage Crest Decal (-Z)
  const backPlaqueW = L.tileW * 0.72;
  const backPlaqueH = L.tileH * 0.76;
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlaqueW, backPlaqueH, 0.014 * S, 0.005 * S, 2, 2.5));
  const backPlaque = markNamedPart(makeMesh('domino_back_plaque', backPlaqueGeo, matTrim));
  backPlaque.position.set(0, L.tileCenterY, -L.tileD * 0.5 - 0.002 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  let studIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      studIdx += 1;
      const stud = makeMesh(`domino_back_stud_${studIdx}`, studGeo, matBrass);
      stud.position.set(
        sx * (backPlaqueW * 0.5 - 0.018 * S),
        L.tileCenterY + sy * (backPlaqueH * 0.5 - 0.018 * S),
        -L.tileD * 0.5 - 0.0085 * S
      );
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_domino_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 58);
    ctx2d.lineTo(w - 48, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 58);
    ctx2d.lineTo(48, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOMINO', w * 0.5, h * 0.25, w - 76);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(`${topCount} - ${botCount}`, w * 0.5, h * 0.75, w - 76);
  }, { width: 256, height: 384, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('domino_back_emblem_decal', backPlaque, matBackDecal, [backPlaqueW * 0.84, backPlaqueH * 0.86], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional Brass Corner Bumpers & Crafted Wooden Display Cradle
  if (hasBrassTrimAndStand) {
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, L.tileD + 0.012 * S, 0.008 * S, 2, 2.6));
    let cIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        cIdx += 1;
        const cap = makeMesh(`domino_corner_cap_${cIdx}`, cornerCapGeo, matBrass);
        cap.position.set(
          sx * (L.tileW * 0.5 - 0.013 * S),
          L.tileCenterY + sy * (L.tileH * 0.5 - 0.013 * S),
          0
        );
        animGroup.add(cap);
      }
    }
    cornerCapGeo.dispose();

    const standGeo = makeRecessedPanel(L.standW, L.standH, L.standD, L.standWall, L.standRecessD, 0.009 * S, { upAxis: '+y' });
    const standMesh = markNamedPart(makeMesh('domino_stand_base', standGeo, matStand));
    standMesh.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(standMesh);
    standGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.022 * S, L.footH * 0.55],
      [0.018 * S, L.footH + 0.004 * S],
      [0, L.footH + 0.004 * S]
    ], 12));
    let fIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        fIdx += 1;
        const foot = makeMesh(`domino_stand_foot_${fIdx}`, footGeo, matBrass);
        foot.position.set(sx * (L.standW * 0.5 - 0.034 * S), 0, sz * (L.standD * 0.5 - 0.032 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.standH * 0.68, L.standD * 0.42, 0.004 * S, 2, 2.5));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const clasp = makeMesh(`domino_stand_clasp_${sideTag}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.standW * 0.5 + 0.001 * S), L.footH + L.standH * 0.52, 0);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.44, L.standH * 0.50, 0.012 * S, 0.004 * S, 2, 2.5));
    const standPlaque = markNamedPart(makeMesh('domino_stand_nameplate', plaqueGeo, matBrass));
    standPlaque.position.set(0, L.footH + L.standH * 0.50, L.standD * 0.5 + 0.002 * S);
    animGroup.add(standPlaque);
    plaqueGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.tileCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_domino_main',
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