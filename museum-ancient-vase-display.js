// Asset: museum_ancient_vase_display | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded museum display pedestal with sculpted ancient amphora, glass vitrine,
// sliding archival provenance drawer, and outward-swinging rear curator service door.

export const meta = {
  id: 'museum_ancient_vase_display',
  name: 'Museum Ancient Vase Display',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'openable_door', 'display_case', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'vase', 'amphora', 'display', 'vitrine', 'antique', 'curated'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the velvet display riser for swapping alternative artifacts',
    interior_socket: 'Inside the archival provenance drawer for scrolls, keys, or catalog notes',
    top_stack: 'Top center of the vitrine crown for small gallery signage or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'marble_gallery', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.06
    },
    hasGlassVitrine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', pedestalWidth: 0.78, hasGlassVitrine: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Plinth',
      values: { colorway: 'marble_gallery', accentColor: '', pedestalWidth: 0.62, hasGlassVitrine: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Curator Showcase',
      values: { colorway: 'obsidian_vault', accentColor: '', pedestalWidth: 0.96, hasGlassVitrine: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', pedestalWidth: 0.84, hasGlassVitrine: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Velvet Barrier Plinth',
      values: { colorway: 'marble_gallery', accentColor: '#FFD166', pedestalWidth: 0.90, hasGlassVitrine: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_rope_stanchion',
    'museum_marble_bust_pedestal',
    'museum_illuminated_wall_frame',
    'museum_curator_info_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'marble_gallery', 'obsidian_vault'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalWidth = clamp(options.pedestalWidth, 0.62, 0.98, 0.78);
  const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalWidth, hasGlassVitrine, openAmount, nightMode, scale: scaleVal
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
    royal_mahogany: {
      pedestal: '#5B3122',
      trim: '#D4A24C',
      darkMetal: '#343A42',
      velvet: '#7A1F2B',
      vase: '#C4683B',
      vaseBand: '#2D2622',
      glow: '#FF9E2C',
      glass: '#CBEBFF'
    },
    marble_gallery: {
      pedestal: '#E6E1D8',
      trim: '#C9A45C',
      darkMetal: '#4C535E',
      velvet: '#233D5A',
      vase: '#3E7A6E',
      vaseBand: '#D8C49E',
      glow: '#FFF2B8',
      glass: '#D6F0FF'
    },
    obsidian_vault: {
      pedestal: '#2C3038',
      trim: '#E0B45A',
      darkMetal: '#1F2329',
      velvet: '#4B2142',
      vase: '#325A96',
      vaseBand: '#E8D5A8',
      glow: '#00E5FF',
      glass: '#B8E4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pedW = pedestalWidth * S;
  const pedD = pedW * 0.94;
  const footH = 0.028 * S;
  const baseTier1H = 0.068 * S;
  const baseTier2H = 0.052 * S;
  const pedBodyH = 0.74 * S;
  const corniceH = 0.072 * S;
  const plinthTopY = footH + baseTier1H + baseTier2H + pedBodyH + corniceH;
  const deckH = 0.024 * S;
  const riserH = 0.072 * S;
  const riserTopY = plinthTopY + deckH + riserH;
  const rRiser = Math.min(pedW, pedD) * 0.29;
  const vaseH = 0.56 * S;
  const rBelly = Math.min(pedW * 0.22, 0.175 * S);
  const vitrineH = 0.78 * S;
  const crownH = 0.068 * S;
  const vitrineTopY = plinthTopY + vitrineH;
  const drawerW = pedW * 0.64;
  const drawerH = 0.13 * S;
  const drawerD = pedD * 0.56;
  const drawerStroke = 0.24 * S;
  const drawerCenterY = footH + baseTier1H + baseTier2H + pedBodyH - 0.125 * S;
  const doorW = pedW * 0.54;
  const doorH = pedBodyH * 0.62;
  const doorCenterY = footH + baseTier1H + baseTier2H + pedBodyH * 0.46;

  const L = strictLayout({
    S, pedW, pedD, footH, baseTier1H, baseTier2H, pedBodyH, corniceH,
    plinthTopY, deckH, riserH, riserTopY, rRiser, vaseH, rBelly,
    vitrineH, crownH, vitrineTopY, drawerW, drawerH, drawerD, drawerStroke,
    drawerCenterY, doorW, doorH, doorCenterY, hasGlassVitrine
  });

  const pedMicro = colorway === 'marble_gallery' ? 'stone' : 'wood';
  const pedSlot = colorway === 'marble_gallery' ? 'stone_mineral' : 'wood_natural';
  const pedRough = colorway === 'marble_gallery' ? 0.56 : 0.72;

  const matPedestal = makeMat('mat_pedestal_body', pedSlot, {
    color: pal.pedestal, roughness: pedRough, metalness: 0.03,
    microTexture: true, microKind: pedMicro, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_museum_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_museum_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_museum_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matVase = makeMat('mat_ancient_vase', 'primary_surface', {
    color: pal.vase, roughness: 0.36, metalness: 0.06,
    clearcoat: 0.38, clearcoatRoughness: 0.26, weathering: 'subtle'
  });
  const matVaseBand = makeMat('mat_vase_band', 'secondary_trim', {
    color: pal.vaseBand, roughness: 0.52, metalness: 0.14
  });
  const matParchment = makeMat('mat_scroll_parchment', 'cloth_accent', {
    color: '#EADBB8', roughness: 0.84, metalness: 0.02
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_museum_spotlight', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pedestal_body) matByName.mat_pedestal_body.color.set(p.pedestal);
    if (matByName.mat_museum_brass) matByName.mat_museum_brass.color.set(p.trim);
    if (matByName.mat_museum_dark_metal) matByName.mat_museum_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_museum_velvet) matByName.mat_museum_velvet.color.set(p.velvet);
    if (matByName.mat_ancient_vase) matByName.mat_ancient_vase.color.set(p.vase);
    if (matByName.mat_vase_band) matByName.mat_vase_band.color.set(p.vaseBand);
    if (matByName.mat_vitrine_glass) matByName.mat_vitrine_glass.color.set(p.glass);
    if (matByName.mat_museum_spotlight) {
      matByName.mat_museum_spotlight.color.set(gHex);
      setDayEmissive(matByName.mat_museum_spotlight, gHex, 0.22);
      setNightEmissive(matByName.mat_museum_spotlight, gHex, 1.55);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.5;

  // ---- 1. Stepped Plinth Base & Pedestal Body ----
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, L.footH * 0.55], [0.028 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fMesh = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      fMesh.position.set(sx * (L.pedW * 0.5 - 0.04 * S), 0, sz * (L.pedD * 0.5 - 0.04 * S));
      animGroup.add(fMesh);
    }
  }
  footGeo.dispose();

  const tier1 = markNamedPart(makeMesh(
    'plinth_base_tier1',
    makeRoundedBox(L.pedW + 0.08 * S, L.baseTier1H, L.pedD + 0.08 * S, 0.014 * S, 2, smoothVal),
    matPedestal
  ));
  tier1.position.set(0, L.footH + L.baseTier1H * 0.5, 0);
  animGroup.add(tier1);

  const tier2 = makeMesh(
    'plinth_base_tier2',
    makeRoundedBox(L.pedW + 0.038 * S, L.baseTier2H, L.pedD + 0.038 * S, 0.012 * S, 2, smoothVal),
    matPedestal
  );
  tier2.position.set(0, L.footH + L.baseTier1H + L.baseTier2H * 0.5, 0);
  animGroup.add(tier2);

  const brassKick = makeMesh(
    'plinth_kick_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.052 * S, 0.018 * S, L.pedD + 0.052 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  brassKick.position.set(0, L.footH + L.baseTier1H + 0.002 * S, 0);
  animGroup.add(brassKick);

  const pedBodyY = L.footH + L.baseTier1H + L.baseTier2H + L.pedBodyH * 0.5;
  const pedBody = markNamedPart(makeMesh(
    'plinth_body',
    makeRoundedBox(L.pedW, L.pedBodyH, L.pedD, 0.014 * S, 2, smoothVal),
    matPedestal
  ));
  pedBody.position.set(0, pedBodyY, 0);
  animGroup.add(pedBody);

  // Side recessed wainscoting panels (+X / -X) proud of pedBody
  const sideWainGeo = makeRecessedPanel(0.026 * S, L.pedBodyH * 0.72, L.pedD * 0.74, 0.038 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' });
  const sideWainL = makeMesh('plinth_wainscot_l', sideWainGeo, matPedestal);
  sideWainL.position.set(L.pedW * 0.5 + 0.006 * S, pedBodyY, 0);
  const sideWainRGeo = makeRecessedPanel(0.026 * S, L.pedBodyH * 0.72, L.pedD * 0.74, 0.038 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' });
  const sideWainR = makeMesh('plinth_wainscot_r', sideWainRGeo, matPedestal);
  sideWainR.position.set(-L.pedW * 0.5 - 0.006 * S, pedBodyY, 0);
  animGroup.add(sideWainL, sideWainR);
  sideWainGeo.dispose();
  sideWainRGeo.dispose();

  // Lower front wainscoting panel (below drawer)
  const frontWainH = L.pedBodyH * 0.44;
  const frontWainY = L.footH + L.baseTier1H + L.baseTier2H + frontWainH * 0.5 + 0.045 * S;
  const frontWain = makeMesh(
    'plinth_wainscot_front',
    makeRecessedPanel(L.pedW * 0.74, frontWainH, 0.026 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
    matPedestal
  );
  frontWain.position.set(0, frontWainY, L.pedD * 0.5 + 0.006 * S);
  animGroup.add(frontWain);

  // Corner brass moldings & rivets
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.pedBodyH + 0.008 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTrim = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      cTrim.position.set(sx * (L.pedW * 0.5 - 0.006 * S), pedBodyY, sz * (L.pedD * 0.5 - 0.006 * S));
      animGroup.add(cTrim);

      for (const [rIdx, ry] of [[1, pedBodyY + L.pedBodyH * 0.40], [2, pedBodyY - L.pedBodyH * 0.40]]) {
        const riv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.pedW * 0.5 + 0.004 * S), ry, sz * (L.pedD * 0.5 + 0.008 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerTrimGeo.dispose();
  rivetGeo.dispose();

  // Upper cornice & velvet deck
  const cornice = markNamedPart(makeMesh(
    'plinth_cornice',
    makeRoundedBox(L.pedW + 0.072 * S, L.corniceH, L.pedD + 0.072 * S, 0.014 * S, 2, smoothVal, 1.04),
    matPedestal
  ));
  cornice.position.set(0, L.plinthTopY - L.corniceH * 0.5, 0);
  animGroup.add(cornice);

  const corniceTrim = makeMesh(
    'plinth_cornice_brass',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.082 * S, 0.018 * S, L.pedD + 0.082 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  corniceTrim.position.set(0, L.plinthTopY - L.corniceH * 0.25, 0);
  animGroup.add(corniceTrim);

  const velvetDeck = markNamedPart(makeMesh(
    'plinth_velvet_deck',
    makeRoundedBox(L.pedW - 0.04 * S, L.deckH, L.pedD - 0.04 * S, 0.008 * S, 2, 2.4),
    matVelvet
  ));
  velvetDeck.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(velvetDeck);

  // Circular stepped velvet riser + brass base collar
  const riserGeo = makeLatheProfile([
    [0, 0],
    [L.rRiser * 1.12, 0],
    [L.rRiser * 1.12, L.riserH * 0.36],
    [L.rRiser * 1.02, L.riserH * 0.44],
    [L.rRiser * 1.00, L.riserH * 0.92],
    [L.rRiser * 0.94, L.riserH],
    [0, L.riserH]
  ], 24);
  const velvetRiser = markNamedPart(makeMesh('artifact_velvet_riser', riserGeo, matVelvet));
  velvetRiser.position.set(0, L.plinthTopY + L.deckH - 0.006 * S, 0);
  animGroup.add(velvetRiser);
  riserGeo.dispose();

  const riserRing = makeMesh('artifact_riser_brass_ring', new THREE.TorusGeometry(L.rRiser * 1.08, 0.009 * S, 8, 24), matBrass);
  riserRing.rotation.x = Math.PI * 0.5;
  riserRing.position.set(0, L.plinthTopY + L.deckH + 0.004 * S, 0);
  animGroup.add(riserRing);

  // ---- 2. Front Curator Brass Plaque (Mounted strictly in front via mountOnBounds) ----
  const plaqueW = Math.min(L.pedW * 0.48, 0.34 * S);
  const plaqueH = 0.115 * S;
  const plaqueFrame = markNamedPart(makeMesh(
    'museum_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 2, 2.6)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontWain, '+z', 0.002 * S, [0, 0.01 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9E7830';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F5DF9E';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IMPERIAL AMPHORA', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '22px Georgia, serif';
    ctx2d.fillText('CLASSICAL GALLERY · c. 450 BCE', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 192, roughness: 0.30, metalness: 0.25, transparent: false });

  mountSurfaceDecal('museum_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Front Archival Provenance Drawer (Prismatic Slide) ----
  const drawerBezel = makeMesh(
    'drawer_bay_bezel',
    makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.040 * S, 0.030 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }),
    matDarkMetal
  );
  drawerBezel.position.set(0, L.drawerCenterY, L.pedD * 0.5 + 0.002 * S);
  animGroup.add(drawerBezel);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.pedD * 0.5 + 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'archive_drawer_box',
    makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.012 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
    matPedestal
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh(
    'archive_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
    matPedestal
  );
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh(
    'archive_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.022 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Rolled provenance scroll resting inside the drawer cavity
  const scrollLen = L.drawerW * 0.68;
  const rScroll = 0.022 * S;
  const scrollGeo = makeLatheProfile([
    [0, -scrollLen * 0.5],
    [rScroll * 0.85, -scrollLen * 0.5],
    [rScroll, -scrollLen * 0.44],
    [rScroll * 0.96, 0],
    [rScroll, scrollLen * 0.44],
    [rScroll * 0.85, scrollLen * 0.5],
    [0, scrollLen * 0.5]
  ], 12);
  const scrollMesh = makeMesh('archive_provenance_scroll', scrollGeo, matParchment);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.36);
  const scrollRibbon = makeMesh('archive_scroll_ribbon', new THREE.TorusGeometry(rScroll * 1.04, 0.005 * S, 6, 12), matVelvet);
  scrollRibbon.rotation.y = Math.PI * 0.5;
  scrollRibbon.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.36);
  drawerOff.add(scrollMesh, scrollRibbon);
  scrollGeo.dispose();

  // ---- 4. Rear Curator Service Bay & Outward-Swinging Door (-Z Face) ----
  const rearBay = markNamedPart(makeMesh(
    'plinth_rear_service_bay',
    makeRecessedPanel(L.doorW + 0.044 * S, L.doorH + 0.044 * S, 0.046 * S, 0.022 * S, 0.036 * S, 0.006 * S, { upAxis: '-z' }),
    matDarkMetal
  ));
  rearBay.position.set(0, L.doorCenterY, -L.pedD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);

  // Climate-control hygrometer gauge mounted inside rear bay
  const rGauge = 0.052 * S;
  const gaugeBezel = makeMesh(
    'rear_climate_gauge_bezel',
    makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.018 * S], [rGauge * 0.86, 0.022 * S], [0, 0.022 * S]], 16),
    matBrass
  );
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.position.set(0, L.doorCenterY + L.doorH * 0.14, -L.pedD * 0.5 + 0.008 * S);
  animGroup.add(gaugeBezel);

  const matGaugeDecal = makeCanvasDecal('mat_rear_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F2E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#343A42';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2E7D5B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, -Math.PI * 0.8, -Math.PI * 0.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.45, cy - r * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = '#241B12';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('48% RH', cx, cy + r * 0.46, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });

  mountSurfaceDecal('rear_climate_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.65, rGauge * 1.65], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear service door hinged at +X edge on -Z face -> +Y rotation swings OUTWARD toward -Z
  const rearDoorHingeX = L.doorW * 0.5;
  const rearDoorZ = -L.pedD * 0.5 - 0.024 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [rearDoorHingeX, L.doorCenterY, rearDoorZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.45, 0] });

  const rearDoorPanel = markNamedPart(makeMesh(
    'plinth_rear_door_panel',
    makeRecessedPanel(L.doorW, L.doorH, 0.022 * S, 0.028 * S, 0.009 * S, 0.005 * S, { upAxis: '-z' }),
    matPedestal
  ));
  rearDoorPanel.position.set(-L.doorW * 0.5, 0, -0.008 * S);
  const rearDoorKnob = makeMesh('plinth_rear_door_knob', new THREE.SphereGeometry(0.015 * S, 10, 8), matBrass);
  rearDoorKnob.position.set(-L.doorW + 0.048 * S, 0, -0.028 * S);
  const rearKeyPlate = makeMesh('plinth_rear_keyplate', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.6)), matBrass);
  rearKeyPlate.position.set(-L.doorW + 0.048 * S, -0.056 * S, -0.020 * S);
  doorOff.add(rearDoorPanel, rearDoorKnob, rearKeyPlate);

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 8);
  for (const [hIdx, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const kn = makeMesh(`rear_door_hinge_${hIdx}`, hingeKnuckleGeo, matBrass);
    kn.position.set(0, hy, -0.004 * S);
    doorOff.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // ---- 5. Hero Sculpted Ancient Vase (Amphora) ----
  const rFoot = L.rBelly * 0.56;
  const rStem = L.rBelly * 0.32;
  const rNeck = L.rBelly * 0.34;
  const rRim = L.rBelly * 0.52;
  const vaseGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot * 1.04, L.vaseH * 0.045],
    [rFoot * 0.86, L.vaseH * 0.075],
    [rStem, L.vaseH * 0.14],
    [L.rBelly * 0.68, L.vaseH * 0.28],
    [L.rBelly * 0.96, L.vaseH * 0.44],
    [L.rBelly * 1.00, L.vaseH * 0.56],
    [L.rBelly * 0.88, L.vaseH * 0.68],
    [L.rBelly * 0.54, L.vaseH * 0.76],
    [rNeck, L.vaseH * 0.81],
    [rNeck * 0.96, L.vaseH * 0.90],
    [rRim, L.vaseH * 0.96],
    [rRim * 1.02, L.vaseH * 0.99],
    [rRim * 0.84, L.vaseH],
    [rNeck * 0.72, L.vaseH * 0.95],
    [rNeck * 0.64, L.vaseH * 0.84],
    [0, L.vaseH * 0.82]
  ], 28);
  const vaseMesh = markNamedPart(makeMesh('ancient_vase_body', vaseGeo, matVase));
  vaseMesh.position.set(0, L.riserTopY - 0.006 * S, 0);
  animGroup.add(vaseMesh);
  vaseGeo.dispose();

  // Sculpted decorative relief bands around belly and shoulder
  const bellyBandGeo = makeLatheProfile([
    [L.rBelly * 0.985, L.vaseH * 0.48],
    [L.rBelly * 1.032, L.vaseH * 0.495],
    [L.rBelly * 1.032, L.vaseH * 0.565],
    [L.rBelly * 0.975, L.vaseH * 0.58]
  ], 28);
  const bellyBand = makeMesh('ancient_vase_belly_band', bellyBandGeo, matVaseBand);
  bellyBand.position.set(0, L.riserTopY - 0.006 * S, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const shoulderRing = makeMesh('ancient_vase_shoulder_ring', new THREE.TorusGeometry(L.rBelly * 0.55, 0.009 * S, 8, 24), matBrass);
  shoulderRing.rotation.x = Math.PI * 0.5;
  shoulderRing.position.set(0, L.riserTopY + L.vaseH * 0.75, 0);
  const lipRing = makeMesh('ancient_vase_lip_ring', new THREE.TorusGeometry(rRim * 0.98, 0.008 * S, 8, 24), matBrass);
  lipRing.rotation.x = Math.PI * 0.5;
  lipRing.position.set(0, L.riserTopY + L.vaseH * 0.975, 0);
  animGroup.add(shoulderRing, lipRing);

  // Decorative ancient medallion crest on front belly
  const matVaseMotif = makeCanvasDecal('mat_vase_motif_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.vaseBand,
      primaryColor: pal.trim,
      accentColor: '#FFF2CC',
      transparentBg: true
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

  const motifSize = L.rBelly * 0.72;
  mountSurfaceDecal('ancient_vase_front_motif', vaseMesh, matVaseMotif, [motifSize, motifSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Twin sculpted S-curve amphora handles
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * (L.rBelly * 0.72), L.riserTopY + L.vaseH * 0.64, 0],
      [sgn * (L.rBelly * 1.16), L.riserTopY + L.vaseH * 0.70, 0],
      [sgn * (L.rBelly * 1.18), L.riserTopY + L.vaseH * 0.85, 0],
      [sgn * (L.rBelly * 0.86), L.riserTopY + L.vaseH * 0.93, 0],
      [sgn * (rNeck * 0.82), L.riserTopY + L.vaseH * 0.87, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.019 * S, 0.018 * S, 0.015 * S, 0.014 * S], 18, 8, {
      profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh(`ancient_vase_handle_${tag}`, handleGeo, matVase));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // Conservation brass cradle clips securing vase foot to velvet riser
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const [cIdx, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
    const clip = makeMesh(`vase_mount_clip_${cIdx}`, clipGeo, matBrass);
    clip.position.set(Math.sin(ang) * (rFoot * 1.02), L.riserTopY + 0.008 * S, Math.cos(ang) * (rFoot * 1.02));
    clip.rotation.y = ang;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // ---- 6. Conditional Glass Vitrine & Museum Spotlight Crown vs Open Velvet Stanchion ----
  if (L.hasGlassVitrine) {
    const vHalfW = L.pedW * 0.5 - 0.018 * S;
    const vHalfD = L.pedD * 0.5 - 0.018 * S;
    const postThick = 0.024 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postThick, L.vitrineH + 0.016 * S, postThick, 0.006 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(sx * vHalfW, L.plinthTopY + L.vitrineH * 0.5, sz * vHalfD);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    const glassSpanW = vHalfW * 2 - postThick - 0.006 * S;
    const glassSpanD = vHalfD * 2 - postThick - 0.006 * S;
    const glassSpanH = L.vitrineH - 0.024 * S;
    const glassThick = 0.008 * S;

    const glassFBGeo = makeRoundedBox(glassSpanW, glassSpanH, glassThick, 0.002 * S, 1, 2.2);
    const glassF = markNamedPart(makeMesh('vitrine_glass_f', glassFBGeo, matGlass, false));
    glassF.position.set(0, L.plinthTopY + L.vitrineH * 0.5, vHalfD);
    const glassB = makeMesh('vitrine_glass_b', glassFBGeo, matGlass, false);
    glassB.position.set(0, L.plinthTopY + L.vitrineH * 0.5, -vHalfD);
    animGroup.add(glassF, glassB);
    glassFBGeo.dispose();

    const glassLRGeo = makeRoundedBox(glassThick, glassSpanH, glassSpanD, 0.002 * S, 1, 2.2);
    const glassL = makeMesh('vitrine_glass_l', glassLRGeo, matGlass, false);
    glassL.position.set(vHalfW, L.plinthTopY + L.vitrineH * 0.5, 0);
    const glassR = makeMesh('vitrine_glass_r', glassLRGeo, matGlass, false);
    glassR.position.set(-vHalfW, L.plinthTopY + L.vitrineH * 0.5, 0);
    animGroup.add(glassL, glassR);
    glassLRGeo.dispose();

    const crownFrame = markNamedPart(makeMesh(
      'vitrine_crown_frame',
      makeRecessedPanel(L.pedW + 0.036 * S, L.crownH, L.pedD + 0.036 * S, 0.048 * S, L.crownH * 0.58, 0.010 * S, { upAxis: '-y' }),
      matPedestal
    ));
    crownFrame.position.set(0, L.vitrineTopY + L.crownH * 0.5 - 0.006 * S, 0);
    const crownBand = makeMesh(
      'vitrine_crown_brass',
      bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.048 * S, 0.018 * S, L.pedD + 0.048 * S, 0.005 * S, 1, 2.6)),
      matBrass
    );
    crownBand.position.set(0, L.vitrineTopY + L.crownH * 0.72, 0);
    animGroup.add(crownFrame, crownBand);

    // Twin overhead museum track spotlights tucked inside the crown recess
    const spotHousingGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.046 * S], [0.020 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const spotLensGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 12);
    for (const [spIdx, sx] of [[1, -L.pedW * 0.24], [2, L.pedW * 0.24]]) {
      const spotGrp = makeOffsetGroup(animGroup, `vitrine_spot_grp_${spIdx}`, {
        pos: [sx, L.vitrineTopY - 0.014 * S, L.pedD * 0.22],
        rot: [0.34, 0, sx > 0 ? 0.24 : -0.24]
      });
      const housing = makeMesh(`vitrine_spot_housing_${spIdx}`, spotHousingGeo, matDarkMetal);
      const lens = makeMesh(`vitrine_spot_lens_${spIdx}`, spotLensGeo, matGlow, false);
      lens.position.set(0, -0.002 * S, 0);
      spotGrp.add(housing, lens);
    }
    spotHousingGeo.dispose();
    spotLensGeo.dispose();
  } else {
    // Open-air gallery silhouette: 4 brass corner gallery finials + draped velvet barrier cords
    const postH = 0.16 * S;
    const pHalfW = L.pedW * 0.5 - 0.024 * S;
    const pHalfD = L.pedD * 0.5 - 0.024 * S;
    const finialGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.014 * S, 0.024 * S], [0.011 * S, postH * 0.76],
      [0.020 * S, postH * 0.88], [0.016 * S, postH], [0, postH]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fin = makeMesh(`open_plinth_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        fin.position.set(sx * pHalfW, L.plinthTopY - 0.006 * S, sz * pHalfD);
        animGroup.add(fin);
      }
    }
    finialGeo.dispose();

    const cordY = L.plinthTopY + postH * 0.76;
    const sagY = cordY - 0.042 * S;
    const cordSegments = [
      ['f', [-pHalfW, cordY, pHalfD], [0, sagY, pHalfD], [pHalfW, cordY, pHalfD]],
      ['b', [-pHalfW, cordY, -pHalfD], [0, sagY, -pHalfD], [pHalfW, cordY, -pHalfD]],
      ['l', [pHalfW, cordY, -pHalfD], [pHalfW, sagY, 0], [pHalfW, cordY, pHalfD]],
      ['r', [-pHalfW, cordY, -pHalfD], [-pHalfW, sagY, 0], [-pHalfW, cordY, pHalfD]]
    ];
    for (const [cTag, p0, p1, p2] of cordSegments) {
      const cordGeo = makeTaperedTube([p0, p1, p2], 0.010 * S, 12, 8);
      const cordMesh = makeMesh(`open_plinth_velvet_cord_${cTag}`, cordGeo, matVelvet);
      animGroup.add(cordMesh);
      cordGeo.dispose();
    }

    // Subtle brass uplight puck tucked behind the riser for night_or_state glow
    const uplightBase = makeMesh('open_plinth_uplight_base', new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.018 * S, 12), matDarkMetal);
    uplightBase.position.set(0, L.plinthTopY + L.deckH + 0.005 * S, L.rRiser * 1.24);
    const uplightLens = makeMesh('open_plinth_uplight_lens', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.006 * S, 12), matGlow, false);
    uplightLens.position.set(0, L.plinthTopY + L.deckH + 0.015 * S, L.rRiser * 1.24);
    animGroup.add(uplightBase, uplightLens);
  }

  // ---- 7. Sockets & Analytical Collider ----
  addSocket('tabletop_center', animGroup, [0, L.riserTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.14, -L.drawerD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasGlassVitrine ? L.vitrineTopY + L.crownH : L.riserTopY + L.vaseH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_museum_display',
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