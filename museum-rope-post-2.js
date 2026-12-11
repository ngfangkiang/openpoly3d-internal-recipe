// Asset: museum_rope_post | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Twin-post royal museum velvet rope stanchion with optional exhibit plaque & double-tier VIP rope
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'museum_rope_post',
  name: 'Museum Rope Post',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crowd_barrier', 'gallery_fixture', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'stanchion', 'velvet_rope', 'barrier', 'royal_curator', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left modular barrier alignment anchor for chaining adjacent stanchion spans',
    snap_right: 'Right modular barrier alignment anchor for chaining adjacent stanchion spans',
    top_stack: 'Right post finial crown anchor for status markers or directional toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'obsidian_chrome', 'antique_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.90,
      max: 1.70,
      step: 0.05
    },
    hasInfoPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDoubleRope: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Gallery',
      values: { colorway: 'royal_brass', accentColor: '', spanWidth: 1.30, hasInfoPlaque: true, hasDoubleRope: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Span',
      values: { colorway: 'obsidian_chrome', accentColor: '', spanWidth: 0.90, hasInfoPlaque: false, hasDoubleRope: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand VIP Double Rope',
      values: { colorway: 'royal_brass', accentColor: '', spanWidth: 1.70, hasInfoPlaque: true, hasDoubleRope: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', spanWidth: 1.35, hasInfoPlaque: true, hasDoubleRope: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Double Rope No Sign',
      values: { colorway: 'obsidian_chrome', accentColor: '#2F6FD6', spanWidth: 1.50, hasInfoPlaque: false, hasDoubleRope: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_display_vitrine',
    'gallery_marble_pedestal',
    'museum_velvet_bench',
    'exhibit_info_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'obsidian_chrome', 'antique_bronze'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 0.90, 1.70, 1.30);
  const hasInfoPlaque = options.hasInfoPlaque !== undefined ? Boolean(options.hasInfoPlaque) : true;
  const hasDoubleRope = options.hasDoubleRope !== undefined ? Boolean(options.hasDoubleRope) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, spanWidth, hasInfoPlaque, hasDoubleRope, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_brass:     { metal: '#D4A24C', trim: '#B38232', plinth: '#2F343D', rubber: '#23272E', rope: '#A81D32', card: '#FFF6E5', glow: '#FF9E2C' },
    obsidian_chrome: { metal: '#C6D0DC', trim: '#8E9AA8', plinth: '#3B424D', rubber: '#1F2329', rope: '#244C9E', card: '#F4F7FA', glow: '#00E5FF' },
    antique_bronze:  { metal: '#9E7748', trim: '#6B4D2C', plinth: '#4A392C', rubber: '#26211E', rope: '#246948', card: '#F7EFE0', glow: '#FFAD42' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const ropeHex = resolveHex(accentColor, pal.rope);
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    spanW: spanWidth * S,
    halfSpan: spanWidth * 0.5 * S,
    postH: 0.98 * S,
    rRubber: 0.168 * S,
    rubberH: 0.018 * S,
    rPlinth: 0.158 * S,
    plinthTopY: 0.074 * S,
    rShaftBot: 0.036 * S,
    rShaftTop: 0.029 * S,
    rCollar: 0.044 * S,
    rEyelet: 0.018 * S,
    rEyeletTube: 0.006 * S,
    rRope: 0.023 * S,
    rFerrule: 0.027 * S,
    ropeHookY: 0.84 * S,
    lowerRopeHookY: 0.50 * S,
    ropeSag: clamp(spanWidth * 0.19, 0.16, 0.30, 0.24) * S,
    lowerRopeSag: clamp(spanWidth * 0.14, 0.12, 0.22, 0.18) * S,
    finialBaseY: 0.868 * S,
    plaqueW: 0.34 * S,
    plaqueH: 0.24 * S,
    plaqueD: 0.028 * S,
    plaqueStemH: 0.14 * S
  });

  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stanchion_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
  });
  const matPlinth = makeMat('mat_stanchion_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.46, metalness: 0.04
  });
  const matRubber = makeMat('mat_stanchion_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_velvet_rope', 'cloth_accent', {
    color: ropeHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCard = makeMat('mat_plaque_card', 'primary_surface', {
    color: pal.card, roughness: 0.62, metalness: 0.02
  });
  const matGlow = makeMat('mat_stanchion_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const rCol = rHex(applied.accentColor, p.rope);
    const gCol = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_trim) matByName.mat_stanchion_trim.color.set(p.trim);
    if (matByName.mat_stanchion_plinth) matByName.mat_stanchion_plinth.color.set(p.plinth);
    if (matByName.mat_stanchion_rubber) matByName.mat_stanchion_rubber.color.set(p.rubber);
    if (matByName.mat_velvet_rope) matByName.mat_velvet_rope.color.set(rCol);
    if (matByName.mat_plaque_card) matByName.mat_plaque_card.color.set(p.card);
    if (matByName.mat_stanchion_glow) {
      matByName.mat_stanchion_glow.color.set(gCol);
      setDayEmissive(matByName.mat_stanchion_glow, gCol, 0.08);
      setNightEmissive(matByName.mat_stanchion_glow, gCol, 1.45);
    }
  });

  const radialSeg = lodSeg(18, 10);
  const rubberGeo = makeLatheProfile([
    [0, 0],
    [L.rRubber, 0],
    [L.rRubber, L.rubberH * 0.72],
    [L.rRubber - 0.008 * S, L.rubberH],
    [0, L.rubberH]
  ], radialSeg);

  const plinthGeo = makeLatheProfile([
    [0, L.rubberH - 0.004 * S],
    [L.rPlinth, L.rubberH - 0.004 * S],
    [L.rPlinth, L.rubberH + 0.014 * S],
    [L.rPlinth * 0.88, L.rubberH + 0.036 * S],
    [L.rPlinth * 0.62, L.plinthTopY - 0.008 * S],
    [L.rShaftBot * 1.65, L.plinthTopY],
    [0, L.plinthTopY]
  ], radialSeg);

  const baseCollarGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.010 * S],
    [L.rShaftBot * 1.72, L.plinthTopY - 0.010 * S],
    [L.rShaftBot * 1.66, L.plinthTopY + 0.014 * S],
    [L.rShaftBot * 1.32, L.plinthTopY + 0.034 * S],
    [L.rShaftBot * 1.08, L.plinthTopY + 0.044 * S],
    [0, L.plinthTopY + 0.044 * S]
  ], radialSeg);

  const baseGlowGeo = new THREE.TorusGeometry(L.rPlinth * 0.90, 0.007 * S, 8, radialSeg);
  baseGlowGeo.rotateX(Math.PI * 0.5);

  const shaftGeo = makeLatheProfile([
    [0, L.plinthTopY + 0.025 * S],
    [L.rShaftBot, L.plinthTopY + 0.025 * S],
    [L.rShaftBot * 1.12, L.plinthTopY + 0.065 * S],
    [L.rShaftBot * 0.94, L.plinthTopY + 0.115 * S],
    [L.rShaftTop * 1.04, L.lowerRopeHookY - 0.04 * S],
    [L.rShaftTop * 1.18, L.lowerRopeHookY],
    [L.rShaftTop * 1.02, L.lowerRopeHookY + 0.04 * S],
    [L.rShaftTop, L.ropeHookY - 0.042 * S],
    [L.rShaftTop * 1.10, L.finialBaseY],
    [0, L.finialBaseY]
  ], radialSeg);

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rCollar * 0.92, -0.024 * S],
    [L.rCollar, -0.016 * S],
    [L.rCollar, 0.016 * S],
    [L.rCollar * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], radialSeg);

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rShaftTop * 1.15, 0],
    [L.rShaftTop * 0.92, 0.018 * S],
    [L.rShaftTop * 1.56, 0.048 * S],
    [L.rShaftTop * 1.62, 0.070 * S],
    [L.rShaftTop * 1.24, 0.098 * S],
    [L.rShaftTop * 0.45, 0.112 * S],
    [0, 0.118 * S]
  ], radialSeg);

  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, L.rEyeletTube, 8, 12);

  for (const [sideIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const sgn = sx[1];
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;
    const postGroup = makeGroup(`stanchion_post_${tag}`);
    postGroup.position.set(px, 0, 0);
    animGroup.add(postGroup);

    postGroup.add(makeMesh(`stanchion_rubber_pad_${tag}`, rubberGeo, matRubber));
    postGroup.add(markNamedPart(makeMesh(`stanchion_plinth_${tag}`, plinthGeo, matPlinth)));
    postGroup.add(makeMesh(`stanchion_base_collar_${tag}`, baseCollarGeo, matMetal));

    const glowRing = makeMesh(`stanchion_base_glow_${tag}`, baseGlowGeo, matGlow, false);
    glowRing.position.set(0, L.rubberH + 0.032 * S, 0);
    postGroup.add(glowRing);

    postGroup.add(markNamedPart(makeMesh(`stanchion_shaft_${tag}`, shaftGeo, matMetal)));

    const upperCollar = markNamedPart(makeMesh(`stanchion_ring_collar_${tag}`, collarGeo, matTrim));
    upperCollar.position.set(0, L.ropeHookY, 0);
    postGroup.add(upperCollar);

    for (let e = 0; e < 4; e++) {
      const ang = (e * Math.PI) * 0.5;
      const eye = makeMesh(`stanchion_eyelet_${tag}_${e}`, eyeletGeo, matMetal);
      eye.position.set(Math.cos(ang) * (L.rCollar + L.rEyelet * 0.65), L.ropeHookY, Math.sin(ang) * (L.rCollar + L.rEyelet * 0.65));
      eye.rotation.y = ang + Math.PI * 0.5;
      postGroup.add(eye);
    }

    if (hasDoubleRope) {
      const midCollar = makeMesh(`stanchion_mid_collar_${tag}`, collarGeo, matTrim);
      midCollar.position.set(0, L.lowerRopeHookY, 0);
      postGroup.add(midCollar);

      const midEye = makeMesh(`stanchion_mid_eyelet_${tag}`, eyeletGeo, matMetal);
      midEye.position.set(-sgn * (L.rCollar + L.rEyelet * 0.65), L.lowerRopeHookY, 0);
      midEye.rotation.y = Math.PI * 0.5;
      postGroup.add(midEye);
    }

    if (!(hasInfoPlaque && sideIdx === 0)) {
      const finial = markNamedPart(makeMesh(`stanchion_finial_${tag}`, finialGeo, matMetal));
      finial.position.set(0, L.finialBaseY, 0);
      postGroup.add(finial);
    }
  }

  rubberGeo.dispose();
  plinthGeo.dispose();
  baseCollarGeo.dispose();
  baseGlowGeo.dispose();
  shaftGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  eyeletGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rFerrule * 1.04, -0.022 * S],
    [L.rFerrule, 0.012 * S],
    [L.rFerrule * 0.78, 0.032 * S],
    [L.rFerrule * 0.42, 0.044 * S],
    [0, 0.048 * S]
  ], lodSeg(12, 8));
  const claspGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 8, 12);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const upVec = new THREE.Vector3(0, 1, 0);

  const buildVelvetRopeTier = (tierName, hookY, sag) => {
    const xEyeInner = L.halfSpan - L.rCollar - L.rEyelet * 1.15;
    const xRopeHalf = Math.max(0.18 * S, xEyeInner - 0.056 * S);
    const yRopeEnd = hookY - 0.014 * S;
    const pts = [];
    const radii = [];
    const sampleCount = 15;
    for (let i = 0; i < sampleCount; i++) {
      const t = i / (sampleCount - 1);
      const u = t * 2 - 1;
      const x = u * xRopeHalf;
      const y = yRopeEnd - sag * (1 - u * u);
      pts.push([x, y, 0]);
      radii.push(L.rRope * (1.0 + 0.14 * (1 - u * u)));
    }
    const ropeGeo = makeTaperedTube(pts, radii, lodSeg(24, 14), lodSeg(10, 8), { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${tierName}`, ropeGeo, matVelvet));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const dirOut = new THREE.Vector3(sgn * xRopeHalf, 2 * sag, 0).normalize();
      const ferrule = makeMesh(`rope_ferrule_${tierName}_${tag}`, ferruleGeo, matMetal);
      ferrule.position.set(sgn * xRopeHalf, yRopeEnd, 0);
      ferrule.quaternion.setFromUnitVectors(upVec, dirOut);
      animGroup.add(ferrule);

      const clasp = makeMesh(`rope_clasp_${tierName}_${tag}`, claspGeo, matTrim);
      clasp.position.set(sgn * (xEyeInner - 0.018 * S), hookY - 0.004 * S, 0);
      animGroup.add(clasp);

      const latch = makeMesh(`rope_latch_${tierName}_${tag}`, latchGeo, matMetal);
      latch.position.set(sgn * (xRopeHalf + 0.022 * S), yRopeEnd + 0.012 * S, 0.012 * S);
      animGroup.add(latch);
    }
  };

  buildVelvetRopeTier('upper', L.ropeHookY, L.ropeSag);
  if (hasDoubleRope) {
    buildVelvetRopeTier('lower', L.lowerRopeHookY, L.lowerRopeSag);
  }
  ferruleGeo.dispose();
  claspGeo.dispose();
  latchGeo.dispose();

  if (hasInfoPlaque) {
    const px = -L.halfSpan;
    const stemGeo = makeLatheProfile([
      [0, 0],
      [L.rShaftTop * 1.18, 0],
      [L.rShaftTop * 0.92, 0.022 * S],
      [L.rShaftTop * 0.62, L.plaqueStemH * 0.65],
      [L.rShaftTop * 0.88, L.plaqueStemH],
      [0, L.plaqueStemH]
    ], lodSeg(14, 10));
    const stem = markNamedPart(makeMesh('plaque_stem', stemGeo, matMetal));
    stem.position.set(px, L.finialBaseY, 0);
    animGroup.add(stem);
    stemGeo.dispose();

    const plaqueTilt = makeGroup('plaque_tilt_offset');
    plaqueTilt.position.set(px, L.finialBaseY + L.plaqueStemH + L.plaqueH * 0.44, 0.006 * S);
    plaqueTilt.rotation.x = -0.18;
    animGroup.add(plaqueTilt);

    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.plaqueW, L.plaqueH, L.plaqueD, 0.020 * S, 0.009 * S, 0.006 * S, { upAxis: '+z' }
    ));
    const plaqueFrame = markNamedPart(makeMesh('plaque_frame', frameGeo, matMetal));
    plaqueTilt.add(plaqueFrame);
    frameGeo.dispose();

    const cardW = L.plaqueW - 0.044 * S;
    const cardH = L.plaqueH - 0.044 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, 0.008 * S, 0.002 * S, 1, 2.8);
    const plaqueCard = makeMesh('plaque_card', cardGeo, matCard);
    plaqueCard.position.set(0, 0, L.plaqueD * 0.5 - 0.007 * S);
    plaqueTilt.add(plaqueCard);
    cardGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_face_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.card;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9E7432';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(30, 30, w - 60, h - 60);

      ctx2d.fillStyle = '#2B2F38';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ROYAL GALLERY', w * 0.5, h * 0.34, w - 96);

      ctx2d.fillStyle = '#A81D32';
      ctx2d.fillRect(w * 0.24, h * 0.42, w * 0.52, 5);

      ctx2d.fillStyle = '#3A3F4A';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('PLEASE DO NOT TOUCH', w * 0.5, h * 0.62, w - 96);

      ctx2d.fillStyle = '#6E7582';
      ctx2d.font = '22px sans-serif';
      ctx2d.fillText('PERMANENT COLLECTION', w * 0.5, h * 0.78, w - 96);
    }, { width: 512, height: 320, transparent: false, roughness: 0.44, metalness: 0.04 });

    mountSurfaceDecal('plaque_face_decal', plaqueCard, matPlaqueDecal, [cardW * 0.96, cardH * 0.96], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: plaqueTilt
    });

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.86, L.plaqueH * 0.82, 0.010 * S, 0.004 * S, 1, 2.8));
    const backPlate = makeMesh('plaque_back_plate', backPlateGeo, matTrim);
    backPlate.position.set(0, 0, -L.plaqueD * 0.5 - 0.003 * S);
    plaqueTilt.add(backPlate);
    backPlateGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.085 * S, 0.026 * S, 0.006 * S, 1, 2.6));
    const yoke = makeMesh('plaque_mount_yoke', yokeGeo, matMetal);
    yoke.position.set(0, -L.plaqueH * 0.34, -L.plaqueD * 0.5 - 0.010 * S);
    plaqueTilt.add(yoke);
    yokeGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const screw = makeMesh(`plaque_back_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
        screw.position.set(sx * (L.plaqueW * 0.36), sy * (L.plaqueH * 0.32), -L.plaqueD * 0.5 - 0.009 * S);
        plaqueTilt.add(screw);
      }
    }
    screwGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.56, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const lightHood = makeMesh('plaque_light_hood', hoodGeo, matTrim);
    lightHood.position.set(0, L.plaqueH * 0.5 + 0.006 * S, L.plaqueD * 0.5 + 0.010 * S);
    plaqueTilt.add(lightHood);
    hoodGeo.dispose();

    const lightStripGeo = makeRoundedBox(L.plaqueW * 0.46, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6);
    const lightStrip = makeMesh('plaque_light_strip', lightStripGeo, matGlow, false);
    lightStrip.position.set(0, L.plaqueH * 0.5 - 0.005 * S, L.plaqueD * 0.5 + 0.018 * S);
    plaqueTilt.add(lightStrip);
    lightStripGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-L.halfSpan - L.rRubber, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small'], provides: 'prop_small'
  });
  addSocket('snap_right', animGroup, [L.halfSpan + L.rRubber, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small'], provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [L.halfSpan, L.postH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const totalPostH = hasInfoPlaque ? L.finialBaseY + L.plaqueStemH + L.plaqueH : L.postH;
  addCollider({
    name: 'col_stanchion_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, totalPostH * 0.5, 0],
    halfExtents: [L.rRubber, totalPostH * 0.5, L.rRubber],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stanchion_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.postH * 0.5, 0],
    halfExtents: [L.rRubber, L.postH * 0.5, L.rRubber],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rope_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.ropeHookY * 0.55, 0],
    halfExtents: [Math.max(0.1 * S, L.halfSpan - L.rRubber * 0.5), L.ropeHookY * 0.45, 0.045 * S],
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