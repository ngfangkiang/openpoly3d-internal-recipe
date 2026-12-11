// Asset: knitted_throw_blanket | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi cozy_artisan_wood
// Folded chunky cable-knit throw blanket with braided ridges, fringe tassels, leather carrier harness, and cozy charm.

export const meta = {
  id: 'knitted_throw_blanket',
  name: 'Knitted Throw Blanket',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'placeable_surface', 'cozy_decor', 'customizable_colorway'],
  sceneTags: ['interior', 'blanket', 'knitted', 'throw', 'cozy', 'textile', 'living_room', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the folded throw blanket stack for placing books, mugs, or small plush props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oatmeal_cream',
      options: ['oatmeal_cream', 'nordic_berry', 'forest_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blanketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.04
    },
    foldLayers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasCarrierStrap: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oatmeal Cable-Knit Stack',
      values: { colorway: 'oatmeal_cream', accentColor: '', blanketWidth: 0.56, foldLayers: 3, hasCarrierStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Berry Fold',
      values: { colorway: 'nordic_berry', accentColor: '', blanketWidth: 0.42, foldLayers: 2, hasCarrierStrap: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Forest Throw Bundle',
      values: { colorway: 'forest_moss', accentColor: '', blanketWidth: 0.72, foldLayers: 3, hasCarrierStrap: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearthside Glow Throw',
      values: { colorway: 'nordic_berry', accentColor: '#FF9E2C', blanketWidth: 0.58, foldLayers: 3, hasCarrierStrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unstrapped Moss Throw',
      values: { colorway: 'forest_moss', accentColor: '#00E5FF', blanketWidth: 0.64, foldLayers: 2, hasCarrierStrap: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_rattan_storage_basket',
    'tufted_linen_floor_pouf',
    'ceramic_hearth_mug_tray',
    'nordic_oak_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oatmeal_cream', 'nordic_berry', 'forest_moss'], 'oatmeal_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blanketWidth = clamp(options.blanketWidth, 0.42, 0.72, 0.56);
  const foldLayers = clampInt(options.foldLayers, 2, 3, 3);
  const hasCarrierStrap = options.hasCarrierStrap !== undefined ? Boolean(options.hasCarrierStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, blanketWidth, foldLayers, hasCarrierStrap, nightMode, scale: scaleVal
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
    oatmeal_cream: { wool: '#EFE4D2', stripe: '#C89B6E', tassel: '#F7EFE2', leather: '#7B4A28', brass: '#D4A24C', glow: '#FF9E2C' },
    nordic_berry:  { wool: '#B84452', stripe: '#F2E5D5', tassel: '#D96B75', leather: '#5A3622', brass: '#DFB35B', glow: '#FFB84D' },
    forest_moss:   { wool: '#476B53', stripe: '#DEC8A4', tassel: '#6B8F74', leather: '#6E4326', brass: '#D4A24C', glow: '#7CE8A5' }
  };
  const pal = PALETTES[colorway] || PALETTES.oatmeal_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = blanketWidth * S;
  const bodyD = 0.42 * S;
  const layerH = 0.088 * S;
  const layerStep = 0.074 * S;
  const stackTopY = (foldLayers - 1) * layerStep + layerH;
  const rFold = layerH * 0.48;
  const rBraid = 0.015 * S;
  const rTassel = 0.014 * S;
  const rRivet = 0.008 * S;
  const rCharm = 0.016 * S;
  const strapX = bodyW * 0.28;
  const strapThick = 0.011 * S;
  const strapWidth = 0.036 * S;

  const L = strictLayout({
    S, bodyW, bodyD, layerH, layerStep, stackTopY,
    rFold, rBraid, rTassel, rRivet, rCharm,
    strapX, strapThick, strapWidth, foldLayers, hasCarrierStrap
  });

  const matWool = makeMat('mat_blanket_wool', 'primary_surface', {
    color: pal.wool, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_blanket_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_blanket_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_blanket_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_blanket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCharmGlow = makeMat('mat_blanket_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_blanket_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C381E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C08A';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#F7E7CE';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NORDIC LOOM', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillStyle = '#DFB35B';
    ctx2d.fillText('100% MERINO KNIT', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oatmeal_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blanket_wool) matByName.mat_blanket_wool.color.set(p.wool);
    if (matByName.mat_blanket_stripe) matByName.mat_blanket_stripe.color.set(p.stripe);
    if (matByName.mat_blanket_tassel) matByName.mat_blanket_tassel.color.set(p.tassel);
    if (matByName.mat_blanket_leather) matByName.mat_blanket_leather.color.set(p.leather);
    if (matByName.mat_blanket_brass) matByName.mat_blanket_brass.color.set(p.brass);
    if (matByName.mat_blanket_charm_glow) {
      matByName.mat_blanket_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_blanket_charm_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_blanket_charm_glow, gHex, 1.35);
    }
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? Math.min(2.35, roleProfile.smoothness) : 2.25;

  // Primary: Multi-layer plump folded blanket tiers with subtle organic micro-offsets
  const layerMeshes = [];
  for (let i = 0; i < L.foldLayers; i++) {
    const shrink = 1 - i * 0.025;
    const lw = L.bodyW * shrink;
    const ld = L.bodyD * (1 - i * 0.02);
    const lGeo = makeRoundedBox(lw, L.layerH, ld, L.layerH * 0.42, 2, smoothVal);
    const lMesh = markNamedPart(makeMesh(`blanket_layer_${i + 1}`, lGeo, matWool));
    const yCenter = i * L.layerStep + L.layerH * 0.5;
    const yawJitter = (i === 0 ? 0 : (rand() - 0.5) * 0.055);
    const xJitter = (i === 0 ? 0 : (rand() - 0.5) * 0.012 * S);
    lMesh.position.set(xJitter, yCenter, 0);
    lMesh.rotation.y = yawJitter;
    animGroup.add(lMesh);
    layerMeshes.push(lMesh);
    lGeo.dispose();

    // Woven contrast accent stripes on front (+Z) and back (-Z) edges of each folded layer
    const stripeGeo = makeRoundedBox(lw * 0.94, L.layerH * 0.34, 0.016 * S, 0.006 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const stripe = makeMesh(`blanket_stripe_${i + 1}_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matStripe);
      stripe.position.set(xJitter, yCenter, sz * (ld * 0.5 - 0.002 * S));
      stripe.rotation.y = yawJitter;
      animGroup.add(stripe);
    }
    stripeGeo.dispose();
  }

  // Secondary: Sculpted rounded side fold-bends connecting adjacent blanket layers
  for (let i = 0; i < L.foldLayers - 1; i++) {
    const sgn = i % 2 === 0 ? 1 : -1;
    const xFold = sgn * (L.bodyW * (1 - i * 0.025) * 0.5 - 0.012 * S);
    const yMid = (i + 0.5) * L.layerStep + L.layerH * 0.5;
    const foldPts = [
      [xFold, yMid, -L.bodyD * 0.42],
      [xFold + sgn * 0.012 * S, yMid + 0.004 * S, -L.bodyD * 0.16],
      [xFold + sgn * 0.014 * S, yMid - 0.003 * S, L.bodyD * 0.16],
      [xFold, yMid, L.bodyD * 0.42]
    ];
    const foldGeo = makeTaperedTube(foldPts, [L.rFold * 0.92, L.rFold * 1.06, L.rFold * 1.06, L.rFold * 0.92], 12, 8, {
      capEnds: true
    });
    const foldMesh = markNamedPart(makeMesh(`blanket_fold_bend_${i + 1}`, foldGeo, matWool));
    animGroup.add(foldMesh);
    foldGeo.dispose();
  }

  // Asymmetric top corner drape cuff for cozy artisan silhouette break
  const cuffW = L.bodyW * 0.34;
  const cuffD = L.bodyD * 0.88;
  const cuffH = 0.028 * S;
  const cuffGeo = makeRoundedBox(cuffW, cuffH, cuffD, 0.012 * S, 2, 2.2);
  const cuffMesh = markNamedPart(makeMesh('blanket_top_drape_cuff', cuffGeo, matStripe));
  cuffMesh.position.set(-L.bodyW * 0.24, L.stackTopY + cuffH * 0.22, 0.01 * S);
  cuffMesh.rotation.set(0.015, 0.06, 0.035);
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  // Secondary/Tertiary: Sculpted chunky cable-knit braided ridges across top surface
  const braidCount = 4;
  for (let b = 0; b < braidCount; b++) {
    const u = (b / (braidCount - 1)) - 0.5;
    const bx = u * L.bodyW * 0.70 + 0.03 * S;
    const pts = [];
    const segs = 9;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const z = -L.bodyD * 0.44 + t * L.bodyD * 0.88;
      const waveX = Math.sin(t * Math.PI * 3.0 + b * 1.3) * 0.016 * S;
      const arcY = Math.sin(t * Math.PI) * 0.010 * S;
      pts.push([bx + waveX, L.stackTopY - 0.004 * S + arcY, z]);
    }
    const braidGeo = makeTaperedTube(pts, [L.rBraid * 0.72, L.rBraid, L.rBraid * 1.08, L.rBraid, L.rBraid * 0.72], 18, 6, {
      capEnds: true
    });
    const braidMesh = makeMesh(`blanket_cable_braid_${b + 1}`, braidGeo, b % 2 === 0 ? matWool : matTassel);
    animGroup.add(braidMesh);
    braidGeo.dispose();
  }

  // Tertiary: Chunky hand-knotted fringe tassels along front (+Z) and back (-Z) hem edges
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [L.rTassel * 0.95, 0.008 * S],
    [L.rTassel * 0.78, 0.034 * S],
    [L.rTassel * 0.42, 0.058 * S],
    [L.rTassel * 0.56, 0.068 * S],
    [0, 0.074 * S]
  ], 8);
  const knotGeo = new THREE.SphereGeometry(L.rTassel * 0.62, 6, 5);
  const tasselsPerSide = 4;
  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (let ti = 0; ti < tasselsPerSide; ti++) {
      const u = (ti / (tasselsPerSide - 1)) - 0.5;
      const tx = u * L.bodyW * 0.76 + (rand() - 0.5) * 0.012 * S;
      const tzBase = sz * (L.bodyD * 0.5 - 0.008 * S);
      const tyBase = L.layerH * 0.42;

      const knot = makeMesh(`blanket_tassel_knot_${sideTag}_${ti + 1}`, knotGeo, matStripe);
      knot.position.set(tx, tyBase, tzBase + sz * 0.008 * S);
      animGroup.add(knot);

      const tuft = makeMesh(`blanket_tassel_${sideTag}_${ti + 1}`, tasselGeo, matTassel);
      tuft.position.set(tx, tyBase - 0.012 * S, tzBase + sz * 0.044 * S);
      tuft.rotation.x = sz * (Math.PI * 0.46 + (rand() - 0.5) * 0.14);
      tuft.rotation.z = (rand() - 0.5) * 0.18;
      animGroup.add(tuft);
    }
  }
  tasselGeo.dispose();
  knotGeo.dispose();

  // Tertiary: Woven leather brand label patch with 256x128 canvas decal on top-right corner
  const tagW = 0.095 * S;
  const tagD = 0.052 * S;
  const tagH = 0.010 * S;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 1, 2.5));
  const tagMesh = markNamedPart(makeMesh('blanket_brand_patch', tagGeo, matLeather));
  tagMesh.position.set(L.bodyW * 0.30, L.stackTopY + tagH * 0.25, L.bodyD * 0.28);
  tagMesh.rotation.y = -0.08;
  animGroup.add(tagMesh);
  tagGeo.dispose();

  mountSurfaceDecal('blanket_brand_decal', tagMesh, matBrandDecal, [tagW * 0.88, tagD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Cozy brass-and-amber hearthside charm pin near the leather brand patch (localized emissive accent)
  const charmCollarGeo = makeLatheProfile([
    [0, 0], [L.rCharm * 1.15, 0], [L.rCharm * 1.15, 0.008 * S], [L.rCharm * 0.85, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const charmX = L.bodyW * 0.30 + tagW * 0.42;
  const charmZ = L.bodyD * 0.28 - tagD * 0.34;
  const charmCollar = markNamedPart(makeMesh('blanket_charm_bezel', charmCollarGeo, matBrass));
  charmCollar.position.set(charmX, L.stackTopY - 0.002 * S, charmZ);
  animGroup.add(charmCollar);
  charmCollarGeo.dispose();

  const charmGem = makeMesh('blanket_charm_glow', new THREE.SphereGeometry(L.rCharm * 0.72, 8, 6), matCharmGlow, false);
  charmGem.position.set(charmX, L.stackTopY + 0.011 * S, charmZ);
  animGroup.add(charmGem);

  // Structure Knob: Saddle-leather carrier strap harness with twin brass buckles, rivets, and arched carry handle
  if (L.hasCarrierStrap) {
    const padY = 0.008 * S;
    const padZ = 0.010 * S;
    const yBot = 0.004 * S;
    const yTop = L.stackTopY + padY;
    const zHalf = L.bodyD * 0.5 + padZ;

    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, -0.022 * S], [0.026 * S, -0.022 * S], [0.026 * S, 0.022 * S], [-0.026 * S, 0.022 * S]],
      0.012 * S, 0.003 * S,
      {
        axis: 'z',
        cornerRadius: 0.006 * S,
        bevelSegments: 1,
        holes: [[[-0.015 * S, -0.012 * S], [0.015 * S, -0.012 * S], [0.015 * S, 0.012 * S], [-0.015 * S, 0.012 * S]]]
      }
    ));
    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.4));
    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapWidth + 0.012 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * L.strapX;
      const loopPts = [
        [sx, yTop, -zHalf * 0.85],
        [sx, yTop, zHalf * 0.85],
        [sx, yTop * 0.82, zHalf],
        [sx, yTop * 0.22, zHalf],
        [sx, yBot, zHalf * 0.85],
        [sx, yBot, -zHalf * 0.85],
        [sx, yTop * 0.22, -zHalf],
        [sx, yTop * 0.82, -zHalf]
      ];
      const strapGeo = makeTaperedTube(loopPts, L.strapWidth * 0.5, 28, 6, {
        closed: true,
        profile: 'strap',
        aspect: 0.28,
        normalHint: [1, 0, 0]
      });
      const strapMesh = markNamedPart(makeMesh(`carrier_strap_${sideTag}`, strapGeo, matLeather));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      // Front brass buckle + prong
      const buckleY = yTop * 0.56;
      const buckle = markNamedPart(makeMesh(`carrier_buckle_${sideTag}`, buckleGeo, matBrass));
      buckle.position.set(sx, buckleY, zHalf + 0.006 * S);
      animGroup.add(buckle);

      const prong = makeMesh(`carrier_buckle_prong_${sideTag}`, prongGeo, matBrass);
      prong.position.set(sx, buckleY, zHalf + 0.010 * S);
      animGroup.add(prong);

      // Rear leather keeper loop for back-3/4 detail
      const keeper = makeMesh(`carrier_rear_keeper_${sideTag}`, keeperGeo, matBrass);
      keeper.position.set(sx, yTop * 0.50, -zHalf - 0.004 * S);
      animGroup.add(keeper);

      // Top brass rivets securing handle ends to the twin vertical straps
      for (const rz of [-0.022 * S, 0.022 * S]) {
        const rivet = makeMesh(`carrier_rivet_${sideTag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx, yTop + 0.008 * S, rz);
        animGroup.add(rivet);
      }
    }

    // Arched saddle-leather top carry handle spanning between left and right straps
    const handlePts = [
      [-L.strapX, yTop - 0.004 * S, 0],
      [-L.strapX * 0.62, yTop + 0.056 * S, 0],
      [0, yTop + 0.072 * S, 0],
      [L.strapX * 0.62, yTop + 0.056 * S, 0],
      [L.strapX, yTop - 0.004 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.strapWidth * 0.42, 16, 6, {
      profile: 'strap',
      aspect: 0.34,
      capEnds: true,
      normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('carrier_top_handle', handleGeo, matLeather));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    buckleGeo.dispose();
    prongGeo.dispose();
    keeperGeo.dispose();
    rivetGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY + (L.hasCarrierStrap ? 0.076 * S : 0.012 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_knitted_throw_blanket',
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