// Asset: ancient_treasure_map | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'ancient_treasure_map',
  name: 'Ancient Treasure Map',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'quest_clue', 'customizable_colorway'],
  sceneTags: ['map', 'ancient', 'scroll', 'treasure', 'cartography', 'loot', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the center of the unfurled ancient map',
    waypoint_fx: 'Above the treasure X-mark crystal pin for optional quest beacon VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_parchment',
      options: ['imperial_parchment', 'pirate_chart', 'arcane_star_chart']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasNavigatorTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOakPlinth: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Cartographer Chart',
      values: { colorway: 'imperial_parchment', accentColor: '', mapWidth: 0.56, hasNavigatorTools: true, hasOakPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Travel Scroll',
      values: { colorway: 'pirate_chart', accentColor: '', mapWidth: 0.44, hasNavigatorTools: false, hasOakPlinth: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Admiral Atlas',
      values: { colorway: 'imperial_parchment', accentColor: '#FF9E2C', mapWidth: 0.68, hasNavigatorTools: true, hasOakPlinth: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Arcane Star Chart',
      values: { colorway: 'arcane_star_chart', accentColor: '#00E5FF', mapWidth: 0.58, hasNavigatorTools: true, hasOakPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Navigator Map',
      values: { colorway: 'pirate_chart', accentColor: '#FF3B6B', mapWidth: 0.60, hasNavigatorTools: true, hasOakPlinth: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'antique_brass_spyglass',
    'crimson_wax_seal_stamp',
    'cartographer_scroll_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_parchment', 'pirate_chart', 'arcane_star_chart'], 'imperial_parchment');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mapWidth = clamp(options.mapWidth, 0.44, 0.68, 0.56);
  const hasNavigatorTools = options.hasNavigatorTools !== undefined ? Boolean(options.hasNavigatorTools) : true;
  const hasOakPlinth = options.hasOakPlinth !== undefined ? Boolean(options.hasOakPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mapWidth, hasNavigatorTools, hasOakPlinth, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'arcane_star_chart' ? 'legendary' : 'epic'
  });

  const PALETTES = {
    imperial_parchment: {
      parchment: '#EBD9B4', parchmentEdge: '#C7A976', wood: '#6E4726', rodWood: '#8A5830',
      brass: '#D4A24C', leather: '#5A3A22', wax: '#B82D3B', ribbon: '#C93B4B',
      gem: '#FF9E2C', ink: '#4A311C', land: '#D6B882', sea: '#D8C7A0'
    },
    pirate_chart: {
      parchment: '#DFC592', parchmentEdge: '#AE8B54', wood: '#57361E', rodWood: '#734828',
      brass: '#C9953E', leather: '#472D1A', wax: '#9E2430', ribbon: '#8C2730',
      gem: '#FF3B6B', ink: '#3B2314', land: '#C7A266', sea: '#CCB484'
    },
    arcane_star_chart: {
      parchment: '#D8D4C2', parchmentEdge: '#8D8E9B', wood: '#353B48', rodWood: '#4B5263',
      brass: '#B8C4D0', leather: '#2E3440', wax: '#5B3A8C', ribbon: '#3F6AD8',
      gem: '#00E5FF', ink: '#263248', land: '#B9C0CE', sea: '#C5CAD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_parchment;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const mapW = mapWidth * S;
  const mapD = 0.38 * S;
  const parchThick = 0.010 * S;
  const rRoll = 0.030 * S;
  const rRod = 0.012 * S;
  const footH = hasOakPlinth ? 0.014 * S : 0;
  const boardH = hasOakPlinth ? 0.028 * S : 0;
  const boardW = mapW + rRoll * 2.8 + 0.045 * S;
  const boardD = mapD + 0.095 * S;
  const boardTopY = footH + boardH;
  const parchY = hasOakPlinth ? (boardTopY + parchThick * 0.35) : (rRoll * 0.42);
  const parchTopY = parchY + parchThick * 0.5;
  const rollCenterY = hasOakPlinth ? (boardTopY + rRoll - 0.004 * S) : rRoll;
  const rollLen = mapD + 0.018 * S;
  const rodLen = rollLen + 0.070 * S;
  const rCompass = 0.042 * S;
  const rSeal = 0.030 * S;
  const rPin = 0.020 * S;
  const pinX = -mapW * 0.08;
  const pinZ = -mapD * 0.05;
  const sealX = -mapW * 0.27;
  const sealZ = mapD * 0.27;
  const compassX = mapW * 0.25;
  const compassZ = mapD * 0.24;
  const spyglassX = mapW * 0.22;
  const spyglassZ = -mapD * 0.24;

  const L = strictLayout({
    S, mapW, mapD, parchThick, rRoll, rRod, footH, boardH, boardW, boardD,
    boardTopY, parchY, parchTopY, rollCenterY, rollLen, rodLen,
    rCompass, rSeal, rPin, pinX, pinZ, sealX, sealZ, compassX, compassZ, spyglassX, spyglassZ,
    hasNavigatorTools, hasOakPlinth
  });

  const matParchment = makeMat('mat_map_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth', weathering: roleProfile.weatheringPreset
  });
  const matParchEdge = makeMat('mat_map_parch_edge', 'cloth_accent', {
    color: pal.parchmentEdge, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matWood = makeMat('mat_map_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRodWood = makeMat('mat_map_rod_wood', 'wood_natural', {
    color: pal.rodWood, roughness: 0.68, metalness: 0.03
  });
  const matBrass = makeMat('mat_map_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_map_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matWax = makeMat('mat_map_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.36, metalness: 0.02
  });
  const matRibbon = makeMat('mat_map_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_map_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matGem = makeMat('mat_map_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_parchment;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_map_parchment) matByName.mat_map_parchment.color.set(p.parchment);
    if (matByName.mat_map_parch_edge) matByName.mat_map_parch_edge.color.set(p.parchmentEdge);
    if (matByName.mat_map_wood) matByName.mat_map_wood.color.set(p.wood);
    if (matByName.mat_map_rod_wood) matByName.mat_map_rod_wood.color.set(p.rodWood);
    if (matByName.mat_map_brass) matByName.mat_map_brass.color.set(p.brass);
    if (matByName.mat_map_leather) matByName.mat_map_leather.color.set(p.leather);
    if (matByName.mat_map_wax) matByName.mat_map_wax.color.set(p.wax);
    if (matByName.mat_map_ribbon) matByName.mat_map_ribbon.color.set(p.ribbon);
    if (matByName.mat_map_gem) {
      matByName.mat_map_gem.color.set(gHex);
      setDayEmissive(matByName.mat_map_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_map_gem, gHex, 1.45);
    }
  });

  if (L.hasOakPlinth) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.35);
    const boardMesh = markNamedPart(makeMesh('map_base_board', boardGeo, matWood));
    boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.55], [0.018 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 12));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.boardH + 0.006 * S, 0.048 * S, 0.007 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`board_foot_${tag}`, footGeo, matBrass);
        foot.position.set(sx * (L.boardW * 0.5 - 0.045 * S), 0, sz * (L.boardD * 0.5 - 0.045 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`board_corner_${tag}`, bracketGeo, matBrass);
        bracket.position.set(sx * (L.boardW * 0.5 - 0.018 * S), L.footH + L.boardH * 0.5, sz * (L.boardD * 0.5 - 0.018 * S));
        animGroup.add(bracket);

        const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boardW * 0.5 - 0.018 * S), L.boardTopY + 0.004 * S, sz * (L.boardD * 0.5 - 0.018 * S));
        animGroup.add(rivet);
      }
    }
    footGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.6));
    const plaque = makeMesh('board_front_plaque', plaqueGeo, matBrass);
    plaque.position.set(0, L.footH + L.boardH * 0.5, L.boardD * 0.5 + 0.003 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const strapGeo = makeRoundedBox(0.026 * S, L.boardH + 0.008 * S, 0.032 * S, 0.004 * S, 1, 2.4);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const strap = makeMesh(`board_back_strap_${sTag}`, strapGeo, matLeather);
      strap.position.set(sx * L.mapW * 0.30, L.footH + L.boardH * 0.5, -L.boardD * 0.5 + 0.008 * S);
      animGroup.add(strap);

      const buckle = makeMesh(`board_back_buckle_${sTag}`, buckleGeo, matBrass);
      buckle.position.set(sx * L.mapW * 0.30, L.footH + L.boardH * 0.5, -L.boardD * 0.5 - 0.007 * S);
      animGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();
  }

  const parchGeo = makeRoundedBox(L.mapW, L.parchThick, L.mapD, 0.004 * S, 1, 2.6, { flatY: true });
  const parchMesh = markNamedPart(makeMesh('map_parchment_sheet', parchGeo, matParchment));
  parchMesh.position.set(0, L.parchY, 0);
  animGroup.add(parchMesh);
  parchGeo.dispose();

  const matChartDecal = makeCanvasDecal('mat_map_chart_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.12, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, pal.parchment);
    grad.addColorStop(0.78, pal.sea);
    grad.addColorStop(1, pal.parchmentEdge);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.strokeStyle = 'rgba(74, 49, 28, 0.25)';
    ctx2d.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(24 + (w - 48) * (i / 6), 24);
      ctx2d.lineTo(24 + (w - 48) * (i / 6), h - 24);
      ctx2d.stroke();
    }
    for (let j = 1; j < 4; j++) {
      ctx2d.beginPath();
      ctx2d.moveTo(24, 24 + (h - 48) * (j / 4));
      ctx2d.lineTo(w - 24, 24 + (h - 48) * (j / 4));
      ctx2d.stroke();
    }

    const drawIsland = (pts) => {
      ctx2d.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px * w, py * h) : ctx2d.lineTo(px * w, py * h)));
      ctx2d.closePath();
      ctx2d.fillStyle = pal.land;
      ctx2d.fill();
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 2.6;
      ctx2d.stroke();
    };
    drawIsland([[0.18, 0.24], [0.34, 0.19], [0.46, 0.28], [0.42, 0.48], [0.27, 0.52], [0.16, 0.39]]);
    drawIsland([[0.56, 0.26], [0.76, 0.22], [0.84, 0.38], [0.78, 0.58], [0.62, 0.62], [0.52, 0.44]]);
    drawIsland([[0.36, 0.64], [0.50, 0.66], [0.48, 0.78], [0.34, 0.76]]);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 2.0;
    for (const [mx, my] of [[0.28, 0.34], [0.33, 0.37], [0.66, 0.36], [0.72, 0.40], [0.69, 0.46]]) {
      ctx2d.beginPath();
      ctx2d.moveTo((mx - 0.025) * w, (my + 0.025) * h);
      ctx2d.lineTo(mx * w, (my - 0.028) * h);
      ctx2d.lineTo((mx + 0.025) * w, (my + 0.025) * h);
      ctx2d.stroke();
    }

    ctx2d.save();
    ctx2d.strokeStyle = pal.wax;
    ctx2d.lineWidth = 3.5;
    ctx2d.setLineDash([8, 6]);
    ctx2d.beginPath();
    ctx2d.moveTo(0.24 * w, 0.72 * h);
    ctx2d.quadraticCurveTo(0.42 * w, 0.56 * h, 0.42 * w, 0.45 * h);
    ctx2d.stroke();
    ctx2d.restore();

    const tx = 0.42 * w;
    const ty = 0.45 * h;
    ctx2d.strokeStyle = pal.wax;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(tx - 14, ty - 14); ctx2d.lineTo(tx + 14, ty + 14);
    ctx2d.moveTo(tx + 14, ty - 14); ctx2d.lineTo(tx - 14, ty + 14);
    ctx2d.stroke();

    const cx = 0.20 * w;
    const cy = 0.74 * h;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 24, 0, Math.PI * 2); ctx2d.stroke();
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TERRA INCOGNITA', w * 0.52, h * 0.14, w * 0.52);
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.0 });

  mountSurfaceDecal('map_chart_decal', parchMesh, matChartDecal, [L.mapW * 0.90, L.mapD * 0.92], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rollGeo = makeLatheProfile([
    [0, -L.rollLen * 0.5], [L.rRoll * 0.88, -L.rollLen * 0.5], [L.rRoll, -L.rollLen * 0.46],
    [L.rRoll, L.rollLen * 0.46], [L.rRoll * 0.88, L.rollLen * 0.5], [0, L.rollLen * 0.5]
  ], 16);
  const rodGeo = makeLatheProfile([
    [0, -L.rodLen * 0.5], [L.rRod, -L.rodLen * 0.5], [L.rRod, L.rodLen * 0.5], [0, L.rodLen * 0.5]
  ], 12);
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRod * 1.15, 0], [L.rRod * 1.55, 0.008 * S], [L.rRod * 1.10, 0.015 * S],
    [L.rRod * 1.48, 0.026 * S], [L.rRod * 0.80, 0.038 * S], [0, 0.042 * S]
  ], 14));
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRoll * 0.96, -0.010 * S], [L.rRoll * 1.07, -0.008 * S],
    [L.rRoll * 1.07, 0.008 * S], [L.rRoll * 0.96, 0.010 * S]
  ], 16));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.mapW * 0.5 + L.rRoll * 0.55);

    const roll = markNamedPart(makeMesh(`map_roll_${tag}`, rollGeo, matParchEdge));
    roll.rotation.x = Math.PI * 0.5;
    roll.position.set(rx, L.rollCenterY, 0);
    animGroup.add(roll);

    const rod = makeMesh(`scroll_rod_${tag}`, rodGeo, matRodWood);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(rx, L.rollCenterY, 0);
    animGroup.add(rod);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const finial = makeMesh(`scroll_finial_${tag}_${fTag}`, finialGeo, matBrass);
      finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      finial.position.set(rx, L.rollCenterY, sz * (L.rodLen * 0.5 - 0.004 * S));
      animGroup.add(finial);

      const band = makeMesh(`scroll_band_${tag}_${fTag}`, bandGeo, matBrass);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(rx, L.rollCenterY, sz * (L.rollLen * 0.34));
      animGroup.add(band);
    }
  }
  rollGeo.dispose();
  rodGeo.dispose();
  finialGeo.dispose();
  bandGeo.dispose();

  const ribbon1Geo = makeTaperedTube([
    [L.sealX, L.parchTopY + 0.003 * S, L.sealZ],
    [L.sealX - 0.018 * S, L.parchTopY + 0.004 * S, L.sealZ + 0.036 * S],
    [L.sealX - 0.032 * S, L.parchTopY + 0.003 * S, L.sealZ + 0.068 * S]
  ], [0.009 * S, 0.011 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('map_ribbon_1', ribbon1Geo, matRibbon));
  ribbon1Geo.dispose();

  const ribbon2Geo = makeTaperedTube([
    [L.sealX, L.parchTopY + 0.003 * S, L.sealZ],
    [L.sealX + 0.022 * S, L.parchTopY + 0.004 * S, L.sealZ + 0.032 * S],
    [L.sealX + 0.036 * S, L.parchTopY + 0.003 * S, L.sealZ + 0.060 * S]
  ], [0.009 * S, 0.010 * S, 0.007 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('map_ribbon_2', ribbon2Geo, matRibbon));
  ribbon2Geo.dispose();

  const waxBlobGeo = makeSmoothBlob(L.rSeal, {
    wSeg: 14, hSeg: 8, amp: 0.09, freq: 4.0, scaleX: 1.05, scaleY: 0.28, scaleZ: 1.02, seed: 11
  });
  const waxMesh = markNamedPart(makeMesh('map_wax_seal', waxBlobGeo, matWax));
  waxMesh.position.set(L.sealX, L.parchTopY + 0.006 * S, L.sealZ);
  animGroup.add(waxMesh);
  waxBlobGeo.dispose();

  const waxRimGeo = makeLatheProfile([
    [0, 0], [L.rSeal * 0.78, 0], [L.rSeal * 0.84, 0.006 * S], [L.rSeal * 0.66, 0.008 * S],
    [L.rSeal * 0.60, 0.005 * S], [0, 0.005 * S]
  ], 16);
  const waxRim = makeMesh('map_wax_rim', waxRimGeo, matWax);
  waxRim.position.set(L.sealX, L.parchTopY + 0.009 * S, L.sealZ);
  animGroup.add(waxRim);
  waxRimGeo.dispose();

  const matWaxDecal = makeCanvasDecal('mat_map_wax_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.wax;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? w * 0.24 : w * 0.10;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.5 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.34, metalness: 0.15 });

  mountSurfaceDecal('map_wax_crest_decal', waxRim, matWaxDecal, [L.rSeal * 1.05, L.rSeal * 1.05], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  if (L.hasNavigatorTools) {
    const compBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCompass * 0.88, 0], [L.rCompass, 0.008 * S],
      [L.rCompass, 0.022 * S], [L.rCompass * 0.90, 0.026 * S], [0, 0.026 * S]
    ], 18));
    const compBody = markNamedPart(makeMesh('compass_body', compBodyGeo, matBrass));
    compBody.position.set(L.compassX, L.parchTopY - 0.001 * S, L.compassZ);
    animGroup.add(compBody);
    compBodyGeo.dispose();

    const compBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCompass * 0.78, 0.024 * S], [L.rCompass * 0.96, 0.024 * S],
      [L.rCompass * 0.92, 0.032 * S], [L.rCompass * 0.76, 0.032 * S]
    ], 18));
    const compBezel = makeMesh('compass_bezel', compBezelGeo, matBrass);
    compBezel.position.set(L.compassX, L.parchTopY - 0.001 * S, L.compassZ);
    animGroup.add(compBezel);
    compBezelGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_compass_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A2A1A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx2d.strokeStyle = i % 2 === 0 ? '#3A2A1A' : '#8A6B42';
        ctx2d.lineWidth = i % 2 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * w * 0.34);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16); ctx2d.lineTo(w * 0.56, h * 0.5); ctx2d.lineTo(w * 0.44, h * 0.5);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#2F3540';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.84); ctx2d.lineTo(w * 0.56, h * 0.5); ctx2d.lineTo(w * 0.44, h * 0.5);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#3A2A1A';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('N', w * 0.5, h * 0.15, w * 0.24);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('compass_dial_decal', compBody, matCompassDecal, [L.rCompass * 1.48, L.rCompass * 1.48], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    const compGlassGeo = makeLatheProfile([
      [0, 0.032 * S], [L.rCompass * 0.52, 0.031 * S], [L.rCompass * 0.78, 0.028 * S]
    ], 16);
    const compGlass = makeMesh('compass_glass', compGlassGeo, matGlass, false);
    compGlass.position.set(L.compassX, L.parchTopY - 0.001 * S, L.compassZ);
    animGroup.add(compGlass);
    compGlassGeo.dispose();

    const compRing = makeMesh('compass_lanyard_ring', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 8, 12), matBrass);
    compRing.rotation.x = Math.PI * 0.5;
    compRing.position.set(L.compassX + L.rCompass * 1.12, L.parchTopY + 0.014 * S, L.compassZ);
    animGroup.add(compRing);

    const spyLen = 0.125 * S;
    const rSpyMax = 0.017 * S;
    const spyBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -spyLen * 0.5], [rSpyMax * 0.58, -spyLen * 0.5], [rSpyMax * 0.62, -spyLen * 0.18],
      [rSpyMax * 0.78, -spyLen * 0.16], [rSpyMax * 0.80, spyLen * 0.14],
      [rSpyMax * 0.96, spyLen * 0.16], [rSpyMax, spyLen * 0.48], [0, spyLen * 0.5]
    ], 14));
    const spyWrapGeo = makeLatheProfile([
      [rSpyMax * 0.79, -spyLen * 0.14], [rSpyMax * 0.84, -spyLen * 0.12],
      [rSpyMax * 0.84, spyLen * 0.12], [rSpyMax * 0.79, spyLen * 0.14]
    ], 14);
    const spyLensGeo = makeLatheProfile([
      [0, spyLen * 0.505], [rSpyMax * 0.78, spyLen * 0.495], [0, spyLen * 0.485]
    ], 12);

    const spyYaw = -0.42;
    const spyY = L.parchTopY + rSpyMax * 0.92;
    const spyBarrel = markNamedPart(makeMesh('spyglass_barrel', spyBarrelGeo, matBrass));
    spyBarrel.position.set(L.spyglassX, spyY, L.spyglassZ);
    spyBarrel.rotation.set(0, spyYaw, -Math.PI * 0.5);
    animGroup.add(spyBarrel);

    const spyWrap = makeMesh('spyglass_leather_wrap', spyWrapGeo, matLeather);
    spyWrap.position.set(L.spyglassX, spyY, L.spyglassZ);
    spyWrap.rotation.set(0, spyYaw, -Math.PI * 0.5);
    animGroup.add(spyWrap);

    const spyLens = makeMesh('spyglass_lens', spyLensGeo, matGlass, false);
    spyLens.position.set(L.spyglassX, spyY, L.spyglassZ);
    spyLens.rotation.set(0, spyYaw, -Math.PI * 0.5);
    animGroup.add(spyLens);

    spyBarrelGeo.dispose();
    spyWrapGeo.dispose();
    spyLensGeo.dispose();

    const pinBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPin, 0], [L.rPin * 0.85, 0.008 * S], [L.rPin * 0.35, 0.022 * S],
      [L.rPin * 0.52, 0.030 * S], [0, 0.032 * S]
    ], 12));
    const pinBase = markNamedPart(makeMesh('waypoint_pin_base', pinBaseGeo, matBrass));
    pinBase.position.set(L.pinX, L.parchTopY - 0.002 * S, L.pinZ);
    animGroup.add(pinBase);
    pinBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.pinX, L.parchTopY + 0.056 * S, L.pinZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.85 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const crystalMesh = markNamedPart(makeMesh('waypoint_crystal', crystalGeo, matGem, false));
    crystalMesh.scale.set(0.82, 1.35, 0.82);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const crystalSpireGeo = makeLatheProfile([
      [0, -0.028 * S], [0.0035 * S, -0.028 * S], [0.005 * S, -0.012 * S], [0, -0.010 * S]
    ], 8);
    corePivot.add(makeMesh('waypoint_crystal_stem', crystalSpireGeo, matBrass));
    crystalSpireGeo.dispose();

    const haloRing = makeMesh('waypoint_brass_ring', new THREE.TorusGeometry(0.026 * S, 0.003 * S, 8, 16), matBrass);
    haloRing.rotation.x = Math.PI * 0.35;
    corePivot.add(haloRing);

    addSocket('waypoint_fx', corePivot, [0, 0.035 * S, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addSocket('pickup_center', animGroup, [0, L.parchTopY + 0.04 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_ancient_map',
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