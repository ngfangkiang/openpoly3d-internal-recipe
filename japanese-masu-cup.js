// Asset: japanese_masu_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow hinoki/lacquer masu sake cup with interlocking arare-gumi tenons, yakiin stamp, optional mokkiri ochoko glass & corner sea-salt coaster.

export const meta = {
  id: 'japanese_masu_cup',
  name: 'Japanese Masu Sake Cup',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['masu', 'sake', 'japanese', 'cup', 'food', 'drink', 'izakaya', 'culinary', 'vinyl_chibi'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or serving the masu sake cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_cypress',
      options: ['hinoki_cypress', 'vermilion_lacquer', 'charred_cedar']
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
      max: 0.90,
      step: 0.05
    },
    hasOchokoGlass: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSaltAndCoaster: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hinoki Mokkiri Masu',
      values: { colorway: 'hinoki_cypress', accentColor: '', fillRatio: 0.78, hasOchokoGlass: true, hasSaltAndCoaster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Bare Hinoki',
      values: { colorway: 'hinoki_cypress', accentColor: '', fillRatio: 0.45, hasOchokoGlass: false, hasSaltAndCoaster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Festive Vermilion Lacquer',
      values: { colorway: 'vermilion_lacquer', accentColor: '', fillRatio: 0.90, hasOchokoGlass: true, hasSaltAndCoaster: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Lantern Cedar',
      values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', fillRatio: 0.82, hasOchokoGlass: true, hasSaltAndCoaster: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Traditional Salt-Rim Masu',
      values: { colorway: 'vermilion_lacquer', accentColor: '#E6B84C', fillRatio: 0.65, hasOchokoGlass: false, hasSaltAndCoaster: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_tokkuri_flask',
    'lacquered_sushi_tray',
    'matcha_tea_bowl',
    'bamboo_sake_carafe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_cypress', 'vermilion_lacquer', 'charred_cedar'], 'hinoki_cypress');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.78);
  const hasOchokoGlass = options.hasOchokoGlass !== undefined ? Boolean(options.hasOchokoGlass) : true;
  const hasSaltAndCoaster = options.hasSaltAndCoaster !== undefined ? Boolean(options.hasSaltAndCoaster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasOchokoGlass, hasSaltAndCoaster, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    hinoki_cypress:    { wood: '#DFB988', endGrain: '#B98852', inner: '#D5AC78', cord: '#C93B4B', coaster: '#2F343D', gold: '#E6B84C', sake: '#F5E7C4', glow: '#FF9E2C', woodRough: 0.74 },
    vermilion_lacquer: { wood: '#B8322A', endGrain: '#8C221C', inner: '#D4A874', cord: '#F5E8D0', coaster: '#24272E', gold: '#F0C450', sake: '#F7EBD0', glow: '#FFB84D', woodRough: 0.36 },
    charred_cedar:     { wood: '#4D382B', endGrain: '#36261D', inner: '#8C6643', cord: '#D4A24C', coaster: '#262A32', gold: '#E0AC48', sake: '#EFE0BC', glow: '#FF9E2C', woodRough: 0.78 }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_cypress;
  const goldHex = resolveHex(accentColor, pal.gold);
  const glowHex = resolveHex(accentColor, pal.glow);

  const coasterH = hasSaltAndCoaster ? 0.026 * S : 0;
  const coasterW = 0.42 * S;
  const baseFootH = 0.012 * S;
  const boxW = 0.32 * S;
  const boxH = 0.21 * S;
  const wallT = 0.036 * S;
  const cavityW = boxW - wallT * 2;
  const cavityD = boxH * 0.76;
  const masuBotY = coasterH > 0 ? coasterH - 0.004 * S : 0;
  const masuBodyCenterY = masuBotY + baseFootH + boxH * 0.5;
  const masuTopY = masuBotY + baseFootH + boxH;
  const floorTopY = masuTopY - cavityD;
  const liqBotY = floorTopY + 0.008 * S;
  const liqTopY = liqBotY + (cavityD - 0.022 * S) * fillRatio;
  const rOchokoBase = cavityW * 0.22;
  const rOchokoRim = cavityW * 0.34;
  const ochokoH = 0.24 * S;
  const rSalt = 0.028 * S;

  const L = strictLayout({
    S, coasterH, coasterW, baseFootH, boxW, boxH, wallT, cavityW, cavityD,
    masuBotY, masuBodyCenterY, masuTopY, floorTopY, liqBotY, liqTopY,
    rOchokoBase, rOchokoRim, ochokoH, rSalt
  });

  const matWood = makeMat('mat_masu_wood', 'wood_natural', {
    color: pal.wood, roughness: pal.woodRough, metalness: 0.02, aoMode: 'warm'
  });
  const matWoodEnd = makeMat('mat_masu_endgrain', 'wood_natural', {
    color: pal.endGrain, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
  });
  const matInner = makeMat('mat_masu_inner', 'wood_natural', {
    color: pal.inner, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
  });
  const matSake = makeMat('mat_masu_sake', 'emissive_core', {
    color: pal.sake, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matGold = makeMat('mat_masu_gold', 'metal_hardware', {
    color: goldHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_ochoko_glass', 'glass_clear', {
    color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matCoaster = makeMat('mat_masu_coaster', 'secondary_trim', {
    color: pal.coaster, roughness: 0.44, metalness: 0.06, aoMode: 'cool'
  });
  const matCord = makeMat('mat_mizuhiki_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matSalt = makeMat('mat_sea_salt', 'stone_mineral', {
    color: '#F7F5EE', roughness: 0.88, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_cypress;
    const gHex = rHex(applied.accentColor, p.gold);
    const glHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_masu_wood) {
      matByName.mat_masu_wood.color.set(p.wood);
      setBasePbr(matByName.mat_masu_wood, { roughness: p.woodRough });
    }
    if (matByName.mat_masu_endgrain) matByName.mat_masu_endgrain.color.set(p.endGrain);
    if (matByName.mat_masu_inner) matByName.mat_masu_inner.color.set(p.inner);
    if (matByName.mat_masu_coaster) matByName.mat_masu_coaster.color.set(p.coaster);
    if (matByName.mat_mizuhiki_cord) matByName.mat_mizuhiki_cord.color.set(p.cord);
    if (matByName.mat_masu_gold) {
      matByName.mat_masu_gold.color.set(gHex);
      setDayEmissive(matByName.mat_masu_gold, '#000000', 0.0);
      setNightEmissive(matByName.mat_masu_gold, glHex, 0.35);
    }
    if (matByName.mat_masu_sake) {
      matByName.mat_masu_sake.color.set(p.sake);
      setDayEmissive(matByName.mat_masu_sake, glHex, 0.04);
      setNightEmissive(matByName.mat_masu_sake, glHex, 0.42);
    }
  });

  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxW, L.wallT, L.cavityD, 0.008 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('masu_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.masuBodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeRoundedBox(L.boxW - 0.022 * S, L.baseFootH + 0.008 * S, L.boxW - 0.022 * S, 0.005 * S, 2, 2.5);
  const footMesh = markNamedPart(makeMesh('masu_base_plinth', footGeo, matWoodEnd));
  footMesh.position.set(0, L.masuBotY + (L.baseFootH + 0.008 * S) * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const floorGeo = makeRoundedBox(L.cavityW - 0.014 * S, 0.012 * S, L.cavityW - 0.014 * S, 0.004 * S, 1, 2.4);
  const floorMesh = makeMesh('masu_inner_floor', floorGeo, matInner);
  floorMesh.position.set(0, L.floorTopY + 0.004 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const tenonH = (L.boxH - 0.026 * S) / 4;
  const tenonW = L.wallT * 0.84;
  const tenonD = 0.016 * S;
  const tenonGeoX = bakeConvexEdgeHighlight(makeRoundedBox(tenonD, tenonH * 0.88, tenonW, 0.003 * S, 1, 2.8));
  const tenonGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(tenonW, tenonH * 0.88, tenonD, 0.003 * S, 1, 2.8));
  const halfBox = L.boxW * 0.5;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      for (let t = 0; t < 3; t++) {
        const yPos = L.masuBotY + L.baseFootH + 0.026 * S + (t + 0.5) * tenonH * 1.12;
        const isZFace = (t % 2 === 0);
        const tenon = makeMesh(`masu_tenon_${cTag}_${t + 1}`, isZFace ? tenonGeoZ : tenonGeoX, matWoodEnd);
        if (isZFace) {
          tenon.position.set(sx * (halfBox - tenonW * 0.52), yPos, sz * (halfBox - tenonD * 0.25));
        } else {
          tenon.position.set(sx * (halfBox - tenonD * 0.25), yPos, sz * (halfBox - tenonW * 0.52));
        }
        animGroup.add(tenon);
      }
    }
  }
  tenonGeoX.dispose();
  tenonGeoZ.dispose();

  const liqH = Math.max(0.022 * S, L.liqTopY - L.liqBotY);
  const sakeGeo = makeRoundedBox(L.cavityW - 0.010 * S, liqH, L.cavityW - 0.010 * S, 0.008 * S, 2, 2.4);
  const sakeMesh = markNamedPart(makeMesh('masu_sake_liquid', sakeGeo, matSake, false));
  sakeMesh.position.set(0, L.liqBotY + liqH * 0.5, 0);
  animGroup.add(sakeMesh);
  sakeGeo.dispose();

  const flakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.004 * S, 0.014 * S, 0.002 * S, 1, 2.2));
  const flakeCoords = hasOchokoGlass
    ? [[1, -0.095, 0.088], [2, 0.092, -0.086], [3, -0.088, -0.090]]
    : [[1, -0.045, 0.032], [2, 0.052, -0.026], [3, -0.012, -0.054]];
  for (const [fi, fx, fz] of flakeCoords) {
    const flake = makeMesh(`masu_gold_flake_${fi}`, flakeGeo, matGold, false);
    flake.position.set(fx * S, L.liqTopY + 0.0015 * S, fz * S);
    flake.rotation.y = (fi * 1.15) + (rand() - 0.5) * 0.4;
    animGroup.add(flake);
  }
  flakeGeo.dispose();

  const matFrontYakiin = makeCanvasDecal('mat_masu_yakiin_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3D2212';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);
    ctx2d.fillStyle = '#3D2212';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.32, h * 0.50);
    ctx2d.lineTo(w * 0.68, h * 0.50);
    ctx2d.stroke();
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('酒', w * 0.5, h * 0.72, w - 96);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, alphaTest: 0.15 });
  mountSurfaceDecal('masu_yakiin_front', bodyMesh, matFrontYakiin, [0.115 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_masu_yakiin_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2B18';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('枡', w * 0.5, h * 0.52, w - 52);
  }, { width: 128, height: 128, roughness: 0.80, metalness: 0.02, alphaTest: 0.15 });
  mountSurfaceDecal('masu_yakiin_back', bodyMesh, matBackStamp, [0.068 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0.045 * S, 0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasOchokoGlass) {
    const ochokoBotY = L.floorTopY + 0.006 * S;
    const ochokoTopY = ochokoBotY + L.ochokoH;

    const glassGeo = makeLatheProfile([
      [0, ochokoBotY],
      [L.rOchokoBase * 0.92, ochokoBotY],
      [L.rOchokoBase, ochokoBotY + 0.026 * S],
      [L.rOchokoBase * 1.18, ochokoBotY + L.ochokoH * 0.35],
      [L.rOchokoRim * 0.94, ochokoBotY + L.ochokoH * 0.78],
      [L.rOchokoRim, ochokoTopY],
      [L.rOchokoRim * 0.88, ochokoTopY],
      [L.rOchokoBase * 0.82, ochokoBotY + 0.026 * S],
      [0, ochokoBotY + 0.022 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('ochoko_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const innerSakeBotY = ochokoBotY + 0.024 * S;
    const innerSakeTopY = ochokoTopY - 0.004 * S;
    const innerSakeGeo = makeLatheProfile([
      [0, innerSakeBotY],
      [L.rOchokoBase * 0.78, innerSakeBotY],
      [L.rOchokoBase * 1.06, ochokoBotY + L.ochokoH * 0.42],
      [L.rOchokoRim * 0.86, innerSakeTopY - 0.008 * S],
      [L.rOchokoRim * 0.76, innerSakeTopY + 0.005 * S],
      [0, innerSakeTopY + 0.009 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('ochoko_inner_sake', innerSakeGeo, matSake, false)));
    innerSakeGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rOchokoRim * 0.90, ochokoTopY - 0.012 * S],
      [L.rOchokoRim * 1.03, ochokoTopY - 0.010 * S],
      [L.rOchokoRim * 1.03, ochokoTopY + 0.003 * S],
      [L.rOchokoRim * 0.88, ochokoTopY + 0.003 * S]
    ], 20));
    animGroup.add(makeMesh('ochoko_gold_rim', rimBandGeo, matGold));
    rimBandGeo.dispose();

    const baseBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rOchokoBase * 0.94, ochokoBotY + 0.008 * S],
      [L.rOchokoBase * 1.08, ochokoBotY + 0.012 * S],
      [L.rOchokoBase * 1.08, ochokoBotY + 0.028 * S],
      [L.rOchokoBase * 0.96, ochokoBotY + 0.030 * S]
    ], 16));
    animGroup.add(makeMesh('ochoko_base_ring', baseBandGeo, matGold));
    baseBandGeo.dispose();
  }

  if (hasSaltAndCoaster) {
    const coasterGeo = makeRoundedBox(L.coasterW, L.coasterH, L.coasterW, 0.010 * S, 2, 2.5);
    const coasterMesh = markNamedPart(makeMesh('masu_coaster_tray', coasterGeo, matCoaster));
    coasterMesh.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const trimR = L.coasterW * 0.5 - 0.018 * S;
    const trimY = L.coasterH + 0.002 * S;
    const trimPts = [
      [-trimR, trimY, -trimR], [trimR, trimY, -trimR],
      [trimR, trimY, trimR], [-trimR, trimY, trimR]
    ];
    const trimGeo = makeTaperedTube(trimPts, 0.0045 * S, 24, 6, { closed: true, profile: 'strap' });
    animGroup.add(makeMesh('masu_coaster_trim', trimGeo, matGold));
    trimGeo.dispose();

    const saltGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rSalt, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.68, scaleZ: 1.05, seed: 19
    })));
    const rimCornerX = -halfBox + L.wallT * 0.52;
    const rimCornerZ = halfBox - L.wallT * 0.52;
    const saltMesh = markNamedPart(makeMesh('masu_corner_salt', saltGeo, matSalt));
    saltMesh.position.set(rimCornerX, L.masuTopY + L.rSalt * 0.42, rimCornerZ);
    saltMesh.rotation.y = 0.45 + (rand() - 0.5) * 0.25;
    animGroup.add(saltMesh);
    saltGeo.dispose();

    const grainGeo = makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0));
    for (const [gi, gx, gz] of [[1, -0.022, 0.016], [2, 0.018, -0.020]]) {
      const grain = makeMesh(`masu_salt_grain_${gi}`, grainGeo, matSalt);
      grain.position.set(rimCornerX + gx * S, L.masuTopY + 0.003 * S, rimCornerZ + gz * S);
      grain.rotation.set(0.4 * gi, 0.8 * gi, 0.3 * gi);
      animGroup.add(grain);
    }
    grainGeo.dispose();

    const cordY = L.masuBotY + L.baseFootH + L.boxH * 0.22;
    const cordHalf = halfBox + 0.012 * S;
    const cordPts = [
      [-cordHalf, cordY, -cordHalf], [cordHalf, cordY, -cordHalf],
      [cordHalf, cordY, cordHalf], [-cordHalf, cordY, cordHalf]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 28, 8, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('masu_mizuhiki_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const knotX = halfBox * 0.54;
    const knotZ = cordHalf + 0.006 * S;
    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.007 * S, 2, 2.3));
    const knotMesh = makeMesh('masu_mizuhiki_knot', knotGeo, matGold);
    knotMesh.position.set(knotX, cordY, knotZ);
    knotMesh.rotation.z = 0.14;
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const [ti, sx] of [[1, -1], [2, 1]]) {
      const tailGeo = makeTaperedTube([
        [knotX, cordY, knotZ],
        [knotX + sx * 0.022 * S, cordY - 0.018 * S, knotZ + 0.008 * S],
        [knotX + sx * 0.038 * S, cordY - 0.042 * S, knotZ + 0.005 * S]
      ], [0.0055 * S, 0.0045 * S, 0.0025 * S], 8, 6, { profile: 'ribbon', aspect: 1.4 });
      animGroup.add(makeMesh(`masu_mizuhiki_tail_${ti}`, tailGeo, matCord));
      tailGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.masuBodyCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_masu_cup',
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