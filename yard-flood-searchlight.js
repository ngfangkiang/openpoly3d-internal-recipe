// Asset: yard_flood_searchlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial yard flood searchlight tower with articulated pan/tilt yoke, junction box & multi-lamp arrays
export const meta = {
  id: 'yard_flood_searchlight',
  name: 'Yard Flood Searchlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'rotatable_head', 'customizable_colorway'],
  sceneTags: ['yard', 'floodlight', 'searchlight', 'industrial', 'lighting', 'lamp', 'tower'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lamp_beam_fx: 'Front center of searchlight lens for volumetric light beam or dust cone VFX',
    power_port: 'Side conduit port on the electrical junction box for external power cables',
    top_stack: 'Flat concrete ballast plinth ledge for placing small tools, cones, or batteries'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_yellow',
      options: ['industrial_yellow', 'navy_shipyard', 'rail_yard_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 1.80,
      max: 3.60,
      step: 0.15
    },
    lampConfig: {
      type: 'select',
      group: 'structure',
      default: 'single_drum',
      options: ['single_drum', 'dual_flood', 'quad_array']
    },
    hasSafetyGuard: {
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
      label: 'Yard Searchlight Tower',
      values: { colorway: 'industrial_yellow', accentColor: '', mastHeight: 2.65, lampConfig: 'single_drum', hasSafetyGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Mast Flood',
      values: { colorway: 'rail_yard_olive', accentColor: '', mastHeight: 1.80, lampConfig: 'single_drum', hasSafetyGuard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Mast Quad Flood Bank',
      values: { colorway: 'navy_shipyard', accentColor: '', mastHeight: 3.45, lampConfig: 'quad_array', hasSafetyGuard: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Yard Searchlight',
      values: { colorway: 'navy_shipyard', accentColor: '#FFF3C4', mastHeight: 2.80, lampConfig: 'single_drum', hasSafetyGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual-Head Stadium Flood',
      values: { colorway: 'rail_yard_olive', accentColor: '#FF9E2C', mastHeight: 2.50, lampConfig: 'dual_flood', hasSafetyGuard: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'portable_work_floodlight',
    'industrial_wall_bulkhead_lamp',
    'rail_yard_signal_lamp',
    'diesel_generator_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_yellow', 'navy_shipyard', 'rail_yard_olive'], 'industrial_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.80, 3.60, 2.65);
  const lampConfig = pick(options.lampConfig, ['single_drum', 'dual_flood', 'quad_array'], 'single_drum');
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, lampConfig, hasSafetyGuard, nightMode, scale: scaleVal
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
    industrial_yellow: { body: '#DF9F28', dark: '#3A414A', concrete: '#7D8590', chrome: '#BCC8D4', brass: '#D4A24C', beam: '#FFF4D2' },
    navy_shipyard:     { body: '#3B5675', dark: '#2F3640', concrete: '#727A85', chrome: '#C4D0DC', brass: '#D9A84E', beam: '#E4F7FF' },
    rail_yard_olive:   { body: '#5A6E4E', dark: '#383E3B', concrete: '#828680', chrome: '#B4BFC8', brass: '#C99642', beam: '#FFDD99' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
  const beamHex = resolveHex(accentColor, pal.beam);

  const S = scaleVal;
  const totalMastH = mastHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.44 * S;
  const rFlange = 0.22 * S;
  const flangeH = 0.065 * S;
  const rMastLower = 0.078 * S;
  const rMastUpper = 0.054 * S;
  const lowerMastTopY = plinthH + flangeH + (totalMastH - plinthH - 0.56 * S) * 0.54;
  const yokeBaseY = totalMastH - 0.38 * S;
  const yokeHalfW = (lampConfig === 'single_drum' ? 0.29 : 0.34) * S;
  const trunnionOffsetY = (lampConfig === 'quad_array' ? 0.36 : 0.28) * S;
  const rDrum = 0.23 * S;
  const drumLen = 0.40 * S;
  const boxW = 0.26 * S;
  const boxH = 0.34 * S;
  const boxD = 0.16 * S;
  const boxX = rMastLower + boxW * 0.5 + 0.045 * S;
  const boxY = plinthH + 0.68 * S;
  const boxZ = 0.0;
  const restTiltRad = 0.18;
  const coreZ = lampConfig === 'single_drum' ? 0.06 * S : 0.08 * S;
  const lensFrontZ = lampConfig === 'single_drum' ? drumLen * 0.52 : 0.14 * S;

  const L = strictLayout({
    S, totalMastH, plinthH, rPlinth, rFlange, flangeH,
    rMastLower, rMastUpper, lowerMastTopY, yokeBaseY, yokeHalfW,
    trunnionOffsetY, rDrum, drumLen, boxW, boxH, boxD, boxX, boxY, boxZ,
    restTiltRad, coreZ, lensFrontZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matConcrete = makeMat('mat_flood_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBody = makeMat('mat_flood_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDark = makeMat('mat_flood_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_flood_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_flood_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_flood_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_flood_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBeam = makeMat('mat_flood_beam', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.08,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_flood_beacon', 'emissive_core', {
    color: '#E53935', roughness: 0.16, metalness: 0.10,
    emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.45
  });

  const matHazardDecal = makeCanvasDecal('mat_flood_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(10, 10, w - 20, 42);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -40; sx < w + 40; sx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 10);
      ctx2d.lineTo(sx + 14, 10);
      ctx2d.lineTo(sx - 4, 52);
      ctx2d.lineTo(sx - 18, 52);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('480V FLOOD', w * 0.5, 96, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 138, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(36, 174, w - 72, 16);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('YARD TOWER 04', w * 0.5, 218, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_flood_body) matByName.mat_flood_body.color.set(p.body);
    if (matByName.mat_flood_dark) matByName.mat_flood_dark.color.set(p.dark);
    if (matByName.mat_flood_concrete) matByName.mat_flood_concrete.color.set(p.concrete);
    if (matByName.mat_flood_chrome) matByName.mat_flood_chrome.color.set(p.chrome);
    if (matByName.mat_flood_brass) matByName.mat_flood_brass.color.set(p.brass);
    if (matByName.mat_flood_beam) {
      matByName.mat_flood_beam.color.set(bHex);
      setDayEmissive(matByName.mat_flood_beam, bHex, 0.24);
      setNightEmissive(matByName.mat_flood_beam, bHex, 1.85);
    }
    if (matByName.mat_flood_beacon) {
      setDayEmissive(matByName.mat_flood_beacon, '#FF3B30', 0.20);
      setNightEmissive(matByName.mat_flood_beacon, '#FF3B30', 1.45);
    }
  });

  // 1. Concrete Ballast Plinth & Stabilizer Outriggers
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('flood_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.20 * S, 0.014 * S, 2, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.028 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rPlinth * 0.94);
    const fz = Math.sin(ang) * (L.rPlinth * 0.94);
    const foot = makeMesh(`flood_outrigger_${i + 1}`, footGeo, matDark);
    foot.position.set(fx, 0.034 * S, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const anchorBolt = makeMesh(`flood_anchor_bolt_${i + 1}`, boltGeo, matChrome);
    anchorBolt.position.set(Math.cos(ang) * (L.rPlinth * 1.02), 0.072 * S, Math.sin(ang) * (L.rPlinth * 1.02));
    animGroup.add(anchorBolt);

    makeStrutBetween(
      `flood_base_gusset_${i + 1}`,
      [Math.cos(ang) * (L.rFlange * 0.85), L.plinthH + 0.02 * S, Math.sin(ang) * (L.rFlange * 0.85)],
      [Math.cos(ang) * (L.rMastLower * 0.92), L.plinthH + L.flangeH + 0.24 * S, Math.sin(ang) * (L.rMastLower * 0.92)],
      [0.022 * S, 0.018 * S],
      matBody,
      { embed: 0.018 * S, parent: animGroup }
    );
  }
  footGeo.dispose();

  // 2. Stepped Steel Base Flange & Telescoping Mast Column
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.58],
    [L.rFlange * 0.82, L.flangeH],
    [L.rMastLower * 1.38, L.flangeH],
    [L.rMastLower * 1.25, L.flangeH + 0.05 * S],
    [0, L.flangeH + 0.05 * S]
  ], 18));
  const flangeMesh = markNamedPart(makeMesh('flood_base_flange', flangeGeo, matDark));
  flangeMesh.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fBolt = makeMesh(`flood_flange_bolt_${i + 1}`, boltGeo, matBrass);
    fBolt.position.set(Math.cos(a) * L.rFlange * 0.74, L.plinthH + L.flangeH * 0.56, Math.sin(a) * L.rFlange * 0.74);
    animGroup.add(fBolt);
  }
  boltGeo.dispose();

  const lowerMastH = L.lowerMastTopY - (L.plinthH + L.flangeH * 0.5);
  const lowerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastLower * 1.06, 0],
    [L.rMastLower, lowerMastH * 0.12],
    [L.rMastLower * 0.96, lowerMastH],
    [0, lowerMastH]
  ], 16);
  const lowerMast = markNamedPart(makeMesh('flood_mast_lower', lowerMastGeo, matBody));
  lowerMast.position.set(0, L.plinthH + L.flangeH * 0.5, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMastLower * 1.26, 0],
    [L.rMastLower * 1.32, 0.03 * S],
    [L.rMastLower * 1.32, 0.11 * S],
    [L.rMastUpper * 1.35, 0.15 * S],
    [0, 0.15 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('flood_mast_collar', collarGeo, matDark));
  collarMesh.position.set(0, L.lowerMastTopY - 0.03 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, smoothVal));
  const clampHandle = makeMesh('flood_collar_clamp_lever', clampHandleGeo, matBrass);
  clampHandle.position.set(-L.rMastLower * 1.55, L.lowerMastTopY + 0.04 * S, 0.02 * S);
  clampHandle.rotation.z = 0.22;
  animGroup.add(clampHandle);
  clampHandleGeo.dispose();

  const upperMastH = (L.yokeBaseY + 0.02 * S) - (L.lowerMastTopY + 0.06 * S);
  const upperMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastUpper, 0],
    [L.rMastUpper * 0.94, upperMastH],
    [0, upperMastH]
  ], 16);
  const upperMast = markNamedPart(makeMesh('flood_mast_upper', upperMastGeo, matChrome));
  upperMast.position.set(0, L.lowerMastTopY + 0.06 * S, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  if (hasSafetyGuard) {
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, smoothVal));
    const rungCount = 3;
    for (let i = 0; i < rungCount; i++) {
      const ry = L.plinthH + 0.36 * S + i * 0.34 * S;
      if (ry < L.lowerMastTopY - 0.08 * S) {
        const rung = makeMesh(`flood_mast_rung_${i + 1}`, rungGeo, matDark);
        rung.position.set(-L.rMastLower - 0.055 * S, ry, 0);
        animGroup.add(rung);
      }
    }
    rungGeo.dispose();
  }

  // 3. Asymmetric Side Electrical Junction Box, Decal, Breaker & Power Conduit
  const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.016 * S, 2, smoothVal));
  const boxMesh = markNamedPart(makeMesh('flood_junction_box', boxGeo, matDark));
  boxMesh.position.set(L.boxX, L.boxY, L.boxZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const boxDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.86, L.boxH * 0.86, 0.018 * S, 0.006 * S, 1, smoothVal));
  const boxDoor = makeMesh('flood_junction_door', boxDoorGeo, matBody);
  boxDoor.position.set(L.boxX, L.boxY, L.boxZ + L.boxD * 0.5 + 0.006 * S);
  animGroup.add(boxDoor);
  boxDoorGeo.dispose();

  mountSurfaceDecal('flood_hazard_decal', boxDoor, matHazardDecal, [L.boxW * 0.72, L.boxH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pilotLed = makeMesh('flood_box_status_led', new THREE.SphereGeometry(0.016 * S, 10, 8), matBeacon, false);
  pilotLed.position.set(L.boxX + L.boxW * 0.26, L.boxY - L.boxH * 0.32, L.boxZ + L.boxD * 0.5 + 0.018 * S);
  animGroup.add(pilotLed);

  const breakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.064 * S, 0.044 * S, 0.006 * S, 1, smoothVal));
  const breakerLever = makeMesh('flood_breaker_lever', breakerGeo, matBrass);
  breakerLever.position.set(L.boxX + L.boxW * 0.5 + 0.012 * S, L.boxY + 0.04 * S, L.boxZ + 0.02 * S);
  breakerLever.rotation.x = -0.35;
  animGroup.add(breakerLever);
  breakerGeo.dispose();

  for (const dy of [-L.boxH * 0.32, L.boxH * 0.32]) {
    makeStrutBetween(
      `flood_box_bracket_${dy > 0 ? 'top' : 'bot'}`,
      [0, L.boxY + dy, 0],
      [L.boxX - L.boxW * 0.42, L.boxY + dy, L.boxZ],
      0.018 * S,
      matDark,
      { embed: 0.016 * S, parent: animGroup }
    );
  }

  const cablePts = [
    [L.boxX, L.boxY + L.boxH * 0.46, L.boxZ - 0.02 * S],
    [L.boxX * 0.85, L.boxY + L.boxH * 0.68, -0.05 * S],
    [L.rMastLower + 0.03 * S, L.lowerMastTopY + 0.04 * S, -0.06 * S],
    [L.rMastUpper + 0.035 * S, (L.lowerMastTopY + L.yokeBaseY) * 0.52, -0.045 * S],
    [L.rMastUpper + 0.015 * S, L.yokeBaseY - 0.02 * S, -0.02 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 24, 8);
  const cableMesh = markNamedPart(makeMesh('flood_power_conduit', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 4. Rotary Slew-Ring & Panning U-Yoke (turret_yaw_pivot)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.03 * S],
    [L.rMastUpper * 1.65, -0.03 * S],
    [L.rMastUpper * 1.78, 0.01 * S],
    [L.rMastUpper * 1.78, 0.065 * S],
    [L.rMastUpper * 1.48, 0.09 * S],
    [0, 0.09 * S]
  ], 18));
  const slewMesh = markNamedPart(makeMesh('flood_slew_ring', slewGeo, matDark));
  turretYawPivot.add(slewMesh);
  slewGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.06 * S, 0.056 * S, 0.11 * S, 0.012 * S, 2, smoothVal));
  const yokeBar = markNamedPart(makeMesh('flood_yoke_base', yokeBarGeo, matBody));
  yokeBar.position.set(0, 0.088 * S, 0);
  turretYawPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmH = L.trunnionOffsetY - 0.055 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, yokeArmH + 0.05 * S, 0.095 * S, 0.012 * S, 2, smoothVal));
  const trunnionCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.036 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`flood_yoke_arm_${sideTag}`, yokeArmGeo, matBody);
    arm.position.set(sx * L.yokeHalfW, 0.09 * S + yokeArmH * 0.5, 0);
    turretYawPivot.add(arm);

    const cap = makeMesh(`flood_trunnion_boss_${sideTag}`, trunnionCapGeo, matBrass);
    cap.position.set(sx * (L.yokeHalfW + 0.018 * S), L.trunnionOffsetY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    turretYawPivot.add(cap);
  }
  yokeArmGeo.dispose();
  trunnionCapGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(0.072 * S, 0.014 * S, 8, 16);
  const tiltWheel = makeMesh('flood_tilt_handwheel', wheelRimGeo, matDark);
  tiltWheel.rotation.y = Math.PI * 0.5;
  tiltWheel.position.set(-L.yokeHalfW - 0.075 * S, L.trunnionOffsetY, 0);
  turretYawPivot.add(tiltWheel);
  wheelRimGeo.dispose();

  // 5. Tilting Searchlight Head Assembly (lamp_pitch_pivot)
  const lampPitchPivot = markNamedPart(mountPivotAtLocal('lamp_pitch_pivot', turretYawPivot, [0, L.trunnionOffsetY, 0], {
    role: 'lamp_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 45] }
  }));
  const lampOffset = makeOffsetGroup(lampPitchPivot, 'lamp_pitch_offset', { rot: [L.restTiltRad, 0, 0] });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampOffset, [0, 0, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  if (lampConfig === 'single_drum') {
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.drumLen * 0.54],
      [L.rDrum * 0.54, -L.drumLen * 0.54],
      [L.rDrum * 0.76, -L.drumLen * 0.44],
      [L.rDrum * 0.94, -L.drumLen * 0.22],
      [L.rDrum, L.drumLen * 0.28],
      [L.rDrum * 1.09, L.drumLen * 0.34],
      [L.rDrum * 1.12, L.drumLen * 0.48],
      [L.rDrum * 0.96, L.drumLen * 0.48],
      [L.rDrum * 0.92, L.drumLen * 0.34],
      [0, L.drumLen * 0.22]
    ], 24));
    const drumMesh = markNamedPart(makeMesh('flood_searchlight_drum', drumGeo, matBody));
    drumMesh.rotation.x = Math.PI * 0.5;
    lampOffset.add(drumMesh);
    drumGeo.dispose();

    const bezelRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rDrum * 1.04, 0.024 * S, 10, 24));
    const bezelRing = markNamedPart(makeMesh('flood_front_bezel', bezelRingGeo, matDark));
    bezelRing.position.set(0, 0, L.drumLen * 0.44);
    lampOffset.add(bezelRing);
    bezelRingGeo.dispose();

    const reflectorGeo = makeLatheProfile([
      [0, 0],
      [L.rDrum * 0.55, 0.02 * S],
      [L.rDrum * 0.88, 0.12 * S],
      [L.rDrum * 0.91, 0.14 * S],
      [0, 0.14 * S]
    ], 22);
    const reflector = makeMesh('flood_parabolic_reflector', reflectorGeo, matChrome);
    reflector.rotation.x = Math.PI * 0.5;
    reflector.position.set(0, 0, L.drumLen * 0.22);
    lampOffset.add(reflector);
    reflectorGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.068 * S, 14, 10);
    const bulbCore = markNamedPart(makeMesh('flood_arc_bulb', bulbGeo, matBeam, false));
    bulbCore.scale.set(1.0, 1.0, 1.25);
    bulbCore.position.set(0, 0, L.drumLen * 0.30 - L.coreZ);
    corePivot.add(bulbCore);
    bulbGeo.dispose();

    const emitterDiscGeo = makeLatheProfile([
      [0, 0], [L.rDrum * 0.86, 0], [L.rDrum * 0.86, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const emitterDisc = makeMesh('flood_emitter_face', emitterDiscGeo, matBeam, false);
    emitterDisc.rotation.x = Math.PI * 0.5;
    emitterDisc.position.set(0, 0, L.drumLen * 0.36 - L.coreZ);
    corePivot.add(emitterDisc);
    emitterDiscGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0], [L.rDrum * 0.95, 0], [L.rDrum * 0.92, 0.028 * S], [L.rDrum * 0.52, 0.048 * S], [0, 0.054 * S]
    ], 22);
    const lensMesh = markNamedPart(makeMesh('flood_fresnel_lens', lensGeo, matGlass, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, 0, L.drumLen * 0.42);
    lampOffset.add(lensMesh);
    lensGeo.dispose();

    const visorPts = [];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.14 + (i / 10) * Math.PI * 0.72;
      visorPts.push([Math.cos(a) * L.rDrum * 1.08, Math.sin(a) * L.rDrum * 1.08, L.drumLen * 0.56]);
    }
    const visorGeo = makeTaperedTube(visorPts, 0.016 * S, 14, 8, { profile: 'strap', aspect: 4.8, normalHint: [0, 0, 1] });
    const visorMesh = markNamedPart(makeMesh('flood_glare_hood', visorGeo, matDark));
    lampOffset.add(visorMesh);
    visorGeo.dispose();

    // Rear heat-sink fins & operator aiming handles (Back-3/4 Detail)
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.16 * S, 0.005 * S, 1, smoothVal));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const fin = makeMesh(`flood_heat_fin_${i + 1}`, finGeo, matDark);
      fin.position.set(Math.cos(a) * L.rDrum * 0.74, Math.sin(a) * L.rDrum * 0.74, -L.drumLen * 0.34);
      fin.rotation.z = a - Math.PI * 0.5;
      lampOffset.add(fin);
    }
    finGeo.dispose();

    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rDrum * 0.46, 0], [L.rDrum * 0.42, 0.06 * S], [0, 0.068 * S]
    ], 14));
    const rearCap = makeMesh('flood_rear_ballast_cap', rearCapGeo, matDark);
    rearCap.rotation.x = -Math.PI * 0.5;
    rearCap.position.set(0, 0, -L.drumLen * 0.52);
    lampOffset.add(rearCap);
    rearCapGeo.dispose();

    for (const sx of [-1, 1]) {
      const handlePts = [
        [sx * 0.11 * S, 0.075 * S, -L.drumLen * 0.48],
        [sx * 0.14 * S, 0.075 * S, -L.drumLen * 0.68],
        [sx * 0.14 * S, -0.075 * S, -L.drumLen * 0.68],
        [sx * 0.11 * S, -0.075 * S, -L.drumLen * 0.48]
      ];
      const hGeo = makeTaperedTube(handlePts, 0.014 * S, 14, 8);
      const handle = makeMesh(`flood_aim_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matRubber);
      lampOffset.add(handle);
      hGeo.dispose();
    }

    // Side trunnion shafts bridging drum to yoke arms
    makeStrutBetween('flood_trunnion_shaft', [-L.yokeHalfW, 0, 0], [L.yokeHalfW, 0, 0], 0.028 * S, matChrome, { embed: 0.02 * S, parent: lampOffset });

    if (hasSafetyGuard) {
      const guardZ = L.drumLen * 0.50;
      const guardRingGeo = new THREE.TorusGeometry(L.rDrum * 0.62, 0.009 * S, 6, 16);
      const guardRing = markNamedPart(makeMesh('flood_lens_guard_ring', guardRingGeo, matChrome));
      guardRing.position.set(0, 0, guardZ);
      lampOffset.add(guardRing);
      guardRingGeo.dispose();

      for (const ang of [0, Math.PI * 0.5]) {
        const dx = Math.cos(ang) * L.rDrum * 1.02;
        const dy = Math.sin(ang) * L.rDrum * 1.02;
        makeStrutBetween(`flood_guard_bar_${ang === 0 ? 'h' : 'v'}`, [-dx, -dy, guardZ], [dx, dy, guardZ], 0.009 * S, matChrome, { embed: 0.01 * S, parent: lampOffset });
      }

      const beaconStem = makeStrutBetween('flood_beacon_stem', [0, L.rDrum * 0.94, -0.04 * S], [0, L.rDrum * 1.24, -0.04 * S], 0.014 * S, matDark, { embed: 0.016 * S, parent: lampOffset });
      const beaconDome = markNamedPart(makeMesh('flood_warning_beacon', new THREE.SphereGeometry(0.036 * S, 12, 10), matBeacon, false));
      beaconDome.position.set(0, L.rDrum * 1.28, -0.04 * S);
      lampOffset.add(beaconDome);
      void beaconStem;
    }
  } else {
    // Multi-Lamp Floodlight Bank (dual_flood or quad_array)
    const isQuad = lampConfig === 'quad_array';
    const modW = (isQuad ? 0.34 : 0.38) * S;
    const modH = (isQuad ? 0.24 : 0.28) * S;
    const modD = 0.16 * S;
    const gapX = 0.045 * S;
    const gapY = 0.045 * S;
    const barW = modW * 2 + gapX + 0.14 * S;

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.056 * S, 0.068 * S, 0.012 * S, 2, smoothVal));
    const crossBar = markNamedPart(makeMesh('flood_array_crossbar', crossBarGeo, matDark));
    lampOffset.add(crossBar);
    crossBarGeo.dispose();

    const positions = isQuad
      ? [
          [-0.5 * (modW + gapX),  0.5 * (modH + gapY)],
          [ 0.5 * (modW + gapX),  0.5 * (modH + gapY)],
          [-0.5 * (modW + gapX), -0.5 * (modH + gapY)],
          [ 0.5 * (modW + gapX), -0.5 * (modH + gapY)]
        ]
      : [
          [-0.5 * (modW + gapX), 0.02 * S],
          [ 0.5 * (modW + gapX), 0.02 * S]
        ];

    const housingGeo = makeRecessedPanel(modW, modH, modD, 0.026 * S, 0.052 * S, 0.012 * S, { upAxis: '+z' });
    const emitterGeo = makeRoundedBox(modW - 0.065 * S, modH - 0.065 * S, 0.018 * S, 0.005 * S, 1, smoothVal);
    const paneGeo = makeRoundedBox(modW - 0.052 * S, modH - 0.052 * S, 0.010 * S, 0.003 * S, 1, smoothVal);
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(modW + 0.012 * S, 0.018 * S, 0.12 * S, 0.005 * S, 1, smoothVal));
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(modW * 0.78, 0.016 * S, 0.044 * S, 0.004 * S, 1, smoothVal));

    positions.forEach(([mx, my], idx) => {
      const mIdx = idx + 1;
      const modMesh = markNamedPart(makeMesh(`flood_module_${mIdx}`, housingGeo, matBody));
      modMesh.position.set(mx, my, 0.055 * S);
      lampOffset.add(modMesh);

      const em = makeMesh(`flood_module_emitter_${mIdx}`, emitterGeo, matBeam, false);
      em.position.set(mx, my, 0.055 * S + modD * 0.5 - 0.040 * S - L.coreZ);
      corePivot.add(em);

      const pane = makeMesh(`flood_module_glass_${mIdx}`, paneGeo, matGlass, false);
      pane.position.set(mx, my, 0.055 * S + modD * 0.5 - 0.010 * S);
      lampOffset.add(pane);

      const hood = makeMesh(`flood_module_hood_${mIdx}`, hoodGeo, matDark);
      hood.position.set(mx, my + modH * 0.5 + 0.008 * S, 0.055 * S + modD * 0.5 + 0.036 * S);
      hood.rotation.x = 0.14;
      lampOffset.add(hood);

      for (const fy of [-0.045 * S, 0, 0.045 * S]) {
        const fin = makeMesh(`flood_module_${mIdx}_fin_${fy > 0 ? 't' : fy < 0 ? 'b' : 'm'}`, finGeo, matDark);
        fin.position.set(mx, my + fy, 0.055 * S - modD * 0.5 - 0.014 * S);
        lampOffset.add(fin);
      }

      if (isQuad) {
        makeStrutBetween(`flood_module_strut_${mIdx}`, [mx, 0, 0], [mx, my, 0.02 * S], 0.022 * S, matDark, { embed: 0.018 * S, parent: lampOffset });
      }

      if (hasSafetyGuard) {
        const gz = 0.055 * S + modD * 0.5 + 0.012 * S;
        makeStrutBetween(`flood_mod_guard_h_${mIdx}`, [mx - modW * 0.44, my, gz], [mx + modW * 0.44, my, gz], 0.008 * S, matChrome, { embed: 0.008 * S, parent: lampOffset });
        makeStrutBetween(`flood_mod_guard_v_${mIdx}`, [mx, my - modH * 0.42, gz], [mx, my + modH * 0.42, gz], 0.008 * S, matChrome, { embed: 0.008 * S, parent: lampOffset });
      }
    });

    housingGeo.dispose();
    emitterGeo.dispose();
    paneGeo.dispose();
    hoodGeo.dispose();
    finGeo.dispose();

    if (hasSafetyGuard) {
      const topBeaconY = isQuad ? modH + gapY * 0.5 + 0.12 * S : modH * 0.5 + 0.14 * S;
      makeStrutBetween('flood_array_beacon_stem', [0, 0, 0], [0, topBeaconY, 0], 0.016 * S, matDark, { embed: 0.016 * S, parent: lampOffset });
      const beaconDome = markNamedPart(makeMesh('flood_warning_beacon', new THREE.SphereGeometry(0.038 * S, 12, 10), matBeacon, false));
      beaconDome.position.set(0, topBeaconY + 0.034 * S, 0);
      lampOffset.add(beaconDome);
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('lamp_beam_fx', lampOffset, [0, 0, L.lensFrontZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('power_port', animGroup, [L.boxX + L.boxW * 0.5 + 0.01 * S, L.boxY - 0.06 * S, L.boxZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH, L.rPlinth * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, flangeMesh], {
    name: 'col_flood_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerMast, upperMast, boxMesh], {
    name: 'col_flood_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampOffset, {
    name: 'col_flood_head',
    type: 'box',
    parentNode: lampPitchPivot,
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