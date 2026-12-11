// Asset: nautical_sea_map | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Stylized unrolled nautical sea map on oak chart board with turned scroll rods, brass compass, dividers, ship token, wax seal, and luminous waypoints.
export const meta = {
  id: 'nautical_sea_map',
  name: 'Nautical Sea Map',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'inspectable_map', 'navigation_prop', 'customizable_colorway'],
  sceneTags: ['nautical', 'sea_map', 'chart', 'maritime', 'pirate', 'fishing', 'navigation', 'compass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the unrolled sea map for placing small props, tokens, or miniatures',
    slot_1: 'Right-side navigation instrument spot for compass, spyglass, or lantern',
    slot_2: 'Upper-left map corner anchor for additional paperweights or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'captain_parchment',
      options: ['captain_parchment', 'royal_admiralty', 'abyssal_chart']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.62,
      max: 1.14,
      step: 0.04
    },
    hasNavTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaxSealAndWeights: {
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
      label: 'Captain Sea Chart',
      values: {
        colorway: 'captain_parchment',
        accentColor: '',
        mapWidth: 0.86,
        hasNavTools: true,
        hasWaxSealAndWeights: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Harbor Scroll',
      values: {
        colorway: 'royal_admiralty',
        accentColor: '',
        mapWidth: 0.62,
        hasNavTools: false,
        hasWaxSealAndWeights: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Admiral Grand Chart',
      values: {
        colorway: 'royal_admiralty',
        accentColor: '',
        mapWidth: 1.14,
        hasNavTools: true,
        hasWaxSealAndWeights: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Starlight Arcane Chart',
      values: {
        colorway: 'abyssal_chart',
        accentColor: '#00E5FF',
        mapWidth: 0.90,
        hasNavTools: true,
        hasWaxSealAndWeights: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Expedition Planning Map',
      values: {
        colorway: 'captain_parchment',
        accentColor: '#FF9E2C',
        mapWidth: 1.02,
        hasNavTools: true,
        hasWaxSealAndWeights: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_maritime_compass',
    'captain_spyglass_tube',
    'ship_bottle_lantern',
    'harbor_navigation_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['captain_parchment', 'royal_admiralty', 'abyssal_chart'], 'captain_parchment');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mapWidth = clamp(options.mapWidth, 0.62, 1.14, 0.86);
  const hasNavTools = options.hasNavTools !== undefined ? Boolean(options.hasNavTools) : true;
  const hasWaxSealAndWeights = options.hasWaxSealAndWeights !== undefined ? Boolean(options.hasWaxSealAndWeights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mapWidth, hasNavTools, hasWaxSealAndWeights, nightMode, scale: scaleVal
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
    captain_parchment: {
      wood: '#7A4E2D',
      woodDark: '#56341C',
      parchment: '#EAD6B0',
      leather: '#5A3A22',
      brass: '#D4A24C',
      steel: '#46505C',
      wax: '#B9343E',
      sail: '#FFF6E5',
      gem: '#FF9E2C',
      seaInk: '#2E5B75',
      landInk: '#C49A5E',
      routeInk: '#B83333'
    },
    royal_admiralty: {
      wood: '#5E3B26',
      woodDark: '#3E2517',
      parchment: '#F2E5C9',
      leather: '#3E2D24',
      brass: '#E0B454',
      steel: '#526070',
      wax: '#2F5FA8',
      sail: '#F5F0E1',
      gem: '#4DA3FF',
      seaInk: '#244A6E',
      landInk: '#B89B6A',
      routeInk: '#C93B4B'
    },
    abyssal_chart: {
      wood: '#3E3642',
      woodDark: '#2A2530',
      parchment: '#C7D3D9',
      leather: '#3A323B',
      brass: '#C9A45C',
      steel: '#3A4552',
      wax: '#7B346E',
      sail: '#E2EFF5',
      gem: '#00E5FF',
      seaInk: '#1D4159',
      landInk: '#6E828C',
      routeInk: '#00B8D4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.captain_parchment;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boardW = mapWidth * S;
  const boardD = mapWidth * 0.66 * S;
  const boardH = 0.024 * S;
  const parchmentW = boardW - 0.092 * S;
  const parchmentD = boardD - 0.056 * S;
  const parchmentH = 0.012 * S;
  const mapTopY = boardH + parchmentH - 0.002 * S;
  const rodX = boardW * 0.5 - 0.032 * S;
  const rRod = 0.016 * S;
  const rRoll = 0.024 * S;
  const rodLen = boardD + 0.056 * S;
  const innerHalfW = parchmentW * 0.5 - 0.044 * S;
  const innerHalfD = parchmentD * 0.5 - 0.032 * S;
  const rCompass = 0.064 * S;
  const compassH = 0.026 * S;
  const rWeight = 0.030 * S;
  const weightH = 0.028 * S;
  const rSeal = 0.040 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boardW, boardD, boardH, parchmentW, parchmentD, parchmentH, mapTopY,
    rodX, rRod, rRoll, rodLen, innerHalfW, innerHalfD,
    rCompass, compassH, rWeight, weightH, rSeal, smooth,
    hasNavTools, hasWaxSealAndWeights
  });

  const matWood = makeMat('mat_map_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_map_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matParchment = makeMat('mat_map_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_map_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_map_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_map_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWax = makeMat('mat_map_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matSail = makeMat('mat_map_sail', 'cloth_accent', {
    color: pal.sail, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_map_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_map_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.captain_parchment;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_map_wood) matByName.mat_map_wood.color.set(p.wood);
    if (matByName.mat_map_wood_dark) matByName.mat_map_wood_dark.color.set(p.woodDark);
    if (matByName.mat_map_parchment) matByName.mat_map_parchment.color.set(p.parchment);
    if (matByName.mat_map_leather) matByName.mat_map_leather.color.set(p.leather);
    if (matByName.mat_map_brass) matByName.mat_map_brass.color.set(p.brass);
    if (matByName.mat_map_steel) matByName.mat_map_steel.color.set(p.steel);
    if (matByName.mat_map_wax) matByName.mat_map_wax.color.set(p.wax);
    if (matByName.mat_map_sail) matByName.mat_map_sail.color.set(p.sail);
    if (matByName.mat_map_gem) {
      matByName.mat_map_gem.color.set(gHex);
      setDayEmissive(matByName.mat_map_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_map_gem, gHex, 1.35);
    }
  });

  // 1. Primary oak chart board & underside cleats
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.98
  }));
  const boardMesh = markNamedPart(makeMesh('map_backing_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const cleatGeo = makeRoundedBox(L.boardW * 0.72, 0.009 * S, 0.034 * S, 0.003 * S, { segments: 1, smoothness: 2.4 });
  for (const [ci, cz] of [[1, -L.boardD * 0.30], [2, L.boardD * 0.30]]) {
    const cleat = makeMesh(`map_back_cleat_${ci}`, cleatGeo, matWoodDark);
    cleat.position.set(0, 0.004 * S, cz);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.011 * S, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.5 }));
  const rearPlaque = makeMesh('map_rear_nameplate', rearPlaqueGeo, matBrass);
  rearPlaque.position.set(0, L.boardH * 0.52, -L.boardD * 0.5 - 0.002 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  // 2. Corner brass L-protectors & domed rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardH + 0.008 * S, 0.056 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`map_board_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardH * 0.5 + 0.002 * S, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`map_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.024 * S), L.boardH + 0.007 * S, sz * (L.boardD * 0.5 - 0.024 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Unrolled parchment chart sheet & 512px nautical map decal
  const parchmentGeo = makeRoundedBox(L.parchmentW, L.parchmentH, L.parchmentD, 0.004 * S, {
    segments: 2, smoothness: 2.2
  });
  const parchmentMesh = markNamedPart(makeMesh('map_parchment_sheet', parchmentGeo, matParchment));
  parchmentMesh.position.set(0, L.boardH + L.parchmentH * 0.5 - 0.002 * S, 0);
  animGroup.add(parchmentMesh);
  parchmentGeo.dispose();

  const matSeaChartDecal = makeCanvasDecal('mat_sea_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);

    // Soft ocean wash tint in center
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.56);
    grad.addColorStop(0, 'rgba(62, 132, 168, 0.22)');
    grad.addColorStop(0.75, 'rgba(46, 91, 117, 0.14)');
    grad.addColorStop(1, 'rgba(122, 82, 42, 0.16)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(14, 14, w - 28, h - 28);

    // Double nautical border with alternating latitude ticks
    ctx2d.strokeStyle = pal.seaInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    for (let i = 0; i < 12; i++) {
      if (i % 2 === 0) {
        ctx2d.fillStyle = pal.seaInk;
        const segW = (w - 48) / 12;
        ctx2d.fillRect(24 + i * segW, 14, segW, 10);
        ctx2d.fillRect(24 + i * segW, h - 24, segW, 10);
      }
    }

    // Rhumb lines radiating from compass hub
    ctx2d.strokeStyle = 'rgba(46, 91, 117, 0.28)';
    ctx2d.lineWidth = 1.5;
    const rx0 = w * 0.22;
    const ry0 = h * 0.26;
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(rx0, ry0);
      ctx2d.lineTo(rx0 + Math.cos(ang) * w * 0.9, ry0 + Math.sin(ang) * h * 0.9);
      ctx2d.stroke();
    }

    // Stylized archipelago islands with shoreline ripples
    const islands = [
      [[0.18, 0.62], [0.27, 0.54], [0.36, 0.59], [0.33, 0.72], [0.22, 0.76], [0.15, 0.70]],
      [[0.46, 0.30], [0.58, 0.24], [0.66, 0.34], [0.60, 0.44], [0.48, 0.42]],
      [[0.68, 0.56], [0.78, 0.50], [0.84, 0.61], [0.76, 0.70], [0.66, 0.66]]
    ];
    for (const poly of islands) {
      ctx2d.beginPath();
      poly.forEach(([px, py], idx) => {
        if (idx === 0) ctx2d.moveTo(px * w, py * h);
        else ctx2d.lineTo(px * w, py * h);
      });
      ctx2d.closePath();
      ctx2d.fillStyle = pal.landInk;
      ctx2d.fill();
      ctx2d.strokeStyle = '#5A3E24';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }

    // Dashed sea route leading to treasure X
    ctx2d.save();
    ctx2d.strokeStyle = pal.routeInk;
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([12, 9]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.64);
    ctx2d.bezierCurveTo(w * 0.36, h * 0.44, w * 0.52, h * 0.56, w * 0.74, h * 0.58);
    ctx2d.stroke();
    ctx2d.restore();

    // Bold treasure X mark
    const tx = w * 0.75;
    const ty = h * 0.59;
    ctx2d.strokeStyle = pal.routeInk;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(tx - 15, ty - 15);
    ctx2d.lineTo(tx + 15, ty + 15);
    ctx2d.moveTo(tx + 15, ty - 15);
    ctx2d.lineTo(tx - 15, ty + 15);
    ctx2d.stroke();

    // Small compass rose in upper-left ocean
    ctx2d.save();
    ctx2d.translate(rx0 - 48, ry0 - 48);
    drawCivilizationMotif(ctx2d, 96, 96, 'maritime_compass', {
      primaryColor: pal.seaInk,
      accentColor: pal.routeInk,
      transparentBg: true
    });
    ctx2d.restore();

    // Wave crests
    ctx2d.strokeStyle = pal.seaInk;
    ctx2d.lineWidth = 2.5;
    for (const [wx, wy] of [[0.42, 0.74], [0.54, 0.66], [0.34, 0.36], [0.76, 0.32]]) {
      ctx2d.beginPath();
      ctx2d.arc(wx * w - 10, wy * h, 9, Math.PI * 1.1, Math.PI * 1.9);
      ctx2d.arc(wx * w + 8, wy * h, 9, Math.PI * 1.1, Math.PI * 1.9);
      ctx2d.stroke();
    }

    // Cartouche title banner
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(w * 0.33, 30, w * 0.34, 34);
    ctx2d.strokeStyle = pal.seaInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w * 0.33, 30, w * 0.34, 34);
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARE COVE CHART', w * 0.5, 48, w * 0.30);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02 });

  mountSurfaceDecal('map_chart_decal', parchmentMesh, matSeaChartDecal, [L.parchmentW * 0.94, L.parchmentD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Turned wooden scroll rods, rolled parchment edges, brass collars & finials
  const halfRod = L.rodLen * 0.5;
  const rodGeo = makeLatheProfile([
    [0, -halfRod],
    [L.rRod * 0.85, -halfRod],
    [L.rRod, -halfRod + 0.014 * S],
    [L.rRod, halfRod - 0.014 * S],
    [L.rRod * 0.85, halfRod],
    [0, halfRod]
  ], 14);

  const halfParchRoll = L.parchmentD * 0.5;
  const rollGeo = makeLatheProfile([
    [0, -halfParchRoll],
    [L.rRoll * 0.92, -halfParchRoll],
    [L.rRoll, -halfParchRoll + 0.012 * S],
    [L.rRoll * 0.98, 0],
    [L.rRoll, halfParchRoll - 0.012 * S],
    [L.rRoll * 0.92, halfParchRoll],
    [0, halfParchRoll]
  ], 16);

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRod * 1.15, 0.002 * S],
    [L.rRod * 1.32, 0.010 * S],
    [L.rRod * 0.78, 0.020 * S],
    [L.rRod * 1.18, 0.032 * S],
    [L.rRod * 0.60, 0.044 * S],
    [0, 0.048 * S]
  ], 14));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rRoll * 1.08, -0.010 * S],
    [L.rRoll * 1.14, 0],
    [L.rRoll * 1.08, 0.010 * S],
    [0, 0.010 * S]
  ], 14));

  const strapGeo = makeTaperedTube([
    [0, L.rRoll * 0.92, -0.016 * S],
    [0.012 * S, L.rRoll * 0.25, 0],
    [0, -L.rRoll * 0.85, 0.014 * S]
  ], [0.008 * S, 0.009 * S, 0.008 * S], 8, 6, { profile: 'strap', aspect: 2.2 });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'r' : 'l';
    const rx = sx * L.rodX;
    const ry = L.boardH + L.rRoll * 0.86;

    const rod = markNamedPart(makeMesh(`map_scroll_rod_${side}`, rodGeo, matWoodDark));
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(rx, ry, 0);
    animGroup.add(rod);

    const roll = markNamedPart(makeMesh(`map_parchment_roll_${side}`, rollGeo, matParchment));
    roll.rotation.x = Math.PI * 0.5;
    roll.position.set(rx - sx * 0.010 * S, ry, 0);
    animGroup.add(roll);

    const strap = makeMesh(`map_leather_tie_${side}`, strapGeo, matLeather);
    strap.position.set(rx - sx * 0.010 * S, ry, sx * L.parchmentD * 0.18);
    strap.rotation.y = sx > 0 ? 0 : Math.PI;
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const finial = makeMesh(`map_finial_${side}_${endTag}`, finialGeo, matBrass);
      finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      finial.position.set(rx, ry, sz * (halfRod - 0.004 * S));
      animGroup.add(finial);

      const collar = makeMesh(`map_rod_collar_${side}_${endTag}`, collarGeo, matBrass);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(rx - sx * 0.010 * S, ry, sz * (halfParchRoll + 0.002 * S));
      animGroup.add(collar);
    }
  }
  rodGeo.dispose();
  rollGeo.dispose();
  finialGeo.dispose();
  collarGeo.dispose();
  strapGeo.dispose();

  // 5. Navigation Tools: Brass Compass, Dividers/Calipers & Miniature Ship Token
  if (L.hasNavTools) {
    // 5A. Brass Maritime Compass (upper-right)
    const compX = L.innerHalfW * 0.66;
    const compZ = -L.innerHalfD * 0.54;
    const compBaseY = L.mapTopY - 0.003 * S;

    const compBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCompass * 0.94, 0],
      [L.rCompass, L.compassH * 0.28],
      [L.rCompass, L.compassH * 0.78],
      [L.rCompass * 0.90, L.compassH],
      [0, L.compassH]
    ], 20));
    const compBody = markNamedPart(makeMesh('map_compass_housing', compBodyGeo, matBrass));
    compBody.position.set(compX, compBaseY, compZ);
    animGroup.add(compBody);
    compBodyGeo.dispose();

    const compDialGeo = makeLatheProfile([
      [0, 0],
      [L.rCompass * 0.80, 0],
      [L.rCompass * 0.80, 0.006 * S],
      [0, 0.006 * S]
    ], 18);
    const compDial = makeMesh('map_compass_dial', compDialGeo, matParchment);
    compDial.position.set(compX, compBaseY + L.compassH - 0.002 * S, compZ);
    animGroup.add(compDial);
    compDialGeo.dispose();

    const matCompassDialDecal = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#FAF2E1',
        primaryColor: '#2B3A4A',
        accentColor: '#C93B4B',
        transparentBg: false
      });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.08 });

    mountSurfaceDecal('map_compass_rose_decal', compDial, matCompassDialDecal, [L.rCompass * 1.44, L.rCompass * 1.44], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const compBezel = makeMesh(
      'map_compass_bezel',
      new THREE.TorusGeometry(L.rCompass * 0.86, 0.0075 * S, 8, 22),
      matBrass
    );
    compBezel.rotation.x = Math.PI * 0.5;
    compBezel.position.set(compX, compBaseY + L.compassH + 0.003 * S, compZ);
    animGroup.add(compBezel);

    const compGlassGeo = makeLatheProfile([
      [0, 0.011 * S],
      [L.rCompass * 0.45, 0.009 * S],
      [L.rCompass * 0.78, 0.003 * S],
      [L.rCompass * 0.82, 0],
      [0, 0]
    ], 16);
    const compGlass = makeMesh('map_compass_glass', compGlassGeo, matGlass, false);
    compGlass.position.set(compX, compBaseY + L.compassH + 0.004 * S, compZ);
    animGroup.add(compGlass);
    compGlassGeo.dispose();

    const compRing = makeMesh('map_compass_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14), matBrass);
    compRing.rotation.x = Math.PI * 0.5;
    compRing.position.set(compX + L.rCompass + 0.009 * S, compBaseY + L.compassH * 0.55, compZ);
    animGroup.add(compRing);

    const compCoreGem = makeMesh(
      'map_compass_core_gem',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))),
      matGem,
      false
    );
    compCoreGem.position.set(compX, compBaseY + L.compassH + 0.006 * S, compZ);
    animGroup.add(compCoreGem);

    // 5B. Brass Navigation Dividers / Calipers (lower-center-left)
    const divX = -L.innerHalfW * 0.16;
    const divZ = L.innerHalfD * 0.52;
    const divY = L.mapTopY + 0.006 * S;
    const divHead = markNamedPart(makeMesh('map_dividers_hinge', new THREE.SphereGeometry(0.014 * S, 10, 8), matBrass));
    divHead.position.set(divX, divY + 0.004 * S, divZ);
    animGroup.add(divHead);

    makeStrutBetween(
      'map_dividers_leg_a',
      [divX, divY + 0.004 * S, divZ],
      [divX + 0.115 * S, divY - 0.002 * S, divZ + 0.056 * S],
      [0.0075 * S, 0.0028 * S],
      matBrass,
      { embedA: 0.006 * S, embedB: 0, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'map_dividers_leg_b',
      [divX, divY + 0.004 * S, divZ],
      [divX + 0.128 * S, divY - 0.002 * S, divZ - 0.022 * S],
      [0.0075 * S, 0.0028 * S],
      matBrass,
      { embedA: 0.006 * S, embedB: 0, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'map_dividers_arc',
      [divX + 0.052 * S, divY + 0.002 * S, divZ + 0.025 * S],
      [divX + 0.058 * S, divY + 0.002 * S, divZ - 0.010 * S],
      [0.0038 * S, 0.0038 * S],
      matSteel,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );

    // 5C. Miniature Wooden Ship Route Marker (center-left on charted sea)
    const shipX = -L.innerHalfW * 0.22;
    const shipZ = -L.innerHalfD * 0.12;
    const shipYaw = 0.42 + (rand() - 0.5) * 0.08;
    const shipHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.078 * S, 0.007 * S, {
      segments: 2, smoothness: 2.2, taper: 1.18
    }));
    const shipHull = markNamedPart(makeMesh('map_ship_token_hull', shipHullGeo, matWoodDark));
    shipHull.position.set(shipX, L.mapTopY + 0.008 * S, shipZ);
    shipHull.rotation.y = shipYaw;
    animGroup.add(shipHull);
    shipHullGeo.dispose();

    const shipMastGeo = makeLatheProfile([
      [0, 0],
      [0.0042 * S, 0],
      [0.0028 * S, 0.072 * S],
      [0, 0.074 * S]
    ], 8);
    const shipMast = makeMesh('map_ship_token_mast', shipMastGeo, matBrass);
    shipMast.position.set(shipX, L.mapTopY + 0.014 * S, shipZ);
    animGroup.add(shipMast);
    shipMastGeo.dispose();

    const sailGeo = makeCurvedPatch(0.044 * S, 0.042 * S, 0.004 * S, 0.16, 0.08, { segX: 6, segY: 5, oval: 0.25 });
    const shipSail = makeMesh('map_ship_token_sail', sailGeo, matSail);
    shipSail.position.set(shipX, L.mapTopY + 0.056 * S, shipZ);
    shipSail.rotation.y = shipYaw;
    animGroup.add(shipSail);
    sailGeo.dispose();
  }

  // 6. Crimson Wax Seal with Ribbons & Brass Corner Weights
  if (L.hasWaxSealAndWeights) {
    const sealX = L.innerHalfW * 0.66;
    const sealZ = L.innerHalfD * 0.56;
    const sealY = L.mapTopY + 0.002 * S;

    const sealBlobGeo = makeSmoothBlob(L.rSeal, {
      wSeg: 14, hSeg: 8, amp: 0.10, freq: 4.2, scaleX: 1.0, scaleY: 0.26, scaleZ: 1.0, seed: 19
    });
    const waxSeal = markNamedPart(makeMesh('map_wax_seal', sealBlobGeo, matWax));
    waxSeal.position.set(sealX, sealY, sealZ);
    animGroup.add(waxSeal);
    sealBlobGeo.dispose();

    const sealRing = makeMesh('map_wax_seal_ring', new THREE.TorusGeometry(L.rSeal * 0.62, 0.0045 * S, 8, 16), matWax);
    sealRing.rotation.x = Math.PI * 0.5;
    sealRing.position.set(sealX, sealY + 0.008 * S, sealZ);
    animGroup.add(sealRing);

    const ribbonAGeo = makeTaperedTube([
      [sealX - 0.012 * S, L.mapTopY + 0.002 * S, sealZ + 0.010 * S],
      [sealX - 0.036 * S, L.mapTopY + 0.003 * S, sealZ + 0.044 * S],
      [sealX - 0.054 * S, L.mapTopY + 0.001 * S, sealZ + 0.072 * S]
    ], [0.009 * S, 0.010 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
    const ribbonA = makeMesh('map_seal_ribbon_a', ribbonAGeo, matWax);
    animGroup.add(ribbonA);
    ribbonAGeo.dispose();

    const ribbonBGeo = makeTaperedTube([
      [sealX + 0.010 * S, L.mapTopY + 0.002 * S, sealZ + 0.012 * S],
      [sealX + 0.022 * S, L.mapTopY + 0.003 * S, sealZ + 0.048 * S],
      [sealX + 0.014 * S, L.mapTopY + 0.001 * S, sealZ + 0.078 * S]
    ], [0.009 * S, 0.010 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
    const ribbonB = makeMesh('map_seal_ribbon_b', ribbonBGeo, matWax);
    animGroup.add(ribbonB);
    ribbonBGeo.dispose();

    // Two chunky brass corner paperweights on left side
    const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rWeight, 0],
      [L.rWeight * 0.96, L.weightH * 0.45],
      [L.rWeight * 0.72, L.weightH * 0.65],
      [L.rWeight * 0.40, L.weightH * 0.78],
      [L.rWeight * 0.52, L.weightH * 0.92],
      [L.rWeight * 0.34, L.weightH],
      [0, L.weightH]
    ], 10));
    for (const [wi, wz] of [[1, -L.innerHalfD * 0.62], [2, L.innerHalfD * 0.62]]) {
      const weight = markNamedPart(makeMesh(`map_brass_weight_${wi}`, weightGeo, matBrass));
      weight.position.set(-L.innerHalfW * 0.70, L.mapTopY - 0.003 * S, wz);
      weight.rotation.y = wi * 0.45;
      animGroup.add(weight);
    }
    weightGeo.dispose();
  }

  // 7. Three faceted luminous sea-route waypoint pins (localized <= 10% night emissive)
  const pinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0115 * S, 0)));
  const pinBaseGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.007 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 8);
  const waypoints = [
    [-L.innerHalfW * 0.44, L.innerHalfD * 0.16],
    [L.innerHalfW * 0.06, -L.innerHalfD * 0.22],
    [L.innerHalfW * 0.38, L.innerHalfD * 0.08]
  ];
  for (let i = 0; i < waypoints.length; i++) {
    const [wx, wz] = waypoints[i];
    const pBase = makeMesh(`map_waypoint_collar_${i + 1}`, pinBaseGeo, matBrass);
    pBase.position.set(wx, L.mapTopY - 0.002 * S, wz);
    animGroup.add(pBase);

    const pin = makeMesh(`map_waypoint_gem_${i + 1}`, pinGeo, matGem, false);
    pin.position.set(wx, L.mapTopY + 0.012 * S, wz);
    pin.rotation.set(0.2, i * 0.7, 0.15);
    animGroup.add(pin);
  }
  pinGeo.dispose();
  pinBaseGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.mapTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerHalfW * 0.66, L.mapTopY, -L.innerHalfD * 0.54], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.innerHalfW * 0.70, L.mapTopY, -L.innerHalfD * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sea_map_board',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}