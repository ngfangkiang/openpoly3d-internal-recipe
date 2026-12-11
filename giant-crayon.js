// Asset: giant_crayon | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi oversized wax crayon with kraft paper wrapper, 3D wavy bands,
// curled peel tabs & wax shavings, beveled art plinth, mini stub, and brass sharpener.

export const meta = {
  id: 'giant_crayon',
  name: 'Giant Crayon',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_prop', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['crayon', 'toy', 'casual', 'minigame', 'art', 'colorful', 'prop', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Blunt wax tip apex for stacking crowns, stars, or status VFX',
    slot_1: 'Front-left base spot for mini crayon stubs or collectible pickups',
    slot_2: 'Front-right base spot for sharpeners or tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_red',
      options: ['cherry_red', 'cobalt_blue', 'sunshine_gold', 'mint_emerald', 'grape_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crayonHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.50,
      max: 2.80,
      step: 0.05
    },
    hasPeelAndShavings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayPlinth: {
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
      label: 'Cherry Red Studio Crayon',
      values: {
        colorway: 'cherry_red',
        accentColor: '',
        crayonHeight: 2.15,
        hasPeelAndShavings: true,
        hasDisplayPlinth: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sunshine Stub',
      values: {
        colorway: 'sunshine_gold',
        accentColor: '',
        crayonHeight: 1.50,
        hasPeelAndShavings: false,
        hasDisplayPlinth: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Cobalt Pillar',
      values: {
        colorway: 'cobalt_blue',
        accentColor: '',
        crayonHeight: 2.80,
        hasPeelAndShavings: true,
        hasDisplayPlinth: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Grape Glow Crayon',
      values: {
        colorway: 'grape_pop',
        accentColor: '#00E5FF',
        crayonHeight: 2.25,
        hasPeelAndShavings: true,
        hasDisplayPlinth: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Freestanding Mint Peel',
      values: {
        colorway: 'mint_emerald',
        accentColor: '#FF9E2C',
        crayonHeight: 1.85,
        hasPeelAndShavings: true,
        hasDisplayPlinth: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'giant_eraser_block',
    'oversized_wooden_ruler',
    'jumbo_crayon_box',
    'giant_pencil_sharpener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['cherry_red', 'cobalt_blue', 'sunshine_gold', 'mint_emerald', 'grape_pop'],
    'cherry_red'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crayonHeight = clamp(options.crayonHeight, 1.50, 2.80, 2.15);
  const hasPeelAndShavings = options.hasPeelAndShavings !== undefined ? Boolean(options.hasPeelAndShavings) : true;
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    crayonHeight,
    hasPeelAndShavings,
    hasDisplayPlinth,
    nightMode,
    scale: scaleVal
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
    cherry_red:    { wax: '#D93848', paper: '#F77982', ink: '#2B242B', glow: '#FF9E2C', mini: '#2F6FD6', label: 'CHERRY RED' },
    cobalt_blue:   { wax: '#2F6FD6', paper: '#7BB0F5', ink: '#1E2736', glow: '#00E5FF', mini: '#E6A82E', label: 'COBALT BLUE' },
    sunshine_gold: { wax: '#F2B129', paper: '#FFE07A', ink: '#3B2B1E', glow: '#FF3B6B', mini: '#3B8C5A', label: 'SUNSHINE GOLD' },
    mint_emerald:  { wax: '#34A36C', paper: '#7ED9A8', ink: '#1E332B', glow: '#00E5FF', mini: '#D93848', label: 'MINT EMERALD' },
    grape_pop:     { wax: '#7E45C7', paper: '#BA8CF2', ink: '#261D36', glow: '#FF3B6B', mini: '#F2B129', label: 'GRAPE POP' }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = hasDisplayPlinth ? 0.14 * S : 0;
  const baseY = hasDisplayPlinth ? plinthH - 0.015 * S : 0;
  const totalH = crayonHeight * S;
  const rWax = 0.215 * S;
  const rPaper = rWax + 0.014 * S;
  const rPlinth = 0.56 * S;
  const tipH = totalH * 0.235;
  const shoulderY = baseY + totalH - tipH;
  const tipY = baseY + totalH;
  const wrapBotY = baseY + totalH * 0.085;
  const wrapTopY = shoulderY - totalH * 0.045;
  const wrapMidY = (wrapBotY + wrapTopY) * 0.5;
  const bandTopY = wrapTopY - 0.115 * S;
  const bandBotY = wrapBotY + 0.115 * S;
  const floorRestY = hasDisplayPlinth ? plinthH : 0;
  const rMini = 0.052 * S;
  const slotOffsetX = hasDisplayPlinth ? rPlinth * 0.56 : rWax + 0.18 * S;
  const slotOffsetZ = hasDisplayPlinth ? rPlinth * 0.36 : rWax + 0.12 * S;

  const L = strictLayout({
    S, plinthH, baseY, totalH, rWax, rPaper, rPlinth, tipH,
    shoulderY, tipY, wrapBotY, wrapTopY, wrapMidY, bandTopY, bandBotY,
    floorRestY, rMini, slotOffsetX, slotOffsetZ
  });

  const matWax = makeMat('mat_crayon_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.36, metalness: 0.04,
    surfaceFinish: 'satin', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
  });
  const matWaxTip = makeMat('mat_crayon_wax_tip', 'primary_surface', {
    color: pal.wax, roughness: 0.22, metalness: 0.06,
    surfaceFinish: 'glossy', aoMode: 'warm'
  });
  const matPaper = makeMat('mat_crayon_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.85, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.35,
    aoMode: 'warm', aoBottom: 0.76, aoTop: 1.02
  });
  const matInk = makeMat('mat_crayon_ink', 'secondary_trim', {
    color: pal.ink, roughness: 0.46, metalness: 0.05,
    aoMode: 'cool'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45,
    weathering: roleProfile.weatheringPreset
  });
  const matPlinthPad = makeMat('mat_plinth_pad', 'stone_mineral', {
    color: '#F4EDE0', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.25
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_blade', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMiniWax = makeMat('mat_mini_crayon', 'cloth_accent', {
    color: pal.mini, roughness: 0.38, metalness: 0.04
  });
  const matStarGlow = makeMat('mat_crayon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crayon_wax) matByName.mat_crayon_wax.color.set(p.wax);
    if (matByName.mat_crayon_wax_tip) matByName.mat_crayon_wax_tip.color.set(p.wax);
    if (matByName.mat_crayon_paper) matByName.mat_crayon_paper.color.set(p.paper);
    if (matByName.mat_crayon_ink) matByName.mat_crayon_ink.color.set(p.ink);
    if (matByName.mat_mini_crayon) matByName.mat_mini_crayon.color.set(p.mini);
    if (matByName.mat_crayon_glow) {
      matByName.mat_crayon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crayon_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_crayon_glow, gHex, 1.35);
    }
  });

  // 1. Primary sculpted wax body (watertight lathe)
  const waxPts = [
    [0, L.baseY],
    [L.rWax * 0.86, L.baseY],
    [L.rWax * 0.98, L.baseY + 0.028 * S],
    [L.rWax, L.baseY + 0.075 * S],
    [L.rWax * 1.015, L.wrapMidY],
    [L.rWax, L.shoulderY - 0.025 * S],
    [L.rWax * 0.96, L.shoulderY],
    [L.rWax * 0.86, L.shoulderY + L.tipH * 0.12],
    [L.rWax * 0.56, L.shoulderY + L.tipH * 0.52],
    [L.rWax * 0.29, L.shoulderY + L.tipH * 0.86],
    [L.rWax * 0.21, L.tipY - 0.018 * S],
    [L.rWax * 0.12, L.tipY - 0.004 * S],
    [0, L.tipY]
  ];
  const waxGeo = makeLatheProfile(waxPts, lodSeg(30, 18), null, 38);
  const waxBody = markNamedPart(makeMesh('crayon_wax_body', waxGeo, matWax));
  animGroup.add(waxBody);
  waxGeo.dispose();

  // Glossy worn wax tip cap
  const tipCapPts = [
    [0, L.tipY - L.tipH * 0.24],
    [L.rWax * 0.365, L.tipY - L.tipH * 0.24],
    [L.rWax * 0.315, L.shoulderY + L.tipH * 0.85],
    [L.rWax * 0.228, L.tipY - 0.015 * S],
    [L.rWax * 0.13, L.tipY + 0.002 * S],
    [0, L.tipY + 0.006 * S]
  ];
  const tipCapGeo = makeLatheProfile(tipCapPts, lodSeg(24, 14), null, 45);
  const tipCap = markNamedPart(makeMesh('crayon_tip_sheen', tipCapGeo, matWaxTip));
  animGroup.add(tipCap);
  tipCapGeo.dispose();

  // Molded wax heel bevel ring & shoulder collar
  const heelPts = [
    [0, L.baseY + 0.012 * S],
    [L.rWax * 1.035, L.baseY + 0.012 * S],
    [L.rWax * 1.045, L.baseY + 0.036 * S],
    [L.rWax * 1.02, L.baseY + 0.056 * S],
    [0, L.baseY + 0.056 * S]
  ];
  const heelGeo = makeLatheProfile(heelPts, lodSeg(26, 16), null, 36);
  animGroup.add(makeMesh('crayon_base_ferrule', heelGeo, matWaxTip));
  heelGeo.dispose();

  const shoulderRingGeo = new THREE.TorusGeometry(L.rWax * 0.965, 0.013 * S, 8, lodSeg(28, 16));
  shoulderRingGeo.rotateX(Math.PI / 2);
  const shoulderRing = markNamedPart(makeMesh('crayon_shoulder_ring', shoulderRingGeo, matWaxTip));
  shoulderRing.position.set(0, L.shoulderY - 0.004 * S, 0);
  animGroup.add(shoulderRing);
  shoulderRingGeo.dispose();

  // 2. Kraft paper wrapper sleeve (watertight lathe proud of wax)
  const paperPts = [
    [0, L.wrapBotY],
    [L.rWax * 0.98, L.wrapBotY],
    [L.rPaper * 1.01, L.wrapBotY + 0.012 * S],
    [L.rPaper, L.wrapBotY + 0.045 * S],
    [L.rPaper * 1.014, L.wrapMidY],
    [L.rPaper, L.wrapTopY - 0.045 * S],
    [L.rPaper * 1.012, L.wrapTopY - 0.012 * S],
    [L.rWax * 0.98, L.wrapTopY],
    [0, L.wrapTopY]
  ];
  const paperGeo = makeLatheProfile(paperPts, lodSeg(30, 18), null, 34);
  const paperWrapper = markNamedPart(makeMesh('crayon_paper_wrapper', paperGeo, matPaper));
  animGroup.add(paperWrapper);
  paperGeo.dispose();

  // Back-side glued paper overlap seam strip (-Z detail)
  const seamH = (L.wrapTopY - L.wrapBotY) * 0.96;
  const seamGeo = makeRoundedBox(0.026 * S, seamH, 0.012 * S, 0.004 * S, 1, 2.4);
  const paperSeam = markNamedPart(makeMesh('crayon_paper_seam', seamGeo, matPaper));
  paperSeam.position.set(0, L.wrapMidY, -(L.rPaper + 0.004 * S));
  animGroup.add(paperSeam);
  seamGeo.dispose();

  // 3. Classic 3D wavy serpentine crayon bands + crisp dark trim rings
  const waveSamples = lodSeg(48, 28);
  const waveAmp = 0.022 * S;
  const rBandOrbit = L.rPaper + 0.008 * S;
  for (const [bName, bY] of [['crayon_band_top', L.bandTopY], ['crayon_band_bot', L.bandBotY]]) {
    const wavePts = [];
    for (let i = 0; i < waveSamples; i++) {
      const a = (i / waveSamples) * Math.PI * 2;
      const wy = bY + Math.sin(a * 10) * waveAmp;
      wavePts.push([Math.cos(a) * rBandOrbit, wy, Math.sin(a) * rBandOrbit]);
    }
    const waveGeo = makeTaperedTube(wavePts, 0.014 * S, waveSamples, 8, {
      closed: true,
      profile: 'strap',
      aspect: 1.9,
      normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh(bName, waveGeo, matInk)));
    waveGeo.dispose();
  }

  const trimRingGeo = new THREE.TorusGeometry(L.rPaper + 0.006 * S, 0.009 * S, 8, lodSeg(30, 18));
  trimRingGeo.rotateX(Math.PI / 2);
  const trimTop = makeMesh('crayon_trim_ring_top', trimRingGeo, matInk);
  trimTop.position.set(0, L.bandTopY + 0.052 * S, 0);
  animGroup.add(trimTop);
  const trimBot = makeMesh('crayon_trim_ring_bot', trimRingGeo, matInk);
  trimBot.position.set(0, L.bandBotY - 0.052 * S, 0);
  animGroup.add(trimBot);
  trimRingGeo.dispose();

  // Localized glowing accent ring tucked inside upper collar
  const glowRingGeo = new THREE.TorusGeometry(L.rPaper + 0.008 * S, 0.007 * S, 8, lodSeg(28, 16));
  glowRingGeo.rotateX(Math.PI / 2);
  const glowRing = markNamedPart(makeMesh('crayon_glow_ring', glowRingGeo, matStarGlow, false));
  glowRing.position.set(0, L.bandTopY + 0.072 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 4. Front oval plaque frame + high-res branded label decals (+Z and -Z)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.125 * S, 0.075 * S], [0, 0.105 * S], [0.125 * S, 0.075 * S],
      [0.145 * S, 0], [0.125 * S, -0.075 * S], [0, -0.105 * S],
      [-0.125 * S, -0.075 * S], [-0.145 * S, 0]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plaqueFront = markNamedPart(makeMesh('crayon_plaque_frame_front', plaqueFrameGeo, matInk));
  plaqueFront.position.set(0, L.wrapMidY, L.rPaper + 0.002 * S);
  animGroup.add(plaqueFront);
  plaqueFrameGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_crayon_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.46, h * 0.42, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.strokeStyle = pal.wax;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.40, h * 0.35, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT WAX', w * 0.5, h * 0.40, w * 0.70);
    ctx2d.fillStyle = pal.wax;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.64, w * 0.66);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.02 });

  mountSurfaceDecal('crayon_label_front', plaqueFront, matFrontDecal, [0.255 * S, 0.165 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_crayon_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.ink;
    for (let i = 0; i < 16; i++) {
      const bx = 26 + i * 12;
      const bw = i % 3 === 0 ? 7 : 4;
      ctx2d.fillRect(bx, 24, bw, 56);
    }
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NON-TOXIC · #01', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.0 });

  mountSurfaceDecal('crayon_label_back', paperWrapper, matBackDecal, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. 5-Pointed Beveled Star Emblem (+Z upper focal accent)
  const starPts = [];
  const rStarOut = 0.056 * S;
  const rStarIn = 0.025 * S;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const rCurr = i % 2 === 0 ? rStarOut : rStarIn;
    starPts.push([Math.cos(a) * rCurr, Math.sin(a) * rCurr]);
  }
  const starGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(starPts, 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 })
  );
  const starEmblem = markNamedPart(makeMesh('crayon_star_emblem', starGeo, matStarGlow, false));
  starEmblem.position.set(0, L.wrapMidY + 0.165 * S, L.rPaper + 0.006 * S);
  animGroup.add(starEmblem);
  starGeo.dispose();

  // 6. Back-3/4 brass tether clip & rivets (elevates back_34 silhouette)
  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const clipBase = markNamedPart(makeMesh('crayon_rear_clip_base', clipBaseGeo, matBrass));
  clipBase.position.set(0, L.bandTopY - 0.045 * S, -(L.rPaper + 0.006 * S));
  animGroup.add(clipBase);
  clipBaseGeo.dispose();

  const clipLoopGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16);
  const clipLoop = markNamedPart(makeMesh('crayon_rear_clip_loop', clipLoopGeo, matBrass));
  clipLoop.position.set(0, L.bandTopY - 0.068 * S, -(L.rPaper + 0.026 * S));
  clipLoop.rotation.x = 0.35;
  animGroup.add(clipLoop);
  clipLoopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [rIdx, rx] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const rv = makeMesh(`crayon_rear_clip_rivet_${rIdx}`, rivetGeo, matSteel);
    rv.position.set(rx, L.bandTopY - 0.025 * S, -(L.rPaper + 0.018 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 7. Structure Knob 1: Curled paper peel tabs & spiral wax shavings
  if (hasPeelAndShavings) {
    const peelSpecs = [
      { id: 1, deg: 34, len: 0.135 * S, drop: 0.085 * S, curl: 0.068 * S },
      { id: 2, deg: -52, len: 0.115 * S, drop: 0.065 * S, curl: 0.055 * S },
      { id: 3, deg: 148, len: 0.125 * S, drop: 0.075 * S, curl: 0.060 * S }
    ];
    for (const ps of peelSpecs) {
      const rad = (ps.deg * Math.PI) / 180;
      const cx = Math.sin(rad);
      const cz = Math.cos(rad);
      const rStart = L.rPaper - 0.008 * S;
      const peelPts = [
        [cx * rStart, L.wrapTopY - 0.015 * S, cz * rStart],
        [cx * (rStart + ps.curl * 0.45), L.wrapTopY + 0.012 * S, cz * (rStart + ps.curl * 0.45)],
        [cx * (rStart + ps.curl * 0.95), L.wrapTopY - ps.drop * 0.42, cz * (rStart + ps.curl * 0.95)],
        [cx * (rStart + ps.curl * 0.78), L.wrapTopY - ps.drop, cz * (rStart + ps.curl * 0.78)]
      ];
      const peelGeo = makeTaperedTube(peelPts, [0.022 * S, 0.020 * S, 0.016 * S, 0.008 * S], 14, 6, {
        profile: 'ribbon',
        aspect: 0.35,
        normalHint: [cx, 0.4, cz]
      });
      animGroup.add(markNamedPart(makeMesh(`crayon_peel_tab_${ps.id}`, peelGeo, matPaper)));
      peelGeo.dispose();
    }

    const shavingAngles = [22, 118, 224, 306];
    for (let si = 0; si < shavingAngles.length; si++) {
      const a0 = (shavingAngles[si] * Math.PI) / 180;
      const dist = L.rWax + (0.095 + (si % 2) * 0.045) * S;
      const sx0 = Math.sin(a0) * dist;
      const sz0 = Math.cos(a0) * dist;
      const shPts = [];
      for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const spiralA = a0 + u * 3.1;
        const rCurl = (0.042 - u * 0.018) * S;
        shPts.push([
          sx0 + Math.cos(spiralA) * rCurl,
          L.floorRestY + 0.014 * S + Math.sin(u * Math.PI) * 0.018 * S,
          sz0 + Math.sin(spiralA) * rCurl
        ]);
      }
      const shGeo = makeTaperedTube(shPts, [0.012 * S, 0.016 * S, 0.014 * S, 0.007 * S], 14, 6, {
        profile: 'ribbon',
        aspect: 0.42,
        normalHint: [0, 1, 0]
      });
      animGroup.add(makeMesh(`wax_shaving_${si + 1}`, shGeo, matWax));
      shGeo.dispose();
    }

    const crumbOffsets = [
      [1, 0.29, 0.14],
      [2, -0.26, -0.20],
      [3, 0.14, -0.30]
    ];
    for (const [ci, cx, cz] of crumbOffsets) {
      const crumbGeo = makeSmoothBlob(0.026 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.95, seed: ci * 13
      });
      const crumb = makeMesh(`wax_crumb_${ci}`, crumbGeo, matWaxTip);
      crumb.position.set(cx * S, L.floorRestY + 0.015 * S, cz * S);
      crumb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(crumb);
      crumbGeo.dispose();
    }
  }

  // 8. Structure Knob 2: Beveled art plinth, doodle pad, mini stub & brass sharpener
  let plinthMesh = null;
  if (hasDisplayPlinth) {
    const plinthPts = [
      [0, 0],
      [L.rPlinth * 0.96, 0],
      [L.rPlinth, 0.025 * S],
      [L.rPlinth * 0.985, L.plinthH - 0.022 * S],
      [L.rPlinth * 0.935, L.plinthH],
      [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, 8, null, 28));
    plinthMesh = markNamedPart(makeMesh('crayon_plinth_base', plinthGeo, matWood));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const padPts = [
      [0, L.plinthH],
      [L.rPlinth * 0.84, L.plinthH],
      [L.rPlinth * 0.82, L.plinthH + 0.012 * S],
      [0, L.plinthH + 0.012 * S]
    ];
    const padGeo = makeLatheProfile(padPts, lodSeg(28, 16), null, 35);
    const padMesh = markNamedPart(makeMesh('crayon_plinth_pad', padGeo, matPlinthPad));
    animGroup.add(padMesh);
    padGeo.dispose();

    const matDoodleDecal = makeCanvasDecal('mat_plinth_doodle_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F1E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.lineCap = 'round';
      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = pal.wax;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0.2, Math.PI * 1.45);
      ctx2d.stroke();
      ctx2d.strokeStyle = pal.mini;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.1, Math.PI * 1.95);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.glow;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.74, h * 0.28, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ART STUDIO', w * 0.5, h * 0.88, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, clipCircle: true });

    mountSurfaceDecal('crayon_doodle_decal', padMesh, matDoodleDecal, [L.rPlinth * 1.44, L.rPlinth * 1.44], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Brass corner studs around octagonal plinth rim
    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const stud = makeMesh(`plinth_brass_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(a) * (L.rPlinth * 0.94), L.plinthH * 0.52, Math.sin(a) * (L.rPlinth * 0.94));
      animGroup.add(stud);
    }
    studGeo.dispose();

    // Companion horizontal mini-crayon stub (sum-of-radii spaced on front-left)
    const miniLen = 0.26 * S;
    const miniPts = [
      [0, -miniLen * 0.5],
      [L.rMini, -miniLen * 0.5],
      [L.rMini, miniLen * 0.22],
      [L.rMini * 0.28, miniLen * 0.48],
      [0, miniLen * 0.5]
    ];
    const miniGeo = makeLatheProfile(miniPts, 16, null, 38);
    const miniStub = markNamedPart(makeMesh('mini_crayon_stub', miniGeo, matMiniWax));
    miniStub.rotation.z = -Math.PI / 2;
    miniStub.rotation.y = 0.52;
    miniStub.position.set(-L.slotOffsetX * 0.92, L.plinthH + 0.012 * S + L.rMini, L.slotOffsetZ * 0.90);
    animGroup.add(miniStub);
    miniGeo.dispose();

    const miniWrapGeo = makeLatheProfile([
      [0, -miniLen * 0.34],
      [L.rMini + 0.005 * S, -miniLen * 0.34],
      [L.rMini + 0.005 * S, miniLen * 0.12],
      [0, miniLen * 0.12]
    ], 16, null, 34);
    const miniWrap = makeMesh('mini_crayon_wrap', miniWrapGeo, matInk);
    miniWrap.rotation.z = -Math.PI / 2;
    miniWrap.rotation.y = 0.52;
    miniWrap.position.copy(miniStub.position);
    animGroup.add(miniWrap);
    miniWrapGeo.dispose();

    // Chunky brass sharpener prop on front-right of plinth
    const sharpH = 0.095 * S;
    const sharpGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(0.14 * S, sharpH, 0.11 * S, 0.022 * S, 0.026 * S, 0.009 * S, { upAxis: '+y' })
    );
    const sharpener = markNamedPart(makeMesh('crayon_sharpener', sharpGeo, matBrass));
    sharpener.position.set(L.slotOffsetX * 0.90, L.plinthH + 0.012 * S + sharpH * 0.5, L.slotOffsetZ * 0.85);
    sharpener.rotation.y = -0.45;
    animGroup.add(sharpener);
    sharpGeo.dispose();

    const bladeGeo = makeRoundedBox(0.082 * S, 0.008 * S, 0.042 * S, 0.002 * S, 1, 2.2);
    const blade = makeMesh('crayon_sharpener_blade', bladeGeo, matSteel);
    blade.position.set(L.slotOffsetX * 0.90, L.plinthH + 0.012 * S + sharpH - 0.014 * S, L.slotOffsetZ * 0.85);
    blade.rotation.y = -0.45;
    animGroup.add(blade);
    bladeGeo.dispose();
  }

  // 9. Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.tipY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.slotOffsetX, L.floorRestY + 0.012 * S, L.slotOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.slotOffsetX, L.floorRestY + 0.012 * S, L.slotOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([waxBody, paperWrapper], {
    name: 'col_crayon_shaft',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (plinthMesh) {
    addAutoCollider(plinthMesh, {
      name: 'col_crayon_plinth',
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