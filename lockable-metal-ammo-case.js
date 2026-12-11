// Asset: lockable_metal_ammo_case | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy stamped-steel military ammo case with hollow cavity, brass cartridge tray, hinged lid & padlock.

export const meta = {
  id: 'lockable_metal_ammo_case',
  name: 'Lockable Metal Ammo Case',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'lockable_hardware', 'loot_source', 'customizable_colorway'],
  sceneTags: ['ammo', 'case', 'metal', 'military', 'tactical', 'lockable', 'crate', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow ammo bay for cartridges, magazines, or tactical pickups',
    slot_1: 'Front lock hasp anchor for padlocks, security tags, or status beacons',
    top_stack: 'Top center of closed lid for stacking additional ammo cases or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'tactical_slate', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.76,
      step: 0.02
    },
    hasAmmoTray: {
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
      label: 'Olive Drab .50 Cal Case',
      values: { colorway: 'olive_drab', accentColor: '', caseWidth: 0.56, hasAmmoTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tactical Can',
      values: { colorway: 'tactical_slate', accentColor: '', caseWidth: 0.42, hasAmmoTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Desert Ordnance Box',
      values: { colorway: 'desert_sand', accentColor: '', caseWidth: 0.74, hasAmmoTray: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Ops Vault',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', caseWidth: 0.60, hasAmmoTray: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Case',
      values: { colorway: 'desert_sand', accentColor: '#FF9E2C', caseWidth: 0.68, hasAmmoTray: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'heavy_brass_padlock',
    'tactical_grenade_crate',
    'portable_field_radio',
    'military_fuel_jerrycan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'tactical_slate', 'desert_sand'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.42, 0.76, 0.56);
  const hasAmmoTray = options.hasAmmoTray !== undefined ? Boolean(options.hasAmmoTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasAmmoTray, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      body: '#4B5940',
      lid: '#44523A',
      steel: '#363D45',
      rubber: '#25292E',
      brass: '#D4A24C',
      copper: '#B86A3B',
      led: '#3FB950',
      stencil: '#E8C547'
    },
    tactical_slate: {
      body: '#3D4652',
      lid: '#343C47',
      steel: '#2A3038',
      rubber: '#1F2329',
      brass: '#C99B48',
      copper: '#B86A3B',
      led: '#00E5FF',
      stencil: '#DCE4EE'
    },
    desert_sand: {
      body: '#B89E72',
      lid: '#AC9267',
      steel: '#46413A',
      rubber: '#2B2825',
      brass: '#D8A648',
      copper: '#B5673A',
      led: '#FF9E2C',
      stencil: '#2B2620'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = caseWidth * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.30 * S;
  const footH = 0.020 * S;
  const wallT = 0.026 * S;
  const cavityDepth = bodyH * 0.78;
  const lidW = bodyW + 0.016 * S;
  const lidH = 0.064 * S;
  const lidD = bodyD + 0.016 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const innerW = bodyW - wallT * 2.0 - 0.016 * S;
  const innerD = bodyD - wallT * 2.0 - 0.016 * S;
  const cavityFloorY = footH + bodyH - cavityDepth;
  const rHinge = 0.012 * S;
  const rValve = 0.022 * S;
  const rCartridge = 0.013 * S;
  const rShackle = 0.0065 * S;
  const rRivet = 0.0065 * S;
  const smooth = clamp(roleProfile.smoothness, 2.3, 2.75, 2.55);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallT, cavityDepth,
    lidW, lidH, lidD, lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    rHinge, rValve, rCartridge, rShackle, rRivet, smooth
  });

  const matBody = makeMat('mat_case_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.34,
    hdrMetalness: 0.58,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matLid = makeMat('mat_case_lid', 'primary_surface', {
    color: pal.lid,
    roughness: 0.46,
    metalness: 0.36,
    hdrMetalness: 0.60,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_case_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_case_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_lock_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.body);
    if (matByName.mat_case_lid) matByName.mat_case_lid.color.set(p.lid);
    if (matByName.mat_case_steel) matByName.mat_case_steel.color.set(p.steel);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_copper) matByName.mat_case_copper.color.set(p.copper);
    if (matByName.mat_lock_led) {
      matByName.mat_lock_led.color.set(gHex);
      setDayEmissive(matByName.mat_lock_led, gHex, 0.18);
      setNightEmissive(matByName.mat_lock_led, gHex, 1.45);
    }
  });

  // Primary hollow steel body
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.011 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('ammo_case_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Four rubberized floor feet + corner armor bumpers + rivets
  const footGeo = makeRoundedBox(0.072 * S, L.footH, 0.064 * S, 0.008 * S, 2, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.022 * S, 0.036 * S, 0.008 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.046 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matSteel);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(bumper);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`corner_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matSteel);
        rivet.position.set(
          sx * (L.bodyW * 0.5 - 0.004 * S),
          L.footH + L.bodyH * ry,
          sz * (L.bodyD * 0.5 + 0.010 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Horizontal front/rear embossed stiffening ribs + side stiffening ribs & carry bails
  const fbRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.095 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, L.smooth));
  const frontBotRib = makeMesh('case_front_rib_bot', fbRibGeo, matBody);
  frontBotRib.position.set(0, L.footH + 0.044 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontBotRib);

  for (const [ri, ry] of [[1, 0.30], [2, 0.70]]) {
    const rearRib = makeMesh(`case_rear_rib_${ri}`, fbRibGeo, matBody);
    rearRib.position.set(0, L.footH + L.bodyH * ry, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(rearRib);
  }
  fbRibGeo.dispose();

  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.042 * S, 0.11 * S, 0.005 * S, 1, L.smooth));
  const sideBailGeo = makeTaperedTube(
    [[0, 0, -0.042 * S], [0.022 * S, -0.010 * S, -0.036 * S], [0.024 * S, -0.016 * S, 0], [0.022 * S, -0.010 * S, 0.036 * S], [0, 0, 0.042 * S]],
    0.0065 * S, 12, 8
  );
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, L.bodyD - 0.095 * S, 0.005 * S, 1, L.smooth));

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const sideRib = makeMesh(`case_side_rib_${sTag}`, sideRibGeo, matBody);
    sideRib.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.28, 0);
    animGroup.add(sideRib);

    const sideBracket = makeMesh(`side_bail_bracket_${sTag}`, sideBracketGeo, matSteel);
    sideBracket.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.66, 0);
    animGroup.add(sideBracket);

    const bail = makeMesh(`side_bail_bar_${sTag}`, sideBailGeo, matSteel);
    bail.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.footH + L.bodyH * 0.64, 0);
    if (sx < 0) bail.rotation.y = Math.PI;
    animGroup.add(bail);
  }
  sideBracketGeo.dispose();
  sideBailGeo.dispose();
  sideRibGeo.dispose();

  // Back-3/4 hardware: twin heavy hinge barrels, hinge pin, pressure-relief valve & serial plate
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, L.smooth));
  for (const [hi, hx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hi}`, hingeBarrelGeo, matSteel);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(barrel);

    const strap = makeMesh(`rear_hinge_strap_${hi}`, hingeStrapGeo, matSteel);
    strap.position.set(hx, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0], [L.rValve, 0], [L.rValve, 0.010 * S],
    [L.rValve * 0.72, 0.016 * S], [L.rValve * 0.65, 0.022 * S], [0, 0.022 * S]
  ], 12);
  valveGeo.rotateX(-Math.PI * 0.5);
  const rearValve = markNamedPart(makeMesh('rear_pressure_valve', valveGeo, matBrass));
  rearValve.position.set(-L.bodyW * 0.22, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearValve);
  valveGeo.dispose();

  const serialPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, L.smooth));
  const serialPlate = makeMesh('rear_serial_plate', serialPlateGeo, matSteel);
  serialPlate.position.set(L.bodyW * 0.16, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(serialPlate);
  serialPlateGeo.dispose();

  // Front lock housing, security LED indicator, lock staple & heavy brass padlock
  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.022 * S, 0.006 * S, 2, L.smooth));
  const lockHousing = markNamedPart(makeMesh('front_lock_housing', lockHousingGeo, matSteel));
  lockHousing.position.set(0, L.lidHingeY - 0.058 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, L.smooth);
  const ledBezel = makeMesh('lock_led_bezel', ledBezelGeo, matRubber);
  ledBezel.position.set(0.030 * S, L.lidHingeY - 0.028 * S, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('lock_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0.030 * S, L.lidHingeY - 0.028 * S, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const stapleGeo = makeTaperedTube(
    [[-0.014 * S, 0, 0], [-0.014 * S, 0, 0.026 * S], [0.014 * S, 0, 0.026 * S], [0.014 * S, 0, 0]],
    0.0055 * S, 10, 8
  );
  const lockStaple = makeMesh('front_lock_staple', stapleGeo, matSteel);
  lockStaple.position.set(0, L.lidHingeY - 0.068 * S, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(lockStaple);
  stapleGeo.dispose();

  // Padlock mounted on front staple below the lid seam so lid sweep never clips it
  const padlockPivot = markNamedPart(mountPivotAtLocal('padlock_pivot', animGroup, [0, L.lidHingeY - 0.070 * S, L.bodyD * 0.5 + 0.038 * S], {
    role: 'padlock_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 20], z: [-25, 25] }
  }));
  const padlockOffset = makeOffsetGroup(padlockPivot, 'padlock_offset', {
    rot: [-openAmount * 0.25, 0, openAmount * 0.22]
  });

  const shackleGeo = makeTaperedTube([
    [-0.016 * S, -0.028 * S, 0],
    [-0.016 * S, 0.002 * S, 0],
    [-0.010 * S, 0.014 * S, 0],
    [0.010 * S, 0.014 * S, 0],
    [0.016 * S, 0.002 * S, 0],
    [0.016 * S, -0.028 * S, 0]
  ], L.rShackle, 14, 8);
  const padlockShackle = makeMesh('padlock_shackle', shackleGeo, matSteel);
  padlockOffset.add(padlockShackle);
  shackleGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.024 * S, 0.007 * S, 2, L.smooth));
  const padlockBody = markNamedPart(makeMesh('padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(0, -0.048 * S, 0);
  padlockOffset.add(padlockBody);
  padlockBodyGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const keyhole = makeMesh('padlock_keyhole', keyholeGeo, matRubber);
  keyhole.position.set(0, -0.052 * S, 0.011 * S);
  padlockOffset.add(keyhole);
  keyholeGeo.dispose();

  // Front military stencil decal (explicit maxWidth on all fillText)
  const matFrontDecal = makeCanvasDecal('mat_case_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.fillRect(24, 24, 34, h - 48);
    ctx2d.fillRect(w - 58, 24, 34, h - 48);
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO · M2A1', w * 0.5, h * 0.36, w - 150);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LOCKED · DO NOT DROP', w * 0.5, h * 0.68, w - 150);
  }, { width: 512, height: 192, roughness: 0.58, metalness: 0.12 });

  mountSurfaceDecal('case_front_stencil', bodyMesh, matFrontDecal, [L.bodyW * 0.52, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior foam tray & sculpted brass cartridges (structural knob: hasAmmoTray)
  if (hasAmmoTray) {
    const foamGeo = makeRoundedBox(L.innerW, 0.036 * S, L.innerD, 0.006 * S, 1, 2.2);
    const foamBase = markNamedPart(makeMesh('interior_foam_tray', foamGeo, matRubber));
    foamBase.position.set(0, L.cavityFloorY + 0.018 * S, 0);
    animGroup.add(foamBase);
    foamGeo.dispose();

    const divGeo = makeRoundedBox(0.012 * S, 0.095 * S, L.innerD - 0.012 * S, 0.003 * S, 1, 2.2);
    const divCount = L.bodyW > 0.62 * S ? 2 : 1;
    for (let di = 0; di < divCount; di++) {
      const dx = divCount === 2 ? (di === 0 ? -L.innerW * 0.17 : L.innerW * 0.17) : 0;
      const divider = makeMesh(`interior_divider_${di + 1}`, divGeo, matRubber);
      divider.position.set(dx, L.cavityFloorY + 0.068 * S, 0);
      animGroup.add(divider);
    }
    divGeo.dispose();

    // Closed watertight brass casing + copper bullet tip via makeLatheProfile
    const casingGeo = makeLatheProfile([
      [0, 0],
      [L.rCartridge * 1.04, 0],
      [L.rCartridge * 1.04, 0.008 * S],
      [L.rCartridge * 0.88, 0.012 * S],
      [L.rCartridge, 0.016 * S],
      [L.rCartridge * 0.96, 0.088 * S],
      [L.rCartridge * 0.68, 0.104 * S],
      [L.rCartridge * 0.66, 0.118 * S],
      [0, 0.118 * S]
    ], 10);
    const bulletGeo = makeLatheProfile([
      [0, 0.114 * S],
      [L.rCartridge * 0.64, 0.114 * S],
      [L.rCartridge * 0.56, 0.132 * S],
      [L.rCartridge * 0.30, 0.150 * S],
      [0, 0.160 * S]
    ], 10);

    const cols = Math.max(4, Math.min(8, Math.floor((L.innerW - 0.04 * S) / (L.rCartridge * 3.1))));
    const rows = 3;
    const xSpan = L.innerW - 0.072 * S;
    const zSpan = L.innerD - 0.068 * S;
    let roundIdx = 0;
    for (let r = 0; r < rows; r++) {
      const rz = rows > 1 ? -zSpan * 0.5 + (r / (rows - 1)) * zSpan : 0;
      for (let c = 0; c < cols; c++) {
        const rx = cols > 1 ? -xSpan * 0.5 + (c / (cols - 1)) * xSpan : 0;
        if (divCount === 1 && Math.abs(rx) < 0.020 * S) continue;
        if (divCount === 2 && (Math.abs(rx + L.innerW * 0.17) < 0.020 * S || Math.abs(rx - L.innerW * 0.17) < 0.020 * S)) continue;
        roundIdx++;
        const casing = makeMesh(`ammo_casing_${roundIdx}`, casingGeo, matBrass);
        casing.position.set(rx, L.cavityFloorY + 0.032 * S, rz);
        animGroup.add(casing);

        const tip = makeMesh(`ammo_bullet_${roundIdx}`, bulletGeo, matCopper);
        tip.position.set(rx, L.cavityFloorY + 0.032 * S, rz);
        animGroup.add(tip);
      }
    }
    casingGeo.dispose();
    bulletGeo.dispose();
  }

  // Articulated hinged lid (Zeroed Rest Pose; preview openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.030 * S, L.lidH * 0.52, 0.009 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('ammo_case_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Weatherproof rubber gasket along inner lid lip
  const gasketGeo = makeRecessedPanel(L.bodyW - 0.010 * S, 0.012 * S, L.bodyD - 0.010 * S, 0.016 * S, 0.010 * S, 0.002 * S, { upAxis: '-y' });
  const gasketMesh = makeMesh('lid_weather_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.006 * S, L.bodyD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Top-down detail: raised stiffening ribs & 4 corner stacking lugs
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, L.smooth));
  for (const [ti, tz] of [[1, L.bodyD * 0.24], [2, L.bodyD * 0.76]]) {
    const rib = makeMesh(`lid_top_rib_${ti}`, topRibGeo, matLid);
    rib.position.set(0, L.lidH + 0.004 * S, tz);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const stackLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lug = makeMesh(`lid_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackLugGeo, matSteel);
      lug.position.set(
        sx * (L.lidW * 0.5 - 0.042 * S),
        L.lidH + 0.007 * S,
        sz > 0 ? L.bodyD - 0.036 * S : 0.036 * S
      );
      lidOffset.add(lug);
    }
  }
  stackLugGeo.dispose();

  // Top folding carry handle assembly
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.034 * S, 0.004 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const hBracket = makeMesh(`lid_handle_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matSteel);
    hBracket.position.set(sx * 0.082 * S, L.lidH + 0.010 * S, L.bodyD * 0.5);
    lidOffset.add(hBracket);
  }
  handleBracketGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, L.lidH + 0.018 * S, L.bodyD * 0.5], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 90] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [0.18, 0, 0] });

  const handleBarGeo = makeTaperedTube([
    [-0.082 * S, 0, 0],
    [-0.074 * S, 0.038 * S, 0],
    [-0.052 * S, 0.046 * S, 0],
    [0.052 * S, 0.046 * S, 0],
    [0.074 * S, 0.038 * S, 0],
    [0.082 * S, 0, 0]
  ], 0.007 * S, 16, 8);
  const handleBar = makeMesh('lid_handle_bar', handleBarGeo, matSteel);
  handleOffset.add(handleBar);
  handleBarGeo.dispose();

  const handleGripGeo = makeRoundedBox(0.096 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.2);
  const handleGrip = markNamedPart(makeMesh('lid_handle_grip', handleGripGeo, matRubber));
  handleGrip.position.set(0, 0.046 * S, 0);
  handleOffset.add(handleGrip);
  handleGripGeo.dispose();

  // Articulated front toggle clamp latch on lid front rim
  const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', lidOffset, [0, 0.024 * S, L.bodyD + 0.012 * S], {
    role: 'front_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [-openAmount * 0.95, 0, 0] });

  const latchLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.014 * S], [0.032 * S, 0.014 * S], [0.026 * S, -0.056 * S], [-0.026 * S, -0.056 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchLever = markNamedPart(makeMesh('lid_front_latch', latchLeverGeo, matSteel));
  latchLever.position.set(0, 0, 0.006 * S);
  latchOffset.add(latchLever);
  latchLeverGeo.dispose();

  // Top lid stencil decal (explicit maxWidth on all fillText)
  const matTopDecal = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAL .50 · BALL M33', w * 0.5, h * 0.34, w - 48);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LOT LC-042 · WATERPROOF', w * 0.5, h * 0.70, w - 48);
  }, { width: 512, height: 128, roughness: 0.58, metalness: 0.12 });

  mountSurfaceDecal('lid_top_stencil', lidMesh, matTopDecal, [L.lidW * 0.54, 0.052 * S], {
    face: '+y',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Strongly-bound hardware sockets
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.lidHingeY - 0.070 * S, L.bodyD * 0.5 + 0.038 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Low-poly analytical colliders
  addAutoCollider(animGroup, {
    name: 'col_ammo_case_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_ammo_case_lid',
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