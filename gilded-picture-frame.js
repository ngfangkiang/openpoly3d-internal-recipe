// Asset: gilded_picture_frame | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'gilded_picture_frame',
  name: 'Gilded Picture Frame',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'gallery_artwork', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'frame', 'gilded', 'painting', 'baroque', 'royal', 'wall_decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against gallery walls',
    top_stack: 'Top center frame crest mount for decorative sprigs or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'baroque_gold',
      options: ['baroque_gold', 'antique_bronze', 'ivory_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.76,
      max: 1.32,
      step: 0.04
    },
    hasPictureLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassPlaque: {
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
      label: 'Baroque Gold Portrait',
      values: { colorway: 'baroque_gold', accentColor: '', frameWidth: 0.92, frameHeight: 1.12, hasPictureLight: true, hasBrassPlaque: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Ivory Frame',
      values: { colorway: 'ivory_gilt', accentColor: '', frameWidth: 0.72, frameHeight: 0.84, hasPictureLight: false, hasBrassPlaque: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Landscape Masterpiece',
      values: { colorway: 'baroque_gold', accentColor: '', frameWidth: 1.24, frameHeight: 0.96, hasPictureLight: true, hasBrassPlaque: true, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Gallery Spotlight',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', frameWidth: 0.96, frameHeight: 1.16, hasPictureLight: true, hasBrassPlaque: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Royal Ivory Portrait',
      values: { colorway: 'ivory_gilt', accentColor: '#FFD166', frameWidth: 0.80, frameHeight: 1.28, hasPictureLight: false, hasBrassPlaque: true, nightMode: false }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'marble_display_pedestal',
    'glass_vitrine_cabinet',
    'gallery_bench_tufted'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['baroque_gold', 'antique_bronze', 'ivory_gilt'], 'baroque_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.72, 1.24, 0.92);
  const frameHeight = clamp(options.frameHeight, 0.76, 1.32, 1.12);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const hasBrassPlaque = options.hasBrassPlaque !== undefined ? Boolean(options.hasBrassPlaque) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, frameWidth, frameHeight, hasPictureLight, hasBrassPlaque, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    baroque_gold:   { gold: '#D4A24C', bright: '#ECC266', velvet: '#6B222C', wood: '#5A3822', metal: '#8F6A32', glow: '#FFAD42', gem: '#C93B4B' },
    antique_bronze: { gold: '#9A7444', bright: '#C49A5E', velvet: '#263B3A', wood: '#3F2A1D', metal: '#5C4830', glow: '#FF9E2C', gem: '#2F6FD6' },
    ivory_gilt:     { gold: '#E8DEC8', bright: '#DFB660', velvet: '#2E4057', wood: '#6E4C32', metal: '#C49F52', glow: '#FFE08A', gem: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.baroque_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clamp(Math.min(frameWidth, frameHeight) / 0.92, 0.78, 1.22, 1.0);
  const frameW = frameWidth;
  const frameH = frameHeight;
  const frameD = 0.088 * S;
  const mouldW = 0.115 * S;
  const recessD = 0.056 * S;
  const innerW = frameW - mouldW * 2;
  const innerH = frameH - mouldW * 2;
  const linerW = innerW + 0.024 * S;
  const linerH = innerH + 0.024 * S;
  const linerD = 0.028 * S;
  const linerBorder = 0.032 * S;
  const artW = innerW - linerBorder * 2 + 0.016 * S;
  const artH = innerH - linerBorder * 2 + 0.016 * S;
  const recessFloorZ = frameD - recessD;
  const canvasZ = recessFloorZ + 0.014 * S;
  const glassZ = canvasZ + 0.022 * S;
  const plaqueW = Math.min(frameW * 0.38, 0.34 * S);
  const plaqueH = 0.095 * S;
  const plaqueD = 0.026 * S;
  const plaqueY = -frameH * 0.5 - 0.072 * S;
  const lightW = Math.min(frameW * 0.52, 0.46 * S);
  const lightY = frameH * 0.5 + 0.115 * S;
  const lightZ = frameD + 0.195 * S;

  const L = strictLayout({
    S, frameW, frameH, frameD, mouldW, recessD,
    innerW, innerH, linerW, linerH, linerD, linerBorder,
    artW, artH, recessFloorZ, canvasZ, glassZ,
    plaqueW, plaqueH, plaqueD, plaqueY,
    lightW, lightY, lightZ,
    hasPictureLight, hasBrassPlaque
  });

  const matGold = makeMat('mat_frame_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBright = makeMat('mat_frame_gold_bright', 'metal_hardware', {
    color: pal.bright, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_frame_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matBrassDark = makeMat('mat_frame_brass_dark', 'metal_hardware', {
    color: pal.metal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_frame_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.16,
    emissive: pal.gem, emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.gem, nightEmissiveIntensity: 0.85
  });
  const matGlow = makeMat('mat_frame_light_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.baroque_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_gold) matByName.mat_frame_gold.color.set(p.gold);
    if (matByName.mat_frame_gold_bright) matByName.mat_frame_gold_bright.color.set(p.bright);
    if (matByName.mat_frame_velvet) matByName.mat_frame_velvet.color.set(p.velvet);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_brass_dark) matByName.mat_frame_brass_dark.color.set(p.metal);
    if (matByName.mat_frame_gem) {
      matByName.mat_frame_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_frame_gem, p.gem, 0.12);
      setNightEmissive(matByName.mat_frame_gem, p.gem, 0.85);
    }
    if (matByName.mat_frame_light_glow) {
      matByName.mat_frame_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_frame_light_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_frame_light_glow, gHex, 1.65);
    }
  });

  // 1. Primary Sculpted Recessed Gilded Frame Body
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.mouldW, L.recessD, 0.016 * S, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('frame_outer_body', frameGeo, matGold));
  frameMesh.position.set(0, 0, L.frameD * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // 2. Stepped Outer Cove Moulding Rails (Big-Medium-Small Depth)
  const railThick = 0.042 * S;
  const railDepth = 0.028 * S;
  const railZ = L.frameD + railDepth * 0.5 - 0.008 * S;
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.028 * S, railThick, railDepth, 0.011 * S, 2, 2.35));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.frameH - railThick * 1.4, railDepth, 0.011 * S, 2, 2.35));
  for (const [tag, ry] of [['top', L.frameH * 0.5 - railThick * 0.36], ['bot', -L.frameH * 0.5 + railThick * 0.36]]) {
    const rail = markNamedPart(makeMesh(`frame_cove_rail_${tag}`, hRailGeo, matBright));
    rail.position.set(0, ry, railZ);
    animGroup.add(rail);
  }
  for (const [tag, rx] of [['l', L.frameW * 0.5 - railThick * 0.36], ['r', -L.frameW * 0.5 + railThick * 0.36]]) {
    const rail = markNamedPart(makeMesh(`frame_cove_rail_${tag}`, vRailGeo, matBright));
    rail.position.set(rx, 0, railZ);
    animGroup.add(rail);
  }
  hRailGeo.dispose();
  vRailGeo.dispose();

  // 3. Inner Velvet Museum Mat Liner + Gilded Inner Fillet Lip
  const linerGeo = makeRecessedPanel(L.linerW, L.linerH, L.linerD, L.linerBorder, L.linerD * 0.72, 0.007 * S, { upAxis: '+z' });
  const linerMesh = markNamedPart(makeMesh('frame_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, 0, L.recessFloorZ + L.linerD * 0.5 + 0.004 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const filletGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.artW + 0.032 * S, L.artH + 0.032 * S, 0.018 * S, 0.015 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' })
  );
  const filletMesh = markNamedPart(makeMesh('frame_inner_gilt_fillet', filletGeo, matBright));
  filletMesh.position.set(0, 0, L.recessFloorZ + L.linerD + 0.006 * S);
  animGroup.add(filletMesh);
  filletGeo.dispose();

  // 4. Recessed Painting Canvas, 512px Procedural Oil Painting & Protective Glass
  const canvasGeo = makeRoundedBox(L.artW, L.artH, 0.014 * S, 0.003 * S, 1, 2.5);
  const canvasMesh = markNamedPart(makeMesh('painting_canvas_panel', canvasGeo, matWood));
  canvasMesh.position.set(0, 0, L.canvasZ);
  animGroup.add(canvasMesh);
  canvasGeo.dispose();

  const matArtDecal = makeCanvasDecal('mat_painting_artwork', (ctx2d, w, h) => {
    const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, '#2B4162');
    sky.addColorStop(0.42, '#C97B53');
    sky.addColorStop(0.78, '#F2B863');
    sky.addColorStop(1, '#FCE3A6');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.56, h * 0.38, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#5B5978';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.62);
    ctx2d.lineTo(w * 0.24, h * 0.36);
    ctx2d.lineTo(w * 0.48, h * 0.56);
    ctx2d.lineTo(w * 0.74, h * 0.32);
    ctx2d.lineTo(w, h * 0.55);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#3B5249';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.50, w * 0.62, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.84, h * 0.54, w, h * 0.66);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Golden citadel silhouette on distant hill
    ctx2d.fillStyle = '#2A2232';
    ctx2d.fillRect(w * 0.26, h * 0.44, w * 0.12, h * 0.14);
    ctx2d.fillRect(w * 0.29, h * 0.35, w * 0.04, h * 0.12);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.35);
    ctx2d.lineTo(w * 0.31, h * 0.28);
    ctx2d.lineTo(w * 0.34, h * 0.35);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillRect(w * 0.305, h * 0.39, w * 0.012, h * 0.022);

    // Winding reflective river
    const river = ctx2d.createLinearGradient(0, h * 0.62, 0, h);
    river.addColorStop(0, '#F5C469');
    river.addColorStop(0.5, '#3E7A8C');
    river.addColorStop(1, '#1E3C4C');
    ctx2d.fillStyle = river;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.48, h * 0.62);
    ctx2d.bezierCurveTo(w * 0.68, h * 0.72, w * 0.24, h * 0.82, w * 0.40, h);
    ctx2d.lineTo(w * 0.74, h);
    ctx2d.bezierCurveTo(w * 0.54, h * 0.84, w * 0.84, h * 0.72, w * 0.58, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();

    // Foreground cypress accents
    ctx2d.fillStyle = '#1D2F28';
    for (const [tx, ty, tw, th] of [[0.12, 0.74, 0.045, 0.26], [0.19, 0.80, 0.036, 0.20], [0.85, 0.72, 0.05, 0.28]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * tx, h * ty, w * tw, h * th, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Subtle canvas linen texture + vintage vignette
    ctx2d.strokeStyle = 'rgba(255, 245, 220, 0.06)';
    ctx2d.lineWidth = 1;
    for (let y = 0; y < h; y += 8) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(240, 210, 150, 0.65)';
    ctx2d.font = 'italic 16px Georgia, serif';
    ctx2d.fillText('A. V. 1884', w * 0.76, h * 0.95, w * 0.20);
  }, { width: 512, height: 512, roughness: 0.56, metalness: 0.02, transparent: false });

  mountSurfaceDecal('painting_artwork_decal', canvasMesh, matArtDecal, [L.artW * 0.97, L.artH * 0.97], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.artW + 0.008 * S, L.artH + 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const glassMesh = markNamedPart(makeMesh('painting_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.glassZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Baroque Corner Cartouches, Acanthus Scrolls & Beaded Rail Trim
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.068 * S, -0.068 * S], [0.056 * S, -0.068 * S], [0.072 * S, -0.018 * S],
    [0.044 * S, 0.044 * S], [-0.018 * S, 0.072 * S], [-0.068 * S, 0.056 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const rPearl = 0.016 * S;
  const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);
  const scrollPts = [
    [-0.048 * S, 0.004 * S, 0], [-0.018 * S, 0.028 * S, 0.010 * S],
    [0.024 * S, 0.018 * S, 0.014 * S], [0.046 * S, -0.022 * S, 0.006 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.008 * S, 0.014 * S, 0.012 * S, 0.007 * S], 10, 8, { profile: 'd_trim' }));

  const cornerZ = L.frameD + 0.018 * S;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const cx = sx * (L.frameW * 0.5 - 0.028 * S);
      const cy = sy * (L.frameH * 0.5 - 0.028 * S);

      const cartouche = markNamedPart(makeMesh(`frame_corner_cartouche_${cTag}`, cornerPlateGeo, matBright));
      cartouche.position.set(cx, cy, cornerZ);
      cartouche.rotation.z = (sx > 0 && sy > 0) ? Math.PI : (sx < 0 && sy > 0) ? Math.PI * 0.5 : (sx > 0 && sy < 0) ? -Math.PI * 0.5 : 0;
      animGroup.add(cartouche);

      const pearl = makeMesh(`frame_corner_pearl_${cTag}`, pearlGeo, matGold);
      pearl.position.set(cx + sx * 0.008 * S, cy + sy * 0.008 * S, cornerZ + 0.016 * S);
      animGroup.add(pearl);

      const scroll = makeMesh(`frame_corner_scroll_${cTag}`, scrollGeo, matBright);
      scroll.position.set(cx - sx * 0.022 * S, cy - sy * 0.022 * S, cornerZ + 0.008 * S);
      scroll.rotation.z = Math.atan2(sy, sx);
      animGroup.add(scroll);
    }
  }
  cornerPlateGeo.dispose();
  pearlGeo.dispose();
  scrollGeo.dispose();

  // 6. Top Baroque Heraldic Crown Crest + Faceted Cabochon Gem & Bottom Rosette
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.145 * S, -0.024 * S], [-0.105 * S, 0.036 * S], [-0.048 * S, 0.072 * S],
    [0, 0.112 * S], [0.048 * S, 0.072 * S], [0.105 * S, 0.036 * S],
    [0.145 * S, -0.024 * S], [0.068 * S, -0.042 * S], [-0.068 * S, -0.042 * S]
  ], 0.030 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const crestMesh = markNamedPart(makeMesh('frame_crown_crest', crestGeo, matBright));
  crestMesh.position.set(0, L.frameH * 0.5 + 0.018 * S, L.frameD * 0.68);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const rGem = 0.026 * S;
  const gemMesh = markNamedPart(makeMesh('frame_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0))), matGem, false));
  gemMesh.scale.set(0.85, 1.18, 0.55);
  gemMesh.position.set(0, L.frameH * 0.5 + 0.038 * S, L.frameD * 0.68 + 0.022 * S);
  animGroup.add(gemMesh);

  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.010 * S], [0.034 * S, 0.022 * S], [0.016 * S, 0.026 * S], [0, 0.028 * S]
  ], 12));
  const rosetteMesh = markNamedPart(makeMesh('frame_bottom_rosette', rosetteGeo, matBright));
  rosetteMesh.rotation.x = Math.PI * 0.5;
  rosetteMesh.position.set(0, -L.frameH * 0.5 + 0.010 * S, L.frameD + 0.010 * S);
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  // Mid-rail gilded clasps on left and right sides
  const sideClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.082 * S, 0.030 * S, 0.010 * S, 2, 2.4));
  for (const sgn of [-1, 1]) {
    const clasp = makeMesh(`frame_side_clasp_${sgn > 0 ? 'l' : 'r'}`, sideClaspGeo, matBright);
    clasp.position.set(sgn * (L.frameW * 0.5 - 0.012 * S), 0, L.frameD + 0.010 * S);
    animGroup.add(clasp);
  }
  sideClaspGeo.dispose();

  // 7. Conditional Structure #1: Ornate Brass Museum Picture Light
  if (L.hasPictureLight) {
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.5));
    const mountPlate = markNamedPart(makeMesh('picture_light_mount', mountPlateGeo, matBrassDark));
    mountPlate.position.set(0, L.frameH * 0.5 - 0.048 * S, 0.022 * S);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const armX = L.lightW * 0.28;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const armPts = [
        [sgn * armX * 0.45, L.frameH * 0.5 - 0.036 * S, 0.026 * S],
        [sgn * armX * 0.72, L.frameH * 0.5 + 0.145 * S, 0.058 * S],
        [sgn * armX, L.lightY + 0.036 * S, L.lightZ - 0.082 * S],
        [sgn * armX, L.lightY + 0.006 * S, L.lightZ - 0.012 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`picture_light_arm_${tag}`, armGeo, matBrassDark));
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightW, 0.044 * S, 0.064 * S, 0.016 * S, 2, 2.2));
    const hoodMesh = markNamedPart(makeMesh('picture_light_hood', hoodGeo, matBright));
    hoodMesh.position.set(0, L.lightY, L.lightZ);
    hoodMesh.rotation.x = 0.24;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, 0.014 * S], [0.012 * S, 0.026 * S], [0, 0.030 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`picture_light_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrassDark);
      cap.position.set(sgn * (L.lightW * 0.5 - 0.004 * S), L.lightY, L.lightZ);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(cap);
    }
    capGeo.dispose();

    const diffuserGeo = makeRoundedBox(L.lightW * 0.86, 0.014 * S, 0.034 * S, 0.005 * S, 1, 2.4);
    const diffuserMesh = markNamedPart(makeMesh('picture_light_diffuser', diffuserGeo, matGlow, false));
    diffuserMesh.position.set(0, L.lightY - 0.019 * S, L.lightZ + 0.004 * S);
    diffuserMesh.rotation.x = 0.24;
    animGroup.add(diffuserMesh);
    diffuserGeo.dispose();
  }

  // 8. Conditional Structure #2: Museum Brass Nameplate Plaque
  if (L.hasBrassPlaque) {
    const plinthGeo = makeRoundedBox(L.plaqueW + 0.024 * S, L.plaqueH + 0.018 * S, L.plaqueD, 0.007 * S, 2, 2.5);
    const plinthMesh = markNamedPart(makeMesh('plaque_wood_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plaqueY, L.plaqueD * 0.5 + 0.004 * S);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Twin brass hanger struts bridging frame bottom rail to plaque plinth (zero floating)
    for (const sgn of [-1, 1]) {
      const sx = sgn * L.plaqueW * 0.34;
      makeStrutBetween(
        `plaque_hanger_${sgn > 0 ? 'l' : 'r'}`,
        [sx, -L.frameH * 0.5 + 0.014 * S, 0.018 * S],
        [sx, L.plaqueY + L.plaqueH * 0.42, 0.018 * S],
        0.007 * S, matBrassDark, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.010 * S, 0.003 * S, 1, 2.6));
    const plateMesh = markNamedPart(makeMesh('plaque_brass_plate', plateGeo, matBright));
    mountOnBounds(plateMesh, plinthMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
    plateGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_text', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#CFA14B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#4B3314';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#261808';
      ctx2d.textAlign = 'center';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.fillText('THE GOLDEN CITADEL', w * 0.5, h * 0.46, w - 32);
      ctx2d.font = 'italic 15px Georgia, serif';
      ctx2d.fillText('Oil on Canvas  ·  Gallery IV', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.42, transparent: false });

    mountSurfaceDecal('plaque_text_decal', plateMesh, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.82], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 9. Rear Gallery Hardware & Back-3/4 Polish (Dust Cover, Turn-Buttons, D-Rings, Hanging Wire)
  const backPanelGeo = makeRoundedBox(L.innerW + 0.048 * S, L.innerH + 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const backPanel = markNamedPart(makeMesh('frame_back_panel', backPanelGeo, matWood));
  backPanel.position.set(0, 0, 0.012 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const turnBtnGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (const [bTag, bx, by, rotZ] of [
    ['tl', L.innerW * 0.34, L.innerH * 0.5 + 0.018 * S, 0.15],
    ['tr', -L.innerW * 0.34, L.innerH * 0.5 + 0.018 * S, -0.15],
    ['bl', L.innerW * 0.34, -L.innerH * 0.5 - 0.018 * S, -0.12],
    ['br', -L.innerW * 0.34, -L.innerH * 0.5 - 0.018 * S, 0.12]
  ]) {
    const btn = makeMesh(`frame_turnbutton_${bTag}`, turnBtnGeo, matBrassDark);
    btn.position.set(bx, by, 0.006 * S);
    btn.rotation.z = rotZ;
    animGroup.add(btn);
  }
  turnBtnGeo.dispose();

  const dRingY = L.frameH * 0.24;
  const dRingX = L.frameW * 0.5 - 0.052 * S;
  const rRing = 0.018 * S;
  const dRingGeo = new THREE.TorusGeometry(rRing, 0.004 * S, 8, 12);
  for (const sgn of [-1, 1]) {
    const ring = makeMesh(`frame_dring_${sgn > 0 ? 'l' : 'r'}`, dRingGeo, matBrassDark);
    ring.position.set(sgn * dRingX, dRingY, 0.006 * S);
    animGroup.add(ring);
  }
  dRingGeo.dispose();

  const rWire = 0.0032 * S;
  const wirePts = [
    [-dRingX, dRingY, 0.005 * S],
    [-dRingX * 0.48, dRingY + 0.036 * S, 0.004 * S],
    [0, dRingY + 0.052 * S, 0.004 * S],
    [dRingX * 0.48, dRingY + 0.036 * S, 0.004 * S],
    [dRingX, dRingY, 0.005 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, rWire, 14, 6);
  const wireMesh = markNamedPart(makeMesh('frame_hanging_wire', wireGeo, matBrassDark));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const matBackLabel = makeCanvasDecal('mat_back_catalog_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A5B44';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3A2E1F';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MUSEUM ARCHIVE #408', w * 0.5, h * 0.44, w - 24);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('PROVENANCE VERIFIED', w * 0.5, h * 0.74, w - 24);
  }, { width: 256, height: 96, roughness: 0.84, metalness: 0.0, transparent: false });

  mountSurfaceDecal('frame_back_label', backPanel, matBackLabel, [0.22 * S, 0.085 * S], {
    face: '-z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.frameH * 0.5 + 0.08 * S, L.frameD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_picture_frame',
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