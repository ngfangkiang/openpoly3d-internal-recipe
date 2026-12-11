// Asset: carved_headstone_cross | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'carved_headstone_cross',
  name: 'Carved Headstone Cross',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'memorial_landmark', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian', 'headstone', 'cross', 'cemetery', 'stone', 'monument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach in front of the carved epitaph plaque',
    top_mount: 'Crown of the carved stone cross finial for status VFX or perched small props',
    offering_slot: 'Lower plinth ledge beside the memorial candles for flowers or small offerings'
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
    crossHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.55,
      step: 0.10
    },
    hasCelticRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWroughtFenceAndLantern: {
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
      label: 'Victorian Granite Cross',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        crossHeight: 1.25,
        hasCelticRing: true,
        hasWroughtFenceAndLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Simple Old Headstone',
      values: {
        colorway: 'mossy_limestone',
        accentColor: '',
        crossHeight: 0.95,
        hasCelticRing: false,
        hasWroughtFenceAndLantern: false,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Grand Crypt Monument',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        crossHeight: 1.55,
        hasCelticRing: true,
        hasWroughtFenceAndLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Vigil Cross',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        crossHeight: 1.35,
        hasCelticRing: true,
        hasWroughtFenceAndLantern: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Mossy Ringed Stele',
      values: {
        colorway: 'mossy_limestone',
        accentColor: '#FF9E2C',
        crossHeight: 1.15,
        hasCelticRing: true,
        hasWroughtFenceAndLantern: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'gothic_iron_cemetery_gate',
    'stone_gargoyle_pedestal',
    'victorian_street_lantern',
    'mossy_crypt_mausoleum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_limestone', 'obsidian_crypt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crossHeight = clamp(options.crossHeight, 0.95, 1.55, 1.25);
  const hasCelticRing = options.hasCelticRing !== undefined ? Boolean(options.hasCelticRing) : true;
  const hasWroughtFenceAndLantern = options.hasWroughtFenceAndLantern !== undefined ? Boolean(options.hasWroughtFenceAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    crossHeight,
    hasCelticRing,
    hasWroughtFenceAndLantern,
    nightMode,
    scale: S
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
      stone: '#7E8692',
      trim: '#5A616D',
      iron: '#323842',
      brass: '#C99A49',
      earth: '#5B4A3C',
      moss: '#4D7D47',
      wax: '#F2E7D3',
      glow: '#FF9E2C'
    },
    mossy_limestone: {
      stone: '#9C9684',
      trim: '#736E5E',
      iron: '#3B3F45',
      brass: '#B88D48',
      earth: '#544636',
      moss: '#558C45',
      wax: '#F5ECDA',
      glow: '#FFAE38'
    },
    obsidian_crypt: {
      stone: '#4B525E',
      trim: '#353B45',
      iron: '#242933',
      brass: '#D4A857',
      earth: '#3F3936',
      moss: '#3A6B4C',
      wax: '#E8E2D5',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const moundW = 1.34 * S;
  const moundH = 0.14 * S;
  const moundD = 1.12 * S;
  const plinth1W = 0.94 * S;
  const plinth1H = 0.16 * S;
  const plinth1D = 0.70 * S;
  const plinth2W = 0.68 * S;
  const plinth2H = 0.34 * S;
  const plinth2D = 0.48 * S;
  const capH = 0.08 * S;
  const plinth1TopY = moundH - 0.02 * S + plinth1H;
  const plinth2TopY = plinth1TopY - 0.015 * S + plinth2H;
  const capTopY = plinth2TopY - 0.012 * S + capH;

  const shaftH = crossHeight * S;
  const shaftW = 0.24 * S;
  const shaftD = 0.17 * S;
  const armSpan = (0.64 + (crossHeight - 0.95) * 0.24) * S;
  const armH = 0.20 * S;
  const armD = shaftD + 0.016 * S;
  const crossBaseY = capTopY - 0.025 * S;
  const crossArmY = crossBaseY + shaftH * 0.68;
  const crossTopY = crossBaseY + shaftH + 0.10 * S;
  const rRing = armSpan * 0.32;
  const rBoss = 0.082 * S;

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.45,
    moundW, moundH, moundD,
    plinth1W, plinth1H, plinth1D,
    plinth2W, plinth2H, plinth2D,
    capH, plinth1TopY, plinth2TopY, capTopY,
    shaftH, shaftW, shaftD,
    armSpan, armH, armD,
    crossBaseY, crossArmY, crossTopY,
    rRing, rBoss,
    hasCelticRing,
    hasWroughtFenceAndLantern
  });

  const matStone = makeMat('mat_headstone_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_headstone_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_headstone_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_headstone_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matEarth = makeMat('mat_headstone_earth', 'primary_surface', {
    color: pal.earth,
    roughness: 0.90,
    metalness: 0.02,
    aoBottom: 0.52
  });
  const matMoss = makeMat('mat_headstone_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.02
  });
  const matWax = makeMat('mat_headstone_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_headstone_glass', 'glass_clear', {
    color: '#CBE7F5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_headstone_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_headstone_stone) matByName.mat_headstone_stone.color.set(p.stone);
    if (matByName.mat_headstone_trim) matByName.mat_headstone_trim.color.set(p.trim);
    if (matByName.mat_headstone_iron) matByName.mat_headstone_iron.color.set(p.iron);
    if (matByName.mat_headstone_brass) matByName.mat_headstone_brass.color.set(p.brass);
    if (matByName.mat_headstone_earth) matByName.mat_headstone_earth.color.set(p.earth);
    if (matByName.mat_headstone_moss) matByName.mat_headstone_moss.color.set(p.moss);
    if (matByName.mat_headstone_wax) matByName.mat_headstone_wax.color.set(p.wax);
    if (matByName.mat_headstone_glow) {
      matByName.mat_headstone_glow.color.set(gHex);
      setDayEmissive(matByName.mat_headstone_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_headstone_glow, gHex, 1.55);
    }
  });

  // 1. Primary Base: Ground Mound & Stepped Gothic Plinth
  const moundGeo = makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.065 * S, 2, 2.35, 0.90);
  const moundMesh = markNamedPart(makeMesh('headstone_earth_mound', moundGeo, matEarth));
  moundMesh.position.set(0, L.moundH * 0.5, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.028 * S, 2, L.smooth, 0.94));
  const plinth1Mesh = markNamedPart(makeMesh('headstone_plinth_low', plinth1Geo, matTrim));
  plinth1Mesh.position.set(0, L.plinth1TopY - L.plinth1H * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.024 * S, 2, L.smooth, 0.92));
  const plinth2Mesh = markNamedPart(makeMesh('headstone_plinth_high', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.plinth2TopY - L.plinth2H * 0.5, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W + 0.04 * S, L.capH, L.plinth2D + 0.04 * S, 0.020 * S, 2, 2.55, 0.90));
  const capMesh = markNamedPart(makeMesh('headstone_plinth_cap', capGeo, matTrim));
  capMesh.position.set(0, L.capTopY - L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Front Recessed Epitaph Tablet + 512px Carved Decal
  const tabletW = L.plinth2W * 0.72;
  const tabletH = L.plinth2H * 0.68;
  const tabletD = 0.048 * S;
  const tabletGeo = makeRecessedPanel(tabletW, tabletH, tabletD, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const frontTablet = markNamedPart(makeMesh('headstone_front_tablet', tabletGeo, matTrim));
  frontTablet.position.set(0, L.plinth2TopY - L.plinth2H * 0.52, L.plinth2D * 0.5 + 0.008 * S);
  animGroup.add(frontTablet);
  tabletGeo.dispose();

  const matEpitaphDecal = makeCanvasDecal('mat_headstone_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383E48';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#8E96A2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('IN MEMORIAM', w * 0.5, h * 0.34, w - 110);

    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.52);
    ctx2d.lineTo(w * 0.78, h * 0.52);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B8C0CC';
    ctx2d.font = 'italic 34px Georgia, serif';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.72, w - 120);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('headstone_epitaph_decal', frontTablet, matEpitaphDecal, [tabletW * 0.80, tabletH * 0.74], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Back Pedestal Relief Tablet & Brass Studs (Back-3/4 Polish)
  const backTabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabletW * 0.84, tabletH * 0.76, 0.036 * S, 0.008 * S, 1, 2.6));
  const backTablet = makeMesh('headstone_back_tablet', backTabletGeo, matTrim);
  backTablet.position.set(0, L.plinth2TopY - L.plinth2H * 0.52, -(L.plinth2D * 0.5 + 0.004 * S));
  animGroup.add(backTablet);
  backTabletGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [si, sx, sy] of [
    [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
  ]) {
    const stud = makeMesh(`headstone_back_stud_${si}`, studGeo, matBrass);
    stud.position.set(
      sx * (tabletW * 0.34),
      L.plinth2TopY - L.plinth2H * 0.52 + sy * (tabletH * 0.28),
      -(L.plinth2D * 0.5 + 0.022 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 2. Primary Hero Silhouette: Carved Gothic Cross
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.12 * S, 0.11 * S, L.shaftD + 0.10 * S, 0.022 * S, 2, 2.5, 0.86));
  const collarMesh = makeMesh('headstone_shaft_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.capTopY + 0.042 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.024 * S, 2, 2.5, 0.86));
  const shaftMesh = markNamedPart(makeMesh('headstone_cross_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.crossBaseY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const halfArmW = L.armSpan * 0.5;
  const armHalfH = L.armH * 0.5;
  const armPinchH = armHalfH * 0.76;
  const armPts = [
    [-halfArmW, armHalfH],
    [-halfArmW * 0.42, armPinchH],
    [halfArmW * 0.42, armPinchH],
    [halfArmW, armHalfH],
    [halfArmW, -armHalfH],
    [halfArmW * 0.42, -armPinchH],
    [-halfArmW * 0.42, -armPinchH],
    [-halfArmW, -armHalfH]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.armD, 0.018 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const armMesh = markNamedPart(makeMesh('headstone_cross_arm', armGeo, matStone));
  armMesh.position.set(0, L.crossArmY, 0);
  animGroup.add(armMesh);
  armGeo.dispose();

  // Sculpted Gothic Trefoil Finials (Top, Left, Right)
  const finialTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.shaftW * 0.52, 0],
    [-L.shaftW * 0.62, 0.045 * S],
    [0, 0.135 * S],
    [L.shaftW * 0.62, 0.045 * S],
    [L.shaftW * 0.52, 0]
  ], L.shaftD + 0.012 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const finialTop = markNamedPart(makeMesh('headstone_finial_top', finialTopGeo, matTrim));
  finialTop.position.set(0, L.crossBaseY + L.shaftH - 0.02 * S, 0);
  animGroup.add(finialTop);
  finialTopGeo.dispose();

  const finialSideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -armHalfH * 1.06],
    [0.045 * S, -armHalfH * 1.14],
    [0.115 * S, 0],
    [0.045 * S, armHalfH * 1.14],
    [0, armHalfH * 1.06]
  ], L.armD + 0.012 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  for (const sgn of [-1, 1]) {
    const fSide = makeMesh(`headstone_finial_${sgn > 0 ? 'l' : 'r'}`, finialSideGeo, matTrim);
    fSide.position.set(sgn * (halfArmW - 0.016 * S), L.crossArmY, 0);
    if (sgn < 0) fSide.rotation.y = Math.PI;
    animGroup.add(fSide);
  }
  finialSideGeo.dispose();

  // Front & Back Carved Central Spine Ribs
  const ribH = L.shaftH * 0.78;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, ribH, 0.026 * S, 0.008 * S, 1, 2.6));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const rib = makeMesh(`headstone_${rTag}_rib`, ribGeo, matTrim);
    rib.position.set(0, L.crossBaseY + 0.14 * S + ribH * 0.5, sz * (L.shaftD * 0.5 + 0.006 * S));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Carved Rosette Bosses (Front & Back) + Circular Gothic Emblem Decal
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss * 0.94, 0.016 * S],
    [L.rBoss * 0.76, 0.026 * S],
    [0, 0.028 * S]
  ], 18));
  const frontBoss = markNamedPart(makeMesh('headstone_center_boss', bossGeo, matTrim));
  frontBoss.rotation.x = Math.PI * 0.5;
  frontBoss.position.set(0, L.crossArmY, L.armD * 0.5 + 0.002 * S);
  animGroup.add(frontBoss);

  const backBoss = makeMesh('headstone_back_boss', bossGeo, matTrim);
  backBoss.rotation.x = -Math.PI * 0.5;
  backBoss.position.set(0, L.crossArmY, -(L.armD * 0.5 + 0.002 * S));
  animGroup.add(backBoss);
  bossGeo.dispose();

  const matRoseDecal = makeCanvasDecal('mat_headstone_rose_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.trim,
      primaryColor: '#D4A857',
      accentColor: '#323842'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('headstone_center_emblem', frontBoss, matRoseDecal, [L.rBoss * 1.48, L.rBoss * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Focal Emissive Rune Core in Boss Center
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const runeGem = makeMesh('headstone_center_gem', runeGemGeo, matGlow, false);
  runeGem.position.set(0, L.crossArmY, L.armD * 0.5 + 0.036 * S);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  // 3. Optional Structural Feature A: Carved Celtic Nimbus Ring
  if (L.hasCelticRing) {
    const rTube = 0.044 * S;
    const ringGeo = new THREE.TorusGeometry(L.rRing, rTube, 10, 28);
    ringGeo.scale(1, 1, 0.72);
    const celticRing = markNamedPart(makeMesh('headstone_celtic_ring', bakeConvexEdgeHighlight(ringGeo), matStone));
    celticRing.position.set(0, L.crossArmY, 0);
    animGroup.add(celticRing);
    ringGeo.dispose();

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, L.shaftD - 0.022 * S, 0.012 * S, 1, 2.5));
    for (const [ki, deg] of [[1, 45], [2, 135], [3, 225], [4, 315]]) {
      const rad = (deg * Math.PI) / 180;
      const knot = makeMesh(`headstone_ring_knot_${ki}`, knotGeo, matTrim);
      knot.position.set(Math.cos(rad) * L.rRing, L.crossArmY + Math.sin(rad) * L.rRing, 0);
      knot.rotation.z = rad;
      animGroup.add(knot);
    }
    knotGeo.dispose();
  }

  // 4. Secondary Storytelling Accents: Staggered Candles + Moss & River Cobbles
  const saucerX = -L.plinth1W * 0.28;
  const saucerZ = L.plinth1D * 0.34;
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.115 * S, 0.018 * S],
    [0.092 * S, 0.022 * S],
    [0, 0.010 * S]
  ], 16);
  const saucer = markNamedPart(makeMesh('candle_saucer', saucerGeo, matBrass));
  saucer.position.set(saucerX, L.plinth1TopY - 0.004 * S, saucerZ);
  animGroup.add(saucer);
  saucerGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.012 * S],
    [0.009 * S, 0.028 * S],
    [0, 0.044 * S]
  ], 10);
  for (const [ci, cx, cz, ch, rCandle] of [
    [1, -0.028 * S, -0.014 * S, 0.115 * S, 0.022 * S],
    [2, 0.032 * S, 0.012 * S, 0.082 * S, 0.020 * S],
    [3, -0.002 * S, 0.036 * S, 0.058 * S, 0.018 * S]
  ]) {
    const cGeo = makeLatheProfile([
      [0, 0],
      [rCandle, 0],
      [rCandle * 0.96, ch * 0.88],
      [rCandle * 0.80, ch],
      [0, ch * 0.96]
    ], 12);
    const candle = makeMesh(`memorial_candle_${ci}`, cGeo, matWax);
    candle.position.set(saucerX + cx, L.plinth1TopY + 0.004 * S, saucerZ + cz);
    animGroup.add(candle);
    cGeo.dispose();

    const flame = makeMesh(`candle_flame_${ci}`, flameGeo, matGlow, false);
    flame.position.set(saucerX + cx, L.plinth1TopY + 0.004 * S + ch - 0.004 * S, saucerZ + cz);
    animGroup.add(flame);
  }
  flameGeo.dispose();

  const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.45, scaleY: 0.52, scaleZ: 1.15, seed: 11 });
  for (const [mi, mx, my, mz, sM] of [
    [1, L.plinth1W * 0.36, L.moundH + 0.02 * S, L.plinth1D * 0.42, 1.0],
    [2, -L.plinth2W * 0.44, L.plinth1TopY + 0.02 * S, -L.plinth2D * 0.36, 0.78],
    [3, L.plinth2W * 0.40, L.capTopY + 0.01 * S, -L.plinth2D * 0.30, 0.65]
  ]) {
    const moss = makeMesh(`headstone_moss_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.scale.setScalar(sM);
    moss.rotation.y = rand() * Math.PI;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 23 })));
  for (const [ri, rx, rz, ry] of [
    [1, L.plinth1W * 0.46, L.plinth1D * 0.46, 0.4],
    [2, -L.plinth1W * 0.48, -L.plinth1D * 0.42, 1.9]
  ]) {
    const cobble = makeMesh(`headstone_cobble_${ri}`, cobbleGeo, matStone);
    cobble.position.set(rx, L.moundH + 0.025 * S, rz);
    cobble.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
    animGroup.add(cobble);
  }
  cobbleGeo.dispose();

  // 5. Optional Structural Feature B: Wrought-Iron Perimeter Fence & Asymmetric Hanging Lantern
  if (L.hasWroughtFenceAndLantern) {
    const fenceX = L.moundW * 0.43;
    const fenceZ = L.moundD * 0.42;
    const postH = 0.56 * S;
    const postBaseY = L.moundH - 0.03 * S;

    const postGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.024 * S, 0.06 * S],
      [0.018 * S, postH * 0.80],
      [0.030 * S, postH * 0.86],
      [0.016 * S, postH * 0.92],
      [0, postH]
    ], 10);

    for (const [pi, px, pz] of [
      [1, -fenceX, -fenceZ],
      [2, fenceX, -fenceZ],
      [3, -fenceX, fenceZ],
      [4, fenceX, fenceZ]
    ]) {
      const fPost = makeMesh(`fence_corner_post_${pi}`, postGeo, matIron);
      fPost.position.set(px, postBaseY, pz);
      animGroup.add(fPost);
    }
    postGeo.dispose();

    const railLowY = postBaseY + 0.14 * S;
    const railHighY = postBaseY + 0.40 * S;
    const railSpans = [
      ['back', [-fenceX, -fenceZ], [fenceX, -fenceZ], 5],
      ['left', [fenceX, -fenceZ], [fenceX, fenceZ], 3],
      ['right', [-fenceX, -fenceZ], [-fenceX, fenceZ], 3]
    ];

    const picketGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.010 * S, 0.34 * S],
      [0.018 * S, 0.39 * S],
      [0, 0.45 * S]
    ], 8);

    for (const [spanName, pA, pB, pCount] of railSpans) {
      makeStrutBetween(`fence_rail_${spanName}_low`, [pA[0], railLowY, pA[1]], [pB[0], railLowY, pB[1]], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
      makeStrutBetween(`fence_rail_${spanName}_high`, [pA[0], railHighY, pA[1]], [pB[0], railHighY, pB[1]], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
      for (let k = 1; k <= pCount; k++) {
        const t = k / (pCount + 1);
        const px = pA[0] + (pB[0] - pA[0]) * t;
        const pz = pA[1] + (pB[1] - pA[1]) * t;
        const picket = makeMesh(`fence_picket_${spanName}_${k}`, picketGeo, matIron);
        picket.position.set(px, postBaseY + 0.02 * S, pz);
        animGroup.add(picket);
      }
    }
    picketGeo.dispose();

    // Asymmetric Shepherd's Hook & Hanging Gothic Lantern (Hero Focal Accent on +X)
    const hookX = L.plinth1W * 0.48;
    const hookZ = L.plinth1D * 0.24;
    const hookTopY = L.crossArmY - 0.14 * S;
    const lanternHangX = hookX + 0.14 * S;
    const hookPts = [
      [hookX, L.moundH - 0.03 * S, hookZ],
      [hookX, hookTopY * 0.55, hookZ],
      [hookX + 0.02 * S, hookTopY - 0.06 * S, hookZ],
      [hookX + 0.08 * S, hookTopY + 0.03 * S, hookZ],
      [lanternHangX, hookTopY - 0.02 * S, hookZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S], 18, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_shepherd_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = hookTopY - 0.10 * S;
    const lanternH = 0.19 * S;
    const rLantern = 0.068 * S;
    makeStrutBetween('lantern_hang_chain', [lanternHangX, hookTopY - 0.01 * S, hookZ], [lanternHangX, lanternTopY, hookZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });

    const lanCapGeo = makeLatheProfile([
      [0, 0.065 * S],
      [rLantern * 0.42, 0.048 * S],
      [rLantern * 1.15, 0.012 * S],
      [rLantern * 1.02, 0],
      [0, 0]
    ], 6);
    const lanCap = markNamedPart(makeMesh('lantern_hood_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanternHangX, lanternTopY - 0.055 * S, hookZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBotY = lanternTopY - 0.055 * S - lanternH;
    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.72, 0],
      [rLantern * 1.05, 0.024 * S],
      [0, 0.024 * S]
    ], 6);
    const lanBase = makeMesh('lantern_base_tray', lanBaseGeo, matBrass);
    lanBase.position.set(lanternHangX, lanBotY, hookZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.76, 0],
      [rLantern * 0.84, lanternH - 0.024 * S],
      [0, lanternH - 0.024 * S]
    ], 6);
    const lanGlass = makeMesh('lantern_glass_body', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanternHangX, lanBotY + 0.022 * S, hookZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.34, 0],
      [rLantern * 0.30, lanternH * 0.42],
      [0, lanternH * 0.62]
    ], 10);
    const lanCore = makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false);
    lanCore.position.set(lanternHangX, lanBotY + 0.026 * S, hookZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI) * 0.5 + Math.PI * 0.25;
      const sx = Math.cos(ang) * rLantern * 0.92;
      const sz = Math.sin(ang) * rLantern * 0.92;
      makeStrutBetween(
        `lantern_cage_bar_${si + 1}`,
        [lanternHangX + sx, lanBotY + 0.02 * S, hookZ + sz],
        [lanternHangX + sx, lanternTopY - 0.055 * S, hookZ + sz],
        0.007 * S,
        matIron,
        { parent: animGroup, embed: 0.010 * S }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.moundH, L.moundD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_mount', animGroup, [0, L.crossTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('offering_slot', animGroup, [L.plinth1W * 0.26, L.plinth1TopY, L.plinth1D * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([moundMesh, plinth1Mesh, plinth2Mesh, capMesh], {
    name: 'col_headstone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, armMesh, finialTop], {
    name: 'col_headstone_cross',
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