// Asset: brass_gramophone_horn | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted Victorian tabletop gramophone with hollow flared brass horn, spinning platter, articulated tonearm, crank & needle drawer.
export const meta = {
  id: 'brass_gramophone_horn',
  name: 'Brass Gramophone Horn',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'playable_audio_prop', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'gramophone', 'phonograph', 'brass', 'music', 'antique', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center turntable platter surface for vinyl discs or small tabletop props',
    interior_socket: 'Inside front brass-pull needle drawer for spare styli or small pickups',
    slot_1: 'Center mouth of the flared brass acoustic horn for musical note or soundwave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'antique_mahogany', 'victorian_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornFlare: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasNeedleDrawerAndRecord: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tonearmPlay: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Burnished Brass Gramophone',
      values: { colorway: 'burnished_brass', accentColor: '', hornFlare: 1.0, hasNeedleDrawerAndRecord: true, tonearmPlay: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parlor Phonograph',
      values: { colorway: 'antique_mahogany', accentColor: '', hornFlare: 0.80, hasNeedleDrawerAndRecord: false, tonearmPlay: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Concert Horn',
      values: { colorway: 'burnished_brass', accentColor: '', hornFlare: 1.25, hasNeedleDrawerAndRecord: true, tonearmPlay: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Salon Glow',
      values: { colorway: 'victorian_verdigris', accentColor: '#FF9E2C', hornFlare: 1.10, hasNeedleDrawerAndRecord: true, tonearmPlay: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bell Collector Edition',
      values: { colorway: 'antique_mahogany', accentColor: '#00E5FF', hornFlare: 1.20, hasNeedleDrawerAndRecord: false, tonearmPlay: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_record_stack',
    'antique_vacuum_tube_radio',
    'brass_metronome_clock',
    'velvet_record_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'antique_mahogany', 'victorian_verdigris'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornFlare = clamp(options.hornFlare, 0.80, 1.25, 1.0);
  const hasNeedleDrawerAndRecord = options.hasNeedleDrawerAndRecord !== undefined ? Boolean(options.hasNeedleDrawerAndRecord) : true;
  const tonearmPlay = clamp(options.tonearmPlay, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornFlare, hasNeedleDrawerAndRecord, tonearmPlay, nightMode, scale: scaleVal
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
    burnished_brass: {
      brass: '#DCA648', brassDark: '#9A6D28', wood: '#8B5630', woodDark: '#5E381D',
      iron: '#3A414A', felt: '#2E6F40', vinyl: '#20242B', label: '#C93B4B', glow: '#FF9E2C'
    },
    antique_mahogany: {
      brass: '#E2B45A', brassDark: '#8F6224', wood: '#6B2F22', woodDark: '#471D14',
      iron: '#343942', felt: '#8C2D38', vinyl: '#1D2026', label: '#D4A24C', glow: '#FFB84D'
    },
    victorian_verdigris: {
      brass: '#B89B5E', brassDark: '#4B7D6E', wood: '#5A4A3A', woodDark: '#3B3025',
      iron: '#2E363E', felt: '#2A5D68', vinyl: '#1E232A', label: '#E2C285', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.40);
  const footH = 0.036 * S;
  const skirtW = 0.44 * S;
  const skirtH = 0.042 * S;
  const bodyW = 0.39 * S;
  const bodyH = 0.148 * S;
  const crownW = 0.43 * S;
  const crownH = 0.034 * S;
  const deckY = footH + skirtH + bodyH + crownH;
  const rPlatter = 0.152 * S;
  const platterH = 0.022 * S;
  const platterZ = 0.012 * S;
  const rRecord = 0.142 * S;
  const bracketTopY = deckY + 0.142 * S;
  const bracketZ = -bodyW * 0.5 + 0.032 * S;
  const hornTiltRad = 0.44;
  const hornCollarY = bracketTopY + 0.095 * S;
  const hornCollarZ = bracketZ + 0.035 * S;
  const hornLen = 0.44 * S;
  const rThroat = 0.028 * S;
  const rBell = 0.195 * hornFlare * S;
  const L = strictLayout({
    S, smoothVal, footH, skirtW, skirtH, bodyW, bodyH, crownW, crownH, deckY,
    rPlatter, platterH, platterZ, rRecord, bracketTopY, bracketZ,
    hornTiltRad, hornCollarY, hornCollarZ, hornLen, rThroat, rBell
  });

  const matBrass = makeMat('mat_gramo_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_gramo_brass_dark', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_gramo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_gramo_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matIron = makeMat('mat_gramo_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.82
  });
  const matFelt = makeMat('mat_gramo_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matVinyl = makeMat('mat_gramo_vinyl', 'secondary_trim', {
    color: pal.vinyl, roughness: 0.16, metalness: 0.12
  });
  const matGlow = makeMat('mat_gramo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matNameplateDecal = makeCanvasDecal('mat_gramo_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCA648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9A6D28';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL PHONOGRAPH', w * 0.5, h * 0.42, w - 56);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('MODEL NO. 1898', w * 0.5, h * 0.68, w - 72);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45 });

  const matRecordLabelDecal = makeCanvasDecal('mat_gramo_record_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CONCERT', cx, cy - 36, r * 1.35);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('78 RPM', cx, cy + 52, r * 1.2);
    ctx2d.fillStyle = '#20242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  const matMicaDecal = makeCanvasDecal('mat_gramo_mica_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9A6D28';
    ctx2d.lineWidth = 6;
    for (const frac of [0.36, 0.26, 0.16]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCA648';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gramo_brass) matByName.mat_gramo_brass.color.set(p.brass);
    if (matByName.mat_gramo_brass_dark) matByName.mat_gramo_brass_dark.color.set(p.brassDark);
    if (matByName.mat_gramo_wood) matByName.mat_gramo_wood.color.set(p.wood);
    if (matByName.mat_gramo_wood_dark) matByName.mat_gramo_wood_dark.color.set(p.woodDark);
    if (matByName.mat_gramo_iron) matByName.mat_gramo_iron.color.set(p.iron);
    if (matByName.mat_gramo_felt) matByName.mat_gramo_felt.color.set(p.felt);
    if (matByName.mat_gramo_vinyl) matByName.mat_gramo_vinyl.color.set(p.vinyl);
    if (matByName.mat_gramo_glow) {
      matByName.mat_gramo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gramo_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_gramo_glow, gHex, 1.40);
    }
  });

  // ---- 1. Stepped Hardwood Cabinet Plinth & Feet ----
  const cabinetGroup = makeGroup('cabinet_plinth_group');
  animGroup.add(cabinetGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.030 * S, 0.024 * S],
    [0.020 * S, L.footH],
    [0, L.footH]
  ], lodSeg(14, 10));
  const footOffset = L.skirtW * 0.5 - 0.052 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrassDark);
      foot.position.set(sx * footOffset, 0, sz * footOffset);
      cabinetGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtW, L.skirtH, L.skirtW, 0.012 * S, 2, L.smoothVal));
  const skirtMesh = markNamedPart(makeMesh('cabinet_base_skirt', skirtGeo, matWoodDark));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  cabinetGroup.add(skirtMesh);
  skirtGeo.dispose();

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyW, 0.014 * S, 2, L.smoothVal, 0.96);
  const bodyMesh = markNamedPart(makeMesh('cabinet_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.footH + L.skirtH + L.bodyH * 0.5, 0);
  cabinetGroup.add(bodyMesh);
  bodyGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownW, 0.010 * S, 2, L.smoothVal));
  const crownMesh = markNamedPart(makeMesh('cabinet_top_crown', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.footH + L.skirtH + L.bodyH + L.crownH * 0.5, 0);
  cabinetGroup.add(crownMesh);
  crownGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH + 0.008 * S, 0.034 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const cornerDist = L.bodyW * 0.5 - 0.012 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`cabinet_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBrass);
      pilaster.position.set(sx * cornerDist, L.footH + L.skirtH + L.bodyH * 0.5, sz * cornerDist);
      cabinetGroup.add(pilaster);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const riv = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrassDark);
        riv.position.set(sx * cornerDist, L.footH + L.skirtH + L.bodyH * ryFrac, sz * (L.bodyW * 0.5 + 0.008 * S));
        cabinetGroup.add(riv);
      }
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  const backPanelGeo = makeRecessedPanel(L.bodyW * 0.66, L.bodyH * 0.68, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const backPanel = makeMesh('cabinet_back_panel', backPanelGeo, matWoodDark);
  backPanel.position.set(0, L.footH + L.skirtH + L.bodyH * 0.5, -L.bodyW * 0.5 - 0.002 * S);
  cabinetGroup.add(backPanel);
  backPanelGeo.dispose();

  const leftPanelGeo = makeRecessedPanel(0.022 * S, L.bodyH * 0.68, L.bodyW * 0.66, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
  const leftPanel = makeMesh('cabinet_left_panel', leftPanelGeo, matWoodDark);
  leftPanel.position.set(-L.bodyW * 0.5 - 0.002 * S, L.footH + L.skirtH + L.bodyH * 0.5, 0);
  cabinetGroup.add(leftPanel);
  leftPanelGeo.dispose();

  const plateOffsetY = hasNeedleDrawerAndRecord ? 0.036 * S : 0.0;
  mountSurfaceDecal('cabinet_front_nameplate', bodyMesh, matNameplateDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, plateOffsetY],
    surfaceOffset: 0.005 * S,
    parent: cabinetGroup
  });

  // Warm Pilot Indicator Jewel on front-left top deck
  const pilotBezelGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(14, 10));
  const pilotBezel = makeMesh('deck_pilot_bezel', pilotBezelGeo, matBrass);
  pilotBezel.position.set(-0.145 * S, L.deckY - 0.004 * S, 0.142 * S);
  cabinetGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotJewel = markNamedPart(makeMesh('deck_pilot_jewel', new THREE.SphereGeometry(0.011 * S, 12, 8), matGlow, false));
  pilotJewel.position.set(-0.145 * S, L.deckY + 0.012 * S, 0.142 * S);
  cabinetGroup.add(pilotJewel);

  // ---- 2. Optional Sliding Brass Needle Drawer (Structure Knob) ----
  let drawerSocketParent = animGroup;
  let drawerSocketPos = [0, L.footH + L.skirtH + L.bodyH * 0.35, L.bodyW * 0.5];
  if (hasNeedleDrawerAndRecord) {
    const drawerY = L.footH + L.skirtH + L.bodyH * 0.28;
    const drawerW = 0.155 * S;
    const drawerH = 0.048 * S;
    const drawerD = 0.085 * S;

    const bezelGeo = makeRecessedPanel(drawerW + 0.026 * S, drawerH + 0.022 * S, 0.024 * S, 0.012 * S, 0.016 * S, 0.004 * S, { upAxis: '+z' });
    const drawerBezel = makeMesh('needle_drawer_bezel', bezelGeo, matBrassDark);
    drawerBezel.position.set(0, drawerY, L.bodyW * 0.5 - 0.002 * S);
    cabinetGroup.add(drawerBezel);
    bezelGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_needle_pivot', animGroup, [0, drawerY, L.bodyW * 0.5], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.075 * S] },
      defaultOpenRatio: tonearmPlay < 0.35 ? 0.55 : 0.12
    }));
    const drawerSlideZ = (tonearmPlay < 0.35 ? 0.042 : 0.008) * S;
    const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_needle_offset', { rot: [0, 0, 0], pos: [0, 0, drawerSlideZ] });

    const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.012 * S, drawerH * 0.68, 0.004 * S, { upAxis: '+y' });
    const drawerBox = markNamedPart(makeMesh('needle_drawer_box', drawerBoxGeo, matWoodDark));
    drawerBox.position.set(0, 0, -drawerD * 0.5 + 0.016 * S);
    drawerOffset.add(drawerBox);
    drawerBoxGeo.dispose();

    const pullGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.007 * S, 0.010 * S], [0.013 * S, 0.018 * S], [0.010 * S, 0.024 * S], [0, 0.025 * S]
    ], lodSeg(12, 8));
    const drawerPull = makeMesh('needle_drawer_pull', pullGeo, matBrass);
    drawerPull.rotation.x = Math.PI * 0.5;
    drawerPull.position.set(0, 0, 0.014 * S);
    drawerOffset.add(drawerPull);
    pullGeo.dispose();

    drawerSocketParent = drawerOffset;
    drawerSocketPos = [0, 0.006 * S, -0.018 * S];
  }

  // ---- 3. Turntable Platter, Felt Mat, Optional Vinyl Record & Spindle ----
  const collarGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.012 * S], [0.044 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(18, 12));
  const platterCollar = makeMesh('turntable_base_collar', collarGeo, matBrassDark);
  platterCollar.position.set(0, L.deckY - 0.004 * S, L.platterZ);
  cabinetGroup.add(platterCollar);
  collarGeo.dispose();

  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [0, L.deckY + 0.010 * S, L.platterZ], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.96, 0],
    [L.rPlatter, 0.005 * S],
    [L.rPlatter, L.platterH - 0.004 * S],
    [L.rPlatter * 0.97, L.platterH],
    [0, L.platterH]
  ], lodSeg(28, 18));
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matBrass));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const feltGeo = makeLatheProfile([
    [0, 0], [L.rPlatter * 0.94, 0], [L.rPlatter * 0.93, 0.005 * S], [0, 0.005 * S]
  ], lodSeg(24, 16));
  const feltMesh = makeMesh('turntable_felt_mat', feltGeo, matFelt);
  feltMesh.position.set(0, L.platterH - 0.001 * S, 0);
  platterPivot.add(feltMesh);
  feltGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.007 * S, 0.010 * S], [0.005 * S, 0.036 * S], [0.002 * S, 0.044 * S], [0, 0.045 * S]
  ], lodSeg(12, 8));
  const spindleMesh = makeMesh('turntable_spindle', spindleGeo, matBrass);
  spindleMesh.position.set(0, L.platterH + 0.002 * S, 0);
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  if (hasNeedleDrawerAndRecord) {
    const discGeo = makeLatheProfile([
      [0, 0], [L.rRecord, 0], [L.rRecord, 0.006 * S], [L.rRecord * 0.98, 0.007 * S], [0, 0.007 * S]
    ], lodSeg(28, 18));
    const recordMesh = markNamedPart(makeMesh('vinyl_record_disc', discGeo, matVinyl));
    recordMesh.position.set(0, L.platterH + 0.004 * S, 0);
    platterPivot.add(recordMesh);
    discGeo.dispose();

    mountSurfaceDecal('vinyl_record_label', recordMesh, matRecordLabelDecal, [0.088 * S, 0.088 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: platterPivot
    });

    const tinGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.025 * S, 0.012 * S], [0.023 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 10));
    const needleTin = makeMesh('deck_needle_tin', tinGeo, matBrass);
    needleTin.position.set(-0.138 * S, L.deckY - 0.002 * S, -0.095 * S);
    cabinetGroup.add(needleTin);
    tinGeo.dispose();
  }

  // ---- 4. Speed Control Brake Lever (Mandatory hinge_mechanism lever_pivot) ----
  const leverBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, -0.016 * S], [0.024 * S, -0.016 * S], [0.018 * S, 0.022 * S], [-0.018 * S, 0.022 * S]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const leverBase = makeMesh('speed_lever_quadrant', leverBaseGeo, matBrassDark);
  leverBase.position.set(0.148 * S, L.deckY + 0.002 * S, 0.138 * S);
  cabinetGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.148 * S, L.deckY + 0.008 * S, 0.138 * S], {
    role: 'speed_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    defaultOpenRatio: tonearmPlay
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [0, 0, (0.5 - tonearmPlay) * 0.52] });

  const leverStem = makeStrutBetween('speed_lever_arm', [0, -0.006 * S, 0], [0, 0.048 * S, 0], [0.005 * S, 0.004 * S], matBrass, {
    embed: 0.004 * S, parent: leverOffset
  });
  leverStem.castShadow = true;

  const leverKnob = makeMesh('speed_lever_knob', new THREE.SphereGeometry(0.011 * S, 10, 8), matWoodDark);
  leverKnob.position.set(0, 0.052 * S, 0);
  leverOffset.add(leverKnob);

  // ---- 5. Winding Hand Crank on +X Side ----
  const crankY = L.footH + L.skirtH + L.bodyH * 0.52;
  const crankEscGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(14, 10));
  const crankEsc = makeMesh('crank_escutcheon', crankEscGeo, matBrass);
  crankEsc.rotation.z = -Math.PI * 0.5;
  crankEsc.position.set(L.bodyW * 0.5 - 0.006 * S, crankY, 0.015 * S);
  cabinetGroup.add(crankEsc);
  crankEscGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.bodyW * 0.5 + 0.014 * S, crankY, 0.015 * S], {
    role: 'winding_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const crankArmGeo = makeTaperedTube([
    [-0.022 * S, 0, 0],
    [0.042 * S, 0, 0],
    [0.056 * S, -0.052 * S, 0.014 * S],
    [0.068 * S, -0.088 * S, 0.022 * S],
    [0.095 * S, -0.088 * S, 0.022 * S]
  ], [0.008 * S, 0.008 * S, 0.007 * S, 0.007 * S, 0.006 * S], lodSeg(18, 12), lodSeg(10, 8));
  const crankArm = markNamedPart(makeMesh('winding_crank_arm', crankArmGeo, matIron));
  crankPivot.add(crankArm);
  crankArmGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.015 * S, 0.022 * S], [0.016 * S, 0.048 * S], [0.010 * S, 0.062 * S], [0, 0.064 * S]
  ], lodSeg(14, 10));
  const crankHandle = makeMesh('winding_crank_handle', handleGeo, matWoodDark);
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(0.088 * S, -0.088 * S, 0.022 * S);
  crankPivot.add(crankHandle);
  handleGeo.dispose();

  // ---- 6. Rear Cast-Iron Horn Support Bracket (Back-3/4 Focal Detail) ----
  const bracketBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.072 * S, 0.006 * S, 1, 2.5));
  const bracketBase = markNamedPart(makeMesh('rear_bracket_base', bracketBaseGeo, matIron));
  bracketBase.position.set(0, L.deckY + 0.008 * S, L.bracketZ);
  cabinetGroup.add(bracketBase);
  bracketBaseGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bracket_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * 0.042 * S, L.deckY + 0.020 * S, L.bracketZ + sz * 0.022 * S);
      cabinetGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const bracketArmGeo = makeTaperedTube([
    [0, L.deckY, L.bracketZ],
    [0, L.deckY + 0.065 * S, L.bracketZ - 0.036 * S],
    [0, L.bracketTopY - 0.025 * S, L.bracketZ - 0.044 * S],
    [0, L.bracketTopY, L.bracketZ - 0.008 * S],
    [0, L.bracketTopY + 0.024 * S, L.bracketZ + 0.012 * S]
  ], [0.024 * S, 0.020 * S, 0.018 * S, 0.020 * S, 0.024 * S], lodSeg(18, 12), lodSeg(12, 8));
  const bracketArm = markNamedPart(makeMesh('rear_bracket_arm', bracketArmGeo, matIron));
  cabinetGroup.add(bracketArm);
  bracketArmGeo.dispose();

  const bracketFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0], [0.012 * S, 0.022 * S], [0.008 * S, 0.125 * S], [-0.042 * S, 0.105 * S], [-0.022 * S, 0.055 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const bracketFin = makeMesh('rear_bracket_scroll', bracketFinGeo, matBrassDark);
  bracketFin.position.set(0, L.deckY + 0.012 * S, L.bracketZ);
  cabinetGroup.add(bracketFin);
  bracketFinGeo.dispose();

  // ---- 7. Articulated Goose-Neck Tonearm & Reproducer Soundbox ----
  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [0, L.bracketTopY + 0.012 * S, L.bracketZ + 0.012 * S], {
    role: 'tonearm_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-28, 22] },
    defaultOpenRatio: tonearmPlay
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', { rot: [0, (0.65 - tonearmPlay) * 0.36, 0] });

  const taCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [0.026 * S, -0.012 * S], [0.028 * S, 0.014 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(16, 10));
  const taCollar = makeMesh('tonearm_elbow_collar', taCollarGeo, matBrassDark);
  tonearmOffset.add(taCollar);
  taCollarGeo.dispose();

  const soundboxY = L.deckY + L.platterH + 0.042 * S - (L.bracketTopY + 0.012 * S);
  const soundboxZ = L.platterZ + 0.055 * S - (L.bracketZ + 0.012 * S);
  const soundboxX = 0.068 * S;

  const tonearmGeo = makeTaperedTube([
    [0, 0, 0],
    [0.018 * S, -0.014 * S, 0.055 * S],
    [0.052 * S, soundboxY + 0.028 * S, soundboxZ * 0.68],
    [soundboxX, soundboxY + 0.012 * S, soundboxZ - 0.012 * S],
    [soundboxX, soundboxY, soundboxZ]
  ], [0.018 * S, 0.015 * S, 0.012 * S, 0.010 * S, 0.011 * S], lodSeg(18, 12), lodSeg(12, 8));
  const tonearmMesh = markNamedPart(makeMesh('tonearm_tube', tonearmGeo, matBrass));
  tonearmOffset.add(tonearmMesh);
  tonearmGeo.dispose();

  const soundboxGeo = makeLatheProfile([
    [0, -0.010 * S], [0.026 * S, -0.010 * S], [0.030 * S, 0], [0.028 * S, 0.012 * S], [0.024 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(18, 12));
  const soundboxMesh = markNamedPart(makeMesh('reproducer_soundbox', soundboxGeo, matBrass));
  soundboxMesh.position.set(soundboxX, soundboxY, soundboxZ);
  soundboxMesh.rotation.set(0.32, -0.45, Math.PI * 0.5);
  tonearmOffset.add(soundboxMesh);
  soundboxGeo.dispose();

  mountSurfaceDecal('soundbox_mica_face', soundboxMesh, matMicaDecal, [0.044 * S, 0.044 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: soundboxMesh
  });

  makeStrutBetween(
    'reproducer_stylus_needle',
    [soundboxX, soundboxY - 0.010 * S, soundboxZ],
    [soundboxX - 0.012 * S, soundboxY - 0.032 * S, soundboxZ + 0.008 * S],
    [0.003 * S, 0.0014 * S],
    matIron,
    { embed: 0.003 * S, parent: tonearmOffset }
  );

  // ---- 8. Iconic Hollow Flared Brass Morning-Glory Horn ----
  const hornGroup = makeGroup('brass_horn_assembly');
  animGroup.add(hornGroup);

  const elbowGeo = makeTaperedTube([
    [0, L.bracketTopY - 0.006 * S, L.bracketZ + 0.006 * S],
    [0, L.bracketTopY + 0.042 * S, L.bracketZ - 0.018 * S],
    [0, L.hornCollarY - 0.018 * S, L.hornCollarZ - 0.024 * S],
    [0, L.hornCollarY, L.hornCollarZ]
  ], [0.024 * S, 0.025 * S, 0.027 * S, L.rThroat], lodSeg(16, 10), lodSeg(14, 10));
  const elbowMesh = markNamedPart(makeMesh('horn_gooseneck_elbow', elbowGeo, matBrassDark));
  hornGroup.add(elbowMesh);
  elbowGeo.dispose();

  const hornAxisNode = makeGroup('horn_bell_axis_frame');
  hornAxisNode.position.set(0, L.hornCollarY, L.hornCollarZ);
  hornAxisNode.rotation.x = Math.PI * 0.5 - L.hornTiltRad;
  hornGroup.add(hornAxisNode);

  const hornCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rThroat * 1.32, -0.012 * S], [L.rThroat * 1.42, 0.004 * S],
    [L.rThroat * 1.34, 0.020 * S], [L.rThroat * 1.16, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(18, 12));
  const hornCollar = makeMesh('horn_coupling_collar', hornCollarGeo, matBrassDark);
  hornAxisNode.add(hornCollar);
  hornCollarGeo.dispose();

  const evalBellR = (u) => L.rThroat + (L.rBell - L.rThroat) * (0.14 * u + 0.86 * Math.pow(u, 2.35));
  const wallThick = 0.010 * S;
  const bellProfile = [[0, 0]];
  const bellSteps = 14;
  for (let i = 0; i <= bellSteps; i++) {
    const u = i / bellSteps;
    bellProfile.push([evalBellR(u), u * L.hornLen]);
  }
  // Rolled brass rim lip returning into the hollow acoustic interior
  bellProfile.push([L.rBell + 0.008 * S, L.hornLen + 0.006 * S]);
  bellProfile.push([L.rBell + 0.005 * S, L.hornLen + 0.016 * S]);
  bellProfile.push([L.rBell - 0.006 * S, L.hornLen + 0.014 * S]);
  for (let i = bellSteps; i >= 1; i--) {
    const u = i / bellSteps;
    const innerR = Math.max(0.010 * S, evalBellR(u) - wallThick);
    bellProfile.push([innerR, u * L.hornLen]);
  }
  bellProfile.push([0, 0.045 * S]);

  const hornBellGeo = makeLatheProfile(bellProfile, lodSeg(30, 20));
  const hornBellMesh = markNamedPart(makeMesh('brass_gramophone_bell', hornBellGeo, matBrass));
  hornAxisNode.add(hornBellMesh);
  hornBellGeo.dispose();

  // 8 Sculpted Morning-Glory Exterior Brass Flutes/Ribs
  const ribCount = 8;
  const ribPts = [];
  const ribRadii = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const rOuter = evalBellR(u) + 0.001 * S;
    ribPts.push([rOuter, u * L.hornLen, 0]);
    ribRadii.push((0.0045 + 0.0045 * u) * S);
  }
  const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(14, 10), lodSeg(6, 5));
  for (let rIdx = 0; rIdx < ribCount; rIdx++) {
    const rib = makeMesh(`horn_flute_rib_${rIdx + 1}`, ribGeo, matBrassDark);
    rib.rotation.y = (rIdx / ribCount) * Math.PI * 2;
    hornAxisNode.add(rib);
  }
  ribGeo.dispose();

  const midRingR = evalBellR(0.36) + 0.004 * S;
  const midRing = makeMesh('horn_mid_trim_ring', new THREE.TorusGeometry(midRingR, 0.007 * S, 8, lodSeg(24, 16)), matBrassDark);
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.hornLen * 0.36, 0);
  hornAxisNode.add(midRing);

  // Subtle Acoustic Resonance Glow Ring deep inside horn throat (nightMode hero accent)
  const throatGlowGeo = new THREE.TorusGeometry(L.rThroat * 0.92, 0.006 * S, 8, lodSeg(16, 12));
  const throatGlow = makeMesh('horn_throat_resonance_ring', throatGlowGeo, matGlow, false);
  throatGlow.rotation.x = Math.PI * 0.5;
  throatGlow.position.set(0, 0.075 * S, 0);
  hornAxisNode.add(throatGlow);
  throatGlowGeo.dispose();

  // ---- 9. Standard Sockets & Colliders ----
  const mouthY = L.hornCollarY + Math.sin(L.hornTiltRad) * L.hornLen;
  const mouthZ = L.hornCollarZ + Math.cos(L.hornTiltRad) * L.hornLen;

  addSocket('top_stack', platterPivot, [0, L.platterH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerSocketParent, drawerSocketPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, mouthY, mouthZ], [-L.hornTiltRad, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(cabinetGroup, {
    name: 'col_gramophone_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hornGroup, {
    name: 'col_gramophone_horn',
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