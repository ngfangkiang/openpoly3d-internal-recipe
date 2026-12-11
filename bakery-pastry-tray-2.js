// Asset: bakery_pastry_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'bakery_pastry_tray',
  name: 'Bakery Pastry Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'placeable_tabletop', 'customizable_colorway'],
  sceneTags: ['bakery', 'pastry', 'tray', 'croissant', 'food', 'cafe', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center carry anchor for picking up or serving the pastry tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'patisserie_brass', 'midnight_cafe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    pastryCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasTongsAndTag: {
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
      label: 'Artisan Morning Assortment',
      values: { colorway: 'artisan_oak', accentColor: '', trayWidth: 0.48, pastryCount: 5, hasTongsAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Trio Tray',
      values: { colorway: 'patisserie_brass', accentColor: '', trayWidth: 0.38, pastryCount: 3, hasTongsAndTag: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Patisserie Platter',
      values: { colorway: 'artisan_oak', accentColor: '', trayWidth: 0.58, pastryCount: 6, hasTongsAndTag: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Cafe Night Display',
      values: { colorway: 'midnight_cafe', accentColor: '#FF9E2C', trayWidth: 0.50, pastryCount: 5, hasTongsAndTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Berry Glaze Quartet',
      values: { colorway: 'patisserie_brass', accentColor: '#FF3B6B', trayWidth: 0.52, pastryCount: 4, hasTongsAndTag: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'glazed_berry_cake_stand',
    'ceramic_espresso_cup_set',
    'woven_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'patisserie_brass', 'midnight_cafe'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.38, 0.58, 0.48);
  const pastryCount = clampInt(options.pastryCount, 3, 6, 5);
  const hasTongsAndTag = options.hasTongsAndTag !== undefined ? Boolean(options.hasTongsAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, pastryCount, hasTongsAndTag, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    artisan_oak:      { wood: '#9C6B3F', hardware: '#D4A24C', paper: '#FFF6E5', glaze: '#D93B58', glow: '#FF9E2C' },
    patisserie_brass: { wood: '#B88454', hardware: '#E4B85B', paper: '#FFF9EE', glaze: '#FF5C8A', glow: '#FFB84D' },
    midnight_cafe:    { wood: '#4E3524', hardware: '#C89B4F', paper: '#F5E9D3', glaze: '#E04868', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glazeHex = resolveHex(accentColor, pal.glaze);
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = trayWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.042 * S;
  const footH = 0.012 * S;
  const wallThick = 0.022 * S;
  const recessDepth = 0.024 * S;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const cavityFloorY = footH + trayH - recessDepth;
  const linerThick = 0.004 * S;
  const linerTopY = cavityFloorY + linerThick;
  const trayTopY = footH + trayH;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth,
    innerW, innerD, cavityFloorY, linerThick, linerTopY, trayTopY,
    pastryCount, hasTongsAndTag
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_tray_steel', 'metal_hardware', { color: '#C4CFD9', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matPaper = makeMat('mat_tray_parchment', 'cloth_accent', { color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matCrust = makeMat('mat_pastry_crust', 'organic_skin', { color: '#D48A3B', roughness: 0.72, metalness: 0.0, aoMode: 'warm' });
  const matGolden = makeMat('mat_pastry_golden', 'organic_skin', { color: '#E8A84C', roughness: 0.60, metalness: 0.0, aoMode: 'warm' });
  const matCream = makeMat('mat_pastry_cream', 'primary_surface', { color: '#FFF5E1', roughness: 0.36, metalness: 0.02 });
  const matChoc = makeMat('mat_pastry_choc', 'secondary_trim', { color: '#4A2818', roughness: 0.28, metalness: 0.04 });
  const matGlaze = makeMat('mat_pastry_glaze', 'secondary_trim', { color: glazeHex, roughness: 0.14, metalness: 0.06 });
  const matMint = makeMat('mat_pastry_mint', 'cloth_accent', { color: '#459B4E', roughness: 0.58, metalness: 0.0 });
  const matGlow = makeMat('mat_tray_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glaze);
    const lHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.hardware);
    if (matByName.mat_tray_parchment) matByName.mat_tray_parchment.color.set(p.paper);
    if (matByName.mat_pastry_glaze) matByName.mat_pastry_glaze.color.set(gHex);
    if (matByName.mat_tray_glow) {
      matByName.mat_tray_glow.color.set(lHex);
      setDayEmissive(matByName.mat_tray_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_tray_glow, lHex, 1.30);
    }
  });

  // Primary tray hull (true hollow recessed cavity)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('pastry_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Four grounded corner feet + brass corner brackets + rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.footH + 0.006 * S, 0.046 * S, 0.006 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.006 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(bracket);

      const rivetF = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivetF.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.footH + L.trayH * 0.62, sz * (L.trayD * 0.5 + 0.005 * S));
      animGroup.add(rivetF);
    }

    // Side brass carry handles + escutcheon plates
    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH * 0.58, -0.056 * S],
      [sx * (L.trayW * 0.5 + 0.024 * S), L.footH + L.trayH * 0.72, -0.046 * S],
      [sx * (L.trayW * 0.5 + 0.032 * S), L.footH + L.trayH * 0.76, 0],
      [sx * (L.trayW * 0.5 + 0.024 * S), L.footH + L.trayH * 0.72, 0.046 * S],
      [sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH * 0.58, 0.056 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 12, 8);
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass)));
    handleGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.132 * S, 0.003 * S, 1, 2.5));
    const plate = makeMesh(`tray_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBrass);
    plate.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.footH + L.trayH * 0.58, 0);
    animGroup.add(plate);
    plateGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Parchment bakery liner inside cavity
  const linerW = L.innerW - 0.016 * S;
  const linerD = L.innerD - 0.016 * S;
  const linerGeo = makeRoundedBox(linerW, L.linerThick, linerD, 0.002 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('tray_parchment_liner', linerGeo, matPaper));
  linerMesh.position.set(0, L.cavityFloorY + L.linerThick * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Parchment lace border & bakery stamp decal on liner (+Y)
  const matDoilyDecal = makeCanvasDecal('mat_tray_doily_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A575';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([10, 8]);
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#B89262';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#9C7346';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN BAKERY', w * 0.5, h * 0.5, w - 84);
  }, { width: 256, height: 192, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('tray_doily_print', linerMesh, matDoilyDecal, [linerW * 0.90, linerD * 0.88], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Front brass nameplate decal (+Z)
  const matFrontBadge = makeCanvasDecal('mat_tray_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B85B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('tray_front_nameplate', trayMesh, matFrontBadge, [0.14 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Analytical non-overlapping pastry layout strictly inside inner cavity
  const buildCroissant = (cx, cz, rSlot, yaw) => {
    const g = new THREE.Group();
    g.position.set(cx, L.linerTopY - 0.001 * S, cz);
    g.rotation.y = yaw;
    const span = rSlot * 0.92;
    const pts = [
      [-span, 0.010 * S, span * 0.44],
      [-span * 0.55, 0.022 * S, -span * 0.05],
      [0, 0.030 * S, -span * 0.24],
      [span * 0.55, 0.022 * S, -span * 0.05],
      [span, 0.010 * S, span * 0.44]
    ];
    const radii = [0.008 * S, 0.019 * S, 0.026 * S, 0.019 * S, 0.008 * S];
    const bodyGeo = makeTaperedTube(pts, radii, 16, 10);
    g.add(markNamedPart(makeMesh('pastry_croissant_body', bodyGeo, matCrust)));
    bodyGeo.dispose();

    const ribGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.044 * S, 0.007 * S, 1, 2.2);
    for (const [ri, rx, rz, ryRot, sc] of [[1, -0.018, -0.006, 0.32, 0.88], [2, 0, -0.012, 0, 1.0], [3, 0.018, -0.006, -0.32, 0.88]]) {
      const rib = makeMesh(`pastry_croissant_rib_${ri}`, ribGeo, matGolden);
      rib.position.set(rx * S, 0.024 * S, rz * S);
      rib.rotation.y = ryRot;
      rib.scale.setScalar(sc);
      g.add(rib);
    }
    ribGeo.dispose();
    animGroup.add(g);
  };

  const buildBerryTart = (cx, cz, rSlot, yaw) => {
    const g = new THREE.Group();
    g.position.set(cx, L.linerTopY - 0.001 * S, cz);
    g.rotation.y = yaw;
    const rTart = rSlot * 0.86;
    const tartH = 0.024 * S;
    const shellGeo = makeLatheProfile([
      [0, 0], [rTart * 0.78, 0], [rTart, tartH], [rTart * 0.86, tartH + 0.003 * S], [rTart * 0.76, tartH * 0.55], [0, tartH * 0.55]
    ], 14);
    g.add(markNamedPart(makeMesh('pastry_berry_tart_shell', shellGeo, matCrust)));
    shellGeo.dispose();

    const creamGeo = makeSmoothBlob(rTart * 0.74, { wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 11 });
    const cream = makeMesh('pastry_berry_tart_cream', creamGeo, matCream);
    cream.position.set(0, tartH * 0.82, 0);
    g.add(cream);
    creamGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (const [bi, bx, bz] of [[1, -0.011, 0.008], [2, 0.012, 0.006], [3, 0.0, -0.012]]) {
      const berry = makeMesh(`pastry_tart_berry_${bi}`, berryGeo, matGlaze);
      berry.position.set(bx * S, tartH + 0.012 * S, bz * S);
      g.add(berry);
    }
    berryGeo.dispose();

    const leafGeo = makeBeveledExtrude(
      [[0, 0], [0.008 * S, 0.006 * S], [0.018 * S, 0.002 * S], [0.008 * S, -0.005 * S]],
      0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    );
    const leaf = makeMesh('pastry_tart_mint', leafGeo, matMint);
    leaf.position.set(0.006 * S, tartH + 0.019 * S, -0.004 * S);
    leaf.rotation.set(0.25, 0.6, -0.2);
    g.add(leaf);
    leafGeo.dispose();
    animGroup.add(g);
  };

  const buildCupcake = (cx, cz, rSlot, yaw) => {
    const g = new THREE.Group();
    g.position.set(cx, L.linerTopY - 0.001 * S, cz);
    g.rotation.y = yaw;
    const rCup = rSlot * 0.78;
    const cupH = 0.032 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCup * 0.72, 0], [rCup, cupH], [0, cupH]
    ], 14);
    g.add(markNamedPart(makeMesh('pastry_cupcake_liner', cupGeo, matPaper)));
    cupGeo.dispose();

    const cakeGeo = makeSmoothBlob(rCup * 0.96, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 23 });
    const cake = makeMesh('pastry_cupcake_sponge', cakeGeo, matGolden);
    cake.position.set(0, cupH + 0.004 * S, 0);
    g.add(cake);
    cakeGeo.dispose();

    const swirlGeo = makeLatheProfile([
      [0, cupH + 0.012 * S], [rCup * 0.84, cupH + 0.014 * S], [rCup * 0.68, cupH + 0.028 * S],
      [rCup * 0.72, cupH + 0.032 * S], [rCup * 0.44, cupH + 0.044 * S], [0, cupH + 0.056 * S]
    ], 14);
    g.add(makeMesh('pastry_cupcake_frosting', swirlGeo, matCream));
    swirlGeo.dispose();

    const cherry = makeMesh('pastry_cupcake_cherry', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlaze);
    cherry.position.set(0, cupH + 0.058 * S, 0);
    g.add(cherry);
    animGroup.add(g);
  };

  const buildGlazedDonut = (cx, cz, rSlot, yaw) => {
    const g = new THREE.Group();
    g.position.set(cx, L.linerTopY - 0.001 * S, cz);
    g.rotation.y = yaw;
    const rRing = rSlot * 0.56;
    const rTube = rSlot * 0.30;
    const bunGeo = new THREE.TorusGeometry(rRing, rTube, 10, 18);
    const bun = markNamedPart(makeMesh('pastry_donut_bun', bunGeo, matGolden));
    bun.rotation.x = Math.PI * 0.5;
    bun.position.y = rTube;
    g.add(bun);
    bunGeo.dispose();

    const icingGeo = new THREE.TorusGeometry(rRing, rTube * 0.88, 10, 18);
    const icing = makeMesh('pastry_donut_icing', icingGeo, matGlaze);
    icing.rotation.x = Math.PI * 0.5;
    icing.scale.set(1.02, 1.02, 0.62);
    icing.position.y = rTube * 1.42;
    g.add(icing);
    icingGeo.dispose();

    const sprGeo = makeRoundedBox(0.009 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.0);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.2;
      const spr = makeMesh(`pastry_donut_sprinkle_${i + 1}`, sprGeo, i % 2 === 0 ? matCream : matChoc);
      spr.position.set(Math.cos(a) * rRing, rTube * 1.92, Math.sin(a) * rRing);
      spr.rotation.y = a + 0.7;
      g.add(spr);
    }
    sprGeo.dispose();
    animGroup.add(g);
  };

  const buildPainAuChocolat = (cx, cz, rSlot, yaw) => {
    const g = new THREE.Group();
    g.position.set(cx, L.linerTopY - 0.001 * S, cz);
    g.rotation.y = yaw;
    const pW = rSlot * 1.56;
    const pH = 0.036 * S;
    const pD = rSlot * 1.16;
    const bodyGeo = makeRoundedBox(pW, pH, pD, 0.012 * S, 2, 2.3);
    const body = markNamedPart(makeMesh('pastry_pain_chocolat_body', bodyGeo, matCrust));
    body.position.y = pH * 0.5;
    g.add(body);
    bodyGeo.dispose();

    const batonGeo = makeRoundedBox(0.012 * S, 0.010 * S, pD + 0.008 * S, 0.003 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const baton = makeMesh(`pastry_choc_baton_${sx > 0 ? 'l' : 'r'}`, batonGeo, matChoc);
      baton.position.set(sx * pW * 0.22, pH * 0.42, 0);
      g.add(baton);
    }
    batonGeo.dispose();

    const drizzlePts = [
      [-pW * 0.38, pH + 0.001 * S, -pD * 0.30],
      [-pW * 0.14, pH + 0.003 * S, pD * 0.28],
      [pW * 0.14, pH + 0.003 * S, -pD * 0.28],
      [pW * 0.38, pH + 0.001 * S, pD * 0.30]
    ];
    const drizzleGeo = makeTaperedTube(drizzlePts, 0.0028 * S, 14, 6);
    g.add(makeMesh('pastry_choc_drizzle', drizzleGeo, matChoc));
    drizzleGeo.dispose();
    animGroup.add(g);
  };

  const buildFruitDanish = (cx, cz, rSlot, yaw) => {
    const g = new THREE.Group();
    g.position.set(cx, L.linerTopY - 0.001 * S, cz);
    g.rotation.y = yaw;
    const dSize = rSlot * 1.44;
    const dH = 0.024 * S;
    const baseGeo = makeRoundedBox(dSize, dH, dSize, 0.010 * S, 2, 2.2);
    const base = markNamedPart(makeMesh('pastry_danish_base', baseGeo, matGolden));
    base.position.y = dH * 0.5;
    g.add(base);
    baseGeo.dispose();

    const jamGeo = makeLatheProfile([
      [0, dH * 0.72], [dSize * 0.30, dH * 0.72], [dSize * 0.32, dH + 0.006 * S], [0, dH + 0.009 * S]
    ], 14);
    g.add(makeMesh('pastry_danish_jam', jamGeo, matGlaze));
    jamGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const pearl = makeMesh(`pastry_danish_pearl_${i + 1}`, pearlGeo, matCream);
      pearl.position.set(Math.cos(a) * dSize * 0.34, dH + 0.003 * S, Math.sin(a) * dSize * 0.34);
      g.add(pearl);
    }
    pearlGeo.dispose();
    animGroup.add(g);
  };

  // Compute safe non-overlapping slots inside cavity (leaving front-right margin when tongs active on 5-item layout)
  const usableW = L.innerW - 0.036 * S;
  const usableD = L.innerD - 0.036 * S;
  const slots = [];
  if (L.pastryCount === 3) {
    const stepX = usableW / 3;
    for (let i = 0; i < 3; i++) slots.push([-usableW * 0.5 + stepX * (i + 0.5), 0]);
  } else if (L.pastryCount === 4) {
    for (const rz of [-0.25, 0.25]) {
      for (const rx of [-0.25, 0.25]) slots.push([rx * usableW, rz * usableD]);
    }
  } else if (L.pastryCount === 5) {
    const backStep = usableW / 3;
    for (let i = 0; i < 3; i++) slots.push([-usableW * 0.5 + backStep * (i + 0.5), -usableD * 0.25]);
    slots.push([-usableW * 0.28, usableD * 0.25]);
    slots.push([usableW * 0.06, usableD * 0.25]);
  } else {
    const stepX = usableW / 3;
    for (const rz of [-0.25, 0.25]) {
      for (let i = 0; i < 3; i++) slots.push([-usableW * 0.5 + stepX * (i + 0.5), rz * usableD]);
    }
  }

  const maxCols = L.pastryCount === 4 ? 2 : 3;
  const maxRows = L.pastryCount === 3 ? 1 : 2;
  const rPastry = Math.min((usableW / maxCols) * 0.40, (usableD / maxRows) * 0.40, 0.052 * S);

  const builders = [
    buildCroissant,
    buildBerryTart,
    buildCupcake,
    buildGlazedDonut,
    buildPainAuChocolat,
    buildFruitDanish
  ];
  for (let i = 0; i < slots.length; i++) {
    const [sx, sz] = slots[i];
    const microYaw = (rand() - 0.5) * 0.36;
    builders[i % builders.length](sx, sz, rPastry, microYaw);
  }

  // Optional steel serving tongs + brass rim menu tag with warm night glow strip
  if (L.hasTongsAndTag) {
    const tongsLen = Math.min(0.115 * S, L.innerD * 0.44);
    const tongsX = L.pastryCount === 5 ? (L.innerW * 0.5 - 0.044 * S) : (L.innerW * 0.5 - 0.022 * S);
    const tongsZ = L.pastryCount === 5 ? (L.innerD * 0.24) : 0;
    const tongsGroup = new THREE.Group();
    tongsGroup.position.set(tongsX, L.linerTopY + 0.007 * S, tongsZ);
    tongsGroup.rotation.y = L.pastryCount === 5 ? -0.18 : 0;

    const armPtsL = [
      [0, 0, -tongsLen * 0.5],
      [-0.008 * S, 0.003 * S, -tongsLen * 0.15],
      [-0.012 * S, 0.002 * S, tongsLen * 0.32],
      [-0.008 * S, 0.0, tongsLen * 0.5]
    ];
    const armPtsR = [
      [0, 0, -tongsLen * 0.5],
      [0.008 * S, 0.003 * S, -tongsLen * 0.15],
      [0.012 * S, 0.002 * S, tongsLen * 0.32],
      [0.008 * S, 0.0, tongsLen * 0.5]
    ];
    const armGeoL = makeTaperedTube(armPtsL, [0.003 * S, 0.0035 * S, 0.0035 * S, 0.005 * S], 10, 6, { profile: 'strap' });
    const armGeoR = makeTaperedTube(armPtsR, [0.003 * S, 0.0035 * S, 0.0035 * S, 0.005 * S], 10, 6, { profile: 'strap' });
    tongsGroup.add(markNamedPart(makeMesh('pastry_tongs_arm_l', armGeoL, matSteel)));
    tongsGroup.add(makeMesh('pastry_tongs_arm_r', armGeoR, matSteel));
    armGeoL.dispose();
    armGeoR.dispose();

    const hingeCap = makeMesh('pastry_tongs_hinge', new THREE.SphereGeometry(0.0055 * S, 8, 6), matBrass);
    hingeCap.position.set(0, 0, -tongsLen * 0.5);
    tongsGroup.add(hingeCap);
    animGroup.add(tongsGroup);

    // Mini brass bakery menu tag mounted cleanly on rear-right tray rim
    const tagBaseX = L.trayW * 0.5 - 0.068 * S;
    const tagBaseZ = -L.trayD * 0.5 + L.wallThick * 0.5;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, L.wallThick + 0.008 * S, 0.003 * S, 1, 2.6));
    const clipMesh = makeMesh('bakery_tag_clip', clipGeo, matBrass);
    clipMesh.position.set(tagBaseX, L.trayTopY + 0.003 * S, tagBaseZ);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const stemGeo = new THREE.CylinderGeometry(0.0035 * S, 0.004 * S, 0.038 * S, 8);
    const stemMesh = makeMesh('bakery_tag_stem', stemGeo, matBrass);
    stemMesh.position.set(tagBaseX, L.trayTopY + 0.026 * S, tagBaseZ);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const cardW = 0.088 * S;
    const cardH = 0.044 * S;
    const cardD = 0.008 * S;
    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW, cardH, cardD, 0.003 * S, 1, 2.8));
    const cardMesh = markNamedPart(makeMesh('bakery_menu_card', cardGeo, matBrass));
    cardMesh.position.set(tagBaseX, L.trayTopY + 0.056 * S, tagBaseZ);
    cardMesh.rotation.x = -0.18;
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const matPriceDecal = makeCanvasDecal('mat_bakery_price_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B211A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E4B85B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH PASTRY', w * 0.5, h * 0.36, w - 28);
      ctx2d.fillStyle = '#FFCA64';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('$3.50', w * 0.5, h * 0.72, w - 28);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('bakery_menu_card_face', cardMesh, matPriceDecal, [cardW * 0.88, cardH * 0.84], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Localized warm counter accent strip on top of menu card (<= 5% area, nightMode ready)
    const glowBarGeo = makeRoundedBox(cardW * 0.72, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const glowBar = makeMesh('bakery_tag_glow_strip', glowBarGeo, matGlow, false);
    glowBar.position.set(tagBaseX, L.trayTopY + 0.080 * S, tagBaseZ - 0.002 * S);
    glowBar.rotation.x = -0.18;
    animGroup.add(glowBar);
    glowBarGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.6, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_pastry_tray',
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