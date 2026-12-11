// Asset: wooden_masu_box_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese hinoki cypress masu sake box cup with arare-gumi finger joints, yakiin stamp, and optional mokkiri glass.

export const meta = {
  id: 'wooden_masu_box_cup',
  name: 'Wooden Masu Box Cup',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['masu', 'sake', 'cup', 'japanese', 'wood', 'hinoki', 'drink', 'food', 'pickup', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for hand pickup or izakaya tabletop placement',
    top_stack: 'Top rim center for stacking a sake glass, lid, or small garnish'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_cypress',
      options: ['hinoki_cypress', 'cedar_sugi', 'lacquer_urushi']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.35,
      max: 0.95,
      step: 0.05
    },
    hasSaltAndSaucer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlassOchoko: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Hinoki Sake Masu',
      values: { colorway: 'hinoki_cypress', accentColor: '', fillRatio: 0.78, hasSaltAndSaucer: true, hasGlassOchoko: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Cypress Cup',
      values: { colorway: 'cedar_sugi', accentColor: '', fillRatio: 0.45, hasSaltAndSaucer: false, hasGlassOchoko: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mokkiri Service',
      values: { colorway: 'lacquer_urushi', accentColor: '', fillRatio: 0.92, hasSaltAndSaucer: true, hasGlassOchoko: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Izakaya Lantern Pour',
      values: { colorway: 'hinoki_cypress', accentColor: '#FF9E2C', fillRatio: 0.85, hasSaltAndSaucer: true, hasGlassOchoko: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Mokkiri Glass Cup',
      values: { colorway: 'cedar_sugi', accentColor: '#F6E3BA', fillRatio: 0.70, hasSaltAndSaucer: false, hasGlassOchoko: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_tokkuri_flask',
    'lacquer_sushi_geta',
    'matcha_chawan_bowl',
    'bamboo_chopstick_rest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_cypress', 'cedar_sugi', 'lacquer_urushi'], 'hinoki_cypress');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.95, 0.78);
  const hasSaltAndSaucer = options.hasSaltAndSaucer !== undefined ? Boolean(options.hasSaltAndSaucer) : true;
  const hasGlassOchoko = options.hasGlassOchoko !== undefined ? Boolean(options.hasGlassOchoko) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasSaltAndSaucer, hasGlassOchoko, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    hinoki_cypress: {
      wood: '#DFB680',
      endgrain: '#B9874E',
      saucer: '#2E2623',
      saucerTrim: '#C93B4B',
      cord: '#C93B4B',
      brass: '#D4A24C',
      sake: '#F6E8C3',
      glow: '#FF9E2C',
      leaf: '#3B8C5A'
    },
    cedar_sugi: {
      wood: '#B07444',
      endgrain: '#7E4D28',
      saucer: '#3A281E',
      saucerTrim: '#D4A24C',
      cord: '#F2EFE6',
      brass: '#D4A24C',
      sake: '#F2DDA8',
      glow: '#FFAE42',
      leaf: '#2E6F40'
    },
    lacquer_urushi: {
      wood: '#8F2622',
      endgrain: '#261D1C',
      saucer: '#1E191A',
      saucerTrim: '#E6B84C',
      cord: '#E6B84C',
      brass: '#E6B84C',
      sake: '#FAF0D2',
      glow: '#FF9E2C',
      leaf: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_cypress;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boxW = 0.28 * S;
  const boxH = 0.21 * S;
  const wallT = 0.024 * S;
  const innerW = boxW - wallT * 2;
  const cavityDepth = boxH * 0.78;
  const saucerFootH = hasSaltAndSaucer ? 0.010 * S : 0;
  const saucerH = hasSaltAndSaucer ? 0.026 * S : 0;
  const saucerW = boxW + 0.11 * S;
  const masuBaseY = hasSaltAndSaucer ? (saucerFootH + saucerH * 0.64 - 0.002 * S) : 0;
  const masuTopY = masuBaseY + boxH;
  const cavityFloorY = masuTopY - cavityDepth;
  const rGlassBase = innerW * 0.23;
  const rGlassTop = innerW * 0.35;
  const glassH = boxH * 0.92;
  const rSalt = 0.020 * S;
  const rKnot = 0.018 * S;

  const L = strictLayout({
    S, boxW, boxH, wallT, innerW, cavityDepth,
    saucerFootH, saucerH, saucerW, masuBaseY, masuTopY, cavityFloorY,
    rGlassBase, rGlassTop, glassH, rSalt, rKnot
  });

  const woodRough = colorway === 'lacquer_urushi' ? 0.34 : 0.72;
  const matWood = makeMat('mat_masu_wood', 'wood_natural', {
    color: pal.wood,
    roughness: woodRough,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matEndgrain = makeMat('mat_masu_endgrain', 'wood_natural', {
    color: pal.endgrain,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matSaucer = makeMat('mat_masu_saucer', 'secondary_trim', {
    color: pal.saucer,
    roughness: 0.36,
    metalness: 0.06
  });
  const matSaucerTrim = makeMat('mat_masu_saucer_trim', 'secondary_trim', {
    color: pal.saucerTrim,
    roughness: 0.32,
    metalness: 0.14
  });
  const matCord = makeMat('mat_masu_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_masu_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSake = makeMat('mat_masu_sake', 'primary_surface', {
    color: pal.sake,
    roughness: 0.10,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.38 : 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matCharmGem = makeMat('mat_masu_charm_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matSalt = makeMat('mat_masu_salt', 'stone_mineral', {
    color: '#F7F8FA',
    roughness: 0.48,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_masu_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.56,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_masu_glass', 'glass_clear', {
    color: '#DFF4FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_cypress;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_masu_wood) {
      matByName.mat_masu_wood.color.set(p.wood);
      setBasePbr(matByName.mat_masu_wood, { roughness: applied.colorway === 'lacquer_urushi' ? 0.34 : 0.72 });
    }
    if (matByName.mat_masu_endgrain) matByName.mat_masu_endgrain.color.set(p.endgrain);
    if (matByName.mat_masu_saucer) matByName.mat_masu_saucer.color.set(p.saucer);
    if (matByName.mat_masu_saucer_trim) matByName.mat_masu_saucer_trim.color.set(p.saucerTrim);
    if (matByName.mat_masu_cord) matByName.mat_masu_cord.color.set(p.cord);
    if (matByName.mat_masu_brass) matByName.mat_masu_brass.color.set(p.brass);
    if (matByName.mat_masu_leaf) matByName.mat_masu_leaf.color.set(p.leaf);
    if (matByName.mat_masu_sake) {
      matByName.mat_masu_sake.color.set(p.sake);
      setDayEmissive(matByName.mat_masu_sake, gHex, 0.04);
      setNightEmissive(matByName.mat_masu_sake, gHex, 0.38);
    }
    if (matByName.mat_masu_charm_gem) {
      matByName.mat_masu_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_masu_charm_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_masu_charm_gem, gHex, 1.35);
    }
  });

  // Primary hollow wooden masu box body
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxW, L.wallT, L.cavityDepth, 0.008 * S, { upAxis: '+y' });
  const boxMesh = markNamedPart(makeMesh('masu_box_body', boxGeo, matWood));
  boxMesh.position.set(0, L.masuBaseY + L.boxH * 0.5, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  // Slightly inset base board to anchor the underside joinery
  const basePanelGeo = makeRoundedBox(L.boxW - 0.022 * S, 0.014 * S, L.boxW - 0.022 * S, 0.004 * S, 1, 2.4);
  const basePanel = markNamedPart(makeMesh('masu_base_panel', basePanelGeo, matEndgrain));
  basePanel.position.set(0, L.masuBaseY + 0.008 * S, 0);
  animGroup.add(basePanel);
  basePanelGeo.dispose();

  // Interlocking arare-gumi finger-joint corner tenons on all 4 vertical corners
  const tenonH = L.boxH * 0.22;
  const tenonXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, tenonH, L.wallT * 0.90, 0.003 * S, 1, 2.6));
  const tenonZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT * 0.90, tenonH, 0.014 * S, 0.003 * S, 1, 2.6));
  const corners = [
    ['fl', 1, 1],
    ['fr', -1, 1],
    ['bl', 1, -1],
    ['br', -1, -1]
  ];
  for (const [cTag, sx, sz] of corners) {
    for (let k = 0; k < 3; k++) {
      const ty = L.masuBaseY + L.boxH * (0.18 + k * 0.31);
      if (k === 1) {
        const tz = makeMesh(`masu_tenon_${cTag}_${k + 1}`, tenonZGeo, matEndgrain);
        tz.position.set(sx * (L.boxW * 0.5 - L.wallT * 0.52), ty, sz * (L.boxW * 0.5 + 0.002 * S));
        animGroup.add(tz);
      } else {
        const tx = makeMesh(`masu_tenon_${cTag}_${k + 1}`, tenonXGeo, matEndgrain);
        tx.position.set(sx * (L.boxW * 0.5 + 0.002 * S), ty, sz * (L.boxW * 0.5 - L.wallT * 0.52));
        animGroup.add(tx);
      }
    }
  }
  tenonXGeo.dispose();
  tenonZGeo.dispose();

  // Sake liquid inside the hollow masu cavity (opaque glossy for zero glTF sort flicker)
  const liqH = Math.max(0.020 * S, (L.cavityDepth - 0.014 * S) * fillRatio);
  const liqTopY = L.cavityFloorY + liqH;
  const liqW = L.innerW - 0.008 * S;
  const sakeGeo = makeRoundedBox(liqW, liqH, liqW, 0.008 * S, 1, 2.4);
  const sakeMesh = markNamedPart(makeMesh('masu_sake_liquid', sakeGeo, matSake, false));
  sakeMesh.position.set(0, L.cavityFloorY + liqH * 0.5, 0);
  animGroup.add(sakeMesh);
  sakeGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(liqW * 0.30, 0.0038 * S, 8, 20);
  const meniscus = makeMesh('masu_sake_meniscus', meniscusGeo, matSake, false);
  meniscus.rotation.x = Math.PI * 0.5;
  meniscus.scale.set(1, 1, 0.35);
  meniscus.position.set(0, liqTopY + 0.001 * S, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const bubbleOffsets = hasGlassOchoko
    ? [[1, 0.072, 0.068, 0.85], [2, -0.070, 0.062, 0.75], [3, 0.066, -0.072, 0.90]]
    : [[1, 0.036, 0.028, 1.0], [2, -0.042, -0.020, 0.85], [3, 0.018, -0.044, 0.72]];
  for (const [bi, bx, bz, bs] of bubbleOffsets) {
    const bub = makeMesh(`masu_sake_bubble_${bi}`, bubbleGeo, matSake, false);
    bub.position.set(bx * S, liqTopY - 0.001 * S, bz * S);
    bub.scale.set(bs, bs * 0.55, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // Celebratory mizuhiki braided waist cord with asymmetric front-left knot & charm
  const cordY = L.masuBaseY + L.boxH * 0.33;
  const ch = L.boxW * 0.5 + 0.011 * S;
  const cordPts = [
    [-ch, cordY, ch], [0, cordY, ch + 0.002 * S], [ch, cordY, ch],
    [ch + 0.002 * S, cordY, 0], [ch, cordY, -ch], [0, cordY, -ch - 0.002 * S],
    [-ch, cordY, -ch], [-ch - 0.002 * S, cordY, 0]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 32, 8, { closed: true, profile: 'strap', aspect: 1.4 });
  const cordMesh = markNamedPart(makeMesh('masu_mizuhiki_band', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const knotX = -L.boxW * 0.30;
  const knotZ = L.boxW * 0.5 + 0.015 * S;
  const knotGeo = new THREE.TorusGeometry(L.rKnot, 0.0065 * S, 8, 16);
  const knotMesh = markNamedPart(makeMesh('masu_mizuhiki_knot', knotGeo, matCord));
  knotMesh.position.set(knotX, cordY, knotZ);
  knotMesh.rotation.set(0.12, -0.18, 0.25);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const [ti, dx, dz] of [[1, -0.022, 0.008], [2, 0.018, 0.006]]) {
    const tailPts = [
      [knotX, cordY - 0.006 * S, knotZ],
      [knotX + dx * 0.65 * S, cordY - 0.026 * S, knotZ + dz * S],
      [knotX + dx * S, cordY - 0.048 * S, knotZ + dz * 1.4 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.0055 * S, 0.0045 * S, 0.0028 * S], 8, 6);
    animGroup.add(makeMesh(`masu_mizuhiki_tail_${ti}`, tailGeo, matCord));
    tailGeo.dispose();
  }

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const charmMesh = markNamedPart(makeMesh('masu_charm_gem', charmGeo, matCharmGem, false));
  charmMesh.position.set(knotX, cordY, knotZ + 0.008 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // Branded yakiin wood-burned front crest & back artisan mark
  const matFrontYakiin = makeCanvasDecal('mat_masu_yakiin_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.43;
    ctx2d.fillStyle = 'rgba(62, 34, 16, 0.14)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#4A2511';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2511';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.52, cy + r * 0.24);
    ctx2d.lineTo(cx, cy - r * 0.42);
    ctx2d.lineTo(cx + r * 0.52, cy + r * 0.24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E8C693';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.18, cy - r * 0.16);
    ctx2d.lineTo(cx, cy - r * 0.40);
    ctx2d.lineTo(cx + r * 0.18, cy - r * 0.16);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#4A2511';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASU', cx, cy + r * 0.48, r * 1.15);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('masu_front_yakiin', boxMesh, matFrontYakiin, [0.112 * S, 0.112 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0.012 * S, 0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackMark = makeCanvasDecal('mat_masu_yakiin_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.40;
    ctx2d.strokeStyle = '#5B2E16';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5B2E16';
    ctx2d.fillRect(cx - r * 0.36, cy - r * 0.36, r * 0.72, r * 0.72);
    ctx2d.fillStyle = '#E5C392';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('180', cx, cy + 2, r * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('masu_back_mark', boxMesh, matBackMark, [0.078 * S, 0.078 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Structure knob 1: lacquered coaster saucer, corner sea-salt pinch, and sasa bamboo leaf
  if (hasSaltAndSaucer) {
    const saucerGeo = makeRecessedPanel(L.saucerW, L.saucerH, L.saucerW, 0.024 * S, L.saucerH * 0.36, 0.006 * S, { upAxis: '+y' });
    const saucerMesh = markNamedPart(makeMesh('masu_lacquer_saucer', saucerGeo, matSaucer));
    saucerMesh.position.set(0, L.saucerFootH + L.saucerH * 0.5, 0);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const rimTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saucerW + 0.008 * S, 0.007 * S, L.saucerW + 0.008 * S, 0.003 * S, 1, 2.6));
    const rimTrim = makeMesh('masu_saucer_rim_trim', rimTrimGeo, matSaucerTrim);
    rimTrim.position.set(0, L.saucerFootH + L.saucerH - 0.005 * S, 0);
    animGroup.add(rimTrim);
    rimTrimGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, L.saucerFootH + 0.004 * S, 0.052 * S, 0.004 * S, 1, 2.5);
    for (const [fi, fx, fz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
      const sf = makeMesh(`masu_saucer_foot_${fi}`, footGeo, matSaucer);
      sf.position.set(fx * (L.saucerW * 0.36), L.saucerFootH * 0.5 + 0.001 * S, fz * (L.saucerW * 0.36));
      animGroup.add(sf);
    }
    footGeo.dispose();

    // Traditional pinch of coarse sea salt on the front-right rim corner
    const saltX = -(L.boxW * 0.5 - L.wallT * 0.52);
    const saltZ = L.boxW * 0.5 - L.wallT * 0.52;
    const saltMoundGeo = makeSmoothBlob(L.rSalt, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05, seed: 13
    });
    const saltMound = markNamedPart(makeMesh('masu_corner_salt', saltMoundGeo, matSalt));
    saltMound.position.set(saltX, L.masuTopY + L.rSalt * 0.28, saltZ);
    animGroup.add(saltMound);
    saltMoundGeo.dispose();

    const grainGeo = makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0));
    for (let gi = 0; gi < 4; gi++) {
      const ang = gi * 1.55 + 0.4;
      const gMesh = makeMesh(`masu_salt_grain_${gi + 1}`, grainGeo, matSalt);
      gMesh.position.set(
        saltX + Math.cos(ang) * 0.011 * S,
        L.masuTopY + 0.005 * S + (gi % 2) * 0.004 * S,
        saltZ + Math.sin(ang) * 0.011 * S
      );
      gMesh.rotation.set(rand() * 0.8, rand() * 1.2, rand() * 0.8);
      animGroup.add(gMesh);
    }
    grainGeo.dispose();

    // Sasa bamboo leaf tucked diagonally on the front-left saucer deck
    const leafGeo = makeCurvedPatch(0.11 * S, 0.044 * S, 0.004 * S, 0.010 * S, 0.006 * S, { segX: 8, segY: 4, oval: 0.92 });
    const leafMesh = markNamedPart(makeMesh('masu_bamboo_leaf', leafGeo, matLeaf));
    leafMesh.rotation.set(-Math.PI * 0.5 + 0.08, 0.68, 0.05);
    leafMesh.position.set(L.boxW * 0.44, L.masuBaseY + 0.007 * S, L.boxW * 0.40);
    animGroup.add(leafMesh);
    leafGeo.dispose();
  }

  // Structure knob 2: optional mokkiri inner glass ochoko cup filled to the brim
  if (hasGlassOchoko) {
    const glassGeo = makeLatheProfile([
      [0, L.cavityFloorY],
      [L.rGlassBase, L.cavityFloorY],
      [L.rGlassBase * 1.06, L.cavityFloorY + 0.022 * S],
      [L.rGlassTop, L.cavityFloorY + L.glassH],
      [L.rGlassTop * 0.90, L.cavityFloorY + L.glassH],
      [L.rGlassBase * 0.88, L.cavityFloorY + 0.016 * S],
      [0, L.cavityFloorY + 0.016 * S]
    ], 20);
    const glassMesh = markNamedPart(makeMesh('masu_mokkiri_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const gLiqTopY = L.cavityFloorY + L.glassH * 0.91;
    const gLiqGeo = makeLatheProfile([
      [0, L.cavityFloorY + 0.018 * S],
      [L.rGlassBase * 0.84, L.cavityFloorY + 0.018 * S],
      [L.rGlassTop * 0.86, gLiqTopY],
      [0, gLiqTopY]
    ], 18);
    const gLiqMesh = markNamedPart(makeMesh('masu_mokkiri_sake', gLiqGeo, matSake, false));
    animGroup.add(gLiqMesh);
    gLiqGeo.dispose();

    const goldRimGeo = new THREE.TorusGeometry(L.rGlassTop * 0.95, 0.0038 * S, 8, 22);
    const goldRim = makeMesh('masu_mokkiri_gold_rim', goldRimGeo, matBrass);
    goldRim.rotation.x = Math.PI * 0.5;
    goldRim.position.set(0, L.cavityFloorY + L.glassH, 0);
    animGroup.add(goldRim);
    goldRimGeo.dispose();

    const glassFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rGlassBase * 0.80, L.cavityFloorY],
      [L.rGlassBase * 1.08, L.cavityFloorY],
      [L.rGlassBase * 1.08, L.cavityFloorY + 0.014 * S],
      [L.rGlassBase * 0.80, L.cavityFloorY + 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('masu_mokkiri_foot_ring', glassFootGeo, matBrass));
    glassFootGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.masuBaseY + L.boxH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, hasGlassOchoko ? (L.cavityFloorY + L.glassH) : L.masuTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_masu_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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