// Asset: tanning_frame_hide | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized wooden A-frame leather tanning rack with taut laced hide, tanning vat, fleshing knife, and camp lantern.

export const meta = {
  id: 'tanning_frame_hide',
  name: 'Tanning Frame Hide',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['crafting', 'tanning', 'leather', 'hide', 'rack', 'village', 'survival', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top timber rail center for hanging charms, dried pelts, or perched props',
    slot_1: 'Side crafting workbench spot for leatherworking tools or dye pots',
    slot_2: 'Front ground work mat anchor for crafting status VFX or small supply crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hunter_oak',
      options: ['hunter_oak', 'nordic_pine', 'rawhide_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasToolBench: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternHook: {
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
      label: 'Hunter Oak Tanning Rack',
      values: { colorway: 'hunter_oak', accentColor: '', frameWidth: 1.45, hasToolBench: true, hasLanternHook: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Frame',
      values: { colorway: 'nordic_pine', accentColor: '', frameWidth: 1.10, hasToolBench: false, hasLanternHook: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Tannery Frame',
      values: { colorway: 'rawhide_ash', accentColor: '', frameWidth: 1.80, hasToolBench: true, hasLanternHook: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Camp Rack',
      values: { colorway: 'hunter_oak', accentColor: '#FF9E2C', frameWidth: 1.50, hasToolBench: true, hasLanternHook: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nordic Drying Rack',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', frameWidth: 1.65, hasToolBench: false, hasLanternHook: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'leatherworking_table',
    'wooden_tanning_vat',
    'cured_hide_bundle',
    'camp_drying_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hunter_oak', 'nordic_pine', 'rawhide_ash'], 'hunter_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 1.10, 1.85, 1.45);
  const hasToolBench = options.hasToolBench !== undefined ? Boolean(options.hasToolBench) : true;
  const hasLanternHook = options.hasLanternHook !== undefined ? Boolean(options.hasLanternHook) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasToolBench, hasLanternHook, nightMode, scale: scaleVal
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
    hunter_oak:  { wood: '#9C6B3F', woodDark: '#6E4726', hide: '#C78E54', hideBack: '#9A683B', rope: '#D8C39E', iron: '#3A414A', brass: '#D4A24C', liquid: '#5C2C14', glow: '#FF9E2C' },
    nordic_pine: { wood: '#B88B58', woodDark: '#7C5835', hide: '#B57A4A', hideBack: '#845430', rope: '#E2D4B7', iron: '#434B56', brass: '#CFA052', liquid: '#4E2A18', glow: '#FFB84D' },
    rawhide_ash: { wood: '#7D6857', woodDark: '#524236', hide: '#DEC29B', hideBack: '#B3966E', rope: '#C9B596', iron: '#313740', brass: '#C89646', liquid: '#643419', glow: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.hunter_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = frameWidth * S;
  const halfW = frameW * 0.5;
  const frameH = 1.62 * S;
  const footH = 0.085 * S;
  const footW = 0.125 * S;
  const footD = 0.86 * S;
  const postBaseZ = 0.22 * S;
  const postTopZ = -0.06 * S;
  const rPost = 0.048 * S;
  const rCross = 0.040 * S;
  const topBarY = frameH - 0.16 * S;
  const botBarY = 0.30 * S;
  const barOverhang = 0.16 * S;
  const tiltDx = postTopZ - postBaseZ;
  const tiltDy = frameH - footH;
  const tiltRad = Math.atan2(tiltDx, tiltDy);
  const rVat = 0.19 * S;
  const vatH = 0.36 * S;
  const vatX = -halfW - footW * 0.5 - rVat - 0.055 * S;
  const vatZ = 0.10 * S;
  const rRoll = 0.085 * S;
  const rollLen = 0.44 * S;
  const rollX = halfW + footW * 0.5 + rRoll + 0.06 * S;
  const rollZ = 0.08 * S;

  const L = strictLayout({
    S, frameW, halfW, frameH, footH, footW, footD,
    postBaseZ, postTopZ, rPost, rCross, topBarY, botBarY, barOverhang,
    tiltRad, rVat, vatH, vatX, vatZ, rRoll, rollLen, rollX, rollZ
  });

  const evalPostZ = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.footH * 0.5) / (L.frameH - L.footH * 0.5)));
    return L.postBaseZ + (L.postTopZ - L.postBaseZ) * t;
  };

  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: Math.max(0.74, roleProfile.roughnessLadder.fabricOrWood || 0.76), metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_frame_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matHide = makeMat('mat_tanned_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.85
  });
  const matRope = makeMat('mat_lacing_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_craft_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLiquid = makeMat('mat_tannin_liquid', 'secondary_trim', {
    color: pal.liquid, roughness: 0.12, metalness: 0.12
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hunter_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_wood_dark) matByName.mat_frame_wood_dark.color.set(p.woodDark);
    if (matByName.mat_tanned_hide) matByName.mat_tanned_hide.color.set(p.hide);
    if (matByName.mat_lacing_rope) matByName.mat_lacing_rope.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_craft_brass) matByName.mat_craft_brass.color.set(p.brass);
    if (matByName.mat_tannin_liquid) matByName.mat_tannin_liquid.color.set(p.liquid);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  const frameGroup = makeGroup('tanning_frame_group');
  animGroup.add(frameGroup);

  const skidGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.90 });
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014 * S, L.footH * 0.65, 0.075 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 7, 5);
  const lashGeo = new THREE.TorusGeometry(L.rPost * 1.18, 0.014 * S, 7, 14);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.halfW;

    const skid = markNamedPart(makeMesh(`frame_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.footH * 0.5, 0);
    frameGroup.add(skid);

    for (const [bIdx, bz] of [-L.footD * 0.34, L.footD * 0.34].entries()) {
      const brk = makeMesh(`skid_bracket_${tag}_${bIdx + 1}`, bracketGeo, matIron);
      brk.position.set(px, L.footH * 0.52, bz);
      frameGroup.add(brk);
      for (const rs of [-1, 1]) {
        const riv = makeMesh(`skid_rivet_${tag}_${bIdx + 1}_${rs > 0 ? 'o' : 'i'}`, rivetGeo, matBrass);
        riv.position.set(px + rs * (L.footW * 0.5 + 0.006 * S), L.footH * 0.56, bz);
        frameGroup.add(riv);
      }
    }

    const postPts = [
      [px, L.footH * 0.45, L.postBaseZ],
      [px, L.frameH * 0.48, evalPostZ(L.frameH * 0.48) + 0.012 * S],
      [px, L.frameH, L.postTopZ]
    ];
    const postGeo = makeTaperedTube(postPts, [L.rPost * 1.12, L.rPost, L.rPost * 0.88], 10, 10, { capEnds: true });
    const postMesh = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matWood));
    postMesh.rotation.z = (rand() - 0.5) * 0.02;
    frameGroup.add(postMesh);
    postGeo.dispose();

    const braceTopY = L.frameH * 0.68;
    const braceTopZ = evalPostZ(braceTopY);
    const braceBotZ = -L.footD * 0.34;
    const braceMesh = markNamedPart(makeStrutBetween(
      `frame_brace_${tag}`,
      [px, braceTopY, braceTopZ],
      [px, L.footH * 0.65, braceBotZ],
      [L.rCross * 0.86, L.rCross * 0.96],
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 9, parent: frameGroup }
    ));
    braceMesh.userData.sideIndex = sideIdx;

    const frontKickY = L.botBarY * 1.15;
    makeStrutBetween(
      `frame_front_gusset_${tag}`,
      [px, frontKickY, evalPostZ(frontKickY)],
      [px, L.footH * 0.65, L.footD * 0.38],
      [L.rCross * 0.62, L.rCross * 0.68],
      matWoodDark,
      { embed: 0.020 * S, radialSeg: 8, parent: frameGroup }
    );
  }
  skidGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const topBarZ = evalPostZ(L.topBarY) + L.rPost * 0.72;
  const botBarZ = evalPostZ(L.botBarY) + L.rPost * 0.72;
  const barHalfSpan = L.halfW + L.barOverhang;

  const topBarGeo = makeTaperedTube(
    [[-barHalfSpan, L.topBarY, topBarZ], [0, L.topBarY + 0.008 * S, topBarZ], [barHalfSpan, L.topBarY, topBarZ]],
    [L.rCross * 0.88, L.rCross * 1.05, L.rCross * 0.88], 10, 10, { capEnds: true }
  );
  const topBarMesh = markNamedPart(makeMesh('frame_crossbar_top', topBarGeo, matWood));
  frameGroup.add(topBarMesh);
  topBarGeo.dispose();

  const botBarGeo = makeTaperedTube(
    [[-barHalfSpan * 0.96, L.botBarY, botBarZ], [0, L.botBarY - 0.005 * S, botBarZ], [barHalfSpan * 0.96, L.botBarY, botBarZ]],
    [L.rCross * 0.90, L.rCross * 1.02, L.rCross * 0.90], 10, 10, { capEnds: true }
  );
  const botBarMesh = markNamedPart(makeMesh('frame_crossbar_bot', botBarGeo, matWood));
  frameGroup.add(botBarMesh);
  botBarGeo.dispose();

  const rearStrutY = L.frameH * 0.36;
  const rearStrutZ = -L.footD * 0.20;
  makeStrutBetween(
    'frame_rear_stretcher',
    [-L.halfW, rearStrutY, rearStrutZ],
    [L.halfW, rearStrutY, rearStrutZ],
    [L.rCross * 0.75, L.rCross * 0.75],
    matWoodDark,
    { embed: 0.025 * S, radialSeg: 8, parent: frameGroup }
  );

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    for (const [bName, by, bz] of [['top', L.topBarY, topBarZ], ['bot', L.botBarY, botBarZ]]) {
      const lash1 = makeMesh(`frame_lash_${tag}_${bName}_a`, lashGeo, matRope);
      lash1.position.set(sx * L.halfW, by, bz - L.rPost * 0.32);
      lash1.rotation.set(0.55, sx * 0.65, 0.35);
      frameGroup.add(lash1);

      const lash2 = makeMesh(`frame_lash_${tag}_${bName}_b`, lashGeo, matRope);
      lash2.position.set(sx * L.halfW, by, bz - L.rPost * 0.32);
      lash2.rotation.set(-0.55, -sx * 0.65, -0.35);
      frameGroup.add(lash2);
    }
  }
  lashGeo.dispose();

  const hideCenterY = (L.topBarY + L.botBarY) * 0.5;
  const hideCenterZ = (topBarZ + botBarZ) * 0.5 + 0.010 * S;
  const hideSpanW = L.frameW * 0.76;
  const hideSpanH = (L.topBarY - L.botBarY) * 0.78;
  const hw = hideSpanW * 0.5;
  const hh = hideSpanH * 0.5;

  const hidePts2D = [
    [0, hh * 0.94],
    [hw * 0.24, hh * 0.86],
    [hw * 0.56, hh * 0.95],
    [hw * 0.92, hh * 0.82],
    [hw * 0.98, hh * 0.44],
    [hw * 0.74, hh * 0.06],
    [hw * 0.96, -hh * 0.46],
    [hw * 0.84, -hh * 0.88],
    [hw * 0.36, -hh * 0.80],
    [hw * 0.10, -hh * 0.98],
    [-hw * 0.10, -hh * 0.98],
    [-hw * 0.36, -hh * 0.80],
    [-hw * 0.84, -hh * 0.88],
    [-hw * 0.96, -hh * 0.46],
    [-hw * 0.74, hh * 0.06],
    [-hw * 0.98, hh * 0.44],
    [-hw * 0.92, hh * 0.82],
    [-hw * 0.56, hh * 0.95],
    [-hw * 0.24, hh * 0.86]
  ];
  const hideThick = 0.022 * S;
  const hideGeo = makeBeveledExtrude(hidePts2D, hideThick, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.045 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    smoothBevel: true
  });
  const hidePivot = makeGroup('stretched_hide_group');
  hidePivot.position.set(0, hideCenterY, hideCenterZ);
  hidePivot.rotation.x = L.tiltRad;
  frameGroup.add(hidePivot);

  const hideMesh = markNamedPart(makeMesh('stretched_animal_hide', hideGeo, matHide));
  hidePivot.add(hideMesh);
  hideGeo.dispose();

  const matHideFrontDecal = makeCanvasDecal('mat_hide_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.48, w * 0.08, w * 0.5, h * 0.5, w * 0.46);
    grad.addColorStop(0, 'rgba(235, 194, 138, 0.55)');
    grad.addColorStop(0.65, 'rgba(182, 126, 72, 0.28)');
    grad.addColorStop(1, 'rgba(110, 68, 34, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(104, 62, 28, 0.26)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const yy = h * (0.20 + i * 0.10);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, yy);
      ctx2d.quadraticCurveTo(w * 0.5, yy + (i % 2 === 0 ? 10 : -8), w * 0.78, yy + 4);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(74, 42, 20, 0.72)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.72, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(74, 42, 20, 0.78)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('T', w * 0.72, h * 0.73, 34);
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02, transparent: true });

  mountSurfaceDecal('hide_front_grain_decal', hideMesh, matHideFrontDecal, [hideSpanW * 0.74, hideSpanH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: hidePivot
  });

  const matHideBackDecal = makeCanvasDecal('mat_hide_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.05, w * 0.5, h * 0.5, w * 0.45);
    grad.addColorStop(0, 'rgba(130, 82, 44, 0.50)');
    grad.addColorStop(1, 'rgba(90, 54, 28, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
  }, { width: 128, height: 128, roughness: 0.82, metalness: 0.0, transparent: true });

  mountSurfaceDecal('hide_back_suede_decal', hideMesh, matHideBackDecal, [hideSpanW * 0.68, hideSpanH * 0.66], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: hidePivot
  });

  const toFramePt = (lx, ly) => {
    const cosT = Math.cos(L.tiltRad);
    const sinT = Math.sin(L.tiltRad);
    return [
      lx,
      hideCenterY + ly * cosT,
      hideCenterZ + ly * sinT
    ];
  };

  const lacingAnchors = [
    { h: [-hw * 0.52, hh * 0.88], f: [-L.halfW * 0.48, L.topBarY, topBarZ] },
    { h: [0, hh * 0.88],          f: [0, L.topBarY, topBarZ] },
    { h: [hw * 0.52, hh * 0.88],  f: [L.halfW * 0.48, L.topBarY, topBarZ] },
    { h: [hw * 0.88, hh * 0.72],  f: [L.halfW, L.topBarY - 0.14 * S, evalPostZ(L.topBarY - 0.14 * S)] },
    { h: [hw * 0.86, hh * 0.25],  f: [L.halfW, hideCenterY + 0.12 * S, evalPostZ(hideCenterY + 0.12 * S)] },
    { h: [hw * 0.84, -hh * 0.38], f: [L.halfW, hideCenterY - 0.18 * S, evalPostZ(hideCenterY - 0.18 * S)] },
    { h: [hw * 0.78, -hh * 0.80], f: [L.halfW * 0.62, L.botBarY, botBarZ] },
    { h: [0, -hh * 0.86],         f: [0, L.botBarY, botBarZ] },
    { h: [-hw * 0.78, -hh * 0.80], f: [-L.halfW * 0.62, L.botBarY, botBarZ] },
    { h: [-hw * 0.84, -hh * 0.38], f: [-L.halfW, hideCenterY - 0.18 * S, evalPostZ(hideCenterY - 0.18 * S)] },
    { h: [-hw * 0.86, hh * 0.25],  f: [-L.halfW, hideCenterY + 0.12 * S, evalPostZ(hideCenterY + 0.12 * S)] },
    { h: [-hw * 0.88, hh * 0.72],  f: [-L.halfW, L.topBarY - 0.14 * S, evalPostZ(L.topBarY - 0.14 * S)] }
  ];

  const knotGeo = new THREE.SphereGeometry(0.015 * S, 6, 5);
  for (const [idx, pair] of lacingAnchors.entries()) {
    const pHide = toFramePt(pair.h[0], pair.h[1]);
    makeStrutBetween(
      `hide_lacing_cord_${idx + 1}`,
      pHide,
      pair.f,
      [0.0085 * S, 0.0085 * S],
      matRope,
      { embed: 0.016 * S, radialSeg: 6, parent: frameGroup }
    );
    const knot = makeMesh(`hide_lacing_knot_${idx + 1}`, knotGeo, matRope);
    knot.position.set(pHide[0], pHide[1], pHide[2]);
    frameGroup.add(knot);
  }
  knotGeo.dispose();

  let vatGroup = null;
  if (hasToolBench) {
    vatGroup = makeGroup('tanning_tools_group');
    animGroup.add(vatGroup);

    const vatProfile = [
      [0, 0],
      [L.rVat * 0.86, 0],
      [L.rVat * 0.96, L.vatH * 0.45],
      [L.rVat, L.vatH],
      [L.rVat * 0.88, L.vatH],
      [L.rVat * 0.84, L.vatH * 0.76],
      [0, L.vatH * 0.76]
    ];
    const vatGeo = makeLatheProfile(vatProfile, 16);
    const vatMesh = markNamedPart(makeMesh('tanning_vat_bucket', vatGeo, matWood));
    vatMesh.position.set(L.vatX, 0, L.vatZ);
    vatGroup.add(vatMesh);
    vatGeo.dispose();

    const liqGeo = makeLatheProfile([[0, 0], [L.rVat * 0.86, 0], [L.rVat * 0.86, 0.025 * S], [0, 0.025 * S]], 16);
    const liqMesh = markNamedPart(makeMesh('tanning_vat_liquid', liqGeo, matLiquid));
    liqMesh.position.set(L.vatX, L.vatH * 0.77, L.vatZ);
    vatGroup.add(liqMesh);
    liqGeo.dispose();

    for (const [hIdx, hy, hr] of [[1, L.vatH * 0.24, L.rVat * 0.92], [2, L.vatH * 0.76, L.rVat * 0.99]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.012 * S, 6, 18);
      const hoop = makeMesh(`vat_iron_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(L.vatX, hy, L.vatZ);
      vatGroup.add(hoop);
      hoopGeo.dispose();
    }

    const rollGeo = makeLatheProfile([
      [0, -L.rollLen * 0.5],
      [L.rRoll, -L.rollLen * 0.5],
      [L.rRoll * 1.04, 0],
      [L.rRoll, L.rollLen * 0.5],
      [0, L.rollLen * 0.5]
    ], 14);
    const rollMesh = markNamedPart(makeMesh('cured_leather_roll', rollGeo, matHide));
    rollMesh.rotation.x = Math.PI / 2;
    rollMesh.rotation.z = 0.22;
    rollMesh.position.set(L.rollX, L.rRoll, L.rollZ);
    vatGroup.add(rollMesh);
    rollGeo.dispose();

    for (const [sIdx, sz] of [[1, -L.rollLen * 0.24], [2, L.rollLen * 0.24]]) {
      const strapGeo = new THREE.TorusGeometry(L.rRoll * 1.03, 0.011 * S, 6, 14);
      const strap = makeMesh(`leather_roll_strap_${sIdx}`, strapGeo, matWoodDark);
      strap.position.set(L.rollX - Math.sin(0.22) * sz, L.rRoll, L.rollZ + Math.cos(0.22) * sz);
      strap.rotation.y = -0.22;
      vatGroup.add(strap);
      strapGeo.dispose();
    }

    const bladePts = [
      [-0.14 * S, 0.016 * S],
      [0, 0.028 * S],
      [0.14 * S, 0.016 * S],
      [0.13 * S, -0.022 * S],
      [0, -0.012 * S],
      [-0.13 * S, -0.022 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const scraperGroup = makeGroup('fleshing_scraper_tool');
    scraperGroup.position.set(L.halfW * 0.42, L.botBarY + L.rCross + 0.012 * S, botBarZ + 0.015 * S);
    scraperGroup.rotation.set(0.32, -0.15, 0.06);
    vatGroup.add(scraperGroup);

    const bladeMesh = markNamedPart(makeMesh('fleshing_knife_blade', bladeGeo, matIron));
    scraperGroup.add(bladeMesh);
    bladeGeo.dispose();

    const handleGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.008 * S], [0.020 * S, 0.055 * S], [0.014 * S, 0.105 * S], [0, 0.112 * S]], 10);
    for (const hs of [-1, 1]) {
      const hdl = makeMesh(`fleshing_knife_handle_${hs < 0 ? 'l' : 'r'}`, handleGeo, matWoodDark);
      hdl.position.set(hs * 0.135 * S, 0, 0);
      hdl.rotation.z = -hs * Math.PI * 0.5;
      scraperGroup.add(hdl);
    }
    handleGeo.dispose();
  }

  if (hasLanternHook) {
    const lanternGroup = makeGroup('hanging_camp_lantern');
    const hookX = L.halfW + L.barOverhang * 0.62;
    const hookY = L.topBarY;
    const hookZ = topBarZ;
    lanternGroup.position.set(hookX, hookY, hookZ);
    frameGroup.add(lanternGroup);

    const collarGeo = new THREE.TorusGeometry(L.rCross * 1.02, 0.012 * S, 7, 14);
    const collar = makeMesh('lantern_hook_collar', collarGeo, matIron);
    collar.rotation.y = Math.PI / 2;
    lanternGroup.add(collar);
    collarGeo.dispose();

    const hookPts = [
      [0, -L.rCross * 0.85, 0],
      [0, -0.10 * S, 0.018 * S],
      [0, -0.17 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 8, 7, { capEnds: true });
    const hookMesh = makeMesh('lantern_s_hook', hookGeo, matIron);
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = -0.18 * S;
    const lanternH = 0.22 * S;
    const rLantern = 0.072 * S;

    const capGeo = makeLatheProfile([
      [0, 0.058 * S],
      [rLantern * 0.42, 0.048 * S],
      [rLantern * 1.15, 0.008 * S],
      [rLantern * 1.12, 0],
      [0, 0]
    ], 12);
    const capMesh = markNamedPart(makeMesh('lantern_top_cap', capGeo, matBrass));
    capMesh.position.set(0, lanternTopY - 0.04 * S, 0);
    lanternGroup.add(capMesh);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, -0.042 * S],
      [rLantern * 1.02, -0.036 * S],
      [rLantern * 1.12, 0],
      [0, 0]
    ], 12);
    const baseMesh = markNamedPart(makeMesh('lantern_base_dish', baseGeo, matBrass));
    baseMesh.position.set(0, lanternTopY - 0.04 * S - lanternH, 0);
    lanternGroup.add(baseMesh);
    baseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.56, lanternH * 0.22],
      [rLantern * 0.42, lanternH * 0.62],
      [0, lanternH * 0.85]
    ], 10);
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, lanternTopY - 0.04 * S - lanternH + 0.012 * S, 0);
    lanternGroup.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.84, 0],
      [rLantern * 0.90, lanternH * 0.5],
      [rLantern * 0.82, lanternH],
      [0, lanternH]
    ], 12);
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    glassMesh.position.set(0, lanternTopY - 0.04 * S - lanternH, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * rLantern * 0.96;
      const cz = Math.sin(ang) * rLantern * 0.96;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, lanternTopY - 0.04 * S, cz],
        [cx, lanternTopY - 0.04 * S - lanternH, cz],
        0.007 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternGroup }
      );
    }
  }

  addSocket('top_stack', frameGroup, [0, L.topBarY + L.rCross, topBarZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rollX, 0, L.rollZ + 0.22 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, 0, L.footD * 0.5 + 0.20 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(frameGroup, {
    name: 'col_tanning_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (vatGroup) {
    addAutoCollider(vatGroup, {
      name: 'col_tanning_tools',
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