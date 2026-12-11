// Asset: card_storage_box | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Two-lane collector's trading card storage box with hollow hinged lid, brass clasp gem, index dividers, and card decks.

export const meta = {
  id: 'card_storage_box',
  name: 'Card Storage Box',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['card', 'deck', 'storage', 'box', 'collectible', 'tabletop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior anchor inside the storage box cavity',
    slot_1: 'Left card lane interior slot for deck boxes or small pickups',
    slot_2: 'Right card lane interior slot for deck boxes or small pickups',
    top_stack: 'Top center of lid for stacking dice trays, counters, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'collector_leather',
      options: ['collector_leather', 'walnut_archive', 'midnight_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasCardsAndDividers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Collector Leather Case',
      values: { colorway: 'collector_leather', accentColor: '', boxWidth: 0.54, hasCardsAndDividers: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Archive',
      values: { colorway: 'walnut_archive', accentColor: '', boxWidth: 0.42, hasCardsAndDividers: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Midnight Vault',
      values: { colorway: 'midnight_vault', accentColor: '', boxWidth: 0.68, hasCardsAndDividers: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Foil Vault',
      values: { colorway: 'midnight_vault', accentColor: '#00E5FF', boxWidth: 0.58, hasCardsAndDividers: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Walnut Empty Case',
      values: { colorway: 'walnut_archive', accentColor: '#FF9E2C', boxWidth: 0.62, hasCardsAndDividers: false, openAmount: 0.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tabletop_dice_tray',
    'collectible_deck_box',
    'card_sleeve_dispenser',
    'wooden_token_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['collector_leather', 'walnut_archive', 'midnight_vault'], 'collector_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.68, 0.54);
  const hasCardsAndDividers = options.hasCardsAndDividers !== undefined ? Boolean(options.hasCardsAndDividers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCardsAndDividers, openAmount, nightMode, scale: scaleVal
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
    collector_leather: {
      body: '#4E342E',
      felt: '#7A1F2B',
      trim: '#D4A24C',
      darkMetal: '#343A44',
      cardPaper: '#F6EFE2',
      sleeveA: '#2F6FD6',
      sleeveB: '#3B8C5A',
      gem: '#FF9E2C'
    },
    walnut_archive: {
      body: '#7A4E2D',
      felt: '#275942',
      trim: '#CFA052',
      darkMetal: '#3E3630',
      cardPaper: '#FBF5E8',
      sleeveA: '#C93B4B',
      sleeveB: '#D4A24C',
      gem: '#3FB950'
    },
    midnight_vault: {
      body: '#2C3340',
      felt: '#3E2759',
      trim: '#B8C4D0',
      darkMetal: '#1F242D',
      cardPaper: '#EEF3F8',
      sleeveA: '#6E45D6',
      sleeveB: '#00A8C6',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.collector_leather;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.21 * S;
  const baseD = 0.36 * S;
  const wallT = 0.026 * S;
  const cavityDepth = baseH * 0.80;
  const footH = 0.020 * S;
  const lidH = 0.078 * S;
  const lidW = baseW + 0.008 * S;
  const lidD = baseD + 0.008 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const dividerWallT = 0.014 * S;
  const laneW = (innerW - dividerWallT) * 0.5;
  const laneCenterX = (dividerWallT + laneW) * 0.5;
  const cardW = Math.max(0.06 * S, laneW - 0.022 * S);
  const cardH = cavityDepth + 0.012 * S;
  const dividerH = cavityDepth + 0.024 * S;
  const rRivet = 0.0075 * S;
  const rBail = 0.007 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityDepth, footH,
    lidH, lidW, lidD, lidHingeY, lidHingeZ,
    cavityFloorY, innerW, innerD, dividerWallT, laneW, laneCenterX,
    cardW, cardH, dividerH, rRivet, rBail,
    smoothness: roleProfile.smoothness || 2.35
  });

  const bodyMicro = colorway === 'walnut_archive' ? 'wood' : 'leather';
  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: bodyMicro, weathering: 'subtle'
  });
  const matFelt = makeMat('mat_box_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_box_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_box_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCardPaper = makeMat('mat_card_paper', 'wood_natural', {
    color: pal.cardPaper, roughness: 0.76, metalness: 0.01
  });
  const matSleeveA = makeMat('mat_card_sleeve_a', 'cloth_accent', {
    color: pal.sleeveA, roughness: 0.42, metalness: 0.06
  });
  const matSleeveB = makeMat('mat_card_sleeve_b', 'secondary_trim', {
    color: pal.sleeveB, roughness: 0.44, metalness: 0.08
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.collector_leather;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_felt) matByName.mat_box_felt.color.set(p.felt);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_dark_metal) matByName.mat_box_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_card_paper) matByName.mat_card_paper.color.set(p.cardPaper);
    if (matByName.mat_card_sleeve_a) matByName.mat_card_sleeve_a.color.set(p.sleeveA);
    if (matByName.mat_card_sleeve_b) matByName.mat_card_sleeve_b.color.set(p.sleeveB);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Base Cavity & Interior Felt Partition
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('card_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const feltFloorGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.010 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.2);
  const feltFloor = markNamedPart(makeMesh('card_box_felt_floor', feltFloorGeo, matFelt));
  feltFloor.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(feltFloor);
  feltFloorGeo.dispose();

  const centerWallGeo = makeRoundedBox(L.dividerWallT, L.cavityDepth - 0.014 * S, L.innerD + 0.008 * S, 0.004 * S, 1, 2.4);
  const centerWall = markNamedPart(makeMesh('card_box_lane_divider', centerWallGeo, matFelt));
  centerWall.position.set(0, L.cavityFloorY + (L.cavityDepth - 0.014 * S) * 0.5, 0);
  animGroup.add(centerWall);
  centerWallGeo.dispose();

  // 2. Corner Feet, Bumper Guards, Rivets & Side Carry Handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.006 * S, 0.064 * S, 0.009 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH + 0.008 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const fbTag = sz > 0 ? 'f' : 'b';

      const foot = makeMesh(`box_foot_${sideTag}_${fbTag}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.038 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${sideTag}_${fbTag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`box_rivet_${sideTag}_${fbTag}_${ryIdx + 1}`, rivetGeo, matTrim);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.006 * S),
          L.footH + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.009 * S)
        );
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.118 * S, 0.005 * S, 1, 2.4));
    const handlePlate = makeMesh(`box_handle_plate_${sideTag}`, plateGeo, matDarkMetal);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const bailGeo = makeTaperedTube([
      [sx * -0.008 * S, 0, -0.038 * S],
      [sx * 0.022 * S, -0.010 * S, -0.036 * S],
      [sx * 0.026 * S, -0.014 * S, 0],
      [sx * 0.022 * S, -0.010 * S, 0.036 * S],
      [sx * -0.008 * S, 0, 0.038 * S]
    ], L.rBail, 14, 8, { profile: 'round' });
    const handleBail = markNamedPart(makeMesh(`box_handle_bail_${sideTag}`, bailGeo, matTrim));
    handleBail.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(handleBail);
    bailGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Index Label Frame & Clasp Catch (+Z Hero Facade)
  const labelFrameW = Math.min(L.baseW * 0.42, 0.21 * S);
  const labelFrameH = 0.072 * S;
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(labelFrameW, labelFrameH, 0.018 * S, 0.011 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }));
  const labelFrame = markNamedPart(makeMesh('box_label_frame', labelFrameGeo, matTrim));
  labelFrame.position.set(0, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(labelFrame);
  labelFrameGeo.dispose();

  const labelCardGeo = makeRoundedBox(labelFrameW - 0.024 * S, labelFrameH - 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const labelCard = makeMesh('box_label_card', labelCardGeo, matCardPaper);
  labelCard.position.set(0, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(labelCard);
  labelCardGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F0DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C7A3C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DECK ARCHIVE', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#7A542E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SERIES 01 · RARE', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04, transparent: false });
  mountSurfaceDecal('box_front_label', labelCard, matLabelDecal, [labelFrameW - 0.028 * S, labelFrameH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.028 * S], [0.042 * S, 0.028 * S], [0.034 * S, -0.028 * S], [0, -0.042 * S], [-0.034 * S, -0.028 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspCatch = markNamedPart(makeMesh('box_clasp_catch', catchGeo, matTrim));
  claspCatch.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(claspCatch);
  catchGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const claspGem = markNamedPart(makeMesh('box_clasp_gem', gemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.018 * S);
  claspGem.scale.set(1.0, 1.15, 0.68);
  animGroup.add(claspGem);
  gemGeo.dispose();

  // 4. Rear Brass Hinges & Serial Plaque (-Z Back-3/4 Polish)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.058 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.28;
    const hTag = sx > 0 ? 'l' : 'r';

    const hLeaf = makeMesh(`box_hinge_base_${hTag}`, hingeBaseGeo, matTrim);
    hLeaf.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hLeaf);

    const knuckle = makeMesh(`box_hinge_knuckle_${hTag}`, knuckleGeo, matDarkMetal);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeBaseGeo.dispose();
  knuckleGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const rearPlaque = makeMesh('box_rear_plaque', rearPlaqueGeo, matDarkMetal);
  rearPlaque.position.set(0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8D29B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVAL GRADE · NO. 042', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35, transparent: false });
  mountSurfaceDecal('box_rear_serial', rearPlaque, matRearDecal, [0.126 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Interior Collectible Card Decks & Tabbed Index Dividers
  if (hasCardsAndDividers) {
    const stackDepth = (L.innerD - 0.072 * S) / 3;
    const stackGeo = makeRoundedBox(L.cardW, L.cardH, stackDepth, 0.005 * S, 1, 2.4);
    const sleeveCapGeo = makeRoundedBox(L.cardW + 0.004 * S, L.cardH + 0.002 * S, 0.008 * S, 0.003 * S, 1, 2.2);

    const divHalfW = (L.laneW - 0.016 * S) * 0.5;
    const divTabW = divHalfW * 0.72;
    const divPts = [
      [-divHalfW, 0],
      [divHalfW, 0],
      [divHalfW, L.cardH + 0.004 * S],
      [divTabW, L.cardH + 0.004 * S],
      [divTabW - 0.008 * S, L.dividerH],
      [-divHalfW + 0.010 * S, L.dividerH],
      [-divHalfW, L.cardH + 0.004 * S]
    ];
    const dividerGeo = makeBeveledExtrude(divPts, 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });

    const zStart = -L.innerD * 0.5 + 0.018 * S + stackDepth * 0.5;
    const zStep = stackDepth + 0.018 * S;

    for (const sx of [-1, 1]) {
      const laneTag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.laneCenterX;
      const sleeveMat = sx > 0 ? matSleeveA : matSleeveB;
      const divMat = sx > 0 ? matSleeveB : matSleeveA;

      for (let i = 0; i < 3; i++) {
        const cz = zStart + i * zStep;
        const deck = makeMesh(`card_stack_${laneTag}_${i + 1}`, stackGeo, matCardPaper);
        deck.position.set(lx, L.cavityFloorY + 0.006 * S + L.cardH * 0.5, cz);
        if (i === 2) deck.rotation.x = 0.035;
        animGroup.add(deck);

        const cap = makeMesh(`card_sleeve_face_${laneTag}_${i + 1}`, sleeveCapGeo, sleeveMat);
        cap.position.set(lx, L.cavityFloorY + 0.006 * S + L.cardH * 0.5, cz + stackDepth * 0.5 + 0.001 * S);
        if (i === 2) cap.rotation.x = 0.035;
        animGroup.add(cap);
      }

      for (let d = 0; d < 2; d++) {
        const dz = zStart + d * zStep + stackDepth * 0.5 + 0.009 * S;
        const divider = markNamedPart(makeMesh(`card_divider_${laneTag}_${d + 1}`, dividerGeo, divMat));
        divider.position.set(lx, L.cavityFloorY + 0.006 * S, dz);
        if (d === 1) divider.rotation.y = Math.PI;
        animGroup.add(divider);
      }
    }
    stackGeo.dispose();
    sleeveCapGeo.dispose();
    dividerGeo.dispose();
  }

  // 6. Zeroed Hinged Hollow Lid Assembly (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallT * 0.88, L.lidH * 0.72, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('card_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.048 * S, 0.012 * S, L.lidD - 0.048 * S, 0.005 * S, 1, 2.4));
  const lidCrown = makeMesh('box_lid_crown', lidCrownGeo, matBody);
  lidCrown.position.set(0, L.lidH + 0.003 * S, L.baseD * 0.5);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.lidH + 0.014 * S, L.lidD + 0.010 * S, 0.006 * S, 1, 2.6));
  const lidHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`box_lid_strap_${hTag}`, strapGeo, matTrim);
    strap.position.set(sx * L.baseW * 0.28, L.lidH * 0.5 + 0.002 * S, L.baseD * 0.5);
    lidOffset.add(strap);

    const lidHingeLeaf = makeMesh(`box_lid_hinge_${hTag}`, lidHingeLeafGeo, matTrim);
    lidHingeLeaf.position.set(sx * L.baseW * 0.28, 0.020 * S, -0.005 * S);
    lidOffset.add(lidHingeLeaf);
  }
  strapGeo.dispose();
  lidHingeLeafGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const lidHasp = markNamedPart(makeMesh('box_lid_hasp', haspGeo, matTrim));
  lidHasp.position.set(0, 0.008 * S, L.baseD + 0.009 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const matLidCrest = makeCanvasDecal('mat_lid_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 40);
    ctx2d.lineTo(w - 40, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 40);
    ctx2d.lineTo(40, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TCG VAULT', w * 0.5, h * 0.5, w - 96);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45 });
  const crestSize = Math.min(L.lidW * 0.34, L.lidD * 0.52);
  mountSurfaceDecal('box_lid_crest', lidCrown, matLidCrest, [crestSize, crestSize], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.laneCenterX, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.laneCenterX, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_card_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_card_box_lid',
    type: 'box',
    parentNode: lidOffset,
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