// Asset: framed_wall_print | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'framed_wall_print',
  name: 'Framed Wall Print',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'wall_decor', 'illuminated_picture_light', 'customizable_colorway'],
  sceneTags: ['interior', 'frame', 'wall_art', 'print', 'decor', 'gallery', 'painting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against the wall surface (+Z outward)',
    top_stack: 'Top frame rail mount for clip-on picture lights or gallery labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak_botanical',
      options: ['warm_oak_botanical', 'walnut_bauhaus', 'matte_black_horizon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.90,
      step: 0.04
    },
    aspectRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    hasPictureLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDoubleMat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Botanical',
      values: { colorway: 'warm_oak_botanical', accentColor: '', frameWidth: 0.62, aspectRatio: 1.28, hasPictureLight: true, hasDoubleMat: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Minimal Square',
      values: { colorway: 'matte_black_horizon', accentColor: '', frameWidth: 0.44, aspectRatio: 1.00, hasPictureLight: false, hasDoubleMat: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gallery Portrait',
      values: { colorway: 'walnut_bauhaus', accentColor: '', frameWidth: 0.88, aspectRatio: 1.35, hasPictureLight: true, hasDoubleMat: true, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Gallery Spot',
      values: { colorway: 'walnut_bauhaus', accentColor: '#FF9E2C', frameWidth: 0.66, aspectRatio: 1.25, hasPictureLight: true, hasDoubleMat: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Landscape Horizon',
      values: { colorway: 'matte_black_horizon', accentColor: '#00E5FF', frameWidth: 0.84, aspectRatio: 0.75, hasPictureLight: false, hasDoubleMat: true, nightMode: false }
    }
  },
  relatedAssets: [
    'gallery_track_spotlight',
    'floating_oak_wall_shelf',
    'ceramic_table_vase',
    'midcentury_credenza'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak_botanical', 'walnut_bauhaus', 'matte_black_horizon'], 'warm_oak_botanical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.44, 0.90, 0.62);
  const aspectRatio = clamp(options.aspectRatio, 0.75, 1.45, 1.28);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const hasDoubleMat = options.hasDoubleMat !== undefined ? Boolean(options.hasDoubleMat) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, frameWidth, aspectRatio, hasPictureLight, hasDoubleMat, nightMode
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
    warm_oak_botanical: {
      wood: '#A6784B',
      spline: '#6E4726',
      matOuter: '#F5EFE2',
      matInner: '#4F6D5A',
      brass: '#D4A24C',
      darkMetal: '#3A414A',
      glow: '#FFAE42',
      artBg: '#F4ECDD',
      artSun: '#D86C4A',
      artHill1: '#5E826B',
      artHill2: '#355447',
      artInk: '#2B3630'
    },
    walnut_bauhaus: {
      wood: '#6B442A',
      spline: '#D4A24C',
      matOuter: '#F2E9D8',
      matInner: '#B84A39',
      brass: '#DFB054',
      darkMetal: '#2F343D',
      glow: '#FF9E2C',
      artBg: '#EFE5D1',
      artSun: '#C84B31',
      artHill1: '#2D5A7B',
      artHill2: '#1F364D',
      artInk: '#262322'
    },
    matte_black_horizon: {
      wood: '#2B3038',
      spline: '#525964',
      matOuter: '#F6F4EE',
      matInner: '#3E4652',
      brass: '#C6B07A',
      darkMetal: '#22262E',
      glow: '#FFF1C9',
      artBg: '#ECEBE6',
      artSun: '#E09145',
      artHill1: '#4A6373',
      artHill2: '#263540',
      artInk: '#1D2228'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak_botanical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = frameWidth;
  const frameH = frameWidth * aspectRatio;
  const frameD = 0.046;
  const borderW = clamp(frameW * 0.072, 0.036, 0.056, 0.045);
  const recessDepth = 0.022;
  const recessFloorZ = frameD - recessDepth;
  const innerW = frameW - borderW * 2 - 0.004;
  const innerH = frameH - borderW * 2 - 0.004;
  const matMargin = clamp(Math.min(innerW, innerH) * 0.145, 0.044, 0.095, 0.068);
  const artOpeningW = innerW - matMargin * 2;
  const artOpeningH = innerH - matMargin * 2;
  const linerBorder = hasDoubleMat ? 0.011 : 0;
  const artW = artOpeningW - linerBorder * 2 + 0.008;
  const artH = artOpeningH - linerBorder * 2 + 0.008;
  const centerY = frameH * 0.5;
  const matFrontZ = recessFloorZ + 0.007;
  const glassZ = frameD - 0.007;
  const backingThick = 0.007;
  const bumperThick = 0.006;
  const lightHoodLen = clamp(frameW * 0.54, 0.24, 0.46, 0.34);
  const lightProjZ = 0.145;
  const lightLiftY = 0.062;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    frameW, frameH, frameD, borderW, recessDepth, recessFloorZ,
    innerW, innerH, matMargin, artOpeningW, artOpeningH, linerBorder,
    artW, artH, centerY, matFrontZ, glassZ, backingThick, bumperThick,
    lightHoodLen, lightProjZ, lightLiftY, smoothVal
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matSpline = makeMat('mat_frame_spline', 'secondary_trim', {
    color: pal.spline, roughness: 0.62, metalness: 0.04, microKind: 'wood'
  });
  const matOuterPaper = makeMat('mat_mat_paper', 'cloth_accent', {
    color: pal.matOuter, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matInnerPaper = makeMat('mat_mat_inner', 'primary_surface', {
    color: pal.matInner, roughness: 0.82, metalness: 0.0
  });
  const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_metal_dark', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBacking = makeMat('mat_rear_backing', 'wood_natural', {
    color: '#3D352E', roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: '#23272D', roughness: 0.90, metalness: 0.0, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_glass_pane', 'glass_clear', {
    color: '#E8F5FC', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_light_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak_botanical;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_spline) matByName.mat_frame_spline.color.set(p.spline);
    if (matByName.mat_mat_paper) matByName.mat_mat_paper.color.set(p.matOuter);
    if (matByName.mat_mat_inner) matByName.mat_mat_inner.color.set(p.matInner);
    if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
    if (matByName.mat_metal_dark) matByName.mat_metal_dark.color.set(p.darkMetal);
    if (matByName.mat_light_glow) {
      matByName.mat_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_light_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_light_glow, gHex, 1.45);
    }
  });

  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.borderW, L.recessDepth, 0.008, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('frame_outer_casing', frameGeo, matWood));
  frameMesh.position.set(0, L.centerY, L.frameD * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const splineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.007, 0.030, 0.002, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const spline = makeMesh(`frame_spline_${tag}`, splineGeo, matSpline);
      spline.position.set(
        sx * (L.frameW * 0.5 - 0.012),
        L.centerY + sy * (L.frameH * 0.5 - 0.012),
        L.frameD * 0.52
      );
      spline.rotation.z = sx * sy * (Math.PI * 0.25);
      animGroup.add(spline);
    }
  }
  splineGeo.dispose();

  const outerMatGeo = makeRecessedPanel(L.innerW, L.innerH, 0.009, L.matMargin, 0.005, 0.002, { upAxis: '+z' });
  const outerMatMesh = markNamedPart(makeMesh('print_mat_outer', outerMatGeo, matOuterPaper));
  outerMatMesh.position.set(0, L.centerY, L.matFrontZ - 0.0045);
  animGroup.add(outerMatMesh);
  outerMatGeo.dispose();

  const artBoardGeo = makeRoundedBox(L.artW, L.artH, 0.006, 0.001, 1, 2.4);
  const artBoardMesh = markNamedPart(makeMesh('print_art_board', artBoardGeo, matOuterPaper));
  artBoardMesh.position.set(0, L.centerY, L.recessFloorZ + 0.001);
  animGroup.add(artBoardMesh);
  artBoardGeo.dispose();

  const matArtwork = makeCanvasDecal('mat_print_artwork', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.artBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.artInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = pal.artSun;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.62, h * 0.34, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.artInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.48, h * 0.52, w * 0.30, Math.PI, 0, false);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.artHill1;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.44, w * 0.64, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.82, h * 0.74, w - 24, h * 0.60);
    ctx2d.lineTo(w - 24, h - 54);
    ctx2d.lineTo(24, h - 54);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.artHill2;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.42, h * 0.60, w * 0.76, h * 0.78);
    ctx2d.lineTo(w - 24, h * 0.74);
    ctx2d.lineTo(w - 24, h - 54);
    ctx2d.lineTo(24, h - 54);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = pal.artInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h - 54);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.56, w * 0.38, h * 0.30);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.artInk;
    const leaves = [
      [0.31, 0.62, -0.65, 36, 14],
      [0.33, 0.50, 0.55, 38, 15],
      [0.34, 0.40, -0.55, 34, 13],
      [0.37, 0.31, 0.35, 28, 11]
    ];
    for (const [lx, ly, ang, rx, ry] of leaves) {
      ctx2d.save();
      ctx2d.translate(w * lx, h * ly);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(rx * 0.65, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = pal.artInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BOTANICAL HORIZON', 30, h - 30, w * 0.55);
    ctx2d.textAlign = 'right';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('ED. 14 / 50', w - 30, h - 30, w * 0.30);
  }, { width: 512, height: 512, roughness: 0.68, metalness: 0.0, transparent: false });

  mountSurfaceDecal('print_artwork_decal', artBoardMesh, matArtwork, [L.artW * 0.98, L.artH * 0.98], {
    face: '+z',
    surfaceOffset: 0.002,
    parent: animGroup
  });

  if (hasDoubleMat) {
    const innerMatGeo = makeRecessedPanel(
      L.artOpeningW + 0.006,
      L.artOpeningH + 0.006,
      0.006,
      L.linerBorder,
      0.0035,
      0.0012,
      { upAxis: '+z' }
    );
    const innerMatMesh = markNamedPart(makeMesh('print_mat_inner_liner', innerMatGeo, matInnerPaper));
    innerMatMesh.position.set(0, L.centerY, L.matFrontZ - 0.005);
    animGroup.add(innerMatMesh);
    innerMatGeo.dispose();

    const rStud = 0.0055;
    const studGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.006, 8);
    studGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
        const stud = makeMesh(`frame_corner_stud_${tag}`, studGeo, matBrass);
        stud.position.set(
          sx * (L.frameW * 0.5 - L.borderW * 0.5),
          L.centerY + sy * (L.frameH * 0.5 - L.borderW * 0.5),
          L.frameD + 0.001
        );
        animGroup.add(stud);
      }
    }
    studGeo.dispose();

    const plaqueW = clamp(L.frameW * 0.24, 0.11, 0.17, 0.14);
    const plaqueH = L.borderW * 0.56;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.007, 0.002, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('gallery_title_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.borderW * 0.5, L.frameD + 0.0025);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const rBrad = 0.0026;
    const bradGeo = new THREE.CylinderGeometry(rBrad, rBrad, 0.005, 8);
    bradGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const brad = makeMesh(`plaque_brad_${sx > 0 ? 'l' : 'r'}`, bradGeo, matDarkMetal);
      brad.position.set(sx * (plaqueW * 0.42), L.borderW * 0.5, L.frameD + 0.006);
      animGroup.add(brad);
    }
    bradGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.brass;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6B4E1B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#2A1F0E';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GALLERY PRINT · XIV', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35, transparent: false });

    mountSurfaceDecal('gallery_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.80, plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0015,
      parent: animGroup
    });
  }

  const glassGeo = makeRoundedBox(L.innerW + 0.004, L.innerH + 0.004, 0.003, 0.0008, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('print_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.centerY, L.glassZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const backW = L.frameW - L.borderW * 1.15;
  const backH = L.frameH - L.borderW * 1.15;
  const backingGeo = makeRoundedBox(backW, backH, L.backingThick, 0.002, 1, 2.4);
  const backingMesh = markNamedPart(makeMesh('frame_rear_backing', backingGeo, matBacking));
  backingMesh.position.set(0, L.centerY, L.backingThick * 0.5 + 0.001);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const matRearCert = makeCanvasDecal('mat_rear_cert', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAE2D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3D352E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B2520';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCHIVAL STUDIO', w * 0.5, 42, w - 32);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('ACID-FREE COTTON MAT', w * 0.5, 72, w - 32);
    ctx2d.fillText('EDITION NO. 14 / 50', w * 0.5, 98, w - 32);
    for (let i = 0; i < 16; i++) {
      ctx2d.fillRect(48 + i * 10, 116, (i % 3 === 0) ? 5 : 2, 24);
    }
  }, { width: 256, height: 160, roughness: 0.82, metalness: 0.0, transparent: false });

  mountSurfaceDecal('rear_cert_decal', backingMesh, matRearCert, [clamp(backW * 0.34, 0.11, 0.18, 0.14), 0.095], {
    face: '-z',
    surfaceOffset: 0.002,
    parent: animGroup
  });

  const rPad = 0.011;
  const padGeo = new THREE.CylinderGeometry(rPad, rPad * 1.05, L.bumperThick, 10);
  padGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const pad = makeMesh(`wall_bumper_${tag}`, padGeo, matRubber);
      pad.position.set(
        sx * (L.frameW * 0.5 - L.borderW * 0.52),
        L.centerY + sy * (L.frameH * 0.5 - L.borderW * 0.52),
        -L.bumperThick * 0.5 + 0.001
      );
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.011, 0.0045, 0.0015, 1, 2.5));
  const clipPositions = [
    ['t', 0, L.centerY + backH * 0.5 - 0.004, 0],
    ['b', 0, L.centerY - backH * 0.5 + 0.004, 0],
    ['l', backW * 0.5 - 0.004, L.centerY - L.frameH * 0.14, Math.PI * 0.5],
    ['r', -backW * 0.5 + 0.004, L.centerY - L.frameH * 0.14, Math.PI * 0.5]
  ];
  for (const [cTag, cx, cy, cRot] of clipPositions) {
    const clip = makeMesh(`rear_clip_${cTag}`, clipGeo, matDarkMetal);
    clip.position.set(cx, cy, -0.0015);
    clip.rotation.z = cRot;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const hangerY = L.centerY + L.frameH * 0.22;
  const hangerX = L.frameW * 0.5 - L.borderW * 0.55;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.028, 0.005, 0.0015, 1, 2.5));
  const rLoop = 0.010;
  const loopGeo = new THREE.TorusGeometry(rLoop, 0.0026, 6, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`rear_dring_plate_${tag}`, plateGeo, matBrass);
    plate.position.set(sx * hangerX, hangerY, -0.0015);
    const loop = makeMesh(`rear_dring_loop_${tag}`, loopGeo, matBrass);
    loop.position.set(sx * (hangerX - 0.010), hangerY, -0.003);
    animGroup.add(plate, loop);
  }
  plateGeo.dispose();
  loopGeo.dispose();

  const wireSagY = hangerY + 0.055;
  const wirePoints = [
    [hangerX - 0.010, hangerY, -0.0035],
    [hangerX * 0.5, hangerY + 0.036, -0.0045],
    [0, wireSagY, -0.005],
    [-hangerX * 0.5, hangerY + 0.036, -0.0045],
    [-(hangerX - 0.010), hangerY, -0.0035]
  ];
  const wireGeo = makeTaperedTube(wirePoints, 0.0022, 16, 6);
  const wireMesh = markNamedPart(makeMesh('rear_hanging_wire', wireGeo, matDarkMetal));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  if (hasPictureLight) {
    const topY = L.centerY + L.frameH * 0.5;
    const clampW = clamp(L.lightHoodLen * 0.42, 0.11, 0.18, 0.14);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, 0.022, L.frameD + 0.012, 0.005, 2, L.smoothVal));
    const clampMesh = markNamedPart(makeMesh('light_clamp_base', clampGeo, matBrass));
    clampMesh.position.set(0, topY + 0.006, L.frameD * 0.48);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const hoodY = topY + L.lightLiftY;
    const hoodZ = L.frameD + L.lightProjZ;
    const armSpanX = clampW * 0.34;
    const rArm = 0.0065;
    const collarGeo = makeLatheProfile([
      [0, 0], [0.011, 0], [0.011, 0.014], [0.008, 0.018], [0, 0.018]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ax = sx * armSpanX;
      const armPts = [
        [ax, topY + 0.004, L.frameD * 0.55],
        [ax, topY + L.lightLiftY * 1.05, L.frameD * 0.85],
        [ax, topY + L.lightLiftY * 1.24, L.frameD + L.lightProjZ * 0.55],
        [ax, hoodY + 0.004, hoodZ - 0.006]
      ];
      const armGeo = makeTaperedTube(armPts, rArm, 14, 8);
      const armMesh = markNamedPart(makeMesh(`light_arm_${tag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const collar = makeMesh(`light_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(ax, topY + 0.012, L.frameD * 0.55);
      animGroup.add(collar);
    }
    collarGeo.dispose();

    const rHood = 0.020;
    const halfLen = L.lightHoodLen * 0.5;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -halfLen],
      [rHood * 0.78, -halfLen],
      [rHood, -halfLen + 0.008],
      [rHood, halfLen - 0.008],
      [rHood * 0.78, halfLen],
      [0, halfLen]
    ], 14));
    hoodGeo.rotateZ(-Math.PI * 0.5);
    const hoodMesh = markNamedPart(makeMesh('light_hood_body', hoodGeo, matBrass));
    hoodMesh.position.set(0, hoodY, hoodZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rHood * 0.88, 0], [rHood * 0.72, 0.012], [0, 0.015]
    ], 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cap = makeMesh(`light_cap_${tag}`, capGeo, matDarkMetal);
      cap.position.set(sx * (halfLen - 0.002), hoodY, hoodZ);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(cap);
    }
    capGeo.dispose();

    const rKnob = 0.007;
    const knobGeo = new THREE.CylinderGeometry(rKnob, rKnob, 0.012, 8);
    knobGeo.rotateZ(-Math.PI * 0.5);
    const knobMesh = makeMesh('light_dimmer_knob', knobGeo, matBrass);
    knobMesh.position.set(-(halfLen + 0.014), hoodY, hoodZ);
    animGroup.add(knobMesh);
    knobGeo.dispose();

    const diffGeo = makeRoundedBox(L.lightHoodLen * 0.84, 0.009, 0.016, 0.003, 1, 2.4);
    const diffMesh = markNamedPart(makeMesh('light_diffuser_core', diffGeo, matGlow, false));
    diffMesh.position.set(0, hoodY - rHood * 0.78, hoodZ - 0.004);
    diffMesh.rotation.x = 0.35;
    animGroup.add(diffMesh);
    diffGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.centerY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.frameH * 0.5, L.frameD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_framed_wall_print',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}