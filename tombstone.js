// Asset: tombstone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted gothic graveyard tombstone diorama with carved epitaph, crest variants, wrought-iron lantern, and candles.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'tombstone',
  name: 'Gothic Graveyard Tombstone',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'landmark_marker', 'night_glow', 'customizable_colorway'],
  sceneTags: ['graveyard', 'tombstone', 'gothic', 'victorian', 'stone', 'monument', 'cemetery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering spot on the grave mound for flowers, candles, or small relics',
    top_stack: 'Top crest of the headstone for perched ravens, wisps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_limestone', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    steleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    crestStyle: {
      type: 'select',
      group: 'structure',
      default: 'gothic_arch',
      options: ['gothic_arch', 'celtic_cross', 'obelisk_spire']
    },
    hasLanternAndCandles: {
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
      label: 'Weathered Gothic Headstone',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        steleHeight: 1.05,
        crestStyle: 'gothic_arch',
        hasLanternAndCandles: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Humble Grave Marker',
      values: {
        colorway: 'mossy_limestone',
        accentColor: '',
        steleHeight: 0.75,
        crestStyle: 'gothic_arch',
        hasLanternAndCandles: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Celtic Monument',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        steleHeight: 1.40,
        crestStyle: 'celtic_cross',
        hasLanternAndCandles: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Haunted Crypt Obelisk',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        steleHeight: 1.25,
        crestStyle: 'obelisk_spire',
        hasLanternAndCandles: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Bare Mossy Cross Stone',
      values: {
        colorway: 'mossy_limestone',
        accentColor: '#FF9E2C',
        steleHeight: 1.15,
        crestStyle: 'celtic_cross',
        hasLanternAndCandles: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'gothic_iron_fence',
    'stone_gargoyle_statue',
    'graveyard_lantern_post',
    'withered_graveyard_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    makeFoliageAlphaTexture, makeGroundFoliageClump,
    inferWorldTerrainRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_limestone', 'obsidian_crypt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const steleHeight = clamp(options.steleHeight, 0.75, 1.45, 1.05);
  const crestStyle = pick(options.crestStyle, ['gothic_arch', 'celtic_cross', 'obelisk_spire'], 'gothic_arch');
  const hasLanternAndCandles = options.hasLanternAndCandles !== undefined ? Boolean(options.hasLanternAndCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, steleHeight, crestStyle, hasLanternAndCandles, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#7B828D',
      trim: '#5B626E',
      turf: '#4C6446',
      soil: '#56473C',
      moss: '#4D7D48',
      iron: '#323842',
      brass: '#C99B4E',
      wax: '#EFE5D1',
      glow: '#FF9E2C',
      decalBg: '#5A616C',
      decalInk: '#D2D8E0'
    },
    mossy_limestone: {
      stone: '#9C9A8E',
      trim: '#767569',
      turf: '#527345',
      soil: '#63513E',
      moss: '#5C8F4B',
      iron: '#3E423F',
      brass: '#B89452',
      wax: '#F2EAD9',
      glow: '#FFB347',
      decalBg: '#7A796E',
      decalInk: '#E3E0D3'
    },
    obsidian_crypt: {
      stone: '#484D59',
      trim: '#323642',
      turf: '#36424A',
      soil: '#3D373B',
      moss: '#3A635C',
      iron: '#242832',
      brass: '#9EA8B8',
      wax: '#DCE2EB',
      glow: '#00E5FF',
      decalBg: '#343844',
      decalInk: '#9CDCE8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.24 * S;
  const plinthD = 1.06 * S;
  const plinthH = 0.11 * S;
  const plinthTopY = plinthH;
  const steleZ = -0.14 * S;
  const base1W = 0.78 * S;
  const base1H = 0.10 * S;
  const base1D = 0.40 * S;
  const base1TopY = plinthTopY + base1H - 0.015 * S;
  const base2W = 0.64 * S;
  const base2H = 0.08 * S;
  const base2D = 0.30 * S;
  const base2TopY = base1TopY + base2H - 0.012 * S;
  const steleW = 0.52 * S;
  const steleH = steleHeight * S;
  const steleD = 0.15 * S;
  const steleBaseY = base2TopY - 0.022 * S;
  const tabletW = steleW * 0.66;
  const tabletH = Math.min(steleH * 0.46, 0.54 * S);
  const tabletD = 0.036 * S;
  const tabletRecess = 0.015 * S;
  const crestExtraH = crestStyle === 'celtic_cross' ? 0.34 * S : (crestStyle === 'obelisk_spire' ? 0.24 * S : 0.08 * S);
  const steleTopY = steleBaseY + steleH + crestExtraH;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, plinthTopY, steleZ,
    base1W, base1H, base1D, base1TopY,
    base2W, base2H, base2D, base2TopY,
    steleW, steleH, steleD, steleBaseY,
    tabletW, tabletH, tabletD, tabletRecess,
    crestExtraH, steleTopY
  });

  const matStone = makeMat('mat_tomb_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tomb_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTurf = makeMat('mat_tomb_turf', 'primary_surface', {
    color: pal.turf,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matSoil = makeMat('mat_tomb_soil', 'primary_surface', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matMoss = makeMat('mat_tomb_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.0
  });
  const matIron = makeMat('mat_tomb_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_tomb_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_tomb_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_tomb_glass', 'glass_clear', {
    color: '#B8E0F0',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tomb_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128,
    seed: 19,
    baseColor: pal.turf,
    tipColor: pal.moss
  });
  const matGrass = makeMat('mat_tomb_grass', 'cloth_accent', {
    color: '#FFFFFF',
    map: grassTex,
    alphaTest: 0.35,
    roughness: 0.84,
    metalness: 0.0,
    side: THREE.DoubleSide,
    aoBottom: 0.48
  });

  const matEpitaph = makeCanvasDecal('mat_tomb_epitaph', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.23, 36, Math.PI, 0);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.21, 12, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R.I.P.', w * 0.5, h * 0.46, w - 96);

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.59);
    ctx2d.lineTo(w * 0.78, h * 0.59);
    ctx2d.stroke();

    ctx2d.font = '600 32px Georgia, serif';
    ctx2d.fillText('HERE LIES', w * 0.5, h * 0.70, w - 96);
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.82, w - 96);
  }, {
    width: 256,
    height: 384,
    roughness: 0.78,
    metalness: 0.04,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tomb_stone) matByName.mat_tomb_stone.color.set(p.stone);
    if (matByName.mat_tomb_trim) matByName.mat_tomb_trim.color.set(p.trim);
    if (matByName.mat_tomb_turf) matByName.mat_tomb_turf.color.set(p.turf);
    if (matByName.mat_tomb_soil) matByName.mat_tomb_soil.color.set(p.soil);
    if (matByName.mat_tomb_moss) matByName.mat_tomb_moss.color.set(p.moss);
    if (matByName.mat_tomb_iron) matByName.mat_tomb_iron.color.set(p.iron);
    if (matByName.mat_tomb_brass) matByName.mat_tomb_brass.color.set(p.brass);
    if (matByName.mat_tomb_wax) matByName.mat_tomb_wax.color.set(p.wax);
    if (matByName.mat_tomb_glow) {
      matByName.mat_tomb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tomb_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tomb_glow, gHex, 1.55);
    }
  });

  // 1. Plinth & Grave Earth Mound
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.048 * S, 2, 2.35, 0.94);
  const plinthMesh = markNamedPart(makeMesh('tomb_turf_plinth', plinthGeo, matTurf));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const moundGeo = makeSmoothBlob(0.24 * S, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.52, scaleY: 0.25, scaleZ: 1.18, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('tomb_grave_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.plinthTopY - 0.012 * S, 0.21 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // 2. Stepped Stone Base Tiers
  const base1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.base1W, L.base1H, L.base1D, 0.018 * S, 2, 2.45, 0.96));
  const base1Mesh = markNamedPart(makeMesh('tomb_base_tier_1', base1Geo, matTrim));
  base1Mesh.position.set(0, L.plinthTopY + L.base1H * 0.5 - 0.015 * S, L.steleZ);
  animGroup.add(base1Mesh);
  base1Geo.dispose();

  const base2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.base2W, L.base2H, L.base2D, 0.014 * S, 2, 2.45, 0.95));
  const base2Mesh = markNamedPart(makeMesh('tomb_base_tier_2', base2Geo, matStone));
  base2Mesh.position.set(0, L.base1TopY + L.base2H * 0.5 - 0.012 * S, L.steleZ);
  animGroup.add(base2Mesh);
  base2Geo.dispose();

  // 3. Carved Headstone Stele Assembly
  const steleGroup = markNamedPart(makeGroup('tomb_stele_group'));
  steleGroup.position.set(0, L.steleBaseY, L.steleZ);
  steleGroup.rotation.z = (rand() - 0.5) * 0.042;
  animGroup.add(steleGroup);

  let steleFrontZ = L.steleD * 0.5;
  if (crestStyle === 'obelisk_spire') {
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.84, L.steleH, L.steleD * 1.45, 0.016 * S, 2, 2.55, 0.68));
    const shaftMesh = markNamedPart(makeMesh('tomb_obelisk_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.steleH * 0.5, 0);
    steleGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.64, 0.055 * S, L.steleD * 1.12, 0.010 * S, 1, 2.6, 0.95));
    const collarMesh = makeMesh('tomb_obelisk_collar', collarGeo, matTrim);
    collarMesh.position.set(0, L.steleH - 0.01 * S, 0);
    steleGroup.add(collarMesh);
    collarGeo.dispose();

    const capRaw = new THREE.ConeGeometry(L.steleW * 0.39, L.crestExtraH, 4);
    capRaw.rotateY(Math.PI * 0.25);
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(capRaw));
    const capMesh = markNamedPart(makeMesh('tomb_obelisk_pyramidion', capGeo, matTrim));
    capMesh.position.set(0, L.steleH + L.crestExtraH * 0.5 - 0.015 * S, 0);
    steleGroup.add(capMesh);
    capGeo.dispose();

    steleFrontZ = L.steleD * 1.45 * 0.5 * 0.84;
  } else {
    const hwBot = L.steleW * 0.52;
    const hwMid = L.steleW * 0.47;
    const shY = L.steleH * (crestStyle === 'celtic_cross' ? 0.80 : 0.72);
    const pts = [
      [-hwBot, 0],
      [hwBot, 0],
      [hwMid, shY],
      [hwMid * 0.84, shY + (L.steleH - shY) * 0.42],
      [hwMid * 0.46, shY + (L.steleH - shY) * 0.80],
      [0, L.steleH],
      [-hwMid * 0.46, shY + (L.steleH - shY) * 0.80],
      [-hwMid * 0.84, shY + (L.steleH - shY) * 0.42],
      [-hwMid, shY]
    ];
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.steleD, 0.016 * S, {
      axis: 'z',
      cornerRadius: 0.014 * S,
      bevelSegments: 2
    }));
    const steleMesh = markNamedPart(makeMesh('tomb_stele_slab', steleGeo, matStone));
    steleGroup.add(steleMesh);
    steleGeo.dispose();

    if (crestStyle === 'gothic_arch') {
      const capRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [
          [-hwMid * 0.94, shY - 0.01 * S],
          [-hwMid * 0.48, L.steleH * 0.93],
          [0, L.steleH + 0.045 * S],
          [hwMid * 0.48, L.steleH * 0.93],
          [hwMid * 0.94, shY - 0.01 * S],
          [hwMid * 0.78, shY - 0.03 * S],
          [0, L.steleH - 0.025 * S],
          [-hwMid * 0.78, shY - 0.03 * S]
        ],
        L.steleD + 0.026 * S,
        0.008 * S,
        { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
      ));
      const capRim = markNamedPart(makeMesh('tomb_gothic_hood_molding', capRimGeo, matTrim));
      steleGroup.add(capRim);
      capRimGeo.dispose();

      const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.02 * S], [0.018 * S, 0.048 * S],
        [0.034 * S, 0.072 * S], [0.012 * S, 0.105 * S], [0, 0.118 * S]
      ], 10));
      const finial = makeMesh('tomb_gothic_finial', finialGeo, matTrim);
      finial.position.set(0, L.steleH + 0.01 * S, 0);
      steleGroup.add(finial);
      finialGeo.dispose();
    } else if (crestStyle === 'celtic_cross') {
      const crossH = L.crestExtraH + 0.08 * S;
      const crossArmW = 0.30 * S;
      const crossThick = 0.068 * S;
      const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossThick, crossH, L.steleD * 0.72, 0.010 * S, 2, 2.5));
      const vBar = markNamedPart(makeMesh('tomb_celtic_cross_vert', vBarGeo, matStone));
      vBar.position.set(0, L.steleH + crossH * 0.5 - 0.06 * S, 0);
      steleGroup.add(vBar);
      vBarGeo.dispose();

      const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmW, crossThick, L.steleD * 0.68, 0.010 * S, 2, 2.5));
      const hBar = markNamedPart(makeMesh('tomb_celtic_cross_arm', hBarGeo, matStone));
      hBar.position.set(0, L.steleH + crossH * 0.56 - 0.06 * S, 0);
      steleGroup.add(hBar);
      hBarGeo.dispose();

      const ringGeo = new THREE.TorusGeometry(0.105 * S, 0.018 * S, 8, 18);
      const ringMesh = markNamedPart(makeMesh('tomb_celtic_nimbus_ring', ringGeo, matTrim));
      ringMesh.position.set(0, L.steleH + crossH * 0.56 - 0.06 * S, 0);
      steleGroup.add(ringMesh);
      ringGeo.dispose();
    }
  }

  // 4. Front Recessed Epitaph Plaque, Studs, Rune Gem & 512px Engraved Decal
  const tabletY = L.steleH * 0.44;
  const tabletGeo = makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.030 * S, L.tabletRecess, 0.007 * S, { upAxis: '+z' });
  const tabletMesh = markNamedPart(makeMesh('tomb_epitaph_tablet', tabletGeo, matTrim));
  tabletMesh.position.set(0, tabletY, steleFrontZ + L.tabletD * 0.5 - 0.008 * S);
  steleGroup.add(tabletMesh);
  tabletGeo.dispose();

  mountSurfaceDecal('tomb_epitaph_decal', tabletMesh, matEpitaph, [L.tabletW - 0.064 * S, L.tabletH - 0.064 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.tabletRecess,
    surfaceOffset: 0.004 * S,
    parent: steleGroup
  });

  const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const stud = makeMesh(`tomb_plaque_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matBrass);
      stud.position.set(
        sx * (L.tabletW * 0.5 - 0.016 * S),
        tabletY + sy * (L.tabletH * 0.5 - 0.016 * S),
        steleFrontZ + L.tabletD - 0.005 * S
      );
      steleGroup.add(stud);
    }
  }
  studGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const runeGem = markNamedPart(makeMesh('tomb_crest_rune_gem', runeGemGeo, matGlow, false));
  runeGem.position.set(0, Math.min(L.steleH * 0.80, tabletY + L.tabletH * 0.5 + 0.065 * S), steleFrontZ + 0.016 * S);
  runeGem.scale.set(0.85, 1.35, 0.55);
  steleGroup.add(runeGem);
  runeGemGeo.dispose();

  // 5. Back-3/4 Carved Buttress & Climbing Ivy Vine (Zero Blank Back)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.24, L.steleH * 0.68, 0.048 * S, 0.010 * S, 2, 2.4, 0.78));
  const rearRib = markNamedPart(makeMesh('tomb_rear_buttress', rearRibGeo, matTrim));
  rearRib.position.set(0, L.steleH * 0.34, -steleFrontZ - 0.012 * S);
  steleGroup.add(rearRib);
  rearRibGeo.dispose();

  const ivyPts = [
    [L.steleW * 0.34, 0.02 * S, -steleFrontZ - 0.012 * S],
    [L.steleW * 0.42, L.steleH * 0.24, -steleFrontZ * 0.65],
    [L.steleW * 0.47, L.steleH * 0.48, 0.01 * S],
    [L.steleW * 0.34, L.steleH * 0.70, steleFrontZ + 0.008 * S]
  ];
  const ivyGeo = makeTaperedTube(ivyPts, [0.016 * S, 0.014 * S, 0.011 * S, 0.006 * S], 14, 7);
  const ivyMesh = markNamedPart(makeMesh('tomb_climbing_ivy', ivyGeo, matMoss));
  steleGroup.add(ivyMesh);
  ivyGeo.dispose();

  // 6. Flanking Wrought-Iron Bollards & Scroll Brackets (Clamped Inside Plinth)
  const postGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.04 * S], [0.020 * S, 0.06 * S],
    [0.018 * S, 0.34 * S], [0.028 * S, 0.37 * S], [0.014 * S, 0.41 * S],
    [0.022 * S, 0.44 * S], [0, 0.48 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const px = sx * 0.44 * S;
    const pz = L.steleZ + 0.02 * S;
    const post = markNamedPart(makeMesh(`tomb_iron_bollard_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron));
    post.position.set(px, L.plinthTopY - 0.018 * S, pz);
    animGroup.add(post);

    makeStrutBetween(
      `tomb_bollard_brace_${sx > 0 ? 'l' : 'r'}`,
      [px, L.plinthTopY + 0.22 * S, pz],
      [sx * (L.steleW * 0.46), L.steleBaseY + 0.16 * S, L.steleZ],
      0.010 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 7, parent: animGroup }
    );
  }
  postGeo.dispose();

  // 7. Hero Asymmetric Wrought-Iron Grave Lantern & Melted Wax Candles
  if (hasLanternAndCandles) {
    const poleX = 0.42 * S;
    const poleZ = 0.22 * S;
    const hookPts = [
      [poleX, L.plinthTopY - 0.025 * S, poleZ],
      [poleX, L.plinthTopY + 0.46 * S, poleZ],
      [poleX + 0.02 * S, L.plinthTopY + 0.72 * S, poleZ + 0.02 * S],
      [poleX - 0.06 * S, L.plinthTopY + 0.80 * S, poleZ + 0.05 * S],
      [poleX - 0.14 * S, L.plinthTopY + 0.74 * S, poleZ + 0.06 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.017 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], 18, 8);
    const hookMesh = markNamedPart(makeMesh('tomb_lantern_shepherd_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanX = poleX - 0.14 * S;
    const lanZ = poleZ + 0.06 * S;
    const lanTopY = L.plinthTopY + 0.64 * S;
    const lanH = 0.17 * S;
    const lanBotY = lanTopY - lanH;

    makeStrutBetween(
      'tomb_lantern_chain',
      [lanX, L.plinthTopY + 0.74 * S, lanZ],
      [lanX, lanTopY + 0.03 * S, lanZ],
      0.006 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.056 * S, 0.024 * S], [0.028 * S, 0.056 * S], [0, 0.068 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('tomb_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.062 * S, 0.028 * S], [0, 0.032 * S]
    ], 8);
    const lanBase = makeMesh('tomb_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanBotY - 0.028 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.050 * S, 0.042 * S, lanH, 8, 1, false);
    const lanGlass = markNamedPart(makeMesh('tomb_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(lanX, lanBotY + lanH * 0.5, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanFlameGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.014 * S], [0.015 * S, 0.042 * S], [0, 0.068 * S]
    ], 8);
    const lanFlame = markNamedPart(makeMesh('tomb_lantern_flame', lanFlameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanBotY + 0.035 * S, lanZ);
    animGroup.add(lanFlame);
    lanFlameGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ang = (mi * Math.PI) * 0.5 + Math.PI * 0.25;
      const mx = lanX + Math.cos(ang) * 0.052 * S;
      const mz = lanZ + Math.sin(ang) * 0.052 * S;
      makeStrutBetween(
        `tomb_lantern_mullion_${mi + 1}`,
        [mx, lanBotY - 0.008 * S, mz],
        [mx, lanTopY + 0.008 * S, mz],
        0.005 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Melted Wax Candle Cluster on Front-Right Corner of Base
    const candleBaseY = L.base1TopY - 0.006 * S;
    const puddleGeo = makeSmoothBlob(0.075 * S, {
      wSeg: 10, hSeg: 6, amp: 0.08, freq: 3.4, scaleX: 1.2, scaleY: 0.16, scaleZ: 1.1, seed: 23
    });
    const puddle = makeMesh('tomb_candle_wax_puddle', puddleGeo, matWax);
    puddle.position.set(-0.27 * S, candleBaseY + 0.006 * S, L.steleZ + 0.13 * S);
    animGroup.add(puddle);
    puddleGeo.dispose();

    const candleSpecs = [
      { id: 1, x: -0.29 * S, z: L.steleZ + 0.12 * S, rCandle: 0.022 * S, h: 0.115 * S },
      { id: 2, x: -0.24 * S, z: L.steleZ + 0.145 * S, rCandle: 0.019 * S, h: 0.078 * S },
      { id: 3, x: -0.31 * S, z: L.steleZ + 0.162 * S, rCandle: 0.016 * S, h: 0.056 * S }
    ];
    const flameGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.008 * S], [0.007 * S, 0.022 * S], [0, 0.036 * S]
    ], 7);
    for (const c of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0], [c.rCandle * 1.08, 0], [c.rCandle, c.h * 0.35],
        [c.rCandle * 0.96, c.h * 0.85], [c.rCandle * 1.06, c.h], [0, c.h * 0.94]
      ], 10);
      const cMesh = markNamedPart(makeMesh(`tomb_candle_${c.id}`, cGeo, matWax));
      cMesh.position.set(c.x, candleBaseY, c.z);
      animGroup.add(cMesh);
      cGeo.dispose();

      const fMesh = makeMesh(`tomb_candle_flame_${c.id}`, flameGeo, matGlow, false);
      fMesh.position.set(c.x, candleBaseY + c.h - 0.004 * S, c.z);
      animGroup.add(fMesh);
    }
    flameGeo.dispose();
  }

  // 8. Chiseled Mossy Pebbles & Grounded Grass Tufts
  const stonePlacements = [
    { id: 1, x: -0.44 * S, z: 0.28 * S, rStone: 0.072 * S, sx: 1.25, sy: 0.62, sz: 0.95, seed: 31 },
    { id: 2, x: -0.34 * S, z: 0.36 * S, rStone: 0.048 * S, sx: 1.10, sy: 0.55, sz: 1.05, seed: 37 },
    { id: 3, x: 0.34 * S, z: -0.34 * S, rStone: 0.068 * S, sx: 1.18, sy: 0.68, sz: 0.92, seed: 41 },
    { id: 4, x: -0.36 * S, z: -0.33 * S, rStone: 0.056 * S, sx: 1.05, sy: 0.58, sz: 1.12, seed: 47 }
  ];
  for (const st of stonePlacements) {
    const rawStone = makeSmoothBlob(st.rStone, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed
    });
    const stGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone));
    const stMesh = makeMesh(`tomb_moss_stone_${st.id}`, stGeo, st.id % 2 === 0 ? matMoss : matTrim);
    stMesh.position.set(st.x, L.plinthTopY + st.rStone * st.sy * 0.35 - 0.015 * S, st.z);
    stMesh.rotation.y = rand() * Math.PI * 2;
    animGroup.add(stMesh);
    stGeo.dispose();
  }

  const grassPlacements = [
    { id: 1, x: 0.36 * S, z: 0.36 * S, h: 0.14 * S, w: 0.13 * S },
    { id: 2, x: -0.46 * S, z: 0.12 * S, h: 0.13 * S, w: 0.12 * S },
    { id: 3, x: 0.12 * S, z: -0.38 * S, h: 0.15 * S, w: 0.14 * S }
  ];
  for (const gp of grassPlacements) {
    const clump = makeGroundFoliageClump(`tomb_grass_tuft_${gp.id}`, matGrass, {
      blades: 5,
      width: gp.w,
      height: gp.h,
      tiltDeg: 18,
      shadow: false
    });
    clump.position.set(gp.x, L.plinthTopY - 0.012 * S, gp.z);
    clump.rotation.y = rand() * Math.PI * 2;
    animGroup.add(clump);
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthTopY + 0.03 * S, 0.26 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', steleGroup, [0, L.steleH + L.crestExtraH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, base1Mesh, base2Mesh], {
    name: 'col_tomb_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(steleGroup, {
    name: 'col_tomb_stele',
    type: 'box',
    parentNode: steleGroup,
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