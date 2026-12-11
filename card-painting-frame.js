// Asset: card_painting_frame | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Collectible gallery card painting frame with hinged glazed display bezel,
// procedural 512px card artwork, rear easel buttress, and optional museum picture lamp.

export const meta = {
  id: 'card_painting_frame',
  name: 'Card Painting Frame',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_display_case', 'gallery_showcase', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'painting', 'frame', 'card', 'collectible', 'art', 'display'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed frame bay for swapping collectible card paintings or relic plaques',
    top_stack: 'Top center of frame crown for mounting gallery tags or small decorative ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_mahogany',
      options: ['gilded_mahogany', 'obsidian_gallery', 'ivory_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.05
    },
    hasPictureLamp: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Mahogany Card Frame',
      values: { colorway: 'gilded_mahogany', accentColor: '', frameWidth: 0.76, hasPictureLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Atelier Frame',
      values: { colorway: 'ivory_atelier', accentColor: '', frameWidth: 0.58, hasPictureLamp: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Showcase',
      values: { colorway: 'gilded_mahogany', accentColor: '', frameWidth: 0.98, hasPictureLamp: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Museum Spotlight',
      values: { colorway: 'obsidian_gallery', accentColor: '#FF9E2C', frameWidth: 0.82, hasPictureLamp: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Gallery Frame',
      values: { colorway: 'ivory_atelier', accentColor: '#00E5FF', frameWidth: 0.88, hasPictureLamp: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gallery_display_pedestal',
    'antique_wall_sconce',
    'collectible_card_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_mahogany', 'obsidian_gallery', 'ivory_atelier'], 'gilded_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.58, 0.98, 0.76);
  const hasPictureLamp = options.hasPictureLamp !== undefined ? Boolean(options.hasPictureLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasPictureLamp, openAmount, nightMode, scale: S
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
    gilded_mahogany:  { wood: '#6E3B26', darkWood: '#4A2618', brass: '#D4A24C', iron: '#363C46', velvet: '#6B2230', cardBase: '#F5E9D3', glow: '#FF9E2C', gem: '#FF3B6B' },
    obsidian_gallery: { wood: '#2B303A', darkWood: '#1D2028', brass: '#C8A458', iron: '#4B5462', velvet: '#243B55', cardBase: '#E9EEF5', glow: '#FFF0B8', gem: '#00E5FF' },
    ivory_atelier:    { wood: '#E2D6C3', darkWood: '#B8A892', brass: '#CFA052', iron: '#525964', velvet: '#345B4D', cardBase: '#FFF8EC', glow: '#FFD479', gem: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);
  const gemHex = resolveHex(accentColor, pal.gem);

  const frameW = frameWidth * S;
  const frameH = frameWidth * 1.36 * S;
  const frameD = 0.096 * S;
  const borderW = 0.072 * S;
  const recessDepth = 0.044 * S;
  const innerW = frameW - borderW * 2;
  const innerH = frameH - borderW * 2;
  const footH = 0.024 * S;
  const plinthLowH = 0.044 * S;
  const plinthTopH = 0.032 * S;
  const plinthH = footH + plinthLowH + plinthTopH - 0.004 * S;
  const plinthW = frameW + 0.14 * S;
  const plinthD = 0.30 * S;
  const frameCenterY = plinthH + frameH * 0.5 - 0.008 * S;
  const cavityBackZ = frameD * 0.5 - recessDepth;
  const cardW = innerW - 0.074 * S;
  const cardH = innerH - 0.092 * S;
  const bezelW = 0.046 * S;
  const bezelD = 0.022 * S;

  const L = strictLayout({
    S, frameW, frameH, frameD, borderW, recessDepth, innerW, innerH,
    footH, plinthLowH, plinthTopH, plinthH, plinthW, plinthD,
    frameCenterY, cavityBackZ, cardW, cardH, bezelW, bezelD,
    smooth: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matDarkWood = makeMat('mat_frame_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
  const matBrass = makeMat('mat_frame_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matVelvet = makeMat('mat_frame_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matCardStock = makeMat('mat_card_stock', 'primary_surface', { color: pal.cardBase, roughness: 0.54, metalness: 0.04 });
  const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_card_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    const gmHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_dark_wood) matByName.mat_frame_dark_wood.color.set(p.darkWood);
    if (matByName.mat_frame_brass) matByName.mat_frame_brass.color.set(p.brass);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_frame_velvet) matByName.mat_frame_velvet.color.set(p.velvet);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.cardBase);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
    if (matByName.mat_card_gem) {
      matByName.mat_card_gem.color.set(gmHex);
      setDayEmissive(matByName.mat_card_gem, gmHex, 0.15);
      setNightEmissive(matByName.mat_card_gem, gmHex, 1.15);
    }
  });

  // 1. Stepped Gallery Cradle Plinth & Turned Brass Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, L.footH * 0.45], [0.020 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.012 * S, 2, L.smooth));
  const plinthBase = markNamedPart(makeMesh('frame_plinth_base', plinthLowGeo, matDarkWood));
  plinthBase.position.set(0, L.footH + L.plinthLowH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthBase);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.072 * S, L.plinthTopH, L.plinthD - 0.096 * S, 0.010 * S, 2, L.smooth));
  const plinthTier = markNamedPart(makeMesh('frame_plinth_tier', plinthTopGeo, matWood));
  plinthTier.position.set(0, L.footH + L.plinthLowH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTier);
  plinthTopGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.030 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
  mountOnBounds(plaqueMesh, plinthBase, '+z', 0.002 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERIES I · ARCANA CARD', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });
  mountSurfaceDecal('plinth_nameplate_text', plaqueMesh, matPlaqueDecal, [0.215 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 2. Primary Recessed Shadow-Box Frame Body
  const bodyGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.borderW, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const frameBody = markNamedPart(makeMesh('frame_main_body', bodyGeo, matWood));
  frameBody.position.set(0, L.frameCenterY, 0);
  animGroup.add(frameBody);
  bodyGeo.dispose();

  // Outer stepped gilded crown molding around frame sides
  const sideMoldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.frameH - 0.024 * S, L.frameD - 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const molding = makeMesh(`frame_side_molding_${sx > 0 ? 'l' : 'r'}`, sideMoldingGeo, matBrass);
    molding.position.set(sx * (L.frameW * 0.5 + 0.004 * S), L.frameCenterY, -0.004 * S);
    animGroup.add(molding);
  }
  sideMoldingGeo.dispose();

  const crownMoldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.036 * S, 0.026 * S, L.frameD + 0.012 * S, 0.008 * S, 2, 2.5));
  const crownMolding = markNamedPart(makeMesh('frame_crown_molding', crownMoldingGeo, matDarkWood));
  crownMolding.position.set(0, L.frameCenterY + L.frameH * 0.5 + 0.006 * S, 0);
  animGroup.add(crownMolding);
  crownMoldingGeo.dispose();

  // 3. Recessed Velvet Mat, Gilded Fillet & Collectible Card Painting Slab
  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  const velvetMatMesh = markNamedPart(makeMesh('frame_velvet_mat', velvetGeo, matVelvet));
  velvetMatMesh.position.set(0, L.frameCenterY, L.cavityBackZ + 0.006 * S);
  animGroup.add(velvetMatMesh);
  velvetGeo.dispose();

  const cardY = L.frameCenterY + 0.012 * S;
  const cardGeo = makeRoundedBox(L.cardW, L.cardH, 0.012 * S, 0.006 * S, 2, 2.4);
  const cardSlab = markNamedPart(makeMesh('card_painting_canvas', cardGeo, matCardStock));
  cardSlab.position.set(0, cardY, L.cavityBackZ + 0.016 * S);
  animGroup.add(cardSlab);
  cardGeo.dispose();

  // Inner gilded fillet bars bordering the card slab
  const filletHGeo = makeRoundedBox(L.cardW + 0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const filletVGeo = makeRoundedBox(0.014 * S, L.cardH + 0.002 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const sy of [-1, 1]) {
    const fh = makeMesh(`card_fillet_${sy > 0 ? 'top' : 'bot'}`, filletHGeo, matBrass);
    fh.position.set(0, cardY + sy * (L.cardH * 0.5 + 0.006 * S), L.cavityBackZ + 0.017 * S);
    animGroup.add(fh);
  }
  for (const sx of [-1, 1]) {
    const fv = makeMesh(`card_fillet_${sx > 0 ? 'l' : 'r'}`, filletVGeo, matBrass);
    fv.position.set(sx * (L.cardW * 0.5 + 0.006 * S), cardY, L.cavityBackZ + 0.017 * S);
    animGroup.add(fv);
  }
  filletHGeo.dispose();
  filletVGeo.dispose();

  // 512x512 Procedural Collectible Card Painting Artwork
  const matArtDecal = makeCanvasDecal('mat_card_painting_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EBDA';
    ctx2d.fillRect(0, 0, w, h);

    // Outer card gold frame
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#7E5422';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Painting viewport
    const px = 40, py = 44, pw = w - 80, ph = h - 148;
    const sky = ctx2d.createLinearGradient(0, py, 0, py + ph);
    sky.addColorStop(0.0, '#1B2D4E');
    sky.addColorStop(0.45, '#53456E');
    sky.addColorStop(0.75, '#D97B59');
    sky.addColorStop(1.0, '#F6C67A');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(px, py, pw, ph);

    // Radiant sun / moon disc
    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, py + ph * 0.34, 54, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(255, 224, 130, 0.55)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, py + ph * 0.34, 70, 0, Math.PI * 2);
    ctx2d.stroke();

    // Distant mountain range
    ctx2d.fillStyle = '#383A5C';
    ctx2d.beginPath();
    ctx2d.moveTo(px, py + ph * 0.72);
    ctx2d.lineTo(px + pw * 0.24, py + ph * 0.44);
    ctx2d.lineTo(px + pw * 0.48, py + ph * 0.64);
    ctx2d.lineTo(px + pw * 0.74, py + ph * 0.38);
    ctx2d.lineTo(px + pw, py + ph * 0.66);
    ctx2d.lineTo(px + pw, py + ph);
    ctx2d.lineTo(px, py + ph);
    ctx2d.closePath();
    ctx2d.fill();

    // Foreground cliff silhouettes
    ctx2d.fillStyle = '#1E2538';
    ctx2d.beginPath();
    ctx2d.moveTo(px, py + ph * 0.78);
    ctx2d.lineTo(px + pw * 0.34, py + ph * 0.62);
    ctx2d.lineTo(px + pw * 0.62, py + ph * 0.80);
    ctx2d.lineTo(px + pw, py + ph * 0.68);
    ctx2d.lineTo(px + pw, py + ph);
    ctx2d.lineTo(px, py + ph);
    ctx2d.closePath();
    ctx2d.fill();

    // Golden lake reflection
    const waterY = py + ph * 0.78;
    ctx2d.fillStyle = '#253D5B';
    ctx2d.fillRect(px, waterY, pw, py + ph - waterY);
    ctx2d.fillStyle = '#F7C96E';
    for (let i = 0; i < 5; i++) {
      const rw = 84 - i * 14;
      ctx2d.fillRect(w * 0.5 - rw * 0.5, waterY + 10 + i * 11, rw, 5);
    }

    // Inner painting rim
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(px, py, pw, ph);

    // Bottom collectible card caption plate
    ctx2d.fillStyle = '#2A211B';
    ctx2d.fillRect(px, py + ph + 14, pw, 64);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(px, py + ph + 14, pw, 64);
    ctx2d.fillStyle = '#F6DE9B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLSTICE PEAK', w * 0.5, py + ph + 46, pw - 28);

    // Corner suit diamonds
    ctx2d.fillStyle = '#C93B4B';
    for (const [cx, cy] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 10);
      ctx2d.lineTo(cx + 8, cy);
      ctx2d.lineTo(cx, cy + 10);
      ctx2d.lineTo(cx - 8, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.06, transparent: false });

  mountSurfaceDecal('card_painting_art', cardSlab, matArtDecal, [L.cardW * 0.94, L.cardH * 0.94], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 4. Hinged Front Glazed Display Bezel (Zeroed door_l_pivot, swings outward +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.frameW * 0.5, L.frameCenterY, L.frameD * 0.5 + 0.004 * S
  ], {
    role: 'display_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.48, 0]
  });

  const bezelCenterX = L.frameW * 0.5;
  const bezelZ = L.bezelD * 0.5;
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.bezelW, L.bezelD, 0.008 * S, 2, L.smooth));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW, L.frameH - L.bezelW * 2 + 0.006 * S, L.bezelD - 0.004 * S, 0.007 * S, 2, L.smooth));

  const bezelTop = markNamedPart(makeMesh('door_bezel_top', railHGeo, matBrass));
  bezelTop.position.set(bezelCenterX, L.frameH * 0.5 - L.bezelW * 0.5, bezelZ);
  const bezelBot = markNamedPart(makeMesh('door_bezel_bot', railHGeo, matBrass));
  bezelBot.position.set(bezelCenterX, -L.frameH * 0.5 + L.bezelW * 0.5, bezelZ);
  const bezelLeft = makeMesh('door_bezel_l', railVGeo, matBrass);
  bezelLeft.position.set(L.bezelW * 0.5, 0, bezelZ);
  const bezelRight = makeMesh('door_bezel_r', railVGeo, matBrass);
  bezelRight.position.set(L.frameW - L.bezelW * 0.5, 0, bezelZ);
  doorOffset.add(bezelTop, bezelBot, bezelLeft, bezelRight);
  railHGeo.dispose();
  railVGeo.dispose();

  // Corner sculpted filigree shields + localized rarity gems
  const cornerShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.030 * S, 0.030 * S], [0.030 * S, 0.030 * S], [0.036 * S, 0], [0, -0.036 * S], [-0.036 * S, 0]
  ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rGem = 0.012 * S;
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));

  for (const [ci, cx, cy] of [
    ['tl', L.bezelW * 0.55, L.frameH * 0.5 - L.bezelW * 0.55],
    ['tr', L.frameW - L.bezelW * 0.55, L.frameH * 0.5 - L.bezelW * 0.55],
    ['bl', L.bezelW * 0.55, -L.frameH * 0.5 + L.bezelW * 0.55],
    ['br', L.frameW - L.bezelW * 0.55, -L.frameH * 0.5 + L.bezelW * 0.55]
  ]) {
    const shield = makeMesh(`door_corner_${ci}`, cornerShieldGeo, matBrass);
    shield.position.set(cx, cy, L.bezelD + 0.002 * S);
    const gem = makeMesh(`door_gem_${ci}`, gemGeo, matGem, false);
    gem.position.set(cx, cy, L.bezelD + 0.011 * S);
    doorOffset.add(shield, gem);
  }
  cornerShieldGeo.dispose();
  gemGeo.dispose();

  // Barrel hinges & magnetic brass side clasp
  const rHinge = 0.011 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.028 * S], [rHinge, -0.028 * S], [rHinge, 0.028 * S], [0, 0.028 * S]
  ], 8);
  for (const [hi, hy] of [['top', L.frameH * 0.28], ['bot', -L.frameH * 0.28]]) {
    const hinge = makeMesh(`door_hinge_${hi}`, hingeGeo, matIron);
    hinge.position.set(0, hy, 0.004 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const doorClasp = markNamedPart(makeMesh('door_brass_clasp', claspGeo, matBrass));
  doorClasp.position.set(L.frameW + 0.004 * S, 0, bezelZ);
  doorOffset.add(doorClasp);
  claspGeo.dispose();

  // FrontSide Museum Display Glass
  const glassGeo = makeRoundedBox(L.innerW + 0.020 * S, L.innerH + 0.020 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const glassMesh = markNamedPart(makeMesh('door_museum_glass', glassGeo, matGlass, false));
  glassMesh.position.set(bezelCenterX, 0, bezelZ - 0.002 * S);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // 5. Optional Museum Brass Picture Lamp (Structure Knob)
  if (hasPictureLamp) {
    const lampBaseY = L.frameCenterY + L.frameH * 0.5 + 0.018 * S;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.056 * S, 0.007 * S, 2, 2.5));
    const lampSaddle = markNamedPart(makeMesh('lamp_mount_saddle', saddleGeo, matBrass));
    lampSaddle.position.set(0, lampBaseY + 0.008 * S, -0.008 * S);
    animGroup.add(lampSaddle);
    saddleGeo.dispose();

    const lampHeadY = lampBaseY + 0.115 * S;
    const lampHeadZ = L.frameD * 0.5 + 0.165 * S;
    for (const sx of [-1, 1]) {
      const armX = sx * 0.062 * S;
      const armGeo = makeTaperedTube([
        [armX, lampBaseY + 0.010 * S, -0.008 * S],
        [armX, lampBaseY + 0.110 * S, 0.020 * S],
        [armX, lampHeadY + 0.026 * S, lampHeadZ * 0.65],
        [armX, lampHeadY + 0.006 * S, lampHeadZ]
      ], 0.0085 * S, 12, 8);
      const arm = makeMesh(`lamp_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodLen = Math.min(L.frameW * 0.56, 0.44 * S);
    const rShade = 0.024 * S;
    const hoodGeo = makeLatheProfile([
      [0, -hoodLen * 0.5], [rShade * 0.72, -hoodLen * 0.5],
      [rShade, -hoodLen * 0.42], [rShade, hoodLen * 0.42],
      [rShade * 0.72, hoodLen * 0.5], [0, hoodLen * 0.5]
    ], 12);
    const lampHood = markNamedPart(makeMesh('lamp_reflector_hood', hoodGeo, matBrass));
    lampHood.rotation.z = Math.PI * 0.5;
    lampHood.position.set(0, lampHeadY, lampHeadZ);
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const bulbGeo = makeRoundedBox(hoodLen * 0.84, 0.014 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    const lampBulb = markNamedPart(makeMesh('lamp_diffuser_bulb', bulbGeo, matGlow, false));
    lampBulb.position.set(0, lampHeadY - rShade * 0.72, lampHeadZ - 0.004 * S);
    animGroup.add(lampBulb);
    bulbGeo.dispose();
  }

  // 6. Back 3/4 Gallery Details: Dust Cover, Turn-Buttons, Hanging Wire & Easel Buttress
  const backPanelGeo = makeRoundedBox(L.innerW + 0.036 * S, L.innerH + 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const backPanel = markNamedPart(makeMesh('frame_back_panel', backPanelGeo, matDarkWood));
  backPanel.position.set(0, L.frameCenterY, -L.frameD * 0.5 - 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const clip = makeMesh(`back_turn_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matIron);
      clip.position.set(sx * (L.innerW * 0.5 + 0.012 * S), L.frameCenterY + sy * (L.innerH * 0.34), -L.frameD * 0.5 - 0.012 * S);
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  const wireY = L.frameCenterY + L.frameH * 0.24;
  const wireZ = -L.frameD * 0.5 - 0.016 * S;
  const rWire = 0.0045 * S;
  const wireGeo = makeTaperedTube([
    [-L.innerW * 0.42, wireY, wireZ],
    [-L.innerW * 0.20, wireY + 0.045 * S, wireZ - 0.008 * S],
    [0, wireY + 0.062 * S, wireZ - 0.010 * S],
    [L.innerW * 0.20, wireY + 0.045 * S, wireZ - 0.008 * S],
    [L.innerW * 0.42, wireY, wireZ]
  ], rWire, 14, 6);
  const hangingWire = makeMesh('back_hanging_wire', wireGeo, matIron);
  animGroup.add(hangingWire);
  wireGeo.dispose();

  // Rear A-frame easel buttress struts anchored cleanly into plinth & frame back
  const strutX = L.frameW * 0.30;
  const strutTopY = L.frameCenterY + L.frameH * 0.14;
  const strutBotY = L.footH + L.plinthLowH * 0.85;
  const strutBotZ = -L.plinthD * 0.5 + 0.036 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_easel_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * strutX, strutTopY, -L.frameD * 0.5 + 0.005 * S],
      [sx * strutX, strutBotY, strutBotZ],
      0.016 * S,
      matDarkWood,
      { parent: animGroup, embed: 0.014 * S }
    );
  }
  makeStrutBetween(
    'rear_easel_crossbar',
    [-strutX, L.plinthH + L.frameH * 0.22, -L.plinthD * 0.33],
    [strutX, L.plinthH + L.frameH * 0.22, -L.plinthD * 0.33],
    0.011 * S,
    matBrass,
    { parent: animGroup, embed: 0.012 * S }
  );

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, cardY, L.cavityBackZ + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameCenterY + L.frameH * 0.5 + 0.019 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_card_frame_main',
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