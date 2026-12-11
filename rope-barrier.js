// Asset: rope_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Velvet Rope Stanchion Barrier (static_diorama, gridSnap: 2.0, locked)

export const meta = {
  id: 'rope_barrier',
  name: 'Velvet Rope Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'crowd_control_barrier', 'customizable_colorway'],
  sceneTags: ['barrier', 'stanchion', 'rope', 'velvet', 'vip', 'museum', 'gallery', 'fence', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap point for chaining adjacent barrier spans',
    snap_right: 'Right 2.0m modular snap point for chaining adjacent barrier spans',
    top_stack: 'Right stanchion finial mount for small signage or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_velvet',
      options: ['royal_velvet', 'obsidian_vip', 'museum_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.88,
      max: 1.12,
      step: 0.06
    },
    ropeSag: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.14,
      max: 0.32,
      step: 0.04
    },
    doubleRope: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasSignTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Velvet Stanchion',
      values: { colorway: 'royal_velvet', accentColor: '', postHeight: 0.98, ropeSag: 0.22, doubleRope: false, hasSignTopper: true, nightMode: false }
    },
    compact_min: {
      label: 'Minimal Gallery Rope',
      values: { colorway: 'museum_emerald', accentColor: '', postHeight: 0.88, ropeSag: 0.14, doubleRope: false, hasSignTopper: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Double-Tier VIP',
      values: { colorway: 'royal_velvet', accentColor: '', postHeight: 1.12, ropeSag: 0.26, doubleRope: true, hasSignTopper: true, nightMode: false }
    },
    night_or_state: {
      label: 'Obsidian Lounge Night',
      values: { colorway: 'obsidian_vip', accentColor: '#00E5FF', postHeight: 1.00, ropeSag: 0.22, doubleRope: true, hasSignTopper: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Deep-Drape Museum Guard',
      values: { colorway: 'museum_emerald', accentColor: '#FF9E2C', postHeight: 0.94, ropeSag: 0.32, doubleRope: true, hasSignTopper: false, nightMode: false }
    }
  },
  relatedAssets: [
    'museum_display_pedestal',
    'vip_red_carpet_runner',
    'retractable_belt_stanchion',
    'gallery_info_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_velvet', 'obsidian_vip', 'museum_emerald'], 'royal_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.88, 1.12, 0.98);
  const ropeSag = clamp(options.ropeSag, 0.14, 0.32, 0.22);
  const doubleRope = Boolean(options.doubleRope);
  const hasSignTopper = options.hasSignTopper !== undefined ? Boolean(options.hasSignTopper) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, postHeight, ropeSag, doubleRope, hasSignTopper, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_velvet:   { metal: '#D4A24C', trim: '#8F6A2E', rubber: '#2B3038', rope: '#B82538', ropeDark: '#7A1624', glow: '#FF9E2C', signBg: '#2A181D' },
    obsidian_vip:   { metal: '#3B424D', trim: '#B8C4D0', rubber: '#20242B', rope: '#2D58C8', ropeDark: '#1C3882', glow: '#00E5FF', signBg: '#171C26' },
    museum_emerald: { metal: '#C5B084', trim: '#525964', rubber: '#2E333B', rope: '#266E4C', ropeDark: '#174831', glow: '#FFCE54', signBg: '#162A22' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_velvet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    spanW: 2.0,
    rBase: 0.16,
    postX: 0.84,
    postH: postHeight,
    rShaft: 0.029,
    rCollar: 0.044,
    rFinial: 0.046,
    hookY: postHeight - 0.125,
    lowerHookY: postHeight * 0.48,
    ropeSag,
    rRope: 0.023,
    claspLen: 0.082,
    signW: 0.26,
    signH: 0.185,
    signD: 0.028
  });

  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_barrier_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.26, roleProfile.roughnessLadder.metal),
    metalness: 0.56,
    hdrMetalness: 0.92,
    aoYRange: [0, L.postH]
  });
  const matTrim = makeMat('mat_barrier_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86,
    aoYRange: [0, L.postH]
  });
  const matRope = makeMat('mat_barrier_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRopeDark = makeMat('mat_barrier_rope_dark', 'cloth_accent', {
    color: pal.ropeDark,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#D6EEF8',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.30,
    depthWrite: false
  });
  const matGlow = makeMat('mat_barrier_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_velvet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_metal) matByName.mat_barrier_metal.color.set(p.metal);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_rope) matByName.mat_barrier_rope.color.set(p.rope);
    if (matByName.mat_barrier_rope_dark) matByName.mat_barrier_rope_dark.color.set(p.ropeDark);
    if (matByName.mat_barrier_glow) {
      matByName.mat_barrier_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_barrier_glow, gHex, 1.45);
    }
  });

  const rubberGeo = makeLatheProfile([
    [0, 0], [L.rBase - 0.004, 0], [L.rBase, 0.005], [L.rBase, 0.014], [L.rBase - 0.007, 0.019], [0, 0.019]
  ], 24);
  const baseDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.015], [0.151, 0.015], [0.149, 0.032], [0.138, 0.044], [0.112, 0.062], [0.078, 0.078], [0.052, 0.092], [0.042, 0.098], [0, 0.098]
  ], 24));
  const baseGlowGeo = new THREE.TorusGeometry(0.146, 0.0055, 8, 24);
  const columnGeo = makeLatheProfile([
    [0, 0.086], [0.044, 0.086], [0.038, 0.112], [L.rShaft, 0.135],
    [L.rShaft * 0.92, L.postH * 0.52], [L.rShaft * 0.96, L.hookY - 0.022],
    [0.034, L.hookY - 0.008], [0, L.hookY - 0.008]
  ], 20);
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022], [L.rShaft + 0.004, -0.022], [L.rShaft + 0.010, -0.008],
    [L.rShaft + 0.010, 0.008], [L.rShaft + 0.004, 0.022], [0, 0.022]
  ], 18));
  const hookCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024], [0.034, -0.024], [L.rCollar, -0.012], [L.rCollar, 0.012], [0.034, 0.024], [0, 0.024]
  ], 20));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.030, 0], [0.026, 0.016], [0.038, 0.034], [L.rFinial, 0.056],
    [L.rFinial * 0.94, 0.078], [0.032, 0.098], [0.016, 0.110], [0.012, 0.118], [0, 0.122]
  ], 20));
  const loopGeo = new THREE.TorusGeometry(0.016, 0.0045, 6, 14);
  const boltGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const rubber = markNamedPart(makeMesh(`stanchion_rubber_pad_${tag}`, rubberGeo, matRubber));
    rubber.position.set(px, 0, 0);
    animGroup.add(rubber);

    const baseDome = markNamedPart(makeMesh(`stanchion_base_dome_${tag}`, baseDomeGeo, matMetal));
    baseDome.position.set(px, 0, 0);
    animGroup.add(baseDome);

    const baseGlow = makeMesh(`stanchion_base_glow_${tag}`, baseGlowGeo, matGlow, false);
    baseGlow.rotation.x = Math.PI * 0.5;
    baseGlow.position.set(px, 0.026, 0);
    animGroup.add(baseGlow);

    const column = markNamedPart(makeMesh(`stanchion_column_${tag}`, columnGeo, matMetal));
    column.position.set(px, 0, 0);
    animGroup.add(column);

    const midCollar = makeMesh(`stanchion_mid_collar_${tag}`, midCollarGeo, matTrim);
    midCollar.position.set(px, L.lowerHookY, 0);
    animGroup.add(midCollar);

    const hookCollar = markNamedPart(makeMesh(`stanchion_hook_collar_${tag}`, hookCollarGeo, matTrim));
    hookCollar.position.set(px, L.hookY, 0);
    animGroup.add(hookCollar);

    const finial = markNamedPart(makeMesh(`stanchion_finial_${tag}`, finialGeo, matMetal));
    finial.position.set(px, L.hookY + 0.006, 0);
    animGroup.add(finial);

    for (const [sideName, dirX] of [['in', -sgn], ['out', sgn]]) {
      const loop = makeMesh(`stanchion_loop_${tag}_${sideName}`, loopGeo, matTrim);
      loop.position.set(px + dirX * (L.rCollar + 0.008), L.hookY, 0);
      animGroup.add(loop);
    }

    for (const [bName, sz] of [['f', 1], ['b', -1]]) {
      const bolt = makeMesh(`stanchion_bolt_${tag}_${bName}`, boltGeo, matTrim);
      bolt.position.set(px, 0.048, sz * 0.124);
      animGroup.add(bolt);
    }

    if (doubleRope) {
      const lowLoop = makeMesh(`stanchion_lower_loop_${tag}`, loopGeo, matTrim);
      lowLoop.position.set(px - sgn * (L.rShaft + 0.016), L.lowerHookY, 0);
      animGroup.add(lowLoop);
    }
  }

  rubberGeo.dispose();
  baseDomeGeo.dispose();
  baseGlowGeo.dispose();
  columnGeo.dispose();
  midCollarGeo.dispose();
  hookCollarGeo.dispose();
  finialGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012, 0], [0.015, 0.016], [0.025, 0.052], [0.028, 0.072], [0.026, L.claspLen], [0, L.claspLen]
  ], 14));
  const cinchGeo = new THREE.TorusGeometry(L.rRope + 0.0025, 0.0045, 6, 14);

  const ropeTiers = [
    { name: 'main', yAnchor: L.hookY, sag: L.ropeSag, rBaseRope: L.rRope, xStart: L.postX - L.rCollar - 0.012, mat: matRope, hasCinch: true }
  ];
  if (doubleRope) {
    ropeTiers.push({
      name: 'lower',
      yAnchor: L.lowerHookY,
      sag: L.ropeSag * 0.76,
      rBaseRope: L.rRope * 0.86,
      xStart: L.postX - L.rShaft - 0.020,
      mat: matRopeDark,
      hasCinch: false
    });
  }

  for (const tier of ropeTiers) {
    const spanHalf = tier.xStart - L.claspLen * 0.82;
    const pts = [];
    const radii = [];
    const samples = 18;
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = -spanHalf + u * (spanHalf * 2);
      const sagFactor = Math.sin(Math.PI * u);
      const y = tier.yAnchor - tier.sag * sagFactor;
      pts.push([x, y, 0]);
      radii.push(tier.rBaseRope * (0.94 + 0.14 * sagFactor));
    }

    const ropeGeo = makeTaperedTube(pts, radii, {
      tubularSeg: 28,
      radialSeg: 12,
      profile: 'round',
      capEnds: true
    });
    const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${tier.name}`, ropeGeo, tier.mat));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const endSlope = (tier.sag * Math.PI) / (spanHalf * 2);
    const tiltRad = Math.atan(endSlope);

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const clasp = markNamedPart(makeMesh(`rope_clasp_${tier.name}_${tag}`, claspGeo, matMetal));
      clasp.position.set(sgn * tier.xStart, tier.yAnchor, 0);
      clasp.rotation.z = sgn < 0 ? -(Math.PI * 0.5 + tiltRad) : (Math.PI * 0.5 + tiltRad);
      animGroup.add(clasp);

      const snapHook = makeMesh(`rope_hook_${tier.name}_${tag}`, loopGeo, matTrim);
      snapHook.rotation.y = Math.PI * 0.5;
      snapHook.position.set(sgn * (tier.xStart + 0.004), tier.yAnchor, 0);
      animGroup.add(snapHook);
    }

    if (tier.hasCinch) {
      for (const [ci, u] of [[1, 0.25], [2, 0.5], [3, 0.75]]) {
        const cx = -spanHalf + u * (spanHalf * 2);
        const cy = tier.yAnchor - tier.sag * Math.sin(Math.PI * u);
        const dyDx = -(tier.sag * Math.PI * Math.cos(Math.PI * u)) / (spanHalf * 2);
        const cinch = makeMesh(`rope_cinch_band_${ci}`, cinchGeo, matTrim);
        cinch.position.set(cx, cy, 0);
        cinch.rotation.y = Math.PI * 0.5;
        cinch.rotation.x = Math.atan(dyDx);
        animGroup.add(cinch);
      }
    }
  }

  claspGeo.dispose();
  cinchGeo.dispose();
  loopGeo.dispose();
  boltGeo.dispose();

  if (hasSignTopper) {
    const signX = -L.postX;
    const stemBaseY = L.hookY + 0.112;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022, 0], [0.024, 0.018], [0.016, 0.036], [0.018, 0.056], [0, 0.056]
    ], 16));
    const stem = markNamedPart(makeMesh('sign_stem_collar', stemGeo, matTrim));
    stem.position.set(signX, stemBaseY, 0);
    animGroup.add(stem);
    stemGeo.dispose();

    const frameCenterY = stemBaseY + 0.048 + L.signH * 0.5;
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.signW, L.signH, L.signD, 0.018, 0.010, 0.005, { upAxis: '+z' }));
    const signFrame = markNamedPart(makeMesh('sign_frame', frameGeo, matMetal));
    signFrame.position.set(signX, frameCenterY, 0);
    animGroup.add(signFrame);
    frameGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#F6E8C8';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VIP ACCESS', w * 0.5, h * 0.36, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(w * 0.20, h * 0.55, w * 0.60, 5);
      ctx2d.fillStyle = '#E2D4B7';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('PLEASE WAIT HERE', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12, transparent: false });

    mountSurfaceDecal('sign_front_decal', signFrame, matSignDecal, [L.signW - 0.040, L.signH - 0.040], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.0085,
      surfaceOffset: 0.002,
      parent: animGroup
    });

    const glassGeo = makeRoundedBox(L.signW - 0.038, L.signH - 0.038, 0.004, 0.001, 1, 2.5);
    const glassPane = makeMesh('sign_front_glass', glassGeo, matGlass, false);
    glassPane.position.set(signX, frameCenterY, L.signD * 0.5 - 0.001);
    animGroup.add(glassPane);
    glassGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW - 0.042, L.signH - 0.042, 0.008, 0.003, 1, 2.5));
    const backPlate = makeMesh('sign_back_plaque', backPlateGeo, matTrim);
    backPlate.position.set(signX, frameCenterY, -L.signD * 0.5 - 0.003);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const ledGeo = makeRoundedBox(L.signW - 0.044, 0.011, 0.014, 0.004, 1, 2.5);
    const ledBar = makeMesh('sign_top_led', ledGeo, matGlow, false);
    ledBar.position.set(signX, frameCenterY + L.signH * 0.5 + 0.003, 0);
    animGroup.add(ledBar);
    ledGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [L.postX, L.hookY + 0.128, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rope_barrier_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}