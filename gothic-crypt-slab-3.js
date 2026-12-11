// Asset: gothic_crypt_slab | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic stone crypt sarcophagus slab with hollow burial cavity, hinged carved lid, and plinth candles.

export const meta = {
  id: 'gothic_crypt_slab',
  name: 'Gothic Crypt Slab',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'crypt', 'tomb', 'sarcophagus', 'stone', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crypt cavity for relics, scrolls, or ritual loot',
    top_stack: 'Top center of carved crypt slab for stacking candelabras, offerings, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_basalt',
      options: ['weathered_basalt', 'mossy_limestone', 'obsidian_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 4,
      step: 2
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sealed Crypt Slab',
      values: { colorway: 'weathered_basalt', accentColor: '', slabWidth: 1.48, candleCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Ossuary',
      values: { colorway: 'mossy_limestone', accentColor: '', slabWidth: 1.15, candleCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Tomb',
      values: { colorway: 'obsidian_sanctum', accentColor: '#FF9E2C', slabWidth: 1.85, candleCount: 4, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Night Crypt',
      values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', slabWidth: 1.55, candleCount: 4, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Reliquary Bier',
      values: { colorway: 'mossy_limestone', accentColor: '#3FB950', slabWidth: 1.65, candleCount: 0, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'stone_gargoyle_plinth',
    'dungeon_wall_sconce',
    'arcane_relic_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_basalt', 'mossy_limestone', 'obsidian_sanctum'], 'weathered_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabWidth = clamp(options.slabWidth, 1.15, 1.85, 1.48);
  const candleCount = Math.round(clampInt(options.candleCount, 0, 4, 2) / 2) * 2;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabWidth, candleCount, openAmount, nightMode, scale: scaleVal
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
    weathered_basalt: { stone: '#68707C', trim: '#848D9A', iron: '#343A44', brass: '#C89B4B', cloth: '#6A2535', wax: '#EFE4CE', rune: '#00E5FF', flame: '#FF9E2C' },
    mossy_limestone:  { stone: '#8B8D82', trim: '#A6A79A', iron: '#3D423E', brass: '#B69452', cloth: '#3A5A46', wax: '#F2E8D5', rune: '#3FB950', flame: '#FF9E2C' },
    obsidian_sanctum: { stone: '#3A3E4A', trim: '#565C6D', iron: '#252932', brass: '#D4A24C', cloth: '#4C2042', wax: '#E8DEC8', rune: '#FF3B6B', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const vaultW = slabWidth * S;
  const vaultD = 0.78 * S;
  const vaultH = 0.44 * S;
  const wallThick = 0.085 * S;
  const plinthH = 0.095 * S;
  const plinthStepH = 0.055 * S;
  const plinthW = vaultW + 0.34 * S;
  const plinthD = vaultD + 0.28 * S;
  const plinthStepW = vaultW + 0.10 * S;
  const plinthStepD = vaultD + 0.09 * S;
  const vaultBaseY = plinthH + plinthStepH - 0.01 * S;
  const cavityFloorY = vaultBaseY + vaultH * 0.22;
  const slabW = vaultW + 0.08 * S;
  const slabD = vaultD + 0.08 * S;
  const lidH = 0.13 * S;
  const crownW = slabW - 0.16 * S;
  const crownD = slabD - 0.14 * S;
  const crownH = 0.046 * S;
  const crossH = 0.028 * S;
  const lidHingeY = vaultBaseY + vaultH;
  const lidHingeZ = -slabD * 0.5;
  const L = strictLayout({
    S, vaultW, vaultD, vaultH, wallThick,
    plinthH, plinthStepH, plinthW, plinthD, plinthStepW, plinthStepD,
    vaultBaseY, cavityFloorY, slabW, slabD, lidH, crownW, crownD, crownH, crossH,
    lidHingeY, lidHingeZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_crypt_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_crypt_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_crypt_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRune = makeMat('mat_crypt_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_crypt_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.12, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.45,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_basalt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
    if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
    if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
    if (matByName.mat_crypt_cloth) matByName.mat_crypt_cloth.color.set(p.cloth);
    if (matByName.mat_crypt_wax) matByName.mat_crypt_wax.color.set(p.wax);
    if (matByName.mat_crypt_rune) {
      matByName.mat_crypt_rune.color.set(rColor);
      setDayEmissive(matByName.mat_crypt_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_crypt_rune, rColor, 1.45);
    }
    if (matByName.mat_crypt_flame) {
      matByName.mat_crypt_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_crypt_flame, p.flame, 0.45);
      setNightEmissive(matByName.mat_crypt_flame, p.flame, 1.85);
    }
  });

  // 1. Stepped gothic plinth & hollow crypt vault
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth, 0.98));
  const plinthMesh = markNamedPart(makeMesh('crypt_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepD, 0.014 * S, 2, smooth, 0.96));
  const plinthStep = makeMesh('crypt_plinth_step', plinthStepGeo, matTrim);
  plinthStep.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const vaultGeo = makeRecessedPanel(L.vaultW, L.vaultH, L.vaultD, L.wallThick, L.vaultH * 0.78, 0.016 * S, { upAxis: '+y' });
  const vaultMesh = markNamedPart(makeMesh('crypt_vault', vaultGeo, matStone));
  vaultMesh.position.set(0, L.vaultBaseY + L.vaultH * 0.5, 0);
  animGroup.add(vaultMesh);
  vaultGeo.dispose();

  // 2. Corner gothic buttress piers & side iron rings
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.vaultH + 0.015 * S, 0.11 * S, 0.014 * S, 2, smooth, 0.88));
  const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.042 * S, 0.128 * S, 0.010 * S, 1, smooth, 0.85));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.vaultW * 0.5 - 0.025 * S);
      const bz = sz * (L.vaultD * 0.5 - 0.025 * S);
      const pier = makeMesh(`crypt_buttress_${bTag}`, buttressGeo, matTrim);
      pier.position.set(bx, L.vaultBaseY + L.vaultH * 0.5, bz);
      animGroup.add(pier);

      const cap = makeMesh(`crypt_buttress_cap_${bTag}`, buttressCapGeo, matStone);
      cap.position.set(bx, L.vaultBaseY + L.vaultH - 0.022 * S, bz);
      animGroup.add(cap);
    }

    const sTag = sx > 0 ? 'l' : 'r';
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.11 * S, 0.11 * S, 0.008 * S, 1, smooth));
    const sidePlate = makeMesh(`crypt_side_plate_${sTag}`, sidePlateGeo, matIron);
    sidePlate.position.set(sx * (L.vaultW * 0.5 + 0.008 * S), L.vaultBaseY + L.vaultH * 0.54, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const rRing = 0.056 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, 16);
    const sideRing = makeMesh(`crypt_side_ring_${sTag}`, ringGeo, matIron);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(sx * (L.vaultW * 0.5 + 0.024 * S), L.vaultBaseY + L.vaultH * 0.46, 0);
    animGroup.add(sideRing);
    ringGeo.dispose();
  }
  buttressGeo.dispose();
  buttressCapGeo.dispose();

  // 3. Front & back gothic pointed-arch blind tracery bays
  const archW = Math.min(0.24 * S, (L.vaultW - 0.30 * S) / 3.4);
  const archH = L.vaultH * 0.68;
  const archPts = [
    [-archW * 0.5, -archH * 0.5],
    [archW * 0.5, -archH * 0.5],
    [archW * 0.5, archH * 0.12],
    [archW * 0.28, archH * 0.36],
    [0, archH * 0.5],
    [-archW * 0.28, archH * 0.36],
    [-archW * 0.5, archH * 0.12]
  ];
  const archHole = [
    [-archW * 0.30, -archH * 0.36],
    [archW * 0.30, -archH * 0.36],
    [archW * 0.30, archH * 0.08],
    [0, archH * 0.32],
    [-archW * 0.30, archH * 0.08]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.028 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, holes: [archHole]
  }));
  const baySpan = (L.vaultW - 0.34 * S) * 0.34;
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [idx, bx] of [[-baySpan], [0], [baySpan]].map((v, i) => [i + 1, v[0]])) {
      const arch = makeMesh(`crypt_arch_${faceTag}_${idx}`, archGeo, matTrim);
      arch.position.set(bx, L.vaultBaseY + L.vaultH * 0.48, sz * (L.vaultD * 0.5 + 0.008 * S));
      animGroup.add(arch);
    }
  }
  archGeo.dispose();

  // Front central gothic seal & glowing rune crystal
  const sealPts = [
    [-0.085 * S, 0.065 * S], [0.085 * S, 0.065 * S], [0.072 * S, -0.055 * S],
    [0, -0.105 * S], [-0.072 * S, -0.055 * S]
  ];
  const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const sealMesh = markNamedPart(makeMesh('crypt_seal_frame', sealGeo, matBrass));
  sealMesh.position.set(0, L.vaultBaseY + L.vaultH * 0.72, L.vaultD * 0.5 + 0.014 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const rSealGem = 0.028 * S;
  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rSealGem, 0)));
  const sealGem = makeMesh('crypt_seal_gem', sealGemGeo, matRune, false);
  sealGem.position.set(0, L.vaultBaseY + L.vaultH * 0.72, L.vaultD * 0.5 + 0.032 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // Front plinth engraved epitaph decal
  const matEpitaphDecal = makeCanvasDecal('mat_crypt_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5D9BE';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.54, w - 76);
  }, { width: 512, height: 128, roughness: 0.76, metalness: 0.08 });
  mountSurfaceDecal('crypt_front_epitaph', plinthMesh, matEpitaphDecal, [0.42 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior funerary lining & grave relics (strictly below lidHingeY)
  const liningGeo = makeRoundedBox(L.vaultW - L.wallThick * 2.1, 0.048 * S, L.vaultD - L.wallThick * 2.1, 0.014 * S, 1, 2.2);
  const liningMesh = markNamedPart(makeMesh('crypt_lining', liningGeo, matCloth));
  liningMesh.position.set(0, L.cavityFloorY + 0.022 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const reliquaryBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.042 * S, 0.035 * S],
    [0.056 * S, 0.065 * S], [0.048 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const reliquaryBase = markNamedPart(makeMesh('crypt_relic_chalice', reliquaryBaseGeo, matBrass));
  reliquaryBase.position.set(0, L.cavityFloorY + 0.042 * S, 0);
  animGroup.add(reliquaryBase);
  reliquaryBaseGeo.dispose();

  const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const relicGem = makeMesh('crypt_relic_crystal', relicGemGeo, matRune, false);
  relicGem.scale.set(0.85, 1.35, 0.85);
  relicGem.position.set(0, L.cavityFloorY + 0.165 * S, 0);
  animGroup.add(relicGem);
  relicGemGeo.dispose();

  const rScroll = 0.028 * S;
  const scrollGeo = makeLatheProfile([
    [0, -0.14 * S], [rScroll, -0.14 * S], [rScroll * 1.15, -0.11 * S],
    [rScroll, 0.11 * S], [rScroll * 1.15, 0.14 * S], [0, 0.14 * S]
  ], 10);
  for (const [si, sx, sz, ry] of [[1, -0.28, 0.06, 0.25], [2, 0.26, -0.05, -0.32]]) {
    const scroll = makeMesh(`crypt_relic_scroll_${si}`, scrollGeo, matWax);
    scroll.rotation.set(Math.PI * 0.5, ry, Math.PI * 0.5);
    scroll.position.set(sx * S, L.cavityFloorY + 0.066 * S, sz * S);
    animGroup.add(scroll);
  }
  scrollGeo.dispose();

  // 5. Optional plinth candles (strictly clear of lid sweep arc)
  if (candleCount > 0) {
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.052 * S, 0.016 * S], [0.036 * S, 0.022 * S], [0, 0.014 * S]
    ], 12);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0.012 * S], [0.011 * S, 0.028 * S], [0.004 * S, 0.048 * S], [0, 0.056 * S]
    ], 10);

    const candleSpots = [
      { tag: 'fl', x: L.vaultW * 0.5 + 0.115 * S, z: L.vaultD * 0.5 + 0.075 * S, h: 0.155 * S },
      { tag: 'fr', x: -(L.vaultW * 0.5 + 0.115 * S), z: L.vaultD * 0.5 + 0.075 * S, h: 0.132 * S },
      { tag: 'ml', x: L.vaultW * 0.5 + 0.115 * S, z: -0.08 * S, h: 0.168 * S },
      { tag: 'mr', x: -(L.vaultW * 0.5 + 0.115 * S), z: -0.08 * S, h: 0.142 * S }
    ];
    for (let ci = 0; ci < Math.min(candleCount, candleSpots.length); ci++) {
      const sp = candleSpots[ci];
      const saucer = makeMesh(`crypt_candle_saucer_${sp.tag}`, saucerGeo, matIron);
      saucer.position.set(sp.x, L.plinthH - 0.006 * S, sp.z);
      animGroup.add(saucer);

      const rWax = 0.024 * S;
      const waxGeo = makeLatheProfile([
        [0, 0], [rWax * 1.12, 0], [rWax, sp.h * 0.45], [rWax * 0.94, sp.h * 0.92],
        [rWax * 0.72, sp.h], [0, sp.h * 0.95]
      ], 10);
      const tiltX = (rand() - 0.5) * 0.06;
      const tiltZ = (rand() - 0.5) * 0.06;
      const wax = makeMesh(`crypt_candle_wax_${sp.tag}`, waxGeo, matWax);
      wax.position.set(sp.x, L.plinthH + 0.006 * S, sp.z);
      wax.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(wax);
      waxGeo.dispose();

      const flame = makeMesh(`crypt_candle_flame_${sp.tag}`, flameGeo, matFlame, false);
      flame.position.set(sp.x - Math.sin(tiltZ) * sp.h, L.plinthH + 0.008 * S + sp.h, sp.z + Math.sin(tiltX) * sp.h);
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    flameGeo.dispose();
  }

  // 6. Articulated heavy gothic crypt slab lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.lidH, L.slabD, 0.022 * S, 2, smooth, 0.94));
  const slabMesh = markNamedPart(makeMesh('crypt_slab_lid', slabGeo, matStone));
  slabMesh.position.set(0, L.lidH * 0.5, L.slabD * 0.5);
  lidOffset.add(slabMesh);
  slabGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.014 * S, 2, smooth, 0.90));
  const crownMesh = markNamedPart(makeMesh('crypt_slab_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.lidH + L.crownH * 0.5 - 0.008 * S, L.slabD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Sculpted gothic floriated cross relief on top of slab crown
  const cArmX = Math.min(0.46 * S, L.crownW * 0.36);
  const cArmZ = Math.min(0.22 * S, L.crownD * 0.36);
  const cW = 0.056 * S;
  const crossPts = [
    [-cArmX, -cW], [-cW, -cW], [-cW, -cArmZ], [cW, -cArmZ],
    [cW, -cW], [cArmX, -cW], [cArmX, cW], [cW, cW],
    [cW, cArmZ], [-cW, cArmZ], [-cW, cW], [-cArmX, cW]
  ];
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, L.crossH, 0.007 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const crossMesh = markNamedPart(makeMesh('crypt_slab_cross', crossGeo, matBrass));
  crossMesh.position.set(0, L.lidH + L.crownH - 0.006 * S + L.crossH * 0.5, L.slabD * 0.5);
  lidOffset.add(crossMesh);
  crossGeo.dispose();

  // Forged iron corner clamps, rivets & rear hinge straps on slab lid
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.lidH + 0.016 * S, 0.105 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.slabW * 0.5 - 0.045 * S);
      const cz = L.slabD * 0.5 + sz * (L.slabD * 0.5 - 0.045 * S);
      const clampMesh = makeMesh(`crypt_lid_clamp_${cTag}`, clampGeo, matIron);
      clampMesh.position.set(cx, L.lidH * 0.5 + 0.004 * S, cz);
      lidOffset.add(clampMesh);

      const rivet = makeMesh(`crypt_lid_rivet_${cTag}`, rivetGeo, matBrass);
      rivet.position.set(cx, L.lidH + 0.014 * S, cz);
      lidOffset.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.16 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.slabW * 0.28], [2, L.slabW * 0.28]]) {
    const strap = makeMesh(`crypt_hinge_strap_${hIdx}`, strapGeo, matIron);
    strap.position.set(hx, L.lidH + 0.006 * S, 0.07 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.crownH + L.crossH - 0.006 * S, L.slabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crypt_body',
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