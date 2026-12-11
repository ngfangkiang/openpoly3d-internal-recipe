// Asset: knight_tournament_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m medieval jousting tilt barrier with heraldic drapery, shields, and interchangeable finials.
// Zeroed static_diorama rig with optional skinned gonfalon pennants and day/night wrought-iron lanterns.

export const meta = {
  id: 'knight_tournament_barrier',
  name: 'Knight Tournament Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'tiling_fence', 'tournament_barrier', 'customizable_colorway'],
  sceneTags: ['medieval', 'knight', 'tournament', 'jousting', 'barrier', 'fence', 'heraldry', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular grid mating socket (-X)',
    snap_right: 'Right 2.0m modular grid mating socket (+X)',
    top_stack: 'Center ridge of the tilt rail for trophies, helmets, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_paladin', 'emerald_tourney']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    finialStyle: {
      type: 'select',
      group: 'structure',
      default: 'lance_pennant',
      options: ['lance_pennant', 'iron_lantern', 'carved_acorn']
    },
    hasHeraldicDrapery: {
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
      label: 'Royal Crimson Tilt Barrier',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        barrierHeight: 1.35,
        finialStyle: 'lance_pennant',
        hasHeraldicDrapery: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Training Fence',
      values: {
        colorway: 'emerald_tourney',
        accentColor: '',
        barrierHeight: 1.15,
        finialStyle: 'carved_acorn',
        hasHeraldicDrapery: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Paladin List',
      values: {
        colorway: 'azure_paladin',
        accentColor: '',
        barrierHeight: 1.65,
        finialStyle: 'lance_pennant',
        hasHeraldicDrapery: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Torchlit Night Tourney',
      values: {
        colorway: 'royal_crimson',
        accentColor: '#FF9E2C',
        barrierHeight: 1.40,
        finialStyle: 'iron_lantern',
        hasHeraldicDrapery: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Lantern Guard Rail',
      values: {
        colorway: 'azure_paladin',
        accentColor: '#00E5FF',
        barrierHeight: 1.50,
        finialStyle: 'iron_lantern',
        hasHeraldicDrapery: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'tournament_pavilion_tent',
    'jousting_lance_rack',
    'heraldic_banner_stand',
    'medieval_wooden_paling'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, mountPivotAtLocal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_paladin', 'emerald_tourney'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 1.15, 1.65, 1.35);
  const finialStyle = pick(options.finialStyle, ['lance_pennant', 'iron_lantern', 'carved_acorn'], 'lance_pennant');
  const hasHeraldicDrapery = options.hasHeraldicDrapery !== undefined ? Boolean(options.hasHeraldicDrapery) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, finialStyle, hasHeraldicDrapery, nightMode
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
    royal_crimson: {
      wood: '#946239', woodDark: '#674122', stone: '#78808C',
      cloth: '#C63646', clothTrim: '#F3E5C8',
      iron: '#3A414A', brass: '#D8A64A', flame: '#FF9E2C'
    },
    azure_paladin: {
      wood: '#8A5C38', woodDark: '#5D3C24', stone: '#7E8794',
      cloth: '#2E6BD0', clothTrim: '#EEF3FA',
      iron: '#38404B', brass: '#DFB054', flame: '#00E5FF'
    },
    emerald_tourney: {
      wood: '#9A6B40', woodDark: '#6A4626', stone: '#767E78',
      cloth: '#358554', clothTrim: '#F6E8C6',
      iron: '#3C4246', brass: '#D4A24C', flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    wallW: 2.0,
    barrierH: barrierHeight,
    plinthH: 0.14,
    plinthD: 0.28,
    lowerRailH: 0.10,
    upperRailH: 0.12,
    railD: 0.18,
    ridgeH: 0.042,
    ridgeD: 0.22,
    plankD: 0.10,
    postX: 0.88,
    postW: 0.20,
    postD: 0.21,
    midPostW: 0.16,
    midPostD: 0.20,
    capH: 0.06,
    capW: 0.23,
    capD: 0.25,
    shieldW: 0.34,
    shieldH: 0.40,
    shieldZ: 0.128,
    rRivet: 0.012,
    rStaff: 0.020
  });

  const matWood = makeMat('mat_barrier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.barrierH]
  });
  const matWoodDark = makeMat('mat_barrier_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.03, aoYRange: [0, L.barrierH]
  });
  const matStone = makeMat('mat_barrier_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.barrierH]
  });
  const matCloth = makeMat('mat_barrier_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matClothTrim = makeMat('mat_barrier_cloth_trim', 'cloth_accent', {
    color: pal.clothTrim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_barrier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barrier_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_barrier_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_barrier_wood) matByName.mat_barrier_wood.color.set(p.wood);
    if (matByName.mat_barrier_wood_dark) matByName.mat_barrier_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrier_stone) matByName.mat_barrier_stone.color.set(p.stone);
    if (matByName.mat_barrier_cloth) matByName.mat_barrier_cloth.color.set(p.cloth);
    if (matByName.mat_barrier_cloth_trim) matByName.mat_barrier_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_barrier_iron) matByName.mat_barrier_iron.color.set(p.iron);
    if (matByName.mat_barrier_brass) matByName.mat_barrier_brass.color.set(p.brass);
    if (matByName.mat_barrier_flame) {
      matByName.mat_barrier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_barrier_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_barrier_flame, fHex, 1.55);
    }
  });

  // 1. Continuous 2.000m flat-mating base plinth & horizontal tilt rails
  const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  const plinthMesh = markNamedPart(makeMesh('barrier_base_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerRailY = L.plinthH + L.lowerRailH * 0.5;
  const lowerRailGeo = makeRoundedBox(L.wallW, L.lowerRailH, L.railD, 0.012, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  const lowerRail = markNamedPart(makeMesh('barrier_lower_rail', lowerRailGeo, matWoodDark));
  lowerRail.position.set(0, lowerRailY, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const upperRailY = L.barrierH - L.upperRailH * 0.5;
  const upperRailGeo = makeRoundedBox(L.wallW, L.upperRailH, L.railD, 0.014, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  const upperRail = markNamedPart(makeMesh('barrier_upper_rail', upperRailGeo, matWoodDark));
  upperRail.position.set(0, upperRailY, 0);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.ridgeH, L.ridgeD, 0.012, {
    segments: 2, smoothness: smooth, taper: 0.92
  }));
  const ridgeMesh = markNamedPart(makeMesh('barrier_cap_ridge', ridgeGeo, matWood));
  ridgeMesh.position.set(0, L.barrierH + L.ridgeH * 0.5 - 0.004, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  // 2. End Posts, Center Post, Collars, Caps & Floor Anchor Cleats (strictly |x| <= 0.996m)
  const postH = L.barrierH - L.plinthH + 0.02;
  const postCenterY = L.plinthH + postH * 0.5 - 0.01;
  const endPostGeo = makeRoundedBox(L.postW, postH, L.postD, 0.016, 2, smooth);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.11, L.postD + 0.03, 0.012, 1, smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.014, 2, smooth, 0.94));
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.07, 0.055, 0.008, 1, 2.6));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.055, L.ridgeD + 0.016, 0.006, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`barrier_post_${tag}`, endPostGeo, matWood));
    post.position.set(px, postCenterY, 0);
    animGroup.add(post);

    const collar = makeMesh(`barrier_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.055, 0);
    animGroup.add(collar);

    const cap = markNamedPart(makeMesh(`barrier_post_cap_${tag}`, capGeo, matWoodDark));
    cap.position.set(px, L.barrierH + L.capH * 0.5 + 0.012, 0);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`barrier_cleat_${tag}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matIron);
      cleat.position.set(px, 0.035, sz * (L.plinthD * 0.5 + 0.015));
      animGroup.add(cleat);

      const postRivet = makeMesh(`barrier_post_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      postRivet.position.set(px, L.barrierH - 0.06, sz * (L.postD * 0.5 + 0.006));
      animGroup.add(postRivet);
    }

    const railStrap = makeMesh(`barrier_rail_strap_${tag}`, strapGeo, matIron);
    railStrap.position.set(sgn * 0.44, L.barrierH + L.ridgeH * 0.42, 0);
    animGroup.add(railStrap);

    const strapRivet = makeMesh(`barrier_strap_rivet_${tag}`, rivetGeo, matBrass);
    strapRivet.position.set(sgn * 0.44, L.barrierH + L.ridgeH + 0.004, 0);
    animGroup.add(strapRivet);
  }
  endPostGeo.dispose(); collarGeo.dispose(); capGeo.dispose(); cleatGeo.dispose(); strapGeo.dispose();

  const midPostGeo = makeRoundedBox(L.midPostW, postH, L.midPostD, 0.014, 2, smooth);
  const midPost = markNamedPart(makeMesh('barrier_post_mid', midPostGeo, matWood));
  midPost.position.set(0, postCenterY, 0);
  animGroup.add(midPost);
  midPostGeo.dispose();

  const midCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midPostW + 0.03, 0.048, L.midPostD + 0.035, 0.010, 1, smooth));
  const midCap = makeMesh('barrier_post_cap_mid', midCapGeo, matBrass);
  midCap.position.set(0, L.barrierH + L.ridgeH + 0.016, 0);
  animGroup.add(midCap);
  midCapGeo.dispose();

  // 3. Vertical Timber Plank Bays (left & right of center post, recessed cleanly in Z)
  const plankBotY = L.plinthH + L.lowerRailH - 0.012;
  const plankTopY = L.barrierH - L.upperRailH + 0.012;
  const plankH = plankTopY - plankBotY;
  const plankCenterY = (plankBotY + plankTopY) * 0.5;
  const bayCenters = [-0.62, -0.44, -0.26, 0.26, 0.44, 0.62];
  const plankGeo = makeRoundedBox(0.168, plankH, L.plankD, 0.010, 1, smooth);

  for (let i = 0; i < bayCenters.length; i++) {
    const plank = makeMesh(`barrier_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    const zJitter = (rand() - 0.5) * 0.008;
    plank.position.set(bayCenters[i], plankCenterY, zJitter);
    plank.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 4. Heraldic Drapery & Dual-Sided Shields vs. Exposed Medieval X-Bracing
  if (hasHeraldicDrapery) {
    const drapeH = Math.min(0.46, plankH * 0.58);
    const drapeTopY = L.barrierH - L.upperRailH + 0.015;
    const drapeGeo = makeSubdividedSheet(0.62, drapeH, 0.012, {
      segX: 8, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
      curveZ: 0.022, pleatAmp: 0.010, pleatCount: 4, centered: false
    });
    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.032, 0.022, 0.006, 1, 2.6));
    const tasselGeo = makeLatheProfile([
      [0, 0], [0.018, 0.01], [0.022, 0.04], [0.010, 0.075], [0, 0.085]
    ], 10);

    for (const sgn of [-1, 1]) {
      const bayTag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.44;
      for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        const drape = markNamedPart(makeMesh(`barrier_drape_${bayTag}_${sideTag}`, drapeGeo, matCloth));
        drape.position.set(bx, drapeTopY, sz * (L.plankD * 0.5 + 0.028));
        if (sz < 0) drape.rotation.y = Math.PI;
        animGroup.add(drape);

        const trimBar = makeMesh(`barrier_drape_trim_${bayTag}_${sideTag}`, trimBarGeo, matClothTrim);
        trimBar.position.set(bx, drapeTopY - drapeH + 0.018, sz * (L.plankD * 0.5 + 0.042));
        animGroup.add(trimBar);

        const tassel = makeMesh(`barrier_tassel_${bayTag}_${sideTag}`, tasselGeo, matBrass);
        tassel.position.set(bx, drapeTopY - drapeH - 0.068, sz * (L.plankD * 0.5 + 0.044));
        animGroup.add(tassel);
      }
    }
    drapeGeo.dispose(); trimBarGeo.dispose(); tasselGeo.dispose();

    // Dual-sided sculpted medieval heater shields + 256px heraldry decals
    const hw = L.shieldW * 0.5;
    const hh = L.shieldH * 0.5;
    const shieldPts = [
      [-hw, hh], [hw, hh], [hw * 0.96, 0.02], [hw * 0.62, -hh * 0.62], [0, -hh],
      [-hw * 0.62, -hh * 0.62], [-hw * 0.96, 0.02]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.032, 0.010, {
      axis: 'z', cornerRadius: 0.016, bevelSegments: 2
    }));
    const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      shieldPts.map(([px, py]) => [px * 1.07, py * 1.06]),
      0.018, 0.008, { axis: 'z', cornerRadius: 0.016, bevelSegments: 1 }
    ));
    const bracketGeo = makeRoundedBox(0.10, 0.14, 0.048, 0.008, 1, 2.6);
    const shieldCenterY = L.plinthH + (L.barrierH - L.plinthH) * 0.56;

    const matHeraldryDecal = makeCanvasDecal('mat_barrier_heraldry', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.cloth,
        primaryColor: pal.clothTrim,
        accentColor: pal.brass,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.14 });

    for (const sz of [-1, 1]) {
      const sTag = sz > 0 ? 'f' : 'b';
      const bracket = makeMesh(`shield_bracket_${sTag}`, bracketGeo, matIron);
      bracket.position.set(0, shieldCenterY, sz * (L.midPostD * 0.5 + 0.010));
      animGroup.add(bracket);

      const rim = makeMesh(`barrier_shield_rim_${sTag}`, shieldRimGeo, matBrass);
      rim.position.set(0, shieldCenterY, sz * (L.shieldZ - 0.008));
      animGroup.add(rim);

      const shield = markNamedPart(makeMesh(`barrier_shield_${sTag}`, shieldGeo, matWoodDark));
      shield.position.set(0, shieldCenterY, sz * L.shieldZ);
      animGroup.add(shield);

      mountSurfaceDecal(`barrier_heraldry_decal_${sTag}`, shield, matHeraldryDecal, [L.shieldW * 0.66, L.shieldH * 0.60], {
        face: sz > 0 ? '+z' : '-z',
        offsetUV: [0, 0.018],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
      });

      const boss = makeMesh(`barrier_shield_boss_${sTag}`, rivetGeo, matBrass);
      boss.scale.set(1.6, 1.6, 1.6);
      boss.position.set(0, shieldCenterY + 0.015, sz * (L.shieldZ + 0.022));
      animGroup.add(boss);
    }
    shieldGeo.dispose(); shieldRimGeo.dispose(); bracketGeo.dispose();
  } else {
    // Bare timber training fence: exposed diagonal X-braces & forged iron tie-plates
    const zBrace = L.plankD * 0.5 + 0.016;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.024, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const bTag = sgn > 0 ? 'l' : 'r';
      const xIn = sgn * 0.14;
      const xOut = sgn * 0.74;
      for (const sz of [-1, 1]) {
        const sTag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(`barrier_xbrace_a_${bTag}_${sTag}`, [xIn, plankBotY + 0.04, sz * zBrace], [xOut, plankTopY - 0.04, sz * zBrace], 0.026, matWoodDark, { embed: 0.02, parent: animGroup });
        makeStrutBetween(`barrier_xbrace_b_${bTag}_${sTag}`, [xIn, plankTopY - 0.04, sz * zBrace], [xOut, plankBotY + 0.04, sz * zBrace], 0.026, matWoodDark, { embed: 0.02, parent: animGroup });
      }
    }
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`barrier_mid_plate_${sz > 0 ? 'f' : 'b'}`, plateGeo, matIron);
      plate.position.set(0, plankCenterY, sz * (L.midPostD * 0.5 + 0.008));
      animGroup.add(plate);
    }
    plateGeo.dispose();
  }

  // 5. Interchangeable Finial Assemblies (strictly within |x| <= 0.995m)
  const capTopY = L.barrierH + L.capH + 0.012;

  if (finialStyle === 'lance_pennant') {
    const staffH = 0.72;
    const staffGeo = makeLatheProfile([
      [0, 0], [0.036, 0.0], [0.032, 0.06], [L.rStaff, 0.10],
      [L.rStaff * 0.85, staffH - 0.16], [0.026, staffH - 0.14],
      [0.012, staffH - 0.05], [0, staffH]
    ], 12);
    const crossBarGeo = makeLatheProfile([
      [0, -0.095], [0.014, -0.090], [0.009, -0.075], [0.009, 0.075], [0.014, 0.090], [0, 0.095]
    ], 10);
    const pennantH = 0.44;
    const pennantGeo = makeSubdividedSheet(0.155, pennantH, 0.009, {
      segX: 4, segY: 7, topWidthRatio: 1.0, bottomWidthRatio: 0.22,
      curveZ: 0.018, pleatAmp: 0.008, pleatCount: 2, centered: false
    });

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.postX;

      const staff = markNamedPart(makeMesh(`barrier_lance_staff_${tag}`, staffGeo, matBrass));
      staff.position.set(px, capTopY - 0.012, 0);
      animGroup.add(staff);

      const bar = makeMesh(`barrier_pennant_bar_${tag}`, crossBarGeo, matIron);
      bar.rotation.z = Math.PI * 0.5;
      bar.position.set(px, capTopY + staffH - 0.19, 0.022);
      animGroup.add(bar);

      const flagPivot = markNamedPart(mountPivotAtLocal(`flag_${tag}_pivot`, animGroup, [px, capTopY + staffH - 0.195, 0.022], {
        role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-18, 18] }
      }));
      const flagRig = bindAutoSkinByAxis(`barrier_pennant_${tag}`, pennantGeo, matCloth, {
        boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'y', invert: true, pinRoot: true, parent: flagPivot
      });
      flagRig.mesh.receiveShadow = false;
    }
    staffGeo.dispose(); crossBarGeo.dispose(); pennantGeo.dispose();
  } else if (finialStyle === 'iron_lantern') {
    const pedestalGeo = makeLatheProfile([
      [0, 0], [0.075, 0], [0.068, 0.03], [0.042, 0.065], [0.070, 0.085], [0, 0.085]
    ], 10);
    const roofGeo = makeLatheProfile([
      [0, 0], [0.105, 0.0], [0.082, 0.055], [0.036, 0.11], [0.022, 0.14], [0, 0.165]
    ], 8);
    const glassGeo = makeRoundedBox(0.115, 0.18, 0.115, 0.012, 1, 2.4);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    const strutOff = 0.058;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.postX;

      const ped = markNamedPart(makeMesh(`lantern_base_${tag}`, pedestalGeo, matIron));
      ped.position.set(px, capTopY - 0.010, 0);
      animGroup.add(ped);

      const glassY = capTopY + 0.075 + 0.09;
      const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      glass.position.set(px, glassY, 0);
      animGroup.add(glass);

      const flame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
      flame.scale.set(0.85, 1.45, 0.85);
      flame.position.set(px, glassY - 0.01, 0);
      animGroup.add(flame);

      for (const cx of [-1, 1]) {
        for (const cz of [-1, 1]) {
          makeStrutBetween(
            `lantern_bar_${tag}_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
            [px + cx * strutOff, capTopY + 0.068, cz * strutOff],
            [px + cx * strutOff, capTopY + 0.268, cz * strutOff],
            0.009, matIron, { embed: 0.012, parent: animGroup }
          );
        }
      }

      const roof = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
      roof.position.set(px, capTopY + 0.258, 0);
      animGroup.add(roof);
    }
    pedestalGeo.dispose(); roofGeo.dispose(); glassGeo.dispose(); flameGeo.dispose();
  } else {
    const acornGeo = makeLatheProfile([
      [0, 0], [0.068, 0.0], [0.072, 0.03], [0.048, 0.055],
      [0.066, 0.115], [0.056, 0.175], [0.024, 0.215], [0, 0.235]
    ], 14);
    const ringGeo = new THREE.TorusGeometry(0.058, 0.012, 8, 16);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.postX;

      const acorn = markNamedPart(makeMesh(`barrier_acorn_finial_${tag}`, acornGeo, matWood));
      acorn.position.set(px, capTopY - 0.010, 0);
      animGroup.add(acorn);

      const ring = makeMesh(`barrier_acorn_collar_${tag}`, ringGeo, matBrass);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(px, capTopY + 0.045, 0);
      animGroup.add(ring);
    }
    acornGeo.dispose(); ringGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard 2.0m Modular Sockets & Analytical Physics Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.barrierH + L.ridgeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_main',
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