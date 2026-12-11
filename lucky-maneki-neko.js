// Asset: lucky_maneki_neko | Pack: holiday | OpenPoly3D V1.0 Recipe
// Seated ceramic Maneki Neko figurine on a lacquered fortune-drawer plinth with articulated beckoning paw, zabuton cushion & blessing lanterns.

export const meta = {
  id: 'lucky_maneki_neko',
  name: 'Lucky Maneki Neko',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'night_glow'],
  sceneTags: ['holiday', 'lucky', 'maneki_neko', 'cat', 'japanese', 'shrine', 'fortune', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding lacquer fortune drawer for coins, charms, or small pickups',
    top_stack: 'Crown of the cat head for stacking mini hats, mikan oranges, or status VFX',
    slot_1: 'Front offering spot on the plinth edge for incense, tea cups, or coin offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_calico',
      options: ['classic_calico', 'imperial_gold', 'sakura_blush', 'obsidian_ward']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasShrineBase: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Calico Shrine Neko',
      values: { colorway: 'classic_calico', accentColor: '', plumpness: 1.0, hasShrineBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Neko',
      values: { colorway: 'sakura_blush', accentColor: '', plumpness: 0.85, hasShrineBase: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Gold Neko',
      values: { colorway: 'imperial_gold', accentColor: '', plumpness: 1.15, hasShrineBase: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Lantern Fortune Neko',
      values: { colorway: 'obsidian_ward', accentColor: '#FF9E2C', plumpness: 1.05, hasShrineBase: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Tabletop Gold Neko',
      values: { colorway: 'imperial_gold', accentColor: '#FF3B6B', plumpness: 1.20, hasShrineBase: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'daruma_wishing_doll',
    'paper_chochin_lantern',
    'wooden_ema_plaque_stand',
    'ceramic_tea_offering_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_calico', 'imperial_gold', 'sakura_blush', 'obsidian_ward'], 'classic_calico');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plumpness = clamp(options.plumpness, 0.85, 1.20, 1.0);
  const hasShrineBase = options.hasShrineBase !== undefined ? Boolean(options.hasShrineBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plumpness, hasShrineBase, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_calico: {
      ceramic: '#FAF5EB', spotA: '#E5853B', spotB: '#2E323C', silk: '#C93B4B',
      wood: '#5A3122', gold: '#E6B545', blush: '#F4979C', glow: '#FF9E2C', iris: '#4A2A18'
    },
    imperial_gold: {
      ceramic: '#E8B948', spotA: '#D49A2A', spotB: '#A82838', silk: '#A82838',
      wood: '#3E2219', gold: '#FFD25A', blush: '#F08C8C', glow: '#FFB833', iris: '#3A1E10'
    },
    sakura_blush: {
      ceramic: '#F8DCE4', spotA: '#E89AB0', spotB: '#C25B7C', silk: '#9E3B63',
      wood: '#6E4736', gold: '#E6B27A', blush: '#FF8AA0', glow: '#FF6B9E', iris: '#5A2D42'
    },
    obsidian_ward: {
      ceramic: '#2D313B', spotA: '#D4A24C', spotB: '#484E5E', silk: '#C93B4B',
      wood: '#2A1D19', gold: '#F0C04A', blush: '#E07A82', glow: '#FF9E2C', iris: '#D49A2A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_calico;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const P = plumpness;
  const footH = 0.022 * S;
  const plinthW = 0.44 * S;
  const plinthD = 0.42 * S;
  const plinthBodyH = 0.072 * S;
  const plinthTopY = footH + plinthBodyH;
  const cushionW = 0.35 * S;
  const cushionD = 0.33 * S;
  const cushionH = 0.064 * S;
  const catBaseY = hasShrineBase ? (plinthTopY + cushionH - 0.014 * S) : (plinthTopY - 0.004 * S);
  const bodyH = 0.285 * S;
  const neckY = catBaseY + bodyH - 0.016 * S;
  const headH = 0.215 * S;
  const headCenterY = neckY + headH * 0.44;
  const headTopY = headCenterY + headH * 0.50;
  const shoulderY = catBaseY + bodyH * 0.72;
  const pawPivotX = 0.112 * S * P;
  const rBell = 0.026 * S;
  const rEye = 0.022 * S;
  const rLantern = 0.036 * S;

  const L = strictLayout({
    S, P, footH, plinthW, plinthD, plinthBodyH, plinthTopY,
    cushionW, cushionD, cushionH, catBaseY, bodyH, neckY,
    headH, headCenterY, headTopY, shoulderY, pawPivotX,
    rBell, rEye, rLantern, hasShrineBase
  });

  const matCeramic = makeMat('mat_neko_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.26, metalness: 0.04, clearcoat: 0.62, clearcoatRoughness: 0.14
  });
  const matSpotA = makeMat('mat_neko_spot_a', 'secondary_trim', {
    color: pal.spotA, roughness: 0.28, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.16
  });
  const matSpotB = makeMat('mat_neko_spot_b', 'secondary_trim', {
    color: pal.spotB, roughness: 0.30, metalness: 0.05, clearcoat: 0.50, clearcoatRoughness: 0.18
  });
  const matSilk = makeMat('mat_neko_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_neko_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_neko_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.52, metalness: 0.02
  });
  const matInk = makeMat('mat_neko_ink', 'secondary_trim', {
    color: '#23262E', roughness: 0.36, metalness: 0.06
  });
  const matGlow = makeMat('mat_neko_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matKobanDecal = makeCanvasDecal('mat_koban_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B545';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6818';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF0B8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#3B2310';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const chars = ['千', '万', '両'];
    for (let i = 0; i < chars.length; i++) {
      ctx2d.fillText(chars[i], w * 0.5, h * (0.26 + i * 0.24), w - 64);
    }
  }, {
    width: 192, height: 288, roughness: 0.28, metalness: 0.42,
    dayEmissive: '#3B2310', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_calico;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_neko_ceramic) matByName.mat_neko_ceramic.color.set(p.ceramic);
    if (matByName.mat_neko_spot_a) matByName.mat_neko_spot_a.color.set(p.spotA);
    if (matByName.mat_neko_spot_b) matByName.mat_neko_spot_b.color.set(p.spotB);
    if (matByName.mat_neko_silk) matByName.mat_neko_silk.color.set(p.silk);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_neko_gold) matByName.mat_neko_gold.color.set(p.gold);
    if (matByName.mat_neko_blush) matByName.mat_neko_blush.color.set(p.blush);
    if (matByName.mat_neko_glow) {
      matByName.mat_neko_glow.color.set(gHex);
      setDayEmissive(matByName.mat_neko_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_neko_glow, gHex, 1.45);
    }
    if (matByName.mat_koban_decal) {
      setDayEmissive(matByName.mat_koban_decal, '#3B2310', 0.04);
      setNightEmissive(matByName.mat_koban_decal, gHex, 0.55);
    }
  });

  // 1. Lacquered Wooden Plinth & Recessed Fortune Drawer Bay
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthBodyH, L.plinthD, 0.044 * S, L.plinthD * 0.56, 0.008 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthBodyH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.016 * S, 0.012 * S, L.plinthD - 0.016 * S, 0.004 * S, 1, 2.8));
  const plinthTrim = makeMesh('plinth_gold_trim', plinthTrimGeo, matGold);
  plinthTrim.position.set(0, L.plinthTopY + 0.003 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.046 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const drawerW = L.plinthW - 0.104 * S;
  const drawerH = L.plinthBodyH - 0.022 * S;
  const drawerD = L.plinthD * 0.48;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_coin_pivot', animGroup, [0, L.footH + L.plinthBodyH * 0.5, L.plinthD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.12 * S] });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.68, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('fortune_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.012 * S, drawerH + 0.004 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const drawerFront = makeMesh('fortune_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.006 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.008 * S, 0.004 * S, 1, 2.6));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matGold);
  pullPlate.position.set(0, 0, 0.017 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14), matGold);
  pullRing.position.set(0, -0.005 * S, 0.024 * S);
  drawerOffset.add(pullRing);

  const miniCoinGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.007 * S], [0, 0.007 * S]], 12, [0.72, 1.0, 1.15]);
  for (const [ci, cx, cy, cz, cry] of [[1, -0.055, -0.008, -0.06, 0.25], [2, 0.052, -0.008, -0.07, -0.4], [3, 0.0, -0.001, -0.055, 0.1]]) {
    const coin = makeMesh(`drawer_koban_${ci}`, miniCoinGeo, matGold);
    coin.position.set(cx * S, cy * S, cz * S);
    coin.rotation.y = cry;
    drawerOffset.add(coin);
  }
  miniCoinGeo.dispose();

  // 2. Optional Silk Zabuton Cushion, Corner Tassels & Twin Shrine Blessing Lanterns
  if (L.hasShrineBase) {
    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.030 * S, 2, 2.20);
    const cushionMesh = markNamedPart(makeMesh('zabuton_cushion', cushionGeo, matSilk));
    cushionMesh.position.set(0, L.plinthTopY + L.cushionH * 0.5 - 0.004 * S, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pipeHW = L.cushionW * 0.5 - 0.002 * S;
    const pipeHD = L.cushionD * 0.5 - 0.002 * S;
    const pipeY = L.plinthTopY + L.cushionH * 0.5 - 0.004 * S;
    const pipingGeo = makeTaperedTube([
      [-pipeHW, pipeY, pipeHD], [pipeHW, pipeY, pipeHD],
      [pipeHW, pipeY, -pipeHD], [-pipeHW, pipeY, -pipeHD]
    ], 0.0075 * S, 24, 8, { closed: true });
    const piping = makeMesh('zabuton_gold_piping', pipingGeo, matGold);
    animGroup.add(piping);
    pipingGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.003 * S], [0.013 * S, 0.014 * S], [0, 0.018 * S]], 10);
    const skirtGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.009 * S, 0.036 * S], [0, 0.038 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tx = sx * (L.cushionW * 0.5 + 0.004 * S);
        const tz = sz * (L.cushionD * 0.5 + 0.004 * S);
        const tilt = (rand() - 0.5) * 0.08;
        const cap = makeMesh(`tassel_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matGold);
        cap.position.set(tx, L.plinthTopY + 0.036 * S, tz);
        cap.rotation.set(sz * 0.35 + tilt, 0, -sx * 0.35);
        animGroup.add(cap);

        const skirt = makeMesh(`tassel_skirt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skirtGeo, matGold);
        skirt.position.set(tx + sx * 0.008 * S, L.plinthTopY + 0.006 * S, tz + sz * 0.008 * S);
        skirt.rotation.set(sz * 0.22 + tilt, 0, -sx * 0.22);
        animGroup.add(skirt);
      }
    }
    capGeo.dispose(); skirtGeo.dispose();

    const postGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.14 * S], [0, 0.145 * S]], 10);
    const lanternCoreGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.005 * S], [L.rLantern, 0.028 * S], [L.rLantern, 0.062 * S], [0.022 * S, 0.084 * S], [0, 0.088 * S]
    ], 14);
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.25, 0], [L.rLantern * 0.65, 0.024 * S], [0.008 * S, 0.036 * S], [0, 0.044 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const lx = sx * (L.plinthW * 0.5 - 0.048 * S);
      const lz = -(L.plinthD * 0.5 - 0.052 * S);
      const tag = sx > 0 ? 'l' : 'r';

      const post = makeMesh(`lantern_post_${tag}`, postGeo, matWood);
      post.position.set(lx, L.plinthTopY - 0.006 * S, lz);
      animGroup.add(post);

      const core = makeMesh(`lantern_glow_${tag}`, lanternCoreGeo, matGlow, false);
      core.position.set(lx, L.plinthTopY + 0.128 * S, lz);
      animGroup.add(core);

      const capTop = makeMesh(`lantern_roof_${tag}`, lanternCapGeo, matWood);
      capTop.position.set(lx, L.plinthTopY + 0.212 * S, lz);
      animGroup.add(capTop);

      const capBot = makeMesh(`lantern_ring_${tag}`, new THREE.TorusGeometry(0.023 * S, 0.005 * S, 8, 12), matGold);
      capBot.rotation.x = Math.PI / 2;
      capBot.position.set(lx, L.plinthTopY + 0.132 * S, lz);
      animGroup.add(capBot);
    }
    postGeo.dispose(); lanternCoreGeo.dispose(); lanternCapGeo.dispose();
  }

  // 3. Seated Chubby Ceramic Cat Torso, Haunches, Hind Paws & Curled Tail
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [0.118 * S * P, 0.004 * S],
    [0.146 * S * P, 0.058 * S],
    [0.148 * S * P, 0.125 * S],
    [0.132 * S * P, 0.195 * S],
    [0.106 * S * P, 0.252 * S],
    [0.076 * S * P, L.bodyH],
    [0, L.bodyH]
  ], 22, [1.04, 1.0, 0.94]);
  const bodyMesh = markNamedPart(makeMesh('neko_body', bodyGeo, matCeramic));
  bodyMesh.position.set(0, L.catBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = makeSmoothBlob(0.068 * S * P, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.88, scaleY: 1.08, scaleZ: 1.12, seed: 3
  });
  const hindPawGeo = makeRoundedBox(0.064 * S, 0.038 * S, 0.078 * S, 0.017 * S, 2, 2.25);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`neko_haunch_${tag}`, haunchGeo, matCeramic);
    haunch.position.set(sx * 0.104 * S * P, L.catBaseY + 0.068 * S, -0.008 * S);
    haunch.rotation.y = sx * 0.22;
    animGroup.add(haunch);

    const hPaw = makeMesh(`neko_hind_paw_${tag}`, hindPawGeo, matCeramic);
    hPaw.position.set(sx * 0.088 * S * P, L.catBaseY + 0.022 * S, 0.092 * S);
    hPaw.rotation.y = sx * 0.26;
    animGroup.add(hPaw);
  }
  haunchGeo.dispose(); hindPawGeo.dispose();

  // Asymmetric curled tail on back (Back-3/4 Focal Detail)
  const tailGeo = makeTaperedTube([
    [0, L.catBaseY + 0.045 * S, -0.108 * S * P],
    [-0.042 * S * P, L.catBaseY + 0.062 * S, -0.148 * S * P],
    [-0.088 * S * P, L.catBaseY + 0.115 * S, -0.142 * S * P],
    [-0.095 * S * P, L.catBaseY + 0.175 * S, -0.115 * S * P],
    [-0.068 * S * P, L.catBaseY + 0.205 * S, -0.102 * S * P]
  ], [0.026 * S, 0.025 * S, 0.024 * S, 0.022 * S, 0.018 * S], 18, 10);
  const tailMesh = markNamedPart(makeMesh('neko_tail', tailGeo, matSpotA));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const patchBackGeo = makeSmoothBlob(0.062 * S * P, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.4, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.36, seed: 11
  });
  const patchBackA = makeMesh('neko_calico_back_a', patchBackGeo, matSpotA);
  patchBackA.position.set(0.048 * S * P, L.catBaseY + 0.162 * S, -0.114 * S * P);
  patchBackA.rotation.y = -0.36;
  animGroup.add(patchBackA);

  const patchBackB = makeMesh('neko_calico_back_b', patchBackGeo, matSpotB);
  patchBackB.position.set(-0.056 * S * P, L.catBaseY + 0.105 * S, -0.122 * S * P);
  patchBackB.scale.setScalar(0.82);
  patchBackB.rotation.y = 0.42;
  animGroup.add(patchBackB);
  patchBackGeo.dispose();

  // 4. Red Silk Collar, Back Bow, Scalloped Front Bib & Gold Suzu Bell
  const collarRing = markNamedPart(makeMesh('neko_collar', new THREE.TorusGeometry(0.086 * S * P, 0.016 * S, 10, 22), matSilk));
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.set(0, L.neckY, 0.004 * S);
  animGroup.add(collarRing);

  const bowWingGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.016 * S, 0.008 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`collar_bow_${sx > 0 ? 'l' : 'r'}`, bowWingGeo, matSilk);
    wing.position.set(sx * 0.024 * S, L.neckY - 0.002 * S, -0.092 * S * P);
    wing.rotation.set(0.12, -sx * 0.25, -sx * 0.22);
    animGroup.add(wing);
  }
  bowWingGeo.dispose();
  const bowKnot = makeMesh('collar_bow_knot', new THREE.SphereGeometry(0.014 * S, 10, 8), matGold);
  bowKnot.position.set(0, L.neckY - 0.002 * S, -0.096 * S * P);
  animGroup.add(bowKnot);

  const bibGeo = makeBeveledExtrude([
    [-0.068 * S, 0.042 * S], [0.068 * S, 0.042 * S],
    [0.082 * S, -0.018 * S], [0.046 * S, -0.058 * S],
    [0, -0.068 * S], [-0.046 * S, -0.058 * S], [-0.082 * S, -0.018 * S]
  ], 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });
  const bibMesh = markNamedPart(makeMesh('neko_bib', bibGeo, matSilk));
  bibMesh.position.set(0, L.neckY - 0.052 * S, 0.116 * S * P);
  bibMesh.rotation.x = -0.26;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const bibTrimGeo = makeTaperedTube([
    [-0.068 * S, 0.036 * S, 0.010 * S], [-0.078 * S, -0.018 * S, 0.010 * S],
    [-0.042 * S, -0.055 * S, 0.010 * S], [0, -0.064 * S, 0.010 * S],
    [0.042 * S, -0.055 * S, 0.010 * S], [0.078 * S, -0.018 * S, 0.010 * S],
    [0.068 * S, 0.036 * S, 0.010 * S]
  ], 0.0048 * S, 18, 6);
  const bibTrim = makeMesh('neko_bib_trim', bibTrimGeo, matGold);
  bibTrim.position.copy(bibMesh.position);
  bibTrim.rotation.copy(bibMesh.rotation);
  animGroup.add(bibTrim);
  bibTrimGeo.dispose();

  const bellSphere = markNamedPart(makeMesh('neko_bell', new THREE.SphereGeometry(L.rBell, 14, 12), matGold));
  bellSphere.position.set(0, L.neckY - 0.022 * S, 0.118 * S * P);
  animGroup.add(bellSphere);

  const bellRidge = makeMesh('neko_bell_ridge', new THREE.TorusGeometry(L.rBell * 0.98, 0.0042 * S, 8, 16), matGold);
  bellRidge.rotation.x = Math.PI / 2;
  bellRidge.position.copy(bellSphere.position);
  animGroup.add(bellRidge);

  const bellGem = makeMesh('neko_bell_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0))), matGlow, false);
  bellGem.position.set(0, L.neckY - 0.022 * S, 0.118 * S * P + L.rBell + 0.002 * S);
  animGroup.add(bellGem);

  // 5. Vinyl-Chibi Cat Head, Pointed Ears & Facial Features
  const headGeo = makeLatheProfile([
    [0, -L.headH * 0.46],
    [0.078 * S, -L.headH * 0.44],
    [0.122 * S, -L.headH * 0.24],
    [0.128 * S, -L.headH * 0.04],
    [0.118 * S, L.headH * 0.20],
    [0.086 * S, L.headH * 0.40],
    [0.038 * S, L.headH * 0.49],
    [0, L.headH * 0.51]
  ], 24, [1.08 * P, 1.0, 0.96]);
  const headMesh = markNamedPart(makeMesh('neko_head', headGeo, matCeramic));
  headMesh.position.set(0, L.headCenterY, 0.006 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  const earOuterGeo = makeBeveledExtrude([
    [-0.042 * S, 0], [0.042 * S, 0], [0.012 * S, 0.095 * S], [0, 0.104 * S], [-0.012 * S, 0.095 * S]
  ], 0.028 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const earInnerGeo = makeBeveledExtrude([
    [-0.024 * S, 0.010 * S], [0.024 * S, 0.010 * S], [0, 0.078 * S]
  ], 0.008 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earMat = sx > 0 ? matSpotA : matCeramic;
    const ear = markNamedPart(makeMesh(`neko_ear_${tag}`, earOuterGeo, earMat));
    ear.position.set(sx * 0.082 * S * P, L.headCenterY + L.headH * 0.30, -0.004 * S);
    ear.rotation.set(0.14, sx * 0.18, -sx * 0.40);
    animGroup.add(ear);

    const earIn = makeMesh(`neko_ear_inner_${tag}`, earInnerGeo, matBlush);
    earIn.position.set(sx * 0.080 * S * P, L.headCenterY + L.headH * 0.30, 0.010 * S);
    earIn.rotation.copy(ear.rotation);
    animGroup.add(earIn);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose();

  // Calico forehead spot (Asymmetric accent)
  const browSpotGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.38, seed: 5
  });
  const browSpot = makeMesh('neko_forehead_spot', browSpotGeo, matSpotB);
  browSpot.position.set(-0.046 * S * P, L.headCenterY + L.headH * 0.33, 0.072 * S);
  browSpot.rotation.set(-0.42, -0.35, 0.25);
  animGroup.add(browSpot);
  browSpotGeo.dispose();

  // Stylized Glossy Eyes, Cheek Blush, Pink Nose, Cat Omega Mouth & Whiskers
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeRes = buildStylizedEye(`neko_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true
    });
    eyeRes.group.position.set(sx * 0.052 * S * P, L.headCenterY + 0.012 * S, 0.114 * S);
    eyeRes.group.rotation.y = sx * 0.22;
    animGroup.add(eyeRes.group);

    const blush = makeMesh(`neko_blush_${tag}`, new THREE.SphereGeometry(0.018 * S, 10, 8), matBlush);
    blush.scale.set(1.25, 0.65, 0.35);
    blush.position.set(sx * 0.084 * S * P, L.headCenterY - 0.018 * S, 0.104 * S);
    blush.rotation.y = sx * 0.42;
    animGroup.add(blush);

    for (let wi = 0; wi < 3; wi++) {
      const wy = L.headCenterY - 0.008 * S - wi * 0.013 * S;
      const wAngle = (wi - 1) * 0.16;
      const wGeo = makeTaperedTube([
        [sx * 0.086 * S * P, wy, 0.098 * S],
        [sx * (0.145 * S * P), wy + Math.sin(wAngle) * 0.018 * S, 0.086 * S]
      ], [0.0028 * S, 0.0014 * S], 6, 5);
      const whisker = makeMesh(`neko_whisker_${tag}_${wi + 1}`, wGeo, matInk);
      animGroup.add(whisker);
      wGeo.dispose();
    }
  }

  const noseGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const nose = makeMesh('neko_nose', noseGeo, matBlush);
  nose.position.set(0, L.headCenterY - 0.008 * S, 0.126 * S);
  animGroup.add(nose);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const mouthGeo = makeTaperedTube([
      [0, L.headCenterY - 0.018 * S, 0.125 * S],
      [sx * 0.014 * S, L.headCenterY - 0.030 * S, 0.124 * S],
      [sx * 0.028 * S, L.headCenterY - 0.024 * S, 0.120 * S]
    ], 0.0032 * S, 8, 6);
    const mouth = makeMesh(`neko_mouth_${sx > 0 ? 'l' : 'r'}`, mouthGeo, matInk);
    animGroup.add(mouth);
    mouthGeo.dispose();
  }

  // 6. Right Arm & Giant Gold Koban Fortune Coin ("千万両")
  const rightArmGeo = makeTaperedTube([
    [-0.106 * S * P, L.shoulderY, 0.010 * S],
    [-0.126 * S * P, L.shoulderY - 0.052 * S, 0.068 * S],
    [-0.082 * S * P, L.shoulderY - 0.092 * S, 0.128 * S]
  ], [0.034 * S, 0.032 * S, 0.028 * S], 14, 10);
  const rightArm = markNamedPart(makeMesh('neko_arm_r', rightArmGeo, matCeramic));
  animGroup.add(rightArm);
  rightArmGeo.dispose();

  const rightPaw = makeMesh('neko_paw_r', makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.05, seed: 2 }), matCeramic);
  rightPaw.position.set(-0.074 * S * P, L.shoulderY - 0.094 * S, 0.136 * S);
  animGroup.add(rightPaw);

  const kobanW = 0.056 * S;
  const kobanH = 0.088 * S;
  const kobanPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    kobanPts.push([Math.cos(a) * kobanW, Math.sin(a) * kobanH]);
  }
  const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kobanPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
  const kobanMesh = markNamedPart(makeMesh('neko_koban_coin', kobanGeo, matGold));
  kobanMesh.position.set(-0.024 * S * P, L.catBaseY + 0.108 * S, 0.142 * S * P);
  kobanMesh.rotation.set(-0.14, -0.18, 0.12);
  animGroup.add(kobanMesh);
  kobanGeo.dispose();

  mountSurfaceDecal('koban_kanji_decal', kobanMesh, matKobanDecal, [kobanW * 1.48, kobanH * 1.56], {
    face: '+z',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // 7. Articulated Beckoning Left Paw (`paw_l_pivot` -> Zeroed Rest Pose + Offset Sink)
  const shoulderSeat = makeMesh('paw_l_shoulder_seat', new THREE.SphereGeometry(0.038 * S, 12, 10), matCeramic);
  shoulderSeat.position.set(L.pawPivotX - 0.008 * S, L.shoulderY, 0.024 * S);
  animGroup.add(shoulderSeat);

  const pawLPivot = markNamedPart(mountPivotAtLocal('paw_l_pivot', animGroup, [L.pawPivotX, L.shoulderY, 0.024 * S], {
    role: 'beckon_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount,
    idleMotion: { swayAmpDeg: 22, swayHz: 1.15 }
  }));
  const pawLOffset = makeOffsetGroup(pawLPivot, 'paw_l_offset', { rot: [-0.22 + openAmount * 0.52, 0, 0] });

  const leftArmGeo = makeTaperedTube([
    [0, 0, 0],
    [0.024 * S, 0.056 * S, 0.018 * S],
    [0.026 * S, 0.118 * S, 0.028 * S],
    [0.014 * S, 0.162 * S, 0.042 * S]
  ], [0.035 * S, 0.034 * S, 0.032 * S, 0.030 * S], 14, 10);
  const leftArm = markNamedPart(makeMesh('neko_beckon_arm_l', leftArmGeo, matCeramic));
  pawLOffset.add(leftArm);
  leftArmGeo.dispose();

  const leftPaw = makeMesh('neko_beckon_paw_l', makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.92, seed: 9 }), matCeramic);
  leftPaw.position.set(0.012 * S, 0.168 * S, 0.046 * S);
  pawLOffset.add(leftPaw);

  const palmPad = makeMesh('paw_l_palm_pad', new THREE.SphereGeometry(0.014 * S, 8, 6), matBlush);
  palmPad.scale.set(1.15, 0.95, 0.42);
  palmPad.position.set(0.012 * S, 0.160 * S, 0.076 * S);
  pawLOffset.add(palmPad);

  const toePadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ti, tx, ty] of [[1, -0.014, 0.178], [2, 0.0, 0.184], [3, 0.014, 0.178]]) {
    const toe = makeMesh(`paw_l_toe_${ti}`, toePadGeo, matBlush);
    toe.scale.set(1.0, 1.0, 0.45);
    toe.position.set(0.012 * S + tx * S, ty * S, 0.077 * S);
    pawLOffset.add(toe);
  }
  toePadGeo.dispose();

  // 8. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', drawerOffset, [0, 0.004 * S, -drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY, 0.006 * S], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.008 * S, L.plinthD * 0.5 - 0.028 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_maneki_neko',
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