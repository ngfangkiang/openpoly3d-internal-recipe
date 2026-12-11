// Asset: amusement_park_clown_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Vinyl-chibi carnival marquee clown sign with sculpted head topper, spinning bow tie & chase bulbs
// Archetype: interactive_prop | Rig: static_diorama | Alignment: bottom-only (+Z front)

export const meta = {
  id: 'amusement_park_clown_sign',
  name: 'Amusement Park Clown Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'clown', 'sign', 'marquee', 'fairground', 'boardwalk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach anchor in front of the carnival sign plinth',
    top_stack: 'Crown mount above the clown top hat for floating VFX or festive toppers',
    slot_1: 'Side post bracket slot for hanging tickets, balloons, or small fairground props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'pastel_boardwalk', 'midnight_circus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 2.00,
      step: 0.05
    },
    hasSideArrow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMarqueeBulbs: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Marquee',
      values: {
        colorway: 'classic_carnival', accentColor: '', signWidth: 1.55,
        hasSideArrow: true, hasMarqueeBulbs: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Boardwalk Post',
      values: {
        colorway: 'pastel_boardwalk', accentColor: '', signWidth: 1.20,
        hasSideArrow: false, hasMarqueeBulbs: false, nightMode: false, scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Midway Entrance Sign',
      values: {
        colorway: 'classic_carnival', accentColor: '#FFCA3A', signWidth: 2.00,
        hasSideArrow: true, hasMarqueeBulbs: true, nightMode: false, scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Circus Glow',
      values: {
        colorway: 'midnight_circus', accentColor: '#00E5FF', signWidth: 1.65,
        hasSideArrow: true, hasMarqueeBulbs: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Pastel Marquee Pillar',
      values: {
        colorway: 'pastel_boardwalk', accentColor: '#FF3B6B', signWidth: 1.45,
        hasSideArrow: false, hasMarqueeBulbs: true, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'carnival_ticket_booth',
    'fairground_balloon_cart',
    'midway_popcorn_stand',
    'vintage_carousel_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeVinylHead, evalVinylHeadPoint,
    buildStylizedEye, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'pastel_boardwalk', 'midnight_circus'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.20, 2.00, 1.55);
  const hasSideArrow = options.hasSideArrow !== undefined ? Boolean(options.hasSideArrow) : true;
  const hasMarqueeBulbs = options.hasMarqueeBulbs !== undefined ? Boolean(options.hasMarqueeBulbs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasSideArrow, hasMarqueeBulbs, nightMode, scale: scaleVal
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
    classic_carnival: {
      primary: '#C93B4B',
      secondary: '#FFF6E5',
      trim: '#D4A24C',
      steel: '#3A414A',
      plinth: '#7A828E',
      skin: '#FFF3E4',
      hair: '#E55A2B',
      hat: '#2F6FD6',
      nose: '#E02D3C',
      bowtie: '#2F6FD6',
      bulb: '#FF9E2C',
      bannerBg: '#FFF4DC',
      bannerText: '#B82334',
      bannerStripe: '#F4C95D'
    },
    pastel_boardwalk: {
      primary: '#E86A8C',
      secondary: '#FFF8EC',
      trim: '#E3B963',
      steel: '#525964',
      plinth: '#9CA5B0',
      skin: '#FFF6EE',
      hair: '#4CB5AB',
      hat: '#7A5CC7',
      nose: '#FF4F79',
      bowtie: '#4CB5AB',
      bulb: '#FFD166',
      bannerBg: '#FFF9F0',
      bannerText: '#C93D6B',
      bannerStripe: '#9BE3DA'
    },
    midnight_circus: {
      primary: '#3B2C6E',
      secondary: '#EFE8F8',
      trim: '#D9A74A',
      steel: '#2C313A',
      plinth: '#505764',
      skin: '#F9F2EC',
      hair: '#D93B6A',
      hat: '#1E2538',
      nose: '#FF3B6B',
      bowtie: '#D93B6A',
      bulb: '#00E5FF',
      bannerBg: '#1D1836',
      bannerText: '#FFE484',
      bannerStripe: '#4E3C94'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const plinthH = 0.24 * S;
  const rPlinth = (signWidth * 0.44 + 0.16) * S;
  const postX = (signWidth * 0.36) * S;
  const rPost = 0.056 * S;
  const signW = signWidth * S;
  const signH = 0.78 * S;
  const signD = 0.18 * S;
  const signBotY = 1.18 * S;
  const signCenterY = signBotY + signH * 0.5;
  const signTopY = signBotY + signH;
  const postTopY = signTopY + 0.14 * S;
  const headH = 0.62 * S;
  const collarY = signTopY + 0.07 * S;
  const headCenterY = collarY + headH * 0.56;
  const hatTopY = headCenterY + headH * 0.88;
  const rNose = 0.068 * S;
  const rBulb = 0.026 * S;
  const rCurl = 0.095 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, postX, rPost, signW, signH, signD,
    signBotY, signCenterY, signTopY, postTopY, headH, collarY,
    headCenterY, hatTopY, rNose, rBulb, rCurl, hasSideArrow, hasMarqueeBulbs
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.46, metalness: 0.04, weathering: 'subtle'
  });
  const matCream = makeMat('mat_sign_cream', 'secondary_trim', {
    color: pal.secondary, roughness: 0.50, metalness: 0.02
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPlinth = makeMat('mat_sign_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matSkin = makeMat('mat_clown_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matHair = makeMat('mat_clown_hair', 'cloth_accent', {
    color: pal.hair, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHat = makeMat('mat_clown_hat', 'cloth_accent', {
    color: pal.hat, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matBowtie = makeMat('mat_clown_bowtie', 'cloth_accent', {
    color: pal.bowtie, roughness: 0.68, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matNose = makeMat('mat_clown_nose', 'emissive_core', {
    color: pal.nose, roughness: 0.12, metalness: 0.08,
    emissive: pal.nose, emissiveIntensity: nightMode ? 0.65 : 0.06,
    dayEmissive: pal.nose, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.nose, nightEmissiveIntensity: 0.65
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.06,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSmile = makeMat('mat_clown_smile', 'primary_surface', {
    color: pal.nose, roughness: 0.36, metalness: 0.02
  });
  const matBlush = makeMat('mat_clown_blush', 'organic_skin', {
    color: '#FF8A80', roughness: 0.46, metalness: 0.02
  });

  const matSignDecal = makeCanvasDecal('mat_marquee_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.fillStyle = pal.bannerStripe;
    for (let i = 0; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = a0 + Math.PI / 16;
      ctx2d.arc(0, 0, w * 0.65, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(28, 28, w - 56, h - 56);
    ctx2d.strokeStyle = pal.primary;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.fillStyle = pal.bannerText;
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FUN FAIR', w * 0.5, h * 0.44, w - 110);

    ctx2d.fillStyle = pal.primary;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('★ CARNIVAL MIDWAY ★', w * 0.5, h * 0.74, w - 120);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: false,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.bannerStripe, nightEmissiveIntensity: 0.16
  });

  const matRearDecal = makeCanvasDecal('mat_sign_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333942';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK SIGN #04', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24V MARQUEE CIRCUIT', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.12, transparent: false });

  const matArrowDecal = makeCanvasDecal('mat_arrow_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.bannerText;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIDES →', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.primary);
    if (matByName.mat_sign_cream) matByName.mat_sign_cream.color.set(p.secondary);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.trim);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_plinth) matByName.mat_sign_plinth.color.set(p.plinth);
    if (matByName.mat_clown_skin) matByName.mat_clown_skin.color.set(p.skin);
    if (matByName.mat_clown_hair) matByName.mat_clown_hair.color.set(p.hair);
    if (matByName.mat_clown_hat) matByName.mat_clown_hat.color.set(p.hat);
    if (matByName.mat_clown_bowtie) matByName.mat_clown_bowtie.color.set(p.bowtie);
    if (matByName.mat_clown_smile) matByName.mat_clown_smile.color.set(p.nose);
    if (matByName.mat_clown_nose) {
      matByName.mat_clown_nose.color.set(p.nose);
      setDayEmissive(matByName.mat_clown_nose, p.nose, 0.06);
      setNightEmissive(matByName.mat_clown_nose, p.nose, 0.65);
    }
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.55);
    }
    if (matByName.mat_marquee_banner_decal) {
      setDayEmissive(matByName.mat_marquee_banner_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_marquee_banner_decal, p.bannerStripe, 0.16);
    }
  });

  // 1. Stepped Carnival Plinth & Anchor Hardware
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.45],
    [L.rPlinth * 0.90, L.plinthH * 0.56],
    [L.rPlinth * 0.86, L.plinthH * 0.88],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 12, [1.0, 1.0, 0.56]);
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.88, 0.055 * S, 0.34 * S, 0.016 * S, 2, smooth));
  const curbMesh = makeMesh('sign_plinth_curb', curbGeo, matBrass);
  curbMesh.position.set(0, L.plinthH + 0.018 * S, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.026 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.signW * 0.39), L.plinthH + 0.048 * S, sz * 0.115 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Twin Steel Posts, Collars, Finials & Crossbar
  const postLen = L.postTopY - L.plinthH + 0.03 * S;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.38, 0],
    [L.rPost * 1.38, 0.09 * S],
    [L.rPost * 1.04, 0.14 * S],
    [L.rPost, postLen - 0.06 * S],
    [L.rPost * 1.24, postLen - 0.02 * S],
    [L.rPost * 1.24, postLen],
    [0, postLen]
  ], 14);
  const collarRingGeo = new THREE.TorusGeometry(L.rPost * 1.24, 0.018 * S, 8, 16);
  const finialGeo = makeSmoothBlob(L.rPost * 1.32, { wSeg: 12, hSeg: 10, amp: 0.02, scaleY: 1.15, seed: 3 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`sign_post_${tag}`, postGeo, matPrimary));
    post.position.set(sx * L.postX, L.plinthH - 0.02 * S, 0);
    animGroup.add(post);

    const ringLow = makeMesh(`post_ring_low_${tag}`, collarRingGeo, matBrass);
    ringLow.rotation.x = Math.PI * 0.5;
    ringLow.position.set(sx * L.postX, L.signBotY * 0.62, 0);
    animGroup.add(ringLow);

    const ringMid = makeMesh(`post_ring_mid_${tag}`, collarRingGeo, matCream);
    ringMid.rotation.x = Math.PI * 0.5;
    ringMid.position.set(sx * L.postX, L.signBotY - 0.06 * S, 0);
    animGroup.add(ringMid);

    const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx * L.postX, L.postTopY + 0.055 * S, 0);
    animGroup.add(finial);
  }
  postGeo.dispose();
  collarRingGeo.dispose();
  finialGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2.0, 0.08 * S, 0.072 * S, 0.016 * S, 2, smooth));
  const crossbar = makeMesh('sign_lower_crossbar', crossbarGeo, matSteel);
  crossbar.position.set(0, L.signBotY * 0.62, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.065 * S], [0.14 * S, 0.065 * S], [0.18 * S, 0], [0.14 * S, -0.065 * S], [-0.14 * S, -0.065 * S], [-0.18 * S, 0]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const badge = makeMesh('crossbar_center_badge', badgeGeo, matBrass);
  badge.position.set(0, L.signBotY * 0.62, 0.036 * S);
  animGroup.add(badge);
  badgeGeo.dispose();

  // 3. Main Recessed Marquee Cabinet & Cornice Trim
  const marqueeGeo = makeRecessedPanel(L.signW, L.signH, L.signD, 0.085 * S, 0.052 * S, 0.018 * S, { upAxis: '+z' });
  const marqueeMesh = markNamedPart(makeMesh('marquee_cabinet', marqueeGeo, matPrimary));
  marqueeMesh.position.set(0, L.signCenterY, 0);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.08 * S, 0.068 * S, L.signD + 0.045 * S, 0.016 * S, 2, smooth));
  const topCornice = makeMesh('marquee_cornice_top', corniceGeo, matBrass);
  topCornice.position.set(0, L.signTopY + 0.022 * S, 0);
  animGroup.add(topCornice);

  const botCornice = makeMesh('marquee_cornice_bot', corniceGeo, matBrass);
  botCornice.position.set(0, L.signBotY - 0.022 * S, 0);
  animGroup.add(botCornice);
  corniceGeo.dispose();

  const bannerPanelGeo = makeRoundedBox(L.signW - 0.19 * S, L.signH - 0.19 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  const bannerPanel = makeMesh('marquee_banner_panel', bannerPanelGeo, matCream);
  bannerPanel.position.set(0, L.signCenterY, L.signD * 0.5 - 0.044 * S);
  animGroup.add(bannerPanel);
  bannerPanelGeo.dispose();

  mountSurfaceDecal('marquee_front_graphic', bannerPanel, matSignDecal, [L.signW - 0.21 * S, L.signH - 0.21 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Engineering Details: Rear Stencil, Junction Box, Conduit & X-Braces
  mountSurfaceDecal('marquee_rear_stencil', marqueeMesh, matRearDecal, [0.46 * S, 0.22 * S], {
    face: '-z',
    offsetUV: [-0.22 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.09 * S, 0.014 * S, 2, smooth));
  const jbox = markNamedPart(makeMesh('rear_junction_box', jboxGeo, matSteel));
  jbox.position.set(L.postX * 0.58, L.signCenterY - 0.04 * S, -L.signD * 0.5 - 0.038 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.postX * 0.58, L.signCenterY - 0.16 * S, -L.signD * 0.5 - 0.045 * S],
    [L.postX * 0.84, L.signBotY - 0.10 * S, -L.rPost - 0.025 * S],
    [L.postX, L.signBotY * 0.55, -L.rPost - 0.022 * S],
    [L.postX, L.plinthH + 0.02 * S, -L.rPost - 0.022 * S]
  ], 0.018 * S, 16, 8);
  const conduit = makeMesh('rear_power_conduit', conduitGeo, matSteel);
  animGroup.add(conduit);
  conduitGeo.dispose();

  makeStrutBetween('rear_brace_a', [-L.postX + 0.03 * S, L.signBotY * 0.62, -0.02 * S], [L.postX - 0.03 * S, L.signBotY + 0.06 * S, -L.signD * 0.35], 0.016 * S, matSteel, { parent: animGroup });
  makeStrutBetween('rear_brace_b', [L.postX - 0.03 * S, L.signBotY * 0.62, -0.02 * S], [-L.postX + 0.03 * S, L.signBotY + 0.06 * S, -L.signD * 0.35], 0.016 * S, matSteel, { parent: animGroup });

  // 4. Optional Perimeter Marquee Chase Bulbs (Structure Knob 1)
  if (L.hasMarqueeBulbs) {
    const socketGeo = new THREE.CylinderGeometry(L.rBulb * 0.85, L.rBulb * 1.05, 0.018 * S, 8);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const topCount = Math.max(5, Math.round(signWidth * 4.2));
    const bulbZ = L.signD * 0.5 + 0.010 * S;
    const xSpan = L.signW * 0.5 - 0.046 * S;
    const ySpan = L.signH * 0.5 - 0.046 * S;

    let bIdx = 0;
    const addBulb = (bx, by) => {
      bIdx += 1;
      const cup = makeMesh(`marquee_socket_${bIdx}`, socketGeo, matBrass, false);
      cup.rotation.x = Math.PI * 0.5;
      cup.position.set(bx, by, bulbZ - 0.006 * S);
      animGroup.add(cup);

      const bulb = makeMesh(`marquee_bulb_${bIdx}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, bulbZ + 0.012 * S);
      animGroup.add(bulb);
    };

    for (let i = 0; i < topCount; i++) {
      const t = i / (topCount - 1);
      const bx = -xSpan + t * (xSpan * 2);
      addBulb(bx, L.signCenterY + ySpan);
      addBulb(bx, L.signCenterY - ySpan);
    }
    for (const sy of [-0.34, 0.34]) {
      addBulb(-xSpan, L.signCenterY + ySpan * sy);
      addBulb(xSpan, L.signCenterY + ySpan * sy);
    }
    socketGeo.dispose();
    bulbGeo.dispose();
  }

  // 5. Optional Cantilevered Side Arrow Sign (Structure Knob 2)
  if (L.hasSideArrow) {
    const arrowX = L.postX + 0.38 * S;
    const arrowY = L.signBotY * 0.78;
    const arrowPts = [
      [-0.30 * S, 0.14 * S],
      [0.14 * S, 0.14 * S],
      [0.14 * S, 0.21 * S],
      [0.36 * S, 0.0],
      [0.14 * S, -0.21 * S],
      [0.14 * S, -0.14 * S],
      [-0.30 * S, -0.14 * S]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.072 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const arrowMesh = markNamedPart(makeMesh('side_arrow_board', arrowGeo, matPrimary));
    arrowMesh.position.set(arrowX, arrowY, 0);
    animGroup.add(arrowMesh);
    arrowGeo.dispose();

    const arrowPlateGeo = makeRoundedBox(0.38 * S, 0.20 * S, 0.014 * S, 0.006 * S, 1, 2.5);
    const arrowPlate = makeMesh('side_arrow_plate', arrowPlateGeo, matCream);
    arrowPlate.position.set(arrowX - 0.06 * S, arrowY, 0.042 * S);
    animGroup.add(arrowPlate);
    arrowPlateGeo.dispose();

    mountSurfaceDecal('side_arrow_graphic', arrowPlate, matArrowDecal, [0.35 * S, 0.17 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    makeStrutBetween('arrow_bracket_top', [L.postX, arrowY + 0.08 * S, 0], [arrowX - 0.24 * S, arrowY + 0.08 * S, 0], 0.018 * S, matBrass, { parent: animGroup });
    makeStrutBetween('arrow_bracket_bot', [L.postX, arrowY - 0.08 * S, 0], [arrowX - 0.24 * S, arrowY - 0.08 * S, 0], 0.018 * S, matBrass, { parent: animGroup });

    const tipBulbGeo = new THREE.SphereGeometry(L.rBulb * 0.85, 8, 6);
    for (const [ti, bx, by] of [[1, 0.24, 0.0], [2, 0.16, 0.13], [3, 0.16, -0.13]]) {
      const tb = makeMesh(`arrow_tip_bulb_${ti}`, tipBulbGeo, matBulb, false);
      tb.position.set(arrowX + bx * S, arrowY + by * S, 0.048 * S);
      animGroup.add(tb);
    }
    tipBulbGeo.dispose();
  }

  // 6. Hero Sculpted Vinyl Clown Head Topper, Ruffled Collar, Spinning Bow Tie & Tilted Top Hat
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, 0.10 * S],
    [0.10 * S, 0.16 * S],
    [0, 0.16 * S]
  ], 14);
  const neckPedestal = makeMesh('clown_neck_pedestal', neckGeo, matBrass);
  neckPedestal.position.set(0, L.signTopY + 0.01 * S, 0);
  animGroup.add(neckPedestal);
  neckGeo.dispose();

  const pleatGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.56, scaleZ: 1.15, seed: 11 });
  const pleatCount = 10;
  for (let i = 0; i < pleatCount; i++) {
    const ang = (i / pleatCount) * Math.PI * 2;
    const pleat = makeMesh(`clown_collar_pleat_${i + 1}`, pleatGeo, i % 2 === 0 ? matCream : matPrimary);
    pleat.position.set(Math.sin(ang) * 0.19 * S, L.collarY + 0.045 * S, Math.cos(ang) * 0.16 * S);
    pleat.rotation.y = ang;
    animGroup.add(pleat);
  }
  pleatGeo.dispose();

  const headGeo = makeVinylHead(L.headH, 24);
  const headMesh = markNamedPart(makeMesh('clown_head_sculpt', headGeo, matSkin));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Stylized Eyes, Eyebrows, Rosy Cheeks, Glossy Nose & Smile
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyePos = evalVinylHeadPoint(L.headH, sx * 25, 10, 0.006 * S);
    const eyeRes = buildStylizedEye(`clown_eye_${tag}`, {
      radius: 0.058 * S,
      irisColor: pal.hat,
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true,
      skinMat: matSkin
    });
    eyeRes.group.position.set(eyePos[0], L.headCenterY + eyePos[1], eyePos[2]);
    eyeRes.group.rotation.y = sx * 0.34;
    animGroup.add(eyeRes.group);

    const browPos = evalVinylHeadPoint(L.headH, sx * 25, 30, 0.008 * S);
    const browGeo = makeTaperedTube([
      [-0.042 * S, -0.012 * S, 0],
      [0, 0.014 * S, 0.008 * S],
      [0.042 * S, -0.008 * S, 0]
    ], [0.009 * S, 0.013 * S, 0.009 * S], 10, 8);
    const brow = makeMesh(`clown_brow_${tag}`, browGeo, matHair);
    brow.position.set(browPos[0], L.headCenterY + browPos[1], browPos[2]);
    brow.rotation.y = sx * 0.36;
    animGroup.add(brow);
    browGeo.dispose();

    const cheekPos = evalVinylHeadPoint(L.headH, sx * 42, -10, 0.005 * S);
    const cheekGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.12, scaleY: 0.85, scaleZ: 0.55, seed: 5 });
    const cheek = makeMesh(`clown_cheek_${tag}`, cheekGeo, matBlush);
    cheek.position.set(cheekPos[0], L.headCenterY + cheekPos[1], cheekPos[2]);
    cheek.rotation.y = sx * 0.62;
    animGroup.add(cheek);
    cheekGeo.dispose();
  }

  const nosePos = evalVinylHeadPoint(L.headH, 0, -2, 0.032 * S);
  const noseGeo = makeSmoothBlob(L.rNose, { wSeg: 14, hSeg: 12, amp: 0.02, scaleX: 1.05, scaleY: 0.98, scaleZ: 1.05, seed: 9 });
  const noseMesh = markNamedPart(makeMesh('clown_red_nose', noseGeo, matNose));
  noseMesh.position.set(nosePos[0], L.headCenterY + nosePos[1], nosePos[2]);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const smilePts = [-36, -20, 0, 20, 36].map((az) => {
    const el = -24 + Math.abs(az) * 0.24;
    const pt = evalVinylHeadPoint(L.headH, az, el, 0.010 * S);
    return [pt[0], L.headCenterY + pt[1], pt[2]];
  });
  const smileGeo = makeTaperedTube(smilePts, [0.012 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.012 * S], 16, 10);
  const smileMesh = makeMesh('clown_smile_lip', smileGeo, matSmile);
  animGroup.add(smileMesh);
  smileGeo.dispose();

  // Fluffy Side Hair Curls (azimuth ±86..±112, strictly clear of front face)
  const curlGeo = makeSmoothBlob(L.rCurl, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 2.6, seed: 17 });
  const curlSpecs = [
    [90, 28, 1.00],
    [102, 8, 1.08],
    [94, -12, 0.92]
  ];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let ci = 0; ci < curlSpecs.length; ci++) {
      const [az, el, sc] = curlSpecs[ci];
      const pt = evalVinylHeadPoint(L.headH, sx * az, el, 0.036 * S);
      const curl = makeMesh(`clown_hair_curl_${tag}_${ci + 1}`, curlGeo, matHair);
      curl.position.set(pt[0], L.headCenterY + pt[1], pt[2]);
      curl.scale.setScalar(sc);
      animGroup.add(curl);
    }
  }
  curlGeo.dispose();

  // Hero Asymmetric Tilted Carnival Top Hat
  const hatPivot = mountPivotAtLocal('clown_hat_anchor', animGroup, [0.055 * S, L.headCenterY + L.headH * 0.43, -0.01 * S]);
  const hatTilt = makeOffsetGroup(hatPivot, 'clown_hat_tilt_offset', { rot: [-0.08, 0.12, -0.24] });

  const hatGeo = makeLatheProfile([
    [0, 0],
    [0.21 * S, 0],
    [0.21 * S, 0.034 * S],
    [0.135 * S, 0.048 * S],
    [0.158 * S, 0.27 * S],
    [0.145 * S, 0.29 * S],
    [0, 0.29 * S]
  ], 18);
  const hatMesh = markNamedPart(makeMesh('clown_top_hat', hatGeo, matHat));
  hatTilt.add(hatMesh);
  hatGeo.dispose();

  const hatBandGeo = makeLatheProfile([
    [0, 0.042 * S],
    [0.144 * S, 0.042 * S],
    [0.150 * S, 0.105 * S],
    [0, 0.105 * S]
  ], 18);
  const hatBand = makeMesh('clown_hat_band', hatBandGeo, matBrass);
  hatTilt.add(hatBand);
  hatBandGeo.dispose();

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = i % 2 === 0 ? 0.056 * S : 0.025 * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const hatStar = makeMesh('clown_hat_star_pin', starGeo, matBulb, false);
  hatStar.position.set(0.055 * S, 0.115 * S, 0.148 * S);
  hatStar.rotation.y = 0.34;
  hatTilt.add(hatStar);
  starGeo.dispose();

  // Spinning Polka-Dot Bow Tie (Zeroed Rest Pose + Idle Motion)
  const bowtiePivot = markNamedPart(mountPivotAtLocal('bowtie_pivot', animGroup, [0, L.collarY + 0.055 * S, 0.215 * S], {
    role: 'spinner_accent',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));

  const wingPts = [
    [0.015 * S, 0.024 * S],
    [0.165 * S, 0.088 * S],
    [0.185 * S, 0],
    [0.165 * S, -0.088 * S],
    [0.015 * S, -0.024 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const wingL = makeMesh('bowtie_wing_l', wingGeo, matBowtie);
  bowtiePivot.add(wingL);
  const wingR = makeMesh('bowtie_wing_r', wingGeo, matBowtie);
  wingR.rotation.y = Math.PI;
  bowtiePivot.add(wingR);
  wingGeo.dispose();

  const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.052 * S, 0.018 * S, 2, smooth));
  const knotMesh = makeMesh('bowtie_center_knot', knotGeo, matBrass);
  bowtiePivot.add(knotMesh);
  knotGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth * 0.58 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.postX - L.rPost - 0.02 * S, L.signBotY * 0.78, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clown_sign_bounds',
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