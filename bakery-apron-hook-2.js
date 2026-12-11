// Asset: bakery_apron_hook | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan bakery wall-mounted apron hook rack with forged brass J-hooks,
// hybrid-skinned linen apron + pocket utensils, quilted oven mitt, and optional top display shelf & warm sconce.

export const meta = {
  id: 'bakery_apron_hook',
  name: 'Bakery Apron Hook',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'tool_rack', 'kitchen_prop', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['bakery', 'kitchen', 'apron', 'hook', 'cozy', 'artisan', 'wood', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top shelf or crown ledge for flour jars, spice tins, or recipe cards',
    slot_1: 'Hook cradle 1 for hanging aprons, oven mitts, or kitchen tools',
    slot_2: 'Hook cradle 2 for hanging aprons, oven mitts, or kitchen tools',
    slot_3: 'Hook cradle 3 for hanging aprons, oven mitts, or kitchen tools',
    slot_4: 'Hook cradle 4 for hanging aprons, oven mitts, or kitchen tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak_cream',
      options: ['warm_oak_cream', 'french_blue_birch', 'rustic_walnut_gingham']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hookCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHangingApron: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopShelf: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Bakery Rack',
      values: {
        colorway: 'warm_oak_cream', accentColor: '', hookCount: 3,
        hasHangingApron: true, hasTopShelf: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Twin Hook Strip',
      values: {
        colorway: 'french_blue_birch', accentColor: '', hookCount: 2,
        hasHangingApron: false, hasTopShelf: false, nightMode: false, scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Baker Wall Station',
      values: {
        colorway: 'rustic_walnut_gingham', accentColor: '', hookCount: 4,
        hasHangingApron: true, hasTopShelf: true, nightMode: false, scale: 1.20
      }
    },
    night_or_state: {
      label: 'Evening Sconce Bakery Rack',
      values: {
        colorway: 'warm_oak_cream', accentColor: '#FF9E2C', hookCount: 3,
        hasHangingApron: true, hasTopShelf: true, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Empty Four-Hook Display Shelf',
      values: {
        colorway: 'french_blue_birch', accentColor: '#C93B4B', hookCount: 4,
        hasHangingApron: false, hasTopShelf: true, nightMode: false, scale: 0.95
      }
    }
  },
  relatedAssets: [
    'artisan_bread_basket',
    'wooden_rolling_pin_rack',
    'brick_bakery_oven',
    'cast_iron_flour_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeBonePivot, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeCurvedPatch, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak_cream', 'french_blue_birch', 'rustic_walnut_gingham'], 'warm_oak_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hookCount = clampInt(options.hookCount, 2, 4, 3);
  const hasHangingApron = options.hasHangingApron !== undefined ? Boolean(options.hasHangingApron) : true;
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hookCount, hasHangingApron, hasTopShelf, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_oak_cream: {
      wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', ceramic: '#FFF6E5',
      apron: '#F4ECDC', trimCloth: '#C95B48', mitt: '#D98C4E', glow: '#FF9E2C'
    },
    french_blue_birch: {
      wood: '#D6B992', darkWood: '#8E6B47', brass: '#B8C4D0', ceramic: '#F2F7FA',
      apron: '#4A78A8', trimCloth: '#FFF6E5', mitt: '#C93B4B', glow: '#FFE08A'
    },
    rustic_walnut_gingham: {
      wood: '#6B4428', darkWood: '#462A17', brass: '#C99342', ceramic: '#F7ECD8',
      apron: '#8C3B3B', trimCloth: '#E2C285', mitt: '#5A3A22', glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hookPitch = 0.165 * S;
  const rackW = (0.24 + hookCount * 0.165) * S;
  const boardH = 0.22 * S;
  const boardD = 0.036 * S;
  const cleatD = 0.012 * S;
  const boardCenterY = 0.64 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardFrontZ = cleatD + boardD;
  const hookY = boardCenterY - 0.022 * S;
  const hookCradleY = hookY - 0.044 * S;
  const hookCradleZ = boardFrontZ + 0.068 * S;
  const shelfD = 0.155 * S;
  const shelfH = 0.028 * S;
  const shelfY = boardTopY + shelfH * 0.5 + 0.006 * S;
  const apronW = 0.28 * S;
  const apronH = 0.44 * S;
  const rFinial = 0.014 * S;
  const rJar = 0.052 * S;
  const rBulb = 0.018 * S;

  const L = strictLayout({
    S, hookCount, hookPitch, rackW, boardH, boardD, cleatD,
    boardCenterY, boardBotY, boardTopY, boardFrontZ,
    hookY, hookCradleY, hookCradleZ, shelfD, shelfH, shelfY,
    apronW, apronH, rFinial, rJar, rBulb
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_rack_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.40, metalness: 0.04
  });
  const matApron = makeMat('mat_apron_cloth', 'cloth_accent', {
    color: pal.apron, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matApronTrim = makeMat('mat_apron_trim', 'cloth_accent', {
    color: pal.trimCloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMitt = makeMat('mat_oven_mitt', 'cloth_accent', {
    color: pal.mitt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_bakery_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_ceramic) matByName.mat_rack_ceramic.color.set(p.ceramic);
    if (matByName.mat_apron_cloth) matByName.mat_apron_cloth.color.set(p.apron);
    if (matByName.mat_apron_trim) matByName.mat_apron_trim.color.set(p.trimCloth);
    if (matByName.mat_oven_mitt) matByName.mat_oven_mitt.color.set(p.mitt);
    if (matByName.mat_bakery_glow) {
      matByName.mat_bakery_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bakery_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bakery_glow, gHex, 1.45);
    }
  });

  // 1. Primary Wall Backboard + Recessed Wainscot Trim + Rear French Cleat
  const hw = L.rackW * 0.5;
  const hh = L.boardH * 0.5;
  const archPts = [
    [-hw, -hh], [hw, -hh], [hw, hh - 0.025 * S],
    [hw * 0.65, hh], [0, hh + 0.022 * S], [-hw * 0.65, hh],
    [-hw, hh - 0.025 * S]
  ];
  const boardGeo = makeBeveledExtrude(archPts, L.boardD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const boardMesh = markNamedPart(makeMesh('rack_backboard', boardGeo, matWood));
  boardMesh.position.set(0, L.boardCenterY, L.cleatD + L.boardD * 0.5);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const recessGeo = makeRecessedPanel(
    L.rackW - 0.068 * S, L.boardH - 0.056 * S, 0.014 * S,
    0.020 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }
  );
  const recessMesh = markNamedPart(makeMesh('rack_recess_frame', recessGeo, matDarkWood));
  recessMesh.position.set(0, L.boardCenterY - 0.006 * S, L.boardFrontZ + 0.003 * S);
  animGroup.add(recessMesh);
  recessGeo.dispose();

  const lowerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.020 * S, 0.022 * S, L.boardD + 0.016 * S, 0.006 * S, 2, smoothVal));
  const lowerTrim = makeMesh('rack_lower_molding', lowerTrimGeo, matDarkWood);
  lowerTrim.position.set(0, L.boardBotY - 0.004 * S, L.cleatD + L.boardD * 0.5 + 0.004 * S);
  animGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  const upperCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.012 * S, 0.018 * S, L.boardD + 0.010 * S, 0.005 * S, 2, smoothVal));
  const upperCrown = makeMesh('rack_upper_crown', upperCrownGeo, matDarkWood);
  upperCrown.position.set(0, L.boardTopY + 0.002 * S, L.cleatD + L.boardD * 0.5 + 0.002 * S);
  animGroup.add(upperCrown);
  upperCrownGeo.dispose();

  // Rear French cleat + wall bumpers (back_34 craft detail)
  const cleatGeo = makeRoundedBox(L.rackW * 0.72, 0.046 * S, L.cleatD + 0.004 * S, 0.004 * S, 1, 2.5);
  const cleatMesh = markNamedPart(makeMesh('rack_rear_cleat', cleatGeo, matDarkWood));
  cleatMesh.position.set(0, L.boardCenterY + 0.036 * S, L.cleatD * 0.5 + 0.002 * S);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.cleatD + 0.004 * S, 8);
  bumperGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(`rack_rear_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matDarkWood);
    bumper.position.set(sgn * (L.rackW * 0.36), L.boardBotY + 0.034 * S, L.cleatD * 0.5 + 0.002 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Front brass mounting screws
  const screwGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const washerGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.006 * S, 10);
  washerGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const sx = sgn * (L.rackW * 0.43);
    const washer = makeMesh(`rack_mount_washer_${sgn > 0 ? 'l' : 'r'}`, washerGeo, matBrass);
    washer.position.set(sx, L.boardCenterY + 0.056 * S, L.boardFrontZ + 0.009 * S);
    const screw = makeMesh(`rack_mount_screw_${sgn > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
    screw.scale.set(1, 1, 0.65);
    screw.position.set(sx, L.boardCenterY + 0.056 * S, L.boardFrontZ + 0.013 * S);
    animGroup.add(washer, screw);
  }
  screwGeo.dispose();
  washerGeo.dispose();

  // Bakery crest brass plaque + decal + localized night indicator jewel
  const plaqueW = 0.19 * S;
  const plaqueH = 0.052 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.005 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('rack_bakery_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.boardTopY - 0.030 * S, L.boardFrontZ + 0.011 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bakery_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2E17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('rack_bakery_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const badgeJewel = makeMesh('rack_crest_jewel', new THREE.SphereGeometry(0.009 * S, 8, 6), matBulb, false);
  badgeJewel.position.set(0, L.boardTopY + 0.008 * S, L.boardFrontZ + 0.012 * S);
  animGroup.add(badgeJewel);

  // 2. Forged Brass J-Hooks Array (Dynamic hookCount)
  const hookXs = [];
  const hookSpan = (L.hookCount - 1) * L.hookPitch;
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.036 * S], [0.022 * S, 0.014 * S], [0.020 * S, -0.024 * S], [0, -0.042 * S], [-0.020 * S, -0.024 * S], [-0.022 * S, 0.014 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  const finialGeo = makeLatheProfile([
    [0, -L.rFinial], [L.rFinial * 0.82, -L.rFinial * 0.7], [L.rFinial, 0],
    [L.rFinial * 0.82, L.rFinial * 0.7], [0, L.rFinial]
  ], 10);

  for (let i = 0; i < L.hookCount; i++) {
    const idx = i + 1;
    const hx = -hookSpan * 0.5 + i * L.hookPitch;
    hookXs.push(hx);

    const esc = markNamedPart(makeMesh(`hook_escutcheon_${idx}`, escGeo, matBrass));
    esc.position.set(hx, L.hookY, L.boardFrontZ + 0.008 * S);
    animGroup.add(esc);

    for (const [rTag, ry] of [['top', 0.024 * S], ['bot', -0.028 * S]]) {
      const riv = makeMesh(`hook_rivet_${idx}_${rTag}`, rivetGeo, matBrass);
      riv.position.set(hx, L.hookY + ry, L.boardFrontZ + 0.015 * S);
      animGroup.add(riv);
    }

    const jPts = [
      [hx, L.hookY - 0.004 * S, L.boardFrontZ + 0.006 * S],
      [hx, L.hookY - 0.014 * S, L.boardFrontZ + 0.036 * S],
      [hx, L.hookCradleY, L.hookCradleZ],
      [hx, L.hookCradleY + 0.012 * S, L.hookCradleZ + 0.020 * S],
      [hx, L.hookY - 0.008 * S, L.hookCradleZ + 0.026 * S]
    ];
    const jGeo = makeTaperedTube(jPts, [0.009 * S, 0.008 * S, 0.0075 * S, 0.0068 * S, 0.006 * S], 14, 8, { capEnds: true });
    const jMesh = markNamedPart(makeMesh(`hook_stem_${idx}`, jGeo, matBrass));
    animGroup.add(jMesh);
    jGeo.dispose();

    const finial = makeMesh(`hook_finial_${idx}`, finialGeo, matCeramic);
    finial.position.set(hx, L.hookY - 0.003 * S, L.hookCradleZ + 0.028 * S);
    animGroup.add(finial);

    const upperPts = [
      [hx, L.hookY + 0.010 * S, L.boardFrontZ + 0.008 * S],
      [hx, L.hookY + 0.028 * S, L.boardFrontZ + 0.032 * S],
      [hx, L.hookY + 0.044 * S, L.boardFrontZ + 0.044 * S]
    ];
    const upGeo = makeTaperedTube(upperPts, [0.0065 * S, 0.0055 * S, 0.0048 * S], 8, 7, { capEnds: true });
    const upMesh = makeMesh(`hook_upper_prong_${idx}`, upGeo, matBrass);
    animGroup.add(upMesh);
    upGeo.dispose();

    addSocket(`slot_${idx}`, animGroup, [hx, L.hookCradleY + 0.004 * S, L.hookCradleZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'tool']
    });
  }
  escGeo.dispose();
  rivetGeo.dispose();
  finialGeo.dispose();

  // 3. Optional Top Bakery Display Shelf + Flour Jar + Linen Stack + Cozy Sconce
  if (hasTopShelf) {
    const shelfW = L.rackW + 0.045 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfH, L.shelfD, 0.008 * S, 2, smoothVal));
    const shelfMesh = markNamedPart(makeMesh('rack_top_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.cleatD + L.shelfD * 0.5);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const bracketPts = [
      [0, 0], [0.095 * S, 0], [0.095 * S, -0.022 * S],
      [0.056 * S, -0.042 * S], [0.024 * S, -0.088 * S], [0, -0.092 * S]
    ];
    const brkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.022 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const brkX = L.rackW * 0.44;
    for (const sgn of [-1, 1]) {
      const brk = makeMesh(`shelf_bracket_${sgn > 0 ? 'l' : 'r'}`, brkGeo, matDarkWood);
      brk.position.set(sgn * brkX, L.shelfY - L.shelfH * 0.42, L.boardFrontZ - 0.006 * S);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const shelfTopY = L.shelfY + L.shelfH * 0.5;

    // Ceramic flour jar on left of shelf
    const jarX = -L.rackW * 0.28;
    const jarZ = L.cleatD + L.shelfD * 0.56;
    const jarGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.84, 0], [L.rJar, 0.024 * S], [L.rJar * 0.98, 0.092 * S],
      [L.rJar * 0.82, 0.118 * S], [L.rJar * 0.86, 0.128 * S], [0, 0.128 * S]
    ], 14);
    const jarMesh = markNamedPart(makeMesh('shelf_flour_jar', jarGeo, matCeramic));
    jarMesh.position.set(jarX, shelfTopY - 0.003 * S, jarZ);
    jarMesh.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.88, 0], [L.rJar * 0.90, 0.016 * S],
      [L.rJar * 0.24, 0.022 * S], [L.rJar * 0.30, 0.038 * S], [0, 0.044 * S]
    ], 12);
    const lidMesh = makeMesh('shelf_flour_jar_lid', lidGeo, matDarkWood);
    lidMesh.position.set(jarX, shelfTopY + 0.122 * S, jarZ);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const matJarLabel = makeCanvasDecal('mat_flour_jar_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9C6B3F';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FLOUR', w * 0.5, h * 0.52, w * 0.72);
    }, { size: 128, clipCircle: true, roughness: 0.55, metalness: 0.0 });
    mountSurfaceDecal('shelf_flour_label_decal', jarMesh, matJarLabel, [0.052 * S, 0.052 * S], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Folded linen towels in center-left of shelf
    const towelX = -L.rackW * 0.02;
    const towelZ = L.cleatD + L.shelfD * 0.54;
    const towel1 = makeMesh('shelf_towel_bot', makeRoundedBox(0.13 * S, 0.024 * S, 0.092 * S, 0.008 * S, 2, 2.3), matApron);
    towel1.position.set(towelX, shelfTopY + 0.010 * S, towelZ);
    towel1.rotation.y = 0.06;
    const towel2 = makeMesh('shelf_towel_top', makeRoundedBox(0.114 * S, 0.022 * S, 0.080 * S, 0.008 * S, 2, 2.3), matApronTrim);
    towel2.position.set(towelX + 0.004 * S, shelfTopY + 0.032 * S, towelZ - 0.002 * S);
    towel2.rotation.y = -0.05;
    animGroup.add(towel1, towel2);

    // Cozy brass & frosted-glass bakery sconce lantern on right side of shelf
    const lampX = L.rackW * 0.30;
    const lampZ = L.cleatD + L.shelfD * 0.55;
    const lampBaseGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.040 * S, 0.016 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const lampBase = markNamedPart(makeMesh('sconce_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, shelfTopY - 0.003 * S, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampArmPts = [
      [lampX, shelfTopY + 0.020 * S, lampZ],
      [lampX, shelfTopY + 0.145 * S, lampZ - 0.016 * S],
      [lampX, shelfTopY + 0.185 * S, lampZ + 0.018 * S],
      [lampX, shelfTopY + 0.160 * S, lampZ + 0.044 * S]
    ];
    const lampArmGeo = makeTaperedTube(lampArmPts, [0.008 * S, 0.007 * S, 0.0065 * S, 0.006 * S], 12, 8, { capEnds: true });
    const lampArm = makeMesh('sconce_gooseneck_arm', lampArmGeo, matBrass);
    animGroup.add(lampArm);
    lampArmGeo.dispose();

    const shadeY = shelfTopY + 0.142 * S;
    const shadeZ = lampZ + 0.044 * S;
    const shadeGeo = makeLatheProfile([
      [0, 0.032 * S], [0.018 * S, 0.030 * S], [0.054 * S, 0],
      [0.048 * S, -0.004 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const shadeMesh = markNamedPart(makeMesh('sconce_brass_shade', shadeGeo, matBrass));
    shadeMesh.position.set(lampX, shadeY, shadeZ);
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbMesh = makeMesh('sconce_filament_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matBulb, false);
    bulbMesh.position.set(lampX, shadeY - 0.012 * S, shadeZ);
    animGroup.add(bulbMesh);

    const globeMesh = makeMesh('sconce_glass_globe', new THREE.SphereGeometry(L.rBulb * 1.72, 12, 10), matGlass, false);
    globeMesh.position.set(lampX, shadeY - 0.016 * S, shadeZ);
    animGroup.add(globeMesh);

    addSocket('top_stack', animGroup, [0, shelfTopY, L.cleatD + L.shelfD * 0.55], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('top_stack', animGroup, [0, L.boardTopY + 0.012 * S, L.cleatD + L.boardD * 0.5], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // 4. Optional Hybrid-Skinned Hanging Bakery Apron + Pocket Utensils + Quilted Oven Mitt
  let apronRootNode = null;
  if (hasHangingApron) {
    const apronHookIdx = L.hookCount === 2 ? 0 : 1;
    const mittHookIdx = L.hookCount - 1;
    const apronX = hookXs[apronHookIdx];
    const mittX = hookXs[mittHookIdx];
    const bibTopY = L.hookCradleY - 0.068 * S;
    const apronZ = L.hookCradleZ + 0.002 * S;

    const apronPivot = markNamedPart(makeBonePivot('apron_pivot', animGroup, [apronX, bibTopY, apronZ], {
      role: 'cloth_hang',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-12, 24], z: [-18, 18] }
    }));
    apronRootNode = apronPivot;

    // Neck loop strap draped over the brass hook cradle
    const strapPts = [
      [-L.apronW * 0.24, -0.008 * S, 0.002 * S],
      [-L.apronW * 0.16, 0.038 * S, 0.004 * S],
      [0, 0.072 * S, -0.002 * S],
      [L.apronW * 0.16, 0.038 * S, 0.004 * S],
      [L.apronW * 0.24, -0.008 * S, 0.002 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 16, 6, {
      profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true
    });
    const strapMesh = makeMesh('apron_neck_strap', strapGeo, matApronTrim);
    apronPivot.add(strapMesh);
    strapGeo.dispose();

    // Draped hybrid-skinned apron body
    const apronGeo = makeSubdividedSheet(L.apronW, L.apronH, 0.011 * S, {
      segX: 10, segY: 12,
      topWidthRatio: 0.56, bottomWidthRatio: 1.04,
      curveZ: 0.014 * S, wrapCurvX: 1.05,
      pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const apronRig = bindAutoSkinByAxis('bakery_apron_body', apronGeo, matApron, {
      boneCount: 3, bonePrefix: 'apron', axis: 'y', invert: true,
      pinRoot: true, parent: apronPivot, shadow: true
    });
    apronGeo.dispose();

    // Front stitched pocket + trim band + wooden tasting spoon & brass whisk on mid bone
    const midBone = apronRig.bones[1] || apronPivot;
    const pocketGeo = makeCurvedPatch(L.apronW * 0.52, 0.105 * S, 0.010 * S, 0.85, 0.0, { segX: 6, segY: 4 });
    const pocketMesh = markNamedPart(makeMesh('apron_front_pocket', pocketGeo, matApronTrim));
    pocketMesh.position.set(0, -0.036 * S, 0.016 * S);
    midBone.add(pocketMesh);
    pocketGeo.dispose();

    const pocketLip = makeMesh('apron_pocket_hem', makeRoundedBox(L.apronW * 0.50, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matCeramic);
    pocketLip.position.set(0, 0.015 * S, 0.018 * S);
    midBone.add(pocketLip);

    // Wooden tasting spoon tucked diagonally into apron pocket
    const spoonStart = [-0.022 * S, -0.025 * S, 0.014 * S];
    const spoonEnd = [-0.048 * S, 0.092 * S, 0.024 * S];
    makeStrutBetween('apron_wooden_spoon_handle', spoonStart, spoonEnd, [0.0065 * S, 0.005 * S], matWood, {
      parent: midBone, embed: 0.008 * S
    });
    const spoonBowl = makeMesh('apron_wooden_spoon_bowl', new THREE.SphereGeometry(0.017 * S, 10, 8), matWood);
    spoonBowl.scale.set(0.85, 1.35, 0.42);
    spoonBowl.position.set(-0.052 * S, 0.102 * S, 0.025 * S);
    spoonBowl.rotation.z = 0.22;
    midBone.add(spoonBowl);

    // Brass bakery whisk handle + wire loops tucked on right side of pocket
    const whiskStart = [0.024 * S, -0.022 * S, 0.014 * S];
    const whiskEnd = [0.044 * S, 0.072 * S, 0.024 * S];
    makeStrutBetween('apron_whisk_handle', whiskStart, whiskEnd, 0.007 * S, matBrass, {
      parent: midBone, embed: 0.008 * S
    });
    const whiskWireGeo = new THREE.TorusGeometry(0.018 * S, 0.0026 * S, 6, 12);
    for (const [wIdx, wRotY] of [[1, 0.2], [2, 1.25]]) {
      const wire = makeMesh(`apron_whisk_loop_${wIdx}`, whiskWireGeo, matBrass);
      wire.scale.set(0.72, 1.35, 0.72);
      wire.position.set(0.049 * S, 0.094 * S, 0.026 * S);
      wire.rotation.set(0, wRotY, -0.20);
      midBone.add(wire);
    }
    whiskWireGeo.dispose();

    // Draped waist tie ribbons on sides of apron
    for (const sgn of [-1, 1]) {
      const tiePts = [
        [sgn * L.apronW * 0.34, 0.020 * S, 0.006 * S],
        [sgn * L.apronW * 0.42, -0.045 * S, 0.012 * S],
        [sgn * L.apronW * 0.38, -0.115 * S, 0.008 * S]
      ];
      const tieGeo = makeTaperedTube(tiePts, 0.0065 * S, 10, 6, {
        profile: 'strap', aspect: 0.4, normalHint: [0, 0, 1], capEnds: true
      });
      const tieMesh = makeMesh(`apron_waist_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matApronTrim);
      midBone.add(tieMesh);
      tieGeo.dispose();
    }

    // Quilted bakery oven mitt hanging on the rightmost hook
    if (mittHookIdx !== apronHookIdx) {
      const mittLoopPts = [
        [mittX - 0.010 * S, L.hookCradleY - 0.022 * S, L.hookCradleZ],
        [mittX, L.hookCradleY + 0.006 * S, L.hookCradleZ],
        [mittX + 0.010 * S, L.hookCradleY - 0.022 * S, L.hookCradleZ]
      ];
      const mittLoopGeo = makeTaperedTube(mittLoopPts, 0.0048 * S, 8, 6, { capEnds: true });
      animGroup.add(makeMesh('oven_mitt_loop', mittLoopGeo, matCeramic));
      mittLoopGeo.dispose();

      const mittCuff = makeMesh('oven_mitt_cuff', makeRoundedBox(0.088 * S, 0.032 * S, 0.032 * S, 0.009 * S, 2, 2.2), matCeramic);
      mittCuff.position.set(mittX, L.hookCradleY - 0.036 * S, L.hookCradleZ + 0.002 * S);
      const mittBody = markNamedPart(makeMesh('oven_mitt_body', makeRoundedBox(0.098 * S, 0.145 * S, 0.038 * S, 0.024 * S, 2, 2.2), matMitt));
      mittBody.position.set(mittX, L.hookCradleY - 0.112 * S, L.hookCradleZ + 0.004 * S);
      mittBody.rotation.z = -0.05;
      const mittThumb = makeMesh('oven_mitt_thumb', makeRoundedBox(0.044 * S, 0.058 * S, 0.028 * S, 0.014 * S, 2, 2.2), matMitt);
      mittThumb.position.set(mittX - 0.048 * S, L.hookCradleY - 0.095 * S, L.hookCradleZ + 0.005 * S);
      mittThumb.rotation.z = 0.42;
      animGroup.add(mittCuff, mittBody, mittThumb);
    }
  }

  // 5. Analytical Colliders & Finalize
  addAutoCollider([boardMesh, recessMesh], {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    pad: 0.015 * S,
    layer: 'prop'
  });
  if (apronRootNode) {
    addAutoCollider(apronRootNode, {
      name: 'col_apron_drape',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}