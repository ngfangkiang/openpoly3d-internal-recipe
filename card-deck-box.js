// Asset: card_deck_box | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible TCG card deck box with hollow magnetic flip-top lid, sleeved deck, and optional sliding dice tray.
export const meta = {
  id: 'card_deck_box',
  name: 'Card Deck Box',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'openable_container', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card', 'deck_box', 'tcg', 'tabletop', 'dice', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grip center for tabletop handling and inventory display',
    interior_socket: 'Inside card compartment cavity for bonus tokens or relic cards',
    top_stack: 'Top center of flip-top lid for stacking dice cups or counters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_obsidian',
      options: ['arcane_obsidian', 'royal_crimson', 'emerald_guild', 'ivory_tournament']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckThickness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.72,
      max: 1.32,
      step: 0.06
    },
    hasDiceTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Commander Box',
      values: { colorway: 'arcane_obsidian', accentColor: '', deckThickness: 1.0, hasDiceTray: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed 60-Card Box',
      values: { colorway: 'ivory_tournament', accentColor: '', deckThickness: 0.72, hasDiceTray: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Crimson Vault',
      values: { colorway: 'royal_crimson', accentColor: '', deckThickness: 1.32, hasDiceTray: true, openAmount: 0.85, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Luminous Rune Deck',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', deckThickness: 1.08, hasDiceTray: true, openAmount: 0.65, nightMode: true, scale: 1.04 }
    },
    alt_silhouette: {
      label: 'Emerald Slim Deck',
      values: { colorway: 'emerald_guild', accentColor: '#FF9E2C', deckThickness: 1.14, hasDiceTray: false, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'wooden_dice_tray',
    'tabletop_card_mat',
    'collector_booster_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_obsidian', 'royal_crimson', 'emerald_guild', 'ivory_tournament'], 'arcane_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckThickness = clamp(options.deckThickness, 0.72, 1.32, 1.0);
  const hasDiceTray = options.hasDiceTray !== undefined ? Boolean(options.hasDiceTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckThickness, hasDiceTray, openAmount, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    arcane_obsidian:  { leather: '#2A2F3D', velvet: '#4A2B5F', trim: '#D4A24C', rubber: '#1F232B', sleeve: '#2F6FD6', dice: '#A371F7', gem: '#00E5FF' },
    royal_crimson:    { leather: '#7A2431', velvet: '#3D1720', trim: '#E6B84C', rubber: '#261D20', sleeve: '#C93B4B', dice: '#FF9E2C', gem: '#FF3B6B' },
    emerald_guild:    { leather: '#244F3B', velvet: '#1A3629', trim: '#D4A24C', rubber: '#1E2924', sleeve: '#3B8C5A', dice: '#4ECDC4', gem: '#3FB950' },
    ivory_tournament: { leather: '#E8DFD1', velvet: '#2D4363', trim: '#B8C4D0', rubber: '#3A414A', sleeve: '#2F6FD6', dice: '#FF6B6B', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_obsidian;
  const gemHex = resolveHex(accentColor, pal.gem);

  const boxW = 0.26 * S;
  const boxD = 0.20 * deckThickness * S;
  const wallT = 0.016 * S;
  const footH = 0.016 * S;
  const trayHousingH = hasDiceTray ? 0.076 * S : 0;
  const deckBayY0 = footH + trayHousingH;
  const deckBayH = 0.22 * S;
  const lidH = 0.086 * S;
  const lidWallT = 0.014 * S;
  const lidHingeY = deckBayY0 + deckBayH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - 2 * wallT;
  const innerD = boxD - 2 * wallT;
  const cavityFloorY = deckBayY0 + wallT;
  const velvetH = 0.008 * S;
  const velvetTopY = cavityFloorY + velvetH;
  const cardW = innerW - 0.018 * S;
  const cardH = deckBayH - wallT - velvetH + lidH * 0.54;
  const stackD = Math.max(0.056 * S, innerD - 0.026 * S);
  const drawerW = innerW - 0.008 * S;
  const drawerH = hasDiceTray ? trayHousingH - 2 * wallT - 0.004 * S : 0;
  const drawerD = boxD - wallT - 0.006 * S;
  const drawerSlideMax = boxD * 0.62;
  const rDie = 0.0165 * S;
  const rMag = 0.0075 * S;
  const rGem = 0.018 * S;

  const L = strictLayout({
    S, boxW, boxD, wallT, footH, trayHousingH, deckBayY0, deckBayH,
    lidH, lidWallT, lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    velvetH, velvetTopY, cardW, cardH, stackD, drawerW, drawerH, drawerD,
    drawerSlideMax, rDie, rMag, rGem
  });

  const matLeather = makeMat('mat_deckbox_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_deckbox_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_deckbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_deckbox_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSleeve = makeMat('mat_card_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.42, metalness: 0.04
  });
  const matCardEdge = makeMat('mat_card_edge', 'secondary_trim', {
    color: '#F6F0E4', roughness: 0.78, metalness: 0.0
  });
  const matDice = makeMat('mat_poly_dice', 'primary_surface', {
    color: pal.dice, roughness: 0.16, metalness: 0.14
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_obsidian;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_deckbox_leather) matByName.mat_deckbox_leather.color.set(p.leather);
    if (matByName.mat_deckbox_velvet) matByName.mat_deckbox_velvet.color.set(p.velvet);
    if (matByName.mat_deckbox_rubber) matByName.mat_deckbox_rubber.color.set(p.rubber);
    if (matByName.mat_deckbox_metal) matByName.mat_deckbox_metal.color.set(p.trim);
    if (matByName.mat_card_sleeve) matByName.mat_card_sleeve.color.set(p.sleeve);
    if (matByName.mat_poly_dice) matByName.mat_poly_dice.color.set(p.dice);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.boxW - 0.008 * S, L.footH * 0.65, L.boxD - 0.008 * S, 0.006 * S, 1, 2.4);
  const plinthMesh = markNamedPart(makeMesh('deckbox_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH * 0.68, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH, 0.036 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`deckbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.024 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  if (hasDiceTray) {
    const housingGeo = makeRecessedPanel(L.boxW, L.trayHousingH, L.boxD, L.wallT, L.boxD - L.wallT, 0.008 * S, { upAxis: '+z' });
    const housingMesh = markNamedPart(makeMesh('dice_tray_housing', housingGeo, matLeather));
    housingMesh.position.set(0, L.footH + L.trayHousingH * 0.5, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const seamBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.006 * S, 0.008 * S, L.boxD + 0.006 * S, 0.003 * S, 1, 2.8));
    const seamBand = makeMesh('tray_divider_band', seamBandGeo, matMetal);
    seamBand.position.set(0, L.deckBayY0, 0);
    animGroup.add(seamBand);
    seamBandGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('dice_drawer_pivot', animGroup, [0, L.footH + L.trayHousingH * 0.5, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount * 0.72
    }));
    const drawerOffset = makeOffsetGroup(drawerPivot, 'dice_drawer_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.72 * L.drawerSlideMax] });

    const drawerGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH - 0.010 * S, 0.004 * S, { upAxis: '+y' });
    const drawerMesh = markNamedPart(makeMesh('dice_drawer_tray', drawerGeo, matRubber));
    drawerMesh.position.set(0, 0, 0.004 * S);
    drawerOffset.add(drawerMesh);
    drawerGeo.dispose();

    const drawerVelvetGeo = makeRoundedBox(L.drawerW - 0.024 * S, 0.005 * S, L.drawerD - 0.024 * S, 0.002 * S, 1, 2.2);
    const drawerVelvet = makeMesh('dice_drawer_velvet', drawerVelvetGeo, matVelvet);
    drawerVelvet.position.set(0, -L.drawerH * 0.5 + 0.0125 * S, 0.004 * S);
    drawerOffset.add(drawerVelvet);
    drawerVelvetGeo.dispose();

    const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH + 0.006 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    const drawerFace = makeMesh('dice_drawer_faceplate', drawerFaceGeo, matLeather);
    drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
    drawerOffset.add(drawerFace);
    drawerFaceGeo.dispose();

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const pullBar = makeMesh('dice_drawer_pull', pullGeo, matMetal);
    pullBar.position.set(0, 0, L.drawerD * 0.5 + 0.018 * S);
    drawerOffset.add(pullBar);
    pullGeo.dispose();

    const dieFloorY = -L.drawerH * 0.5 + 0.015 * S;
    const d20Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rDie, 0)));
    const d20Mesh = markNamedPart(makeMesh('dice_d20', d20Geo, matDice));
    d20Mesh.position.set(-L.drawerW * 0.28, dieFloorY + L.rDie * 0.85, 0.012 * S);
    d20Mesh.rotation.set(0.35, 0.65, 0.15);
    drawerOffset.add(d20Mesh);
    d20Geo.dispose();

    const d6Size = L.rDie * 1.48;
    const d6Geo = bakeConvexEdgeHighlight(makeRoundedBox(d6Size, d6Size, d6Size, 0.004 * S, 1, 2.4));
    const d6Mesh = makeMesh('dice_d6', d6Geo, matCardEdge);
    d6Mesh.position.set(0, dieFloorY + d6Size * 0.5, -0.008 * S);
    d6Mesh.rotation.y = 0.42;
    drawerOffset.add(d6Mesh);
    d6Geo.dispose();

    const d8Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDie * 0.96, 0)));
    const d8Mesh = makeMesh('dice_d8', d8Geo, matDice);
    d8Mesh.position.set(L.drawerW * 0.28, dieFloorY + L.rDie * 0.82, 0.010 * S);
    d8Mesh.rotation.set(0.62, 0.28, 0.48);
    drawerOffset.add(d8Mesh);
    d8Geo.dispose();
  }

  const deckBayGeo = makeRecessedPanel(L.boxW, L.deckBayH, L.boxD, L.wallT, L.deckBayH - L.wallT, 0.010 * S, { upAxis: '+y' });
  const deckBayMesh = markNamedPart(makeMesh('deckbox_base_bay', deckBayGeo, matLeather));
  deckBayMesh.position.set(0, L.deckBayY0 + L.deckBayH * 0.5, 0);
  animGroup.add(deckBayMesh);
  deckBayGeo.dispose();

  const velvetFloorGeo = makeRoundedBox(L.innerW - 0.004 * S, L.velvetH, L.innerD - 0.004 * S, 0.002 * S, 1, 2.2);
  const velvetFloor = makeMesh('deckbox_velvet_floor', velvetFloorGeo, matVelvet);
  velvetFloor.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.deckBayH - 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`deckbox_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matMetal);
      post.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.deckBayY0 + L.deckBayH * 0.5, sz * (L.boxD * 0.5 - 0.006 * S));
      animGroup.add(post);
    }

    const sideRailGeo = makeRoundedBox(0.010 * S, L.deckBayH * 0.56, L.boxD * 0.62, 0.004 * S, 1, 2.4);
    const sideRail = makeMesh(`deckbox_side_grip_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matRubber);
    sideRail.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.deckBayY0 + L.deckBayH * 0.50, 0);
    animGroup.add(sideRail);
    sideRailGeo.dispose();
  }
  cornerTrimGeo.dispose();

  const thumbEscutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.026 * S], [0, -0.038 * S], [-0.036 * S, -0.026 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const thumbEscutcheon = markNamedPart(makeMesh('deckbox_front_escutcheon', thumbEscutcheonGeo, matMetal));
  thumbEscutcheon.position.set(0, L.lidHingeY - 0.032 * S, L.boxD * 0.5 + 0.003 * S);
  animGroup.add(thumbEscutcheon);
  thumbEscutcheonGeo.dispose();

  const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.64, L.deckBayH * 0.68, 0.010 * S, 0.004 * S, 1, 2.6));
  const spinePlate = makeMesh('deckbox_rear_spine_plate', spinePlateGeo, matRubber);
  spinePlate.position.set(0, L.deckBayY0 + L.deckBayH * 0.50, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(spinePlate);
  spinePlateGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.020 * S, 0.007 * S, 1, 2.8));
  for (const [ki, kx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const knuckle = makeMesh(`deckbox_rear_hinge_${ki}`, knuckleGeo, matMetal);
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const packetCount = 6;
  const packetStep = (L.stackD - 0.010 * S) / packetCount;
  const sleeveSliceGeo = makeRoundedBox(L.cardW, L.cardH, packetStep * 0.52, 0.003 * S, 1, 2.3);
  const paperSliceGeo = makeRoundedBox(L.cardW - 0.006 * S, L.cardH - 0.006 * S, packetStep * 0.42, 0.002 * S, 1, 2.2);

  for (let i = 0; i < packetCount; i++) {
    const zBase = -L.stackD * 0.5 + 0.006 * S + (i + 0.5) * packetStep;
    const sleeveMesh = makeMesh(`card_sleeve_stack_${i + 1}`, sleeveSliceGeo, matSleeve);
    sleeveMesh.position.set(0, L.velvetTopY + L.cardH * 0.5, zBase - packetStep * 0.20);
    animGroup.add(sleeveMesh);

    const paperMesh = makeMesh(`card_paper_stack_${i + 1}`, paperSliceGeo, matCardEdge);
    paperMesh.position.set(0, L.velvetTopY + L.cardH * 0.5, zBase + packetStep * 0.22);
    animGroup.add(paperMesh);
  }
  sleeveSliceGeo.dispose();
  paperSliceGeo.dispose();

  const heroCardGeo = makeRoundedBox(L.cardW, L.cardH, 0.0045 * S, 0.002 * S, 1, 2.2);
  const heroCardMesh = markNamedPart(makeMesh('hero_foil_card', heroCardGeo, matSleeve));
  heroCardMesh.position.set(0, L.velvetTopY + L.cardH * 0.5, L.stackD * 0.5 + 0.002 * S);
  animGroup.add(heroCardMesh);
  heroCardGeo.dispose();

  const matCardArt = makeCanvasDecal('mat_hero_card_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2234';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B3A67';
    ctx2d.fillRect(24, 52, w - 48, h * 0.44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 74);
    ctx2d.lineTo(w * 0.72, 134);
    ctx2d.lineTo(w * 0.5, 192);
    ctx2d.lineTo(w * 0.28, 134);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F6F0E4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AETHER RELIC', w * 0.5, 38, w - 52);
    ctx2d.fillStyle = '#E8DFD1';
    ctx2d.fillRect(24, h * 0.62, w - 48, h * 0.28);
    ctx2d.fillStyle = '#242A38';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('LEGENDARY ARTIFACT', w * 0.5, h * 0.72, w - 64);
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('DRAW 2 · TAP +1 MANA', w * 0.5, h * 0.83, w - 64);
  }, { width: 256, height: 352, roughness: 0.26, metalness: 0.24, transparent: false });

  mountSurfaceDecal('hero_card_front_decal', heroCardMesh, matCardArt, [L.cardW * 0.92, L.cardH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const dividerH = L.cardH + 0.012 * S;
  const dividerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.cardW * 0.5, 0], [L.cardW * 0.5, 0],
      [L.cardW * 0.5, L.cardH * 0.94], [L.cardW * 0.12, L.cardH * 0.94],
      [L.cardW * 0.06, dividerH], [-L.cardW * 0.42, dividerH],
      [-L.cardW * 0.48, L.cardH * 0.94], [-L.cardW * 0.5, L.cardH * 0.94]
    ],
    0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const dividerMesh = markNamedPart(makeMesh('deck_tab_divider', dividerGeo, matMetal));
  dividerMesh.position.set(0, L.velvetTopY, -L.stackD * 0.5 - 0.004 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.58, 0, 0] });

  const lidGeo = makeRecessedPanel(L.boxW + 0.004 * S, L.lidH, L.boxD + 0.004 * S, L.lidWallT, L.lidH - L.lidWallT, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('deckbox_flip_lid', lidGeo, matLeather));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.009 * S, 0.011 * S, L.boxD + 0.009 * S, 0.004 * S, 1, 2.8));
  const lidRim = makeMesh('lid_trim_rim', lidRimGeo, matMetal);
  lidRim.position.set(0, 0.008 * S, L.boxD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const matLidCrest = makeCanvasDecal('mat_lid_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.46 });

  mountSurfaceDecal('lid_top_crest_decal', lidMesh, matLidCrest, [L.boxW * 0.74, L.boxD * 0.72], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const flapGeo = makeBeveledExtrude(
    [[-0.068 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0.056 * S, -0.044 * S], [0, -0.066 * S], [-0.056 * S, -0.044 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const flapMesh = markNamedPart(makeMesh('lid_magnetic_flap', flapGeo, matLeather));
  flapMesh.position.set(0, 0.004 * S, L.boxD + 0.011 * S);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.026 * S, -0.024 * S], [0, -0.038 * S], [-0.026 * S, -0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const bezelMesh = makeMesh('lid_clasp_bezel', bezelGeo, matMetal);
  bezelMesh.position.set(0, -0.010 * S, L.boxD + 0.019 * S);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, -0.010 * S, L.boxD + 0.027 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('clasp_mana_gem', gemGeo, matGem, false));
  gemMesh.scale.set(0.85, 1.15, 0.55);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  const magGeo = new THREE.CylinderGeometry(L.rMag, L.rMag, 0.006 * S, 10);
  for (const sx of [-1, 1]) {
    const mag = makeMesh(`lid_magnet_stud_${sx > 0 ? 'l' : 'r'}`, magGeo, matMetal);
    mag.rotation.x = Math.PI * 0.5;
    mag.position.set(sx * 0.044 * S, -0.024 * S, L.boxD + 0.003 * S);
    lidOffset.add(mag);
  }
  magGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.deckBayY0 + L.deckBayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.velvetTopY + L.cardH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([deckBayMesh, plinthMesh], {
    name: 'col_deckbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider(lidMesh, {
    name: 'col_deckbox_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'pickup'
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