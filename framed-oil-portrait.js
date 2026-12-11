// Asset: framed_oil_portrait | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Sculpted baroque gallery frame, procedural 512x640 oil portrait, optional brass picture light & curator plaque.
// Pivot: wall-back (+Z outward) | Archetype: ergonomic_furniture | Rig: static_diorama

export const meta = {
  id: 'framed_oil_portrait',
  name: 'Framed Oil Portrait',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'gallery_artwork', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['portrait', 'painting', 'oil_painting', 'frame', 'museum', 'gallery', 'art', 'wall_decor', 'royal_curator_gilded'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor centered on the portrait backplane (+Z outward)',
    plaque_anchor: 'Lower display anchor below the portrait frame for curator signage or gallery tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'baroque_gold',
      options: ['baroque_gold', 'mahogany_curator', 'ebony_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.06,
      step: 0.06
    },
    hasPictureLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCuratorPlaque: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Baroque Gilded Portrait',
      values: { colorway: 'baroque_gold', accentColor: '', frameWidth: 0.78, hasPictureLight: true, hasCuratorPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Portrait',
      values: { colorway: 'mahogany_curator', accentColor: '', frameWidth: 0.58, hasPictureLight: false, hasCuratorPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Masterwork',
      values: { colorway: 'baroque_gold', accentColor: '', frameWidth: 1.06, hasPictureLight: true, hasCuratorPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Spotlight',
      values: { colorway: 'ebony_silver', accentColor: '#FF9E2C', frameWidth: 0.84, hasPictureLight: true, hasCuratorPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mahogany Salon Portrait',
      values: { colorway: 'mahogany_curator', accentColor: '#FFD166', frameWidth: 0.90, hasPictureLight: false, hasCuratorPlaque: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gilded_display_pedestal',
    'gallery_bench_tufted',
    'museum_glass_vitrine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['baroque_gold', 'mahogany_curator', 'ebony_silver'], 'baroque_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.58, 1.06, 0.78);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const hasCuratorPlaque = options.hasCuratorPlaque !== undefined ? Boolean(options.hasCuratorPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasPictureLight, hasCuratorPlaque, nightMode, scale: scaleVal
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
    baroque_gold: {
      wood: '#6D4325',
      gilt: '#D6A449',
      liner: '#EFE2C6',
      brass: '#C9973E',
      backWood: '#52341F',
      dustPaper: '#3B312A',
      backdropTop: '#1E332B',
      backdropBot: '#0F1B17',
      cloak: '#8F2432',
      glow: '#FFAE42'
    },
    mahogany_curator: {
      wood: '#4E261B',
      gilt: '#C89643',
      liner: '#E6D6B8',
      brass: '#B88735',
      backWood: '#3D2218',
      dustPaper: '#322923',
      backdropTop: '#29223A',
      backdropBot: '#141020',
      cloak: '#244A7C',
      glow: '#FFB85C'
    },
    ebony_silver: {
      wood: '#2A2D34',
      gilt: '#B8C4D0',
      liner: '#DCE2E8',
      brass: '#9AA7B5',
      backWood: '#23262C',
      dustPaper: '#202328',
      backdropTop: '#24303C',
      backdropBot: '#10161D',
      cloak: '#2F5C4A',
      glow: '#FFE4A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.baroque_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = frameWidth * S;
  const frameH = frameW * 1.26;
  const frameD = 0.068 * S;
  const borderW = clamp(frameW * 0.125, 0.072 * S, 0.125 * S, 0.096 * S);
  const recessD = frameD * 0.64;
  const innerW = frameW - borderW * 1.88;
  const innerH = frameH - borderW * 1.88;
  const linerD = 0.028 * S;
  const linerBorder = 0.024 * S;
  const canvasW = innerW - linerBorder * 1.85;
  const canvasH = innerH - linerBorder * 1.85;
  const backThick = 0.014 * S;
  const frameFrontZ = backThick + frameD;
  const canvasFrontZ = backThick + frameD - recessD + 0.018 * S;
  const lampW = Math.min(frameW * 0.56, 0.46 * S);
  const lampY = frameH * 0.5 + 0.088 * S;
  const lampZ = frameFrontZ + 0.135 * S;
  const plaqueW = Math.min(frameW * 0.46, 0.36 * S);
  const plaqueH = 0.074 * S;
  const plaqueY = -frameH * 0.5 - 0.068 * S;

  const L = strictLayout({
    S, frameW, frameH, frameD, borderW, recessD,
    innerW, innerH, linerD, linerBorder, canvasW, canvasH,
    backThick, frameFrontZ, canvasFrontZ,
    lampW, lampY, lampZ, plaqueW, plaqueH, plaqueY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matGilt = makeMat('mat_frame_gilt', 'metal_hardware', {
    color: pal.gilt, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_frame_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBackWood = makeMat('mat_back_wood', 'wood_natural', {
    color: pal.backWood, roughness: 0.80, metalness: 0.02
  });
  const matDustPaper = makeMat('mat_dust_paper', 'secondary_trim', {
    color: pal.dustPaper, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCanvasBase = makeMat('mat_canvas_base', 'primary_surface', {
    color: '#2A231E', roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlazeGlass = makeMat('mat_glaze_glass', 'glass_clear', {
    color: '#E8F4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.14, depthWrite: false, side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.baroque_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_gilt) matByName.mat_frame_gilt.color.set(p.gilt);
    if (matByName.mat_frame_liner) matByName.mat_frame_liner.color.set(p.liner);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_back_wood) matByName.mat_back_wood.color.set(p.backWood);
    if (matByName.mat_dust_paper) matByName.mat_dust_paper.color.set(p.dustPaper);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.65);
    }
  });

  // --- Primary: Outer Sculpted Frame & Inner Gilded Liner ---
  const outerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW, L.frameH, L.frameD, L.borderW, L.recessD, 0.016 * S, { upAxis: '+z' }
  ));
  const outerFrame = markNamedPart(makeMesh('portrait_outer_frame', outerGeo, matGilt));
  outerFrame.position.set(0, 0, L.backThick + L.frameD * 0.5);
  animGroup.add(outerFrame);
  outerGeo.dispose();

  const innerRailGeo = makeRecessedPanel(
    L.frameW - 0.024 * S, L.frameH - 0.024 * S, 0.018 * S, L.borderW * 0.52, 0.012 * S, 0.006 * S, { upAxis: '+z' }
  );
  const innerWoodInlay = markNamedPart(makeMesh('portrait_wood_inlay', innerRailGeo, matWood));
  innerWoodInlay.position.set(0, 0, L.frameFrontZ - 0.002 * S);
  animGroup.add(innerWoodInlay);
  innerRailGeo.dispose();

  const linerGeo = makeRecessedPanel(
    L.innerW, L.innerH, L.linerD, L.linerBorder, L.linerD * 0.72, 0.007 * S, { upAxis: '+z' }
  );
  const innerLiner = markNamedPart(makeMesh('portrait_inner_liner', linerGeo, matLiner));
  innerLiner.position.set(0, 0, L.backThick + L.frameD - L.recessD + L.linerD * 0.5 + 0.002 * S);
  animGroup.add(innerLiner);
  linerGeo.dispose();

  // --- Oil Canvas Panel & Procedural 512x640 Oil Portrait ---
  const canvasGeo = makeRoundedBox(L.canvasW, L.canvasH, 0.016 * S, 0.003 * S, 1, 2.4);
  const canvasMesh = markNamedPart(makeMesh('portrait_canvas_panel', canvasGeo, matCanvasBase));
  canvasMesh.position.set(0, 0, L.canvasFrontZ - 0.008 * S);
  animGroup.add(canvasMesh);
  canvasGeo.dispose();

  const matPortraitDecal = makeCanvasDecal('mat_portrait_artwork', (ctx2d, w, h) => {
    const bgGrad = ctx2d.createRadialGradient(w * 0.48, h * 0.36, w * 0.06, w * 0.5, h * 0.45, h * 0.65);
    bgGrad.addColorStop(0, pal.backdropTop);
    bgGrad.addColorStop(1, pal.backdropBot);
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle painterly oil canvas weave & impasto brush dabs
    ctx2d.strokeStyle = 'rgba(255, 240, 210, 0.04)';
    ctx2d.lineWidth = 2;
    for (let y = 8; y < h; y += 12) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    for (let i = 0; i < 42; i++) {
      const bx = ((i * 73) % w);
      const by = ((i * 97) % h);
      ctx2d.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 170, 0.05)' : 'rgba(10, 12, 16, 0.08)';
      ctx2d.beginPath();
      ctx2d.ellipse(bx, by, 26, 9, (i % 5) * 0.35, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Distant warm candlelit halo behind sitter
    const halo = ctx2d.createRadialGradient(w * 0.49, h * 0.37, 10, w * 0.49, h * 0.37, w * 0.34);
    halo.addColorStop(0, 'rgba(244, 198, 122, 0.32)');
    halo.addColorStop(0.6, 'rgba(196, 132, 68, 0.12)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx2d.fillStyle = halo;
    ctx2d.fillRect(0, 0, w, h);

    // Regal velvet shoulders & embroidered mantle
    const cloakGrad = ctx2d.createLinearGradient(w * 0.15, h * 0.62, w * 0.85, h * 1.0);
    cloakGrad.addColorStop(0, pal.cloak);
    cloakGrad.addColorStop(1, '#1A0E12');
    ctx2d.fillStyle = cloakGrad;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.06, h);
    ctx2d.quadraticCurveTo(w * 0.14, h * 0.65, w * 0.38, h * 0.59);
    ctx2d.lineTo(w * 0.62, h * 0.59);
    ctx2d.quadraticCurveTo(w * 0.86, h * 0.65, w * 0.94, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Gold brocade sash & collar trim
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.63);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.78, w * 0.72, h * 0.63);
    ctx2d.stroke();

    // Lace jabot / cravat
    ctx2d.fillStyle = '#F3E8D2';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.39, h * 0.72, w * 0.50, h * 0.77);
    ctx2d.quadraticCurveTo(w * 0.61, h * 0.72, w * 0.58, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();

    // Golden order medallion
    ctx2d.fillStyle = '#E5B44B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.68, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.68, 9, 0, Math.PI * 2);
    ctx2d.fill();

    // Neck & Rembrandt-lit face
    ctx2d.fillStyle = '#CFA07E';
    ctx2d.fillRect(w * 0.44, h * 0.48, w * 0.12, h * 0.10);

    // Powdered baroque curls behind face
    ctx2d.fillStyle = '#C9BFA9';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.34, h * 0.41, 44, 72, 0.18, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.66, h * 0.41, 44, 72, -0.18, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.50, h * 0.27, 88, 56, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Face oval with warm chiaroscuro lighting
    const skinGrad = ctx2d.createRadialGradient(w * 0.45, h * 0.36, 12, w * 0.50, h * 0.40, 96);
    skinGrad.addColorStop(0, '#FAD7BA');
    skinGrad.addColorStop(0.65, '#DFA883');
    skinGrad.addColorStop(1, '#9E684A');
    ctx2d.fillStyle = skinGrad;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.50, h * 0.40, 74, 94, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Velvet noble beret & golden feather plume
    ctx2d.fillStyle = '#2B1B22';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.52, h * 0.23, 98, 42, -0.14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6BA58';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.26);
    ctx2d.quadraticCurveTo(w * 0.52, h * 0.19, w * 0.70, h * 0.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.64, h * 0.21);
    ctx2d.quadraticCurveTo(w * 0.80, h * 0.10, w * 0.86, h * 0.24);
    ctx2d.quadraticCurveTo(w * 0.74, h * 0.22, w * 0.64, h * 0.21);
    ctx2d.fill();

    // Expressive eyes, brows, nose & composed smile
    ctx2d.strokeStyle = '#5C3B28';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.39, h * 0.35);
    ctx2d.quadraticCurveTo(w * 0.43, h * 0.33, w * 0.47, h * 0.35);
    ctx2d.moveTo(w * 0.53, h * 0.35);
    ctx2d.quadraticCurveTo(w * 0.57, h * 0.33, w * 0.61, h * 0.35);
    ctx2d.stroke();

    for (const ex of [w * 0.43, w * 0.57]) {
      ctx2d.fillStyle = '#F4EFE6';
      ctx2d.beginPath();
      ctx2d.ellipse(ex, h * 0.385, 13, 8, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2B211B';
      ctx2d.beginPath();
      ctx2d.arc(ex, h * 0.385, 6.5, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(ex - 2.5, h * 0.380, 2.2, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Rosy cheek glaze
    ctx2d.fillStyle = 'rgba(218, 108, 96, 0.22)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.41, h * 0.43, 16, 10, 0, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.59, h * 0.43, 16, 10, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Nose shadow & lips
    ctx2d.strokeStyle = 'rgba(122, 74, 48, 0.55)';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.38);
    ctx2d.lineTo(w * 0.49, h * 0.44);
    ctx2d.lineTo(w * 0.52, h * 0.445);
    ctx2d.stroke();

    ctx2d.fillStyle = '#A84846';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.50, h * 0.485, 16, 6.5, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Museum varnish edge vignette & subtle signature
    const vig = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, h * 0.64);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(18, 11, 6, 0.42)');
    ctx2d.fillStyle = vig;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(225, 190, 125, 0.55)';
    ctx2d.font = 'italic 16px Georgia, serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('A. V. 1784', w - 22, h - 18, 120);
  }, { width: 512, height: 640, transparent: false, roughness: 0.46, metalness: 0.03 });

  mountSurfaceDecal('portrait_oil_artwork', canvasMesh, matPortraitDecal, [L.canvasW * 0.96, L.canvasH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Protective museum anti-glare glass seated cleanly inside the inner liner rabbet
  const glassGeo = makeRoundedBox(L.canvasW * 0.98, L.canvasH * 0.98, 0.004 * S, 0.001 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('portrait_glaze_glass', glassGeo, matGlazeGlass, false));
  glassMesh.position.set(0, 0, L.canvasFrontZ + 0.015 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // --- Secondary & Tertiary: Baroque Corner Cartouches, Rosettes & Mid-Rail Crests ---
  const cornerPts = [
    [-0.048 * S, 0.048 * S], [0.022 * S, 0.048 * S], [0.048 * S, 0.018 * S],
    [0.014 * S, 0.006 * S], [0.006 * S, -0.014 * S], [0.018 * S, -0.048 * S],
    [-0.048 * S, -0.022 * S]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.006 * S], [0.013 * S, 0.013 * S], [0, 0.015 * S]
  ], 10);

  for (const [cx, cy, tag, rotZ] of [
    [-1, 1, 'tl', 0],
    [1, 1, 'tr', -Math.PI * 0.5],
    [1, -1, 'br', Math.PI],
    [-1, -1, 'bl', Math.PI * 0.5]
  ]) {
    const px = cx * (L.frameW * 0.5 - L.borderW * 0.44);
    const py = cy * (L.frameH * 0.5 - L.borderW * 0.44);
    const cartouche = makeMesh(`frame_corner_${tag}`, cornerGeo, matGilt);
    cartouche.position.set(px, py, L.frameFrontZ + 0.008 * S);
    cartouche.rotation.z = rotZ;
    animGroup.add(cartouche);

    const rosette = makeMesh(`frame_rosette_${tag}`, rosetteGeo, matBrass);
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(px, py, L.frameFrontZ + 0.016 * S);
    animGroup.add(rosette);
  }
  cornerGeo.dispose();
  rosetteGeo.dispose();

  const topCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.095 * S, -0.016 * S], [-0.058 * S, 0.024 * S], [0, 0.046 * S],
    [0.058 * S, 0.024 * S], [0.095 * S, -0.016 * S], [0.042 * S, -0.028 * S], [-0.042 * S, -0.028 * S]
  ], 0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }));
  const topCrest = markNamedPart(makeMesh('frame_crest_top', topCrestGeo, matGilt));
  topCrest.position.set(0, L.frameH * 0.5 + 0.006 * S, L.frameFrontZ + 0.006 * S);
  animGroup.add(topCrest);
  topCrestGeo.dispose();

  const railMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.052 * S, 0], [-0.024 * S, 0.020 * S], [0.024 * S, 0.020 * S],
    [0.052 * S, 0], [0.024 * S, -0.020 * S], [-0.024 * S, -0.020 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const botCrest = makeMesh('frame_crest_bot', railMedallionGeo, matGilt);
  botCrest.position.set(0, -L.frameH * 0.5 + L.borderW * 0.45, L.frameFrontZ + 0.007 * S);
  const leftCrest = makeMesh('frame_crest_left', railMedallionGeo, matGilt);
  leftCrest.rotation.z = Math.PI * 0.5;
  leftCrest.position.set(-L.frameW * 0.5 + L.borderW * 0.45, 0, L.frameFrontZ + 0.007 * S);
  const rightCrest = makeMesh('frame_crest_right', railMedallionGeo, matGilt);
  rightCrest.rotation.z = Math.PI * 0.5;
  rightCrest.position.set(L.frameW * 0.5 - L.borderW * 0.45, 0, L.frameFrontZ + 0.007 * S);
  animGroup.add(botCrest, leftCrest, rightCrest);
  railMedallionGeo.dispose();

  // --- Back 3/4 Museum Craftsmanship: Dust Cover, Stretcher Bars, Corner Keys & Hanging Wire ---
  const backPanelGeo = makeRoundedBox(L.frameW - 0.020 * S, L.frameH - 0.020 * S, L.backThick, 0.004 * S, 1, 2.4);
  const backPanel = markNamedPart(makeMesh('rear_dust_panel', backPanelGeo, matDustPaper));
  backPanel.position.set(0, 0, L.backThick * 0.5);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const crossBraceGeo = makeRoundedBox(0.036 * S, L.frameH - 0.14 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const crossBrace = markNamedPart(makeMesh('rear_cross_brace', crossBraceGeo, matBackWood));
  crossBrace.position.set(0, 0, 0.006 * S);
  animGroup.add(crossBrace);
  crossBraceGeo.dispose();

  const keyGeo = makeBeveledExtrude([
    [-0.022 * S, -0.008 * S], [0.022 * S, -0.008 * S], [0.012 * S, 0.018 * S], [-0.012 * S, 0.018 * S]
  ], 0.009 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (const [kx, ky, ktag] of [
    [-1, 1, 'tl'], [1, 1, 'tr'], [-1, -1, 'bl'], [1, -1, 'br']
  ]) {
    const keyMesh = makeMesh(`rear_corner_key_${ktag}`, keyGeo, matBackWood);
    keyMesh.position.set(kx * (L.frameW * 0.5 - 0.085 * S), ky * (L.frameH * 0.5 - 0.085 * S), 0.005 * S);
    keyMesh.rotation.z = kx * ky > 0 ? -Math.PI * 0.25 : Math.PI * 0.25;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const rDring = 0.016 * S;
  const dringGeo = new THREE.TorusGeometry(rDring, 0.004 * S, 6, 12);
  const wireY = L.frameH * 0.22;
  const wireX = L.frameW * 0.5 - 0.068 * S;
  for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
    const dring = makeMesh(`rear_dring_${tag}`, dringGeo, matBrass);
    dring.position.set(sgn * wireX, wireY, 0.005 * S);
    animGroup.add(dring);
  }
  dringGeo.dispose();

  const wireGeo = makeTaperedTube(
    [[-wireX, wireY, 0.004 * S], [-wireX * 0.45, wireY + 0.075 * S, 0.003 * S], [0, wireY + 0.115 * S, 0.002 * S], [wireX * 0.45, wireY + 0.075 * S, 0.003 * S], [wireX, wireY, 0.004 * S]],
    0.0035 * S, 16, 6, { capEnds: true }
  );
  const hangWire = markNamedPart(makeMesh('rear_hang_wire', wireGeo, matBrass));
  animGroup.add(hangWire);
  wireGeo.dispose();

  const matArchiveLabel = makeCanvasDecal('mat_archive_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A4632';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL GALLERY ARCHIVE', w * 0.5, 42, w - 32);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('CAT. NO. MG-1784-09', w * 0.5, 76, w - 32);
    ctx2d.fillText('CONSERVATION VERIFIED', w * 0.5, 104, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.85, metalness: 0.0 });
  mountSurfaceDecal('rear_archive_label', backPanel, matArchiveLabel, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Structure Knob 1: Overhead Brass Gallery Picture Light ---
  if (hasPictureLight) {
    const lampBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW * 0.52, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const lampBack = markNamedPart(makeMesh('lamp_mount_plate', lampBackGeo, matBrass));
    lampBack.position.set(0, L.frameH * 0.5 - 0.036 * S, L.backThick + 0.011 * S);
    animGroup.add(lampBack);
    lampBackGeo.dispose();

    const armSpanX = L.lampW * 0.28;
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
      const ax = sgn * armSpanX;
      const armGeo = makeTaperedTube([
        [ax, L.frameH * 0.5 - 0.028 * S, L.backThick + 0.016 * S],
        [ax, L.frameH * 0.5 + 0.055 * S, L.backThick + 0.032 * S],
        [ax, L.lampY + 0.032 * S, L.frameFrontZ + 0.068 * S],
        [ax, L.lampY + 0.010 * S, L.lampZ - 0.014 * S]
      ], [0.0085 * S, 0.0075 * S, 0.007 * S, 0.007 * S], 16, 8, { capEnds: true });
      const armMesh = makeMesh(`lamp_arm_${tag}`, armGeo, matBrass);
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW, 0.036 * S, 0.048 * S, 0.012 * S, 2, 2.4));
    const lampHood = markNamedPart(makeMesh('lamp_reflector_hood', hoodGeo, matBrass));
    lampHood.position.set(0, L.lampY, L.lampZ);
    lampHood.rotation.x = 0.42;
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.010 * S, 0.022 * S], [0, 0.026 * S]
    ], 10);
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
      const cap = makeMesh(`lamp_finial_${tag}`, capGeo, matGilt);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sgn * (L.lampW * 0.5 - 0.004 * S), L.lampY, L.lampZ);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const bulbGeo = makeRoundedBox(L.lampW * 0.84, 0.012 * S, 0.016 * S, 0.005 * S, 1, 2.2);
    const lampBulb = markNamedPart(makeMesh('lamp_bulb_tube', bulbGeo, matLampGlow, false));
    lampBulb.position.set(0, L.lampY - 0.016 * S, L.lampZ - 0.008 * S);
    lampBulb.rotation.x = 0.42;
    animGroup.add(lampBulb);
    bulbGeo.dispose();
  }

  // --- Structure Knob 2: Lower Brass Museum Curator Plaque ---
  if (hasCuratorPlaque) {
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 2, 2.5));
    const plaqueFrame = markNamedPart(makeMesh('curator_plaque_frame', plaqueGeo, matBrass));
    plaqueFrame.position.set(0, L.plaqueY, L.backThick + 0.010 * S);
    animGroup.add(plaqueFrame);
    plaqueGeo.dispose();

    const studGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.007 * S, 0.014 * S], [0, 0.014 * S]
    ], 8);
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
      const stud = makeMesh(`plaque_stud_${tag}`, studGeo, matGilt);
      stud.rotation.x = Math.PI * 0.5;
      stud.position.set(sgn * (L.plaqueW * 0.42), L.plaqueY, L.backThick + 0.016 * S);
      animGroup.add(stud);
    }
    studGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_curator_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#261C12';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D6A449';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5DFAA';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LADY AURELIA · c. 1784', w * 0.5, 56, w - 44);
      ctx2d.fillStyle = '#C9A96E';
      ctx2d.font = '18px Georgia, serif';
      ctx2d.fillText('OIL ON LINEN · ROYAL COLLECTION', w * 0.5, 94, w - 44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.38 });

    mountSurfaceDecal('curator_plaque_text', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.86, L.plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('plaque_anchor', animGroup, [0, L.plaqueY, L.backThick + 0.020 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_portrait_frame',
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