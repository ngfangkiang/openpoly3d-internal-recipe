// Asset: velvet_rope | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator brass stanchion pair with draped catenary velvet rope, snap clasps & optional VIP placard
// Archetype: ergonomic_furniture | Rig: static_diorama

export const meta = {
  id: 'velvet_rope',
  name: 'Velvet Rope Stanchion',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crowd_barrier', 'gallery_fixture', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'velvet', 'rope', 'stanchion', 'vip', 'barrier', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Floor-level front approach anchor facing +Z in front of the velvet rope barrier',
    snap_left: 'Outer eyelet on the left stanchion (-X) for chaining adjacent velvet ropes',
    snap_right: 'Outer eyelet on the right stanchion (+X) for chaining adjacent velvet ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'gala_emerald', 'obsidian_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.00,
      max: 2.20,
      step: 0.10
    },
    ropeSag: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.14,
      max: 0.38,
      step: 0.04
    },
    hasPlacard: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Museum Barrier',
      values: { colorway: 'royal_crimson', accentColor: '', spanWidth: 1.50, ropeSag: 0.26, hasPlacard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gallery Span',
      values: { colorway: 'gala_emerald', accentColor: '', spanWidth: 1.00, ropeSag: 0.16, hasPlacard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Red-Carpet Entry',
      values: { colorway: 'royal_crimson', accentColor: '', spanWidth: 2.20, ropeSag: 0.36, hasPlacard: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'VIP Gala Night Glow',
      values: { colorway: 'obsidian_vip', accentColor: '#FF3B6B', spanWidth: 1.60, ropeSag: 0.28, hasPlacard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Twin Stanchions',
      values: { colorway: 'gala_emerald', accentColor: '#00E5FF', spanWidth: 1.80, ropeSag: 0.22, hasPlacard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_display_pedestal',
    'gallery_info_lectern',
    'framed_canvas_painting',
    'velvet_gallery_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'gala_emerald', 'obsidian_vip'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.00, 2.20, 1.50);
  const ropeSag = clamp(options.ropeSag, 0.14, 0.38, 0.26);
  const hasPlacard = options.hasPlacard !== undefined ? Boolean(options.hasPlacard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, spanWidth, ropeSag, hasPlacard, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_crimson: {
      metal: '#D4A24C',
      trim: '#B68434',
      rubber: '#2A2524',
      velvet: '#9E1F32',
      tassel: '#E6BA56',
      glow: '#FF9E2C',
      plaqueBg: '#241819',
      plaqueInk: '#F6DCA0'
    },
    gala_emerald: {
      metal: '#BCC8D4',
      trim: '#8E9CAB',
      rubber: '#252A32',
      velvet: '#1E6B4B',
      tassel: '#D8E3EE',
      glow: '#00E5FF',
      plaqueBg: '#142621',
      plaqueInk: '#E4F5EC'
    },
    obsidian_vip: {
      metal: '#363C47',
      trim: '#D98C6C',
      rubber: '#1C1F26',
      velvet: '#254496',
      tassel: '#E3A182',
      glow: '#FF3B6B',
      plaqueBg: '#191D29',
      plaqueInk: '#F4C6B2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = spanWidth * 0.5 * S;
  const rBase = 0.165 * S;
  const padH = 0.018 * S;
  const baseH = 0.095 * S;
  const postH = 0.96 * S;
  const rShaft = 0.026 * S;
  const rCollar = 0.042 * S;
  const collarY = postH - 0.14 * S;
  const rEyelet = 0.022 * S;
  const rRope = 0.027 * S;
  const sagDepth = ropeSag * S;
  const ferruleLen = 0.072 * S;
  const xClasp = halfSpan - rCollar - rEyelet * 1.45;
  const endSlopeAng = Math.atan2(2 * sagDepth, Math.max(0.15 * S, xClasp - ferruleLen * 0.65));
  const xRopeSpan = xClasp - Math.cos(endSlopeAng) * (ferruleLen * 0.65);
  const yRopeAnchor = collarY - Math.sin(endSlopeAng) * (ferruleLen * 0.65);
  const placardW = 0.28 * S;
  const placardH = 0.21 * S;
  const placardD = 0.028 * S;

  const L = strictLayout({
    S, halfSpan, rBase, padH, baseH, postH, rShaft, rCollar, collarY,
    rEyelet, rRope, sagDepth, ferruleLen, xClasp, endSlopeAng,
    xRopeSpan, yRopeAnchor, placardW, placardH, placardD
  });

  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stanchion_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_base_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_velvet_rope', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_tassel_gold', 'cloth_accent', {
    color: pal.tassel, roughness: 0.60, metalness: 0.16, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_glow_accent', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_trim) matByName.mat_stanchion_trim.color.set(p.trim);
    if (matByName.mat_base_rubber) matByName.mat_base_rubber.color.set(p.rubber);
    if (matByName.mat_velvet_rope) matByName.mat_velvet_rope.color.set(p.velvet);
    if (matByName.mat_tassel_gold) matByName.mat_tassel_gold.color.set(p.tassel);
    if (matByName.mat_glow_accent) {
      matByName.mat_glow_accent.color.set(gHex);
      setDayEmissive(matByName.mat_glow_accent, gHex, 0.12);
      setNightEmissive(matByName.mat_glow_accent, gHex, 1.35);
    }
  });

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 1.02, 0],
    [L.rBase * 1.02, L.padH * 0.68],
    [L.rBase * 0.96, L.padH],
    [0, L.padH]
  ], 20);

  const baseGeo = makeLatheProfile([
    [0, L.padH * 0.85],
    [L.rBase * 0.96, L.padH * 0.85],
    [L.rBase * 0.95, L.padH + 0.016 * S],
    [L.rBase * 0.86, L.padH + 0.028 * S],
    [L.rBase * 0.72, L.padH + 0.056 * S],
    [L.rBase * 0.42, L.padH + 0.082 * S],
    [L.rShaft * 1.65, L.padH + L.baseH],
    [0, L.padH + L.baseH]
  ], 22);

  const glowRingGeo = new THREE.TorusGeometry(L.rBase * 0.89, 0.0075 * S, 8, 24);
  glowRingGeo.rotateX(Math.PI * 0.5);

  const collarBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.75, 0],
    [L.rShaft * 1.82, 0.018 * S],
    [L.rShaft * 1.48, 0.044 * S],
    [L.rShaft * 1.18, 0.068 * S],
    [0, 0.068 * S]
  ], 16));

  const shaftTopY = L.collarY - 0.024 * S;
  const shaftBotY = L.padH + L.baseH - 0.012 * S;
  const shaftMidY = (shaftBotY + shaftTopY) * 0.5;
  const shaftGeo = makeLatheProfile([
    [0, shaftBotY],
    [L.rShaft * 1.06, shaftBotY],
    [L.rShaft * 1.02, shaftMidY - 0.028 * S],
    [L.rShaft * 1.24, shaftMidY],
    [L.rShaft * 1.02, shaftMidY + 0.028 * S],
    [L.rShaft * 0.96, shaftTopY],
    [0, shaftTopY]
  ], 16);

  const collarTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rShaft * 1.15, -0.032 * S],
    [L.rCollar, -0.018 * S],
    [L.rCollar * 1.04, 0],
    [L.rCollar, 0.018 * S],
    [L.rShaft * 1.18, 0.032 * S],
    [0, 0.032 * S]
  ], 18));

  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0065 * S, 8, 16);

  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.22, 0],
    [L.rShaft * 0.92, 0.026 * S],
    [L.rShaft * 1.30, 0.050 * S],
    [L.rShaft * 0.95, 0.068 * S],
    [0, 0.068 * S]
  ], 16);

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 0.95, 0.006 * S],
    [0.044 * S, 0.032 * S],
    [0.052 * S, 0.062 * S],
    [0.044 * S, 0.092 * S],
    [0.018 * S, 0.114 * S],
    [0.008 * S, 0.128 * S],
    [0, 0.132 * S]
  ], 18);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;

    const pad = markNamedPart(makeMesh(`stanchion_pad_${tag}`, padGeo, matRubber));
    pad.position.set(px, 0, 0);

    const base = markNamedPart(makeMesh(`stanchion_base_${tag}`, baseGeo, matMetal));
    base.position.set(px, 0, 0);

    const glowRing = makeMesh(`stanchion_glow_ring_${tag}`, glowRingGeo, matGlow, false);
    glowRing.position.set(px, L.padH + 0.024 * S, 0);

    const collarBot = makeMesh(`stanchion_collar_bot_${tag}`, collarBotGeo, matTrim);
    collarBot.position.set(px, L.padH + L.baseH - 0.010 * S, 0);

    const shaft = markNamedPart(makeMesh(`stanchion_shaft_${tag}`, shaftGeo, matMetal));
    shaft.position.set(px, 0, 0);

    const collarTop = markNamedPart(makeMesh(`stanchion_ring_collar_${tag}`, collarTopGeo, matTrim));
    collarTop.position.set(px, L.collarY, 0);

    const eyeletIn = makeMesh(`stanchion_eyelet_in_${tag}`, eyeletGeo, matMetal);
    eyeletIn.position.set(px - sgn * (L.rCollar + L.rEyelet * 0.55), L.collarY, 0);

    const eyeletOut = makeMesh(`stanchion_eyelet_out_${tag}`, eyeletGeo, matMetal);
    eyeletOut.position.set(px + sgn * (L.rCollar + L.rEyelet * 0.55), L.collarY, 0);

    const neck = makeMesh(`stanchion_neck_${tag}`, neckGeo, matTrim);
    neck.position.set(px, L.collarY + 0.024 * S, 0);

    animGroup.add(pad, base, glowRing, collarBot, shaft, collarTop, eyeletIn, eyeletOut, neck);

    if (sgn < 0 || !hasPlacard) {
      const finial = markNamedPart(makeMesh(`stanchion_finial_${tag}`, finialGeo, matMetal));
      finial.position.set(px, L.collarY + 0.082 * S, 0);
      animGroup.add(finial);
    }
  }

  padGeo.dispose();
  baseGeo.dispose();
  glowRingGeo.dispose();
  collarBotGeo.dispose();
  shaftGeo.dispose();
  collarTopGeo.dispose();
  eyeletGeo.dispose();
  neckGeo.dispose();
  finialGeo.dispose();

  const ropeSegs = 24;
  const ropePts = [];
  const ropeRadii = [];
  for (let i = 0; i <= ropeSegs; i++) {
    const u = (i / ropeSegs) * 2 - 1;
    const rx = u * L.xRopeSpan;
    const ry = L.yRopeAnchor - L.sagDepth * (1 - u * u);
    const bulge = 1 + 0.08 * (1 - u * u);
    ropePts.push([rx, ry, 0]);
    ropeRadii.push(L.rRope * bulge);
  }
  const ropeGeo = makeTaperedTube(ropePts, ropeRadii, 28, 12, { capEnds: true });
  const ropeMesh = markNamedPart(makeMesh('velvet_rope_main', ropeGeo, matVelvet));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.022 * S, 0.014 * S],
    [L.rRope * 1.24, 0.030 * S],
    [L.rRope * 1.32, L.ferruleLen * 0.85],
    [L.rRope * 1.16, L.ferruleLen],
    [0, L.ferruleLen]
  ], 14));

  const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const ropeBandGeo = new THREE.TorusGeometry(L.rRope * 1.14, 0.0065 * S, 8, 16);
  ropeBandGeo.rotateX(Math.PI * 0.5);

  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0.004 * S],
    [0.019 * S, 0.022 * S],
    [0.012 * S, 0.056 * S],
    [0.016 * S, 0.068 * S],
    [0.008 * S, 0.080 * S],
    [0, 0.084 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const cx = sgn * L.xClasp;
    const rotZ = sgn < 0 ? -(Math.PI * 0.5 + L.endSlopeAng) : (Math.PI * 0.5 + L.endSlopeAng);

    const clasp = markNamedPart(makeMesh(`rope_clasp_${tag}`, claspBodyGeo, matTrim));
    clasp.position.set(cx + sgn * 0.012 * S, L.collarY, 0);

    const ferrule = markNamedPart(makeMesh(`rope_ferrule_${tag}`, ferruleGeo, matMetal));
    ferrule.position.set(cx, L.collarY, 0);
    ferrule.rotation.z = rotZ;

    const bandDist = L.ferruleLen + 0.018 * S;
    const ropeBand = makeMesh(`rope_ring_band_${tag}`, ropeBandGeo, matTassel);
    ropeBand.position.set(
      cx - sgn * Math.cos(L.endSlopeAng) * bandDist,
      L.collarY - Math.sin(L.endSlopeAng) * bandDist,
      0
    );
    ropeBand.rotation.z = rotZ;

    animGroup.add(clasp, ferrule, ropeBand);

    if (hasPlacard) {
      const tassel = makeMesh(`rope_tassel_${tag}`, tasselGeo, matTassel);
      tassel.position.set(
        cx - sgn * Math.cos(L.endSlopeAng) * (L.ferruleLen * 0.45),
        L.collarY - Math.sin(L.endSlopeAng) * (L.ferruleLen * 0.45) - 0.084 * S,
        0
      );
      animGroup.add(tassel);
    }
  }
  ferruleGeo.dispose();
  claspBodyGeo.dispose();
  ropeBandGeo.dispose();
  tasselGeo.dispose();

  if (hasPlacard) {
    const px = L.halfSpan;
    const stemBaseY = L.collarY + 0.082 * S;
    const frameCenterY = stemBaseY + 0.056 * S + L.placardH * 0.5;

    const stemGeo = makeLatheProfile([
      [0, 0],
      [L.rShaft * 1.05, 0],
      [L.rShaft * 0.78, 0.036 * S],
      [L.rShaft * 1.12, 0.068 * S],
      [0, 0.068 * S]
    ], 14);
    const stem = makeMesh('placard_stem', stemGeo, matMetal);
    stem.position.set(px, stemBaseY, 0);
    stemGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.placardW, L.placardH, L.placardD, 0.022 * S, 0.010 * S, 0.007 * S, { upAxis: '+z' }
    ));
    const frameMesh = markNamedPart(makeMesh('placard_frame', frameGeo, matMetal));
    frameMesh.position.set(px, frameCenterY, 0);
    frameGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.placardW * 0.74, L.placardH * 0.68, 0.010 * S, 0.004 * S, 1, 2.5
    ));
    const backPlate = makeMesh('placard_back_plate', backPlateGeo, matTrim);
    backPlate.position.set(px, frameCenterY, -L.placardD * 0.5 - 0.004 * S);
    backPlateGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.048 * S, 0],
        [-0.034 * S, 0.026 * S],
        [-0.014 * S, 0.016 * S],
        [0, 0.038 * S],
        [0.014 * S, 0.016 * S],
        [0.034 * S, 0.026 * S],
        [0.048 * S, 0]
      ],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const crest = makeMesh('placard_crest', crestGeo, matTrim);
    crest.position.set(px, frameCenterY + L.placardH * 0.5 - 0.004 * S, 0);
    crestGeo.dispose();

    const matPlacardDecal = makeCanvasDecal('mat_placard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.plaqueInk;
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = pal.plaqueInk;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.fillText('VIP', w * 0.5, h * 0.38, w - 56);
      ctx2d.font = '600 22px Georgia, serif';
      ctx2d.fillText('GALLERY ACCESS', w * 0.5, h * 0.68, w - 56);
    }, {
      width: 256,
      height: 192,
      transparent: false,
      roughness: 0.36,
      metalness: 0.14,
      dayEmissive: pal.plaqueInk,
      dayEmissiveIntensity: 0.04,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.32,
      nightUseAccent: true
    });

    animGroup.add(stem, frameMesh, backPlate, crest);

    mountSurfaceDecal('placard_face_decal', frameMesh, matPlacardDecal, [L.placardW - 0.052 * S, L.placardH - 0.052 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.010 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_left', animGroup, [-L.halfSpan - L.rCollar - L.rEyelet * 1.15, L.collarY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.halfSpan + L.rCollar + L.rEyelet * 1.15, L.collarY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_velvet_rope_barrier',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}