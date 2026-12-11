// Asset: floor_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Interactive pressure-activated floor pad with prismatic depressible plate, recessed spring well, energy core, and optional corner armor/side conduit.

export const meta = {
  id: 'floor_pad',
  name: 'Interactive Floor Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_trigger', 'emissive_status', 'customizable_colorway'],
  sceneTags: ['gameplay', 'trigger', 'floor_pad', 'pressure_plate', 'scifi', 'interactive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the depressible pressure plate for standing characters, crates, or trigger pickups',
    interior_socket: 'Center energy core emitter point inside the recessed mechanism well',
    slot_1: 'Front status beacon port for optional indicator modules or VFX signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_hazard',
      options: ['tactical_hazard', 'arcane_slate', 'lab_clean']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padSize: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.80,
      max: 1.45,
      step: 0.05
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideConduit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Tactical Hazard Pad',
      values: { colorway: 'tactical_hazard', accentColor: '', padSize: 1.10, hasCornerBumpers: true, hasSideConduit: true, pressAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Lab Sensor Pad',
      values: { colorway: 'lab_clean', accentColor: '', padSize: 0.80, hasCornerBumpers: false, hasSideConduit: false, pressAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Depressed Pad',
      values: { colorway: 'tactical_hazard', accentColor: '', padSize: 1.45, hasCornerBumpers: true, hasSideConduit: true, pressAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Active Arcane Trigger',
      values: { colorway: 'arcane_slate', accentColor: '#00E5FF', padSize: 1.15, hasCornerBumpers: true, hasSideConduit: true, pressAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Armored Plate',
      values: { colorway: 'arcane_slate', accentColor: '#FF9E2C', padSize: 1.25, hasCornerBumpers: true, hasSideConduit: false, pressAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_activation_lever',
    'laser_emitter_pylon',
    'weighted_trigger_cube',
    'security_blast_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_hazard', 'arcane_slate', 'lab_clean'], 'tactical_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padSize = clamp(options.padSize, 0.80, 1.45, 1.10);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padSize, hasCornerBumpers, hasSideConduit, pressAmount, nightMode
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
    tactical_hazard: {
      chassis: '#4C5460',
      trim: '#2D323A',
      plate: '#6A7382',
      metal: '#B4C0CE',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      stripeBg: '#2A2F37',
      stripeFg: '#E8A838'
    },
    arcane_slate: {
      chassis: '#4A5164',
      trim: '#2B3040',
      plate: '#5F6980',
      metal: '#9CA8BA',
      brass: '#C99B49',
      glow: '#00E5FF',
      stripeBg: '#252B3B',
      stripeFg: '#00E5FF'
    },
    lab_clean: {
      chassis: '#DCE3EC',
      trim: '#46505E',
      plate: '#B8C4D4',
      metal: '#9AA8B8',
      brass: '#C8A45D',
      glow: '#2F80ED',
      stripeBg: '#3A4350',
      stripeFg: '#4FD1FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = padSize / 1.10;
  const baseW = padSize;
  const baseD = padSize;
  const footH = 0.028 * S;
  const baseH = 0.115 * S;
  const rimW = 0.115 * S;
  const recessDepth = 0.072 * S;
  const wellFloorY = footH + baseH - recessDepth;
  const plateW = baseW - rimW * 2 - 0.024 * S;
  const plateD = baseD - rimW * 2 - 0.024 * S;
  const plateH = 0.052 * S;
  const plateTravel = 0.036 * S;
  const plateRestY = footH + baseH + 0.012 * S;
  const rCore = 0.075 * S;
  const rLens = 0.115 * S;
  const rBolt = 0.016 * S;
  const L = strictLayout({
    S, baseW, baseD, footH, baseH, rimW, recessDepth, wellFloorY,
    plateW, plateD, plateH, plateTravel, plateRestY, rCore, rLens, rBolt,
    hasCornerBumpers, hasSideConduit
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const dayGlowIntensity = 0.28 + pressAmount * 0.65;
  const nightGlowIntensity = 1.15 + pressAmount * 0.55;

  const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPlate = makeMat('mat_pad_plate', 'primary_surface', {
    color: pal.plate,
    roughness: 0.46,
    metalness: 0.24,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? nightGlowIntensity : dayGlowIntensity,
    dayEmissive: glowHex,
    dayEmissiveIntensity: dayGlowIntensity,
    nightEmissive: glowHex,
    nightEmissiveIntensity: nightGlowIntensity,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    const pAmt = typeof applied.pressAmount === 'number' ? applied.pressAmount : 0;
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_plate) matByName.mat_pad_plate.color.set(p.plate);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.28 + pAmt * 0.65);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.15 + pAmt * 0.55);
    }
  });

  // 1. Primary Base Skirt & Recessed Plinth Housing
  const skirtGeo = makeRoundedBox(L.baseW + 0.040 * S, L.footH, L.baseD + 0.040 * S, 0.012 * S, 2, smoothVal);
  const skirtMesh = markNamedPart(makeMesh('pad_rubber_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.rimW, L.recessDepth, 0.016 * S, { upAxis: '+y' })
  );
  const plinthMesh = markNamedPart(makeMesh('pad_base_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 Corner Stabilizer Feet
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH * 0.9, 0.14 * S, 0.010 * S, 1, 2.8));
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const fMesh = makeMesh(`pad_foot_${fxIdx}_${fzIdx}`, footPadGeo, matMetal);
      fMesh.position.set(sx * (L.baseW * 0.5 - 0.03 * S), L.footH * 0.45, sz * (L.baseD * 0.5 - 0.03 * S));
      animGroup.add(fMesh);
    }
  }
  footPadGeo.dispose();

  // 4 Hydraulic Spring Guide Posts Inside Recessed Well
  const postH = L.recessDepth + 0.020 * S;
  const springPostGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, postH * 0.25],
    [0.026 * S, postH * 0.30],
    [0.032 * S, postH * 0.45],
    [0.024 * S, postH * 0.55],
    [0.032 * S, postH * 0.70],
    [0.022 * S, postH * 0.80],
    [0.022 * S, postH],
    [0, postH]
  ], 12);
  const postOffX = L.plateW * 0.34;
  const postOffZ = L.plateD * 0.34;
  for (const [pi, px, pz] of [[1, -postOffX, postOffZ], [2, postOffX, postOffZ], [3, -postOffX, -postOffZ], [4, postOffX, -postOffZ]]) {
    const post = makeMesh(`pad_spring_post_${pi}`, springPostGeo, matBrass);
    post.position.set(px, L.wellFloorY - 0.008 * S, pz);
    animGroup.add(post);
  }
  springPostGeo.dispose();

  // Central Energy Core Pivot inside Well
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wellFloorY + 0.022 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rCore * 1.45, 0],
    [L.rCore * 1.35, 0.022 * S],
    [L.rCore * 0.95, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  const coreCollar = makeMesh('pad_core_ring', coreCollarGeo, matMetal);
  coreCollar.position.set(0, -0.022 * S, 0);
  corePivot.add(coreCollar);
  coreCollarGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.78, 0)));
  const coreGem = markNamedPart(makeMesh('pad_energy_core', coreGemGeo, matGlow, false));
  coreGem.scale.set(1.15, 0.62, 1.15);
  coreGem.position.set(0, 0.016 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 2. Prismatic Depressible Pressure Plate Assembly
  const platePivot = markNamedPart(mountPivotAtLocal('plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plateTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_press_offset', [0, 0, 0], [0, -pressAmount * L.plateTravel, 0]);

  const plateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.016 * S, 2, smoothVal, 0.96)
  );
  const plateMesh = markNamedPart(makeMesh('pad_top_plate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, 0);
  plateOffset.add(plateMesh);
  plateGeo.dispose();

  // Octagonal Metal Frame Ring on Top Plate (CCW outer, CW inner hole)
  const rOuterOct = Math.min(L.plateW, L.plateD) * 0.34;
  const rInnerOct = L.rLens * 1.02;
  const outerOct = [];
  const innerOct = [];
  for (let i = 0; i < 8; i++) {
    const aCCW = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const aCW = -((i / 8) * Math.PI * 2 + Math.PI / 8);
    outerOct.push([Math.cos(aCCW) * rOuterOct, Math.sin(aCCW) * rOuterOct]);
    innerOct.push([Math.cos(aCW) * rInnerOct, Math.sin(aCW) * rInnerOct]);
  }
  const ringFrameGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(outerOct, 0.014 * S, 0.004 * S, {
      axis: 'y',
      cornerRadius: 0.008 * S,
      bevelSegments: 1,
      holes: [innerOct]
    })
  );
  const ringFrame = markNamedPart(makeMesh('pad_plate_ring_frame', ringFrameGeo, matMetal));
  ringFrame.position.set(0, L.plateH * 0.5 + 0.002 * S, 0);
  plateOffset.add(ringFrame);
  ringFrameGeo.dispose();

  // Protective Glass Core Lens Dome at Center
  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.96, 0.010 * S],
    [L.rLens * 0.72, 0.022 * S],
    [L.rLens * 0.35, 0.029 * S],
    [0, 0.031 * S]
  ], 18);
  const lensMesh = markNamedPart(makeMesh('pad_center_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.plateH * 0.5 - 0.002 * S, 0);
  plateOffset.add(lensMesh);
  lensGeo.dispose();

  // 4 Edge Emissive Status Bars on Plate
  const barLen = L.plateW * 0.44;
  const barGeoX = makeRoundedBox(barLen, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  const barGeoZ = makeRoundedBox(0.024 * S, 0.012 * S, barLen, 0.004 * S, 1, 2.5);
  for (const [bi, sz] of [[1, 1], [2, -1]]) {
    const b = makeMesh(`pad_light_bar_z_${bi}`, barGeoX, matGlow, false);
    b.position.set(0, L.plateH * 0.5 + 0.003 * S, sz * (L.plateD * 0.42));
    plateOffset.add(b);
  }
  for (const [bi, sx] of [[3, 1], [4, -1]]) {
    const b = makeMesh(`pad_light_bar_x_${bi}`, barGeoZ, matGlow, false);
    b.position.set(sx * (L.plateW * 0.42), L.plateH * 0.5 + 0.003 * S, 0);
    plateOffset.add(b);
  }
  barGeoX.dispose();
  barGeoZ.dispose();

  // 4 Brass Corner Bolts on Plate
  const boltGeo = makeLatheProfile([
    [0, 0],
    [L.rBolt, 0],
    [L.rBolt, 0.012 * S],
    [L.rBolt * 0.72, 0.016 * S],
    [0, 0.016 * S]
  ], 6);
  const boltOffX = L.plateW * 0.40;
  const boltOffZ = L.plateD * 0.40;
  for (const [bi, bx, bz] of [[1, -boltOffX, boltOffZ], [2, boltOffX, boltOffZ], [3, -boltOffX, -boltOffZ], [4, boltOffX, -boltOffZ]]) {
    const bolt = makeMesh(`pad_plate_bolt_${bi}`, boltGeo, matBrass);
    bolt.position.set(bx, L.plateH * 0.5 - 0.003 * S, bz);
    plateOffset.add(bolt);
  }
  boltGeo.dispose();

  // Circular 512px Top Graphic Decal (Chevron Arrows + Ring + Ticks)
  const matTopDecal = makeCanvasDecal('mat_pad_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.stripeFg;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.globalAlpha = 0.65;
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    ctx2d.fillStyle = pal.stripeFg;
    for (let i = 0; i < 4; i++) {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(i * (Math.PI * 0.5));
      ctx2d.beginPath();
      ctx2d.moveTo(0, -w * 0.35);
      ctx2d.lineTo(w * 0.055, -w * 0.27);
      ctx2d.lineTo(-w * 0.055, -w * 0.27);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pressAmount > 0.4 ? 'ACTIVE' : 'STEP', cx, cy + w * 0.29, w * 0.46);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('pad_top_decal', plateMesh, matTopDecal, [L.plateW * 0.78, L.plateD * 0.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  // 3. Front Beveled Status Ramp (+Z) & Rear Service Hatch (-Z) for 4-View Polish
  const frontRampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 0.46, L.baseH * 0.68, 0.068 * S, 0.010 * S, 1, 2.6, 0.88)
  );
  const frontRamp = markNamedPart(makeMesh('pad_front_ramp', frontRampGeo, matTrim));
  frontRamp.position.set(0, L.footH + L.baseH * 0.34, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(frontRamp);
  frontRampGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_pad_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeFg;
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 28, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(w * 0.24, h * 0.14, w * 0.52, h * 0.72);
    ctx2d.strokeStyle = pal.stripeFg;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.14, w * 0.52, h * 0.72);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAD-01', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('pad_front_decal', frontRamp, matFrontDecal, [L.baseW * 0.36, L.baseH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Service Hatch & Louver Vents (-Z)
  const rearHatchGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 0.44, L.baseH * 0.64, 0.032 * S, 0.008 * S, 1, 2.8)
  );
  const rearHatch = markNamedPart(makeMesh('pad_rear_hatch', rearHatchGeo, matMetal));
  rearHatch.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const ventGeo = makeRoundedBox(L.baseW * 0.32, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (const [vi, vyOff] of [[1, -0.018], [2, 0.0], [3, 0.018]]) {
    const vent = makeMesh(`pad_rear_vent_${vi}`, ventGeo, matTrim);
    vent.position.set(0, L.footH + L.baseH * 0.48 + vyOff * S, -L.baseD * 0.5 - 0.025 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 4. Optional Structure Knob 1: Heavy Corner Armor Bumpers + LEDs
  if (L.hasCornerBumpers) {
    const bSpan = 0.20 * S;
    const bThick = 0.064 * S;
    const bumperPts = [
      [0, 0],
      [bSpan, 0],
      [bSpan, bThick],
      [bThick, bThick],
      [bThick, bSpan],
      [0, bSpan]
    ];
    const bumperGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(bumperPts, L.baseH + 0.028 * S, 0.008 * S, {
        axis: 'y',
        cornerRadius: 0.010 * S,
        bevelSegments: 1
      })
    );
    const ledGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    const capBoltGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);

    const corners = [
      { tag: 'fl', sx: 1, sz: 1, rotY: Math.PI },
      { tag: 'fr', sx: -1, sz: 1, rotY: Math.PI * 0.5 },
      { tag: 'bl', sx: 1, sz: -1, rotY: -Math.PI * 0.5 },
      { tag: 'br', sx: -1, sz: -1, rotY: 0 }
    ];
    for (const c of corners) {
      const bx = c.sx * (L.baseW * 0.5 + 0.016 * S);
      const bz = c.sz * (L.baseD * 0.5 + 0.016 * S);
      const bumper = makeMesh(`pad_bumper_${c.tag}`, bumperGeo, matMetal);
      bumper.position.set(bx, L.footH + (L.baseH + 0.028 * S) * 0.5, bz);
      bumper.rotation.y = c.rotY;
      animGroup.add(bumper);

      const led = makeMesh(`pad_corner_led_${c.tag}`, ledGeo, matGlow, false);
      led.position.set(c.sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH + 0.031 * S, c.sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(led);

      const capBolt = makeMesh(`pad_bumper_bolt_${c.tag}`, capBoltGeo, matBrass);
      capBolt.position.set(c.sx * (L.baseW * 0.5 - 0.115 * S), L.footH + L.baseH + 0.026 * S, c.sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(capBolt);
    }
    bumperGeo.dispose();
    ledGeo.dispose();
    capBoltGeo.dispose();
  }

  // 5. Optional Structure Knob 2: Asymmetric Side Junction Conduit & Relay Beacon (+X)
  if (L.hasSideConduit) {
    const jBoxW = 0.095 * S;
    const jBoxH = 0.088 * S;
    const jBoxD = 0.24 * S;
    const jBoxX = L.baseW * 0.5 + jBoxW * 0.5 - 0.012 * S;
    const jBoxY = L.footH + jBoxH * 0.5 + 0.008 * S;
    const jBoxZ = -0.06 * S;

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.012 * S, 2, 2.5));
    const jBox = markNamedPart(makeMesh('pad_conduit_box', jBoxGeo, matChassis));
    jBox.position.set(jBoxX, jBoxY, jBoxZ);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const glandGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
    ], 8);
    const gland = makeMesh('pad_conduit_gland', glandGeo, matBrass);
    gland.rotation.x = Math.PI * 0.5;
    gland.position.set(jBoxX + 0.008 * S, jBoxY - 0.008 * S, jBoxZ + jBoxD * 0.5 - 0.004 * S);
    animGroup.add(gland);
    glandGeo.dispose();

    const cablePts = [
      [jBoxX + 0.008 * S, jBoxY - 0.008 * S, jBoxZ + jBoxD * 0.5 + 0.014 * S],
      [jBoxX + 0.028 * S, jBoxY - 0.012 * S, jBoxZ + jBoxD * 0.5 + 0.095 * S],
      [jBoxX + 0.006 * S, jBoxY - 0.014 * S, jBoxZ + jBoxD * 0.5 + 0.165 * S],
      [L.baseW * 0.5 - 0.022 * S, jBoxY - 0.014 * S, jBoxZ + jBoxD * 0.5 + 0.175 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 16, 10, { capEnds: true });
    const cableMesh = markNamedPart(makeMesh('pad_conduit_cable', cableGeo, matTrim));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const mastGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.016 * S, 0.025 * S], [0.010 * S, 0.135 * S], [0, 0.135 * S]
    ], 10);
    const mast = markNamedPart(makeMesh('pad_relay_mast', mastGeo, matMetal));
    mast.position.set(jBoxX + 0.006 * S, jBoxY + jBoxH * 0.5 - 0.008 * S, jBoxZ - jBoxD * 0.28);
    animGroup.add(mast);
    mastGeo.dispose();

    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const tip = makeMesh('pad_relay_tip', tipGeo, matGlow, false);
    tip.position.set(jBoxX + 0.006 * S, jBoxY + jBoxH * 0.5 + 0.132 * S, jBoxZ - jBoxD * 0.28);
    animGroup.add(tip);
    tipGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.plateH * 0.5 + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0.022 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH, L.baseD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plateOffset, {
    name: 'col_pad_plate',
    type: 'box',
    parentNode: platePivot,
    layer: 'mechanism'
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