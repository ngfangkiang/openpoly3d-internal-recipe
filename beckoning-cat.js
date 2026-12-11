// Asset: beckoning_cat | Pack: holiday | OpenPoly3D V1.0 Recipe
// Seated Maneki-Neko figurine on embroidered zabuton cushion with hinged beckoning paw & golden Koban coin.

export const meta = {
  id: 'beckoning_cat',
  name: 'Beckoning Cat',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'lucky_charm', 'customizable_colorway'],
  sceneTags: ['holiday', 'maneki_neko', 'beckoning_cat', 'lucky_cat', 'fortune', 'figurine', 'east_asian'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the cat head for stacking mini charms, coins, or festive hats',
    slot_1: 'Front cushion lip in front of the figurine for coins, incense, or small offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'calico_classic',
      options: ['calico_classic', 'imperial_gold', 'sakura_blush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasCushionBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKobanCoin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beckonAngle: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Classic Calico Lucky Cat',
      values: { colorway: 'calico_classic', accentColor: '', hasCushionBase: true, hasKobanCoin: true, beckonAngle: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Porcelain Charm',
      values: { colorway: 'sakura_blush', accentColor: '', hasCushionBase: false, hasKobanCoin: false, beckonAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Fortune Cat',
      values: { colorway: 'imperial_gold', accentColor: '', hasCushionBase: true, hasKobanCoin: true, beckonAngle: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Lantern Glow Lucky Cat',
      values: { colorway: 'calico_classic', accentColor: '#FF9E2C', hasCushionBase: true, hasKobanCoin: true, beckonAngle: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plinth-Mounted Sakura Cat',
      values: { colorway: 'sakura_blush', accentColor: '#FF3B6B', hasCushionBase: false, hasKobanCoin: true, beckonAngle: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'red_paper_lantern',
    'lucky_coin_dish',
    'festive_daruma_doll',
    'ceramic_tea_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['calico_classic', 'imperial_gold', 'sakura_blush'], 'calico_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasCushionBase = options.hasCushionBase !== undefined ? Boolean(options.hasCushionBase) : true;
  const hasKobanCoin = options.hasKobanCoin !== undefined ? Boolean(options.hasKobanCoin) : true;
  const beckonAngle = clamp(options.beckonAngle, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasCushionBase, hasKobanCoin, beckonAngle, nightMode, scale: scaleVal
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
    calico_classic: {
      body: '#FFF6E8',
      patchWarm: '#E57A34',
      patchDark: '#2E323B',
      cushion: '#B82534',
      bib: '#D6323F',
      gold: '#E5B23E',
      blush: '#FF8E8E',
      eye: '#1D2028',
      gem: '#FF9E2C'
    },
    imperial_gold: {
      body: '#F2C14E',
      patchWarm: '#D48C28',
      patchDark: '#6B3E1E',
      cushion: '#7A1C2A',
      bib: '#C92B3B',
      gold: '#FFE074',
      blush: '#FF9980',
      eye: '#241B15',
      gem: '#FF3B6B'
    },
    sakura_blush: {
      body: '#FFE8EE',
      patchWarm: '#F497B0',
      patchDark: '#A64D6E',
      cushion: '#C94A6A',
      bib: '#E04868',
      gold: '#E8BC58',
      blush: '#FF7597',
      eye: '#2A1F2B',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.calico_classic;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const cushionW = 0.54 * S;
  const cushionD = 0.52 * S;
  const cushionH = 0.086 * S;
  const plinthH = 0.026 * S;
  const seatY = hasCushionBase ? cushionH - 0.012 * S : plinthH - 0.005 * S;
  const bodyH = 0.33 * S;
  const bodyBellyR = 0.194 * S;
  const rNeck = 0.122 * S;
  const headCenterY = seatY + bodyH + 0.098 * S;
  const headZ = 0.008 * S;
  const headRx = 0.184 * S;
  const headRy = 0.148 * S;
  const headRz = 0.168 * S;
  const shoulderX = 0.148 * S;
  const shoulderY = seatY + 0.258 * S;
  const shoulderZ = 0.028 * S;
  const rBell = 0.036 * S;

  const L = strictLayout({
    S, hasCushionBase, hasKobanCoin,
    cushionW, cushionD, cushionH, plinthH, seatY,
    bodyH, bodyBellyR, rNeck,
    headCenterY, headZ, headRx, headRy, headRz,
    shoulderX, shoulderY, shoulderZ, rBell
  });

  const matPorcelain = makeMat('mat_cat_porcelain', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matPatchWarm = makeMat('mat_cat_patch_warm', 'secondary_trim', {
    color: pal.patchWarm, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.20,
    aoMode: 'warm'
  });
  const matPatchDark = makeMat('mat_cat_patch_dark', 'secondary_trim', {
    color: pal.patchDark, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.30, clearcoatRoughness: 0.22
  });
  const matCushion = makeMat('mat_cushion_cloth', 'cloth_accent', {
    color: pal.cushion, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    aoMode: 'warm'
  });
  const matBib = makeMat('mat_bib_cloth', 'cloth_accent', {
    color: pal.bib, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35,
    aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_plinth_lacquer', 'wood_natural', {
    color: '#3A1E1E', roughness: 0.44, metalness: 0.04,
    clearcoat: 0.40, clearcoatRoughness: 0.18
  });
  const matGold = makeMat('mat_gold_hardware', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBlush = makeMat('mat_blush_pink', 'organic_skin', {
    color: pal.blush, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matEye = makeMat('mat_eye_gloss', 'glass_clear', {
    color: pal.eye, roughness: 0.10, metalness: 0.12
  });
  const matGem = makeMat('mat_fortune_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBibDecal = makeCanvasDecal('mat_bib_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 6;
    for (let row = 0; row < 3; row++) {
      for (let col = -1; col <= 4; col++) {
        const cx = col * 64 + (row % 2) * 32;
        const cy = 54 + row * 48;
        for (const r of [26, 16]) {
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, r, Math.PI, Math.PI * 2);
          ctx2d.stroke();
        }
      }
    }
    ctx2d.strokeStyle = '#FFE484';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE484';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', w * 0.5, h * 0.54, 72);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.28, alphaTest: 0.15 });

  const matKobanDecal = makeCanvasDecal('mat_koban_calligraphy', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B4210';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.39, h * 0.43, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2B08';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('千', w * 0.5, h * 0.26, w * 0.65);
    ctx2d.fillText('万', w * 0.5, h * 0.50, w * 0.65);
    ctx2d.fillText('両', w * 0.5, h * 0.74, w * 0.65);
  }, {
    width: 256, height: 256, roughness: 0.26, metalness: 0.45, alphaTest: 0.15,
    dayEmissive: '#5A3A0A', dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.calico_classic;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cat_porcelain) matByName.mat_cat_porcelain.color.set(p.body);
    if (matByName.mat_cat_patch_warm) matByName.mat_cat_patch_warm.color.set(p.patchWarm);
    if (matByName.mat_cat_patch_dark) matByName.mat_cat_patch_dark.color.set(p.patchDark);
    if (matByName.mat_cushion_cloth) matByName.mat_cushion_cloth.color.set(p.cushion);
    if (matByName.mat_bib_cloth) matByName.mat_bib_cloth.color.set(p.bib);
    if (matByName.mat_gold_hardware) matByName.mat_gold_hardware.color.set(p.gold);
    if (matByName.mat_blush_pink) matByName.mat_blush_pink.color.set(p.blush);
    if (matByName.mat_eye_gloss) matByName.mat_eye_gloss.color.set(p.eye);
    if (matByName.mat_fortune_gem) {
      matByName.mat_fortune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_fortune_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_fortune_gem, gHex, 1.45);
    }
    if (matByName.mat_koban_calligraphy) {
      setDayEmissive(matByName.mat_koban_calligraphy, '#5A3A0A', 0.08);
      setNightEmissive(matByName.mat_koban_calligraphy, gHex, 0.85);
    }
  });

  // 1. Base: Embroidered Zabuton Cushion or Lacquered Plinth
  if (L.hasCushionBase) {
    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.036 * S, {
      segments: 3, smoothness: Math.min(2.4, roleProfile.smoothness), taper: 0.94
    });
    const cushionMesh = markNamedPart(makeMesh('zabuton_cushion', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.cushionH * 0.5, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pipeHalfW = L.cushionW * 0.492;
    const pipeHalfD = L.cushionD * 0.492;
    const pipeY = L.cushionH * 0.50;
    const pipePts = [
      [-pipeHalfW, pipeY, -pipeHalfD], [0, pipeY, -pipeHalfD - 0.006 * S], [pipeHalfW, pipeY, -pipeHalfD],
      [pipeHalfW + 0.006 * S, pipeY, 0], [pipeHalfW, pipeY, pipeHalfD], [0, pipeY, pipeHalfD + 0.006 * S],
      [-pipeHalfW, pipeY, pipeHalfD], [-pipeHalfW - 0.006 * S, pipeY, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.011 * S, 36, 8, { closed: true });
    const pipeMesh = makeMesh('cushion_gold_piping', pipeGeo, matGold);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const tasselSkirtGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.017 * S, 0.028 * S], [0.008 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const knotGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.cushionW * 0.475);
        const cz = sz * (L.cushionD * 0.475);
        const cordGeo = makeTaperedTube([
          [cx - sx * 0.012 * S, L.cushionH * 0.52, cz - sz * 0.012 * S],
          [cx + sx * 0.022 * S, L.cushionH * 0.44, cz + sz * 0.022 * S],
          [cx + sx * 0.032 * S, 0.046 * S, cz + sz * 0.032 * S]
        ], 0.007 * S, 8, 6);
        animGroup.add(makeMesh(`cushion_cord_${tag}`, cordGeo, matGold));
        cordGeo.dispose();

        const knot = makeMesh(`cushion_knot_${tag}`, knotGeo, matGold);
        knot.position.set(cx + sx * 0.029 * S, 0.050 * S, cz + sz * 0.029 * S);
        animGroup.add(knot);

        const skirt = makeMesh(`cushion_tassel_${tag}`, tasselSkirtGeo, matBib);
        skirt.position.set(cx + sx * 0.033 * S, 0.005 * S, cz + sz * 0.033 * S);
        skirt.rotation.set(sz * 0.14, 0, -sx * 0.14);
        animGroup.add(skirt);
      }
    }
    tasselSkirtGeo.dispose();
    knotGeo.dispose();
  } else {
    const plinthGeo = makeLatheProfile([
      [0, 0], [0.235 * S, 0], [0.238 * S, 0.008 * S], [0.222 * S, L.plinthH], [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('lacquer_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      rimPts.push([Math.cos(a) * 0.226 * S, L.plinthH - 0.005 * S, Math.sin(a) * 0.226 * S]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.006 * S, 28, 6, { closed: true });
    animGroup.add(makeMesh('plinth_gold_rim', rimGeo, matGold));
    rimGeo.dispose();
  }

  // 2. Seated Porcelain Cat Torso, Haunches, Hind Paws & Curled Tail
  const bodyProfile = [
    [0, 0],
    [0.156 * S, 0],
    [0.188 * S, 0.055 * S],
    [L.bodyBellyR, 0.135 * S],
    [0.172 * S, 0.225 * S],
    [0.142 * S, 0.285 * S],
    [L.rNeck, 0.318 * S],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 26, [1.05, 1.0, 0.96]);
  const bodyMesh = markNamedPart(makeMesh('cat_torso', bodyGeo, matPorcelain));
  bodyMesh.position.set(0, L.seatY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 0.98, scaleZ: 1.18, seed: 3
  });
  const hindPawGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 12, hSeg: 8, amp: 0.015, freq: 2.0, scaleX: 1.02, scaleY: 0.68, scaleZ: 1.24, seed: 5
  });
  const toeBeanGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`cat_haunch_${tag}`, haunchGeo, matPorcelain);
    haunch.position.set(sx * 0.142 * S, L.seatY + 0.092 * S, 0.015 * S);
    haunch.rotation.set(0.12, sx * 0.22, -sx * 0.10);
    animGroup.add(haunch);

    const hindPaw = makeMesh(`cat_hind_paw_${tag}`, hindPawGeo, matPorcelain);
    hindPaw.position.set(sx * 0.098 * S, L.seatY + 0.036 * S, 0.158 * S);
    hindPaw.rotation.y = sx * 0.24;
    animGroup.add(hindPaw);

    for (const [ti, tx] of [[-0.018, -1], [0, 0], [0.018, 1]].entries()) {
      const toe = makeMesh(`hind_toe_${tag}_${ti}`, toeBeanGeo, matBlush);
      toe.position.set(sx * 0.098 * S + tx[0] * S, L.seatY + 0.034 * S, 0.214 * S - Math.abs(tx[1]) * 0.008 * S);
      animGroup.add(toe);
    }
  }
  haunchGeo.dispose();
  hindPawGeo.dispose();

  // Calico Asymmetric Patches (Front, Side & Back-3/4 Polish)
  const patchBackGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.42, seed: 11
  });
  const patchBackWarm = makeMesh('calico_patch_back_l', patchBackGeo, matPatchWarm);
  patchBackWarm.position.set(0.098 * S, L.seatY + 0.165 * S, -0.132 * S);
  patchBackWarm.rotation.set(0.12, -0.58, 0.22);
  animGroup.add(patchBackWarm);

  const patchBackDark = makeMesh('calico_patch_back_r', patchBackGeo, matPatchDark);
  patchBackDark.scale.set(0.76, 0.72, 0.85);
  patchBackDark.position.set(-0.112 * S, L.seatY + 0.115 * S, -0.128 * S);
  patchBackDark.rotation.set(-0.10, 0.65, -0.18);
  animGroup.add(patchBackDark);
  patchBackGeo.dispose();

  // Curled Lucky Tail (Asymmetric Rear-Right Sweep)
  const tailPts = [
    [0, L.seatY + 0.058 * S, -0.145 * S],
    [-0.085 * S, L.seatY + 0.052 * S, -0.195 * S],
    [-0.175 * S, L.seatY + 0.072 * S, -0.165 * S],
    [-0.212 * S, L.seatY + 0.135 * S, -0.095 * S],
    [-0.205 * S, L.seatY + 0.198 * S, -0.045 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.026 * S, 0.031 * S, 0.034 * S, 0.036 * S, 0.028 * S], 20, 10, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('cat_curled_tail', tailGeo, matPorcelain));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailTipGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 13 });
  const tailTip = makeMesh('cat_tail_tip', tailTipGeo, matPatchWarm);
  tailTip.position.set(-0.204 * S, L.seatY + 0.206 * S, -0.040 * S);
  animGroup.add(tailTip);
  tailTipGeo.dispose();

  // 3. Red Silk Collar, Back Bow Knot, Scalloped Bib & Golden Suzu Bell
  const collarPts = [];
  const collarY = L.seatY + L.bodyH - 0.014 * S;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    collarPts.push([Math.cos(a) * (L.rNeck + 0.016 * S), collarY, Math.sin(a) * (L.rNeck + 0.010 * S)]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.023 * S, 28, 10, { closed: true });
  const collarMesh = markNamedPart(makeMesh('cat_silk_collar', collarGeo, matBib));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Rear Collar Bow Knot (Back-3/4 Polish)
  const bowKnot = makeMesh('collar_bow_knot', makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.85, seed: 17 }), matBib);
  bowKnot.position.set(0, collarY - 0.004 * S, -(L.rNeck + 0.026 * S));
  animGroup.add(bowKnot);

  const bowLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.010 * S], [0.068 * S, 0.036 * S], [0.076 * S, 0.0], [0.064 * S, -0.032 * S], [0, -0.010 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const loop = makeMesh(`collar_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matBib);
    loop.position.set(sx * 0.012 * S, collarY - 0.004 * S, -(L.rNeck + 0.026 * S));
    loop.rotation.set(0.14, sx < 0 ? Math.PI : 0, sx * 0.14);
    animGroup.add(loop);

    const ribbonGeo = makeTaperedTube([
      [sx * 0.014 * S, collarY - 0.014 * S, -(L.rNeck + 0.024 * S)],
      [sx * 0.038 * S, collarY - 0.068 * S, -(L.rNeck + 0.044 * S)],
      [sx * 0.052 * S, collarY - 0.118 * S, -(L.rNeck + 0.052 * S)]
    ], [0.014 * S, 0.018 * S, 0.022 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
    animGroup.add(makeMesh(`collar_ribbon_tail_${sx > 0 ? 'l' : 'r'}`, ribbonGeo, matBib));
    ribbonGeo.dispose();
  }
  bowLoopGeo.dispose();

  // Scalloped Front Bib + Motif Decal
  const bibGeo = makeCurvedPatch(0.185 * S, 0.125 * S, 0.014 * S, 3.2 / S, 1.4 / S, { segX: 12, segY: 8, oval: 0.65 });
  const bibMesh = markNamedPart(makeMesh('cat_scalloped_bib', bibGeo, matBib));
  bibMesh.position.set(0, collarY - 0.058 * S, L.rNeck + 0.040 * S);
  bibMesh.rotation.x = -0.28;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  mountSurfaceDecal('bib_fortune_decal', bibMesh, matBibDecal, [0.115 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Golden Suzu Bell + Emissive Fortune Gem
  const bellRing = makeMesh('bell_hang_ring', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12), matGold);
  bellRing.position.set(0, collarY - 0.018 * S, L.rNeck + 0.034 * S);
  animGroup.add(bellRing);

  const bellGeo = makeLatheProfile([
    [0, -L.rBell],
    [L.rBell * 0.68, -L.rBell * 0.78],
    [L.rBell * 0.98, -L.rBell * 0.14],
    [L.rBell * 1.08, 0],
    [L.rBell * 0.98, L.rBell * 0.14],
    [L.rBell * 0.68, L.rBell * 0.78],
    [0, L.rBell]
  ], 18);
  const bellMesh = markNamedPart(makeMesh('golden_suzu_bell', bellGeo, matGold));
  bellMesh.position.set(0, collarY - 0.044 * S, L.rNeck + 0.048 * S);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellSlitGeo = makeRoundedBox(L.rBell * 1.35, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  const bellSlit = makeMesh('bell_acoustic_slit', bellSlitGeo, matEye);
  bellSlit.position.set(0, collarY - 0.056 * S, L.rNeck + 0.048 * S + L.rBell * 0.78);
  animGroup.add(bellSlit);
  bellSlitGeo.dispose();

  const bellGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const bellGem = markNamedPart(makeMesh('bell_fortune_gem', bellGemGeo, matGem, false));
  bellGem.position.set(0, collarY - 0.036 * S, L.rNeck + 0.048 * S + L.rBell * 0.96);
  animGroup.add(bellGem);
  bellGemGeo.dispose();

  // 4. Sculpted Chubby Cat Head, Ears & Expressive Face
  const headProfile = [
    [0, -L.headRy],
    [0.095 * S, -L.headRy * 0.92],
    [0.156 * S, -L.headRy * 0.45],
    [0.168 * S, 0.0],
    [0.146 * S, L.headRy * 0.56],
    [0.088 * S, L.headRy * 0.90],
    [0, L.headRy]
  ];
  const headGeo = makeLatheProfile(headProfile, 26, [L.headRx / (0.168 * S), 1.0, L.headRz / (0.168 * S)]);
  const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matPorcelain));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Asymmetric Calico Forehead & Ear Patch
  const headPatchGeo = makeSmoothBlob(0.072 * S, {
    wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.12, scaleY: 0.72, scaleZ: 0.95, seed: 23
  });
  const headPatchL = makeMesh('calico_head_patch_l', headPatchGeo, matPatchWarm);
  headPatchL.position.set(0.076 * S, L.headCenterY + 0.096 * S, L.headZ + 0.035 * S);
  headPatchL.rotation.set(0.28, -0.25, -0.45);
  animGroup.add(headPatchL);

  const headPatchR = makeMesh('calico_head_patch_r', headPatchGeo, matPatchDark);
  headPatchR.scale.set(0.72, 0.65, 0.76);
  headPatchR.position.set(-0.088 * S, L.headCenterY + 0.082 * S, L.headZ - 0.042 * S);
  headPatchR.rotation.set(-0.22, 0.35, 0.42);
  animGroup.add(headPatchR);
  headPatchGeo.dispose();

  // Pointed Ears (Outer Porcelain + Inner Pink Hollow)
  const earOuterGeo = makeBeveledExtrude(
    [[-0.056 * S, -0.022 * S], [0.056 * S, -0.022 * S], [0.012 * S, 0.106 * S], [-0.012 * S, 0.106 * S]],
    0.046 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  );
  const earInnerGeo = makeBeveledExtrude(
    [[-0.034 * S, -0.008 * S], [0.034 * S, -0.008 * S], [0.006 * S, 0.072 * S], [-0.006 * S, 0.072 * S]],
    0.014 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earOuter = markNamedPart(makeMesh(`cat_ear_${tag}`, earOuterGeo, sx > 0 ? matPatchWarm : matPorcelain));
    earOuter.position.set(sx * 0.112 * S, L.headCenterY + 0.112 * S, L.headZ - 0.006 * S);
    earOuter.rotation.set(0.10, sx * 0.18, -sx * 0.34);
    animGroup.add(earOuter);

    const earInner = makeMesh(`cat_ear_inner_${tag}`, earInnerGeo, matBlush);
    earInner.position.set(sx * 0.112 * S, L.headCenterY + 0.112 * S, L.headZ + 0.016 * S);
    earInner.rotation.set(0.10, sx * 0.18, -sx * 0.34);
    animGroup.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Happy Crescent Eyes, Rosy Cheeks, Whiskers, Button Nose & Omega Mouth
  const cheekGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.42, seed: 31 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ex = sx * 0.072 * S;
    const ey = L.headCenterY + 0.018 * S;
    const ez = L.headZ + L.headRz * 0.94;
    const eyeArcGeo = makeTaperedTube([
      [ex - sx * 0.032 * S, ey - 0.004 * S, ez + 0.004 * S],
      [ex, ey + 0.020 * S, ez + 0.010 * S],
      [ex + sx * 0.034 * S, ey - 0.008 * S, ez - 0.006 * S]
    ], [0.006 * S, 0.010 * S, 0.006 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`cat_eye_arc_${tag}`, eyeArcGeo, matEye));
    eyeArcGeo.dispose();

    const cheek = makeMesh(`cat_cheek_blush_${tag}`, cheekGeo, matBlush);
    cheek.position.set(sx * 0.118 * S, L.headCenterY - 0.022 * S, L.headZ + L.headRz * 0.76);
    cheek.rotation.y = sx * 0.56;
    animGroup.add(cheek);

    for (const [wi, dy, rotZ] of [[1, 0.012, 0.12], [2, -0.004, 0.0], [3, -0.020, -0.14]]) {
      const wGeo = makeTaperedTube([
        [sx * 0.118 * S, L.headCenterY - 0.014 * S + dy * S, L.headZ + L.headRz * 0.74],
        [sx * 0.188 * S, L.headCenterY - 0.014 * S + (dy + rotZ * 0.06) * S, L.headZ + L.headRz * 0.52]
      ], [0.0055 * S, 0.003 * S], 6, 6, { capEnds: true });
      animGroup.add(makeMesh(`cat_whisker_${tag}_${wi}`, wGeo, matEye));
      wGeo.dispose();
    }
  }
  cheekGeo.dispose();

  const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.72, seed: 37 });
  const noseMesh = makeMesh('cat_button_nose', noseGeo, matBlush);
  noseMesh.position.set(0, L.headCenterY - 0.012 * S, L.headZ + L.headRz * 0.99);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const mGeo = makeTaperedTube([
      [0, L.headCenterY - 0.022 * S, L.headZ + L.headRz * 0.97],
      [sx * 0.016 * S, L.headCenterY - 0.040 * S, L.headZ + L.headRz * 0.95],
      [sx * 0.036 * S, L.headCenterY - 0.030 * S, L.headZ + L.headRz * 0.92]
    ], [0.005 * S, 0.0055 * S, 0.004 * S], 10, 6, { capEnds: true });
    animGroup.add(makeMesh(`cat_mouth_${sx > 0 ? 'l' : 'r'}`, mGeo, matEye));
    mGeo.dispose();
  }

  // Forehead Tabby Stripes (Top-Down & Front Polish)
  for (const [si, sx] of [[1, -0.024], [2, 0], [3, 0.024]]) {
    const sGeo = makeTaperedTube([
      [sx * S, L.headCenterY + 0.122 * S, L.headZ + L.headRz * 0.42],
      [sx * 0.88 * S, L.headCenterY + 0.084 * S, L.headZ + L.headRz * 0.80]
    ], [0.005 * S, 0.007 * S], 8, 6, { capEnds: true });
    animGroup.add(makeMesh(`forehead_stripe_${si}`, sGeo, matGold));
    sGeo.dispose();
  }

  // 5. Right Arm (Resting / Holding Golden Koban Coin)
  const rightArmGeo = makeTaperedTube([
    [-L.shoulderX + 0.018 * S, L.shoulderY - 0.012 * S, L.shoulderZ - 0.010 * S],
    [-0.174 * S, L.seatY + 0.195 * S, 0.088 * S],
    [-0.105 * S, L.seatY + 0.155 * S, 0.168 * S]
  ], [0.046 * S, 0.044 * S, 0.042 * S], 14, 10, { capEnds: true });
  const rightArm = markNamedPart(makeMesh('cat_right_arm', rightArmGeo, matPorcelain));
  animGroup.add(rightArm);
  rightArmGeo.dispose();

  const rightPaw = makeMesh('cat_right_paw', makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.08, seed: 41 }), matPorcelain);
  rightPaw.position.set(-0.095 * S, L.seatY + 0.152 * S, 0.174 * S);
  animGroup.add(rightPaw);

  if (L.hasKobanCoin) {
    const kobanPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      kobanPts.push([Math.cos(a) * 0.062 * S, Math.sin(a) * 0.098 * S]);
    }
    const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kobanPts, 0.020 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const kobanMesh = markNamedPart(makeMesh('golden_koban_coin', kobanGeo, matGold));
    kobanMesh.position.set(-0.036 * S, L.seatY + 0.162 * S, 0.188 * S);
    kobanMesh.rotation.set(-0.14, -0.20, 0.12);
    animGroup.add(kobanMesh);
    kobanGeo.dispose();

    mountSurfaceDecal('koban_calligraphy_decal', kobanMesh, matKobanDecal, [0.102 * S, 0.164 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 6. Left Beckoning Arm — Hinged Mechanism (lever_pivot, Zeroed Rest Pose)
  const socketCollarGeo = makeLatheProfile([
    [0, -0.016 * S], [0.056 * S, -0.016 * S], [0.060 * S, 0.008 * S], [0.048 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const socketCollar = makeMesh('beckon_shoulder_socket', socketCollarGeo, matPorcelain);
  socketCollar.position.set(L.shoulderX - 0.012 * S, L.shoulderY, L.shoulderZ);
  socketCollar.rotation.z = -Math.PI * 0.5;
  animGroup.add(socketCollar);
  socketCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.shoulderX, L.shoulderY, L.shoulderZ], {
    role: 'beckon_paw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 24] },
    defaultOpenRatio: beckonAngle
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_beckon_offset', {
    rot: [-0.32 + beckonAngle * 0.68, 0, 0]
  });

  const leftArmGeo = makeTaperedTube([
    [-0.022 * S, -0.006 * S, -0.004 * S],
    [0.026 * S, 0.036 * S, 0.022 * S],
    [0.034 * S, 0.128 * S, 0.044 * S],
    [0.022 * S, 0.198 * S, 0.058 * S]
  ], [0.046 * S, 0.048 * S, 0.046 * S, 0.042 * S], 16, 10, { capEnds: true });
  const leftArm = markNamedPart(makeMesh('beckon_left_arm', leftArmGeo, matPorcelain));
  leverOffset.add(leftArm);
  leftArmGeo.dispose();

  const leftPaw = markNamedPart(makeMesh('beckon_left_paw', makeSmoothBlob(0.052 * S, {
    wSeg: 12, hSeg: 10, amp: 0.012, scaleX: 1.06, scaleY: 0.96, scaleZ: 0.88, seed: 47
  }), matPorcelain));
  leftPaw.position.set(0.020 * S, 0.208 * S, 0.064 * S);
  leftPaw.rotation.x = 0.24;
  leverOffset.add(leftPaw);

  const palmPad = makeMesh('beckon_palm_pad', makeSmoothBlob(0.024 * S, {
    wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.45, seed: 53
  }), matBlush);
  palmPad.position.set(0.020 * S, 0.198 * S, 0.104 * S);
  leverOffset.add(palmPad);

  for (const [ti, dx, dy] of [[1, -0.024, 0.026], [2, 0.0, 0.034], [3, 0.024, 0.026]]) {
    const toe = makeMesh(`beckon_toe_bean_${ti}`, toeBeanGeo, matBlush);
    toe.position.set(0.020 * S + dx * S, 0.198 * S + dy * S, 0.102 * S);
    leverOffset.add(toe);
  }
  toeBeanGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.headRy, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'hat', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasCushionBase ? L.cushionH : L.plinthH, L.hasCushionBase ? L.cushionD * 0.36 : 0.205 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_beckoning_cat_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_beckoning_paw',
    type: 'capsule',
    parentNode: leverOffset,
    axis: 'y',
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