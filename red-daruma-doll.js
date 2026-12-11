// Asset: red_daruma_doll | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese roly-poly wishing figurine with lacquer finish, dynamic eye states, and optional zabuton stand.

export const meta = {
  id: 'red_daruma_doll',
  name: 'Red Daruma Doll',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'wishing_prop', 'night_glow'],
  sceneTags: ['japan', 'daruma', 'holiday', 'new_year', 'lucky', 'doll', 'shrine', 'collectible'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex for miniature hats, lucky charms, or status VFX',
    front_entry: 'Front offering anchor in front of the Daruma belly'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'imperial_gold_red', 'obsidian_guardian']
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
    hasZabutonStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wishState: {
      type: 'select',
      group: 'state',
      default: 'one_eye_wish',
      options: ['one_eye_wish', 'unpainted', 'both_eyes_fulfilled']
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
      label: 'Classic Wish Daruma',
      values: {
        colorway: 'crimson_classic',
        accentColor: '',
        chubbiness: 1.0,
        hasZabutonStand: true,
        wishState: 'one_eye_wish',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Pocket Unpainted Daruma',
      values: {
        colorway: 'crimson_classic',
        accentColor: '',
        chubbiness: 0.88,
        hasZabutonStand: false,
        wishState: 'unpainted',
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Imperial Fulfilled Daruma',
      values: {
        colorway: 'imperial_gold_red',
        accentColor: '',
        chubbiness: 1.15,
        hasZabutonStand: true,
        wishState: 'both_eyes_fulfilled',
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Shrine Night Wish Daruma',
      values: {
        colorway: 'crimson_classic',
        accentColor: '#FF9E2C',
        chubbiness: 1.03,
        hasZabutonStand: true,
        wishState: 'one_eye_wish',
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Obsidian Guardian Daruma',
      values: {
        colorway: 'obsidian_guardian',
        accentColor: '#FF3B6B',
        chubbiness: 0.94,
        hasZabutonStand: false,
        wishState: 'both_eyes_fulfilled',
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'maneki_neko_lucky_cat',
    'wooden_ema_wish_plaque',
    'japanese_paper_lantern',
    'lacquered_sake_offerings_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'imperial_gold_red', 'obsidian_guardian'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chubbiness = clamp(options.chubbiness, 0.85, 1.18, 1.0);
  const hasZabutonStand = options.hasZabutonStand !== undefined ? Boolean(options.hasZabutonStand) : true;
  const wishState = pick(options.wishState, ['one_eye_wish', 'unpainted', 'both_eyes_fulfilled'], 'one_eye_wish');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chubbiness, hasZabutonStand, wishState, nightMode, scale: scaleVal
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
    crimson_classic: {
      red: '#C82333',
      redDeep: '#8E1522',
      gold: '#E2B34B',
      face: '#F7E7CE',
      blush: '#FF8A80',
      ink: '#1C1D22',
      sclera: '#FFFBF2',
      cushion: '#352754',
      wood: '#4A2B1D',
      glow: '#FF9E2C'
    },
    imperial_gold_red: {
      red: '#D42E38',
      redDeep: '#991C24',
      gold: '#F0C454',
      face: '#FFF1DA',
      blush: '#FF8D82',
      ink: '#1E1A18',
      sclera: '#FFFDF7',
      cushion: '#7C1D2A',
      wood: '#5C331E',
      glow: '#FFC84A'
    },
    obsidian_guardian: {
      red: '#2A2B34',
      redDeep: '#181920',
      gold: '#DFA946',
      face: '#F2DFC4',
      blush: '#E07068',
      ink: '#111216',
      sclera: '#FBF7EE',
      cushion: '#8A2232',
      wood: '#36221A',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = 0.56 * S;
  const rBody = 0.255 * chubbiness * S;
  const footH = hasZabutonStand ? 0.022 * S : 0;
  const plinthH = hasZabutonStand ? 0.048 * S : 0;
  const plinthW = rBody * 2.48;
  const plinthD = rBody * 2.48;
  const cushionW = rBody * 2.18;
  const cushionH = hasZabutonStand ? 0.072 * S : 0;
  const cushionD = rBody * 2.18;
  const bodyBaseY = hasZabutonStand ? (footH + plinthH + cushionH * 0.74) : 0;
  const faceY = bodyH * 0.605;
  const rFaceX = rBody * 0.58;
  const rFaceY = bodyH * 0.215;
  const rFaceZ = rBody * 0.44;
  const rEye = rBody * 0.165;
  const eyeX = rFaceX * 0.42;
  const eyeY = faceY + rFaceY * 0.16;

  const L = strictLayout({
    S,
    bodyH,
    rBody,
    footH,
    plinthH,
    plinthW,
    plinthD,
    cushionW,
    cushionH,
    cushionD,
    bodyBaseY,
    faceY,
    rFaceX,
    rFaceY,
    rFaceZ,
    rEye,
    eyeX,
    eyeY
  });

  const bodyPairs = [
    [0, 0],
    [L.rBody * 0.56, 0.004 * S],
    [L.rBody * 0.78, L.bodyH * 0.06],
    [L.rBody * 0.94, L.bodyH * 0.16],
    [L.rBody * 1.00, L.bodyH * 0.30],
    [L.rBody * 0.99, L.bodyH * 0.46],
    [L.rBody * 0.94, L.bodyH * 0.62],
    [L.rBody * 0.84, L.bodyH * 0.76],
    [L.rBody * 0.68, L.bodyH * 0.88],
    [L.rBody * 0.42, L.bodyH * 0.96],
    [L.rBody * 0.16, L.bodyH * 0.992],
    [0, L.bodyH]
  ];

  const evalBodyR = (yLocal) => {
    if (yLocal <= bodyPairs[0][1]) return bodyPairs[0][0];
    for (let i = 1; i < bodyPairs.length; i++) {
      const [r0, y0] = bodyPairs[i - 1];
      const [r1, y1] = bodyPairs[i];
      if (yLocal <= y1) {
        const t = (yLocal - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return 0;
  };

  const matRed = makeMat('mat_daruma_red', 'primary_surface', {
    color: pal.red,
    roughness: 0.32,
    metalness: 0.06,
    clearcoat: 0.62,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matRedDeep = makeMat('mat_daruma_red_deep', 'secondary_trim', {
    color: pal.redDeep,
    roughness: 0.40,
    metalness: 0.05,
    aoMode: 'warm'
  });
  const matGold = makeMat('mat_daruma_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoMode: 'warm'
  });
  const matFace = makeMat('mat_daruma_face', 'organic_skin', {
    color: pal.face,
    roughness: 0.48,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matBlush = makeMat('mat_daruma_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matInk = makeMat('mat_daruma_ink', 'secondary_trim', {
    color: pal.ink,
    roughness: 0.18,
    metalness: 0.08,
    aoMode: 'cool'
  });
  const matSclera = makeMat('mat_daruma_sclera', 'secondary_trim', {
    color: pal.sclera,
    roughness: 0.14,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matCushion = makeMat('mat_daruma_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_daruma_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matWishGlow = makeMat('mat_daruma_wish_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBellyDecal = makeCanvasDecal('mat_daruma_belly_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#8E1522';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 26);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F0C454';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.roundRect(18, 18, w - 36, h - 36, 20);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF1C2';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.roundRect(30, 30, w - 60, h - 60, 14);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F5CC5C';
    ctx2d.font = 'bold 148px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', w * 0.5, h * 0.54, w * 0.66);
  }, {
    width: 256,
    height: 256,
    roughness: 0.28,
    metalness: 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matBackSealDecal = makeCanvasDecal('mat_daruma_back_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#7A121E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E8BA4E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F6CF65';
    ctx2d.font = 'bold 74px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('必勝', w * 0.5, h * 0.52, w * 0.64);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.32
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_daruma_red) matByName.mat_daruma_red.color.set(p.red);
    if (matByName.mat_daruma_red_deep) matByName.mat_daruma_red_deep.color.set(p.redDeep);
    if (matByName.mat_daruma_gold) matByName.mat_daruma_gold.color.set(p.gold);
    if (matByName.mat_daruma_face) matByName.mat_daruma_face.color.set(p.face);
    if (matByName.mat_daruma_blush) matByName.mat_daruma_blush.color.set(p.blush);
    if (matByName.mat_daruma_ink) matByName.mat_daruma_ink.color.set(p.ink);
    if (matByName.mat_daruma_sclera) matByName.mat_daruma_sclera.color.set(p.sclera);
    if (matByName.mat_daruma_cushion) matByName.mat_daruma_cushion.color.set(p.cushion);
    if (matByName.mat_daruma_wood) matByName.mat_daruma_wood.color.set(p.wood);
    if (matByName.mat_daruma_wish_glow) {
      matByName.mat_daruma_wish_glow.color.set(gHex);
      setDayEmissive(matByName.mat_daruma_wish_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_daruma_wish_glow, gHex, 1.35);
    }
    if (matByName.mat_daruma_belly_decal) {
      setDayEmissive(matByName.mat_daruma_belly_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_daruma_belly_decal, gHex, 0.72);
    }
  });

  // ---- Optional Zabuton Cushion & Lacquered Display Plinth ----
  let standGroup = null;
  if (hasZabutonStand) {
    standGroup = makeGroup('daruma_stand_group');
    animGroup.add(standGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, roleProfile.smoothness, 0.96
    ));
    const plinthMesh = markNamedPart(makeMesh('daruma_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW + 0.014 * S, 0.012 * S, L.plinthD + 0.014 * S, 0.004 * S, 1, 2.8
    ));
    const trimMesh = makeMesh('daruma_plinth_trim', trimGeo, matGold);
    trimMesh.position.set(0, L.footH + L.plinthH * 0.56, 0);
    standGroup.add(trimMesh);
    trimGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fMesh = makeMesh(`daruma_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRedDeep);
        fMesh.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), L.footH * 0.5 + 0.002 * S, sz * (L.plinthD * 0.5 - 0.068 * S));
        standGroup.add(fMesh);
      }
    }
    footGeo.dispose();

    const cushionGeo = makeRoundedBox(
      L.cushionW, L.cushionH, L.cushionD, L.cushionH * 0.44, 3, 2.05, 0.95
    );
    const cushionMesh = markNamedPart(makeMesh('daruma_zabuton', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.footH + L.plinthH + L.cushionH * 0.46, 0);
    standGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pipingPts = [];
    const cHalfW = L.cushionW * 0.485;
    const cHalfD = L.cushionD * 0.485;
    const pipingY = L.footH + L.plinthH + L.cushionH * 0.46;
    const cornerSteps = 24;
    for (let i = 0; i < cornerSteps; i++) {
      const ang = (i / cornerSteps) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.55) * cHalfW;
      const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.55) * cHalfD;
      pipingPts.push([px, pipingY, pz]);
    }
    const pipingGeo = makeTaperedTube(pipingPts, 0.009 * S, lodSeg(32, 20), 6, { closed: true });
    const pipingMesh = makeMesh('daruma_zabuton_piping', pipingGeo, matGold);
    standGroup.add(pipingMesh);
    pipingGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.006 * S],
      [0.013 * S, 0.028 * S],
      [0.008 * S, 0.044 * S],
      [0.011 * S, 0.052 * S],
      [0, 0.058 * S]
    ], lodSeg(12, 8));
    let tIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        tIdx++;
        const tMesh = makeMesh(`daruma_zabuton_tassel_${tIdx}`, tasselGeo, matGold);
        const cornerX = sx * (L.cushionW * 0.46);
        const cornerZ = sz * (L.cushionD * 0.46);
        tMesh.position.set(cornerX, L.footH + L.plinthH + L.cushionH * 0.24, cornerZ);
        const outAng = Math.atan2(sx, sz);
        tMesh.rotation.set(0.42 + (rand() - 0.5) * 0.08, outAng, (rand() - 0.5) * 0.08);
        standGroup.add(tMesh);
      }
    }
    tasselGeo.dispose();

    const wishTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.6));
    const wishTag = markNamedPart(makeMesh('daruma_wish_tag', wishTagGeo, matFace));
    wishTag.position.set(L.plinthW * 0.34, L.footH + L.plinthH + 0.008 * S, L.plinthD * 0.36);
    wishTag.rotation.set(0, -0.46, 0);
    standGroup.add(wishTag);
    wishTagGeo.dispose();

    const tagSealGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const tagSeal = makeMesh('daruma_wish_tag_bead', tagSealGeo, matWishGlow, false);
    tagSeal.position.set(L.plinthW * 0.34 - 0.022 * S, L.footH + L.plinthH + 0.017 * S, L.plinthD * 0.36 - 0.008 * S);
    standGroup.add(tagSeal);
    tagSealGeo.dispose();
  }

  // ---- Daruma Roly-Poly Body Pivot (Zeroed Rest Pose) ----
  const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.bodyBaseY, 0], {
    role: 'wobble_pivot',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] }
  }));

  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(32, 20));
  const bodyMesh = markNamedPart(makeMesh('daruma_body', bodyGeo, matRed));
  bodyPivot.add(bodyMesh);
  bodyGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, 0.001 * S],
    [L.rBody * 0.62, 0.002 * S],
    [L.rBody * 0.80, L.bodyH * 0.052],
    [L.rBody * 0.77, L.bodyH * 0.064],
    [0, L.bodyH * 0.064]
  ], lodSeg(28, 18));
  const baseRingMesh = makeMesh('daruma_base_ring', baseRingGeo, matRedDeep);
  bodyPivot.add(baseRingMesh);
  baseRingGeo.dispose();

  // ---- Sculpted Cream Face Mask & Hood Collar ----
  const rAtFace = evalBodyR(L.faceY);
  const faceCenterZ = rAtFace - L.rFaceZ * 0.78;
  const faceGeo = makeSmoothBlob(1.0, {
    wSeg: lodSeg(22, 14),
    hSeg: lodSeg(16, 12),
    amp: 0.006,
    freq: 2.0,
    scaleX: L.rFaceX,
    scaleY: L.rFaceY,
    scaleZ: L.rFaceZ,
    seed: 11
  });
  const faceMesh = markNamedPart(makeMesh('daruma_face_mask', faceGeo, matFace));
  faceMesh.position.set(0, L.faceY, faceCenterZ);
  bodyPivot.add(faceMesh);
  faceGeo.dispose();

  const evalFaceSurfaceZ = (x, y) => {
    const nx = x / L.rFaceX;
    const ny = (y - L.faceY) / L.rFaceY;
    const rad2 = Math.min(0.92, nx * nx + ny * ny);
    return faceCenterZ + L.rFaceZ * Math.sqrt(Math.max(0.05, 1.0 - rad2));
  };

  const hoodRimPts = [];
  const rimSegs = 28;
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    const hx = Math.cos(a) * L.rFaceX * 0.99;
    const hy = L.faceY + Math.sin(a) * L.rFaceY * 0.99;
    const rBodyAtH = evalBodyR(hy);
    const hz = Math.sqrt(Math.max(0.001, rBodyAtH * rBodyAtH - hx * hx)) + 0.004 * S;
    hoodRimPts.push([hx, hy, hz]);
  }
  const hoodRimGeo = makeTaperedTube(hoodRimPts, 0.015 * S, lodSeg(32, 20), 8, { closed: true });
  const hoodRimMesh = markNamedPart(makeMesh('daruma_hood_rim', hoodRimGeo, matGold));
  bodyPivot.add(hoodRimMesh);
  hoodRimGeo.dispose();

  // ---- Expressive Eyes (Dynamic wishState), Crane Brows, Nose, Mustache & Beard ----
  const bezelGeo = new THREE.TorusGeometry(L.rEye * 1.04, 0.0075 * S, 8, lodSeg(20, 14));
  const scleraGeo = new THREE.SphereGeometry(L.rEye, lodSeg(16, 12), lodSeg(12, 8));
  const pupilGeo = new THREE.SphereGeometry(L.rEye * 0.62, lodSeg(14, 10), lodSeg(10, 8));
  const glintGeo = new THREE.SphereGeometry(L.rEye * 0.19, 8, 6);
  const blushGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: L.rEye * 0.58, scaleY: L.rEye * 0.34, scaleZ: 0.009 * S, seed: 3 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ex = sgn * L.eyeX;
    const ez = evalFaceSurfaceZ(ex, L.eyeY);
    const eyeYaw = Math.atan2(ex, Math.max(0.05 * S, ez));

    const bezel = makeMesh(`daruma_eye_bezel_${tag}`, bezelGeo, matInk);
    bezel.position.set(ex, L.eyeY, ez - 0.002 * S);
    bezel.rotation.set(-0.08, eyeYaw * 0.72, 0);
    bodyPivot.add(bezel);

    const sclera = markNamedPart(makeMesh(`daruma_eye_sclera_${tag}`, scleraGeo, matSclera));
    sclera.position.set(ex, L.eyeY, ez - L.rEye * 0.42);
    sclera.scale.set(1.0, 1.0, 0.56);
    bodyPivot.add(sclera);

    const isPainted = (wishState === 'both_eyes_fulfilled') || (wishState === 'one_eye_wish' && sgn > 0);
    if (isPainted) {
      const pupil = markNamedPart(makeMesh(`daruma_eye_pupil_${tag}`, pupilGeo, matInk));
      pupil.position.set(ex * 0.97, L.eyeY - L.rEye * 0.03, ez + L.rEye * 0.06);
      pupil.scale.set(1.0, 1.0, 0.34);
      bodyPivot.add(pupil);

      const glint = makeMesh(`daruma_eye_glint_${tag}`, glintGeo, matSclera, false);
      glint.position.set(ex * 0.97 + sgn * L.rEye * 0.16, L.eyeY + L.rEye * 0.22, ez + L.rEye * 0.26);
      bodyPivot.add(glint);
    }

    const browPts = [
      [sgn * L.rFaceX * 0.12, L.eyeY + L.rEye * 0.98, evalFaceSurfaceZ(sgn * L.rFaceX * 0.12, L.eyeY + L.rEye * 0.98) + 0.005 * S],
      [sgn * L.rFaceX * 0.36, L.eyeY + L.rEye * 1.48, evalFaceSurfaceZ(sgn * L.rFaceX * 0.36, L.eyeY + L.rEye * 1.48) + 0.009 * S],
      [sgn * L.rFaceX * 0.62, L.eyeY + L.rEye * 1.30, evalFaceSurfaceZ(sgn * L.rFaceX * 0.62, L.eyeY + L.rEye * 1.30) + 0.008 * S],
      [sgn * L.rFaceX * 0.78, L.eyeY + L.rEye * 1.56, evalFaceSurfaceZ(sgn * L.rFaceX * 0.78, L.eyeY + L.rEye * 1.56) + 0.005 * S]
    ];
    const browGeo = makeTaperedTube(browPts, [0.011 * S, 0.019 * S, 0.015 * S, 0.007 * S], lodSeg(14, 10), 8, {
      profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0]
    });
    const browMesh = markNamedPart(makeMesh(`daruma_brow_${tag}`, browGeo, matInk));
    bodyPivot.add(browMesh);
    browGeo.dispose();

    const browGoldPts = browPts.map(([bx, by, bz], idx) => [bx, by + (0.016 - idx * 0.001) * S, bz - 0.002 * S]);
    const browGoldGeo = makeTaperedTube(browGoldPts, [0.005 * S, 0.008 * S, 0.007 * S, 0.004 * S], lodSeg(12, 8), 6);
    const browGold = makeMesh(`daruma_brow_gold_${tag}`, browGoldGeo, matGold);
    bodyPivot.add(browGold);
    browGoldGeo.dispose();

    const cheekX = sgn * L.rFaceX * 0.62;
    const cheekY = L.eyeY - L.rEye * 0.92;
    const cheekZ = evalFaceSurfaceZ(cheekX, cheekY) + 0.001 * S;
    const cheek = makeMesh(`daruma_cheek_${tag}`, blushGeo, matBlush, false);
    cheek.position.set(cheekX, cheekY, cheekZ);
    cheek.rotation.set(0.12, Math.atan2(cheekX, Math.max(0.05 * S, cheekZ)) * 0.85, 0);
    bodyPivot.add(cheek);

    const mustPts = [
      [sgn * 0.012 * S, L.faceY - L.rFaceY * 0.24, evalFaceSurfaceZ(sgn * 0.012 * S, L.faceY - L.rFaceY * 0.24) + 0.008 * S],
      [sgn * L.rFaceX * 0.34, L.faceY - L.rFaceY * 0.20, evalFaceSurfaceZ(sgn * L.rFaceX * 0.34, L.faceY - L.rFaceY * 0.20) + 0.009 * S],
      [sgn * L.rFaceX * 0.64, L.faceY - L.rFaceY * 0.34, evalFaceSurfaceZ(sgn * L.rFaceX * 0.64, L.faceY - L.rFaceY * 0.34) + 0.007 * S],
      [sgn * L.rFaceX * 0.80, L.faceY - L.rFaceY * 0.22, evalFaceSurfaceZ(sgn * L.rFaceX * 0.80, L.faceY - L.rFaceY * 0.22) + 0.004 * S]
    ];
    const mustGeo = makeTaperedTube(mustPts, [0.012 * S, 0.018 * S, 0.014 * S, 0.006 * S], lodSeg(14, 10), 8, {
      profile: 'ribbon', aspect: 1.3, normalHint: [0, 1, 0]
    });
    const mustMesh = markNamedPart(makeMesh(`daruma_mustache_${tag}`, mustGeo, matInk));
    bodyPivot.add(mustMesh);
    mustGeo.dispose();
  }
  bezelGeo.dispose(); scleraGeo.dispose(); pupilGeo.dispose(); glintGeo.dispose(); blushGeo.dispose();

  const noseY = L.faceY - L.rFaceY * 0.04;
  const noseGeo = makeSmoothBlob(1.0, {
    wSeg: 12, hSeg: 10, amp: 0.01,
    scaleX: 0.024 * S, scaleY: 0.019 * S, scaleZ: 0.018 * S, seed: 5
  });
  const noseMesh = markNamedPart(makeMesh('daruma_nose', noseGeo, matFace));
  noseMesh.position.set(0, noseY, evalFaceSurfaceZ(0, noseY) + 0.006 * S);
  bodyPivot.add(noseMesh);
  noseGeo.dispose();

  const mouthY = L.faceY - L.rFaceY * 0.42;
  const mouthPts = [
    [-L.rFaceX * 0.24, mouthY - 0.006 * S, evalFaceSurfaceZ(-L.rFaceX * 0.24, mouthY) + 0.006 * S],
    [0, mouthY + 0.005 * S, evalFaceSurfaceZ(0, mouthY) + 0.008 * S],
    [L.rFaceX * 0.24, mouthY - 0.006 * S, evalFaceSurfaceZ(L.rFaceX * 0.24, mouthY) + 0.006 * S]
  ];
  const mouthGeo = makeTaperedTube(mouthPts, [0.006 * S, 0.009 * S, 0.006 * S], 10, 6);
  const mouthMesh = makeMesh('daruma_mouth', mouthGeo, matRedDeep);
  bodyPivot.add(mouthMesh);
  mouthGeo.dispose();

  for (let bi = -2; bi <= 2; bi++) {
    const bx = bi * L.rFaceX * 0.22;
    const byTop = L.faceY - L.rFaceY * 0.56 - Math.abs(bi) * 0.004 * S;
    const byBot = L.faceY - L.rFaceY * 0.88 + Math.abs(bi) * 0.008 * S;
    const bPts = [
      [bx, byTop, evalFaceSurfaceZ(bx, byTop) + 0.005 * S],
      [bx * 1.08, byBot, evalFaceSurfaceZ(bx * 1.08, byBot) + 0.004 * S]
    ];
    const bGeo = makeTaperedTube(bPts, [0.009 * S, 0.012 * S], 6, 6);
    const bMesh = makeMesh(`daruma_beard_tuft_${bi + 3}`, bGeo, matInk);
    bodyPivot.add(bMesh);
    bGeo.dispose();
  }

  // ---- Front Belly Gold Apron & Fortune Kanji Decal ----
  const bellyY = L.bodyH * 0.26;
  const rAtBelly = evalBodyR(bellyY);
  const bellyW = L.rBody * 0.72;
  const bellyH = L.bodyH * 0.28;
  const bellyPatchGeo = makeCurvedPatch(bellyW, bellyH, 0.014 * S, 1.0 / (rAtBelly * 1.04), 0.35 / L.bodyH, {
    segX: 12, segY: 10, oval: 0.35
  });
  const bellyPlaque = markNamedPart(makeMesh('daruma_belly_plaque', bellyPatchGeo, matGold));
  bellyPlaque.position.set(0, bellyY, rAtBelly - 0.003 * S);
  bodyPivot.add(bellyPlaque);
  bellyPatchGeo.dispose();

  mountSurfaceDecal('daruma_belly_kanji', bellyPlaque, matBellyDecal, [bellyW * 0.84, bellyH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bodyPivot
  });

  // ---- Side Robe Gold Strokes ----
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const scrollPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const sy = L.bodyH * (0.14 + t * 0.44);
      const rAtS = evalBodyR(sy) + 0.003 * S;
      const ang = sgn * (Math.PI * 0.36 + Math.sin(t * Math.PI) * 0.14);
      scrollPts.push([Math.sin(ang) * rAtS, sy, Math.cos(ang) * rAtS]);
    }
    const scrollGeo = makeTaperedTube(scrollPts, [0.008 * S, 0.013 * S, 0.011 * S, 0.007 * S], lodSeg(16, 10), 6);
    const scrollMesh = makeMesh(`daruma_side_scroll_${tag}`, scrollGeo, matGold);
    bodyPivot.add(scrollMesh);
    scrollGeo.dispose();
  }

  // ---- Back-3/4 Polish: Auspicious Mizuhiki Knot, Ribbons & Temple Seal ----
  const knotY = L.bodyH * 0.68;
  const rAtKnot = evalBodyR(knotY);
  const knotRingGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16);
  for (const sgn of [-1, 1]) {
    const loop = makeMesh(`daruma_back_knot_loop_${sgn > 0 ? 'l' : 'r'}`, knotRingGeo, matGold);
    loop.position.set(sgn * 0.024 * S, knotY, -(rAtKnot + 0.004 * S));
    loop.rotation.set(0.18, sgn * 0.25, 0);
    bodyPivot.add(loop);

    const tailPts = [
      [sgn * 0.012 * S, knotY - 0.010 * S, -(rAtKnot + 0.006 * S)],
      [sgn * 0.048 * S, knotY - 0.075 * S, -(evalBodyR(knotY - 0.075 * S) + 0.006 * S)],
      [sgn * 0.074 * S, knotY - 0.150 * S, -(evalBodyR(knotY - 0.150 * S) + 0.006 * S)]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 1.4 });
    const tailMesh = makeMesh(`daruma_back_ribbon_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matGold);
    bodyPivot.add(tailMesh);
    tailGeo.dispose();
  }
  knotRingGeo.dispose();

  const wishBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const wishBead = markNamedPart(makeMesh('daruma_back_wish_bead', wishBeadGeo, matWishGlow, false));
  wishBead.position.set(0, knotY, -(rAtKnot + 0.014 * S));
  bodyPivot.add(wishBead);
  wishBeadGeo.dispose();

  const sealY = L.bodyH * 0.32;
  const rAtSeal = evalBodyR(sealY);
  const sealDia = L.rBody * 0.48;
  const sealDiskGeo = makeLatheProfile([
    [0, 0],
    [sealDia * 0.5, 0],
    [sealDia * 0.5, 0.012 * S],
    [sealDia * 0.45, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(20, 14));
  const sealDisk = markNamedPart(makeMesh('daruma_back_seal', sealDiskGeo, matGold));
  sealDisk.position.set(0, sealY, -(rAtSeal - 0.003 * S));
  sealDisk.rotation.x = -Math.PI * 0.5;
  bodyPivot.add(sealDisk);
  sealDiskGeo.dispose();

  mountSurfaceDecal('daruma_back_seal_decal', sealDisk, matBackSealDecal, [sealDia * 0.88, sealDia * 0.88], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: bodyPivot
  });

  // ---- Top-Down Polish: Crown Gilded Sunburst Ring ----
  const crownRingGeo = new THREE.TorusGeometry(L.rBody * 0.34, 0.009 * S, 8, lodSeg(24, 16));
  const crownRing = markNamedPart(makeMesh('daruma_crown_ring', crownRingGeo, matGold));
  crownRing.position.set(0, L.bodyH * 0.968, 0);
  crownRing.rotation.x = Math.PI * 0.5;
  bodyPivot.add(crownRing);
  crownRingGeo.dispose();

  const crownFinialGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0.002 * S],
    [0.026 * S, 0.014 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const crownFinial = makeMesh('daruma_crown_finial', crownFinialGeo, matGold);
  crownFinial.position.set(0, L.bodyH * 0.990, 0);
  bodyPivot.add(crownFinial);
  crownFinialGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('top_stack', bodyPivot, [0, L.bodyH + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.bodyBaseY + L.bodyH * 0.26, L.rBody + 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(bodyPivot, {
    name: 'col_daruma_body',
    type: 'capsule',
    parentNode: bodyPivot,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_daruma_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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