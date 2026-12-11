// Asset: velvet_rope_stanchion | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Twin weighted museum stanchion posts with catenary velvet rope, cast clasps, and optional VIP placard.
export const meta = {
  id: 'velvet_rope_stanchion',
  name: 'Velvet Rope Stanchion',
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
  affordances: ['placeable_floor', 'crowd_barrier', 'gallery_signage', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'velvet', 'stanchion', 'barrier', 'vip', 'red_carpet', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Floor-level front approach center facing +Z',
    snap_left: 'Outer left 4-way collar eyelet for chaining additional velvet ropes',
    snap_right: 'Outer right 4-way collar eyelet for chaining additional velvet ropes',
    top_stack: 'Top crown of the right stanchion finial for small signifiers or status props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_gala',
      options: ['royal_gala', 'modern_chrome', 'obsidian_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasSignTopper: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Gala Barrier',
      values: { colorway: 'royal_gala', accentColor: '', spanWidth: 1.28, hasSignTopper: true, hasDoubleRope: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Pair',
      values: { colorway: 'modern_chrome', accentColor: '', spanWidth: 0.95, hasSignTopper: false, hasDoubleRope: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Double-Cord VIP',
      values: { colorway: 'royal_gala', accentColor: '', spanWidth: 1.65, hasSignTopper: true, hasDoubleRope: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Obsidian VIP Night',
      values: { colorway: 'obsidian_vip', accentColor: '#FF9E2C', spanWidth: 1.35, hasSignTopper: true, hasDoubleRope: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Double Rope Gallery',
      values: { colorway: 'modern_chrome', accentColor: '#00E5FF', spanWidth: 1.45, hasSignTopper: false, hasDoubleRope: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine',
    'red_carpet_runner',
    'gallery_info_pedestal',
    'brass_wall_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gala', 'modern_chrome', 'obsidian_vip'], 'royal_gala');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 0.95, 1.65, 1.28);
  const hasSignTopper = options.hasSignTopper !== undefined ? Boolean(options.hasSignTopper) : true;
  const hasDoubleRope = options.hasDoubleRope !== undefined ? Boolean(options.hasDoubleRope) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, hasSignTopper, hasDoubleRope, nightMode, scale: scaleVal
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
    royal_gala: {
      metal: '#D4A24C',
      trim: '#A8762E',
      velvet: '#9E1F32',
      rubber: '#2B3038',
      plaqueBg: '#23191B',
      plaqueInk: '#F6E3B4',
      glow: '#FF9E2C'
    },
    modern_chrome: {
      metal: '#C4CFD9',
      trim: '#7D8A99',
      velvet: '#1F4E9E',
      rubber: '#2D323A',
      plaqueBg: '#1C2430',
      plaqueInk: '#E8F2FA',
      glow: '#00E5FF'
    },
    obsidian_vip: {
      metal: '#3A414C',
      trim: '#D8A84E',
      velvet: '#6B2352',
      rubber: '#1F2329',
      plaqueBg: '#17191F',
      plaqueInk: '#F2D28B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gala;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = spanWidth * 0.5 * S;
  const postH = 0.96 * S;
  const baseH = 0.088 * S;
  const rubberH = 0.016 * S;
  const rBase = 0.168 * S;
  const rShaft = 0.026 * S;
  const rCollar = 0.046 * S;
  const rEyelet = 0.017 * S;
  const rRope = 0.024 * S;
  const collarY = postH - 0.135 * S;
  const lowerCollarY = collarY - 0.34 * S;
  const ropeSag = clamp(spanWidth * 0.21, 0.18, 0.36, 0.27) * S;
  const signW = 0.27 * S;
  const signH = 0.35 * S;
  const signD = 0.026 * S;
  const signBotY = postH + 0.048 * S;
  const signCenterY = signBotY + signH * 0.5;

  const L = strictLayout({
    S, halfSpan, postH, baseH, rubberH, rBase, rShaft, rCollar, rEyelet, rRope,
    collarY, lowerCollarY, ropeSag, signW, signH, signD, signBotY, signCenterY,
    hasSignTopper, hasDoubleRope
  });

  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.26, roleProfile.roughnessLadder.metal || 0.24),
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: 'none'
  });
  const matTrim = makeMat('mat_stanchion_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_stanchion_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_stanchion_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPlaqueBack = makeMat('mat_stanchion_plaque_back', 'primary_surface', {
    color: pal.plaqueBg,
    roughness: 0.44,
    metalness: 0.06
  });
  const matGlow = makeMat('mat_stanchion_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gala;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_trim) matByName.mat_stanchion_trim.color.set(p.trim);
    if (matByName.mat_stanchion_velvet) matByName.mat_stanchion_velvet.color.set(p.velvet);
    if (matByName.mat_stanchion_rubber) matByName.mat_stanchion_rubber.color.set(p.rubber);
    if (matByName.mat_stanchion_plaque_back) matByName.mat_stanchion_plaque_back.color.set(p.plaqueBg);
    if (matByName.mat_stanchion_glow) {
      matByName.mat_stanchion_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stanchion_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_stanchion_glow, gHex, 1.45);
    }
  });

  const rubberRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase + 0.008 * S, 0],
    [L.rBase + 0.010 * S, 0.008 * S],
    [L.rBase + 0.004 * S, L.rubberH],
    [0, L.rubberH]
  ], 18);

  const baseDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.rubberH * 0.65],
    [L.rBase, L.rubberH * 0.65],
    [L.rBase, 0.030 * S],
    [L.rBase * 0.92, 0.042 * S],
    [L.rBase * 0.78, 0.062 * S],
    [L.rBase * 0.50, 0.078 * S],
    [0.048 * S, L.baseH],
    [0, L.baseH]
  ], 18));

  const shaftGeo = makeLatheProfile([
    [0, L.baseH - 0.016 * S],
    [0.044 * S, L.baseH - 0.016 * S],
    [0.046 * S, L.baseH + 0.018 * S],
    [0.032 * S, L.baseH + 0.042 * S],
    [L.rShaft, L.baseH + 0.065 * S],
    [L.rShaft, L.postH * 0.48],
    [L.rShaft + 0.007 * S, L.postH * 0.50],
    [L.rShaft, L.postH * 0.52],
    [L.rShaft, L.collarY - 0.035 * S],
    [0.034 * S, L.collarY - 0.015 * S],
    [0.034 * S, L.postH - 0.105 * S],
    [0, L.postH - 0.105 * S]
  ], 16);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S],
    [0.038 * S, -0.020 * S],
    [L.rCollar, -0.010 * S],
    [L.rCollar, 0.010 * S],
    [0.038 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 16));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postH - 0.118 * S],
    [0.032 * S, L.postH - 0.118 * S],
    [0.024 * S, L.postH - 0.098 * S],
    [0.044 * S, L.postH - 0.078 * S],
    [0.052 * S, L.postH - 0.054 * S],
    [0.046 * S, L.postH - 0.028 * S],
    [0.028 * S, L.postH - 0.010 * S],
    [0.014 * S, L.postH - 0.003 * S],
    [0, L.postH]
  ], 18));

  const glowRingGeo = new THREE.TorusGeometry(0.032 * S, 0.0055 * S, 8, 18);
  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0052 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const side = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;

    const rubber = markNamedPart(makeMesh(`stanchion_rubber_ring_${side}`, rubberRingGeo, matRubber));
    rubber.position.set(px, 0, 0);
    animGroup.add(rubber);

    const baseDome = markNamedPart(makeMesh(`stanchion_base_dome_${side}`, baseDomeGeo, matMetal));
    baseDome.position.set(px, 0, 0);
    animGroup.add(baseDome);

    for (let ri = 0; ri < 4; ri++) {
      const a = ri * (Math.PI * 0.5) + Math.PI * 0.25;
      const rivet = makeMesh(`stanchion_base_rivet_${side}_${ri + 1}`, rivetGeo, matTrim);
      rivet.position.set(px + Math.cos(a) * (L.rBase - 0.016 * S), 0.027 * S, Math.sin(a) * (L.rBase - 0.016 * S));
      animGroup.add(rivet);
    }

    const shaft = markNamedPart(makeMesh(`stanchion_shaft_${side}`, shaftGeo, matMetal));
    shaft.position.set(px, 0, 0);
    animGroup.add(shaft);

    const collar = markNamedPart(makeMesh(`stanchion_collar_${side}`, collarGeo, matTrim));
    collar.position.set(px, L.collarY, 0);
    animGroup.add(collar);

    const eyeOffsets = [
      [L.rCollar + 0.009 * S, 0, 0, 0],
      [-(L.rCollar + 0.009 * S), 0, 0, 0],
      [0, 0, L.rCollar + 0.009 * S, Math.PI * 0.5],
      [0, 0, -(L.rCollar + 0.009 * S), Math.PI * 0.5]
    ];
    for (let ei = 0; ei < eyeOffsets.length; ei++) {
      const [ox, oy, oz, ry] = eyeOffsets[ei];
      const eye = makeMesh(`stanchion_eyelet_${side}_${ei + 1}`, eyeletGeo, matMetal);
      eye.position.set(px + ox, L.collarY + oy, oz);
      eye.rotation.y = ry;
      animGroup.add(eye);
    }

    if (L.hasDoubleRope) {
      const lowCollar = makeMesh(`stanchion_collar_low_${side}`, collarGeo, matTrim);
      lowCollar.position.set(px, L.lowerCollarY, 0);
      animGroup.add(lowCollar);

      for (let ei = 0; ei < eyeOffsets.length; ei++) {
        const [ox, oy, oz, ry] = eyeOffsets[ei];
        const eyeLow = makeMesh(`stanchion_eyelet_low_${side}_${ei + 1}`, eyeletGeo, matMetal);
        eyeLow.position.set(px + ox, L.lowerCollarY + oy, oz);
        eyeLow.rotation.y = ry;
        animGroup.add(eyeLow);
      }
    }

    const glowRing = makeMesh(`stanchion_glow_ring_${side}`, glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(px, L.postH - 0.102 * S, 0);
    animGroup.add(glowRing);

    const finial = markNamedPart(makeMesh(`stanchion_finial_${side}`, finialGeo, matMetal));
    finial.position.set(px, 0, 0);
    animGroup.add(finial);
  }

  rubberRingGeo.dispose();
  baseDomeGeo.dispose();
  shaftGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  glowRingGeo.dispose();
  eyeletGeo.dispose();
  rivetGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.022 * S, 0.012 * S],
    [L.rRope + 0.005 * S, 0.020 * S],
    [L.rRope + 0.007 * S, 0.056 * S],
    [L.rRope + 0.004 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 14));
  const claspRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0046 * S, 8, 12);
  const trimBandGeo = new THREE.TorusGeometry(L.rRope + 0.003 * S, 0.0042 * S, 8, 14);

  const ropeTiers = L.hasDoubleRope
    ? [['main', L.collarY, L.ropeSag], ['low', L.lowerCollarY, L.ropeSag * 0.72]]
    : [['main', L.collarY, L.ropeSag]];

  for (const [tierTag, anchorY, sag] of ropeTiers) {
    const xL = -L.halfSpan + L.rCollar + 0.022 * S;
    const xR = L.halfSpan - L.rCollar - 0.022 * S;
    const span = xR - xL;
    const sampleCount = 13;
    const pts = [];
    for (let i = 0; i < sampleCount; i++) {
      const u = 0.045 + (i / (sampleCount - 1)) * 0.91;
      const x = xL + u * span;
      const y = anchorY - sag * (1 - Math.pow(2 * u - 1, 2));
      pts.push([x, y, 0]);
    }

    const ropeGeo = makeTaperedTube(pts, L.rRope, 22, 12, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${tierTag}`, ropeGeo, matVelvet));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const slopeL = -4 * sag / span;
    const angL = Math.atan2(slopeL, 1);
    const slopeR = 4 * sag / span;
    const angR = Math.atan2(-slopeR, -1);

    const endConfigs = [
      ['l', xL, anchorY, angL, 1],
      ['r', xR, anchorY, angR, -1]
    ];
    for (const [eTag, ex, ey, dirAng, sgnDir] of endConfigs) {
      const clasp = makeMesh(`rope_clasp_${tierTag}_${eTag}`, claspRingGeo, matTrim);
      clasp.position.set(ex + sgnDir * 0.004 * S, ey, 0);
      clasp.rotation.x = Math.PI * 0.5;
      animGroup.add(clasp);

      const ferrule = makeMesh(`rope_ferrule_${tierTag}_${eTag}`, ferruleGeo, matMetal);
      ferrule.position.set(ex + sgnDir * 0.010 * S, ey - 0.003 * S, 0);
      ferrule.rotation.z = dirAng - Math.PI * 0.5;
      animGroup.add(ferrule);

      const bandDist = 0.076 * S;
      const band = makeMesh(`rope_trim_band_${tierTag}_${eTag}`, trimBandGeo, matTrim);
      band.position.set(
        ex + sgnDir * 0.010 * S + Math.cos(dirAng) * bandDist,
        ey - 0.003 * S + Math.sin(dirAng) * bandDist,
        0
      );
      band.rotation.y = Math.PI * 0.5;
      band.rotation.x = dirAng;
      animGroup.add(band);
    }
  }
  ferruleGeo.dispose();
  claspRingGeo.dispose();
  trimBandGeo.dispose();

  if (L.hasSignTopper) {
    const sx = -L.halfSpan;
    const stemGeo = makeLatheProfile([
      [0, L.postH - 0.020 * S],
      [0.018 * S, L.postH - 0.020 * S],
      [0.015 * S, L.postH + 0.008 * S],
      [0.012 * S, L.signBotY + 0.012 * S],
      [0, L.signBotY + 0.012 * S]
    ], 12);
    const stemMesh = markNamedPart(makeMesh('sign_topper_stem', stemGeo, matTrim));
    stemMesh.position.set(sx, 0, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.009 * S, 2, 2.5));
    const frameMesh = markNamedPart(makeMesh('sign_topper_frame', frameGeo, matMetal));
    frameMesh.position.set(sx, L.signCenterY, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const backPlateGeo = makeRoundedBox(L.signW - 0.032 * S, L.signH - 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    const frontBacking = makeMesh('sign_plaque_front_backing', backPlateGeo, matPlaqueBack);
    frontBacking.position.set(sx, L.signCenterY, L.signD * 0.5 + 0.002 * S);
    const rearBacking = makeMesh('sign_plaque_rear_backing', backPlateGeo, matPlaqueBack);
    rearBacking.position.set(sx, L.signCenterY, -(L.signD * 0.5 + 0.002 * S));
    animGroup.add(frontBacking, rearBacking);
    backPlateGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_stanchion_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(32, 32, w - 64, h - 64);

      ctx2d.fillStyle = pal.plaqueInk;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.fillText('VIP', w * 0.5, h * 0.30, w - 96);

      ctx2d.fillStyle = pal.metal;
      ctx2d.fillRect(w * 0.24, h * 0.43, w * 0.52, 4);

      ctx2d.fillStyle = pal.plaqueInk;
      ctx2d.font = 'bold 28px Arial, sans-serif';
      ctx2d.fillText('GALLERY', w * 0.5, h * 0.56, w - 96);
      ctx2d.font = '600 22px Arial, sans-serif';
      ctx2d.fillText('PLEASE WAIT', w * 0.5, h * 0.70, w - 96);
      ctx2d.fillText('TO BE SEATED', w * 0.5, h * 0.80, w - 96);
    }, { width: 256, height: 320, roughness: 0.32, metalness: 0.14 });

    mountSurfaceDecal('sign_plaque_front_decal', frontBacking, matSignDecal, [L.signW - 0.044 * S, L.signH - 0.044 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('sign_plaque_rear_decal', rearBacking, matSignDecal, [L.signW - 0.044 * S, L.signH - 0.044 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const hoodY = L.signBotY + L.signH + 0.028 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.68, 0.020 * S, 0.048 * S, 0.006 * S, 2, 2.5));
    const hoodMesh = markNamedPart(makeMesh('sign_light_hood', hoodGeo, matMetal));
    hoodMesh.position.set(sx, hoodY, 0.024 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const ledGeo = makeRoundedBox(L.signW * 0.56, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4);
    const ledMesh = makeMesh('sign_light_led', ledGeo, matGlow, false);
    ledMesh.position.set(sx, hoodY - 0.009 * S, 0.028 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    for (const [ai, ax] of [[1, -L.signW * 0.22], [2, L.signW * 0.22]]) {
      makeStrutBetween(
        `sign_light_arm_${ai}`,
        [sx + ax, L.signBotY + L.signH - 0.008 * S, 0],
        [sx + ax, hoodY, 0.018 * S],
        0.0055 * S,
        matTrim,
        { parent: animGroup, embed: 0.008 * S }
      );
    }
  }

  addSocket('front_entry', animGroup, [0, 0, 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.halfSpan - L.rCollar - 0.028 * S, L.collarY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.halfSpan + L.rCollar + 0.028 * S, L.collarY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [L.halfSpan, L.postH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stanchion_main',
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