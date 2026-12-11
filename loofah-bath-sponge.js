// Asset: loofah_bath_sponge | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi spa loofah bath pouf with woven mesh ruffles, cotton hanging cord,
// branded hang-tag, optional slatted bamboo & ceramic spa tray, and glossy soap bubbles.

export const meta = {
  id: 'loofah_bath_sponge',
  name: 'Loofah Bath Sponge',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'pickup_prop'],
  sceneTags: ['bath', 'spa', 'loofah', 'sponge', 'hygiene', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above hanging cord apex for e-commerce product callout or price tag',
    pickup_center: 'Geometric center of the loofah pouf for handheld pickup or bathroom hook display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_sage',
      options: ['spa_sage', 'blush_peony', 'ocean_mist', 'oat_natural']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spongeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.36,
      step: 0.02
    },
    hasSpaTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSoapBubbles: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Spa Edition',
      values: { colorway: 'spa_sage', accentColor: '', spongeRadius: 0.30, hasSpaTray: true, hasSoapBubbles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Natural Travel Pouf',
      values: { colorway: 'oat_natural', accentColor: '', spongeRadius: 0.24, hasSpaTray: false, hasSoapBubbles: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Plush Peony Luxury Set',
      values: { colorway: 'blush_peony', accentColor: '', spongeRadius: 0.36, hasSpaTray: true, hasSoapBubbles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Spa Mist',
      values: { colorway: 'ocean_mist', accentColor: '#00E5FF', spongeRadius: 0.30, hasSpaTray: true, hasSoapBubbles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bubble Peony Pouf',
      values: { colorway: 'blush_peony', accentColor: '#FF9E2C', spongeRadius: 0.32, hasSpaTray: false, hasSoapBubbles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_soap_bar',
    'bamboo_bath_caddy',
    'ceramic_pump_dispenser',
    'rolled_cotton_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_sage', 'blush_peony', 'ocean_mist', 'oat_natural'], 'spa_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spongeRadius = clamp(options.spongeRadius, 0.24, 0.36, 0.30);
  const hasSpaTray = options.hasSpaTray !== undefined ? Boolean(options.hasSpaTray) : true;
  const hasSoapBubbles = options.hasSoapBubbles !== undefined ? Boolean(options.hasSoapBubbles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, spongeRadius, hasSpaTray, hasSoapBubbles, nightMode, scale: S
  });

  const PALETTES = {
    spa_sage:    { mesh: '#8FB996', trim: '#DCEBD8', cord: '#EFE7D6', ceramic: '#F4F0E8', wood: '#B48454', brass: '#D4A24C', bubble: '#C9F2FF', glow: '#7CE8C8' },
    blush_peony: { mesh: '#E6A0A8', trim: '#FCE2E6', cord: '#F5ECE2', ceramic: '#F6F1EE', wood: '#B27D52', brass: '#DCAD5A', bubble: '#FFDDF0', glow: '#FF9E2C' },
    ocean_mist:  { mesh: '#7EB6D6', trim: '#D6EEF8', cord: '#EAEFF4', ceramic: '#EDF3F7', wood: '#9E744C', brass: '#C8B078', bubble: '#B8ECFF', glow: '#00E5FF' },
    oat_natural: { mesh: '#D9C3A3', trim: '#F2E7D3', cord: '#E5D5BA', ceramic: '#F2ECE1', wood: '#9C6B3F', brass: '#C99748', bubble: '#FFF4DC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rSponge = spongeRadius * S;
  const footH = hasSpaTray ? 0.024 * S : 0;
  const trayH = hasSpaTray ? 0.088 * S : 0;
  const trayW = rSponge * 2.55;
  const trayD = rSponge * 2.30;
  const slatH = hasSpaTray ? 0.018 * S : 0;
  const slatTopY = hasSpaTray ? footH + trayH * 0.42 + slatH : 0;
  const spongeCenterY = slatTopY + rSponge * 0.78;
  const crownY = spongeCenterY + rSponge * 0.86;
  const cordLoopH = rSponge * 0.78;

  const L = strictLayout({
    S,
    rSponge,
    rCore: rSponge * 0.62,
    rLobe: rSponge * 0.48,
    footH,
    trayH,
    trayW,
    trayD,
    slatH,
    slatTopY,
    spongeCenterY,
    crownY,
    cordLoopH
  });

  const matMeshPrimary = makeMat('mat_loofah_mesh', 'primary_surface', {
    color: pal.mesh, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matMeshTrim = makeMat('mat_loofah_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_loofah_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_loofah_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.04, microKind: 'wood'
  });
  const matCeramic = makeMat('mat_spa_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.55
  });
  const matBrass = makeMat('mat_spa_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_loofah_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_loofah_mesh) matByName.mat_loofah_mesh.color.set(p.mesh);
    if (matByName.mat_loofah_trim) matByName.mat_loofah_trim.color.set(p.trim);
    if (matByName.mat_loofah_cord) matByName.mat_loofah_cord.color.set(p.cord);
    if (matByName.mat_loofah_wood) matByName.mat_loofah_wood.color.set(p.wood);
    if (matByName.mat_spa_ceramic) matByName.mat_spa_ceramic.color.set(p.ceramic);
    if (matByName.mat_spa_brass) matByName.mat_spa_brass.color.set(p.brass);
    if (matByName.mat_soap_bubble) matByName.mat_soap_bubble.color.set(p.bubble);
    if (matByName.mat_loofah_glow) {
      matByName.mat_loofah_glow.color.set(gHex);
      setDayEmissive(matByName.mat_loofah_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_loofah_glow, gHex, 1.35);
    }
  });

  if (hasSpaTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.048 * S, L.trayH * 0.56, 0.016 * S, { upAxis: '+y' });
    const trayBase = markNamedPart(makeMesh('spa_tray_base', trayGeo, matCeramic));
    trayBase.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayBase);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`spa_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.trayW * 0.38), L.footH * 0.5 + 0.004 * S, sz * (L.trayD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const slatW = L.trayW - 0.13 * S;
    const slatD = (L.trayD - 0.15 * S) / 6.2;
    const slatGeo = makeRoundedBox(slatW, L.slatH, slatD, 0.006 * S, 2, 2.3);
    for (let i = 0; i < 5; i++) {
      const zOff = (i - 2) * (slatD * 1.24);
      const slat = makeMesh(`spa_tray_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, L.slatTopY - L.slatH * 0.5, zOff);
      slat.rotation.y = (rand() - 0.5) * 0.018;
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const glowStripGeo = makeRoundedBox(L.trayW * 0.72, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    const glowStrip = markNamedPart(makeMesh('spa_tray_glow_trim', glowStripGeo, matGlow, false));
    glowStrip.position.set(0, L.footH + 0.014 * S, L.trayD * 0.5 - 0.002 * S);
    animGroup.add(glowStrip);
    glowStripGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.030 * S, 0.009 * S, 2, 2.6));
    const plaqueBezel = markNamedPart(makeMesh('spa_tray_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, trayBase, '+z', 0.008 * S, [0, 0.004 * S, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_spa_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252B28';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 7;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F7F2E7';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOTANICAL SPA', w * 0.5, h * 0.42, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = '600 24px sans-serif';
      ctx2d.fillText('NATURAL LOOFAH POUF', w * 0.5, h * 0.74, w - 64);
    }, {
      width: 512, height: 160, roughness: 0.32, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('spa_tray_plaque_face', plaqueBezel, matPlaque, [0.205 * S, 0.048 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const coreGeo = makeSmoothBlob(L.rCore, {
    wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 11
  });
  const coreMesh = markNamedPart(makeMesh('loofah_inner_core', coreGeo, matMeshPrimary));
  coreMesh.position.set(0, L.spongeCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.15;
    const lobeGeo = makeSmoothBlob(L.rLobe, {
      wSeg: 12, hSeg: 8, amp: 0.18, freq: 4.2, scaleX: 1.24, scaleY: 0.82, scaleZ: 0.92, seed: 21 + i * 7
    });
    const lobe = makeMesh(`loofah_ruffle_lower_${i + 1}`, lobeGeo, i % 2 === 0 ? matMeshPrimary : matMeshTrim);
    const radialDist = L.rSponge * 0.52;
    lobe.position.set(
      Math.cos(ang) * radialDist,
      L.spongeCenterY - L.rSponge * 0.24 + (rand() - 0.5) * 0.015 * S,
      Math.sin(ang) * radialDist
    );
    lobe.rotation.set(0.28 + (rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.16);
    animGroup.add(lobe);
    lobeGeo.dispose();
  }

  for (let i = 0; i < 6; i++) {
    const ang = ((i + 0.5) / 6) * Math.PI * 2 + 0.12;
    const lobeGeo = makeSmoothBlob(L.rLobe * 0.94, {
      wSeg: 12, hSeg: 8, amp: 0.19, freq: 4.5, scaleX: 1.20, scaleY: 0.86, scaleZ: 0.88, seed: 63 + i * 9
    });
    const lobe = makeMesh(`loofah_ruffle_upper_${i + 1}`, lobeGeo, i % 2 === 0 ? matMeshTrim : matMeshPrimary);
    const radialDist = L.rSponge * 0.48;
    lobe.position.set(
      Math.cos(ang) * radialDist,
      L.spongeCenterY + L.rSponge * 0.22 + (rand() - 0.5) * 0.016 * S,
      Math.sin(ang) * radialDist
    );
    lobe.rotation.set(-0.34 + (rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.16);
    animGroup.add(lobe);
    lobeGeo.dispose();
  }

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.45;
    const tuftGeo = makeSmoothBlob(L.rLobe * 0.66, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 4.0, scaleX: 1.15, scaleY: 0.74, scaleZ: 0.88, seed: 120 + i * 11
    });
    const tuft = makeMesh(`loofah_crown_tuft_${i + 1}`, tuftGeo, matMeshPrimary);
    tuft.position.set(
      Math.cos(ang) * L.rSponge * 0.24,
      L.spongeCenterY + L.rSponge * 0.58,
      Math.sin(ang) * L.rSponge * 0.24
    );
    tuft.rotation.set(-0.42, -ang, 0.12);
    animGroup.add(tuft);
    tuftGeo.dispose();
  }

  for (let rIdx = 0; rIdx < 2; rIdx++) {
    const pts = [];
    const segs = 24;
    const ringRadius = L.rSponge * (rIdx === 0 ? 0.90 : 0.78);
    const ringBaseY = L.spongeCenterY + (rIdx === 0 ? -0.05 * L.rSponge : 0.34 * L.rSponge);
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      const waveY = Math.sin(a * 6 + rIdx * 1.4) * L.rSponge * 0.14;
      const waveR = ringRadius + Math.cos(a * 6 - rIdx) * L.rSponge * 0.08;
      pts.push([Math.cos(a) * waveR, ringBaseY + waveY, Math.sin(a) * waveR]);
    }
    const ribbonGeo = makeTaperedTube(pts, 0.022 * S, 32, 8, {
      profile: 'ribbon', aspect: 0.38, closed: true, normalHint: [0, 1, 0]
    });
    const ribbonMesh = makeMesh(`loofah_ribbon_edge_${rIdx + 1}`, ribbonGeo, rIdx === 0 ? matMeshTrim : matMeshPrimary);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();
  }

  const collarGeo = makeLatheProfile([
    [0, -0.020 * S],
    [0.058 * S, -0.020 * S],
    [0.068 * S, -0.008 * S],
    [0.066 * S, 0.016 * S],
    [0.050 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 16);
  const cinchCollar = markNamedPart(makeMesh('loofah_cinch_collar', collarGeo, matCord));
  cinchCollar.position.set(0, L.crownY - 0.012 * S, 0);
  animGroup.add(cinchCollar);
  collarGeo.dispose();

  const knotGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.5, scaleX: 1.12, scaleY: 0.90, scaleZ: 1.05, seed: 88
  });
  const cinchKnot = markNamedPart(makeMesh('loofah_cinch_knot', knotGeo, matCord));
  cinchKnot.position.set(0, L.crownY + 0.022 * S, 0);
  animGroup.add(cinchKnot);
  knotGeo.dispose();

  const cordPts = [
    [-0.018 * S, L.crownY - 0.008 * S, 0],
    [-0.068 * S, L.crownY + L.cordLoopH * 0.42, -0.018 * S],
    [-0.052 * S, L.crownY + L.cordLoopH * 0.88, -0.026 * S],
    [0, L.crownY + L.cordLoopH, -0.022 * S],
    [0.052 * S, L.crownY + L.cordLoopH * 0.88, -0.010 * S],
    [0.066 * S, L.crownY + L.cordLoopH * 0.42, 0.004 * S],
    [0.018 * S, L.crownY - 0.008 * S, 0]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.013 * S, 24, 8, {
    profile: 'round', widthHint: [0, 0, 1]
  });
  const cordLoop = markNamedPart(makeMesh('loofah_cord_loop', cordGeo, matCord));
  animGroup.add(cordLoop);
  cordGeo.dispose();

  const beadGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.024 * S, -0.024 * S],
    [0.038 * S, -0.008 * S],
    [0.038 * S, 0.008 * S],
    [0.024 * S, 0.024 * S],
    [0, 0.026 * S]
  ], 14);
  const cordBead = markNamedPart(makeMesh('loofah_cord_bead', beadGeo, matWood));
  cordBead.position.set(0, L.crownY + 0.068 * S, -0.006 * S);
  animGroup.add(cordBead);
  beadGeo.dispose();

  const tagCenterX = L.rSponge * 0.56;
  const tagCenterY = L.spongeCenterY + L.rSponge * 0.52;
  const tagCenterZ = L.rSponge * 0.52;
  const tagStrapGeo = makeTaperedTube([
    [0.020 * S, L.crownY + 0.016 * S, 0.012 * S],
    [tagCenterX * 0.58, tagCenterY + 0.075 * S, tagCenterZ * 0.62],
    [tagCenterX - 0.030 * S, tagCenterY + 0.036 * S, tagCenterZ - 0.006 * S]
  ], 0.007 * S, 10, 6, { profile: 'round' });
  const tagStrap = makeMesh('loofah_tag_strap', tagStrapGeo, matCord);
  animGroup.add(tagStrap);
  tagStrapGeo.dispose();

  const tagGeo = makeRoundedBox(0.145 * S, 0.088 * S, 0.016 * S, 0.012 * S, 2, 2.5);
  const brandTag = markNamedPart(makeMesh('loofah_brand_tag', tagGeo, matWood));
  brandTag.position.set(tagCenterX, tagCenterY, tagCenterZ);
  brandTag.rotation.set(-0.22, 0.36, -0.28);
  animGroup.add(brandTag);
  tagGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.012 * S, 0.004 * S, 8, 12);
  const tagGrommet = makeMesh('loofah_brand_tag_grommet', grommetGeo, matBrass);
  tagGrommet.position.set(-0.048 * S, 0.022 * S, 0.007 * S);
  brandTag.add(tagGrommet);
  grommetGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_loofah_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B5E47';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE SPA', w * 0.54, h * 0.42, w - 48);
    ctx2d.fillStyle = '#8B6239';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('ECO MESH', w * 0.54, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
  mountSurfaceDecal('loofah_brand_tag_face', brandTag, matTagDecal, [0.125 * S, 0.072 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: brandTag
  });

  if (hasSoapBubbles) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.spongeCenterY + L.rSponge * 0.25, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
    }));

    const bubbleSpecs = [
      { id: 1, x: -L.rSponge * 1.04, y: 0.14 * S, z: L.rSponge * 0.52, r: 0.068 * S, hasCore: true },
      { id: 2, x: L.rSponge * 0.96, y: 0.28 * S, z: -L.rSponge * 0.36, r: 0.056 * S, hasCore: true },
      { id: 3, x: -L.rSponge * 0.68, y: 0.42 * S, z: -L.rSponge * 0.68, r: 0.044 * S, hasCore: false },
      { id: 4, x: L.rSponge * 0.72, y: -0.06 * S, z: L.rSponge * 0.78, r: 0.048 * S, hasCore: false },
      { id: 5, x: -L.rSponge * 0.24, y: 0.54 * S, z: L.rSponge * 0.72, r: 0.034 * S, hasCore: false }
    ];
    for (const b of bubbleSpecs) {
      const bGeo = new THREE.SphereGeometry(b.r, 14, 10);
      const bMesh = makeMesh(`soap_bubble_${b.id}`, bGeo, matBubble, false);
      bMesh.position.set(b.x, b.y, b.z);
      bMesh.userData.allowFloat = true;
      corePivot.add(bMesh);
      bGeo.dispose();

      if (b.hasCore) {
        const glintGeo = new THREE.SphereGeometry(b.r * 0.32, 8, 6);
        const glint = makeMesh(`soap_bubble_glint_${b.id}`, glintGeo, matGlow, false);
        glint.position.set(b.x + b.r * 0.22, b.y + b.r * 0.24, b.z + b.r * 0.22);
        glint.userData.allowFloat = true;
        corePivot.add(glint);
        glintGeo.dispose();
      }
    }

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.spongeCenterY + L.rSponge * 0.40, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.60 }
    }));
    const rOrbit = L.rSponge * 1.18;
    const dropGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.5;
      const drop = makeMesh(`soap_mist_drop_${k + 1}`, dropGeo, matBubble, false);
      drop.position.set(Math.cos(a) * rOrbit, (k - 1) * 0.09 * S, Math.sin(a) * rOrbit);
      drop.userData.allowFloat = true;
      ringPivot.add(drop);
    }
    dropGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.crownY + L.cordLoopH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.spongeCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_loofah_main',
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