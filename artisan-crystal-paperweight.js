// Asset: artisan_crystal_paperweight | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted optical crystal dome paperweight with stepped brass gallery, internal faceted core, and armillary rings.
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'artisan_crystal_paperweight',
  name: 'Artisan Crystal Paperweight',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'desk_prop', 'customizable_colorway'],
  sceneTags: ['paperweight', 'desk', 'office', 'crystal', 'brass', 'ecommerce', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above crystal dome apex for product callout tags or floating UI badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'obsidian_chrome', 'emerald_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeHeightRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.28,
      step: 0.05
    },
    hasArmillaryRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerFeet: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Orrery',
      values: {
        colorway: 'royal_brass',
        accentColor: '',
        domeHeightRatio: 1.0,
        hasArmillaryRings: true,
        hasCornerFeet: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimal Cabochon',
      values: {
        colorway: 'obsidian_chrome',
        accentColor: '',
        domeHeightRatio: 0.78,
        hasArmillaryRings: false,
        hasCornerFeet: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Cloche Edition',
      values: {
        colorway: 'emerald_walnut',
        accentColor: '',
        domeHeightRatio: 1.25,
        hasArmillaryRings: true,
        hasCornerFeet: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Luminous Desk Beacon',
      values: {
        colorway: 'obsidian_chrome',
        accentColor: '#00E5FF',
        domeHeightRatio: 1.05,
        hasArmillaryRings: true,
        hasCornerFeet: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Pure Crystal',
      values: {
        colorway: 'emerald_walnut',
        accentColor: '#FF9E2C',
        domeHeightRatio: 1.20,
        hasArmillaryRings: false,
        hasCornerFeet: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'brass_fountain_pen_stand',
    'executive_desk_globe',
    'walnut_business_card_holder',
    'minimalist_desk_hourglass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'obsidian_chrome', 'emerald_walnut'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeHeightRatio = clamp(options.domeHeightRatio, 0.78, 1.28, 1.0);
  const hasArmillaryRings = options.hasArmillaryRings !== undefined ? Boolean(options.hasArmillaryRings) : true;
  const hasCornerFeet = options.hasCornerFeet !== undefined ? Boolean(options.hasCornerFeet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeHeightRatio, hasArmillaryRings, hasCornerFeet, nightMode, scale: S
  });

  const PALETTES = {
    royal_brass: {
      plinth: '#3A281E',
      pad: '#251D1A',
      metal: '#D4A24C',
      metalDark: '#7C5E2D',
      stage: '#1F2633',
      glass: '#D6EEF8',
      core: '#FF9E2C',
      ink: '#F4D58D'
    },
    obsidian_chrome: {
      plinth: '#262B34',
      pad: '#181C22',
      metal: '#B8C4D0',
      metalDark: '#4D5663',
      stage: '#151922',
      glass: '#CBE8F8',
      core: '#00E5FF',
      ink: '#D9F4FF'
    },
    emerald_walnut: {
      plinth: '#5B3A24',
      pad: '#1D2B24',
      metal: '#CFA052',
      metalDark: '#694F28',
      stage: '#173228',
      glass: '#D4F2E8',
      core: '#3FB950',
      ink: '#C9F2D4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = hasCornerFeet ? 0.036 * S : 0.0;
  const feltH = 0.018 * S;
  const plinthY0 = hasCornerFeet ? footH : feltH;
  const plinthW = 0.86 * S;
  const plinthH = 0.135 * S;
  const plinthD = 0.86 * S;
  const stepW = 0.74 * S;
  const stepH = 0.056 * S;
  const stepD = 0.74 * S;
  const baseTopY = plinthY0 + plinthH;
  const stepTopY = baseTopY + stepH;

  const rDome = 0.345 * S;
  const rGallery = rDome + 0.036 * S;
  const rStage = rDome - 0.022 * S;
  const galleryH = 0.068 * S;
  const galleryTopY = stepTopY + galleryH;
  const stageTopY = galleryTopY - 0.008 * S;
  const domeH = 0.42 * S * domeHeightRatio;
  const domeTopY = stageTopY + domeH;

  const coreY = stageTopY + domeH * 0.46;
  const rCore = Math.min(rDome * 0.30, domeH * 0.25);
  const rRing = Math.min(rDome * 0.64, domeH * 0.41);

  const L = strictLayout({
    S, footH, feltH, plinthY0,
    plinthW, plinthH, plinthD,
    stepW, stepH, stepD,
    baseTopY, stepTopY,
    rDome, rGallery, rStage,
    galleryH, galleryTopY, stageTopY,
    domeH, domeTopY, coreY, rCore, rRing
  });

  const matPlinth = makeMat('mat_pw_plinth', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.70,
    metalness: 0.04,
    microKind: colorway === 'obsidian_chrome' ? 'stone' : 'wood'
  });
  const matPad = makeMat('mat_pw_pad', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pw_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matMetalDark = makeMat('mat_pw_metal_dark', 'metal_hardware', {
    color: pal.metalDark,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matStage = makeMat('mat_pw_stage', 'cloth_accent', {
    color: pal.stage,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_pw_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.06
  });
  const matCore = makeMat('mat_pw_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_pw_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO. 09', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = coreHex;
    ctx2d.fillRect(w * 0.28, h * 0.72, w * 0.44, 10);
  }, {
    width: 512,
    height: 160,
    roughness: 0.28,
    metalness: 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_pw_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1A19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metalDark;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTICAL K9 · 840G', w * 0.5, h * 0.5, w - 48);
  }, {
    width: 384,
    height: 128,
    roughness: 0.36,
    metalness: 0.38
  });

  const matCompassDecal = makeCanvasDecal('mat_pw_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = pal.stage;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rIn = i % 4 === 0 ? rOuter * 0.32 : (i % 2 === 0 ? rOuter * 0.62 : rOuter * 0.72);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.94, cy + Math.sin(a) * rOuter * 0.94);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.25,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pw_plinth) matByName.mat_pw_plinth.color.set(p.plinth);
    if (matByName.mat_pw_pad) matByName.mat_pw_pad.color.set(p.pad);
    if (matByName.mat_pw_metal) matByName.mat_pw_metal.color.set(p.metal);
    if (matByName.mat_pw_metal_dark) matByName.mat_pw_metal_dark.color.set(p.metalDark);
    if (matByName.mat_pw_stage) matByName.mat_pw_stage.color.set(p.stage);
    if (matByName.mat_pw_glass) matByName.mat_pw_glass.color.set(p.glass);
    if (matByName.mat_pw_core) {
      matByName.mat_pw_core.color.set(cHex);
      setDayEmissive(matByName.mat_pw_core, cHex, 0.24);
      setNightEmissive(matByName.mat_pw_core, cHex, 1.45);
    }
    if (matByName.mat_pw_plaque_decal) {
      setDayEmissive(matByName.mat_pw_plaque_decal, cHex, 0.12);
      setNightEmissive(matByName.mat_pw_plaque_decal, cHex, 0.85);
    }
    if (matByName.mat_pw_compass_decal) {
      setDayEmissive(matByName.mat_pw_compass_decal, cHex, 0.08);
      setNightEmissive(matByName.mat_pw_compass_decal, cHex, 0.45);
    }
  });

  const smooth = roleProfile.smoothness || 2.55;

  const padGeo = makeRoundedBox(L.plinthW - 0.06 * S, L.feltH, L.plinthD - 0.06 * S, 0.012 * S, 2, smooth);
  const feltPad = makeMesh('pw_felt_pad', padGeo, matPad);
  feltPad.position.set(0, hasCornerFeet ? L.plinthY0 - L.feltH * 0.42 : L.feltH * 0.5, 0);
  animGroup.add(feltPad);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('pw_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthY0 + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH + 0.008 * S, L.stepD, 0.022 * S, 2, smooth, 0.96));
  const stepMesh = markNamedPart(makeMesh('pw_plinth_step', stepGeo, matPlinth));
  stepMesh.position.set(0, L.baseTopY + L.stepH * 0.5 - 0.004 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.032 * S, 0.010 * S, 2, smooth));
  const plaqueBezel = markNamedPart(makeMesh('pw_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  mountSurfaceDecal('pw_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearRecessGeo = makeRecessedPanel(0.32 * S, 0.082 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearRecess = markNamedPart(makeMesh('pw_rear_recess', rearRecessGeo, matMetalDark));
  mountOnBounds(rearRecess, plinthMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);
  rearRecessGeo.dispose();

  mountSurfaceDecal('pw_rear_plate', rearRecess, matRearDecal, [0.25 * S, 0.056 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const latheSeg = lodSeg(32, 18);
  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGallery + 0.014 * S, 0],
    [L.rGallery + 0.016 * S, L.galleryH * 0.28],
    [L.rGallery, L.galleryH * 0.42],
    [L.rGallery, L.galleryH * 0.78],
    [L.rDome + 0.016 * S, L.galleryH],
    [0, L.galleryH]
  ], latheSeg));
  const galleryMesh = markNamedPart(makeMesh('pw_gallery_collar', galleryGeo, matMetal));
  galleryMesh.position.set(0, L.stepTopY - 0.006 * S, 0);
  animGroup.add(galleryMesh);
  galleryGeo.dispose();

  const lipGeo = new THREE.TorusGeometry(L.rDome + 0.008 * S, 0.014 * S, 8, latheSeg);
  const lipMesh = makeMesh('pw_gallery_bezel_lip', lipGeo, matMetalDark);
  lipMesh.rotation.x = Math.PI * 0.5;
  lipMesh.position.set(0, L.galleryTopY - 0.004 * S, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const stageH = 0.024 * S;
  const stageGeo = makeLatheProfile([
    [0, 0],
    [L.rStage, 0],
    [L.rStage, stageH],
    [0, stageH]
  ], latheSeg);
  const stageMesh = markNamedPart(makeMesh('pw_inner_stage', stageGeo, matStage));
  stageMesh.position.set(0, L.stageTopY - stageH, 0);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const dialDiam = L.rStage * 1.74;
  mountSurfaceDecal('pw_compass_dial', stageMesh, matCompassDecal, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spireH = L.coreY - L.stageTopY - L.rCore * 0.72;
  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.060 * S, 0.024 * S],
    [0.024 * S, spireH * 0.35],
    [0.014 * S, spireH * 0.85],
    [0.032 * S, spireH],
    [0, spireH]
  ], lodSeg(18, 12)));
  const spireMesh = markNamedPart(makeMesh('pw_spire_pedestal', spireGeo, matMetal));
  spireMesh.position.set(0, L.stageTopY - 0.006 * S, 0);
  animGroup.add(spireMesh);
  spireGeo.dispose();

  const spireCollarGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
  const spireCollar = makeMesh('pw_spire_collar', spireCollarGeo, matMetalDark);
  spireCollar.rotation.x = Math.PI * 0.5;
  spireCollar.position.set(0, L.stageTopY + spireH - 0.008 * S, 0);
  animGroup.add(spireCollar);
  spireCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const crystalMesh = markNamedPart(makeMesh('pw_core_crystal', crystalGeo, matCore, false));
  crystalMesh.scale.set(1.0, 1.28, 1.0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const girdleGeo = new THREE.TorusGeometry(L.rCore * 0.96, 0.011 * S, 8, 8);
  const girdleMesh = makeMesh('pw_core_halo_band', girdleGeo, matMetal);
  girdleMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(girdleMesh);
  girdleGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.012 * S, 0.038 * S],
    [0.018 * S, 0.048 * S],
    [0, 0.054 * S]
  ], 10);

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const stud = makeMesh(`pw_bezel_stud_${i + 1}`, studGeo, matMetalDark);
    stud.position.set(
      Math.cos(a) * (L.rGallery + 0.004 * S),
      L.stepTopY + L.galleryH * 0.56,
      Math.sin(a) * (L.rGallery + 0.004 * S)
    );
    animGroup.add(stud);

    const aCard = i * Math.PI * 0.5;
    const pillar = makeMesh(`pw_inner_pillar_${i + 1}`, pillarGeo, matMetal);
    pillar.position.set(
      Math.cos(aCard) * (L.rStage - 0.032 * S),
      L.stageTopY - 0.004 * S,
      Math.sin(aCard) * (L.rStage - 0.032 * S)
    );
    animGroup.add(pillar);
  }
  studGeo.dispose();
  pillarGeo.dispose();

  if (hasCornerFeet) {
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.056 * S, L.footH * 0.45],
      [0.048 * S, L.footH + 0.008 * S],
      [0, L.footH + 0.008 * S]
    ], 14));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`pw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.22 * S, 0.012 * S, 2, smooth));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`pw_side_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
      lug.position.set(sx * (L.plinthW * 0.5 + 0.010 * S), L.plinthY0 + L.plinthH * 0.5, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  if (hasArmillaryRings) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringGeoA = new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, lodSeg(28, 18));
    const ringA = markNamedPart(makeMesh('pw_armillary_ring_a', ringGeoA, matMetal));
    ringA.rotation.set(0.42, 0, 0.28);
    ringPivot.add(ringA);
    ringGeoA.dispose();

    const ringGeoB = new THREE.TorusGeometry(L.rRing * 0.86, 0.011 * S, 8, lodSeg(26, 16));
    const ringB = makeMesh('pw_armillary_ring_b', ringGeoB, matMetalDark);
    ringB.rotation.set(-0.55, Math.PI * 0.35, -0.22);
    ringPivot.add(ringB);
    ringGeoB.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = makeMesh(`pw_armillary_node_${i + 1}`, nodeGeo, matCore, false);
      const localPt = new THREE.Vector3(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0).applyEuler(ringA.rotation);
      node.position.copy(localPt);
      ringPivot.add(node);
    }
    nodeGeo.dispose();

    const hubPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.rRing * 1.92, 8);
    const hubPin = makeMesh('pw_armillary_hub_axis', hubPinGeo, matMetalDark);
    ringPivot.add(hubPin);
    hubPinGeo.dispose();
  }

  const meniscusGeo = new THREE.TorusGeometry(L.rDome - 0.012 * S, 0.012 * S, 8, latheSeg);
  const meniscusMesh = makeMesh('pw_dome_meniscus', meniscusGeo, matMetal);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(0, L.stageTopY + 0.004 * S, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const domePts = [[0, 0], [L.rDome, 0]];
  const domeSteps = 14;
  for (let i = 1; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const phi = t * Math.PI * 0.5;
    const rx = Math.max(0, Math.cos(phi) * L.rDome);
    const ry = 0.024 * S + Math.sin(phi) * (L.domeH - 0.024 * S);
    domePts.push([rx, ry]);
  }
  domePts.push([0, L.domeH]);
  const domeGeo = makeLatheProfile(domePts, latheSeg);
  const domeMesh = markNamedPart(makeMesh('pw_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.stageTopY - 0.012 * S, 0);
  domeMesh.renderOrder = 3;
  animGroup.add(domeMesh);
  domeGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.domeTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_paperweight_main',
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