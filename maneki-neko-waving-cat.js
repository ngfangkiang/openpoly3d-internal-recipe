// Asset: maneki_neko_waving_cat | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi ceramic Maneki Neko with hinged waving paw (lever_pivot), gold Koban coin, and optional brocade zabuton plinth + fortune drawer.

export const meta = {
  id: 'maneki_neko_waving_cat',
  name: 'Maneki Neko Waving Cat',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'festive_charm', 'customizable_colorway'],
  sceneTags: ['holiday', 'maneki_neko', 'lucky_cat', 'waving_cat', 'japanese', 'charm', 'figurine', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front plinth offering slot for lucky coins, folded fortune slips, or miniature charms',
    top_stack: 'Crown of the waving cat head for miniature festive charms or status VFX',
    interior_socket: 'Inside the lacquered plinth fortune drawer for hidden coins or trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'calico_white',
      options: ['calico_white', 'imperial_gold', 'obsidian_lucky']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.03
    },
    hasCushionPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    waveAngle: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Calico Lucky Cat',
      values: { colorway: 'calico_white', accentColor: '', bodyPlumpness: 1.0, hasCushionPlinth: true, waveAngle: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Obsidian',
      values: { colorway: 'obsidian_lucky', accentColor: '', bodyPlumpness: 0.88, hasCushionPlinth: false, waveAngle: 0.1, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Imperial Gold Shrine Cat',
      values: { colorway: 'imperial_gold', accentColor: '', bodyPlumpness: 1.15, hasCushionPlinth: true, waveAngle: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Charm',
      values: { colorway: 'obsidian_lucky', accentColor: '#FF9E2C', bodyPlumpness: 1.04, hasCushionPlinth: true, waveAngle: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim Plinthless Gold Cat',
      values: { colorway: 'imperial_gold', accentColor: '#FF3B6B', bodyPlumpness: 0.94, hasCushionPlinth: false, waveAngle: 0.75, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'daruma_wishing_doll',
    'red_paper_lantern_stand',
    'lucky_koban_coin_bowl',
    'festive_kumade_rake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['calico_white', 'imperial_gold', 'obsidian_lucky'], 'calico_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.18, 1.0);
  const hasCushionPlinth = options.hasCushionPlinth !== undefined ? Boolean(options.hasCushionPlinth) : true;
  const waveAngle = clamp(options.waveAngle, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, hasCushionPlinth, waveAngle, nightMode, scale: scaleVal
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
    calico_white: {
      ceramic: '#FAF5EC',
      spotA: '#DF6B32',
      spotB: '#2E333D',
      cloth: '#C82E3B',
      bib: '#2B7A54',
      wood: '#4B271D',
      gold: '#E6B54C',
      blush: '#FF8A80',
      eye: '#1B1F26',
      gem: '#FF9E2C'
    },
    imperial_gold: {
      ceramic: '#E8BF58',
      spotA: '#C6313D',
      spotB: '#9E6E24',
      cloth: '#B82634',
      bib: '#246B53',
      wood: '#3E201B',
      gold: '#F6CE65',
      blush: '#FF7E78',
      eye: '#1C1B1E',
      gem: '#FFB830'
    },
    obsidian_lucky: {
      ceramic: '#2D323D',
      spotA: '#C93B4B',
      spotB: '#D4A24C',
      cloth: '#9E2438',
      bib: '#2F5C6E',
      wood: '#241F26',
      gold: '#E5B44B',
      blush: '#F06A78',
      eye: '#12151B',
      gem: '#FF5B38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.calico_white;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plump = bodyPlumpness;
  const plinthFootH = hasCushionPlinth ? 0.018 * S : 0;
  const plinthH = hasCushionPlinth ? 0.068 * S : 0;
  const plinthW = 0.36 * S * (0.94 + 0.06 * plump);
  const plinthD = 0.34 * S * (0.94 + 0.06 * plump);
  const cushionH = hasCushionPlinth ? 0.048 * S : 0;
  const cushionW = plinthW * 0.88;
  const cushionD = plinthD * 0.86;
  const bodyBaseY = hasCushionPlinth ? (plinthFootH + plinthH + cushionH - 0.010 * S) : 0;

  const bodyH = 0.255 * S;
  const rBodyMax = 0.118 * S * plump;
  const rNeck = 0.072 * S * (0.94 + 0.06 * plump);
  const headCenterY = bodyBaseY + bodyH + 0.078 * S;
  const rHeadX = 0.116 * S * (0.95 + 0.05 * plump);
  const rHeadY = 0.098 * S;
  const rHeadZ = 0.104 * S * (0.95 + 0.05 * plump);

  const shoulderX = rBodyMax * 0.78;
  const shoulderY = bodyBaseY + bodyH * 0.72;
  const shoulderZ = 0.022 * S;
  const waveRad = -0.52 + waveAngle * 0.78;

  const L = strictLayout({
    S, plump, hasCushionPlinth,
    plinthFootH, plinthH, plinthW, plinthD, cushionH, cushionW, cushionD,
    bodyBaseY, bodyH, rBodyMax, rNeck,
    headCenterY, rHeadX, rHeadY, rHeadZ,
    shoulderX, shoulderY, shoulderZ, waveRad
  });

  const matCeramic = makeMat('mat_neko_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: colorway === 'imperial_gold' ? 0.28 : 0.30,
    metalness: colorway === 'imperial_gold' ? 0.36 : 0.05,
    hdrClearcoat: 0.75,
    hdrClearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matSpotA = makeMat('mat_neko_spot_a', 'secondary_trim', {
    color: pal.spotA,
    roughness: 0.34,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matSpotB = makeMat('mat_neko_spot_b', 'secondary_trim', {
    color: pal.spotB,
    roughness: 0.36,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matCloth = makeMat('mat_neko_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBib = makeMat('mat_neko_bib', 'cloth_accent', {
    color: pal.bib,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_neko_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matGold = makeMat('mat_neko_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_neko_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.42,
    metalness: 0.02
  });
  const matEye = makeMat('mat_neko_eye', 'glass_clear', {
    color: pal.eye,
    roughness: 0.10,
    metalness: 0.14
  });
  const matCatchlight = makeMat('mat_neko_catchlight', 'primary_surface', {
    color: '#FFFFFF',
    roughness: 0.12,
    metalness: 0.0
  });
  const matGem = makeMat('mat_neko_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.calico_white;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_neko_ceramic) matByName.mat_neko_ceramic.color.set(p.ceramic);
    if (matByName.mat_neko_spot_a) matByName.mat_neko_spot_a.color.set(p.spotA);
    if (matByName.mat_neko_spot_b) matByName.mat_neko_spot_b.color.set(p.spotB);
    if (matByName.mat_neko_cloth) matByName.mat_neko_cloth.color.set(p.cloth);
    if (matByName.mat_neko_bib) matByName.mat_neko_bib.color.set(p.bib);
    if (matByName.mat_neko_wood) matByName.mat_neko_wood.color.set(p.wood);
    if (matByName.mat_neko_gold) matByName.mat_neko_gold.color.set(p.gold);
    if (matByName.mat_neko_blush) matByName.mat_neko_blush.color.set(p.blush);
    if (matByName.mat_neko_eye) matByName.mat_neko_eye.color.set(p.eye);
    if (matByName.mat_neko_gem) {
      matByName.mat_neko_gem.color.set(gHex);
      setDayEmissive(matByName.mat_neko_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_neko_gem, gHex, 1.4);
    }
  });

  let drawerOffset = null;

  if (L.hasCushionPlinth) {
    const plinthGeo = makeRecessedPanel(
      L.plinthW, L.plinthH, L.plinthD,
      0.036 * S, 0.088 * S, 0.008 * S,
      { upAxis: '+z' }
    );
    const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plinthFootH + 0.006 * S, 0.052 * S, 0.006 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
        foot.position.set(
          sx * (L.plinthW * 0.5 - 0.038 * S),
          L.plinthFootH * 0.5 + 0.002 * S,
          sz * (L.plinthD * 0.5 - 0.038 * S)
        );
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.plinthFootH + L.plinthH * 0.5, L.plinthD * 0.5 - 0.044 * S], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.075 * S] },
      defaultOpenRatio: 0.15
    }));
    drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0.012 * S] });

    const drawerBoxGeo = makeRecessedPanel(L.plinthW * 0.68, L.plinthH * 0.62, 0.078 * S, 0.012 * S, L.plinthH * 0.36, 0.004 * S, { upAxis: '+y' });
    const drawerBox = makeMesh('plinth_fortune_drawer', drawerBoxGeo, matWood);
    drawerOffset.add(drawerBox);
    drawerBoxGeo.dispose();

    const pullRing = makeMesh('drawer_ring_pull', new THREE.TorusGeometry(0.012 * S, 0.0032 * S, 8, 14), matGold);
    pullRing.position.set(0, -0.002 * S, 0.042 * S);
    drawerOffset.add(pullRing);

    const miniCoinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.004 * S, 12);
    for (const [ci, cx, cz] of [[1, -0.022, 0.004], [2, 0.018, -0.006]]) {
      const coin = makeMesh(`drawer_lucky_coin_${ci}`, miniCoinGeo, matGold);
      coin.position.set(cx * S, 0.002 * S, cz * S);
      drawerOffset.add(coin);
    }
    miniCoinGeo.dispose();

    const cushionGeo = makeRoundedBox(
      L.cushionW, L.cushionH, L.cushionD,
      L.cushionH * 0.44, 2, roleProfile.smoothness || 2.35
    );
    const cushionMesh = markNamedPart(makeMesh('zabuton_cushion', cushionGeo, matCloth));
    cushionMesh.position.set(0, L.plinthFootH + L.plinthH + L.cushionH * 0.46, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pipeR = 0.0065 * S;
    const pipeY = L.plinthFootH + L.plinthH + L.cushionH * 0.48;
    const pw = L.cushionW * 0.49;
    const pd = L.cushionD * 0.49;
    const pipePts = [
      [-pw, pipeY, pd], [0, pipeY, pd * 1.03], [pw, pipeY, pd],
      [pw * 1.03, pipeY, 0], [pw, pipeY, -pd], [0, pipeY, -pd * 1.03],
      [-pw, pipeY, -pd], [-pw * 1.03, pipeY, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, pipeR, 28, 8, { closed: true });
    const pipeMesh = makeMesh('zabuton_gold_piping', pipeGeo, matGold);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.002 * S],
      [0.010 * S, 0.016 * S],
      [0.006 * S, 0.026 * S],
      [0.009 * S, 0.032 * S],
      [0.004 * S, 0.038 * S],
      [0, 0.040 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tassel = makeMesh(`zabuton_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matGold);
        tassel.position.set(sx * (L.cushionW * 0.48), pipeY - 0.034 * S, sz * (L.cushionD * 0.48));
        tassel.rotation.set(sz * 0.24, 0, -sx * 0.24);
        animGroup.add(tassel);
      }
    }
    tasselGeo.dispose();
  }

  const bodyProfile = [
    [0, 0],
    [L.rBodyMax * 0.78, 0.003 * S],
    [L.rBodyMax * 0.96, L.bodyH * 0.14],
    [L.rBodyMax * 1.02, L.bodyH * 0.34],
    [L.rBodyMax * 0.95, L.bodyH * 0.58],
    [L.rBodyMax * 0.78, L.bodyH * 0.80],
    [L.rNeck * 0.96, L.bodyH * 0.96],
    [L.rNeck * 0.82, L.bodyH + 0.018 * S],
    [0, L.bodyH + 0.020 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 24, [1.0, 1.0, 0.94]);
  const bodyMesh = markNamedPart(makeMesh('neko_torso_body', bodyGeo, matCeramic));
  bodyMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = makeLatheProfile([
    [0, -0.048 * S],
    [0.042 * S, -0.042 * S],
    [0.056 * S, -0.012 * S],
    [0.052 * S, 0.024 * S],
    [0.030 * S, 0.046 * S],
    [0, 0.052 * S]
  ], 14, [0.82, 1.0, 1.18]);
  const hindPawGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.068 * S, 0.014 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`neko_haunch_${tag}`, haunchGeo, matCeramic);
    haunch.position.set(sx * (L.rBodyMax * 0.68), L.bodyBaseY + 0.058 * S, 0.008 * S);
    haunch.rotation.y = sx * 0.24;
    animGroup.add(haunch);

    const hindPaw = makeMesh(`neko_hind_paw_${tag}`, hindPawGeo, matCeramic);
    hindPaw.position.set(sx * (L.rBodyMax * 0.62), L.bodyBaseY + 0.017 * S, L.rBodyMax * 0.62);
    hindPaw.rotation.y = sx * 0.34;
    animGroup.add(hindPaw);
  }
  haunchGeo.dispose();
  hindPawGeo.dispose();

  const tailPts = [
    [0, L.bodyBaseY + 0.042 * S, -L.rBodyMax * 0.72],
    [0.012 * S, L.bodyBaseY + 0.065 * S, -L.rBodyMax * 1.04],
    [0.028 * S, L.bodyBaseY + 0.118 * S, -L.rBodyMax * 1.12],
    [0.020 * S, L.bodyBaseY + 0.156 * S, -L.rBodyMax * 0.96]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.022 * S, 0.024 * S, 0.026 * S, 0.020 * S], 14, 10);
  const tailMesh = markNamedPart(makeMesh('neko_bobtail', tailGeo, matSpotB));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const backSpotGeo = makeCurvedPatch(0.095 * S, 0.088 * S, 0.010 * S, 0.55, 0.45, { segX: 8, segY: 8, oval: 0.85 });
  const backSpot = makeMesh('neko_back_calico_spot', backSpotGeo, matSpotA);
  backSpot.position.set(-0.026 * S, L.bodyBaseY + L.bodyH * 0.54, -L.rBodyMax * 0.86);
  backSpot.rotation.set(-0.14, Math.PI - 0.22, 0.15);
  animGroup.add(backSpot);
  backSpotGeo.dispose();

  const collarY = L.bodyBaseY + L.bodyH * 0.92;
  const rCollar = L.rNeck * 1.14;
  const collarPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    collarPts.push([Math.cos(a) * rCollar, collarY - Math.cos(a - Math.PI * 0.5) * 0.008 * S, Math.sin(a) * rCollar * 0.94]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 24, 10, { closed: true });
  const collarMesh = markNamedPart(makeMesh('neko_red_collar', collarGeo, matCloth));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bowKnot = makeMesh('collar_back_knot', makeRoundedBox(0.026 * S, 0.022 * S, 0.020 * S, 0.008 * S, 1, 2.2), matCloth);
  bowKnot.position.set(0, collarY - 0.004 * S, -rCollar * 0.98);
  animGroup.add(bowKnot);

  const bowLoopGeo = makeBeveledExtrude(
    [[0, 0], [0.042 * S, 0.020 * S], [0.048 * S, -0.012 * S], [0.010 * S, -0.016 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const loop = makeMesh(`collar_back_bow_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matCloth);
    loop.position.set(sx * 0.006 * S, collarY - 0.004 * S, -rCollar * 1.02);
    if (sx < 0) loop.rotation.y = Math.PI;
    loop.rotation.z = sx * -0.14;
    animGroup.add(loop);

    const ribbonPts = [
      [sx * 0.008 * S, collarY - 0.010 * S, -rCollar * 1.02],
      [sx * 0.024 * S, collarY - 0.045 * S, -rCollar * 1.12],
      [sx * 0.032 * S, collarY - 0.082 * S, -rCollar * 1.08]
    ];
    const ribGeo = makeTaperedTube(ribbonPts, [0.008 * S, 0.011 * S, 0.013 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
    animGroup.add(makeMesh(`collar_back_ribbon_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCloth));
    ribGeo.dispose();
  }
  bowLoopGeo.dispose();

  const bibGeo = makeCurvedPatch(0.118 * S, 0.088 * S, 0.012 * S, 0.65, 0.32, { segX: 10, segY: 8, oval: 0.72 });
  const bibMesh = markNamedPart(makeMesh('neko_festive_bib', bibGeo, matBib));
  bibMesh.position.set(0, collarY - 0.042 * S, L.rBodyMax * 0.78);
  bibMesh.rotation.x = -0.24;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const bellY = collarY - 0.032 * S;
  const bellZ = rCollar * 1.08;
  const bellGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.016 * S, -0.018 * S],
    [0.023 * S, -0.004 * S],
    [0.023 * S, 0.006 * S],
    [0.015 * S, 0.019 * S],
    [0, 0.022 * S]
  ], 16);
  const bellMesh = markNamedPart(makeMesh('neko_gold_bell', bellGeo, matGold));
  bellMesh.position.set(0, bellY, bellZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellRidge = makeMesh('neko_bell_ridge', new THREE.TorusGeometry(0.0235 * S, 0.0032 * S, 8, 16), matGold);
  bellRidge.rotation.x = Math.PI * 0.5;
  bellRidge.position.set(0, bellY, bellZ);
  animGroup.add(bellRidge);

  const bellLoop = makeMesh('neko_bell_loop', new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 10), matGold);
  bellLoop.position.set(0, bellY + 0.022 * S, bellZ - 0.003 * S);
  animGroup.add(bellLoop);

  const socketCollar = makeMesh('waving_arm_socket_rim', new THREE.TorusGeometry(0.038 * S, 0.0065 * S, 8, 16), matSpotB);
  socketCollar.rotation.y = Math.PI * 0.5;
  socketCollar.position.set(L.shoulderX + 0.004 * S, L.shoulderY, L.shoulderZ);
  animGroup.add(socketCollar);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.shoulderX, L.shoulderY, L.shoulderZ], {
    role: 'wave_lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 25] },
    defaultOpenRatio: waveAngle
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_wave_offset', { rot: [L.waveRad, 0, 0] });

  const waveArmPts = [
    [-0.012 * S, 0, 0],
    [0.032 * S, 0.020 * S, 0.012 * S],
    [0.044 * S, 0.088 * S, 0.024 * S],
    [0.038 * S, 0.148 * S, 0.036 * S]
  ];
  const waveArmGeo = makeTaperedTube(waveArmPts, [0.032 * S, 0.034 * S, 0.031 * S, 0.035 * S], 16, 12);
  const waveArmMesh = markNamedPart(makeMesh('waving_left_arm', waveArmGeo, matCeramic));
  leverOffset.add(waveArmMesh);
  waveArmGeo.dispose();

  const wavePawGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.048 * S, 0.020 * S, 2, 2.3);
  const wavePaw = makeMesh('waving_left_paw', wavePawGeo, matCeramic);
  wavePaw.position.set(0.038 * S, 0.162 * S, 0.042 * S);
  wavePaw.rotation.x = 0.24;
  leverOffset.add(wavePaw);
  wavePawGeo.dispose();

  const padMainGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.010 * S, 0.008 * S, 1, 2.2);
  const padMain = makeMesh('waving_paw_pad_main', padMainGeo, matBlush);
  padMain.position.set(0.038 * S, 0.156 * S, 0.064 * S);
  padMain.rotation.x = 0.24;
  leverOffset.add(padMain);
  padMainGeo.dispose();

  const toeGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
  for (const [ti, tx, ty] of [[1, -0.016, 0.020], [2, 0, 0.024], [3, 0.016, 0.020]]) {
    const toePad = makeMesh(`waving_paw_toe_${ti}`, toeGeo, matBlush);
    toePad.scale.set(1.0, 1.15, 0.55);
    toePad.position.set(0.038 * S + tx * S, 0.156 * S + ty * S, 0.064 * S);
    leverOffset.add(toePad);
  }
  toeGeo.dispose();

  const restArmPts = [
    [-L.rBodyMax * 0.72, L.bodyBaseY + L.bodyH * 0.68, 0.010 * S],
    [-L.rBodyMax * 0.94, L.bodyBaseY + L.bodyH * 0.50, 0.056 * S],
    [-L.rBodyMax * 0.48, L.bodyBaseY + L.bodyH * 0.36, L.rBodyMax * 0.86]
  ];
  const restArmGeo = makeTaperedTube(restArmPts, [0.030 * S, 0.032 * S, 0.028 * S], 14, 12);
  const restArm = markNamedPart(makeMesh('resting_right_arm', restArmGeo, matCeramic));
  animGroup.add(restArm);
  restArmGeo.dispose();

  const kobanPts = [];
  const kobanSegs = 20;
  for (let i = 0; i < kobanSegs; i++) {
    const a = (i / kobanSegs) * Math.PI * 2;
    kobanPts.push([Math.cos(a) * 0.054 * S, Math.sin(a) * 0.078 * S]);
  }
  const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    kobanPts, 0.014 * S, 0.004 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const kobanMesh = markNamedPart(makeMesh('lucky_koban_coin', kobanGeo, matGold));
  kobanMesh.position.set(-0.012 * S, L.bodyBaseY + L.bodyH * 0.38, L.rBodyMax * 0.96);
  kobanMesh.rotation.set(-0.10, -0.06, 0.14);
  animGroup.add(kobanMesh);
  kobanGeo.dispose();

  const matKobanDecal = makeCanvasDecal('mat_koban_calligraphy', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E6E1C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.42, h * 0.44, 0, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(130, 86, 16, 0.45)';
    ctx2d.lineWidth = 3;
    for (let y = h * 0.18; y <= h * 0.82; y += h * 0.08) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, y);
      ctx2d.lineTo(w * 0.84, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#523109';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('千', w * 0.5, h * 0.28, w * 0.58);
    ctx2d.fillText('萬', w * 0.5, h * 0.51, w * 0.58);
    ctx2d.fillText('両', w * 0.5, h * 0.74, w * 0.58);
  }, { width: 256, height: 320, roughness: 0.28, metalness: 0.35 });

  mountSurfaceDecal('koban_kanji_decal', kobanMesh, matKobanDecal, [0.092 * S, 0.132 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const headGeo = makeLatheProfile([
    [0, -L.rHeadY * 0.96],
    [L.rHeadX * 0.62, -L.rHeadY * 0.88],
    [L.rHeadX * 0.98, -L.rHeadY * 0.42],
    [L.rHeadX * 1.02, -L.rHeadY * 0.06],
    [L.rHeadX * 0.92, L.rHeadY * 0.42],
    [L.rHeadX * 0.68, L.rHeadY * 0.80],
    [L.rHeadX * 0.34, L.rHeadY * 0.98],
    [0, L.rHeadY * 1.02]
  ], 26, [1.0, 1.0, L.rHeadZ / L.rHeadX]);
  const headMesh = markNamedPart(makeMesh('neko_head', headGeo, matCeramic));
  headMesh.position.set(0, L.headCenterY, 0.004 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  const earOuterPts = [
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.018 * S, 0.062 * S],
    [0, 0.084 * S],
    [-0.018 * S, 0.062 * S]
  ];
  const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.026 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const earInnerPts = [
    [-0.020 * S, 0.008 * S],
    [0.020 * S, 0.008 * S],
    [0, 0.058 * S]
  ];
  const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.008 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earMat = sx > 0 ? matSpotA : matCeramic;
    const earOuter = markNamedPart(makeMesh(`neko_ear_${tag}`, earOuterGeo, earMat));
    earOuter.position.set(sx * L.rHeadX * 0.62, L.headCenterY + L.rHeadY * 0.62, -0.004 * S);
    earOuter.rotation.set(0.10, sx * 0.16, -sx * 0.42);
    animGroup.add(earOuter);

    const earInner = makeMesh(`neko_ear_inner_${tag}`, earInnerGeo, matBlush);
    earInner.position.set(sx * L.rHeadX * 0.62, L.headCenterY + L.rHeadY * 0.62, 0.010 * S);
    earInner.rotation.set(0.10, sx * 0.16, -sx * 0.42);
    animGroup.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  const headSpotGeo = makeCurvedPatch(0.072 * S, 0.056 * S, 0.008 * S, 0.72, 0.58, { segX: 8, segY: 8, oval: 0.85 });
  const headSpotL = makeMesh('neko_head_calico_spot_l', headSpotGeo, matSpotA);
  headSpotL.position.set(L.rHeadX * 0.48, L.headCenterY + L.rHeadY * 0.52, L.rHeadZ * 0.60);
  headSpotL.rotation.set(-0.48, 0.52, -0.30);
  animGroup.add(headSpotL);

  const headSpotR = makeMesh('neko_head_calico_spot_r', headSpotGeo, matSpotB);
  headSpotR.position.set(-L.rHeadX * 0.52, L.headCenterY + L.rHeadY * 0.46, -L.rHeadZ * 0.46);
  headSpotR.rotation.set(-0.42, Math.PI - 0.68, 0.25);
  animGroup.add(headSpotR);
  headSpotGeo.dispose();

  const eyeY = L.headCenterY + L.rHeadY * 0.06;
  const eyeZ = L.rHeadZ * 0.94;
  const eyeX = L.rHeadX * 0.42;

  const blushGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const catchGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyePts = [
      [sx * (eyeX - 0.020 * S), eyeY - 0.004 * S, eyeZ - 0.004 * S],
      [sx * eyeX, eyeY + 0.012 * S, eyeZ + 0.006 * S],
      [sx * (eyeX + 0.020 * S), eyeY - 0.004 * S, eyeZ - 0.004 * S]
    ];
    const eyeGeo = makeTaperedTube(eyePts, [0.0045 * S, 0.0075 * S, 0.0045 * S], 12, 8);
    animGroup.add(makeMesh(`neko_eye_${tag}`, eyeGeo, matEye));
    eyeGeo.dispose();

    const catchlight = makeMesh(`neko_eye_catchlight_${tag}`, catchGeo, matCatchlight, false);
    catchlight.position.set(sx * (eyeX - 0.004 * S), eyeY + 0.011 * S, eyeZ + 0.011 * S);
    animGroup.add(catchlight);

    const blush = makeMesh(`neko_cheek_blush_${tag}`, blushGeo, matBlush, false);
    blush.scale.set(1.25, 0.68, 0.35);
    blush.position.set(sx * (L.rHeadX * 0.62), L.headCenterY - L.rHeadY * 0.18, L.rHeadZ * 0.84);
    blush.rotation.y = sx * 0.45;
    animGroup.add(blush);

    for (const [wi, wyOff, wAng] of [[1, 0.008, 0.14], [2, -0.004, 0.0], [3, -0.016, -0.14]]) {
      const whiskPts = [
        [sx * (L.rHeadX * 0.72), L.headCenterY - L.rHeadY * 0.16 + wyOff * S, L.rHeadZ * 0.76],
        [sx * (L.rHeadX * 1.04), L.headCenterY - L.rHeadY * 0.16 + (wyOff + Math.sin(wAng) * 0.024) * S, L.rHeadZ * 0.72]
      ];
      const whiskGeo = makeTaperedTube(whiskPts, [0.0028 * S, 0.0014 * S], 6, 6);
      animGroup.add(makeMesh(`neko_whisker_${tag}_${wi}`, whiskGeo, matEye, false));
      whiskGeo.dispose();
    }
  }
  blushGeo.dispose();
  catchGeo.dispose();

  const noseGeo = makeBeveledExtrude(
    [[-0.010 * S, 0.006 * S], [0.010 * S, 0.006 * S], [0, -0.008 * S]],
    0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const noseMesh = makeMesh('neko_button_nose', noseGeo, matBlush);
  noseMesh.position.set(0, L.headCenterY - L.rHeadY * 0.12, L.rHeadZ * 1.01);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const mouthPts = [
      [0, L.headCenterY - L.rHeadY * 0.22, L.rHeadZ * 1.00],
      [sx * 0.011 * S, L.headCenterY - L.rHeadY * 0.30, L.rHeadZ * 0.99],
      [sx * 0.022 * S, L.headCenterY - L.rHeadY * 0.24, L.rHeadZ * 0.96]
    ];
    const mouthGeo = makeTaperedTube(mouthPts, [0.0032 * S, 0.0036 * S, 0.0026 * S], 8, 6);
    animGroup.add(makeMesh(`neko_smile_${sx > 0 ? 'l' : 'r'}`, mouthGeo, matEye, false));
    mouthGeo.dispose();
  }

  const gemY = L.headCenterY + L.rHeadY * 0.56;
  const gemZ = L.rHeadZ * 0.88;
  const gemBezel = makeMesh('forehead_charm_bezel', new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 14), matGold);
  gemBezel.position.set(0, gemY, gemZ);
  gemBezel.rotation.x = -0.45;
  animGroup.add(gemBezel);

  const foreheadGem = markNamedPart(makeMesh(
    'forehead_lucky_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))),
    matGem,
    false
  ));
  foreheadGem.position.set(0, gemY, gemZ + 0.004 * S);
  foreheadGem.rotation.set(-0.45, Math.PI * 0.25, 0);
  animGroup.add(foreheadGem);

  const slot1Y = L.hasCushionPlinth ? (L.plinthFootH + L.plinthH) : 0;
  const slot1Z = L.hasCushionPlinth ? (L.plinthD * 0.5 + 0.03 * S) : (L.rBodyMax * 1.15);
  addSocket('slot_1', animGroup, [0, slot1Y, slot1Z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.rHeadY * 1.02, 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'hat', 'vfx_status']
  });
  if (drawerOffset) {
    addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  } else {
    addSocket('interior_socket', animGroup, [0, L.bodyBaseY + 0.04 * S, L.rBodyMax * 1.15], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_maneki_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_waving_paw',
    type: 'capsule',
    parentNode: leverOffset,
    layer: 'mechanism'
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