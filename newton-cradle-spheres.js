// Asset: newton_cradle_spheres | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculptural Newton's Cradle kinetic physics showcase with twin tubular frames, articulated pendulums, and telemetry plinth.

export const meta = {
  id: 'newton_cradle_spheres',
  name: 'Newton Cradle Spheres',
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
  affordances: ['web3d_showcase', 'kinetic_pendulum', 'science_demonstration', 'customizable_colorway'],
  sceneTags: ['science', 'physics', 'newton_cradle', 'pendulum', 'spheres', 'kinetic', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center above the twin frame crossbar for floating physics telemetry or title labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'executive_walnut',
      options: ['executive_walnut', 'lab_titanium', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sphereCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasEnergyRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 28,
      min: 0,
      max: 38,
      step: 2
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
      label: 'Executive Walnut Cradle',
      values: { colorway: 'executive_walnut', accentColor: '', sphereCount: 5, hasEnergyRail: true, swingAngle: 28, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Sphere Desk Unit',
      values: { colorway: 'lab_titanium', accentColor: '', sphereCount: 3, hasEnergyRail: false, swingAngle: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 7-Sphere Lab Showcase',
      values: { colorway: 'obsidian_brass', accentColor: '', sphereCount: 7, hasEnergyRail: true, swingAngle: 36, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Kinetic Telemetry',
      values: { colorway: 'lab_titanium', accentColor: '#00E5FF', sphereCount: 5, hasEnergyRail: true, swingAngle: 34, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Brass 5-Sphere',
      values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', sphereCount: 5, hasEnergyRail: false, swingAngle: 20, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'optical_glass_prism_stand',
    'dna_double_helix_model',
    'gyroscope_kinetic_top'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['executive_walnut', 'lab_titanium', 'obsidian_brass'], 'executive_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sphereCount = clampInt(options.sphereCount, 3, 7, 5);
  const hasEnergyRail = options.hasEnergyRail !== undefined ? Boolean(options.hasEnergyRail) : true;
  const swingAngle = clamp(options.swingAngle, 0, 38, 28);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sphereCount, hasEnergyRail, swingAngle, nightMode, scale: S
  });

  const PALETTES = {
    executive_walnut: { plinth: '#6E4726', deck: '#2B2F38', frame: '#C2CCD8', sphere: '#DCE4EE', hardware: '#D4A24C', glow: '#FF9E2C' },
    lab_titanium:     { plinth: '#DCE3EC', deck: '#252B36', frame: '#8E9AA8', sphere: '#E8EFF8', hardware: '#3A414A', glow: '#00E5FF' },
    obsidian_brass:   { plinth: '#2A2D36', deck: '#1E2028', frame: '#D4A24C', sphere: '#E6C275', hardware: '#484E5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.executive_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rSphere = 0.074 * S;
  const spherePitch = rSphere * 2.012;
  const spanBalls = (sphereCount - 1) * spherePitch;
  const stringDrop = 0.42 * S;
  const rFrame = 0.020 * S;
  const rString = 0.0048 * S;
  const rEyelet = 0.014 * S;
  const rDial = 0.042 * S;
  const frameHalfW = spanBalls * 0.5 + 0.37 * S;
  const plinthW = frameHalfW * 2.0 + 0.16 * S;
  const plinthD = 0.56 * S;
  const footH = 0.032 * S;
  const plinthH = 0.132 * S;
  const plinthTopY = footH + plinthH;
  const railHalfZ = plinthD * 0.31;
  const sphereRestY = plinthTopY + 0.118 * S + rSphere;
  const railY = sphereRestY + stringDrop;
  const swingRad = THREE.MathUtils.degToRad(swingAngle);

  const L = strictLayout({
    S, sphereCount, hasEnergyRail, rSphere, spherePitch, spanBalls, stringDrop,
    rFrame, rString, rEyelet, rDial, frameHalfW, plinthW, plinthD,
    footH, plinthH, plinthTopY, railHalfZ, sphereRestY, railY, swingRad
  });

  const matPlinth = makeMat('mat_cradle_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.74, metalness: 0.03
  });
  const matDeck = makeMat('mat_cradle_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_cradle_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSphere = makeMat('mat_cradle_sphere', 'primary_surface', {
    color: pal.sphere, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
  });
  const matHardware = makeMat('mat_cradle_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_cradle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.executive_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cradle_plinth) matByName.mat_cradle_plinth.color.set(p.plinth);
    if (matByName.mat_cradle_deck) matByName.mat_cradle_deck.color.set(p.deck);
    if (matByName.mat_cradle_frame) matByName.mat_cradle_frame.color.set(p.frame);
    if (matByName.mat_cradle_sphere) matByName.mat_cradle_sphere.color.set(p.sphere);
    if (matByName.mat_cradle_hardware) matByName.mat_cradle_hardware.color.set(p.hardware);
    if (matByName.mat_cradle_glow) {
      matByName.mat_cradle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cradle_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_cradle_glow, gHex, 1.45);
    }
  });

  // 1. Plinth Base, Feet, Recessed Stage Deck & Perimeter Trim
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('cradle_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.016 * S, 0.022 * S, L.plinthD + 0.016 * S, 0.008 * S, 2, 2.6));
  const trimBand = makeMesh('cradle_plinth_trim', trimBandGeo, matHardware);
  trimBand.position.set(0, L.footH + L.plinthH * 0.34, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const deckGeo = makeRecessedPanel(L.plinthW * 0.84, 0.028 * S, L.plinthD * 0.74, 0.034 * S, 0.016 * S, 0.008 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('cradle_stage_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.plinthTopY + 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.010 * S, 0.11 * S, 0.012 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDeck);
      foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5 + 0.005 * S, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front Formula Plaque, Kinetic Energy Rail & Rear Calibration Dial (4-View Polish)
  if (hasEnergyRail) {
    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.088 * S, 0.032 * S, 0.010 * S, 2, 2.6));
    const plaqueBezel = markNamedPart(makeMesh('cradle_front_plaque_bezel', plaqueBezelGeo, matHardware));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0.006 * S, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121620';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2F6FC';
      ctx2d.font = 'bold 38px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText("NEWTON'S CRADLE", w * 0.5, h * 0.36, w - 48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('p = m · v   |   ΔE = 0', w * 0.5, h * 0.70, w - 48);
    }, {
      width: 512, height: 160, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('cradle_front_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const railHousingGeo = makeRoundedBox(L.spanBalls + L.rSphere * 2.4, 0.022 * S, 0.072 * S, 0.008 * S, 2, 2.5);
    const railHousing = markNamedPart(makeMesh('cradle_energy_rail_housing', railHousingGeo, matHardware));
    railHousing.position.set(0, L.plinthTopY + 0.016 * S, 0);
    animGroup.add(railHousing);
    railHousingGeo.dispose();

    const railGlowGeo = makeRoundedBox(L.spanBalls + L.rSphere * 1.9, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.2);
    const railGlow = makeMesh('cradle_energy_rail_strip', railGlowGeo, matGlow, false);
    railGlow.position.set(0, L.plinthTopY + 0.026 * S, 0);
    animGroup.add(railGlow);
    railGlowGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthTopY + 0.030 * S, L.plinthD * 0.22], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.75 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  corePivot.add(makeMesh('cradle_kinetic_core_gem', coreGemGeo, matGlow, false));
  coreGemGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.plinthW * 0.34, L.plinthH * 0.62, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S);
  const rearPanel = makeMesh('cradle_rear_service_plate', rearPanelGeo, matDeck);
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const dialBossGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.014 * S], [L.rDial * 0.88, 0.018 * S], [0, 0.018 * S]
  ], 20);
  const dialBoss = makeMesh('cradle_rear_calibration_dial', dialBossGeo, matHardware);
  dialBoss.rotation.x = -Math.PI * 0.5;
  dialBoss.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(dialBoss);
  dialBossGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_cradle_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#181C26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.22, cy - h * 0.16);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.15 });
  mountSurfaceDecal('cradle_rear_dial_face', dialBoss, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Twin Tubular Arched Frames, Mounting Flanges, Crossbars & Corner Gussets
  const bendR = 0.085 * S;
  const archPts = [
    [-L.frameHalfW, L.plinthTopY - 0.022 * S, 0],
    [-L.frameHalfW, L.railY - bendR * 1.45, 0],
    [-L.frameHalfW + bendR * 0.14, L.railY - bendR * 0.48, 0],
    [-L.frameHalfW + bendR * 0.56, L.railY - bendR * 0.08, 0],
    [-L.frameHalfW + bendR * 1.35, L.railY, 0],
    [0, L.railY, 0],
    [L.frameHalfW - bendR * 1.35, L.railY, 0],
    [L.frameHalfW - bendR * 0.56, L.railY - bendR * 0.08, 0],
    [L.frameHalfW - bendR * 0.14, L.railY - bendR * 0.48, 0],
    [L.frameHalfW, L.railY - bendR * 1.45, 0],
    [L.frameHalfW, L.plinthTopY - 0.022 * S, 0]
  ];
  const archGeo = makeTaperedTube(archPts, L.rFrame, 36, 12, { capEnds: true });
  for (const sz of [-1, 1]) {
    const archMesh = markNamedPart(makeMesh(`cradle_arch_${sz > 0 ? 'front' : 'back'}`, archGeo, matFrame));
    archMesh.position.set(0, 0, sz * L.railHalfZ);
    animGroup.add(archMesh);
  }
  archGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFrame * 2.35, 0], [L.rFrame * 2.35, 0.016 * S],
    [L.rFrame * 1.65, 0.026 * S], [L.rFrame * 1.32, 0.046 * S], [0, 0.046 * S]
  ], 16);
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * L.frameHalfW;
      const fz = sz * L.railHalfZ;
      const flange = makeMesh(`cradle_flange_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matHardware);
      flange.position.set(fx, L.plinthTopY - 0.004 * S, fz);
      animGroup.add(flange);

      for (const bs of [-1, 1]) {
        const bolt = makeMesh(`cradle_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bs > 0 ? 'a' : 'b'}`, boltGeo, matFrame);
        bolt.position.set(fx + bs * L.rFrame * 1.85, L.plinthTopY + 0.016 * S, fz);
        animGroup.add(bolt);
      }
    }

    makeStrutBetween(
      `cradle_end_brace_top_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.frameHalfW, L.railY - bendR * 1.28, -L.railHalfZ],
      [sx * L.frameHalfW, L.railY - bendR * 1.28, L.railHalfZ],
      L.rFrame * 0.72, matHardware, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      `cradle_end_brace_low_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.frameHalfW, L.plinthTopY + 0.095 * S, -L.railHalfZ],
      [sx * L.frameHalfW, L.plinthTopY + 0.095 * S, L.railHalfZ],
      L.rFrame * 0.62, matHardware, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, -0.022 * S], [0.036 * S, -0.022 * S], [0.022 * S, 0.024 * S], [-0.022 * S, 0.024 * S]],
    0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gusset = makeMesh(`cradle_corner_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matHardware);
      gusset.position.set(sx * L.frameHalfW, L.railY - bendR * 1.28, sz * L.railHalfZ);
      animGroup.add(gusset);
    }
  }
  gussetGeo.dispose();

  // 4. Articulated Pendulum Spheres, Twin V-Strings, Rail Anchors & Energy Ticks
  const sphereGeo = new THREE.SphereGeometry(L.rSphere, 24, 18);
  const eyeletCapGeo = makeLatheProfile([
    [0, 0], [L.rEyelet * 1.35, 0], [L.rEyelet * 1.15, 0.010 * S], [L.rEyelet * 0.62, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const eyeletRingGeo = new THREE.TorusGeometry(L.rEyelet * 0.72, 0.0046 * S, 8, 16);
  const railAnchorGeo = new THREE.TorusGeometry(L.rFrame * 1.14, 0.0055 * S, 8, 14);
  const tickGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.2);

  for (let i = 0; i < sphereCount; i++) {
    const idx = i + 1;
    const xi = -L.spanBalls * 0.5 + i * L.spherePitch;

    for (const sz of [-1, 1]) {
      const anchor = makeMesh(`cradle_rail_collar_${idx}_${sz > 0 ? 'f' : 'b'}`, railAnchorGeo, matHardware);
      anchor.rotation.y = Math.PI * 0.5;
      anchor.position.set(xi, L.railY, sz * L.railHalfZ);
      animGroup.add(anchor);
    }

    if (hasEnergyRail) {
      const tick = makeMesh(`cradle_energy_tick_${idx}`, tickGeo, matFrame);
      tick.position.set(xi, L.plinthTopY + 0.025 * S, 0);
      animGroup.add(tick);
    }

    const isLead = i === 0;
    const pendPivot = markNamedPart(mountPivotAtLocal(`pendulum_${idx}_pivot`, animGroup, [xi, L.railY, 0], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-42, 42] },
      ...(isLead ? { idleMotion: { swayAmpDeg: swingAngle > 0 ? swingAngle : 24, swayHz: 0.85 } } : {})
    }));
    const pendOffset = makeOffsetGroup(pendPivot, `pendulum_${idx}_offset`, {
      rot: [0, 0, isLead ? -L.swingRad : 0]
    });

    const ball = markNamedPart(makeMesh(`cradle_sphere_${idx}`, sphereGeo, matSphere));
    ball.position.set(0, -L.stringDrop, 0);
    pendOffset.add(ball);

    const eyeCap = makeMesh(`cradle_sphere_cap_${idx}`, eyeletCapGeo, matHardware);
    eyeCap.position.set(0, -L.stringDrop + L.rSphere - 0.005 * S, 0);
    pendOffset.add(eyeCap);

    const eyeRing = makeMesh(`cradle_sphere_eyelet_${idx}`, eyeletRingGeo, matHardware);
    eyeRing.rotation.y = Math.PI * 0.5;
    eyeRing.position.set(0, -L.stringDrop + L.rSphere + 0.014 * S, 0);
    pendOffset.add(eyeRing);

    const attachY = -L.stringDrop + L.rSphere + 0.014 * S;
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `cradle_string_${idx}_${sz > 0 ? 'f' : 'b'}`,
        [0, 0, sz * L.railHalfZ],
        [0, attachY, 0],
        L.rString, matHardware, { embed: 0.008 * S, radialSeg: 8, parent: pendOffset }
      );
    }
  }
  sphereGeo.dispose();
  eyeletCapGeo.dispose();
  eyeletRingGeo.dispose();
  railAnchorGeo.dispose();
  tickGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.railY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_newton_cradle_main',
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