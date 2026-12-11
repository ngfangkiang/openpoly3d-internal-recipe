// Asset: giant_shirt_button | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 4-hole oversized shirt button with beveled dish, braided thread, quilted patch & sewing needle.
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: bottom-only

export const meta = {
  id: 'giant_shirt_button',
  name: 'Giant Shirt Button',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_platform', 'whimsical_obstacle', 'customizable_colorway'],
  sceneTags: ['button', 'shirt_button', 'sewing', 'giant', 'whimsical', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top dish of the giant button for stacking collectibles or small props',
    front_entry: 'Front rim approach anchor facing +Z for alignment or pickup placement',
    slot_1: 'Side accent anchor near the rim and stitch detail for small decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_ivory',
      options: ['pearl_ivory', 'berry_crimson', 'denim_cobalt', 'tortoiseshell_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buttonRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    stitchPattern: {
      type: 'select',
      group: 'structure',
      default: 'cross_stitch',
      options: ['cross_stitch', 'parallel_bars', 'unthreaded']
    },
    hasFabricPatchAndNeedle: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pearl Tailor Button',
      values: { colorway: 'pearl_ivory', accentColor: '', buttonRadius: 0.78, stitchPattern: 'cross_stitch', hasFabricPatchAndNeedle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Loose Denim Button',
      values: { colorway: 'denim_cobalt', accentColor: '', buttonRadius: 0.55, stitchPattern: 'unthreaded', hasFabricPatchAndNeedle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Berry Showpiece',
      values: { colorway: 'berry_crimson', accentColor: '', buttonRadius: 1.05, stitchPattern: 'cross_stitch', hasFabricPatchAndNeedle: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Luminous Indigo Stitch',
      values: { colorway: 'denim_cobalt', accentColor: '#00E5FF', buttonRadius: 0.82, stitchPattern: 'parallel_bars', hasFabricPatchAndNeedle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Parallel Button',
      values: { colorway: 'tortoiseshell_amber', accentColor: '#FF9E2C', buttonRadius: 0.90, stitchPattern: 'parallel_bars', hasFabricPatchAndNeedle: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'giant_thread_spool',
    'oversized_safety_pin',
    'giant_sewing_thimble',
    'tailor_pincushion_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_ivory', 'berry_crimson', 'denim_cobalt', 'tortoiseshell_amber'], 'pearl_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buttonRadius = clamp(options.buttonRadius, 0.55, 1.05, 0.78);
  const stitchPattern = pick(options.stitchPattern, ['cross_stitch', 'parallel_bars', 'unthreaded'], 'cross_stitch');
  const hasFabricPatchAndNeedle = options.hasFabricPatchAndNeedle !== undefined ? Boolean(options.hasFabricPatchAndNeedle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, buttonRadius, stitchPattern, hasFabricPatchAndNeedle, nightMode, scale: scaleVal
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
    pearl_ivory:         { body: '#F4EDE0', rim: '#DFD2BC', thread: '#C93B4B', patch: '#3B5E8C', brass: '#D4A24C', steel: '#C2CDD8', glow: '#FF9E2C' },
    berry_crimson:       { body: '#C93B4B', rim: '#9C2636', thread: '#FFF6E5', patch: '#4A4E5E', brass: '#E2B454', steel: '#C6D1DC', glow: '#FF3B6B' },
    denim_cobalt:        { body: '#2F6FD6', rim: '#204E9E', thread: '#F2B83B', patch: '#D6B98C', brass: '#D4A24C', steel: '#B8C4D0', glow: '#00E5FF' },
    tortoiseshell_amber: { body: '#9C5A28', rim: '#6E3B18', thread: '#3B8C5A', patch: '#5A4A3C', brass: '#E0AF4E', steel: '#BAC5D0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBtn = buttonRadius * S;
  const rInnerRim = rBtn * 0.76;
  const rInlay = rBtn * 0.875;
  const rimH = 0.24 * S;
  const discThick = 0.145 * S;
  const holeOff = rBtn * 0.24;
  const rHole = rBtn * 0.112;
  const rThread = 0.036 * S;
  const patchH = hasFabricPatchAndNeedle ? 0.048 * S : 0;
  const patchHalf = rBtn * 1.26;
  const btnBaseY = hasFabricPatchAndNeedle ? patchH - 0.008 * S : 0;
  const discCenterY = btnBaseY + rimH * 0.5;
  const discTopY = discCenterY + discThick * 0.5;
  const discBotY = discCenterY - discThick * 0.5;
  const rNeedle = 0.022 * S;
  const needleLen = rBtn * 1.42;
  const rPinHead = 0.046 * S;

  const L = strictLayout({
    S, rBtn, rInnerRim, rInlay, rimH, discThick, holeOff, rHole, rThread,
    patchH, patchHalf, btnBaseY, discCenterY, discTopY, discBotY,
    rNeedle, needleLen, rPinHead, hasFabricPatchAndNeedle
  });

  const matBody = makeMat('mat_button_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.06,
    clearcoat: 0.42, clearcoatRoughness: 0.22,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_button_rim_inlay', 'secondary_trim', {
    color: pal.rim, roughness: 0.44, metalness: 0.08, aoMode: 'warm'
  });
  const matThread = makeMat('mat_button_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matPatch = makeMat('mat_fabric_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matBrass = makeMat('mat_button_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_button_glow_bead', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_button_body) matByName.mat_button_body.color.set(p.body);
    if (matByName.mat_button_rim_inlay) matByName.mat_button_rim_inlay.color.set(p.rim);
    if (matByName.mat_button_thread) matByName.mat_button_thread.color.set(p.thread);
    if (matByName.mat_fabric_patch) matByName.mat_fabric_patch.color.set(p.patch);
    if (matByName.mat_button_brass) matByName.mat_button_brass.color.set(p.brass);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_button_glow_bead) {
      matByName.mat_button_glow_bead.color.set(gHex);
      setDayEmissive(matByName.mat_button_glow_bead, gHex, 0.16);
      setNightEmissive(matByName.mat_button_glow_bead, gHex, 1.35);
    }
  });

  // 1. Primary Mass: True 4-Hole Perforated Inner Disc + Sculpted Raised Outer Rim
  const rimSeg = lodSeg(36, 20);
  const holeSeg = lodSeg(16, 10);
  const makeCirclePts = (cx, cz, rad, segs, cw = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
      pts.push([cx + Math.cos(a) * rad, cz + Math.sin(a) * rad]);
    }
    return pts;
  };

  const holeCenters = [
    [-L.holeOff, -L.holeOff],
    [L.holeOff, -L.holeOff],
    [L.holeOff, L.holeOff],
    [-L.holeOff, L.holeOff]
  ];
  const innerDiscPts = makeCirclePts(0, 0, L.rInnerRim + 0.022 * S, rimSeg, false);
  const holePolys = holeCenters.map(([hx, hz]) => makeCirclePts(hx, hz, L.rHole, holeSeg, true));

  const innerDiscGeo = makeBeveledExtrude(innerDiscPts, L.discThick, 0.014 * S, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.12,
    holes: holePolys
  });
  const innerDiscMesh = markNamedPart(makeMesh('button_inner_disc', innerDiscGeo, matBody));
  innerDiscMesh.position.set(0, L.discCenterY, 0);
  animGroup.add(innerDiscMesh);
  innerDiscGeo.dispose();

  const bBevel = 0.036 * S;
  const dishDrop = (L.rimH - L.discThick) * 0.5;
  const rimProfile = [
    [L.rInnerRim, dishDrop * 0.55],
    [L.rInnerRim + 0.028 * S, 0.008 * S],
    [L.rBtn - bBevel, 0],
    [L.rBtn - bBevel * 0.25, bBevel * 0.35],
    [L.rBtn, bBevel * 1.15],
    [L.rBtn, L.rimH - bBevel * 1.15],
    [L.rBtn - bBevel * 0.25, L.rimH - bBevel * 0.35],
    [L.rBtn - bBevel, L.rimH],
    [L.rInnerRim + 0.042 * S, L.rimH],
    [L.rInnerRim + 0.014 * S, L.rimH - dishDrop * 0.42],
    [L.rInnerRim, L.rimH - dishDrop * 0.92],
    [L.rInnerRim, dishDrop * 0.55]
  ];
  const outerRimGeo = makeLatheProfile(rimProfile, rimSeg, null, 45);
  const outerRimMesh = markNamedPart(makeMesh('button_outer_rim', outerRimGeo, matBody));
  outerRimMesh.position.set(0, L.btnBaseY, 0);
  animGroup.add(outerRimMesh);
  outerRimGeo.dispose();

  // 2. Secondary Rim Inlays, Hole Grommets & Rim Accents (All Presets >= 20 Meshes)
  const inlayGeo = new THREE.TorusGeometry(L.rInlay, 0.014 * S, 8, rimSeg);
  const inlayTop = markNamedPart(makeMesh('button_rim_inlay_top', inlayGeo, matRim));
  inlayTop.rotation.x = Math.PI / 2;
  inlayTop.position.set(0, L.btnBaseY + L.rimH - 0.004 * S, 0);
  animGroup.add(inlayTop);

  const inlayBot = makeMesh('button_rim_inlay_bot', inlayGeo, matRim);
  inlayBot.rotation.x = Math.PI / 2;
  inlayBot.position.set(0, L.btnBaseY + 0.006 * S, 0);
  animGroup.add(inlayBot);
  inlayGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rHole + 0.006 * S, 0.012 * S, 8, holeSeg);
  for (let i = 0; i < holeCenters.length; i++) {
    const [hx, hz] = holeCenters[i];
    const gTop = makeMesh(`button_hole_grommet_top_${i + 1}`, grommetGeo, matBrass);
    gTop.rotation.x = Math.PI / 2;
    gTop.position.set(hx, L.discTopY + 0.005 * S, hz);
    animGroup.add(gTop);

    const gBot = makeMesh(`button_hole_grommet_bot_${i + 1}`, grommetGeo, matBrass);
    gBot.rotation.x = Math.PI / 2;
    gBot.position.set(hx, L.discBotY - 0.005 * S, hz);
    animGroup.add(gBot);
  }
  grommetGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const pipAngles = [0.25, 0.75, 1.25, 1.75, 2.25, 2.75].map((k) => k * Math.PI / 1.5);
  for (let i = 0; i < pipAngles.length; i++) {
    const a = pipAngles[i];
    const stud = makeMesh(`button_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rInlay, L.btnBaseY + L.rimH + 0.004 * S, Math.sin(a) * L.rInlay);
    stud.rotation.y = -a + Math.PI / 2;
    animGroup.add(stud);
  }
  studGeo.dispose();

  const rimBeadGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  for (const [bIdx, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5]]) {
    const bead = makeMesh(`button_glow_pip_${bIdx}`, rimBeadGeo, matGlow, false);
    bead.position.set(Math.cos(ang) * L.rInlay, L.btnBaseY + L.rimH + 0.006 * S, Math.sin(ang) * L.rInlay);
    animGroup.add(bead);
  }
  rimBeadGeo.dispose();

  // 3. Structural Knob A: Braided Sewing Thread (cross_stitch | parallel_bars | unthreaded)
  if (stitchPattern !== 'unthreaded') {
    const threadGroup = markNamedPart(makeGroup('button_thread_group'));
    animGroup.add(threadGroup);

    const yLow = L.btnBaseY + 0.024 * S;
    const yHighBase = L.discTopY + 0.056 * S;
    const tubeSeg = lodSeg(18, 12);
    const tubeRadSeg = lodSeg(10, 6);

    const buildStitchStrand = (name, pA, pB, liftExtra) => {
      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[1] + pB[1]) * 0.5;
      const yPeak = yHighBase + liftExtra;
      const topPts = [
        [pA[0], yLow, pA[1]],
        [pA[0], L.discTopY + 0.018 * S, pA[1]],
        [midX + (pA[0] - midX) * 0.45, yPeak - 0.008 * S, midZ + (pA[1] - midZ) * 0.45],
        [midX, yPeak, midZ],
        [midX + (pB[0] - midX) * 0.45, yPeak - 0.008 * S, midZ + (pB[1] - midZ) * 0.45],
        [pB[0], L.discTopY + 0.018 * S, pB[1]],
        [pB[0], yLow, pB[1]]
      ];
      const topGeo = makeTaperedTube(topPts, L.rThread, tubeSeg, tubeRadSeg, { profile: 'round', capEnds: true });
      threadGroup.add(makeMesh(name, topGeo, matThread));
      topGeo.dispose();

      const botPts = [
        [pA[0], L.discBotY + 0.01 * S, pA[1]],
        [pA[0], yLow, pA[1]],
        [midX, yLow - 0.004 * S, midZ],
        [pB[0], yLow, pB[1]],
        [pB[0], L.discBotY + 0.01 * S, pB[1]]
      ];
      const botGeo = makeTaperedTube(botPts, L.rThread * 0.85, 10, 8, { profile: 'round', capEnds: true });
      threadGroup.add(makeMesh(`${name}_under`, botGeo, matThread));
      botGeo.dispose();
    };

    if (stitchPattern === 'cross_stitch') {
      buildStitchStrand('thread_strand_diag_1', holeCenters[0], holeCenters[2], 0);
      buildStitchStrand('thread_strand_diag_2', holeCenters[1], holeCenters[3], L.rThread * 1.9);
    } else {
      buildStitchStrand('thread_strand_bar_l', holeCenters[0], holeCenters[3], 0.004 * S);
      buildStitchStrand('thread_strand_bar_r', holeCenters[1], holeCenters[2], 0.004 * S);
    }

    // Asymmetric curled loose thread tail & tie knot
    const tailFloorY = (hasFabricPatchAndNeedle ? L.patchH : 0) + L.rThread * 0.82;
    const tailPts = [
      [L.holeOff, L.discTopY + 0.01 * S, L.holeOff],
      [L.holeOff + 0.14 * S, L.btnBaseY + L.rimH + 0.042 * S, L.holeOff + 0.16 * S],
      [L.rBtn * 0.78, L.btnBaseY + L.rimH + 0.036 * S, L.rBtn * 0.52],
      [L.rBtn * 1.02, L.btnBaseY + L.rimH * 0.55, L.rBtn * 0.44],
      [L.rBtn * 1.10, tailFloorY + 0.02 * S, L.rBtn * 0.22],
      [L.rBtn * 1.18, tailFloorY, L.rBtn * 0.02],
      [L.rBtn * 1.12, tailFloorY, -L.rBtn * 0.14]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rThread * 0.9, L.rThread * 0.9, L.rThread * 0.86, L.rThread * 0.82, L.rThread * 0.76, L.rThread * 0.68, L.rThread * 0.42], 18, 8, { profile: 'round', capEnds: true });
    threadGroup.add(markNamedPart(makeMesh('thread_loose_tail', tailGeo, matThread)));
    tailGeo.dispose();

    const knotGeo = new THREE.TorusGeometry(L.rThread * 1.25, L.rThread * 0.58, 8, 12);
    const knotMesh = makeMesh('thread_tail_knot', knotGeo, matThread);
    knotMesh.position.set(L.rBtn * 1.14, tailFloorY + L.rThread * 0.35, -L.rBtn * 0.06);
    knotMesh.rotation.set(0.45, 0.3, 0.2);
    threadGroup.add(knotMesh);
    knotGeo.dispose();
  }

  // 4. Structural Knob B: Quilted Fabric Patch, Running Stitches, Woven Label, Sewing Needle & Tailor Pins
  if (L.hasFabricPatchAndNeedle) {
    const patchGroup = markNamedPart(makeGroup('fabric_patch_group'));
    patchGroup.rotation.y = 0.11;
    animGroup.add(patchGroup);

    const pH = L.patchHalf;
    const patchPts = [[-pH, -pH], [pH, -pH], [pH, pH], [-pH, pH]];
    const patchGeo = makeBeveledExtrude(patchPts, L.patchH, 0.008 * S, {
      axis: 'y',
      cornerRadius: 0.14 * S,
      cornerSegments: 4,
      bevelSegments: 2,
      smoothBevel: true
    });
    const patchMesh = markNamedPart(makeMesh('fabric_patch_base', patchGeo, matPatch));
    patchMesh.position.set(0, L.patchH * 0.5, 0);
    patchGroup.add(patchMesh);
    patchGeo.dispose();

    // Perimeter running stitches (16 chunky thread dashes)
    const dashGeo = makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.007 * S, 1, 2.4);
    const inset = pH - 0.075 * S;
    const slots = [-0.66, -0.22, 0.22, 0.66];
    let stIdx = 1;
    for (const frac of slots) {
      const span = frac * (pH - 0.16 * S);
      for (const side of [-1, 1]) {
        const stZ = makeMesh(`patch_stitch_${stIdx++}`, dashGeo, matThread);
        stZ.position.set(span, L.patchH + 0.003 * S, side * inset);
        stZ.rotation.y = (rand() - 0.5) * 0.06;
        patchGroup.add(stZ);

        const stX = makeMesh(`patch_stitch_${stIdx++}`, dashGeo, matThread);
        stX.position.set(side * inset, L.patchH + 0.003 * S, span);
        stX.rotation.y = Math.PI / 2 + (rand() - 0.5) * 0.06;
        patchGroup.add(stX);
      }
    }
    dashGeo.dispose();

    // Woven Tailor Brand Tag tucked on back-left edge (polishes back_34 & top_down)
    const tagW = 0.26 * S;
    const tagH = 0.022 * S;
    const tagD = 0.16 * S;
    const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.006 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('fabric_brand_tag', tagGeo, matRim));
    tagMesh.position.set(-pH * 0.54, L.patchH + tagH * 0.42, -pH + 0.03 * S);
    tagMesh.rotation.y = -0.14;
    patchGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_tailor_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NO. 42', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.0 });
    mountSurfaceDecal('tailor_tag_print', tagMesh, matTagDecal, [tagW * 0.86, tagD * 0.78], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: patchGroup
    });

    // Oversized Polished Steel Sewing Needle resting clear of button rim
    const needleGroup = markNamedPart(makeGroup('giant_sewing_needle'));
    const needleDist = L.rBtn + 0.155 * S;
    needleGroup.position.set(-needleDist * 0.62, L.patchH + L.rNeedle * 0.78, needleDist * 0.78);
    needleGroup.rotation.y = -0.66;
    patchGroup.add(needleGroup);

    const shaftLen = L.needleLen * 0.82;
    const shaftPts = [
      [0, -shaftLen * 0.5],
      [L.rNeedle * 0.92, -shaftLen * 0.48],
      [L.rNeedle, 0],
      [L.rNeedle * 0.85, shaftLen * 0.25],
      [L.rNeedle * 0.36, shaftLen * 0.42],
      [0, shaftLen * 0.5]
    ];
    const shaftGeo = makeLatheProfile(shaftPts, lodSeg(16, 10));
    const shaftMesh = makeMesh('needle_shaft', shaftGeo, matSteel);
    shaftMesh.rotation.z = -Math.PI / 2;
    shaftMesh.position.set(0.08 * S, 0, 0);
    needleGroup.add(shaftMesh);
    shaftGeo.dispose();

    const eyeOuter = [
      [-0.14 * S, 0], [-0.08 * S, 0.038 * S], [0.08 * S, 0.036 * S],
      [0.14 * S, 0], [0.08 * S, -0.036 * S], [-0.08 * S, -0.038 * S]
    ];
    const eyeHole = [
      [-0.07 * S, 0], [-0.04 * S, 0.015 * S], [0.04 * S, 0.015 * S],
      [0.07 * S, 0], [0.04 * S, -0.015 * S], [-0.04 * S, -0.015 * S]
    ].reverse();
    const eyeGeo = makeBeveledExtrude(eyeOuter, L.rNeedle * 1.45, 0.005 * S, {
      axis: 'y',
      cornerRadius: 0.012 * S,
      bevelSegments: 1,
      holes: [eyeHole]
    });
    const eyeMesh = makeMesh('needle_eye_head', eyeGeo, matSteel);
    eyeMesh.position.set(-shaftLen * 0.5 + 0.02 * S, 0, 0);
    needleGroup.add(eyeMesh);
    eyeGeo.dispose();

    const needleThreadPts = [
      [-shaftLen * 0.5 + 0.02 * S, 0, 0],
      [-shaftLen * 0.5 - 0.14 * S, 0.022 * S, -0.06 * S],
      [-shaftLen * 0.5 - 0.26 * S, 0.004 * S, -0.18 * S],
      [-shaftLen * 0.5 - 0.18 * S, -0.004 * S, -0.32 * S]
    ];
    const nThreadGeo = makeTaperedTube(needleThreadPts, [L.rThread * 0.52, L.rThread * 0.52, L.rThread * 0.48, L.rThread * 0.34], 12, 8, { profile: 'round', capEnds: true });
    needleGroup.add(makeMesh('needle_eye_thread', nThreadGeo, matThread));
    nThreadGeo.dispose();

    // Two Pearl-Head Tailor Pins at opposite corners of the patch (localized night glow)
    const pinHeadGeo = new THREE.SphereGeometry(L.rPinHead, 12, 10);
    const pinSpecs = [
      { id: 1, base: [pH * 0.72, L.patchH * 0.35, -pH * 0.72], tip: [pH * 0.84, L.patchH + 0.20 * S, -pH * 0.82] },
      { id: 2, base: [-pH * 0.76, L.patchH * 0.35, pH * 0.66], tip: [-pH * 0.86, L.patchH + 0.17 * S, pH * 0.76] }
    ];
    for (const ps of pinSpecs) {
      makeStrutBetween(`tailor_pin_shaft_${ps.id}`, ps.base, ps.tip, [0.009 * S, 0.009 * S], matSteel, {
        embedA: 0.005 * S, embedB: 0.012 * S, radialSeg: 8, parent: patchGroup
      });
      const head = makeMesh(`tailor_pin_head_${ps.id}`, pinHeadGeo, matGlow, false);
      head.position.set(ps.tip[0], ps.tip[1], ps.tip[2]);
      patchGroup.add(head);
    }
    pinHeadGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.btnBaseY + L.rimH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.btnBaseY + L.rimH * 0.5, L.rBtn + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.rBtn * 0.82, L.btnBaseY + L.rimH, L.rBtn * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_shirt_button',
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