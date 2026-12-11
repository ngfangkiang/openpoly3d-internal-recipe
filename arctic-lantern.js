// Asset: arctic_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Arctic Expedition Storm Lantern with Hinged Hood, Bail Handle & Glowing Ice-Amber Core
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arctic_lantern',
  name: 'Arctic Expedition Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_container', 'customizable_colorway'],
  sceneTags: ['arctic', 'lantern', 'lamp', 'winter', 'expedition', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass lantern chamber for flame VFX, arcane cores, or glowing pickups',
    top_stack: 'Top crown of the hinged lantern hood for hanging hooks or small frost accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frost_brass',
      options: ['frost_brass', 'glacier_iron', 'polar_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'full_cage',
      options: ['full_cage', 'open_frame', 'frost_shield']
    },
    hasFrostAndIcicles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Frost Brass Expedition',
      values: {
        colorway: 'frost_brass',
        accentColor: '',
        lanternHeight: 0.78,
        cageStyle: 'full_cage',
        hasFrostAndIcicles: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Glacier Lamp',
      values: {
        colorway: 'glacier_iron',
        accentColor: '',
        lanternHeight: 0.58,
        cageStyle: 'open_frame',
        hasFrostAndIcicles: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Polar Beacon',
      values: {
        colorway: 'polar_crimson',
        accentColor: '',
        lanternHeight: 1.05,
        cageStyle: 'full_cage',
        hasFrostAndIcicles: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Aurora Night Beacon',
      values: {
        colorway: 'glacier_iron',
        accentColor: '#00E5FF',
        lanternHeight: 0.84,
        cageStyle: 'frost_shield',
        hasFrostAndIcicles: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open Crimson Storm Lamp',
      values: {
        colorway: 'polar_crimson',
        accentColor: '#FF9E2C',
        lanternHeight: 0.92,
        cageStyle: 'open_frame',
        hasFrostAndIcicles: true,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arctic_ice_brazier',
    'expedition_camp_stove',
    'frost_wall_sconce',
    'polar_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, makeCurvedPatch, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frost_brass', 'glacier_iron', 'polar_crimson'], 'frost_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.58, 1.05, 0.78);
  const cageStyle = pick(options.cageStyle, ['full_cage', 'open_frame', 'frost_shield'], 'full_cage');
  const hasFrostAndIcicles = options.hasFrostAndIcicles !== undefined ? Boolean(options.hasFrostAndIcicles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, cageStyle, hasFrostAndIcicles, openAmount, nightMode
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
    frost_brass:   { body: '#2E4057', trim: '#D4A24C', iron: '#3A414A', leather: '#6B4226', glass: '#A8DFF5', core: '#FF9E2C', snow: '#EEF5FB' },
    glacier_iron:  { body: '#58738E', trim: '#B8C4D0', iron: '#303843', leather: '#4B3A32', glass: '#8FD3F4', core: '#00E5FF', snow: '#EEF5FB' },
    polar_crimson: { body: '#B83B48', trim: '#D8A94E', iron: '#3A414A', leather: '#5A3620', glass: '#B8E4F7', core: '#FFAA33', snow: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.frost_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = lanternHeight / 0.78;
  const footH = 0.032 * S;
  const tankH = 0.148 * S;
  const deckY = footH + tankH;
  const chamberH = lanternHeight * 0.43;
  const collarY = deckY + chamberH;
  const hoodH = 0.168 * S;
  const rBase = 0.195 * S;
  const rTank = 0.168 * S;
  const rGlass = 0.128 * S;
  const rCage = 0.156 * S;
  const rHood = 0.192 * S;
  const rCore = 0.050 * S;
  const lidHingeY = collarY;
  const lidHingeZ = -rCage;
  const L = strictLayout({
    S, lanternHeight, footH, tankH, deckY, chamberH, collarY, hoodH,
    rBase, rTank, rGlass, rCage, rHood, rCore, lidHingeY, lidHingeZ,
    cageStyle, hasFrostAndIcicles
  });

  const matBody = makeMat('mat_lantern_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matSnow = makeMat('mat_lantern_snow', 'stone_mineral', {
    color: pal.snow, roughness: 0.88, metalness: 0.0, aoMode: 'cool'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.14, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 2
  });
  const matIce = makeMat('mat_lantern_ice', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.12, metalness: 0.18,
    transparent: true, opacity: 0.78, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 2
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matCoreHalo = makeMat('mat_lantern_halo', 'emissive_core', {
    color: coreHex, roughness: 0.18, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.34 : 0.18, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 1,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_lantern_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#182430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.85, cy + Math.sin(a) * rad * 0.85);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-28C', cx, cy + rad * 0.36, rad * 1.1);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.46, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
    dayEmissive: '#385C78', dayEmissiveIntensity: 0.12,
    nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.65
  });

  const matRearPlateDecal = makeCanvasDecal('mat_lantern_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCTIC-07', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frost_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lantern_body) matByName.mat_lantern_body.color.set(p.body);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_core, cHex, 0.35);
      setNightEmissive(matByName.mat_lantern_core, cHex, 1.65);
    }
    if (matByName.mat_lantern_halo) {
      matByName.mat_lantern_halo.color.set(cHex);
      matByName.mat_lantern_halo.opacity = applied.nightMode ? 0.34 : 0.18;
      setDayEmissive(matByName.mat_lantern_halo, cHex, 0.22);
      setNightEmissive(matByName.mat_lantern_halo, cHex, 1.15);
    }
    if (matByName.mat_lantern_dial_decal) {
      setDayEmissive(matByName.mat_lantern_dial_decal, '#385C78', 0.12);
      setNightEmissive(matByName.mat_lantern_dial_decal, '#8FD3F4', 0.65);
    }
  });

  // ---- 1. Base Feet & Sculpted Fuel Reservoir ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.012 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(a) * L.rBase * 0.74, L.footH * 0.5, Math.sin(a) * L.rBase * 0.74);
    foot.rotation.y = -a;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.022 * S],
    [L.rBase * 0.96, 0.044 * S],
    [L.rTank, 0.062 * S],
    [L.rTank * 1.03, L.tankH * 0.66],
    [L.rTank * 0.92, L.tankH * 0.88],
    [L.rCage * 1.04, L.tankH],
    [0, L.tankH]
  ], 20, null, 38);
  const tankMesh = markNamedPart(makeMesh('lantern_fuel_tank', tankGeo, matBody));
  tankMesh.position.set(0, L.footH - 0.005 * S, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCage * 0.88, 0],
    [L.rCage * 1.09, 0],
    [L.rCage * 1.11, 0.014 * S],
    [L.rCage * 1.04, 0.028 * S],
    [L.rCage * 0.88, 0.028 * S],
    [L.rCage * 0.88, 0]
  ], 20, null, 35));
  const lowerRim = markNamedPart(makeMesh('lantern_lower_rim', rimGeo, matTrim));
  lowerRim.position.set(0, L.deckY - 0.012 * S, 0);
  animGroup.add(lowerRim);
  rimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`lantern_base_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.cos(a) * (L.rTank * 1.02), L.footH + L.tankH * 0.56, Math.sin(a) * (L.rTank * 1.02));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // ---- 2. Front Thermometer Dial, Asymmetric Fuel Cap, Wick Knob & Rear Spec Plate ----
  const dialHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.050 * S, 0.012 * S],
    [0.044 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 18, null, 36));
  const dialHousing = markNamedPart(makeMesh('lantern_front_dial_bezel', dialHousingGeo, matTrim));
  dialHousing.rotation.x = Math.PI * 0.5;
  dialHousing.position.set(0, L.footH + L.tankH * 0.54, L.rTank * 0.94);
  animGroup.add(dialHousing);
  dialHousingGeo.dispose();

  mountSurfaceDecal('lantern_front_dial', dialHousing, matDialDecal, [0.078 * S, 0.078 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const fillerNeckGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 14, null, 36);
  const fillerNeck = markNamedPart(makeMesh('lantern_fuel_neck', fillerNeckGeo, matIron));
  fillerNeck.position.set(-L.rTank * 0.86, L.footH + L.tankH * 0.72, 0.045 * S);
  fillerNeck.rotation.z = 0.58;
  animGroup.add(fillerNeck);
  fillerNeckGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.032 * S, 0.025 * S, 0.45),
    0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const fuelCap = markNamedPart(makeMesh('lantern_fuel_cap', capGeo, matTrim));
  fuelCap.position.set(-L.rTank * 0.98, L.footH + L.tankH * 0.90, 0.045 * S);
  fuelCap.rotation.z = 0.58;
  animGroup.add(fuelCap);
  capGeo.dispose();

  const wickStemGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.048 * S],
    [0.024 * S, 0.052 * S],
    [0.024 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14, null, 35);
  const wickKnob = markNamedPart(makeMesh('lantern_wick_knob', wickStemGeo, matTrim));
  wickKnob.rotation.z = -Math.PI * 0.5;
  wickKnob.position.set(L.rTank * 0.84, L.footH + L.tankH * 0.56, 0.02 * S);
  animGroup.add(wickKnob);
  wickStemGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.8));
  const rearPlate = markNamedPart(makeMesh('lantern_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.footH + L.tankH * 0.54, -L.rTank * 1.01);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('lantern_rear_serial', rearPlate, matRearPlateDecal, [0.098 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Burner Pedestal, Animated Core Pivot & Frosted Glass Globe ----
  const burnerGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.076 * S, 0.032 * S],
    [0.064 * S, 0.052 * S],
    [0.052 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 16, null, 35);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_cup', burnerGeo, matTrim));
  burnerMesh.position.set(0, L.deckY - 0.004 * S, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deckY + L.chamberH * 0.44, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  coreGeo.scale(0.80, 1.55, 0.80);
  const coreMesh = markNamedPart(makeMesh('lantern_crystal_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const haloGeo = new THREE.SphereGeometry(L.rCore * 1.38, 14, 10);
  haloGeo.scale(0.88, 1.32, 0.88);
  const haloMesh = makeMesh('lantern_core_halo', haloGeo, matCoreHalo, false);
  corePivot.add(haloMesh);
  haloGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.36, 0)));
  shardGeo.scale(0.65, 1.65, 0.65);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const shard = makeMesh(`lantern_core_shard_${i + 1}`, shardGeo, matCore, false);
    shard.position.set(Math.cos(a) * L.rCore * 0.62, -L.rCore * 0.58, Math.sin(a) * L.rCore * 0.62);
    shard.rotation.set(0.28 * Math.sin(a), a, -0.28 * Math.cos(a));
    corePivot.add(shard);
  }
  shardGeo.dispose();

  const glassGeo = makeLatheProfile([
    [L.rGlass * 0.82, 0],
    [L.rGlass * 0.96, L.chamberH * 0.16],
    [L.rGlass * 1.06, L.chamberH * 0.48],
    [L.rGlass * 0.98, L.chamberH * 0.82],
    [L.rGlass * 0.84, L.chamberH]
  ], 22, null, 55);
  const glassMesh = markNamedPart(makeMesh('lantern_frosted_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.deckY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // ---- 4. Structural Guard Cage, Upper Gallery Collar & Cage Style Variants ----
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const strutPts = [
      [cx * (L.rCage * 0.98), L.deckY - 0.012 * S, cz * (L.rCage * 0.98)],
      [cx * (L.rCage * 1.12), L.deckY + L.chamberH * 0.35, cz * (L.rCage * 1.12)],
      [cx * (L.rCage * 1.10), L.deckY + L.chamberH * 0.68, cz * (L.rCage * 1.10)],
      [cx * (L.rCage * 0.98), L.collarY + 0.010 * S, cz * (L.rCage * 0.98)]
    ];
    const strutGeo = makeTaperedTube(strutPts, [0.012 * S, 0.010 * S, 0.010 * S, 0.012 * S], 12, 8);
    const strut = makeMesh(`lantern_guard_strut_${i + 1}`, strutGeo, matIron);
    animGroup.add(strut);
    strutGeo.dispose();

    const botLug = makeMesh(`lantern_strut_lug_bot_${i + 1}`, lugGeo, matTrim);
    botLug.position.set(cx * L.rCage, L.deckY + 0.006 * S, cz * L.rCage);
    botLug.rotation.y = -a;
    animGroup.add(botLug);

    const topLug = makeMesh(`lantern_strut_lug_top_${i + 1}`, lugGeo, matTrim);
    topLug.position.set(cx * L.rCage, L.collarY - 0.006 * S, cz * L.rCage);
    topLug.rotation.y = -a;
    animGroup.add(topLug);
  }
  lugGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rCage * 0.98, 0.014 * S, 10, 24);
  const collarRing = markNamedPart(makeMesh('lantern_upper_collar', collarRingGeo, matTrim));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.collarY, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('lantern_rear_hinge_block', hingeBaseGeo, matIron));
  hingeBase.position.set(0, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  if (cageStyle === 'full_cage') {
    const hoopGeo = new THREE.TorusGeometry(L.rCage * 1.10, 0.0075 * S, 8, 24);
    for (const [hIdx, frac] of [[1, 0.34], [2, 0.68]]) {
      const hoop = makeMesh(`lantern_cage_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(0, L.deckY + L.chamberH * frac, 0);
      animGroup.add(hoop);
    }
    hoopGeo.dispose();
  } else if (cageStyle === 'frost_shield') {
    const midHoopGeo = new THREE.TorusGeometry(L.rCage * 1.10, 0.008 * S, 8, 24);
    const midHoop = makeMesh('lantern_shield_hoop', midHoopGeo, matIron);
    midHoop.rotation.x = Math.PI * 0.5;
    midHoop.position.set(0, L.deckY + L.chamberH * 0.50, 0);
    animGroup.add(midHoop);
    midHoopGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, L.chamberH * 0.72, 0.012 * S, 0.38, 0.04, { segX: 8, segY: 6 }));
    for (const [bIdx, angDeg] of [[1, 130], [2, -130]]) {
      const rad = (angDeg * Math.PI) / 180;
      const baffle = makeMesh(`lantern_wind_baffle_${bIdx}`, baffleGeo, matBody);
      baffle.position.set(Math.sin(rad) * (L.rCage * 1.05), L.deckY + L.chamberH * 0.50, Math.cos(rad) * (L.rCage * 1.05));
      baffle.rotation.y = rad;
      animGroup.add(baffle);
    }
    baffleGeo.dispose();
  }

  // ---- 5. Hinged Storm Hood (lid_pivot) & Articulated Carrying Bail (handle_pivot) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });
  const hoodCenterZ = -L.lidHingeZ;

  const hoodGeo = makeLatheProfile([
    [0, 0],
    [L.rHood, 0],
    [L.rHood * 1.02, 0.018 * S],
    [L.rHood * 0.88, 0.036 * S],
    [L.rCage * 0.90, 0.064 * S],
    [L.rCage * 0.64, 0.112 * S],
    [L.rCage * 0.54, 0.142 * S],
    [L.rCage * 0.68, 0.156 * S],
    [0, L.hoodH]
  ], 22, null, 38);
  const hoodMesh = markNamedPart(makeMesh('lantern_storm_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, -0.004 * S, hoodCenterZ);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rCage * 0.66, 0.010 * S, 8, 20);
  const crownRing = makeMesh('lantern_hood_crown_ring', crownRingGeo, matTrim);
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, 0.110 * S, hoodCenterZ);
  lidOffset.add(crownRing);
  crownRingGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`lantern_vent_fin_${i + 1}`, ventFinGeo, matTrim);
    fin.position.set(Math.sin(a) * L.rCage * 0.58, 0.128 * S, hoodCenterZ + Math.cos(a) * L.rCage * 0.58);
    fin.rotation.y = a;
    lidOffset.add(fin);
  }
  ventFinGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.032 * S, 0.036 * S],
    [0.016 * S, 0.052 * S],
    [0, 0.058 * S]
  ], 14, null, 36);
  const finial = markNamedPart(makeMesh('lantern_hood_finial', finialGeo, matTrim));
  finial.position.set(0, L.hoodH - 0.008 * S, hoodCenterZ);
  lidOffset.add(finial);
  finialGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const latch = markNamedPart(makeMesh('lantern_front_latch', latchGeo, matTrim));
  latch.position.set(0, -0.010 * S, hoodCenterZ + L.rCage * 1.04);
  lidOffset.add(latch);
  latchGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.030 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`lantern_bail_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sx * L.rCage * 0.72, 0.104 * S, hoodCenterZ);
    lidOffset.add(ear);
  }
  earGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, 0.112 * S, hoodCenterZ], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 105] }
  }));

  const bailW = L.rCage * 0.74;
  const bailTopY = 0.165 * S;
  const bailPts = [
    [-bailW, 0, 0],
    [-bailW * 1.08, bailTopY * 0.56, 0],
    [-bailW * 0.62, bailTopY * 0.96, 0],
    [0, bailTopY, 0],
    [bailW * 0.62, bailTopY * 0.96, 0],
    [bailW * 1.08, bailTopY * 0.56, 0],
    [bailW, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0095 * S, 20, 8);
  const bailMesh = markNamedPart(makeMesh('lantern_carrying_bail', bailGeo, matIron));
  handlePivot.add(bailMesh);
  bailGeo.dispose();

  const gripPts = [
    [-bailW * 0.36, bailTopY * 0.985, 0],
    [0, bailTopY * 1.005, 0],
    [bailW * 0.36, bailTopY * 0.985, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.015 * S, 0.019 * S, 0.015 * S], 10, 10);
  const gripMesh = markNamedPart(makeMesh('lantern_leather_grip', gripGeo, matLeather));
  handlePivot.add(gripMesh);
  gripGeo.dispose();

  // ---- 6. Frost, Snowdrifts & Faceted Hanging Icicles (Structure Knob) ----
  if (hasFrostAndIcicles) {
    const hoodSnowGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.10, seed: 11
    });
    const hoodSnow1 = markNamedPart(makeMesh('lantern_hood_snow_1', hoodSnowGeo, matSnow));
    hoodSnow1.position.set(-0.072 * S, 0.044 * S, hoodCenterZ - 0.042 * S);
    hoodSnow1.rotation.set(0.18, 0.42, 0.24);
    lidOffset.add(hoodSnow1);

    const hoodSnow2 = makeMesh('lantern_hood_snow_2', hoodSnowGeo, matSnow);
    hoodSnow2.scale.set(0.76, 0.85, 0.78);
    hoodSnow2.position.set(0.088 * S, 0.036 * S, hoodCenterZ + 0.034 * S);
    hoodSnow2.rotation.set(-0.14, -0.52, -0.22);
    lidOffset.add(hoodSnow2);
    hoodSnowGeo.dispose();

    const baseSnowGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: 1.45, scaleY: 0.50, scaleZ: 1.05, seed: 23
    });
    const baseSnow1 = makeMesh('lantern_base_snow_1', baseSnowGeo, matSnow);
    baseSnow1.position.set(-L.rBase * 0.68, L.footH + 0.016 * S, -0.065 * S);
    baseSnow1.rotation.y = 0.55 + (rand() - 0.5) * 0.08;
    animGroup.add(baseSnow1);

    const baseSnow2 = makeMesh('lantern_base_snow_2', baseSnowGeo, matSnow);
    baseSnow2.scale.set(0.72, 0.78, 0.82);
    baseSnow2.position.set(L.rBase * 0.66, L.footH + 0.014 * S, 0.072 * S);
    baseSnow2.rotation.y = -0.45 + (rand() - 0.5) * 0.08;
    animGroup.add(baseSnow2);
    baseSnowGeo.dispose();

    const icicleSpecs = [
      [-125, 0.078],
      [-72, 0.054],
      [-28, 0.068],
      [48, 0.058],
      [142, 0.072]
    ];
    for (let i = 0; i < icicleSpecs.length; i++) {
      const [deg, lenRaw] = icicleSpecs[i];
      const rad = (deg * Math.PI) / 180;
      const len = lenRaw * S;
      const rTop = 0.013 * S;
      const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.002 * S, len * 0.08],
        [rTop * 0.52, len * 0.52],
        [rTop, len],
        [0, len]
      ], 6, null, 20));
      const icicle = makeMesh(`lantern_icicle_${i + 1}`, icicleGeo, matIce, false);
      icicle.position.set(
        Math.sin(rad) * (L.rHood * 0.90),
        -len + 0.012 * S,
        hoodCenterZ + Math.cos(rad) * (L.rHood * 0.90)
      );
      icicle.rotation.set((rand() - 0.5) * 0.06, rad, (rand() - 0.5) * 0.06);
      lidOffset.add(icicle);
      icicleGeo.dispose();
    }
  }

  // ---- 7. Standard Sockets & Physics Collider ----
  addSocket('interior_socket', animGroup, [0, L.deckY + L.chamberH * 0.44, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + 0.050 * S, hoodCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_arctic_lantern_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}