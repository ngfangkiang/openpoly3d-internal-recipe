// Asset: retro_film_canister | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized 35mm reloadable film canister with hinged flip-cap, rotating spool, curved film leader, and optional storage tub.

export const meta = {
  id: 'retro_film_canister',
  name: 'Retro 35mm Film Canister',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collectible_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'camera', 'film', 'photography', 'canister', 'analog', 'darkroom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper film chamber for spool accessories or darkroom tokens',
    top_stack: 'Top center of the hinged flip-cap for stacking small props or canisters',
    slot_1: 'Side velvet light-trap lip anchor for film leader attachments or darkroom clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kodak_gold',
      options: ['kodak_gold', 'fuji_emerald', 'ilford_mono']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasFilmStrip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStorageCase: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic Gold 400 Roll',
      values: {
        colorway: 'kodak_gold',
        accentColor: '',
        canisterHeight: 0.72,
        hasFilmStrip: true,
        hasStorageCase: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Mono Canister',
      values: {
        colorway: 'ilford_mono',
        accentColor: '',
        canisterHeight: 0.56,
        hasFilmStrip: false,
        hasStorageCase: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Open Emerald Kit & Tub',
      values: {
        colorway: 'fuji_emerald',
        accentColor: '',
        canisterHeight: 0.92,
        hasFilmStrip: true,
        hasStorageCase: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Darkroom Safelight Open',
      values: {
        colorway: 'ilford_mono',
        accentColor: '#FF4D2E',
        canisterHeight: 0.76,
        hasFilmStrip: true,
        hasStorageCase: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Emerald Roll with Tub',
      values: {
        colorway: 'fuji_emerald',
        accentColor: '#00E5FF',
        canisterHeight: 0.64,
        hasFilmStrip: false,
        hasStorageCase: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'vintage_slr_camera',
    'darkroom_safelight_lamp',
    'photo_enlarger_stand',
    'retro_slide_projector'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kodak_gold', 'fuji_emerald', 'ilford_mono'], 'kodak_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.56, 0.92, 0.72);
  const hasFilmStrip = options.hasFilmStrip !== undefined ? Boolean(options.hasFilmStrip) : true;
  const hasStorageCase = options.hasStorageCase !== undefined ? Boolean(options.hasStorageCase) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasFilmStrip, hasStorageCase, openAmount, nightMode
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
    kodak_gold: {
      body: '#E8A825',
      stripe: '#C93B4B',
      bandDark: '#262A30',
      metal: '#353C45',
      brass: '#D4A24C',
      spool: '#2E333B',
      film: '#7C431E',
      glow: '#FF9E2C',
      isoText: 'ISO 400',
      brandText: 'GOLD 35'
    },
    fuji_emerald: {
      body: '#2F8F5B',
      stripe: '#E0483E',
      bandDark: '#1E2A26',
      metal: '#363E47',
      brass: '#C9B37A',
      spool: '#2A3038',
      film: '#6E3F24',
      glow: '#00E5FF',
      isoText: 'ISO 200',
      brandText: 'SUPERIA'
    },
    ilford_mono: {
      body: '#C8CFD8',
      stripe: '#C93B4B',
      bandDark: '#1F2329',
      metal: '#2D333B',
      brass: '#B8C4D0',
      spool: '#252930',
      film: '#4A4340',
      glow: '#FF4D2E',
      isoText: 'HP5 400',
      brandText: 'MONO 35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kodak_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const bodyH = canisterHeight * S;
  const rBody = 0.215 * S;
  const rimH = 0.052 * S;
  const rimOverhang = 0.014 * S;
  const wallThick = 0.028 * S;
  const cavityDepth = bodyH * 0.34;
  const cavityFloorY = bodyH - cavityDepth;
  const lidH = 0.088 * S;
  const lidHingeY = bodyH - 0.004 * S;
  const lidHingeZ = -(rBody + rimOverhang);
  const rSpool = 0.068 * S;
  const spoolH = cavityDepth + 0.036 * S;
  const lipWidthZ = 0.086 * S;
  const lipProtrudeX = 0.078 * S;
  const lipH = bodyH - rimH * 2.0 - 0.016 * S;
  const filmH = lipH * 0.84;
  const filmThick = 0.008 * S;
  const rTub = 0.165 * S;
  const tubH = bodyH * 0.92;
  const tubX = -(rBody + rimOverhang + rTub + 0.075 * S);
  const tubZ = -0.025 * S;

  const L = strictLayout({
    S, bodyH, rBody, rimH, rimOverhang, wallThick, cavityDepth, cavityFloorY,
    lidH, lidHingeY, lidHingeZ, rSpool, spoolH, lipWidthZ, lipProtrudeX, lipH,
    filmH, filmThick, rTub, tubH, tubX, tubZ
  });

  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.34,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_canister_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_canister_velvet', 'cloth_accent', {
    color: '#23262C',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSpool = makeMat('mat_canister_spool', 'secondary_trim', {
    color: pal.spool,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matFilm = makeMat('mat_canister_film', 'secondary_trim', {
    color: pal.film,
    roughness: 0.14,
    metalness: 0.10,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.12
  });
  const matSprocket = makeMat('mat_canister_sprocket', 'secondary_trim', {
    color: '#261C18',
    roughness: 0.55,
    metalness: 0.04
  });
  const matTubGlass = makeMat('mat_storage_tub_glass', 'glass_clear', {
    color: '#DCEAF4',
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matIndicator = makeMat('mat_darkroom_indicator', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kodak_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
    if (matByName.mat_canister_metal) matByName.mat_canister_metal.color.set(p.metal);
    if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
    if (matByName.mat_canister_spool) matByName.mat_canister_spool.color.set(p.spool);
    if (matByName.mat_canister_film) matByName.mat_canister_film.color.set(p.film);
    if (matByName.mat_darkroom_indicator) {
      matByName.mat_darkroom_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_darkroom_indicator, gHex, 0.18);
      setNightEmissive(matByName.mat_darkroom_indicator, gHex, 1.35);
    }
  });

  // 1. Primary Watertight Hollow Cylindrical Canister Body
  const rInner = L.rBody - L.wallThick;
  const bodyGeo = makeLatheProfile([
    [0, L.rimH * 0.45],
    [L.rBody - 0.008 * S, L.rimH * 0.45],
    [L.rBody, L.rimH],
    [L.rBody, L.bodyH - L.rimH],
    [L.rBody - 0.004 * S, L.bodyH - 0.006 * S],
    [rInner + 0.004 * S, L.bodyH - 0.006 * S],
    [rInner, L.bodyH - 0.018 * S],
    [rInner, L.cavityFloorY + 0.012 * S],
    [rInner - 0.012 * S, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], lodSeg(30, 18), null, 38);
  const bodyMesh = markNamedPart(makeMesh('canister_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Crimped Bottom & Top Steel End-Cap Collars
  const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBody + L.rimOverhang - 0.012 * S, 0],
    [L.rBody + L.rimOverhang, 0.012 * S],
    [L.rBody + L.rimOverhang, L.rimH - 0.008 * S],
    [L.rBody + 0.004 * S, L.rimH + 0.004 * S],
    [L.rBody - 0.014 * S, L.rimH + 0.004 * S],
    [0, L.rimH * 0.72]
  ], lodSeg(30, 18), null, 36));
  const botCapMesh = markNamedPart(makeMesh('canister_bottom_cap', botCapGeo, matMetal));
  animGroup.add(botCapMesh);
  botCapGeo.dispose();

  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rInner + 0.006 * S, L.bodyH - L.rimH - 0.002 * S],
    [L.rBody + 0.006 * S, L.bodyH - L.rimH - 0.002 * S],
    [L.rBody + L.rimOverhang, L.bodyH - L.rimH + 0.008 * S],
    [L.rBody + L.rimOverhang, L.bodyH - 0.008 * S],
    [L.rBody + 0.004 * S, L.bodyH],
    [rInner + 0.006 * S, L.bodyH],
    [rInner + 0.006 * S, L.bodyH - L.rimH - 0.002 * S]
  ], lodSeg(30, 18), null, 36));
  const topCollarMesh = markNamedPart(makeMesh('canister_top_collar', topCollarGeo, matMetal));
  animGroup.add(topCollarMesh);
  topCollarGeo.dispose();

  // Rear Crimped Vertical Seam Bead (back_34 detail)
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH - L.rimH * 2.0, 0.024 * S, 0.006 * S, 1, 2.5));
  const seamMesh = makeMesh('canister_seam_bead', seamGeo, matMetal);
  seamMesh.position.set(0, L.bodyH * 0.5, -(L.rBody - 0.002 * S));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // 2. Velvet Light-Trap Exit Lip Assembly (+X tangent)
  const lipCenterY = L.bodyH * 0.5;
  const lipHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lipProtrudeX + 0.045 * S, L.lipH, L.lipWidthZ, 0.012 * S, 2, 2.4
  ));
  const lipHousing = markNamedPart(makeMesh('light_trap_housing', lipHousingGeo, matMetal));
  lipHousing.position.set(L.rBody + L.lipProtrudeX * 0.5 - 0.018 * S, lipCenterY, 0);
  animGroup.add(lipHousing);
  lipHousingGeo.dispose();

  const feltGeo = makeRoundedBox(0.026 * S, L.lipH - 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.3);
  for (const [fTag, fz] of [['front', 0.020 * S], ['back', -0.020 * S]]) {
    const felt = makeMesh(`light_trap_felt_${fTag}`, feltGeo, matVelvet);
    felt.position.set(L.rBody + L.lipProtrudeX - 0.004 * S, lipCenterY, fz);
    animGroup.add(felt);
  }
  feltGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lipProtrudeX + 0.032 * S, 0.024 * S, L.lipWidthZ + 0.016 * S, 0.006 * S, 1, 2.6));
  for (const [cTag, cy] of [['top', lipCenterY + L.lipH * 0.5 - 0.006 * S], ['bot', lipCenterY - L.lipH * 0.5 + 0.006 * S]]) {
    const clampMesh = makeMesh(`light_trap_clamp_${cTag}`, clampGeo, matBrass);
    clampMesh.position.set(L.rBody + L.lipProtrudeX * 0.5 - 0.012 * S, cy, 0);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  let rIdx = 1;
  for (const ry of [lipCenterY + L.lipH * 0.32, lipCenterY - L.lipH * 0.32]) {
    for (const rz of [-L.lipWidthZ * 0.5 - 0.002 * S, L.lipWidthZ * 0.5 + 0.002 * S]) {
      const rv = makeMesh(`light_trap_rivet_${rIdx++}`, rivetGeo, matBrass);
      rv.position.set(L.rBody + L.lipProtrudeX * 0.52, ry, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 3. Central Winding Spool Assembly (Rotating Spool Pivot inside Cavity)
  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, L.cavityFloorY + 0.004 * S, 0], {
    role: 'spool_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const spoolCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rSpool * 1.18, 0],
    [L.rSpool * 1.18, 0.028 * S],
    [L.rSpool, 0.034 * S],
    [L.rSpool, L.spoolH - 0.024 * S],
    [L.rSpool * 0.86, L.spoolH],
    [L.rSpool * 0.52, L.spoolH],
    [L.rSpool * 0.52, L.spoolH - 0.032 * S],
    [0, L.spoolH - 0.032 * S]
  ], lodSeg(22, 14), null, 34);
  const spoolCore = markNamedPart(makeMesh('spool_core', spoolCoreGeo, matSpool));
  spoolPivot.add(spoolCore);
  spoolCoreGeo.dispose();

  const spoolFlangeGeo = makeLatheProfile([
    [L.rSpool * 0.92, 0],
    [rInner - 0.024 * S, 0],
    [rInner - 0.024 * S, 0.018 * S],
    [L.rSpool * 0.92, 0.018 * S],
    [L.rSpool * 0.92, 0]
  ], lodSeg(24, 14), null, 36);
  const spoolFlange = makeMesh('spool_flange_top', spoolFlangeGeo, matSpool);
  spoolFlange.position.set(0, L.cavityDepth * 0.68, 0);
  spoolPivot.add(spoolFlange);
  spoolFlangeGeo.dispose();

  const keyBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpool * 1.32, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const keyBar = makeMesh('spool_keyway_bar', keyBarGeo, matBrass);
  keyBar.position.set(0, L.spoolH - 0.014 * S, 0);
  spoolPivot.add(keyBar);
  keyBarGeo.dispose();

  const filmCoilGeo = makeLatheProfile([
    [L.rSpool * 1.05, 0.010 * S],
    [rInner - 0.030 * S, 0.010 * S],
    [rInner - 0.030 * S, L.cavityDepth * 0.64],
    [L.rSpool * 1.05, L.cavityDepth * 0.64],
    [L.rSpool * 1.05, 0.010 * S]
  ], lodSeg(24, 14), null, 36);
  const filmCoil = makeMesh('spool_film_coil', filmCoilGeo, matFilm);
  spoolPivot.add(filmCoil);
  filmCoilGeo.dispose();

  // 4. Rear Hinge Knuckle & Hinged Flip-Top Cap (lid_pivot at upper-rear rim)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const hingeBase = makeMesh('hinge_knuckle_base', hingeBaseGeo, matMetal);
  hingeBase.position.set(0, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.132 * S, 10);
  const hingePin = makeMesh('hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLidOuter = L.rBody + L.rimOverhang + 0.008 * S;
  const lidCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH * 0.56],
    [rInner - 0.004 * S, L.lidH * 0.56],
    [rInner - 0.004 * S, 0.006 * S],
    [rLidOuter, 0.006 * S],
    [rLidOuter, L.lidH * 0.72],
    [rLidOuter - 0.016 * S, L.lidH],
    [L.rBody * 0.78, L.lidH],
    [L.rBody * 0.72, L.lidH + 0.014 * S],
    [0, L.lidH + 0.014 * S]
  ], lodSeg(30, 18), null, 34));
  const lidCapMesh = markNamedPart(makeMesh('lid_cap_shell', lidCapGeo, matMetal));
  lidCapMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const knurlRingGeo = makeLatheProfile([
    [rLidOuter - 0.002 * S, 0.018 * S],
    [rLidOuter + 0.009 * S, 0.024 * S],
    [rLidOuter + 0.009 * S, L.lidH * 0.62],
    [rLidOuter - 0.002 * S, L.lidH * 0.68],
    [rLidOuter - 0.002 * S, 0.018 * S]
  ], lodSeg(26, 16), null, 36);
  const knurlRing = makeMesh('lid_knurl_ring', knurlRingGeo, matSpool);
  knurlRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(knurlRing);
  knurlRingGeo.dispose();

  // High-contrast Front Brass Thumb-Latch & Darkroom Indicator Jewel (Focal Affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.036 * S, -0.046 * S], [0, -0.062 * S], [-0.036 * S, -0.046 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('lid_latch_tab', latchGeo, matBrass));
  latchMesh.position.set(0, 0.022 * S, lidCenterZ + rLidOuter + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const bezelGeo = new THREE.CylinderGeometry(0.022 * S, 0.025 * S, 0.016 * S, 12);
  const bezelMesh = makeMesh('lid_indicator_bezel', bezelGeo, matMetal);
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, 0.018 * S, lidCenterZ + rLidOuter + 0.020 * S);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('lid_indicator_jewel', jewelGeo, matIndicator, false));
  jewelMesh.position.set(0, 0.018 * S, lidCenterZ + rLidOuter + 0.028 * S);
  lidOffset.add(jewelMesh);
  jewelGeo.dispose();

  // 5. Optional Curved 35mm Celluloid Film Leader Strip (structure knob: hasFilmStrip)
  if (hasFilmStrip) {
    const startX = L.rBody + L.lipProtrudeX - 0.026 * S;
    const stripPts = [
      [startX, lipCenterY, 0.0],
      [startX + 0.085 * S, lipCenterY, 0.014 * S],
      [startX + 0.165 * S, lipCenterY, 0.056 * S],
      [startX + 0.228 * S, lipCenterY, 0.125 * S],
      [startX + 0.268 * S, lipCenterY, 0.205 * S],
      [startX + 0.285 * S, lipCenterY, 0.275 * S]
    ];
    const filmStripGeo = makeLoftSurface(stripPts, [
      { t: 0.0, profile: 'rect', scaleX: L.filmH * 0.5, scaleY: L.filmThick * 0.5 },
      { t: 0.45, profile: 'rect', scaleX: L.filmH * 0.5, scaleY: L.filmThick * 0.5 },
      { t: 0.72, profile: 'rect', scaleX: L.filmH * 0.48, scaleY: L.filmThick * 0.5 },
      { t: 0.86, profile: 'rect', scaleX: L.filmH * 0.30, scaleY: L.filmThick * 0.48 },
      { t: 1.0, profile: 'rect', scaleX: L.filmH * 0.24, scaleY: L.filmThick * 0.45 }
    ], {
      tubularSeg: lodSeg(22, 12),
      radialSeg: 4,
      normalHint: [0, 1, 0],
      binormalHint: [0, 0, 1]
    });
    const filmStripMesh = markNamedPart(makeMesh('film_leader_strip', filmStripGeo, matFilm));
    animGroup.add(filmStripMesh);
    filmStripGeo.dispose();

    // Sprocket Perforation Notches & Frame Divider Bars along the Film Curve
    const sprocketGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.filmThick + 0.005 * S, 0.003 * S, 1, 2.2);
    const frameBarGeo = makeRoundedBox(0.010 * S, L.filmH * 0.64, L.filmThick + 0.004 * S, 0.002 * S, 1, 2.2);
    const sampleCount = 7;
    for (let i = 1; i <= sampleCount; i++) {
      const u = i / (sampleCount + 1.5);
      const segF = u * (stripPts.length - 1);
      const idx = Math.min(Math.floor(segF), stripPts.length - 2);
      const frac = segF - idx;
      const p0 = stripPts[idx];
      const p1 = stripPts[idx + 1];
      const cx = p0[0] + (p1[0] - p0[0]) * frac;
      const cz = p0[2] + (p1[2] - p0[2]) * frac;
      const yaw = -Math.atan2(p1[2] - p0[2], p1[0] - p0[0]);
      const halfH = u > 0.76 ? L.filmH * 0.26 : L.filmH * 0.42;

      const spTop = makeMesh(`film_sprocket_t_${i}`, sprocketGeo, matSprocket, false);
      spTop.position.set(cx, lipCenterY + halfH, cz);
      spTop.rotation.y = yaw;
      animGroup.add(spTop);

      const spBot = makeMesh(`film_sprocket_b_${i}`, sprocketGeo, matSprocket, false);
      spBot.position.set(cx, lipCenterY - halfH, cz);
      spBot.rotation.y = yaw;
      animGroup.add(spBot);

      if (i === 2 || i === 5) {
        const fBar = makeMesh(`film_frame_bar_${i}`, frameBarGeo, matSprocket, false);
        fBar.position.set(cx, lipCenterY, cz);
        fBar.rotation.y = yaw;
        animGroup.add(fBar);
      }
    }
    sprocketGeo.dispose();
    frameBarGeo.dispose();
  }

  // 6. Optional Companion Translucent Protective Storage Tub (structure knob: hasStorageCase)
  if (hasStorageCase) {
    const tubBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rTub - 0.012 * S, 0],
      [L.rTub, 0.014 * S],
      [L.rTub, L.tubH - 0.068 * S],
      [L.rTub - 0.010 * S, L.tubH - 0.058 * S],
      [L.rTub - 0.022 * S, L.tubH - 0.058 * S],
      [L.rTub - 0.022 * S, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(26, 16), null, 36);
    const tubBody = markNamedPart(makeMesh('storage_tub_body', tubBodyGeo, matTubGlass));
    tubBody.position.set(L.tubX, 0, L.tubZ);
    animGroup.add(tubBody);
    tubBodyGeo.dispose();

    const tubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.tubH - 0.052 * S],
      [L.rTub - 0.012 * S, L.tubH - 0.052 * S],
      [L.rTub - 0.012 * S, L.tubH - 0.072 * S],
      [L.rTub + 0.016 * S, L.tubH - 0.072 * S],
      [L.rTub + 0.016 * S, L.tubH - 0.012 * S],
      [L.rTub + 0.002 * S, L.tubH],
      [0, L.tubH]
    ], lodSeg(26, 16), null, 34));
    const tubCap = markNamedPart(makeMesh('storage_tub_cap', tubCapGeo, matSpool));
    tubCap.position.set(L.tubX, 0, L.tubZ);
    animGroup.add(tubCap);
    tubCapGeo.dispose();

    const ribGeo = makeRoundedBox(0.012 * S, 0.052 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const rib = makeMesh(`storage_tub_rib_${k + 1}`, ribGeo, matSpool, false);
      rib.position.set(
        L.tubX + Math.cos(ang) * (L.rTub + 0.016 * S),
        L.tubH - 0.042 * S,
        L.tubZ + Math.sin(ang) * (L.rTub + 0.016 * S)
      );
      rib.rotation.y = -ang;
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 7. High-Resolution Procedural Decals (Front Label, Back DX Code, Top Cap Medallion)
  const matFrontLabel = makeCanvasDecal('mat_canister_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.bandDark;
    ctx2d.fillRect(0, 0, w, Math.round(h * 0.24));
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, Math.round(h * 0.24), w, Math.round(h * 0.12));
    ctx2d.fillStyle = pal.bandDark;
    ctx2d.fillRect(0, Math.round(h * 0.80), w, Math.round(h * 0.20));

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brandText, w * 0.5, h * 0.13, w * 0.86);

    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = '900 72px sans-serif';
    ctx2d.fillText(pal.isoText, w * 0.5, h * 0.55, w * 0.88);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('36 EXP  •  35MM DX', w * 0.5, h * 0.90, w * 0.88);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('canister_front_label', bodyMesh, matFrontLabel, [L.rBody * 1.48, L.lipH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matDxCode = makeCanvasDecal('mat_canister_dx_code', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const padPattern = [
      [1, 1, 0, 1, 0, 1],
      [1, 0, 1, 1, 1, 0]
    ];
    const padW = (w - 48) / 6;
    const padH = (h * 0.56 - 24) / 2;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 6; c++) {
        ctx2d.fillStyle = padPattern[r][c] ? '#D2DCE6' : '#2C323B';
        ctx2d.fillRect(24 + c * padW + 4, 24 + r * padH + 4, padW - 8, padH - 8);
      }
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DX-N 400 / 36', w * 0.5, h * 0.80, w * 0.84);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.45 });

  mountSurfaceDecal('canister_dx_code', bodyMesh, matDxCode, [L.rBody * 0.96, L.lipH * 0.62], {
    face: '-z',
    offsetUV: [0.065 * S, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matTopMedallion = makeCanvasDecal('mat_lid_top_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bandDark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('35MM', w * 0.5, h * 0.44, w * 0.56);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(pal.isoText, w * 0.5, h * 0.62, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });

  const medallionDiam = L.rBody * 1.32;
  mountSurfaceDecal('lid_top_medallion', lidCapMesh, matTopMedallion, [medallionDiam, medallionDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody + L.lipProtrudeX + 0.012 * S, lipCenterY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_canister_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidCapMesh, {
    name: 'col_canister_lid',
    type: 'box',
    parentNode: lidOffset,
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