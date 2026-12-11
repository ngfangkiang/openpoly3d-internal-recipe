// Asset: wall_fire_cylinder | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted pressurized fire cylinder with hinged squeeze lever, pressure gauge, discharge hose, and optional safety cage.

export const meta = {
  id: 'wall_fire_cylinder',
  name: 'Wall Fire Cylinder',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'emergency_equipment', 'customizable_colorway'],
  sceneTags: ['fire', 'extinguisher', 'cylinder', 'wall', 'safety', 'industrial', 'emergency', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor facing into the supporting wall surface',
    vfx_muzzle: 'Discharge horn nozzle tip for foam or CO2 spray VFX emitters',
    top_stack: 'Upper bracket or hood mount for optional status beacons or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'signal_red',
      options: ['signal_red', 'industrial_yellow', 'marine_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cylinderHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.80,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPress: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Signal Red Safety Station',
      values: { colorway: 'signal_red', accentColor: '', cylinderHeight: 0.62, hasProtectiveCage: true, leverPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Wall Bracket',
      values: { colorway: 'industrial_yellow', accentColor: '', cylinderHeight: 0.48, hasProtectiveCage: false, leverPress: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Marine Fire Station',
      values: { colorway: 'marine_cobalt', accentColor: '#00E5FF', cylinderHeight: 0.78, hasProtectiveCage: true, leverPress: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Alert',
      values: { colorway: 'signal_red', accentColor: '#FF9E2C', cylinderHeight: 0.64, hasProtectiveCage: true, leverPress: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bracket Active Squeeze',
      values: { colorway: 'industrial_yellow', accentColor: '#3FB950', cylinderHeight: 0.56, hasProtectiveCage: false, leverPress: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pullbox',
    'emergency_exit_light_sign',
    'industrial_hose_reel_cabinet',
    'hazard_sprinkler_valve_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['signal_red', 'industrial_yellow', 'marine_cobalt'], 'signal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cylinderHeight = clamp(options.cylinderHeight, 0.46, 0.80, 0.62);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const leverPress = clamp(options.leverPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cylinderHeight, hasProtectiveCage, leverPress, nightMode, scale: scaleVal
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
    signal_red:        { paint: '#C93038', bracket: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#282C33', accent: '#FF3B30', labelStripe: '#F2B83B' },
    industrial_yellow: { paint: '#E0A11B', bracket: '#343B44', brass: '#C9963E', steel: '#AEB9C6', rubber: '#252930', accent: '#FF9E2C', labelStripe: '#282C33' },
    marine_cobalt:     { paint: '#265CC4', bracket: '#2F3742', brass: '#D8AB54', steel: '#C2CDD8', rubber: '#232830', accent: '#00E5FF', labelStripe: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.signal_red;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rCyl = 0.092 * S;
  const cylBodyH = cylinderHeight * S;
  const cylDomeH = rCyl * 0.72;
  const bootH = 0.068 * S;
  const plateW = (hasProtectiveCage ? 0.34 : 0.23) * S;
  const plateD = 0.024 * S;
  const shelfH = 0.022 * S;
  const shelfY = shelfH * 0.5;
  const cylBaseY = shelfH - 0.004 * S;
  const cylZ = plateD + rCyl + 0.026 * S;
  const neckBaseY = cylBaseY + cylBodyH + cylDomeH;
  const rNeck = 0.028 * S;
  const neckH = 0.036 * S;
  const valveY = neckBaseY + neckH + 0.028 * S;
  const valveW = 0.062 * S;
  const valveH = 0.056 * S;
  const valveD = 0.056 * S;
  const plateH = (hasProtectiveCage ? (valveY + 0.19 * S) : (valveY + 0.04 * S));
  const shelfD = cylZ + rCyl + 0.024 * S;
  const rGauge = 0.024 * S;
  const rHose = 0.0135 * S;
  const rNozzle = 0.034 * S;
  const rBeacon = 0.026 * S;
  const rPinRing = 0.018 * S;
  const leverHingeX = valveW * 0.34;
  const leverHingeY = valveY + valveH * 0.36;
  const leverHingeZ = cylZ;
  const nozzleTipX = -(rCyl + 0.046 * S);
  const nozzleTipY = cylBaseY + cylBodyH * 0.24;
  const nozzleTipZ = cylZ + 0.026 * S;
  const topAnchorY = hasProtectiveCage ? (plateH + 0.056 * S) : plateH;

  const L = strictLayout({
    S, rCyl, cylBodyH, cylDomeH, bootH, plateW, plateH, plateD,
    shelfH, shelfY, shelfD, cylBaseY, cylZ, neckBaseY, rNeck, neckH,
    valveY, valveW, valveH, valveD, rGauge, rHose, rNozzle, rBeacon, rPinRing,
    leverHingeX, leverHingeY, leverHingeZ, nozzleTipX, nozzleTipY, nozzleTipZ, topAnchorY
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matPaint = makeMat('mat_cyl_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.32, metalness: 0.22, hdrMetalness: 0.38,
    clearcoat: 0.45, clearcoatRoughness: 0.20, weathering: 'subtle'
  });
  const matBracket = makeMat('mat_wall_bracket', 'secondary_trim', {
    color: pal.bracket, roughness: 0.62, metalness: 0.32, hdrMetalness: 0.65,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_hose', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.signal_red;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cyl_paint) matByName.mat_cyl_paint.color.set(p.paint);
    if (matByName.mat_wall_bracket) matByName.mat_wall_bracket.color.set(p.bracket);
    if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_rubber_hose) matByName.mat_rubber_hose.color.set(p.rubber);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(aHex);
      setDayEmissive(matByName.mat_beacon_core, aHex, 0.20);
      setNightEmissive(matByName.mat_beacon_core, aHex, 1.45);
    }
  });

  // --- 1. Wall Backplate, Rear Keyhole Bosses & Support L-Shelf ---
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, smooth));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', backplateGeo, matBracket));
  backplateMesh.position.set(0, L.plateH * 0.5, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.008 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const [bIdx, by] of [[1, 0.07 * S], [2, L.plateH - 0.06 * S]]) {
      const bolt = makeMesh(`wall_mount_bolt_${sx > 0 ? 'l' : 'r'}_${bIdx}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plateW * 0.5 - 0.028 * S), by, L.plateD + 0.003 * S);
      animGroup.add(bolt);
    }
  }
  for (const [rIdx, ry] of [[1, L.plateH * 0.22], [2, L.plateH * 0.78]]) {
    const boss = makeMesh(`wall_rear_cleat_${rIdx}`, rearBossGeo, matSteel);
    boss.position.set(0, ry, 0.002 * S);
    animGroup.add(boss);
  }
  boltGeo.dispose();
  rearBossGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCyl * 2.25, L.shelfH, L.shelfD, 0.006 * S, 2, smooth));
  const shelfMesh = markNamedPart(makeMesh('bracket_support_shelf', shelfGeo, matBracket));
  shelfMesh.position.set(0, L.shelfY, L.shelfD * 0.5);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const gussetPts = [[0, 0], [L.shelfD * 0.76, 0], [0, 0.072 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`shelf_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matBracket);
    gusset.position.set(sx * (L.rCyl * 0.88), L.shelfH - 0.003 * S, L.plateD - 0.004 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // --- 2. Pressurized Fire Cylinder Vessel & Rubber Base Boot ---
  const latheSeg = lodSeg(24, 14);
  const cylProfile = [
    [0, 0],
    [L.rCyl * 0.86, 0],
    [L.rCyl * 0.98, 0.012 * S],
    [L.rCyl, 0.032 * S],
    [L.rCyl, L.cylBodyH],
    [L.rCyl * 0.96, L.cylBodyH + L.cylDomeH * 0.34],
    [L.rCyl * 0.78, L.cylBodyH + L.cylDomeH * 0.68],
    [L.rCyl * 0.44, L.cylBodyH + L.cylDomeH * 0.92],
    [L.rNeck * 1.15, L.cylBodyH + L.cylDomeH],
    [0, L.cylBodyH + L.cylDomeH]
  ];
  const cylGeo = makeLatheProfile(cylProfile, latheSeg);
  const cylMesh = markNamedPart(makeMesh('fire_cylinder_tank', cylGeo, matPaint));
  cylMesh.position.set(0, L.cylBaseY, L.cylZ);
  animGroup.add(cylMesh);
  cylGeo.dispose();

  const bootProfile = [
    [0, 0],
    [L.rCyl * 1.04, 0],
    [L.rCyl * 1.07, 0.012 * S],
    [L.rCyl * 1.06, L.bootH * 0.82],
    [L.rCyl * 1.015, L.bootH],
    [0, L.bootH]
  ];
  const bootGeo = makeLatheProfile(bootProfile, latheSeg);
  const bootMesh = markNamedPart(makeMesh('cylinder_rubber_boot', bootGeo, matRubber));
  bootMesh.position.set(0, L.cylBaseY - 0.002 * S, L.cylZ);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const neckProfile = [
    [0, 0],
    [L.rNeck * 1.24, 0],
    [L.rNeck * 1.24, L.neckH * 0.42],
    [L.rNeck * 0.98, L.neckH * 0.48],
    [L.rNeck * 0.98, L.neckH],
    [0, L.neckH]
  ];
  const neckGeo = makeLatheProfile(neckProfile, lodSeg(16, 10));
  const neckMesh = markNamedPart(makeMesh('cylinder_valve_collar', neckGeo, matBrass));
  neckMesh.position.set(0, L.neckBaseY - 0.006 * S, L.cylZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Front instruction label decal conformed onto curved tank wall
  const matLabelDecal = makeCanvasDecal('mat_fire_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1F242B';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.fillRect(0, h * 0.24, w, h * 0.08);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE ABC', w * 0.5, h * 0.13, w * 0.86);

    ctx2d.fillStyle = '#C93038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSTRUCTIONS', w * 0.5, h * 0.41, w * 0.86);

    ctx2d.fillStyle = '#2B313A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('1. PULL PIN', w * 0.5, h * 0.55, w * 0.84);
    ctx2d.fillText('2. AIM LOW', w * 0.5, h * 0.67, w * 0.84);
    ctx2d.fillText('3. SQUEEZE', w * 0.5, h * 0.79, w * 0.84);

    ctx2d.fillStyle = '#1F242B';
    ctx2d.fillRect(16, h * 0.88, w - 32, h * 0.07);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('cylinder_instruction_label', cylMesh, matLabelDecal, [L.rCyl * 1.48, L.cylBodyH * 0.48], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // --- 3. Clamping Cradle Saddle, Retention Straps & Quick-Release Clasps ---
  const saddlePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCyl * 1.05, L.cylBodyH * 0.66, 0.032 * S, 0.006 * S, 1, 2.5));
  const saddlePad = makeMesh('bracket_cradle_saddle', saddlePadGeo, matRubber);
  saddlePad.position.set(0, L.cylBaseY + L.cylBodyH * 0.50, L.plateD + 0.016 * S);
  animGroup.add(saddlePad);
  saddlePadGeo.dispose();

  const strapYs = [L.cylBaseY + L.cylBodyH * 0.28, L.cylBaseY + L.cylBodyH * 0.74];
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const rStrap = L.rCyl + 0.008 * S;
  for (const [sIdx, sy] of strapYs.entries()) {
    const pts = [];
    const segs = 14;
    for (let i = 0; i <= segs; i++) {
      const ang = -Math.PI * 0.62 + (Math.PI * 1.24) * (i / segs);
      pts.push([Math.sin(ang) * rStrap, sy, L.cylZ + Math.cos(ang) * rStrap]);
    }
    pts.unshift([-rStrap * 0.88, sy, L.plateD + 0.002 * S]);
    pts.push([rStrap * 0.88, sy, L.plateD + 0.002 * S]);
    const strapGeo = makeTaperedTube(pts, 0.008 * S, lodSeg(20, 12), 6, {
      profile: 'strap', aspect: 2.2, widthHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`cylinder_clamp_strap_${sIdx + 1}`, strapGeo, matSteel));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const clasp = makeMesh(`strap_toggle_clasp_${sIdx + 1}`, claspGeo, matBrass);
    clasp.position.set(0, sy, L.cylZ + rStrap + 0.007 * S);
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // --- 4. Valve Manifold, Pressure Gauge, Carry Handle & Hinged Squeeze Lever ---
  const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.valveW, L.valveH, L.valveD, 0.008 * S, 2, smooth));
  const valveMesh = markNamedPart(makeMesh('valve_manifold_body', valveGeo, matBrass));
  valveMesh.position.set(0, L.valveY, L.cylZ);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // Front circular pressure gauge bezel + dial decal + glass lens
  const gaugeProfile = [
    [0, 0],
    [L.rGauge * 0.72, 0],
    [L.rGauge * 0.72, 0.012 * S],
    [L.rGauge * 1.06, 0.014 * S],
    [L.rGauge * 1.06, 0.028 * S],
    [L.rGauge * 0.92, 0.030 * S],
    [0, 0.030 * S]
  ];
  const gaugeGeo = makeLatheProfile(gaugeProfile, lodSeg(18, 12));
  gaugeGeo.rotateX(Math.PI / 2);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeGeo, matBrass));
  gaugeBezel.position.set(0, L.valveY, L.cylZ + L.valveD * 0.42);
  animGroup.add(gaugeBezel);
  gaugeGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Red-Green-Red pressure zones
    ctx2d.lineWidth = 18;
    ctx2d.strokeStyle = '#D93038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 0.80, Math.PI * 1.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2EA043';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.25, Math.PI * 1.75);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D93038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.75, Math.PI * 2.20);
    ctx2d.stroke();

    // Pressure needle pointing into green OK zone
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.12, cy - rad * 0.64);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.46, w * 0.50);
  }, {
    width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.02,
    nightEmissive: '#7CE8A0', nightEmissiveIntensity: 0.55
  });

  mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.004 * S, lodSeg(16, 10));
  lensGeo.rotateX(Math.PI / 2);
  const lensMesh = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.valveY, L.cylZ + L.valveD * 0.42 + 0.036 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Lower stationary carry handle extending +X
  const lowerHandlePts = [
    [L.valveW * 0.35, L.valveY - 0.012 * S, L.cylZ],
    [L.valveW * 0.35 + 0.075 * S, L.valveY - 0.018 * S, L.cylZ],
    [L.valveW * 0.35 + 0.128 * S, L.valveY - 0.032 * S, L.cylZ]
  ];
  const lowerHandleGeo = makeTaperedTube(lowerHandlePts, [0.008 * S, 0.009 * S, 0.008 * S], 10, 6, {
    profile: 'strap', aspect: 2.0, widthHint: [0, 0, 1]
  });
  const lowerHandle = markNamedPart(makeMesh('valve_carry_handle', lowerHandleGeo, matBracket));
  animGroup.add(lowerHandle);
  lowerHandleGeo.dispose();

  // Articulated upper squeeze lever (`lever_pivot`, Zeroed Rest Pose, squeezes down around -Z)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverHingeX, L.leverHingeY, L.leverHingeZ], {
    role: 'squeeze_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 0] },
    defaultOpenRatio: leverPress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [0, 0, -leverPress * 0.34] });

  const upperLeverPts = [
    [-0.010 * S, 0.0, 0],
    [0.068 * S, 0.032 * S, 0],
    [0.132 * S, 0.044 * S, 0]
  ];
  const upperLeverGeo = makeTaperedTube(upperLeverPts, [0.009 * S, 0.0095 * S, 0.0085 * S], 10, 6, {
    profile: 'strap', aspect: 2.1, widthHint: [0, 0, 1]
  });
  const upperLeverMesh = markNamedPart(makeMesh('valve_squeeze_lever', upperLeverGeo, matSteel));
  leverOffset.add(upperLeverMesh);
  upperLeverGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.valveD * 0.85, 8);
  hingePinGeo.rotateX(Math.PI / 2);
  const hingePin = makeMesh('lever_hinge_pin', hingePinGeo, matBrass);
  leverPivot.add(hingePin);
  hingePinGeo.dispose();

  // Safety pull-pin & ring on valve side (shifts outward with leverPress)
  const pinPullShift = leverPress * 0.022 * S;
  const pinShaft = makeStrutBetween(
    'safety_pin_shaft',
    [L.valveW * 0.36, L.valveY + 0.004 * S, L.cylZ - 0.014 * S],
    [L.valveW * 0.36, L.valveY + 0.004 * S, L.cylZ + 0.038 * S + pinPullShift],
    0.0035 * S, matBrass, { radialSeg: 6, parent: animGroup }
  );
  markNamedPart(pinShaft);

  const pinRingGeo = new THREE.TorusGeometry(L.rPinRing, 0.004 * S, 8, 16);
  const pinRing = markNamedPart(makeMesh('safety_pull_ring', pinRingGeo, matBrass));
  pinRing.position.set(L.valveW * 0.36, L.valveY + 0.004 * S, L.cylZ + 0.038 * S + L.rPinRing + pinPullShift);
  pinRing.rotation.y = Math.PI * 0.15;
  animGroup.add(pinRing);
  pinRingGeo.dispose();

  // --- 5. Discharge Hose, Ferrule, Side Clip & Flared Conical Horn (-X Side) ---
  const ferruleGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.028 * S, 6);
  ferruleGeo.rotateZ(Math.PI / 2);
  const ferruleMesh = makeMesh('hose_valve_ferrule', ferruleGeo, matBrass);
  ferruleMesh.position.set(-L.valveW * 0.56, L.valveY, L.cylZ);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const hosePts = [
    [-L.valveW * 0.58, L.valveY, L.cylZ],
    [-(L.rCyl + 0.036 * S), L.valveY - 0.016 * S, L.cylZ + 0.006 * S],
    [-(L.rCyl + 0.056 * S), L.cylBaseY + L.cylBodyH * 0.86, L.cylZ + 0.014 * S],
    [-(L.rCyl + 0.052 * S), L.cylBaseY + L.cylBodyH * 0.58, L.cylZ + 0.022 * S],
    [L.nozzleTipX, L.nozzleTipY + 0.115 * S, L.nozzleTipZ]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, lodSeg(22, 14), lodSeg(10, 6), { profile: 'round' });
  const hoseMesh = markNamedPart(makeMesh('discharge_rubber_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const hornProfile = [
    [0, 0],
    [L.rNozzle * 0.78, 0],
    [L.rNozzle, 0.008 * S],
    [L.rNozzle * 0.82, 0.048 * S],
    [L.rHose * 1.18, 0.112 * S],
    [L.rHose * 1.25, 0.122 * S],
    [0, 0.122 * S]
  ];
  const hornGeo = makeLatheProfile(hornProfile, lodSeg(18, 12));
  const hornMesh = markNamedPart(makeMesh('discharge_nozzle_horn', hornGeo, matRubber));
  hornMesh.position.set(L.nozzleTipX, L.nozzleTipY, L.nozzleTipZ);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Clip bridging lower cylinder strap to hose neck so horn is physically secured
  const hoseClip = makeStrutBetween(
    'hose_retention_clip',
    [-L.rCyl * 0.92, L.cylBaseY + L.cylBodyH * 0.44, L.cylZ + 0.014 * S],
    [L.nozzleTipX + 0.004 * S, L.cylBaseY + L.cylBodyH * 0.44, L.nozzleTipZ],
    0.009 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(hoseClip);

  // --- 6. Conditional Structure: Protective Safety Cage, Emergency Strobe & Signboard ---
  if (hasProtectiveCage) {
    const hoodD = L.cylZ + L.rCyl * 0.82;
    const hoodH = 0.032 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, hoodH, hoodD, 0.007 * S, 2, smooth));
    const hoodMesh = markNamedPart(makeMesh('safety_cage_hood', hoodGeo, matBracket));
    hoodMesh.position.set(0, L.plateH - hoodH * 0.5, hoodD * 0.5);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Side tubular guard rails framing the cylinder
    for (const sx of [-1, 1]) {
      const railX = sx * (L.plateW * 0.5 - 0.018 * S);
      const railPts = [
        [railX, 0.06 * S, L.plateD * 0.7],
        [railX, 0.06 * S, L.cylZ + L.rCyl * 0.45],
        [railX, L.plateH - hoodH * 0.5, L.cylZ + L.rCyl * 0.45],
        [railX, L.plateH - hoodH * 0.5, L.plateD * 0.7]
      ];
      const railGeo = makeTaperedTube(railPts, 0.011 * S, lodSeg(18, 12), 8, { profile: 'round' });
      const railMesh = markNamedPart(makeMesh(`cage_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel));
      animGroup.add(railMesh);
      railGeo.dispose();
    }

    // Overhead "FIRE" emergency header sign plaque
    const signW = L.plateW * 0.84;
    const signH = 0.078 * S;
    const signD = 0.014 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.004 * S, 1, 2.5));
    const signMesh = markNamedPart(makeMesh('fire_header_signboard', signGeo, matPaint));
    signMesh.position.set(0, L.plateH - hoodH - signH * 0.48, hoodD - signD * 0.5);
    animGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_fire_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B81D24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FIRE POINT', w * 0.5, h * 0.52, w * 0.84);
    }, {
      width: 256, height: 96, roughness: 0.30, metalness: 0.04,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
      nightEmissive: '#FFD6A5', nightEmissiveIntensity: 0.65
    });

    mountSurfaceDecal('fire_sign_graphic', signMesh, matSignDecal, [signW * 0.92, signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    // Emergency strobe beacon mounted on top of the hood
    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.25, 0.016 * S, lodSeg(14, 10));
    const beaconBase = makeMesh('strobe_beacon_base', beaconBaseGeo, matBracket);
    beaconBase.position.set(0, L.plateH + 0.006 * S, L.cylZ * 0.68);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.62, 0.032 * S, lodSeg(12, 8));
    const beaconCore = markNamedPart(makeMesh('strobe_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(0, L.plateH + 0.028 * S, L.cylZ * 0.68);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const domeProfile = [
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon, 0.026 * S],
      [L.rBeacon * 0.84, 0.040 * S],
      [L.rBeacon * 0.45, 0.048 * S],
      [0, 0.050 * S]
    ];
    const domeGeo = makeLatheProfile(domeProfile, lodSeg(16, 10));
    const beaconDome = markNamedPart(makeMesh('strobe_beacon_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, L.plateH + 0.012 * S, L.cylZ * 0.68);
    animGroup.add(beaconDome);
    domeGeo.dispose();
  } else {
    // Compact status indicator LED pill on upper bare backplate for night readability
    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const ledHousing = makeMesh('status_led_housing', ledHousingGeo, matSteel);
    ledHousing.position.set(0, L.plateH - 0.026 * S, L.plateD + 0.005 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const ledCoreGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const ledCore = markNamedPart(makeMesh('status_led_core', ledCoreGeo, matBeacon, false));
    ledCore.position.set(0, L.plateH - 0.026 * S, L.plateD + 0.012 * S);
    animGroup.add(ledCore);
    ledCoreGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('wall_mount', animGroup, [0, L.plateH * 0.5, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('vfx_muzzle', animGroup, [L.nozzleTipX, L.nozzleTipY, L.nozzleTipZ], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topAnchorY, L.cylZ * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wall_fire_station',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_fire_cylinder_tank',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.cylBaseY + L.cylBodyH * 0.5, L.cylZ],
    radius: L.rCyl * 1.04,
    height: L.cylBodyH + L.cylDomeH,
    axis: 'y',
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