// Asset: checkers_piece | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi tabletop token

export const meta = {
  id: 'checkers_piece',
  name: 'Artisan Checkers Piece',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_token', 'stackable_piece', 'customizable_colorway'],
  sceneTags: ['checkers', 'draughts', 'boardgame', 'token', 'piece', 'tabletop', 'king', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or moving the checkers piece across a board',
    top_stack: 'Top center seat for stacking another checkers piece or small tabletop token'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_lacquer',
      options: ['crimson_lacquer', 'ebony_obsidian', 'ivory_royal', 'emerald_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pieceRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.17,
      min: 0.13,
      max: 0.22,
      step: 0.01
    },
    isKingStacked: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassRim: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson King Checker',
      values: { colorway: 'crimson_lacquer', accentColor: '', pieceRadius: 0.17, isKingStacked: true, hasBrassRim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Single Disc',
      values: { colorway: 'ebony_obsidian', accentColor: '', pieceRadius: 0.13, isKingStacked: false, hasBrassRim: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ivory Sovereign',
      values: { colorway: 'ivory_royal', accentColor: '', pieceRadius: 0.22, isKingStacked: true, hasBrassRim: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Jade King',
      values: { colorway: 'emerald_jade', accentColor: '#00E5FF', pieceRadius: 0.18, isKingStacked: true, hasBrassRim: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Single Token',
      values: { colorway: 'crimson_lacquer', accentColor: '#FF9E2C', pieceRadius: 0.16, isKingStacked: false, hasBrassRim: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'checkers_wooden_board',
    'carved_chess_knight',
    'ivory_tabletop_dice',
    'felt_dice_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_lacquer', 'ebony_obsidian', 'ivory_royal', 'emerald_jade'], 'crimson_lacquer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pieceRadius = clamp(options.pieceRadius, 0.13, 0.22, 0.17);
  const isKingStacked = options.isKingStacked !== undefined ? Boolean(options.isKingStacked) : true;
  const hasBrassRim = options.hasBrassRim !== undefined ? Boolean(options.hasBrassRim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pieceRadius, isKingStacked, hasBrassRim, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    crimson_lacquer: { body: '#B8323E', inlay: '#F4E4C1', felt: '#234D38', metal: '#D4A24C', gem: '#FF9E2C', cushion: '#7A1C28' },
    ebony_obsidian:  { body: '#2B303A', inlay: '#D8CFC0', felt: '#2B5B44', metal: '#C6CED8', gem: '#00E5FF', cushion: '#3D2748' },
    ivory_royal:     { body: '#F0E6D2', inlay: '#8C6239', felt: '#6E2634', metal: '#D9A74A', gem: '#FF3B6B', cushion: '#2F5FA8' },
    emerald_jade:    { body: '#2E7D5B', inlay: '#EDE4CA', felt: '#1D332B', metal: '#DFB15B', gem: '#00E5FF', cushion: '#1E4A3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rPiece = pieceRadius * S;
  const feltH = 0.008 * S;
  const discH = 0.082 * S;
  const dishFloorY = feltH + discH * 0.74;
  const rDish = rPiece * 0.62;
  const rMedallion = rDish * 0.84;
  const medH = 0.009 * S;
  const upperBaseY = feltH + discH - 0.006 * S;
  const upperDishFloorY = upperBaseY + feltH + discH * 0.74;
  const rCrown = rDish * 0.62;
  const crownBaseH = 0.022 * S;
  const crownProngH = 0.052 * S;
  const totalH = isKingStacked
    ? upperDishFloorY + medH + crownBaseH + crownProngH + 0.024 * S
    : feltH + discH;
  const coreY = isKingStacked
    ? upperDishFloorY + medH + crownBaseH + 0.036 * S
    : feltH + discH * 0.50;
  const coreZ = isKingStacked ? 0 : rPiece + (hasBrassRim ? 0.011 * S : 0.005 * S);
  const topStackY = isKingStacked ? totalH : feltH + discH;

  const L = strictLayout({
    S, rPiece, feltH, discH, dishFloorY, rDish, rMedallion, medH,
    upperBaseY, upperDishFloorY, rCrown, crownBaseH, crownProngH,
    totalH, coreY, coreZ, topStackY
  });

  const matBody = makeMat('mat_checker_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.22,
    microKind: 'wood',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_checker_inlay', 'secondary_trim', {
    color: pal.inlay,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matFelt = makeMat('mat_checker_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCushion = makeMat('mat_checker_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_checker_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_checker_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_checker_body) matByName.mat_checker_body.color.set(p.body);
    if (matByName.mat_checker_inlay) matByName.mat_checker_inlay.color.set(p.inlay);
    if (matByName.mat_checker_felt) matByName.mat_checker_felt.color.set(p.felt);
    if (matByName.mat_checker_cushion) matByName.mat_checker_cushion.color.set(p.cushion);
    if (matByName.mat_checker_metal) matByName.mat_checker_metal.color.set(p.metal);
    if (matByName.mat_checker_gem) {
      matByName.mat_checker_gem.color.set(gHex);
      setDayEmissive(matByName.mat_checker_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_checker_gem, gHex, 1.35);
    }
  });

  const makeDiscProfileGeo = (yStart) => makeLatheProfile([
    [0, yStart],
    [L.rPiece * 0.92, yStart],
    [L.rPiece * 0.985, yStart + L.discH * 0.14],
    [L.rPiece, yStart + L.discH * 0.30],
    [L.rPiece, yStart + L.discH * 0.72],
    [L.rPiece * 0.975, yStart + L.discH * 0.88],
    [L.rPiece * 0.90, yStart + L.discH],
    [L.rPiece * 0.80, yStart + L.discH],
    [L.rPiece * 0.77, yStart + L.discH * 0.89],
    [L.rPiece * 0.70, yStart + L.discH * 0.89],
    [L.rPiece * 0.67, yStart + L.discH * 0.96],
    [L.rDish + 0.008 * S, yStart + L.discH * 0.96],
    [L.rDish, yStart + L.discH * 0.74],
    [0, yStart + L.discH * 0.74]
  ], 28);

  const makeFeltGeo = (yStart, radiusScale) => makeLatheProfile([
    [0, yStart],
    [L.rPiece * radiusScale, yStart],
    [L.rPiece * (radiusScale + 0.015), yStart + L.feltH * 0.65],
    [L.rPiece * radiusScale, yStart + L.feltH + 0.004 * S],
    [0, yStart + L.feltH + 0.004 * S]
  ], 22);

  const makeRimBandGeo = (yCenter) => bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPiece - 0.004 * S, yCenter - 0.014 * S],
    [L.rPiece + 0.006 * S, yCenter - 0.011 * S],
    [L.rPiece + 0.007 * S, yCenter + 0.011 * S],
    [L.rPiece - 0.004 * S, yCenter + 0.014 * S],
    [L.rPiece - 0.004 * S, yCenter - 0.014 * S]
  ], 28));

  const lowerFeltGeo = makeFeltGeo(0, 0.88);
  animGroup.add(markNamedPart(makeMesh('checker_base_felt', lowerFeltGeo, matFelt)));
  lowerFeltGeo.dispose();

  const lowerDiscGeo = makeDiscProfileGeo(L.feltH);
  const lowerDiscMesh = markNamedPart(makeMesh('checker_lower_disc', lowerDiscGeo, matBody));
  animGroup.add(lowerDiscMesh);
  lowerDiscGeo.dispose();

  const ridgeRingGeo = new THREE.TorusGeometry(L.rPiece * 0.735, 0.0055 * S, 8, 28);
  const lowerRidgeRing = makeMesh('checker_lower_ridge_ring', ridgeRingGeo, matInlay);
  lowerRidgeRing.rotation.x = Math.PI * 0.5;
  lowerRidgeRing.position.set(0, L.feltH + L.discH * 0.92, 0);
  animGroup.add(lowerRidgeRing);

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.discH * 0.56, 0.015 * S, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const flute = makeMesh(`checker_lower_flute_${i + 1}`, fluteGeo, matBody);
    flute.position.set(Math.sin(ang) * (L.rPiece - 0.001 * S), L.feltH + L.discH * 0.50, Math.cos(ang) * (L.rPiece - 0.001 * S));
    flute.rotation.y = ang;
    animGroup.add(flute);
  }

  if (hasBrassRim) {
    const lowerRimGeo = makeRimBandGeo(L.feltH + L.discH * 0.50);
    animGroup.add(markNamedPart(makeMesh('checker_brass_rim_lower', lowerRimGeo, matMetal)));
    lowerRimGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = ((i + 0.5) / 6) * Math.PI * 2;
      const riv = makeMesh(`checker_lower_rivet_${i + 1}`, rivetGeo, matMetal);
      riv.position.set(Math.sin(ang) * (L.rPiece + 0.006 * S), L.feltH + L.discH * 0.50, Math.cos(ang) * (L.rPiece + 0.006 * S));
      animGroup.add(riv);
    }
  }

  const medGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion, L.medH * 0.72],
    [L.rMedallion * 0.95, L.medH],
    [0, L.medH]
  ], 24);
  const lowerMed = markNamedPart(makeMesh('checker_lower_medallion', medGeo, matInlay));
  lowerMed.position.set(0, L.dishFloorY - 0.002 * S, 0);
  animGroup.add(lowerMed);

  const bezelGeo = new THREE.TorusGeometry(L.rMedallion + 0.003 * S, 0.005 * S, 8, 26);
  if (hasBrassRim) {
    const lowerBezel = makeMesh('checker_lower_bezel', bezelGeo, matMetal);
    lowerBezel.rotation.x = Math.PI * 0.5;
    lowerBezel.position.set(0, L.dishFloorY + L.medH * 0.55, 0);
    animGroup.add(lowerBezel);
  }

  if (!isKingStacked) {
    const matCrestDecal = makeCanvasDecal('mat_checker_crown_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = pal.inlay;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = pal.body;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.body;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 56, cy + 34);
      ctx2d.lineTo(cx - 66, cy - 26);
      ctx2d.lineTo(cx - 26, cy + 4);
      ctx2d.lineTo(cx, cy - 48);
      ctx2d.lineTo(cx + 26, cy + 4);
      ctx2d.lineTo(cx + 66, cy - 26);
      ctx2d.lineTo(cx + 56, cy + 34);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = pal.metal;
      ctx2d.fillRect(cx - 56, cy + 38, 112, 16);
      for (const [ox, oy] of [[-66, -32], [0, -54], [66, -32]]) {
        ctx2d.beginPath();
        ctx2d.arc(cx + ox, cy + oy, 9, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.15 });

    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('checker_crown_decal', lowerMed, matCrestDecal, [decalDiam, decalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const frontSettingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const frontSetting = makeMesh('checker_front_gem_bezel', frontSettingGeo, matMetal);
    frontSetting.position.set(0, L.coreY, L.coreZ - 0.006 * S);
    animGroup.add(frontSetting);
    frontSettingGeo.dispose();
  }

  if (isKingStacked) {
    const stackRotY = 0.14;
    const spacerGeo = makeFeltGeo(L.upperBaseY, 0.82);
    animGroup.add(markNamedPart(makeMesh('checker_stack_felt_spacer', spacerGeo, matFelt)));
    spacerGeo.dispose();

    const upperDiscGeo = makeDiscProfileGeo(L.upperBaseY + L.feltH);
    const upperDiscMesh = markNamedPart(makeMesh('checker_upper_disc', upperDiscGeo, matBody));
    upperDiscMesh.rotation.y = stackRotY;
    animGroup.add(upperDiscMesh);
    upperDiscGeo.dispose();

    const upperRidgeRing = makeMesh('checker_upper_ridge_ring', ridgeRingGeo, matInlay);
    upperRidgeRing.rotation.x = Math.PI * 0.5;
    upperRidgeRing.position.set(0, L.upperBaseY + L.feltH + L.discH * 0.92, 0);
    animGroup.add(upperRidgeRing);

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + stackRotY;
      const flute = makeMesh(`checker_upper_flute_${i + 1}`, fluteGeo, matBody);
      flute.position.set(Math.sin(ang) * (L.rPiece - 0.001 * S), L.upperBaseY + L.feltH + L.discH * 0.50, Math.cos(ang) * (L.rPiece - 0.001 * S));
      flute.rotation.y = ang;
      animGroup.add(flute);
    }

    if (hasBrassRim) {
      const upperRimGeo = makeRimBandGeo(L.upperBaseY + L.feltH + L.discH * 0.50);
      animGroup.add(markNamedPart(makeMesh('checker_brass_rim_upper', upperRimGeo, matMetal)));
      upperRimGeo.dispose();

      for (let i = 0; i < 6; i++) {
        const ang = ((i + 0.5) / 6) * Math.PI * 2 + stackRotY;
        const riv = makeMesh(`checker_upper_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.sin(ang) * (L.rPiece + 0.006 * S), L.upperBaseY + L.feltH + L.discH * 0.50, Math.cos(ang) * (L.rPiece + 0.006 * S));
        animGroup.add(riv);
      }

      const upperBezel = makeMesh('checker_upper_bezel', bezelGeo, matMetal);
      upperBezel.rotation.x = Math.PI * 0.5;
      upperBezel.position.set(0, L.upperDishFloorY + L.medH * 0.55, 0);
      animGroup.add(upperBezel);
    }

    const upperMed = markNamedPart(makeMesh('checker_upper_medallion', medGeo, matInlay));
    upperMed.position.set(0, L.upperDishFloorY - 0.002 * S, 0);
    animGroup.add(upperMed);

    const crownSeatY = L.upperDishFloorY + L.medH - 0.003 * S;
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCrown * 0.78, crownSeatY],
      [L.rCrown, crownSeatY],
      [L.rCrown * 1.06, crownSeatY + L.crownBaseH * 0.55],
      [L.rCrown * 1.02, crownSeatY + L.crownBaseH],
      [L.rCrown * 0.78, crownSeatY + L.crownBaseH],
      [L.rCrown * 0.78, crownSeatY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('checker_king_crown_band', crownBandGeo, matMetal)));
    crownBandGeo.dispose();

    const cushionGeo = makeLatheProfile([
      [0, crownSeatY],
      [L.rCrown * 0.80, crownSeatY],
      [L.rCrown * 0.82, crownSeatY + L.crownBaseH * 0.90],
      [L.rCrown * 0.56, crownSeatY + L.crownBaseH + 0.022 * S],
      [0, crownSeatY + L.crownBaseH + 0.028 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('checker_king_cushion', cushionGeo, matCushion)));
    cushionGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.017 * S, 0], [0.017 * S, 0], [0.009 * S, L.crownProngH], [0, L.crownProngH + 0.008 * S], [-0.009 * S, L.crownProngH]],
      0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const orbGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const prong = makeMesh(`checker_king_prong_${i + 1}`, prongGeo, matMetal);
      prong.position.set(Math.sin(ang) * L.rCrown * 0.90, crownSeatY + L.crownBaseH * 0.75, Math.cos(ang) * L.rCrown * 0.90);
      prong.rotation.set(0.18, ang, 0);
      animGroup.add(prong);

      const orbDist = L.rCrown * 0.90 + Math.sin(0.18) * (L.crownProngH + 0.008 * S);
      const orbY = crownSeatY + L.crownBaseH * 0.75 + Math.cos(0.18) * (L.crownProngH + 0.009 * S);
      const orb = makeMesh(`checker_king_orb_${i + 1}`, orbGeo, matMetal);
      orb.position.set(Math.sin(ang) * orbDist, orbY, Math.cos(ang) * orbDist);
      animGroup.add(orb);
    }
    prongGeo.dispose();
    orbGeo.dispose();
  }

  ridgeRingGeo.dispose();
  fluteGeo.dispose();
  rivetGeo.dispose();
  medGeo.dispose();
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const rGem = isKingStacked ? 0.022 * S : 0.014 * S;
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('checker_crown_gem', gemGeo, matGem, false));
  corePivot.add(gemMesh);
  gemGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_checkers_piece',
    type: 'capsule',
    axis: 'y',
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