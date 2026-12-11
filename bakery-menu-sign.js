// Asset: bakery_menu_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi cozy patisserie A-frame

export const meta = {
  id: 'bakery_menu_sign',
  name: 'Bakery Menu Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['bakery', 'menu', 'sign', 'chalkboard', 'cafe', 'patisserie', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ridge of the menu sign for mounting a miniature mascot, seasonal ornament, or topper',
    slot_1: 'Front chalk ledge tray for placing a tiny cup, chalk box, or bakery sample prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_patisserie',
      options: ['warm_patisserie', 'parisian_cream', 'espresso_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.94,
      step: 0.04
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.96,
      max: 1.52,
      step: 0.04
    },
    hasAwningAndLights: {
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
      label: 'Warm Patisserie A-Frame',
      values: { colorway: 'warm_patisserie', accentColor: '', signWidth: 0.72, signHeight: 1.22, hasAwningAndLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Chalkboard',
      values: { colorway: 'espresso_bistro', accentColor: '', signWidth: 0.56, signHeight: 0.96, hasAwningAndLights: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Parisian Menu Stand',
      values: { colorway: 'parisian_cream', accentColor: '', signWidth: 0.94, signHeight: 1.52, hasAwningAndLights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Fairy-Lit Bakery Sign',
      values: { colorway: 'warm_patisserie', accentColor: '#FF9E2C', signWidth: 0.76, signHeight: 1.26, hasAwningAndLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Cream Easel',
      values: { colorway: 'parisian_cream', accentColor: '#FF6B6B', signWidth: 0.84, signHeight: 1.12, hasAwningAndLights: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bakery_display_counter',
    'artisan_bread_basket',
    'cafe_patio_table',
    'hanging_shop_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_patisserie', 'parisian_cream', 'espresso_bistro'], 'warm_patisserie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.56, 0.94, 0.72);
  const signHeight = clamp(options.signHeight, 0.96, 1.52, 1.22);
  const hasAwningAndLights = options.hasAwningAndLights !== undefined ? Boolean(options.hasAwningAndLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, signHeight, hasAwningAndLights, nightMode, scale: scaleVal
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
    warm_patisserie: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      slate: '#2A3036',
      stripeA: '#FFF6E5',
      stripeB: '#C93B4B',
      brass: '#D4A24C',
      iron: '#3A414A',
      croissant: '#D98A36',
      chalk: '#F4EFE6',
      glow: '#FF9E2C'
    },
    parisian_cream: {
      wood: '#E8DEC8',
      woodDark: '#9A7858',
      slate: '#262D33',
      stripeA: '#FFF6E5',
      stripeB: '#3B7A57',
      brass: '#D4A24C',
      iron: '#424A56',
      croissant: '#D98A36',
      chalk: '#FFF8EC',
      glow: '#FFD166'
    },
    espresso_bistro: {
      wood: '#5A3A22',
      woodDark: '#3A2414',
      slate: '#22262B',
      stripeA: '#F2E5CE',
      stripeB: '#B85D3B',
      brass: '#C9973E',
      iron: '#2E333B',
      croissant: '#D4822E',
      chalk: '#EFE7DA',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_patisserie;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tiltRad = 0.215;
  const footH = 0.042 * S;
  const leafW = signWidth * S;
  const leafLen = (signHeight - footH) / Math.cos(tiltRad);
  const frameThick = 0.044 * S;
  const borderW = 0.068 * S;
  const legStubLen = leafLen * 0.16;
  const boardH = leafLen - legStubLen - 0.025 * S;
  const recessDepth = 0.014 * S;
  const hingeHalfZ = 0.024 * S;
  const ridgeY = footH + leafLen * Math.cos(tiltRad);
  const footZ = hingeHalfZ + leafLen * Math.sin(tiltRad);
  const legX = leafW * 0.5 - borderW * 0.45;
  const stayY = ridgeY * 0.34;
  const stayFrac = (ridgeY - stayY) / (leafLen * Math.cos(tiltRad));
  const stayZ = hingeHalfZ + stayFrac * leafLen * Math.sin(tiltRad);
  const ridgeW = leafW + 0.045 * S;
  const ridgeH = 0.056 * S;
  const ridgeD = 0.078 * S;
  const awningOverhangZ = 0.22 * S;
  const awningH = 0.14 * S;
  const topSocketY = hasAwningAndLights ? ridgeY + ridgeH + 0.19 * S : ridgeY + ridgeH + 0.03 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, tiltRad, footH, leafW, leafLen, frameThick, borderW, legStubLen, boardH,
    recessDepth, hingeHalfZ, ridgeY, footZ, legX, stayY, stayZ,
    ridgeW, ridgeH, ridgeD, awningOverhangZ, awningH, topSocketY, smoothness
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matSlate = makeMat('mat_sign_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02
  });
  const matStripeA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripeB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCroissant = makeMat('mat_croissant_glaze', 'organic_skin', {
    color: pal.croissant, roughness: 0.44, metalness: 0.04
  });
  const matChalk = makeMat('mat_chalk_pastel', 'primary_surface', {
    color: pal.chalk, roughness: 0.86, metalness: 0.01
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_patisserie;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_slate) matByName.mat_sign_slate.color.set(p.slate);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_croissant_glaze) matByName.mat_croissant_glaze.color.set(p.croissant);
    if (matByName.mat_chalk_pastel) matByName.mat_chalk_pastel.color.set(p.chalk);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_bulb, gHex, 0.16);
      setNightEmissive(matByName.mat_fairy_bulb, gHex, 1.65);
    }
  });

  const matMenuFront = makeCanvasDecal('mat_bakery_menu_front', (ctx, w, h) => {
    ctx.fillStyle = '#252B31';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255, 246, 229, 0.04)';
    ctx.fillRect(18, 18, w - 36, h - 36);

    ctx.strokeStyle = '#FFF6E5';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.strokeStyle = 'rgba(255, 214, 138, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, w - 60, h - 60);

    ctx.fillStyle = '#FFD166';
    ctx.textAlign = 'center';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('FRESH BAKERY', w * 0.5, 92, w - 88);

    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(64, 112);
    ctx.lineTo(w - 64, 112);
    ctx.stroke();

    ctx.fillStyle = '#F2A65A';
    ctx.beginPath();
    ctx.arc(w * 0.5, 146, 18, Math.PI * 1.05, Math.PI * 1.95);
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#F2A65A';
    ctx.stroke();

    const items = [
      ['Butter Croissant', '$3.50'],
      ['Country Sourdough', '$6.20'],
      ['Cinnamon Brioche', '$4.40'],
      ['French Baguette', '$3.80'],
      ['Almond Tart', '$4.90'],
      ['Cafe Latte + Roll', '$7.50']
    ];
    ctx.font = '24px Georgia, serif';
    let yCursor = 202;
    for (const [label, price] of items) {
      ctx.fillStyle = '#FFF6E5';
      ctx.textAlign = 'left';
      ctx.fillText(label, 52, yCursor, w - 180);
      ctx.fillStyle = '#FFD166';
      ctx.textAlign = 'right';
      ctx.fillText(price, w - 52, yCursor, 100);
      ctx.strokeStyle = 'rgba(255, 246, 229, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(52, yCursor + 12);
      ctx.lineTo(w - 52, yCursor + 12);
      ctx.stroke();
      yCursor += 42;
    }

    ctx.fillStyle = '#C93B4B';
    ctx.fillRect(82, h - 76, w - 164, 34);
    ctx.fillStyle = '#FFF6E5';
    ctx.textAlign = 'center';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('BAKED FRESH DAILY', w * 0.5, h - 52, w - 184);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02 });

  const matMenuBack = makeCanvasDecal('mat_bakery_menu_back', (ctx, w, h) => {
    ctx.fillStyle = '#252B31';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#FFF6E5';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.strokeStyle = 'rgba(255, 214, 138, 0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, w - 60, h - 60);

    ctx.fillStyle = '#FFD166';
    ctx.textAlign = 'center';
    ctx.font = 'bold 38px Georgia, serif';
    ctx.fillText("TODAY'S SPECIAL", w * 0.5, 96, w - 88);

    ctx.strokeStyle = '#FFF6E5';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(w * 0.5 - 52, 168, 104, 86, 16);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w * 0.5 + 54, 210, 22, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();

    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 3;
    for (const sx of [-22, 0, 22]) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + sx, 152);
      ctx.quadraticCurveTo(w * 0.5 + sx - 8, 136, w * 0.5 + sx + 4, 122);
      ctx.stroke();
    }

    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('WARM FROM THE OVEN', w * 0.5, 322, w - 88);
    ctx.fillStyle = '#F2A65A';
    ctx.font = '24px Georgia, serif';
    ctx.fillText('Morning Pastry & Coffee', w * 0.5, 366, w - 88);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('OPEN 7:00 AM - 6:00 PM', w * 0.5, 428, w - 88);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02 });

  // 1. Flat-grounded protective brass/iron foot shoes (4 corners on y = 0)
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH, 0.088 * S, 0.012 * S, 2, L.smoothness));
  const shoeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.076 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const shoe = makeMesh(`sign_foot_shoe_${tag}`, shoeGeo, matIron);
      shoe.position.set(sx * L.legX, L.footH * 0.5, sz * L.footZ);
      animGroup.add(shoe);

      const cap = makeMesh(`sign_foot_cap_${tag}`, shoeCapGeo, matBrass);
      cap.position.set(sx * L.legX, L.footH + 0.004 * S, sz * L.footZ);
      animGroup.add(cap);
    }
  }
  shoeGeo.dispose();
  shoeCapGeo.dispose();

  // 2. Front & Back A-Frame Leaves (pivoted cleanly from top ridge)
  const frameGeoFront = makeRecessedPanel(L.leafW, L.boardH, L.frameThick, L.borderW, L.recessDepth, 0.010 * S, { upAxis: '+z' });
  const frameGeoBack = makeRecessedPanel(L.leafW, L.boardH, L.frameThick, L.borderW, L.recessDepth, 0.010 * S, { upAxis: '-z' });
  const slateW = L.leafW - L.borderW * 2.0 - 0.006 * S;
  const slateH = L.boardH - L.borderW * 2.0 - 0.006 * S;
  const slateThick = 0.012 * S;
  const slateGeo = makeRoundedBox(slateW, slateH, slateThick, 0.004 * S, 1, 2.6);
  const legPostGeo = makeRoundedBox(L.borderW * 0.92, L.legStubLen + 0.06 * S, L.frameThick * 0.94, 0.010 * S, 2, L.smoothness);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.066 * S, L.frameThick + 0.014 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  const buildLeaf = (isFront) => {
    const sideName = isFront ? 'front' : 'back';
    const zSign = isFront ? 1 : -1;
    const leafGroup = makeGroup(`sign_leaf_${sideName}`);
    leafGroup.position.set(0, L.ridgeY, zSign * L.hingeHalfZ);
    leafGroup.rotation.x = isFront ? -L.tiltRad : L.tiltRad;
    animGroup.add(leafGroup);

    const boardCenterY = -L.boardH * 0.5 - 0.012 * S;
    const frameMesh = markNamedPart(makeMesh(`sign_frame_${sideName}`, isFront ? frameGeoFront : frameGeoBack, matWood));
    frameMesh.position.set(0, boardCenterY, 0);
    leafGroup.add(frameMesh);

    const slateZ = zSign * (L.frameThick * 0.5 - L.recessDepth + slateThick * 0.5 - 0.002 * S);
    const slateMesh = markNamedPart(makeMesh(`sign_slate_${sideName}`, slateGeo, matSlate));
    slateMesh.position.set(0, boardCenterY, slateZ);
    leafGroup.add(slateMesh);

    mountSurfaceDecal(`menu_decal_${sideName}`, slateMesh, isFront ? matMenuFront : matMenuBack, [slateW * 0.96, slateH * 0.96], {
      face: isFront ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: leafGroup
    });

    for (const sx of [-1, 1]) {
      const legMesh = makeMesh(`sign_leg_${sideName}_${sx > 0 ? 'l' : 'r'}`, legPostGeo, matWoodDark);
      legMesh.position.set(sx * L.legX, -L.boardH - L.legStubLen * 0.5 + 0.01 * S, 0);
      leafGroup.add(legMesh);

      for (const sy of [-1, 1]) {
        const cTag = `${sideName}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const bracket = makeMesh(`sign_bracket_${cTag}`, cornerBracketGeo, matBrass);
        bracket.position.set(
          sx * (L.leafW * 0.5 - 0.026 * S),
          boardCenterY + sy * (L.boardH * 0.5 - 0.026 * S),
          0
        );
        leafGroup.add(bracket);

        const riv = makeMesh(`sign_rivet_${cTag}`, rivetGeo, matIron);
        riv.position.set(
          sx * (L.leafW * 0.5 - 0.026 * S),
          boardCenterY + sy * (L.boardH * 0.5 - 0.026 * S),
          zSign * (L.frameThick * 0.5 + 0.010 * S)
        );
        leafGroup.add(riv);
      }
    }

    return { leafGroup, boardCenterY };
  };

  const frontRes = buildLeaf(true);
  buildLeaf(false);
  frameGeoFront.dispose();
  frameGeoBack.dispose();
  slateGeo.dispose();
  legPostGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Chalk Ledge Tray, Pastel Chalk Sticks & Felt Eraser
  const ledgeW = L.leafW * 0.84;
  const ledgeH = 0.030 * S;
  const ledgeD = 0.068 * S;
  const ledgeY = -L.boardH + 0.022 * S;
  const ledgeZ = L.frameThick * 0.5 + ledgeD * 0.5 - 0.010 * S;
  const ledgeGeo = makeRoundedBox(ledgeW, ledgeH, ledgeD, 0.008 * S, 2, L.smoothness);
  const ledgeMesh = markNamedPart(makeMesh('chalk_ledge_tray', ledgeGeo, matWoodDark));
  ledgeMesh.position.set(0, ledgeY, ledgeZ);
  frontRes.leafGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const chalkGeo = makeLatheProfile([
    [0, -0.036 * S], [0.008 * S, -0.036 * S], [0.008 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const [idx, cx, rotY] of [[1, -0.14 * S, 0.14], [2, -0.06 * S, -0.22]]) {
    const chalk = makeMesh(`chalk_stick_${idx}`, chalkGeo, matChalk);
    chalk.rotation.z = -Math.PI * 0.5;
    chalk.rotation.y = rotY + (rand() - 0.5) * 0.08;
    chalk.position.set(cx, ledgeY + ledgeH * 0.5 + 0.007 * S, ledgeZ + 0.004 * S);
    frontRes.leafGroup.add(chalk);
  }
  chalkGeo.dispose();

  const eraserBodyGeo = makeRoundedBox(0.095 * S, 0.020 * S, 0.038 * S, 0.005 * S, 1, 2.5);
  const eraserFeltGeo = makeRoundedBox(0.098 * S, 0.012 * S, 0.040 * S, 0.003 * S, 1, 2.5);
  const eraserBody = makeMesh('chalk_eraser_wood', eraserBodyGeo, matWood);
  eraserBody.position.set(0.15 * S, ledgeY + ledgeH * 0.5 + 0.021 * S, ledgeZ + 0.002 * S);
  eraserBody.rotation.y = -0.12 + (rand() - 0.5) * 0.06;
  frontRes.leafGroup.add(eraserBody);
  const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matIron);
  eraserFelt.position.set(0.15 * S, ledgeY + ledgeH * 0.5 + 0.006 * S, ledgeZ + 0.002 * S);
  eraserFelt.rotation.y = eraserBody.rotation.y;
  frontRes.leafGroup.add(eraserFelt);
  eraserBodyGeo.dispose();
  eraserFeltGeo.dispose();

  // 4. Side Folding Brass Stay Struts & Knuckles
  const knuckleGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * (L.legX + 0.012 * S);
    makeStrutBetween(
      `stay_strut_front_${tag}`,
      [xPos, L.stayY, L.stayZ],
      [xPos, L.stayY + 0.018 * S, 0],
      [0.009 * S, 0.009 * S],
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `stay_strut_back_${tag}`,
      [xPos, L.stayY + 0.018 * S, 0],
      [xPos, L.stayY, -L.stayZ],
      [0.009 * S, 0.009 * S],
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    const knuckle = makeMesh(`stay_knuckle_${tag}`, knuckleGeo, matIron);
    knuckle.position.set(xPos, L.stayY + 0.018 * S, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Top Ridge Beam & Twin Brass Barrel Hinges
  const ridgeGeo = makeRoundedBox(L.ridgeW, L.ridgeH, L.ridgeD, 0.016 * S, 2, L.smoothness);
  const ridgeMesh = markNamedPart(makeMesh('sign_top_ridge', ridgeGeo, matWoodDark));
  ridgeMesh.position.set(0, L.ridgeY + L.ridgeH * 0.35, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.048 * S], [0.017 * S, -0.048 * S], [0.020 * S, -0.036 * S],
    [0.017 * S, -0.012 * S], [0.020 * S, 0], [0.017 * S, 0.012 * S],
    [0.020 * S, 0.036 * S], [0.017 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`ridge_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    hinge.rotation.z = -Math.PI * 0.5;
    hinge.position.set(sx * (L.leafW * 0.30), L.ridgeY + L.ridgeH * 0.72, 0);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // 6. Structure Knob: Scalloped Bakery Awning + Fairy Lights + Hanging Croissant Emblem OR Minimalist Bistro Clip-Lamp
  if (hasAwningAndLights) {
    const awningW = L.ridgeW + 0.08 * S;
    const awningBaseY = L.ridgeY + L.ridgeH * 0.65;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;
    const awningSlopeLen = Math.hypot(L.awningOverhangZ, L.awningH);
    const awningTilt = Math.atan2(L.awningH, L.awningOverhangZ);

    const stripeGeo = makeRoundedBox(stripeW * 0.99, 0.026 * S, awningSlopeLen, 0.008 * S, 2, L.smoothness);
    const scallopGeo = makeLatheProfile([
      [0, -0.012 * S], [stripeW * 0.46, -0.012 * S], [stripeW * 0.46, 0.012 * S], [0, 0.012 * S]
    ], 12);

    const awningGroup = markNamedPart(makeGroup('bakery_awning_canopy'));
    awningGroup.position.set(0, awningBaseY + L.awningH, 0);
    animGroup.add(awningGroup);

    for (let i = 0; i < stripeCount; i++) {
      const xStripe = -awningW * 0.5 + stripeW * (i + 0.5);
      const stripeMat = i % 2 === 0 ? matStripeB : matStripeA;

      const slat = makeMesh(`awning_slat_${i + 1}`, stripeGeo, stripeMat);
      slat.position.set(xStripe, -L.awningH * 0.45, L.awningOverhangZ * 0.5);
      slat.rotation.x = awningTilt;
      awningGroup.add(slat);

      const scallop = makeMesh(`awning_scallop_${i + 1}`, scallopGeo, stripeMat);
      scallop.rotation.x = Math.PI * 0.5;
      scallop.position.set(xStripe, -L.awningH - 0.014 * S, L.awningOverhangZ - 0.004 * S);
      awningGroup.add(scallop);
    }
    stripeGeo.dispose();
    scallopGeo.dispose();

    for (const sx of [-1, 1]) {
      const bx = sx * (L.ridgeW * 0.44);
      const bracketPts = [
        [bx, awningBaseY - 0.02 * S, 0.01 * S],
        [bx, awningBaseY + 0.02 * S, L.awningOverhangZ * 0.48],
        [bx, awningBaseY + 0.01 * S, L.awningOverhangZ * 0.92]
      ];
      const brkGeo = makeTaperedTube(bracketPts, [0.012 * S, 0.010 * S, 0.009 * S], 10, 8);
      const brk = makeMesh(`awning_bracket_${sx > 0 ? 'l' : 'r'}`, brkGeo, matIron);
      animGroup.add(brk);
      brkGeo.dispose();
    }

    // 5 Warm Fairy Bulbs under the front awning lip
    const bulbCount = 5;
    const bulbSocketGeo = makeLatheProfile([
      [0, -0.012 * S], [0.011 * S, -0.012 * S], [0.012 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const bulbGeo = new THREE.SphereGeometry(0.021 * S, 12, 10);
    const bulbY = awningBaseY - 0.012 * S;
    const bulbZ = L.awningOverhangZ * 0.80;
    for (let b = 0; b < bulbCount; b++) {
      const t = bulbCount > 1 ? b / (bulbCount - 1) - 0.5 : 0;
      const bx = t * (awningW * 0.74);
      const sock = makeMesh(`fairy_socket_${b + 1}`, bulbSocketGeo, matBrass);
      sock.position.set(bx, bulbY + 0.018 * S, bulbZ);
      animGroup.add(sock);

      const bulb = makeMesh(`fairy_bulb_${b + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, bulbY - 0.006 * S, bulbZ);
      animGroup.add(bulb);
    }
    bulbSocketGeo.dispose();
    bulbGeo.dispose();

    // Decorative Top Brass Arch + Gently Swinging 3D Croissant Crest Medallion
    const archSpan = 0.24 * S;
    const archTopY = awningBaseY + L.awningH + 0.16 * S;
    const archPts = [
      [-archSpan * 0.5, awningBaseY + L.awningH - 0.015 * S, 0],
      [-archSpan * 0.42, archTopY - 0.02 * S, 0],
      [0, archTopY, 0],
      [archSpan * 0.42, archTopY - 0.02 * S, 0],
      [archSpan * 0.5, awningBaseY + L.awningH - 0.015 * S, 0]
    ];
    const archGeo = makeTaperedTube(archPts, [0.012 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.012 * S], 14, 8);
    const archMesh = markNamedPart(makeMesh('crest_brass_arch', archGeo, matBrass));
    animGroup.add(archMesh);
    archGeo.dispose();

    const emblemPivot = markNamedPart(mountPivotAtLocal('emblem_pivot', animGroup, [0, archTopY - 0.01 * S, 0], {
      role: 'hanging_emblem',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-18, 18] },
      idleMotion: { swayAmpDeg: 4, swayHz: 0.65 }
    }));

    const plaqueCenterY = -0.078 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `emblem_link_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.048 * S, 0.005 * S, 0],
        [sx * 0.048 * S, plaqueCenterY + 0.045 * S, 0],
        [0.005 * S, 0.005 * S],
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: emblemPivot }
      );
    }

    const plaquePts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      plaquePts.push([Math.cos(a) * 0.095 * S, Math.sin(a) * 0.056 * S]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.022 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const plaqueMesh = markNamedPart(makeMesh('croissant_plaque', plaqueGeo, matWoodDark));
    plaqueMesh.position.set(0, plaqueCenterY, 0);
    emblemPivot.add(plaqueMesh);
    plaqueGeo.dispose();

    const croisPts = [
      [-0.062 * S, -0.014 * S, 0],
      [-0.036 * S, 0.016 * S, 0],
      [0, 0.026 * S, 0],
      [0.036 * S, 0.016 * S, 0],
      [0.062 * S, -0.014 * S, 0]
    ];
    const croisGeo = makeTaperedTube(croisPts, [0.008 * S, 0.018 * S, 0.024 * S, 0.018 * S, 0.008 * S], 14, 10);
    for (const sz of [-1, 1]) {
      const crois = makeMesh(`croissant_emblem_${sz > 0 ? 'front' : 'back'}`, croisGeo, matCroissant);
      crois.position.set(0, plaqueCenterY - 0.004 * S, sz * 0.014 * S);
      emblemPivot.add(crois);
    }
    croisGeo.dispose();
  } else {
    // Minimalist Bistro Brass Finials + Compact Top Clip-On Reading Lamp
    const finialGeo = makeLatheProfile([
      [0, -0.01 * S], [0.018 * S, 0], [0.024 * S, 0.022 * S], [0.014 * S, 0.042 * S], [0, 0.048 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * (L.ridgeW * 0.44), L.ridgeY + L.ridgeH * 0.80, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();

    const lampArmPts = [
      [0, L.ridgeY + L.ridgeH * 0.72, 0],
      [0, L.ridgeY + L.ridgeH + 0.045 * S, 0.035 * S],
      [0, L.ridgeY + L.ridgeH + 0.038 * S, 0.115 * S]
    ];
    const lampArmGeo = makeTaperedTube(lampArmPts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 8);
    animGroup.add(makeMesh('bistro_lamp_arm', lampArmGeo, matBrass));
    lampArmGeo.dispose();

    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, L.smoothness));
    const lampHood = markNamedPart(makeMesh('bistro_lamp_hood', lampHoodGeo, matIron));
    lampHood.position.set(0, L.ridgeY + L.ridgeH + 0.034 * S, 0.125 * S);
    lampHood.rotation.x = 0.25;
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampLensGeo = makeRoundedBox(0.15 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const lampLens = makeMesh('bistro_lamp_lens', lampLensGeo, matBulb, false);
    lampLens.position.set(0, L.ridgeY + L.ridgeH + 0.020 * S, 0.122 * S);
    lampLens.rotation.x = 0.25;
    animGroup.add(lampLens);
    lampLensGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', frontRes.leafGroup, [0, ledgeY + ledgeH * 0.5, ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bakery_menu_sign',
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