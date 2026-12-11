// Asset: acrylic_drafting_t_square | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted architectural acrylic T-square with anodized bridge, optional swivel protractor,
// sliding vernier cursor, and rubberized studio easel cradle.

export const meta = {
  id: 'acrylic_drafting_t_square',
  name: 'Acrylic Drafting T-Square',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'drafting_instrument', 'customizable_colorway', 'prismatic_cursor'],
  sceneTags: ['drafting', 'architecture', 'geometry', 'ruler', 't_square', 'acrylic', 'education', 'product'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top center of T-square head for floating UI callouts or spec badges',
    grip: 'T-square head junction anchor for handheld drafting tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'architect_walnut',
      options: ['architect_walnut', 'studio_cobalt', 'blueprint_mono']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.14,
      step: 0.06
    },
    hasProtractorHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSlidingCursor: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Architect Walnut Pro',
      values: { colorway: 'architect_walnut', accentColor: '', bladeLength: 0.96, hasProtractorHead: true, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio T-Square',
      values: { colorway: 'blueprint_mono', accentColor: '', bladeLength: 0.78, hasProtractorHead: false, hasSlidingCursor: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Drafter 114cm',
      values: { colorway: 'studio_cobalt', accentColor: '', bladeLength: 1.14, hasProtractorHead: true, hasSlidingCursor: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Light-Table Night Mode',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', bladeLength: 1.02, hasProtractorHead: true, hasSlidingCursor: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fixed-Head Cursor Edition',
      values: { colorway: 'architect_walnut', accentColor: '#FF9E2C', bladeLength: 0.90, hasProtractorHead: false, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'architect_scale_ruler_set',
    'angled_drafting_table',
    'acrylic_set_square_triangle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['architect_walnut', 'studio_cobalt', 'blueprint_mono'], 'architect_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.78, 1.14, 0.96);
  const hasProtractorHead = options.hasProtractorHead !== undefined ? Boolean(options.hasProtractorHead) : true;
  const hasSlidingCursor = options.hasSlidingCursor !== undefined ? Boolean(options.hasSlidingCursor) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasProtractorHead, hasSlidingCursor, nightMode, scale: S
  });

  const PALETTES = {
    architect_walnut: {
      head: '#7B4E2D', anodized: '#3A414A', brass: '#D4A24C', plinth: '#252932',
      edgeRail: '#2F6FD6', acrylic: '#BCE6FA', glow: '#FF9E2C'
    },
    studio_cobalt: {
      head: '#2D4360', anodized: '#B8C4D0', brass: '#D4A24C', plinth: '#222730',
      edgeRail: '#00B8D4', acrylic: '#C8EEFF', glow: '#00E5FF'
    },
    blueprint_mono: {
      head: '#383E48', anodized: '#C4CCD4', brass: '#9EA8B4', plinth: '#1E222A',
      edgeRail: '#E06C3A', acrylic: '#D8F1FC', glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.architect_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.68 * S;
  const plinthH = 0.092 * S;
  const plinthD = 0.44 * S;
  const plinthTopY = footH + plinthH;
  const bladeLen = bladeLength * S;
  const bladeW = 0.118 * S;
  const bladeT = 0.022 * S;
  const railW = 0.018 * S;
  const coreW = bladeW - railW * 2;
  const coreT = bladeT - 0.006 * S;
  const headW = 0.60 * S;
  const headH = 0.124 * S;
  const headD = 0.056 * S;
  const tiltRad = 0.22;
  const cradleY = plinthTopY + 0.046 * S;
  const cradleZ = 0.065 * S;
  const restLocalY = bladeLen * 0.50;
  const restLocalZ = -bladeT * 0.5 - 0.016 * S;
  const restWorldY = cradleY + restLocalY * Math.cos(tiltRad) + restLocalZ * Math.sin(tiltRad);
  const restWorldZ = cradleZ - restLocalY * Math.sin(tiltRad) + restLocalZ * Math.cos(tiltRad);
  const headTopWorldY = cradleY + (bladeLen + headH * 0.5) * Math.cos(tiltRad);
  const headTopWorldZ = cradleZ - (bladeLen + headH * 0.5) * Math.sin(tiltRad);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    bladeLen, bladeW, bladeT, railW, coreW, coreT,
    headW, headH, headD, tiltRad, cradleY, cradleZ,
    restLocalY, restLocalZ, restWorldY, restWorldZ,
    headTopWorldY, headTopWorldZ
  });

  const matPlinth = makeMat('mat_tsquare_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matHead = makeMat('mat_tsquare_head', 'wood_natural', {
    color: pal.head, roughness: 0.70, metalness: 0.04
  });
  const matAnodized = makeMat('mat_tsquare_anodized', 'metal_hardware', {
    color: pal.anodized, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tsquare_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matEdgeRail = makeMat('mat_tsquare_edge_rail', 'primary_surface', {
    color: pal.edgeRail, roughness: 0.18, metalness: 0.08, hdrClearcoat: 0.75
  });
  const matAcrylic = makeMat('mat_tsquare_acrylic', 'glass_clear', {
    color: pal.acrylic, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tsquare_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_tsquare_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('T-SQUARE 90°', 34, 68, w - 68);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText(`ACRYLIC · ${Math.round(bladeLength * 100)}CM PRO`, 34, 118, w - 68);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_tsquare_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1A222E';
    ctx2d.fillStyle = '#1A222E';
    ctx2d.lineWidth = 3;
    const majorSteps = 10;
    for (let i = 0; i <= majorSteps * 5; i++) {
      const y = 36 + (i / (majorSteps * 5)) * (h - 72);
      const isMajor = i % 5 === 0;
      const tickL = isMajor ? 58 : 28;
      ctx2d.beginPath();
      ctx2d.moveTo(8, y);
      ctx2d.lineTo(8 + tickL, y);
      ctx2d.stroke();
      const tickR = isMajor ? 46 : 22;
      ctx2d.beginPath();
      ctx2d.moveTo(w - 8, y);
      ctx2d.lineTo(w - 8 - tickR, y);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`${i * 2}`, w * 0.5, y + 8, w * 0.38);
      }
    }
    ctx2d.strokeStyle = 'rgba(26, 34, 46, 0.45)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.stroke();
  }, { width: 256, height: 1024, roughness: 0.24, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.architect_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tsquare_plinth) matByName.mat_tsquare_plinth.color.set(p.plinth);
    if (matByName.mat_tsquare_head) matByName.mat_tsquare_head.color.set(p.head);
    if (matByName.mat_tsquare_anodized) matByName.mat_tsquare_anodized.color.set(p.anodized);
    if (matByName.mat_tsquare_brass) matByName.mat_tsquare_brass.color.set(p.brass);
    if (matByName.mat_tsquare_edge_rail) matByName.mat_tsquare_edge_rail.color.set(p.edgeRail);
    if (matByName.mat_tsquare_acrylic) matByName.mat_tsquare_acrylic.color.set(p.acrylic);
    if (matByName.mat_tsquare_glow) {
      matByName.mat_tsquare_glow.color.set(g);
      setDayEmissive(matByName.mat_tsquare_glow, g, 0.22);
      setNightEmissive(matByName.mat_tsquare_glow, g, 1.45);
    }
    if (matByName.mat_tsquare_plaque_decal) {
      setDayEmissive(matByName.mat_tsquare_plaque_decal, g, 0.18);
      setNightEmissive(matByName.mat_tsquare_plaque_decal, g, 1.15);
    }
  });

  // 1. Studio Easel Display Plinth & Cradle
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, L.footH + 0.008 * S, 0.096 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAnodized);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.030 * S, 0.008 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('plinth_plaque_bezel', plaqueBezelGeo, matAnodized));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  mountSurfaceDecal('plinth_plaque_face', plaqueBezel, matPlaqueDecal, [0.28 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const accentBarGeo = makeRoundedBox(L.plinthW * 0.72, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const accentBar = makeMesh('plinth_accent_bar', accentBarGeo, matGlow, false);
  accentBar.position.set(0, L.plinthTopY + 0.003 * S, L.plinthD * 0.38);
  animGroup.add(accentBar);
  accentBarGeo.dispose();

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.088 * S, 0.052 * S, 0.115 * S, 0.012 * S, 2, 2.5));
  const cradleBase = markNamedPart(makeMesh('easel_cradle_base', cradleBaseGeo, matAnodized));
  cradleBase.position.set(0, L.plinthTopY + 0.016 * S, L.cradleZ);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.084 * S, 0.082 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const jaw = makeMesh(`easel_cradle_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matAnodized);
    jaw.position.set(sx * (L.bladeW * 0.5 + 0.018 * S), L.plinthTopY + 0.048 * S, L.cradleZ);
    animGroup.add(jaw);
  }
  jawGeo.dispose();

  const restPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.042 * S, 0.058 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const restPad = markNamedPart(makeMesh('easel_rear_rest_pad', restPadGeo, matPlinth));
  restPad.position.set(0, L.restWorldY, L.restWorldZ - 0.008 * S);
  restPad.rotation.x = -L.tiltRad;
  animGroup.add(restPad);
  restPadGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `easel_rear_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.16 * S, L.plinthTopY - 0.008 * S, -L.plinthD * 0.34],
      [sx * 0.048 * S, L.restWorldY, L.restWorldZ - 0.012 * S],
      [0.016 * S, 0.013 * S],
      matAnodized,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 2. Acrylic Drafting T-Square Assembly
  const tsquareGroup = makeGroup('tsquare_assembly');
  tsquareGroup.position.set(0, L.cradleY, L.cradleZ);
  tsquareGroup.rotation.x = -L.tiltRad;
  animGroup.add(tsquareGroup);

  const bladeCoreGeo = makeRoundedBox(L.coreW, L.bladeLen, L.coreT, 0.003 * S, 2, 2.6);
  const bladeCore = markNamedPart(makeMesh('tsquare_blade_core', bladeCoreGeo, matAcrylic, false));
  bladeCore.position.set(0, L.bladeLen * 0.5, 0);
  tsquareGroup.add(bladeCore);
  bladeCoreGeo.dispose();

  const railGeo = makeRoundedBox(L.railW, L.bladeLen - 0.012 * S, L.bladeT, 0.004 * S, 2, 2.6);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`tsquare_blade_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matEdgeRail));
    rail.position.set(sx * (L.coreW * 0.5 + L.railW * 0.5), L.bladeLen * 0.5, 0);
    tsquareGroup.add(rail);
  }
  railGeo.dispose();

  mountSurfaceDecal('tsquare_blade_scale', bladeCore, matScaleDecal, [L.coreW * 0.92, L.bladeLen * 0.80], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: tsquareGroup
  });

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.010 * S, 0.046 * S, L.bladeT + 0.010 * S, 0.008 * S, 2, 2.5));
  const endCap = markNamedPart(makeMesh('tsquare_blade_endcap', endCapGeo, matAnodized));
  endCap.position.set(0, 0.022 * S, 0);
  tsquareGroup.add(endCap);
  endCapGeo.dispose();

  const rGrommet = 0.015 * S;
  const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.005 * S, 8, 16);
  const grommet = makeMesh('tsquare_blade_grommet', grommetGeo, matBrass);
  grommet.position.set(0, 0.068 * S, L.coreT * 0.5 + 0.004 * S);
  tsquareGroup.add(grommet);
  grommetGeo.dispose();

  // 3. T-Square Head (Crossbar Stock with Rear Drafting-Board Rabbet Lip & Finger Grip)
  const headBeamGeo = makeRoundedBox(L.headW, L.headH, L.headD * 0.62, 0.014 * S, 3, roleProfile.smoothness);
  const headBeam = markNamedPart(makeMesh('tsquare_head_beam', headBeamGeo, matHead));
  headBeam.position.set(0, L.bladeLen, L.headD * 0.14);
  tsquareGroup.add(headBeam);
  headBeamGeo.dispose();

  const rabbetLipGeo = makeRoundedBox(L.headW - 0.020 * S, L.headH * 0.72, L.headD * 0.54, 0.011 * S, 2, 2.5);
  const rabbetLip = markNamedPart(makeMesh('tsquare_head_rabbet_lip', rabbetLipGeo, matHead));
  rabbetLip.position.set(0, L.bladeLen - L.headH * 0.10, -L.headD * 0.34);
  tsquareGroup.add(rabbetLip);
  rabbetLipGeo.dispose();

  const rearGripGeo = makeRecessedPanel(L.headW * 0.62, L.headH * 0.44, 0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearGrip = makeMesh('tsquare_head_rear_grip', rearGripGeo, matPlinth);
  rearGrip.position.set(0, L.bladeLen - L.headH * 0.10, -L.headD * 0.62);
  tsquareGroup.add(rearGrip);
  rearGripGeo.dispose();

  const headCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.headH + 0.008 * S, L.headD * 0.68, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`tsquare_head_cap_${sx > 0 ? 'l' : 'r'}`, headCapGeo, matAnodized);
    cap.position.set(sx * (L.headW * 0.5 + 0.008 * S), L.bladeLen, L.headD * 0.14);
    tsquareGroup.add(cap);
  }
  headCapGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.105 * S, 0.056 * S], [0.105 * S, 0.056 * S],
      [0.095 * S, -0.028 * S], [0.068 * S, -0.072 * S],
      [-0.068 * S, -0.072 * S], [-0.095 * S, -0.028 * S]
    ],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const bridgePlate = markNamedPart(makeMesh('tsquare_bridge_plate', bridgeGeo, matAnodized));
  bridgePlate.position.set(0, L.bladeLen - 0.006 * S, L.headD * 0.45 + 0.006 * S);
  tsquareGroup.add(bridgePlate);
  bridgeGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bladeW * 0.88, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledStrip = makeMesh('tsquare_bridge_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.bladeLen - L.headH * 0.5 - 0.012 * S, L.bladeT * 0.5 + 0.008 * S);
  tsquareGroup.add(ledStrip);
  ledStripGeo.dispose();

  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.08, 0.012 * S, 6);
  const rivetCoords = [
    [-0.068 * S, 0.026 * S], [0, 0.026 * S], [0.068 * S, 0.026 * S],
    [-0.040 * S, -0.036 * S], [0.040 * S, -0.036 * S]
  ];
  for (let i = 0; i < rivetCoords.length; i++) {
    const [rx, ry] = rivetCoords[i];
    const rivet = makeMesh(`tsquare_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.rotation.x = Math.PI * 0.5;
    rivet.position.set(rx, L.bladeLen - 0.006 * S + ry, L.headD * 0.45 + 0.018 * S);
    tsquareGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Optional Structure A: Adjustable Swivel Protractor Head & Knurled Locking Knob
  if (hasProtractorHead) {
    const rProtractor = 0.125 * S;
    const arcPts = [];
    const arcSegs = 14;
    for (let i = 0; i <= arcSegs; i++) {
      const ang = Math.PI + (i / arcSegs) * Math.PI;
      arcPts.push([Math.cos(ang) * rProtractor, Math.sin(ang) * rProtractor]);
    }
    const arcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, 0.014 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    }));
    const protractorArc = markNamedPart(makeMesh('tsquare_protractor_arc', arcGeo, matAnodized));
    protractorArc.position.set(0, L.bladeLen - L.headH * 0.48, L.bladeT * 0.5 + 0.016 * S);
    tsquareGroup.add(protractorArc);
    arcGeo.dispose();

    const matProtractorDecal = makeCanvasDecal('mat_tsquare_protractor_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = 12;
      const rOuter = h - 22;
      ctx2d.strokeStyle = '#E8EEF5';
      ctx2d.fillStyle = '#E8EEF5';
      for (let deg = 0; deg <= 180; deg += 10) {
        const rad = (deg * Math.PI) / 180;
        const isMajor = deg % 30 === 0;
        const rIn = isMajor ? rOuter - 38 : rOuter - 20;
        ctx2d.lineWidth = isMajor ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(rad) * rIn, cy + Math.sin(rad) * rIn);
        ctx2d.lineTo(cx + Math.cos(rad) * rOuter, cy + Math.sin(rad) * rOuter);
        ctx2d.stroke();
      }
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('90°', cx, h * 0.62, 120);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.15 });

    mountSurfaceDecal('tsquare_protractor_scale', protractorArc, matProtractorDecal, [rProtractor * 1.72, rProtractor * 0.84], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: tsquareGroup
    });

    const rKnob = 0.032 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.82, 0], [rKnob * 0.82, 0.012 * S],
      [rKnob, 0.014 * S], [rKnob, 0.034 * S], [rKnob * 0.72, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const lockKnob = markNamedPart(makeMesh('tsquare_protractor_lock_knob', knobGeo, matBrass));
    lockKnob.rotation.x = Math.PI * 0.5;
    lockKnob.position.set(0, L.bladeLen - 0.012 * S, L.headD * 0.45 + 0.016 * S);
    tsquareGroup.add(lockKnob);
    knobGeo.dispose();

    const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const ptr = makeMesh(`tsquare_protractor_pointer_${sx > 0 ? 'l' : 'r'}`, pointerGeo, matBrass);
      ptr.position.set(sx * (rProtractor * 0.82), L.bladeLen - L.headH * 0.48 - 0.014 * S, L.bladeT * 0.5 + 0.026 * S);
      tsquareGroup.add(ptr);
    }
    pointerGeo.dispose();
  }

  // 5. Optional Structure B: Precision Sliding Vernier Cursor Carriage
  if (hasSlidingCursor) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', tsquareGroup, [0, L.bladeLen * 0.46, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-0.22 * S, 0.22 * S] },
      defaultOpenRatio: 0.0
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, L.bladeT + 0.028 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const clampJaw = makeMesh(`cursor_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matAnodized);
      clampJaw.position.set(sx * (L.bladeW * 0.5 + 0.012 * S), 0, 0);
      cursorOffset.add(clampJaw);
    }
    clampGeo.dispose();

    const bezelGeo = makeRecessedPanel(L.bladeW + 0.016 * S, 0.072 * S, 0.020 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
    const magnifierBezel = markNamedPart(makeMesh('cursor_magnifier_bezel', bezelGeo, matAnodized));
    magnifierBezel.position.set(0, 0, L.bladeT * 0.5 + 0.012 * S);
    cursorOffset.add(magnifierBezel);
    bezelGeo.dispose();

    const lensGeo = makeRoundedBox(L.coreW * 0.90, 0.044 * S, 0.008 * S, 0.002 * S, 2, 2.6);
    const lensMesh = makeMesh('cursor_magnifier_lens', lensGeo, matAcrylic, false);
    lensMesh.position.set(0, 0, L.bladeT * 0.5 + 0.020 * S);
    cursorOffset.add(lensMesh);
    lensGeo.dispose();

    const hairlineGeo = makeRoundedBox(L.coreW * 0.86, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const hairline = makeMesh('cursor_hairline_bar', hairlineGeo, matGlow, false);
    hairline.position.set(0, 0, L.bladeT * 0.5 + 0.026 * S);
    cursorOffset.add(hairline);
    hairlineGeo.dispose();

    const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.028 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    const rearTie = makeMesh('cursor_rear_bridge', rearTieGeo, matAnodized);
    rearTie.position.set(0, 0, -L.bladeT * 0.5 - 0.012 * S);
    cursorOffset.add(rearTie);
    rearTieGeo.dispose();

    const rThumb = 0.015 * S;
    const screwGeo = makeLatheProfile([
      [0, 0], [rThumb * 0.55, 0], [rThumb * 0.55, 0.014 * S],
      [rThumb, 0.016 * S], [rThumb, 0.032 * S], [rThumb * 0.72, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const sideScrew = makeMesh('cursor_lock_screw', screwGeo, matBrass);
    sideScrew.rotation.z = -Math.PI * 0.5;
    sideScrew.position.set(L.bladeW * 0.5 + 0.020 * S, 0, 0);
    cursorOffset.add(sideScrew);
    screwGeo.dispose();
  }

  // 6. Standard Showcase Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.headTopWorldY + 0.14 * S, L.headTopWorldZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', tsquareGroup, [0, L.bladeLen, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_tsquare_showcase',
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