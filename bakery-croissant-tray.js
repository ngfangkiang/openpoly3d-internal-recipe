// Asset: bakery_croissant_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Artisanal Patisserie Croissant Tray with Laminated Pastries, Parchment Liner, Tongs & Menu Card
export const meta = {
  id: 'bakery_croissant_tray',
  name: 'Bakery Croissant Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_display', 'customizable_colorway'],
  sceneTags: ['bakery', 'croissant', 'pastry', 'tray', 'food', 'cafe', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the croissant tray',
    top_stack: 'Upper display anchor for steam VFX or small tabletop garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_butter',
      options: ['parisian_butter', 'chocolate_almond', 'matcha_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.62,
      step: 0.05
    },
    croissantCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTongsAndCard: {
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
      label: 'Parisian Butter Tray',
      values: { colorway: 'parisian_butter', accentColor: '', trayWidth: 0.52, croissantCount: 4, hasTongsAndCard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Morning Pair',
      values: { colorway: 'parisian_butter', accentColor: '', trayWidth: 0.42, croissantCount: 2, hasTongsAndCard: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Patisserie Platter',
      values: { colorway: 'chocolate_almond', accentColor: '', trayWidth: 0.62, croissantCount: 6, hasTongsAndCard: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Evening Matcha Showcase',
      values: { colorway: 'matcha_patisserie', accentColor: '#FF9E2C', trayWidth: 0.52, croissantCount: 4, hasTongsAndCard: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Baker Counter Five-Pack',
      values: { colorway: 'chocolate_almond', accentColor: '#FF3B6B', trayWidth: 0.56, croissantCount: 5, hasTongsAndCard: false, nightMode: false, scale: 0.96 }
    }
  },
  relatedAssets: [
    'artisan_baguette_basket',
    'cafe_espresso_cup_saucer',
    'glazed_donut_box',
    'strawberry_shortcake_slice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_butter', 'chocolate_almond', 'matcha_patisserie'], 'parisian_butter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.42, 0.62, 0.52);
  const croissantCount = clampInt(options.croissantCount, 2, 6, 4);
  const hasTongsAndCard = options.hasTongsAndCard !== undefined ? Boolean(options.hasTongsAndCard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, croissantCount, hasTongsAndCard, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    parisian_butter: {
      wood: '#9C6B3F', hardware: '#D4A24C', paper: '#FFF6E5',
      crust: '#D98C36', glaze: '#E8A848', topping: '#F6E7C8',
      jam: '#C93B4B', ceramic: '#FFF6E5', cardBg: '#2E333B', glow: '#FF9E2C',
      cardTitle: 'CROISSANT', cardSub: 'PURE BUTTER', cardPrice: '$3.50'
    },
    chocolate_almond: {
      wood: '#6E4726', hardware: '#C89B4B', paper: '#F7ECD8',
      crust: '#C97B2E', glaze: '#4A2B1D', topping: '#E6CFA8',
      jam: '#6E3524', ceramic: '#F4EAE0', cardBg: '#2B2320', glow: '#FF9E2C',
      cardTitle: 'CHOC CROISSANT', cardSub: 'ROASTED ALMOND', cardPrice: '$4.25'
    },
    matcha_patisserie: {
      wood: '#B08556', hardware: '#D4A24C', paper: '#FAF5E8',
      crust: '#D48E3D', glaze: '#5D8F47', topping: '#EEF5FB',
      jam: '#D96B78', ceramic: '#F2F5EC', cardBg: '#26362B', glow: '#FF9E2C',
      cardTitle: 'MATCHA ROLL', cardSub: 'KYOTO GLAZE', cardPrice: '$4.50'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_butter;
  const glowHex = resolveHex(accentColor, pal.glow);
  const jamHex = resolveHex(accentColor, pal.jam);

  const trayW = trayWidth * S;
  const trayD = 0.36 * S;
  const trayH = 0.044 * S;
  const rimW = 0.022 * S;
  const recessD = 0.026 * S;
  const footH = 0.014 * S;
  const trayBaseY = footH;
  const cavityFloorY = trayBaseY + trayH - recessD;
  const innerW = trayW - rimW * 2;
  const innerD = trayD - rimW * 2;
  const linerW = innerW - 0.014 * S;
  const linerD = innerD - 0.014 * S;
  const linerH = 0.005 * S;
  const linerTopY = cavityFloorY + linerH;
  const tongsZoneW = hasTongsAndCard ? Math.min(0.088 * S, innerW * 0.24) : 0;
  const pastryZoneW = innerW - tongsZoneW - 0.016 * S;
  const pastryZoneCenterX = hasTongsAndCard ? -tongsZoneW * 0.5 : 0;

  const L = strictLayout({
    S, trayW, trayD, trayH, rimW, recessD, footH, trayBaseY, cavityFloorY,
    innerW, innerD, linerW, linerD, linerH, linerTopY,
    tongsZoneW, pastryZoneW, pastryZoneCenterX,
    croissantCount, hasTongsAndCard
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_tray_parchment', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_croissant_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_croissant_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.20, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matTopping = makeMat('mat_croissant_topping', 'secondary_trim', {
    color: pal.topping, roughness: 0.68, metalness: 0.0
  });
  const matCeramic = makeMat('mat_ramekin_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.22, metalness: 0.04
  });
  const matJam = makeMat('mat_ramekin_jam', 'primary_surface', {
    color: jamHex, roughness: 0.12, metalness: 0.05, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matCardBoard = makeMat('mat_menu_card_board', 'secondary_trim', {
    color: pal.cardBg, roughness: 0.78, metalness: 0.02
  });
  const matBadgeGlow = makeMat('mat_tray_badge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_butter;
    const gHex = rHex(applied.accentColor, p.glow);
    const jHex = rHex(applied.accentColor, p.jam);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.hardware);
    if (matByName.mat_tray_parchment) matByName.mat_tray_parchment.color.set(p.paper);
    if (matByName.mat_croissant_crust) matByName.mat_croissant_crust.color.set(p.crust);
    if (matByName.mat_croissant_glaze) matByName.mat_croissant_glaze.color.set(p.glaze);
    if (matByName.mat_croissant_topping) matByName.mat_croissant_topping.color.set(p.topping);
    if (matByName.mat_ramekin_ceramic) matByName.mat_ramekin_ceramic.color.set(p.ceramic);
    if (matByName.mat_ramekin_jam) matByName.mat_ramekin_jam.color.set(jHex);
    if (matByName.mat_menu_card_board) matByName.mat_menu_card_board.color.set(p.cardBg);
    if (matByName.mat_tray_badge_glow) {
      matByName.mat_tray_badge_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tray_badge_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_tray_badge_glow, gHex, 1.35);
    }
  });

  // 1. Primary Recessed Wooden Tray
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.rimW, L.recessD, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('bakery_tray_body', trayGeo, matWood));
  trayMesh.position.set(0, L.trayBaseY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // 2. Corner Feet, Brass Corner Brackets & 1.5x Domed Rivets (Front & Back Polish)
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.045 * S), 0, sz * (L.trayD * 0.5 - 0.045 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_bracket_${tag}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayBaseY + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(bracket);

      const rivetF = makeMesh(`tray_rivet_z_${tag}`, rivetGeo, matBrass);
      rivetF.position.set(sx * (L.trayW * 0.5 - 0.016 * S), L.trayBaseY + L.trayH * 0.56, sz * (L.trayD * 0.5 + 0.007 * S));
      animGroup.add(rivetF);

      const rivetS = makeMesh(`tray_rivet_x_${tag}`, rivetGeo, matBrass);
      rivetS.position.set(sx * (L.trayW * 0.5 + 0.007 * S), L.trayBaseY + L.trayH * 0.56, sz * (L.trayD * 0.5 - 0.016 * S));
      animGroup.add(rivetS);
    }

    // Twin Arched Brass Side Handles with Mounting Plates
    const sideTag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.008 * S), L.trayBaseY + L.trayH * 0.55, -0.056 * S],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.trayBaseY + L.trayH * 0.62, -0.042 * S],
      [sx * (L.trayW * 0.5 + 0.032 * S), L.trayBaseY + L.trayH * 0.65, 0],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.trayBaseY + L.trayH * 0.62, 0.042 * S],
      [sx * (L.trayW * 0.5 - 0.008 * S), L.trayBaseY + L.trayH * 0.55, 0.056 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 12, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matBrass)));
    handleGeo.dispose();

    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.6));
    for (const ez of [-0.056 * S, 0.056 * S]) {
      const esc = makeMesh(`tray_handle_plate_${sideTag}_${ez > 0 ? 'f' : 'b'}`, escGeo, matBrass);
      esc.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.trayBaseY + L.trayH * 0.55, ez);
      animGroup.add(esc);
    }
    escGeo.dispose();
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Patisserie Showcase Badge (Localized Night Glow) + Rear Maker's Plate
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const frontBadge = markNamedPart(makeMesh('tray_front_badge', badgePlateGeo, matBrass));
  frontBadge.position.set(0, L.trayBaseY + L.trayH * 0.5, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(frontBadge);

  const glowStripGeo = makeRoundedBox(0.078 * S, 0.009 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const glowStrip = markNamedPart(makeMesh('tray_front_badge_glow', glowStripGeo, matBadgeGlow, false));
  glowStrip.position.set(0, L.trayBaseY + L.trayH * 0.5, L.trayD * 0.5 + 0.010 * S);
  animGroup.add(glowStrip);
  glowStripGeo.dispose();

  const backPlate = makeMesh('tray_back_maker_plate', badgePlateGeo, matBrass);
  backPlate.position.set(0, L.trayBaseY + L.trayH * 0.5, -(L.trayD * 0.5 + 0.004 * S));
  animGroup.add(backPlate);
  badgePlateGeo.dispose();

  // 4. Scalloped Parchment Liner & Printed Patisserie Pattern Decal
  const linerGeo = makeRoundedBox(L.linerW, L.linerH, L.linerD, 0.002 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('tray_parchment_liner', linerGeo, matPaper));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const matParchmentDecal = makeCanvasDecal('mat_parchment_pattern', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(156, 107, 63, 0.42)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = 'rgba(156, 107, 63, 0.35)';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOULANGERIE ARTISANALE', w * 0.5, h - 34, w - 64);
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0 });
  mountSurfaceDecal('tray_parchment_decal', linerMesh, matParchmentDecal, [L.linerW * 0.92, L.linerD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 5. Sculpted Multi-Segment Croissants (Analytically Packed Inside Pastry Zone)
  const cols = L.croissantCount <= 3 ? L.croissantCount : Math.ceil(L.croissantCount / 2);
  const rows = L.croissantCount <= 3 ? 1 : 2;
  const cellW = L.pastryZoneW / cols;
  const cellD = (L.linerD - 0.014 * S) / rows;
  const cSpanW = Math.min(cellW * 0.86, 0.145 * S);
  const cSpanD = Math.min(cellD * 0.82, 0.115 * S);
  const rBody = Math.min(cSpanW * 0.24, cSpanD * 0.30, 0.032 * S);
  const rArc = Math.min(cSpanW * 0.44, cSpanD * 0.62);

  const ribThetas = [-0.42, 0, 0.42];
  const flakeGeo = makeRoundedBox(0.011 * S, 0.0035 * S, 0.007 * S, 0.0015 * S, 1, 2.2);

  for (let i = 0; i < L.croissantCount; i++) {
    const row = Math.floor(i / cols);
    const itemsInRow = row === rows - 1 ? L.croissantCount - row * cols : cols;
    const colInRow = i - row * cols;
    const rowSpanW = itemsInRow * cellW;
    const cx = L.pastryZoneCenterX - rowSpanW * 0.5 + (colInRow + 0.5) * cellW + (rand() - 0.5) * 0.006 * S;
    const cz = rows === 1
      ? (rand() - 0.5) * 0.012 * S
      : -L.linerD * 0.24 + row * L.linerD * 0.48 + (rand() - 0.5) * 0.006 * S;

    const cGroup = makeGroup(`croissant_${i + 1}_group`);
    cGroup.position.set(cx, L.linerTopY - 0.002 * S, cz);
    cGroup.rotation.set(
      (rand() - 0.5) * 0.04,
      (rand() - 0.5) * 0.22 + (row % 2 === 0 ? 0.08 : -0.08),
      (rand() - 0.5) * 0.04
    );

    // Sculpted Crescent Body via Tapered Tube
    const arcPts = [];
    const arcRadii = [];
    const segCount = 6;
    const radiusWeights = [0.34, 0.66, 0.92, 1.0, 0.92, 0.66, 0.34];
    for (let k = 0; k <= segCount; k++) {
      const th = -1.12 + (k / segCount) * 2.24;
      const rr = rBody * radiusWeights[k];
      arcPts.push([
        Math.sin(th) * rArc,
        rr * 0.86,
        (Math.cos(th) - 0.66) * rArc * 0.72
      ]);
      arcRadii.push(rr);
    }
    const bodyGeo = makeTaperedTube(arcPts, arcRadii, 12, 9, { profile: 'round' });
    cGroup.add(markNamedPart(makeMesh(`croissant_body_${i + 1}`, bodyGeo, matCrust)));
    bodyGeo.dispose();

    // 3 Overlapping Glossy Laminated Pastry Folds
    for (const [rIdx, th] of ribThetas.entries()) {
      const ribWeight = rIdx === 1 ? 1.03 : 0.88;
      const rRib = rBody * ribWeight;
      const ribGeo = new THREE.TorusGeometry(rRib * 0.92, rBody * 0.24, 6, 12);
      const ribMesh = makeMesh(`croissant_fold_${i + 1}_${rIdx + 1}`, ribGeo, matGlaze);
      ribMesh.position.set(
        Math.sin(th) * rArc,
        rRib * 0.86 + 0.002 * S,
        (Math.cos(th) - 0.66) * rArc * 0.72
      );
      ribMesh.rotation.y = Math.PI * 0.5 - th;
      cGroup.add(ribMesh);
      ribGeo.dispose();
    }

    // Toasted Almond Flakes / Icing Garnish on Crown
    for (let f = 0; f < 3; f++) {
      const fTh = -0.35 + f * 0.35 + (rand() - 0.5) * 0.12;
      const flake = makeMesh(`croissant_flake_${i + 1}_${f + 1}`, flakeGeo, matTopping);
      flake.position.set(
        Math.sin(fTh) * rArc * 0.92,
        rBody * 1.78,
        (Math.cos(fTh) - 0.66) * rArc * 0.72 + (rand() - 0.5) * 0.010 * S
      );
      flake.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      cGroup.add(flake);
    }

    animGroup.add(cGroup);
  }
  flakeGeo.dispose();

  // 6. Optional Brass Pastry Tongs, Ceramic Jam Ramekin & Menu Card Stand
  if (L.hasTongsAndCard) {
    const rightZoneX = L.innerW * 0.5 - L.tongsZoneW * 0.52;

    // Sculpted Brass Pastry Tongs resting cleanly inside right channel
    const tongsGroup = makeGroup('bakery_pastry_tongs');
    tongsGroup.position.set(rightZoneX, L.linerTopY + 0.005 * S, -0.025 * S);
    const armHalfLen = Math.min(L.linerD * 0.34, 0.085 * S);
    for (const [ti, sgn] of [[-1], [1]].map((v, idx) => [idx + 1, v[0]])) {
      const armPts = [
        [0, 0.006 * S, -armHalfLen],
        [sgn * 0.011 * S, 0.010 * S, -armHalfLen * 0.45],
        [sgn * 0.015 * S, 0.008 * S, armHalfLen * 0.35],
        [sgn * 0.010 * S, 0.004 * S, armHalfLen]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0038 * S, 10, 6, { profile: 'strap' });
      tongsGroup.add(makeMesh(`pastry_tongs_arm_${ti}`, armGeo, matBrass));
      armGeo.dispose();

      const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.008 * S, -0.012 * S], [0.008 * S, -0.012 * S], [0.011 * S, 0.012 * S], [-0.011 * S, 0.012 * S]],
        0.0035 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
      ));
      const paddle = makeMesh(`pastry_tongs_paddle_${ti}`, paddleGeo, matBrass);
      paddle.position.set(sgn * 0.010 * S, 0.004 * S, armHalfLen + 0.008 * S);
      tongsGroup.add(paddle);
      paddleGeo.dispose();
    }
    const hingeLoopGeo = new THREE.TorusGeometry(0.009 * S, 0.0032 * S, 6, 12);
    const hingeLoop = makeMesh('pastry_tongs_spring', hingeLoopGeo, matBrass);
    hingeLoop.rotation.x = Math.PI * 0.5;
    hingeLoop.position.set(0, 0.006 * S, -armHalfLen - 0.005 * S);
    tongsGroup.add(hingeLoop);
    hingeLoopGeo.dispose();
    animGroup.add(markNamedPart(tongsGroup));

    // Ceramic Berry Jam / Butter Ramekin in Front-Right Pocket
    const rRamekin = Math.min(L.tongsZoneW * 0.40, 0.030 * S);
    const ramekinH = 0.028 * S;
    const ramekinZ = L.linerD * 0.5 - rRamekin - 0.012 * S;
    const ramekinGeo = makeLatheProfile([
      [0, 0], [rRamekin * 0.78, 0], [rRamekin, ramekinH * 0.88],
      [rRamekin * 1.04, ramekinH], [rRamekin * 0.84, ramekinH],
      [rRamekin * 0.76, ramekinH * 0.25], [0, ramekinH * 0.25]
    ], 14);
    const ramekin = markNamedPart(makeMesh('bakery_jam_ramekin', ramekinGeo, matCeramic));
    ramekin.position.set(rightZoneX, L.linerTopY - 0.001 * S, ramekinZ);
    animGroup.add(ramekin);
    ramekinGeo.dispose();

    const jamGeo = makeLatheProfile([
      [0, ramekinH * 0.26], [rRamekin * 0.82, ramekinH * 0.26],
      [rRamekin * 0.84, ramekinH * 0.82], [rRamekin * 0.45, ramekinH * 0.88], [0, ramekinH * 0.86]
    ], 12);
    const jamMesh = makeMesh('bakery_jam_fill', jamGeo, matJam, false);
    jamMesh.position.set(rightZoneX, L.linerTopY - 0.001 * S, ramekinZ);
    animGroup.add(jamMesh);
    jamGeo.dispose();

    // Patisserie Menu Card Stand Clipped to Front-Left Rim
    const cardGroup = makeGroup('bakery_menu_card_stand');
    cardGroup.position.set(-L.trayW * 0.30, L.trayBaseY + L.trayH - 0.006 * S, L.trayD * 0.5 - L.rimW * 0.5);

    const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    const clipBase = makeMesh('menu_card_clip', clipBaseGeo, matBrass);
    clipBase.position.set(0, 0.008 * S, 0);
    cardGroup.add(clipBase);
    clipBaseGeo.dispose();

    const cardW = 0.115 * S;
    const cardH = 0.068 * S;
    const cardTiltGroup = makeGroup('menu_card_tilt');
    cardTiltGroup.position.set(0, 0.016 * S, 0);
    cardTiltGroup.rotation.x = -0.22;

    const cardBoardGeo = makeRoundedBox(cardW, cardH, 0.006 * S, 0.003 * S, 1, 2.5);
    const cardBoard = markNamedPart(makeMesh('menu_card_board', cardBoardGeo, matCardBoard));
    cardBoard.position.set(0, cardH * 0.5, 0);
    cardTiltGroup.add(cardBoard);
    cardBoardGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_menu_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cardBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pal.cardTitle, w * 0.5, 48, w - 32);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(pal.cardSub, w * 0.5, 78, w - 36);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.fillText(pal.cardPrice, w * 0.5, 110, w - 40);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

    mountSurfaceDecal('menu_card_front_decal', cardBoard, matCardDecal, [cardW * 0.90, cardH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: cardTiltGroup
    });

    cardGroup.add(cardTiltGroup);
    animGroup.add(markNamedPart(cardGroup));
  }

  // 7. Standard Hardware Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.trayBaseY + L.trayH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.trayBaseY + L.trayH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_croissant_tray',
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