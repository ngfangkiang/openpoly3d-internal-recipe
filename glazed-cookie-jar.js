// Asset: glazed_cookie_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase + hinged lid_pivot
// Vinyl-chibi glazed ceramic cookie jar with drip glaze, brass wire clasp, and stacked cookies.

export const meta = {
  id: 'glazed_cookie_jar',
  name: 'Glazed Cookie Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'openable_container', 'customizable_colorway'],
  sceneTags: ['cookie', 'jar', 'ceramic', 'glazed', 'bakery', 'food', 'kitchen', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grip center on the ceramic jar body',
    interior_socket: 'Hollow jar interior cavity for cookies or small treats',
    top_stack: 'Top center of lid finial for stacking small kitchen charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_cobalt',
      options: ['cream_cobalt', 'sage_matcha', 'berry_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.29,
      min: 0.24,
      max: 0.36,
      step: 0.02
    },
    hasWireClasp: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream & Cobalt Bakery Jar',
      values: { colorway: 'cream_cobalt', accentColor: '', jarWidth: 0.29, hasWireClasp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Matcha Canister',
      values: { colorway: 'sage_matcha', accentColor: '', jarWidth: 0.24, hasWireClasp: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Berry Cookie Crock',
      values: { colorway: 'berry_terracotta', accentColor: '', jarWidth: 0.36, hasWireClasp: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Snack Glow',
      values: { colorway: 'cream_cobalt', accentColor: '#FF9E2C', jarWidth: 0.31, hasWireClasp: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Rimless Sage Jar',
      values: { colorway: 'sage_matcha', accentColor: '#FF6B6B', jarWidth: 0.34, hasWireClasp: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'glazed_ceramic_teapot',
    'chocolate_chip_cookie_plate',
    'wooden_rolling_pin',
    'milk_glass_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_cobalt', 'sage_matcha', 'berry_terracotta'], 'cream_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarWidth = clamp(options.jarWidth, 0.24, 0.36, 0.29);
  const hasWireClasp = options.hasWireClasp !== undefined ? Boolean(options.hasWireClasp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarWidth, hasWireClasp, openAmount, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cream_cobalt:     { glaze: '#F4EDE1', drip: '#3B6EA8', clay: '#B6835D', brass: '#D4A24C', ribbon: '#C93B4B', glow: '#FF9E2C' },
    sage_matcha:      { glaze: '#A8C3A0', drip: '#FFF6E5', clay: '#A57B5A', brass: '#C99A49', ribbon: '#8C5E3C', glow: '#FFD166' },
    berry_terracotta: { glaze: '#D96B6B', drip: '#FFF3E2', clay: '#9E6244', brass: '#E0AE52', ribbon: '#4A6FA5', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBelly = jarWidth * 0.5 * S;
  const rFoot = rBelly * 0.68;
  const rNeck = rBelly * 0.72;
  const rRim = rBelly * 0.82;
  const wallThick = 0.016 * S;
  const footH = 0.018 * S;
  const bodyH = 0.275 * S;
  const rimTopY = footH + bodyH;
  const lidH = 0.068 * S;
  const knobH = 0.044 * S;
  const hingeY = rimTopY + 0.004 * S;
  const hingeZ = -(rRim + 0.010 * S);

  const L = strictLayout({
    S, rBelly, rFoot, rNeck, rRim, wallThick, footH, bodyH, rimTopY, lidH, knobH, hingeY, hingeZ
  });

  const matGlaze = makeMat('mat_jar_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.04,
    clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'warm'
  });
  const matDrip = makeMat('mat_jar_drip', 'secondary_trim', {
    color: pal.drip, roughness: 0.14, metalness: 0.03,
    clearcoat: 0.90, clearcoatRoughness: 0.08, aoMode: 'warm'
  });
  const matClay = makeMat('mat_jar_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: '#A97848', roughness: 0.84, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDough = makeMat('mat_cookie_dough', 'organic_skin', {
    color: '#C98A4B', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matChip = makeMat('mat_cookie_chip', 'secondary_trim', {
    color: '#3B2316', roughness: 0.24, metalness: 0.04
  });
  const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTag = makeMat('mat_jar_tag', 'wood_natural', {
    color: '#F3E3C3', roughness: 0.80, metalness: 0.0
  });
  const matGlow = makeMat('mat_jar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jar_glaze) matByName.mat_jar_glaze.color.set(p.glaze);
    if (matByName.mat_jar_drip) matByName.mat_jar_drip.color.set(p.drip);
    if (matByName.mat_jar_clay) matByName.mat_jar_clay.color.set(p.clay);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(p.ribbon);
    if (matByName.mat_jar_glow) {
      matByName.mat_jar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jar_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_jar_glow, gHex, 1.35);
    }
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footH) / L.bodyH));
    if (u <= 0.46) {
      const t = u / 0.46;
      return L.rFoot + (L.rBelly - L.rFoot) * Math.sin(t * Math.PI * 0.5);
    }
    if (u <= 0.86) {
      const t = (u - 0.46) / 0.40;
      return L.rBelly - (L.rBelly - L.rNeck) * (0.5 - 0.5 * Math.cos(t * Math.PI));
    }
    const t = (u - 0.86) / 0.14;
    return L.rNeck + (L.rRim - L.rNeck) * Math.sin(t * Math.PI * 0.65);
  };

  // Unglazed matte stoneware foot ring
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 1.01, L.footH * 0.55],
    [L.rFoot * 0.98, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('jar_foot_ring', footGeo, matClay)));
  footGeo.dispose();

  // Hollow watertight glazed ceramic jar body
  const jarPts = [[0, L.footH * 0.75], [L.rFoot * 0.98, L.footH * 0.75]];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    const y = L.footH + u * L.bodyH;
    jarPts.push([evalOuterR(y), y]);
  }
  jarPts.push([L.rRim - 0.007 * S, L.rimTopY + 0.003 * S]);
  jarPts.push([L.rNeck - L.wallThick, L.rimTopY - 0.010 * S]);
  jarPts.push([L.rNeck - L.wallThick, L.footH + L.bodyH * 0.82]);
  jarPts.push([L.rBelly - L.wallThick, L.footH + L.bodyH * 0.46]);
  jarPts.push([L.rFoot - L.wallThick, L.footH + 0.022 * S]);
  jarPts.push([0, L.footH + 0.022 * S]);

  const jarBodyGeo = makeLatheProfile(jarPts, 26);
  const jarBodyMesh = markNamedPart(makeMesh('jar_ceramic_body', jarBodyGeo, matGlaze));
  animGroup.add(jarBodyMesh);
  jarBodyGeo.dispose();

  // Contrasting dipped glaze upper collar
  const dripPts = [];
  for (let i = 0; i <= 6; i++) {
    const u = 0.66 + (i / 6) * 0.34;
    const y = L.footH + u * L.bodyH;
    dripPts.push([evalOuterR(y) + 0.0035 * S, y]);
  }
  dripPts.push([L.rRim - 0.005 * S, L.rimTopY + 0.005 * S]);
  dripPts.push([L.rNeck - L.wallThick * 0.6, L.rimTopY - 0.004 * S]);
  dripPts.push([evalOuterR(L.footH + 0.66 * L.bodyH) - 0.002 * S, L.footH + 0.66 * L.bodyH]);
  const dripCollarGeo = makeLatheProfile(dripPts, 24);
  animGroup.add(markNamedPart(makeMesh('jar_drip_collar', dripCollarGeo, matDrip)));
  dripCollarGeo.dispose();

  // Sculpted vertical glaze drips around upper belly
  const dripAzimuths = [28, 86, 148, 206, 268, 326];
  const dripLengths = [0.062, 0.044, 0.072, 0.050, 0.066, 0.048];
  for (let i = 0; i < dripAzimuths.length; i++) {
    const rad = (dripAzimuths[i] * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const yTop = L.footH + L.bodyH * 0.70;
    const yBot = yTop - dripLengths[i] * S;
    const dPts = [];
    for (let k = 0; k <= 5; k++) {
      const y = yTop - (k / 5) * (yTop - yBot);
      const r = evalOuterR(y) + 0.0025 * S;
      dPts.push([c * r, y, s * r]);
    }
    const dripGeo = makeTaperedTube(dPts, [0.011 * S, 0.009 * S, 0.013 * S], 8, 8);
    animGroup.add(makeMesh(`jar_glaze_drip_${i + 1}`, dripGeo, matDrip));
    dripGeo.dispose();
  }

  // Twin chunky ceramic side ear handles
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yTopH = L.footH + L.bodyH * 0.68;
    const yBotH = L.footH + L.bodyH * 0.36;
    const rTopH = evalOuterR(yTopH);
    const rMidH = evalOuterR((yTopH + yBotH) * 0.5);
    const rBotH = evalOuterR(yBotH);
    const hPts = [
      [sx * (rTopH - 0.010 * S), yTopH, 0],
      [sx * (rTopH + 0.026 * S), yTopH + 0.004 * S, 0],
      [sx * (rMidH + 0.036 * S), (yTopH + yBotH) * 0.5, 0],
      [sx * (rBotH + 0.022 * S), yBotH - 0.004 * S, 0],
      [sx * (rBotH - 0.010 * S), yBotH, 0]
    ];
    const handleGeo = makeTaperedTube(hPts, [0.013 * S, 0.015 * S, 0.013 * S], 12, 10);
    animGroup.add(markNamedPart(makeMesh(`jar_handle_${tag}`, handleGeo, matDrip)));
    handleGeo.dispose();
  }

  // Raised front ceramic badge plaque + circular bakery decal
  const plaqueW = 0.118 * S;
  const plaqueH = 0.096 * S;
  const plaqueD = 0.018 * S;
  const plaqueY = L.footH + L.bodyH * 0.46;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.028 * S, 2, 2.3);
  const plaqueMesh = markNamedPart(makeMesh('jar_front_plaque', plaqueGeo, matDrip));
  plaqueMesh.position.set(0, plaqueY, evalOuterR(plaqueY) - 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_cookie_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C98A4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4944F';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B2316';
    for (const [cx, cy] of [[0.44, 0.34], [0.55, 0.35], [0.49, 0.43], [0.56, 0.42]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * cx, h * cy, w * 0.026, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOKIES', w * 0.5, h * 0.72, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.04, clipCircle: true });

  mountSurfaceDecal('jar_front_label_decal', plaqueMesh, matLabelDecal, [0.078 * S, 0.078 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back kiln stamp badge for back_34 polish
  const stampY = L.footH + L.bodyH * 0.26;
  const stampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.010 * S, 0.008 * S, 1, 2.4));
  const stampMesh = makeMesh('jar_back_kiln_stamp', stampGeo, matClay);
  stampMesh.position.set(0, stampY, -(evalOuterR(stampY) - 0.002 * S));
  animGroup.add(stampMesh);
  stampGeo.dispose();

  // Localized warm bakery fairy-light ring inside upper inner neck
  const glowRingGeo = new THREE.TorusGeometry(L.rNeck - L.wallThick - 0.005 * S, 0.0045 * S, 8, 20);
  const glowRing = makeMesh('jar_inner_glow_ring', glowRingGeo, matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.rimTopY - 0.024 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // Stacked chocolate-chip cookies inside the hollow cavity
  const rCookie = Math.min(L.rNeck - L.wallThick - 0.018 * S, 0.056 * S);
  const cookieH = 0.024 * S;
  const cookieBaseGeo = makeSmoothBlob(rCookie, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.6, scaleX: 1.0, scaleY: cookieH / rCookie, scaleZ: 1.0, seed: 11
  });
  const chipGeo = new THREE.SphereGeometry(0.0075 * S, 7, 6);

  const cookieLayers = [
    [0.00, 0.00, 0.044 * S, 0.05, 0.4, -0.04],
    [-0.016 * S, 0.012 * S, 0.088 * S, -0.08, 1.3, 0.06],
    [0.018 * S, -0.010 * S, 0.132 * S, 0.07, 2.1, 0.05],
    [-0.012 * S, -0.014 * S, 0.176 * S, -0.06, 3.0, -0.08],
    [0.006 * S, 0.008 * S, 0.218 * S, 0.12, 0.9, -0.07]
  ];
  for (let i = 0; i < cookieLayers.length; i++) {
    const [cx, cz, cy, rx, ry, rz] = cookieLayers[i];
    const cookie = makeMesh(`jar_cookie_${i + 1}`, cookieBaseGeo, matDough);
    cookie.position.set(cx, L.footH + cy, cz);
    cookie.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
    animGroup.add(cookie);

    if (i >= 3) {
      for (let k = 0; k < 4; k++) {
        const ang = k * 1.57 + i * 0.7;
        const rChip = rCookie * (0.34 + (k % 2) * 0.24);
        const chip = makeMesh(`jar_cookie_${i + 1}_chip_${k + 1}`, chipGeo, matChip);
        chip.position.set(
          cx + Math.cos(ang) * rChip,
          L.footH + cy + cookieH * 0.58,
          cz + Math.sin(ang) * rChip
        );
        animGroup.add(chip);
      }
    }
  }
  cookieBaseGeo.dispose();

  // Hinged domed ceramic lid (Zeroed Rest Pose on lid_pivot, preview openAmount in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });
  const lidCenterZ = -L.hingeZ;

  const gasketGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rNeck - L.wallThick - 0.003 * S, -0.022 * S],
    [L.rNeck - L.wallThick + 0.002 * S, -0.002 * S],
    [0, -0.002 * S]
  ], 20);
  const gasketMesh = markNamedPart(makeMesh('lid_cork_gasket', gasketGeo, matCork));
  gasketMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, -0.003 * S],
    [L.rRim * 1.03, -0.003 * S],
    [L.rRim * 1.05, 0.012 * S],
    [L.rRim * 0.94, L.lidH * 0.52],
    [L.rRim * 0.55, L.lidH * 0.88],
    [L.rRim * 0.24, L.lidH],
    [0, L.lidH]
  ], 24);
  const lidDomeMesh = markNamedPart(makeMesh('lid_ceramic_dome', lidDomeGeo, matDrip));
  lidDomeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  const knobStemGeo = makeLatheProfile([
    [0, L.lidH - 0.004 * S],
    [0.019 * S, L.lidH - 0.004 * S],
    [0.014 * S, L.lidH + 0.014 * S],
    [0.022 * S, L.lidH + 0.020 * S],
    [0, L.lidH + 0.020 * S]
  ], 16);
  const knobStem = makeMesh('lid_knob_stem', knobStemGeo, matGlaze);
  knobStem.position.set(0, 0, lidCenterZ);
  lidOffset.add(knobStem);
  knobStemGeo.dispose();

  const knobCookieGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 23
  });
  const knobCookie = markNamedPart(makeMesh('lid_finial_cookie', knobCookieGeo, matDough));
  knobCookie.position.set(0, L.lidH + 0.028 * S, lidCenterZ);
  lidOffset.add(knobCookie);
  knobCookieGeo.dispose();

  for (let k = 0; k < 4; k++) {
    const ang = k * 1.57 + 0.4;
    const kChip = makeMesh(`lid_finial_chip_${k + 1}`, chipGeo, matChip);
    kChip.position.set(Math.cos(ang) * 0.015 * S, L.lidH + 0.041 * S, lidCenterZ + Math.sin(ang) * 0.015 * S);
    lidOffset.add(kChip);
  }
  chipGeo.dispose();

  // Optional vintage brass wire bail clasp & hanging ribbon tag (structure knob)
  if (hasWireClasp) {
    const wireY = L.footH + L.bodyH * 0.87;
    const rWire = evalOuterR(wireY) + 0.007 * S;
    const neckWireGeo = new THREE.TorusGeometry(rWire, 0.0055 * S, 8, 26);
    const neckWire = markNamedPart(makeMesh('jar_brass_neck_wire', neckWireGeo, matBrass));
    neckWire.rotation.x = Math.PI * 0.5;
    neckWire.position.set(0, wireY, 0);
    animGroup.add(neckWire);
    neckWireGeo.dispose();

    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const hingeKnuckle = markNamedPart(makeMesh('jar_rear_hinge_knuckle', hingeKnuckleGeo, matBrass));
    hingeKnuckle.position.set(0, L.hingeY - 0.006 * S, L.hingeZ + 0.002 * S);
    animGroup.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();

    for (const sx of [-1, 1]) {
      const postPts = [
        [sx * 0.016 * S, wireY, -(rWire - 0.002 * S)],
        [sx * 0.016 * S, L.hingeY - 0.004 * S, L.hingeZ + 0.002 * S]
      ];
      const postGeo = makeTaperedTube(postPts, 0.005 * S, 6, 8);
      animGroup.add(makeMesh(`jar_hinge_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matBrass));
      postGeo.dispose();
    }

    const claspBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const claspBracket = markNamedPart(makeMesh('jar_front_clasp_bracket', claspBracketGeo, matBrass));
    claspBracket.position.set(0, wireY - 0.004 * S, rWire + 0.005 * S);
    animGroup.add(claspBracket);
    claspBracketGeo.dispose();

    const leverPts = [
      [-0.016 * S, wireY - 0.008 * S, rWire + 0.010 * S],
      [-0.018 * S, wireY - 0.044 * S, rWire + 0.016 * S],
      [0, wireY - 0.052 * S, rWire + 0.018 * S],
      [0.018 * S, wireY - 0.044 * S, rWire + 0.016 * S],
      [0.016 * S, wireY - 0.008 * S, rWire + 0.010 * S]
    ];
    const leverGeo = makeTaperedTube(leverPts, 0.0048 * S, 10, 8);
    animGroup.add(makeMesh('jar_clasp_lever', leverGeo, matBrass));
    leverGeo.dispose();

    const lidBailPts = [
      [-0.018 * S, 0, 0.002 * S],
      [-(L.rRim + 0.012 * S), 0.010 * S, lidCenterZ],
      [-0.022 * S, 0.006 * S, lidCenterZ + L.rRim + 0.012 * S],
      [0.022 * S, 0.006 * S, lidCenterZ + L.rRim + 0.012 * S],
      [L.rRim + 0.012 * S, 0.010 * S, lidCenterZ],
      [0.018 * S, 0, 0.002 * S]
    ];
    const lidBailGeo = makeTaperedTube(lidBailPts, 0.0048 * S, 16, 8);
    lidOffset.add(makeMesh('lid_brass_bail_wire', lidBailGeo, matBrass));
    lidBailGeo.dispose();

    // Hanging bakery ribbon bow & parchment tag offset safely outside max belly radius
    const tagAz = (42 * Math.PI) / 180;
    const tagC = Math.cos(tagAz);
    const tagS = Math.sin(tagAz);
    const tagY = L.footH + L.bodyH * 0.58;
    const tagClearR = L.rBelly + 0.010 * S;
    const cordPts = [
      [tagC * rWire, wireY, tagS * rWire],
      [tagC * (tagClearR + 0.002 * S), (wireY + tagY) * 0.5, tagS * (tagClearR + 0.002 * S)],
      [tagC * tagClearR, tagY + 0.022 * S, tagS * tagClearR]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 8, 6);
    animGroup.add(makeMesh('jar_tag_ribbon', cordGeo, matRibbon));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(0.038 * S, 0.050 * S, 0.007 * S, 0.004 * S, 1, 2.4);
    const tagMesh = makeMesh('jar_bakery_tag', tagGeo, matTag);
    tagMesh.position.set(tagC * tagClearR, tagY, tagS * tagClearR);
    tagMesh.rotation.y = Math.atan2(tagC, tagS);
    animGroup.add(tagMesh);
    tagGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cookie_jar_main',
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