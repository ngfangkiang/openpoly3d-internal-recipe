// Asset: museum_rope_post | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Blueprint: Twin-stanchion museum gallery rope barrier with weighted bell bases, 4-way collar hooks,
// plush catenary velvet rope with brass snap-clasps, and optional crowned gallery info plaque.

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
  affordances: ['placeable_floor', 'crowd_barrier', 'gallery_signage', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'stanchion', 'rope', 'barrier', 'brass', 'velvet', 'curator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left stanchion rope-hook collar anchor for chaining adjacent velvet ropes',
    snap_right: 'Right stanchion rope-hook collar anchor for chaining adjacent velvet ropes',
    front_entry: 'Front floor approach point facing the gallery exhibit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'gallery_chrome', 'antique_bronze']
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
      min: 1.00,
      max: 1.60,
      step: 0.05
    },
    hasVelvetRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInfoPlaque: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Gallery Barrier',
      values: {
        colorway: 'royal_brass', accentColor: '', spanWidth: 1.30,
        hasVelvetRope: true, hasInfoPlaque: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Chrome Stanchion Pair',
      values: {
        colorway: 'gallery_chrome', accentColor: '', spanWidth: 1.00,
        hasVelvetRope: false, hasInfoPlaque: false, nightMode: false, scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Bronze Wing Barrier',
      values: {
        colorway: 'antique_bronze', accentColor: '', spanWidth: 1.60,
        hasVelvetRope: true, hasInfoPlaque: true, nightMode: false, scale: 1.15
      }
    },
    night_or_state: {
      label: 'After-Hours Museum Uplight',
      values: {
        colorway: 'royal_brass', accentColor: '#FF9E2C', spanWidth: 1.35,
        hasVelvetRope: true, hasInfoPlaque: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean Chrome Velvet Span',
      values: {
        colorway: 'gallery_chrome', accentColor: '#00E5FF', spanWidth: 1.20,
        hasVelvetRope: true, hasInfoPlaque: false, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine',
    'gallery_marble_plinth',
    'museum_wall_plaque',
    'velvet_gallery_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'gallery_chrome', 'antique_bronze'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.00, 1.60, 1.30);
  const hasVelvetRope = options.hasVelvetRope !== undefined ? Boolean(options.hasVelvetRope) : true;
  const hasInfoPlaque = options.hasInfoPlaque !== undefined ? Boolean(options.hasInfoPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, hasVelvetRope, hasInfoPlaque, nightMode, scale: S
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
    royal_brass: {
      metal: '#D4A24C',
      darkMetal: '#3E352B',
      stone: '#363230',
      velvet: '#9E1F32',
      braid: '#E6BD63',
      rubber: '#26282E',
      glow: '#FF9E2C'
    },
    gallery_chrome: {
      metal: '#C2CDD8',
      darkMetal: '#37404D',
      stone: '#2E3440',
      velvet: '#234B8A',
      braid: '#D9E2EC',
      rubber: '#22262C',
      glow: '#8FD3F4'
    },
    antique_bronze: {
      metal: '#8F6A43',
      darkMetal: '#2D251F',
      stone: '#262825',
      velvet: '#1E6345',
      braid: '#C89E54',
      rubber: '#202226',
      glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = spanWidth * 0.5 * S;
  const rBase = 0.165 * S;
  const padH = 0.014 * S;
  const baseH = 0.095 * S;
  const colH = 0.84 * S;
  const rColBot = 0.032 * S;
  const rColTop = 0.025 * S;
  const collarY = padH + baseH + colH - 0.065 * S;
  const rCollar = 0.044 * S;
  const rHook = 0.020 * S;
  const rFinial = 0.048 * S;
  const postTopY = padH + baseH + colH + rFinial * 1.85;
  const rRope = 0.024 * S;
  const ropeSag = 0.25 * S;
  const plaqueW = 0.34 * S;
  const plaqueH = 0.23 * S;
  const plaqueD = 0.032 * S;

  const L = strictLayout({
    S, halfSpan, rBase, padH, baseH, colH, rColBot, rColTop,
    collarY, rCollar, rHook, rFinial, postTopY, rRope, ropeSag,
    plaqueW, plaqueH, plaqueD,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matMetal = makeMat('mat_post_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_post_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.58, metalness: 0.04, microKind: 'stone'
  });
  const matVelvet = makeMat('mat_rope_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBraid = makeMat('mat_rope_braid', 'secondary_trim', {
    color: pal.braid, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_post_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_plaque_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_post_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_metal) matByName.mat_post_metal.color.set(p.metal);
    if (matByName.mat_post_dark_metal) matByName.mat_post_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_rope_velvet) matByName.mat_rope_velvet.color.set(p.velvet);
    if (matByName.mat_rope_braid) matByName.mat_rope_braid.color.set(p.braid);
    if (matByName.mat_post_rubber) matByName.mat_post_rubber.color.set(p.rubber);
    if (matByName.mat_post_glow) {
      matByName.mat_post_glow.color.set(gHex);
      setDayEmissive(matByName.mat_post_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_post_glow, gHex, 1.45);
    }
  });

  // Shared watertight lathe geometries for both stanchions
  const rubberPadGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 1.02, 0],
    [L.rBase * 1.02, L.padH * 0.72],
    [L.rBase * 0.96, L.padH],
    [0, L.padH]
  ], 18);

  const baseDomeGeo = makeLatheProfile([
    [0, L.padH - 0.004 * S],
    [L.rBase * 0.95, L.padH - 0.004 * S],
    [L.rBase * 0.95, L.padH + 0.018 * S],
    [L.rBase * 0.86, L.padH + 0.032 * S],
    [L.rBase * 0.78, L.padH + 0.056 * S],
    [L.rBase * 0.54, L.padH + 0.078 * S],
    [L.rBase * 0.34, L.padH + L.baseH],
    [0, L.padH + L.baseH]
  ], 18);

  const stoneInlayGeo = makeLatheProfile([
    [0, L.padH + 0.022 * S],
    [L.rBase * 0.89, L.padH + 0.022 * S],
    [L.rBase * 0.83, L.padH + 0.044 * S],
    [L.rBase * 0.74, L.padH + 0.048 * S],
    [0, L.padH + 0.048 * S]
  ], 18);

  const glowRingGeo = new THREE.TorusGeometry(L.rBase * 0.56, 0.0065 * S, 8, 20);
  glowRingGeo.rotateX(Math.PI / 2);

  const colY0 = L.padH + L.baseH - 0.016 * S;
  const colY1 = L.padH + L.baseH + L.colH;
  const columnGeo = makeLatheProfile([
    [0, colY0],
    [L.rColBot * 1.42, colY0],
    [L.rColBot * 1.38, colY0 + 0.032 * S],
    [L.rColBot * 1.05, colY0 + 0.056 * S],
    [L.rColBot, colY0 + 0.14 * S],
    [L.rColBot * 1.18, colY0 + 0.165 * S],
    [L.rColBot * 0.98, colY0 + 0.19 * S],
    [L.rColTop * 1.04, colY1 - 0.18 * S],
    [L.rColTop * 1.24, colY1 - 0.155 * S],
    [L.rColTop * 0.96, colY1 - 0.13 * S],
    [L.rColTop, colY1],
    [0, colY1]
  ], 16);

  const collarGeo = makeLatheProfile([
    [0, L.collarY - 0.034 * S],
    [L.rColTop * 1.18, L.collarY - 0.034 * S],
    [L.rCollar, L.collarY - 0.018 * S],
    [L.rCollar * 1.04, L.collarY],
    [L.rCollar, L.collarY + 0.018 * S],
    [L.rColTop * 1.18, L.collarY + 0.034 * S],
    [0, L.collarY + 0.034 * S]
  ], 16);

  const finialY0 = colY1 - 0.012 * S;
  const finialGeo = makeLatheProfile([
    [0, finialY0],
    [L.rColTop * 1.28, finialY0],
    [L.rColTop * 1.10, finialY0 + 0.018 * S],
    [L.rFinial * 0.84, finialY0 + 0.034 * S],
    [L.rFinial, finialY0 + L.rFinial * 0.98],
    [L.rFinial * 0.82, finialY0 + L.rFinial * 1.56],
    [L.rFinial * 0.36, finialY0 + L.rFinial * 1.82],
    [0, finialY0 + L.rFinial * 1.88]
  ], 16);

  const hookGeo = new THREE.TorusGeometry(L.rHook, 0.0055 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const capGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;
    const postGroup = makeGroup(`stanchion_post_${tag}`);
    postGroup.position.set(px, 0, 0);
    animGroup.add(postGroup);

    postGroup.add(markNamedPart(makeMesh(`stanchion_rubber_pad_${tag}`, rubberPadGeo, matRubber)));
    postGroup.add(markNamedPart(makeMesh(`stanchion_base_dome_${tag}`, baseDomeGeo, matMetal)));
    postGroup.add(makeMesh(`stanchion_base_stone_${tag}`, stoneInlayGeo, matStone));

    const glowRing = makeMesh(`stanchion_base_glow_${tag}`, glowRingGeo, matGlow, false);
    glowRing.position.set(0, L.padH + 0.072 * S, 0);
    postGroup.add(glowRing);

    postGroup.add(markNamedPart(makeMesh(`stanchion_column_${tag}`, columnGeo, matMetal)));
    postGroup.add(markNamedPart(makeMesh(`stanchion_collar_${tag}`, collarGeo, matDarkMetal)));
    postGroup.add(markNamedPart(makeMesh(`stanchion_finial_${tag}`, finialGeo, matMetal)));

    const finialCap = makeMesh(`stanchion_finial_cap_${tag}`, capGemGeo, matBraid);
    finialCap.position.set(0, finialY0 + L.rFinial * 1.92, 0);
    postGroup.add(finialCap);

    // 4-way rope hook loops around collar & 4 base trim studs
    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI / 2);
      const hx = Math.cos(ang) * (L.rCollar + L.rHook * 0.65);
      const hz = Math.sin(ang) * (L.rCollar + L.rHook * 0.65);
      const hook = makeMesh(`stanchion_hook_${tag}_${i}`, hookGeo, matMetal);
      hook.position.set(hx, L.collarY, hz);
      hook.rotation.y = -ang;
      postGroup.add(hook);

      const rAng = ang + Math.PI / 4;
      const rivet = makeMesh(`stanchion_base_rivet_${tag}_${i}`, rivetGeo, matBraid);
      rivet.position.set(
        Math.cos(rAng) * (L.rBase * 0.87),
        L.padH + 0.036 * S,
        Math.sin(rAng) * (L.rBase * 0.87)
      );
      postGroup.add(rivet);
    }
  }

  rubberPadGeo.dispose();
  baseDomeGeo.dispose();
  stoneInlayGeo.dispose();
  glowRingGeo.dispose();
  columnGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  hookGeo.dispose();
  rivetGeo.dispose();
  capGemGeo.dispose();

  // Optional draped velvet rope with heavy brass lobster clasps & braided end ferrules
  if (hasVelvetRope) {
    const innerAttachX = L.halfSpan - L.rCollar - L.rHook * 1.15;
    const ropeSpanHalf = innerAttachX - 0.072 * S;
    const ropePts = [];
    const ropeRadii = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const t = u * 2 - 1; // -1..+1
      const x = t * ropeSpanHalf;
      const sag = L.ropeSag * (1 - t * t);
      const y = L.collarY - 0.015 * S - sag;
      const z = Math.sin(u * Math.PI) * 0.018 * S;
      ropePts.push([x, y, z]);
      const endPinch = Math.min(u, 1 - u) < 0.08 ? 0.86 : 1.0;
      ropeRadii.push(L.rRope * endPinch);
    }

    const ropeGeo = makeTaperedTube(ropePts, ropeRadii, 24, 12, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh('velvet_rope_main', ropeGeo, matVelvet));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    // Decorative braided gold collar rings along the rope mid-third & ends
    const ringGeo = new THREE.TorusGeometry(L.rRope * 1.04, 0.0052 * S, 8, 14);
    for (const uPos of [0.16, 0.50, 0.84]) {
      const t = uPos * 2 - 1;
      const rx = t * ropeSpanHalf;
      const ry = L.collarY - 0.015 * S - L.ropeSag * (1 - t * t);
      const rz = Math.sin(uPos * Math.PI) * 0.018 * S;
      const dyDx = (2 * L.ropeSag * t) / ropeSpanHalf;
      const ring = makeMesh(`velvet_rope_band_${Math.round(uPos * 100)}`, ringGeo, matBraid);
      ring.position.set(rx, ry, rz);
      ring.rotation.y = Math.PI / 2;
      ring.rotation.x = Math.atan(dyDx);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    // Twin brass end-ferrules + spring snap clasps bridging rope to inner collar hooks
    const ferruleGeo = makeLatheProfile([
      [0, -0.036 * S],
      [L.rRope * 1.18, -0.036 * S],
      [L.rRope * 1.24, -0.018 * S],
      [L.rRope * 1.12, 0.016 * S],
      [L.rRope * 0.72, 0.034 * S],
      [0, 0.034 * S]
    ], 14);
    const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.020 * S, 0.007 * S, 2, 2.4));
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const hookPt = [sgn * innerAttachX, L.collarY, 0];
      const ropeEndPt = [sgn * ropeSpanHalf, L.collarY - 0.015 * S, 0];
      const midX = (hookPt[0] + ropeEndPt[0]) * 0.5;
      const midY = (hookPt[1] + ropeEndPt[1]) * 0.5;

      const ferrule = markNamedPart(makeMesh(`rope_ferrule_${tag}`, ferruleGeo, matMetal));
      ferrule.position.set(ropeEndPt[0] + sgn * 0.012 * S, ropeEndPt[1] + 0.004 * S, 0);
      ferrule.rotation.z = sgn > 0 ? -Math.PI * 0.42 : Math.PI * 0.42;
      animGroup.add(ferrule);

      const clasp = makeMesh(`rope_clasp_${tag}`, claspBodyGeo, matMetal);
      clasp.position.set(midX + sgn * 0.014 * S, midY + 0.004 * S, 0);
      animGroup.add(clasp);

      const trigger = makeMesh(`rope_clasp_trigger_${tag}`, triggerGeo, matDarkMetal);
      trigger.position.set(midX + sgn * 0.010 * S, midY - 0.011 * S, 0.004 * S);
      animGroup.add(trigger);

      makeStrutBetween(`rope_clasp_bridge_${tag}`, hookPt, ropeEndPt, 0.0075 * S, matMetal, {
        parent: animGroup, embed: 0.010 * S
      });
    }
    ferruleGeo.dispose();
    claspBodyGeo.dispose();
    triggerGeo.dispose();
  }

  // Optional crowned gallery information plaque mounted on left stanchion (+X) for hero asymmetry
  if (hasInfoPlaque) {
    const plaqueGroup = makeGroup('gallery_info_plaque');
    plaqueGroup.position.set(L.halfSpan, L.postTopY - 0.014 * S, 0);
    animGroup.add(plaqueGroup);

    const stemH = 0.085 * S;
    const stemGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.022 * S, -0.012 * S],
      [0.014 * S, stemH * 0.45],
      [0.024 * S, stemH],
      [0, stemH]
    ], 14);
    plaqueGroup.add(markNamedPart(makeMesh('plaque_stem', stemGeo, matMetal)));
    stemGeo.dispose();

    const frameCenterY = stemH + L.plaqueH * 0.5 - 0.006 * S;
    const frameGeo = makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.024 * S, 0.014 * S, 0.007 * S, { upAxis: '+z' });
    const frameMesh = markNamedPart(makeMesh('plaque_frame', frameGeo, matMetal));
    frameMesh.position.set(0, frameCenterY, 0);
    plaqueGroup.add(frameMesh);
    frameGeo.dispose();

    // Recessed backing panel inside frame so decal sits flush with zero clipping
    const innerW = L.plaqueW - 0.048 * S;
    const innerH = L.plaqueH - 0.048 * S;
    const backingGeo = makeRoundedBox(innerW, innerH, 0.008 * S, 0.002 * S, 1, 2.6);
    const backingMesh = makeMesh('plaque_backing', backingGeo, matStone);
    backingMesh.position.set(0, frameCenterY, L.plaqueD * 0.5 - 0.014 * S + 0.004 * S);
    plaqueGroup.add(backingMesh);
    backingGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_face_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2229';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#8C6B32';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);

      ctx2d.fillStyle = '#E6BD63';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ROYAL GALLERY WING', w * 0.5, h * 0.30, w - 96);

      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(w * 0.24, h * 0.45, w * 0.52, 4);

      ctx2d.fillStyle = '#F4EFE6';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('PLEASE DO NOT TOUCH', w * 0.5, h * 0.64, w - 88);

      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = '24px sans-serif';
      ctx2d.fillText('EXHIBIT PRESERVATION ZONE', w * 0.5, h * 0.82, w - 96);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.12, transparent: false });

    mountSurfaceDecal('plaque_face_decal', backingMesh, matPlaqueDecal, [innerW * 0.96, innerH * 0.95], {
      face: '+z',
      surfaceOffset: 0.0042 * S,
      parent: plaqueGroup
    });

    // Front protective museum glass pane proud of decal
    const glassGeo = makeRoundedBox(innerW * 0.98, innerH * 0.98, 0.004 * S, 0.0015 * S, 1, 2.5);
    const glassMesh = makeMesh('plaque_glass_cover', glassGeo, matGlass, false);
    glassMesh.position.set(0, frameCenterY, L.plaqueD * 0.5 - 0.001 * S);
    plaqueGroup.add(glassMesh);
    glassGeo.dispose();

    // Rear service plate + 4 brass bolts for back-3/4 visual richness
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.82, L.plaqueH * 0.78, 0.010 * S, 0.004 * S, 1, 2.6));
    const rearPlate = makeMesh('plaque_rear_plate', rearPlateGeo, matDarkMetal);
    rearPlate.position.set(0, frameCenterY, -L.plaqueD * 0.5 - 0.003 * S);
    plaqueGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.0065 * S, 6, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const screw = makeMesh(`plaque_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBraid);
        screw.position.set(sx * (L.plaqueW * 0.34), frameCenterY + sy * (L.plaqueH * 0.30), -L.plaqueD * 0.5 - 0.008 * S);
        plaqueGroup.add(screw);
      }
    }
    screwGeo.dispose();

    // Miniature gallery picture-light hood crowning the plaque
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.56, 0.022 * S, 0.048 * S, 0.007 * S, 2, 2.4));
    const hoodMesh = markNamedPart(makeMesh('plaque_light_hood', hoodGeo, matMetal));
    hoodMesh.position.set(0, frameCenterY + L.plaqueH * 0.5 + 0.012 * S, 0.024 * S);
    plaqueGroup.add(hoodMesh);
    hoodGeo.dispose();

    const stripGeo = makeRoundedBox(L.plaqueW * 0.46, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    const stripMesh = makeMesh('plaque_light_strip', stripGeo, matGlow, false);
    stripMesh.position.set(0, frameCenterY + L.plaqueH * 0.5 + 0.001 * S, 0.036 * S);
    plaqueGroup.add(stripMesh);
    stripGeo.dispose();
  }

  // Standard sockets for chaining stanchions and gallery floor placement
  addSocket('snap_left', animGroup, [L.halfSpan + L.rCollar + L.rHook * 1.15, L.collarY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [-L.halfSpan - L.rCollar - L.rHook * 1.15, L.collarY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical low-poly physics colliders
  const leftColH = hasInfoPlaque ? L.postTopY + L.plaqueH + 0.10 * S : L.postTopY;
  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, leftColH * 0.5, 0],
    halfExtents: [L.rBase, leftColH * 0.5, L.rBase],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.postTopY * 0.5, 0],
    halfExtents: [L.rBase, L.postTopY * 0.5, L.rBase],
    layer: 'prop'
  });
  if (hasVelvetRope) {
    const ropeTopY = L.collarY + 0.04 * S;
    const ropeBotY = Math.max(0.08 * S, L.collarY - L.ropeSag - L.rRope * 2);
    addCollider({
      name: 'col_velvet_barrier',
      type: 'box',
      parentNode: animGroup,
      center: [0, (ropeTopY + ropeBotY) * 0.5, 0],
      halfExtents: [L.halfSpan - L.rCollar, (ropeTopY - ropeBotY) * 0.5, 0.06 * S],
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