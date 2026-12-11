// Asset: brass_exhibit_label | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Freestanding royal museum brass exhibit label pedestal with hinged archival plaque frame and optional gooseneck gallery picture light.
// Rig: hinge_mechanism (lid_pivot at upper-rear cradle rim) | Persona: royal_curator_gilded

export const meta = {
  id: 'brass_exhibit_label',
  name: 'Brass Exhibit Label',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_signage', 'openable_frame', 'illuminated_fixture', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'exhibit', 'label', 'plaque', 'brass', 'pedestal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the angled brass exhibit plaque face for small magnifying props or status indicators',
    interior_socket: 'Inside the velvet-lined archival card tray beneath the hinged brass plaque frame',
    top_stack: 'Front stepped marble plinth ledge for miniature audio-guide tags or gallery tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'antique_bronze', 'museum_pewter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasGalleryLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Gallery Label',
      values: { colorway: 'royal_brass', accentColor: '', plaqueWidth: 0.48, hasGalleryLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bronze Placard',
      values: { colorway: 'antique_bronze', accentColor: '', plaqueWidth: 0.38, hasGalleryLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Curator Lectern',
      values: { colorway: 'royal_brass', accentColor: '', plaqueWidth: 0.62, hasGalleryLight: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Illuminated Plaque',
      values: { colorway: 'museum_pewter', accentColor: '#FF9E2C', plaqueWidth: 0.52, hasGalleryLight: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Archival Tray',
      values: { colorway: 'antique_bronze', accentColor: '#FFE08A', plaqueWidth: 0.56, hasGalleryLight: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'glass_artifact_vitrine',
    'gallery_wooden_bench',
    'wall_mounted_brass_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'antique_bronze', 'museum_pewter'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.38, 0.62, 0.48);
  const hasGalleryLight = options.hasGalleryLight !== undefined ? Boolean(options.hasGalleryLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasGalleryLight, openAmount, nightMode, scale: S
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
    royal_brass: {
      brass: '#D4A24C',
      brassDark: '#8F6A2E',
      stone: '#2C313A',
      wood: '#6E3F24',
      velvet: '#7C2332',
      parchment: '#F3E7CE',
      glow: '#FFBF5E'
    },
    antique_bronze: {
      brass: '#A67C46',
      brassDark: '#5E4528',
      stone: '#36322E',
      wood: '#5A3822',
      velvet: '#2A4A3E',
      parchment: '#EFE2C6',
      glow: '#FF9E2C'
    },
    museum_pewter: {
      brass: '#B8C4D0',
      brassDark: '#5B6572',
      stone: '#242933',
      wood: '#4A3B32',
      velvet: '#2B3F6B',
      parchment: '#EEF3F7',
      glow: '#FFE4A3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const tiltRad = 0.56;
  const standH = 0.80 * S;
  const baseW = 0.34 * S;
  const baseD = 0.28 * S;
  const footH = 0.014 * S;
  const plinthH = 0.056 * S;
  const plinthTrimH = 0.022 * S;
  const plinthTopY = footH + plinthH + plinthTrimH;
  const plaqueW = plaqueWidth * S;
  const plaqueH = 0.28 * S;
  const cradleThick = 0.030 * S;
  const frameThick = 0.018 * S;
  const hingeY = standH + (plaqueH * 0.5) * Math.sin(tiltRad) + (cradleThick * 0.5) * Math.cos(tiltRad);
  const hingeZ = -(plaqueH * 0.5) * Math.cos(tiltRad) + (cradleThick * 0.5) * Math.sin(tiltRad);

  const L = strictLayout({
    S, smooth, tiltRad, standH, baseW, baseD, footH, plinthH, plinthTrimH, plinthTopY,
    plaqueW, plaqueH, cradleThick, frameThick, hingeY, hingeZ,
    rShaft: 0.022 * S, rRivet: 0.0085 * S, rTube: 0.008 * S, rShade: 0.022 * S
  });

  const matBrass = makeMat('mat_label_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrassDark = makeMat('mat_label_brass_dark', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matStone = makeMat('mat_label_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.44, metalness: 0.04, microKind: 'stone'
  });
  const matWood = makeMat('mat_label_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matVelvet = makeMat('mat_label_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matParchment = makeMat('mat_label_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_label_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_label_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_typography', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    const corners = [[32, 32], [w - 32, 32], [32, h - 32], [w - 32, h - 32]];
    ctx2d.fillStyle = '#E6B84C';
    for (const [cx, cy] of corners) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#C9A258';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('GALLERY IV  ·  CAT. NO. 1894-B', w * 0.5, 64, w - 96);

    ctx2d.fillStyle = '#F6DF9F';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('IMPERIAL BRASS ASTROLABE', w * 0.5, 114, w - 84);

    ctx2d.strokeStyle = '#B88D3E';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, 132);
    ctx2d.lineTo(w * 0.72, 132);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E5D3AD';
    ctx2d.font = '20px Georgia, serif';
    ctx2d.fillText('Engraved Celestial Instrument · Cast Brass & Steel', w * 0.5, 168, w - 92);

    ctx2d.fillStyle = '#BFA87E';
    ctx2d.font = 'italic 18px Georgia, serif';
    ctx2d.fillText('Royal Maritime Collection · Circa 1640 · Please Do Not Touch', w * 0.5, 204, w - 92);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.36 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_label_brass) matByName.mat_label_brass.color.set(p.brass);
    if (matByName.mat_label_brass_dark) matByName.mat_label_brass_dark.color.set(p.brassDark);
    if (matByName.mat_label_stone) matByName.mat_label_stone.color.set(p.stone);
    if (matByName.mat_label_wood) matByName.mat_label_wood.color.set(p.wood);
    if (matByName.mat_label_velvet) matByName.mat_label_velvet.color.set(p.velvet);
    if (matByName.mat_label_parchment) matByName.mat_label_parchment.color.set(p.parchment);
    if (matByName.mat_label_glow) {
      matByName.mat_label_glow.color.set(gHex);
      setDayEmissive(matByName.mat_label_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_label_glow, gHex, 1.55);
    }
  });

  // 1. Weighted Stepped Museum Plinth & Corner Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.012 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('label_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.048 * S, L.plinthTrimH, L.baseD - 0.048 * S, 0.008 * S, 2, L.smooth, 0.92));
  const plinthTrimMesh = markNamedPart(makeMesh('label_plinth_trim', plinthTrimGeo, matBrass));
  plinthTrimMesh.position.set(0, L.footH + L.plinthH + L.plinthTrimH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthTrimMesh);
  plinthTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.020 * S, 0.006 * S],
    [0.014 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`label_foot_${fTag}`, footGeo, matBrassDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearBadge = makeMesh('label_rear_badge', rearBadgeGeo, matBrassDark);
  rearBadge.position.set(0, L.footH + L.plinthH * 0.5, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  // 2. Turned Fluted Brass Stanchion Column & Neck Yoke
  const bellGeo = makeLatheProfile([
    [0, 0],
    [0.078 * S, 0],
    [0.074 * S, 0.016 * S],
    [0.056 * S, 0.042 * S],
    [0.038 * S, 0.074 * S],
    [0.030 * S, 0.105 * S],
    [0, 0.105 * S]
  ], 16);
  const bellMesh = markNamedPart(makeMesh('label_pedestal_bell', bellGeo, matBrass));
  bellMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const shaftBotY = L.plinthTopY + 0.082 * S;
  const shaftTopY = L.standH - 0.055 * S;
  const shaftH = shaftTopY - shaftBotY;
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [0.029 * S, 0],
    [0.026 * S, shaftH * 0.18],
    [0.029 * S, shaftH * 0.44],
    [0.033 * S, shaftH * 0.48],
    [0.029 * S, shaftH * 0.52],
    [0.022 * S, shaftH * 0.86],
    [0.030 * S, shaftH * 0.94],
    [0.026 * S, shaftH],
    [0, shaftH]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('label_column_shaft', shaftGeo, matBrass));
  shaftMesh.position.set(0, shaftBotY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.031 * S, 0.0065 * S, 8, 18);
  for (const [rIdx, ry] of [[1, shaftBotY + shaftH * 0.12], [2, shaftBotY + shaftH * 0.88]]) {
    const ring = makeMesh(`label_collar_ring_${rIdx}`, ringGeo, matBrassDark);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.058 * S, 0.072 * S, 0.010 * S, 2, L.smooth));
  const yokeMesh = markNamedPart(makeMesh('label_neck_yoke', yokeGeo, matBrassDark));
  yokeMesh.position.set(0, L.standH - 0.034 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.018 * S],
    [0.020 * S, 0.022 * S],
    [0.020 * S, 0.036 * S],
    [0.014 * S, 0.040 * S],
    [0, 0.040 * S]
  ], 12);
  const rearKnob = markNamedPart(makeMesh('label_rear_tension_knob', knobGeo, matBrass));
  rearKnob.rotation.x = -Math.PI * 0.5;
  rearKnob.position.set(0, L.standH - 0.034 * S, -0.028 * S);
  animGroup.add(rearKnob);
  knobGeo.dispose();

  const armSpanX = L.plaqueW * 0.30;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `label_support_arm_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.024 * S, L.standH - 0.046 * S, 0],
      [sgn * armSpanX, L.standH - 0.008 * S, 0.012 * S],
      [0.011 * S, 0.009 * S],
      matBrassDark,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );
  }

  // 3. Tilted Mahogany Archival Lectern Cradle (Fixed Under-Tray)
  const cradleGroup = makeGroup('label_cradle_group');
  cradleGroup.position.set(0, L.standH, 0);
  cradleGroup.rotation.x = L.tiltRad;
  animGroup.add(cradleGroup);

  const cradleTrayGeo = makeRecessedPanel(
    L.plaqueW, L.cradleThick, L.plaqueH,
    0.026 * S, L.cradleThick * 0.62, 0.007 * S,
    { upAxis: '+y' }
  );
  const cradleTrayMesh = markNamedPart(makeMesh('label_cradle_tray', cradleTrayGeo, matWood));
  cradleGroup.add(cradleTrayMesh);
  cradleTrayGeo.dispose();

  const velvetGeo = makeRoundedBox(L.plaqueW - 0.062 * S, 0.006 * S, L.plaqueH - 0.062 * S, 0.002 * S, 1, 2.5);
  const velvetMesh = makeMesh('label_velvet_liner', velvetGeo, matVelvet);
  velvetMesh.position.set(0, -L.cradleThick * 0.08, 0);
  cradleGroup.add(velvetMesh);
  velvetGeo.dispose();

  const cardGeo = makeRoundedBox(L.plaqueW * 0.56, 0.004 * S, L.plaqueH * 0.52, 0.0015 * S, 1, 2.4);
  const cardMesh = makeMesh('label_archival_card', cardGeo, matParchment);
  cardMesh.position.set(-L.plaqueW * 0.04, -L.cradleThick * 0.02, 0.006 * S);
  cardMesh.rotation.y = 0.04;
  cradleGroup.add(cardMesh);
  cardGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW + 0.018 * S, 0.024 * S, 0.020 * S, 0.006 * S, 2, L.smooth));
  const frontLipMesh = markNamedPart(makeMesh('label_front_lip', frontLipGeo, matBrass));
  frontLipMesh.position.set(0, 0.008 * S, L.plaqueH * 0.5 + 0.008 * S);
  cradleGroup.add(frontLipMesh);
  frontLipGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.plaqueW * 0.34],
    [0.009 * S, -L.plaqueW * 0.34],
    [0.009 * S, L.plaqueW * 0.34],
    [0, L.plaqueW * 0.34]
  ], 10);
  const hingeBarrel = makeMesh('label_hinge_barrel', hingeBarrelGeo, matBrassDark);
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, L.cradleThick * 0.5, -L.plaqueH * 0.5);
  cradleGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.72, 0.012 * S, 0.085 * S, 0.004 * S, 1, 2.5));
  const rearSpine = makeMesh('label_cradle_under_plate', rearSpineGeo, matBrassDark);
  rearSpine.position.set(0, -L.cradleThick * 0.5 - 0.004 * S, 0);
  cradleGroup.add(rearSpine);
  rearSpineGeo.dispose();

  // 4. Articulated Hinged Brass Plaque Frame (lid_pivot at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [L.tiltRad - openAmount * 0.68, 0, 0] });

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plaqueW + 0.012 * S, L.frameThick, L.plaqueH + 0.008 * S,
    0.030 * S, L.frameThick * 0.44, 0.006 * S,
    { upAxis: '+y' }
  ));
  const frameMesh = markNamedPart(makeMesh('label_brass_frame', frameGeo, matBrass));
  frameMesh.position.set(0, L.frameThick * 0.5 + 0.002 * S, L.plaqueH * 0.5);
  lidOffset.add(frameMesh);
  frameGeo.dispose();

  const engravedPlateGeo = makeRoundedBox(L.plaqueW - 0.054 * S, 0.006 * S, L.plaqueH - 0.054 * S, 0.002 * S, 1, 2.5);
  const engravedPlate = markNamedPart(makeMesh('label_engraved_plate', engravedPlateGeo, matBrassDark));
  engravedPlate.position.set(0, L.frameThick * 0.62 + 0.002 * S, L.plaqueH * 0.5);
  lidOffset.add(engravedPlate);
  engravedPlateGeo.dispose();

  mountSurfaceDecal('label_typography_decal', engravedPlate, matPlaqueDecal, [L.plaqueW - 0.066 * S, L.plaqueH - 0.066 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const glassGeo = makeRoundedBox(L.plaqueW - 0.056 * S, 0.003 * S, L.plaqueH - 0.056 * S, 0.001 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('label_glass_cover', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.frameThick * 0.88 + 0.004 * S, L.plaqueH * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const rivet = makeMesh(`label_corner_rivet_${rTag}`, rivetGeo, matBrassDark);
      rivet.position.set(
        sx * (L.plaqueW * 0.5 - 0.012 * S),
        L.frameThick + 0.003 * S,
        L.plaqueH * 0.5 + sz * (L.plaqueH * 0.5 - 0.012 * S)
      );
      lidOffset.add(rivet);
    }
  }
  rivetGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const liftTab = makeMesh('label_lift_tab', liftTabGeo, matBrassDark);
  liftTab.position.set(0, L.frameThick * 0.5 + 0.002 * S, L.plaqueH + 0.012 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const crestMesh = makeMesh('label_top_crest', crestGeo, matBrass);
  crestMesh.scale.set(1.3, 0.45, 0.9);
  crestMesh.position.set(0, L.frameThick + 0.004 * S, 0.014 * S);
  lidOffset.add(crestMesh);
  crestGeo.dispose();

  // 5. Optional Gooseneck Gallery Picture Light (Structure Knob)
  if (hasGalleryLight) {
    const mountY = L.standH - 0.012 * S;
    const shadeY = L.hingeY + 0.148 * S;
    const shadeZ = L.hingeZ + 0.048 * S;
    const shadeW = Math.min(L.plaqueW * 0.62, 0.30 * S);

    const gooseneckGeo = makeTaperedTube([
      [0, mountY, -0.022 * S],
      [0, mountY + 0.03 * S, -0.155 * S],
      [0, L.hingeY + 0.08 * S, -0.195 * S],
      [0, shadeY + 0.032 * S, L.hingeZ - 0.045 * S],
      [0, shadeY + 0.014 * S, shadeZ]
    ], [L.rTube * 1.15, L.rTube, L.rTube * 0.92, L.rTube * 0.88, L.rTube * 0.85], 18, 10, {
      capEnds: true
    });
    const gooseneckMesh = markNamedPart(makeMesh('label_light_gooseneck', gooseneckGeo, matBrass));
    animGroup.add(gooseneckMesh);
    gooseneckGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, -shadeW * 0.5],
      [L.rShade, -shadeW * 0.5],
      [L.rShade * 1.06, -shadeW * 0.42],
      [L.rShade * 1.06, shadeW * 0.42],
      [L.rShade, shadeW * 0.5],
      [0, shadeW * 0.5]
    ], 14);
    const shadeMesh = markNamedPart(makeMesh('label_light_shade', shadeGeo, matBrass));
    shadeMesh.rotation.z = Math.PI * 0.5;
    shadeMesh.position.set(0, shadeY, shadeZ);
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const diffuserGeo = makeRoundedBox(shadeW * 0.84, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.4);
    const diffuserMesh = markNamedPart(makeMesh('label_light_diffuser', diffuserGeo, matGlow, false));
    diffuserMesh.position.set(0, shadeY - L.rShade * 0.92, shadeZ + 0.006 * S);
    diffuserMesh.rotation.x = 0.25;
    animGroup.add(diffuserMesh);
    diffuserGeo.dispose();

    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const switchMesh = makeMesh('label_light_switch_box', switchGeo, matBrassDark);
    switchMesh.position.set(0, shaftBotY + shaftH * 0.56, -0.028 * S);
    animGroup.add(switchMesh);
    switchGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('tabletop_center', lidOffset, [0, L.frameThick + 0.010 * S, L.plaqueH * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', cradleGroup, [0, 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.baseD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_exhibit_label',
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