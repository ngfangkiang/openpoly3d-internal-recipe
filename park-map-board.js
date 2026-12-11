// Asset: park_map_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Trailhead park wayfinding kiosk with recessed glass map case, gabled shingled roof, gooseneck lamps, and brochure dispenser.

export const meta = {
  id: 'park_map_board',
  name: 'Park Map Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['park', 'map', 'board', 'signage', 'trailhead', 'kiosk', 'outdoor', 'wayfinding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground standing point in front of the park map board for visitors or quest signifiers',
    top_stack: 'Center crest of the canopy roof or header beam for birds, lanterns, or status icons',
    slot_1: 'Side dispenser or lower sill slot for pickup brochures, compasses, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_reserve',
      options: ['pine_reserve', 'autumn_trail', 'botanical_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    hasRoofCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrochureBox: {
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
      label: 'Pine Reserve Trailhead',
      values: { colorway: 'pine_reserve', accentColor: '', boardWidth: 1.55, hasRoofCanopy: true, hasBrochureBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Waypoint',
      values: { colorway: 'botanical_iron', accentColor: '', boardWidth: 1.15, hasRoofCanopy: false, hasBrochureBox: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand National Park Kiosk',
      values: { colorway: 'autumn_trail', accentColor: '', boardWidth: 2.05, hasRoofCanopy: true, hasBrochureBox: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Trail Lantern Kiosk',
      values: { colorway: 'pine_reserve', accentColor: '#FF9E2C', boardWidth: 1.60, hasRoofCanopy: true, hasBrochureBox: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Botanical Garden Open Board',
      values: { colorway: 'botanical_iron', accentColor: '#00E5FF', boardWidth: 1.40, hasRoofCanopy: false, hasBrochureBox: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_park_bench',
    'trailhead_direction_signpost',
    'park_trash_recycling_bin',
    'cast_iron_park_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFlaredRoof,
    makeTaperedTube, makeLatheProfile, makeStrutBetween, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_reserve', 'autumn_trail', 'botanical_iron'], 'pine_reserve');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 2.05, 1.55);
  const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
  const hasBrochureBox = options.hasBrochureBox !== undefined ? Boolean(options.hasBrochureBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasRoofCanopy, hasBrochureBox, nightMode, scale: scaleVal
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
    pine_reserve: {
      wood: '#9C6B3F',
      trim: '#6E4726',
      roof: '#2E6F40',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      moss: '#56A846',
      paper: '#FFF6E5',
      lamp: '#FF9E2C'
    },
    autumn_trail: {
      wood: '#8E5832',
      trim: '#5A341C',
      roof: '#9E3E2E',
      stone: '#847B72',
      iron: '#363940',
      brass: '#E0AE52',
      moss: '#7E8F3C',
      paper: '#FDF2DC',
      lamp: '#FFB347'
    },
    botanical_iron: {
      wood: '#7C5D43',
      trim: '#3D5A4C',
      roof: '#2B4A42',
      stone: '#8D959E',
      iron: '#2E363E',
      brass: '#CFA355',
      moss: '#489A58',
      paper: '#F4F8F2',
      lamp: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_reserve;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.02 * S;
  const boardD = 0.14 * S;
  const postW = 0.13 * S;
  const postD = 0.13 * S;
  const plinthW = 0.25 * S;
  const plinthH = 0.26 * S;
  const plinthD = 0.27 * S;
  const postX = boardW * 0.5 + postW * 0.5 - 0.014 * S;
  const boardCenterY = 1.44 * S;
  const headerH = 0.20 * S;
  const headerY = boardCenterY + boardH * 0.5 + headerH * 0.5 + 0.018 * S;
  const lowerRailY = boardCenterY - boardH * 0.5 - 0.12 * S;
  const postBotY = plinthH - 0.02 * S;
  const roofBaseY = headerY + headerH * 0.5 + 0.12 * S;
  const roofPitchH = 0.36 * S;
  const roofThick = 0.056 * S;
  const roofW = boardW + postW * 2 + 0.44 * S;
  const roofD = 0.84 * S;
  const postTopY = hasRoofCanopy ? roofBaseY + 0.08 * S : headerY + headerH * 0.5 + 0.18 * S;
  const postH = postTopY - postBotY;
  const topSocketY = hasRoofCanopy ? roofBaseY + roofPitchH + roofThick + 0.02 * S : postTopY + 0.09 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, boardW, boardH, boardD, postW, postD, plinthW, plinthH, plinthD,
    postX, boardCenterY, headerH, headerY, lowerRailY, postBotY, postTopY, postH,
    roofBaseY, roofPitchH, roofThick, roofW, roofD, topSocketY, sm
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_board_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'roof_tiles'
  });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_board_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.80, metalness: 0.0
  });
  const matPaper = makeMat('mat_board_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#D8F1FC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_board_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_reserve;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_roof) matByName.mat_board_roof.color.set(p.roof);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_moss) matByName.mat_board_moss.color.set(p.moss);
    if (matByName.mat_board_paper) matByName.mat_board_paper.color.set(p.paper);
    if (matByName.mat_board_lamp) {
      matByName.mat_board_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_board_lamp, lHex, 0.18);
      setNightEmissive(matByName.mat_board_lamp, lHex, 1.65);
    }
  });

  // 1. Stone Plinths, Iron Anchor Shoes & Twin Timber Posts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, { segments: 2, smoothness: L.sm, taper: 0.88 }));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.96, 0.036 * S, L.plinthD * 0.96, 0.010 * S, { segments: 2, smoothness: L.sm }));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.034 * S, 0.095 * S, L.postD + 0.034 * S, 0.012 * S, { segments: 1, smoothness: 2.6 }));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.018 * S, { segments: 2, smoothness: L.sm }));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh(`post_plinth_cap_${tag}`, plinthCapGeo, matStone);
    plinthCap.position.set(px, L.plinthH + 0.010 * S, 0);
    animGroup.add(plinthCap);

    const shoe = makeMesh(`post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.056 * S, 0);
    animGroup.add(shoe);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`post_shoe_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(px, L.plinthH + 0.062 * S, sz * (L.postD * 0.5 + 0.020 * S));
      animGroup.add(bolt);
    }

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.postBotY + L.postH * 0.5, 0);
    animGroup.add(post);
  }
  plinthGeo.dispose(); plinthCapGeo.dispose(); shoeGeo.dispose(); postGeo.dispose();

  // Base cobblestone & mossy boulder cluster on left (+X) plinth for macro asymmetry
  const rockGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 14 });
  const rockMain = makeMesh('trail_boulder_l', rockGeo, matStone);
  rockMain.position.set(L.postX + L.plinthW * 0.44, 0.065 * S, L.plinthD * 0.24);
  animGroup.add(rockMain);
  rockGeo.dispose();

  const mossGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.2, scaleY: 0.52, scaleZ: 1.1, seed: 29 });
  const mossCap = makeMesh('trail_boulder_moss', mossGeo, matMoss);
  mossCap.position.set(L.postX + L.plinthW * 0.44, 0.125 * S, L.plinthD * 0.22);
  animGroup.add(mossCap);
  mossGeo.dispose();

  // 2. Lower Crossbeam & Diagonal Knee Braces
  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.02 * S, 0.085 * S, 0.095 * S, 0.014 * S, { segments: 2, smoothness: L.sm }));
  const lowerRail = markNamedPart(makeMesh('lower_crossbeam', lowerRailGeo, matTrim));
  lowerRail.position.set(0, L.lowerRailY, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `lower_knee_brace_${tag}`,
      [sx * (L.postX - L.postW * 0.35), L.lowerRailY - 0.22 * S, 0],
      [sx * (L.postX - 0.28 * S), L.lowerRailY - 0.01 * S, 0],
      [0.028 * S, 0.028 * S],
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Main Recessed Display Case, High-Res Park Map & Clear Protective Glass
  const caseGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.074 * S, 0.048 * S, 0.015 * S, { upAxis: '+z' });
  const caseMesh = markNamedPart(makeMesh('map_display_case', caseGeo, matTrim));
  caseMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const innerW = L.boardW - 0.162 * S;
  const innerH = L.boardH - 0.162 * S;
  const mapBackGeo = makeRoundedBox(innerW, innerH, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const mapBackMesh = markNamedPart(makeMesh('map_backing_board', mapBackGeo, matPaper));
  mapBackMesh.position.set(0, L.boardCenterY, L.boardD * 0.5 - 0.040 * S);
  animGroup.add(mapBackMesh);
  mapBackGeo.dispose();

  const matMapDecal = makeCanvasDecal('mat_park_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E3C8';
    ctx2d.fillRect(0, 0, w, h);

    // Park green zones
    ctx2d.fillStyle = '#A8D08D';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.28, h * 0.42, w * 0.22, h * 0.30, 0.2, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#8BC272';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.72, h * 0.34, w * 0.20, h * 0.24, -0.15, 0, Math.PI * 2);
    ctx2d.fill();

    // Lake & river
    ctx2d.fillStyle = '#5CA9D6';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.56, h * 0.58, w * 0.15, h * 0.16, 0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#5CA9D6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.44, h * 0.55);
    ctx2d.bezierCurveTo(w * 0.32, h * 0.62, w * 0.22, h * 0.76, w * 0.08, h * 0.86);
    ctx2d.stroke();

    // Hiking trails
    ctx2d.strokeStyle = '#C67B3E';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.34, h * 0.46, w * 0.52, h * 0.32);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.20, w * 0.86, h * 0.44);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D94B4B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.52);
    ctx2d.quadraticCurveTo(w * 0.52, h * 0.76, w * 0.80, h * 0.74);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Stylized pine tree icons
    ctx2d.fillStyle = '#2E6F40';
    for (const [tx, ty] of [[0.20, 0.34], [0.26, 0.28], [0.33, 0.36], [0.68, 0.26], [0.76, 0.32], [0.80, 0.24]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * tx, h * (ty - 0.06));
      ctx2d.lineTo(w * (tx - 0.024), h * (ty + 0.02));
      ctx2d.lineTo(w * (tx + 0.024), h * (ty + 0.02));
      ctx2d.closePath();
      ctx2d.fill();
    }

    // "YOU ARE HERE" red marker
    ctx2d.fillStyle = '#E03131';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.54, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.54, 4.5, 0, Math.PI * 2);
    ctx2d.fill();

    // Legend card & compass rose
    ctx2d.fillStyle = 'rgba(255, 250, 238, 0.92)';
    ctx2d.fillRect(18, 18, w * 0.34, 54);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w * 0.34, 54);
    ctx2d.fillStyle = '#2B3A2E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PARK TRAIL MAP', 28, 44, w * 0.30);
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillStyle = '#8B4513';
    ctx2d.fillText('YOU ARE HERE  |  4.2 KM LOOP', 28, 63, w * 0.30);

    // Compass rose top-right
    const cx = w - 44;
    const cy = 44;
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 19);
    ctx2d.lineTo(cx - 6, cy);
    ctx2d.lineTo(cx + 6, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2B3A2E';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N', cx, cy - 23, 24);

    // Outer double border
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 512, height: 384, roughness: 0.42, metalness: 0.02, transparent: false });

  mountSurfaceDecal('park_map_graphic', mapBackMesh, matMapDecal, [innerW - 0.018 * S, innerH - 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Protective front glass pane recessed inside outer frame lip
  const glassGeo = makeRoundedBox(innerW + 0.006 * S, innerH + 0.006 * S, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.0 });
  const glassMesh = markNamedPart(makeMesh('map_case_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, L.boardD * 0.5 - 0.014 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Corner brass brackets & rivets on front bezel
  const cornerLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.020 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cPlate = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerLGeo, matBrass);
      cPlate.position.set(sx * (L.boardW * 0.5 - 0.036 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.036 * S), L.boardD * 0.5 + 0.004 * S);
      animGroup.add(cPlate);
    }
  }
  cornerLGeo.dispose();

  // 4. Back-3/4 Polish: Rear Bracing Slats, Iron Straps & Trail Rules Plaque
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, 0.068 * S, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  for (const [idx, ry] of [[1, L.boardCenterY + L.boardH * 0.36], [2, L.boardCenterY - L.boardH * 0.36]]) {
    const rBar = makeMesh(`rear_brace_bar_${idx}`, rearBarGeo, matWood);
    rBar.position.set(0, ry, -L.boardD * 0.5 - 0.008 * S);
    animGroup.add(rBar);
  }
  rearBarGeo.dispose();

  const rearPlaqueW = L.boardW * 0.52;
  const rearPlaqueH = L.boardH * 0.38;
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlaqueW, rearPlaqueH, 0.018 * S, 0.007 * S, { segments: 1, smoothness: 2.4 }));
  const rearPlaque = markNamedPart(makeMesh('rear_info_plaque', rearPlaqueGeo, matWood));
  rearPlaque.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.007 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_rules_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PARK GUIDELINES', w * 0.5, 42, w - 36);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.fillText('STAY ON MARKED TRAILS', w * 0.5, 72, w - 36);
    ctx2d.fillText('PACK OUT ALL LITTER', w * 0.5, 96, w - 36);
    ctx2d.fillText('OPEN DAWN TO DUSK', w * 0.5, 118, w - 36);
  }, { width: 256, height: 140, roughness: 0.45, metalness: 0.08, transparent: false });

  mountSurfaceDecal('rear_rules_graphic', rearPlaque, matRearDecal, [rearPlaqueW - 0.03 * S, rearPlaqueH - 0.03 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Header Signboard Beam ("PINEWOOD PARK") & Twin Gooseneck Lanterns
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.02 * S, L.headerH, L.boardD + 0.016 * S, 0.016 * S, { segments: 2, smoothness: L.sm }));
  const headerMesh = markNamedPart(makeMesh('park_header_beam', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_park_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B4A38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PINEWOOD TRAILHEAD', w * 0.5, h * 0.65, w - 36);
  }, { width: 512, height: 88, roughness: 0.40, metalness: 0.12, transparent: false });

  mountSurfaceDecal('park_header_title', headerMesh, matHeaderDecal, [L.boardW - 0.08 * S, L.headerH - 0.045 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin overhead gooseneck lamps illuminating the map face
  const shadeGeo = makeLatheProfile([
    [0, 0.055 * S],
    [0.022 * S, 0.055 * S],
    [0.030 * S, 0.040 * S],
    [0.068 * S, 0.004 * S],
    [0.074 * S, 0],
    [0, 0]
  ], 14);
  const bulbGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  const flangeGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.5 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * L.boardW * 0.28;
    const armStartZ = L.boardD * 0.5 + 0.002 * S;
    const armTipZ = L.boardD * 0.5 + 0.23 * S;
    const armBaseY = L.headerY + 0.01 * S;

    const flange = makeMesh(`lamp_flange_${tag}`, flangeGeo, matIron);
    flange.position.set(lx, armBaseY, armStartZ + 0.004 * S);
    animGroup.add(flange);

    const armGeo = makeTaperedTube([
      [lx, armBaseY, armStartZ - 0.012 * S],
      [lx, armBaseY + 0.055 * S, armStartZ + 0.08 * S],
      [lx, armBaseY + 0.072 * S, armTipZ - 0.04 * S],
      [lx, armBaseY + 0.025 * S, armTipZ]
    ], [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 10, 8);
    const arm = makeMesh(`lamp_arm_${tag}`, armGeo, matIron);
    animGroup.add(arm);
    armGeo.dispose();

    const shade = markNamedPart(makeMesh(`lamp_shade_${tag}`, shadeGeo, matBrass));
    shade.position.set(lx, armBaseY - 0.026 * S, armTipZ);
    shade.rotation.x = -0.22;
    animGroup.add(shade);

    const bulb = makeMesh(`lamp_bulb_${tag}`, bulbGeo, matLamp, false);
    bulb.position.set(lx, armBaseY - 0.024 * S, armTipZ - 0.004 * S);
    animGroup.add(bulb);
  }
  shadeGeo.dispose(); bulbGeo.dispose(); flangeGeo.dispose();

  // 6. Structure Knob A: Gabled Shingled Roof Canopy vs Open Timber Finial Crown
  if (hasRoofCanopy) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.042 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_shingled_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.064 * S, 0.092 * S, 0.014 * S, { segments: 2, smoothness: L.sm }));
    const ridgeCap = markNamedPart(makeMesh('canopy_ridge_cap', ridgeGeo, matTrim));
    ridgeCap.position.set(0, L.roofBaseY + L.roofPitchH + L.roofThick * 0.45, 0);
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + L.postW * 2 + 0.14 * S, 0.095 * S, 0.14 * S, 0.014 * S, { segments: 2, smoothness: L.sm }));
    const tieBeam = makeMesh('canopy_tie_beam', tieBeamGeo, matWood);
    tieBeam.position.set(0, L.roofBaseY - 0.01 * S, 0);
    animGroup.add(tieBeam);
    tieBeamGeo.dispose();

    // Angled eave rafters supporting the roof front/rear overhang
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.postX;
      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
          `eave_brace_${tag}_${zTag}`,
          [px, L.roofBaseY - 0.22 * S, sz * (L.postD * 0.35)],
          [px, L.roofBaseY + 0.01 * S, sz * (L.roofD * 0.36)],
          [0.026 * S, 0.024 * S],
          matTrim,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  } else {
    const capBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + L.postW * 2 + 0.16 * S, 0.072 * S, L.postD + 0.055 * S, 0.014 * S, { segments: 2, smoothness: L.sm }));
    const capBeam = markNamedPart(makeMesh('open_crown_beam', capBeamGeo, matTrim));
    capBeam.position.set(0, L.postTopY - 0.015 * S, 0);
    animGroup.add(capBeam);
    capBeamGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.056 * S, 0.026 * S],
      [0.032 * S, 0.044 * S],
      [0.042 * S, 0.072 * S],
      [0.016 * S, 0.105 * S],
      [0, 0.118 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`post_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.position.set(sx * L.postX, L.postTopY + 0.018 * S, 0);
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // 7. Structure Knob B: Side Trail-Brochure Dispenser Box (Right -X Post)
  if (hasBrochureBox) {
    const boxW = 0.17 * S;
    const boxH = 0.27 * S;
    const boxD = 0.11 * S;
    const boxX = -(L.postX + L.postW * 0.5 + boxW * 0.5 - 0.014 * S);
    const boxY = L.boardCenterY - 0.24 * S;
    const boxZ = 0.01 * S;

    const pocketGeo = makeRecessedPanel(boxW, boxH, boxD, 0.018 * S, boxH * 0.72, 0.008 * S, { upAxis: '+y' });
    const pocketMesh = markNamedPart(makeMesh('brochure_box_body', pocketGeo, matWood));
    pocketMesh.position.set(boxX, boxY, boxZ);
    animGroup.add(pocketMesh);
    pocketGeo.dispose();

    // Small sloped rain hood over brochure box
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW + 0.03 * S, 0.024 * S, boxD + 0.05 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    const hoodMesh = makeMesh('brochure_box_hood', hoodGeo, matRoof);
    hoodMesh.position.set(boxX, boxY + boxH * 0.5 + 0.095 * S, boxZ + 0.012 * S);
    hoodMesh.rotation.x = 0.22;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Rear support backplate connecting pocket & hood to post
    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, boxH + 0.14 * S, boxD * 0.85, 0.006 * S, { segments: 1, smoothness: 2.5 }));
    const backplate = makeMesh('brochure_mount_plate', backplateGeo, matIron);
    backplate.position.set(-(L.postX + L.postW * 0.5 + 0.004 * S), boxY + 0.055 * S, boxZ);
    animGroup.add(backplate);
    backplateGeo.dispose();

    // Folded paper trail brochures stacked inside
    const sheetGeo = makeRoundedBox(boxW - 0.052 * S, boxH * 0.88, 0.012 * S, 0.002 * S, { segments: 1, smoothness: 2.0 });
    for (const [bIdx, bz, tilt] of [[1, -0.016 * S, -0.05], [2, 0.004 * S, 0.02], [3, 0.022 * S, 0.07]]) {
      const sheet = makeMesh(`trail_brochure_${bIdx}`, sheetGeo, matPaper);
      sheet.position.set(boxX, boxY + 0.055 * S, boxZ + bz);
      sheet.rotation.x = tilt;
      animGroup.add(sheet);
    }
    sheetGeo.dispose();

    const matBrochureDecal = makeCanvasDecal('mat_brochure_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2E6F40';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FREE MAPS', w * 0.5, h * 0.64, w - 18);
    }, { width: 160, height: 64, roughness: 0.45, metalness: 0.05, transparent: false });

    mountSurfaceDecal('brochure_front_label', pocketMesh, matBrochureDecal, [boxW - 0.03 * S, 0.068 * S], {
      face: '+z',
      offsetUV: [0, -0.03 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  boltGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.boardD * 0.5 + 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    [hasBrochureBox ? -(L.postX + L.postW * 0.5 + 0.085 * S) : 0, hasBrochureBox ? L.boardCenterY - 0.14 * S : L.lowerRailY + 0.045 * S, 0.02 * S],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_park_map_board',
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