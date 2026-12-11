// Asset: museum_stone_bust | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Classical carved stone bust on a wainscoted museum pedestal with optional brass vitrine & laurel crown.

export const meta = {
  id: 'museum_stone_bust',
  name: 'Museum Stone Bust',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['museum_exhibit', 'surface_placement', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['museum', 'gallery', 'bust', 'sculpture', 'stone', 'pedestal', 'classical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the gallery pedestal or vitrine crown for accent props or status markers',
    front_entry: 'Visitor viewing floor anchor directly in front of the exhibit plaque'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_mahogany',
      options: ['carrara_mahogany', 'obsidian_gilded', 'sandstone_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasVitrineDome: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLaurelCrown: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara Gallery Hero',
      values: {
        colorway: 'carrara_mahogany',
        accentColor: '',
        plinthHeight: 0.94,
        hasVitrineDome: true,
        hasLaurelCrown: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Open Sandstone',
      values: {
        colorway: 'sandstone_oak',
        accentColor: '',
        plinthHeight: 0.72,
        hasVitrineDome: false,
        hasLaurelCrown: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Obsidian Showcase',
      values: {
        colorway: 'obsidian_gilded',
        accentColor: '',
        plinthHeight: 1.18,
        hasVitrineDome: true,
        hasLaurelCrown: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'After-Hours Spotlight',
      values: {
        colorway: 'obsidian_gilded',
        accentColor: '#FF9E2C',
        plinthHeight: 1.00,
        hasVitrineDome: true,
        hasLaurelCrown: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Crowned Pedestal',
      values: {
        colorway: 'carrara_mahogany',
        accentColor: '#00E5FF',
        plinthHeight: 1.08,
        hasVitrineDome: false,
        hasLaurelCrown: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine_case',
    'museum_gallery_bench',
    'museum_framed_oil_painting'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeVinylHead, evalVinylHeadPoint,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_mahogany', 'obsidian_gilded', 'sandstone_oak'], 'carrara_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.72, 1.18, 0.94);
  const hasVitrineDome = options.hasVitrineDome !== undefined ? Boolean(options.hasVitrineDome) : true;
  const hasLaurelCrown = options.hasLaurelCrown !== undefined ? Boolean(options.hasLaurelCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasVitrineDome, hasLaurelCrown, nightMode, scale: S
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
    carrara_mahogany: {
      stone: '#DFDDD5',
      stoneAccent: '#C9C4B8',
      wood: '#6B3A26',
      velvet: '#8E2430',
      brass: '#D4A24C',
      darkMetal: '#333942',
      glow: '#FF9E2C'
    },
    obsidian_gilded: {
      stone: '#4A505B',
      stoneAccent: '#393E47',
      wood: '#2A2F38',
      velvet: '#223B5C',
      brass: '#E2B44F',
      darkMetal: '#23272F',
      glow: '#FF9E2C'
    },
    sandstone_oak: {
      stone: '#D6B98E',
      stoneAccent: '#BC9C70',
      wood: '#8C6239',
      velvet: '#2E5E44',
      brass: '#C99642',
      darkMetal: '#3D3730',
      glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.08 * S;
  const baseTrimH = 0.028 * S;
  const capTrimH = 0.028 * S;
  const capSlabH = 0.056 * S;
  const plinthH = plinthHeight * S;
  const coreH = Math.max(0.32 * S, plinthH - footH - baseTrimH - capTrimH - capSlabH);
  const plinthW = 0.44 * S;
  const plinthD = 0.44 * S;
  const capW = plinthW + 0.08 * S;
  const capD = plinthD + 0.08 * S;
  const riserH = 0.036 * S;
  const riserW = 0.34 * S;
  const riserD = 0.34 * S;
  const bustBaseY = footH + baseTrimH + coreH + capTrimH + capSlabH + riserH;
  const socleH = 0.115 * S;
  const chestH = 0.21 * S;
  const chestW = 0.34 * S;
  const chestD = 0.19 * S;
  const neckH = 0.085 * S;
  const headH = 0.26 * S;
  const vitrineH = 0.68 * S;
  const vitrineW = capW - 0.04 * S;
  const vitrineD = capD - 0.04 * S;

  const L = strictLayout({
    S,
    footH,
    baseTrimH,
    capTrimH,
    capSlabH,
    plinthH,
    coreH,
    plinthW,
    plinthD,
    capW,
    capD,
    riserH,
    riserW,
    riserD,
    bustBaseY,
    socleH,
    chestH,
    chestW,
    chestD,
    neckH,
    headH,
    vitrineH,
    vitrineW,
    vitrineD,
    hasVitrineDome,
    hasLaurelCrown
  });

  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matStone = makeMat('mat_bust_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneShade = makeMat('mat_bust_stone_shade', 'stone_mineral', {
    color: pal.stoneAccent,
    roughness: 0.89,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_gallery_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_gallery_iron', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matSpotGlow = makeMat('mat_bust_spot_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_bust_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#9E7836';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('SENATE BUST · IV C.', w * 0.5, h * 0.38, w - 72);
    ctx2d.fillStyle = '#D8BE84';
    ctx2d.font = '22px Georgia, serif';
    ctx2d.fillText('CARRARA MARBLE · GALLERY II', w * 0.5, h * 0.68, w - 72);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.40 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bust_stone) matByName.mat_bust_stone.color.set(p.stone);
    if (matByName.mat_bust_stone_shade) matByName.mat_bust_stone_shade.color.set(p.stoneAccent);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_gallery_brass) matByName.mat_gallery_brass.color.set(p.brass);
    if (matByName.mat_gallery_iron) matByName.mat_gallery_iron.color.set(p.darkMetal);
    if (matByName.mat_bust_spot_glow) {
      matByName.mat_bust_spot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bust_spot_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bust_spot_glow, gHex, 1.45);
    }
  });

  // ---- 1. Gallery Pedestal (Primary + Secondary) ----
  const plinthGroup = makeGroup('plinth_assembly');
  animGroup.add(plinthGroup);

  const footBase = markNamedPart(makeMesh(
    'plinth_foot_base',
    makeRoundedBox(L.capW + 0.04 * S, L.footH, L.capD + 0.04 * S, 0.014 * S, 2, sm),
    matWood
  ));
  footBase.position.set(0, L.footH * 0.5, 0);
  plinthGroup.add(footBase);

  const footTrim = makeMesh(
    'plinth_foot_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.056 * S, L.baseTrimH, L.plinthD + 0.056 * S, 0.008 * S, 2, sm)),
    matBrass
  );
  footTrim.position.set(0, L.footH + L.baseTrimH * 0.5, 0);
  plinthGroup.add(footTrim);

  const coreY = L.footH + L.baseTrimH + L.coreH * 0.5;
  const plinthCore = markNamedPart(makeMesh(
    'plinth_column_core',
    makeRoundedBox(L.plinthW, L.coreH, L.plinthD, 0.014 * S, 2, sm),
    matWood
  ));
  plinthCore.position.set(0, coreY, 0);
  plinthGroup.add(plinthCore);

  const panelW = L.plinthW - 0.08 * S;
  const panelH = L.coreH - 0.09 * S;
  const panelD = 0.026 * S;
  const wainscotFaces = [
    ['front', '+z', [0, coreY, L.plinthD * 0.5 + panelD * 0.5 - 0.004 * S]],
    ['back', '-z', [0, coreY, -L.plinthD * 0.5 - panelD * 0.5 + 0.004 * S]],
    ['l', '+x', [L.plinthW * 0.5 + panelD * 0.5 - 0.004 * S, coreY, 0]],
    ['r', '-x', [-L.plinthW * 0.5 - panelD * 0.5 + 0.004 * S, coreY, 0]]
  ];
  let frontWainscot = null;
  let backWainscot = null;
  for (const [tag, face, pos] of wainscotFaces) {
    const isX = face === '+x' || face === '-x';
    const wGeo = isX
      ? makeRecessedPanel(panelD, panelH, panelW, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: face })
      : makeRecessedPanel(panelW, panelH, panelD, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: face });
    const wMesh = makeMesh(`plinth_wainscot_${tag}`, wGeo, matWood);
    wMesh.position.set(pos[0], pos[1], pos[2]);
    plinthGroup.add(wMesh);
    wGeo.dispose();
    if (tag === 'front') frontWainscot = wMesh;
    if (tag === 'back') backWainscot = wMesh;
  }

  const capTrimY = L.footH + L.baseTrimH + L.coreH + L.capTrimH * 0.5;
  const capTrim = makeMesh(
    'plinth_cap_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.048 * S, L.capTrimH, L.plinthD + 0.048 * S, 0.008 * S, 2, sm)),
    matBrass
  );
  capTrim.position.set(0, capTrimY, 0);
  plinthGroup.add(capTrim);

  const capSlabY = L.footH + L.baseTrimH + L.coreH + L.capTrimH + L.capSlabH * 0.5;
  const capSlab = markNamedPart(makeMesh(
    'plinth_cap_slab',
    makeRoundedBox(L.capW, L.capSlabH, L.capD, 0.014 * S, 2, sm),
    matWood
  ));
  capSlab.position.set(0, capSlabY, 0);
  plinthGroup.add(capSlab);

  const velvetRiser = markNamedPart(makeMesh(
    'plinth_velvet_riser',
    makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.012 * S, 2, 2.25),
    matVelvet
  ));
  velvetRiser.position.set(0, L.bustBaseY - L.riserH * 0.5, 0);
  plinthGroup.add(velvetRiser);

  const plaqueW = 0.24 * S;
  const plaqueH = 0.115 * S;
  const plaqueFrame = markNamedPart(makeMesh(
    'plinth_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 2, sm)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, L.coreH * 0.12, 0], plinthGroup);
  mountSurfaceDecal('bust_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const rearTag = makeMesh(
    'plinth_rear_catalog_tag',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 0.014 * S, 0.004 * S, 1, sm)),
    matDarkMetal
  );
  mountOnBounds(rearTag, backWainscot, '-z', 0.002 * S, [0, -L.coreH * 0.16, 0], plinthGroup);

  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rFront = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rFront.position.set(sx * (plaqueW * 0.44), plaqueFrame.position.y, plaqueFrame.position.z + 0.009 * S);
    plinthGroup.add(rFront);
    const rRear = makeMesh(`rear_tag_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rRear.position.set(sx * 0.056 * S, rearTag.position.y, rearTag.position.z - 0.008 * S);
    plinthGroup.add(rRear);
  }
  rivetGeo.dispose();

  // ---- 2. Classical Carved Stone Bust ----
  const bustGroup = makeGroup('bust_sculpture_group');
  bustGroup.position.set(0, L.bustBaseY - 0.008 * S, 0);
  animGroup.add(bustGroup);

  const rSocle = 0.095 * S;
  const socleGeo = makeLatheProfile([
    [0, 0],
    [rSocle, 0],
    [rSocle, 0.022 * S],
    [rSocle * 0.82, 0.036 * S],
    [rSocle * 0.56, 0.058 * S],
    [rSocle * 0.48, 0.082 * S],
    [rSocle * 0.72, L.socleH],
    [0, L.socleH]
  ], 18);
  const socleMesh = markNamedPart(makeMesh('bust_socle_base', socleGeo, matStoneShade));
  bustGroup.add(socleMesh);
  socleGeo.dispose();

  const socleRingGeo = makeLatheProfile([
    [0, 0],
    [rSocle * 0.86, 0],
    [rSocle * 0.90, 0.012 * S],
    [rSocle * 0.86, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const socleRing = makeMesh('bust_socle_brass_ring', socleRingGeo, matBrass);
  socleRing.position.set(0, 0.020 * S, 0);
  bustGroup.add(socleRing);
  socleRingGeo.dispose();

  const chestY = L.socleH + L.chestH * 0.45;
  const chestGeo = makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.068 * S, 3, 2.2, 1.24);
  const chestMesh = markNamedPart(makeMesh('bust_chest_drape', chestGeo, matStone));
  chestMesh.position.set(0, chestY, 0);
  bustGroup.add(chestMesh);
  chestGeo.dispose();

  const togaPts = [
    [-L.chestW * 0.36, chestY - L.chestH * 0.34, L.chestD * 0.36],
    [-L.chestW * 0.14, chestY - L.chestH * 0.06, L.chestD * 0.49],
    [L.chestW * 0.12, chestY + L.chestH * 0.24, L.chestD * 0.46],
    [L.chestW * 0.32, chestY + L.chestH * 0.44, L.chestD * 0.14],
    [L.chestW * 0.26, chestY + L.chestH * 0.38, -L.chestD * 0.34],
    [-L.chestW * 0.06, chestY + L.chestH * 0.04, -L.chestD * 0.46],
    [-L.chestW * 0.32, chestY - L.chestH * 0.28, -L.chestD * 0.32]
  ];
  const togaGeo = makeTaperedTube(togaPts, [0.024 * S, 0.036 * S, 0.040 * S, 0.036 * S, 0.034 * S, 0.032 * S, 0.024 * S], 20, 10, {
    profile: 'strap',
    aspect: 1.65,
    normalHint: [0, 0, 1]
  });
  const togaMesh = markNamedPart(makeMesh('bust_toga_sash', togaGeo, matStoneShade));
  bustGroup.add(togaMesh);
  togaGeo.dispose();

  const fibulaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.026 * S, 0.0],
      [-0.013 * S, 0.023 * S],
      [0.013 * S, 0.023 * S],
      [0.026 * S, 0.0],
      [0.013 * S, -0.023 * S],
      [-0.013 * S, -0.023 * S]
    ],
    0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const fibula = makeMesh('bust_toga_fibula', fibulaGeo, matBrass);
  fibula.position.set(L.chestW * 0.30, chestY + L.chestH * 0.46, L.chestD * 0.16);
  fibula.rotation.set(0.28, 0.2, -0.32);
  bustGroup.add(fibula);
  fibulaGeo.dispose();

  const rNeck = 0.056 * S;
  const neckBaseY = chestY + L.chestH * 0.38;
  const neckGeo = makeLatheProfile([
    [0, 0],
    [rNeck * 1.18, 0],
    [rNeck * 1.02, L.neckH * 0.35],
    [rNeck * 0.94, L.neckH * 0.75],
    [rNeck * 1.05, L.neckH],
    [0, L.neckH]
  ], 16);
  const neckMesh = markNamedPart(makeMesh('bust_neck', neckGeo, matStone));
  neckMesh.position.set(0, neckBaseY, 0.004 * S);
  bustGroup.add(neckMesh);
  neckGeo.dispose();

  const headCenterY = neckBaseY + L.neckH + L.headH * 0.36;
  const headGroup = makeGroup('bust_head_group');
  headGroup.position.set(0, headCenterY, 0.008 * S);
  headGroup.rotation.set(-0.03, 0.08, 0.02);
  bustGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 22);
  const headMesh = markNamedPart(makeMesh('bust_head_cranium', headGeo, matStone));
  headGroup.add(headMesh);
  headGeo.dispose();

  const browPos = evalVinylHeadPoint(L.headH, 0, 14, 0.005 * S);
  const browMesh = makeMesh(
    'bust_brow_ridge',
    makeRoundedBox(L.headH * 0.46, L.headH * 0.085, L.headH * 0.095, 0.008 * S, 2, 2.3),
    matStone
  );
  browMesh.position.set(browPos[0], browPos[1], browPos[2] - 0.006 * S);
  headGroup.add(browMesh);

  const nosePos = evalVinylHeadPoint(L.headH, 0, 0, 0.006 * S);
  const noseGeo = makeRoundedBox(L.headH * 0.095, L.headH * 0.21, L.headH * 0.13, 0.008 * S, 2, 2.3, 0.72);
  const noseMesh = makeMesh('bust_nose_bridge', noseGeo, matStone);
  noseMesh.position.set(nosePos[0], nosePos[1] - 0.006 * S, nosePos[2] - 0.004 * S);
  noseMesh.rotation.x = -0.18;
  headGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyePos = evalVinylHeadPoint(L.headH, sgn * 22, 4, -0.002 * S);
    const eyeSocket = makeMesh(
      `bust_carved_eye_${tag}`,
      makeSmoothBlob(L.headH * 0.068, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.65, seed: sgn > 0 ? 11 : 12 }),
      matStoneShade
    );
    eyeSocket.position.set(eyePos[0], eyePos[1], eyePos[2]);
    headGroup.add(eyeSocket);

    const earPos = evalVinylHeadPoint(L.headH, sgn * 88, -2, 0.004 * S);
    const earMesh = makeMesh(
      `bust_ear_${tag}`,
      makeSmoothBlob(L.headH * 0.095, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.45, scaleY: 1.25, scaleZ: 0.85, seed: sgn > 0 ? 21 : 22 }),
      matStone
    );
    earMesh.position.set(earPos[0], earPos[1], earPos[2]);
    headGroup.add(earMesh);
  }

  const lipPos = evalVinylHeadPoint(L.headH, 0, -22, 0.004 * S);
  const lipMesh = makeMesh(
    'bust_carved_lips',
    makeRoundedBox(L.headH * 0.20, L.headH * 0.062, L.headH * 0.075, 0.007 * S, 2, 2.2),
    matStoneShade
  );
  lipMesh.position.set(lipPos[0], lipPos[1], lipPos[2] - 0.005 * S);
  headGroup.add(lipMesh);

  // Classical Greco-Roman carved wavy hair curls (crown + back + side temples)
  const hairCrown = makeMesh(
    'bust_hair_crown',
    makeSmoothBlob(L.headH * 0.49, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.04, scaleY: 0.76, scaleZ: 1.06, seed: 31 }),
    matStoneShade
  );
  hairCrown.position.set(0, L.headH * 0.14, -L.headH * 0.08);
  headGroup.add(hairCrown);

  const curlCoords = [
    [-34, 48, 0.11], [0, 54, 0.115], [34, 48, 0.11],
    [-68, 28, 0.105], [68, 28, 0.105],
    [-112, 16, 0.115], [112, 16, 0.115],
    [-148, 4, 0.12], [148, 4, 0.12], [180, -4, 0.125]
  ];
  for (const [ci, cfg] of curlCoords.entries()) {
    const [az, el, rScale] = cfg;
    const cPos = evalVinylHeadPoint(L.headH, az, el, 0.008 * S);
    const curlMesh = makeMesh(
      `bust_hair_curl_${ci + 1}`,
      makeSmoothBlob(L.headH * rScale, {
        wSeg: 9, hSeg: 7, amp: 0.12, freq: 2.8,
        scaleX: 1.12, scaleY: 0.88, scaleZ: 1.05, seed: 40 + ci
      }),
      matStoneShade
    );
    curlMesh.position.set(cPos[0], cPos[1], cPos[2]);
    curlMesh.rotation.set((rand() - 0.5) * 0.2, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.2);
    headGroup.add(curlMesh);
  }

  // ---- 3. Optional Gilded Laurel Crown ----
  if (L.hasLaurelCrown) {
    const crownBandPts = [];
    const bandSteps = 14;
    for (let i = 0; i <= bandSteps; i++) {
      const u = i / bandSteps;
      const az = -155 + u * 310;
      const el = 32 - Math.cos((az * Math.PI) / 180) * 6;
      crownBandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.022 * S));
    }
    const bandGeo = makeTaperedTube(crownBandPts, 0.008 * S, 18, 7, { profile: 'round' });
    const bandMesh = markNamedPart(makeMesh('bust_laurel_band', bandGeo, matBrass));
    headGroup.add(bandMesh);
    bandGeo.dispose();

    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.015 * S, 0.018 * S], [0, 0.044 * S], [-0.015 * S, 0.018 * S]],
      0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      for (const [li, azAbs] of [34, 62, 92, 124].entries()) {
        const lPos = evalVinylHeadPoint(L.headH, sgn * azAbs, 30, 0.026 * S);
        const leaf = makeMesh(`bust_laurel_leaf_${tag}_${li + 1}`, leafGeo, matBrass);
        leaf.position.set(lPos[0], lPos[1], lPos[2]);
        leaf.rotation.set(0.18, sgn * (azAbs * Math.PI) / 180, sgn * -0.45);
        headGroup.add(leaf);
      }
    }
    leafGeo.dispose();

    const knotPos = evalVinylHeadPoint(L.headH, 180, 22, 0.028 * S);
    const knotMesh = makeMesh(
      'bust_laurel_rear_knot',
      makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, sm),
      matBrass
    );
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    headGroup.add(knotMesh);
  }

  // ---- 4. Optional Museum Glass Vitrine & Gallery Spotlight ----
  let topSocketY = L.bustBaseY + L.socleH + L.chestH + L.neckH + L.headH;
  if (L.hasVitrineDome) {
    const vitBaseY = L.bustBaseY - L.riserH;
    const vitTopY = vitBaseY + L.vitrineH;
    topSocketY = vitTopY + 0.032 * S;

    const rPost = 0.013 * S;
    const postGeo = makeLatheProfile([
      [0, 0],
      [rPost * 1.35, 0],
      [rPost * 1.15, 0.024 * S],
      [rPost, 0.036 * S],
      [rPost, L.vitrineH - 0.024 * S],
      [rPost * 1.30, L.vitrineH],
      [0, L.vitrineH]
    ], 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(sx * (L.vitrineW * 0.5 - 0.012 * S), vitBaseY - 0.006 * S, sz * (L.vitrineD * 0.5 - 0.012 * S));
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    const topFrame = markNamedPart(makeMesh(
      'vitrine_top_frame',
      bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.014 * S, 0.032 * S, L.vitrineD + 0.014 * S, 0.008 * S, 2, sm)),
      matBrass
    ));
    topFrame.position.set(0, vitTopY + 0.010 * S, 0);
    animGroup.add(topFrame);

    const glassHood = markNamedPart(makeMesh(
      'vitrine_glass_hood',
      makeRoundedBox(L.vitrineW - 0.028 * S, L.vitrineH - 0.014 * S, L.vitrineD - 0.028 * S, 0.012 * S, 2, sm),
      matGlass,
      false
    ));
    glassHood.position.set(0, vitBaseY + (L.vitrineH - 0.014 * S) * 0.5, 0);
    animGroup.add(glassHood);

    const rLamp = 0.046 * S;
    const lampGeo = makeLatheProfile([
      [0, 0],
      [rLamp * 0.85, 0],
      [rLamp, 0.018 * S],
      [rLamp * 0.72, 0.034 * S],
      [0, 0.034 * S]
    ], 14);
    const lampHousing = markNamedPart(makeMesh('vitrine_spot_housing', lampGeo, matDarkMetal));
    lampHousing.position.set(0, vitTopY - 0.036 * S, 0.03 * S);
    animGroup.add(lampHousing);
    lampGeo.dispose();

    const lampLens = makeMesh('vitrine_spot_lens', new THREE.SphereGeometry(0.030 * S, 10, 8), matSpotGlow, false);
    lampLens.scale.set(1.0, 0.42, 1.0);
    lampLens.position.set(0, vitTopY - 0.038 * S, 0.03 * S);
    animGroup.add(lampLens);
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.capD * 0.5 + 0.25 * S], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bustGroup, {
    name: 'col_bust_sculpture',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}