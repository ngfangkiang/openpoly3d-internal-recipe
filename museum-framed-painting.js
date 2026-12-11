// Asset: museum_framed_painting | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator gilded museum framed oil painting with recessed mat, protective glazing,
// optional brass picture light, sculpted Baroque crest, curator plaque, and detailed rear stretcher.

export const meta = {
  id: 'museum_framed_painting',
  name: 'Museum Framed Painting',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['museum_display', 'wall_decor', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'painting', 'frame', 'art', 'gilded', 'curated', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush with gallery wall plane',
    top_stack: 'Top center rail anchor for gallery signage or security sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_baroque',
      options: ['gilded_baroque', 'mahogany_classic', 'obsidian_gallery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    hasPictureLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrnateCrest: {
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
      label: 'Gilded Baroque Masterpiece',
      values: {
        colorway: 'gilded_baroque',
        accentColor: '',
        frameWidth: 1.25,
        hasPictureLight: true,
        hasOrnateCrest: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimal Obsidian Study',
      values: {
        colorway: 'obsidian_gallery',
        accentColor: '',
        frameWidth: 0.90,
        hasPictureLight: false,
        hasOrnateCrest: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Royal Salon Canvas',
      values: {
        colorway: 'gilded_baroque',
        accentColor: '',
        frameWidth: 1.65,
        hasPictureLight: true,
        hasOrnateCrest: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'After-Hours Gallery Spotlight',
      values: {
        colorway: 'mahogany_classic',
        accentColor: '#FF9E2C',
        frameWidth: 1.30,
        hasPictureLight: true,
        hasOrnateCrest: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean Mahogany Exhibition',
      values: {
        colorway: 'mahogany_classic',
        accentColor: '#FFE082',
        frameWidth: 1.15,
        hasPictureLight: true,
        hasOrnateCrest: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine_pedestal',
    'museum_gallery_bench',
    'museum_marble_bust_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_baroque', 'mahogany_classic', 'obsidian_gallery'], 'gilded_baroque');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.90, 1.65, 1.25);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const hasOrnateCrest = options.hasOrnateCrest !== undefined ? Boolean(options.hasOrnateCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasPictureLight, hasOrnateCrest, nightMode, scale: S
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
    gilded_baroque: {
      frameWood: '#6E4726',
      gilding: '#D4A24C',
      hardware: '#C9963B',
      liner: '#F4ECDC',
      backWood: '#7D5A3C',
      glow: '#FFBF5E',
      title: 'HARBOR AT TWILIGHT',
      subtitle: 'OIL ON LINEN · C. 1884'
    },
    mahogany_classic: {
      frameWood: '#5A2D20',
      gilding: '#C89B4B',
      hardware: '#B8893A',
      liner: '#EFE6D5',
      backWood: '#6B4930',
      glow: '#FF9E2C',
      title: 'AUTUMN MEADOW',
      subtitle: 'ROYAL ARCHIVE · NO. 42'
    },
    obsidian_gallery: {
      frameWood: '#2E333B',
      gilding: '#B8C4D0',
      hardware: '#98A6B5',
      liner: '#F2F4F7',
      backWood: '#4A4F58',
      glow: '#FFE6A8',
      title: 'NOCTURNE STUDY IV',
      subtitle: 'MODERN WING · GALLERY B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_baroque;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = frameWidth * S;
  const frameH = frameW * 0.78;
  const frameD = 0.096 * S;
  const moldingW = 0.115 * S;
  const recessD = 0.056 * S;
  const innerW = frameW - moldingW * 2;
  const innerH = frameH - moldingW * 2;
  const filletBorder = 0.032 * S;
  const matBorder = 0.056 * S;
  const artW = Math.max(0.24 * S, innerW - (filletBorder + matBorder) * 2 + 0.008 * S);
  const artH = Math.max(0.20 * S, innerH - (filletBorder + matBorder) * 2 + 0.008 * S);
  const rHood = 0.028 * S;
  const rWire = 0.0045 * S;

  const L = strictLayout({
    S,
    frameW,
    frameH,
    frameD,
    moldingW,
    recessD,
    innerW,
    innerH,
    filletBorder,
    matBorder,
    artW,
    artH,
    rHood,
    rWire,
    hasPictureLight,
    hasOrnateCrest
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matFrameWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.frameWood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matGilding = makeMat('mat_frame_gilding', 'metal_hardware', {
    color: pal.gilding,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_liner_linen', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBackWood = makeMat('mat_back_wood', 'wood_natural', {
    color: pal.backWood,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matWire = makeMat('mat_hanging_wire', 'metal_hardware', {
    color: '#8E99A8',
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.85
  });
  const matBumper = makeMat('mat_wall_bumper', 'secondary_trim', {
    color: '#5A4A3A',
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matGlass = makeMat('mat_museum_glass', 'glass_clear', {
    color: '#DCEEF8',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_baroque;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frameWood);
    if (matByName.mat_frame_gilding) matByName.mat_frame_gilding.color.set(p.gilding);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_liner_linen) matByName.mat_liner_linen.color.set(p.liner);
    if (matByName.mat_back_wood) matByName.mat_back_wood.color.set(p.backWood);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.45);
    }
  });

  const matPaintingDecal = makeCanvasDecal('mat_painting_artwork', (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    if (colorway === 'mahogany_classic') {
      sky.addColorStop(0, '#2B4C7E');
      sky.addColorStop(0.55, '#D98A4E');
      sky.addColorStop(1, '#F6CF86');
    } else if (colorway === 'obsidian_gallery') {
      sky.addColorStop(0, '#131D2E');
      sky.addColorStop(0.55, '#2A4B6C');
      sky.addColorStop(1, '#7BA3B8');
    } else {
      sky.addColorStop(0, '#1C315E');
      sky.addColorStop(0.52, '#3B6699');
      sky.addColorStop(1, '#E6A85C');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Swirling impasto sky clouds
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.32)';
    ctx.lineWidth = 7;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(w * (0.16 + i * 0.14), h * (0.18 + (i % 2) * 0.08), 26 + (i % 3) * 10, 0.2, Math.PI * 1.35);
      ctx.stroke();
    }

    // Golden moon / sun glow
    const sunX = w * 0.72;
    const sunY = h * 0.26;
    const halo = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 64);
    halo.addColorStop(0, '#FFF6CC');
    halo.addColorStop(0.4, 'rgba(255, 210, 110, 0.55)');
    halo.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7D6';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
    ctx.fill();

    // Distant mountain range
    ctx.fillStyle = colorway === 'mahogany_classic' ? '#4C5A6E' : '#263B59';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.lineTo(w * 0.18, h * 0.44);
    ctx.lineTo(w * 0.36, h * 0.54);
    ctx.lineTo(w * 0.56, h * 0.39);
    ctx.lineTo(w * 0.78, h * 0.51);
    ctx.lineTo(w, h * 0.45);
    ctx.lineTo(w, h * 0.64);
    ctx.closePath();
    ctx.fill();

    // Water harbor plane
    const water = ctx.createLinearGradient(0, h * 0.60, 0, h);
    water.addColorStop(0, '#27476B');
    water.addColorStop(0.55, '#1B3452');
    water.addColorStop(1, '#14263C');
    ctx.fillStyle = water;
    ctx.fillRect(0, h * 0.60, w, h * 0.40);

    // Golden reflection ripples on water
    ctx.fillStyle = 'rgba(255, 214, 128, 0.58)';
    for (let r = 0; r < 11; r++) {
      const rw = 44 - r * 2.8;
      const ry = h * 0.63 + r * 11;
      const rx = sunX - rw * 0.5 + Math.sin(r * 1.4) * 8;
      ctx.fillRect(rx, ry, Math.max(10, rw), 4.5);
    }

    // Sailboat silhouette on harbor
    ctx.fillStyle = '#2B1F19';
    ctx.beginPath();
    ctx.moveTo(w * 0.42, h * 0.68);
    ctx.lineTo(w * 0.54, h * 0.68);
    ctx.lineTo(w * 0.51, h * 0.72);
    ctx.lineTo(w * 0.44, h * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#F2E4C8';
    ctx.beginPath();
    ctx.moveTo(w * 0.48, h * 0.52);
    ctx.lineTo(w * 0.53, h * 0.67);
    ctx.lineTo(w * 0.48, h * 0.67);
    ctx.closePath();
    ctx.fill();

    // Foreground headland & cypress silhouettes
    ctx.fillStyle = '#1E2D24';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.64);
    ctx.quadraticCurveTo(w * 0.16, h * 0.68, w * 0.30, h);
    ctx.closePath();
    ctx.fill();
    for (const [cx, ch] of [[w * 0.10, h * 0.34], [w * 0.17, h * 0.28]]) {
      ctx.fillStyle = '#16241B';
      ctx.beginPath();
      ctx.ellipse(cx, h * 0.72 - ch * 0.4, 13, ch * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle canvas weave & warm museum varnish vignette
    ctx.strokeStyle = 'rgba(20, 14, 10, 0.22)';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
  }, { width: 512, height: 384, roughness: 0.42, metalness: 0.04, transparent: false });

  const matPlaqueDecal = makeCanvasDecal('mat_curator_plaque', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#D4A854');
    grad.addColorStop(0.5, '#E8C574');
    grad.addColorStop(1, '#B38436');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#4A3214';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#2B1B0A';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pal.title, w * 0.5, h * 0.38, w - 28);
    ctx.font = '13px Georgia, serif';
    ctx.fillText(pal.subtitle, w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42, transparent: false });

  // 1. Primary outer frame housing with true hollow recessed cavity
  const outerFrameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.moldingW, L.recessD, 0.014 * S, { upAxis: '+z' });
  const outerFrame = markNamedPart(makeMesh('painting_outer_frame', outerFrameGeo, matFrameWood));
  outerFrame.position.set(0, L.frameH * 0.5, 0);
  animGroup.add(outerFrame);
  outerFrameGeo.dispose();

  // 2. Stepped gilded inner fillet seated inside outer frame recess
  const filletW = L.innerW + 0.004 * S;
  const filletH = L.innerH + 0.004 * S;
  const filletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(filletW, filletH, 0.036 * S, L.filletBorder, 0.026 * S, 0.008 * S, { upAxis: '+z' }));
  const innerFillet = markNamedPart(makeMesh('painting_inner_fillet', filletGeo, matGilding));
  innerFillet.position.set(0, L.frameH * 0.5, 0.012 * S);
  animGroup.add(innerFillet);
  filletGeo.dispose();

  // 3. Recessed cream linen museum mat inside the gilded fillet
  const matPanelW = L.innerW - L.filletBorder * 2 + 0.006 * S;
  const matPanelH = L.innerH - L.filletBorder * 2 + 0.006 * S;
  const linenGeo = makeRecessedPanel(matPanelW, matPanelH, 0.022 * S, L.matBorder, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const linenMatMesh = markNamedPart(makeMesh('painting_linen_mat', linenGeo, matLiner));
  linenMatMesh.position.set(0, L.frameH * 0.5, 0.004 * S);
  animGroup.add(linenMatMesh);
  linenGeo.dispose();

  // 4. Stretched canvas backing panel + unobstructed 512px oil painting decal
  const canvasGeo = makeRoundedBox(L.artW + 0.010 * S, L.artH + 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const canvasPanel = markNamedPart(makeMesh('painting_canvas_panel', canvasGeo, matLiner));
  canvasPanel.position.set(0, L.frameH * 0.5, 0.0);
  animGroup.add(canvasPanel);
  canvasGeo.dispose();

  mountSurfaceDecal('painting_artwork_decal', canvasPanel, matPaintingDecal, [L.artW, L.artH], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Low-reflection protective museum glazing pane
  const glassGeo = makeRoundedBox(matPanelW - 0.008 * S, matPanelH - 0.008 * S, 0.004 * S, 0.001 * S, 1, 2.8);
  const glassPane = markNamedPart(makeMesh('painting_glazing_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.frameH * 0.5, 0.024 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 6. Sculpted stepped outer gilded trim beads (zero corner overlap)
  const beadThick = 0.026 * S;
  const beadDepth = 0.024 * S;
  const hBeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.016 * S, beadThick, beadDepth, 0.008 * S, 2, smoothVal));
  const topBead = makeMesh('frame_outer_bead_t', hBeadGeo, matGilding);
  topBead.position.set(0, L.frameH - beadThick * 0.35, L.frameD * 0.5 - beadDepth * 0.30);
  const botBead = makeMesh('frame_outer_bead_b', hBeadGeo, matGilding);
  botBead.position.set(0, beadThick * 0.35, L.frameD * 0.5 - beadDepth * 0.30);
  animGroup.add(topBead, botBead);
  hBeadGeo.dispose();

  const vBeadH = L.frameH - beadThick * 1.45;
  const vBeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(beadThick, vBeadH, beadDepth, 0.008 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const sideBead = makeMesh(`frame_outer_bead_${sx > 0 ? 'l' : 'r'}`, vBeadGeo, matGilding);
    sideBead.position.set(sx * (L.frameW * 0.5 - beadThick * 0.35), L.frameH * 0.5, L.frameD * 0.5 - beadDepth * 0.30);
    animGroup.add(sideBead);
  }
  vBeadGeo.dispose();

  // 7. Beveled gilded corner miter caps on all 4 corners
  const cornerPts = [
    [-0.044 * S, -0.044 * S],
    [0.044 * S, -0.044 * S],
    [0.044 * S, 0.044 * S],
    [-0.044 * S, 0.044 * S]
  ];
  const cornerCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const [cx, cy, tag] of [
    [-L.frameW * 0.5 + 0.048 * S, L.frameH - 0.048 * S, 'tr'],
    [L.frameW * 0.5 - 0.048 * S, L.frameH - 0.048 * S, 'tl'],
    [-L.frameW * 0.5 + 0.048 * S, 0.048 * S, 'br'],
    [L.frameW * 0.5 - 0.048 * S, 0.048 * S, 'bl']
  ]) {
    const cap = makeMesh(`frame_corner_cap_${tag}`, cornerCapGeo, matGilding);
    cap.position.set(cx, cy, L.frameD * 0.5 + 0.002 * S);
    animGroup.add(cap);
  }
  cornerCapGeo.dispose();

  // 8. Bottom-center engraved brass curator plaque proud of lower molding
  const plaqueW = Math.min(0.28 * S, L.frameW * 0.30);
  const plaqueH = 0.064 * S;
  const plaqueD = 0.016 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.005 * S, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('museum_curator_plaque', plaqueGeo, matHardware));
  plaqueMesh.position.set(0, L.moldingW * 0.54, L.frameD * 0.5 + plaqueD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('museum_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 9. Detailed back-3/4 museum construction (dust cover, stretcher crossbars, corner keys, D-rings, hanging wire, bumpers)
  const dustGeo = makeRecessedPanel(L.frameW - 0.048 * S, L.frameH - 0.048 * S, 0.016 * S, 0.048 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const dustCover = markNamedPart(makeMesh('frame_back_dustcover', dustGeo, matBackWood));
  dustCover.rotation.y = Math.PI;
  dustCover.position.set(0, L.frameH * 0.5, -L.frameD * 0.5 - 0.004 * S);
  animGroup.add(dustCover);
  dustGeo.dispose();

  const barVGeo = makeRoundedBox(0.036 * S, L.frameH - 0.14 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const barV = makeMesh('frame_stretcher_bar_v', barVGeo, matFrameWood);
  barV.position.set(0, L.frameH * 0.5, -L.frameD * 0.5 - 0.012 * S);
  const barHGeo = makeRoundedBox(L.frameW - 0.14 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const barH = makeMesh('frame_stretcher_bar_h', barHGeo, matFrameWood);
  barH.position.set(0, L.frameH * 0.5, -L.frameD * 0.5 - 0.019 * S);
  animGroup.add(barV, barH);
  barVGeo.dispose();
  barHGeo.dispose();

  const keyGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  for (const [ki, kx, ky, krz] of [
    [1, -L.frameW * 0.5 + 0.10 * S, L.frameH - 0.10 * S, 0.78],
    [2, L.frameW * 0.5 - 0.10 * S, L.frameH - 0.10 * S, -0.78],
    [3, -L.frameW * 0.5 + 0.10 * S, 0.10 * S, -0.78],
    [4, L.frameW * 0.5 - 0.10 * S, 0.10 * S, 0.78]
  ]) {
    const keyMesh = makeMesh(`frame_corner_key_${ki}`, keyGeo, matFrameWood);
    keyMesh.position.set(kx, ky, -L.frameD * 0.5 - 0.012 * S);
    keyMesh.rotation.z = krz;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const dRingY = L.frameH * 0.72;
  const dRingX = L.frameW * 0.5 - 0.068 * S;
  const dRingZ = -L.frameD * 0.5 - 0.016 * S;
  const strapGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12);
  const bumperGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.010 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`frame_dring_strap_${tag}`, strapGeo, matHardware);
    strap.position.set(sx * dRingX, dRingY, -L.frameD * 0.5 - 0.009 * S);
    const ring = makeMesh(`frame_dring_${tag}`, ringGeo, matHardware);
    ring.position.set(sx * (dRingX - 0.012 * S), dRingY, dRingZ);
    const bumper = makeMesh(`frame_wall_bumper_${tag}`, bumperGeo, matBumper);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(sx * (L.frameW * 0.5 - 0.055 * S), 0.055 * S, -L.frameD * 0.5 - 0.005 * S);
    animGroup.add(strap, ring, bumper);
  }
  strapGeo.dispose();
  ringGeo.dispose();
  bumperGeo.dispose();

  const wirePts = [
    [-dRingX + 0.012 * S, dRingY, dRingZ],
    [-dRingX * 0.45, dRingY + 0.052 * S, dRingZ - 0.006 * S],
    [0, dRingY + 0.072 * S, dRingZ - 0.008 * S],
    [dRingX * 0.45, dRingY + 0.052 * S, dRingZ - 0.006 * S],
    [dRingX - 0.012 * S, dRingY, dRingZ]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 14, 6);
  const wireMesh = markNamedPart(makeMesh('frame_hanging_wire', wireGeo, matWire));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // 10. Optional Baroque top cartouche crest & corner scrollwork flourishes
  if (L.hasOrnateCrest) {
    const crestPts = [
      [-0.14 * S, -0.02 * S],
      [-0.17 * S, 0.03 * S],
      [-0.11 * S, 0.085 * S],
      [0, 0.115 * S],
      [0.11 * S, 0.085 * S],
      [0.17 * S, 0.03 * S],
      [0.14 * S, -0.02 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.030 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const crestMesh = markNamedPart(makeMesh('frame_top_crest_shield', crestGeo, matGilding));
    crestMesh.position.set(0, L.frameH - 0.006 * S, 0.014 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0.006 * S],
      [0.014 * S, 0.024 * S],
      [0.022 * S, 0.044 * S],
      [0.009 * S, 0.064 * S],
      [0, 0.072 * S]
    ], 10);
    const finial = makeMesh('frame_top_crest_finial', finialGeo, matGilding);
    finial.position.set(0, L.frameH + 0.098 * S, 0.016 * S);
    animGroup.add(finial);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
      const scrollPts = [
        [sx * 0.12 * S, L.frameH + 0.018 * S, 0.022 * S],
        [sx * 0.22 * S, L.frameH + 0.044 * S, 0.026 * S],
        [sx * 0.30 * S, L.frameH + 0.012 * S, 0.022 * S],
        [sx * 0.36 * S, L.frameH - 0.004 * S, 0.018 * S]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.016 * S, 0.013 * S, 0.010 * S, 0.007 * S], 10, 6, {
        profile: 'd_trim', normalHint: [0, 0, 1]
      });
      const scroll = makeMesh(`frame_top_crest_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matGilding);
      animGroup.add(scroll);
      scrollGeo.dispose();
    }

    const rosettePts = [
      [-0.028 * S, -0.028 * S],
      [0, -0.038 * S],
      [0.028 * S, -0.028 * S],
      [0.038 * S, 0],
      [0.028 * S, 0.028 * S],
      [0, 0.038 * S],
      [-0.028 * S, 0.028 * S],
      [-0.038 * S, 0]
    ];
    const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rosettePts, 0.014 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [rx, ry, tag] of [
      [-L.frameW * 0.5 + 0.048 * S, L.frameH - 0.048 * S, 'tr'],
      [L.frameW * 0.5 - 0.048 * S, L.frameH - 0.048 * S, 'tl'],
      [-L.frameW * 0.5 + 0.048 * S, 0.048 * S, 'br'],
      [L.frameW * 0.5 - 0.048 * S, 0.048 * S, 'bl']
    ]) {
      const ros = makeMesh(`frame_corner_flourish_${tag}`, rosetteGeo, matHardware);
      ros.position.set(rx, ry, L.frameD * 0.5 + 0.018 * S);
      const stud = makeMesh(`frame_corner_stud_${tag}`, studGeo, matGilding);
      stud.position.set(rx, ry, L.frameD * 0.5 + 0.027 * S);
      animGroup.add(ros, stud);
    }
    rosetteGeo.dispose();
    studGeo.dispose();
  }

  // 11. Optional brass museum picture light arching cleanly above & in front of top rail/crest
  if (L.hasPictureLight) {
    const hoodW = Math.min(0.46 * S, L.frameW * 0.42);
    const armSpanX = Math.min(0.22 * S, hoodW * 0.42);
    const hoodY = L.frameH + 0.135 * S;
    const hoodZ = 0.255 * S;

    const mountBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(armSpanX * 2 + 0.09 * S, 0.056 * S, 0.030 * S, 0.008 * S, 2, 2.5));
    const mountBase = markNamedPart(makeMesh('picture_light_base', mountBaseGeo, matHardware));
    mountBase.position.set(0, L.frameH - 0.036 * S, -L.frameD * 0.28);
    animGroup.add(mountBase);
    mountBaseGeo.dispose();

    for (const sx of [-1, 1]) {
      const armPts = [
        [sx * armSpanX, L.frameH - 0.026 * S, -L.frameD * 0.24],
        [sx * armSpanX, L.frameH + 0.115 * S, -0.010 * S],
        [sx * armSpanX, L.frameH + 0.175 * S, 0.135 * S],
        [sx * armSpanX, hoodY + 0.008 * S, hoodZ - 0.010 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.0085 * S, 0.008 * S], 12, 8);
      const armMesh = makeMesh(`picture_light_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matHardware);
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    const hoodGeo = makeLatheProfile([
      [0, -hoodW * 0.5],
      [L.rHood * 0.82, -hoodW * 0.5],
      [L.rHood, -hoodW * 0.44],
      [L.rHood, hoodW * 0.44],
      [L.rHood * 0.82, hoodW * 0.5],
      [0, hoodW * 0.5]
    ], 12);
    const hoodMesh = markNamedPart(makeMesh('picture_light_hood', hoodGeo, matHardware));
    hoodMesh.rotation.z = Math.PI * 0.5;
    hoodMesh.position.set(0, hoodY, hoodZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const capGeo = new THREE.SphereGeometry(L.rHood * 0.55, 8, 6);
    for (const sx of [-1, 1]) {
      const endCap = makeMesh(`picture_light_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matGilding);
      endCap.position.set(sx * (hoodW * 0.5 + 0.004 * S), hoodY, hoodZ);
      animGroup.add(endCap);
    }
    capGeo.dispose();

    const bulbGeo = makeRoundedBox(hoodW * 0.82, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6);
    const bulbMesh = markNamedPart(makeMesh('picture_light_bulb_strip', bulbGeo, matLampGlow, false));
    bulbMesh.position.set(0, hoodY - L.rHood * 0.82, hoodZ - 0.004 * S);
    bulbMesh.rotation.x = 0.28;
    animGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.frameH * 0.5, -L.frameD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.frameH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_painting_frame',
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