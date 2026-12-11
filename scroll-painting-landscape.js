// Asset: scroll_painting_landscape | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Traditional East Asian Shan Shui hanging landscape scroll painting with carved display stand & museum lamp.

export const meta = {
  id: 'scroll_painting_landscape',
  name: 'Landscape Scroll Painting',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'wall_art_display', 'gallery_exhibit', 'customizable_colorway'],
  sceneTags: ['scroll', 'painting', 'landscape', 'museum', 'gallery', 'east_asian', 'ink_wash', 'art'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Front viewing anchor facing +Z for museum visitor or showcase alignment',
    wall_mount: 'Rear hanging anchor on -Z for flush gallery wall mounting',
    top_stack: 'Top center beam anchor for optional gallery signage or ornamental finial'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'jade_ink',
      options: ['jade_ink', 'imperial_gold', 'autumn_vermilion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scrollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGalleryLamp: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Jade Ink Gallery Scroll',
      values: { colorway: 'jade_ink', accentColor: '', scrollWidth: 0.74, hasDisplayStand: true, hasGalleryLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Scroll',
      values: { colorway: 'jade_ink', accentColor: '', scrollWidth: 0.56, hasDisplayStand: false, hasGalleryLamp: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Exhibit',
      values: { colorway: 'imperial_gold', accentColor: '', scrollWidth: 0.96, hasDisplayStand: true, hasGalleryLamp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Gallery Showcase',
      values: { colorway: 'imperial_gold', accentColor: '#FF9E2C', scrollWidth: 0.78, hasDisplayStand: true, hasGalleryLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Autumn Lit Wall Scroll',
      values: { colorway: 'autumn_vermilion', accentColor: '#FF9E2C', scrollWidth: 0.84, hasDisplayStand: false, hasGalleryLamp: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carved_rosewood_pedestal',
    'porcelain_landscape_vase',
    'museum_velvet_stanchion',
    'calligraphy_brush_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['jade_ink', 'imperial_gold', 'autumn_vermilion'], 'jade_ink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scrollWidth = clamp(options.scrollWidth, 0.56, 0.96, 0.74);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasGalleryLamp = options.hasGalleryLamp !== undefined ? Boolean(options.hasGalleryLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, scrollWidth, hasDisplayStand, hasGalleryLamp, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    jade_ink: {
      wood: '#5C3A24', silk: '#D8CFB8', trim: '#8F9B87', paper: '#F1E7D2',
      brass: '#D4A24C', jade: '#3D7A63', tassel: '#9E322F', glow: '#FFAD42'
    },
    imperial_gold: {
      wood: '#4A2B1B', silk: '#DFC793', trim: '#B88D3E', paper: '#F4EAD4',
      brass: '#E0B24C', jade: '#2F6E5B', tassel: '#B52B2B', glow: '#FF9E2C'
    },
    autumn_vermilion: {
      wood: '#3E2723', silk: '#D9C2A8', trim: '#A64638', paper: '#F2E5CE',
      brass: '#C99642', jade: '#B84435', tassel: '#7A2422', glow: '#FF8A3D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.jade_ink;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const scrollW = scrollWidth * S;
  const scrollH = scrollW * 1.62;
  const scrollThick = 0.016 * S;
  const scrollBotY = hasDisplayStand ? 0.42 * S : 0.22 * S;
  const scrollCenterY = scrollBotY + scrollH * 0.5;
  const scrollTopY = scrollBotY + scrollH;
  const artW = scrollW * 0.78;
  const artH = scrollH * 0.64;
  const artCenterY = scrollCenterY + scrollH * 0.03;
  const borderW = 0.018 * S;
  const rStave = 0.018 * S;
  const rRoller = 0.030 * S;
  const rCord = 0.0055 * S;
  const cordApexY = scrollTopY + 0.16 * S;
  const standPostX = scrollW * 0.5 + 0.115 * S;
  const standH = cordApexY + 0.085 * S;
  const standZ = -0.014 * S;
  const rPost = 0.024 * S;
  const lampAnchorY = hasDisplayStand ? (standH - 0.032 * S) : (scrollTopY + 0.004 * S);
  const lampAnchorZ = hasDisplayStand ? standZ : 0;
  const rHood = 0.022 * S;

  const L = strictLayout({
    S, scrollW, scrollH, scrollThick, scrollBotY, scrollCenterY, scrollTopY,
    artW, artH, artCenterY, borderW, rStave, rRoller, rCord, cordApexY,
    standPostX, standH, standZ, rPost, lampAnchorY, lampAnchorZ, rHood
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03 });
  const matSilk = makeMat('mat_scroll_silk', 'cloth_accent', { color: pal.silk, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
  const matTrim = makeMat('mat_scroll_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
  const matPaper = makeMat('mat_scroll_paper', 'primary_surface', { color: pal.paper, roughness: 0.88, metalness: 0.0 });
  const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matJade = makeMat('mat_scroll_jade', 'stone_mineral', { color: pal.jade, roughness: 0.16, metalness: 0.08 });
  const matTassel = makeMat('mat_scroll_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matLandscapeDecal = makeCanvasDecal('mat_scroll_landscape_decal', (ctx, w, h) => {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#F5ECD8');
    bgGrad.addColorStop(0.55, '#EFE2C6');
    bgGrad.addColorStop(1, '#E5D3B0');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(214, 152, 86, 0.26)';
    ctx.beginPath();
    ctx.arc(w * 0.68, h * 0.18, w * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(222, 118, 72, 0.42)';
    ctx.beginPath();
    ctx.arc(w * 0.68, h * 0.18, w * 0.068, 0, Math.PI * 2);
    ctx.fill();

    // Distant misty peaks
    ctx.fillStyle = 'rgba(98, 122, 124, 0.42)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.46);
    ctx.quadraticCurveTo(w * 0.18, h * 0.22, w * 0.36, h * 0.37);
    ctx.quadraticCurveTo(w * 0.56, h * 0.18, w * 0.74, h * 0.34);
    ctx.quadraticCurveTo(w * 0.88, h * 0.25, w, h * 0.40);
    ctx.lineTo(w, h * 0.58);
    ctx.lineTo(0, h * 0.58);
    ctx.closePath();
    ctx.fill();

    // Mid-ground layered emerald-ink mountains
    const midGrad = ctx.createLinearGradient(0, h * 0.30, 0, h * 0.66);
    midGrad.addColorStop(0, 'rgba(42, 68, 66, 0.86)');
    midGrad.addColorStop(0.65, 'rgba(68, 96, 86, 0.52)');
    midGrad.addColorStop(1, 'rgba(238, 224, 196, 0.05)');
    ctx.fillStyle = midGrad;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.56);
    ctx.quadraticCurveTo(w * 0.24, h * 0.31, w * 0.46, h * 0.52);
    ctx.quadraticCurveTo(w * 0.68, h * 0.28, w * 0.90, h * 0.49);
    ctx.lineTo(w, h * 0.46);
    ctx.lineTo(w, h * 0.68);
    ctx.lineTo(0, h * 0.68);
    ctx.closePath();
    ctx.fill();

    // Valley mist band
    const mistGrad = ctx.createLinearGradient(0, h * 0.50, 0, h * 0.65);
    mistGrad.addColorStop(0, 'rgba(244, 235, 214, 0.0)');
    mistGrad.addColorStop(0.5, 'rgba(244, 235, 214, 0.78)');
    mistGrad.addColorStop(1, 'rgba(244, 235, 214, 0.0)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, h * 0.50, w, h * 0.16);

    // Winding river
    ctx.fillStyle = 'rgba(132, 162, 164, 0.35)';
    ctx.beginPath();
    ctx.moveTo(w * 0.42, h * 0.58);
    ctx.quadraticCurveTo(w * 0.22, h * 0.72, w * 0.62, h * 0.84);
    ctx.quadraticCurveTo(w * 0.38, h * 0.92, w * 0.12, h);
    ctx.lineTo(w * 0.72, h);
    ctx.quadraticCurveTo(w * 0.82, h * 0.82, w * 0.52, h * 0.70);
    ctx.quadraticCurveTo(w * 0.62, h * 0.62, w * 0.54, h * 0.58);
    ctx.closePath();
    ctx.fill();

    // Left rocky promontory & riverside pavilion
    ctx.fillStyle = '#38413E';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.64);
    ctx.quadraticCurveTo(w * 0.28, h * 0.62, w * 0.40, h * 0.72);
    ctx.quadraticCurveTo(w * 0.22, h * 0.78, 0, h * 0.82);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#2B2420';
    ctx.fillRect(w * 0.18, h * 0.605, w * 0.09, h * 0.04);
    ctx.beginPath();
    ctx.moveTo(w * 0.13, h * 0.61);
    ctx.quadraticCurveTo(w * 0.225, h * 0.57, w * 0.32, h * 0.61);
    ctx.lineTo(w * 0.28, h * 0.615);
    ctx.lineTo(w * 0.17, h * 0.615);
    ctx.closePath();
    ctx.fill();

    // Foreground right dark-ink cliff & gnarled pine
    ctx.fillStyle = '#242A2A';
    ctx.beginPath();
    ctx.moveTo(w, h * 0.72);
    ctx.quadraticCurveTo(w * 0.64, h * 0.76, w * 0.56, h * 0.92);
    ctx.lineTo(w * 0.44, h);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#1E2220';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.78, h * 0.82);
    ctx.quadraticCurveTo(w * 0.72, h * 0.70, w * 0.58, h * 0.67);
    ctx.stroke();

    ctx.fillStyle = '#1F3A32';
    for (const [cx, cy, rx, ry] of [
      [0.57, 0.66, 0.11, 0.026], [0.66, 0.69, 0.10, 0.024], [0.76, 0.66, 0.09, 0.022],
      [0.62, 0.63, 0.08, 0.020], [0.72, 0.73, 0.08, 0.020]
    ]) {
      ctx.beginPath();
      ctx.ellipse(w * cx, h * cy, w * rx, h * ry, -0.08, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tiny river sampan boat & water ripples
    ctx.fillStyle = '#2A2520';
    ctx.beginPath();
    ctx.moveTo(w * 0.34, h * 0.855);
    ctx.quadraticCurveTo(w * 0.40, h * 0.872, w * 0.46, h * 0.855);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(42, 54, 58, 0.45)';
    ctx.lineWidth = 2;
    for (const [rx, ry, rw] of [[0.26, 0.88, 0.18], [0.36, 0.91, 0.22], [0.22, 0.94, 0.16]]) {
      ctx.beginPath();
      ctx.moveTo(w * rx, h * ry);
      ctx.lineTo(w * (rx + rw), h * ry);
      ctx.stroke();
    }

    // Calligraphy inscription & crimson artist seal stamp
    ctx.fillStyle = '#2B2926';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(w * 0.11, h * (0.08 + i * 0.028), w * 0.022, h * 0.016);
    }
    ctx.fillStyle = '#B82E26';
    ctx.fillRect(w * 0.098, h * 0.265, w * 0.048, w * 0.048);
    ctx.strokeStyle = '#F5ECD8';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(w * 0.105, h * 0.271, w * 0.034, w * 0.034);

    // Inner ink border
    ctx.strokeStyle = '#5A4A36';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 768, roughness: 0.84, metalness: 0.0, transparent: false });

  const matBackSealDecal = makeCanvasDecal('mat_scroll_back_seal', (ctx, w, h) => {
    ctx.fillStyle = '#EFE3C8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8C6E42';
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#3C3228';
    ctx.font = 'bold 20px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GALLERY ARCHIVE', w * 0.5, h * 0.36, w - 32);
    ctx.fillStyle = '#A83228';
    ctx.font = 'bold 16px serif';
    ctx.fillText('SHAN SHUI · NO. 042', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 112, roughness: 0.82, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.jade_ink;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_scroll_silk) matByName.mat_scroll_silk.color.set(p.silk);
    if (matByName.mat_scroll_trim) matByName.mat_scroll_trim.color.set(p.trim);
    if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.paper);
    if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
    if (matByName.mat_scroll_jade) matByName.mat_scroll_jade.color.set(p.jade);
    if (matByName.mat_scroll_tassel) matByName.mat_scroll_tassel.color.set(p.tassel);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.65);
    }
  });

  // 1. Silk Brocade Scroll Body & Artwork Panel
  const silkGeo = makeRoundedBox(L.scrollW, L.scrollH, L.scrollThick, 0.005 * S, 2, smooth);
  const silkMesh = markNamedPart(makeMesh('scroll_silk_mount', silkGeo, matSilk));
  silkMesh.position.set(0, L.scrollCenterY, 0);
  animGroup.add(silkMesh);
  silkGeo.dispose();

  const artPanelGeo = makeRoundedBox(L.artW, L.artH, 0.008 * S, 0.002 * S, 1, 2.6);
  const artPanel = markNamedPart(makeMesh('scroll_artwork_panel', artPanelGeo, matPaper));
  artPanel.position.set(0, L.artCenterY, L.scrollThick * 0.5 + 0.003 * S);
  animGroup.add(artPanel);
  artPanelGeo.dispose();

  mountSurfaceDecal('scroll_landscape_decal', artPanel, matLandscapeDecal, [L.artW * 0.94, L.artH * 0.95], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Silk Brocade Inner Borders (butted flush around artwork panel, zero coplanar overlap)
  const hBorderGeo = makeRoundedBox(L.artW + L.borderW * 2, L.borderW, 0.008 * S, 0.002 * S, 1, 2.5);
  const vBorderGeo = makeRoundedBox(L.borderW, L.artH, 0.008 * S, 0.002 * S, 1, 2.5);
  for (const [tag, dy] of [['top', L.artH * 0.5 + L.borderW * 0.5], ['bottom', -(L.artH * 0.5 + L.borderW * 0.5)]]) {
    const hb = makeMesh(`scroll_border_${tag}`, hBorderGeo, matTrim);
    hb.position.set(0, L.artCenterY + dy, L.scrollThick * 0.5 + 0.003 * S);
    animGroup.add(hb);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const vb = makeMesh(`scroll_border_${tag}`, vBorderGeo, matTrim);
    vb.position.set(sx * (L.artW * 0.5 + L.borderW * 0.5), L.artCenterY, L.scrollThick * 0.5 + 0.003 * S);
    animGroup.add(vb);
  }
  hBorderGeo.dispose();
  vBorderGeo.dispose();

  // Traditional Wind-Ribbons (Jingyan) on Upper Silk Band
  const topBandH = L.scrollTopY - (L.artCenterY + L.artH * 0.5 + L.borderW);
  const ribbonH = Math.max(0.06 * S, topBandH * 0.74);
  const ribbonGeo = makeRoundedBox(0.026 * S, ribbonH, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`scroll_ribbon_${tag}`, ribbonGeo, matTrim);
    rib.position.set(sx * L.scrollW * 0.21, L.scrollTopY - L.rStave * 0.5 - ribbonH * 0.5, L.scrollThick * 0.5 + 0.003 * S);
    animGroup.add(rib);
  }
  ribbonGeo.dispose();

  // 2. Top Wooden Stave, Turned End Caps, Braided Hanging Cord & Hook
  const staveLen = L.scrollW + 0.044 * S;
  const staveGeo = makeLatheProfile([
    [0, -staveLen * 0.5], [L.rStave, -staveLen * 0.5], [L.rStave, staveLen * 0.5], [0, staveLen * 0.5]
  ], 14);
  const topStave = markNamedPart(makeMesh('scroll_top_stave', staveGeo, matWood));
  topStave.rotation.z = -Math.PI * 0.5;
  topStave.position.set(0, L.scrollTopY, 0);
  animGroup.add(topStave);
  staveGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStave * 1.12, 0], [L.rStave * 1.18, 0.012 * S], [L.rStave * 0.92, 0.026 * S], [0, 0.030 * S]
  ], 12));
  const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`scroll_top_cap_${tag}`, topCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * staveLen * 0.5, L.scrollTopY, 0);
    animGroup.add(cap);

    const eyelet = makeMesh(`scroll_cord_ring_${tag}`, eyeletGeo, matBrass);
    eyelet.position.set(sx * L.scrollW * 0.28, L.scrollTopY + L.rStave * 0.95, 0);
    animGroup.add(eyelet);
  }
  topCapGeo.dispose();
  eyeletGeo.dispose();

  const cordPts = [
    [-L.scrollW * 0.28, L.scrollTopY + L.rStave * 0.95, 0],
    [-L.scrollW * 0.15, L.scrollTopY + 0.105 * S, 0],
    [0, L.cordApexY, 0],
    [L.scrollW * 0.15, L.scrollTopY + 0.105 * S, 0],
    [L.scrollW * 0.28, L.scrollTopY + L.rStave * 0.95, 0]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 20, 8, { profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('scroll_hanging_cord', cordGeo, matTassel));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.014 * S, 0.014 * S], [0.016 * S, 0.026 * S], [0, 0.030 * S]
  ], 14));
  const wallHook = markNamedPart(makeMesh('scroll_wall_hook', hookGeo, matBrass));
  wallHook.rotation.x = Math.PI * 0.5;
  wallHook.position.set(0, L.cordApexY, -0.010 * S);
  animGroup.add(wallHook);
  hookGeo.dispose();

  // 3. Heavy Bottom Weighted Roller, Jade Finials & Twin Silk Tassels
  const rollerLen = L.scrollW + 0.036 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerLen * 0.5], [L.rRoller, -rollerLen * 0.5], [L.rRoller, rollerLen * 0.5], [0, rollerLen * 0.5]
  ], 16);
  const bottomRoller = markNamedPart(makeMesh('scroll_bottom_roller', rollerGeo, matWood));
  bottomRoller.rotation.z = -Math.PI * 0.5;
  bottomRoller.position.set(0, L.scrollBotY, 0);
  animGroup.add(bottomRoller);
  rollerGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller * 1.12, 0], [L.rRoller * 1.14, 0.018 * S], [0, 0.018 * S]
  ], 14));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller * 0.95, 0], [L.rRoller * 1.18, 0.022 * S], [L.rRoller * 1.06, 0.044 * S],
    [L.rRoller * 0.65, 0.056 * S], [0, 0.060 * S]
  ], 14));
  const tasselKnotGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0.006 * S], [0.015 * S, 0.016 * S], [0.011 * S, 0.026 * S], [0, 0.030 * S]
  ], 10);
  const tasselSkirtGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.004 * S], [0.017 * S, 0.048 * S], [0.010 * S, 0.095 * S], [0, 0.098 * S]
  ], 12);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const col = makeMesh(`scroll_roller_collar_${tag}`, collarGeo, matBrass);
    col.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    col.position.set(sx * rollerLen * 0.5, L.scrollBotY, 0);
    animGroup.add(col);

    const knob = markNamedPart(makeMesh(`scroll_roller_knob_${tag}`, knobGeo, matJade));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (rollerLen * 0.5 + 0.016 * S), L.scrollBotY, 0);
    animGroup.add(knob);

    const tx = sx * (rollerLen * 0.5 + 0.009 * S);
    const knotY = L.scrollBotY - L.rRoller - 0.042 * S;
    makeStrutBetween(`scroll_tassel_cord_${tag}`, [tx, L.scrollBotY - L.rRoller * 0.6, 0], [tx, knotY + 0.024 * S, 0], 0.0045 * S, matTassel, { parent: animGroup, embed: 0.008 * S });
    const knot = makeMesh(`scroll_tassel_knot_${tag}`, tasselKnotGeo, matBrass);
    knot.position.set(tx, knotY, 0);
    const skirt = makeMesh(`scroll_tassel_skirt_${tag}`, tasselSkirtGeo, matTassel);
    skirt.position.set(tx, knotY - 0.092 * S, 0);
    animGroup.add(knot, skirt);
  }
  collarGeo.dispose();
  knobGeo.dispose();
  tasselKnotGeo.dispose();
  tasselSkirtGeo.dispose();

  // 4. Rear Archival Detail (-Z Face for Back 3/4 Polish)
  const battenGeo = makeRoundedBox(L.scrollW * 0.88, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (const [tag, by] of [['top', L.scrollCenterY + L.scrollH * 0.30], ['bot', L.scrollCenterY - L.scrollH * 0.30]]) {
    const bat = makeMesh(`scroll_back_batten_${tag}`, battenGeo, matWood);
    bat.position.set(0, by, -(L.scrollThick * 0.5 + 0.003 * S));
    animGroup.add(bat);
  }
  battenGeo.dispose();

  const sealPlaqueGeo = makeRoundedBox(0.19 * S, 0.086 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const sealPlaque = makeMesh('scroll_back_seal_plaque', sealPlaqueGeo, matWood);
  sealPlaque.position.set(0, L.scrollCenterY - L.scrollH * 0.12, -(L.scrollThick * 0.5 + 0.003 * S));
  animGroup.add(sealPlaque);
  sealPlaqueGeo.dispose();

  mountSurfaceDecal('scroll_back_seal_decal', sealPlaque, matBackSealDecal, [0.172 * S, 0.072 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Optional Carved Rosewood Gallery Display Stand
  if (hasDisplayStand) {
    const footProfile = [
      [-0.22 * S, 0], [-0.14 * S, 0], [-0.11 * S, 0.026 * S], [0.11 * S, 0.026 * S],
      [0.14 * S, 0], [0.22 * S, 0], [0.20 * S, 0.056 * S], [0.06 * S, 0.084 * S],
      [-0.06 * S, 0.084 * S], [-0.20 * S, 0.056 * S]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, 0.062 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.standH - 0.055 * S, L.rPost * 2, 0.008 * S, 2, smooth));
    const braceProfile = [[0, 0], [0.12 * S, 0], [0.12 * S, 0.026 * S], [0.032 * S, 0.036 * S], [0.024 * S, 0.12 * S], [0, 0.12 * S]];
    const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(braceProfile, 0.026 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const foot = markNamedPart(makeMesh(`stand_base_foot_${tag}`, footGeo, matWood));
      foot.position.set(sx * L.standPostX, 0, L.standZ);
      animGroup.add(foot);

      const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
      post.position.set(sx * L.standPostX, 0.055 * S + (L.standH - 0.055 * S) * 0.5, L.standZ);
      animGroup.add(post);

      const brace = makeMesh(`stand_corner_brace_${tag}`, braceGeo, matBrass);
      brace.position.set(sx * (L.standPostX - L.rPost * 0.8), L.standH - 0.055 * S, L.standZ);
      brace.rotation.z = sx > 0 ? Math.PI : -Math.PI * 0.5;
      if (sx > 0) brace.rotation.z = Math.PI * 0.5;
      else brace.rotation.z = 0;
      brace.position.set(
        sx * (L.standPostX - L.rPost * 0.65),
        L.standH - 0.165 * S,
        L.standZ
      );
      if (sx > 0) {
        brace.rotation.y = Math.PI;
        brace.rotation.z = -Math.PI * 0.5;
        brace.position.y = L.standH - 0.055 * S;
      } else {
        brace.rotation.y = 0;
        brace.rotation.z = -Math.PI * 0.5;
        brace.position.y = L.standH - 0.055 * S;
      }
      animGroup.add(brace);
    }
    footGeo.dispose();
    postGeo.dispose();
    braceGeo.dispose();

    const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standPostX * 2 + 0.02 * S, 0.054 * S, 0.040 * S, 0.008 * S, 2, smooth));
    const stretcher = markNamedPart(makeMesh('stand_stretcher_bot', stretcherGeo, matWood));
    stretcher.position.set(0, 0.145 * S, L.standZ);
    animGroup.add(stretcher);
    stretcherGeo.dispose();

    const beamHalfW = L.standPostX + 0.12 * S;
    const beamProfile = [
      [-beamHalfW, 0.012 * S], [-beamHalfW + 0.03 * S, -0.026 * S], [beamHalfW - 0.03 * S, -0.026 * S],
      [beamHalfW, 0.012 * S], [beamHalfW - 0.014 * S, 0.044 * S], [beamHalfW - 0.065 * S, 0.024 * S],
      [-beamHalfW + 0.065 * S, 0.024 * S], [-beamHalfW + 0.014 * S, 0.044 * S]
    ];
    const topBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamProfile, 0.058 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
    }));
    const topBeam = markNamedPart(makeMesh('stand_top_beam', topBeamGeo, matWood));
    topBeam.position.set(0, L.standH - 0.032 * S, L.standZ);
    animGroup.add(topBeam);
    topBeamGeo.dispose();

    makeStrutBetween('stand_hook_pin', [0, L.standH - 0.035 * S, L.standZ], [0, L.cordApexY, -0.008 * S], 0.008 * S, matBrass, {
      parent: animGroup, embed: 0.015 * S
    });

    // Brass Museum Title Plaque on Lower Stretcher
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.018 * S, 0.005 * S, 2, 2.6));
    const plaqueFrame = markNamedPart(makeMesh('stand_plaque_frame', plaqueFrameGeo, matBrass));
    plaqueFrame.position.set(0, 0.155 * S, L.standZ + 0.026 * S);
    plaqueFrame.rotation.x = -0.22;
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
      ctx.fillStyle = '#2B2218';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#E0B24C';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#F5DCA0';
      ctx.font = 'bold 22px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MISTY PEAKS', w * 0.5, h * 0.38, w - 32);
      ctx.fillStyle = '#C9A86B';
      ctx.font = '15px serif';
      ctx.fillText('SHAN SHUI LANDSCAPE', w * 0.5, h * 0.70, w - 32);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35, transparent: false });

    mountSurfaceDecal('stand_plaque_decal', plaqueFrame, matPlaqueDecal, [0.215 * S, 0.072 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Optional Brass Museum Picture Light
  if (hasGalleryLamp) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scrollW * 0.42, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const bracket = markNamedPart(makeMesh('lamp_mount_bracket', bracketGeo, matBrass));
    bracket.position.set(0, L.lampAnchorY + 0.012 * S, L.lampAnchorZ + 0.012 * S);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const hoodY = L.lampAnchorY + 0.058 * S;
    const hoodZ = L.lampAnchorZ + 0.185 * S;
    const armX = L.scrollW * 0.17;
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const armGeo = makeTaperedTube([
        [sx * armX, L.lampAnchorY + 0.014 * S, L.lampAnchorZ + 0.016 * S],
        [sx * armX, L.lampAnchorY + 0.068 * S, L.lampAnchorZ + 0.095 * S],
        [sx * armX, hoodY, hoodZ]
      ], 0.0075 * S, 14, 8, { profile: 'round' });
      const arm = makeMesh(`lamp_arm_${tag}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodLen = L.scrollW * 0.54;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -hoodLen * 0.5], [L.rHood, -hoodLen * 0.5], [L.rHood * 1.06, -hoodLen * 0.46],
      [L.rHood * 1.06, hoodLen * 0.46], [L.rHood, hoodLen * 0.5], [0, hoodLen * 0.5]
    ], 14));
    const hood = markNamedPart(makeMesh('lamp_hood', hoodGeo, matBrass));
    hood.rotation.z = -Math.PI * 0.5;
    hood.position.set(0, hoodY, hoodZ);
    animGroup.add(hood);
    hoodGeo.dispose();

    const diffGeo = makeRoundedBox(hoodLen * 0.86, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.4);
    const diffuser = markNamedPart(makeMesh('lamp_diffuser', diffGeo, matGlow, false));
    diffuser.position.set(0, hoodY - L.rHood * 0.82, hoodZ - 0.006 * S);
    diffuser.rotation.x = 0.35;
    animGroup.add(diffuser);
    diffGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.scrollCenterY, -(L.scrollThick * 0.5 + 0.016 * S)], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasDisplayStand ? L.standH : L.cordApexY + 0.02 * S, L.lampAnchorZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_scroll_main',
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