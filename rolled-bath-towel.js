// Asset: rolled_bath_towel | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Cozy Spa Rolled Bath Towel Set

export const meta = {
  id: 'rolled_bath_towel',
  name: 'Rolled Bath Towel',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'placeable_floor', 'spa_decor', 'customizable_colorway'],
  sceneTags: ['bathroom', 'spa', 'towel', 'linen', 'interior', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the highest rolled bath towel for stacking small spa items or soap bars',
    tabletop_center: 'Tray deck accent anchor beside the towel roll for small bottles or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_cream',
      options: ['spa_cream', 'coastal_sage', 'hotel_slate', 'terracotta_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    rollCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSpaTray: {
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
      label: 'Spa Pyramid Trio',
      values: { colorway: 'spa_cream', accentColor: '', towelLength: 0.42, rollCount: 3, hasSpaTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Roll Minimal',
      values: { colorway: 'coastal_sage', accentColor: '', towelLength: 0.34, rollCount: 1, hasSpaTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Resort Caddy',
      values: { colorway: 'hotel_slate', accentColor: '', towelLength: 0.54, rollCount: 3, hasSpaTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Candlelit Spa',
      values: { colorway: 'terracotta_linen', accentColor: '#FF9E2C', towelLength: 0.44, rollCount: 3, hasSpaTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Twin Countertop Pair',
      values: { colorway: 'coastal_sage', accentColor: '#D4A24C', towelLength: 0.46, rollCount: 2, hasSpaTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_bathroom_vanity',
    'ceramic_soap_dispenser',
    'bamboo_laundry_hamper',
    'wall_mounted_towel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_cream', 'coastal_sage', 'hotel_slate', 'terracotta_linen'], 'spa_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelLength = clamp(options.towelLength, 0.32, 0.56, 0.42);
  const rollCount = clampInt(options.rollCount, 1, 3, 3);
  const hasSpaTray = options.hasSpaTray !== undefined ? Boolean(options.hasSpaTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelLength, rollCount, hasSpaTray, nightMode, scale: scaleVal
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
    spa_cream:        { terry: '#F4EDE1', terryAlt: '#E9DFCE', dobby: '#C9B79C', ribbon: '#6E8B74', wood: '#9C6B3F', ceramic: '#EAE4D8', brass: '#D4A24C', glow: '#FF9E2C' },
    coastal_sage:     { terry: '#C8D8CC', terryAlt: '#DCE6DE', dobby: '#8CA492', ribbon: '#476A6F', wood: '#B88C5A', ceramic: '#F2EFE9', brass: '#C8A458', glow: '#FFB347' },
    hotel_slate:      { terry: '#D8DEE6', terryAlt: '#B6C0CC', dobby: '#687382', ribbon: '#2F455C', wood: '#6E4726', ceramic: '#3A414A', brass: '#C4CCD4', glow: '#FF9E2C' },
    terracotta_linen: { terry: '#DFB69D', terryAlt: '#EFE3D6', dobby: '#A6634B', ribbon: '#6D4337', wood: '#845430', ceramic: '#F4ECE1', brass: '#D9A54C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_cream;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRoll = 0.078 * S;
  const towelLen = towelLength * S;
  const halfLen = towelLen * 0.5;
  const footH = 0.018 * S;
  const trayBaseH = 0.020 * S;
  const trayRimH = 0.036 * S;
  const trayWallT = 0.022 * S;
  const rCandle = 0.036 * S;
  const candleH = 0.068 * S;
  const trayDeckY = hasSpaTray ? (footH + trayBaseH) : 0;
  const candleGap = 0.022 * S;
  const candleBayW = hasSpaTray ? (rCandle * 2 + candleGap + 0.024 * S) : 0;
  const trayInnerW = towelLen + 0.044 * S + candleBayW;
  const trayInnerD = (rollCount >= 2 ? (rRoll * 4 + 0.056 * S) : (rRoll * 2 + 0.064 * S));
  const trayW = trayInnerW + trayWallT * 2;
  const trayD = trayInnerD + trayWallT * 2;
  const stackX = hasSpaTray ? (-candleBayW * 0.44) : 0;
  const candleX = stackX + halfLen + candleGap + rCandle;
  const candleZ = (rollCount >= 2 ? rRoll * 0.55 : 0);
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rRoll, towelLen, halfLen, footH, trayBaseH, trayRimH, trayWallT,
    rCandle, candleH, trayDeckY, candleBayW, trayInnerW, trayInnerD,
    trayW, trayD, stackX, candleX, candleZ, smoothK
  });

  const matTerry = makeMat('mat_towel_terry', 'cloth_accent', {
    color: pal.terry, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.65, aoMode: 'warm'
  });
  const matTerryAlt = makeMat('mat_towel_terry_alt', 'cloth_accent', {
    color: pal.terryAlt, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.65, aoMode: 'warm'
  });
  const matTerryCore = makeMat('mat_towel_core', 'cloth_accent', {
    color: pal.dobby, roughness: 0.92, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matDobby = makeMat('mat_towel_dobby', 'secondary_trim', {
    color: pal.dobby, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket', normalScale: 0.72, aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_towel_ribbon', 'cloth_accent', {
    color: ribbonHex, roughness: 0.46, metalness: 0.04, microKind: 'cloth', normalScale: 0.35
  });
  const matWood = makeMat('mat_spa_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_spa_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.04
  });
  const matBrass = makeMat('mat_spa_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_spa_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTagDecal = makeCanvasDecal('mat_towel_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B89A6C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#6E8B74';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 18, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A3D31';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPA LINEN', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_cream;
    const rib = rHex(applied.accentColor, p.ribbon);
    const glw = rHex(applied.accentColor, p.glow);
    if (matByName.mat_towel_terry) matByName.mat_towel_terry.color.set(p.terry);
    if (matByName.mat_towel_terry_alt) matByName.mat_towel_terry_alt.color.set(p.terryAlt);
    if (matByName.mat_towel_core) matByName.mat_towel_core.color.set(p.dobby);
    if (matByName.mat_towel_dobby) matByName.mat_towel_dobby.color.set(p.dobby);
    if (matByName.mat_towel_ribbon) matByName.mat_towel_ribbon.color.set(rib);
    if (matByName.mat_spa_wood) matByName.mat_spa_wood.color.set(p.wood);
    if (matByName.mat_spa_ceramic) matByName.mat_spa_ceramic.color.set(p.ceramic);
    if (matByName.mat_spa_brass) matByName.mat_spa_brass.color.set(p.brass);
    if (matByName.mat_spa_glow) {
      matByName.mat_spa_glow.color.set(glw);
      setDayEmissive(matByName.mat_spa_glow, glw, 0.22);
      setNightEmissive(matByName.mat_spa_glow, glw, 1.55);
    }
  });

  const radSeg = lodSeg(20, 12);
  const spiralTubSeg = lodSeg(14, 8);
  const hl = L.halfLen;
  const r0 = L.rRoll;

  const bodyGeo = makeLatheProfile([
    [0, -hl + 0.008 * S],
    [r0 * 0.80, -hl + 0.006 * S],
    [r0 * 0.96, -hl + 0.016 * S],
    [r0 * 1.00, -hl * 0.65],
    [r0 * 1.025, 0],
    [r0 * 1.00, hl * 0.65],
    [r0 * 0.96, hl - 0.016 * S],
    [r0 * 0.80, hl - 0.006 * S],
    [0, hl - 0.008 * S]
  ], radSeg);

  const dobbyW = 0.036 * S;
  const dobbyGeo = makeLatheProfile([
    [r0 * 0.98, -dobbyW * 0.5],
    [r0 * 1.032, -dobbyW * 0.42],
    [r0 * 1.036, 0],
    [r0 * 1.032, dobbyW * 0.42],
    [r0 * 0.98, dobbyW * 0.5]
  ], radSeg);

  const stripeW = 0.009 * S;
  const stripeGeo = makeLatheProfile([
    [r0 * 0.99, -stripeW * 0.5],
    [r0 * 1.044, 0],
    [r0 * 0.99, stripeW * 0.5]
  ], radSeg);

  const ribbonW = 0.032 * S;
  const ribbonWrapGeo = makeLatheProfile([
    [r0 * 1.00, -ribbonW * 0.5],
    [r0 * 1.052, -ribbonW * 0.40],
    [r0 * 1.056, 0],
    [r0 * 1.052, ribbonW * 0.40],
    [r0 * 1.00, ribbonW * 0.5]
  ], radSeg);

  const corePlugGeo = makeSmoothBlob(r0 * 0.24, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.45, scaleY: 1.0, scaleZ: 1.0, seed: 11
  });

  const hemLipGeo = makeRoundedBox(L.towelLen * 0.92, 0.014 * S, 0.022 * S, 0.006 * S, 2, 2.2);
  const knotGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 19
  });
  const tagGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const eyeletGeo = new THREE.TorusGeometry(0.008 * S, 0.0022 * S, 6, 10);
  const beadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  function makeSpiralGeo(sx, rStart, rEnd, thStart, thEnd, tubeR) {
    const pts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const th = thStart + (thEnd - thStart) * t;
      const rad = rStart + (rEnd - rStart) * t;
      const xPos = sx * (hl - 0.001 * S + 0.004 * S * Math.sin(t * Math.PI));
      pts.push([xPos, Math.sin(th) * rad, Math.cos(th) * rad]);
    }
    return makeTaperedTube(pts, tubeR, spiralTubSeg, 6, {
      profile: 'strap',
      aspect: 1.55,
      normalHint: [sx, 0, 0],
      capEnds: true
    });
  }

  const spiralGeosL = [
    makeSpiralGeo(-1, r0 * 0.26, r0 * 0.48, 0.3, Math.PI * 1.55, 0.0095 * S),
    makeSpiralGeo(-1, r0 * 0.48, r0 * 0.70, Math.PI * 1.45, Math.PI * 2.85, 0.010 * S),
    makeSpiralGeo(-1, r0 * 0.70, r0 * 0.90, Math.PI * 2.75, Math.PI * 4.10, 0.0105 * S)
  ];
  const spiralGeosR = [
    makeSpiralGeo(1, r0 * 0.26, r0 * 0.48, 0.6, Math.PI * 1.85, 0.0095 * S),
    makeSpiralGeo(1, r0 * 0.48, r0 * 0.70, Math.PI * 1.75, Math.PI * 3.15, 0.010 * S),
    makeSpiralGeo(1, r0 * 0.70, r0 * 0.90, Math.PI * 3.05, Math.PI * 4.40, 0.0105 * S)
  ];

  function buildSingleTowelRoll(idx, cx, cy, cz, yawRad, useAltTerry, isHeroBow) {
    const grp = markNamedPart(makeGroup(`towel_roll_${idx}`));
    grp.position.set(cx, cy, cz);
    grp.rotation.y = yawRad;
    animGroup.add(grp);

    const tMat = useAltTerry ? matTerryAlt : matTerry;

    const body = markNamedPart(makeMesh(`towel_${idx}_body`, bodyGeo, tMat));
    body.rotation.z = -Math.PI * 0.5;
    grp.add(body);

    for (const sx of [-1, 1]) {
      const sideTag = sx < 0 ? 'l' : 'r';
      const sGeos = sx < 0 ? spiralGeosL : spiralGeosR;
      for (let si = 0; si < sGeos.length; si++) {
        const sp = makeMesh(`towel_${idx}_spiral_${sideTag}_${si + 1}`, sGeos[si], si === 0 ? matTerryCore : tMat);
        grp.add(sp);
      }

      const core = makeMesh(`towel_${idx}_core_${sideTag}`, corePlugGeo, matTerryCore);
      core.position.set(sx * (hl - 0.006 * S), 0, 0);
      grp.add(core);

      const dobby = makeMesh(`towel_${idx}_dobby_${sideTag}`, dobbyGeo, matDobby);
      dobby.rotation.z = -Math.PI * 0.5;
      dobby.position.set(sx * (hl * 0.66), 0, 0);
      grp.add(dobby);

      const stripe = makeMesh(`towel_${idx}_stripe_${sideTag}`, stripeGeo, matRibbon);
      stripe.rotation.z = -Math.PI * 0.5;
      stripe.position.set(sx * (hl * 0.56), 0, 0);
      grp.add(stripe);
    }

    const hemLip = makeMesh(`towel_${idx}_hem_lip`, hemLipGeo, tMat);
    hemLip.position.set(0, -r0 * 0.72, -r0 * 0.66);
    hemLip.rotation.x = 0.65;
    grp.add(hemLip);

    const wrap = markNamedPart(makeMesh(`towel_${idx}_ribbon_wrap`, ribbonWrapGeo, matRibbon));
    wrap.rotation.z = -Math.PI * 0.5;
    grp.add(wrap);

    const bowAngle = isHeroBow ? 0.55 : 0.92;
    const bowY = Math.cos(bowAngle) * (r0 * 1.06);
    const bowZ = Math.sin(bowAngle) * (r0 * 1.06);

    const knot = makeMesh(`towel_${idx}_bow_knot`, knotGeo, matRibbon);
    knot.position.set(0, bowY, bowZ);
    knot.rotation.x = bowAngle;
    grp.add(knot);

    for (const sx of [-1, 1]) {
      const bTag = sx < 0 ? 'l' : 'r';
      const loopPts = [
        [0, bowY, bowZ],
        [sx * 0.024 * S, bowY + 0.018 * S, bowZ + 0.018 * S],
        [sx * 0.044 * S, bowY + 0.008 * S, bowZ + 0.014 * S],
        [sx * 0.032 * S, bowY - 0.008 * S, bowZ + 0.006 * S],
        [0, bowY, bowZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.005 * S, 0.009 * S, 0.008 * S, 0.006 * S, 0.005 * S], 10, 6, {
        profile: 'ribbon', aspect: 1.6, capEnds: true
      });
      const loopMesh = makeMesh(`towel_${idx}_bow_loop_${bTag}`, loopGeo, matRibbon);
      grp.add(loopMesh);
      loopGeo.dispose();

      const tailPts = [
        [0, bowY - 0.004 * S, bowZ],
        [sx * 0.018 * S, bowY - 0.024 * S, bowZ + 0.014 * S],
        [sx * 0.032 * S, bowY - 0.048 * S, bowZ + 0.020 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.006 * S, 0.0075 * S, 0.0055 * S], 8, 6, {
        profile: 'ribbon', aspect: 1.8, capEnds: true
      });
      const tailMesh = makeMesh(`towel_${idx}_bow_tail_${bTag}`, tailGeo, matRibbon);
      grp.add(tailMesh);
      tailGeo.dispose();

      const bead = makeMesh(`towel_${idx}_tail_bead_${bTag}`, beadGeo, matBrass);
      bead.position.set(sx * 0.033 * S, bowY - 0.050 * S, bowZ + 0.020 * S);
      grp.add(bead);
    }

    if (isHeroBow) {
      const eyelet = makeMesh(`towel_${idx}_tag_ring`, eyeletGeo, matBrass);
      eyelet.position.set(0.014 * S, bowY - 0.014 * S, bowZ + 0.014 * S);
      eyelet.rotation.y = 0.4;
      grp.add(eyelet);

      const tagMesh = markNamedPart(makeMesh(`towel_${idx}_brand_tag`, tagGeo, matCeramic));
      tagMesh.position.set(0.026 * S, bowY - 0.032 * S, bowZ + 0.020 * S);
      tagMesh.rotation.set(-0.35, 0.18, -0.22);
      grp.add(tagMesh);

      mountSurfaceDecal(`towel_${idx}_tag_decal`, tagMesh, matTagDecal, [0.048 * S, 0.024 * S], {
        face: '+z',
        surfaceOffset: 0.0025 * S,
        parent: grp
      });
    }

    return grp;
  }

  const embed = hasSpaTray ? (0.004 * S) : 0;
  const botY = L.trayDeckY + r0 - embed;
  let topCenterY = botY + r0;

  if (rollCount === 1) {
    buildSingleTowelRoll(1, L.stackX, botY, 0, (rand() - 0.5) * 0.03, false, true);
  } else if (rollCount === 2) {
    const dz = r0 + 0.006 * S;
    buildSingleTowelRoll(1, L.stackX, botY, dz, 0.015, false, true);
    buildSingleTowelRoll(2, L.stackX, botY, -dz, -0.015, true, false);
  } else {
    const dz = r0 + 0.006 * S;
    const centerDist = 2 * r0 + 0.002 * S;
    const topY = botY + Math.sqrt(Math.max(0.001, centerDist * centerDist - dz * dz));
    buildSingleTowelRoll(1, L.stackX, botY, dz, 0.012, true, false);
    buildSingleTowelRoll(2, L.stackX, botY, -dz, -0.014, false, false);
    buildSingleTowelRoll(3, L.stackX, topY, 0, 0.008, false, true);
    topCenterY = topY + r0;
  }

  if (hasSpaTray) {
    const trayGroup = markNamedPart(makeGroup('spa_bamboo_tray'));
    animGroup.add(trayGroup);

    const railH = L.trayRimH;
    const railY = L.footH + railH * 0.5;
    const railFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, railH, L.trayWallT, 0.006 * S, 2, L.smoothK));
    const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayWallT, railH, L.trayInnerD + 0.004 * S, 0.006 * S, 2, L.smoothK));

    for (const sz of [-1, 1]) {
      const rFB = makeMesh(`tray_rail_${sz > 0 ? 'f' : 'b'}`, railFrontBackGeo, matWood);
      rFB.position.set(0, railY, sz * (L.trayD * 0.5 - L.trayWallT * 0.5));
      trayGroup.add(rFB);
    }
    for (const sx of [-1, 1]) {
      const rSide = makeMesh(`tray_rail_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matWood);
      rSide.position.set(sx * (L.trayW * 0.5 - L.trayWallT * 0.5), railY, 0);
      trayGroup.add(rSide);

      const handleSpan = Math.min(L.trayD * 0.42, 0.14 * S);
      const hPts = [
        [sx * (L.trayW * 0.5 - 0.004 * S), railY + 0.004 * S, -handleSpan * 0.5],
        [sx * (L.trayW * 0.5 + 0.022 * S), railY + 0.012 * S, -handleSpan * 0.36],
        [sx * (L.trayW * 0.5 + 0.022 * S), railY + 0.012 * S, handleSpan * 0.36],
        [sx * (L.trayW * 0.5 - 0.004 * S), railY + 0.004 * S, handleSpan * 0.5]
      ];
      const hGeo = makeTaperedTube(hPts, 0.0065 * S, 12, 8, { capEnds: true });
      const handle = markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matBrass));
      trayGroup.add(handle);
      hGeo.dispose();
    }
    railFrontBackGeo.dispose();
    railSideGeo.dispose();

    const slatCount = 5;
    const slatD = (L.trayInnerD - 0.028 * S) / slatCount;
    const slatGeo = makeRoundedBox(L.trayInnerW + 0.008 * S, L.trayBaseH, slatD * 0.80, 0.004 * S, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
      const zSlat = -L.trayInnerD * 0.5 + 0.014 * S + (i + 0.5) * slatD;
      const slat = makeMesh(`tray_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, L.footH + L.trayBaseH * 0.5, zSlat);
      trayGroup.add(slat);
    }
    slatGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.020 * S, L.footH * 0.7], [0.018 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 10);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, railH + 0.004 * S, 0.028 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWood);
        foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), 0, sz * (L.trayD * 0.5 - 0.036 * S));
        trayGroup.add(foot);

        const cap = makeMesh(`tray_corner_bracket_${tag}`, cornerCapGeo, matBrass);
        cap.position.set(sx * (L.trayW * 0.5 - 0.010 * S), railY, sz * (L.trayD * 0.5 - 0.010 * S));
        trayGroup.add(cap);
      }
    }
    footGeo.dispose();
    cornerCapGeo.dispose();

    const candleCupGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 0.86, 0],
      [L.rCandle * 1.00, L.candleH * 0.25],
      [L.rCandle * 0.98, L.candleH * 0.92],
      [L.rCandle * 0.88, L.candleH],
      [L.rCandle * 0.78, L.candleH * 0.82],
      [0, L.candleH * 0.82]
    ], lodSeg(16, 10));
    const candleCup = markNamedPart(makeMesh('spa_candle_cup', candleCupGeo, matCeramic));
    candleCup.position.set(L.candleX, L.trayDeckY - 0.002 * S, L.candleZ);
    trayGroup.add(candleCup);
    candleCupGeo.dispose();

    const candleRimGeo = new THREE.TorusGeometry(L.rCandle * 0.91, 0.0032 * S, 6, 14);
    const candleRim = makeMesh('spa_candle_brass_rim', candleRimGeo, matBrass);
    candleRim.rotation.x = Math.PI * 0.5;
    candleRim.position.set(L.candleX, L.trayDeckY + L.candleH - 0.003 * S, L.candleZ);
    trayGroup.add(candleRim);
    candleRimGeo.dispose();

    const flameGeo = makeBeveledExtrude(
      [[0, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.020 * S], [0, 0.030 * S], [-0.006 * S, 0.020 * S], [-0.009 * S, 0.008 * S]],
      0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    );
    const flame = markNamedPart(makeMesh('spa_candle_flame', flameGeo, matGlow, false));
    flame.position.set(L.candleX, L.trayDeckY + L.candleH * 0.84, L.candleZ);
    trayGroup.add(flame);
    flameGeo.dispose();

    makeStrutBetween(
      'spa_candle_wick',
      [L.candleX, L.trayDeckY + L.candleH * 0.80, L.candleZ],
      [L.candleX, L.trayDeckY + L.candleH * 0.88, L.candleZ],
      0.0018 * S,
      matWood,
      { parent: trayGroup }
    );
  }

  bodyGeo.dispose();
  dobbyGeo.dispose();
  stripeGeo.dispose();
  ribbonWrapGeo.dispose();
  corePlugGeo.dispose();
  hemLipGeo.dispose();
  knotGeo.dispose();
  tagGeo.dispose();
  eyeletGeo.dispose();
  beadGeo.dispose();
  for (const g of spiralGeosL) g.dispose();
  for (const g of spiralGeosR) g.dispose();

  addSocket('top_stack', animGroup, [L.stackX, topCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasSpaTray) {
    addSocket('tabletop_center', animGroup, [L.candleX, L.trayDeckY, -L.candleZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_rolled_towel_set',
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