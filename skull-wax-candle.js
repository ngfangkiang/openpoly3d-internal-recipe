// Asset: skull_wax_candle | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi skull wax candle luminaire with optional flanking tapers & occult brass saucer.

export const meta = {
  id: 'skull_wax_candle',
  name: 'Skull Wax Candle',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['candle', 'skull', 'wax', 'lamp', 'dungeon', 'gothic', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Primary candle flame apex for dynamic fire, smoke, or ember VFX',
    slot_1: 'Front saucer or wax apron mount for small charms, rings, or ritual tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'crimson_ritual', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.02
    },
    hasSideCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRunePlinth: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Ivory Skull Candle',
      values: { colorway: 'aged_ivory', accentColor: '', candleHeight: 0.36, hasSideCandles: true, hasRunePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Crypt Skull',
      values: { colorway: 'aged_ivory', accentColor: '', candleHeight: 0.24, hasSideCandles: false, hasRunePlinth: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ritual Candelabra',
      values: { colorway: 'crimson_ritual', accentColor: '', candleHeight: 0.50, hasSideCandles: true, hasRunePlinth: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Arcane Necro Flame',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', candleHeight: 0.40, hasSideCandles: true, hasRunePlinth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plinth Solo Pillar',
      values: { colorway: 'crimson_ritual', accentColor: '#FF9E2C', candleHeight: 0.44, hasSideCandles: false, hasRunePlinth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wrought_iron_candelabra',
    'alchemist_potion_lantern',
    'gothic_wall_sconce',
    'carved_ritual_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'crimson_ritual', 'obsidian_arcane'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.24, 0.52, 0.36);
  const hasSideCandles = options.hasSideCandles !== undefined ? Boolean(options.hasSideCandles) : true;
  const hasRunePlinth = options.hasRunePlinth !== undefined ? Boolean(options.hasRunePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, hasSideCandles, hasRunePlinth, nightMode, scale: scaleVal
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
    aged_ivory: {
      bone: '#E6DBC6',
      wax: '#FFF3D8',
      socket: '#232026',
      metal: '#D4A24C',
      flame: '#FF9E2C',
      halo: '#FFD27D',
      ember: '#FF7A29'
    },
    crimson_ritual: {
      bone: '#D9CBB4',
      wax: '#A82634',
      socket: '#1E1A22',
      metal: '#B88342',
      flame: '#FF7B29',
      halo: '#FFC168',
      ember: '#FF3B6B'
    },
    obsidian_arcane: {
      bone: '#464C59',
      wax: '#322E45',
      socket: '#15171E',
      metal: '#8D9AA8',
      flame: '#00E5FF',
      halo: '#88F4FF',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const saucerH = hasRunePlinth ? 0.036 * S : 0;
  const saucerDeckY = hasRunePlinth ? 0.022 * S : 0;
  const rSaucerOuter = 0.215 * S;
  const rSaucerDeck = 0.184 * S;
  const puddleH = 0.024 * S;
  const rCranium = 0.092 * S;
  const skullCenterY = saucerDeckY + puddleH * 0.55 + rCranium * 0.94;
  const skullTopY = skullCenterY + rCranium * 0.96;
  const mainCandleH = Math.max(0.10 * S, (candleHeight * S) - (skullTopY - saucerDeckY) * 0.55);
  const rMainCandle = 0.044 * S;
  const mainCandleBaseY = skullTopY - 0.016 * S;
  const mainCandleTopY = mainCandleBaseY + mainCandleH;
  const rSideCandle = 0.030 * S;
  const sideCandleH = mainCandleH * 0.62;
  const sideCandleX = rCranium + rSideCandle + 0.016 * S;
  const sideCandleZ = -0.052 * S;
  const rFlame = 0.020 * S;
  const flameH = 0.068 * S;

  const L = strictLayout({
    S,
    saucerH,
    saucerDeckY,
    rSaucerOuter,
    rSaucerDeck,
    puddleH,
    rCranium,
    skullCenterY,
    skullTopY,
    mainCandleH,
    rMainCandle,
    mainCandleBaseY,
    mainCandleTopY,
    rSideCandle,
    sideCandleH,
    sideCandleX,
    sideCandleZ,
    rFlame,
    flameH,
    hasSideCandles,
    hasRunePlinth
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBone = makeMat('mat_skull_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matWax = makeMat('mat_wax_body', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matSocket = makeMat('mat_socket_dark', 'secondary_trim', {
    color: pal.socket,
    roughness: 0.90,
    metalness: 0.02
  });
  const matMetal = makeMat('mat_saucer_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWick = makeMat('mat_wick_char', 'secondary_trim', {
    color: '#2A2321',
    roughness: 0.92,
    metalness: 0.0
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.15 : 0.85,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: pal.halo,
    roughness: 0.12,
    metalness: 0.02,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.25 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_eye_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, {
    pulseHz: 2.6,
    pulseAmpRange: [0.86, 1.16]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_wax_body) matByName.mat_wax_body.color.set(p.wax);
    if (matByName.mat_socket_dark) matByName.mat_socket_dark.color.set(p.socket);
    if (matByName.mat_saucer_metal) matByName.mat_saucer_metal.color.set(p.metal);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_flame_core, fHex, 2.15);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(p.halo);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.42);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.25);
    }
    if (matByName.mat_eye_ember) {
      matByName.mat_eye_ember.color.set(eHex);
      setDayEmissive(matByName.mat_eye_ember, eHex, 0.14);
      setNightEmissive(matByName.mat_eye_ember, eHex, 1.65);
    }
  });

  // 1. Optional Ornate Brass/Iron Saucer Plinth + Finger Ring + Occult Sigil Medallion
  if (L.hasRunePlinth) {
    const saucerProfile = [
      [0, 0],
      [L.rSaucerOuter * 0.72, 0],
      [L.rSaucerOuter * 0.80, 0.008 * S],
      [L.rSaucerOuter * 0.94, 0.016 * S],
      [L.rSaucerOuter, 0.030 * S],
      [L.rSaucerOuter * 0.98, L.saucerH],
      [L.rSaucerDeck, L.saucerH * 0.82],
      [L.rSaucerDeck * 0.94, L.saucerDeckY],
      [0, L.saucerDeckY]
    ];
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile(saucerProfile, lodSeg(24, 14), null, 34));
    const saucerMesh = markNamedPart(makeMesh('saucer_dish', saucerGeo, matMetal));
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let bi = 0; bi < 8; bi++) {
      const ang = (bi / 8) * Math.PI * 2 + Math.PI / 8;
      const bead = makeMesh(`saucer_rim_bead_${bi + 1}`, beadGeo, matMetal);
      bead.position.set(
        Math.cos(ang) * (L.rSaucerOuter * 0.97),
        L.saucerH - 0.002 * S,
        Math.sin(ang) * (L.rSaucerOuter * 0.97)
      );
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const handlePts = [
      [-L.rSaucerOuter * 0.92, L.saucerH * 0.65, 0],
      [-L.rSaucerOuter - 0.042 * S, L.saucerH * 0.90, 0],
      [-L.rSaucerOuter - 0.056 * S, L.saucerH * 1.95, 0],
      [-L.rSaucerOuter - 0.022 * S, L.saucerH * 2.45, 0],
      [-L.rSaucerOuter * 0.90, L.saucerH * 1.15, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.011 * S, lodSeg(14, 8), lodSeg(8, 6), {
      profile: 'strap',
      aspect: 1.45,
      normalHint: [0, 0, 1]
    }));
    const handleMesh = markNamedPart(makeMesh('saucer_finger_ring', handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0], [0.016 * S, 0], [0.022 * S, 0.026 * S], [0, 0.036 * S], [-0.022 * S, 0.026 * S]],
      0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const thumbRest = makeMesh('saucer_thumb_rest', thumbGeo, matMetal);
    thumbRest.position.set(-L.rSaucerOuter - 0.024 * S, L.saucerH * 2.38, 0);
    thumbRest.rotation.set(0, Math.PI / 2, -0.35);
    animGroup.add(thumbRest);
    thumbGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.034 * S, 0.006 * S],
      [0.030 * S, 0.010 * S],
      [0, 0.010 * S]
    ], lodSeg(18, 12)));
    const medMesh = markNamedPart(makeMesh('saucer_sigil_medallion', medGeo, matMetal));
    medMesh.position.set(0, L.saucerDeckY - 0.002 * S, L.rSaucerDeck * 0.80);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matSigilDecal = makeCanvasDecal('mat_saucer_sigil_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2B2218';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C15A';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const r = w * 0.34;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('saucer_sigil_decal', medMesh, matSigilDecal, [0.054 * S, 0.054 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 2. Melted Wax Puddle Foundation
  const puddleGeo = makeSmoothBlob(0.118 * S, {
    wSeg: lodSeg(18, 12),
    hSeg: lodSeg(10, 8),
    amp: 0.14,
    freq: 3.4,
    scaleX: 1.18,
    scaleY: 0.22,
    scaleZ: 1.12,
    seed: 19
  });
  const puddleMesh = markNamedPart(makeMesh('wax_puddle_base', puddleGeo, matWax));
  puddleMesh.position.set(0, L.saucerDeckY + L.puddleH * 0.38, 0.004 * S);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  // 3. Sculpted Stylized Vinyl Skull Massing (Primary -> Secondary -> Tertiary)
  const craniumGeo = makeSmoothBlob(L.rCranium, {
    wSeg: lodSeg(20, 12),
    hSeg: lodSeg(14, 10),
    amp: 0.032,
    freq: 2.2,
    scaleX: 0.96,
    scaleY: 1.02,
    scaleZ: 1.08,
    seed: 11
  });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
  craniumMesh.position.set(0, L.skullCenterY, -0.008 * S);
  animGroup.add(craniumMesh);
  craniumGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.146 * S, 0.034 * S, 0.052 * S, 0.015 * S, 2, smoothVal, 0.94));
  const browMesh = markNamedPart(makeMesh('skull_brow_ridge', browGeo, matBone));
  browMesh.position.set(0, L.skullCenterY + 0.022 * S, L.rCranium * 0.78);
  browMesh.rotation.x = 0.14;
  animGroup.add(browMesh);
  browGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.068 * S, 0.016 * S, 2, smoothVal, 0.90));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`skull_cheek_${sideTag}`, cheekGeo, matBone);
    cheek.position.set(sx * 0.064 * S, L.skullCenterY - 0.032 * S, L.rCranium * 0.56);
    cheek.rotation.set(0.08, sx * 0.34, sx * -0.14);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const maxillaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.054 * S, 0.078 * S, 0.018 * S, 2, smoothVal, 0.88));
  const maxillaMesh = markNamedPart(makeMesh('skull_maxilla', maxillaGeo, matBone));
  maxillaMesh.position.set(0, L.skullCenterY - 0.058 * S, L.rCranium * 0.52);
  animGroup.add(maxillaMesh);
  maxillaGeo.dispose();

  const occipitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.056 * S, 0.020 * S, 2, smoothVal, 0.86));
  const occipitalMesh = markNamedPart(makeMesh('skull_occipital_ridge', occipitalGeo, matBone));
  occipitalMesh.position.set(0, L.skullCenterY - 0.036 * S, -L.rCranium * 0.78);
  occipitalMesh.rotation.x = -0.22;
  animGroup.add(occipitalMesh);
  occipitalGeo.dispose();

  // Deep Recessed Eye Sockets + Localized Night Embers
  const socketGeo = makeSmoothBlob(0.028 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.04, scaleY: 0.92, scaleZ: 0.62, seed: 3
  });
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const socket = markNamedPart(makeMesh(`skull_eye_socket_${sideTag}`, socketGeo, matSocket));
    socket.position.set(sx * 0.036 * S, L.skullCenterY - 0.004 * S, L.rCranium * 0.84);
    socket.rotation.set(0.06, sx * 0.24, sx * -0.10);
    animGroup.add(socket);

    const ember = makeMesh(`skull_eye_ember_${sideTag}`, emberGeo, matEmber, false);
    ember.position.set(sx * 0.035 * S, L.skullCenterY - 0.005 * S, L.rCranium * 0.91);
    ember.rotation.set(0.3, sx * 0.5, 0.2);
    animGroup.add(ember);
  }
  socketGeo.dispose();
  emberGeo.dispose();

  // Sculpted Nasal Cavity
  const nasalGeo = makeBeveledExtrude(
    [[0, 0.018 * S], [0.013 * S, -0.012 * S], [0.005 * S, -0.016 * S], [0, -0.009 * S], [-0.005 * S, -0.016 * S], [-0.013 * S, -0.012 * S]],
    0.020 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const nasalMesh = markNamedPart(makeMesh('skull_nasal_cavity', nasalGeo, matSocket));
  nasalMesh.position.set(0, L.skullCenterY - 0.032 * S, L.rCranium * 0.92);
  nasalMesh.rotation.x = -0.12;
  animGroup.add(nasalMesh);
  nasalGeo.dispose();

  // 4 Chunky Vinyl Teeth along Maxilla
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.017 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4, 0.92));
  const toothX = [-0.030 * S, -0.010 * S, 0.010 * S, 0.030 * S];
  for (let ti = 0; ti < toothX.length; ti++) {
    const tx = toothX[ti];
    const tooth = makeMesh(`skull_tooth_${ti + 1}`, toothGeo, matBone);
    const zCurve = Math.abs(tx) * 0.30;
    tooth.position.set(tx, L.skullCenterY - 0.080 * S, L.rCranium * 0.88 - zCurve);
    tooth.rotation.set((rand() - 0.5) * 0.06, tx * 4.0, (rand() - 0.5) * 0.06);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Asymmetric Cranial Fracture Groove Accent (Hero Asymmetry)
  const crackGeo = makeTaperedTube([
    [0.026 * S, L.skullCenterY + 0.072 * S, 0.036 * S],
    [0.044 * S, L.skullCenterY + 0.048 * S, 0.056 * S],
    [0.038 * S, L.skullCenterY + 0.026 * S, 0.074 * S]
  ], [0.0045 * S, 0.0035 * S, 0.002 * S], 8, 6);
  const crackMesh = makeMesh('skull_cranial_crack', crackGeo, matSocket, false);
  animGroup.add(crackMesh);
  crackGeo.dispose();

  // 4. Primary Crown Wax Collar, Sculpted Candle Pillar, Drips, Wick & Volumetric Flame
  const collarGeo = makeSmoothBlob(L.rMainCandle * 1.48, {
    wSeg: lodSeg(16, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.16,
    freq: 3.6,
    scaleX: 1.10,
    scaleY: 0.36,
    scaleZ: 1.08,
    seed: 23
  });
  const collarMesh = markNamedPart(makeMesh('main_wax_collar', collarGeo, matWax));
  collarMesh.position.set(0, L.skullTopY - 0.010 * S, -0.004 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const mainCandleProfile = [
    [0, 0],
    [L.rMainCandle * 1.06, 0],
    [L.rMainCandle * 1.02, L.mainCandleH * 0.35],
    [L.rMainCandle * 0.96, L.mainCandleH * 0.86],
    [L.rMainCandle * 0.98, L.mainCandleH * 0.97],
    [L.rMainCandle * 0.78, L.mainCandleH],
    [L.rMainCandle * 0.32, L.mainCandleH * 0.92],
    [0, L.mainCandleH * 0.90]
  ];
  const mainCandleGeo = makeLatheProfile(mainCandleProfile, lodSeg(20, 12), null, 38);
  const mainCandleMesh = markNamedPart(makeMesh('main_candle_pillar', mainCandleGeo, matWax));
  mainCandleMesh.position.set(0, L.mainCandleBaseY, -0.004 * S);
  animGroup.add(mainCandleMesh);
  mainCandleGeo.dispose();

  // 4 Organic Melted Wax Drips (Front Brow, Left Temple, Right Cheek, Back Occiput)
  const dripSpecs = [
    {
      name: 'main_wax_drip_front',
      pts: [
        [0.014 * S, L.mainCandleTopY - 0.008 * S, L.rMainCandle * 0.88],
        [0.018 * S, L.mainCandleBaseY + L.mainCandleH * 0.42, L.rMainCandle * 0.98],
        [0.022 * S, L.skullTopY - 0.006 * S, L.rCranium * 0.56],
        [0.026 * S, L.skullCenterY + 0.026 * S, L.rCranium * 0.88]
      ],
      rad: [0.008 * S, 0.007 * S, 0.009 * S, 0.011 * S]
    },
    {
      name: 'main_wax_drip_left',
      pts: [
        [L.rMainCandle * 0.86, L.mainCandleTopY - 0.010 * S, -0.004 * S],
        [L.rMainCandle * 0.98, L.mainCandleBaseY + L.mainCandleH * 0.38, -0.008 * S],
        [L.rCranium * 0.82, L.skullCenterY + 0.038 * S, -0.012 * S],
        [L.rCranium * 0.90, L.skullCenterY - 0.010 * S, -0.010 * S]
      ],
      rad: [0.007 * S, 0.0065 * S, 0.0085 * S, 0.010 * S]
    },
    {
      name: 'main_wax_drip_right',
      pts: [
        [-L.rMainCandle * 0.84, L.mainCandleTopY - 0.012 * S, 0.010 * S],
        [-L.rMainCandle * 0.96, L.mainCandleBaseY + L.mainCandleH * 0.48, 0.014 * S],
        [-L.rCranium * 0.72, L.skullCenterY + 0.052 * S, 0.022 * S]
      ],
      rad: [0.007 * S, 0.006 * S, 0.009 * S]
    },
    {
      name: 'main_wax_drip_back',
      pts: [
        [-0.012 * S, L.mainCandleTopY - 0.010 * S, -L.rMainCandle * 0.88],
        [-0.014 * S, L.mainCandleBaseY + L.mainCandleH * 0.35, -L.rMainCandle * 1.02],
        [-0.018 * S, L.skullCenterY + 0.034 * S, -L.rCranium * 0.88],
        [-0.020 * S, L.skullCenterY - 0.028 * S, -L.rCranium * 0.94]
      ],
      rad: [0.008 * S, 0.007 * S, 0.009 * S, 0.011 * S]
    }
  ];
  for (const ds of dripSpecs) {
    const dGeo = makeTaperedTube(ds.pts, ds.rad, lodSeg(12, 8), lodSeg(8, 6));
    const dMesh = makeMesh(ds.name, dGeo, matWax);
    animGroup.add(dMesh);
    dGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.mainCandleTopY - 0.012 * S, -0.004 * S],
    [0.003 * S, L.mainCandleTopY + 0.010 * S, -0.002 * S],
    [0.006 * S, L.mainCandleTopY + 0.022 * S, 0.002 * S]
  ], [0.0038 * S, 0.0032 * S, 0.0024 * S], 8, 6);
  const mainWick = markNamedPart(makeMesh('main_candle_wick', wickGeo, matWick));
  animGroup.add(mainWick);
  wickGeo.dispose();

  const flameProfile = [
    [0, 0],
    [L.rFlame * 0.62, L.flameH * 0.14],
    [L.rFlame, L.flameH * 0.36],
    [L.rFlame * 0.72, L.flameH * 0.66],
    [L.rFlame * 0.24, L.flameH * 0.88],
    [0, L.flameH]
  ];
  const mainFlameGeo = makeLatheProfile(flameProfile, lodSeg(14, 10));
  const mainFlamePair = makeVolumetricShellPair('main_flame', mainFlameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.62,
    gltfSafeOpaqueCore: true
  });
  mainFlamePair.group.position.set(0.004 * S, L.mainCandleTopY + 0.012 * S, 0);
  markNamedPart(mainFlamePair.group);
  animGroup.add(mainFlamePair.group);
  mainFlameGeo.dispose();

  // 5. Optional Flanking Side Taper Candles (Sum-of-Radii Spaced)
  if (L.hasSideCandles) {
    const sideCandleProfile = [
      [0, 0],
      [L.rSideCandle * 1.12, 0],
      [L.rSideCandle * 1.02, L.sideCandleH * 0.40],
      [L.rSideCandle * 0.94, L.sideCandleH * 0.92],
      [L.rSideCandle * 0.76, L.sideCandleH],
      [0, L.sideCandleH * 0.90]
    ];
    const sideCandleGeo = makeLatheProfile(sideCandleProfile, lodSeg(16, 10), null, 36);
    const sideFlameGeo = makeLatheProfile(flameProfile, lodSeg(12, 8), [0.74, 0.74, 0.74]);

    for (const [sideTag, sx, hMul] of [['l', 1, 1.0], ['r', -1, 0.84]]) {
      const cx = sx * L.sideCandleX;
      const cz = L.sideCandleZ;
      const baseY = L.saucerDeckY - 0.004 * S;
      const topY = baseY + L.sideCandleH * hMul;

      const sCandle = markNamedPart(makeMesh(`side_candle_${sideTag}`, sideCandleGeo, matWax));
      sCandle.scale.set(1, hMul, 1);
      sCandle.position.set(cx, baseY, cz);
      animGroup.add(sCandle);

      const sDripGeo = makeTaperedTube([
        [cx + sx * L.rSideCandle * 0.85, topY - 0.008 * S, cz + 0.006 * S],
        [cx + sx * L.rSideCandle * 0.98, baseY + L.sideCandleH * hMul * 0.48, cz + 0.010 * S],
        [cx + sx * L.rSideCandle * 1.05, baseY + 0.018 * S, cz + 0.008 * S]
      ], [0.0055 * S, 0.005 * S, 0.0075 * S], 8, 6);
      const sDrip = makeMesh(`side_wax_drip_${sideTag}`, sDripGeo, matWax);
      animGroup.add(sDrip);
      sDripGeo.dispose();

      const sWickGeo = makeTaperedTube([
        [cx, topY - 0.008 * S, cz],
        [cx + sx * 0.003 * S, topY + 0.014 * S, cz]
      ], [0.003 * S, 0.002 * S], 6, 6);
      const sWick = makeMesh(`side_wick_${sideTag}`, sWickGeo, matWick);
      animGroup.add(sWick);
      sWickGeo.dispose();

      const sFlame = makeVolumetricShellPair(`side_flame_${sideTag}`, sideFlameGeo, matFlameCore, matFlameHalo, {
        coreScale: 0.60,
        gltfSafeOpaqueCore: true
      });
      sFlame.group.position.set(cx + sx * 0.002 * S, topY + 0.006 * S, cz);
      animGroup.add(sFlame.group);
    }
    sideCandleGeo.dispose();
    sideFlameGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', animGroup, [0.004 * S, L.mainCandleTopY + 0.012 * S + L.flameH * 0.85, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.saucerDeckY + 0.012 * S, L.hasRunePlinth ? L.rSaucerDeck * 0.80 : 0.115 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_skull_candle_body',
    type: 'capsule',
    axis: 'y',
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