// Asset: gothic_banner_flag | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing gothic heraldic banner standard with sculpted stone plinth, wrought-iron scrollwork,
// skinned swaying velvet cloth, optional hanging lantern sconces, and day/night arcane finial.

export const meta = {
  id: 'gothic_banner_flag',
  name: 'Gothic Banner Flag',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'light_source', 'customizable_colorway'],
  sceneTags: ['gothic', 'banner', 'flag', 'dungeon', 'medieval', 'cathedral', 'heraldry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex finial mount for status VFX, crow perch, or arcane aura',
    front_entry: 'Front plinth base anchor for candles, offerings, or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_order',
      options: ['crimson_order', 'obsidian_cathedral', 'royal_amethyst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'pointed_gothic', 'tattered_war']
    },
    hasLanternSconces: {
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
      label: 'Crimson Order Standard',
      values: {
        colorway: 'crimson_order',
        accentColor: '',
        bannerHeight: 2.95,
        bannerStyle: 'swallowtail',
        hasLanternSconces: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Crypt Corridor Pennant',
      values: {
        colorway: 'obsidian_cathedral',
        accentColor: '',
        bannerHeight: 2.2,
        bannerStyle: 'pointed_gothic',
        hasLanternSconces: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Cathedral Banner',
      values: {
        colorway: 'royal_amethyst',
        accentColor: '',
        bannerHeight: 3.6,
        bannerStyle: 'swallowtail',
        hasLanternSconces: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Sanctum Standard',
      values: {
        colorway: 'obsidian_cathedral',
        accentColor: '#00E5FF',
        bannerHeight: 3.1,
        bannerStyle: 'pointed_gothic',
        hasLanternSconces: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tattered War Standard',
      values: {
        colorway: 'crimson_order',
        accentColor: '#FF9E2C',
        bannerHeight: 2.7,
        bannerStyle: 'tattered_war',
        hasLanternSconces: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'gothic_iron_brazier',
    'cathedral_stone_pillar',
    'wall_mounted_gothic_torch',
    'ornate_knight_armor_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeBonePivot, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    wrapRibbonOnSurface, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_order', 'obsidian_cathedral', 'royal_amethyst'], 'crimson_order');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.2, 3.6, 2.95);
  const bannerStyle = pick(options.bannerStyle, ['swallowtail', 'pointed_gothic', 'tattered_war'], 'swallowtail');
  const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerStyle, hasLanternSconces, nightMode, scale: scaleVal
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
    crimson_order: {
      cloth: '#9E2234',
      trimCloth: '#D4A24C',
      stone: '#5E6470',
      wood: '#543520',
      iron: '#343A44',
      brass: '#D4A24C',
      glass: '#F5D8A8',
      emissive: '#FF9E2C'
    },
    obsidian_cathedral: {
      cloth: '#2B303C',
      trimCloth: '#9AA6B8',
      stone: '#4D535E',
      wood: '#3E2D24',
      iron: '#2A303A',
      brass: '#B8C4D0',
      glass: '#A4D8F0',
      emissive: '#00E5FF'
    },
    royal_amethyst: {
      cloth: '#5B2B78',
      trimCloth: '#E0B85A',
      stone: '#666272',
      wood: '#4E3224',
      iron: '#363646',
      brass: '#DFB04E',
      glass: '#E8C4F5',
      emissive: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_order;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const plinthTier1H = 0.14 * S;
  const plinthTier2H = 0.24 * S;
  const plinthH = plinthTier1H + plinthTier2H;
  const rPlinthBase = 0.36 * S;
  const rPlinthTop = 0.23 * S;
  const rPoleBase = 0.044 * S;
  const rPoleTop = 0.032 * S;
  const finialH = 0.38 * S;
  const poleTopY = totalH - finialH;
  const crossbarY = poleTopY - 0.14 * S;
  const crossHalfW = (hasLanternSconces ? 0.68 : 0.56) * S;
  const rCrossbar = 0.025 * S;
  const clothW = (bannerStyle === 'tattered_war' ? 0.72 : 0.82) * S;
  const clothH = Math.max(1.05 * S, (crossbarY - plinthH) * 0.68);
  const clothTopY = crossbarY - 0.075 * S;
  const clothZ = 0.046 * S;
  const finialCoreY = poleTopY + finialH * 0.50;
  const finialTopY = poleTopY + finialH;
  const rLantern = 0.088 * S;
  const lanternH = 0.21 * S;
  const L = strictLayout({
    S, totalH, plinthTier1H, plinthTier2H, plinthH, rPlinthBase, rPlinthTop,
    rPoleBase, rPoleTop, finialH, poleTopY, crossbarY, crossHalfW, rCrossbar,
    clothW, clothH, clothTopY, clothZ, finialCoreY, finialTopY, rLantern, lanternH
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_banner_leather', 'secondary_trim', {
    color: '#4E301C',
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matTrimCloth = makeMat('mat_banner_trim_cloth', 'secondary_trim', {
    color: pal.trimCloth,
    roughness: 0.68,
    metalness: 0.12,
    microKind: 'cloth'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_banner_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_banner_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.trimCloth,
      accentColor: glowHex,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.10);
    ctx2d.lineTo(w * 0.88, h * 0.10);
    ctx2d.lineTo(w * 0.84, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.94, w * 0.50, h * 0.94);
    ctx2d.quadraticCurveTo(w * 0.16, h * 0.62, w * 0.16, h * 0.62);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.22);
    ctx2d.lineTo(w * 0.55, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.78);
    ctx2d.lineTo(w * 0.45, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillRect(w * 0.34, h * 0.44, w * 0.32, h * 0.06);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_order;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim_cloth) matByName.mat_banner_trim_cloth.color.set(p.trimCloth);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_glass) matByName.mat_banner_glass.color.set(p.glass);
    if (matByName.mat_banner_emissive) {
      matByName.mat_banner_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_banner_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_emissive, gHex, 1.55);
    }
  });

  // 1. Octagonal Gothic Stone Plinth & Buttresses
  const plinthTier1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBase, 0],
    [L.rPlinthBase * 0.98, L.plinthTier1H * 0.72],
    [L.rPlinthBase * 0.86, L.plinthTier1H],
    [0, L.plinthTier1H]
  ], 8)));
  const plinthTier1 = markNamedPart(makeMesh('banner_plinth_base', plinthTier1Geo, matStone));
  plinthTier1.rotation.y = Math.PI / 8;
  animGroup.add(plinthTier1);
  plinthTier1Geo.dispose();

  const plinthTier2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthTier1H - 0.015 * S],
    [L.rPlinthBase * 0.74, L.plinthTier1H - 0.015 * S],
    [L.rPlinthTop * 1.06, L.plinthH * 0.82],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthTier2 = markNamedPart(makeMesh('banner_plinth_pedestal', plinthTier2Geo, matStone));
  plinthTier2.rotation.y = Math.PI / 8;
  animGroup.add(plinthTier2);
  plinthTier2Geo.dispose();

  const buttressPts = [
    [-0.02 * S, 0],
    [0.14 * S, 0],
    [0.12 * S, 0.08 * S],
    [0.055 * S, L.plinthTier2H * 0.92],
    [-0.02 * S, L.plinthTier2H * 0.96]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.062 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI / 4) + i * (Math.PI / 2);
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStone);
    buttress.position.set(
      Math.sin(ang) * (L.rPlinthTop * 0.84),
      L.plinthTier1H - 0.01 * S,
      Math.cos(ang) * (L.rPlinthTop * 0.84)
    );
    buttress.rotation.y = ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const stonePlaqueGeo = makeRecessedPanel(0.18 * S, 0.16 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const stonePlaque = markNamedPart(makeMesh('plinth_front_plaque', stonePlaqueGeo, matStone));
  stonePlaque.position.set(0, L.plinthTier1H + L.plinthTier2H * 0.46, L.rPlinthTop * 0.96);
  animGroup.add(stonePlaque);
  stonePlaqueGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [0.13 * S, L.plinthH - 0.015 * S],
    [0.12 * S, L.plinthH + 0.055 * S],
    [0.082 * S, L.plinthH + 0.115 * S],
    [0.064 * S, L.plinthH + 0.16 * S],
    [0, L.plinthH + 0.16 * S]
  ], 12));
  const baseCollar = markNamedPart(makeMesh('pole_base_collar', baseCollarGeo, matIron));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rv = makeMesh(`base_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * 0.118 * S, L.plinthH + 0.03 * S, Math.sin(ang) * 0.118 * S);
    animGroup.add(rv);
  }

  // 2. Turned Timber Pole, Ferrules & Leather Grip Wrap
  const poleGeo = makeLatheProfile([
    [0, L.plinthH + 0.04 * S],
    [L.rPoleBase, L.plinthH + 0.04 * S],
    [L.rPoleBase * 0.95, L.plinthH + (L.poleTopY - L.plinthH) * 0.35],
    [L.rPoleTop * 1.06, L.plinthH + (L.poleTopY - L.plinthH) * 0.72],
    [L.rPoleTop, L.poleTopY + 0.04 * S],
    [0, L.poleTopY + 0.04 * S]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('banner_main_pole', poleGeo, matWood));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const gripY0 = L.plinthH + 0.34 * S;
  const gripY1 = L.plinthH + 0.66 * S;
  const gripGeo = wrapRibbonOnSurface(L.rPoleBase * 0.97, gripY0, gripY1, {
    turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
  });
  const gripMesh = markNamedPart(makeMesh('pole_leather_grip', gripGeo, matLeather));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleYs = [gripY0 - 0.015 * S, gripY1 + 0.015 * S, L.crossbarY - 0.25 * S];
  for (const [fIdx, fy] of ferruleYs.entries()) {
    const rF = L.rPoleBase * (1.08 - fIdx * 0.07);
    const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028 * S],
      [rF, -0.028 * S],
      [rF * 1.14, 0],
      [rF, 0.028 * S],
      [0, 0.028 * S]
    ], 12));
    const ferrule = makeMesh(`pole_ferrule_${fIdx + 1}`, fGeo, matIron);
    ferrule.position.set(0, fy, 0);
    animGroup.add(ferrule);
    fGeo.dispose();

    const ringBolt = makeMesh(`pole_ferrule_rivet_${fIdx + 1}`, rivetGeo, matBrass);
    ringBolt.position.set(0, fy, rF * 1.12);
    animGroup.add(ringBolt);
  }

  // Asymmetric decorative chain draped from lower ferrule to plinth collar
  const chainPts = [
    [-L.rPoleBase * 1.02, ferruleYs[0], 0.01 * S],
    [-0.14 * S, (ferruleYs[0] + L.plinthH) * 0.56, 0.06 * S],
    [-0.18 * S, L.plinthH + 0.14 * S, 0.08 * S],
    [-0.12 * S, L.plinthH + 0.04 * S, 0.04 * S]
  ];
  const drapeChainGeo = makeTaperedTube(chainPts, 0.012 * S, 18, 6, { profile: 'round', capEnds: true });
  const drapeChain = makeMesh('pole_asymmetric_chain', drapeChainGeo, matIron);
  animGroup.add(drapeChain);
  drapeChainGeo.dispose();

  // 3. Crossbar, Junction Collar, Gothic Scroll Brackets & Finials
  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.115 * S, 0.018 * S, 2, 2.5));
  const junctionMesh = markNamedPart(makeMesh('crossbar_junction', junctionGeo, matIron));
  junctionMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(junctionMesh);
  junctionGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const jr = makeMesh(`junction_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      jr.position.set(sx * 0.045 * S, L.crossbarY, sz * 0.056 * S);
      animGroup.add(jr);
    }
  }

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossHalfW],
    [L.rCrossbar * 0.86, -L.crossHalfW],
    [L.rCrossbar, -L.crossHalfW * 0.65],
    [L.rCrossbar * 1.05, 0],
    [L.rCrossbar, L.crossHalfW * 0.65],
    [L.rCrossbar * 0.86, L.crossHalfW],
    [0, L.crossHalfW]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matIron));
  crossbarMesh.rotation.z = -Math.PI / 2;
  crossbarMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S],
    [L.rCrossbar * 1.35, -0.02 * S],
    [L.rCrossbar * 1.65, 0.025 * S],
    [L.rCrossbar * 0.95, 0.055 * S],
    [L.rCrossbar * 1.25, 0.095 * S],
    [0, 0.165 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = makeMesh(`crossbar_finial_${tag}`, endCapGeo, matBrass);
    endCap.position.set(sx * (L.crossHalfW - 0.008 * S), L.crossbarY, 0);
    endCap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    animGroup.add(endCap);

    const scrollPts = [
      [sx * 0.02 * S, L.crossbarY - 0.25 * S, 0],
      [sx * 0.16 * S, L.crossbarY - 0.19 * S, 0],
      [sx * 0.26 * S, L.crossbarY - 0.09 * S, 0],
      [sx * 0.35 * S, L.crossbarY - 0.008 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.016 * S], 14, 8, {
      profile: 'd_trim', capEnds: true
    });
    const scrollMesh = makeMesh(`crossbar_scroll_${tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  endCapGeo.dispose();

  const suspRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  for (let i = 0; i < 5; i++) {
    const u = -0.44 + i * 0.22;
    const ring = makeMesh(`cloth_hang_ring_${i + 1}`, suspRingGeo, matBrass);
    ring.position.set(u * L.clothW, L.crossbarY - 0.036 * S, L.clothZ * 0.48);
    ring.rotation.y = Math.PI / 2;
    animGroup.add(ring);
  }
  suspRingGeo.dispose();

  // 4. Gothic Apex Finial & Rotating Arcane Core
  const finialFramePts = [
    [-0.032 * S, 0],
    [-0.115 * S, L.finialH * 0.34],
    [-0.072 * S, L.finialH * 0.68],
    [0, L.finialH],
    [0.072 * S, L.finialH * 0.68],
    [0.115 * S, L.finialH * 0.34],
    [0.032 * S, 0]
  ];
  const finialHolePts = [
    [-0.052 * S, L.finialH * 0.36],
    [0, L.finialH * 0.72],
    [0.052 * S, L.finialH * 0.36],
    [0, L.finialH * 0.24]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialFramePts, 0.032 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [finialHolePts]
  }));
  const finialMesh = markNamedPart(makeMesh('banner_apex_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.poleTopY - 0.015 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialCoreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('finial_core_crystal', coreGeo, matEmissive, false));
  coreCrystal.scale.set(0.82, 1.45, 0.82);
  corePivot.add(coreCrystal);
  coreGeo.dispose();

  // 5. Skinned Swaying Banner Cloth & Heraldic Shield
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.clothTopY, L.clothZ], {
    role: 'cloth_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-18, 28], y: [-15, 15], z: [-10, 10] }
  }));

  const bottomRatio = bannerStyle === 'pointed_gothic' ? 0.56 : (bannerStyle === 'tattered_war' ? 0.76 : 0.94);
  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.014 * S, {
    segX: 12,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: bottomRatio,
    curveZ: 0.08 * S,
    slopeZ: 0.025 * S,
    pleatAmp: 0.018 * S,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('banner_cloth_sheet', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag_',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  flagRig.mesh.receiveShadow = false;
  clothGeo.dispose();

  for (const bone of flagRig.bones) {
    registerJoint(bone, {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-20, 30], y: [-16, 16], z: [-12, 12] }
    });
  }

  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW + 0.024 * S, 0.056 * S, 0.032 * S, 0.010 * S, 1, 2.8));
  const topTrim = markNamedPart(makeMesh('banner_top_hem', topTrimGeo, matTrimCloth));
  topTrim.position.set(0, -0.015 * S, 0);
  flagRig.bones[0].add(topTrim);
  topTrimGeo.dispose();

  // Heraldic Escutcheon Shield mounted to upper cloth bone (visible front & back)
  const shieldPts = [
    [-0.19 * S, 0.19 * S],
    [0.19 * S, 0.19 * S],
    [0.175 * S, -0.04 * S],
    [0, -0.23 * S],
    [-0.175 * S, -0.04 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const shieldMesh = markNamedPart(makeMesh('banner_heraldic_shield', shieldGeo, matBrass));
  shieldMesh.position.set(0, -0.10 * S, 0.012 * S);
  flagRig.bones[1].add(shieldMesh);
  shieldGeo.dispose();

  mountSurfaceDecal('banner_crest_front', shieldMesh, matCrestDecal, [0.30 * S, 0.34 * S], {
    face: '+z',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: flagRig.bones[1]
  });
  mountSurfaceDecal('banner_crest_back', shieldMesh, matCrestDecal, [0.30 * S, 0.34 * S], {
    face: '-z',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: flagRig.bones[1]
  });

  // Structural Banner-Style Hem Extensions & Tassels
  const tasselGeo = makeLatheProfile([
    [0, -0.14 * S],
    [0.028 * S, -0.13 * S],
    [0.022 * S, -0.04 * S],
    [0.012 * S, 0],
    [0, 0]
  ], 10);

  if (bannerStyle === 'swallowtail') {
    const forkPts = [
      [-0.14 * S, 0.02 * S],
      [0.14 * S, 0.02 * S],
      [0.07 * S, -0.24 * S],
      [-0.07 * S, -0.24 * S]
    ];
    const forkGeo = makeBeveledExtrude(forkPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const fork = makeMesh(`banner_swallowtail_${tag}`, forkGeo, matCloth);
      fork.position.set(sx * L.clothW * 0.27, flagRig.tipLocalPos[1] + 0.01 * S, 0.015 * S);
      flagRig.tipBone.add(fork);

      const tassel = makeMesh(`banner_tassel_${tag}`, tasselGeo, matTrimCloth);
      tassel.position.set(sx * L.clothW * 0.27, flagRig.tipLocalPos[1] - 0.21 * S, 0.015 * S);
      flagRig.tipBone.add(tassel);
    }
    forkGeo.dispose();
  } else if (bannerStyle === 'pointed_gothic') {
    const tipPts = [
      [-L.clothW * 0.28, 0.02 * S],
      [L.clothW * 0.28, 0.02 * S],
      [0, -0.28 * S]
    ];
    const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const tipMesh = makeMesh('banner_pointed_tip', tipGeo, matTrimCloth);
    tipMesh.position.set(0, flagRig.tipLocalPos[1] + 0.01 * S, 0.015 * S);
    flagRig.tipBone.add(tipMesh);
    tipGeo.dispose();

    const centerTassel = makeMesh('banner_center_tassel', tasselGeo, matBrass);
    centerTassel.position.set(0, flagRig.tipLocalPos[1] - 0.25 * S, 0.015 * S);
    flagRig.tipBone.add(centerTassel);
  } else {
    // tattered_war: asymmetric ragged pennant strips + iron war spikes on collar
    const stripGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.014 * S, 0.004 * S, 1, 2.4, 0.65);
    for (const [sIdx, sxRatio, lenMul] of [[1, -0.32, 1.05], [2, -0.05, 0.78], [3, 0.26, 1.15]]) {
      const strip = makeMesh(`banner_tatter_strip_${sIdx}`, stripGeo, sIdx === 2 ? matTrimCloth : matCloth);
      strip.position.set(sxRatio * L.clothW, flagRig.tipLocalPos[1] - 0.09 * S * lenMul, 0.012 * S);
      strip.scale.set(1, lenMul, 1);
      strip.rotation.z = (rand() - 0.5) * 0.14;
      flagRig.tipBone.add(strip);
    }
    stripGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.022 * S, 0], [0, 0.11 * S]], 6));
    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI / 2) + Math.PI / 4;
      const spike = makeMesh(`war_collar_spike_${i + 1}`, spikeGeo, matIron);
      spike.position.set(Math.cos(ang) * 0.095 * S, L.plinthH + 0.08 * S, Math.sin(ang) * 0.095 * S);
      spike.rotation.z = -Math.cos(ang) * 0.85;
      spike.rotation.x = Math.sin(ang) * 0.85;
      animGroup.add(spike);
    }
    spikeGeo.dispose();
  }
  tasselGeo.dispose();

  // 6. Optional Twin Hanging Gothic Lantern Sconces
  if (hasLanternSconces) {
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 0.92, 0.05 * S],
      [L.rLantern * 0.34, 0.095 * S],
      [0, 0.11 * S]
    ], 6)));
    const panGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.045 * S],
      [L.rLantern * 0.45, -0.032 * S],
      [L.rLantern * 1.05, 0],
      [L.rLantern * 0.96, 0.024 * S],
      [0, 0.024 * S]
    ], 6)));
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 0.84, L.lanternH * 0.55],
      [L.rLantern * 0.78, L.lanternH],
      [0, L.lanternH]
    ], 6);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.crossHalfW - 0.09 * S);
      const topY = L.crossbarY - 0.24 * S;
      const botY = topY - L.lanternH;

      makeStrutBetween(`lantern_chain_${tag}`, [lx, L.crossbarY - 0.01 * S, 0], [lx, topY + 0.08 * S, 0], 0.010 * S, matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });

      const cap = markNamedPart(makeMesh(`lantern_cap_${tag}`, capGeo, matIron));
      cap.position.set(lx, topY, 0);
      animGroup.add(cap);

      const pan = makeMesh(`lantern_base_${tag}`, panGeo, matIron);
      pan.position.set(lx, botY, 0);
      animGroup.add(pan);

      const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      glass.position.set(lx, botY + 0.01 * S, 0);
      animGroup.add(glass);

      const flame = makeMesh(`lantern_flame_${tag}`, flameGeo, matEmissive, false);
      flame.position.set(lx, botY + L.lanternH * 0.48, 0);
      flame.scale.set(0.85, 1.45, 0.85);
      animGroup.add(flame);

      for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2 + Math.PI / 4;
        const bx = lx + Math.cos(ang) * L.rLantern * 0.92;
        const bz = Math.sin(ang) * L.rLantern * 0.92;
        makeStrutBetween(`lantern_bar_${tag}_${b + 1}`, [bx, botY + 0.01 * S, bz], [bx, topY + 0.01 * S, bz], 0.007 * S, matIron, {
          embed: 0.012 * S, radialSeg: 6, parent: animGroup
        });
      }
    }
    capGeo.dispose();
    panGeo.dispose();
    glassGeo.dispose();
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBase + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthTier1, plinthTier2], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_banner_stand',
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