// Asset: daruma_doll | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese roly-poly wishing doll on quilted brocade zabuton cushion.
// Features wish-making eye states, crane brows, gold kanji seal, mizuhiki back knot, and night wish glow.

export const meta = {
  id: 'daruma_doll',
  name: 'Daruma Wishing Doll',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'interactive_wobble', 'wish_charm', 'customizable_colorway'],
  sceneTags: ['holiday', 'daruma', 'japanese', 'new_year', 'lucky_charm', 'doll', 'prop', 'festive'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the Daruma doll for tiny festive ornaments, blossoms, or status VFX',
    front_offering: 'Front base cushion edge for lucky coins, talismans, or wish scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_luck',
      options: ['crimson_luck', 'imperial_gold', 'jade_prosperity', 'obsidian_ward']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eyeState: {
      type: 'select',
      group: 'structure',
      default: 'one_eye_wish',
      options: ['blank_eyes', 'one_eye_wish', 'both_eyes_fulfilled']
    },
    hasCushion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bellyRatio: {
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
      label: 'Crimson Wish Daruma',
      values: {
        colorway: 'crimson_luck', accentColor: '', eyeState: 'one_eye_wish',
        hasCushion: true, bellyRatio: 1.0, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Unpainted Jade',
      values: {
        colorway: 'jade_prosperity', accentColor: '', eyeState: 'blank_eyes',
        hasCushion: false, bellyRatio: 0.88, nightMode: false, scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Fulfilled Gold',
      values: {
        colorway: 'imperial_gold', accentColor: '', eyeState: 'both_eyes_fulfilled',
        hasCushion: true, bellyRatio: 1.15, nightMode: false, scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night Ward Daruma',
      values: {
        colorway: 'obsidian_ward', accentColor: '#FF9E2C', eyeState: 'one_eye_wish',
        hasCushion: true, bellyRatio: 1.03, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Plump Tabletop Fulfilled',
      values: {
        colorway: 'crimson_luck', accentColor: '#FF3B6B', eyeState: 'both_eyes_fulfilled',
        hasCushion: false, bellyRatio: 1.12, nightMode: false, scale: 0.95
      }
    }
  },
  relatedAssets: [
    'maneki_neko_figurine',
    'paper_chochin_lantern',
    'wooden_ema_wish_plaque',
    'kadomatsu_new_year_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_luck', 'imperial_gold', 'jade_prosperity', 'obsidian_ward'], 'crimson_luck');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eyeState = pick(options.eyeState, ['blank_eyes', 'one_eye_wish', 'both_eyes_fulfilled'], 'one_eye_wish');
  const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
  const bellyRatio = clamp(options.bellyRatio, 0.85, 1.18, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, eyeState, hasCushion, bellyRatio, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_luck:    { body: '#C62828', cushion: '#5C2258', gold: '#E6B84C', cord: '#D84339', glow: '#FF9E2C', ink: '#1C1E24', kanjiBg: '#26181A' },
    imperial_gold:   { body: '#D99B26', cushion: '#8C1D2C', gold: '#F7D774', cord: '#C62828', glow: '#FFE066', ink: '#1D1B1A', kanjiBg: '#33220E' },
    jade_prosperity: { body: '#2E7D5A', cushion: '#7A2E3A', gold: '#E8C15A', cord: '#E09F3E', glow: '#5CE1A8', ink: '#18211E', kanjiBg: '#162B22' },
    obsidian_ward:   { body: '#262932', cushion: '#7A1F2B', gold: '#E5B24C', cord: '#C93B4B', glow: '#FF9E2C', ink: '#14161B', kanjiBg: '#1B1D24' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_luck;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyH = 0.56 * S;
  const rBody = 0.245 * S * bellyRatio;
  const cushionW = rBody * 2.38;
  const cushionD = rBody * 2.38;
  const cushionH = 0.082 * S;
  const bodyBaseY = hasCushion ? cushionH * 0.74 : 0.0;
  const faceCenterY = bodyH * 0.61;
  const faceRx = rBody * 0.62;
  const faceRy = bodyH * 0.235;
  const rEye = rBody * 0.175;
  const eyeSepX = rBody * 0.255;
  const eyeY = faceCenterY + faceRy * 0.12;
  const bellyY = bodyH * 0.23;

  const L = strictLayout({
    S, bodyH, rBody, cushionW, cushionD, cushionH, bodyBaseY,
    faceCenterY, faceRx, faceRy, rEye, eyeSepX, eyeY, bellyY
  });

  const evalBodyR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    if (t < 0.08) return L.rBody * (0.58 + 0.26 * (t / 0.08));
    if (t < 0.42) return L.rBody * (0.84 + 0.16 * Math.sin(((t - 0.08) / 0.34) * Math.PI * 0.5));
    if (t < 0.80) return L.rBody * (1.0 - 0.16 * Math.pow((t - 0.42) / 0.38, 1.35));
    const topT = (t - 0.80) / 0.20;
    return L.rBody * 0.84 * Math.sqrt(Math.max(0.0, 1.0 - topT * topT));
  };

  const matBody = makeMat('mat_daruma_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.05,
    clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
  });
  const matFace = makeMat('mat_daruma_face', 'organic_skin', {
    color: '#FFF2DC', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
  });
  const matCushion = makeMat('mat_daruma_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matGold = makeMat('mat_daruma_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matInk = makeMat('mat_daruma_ink', 'secondary_trim', {
    color: pal.ink, roughness: 0.22, metalness: 0.08
  });
  const matWhite = makeMat('mat_daruma_sclera', 'secondary_trim', {
    color: '#FCFBF7', roughness: 0.14, metalness: 0.02
  });
  const matBlush = makeMat('mat_daruma_blush', 'organic_skin', {
    color: '#F28B82', roughness: 0.52, metalness: 0.0
  });
  const matCord = makeMat('mat_daruma_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBase = makeMat('mat_daruma_base', 'wood_natural', {
    color: '#3A2820', roughness: 0.80, metalness: 0.02
  });
  const matGlow = makeMat('mat_daruma_wish_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.22,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_luck;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_daruma_body) matByName.mat_daruma_body.color.set(p.body);
    if (matByName.mat_daruma_cushion) matByName.mat_daruma_cushion.color.set(p.cushion);
    if (matByName.mat_daruma_gold) matByName.mat_daruma_gold.color.set(p.gold);
    if (matByName.mat_daruma_ink) matByName.mat_daruma_ink.color.set(p.ink);
    if (matByName.mat_daruma_cord) matByName.mat_daruma_cord.color.set(p.cord);
    if (matByName.mat_daruma_wish_glow) {
      matByName.mat_daruma_wish_glow.color.set(gHex);
      setDayEmissive(matByName.mat_daruma_wish_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_daruma_wish_glow, gHex, 1.35);
    }
  });

  if (hasCushion) {
    const cushGeo = makeRoundedBox(
      L.cushionW, L.cushionH, L.cushionD, 0.032 * S,
      { segments: 3, smoothness: Math.min(2.45, roleProfile.smoothness || 2.35), taper: 0.94 }
    );
    const cushionMesh = markNamedPart(makeMesh('daruma_zabuton_cushion', cushGeo, matCushion));
    cushionMesh.position.set(0, L.cushionH * 0.5, 0);
    animGroup.add(cushionMesh);
    cushGeo.dispose();

    const seatRingGeo = makeLatheProfile([
      [0, 0], [L.rBody * 0.56, 0], [L.rBody * 0.72, 0.008 * S],
      [L.rBody * 0.66, 0.014 * S], [L.rBody * 0.48, 0.006 * S], [0, 0.006 * S]
    ], 24);
    const seatRing = makeMesh('daruma_cushion_seat_ring', seatRingGeo, matGold);
    seatRing.position.set(0, L.cushionH - 0.010 * S, 0);
    animGroup.add(seatRing);
    seatRingGeo.dispose();

    const halfCW = L.cushionW * 0.485;
    const halfCD = L.cushionD * 0.485;
    const pipePts = [];
    const segPerSide = 6;
    for (let i = 0; i < segPerSide * 4; i++) {
      const ang = (i / (segPerSide * 4)) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.52) * halfCW;
      const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.52) * halfCD;
      pipePts.push([px, L.cushionH * 0.50, pz]);
    }
    const pipingGeo = makeTaperedTube(pipePts, 0.009 * S, 36, 8, { closed: true, profile: 'round' });
    const pipingMesh = makeMesh('daruma_cushion_piping', pipingGeo, matGold);
    animGroup.add(pipingMesh);
    pipingGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.006 * S], [0.015 * S, 0.034 * S],
      [0.009 * S, 0.044 * S], [0.013 * S, 0.052 * S], [0, 0.058 * S]
    ], 12);
    const cornerKnotGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    let tIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        tIdx += 1;
        const cx = sx * (L.cushionW * 0.475);
        const cz = sz * (L.cushionD * 0.475);
        const knot = makeMesh(`cushion_corner_knot_${tIdx}`, cornerKnotGeo, matGold);
        knot.position.set(cx, L.cushionH * 0.50, cz);
        animGroup.add(knot);

        const tassel = makeMesh(`cushion_corner_tassel_${tIdx}`, tasselGeo, matGold);
        tassel.position.set(cx + sx * 0.022 * S, L.cushionH * 0.30, cz + sz * 0.022 * S);
        tassel.rotation.set(sz * 0.65, 0, -sx * 0.65);
        animGroup.add(tassel);
      }
    }
    tasselGeo.dispose();
    cornerKnotGeo.dispose();
  }

  const bodyWobblePivot = markNamedPart(mountPivotAtLocal('body_wobble_pivot', animGroup, [0, L.bodyBaseY, 0], {
    role: 'wobble_rock',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-26, 26] },
    idleMotion: { swayAmpDeg: 9, swayHz: 1.15 }
  }));
  const bodyOffset = makeOffsetGroup(bodyWobblePivot, 'daruma_body_offset', { rot: [0, 0, 0] });

  const bodyProfile = [[0, 0]];
  const bodySteps = 22;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    const r = evalBodyR(u);
    bodyProfile.push([Math.max(0.002 * S, r), u * L.bodyH]);
  }
  bodyProfile.push([0, L.bodyH]);

  const bodyGeo = makeLatheProfile(bodyProfile, 32, null, 45);
  const bodyMesh = markNamedPart(makeMesh('daruma_body', bodyGeo, matBody));
  bodyOffset.add(bodyMesh);
  bodyGeo.dispose();

  const weightedBaseGeo = makeLatheProfile([
    [0, 0], [L.rBody * 0.60, 0], [L.rBody * 0.69, 0.018 * S],
    [L.rBody * 0.66, 0.032 * S], [0, 0.032 * S]
  ], 24);
  const weightedBase = markNamedPart(makeMesh('daruma_weighted_base', weightedBaseGeo, matBase));
  weightedBase.position.set(0, -0.002 * S, 0);
  bodyOffset.add(weightedBase);
  weightedBaseGeo.dispose();

  const faceU = L.faceCenterY / L.bodyH;
  const rAtFace = evalBodyR(faceU);
  const faceGeo = makeSmoothBlob(1.0, {
    wSeg: 18, hSeg: 14, amp: 0.015, freq: 2.0,
    scaleX: L.faceRx, scaleY: L.faceRy, scaleZ: L.rBody * 0.30, seed: 11
  });
  const faceMesh = markNamedPart(makeMesh('daruma_face_plate', faceGeo, matFace));
  faceMesh.position.set(0, L.faceCenterY, rAtFace * 0.77);
  faceMesh.rotation.x = -0.10;
  bodyOffset.add(faceMesh);
  faceGeo.dispose();

  const rimPts = [];
  const rimCount = 24;
  for (let i = 0; i < rimCount; i++) {
    const a = (i / rimCount) * Math.PI * 2;
    const rx = Math.cos(a) * L.faceRx * 1.03;
    const ry = Math.sin(a) * L.faceRy * 1.03;
    const yWorld = L.faceCenterY + ry;
    const rAtY = evalBodyR(yWorld / L.bodyH);
    const zSurf = Math.sqrt(Math.max(0.0004, rAtY * rAtY - rx * rx)) + 0.006 * S;
    rimPts.push([rx, yWorld, zSurf]);
  }
  const faceRimGeo = makeTaperedTube(rimPts, 0.0125 * S, 36, 8, { closed: true, profile: 'round' });
  const faceRimMesh = markNamedPart(makeMesh('daruma_face_rim', faceRimGeo, matGold));
  bodyOffset.add(faceRimMesh);
  faceRimGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(L.rEye * 1.02, 0.0095 * S, 8, 20);
  const scleraGeo = new THREE.SphereGeometry(L.rEye, 16, 12);
  const pupilGeo = new THREE.SphereGeometry(L.rEye * 0.56, 14, 10);
  const catchlightGeo = new THREE.SphereGeometry(L.rEye * 0.16, 8, 6);

  const eyeU = L.eyeY / L.bodyH;
  const rAtEye = evalBodyR(eyeU);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ex = sx * L.eyeSepX;
    const ez = Math.sqrt(Math.max(0.0004, rAtEye * rAtEye - ex * ex)) + 0.018 * S;
    const yawOut = sx * 0.24;

    const sclera = markNamedPart(makeMesh(`daruma_eye_sclera_${sideTag}`, scleraGeo, matWhite));
    sclera.scale.set(1.0, 1.0, 0.42);
    sclera.position.set(ex, L.eyeY, ez);
    sclera.rotation.set(-0.08, yawOut, 0);
    bodyOffset.add(sclera);

    const eyeRing = makeMesh(`daruma_eye_ring_${sideTag}`, eyeRingGeo, matInk);
    eyeRing.position.set(ex, L.eyeY, ez + 0.005 * S);
    eyeRing.rotation.set(-0.08, yawOut, 0);
    bodyOffset.add(eyeRing);

    const isFilled =
      eyeState === 'both_eyes_fulfilled' ||
      (eyeState === 'one_eye_wish' && sideTag === 'l');

    if (isFilled) {
      const pupil = markNamedPart(makeMesh(`daruma_eye_pupil_${sideTag}`, pupilGeo, matInk));
      pupil.scale.set(1.0, 1.0, 0.42);
      pupil.position.set(ex + sx * 0.004 * S, L.eyeY, ez + L.rEye * 0.34);
      pupil.rotation.set(-0.08, yawOut, 0);
      bodyOffset.add(pupil);

      const catchlight = makeMesh(`daruma_eye_catchlight_${sideTag}`, catchlightGeo, matWhite, false);
      catchlight.position.set(ex + 0.012 * S, L.eyeY + 0.014 * S, ez + L.rEye * 0.56);
      bodyOffset.add(catchlight);
    }

    const browPts = [
      [sx * (L.eyeSepX * 0.32), L.eyeY + L.rEye * 1.15, ez + 0.016 * S],
      [sx * (L.eyeSepX * 0.96), L.eyeY + L.rEye * 1.62, ez + 0.010 * S],
      [sx * (L.eyeSepX * 1.68), L.eyeY + L.rEye * 1.38, ez - 0.018 * S],
      [sx * (L.eyeSepX * 2.02), L.eyeY + L.rEye * 1.72, ez - 0.044 * S]
    ];
    const browGeo = makeTaperedTube(browPts, [0.007 * S, 0.017 * S, 0.014 * S, 0.005 * S], 16, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] });
    const browMesh = markNamedPart(makeMesh(`daruma_brow_${sideTag}`, browGeo, matInk));
    bodyOffset.add(browMesh);
    browGeo.dispose();

    const browGoldPts = [
      [sx * (L.eyeSepX * 0.42), L.eyeY + L.rEye * 1.36, ez + 0.015 * S],
      [sx * (L.eyeSepX * 1.02), L.eyeY + L.rEye * 1.76, ez + 0.007 * S],
      [sx * (L.eyeSepX * 1.64), L.eyeY + L.rEye * 1.56, ez - 0.018 * S]
    ];
    const browGoldGeo = makeTaperedTube(browGoldPts, [0.004 * S, 0.007 * S, 0.0035 * S], 12, 6);
    const browGold = makeMesh(`daruma_brow_accent_${sideTag}`, browGoldGeo, matGold);
    bodyOffset.add(browGold);
    browGoldGeo.dispose();

    const mustPts = [
      [sx * 0.010 * S, L.faceCenterY - L.faceRy * 0.24, rAtFace * 1.06],
      [sx * (L.faceRx * 0.34), L.faceCenterY - L.faceRy * 0.20, rAtFace * 1.02],
      [sx * (L.faceRx * 0.68), L.faceCenterY - L.faceRy * 0.36, rAtFace * 0.90],
      [sx * (L.faceRx * 0.88), L.faceCenterY - L.faceRy * 0.62, rAtFace * 0.78]
    ];
    const mustGeo = makeTaperedTube(mustPts, [0.009 * S, 0.015 * S, 0.013 * S, 0.005 * S], 14, 8, { profile: 'ribbon', aspect: 1.25, normalHint: [0, 1, 0] });
    const mustMesh = markNamedPart(makeMesh(`daruma_mustache_${sideTag}`, mustGeo, matInk));
    bodyOffset.add(mustMesh);
    mustGeo.dispose();

    const cheekPts = [
      [sx * (L.faceRx * 0.94), L.faceCenterY - L.faceRy * 0.05, rAtFace * 0.74],
      [sx * (L.faceRx * 0.86), L.faceCenterY - L.faceRy * 0.45, rAtFace * 0.79],
      [sx * (L.faceRx * 0.56), L.faceCenterY - L.faceRy * 0.82, rAtFace * 0.90]
    ];
    const cheekBeardGeo = makeTaperedTube(cheekPts, [0.008 * S, 0.013 * S, 0.007 * S], 12, 7);
    const cheekBeard = makeMesh(`daruma_cheek_beard_${sideTag}`, cheekBeardGeo, matInk);
    bodyOffset.add(cheekBeard);
    cheekBeardGeo.dispose();

    const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const blush = makeMesh(`daruma_blush_${sideTag}`, blushGeo, matBlush, false);
    blush.scale.set(1.2, 0.75, 0.25);
    blush.position.set(sx * (L.eyeSepX * 1.28), L.faceCenterY - L.faceRy * 0.16, ez - 0.012 * S);
    blush.rotation.y = yawOut * 1.15;
    bodyOffset.add(blush);
    blushGeo.dispose();
  }
  eyeRingGeo.dispose();
  scleraGeo.dispose();
  pupilGeo.dispose();
  catchlightGeo.dispose();

  const noseGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.78, seed: 4 });
  const noseMesh = markNamedPart(makeMesh('daruma_nose', noseGeo, matFace));
  noseMesh.position.set(0, L.faceCenterY - L.faceRy * 0.08, rAtFace * 1.07);
  bodyOffset.add(noseMesh);
  noseGeo.dispose();

  const mouthPts = [
    [-0.036 * S, L.faceCenterY - L.faceRy * 0.56, rAtFace * 1.01],
    [0, L.faceCenterY - L.faceRy * 0.48, rAtFace * 1.045],
    [0.036 * S, L.faceCenterY - L.faceRy * 0.56, rAtFace * 1.01]
  ];
  const mouthGeo = makeTaperedTube(mouthPts, [0.005 * S, 0.0085 * S, 0.005 * S], 10, 6);
  const mouthMesh = markNamedPart(makeMesh('daruma_mouth', mouthGeo, matInk));
  bodyOffset.add(mouthMesh);
  mouthGeo.dispose();

  const bellyU = L.bellyY / L.bodyH;
  const rAtBelly = evalBodyR(bellyU);
  const plaqueW = L.rBody * 0.68;
  const plaqueH = L.bodyH * 0.27;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('daruma_belly_plaque', plaqueGeo, matGold));
  plaqueMesh.position.set(0, L.bellyY, rAtBelly - 0.006 * S);
  plaqueMesh.rotation.x = 0.16;
  bodyOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matKanjiDecal = makeCanvasDecal('mat_daruma_kanji_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.kanjiBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 148px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', w * 0.5, h * 0.52, w - 72);
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('daruma_belly_kanji_decal', plaqueMesh, matKanjiDecal, [plaqueW * 0.84, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: bodyOffset
  });

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const flankPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = 0.16 + (i / 8) * 0.58;
      const rU = evalBodyR(u);
      const az = sx * (0.95 + Math.sin((i / 8) * Math.PI) * 0.35);
      flankPts.push([Math.sin(az) * (rU + 0.004 * S), u * L.bodyH, Math.cos(az) * (rU + 0.004 * S)]);
    }
    const flankGeo = makeTaperedTube(flankPts, [0.005 * S, 0.011 * S, 0.013 * S, 0.009 * S, 0.005 * S], 18, 7, { profile: 'ribbon', aspect: 1.5 });
    const flankMesh = makeMesh(`daruma_flank_stripe_${sideTag}`, flankGeo, matGold);
    bodyOffset.add(flankMesh);
    flankGeo.dispose();
  }

  const charmAnchorU = 0.36;
  const rAtCharm = evalBodyR(charmAnchorU);
  const charmCordPts = [
    [rAtCharm * 0.86, L.bodyH * 0.42, rAtCharm * 0.46],
    [rAtCharm * 1.03, L.bodyH * 0.34, rAtCharm * 0.24],
    [rAtCharm * 1.08, L.bodyH * 0.23, rAtCharm * 0.14]
  ];
  const charmCordGeo = makeTaperedTube(charmCordPts, 0.007 * S, 12, 6);
  const charmCord = markNamedPart(makeMesh('daruma_side_charm_cord', charmCordGeo, matCord));
  bodyOffset.add(charmCord);
  charmCordGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.008 * S], [0.029 * S, 0.024 * S],
    [0.024 * S, 0.040 * S], [0.010 * S, 0.048 * S], [0, 0.052 * S]
  ], 16);
  const bellMesh = markNamedPart(makeMesh('daruma_lucky_bell', bellGeo, matGlow));
  bellMesh.position.set(rAtCharm * 1.08, L.bodyH * 0.18, rAtCharm * 0.14);
  bellMesh.rotation.z = -0.18;
  bodyOffset.add(bellMesh);
  bellGeo.dispose();

  const bellBand = makeMesh('daruma_bell_collar', new THREE.TorusGeometry(0.028 * S, 0.005 * S, 6, 16), matGold);
  bellBand.position.set(rAtCharm * 1.08, L.bodyH * 0.205, rAtCharm * 0.14);
  bellBand.rotation.set(Math.PI * 0.5, 0, -0.18);
  bodyOffset.add(bellBand);

  const backKnotY = L.bodyH * 0.46;
  const rAtBack = evalBodyR(0.46);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const loopPts = [
      [0, backKnotY, -(rAtBack + 0.006 * S)],
      [sx * 0.052 * S, backKnotY + 0.036 * S, -(rAtBack + 0.010 * S)],
      [sx * 0.088 * S, backKnotY + 0.004 * S, -(rAtBack - 0.002 * S)],
      [sx * 0.048 * S, backKnotY - 0.028 * S, -(rAtBack + 0.008 * S)],
      [0, backKnotY, -(rAtBack + 0.006 * S)]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.009 * S, 18, 7, { closed: true });
    const loopMesh = makeMesh(`daruma_back_knot_loop_${sideTag}`, loopGeo, matGold);
    bodyOffset.add(loopMesh);
    loopGeo.dispose();

    const tailPts = [
      [sx * 0.012 * S, backKnotY - 0.008 * S, -(rAtBack + 0.007 * S)],
      [sx * 0.034 * S, backKnotY - 0.075 * S, -(evalBodyR(0.32) + 0.006 * S)],
      [sx * 0.054 * S, backKnotY - 0.138 * S, -(evalBodyR(0.20) + 0.005 * S)]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.007 * S, 0.005 * S], 12, 6);
    const tailMesh = makeMesh(`daruma_back_knot_tail_${sideTag}`, tailGeo, matCord);
    bodyOffset.add(tailMesh);
    tailGeo.dispose();
  }

  const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const backClasp = markNamedPart(makeMesh('daruma_back_knot_clasp', backClaspGeo, matGlow));
  backClasp.position.set(0, backKnotY, -(rAtBack + 0.008 * S));
  bodyOffset.add(backClasp);
  backClaspGeo.dispose();

  const backSealGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.062 * S, 0.008 * S], [0.054 * S, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const backSeal = markNamedPart(makeMesh('daruma_back_seal', backSealGeo, matGold));
  backSeal.position.set(0, L.bodyH * 0.24, -(evalBodyR(0.24) - 0.002 * S));
  backSeal.rotation.x = -Math.PI * 0.5 - 0.18;
  bodyOffset.add(backSeal);
  backSealGeo.dispose();

  const matBackSealDecal = makeCanvasDecal('mat_daruma_back_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.kanjiBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 92px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('吉', w * 0.5, h * 0.53, w * 0.65);
  }, {
    width: 192, height: 192, clipCircle: true, roughness: 0.26, metalness: 0.22
  });
  mountSurfaceDecal('daruma_back_seal_decal', backSeal, matBackSealDecal, [0.098 * S, 0.098 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: bodyOffset
  });

  const crownGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.094 * S, 0.010 * S],
    [0.068 * S, 0.018 * S], [0.032 * S, 0.022 * S], [0, 0.024 * S]
  ], 24);
  const crownCap = markNamedPart(makeMesh('daruma_crown_medallion', crownGeo, matGold));
  crownCap.position.set(0, L.bodyH - 0.014 * S, 0);
  bodyOffset.add(crownCap);
  crownGeo.dispose();

  const crownGem = makeMesh('daruma_crown_finial', new THREE.SphereGeometry(0.018 * S, 12, 8), matGlow, false);
  crownGem.scale.set(1.0, 0.62, 1.0);
  crownGem.position.set(0, L.bodyH + 0.010 * S, 0);
  bodyOffset.add(crownGem);

  addSocket('top_stack', bodyOffset, [0, L.bodyH + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_offering', animGroup, [0, hasCushion ? L.cushionH : 0.004 * S, hasCushion ? L.cushionD * 0.42 : L.rBody * 1.15], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_daruma_doll',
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