// Asset: easel_wooden_tripod | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Sculpted A-frame studio tripod easel with sliding brush ledge, hinged rear leg, stretched artwork canvas, palette, and clip-on brass lamp.
// Rig: hinge_mechanism (rear_leg_pivot + prismatic ledge_slide_pivot) | Alignment: bottom-only

export const meta = {
  id: 'easel_wooden_tripod',
  name: 'Wooden Tripod Easel',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workstation_easel', 'adjustable_ledge', 'customizable_colorway'],
  sceneTags: ['easel', 'tripod', 'studio', 'painting', 'art', 'wood', 'creator_studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the sliding wooden brush and canvas ledge',
    canvas_mount: 'Front canvas resting plane above the adjustable ledge',
    lamp_mount: 'Top crown clamp anchor for studio work lamps or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_beech',
      options: ['warm_beech', 'atelier_walnut', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    easelHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.45,
      max: 1.95,
      step: 0.05
    },
    hasCanvasAndPalette: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ledgeSlide: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Beech Studio Easel',
      values: { colorway: 'warm_beech', accentColor: '', easelHeight: 1.72, hasCanvasAndPalette: true, ledgeSlide: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Frame',
      values: { colorway: 'nordic_ash', accentColor: '', easelHeight: 1.45, hasCanvasAndPalette: false, ledgeSlide: 0.1, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Atelier Walnut',
      values: { colorway: 'atelier_walnut', accentColor: '', easelHeight: 1.95, hasCanvasAndPalette: true, ledgeSlide: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Atelier',
      values: { colorway: 'atelier_walnut', accentColor: '#FF9E2C', easelHeight: 1.78, hasCanvasAndPalette: true, ledgeSlide: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Display Frame',
      values: { colorway: 'nordic_ash', accentColor: '#00E5FF', easelHeight: 1.60, hasCanvasAndPalette: false, ledgeSlide: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_paint_palette',
    'artist_wooden_stool',
    'studio_brush_caddy',
    'framed_canvas_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_beech', 'atelier_walnut', 'nordic_ash'], 'warm_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const easelHeight = clamp(options.easelHeight, 1.45, 1.95, 1.72);
  const hasCanvasAndPalette = options.hasCanvasAndPalette !== undefined ? Boolean(options.hasCanvasAndPalette) : true;
  const ledgeSlide = clamp(options.ledgeSlide, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, easelHeight, hasCanvasAndPalette, ledgeSlide, nightMode, scale: S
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
    warm_beech:     { wood: '#B68352', woodDark: '#855832', brass: '#D4A24C', iron: '#3A414A', rubber: '#2B3038', canvas: '#F7EFE1', shade: '#2F5D4A', glow: '#FF9E2C' },
    atelier_walnut: { wood: '#6E4726', woodDark: '#4D2F18', brass: '#E0AE52', iron: '#2F3540', rubber: '#23272E', canvas: '#F5EBD8', shade: '#6E2B34', glow: '#FF9E2C' },
    nordic_ash:     { wood: '#D6BE9B', woodDark: '#A68D6A', brass: '#B8C4D0', iron: '#4A5260', rubber: '#323842', canvas: '#FAF6EE', shade: '#2F5B8A', glow: '#FFF0B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_beech;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = easelHeight * S;
  const footPadH = 0.024 * S;
  const crownY = H - 0.085 * S;
  const crownZ = -0.055 * S;
  const frontFootZ = 0.255 * S;
  const rearFootZ = -0.465 * S;
  const frontHalfW = 0.355 * S;
  const topHalfW = 0.052 * S;
  const legW = 0.038 * S;
  const legD = 0.028 * S;
  const tiltRad = Math.atan2(frontFootZ - crownZ, crownY - footPadH);
  const frameLen = Math.hypot(crownY - footPadH, frontFootZ - crownZ);
  const splayRad = Math.atan2(frontHalfW - topHalfW, frameLen);
  const legLen = Math.hypot(frontHalfW - topHalfW, frameLen);
  const ledgeW = 0.62 * S;
  const ledgeD = 0.095 * S;
  const ledgeH = 0.044 * S;
  const ledgeMinFrac = 0.34;
  const ledgeStroke = frameLen * 0.24;
  const canvasW = 0.56 * S;
  const canvasH = 0.68 * S;
  const canvasD = 0.028 * S;

  const L = strictLayout({
    S, H, footPadH, crownY, crownZ, frontFootZ, rearFootZ,
    frontHalfW, topHalfW, legW, legD, tiltRad, frameLen, splayRad, legLen,
    ledgeW, ledgeD, ledgeH, ledgeMinFrac, ledgeStroke, canvasW, canvasH, canvasD,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
  });

  const matWood = makeMat('mat_easel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matWoodDark = makeMat('mat_easel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matBrass = makeMat('mat_easel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_easel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
  const matRubber = makeMat('mat_easel_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber' });
  const matCanvas = makeMat('mat_easel_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matShade = makeMat('mat_easel_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72 });
  const matBulb = makeMat('mat_easel_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  const matPaintRed = makeMat('mat_paint_red', 'primary_surface', { color: '#C93B4B', roughness: 0.36, metalness: 0.04 });
  const matPaintBlue = makeMat('mat_paint_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.36, metalness: 0.04 });
  const matPaintYellow = makeMat('mat_paint_yellow', 'primary_surface', { color: '#F0B840', roughness: 0.36, metalness: 0.04 });
  const matPaintGreen = makeMat('mat_paint_green', 'primary_surface', { color: '#3B8C5A', roughness: 0.36, metalness: 0.04 });
  const matPaintCream = makeMat('mat_paint_cream', 'primary_surface', { color: '#FFF6E5', roughness: 0.38, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_beech;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_easel_wood) matByName.mat_easel_wood.color.set(p.wood);
    if (matByName.mat_easel_wood_dark) matByName.mat_easel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_easel_brass) matByName.mat_easel_brass.color.set(p.brass);
    if (matByName.mat_easel_iron) matByName.mat_easel_iron.color.set(p.iron);
    if (matByName.mat_easel_rubber) matByName.mat_easel_rubber.color.set(p.rubber);
    if (matByName.mat_easel_canvas) matByName.mat_easel_canvas.color.set(p.canvas);
    if (matByName.mat_easel_lamp_shade) matByName.mat_easel_lamp_shade.color.set(p.shade);
    if (matByName.mat_easel_bulb) {
      matByName.mat_easel_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_easel_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_easel_bulb, gHex, 1.60);
    }
  });

  // Helper geometry for rubber feet and brass ferrules (closed watertight lathes)
  const rFootTop = 0.023 * S;
  const rFootBot = 0.027 * S;
  const footPadGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, 0.010 * S], [rFootTop, L.footPadH], [0, L.footPadH]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);

  // Front inclined A-frame group (tilted -tiltRad around X so +Y runs up the easel plane, +Z faces forward)
  const frontPlaneGroup = makeGroup('easel_front_plane');
  frontPlaneGroup.position.set(0, L.footPadH, L.frontFootZ);
  frontPlaneGroup.rotation.set(-L.tiltRad, 0, 0);
  animGroup.add(frontPlaneGroup);

  // Left & right splayed front legs
  const frontLegGeo = makeRoundedBox(L.legW, L.legLen + 0.02 * S, L.legD, 0.008 * S, 2, L.smoothness);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const midX = sgn * (L.frontHalfW + L.topHalfW) * 0.5;
    const leg = markNamedPart(makeMesh(`easel_front_leg_${tag}`, frontLegGeo, matWood));
    leg.position.set(midX, L.frameLen * 0.5, 0);
    leg.rotation.z = sgn * L.splayRad;
    frontPlaneGroup.add(leg);

    // Floor rubber pad and brass ferrule at world ground y = 0
    const pad = makeMesh(`easel_foot_pad_${tag}`, footPadGeo, matRubber);
    pad.position.set(sgn * L.frontHalfW, 0, L.frontFootZ);
    animGroup.add(pad);

    const fer = makeMesh(`easel_ferrule_${tag}`, ferruleGeo, matBrass);
    fer.position.set(sgn * L.frontHalfW, L.footPadH - 0.004 * S, L.frontFootZ);
    fer.rotation.set(-L.tiltRad, 0, sgn * L.splayRad);
    animGroup.add(fer);
  }
  frontLegGeo.dispose();

  // Center vertical mast with slotted adjustment channel
  const mastStartY = L.frameLen * 0.22;
  const mastLen = L.frameLen - mastStartY + 0.015 * S;
  const mastGeo = makeRoundedBox(0.046 * S, mastLen, 0.026 * S, 0.007 * S, 2, L.smoothness);
  const mastMesh = markNamedPart(makeMesh('easel_center_mast', mastGeo, matWoodDark));
  mastMesh.position.set(0, mastStartY + mastLen * 0.5, -0.004 * S);
  frontPlaneGroup.add(mastMesh);
  mastGeo.dispose();

  // Brass peg holes / ratchet studs along the center mast
  const pegGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 8);
  for (let i = 0; i < 6; i++) {
    const py = L.frameLen * (0.32 + i * 0.065);
    const peg = makeMesh(`easel_mast_peg_${i + 1}`, pegGeo, matBrass);
    peg.rotation.x = Math.PI * 0.5;
    peg.position.set(0, py, 0.006 * S);
    frontPlaneGroup.add(peg);
  }
  pegGeo.dispose();

  // Lower & upper horizontal crossbars + brass corner gusset plates & rivets
  const lowerBarY = L.frameLen * 0.22;
  const lowerSpanW = 2 * (L.frontHalfW + (L.topHalfW - L.frontHalfW) * 0.22) + 0.012 * S;
  const lowerBarGeo = makeRoundedBox(lowerSpanW, 0.044 * S, 0.024 * S, 0.007 * S, 2, L.smoothness);
  const lowerBar = markNamedPart(makeMesh('easel_lower_crossbar', lowerBarGeo, matWood));
  lowerBar.position.set(0, lowerBarY, -0.010 * S);
  frontPlaneGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const upperBarY = L.frameLen * 0.78;
  const upperSpanW = 2 * (L.frontHalfW + (L.topHalfW - L.frontHalfW) * 0.78) + 0.014 * S;
  const upperBarGeo = makeRoundedBox(upperSpanW, 0.036 * S, 0.022 * S, 0.006 * S, 2, L.smoothness);
  const upperBar = markNamedPart(makeMesh('easel_upper_crossbar', upperBarGeo, matWood));
  upperBar.position.set(0, upperBarY, -0.010 * S);
  frontPlaneGroup.add(upperBar);
  upperBarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.052 * S, 0.008 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [rowIdx, by, bw] of [[1, lowerBarY, lowerSpanW], [2, upperBarY, upperSpanW]]) {
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const gx = sgn * (bw * 0.5 - 0.024 * S);
      const gusset = makeMesh(`easel_gusset_${rowIdx}_${tag}`, gussetGeo, matBrass);
      gusset.position.set(gx, by, -0.022 * S);
      frontPlaneGroup.add(gusset);

      const riv = makeMesh(`easel_rivet_${rowIdx}_${tag}`, rivetGeo, matIron);
      riv.position.set(gx, by, -0.027 * S);
      frontPlaneGroup.add(riv);
    }
  }
  gussetGeo.dispose();
  rivetGeo.dispose();

  // Crown timber headblock + brass hinge yoke + bolts
  const crownBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.088 * S, 0.056 * S, 0.012 * S, 2, L.smoothness));
  const crownBlock = markNamedPart(makeMesh('easel_crown_block', crownBlockGeo, matWoodDark));
  crownBlock.position.set(0, L.crownY, L.crownZ);
  animGroup.add(crownBlock);
  crownBlockGeo.dispose();

  const crownStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.166 * S, 0.036 * S, 0.064 * S, 0.006 * S, 2, 2.6));
  const crownStrap = makeMesh('easel_crown_brass_strap', crownStrapGeo, matBrass);
  crownStrap.position.set(0, L.crownY - 0.006 * S, L.crownZ);
  animGroup.add(crownStrap);
  crownStrapGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0, 0.016 * S]], 6);
  for (const sgn of [-1, 1]) {
    const bolt = makeMesh(`easel_crown_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron);
    bolt.rotation.z = -sgn * Math.PI * 0.5;
    bolt.position.set(sgn * 0.082 * S, L.crownY - 0.006 * S, L.crownZ);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Rear articulated tripod leg (Zeroed Rest Pose hinge at crown rear)
  const rearHingePos = [0, L.crownY - 0.012 * S, L.crownZ - 0.028 * S];
  const rearLegPivot = markNamedPart(mountPivotAtLocal('rear_leg_pivot', animGroup, rearHingePos, {
    role: 'tripod_leg_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 12] }
  }));

  const rearDropY = rearHingePos[1] - L.footPadH;
  const rearRunZ = L.rearFootZ - rearHingePos[2];
  const rearLen = Math.hypot(rearDropY, rearRunZ);
  const rearTiltRad = Math.atan2(-rearRunZ, rearDropY);

  const rearLegGeo = makeRoundedBox(L.legW * 1.05, rearLen + 0.018 * S, L.legD * 1.05, 0.008 * S, 2, L.smoothness);
  const rearLegMesh = markNamedPart(makeMesh('easel_rear_leg', rearLegGeo, matWood));
  rearLegMesh.position.set(0, -rearDropY * 0.5, rearRunZ * 0.5);
  rearLegMesh.rotation.x = rearTiltRad;
  rearLegPivot.add(rearLegMesh);
  rearLegGeo.dispose();

  const rearPad = makeMesh('easel_foot_pad_rear', footPadGeo, matRubber);
  rearPad.position.set(0, -rearHingePos[1], rearRunZ);
  rearLegPivot.add(rearPad);

  const rearFer = makeMesh('easel_ferrule_rear', ferruleGeo, matBrass);
  rearFer.position.set(0, -(rearDropY + 0.004 * S), rearRunZ);
  rearFer.rotation.x = rearTiltRad;
  rearLegPivot.add(rearFer);
  footPadGeo.dispose();
  ferruleGeo.dispose();

  // Rear folding brass stay brace connecting center mast to rear leg (back 3/4 mechanical detail)
  const braceFrontY = L.footPadH + lowerBarY * Math.cos(L.tiltRad);
  const braceFrontZ = L.frontFootZ - lowerBarY * Math.sin(L.tiltRad) - 0.018 * S;
  const braceRearT = 0.72;
  const braceRearY = rearHingePos[1] - rearDropY * braceRearT;
  const braceRearZ = rearHingePos[2] + rearRunZ * braceRearT;

  makeStrutBetween('easel_rear_stay_brace', [0, braceFrontY, braceFrontZ], [0, braceRearY, braceRearZ], 0.0085 * S, matBrass, {
    parent: animGroup, embed: 0.012 * S
  });
  const stayKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const stayKnuckle = makeMesh('easel_rear_stay_knuckle', stayKnuckleGeo, matIron);
  stayKnuckle.position.set(0, braceRearY, braceRearZ);
  animGroup.add(stayKnuckle);
  stayKnuckleGeo.dispose();

  // Sliding canvas & brush ledge (Zeroed Rest Pose prismatic_slide pivot)
  const ledgeBaseDist = L.frameLen * L.ledgeMinFrac;
  const ledgeBaseY = L.footPadH + ledgeBaseDist * Math.cos(L.tiltRad);
  const ledgeBaseZ = L.frontFootZ - ledgeBaseDist * Math.sin(L.tiltRad);

  const ledgePivot = markNamedPart(mountPivotAtLocal('ledge_slide_pivot', animGroup, [0, ledgeBaseY, ledgeBaseZ], {
    role: 'tray_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, Math.cos(L.tiltRad), -Math.sin(L.tiltRad)],
    limitsMeters: { y: [0, L.ledgeStroke] },
    defaultOpenRatio: ledgeSlide
  }));

  const slideDist = ledgeSlide * L.ledgeStroke;
  const ledgeOff = makeOffsetGroup(ledgePivot, 'ledge_slide_offset', {
    rot: [-L.tiltRad, 0, 0],
    pos: [0, slideDist * Math.cos(L.tiltRad), -slideDist * Math.sin(L.tiltRad)]
  });

  // Recessed hollow brush & paint channel ledge tray
  const ledgeTrayGeo = makeRecessedPanel(L.ledgeW, L.ledgeH, L.ledgeD, 0.013 * S, L.ledgeH * 0.62, 0.006 * S, { upAxis: '+y' });
  const ledgeTray = markNamedPart(makeMesh('easel_ledge_tray', ledgeTrayGeo, matWood));
  ledgeTray.position.set(0, 0, L.ledgeD * 0.5 + 0.006 * S);
  ledgeOff.add(ledgeTray);
  ledgeTrayGeo.dispose();

  // Rear mast clamping block & twin brass wing-nut thumbscrews
  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.044 * S, 0.008 * S, 2, L.smoothness));
  const clampBlock = markNamedPart(makeMesh('easel_ledge_clamp_block', clampBlockGeo, matWoodDark));
  clampBlock.position.set(0, -0.012 * S, -0.012 * S);
  ledgeOff.add(clampBlock);
  clampBlockGeo.dispose();

  const rKnob = 0.014 * S;
  const knobStemGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.024 * S], [rKnob, 0.028 * S], [rKnob, 0.036 * S], [0, 0.036 * S]], 10);
  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.009 * S, 0.003 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const kx = sgn * 0.036 * S;
    const knob = makeMesh(`easel_ledge_knob_${tag}`, knobStemGeo, matBrass);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(kx, -0.014 * S, -0.028 * S);
    ledgeOff.add(knob);

    const wing = makeMesh(`easel_ledge_wing_${tag}`, wingGeo, matBrass);
    wing.position.set(kx, -0.014 * S, -0.062 * S);
    ledgeOff.add(wing);
  }
  knobStemGeo.dispose();
  wingGeo.dispose();

  // Studio clip-on brass work lamp at top crown (provides localized nightMode glow)
  const lampClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.068 * S, 0.008 * S, 2, 2.6));
  const lampClip = markNamedPart(makeMesh('easel_lamp_clip', lampClipGeo, matIron));
  lampClip.position.set(0, L.crownY + 0.044 * S, L.crownZ + 0.004 * S);
  animGroup.add(lampClip);
  lampClipGeo.dispose();

  const armPts = [
    [0, L.crownY + 0.058 * S, L.crownZ + 0.006 * S],
    [0, L.crownY + 0.145 * S, L.crownZ + 0.045 * S],
    [0, L.crownY + 0.165 * S, L.crownZ + 0.145 * S],
    [0, L.crownY + 0.118 * S, L.crownZ + 0.215 * S]
  ];
  const lampArmGeo = makeTaperedTube(armPts, [0.0085 * S, 0.0075 * S, 0.007 * S, 0.007 * S], 14, 8, { capEnds: true });
  const lampArm = makeMesh('easel_lamp_gooseneck', lampArmGeo, matBrass);
  animGroup.add(lampArm);
  lampArmGeo.dispose();

  const shadeGeo = makeLatheProfile([
    [0, 0.088 * S], [0.024 * S, 0.088 * S], [0.036 * S, 0.052 * S],
    [0.072 * S, 0], [0.064 * S, 0], [0.030 * S, 0.048 * S], [0, 0.076 * S]
  ], 14);
  const lampShade = markNamedPart(makeMesh('easel_lamp_shade', shadeGeo, matShade));
  lampShade.position.set(0, L.crownY + 0.062 * S, L.crownZ + 0.218 * S);
  lampShade.rotation.x = 0.48;
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const rBulb = 0.025 * S;
  const lampBulb = markNamedPart(makeMesh('easel_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matBulb, false));
  lampBulb.position.set(0, L.crownY + 0.084 * S, L.crownZ + 0.205 * S);
  animGroup.add(lampBulb);

  // Optional stretched artist canvas, top clamp, wooden palette & paintbrushes
  if (hasCanvasAndPalette) {
    const canvasCenterY = L.ledgeH * 0.5 + L.canvasH * 0.5 - 0.006 * S;
    const canvasZ = L.canvasD * 0.5 + 0.018 * S;

    const canvasGeo = makeRoundedBox(L.canvasW, L.canvasH, L.canvasD, 0.006 * S, 2, 2.6);
    const canvasMesh = markNamedPart(makeMesh('easel_stretched_canvas', canvasGeo, matCanvas));
    canvasMesh.position.set(0, canvasCenterY, canvasZ);
    ledgeOff.add(canvasMesh);
    canvasGeo.dispose();

    // Rear wooden stretcher bars & cross-brace on back of canvas (back 3/4 authenticity)
    const stThick = 0.026 * S;
    const stHBarGeo = makeRoundedBox(L.canvasW - 0.036 * S, stThick, 0.014 * S, 0.003 * S, 1, 2.8);
    const stVBarGeo = makeRoundedBox(stThick, L.canvasH - 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.8);
    for (const sgn of [-1, 1]) {
      const hb = makeMesh(`easel_stretcher_h_${sgn > 0 ? 't' : 'b'}`, stHBarGeo, matWood);
      hb.position.set(0, canvasCenterY + sgn * (L.canvasH * 0.5 - 0.032 * S), canvasZ - L.canvasD * 0.5 - 0.003 * S);
      ledgeOff.add(hb);

      const vb = makeMesh(`easel_stretcher_v_${sgn > 0 ? 'l' : 'r'}`, stVBarGeo, matWood);
      vb.position.set(sgn * (L.canvasW * 0.5 - 0.032 * S), canvasCenterY, canvasZ - L.canvasD * 0.5 - 0.003 * S);
      ledgeOff.add(vb);
    }
    const crossBraceGeo = makeRoundedBox(L.canvasW - 0.08 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.8);
    const crossBrace = makeMesh('easel_stretcher_cross', crossBraceGeo, matWoodDark);
    crossBrace.position.set(0, canvasCenterY, canvasZ - L.canvasD * 0.5 - 0.003 * S);
    ledgeOff.add(crossBrace);
    stHBarGeo.dispose();
    stVBarGeo.dispose();
    crossBraceGeo.dispose();

    // 512px painterly stylized landscape artwork decal on front canvas face
    const matArtDecal = makeCanvasDecal('mat_easel_artwork_decal', (ctx2d, w, h) => {
      // Warm sunset sky gradient
      const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.62);
      sky.addColorStop(0, '#3C6E9C');
      sky.addColorStop(0.55, '#E39A5C');
      sky.addColorStop(1, '#F6D78F');
      ctx2d.fillStyle = sky;
      ctx2d.fillRect(0, 0, w, h);

      // Stylized sun disc
      ctx2d.fillStyle = '#FFF4C8';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.68, h * 0.28, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();

      // Distant mountain range
      ctx2d.fillStyle = '#53688A';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.58);
      ctx2d.lineTo(w * 0.28, h * 0.34);
      ctx2d.lineTo(w * 0.52, h * 0.50);
      ctx2d.lineTo(w * 0.78, h * 0.32);
      ctx2d.lineTo(w, h * 0.52);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      // Rolling sunlit hills
      ctx2d.fillStyle = '#4E8750';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.66);
      ctx2d.quadraticCurveTo(w * 0.35, h * 0.50, w * 0.70, h * 0.68);
      ctx2d.quadraticCurveTo(w * 0.88, h * 0.74, w, h * 0.64);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      // Foreground meadow & winding golden path
      ctx2d.fillStyle = '#2F643E';
      ctx2d.fillRect(0, h * 0.76, w, h * 0.24);
      ctx2d.fillStyle = '#D9B16C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.42, h);
      ctx2d.quadraticCurveTo(w * 0.55, h * 0.82, w * 0.46, h * 0.64);
      ctx2d.lineTo(w * 0.54, h * 0.64);
      ctx2d.quadraticCurveTo(w * 0.68, h * 0.84, w * 0.62, h);
      ctx2d.closePath();
      ctx2d.fill();

      // Stylized pine tree silhouettes
      ctx2d.fillStyle = '#1E4630';
      for (const [tx, ty, ts] of [[0.18, 0.74, 0.14], [0.27, 0.78, 0.11], [0.84, 0.76, 0.13]]) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * tx, h * (ty - ts * 1.4));
        ctx2d.lineTo(w * (tx - ts * 0.45), h * ty);
        ctx2d.lineTo(w * (tx + ts * 0.45), h * ty);
        ctx2d.closePath();
        ctx2d.fill();
      }

      // Subtle painted canvas border
      ctx2d.strokeStyle = 'rgba(247, 239, 225, 0.85)';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(7, 7, w - 14, h - 14);
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.02, transparent: false });

    mountSurfaceDecal('easel_canvas_artwork', canvasMesh, matArtDecal, [L.canvasW * 0.94, L.canvasH * 0.94], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: ledgeOff
    });

    // Top wooden & brass canvas retention clamp gripping upper canvas edge
    const topClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.054 * S, 0.007 * S, 2, L.smoothness));
    const topClamp = markNamedPart(makeMesh('easel_top_canvas_clamp', topClampGeo, matWoodDark));
    topClamp.position.set(0, canvasCenterY + L.canvasH * 0.5 + 0.012 * S, canvasZ - 0.008 * S);
    ledgeOff.add(topClamp);
    topClampGeo.dispose();

    const clampLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.8));
    const clampLip = makeMesh('easel_top_clamp_brass', clampLipGeo, matBrass);
    clampLip.position.set(0, canvasCenterY + L.canvasH * 0.5 - 0.004 * S, canvasZ + L.canvasD * 0.5 + 0.006 * S);
    ledgeOff.add(clampLip);
    clampLipGeo.dispose();

    // Wooden kidney-shaped paint palette resting on the right edge of the ledge
    const palPts = [
      [-0.085 * S, -0.025 * S], [-0.072 * S, 0.045 * S], [-0.015 * S, 0.068 * S],
      [0.055 * S, 0.062 * S], [0.095 * S, 0.022 * S], [0.088 * S, -0.042 * S],
      [0.035 * S, -0.068 * S], [-0.025 * S, -0.045 * S]
    ];
    const palGeo = makeBeveledExtrude(palPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 });
    const paletteMesh = markNamedPart(makeMesh('easel_paint_palette', palGeo, matWood));
    paletteMesh.position.set(L.ledgeW * 0.34, L.ledgeH * 0.5 + 0.056 * S, L.ledgeD * 0.72 + 0.012 * S);
    paletteMesh.rotation.set(-0.22, -0.18, 0.14);
    ledgeOff.add(paletteMesh);
    palGeo.dispose();

    const rDab = 0.013 * S;
    const dabGeo = new THREE.SphereGeometry(rDab, 8, 6);
    dabGeo.scale(1.15, 0.95, 0.42);
    const dabs = [
      ['red', matPaintRed, -0.045, 0.025],
      ['yellow', matPaintYellow, -0.008, 0.038],
      ['blue', matPaintBlue, 0.032, 0.032],
      ['green', matPaintGreen, 0.058, 0.002],
      ['cream', matPaintCream, 0.045, -0.034]
    ];
    for (const [dName, dMat, dx, dy] of dabs) {
      const dab = makeMesh(`easel_paint_dab_${dName}`, dabGeo, dMat);
      dab.position.set(dx * S, dy * S, 0.008 * S);
      paletteMesh.add(dab);
    }
    dabGeo.dispose();

    // 3 sculpted artist paintbrushes resting inside the recessed ledge channel
    const brushHandleGeo = makeLatheProfile([
      [0, 0], [0.003 * S, 0], [0.006 * S, 0.14 * S], [0.0055 * S, 0.18 * S], [0, 0.18 * S]
    ], 8);
    const brushFerGeo = makeLatheProfile([
      [0, 0], [0.0058 * S, 0], [0.0052 * S, 0.026 * S], [0, 0.026 * S]
    ], 8);
    const brushTipGeo = makeLatheProfile([
      [0, 0], [0.0052 * S, 0], [0.0065 * S, 0.010 * S], [0.001 * S, 0.028 * S], [0, 0.028 * S]
    ], 8);

    const brushSpecs = [
      { id: 1, x: -0.16 * S, z: L.ledgeD * 0.56, rz: -1.46, ry: 0.06, tipMat: matPaintBlue },
      { id: 2, x: -0.11 * S, z: L.ledgeD * 0.68, rz: -1.52, ry: -0.05, tipMat: matPaintRed },
      { id: 3, x: -0.04 * S, z: L.ledgeD * 0.62, rz: -1.42, ry: 0.03, tipMat: matPaintYellow }
    ];
    for (const b of brushSpecs) {
      const bGroup = makeGroup(`easel_brush_${b.id}`);
      bGroup.position.set(b.x, L.ledgeH * 0.12, b.z);
      bGroup.rotation.set(0, b.ry, b.rz);
      const hMesh = makeMesh(`easel_brush_handle_${b.id}`, brushHandleGeo, matWoodDark);
      const fMesh = makeMesh(`easel_brush_ferrule_${b.id}`, brushFerGeo, matBrass);
      fMesh.position.y = 0.178 * S;
      const tMesh = makeMesh(`easel_brush_tip_${b.id}`, brushTipGeo, b.tipMat);
      tMesh.position.y = 0.202 * S;
      bGroup.add(hMesh, fMesh, tMesh);
      ledgeOff.add(bGroup);
    }
    brushHandleGeo.dispose();
    brushFerGeo.dispose();
    brushTipGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('tabletop_center', ledgeOff, [0, L.ledgeH * 0.5, L.ledgeD * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('canvas_mount', ledgeOff, [0, L.ledgeH * 0.5 + L.canvasH * 0.5, L.canvasD + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('lamp_mount', animGroup, [0, L.crownY + 0.048 * S, L.crownZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_easel_frame',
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