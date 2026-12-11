// Asset: daruma_doll_red | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese roly-poly red Daruma doll with selectable eye wish state,
// sculpted crane brows, tortoise beard, gold kanji apron, mizuhiki back knot & optional zabuton cushion.

export const meta = {
  id: 'daruma_doll_red',
  name: 'Red Daruma Doll',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'wobble_interactive', 'wish_charm', 'customizable_colorway'],
  sceneTags: ['holiday', 'daruma', 'japanese', 'lucky_charm', 'new_year', 'figurine', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown center of the Daruma doll for tiny festive charms or wish-aura VFX',
    front_entry: 'Front focal anchor in front of the Daruma face and kanji apron for wish VFX or offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_classic',
      options: ['crimson_classic', 'imperial_vermilion', 'gold_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eyeState: {
      type: 'select',
      group: 'structure',
      default: 'one_eye_wished',
      options: ['unpainted_blank', 'one_eye_wished', 'both_eyes_fulfilled']
    },
    hasZabutonCushion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.03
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
      label: 'Classic Red Daruma (1 Eye)',
      values: {
        colorway: 'crimson_classic',
        accentColor: '',
        eyeState: 'one_eye_wished',
        hasZabutonCushion: true,
        bodyPlumpness: 1.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Unpainted Daruma',
      values: {
        colorway: 'crimson_classic',
        accentColor: '',
        eyeState: 'unpainted_blank',
        hasZabutonCushion: false,
        bodyPlumpness: 0.88,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Festival Daruma (2 Eyes)',
      values: {
        colorway: 'gold_festival',
        accentColor: '',
        eyeState: 'both_eyes_fulfilled',
        hasZabutonCushion: true,
        bodyPlumpness: 1.15,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Shrine Night Wish Daruma',
      values: {
        colorway: 'imperial_vermilion',
        accentColor: '#FF9E2C',
        eyeState: 'one_eye_wished',
        hasZabutonCushion: true,
        bodyPlumpness: 1.03,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Chubby Tabletop Daruma',
      values: {
        colorway: 'imperial_vermilion',
        accentColor: '#FFD166',
        eyeState: 'both_eyes_fulfilled',
        hasZabutonCushion: false,
        bodyPlumpness: 1.12,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'maneki_neko_figurine',
    'kadomatsu_pine_display',
    'omikuji_fortune_box',
    'shimekazari_new_year_wreath'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_classic', 'imperial_vermilion', 'gold_festival'], 'crimson_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eyeState = pick(options.eyeState, ['unpainted_blank', 'one_eye_wished', 'both_eyes_fulfilled'], 'one_eye_wished');
  const hasZabutonCushion = options.hasZabutonCushion !== undefined ? Boolean(options.hasZabutonCushion) : true;
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.18, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, eyeState, hasZabutonCushion, bodyPlumpness, nightMode, scale: scaleVal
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
    crimson_classic:    { body: '#C6222B', face: '#F5E7CE', ink: '#1D1E24', gold: '#E2B144', silk: '#293966', plinth: '#3A2318', glow: '#FF9E2C' },
    imperial_vermilion: { body: '#DC3522', face: '#F7ECD7', ink: '#1A1A20', gold: '#EBC254', silk: '#5E1B2B', plinth: '#2F1D16', glow: '#FFB833' },
    gold_festival:      { body: '#B91D26', face: '#FAF0DC', ink: '#1F1C22', gold: '#F2C94C', silk: '#1F4D3B', plinth: '#422819', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = hasZabutonCushion ? 0.014 * S : 0;
  const plinthW = 0.44 * S * Math.max(1.0, bodyPlumpness * 0.96);
  const plinthH = hasZabutonCushion ? 0.032 * S : 0;
  const plinthD = plinthW;
  const cushionW = plinthW * 0.88;
  const cushionH = hasZabutonCushion ? 0.068 * S : 0;
  const cushionD = cushionW;
  const darumaBaseY = hasZabutonCushion ? (footH + plinthH + cushionH * 0.76) : 0;
  const bodyH = 0.46 * S;
  const rBody = 0.195 * S * bodyPlumpness;
  const wobbleLocalOffY = 0.042 * S;
  const wobblePivotY = darumaBaseY + wobbleLocalOffY;
  const rEye = 0.035 * S;
  const rPupil = 0.020 * S;
  const rNose = 0.017 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, cushionW, cushionH, cushionD,
    darumaBaseY, bodyH, rBody, wobbleLocalOffY, wobblePivotY,
    rEye, rPupil, rNose, hasZabutonCushion
  });

  const matBody = makeMat('mat_daruma_red', 'primary_surface', {
    color: pal.body,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matFace = makeMat('mat_daruma_face', 'organic_skin', {
    color: pal.face,
    roughness: 0.54,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matInk = makeMat('mat_daruma_ink', 'secondary_trim', {
    color: pal.ink,
    roughness: 0.40,
    metalness: 0.04
  });
  const matGold = makeMat('mat_daruma_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilk = makeMat('mat_zabuton_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matSclera = makeMat('mat_eye_sclera', 'glass_clear', {
    color: '#FFFDF8',
    roughness: 0.14,
    metalness: 0.06
  });
  const matPupil = makeMat('mat_eye_pupil', 'glass_clear', {
    color: '#141418',
    roughness: 0.10,
    metalness: 0.14
  });
  const matWishGlow = makeMat('mat_wish_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.20,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matKanjiDecal = makeCanvasDecal('mat_daruma_kanji_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D181C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C6222B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F4C95D';
    ctx2d.font = 'bold 148px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: '#3D2A08',
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matBackSealDecal = makeCanvasDecal('mat_daruma_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3DFB4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8242A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#B8242A';
    ctx2d.font = 'bold 104px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('吉', w * 0.5, h * 0.52, w * 0.56);
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.12,
    clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_daruma_red) matByName.mat_daruma_red.color.set(p.body);
    if (matByName.mat_daruma_face) matByName.mat_daruma_face.color.set(p.face);
    if (matByName.mat_daruma_ink) matByName.mat_daruma_ink.color.set(p.ink);
    if (matByName.mat_daruma_gold) matByName.mat_daruma_gold.color.set(p.gold);
    if (matByName.mat_zabuton_silk) matByName.mat_zabuton_silk.color.set(p.silk);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
    if (matByName.mat_wish_glow) {
      matByName.mat_wish_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wish_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_wish_glow, gHex, 1.35);
    }
    if (matByName.mat_daruma_kanji_decal) {
      setDayEmissive(matByName.mat_daruma_kanji_decal, '#3D2A08', 0.08);
      setNightEmissive(matByName.mat_daruma_kanji_decal, gHex, 0.65);
    }
  });

  const evalBodyRadius = (t) => {
    const u = Math.max(0, Math.min(1, t));
    if (u <= 0 || u >= 1) return 0;
    const baseBulge = Math.sin(Math.pow(u, 0.68) * Math.PI);
    const bellyBias = 1.0 + 0.12 * Math.exp(-Math.pow((u - 0.34) / 0.24, 2));
    return L.rBody * baseBulge * bellyBias / 1.115;
  };

  let plinthMesh = null;
  let cushionMesh = null;

  if (L.hasZabutonCushion) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, {
      segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: 0.96
    }));
    plinthMesh = markNamedPart(makeMesh('daruma_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.footH + 0.006 * S, 0.058 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
        foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.042 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5));
    for (const [tag, px, pz, ry] of [
      ['f', 0, L.plinthD * 0.5 + 0.001 * S, 0],
      ['b', 0, -L.plinthD * 0.5 - 0.001 * S, 0],
      ['l', L.plinthW * 0.5 + 0.001 * S, 0, Math.PI * 0.5],
      ['r', -L.plinthW * 0.5 - 0.001 * S, 0, Math.PI * 0.5]
    ]) {
      const rail = makeMesh(`plinth_gold_inlay_${tag}`, trimRailGeo, matGold);
      rail.position.set(px, L.footH + L.plinthH * 0.52, pz);
      rail.rotation.y = ry;
      animGroup.add(rail);
    }
    trimRailGeo.dispose();

    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.028 * S, {
      segments: 3, smoothness: 2.2
    });
    cushionMesh = markNamedPart(makeMesh('zabuton_cushion', cushionGeo, matSilk));
    cushionMesh.position.set(0, L.footH + L.plinthH + L.cushionH * 0.46, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const hw = L.cushionW * 0.49;
    const pipeY = L.footH + L.plinthH + L.cushionH * 0.46;
    const pipingPts = [
      [-hw, pipeY, -hw], [0, pipeY, -hw * 1.03], [hw, pipeY, -hw],
      [hw * 1.03, pipeY, 0], [hw, pipeY, hw], [0, pipeY, hw * 1.03],
      [-hw, pipeY, hw], [-hw * 1.03, pipeY, 0]
    ];
    const pipingGeo = makeTaperedTube(pipingPts, 0.0065 * S, 32, 8, { closed: true });
    const pipingMesh = makeMesh('zabuton_gold_piping', pipingGeo, matGold);
    animGroup.add(pipingMesh);
    pipingGeo.dispose();

    const tasselCapGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.003 * S], [0.011 * S, 0.010 * S], [0.007 * S, 0.016 * S], [0, 0.018 * S]
    ], 10);
    const tasselSkirtGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.004 * S], [0.013 * S, 0.018 * S], [0.007 * S, 0.032 * S], [0, 0.034 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cx = sx * (L.cushionW * 0.48);
        const cz = sz * (L.cushionD * 0.48);
        const outX = sx * (L.cushionW * 0.53);
        const outZ = sz * (L.cushionD * 0.53);
        const cordGeo = makeTaperedTube([
          [cx, pipeY, cz],
          [outX, pipeY - 0.008 * S, outZ],
          [outX * 1.02, L.footH + L.plinthH + 0.022 * S, outZ * 1.02]
        ], 0.0042 * S, 8, 6);
        animGroup.add(makeMesh(`zabuton_cord_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cordGeo, matGold));
        cordGeo.dispose();

        const cap = makeMesh(`zabuton_tassel_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselCapGeo, matGold);
        cap.position.set(outX * 1.02, L.footH + L.plinthH + 0.018 * S, outZ * 1.02);
        animGroup.add(cap);

        const skirt = makeMesh(`zabuton_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselSkirtGeo, matBody);
        skirt.position.set(outX * 1.02, L.footH + L.plinthH - 0.006 * S, outZ * 1.02);
        animGroup.add(skirt);
      }
    }
    tasselCapGeo.dispose();
    tasselSkirtGeo.dispose();
  }

  const wobblePivot = markNamedPart(mountPivotAtLocal('wobble_pivot', animGroup, [0, L.wobblePivotY, 0], {
    role: 'roly_poly_wobble',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] },
    idleMotion: { swayAmpDeg: 7, swayHz: 0.85 }
  }));
  const wobbleOffset = makeOffsetGroup(wobblePivot, 'wobble_offset', { rot: [0, 0, 0] });

  const bodyPairs = [];
  const profileSteps = 22;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    bodyPairs.push([evalBodyRadius(t), t * L.bodyH - L.wobbleLocalOffY]);
  }
  const bodyGeo = makeLatheProfile(bodyPairs, 28);
  const bodyMesh = markNamedPart(makeMesh('daruma_body', bodyGeo, matBody));
  wobbleOffset.add(bodyMesh);
  bodyGeo.dispose();

  const weightedBaseGeo = makeLatheProfile([
    [0, -L.wobbleLocalOffY],
    [evalBodyRadius(0.05) * 0.96, 0.012 * L.bodyH - L.wobbleLocalOffY],
    [evalBodyRadius(0.09) * 0.99, 0.065 * L.bodyH - L.wobbleLocalOffY],
    [0, 0.075 * L.bodyH - L.wobbleLocalOffY]
  ], 22);
  const weightedBaseMesh = markNamedPart(makeMesh('daruma_weighted_base', weightedBaseGeo, matPlinth));
  wobbleOffset.add(weightedBaseMesh);
  weightedBaseGeo.dispose();

  const faceCenterT = 0.62;
  const faceCenterY = faceCenterT * L.bodyH - L.wobbleLocalOffY;
  const rAtFace = evalBodyRadius(faceCenterT);
  const faceGeo = makeSmoothBlob(0.112 * S, {
    wSeg: 20, hSeg: 14, amp: 0.012, freq: 2.0,
    scaleX: 1.06 * bodyPlumpness, scaleY: 0.82, scaleZ: 0.56, seed: 3
  });
  const faceMesh = markNamedPart(makeMesh('daruma_face_panel', faceGeo, matFace));
  faceMesh.position.set(0, faceCenterY, rAtFace * 0.64);
  wobbleOffset.add(faceMesh);
  faceGeo.dispose();

  const cowlPts = [];
  const cowlSteps = 24;
  for (let i = 0; i < cowlSteps; i++) {
    const a = (i / cowlSteps) * Math.PI * 2;
    const ox = Math.cos(a) * 0.118 * S * bodyPlumpness;
    const oy = Math.sin(a) * 0.090 * S;
    const yt = (faceCenterY + oy + L.wobbleLocalOffY) / L.bodyH;
    const rRing = evalBodyRadius(yt);
    const zSurf = Math.sqrt(Math.max(0.0001, rRing * rRing - ox * ox));
    cowlPts.push([ox, faceCenterY + oy, zSurf + 0.004 * S]);
  }
  const cowlGeo = makeTaperedTube(cowlPts, 0.012 * S, 32, 8, { closed: true });
  const cowlMesh = markNamedPart(makeMesh('daruma_hood_rim', cowlGeo, matGold));
  wobbleOffset.add(cowlMesh);
  cowlGeo.dispose();

  const eyeY = faceCenterY + 0.014 * S;
  const eyeXOff = 0.044 * S * bodyPlumpness;
  const eyeZBase = rAtFace * 0.64 + 0.056 * S;
  const scleraGeo = new THREE.SphereGeometry(L.rEye, 16, 12);
  const eyeRimGeo = new THREE.TorusGeometry(L.rEye * 0.96, 0.0048 * S, 8, 18);
  const pupilGeo = new THREE.SphereGeometry(L.rPupil, 14, 10);
  const catchGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ex = sx * eyeXOff;
    const ez = eyeZBase - 0.006 * S;

    const sclera = markNamedPart(makeMesh(`daruma_eye_sclera_${side}`, scleraGeo, matSclera));
    sclera.position.set(ex, eyeY, ez);
    sclera.scale.set(1.0, 1.0, 0.42);
    sclera.rotation.y = sx * 0.22;
    wobbleOffset.add(sclera);

    const rim = makeMesh(`daruma_eye_rim_${side}`, eyeRimGeo, matInk);
    rim.position.set(ex, eyeY, ez + 0.008 * S);
    rim.rotation.y = sx * 0.22;
    wobbleOffset.add(rim);

    const paintThisEye = (eyeState === 'both_eyes_fulfilled') || (eyeState === 'one_eye_wished' && side === 'l');
    if (paintThisEye) {
      const pupil = markNamedPart(makeMesh(`daruma_eye_pupil_${side}`, pupilGeo, matPupil));
      pupil.position.set(ex + sx * 0.002 * S, eyeY, ez + 0.013 * S);
      pupil.scale.set(1.0, 1.0, 0.36);
      pupil.rotation.y = sx * 0.22;
      wobbleOffset.add(pupil);

      const catchlight = makeMesh(`daruma_eye_catchlight_${side}`, catchGeo, matSclera, false);
      catchlight.position.set(ex + sx * 0.009 * S, eyeY + 0.008 * S, ez + 0.019 * S);
      wobbleOffset.add(catchlight);
    }

    const browGeo = makeTaperedTube([
      [sx * 0.010 * S, eyeY + 0.028 * S, ez + 0.014 * S],
      [sx * 0.036 * S * bodyPlumpness, eyeY + 0.048 * S, ez + 0.011 * S],
      [sx * 0.068 * S * bodyPlumpness, eyeY + 0.056 * S, ez - 0.005 * S],
      [sx * 0.092 * S * bodyPlumpness, eyeY + 0.042 * S, ez - 0.028 * S]
    ], [0.009 * S, 0.0125 * S, 0.011 * S, 0.004 * S], 14, 8, { profile: 'ribbon', aspect: 0.62, normalHint: [0, 0, 1] });
    wobbleOffset.add(markNamedPart(makeMesh(`daruma_crane_brow_${side}`, browGeo, matInk)));
    browGeo.dispose();

    const browGoldGeo = makeTaperedTube([
      [sx * 0.016 * S, eyeY + 0.036 * S, ez + 0.016 * S],
      [sx * 0.046 * S * bodyPlumpness, eyeY + 0.053 * S, ez + 0.009 * S],
      [sx * 0.078 * S * bodyPlumpness, eyeY + 0.053 * S, ez - 0.012 * S]
    ], [0.0035 * S, 0.0045 * S, 0.0025 * S], 10, 6);
    wobbleOffset.add(makeMesh(`daruma_brow_gold_${side}`, browGoldGeo, matGold));
    browGoldGeo.dispose();

    const mustGeo = makeTaperedTube([
      [sx * 0.006 * S, faceCenterY - 0.024 * S, ez + 0.016 * S],
      [sx * 0.036 * S * bodyPlumpness, faceCenterY - 0.022 * S, ez + 0.013 * S],
      [sx * 0.072 * S * bodyPlumpness, faceCenterY - 0.036 * S, ez - 0.008 * S],
      [sx * 0.096 * S * bodyPlumpness, faceCenterY - 0.052 * S, ez - 0.034 * S]
    ], [0.008 * S, 0.013 * S, 0.011 * S, 0.0045 * S], 14, 8, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 0, 1] });
    wobbleOffset.add(markNamedPart(makeMesh(`daruma_mustache_${side}`, mustGeo, matInk)));
    mustGeo.dispose();

    const whiskerGeo = makeTaperedTube([
      [sx * 0.072 * S * bodyPlumpness, faceCenterY - 0.012 * S, ez - 0.012 * S],
      [sx * 0.096 * S * bodyPlumpness, faceCenterY - 0.026 * S, ez - 0.034 * S],
      [sx * 0.088 * S * bodyPlumpness, faceCenterY - 0.056 * S, ez - 0.030 * S]
    ], [0.005 * S, 0.0075 * S, 0.0035 * S], 10, 6);
    wobbleOffset.add(makeMesh(`daruma_cheek_whisker_${side}`, whiskerGeo, matInk));
    whiskerGeo.dispose();
  }
  scleraGeo.dispose();
  eyeRimGeo.dispose();
  pupilGeo.dispose();
  catchGeo.dispose();

  const noseGeo = makeSmoothBlob(L.rNose, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.85, seed: 5
  });
  const noseMesh = markNamedPart(makeMesh('daruma_nose', noseGeo, matFace));
  noseMesh.position.set(0, faceCenterY - 0.008 * S, eyeZBase + 0.008 * S);
  wobbleOffset.add(noseMesh);
  noseGeo.dispose();

  const mouthGeo = makeTaperedTube([
    [-0.028 * S, faceCenterY - 0.044 * S, eyeZBase + 0.006 * S],
    [0, faceCenterY - 0.038 * S, eyeZBase + 0.014 * S],
    [0.028 * S, faceCenterY - 0.044 * S, eyeZBase + 0.006 * S]
  ], [0.004 * S, 0.0055 * S, 0.004 * S], 10, 6);
  wobbleOffset.add(makeMesh('daruma_mouth', mouthGeo, matBody));
  mouthGeo.dispose();

  const beardGeo = makeBeveledExtrude([
    [-0.032 * S, 0.010 * S],
    [0.032 * S, 0.010 * S],
    [0.022 * S, -0.016 * S],
    [0, -0.024 * S],
    [-0.022 * S, -0.016 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const beardMesh = markNamedPart(makeMesh('daruma_chin_beard', beardGeo, matInk));
  beardMesh.position.set(0, faceCenterY - 0.068 * S, eyeZBase - 0.008 * S);
  beardMesh.rotation.x = 0.28;
  wobbleOffset.add(beardMesh);
  beardGeo.dispose();

  const plaqueT = 0.30;
  const plaqueY = plaqueT * L.bodyH - L.wobbleLocalOffY;
  const rAtPlaque = evalBodyRadius(plaqueT);
  const plaqueW = 0.118 * S * bodyPlumpness;
  const plaqueH = 0.132 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW + 0.018 * S, plaqueH + 0.018 * S, 0.024 * S, 0.009 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('daruma_belly_frame', plaqueFrameGeo, matGold));
  plaqueFrame.position.set(0, plaqueY, rAtPlaque - 0.005 * S);
  plaqueFrame.rotation.x = 0.08;
  wobbleOffset.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const plaqueCoreGeo = makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.005 * S, 1, 2.4);
  const plaqueCore = markNamedPart(makeMesh('daruma_belly_plaque', plaqueCoreGeo, matInk));
  plaqueCore.position.set(0, plaqueY, rAtPlaque + 0.003 * S);
  plaqueCore.rotation.x = 0.08;
  wobbleOffset.add(plaqueCore);
  plaqueCoreGeo.dispose();

  mountSurfaceDecal('daruma_kanji_front', plaqueCore, matKanjiDecal, [plaqueW * 0.90, plaqueH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: wobbleOffset
  });

  const wishGemGeo = new THREE.OctahedronGeometry(0.012 * S, 0);
  const wishGem = markNamedPart(makeMesh('daruma_wish_gem', bakeConvexEdgeHighlight(wishGemGeo), matWishGlow, false));
  wishGem.position.set(0, plaqueY + plaqueH * 0.5 + 0.012 * S, rAtPlaque + 0.011 * S);
  wobbleOffset.add(wishGem);
  wishGemGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    for (const [rIdx, azDeg] of [[1, 42], [2, 68], [3, 98]]) {
      const az = sx * azDeg * Math.PI / 180;
      const ribPts = [];
      for (const t of [0.16, 0.28, 0.42, 0.56]) {
        const rr = evalBodyRadius(t) + 0.003 * S;
        const yy = t * L.bodyH - L.wobbleLocalOffY;
        ribPts.push([Math.sin(az) * rr, yy, Math.cos(az) * rr]);
      }
      const ribGeo = makeTaperedTube(ribPts, [0.004 * S, 0.007 * S, 0.006 * S, 0.003 * S], 12, 6);
      wobbleOffset.add(makeMesh(`daruma_gold_rib_${side}_${rIdx}`, ribGeo, matGold));
      ribGeo.dispose();
    }
  }

  const backSealT = 0.54;
  const backSealY = backSealT * L.bodyH - L.wobbleLocalOffY;
  const rAtBackSeal = evalBodyRadius(backSealT);
  const rBackSeal = 0.044 * S;
  const backDiscGeo = makeLatheProfile([
    [0, -0.008 * S], [rBackSeal, -0.008 * S], [rBackSeal + 0.004 * S, 0],
    [rBackSeal, 0.008 * S], [0, 0.008 * S]
  ], 20);
  backDiscGeo.rotateX(Math.PI * 0.5);
  const backDiscMesh = markNamedPart(makeMesh('daruma_back_seal', backDiscGeo, matGold));
  backDiscMesh.position.set(0, backSealY, -rAtBackSeal + 0.002 * S);
  wobbleOffset.add(backDiscMesh);
  backDiscGeo.dispose();

  mountSurfaceDecal('daruma_back_seal_stamp', backDiscMesh, matBackSealDecal, [rBackSeal * 1.72, rBackSeal * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: wobbleOffset
  });

  const knotY = 0.34 * L.bodyH - L.wobbleLocalOffY;
  const rAtKnot = evalBodyRadius(0.34);
  const knotCoreGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.9, scaleZ: 0.8, seed: 9 });
  const knotCore = markNamedPart(makeMesh('daruma_mizuhiki_knot', knotCoreGeo, matGold));
  knotCore.position.set(0, knotY, -rAtKnot - 0.004 * S);
  wobbleOffset.add(knotCore);
  knotCoreGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const loopGeo = makeTaperedTube([
      [0, knotY, -rAtKnot - 0.004 * S],
      [sx * 0.036 * S, knotY + 0.022 * S, -rAtKnot - 0.012 * S],
      [sx * 0.052 * S, knotY + 0.004 * S, -rAtKnot - 0.006 * S],
      [sx * 0.032 * S, knotY - 0.016 * S, -rAtKnot - 0.008 * S],
      [0, knotY, -rAtKnot - 0.004 * S]
    ], 0.0052 * S, 16, 6);
    wobbleOffset.add(makeMesh(`daruma_mizuhiki_loop_${side}`, loopGeo, matGold));
    loopGeo.dispose();

    const tailGeo = makeTaperedTube([
      [sx * 0.008 * S, knotY - 0.006 * S, -rAtKnot - 0.006 * S],
      [sx * 0.026 * S, knotY - 0.044 * S, -rAtKnot - 0.004 * S],
      [sx * 0.040 * S, knotY - 0.082 * S, -evalBodyRadius(0.18) - 0.004 * S]
    ], [0.0055 * S, 0.005 * S, 0.003 * S], 10, 6);
    wobbleOffset.add(makeMesh(`daruma_mizuhiki_tail_${side}`, tailGeo, matBody));
    tailGeo.dispose();
  }

  const crownY = 0.96 * L.bodyH - L.wobbleLocalOffY;
  const rCrownRing = evalBodyRadius(0.95) * 0.72;
  const crownRingGeo = new THREE.TorusGeometry(rCrownRing, 0.0055 * S, 8, 22);
  crownRingGeo.rotateX(Math.PI * 0.5);
  const crownRing = markNamedPart(makeMesh('daruma_crown_gold_ring', crownRingGeo, matGold));
  crownRing.position.set(0, crownY, 0);
  wobbleOffset.add(crownRing);
  crownRingGeo.dispose();

  const crownBeadGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const crownBead = makeMesh('daruma_crown_bead', crownBeadGeo, matWishGlow, false);
  crownBead.position.set(0, L.bodyH - L.wobbleLocalOffY - 0.002 * S, 0);
  crownBead.scale.set(1.0, 0.65, 1.0);
  wobbleOffset.add(crownBead);
  crownBeadGeo.dispose();

  addSocket('top_stack', wobbleOffset, [0, L.bodyH - L.wobbleLocalOffY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.darumaBaseY + L.bodyH * 0.42, L.rBody + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(wobbleOffset, {
    name: 'col_daruma_body',
    type: 'sphere',
    parentNode: wobblePivot,
    layer: 'prop'
  });
  if (L.hasZabutonCushion && plinthMesh && cushionMesh) {
    addAutoCollider([plinthMesh, cushionMesh], {
      name: 'col_zabuton_base',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}