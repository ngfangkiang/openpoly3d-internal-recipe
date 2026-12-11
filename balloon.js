// Asset: balloon | Pack: holiday | OpenPoly3D V1.0 Recipe
// Festive vinyl-chibi party balloon bouquet with weighted gift-box anchor, curling streamers, and LED night glow.
// Rig: static_diorama + zeroed balloon_sway_pivot idle motion | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'balloon',
  name: 'Festive Party Balloon',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'festive_decor', 'night_glow_accent', 'customizable_colorway'],
  sceneTags: ['holiday', 'party', 'balloon', 'celebration', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of hero balloon for attaching floating sparkles or status VFX',
    tether_anchor: 'Brass ring on top of the gift-box weight for clipping extra ribbons or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'pastel_dream', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stringHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 1.15,
      step: 0.05
    },
    balloonCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasStarFinial: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carnival Trio Bouquet',
      values: { colorway: 'carnival_red', accentColor: '', stringHeight: 0.78, balloonCount: 3, hasStarFinial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Classic Balloon',
      values: { colorway: 'pastel_dream', accentColor: '', stringHeight: 0.48, balloonCount: 1, hasStarFinial: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gala Bouquet',
      values: { colorway: 'midnight_gold', accentColor: '', stringHeight: 1.10, balloonCount: 3, hasStarFinial: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Night Balloon',
      values: { colorway: 'midnight_gold', accentColor: '#00E5FF', stringHeight: 0.85, balloonCount: 2, hasStarFinial: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Duo No Finial',
      values: { colorway: 'pastel_dream', accentColor: '#FF8A80', stringHeight: 0.65, balloonCount: 2, hasStarFinial: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_box',
    'party_confetti_cannon',
    'festive_bunting_arch',
    'birthday_cake_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'pastel_dream', 'midnight_gold'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stringHeight = clamp(options.stringHeight, 0.45, 1.15, 0.78);
  const balloonCount = clampInt(options.balloonCount, 1, 3, 3);
  const hasStarFinial = options.hasStarFinial !== undefined ? Boolean(options.hasStarFinial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stringHeight, balloonCount, hasStarFinial, nightMode, scale: scaleVal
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
    carnival_red:  { main: '#D93848', sub1: '#2F6FD6', sub2: '#F2B83B', box: '#FFF6E5', ribbon: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
    pastel_dream:  { main: '#FF8A9B', sub1: '#7CCBF2', sub2: '#F6D67B', box: '#F4EEF8', ribbon: '#9A7BD6', brass: '#DFB664', glow: '#FF9E2C' },
    midnight_gold: { main: '#2B3E6B', sub1: '#D4A24C', sub2: '#63438A', box: '#2F3545', ribbon: '#D4A24C', brass: '#E6BC5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.018 * S;
  const weightW = 0.24 * S;
  const weightH = 0.16 * S;
  const weightD = 0.24 * S;
  const weightTopY = footH + weightH;
  const tetherY = weightTopY + 0.032 * S;
  const strH = stringHeight * S;
  const rMain = 0.22 * S;
  const hMain = 0.52 * S;
  const rSub1 = 0.175 * S;
  const hSub1 = 0.42 * S;
  const rSub2 = 0.165 * S;
  const hSub2 = 0.39 * S;
  const mainNeckY = strH;
  const mainCrownY = mainNeckY + hMain;

  const L = strictLayout({
    S, footH, weightW, weightH, weightD, weightTopY, tetherY,
    strH, rMain, hMain, rSub1, hSub1, rSub2, hSub2,
    mainNeckY, mainCrownY, balloonCount, hasStarFinial
  });

  const matMain = makeMat('mat_balloon_main', 'primary_surface', {
    color: pal.main, roughness: 0.16, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matSub1 = makeMat('mat_balloon_sub1', 'secondary_trim', {
    color: pal.sub1, roughness: 0.18, metalness: 0.08, clearcoat: 0.80, clearcoatRoughness: 0.14
  });
  const matSub2 = makeMat('mat_balloon_sub2', 'cloth_accent', {
    color: pal.sub2, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.82
  });
  const matBox = makeMat('mat_weight_box', 'primary_surface', {
    color: pal.box, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.44, metalness: 0.12, microTexture: true, microKind: 'cloth'
  });
  const matString = makeMat('mat_tether_string', 'secondary_trim', {
    color: '#EAE2D0', roughness: 0.84, metalness: 0.0
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_weight_rubber', 'secondary_trim', {
    color: '#3A414A', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_balloon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_balloon_main) matByName.mat_balloon_main.color.set(p.main);
    if (matByName.mat_balloon_sub1) matByName.mat_balloon_sub1.color.set(p.sub1);
    if (matByName.mat_balloon_sub2) matByName.mat_balloon_sub2.color.set(p.sub2);
    if (matByName.mat_weight_box) matByName.mat_weight_box.color.set(p.box);
    if (matByName.mat_ribbon) matByName.mat_ribbon.color.set(p.ribbon);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_balloon_glow) {
      matByName.mat_balloon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_balloon_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_balloon_glow, gHex, 1.55);
    }
  });

  const weightGroup = makeGroup('weight_base_group');
  animGroup.add(weightGroup);

  const boxSmooth = roleProfile.smoothness || 2.35;
  const weightBoxGeo = makeRoundedBox(L.weightW, L.weightH, L.weightD, 0.018 * S, 2, boxSmooth, 0.96);
  const weightBox = markNamedPart(makeMesh('weight_gift_box', weightBoxGeo, matBox));
  weightBox.position.set(0, L.footH + L.weightH * 0.5, 0);
  weightGroup.add(weightBox);
  weightBoxGeo.dispose();

  const footGeo = makeRoundedBox(0.046 * S, L.footH + 0.008 * S, 0.046 * S, 0.009 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`weight_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.weightW * 0.5 - 0.036 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.weightD * 0.5 - 0.036 * S));
      weightGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ribXGeo = makeRoundedBox(L.weightW + 0.016 * S, L.weightH + 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  const ribX = makeMesh('weight_ribbon_x', ribXGeo, matRibbon);
  ribX.position.set(0, L.footH + L.weightH * 0.5, 0);
  weightGroup.add(ribX);
  ribXGeo.dispose();

  const ribZGeo = makeRoundedBox(0.044 * S, L.weightH + 0.024 * S, L.weightD + 0.016 * S, 0.006 * S, 1, 2.4);
  const ribZ = makeMesh('weight_ribbon_z', ribZGeo, matRibbon);
  ribZ.position.set(0, L.footH + L.weightH * 0.5, 0);
  weightGroup.add(ribZ);
  ribZGeo.dispose();

  const bowKnotGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 3 });
  const bowKnot = makeMesh('weight_bow_knot', bowKnotGeo, matRibbon);
  bowKnot.position.set(0, L.weightTopY + 0.016 * S, 0);
  weightGroup.add(bowKnot);
  bowKnotGeo.dispose();

  for (const sgn of [-1, 1]) {
    const loopPts = [
      [0, 0, 0],
      [sgn * 0.048 * S, 0.042 * S, 0.014 * S],
      [sgn * 0.088 * S, 0.030 * S, 0],
      [sgn * 0.056 * S, 0.006 * S, -0.012 * S],
      [0, 0, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.012 * S, 0.022 * S, 0.024 * S, 0.018 * S, 0.012 * S], 14, 8, {
      profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1]
    });
    const loopMesh = makeMesh(`weight_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
    loopMesh.position.set(0, L.weightTopY + 0.012 * S, 0);
    weightGroup.add(loopMesh);
    loopGeo.dispose();
  }

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.032 * S, 0.010 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 14);
  const tetherCollar = makeMesh('weight_tether_collar', collarGeo, matBrass);
  tetherCollar.position.set(0, L.weightTopY + 0.010 * S, 0);
  weightGroup.add(tetherCollar);
  collarGeo.dispose();

  const tetherRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const tetherRing = markNamedPart(makeMesh('weight_tether_ring', tetherRingGeo, matBrass));
  tetherRing.position.set(0, L.tetherY + 0.010 * S, 0);
  weightGroup.add(tetherRing);
  tetherRingGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_weight_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARTY', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 160, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('weight_front_tag', weightBox, matTagDecal, [0.072 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0.068 * S, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: weightGroup
  });

  const swayPivot = markNamedPart(mountPivotAtLocal('balloon_sway_pivot', animGroup, [0, L.tetherY, 0], {
    role: 'balloon_tether_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65, bobAmpMeters: 0.022 * S, bobHz: 0.85 }
  }));

  const makeBalloonShellGeo = (r, h) => makeLatheProfile([
    [0, 0],
    [r * 0.11, h * 0.012],
    [r * 0.18, h * 0.06],
    [r * 0.38, h * 0.16],
    [r * 0.66, h * 0.30],
    [r * 0.89, h * 0.46],
    [r * 1.00, h * 0.62],
    [r * 0.96, h * 0.76],
    [r * 0.80, h * 0.88],
    [r * 0.52, h * 0.96],
    [r * 0.22, h * 0.992],
    [0, h]
  ], 24);

  const makeNeckLipGeo = (r) => makeLatheProfile([
    [0, -0.036 * S],
    [r * 0.24, -0.034 * S],
    [r * 0.18, -0.018 * S],
    [r * 0.12, -0.004 * S],
    [r * 0.15, 0.014 * S],
    [0, 0.016 * S]
  ], 14);

  const buildSingleBalloon = (tag, anchorXYZ, tiltXYZ, r, h, bodyMat, isHero) => {
    const bGroup = makeGroup(`balloon_${tag}_group`);
    bGroup.position.set(anchorXYZ[0], anchorXYZ[1], anchorXYZ[2]);
    bGroup.rotation.set(tiltXYZ[0], tiltXYZ[1], tiltXYZ[2]);
    swayPivot.add(bGroup);

    const shellGeo = makeBalloonShellGeo(r, h);
    const shellMesh = markNamedPart(makeMesh(`balloon_${tag}_body`, shellGeo, bodyMat));
    bGroup.add(shellMesh);
    shellGeo.dispose();

    const neckGeo = makeNeckLipGeo(r);
    const neckMesh = makeMesh(`balloon_${tag}_neck_lip`, neckGeo, bodyMat);
    bGroup.add(neckMesh);
    neckGeo.dispose();

    const knotBandGeo = new THREE.TorusGeometry(r * 0.145, 0.0085 * S, 8, 14);
    const knotBand = makeMesh(`balloon_${tag}_knot_band`, knotBandGeo, matRibbon);
    knotBand.rotation.x = Math.PI * 0.5;
    knotBand.position.set(0, -0.006 * S, 0);
    bGroup.add(knotBand);
    knotBandGeo.dispose();

    const crownPipGeo = makeSmoothBlob(r * 0.085, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 11 });
    const crownPip = makeMesh(`balloon_${tag}_crown_pip`, crownPipGeo, bodyMat);
    crownPip.position.set(0, h - 0.004 * S, 0);
    bGroup.add(crownPip);
    crownPipGeo.dispose();

    const stringPts = [
      [0, -0.010 * S, 0],
      [anchorXYZ[0] * 0.35 + (isHero ? 0.018 * S : 0), anchorXYZ[1] * 0.34, anchorXYZ[2] * 0.35 + (isHero ? 0.012 * S : 0)],
      [anchorXYZ[0] * 0.78 - (isHero ? 0.014 * S : 0), anchorXYZ[1] * 0.68, anchorXYZ[2] * 0.78 - (isHero ? 0.010 * S : 0)],
      [anchorXYZ[0], anchorXYZ[1] - 0.010 * S, anchorXYZ[2]]
    ];
    const stringGeo = makeTaperedTube(stringPts, 0.0062 * S, 18, 8, { profile: 'round' });
    const stringMesh = makeMesh(`balloon_${tag}_string`, stringGeo, matString);
    swayPivot.add(stringMesh);
    stringGeo.dispose();

    if (isHero) {
      for (const sgn of [-1, 1]) {
        const bowPts = [
          [0, 0, 0],
          [sgn * 0.044 * S, -0.004 * S, 0.016 * S],
          [sgn * 0.066 * S, -0.022 * S, 0.004 * S],
          [sgn * 0.034 * S, -0.030 * S, -0.010 * S],
          [0, -0.006 * S, 0]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.009 * S, 0.016 * S, 0.017 * S, 0.013 * S, 0.009 * S], 12, 6, {
          profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
        });
        const bowMesh = makeMesh(`balloon_main_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matRibbon);
        bowMesh.position.set(0, -0.010 * S, 0);
        bGroup.add(bowMesh);
        bowGeo.dispose();

        const streamerPts = [];
        for (let i = 0; i <= 10; i++) {
          const t = i / 10;
          const ang = t * Math.PI * 3.2 + (sgn > 0 ? 0.4 : 3.5);
          const rad = (0.014 + 0.028 * Math.sin(t * Math.PI)) * S;
          streamerPts.push([
            sgn * (0.022 * t * S) + Math.cos(ang) * rad,
            -0.012 * S - t * (0.28 * S),
            Math.sin(ang) * rad
          ]);
        }
        const streamerGeo = makeTaperedTube(streamerPts, [0.012 * S, 0.011 * S, 0.008 * S], 22, 6, {
          profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
        });
        const streamerMesh = makeMesh(`balloon_main_streamer_${sgn > 0 ? 'l' : 'r'}`, streamerGeo, matRibbon);
        bGroup.add(streamerMesh);
        streamerGeo.dispose();
      }

      const ledFrameGeo = new THREE.TorusGeometry(0.026 * S, 0.005 * S, 8, 14);
      const ledFrame = makeMesh('balloon_main_led_bezel', ledFrameGeo, matBrass);
      ledFrame.position.set(0, -0.056 * S, 0);
      bGroup.add(ledFrame);
      ledFrameGeo.dispose();

      const ledOrbGeo = makeSmoothBlob(0.021 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, seed: 5 });
      const ledOrb = markNamedPart(makeMesh('balloon_main_led_core', ledOrbGeo, matGlow, false));
      ledOrb.position.set(0, -0.056 * S, 0);
      bGroup.add(ledOrb);
      ledOrbGeo.dispose();

      const matEmblemDecal = makeCanvasDecal('mat_balloon_emblem_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = 'rgba(255, 248, 232, 0.92)';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5 - Math.PI * 0.5;
          const rr = i % 2 === 0 ? w * 0.26 : w * 0.11;
          const px = cx + Math.cos(a) * rr;
          const py = cy + Math.sin(a) * rr;
          if (i === 0) ctx2d.moveTo(px, py);
          else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
      }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.18 });

      mountSurfaceDecal('balloon_main_emblem', shellMesh, matEmblemDecal, [r * 0.72, r * 0.72], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, h * 0.10],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: bGroup
      });
    }

    return bGroup;
  };

  const heroBalloonGroup = buildSingleBalloon(
    'main',
    [0, L.mainNeckY, 0],
    [0, 0, 0],
    L.rMain,
    L.hMain,
    matMain,
    true
  );

  if (L.balloonCount >= 2) {
    buildSingleBalloon(
      'sub_l',
      [-0.39 * S, L.mainNeckY - 0.14 * S, -0.12 * S],
      [0.06, 0.18, 0.22],
      L.rSub1,
      L.hSub1,
      matSub1,
      false
    );
  }

  if (L.balloonCount >= 3) {
    buildSingleBalloon(
      'sub_r',
      [0.38 * S, L.mainNeckY - 0.22 * S, 0.09 * S],
      [-0.05, -0.22, -0.24],
      L.rSub2,
      L.hSub2,
      matSub2,
      false
    );
  }

  if (L.hasStarFinial) {
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + Math.PI * 0.5;
      const rr = i % 2 === 0 ? 0.064 * S : 0.028 * S;
      starPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const starFinial = markNamedPart(makeMesh('balloon_star_finial', starGeo, matBrass));
    starFinial.position.set(0, L.hMain + 0.048 * S, 0);
    heroBalloonGroup.add(starFinial);
    starGeo.dispose();

    const starGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, seed: 9 });
    const starGem = makeMesh('balloon_star_gem', starGemGeo, matGlow, false);
    starGem.position.set(0, L.hMain + 0.048 * S, 0.014 * S);
    heroBalloonGroup.add(starGem);
    starGemGeo.dispose();

    const finialStemGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.010 * S, 0.028 * S],
      [0, 0.030 * S]
    ], 10);
    const finialStem = makeMesh('balloon_star_stem', finialStemGeo, matBrass);
    finialStem.position.set(0, L.hMain - 0.006 * S, 0);
    heroBalloonGroup.add(finialStem);
    finialStemGeo.dispose();

    const confettiGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    const confettiCoords = [
      [-0.072 * S, L.weightTopY + 0.004 * S, 0.068 * S, 0.4, matSub1],
      [0.078 * S, L.weightTopY + 0.004 * S, -0.062 * S, -0.7, matSub2],
      [-0.068 * S, L.weightTopY + 0.004 * S, -0.070 * S, 1.1, matMain]
    ];
    for (const [idx, [cx, cy, cz, ry, cMat]] of confettiCoords.entries()) {
      const chip = makeMesh(`weight_confetti_${idx + 1}`, confettiGeo, cMat);
      chip.position.set(cx, cy, cz);
      chip.rotation.y = ry;
      weightGroup.add(chip);
    }
    confettiGeo.dispose();
  }

  addSocket('top_stack', heroBalloonGroup, [0, L.hMain + (L.hasStarFinial ? 0.112 * S : 0.012 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('tether_anchor', weightGroup, [0, L.tetherY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(weightGroup, {
    name: 'col_weight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_balloon_bouquet',
    type: 'capsule',
    parentNode: swayPivot,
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