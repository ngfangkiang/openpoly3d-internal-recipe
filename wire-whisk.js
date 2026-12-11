// Asset: wire_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Culinary Balloon Whisk

export const meta = {
  id: 'wire_whisk',
  name: 'Wire Whisk',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.16,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['whisk', 'kitchen', 'baking', 'culinary', 'utensil', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of whisk for pickup, carry, or kitchen counter display mounting',
    grip: 'Ergonomic handle grip center for character hand_r or hand_l culinary tool equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'pastel_patisserie', 'pro_stainless']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    balloonWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.72,
      max: 1.32,
      step: 0.06
    },
    wireCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 5,
      max: 10,
      step: 1
    },
    hasMixingBall: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Balloon Whisk',
      values: { colorway: 'artisan_walnut', accentColor: '', balloonWidth: 1.0, wireCount: 8, hasMixingBall: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact French Sauce Whisk',
      values: { colorway: 'pro_stainless', accentColor: '', balloonWidth: 0.72, wireCount: 5, hasMixingBall: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Patisserie Balloon Whisk',
      values: { colorway: 'pastel_patisserie', accentColor: '', balloonWidth: 1.30, wireCount: 10, hasMixingBall: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Smart Chef Luminous Whisk',
      values: { colorway: 'pro_stainless', accentColor: '#00E5FF', balloonWidth: 1.08, wireCount: 8, hasMixingBall: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim Patisserie Open Whisk',
      values: { colorway: 'pastel_patisserie', accentColor: '#FF6B8B', balloonWidth: 0.80, wireCount: 6, hasMixingBall: false, nightMode: false, scale: 1.12 }
    }
  },
  relatedAssets: [
    'ceramic_mixing_bowl',
    'wooden_rolling_pin',
    'silicone_spatula',
    'copper_measuring_cups'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'pastel_patisserie', 'pro_stainless'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const balloonWidth = clamp(options.balloonWidth, 0.72, 1.32, 1.0);
  const wireCount = clampInt(options.wireCount, 5, 10, 8);
  const hasMixingBall = options.hasMixingBall !== undefined ? Boolean(options.hasMixingBall) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, balloonWidth, wireCount, hasMixingBall, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut:    { handle: '#8B5A32', grip: '#4A3323', steel: '#C2CDD8', brass: '#D4A24C', accent: '#FF9E2C' },
    pastel_patisserie: { handle: '#F2C6B6', grip: '#FFF4E6', steel: '#CCD6E0', brass: '#E2B45E', accent: '#FF6B8B' },
    pro_stainless:     { handle: '#3E4652', grip: '#262C35', steel: '#B8C4D0', brass: '#8E99A8', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const capH = 0.022 * S;
  const handleH = 0.178 * S;
  const ferruleH = 0.052 * S;
  const handleTopY = capH + handleH;
  const ferruleTopY = handleTopY + ferruleH;
  const cageH = 0.215 * S;
  const totalH = ferruleTopY + cageH;

  const L = strictLayout({
    S,
    capH,
    handleH,
    ferruleH,
    handleTopY,
    ferruleTopY,
    cageH,
    totalH,
    handleMidY: capH + handleH * 0.50,
    rCap: 0.024 * S,
    rHandleBase: 0.022 * S,
    rHandleMax: 0.031 * S,
    rFerruleBot: 0.024 * S,
    rFerruleTop: 0.020 * S,
    rWireRoot: 0.0135 * S,
    rBalloon: 0.068 * balloonWidth * S,
    rWire: 0.0031 * S,
    rBall: 0.021 * S,
    rBail: 0.017 * S,
    wireCount,
    hasMixingBall
  });

  const handleRough = colorway === 'artisan_walnut' ? 0.74 : (colorway === 'pastel_patisserie' ? 0.48 : 0.52);
  const handleMicro = colorway === 'artisan_walnut' ? 'wood' : 'knurled_grip';

  const matHandle = makeMat('mat_whisk_handle', 'wood_natural', {
    color: pal.handle, roughness: handleRough, metalness: 0.04,
    microKind: handleMicro, weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_whisk_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.68, metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_whisk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_whisk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_whisk_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_whisk_handle) matByName.mat_whisk_handle.color.set(p.handle);
    if (matByName.mat_whisk_grip) matByName.mat_whisk_grip.color.set(p.grip);
    if (matByName.mat_whisk_steel) matByName.mat_whisk_steel.color.set(p.steel);
    if (matByName.mat_whisk_brass) matByName.mat_whisk_brass.color.set(p.brass);
    if (matByName.mat_whisk_led) {
      matByName.mat_whisk_led.color.set(aHex);
      setDayEmissive(matByName.mat_whisk_led, aHex, 0.14);
      setNightEmissive(matByName.mat_whisk_led, aHex, 1.35);
    }
  });

  const latheSeg = lodSeg(18, 12);

  // 1. Weighted flat bottom pommel cap (solid y=0 contact)
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap * 0.88, 0],
    [L.rCap, 0.005 * S],
    [L.rCap * 1.03, L.capH * 0.62],
    [L.rHandleBase * 0.96, L.capH],
    [0, L.capH]
  ], latheSeg));
  animGroup.add(markNamedPart(makeMesh('whisk_end_cap', capGeo, matBrass)));
  capGeo.dispose();

  // 2. Back-mounted hanging bail lug & chunky D-ring (stays above y = 0.008 * S)
  const bailLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.5));
  const bailLug = markNamedPart(makeMesh('whisk_bail_lug', bailLugGeo, matBrass));
  bailLug.position.set(0, L.capH * 0.92, -(L.rCap * 0.92));
  animGroup.add(bailLug);
  bailLugGeo.dispose();

  const bailPts = [];
  const bailSteps = 14;
  for (let i = 0; i <= bailSteps; i++) {
    const a = -Math.PI * 0.42 + (i / bailSteps) * Math.PI * 1.84;
    const bx = Math.cos(a) * L.rBail * 0.82;
    const bz = -(L.rCap + 0.004 * S) - (1 + Math.sin(a)) * L.rBail * 0.72;
    const by = L.capH * 0.95 + (1 + Math.sin(a)) * L.rBail * 0.34;
    bailPts.push([bx, by, bz]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0036 * S, lodSeg(14, 8), 6, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('whisk_hanging_bail', bailGeo, matSteel)));
  bailGeo.dispose();

  // 3. Sculpted ergonomic handle body (embedded into cap & ferrule)
  const handleGeo = makeLatheProfile([
    [0, L.capH - 0.005 * S],
    [L.rHandleBase * 0.94, L.capH - 0.005 * S],
    [L.rHandleMax * 0.92, L.capH + L.handleH * 0.16],
    [L.rHandleMax, L.capH + L.handleH * 0.42],
    [L.rHandleMax * 0.95, L.capH + L.handleH * 0.72],
    [L.rFerruleBot * 0.92, L.handleTopY + 0.008 * S],
    [0, L.handleTopY + 0.008 * S]
  ], latheSeg);
  const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 4. Three tactile silicone grip rings around palm swell
  const evalHandleR = (t) => {
    if (t < 0.42) return L.rHandleBase + (L.rHandleMax - L.rHandleBase) * Math.sin((t / 0.42) * Math.PI * 0.5);
    return L.rHandleMax - (L.rHandleMax - L.rFerruleBot * 0.94) * ((t - 0.42) / 0.58);
  };
  for (const [idx, tBand] of [[1, 0.24], [2, 0.40], [3, 0.56]]) {
    const y0 = L.capH + L.handleH * tBand - 0.0065 * S;
    const y1 = L.capH + L.handleH * tBand + 0.0065 * S;
    const rOuter = evalHandleR(tBand) + 0.0032 * S;
    const rInner = evalHandleR(tBand) - 0.003 * S;
    const bandGeo = makeLatheProfile([
      [rInner, y0], [rOuter, y0 + 0.002 * S], [rOuter, y1 - 0.002 * S], [rInner, y1]
    ], latheSeg);
    animGroup.add(makeMesh(`whisk_grip_band_${idx}`, bandGeo, matGrip));
    bandGeo.dispose();
  }

  // 5. Front artisan medallion plate + circular canvas crest decal
  const medY = L.capH + L.handleH * 0.74;
  const medZ = evalHandleR(0.74) + 0.0015 * S;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0155 * S, 0], [0.0165 * S, 0.0035 * S], [0.0145 * S, 0.006 * S], [0, 0.006 * S]
  ], 14));
  medGeo.rotateX(Math.PI * 0.5);
  const medMesh = markNamedPart(makeMesh('whisk_handle_medallion', medGeo, matBrass));
  medMesh.position.set(0, medY, medZ);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_whisk_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF', w * 0.5, h * 0.52, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('whisk_crest_decal', medMesh, matCrestDecal, [0.025 * S, 0.025 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Stepped stainless ferrule collar + upper crimping rim + sealed wire plug
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleTopY - 0.008 * S],
    [L.rFerruleBot * 1.06, L.handleTopY - 0.008 * S],
    [L.rFerruleBot * 1.12, L.handleTopY + 0.006 * S],
    [L.rFerruleTop * 1.04, L.handleTopY + L.ferruleH * 0.66],
    [L.rFerruleTop * 1.08, L.ferruleTopY],
    [0, L.ferruleTopY]
  ], latheSeg));
  animGroup.add(markNamedPart(makeMesh('whisk_ferrule_collar', ferruleGeo, matSteel)));
  ferruleGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFerruleTop * 0.82, L.ferruleTopY - 0.008 * S],
    [L.rFerruleTop * 1.18, L.ferruleTopY - 0.006 * S],
    [L.rFerruleTop * 1.18, L.ferruleTopY + 0.005 * S],
    [L.rFerruleTop * 0.82, L.ferruleTopY + 0.005 * S]
  ], latheSeg));
  animGroup.add(markNamedPart(makeMesh('whisk_ferrule_rim', rimGeo, matBrass)));
  rimGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, L.ferruleTopY - 0.008 * S],
    [L.rFerruleTop * 0.90, L.ferruleTopY - 0.008 * S],
    [L.rFerruleTop * 0.86, L.ferruleTopY + 0.006 * S],
    [0, L.ferruleTopY + 0.008 * S]
  ], 14);
  animGroup.add(makeMesh('whisk_wire_plug', plugGeo, matGrip));
  plugGeo.dispose();

  // 7. Recessed smart-status LED accent ring (<= 10% night emissive)
  const ledY = L.handleTopY + L.ferruleH * 0.36;
  const ledR = (L.rFerruleBot + L.rFerruleTop) * 0.54 + 0.0022 * S;
  const ledGeo = makeLatheProfile([
    [ledR - 0.004 * S, ledY - 0.003 * S],
    [ledR, ledY - 0.002 * S],
    [ledR, ledY + 0.002 * S],
    [ledR - 0.004 * S, ledY + 0.003 * S]
  ], latheSeg);
  animGroup.add(markNamedPart(makeMesh('whisk_led_ring', ledGeo, matLed, false)));
  ledGeo.dispose();

  // 8. Four chunky 1.5x domed ferrule rivets
  const rivetGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const rivet = makeMesh(`whisk_ferrule_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rFerruleBot * 1.07),
      L.handleTopY + 0.007 * S,
      Math.sin(ang) * (L.rFerruleBot * 1.07)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 9. Balloon wire loops (staggered apex heights to eliminate crown Z-fighting)
  const loopSeg = lodSeg(22, 14);
  const wireRadialSeg = lodSeg(8, 6);
  for (let i = 0; i < L.wireCount; i++) {
    const ang = (i / L.wireCount) * Math.PI;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const apexY = L.ferruleTopY + L.cageH + (i - (L.wireCount - 1) * 0.5) * 0.0032 * S;
    const rApexScale = 1.0 - Math.abs(i - (L.wireCount - 1) * 0.5) * 0.025;
    const rMax = L.rBalloon * rApexScale;
    const yRoot = L.ferruleTopY - 0.008 * S;

    const pts = [];
    const halfSteps = 8;
    for (let k = 0; k <= halfSteps * 2; k++) {
      const s = k / (halfSteps * 2); // 0 -> 1
      const theta = s * Math.PI; // 0 (root +) -> pi/2 (apex) -> pi (root -)
      const sideSign = Math.cos(theta); // +1 -> 0 -> -1
      const hFrac = Math.sin(theta); // 0 -> 1 -> 0
      const bellyProfile = Math.pow(hFrac, 0.72) * (0.45 + 0.55 * Math.sin(hFrac * Math.PI * 0.82));
      const rCur = Math.abs(sideSign) * (L.rWireRoot + (rMax - L.rWireRoot) * bellyProfile);
      const yCur = yRoot + (apexY - yRoot) * Math.pow(hFrac, 0.88);
      pts.push([ca * Math.sign(sideSign || 1) * rCur, yCur, sa * Math.sign(sideSign || 1) * rCur]);
    }
    const wireGeo = makeTaperedTube(pts, L.rWire, loopSeg, wireRadialSeg, { capEnds: false });
    animGroup.add(markNamedPart(makeMesh(`whisk_wire_loop_${i + 1}`, wireGeo, matSteel)));
    wireGeo.dispose();
  }

  // 10. Optional inner agitator mixing ball, coiled center stem & silicone drip-guard collar
  if (L.hasMixingBall) {
    const dripGeo = makeLatheProfile([
      [L.rFerruleBot * 0.94, L.handleTopY - 0.010 * S],
      [L.rHandleMax * 1.12, L.handleTopY - 0.004 * S],
      [L.rHandleMax * 1.14, L.handleTopY + 0.005 * S],
      [L.rFerruleBot * 0.98, L.handleTopY + 0.009 * S]
    ], latheSeg);
    animGroup.add(markNamedPart(makeMesh('whisk_drip_guard', dripGeo, matGrip)));
    dripGeo.dispose();

    const ballCenterY = L.ferruleTopY + L.cageH * 0.52;
    const stemPts = [];
    const stemSteps = 12;
    for (let k = 0; k <= stemSteps; k++) {
      const u = k / stemSteps;
      const y = L.ferruleTopY - 0.004 * S + u * (ballCenterY - L.ferruleTopY + 0.004 * S);
      const coilR = Math.sin(u * Math.PI) * 0.0075 * S;
      const a = u * Math.PI * 4.5;
      stemPts.push([Math.cos(a) * coilR, y, Math.sin(a) * coilR]);
    }
    const stemGeo = makeTaperedTube(stemPts, L.rWire * 0.92, lodSeg(14, 10), 6, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('whisk_agitator_stem', stemGeo, matSteel)));
    stemGeo.dispose();

    const ballGeo = makeLatheProfile([
      [0, -L.rBall],
      [L.rBall * 0.72, -L.rBall * 0.72],
      [L.rBall, 0],
      [L.rBall * 0.72, L.rBall * 0.72],
      [0, L.rBall]
    ], 14);
    const ballMesh = markNamedPart(makeMesh('whisk_mixing_ball', ballGeo, matSteel));
    ballMesh.position.set(0, ballCenterY, 0);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const eqGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBall * 0.96, -0.0045 * S],
      [L.rBall * 1.09, -0.003 * S],
      [L.rBall * 1.09, 0.003 * S],
      [L.rBall * 0.96, 0.0045 * S]
    ], 14));
    const eqMesh = makeMesh('whisk_ball_band', eqGeo, matBrass);
    eqMesh.position.set(0, ballCenterY, 0);
    animGroup.add(eqMesh);
    eqGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleMidY, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_wire_whisk_main',
    type: 'capsule',
    axis: 'y',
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