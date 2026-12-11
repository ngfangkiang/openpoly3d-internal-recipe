// Asset: brass_telescope_collapsible | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Collapsible telescoping brass spyglass with leather grip, hinged objective lens cap,
// multi-stage prismatic draw-tubes, engraved compass bezel, and optional display cradle.

export const meta = {
  id: 'brass_telescope_collapsible',
  name: 'Collapsible Brass Telescope',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'telescoping_mechanism', 'openable_lens_cap', 'customizable_colorway'],
  sceneTags: ['telescope', 'spyglass', 'brass', 'nautical', 'explorer', 'camping', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Main leather-wrapped barrel grip center for handheld equipping',
    top_stack: 'Upper barrel mount above the brass sighting compass bezel',
    interior_socket: 'Internal optical axis anchor for status VFX or inspection highlight'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_brass',
      options: ['nautical_brass', 'oxidized_copper', 'midnight_astrolabe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeStages: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Nautical Brass Spyglass',
      values: { colorway: 'nautical_brass', accentColor: '', tubeStages: 3, hasDisplayCradle: true, extendAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Collapsed Field Pocket',
      values: { colorway: 'oxidized_copper', accentColor: '', tubeStages: 2, hasDisplayCradle: false, extendAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 4-Stage Observatory',
      values: { colorway: 'nautical_brass', accentColor: '#FF9E2C', tubeStages: 4, hasDisplayCradle: true, extendAmount: 1.0, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Astrolabe Sight',
      values: { colorway: 'midnight_astrolabe', accentColor: '#00E5FF', tubeStages: 3, hasDisplayCradle: true, extendAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Patina Handheld',
      values: { colorway: 'oxidized_copper', accentColor: '#FF9E2C', tubeStages: 4, hasDisplayCradle: false, extendAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'weathered_nautical_map_tube',
    'brass_storm_lantern',
    'wooden_explorer_field_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_brass', 'oxidized_copper', 'midnight_astrolabe'], 'nautical_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeStages = clampInt(options.tubeStages, 2, 4, 3);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeStages, hasDisplayCradle, extendAmount, nightMode, scale: scaleVal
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
    nautical_brass: {
      brass: '#D4A24C',
      brassDark: '#9A7032',
      leather: '#5E3820',
      wood: '#6E4325',
      velvet: '#243B5E',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    oxidized_copper: {
      brass: '#C87A4B',
      brassDark: '#4E7E73',
      leather: '#4A2E1E',
      wood: '#7D5B3B',
      velvet: '#6E2832',
      glass: '#7CE0D3',
      glow: '#3FB950'
    },
    midnight_astrolabe: {
      brass: '#DFC178',
      brassDark: '#3A414A',
      leather: '#2C3038',
      wood: '#353238',
      velvet: '#2B2E5C',
      glass: '#7FB8FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drawCount = tubeStages - 1;
  const rMainOuter = 0.068 * S;
  const rLeatherOuter = 0.073 * S;
  const rObjOuter = 0.084 * S;
  const mainLen = 0.34 * S;
  const zMainRear = -0.16 * S;
  const zMainFront = zMainRear + mainLen;
  const hoodLen = 0.085 * S;
  const zObjFront = zMainFront + hoodLen;
  const drawLen = 0.19 * S;
  const drawStroke = 0.135 * S;
  const drawRadiusStep = 0.0105 * S;
  const plinthH = 0.036 * S;
  const plinthW = 0.22 * S;
  const plinthD = 0.34 * S;
  const footH = 0.018 * S;
  const axisY = hasDisplayCradle ? 0.225 * S : (rObjOuter + 0.022 * S);
  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(14, 8);
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, drawCount, rMainOuter, rLeatherOuter, rObjOuter,
    mainLen, zMainRear, zMainFront, hoodLen, zObjFront,
    drawLen, drawStroke, drawRadiusStep,
    plinthH, plinthW, plinthD, footH, axisY,
    segLathe, segSmall, smoothness
  });

  const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_scope_brass_dark', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matLeather = makeMat('mat_scope_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_scope_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matVelvet = makeMat('mat_scope_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matOpticalDark = makeMat('mat_scope_optical_dark', 'secondary_trim', {
    color: '#1A2028', roughness: 0.82, metalness: 0.06
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_scope_sight_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matReticleDecal = makeCanvasDecal('mat_scope_reticle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#121822';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.85, cy);
    ctx2d.lineTo(cx + rad * 0.85, cy);
    ctx2d.moveTo(cx, cy - rad * 0.85);
    ctx2d.lineTo(cx, cy + rad * 0.85);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matCompassDecal = makeCanvasDecal('mat_scope_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#262018',
      primaryColor: '#E5BE67',
      accentColor: '#FFF2C6',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

  const matCapEmblemDecal = makeCanvasDecal('mat_scope_cap_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#3B2B16',
      primaryColor: '#E4B858',
      accentColor: '#FFF4D2',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.42 });

  const matPlaqueDecal = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F6DC92';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXPLORER OPTICS', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.44 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
    if (matByName.mat_scope_brass_dark) matByName.mat_scope_brass_dark.color.set(p.brassDark);
    if (matByName.mat_scope_leather) matByName.mat_scope_leather.color.set(p.leather);
    if (matByName.mat_scope_wood) matByName.mat_scope_wood.color.set(p.wood);
    if (matByName.mat_scope_velvet) matByName.mat_scope_velvet.color.set(p.velvet);
    if (matByName.mat_scope_glass) matByName.mat_scope_glass.color.set(p.glass);
    if (matByName.mat_scope_sight_glow) {
      matByName.mat_scope_sight_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_sight_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_scope_sight_glow, gHex, 1.45);
    }
    if (matByName.mat_scope_reticle_decal) {
      setDayEmissive(matByName.mat_scope_reticle_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_scope_reticle_decal, gHex, 0.95);
    }
  });

  // ---- 1. Primary Main Barrel & Flared Objective Bell (Stage 0) ----
  const mainBarrelGeo = makeLatheProfile([
    [0, L.zMainRear],
    [L.rMainOuter * 0.94, L.zMainRear],
    [L.rMainOuter, L.zMainRear + 0.012 * S],
    [L.rMainOuter, L.zMainFront - 0.025 * S],
    [L.rObjOuter * 0.96, L.zMainFront + 0.012 * S],
    [L.rObjOuter, L.zMainFront + 0.028 * S],
    [L.rObjOuter, L.zObjFront - 0.014 * S],
    [L.rObjOuter * 1.045, L.zObjFront - 0.008 * S],
    [L.rObjOuter * 1.045, L.zObjFront],
    [L.rObjOuter * 0.86, L.zObjFront],
    [L.rObjOuter * 0.84, L.zObjFront - 0.036 * S],
    [0, L.zObjFront - 0.036 * S]
  ], L.segLathe);
  const mainBarrel = markNamedPart(makeMesh('telescope_main_barrel', mainBarrelGeo, matBrass));
  mainBarrel.rotation.x = Math.PI * 0.5;
  mainBarrel.position.set(0, L.axisY, 0);
  animGroup.add(mainBarrel);
  mainBarrelGeo.dispose();

  const leatherStartZ = L.zMainRear + 0.042 * S;
  const leatherEndZ = L.zMainFront - 0.036 * S;
  const leatherGeo = makeLatheProfile([
    [0, leatherStartZ],
    [L.rMainOuter * 0.98, leatherStartZ],
    [L.rLeatherOuter, leatherStartZ + 0.010 * S],
    [L.rLeatherOuter, leatherEndZ - 0.010 * S],
    [L.rMainOuter * 0.98, leatherEndZ],
    [0, leatherEndZ]
  ], L.segLathe);
  const leatherSleeve = markNamedPart(makeMesh('telescope_leather_grip', leatherGeo, matLeather));
  leatherSleeve.rotation.x = Math.PI * 0.5;
  leatherSleeve.position.set(0, L.axisY, 0);
  animGroup.add(leatherSleeve);
  leatherGeo.dispose();

  const seamGeo = makeTaperedTube([
    [0, L.axisY - L.rLeatherOuter + 0.002 * S, leatherStartZ + 0.012 * S],
    [0, L.axisY - L.rLeatherOuter - 0.003 * S, (leatherStartZ + leatherEndZ) * 0.5],
    [0, L.axisY - L.rLeatherOuter + 0.002 * S, leatherEndZ - 0.012 * S]
  ], 0.0045 * S, 10, 6, { profile: 'strap', aspect: 0.7, normalHint: [0, -1, 0] });
  const leatherSeam = makeMesh('telescope_leather_seam', seamGeo, matBrassDark);
  animGroup.add(leatherSeam);
  seamGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rLeatherOuter + 0.004 * S, -0.018 * S],
    [L.rLeatherOuter + 0.009 * S, -0.010 * S],
    [L.rLeatherOuter + 0.006 * S, 0],
    [L.rLeatherOuter + 0.009 * S, 0.010 * S],
    [L.rLeatherOuter + 0.004 * S, 0.018 * S],
    [0, 0.018 * S]
  ], L.segLathe);
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [cIdx, cz] of [[1, leatherStartZ], [2, leatherEndZ]]) {
    const collar = markNamedPart(makeMesh(`telescope_collar_${cIdx}`, collarGeo, matBrassDark));
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, L.axisY, cz);
    animGroup.add(collar);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2 + Math.PI / 6;
      const riv = makeMesh(`telescope_collar_${cIdx}_rivet_${rIdx}`, rivetGeo, matBrass);
      const rRad = L.rLeatherOuter + 0.0085 * S;
      riv.position.set(Math.cos(ang) * rRad, L.axisY + Math.sin(ang) * rRad, cz);
      animGroup.add(riv);
    }
  }
  collarGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Objective Lens, Optical Baffle & Reticle Decal ----
  const baffleGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rObjOuter * 0.82, -0.006 * S],
    [L.rObjOuter * 0.82, 0.006 * S],
    [0, 0.006 * S]
  ], L.segLathe);
  const objBaffle = makeMesh('telescope_obj_baffle', baffleGeo, matOpticalDark);
  objBaffle.rotation.x = Math.PI * 0.5;
  objBaffle.position.set(0, L.axisY, L.zObjFront - 0.032 * S);
  animGroup.add(objBaffle);
  baffleGeo.dispose();

  const reticleDiameter = L.rObjOuter * 1.48;
  mountSurfaceDecal('telescope_obj_reticle', objBaffle, matReticleDecal, [reticleDiameter, reticleDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const objGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rObjOuter * 0.83, 0],
    [L.rObjOuter * 0.83, 0.008 * S],
    [L.rObjOuter * 0.56, 0.020 * S],
    [L.rObjOuter * 0.25, 0.026 * S],
    [0, 0.028 * S]
  ], L.segLathe);
  const objGlass = markNamedPart(makeMesh('telescope_obj_lens', objGlassGeo, matGlass, false));
  objGlass.rotation.x = Math.PI * 0.5;
  objGlass.position.set(0, L.axisY, L.zObjFront - 0.024 * S);
  animGroup.add(objGlass);
  objGlassGeo.dispose();

  // ---- 3. Top Sighting Vane, Compass Medallion & Asymmetric Side Lanyard Ring ----
  const compassHousingGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.030 * S, 0.008 * S],
    [0.027 * S, 0.018 * S],
    [0, 0.018 * S]
  ], L.segSmall);
  const compassHousing = markNamedPart(makeMesh('telescope_compass_bezel', compassHousingGeo, matBrass));
  compassHousing.position.set(0, L.axisY + L.rLeatherOuter - 0.006 * S, 0.02 * S);
  animGroup.add(compassHousing);
  compassHousingGeo.dispose();

  mountSurfaceDecal('telescope_compass_dial', compassHousing, matCompassDecal, [0.044 * S, 0.044 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const sightVaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, 0], [0.012 * S, 0], [0.009 * S, 0.026 * S], [0, 0.032 * S], [-0.009 * S, 0.026 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const sightVane = makeMesh('telescope_sight_vane', sightVaneGeo, matBrassDark);
  sightVane.position.set(0, L.axisY + L.rMainOuter - 0.005 * S, L.zMainFront + 0.014 * S);
  animGroup.add(sightVane);
  sightVaneGeo.dispose();

  const sightGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const sightGem = markNamedPart(makeMesh('telescope_sight_crystal', sightGemGeo, matEmissive, false));
  sightGem.position.set(0, L.axisY + L.rMainOuter + 0.021 * S, L.zMainFront + 0.014 * S);
  animGroup.add(sightGem);
  sightGemGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const lanyardLug = makeMesh('telescope_lanyard_lug', lugGeo, matBrass);
  lanyardLug.position.set(L.rLeatherOuter + 0.006 * S, L.axisY + 0.010 * S, leatherStartZ + 0.032 * S);
  animGroup.add(lanyardLug);
  lugGeo.dispose();

  const lanyardRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 16);
  const lanyardRing = markNamedPart(makeMesh('telescope_lanyard_ring', lanyardRingGeo, matBrassDark));
  lanyardRing.rotation.y = Math.PI * 0.5;
  lanyardRing.rotation.x = 0.25;
  lanyardRing.position.set(L.rLeatherOuter + 0.022 * S, L.axisY - 0.004 * S, leatherStartZ + 0.032 * S);
  animGroup.add(lanyardRing);
  lanyardRingGeo.dispose();

  // ---- 4. Hinged Objective Lens Cap (lens_cap_pivot) ----
  const lensCapPivot = markNamedPart(mountPivotAtLocal(
    'lens_cap_pivot',
    animGroup,
    [0, L.axisY + L.rObjOuter * 1.03, L.zObjFront],
    {
      role: 'lens_cap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-120, 0] },
      defaultOpenRatio: extendAmount
    }
  ));
  const capOpenRad = extendAmount * 1.82;
  const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_open_offset', { rot: [-capOpenRad, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 10);
  const hingeKnuckle = makeMesh('telescope_cap_hinge_knuckle', hingeKnuckleGeo, matBrassDark);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, 0, -0.003 * S);
  lensCapOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const rCap = L.rObjOuter * 1.05;
  const capGeo = makeLatheProfile([
    [0, 0],
    [rCap * 0.94, 0],
    [rCap, 0.006 * S],
    [rCap, 0.018 * S],
    [rCap * 0.88, 0.026 * S],
    [rCap * 0.65, 0.029 * S],
    [0, 0.029 * S]
  ], L.segLathe);
  const capMesh = markNamedPart(makeMesh('telescope_lens_cap', capGeo, matBrass));
  capMesh.rotation.x = Math.PI * 0.5;
  capMesh.position.set(0, -L.rObjOuter * 1.03, 0.002 * S);
  lensCapOffset.add(capMesh);
  capGeo.dispose();

  const capTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const capTab = makeMesh('telescope_cap_pull_tab', capTabGeo, matBrassDark);
  capTab.position.set(0, -L.rObjOuter * 2.08, 0.014 * S);
  lensCapOffset.add(capTab);
  capTabGeo.dispose();

  const emblemDiameter = rCap * 1.12;
  mountSurfaceDecal('telescope_cap_emblem_decal', capMesh, matCapEmblemDecal, [emblemDiameter, emblemDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lensCapOffset
  });

  // ---- 5. Telescoping Draw-Tubes (Nested prismatic_slide joints) ----
  let parentStageHost = animGroup;
  let parentRearZ = L.zMainRear;
  let currentR = L.rMainOuter - L.drawRadiusStep;
  const drawTubeMeshes = [];

  for (let i = 1; i <= L.drawCount; i++) {
    const rTube = currentR;
    const rRing = rTube + 0.0055 * S;
    const isFirst = i === 1;
    const pivotLocalPos = isFirst ? [0, L.axisY, parentRearZ] : [0, 0, parentRearZ];
    const stagePivot = markNamedPart(mountPivotAtLocal(
      `drawer_stage_${i}_pivot`,
      parentStageHost,
      pivotLocalPos,
      {
        role: 'telescope_draw_tube',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] },
        defaultOpenRatio: extendAmount
      }
    ));
    const stageOffset = makeOffsetGroup(stagePivot, `drawer_stage_${i}_offset`, {
      rot: [0, 0, 0],
      pos: [0, 0, -extendAmount * L.drawStroke]
    });

    const tubeStartZ = -0.022 * S;
    const tubeEndZ = L.drawLen;
    const tubeGeo = makeLatheProfile([
      [0, tubeStartZ],
      [rTube * 0.94, tubeStartZ],
      [rTube, tubeStartZ + 0.006 * S],
      [rTube, tubeEndZ - 0.006 * S],
      [rTube * 0.94, tubeEndZ],
      [0, tubeEndZ]
    ], L.segLathe);
    const tubeMesh = markNamedPart(makeMesh(`telescope_draw_tube_${i}`, tubeGeo, matBrass));
    tubeMesh.rotation.x = Math.PI * 0.5;
    stageOffset.add(tubeMesh);
    drawTubeMeshes.push(tubeMesh);
    tubeGeo.dispose();

    const ringGeo = makeLatheProfile([
      [0, -0.012 * S],
      [rTube + 0.002 * S, -0.012 * S],
      [rRing, -0.006 * S],
      [rRing, 0.006 * S],
      [rTube + 0.002 * S, 0.012 * S],
      [0, 0.012 * S]
    ], L.segLathe);
    const ringMesh = makeMesh(`telescope_draw_ring_${i}`, ringGeo, matBrassDark);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, 0, -0.014 * S);
    stageOffset.add(ringMesh);
    ringGeo.dispose();

    const gradBandGeo = makeLatheProfile([
      [0, -0.005 * S],
      [rTube + 0.0018 * S, -0.005 * S],
      [rTube + 0.0018 * S, 0.005 * S],
      [0, 0.005 * S]
    ], L.segLathe);
    const gradBand = makeMesh(`telescope_draw_band_${i}`, gradBandGeo, matBrassDark);
    gradBand.rotation.x = Math.PI * 0.5;
    gradBand.position.set(0, 0, 0.045 * S);
    stageOffset.add(gradBand);
    gradBandGeo.dispose();

    parentStageHost = stageOffset;
    parentRearZ = -0.022 * S;
    currentR -= L.drawRadiusStep;
  }

  // ---- 6. Eyepiece Assembly on Innermost Draw-Tube ----
  const rEyeBase = currentR + L.drawRadiusStep * 0.85;
  const rEyeFlange = rEyeBase + 0.012 * S;
  const eyeCupGeo = makeLatheProfile([
    [0, -0.036 * S],
    [rEyeFlange * 0.72, -0.036 * S],
    [rEyeFlange, -0.028 * S],
    [rEyeFlange, -0.018 * S],
    [rEyeBase * 0.96, -0.008 * S],
    [rEyeBase * 0.96, 0.010 * S],
    [0, 0.010 * S]
  ], L.segLathe);
  const eyeCup = markNamedPart(makeMesh('telescope_eyepiece_cup', eyeCupGeo, matBrass));
  eyeCup.rotation.x = Math.PI * 0.5;
  eyeCup.position.set(0, 0, parentRearZ);
  parentStageHost.add(eyeCup);
  eyeCupGeo.dispose();

  const eyeBaffleGeo = makeLatheProfile([
    [0, -0.004 * S],
    [rEyeFlange * 0.62, -0.004 * S],
    [rEyeFlange * 0.62, 0.004 * S],
    [0, 0.004 * S]
  ], L.segSmall);
  const eyeBaffle = makeMesh('telescope_eyepiece_baffle', eyeBaffleGeo, matOpticalDark);
  eyeBaffle.rotation.x = Math.PI * 0.5;
  eyeBaffle.position.set(0, 0, parentRearZ - 0.034 * S);
  parentStageHost.add(eyeBaffle);
  eyeBaffleGeo.dispose();

  const eyeGlassGeo = makeLatheProfile([
    [0, 0],
    [rEyeFlange * 0.60, 0],
    [rEyeFlange * 0.60, 0.004 * S],
    [rEyeFlange * 0.30, 0.009 * S],
    [0, 0.011 * S]
  ], L.segSmall);
  const eyeGlass = makeMesh('telescope_eyepiece_lens', eyeGlassGeo, matGlass, false);
  eyeGlass.rotation.x = -Math.PI * 0.5;
  eyeGlass.position.set(0, 0, parentRearZ - 0.035 * S);
  parentStageHost.add(eyeGlass);
  eyeGlassGeo.dispose();

  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const eyeShutter = makeMesh('telescope_eyepiece_shutter', shutterGeo, matBrassDark);
  eyeShutter.position.set(rEyeFlange * 0.78, 0.008 * S, parentRearZ - 0.036 * S);
  parentStageHost.add(eyeShutter);
  shutterGeo.dispose();

  // ---- 7. Display Cradle OR Compact Field Rest Feet ----
  if (hasDisplayCradle) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plinthW, L.plinthH, L.plinthD, 0.010 * S,
      { segments: 2, smoothness: L.smoothness, taper: 0.92 }
    ));
    const plinth = markNamedPart(makeMesh('telescope_cradle_plinth', plinthGeo, matWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const cFootGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.022 * S, L.footH * 0.45],
      [0.018 * S, L.footH + 0.006 * S],
      [0, L.footH + 0.006 * S]
    ], L.segSmall);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cf = makeMesh(`telescope_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cFootGeo, matBrass);
        cf.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.38));
        animGroup.add(cf);
      }
    }
    cFootGeo.dispose();

    const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6));
    const plaqueBase = makeMesh('telescope_plinth_plaque', plaqueBaseGeo, matBrass);
    plaqueBase.position.set(0, L.footH + L.plinthH * 0.48, L.plinthD * 0.5 + 0.002 * S);
    animGroup.add(plaqueBase);
    plaqueBaseGeo.dispose();

    mountSurfaceDecal('telescope_plaque_text', plaqueBase, matPlaqueDecal, [0.104 * S, 0.020 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const cradleBaseY = L.footH + L.plinthH - 0.006 * S;
    const saddleBotY = L.axisY - L.rLeatherOuter;
    const stanH = saddleBotY - cradleBaseY + 0.028 * S;
    const stanPts = [
      [-0.064 * S, 0],
      [0.064 * S, 0],
      [0.056 * S, stanH * 0.55],
      [0.072 * S, stanH],
      [0.050 * S, stanH],
      [0.036 * S, stanH - 0.026 * S],
      [0, stanH - 0.034 * S],
      [-0.036 * S, stanH - 0.026 * S],
      [-0.050 * S, stanH],
      [-0.072 * S, stanH],
      [-0.056 * S, stanH * 0.55]
    ];
    const stanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanPts, 0.028 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const padGeo = makeTaperedTube([
      [-0.056 * S, saddleBotY + 0.022 * S, 0],
      [-0.032 * S, saddleBotY + 0.003 * S, 0],
      [0, saddleBotY - 0.002 * S, 0],
      [0.032 * S, saddleBotY + 0.003 * S, 0],
      [0.056 * S, saddleBotY + 0.022 * S, 0]
    ], 0.009 * S, 12, 8, { profile: 'strap', aspect: 0.75, normalHint: [0, 1, 0] });

    const zStanRear = leatherStartZ + 0.045 * S;
    const zStanFront = leatherEndZ - 0.045 * S;
    for (const [sIdx, sz] of [[1, zStanRear], [2, zStanFront]]) {
      const stan = markNamedPart(makeMesh(`telescope_cradle_stanchion_${sIdx}`, stanGeo, matWood));
      stan.position.set(0, cradleBaseY, sz);
      animGroup.add(stan);

      const pad = makeMesh(`telescope_cradle_pad_${sIdx}`, padGeo, matVelvet);
      pad.position.set(0, 0, sz);
      animGroup.add(pad);
    }
    stanGeo.dispose();
    padGeo.dispose();

    makeStrutBetween(
      'telescope_cradle_tie_rod',
      [0, cradleBaseY + stanH * 0.36, zStanRear],
      [0, cradleBaseY + stanH * 0.36, zStanFront],
      0.0095 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  } else {
    const restH = L.axisY - L.rLeatherOuter + 0.018 * S;
    const restPts = [
      [-0.056 * S, 0],
      [0.056 * S, 0],
      [0.048 * S, restH],
      [0.026 * S, restH - 0.012 * S],
      [0, restH - 0.016 * S],
      [-0.026 * S, restH - 0.012 * S],
      [-0.048 * S, restH]
    ];
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(restPts, 0.024 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    for (const [fIdx, fz] of [[1, leatherStartZ], [2, leatherEndZ]]) {
      const restFoot = markNamedPart(makeMesh(`telescope_field_rest_${fIdx}`, restGeo, matBrassDark));
      restFoot.position.set(0, 0, fz);
      animGroup.add(restFoot);
    }
    restGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('grip', animGroup, [0, L.axisY, (leatherStartZ + leatherEndZ) * 0.5], [0, 0, 0], {
    provides: 'tool',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.axisY + L.rLeatherOuter + 0.016 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.axisY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([mainBarrel, leatherSleeve], {
    name: 'col_telescope_main_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (drawTubeMeshes.length > 0) {
    addAutoCollider(drawTubeMeshes, {
      name: 'col_telescope_drawtubes',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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