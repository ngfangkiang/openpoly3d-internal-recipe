// Asset: camera_lens_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hard-shell weather-sealed camera lens case with hinged hollow lid, foam cradle, and optional prime lens.
export const meta = {
  id: 'camera_lens_case',
  name: 'Camera Lens Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['camera', 'lens', 'case', 'photography', 'retro_tech', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside padded EVA foam cradle for storing camera lenses or optical accessories',
    top_stack: 'Top center of closed lid for stacking lens caps, light meters, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_obsidian',
      options: ['studio_obsidian', 'vintage_leather', 'field_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.58,
      step: 0.02
    },
    hasLensInside: {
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
      label: 'Studio Obsidian Case',
      values: { colorway: 'studio_obsidian', accentColor: '', caseHeight: 0.42, hasLensInside: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Leather Case',
      values: { colorway: 'vintage_leather', accentColor: '', caseHeight: 0.32, hasLensInside: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Telephoto Field Case',
      values: { colorway: 'field_olive', accentColor: '', caseHeight: 0.58, hasLensInside: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Seal Night Case',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', caseHeight: 0.46, hasLensInside: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Empty Vintage Case',
      values: { colorway: 'vintage_leather', accentColor: '#FF9E2C', caseHeight: 0.50, hasLensInside: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_rangefinder_camera',
    'telephoto_camera_lens',
    'studio_light_meter',
    'film_canister_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_obsidian', 'vintage_leather', 'field_olive'], 'studio_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.32, 0.58, 0.42);
  const hasLensInside = options.hasLensInside !== undefined ? Boolean(options.hasLensInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasLensInside, openAmount, nightMode, scale: scaleVal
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
    studio_obsidian: {
      shell: '#353C46', rubber: '#22262D', foam: '#2A2D34',
      metal: '#B8C4D0', barrel: '#2B3038', optic: '#6EC8F5', accent: '#E03E4D'
    },
    vintage_leather: {
      shell: '#7A4B2A', rubber: '#422918', foam: '#4A1F24',
      metal: '#D4A24C', barrel: '#2A2D32', optic: '#7FD1E8', accent: '#FF9E2C'
    },
    field_olive: {
      shell: '#4B5B43', rubber: '#2D342A', foam: '#282E28',
      metal: '#8F9AA6', barrel: '#2A2F35', optic: '#6BD4C8', accent: '#F2B83B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const caseW = 0.36 * S;
  const caseD = 0.36 * S;
  const footH = 0.022 * S;
  const baseH = caseHeight * 0.74 * S;
  const lidH = caseHeight * 0.26 * S;
  const wallT = 0.036 * S;
  const lidWallT = 0.028 * S;
  const recessDepth = baseH * 0.78;
  const floorY = footH + (baseH - recessDepth);
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const innerHalfW = caseW * 0.5 - wallT;
  const rLensOuter = 0.102 * S;
  const lensH = recessDepth + lidH * 0.36;
  const rRivet = 0.008 * S;
  const rValve = 0.030 * S;
  const rRing = 0.024 * S;

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, wallT, lidWallT,
    recessDepth, floorY, lidHingeY, lidHingeZ, innerHalfW,
    rLensOuter, lensH, rRivet, rValve, rRing
  });

  const shellMicro = colorway === 'vintage_leather' ? 'leather' : 'rubber';
  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.48, metalness: 0.06,
    microTexture: true, microKind: shellMicro, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBarrel = makeMat('mat_lens_barrel', 'secondary_trim', {
    color: pal.barrel, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matOptic = makeMat('mat_lens_optic', 'glass_clear', {
    color: pal.optic, roughness: 0.08, metalness: 0.22,
    transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_case_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_lens_barrel) matByName.mat_lens_barrel.color.set(p.barrel);
    if (matByName.mat_lens_optic) matByName.mat_lens_optic.color.set(p.optic);
    if (matByName.mat_case_accent) {
      matByName.mat_case_accent.color.set(aHex);
      setDayEmissive(matByName.mat_case_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_case_accent, aHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base_tub', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.072 * S, 0.010 * S, 2, 2.4));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.86, 0.044 * S, 0.010 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.004 * S, sz * (L.caseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const guard = makeMesh(`case_corner_guard_${tag}`, cornerGuardGeo, matRubber);
      guard.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.48, sz * (L.caseD * 0.5 - 0.012 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`case_corner_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.84, sz * (L.caseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, L.caseD * 0.64, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const [ri, ryFrac] of [0.30, 0.62].entries()) {
      const rib = makeMesh(`case_side_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribSideGeo, matRubber);
      rib.position.set(sx * (L.caseW * 0.5 + 0.003 * S), L.footH + L.baseH * ryFrac, 0);
      animGroup.add(rib);
    }
  }
  ribSideGeo.dispose();

  const gasketPts = [
    [-L.caseW * 0.46, 0, -L.caseD * 0.46],
    [L.caseW * 0.46, 0, -L.caseD * 0.46],
    [L.caseW * 0.46, 0, L.caseD * 0.46],
    [-L.caseW * 0.46, 0, L.caseD * 0.46]
  ];
  const gasketGeo = makeTaperedTube(gasketPts, 0.009 * S, 24, 8, { closed: true, profile: 'round' });
  const gasketMesh = markNamedPart(makeMesh('case_weather_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.lidHingeY - 0.003 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const foamCradleGeo = makeLatheProfile([
    [0, 0],
    [L.innerHalfW - 0.004 * S, 0],
    [L.innerHalfW - 0.004 * S, L.recessDepth * 0.72],
    [L.rLensOuter + 0.006 * S, L.recessDepth * 0.72],
    [L.rLensOuter + 0.004 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 24);
  const foamCradle = markNamedPart(makeMesh('case_foam_cradle', foamCradleGeo, matFoam));
  foamCradle.position.set(0, L.floorY - 0.004 * S, 0);
  animGroup.add(foamCradle);
  foamCradleGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.040 * S, -0.042 * S], [-0.040 * S, -0.042 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }
  ));
  const latchPlate = markNamedPart(makeMesh('case_latch_plate', latchPlateGeo, matMetal));
  latchPlate.position.set(0, L.lidHingeY - 0.042 * S, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.012 * S],
    [0.012 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const ledBezel = makeMesh('case_seal_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.caseW * 0.28, L.lidHingeY - 0.038 * S, L.caseD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const ledCore = markNamedPart(makeMesh('case_seal_status_led', ledCoreGeo, matAccent, false));
  ledCore.position.set(L.caseW * 0.28, L.lidHingeY - 0.038 * S, L.caseD * 0.5 + 0.015 * S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0],
    [L.rValve, 0],
    [L.rValve, 0.014 * S],
    [L.rValve * 0.78, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const valveMesh = markNamedPart(makeMesh('case_pressure_valve', valveGeo, matMetal));
  valveMesh.rotation.x = -Math.PI * 0.5;
  valveMesh.position.set(0, L.footH + L.baseH * 0.48, -L.caseD * 0.5 - 0.002 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.068 * S, 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`case_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * L.caseW * 0.26, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`case_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matRubber);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.caseW * 0.26, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.042 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const dringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`case_strap_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
    lug.position.set(sx * (L.caseW * 0.5 + 0.004 * S), L.lidHingeY - 0.048 * S, 0);
    animGroup.add(lug);

    const dring = makeMesh(`case_strap_dring_${sx > 0 ? 'l' : 'r'}`, dringGeo, matMetal);
    dring.rotation.y = Math.PI * 0.5;
    dring.position.set(sx * (L.caseW * 0.5 + 0.018 * S), L.lidHingeY - 0.064 * S, 0);
    animGroup.add(dring);
  }
  lugGeo.dispose();
  dringGeo.dispose();

  const sideHandlePts = [
    [0, 0.075 * S, 0],
    [0.038 * S, 0.056 * S, 0],
    [0.044 * S, 0, 0],
    [0.038 * S, -0.056 * S, 0],
    [0, -0.075 * S, 0]
  ];
  const sideHandleGeo = makeTaperedTube(sideHandlePts, 0.013 * S, 16, 10, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
  const sideHandle = markNamedPart(makeMesh('case_side_carry_handle', sideHandleGeo, matRubber));
  sideHandle.position.set(L.caseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.44, 0.068 * S);
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_case_spec_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E03E4D';
    ctx2d.fillRect(20, 22, 14, h - 44);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTIC-SAFE PRO', 48, h * 0.36, w - 68);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = '600 22px monospace';
    ctx2d.fillText('IP67 SEAL · 50-200MM', 48, h * 0.68, w - 68);
  }, { width: 512, height: 192, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('case_front_spec_badge', baseMesh, matBadgeDecal, [0.19 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasLensInside) {
    const lensBaseY = L.floorY + 0.018 * S;
    const lensBarrelGeo = makeLatheProfile([
      [0, 0],
      [L.rLensOuter * 0.72, 0],
      [L.rLensOuter * 0.78, L.lensH * 0.14],
      [L.rLensOuter * 0.92, L.lensH * 0.24],
      [L.rLensOuter * 0.92, L.lensH * 0.76],
      [L.rLensOuter, L.lensH * 0.84],
      [L.rLensOuter, L.lensH * 0.96],
      [L.rLensOuter * 0.84, L.lensH],
      [L.rLensOuter * 0.76, L.lensH * 0.90],
      [0, L.lensH * 0.90]
    ], 24);
    const lensBarrel = markNamedPart(makeMesh('lens_barrel_main', lensBarrelGeo, matBarrel));
    lensBarrel.position.set(0, lensBaseY, 0);
    animGroup.add(lensBarrel);
    lensBarrelGeo.dispose();

    const mountRingGeo = makeLatheProfile([
      [0, 0],
      [L.rLensOuter * 0.76, 0],
      [L.rLensOuter * 0.76, 0.016 * S],
      [0, 0.016 * S]
    ], 20);
    const mountRing = makeMesh('lens_bayonet_mount', mountRingGeo, matMetal);
    mountRing.position.set(0, lensBaseY - 0.002 * S, 0);
    animGroup.add(mountRing);
    mountRingGeo.dispose();

    const focusRingGeo = makeLatheProfile([
      [0, 0],
      [L.rLensOuter * 0.98, 0],
      [L.rLensOuter * 0.98, L.lensH * 0.30],
      [0, L.lensH * 0.30]
    ], 24);
    const focusRing = markNamedPart(makeMesh('lens_focus_ring', focusRingGeo, matRubber));
    focusRing.position.set(0, lensBaseY + L.lensH * 0.36, 0);
    animGroup.add(focusRing);
    focusRingGeo.dispose();

    const accentRingGeo = new THREE.TorusGeometry(L.rLensOuter * 0.96, 0.005 * S, 8, 24);
    const accentRing = makeMesh('lens_series_ring', accentRingGeo, matAccent, false);
    accentRing.rotation.x = Math.PI * 0.5;
    accentRing.position.set(0, lensBaseY + L.lensH * 0.78, 0);
    animGroup.add(accentRing);
    accentRingGeo.dispose();

    const opticChamberGeo = new THREE.CylinderGeometry(L.rLensOuter * 0.74, L.rLensOuter * 0.74, 0.012 * S, 18);
    const opticChamber = makeMesh('lens_optic_chamber', opticChamberGeo, matRubber, false);
    opticChamber.position.set(0, lensBaseY + L.lensH * 0.90, 0);
    animGroup.add(opticChamber);
    opticChamberGeo.dispose();

    const opticGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLensOuter * 0.76, 0],
      [L.rLensOuter * 0.72, 0.014 * S],
      [L.rLensOuter * 0.42, 0.024 * S],
      [0, 0.027 * S]
    ], 24);
    const opticGlass = markNamedPart(makeMesh('lens_front_optic', opticGlassGeo, matOptic, false));
    opticGlass.position.set(0, lensBaseY + L.lensH * 0.905, 0);
    animGroup.add(opticGlass);
    opticGlassGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.lidWallT, L.lidH * 0.72, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidFoamGeo = makeRoundedBox(L.caseW - L.lidWallT * 2.2, L.lidH * 0.22, L.caseD - L.lidWallT * 2.2, 0.008 * S, 1, 2.4);
  const lidFoam = makeMesh('case_lid_foam_pad', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH * 0.76, L.caseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, L.caseD * 0.78, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`case_lid_top_rail_${sx > 0 ? 'l' : 'r'}`, topRailGeo, matRubber);
    rail.position.set(sx * (L.caseW * 0.34), L.lidH + 0.004 * S, L.caseD * 0.5);
    lidOffset.add(rail);

    for (const sz of [-1, 1]) {
      const topRivet = makeMesh(`case_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      topRivet.position.set(sx * (L.caseW * 0.34), L.lidH + 0.011 * S, L.caseD * 0.5 + sz * L.caseD * 0.32);
      lidOffset.add(topRivet);
    }
  }
  topRailGeo.dispose();
  rivetGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.022 * S, 0.007 * S, 2, 2.4));
  const clasp = markNamedPart(makeMesh('case_lid_clasp', claspGeo, matMetal));
  clasp.position.set(0, 0.002 * S, L.caseD + 0.014 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const claspTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.4));
  const claspTab = makeMesh('case_lid_clasp_tab', claspTabGeo, matRubber);
  claspTab.position.set(0, -0.024 * S, L.caseD + 0.024 * S);
  lidOffset.add(claspTab);
  claspTabGeo.dispose();

  const matTopEmblem = makeCanvasDecal('mat_lid_aperture_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E03E4D';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('f/1.4', cx, cy, rad * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.30 });
  mountSurfaceDecal('case_lid_top_emblem', lidMesh, matTopEmblem, [0.14 * S, 0.14 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lens_case_body',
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