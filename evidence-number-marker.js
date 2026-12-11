// Asset: evidence_number_marker | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'evidence_number_marker',
  name: 'Evidence Number Marker',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'forensic_marker', 'customizable_colorway'],
  sceneTags: ['detective', 'mystery', 'forensic', 'evidence', 'marker', 'crime_scene', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the forensic evidence marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forensic_yellow',
      options: ['forensic_yellow', 'crime_orange', 'lab_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasPhotoScaleBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasUvBeaconClip: {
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
      label: 'Forensic Yellow Marker #01',
      values: { colorway: 'forensic_yellow', accentColor: '', tentHeight: 0.38, hasPhotoScaleBase: true, hasUvBeaconClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Tent',
      values: { colorway: 'lab_white', accentColor: '', tentHeight: 0.30, hasPhotoScaleBase: false, hasUvBeaconClip: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall High-Vis Crime Marker',
      values: { colorway: 'crime_orange', accentColor: '', tentHeight: 0.48, hasPhotoScaleBase: true, hasUvBeaconClip: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night UV Beacon Marker',
      values: { colorway: 'forensic_yellow', accentColor: '#A371F7', tentHeight: 0.40, hasPhotoScaleBase: true, hasUvBeaconClip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Scale Lab Marker',
      values: { colorway: 'lab_white', accentColor: '#00E5FF', tentHeight: 0.44, hasPhotoScaleBase: true, hasUvBeaconClip: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'forensic_magnifying_glass',
    'crime_scene_evidence_bag',
    'uv_forensic_flashlight',
    'fingerprint_dusting_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forensic_yellow', 'crime_orange', 'lab_white'], 'forensic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentHeight = clamp(options.tentHeight, 0.30, 0.48, 0.38);
  const hasPhotoScaleBase = options.hasPhotoScaleBase !== undefined ? Boolean(options.hasPhotoScaleBase) : true;
  const hasUvBeaconClip = options.hasUvBeaconClip !== undefined ? Boolean(options.hasUvBeaconClip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentHeight, hasPhotoScaleBase, hasUvBeaconClip, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    forensic_yellow: { body: '#F4C430', trim: '#2A2F38', metal: '#B4C0CC', brass: '#D4A24C', glow: '#A371F7', ink: '#1B1E24', cardBg: '#F4C430' },
    crime_orange:    { body: '#F26B2E', trim: '#252A33', metal: '#A8B5C2', brass: '#D8A84E', glow: '#FF9E2C', ink: '#171A20', cardBg: '#F26B2E' },
    lab_white:       { body: '#EEF2F7', trim: '#2E3642', metal: '#B8C4D0', brass: '#C99A44', glow: '#00E5FF', ink: '#1B222C', cardBg: '#EEF2F7' }
  };
  const pal = PALETTES[colorway] || PALETTES.forensic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = tentHeight * S;
  const W = H * 0.78;
  const panelThick = 0.018 * S;
  const footH = 0.018 * S;
  const halfSpreadZ = H * 0.38;
  const spineY = H;
  const rSpine = panelThick * 0.92;
  const dy = spineY - footH * 0.5;
  const panelLen = Math.hypot(dy, halfSpreadZ);
  const tiltRad = Math.atan2(halfSpreadZ, dy);
  const braceY = footH + (spineY - footH) * 0.34;
  const braceZ = halfSpreadZ * (spineY - braceY) / dy;
  const scaleH = 0.012 * S;
  const scaleD = 0.048 * S;
  const scaleZ = halfSpreadZ + scaleD * 0.5 + 0.016 * S;

  const L = strictLayout({
    S, H, W, panelThick, footH, halfSpreadZ, spineY, rSpine,
    panelLen, tiltRad, braceY, braceZ, scaleH, scaleD, scaleZ,
    hasPhotoScaleBase, hasUvBeaconClip
  });

  const matBody = makeMat('mat_marker_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_marker_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_marker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_marker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_marker_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_marker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forensic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_marker_body) matByName.mat_marker_body.color.set(p.body);
    if (matByName.mat_marker_rubber) matByName.mat_marker_rubber.color.set(p.trim);
    if (matByName.mat_marker_metal) matByName.mat_marker_metal.color.set(p.metal);
    if (matByName.mat_marker_brass) matByName.mat_marker_brass.color.set(p.brass);
    if (matByName.mat_marker_glow) {
      matByName.mat_marker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_marker_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_marker_glow, gHex, 1.45);
    }
  });

  const drawMarkerFace = (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.ink;
    ctx2d.fillRect(26, 26, w - 52, 62);
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EVIDENCE', w * 0.5, 58, w - 88);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 230px sans-serif';
    ctx2d.fillText('01', w * 0.5, h * 0.53, w - 90);

    const barY = h - 94;
    const barX = 44;
    const barW = w - 88;
    const cells = 8;
    const cellW = barW / cells;
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(barX, barY, barW, 34);
    for (let i = 0; i < cells; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? pal.ink : '#FFFFFF';
      ctx2d.fillRect(barX + i * cellW, barY, cellW, 34);
    }
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SCALE 10 CM', w * 0.5, h - 38, w - 96);
  };

  const matFaceDecal = makeCanvasDecal('mat_marker_face_decal', drawMarkerFace, {
    width: 512, height: 512, roughness: 0.44, metalness: 0.02
  });

  const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.panelLen, L.panelThick, 0.008 * S, 2, 2.4));
  const midY = (L.spineY + L.footH * 0.5) * 0.5;
  const decalW = L.W * 0.84;
  const decalH = L.panelLen * 0.78;

  const frontLeafGroup = makeGroup('marker_leaf_front');
  const frontPanel = markNamedPart(makeMesh('marker_panel_front', panelGeo, matBody));
  frontLeafGroup.add(frontPanel);
  mountSurfaceDecal('marker_decal_front', frontPanel, matFaceDecal, [decalW, decalH], {
    face: '+z', surfaceOffset: 0.004 * S, parent: frontLeafGroup
  });
  frontLeafGroup.position.set(0, midY, L.halfSpreadZ * 0.5);
  frontLeafGroup.rotation.x = -L.tiltRad;
  animGroup.add(frontLeafGroup);

  const backLeafGroup = makeGroup('marker_leaf_back');
  const backPanel = markNamedPart(makeMesh('marker_panel_back', panelGeo, matBody));
  backLeafGroup.add(backPanel);
  mountSurfaceDecal('marker_decal_back', backPanel, matFaceDecal, [decalW, decalH], {
    face: '-z', surfaceOffset: 0.004 * S, parent: backLeafGroup
  });
  backLeafGroup.position.set(0, midY, -L.halfSpreadZ * 0.5);
  backLeafGroup.rotation.x = L.tiltRad;
  animGroup.add(backLeafGroup);
  panelGeo.dispose();

  const spineLen = L.W + 0.012 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -spineLen * 0.5],
    [L.rSpine * 0.86, -spineLen * 0.5],
    [L.rSpine, -spineLen * 0.46],
    [L.rSpine, spineLen * 0.46],
    [L.rSpine * 0.86, spineLen * 0.5],
    [0, spineLen * 0.5]
  ], 16));
  const spineMesh = markNamedPart(makeMesh('marker_spine_ridge', spineGeo, matBody));
  spineMesh.position.set(0, L.spineY, 0);
  spineMesh.rotation.z = -Math.PI * 0.5;
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rSpine * 1.12, 0], [L.rSpine * 1.12, 0.014 * S], [L.rSpine * 0.92, 0.020 * S], [0, 0.020 * S]
  ], 14));
  const rRivet = 0.008 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`marker_spine_cap_${tag}`, capGeo, matMetal);
    cap.position.set(sx * (L.W * 0.5 - 0.002 * S), L.spineY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);

    const rivet = makeMesh(`marker_spine_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.W * 0.5 + 0.017 * S), L.spineY, 0);
    animGroup.add(rivet);

    const pip = makeMesh(`marker_spine_pip_${tag}`, pipGeo, matGlow, false);
    pip.position.set(sx * (L.W * 0.34), L.spineY + L.rSpine - 0.001 * S, 0);
    animGroup.add(pip);
  }
  capGeo.dispose();
  rivetGeo.dispose();
  pipGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.046 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`marker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.W * 0.40), L.footH * 0.5, sz * L.halfSpreadZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const braceX = L.W * 0.38;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const knuckle = makeMesh(`marker_hinge_${tag}_${sz > 0 ? 'f' : 'b'}`, knuckleGeo, matMetal);
      knuckle.position.set(sx * braceX, L.braceY, sz * (L.braceZ - 0.004 * S));
      animGroup.add(knuckle);
    }
    const sideStrut = makeStrutBetween(
      `marker_brace_${tag}`,
      [sx * braceX, L.braceY, -(L.braceZ - 0.004 * S)],
      [sx * braceX, L.braceY, +(L.braceZ - 0.004 * S)],
      0.0065 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(sideStrut);
  }
  knuckleGeo.dispose();

  markNamedPart(makeStrutBetween(
    'marker_crossbar',
    [-braceX, L.braceY, 0],
    [braceX, L.braceY, 0],
    0.007 * S,
    matMetal,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  ));

  if (L.hasPhotoScaleBase) {
    const matScaleDecal = makeCanvasDecal('mat_marker_scale_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F9FC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#181C22';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      const blocks = 10;
      const padX = 24;
      const bw = (w - padX * 2) / blocks;
      for (let i = 0; i < blocks; i++) {
        ctx2d.fillStyle = i % 2 === 0 ? '#181C22' : '#FFFFFF';
        ctx2d.fillRect(padX + i * bw, 18, bw, h * 0.42);
      }
      ctx2d.fillStyle = '#181C22';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FORENSIC PHOTO SCALE  |  CM', w * 0.5, h * 0.78, w - 48);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.02 });

    const scaleBarW = L.W * 0.94;
    const scaleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(scaleBarW, L.scaleH, L.scaleD, 0.004 * S, 1, 2.5));
    const scaleBar = markNamedPart(makeMesh('marker_photo_scale_bar', scaleBarGeo, matRubber));
    scaleBar.position.set(0, L.scaleH * 0.5, L.scaleZ);
    animGroup.add(scaleBar);
    scaleBarGeo.dispose();

    mountSurfaceDecal('marker_scale_decal', scaleBar, matScaleDecal, [scaleBarW * 0.90, L.scaleD * 0.80], {
      face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const clipLen = (L.scaleZ - L.halfSpreadZ) + 0.026 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, clipLen, 0.004 * S, 1, 2.6));
    const pinGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const clip = makeMesh(`marker_scale_clip_${tag}`, clipGeo, matMetal);
      clip.position.set(sx * (L.W * 0.34), L.scaleH * 0.85, (L.halfSpreadZ + L.scaleZ) * 0.5);
      animGroup.add(clip);

      const pin = makeMesh(`marker_scale_pin_${tag}`, pinGeo, matBrass);
      pin.position.set(sx * (L.W * 0.34), L.scaleH + 0.008 * S, L.halfSpreadZ + 0.012 * S);
      animGroup.add(pin);
    }
    clipGeo.dispose();
    pinGeo.dispose();
  }

  if (L.hasUvBeaconClip) {
    const beaconBaseY = L.spineY + L.rSpine * 0.45;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.044 * S, 0.007 * S, 1, 2.5));
    const clampMesh = markNamedPart(makeMesh('beacon_spine_clamp', clampGeo, matMetal));
    clampMesh.position.set(0, beaconBaseY, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const housingY = beaconBaseY + 0.028 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.4));
    const housingMesh = markNamedPart(makeMesh('beacon_housing', housingGeo, matRubber));
    housingMesh.position.set(0, housingY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const bezelY = housingY + 0.016 * S;
    const rBezel = 0.023 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rBezel, 0], [rBezel * 1.04, 0.010 * S], [rBezel * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 16));
    const bezelMesh = makeMesh('beacon_lens_bezel', bezelGeo, matMetal);
    bezelMesh.position.set(0, bezelY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bezelY + 0.016 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const rCore = 0.013 * S;
    const coreGeo = new THREE.SphereGeometry(rCore, 12, 10);
    const coreMesh = markNamedPart(makeMesh('beacon_uv_core', coreGeo, matGlow, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const rLens = 0.020 * S;
    const domeGeo = makeLatheProfile([
      [0, 0], [rLens, 0], [rLens * 0.98, 0.014 * S], [rLens * 0.72, 0.028 * S], [0, 0.033 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('beacon_lens_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, bezelY + 0.008 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
    const btnMesh = makeMesh('beacon_power_button', btnGeo, matBrass);
    btnMesh.position.set(0.040 * S, housingY, 0);
    animGroup.add(btnMesh);
    btnGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const screw = makeMesh(`beacon_clamp_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
      screw.position.set(sx * 0.032 * S, beaconBaseY, 0.021 * S);
      animGroup.add(screw);
    }
    screwGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.spineY * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_marker_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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