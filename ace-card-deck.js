// Asset: ace_card_deck | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi collector Ace Card Deck in a recessed velvet tabletop tray with gilded tuck box,
// articulated top flap, optional fanned four-Ace hero quartet, stacked casino chips, and glowing dealer emblem.

export const meta = {
  id: 'ace_card_deck',
  name: 'Ace Card Deck',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_prop', 'customizable_colorway'],
  sceneTags: ['cards', 'deck', 'ace', 'spades', 'boardgame', 'casino', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab/pickup anchor for tabletop hand interaction or inventory magnet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'midnight_gold', 'emerald_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.08,
      max: 0.16,
      step: 0.02
    },
    hasFannedAces: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Ace Deck',
      values: { colorway: 'royal_crimson', accentColor: '', deckThickness: 0.11, hasFannedAces: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Pocket Deck',
      values: { colorway: 'midnight_gold', accentColor: '', deckThickness: 0.08, hasFannedAces: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'High-Roller Double Deck',
      values: { colorway: 'emerald_velvet', accentColor: '', deckThickness: 0.16, hasFannedAces: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Luminous Arcane Deck',
      values: { colorway: 'midnight_gold', accentColor: '#00E5FF', deckThickness: 0.12, hasFannedAces: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Closed Collector Box',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', deckThickness: 0.14, hasFannedAces: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dice_set',
    'velvet_poker_chips',
    'tabletop_chess_king',
    'dealer_button_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'midnight_gold', 'emerald_velvet'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckThickness = clamp(options.deckThickness, 0.08, 0.16, 0.11);
  const hasFannedAces = options.hasFannedAces !== undefined ? Boolean(options.hasFannedAces) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, deckThickness, hasFannedAces, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    royal_crimson:  { box: '#9E1F32', velvet: '#2E5B42', wood: '#5A3A22', brass: '#D9A84E', chip: '#C93B4B', glow: '#FF9E2C', backInk: '#8C1A2B' },
    midnight_gold:  { box: '#1F2A44', velvet: '#1C2233', wood: '#3A312C', brass: '#E6B84C', chip: '#2F6FD6', glow: '#00E5FF', backInk: '#1B2848' },
    emerald_velvet: { box: '#1E5B45', velvet: '#1A3E32', wood: '#6E4726', brass: '#D4A24C', chip: '#2E7D4F', glow: '#FF3B6B', backInk: '#174A38' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = 0.44 * S;
  const trayD = 0.34 * S;
  const trayH = 0.036 * S;
  const trayFootH = 0.014 * S;
  const trayBorder = 0.024 * S;
  const trayRecess = 0.020 * S;
  const trayFloorY = trayFootH + trayH - trayRecess;

  const boxW = 0.172 * S;
  const boxH = 0.242 * S;
  const boxD = deckThickness * S + 0.024 * S;
  const boxWall = 0.013 * S;
  const boxX = -0.072 * S;
  const boxZ = -0.012 * S;
  const boxBaseY = trayFloorY - 0.003 * S;
  const lidHingeY = boxBaseY + boxH;
  const lidHingeZ = boxZ - boxD * 0.5;

  const cardW = 0.136 * S;
  const cardH = 0.194 * S;
  const cardT = 0.0045 * S;
  const rChip = 0.044 * S;
  const chipH = 0.012 * S;
  const chipX = 0.105 * S;
  const chipZ = -0.044 * S;
  const rMed = 0.038 * S;
  const medH = 0.016 * S;
  const medX = 0.110 * S;
  const medZ = 0.066 * S;
  const rGem = 0.015 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, trayFootH, trayBorder, trayRecess, trayFloorY,
    boxW, boxH, boxD, boxWall, boxX, boxZ, boxBaseY, lidHingeY, lidHingeZ,
    cardW, cardH, cardT, rChip, chipH, chipX, chipZ, rMed, medH, medX, medZ, rGem
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBox = makeMat('mat_tuck_box', 'primary_surface', {
    color: pal.box, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
  });
  const matCardStock = makeMat('mat_card_stock', 'secondary_trim', {
    color: '#FAF3E3', roughness: 0.64, metalness: 0.02
  });
  const matBrass = makeMat('mat_gold_foil', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChip = makeMat('mat_poker_chip', 'primary_surface', {
    color: pal.chip, roughness: 0.34, metalness: 0.08
  });
  const matObsidian = makeMat('mat_spade_ink', 'secondary_trim', {
    color: '#222630', roughness: 0.48, metalness: 0.12
  });
  const matGlow = makeMat('mat_ace_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_tuck_box) matByName.mat_tuck_box.color.set(p.box);
    if (matByName.mat_gold_foil) matByName.mat_gold_foil.color.set(p.brass);
    if (matByName.mat_poker_chip) matByName.mat_poker_chip.color.set(p.chip);
    if (matByName.mat_ace_glow) {
      matByName.mat_ace_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ace_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_ace_glow, gHex, 1.35);
    }
  });

  // 1. Recessed Tabletop Display Tray + Velvet Liner + Brass Corner Hardware
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('deck_display_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(
    L.trayW - L.trayBorder * 2 - 0.008 * S,
    0.006 * S,
    L.trayD - L.trayBorder * 2 - 0.008 * S,
    0.003 * S, 1, 2.4
  );
  const linerMesh = markNamedPart(makeMesh('tray_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.trayFloorY - 0.001 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayFootH + 0.004 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.032 * S), L.trayFootH * 0.5, sz * (L.trayD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const cap = makeMesh(`tray_corner_cap_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`tray_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // 2. Hero Gilded Tuck Box (Hollow Top Cavity + Brass Trim + Front & Back Decals)
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.boxWall, 0.056 * S, 0.007 * S, { upAxis: '+y' });
  const boxMesh = markNamedPart(makeMesh('tuck_box_body', boxGeo, matBox));
  boxMesh.position.set(L.boxX, L.boxBaseY + L.boxH * 0.5, L.boxZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.010 * S, 0.016 * S, L.boxD + 0.010 * S, 0.005 * S, 1, 2.8));
  const plinthTrim = makeMesh('tuck_box_base_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(L.boxX, L.boxBaseY + 0.008 * S, L.boxZ);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const collarTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, 0.012 * S, L.boxD + 0.008 * S, 0.004 * S, 1, 2.8));
  const collarTrim = makeMesh('tuck_box_rim_trim', collarTrimGeo, matBrass);
  collarTrim.position.set(L.boxX, L.boxBaseY + L.boxH - 0.012 * S, L.boxZ);
  animGroup.add(collarTrim);
  collarTrimGeo.dispose();

  const boxClaspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.016 * S], [0.018 * S, 0.016 * S], [0.014 * S, -0.012 * S], [0, -0.022 * S], [-0.014 * S, -0.012 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const boxClasp = markNamedPart(makeMesh('tuck_box_front_clasp', boxClaspGeo, matBrass));
  boxClasp.position.set(L.boxX, L.boxBaseY + L.boxH - 0.016 * S, L.boxZ + L.boxD * 0.5 + 0.004 * S);
  animGroup.add(boxClasp);
  boxClaspGeo.dispose();

  const drawSpadePip = (ctx2d, cx, cy, sz, fillStyle) => {
    ctx2d.save();
    ctx2d.fillStyle = fillStyle;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - sz * 0.95);
    ctx2d.bezierCurveTo(cx + sz * 0.85, cy - sz * 0.15, cx + sz * 0.92, cy + sz * 0.55, cx + sz * 0.34, cy + sz * 0.52);
    ctx2d.bezierCurveTo(cx + sz * 0.12, cy + sz * 0.50, cx + sz * 0.06, cy + sz * 0.32, cx, cy + sz * 0.20);
    ctx2d.bezierCurveTo(cx - sz * 0.06, cy + sz * 0.32, cx - sz * 0.12, cy + sz * 0.50, cx - sz * 0.34, cy + sz * 0.52);
    ctx2d.bezierCurveTo(cx - sz * 0.92, cy + sz * 0.55, cx - sz * 0.85, cy - sz * 0.15, cx, cy - sz * 0.95);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + sz * 0.18);
    ctx2d.lineTo(cx + sz * 0.28, cy + sz * 0.88);
    ctx2d.lineTo(cx - sz * 0.28, cy + sz * 0.88);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.restore();
  };

  const matBoxFrontDecal = makeCanvasDecal('mat_tuck_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.box;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.27, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    drawSpadePip(ctx2d, w * 0.5, h * 0.46, w * 0.16, '#1D222B');
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL ACE', w * 0.5, h * 0.15, w - 72);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('NO. 52 DECK', w * 0.5, h * 0.88, w - 72);
  }, { width: 256, height: 384, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('tuck_box_front_crest', boxMesh, matBoxFrontDecal, [L.boxW * 0.82, L.boxH * 0.76], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBoxBackDecal = makeCanvasDecal('mat_tuck_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.backInk;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    for (let y = 44; y < h - 44; y += 36) {
      for (let x = 44; x < w - 44; x += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, y - 12);
        ctx2d.lineTo(x + 12, y);
        ctx2d.lineTo(x, y + 12);
        ctx2d.lineTo(x - 12, y);
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 30, 0, Math.PI * 2);
    ctx2d.fill();
    drawSpadePip(ctx2d, w * 0.5, h * 0.5, 18, pal.backInk);
  }, { width: 256, height: 384, roughness: 0.40, metalness: 0.24 });

  mountSurfaceDecal('tuck_box_back_pattern', boxMesh, matBoxBackDecal, [L.boxW * 0.82, L.boxH * 0.78], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Articulated Tuck Flap Lid (Zeroed Rest Pose via makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.boxX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-120, 0] },
    defaultOpenRatio: hasFannedAces ? 0.92 : 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [hasFannedAces ? -1.92 : 0, 0, 0] });

  const lidTopGeo = makeRoundedBox(L.boxW - 0.004 * S, 0.012 * S, L.boxD, 0.004 * S, 1, 2.6);
  const lidTopMesh = markNamedPart(makeMesh('tuck_box_lid', lidTopGeo, matBox));
  lidTopMesh.position.set(0, 0.006 * S, L.boxD * 0.5);
  lidOffset.add(lidTopMesh);
  lidTopGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.64, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const lidLip = makeMesh('tuck_box_lid_tongue', lidLipGeo, matBrass);
  lidLip.position.set(0, -0.008 * S, L.boxD - 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // 4. Gilded Stacked 52-Card Block inside the Tuck Box Cavity
  const stackW = L.boxW - L.boxWall * 2 - 0.008 * S;
  const stackD = L.boxD - L.boxWall * 2 - 0.008 * S;
  const stackH = hasFannedAces ? 0.068 * S : 0.048 * S;
  const stackGeo = makeRoundedBox(stackW, stackH, stackD, 0.004 * S, 1, 2.5);
  const stackMesh = markNamedPart(makeMesh('card_deck_stack_core', stackGeo, matCardStock));
  stackMesh.position.set(L.boxX, L.boxBaseY + L.boxH - 0.050 * S + stackH * 0.5, L.boxZ);
  animGroup.add(stackMesh);
  stackGeo.dispose();

  const giltBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(stackW + 0.003 * S, 0.008 * S, stackD + 0.003 * S, 0.002 * S, 1, 2.4));
  const giltBand = makeMesh('card_deck_gilt_edge', giltBandGeo, matBrass);
  giltBand.position.set(L.boxX, L.boxBaseY + L.boxH - 0.002 * S, L.boxZ);
  animGroup.add(giltBand);
  giltBandGeo.dispose();

  // 5. Fanned Quartet of Hero Ace Cards (Structure Knob: hasFannedAces)
  if (hasFannedAces) {
    const drawSuit = (ctx2d, suit, cx, cy, sz, color) => {
      ctx2d.save();
      ctx2d.fillStyle = color;
      if (suit === 'spade') {
        drawSpadePip(ctx2d, cx, cy, sz, color);
      } else if (suit === 'heart') {
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + sz * 0.85);
        ctx2d.bezierCurveTo(cx + sz * 0.95, cy + sz * 0.15, cx + sz * 0.90, cy - sz * 0.72, cx + sz * 0.42, cy - sz * 0.72);
        ctx2d.bezierCurveTo(cx + sz * 0.14, cy - sz * 0.72, cx, cy - sz * 0.42, cx, cy - sz * 0.28);
        ctx2d.bezierCurveTo(cx, cy - sz * 0.42, cx - sz * 0.14, cy - sz * 0.72, cx - sz * 0.42, cy - sz * 0.72);
        ctx2d.bezierCurveTo(cx - sz * 0.90, cy - sz * 0.72, cx - sz * 0.95, cy + sz * 0.15, cx, cy + sz * 0.85);
        ctx2d.closePath();
        ctx2d.fill();
      } else if (suit === 'diamond') {
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - sz * 0.92);
        ctx2d.lineTo(cx + sz * 0.68, cy);
        ctx2d.lineTo(cx, cy + sz * 0.92);
        ctx2d.lineTo(cx - sz * 0.68, cy);
        ctx2d.closePath();
        ctx2d.fill();
      } else {
        const r = sz * 0.38;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - sz * 0.34, r, 0, Math.PI * 2);
        ctx2d.arc(cx - sz * 0.36, cy + sz * 0.12, r, 0, Math.PI * 2);
        ctx2d.arc(cx + sz * 0.36, cy + sz * 0.12, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + sz * 0.10);
        ctx2d.lineTo(cx + sz * 0.24, cy + sz * 0.88);
        ctx2d.lineTo(cx - sz * 0.24, cy + sz * 0.88);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.restore();
    };

    const cardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.backInk;
      ctx2d.fillRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(22, 22, w - 44, h - 44);
      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.24);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.76);
      ctx2d.lineTo(w * 0.28, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 192, height: 256, roughness: 0.44, metalness: 0.18 });

    const aceSpecs = [
      { id: 'clubs',   suit: 'club',    ink: '#1E242E', roll: 0.36,  dx: -0.044, dz: -0.015, dy: 0.002 },
      { id: 'diamond', suit: 'diamond', ink: '#C92A3B', roll: 0.13,  dx: -0.016, dz: -0.005, dy: 0.012 },
      { id: 'heart',   suit: 'heart',   ink: '#C92A3B', roll: -0.10, dx: 0.014,  dz: 0.005,  dy: 0.016 },
      { id: 'spade',   suit: 'spade',   ink: '#181C24', roll: -0.32, dx: 0.044,  dz: 0.015,  dy: 0.022 }
    ];

    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardT, 0.003 * S, 1, 2.4);
    for (const spec of aceSpecs) {
      const cardGrp = makeGroup(`ace_card_${spec.id}_grp`);
      const cardMesh = markNamedPart(makeMesh(`ace_card_${spec.id}`, cardGeo, matCardStock));
      cardMesh.position.set(0, L.cardH * 0.5, 0);
      cardGrp.add(cardMesh);

      const isHeroSpade = spec.suit === 'spade';
      const faceDecal = makeCanvasDecal(`mat_ace_${spec.id}_face`, (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFDF7';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = isHeroSpade ? pal.brass : '#DFD3BE';
        ctx2d.lineWidth = isHeroSpade ? 8 : 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = spec.ink;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('A', 36, 52, 48);
        drawSuit(ctx2d, spec.suit, 36, 78, 15, spec.ink);
        drawSuit(ctx2d, spec.suit, w * 0.5, h * 0.5, isHeroSpade ? 54 : 42, spec.ink);
        if (isHeroSpade) {
          ctx2d.strokeStyle = pal.brass;
          ctx2d.lineWidth = 4;
          ctx2d.beginPath();
          ctx2d.arc(w * 0.5, h * 0.48, 66, 0, Math.PI * 2);
          ctx2d.stroke();
        }
        ctx2d.save();
        ctx2d.translate(w - 36, h - 52);
        ctx2d.rotate(Math.PI);
        ctx2d.fillStyle = spec.ink;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.fillText('A', 0, 0, 48);
        ctx2d.restore();
      }, {
        width: 192, height: 256, roughness: 0.34, metalness: isHeroSpade ? 0.20 : 0.06,
        ...(isHeroSpade ? {
          dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
          nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
          nightUseAccent: true
        } : {})
      });

      mountSurfaceDecal(`ace_card_${spec.id}_front`, cardMesh, faceDecal, [L.cardW * 0.90, L.cardH * 0.92], {
        face: '+z',
        surfaceOffset: 0.0028 * S,
        parent: cardGrp
      });
      mountSurfaceDecal(`ace_card_${spec.id}_back`, cardMesh, cardBackDecal, [L.cardW * 0.90, L.cardH * 0.92], {
        face: '-z',
        surfaceOffset: 0.0028 * S,
        parent: cardGrp
      });

      cardGrp.position.set(L.boxX + spec.dx * S, L.boxBaseY + L.boxH - 0.046 * S + spec.dy * S, L.boxZ + spec.dz * S);
      cardGrp.rotation.set(0.06, 0, spec.roll);
      animGroup.add(cardGrp);
    }
    cardGeo.dispose();
  }

  // 6. Companion Casino Poker Chip Stack (Right-Rear Cavity Zone, Non-Overlapping)
  const chipGeo = makeLatheProfile([
    [0, 0], [L.rChip * 0.94, 0], [L.rChip, L.chipH * 0.25], [L.rChip, L.chipH * 0.75],
    [L.rChip * 0.94, L.chipH], [0, L.chipH]
  ], 18);
  const chipStripeGeo = makeRoundedBox(0.012 * S, L.chipH * 0.72, 0.007 * S, 0.002 * S, 1, 2.2);
  let topChipMesh = null;
  const chipOffsets = [
    [0, 0, 0],
    [0.004 * S, L.chipH - 0.0008 * S, -0.003 * S],
    [-0.003 * S, (L.chipH - 0.0008 * S) * 2, 0.004 * S]
  ];
  for (let i = 0; i < chipOffsets.length; i++) {
    const [ox, oy, oz] = chipOffsets[i];
    const chipMat = i === 1 ? matObsidian : matChip;
    const chip = markNamedPart(makeMesh(`poker_chip_${i + 1}`, chipGeo, chipMat));
    chip.position.set(L.chipX + ox, L.trayFloorY - 0.002 * S + oy, L.chipZ + oz);
    animGroup.add(chip);
    if (i === chipOffsets.length - 1) topChipMesh = chip;

    for (let s = 0; s < 4; s++) {
      const ang = (s * Math.PI) * 0.5 + i * 0.35;
      const stripe = makeMesh(`poker_chip_${i + 1}_inlay_${s + 1}`, chipStripeGeo, matBrass);
      stripe.position.set(
        chip.position.x + Math.cos(ang) * (L.rChip - 0.002 * S),
        chip.position.y + L.chipH * 0.5,
        chip.position.z + Math.sin(ang) * (L.rChip - 0.002 * S)
      );
      stripe.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(stripe);
    }
  }
  chipGeo.dispose();
  chipStripeGeo.dispose();

  if (topChipMesh) {
    const matChipTopDecal = makeCanvasDecal('mat_chip_top_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1D222B';
      ctx2d.font = 'bold 46px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('100', w * 0.5, h * 0.58, w * 0.62);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.14 });

    mountSurfaceDecal('poker_chip_top_emblem', topChipMesh, matChipTopDecal, [L.rChip * 1.56, L.rChip * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 7. Gilded Dealer Medallion + Glowing Ace Core (Right-Front Cavity Zone)
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMed, 0], [L.rMed * 0.96, L.medH * 0.72], [L.rMed * 0.74, L.medH], [0, L.medH]
  ], 16));
  const medMesh = markNamedPart(makeMesh('dealer_brass_medallion', medGeo, matBrass));
  medMesh.position.set(L.medX, L.trayFloorY - 0.002 * S, L.medZ);
  animGroup.add(medMesh);
  medGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.medX, L.trayFloorY + L.medH + 0.004 * S, L.medZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('dealer_ace_gem', gemGeo, matGlow, false));
  gemMesh.scale.set(1.0, 0.58, 1.0);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.trayFootH + L.trayH + L.boxH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_ace_deck_main',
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