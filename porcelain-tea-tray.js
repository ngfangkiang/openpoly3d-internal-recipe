// Asset: porcelain_tea_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi recessed rosewood & inlaid porcelain tea tray with warmer, teapot, coasters, teacups, and pastry dish.
// Rig: handheld_showcase | Sockets: pickup_center, cup_slot | Budget: ~4.5k tris

export const meta = {
  id: 'porcelain_tea_tray',
  name: 'Porcelain Tea Tray',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'culinary_serving_set', 'customizable_colorway'],
  sceneTags: ['tea', 'porcelain', 'tray', 'teapot', 'food', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for carrying or serving the porcelain tea tray',
    cup_slot: 'Serving zone on the tray surface for optional extra snacks or small cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'qinghua_cobalt',
      options: ['qinghua_cobalt', 'celadon_jade', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.64,
      step: 0.02
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPastryPlate: {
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
      label: 'Qinghua Cobalt Tea Set',
      values: { colorway: 'qinghua_cobalt', accentColor: '', trayWidth: 0.54, cupCount: 2, hasPastryPlate: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Celadon Tray',
      values: { colorway: 'celadon_jade', accentColor: '', trayWidth: 0.44, cupCount: 1, hasPastryPlate: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Imperial Banquet Tray',
      values: { colorway: 'imperial_gold', accentColor: '', trayWidth: 0.64, cupCount: 3, hasPastryPlate: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Evening Tea',
      values: { colorway: 'qinghua_cobalt', accentColor: '#FF9E2C', trayWidth: 0.56, cupCount: 2, hasPastryPlate: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Three-Cup Jade Tasting',
      values: { colorway: 'celadon_jade', accentColor: '#00E5FF', trayWidth: 0.52, cupCount: 3, hasPastryPlate: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'matcha_whisk_bowl',
    'glazed_mooncake_box',
    'bamboo_tea_canister',
    'ceramic_incense_burner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['qinghua_cobalt', 'celadon_jade', 'imperial_gold'], 'qinghua_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.44, 0.64, 0.54);
  const cupCount = clampInt(options.cupCount, 1, 3, 2);
  const hasPastryPlate = options.hasPastryPlate !== undefined ? Boolean(options.hasPastryPlate) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cupCount, hasPastryPlate, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    qinghua_cobalt: {
      porcelain: '#F4F7FA', motif: '#2458B8', wood: '#7C4F2C', brass: '#D4A24C',
      linen: '#E8DEC8', tea: '#7A4B1E', pastry: '#E6B06E', garnish: '#C93B4B', glow: '#FF9E2C'
    },
    celadon_jade: {
      porcelain: '#D8E8DC', motif: '#2E6F40', wood: '#9C6B3F', brass: '#C8A252',
      linen: '#F2ECE0', tea: '#5A8F3C', pastry: '#F4C6A8', garnish: '#FF8A80', glow: '#FFAE42'
    },
    imperial_gold: {
      porcelain: '#FFF6E5', motif: '#B83B4B', wood: '#5A341E', brass: '#E6B84C',
      linen: '#C93B4B', tea: '#8C3E18', pastry: '#D99A4E', garnish: '#E6B84C', glow: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.qinghua_cobalt;
  const emberHex = resolveHex(accentColor, pal.glow);

  const trayW = trayWidth * S;
  const trayD = trayW * 0.68;
  const footH = 0.022 * S;
  const trayH = 0.046 * S;
  const wallT = 0.026 * S;
  const recessDepth = 0.026 * S;
  const trayFloorY = footH + trayH - recessDepth;
  const inlayH = 0.012 * S;
  const inlayTopY = trayFloorY + 0.008 * S;
  const innerW = trayW - wallT * 2;
  const innerD = trayD - wallT * 2;

  const rPotBelly = Math.min(0.080 * S, innerD * 0.27);
  const potH = rPotBelly * 1.52;
  const rWarmer = rPotBelly * 0.80;
  const warmerH = 0.028 * S;
  const potX = -innerW * 0.22;
  const potZ = -innerD * 0.04;
  const potBaseY = inlayTopY + warmerH - 0.004 * S;

  const rCup = Math.min(0.035 * S, innerD * 0.12);
  const cupH = rCup * 1.24;
  const rCoaster = rCup * 1.18;
  const coasterH = 0.007 * S;

  const rDish = Math.min(0.052 * S, innerD * 0.175);
  const dishX = innerW * 0.14;
  const dishZ = -innerD * 0.22;

  const L = strictLayout({
    S, trayW, trayD, footH, trayH, wallT, recessDepth, trayFloorY, inlayH, inlayTopY,
    innerW, innerD, rPotBelly, potH, rWarmer, warmerH, potX, potZ, potBaseY,
    rCup, cupH, rCoaster, coasterH, rDish, dishX, dishZ, cupCount, hasPastryPlate
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matPorcelain = makeMat('mat_porcelain_glaze', 'primary_surface', {
    color: pal.porcelain, roughness: 0.16, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLinen = makeMat('mat_coaster_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTea = makeMat('mat_tea_liquid', 'secondary_trim', {
    color: pal.tea, roughness: 0.12, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.08
  });
  const matPastry = makeMat('mat_pastry_crust', 'organic_skin', {
    color: pal.pastry, roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matGarnish = makeMat('mat_pastry_garnish', 'secondary_trim', {
    color: pal.garnish, roughness: 0.20, metalness: 0.04
  });
  const matEmber = makeMat('mat_warmer_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.qinghua_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_porcelain_glaze) matByName.mat_porcelain_glaze.color.set(p.porcelain);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_coaster_linen) matByName.mat_coaster_linen.color.set(p.linen);
    if (matByName.mat_tea_liquid) matByName.mat_tea_liquid.color.set(p.tea);
    if (matByName.mat_pastry_crust) matByName.mat_pastry_crust.color.set(p.pastry);
    if (matByName.mat_pastry_garnish) matByName.mat_pastry_garnish.color.set(p.garnish);
    if (matByName.mat_warmer_ember) {
      matByName.mat_warmer_ember.color.set(gHex);
      setDayEmissive(matByName.mat_warmer_ember, gHex, 0.16);
      setNightEmissive(matByName.mat_warmer_ember, gHex, 1.45);
    }
  });

  // 1. Primary Tray Frame & Recessed Porcelain Bed
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const inlayGeo = makeRoundedBox(L.innerW - 0.008 * S, L.inlayH, L.innerD - 0.008 * S, 0.004 * S, 1, 2.5);
  const inlayMesh = markNamedPart(makeMesh('tray_porcelain_inlay', inlayGeo, matPorcelain));
  inlayMesh.position.set(0, L.inlayTopY - L.inlayH * 0.5, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const matTrayDecal = makeCanvasDecal('mat_tray_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.26;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.motif;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, r * 0.24, r * 0.11, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 320, roughness: 0.18, metalness: 0.06, transparent: true });
  mountSurfaceDecal('tray_bed_decal', inlayMesh, matTrayDecal, [L.innerW * 0.90, L.innerD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Corner Feet, Brass Corner Clasps & Side Carry Handles
  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.5);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const clasp = makeMesh(`tray_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.footH + L.trayH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - 0.011 * S));
      animGroup.add(clasp);
    }
  }
  footGeo.dispose();
  claspGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xWall = sx * (L.trayW * 0.5 - 0.006 * S);
    const xArc = sx * (L.trayW * 0.5 + 0.028 * S);
    const yMid = L.footH + L.trayH * 0.62;
    const zSpan = Math.min(0.068 * S, L.trayD * 0.24);
    const handlePts = [
      [xWall, yMid, -zSpan],
      [xArc, yMid + 0.012 * S, -zSpan * 0.72],
      [xArc + sx * 0.006 * S, yMid + 0.018 * S, 0],
      [xArc, yMid + 0.012 * S, zSpan * 0.72],
      [xWall, yMid, zSpan]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.0075 * S, 12, 8, { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matBrass)));
    handleGeo.dispose();

    for (const [si, sz] of [[1, -zSpan], [2, zSpan]]) {
      const stud = makeMesh(`tray_handle_stud_${sideTag}_${si}`, studGeo, matBrass);
      stud.position.set(sx * (L.trayW * 0.5 + 0.003 * S), yMid, sz);
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // 3. Porcelain Tea Warmer Base + Candle Ember Core
  const warmerGeo = makeLatheProfile([
    [0, 0], [L.rWarmer * 1.04, 0], [L.rWarmer, L.warmerH * 0.45],
    [L.rWarmer * 0.94, L.warmerH], [L.rWarmer * 0.72, L.warmerH], [0, L.warmerH * 0.85]
  ], 18);
  const warmerMesh = markNamedPart(makeMesh('tea_warmer_base', warmerGeo, matPorcelain));
  warmerMesh.position.set(L.potX, L.inlayTopY - 0.003 * S, L.potZ);
  animGroup.add(warmerMesh);
  warmerGeo.dispose();

  const emberGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const emberMesh = markNamedPart(makeMesh('tea_warmer_ember', emberGeo, matEmber, false));
  emberMesh.position.set(L.potX, L.inlayTopY + L.warmerH * 0.44, L.potZ + L.rWarmer * 0.92);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const ventRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 8, 14);
  const ventRing = makeMesh('tea_warmer_vent_ring', ventRingGeo, matBrass);
  ventRing.position.set(L.potX, L.inlayTopY + L.warmerH * 0.44, L.potZ + L.rWarmer * 0.98);
  animGroup.add(ventRing);
  ventRingGeo.dispose();

  // 4. Hero Porcelain Teapot (Body, Gold Collar, Domed Lid, Finial, S-Spout, Ear Handle, Floral Medallion)
  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBelly * 0.64, 0],
    [L.rPotBelly * 0.96, L.potH * 0.28],
    [L.rPotBelly, L.potH * 0.50],
    [L.rPotBelly * 0.84, L.potH * 0.76],
    [L.rPotBelly * 0.54, L.potH * 0.92],
    [L.rPotBelly * 0.58, L.potH],
    [L.rPotBelly * 0.46, L.potH],
    [0, L.potH * 0.88]
  ], 22);
  const potMesh = markNamedPart(makeMesh('teapot_body', potGeo, matPorcelain));
  potMesh.position.set(L.potX, L.potBaseY, L.potZ);
  animGroup.add(potMesh);
  potGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPotBelly * 0.52, L.potH * 0.88],
    [L.rPotBelly * 0.62, L.potH * 0.91],
    [L.rPotBelly * 0.62, L.potH * 0.99],
    [L.rPotBelly * 0.50, L.potH * 0.99]
  ], 18));
  const collarMesh = makeMesh('teapot_gold_band', collarGeo, matBrass);
  collarMesh.position.set(L.potX, L.potBaseY, L.potZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.potH * 0.95],
    [L.rPotBelly * 0.52, L.potH * 0.95],
    [L.rPotBelly * 0.50, L.potH * 1.03],
    [L.rPotBelly * 0.34, L.potH * 1.13],
    [L.rPotBelly * 0.12, L.potH * 1.17],
    [0, L.potH * 1.18]
  ], 18);
  const lidMesh = markNamedPart(makeMesh('teapot_lid', lidGeo, matPorcelain));
  lidMesh.position.set(L.potX, L.potBaseY, L.potZ);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.potH * 1.15],
    [L.rPotBelly * 0.13, L.potH * 1.16],
    [L.rPotBelly * 0.09, L.potH * 1.22],
    [L.rPotBelly * 0.17, L.potH * 1.31],
    [L.rPotBelly * 0.11, L.potH * 1.39],
    [0, L.potH * 1.41]
  ], 14));
  const knobMesh = makeMesh('teapot_lid_knob', knobGeo, matBrass);
  knobMesh.position.set(L.potX, L.potBaseY, L.potZ);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  // S-Curved Spout (+X/+Z) & Ear Handle (-X)
  const spoutPts = [
    [L.potX + L.rPotBelly * 0.68, L.potBaseY + L.potH * 0.36, L.potZ + L.rPotBelly * 0.14],
    [L.potX + L.rPotBelly * 1.08, L.potBaseY + L.potH * 0.44, L.potZ + L.rPotBelly * 0.24],
    [L.potX + L.rPotBelly * 1.26, L.potBaseY + L.potH * 0.70, L.potZ + L.rPotBelly * 0.30],
    [L.potX + L.rPotBelly * 1.38, L.potBaseY + L.potH * 0.90, L.potZ + L.rPotBelly * 0.34]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [L.rPotBelly * 0.22, L.rPotBelly * 0.16, L.rPotBelly * 0.12, L.rPotBelly * 0.10], 14, 10, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('teapot_spout', spoutGeo, matPorcelain)));
  spoutGeo.dispose();

  const spoutTipCollar = makeMesh('teapot_spout_collar', new THREE.TorusGeometry(L.rPotBelly * 0.105, 0.003 * S, 8, 12), matBrass);
  spoutTipCollar.position.set(spoutPts[3][0], spoutPts[3][1], spoutPts[3][2]);
  spoutTipCollar.rotation.set(0.35, -0.25, -0.55);
  animGroup.add(spoutTipCollar);

  const handlePotPts = [
    [L.potX - L.rPotBelly * 0.68, L.potBaseY + L.potH * 0.78, L.potZ],
    [L.potX - L.rPotBelly * 1.18, L.potBaseY + L.potH * 0.84, L.potZ],
    [L.potX - L.rPotBelly * 1.32, L.potBaseY + L.potH * 0.56, L.potZ],
    [L.potX - L.rPotBelly * 1.16, L.potBaseY + L.potH * 0.26, L.potZ],
    [L.potX - L.rPotBelly * 0.74, L.potBaseY + L.potH * 0.22, L.potZ]
  ];
  const potHandleGeo = makeTaperedTube(handlePotPts, L.rPotBelly * 0.11, 16, 8, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('teapot_handle', potHandleGeo, matPorcelain)));
  potHandleGeo.dispose();

  const matPotCrest = makeCanvasDecal('mat_teapot_blossom_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.40;
    ctx2d.strokeStyle = pal.motif;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.motif;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * r * 0.44, cy + Math.sin(a) * r * 0.44, r * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.18, metalness: 0.05, transparent: true, clipCircle: true });
  mountSurfaceDecal('teapot_crest_decal', potMesh, matPotCrest, [L.rPotBelly * 0.76, L.rPotBelly * 0.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Porcelain Teacups on Matte Linen Coasters (cupCount = 1..3)
  const cupSlots = [
    [L.innerW * 0.30, L.innerD * 0.20],
    [L.innerW * 0.07, L.innerD * 0.25],
    [L.innerW * 0.34, -L.innerD * 0.16]
  ];
  const coasterGeo = makeLatheProfile([
    [0, 0], [L.rCoaster, 0], [L.rCoaster * 0.96, L.coasterH], [0, L.coasterH]
  ], 16);
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.56, 0],
    [L.rCup * 0.88, L.cupH * 0.36],
    [L.rCup, L.cupH * 0.78],
    [L.rCup * 1.06, L.cupH],
    [L.rCup * 0.88, L.cupH],
    [L.rCup * 0.80, L.cupH * 0.72],
    [0, L.cupH * 0.68]
  ], 18);
  const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCup * 0.88, L.cupH * 0.94],
    [L.rCup * 1.08, L.cupH * 0.95],
    [L.rCup * 1.08, L.cupH * 1.02],
    [L.rCup * 0.88, L.cupH * 1.02]
  ], 16));
  const teaDiskGeo = makeLatheProfile([
    [0, L.cupH * 0.70], [L.rCup * 0.84, L.cupH * 0.70], [L.rCup * 0.86, L.cupH * 0.77], [0, L.cupH * 0.77]
  ], 14);

  for (let i = 0; i < L.cupCount; i++) {
    const [cx, cz] = cupSlots[i];
    const coaster = makeMesh(`tea_coaster_${i + 1}`, coasterGeo, matLinen);
    coaster.position.set(cx, L.inlayTopY - 0.002 * S, cz);
    animGroup.add(coaster);

    const cupY = L.inlayTopY + L.coasterH - 0.003 * S;
    const cup = markNamedPart(makeMesh(`porcelain_teacup_${i + 1}`, cupGeo, matPorcelain));
    cup.position.set(cx, cupY, cz);
    animGroup.add(cup);

    const rim = makeMesh(`teacup_gold_rim_${i + 1}`, cupRimGeo, matBrass);
    rim.position.set(cx, cupY, cz);
    animGroup.add(rim);

    const tea = makeMesh(`teacup_liquid_${i + 1}`, teaDiskGeo, matTea, false);
    tea.position.set(cx, cupY, cz);
    animGroup.add(tea);
  }
  coasterGeo.dispose();
  cupGeo.dispose();
  cupRimGeo.dispose();
  teaDiskGeo.dispose();

  // 6. Optional Porcelain Pastry Dish, Wagashi Sweets & Bamboo Tea Scoop
  if (L.hasPastryPlate) {
    const dishH = 0.016 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.62, 0], [L.rDish * 0.96, dishH * 0.72],
      [L.rDish, dishH], [L.rDish * 0.88, dishH], [L.rDish * 0.64, dishH * 0.38], [0, dishH * 0.34]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('pastry_dish', dishGeo, matPorcelain));
    dishMesh.position.set(L.dishX, L.inlayTopY - 0.002 * S, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const dishRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDish * 0.88, dishH * 0.88], [L.rDish * 1.02, dishH * 0.92],
      [L.rDish * 1.02, dishH * 1.03], [L.rDish * 0.88, dishH * 1.03]
    ], 16));
    const dishRim = makeMesh('pastry_dish_rim', dishRimGeo, matBrass);
    dishRim.position.set(L.dishX, L.inlayTopY - 0.002 * S, L.dishZ);
    animGroup.add(dishRim);
    dishRimGeo.dispose();

    const pastryGeo = makeSmoothBlob(L.rDish * 0.36, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 1.08, scaleY: 0.68, scaleZ: 1.0, seed: 19
    });
    const garnishGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const [pi, ox, oz] of [[1, -L.rDish * 0.34, 0.008 * S], [2, L.rDish * 0.32, -0.010 * S]]) {
      const sweet = makeMesh(`tea_pastry_${pi}`, pastryGeo, matPastry);
      sweet.position.set(L.dishX + ox, L.inlayTopY + dishH * 0.34 + L.rDish * 0.18, L.dishZ + oz);
      sweet.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(sweet);

      const dot = makeMesh(`tea_pastry_garnish_${pi}`, garnishGeo, matGarnish);
      dot.position.set(L.dishX + ox, L.inlayTopY + dishH * 0.34 + L.rDish * 0.40, L.dishZ + oz);
      animGroup.add(dot);
    }
    pastryGeo.dispose();
    garnishGeo.dispose();

    const scoopLen = Math.min(0.095 * S, L.innerD * 0.34);
    const scoopX = L.dishX - L.rDish * 0.35;
    const scoopZ = L.dishZ + L.rDish + 0.022 * S;
    const scoopPts = [
      [scoopX - scoopLen * 0.45, L.inlayTopY + 0.005 * S, scoopZ],
      [scoopX, L.inlayTopY + 0.007 * S, scoopZ],
      [scoopX + scoopLen * 0.38, L.inlayTopY + 0.009 * S, scoopZ],
      [scoopX + scoopLen * 0.50, L.inlayTopY + 0.015 * S, scoopZ]
    ];
    const scoopGeo = makeTaperedTube(scoopPts, [0.004 * S, 0.005 * S, 0.007 * S, 0.009 * S], 10, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('bamboo_tea_scoop', scoopGeo, matWood)));
    scoopGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.inlayTopY + 0.05 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('cup_slot', animGroup, [L.dishX, L.inlayTopY + 0.006 * S, L.dishZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_porcelain_tea_tray',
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