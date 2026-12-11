// Asset: volcanic_totem | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi obsidian-and-basalt volcanic totem shrine with carved mask tiers,
// glowing magma fissures, flanking chained lava braziers, and a levitating ember core.

export const meta = {
  id: 'volcanic_totem',
  name: 'Volcanic Totem',
  pack: 'volcanic_lava',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_totem', 'night_glow', 'equippable_sockets'],
  sceneTags: ['volcanic', 'totem', 'lava', 'obsidian', 'shrine', 'tribal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial approach facing +Z in front of the offering altar',
    roof_mount: 'Crown brazier apex above the totem for flame VFX or relic beacons',
    altar_offering: 'Carved obsidian offering slab on the front plinth for small pickups or tributes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'basalt_ember', 'ash_sulfur']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    maskTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasSideBraziers: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Magma Totem',
      values: { colorway: 'obsidian_magma', accentColor: '', totemHeight: 3.4, maskTiers: 3, hasSideBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basalt Shrine',
      values: { colorway: 'basalt_ember', accentColor: '', totemHeight: 2.6, maskTiers: 2, hasSideBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Caldera Monolith',
      values: { colorway: 'obsidian_magma', accentColor: '#FF5722', totemHeight: 4.4, maskTiers: 3, hasSideBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Erupting Night Totem',
      values: { colorway: 'basalt_ember', accentColor: '#FF9E2C', totemHeight: 3.6, maskTiers: 3, hasSideBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sulfur Twin-Mask Totem',
      values: { colorway: 'ash_sulfur', accentColor: '#00E5FF', totemHeight: 3.2, maskTiers: 2, hasSideBraziers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'obsidian_lava_brazier',
    'magma_crystal_cluster',
    'volcanic_basalt_arch',
    'charred_ritual_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'ash_sulfur'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.6, 4.4, 3.4);
  const maskTiers = clampInt(options.maskTiers, 2, 3, 3);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, maskTiers, hasSideBraziers, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_magma: {
      stone: '#3B3E47',
      plinth: '#2A2D35',
      trim: '#8A7B6E',
      metal: '#C99346',
      obsidian: '#1F232C',
      glow: '#FF6A1A'
    },
    basalt_ember: {
      stone: '#4D4B52',
      plinth: '#35343B',
      trim: '#A38B74',
      metal: '#B87A3D',
      obsidian: '#2B2830',
      glow: '#FF9E2C'
    },
    ash_sulfur: {
      stone: '#5E6268',
      plinth: '#40444A',
      trim: '#B8AC96',
      metal: '#8E99A8',
      obsidian: '#2B313B',
      glow: '#FFC83B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthBotH = 0.24 * S;
  const plinthTopH = 0.20 * S;
  const plinthBotW = 2.24 * S;
  const plinthBotD = 2.08 * S;
  const plinthTopW = 1.62 * S;
  const plinthTopD = 1.48 * S;
  const shaftBotY = plinthBotH + plinthTopH - 0.03 * S;
  const crownH = 0.36 * S;
  const shaftH = Math.max(1.55 * S, totemHeight * S - shaftBotY - crownH - 0.22 * S);
  const shaftW = 0.88 * S;
  const shaftD = 0.82 * S;
  const wallTaper = 0.84;
  const crownY = shaftBotY + shaftH - 0.04 * S;
  const coreY = crownY + crownH + 0.30 * S;

  const L = strictLayout({
    S,
    maskTiers,
    hasSideBraziers: hasSideBraziers ? 1 : 0,
    plinthBotW,
    plinthBotH,
    plinthBotD,
    plinthTopW,
    plinthTopH,
    plinthTopD,
    shaftBotY,
    shaftW,
    shaftH,
    shaftD,
    wallTaper,
    crownY,
    crownH,
    coreY,
    rCore: 0.16 * S,
    rRivet: 0.020 * S,
    rBrazier: 0.22 * S
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPlinth = makeMat('mat_totem_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.91,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_totem_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matMetal = makeMat('mat_totem_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matObsidian = makeMat('mat_totem_obsidian', 'stone_mineral', {
    color: pal.obsidian,
    roughness: 0.15,
    metalness: 0.20,
    hdrMetalness: 0.38
  });
  const matMagma = makeMat('mat_totem_magma', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_plinth) matByName.mat_totem_plinth.color.set(p.plinth);
    if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
    if (matByName.mat_totem_metal) matByName.mat_totem_metal.color.set(p.metal);
    if (matByName.mat_totem_obsidian) matByName.mat_totem_obsidian.color.set(p.obsidian);
    if (matByName.mat_totem_magma) {
      matByName.mat_totem_magma.color.set(gHex);
      setDayEmissive(matByName.mat_totem_magma, gHex, 0.36);
      setNightEmissive(matByName.mat_totem_magma, gHex, 1.55);
    }
  });

  const evalShaftHalfZ = (y) => {
    const u = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
    return L.shaftD * 0.5 * (1 - (1 - L.wallTaper) * u);
  };
  const evalShaftHalfX = (y) => {
    const u = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
    return L.shaftW * 0.5 * (1 - (1 - L.wallTaper) * u);
  };

  // --- 1. Stepped Basalt Plinth & Lava Channel ---
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.08 * S, 2, 2.35, 0.94));
  const plinthBot = markNamedPart(makeMesh('totem_plinth_base', plinthBotGeo, matPlinth));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.06 * S, 2, 2.35, 0.92));
  const plinthTop = markNamedPart(makeMesh('totem_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const magmaRingGeo = makeRoundedBox(L.plinthTopW + 0.14 * S, 0.045 * S, L.plinthTopD + 0.14 * S, 0.02 * S, 2, 2.4);
  const magmaRing = makeMesh('totem_plinth_lava_channel', magmaRingGeo, matMagma, false);
  magmaRing.position.set(0, L.plinthBotH + 0.018 * S, 0);
  animGroup.add(magmaRing);
  magmaRingGeo.dispose();

  const altarSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4, 0.92));
  const altarSlab = markNamedPart(makeMesh('totem_altar_slab', altarSlabGeo, matTrim));
  altarSlab.position.set(0, L.plinthBotH + 0.06 * S, L.plinthTopD * 0.5 + 0.14 * S);
  animGroup.add(altarSlab);
  altarSlabGeo.dispose();

  const matAltarSigil = makeCanvasDecal('mat_totem_altar_sigil', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#2B2420',
      primaryColor: '#E69A3A',
      accentColor: glowHex
    });
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_altar_sigil_decal', altarSlab, matAltarSigil, [0.32 * S, 0.32 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 2. Tapered Carved Totem Pillar ---
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.065 * S, 2, 2.35, L.wallTaper));
  const shaftMesh = markNamedPart(makeMesh('totem_pillar_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.16 * S, 0.16 * S, L.shaftD + 0.16 * S, 0.04 * S, 2, 2.4, 0.94));
  const baseCollar = makeMesh('totem_base_collar', baseCollarGeo, matMetal);
  baseCollar.position.set(0, L.shaftBotY + 0.08 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // --- 3. Sculpted Volcanic Mask Tiers (2 or 3 tiers) ---
  const tierH = L.shaftH / L.maskTiers;
  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.095 * S, 5)));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let t = 0; t < L.maskTiers; t++) {
    const tierBotY = L.shaftBotY + t * tierH;
    const tierMidY = tierBotY + tierH * 0.52;
    const tierTopY = tierBotY + tierH;
    const halfX = evalShaftHalfX(tierMidY);
    const halfZ = evalShaftHalfZ(tierMidY);

    // Carved dividing stone collar band between tiers
    if (t > 0) {
      const bandW = evalShaftHalfX(tierBotY) * 2 + 0.12 * S;
      const bandD = evalShaftHalfZ(tierBotY) * 2 + 0.12 * S;
      const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.095 * S, bandD, 0.026 * S, 2, 2.45));
      const bandMesh = makeMesh(`totem_tier_band_${t}`, bandGeo, t % 2 === 1 ? matMetal : matTrim);
      bandMesh.position.set(0, tierBotY + 0.02 * S, 0);
      animGroup.add(bandMesh);
      bandGeo.dispose();

      for (const sx of [-1, 1]) {
        const rivF = makeMesh(`totem_band_rivet_f_${t}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        rivF.position.set(sx * (bandW * 0.40), tierBotY + 0.02 * S, bandD * 0.5 + 0.008 * S);
        const rivB = makeMesh(`totem_band_rivet_b_${t}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        rivB.position.set(sx * (bandW * 0.40), tierBotY + 0.02 * S, -(bandD * 0.5 + 0.008 * S));
        animGroup.add(rivF, rivB);
      }
    }

    // Overhanging sculpted brow ridge on +Z
    const browY = tierBotY + tierH * 0.74;
    const browZ = evalShaftHalfZ(browY);
    const browW = halfX * 1.92;
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(browW, 0.12 * S, 0.18 * S, 0.032 * S, 2, 2.4, 1.06));
    const brow = markNamedPart(makeMesh(`totem_mask_brow_${t + 1}`, browGeo, matTrim));
    brow.position.set(0, browY, browZ + 0.055 * S);
    brow.rotation.x = 0.10;
    animGroup.add(brow);
    browGeo.dispose();

    // Glowing volcanic eyes tucked under the brow ridge
    const eyeY = tierBotY + tierH * 0.58;
    const eyeZ = evalShaftHalfZ(eyeY);
    for (const sx of [-1, 1]) {
      const socketGeo = makeRoundedBox(0.16 * S, 0.11 * S, 0.09 * S, 0.024 * S, 1, 2.5);
      const socket = makeMesh(`totem_eye_socket_${t + 1}_${sx > 0 ? 'l' : 'r'}`, socketGeo, matObsidian);
      socket.position.set(sx * (halfX * 0.44), eyeY, eyeZ + 0.025 * S);
      socket.rotation.z = sx * -0.18;
      animGroup.add(socket);
      socketGeo.dispose();

      const eye = makeMesh(`totem_mask_eye_${t + 1}_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matMagma, false);
      eye.position.set(sx * (halfX * 0.44), eyeY, eyeZ + 0.058 * S);
      eye.scale.set(1.25, 0.78, 0.85);
      eye.rotation.z = sx * -0.18;
      animGroup.add(eye);
    }

    // Carved tribal nose bridge
    const noseY = tierBotY + tierH * 0.48;
    const noseZ = evalShaftHalfZ(noseY);
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.24 * S, 0.15 * S, 0.03 * S, 2, 2.4, 0.72));
    const nose = makeMesh(`totem_mask_nose_${t + 1}`, noseGeo, matStone);
    nose.position.set(0, noseY, noseZ + 0.055 * S);
    animGroup.add(nose);
    noseGeo.dispose();

    // Recessed grimacing magma mouth + stone fangs (strictly proud of tapered wall)
    const mouthY = tierBotY + tierH * 0.24;
    const mouthBotZ = evalShaftHalfZ(mouthY - 0.09 * S);
    const mouthW = halfX * 1.48;
    const mouthH = 0.18 * S;
    const mouthD = 0.14 * S;
    const mouthPanelGeo = makeRecessedPanel(mouthW, mouthH, mouthD, 0.038 * S, 0.072 * S, 0.014 * S, { face: '+z' });
    const mouthPanel = markNamedPart(makeMesh(`totem_mask_mouth_${t + 1}`, mouthPanelGeo, matPlinth));
    mouthPanel.position.set(0, mouthY, mouthBotZ + 0.014 * S);
    animGroup.add(mouthPanel);
    mouthPanelGeo.dispose();

    const mawGlowGeo = makeRoundedBox(mouthW - 0.08 * S, mouthH - 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    const mawGlow = makeMesh(`totem_mouth_glow_${t + 1}`, mawGlowGeo, matMagma, false);
    mawGlow.position.set(0, mouthY, mouthBotZ + 0.032 * S);
    animGroup.add(mawGlow);
    mawGlowGeo.dispose();

    for (const fx of [-0.28, 0, 0.28]) {
      const fang = makeMesh(`totem_fang_${t + 1}_${fx < 0 ? 'r' : fx > 0 ? 'l' : 'c'}`, fangGeo, matTrim);
      fang.position.set(fx * mouthW, mouthY + 0.022 * S, mouthBotZ + 0.068 * S);
      fang.rotation.x = Math.PI;
      animGroup.add(fang);
    }

    // Cheekstone relief lugs on +/-X sides for strong 3/4 silhouette
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, tierH * 0.42, 0.22 * S, 0.028 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`totem_cheek_lug_${t + 1}_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
      cheek.position.set(sx * (halfX + 0.035 * S), tierMidY, 0.04 * S);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Rear -Z magma spine fissure for back_34 visual richness
    const rearZ = evalShaftHalfZ(tierTopY - tierH * 0.45);
    const veinGeo = makeRoundedBox(0.085 * S, tierH * 0.56, 0.065 * S, 0.018 * S, 1, 2.5);
    const vein = makeMesh(`totem_rear_lava_vein_${t + 1}`, veinGeo, matMagma, false);
    vein.position.set((t % 2 === 0 ? 1 : -1) * 0.04 * S, tierMidY, -(rearZ + 0.012 * S));
    vein.rotation.z = (t % 2 === 0 ? 1 : -1) * 0.14;
    animGroup.add(vein);
    veinGeo.dispose();
  }
  eyeGeo.dispose();
  fangGeo.dispose();

  // Rear carved volcanic glyph plaque (-Z face)
  const rearPlaqueY = L.shaftBotY + L.shaftH * 0.34;
  const rearPlaqueZ = evalShaftHalfZ(rearPlaqueY - 0.18 * S);
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.52 * S, 0.09 * S, 0.02 * S, 2, 2.45));
  const rearPlaque = markNamedPart(makeMesh('totem_rear_rune_plaque', rearPlaqueGeo, matPlinth));
  rearPlaque.position.set(0, rearPlaqueY, -(rearPlaqueZ + 0.025 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearRune = makeCanvasDecal('mat_totem_rear_rune', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#23262E',
      primaryColor: '#C99346',
      accentColor: glowHex
    });
  }, {
    width: 512,
    height: 512,
    roughness: 0.38,
    metalness: 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_rear_rune_decal', rearPlaque, matRearRune, [0.36 * S, 0.40 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 4. Carved Obsidian Spirit Wings (+/-X) & Asymmetric Hanging Charm ---
  const wingY = L.shaftBotY + L.shaftH * 0.72;
  const wingBaseX = evalShaftHalfX(wingY);
  for (const sx of [-1, 1]) {
    const pts2D = [
      [0, -0.14 * S],
      [sx * 0.58 * S, 0.28 * S],
      [sx * 0.44 * S, 0.06 * S],
      [sx * 0.66 * S, -0.02 * S],
      [sx * 0.40 * S, -0.20 * S],
      [sx * 0.50 * S, -0.32 * S],
      [0, -0.34 * S]
    ];
    if (sx < 0) pts2D.reverse();
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, 0.11 * S, 0.018 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      bevelSegments: 2
    }));
    const wing = markNamedPart(makeMesh(`totem_spirit_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matObsidian));
    wing.position.set(sx * (wingBaseX - 0.04 * S), wingY, -0.02 * S);
    wing.rotation.y = sx * -0.18;
    animGroup.add(wing);
    wingGeo.dispose();

    const wingTrimGeo = makeRoundedBox(0.32 * S, 0.048 * S, 0.13 * S, 0.012 * S, 1, 2.5);
    const wingTrim = makeMesh(`totem_wing_magma_inlay_${sx > 0 ? 'l' : 'r'}`, wingTrimGeo, matMagma, false);
    wingTrim.position.set(sx * (wingBaseX + 0.20 * S), wingY + 0.04 * S, -0.04 * S);
    wingTrim.rotation.set(0, sx * -0.18, sx * 0.48);
    animGroup.add(wingTrim);
    wingTrimGeo.dispose();
  }

  // Hero asymmetric charm hanging from left (+X) spirit wing
  const charmTop = [wingBaseX + 0.34 * S, wingY - 0.24 * S, -0.04 * S];
  const charmBot = [wingBaseX + 0.34 * S, wingY - 0.56 * S, -0.04 * S];
  makeStrutBetween('totem_charm_chain', charmTop, charmBot, 0.014 * S, matMetal, {
    parent: animGroup,
    embed: 0.02 * S
  });
  const charmRingGeo = new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 14);
  const charmRing = markNamedPart(makeMesh('totem_ritual_charm', charmRingGeo, matMetal));
  charmRing.position.set(charmBot[0], charmBot[1] - 0.055 * S, charmBot[2]);
  charmRing.rotation.y = 0.35;
  animGroup.add(charmRing);
  charmRingGeo.dispose();

  // --- 5. Crown Brazier Bowl, Horn Crest & Floating Magma Core ---
  const crownTopW = evalShaftHalfX(L.crownY) * 2;
  const crownProfile = [
    [0, 0],
    [crownTopW * 0.50, 0],
    [crownTopW * 0.68, L.crownH * 0.55],
    [crownTopW * 0.74, L.crownH],
    [crownTopW * 0.56, L.crownH],
    [crownTopW * 0.44, L.crownH * 0.48],
    [0, L.crownH * 0.44]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownProfile, 10));
  const crownBowl = markNamedPart(makeMesh('totem_crown_brazier', crownGeo, matPlinth));
  crownBowl.position.set(0, L.crownY, 0);
  animGroup.add(crownBowl);
  crownGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(crownTopW * 0.46, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 11
  });
  const emberMound = makeMesh('totem_crown_ember_bed', emberMoundGeo, matMagma, false);
  emberMound.position.set(0, L.crownY + L.crownH * 0.68, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const hornGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.085 * S, 0.38 * S, 6)));
  for (let h = 0; h < 4; h++) {
    const ang = Math.PI * 0.25 + h * Math.PI * 0.5;
    const horn = makeMesh(`totem_crown_horn_${h + 1}`, hornGeo, matObsidian);
    const rHorn = crownTopW * 0.60;
    horn.position.set(Math.cos(ang) * rHorn, L.crownY + L.crownH + 0.10 * S, Math.sin(ang) * rHorn);
    horn.rotation.set(Math.sin(ang) * 0.34, 0, -Math.cos(ang) * 0.34);
    animGroup.add(horn);
  }
  hornGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.8 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('totem_magma_core', coreGeo, matMagma, false));
  coreMesh.scale.set(0.86, 1.38, 0.86);
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.022 * S, 8, 18);
  const haloRing = makeMesh('totem_core_halo_ring', haloGeo, matMetal);
  haloRing.rotation.x = Math.PI * 0.42;
  haloRing.userData.allowFloat = true;
  corePivot.add(haloRing);
  haloGeo.dispose();

  // --- 6. Hero Asymmetric Volcanic Crystal Cluster & Lava Boulders (Clamped to Plinth) ---
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.015 * S, 0.095 * S, 0.62 * S, 6)));
  const cX = -(L.plinthBotW * 0.5 - 0.26 * S);
  const cZ = -(L.plinthBotD * 0.5 - 0.26 * S);
  for (const [ci, dx, dz, sy, rx, rz] of [
    [1, 0, 0, 1.15, -0.14, 0.22],
    [2, 0.13 * S, 0.08 * S, 0.78, 0.18, -0.12],
    [3, -0.09 * S, 0.12 * S, 0.62, 0.24, 0.28]
  ]) {
    const crys = makeMesh(`totem_obsidian_crystal_${ci}`, crystalGeo, ci === 2 ? matMagma : matObsidian, ci !== 2);
    crys.scale.set(1, sy, 1);
    crys.position.set(cX + dx, L.plinthBotH + 0.22 * S * sy, cZ + dz);
    crys.rotation.set(rx, ci * 0.8, rz);
    animGroup.add(crys);
  }
  crystalGeo.dispose();

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
    { op: 'add', pos: [0, 0, 0], r: 0.16 * S },
    { op: 'add', pos: [0.11 * S, -0.02 * S, 0.05 * S], r: 0.12 * S },
    { op: 'sub', pos: [0.02 * S, 0.11 * S, 0.08 * S], r: 0.07 * S }
  ], { resolution: 14, blend: 0.08, noiseAmp: 0.02, seed: 19 })));
  const bX = L.plinthBotW * 0.5 - 0.30 * S;
  const bZ = -(L.plinthBotD * 0.5 - 0.30 * S);
  const boulder = makeMesh('totem_basalt_boulder', boulderGeo, matStone);
  boulder.position.set(bX, L.plinthBotH + 0.08 * S, bZ);
  boulder.rotation.set(0.06, 0.5 + (rand() - 0.5) * 0.12, -0.05);
  animGroup.add(boulder);
  boulderGeo.dispose();

  // --- 7. Optional Flanking Chained Lava Braziers (Structure Knob) ---
  if (hasSideBraziers) {
    const brazierPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.30 * S, 0.035 * S, 2, 2.4, 0.86));
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.58, 0],
      [L.rBrazier, 0.16 * S],
      [L.rBrazier * 0.80, 0.16 * S],
      [L.rBrazier * 0.45, 0.06 * S],
      [0, 0.05 * S]
    ], 10));
    const brazierEmberGeo = makeSmoothBlob(L.rBrazier * 0.62, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 23
    });

    const brX = L.plinthBotW * 0.5 - 0.28 * S;
    const brZ = L.plinthBotD * 0.5 - 0.28 * S;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ped = markNamedPart(makeMesh(`totem_brazier_ped_${tag}`, brazierPedGeo, matStone));
      ped.position.set(sx * brX, L.plinthBotH + 0.16 * S, brZ);
      animGroup.add(ped);

      const bowl = makeMesh(`totem_brazier_bowl_${tag}`, brazierBowlGeo, matMetal);
      bowl.position.set(sx * brX, L.plinthBotH + 0.32 * S, brZ);
      animGroup.add(bowl);

      const ember = makeMesh(`totem_brazier_ember_${tag}`, brazierEmberGeo, matMagma, false);
      ember.position.set(sx * brX, L.plinthBotH + 0.44 * S, brZ);
      animGroup.add(ember);

      makeStrutBetween(
        `totem_brazier_chain_${tag}`,
        [sx * brX, L.plinthBotH + 0.38 * S, brZ],
        [sx * evalShaftHalfX(L.shaftBotY + 0.62 * S), L.shaftBotY + 0.62 * S, evalShaftHalfZ(L.shaftBotY + 0.62 * S) * 0.65],
        0.015 * S,
        matMetal,
        { parent: animGroup, embed: 0.025 * S }
      );
    }
    brazierPedGeo.dispose();
    brazierBowlGeo.dispose();
    brazierEmberGeo.dispose();
  }
  rivetGeo.dispose();

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket('front_entry', animGroup, [0, L.plinthBotH, L.plinthBotD * 0.5 + 0.20 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.coreY + L.rCore * 1.6, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('altar_offering', animGroup, [0, L.plinthBotH + 0.13 * S, L.plinthTopD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider([plinthBot, plinthTop, altarSlab], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, crownBowl], {
    name: 'col_totem_pillar',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}