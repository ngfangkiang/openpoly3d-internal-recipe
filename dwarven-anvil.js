// Asset: dwarven_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: static_diorama
// Stepped dwarven basalt-and-oak plinth, beveled hourglass anvil, tapered bick horn, glowing runes & forge tools.

export const meta = {
  id: 'dwarven_anvil',
  name: 'Dwarven Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['dwarven', 'anvil', 'blacksmith', 'forge', 'crafting', 'fantasy', 'rune', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of hardened steel anvil face for weapons, ingots, or crafting props',
    slot_1: 'Heel work surface near hardy hole for resting hammers or chisels',
    slot_2: 'Strike zone on anvil face for spark or forge impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'khazad_iron',
      options: ['khazad_iron', 'gilded_mithril', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    plinthStyle: {
      type: 'select',
      group: 'structure',
      default: 'stone_oak',
      options: ['stone_oak', 'runic_monolith', 'iron_crib']
    },
    hasForgeTools: {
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
      label: 'Khazad Forge Anvil',
      values: {
        colorway: 'khazad_iron',
        accentColor: '',
        anvilLength: 1.05,
        plinthStyle: 'stone_oak',
        hasForgeTools: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: {
        colorway: 'khazad_iron',
        accentColor: '',
        anvilLength: 0.85,
        plinthStyle: 'iron_crib',
        hasForgeTools: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Mithril Master Anvil',
      values: {
        colorway: 'gilded_mithril',
        accentColor: '',
        anvilLength: 1.30,
        plinthStyle: 'runic_monolith',
        hasForgeTools: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Obsidian Ember Forge',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '#FF6B1A',
        anvilLength: 1.10,
        plinthStyle: 'runic_monolith',
        hasForgeTools: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Runesmith Iron-Crib Anvil',
      values: {
        colorway: 'gilded_mithril',
        accentColor: '#00E5FF',
        anvilLength: 1.15,
        plinthStyle: 'iron_crib',
        hasForgeTools: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dwarven_forge_bellows',
    'blacksmith_quench_barrel',
    'runic_smithing_hammer',
    'stacked_mithril_ingots'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['khazad_iron', 'gilded_mithril', 'obsidian_forge'], 'khazad_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.85, 1.30, 1.05);
  const plinthStyle = pick(options.plinthStyle, ['stone_oak', 'runic_monolith', 'iron_crib'], 'stone_oak');
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, plinthStyle, hasForgeTools, nightMode, scale: scaleVal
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
    khazad_iron: {
      iron: '#3E4652',
      steel: '#A6B4C4',
      brass: '#D4A24C',
      stone: '#6B727D',
      wood: '#784E2C',
      leather: '#5A3A22',
      rune: '#FF9E2C'
    },
    gilded_mithril: {
      iron: '#586678',
      steel: '#CFDCE8',
      brass: '#E5B852',
      stone: '#848C98',
      wood: '#8C5B34',
      leather: '#6A4428',
      rune: '#00E5FF'
    },
    obsidian_forge: {
      iron: '#2A2E38',
      steel: '#7B8796',
      brass: '#C98A3E',
      stone: '#484D57',
      wood: '#543520',
      leather: '#422818',
      rune: '#FF5A1F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.khazad_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalAnvilL = anvilLength * S;
  const bodyLen = totalAnvilL * 0.64;
  const bodyHalfW = bodyLen * 0.5;
  const hornLen = totalAnvilL * 0.38;
  const bodyD = 0.30 * S;
  const anvilH = 0.40 * S;
  const facePlateH = 0.042 * S;

  const plinthH = 0.16 * S;
  const blockH = 0.24 * S;
  const plinthW = bodyLen * 1.18;
  const plinthD = bodyD * 1.62;
  const blockW = bodyLen * 0.96;
  const blockD = bodyD * 1.32;
  const anvilBaseY = plinthH + blockH;
  const faceTopY = anvilBaseY + anvilH + facePlateH;
  const hornStartX = bodyHalfW - 0.04 * S;
  const hornY = anvilBaseY + anvilH * 0.76;
  const rHornBase = 0.088 * S;
  const rHornTip = 0.015 * S;
  const rRivet = 0.012 * S;
  const rBolt = 0.020 * S;

  const L = strictLayout({
    S, totalAnvilL, bodyLen, bodyHalfW, hornLen, bodyD, anvilH, facePlateH,
    plinthH, blockH, plinthW, plinthD, blockW, blockD,
    anvilBaseY, faceTopY, hornStartX, hornY,
    rHornBase, rHornTip, rRivet, rBolt
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const matStone = makeMat('mat_anvil_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_anvil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_anvil_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_anvil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_anvil_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matDarkSocket = makeMat('mat_anvil_hole', 'secondary_trim', {
    color: '#1A1E24', roughness: 0.84, metalness: 0.15
  });
  const matRune = makeMat('mat_anvil_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.khazad_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_anvil_stone) matByName.mat_anvil_stone.color.set(p.stone);
    if (matByName.mat_anvil_wood) matByName.mat_anvil_wood.color.set(p.wood);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_anvil_leather) matByName.mat_anvil_leather.color.set(p.leather);
    if (matByName.mat_anvil_rune) {
      matByName.mat_anvil_rune.color.set(rColor);
      setDayEmissive(matByName.mat_anvil_rune, rColor, 0.24);
      setNightEmissive(matByName.mat_anvil_rune, rColor, 1.55);
    }
  });

  const plinthGroup = makeGroup('anvil_plinth_group');
  animGroup.add(plinthGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.022 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.94 }
  ));
  const plinthBase = markNamedPart(makeMesh('anvil_plinth_base', plinthGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  plinthGroup.add(plinthBase);
  plinthGeo.dispose();

  const blockMat = plinthStyle === 'runic_monolith' ? matStone : (plinthStyle === 'iron_crib' ? matIron : matWood);
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.blockW, L.blockH + 0.012 * S, L.blockD, 0.018 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.96 }
  ));
  const blockMesh = markNamedPart(makeMesh('anvil_support_block', blockGeo, blockMat));
  blockMesh.position.set(0, L.plinthH + L.blockH * 0.5 - 0.006 * S, 0);
  plinthGroup.add(blockMesh);
  blockGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.86, 0.068 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(
        sx * (L.plinthW * 0.5 - 0.026 * S),
        L.plinthH * 0.44,
        sz * (L.plinthD * 0.5 - 0.026 * S)
      );
      plinthGroup.add(clampMesh);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(
        sx * (L.plinthW * 0.5 - 0.022 * S),
        L.plinthH * 0.56,
        sz * (L.plinthD * 0.5 + 0.008 * S)
      );
      plinthGroup.add(rv);
    }
  }
  clampGeo.dispose();

  if (plinthStyle === 'stone_oak') {
    const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.024 * S, 0.032 * S, L.blockD + 0.024 * S, 0.008 * S, 1, 2.6));
    for (const [hIdx, hy] of [[1, L.plinthH + L.blockH * 0.28], [2, L.plinthH + L.blockH * 0.74]]) {
      const hoop = makeMesh(`block_iron_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.position.set(0, hy, 0);
      plinthGroup.add(hoop);

      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const br = makeMesh(`hoop_rivet_${hIdx}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
          br.position.set(sx * (L.blockW * 0.34), hy, sz * (L.blockD * 0.5 + 0.014 * S));
          plinthGroup.add(br);
        }
      }
    }
    hoopGeo.dispose();
  } else if (plinthStyle === 'runic_monolith') {
    const pillarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.038 * S, 0.048 * S, L.blockH + 0.03 * S, 6)));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = makeMesh(`monolith_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBrass);
        pil.position.set(sx * (L.blockW * 0.5 + 0.006 * S), L.plinthH + L.blockH * 0.5, sz * (L.blockD * 0.5 + 0.006 * S));
        plinthGroup.add(pil);

        const gem = makeMesh(`monolith_gem_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gemGeo, matRune, false);
        gem.position.set(sx * (L.blockW * 0.5 + 0.022 * S), L.plinthH + L.blockH * 0.52, sz * (L.blockD * 0.5 + 0.022 * S));
        plinthGroup.add(gem);
      }
    }
    const seamGeo = makeRoundedBox(L.blockW + 0.016 * S, 0.018 * S, L.blockD + 0.016 * S, 0.005 * S, 1, 2.4);
    const seam = makeMesh('monolith_rune_seam', seamGeo, matRune, false);
    seam.position.set(0, L.plinthH + L.blockH * 0.50, 0);
    plinthGroup.add(seam);
    pillarGeo.dispose(); gemGeo.dispose(); seamGeo.dispose();
  } else {
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.blockH + 0.02 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`crib_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matBrass);
        post.position.set(sx * (L.blockW * 0.5 + 0.006 * S), L.plinthH + L.blockH * 0.5, sz * (L.blockD * 0.5 + 0.006 * S));
        plinthGroup.add(post);
      }
      const pA = [sx * (L.blockW * 0.46), L.plinthH + 0.03 * S, L.blockD * 0.5 + 0.016 * S];
      const pB = [-sx * (L.blockW * 0.46), L.plinthH + L.blockH - 0.03 * S, L.blockD * 0.5 + 0.016 * S];
      makeStrutBetween(`crib_brace_f_${sx > 0 ? 'l' : 'r'}`, pA, pB, 0.016 * S, matSteel, { parent: plinthGroup, embed: 0.012 * S });
      const pAb = [sx * (L.blockW * 0.46), L.plinthH + 0.03 * S, -(L.blockD * 0.5 + 0.016 * S)];
      const pBb = [-sx * (L.blockW * 0.46), L.plinthH + L.blockH - 0.03 * S, -(L.blockD * 0.5 + 0.016 * S)];
      makeStrutBetween(`crib_brace_b_${sx > 0 ? 'l' : 'r'}`, pAb, pBb, 0.016 * S, matSteel, { parent: plinthGroup, embed: 0.012 * S });
    }
    flangeGeo.dispose();
  }

  const matCrestDecal = makeCanvasDecal('mat_dwarven_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.18);
    ctx2d.lineTo(w * 0.86, h * 0.18);
    ctx2d.lineTo(w * 0.78, h * 0.78);
    ctx2d.lineTo(w * 0.50, h * 0.92);
    ctx2d.lineTo(w * 0.22, h * 0.78);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.28);
    ctx2d.lineTo(w * 0.50, h * 0.78);
    ctx2d.moveTo(w * 0.34, h * 0.42);
    ctx2d.lineTo(w * 0.50, h * 0.28);
    ctx2d.lineTo(w * 0.66, h * 0.42);
    ctx2d.moveTo(w * 0.36, h * 0.60);
    ctx2d.lineTo(w * 0.64, h * 0.60);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.32, metalness: 0.30,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.85
  });

  mountSurfaceDecal('plinth_front_rune_crest', plinthBase, matCrestDecal, [0.14 * S, 0.11 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
  });
  mountSurfaceDecal('plinth_back_rune_crest', plinthBase, matCrestDecal, [0.14 * S, 0.11 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: plinthGroup
  });

  const anvilGroup = makeGroup('anvil_head_group');
  animGroup.add(anvilGroup);

  const footHalfW = L.bodyHalfW * 0.82;
  const waistHalfW = L.bodyHalfW * 0.44;
  const heelOutX = -L.bodyHalfW * 1.06;
  const shoulderOutX = L.bodyHalfW * 0.96;
  const profile2D = [
    [-footHalfW, 0],
    [footHalfW, 0],
    [footHalfW, 0.062 * S],
    [footHalfW * 0.82, 0.088 * S],
    [waistHalfW, 0.155 * S],
    [waistHalfW * 1.04, 0.250 * S],
    [shoulderOutX * 0.88, 0.300 * S],
    [shoulderOutX, 0.345 * S],
    [shoulderOutX, L.anvilH],
    [heelOutX, L.anvilH],
    [heelOutX, 0.315 * S],
    [-waistHalfW * 1.12, 0.255 * S],
    [-waistHalfW, 0.155 * S],
    [-footHalfW * 0.82, 0.088 * S],
    [-footHalfW, 0.062 * S]
  ];

  const anvilBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    profile2D, L.bodyD, 0.016 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, bevelDepth: 0.014 * S }
  ));
  const anvilBody = markNamedPart(makeMesh('anvil_body', anvilBodyGeo, matIron));
  anvilBody.position.set(0, L.anvilBaseY - 0.008 * S, 0);
  anvilGroup.add(anvilBody);
  anvilBodyGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.042 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anvil_foot_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(
        sx * (footHalfW * 0.80),
        L.anvilBaseY + 0.056 * S,
        sz * (L.bodyD * 0.5 - 0.028 * S)
      );
      anvilGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const faceW = (shoulderOutX - heelOutX) * 0.96;
  const faceCenterX = (shoulderOutX + heelOutX) * 0.5;
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    faceW, L.facePlateH + 0.010 * S, L.bodyD + 0.022 * S, 0.010 * S,
    { segments: 2, smoothness: 2.5 }
  ));
  const faceMesh = markNamedPart(makeMesh('anvil_face_plate', faceGeo, matSteel));
  faceMesh.position.set(faceCenterX, L.anvilBaseY + L.anvilH + L.facePlateH * 0.5 - 0.008 * S, 0);
  anvilGroup.add(faceMesh);
  faceGeo.dispose();

  const hardyRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.5));
  const hardyRim = makeMesh('anvil_hardy_rim', hardyRimGeo, matBrass);
  hardyRim.position.set(heelOutX + 0.11 * S, L.faceTopY - 0.002 * S, 0);
  anvilGroup.add(hardyRim);
  const hardyHoleGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.042 * S, 0.003 * S, 1, 2.4);
  const hardyHole = makeMesh('anvil_hardy_hole', hardyHoleGeo, matDarkSocket);
  hardyHole.position.set(heelOutX + 0.11 * S, L.faceTopY + 0.001 * S, 0);
  anvilGroup.add(hardyHole);
  hardyRimGeo.dispose(); hardyHoleGeo.dispose();

  const pritchelRimGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.012 * S, 12);
  const pritchelRim = makeMesh('anvil_pritchel_rim', pritchelRimGeo, matBrass);
  pritchelRim.position.set(heelOutX + 0.195 * S, L.faceTopY - 0.002 * S, 0.045 * S);
  anvilGroup.add(pritchelRim);
  const pritchelHoleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 10);
  const pritchelHole = makeMesh('anvil_pritchel_hole', pritchelHoleGeo, matDarkSocket);
  pritchelHole.position.set(heelOutX + 0.195 * S, L.faceTopY + 0.001 * S, 0.045 * S);
  anvilGroup.add(pritchelHole);
  pritchelRimGeo.dispose(); pritchelHoleGeo.dispose();

  const stepTableGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, L.bodyD * 0.78, 0.010 * S, 2, 2.4));
  const stepTable = markNamedPart(makeMesh('anvil_step_table', stepTableGeo, matSteel));
  stepTable.position.set(shoulderOutX + 0.022 * S, L.anvilBaseY + L.anvilH - 0.022 * S, 0);
  anvilGroup.add(stepTable);
  stepTableGeo.dispose();

  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHornBase, 0],
    [L.rHornBase * 0.92, L.hornLen * 0.18],
    [L.rHornBase * 0.68, L.hornLen * 0.48],
    [L.rHornBase * 0.36, L.hornLen * 0.78],
    [L.rHornTip, L.hornLen * 0.95],
    [0, L.hornLen]
  ], 18, [1.0, 1.0, 0.90]));
  const hornMesh = markNamedPart(makeMesh('anvil_bick_horn', hornGeo, matSteel));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(L.hornStartX, L.hornY, 0);
  anvilGroup.add(hornMesh);
  hornGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rHornBase * 1.12, L.rHornBase * 1.16, 0.044 * S, 8)));
  const hornCollar = markNamedPart(makeMesh('anvil_horn_collar', collarGeo, matBrass));
  hornCollar.rotation.z = -Math.PI * 0.5;
  hornCollar.position.set(shoulderOutX + 0.016 * S, L.hornY, 0);
  anvilGroup.add(hornCollar);
  collarGeo.dispose();

  const chevron2D = [
    [-0.105 * S, 0.055 * S],
    [0.105 * S, 0.055 * S],
    [0.088 * S, -0.042 * S],
    [0, -0.082 * S],
    [-0.088 * S, -0.042 * S]
  ];
  const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    chevron2D, 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const runeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4));

  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const zSurf = sz * (L.bodyD * 0.5 + 0.012 * S);
    const crestPlate = markNamedPart(makeMesh(`anvil_waist_crest_${sideTag}`, crestPlateGeo, matBrass));
    crestPlate.position.set(0, L.anvilBaseY + L.anvilH * 0.52, zSurf);
    anvilGroup.add(crestPlate);

    const runeV = makeMesh(`anvil_rune_v_${sideTag}`, runeBarGeo, matRune, false);
    runeV.position.set(0, L.anvilBaseY + L.anvilH * 0.52, zSurf + sz * 0.012 * S);
    anvilGroup.add(runeV);

    const runeH = makeMesh(`anvil_rune_h_${sideTag}`, runeCrossGeo, matRune, false);
    runeH.position.set(0, L.anvilBaseY + L.anvilH * 0.54, zSurf + sz * 0.012 * S);
    anvilGroup.add(runeH);
  }
  crestPlateGeo.dispose(); runeBarGeo.dispose(); runeCrossGeo.dispose();

  if (hasForgeTools) {
    const hammerGroup = markNamedPart(makeGroup('anvil_smith_hammer'));
    hammerGroup.position.set(faceCenterX + 0.04 * S, L.faceTopY + 0.036 * S, 0.012 * S);
    hammerGroup.rotation.set(0, 0.42 + (rand() - 0.5) * 0.06, 0);
    animGroup.add(hammerGroup);

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.076 * S, 0.076 * S, 0.012 * S, 2, 2.4));
    const hHead = makeMesh('hammer_head', hHeadGeo, matIron);
    hHead.position.set(0.09 * S, 0, 0);
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    const hCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.066 * S, 0.066 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`hammer_cap_${sx > 0 ? 'l' : 'r'}`, hCapGeo, matBrass);
      cap.position.set(0.09 * S + sx * 0.068 * S, 0, 0);
      hammerGroup.add(cap);
    }
    hCapGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.015 * S, 0.14 * S],
      [0.020 * S, 0.30 * S],
      [0.018 * S, 0.36 * S],
      [0, 0.36 * S]
    ], 12);
    const handle = makeMesh('hammer_handle', handleGeo, matWood);
    handle.rotation.z = Math.PI * 0.5;
    handle.position.set(0.12 * S, -0.012 * S, 0);
    hammerGroup.add(handle);
    handleGeo.dispose();

    const gripGeo = new THREE.CylinderGeometry(0.022 * S, 0.021 * S, 0.12 * S, 10);
    const grip = makeMesh('hammer_leather_grip', gripGeo, matLeather);
    grip.rotation.z = Math.PI * 0.5;
    grip.position.set(-0.15 * S, -0.012 * S, 0);
    hammerGroup.add(grip);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.024 * S, 0.020 * S, 0.026 * S, 8)));
    const pommel = makeMesh('hammer_pommel', pommelGeo, matBrass);
    pommel.rotation.z = Math.PI * 0.5;
    pommel.position.set(-0.24 * S, -0.012 * S, 0);
    hammerGroup.add(pommel);
    pommelGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.16 * S, 0.036 * S, 0.064 * S, 0.008 * S,
      { segments: 2, smoothness: 2.4, taper: 0.78 }
    ));
    const hotIngot = markNamedPart(makeMesh('anvil_hot_ingot', ingotGeo, matRune, false));
    hotIngot.position.set(faceCenterX - 0.11 * S, L.faceTopY + 0.016 * S, -0.048 * S);
    hotIngot.rotation.y = -0.28;
    animGroup.add(hotIngot);
    ingotGeo.dispose();

    const rackX = -(L.blockW * 0.5 + 0.024 * S);
    const rackY = L.plinthH + L.blockH * 0.68;
    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, L.blockD * 0.62, 0.006 * S, 1, 2.5));
    const rackBar = markNamedPart(makeMesh('anvil_tool_rack', rackBarGeo, matIron));
    rackBar.position.set(rackX, rackY, 0);
    plinthGroup.add(rackBar);
    rackBarGeo.dispose();

    const tongArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.22 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    for (const [ti, tz, rx] of [[1, -0.04 * S, 0.08], [2, 0.04 * S, -0.08]]) {
      const arm = makeMesh(`anvil_tongs_arm_${ti}`, tongArmGeo, matSteel);
      arm.position.set(rackX - 0.018 * S, rackY - 0.085 * S, tz);
      arm.rotation.x = rx;
      plinthGroup.add(arm);
    }
    const tongPin = makeMesh('anvil_tongs_rivet', rivetGeo, matBrass);
    tongPin.position.set(rackX - 0.028 * S, rackY - 0.02 * S, 0);
    plinthGroup.add(tongPin);
    tongArmGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [faceCenterX, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee', 'tool']
  });
  addSocket('slot_1', animGroup, [heelOutX + 0.14 * S, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [faceCenterX + 0.06 * S, L.faceTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_anvil_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(anvilGroup, {
    name: 'col_anvil_body',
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