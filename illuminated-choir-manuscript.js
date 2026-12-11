// Asset: illuminated_choir_manuscript | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'illuminated_choir_manuscript',
  name: 'Illuminated Choir Manuscript',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'readable_lore', 'customizable_colorway'],
  sceneTags: ['manuscript', 'choir', 'book', 'codex', 'illuminated', 'cathedral', 'medieval', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the open parchment spread for placing reading lenses, seals, or glowing runes',
    top_stack: 'Outer cover center for stacking candles, wax seals, or small props when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_crimson',
      options: ['cathedral_crimson', 'royal_lapis', 'monastic_vellum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    folioWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasBookCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cathedral Choir Folio',
      values: { colorway: 'cathedral_crimson', accentColor: '', folioWidth: 0.76, hasBookCradle: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Monastic Codex',
      values: { colorway: 'monastic_vellum', accentColor: '', folioWidth: 0.56, hasBookCradle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Antiphonary',
      values: { colorway: 'royal_lapis', accentColor: '', folioWidth: 0.96, hasBookCradle: true, openAmount: 0.95, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Candlelit Vespers Folio',
      values: { colorway: 'royal_lapis', accentColor: '#FF9E2C', folioWidth: 0.80, hasBookCradle: true, openAmount: 0.80, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tabletop Illuminated Gradual',
      values: { colorway: 'monastic_vellum', accentColor: '#00E5FF', folioWidth: 0.88, hasBookCradle: false, openAmount: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_oak_lectern',
    'brass_cathedral_candelabra',
    'illuminated_scroll_case',
    'gilded_reliquary_casket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_crimson', 'royal_lapis', 'monastic_vellum'], 'cathedral_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const folioWidth = clamp(options.folioWidth, 0.56, 0.96, 0.76);
  const hasBookCradle = options.hasBookCradle !== undefined ? Boolean(options.hasBookCradle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, folioWidth, hasBookCradle, openAmount, nightMode, scale: scaleVal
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
    cathedral_crimson: {
      leather: '#7D2230',
      wood: '#7A4E2B',
      parchment: '#F4E8CD',
      velvet: '#9C2B3B',
      ribbonAlt: '#2C5AA0',
      brass: '#D8A84E',
      goldLeaf: '#EBC258',
      iron: '#3E4550',
      gem: '#FF9E2C'
    },
    royal_lapis: {
      leather: '#23427A',
      wood: '#5E3D24',
      parchment: '#F7EED8',
      velvet: '#1E3664',
      ribbonAlt: '#B83344',
      brass: '#E0B454',
      goldLeaf: '#F2C95E',
      iron: '#343C48',
      gem: '#00E5FF'
    },
    monastic_vellum: {
      leather: '#5E3B24',
      wood: '#8A5D36',
      parchment: '#EFE0BE',
      velvet: '#34684A',
      ribbonAlt: '#A8323E',
      brass: '#C99746',
      goldLeaf: '#E0B44E',
      iron: '#43403D',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bookW = folioWidth * S;
  const bookD = folioWidth * 0.74 * S;
  const boardThick = 0.034 * S;
  const pageBlockH = 0.112 * S;
  const cradleH = hasBookCradle ? 0.145 * S : 0.0;
  const footH = hasBookCradle ? 0.0 : 0.018 * S;
  const bookBaseY = cradleH + footH;
  const lowerBoardCenterY = bookBaseY + boardThick * 0.5;
  const pageBlockBotY = bookBaseY + boardThick;
  const pageBlockTopY = pageBlockBotY + pageBlockH;
  const hingeY = pageBlockTopY + boardThick * 0.5;
  const hingeZ = -bookD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.5, 2.35);

  const L = strictLayout({
    S, bookW, bookD, boardThick, pageBlockH, cradleH, footH,
    bookBaseY, lowerBoardCenterY, pageBlockBotY, pageBlockTopY,
    hingeY, hingeZ, smooth
  });

  const matLeather = makeMat('mat_manuscript_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matParchment = makeMat('mat_vellum_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matVelvet = makeMat('mat_velvet_ribbon', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matRibbonAlt = makeMat('mat_ribbon_alt', 'cloth_accent', {
    color: pal.ribbonAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_ornate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matGoldLeaf = makeMat('mat_gilded_edges', 'metal_hardware', {
    color: pal.goldLeaf, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWax = makeMat('mat_beeswax_candle', 'organic_skin', {
    color: '#F5E7C4', roughness: 0.48, metalness: 0.02
  });
  const matGem = makeMat('mat_relic_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matChantDecal = makeCanvasDecal('mat_chant_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E9CE';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#9E2A38';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    for (const [cx, cy] of [[34, 34], [w - 34, 34], [34, h - 34], [w - 34, h - 34]]) {
      ctx2d.fillStyle = '#264E8A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2C95E';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#244A86';
    ctx2d.fillRect(52, 54, 128, 128);
    ctx2d.strokeStyle = '#EBC258';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(52, 54, 128, 128);
    ctx2d.fillStyle = '#F2C95E';
    ctx2d.font = 'bold 94px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', 116, 122, 108);

    ctx2d.fillStyle = '#8B1E2B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CANTATE DOMINO', 198, 86, w - 252);
    ctx2d.fillStyle = '#3B2C1F';
    ctx2d.font = 'italic 20px serif';
    ctx2d.fillText('Canticum novum · Tonus IV', 198, 122, w - 252);

    const drawStave = (x0, y0, staveW, seedOff) => {
      ctx2d.strokeStyle = '#B8333D';
      ctx2d.lineWidth = 2.5;
      for (let li = 0; li < 4; li++) {
        const ly = y0 + li * 12;
        ctx2d.beginPath();
        ctx2d.moveTo(x0, ly);
        ctx2d.lineTo(x0 + staveW, ly);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#1E1A16';
      ctx2d.fillRect(x0 + 8, y0 + 10, 10, 18);
      const count = Math.floor((staveW - 44) / 26);
      for (let ni = 0; ni < count; ni++) {
        const nx = x0 + 34 + ni * 26;
        const step = ((ni * 3 + seedOff) % 5);
        const ny = y0 + step * 7;
        ctx2d.fillRect(nx, ny, 12, 10);
        if (ni % 3 === 1) {
          ctx2d.fillRect(nx + 10, ny - 6, 3, 22);
        }
      }
    };

    drawStave(198, 148, w - 252, 1);
    drawStave(52, 222, w - 104, 2);
    drawStave(52, 306, w - 104, 4);
    drawStave(52, 390, w - 104, 0);

    ctx2d.fillStyle = '#3C2A1E';
    ctx2d.font = '18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('Alleluia · Laudate eum in psalterio et cithara', w * 0.5, 456, w - 120);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04 });

  const matFrontispieceDecal = makeCanvasDecal('mat_frontispiece_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#8C2230';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    ctx2d.fillStyle = '#1E3C72';
    ctx2d.beginPath();
    ctx2d.moveTo(86, 390);
    ctx2d.lineTo(86, 200);
    ctx2d.quadraticCurveTo(86, 82, w * 0.5, 62);
    ctx2d.quadraticCurveTo(w - 86, 82, w - 86, 200);
    ctx2d.lineTo(w - 86, 390);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#EBC258';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = '#F5CF6B';
    for (const [sx, sy, sr] of [[156, 152, 5], [356, 152, 5], [202, 118, 4], [310, 118, 4], [142, 232, 4], [370, 232, 4]]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#F2C95E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 224, 62, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#9E2A38';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 224, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 224, 18, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#8B1E2B';
    ctx2d.fillRect(68, 404, w - 136, 54);
    ctx2d.strokeStyle = '#EBC258';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(68, 404, w - 136, 54);
    ctx2d.fillStyle = '#FFF4D2';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTIPHONARIUM', w * 0.5, 432, w - 160);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_manuscript_leather) matByName.mat_manuscript_leather.color.set(p.leather);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_vellum_parchment) matByName.mat_vellum_parchment.color.set(p.parchment);
    if (matByName.mat_velvet_ribbon) matByName.mat_velvet_ribbon.color.set(p.velvet);
    if (matByName.mat_ribbon_alt) matByName.mat_ribbon_alt.color.set(p.ribbonAlt);
    if (matByName.mat_ornate_brass) matByName.mat_ornate_brass.color.set(p.brass);
    if (matByName.mat_gilded_edges) matByName.mat_gilded_edges.color.set(p.goldLeaf);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_relic_gem) {
      matByName.mat_relic_gem.color.set(gHex);
      setDayEmissive(matByName.mat_relic_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_relic_gem, gHex, 1.35);
    }
  });

  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  if (hasBookCradle) {
    const plinthH = L.cradleH * 0.34;
    const plinthW = L.bookW * 1.06;
    const plinthD = L.bookD * 0.96;
    const plinthGeo = makeRoundedBox(plinthW, plinthH, plinthD, 0.015 * S, 2, L.smooth);
    const plinthMesh = markNamedPart(makeMesh('cradle_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deckH = L.cradleH * 0.28;
    const deckGeo = makeRoundedBox(L.bookW * 0.96, deckH, L.bookD * 0.86, 0.013 * S, 2, L.smooth);
    const deckMesh = markNamedPart(makeMesh('cradle_upper_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.cradleH - deckH * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const padGeo = makeRoundedBox(L.bookW * 0.90, 0.014 * S, L.bookD * 0.80, 0.006 * S, 1, 2.3);
    const padMesh = makeMesh('cradle_velvet_pad', padGeo, matVelvet);
    padMesh.position.set(0, L.cradleH + 0.002 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const cheekPts = [
      [-L.bookD * 0.36, 0],
      [L.bookD * 0.36, 0],
      [L.bookD * 0.30, L.cradleH * 0.62],
      [-L.bookD * 0.30, L.cradleH * 0.62]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.044 * S, 0.007 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
      cheek.position.set(sx * L.bookW * 0.36, plinthH * 0.72, 0);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const stopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW * 0.86, 0.026 * S, 0.032 * S, 0.009 * S, 2, 2.4));
    const stopRail = markNamedPart(makeMesh('cradle_front_lip', stopRailGeo, matWood));
    stopRail.position.set(0, L.cradleH + 0.008 * S, L.bookD * 0.5 + 0.020 * S);
    animGroup.add(stopRail);
    stopRailGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.016 * S, 0.004 * S], [0.020 * S, 0.018 * S], [0.010 * S, 0.032 * S], [0, 0.038 * S]
    ], 12));
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`cradle_lip_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.rotation.z = -sx * Math.PI * 0.5;
      finial.position.set(sx * (L.bookW * 0.43 - 0.004 * S), L.cradleH + 0.008 * S, L.bookD * 0.5 + 0.020 * S);
      animGroup.add(finial);
    }
    finialGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, plinthH + 0.010 * S, 0.056 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const br = makeMesh(`cradle_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
        br.position.set(sx * (plinthW * 0.5 - 0.020 * S), plinthH * 0.5 + 0.002 * S, sz * (plinthD * 0.5 - 0.020 * S));
        animGroup.add(br);
      }
    }
    bracketGeo.dispose();

    const sconceArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    const sconceArmL = makeMesh('cradle_candle_arm', sconceArmGeo, matBrass);
    sconceArmL.position.set(plinthW * 0.5 + 0.036 * S, plinthH * 0.60, -L.bookD * 0.14);
    animGroup.add(sconceArmL);

    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.044 * S, 0.004 * S], [0.052 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 14));
    const saucer = markNamedPart(makeMesh('choir_candle_holder', saucerGeo, matBrass));
    saucer.position.set(plinthW * 0.5 + 0.072 * S, plinthH * 0.62, -L.bookD * 0.14);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const candleGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.019 * S, 0.105 * S], [0.015 * S, 0.118 * S], [0, 0.115 * S]
    ], 12);
    const candle = makeMesh('choir_beeswax_candle', candleGeo, matWax);
    candle.position.set(plinthW * 0.5 + 0.072 * S, plinthH * 0.62 + 0.036 * S, -L.bookD * 0.14);
    candle.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(candle);
    candleGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.011 * S, 0.014 * S], [0.009 * S, 0.032 * S], [0, 0.046 * S]
    ], 8)));
    const flame = makeMesh('choir_candle_flame', flameGeo, matGem, false);
    flame.position.set(plinthW * 0.5 + 0.072 * S, plinthH * 0.62 + 0.148 * S, -L.bookD * 0.14);
    animGroup.add(flame);
    flameGeo.dispose();

    const inkArmR = makeMesh('cradle_inkwell_arm', sconceArmGeo, matBrass);
    inkArmR.position.set(-plinthW * 0.5 - 0.034 * S, plinthH * 0.60, L.bookD * 0.12);
    animGroup.add(inkArmR);
    sconceArmGeo.dispose();

    const inkwellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.034 * S, 0.004 * S], [0.038 * S, 0.026 * S], [0.024 * S, 0.046 * S],
      [0.028 * S, 0.056 * S], [0.016 * S, 0.058 * S], [0, 0.054 * S]
    ], 14));
    const inkwell = markNamedPart(makeMesh('scribe_brass_inkwell', inkwellGeo, matBrass));
    inkwell.position.set(-plinthW * 0.5 - 0.068 * S, plinthH * 0.62, L.bookD * 0.12);
    animGroup.add(inkwell);
    inkwellGeo.dispose();

    const quillGeo = makeTaperedTube([
      [0, 0, 0],
      [-0.018 * S, 0.065 * S, -0.012 * S],
      [-0.046 * S, 0.135 * S, -0.028 * S],
      [-0.068 * S, 0.190 * S, -0.040 * S]
    ], [0.004 * S, 0.012 * S, 0.018 * S, 0.004 * S], 12, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
    const quill = makeMesh('scribe_goose_quill', quillGeo, matParchment);
    quill.position.set(-plinthW * 0.5 - 0.068 * S, plinthH * 0.62 + 0.044 * S, L.bookD * 0.12);
    animGroup.add(quill);
    quillGeo.dispose();
  }

  const lowerBoardGeo = makeRoundedBox(L.bookW, L.boardThick, L.bookD, 0.010 * S, 2, L.smooth);
  const lowerBoard = markNamedPart(makeMesh('manuscript_lower_board', lowerBoardGeo, matLeather));
  lowerBoard.position.set(0, L.lowerBoardCenterY, 0);
  animGroup.add(lowerBoard);
  lowerBoardGeo.dispose();

  if (!hasBookCradle) {
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.024 * S, 0.002 * S], [0.028 * S, L.footH * 0.65], [0.020 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 12));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bf = makeMesh(`book_brass_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        bf.position.set(sx * (L.bookW * 0.5 - 0.068 * S), 0, sz * (L.bookD * 0.5 - 0.062 * S));
        animGroup.add(bf);
      }
    }
    footGeo.dispose();
  }

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.boardThick + 0.012 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`lower_corner_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.bookW * 0.5 - 0.022 * S), L.lowerBoardCenterY, sz * (L.bookD * 0.5 - 0.022 * S));
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  const spineH = L.pageBlockH + L.boardThick * 1.6;
  const spineGeo = makeRoundedBox(L.bookW - 0.012 * S, spineH, 0.044 * S, 0.016 * S, 2, 2.2);
  const spineMesh = markNamedPart(makeMesh('manuscript_leather_spine', spineGeo, matLeather));
  spineMesh.position.set(0, L.bookBaseY + spineH * 0.5, L.hingeZ - 0.006 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const cordGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, spineH + 0.010 * S, 0.056 * S, 0.009 * S, 2, 2.3));
  for (let ci = 0; ci < 5; ci++) {
    const cx = (-0.36 + ci * 0.18) * L.bookW;
    const cord = makeMesh(`spine_binding_cord_${ci + 1}`, cordGeo, matLeather);
    cord.position.set(cx, L.bookBaseY + spineH * 0.5, L.hingeZ - 0.010 * S);
    animGroup.add(cord);
  }
  cordGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S], [0.016 * S, -0.036 * S], [0.018 * S, 0], [0.016 * S, 0.036 * S], [0, 0.036 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`spine_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * L.bookW * 0.27, L.hingeY, L.hingeZ - 0.012 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const pageBlockGeo = makeRoundedBox(L.bookW - 0.056 * S, L.pageBlockH, L.bookD - 0.048 * S, 0.006 * S, 2, 2.4);
  const pageBlock = markNamedPart(makeMesh('manuscript_gilded_pages', pageBlockGeo, matGoldLeaf));
  pageBlock.position.set(0, L.pageBlockBotY + L.pageBlockH * 0.5, 0.012 * S);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  const topQuireH = 0.020 * S;
  const topQuireGeo = makeRoundedBox(L.bookW - 0.072 * S, topQuireH, L.bookD - 0.064 * S, 0.005 * S, 1, 2.4);
  const topQuire = markNamedPart(makeMesh('manuscript_top_quire', topQuireGeo, matParchment));
  topQuire.position.set(0, L.pageBlockTopY - topQuireH * 0.35, 0.012 * S);
  animGroup.add(topQuire);
  topQuireGeo.dispose();

  mountSurfaceDecal('manuscript_chant_spread', topQuire, matChantDecal, [L.bookW - 0.11 * S, L.bookD - 0.10 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (openAmount >= 0.35) {
    const turnLeafGeo = makeSubdividedSheet(L.bookW * 0.42, L.bookD * 0.78, 0.004 * S, {
      segX: 8, segY: 8, curveZ: 0.018 * S, pleatAmp: 0.005 * S, pleatCount: 1, centered: true
    });
    const turnLeaf = makeMesh('manuscript_curled_leaf', turnLeafGeo, matParchment);
    turnLeaf.rotation.set(-Math.PI * 0.5 + 0.06, 0, -0.05);
    turnLeaf.position.set(L.bookW * 0.18, L.pageBlockTopY + 0.014 * S, 0.016 * S);
    animGroup.add(turnLeaf);
    turnLeafGeo.dispose();
  }

  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.013 * S, 0.006 * S], [0.010 * S, 0.024 * S], [0.014 * S, 0.036 * S], [0, 0.042 * S]
  ], 10));
  const ribbonSpecs = [
    { name: 'crimson', x: -L.bookW * 0.18, mat: matVelvet, drop: L.pageBlockH * 0.92 },
    { name: 'azure', x: L.bookW * 0.23, mat: matRibbonAlt, drop: L.pageBlockH * 0.78 }
  ];
  for (const rb of ribbonSpecs) {
    const frontZ = L.bookD * 0.5 - 0.010 * S;
    const pts = [
      [rb.x, L.pageBlockTopY + 0.008 * S, L.hingeZ + 0.04 * S],
      [rb.x + 0.014 * S, L.pageBlockTopY + 0.010 * S, 0.04 * S],
      [rb.x, L.pageBlockTopY + 0.010 * S, frontZ],
      [rb.x + 0.008 * S, L.pageBlockTopY - rb.drop * 0.45, frontZ + 0.024 * S],
      [rb.x - 0.004 * S, L.pageBlockTopY - rb.drop, frontZ + 0.030 * S]
    ];
    const ribGeo = makeTaperedTube(pts, 0.014 * S, 16, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0] });
    const ribMesh = makeMesh(`silk_ribbon_${rb.name}`, ribGeo, rb.mat);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const tassel = makeMesh(`ribbon_tassel_${rb.name}`, tasselGeo, matGoldLeaf);
    tassel.position.set(rb.x - 0.004 * S, L.pageBlockTopY - rb.drop - 0.034 * S, frontZ + 0.030 * S);
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.038 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const catchPlate = makeMesh(`lower_clasp_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matBrass);
    catchPlate.position.set(sx * L.bookW * 0.28, L.lowerBoardCenterY + 0.004 * S, L.bookD * 0.5 + 0.006 * S);
    animGroup.add(catchPlate);
  }
  catchGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.82, 0, 0] });

  const upperBoardGeo = makeRoundedBox(L.bookW, L.boardThick, L.bookD, 0.010 * S, 2, L.smooth);
  const upperBoard = markNamedPart(makeMesh('manuscript_upper_board', upperBoardGeo, matLeather));
  upperBoard.position.set(0, 0, L.bookD * 0.5);
  lidOffset.add(upperBoard);
  upperBoardGeo.dispose();

  const innerPageGeo = makeRoundedBox(L.bookW - 0.08 * S, 0.010 * S, L.bookD - 0.08 * S, 0.004 * S, 1, 2.4);
  const innerPage = markNamedPart(makeMesh('manuscript_inner_flyleaf', innerPageGeo, matParchment));
  innerPage.position.set(0, -L.boardThick * 0.5 - 0.003 * S, L.bookD * 0.5);
  lidOffset.add(innerPage);
  innerPageGeo.dispose();

  mountSurfaceDecal('manuscript_frontispiece', innerPage, matFrontispieceDecal, [L.bookW - 0.12 * S, L.bookD - 0.12 * S], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const frameStripH = 0.010 * S;
  const frameStripW = 0.022 * S;
  const topYOuter = L.boardThick * 0.5 + frameStripH * 0.45;
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW - 0.12 * S, frameStripH, frameStripW, 0.004 * S, 1, 2.6));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameStripW, frameStripH, L.bookD - 0.12 * S, 0.004 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const hb = makeMesh(`cover_frame_h_${sz > 0 ? 'f' : 'b'}`, hBarGeo, matBrass);
    hb.position.set(0, topYOuter, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.068 * S));
    lidOffset.add(hb);
  }
  for (const sx of [-1, 1]) {
    const vb = makeMesh(`cover_frame_v_${sx > 0 ? 'l' : 'r'}`, vBarGeo, matBrass);
    vb.position.set(sx * (L.bookW * 0.5 - 0.068 * S), topYOuter, L.bookD * 0.5);
    lidOffset.add(vb);
  }
  hBarGeo.dispose();
  vBarGeo.dispose();

  const bossPts = [
    [-0.044 * S, -0.044 * S], [0.044 * S, -0.044 * S],
    [0.044 * S, 0.012 * S], [0.012 * S, 0.044 * S], [-0.044 * S, 0.044 * S]
  ];
  const cornerBossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, 0.014 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`cover_corner_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBossGeo, matBrass);
      cb.position.set(sx * (L.bookW * 0.5 - 0.052 * S), L.boardThick * 0.5 + 0.004 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.052 * S));
      lidOffset.add(cb);

      const stud = makeMesh(`cover_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGoldLeaf);
      stud.position.set(sx * (L.bookW * 0.5 - 0.052 * S), L.boardThick * 0.5 + 0.018 * S, L.bookD * 0.5 + sz * (L.bookD * 0.5 - 0.052 * S));
      lidOffset.add(stud);
    }
  }
  cornerBossGeo.dispose();
  rivetGeo.dispose();

  const medR = 0.095 * S;
  const medPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medPts.push([Math.cos(ang) * medR, Math.sin(ang) * medR]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.018 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const medallion = markNamedPart(makeMesh('cover_central_medallion', medGeo, matBrass));
  medallion.position.set(0, L.boardThick * 0.5 + 0.005 * S, L.bookD * 0.5);
  lidOffset.add(medallion);
  medGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coverGem = markNamedPart(makeMesh('cover_relic_gem', gemGeo, matGem, false));
  coverGem.scale.set(1.0, 0.55, 1.0);
  coverGem.position.set(0, L.boardThick * 0.5 + 0.026 * S, L.bookD * 0.5);
  lidOffset.add(coverGem);
  gemGeo.dispose();

  const claspStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.pageBlockH * 0.72, 0.018 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`cover_fore_clasp_${sx > 0 ? 'l' : 'r'}`, claspStrapGeo, matBrass);
    clasp.position.set(sx * L.bookW * 0.28, -L.pageBlockH * 0.30, L.bookD + 0.008 * S);
    lidOffset.add(clasp);
  }
  claspStrapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.pageBlockTopY + 0.014 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.boardThick * 0.5 + 0.030 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_manuscript_body',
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