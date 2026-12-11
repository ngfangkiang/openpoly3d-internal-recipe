// Asset: stretched_canvas_frame | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stretched artist canvas on mitered wooden stretcher bars with corner keys, rear staples,
// D-ring hanging wire, optional hardwood floater frame, and clip-on gallery picture light.

export const meta = {
  id: 'stretched_canvas_frame',
  name: 'Stretched Canvas Frame',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'wall_hangable', 'art_display', 'customizable_colorway'],
  sceneTags: ['canvas', 'art', 'painting', 'frame', 'studio', 'crafting', 'gallery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rail mount for clip-on gallery lights, studio clips, or tags',
    wall_mount: 'Rear hanging wire anchor for wall hooks or easel pegs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gallery_linen',
      options: ['gallery_linen', 'botanical_oil', 'twilight_abstract']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canvasWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.50,
      max: 1.10,
      step: 0.05
    },
    canvasHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.60,
      max: 1.20,
      step: 0.05
    },
    hasFloaterFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPictureLight: {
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
      label: 'Gallery Linen Framed',
      values: {
        colorway: 'gallery_linen', accentColor: '',
        canvasWidth: 0.76, canvasHeight: 0.94,
        hasFloaterFrame: true, hasPictureLight: true, nightMode: false
      }
    },
    compact_min: {
      label: 'Small Bare Stretched Canvas',
      values: {
        colorway: 'gallery_linen', accentColor: '',
        canvasWidth: 0.50, canvasHeight: 0.60,
        hasFloaterFrame: false, hasPictureLight: false, nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Botanical Oil',
      values: {
        colorway: 'botanical_oil', accentColor: '',
        canvasWidth: 1.10, canvasHeight: 1.20,
        hasFloaterFrame: true, hasPictureLight: true, nightMode: false
      }
    },
    night_or_state: {
      label: 'Lit Gallery Twilight',
      values: {
        colorway: 'twilight_abstract', accentColor: '#FF9E2C',
        canvasWidth: 0.80, canvasHeight: 0.96,
        hasFloaterFrame: true, hasPictureLight: true, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Landscape Studio Canvas',
      values: {
        colorway: 'botanical_oil', accentColor: '#3B8C5A',
        canvasWidth: 1.05, canvasHeight: 0.68,
        hasFloaterFrame: false, hasPictureLight: true, nightMode: false
      }
    }
  },
  relatedAssets: [
    'wooden_artist_easel',
    'painter_palette_and_brushes',
    'studio_paint_tube_rack',
    'gallery_brass_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gallery_linen', 'botanical_oil', 'twilight_abstract'], 'gallery_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canvasWidth = clamp(options.canvasWidth, 0.50, 1.10, 0.76);
  const canvasHeight = clamp(options.canvasHeight, 0.60, 1.20, 0.94);
  const hasFloaterFrame = options.hasFloaterFrame !== undefined ? Boolean(options.hasFloaterFrame) : true;
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canvasWidth, canvasHeight,
    hasFloaterFrame, hasPictureLight, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    gallery_linen: {
      canvas: '#F3ECE0', stretcher: '#CFA472', floater: '#8A5B36',
      brass: '#D4A24C', steel: '#B2BEC9', rubber: '#323842', glow: '#FFBE6B'
    },
    botanical_oil: {
      canvas: '#F5EFE4', stretcher: '#C79B68', floater: '#6B4628',
      brass: '#C9973E', steel: '#A8B4C0', rubber: '#2E333B', glow: '#FFD27D'
    },
    twilight_abstract: {
      canvas: '#EFE8DC', stretcher: '#BD915E', floater: '#3E2F28',
      brass: '#DFB054', steel: '#9CA8B5', rubber: '#262B33', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gallery_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clamp(Math.sqrt((canvasWidth * canvasHeight) / (0.76 * 0.94)), 0.78, 1.25, 1.0);
  const canvasD = 0.044 * S;
  const wrapBorder = 0.012 * S;
  const recessD = 0.032 * S;
  const barThick = 0.042 * S;
  const barDepth = 0.028 * S;
  const barZ = -canvasD * 0.5 + barDepth * 0.5 + 0.005 * S;
  const floaterGap = 0.010 * S;
  const floaterThick = 0.024 * S;
  const floaterDepth = canvasD + 0.018 * S;
  const floaterZ = -0.003 * S;
  const outerW = hasFloaterFrame ? canvasWidth + 2 * (floaterGap + floaterThick) : canvasWidth;
  const outerH = hasFloaterFrame ? canvasHeight + 2 * (floaterGap + floaterThick) : canvasHeight;
  const centerY = outerH * 0.5;
  const outerTopY = outerH;
  const outerHalfD = hasFloaterFrame ? (floaterDepth * 0.5 - floaterZ) : (canvasD * 0.5);

  const L = strictLayout({
    S, canvasW: canvasWidth, canvasH: canvasHeight, canvasD,
    wrapBorder, recessD, barThick, barDepth, barZ,
    floaterGap, floaterThick, floaterDepth, floaterZ,
    outerW, outerH, centerY, outerTopY, outerHalfD,
    hasCrossBraceH: canvasWidth >= 0.72
  });

  const matCanvas = makeMat('mat_canvas_fabric', 'primary_surface', {
    color: pal.canvas, roughness: 0.88, metalness: 0.01,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matStretcher = makeMat('mat_stretcher_wood', 'wood_natural', {
    color: pal.stretcher, roughness: 0.76, metalness: 0.02
  });
  const matFloater = makeMat('mat_floater_wood', 'wood_natural', {
    color: pal.floater, roughness: 0.66, metalness: 0.03
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLightEmissive = makeMat('mat_light_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gallery_linen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canvas_fabric) matByName.mat_canvas_fabric.color.set(p.canvas);
    if (matByName.mat_stretcher_wood) matByName.mat_stretcher_wood.color.set(p.stretcher);
    if (matByName.mat_floater_wood) matByName.mat_floater_wood.color.set(p.floater);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_light_emissive) {
      matByName.mat_light_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_light_emissive, gHex, 0.16);
      setNightEmissive(matByName.mat_light_emissive, gHex, 1.55);
    }
  });

  // 1. Primary Stretched Canvas Shell (hollow -Z back cavity for authentic stretcher frame)
  const canvasGeo = makeRecessedPanel(
    L.canvasW, L.canvasH, L.canvasD, L.wrapBorder, L.recessD, 0.007 * S, { upAxis: '-z' }
  );
  const canvasMesh = markNamedPart(makeMesh('canvas_body', canvasGeo, matCanvas));
  canvasMesh.position.set(0, L.centerY, 0);
  animGroup.add(canvasMesh);
  canvasGeo.dispose();

  // Front Artwork / Primed Linen Surface Decal
  const matArtDecal = makeCanvasDecal('mat_canvas_art_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.canvas;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle linen weave texture lines
    ctx2d.strokeStyle = 'rgba(130, 110, 86, 0.10)';
    ctx2d.lineWidth = 1;
    for (let i = 8; i < w; i += 10) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
    }
    for (let j = 8; j < h; j += 10) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, j);
      ctx2d.lineTo(w, j);
      ctx2d.stroke();
    }

    if (colorway === 'gallery_linen') {
      // Primed studio canvas with delicate gesso brush sweep & pencil proportion grid
      ctx2d.strokeStyle = 'rgba(110, 96, 82, 0.24)';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(36, 36, w - 72, h - 72);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 36);
      ctx2d.lineTo(w * 0.5, h - 36);
      ctx2d.moveTo(36, h * 0.5);
      ctx2d.lineTo(w - 36, h * 0.5);
      ctx2d.stroke();

      ctx2d.fillStyle = 'rgba(255, 252, 245, 0.45)';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.48, w * 0.30, h * 0.26, -0.18, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = 'rgba(165, 132, 92, 0.35)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.48, Math.min(w, h) * 0.20, 0, Math.PI * 2);
      ctx2d.stroke();
    } else if (colorway === 'botanical_oil') {
      // Stylized botanical still-life painting
      ctx2d.fillStyle = '#E8DEC9';
      ctx2d.fillRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#D6C4A3';
      ctx2d.fillRect(18, h * 0.72, w - 36, h * 0.28 - 18);

      // Botanical leaves
      ctx2d.fillStyle = '#3B7A57';
      for (const [lx, ly, rx, ry, rot] of [
        [0.42, 0.40, 0.11, 0.045, -0.75],
        [0.58, 0.36, 0.12, 0.048, 0.65],
        [0.49, 0.28, 0.09, 0.042, -0.12],
        [0.36, 0.50, 0.10, 0.040, -1.15],
        [0.64, 0.48, 0.10, 0.040, 1.05]
      ]) {
        ctx2d.beginPath();
        ctx2d.ellipse(w * lx, h * ly, w * rx, h * ry, rot, 0, Math.PI * 2);
        ctx2d.fill();
      }
      // Terracotta ceramic vase
      ctx2d.fillStyle = '#C46842';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.68, w * 0.14, h * 0.13, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillRect(w * 0.44, h * 0.50, w * 0.12, h * 0.10);
      ctx2d.fillStyle = '#E49872';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.45, h * 0.65, w * 0.03, h * 0.06, -0.2, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      // Mid-century twilight abstract arch composition
      ctx2d.fillStyle = '#253752';
      ctx2d.fillRect(16, 16, w - 32, h - 32);
      ctx2d.fillStyle = '#E89B3C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, w * 0.16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#C94B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.72, w * 0.32, Math.PI, 0, false);
      ctx2d.lineTo(w * 0.82, h - 20);
      ctx2d.lineTo(w * 0.18, h - 20);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#F2DFC4';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.78, w * 0.17, Math.PI, 0, false);
      ctx2d.lineTo(w * 0.67, h - 20);
      ctx2d.lineTo(w * 0.33, h - 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.80, metalness: 0.02, alphaTest: 0.05 });

  mountSurfaceDecal('canvas_front_artwork', canvasMesh, matArtDecal, [L.canvasW * 0.94, L.canvasH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Wooden Stretcher Bar Frame Inside Rear Cavity (Zero Coplanar Overlap)
  const innerW = L.canvasW - 2 * L.wrapBorder - 0.004 * S;
  const innerH = L.canvasH - 2 * L.wrapBorder - 0.004 * S;
  const sideBarH = innerH - 2 * L.barThick;

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, L.barThick, L.barDepth, 0.004 * S, 1, 2.6));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barThick, sideBarH, L.barDepth, 0.004 * S, 1, 2.6));

  for (const [sy, tag] of [[1, 'top'], [-1, 'bot']]) {
    const bar = markNamedPart(makeMesh(`stretcher_bar_${tag}`, hBarGeo, matStretcher));
    bar.position.set(0, L.centerY + sy * (innerH * 0.5 - L.barThick * 0.5), L.barZ);
    animGroup.add(bar);
  }
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const bar = markNamedPart(makeMesh(`stretcher_bar_${tag}`, vBarGeo, matStretcher));
    bar.position.set(sx * (innerW * 0.5 - L.barThick * 0.5), L.centerY, L.barZ);
    animGroup.add(bar);
  }
  hBarGeo.dispose();
  vBarGeo.dispose();

  // Center Vertical Stretcher Brace (stepped inward in Z to avoid coplanar overlap)
  const braceThick = 0.032 * S;
  const braceDepth = L.barDepth - 0.006 * S;
  const braceZ = L.barZ + 0.003 * S;
  const braceVGeo = makeRoundedBox(braceThick, sideBarH, braceDepth, 0.004 * S, 1, 2.6);
  const braceV = markNamedPart(makeMesh('stretcher_brace_v', braceVGeo, matStretcher));
  braceV.position.set(0, L.centerY, braceZ);
  animGroup.add(braceV);
  braceVGeo.dispose();

  if (L.hasCrossBraceH) {
    const halfSpanW = (innerW - 2 * L.barThick - braceThick) * 0.5;
    if (halfSpanW > 0.04 * S) {
      const braceHGeo = makeRoundedBox(halfSpanW, braceThick, braceDepth - 0.004 * S, 0.003 * S, 1, 2.6);
      for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const bh = makeMesh(`stretcher_brace_h_${tag}`, braceHGeo, matStretcher);
        bh.position.set(sx * (braceThick * 0.5 + halfSpanW * 0.5), L.centerY, braceZ + 0.002 * S);
        animGroup.add(bh);
      }
      braceHGeo.dispose();
    }
  }

  // 3. Eight Wooden Corner Tension Keys (Wedges)
  const keyGeo = makeBeveledExtrude(
    [[0, 0], [0.034 * S, 0], [0.006 * S, 0.018 * S]],
    0.007 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }
  );
  const keyInnerX = innerW * 0.5 - L.barThick;
  const keyInnerY = innerH * 0.5 - L.barThick;
  let keyIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      keyIdx += 1;
      const k1 = makeMesh(`stretcher_key_${keyIdx}`, keyGeo, matStretcher);
      k1.position.set(sx * (keyInnerX - 0.004 * S), L.centerY + sy * (keyInnerY - 0.008 * S), L.barZ - 0.002 * S);
      k1.rotation.z = (sx > 0 ? Math.PI : 0) + (sy > 0 ? -0.35 * sx : 0.35 * sx);
      animGroup.add(k1);

      keyIdx += 1;
      const k2 = makeMesh(`stretcher_key_${keyIdx}`, keyGeo, matStretcher);
      k2.position.set(sx * (keyInnerX - 0.012 * S), L.centerY + sy * (keyInnerY - 0.002 * S), L.barZ - 0.002 * S);
      k2.rotation.z = (sy > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) + (sx > 0 ? 0.35 * sy : -0.35 * sy);
      animGroup.add(k2);
    }
  }
  keyGeo.dispose();

  // 4. Chunky Stylized Rear Upholstery Staples Along Wrapped Perimeter
  const stapleGeo = makeRoundedBox(0.016 * S, 0.0045 * S, 0.0045 * S, 0.0012 * S, 1, 2.5);
  const stapleZ = -L.canvasD * 0.5 - 0.0012 * S;
  let stapleIdx = 0;
  for (const sy of [-1, 1]) {
    for (const u of [-0.34, 0, 0.34]) {
      stapleIdx += 1;
      const st = makeMesh(`rear_staple_${stapleIdx}`, stapleGeo, matSteel, false);
      st.position.set(u * L.canvasW, L.centerY + sy * (L.canvasH * 0.5 - L.wrapBorder * 0.5), stapleZ);
      animGroup.add(st);
    }
  }
  for (const sx of [-1, 1]) {
    for (const v of [-0.32, 0, 0.32]) {
      stapleIdx += 1;
      const st = makeMesh(`rear_staple_${stapleIdx}`, stapleGeo, matSteel, false);
      st.rotation.z = Math.PI * 0.5;
      st.position.set(sx * (L.canvasW * 0.5 - L.wrapBorder * 0.5), L.centerY + v * L.canvasH, stapleZ);
      animGroup.add(st);
    }
  }
  stapleGeo.dispose();

  // 5. Brass D-Ring Hangers, Braided Hanging Wire & Studio Authenticity Tag
  const hangY = L.centerY + L.canvasH * 0.20;
  const dPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.005 * S, 0.002 * S, 1, 2.5));
  const rRing = 0.012 * S;
  const dRingGeo = new THREE.TorusGeometry(rRing, 0.0028 * S, 8, 12);
  const hangAnchorX = innerW * 0.5 - L.barThick * 0.5;
  const hardwareZ = L.barZ - L.barDepth * 0.5 - 0.002 * S;

  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const plate = markNamedPart(makeMesh(`d_ring_plate_${tag}`, dPlateGeo, matBrass));
    plate.position.set(sx * hangAnchorX, hangY, hardwareZ);
    const ring = makeMesh(`d_ring_loop_${tag}`, dRingGeo, matBrass);
    ring.position.set(sx * (hangAnchorX - 0.012 * S), hangY, hardwareZ - 0.002 * S);
    animGroup.add(plate, ring);
  }
  dPlateGeo.dispose();
  dRingGeo.dispose();

  const wireAnchorX = hangAnchorX - 0.014 * S;
  const wirePeakY = hangY + 0.065 * S;
  const rWire = 0.0024 * S;
  const wireGeo = makeTaperedTube([
    [-wireAnchorX, hangY, hardwareZ - 0.002 * S],
    [-wireAnchorX * 0.5, hangY + 0.042 * S, hardwareZ - 0.005 * S],
    [0, wirePeakY, hardwareZ - 0.006 * S],
    [wireAnchorX * 0.5, hangY + 0.042 * S, hardwareZ - 0.005 * S],
    [wireAnchorX, hangY, hardwareZ - 0.002 * S]
  ], rWire, 14, 6);
  const wireMesh = markNamedPart(makeMesh('hanging_wire', wireGeo, matSteel, false));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // Rear Rubber Wall-Bumper Pads
  const rPad = 0.011 * S;
  const padGeo = makeLatheProfile([[0, 0], [rPad, 0], [rPad * 0.92, 0.006 * S], [0, 0.006 * S]], 10);
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const pad = makeMesh(`bumper_pad_${tag}`, padGeo, matRubber, false);
    pad.rotation.x = -Math.PI * 0.5;
    pad.position.set(sx * (L.canvasW * 0.5 - 0.032 * S), L.centerY - L.canvasH * 0.5 + 0.032 * S, -L.canvasD * 0.5);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // Studio Authenticity Label Card on Bottom-Right Stretcher Bar
  const labelW = Math.min(0.14 * S, innerW * 0.34);
  const labelH = L.barThick * 0.72;
  const labelCardGeo = makeRoundedBox(labelW, labelH, 0.003 * S, 0.001 * S, 1, 2.5);
  const labelCard = makeMesh('studio_label_card', labelCardGeo, matCanvas, false);
  labelCard.position.set(-innerW * 0.24, L.centerY - innerH * 0.5 + L.barThick * 0.5, L.barZ - L.barDepth * 0.5 - 0.0015 * S);
  animGroup.add(labelCard);
  labelCardGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_studio_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A4332';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3E2B1E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO. 04', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('HAND STRETCHED LINEN', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 96, roughness: 0.82, metalness: 0.01 });

  mountSurfaceDecal('studio_back_stamp', labelCard, matStampDecal, [labelW * 0.92, labelH * 0.88], {
    face: '-z',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 6. Optional Outer Hardwood Gallery Floater Frame (Structure Knob)
  if (hasFloaterFrame) {
    const fTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, L.floaterThick, L.floaterDepth, 0.006 * S, 2, 2.45));
    const fSideH = L.canvasH + 2 * L.floaterGap;
    const fSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.floaterThick, fSideH, L.floaterDepth, 0.006 * S, 2, 2.45));

    for (const [sy, tag] of [[1, 'top'], [-1, 'bot']]) {
      const rail = markNamedPart(makeMesh(`floater_rail_${tag}`, fTopBotGeo, matFloater));
      rail.position.set(0, L.centerY + sy * (L.outerH * 0.5 - L.floaterThick * 0.5), L.floaterZ);
      animGroup.add(rail);
    }
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
      const rail = markNamedPart(makeMesh(`floater_rail_${tag}`, fSideGeo, matFloater));
      rail.position.set(sx * (L.outerW * 0.5 - L.floaterThick * 0.5), L.centerY, L.floaterZ);
      animGroup.add(rail);
    }
    fTopBotGeo.dispose();
    fSideGeo.dispose();

    // Brass Corner Splines & Rear Mounting Cleats (physically bridge floater frame to stretcher bars)
    const splineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.008 * S, L.floaterDepth + 0.004 * S, 0.002 * S, 1, 2.6));
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.5));
    const cleatZ = -L.canvasD * 0.5 - 0.005 * S;

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const spline = makeMesh(`floater_spline_${tag}`, splineGeo, matBrass);
        spline.position.set(
          sx * (L.outerW * 0.5 - L.floaterThick * 0.45),
          L.centerY + sy * (L.outerH * 0.5 - L.floaterThick * 0.45),
          L.floaterZ
        );
        spline.rotation.z = sx * sy * Math.PI * 0.25;
        animGroup.add(spline);

        const cleat = makeMesh(`floater_cleat_${tag}`, cleatGeo, matBrass);
        cleat.position.set(
          sx * (L.canvasW * 0.5 + L.floaterGap * 0.4),
          L.centerY + sy * (L.canvasH * 0.34),
          cleatZ
        );
        animGroup.add(cleat);
      }
    }
    splineGeo.dispose();
    cleatGeo.dispose();
  }

  // 7. Optional Clip-On Brass Gallery Picture Light (Structure Knob + Night Mode Emissive)
  if (hasPictureLight) {
    const mountTopY = hasFloaterFrame ? L.outerH : L.canvasH;
    const clampDepth = (hasFloaterFrame ? L.floaterDepth : L.canvasD) + 0.016 * S;
    const clampZ = hasFloaterFrame ? L.floaterZ : 0;

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, clampDepth, 0.005 * S, 1, 2.5));
    const clampMesh = markNamedPart(makeMesh('picture_light_clamp', clampGeo, matBrass));
    clampMesh.position.set(0, mountTopY + 0.004 * S, clampZ);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const hoodY = mountTopY + 0.078 * S;
    const hoodZ = L.canvasD * 0.5 + 0.145 * S;
    const hoodLen = Math.min(L.canvasW * 0.46, 0.36 * S);
    const rHood = 0.021 * S;
    const rArm = 0.0055 * S;

    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
      const armX = sx * 0.036 * S;
      const armEndX = sx * (hoodLen * 0.28);
      const armGeo = makeTaperedTube([
        [armX, mountTopY + 0.006 * S, clampZ],
        [armX, mountTopY + 0.072 * S, clampZ + 0.010 * S],
        [armEndX, hoodY + 0.026 * S, hoodZ * 0.55],
        [armEndX, hoodY + 0.004 * S, hoodZ - rHood * 0.5]
      ], rArm, 14, 8);
      const arm = makeMesh(`picture_light_arm_${tag}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodGeo = makeLatheProfile([
      [0, -hoodLen * 0.5],
      [rHood * 0.92, -hoodLen * 0.5],
      [rHood, -hoodLen * 0.44],
      [rHood, hoodLen * 0.44],
      [rHood * 0.92, hoodLen * 0.5],
      [0, hoodLen * 0.5]
    ], 14);
    const hood = markNamedPart(makeMesh('picture_light_hood', hoodGeo, matBrass));
    hood.rotation.z = -Math.PI * 0.5;
    hood.position.set(0, hoodY, hoodZ);
    animGroup.add(hood);
    hoodGeo.dispose();

    const diffuserGeo = makeRoundedBox(hoodLen * 0.86, 0.008 * S, rHood * 0.82, 0.003 * S, 1, 2.4);
    const diffuser = markNamedPart(makeMesh('picture_light_diffuser', diffuserGeo, matLightEmissive, false));
    diffuser.position.set(0, hoodY - rHood * 0.82, hoodZ - rHood * 0.25);
    diffuser.rotation.x = 0.42;
    animGroup.add(diffuser);
    diffuserGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.outerTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, wirePeakY, -L.outerHalfD], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_stretched_canvas_frame',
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