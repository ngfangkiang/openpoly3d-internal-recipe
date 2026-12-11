// Asset: ceramic_cookie_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan glazed ceramic cookie jar with hollow interior, chocolate-chip cookies, and hinged lid.
export const meta = {
  id: 'ceramic_cookie_jar',
  name: 'Ceramic Cookie Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'openable_container', 'food_prop', 'customizable_colorway'],
  sceneTags: ['ceramic', 'cookie', 'jar', 'bakery', 'kitchen', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the cookie jar',
    interior_socket: 'Hollow interior cavity for additional cookies or small treats',
    top_stack: 'Top of the ceramic lid finial for stacking lightweight kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_bakery',
      options: ['cream_bakery', 'delft_cobalt', 'sage_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasSideHandles: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Bakery Jar',
      values: { colorway: 'cream_bakery', accentColor: '', jarHeight: 0.28, hasSideHandles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Sage Canister',
      values: { colorway: 'sage_cottage', accentColor: '', jarHeight: 0.22, hasSideHandles: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Delft Cookie Jar',
      values: { colorway: 'delft_cobalt', accentColor: '', jarHeight: 0.36, hasSideHandles: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Snack Jar',
      values: { colorway: 'delft_cobalt', accentColor: '#FF9E2C', jarHeight: 0.30, hasSideHandles: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Handleless Crock',
      values: { colorway: 'sage_cottage', accentColor: '#C93B4B', jarHeight: 0.34, hasSideHandles: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'chocolate_chip_cookie_plate',
    'glazed_ceramic_milk_pitcher',
    'wooden_rolling_pin',
    'bakery_cupcake_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_bakery', 'delft_cobalt', 'sage_cottage'], 'cream_bakery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.22, 0.36, 0.28);
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasSideHandles, openAmount, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cream_bakery: {
      glaze: '#FFF4E2',
      trim: '#C96B42',
      bisque: '#CBB69C',
      gasket: '#D95D48',
      brass: '#D4A24C',
      badge: '#FF9E2C',
      labelBg: '#FFF8EC',
      labelInk: '#6E3B23'
    },
    delft_cobalt: {
      glaze: '#F2F6FC',
      trim: '#2F5FA8',
      bisque: '#C4B9AA',
      gasket: '#3A74C4',
      brass: '#D8B058',
      badge: '#00E5FF',
      labelBg: '#F4F8FF',
      labelInk: '#1F427A'
    },
    sage_cottage: {
      glaze: '#DCE6D6',
      trim: '#4D7B5B',
      bisque: '#BFA98E',
      gasket: '#C96B42',
      brass: '#CFA04B',
      badge: '#FF6B6B',
      labelBg: '#F3F7EE',
      labelInk: '#2F523B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_bakery;
  const badgeHex = resolveHex(accentColor, pal.badge);
  const trimHex = resolveHex(accentColor, pal.trim);

  const S = scaleVal;
  const footH = 0.016 * S;
  const bodyH = jarHeight * S;
  const neckH = 0.042 * S;
  const rFoot = 0.098 * S;
  const rBelly = 0.146 * S;
  const rShoulder = 0.128 * S;
  const rNeck = 0.098 * S;
  const rRim = 0.112 * S;
  const wallT = 0.014 * S;
  const rInner = rNeck - wallT;
  const innerFloorY = footH + 0.022 * S;
  const rimTopY = footH + bodyH + neckH;
  const lidHingeY = rimTopY + 0.004 * S;
  const lidHingeZ = -(rRim + 0.008 * S);
  const lidDomeH = 0.056 * S;
  const finialH = 0.046 * S;
  const lidTotalH = lidDomeH + finialH;
  const rCookie = Math.min(0.052 * S, rInner * 0.62);
  const cookieH = 0.020 * S;

  const L = strictLayout({
    S, footH, bodyH, neckH, rFoot, rBelly, rShoulder, rNeck, rRim,
    wallT, rInner, innerFloorY, rimTopY, lidHingeY, lidHingeZ,
    lidDomeH, finialH, lidTotalH, rCookie, cookieH
  });

  const matGlaze = makeMat('mat_jar_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.22, metalness: 0.04,
    clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_jar_trim', 'secondary_trim', {
    color: trimHex, roughness: 0.28, metalness: 0.05,
    clearcoat: 0.45, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matBisque = makeMat('mat_jar_bisque', 'stone_mineral', {
    color: pal.bisque, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
  });
  const matGasket = makeMat('mat_jar_gasket', 'cloth_accent', {
    color: pal.gasket, roughness: 0.72, metalness: 0.0, microKind: 'rubber', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCookie = makeMat('mat_cookie_dough', 'organic_skin', {
    color: '#C98A4B', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matChoc = makeMat('mat_choc_chip', 'secondary_trim', {
    color: '#3D2315', roughness: 0.18, metalness: 0.04, aoMode: 'warm'
  });
  const matBadgeGem = makeMat('mat_jar_badge_gem', 'emissive_core', {
    color: badgeHex, roughness: 0.14, metalness: 0.12,
    emissive: badgeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: badgeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: badgeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_bakery;
    const tHex = rHex(applied.accentColor, p.trim);
    const bHex = rHex(applied.accentColor, p.badge);
    if (matByName.mat_jar_glaze) matByName.mat_jar_glaze.color.set(p.glaze);
    if (matByName.mat_jar_trim) matByName.mat_jar_trim.color.set(tHex);
    if (matByName.mat_jar_bisque) matByName.mat_jar_bisque.color.set(p.bisque);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_badge_gem) {
      matByName.mat_jar_badge_gem.color.set(bHex);
      setDayEmissive(matByName.mat_jar_badge_gem, bHex, 0.16);
      setNightEmissive(matByName.mat_jar_badge_gem, bHex, 1.35);
    }
  });

  const outerProfile = [
    [L.rFoot * 0.96, L.footH],
    [L.rFoot * 1.12, L.footH + L.bodyH * 0.10],
    [L.rBelly * 0.96, L.footH + L.bodyH * 0.28],
    [L.rBelly, L.footH + L.bodyH * 0.50],
    [L.rBelly * 0.96, L.footH + L.bodyH * 0.72],
    [L.rShoulder, L.footH + L.bodyH * 0.88],
    [L.rNeck, L.footH + L.bodyH],
    [L.rNeck, L.footH + L.bodyH + L.neckH * 0.52],
    [L.rRim, L.footH + L.bodyH + L.neckH * 0.80],
    [L.rRim * 0.98, L.rimTopY]
  ];

  const evalOuterR = (y) => {
    if (y <= outerProfile[0][1]) return outerProfile[0][0];
    for (let i = 0; i < outerProfile.length - 1; i++) {
      const [r0, y0] = outerProfile[i];
      const [r1, y1] = outerProfile[i + 1];
      if (y <= y1) {
        const t = (y - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return outerProfile[outerProfile.length - 1][0];
  };

  const jarProfile = [
    [0, L.footH],
    ...outerProfile,
    [L.rInner * 1.04, L.rimTopY],
    [L.rInner, L.footH + L.bodyH + L.neckH * 0.45],
    [L.rInner, L.footH + L.bodyH * 0.92],
    [L.rBelly - L.wallT * 1.3, L.footH + L.bodyH * 0.50],
    [L.rFoot - L.wallT, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const jarBodyGeo = makeLatheProfile(jarProfile, 24);
  const jarBodyMesh = markNamedPart(makeMesh('jar_body', jarBodyGeo, matGlaze));
  animGroup.add(jarBodyMesh);
  jarBodyGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot * 1.00, L.footH * 0.48],
    [L.rFoot * 0.96, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('jar_foot_ring', footRingGeo, matBisque)));
  footRingGeo.dispose();

  const makeBand = (name, yCenter, bandH, protrude, mat) => {
    const y0 = yCenter - bandH * 0.5;
    const y1 = yCenter + bandH * 0.5;
    const r0 = evalOuterR(y0);
    const rMid = evalOuterR(yCenter);
    const r1 = evalOuterR(y1);
    const geo = makeLatheProfile([
      [r0 - 0.004 * S, y0],
      [r0 + protrude * 0.7, y0 + bandH * 0.18],
      [rMid + protrude, yCenter],
      [r1 + protrude * 0.7, y1 - bandH * 0.18],
      [r1 - 0.004 * S, y1]
    ], 24);
    const m = makeMesh(name, geo, mat);
    animGroup.add(m);
    geo.dispose();
    return m;
  };
  makeBand('jar_waist_band', L.footH + L.bodyH * 0.22, 0.022 * S, 0.0055 * S, matTrim);
  makeBand('jar_shoulder_band', L.footH + L.bodyH * 0.84, 0.024 * S, 0.006 * S, matTrim);
  makeBand('jar_neck_collar', L.footH + L.bodyH + L.neckH * 0.34, 0.016 * S, 0.007 * S, matBrass);

  const gasketGeo = new THREE.TorusGeometry(L.rRim * 0.94, 0.0085 * S, 10, 24);
  gasketGeo.rotateX(Math.PI * 0.5);
  const gasketMesh = markNamedPart(makeMesh('jar_gasket_ring', gasketGeo, matGasket));
  gasketMesh.position.set(0, L.rimTopY + 0.002 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const fluteAngles = [42, -42, 128, -128, 158, -158];
  for (let fi = 0; fi < fluteAngles.length; fi++) {
    const rad = (fluteAngles[fi] * Math.PI) / 180;
    const sx = Math.sin(rad);
    const cz = Math.cos(rad);
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const y = L.footH + L.bodyH * (0.26 + (k / 6) * 0.52);
      const r = evalOuterR(y) + 0.0025 * S;
      pts.push([sx * r, y, cz * r]);
    }
    const fGeo = makeTaperedTube(pts, [0.005 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.005 * S], 10, 6);
    animGroup.add(makeMesh(`jar_belly_flute_${fi + 1}`, fGeo, matGlaze));
    fGeo.dispose();
  }

  const plaqueY = L.footH + L.bodyH * 0.54;
  const plaqueZ = evalOuterR(plaqueY);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.072 * S, 0.018 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('jar_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, plaqueY, plaqueZ - 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = trimHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOKIES', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.76, w - 64);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.05 });
  mountSurfaceDecal('jar_front_label', plaqueMesh, matLabelDecal, [0.114 * S, 0.054 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const plaqueGem = markNamedPart(makeMesh('jar_plaque_gem', gemGeo, matBadgeGem, false));
  plaqueGem.position.set(0, plaqueY + 0.036 * S, plaqueZ + 0.008 * S);
  animGroup.add(plaqueGem);
  gemGeo.dispose();

  const stampY = L.footH + L.bodyH * 0.42;
  const stampZ = -evalOuterR(stampY);
  const stampPadGeo = makeLatheProfile([
    [0, -0.006 * S], [0.024 * S, -0.006 * S], [0.026 * S, 0.004 * S], [0.021 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  stampPadGeo.rotateX(-Math.PI * 0.5);
  const stampPad = makeMesh('jar_back_stamp_pad', stampPadGeo, matBisque);
  stampPad.position.set(0, stampY, stampZ + 0.002 * S);
  animGroup.add(stampPad);
  stampPadGeo.dispose();

  const matBackStamp = makeCanvasDecal('mat_jar_back_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bisque;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EST', w * 0.5, h * 0.38, w * 0.55);
    ctx2d.fillText('1984', w * 0.5, h * 0.64, w * 0.62);
  }, { width: 128, height: 128, roughness: 0.78, metalness: 0.0, clipCircle: true });
  mountSurfaceDecal('jar_back_stamp_decal', stampPad, matBackStamp, [0.036 * S, 0.036 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const cookieGeo = makeSmoothBlob(L.rCookie, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 0.96, seed: 11
  });
  const chipGeo = new THREE.SphereGeometry(0.0075 * S, 7, 5);
  const cookieCount = 5;
  const maxStackH = Math.max(L.cookieH * 3.2, L.bodyH - 0.055 * S);
  for (let ci = 0; ci < cookieCount; ci++) {
    const t = ci / (cookieCount - 1);
    const cy = L.innerFloorY + L.cookieH * 0.65 + t * (maxStackH - L.cookieH * 1.4);
    const ang = ci * 2.15 + 0.4;
    const radOff = Math.min(0.022 * S, Math.max(0, L.rInner - L.rCookie - 0.010 * S)) * (ci % 2 === 0 ? 0.85 : 0.55);
    const cx = Math.cos(ang) * radOff;
    const cz = Math.sin(ang) * radOff;
    const cookie = makeMesh(`jar_cookie_${ci + 1}`, cookieGeo, matCookie);
    cookie.position.set(cx, cy, cz);
    cookie.rotation.set((rand() - 0.5) * 0.14, ci * 1.1, (rand() - 0.5) * 0.14);
    animGroup.add(cookie);

    if (ci >= 2) {
      for (let chi = 0; chi < 3; chi++) {
        const ca = chi * 2.09 + ci * 0.7;
        const cr = L.rCookie * 0.46;
        const chip = makeMesh(`jar_cookie_${ci + 1}_chip_${chi + 1}`, chipGeo, matChoc);
        chip.position.set(cx + Math.cos(ca) * cr, cy + L.cookieH * 0.42, cz + Math.sin(ca) * cr);
        animGroup.add(chip);
      }
    }
  }
  cookieGeo.dispose();
  chipGeo.dispose();

  if (hasSideHandles) {
    const bossGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const yTop = L.footH + L.bodyH * 0.72;
    const yBot = L.footH + L.bodyH * 0.42;
    const rTop = evalOuterR(yTop);
    const rBot = evalOuterR(yBot);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hPts = [
        [sx * (rTop - 0.012 * S), yTop, 0],
        [sx * (rTop + 0.036 * S), yTop + 0.008 * S, 0],
        [sx * (L.rBelly + 0.044 * S), (yTop + yBot) * 0.5, 0],
        [sx * (rBot + 0.028 * S), yBot - 0.004 * S, 0],
        [sx * (rBot - 0.012 * S), yBot, 0]
      ];
      const hGeo = makeTaperedTube(hPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.013 * S, 0.014 * S], 14, 8);
      animGroup.add(markNamedPart(makeMesh(`jar_handle_${sideTag}`, hGeo, matTrim)));
      hGeo.dispose();

      const bossTop = makeMesh(`jar_handle_boss_${sideTag}_top`, bossGeo, matTrim);
      bossTop.position.set(sx * (rTop - 0.002 * S), yTop, 0);
      animGroup.add(bossTop);

      const bossBot = makeMesh(`jar_handle_boss_${sideTag}_bot`, bossGeo, matTrim);
      bossBot.position.set(sx * (rBot - 0.002 * S), yBot, 0);
      animGroup.add(bossBot);
    }
    bossGeo.dispose();

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const hingeMesh = markNamedPart(makeMesh('jar_hinge_knuckle', hingeGeo, matBrass));
    hingeMesh.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ);
    animGroup.add(hingeMesh);
    hingeGeo.dispose();

    for (const sx of [-1, 1]) {
      const bailPts = [
        [sx * (L.rNeck + 0.006 * S), L.footH + L.bodyH + L.neckH * 0.34, 0],
        [sx * (L.rRim + 0.014 * S), L.rimTopY - 0.006 * S, 0.045 * S],
        [sx * 0.026 * S, L.rimTopY - 0.012 * S, L.rRim + 0.014 * S]
      ];
      const bGeo = makeTaperedTube(bailPts, 0.0042 * S, 10, 6);
      animGroup.add(makeMesh(`jar_bail_wire_${sx > 0 ? 'l' : 'r'}`, bGeo, matBrass));
      bGeo.dispose();
    }

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const claspMesh = markNamedPart(makeMesh('jar_front_clasp', claspGeo, matBrass));
    claspMesh.position.set(0, L.rimTopY - 0.018 * S, L.rRim + 0.012 * S);
    animGroup.add(claspMesh);
    claspGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rInner * 0.88, -0.002 * S],
    [L.rRim * 1.03, 0.002 * S],
    [L.rRim * 1.04, 0.014 * S],
    [L.rRim * 0.90, L.lidDomeH * 0.56],
    [L.rRim * 0.52, L.lidDomeH * 0.90],
    [0, L.lidDomeH]
  ], 24);
  const lidMesh = markNamedPart(makeMesh('jar_lid_dome', lidGeo, matGlaze));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = makeLatheProfile([
    [L.rRim * 0.98, 0.003 * S],
    [L.rRim * 1.06, 0.007 * S],
    [L.rRim * 1.05, 0.017 * S],
    [L.rRim * 0.94, 0.020 * S]
  ], 24);
  const lidTrim = makeMesh('jar_lid_trim_ring', lidTrimGeo, matTrim);
  lidTrim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidDomeH - 0.004 * S],
    [0.026 * S, L.lidDomeH - 0.004 * S],
    [0.028 * S, L.lidDomeH + 0.008 * S],
    [0.018 * S, L.lidDomeH + 0.012 * S],
    [0, L.lidDomeH + 0.012 * S]
  ], 16));
  const finialCollar = makeMesh('jar_lid_finial_collar', finialCollarGeo, matBrass);
  finialCollar.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialCollar);
  finialCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.lidDomeH + 0.008 * S],
    [0.016 * S, L.lidDomeH + 0.012 * S],
    [0.032 * S, L.lidDomeH + L.finialH * 0.55],
    [0.028 * S, L.lidDomeH + L.finialH * 0.86],
    [0, L.lidTotalH]
  ], 18);
  const finialMesh = markNamedPart(makeMesh('jar_lid_finial_knob', finialGeo, matTrim));
  finialMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.footH + L.bodyH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cookie_jar',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}