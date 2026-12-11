// Asset: beckoning_lucky_cat | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted vinyl-ceramic Maneki-neko with hinged beckoning paw, Koban coin & brocade cushion

export const meta = {
  id: 'beckoning_lucky_cat',
  name: 'Beckoning Lucky Cat',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'decorative_charm', 'customizable_colorway'],
  sceneTags: ['holiday', 'lucky_cat', 'maneki_neko', 'charm', 'fortune', 'prop', 'festive'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the lucky cat crown for miniature hats, blossoms, or status VFX',
    interior_socket: 'Front cushion or base offering spot for coins, fortune slips, or small pickups',
    slot_1: 'Beckoning left paw tip for floating sparkle VFX or lucky charm attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'porcelain_white',
      options: ['porcelain_white', 'imperial_gold', 'obsidian_fortune']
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
      max: 1.20,
      step: 0.05
    },
    hasCushionPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beckonAngle: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Classic Porcelain Maneki-Neko',
      values: { colorway: 'porcelain_white', accentColor: '', bodyPlumpness: 1.0, hasCushionPlinth: true, beckonAngle: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Countertop Charm',
      values: { colorway: 'porcelain_white', accentColor: '', bodyPlumpness: 0.85, hasCushionPlinth: false, beckonAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Fortune Cat',
      values: { colorway: 'imperial_gold', accentColor: '', bodyPlumpness: 1.20, hasCushionPlinth: true, beckonAngle: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Obsidian Lantern Guardian',
      values: { colorway: 'obsidian_fortune', accentColor: '#FF9E2C', bodyPlumpness: 1.05, hasCushionPlinth: true, beckonAngle: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Tabletop Figurine',
      values: { colorway: 'imperial_gold', accentColor: '#FF3B6B', bodyPlumpness: 1.10, hasCushionPlinth: false, beckonAngle: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'festive_red_paper_lantern',
    'wooden_omikuji_fortune_box',
    'lacquered_tea_tray_set',
    'daruma_wishing_doll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['porcelain_white', 'imperial_gold', 'obsidian_fortune'], 'porcelain_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
  const hasCushionPlinth = options.hasCushionPlinth !== undefined ? Boolean(options.hasCushionPlinth) : true;
  const beckonAngle = clamp(options.beckonAngle, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, hasCushionPlinth, beckonAngle, nightMode, scale: scaleVal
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
    porcelain_white: {
      body: '#FFF8EE',
      patchA: '#E87A3E',
      patchB: '#2E3138',
      fabric: '#C9323F',
      gold: '#E5B242',
      blush: '#FF9494',
      eye: '#262024',
      glow: '#FF9E2C'
    },
    imperial_gold: {
      body: '#F0C451',
      patchA: '#D97B29',
      patchB: '#8C322A',
      fabric: '#9E1F2E',
      gold: '#FFE07D',
      blush: '#FF8A80',
      eye: '#261C18',
      glow: '#FF6A2B'
    },
    obsidian_fortune: {
      body: '#2C303A',
      patchA: '#D49A3A',
      patchB: '#4A505E',
      fabric: '#B8293D',
      gold: '#E8B84B',
      blush: '#E06C78',
      eye: '#F2B83B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.porcelain_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const P = bodyPlumpness;
  const cushH = hasCushionPlinth ? 0.088 * S : 0.0;
  const cushW = 0.44 * S * Math.max(0.95, P);
  const cushD = 0.42 * S * Math.max(0.95, P);
  const baseY = hasCushionPlinth ? cushH - 0.012 * S : 0.0;
  const bodyH = 0.30 * S;
  const rBody = 0.145 * S * P;
  const neckY = baseY + bodyH - 0.012 * S;
  const rHead = 0.142 * S * (0.94 + 0.06 * P);
  const headCenterY = neckY + rHead * 0.84;
  const headTopY = headCenterY + rHead * 0.94;
  const rEye = 0.025 * S;
  const rBell = 0.029 * S;
  const rArm = 0.041 * S;
  const rTail = 0.024 * S;
  const shoulderX = rBody * 0.86;
  const shoulderY = baseY + bodyH * 0.72;
  const shoulderZ = 0.025 * S;
  const cobanW = 0.105 * S;
  const cobanH = 0.152 * S;

  const L = strictLayout({
    S, P, cushH, cushW, cushD, baseY, bodyH, rBody, neckY,
    rHead, headCenterY, headTopY, rEye, rBell, rArm, rTail,
    shoulderX, shoulderY, shoulderZ, cobanW, cobanH
  });

  const isGoldBody = colorway === 'imperial_gold';
  const matBody = makeMat('mat_cat_porcelain', 'primary_surface', {
    color: pal.body,
    roughness: isGoldBody ? 0.28 : 0.32,
    metalness: isGoldBody ? 0.42 : 0.04,
    hdrMetalness: isGoldBody ? 0.78 : 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matPatchA = makeMat('mat_calico_ginger', 'secondary_trim', {
    color: pal.patchA,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matPatchB = makeMat('mat_calico_ink', 'secondary_trim', {
    color: pal.patchB,
    roughness: 0.42,
    metalness: 0.03
  });
  const matFabric = makeMat('mat_brocade_cloth', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45,
    aoMode: 'warm'
  });
  const matGold = makeMat('mat_gold_koban', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_cat_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.44,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_fortune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.porcelain_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const goldBody = applied.colorway === 'imperial_gold';
    if (matByName.mat_cat_porcelain) {
      matByName.mat_cat_porcelain.color.set(p.body);
      setBasePbr(matByName.mat_cat_porcelain, {
        roughness: goldBody ? 0.28 : 0.32,
        metalness: goldBody ? 0.42 : 0.04,
        hdrMetalness: goldBody ? 0.78 : 0.08
      });
    }
    if (matByName.mat_calico_ginger) matByName.mat_calico_ginger.color.set(p.patchA);
    if (matByName.mat_calico_ink) matByName.mat_calico_ink.color.set(p.patchB);
    if (matByName.mat_brocade_cloth) matByName.mat_brocade_cloth.color.set(p.fabric);
    if (matByName.mat_gold_koban) matByName.mat_gold_koban.color.set(p.gold);
    if (matByName.mat_cat_blush) matByName.mat_cat_blush.color.set(p.blush);
    if (matByName.mat_fortune_glow) {
      matByName.mat_fortune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fortune_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_fortune_glow, gHex, 1.35);
    }
  });

  // 1. Optional Brocade Zabuton Cushion & Corner Tassels
  if (hasCushionPlinth) {
    const cushGeo = makeRoundedBox(L.cushW, L.cushH, L.cushD, 0.034 * S, {
      segments: 3,
      smoothness: Math.min(2.35, roleProfile.smoothness),
      taper: 0.96,
      taperAnchor: 'bottom'
    });
    const cushMesh = markNamedPart(makeMesh('zabuton_cushion', cushGeo, matFabric));
    cushMesh.position.set(0, L.cushH * 0.5, 0);
    animGroup.add(cushMesh);
    cushGeo.dispose();

    const pHalfW = L.cushW * 0.485;
    const pHalfD = L.cushD * 0.485;
    const pipingPts = [
      [-pHalfW, L.cushH * 0.52, -pHalfD],
      [0, L.cushH * 0.54, -pHalfD * 1.02],
      [pHalfW, L.cushH * 0.52, -pHalfD],
      [pHalfW * 1.02, L.cushH * 0.54, 0],
      [pHalfW, L.cushH * 0.52, pHalfD],
      [0, L.cushH * 0.54, pHalfD * 1.02],
      [-pHalfW, L.cushH * 0.52, pHalfD],
      [-pHalfW * 1.02, L.cushH * 0.54, 0]
    ];
    const pipingGeo = makeTaperedTube(pipingPts, 0.0085 * S, 24, 8, { closed: true, profile: 'round' });
    const pipingMesh = makeMesh('cushion_gold_piping', pipingGeo, matGold);
    animGroup.add(pipingMesh);
    pipingGeo.dispose();

    const tasselCapGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.004 * S], [0.013 * S, 0.014 * S], [0.009 * S, 0.022 * S], [0, 0.024 * S]
    ], 10);
    const tasselSkirtGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0.002 * S], [0.014 * S, 0.022 * S], [0.009 * S, 0.044 * S], [0, 0.046 * S]
    ], 10);

    let tIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        tIdx += 1;
        const cx = sx * (L.cushW * 0.5 - 0.014 * S);
        const cz = sz * (L.cushD * 0.5 - 0.014 * S);
        const outX = sx * 0.022 * S;
        const outZ = sz * 0.022 * S;
        const cap = makeMesh(`cushion_tassel_cap_${tIdx}`, tasselCapGeo, matGold);
        cap.position.set(cx + outX * 0.55, L.cushH * 0.44, cz + outZ * 0.55);
        animGroup.add(cap);

        const skirt = makeMesh(`cushion_tassel_skirt_${tIdx}`, tasselSkirtGeo, matGold);
        skirt.position.set(cx + outX * 0.85, 0.004 * S, cz + outZ * 0.85);
        animGroup.add(skirt);
      }
    }
    tasselCapGeo.dispose();
    tasselSkirtGeo.dispose();
  }

  // 2. Seated Ceramic Cat Body & Tucked Haunches
  const bodyProfile = [
    [0, 0],
    [L.rBody * 0.78, 0.004 * S],
    [L.rBody * 0.96, L.bodyH * 0.14],
    [L.rBody * 1.04, L.bodyH * 0.34],
    [L.rBody * 0.98, L.bodyH * 0.58],
    [L.rBody * 0.82, L.bodyH * 0.80],
    [L.rBody * 0.66, L.bodyH * 0.94],
    [L.rBody * 0.52, L.bodyH],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 24, [1.0, 1.0, 0.94]);
  const bodyMesh = markNamedPart(makeMesh('cat_body_torso', bodyGeo, matBody));
  bodyMesh.position.set(0, L.baseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = makeSmoothBlob(L.rBody * 0.44, {
    wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 0.78, scaleY: 0.86, scaleZ: 1.08, seed: 11
  });
  const footGeo = makeSmoothBlob(0.038 * S, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.05, scaleY: 0.68, scaleZ: 1.28, seed: 19
  });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`cat_haunch_${tag}`, haunchGeo, matBody);
    haunch.position.set(sx * L.rBody * 0.72, L.baseY + L.bodyH * 0.24, 0.008 * S);
    animGroup.add(haunch);

    const foot = makeMesh(`cat_hind_paw_${tag}`, footGeo, matBody);
    foot.position.set(sx * L.rBody * 0.56, L.baseY + 0.026 * S, L.rBody * 0.66);
    foot.rotation.y = sx * 0.24;
    animGroup.add(foot);
  }
  haunchGeo.dispose();
  footGeo.dispose();

  // Back calico spot for rich back_34 visual storytelling
  const backSpotGeo = makeCurvedPatch(0.115 * S * P, 0.125 * S, 0.012 * S, 3.6 / S, 2.2 / S, { segX: 8, segY: 8, oval: 0.92 });
  const backSpot = makeMesh('cat_back_calico_spot', backSpotGeo, matPatchA);
  backSpot.position.set(-0.032 * S * P, L.baseY + L.bodyH * 0.46, -L.rBody * 0.88);
  backSpot.rotation.y = Math.PI + 0.22;
  animGroup.add(backSpot);
  backSpotGeo.dispose();

  // 3. Curled Upright Tail (Back-Right Flank)
  const tailPts = [
    [0, L.baseY + 0.055 * S, -L.rBody * 0.76],
    [-0.068 * S * P, L.baseY + 0.068 * S, -L.rBody * 0.96],
    [-0.128 * S * P, L.baseY + 0.135 * S, -L.rBody * 0.78],
    [-0.132 * S * P, L.baseY + 0.225 * S, -L.rBody * 0.48],
    [-0.108 * S * P, L.baseY + 0.275 * S, -L.rBody * 0.34]
  ];
  const tailGeo = makeTaperedTube(tailPts, [L.rTail * 1.05, L.rTail * 0.98, L.rTail * 0.94, L.rTail * 0.88, L.rTail * 0.68], 16, 10, {
    profile: 'round', capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('cat_curled_tail', tailGeo, matBody));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailTipGeo = makeSmoothBlob(L.rTail * 0.74, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 23 });
  const tailTip = makeMesh('cat_tail_tip', tailTipGeo, matPatchB);
  tailTip.position.set(-0.106 * S * P, L.baseY + 0.278 * S, -L.rBody * 0.33);
  animGroup.add(tailTip);
  tailTipGeo.dispose();

  // 4. Festive Red Collar, Scalloped Bib, Back Bow & Hinged Golden Bell
  const collarPts = [];
  const collarSegs = 20;
  const rCollarX = L.rBody * 0.68;
  const rCollarZ = L.rBody * 0.64;
  for (let i = 0; i < collarSegs; i++) {
    const a = (i / collarSegs) * Math.PI * 2;
    collarPts.push([Math.sin(a) * rCollarX, L.neckY + 0.008 * S, Math.cos(a) * rCollarZ]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.017 * S, 24, 10, { closed: true, profile: 'round' });
  const collarMesh = markNamedPart(makeMesh('cat_red_collar', collarGeo, matFabric));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bibGeo = makeCurvedPatch(0.145 * S * P, 0.088 * S, 0.014 * S, 4.2 / S, 1.4 / S, { segX: 10, segY: 6, oval: 0.85 });
  const bibMesh = markNamedPart(makeMesh('cat_collar_bib', bibGeo, matFabric));
  bibMesh.position.set(0, L.neckY - 0.036 * S, L.rBody * 0.68);
  bibMesh.rotation.x = -0.26;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const bibTrimGeo = makeCurvedPatch(0.154 * S * P, 0.018 * S, 0.015 * S, 4.2 / S, 0.8 / S, { segX: 10, segY: 4, oval: 0.4 });
  const bibTrim = makeMesh('cat_bib_gold_trim', bibTrimGeo, matGold);
  bibTrim.position.set(0, L.neckY - 0.072 * S, L.rBody * 0.72);
  bibTrim.rotation.x = -0.26;
  animGroup.add(bibTrim);
  bibTrimGeo.dispose();

  // Back collar bow (enhances back_34 & top_down silhouette)
  const bowLoopGeo = makeBeveledExtrude([
    [0, -0.010 * S], [0.048 * S, -0.026 * S], [0.056 * S, 0], [0.048 * S, 0.026 * S], [0, 0.010 * S]
  ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const bowTailGeo = makeBeveledExtrude([
    [-0.012 * S, 0], [0.012 * S, 0], [0.018 * S, -0.055 * S], [0, -0.046 * S], [-0.018 * S, -0.055 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const loop = makeMesh(`collar_bow_loop_${tag}`, bowLoopGeo, matFabric);
    loop.position.set(sx * 0.008 * S, L.neckY + 0.006 * S, -rCollarZ - 0.014 * S);
    loop.rotation.y = sx > 0 ? 0.25 : Math.PI - 0.25;
    loop.rotation.z = sx * 0.14;
    animGroup.add(loop);

    const ribbon = makeMesh(`collar_bow_tail_${tag}`, bowTailGeo, matFabric);
    ribbon.position.set(sx * 0.024 * S, L.neckY - 0.006 * S, -rCollarZ - 0.018 * S);
    ribbon.rotation.z = sx * 0.26;
    ribbon.rotation.x = 0.18;
    animGroup.add(ribbon);
  }
  const bowKnot = makeMesh('collar_bow_knot', makeRoundedBox(0.024 * S, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.4), matGold);
  bowKnot.position.set(0, L.neckY + 0.006 * S, -rCollarZ - 0.016 * S);
  animGroup.add(bowKnot);
  bowLoopGeo.dispose();
  bowTailGeo.dispose();

  // Hinged Suzu Golden Bell with localized emissive core bead
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.neckY - 0.004 * S, rCollarZ + 0.018 * S], {
    role: 'collar_bell_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 8, swayHz: 1.7 }
  }));
  const bellRing = makeMesh('suzu_bell_ring', new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12), matGold);
  bellRing.position.set(0, -0.006 * S, 0);
  bellPivot.add(bellRing);

  const bellProfile = [
    [0, -L.rBell],
    [L.rBell * 0.58, -L.rBell * 0.88],
    [L.rBell * 0.96, -L.rBell * 0.42],
    [L.rBell * 1.06, 0],
    [L.rBell * 0.94, L.rBell * 0.52],
    [L.rBell * 0.52, L.rBell * 0.90],
    [0, L.rBell]
  ];
  const bellGeo = makeLatheProfile(bellProfile, 16);
  const bellMesh = markNamedPart(makeMesh('suzu_bell_body', bellGeo, matGold));
  bellMesh.position.set(0, -L.rBell - 0.008 * S, 0.006 * S);
  bellPivot.add(bellMesh);
  bellGeo.dispose();

  const bellRidge = makeMesh('suzu_bell_ridge', new THREE.TorusGeometry(L.rBell * 1.04, 0.0042 * S, 6, 16), matGold);
  bellRidge.rotation.x = Math.PI / 2;
  bellRidge.position.set(0, -L.rBell - 0.008 * S, 0.006 * S);
  bellPivot.add(bellRidge);

  const bellGem = makeMesh('suzu_bell_glow_core', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
  bellGem.position.set(0, -L.rBell * 1.56 - 0.008 * S, L.rBell * 0.62 + 0.006 * S);
  bellPivot.add(bellGem);

  // 5. Gilded Koban Coin & Coin-Holding Right Paw
  const kobanPts = [];
  const kSegs = 20;
  for (let i = 0; i < kSegs; i++) {
    const a = (i / kSegs) * Math.PI * 2;
    kobanPts.push([Math.cos(a) * L.cobanW * 0.5, Math.sin(a) * L.cobanH * 0.5]);
  }
  const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kobanPts, 0.018 * S, 0.0045 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true
  }));
  const kobanMesh = markNamedPart(makeMesh('koban_gold_coin', kobanGeo, matGold));
  kobanMesh.position.set(0.008 * S, L.baseY + L.bodyH * 0.37, L.rBody * 0.95);
  kobanMesh.rotation.set(-0.16, 0.04, -0.06);
  animGroup.add(kobanMesh);
  kobanGeo.dispose();

  const matKobanDecal = makeCanvasDecal('mat_koban_calligraphy', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.44, h * 0.45, 0, 0, Math.PI * 2);
    ctx2d.clip();

    ctx2d.fillStyle = '#E6B23C';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(130, 74, 12, 0.35)';
    ctx2d.lineWidth = 2;
    for (let y = 14; y < h - 14; y += 10) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, y);
      ctx2d.lineTo(w - 14, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#9C5E14';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.41, h * 0.42, 0, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B8232E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.19, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#4A2606';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('千', w * 0.5, h * 0.39, w * 0.56);
    ctx2d.fillText('万', w * 0.5, h * 0.59, w * 0.56);
    ctx2d.fillText('両', w * 0.5, h * 0.79, w * 0.56);
    ctx2d.restore();
  }, {
    width: 256,
    height: 384,
    roughness: 0.28,
    metalness: 0.45,
    alphaTest: 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  mountSurfaceDecal('koban_front_decal', kobanMesh, matKobanDecal, [L.cobanW * 0.88, L.cobanH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Lowered right arm hugging the Koban coin
  const rightArmPts = [
    [-L.shoulderX * 0.94, L.shoulderY - 0.02 * S, L.shoulderZ - 0.01 * S],
    [-L.shoulderX * 0.92, L.baseY + L.bodyH * 0.46, L.rBody * 0.58],
    [-L.cobanW * 0.52, L.baseY + L.bodyH * 0.36, L.rBody * 0.96]
  ];
  const rightArmGeo = makeTaperedTube(rightArmPts, [L.rArm * 0.96, L.rArm * 0.86, L.rArm * 0.82], 12, 10, {
    profile: 'round', capEnds: true
  });
  const rightArmMesh = markNamedPart(makeMesh('cat_arm_r_holding', rightArmGeo, matBody));
  animGroup.add(rightArmMesh);
  rightArmGeo.dispose();

  const rightPawGeo = makeSmoothBlob(L.rArm * 0.96, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.95, seed: 31 });
  const rightPaw = makeMesh('cat_paw_r_mitten', rightPawGeo, matBody);
  rightPaw.position.set(-L.cobanW * 0.48, L.baseY + L.bodyH * 0.35, L.rBody * 0.99);
  animGroup.add(rightPaw);
  rightPawGeo.dispose();

  // 6. Sculpted Vinyl Feline Head, Ears, Calico Asymmetry & Face
  const headProfile = [
    [0, -L.rHead * 0.82],
    [L.rHead * 0.56, -L.rHead * 0.78],
    [L.rHead * 0.94, -L.rHead * 0.46],
    [L.rHead * 1.04, -L.rHead * 0.06],
    [L.rHead * 0.96, L.rHead * 0.38],
    [L.rHead * 0.72, L.rHead * 0.74],
    [L.rHead * 0.34, L.rHead * 0.92],
    [0, L.rHead * 0.95]
  ];
  const headGeo = makeLatheProfile(headProfile, 24, [1.14, 0.96, 0.98]);
  const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, 0.010 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Pointed Cat Ears with Pink Inner Shells
  const earOuterGeo = makeBeveledExtrude([
    [-0.048 * S, 0], [0.048 * S, 0], [0.008 * S, 0.092 * S], [-0.008 * S, 0.092 * S]
  ], 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: true });
  const earInnerGeo = makeBeveledExtrude([
    [-0.028 * S, 0.006 * S], [0.028 * S, 0.006 * S], [0.004 * S, 0.062 * S], [-0.004 * S, 0.062 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, smoothBevel: true });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earMat = sx > 0 ? matPatchA : matPatchB;
    const ear = markNamedPart(makeMesh(`cat_ear_${tag}`, earOuterGeo, earMat));
    ear.position.set(sx * L.rHead * 0.76, L.headCenterY + L.rHead * 0.58, 0.004 * S);
    ear.rotation.set(0.08, sx * -0.18, sx * -0.34);
    animGroup.add(ear);

    const earInner = makeMesh(`cat_ear_inner_${tag}`, earInnerGeo, matBlush);
    earInner.position.set(sx * L.rHead * 0.74, L.headCenterY + L.rHead * 0.59, 0.020 * S);
    earInner.rotation.set(0.08, sx * -0.18, sx * -0.34);
    animGroup.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Macro Asymmetric Calico Patches & Forehead Fortune Mark
  const browPatchGeo = makeCurvedPatch(0.105 * S, 0.072 * S, 0.012 * S, 4.6 / S, 3.8 / S, { segX: 8, segY: 6, oval: 0.88 });
  const browPatchL = makeMesh('cat_calico_brow_l', browPatchGeo, matPatchA);
  browPatchL.position.set(L.rHead * 0.56, L.headCenterY + L.rHead * 0.44, L.rHead * 0.68);
  browPatchL.rotation.set(-0.42, 0.54, -0.22);
  animGroup.add(browPatchL);

  const cheekPatchR = makeMesh('cat_calico_cheek_r', browPatchGeo, matPatchB);
  cheekPatchR.position.set(-L.rHead * 0.74, L.headCenterY + L.rHead * 0.14, L.rHead * 0.54);
  cheekPatchR.rotation.set(-0.12, -0.78, 0.18);
  animGroup.add(cheekPatchR);
  browPatchGeo.dispose();

  // Miniature asymmetric crimson flower charm behind right ear
  const charmPetalGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55, seed: 41 });
  const charmCenterX = -L.rHead * 0.96;
  const charmCenterY = L.headCenterY + L.rHead * 0.52;
  const charmCenterZ = 0.044 * S;
  for (let pi = 0; pi < 5; pi++) {
    const pa = (pi / 5) * Math.PI * 2;
    const petal = makeMesh(`ear_blossom_petal_${pi + 1}`, charmPetalGeo, matFabric);
    petal.position.set(
      charmCenterX + Math.cos(pa) * 0.014 * S,
      charmCenterY + Math.sin(pa) * 0.014 * S,
      charmCenterZ
    );
    petal.rotation.y = -0.35;
    animGroup.add(petal);
  }
  const charmCenter = makeMesh('ear_blossom_core', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
  charmCenter.position.set(charmCenterX + 0.002 * S, charmCenterY, charmCenterZ + 0.006 * S);
  animGroup.add(charmCenter);
  charmPetalGeo.dispose();

  // Glossy Vinyl Eyes, Blush, Button Nose, Cat Omega Smile & Whiskers
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeRes = buildStylizedEye(`cat_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.eye,
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sx * L.rHead * 0.44, L.headCenterY + L.rHead * 0.06, L.rHead * 0.89);
    eyeRes.group.rotation.y = sx * 0.24;
    animGroup.add(eyeRes.group);

    const blush = makeMesh(`cat_cheek_blush_${tag}`, new THREE.SphereGeometry(0.022 * S, 10, 8), matBlush);
    blush.scale.set(1.25, 0.72, 0.38);
    blush.position.set(sx * L.rHead * 0.68, L.headCenterY - L.rHead * 0.14, L.rHead * 0.82);
    blush.rotation.y = sx * 0.48;
    animGroup.add(blush);

    for (let wi = 0; wi < 2; wi++) {
      const wy = L.headCenterY - L.rHead * (0.10 + wi * 0.12);
      const wPts = [
        [sx * L.rHead * 0.76, wy, L.rHead * 0.72],
        [sx * L.rHead * 1.18, wy + (wi === 0 ? 0.008 * S : -0.010 * S), L.rHead * 0.64]
      ];
      const wGeo = makeTaperedTube(wPts, [0.0038 * S, 0.0018 * S], 6, 6, { profile: 'round', capEnds: true });
      const whisker = makeMesh(`cat_whisker_${tag}_${wi + 1}`, wGeo, matPatchB);
      animGroup.add(whisker);
      wGeo.dispose();
    }
  }

  const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.75, seed: 53 });
  const noseMesh = makeMesh('cat_button_nose', noseGeo, matBlush);
  noseMesh.position.set(0, L.headCenterY - L.rHead * 0.06, L.rHead * 0.99);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const smilePts = [
      [0, L.headCenterY - L.rHead * 0.12, L.rHead * 0.985],
      [sx * 0.018 * S, L.headCenterY - L.rHead * 0.22, L.rHead * 0.975],
      [sx * 0.036 * S, L.headCenterY - L.rHead * 0.16, L.rHead * 0.945]
    ];
    const smileGeo = makeTaperedTube(smilePts, 0.0042 * S, 8, 6, { profile: 'round', capEnds: true });
    const smile = makeMesh(`cat_mouth_omega_${tag}`, smileGeo, matPatchB);
    animGroup.add(smile);
    smileGeo.dispose();
  }

  // 7. Hinged Beckoning Left Arm (`lever_pivot` -> `lever_offset`, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.shoulderX, L.shoulderY, L.shoulderZ], {
    role: 'beckon_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 24] },
    defaultOpenRatio: beckonAngle,
    idleMotion: { swayAmpDeg: 24, swayHz: 0.85 }
  }));

  const previewSwingRad = -(beckonAngle - 0.30) * 0.78;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [previewSwingRad, 0, 0] });

  const shoulderCap = makeMesh('beckon_shoulder_joint', new THREE.SphereGeometry(L.rArm * 0.94, 12, 10), matBody);
  leverOffset.add(shoulderCap);

  const armPts = [
    [0, 0, 0],
    [0.048 * S, 0.046 * S, 0.022 * S],
    [0.062 * S, 0.125 * S, 0.036 * S],
    [0.048 * S, 0.188 * S, 0.048 * S]
  ];
  const leftArmGeo = makeTaperedTube(armPts, [L.rArm * 0.96, L.rArm * 0.90, L.rArm * 0.86, L.rArm * 0.88], 14, 10, {
    profile: 'round', capEnds: true
  });
  const leftArmMesh = markNamedPart(makeMesh('beckon_arm_limb', leftArmGeo, matBody));
  leverOffset.add(leftArmMesh);
  leftArmGeo.dispose();

  const wristBangle = makeMesh('beckon_wrist_bangle', new THREE.TorusGeometry(L.rArm * 0.90, 0.006 * S, 8, 16), matGold);
  wristBangle.position.set(0.056 * S, 0.148 * S, 0.041 * S);
  wristBangle.rotation.set(Math.PI / 2 - 0.15, 0, 0.22);
  leverOffset.add(wristBangle);

  const beckonPawGeo = makeSmoothBlob(L.rArm * 1.06, {
    wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.08, scaleY: 1.02, scaleZ: 0.78, seed: 67
  });
  const beckonPaw = markNamedPart(makeMesh('beckon_paw_mitten', beckonPawGeo, matBody));
  beckonPaw.position.set(0.046 * S, 0.198 * S, 0.052 * S);
  leverOffset.add(beckonPaw);
  beckonPawGeo.dispose();

  // Pink Paw Pad & 3 Sculpted Toe Beans facing +Z
  const padMain = makeMesh('beckon_paw_pad_main', new THREE.SphereGeometry(0.017 * S, 10, 8), matBlush);
  padMain.scale.set(1.15, 0.95, 0.45);
  padMain.position.set(0.046 * S, 0.190 * S, 0.080 * S);
  leverOffset.add(padMain);

  const toeGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [ti, tx, ty] of [[1, -0.017, 0.019], [2, 0.0, 0.024], [3, 0.017, 0.019]]) {
    const toe = makeMesh(`beckon_paw_toe_${ti}`, toeGeo, matBlush);
    toe.scale.set(1.0, 1.15, 0.55);
    toe.position.set(0.046 * S + tx * S, 0.192 * S + ty * S, 0.081 * S);
    leverOffset.add(toe);
  }
  toeGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.headTopY + 0.004 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseY + 0.010 * S, (hasCushionPlinth ? L.cushD * 0.42 : L.rBody * 1.15)], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0.046 * S, 0.242 * S, 0.062 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lucky_cat_body',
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