// Asset: giant_pencil | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_pencil',
  name: 'Giant Stylized Pencil',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_prop', 'customizable_colorway', 'night_glow'],
  sceneTags: ['pencil', 'giant', 'stationery', 'school', 'toy', 'casual', 'minigame', 'obstacle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the graphite tip for perched props or floating status icons',
    wall_mount: 'Upper side shaft mount for attaching charms, ribbons, or signage',
    front_entry: 'Front floor approach point in front of the pencil base'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'pastel_mint', 'royal_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pencilHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 1.8,
      max: 3.2,
      step: 0.1
    },
    hasShavings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClipCharm: {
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
      label: 'Classic No. 2 Giant Pencil',
      values: { colorway: 'classic_yellow', accentColor: '', pencilHeight: 2.5, hasShavings: true, hasClipCharm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stubby Mint Pencil',
      values: { colorway: 'pastel_mint', accentColor: '', pencilHeight: 1.8, hasShavings: false, hasClipCharm: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Towering Studio Pencil',
      values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', pencilHeight: 3.2, hasShavings: true, hasClipCharm: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Graphite Pencil',
      values: { colorway: 'royal_indigo', accentColor: '#00E5FF', pencilHeight: 2.6, hasShavings: true, hasClipCharm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Display Pencil',
      values: { colorway: 'pastel_mint', accentColor: '#FF3B6B', pencilHeight: 2.3, hasShavings: false, hasClipCharm: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_eraser_block',
    'giant_wooden_ruler_bridge',
    'giant_crayon_pillar',
    'desktop_pencil_sharpener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'pastel_mint', 'royal_indigo'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pencilHeight = clamp(options.pencilHeight, 1.8, 3.2, 2.5);
  const hasShavings = options.hasShavings !== undefined ? Boolean(options.hasShavings) : true;
  const hasClipCharm = options.hasClipCharm !== undefined ? Boolean(options.hasClipCharm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pencilHeight, hasShavings, hasClipCharm, nightMode, scale: scaleVal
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
    classic_yellow: {
      paint: '#F2B830',
      eraser: '#F08A9B',
      brass: '#D8A648',
      band: '#2F6FD6',
      wood: '#C8925C',
      graphite: '#2E333B',
      sharpener: '#D9434F',
      gem: '#FF9E2C'
    },
    pastel_mint: {
      paint: '#59C6A5',
      eraser: '#FFA0B4',
      brass: '#E2BA64',
      band: '#FF6B7A',
      wood: '#CFA06E',
      graphite: '#323842',
      sharpener: '#F2B830',
      gem: '#FF3B6B'
    },
    royal_indigo: {
      paint: '#3D52A8',
      eraser: '#E87E9A',
      brass: '#C9D2DC',
      band: '#00B8D4',
      wood: '#BA8552',
      graphite: '#242933',
      sharpener: '#5E42A6',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = pencilHeight * S;
  const rShaft = 0.24 * S;
  const apothem = rShaft * Math.sqrt(3) * 0.5;
  const eraserH = 0.28 * S;
  const rEraser = rShaft * 0.90;
  const ferruleH = 0.30 * S;
  const rFerrule = rShaft * 0.96;
  const ferruleTopY = eraserH + ferruleH;
  const coneH = Math.min(0.64 * S, totalH * 0.28);
  const leadH = coneH * 0.30;
  const woodConeH = coneH - leadH;
  const shaftBotY = ferruleTopY - 0.015 * S;
  const shaftTopY = totalH - coneH;
  const shaftH = shaftTopY - shaftBotY;
  const tipBaseY = shaftTopY + woodConeH;
  const rConeBase = apothem * 1.015;
  const rLeadBase = rConeBase * 0.32;
  const sharpW = 0.28 * S;
  const sharpH = 0.16 * S;
  const sharpD = 0.36 * S;
  const sharpX = -(rEraser + sharpW * 0.5 + 0.11 * S);
  const sharpZ = 0.18 * S;

  const L = strictLayout({
    S, totalH, rShaft, apothem, eraserH, rEraser, ferruleH, rFerrule,
    ferruleTopY, coneH, leadH, woodConeH, shaftBotY, shaftTopY, shaftH,
    tipBaseY, rConeBase, rLeadBase, sharpW, sharpH, sharpD, sharpX, sharpZ
  });

  const matPaint = makeMat('mat_pencil_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_pencil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_pencil_band', 'cloth_accent', {
    color: pal.band, roughness: 0.46, metalness: 0.08
  });
  const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'secondary_trim', {
    color: pal.graphite, roughness: 0.28, metalness: 0.36, hdrMetalness: 0.68
  });
  const matSharpener = makeMat('mat_sharpener_body', 'primary_surface', {
    color: pal.sharpener, roughness: 0.44, metalness: 0.05
  });
  const matSteel = makeMat('mat_sharpener_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_pencil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pencil_paint) matByName.mat_pencil_paint.color.set(p.paint);
    if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
    if (matByName.mat_pencil_brass) matByName.mat_pencil_brass.color.set(p.brass);
    if (matByName.mat_pencil_band) matByName.mat_pencil_band.color.set(p.band);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.wood);
    if (matByName.mat_pencil_graphite) matByName.mat_pencil_graphite.color.set(p.graphite);
    if (matByName.mat_sharpener_body) matByName.mat_sharpener_body.color.set(p.sharpener);
    if (matByName.mat_pencil_glow) {
      matByName.mat_pencil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pencil_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pencil_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const pencilParts = [];

  // 1. Chunky Vinyl Eraser (grounded flat at y = 0)
  const eraserGeo = makeLatheProfile([
    [0, 0],
    [L.rEraser * 0.84, 0],
    [L.rEraser * 0.95, 0.022 * S],
    [L.rEraser, 0.062 * S],
    [L.rEraser, L.eraserH],
    [L.rEraser * 0.94, L.eraserH + 0.022 * S],
    [0, L.eraserH + 0.022 * S]
  ], radialSeg);
  const eraserMesh = markNamedPart(makeMesh('pencil_eraser', eraserGeo, matEraser));
  animGroup.add(eraserMesh);
  pencilParts.push(eraserMesh);
  eraserGeo.dispose();

  // Base chamfered rubber lip ring
  const eraserCollarGeo = new THREE.TorusGeometry(L.rEraser * 0.99, 0.014 * S, 8, radialSeg);
  const eraserCollar = markNamedPart(makeMesh('pencil_eraser_collar', eraserCollarGeo, matEraser));
  eraserCollar.rotation.x = Math.PI * 0.5;
  eraserCollar.position.set(0, L.eraserH - 0.008 * S, 0);
  animGroup.add(eraserCollar);
  eraserCollarGeo.dispose();

  // 2. Sculpted Crimped Brass Ferrule
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.94, 0],
    [L.rFerrule + 0.013 * S, 0.024 * S],
    [L.rFerrule + 0.013 * S, 0.052 * S],
    [L.rFerrule - 0.009 * S, 0.072 * S],
    [L.rFerrule - 0.009 * S, 0.118 * S],
    [L.rFerrule + 0.014 * S, 0.136 * S],
    [L.rFerrule + 0.014 * S, 0.164 * S],
    [L.rFerrule - 0.009 * S, 0.182 * S],
    [L.rFerrule - 0.009 * S, 0.228 * S],
    [L.rFerrule + 0.015 * S, 0.248 * S],
    [L.rFerrule + 0.015 * S, 0.284 * S],
    [L.rFerrule * 0.98, L.ferruleH],
    [0, L.ferruleH]
  ], radialSeg));
  const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(0, L.eraserH, 0);
  animGroup.add(ferruleMesh);
  pencilParts.push(ferruleMesh);
  ferruleGeo.dispose();

  // Ferrule accent enamel stripes seated cleanly inside the two recessed grooves
  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule - 0.002 * S, 0],
    [L.rFerrule - 0.002 * S, 0.032 * S],
    [0, 0.032 * S]
  ], radialSeg);
  for (const [bIdx, bY] of [[1, L.eraserH + 0.079 * S], [2, L.eraserH + 0.189 * S]]) {
    const band = makeMesh(`pencil_ferrule_band_${bIdx}`, bandGeo, matBand);
    band.position.set(0, bY, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // 6 chunky 1.5x domed crimp rivets around the ferrule mid-bead
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const rivet = makeMesh(`pencil_ferrule_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rFerrule + 0.011 * S),
      L.eraserH + 0.150 * S,
      Math.sin(ang) * (L.rFerrule + 0.011 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Beveled Hexagonal Painted Shaft (flat faces aligned to +Z and -Z)
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    hexPts.push([Math.cos(ang) * L.rShaft, Math.sin(ang) * L.rShaft]);
  }
  const shaftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.shaftH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.022 * S,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const shaftMesh = markNamedPart(makeMesh('pencil_shaft', shaftGeo, matPaint));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  pencilParts.push(shaftMesh);
  shaftGeo.dispose();

  // 6 sculpted paint-to-wood transition scallops hugging the cone base
  const scallopGeo = makeRoundedBox(L.rShaft * 0.82, 0.072 * S, 0.046 * S, 0.018 * S, 2, 2.3);
  for (let i = 0; i < 6; i++) {
    const faceAng = (i * Math.PI) / 3 + Math.PI / 6;
    const sc = makeMesh(`pencil_scallop_${i + 1}`, scallopGeo, matPaint);
    sc.position.set(
      Math.cos(faceAng) * (L.apothem - 0.018 * S),
      L.shaftTopY + 0.008 * S,
      Math.sin(faceAng) * (L.apothem - 0.018 * S)
    );
    sc.rotation.y = Math.PI * 0.5 - faceAng;
    sc.rotation.x = -0.26;
    animGroup.add(sc);
  }
  scallopGeo.dispose();

  // 4. Shaved Cedar Wood Cone
  const woodConeGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rConeBase * 1.03, -0.024 * S],
    [L.rConeBase, 0.015 * S],
    [L.rConeBase * 0.72, L.woodConeH * 0.42],
    [L.rConeBase * 0.47, L.woodConeH * 0.78],
    [L.rLeadBase * 1.02, L.woodConeH],
    [L.rLeadBase * 0.90, L.woodConeH + 0.018 * S],
    [0, L.woodConeH + 0.018 * S]
  ], radialSeg);
  const woodConeMesh = markNamedPart(makeMesh('pencil_wood_cone', woodConeGeo, matWood));
  woodConeMesh.position.set(0, L.shaftTopY, 0);
  animGroup.add(woodConeMesh);
  pencilParts.push(woodConeMesh);
  woodConeGeo.dispose();

  // Subtle luminous collar ring at wood-to-graphite transition for night readability
  const tipRingGeo = new THREE.TorusGeometry(L.rLeadBase * 0.98, 0.010 * S, 8, radialSeg);
  const tipRing = markNamedPart(makeMesh('pencil_tip_collar', tipRingGeo, matGlow, false));
  tipRing.rotation.x = Math.PI * 0.5;
  tipRing.position.set(0, L.tipBaseY, 0);
  animGroup.add(tipRing);
  tipRingGeo.dispose();

  // 5. Sculpted Graphite Lead Tip
  const leadGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rLeadBase * 0.99, -0.016 * S],
    [L.rLeadBase, 0],
    [L.rLeadBase * 0.62, L.leadH * 0.45],
    [L.rLeadBase * 0.24, L.leadH * 0.86],
    [0.011 * S, L.leadH * 0.96],
    [0, L.leadH]
  ], radialSeg);
  const leadMesh = markNamedPart(makeMesh('pencil_graphite_tip', leadGeo, matGraphite));
  leadMesh.position.set(0, L.tipBaseY, 0);
  animGroup.add(leadMesh);
  pencilParts.push(leadMesh);
  leadGeo.dispose();

  // 6. Printed Pencil Stamps (Front +Z and Back -Z flat hex faces)
  const matFrontStamp = makeCanvasDecal('mat_pencil_front_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.rotate(-Math.PI * 0.5);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(-h * 0.44, -w * 0.34, h * 0.88, w * 0.68);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 2  *  HB', 0, 2, h * 0.78);
    ctx2d.restore();
  }, { width: 128, height: 512, roughness: 0.35, metalness: 0.15 });

  mountSurfaceDecal('pencil_front_stamp', shaftMesh, matFrontStamp, [L.rShaft * 0.72, Math.min(L.shaftH * 0.66, 0.86 * S)], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_pencil_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.rotate(Math.PI * 0.5);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT  EDITION', 0, -10, h * 0.76);
    for (let t = -7; t <= 7; t++) {
      const tx = t * 22;
      const tickH = t % 2 === 0 ? 18 : 10;
      ctx2d.fillRect(tx - 2, 16, 4, tickH);
    }
    ctx2d.restore();
  }, { width: 128, height: 512, roughness: 0.35, metalness: 0.15 });

  mountSurfaceDecal('pencil_back_stamp', shaftMesh, matBackStamp, [L.rShaft * 0.70, Math.min(L.shaftH * 0.62, 0.80 * S)], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Toggleable Structure A: Brass Pocket Clip & Glowing Charm (+X Hero Asymmetry)
  if (hasClipCharm) {
    const clipY = L.ferruleTopY + L.shaftH * 0.62;
    const clipCollarGeo = new THREE.TorusGeometry(L.rShaft * 0.99, 0.020 * S, 8, radialSeg);
    const clipCollar = markNamedPart(makeMesh('pencil_clip_collar', clipCollarGeo, matBrass));
    clipCollar.rotation.x = Math.PI * 0.5;
    clipCollar.position.set(0, clipY, 0);
    animGroup.add(clipCollar);
    clipCollarGeo.dispose();

    const clipArmGeo = makeTaperedTube([
      [L.rShaft - 0.015 * S, clipY, 0],
      [L.rShaft + 0.075 * S, clipY - 0.02 * S, 0],
      [L.rShaft + 0.088 * S, clipY - 0.24 * S, 0],
      [L.rShaft + 0.068 * S, clipY - 0.44 * S, 0]
    ], [0.026 * S, 0.024 * S, 0.020 * S, 0.018 * S], 14, 8, { profile: 'strap', aspect: 0.55 });
    const clipArm = markNamedPart(makeMesh('pencil_clip_arm', clipArmGeo, matBrass));
    animGroup.add(clipArm);
    clipArmGeo.dispose();

    const clipBallGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const clipBall = makeMesh('pencil_clip_tip_ball', clipBallGeo, matBrass);
    clipBall.position.set(L.rShaft + 0.068 * S, clipY - 0.44 * S, 0);
    animGroup.add(clipBall);
    clipBallGeo.dispose();

    const charmRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
    const charmRing = makeMesh('pencil_charm_ring', charmRingGeo, matBrass);
    charmRing.position.set(L.rShaft + 0.068 * S, clipY - 0.485 * S, 0);
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    const charmGem = markNamedPart(makeMesh('pencil_charm_gem', charmGemGeo, matGlow, false));
    charmGem.position.set(L.rShaft + 0.068 * S, clipY - 0.555 * S, 0);
    charmGem.scale.set(0.85, 1.25, 0.85);
    animGroup.add(charmGem);
    charmGemGeo.dispose();
  }

  // 8. Toggleable Structure B: Curled Wood Shavings & Chunky Tabletop Sharpener at Base
  const sharpenerParts = [];
  if (hasShavings) {
    const ribbonPts = [];
    const ribbonRadii = [];
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = -0.3 + t * Math.PI * 1.45;
      const rad = L.rEraser + 0.048 * S + t * 0.14 * S;
      const ry = 0.032 * S + Math.sin(t * Math.PI) * 0.048 * S;
      ribbonPts.push([Math.cos(ang) * rad, ry, Math.sin(ang) * rad]);
      ribbonRadii.push((0.022 + Math.sin(t * Math.PI) * 0.036) * S);
    }
    const shavingGeo = makeTaperedTube(ribbonPts, ribbonRadii, 22, 8, {
      profile: 'ribbon',
      aspect: 0.24,
      normalHint: [0, 1, 0]
    });
    const shavingMain = markNamedPart(makeMesh('pencil_shaving_ribbon', shavingGeo, matWood));
    animGroup.add(shavingMain);
    shavingGeo.dispose();

    const trimPts = ribbonPts.map(([px, py, pz]) => [px * 1.045, py + 0.008 * S, pz * 1.045]);
    const shavingTrimGeo = makeTaperedTube(trimPts, 0.011 * S, 20, 6, { profile: 'round' });
    const shavingTrim = makeMesh('pencil_shaving_paint_edge', shavingTrimGeo, matPaint);
    animGroup.add(shavingTrim);
    shavingTrimGeo.dispose();

    const backCurlPts = [
      [0.24 * S, 0.028 * S, -0.22 * S],
      [0.34 * S, 0.056 * S, -0.18 * S],
      [0.38 * S, 0.042 * S, -0.06 * S],
      [0.30 * S, 0.026 * S, -0.01 * S]
    ];
    const backCurlGeo = makeTaperedTube(backCurlPts, [0.018 * S, 0.042 * S, 0.036 * S, 0.016 * S], 12, 6, {
      profile: 'ribbon',
      aspect: 0.28,
      normalHint: [0, 1, 0]
    });
    const backCurl = makeMesh('pencil_shaving_curl_back', backCurlGeo, matWood);
    animGroup.add(backCurl);
    backCurlGeo.dispose();

    // Chunky Toy Sharpener Block spaced cleanly outside eraser radius
    const sharpBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.sharpW, L.sharpH, L.sharpD, 0.038 * S, 0.034 * S, 0.016 * S, { upAxis: '+y' }));
    const sharpBody = markNamedPart(makeMesh('sharpener_body', sharpBodyGeo, matSharpener));
    sharpBody.position.set(L.sharpX, L.sharpH * 0.5, L.sharpZ);
    sharpBody.rotation.y = 0.34;
    animGroup.add(sharpBody);
    sharpenerParts.push(sharpBody);
    sharpBodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sharpW * 0.56, 0.014 * S, L.sharpD * 0.66, 0.004 * S, 1, 3.0));
    const blade = makeMesh('sharpener_blade', bladeGeo, matSteel);
    blade.position.set(0, L.sharpH * 0.5 - 0.016 * S, 0);
    sharpBody.add(blade);
    bladeGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.016 * S, 10);
    const screw = makeMesh('sharpener_screw', screwGeo, matBrass);
    screw.position.set(0.028 * S, L.sharpH * 0.5 - 0.006 * S, 0.048 * S);
    sharpBody.add(screw);
    screwGeo.dispose();

    const holeRimGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 16);
    const holeRim = makeMesh('sharpener_hole_rim', holeRimGeo, matGraphite);
    holeRim.position.set(0, 0, L.sharpD * 0.5 + 0.004 * S);
    sharpBody.add(holeRim);
    holeRimGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.rShaft, L.ferruleTopY + L.shaftH * 0.62, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rShaft + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pencilParts, {
    name: 'col_pencil_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sharpenerParts.length > 0) {
    addAutoCollider(sharpenerParts, {
      name: 'col_sharpener_block',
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