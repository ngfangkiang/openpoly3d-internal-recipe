// Asset: alphabet_toy_cube | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi wooden alphabet toy cube with 5-face recessed carved frames, 256px letter tiles, optional corner bumpers & stacked mini-cube.
// Rig: static_diorama | Sockets: top_stack, slot_1 | Colliders: 1-2 analytical boxes.

export const meta = {
  id: 'alphabet_toy_cube',
  name: 'Alphabet Toy Cube',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'educational_toy', 'customizable_colorway'],
  sceneTags: ['toy', 'alphabet', 'cube', 'block', 'nursery', 'casual', 'wood', 'kids'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center surface for stacking additional toy blocks or nursery props',
    slot_1: 'Front face display anchor for attaching stickers or toy badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_nursery', 'natural_montessori']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.44,
      max: 0.90,
      step: 0.02
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStackedMiniCube: {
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
      label: 'Classic ABC Toy Blocks',
      values: { colorway: 'classic_primary', accentColor: '', cubeSize: 0.64, hasCornerBumpers: true, hasStackedMiniCube: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Montessori Block',
      values: { colorway: 'natural_montessori', accentColor: '', cubeSize: 0.44, hasCornerBumpers: false, hasStackedMiniCube: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Playroom Tower',
      values: { colorway: 'classic_primary', accentColor: '', cubeSize: 0.88, hasCornerBumpers: true, hasStackedMiniCube: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nursery Nightlight Cube',
      values: { colorway: 'pastel_nursery', accentColor: '#FF9E2C', cubeSize: 0.68, hasCornerBumpers: true, hasStackedMiniCube: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Single Bumper Cube',
      values: { colorway: 'pastel_nursery', accentColor: '#00E5FF', cubeSize: 0.72, hasCornerBumpers: true, hasStackedMiniCube: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_ring_stacker',
    'toy_pull_along_train',
    'shape_sorter_box',
    'colorful_abacus_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_nursery', 'natural_montessori'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 0.44, 0.90, 0.64);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const hasStackedMiniCube = options.hasStackedMiniCube !== undefined ? Boolean(options.hasStackedMiniCube) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeSize, hasCornerBumpers, hasStackedMiniCube, nightMode, scale: scaleVal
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
    classic_primary: {
      wood: '#C99A6B',
      red: '#D64545',
      blue: '#2F6FD6',
      yellow: '#E8A828',
      green: '#3B8C5A',
      cream: '#FFF6E5',
      hardware: '#D4A24C',
      pad: '#4A433D',
      glow: '#FF9E2C'
    },
    pastel_nursery: {
      wood: '#E6C9A8',
      red: '#EC8296',
      blue: '#78B0E6',
      yellow: '#F2CC6E',
      green: '#72C29E',
      cream: '#FFFDF7',
      hardware: '#DEB46A',
      pad: '#6E645D',
      glow: '#FFE082'
    },
    natural_montessori: {
      wood: '#B88454',
      red: '#945238',
      blue: '#4F6E7A',
      yellow: '#C99B49',
      green: '#5B7B5A',
      cream: '#F5E9D3',
      hardware: '#B8C4D0',
      pad: '#463C35',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const W = cubeSize * S;
  const halfW = W * 0.5;
  const footH = 0.018 * S;
  const bevelR = W * 0.082;
  const frameW = W * 0.72;
  const frameD = W * 0.068;
  const embedF = W * 0.016;
  const recessD = W * 0.032;
  const borderW = W * 0.066;
  const frameBevel = W * 0.012;
  const frameCenterOff = frameD * 0.5 - embedF;
  const frameProtrude = frameD - embedF;
  const decalS = (frameW - 2 * borderW) * 0.90;
  const bumperS = W * 0.135;
  const bumperOff = halfW - bumperS * 0.34;
  const rDowel = W * 0.024;
  const rPip = W * 0.022;
  const miniW = W * 0.48;
  const miniHalfW = miniW * 0.5;
  const miniBevelR = miniW * 0.088;
  const miniFrameW = miniW * 0.74;
  const miniFrameD = miniW * 0.072;
  const miniEmbedF = miniW * 0.018;
  const miniRecessD = miniW * 0.034;
  const miniBorderW = miniW * 0.068;
  const miniFrameBevel = miniW * 0.014;
  const miniFrameCenterOff = miniFrameD * 0.5 - miniEmbedF;
  const miniFrameProtrude = miniFrameD - miniEmbedF;
  const miniDecalS = (miniFrameW - 2 * miniBorderW) * 0.90;
  const miniBaseY = footH + W + frameProtrude - 0.008 * S;
  const miniOffX = W * 0.055;
  const miniOffZ = -W * 0.045;
  const miniYaw = 0.34;

  const L = strictLayout({
    S, W, halfW, footH, bevelR, frameW, frameD, embedF, recessD, borderW,
    frameBevel, frameCenterOff, frameProtrude, decalS, bumperS, bumperOff,
    rDowel, rPip, miniW, miniHalfW, miniBevelR, miniFrameW, miniFrameD,
    miniEmbedF, miniRecessD, miniBorderW, miniFrameBevel, miniFrameCenterOff,
    miniFrameProtrude, miniDecalS, miniBaseY, miniOffX, miniOffZ, miniYaw
  });

  const smoothVal = Math.min(2.55, Math.max(2.15, roleProfile.smoothness || 2.35));

  const matWood = makeMat('mat_cube_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRed = makeMat('mat_cube_red', 'primary_surface', {
    color: pal.red, roughness: 0.42, metalness: 0.04
  });
  const matBlue = makeMat('mat_cube_blue', 'secondary_trim', {
    color: pal.blue, roughness: 0.44, metalness: 0.04
  });
  const matYellow = makeMat('mat_cube_yellow', 'cloth_accent', {
    color: pal.yellow, roughness: 0.45, metalness: 0.04
  });
  const matGreen = makeMat('mat_cube_green', 'secondary_trim', {
    color: pal.green, roughness: 0.44, metalness: 0.04
  });
  const matHardware = makeMat('mat_cube_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_cube_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cube_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cube_wood) matByName.mat_cube_wood.color.set(p.wood);
    if (matByName.mat_cube_red) matByName.mat_cube_red.color.set(p.red);
    if (matByName.mat_cube_blue) matByName.mat_cube_blue.color.set(p.blue);
    if (matByName.mat_cube_yellow) matByName.mat_cube_yellow.color.set(p.yellow);
    if (matByName.mat_cube_green) matByName.mat_cube_green.color.set(p.green);
    if (matByName.mat_cube_hardware) matByName.mat_cube_hardware.color.set(p.hardware);
    if (matByName.mat_cube_pad) matByName.mat_cube_pad.color.set(p.pad);
    if (matByName.mat_cube_glow) {
      matByName.mat_cube_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cube_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_cube_glow, gHex, 1.35);
    }
  });

  const makeLetterDecalMat = (name, letter, borderHex, textHex) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cream;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = borderHex;
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = pal.wood;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = borderHex;
    for (const [cx, cy] of [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.font = '900 148px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = 'rgba(58, 40, 24, 0.18)';
    ctx2d.fillText(letter, w * 0.5 + 5, h * 0.54 + 6, w * 0.68);
    ctx2d.fillStyle = textHex;
    ctx2d.fillText(letter, w * 0.5, h * 0.54, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.02, transparent: false });

  const mainGroup = makeGroup('main_cube_group');
  animGroup.add(mainGroup);

  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.W, L.W, L.bevelR, 2, smoothVal));
  const coreMesh = markNamedPart(makeMesh('cube_core_body', coreGeo, matWood));
  coreMesh.position.set(0, L.footH + L.halfW, 0);
  mainGroup.add(coreMesh);
  coreGeo.dispose();

  const padGeo = makeRoundedBox(L.W * 0.16, L.footH + 0.010 * S, L.W * 0.16, 0.008 * S, 1, 2.6);
  const padOff = L.halfW - L.W * 0.15;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`cube_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matPad);
      pad.position.set(sx * padOff, (L.footH + 0.010 * S) * 0.5, sz * padOff);
      mainGroup.add(pad);
    }
  }
  padGeo.dispose();

  const mainFaces = [
    { key: 'front', face: '+z', letter: 'A', mat: matRed, hex: pal.red, dims: [L.frameW, L.frameW, L.frameD], pos: [0, L.footH + L.halfW, L.halfW + L.frameCenterOff] },
    { key: 'back',  face: '-z', letter: 'B', mat: matBlue, hex: pal.blue, dims: [L.frameW, L.frameW, L.frameD], pos: [0, L.footH + L.halfW, -(L.halfW + L.frameCenterOff)] },
    { key: 'left',  face: '+x', letter: 'C', mat: matYellow, hex: pal.yellow, dims: [L.frameD, L.frameW, L.frameW], pos: [L.halfW + L.frameCenterOff, L.footH + L.halfW, 0] },
    { key: 'right', face: '-x', letter: 'D', mat: matGreen, hex: pal.green, dims: [L.frameD, L.frameW, L.frameW], pos: [-(L.halfW + L.frameCenterOff), L.footH + L.halfW, 0] },
    { key: 'top',   face: '+y', letter: 'E', mat: matRed, hex: pal.red, dims: [L.frameW, L.frameD, L.frameW], pos: [0, L.footH + L.W + L.frameCenterOff, 0] }
  ];

  for (const f of mainFaces) {
    const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      f.dims[0], f.dims[1], f.dims[2], L.borderW, L.recessD, L.frameBevel, { upAxis: f.face }
    ));
    const fMesh = markNamedPart(makeMesh(`cube_frame_${f.key}`, fGeo, f.mat));
    fMesh.position.set(f.pos[0], f.pos[1], f.pos[2]);
    mainGroup.add(fMesh);
    fGeo.dispose();

    const decalMat = makeLetterDecalMat(`mat_letter_${f.letter.toLowerCase()}`, f.letter, f.hex, f.hex);
    mountSurfaceDecal(`cube_decal_${f.key}`, fMesh, decalMat, [L.decalS, L.decalS], {
      face: f.face,
      insideRecess: true,
      recessDepth: L.recessD,
      surfaceOffset: 0.0045 * S,
      parent: mainGroup
    });
  }

  const dowelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDowel * 0.92, 0],
    [L.rDowel, 0.008 * S],
    [L.rDowel * 0.78, 0.018 * S],
    [0, 0.022 * S]
  ], 10));
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPip, 0)));

  const edgeInset = L.halfW - L.W * 0.08;
  for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const dowel = makeMesh(`cube_dowel_pin_${idx}`, dowelGeo, matHardware);
    dowel.position.set(sx * edgeInset, L.footH + L.W - 0.004 * S, sz * edgeInset);
    mainGroup.add(dowel);

    const pip = makeMesh(`cube_glow_pip_${idx}`, pipGeo, matGlow, false);
    pip.position.set(sx * (L.halfW - L.W * 0.14), L.footH + L.W + L.frameProtrude * 0.45, sz * (L.halfW - L.W * 0.14));
    pip.rotation.set(0.35, 0.78 * idx, 0.25);
    mainGroup.add(pip);
  }
  dowelGeo.dispose();
  pipGeo.dispose();

  if (hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperS, L.bumperS, L.bumperS, L.bumperS * 0.28, 2, 2.3));
    const studGeo = new THREE.SphereGeometry(L.rDowel * 0.68, 8, 6);
    const bumperMats = [matBlue, matYellow, matGreen, matRed];
    let bIdx = 0;
    for (const sy of [-1, 1]) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const bMat = bumperMats[bIdx % bumperMats.length];
          const bName = `cube_bumper_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
          const bMesh = makeMesh(bName, bumperGeo, bMat);
          bMesh.position.set(
            sx * L.bumperOff,
            L.footH + L.halfW + sy * L.bumperOff,
            sz * L.bumperOff
          );
          mainGroup.add(bMesh);

          if (sy > 0) {
            const stud = makeMesh(`cube_bumper_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matHardware);
            stud.position.set(
              sx * (L.bumperOff + L.bumperS * 0.36),
              L.footH + L.halfW + L.bumperOff,
              sz * (L.bumperOff + L.bumperS * 0.36)
            );
            mainGroup.add(stud);
          }
          bIdx += 1;
        }
      }
    }
    bumperGeo.dispose();
    studGeo.dispose();
  }

  let topStackPos = [0, L.footH + L.W + L.frameProtrude, 0];
  let miniGroup = null;

  if (hasStackedMiniCube) {
    miniGroup = makeGroup('mini_cube_group');
    animGroup.add(miniGroup);

    const miniCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.miniW, L.miniW, L.miniW, L.miniBevelR, 2, smoothVal));
    const miniCoreMesh = markNamedPart(makeMesh('mini_cube_body', miniCoreGeo, matWood));
    miniCoreMesh.position.set(0, L.miniHalfW, 0);
    miniGroup.add(miniCoreMesh);
    miniCoreGeo.dispose();

    const miniFaces = [
      { key: 'front', face: '+z', letter: 'X', mat: matBlue, hex: pal.blue, dims: [L.miniFrameW, L.miniFrameW, L.miniFrameD], pos: [0, L.miniHalfW, L.miniHalfW + L.miniFrameCenterOff] },
      { key: 'back',  face: '-z', letter: 'Y', mat: matGreen, hex: pal.green, dims: [L.miniFrameW, L.miniFrameW, L.miniFrameD], pos: [0, L.miniHalfW, -(L.miniHalfW + L.miniFrameCenterOff)] },
      { key: 'left',  face: '+x', letter: 'Z', mat: matRed, hex: pal.red, dims: [L.miniFrameD, L.miniFrameW, L.miniFrameW], pos: [L.miniHalfW + L.miniFrameCenterOff, L.miniHalfW, 0] },
      { key: 'right', face: '-x', letter: 'F', mat: matYellow, hex: pal.yellow, dims: [L.miniFrameD, L.miniFrameW, L.miniFrameW], pos: [-(L.miniHalfW + L.miniFrameCenterOff), L.miniHalfW, 0] },
      { key: 'top',   face: '+y', letter: 'G', mat: matYellow, hex: pal.yellow, dims: [L.miniFrameW, L.miniFrameD, L.miniFrameW], pos: [0, L.miniW + L.miniFrameCenterOff, 0] }
    ];

    for (const mf of miniFaces) {
      const mfGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        mf.dims[0], mf.dims[1], mf.dims[2], L.miniBorderW, L.miniRecessD, L.miniFrameBevel, { upAxis: mf.face }
      ));
      const mfMesh = markNamedPart(makeMesh(`mini_frame_${mf.key}`, mfGeo, mf.mat));
      mfMesh.position.set(mf.pos[0], mf.pos[1], mf.pos[2]);
      miniGroup.add(mfMesh);
      mfGeo.dispose();

      const mDecalMat = makeLetterDecalMat(`mat_mini_letter_${mf.letter.toLowerCase()}`, mf.letter, mf.hex, mf.hex);
      mountSurfaceDecal(`mini_decal_${mf.key}`, mfMesh, mDecalMat, [L.miniDecalS, L.miniDecalS], {
        face: mf.face,
        insideRecess: true,
        recessDepth: L.miniRecessD,
        surfaceOffset: 0.0042 * S,
        parent: miniGroup
      });
    }

    const crownPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPip * 0.85, 0)));
    const crownPip = makeMesh('mini_crown_pip', crownPipGeo, matGlow, false);
    crownPip.position.set(L.miniHalfW - L.miniW * 0.14, L.miniW + L.miniFrameProtrude * 0.45, L.miniHalfW - L.miniW * 0.14);
    crownPip.rotation.set(0.3, 0.6, 0.2);
    miniGroup.add(crownPip);
    crownPipGeo.dispose();

    miniGroup.position.set(L.miniOffX, L.miniBaseY, L.miniOffZ);
    miniGroup.rotation.y = L.miniYaw;

    topStackPos = [L.miniOffX, L.miniBaseY + L.miniW + L.miniFrameProtrude, L.miniOffZ];
  }

  addSocket('top_stack', animGroup, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.halfW, L.halfW + L.frameProtrude], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(mainGroup, {
    name: 'col_main_cube',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (miniGroup) {
    addAutoCollider(miniGroup, {
      name: 'col_mini_cube',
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