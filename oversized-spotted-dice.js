// Asset: oversized_spotted_dice | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized vinyl-chibi spotted die with recessed 6-face frames, 3D bezel pips, optional corner bumpers & felt display plinth.

export const meta = {
  id: 'oversized_spotted_dice',
  name: 'Oversized Spotted Dice',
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
  affordances: ['placeable_floor', 'stackable_prop', 'interactive_obstacle', 'customizable_colorway'],
  sceneTags: ['dice', 'minigame', 'boardgame', 'party', 'arcade', 'toy', 'prop', 'spotted'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center face of the oversized die for stacking props, crowns, or characters',
    front_entry: 'Front face center anchor for attaching badges, effects, or minigame signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'crimson_casino', 'mint_arcade', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cornerRoundness: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.08,
      max: 0.24,
      step: 0.02
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayPlinth: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Hero Die',
      values: { colorway: 'classic_ivory', accentColor: '', cornerRoundness: 0.16, hasCornerBumpers: true, hasDisplayPlinth: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Arcade Die',
      values: { colorway: 'mint_arcade', accentColor: '', cornerRoundness: 0.10, hasCornerBumpers: false, hasDisplayPlinth: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Showcase Die',
      values: { colorway: 'obsidian_gold', accentColor: '', cornerRoundness: 0.22, hasCornerBumpers: true, hasDisplayPlinth: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Die',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', cornerRoundness: 0.18, hasCornerBumpers: true, hasDisplayPlinth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Rounded Casino Plinth Die',
      values: { colorway: 'crimson_casino', accentColor: '#FF9E2C', cornerRoundness: 0.24, hasCornerBumpers: false, hasDisplayPlinth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_prize_pedestal',
    'giant_playing_card_stand',
    'bumper_bounce_pad',
    'minigame_trophy_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'crimson_casino', 'mint_arcade', 'obsidian_gold'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cornerRoundness = clamp(options.cornerRoundness, 0.08, 0.24, 0.16);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cornerRoundness, hasCornerBumpers, hasDisplayPlinth, nightMode, scale: scaleVal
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
    classic_ivory: {
      body: '#FFF6E5', frame: '#E8D9BE', pip: '#2E333B', pipHero: '#C93B4B',
      trim: '#D4A24C', bumper: '#3A414A', wood: '#8B5A32', felt: '#2E6F40', glow: '#FF9E2C'
    },
    crimson_casino: {
      body: '#C93B4B', frame: '#9E2A38', pip: '#FFF6E5', pipHero: '#F2B83B',
      trim: '#E6B84C', bumper: '#2E2528', wood: '#5A3A22', felt: '#1E5A38', glow: '#FF9E2C'
    },
    mint_arcade: {
      body: '#5FD1B4', frame: '#3FA890', pip: '#263845', pipHero: '#FF3B6B',
      trim: '#B8C4D0', bumper: '#2F6FD6', wood: '#7A5438', felt: '#2E436E', glow: '#00E5FF'
    },
    obsidian_gold: {
      body: '#2E333B', frame: '#3E4552', pip: '#E6B84C', pipHero: '#FF3B6B',
      trim: '#D4A24C', bumper: '#1F2329', wood: '#4A3628', felt: '#6E2638', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);
  const heroPipHex = resolveHex(accentColor, pal.pipHero);

  const S = scaleVal;
  const dieSize = 0.88 * S;
  const halfDie = dieSize * 0.5;
  const rCorner = dieSize * cornerRoundness;
  const faceW = Math.min(dieSize * 0.72, dieSize - 2 * rCorner * 0.90);
  const faceFrameD = 0.028 * S;
  const faceRecess = 0.010 * S;
  const faceBorder = Math.max(0.030 * S, faceW * 0.075);
  const faceCenterOffset = halfDie + 0.004 * S;
  const faceRecessFloor = halfDie + 0.008 * S;
  const faceFrameProtrude = 0.018 * S;
  const pipSpan = (faceW - faceBorder * 2) * 0.30;
  const rPip = Math.min(0.068 * S, (faceW - faceBorder * 2) * 0.125);
  const rPipRing = rPip * 1.24;
  const rPipHero = rPip * 1.18;
  const rBumper = Math.max(0.065 * S, rCorner * 0.62);
  const rRivet = 0.016 * S;
  const plinthFootH = 0.032 * S;
  const plinthH = 0.12 * S;
  const plinthW = dieSize * 1.24;
  const feltH = 0.024 * S;
  const feltW = plinthW - 0.12 * S;
  const plinthTopY = hasDisplayPlinth ? (plinthFootH + plinthH + feltH) : 0;
  const dieCenterY = hasDisplayPlinth ? (plinthTopY + halfDie - 0.008 * S) : (halfDie + faceFrameProtrude);
  const topSurfaceY = dieCenterY + halfDie + faceFrameProtrude;

  const L = strictLayout({
    S, dieSize, halfDie, rCorner, faceW, faceFrameD, faceRecess, faceBorder,
    faceCenterOffset, faceRecessFloor, faceFrameProtrude,
    pipSpan, rPip, rPipRing, rPipHero, rBumper, rRivet,
    plinthFootH, plinthH, plinthW, feltH, feltW, plinthTopY, dieCenterY, topSurfaceY
  });

  const matBody = makeMat('mat_dice_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.18,
    hdrClearcoat: 0.55,
    aoMode: 'warm'
  });
  const matFrame = makeMat('mat_dice_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.56,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matPip = makeMat('mat_dice_pip', 'primary_surface', {
    color: pal.pip,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.45,
    clearcoatRoughness: 0.10
  });
  const matPipHero = makeMat('mat_dice_pip_hero', 'primary_surface', {
    color: heroPipHex,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.45,
    clearcoatRoughness: 0.10
  });
  const matTrim = makeMat('mat_dice_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBumper = makeMat('mat_dice_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matFelt = makeMat('mat_plinth_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_dice_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    const hHex = rHex(applied.accentColor, p.pipHero);
    if (matByName.mat_dice_body) matByName.mat_dice_body.color.set(p.body);
    if (matByName.mat_dice_frame) matByName.mat_dice_frame.color.set(p.frame);
    if (matByName.mat_dice_pip) matByName.mat_dice_pip.color.set(p.pip);
    if (matByName.mat_dice_pip_hero) matByName.mat_dice_pip_hero.color.set(hHex);
    if (matByName.mat_dice_trim) matByName.mat_dice_trim.color.set(p.trim);
    if (matByName.mat_dice_bumper) matByName.mat_dice_bumper.color.set(p.bumper);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_felt) matByName.mat_plinth_felt.color.set(p.felt);
    if (matByName.mat_dice_glow) {
      matByName.mat_dice_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dice_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_dice_glow, gHex, 1.35);
    }
  });

  const dieGroup = makeGroup('dice_assembly');
  dieGroup.position.set(0, L.dieCenterY, 0);
  animGroup.add(dieGroup);

  const bodySmoothness = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);
  const bodyGeo = makeRoundedBox(L.dieSize, L.dieSize, L.dieSize, L.rCorner, {
    segments: lodSeg(4, 2),
    smoothness: bodySmoothness,
    seamlessUV: true
  });
  const bodyMesh = markNamedPart(makeMesh('dice_core_body', bodyGeo, matBody));
  dieGroup.add(bodyMesh);
  bodyGeo.dispose();

  const pipSegs = lodSeg(14, 10);
  const pipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rPipRing, -0.008 * S],
    [L.rPipRing, 0.006 * S],
    [L.rPip * 0.94, 0.011 * S],
    [L.rPip * 0.78, 0.005 * S],
    [0, 0.005 * S]
  ], pipSegs));
  const pipDomeGeo = makeLatheProfile([
    [0, 0.0],
    [L.rPip * 0.92, 0.0],
    [L.rPip * 0.90, 0.010 * S],
    [L.rPip * 0.72, 0.020 * S],
    [L.rPip * 0.38, 0.025 * S],
    [0, 0.026 * S]
  ], pipSegs);
  const pipHeroRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rPipHero * 1.24, -0.008 * S],
    [L.rPipHero * 1.24, 0.008 * S],
    [L.rPipHero * 0.96, 0.014 * S],
    [L.rPipHero * 0.80, 0.006 * S],
    [0, 0.006 * S]
  ], pipSegs));
  const pipHeroDomeGeo = makeLatheProfile([
    [0, 0.0],
    [L.rPipHero * 0.92, 0.0],
    [L.rPipHero * 0.90, 0.012 * S],
    [L.rPipHero * 0.72, 0.022 * S],
    [L.rPipHero * 0.36, 0.028 * S],
    [0, 0.029 * S]
  ], pipSegs);
  const pipGlowRingGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rPipHero * 1.06, 0.002 * S],
    [L.rPipHero * 1.06, 0.015 * S],
    [L.rPipHero * 0.91, 0.015 * S],
    [L.rPipHero * 0.91, 0.004 * S],
    [0, 0.004 * S]
  ], pipSegs);

  const FACES = [
    {
      tag: 'front_5', face: '+z',
      size: [L.faceW, L.faceW, L.faceFrameD],
      pos: [0, 0, L.faceCenterOffset],
      rot: [Math.PI * 0.5, 0, 0],
      toLocal: (u, v, h) => [u, v, h],
      pips: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]],
      heroCenter: true
    },
    {
      tag: 'back_2', face: '-z',
      size: [L.faceW, L.faceW, L.faceFrameD],
      pos: [0, 0, -L.faceCenterOffset],
      rot: [-Math.PI * 0.5, 0, 0],
      toLocal: (u, v, h) => [-u, v, -h],
      pips: [[-1, 1], [1, -1]],
      heroCenter: false
    },
    {
      tag: 'top_6', face: '+y',
      size: [L.faceW, L.faceFrameD, L.faceW],
      pos: [0, L.faceCenterOffset, 0],
      rot: [0, 0, 0],
      toLocal: (u, v, h) => [u, h, v],
      pips: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
      heroCenter: false
    },
    {
      tag: 'bottom_1', face: '-y',
      size: [L.faceW, L.faceFrameD, L.faceW],
      pos: [0, -L.faceCenterOffset, 0],
      rot: [Math.PI, 0, 0],
      toLocal: (u, v, h) => [u, -h, -v],
      pips: [[0, 0]],
      heroCenter: true
    },
    {
      tag: 'left_3', face: '+x',
      size: [L.faceFrameD, L.faceW, L.faceW],
      pos: [L.faceCenterOffset, 0, 0],
      rot: [0, 0, -Math.PI * 0.5],
      toLocal: (u, v, h) => [h, v, -u],
      pips: [[-1, 1], [0, 0], [1, -1]],
      heroCenter: true
    },
    {
      tag: 'right_4', face: '-x',
      size: [L.faceFrameD, L.faceW, L.faceW],
      pos: [-L.faceCenterOffset, 0, 0],
      rot: [0, 0, Math.PI * 0.5],
      toLocal: (u, v, h) => [-h, v, u],
      pips: [[-1, 1], [1, 1], [-1, -1], [1, -1]],
      heroCenter: false
    }
  ];

  let frontCenterPipMesh = null;
  for (const f of FACES) {
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      f.size[0], f.size[1], f.size[2], L.faceBorder, L.faceRecess, 0.007 * S, { upAxis: f.face }
    ));
    const frameMesh = markNamedPart(makeMesh(`dice_face_frame_${f.tag}`, frameGeo, matFrame));
    frameMesh.position.set(f.pos[0], f.pos[1], f.pos[2]);
    dieGroup.add(frameMesh);
    frameGeo.dispose();

    for (let pi = 0; pi < f.pips.length; pi++) {
      const [pu, pv] = f.pips[pi];
      const isHero = f.heroCenter && pu === 0 && pv === 0;
      const pPos = f.toLocal(pu * L.pipSpan, pv * L.pipSpan, L.faceRecessFloor);

      const ringMesh = makeMesh(`dice_pip_ring_${f.tag}_${pi + 1}`, isHero ? pipHeroRingGeo : pipRingGeo, matTrim);
      ringMesh.position.set(pPos[0], pPos[1], pPos[2]);
      ringMesh.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
      dieGroup.add(ringMesh);

      const domeMesh = makeMesh(
        `dice_pip_dome_${f.tag}_${pi + 1}`,
        isHero ? pipHeroDomeGeo : pipDomeGeo,
        isHero ? matPipHero : matPip
      );
      domeMesh.position.set(pPos[0], pPos[1], pPos[2]);
      domeMesh.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
      dieGroup.add(domeMesh);

      if (isHero) {
        const glowMesh = makeMesh(`dice_pip_glow_${f.tag}_${pi + 1}`, pipGlowRingGeo, matGlow, false);
        glowMesh.position.set(pPos[0], pPos[1], pPos[2]);
        glowMesh.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
        dieGroup.add(glowMesh);
        if (f.tag === 'front_5') frontCenterPipMesh = domeMesh;
      }
    }
  }
  pipRingGeo.dispose();
  pipDomeGeo.dispose();
  pipHeroRingGeo.dispose();
  pipHeroDomeGeo.dispose();
  pipGlowRingGeo.dispose();

  if (frontCenterPipMesh) {
    const matStarMedallion = makeCanvasDecal('mat_dice_star_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2E2218';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2B83B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? w * 0.27 : w * 0.12;
        const sx = cx + Math.cos(ang) * rad;
        const sy = cy + Math.sin(ang) * rad;
        if (i === 0) ctx2d.moveTo(sx, sy);
        else ctx2d.lineTo(sx, sy);
      }
      ctx2d.closePath();
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.24 });

    mountSurfaceDecal('dice_front_medallion', frontCenterPipMesh, matStarMedallion, [L.rPipHero * 1.42, L.rPipHero * 1.42], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: dieGroup
    });
  }

  if (hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rBumper * 1.55, L.rBumper * 1.55, L.rBumper * 1.55, L.rBumper * 0.48, 2, 2.4
    ));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const cornerDist = L.halfDie - L.rCorner * 0.52;
    const rivetDist = cornerDist + L.rBumper * 0.72;

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
          const bumper = makeMesh(`dice_corner_bumper_${cTag}`, bumperGeo, matBumper);
          bumper.position.set(sx * cornerDist, sy * cornerDist, sz * cornerDist);
          dieGroup.add(bumper);

          const rivet = makeMesh(`dice_corner_rivet_${cTag}`, rivetGeo, matTrim);
          rivet.position.set(sx * rivetDist, sy * rivetDist, sz * rivetDist);
          dieGroup.add(rivet);
        }
      }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();

    const ribLen = Math.max(0.18 * S, L.dieSize - 2 * L.rCorner * 1.65);
    const ribThick = 0.036 * S;
    const edgeOffset = L.halfDie - L.rCorner * 0.28;
    const ribGeoX = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, ribThick, ribThick, 0.008 * S, 1, 2.8));
    const ribGeoY = bakeConvexEdgeHighlight(makeRoundedBox(ribThick, ribLen, ribThick, 0.008 * S, 1, 2.8));
    const ribGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(ribThick, ribThick, ribLen, 0.008 * S, 1, 2.8));

    for (const sa of [-1, 1]) {
      for (const sb of [-1, 1]) {
        const rx = makeMesh(`dice_edge_rib_x_${sa > 0 ? 'p' : 'n'}_${sb > 0 ? 'p' : 'n'}`, ribGeoX, matTrim);
        rx.position.set(0, sa * edgeOffset, sb * edgeOffset);
        dieGroup.add(rx);

        const ry = makeMesh(`dice_edge_rib_y_${sa > 0 ? 'p' : 'n'}_${sb > 0 ? 'p' : 'n'}`, ribGeoY, matTrim);
        ry.position.set(sa * edgeOffset, 0, sb * edgeOffset);
        dieGroup.add(ry);

        const rz = makeMesh(`dice_edge_rib_z_${sa > 0 ? 'p' : 'n'}_${sb > 0 ? 'p' : 'n'}`, ribGeoZ, matTrim);
        rz.position.set(sa * edgeOffset, sb * edgeOffset, 0);
        dieGroup.add(rz);
      }
    }
    ribGeoX.dispose();
    ribGeoY.dispose();
    ribGeoZ.dispose();
  }

  let plinthGroup = null;
  if (hasDisplayPlinth) {
    plinthGroup = makeGroup('dice_display_plinth');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, L.plinthH, L.plinthW, 0.026 * S, { segments: 2, smoothness: 2.4, taper: 0.94 }
    ));
    const plinthMesh = markNamedPart(makeMesh('plinth_base_body', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const feltGeo = makeRoundedBox(L.feltW, L.feltH, L.feltW, 0.010 * S, 2, 2.6);
    const feltMesh = markNamedPart(makeMesh('plinth_felt_pad', feltGeo, matFelt));
    feltMesh.position.set(0, L.plinthFootH + L.plinthH + L.feltH * 0.5 - 0.004 * S, 0);
    plinthGroup.add(feltMesh);
    feltGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthFootH + 0.008 * S, 0.11 * S, 0.014 * S, 1, 2.8));
    const footOff = L.plinthW * 0.5 - 0.08 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * footOff, L.plinthFootH * 0.5, sz * footOff);
        plinthGroup.add(foot);
      }
    }
    footGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_plinth_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LUCKY ROLL', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 80, roughness: 0.30, metalness: 0.25 });

    mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaque, [0.34 * S, 0.072 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: plinthGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.dieCenterY, L.halfDie + L.faceFrameProtrude], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(dieGroup, {
    name: 'col_dice_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (plinthGroup) {
    addAutoCollider(plinthGroup, {
      name: 'col_dice_plinth',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}