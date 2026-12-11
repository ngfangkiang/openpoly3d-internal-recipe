// Asset: museum_art_frame | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Ornate wall-mounted museum art frame with procedural oil painting, linen mat, glazing, brass picture light, and curator plaque.

export const meta = {
  id: 'museum_art_frame',
  name: 'Museum Art Frame',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_decor', 'gallery_exhibit', 'customizable_colorway', 'night_spotlight'],
  sceneTags: ['museum', 'gallery', 'art', 'frame', 'painting', 'plaque', 'baroque', 'exhibit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rail mount for auxiliary gallery sensors or decorative finials',
    wall_mount: 'Front center exhibit focal anchor for inspection markers or status highlights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'baroque_gold',
      options: ['baroque_gold', 'mahogany_brass', 'modern_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.75,
      max: 1.55,
      step: 0.05
    },
    hasPictureLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMuseumPlaque: {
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
      label: 'Baroque Gilded Masterpiece',
      values: { colorway: 'baroque_gold', accentColor: '', frameWidth: 1.10, hasPictureLight: true, hasMuseumPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Modern Ebony Frame',
      values: { colorway: 'modern_ebony', accentColor: '', frameWidth: 0.75, hasPictureLight: false, hasMuseumPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gallery Salon Frame',
      values: { colorway: 'baroque_gold', accentColor: '', frameWidth: 1.55, hasPictureLight: true, hasMuseumPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Gallery Spotlight',
      values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', frameWidth: 1.20, hasPictureLight: true, hasMuseumPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Curated Mahogany Frame',
      values: { colorway: 'mahogany_brass', accentColor: '#FFF2A6', frameWidth: 1.30, hasPictureLight: false, hasMuseumPlaque: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine',
    'museum_sculpture_plinth',
    'museum_gallery_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['baroque_gold', 'mahogany_brass', 'modern_ebony'], 'baroque_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.75, 1.55, 1.10);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const hasMuseumPlaque = options.hasMuseumPlaque !== undefined ? Boolean(options.hasMuseumPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasPictureLight, hasMuseumPlaque, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    baroque_gold: {
      frame: '#C9963B', frameRough: 0.30, frameMetal: 0.56, frameHdrMetal: 0.88,
      trim: '#E3B857', matBoard: '#F4ECDC', backing: '#6B482B', iron: '#383F48', glow: '#FFDF9E'
    },
    mahogany_brass: {
      frame: '#683622', frameRough: 0.68, frameMetal: 0.04, frameHdrMetal: 0.08,
      trim: '#D4A24C', matBoard: '#F2E7D3', backing: '#4E2C1B', iron: '#323740', glow: '#FF9E2C'
    },
    modern_ebony: {
      frame: '#2B3038', frameRough: 0.44, frameMetal: 0.12, frameHdrMetal: 0.24,
      trim: '#C2CDD8', matBoard: '#F7F5F0', backing: '#3C414A', iron: '#23272E', glow: '#FFF2C6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.baroque_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = frameWidth * S;
  const frameH = frameW * 0.76;
  const frameD = 0.078 * S;
  const moldingW = 0.105 * S;
  const recessD = 0.044 * S;
  const innerW = frameW - moldingW * 2;
  const innerH = frameH - moldingW * 2;
  const matBorder = Math.min(0.068 * S, innerW * 0.14);
  const artW = innerW - matBorder * 2;
  const artH = innerH - matBorder * 2;
  const zRecessBack = frameD * 0.5 - recessD;
  const plaqueW = Math.min(0.28 * S, frameW * 0.38);
  const plaqueH = 0.086 * S;
  const plaqueY = -frameH * 0.5 - 0.072 * S;
  const rHood = 0.024 * S;
  const rRivet = 0.009 * S;
  const rWire = 0.0035 * S;

  const L = strictLayout({
    S, frameW, frameH, frameD, moldingW, recessD, innerW, innerH,
    matBorder, artW, artH, zRecessBack, plaqueW, plaqueH, plaqueY,
    rHood, rRivet, rWire,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matFrame = makeMat('mat_frame_body', 'primary_surface', {
    color: pal.frame, roughness: pal.frameRough, metalness: pal.frameMetal, hdrMetalness: pal.frameHdrMetal
  });
  const matTrim = makeMat('mat_frame_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBoard = makeMat('mat_frame_matboard', 'cloth_accent', {
    color: pal.matBoard, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBacking = makeMat('mat_frame_backing', 'wood_natural', {
    color: pal.backing, roughness: 0.80, metalness: 0.02
  });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_frame_bumper', 'secondary_trim', {
    color: '#2B2F36', roughness: 0.90, metalness: 0.0, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.16, depthWrite: false, side: THREE.FrontSide
  });
  const matLightGlow = makeMat('mat_frame_light_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matArtDecal = makeCanvasDecal('mat_frame_artwork_decal', (ctx2d, w, h) => {
    const skyGrad = ctx2d.createLinearGradient(0, 0, 0, h * 0.62);
    skyGrad.addColorStop(0.0, '#1E3A5F');
    skyGrad.addColorStop(0.38, '#C86D51');
    skyGrad.addColorStop(0.75, '#F2AE52');
    skyGrad.addColorStop(1.0, '#FCE49C');
    ctx2d.fillStyle = skyGrad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFF6D6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.66, h * 0.40, h * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(255, 224, 170, 0.38)';
    for (const [cx, cy, rx, ry] of [[0.26, 0.22, 0.16, 0.04], [0.54, 0.17, 0.19, 0.035], [0.80, 0.26, 0.14, 0.03]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * cx, h * cy, w * rx, h * ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#5D4F6E';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.62);
    ctx2d.lineTo(w * 0.18, h * 0.41);
    ctx2d.lineTo(w * 0.38, h * 0.53);
    ctx2d.lineTo(w * 0.60, h * 0.37);
    ctx2d.lineTo(w * 0.84, h * 0.51);
    ctx2d.lineTo(w, h * 0.44);
    ctx2d.lineTo(w, h * 0.68);
    ctx2d.lineTo(0, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();

    const waterGrad = ctx2d.createLinearGradient(0, h * 0.58, 0, h);
    waterGrad.addColorStop(0.0, '#D98E54');
    waterGrad.addColorStop(0.45, '#3E5F78');
    waterGrad.addColorStop(1.0, '#1B2D3E');
    ctx2d.fillStyle = waterGrad;
    ctx2d.fillRect(0, h * 0.58, w, h * 0.42);

    ctx2d.fillStyle = 'rgba(255, 226, 150, 0.55)';
    for (let i = 0; i < 8; i++) {
      const rw = w * (0.18 - i * 0.015);
      ctx2d.fillRect(w * 0.66 - rw * 0.5, h * (0.61 + i * 0.042), rw, 5);
    }

    ctx2d.fillStyle = '#2B4A38';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    ctx2d.lineTo(0, h * 0.54);
    ctx2d.quadraticCurveTo(w * 0.24, h * 0.56, w * 0.44, h * 0.78);
    ctx2d.lineTo(w * 0.52, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#E8D2A8';
    ctx2d.fillRect(w * 0.14, h * 0.51, w * 0.12, h * 0.11);
    ctx2d.fillStyle = '#A84232';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.52);
    ctx2d.lineTo(w * 0.20, h * 0.45);
    ctx2d.lineTo(w * 0.28, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#183024';
    for (const [tx, ty, th] of [[0.08, 0.64, 0.22], [0.29, 0.67, 0.18], [0.34, 0.71, 0.16]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * tx, h * (ty - th * 0.5), w * 0.022, h * th * 0.5, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.strokeStyle = 'rgba(20, 14, 10, 0.28)';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
  }, { width: 512, height: 384, roughness: 0.62, metalness: 0.02, transparent: false });

  const matPlaqueDecal = makeCanvasDecal('mat_frame_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2116';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALLE D ORO AT DUSK', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#C8A76B';
    ctx2d.font = '14px Georgia, serif';
    ctx2d.fillText('OIL ON LINEN · 1894', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.baroque_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_body) {
      matByName.mat_frame_body.color.set(p.frame);
      setBasePbr(matByName.mat_frame_body, { roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameHdrMetal });
    }
    if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
    if (matByName.mat_frame_matboard) matByName.mat_frame_matboard.color.set(p.matBoard);
    if (matByName.mat_frame_backing) matByName.mat_frame_backing.color.set(p.backing);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_frame_light_glow) {
      matByName.mat_frame_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_frame_light_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_frame_light_glow, gHex, 1.55);
    }
  });

  const frameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.moldingW, L.recessD, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('frame_outer_body', frameGeo, matFrame));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const rimThick = 0.022 * S;
  const rimDepth = L.frameD - 0.014 * S;
  const rimHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + rimThick * 1.4, rimThick, rimDepth, 0.008 * S, 2, L.smoothness));
  const rimVGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, L.frameH - rimThick * 0.4, rimDepth, 0.008 * S, 2, L.smoothness));
  for (const sy of [-1, 1]) {
    const rimH = makeMesh(`frame_outer_rim_${sy > 0 ? 't' : 'b'}`, rimHGeo, matTrim);
    rimH.position.set(0, sy * (L.frameH * 0.5 + rimThick * 0.22), -0.004 * S);
    animGroup.add(rimH);
  }
  for (const sx of [-1, 1]) {
    const rimV = makeMesh(`frame_outer_rim_${sx > 0 ? 'l' : 'r'}`, rimVGeo, matTrim);
    rimV.position.set(sx * (L.frameW * 0.5 + rimThick * 0.22), 0, -0.004 * S);
    animGroup.add(rimV);
  }
  rimHGeo.dispose();
  rimVGeo.dispose();

  const filletW = 0.016 * S;
  const filletZ = L.frameD * 0.5 - 0.012 * S;
  const filletHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + filletW * 1.2, filletW, 0.014 * S, 0.005 * S, 1, 2.5));
  const filletVGeo = bakeConvexEdgeHighlight(makeRoundedBox(filletW, L.innerH - filletW * 0.8, 0.014 * S, 0.005 * S, 1, 2.5));
  for (const sy of [-1, 1]) {
    const fh = makeMesh(`frame_inner_fillet_${sy > 0 ? 't' : 'b'}`, filletHGeo, matTrim);
    fh.position.set(0, sy * (L.innerH * 0.5 + filletW * 0.25), filletZ);
    animGroup.add(fh);
  }
  for (const sx of [-1, 1]) {
    const fv = makeMesh(`frame_inner_fillet_${sx > 0 ? 'l' : 'r'}`, filletVGeo, matTrim);
    fv.position.set(sx * (L.innerW * 0.5 + filletW * 0.25), 0, filletZ);
    animGroup.add(fv);
  }
  filletHGeo.dispose();
  filletVGeo.dispose();

  const cartouchePts = [
    [-0.048 * S, -0.048 * S], [0.048 * S, -0.048 * S], [0.056 * S, 0.012 * S],
    [0.012 * S, 0.056 * S], [-0.048 * S, 0.048 * S]
  ];
  const cartoucheGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cartouchePts, 0.020 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const studGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const cx = sx * (L.frameW * 0.5 - L.moldingW * 0.48);
      const cy = sy * (L.frameH * 0.5 - L.moldingW * 0.48);
      const cartouche = markNamedPart(makeMesh(`frame_cartouche_${tag}`, cartoucheGeo, matTrim));
      cartouche.position.set(cx, cy, L.frameD * 0.5 + 0.005 * S);
      cartouche.rotation.z = (sx > 0 ? (sy > 0 ? 0 : -Math.PI * 0.5) : (sy > 0 ? Math.PI * 0.5 : Math.PI));
      const stud = makeMesh(`frame_corner_stud_${tag}`, studGeo, matTrim);
      stud.position.set(cx, cy, L.frameD * 0.5 + 0.017 * S);
      animGroup.add(cartouche, stud);
    }
  }
  cartoucheGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.018 * S, 0.010 * S, 2, 2.3));
  for (const sy of [-1, 1]) {
    const crest = makeMesh(`frame_crest_${sy > 0 ? 't' : 'b'}`, crestGeo, matTrim);
    crest.position.set(0, sy * (L.frameH * 0.5 - L.moldingW * 0.50), L.frameD * 0.5 + 0.006 * S);
    animGroup.add(crest);
  }
  for (const sx of [-1, 1]) {
    const crest = makeMesh(`frame_crest_${sx > 0 ? 'l' : 'r'}`, crestGeo, matTrim);
    crest.rotation.z = Math.PI * 0.5;
    crest.position.set(sx * (L.frameW * 0.5 - L.moldingW * 0.50), 0, L.frameD * 0.5 + 0.006 * S);
    animGroup.add(crest);
  }
  crestGeo.dispose();

  const matBoardGeo = makeRecessedPanel(L.innerW - 0.004 * S, L.innerH - 0.004 * S, 0.016 * S, L.matBorder, 0.010 * S, 0.003 * S, { upAxis: '+z' });
  const matBoardMesh = markNamedPart(makeMesh('frame_mat_board', matBoardGeo, matBoard));
  matBoardMesh.position.set(0, 0, L.zRecessBack + 0.008 * S);
  animGroup.add(matBoardMesh);
  matBoardGeo.dispose();

  const canvasGeo = makeRoundedBox(L.artW + 0.004 * S, L.artH + 0.004 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const canvasMesh = markNamedPart(makeMesh('frame_canvas_panel', canvasGeo, matBacking));
  canvasMesh.position.set(0, 0, L.zRecessBack + 0.005 * S);
  animGroup.add(canvasMesh);
  canvasGeo.dispose();

  mountSurfaceDecal('frame_artwork_decal', canvasMesh, matArtDecal, [L.artW - 0.004 * S, L.artH - 0.004 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.innerW - 0.006 * S, L.innerH - 0.006 * S, 0.004 * S, 0.001 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('frame_museum_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.frameD * 0.5 - 0.018 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const rearBackGeo = makeRoundedBox(L.frameW - 0.11 * S, L.frameH - 0.11 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const rearBack = markNamedPart(makeMesh('frame_rear_backing', rearBackGeo, matBacking));
  rearBack.position.set(0, 0, -L.frameD * 0.5 - 0.003 * S);
  animGroup.add(rearBack);
  rearBackGeo.dispose();

  const cleatHGeo = makeRoundedBox(L.frameW - 0.18 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const cleatH = makeMesh('frame_rear_stretcher_h', cleatHGeo, matBacking);
  cleatH.position.set(0, 0, -L.frameD * 0.5 - 0.011 * S);
  animGroup.add(cleatH);
  cleatHGeo.dispose();

  const bracketGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const dRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
  const dRingY = L.frameH * 0.24;
  const dRingX = L.frameW * 0.5 - 0.075 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`frame_dring_plate_${tag}`, bracketGeo, matIron);
    plate.position.set(sx * dRingX, dRingY, -L.frameD * 0.5 - 0.008 * S);
    const ring = makeMesh(`frame_dring_${tag}`, dRingGeo, matIron);
    ring.position.set(sx * (dRingX - 0.012 * S), dRingY, -L.frameD * 0.5 - 0.014 * S);
    animGroup.add(plate, ring);
  }
  bracketGeo.dispose();
  dRingGeo.dispose();

  const wirePts = [
    [-dRingX + 0.012 * S, dRingY, -L.frameD * 0.5 - 0.014 * S],
    [-dRingX * 0.45, dRingY + 0.055 * S, -L.frameD * 0.5 - 0.015 * S],
    [0, dRingY + 0.082 * S, -L.frameD * 0.5 - 0.015 * S],
    [dRingX * 0.45, dRingY + 0.055 * S, -L.frameD * 0.5 - 0.015 * S],
    [dRingX - 0.012 * S, dRingY, -L.frameD * 0.5 - 0.014 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 14, 6);
  const wireMesh = markNamedPart(makeMesh('frame_hanging_wire', wireGeo, matIron));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.010 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const b = makeMesh(`frame_bumper_${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      b.rotation.x = Math.PI * 0.5;
      b.position.set(sx * (L.frameW * 0.5 - 0.052 * S), sy * (L.frameH * 0.5 - 0.052 * S), -L.frameD * 0.5 - 0.005 * S);
      animGroup.add(b);
    }
  }
  bumperGeo.dispose();

  if (hasPictureLight) {
    const lightMount = markNamedPart(makeMesh('picture_light_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matTrim));
    lightMount.position.set(0, L.frameH * 0.5 - 0.018 * S, -L.frameD * 0.5 - 0.008 * S);
    animGroup.add(lightMount);

    const hoodLen = Math.min(0.42 * S, L.frameW * 0.46);
    const hoodY = L.frameH * 0.5 + 0.115 * S;
    const hoodZ = L.frameD * 0.5 + 0.165 * S;
    const armSpanX = hoodLen * 0.24;

    for (const sx of [-1, 1]) {
      const armPts = [
        [sx * armSpanX, L.frameH * 0.5 - 0.014 * S, -L.frameD * 0.5 - 0.004 * S],
        [sx * armSpanX, L.frameH * 0.5 + 0.088 * S, -0.010 * S],
        [sx * armSpanX, hoodY + 0.032 * S, hoodZ * 0.52],
        [sx * armSpanX, hoodY + 0.008 * S, hoodZ]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0085 * S, 14, 8);
      const arm = markNamedPart(makeMesh(`picture_light_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matTrim));
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodProfile = [
      [0, -hoodLen * 0.5 - 0.012 * S],
      [L.rHood * 0.65, -hoodLen * 0.5 - 0.008 * S],
      [L.rHood, -hoodLen * 0.5 + 0.010 * S],
      [L.rHood, hoodLen * 0.5 - 0.010 * S],
      [L.rHood * 0.65, hoodLen * 0.5 + 0.008 * S],
      [0, hoodLen * 0.5 + 0.012 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodProfile, 12));
    const hoodMesh = markNamedPart(makeMesh('picture_light_hood', hoodGeo, matTrim));
    hoodMesh.rotation.z = -Math.PI * 0.5;
    hoodMesh.position.set(0, hoodY, hoodZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const bulbGeo = makeRoundedBox(hoodLen * 0.82, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.2);
    const bulbMesh = markNamedPart(makeMesh('picture_light_bulb', bulbGeo, matLightGlow, false));
    bulbMesh.position.set(0, hoodY - L.rHood * 0.72, hoodZ - 0.008 * S);
    bulbMesh.rotation.x = 0.42;
    animGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  if (hasMuseumPlaque) {
    const plaqueZ = L.frameD * 0.22;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016 * S, 0.004 * S, 1, 2.6));
    const plaqueMesh = markNamedPart(makeMesh('museum_plaque_body', plaqueGeo, matTrim));
    plaqueMesh.position.set(0, L.plaqueY, plaqueZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    for (const sx of [-1, 1]) {
      const px = sx * (L.plaqueW * 0.34);
      makeStrutBetween(
        `museum_plaque_strut_${sx > 0 ? 'l' : 'r'}`,
        [px, -L.frameH * 0.5 + 0.012 * S, plaqueZ - 0.004 * S],
        [px, L.plaqueY + L.plaqueH * 0.36, plaqueZ - 0.004 * S],
        0.006 * S,
        matTrim,
        { parent: animGroup, embed: 0.010 * S }
      );
      for (const sy of [-1, 1]) {
        const pin = makeMesh(`museum_plaque_pin_${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.0045 * S, 6, 4), matIron);
        pin.position.set(sx * (L.plaqueW * 0.5 - 0.012 * S), L.plaqueY + sy * (L.plaqueH * 0.5 - 0.011 * S), plaqueZ + 0.009 * S);
        animGroup.add(pin);
      }
    }

    mountSurfaceDecal('museum_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW - 0.014 * S, L.plaqueH - 0.012 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.frameH * 0.5 + rimThick * 0.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, L.frameD * 0.5], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_museum_art_frame',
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