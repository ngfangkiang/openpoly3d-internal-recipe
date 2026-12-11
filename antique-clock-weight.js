// Asset: antique_clock_weight | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Turned horological counterweight on octagonal plinth, grooved brass pulley, ratchet pawl lever & draped drive chain
// Rig: hinge_mechanism (lever_pivot, pulley_pivot) | Sockets: top_stack, interior_socket, slot_1

export const meta = {
  id: 'antique_clock_weight',
  name: 'Antique Clock Weight',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mechanical_trigger', 'horological_prop', 'customizable_colorway'],
  sceneTags: ['clock', 'weight', 'horology', 'brass', 'pulley', 'retro_tech', 'mechanism', 'antique'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top brass suspension hook eye for hanging from clockwork cables or ceiling chains',
    interior_socket: 'Front plinth tray recess for resting winding keys, small tools, or status VFX',
    slot_1: 'Ratchet arrestor lever grip tip for status glow or interaction cue'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'cast_iron_tower', 'gilded_cuckoo']
    },
    weightHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    fluteCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 2
    },
    hasPulleyChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverOpen: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Weight',
      values: { colorway: 'antique_brass', weightHeight: 0.56, scale: 1.0, fluteCount: 6, hasPulleyChain: true, leverOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cast-Iron Shell',
      values: { colorway: 'cast_iron_tower', weightHeight: 0.42, scale: 0.80, fluteCount: 0, hasPulleyChain: false, leverOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Regulator Weight',
      values: { colorway: 'gilded_cuckoo', weightHeight: 0.74, scale: 1.25, fluteCount: 8, hasPulleyChain: true, leverOpen: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Clocktower Night Release',
      values: { colorway: 'cast_iron_tower', weightHeight: 0.60, scale: 1.0, fluteCount: 6, hasPulleyChain: true, leverOpen: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Fluted Mantel Weight',
      values: { colorway: 'gilded_cuckoo', weightHeight: 0.52, scale: 1.05, fluteCount: 4, hasPulleyChain: false, leverOpen: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_clock_winding_key',
    'antique_pendulum_bob',
    'wall_mounted_clockwork_escapement',
    'horologist_calibration_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'cast_iron_tower', 'gilded_cuckoo'], 'antique_brass');
  const weightHeight = clamp(options.weightHeight, 0.42, 0.74, 0.56);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const fluteCount = clampInt(options.fluteCount, 0, 8, 6);
  const hasPulleyChain = options.hasPulleyChain !== undefined ? Boolean(options.hasPulleyChain) : true;
  const leverOpen = clamp(options.leverOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, weightHeight, scale: scaleVal, fluteCount, hasPulleyChain, leverOpen, nightMode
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
    antique_brass:   { body: '#C89844', hardware: '#E2BA64', iron: '#3A4049', wood: '#6E4528', grip: '#4B2D18', glow: '#FF9E2C', plaqueBg: '#2B2014' },
    cast_iron_tower: { body: '#48505B', hardware: '#B8C4D0', iron: '#2C313A', wood: '#574031', grip: '#7E2F2B', glow: '#00E5FF', plaqueBg: '#1E242C' },
    gilded_cuckoo:   { body: '#D9A74A', hardware: '#F0CB6E', iron: '#4E392C', wood: '#8C5832', grip: '#2F5C42', glow: '#FF9E2C', plaqueBg: '#3A2312' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex('', pal.glow);

  const S = scaleVal;
  const footH = 0.028 * S;
  const plinthH = 0.068 * S;
  const plinthTopY = footH + plinthH;
  const rPlinth = 0.245 * S;
  const cradleH = 0.032 * S;
  const rBody = 0.132 * S;
  const bodyH = weightHeight * S;
  const bodyBotY = plinthTopY + cradleH * 0.55;
  const bodyTopY = bodyBotY + bodyH;
  const yokeBaseY = bodyTopY - 0.012 * S;
  const rPulley = 0.068 * S;
  const rPulleyGroove = 0.056 * S;
  const pulleyThick = 0.032 * S;
  const pulleyY = yokeBaseY + 0.118 * S;
  const yokeCrownY = pulleyY + rPulley + 0.036 * S;
  const hookTopY = yokeCrownY + 0.095 * S;
  const rChain = 0.0085 * S;
  const rSight = 0.028 * S;

  const L = strictLayout({
    S, footH, plinthH, plinthTopY, rPlinth, cradleH,
    rBody, bodyH, bodyBotY, bodyTopY,
    yokeBaseY, rPulley, rPulleyGroove, pulleyThick, pulleyY, yokeCrownY, hookTopY,
    rChain, rSight, fluteCount
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_clock_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matBody = makeMat('mat_clock_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_clock_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_clock_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_grip) matByName.mat_clock_grip.color.set(p.grip);
    if (matByName.mat_clock_body) matByName.mat_clock_body.color.set(p.body);
    if (matByName.mat_clock_hardware) matByName.mat_clock_hardware.color.set(p.hardware);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_clock_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_clock_glow, p.glow, 1.35);
    }
  });

  // 1. Stepped Octagonal Plinth & Leveling Feet
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('weight_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimPts = octPts.map(([px, pz]) => [px * 0.88, pz * 0.88]);
  const plinthTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthTrimPts, 0.018 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const plinthTrimMesh = makeMesh('weight_plinth_trim', plinthTrimGeo, matIron);
  plinthTrimMesh.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(plinthTrimMesh);
  plinthTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.024 * S, L.footH * 0.90],
    [0.028 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const fa = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fDist = L.rPlinth * 0.72;
    const footMesh = makeMesh(`plinth_foot_${i + 1}`, footGeo, matHardware);
    footMesh.position.set(Math.cos(fa) * fDist, 0, Math.sin(fa) * fDist);
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBody * 1.18, 0],
    [L.rBody * 1.22, L.cradleH * 0.42],
    [L.rBody * 1.10, L.cradleH],
    [L.rBody * 0.86, L.cradleH],
    [L.rBody * 0.74, L.cradleH * 0.35],
    [0, L.cradleH * 0.35]
  ], lodSeg(24, 14)));
  const cradleMesh = markNamedPart(makeMesh('weight_cradle_ring', cradleGeo, matHardware));
  cradleMesh.position.set(0, L.plinthTopY + 0.006 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 2. Turned Counterweight Shell (Watertight Lathe Profile)
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.32, 0.006 * S],
    [L.rBody * 0.86, 0.018 * S],
    [L.rBody * 1.06, 0.042 * S],
    [L.rBody * 1.08, 0.068 * S],
    [L.rBody * 0.98, 0.092 * S],
    [L.rBody * 0.96, L.bodyH * 0.48],
    [L.rBody * 0.99, L.bodyH * 0.80],
    [L.rBody * 1.07, L.bodyH * 0.87],
    [L.rBody * 1.05, L.bodyH * 0.92],
    [L.rBody * 0.82, L.bodyH * 0.965],
    [L.rBody * 0.48, L.bodyH * 0.992],
    [0, L.bodyH]
  ], lodSeg(28, 16));
  const bodyMesh = markNamedPart(makeMesh('weight_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Forged Compression Hoops & Domed Brass Rivets
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBody * 0.94, 0],
    [L.rBody * 1.09, 0],
    [L.rBody * 1.11, 0.012 * S],
    [L.rBody * 1.11, 0.030 * S],
    [L.rBody * 1.09, 0.042 * S],
    [L.rBody * 0.94, 0.042 * S]
  ], lodSeg(24, 14)));
  const hoopBotY = L.bodyBotY + 0.072 * S;
  const hoopTopY = L.bodyBotY + L.bodyH * 0.78;
  const hoopBot = markNamedPart(makeMesh('weight_hoop_bot', hoopGeo, matIron));
  hoopBot.position.set(0, hoopBotY, 0);
  animGroup.add(hoopBot);
  const hoopTop = markNamedPart(makeMesh('weight_hoop_top', hoopGeo, matIron));
  hoopTop.position.set(0, hoopTopY, 0);
  animGroup.add(hoopTop);
  hoopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const rivetAngles = [0.42, 1.15, 1.99, 2.72, 3.56, 4.29, 5.13, 5.86];
  for (const [hIdx, hy] of [[1, hoopBotY + 0.021 * S], [2, hoopTopY + 0.021 * S]]) {
    for (let ri = 0; ri < rivetAngles.length; ri++) {
      const ra = rivetAngles[ri];
      const rMesh = makeMesh(`weight_rivet_${hIdx}_${ri + 1}`, rivetGeo, matHardware);
      rMesh.position.set(Math.cos(ra) * (L.rBody * 1.11), hy, Math.sin(ra) * (L.rBody * 1.11));
      animGroup.add(rMesh);
    }
  }
  rivetGeo.dispose();

  // 4. Optional Structural Flutes / Cage Ribs (Controlled by fluteCount knob)
  if (L.fluteCount > 0) {
    const fluteLen = (hoopTopY - hoopBotY) + 0.014 * S;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, fluteLen, 0.022 * S, 0.006 * S, 1, 2.4));
    for (let fi = 0; fi < L.fluteCount; fi++) {
      const ang = ((fi + 0.5) / L.fluteCount) * Math.PI * 2;
      const fx = Math.sin(ang) * (L.rBody * 0.99);
      const fz = Math.cos(ang) * (L.rBody * 0.99);
      if (Math.abs(fx) < 0.068 * S && Math.abs(fz) > L.rBody * 0.72) continue;
      const flute = makeMesh(`weight_flute_${fi + 1}`, fluteGeo, matHardware);
      flute.position.set(fx, (hoopBotY + hoopTopY) * 0.5 + 0.021 * S, fz);
      flute.rotation.y = ang;
      animGroup.add(flute);
    }
    fluteGeo.dispose();
  }

  // 5. Front Engraved Weight Plaque (+Z) & Luminous Tension Sight-Glass
  const plaqueW = 0.118 * S;
  const plaqueH = 0.088 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.006 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('weight_front_plaque', plaqueGeo, matHardware));
  plaqueMesh.position.set(0, L.bodyBotY + L.bodyH * 0.45, L.rBody * 0.97);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_weight_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2BA64';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9C7332';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px serif';
    ctx2d.fillText('VIII LB', w * 0.5, h * 0.40, w - 44);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('REGULATOR NO.04', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 160, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('weight_plaque_label', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sightY = L.bodyBotY + L.bodyH * 0.68;
  const sightZ = L.rBody * 0.99;
  const sightBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSight * 1.18, 0],
    [L.rSight * 1.24, 0.012 * S],
    [L.rSight * 1.05, 0.022 * S],
    [L.rSight * 0.82, 0.022 * S],
    [L.rSight * 0.78, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(18, 12)));
  const sightBezel = markNamedPart(makeMesh('weight_sight_bezel', sightBezelGeo, matIron));
  sightBezel.rotation.x = Math.PI * 0.5;
  sightBezel.position.set(0, sightY, sightZ - 0.004 * S);
  animGroup.add(sightBezel);
  sightBezelGeo.dispose();

  const sightCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSight * 0.62, 0)));
  const sightCore = markNamedPart(makeMesh('weight_sight_core', sightCoreGeo, matGlow, false));
  sightCore.position.set(0, sightY, sightZ + 0.009 * S);
  sightCore.scale.set(1.0, 1.0, 0.45);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = new THREE.SphereGeometry(L.rSight * 0.82, lodSeg(14, 10), 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const sightGlass = makeMesh('weight_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.rotation.x = Math.PI * 0.5;
  sightGlass.position.set(0, sightY, sightZ + 0.012 * S);
  sightGlass.scale.set(1.0, 0.42, 1.0);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  // 6. Back-3/4 Calibration Medallion (-Z)
  const rMedallion = 0.048 * S;
  const backMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rMedallion * 1.06, 0],
    [rMedallion * 1.06, 0.014 * S],
    [rMedallion * 0.96, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(20, 12)));
  const backMedMesh = markNamedPart(makeMesh('weight_back_medallion', backMedGeo, matHardware));
  backMedMesh.rotation.x = -Math.PI * 0.5;
  backMedMesh.position.set(0, L.bodyBotY + L.bodyH * 0.48, -L.rBody * 0.95);
  animGroup.add(backMedMesh);
  backMedGeo.dispose();

  const matBackDial = makeCanvasDecal('mat_weight_back_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#2A2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2BA64';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C89844';
    ctx2d.lineWidth = 3;
    for (let t = 0; t < 12; t++) {
      const a = (t / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAL', cx, cy - 12, rad * 1.1);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('1889', cx, cy + 16, rad * 1.1);
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('weight_back_dial_decal', backMedMesh, matBackDial, [rMedallion * 1.70, rMedallion * 1.70], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Top Pulley Yoke Clevis, Suspension Hook & Axle
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.060 * S, 0.018 * S],
    [0.044 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(18, 12)));
  const yokeBase = markNamedPart(makeMesh('pulley_yoke_base', yokeBaseGeo, matIron));
  yokeBase.position.set(0, L.yokeBaseY, 0);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const yokeArmH = (L.yokeCrownY - L.yokeBaseY) + 0.012 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, yokeArmH, 0.016 * S, 0.005 * S, 1, 2.4));
  const yokeZ = L.pulleyThick * 0.5 + 0.018 * S;
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matIron));
    arm.position.set(0, (L.yokeBaseY + L.yokeCrownY) * 0.5, sz * yokeZ);
    animGroup.add(arm);
  }
  yokeArmGeo.dispose();

  const crownBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, yokeZ * 2 + 0.024 * S, 0.006 * S, 1, 2.4));
  const crownBridge = markNamedPart(makeMesh('yoke_crown_bridge', crownBridgeGeo, matIron));
  crownBridge.position.set(0, L.yokeCrownY, 0);
  animGroup.add(crownBridge);
  crownBridgeGeo.dispose();

  const hookPts = [
    [0, L.yokeCrownY - 0.006 * S, 0],
    [0, L.yokeCrownY + 0.026 * S, 0],
    [0.028 * S, L.yokeCrownY + 0.048 * S, 0],
    [0.024 * S, L.hookTopY - 0.010 * S, 0],
    [0.000 * S, L.hookTopY, 0],
    [-0.026 * S, L.hookTopY - 0.014 * S, 0],
    [-0.024 * S, L.yokeCrownY + 0.056 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 18, 10, {
    capEnds: true
  });
  const hookMesh = markNamedPart(makeMesh('suspension_hook', hookGeo, matHardware));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  makeStrutBetween('pulley_axle_shaft', [0, L.pulleyY, -yokeZ - 0.010 * S], [0, L.pulleyY, yokeZ + 0.010 * S], 0.011 * S, matHardware, {
    embed: 0.004 * S, radialSeg: 10, parent: animGroup
  });

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.012 * S, 6)));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const bolt = makeMesh(`pulley_bolt_${tag}`, boltGeo, matHardware);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(0, L.pulleyY, sz * (yokeZ + 0.012 * S));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 8. Grooved Brass Pulley Sheave (Zeroed Rotary Pivot on Z Axis)
  const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_pivot', animGroup, [0, L.pulleyY, 0], {
    role: 'pulley_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const pulleyOffset = makeOffsetGroup(pulleyPivot, 'pulley_spin_offset', { rot: [0, 0, -leverOpen * 1.15] });

  const sheaveHalfT = L.pulleyThick * 0.5;
  const sheaveGeo = makeLatheProfile([
    [0.014 * S, -sheaveHalfT],
    [L.rPulley, -sheaveHalfT],
    [L.rPulley, -sheaveHalfT * 0.65],
    [L.rPulleyGroove, -sheaveHalfT * 0.22],
    [L.rPulleyGroove, sheaveHalfT * 0.22],
    [L.rPulley, sheaveHalfT * 0.65],
    [L.rPulley, sheaveHalfT],
    [0.014 * S, sheaveHalfT]
  ], lodSeg(26, 16));
  const sheaveMesh = markNamedPart(makeMesh('pulley_sheave', sheaveGeo, matHardware));
  sheaveMesh.rotation.x = Math.PI * 0.5;
  pulleyOffset.add(sheaveMesh);
  sheaveGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -sheaveHalfT * 1.15],
    [0.022 * S, -sheaveHalfT * 1.15],
    [0.022 * S, sheaveHalfT * 1.15],
    [0, sheaveHalfT * 1.15]
  ], 14);
  const hubMesh = makeMesh('pulley_hub', hubGeo, matIron);
  hubMesh.rotation.x = Math.PI * 0.5;
  pulleyOffset.add(hubMesh);
  hubGeo.dispose();

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.rPulleyGroove * 1.85, 0.012 * S, 0.003 * S, 1, 2.2));
  for (let si = 0; si < 3; si++) {
    const spoke = makeMesh(`pulley_spoke_${si + 1}`, spokeGeo, matHardware);
    spoke.rotation.z = (si * Math.PI) / 3;
    pulleyOffset.add(spoke);
  }
  spokeGeo.dispose();

  // 9. Articulated Ratchet Arrestor Lever (hinge_mechanism Primary Pivot)
  const leverOrigin = [0.022 * S, L.yokeBaseY + 0.056 * S, yokeZ + 0.006 * S];
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverOrigin, {
    role: 'ratchet_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-52, 12] },
    defaultOpenRatio: leverOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -leverOpen * 0.82] });

  const leverBossGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 10);
  const leverBoss = makeMesh('lever_boss', leverBossGeo, matHardware);
  leverBoss.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2));
  const leverArm = markNamedPart(makeMesh('lever_arm', leverArmGeo, matIron));
  leverArm.position.set(0.052 * S, 0.012 * S, 0.006 * S);
  leverArm.rotation.z = 0.22;
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.2));
  const pawlMesh = makeMesh('lever_pawl', pawlGeo, matHardware);
  pawlMesh.position.set(-0.018 * S, 0.016 * S, -0.012 * S);
  pawlMesh.rotation.z = -0.35;
  leverOffset.add(pawlMesh);
  pawlGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0.006 * S],
    [0.018 * S, 0.024 * S],
    [0.015 * S, 0.044 * S],
    [0, 0.050 * S]
  ], 12);
  const gripMesh = markNamedPart(makeMesh('lever_grip', gripGeo, matGrip));
  gripMesh.rotation.z = -Math.PI * 0.5 + 0.22;
  gripMesh.position.set(0.100 * S, 0.023 * S, 0.006 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 10. Optional Draped Brass Drive Chain & Side Guide Eyelets (Structure Knob)
  if (hasPulleyChain) {
    const rChainArc = L.rPulleyGroove + L.rChain * 0.85;
    const guideY = hoopTopY + 0.021 * S;
    const guideX = L.rBody * 1.15;

    const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 8, 12);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const eyelet = makeMesh(`chain_guide_${sideTag}`, eyeletGeo, matHardware);
      eyelet.position.set(sx * guideX, guideY, 0);
      animGroup.add(eyelet);

      makeStrutBetween(`chain_guide_stem_${sideTag}`, [sx * (L.rBody * 1.04), guideY, 0], [sx * (guideX - 0.010 * S), guideY, 0], 0.006 * S, matIron, {
        embed: 0.005 * S, radialSeg: 8, parent: animGroup
      });
    }
    eyeletGeo.dispose();

    const chainLinkGeo = new THREE.TorusGeometry(L.rChain * 1.25, L.rChain * 0.42, 6, 10);
    // Arch over top of pulley groove
    const arcSteps = 7;
    for (let ai = 0; ai < arcSteps; ai++) {
      const a = (ai / (arcSteps - 1)) * Math.PI;
      const lx = Math.cos(a) * rChainArc;
      const ly = L.pulleyY + Math.sin(a) * rChainArc;
      const link = makeMesh(`chain_arc_link_${ai + 1}`, chainLinkGeo, matHardware);
      link.position.set(lx, ly, 0);
      link.rotation.z = a;
      if (ai % 2 === 1) link.rotation.y = Math.PI * 0.5;
      animGroup.add(link);
    }

    // Left (+X) chain: pulley tangent -> guide eyelet -> coiled chain pile on plinth
    const chainEndY = L.plinthTopY + 0.018 * S;
    const leftTop = [rChainArc, L.pulleyY - 0.008 * S, 0];
    const leftMid = [guideX, guideY, 0];
    const leftBot = [L.rBody * 1.38, chainEndY, 0.012 * S];
    const segsUpper = 4;
    for (let i = 1; i <= segsUpper; i++) {
      const t = i / (segsUpper + 1);
      const link = makeMesh(`chain_l_upper_${i}`, chainLinkGeo, matHardware);
      link.position.set(
        leftTop[0] + (leftMid[0] - leftTop[0]) * t,
        leftTop[1] + (leftMid[1] - leftTop[1]) * t,
        0
      );
      link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    const segsLower = Math.max(5, Math.round((guideY - chainEndY) / (0.042 * S)));
    for (let i = 1; i <= segsLower; i++) {
      const t = i / segsLower;
      const link = makeMesh(`chain_l_lower_${i}`, chainLinkGeo, matHardware);
      link.position.set(
        leftMid[0] + (leftBot[0] - leftMid[0]) * t,
        leftMid[1] + (leftBot[1] - leftMid[1]) * t,
        leftBot[2] * t
      );
      link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }

    // Right (-X) chain: pulley tangent -> guide eyelet -> brass anchor shackle on lower hoop
    const rightTop = [-rChainArc, L.pulleyY - 0.008 * S, 0];
    const rightMid = [-guideX, guideY, 0];
    const rightAnchor = [-L.rBody * 1.13, hoopBotY + 0.021 * S, 0];
    for (let i = 1; i <= segsUpper; i++) {
      const t = i / (segsUpper + 1);
      const link = makeMesh(`chain_r_upper_${i}`, chainLinkGeo, matHardware);
      link.position.set(
        rightTop[0] + (rightMid[0] - rightTop[0]) * t,
        rightTop[1] + (rightMid[1] - rightTop[1]) * t,
        0
      );
      link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    const segsRightLower = Math.max(4, Math.round((guideY - rightAnchor[1]) / (0.045 * S)));
    for (let i = 1; i <= segsRightLower; i++) {
      const t = i / segsRightLower;
      const link = makeMesh(`chain_r_lower_${i}`, chainLinkGeo, matHardware);
      link.position.set(
        rightMid[0] + (rightAnchor[0] - rightMid[0]) * t,
        rightMid[1] + (rightAnchor[1] - rightMid[1]) * t,
        0
      );
      link.rotation.y = i % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    chainLinkGeo.dispose();

    // Coiled brass chain rest on left plinth shoulder (+X)
    const coilGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16);
    const coilMesh = markNamedPart(makeMesh('chain_plinth_coil', coilGeo, matHardware));
    coilMesh.rotation.x = Math.PI * 0.5;
    coilMesh.position.set(L.rBody * 1.38, L.plinthTopY + 0.014 * S, 0.012 * S);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Brass anchor shackle on right lower hoop (-X)
    const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.2));
    const shackleMesh = makeMesh('chain_anchor_shackle', shackleGeo, matIron);
    shackleMesh.position.set(-L.rBody * 1.12, hoopBotY + 0.021 * S, 0);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.hookTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.016 * S, L.rPlinth * 0.66], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0.145 * S, 0.034 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, plinthTrimMesh], {
    name: 'col_weight_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bodyMesh, yokeBase, hookMesh], {
    name: 'col_weight_body',
    type: 'capsule',
    axis: 'y',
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