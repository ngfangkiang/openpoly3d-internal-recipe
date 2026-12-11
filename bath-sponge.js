// Asset: bath_sponge | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bath_sponge',
  name: 'Ergonomic Spa Bath Sponge',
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
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['bath', 'sponge', 'spa', 'bathroom', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the bath sponge for product badges or price tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_spa',
      options: ['honey_spa', 'rose_quartz', 'seafoam_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spongeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasDish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBubbles: {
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
      label: 'Honey Spa Showcase',
      values: { colorway: 'honey_spa', accentColor: '', spongeThickness: 0.24, hasDish: true, hasBubbles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Seafoam Sponge',
      values: { colorway: 'seafoam_mint', accentColor: '', spongeThickness: 0.18, hasDish: false, hasBubbles: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Plush Luxury Spa Set',
      values: { colorway: 'honey_spa', accentColor: '', spongeThickness: 0.34, hasDish: true, hasBubbles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Glow Spa',
      values: { colorway: 'rose_quartz', accentColor: '#FF9E2C', spongeThickness: 0.26, hasDish: true, hasBubbles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bubbly Rose Sponge',
      values: { colorway: 'rose_quartz', accentColor: '#00E5FF', spongeThickness: 0.28, hasDish: false, hasBubbles: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'bamboo_bath_brush',
    'artisan_soap_bar',
    'folded_spa_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_spa', 'rose_quartz', 'seafoam_mint'], 'honey_spa');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spongeThickness = clamp(options.spongeThickness, 0.18, 0.34, 0.24);
  const hasDish = options.hasDish !== undefined ? Boolean(options.hasDish) : true;
  const hasBubbles = options.hasBubbles !== undefined ? Boolean(options.hasBubbles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spongeThickness, hasDish, hasBubbles, nightMode, scale: S
  });

  const PALETTES = {
    honey_spa:    { foam: '#F4C95D', scrub: '#D9A962', pore: '#C69132', cord: '#F5EFE2', dish: '#A6784C', brass: '#D4A24C', glow: '#FF9E2C' },
    rose_quartz:  { foam: '#F2A6B3', scrub: '#E0C3B8', pore: '#C87886', cord: '#FFF6F2', dish: '#D8CFC8', brass: '#D9A760', glow: '#FF6B9A' },
    seafoam_mint: { foam: '#7ED4B8', scrub: '#C7D8C6', pore: '#52A88C', cord: '#F2F7F5', dish: '#8E6D4B', brass: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_spa;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const dishFootH = hasDish ? 0.024 * S : 0;
  const dishBaseH = hasDish ? 0.078 * S : 0;
  const dishSlatH = hasDish ? 0.022 * S : 0;
  const dishTopY = dishFootH + dishBaseH + dishSlatH;
  const foamH = spongeThickness * 0.72 * S;
  const scrubH = spongeThickness * 0.28 * S;
  const spongeBaseY = hasDish ? dishTopY - 0.008 * S : 0;
  const seamY = spongeBaseY + foamH;
  const spongeTopY = seamY + scrubH;
  const halfL = 0.36 * S;
  const halfW = 0.23 * S;
  const dishW = 0.94 * S;
  const dishD = 0.62 * S;

  const L = strictLayout({
    S, dishFootH, dishBaseH, dishSlatH, dishTopY,
    foamH, scrubH, spongeBaseY, seamY, spongeTopY,
    halfL, halfW, dishW, dishD
  });

  const matFoam = makeMat('mat_sponge_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matScrub = makeMat('mat_sponge_scrub', 'secondary_trim', {
    color: pal.scrub, roughness: 0.90, metalness: 0.02, microKind: 'woven_basket'
  });
  const matPore = makeMat('mat_sponge_pore', 'secondary_trim', {
    color: pal.pore, roughness: 0.92, metalness: 0.0
  });
  const matCord = makeMat('mat_sponge_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matDish = makeMat('mat_spa_dish', 'wood_natural', {
    color: pal.dish, roughness: 0.68, metalness: 0.02
  });
  const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
    color: '#343A42', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSuds = makeMat('mat_soap_suds', 'organic_skin', {
    color: '#FFFDF8', roughness: 0.44, metalness: 0.02
  });
  const matBrass = makeMat('mat_spa_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matGlow = makeMat('mat_spa_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_spa;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sponge_foam) matByName.mat_sponge_foam.color.set(p.foam);
    if (matByName.mat_sponge_scrub) matByName.mat_sponge_scrub.color.set(p.scrub);
    if (matByName.mat_sponge_pore) matByName.mat_sponge_pore.color.set(p.pore);
    if (matByName.mat_sponge_cord) matByName.mat_sponge_cord.color.set(p.cord);
    if (matByName.mat_spa_dish) matByName.mat_spa_dish.color.set(p.dish);
    if (matByName.mat_spa_brass) matByName.mat_spa_brass.color.set(p.brass);
    if (matByName.mat_spa_glow) {
      matByName.mat_spa_glow.color.set(g);
      setDayEmissive(matByName.mat_spa_glow, g, 0.16);
      setNightEmissive(matByName.mat_spa_glow, g, 1.35);
    }
  });

  const contourPts = [];
  const scrubPts = [];
  const bandPath = [];
  const segCount = 24;
  for (let i = 0; i < segCount; i++) {
    const t = (i / segCount) * Math.PI * 2;
    const sinT = Math.sin(t);
    const cosT = Math.cos(t);
    const waist = 1.0 - 0.19 * sinT * sinT;
    const x = L.halfL * cosT;
    const z = L.halfW * sinT * waist;
    contourPts.push([x, z]);
    scrubPts.push([x * 0.94, z * 0.94]);
    bandPath.push([x * 1.008, L.seamY, z * 1.008]);
  }

  const foamGeo = makeBeveledExtrude(contourPts, L.foamH, 0.024 * S, {
    axis: 'y', bevelSegments: 2, smoothBevel: true
  });
  const spongeFoam = markNamedPart(makeMesh('sponge_foam_body', foamGeo, matFoam));
  spongeFoam.position.set(0, L.spongeBaseY + L.foamH * 0.5, 0);
  animGroup.add(spongeFoam);
  foamGeo.dispose();

  const scrubGeo = makeBeveledExtrude(scrubPts, L.scrubH, 0.016 * S, {
    axis: 'y', bevelSegments: 2, smoothBevel: true
  });
  const spongeScrub = markNamedPart(makeMesh('sponge_scrub_top', scrubGeo, matScrub));
  spongeScrub.position.set(0, L.seamY + L.scrubH * 0.5 - 0.004 * S, 0);
  animGroup.add(spongeScrub);
  scrubGeo.dispose();

  const bandGeo = makeTaperedTube(bandPath, 0.011 * S, 32, 8, {
    closed: true, profile: 'strap', aspect: 0.55, widthHint: [0, 1, 0]
  });
  const waistBand = markNamedPart(makeMesh('sponge_waist_band', bandGeo, matCord));
  animGroup.add(waistBand);
  bandGeo.dispose();

  const poreSpecs = [
    [1,  0.18, 0.42,  0.19, 0.028], [2, -0.20, 0.52,  0.18, 0.024],
    [3,  0.02, 0.36,  0.18, 0.021], [4,  0.29, 0.58,  0.11, 0.020],
    [5, -0.30, 0.45,  0.10, 0.026], [6,  0.17, 0.48, -0.19, 0.027],
    [7, -0.18, 0.38, -0.18, 0.023], [8,  0.00, 0.56, -0.17, 0.022],
    [9,  0.31, 0.38, -0.09, 0.019], [10, -0.28, 0.58, -0.11, 0.024],
    [11, 0.14, 0.96,  0.05, 0.022], [12, -0.16, 0.96, -0.06, 0.025]
  ];
  for (const [idx, px, pyFrac, pz, rPore] of poreSpecs) {
    const pGeo = new THREE.SphereGeometry(rPore * S, 8, 6);
    const pore = makeMesh(`sponge_pore_${idx}`, pGeo, matPore, false);
    const py = pyFrac > 0.9 ? L.spongeTopY - 0.006 * S : L.spongeBaseY + L.foamH * pyFrac;
    pore.position.set(px * S, py, pz * S);
    pore.scale.set(1.15, 0.72, 1.0);
    animGroup.add(pore);
    pGeo.dispose();
  }

  const rGrommet = 0.024 * S;
  const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.008 * S, 8, 16);
  const grommet = markNamedPart(makeMesh('sponge_grommet', grommetGeo, matBrass));
  grommet.rotation.y = Math.PI * 0.5;
  grommet.position.set(L.halfL - 0.006 * S, L.seamY, 0);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const rCord = 0.011 * S;
  const cordPts = [
    [L.halfL - 0.014 * S, L.seamY, -0.006 * S],
    [L.halfL + 0.08 * S, L.seamY - 0.01 * S, -0.045 * S],
    [L.halfL + 0.16 * S, L.seamY - 0.02 * S, -0.032 * S],
    [L.halfL + 0.18 * S, L.seamY - 0.02 * S,  0.022 * S],
    [L.halfL + 0.11 * S, L.seamY - 0.01 * S,  0.052 * S],
    [L.halfL - 0.014 * S, L.seamY,  0.006 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 20, 8, { profile: 'round', capEnds: true });
  const cordLoop = markNamedPart(makeMesh('sponge_cord_loop', cordGeo, matCord));
  animGroup.add(cordLoop);
  cordGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
  const cordBead = makeMesh('sponge_cord_bead', beadGeo, matBrass);
  cordBead.position.set(L.halfL + 0.052 * S, L.seamY - 0.008 * S, 0);
  animGroup.add(cordBead);
  beadGeo.dispose();

  const tagGeo = makeRoundedBox(0.095 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, roleProfile.smoothness);
  const tagMesh = markNamedPart(makeMesh('sponge_fabric_tag', tagGeo, matCord));
  tagMesh.position.set(-L.halfL * 0.42, L.seamY, L.halfW * 0.87);
  tagMesh.rotation.y = -0.22;
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const stitchGeo = makeRoundedBox(0.012 * S, 0.030 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (const [sIdx, sx] of [[1, -0.032], [2, 0.032]]) {
    const st = makeMesh(`sponge_tag_stitch_${sIdx}`, stitchGeo, matBrass, false);
    st.position.set(-L.halfL * 0.42 + sx * S, L.seamY, L.halfW * 0.87 + 0.002 * S);
    st.rotation.y = -0.22;
    animGroup.add(st);
  }
  stitchGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_sponge_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C7B4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A3B28';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE SPA', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 112, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('sponge_tag_label', tagMesh, matTagDecal, [0.082 * S, 0.034 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (hasDish) {
    const dishBaseGeo = makeRoundedBox(L.dishW, L.dishBaseH, L.dishD, 0.032 * S, 3, roleProfile.smoothness);
    const dishBase = markNamedPart(makeMesh('spa_dish_base', dishBaseGeo, matDish));
    dishBase.position.set(0, L.dishFootH + L.dishBaseH * 0.5, 0);
    animGroup.add(dishBase);
    dishBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.dishFootH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`spa_dish_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        ft.position.set(sx * (L.dishW * 0.38), L.dishFootH * 0.5 + 0.004 * S, sz * (L.dishD * 0.36));
        animGroup.add(ft);
      }
    }
    footGeo.dispose();

    const slatGeo = makeRoundedBox(L.dishW * 0.84, L.dishSlatH + 0.008 * S, 0.056 * S, 0.009 * S, 2, 2.5);
    for (let i = 0; i < 5; i++) {
      const sz = (-0.20 + i * 0.10) * S;
      const slat = makeMesh(`spa_dish_slat_${i + 1}`, slatGeo, matDish);
      slat.position.set(0, L.dishFootH + L.dishBaseH + L.dishSlatH * 0.5 - 0.004 * S, sz);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const glowStripGeo = makeRoundedBox(L.dishW * 0.72, 0.014 * S, L.dishD * 0.72, 0.006 * S, 2, 2.4);
    const glowStrip = makeMesh('spa_dish_glow_strip', glowStripGeo, matGlow, false);
    glowStrip.position.set(0, L.dishFootH + 0.006 * S, 0);
    animGroup.add(glowStrip);
    glowStripGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, 2.6));
    const plaqueBezel = markNamedPart(makeMesh('spa_dish_plaque_bezel', plaqueGeo, matBrass));
    mountOnBounds(plaqueBezel, dishBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_spa_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B1917';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF8EC';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOTANICAL SPA', w * 0.5, h * 0.52, w - 56);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('spa_dish_plaque_face', plaqueBezel, matPlaque, [0.24 * S, 0.046 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.halfL * 0.52, L.spongeTopY + 0.065 * S, -L.halfW * 0.22], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));
  const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 1)));
  const essencePearl = makeMesh('spa_essence_pearl', pearlGeo, matGlow, false);
  essencePearl.userData.allowFloat = true;
  corePivot.add(essencePearl);
  pearlGeo.dispose();

  if (hasBubbles) {
    const sudsSpecs = [
      [1,  0.14,  0.04, 0.072], [2,  0.22, -0.02, 0.056],
      [3,  0.08, -0.05, 0.052], [4,  0.19,  0.09, 0.046],
      [5, -0.04,  0.06, 0.044]
    ];
    for (const [sIdx, sx, sz, rSuds] of sudsSpecs) {
      const sGeo = makeSmoothBlob(rSuds * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: sIdx * 13
      });
      const puff = makeMesh(`soap_suds_puff_${sIdx}`, sGeo, matSuds);
      puff.position.set(sx * S, L.spongeTopY + rSuds * 0.42 * S, sz * S);
      animGroup.add(puff);
      sGeo.dispose();
    }

    const staticBubbles = [
      [1,  0.26, L.spongeTopY + 0.038 * S,  0.08, 0.042],
      [2, -0.22, L.spongeTopY + 0.032 * S,  0.09, 0.034],
      [3,  0.06, L.spongeTopY + 0.045 * S, -0.10, 0.038]
    ];
    for (const [bIdx, bx, by, bz, rBub] of staticBubbles) {
      const bGeo = new THREE.SphereGeometry(rBub * S, 12, 10);
      const bub = makeMesh(`soap_bubble_rest_${bIdx}`, bGeo, matBubble, false);
      bub.position.set(bx * S, by, bz * S);
      animGroup.add(bub);
      bGeo.dispose();
    }

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.spongeTopY + 0.16 * S, 0], {
      role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.65 }
    }));
    const orbitBubbles = [
      [1,  0.24,  0.02,  0.14, 0.048],
      [2, -0.20,  0.08,  0.18, 0.036],
      [3,  0.04,  0.11, -0.22, 0.040]
    ];
    for (const [oIdx, ox, oy, oz, rOrb] of orbitBubbles) {
      const oGeo = new THREE.SphereGeometry(rOrb * S, 12, 10);
      const orb = makeMesh(`soap_bubble_orbit_${oIdx}`, oGeo, matBubble, false);
      orb.position.set(ox * S, oy * S, oz * S);
      orb.userData.allowFloat = true;
      ringPivot.add(orb);
      oGeo.dispose();
    }
  }

  addSocket('label_anchor', animGroup, [0, L.spongeTopY + 0.26 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bath_sponge_main',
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