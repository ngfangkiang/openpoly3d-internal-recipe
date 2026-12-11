// Asset: wooden_ema_wish_board | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese shrine wooden ema wish rack (ema-kake) with flared eaves,
// hanging pentagonal wish plaques, shimenawa rope, and warm chochin paper lantern.

export const meta = {
  id: 'wooden_ema_wish_board',
  name: 'Wooden Ema Wish Board',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shrine_prop', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'shrine', 'ema', 'wish_board', 'timber', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground approach in front of the wish board for visitors or offering props',
    roof_mount: 'Top ridge center of the shrine roof for perched birds or status VFX',
    wall_mount: 'Center upper lintel anchor for seasonal shrine charms or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_vermilion',
      options: ['hinoki_vermilion', 'aged_cedar_slate', 'gilded_sakura']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.6,
      max: 2.6,
      step: 0.2
    },
    emaRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLanternAndRope: {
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
      label: 'Hinoki Shrine Board',
      values: { colorway: 'hinoki_vermilion', accentColor: '', boardWidth: 2.1, emaRows: 3, hasLanternAndRope: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wayside Rack',
      values: { colorway: 'aged_cedar_slate', accentColor: '', boardWidth: 1.6, emaRows: 2, hasLanternAndRope: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Festival Wish Pavilion',
      values: { colorway: 'gilded_sakura', accentColor: '', boardWidth: 2.6, emaRows: 4, hasLanternAndRope: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Shrine',
      values: { colorway: 'hinoki_vermilion', accentColor: '#FF9E2C', boardWidth: 2.0, emaRows: 4, hasLanternAndRope: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Cedar Rack',
      values: { colorway: 'aged_cedar_slate', accentColor: '#FF6B6B', boardWidth: 2.4, emaRows: 3, hasLanternAndRope: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'shrine_torii_gate',
    'stone_tsukubai_basin',
    'wooden_saisen_offering_box',
    'shrine_paper_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_vermilion', 'aged_cedar_slate', 'gilded_sakura'], 'hinoki_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.6, 2.6, 2.1);
  const emaRows = clampInt(options.emaRows, 2, 4, 3);
  const hasLanternAndRope = options.hasLanternAndRope !== undefined ? Boolean(options.hasLanternAndRope) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, emaRows, hasLanternAndRope, nightMode, scale: S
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
    hinoki_vermilion: {
      timber: '#9E6E42',
      trimWood: '#B8392E',
      emaLight: '#E8CFA6',
      emaWarm: '#DFBA88',
      emaAccent: '#E89B96',
      roof: '#3C4652',
      stone: '#7A828C',
      gravel: '#A6A298',
      brass: '#D8A84E',
      cord: '#C8343B',
      rope: '#C9AE74',
      lantern: '#FFF3DC',
      glow: '#FF9E2C'
    },
    aged_cedar_slate: {
      timber: '#6F4E34',
      trimWood: '#4E3726',
      emaLight: '#E2C89C',
      emaWarm: '#D0B07E',
      emaAccent: '#BFA07A',
      roof: '#353F4B',
      stone: '#6B727A',
      gravel: '#98948B',
      brass: '#C49A48',
      cord: '#B63A38',
      rope: '#BD9F66',
      lantern: '#FCEFD6',
      glow: '#FFAA3B'
    },
    gilded_sakura: {
      timber: '#875234',
      trimWood: '#C93E4A',
      emaLight: '#F3DFC1',
      emaWarm: '#EBC8A4',
      emaAccent: '#F2A6B8',
      roof: '#493B4E',
      stone: '#838792',
      gravel: '#B8B0A6',
      brass: '#E5B852',
      cord: '#D83B52',
      rope: '#D7BC82',
      lantern: '#FFF5E8',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_vermilion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = boardWidth * S;
  const plinthH = 0.14 * S;
  const plinthW = boardW + 0.86 * S;
  const plinthD = 1.12 * S;
  const stoneBaseH = 0.14 * S;
  const postW = 0.14 * S;
  const postD = 0.14 * S;
  const postX = boardW * 0.46;
  const rackBotY = plinthH + 0.56 * S;
  const rowPitch = 0.27 * S;
  const rackTopY = rackBotY + emaRows * rowPitch + 0.14 * S;
  const postH = rackTopY + 0.34 * S - plinthH;
  const lintelY = rackTopY + 0.16 * S;
  const roofBaseY = plinthH + postH - 0.06 * S;
  const roofW = boardW + 0.78 * S;
  const roofD = 0.96 * S;
  const pitchH = 0.46 * S;
  const roofThick = 0.085 * S;
  const roofSag = Math.max(0.08 * S, roleProfile.roofSag * 0.55 * S);
  const headerY = lintelY - 0.01 * S;
  const emaW = 0.155 * S;
  const emaH = 0.118 * S;
  const emaThick = 0.016 * S;

  const L = strictLayout({
    S, boardW, plinthH, plinthW, plinthD, stoneBaseH,
    postW, postD, postX, rackBotY, rowPitch, rackTopY,
    postH, lintelY, roofBaseY, roofW, roofD, pitchH, roofThick, roofSag,
    headerY, emaW, emaH, emaThick
  });

  const matTimber = makeMat('mat_ema_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
  const matTrimWood = makeMat('mat_ema_trim_wood', 'wood_natural', { color: pal.trimWood, roughness: 0.64, metalness: 0.04 });
  const matEmaLight = makeMat('mat_ema_plaque_light', 'wood_natural', { color: pal.emaLight, roughness: 0.70, metalness: 0.02 });
  const matEmaWarm = makeMat('mat_ema_plaque_warm', 'wood_natural', { color: pal.emaWarm, roughness: 0.72, metalness: 0.02 });
  const matEmaAccent = makeMat('mat_ema_plaque_accent', 'wood_natural', { color: pal.emaAccent, roughness: 0.66, metalness: 0.03 });
  const matRoof = makeMat('mat_ema_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
  const matStone = makeMat('mat_ema_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matGravel = makeMat('mat_ema_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.90, metalness: 0.01 });
  const matBrass = makeMat('mat_ema_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_ema_iron', 'metal_hardware', { color: '#373D47', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matCord = makeMat('mat_ema_cord', 'cloth_accent', { color: pal.cord, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold' });
  const matRope = makeMat('mat_ema_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
  const matPaper = makeMat('mat_ema_shide_paper', 'cloth_accent', { color: '#FAF6EE', roughness: 0.80, metalness: 0.0 });
  const matMoss = makeMat('mat_ema_moss', 'primary_surface', { color: '#589C48', roughness: 0.86, metalness: 0.02 });
  const matLanternGlow = makeMat('mat_ema_lantern_glow', 'emissive_core', {
    color: pal.lantern,
    roughness: 0.24,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_vermilion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ema_timber) matByName.mat_ema_timber.color.set(p.timber);
    if (matByName.mat_ema_trim_wood) matByName.mat_ema_trim_wood.color.set(p.trimWood);
    if (matByName.mat_ema_plaque_light) matByName.mat_ema_plaque_light.color.set(p.emaLight);
    if (matByName.mat_ema_plaque_warm) matByName.mat_ema_plaque_warm.color.set(p.emaWarm);
    if (matByName.mat_ema_plaque_accent) matByName.mat_ema_plaque_accent.color.set(p.emaAccent);
    if (matByName.mat_ema_roof) matByName.mat_ema_roof.color.set(p.roof);
    if (matByName.mat_ema_stone) matByName.mat_ema_stone.color.set(p.stone);
    if (matByName.mat_ema_gravel) matByName.mat_ema_gravel.color.set(p.gravel);
    if (matByName.mat_ema_brass) matByName.mat_ema_brass.color.set(p.brass);
    if (matByName.mat_ema_cord) matByName.mat_ema_cord.color.set(p.cord);
    if (matByName.mat_ema_rope) matByName.mat_ema_rope.color.set(p.rope);
    if (matByName.mat_ema_lantern_glow) {
      matByName.mat_ema_lantern_glow.color.set(p.lantern);
      setDayEmissive(matByName.mat_ema_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_ema_lantern_glow, gHex, 1.45);
    }
  });

  const plinthMesh = markNamedPart(makeMesh(
    'ema_stone_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, 2.35, 0.94),
    matStone
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const gravelPad = makeMesh(
    'ema_gravel_terrace',
    makeRoundedBox(L.plinthW - 0.18 * S, 0.036 * S, L.plinthD - 0.18 * S, 0.016 * S, 2, 2.4),
    matGravel
  );
  gravelPad.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(gravelPad);

  const rockGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.6, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15, seed: 11 });
  const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 3.1, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.15, seed: 17 });
  const rockLimitX = L.plinthW * 0.5 - 0.20 * S;
  const rockLimitZ = L.plinthD * 0.5 - 0.20 * S;
  for (const [ri, rx, rz, sc] of [
    [1, -Math.min(L.postX + 0.22 * S, rockLimitX), Math.min(0.26 * S, rockLimitZ), 1.0],
    [2, Math.min(L.postX + 0.20 * S, rockLimitX), -Math.min(0.24 * S, rockLimitZ), 0.88]
  ]) {
    const rk = makeMesh(`ema_plinth_rock_${ri}`, rockGeo, matStone);
    rk.position.set(rx, L.plinthH + 0.045 * S * sc, rz);
    rk.scale.setScalar(sc);
    rk.rotation.y = ri * 1.1;
    animGroup.add(rk);

    const ms = makeMesh(`ema_plinth_moss_${ri}`, mossGeo, matMoss);
    ms.position.set(rx + (ri === 1 ? 0.09 * S : -0.08 * S), L.plinthH + 0.038 * S * sc, rz + 0.04 * S);
    ms.scale.setScalar(sc * 0.85);
    animGroup.add(ms);
  }
  rockGeo.dispose();
  mossGeo.dispose();

  const stoneFootGeo = makeRoundedBox(0.28 * S, L.stoneBaseH, 0.28 * S, 0.035 * S, 2, 2.4, 0.86);
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.026 * S, 2, 2.45, 0.96);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.085 * S, L.postD + 0.026 * S, 0.012 * S, 1, 2.8));
  const skidGeo = makeRoundedBox(L.postW + 0.04 * S, 0.09 * S, 0.74 * S, 0.022 * S, 2, 2.45);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.056 * S, 0.098 * S, 0.055 * S, 0.010 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const stoneFoot = makeMesh(`ema_post_stone_${tag}`, stoneFootGeo, matStone);
    stoneFoot.position.set(px, L.plinthH + L.stoneBaseH * 0.5 - 0.01 * S, 0);
    animGroup.add(stoneFoot);

    const skid = makeMesh(`ema_foot_skid_${tag}`, skidGeo, matTrimWood);
    skid.position.set(px, L.plinthH + 0.055 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`ema_skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(px, L.plinthH + 0.055 * S, sz * 0.355 * S);
      animGroup.add(cap);

      makeStrutBetween(
        `ema_foot_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthH + 0.075 * S, sz * 0.28 * S],
        [px, L.plinthH + 0.44 * S, sz * 0.04 * S],
        0.032 * S,
        matTimber,
        { parent: animGroup, embed: 0.025 * S }
      );
    }

    const post = markNamedPart(makeMesh(`ema_main_post_${tag}`, postGeo, matTimber));
    post.position.set(px, L.plinthH + L.postH * 0.5, 0);
    animGroup.add(post);

    const colBot = makeMesh(`ema_post_collar_bot_${tag}`, collarGeo, matBrass);
    colBot.position.set(px, L.plinthH + L.stoneBaseH + 0.045 * S, 0);
    const colTop = makeMesh(`ema_post_collar_top_${tag}`, collarGeo, matBrass);
    colTop.position.set(px, L.lintelY - 0.09 * S, 0);
    animGroup.add(colBot, colTop);

    makeStrutBetween(
      `ema_lintel_brace_${tag}`,
      [px - sgn * 0.04 * S, L.lintelY - 0.28 * S, 0],
      [px - sgn * 0.30 * S, L.lintelY - 0.03 * S, 0],
      0.030 * S,
      matTrimWood,
      { parent: animGroup, embed: 0.025 * S }
    );
  }
  stoneFootGeo.dispose();
  postGeo.dispose();
  collarGeo.dispose();
  skidGeo.dispose();
  skidCapGeo.dispose();

  const lowerBeam = makeMesh(
    'ema_lower_tie_beam',
    makeRoundedBox(L.boardW + 0.16 * S, 0.095 * S, 0.095 * S, 0.018 * S, 2, 2.45),
    matTrimWood
  );
  lowerBeam.position.set(0, L.rackBotY - 0.14 * S, 0);
  animGroup.add(lowerBeam);

  const lintelBeam = markNamedPart(makeMesh(
    'ema_top_lintel_beam',
    makeRoundedBox(L.boardW + 0.36 * S, 0.125 * S, 0.12 * S, 0.022 * S, 2, 2.45),
    matTrimWood
  ));
  lintelBeam.position.set(0, L.lintelY, 0);
  animGroup.add(lintelBeam);

  const lintelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.138 * S, 0.134 * S, 0.010 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const lc = makeMesh(`ema_lintel_cap_${sgn > 0 ? 'l' : 'r'}`, lintelCapGeo, matBrass);
    lc.position.set(sgn * (L.boardW * 0.5 + 0.165 * S), L.lintelY, 0);
    animGroup.add(lc);
  }
  lintelCapGeo.dispose();

  const headerPlaque = markNamedPart(makeMesh(
    'ema_header_plaque',
    makeRecessedPanel(0.58 * S, 0.21 * S, 0.048 * S, 0.028 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matTrimWood
  ));
  headerPlaque.position.set(0, L.headerY, L.postD * 0.5 + 0.028 * S);
  animGroup.add(headerPlaque);

  const headerDecalMat = makeCanvasDecal('mat_ema_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B852';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F7E3B5';
    ctx2d.font = 'bold 74px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('絵 馬 奉 納', w * 0.5, h * 0.52, w - 84);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('ema_header_sign_decal', headerPlaque, headerDecalMat, [0.49 * S, 0.145 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backBoardSlats = Math.max(3, Math.round(boardWidth * 2));
  const slatGeo = makeRoundedBox(0.052 * S, L.rackTopY - (L.rackBotY - 0.14 * S), 0.036 * S, 0.009 * S, 1, 2.5);
  for (let si = 0; si < backBoardSlats; si++) {
    const t = (si + 1) / (backBoardSlats + 1);
    const sx = (-L.postX + 0.12 * S) + t * ((L.postX - 0.12 * S) * 2);
    const slat = makeMesh(`ema_vertical_stiffener_${si + 1}`, slatGeo, matTimber);
    slat.position.set(sx, (L.rackTopY + (L.rackBotY - 0.14 * S)) * 0.5, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const roofMesh = markNamedPart(makeMesh(
    'ema_flared_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
    matRoof
  ));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);

  const ridgeBeam = markNamedPart(makeMesh(
    'ema_roof_ridge_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.115 * S, 0.135 * S, 0.024 * S, 2, 2.5)),
    matRoof
  ));
  ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
  animGroup.add(ridgeBeam);

  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.07 * S, -0.05 * S], [0.07 * S, -0.05 * S], [0.085 * S, 0.055 * S], [0, 0.105 * S], [-0.085 * S, 0.055 * S]],
    0.055 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const fin = makeMesh(`ema_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sgn * (L.roofW * 0.5 + 0.05 * S), L.roofBaseY + L.pitchH + 0.065 * S, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const gHalfD = L.roofD * 0.42;
  const gablePts = [[-gHalfD, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gz = -gHalfD + (k / 8) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.085 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S });
  const wadangMat = makeCanvasDecal('mat_ema_wadang_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.trimWood,
      primaryColor: pal.brass,
      accentColor: '#FAF3E0'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gable = makeMesh(`ema_roof_gable_${tag}`, gableGeo, matTimber);
    gable.position.set(sgn * (L.postX + 0.02 * S), L.roofBaseY, 0);
    animGroup.add(gable);

    mountSurfaceDecal(`ema_gable_medallion_${tag}`, gable, wadangMat, [0.16 * S, 0.16 * S], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  gableGeo.dispose();

  const corbelGeo = makeRoundedBox(0.085 * S, 0.075 * S, 0.42 * S, 0.015 * S, 1, 2.5);
  for (const cx of [-L.postX, 0, L.postX]) {
    const corbel = makeMesh(`ema_eave_corbel_${cx < 0 ? 'r' : cx > 0 ? 'l' : 'c'}`, corbelGeo, matTrimWood);
    corbel.position.set(cx, L.roofBaseY - 0.01 * S, 0);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const emaPts = [
    [-L.emaW * 0.5, -L.emaH * 0.5],
    [L.emaW * 0.5, -L.emaH * 0.5],
    [L.emaW * 0.5, L.emaH * 0.16],
    [0, L.emaH * 0.5],
    [-L.emaW * 0.5, L.emaH * 0.16]
  ];
  const emaGeo = makeBeveledExtrude(emaPts, L.emaThick, 0.004 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 });
  const railGeo = makeRoundedBox(L.postX * 2 + 0.04 * S, 0.042 * S, 0.056 * S, 0.009 * S, 1, 2.5);

  const emaDecalSunMat = makeCanvasDecal('mat_ema_art_sun', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2DCB2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8392E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 18, w - 28, h - 32);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(w * 0.25, h * 0.66, w * 0.5, 10);
    ctx2d.fillRect(w * 0.34, h * 0.52, 10, 44);
    ctx2d.fillRect(w * 0.62, h * 0.52, 10, 44);
  }, { width: 256, height: 192, roughness: 0.62, metalness: 0.04 });

  const emaDecalWishMat = makeCanvasDecal('mat_ema_art_wish', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAD1A3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(14, 18, w - 28, h - 32);
    ctx2d.fillStyle = '#2E231D';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('祈 願', w * 0.5, h * 0.54, w - 56);
  }, { width: 256, height: 192, roughness: 0.64, metalness: 0.04 });

  const emaMats = [matEmaLight, matEmaWarm, matEmaAccent];
  const innerSpan = L.postX * 2 - L.postW - 0.22 * S;
  const plaquesPerRow = Math.max(5, Math.min(8, Math.floor(innerSpan / (L.emaW * 1.38))));

  for (let r = 0; r < emaRows; r++) {
    const railY = L.rackBotY + r * L.rowPitch + 0.14 * S;
    const rail = markNamedPart(makeMesh(`ema_hang_rail_${r + 1}`, railGeo, matTimber));
    rail.position.set(0, railY, 0);
    animGroup.add(rail);

    for (let c = 0; c < plaquesPerRow; c++) {
      if (r === emaRows - 1 && c === Math.floor(plaquesPerRow * 0.5) && plaquesPerRow % 2 === 1) continue;
      const frac = plaquesPerRow === 1 ? 0.5 : c / (plaquesPerRow - 1);
      const ex = -innerSpan * 0.5 + frac * innerSpan + (rand() - 0.5) * 0.025 * S;
      const cordLen = (0.042 + rand() * 0.018) * S;
      const ey = railY - 0.022 * S - cordLen - L.emaH * 0.44;
      const ez = 0.048 * S + (c % 2) * 0.008 * S;
      const matPick = emaMats[(r * 3 + c) % emaMats.length];

      const plaque = makeMesh(`ema_plaque_f_${r + 1}_${c + 1}`, emaGeo, matPick);
      plaque.position.set(ex, ey, ez);
      plaque.rotation.set(
        -0.05 + (rand() - 0.5) * 0.06,
        (rand() - 0.5) * 0.08,
        (rand() - 0.5) * 0.14
      );
      animGroup.add(plaque);

      makeStrutBetween(
        `ema_cord_f_${r + 1}_${c + 1}`,
        [ex, railY + 0.004 * S, 0.018 * S],
        [ex, ey + L.emaH * 0.44, ez],
        0.0055 * S,
        matCord,
        { parent: animGroup, embed: 0.009 * S, radialSeg: 6 }
      );

      if ((r + c) % 3 === 0) {
        mountSurfaceDecal(
          `ema_plaque_decal_${r + 1}_${c + 1}`,
          plaque,
          (r + c) % 2 === 0 ? emaDecalSunMat : emaDecalWishMat,
          [L.emaW * 0.80, L.emaH * 0.62],
          { face: '+z', offsetUV: [0, -0.012 * S], surfaceOffset: 0.0035 * S, parent: animGroup }
        );
      }
    }

    const backCount = Math.max(3, Math.floor(plaquesPerRow * 0.55));
    for (let b = 0; b < backCount; b++) {
      const bFrac = (b + 0.5) / backCount;
      const bx = -innerSpan * 0.46 + bFrac * innerSpan * 0.92;
      const bCordLen = (0.044 + rand() * 0.016) * S;
      const by = railY - 0.022 * S - bCordLen - L.emaH * 0.44;
      const bz = -0.048 * S - (b % 2) * 0.008 * S;

      const bPlaque = makeMesh(`ema_plaque_b_${r + 1}_${b + 1}`, emaGeo, emaMats[(r + b + 1) % emaMats.length]);
      bPlaque.position.set(bx, by, bz);
      bPlaque.rotation.set(0.05 + (rand() - 0.5) * 0.05, Math.PI + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12);
      animGroup.add(bPlaque);

      makeStrutBetween(
        `ema_cord_b_${r + 1}_${b + 1}`,
        [bx, railY + 0.004 * S, -0.018 * S],
        [bx, by + L.emaH * 0.44, bz],
        0.0055 * S,
        matCord,
        { parent: animGroup, embed: 0.009 * S, radialSeg: 6 }
      );
    }
  }
  emaGeo.dispose();
  railGeo.dispose();

  if (hasLanternAndRope) {
    const ropeZ = L.postD * 0.5 + 0.045 * S;
    const ropeY = L.lintelY - 0.12 * S;
    const ropePts = [];
    const ropeRadii = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const rx = -L.postX + u * (L.postX * 2);
      const sag = Math.sin(u * Math.PI) * 0.11 * S;
      const rRope = (0.020 + Math.sin(u * Math.PI) * 0.022) * S;
      ropePts.push([rx, ropeY - sag, ropeZ]);
      ropeRadii.push(rRope);
    }
    const ropeMesh = markNamedPart(makeMesh(
      'ema_shimenawa_rope',
      makeTaperedTube(ropePts, ropeRadii, 18, 8, { profile: 'round', capEnds: true }),
      matRope
    ));
    animGroup.add(ropeMesh);

    const shidePts = [
      [-0.018 * S, 0.0],
      [0.018 * S, 0.0],
      [0.036 * S, -0.045 * S],
      [0.004 * S, -0.055 * S],
      [0.026 * S, -0.105 * S],
      [-0.008 * S, -0.115 * S],
      [0.010 * S, -0.160 * S],
      [-0.024 * S, -0.145 * S],
      [-0.004 * S, -0.095 * S],
      [-0.032 * S, -0.085 * S],
      [-0.010 * S, -0.035 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const [si, u] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
      const sx = -L.postX + u * (L.postX * 2);
      const sy = ropeY - Math.sin(u * Math.PI) * 0.11 * S - 0.012 * S;
      const shide = makeMesh(`ema_shide_paper_${si}`, shideGeo, matPaper);
      shide.position.set(sx, sy, ropeZ + 0.012 * S);
      shide.rotation.y = (si - 2) * 0.12;
      animGroup.add(shide);
    }
    shideGeo.dispose();

    const lanternX = L.postX + 0.26 * S;
    const armY = L.lintelY - 0.04 * S;
    makeStrutBetween(
      'ema_lantern_bracket_arm',
      [L.postX + 0.02 * S, armY, 0.04 * S],
      [lanternX + 0.04 * S, armY, 0.10 * S],
      0.020 * S,
      matIron,
      { parent: animGroup, embed: 0.025 * S }
    );
    makeStrutBetween(
      'ema_lantern_bracket_strut',
      [L.postX + 0.02 * S, armY - 0.20 * S, 0.04 * S],
      [lanternX - 0.04 * S, armY - 0.01 * S, 0.09 * S],
      0.015 * S,
      matIron,
      { parent: animGroup, embed: 0.022 * S }
    );

    const lanternTopY = armY - 0.12 * S;
    makeStrutBetween(
      'ema_lantern_hanger',
      [lanternX, armY, 0.095 * S],
      [lanternX, lanternTopY, 0.095 * S],
      0.009 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const rLantern = 0.125 * S;
    const lanternH = 0.30 * S;
    const lanternProfile = [
      [0, -lanternH * 0.5],
      [rLantern * 0.56, -lanternH * 0.46],
      [rLantern * 0.90, -lanternH * 0.28],
      [rLantern, 0],
      [rLantern * 0.90, lanternH * 0.28],
      [rLantern * 0.56, lanternH * 0.46],
      [0, lanternH * 0.5]
    ];
    const lanternBody = markNamedPart(makeMesh(
      'ema_chochin_lantern',
      makeLatheProfile(lanternProfile, 16),
      matLanternGlow,
      false
    ));
    lanternBody.position.set(lanternX, lanternTopY - lanternH * 0.5 - 0.02 * S, 0.095 * S);
    animGroup.add(lanternBody);

    const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.020 * S],
      [rLantern * 0.66, -0.020 * S],
      [rLantern * 0.68, 0.020 * S],
      [0, 0.020 * S]
    ], 14));
    const capTop = makeMesh('ema_lantern_cap_top', capRingGeo, matIron);
    capTop.position.set(lanternX, lanternTopY - 0.02 * S, 0.095 * S);
    const capBot = makeMesh('ema_lantern_cap_bot', capRingGeo, matIron);
    capBot.position.set(lanternX, lanternTopY - lanternH - 0.02 * S, 0.095 * S);
    animGroup.add(capTop, capBot);
    capRingGeo.dispose();

    const tassel = makeMesh(
      'ema_lantern_tassel',
      makeLatheProfile([[0, -0.10 * S], [0.020 * S, -0.08 * S], [0.012 * S, 0], [0, 0.01 * S]], 10),
      matCord
    );
    tassel.position.set(lanternX, lanternTopY - lanternH - 0.035 * S, 0.095 * S);
    animGroup.add(tassel);

    const trayX = -L.postX - 0.14 * S;
    const trayY = L.rackBotY + 0.12 * S;
    const penTray = markNamedPart(makeMesh(
      'ema_wish_pen_tray',
      makeRecessedPanel(0.18 * S, 0.13 * S, 0.16 * S, 0.022 * S, 0.085 * S, 0.008 * S, { upAxis: '+y' }),
      matTrimWood
    ));
    penTray.position.set(trayX, trayY, 0.02 * S);
    animGroup.add(penTray);

    makeStrutBetween(
      'ema_tray_bracket',
      [-L.postX - 0.02 * S, trayY - 0.11 * S, 0.02 * S],
      [trayX - 0.02 * S, trayY - 0.04 * S, 0.02 * S],
      0.018 * S,
      matTimber,
      { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
      'ema_brush_pen_1',
      [trayX - 0.03 * S, trayY - 0.02 * S, 0.01 * S],
      [trayX - 0.05 * S, trayY + 0.15 * S, 0.05 * S],
      0.009 * S,
      matIron,
      { parent: animGroup, embed: 0.01 * S, radialSeg: 6 }
    );
    makeStrutBetween(
      'ema_brush_pen_2',
      [trayX + 0.02 * S, trayY - 0.02 * S, 0.03 * S],
      [trayX + 0.05 * S, trayY + 0.14 * S, -0.01 * S],
      0.009 * S,
      matBrass,
      { parent: animGroup, embed: 0.01 * S, radialSeg: 6 }
    );
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.headerY, L.postD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ema_board_body',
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