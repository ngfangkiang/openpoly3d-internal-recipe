// Asset: maneki_neko_lucky_cat | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'maneki_neko_lucky_cat',
  name: 'Maneki-Neko Lucky Cat',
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
  affordances: ['placeable_floor', 'interactive_lever', 'customizable_colorway', 'night_glow_accent'],
  sceneTags: ['holiday', 'maneki_neko', 'lucky_cat', 'japanese', 'figurine', 'prosperity', 'ceramic'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the zabuton cushion beneath the lucky cat for fortune slips or tokens',
    top_stack: 'Crown perch on top of the cat head for miniature hats or status VFX',
    slot_1: 'Front display ledge in front of the koban coin for small offerings or pickup charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'calico_classic',
      options: ['calico_classic', 'imperial_gold', 'obsidian_ward']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chubbiness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.03
    },
    hasZabutonCushion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beckonAngle: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Calico Lucky Cat',
      values: { colorway: 'calico_classic', accentColor: '', chubbiness: 1.0, hasZabutonCushion: true, beckonAngle: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Figurine',
      values: { colorway: 'calico_classic', accentColor: '', chubbiness: 0.85, hasZabutonCushion: false, beckonAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Prosperity Cat',
      values: { colorway: 'imperial_gold', accentColor: '', chubbiness: 1.15, hasZabutonCushion: true, beckonAngle: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Obsidian Ward Cat',
      values: { colorway: 'obsidian_ward', accentColor: '#00E5FF', chubbiness: 1.03, hasZabutonCushion: true, beckonAngle: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Golden Coaster Cat',
      values: { colorway: 'imperial_gold', accentColor: '#FF9E2C', chubbiness: 1.12, hasZabutonCushion: false, beckonAngle: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'japanese_daruma_doll',
    'festive_paper_lantern',
    'lucky_koban_coin_stack',
    'wooden_ema_prayer_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['calico_classic', 'imperial_gold', 'obsidian_ward'], 'calico_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chubbiness = clamp(options.chubbiness, 0.85, 1.18, 1.0);
  const hasZabutonCushion = options.hasZabutonCushion !== undefined ? Boolean(options.hasZabutonCushion) : true;
  const beckonAngle = clamp(options.beckonAngle, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chubbiness, hasZabutonCushion, beckonAngle, nightMode, scale: scaleVal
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
      ceramic: '#FAF4EA',
      spotA: '#E87A35',
      spotB: '#343942',
      pink: '#F5989D',
      ink: '#20232B',
      silk: '#C93B4B',
      cushion: '#B52B3B',
      wood: '#5A3822',
      gold: '#E6B84C',
      gem: '#FF9E2C'
    },
    imperial_gold: {
      ceramic: '#E8BC52',
      spotA: '#C93B4B',
      spotB: '#9E2A38',
      pink: '#F4A69E',
      ink: '#2B1F16',
      silk: '#B8293D',
      cushion: '#8C1D2E',
      wood: '#4A2B18',
      gold: '#FFD24C',
      gem: '#FF9E2C'
    },
    obsidian_ward: {
      ceramic: '#2D323D',
      spotA: '#C93B4B',
      spotB: '#D4A24C',
      pink: '#E57A84',
      ink: '#14171E',
      silk: '#B83244',
      cushion: '#2D3F6B',
      wood: '#3A2820',
      gold: '#D8AA4C',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.calico_classic;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const chub = chubbiness;
  const plinthH = hasZabutonCushion ? 0.036 * S : 0.026 * S;
  const plinthW = 0.48 * S * chub;
  const plinthD = 0.44 * S * chub;
  const rPlinth = 0.195 * S * chub;
  const cushionH = hasZabutonCushion ? 0.072 * S : 0;
  const cushionW = 0.44 * S * chub;
  const cushionD = 0.40 * S * chub;
  const cushionCenterY = plinthH + cushionH * 0.5 - 0.008 * S;
  const catBaseY = hasZabutonCushion ? (plinthH + cushionH - 0.016 * S) : (plinthH - 0.006 * S);

  const bodyH = 0.275 * S;
  const rBodyMax = 0.155 * S * chub;
  const rNeck = 0.098 * S * chub;
  const neckY = catBaseY + bodyH - 0.012 * S;

  const headH = 0.215 * S;
  const rHeadX = 0.132 * S * chub;
  const rHeadY = headH * 0.5;
  const rHeadZ = 0.118 * S * chub;
  const headCenterY = neckY + rHeadY * 0.92;

  const rBell = 0.027 * S;
  const kobanW = 0.112 * S;
  const kobanH = 0.162 * S;
  const kobanD = 0.018 * S;
  const kobanY = catBaseY + 0.112 * S;
  const kobanZ = rBodyMax * 0.90;

  const armPivotX = rBodyMax * 0.78;
  const armPivotY = neckY - 0.030 * S;
  const armPivotZ = 0.022 * S;
  const armHeight = 0.175 * S;
  const beckonRotX = (beckonAngle - 0.35) * 0.82;

  const L = strictLayout({
    S, chub, hasZabutonCushion,
    plinthH, plinthW, plinthD, rPlinth,
    cushionH, cushionW, cushionD, cushionCenterY, catBaseY,
    bodyH, rBodyMax, rNeck, neckY,
    headH, rHeadX, rHeadY, rHeadZ, headCenterY,
    rBell, kobanW, kobanH, kobanD, kobanY, kobanZ,
    armPivotX, armPivotY, armPivotZ, armHeight, beckonRotX
  });

  const matCeramic = makeMat('mat_cat_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.30,
    metalness: colorway === 'imperial_gold' ? 0.42 : 0.04,
    hdrMetalness: colorway === 'imperial_gold' ? 0.78 : 0.06,
    hdrClearcoat: 0.72,
    hdrClearcoatRoughness: 0.14,
    aoMode: 'warm'
  });
  const matSpotA = makeMat('mat_cat_spot_a', 'secondary_trim', {
    color: pal.spotA,
    roughness: 0.32,
    metalness: 0.04,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matSpotB = makeMat('mat_cat_spot_b', 'secondary_trim', {
    color: pal.spotB,
    roughness: 0.30,
    metalness: 0.06,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.16
  });
  const matPink = makeMat('mat_cat_pink', 'organic_skin', {
    color: pal.pink,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matInk = makeMat('mat_cat_ink', 'secondary_trim', {
    color: pal.ink,
    roughness: 0.12,
    metalness: 0.08
  });
  const matSilk = makeMat('mat_collar_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCushion = makeMat('mat_zabuton_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_gold_hardware', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_fortune_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matKobanDecal = makeCanvasDecal('mat_koban_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FFE074');
    grad.addColorStop(0.5, '#E6B23C');
    grad.addColorStop(1, '#C58B22');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(138, 86, 16, 0.35)';
    ctx2d.lineWidth = 3;
    for (let y = 18; y < h - 14; y += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(26, y);
      ctx2d.lineTo(w - 26, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#8A5212';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.41, h * 0.44, 0, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#6A3A08';
    ctx2d.font = 'bold 56px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('千', w * 0.5, h * 0.28, w * 0.65);
    ctx2d.fillText('万', w * 0.5, h * 0.50, w * 0.65);
    ctx2d.fillText('両', w * 0.5, h * 0.72, w * 0.65);
  }, {
    width: 256,
    height: 384,
    roughness: 0.26,
    metalness: 0.45,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 0.72 : 0.05,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.calico_classic;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cat_ceramic) {
      matByName.mat_cat_ceramic.color.set(p.ceramic);
      setBasePbr(matByName.mat_cat_ceramic, {
        metalness: applied.colorway === 'imperial_gold' ? 0.42 : 0.04,
        hdrMetalness: applied.colorway === 'imperial_gold' ? 0.78 : 0.06
      });
    }
    if (matByName.mat_cat_spot_a) matByName.mat_cat_spot_a.color.set(p.spotA);
    if (matByName.mat_cat_spot_b) matByName.mat_cat_spot_b.color.set(p.spotB);
    if (matByName.mat_cat_pink) matByName.mat_cat_pink.color.set(p.pink);
    if (matByName.mat_cat_ink) matByName.mat_cat_ink.color.set(p.ink);
    if (matByName.mat_collar_silk) matByName.mat_collar_silk.color.set(p.silk);
    if (matByName.mat_zabuton_cushion) matByName.mat_zabuton_cushion.color.set(p.cushion);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_gold_hardware) matByName.mat_gold_hardware.color.set(p.gold);
    if (matByName.mat_fortune_gem) {
      matByName.mat_fortune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_fortune_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_fortune_gem, gHex, 1.35);
    }
    if (matByName.mat_koban_decal) {
      setDayEmissive(matByName.mat_koban_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_koban_decal, gHex, 0.72);
    }
  });

  // 1. Base Plinth & Optional Plush Zabuton Cushion
  if (L.hasZabutonCushion) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.6, 0.96));
    const plinthMesh = markNamedPart(makeMesh('lacquer_tray_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.028 * S, 3, 2.2);
    const cushionMesh = markNamedPart(makeMesh('zabuton_cushion', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.cushionCenterY, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const hw = L.cushionW * 0.49;
    const hd = L.cushionD * 0.49;
    const pipePts = [
      [-hw * 0.85, L.cushionCenterY, hd],
      [0, L.cushionCenterY, hd * 1.03],
      [hw * 0.85, L.cushionCenterY, hd],
      [hw * 1.02, L.cushionCenterY, 0],
      [hw * 0.85, L.cushionCenterY, -hd],
      [0, L.cushionCenterY, -hd * 1.03],
      [-hw * 0.85, L.cushionCenterY, -hd],
      [-hw * 1.02, L.cushionCenterY, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.009 * S, 32, 8, { closed: true });
    animGroup.add(makeMesh('zabuton_gold_piping', pipeGeo, matGold));
    pipeGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.004 * S],
      [0.013 * S, 0.024 * S],
      [0.008 * S, 0.036 * S],
      [0.011 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.cushionW * 0.46);
        const cz = sz * (L.cushionD * 0.46);
        const tx = sx * (L.cushionW * 0.51);
        const tz = sz * (L.cushionD * 0.51);
        animGroup.add(makeStrutBetween(
          `tassel_cord_${tag}`,
          [cx, L.cushionCenterY, cz],
          [tx, L.plinthH + 0.024 * S, tz],
          0.006 * S,
          matGold,
          { embed: 0.010 * S }
        ));
        const tassel = makeMesh(`zabuton_tassel_${tag}`, tasselGeo, matGold);
        tassel.position.set(tx, L.plinthH + 0.004 * S, tz);
        tassel.rotation.set(sz * 0.28, 0, -sx * 0.28);
        animGroup.add(tassel);
      }
    }
    tasselGeo.dispose();
  } else {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth * 1.02, L.plinthH * 0.45],
      [L.rPlinth * 0.96, L.plinthH],
      [0, L.plinthH]
    ], 24);
    const coaster = markNamedPart(makeMesh('lacquer_coaster_plinth', coasterGeo, matWood));
    animGroup.add(coaster);
    coasterGeo.dispose();

    const rimGeo = makeLatheProfile([
      [L.rPlinth * 0.96, L.plinthH * 0.72],
      [L.rPlinth * 1.03, L.plinthH * 0.72],
      [L.rPlinth * 1.03, L.plinthH * 0.92],
      [L.rPlinth * 0.96, L.plinthH * 0.92]
    ], 24);
    animGroup.add(makeMesh('coaster_gold_rim', rimGeo, matGold));
    rimGeo.dispose();
  }

  // 2. Sitting Ceramic Cat Body, Haunches, Paws & Calico Spots
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBodyMax * 0.80, 0.006 * S],
    [L.rBodyMax * 0.96, L.bodyH * 0.18],
    [L.rBodyMax, L.bodyH * 0.36],
    [L.rBodyMax * 0.94, L.bodyH * 0.58],
    [L.rBodyMax * 0.80, L.bodyH * 0.80],
    [L.rNeck, L.bodyH * 0.96],
    [0, L.bodyH]
  ], 24, [1.0, 1.0, 0.94]);
  const bodyMesh = markNamedPart(makeMesh('cat_ceramic_body', bodyGeo, matCeramic));
  bodyMesh.position.set(0, L.catBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = makeSmoothBlob(0.072 * S * L.chub, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.76, scaleY: 1.02, scaleZ: 1.15, seed: 11
  });
  const hindPawGeo = makeRoundedBox(0.068 * S * L.chub, 0.044 * S, 0.082 * S, 0.018 * S, 2, 2.2);
  const toeBeanGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`cat_haunch_${side}`, haunchGeo, matCeramic);
    haunch.position.set(sx * L.rBodyMax * 0.68, L.catBaseY + 0.078 * S, -0.012 * S);
    haunch.rotation.y = sx * 0.25;
    animGroup.add(haunch);

    const paw = markNamedPart(makeMesh(`cat_hind_paw_${side}`, hindPawGeo, matCeramic));
    paw.position.set(sx * 0.088 * S * L.chub, L.catBaseY + 0.025 * S, L.rBodyMax * 0.74);
    paw.rotation.y = sx * 0.22;
    animGroup.add(paw);

    for (const [ti, tx] of [-0.018, 0, 0.018].entries()) {
      const toe = makeMesh(`cat_hind_toe_${side}_${ti + 1}`, toeBeanGeo, matPink, false);
      toe.position.set(
        sx * 0.088 * S * L.chub + tx * S,
        L.catBaseY + 0.022 * S,
        L.rBodyMax * 0.74 + 0.039 * S
      );
      toe.scale.set(1.0, 0.85, 0.55);
      animGroup.add(toe);
    }
  }
  haunchGeo.dispose();
  hindPawGeo.dispose();

  // Asymmetric calico ceramic spots on back & flanks
  const spotBackGeo = makeSmoothBlob(0.062 * S, {
    wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.42, seed: 3
  });
  const spotBack = makeMesh('calico_back_spot', spotBackGeo, matSpotA);
  spotBack.position.set(-0.042 * S * L.chub, L.catBaseY + L.bodyH * 0.54, -L.rBodyMax * 0.80);
  spotBack.rotation.set(-0.18, -0.32, 0.15);
  animGroup.add(spotBack);
  spotBackGeo.dispose();

  const spotFlankGeo = makeSmoothBlob(0.054 * S, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 0.44, scaleY: 0.92, scaleZ: 1.05, seed: 9
  });
  const spotFlank = makeMesh('calico_flank_spot', spotFlankGeo, matSpotB);
  spotFlank.position.set(L.rBodyMax * 0.84, L.catBaseY + L.bodyH * 0.34, -0.048 * S);
  spotFlank.rotation.set(0.10, 0.25, -0.14);
  animGroup.add(spotFlank);
  spotFlankGeo.dispose();

  // Curled lucky bobtail (back-3/4 focal detail)
  const tailPts = [
    [0.015 * S, L.catBaseY + 0.048 * S, -L.rBodyMax * 0.76],
    [-0.045 * S * L.chub, L.catBaseY + 0.052 * S, -L.rBodyMax * 1.02],
    [-0.108 * S * L.chub, L.catBaseY + 0.088 * S, -L.rBodyMax * 0.92],
    [-0.125 * S * L.chub, L.catBaseY + 0.142 * S, -L.rBodyMax * 0.68],
    [-0.098 * S * L.chub, L.catBaseY + 0.168 * S, -L.rBodyMax * 0.64]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.028 * S, 0.025 * S, 0.024 * S, 0.029 * S, 0.022 * S], 20, 10, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('cat_curled_tail', tailGeo, matSpotA));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // 3. Red Silk Collar, Front Bib, Rear Knot & Golden Suzu Bell
  const collarPts = [];
  const rCollar = L.rNeck + 0.016 * S;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    collarPts.push([Math.cos(a) * rCollar, L.neckY - 0.008 * S * Math.sin(a), Math.sin(a) * rCollar * 0.95]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.017 * S, 28, 10, { closed: true });
  const collarMesh = markNamedPart(makeMesh('silk_neck_collar', collarGeo, matSilk));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bibGeo = makeBeveledExtrude([
    [-0.072 * S * L.chub, 0.028 * S],
    [0.072 * S * L.chub, 0.028 * S],
    [0.082 * S * L.chub, -0.022 * S],
    [0.045 * S * L.chub, -0.068 * S],
    [0, -0.082 * S],
    [-0.045 * S * L.chub, -0.068 * S],
    [-0.082 * S * L.chub, -0.022 * S]
  ], 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const bibMesh = markNamedPart(makeMesh('festive_front_bib', bibGeo, matSilk));
  bibMesh.position.set(0, L.neckY - 0.036 * S, L.rNeck + 0.028 * S);
  bibMesh.rotation.x = -0.34;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const bibTrimPts = [
    [-0.068 * S * L.chub, 0.018 * S, 0.009 * S],
    [-0.075 * S * L.chub, -0.022 * S, 0.009 * S],
    [-0.042 * S * L.chub, -0.064 * S, 0.009 * S],
    [0, -0.077 * S, 0.009 * S],
    [0.042 * S * L.chub, -0.064 * S, 0.009 * S],
    [0.075 * S * L.chub, -0.022 * S, 0.009 * S],
    [0.068 * S * L.chub, 0.018 * S, 0.009 * S]
  ];
  const bibTrimGeo = makeTaperedTube(bibTrimPts, 0.006 * S, 18, 6, { capEnds: true });
  const bibTrim = makeMesh('bib_gold_trim', bibTrimGeo, matGold);
  bibTrim.position.copy(bibMesh.position);
  bibTrim.rotation.copy(bibMesh.rotation);
  animGroup.add(bibTrim);
  bibTrimGeo.dispose();

  // Back-of-collar silk bow knot & draped ribbon tails
  const knotGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.024 * S, 0.009 * S, 2, 2.2);
  const knotMesh = makeMesh('collar_back_knot', knotGeo, matSilk);
  knotMesh.position.set(0, L.neckY + 0.004 * S, -rCollar * 0.98);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const bowLoopGeo = makeRoundedBox(0.048 * S, 0.030 * S, 0.020 * S, 0.010 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const loop = makeMesh(`collar_bow_loop_${side}`, bowLoopGeo, matSilk);
    loop.position.set(sx * 0.034 * S, L.neckY + 0.008 * S, -rCollar * 1.02);
    loop.rotation.set(0.12, -sx * 0.35, sx * 0.22);
    animGroup.add(loop);

    const ribbonTailGeo = makeTaperedTube([
      [sx * 0.014 * S, L.neckY - 0.004 * S, -rCollar * 0.98],
      [sx * 0.032 * S, L.neckY - 0.048 * S, -rCollar * 1.12],
      [sx * 0.046 * S, L.neckY - 0.095 * S, -rCollar * 1.20]
    ], [0.011 * S, 0.013 * S, 0.015 * S], 12, 6, { profile: 'ribbon', aspect: 0.35, capEnds: true });
    animGroup.add(makeMesh(`collar_ribbon_tail_${side}`, ribbonTailGeo, matSilk));
    ribbonTailGeo.dispose();
  }
  bowLoopGeo.dispose();

  // Golden Suzu Bell with jewel core
  const bellCenterY = L.neckY - 0.024 * S;
  const bellCenterZ = rCollar + 0.022 * S;
  const bellGeo = makeLatheProfile([
    [0, -L.rBell],
    [L.rBell * 0.72, -L.rBell * 0.80],
    [L.rBell, -L.rBell * 0.12],
    [L.rBell * 1.10, 0],
    [L.rBell, L.rBell * 0.12],
    [L.rBell * 0.78, L.rBell * 0.76],
    [0, L.rBell]
  ], 18);
  const bellMesh = markNamedPart(makeMesh('golden_suzu_bell', bellGeo, matGold));
  bellMesh.position.set(0, bellCenterY, bellCenterZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellBail = makeMesh('bell_bail_ring', new THREE.TorusGeometry(0.012 * S, 0.004 * S, 6, 12), matGold);
  bellBail.position.set(0, bellCenterY + L.rBell * 0.95, bellCenterZ - 0.004 * S);
  bellBail.rotation.y = Math.PI * 0.5;
  animGroup.add(bellBail);

  const bellSlitGeo = makeRoundedBox(L.rBell * 1.15, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  const bellSlit = makeMesh('bell_sound_slit', bellSlitGeo, matInk, false);
  bellSlit.position.set(0, bellCenterY - L.rBell * 0.44, bellCenterZ + L.rBell * 0.78);
  bellSlit.rotation.x = 0.45;
  animGroup.add(bellSlit);
  bellSlitGeo.dispose();

  const bellGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const bellGem = markNamedPart(makeMesh('bell_fortune_gem', bellGemGeo, matGem, false));
  bellGem.position.set(0, bellCenterY + L.rBell * 0.25, bellCenterZ + L.rBell * 0.96);
  animGroup.add(bellGem);
  bellGemGeo.dispose();

  // 4. Koban Gold Coin & Holding Right Arm (-X)
  const kobanPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    kobanPts.push([Math.cos(a) * L.kobanW * 0.5, Math.sin(a) * L.kobanH * 0.5]);
  }
  const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kobanPts, L.kobanD, 0.005 * S, {
    axis: 'z', bevelSegments: 2
  }));
  const kobanMesh = markNamedPart(makeMesh('lucky_koban_coin', kobanGeo, matGold));
  kobanMesh.position.set(0, L.kobanY, L.kobanZ);
  kobanMesh.rotation.x = -0.18;
  animGroup.add(kobanMesh);
  kobanGeo.dispose();

  mountSurfaceDecal('koban_kanji_decal', kobanMesh, matKobanDecal, [L.kobanW * 0.84, L.kobanH * 0.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rightArmGeo = makeTaperedTube([
    [-L.rBodyMax * 0.70, L.neckY - 0.036 * S, 0.015 * S],
    [-L.rBodyMax * 0.92, L.neckY - 0.082 * S, 0.072 * S],
    [-L.kobanW * 0.58, L.kobanY + 0.015 * S, L.kobanZ + 0.002 * S],
    [-L.kobanW * 0.44, L.kobanY + 0.008 * S, L.kobanZ + 0.018 * S]
  ], [0.038 * S, 0.035 * S, 0.033 * S, 0.030 * S], 18, 12, { capEnds: true });
  const rightArmMesh = markNamedPart(makeMesh('cat_holding_arm_r', rightArmGeo, matCeramic));
  animGroup.add(rightArmMesh);
  rightArmGeo.dispose();

  // 5. Articulated Beckoning Left Arm (+X, lever_pivot -> lever_beckon_offset)
  const socketBezelGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.014 * S],
    [0.038 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const socketBezel = makeMesh('beckon_shoulder_bezel', socketBezelGeo, matGold);
  socketBezel.position.set(L.armPivotX - 0.012 * S, L.armPivotY, L.armPivotZ);
  socketBezel.rotation.z = -Math.PI * 0.5;
  animGroup.add(socketBezel);
  socketBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.armPivotX, L.armPivotY, L.armPivotZ], {
    role: 'beckoning_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: beckonAngle,
    idleMotion: { swayAmpDeg: 22, swayHz: 0.85 }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_beckon_offset', { rot: [L.beckonRotX, 0, 0] });

  const beckonArmGeo = makeTaperedTube([
    [-0.014 * S, 0, 0],
    [0.028 * S, 0.018 * S, 0.012 * S],
    [0.044 * S, 0.088 * S, 0.026 * S],
    [0.038 * S, L.armHeight, 0.038 * S],
    [0.032 * S, L.armHeight + 0.014 * S, 0.062 * S]
  ], [0.034 * S, 0.036 * S, 0.034 * S, 0.037 * S, 0.030 * S], 20, 12, { capEnds: true });
  const beckonArmMesh = markNamedPart(makeMesh('cat_beckoning_arm_l', beckonArmGeo, matCeramic));
  leverOffset.add(beckonArmMesh);
  beckonArmGeo.dispose();

  const mainPadGeo = makeSmoothBlob(0.019 * S, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.1, scaleY: 0.95, scaleZ: 0.45, seed: 5
  });
  const mainPad = makeMesh('beckon_paw_pad', mainPadGeo, matPink, false);
  mainPad.position.set(0.032 * S, L.armHeight - 0.002 * S, 0.072 * S);
  mainPad.rotation.x = 0.25;
  leverOffset.add(mainPad);
  mainPadGeo.dispose();

  for (const [bi, bx, by] of [[1, -0.015, 0.016], [2, 0, 0.022], [3, 0.015, 0.016]]) {
    const bean = makeMesh(`beckon_paw_bean_${bi}`, toeBeanGeo, matPink, false);
    bean.position.set(0.032 * S + bx * S, L.armHeight + by * S, 0.078 * S);
    bean.scale.set(0.85, 0.85, 0.45);
    leverOffset.add(bean);
  }
  toeBeanGeo.dispose();

  // 6. Expressive Chubby Cat Head, Ears, Facial Features & Forehead Medallion
  const headGeo = makeLatheProfile([
    [0, -L.rHeadY],
    [L.rHeadX * 0.62, -L.rHeadY * 0.90],
    [L.rHeadX * 0.96, -L.rHeadY * 0.46],
    [L.rHeadX, -L.rHeadY * 0.12],
    [L.rHeadX * 0.95, L.rHeadY * 0.30],
    [L.rHeadX * 0.78, L.rHeadY * 0.72],
    [L.rHeadX * 0.44, L.rHeadY * 0.95],
    [0, L.rHeadY]
  ], 26, [1.0, 1.0, L.rHeadZ / L.rHeadX]);
  const headMesh = markNamedPart(makeMesh('cat_ceramic_head', headGeo, matCeramic));
  headMesh.position.set(0, L.headCenterY, 0.004 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Asymmetric calico forehead/ear patch
  const headSpotGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 1.15, scaleY: 0.75, scaleZ: 0.95, seed: 17
  });
  const headSpot = makeMesh('calico_head_spot', headSpotGeo, matSpotA);
  headSpot.position.set(L.rHeadX * 0.46, L.headCenterY + L.rHeadY * 0.60, 0.028 * S);
  headSpot.rotation.set(0.20, 0.35, -0.45);
  animGroup.add(headSpot);
  headSpotGeo.dispose();

  // Sculpted Cat Ears (Outer shell + recessed inner pink ear lining)
  const earOuterGeo = makeBeveledExtrude([
    [-0.048 * S, 0],
    [0.048 * S, 0],
    [0.022 * S, 0.072 * S],
    [0, 0.095 * S],
    [-0.022 * S, 0.072 * S]
  ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });
  const earInnerGeo = makeBeveledExtrude([
    [-0.029 * S, 0.008 * S],
    [0.029 * S, 0.008 * S],
    [0.012 * S, 0.054 * S],
    [0, 0.070 * S],
    [-0.012 * S, 0.054 * S]
  ], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const earMat = sx > 0 ? matSpotB : matSpotA;
    const ear = markNamedPart(makeMesh(`cat_ear_outer_${side}`, earOuterGeo, earMat));
    ear.position.set(sx * L.rHeadX * 0.56, L.headCenterY + L.rHeadY * 0.64, 0.008 * S);
    ear.rotation.set(0.10, sx * 0.18, -sx * 0.36);
    animGroup.add(ear);

    const earIn = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matPink, false);
    earIn.position.set(sx * L.rHeadX * 0.56, L.headCenterY + L.rHeadY * 0.64, 0.008 * S);
    earIn.rotation.copy(ear.rotation);
    earIn.translateZ(0.014 * S);
    animGroup.add(earIn);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Happy Crescent Eyes, Rosy Cheeks, Button Nose, Omega Smile & Whiskers
  const faceZ = L.rHeadZ + 0.002 * S;
  const blushGeo = makeSmoothBlob(0.020 * S, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.35, seed: 4
  });
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const eyePts = [
      [sx * 0.028 * S, L.headCenterY + 0.004 * S, faceZ * 0.94],
      [sx * 0.048 * S, L.headCenterY + 0.019 * S, faceZ * 0.92],
      [sx * 0.068 * S, L.headCenterY + 0.006 * S, faceZ * 0.84]
    ];
    const eyeGeo = makeTaperedTube(eyePts, [0.0045 * S, 0.0065 * S, 0.0042 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`cat_happy_eye_${side}`, eyeGeo, matInk, false));
    eyeGeo.dispose();

    const blush = makeMesh(`cat_cheek_blush_${side}`, blushGeo, matPink, false);
    blush.position.set(sx * 0.078 * S * L.chub, L.headCenterY - 0.018 * S, faceZ * 0.80);
    blush.rotation.y = sx * 0.55;
    animGroup.add(blush);

    // 3 sculpted whiskers per cheek
    for (const [wi, wy, wPitch] of [[1, -0.008, 0.14], [2, -0.022, 0.0], [3, -0.036, -0.14]]) {
      const wPts = [
        [sx * 0.088 * S * L.chub, L.headCenterY + wy * S, faceZ * 0.72],
        [sx * 0.118 * S * L.chub, L.headCenterY + (wy + wPitch * 0.028) * S, faceZ * 0.64],
        [sx * 0.142 * S * L.chub, L.headCenterY + (wy + wPitch * 0.065) * S, faceZ * 0.52]
      ];
      const wGeo = makeTaperedTube(wPts, [0.0038 * S, 0.0030 * S, 0.0018 * S], 8, 6, { capEnds: true });
      animGroup.add(makeMesh(`cat_whisker_${side}_${wi}`, wGeo, matInk, false));
      wGeo.dispose();
    }
  }
  blushGeo.dispose();

  const noseGeo = makeSmoothBlob(0.012 * S, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.72, seed: 2
  });
  const noseMesh = makeMesh('cat_button_nose', noseGeo, matPink, false);
  noseMesh.position.set(0, L.headCenterY - 0.016 * S, faceZ * 1.01);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const smilePts = [
    [-0.026 * S, L.headCenterY - 0.032 * S, faceZ * 0.96],
    [-0.012 * S, L.headCenterY - 0.040 * S, faceZ * 0.99],
    [0, L.headCenterY - 0.030 * S, faceZ * 1.00],
    [0.012 * S, L.headCenterY - 0.040 * S, faceZ * 0.99],
    [0.026 * S, L.headCenterY - 0.032 * S, faceZ * 0.96]
  ];
  const smileGeo = makeTaperedTube(smilePts, 0.0038 * S, 16, 6, { capEnds: true });
  animGroup.add(makeMesh('cat_omega_smile', smileGeo, matInk, false));
  smileGeo.dispose();

  // Forehead lucky coin crest & glowing charm gem (top-down & front focal affordance)
  const crestGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.016 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const crestMesh = markNamedPart(makeMesh('forehead_lucky_crest', crestGeo, matGold));
  crestMesh.position.set(0, L.headCenterY + L.rHeadY * 0.56, L.rHeadZ * 0.80);
  crestMesh.rotation.x = Math.PI * 0.34;
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const foreheadGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const foreheadGem = makeMesh('forehead_fortune_gem', foreheadGemGeo, matGem, false);
  foreheadGem.position.set(0, L.headCenterY + L.rHeadY * 0.60, L.rHeadZ * 0.86);
  animGroup.add(foreheadGem);
  foreheadGemGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.catBaseY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.rHeadY, 0.004 * S], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.catBaseY + 0.012 * S, L.rBodyMax * 1.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([bodyMesh, headMesh], {
    name: 'col_maneki_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beckonArmMesh, {
    name: 'col_beckon_arm',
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