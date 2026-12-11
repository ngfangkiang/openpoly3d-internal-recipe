// Asset: stainless_kidney_tray | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'stainless_kidney_tray',
  name: 'Stainless Kidney Tray',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_basin', 'instrument_holder', 'autoclave_sterile', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'surgical', 'stainless', 'kidney_tray', 'emesis_basin'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed sterile basin floor for surgical instruments, gauze, or vials',
    top_stack: 'Top rim plane for stacking sterile covers or nested trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'surgical_chrome',
      options: ['surgical_chrome', 'matte_titanium', 'clinical_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    basinDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.052,
      max: 0.092,
      step: 0.004
    },
    hasInstruments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDrainRack: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Surgical 316L Kit',
      values: { colorway: 'surgical_chrome', accentColor: '', trayLength: 0.34, basinDepth: 0.068, hasInstruments: true, hasDrainRack: false, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Basin',
      values: { colorway: 'matte_titanium', accentColor: '', trayLength: 0.26, basinDepth: 0.052, hasInstruments: false, hasDrainRack: false, nightMode: false }
    },
    grand_max: {
      label: 'Autoclave Rack & Kit',
      values: { colorway: 'surgical_chrome', accentColor: '', trayLength: 0.44, basinDepth: 0.092, hasInstruments: true, hasDrainRack: true, nightMode: false }
    },
    night_or_state: {
      label: 'UV Sterile Night Prep',
      values: { colorway: 'clinical_mint', accentColor: '#00E5FF', trayLength: 0.36, basinDepth: 0.072, hasInstruments: true, hasDrainRack: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Draining Rack Empty',
      values: { colorway: 'matte_titanium', accentColor: '#FF9E2C', trayLength: 0.38, basinDepth: 0.060, hasInstruments: false, hasDrainRack: true, nightMode: false }
    }
  },
  relatedAssets: [
    'surgical_instrument_cart',
    'hospital_iv_stand',
    'sterile_autoclave_box',
    'clinic_medicine_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['surgical_chrome', 'matte_titanium', 'clinical_mint'], 'surgical_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayLength = clamp(options.trayLength, 0.26, 0.44, 0.34);
  const basinDepth = clamp(options.basinDepth, 0.052, 0.092, 0.068);
  const hasInstruments = options.hasInstruments !== undefined ? Boolean(options.hasInstruments) : true;
  const hasDrainRack = Boolean(options.hasDrainRack);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, trayLength, basinDepth, hasInstruments, hasDrainRack, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    surgical_chrome: { steel: '#C9D4DE', satin: '#9FAAB6', silicone: '#3C4A57', gauze: '#F5F2EA', polymer: '#2B8FD4', liquid: '#4DD0E1', glow: '#00E5FF' },
    matte_titanium:  { steel: '#A8B2BC', satin: '#7F8A96', silicone: '#333A42', gauze: '#EFECE4', polymer: '#D97B34', liquid: '#FFB74D', glow: '#FF9E2C' },
    clinical_mint:   { steel: '#C5D8D6', satin: '#94B2AE', silicone: '#2F5C58', gauze: '#F7FAF9', polymer: '#36A382', liquid: '#4DB6AC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.surgical_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = trayLength / 0.34;
  const halfLen = trayLength * 0.5;
  const halfWid = trayLength * 0.255;
  const rackLift = hasDrainRack ? 0.026 * S : 0;
  const rFoot = 0.0042 * S;
  const baseY = rackLift + rFoot * 1.4;
  const floorThick = 0.009 * S;
  const floorTopY = baseY + floorThick;
  const wallLowerH = (basinDepth - floorThick) * 0.48;
  const wallUpperH = (basinDepth - floorThick) * 0.52;
  const wallThick = 0.0075 * S;
  const rLip = 0.0056 * S;
  const rSwage = 0.0032 * S;
  const trayTopY = baseY + basinDepth;

  const L = strictLayout({
    S, trayLength, basinDepth, halfLen, halfWid, rackLift, rFoot,
    baseY, floorThick, floorTopY, wallLowerH, wallUpperH, wallThick,
    rLip, rSwage, trayTopY, kNotch: 0.50, zShift: 0.25
  });

  const matSteel = makeMat('mat_tray_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'none'
  });
  const matSatin = makeMat('mat_tray_satin', 'primary_surface', {
    color: pal.satin, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matSilicone = makeMat('mat_tray_silicone', 'secondary_trim', {
    color: pal.silicone, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGauze = makeMat('mat_sterile_gauze', 'cloth_accent', {
    color: pal.gauze, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPolymer = makeMat('mat_clinical_polymer', 'secondary_trim', {
    color: pal.polymer, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
    color: pal.liquid, roughness: 0.14, metalness: 0.05,
    emissive: pal.liquid, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: pal.liquid, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.liquid, nightEmissiveIntensity: 0.55
  });
  const matIndicator = makeMat('mat_autoclave_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.surgical_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_steel) matByName.mat_tray_steel.color.set(p.steel);
    if (matByName.mat_tray_satin) matByName.mat_tray_satin.color.set(p.satin);
    if (matByName.mat_tray_silicone) matByName.mat_tray_silicone.color.set(p.silicone);
    if (matByName.mat_sterile_gauze) matByName.mat_sterile_gauze.color.set(p.gauze);
    if (matByName.mat_clinical_polymer) matByName.mat_clinical_polymer.color.set(p.polymer);
    if (matByName.mat_vial_liquid) {
      matByName.mat_vial_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_vial_liquid, p.liquid, 0.08);
      setNightEmissive(matByName.mat_vial_liquid, p.liquid, 0.55);
    }
    if (matByName.mat_autoclave_led) {
      matByName.mat_autoclave_led.color.set(gHex);
      setDayEmissive(matByName.mat_autoclave_led, gHex, 0.18);
      setNightEmissive(matByName.mat_autoclave_led, gHex, 1.45);
    }
  });

  const evalKidney = (theta, normalOffset = 0) => {
    const x0 = L.halfLen * Math.cos(theta);
    const z0 = L.halfWid * (Math.sin(theta) + L.kNotch * Math.cos(2 * theta) + L.zShift);
    const tx = -L.halfLen * Math.sin(theta);
    const tz = L.halfWid * (Math.cos(theta) - 2 * L.kNotch * Math.sin(2 * theta));
    const tLen = Math.hypot(tx, tz) || 1;
    const nx = tz / tLen;
    const nz = -tx / tLen;
    return [x0 + nx * normalOffset, z0 + nz * normalOffset, nx, nz];
  };

  const sampleKidney2D = (count, normalOffset = 0, negateZ = true) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const th = (i / count) * Math.PI * 2;
      const [x, z] = evalKidney(th, normalOffset);
      pts.push([x, negateZ ? -z : z]);
    }
    return pts;
  };

  const sampleKidneyRing3D = (count, yVal, normalOffset = 0) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const th = (i / count) * Math.PI * 2;
      const [x, z] = evalKidney(th, normalOffset);
      pts.push([x, yVal, z]);
    }
    return pts;
  };

  const floorPts2D = sampleKidney2D(36, -0.004 * S, true);
  const floorGeo = makeBeveledExtrude(floorPts2D, L.floorThick, 0.0022 * S, { axis: 'y', bevelSegments: 2 });
  floorGeo.computeBoundingBox();
  const extrudeFlipY = Math.abs(floorGeo.boundingBox.max.z) > Math.abs(floorGeo.boundingBox.min.z) ? Math.PI : 0;

  const floorMesh = markNamedPart(makeMesh('kidney_basin_floor', floorGeo, matSteel));
  floorMesh.position.set(0, L.baseY + L.floorThick * 0.5, 0);
  floorMesh.rotation.y = extrudeFlipY;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const lowerOuter2D = sampleKidney2D(36, 0.0015 * S, true);
  const lowerInner2D = sampleKidney2D(36, -L.wallThick, true);
  const wallLowerGeo = makeBeveledExtrude(lowerOuter2D, L.wallLowerH + 0.004 * S, 0.0018 * S, {
    axis: 'y', holes: [lowerInner2D], bevelSegments: 2
  });
  const wallLower = markNamedPart(makeMesh('kidney_basin_wall_lower', wallLowerGeo, matSteel));
  wallLower.position.set(0, L.floorTopY + L.wallLowerH * 0.5 - 0.002 * S, 0);
  wallLower.rotation.y = extrudeFlipY;
  animGroup.add(wallLower);
  wallLowerGeo.dispose();

  const upperOuter2D = sampleKidney2D(36, 0.0068 * S, true);
  const upperInner2D = sampleKidney2D(36, 0.0068 * S - L.wallThick, true);
  const wallUpperGeo = makeBeveledExtrude(upperOuter2D, L.wallUpperH + 0.004 * S, 0.0018 * S, {
    axis: 'y', holes: [upperInner2D], bevelSegments: 2
  });
  const wallUpper = markNamedPart(makeMesh('kidney_basin_wall_upper', wallUpperGeo, matSteel));
  wallUpper.position.set(0, L.floorTopY + L.wallLowerH + L.wallUpperH * 0.5 - 0.002 * S, 0);
  wallUpper.rotation.y = extrudeFlipY;
  animGroup.add(wallUpper);
  wallUpperGeo.dispose();

  const swageY = L.floorTopY + L.wallLowerH;
  const swageGeo = makeTaperedTube(sampleKidneyRing3D(44, swageY, 0.0052 * S), L.rSwage, 48, 8, { closed: true });
  const swageMesh = markNamedPart(makeMesh('kidney_swage_bead', swageGeo, matSatin));
  animGroup.add(swageMesh);
  swageGeo.dispose();

  const lipGeo = makeTaperedTube(sampleKidneyRing3D(48, L.trayTopY, 0.0075 * S), L.rLip, 52, 10, { closed: true });
  const lipMesh = markNamedPart(makeMesh('kidney_rolled_lip', lipGeo, matSteel));
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const footGeo = makeTaperedTube(sampleKidneyRing3D(40, L.baseY - L.rFoot * 0.4, -0.012 * S), L.rFoot, 44, 8, { closed: true });
  const footMesh = markNamedPart(makeMesh('kidney_silicone_foot', footGeo, matSilicone));
  animGroup.add(footMesh);
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.halfLen * 0.72, 0.004 * S, L.halfWid * 0.56, 0.002 * S, 1, 2.5);
  const plinthMesh = makeMesh('kidney_base_plinth_plate', plinthGeo, matSatin);
  plinthMesh.position.set(0, L.baseY - 0.0015 * S, -L.halfWid * 0.16);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.009 * S, 0.056 * S, 0.004 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);
  for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
    const th = sgn > 0 ? 0 : Math.PI;
    const [gx, gz] = evalKidney(th, 0.014 * S);
    const grip = markNamedPart(makeMesh(`kidney_lobe_grip_${tag}`, gripGeo, matSatin));
    grip.position.set(gx, L.trayTopY - 0.003 * S, gz);
    animGroup.add(grip);

    for (const [ri, dz] of [[1, -0.016 * S], [2, 0.016 * S]]) {
      const riv = makeMesh(`kidney_grip_rivet_${tag}${ri}`, rivetGeo, matSteel);
      riv.position.set(gx + sgn * 0.002 * S, L.trayTopY + 0.0022 * S, gz + dz);
      animGroup.add(riv);
    }
  }
  gripGeo.dispose();
  rivetGeo.dispose();

  const [clipX, clipZ] = evalKidney(Math.PI * 1.5, 0.011 * S);
  const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.5));
  const clipBody = markNamedPart(makeMesh('kidney_rear_clip_body', clipBodyGeo, matSatin));
  clipBody.position.set(clipX, L.trayTopY - 0.014 * S, clipZ - 0.004 * S);
  animGroup.add(clipBody);
  clipBodyGeo.dispose();

  const clipClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  const clipClasp = makeMesh('kidney_rear_clip_clasp', clipClaspGeo, matSteel);
  clipClasp.position.set(clipX, L.trayTopY + 0.004 * S, clipZ + 0.004 * S);
  animGroup.add(clipClasp);
  clipClaspGeo.dispose();

  const ledHousingGeo = makeRoundedBox(0.034 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const ledHousing = makeMesh('kidney_indicator_housing', ledHousingGeo, matSilicone);
  ledHousing.position.set(clipX, L.trayTopY - 0.004 * S, clipZ - 0.010 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.026 * S, 0.0042 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('kidney_indicator_strip', ledStripGeo, matIndicator, false));
  ledStrip.position.set(clipX, L.trayTopY - 0.004 * S, clipZ - 0.0125 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const tickGeo = makeRoundedBox(0.018 * S, 0.0024 * S, 0.0024 * S, 0.0008 * S, 1, 2.4);
  const [rearInX, rearInZ] = evalKidney(Math.PI * 1.5, -L.wallThick * 0.9);
  for (let ti = 1; ti <= 3; ti++) {
    const ty = L.floorTopY + (L.basinDepth - L.floorThick) * (0.24 * ti);
    const tick = makeMesh(`kidney_grad_tick_${ti}`, tickGeo, matSatin);
    tick.position.set(rearInX, ty, rearInZ + 0.002 * S * ti);
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const matFloorDecal = makeCanvasDecal('mat_kidney_floor_spec', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 54, 68, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(38, 50, 64, 0.82)';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('316L SURGICAL', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('500 ML · AUTOCLAVE', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('kidney_floor_spec_decal', floorMesh, matFloorDecal, [0.095 * S, 0.046 * S], {
    face: '+y',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  const matClipDecal = makeCanvasDecal('mat_kidney_clip_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B8FD4';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillStyle = '#1E2A36';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STERILE', w * 0.5, h * 0.56, w - 16);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LOT-04B', w * 0.5, h * 0.84, w - 16);
  }, { width: 128, height: 96, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('kidney_tag_decal', clipBody, matClipDecal, [0.044 * S, 0.020 * S], {
    face: '-z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  if (hasInstruments) {
    const gauzeGeo = makeRoundedBox(0.068 * S, 0.011 * S, 0.064 * S, 0.005 * S, 2, 2.2);
    const gauze1 = markNamedPart(makeMesh('gauze_pad_1', gauzeGeo, matGauze));
    gauze1.position.set(-0.052 * S, L.floorTopY + 0.0052 * S, -0.014 * S);
    gauze1.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
    const gauze2 = makeMesh('gauze_pad_2', gauzeGeo, matGauze);
    gauze2.position.set(-0.048 * S, L.floorTopY + 0.0155 * S, -0.012 * S);
    gauze2.rotation.y = 0.06 + (rand() - 0.5) * 0.08;
    animGroup.add(gauze1, gauze2);
    gauzeGeo.dispose();

    const tapeGeo = makeRoundedBox(0.042 * S, 0.0028 * S, 0.014 * S, 0.001 * S, 1, 2.5);
    const tape = makeMesh('gauze_tape_strip', tapeGeo, matPolymer);
    tape.position.set(-0.048 * S, L.floorTopY + 0.0218 * S, -0.012 * S);
    tape.rotation.y = 0.06;
    animGroup.add(tape);
    tapeGeo.dispose();

    const fY = L.floorTopY + 0.0045 * S;
    const forcepsGroup = new THREE.Group();
    forcepsGroup.name = 'surgical_forceps_group';
    forcepsGroup.position.set(-0.008 * S, fY, -0.028 * S);
    forcepsGroup.rotation.set(0.02, -0.34, 0.06);
    animGroup.add(forcepsGroup);

    const arm1Geo = makeTaperedTube([[-0.072 * S, 0, 0], [0, 0, 0.007 * S], [0.074 * S, 0, 0.0025 * S]], [0.0032 * S, 0.0038 * S, 0.0016 * S], 12, 6, { profile: 'strap', aspect: 0.45 });
    const arm2Geo = makeTaperedTube([[-0.072 * S, 0, 0], [0, 0, -0.007 * S], [0.074 * S, 0, -0.0025 * S]], [0.0032 * S, 0.0038 * S, 0.0016 * S], 12, 6, { profile: 'strap', aspect: 0.45 });
    const arm1 = markNamedPart(makeMesh('forceps_arm_1', arm1Geo, matSteel));
    const arm2 = makeMesh('forceps_arm_2', arm2Geo, matSteel);
    const hingeGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const hinge = makeMesh('forceps_hinge', hingeGeo, matSatin);
    hinge.position.set(-0.072 * S, 0, 0);
    const gripBandGeo = makeRoundedBox(0.026 * S, 0.006 * S, 0.003 * S, 0.001 * S, 1, 2.5);
    const grip1 = makeMesh('forceps_grip_1', gripBandGeo, matSilicone);
    grip1.position.set(-0.012 * S, 0, 0.0075 * S);
    const grip2 = makeMesh('forceps_grip_2', gripBandGeo, matSilicone);
    grip2.position.set(-0.012 * S, 0, -0.0075 * S);
    forcepsGroup.add(arm1, arm2, hinge, grip1, grip2);
    arm1Geo.dispose(); arm2Geo.dispose(); hingeGeo.dispose(); gripBandGeo.dispose();

    const rVial = 0.0135 * S;
    const vialLen = 0.056 * S;
    const vialGeo = makeLatheProfile([
      [0, 0], [rVial * 0.88, 0], [rVial, 0.004 * S], [rVial, vialLen * 0.72],
      [rVial * 0.56, vialLen * 0.84], [rVial * 0.56, vialLen * 0.96], [rVial * 0.68, vialLen], [0, vialLen]
    ], 14);
    const liquidGeo = makeLatheProfile([
      [0, 0.004 * S], [rVial * 0.82, 0.004 * S], [rVial * 0.82, vialLen * 0.56], [0, vialLen * 0.56]
    ], 12);
    const capGeo = makeLatheProfile([
      [0, vialLen * 0.90], [rVial * 0.72, vialLen * 0.90], [rVial * 0.72, vialLen + 0.008 * S], [0, vialLen + 0.008 * S]
    ], 12);

    const vialGroup = new THREE.Group();
    vialGroup.name = 'saline_vial_group';
    vialGroup.position.set(0.072 * S, L.floorTopY + rVial, -0.008 * S);
    vialGroup.rotation.set(0, 0.52, -Math.PI * 0.5);
    animGroup.add(vialGroup);
    const vialBody = markNamedPart(makeMesh('vial_glass_body', vialGeo, matGlass, false));
    const vialLiq = makeMesh('vial_liquid_core', liquidGeo, matLiquid, false);
    const vialCap = makeMesh('vial_crimp_cap', capGeo, matPolymer);
    vialGroup.add(vialBody, vialLiq, vialCap);
    vialGeo.dispose(); liquidGeo.dispose(); capGeo.dispose();

    const swabTipGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    swabTipGeo.scale(1.6, 0.85, 0.85);
    for (const [si, sx, sz, rotY] of [[1, 0.036 * S, 0.016 * S, -0.42], [2, 0.044 * S, 0.025 * S, -0.35]]) {
      const stick = makeStrutBetween(`swab_stick_${si}`, [sx - 0.036 * S, L.floorTopY + 0.003 * S, sz - Math.sin(rotY) * 0.036 * S], [sx + 0.036 * S, L.floorTopY + 0.003 * S, sz + Math.sin(rotY) * 0.036 * S], 0.0016 * S, matSatin, { parent: animGroup, embed: 0.001 * S });
      const tip = makeMesh(`swab_tip_${si}`, swabTipGeo, matGauze);
      tip.position.set(sx + 0.037 * S, L.floorTopY + 0.0045 * S, sz + Math.sin(rotY) * 0.037 * S);
      tip.rotation.y = -rotY;
      animGroup.add(tip);
      void stick;
    }
    swabTipGeo.dispose();
  }

  if (hasDrainRack) {
    const rWire = 0.0042 * S;
    const rackY = L.rackLift;
    const rackLoopGeo = makeTaperedTube(sampleKidneyRing3D(44, rackY, 0.016 * S), rWire, 48, 8, { closed: true });
    const rackLoop = markNamedPart(makeMesh('rack_frame_loop', rackLoopGeo, matSatin));
    animGroup.add(rackLoop);
    rackLoopGeo.dispose();

    const rackFootPadGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.0075 * S, 0.007 * S], [0, 0.007 * S]], 10);
    const footAngles = [Math.PI * 0.22, Math.PI * 0.78, Math.PI * 1.24, Math.PI * 1.76];
    for (let fi = 0; fi < footAngles.length; fi++) {
      const [fx, fz] = evalKidney(footAngles[fi], 0.016 * S);
      makeStrutBetween(`rack_leg_${fi + 1}`, [fx, 0.004 * S, fz], [fx, rackY + 0.002 * S, fz], rWire * 0.95, matSatin, { parent: animGroup, embed: 0.003 * S });
      const pad = makeMesh(`rack_foot_pad_${fi + 1}`, rackFootPadGeo, matSilicone);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
    }
    rackFootPadGeo.dispose();

    for (const [ci, cx] of [[1, -L.halfLen * 0.42], [2, L.halfLen * 0.42]]) {
      makeStrutBetween(`rack_crossbar_${ci}`, [cx, rackY, -L.halfWid * 1.02], [cx, rackY, L.halfWid * 0.88], rWire * 0.85, matSatin, { parent: animGroup, embed: 0.004 * S });
    }

    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
      const th = sgn > 0 ? 0 : Math.PI;
      const [hx, hz] = evalKidney(th, 0.016 * S);
      const handlePts = [
        [hx, rackY, hz - 0.028 * S],
        [hx + sgn * 0.024 * S, rackY + 0.018 * S, hz - 0.022 * S],
        [hx + sgn * 0.024 * S, rackY + 0.018 * S, hz + 0.022 * S],
        [hx, rackY, hz + 0.028 * S]
      ];
      const hGeo = makeTaperedTube(handlePts, rWire * 0.92, 16, 8);
      const hMesh = makeMesh(`rack_handle_${tag}`, hGeo, matSteel);
      animGroup.add(hMesh);
      hGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.008 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.trayTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_kidney_tray',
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