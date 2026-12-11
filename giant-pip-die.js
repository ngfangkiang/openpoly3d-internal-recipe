// Asset: giant_pip_die | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi giant six-sided pip die with recessed face dishes, 21 sculpted pips, optional brass corner bumpers, and arcade display plinth.
export const meta = {
  id: 'giant_pip_die',
  name: 'Giant Pip Die',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'party_obstacle', 'customizable_colorway'],
  sceneTags: ['minigame', 'dice', 'die', 'boardgame', 'party', 'arcade', 'prop', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the giant die (6-pip face) for stacking trophies, characters, or small props',
    slot_1: 'Front face center mount (+Z) for attaching badges, stickers, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'arcade_ruby', 'casino_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dieSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Giant Die',
      values: { colorway: 'classic_ivory', accentColor: '', dieSize: 1.0, hasCornerBumpers: true, hasDisplayPlinth: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Emerald Die',
      values: { colorway: 'casino_emerald', accentColor: '', dieSize: 0.75, hasCornerBumpers: false, hasDisplayPlinth: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arcade Ruby Monument',
      values: { colorway: 'arcade_ruby', accentColor: '', dieSize: 1.30, hasCornerBumpers: true, hasDisplayPlinth: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Arcade Glow Die',
      values: { colorway: 'arcade_ruby', accentColor: '#00E5FF', dieSize: 1.05, hasCornerBumpers: true, hasDisplayPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plinth Showcase Emerald Die',
      values: { colorway: 'casino_emerald', accentColor: '#FF9E2C', dieSize: 1.15, hasCornerBumpers: false, hasDisplayPlinth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_domino_tile',
    'arcade_prize_wheel',
    'oversized_chess_pawn',
    'party_bumper_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'arcade_ruby', 'casino_emerald'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dieSize = clamp(options.dieSize, 0.75, 1.35, 1.0);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dieSize, hasCornerBumpers, hasDisplayPlinth, nightMode, scale: scaleVal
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
    classic_ivory:  { body: '#FFF4DE', recess: '#DECDB0', hardware: '#D4A24C', plinth: '#3B424E', pip: '#C93B4B' },
    arcade_ruby:    { body: '#C93B4B', recess: '#8F2433', hardware: '#E2B45A', plinth: '#2F3542', pip: '#FFF6E5' },
    casino_emerald: { body: '#2F7D57', recess: '#1E573B', hardware: '#D9A74A', plinth: '#2C333B', pip: '#FFCE45' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const pipHex = resolveHex(accentColor, pal.pip);

  const S = scaleVal;
  const D = dieSize * S;
  const halfD = D * 0.5;
  const rCorner = D * 0.115;
  const faceW = D * 0.72;
  const frameD = 0.026 * S;
  const frameBorder = D * 0.042;
  const frameRecessD = 0.012 * S;
  const frameBevel = 0.008 * S;
  const frameCenterDist = halfD + 0.005 * S;
  const frameOuterProtrusion = 0.018 * S;
  const pipMountDist = halfD + 0.002 * S;
  const pipSpan = D * 0.195;
  const rCollar = D * 0.082;
  const rPip = D * 0.062;
  const bumperS = D * 0.14;
  const bumperCenterOffset = halfD - bumperS * 0.38;
  const bumperOuterHalf = bumperCenterOffset + bumperS * 0.5;
  const rRivet = 0.012 * S;
  const plinthH = 0.14 * S;
  const plinthOuterR = D * 0.74;
  const dieBottomHalf = hasCornerBumpers ? Math.max(halfD + frameOuterProtrusion, bumperOuterHalf) : (halfD + frameOuterProtrusion);
  const dieCenterY = hasDisplayPlinth ? (plinthH + 0.008 * S + dieBottomHalf) : dieBottomHalf;

  const L = strictLayout({
    S, D, halfD, rCorner, faceW, frameD, frameBorder, frameRecessD, frameBevel,
    frameCenterDist, frameOuterProtrusion, pipMountDist, pipSpan, rCollar, rPip,
    bumperS, bumperCenterOffset, bumperOuterHalf, rRivet, plinthH, plinthOuterR,
    dieBottomHalf, dieCenterY,
    hasCornerBumpers, hasDisplayPlinth
  });

  const matBody = makeMat('mat_die_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.24,
    clearcoatRoughness: 0.28,
    aoMode: 'warm'
  });
  const matRecess = makeMat('mat_die_recess', 'secondary_trim', {
    color: pal.recess,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_die_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_die_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matPip = makeMat('mat_pip_core', 'emissive_core', {
    color: pipHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pipHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: pipHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pipHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const pHex = rHex(applied.accentColor, p.pip);
    if (matByName.mat_die_body) matByName.mat_die_body.color.set(p.body);
    if (matByName.mat_die_recess) matByName.mat_die_recess.color.set(p.recess);
    if (matByName.mat_die_hardware) matByName.mat_die_hardware.color.set(p.hardware);
    if (matByName.mat_die_plinth) matByName.mat_die_plinth.color.set(p.plinth);
    if (matByName.mat_pip_core) {
      matByName.mat_pip_core.color.set(pHex);
      setDayEmissive(matByName.mat_pip_core, pHex, 0.14);
      setNightEmissive(matByName.mat_pip_core, pHex, 1.35);
    }
  });

  const dieCoreGeo = makeRoundedBox(L.D, L.D, L.D, L.rCorner, 3, Math.min(2.55, Math.max(2.15, roleProfile.smoothness || 2.32)));
  const dieCore = markNamedPart(makeMesh('die_core', dieCoreGeo, matBody));
  dieCore.position.set(0, L.dieCenterY, 0);
  animGroup.add(dieCore);
  dieCoreGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar, 0],
    [L.rCollar, 0.008 * L.S],
    [L.rCollar * 0.86, 0.014 * L.S],
    [L.rPip * 0.94, 0.006 * L.S],
    [0, 0.006 * L.S]
  ], 12);
  const pipDomeGeo = makeLatheProfile([
    [0, 0.004 * L.S],
    [L.rPip, 0.004 * L.S],
    [L.rPip * 0.98, 0.014 * L.S],
    [L.rPip * 0.72, 0.025 * L.S],
    [L.rPip * 0.34, 0.031 * L.S],
    [0, 0.033 * L.S]
  ], 12);

  const P = L.pipSpan;
  const PIP_LAYOUTS = {
    1: [[0, 0]],
    2: [[-P, -P], [P, P]],
    3: [[-P, -P], [0, 0], [P, P]],
    4: [[-P, -P], [P, -P], [-P, P], [P, P]],
    5: [[-P, -P], [P, -P], [0, 0], [-P, P], [P, P]],
    6: [[-P, -P], [-P, 0], [-P, P], [P, -P], [P, 0], [P, P]]
  };

  const FACES = [
    { key: 'py', axis: '+y', count: 6, panelArgs: [L.faceW, L.frameD, L.faceW], pos: [0, L.dieCenterY + L.frameCenterDist, 0], pipRot: [0, 0, 0], mapPip: (u, v) => [u, L.dieCenterY + L.pipMountDist, v] },
    { key: 'ny', axis: '-y', count: 1, panelArgs: [L.faceW, L.frameD, L.faceW], pos: [0, L.dieCenterY - L.frameCenterDist, 0], pipRot: [Math.PI, 0, 0], mapPip: (u, v) => [u, L.dieCenterY - L.pipMountDist, v] },
    { key: 'pz', axis: '+z', count: 5, panelArgs: [L.faceW, L.faceW, L.frameD], pos: [0, L.dieCenterY, L.frameCenterDist], pipRot: [Math.PI * 0.5, 0, 0], mapPip: (u, v) => [u, L.dieCenterY + v, L.pipMountDist] },
    { key: 'nz', axis: '-z', count: 2, panelArgs: [L.faceW, L.faceW, L.frameD], pos: [0, L.dieCenterY, -L.frameCenterDist], pipRot: [-Math.PI * 0.5, 0, 0], mapPip: (u, v) => [u, L.dieCenterY + v, -L.pipMountDist] },
    { key: 'px', axis: '+x', count: 3, panelArgs: [L.frameD, L.faceW, L.faceW], pos: [L.frameCenterDist, L.dieCenterY, 0], pipRot: [0, 0, -Math.PI * 0.5], mapPip: (u, v) => [L.pipMountDist, L.dieCenterY + v, u] },
    { key: 'nx', axis: '-x', count: 4, panelArgs: [L.frameD, L.faceW, L.faceW], pos: [-L.frameCenterDist, L.dieCenterY, 0], pipRot: [0, 0, Math.PI * 0.5], mapPip: (u, v) => [-L.pipMountDist, L.dieCenterY + v, u] }
  ];

  let topFaceMesh = null;
  for (const f of FACES) {
    const frameGeo = makeRecessedPanel(
      f.panelArgs[0], f.panelArgs[1], f.panelArgs[2],
      L.frameBorder, L.frameRecessD, L.frameBevel,
      { upAxis: f.axis }
    );
    const frameMesh = markNamedPart(makeMesh(`die_face_plate_${f.key}`, frameGeo, matRecess));
    frameMesh.position.set(f.pos[0], f.pos[1], f.pos[2]);
    animGroup.add(frameMesh);
    frameGeo.dispose();
    if (f.key === 'py') topFaceMesh = frameMesh;

    const coords = PIP_LAYOUTS[f.count];
    for (let i = 0; i < coords.length; i++) {
      const [u, v] = coords[i];
      const pPos = f.mapPip(u, v);

      const collar = makeMesh(`die_pip_collar_${f.key}_${i + 1}`, collarGeo, matRecess);
      collar.position.set(pPos[0], pPos[1], pPos[2]);
      collar.rotation.set(f.pipRot[0], f.pipRot[1], f.pipRot[2]);
      animGroup.add(collar);

      const dome = makeMesh(`die_pip_dome_${f.key}_${i + 1}`, pipDomeGeo, matPip, false);
      dome.position.set(pPos[0], pPos[1], pPos[2]);
      dome.rotation.set(f.pipRot[0], f.pipRot[1], f.pipRot[2]);
      animGroup.add(dome);
    }
  }
  collarGeo.dispose();
  pipDomeGeo.dispose();

  if (topFaceMesh) {
    const matSealDecal = makeCanvasDecal('mat_die_seal_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2E3440';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 74px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('D6', cx, cy + 4, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('die_top_maker_seal', topFaceMesh, matSealDecal, [L.D * 0.135, L.D * 0.135], {
      face: '+y',
      shape: 'circle',
      insideRecess: true,
      recessDepth: L.frameRecessD,
      surfaceOffset: 0.0045 * L.S,
      parent: animGroup
    });
  }

  if (L.hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperS, L.bumperS, L.bumperS, L.bumperS * 0.28, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const edgeStripLen = L.D * 0.46;
    const edgeStripThick = 0.022 * L.S;
    const edgeStripXGeo = bakeConvexEdgeHighlight(makeRoundedBox(edgeStripLen, edgeStripThick, edgeStripThick, 0.006 * L.S, 1, 2.8));
    const edgeStripYGeo = bakeConvexEdgeHighlight(makeRoundedBox(edgeStripThick, edgeStripLen, edgeStripThick, 0.006 * L.S, 1, 2.8));
    const edgeStripZGeo = bakeConvexEdgeHighlight(makeRoundedBox(edgeStripThick, edgeStripThick, edgeStripLen, 0.006 * L.S, 1, 2.8));

    let cornerIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          cornerIdx++;
          const cx = sx * L.bumperCenterOffset;
          const cy = L.dieCenterY + sy * L.bumperCenterOffset;
          const cz = sz * L.bumperCenterOffset;

          const bumper = markNamedPart(makeMesh(`die_corner_bumper_${cornerIdx}`, bumperGeo, matHardware));
          bumper.position.set(cx, cy, cz);
          animGroup.add(bumper);

          const rOut = L.bumperS * 0.48;
          const rivetZ = makeMesh(`die_bumper_rivet_z_${cornerIdx}`, rivetGeo, matHardware);
          rivetZ.position.set(cx, cy, cz + sz * rOut);
          animGroup.add(rivetZ);

          const rivetX = makeMesh(`die_bumper_rivet_x_${cornerIdx}`, rivetGeo, matHardware);
          rivetX.position.set(cx + sx * rOut, cy, cz);
          animGroup.add(rivetX);
        }
      }
    }

    const edgeOff = L.halfD - 0.012 * L.S;
    let stripIdx = 0;
    for (const sa of [-1, 1]) {
      for (const sb of [-1, 1]) {
        stripIdx++;
        const sxMesh = makeMesh(`die_edge_strip_x_${stripIdx}`, edgeStripXGeo, matHardware);
        sxMesh.position.set(0, L.dieCenterY + sa * edgeOff, sb * edgeOff);
        animGroup.add(sxMesh);

        const syMesh = makeMesh(`die_edge_strip_y_${stripIdx}`, edgeStripYGeo, matHardware);
        syMesh.position.set(sa * edgeOff, L.dieCenterY, sb * edgeOff);
        animGroup.add(syMesh);

        const szMesh = makeMesh(`die_edge_strip_z_${stripIdx}`, edgeStripZGeo, matHardware);
        szMesh.position.set(sa * edgeOff, L.dieCenterY + sb * edgeOff, 0);
        animGroup.add(szMesh);
      }
    }

    bumperGeo.dispose();
    rivetGeo.dispose();
    edgeStripXGeo.dispose();
    edgeStripYGeo.dispose();
    edgeStripZGeo.dispose();
  }

  if (L.hasDisplayPlinth) {
    const octPts = [];
    const octTrimPts = [];
    for (let i = 0; i < 8; i++) {
      const ang = (i + 0.5) * (Math.PI / 4);
      octPts.push([Math.cos(ang) * L.plinthOuterR, Math.sin(ang) * L.plinthOuterR]);
      octTrimPts.push([Math.cos(ang) * (L.plinthOuterR * 0.90), Math.sin(ang) * (L.plinthOuterR * 0.90)]);
    }

    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.016 * L.S, {
      axis: 'y',
      cornerRadius: 0.03 * L.S,
      bevelSegments: 2
    });
    const plinthMesh = markNamedPart(makeMesh('die_display_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimH = 0.028 * L.S;
    const trimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octTrimPts, trimH, 0.008 * L.S, {
      axis: 'y',
      cornerRadius: 0.022 * L.S,
      bevelSegments: 1
    }));
    const trimMesh = markNamedPart(makeMesh('die_plinth_trim', trimGeo, matHardware));
    trimMesh.position.set(0, L.plinthH + trimH * 0.35, 0);
    animGroup.add(trimMesh);
    trimGeo.dispose();

    const boltGeo = makeLatheProfile([
      [0, 0],
      [0.026 * L.S, 0],
      [0.026 * L.S, 0.016 * L.S],
      [0.018 * L.S, 0.024 * L.S],
      [0, 0.024 * L.S]
    ], 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * (Math.PI * 0.5);
      const boltR = L.plinthOuterR * 0.80;
      const bolt = makeMesh(`die_plinth_bolt_${i + 1}`, boltGeo, matHardware);
      bolt.position.set(Math.cos(ang) * boltR, L.plinthH + 0.010 * L.S, Math.sin(ang) * boltR);
      animGroup.add(bolt);
    }
    boltGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.dieCenterY + L.halfD + L.frameOuterProtrusion, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.dieCenterY, L.halfD + L.frameOuterProtrusion], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_die_body',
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