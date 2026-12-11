// Asset: wave_pendulum | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wave_pendulum',
  name: 'Kinetic Wave Pendulum',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'kinetic_sculpture', 'physics_demonstrator', 'customizable_colorway'],
  sceneTags: ['science', 'physics', 'pendulum', 'wave', 'kinetic', 'education', 'lab', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top harmonic crest for floating telemetry callouts or wave formula labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_walnut',
      options: ['brass_walnut', 'lab_titanium', 'obsidian_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pendulumCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 7,
      max: 13,
      step: 2
    },
    hasReleaseBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wavePhase: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Brass & Walnut Wave',
      values: { colorway: 'brass_walnut', accentColor: '', pendulumCount: 9, hasReleaseBar: true, wavePhase: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab 7-Bob',
      values: { colorway: 'lab_titanium', accentColor: '', pendulumCount: 7, hasReleaseBar: false, wavePhase: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 13-Bob Array',
      values: { colorway: 'brass_walnut', accentColor: '', pendulumCount: 13, hasReleaseBar: true, wavePhase: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Harmonic Night',
      values: { colorway: 'obsidian_neon', accentColor: '#00E5FF', pendulumCount: 11, hasReleaseBar: true, wavePhase: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Titanium Showcase',
      values: { colorway: 'lab_titanium', accentColor: '#FF9E2C', pendulumCount: 9, hasReleaseBar: false, wavePhase: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'newtons_cradle_desk',
    'brass_gyroscope_stand',
    'orrery_solar_model',
    'optical_prism_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_walnut', 'lab_titanium', 'obsidian_neon'], 'brass_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawCount = clampInt(options.pendulumCount, 7, 13, 9);
  const pendulumCount = rawCount % 2 === 0 ? Math.min(13, rawCount + 1) : rawCount;
  const hasReleaseBar = options.hasReleaseBar !== undefined ? Boolean(options.hasReleaseBar) : true;
  const wavePhase = clamp(options.wavePhase, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pendulumCount, hasReleaseBar, wavePhase, nightMode, scale: S
  });

  const PALETTES = {
    brass_walnut:  { plinth: '#6E4726', frame: '#3A414A', bob: '#D4A24C', trim: '#C89844', rubber: '#262A30', glow: '#FF9E2C', plaqueBg: '#1C1610' },
    lab_titanium:  { plinth: '#DDE3EA', frame: '#6F7B8A', bob: '#C6D2DF', trim: '#2F6FD6', rubber: '#2B313B', glow: '#00E5FF', plaqueBg: '#101824' },
    obsidian_neon: { plinth: '#232832', frame: '#384152', bob: '#8FA2B8', trim: '#4F5D73', rubber: '#171A21', glow: '#00E5FF', plaqueBg: '#0C111A' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = (0.78 + (pendulumCount - 7) * 0.072) * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.48 * S;
  const plinthTopY = footH + plinthH;
  const frameH = 0.76 * S;
  const beamY = plinthTopY + frameH;
  const beamH = 0.056 * S;
  const beamD = 0.068 * S;
  const pillarX = plinthW * 0.5 - 0.078 * S;
  const legSpreadZ = plinthD * 0.34;
  const spanHalfX = pillarX - 0.088 * S;
  const bobStepX = (spanHalfX * 2) / Math.max(1, pendulumCount - 1);
  const rBob = Math.min(0.030 * S, bobStepX * 0.39);
  const lenMin = frameH * 0.42;
  const lenMax = frameH * 0.74;
  const crestY = beamY + beamH * 0.5 + 0.068 * S;

  const L = strictLayout({
    S, pendulumCount, footH, plinthW, plinthH, plinthD, plinthTopY,
    frameH, beamY, beamH, beamD, pillarX, legSpreadZ, spanHalfX,
    bobStepX, rBob, lenMin, lenMax, crestY
  });

  const matPlinth = makeMat('mat_pend_plinth', colorway === 'brass_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: colorway === 'brass_walnut' ? 0.74 : 0.44,
    metalness: colorway === 'brass_walnut' ? 0.03 : 0.12
  });
  const matFrame = makeMat('mat_pend_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBob = makeMat('mat_pend_bob', 'metal_hardware', {
    color: pal.bob, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_pend_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pend_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCord = makeMat('mat_pend_cord', 'secondary_trim', {
    color: '#D8DEE6', roughness: 0.52, metalness: 0.24
  });
  const matGlass = makeMat('mat_pend_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_pend_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pend_plinth) matByName.mat_pend_plinth.color.set(p.plinth);
    if (matByName.mat_pend_frame) matByName.mat_pend_frame.color.set(p.frame);
    if (matByName.mat_pend_bob) matByName.mat_pend_bob.color.set(p.bob);
    if (matByName.mat_pend_trim) matByName.mat_pend_trim.color.set(p.trim);
    if (matByName.mat_pend_rubber) matByName.mat_pend_rubber.color.set(p.rubber);
    if (matByName.mat_pend_glow) {
      matByName.mat_pend_glow.color.set(g);
      setDayEmissive(matByName.mat_pend_glow, g, 0.25);
      setNightEmissive(matByName.mat_pend_glow, g, 1.45);
    }
  });

  // 1. Stepped Plinth, Corner Feet & Recessed Wave Trough
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('pendulum_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.036 * S, 0.018 * S, L.plinthD - 0.036 * S, 0.008 * S, 2, 2.5));
  const plinthApron = makeMesh('pendulum_plinth_apron', plinthApronGeo, matTrim);
  plinthApron.position.set(0, L.plinthTopY + 0.006 * S, 0);
  animGroup.add(plinthApron);
  plinthApronGeo.dispose();

  const troughW = L.spanHalfX * 2 + 0.08 * S;
  const troughD = L.plinthD * 0.50;
  const troughGeo = makeRecessedPanel(troughW, 0.032 * S, troughD, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('pendulum_wave_trough', troughGeo, matRubber));
  troughMesh.position.set(0, L.plinthTopY + 0.010 * S, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const ledStripGeo = makeRoundedBox(troughW - 0.06 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const ledStrip = makeMesh('pendulum_trough_led', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.plinthTopY + 0.012 * S, 0);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_pend_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let px = 20; px <= w - 20; px += 4) {
      const u = (px - 20) / (w - 40);
      const py = h * 0.5 + Math.sin(u * Math.PI * 3.0) * (h * 0.26);
      if (px === 20) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9AA6B8';
    ctx2d.lineWidth = 2;
    for (let t = 0; t <= 12; t++) {
      const tx = 24 + (t / 12) * (w - 48);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 8);
      ctx2d.lineTo(tx, t % 2 === 0 ? 22 : 16);
      ctx2d.stroke();
    }
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('pendulum_scale_inlay', troughMesh, matScaleDecal, [troughW - 0.065 * S, troughD * 0.36], {
    face: '+y', offsetUV: [0, troughD * 0.24], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.008 * S], [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pendulum_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), 0, sz * (L.plinthD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front Telemetry Plaque & Rear Calibration Plate (4-View Polish)
  const plaqueHousing = markNamedPart(makeMesh('pendulum_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.078 * S, 0.032 * S, 0.009 * S, 2, 2.5)), matTrim));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.009 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_pend_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HARMONIC WAVE PENDULUM', w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText(`N=${pendulumCount}  T = 2pi sqrt(L/g)`, w * 0.5, h * 0.78, w - 56);
  }, {
    width: 512, height: 144,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('pendulum_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPlate = markNamedPart(makeMesh('pendulum_rear_panel', makeRecessedPanel(0.30 * S, 0.070 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S), matFrame));
  rearPlate.rotation.y = Math.PI;
  mountOnBounds(rearPlate, plinthMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);

  const thumbGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.022 * S, 0.020 * S],
    [0.022 * S, 0.032 * S], [0.014 * S, 0.035 * S], [0, 0.035 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`pendulum_rear_leveler_${sx > 0 ? 'l' : 'r'}`, thumbGeo, matTrim);
    screw.position.set(sx * (L.plinthW * 0.34), L.plinthTopY + 0.004 * S, -L.plinthD * 0.39);
    animGroup.add(screw);
  }
  thumbGeo.dispose();

  // 2. Sculpted A-Frame End Pillars & Top Suspension Beam
  const socketGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.014 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.115 * S, 0.014 * S, 2, 2.5));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0], [0.065 * S, 0], [0.028 * S, 0.068 * S], [-0.028 * S, 0.068 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const baseFoot = makeMesh(`pendulum_pillar_socket_${tag}_${zTag}`, socketGeo, matTrim);
      baseFoot.position.set(px, L.plinthTopY + 0.004 * S, sz * L.legSpreadZ);
      animGroup.add(baseFoot);

      makeStrutBetween(
        `pendulum_aframe_leg_${tag}_${zTag}`,
        [px, L.plinthTopY + 0.024 * S, sz * L.legSpreadZ],
        [px, L.beamY - 0.006 * S, sz * 0.030 * S],
        [0.019 * S, 0.015 * S], matFrame,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const midY = L.plinthTopY + L.frameH * 0.42;
    const midZ = L.legSpreadZ * 0.58;
    makeStrutBetween(
      `pendulum_aframe_brace_${tag}`,
      [px, midY, -midZ], [px, midY, midZ],
      0.012 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const gusset = makeMesh(`pendulum_aframe_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(px, L.beamY - 0.115 * S, 0);
    animGroup.add(gusset);

    const yoke = markNamedPart(makeMesh(`pendulum_top_yoke_${tag}`, yokeGeo, matFrame));
    yoke.position.set(px, L.beamY, 0);
    animGroup.add(yoke);
  }
  socketGeo.dispose(); yokeGeo.dispose(); gussetGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2 + 0.04 * S, L.beamH, L.beamD, 0.014 * S, 2, 2.5));
  const beamMesh = markNamedPart(makeMesh('pendulum_top_beam', beamGeo, matPlinth));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const rodSpan = L.pillarX * 2 + 0.06 * S;
  const pivotRodGeo = makeLatheProfile([
    [0, -rodSpan * 0.5], [0.010 * S, -rodSpan * 0.5], [0.010 * S, rodSpan * 0.5], [0, rodSpan * 0.5]
  ], 12);
  const pivotRod = markNamedPart(makeMesh('pendulum_suspension_rod', pivotRodGeo, matTrim));
  pivotRod.rotation.z = -Math.PI * 0.5;
  pivotRod.position.set(0, L.beamY - L.beamH * 0.5 - 0.008 * S, 0);
  animGroup.add(pivotRod);
  pivotRodGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.018 * S], [0.018 * S, 0.032 * S],
    [0.024 * S, 0.052 * S], [0.012 * S, 0.070 * S], [0, 0.076 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`pendulum_beam_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.pillarX + 0.026 * S), L.beamY, 0);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // 3. Top Harmonic Crest & Orbiting Core Pivot
  const crestBaseGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.052 * S, 0.018 * S], [0.038 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const crestBase = markNamedPart(makeMesh('pendulum_crest_pedestal', crestBaseGeo, matTrim));
  crestBase.position.set(0, L.beamY + L.beamH * 0.5 - 0.004 * S, 0);
  animGroup.add(crestBase);
  crestBaseGeo.dispose();

  const crestHalo = makeMesh('pendulum_crest_halo', new THREE.TorusGeometry(0.054 * S, 0.007 * S, 8, 22), matTrim);
  crestHalo.position.set(0, L.crestY, 0);
  animGroup.add(crestHalo);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crestY, 0], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
  }));
  const coreGem = makeMesh('pendulum_harmonic_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGlow, false);
  const coreDome = makeMesh('pendulum_core_dome', new THREE.SphereGeometry(0.042 * S, 14, 10), matGlass, false);
  corePivot.add(coreGem, coreDome);

  // 4. Progressively Graded Wave Pendulum Array
  const bobProfile = [
    [0, -L.rBob],
    [L.rBob * 0.52, -L.rBob * 0.86],
    [L.rBob * 0.90, -L.rBob * 0.46],
    [L.rBob * 1.00, -L.rBob * 0.14],
    [L.rBob * 1.04, 0],
    [L.rBob * 1.00, L.rBob * 0.14],
    [L.rBob * 0.90, L.rBob * 0.46],
    [L.rBob * 0.52, L.rBob * 0.86],
    [L.rBob * 0.24, L.rBob * 1.02],
    [0, L.rBob * 1.12]
  ];
  const bobGeo = makeLatheProfile(bobProfile, 16);
  const bobRingGeo = new THREE.TorusGeometry(L.rBob * 1.02, L.rBob * 0.10, 6, 18);
  const collarGeo = makeLatheProfile([
    [0, -0.016 * S], [0.015 * S, -0.016 * S], [0.017 * S, -0.006 * S],
    [0.017 * S, 0.006 * S], [0.015 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);

  const pivotY = L.beamY - L.beamH * 0.5 - 0.008 * S;
  const cordSpreadX = Math.min(0.014 * S, L.bobStepX * 0.22);
  const maxSwingRad = 0.56;

  for (let i = 0; i < L.pendulumCount; i++) {
    const u = L.pendulumCount > 1 ? i / (L.pendulumCount - 1) : 0.5;
    const xPos = -L.spanHalfX + u * (L.spanHalfX * 2);
    const len = L.lenMin + (L.lenMax - L.lenMin) * (u * 0.62 + u * u * 0.38);
    const swayHz = 0.62 + (1.0 - u) * 0.24;
    const previewAngleX = wavePhase <= 0.02
      ? maxSwingRad * 0.72
      : Math.sin(wavePhase * Math.PI * 2.0 + u * Math.PI * 2.4) * maxSwingRad;

    const collar = makeMesh(`pendulum_collar_${i + 1}`, collarGeo, matFrame);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(xPos, pivotY, 0);
    animGroup.add(collar);

    const pPivot = mountPivotAtLocal(`pendulum_${i + 1}_pivot`, animGroup, [xPos, pivotY, 0], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-42, 42] },
      idleMotion: { swayAmpDeg: 28, swayHz }
    });
    if (i === 0 || i === Math.floor(L.pendulumCount * 0.5) || i === L.pendulumCount - 1) {
      markNamedPart(pPivot);
    }

    const pOffset = makeOffsetGroup(pPivot, `pendulum_${i + 1}_offset`, { rot: [previewAngleX, 0, 0] });

    makeStrutBetween(
      `pendulum_cord_${i + 1}_a`,
      [-cordSpreadX, 0, 0], [0, -len + L.rBob * 0.88, 0],
      0.0024 * S, matCord, { embed: 0.004 * S, radialSeg: 6, parent: pOffset, shadow: false }
    );
    makeStrutBetween(
      `pendulum_cord_${i + 1}_b`,
      [cordSpreadX, 0, 0], [0, -len + L.rBob * 0.88, 0],
      0.0024 * S, matCord, { embed: 0.004 * S, radialSeg: 6, parent: pOffset, shadow: false }
    );

    const bob = makeMesh(`pendulum_bob_${i + 1}`, bobGeo, matBob);
    bob.position.set(0, -len, 0);
    pOffset.add(bob);

    const eqRing = makeMesh(`pendulum_bob_ring_${i + 1}`, bobRingGeo, matGlow, false);
    eqRing.rotation.x = Math.PI * 0.5;
    eqRing.position.set(0, -len, 0);
    pOffset.add(eqRing);
  }
  bobGeo.dispose(); bobRingGeo.dispose(); collarGeo.dispose();

  // 5. Optional Synchronized Wave Release Paddle Bar (Structure Knob)
  if (hasReleaseBar) {
    const barHingeY = L.plinthTopY + 0.022 * S;
    const barHingeZ = L.plinthD * 0.5 - 0.056 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.040 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const bkt = makeMesh(`pendulum_release_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matFrame);
      bkt.position.set(sx * (L.spanHalfX + 0.038 * S), barHingeY - 0.006 * S, barHingeZ);
      animGroup.add(bkt);
    }
    bracketGeo.dispose();

    const releasePivot = markNamedPart(mountPivotAtLocal('release_bar_pivot', animGroup, [0, barHingeY, barHingeZ], {
      role: 'release_paddle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 18] },
      defaultOpenRatio: wavePhase <= 0.02 ? 0.0 : 1.0
    }));
    const releaseRotX = wavePhase <= 0.02 ? -0.78 : 0.14;
    const releaseOffset = makeOffsetGroup(releasePivot, 'release_bar_offset', { rot: [releaseRotX, 0, 0] });

    const armLen = 0.16 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `pendulum_release_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.spanHalfX + 0.022 * S), 0, 0],
        [sx * (L.spanHalfX + 0.022 * S), armLen, -0.022 * S],
        0.008 * S, matTrim, { embed: 0.008 * S, radialSeg: 8, parent: releaseOffset }
      );
    }

    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanHalfX * 2 + 0.072 * S, 0.024 * S, 0.034 * S, 0.007 * S, 2, 2.5));
    const paddle = markNamedPart(makeMesh('pendulum_release_paddle', paddleGeo, matPlinth));
    paddle.position.set(0, armLen, -0.022 * S);
    releaseOffset.add(paddle);
    paddleGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    const grip = makeMesh('pendulum_release_grip', gripGeo, matTrim);
    grip.position.set(0, armLen, 0.004 * S);
    releaseOffset.add(grip);
    gripGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.crestY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wave_pendulum_body',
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