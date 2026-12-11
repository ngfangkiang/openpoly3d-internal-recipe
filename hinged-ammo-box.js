// Asset: hinged_ammo_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Heavy stamped-steel hinged ammo box with hollow cavity, belted brass rounds, and toggle latch.

export const meta = {
  id: 'hinged_ammo_box',
  name: 'Hinged Ammo Box',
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
  affordances: ['placeable_floor', 'openable_container', 'ammo_resupply', 'customizable_colorway'],
  sceneTags: ['ammo', 'military', 'crate', 'tactical', 'box', 'industrial', 'supply', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ammo box cavity for loose magazines, shells, or supply pickups',
    top_stack: 'Top center of closed lid for stacking additional ammo cans or tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    hasAmmoBelt: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab .50 Cal Can',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.58, hasAmmoBelt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Utility Can',
      values: { colorway: 'tactical_slate', accentColor: '', boxWidth: 0.44, hasAmmoBelt: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Field Resupply Crate',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.76, hasAmmoBelt: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Tracer Case',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', boxWidth: 0.62, hasAmmoBelt: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Ordnance Box',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boxWidth: 0.72, hasAmmoBelt: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'heavy_brass_cartridge',
    'tactical_supply_crate',
    'field_radio_pack',
    'hazard_fuel_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'tactical_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.78, 0.58);
  const hasAmmoBelt = options.hasAmmoBelt !== undefined ? Boolean(options.hasAmmoBelt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasAmmoBelt, openAmount, nightMode, scale: scaleVal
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
    olive_drab:     { body: '#4E5D42', trim: '#2A3036', steel: '#9BA6B2', brass: '#D9A74A', copper: '#C46D45', foam: '#23272D', beacon: '#FF9E2C', stencil: '#F2C94C' },
    desert_tan:     { body: '#B49B6E', trim: '#3D352B', steel: '#8E97A0', brass: '#E2B44F', copper: '#C96F44', foam: '#2B2824', beacon: '#FF6B35', stencil: '#2B251D' },
    tactical_slate: { body: '#444C58', trim: '#22272E', steel: '#B0BCC8', brass: '#D4A24C', copper: '#C06A42', foam: '#1D2127', beacon: '#00E5FF', stencil: '#E6EDF3' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.36 * S;
  const footH = 0.022 * S;
  const wallThick = 0.032 * S;
  const lidH = 0.088 * S;
  const lidOverhang = 0.018 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothVal = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, lidOverhang, lidHingeY, lidHingeZ, smoothVal
  });

  const matBody = makeMat('mat_ammo_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_ammo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_ammo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFoam = makeMat('mat_ammo_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
  });
  const matBeacon = makeMat('mat_ammo_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ammo_body) matByName.mat_ammo_body.color.set(p.body);
    if (matByName.mat_ammo_trim) matByName.mat_ammo_trim.color.set(p.trim);
    if (matByName.mat_ammo_steel) matByName.mat_ammo_steel.color.set(p.steel);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_copper) matByName.mat_ammo_copper.color.set(p.copper);
    if (matByName.mat_ammo_foam) matByName.mat_ammo_foam.color.set(p.foam);
    if (matByName.mat_ammo_beacon) {
      matByName.mat_ammo_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ammo_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_ammo_beacon, bHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('ammo_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, L.baseD - 0.04 * S, 0.009 * S, 2, L.smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.baseH - 0.02 * S, 0.042 * S, 0.009 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const skid = makeMesh(`ammo_skid_${tagX}`, skidGeo, matTrim);
    skid.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const bumper = makeMesh(`ammo_corner_${tagX}_${tagZ}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(bumper);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`ammo_rivet_${tagX}_${tagZ}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.011 * S));
        animGroup.add(rivet);
      }
    }

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.baseH * 0.56, 0.026 * S, 0.006 * S, 2, L.smoothVal));
    for (const [ri, rz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const sRib = makeMesh(`ammo_side_rib_${tagX}_${ri}`, sideRibGeo, matBody);
      sRib.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.46, rz);
      animGroup.add(sRib);
    }
    sideRibGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.135 * S, 0.006 * S, 2, L.smoothVal));
    const bracket = makeMesh(`ammo_side_bracket_${tagX}`, bracketGeo, matTrim);
    bracket.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.74, 0);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const bailPts = [
      [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.74, -0.052 * S],
      [sx * (L.baseW * 0.5 + 0.028 * S), L.footH + L.baseH * 0.62, -0.048 * S],
      [sx * (L.baseW * 0.5 + 0.028 * S), L.footH + L.baseH * 0.62,  0.048 * S],
      [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.74,  0.052 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 14, 8, { profile: 'round', capEnds: true });
    const bail = makeMesh(`ammo_side_handle_${tagX}`, bailGeo, matSteel);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  skidGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.baseH * 0.64, 0.018 * S, 0.006 * S, 2, L.smoothVal));
  for (const [ri, rx] of [[1, -L.baseW * 0.24], [2, L.baseW * 0.24]]) {
    const rRib = makeMesh(`ammo_rear_rib_${ri}`, rearRibGeo, matBody);
    rRib.position.set(rx, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const gasketBarXGeo = makeRoundedBox(L.baseW - 0.024 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const gasketBarZGeo = makeRoundedBox(0.016 * S, 0.010 * S, L.baseD - 0.052 * S, 0.003 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gx = makeMesh(`ammo_gasket_${sz > 0 ? 'f' : 'b'}`, gasketBarXGeo, matTrim);
    gx.position.set(0, L.lidHingeY + 0.002 * S, sz * (L.baseD * 0.5 - L.wallThick * 0.5));
    animGroup.add(gx);
  }
  for (const sx of [-1, 1]) {
    const gz = makeMesh(`ammo_gasket_${sx > 0 ? 'l' : 'r'}`, gasketBarZGeo, matTrim);
    gz.position.set(sx * (L.baseW * 0.5 - L.wallThick * 0.5), L.lidHingeY + 0.002 * S, 0);
    animGroup.add(gz);
  }
  gasketBarXGeo.dispose(); gasketBarZGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.054 * S, 0.048 * S], [0.054 * S, 0.048 * S], [0.044 * S, -0.068 * S], [0, -0.082 * S], [-0.044 * S, -0.068 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }
  ));
  const latchPlate = markNamedPart(makeMesh('ammo_latch_housing', latchPlateGeo, matTrim));
  latchPlate.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const camLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.084 * S, 0.018 * S, 0.006 * S, 2, L.smoothVal));
  const camLever = markNamedPart(makeMesh('ammo_latch_lever', camLeverGeo, matSteel));
  camLever.position.set(0, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.022 * S);
  camLever.rotation.x = 0.08;
  animGroup.add(camLever);
  camLeverGeo.dispose();

  const latchBailPts = [
    [-0.024 * S, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.026 * S],
    [-0.024 * S, L.lidHingeY + 0.010 * S, L.baseD * 0.5 + 0.026 * S],
    [ 0.024 * S, L.lidHingeY + 0.010 * S, L.baseD * 0.5 + 0.026 * S],
    [ 0.024 * S, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.026 * S]
  ];
  const latchBailGeo = makeTaperedTube(latchBailPts, 0.0055 * S, 12, 8, { profile: 'round', capEnds: true });
  const latchBail = makeMesh('ammo_latch_bail', latchBailGeo, matSteel);
  animGroup.add(latchBail);
  latchBailGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, L.smoothVal));
  const ledBezel = makeMesh('ammo_status_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(0.095 * S, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const ledMesh = markNamedPart(makeMesh('ammo_status_led', ledGeo, matBeacon, false));
  ledMesh.scale.set(1.25, 0.75, 0.65);
  ledMesh.position.set(0.095 * S, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_ammo_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.fillRect(28, 28, w - 56, 10);
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAL .50 M2A1', w * 0.5, h * 0.48, w - 64);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('100 RDS · BALL · LOT 08-26', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('ammo_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.68, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_ammo_rear_plate', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE SPEC', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#D9A74A';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SN-4409-B · SEALED', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('ammo_rear_plate', baseMesh, matRearPlate, [L.baseW * 0.36, L.baseH * 0.28], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasAmmoBelt) {
    const innerW = L.baseW - L.wallThick * 2 - 0.014 * S;
    const innerD = L.baseD - L.wallThick * 2 - 0.014 * S;
    const foamH = 0.065 * S;
    const floorY = L.footH + L.baseH * 0.22;

    const foamGeo = makeRoundedBox(innerW, foamH, innerD, 0.008 * S, 1, 2.2);
    const foamMesh = markNamedPart(makeMesh('ammo_foam_liner', foamGeo, matFoam));
    foamMesh.position.set(0, floorY + foamH * 0.5, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const rCartridge = 0.0155 * S;
    const casingH = 0.132 * S;
    const tipH = 0.056 * S;
    const casingGeo = makeLatheProfile([
      [0, 0],
      [rCartridge * 1.04, 0],
      [rCartridge * 1.04, 0.010 * S],
      [rCartridge * 0.88, 0.014 * S],
      [rCartridge, 0.020 * S],
      [rCartridge * 0.94, casingH * 0.78],
      [rCartridge * 0.66, casingH * 0.90],
      [rCartridge * 0.64, casingH],
      [0, casingH]
    ], 10);
    const tipGeo = makeLatheProfile([
      [0, 0],
      [rCartridge * 0.62, 0],
      [rCartridge * 0.56, tipH * 0.42],
      [rCartridge * 0.28, tipH * 0.80],
      [0, tipH]
    ], 10);

    const cols = Math.max(4, Math.min(8, Math.floor((innerW - 0.03 * S) / (rCartridge * 2.55))));
    const stepX = (innerW - 0.06 * S) / Math.max(1, cols - 1);
    const startX = -((cols - 1) * stepX) * 0.5;
    const cartBaseY = floorY + foamH - 0.012 * S;
    const linkGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW - 0.024 * S, 0.022 * S, rCartridge * 2.35, 0.005 * S, 1, 2.6));

    for (const [rowIdx, rz] of [[1, -0.058 * S], [2, 0.058 * S]]) {
      const linkBelt = makeMesh(`ammo_belt_link_${rowIdx}`, linkGeo, matTrim);
      linkBelt.position.set(0, cartBaseY + casingH * 0.46, rz);
      animGroup.add(linkBelt);

      for (let ci = 0; ci < cols; ci++) {
        const cx = startX + ci * stepX;
        const cMesh = makeMesh(`ammo_casing_${rowIdx}_${ci + 1}`, casingGeo, matBrass);
        cMesh.position.set(cx, cartBaseY, rz);
        animGroup.add(cMesh);

        const tMesh = makeMesh(`ammo_bullet_${rowIdx}_${ci + 1}`, tipGeo, matCopper);
        tMesh.position.set(cx, cartBaseY + casingH - 0.004 * S, rz);
        animGroup.add(tMesh);
      }
    }
    casingGeo.dispose(); tipGeo.dispose(); linkGeo.dispose();
  }

  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.068 * S, 10);
  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, L.smoothVal));
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const pin = makeMesh(`ammo_hinge_barrel_${hi}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);

    const lowTab = makeMesh(`ammo_hinge_base_${hi}`, hingeTabGeo, matTrim);
    lowTab.position.set(hx, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(lowTab);
  }
  hingePinGeo.dispose(); hingeTabGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidW = L.baseW + L.lidOverhang;
  const lidD = L.baseD + L.lidOverhang;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.028 * S, L.lidH * 0.65, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('ammo_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5 - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, lidD - 0.056 * S, 0.005 * S, 2, L.smoothVal));
  const stackBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.014 * S, 0.054 * S, 0.005 * S, 2, L.smoothVal));
  const lidHingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.038 * S, 0.018 * S, 0.005 * S, 1, L.smoothVal));

  for (const [ri, rx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const tRib = makeMesh(`ammo_lid_rib_${ri}`, topRibGeo, matBody);
    tRib.position.set(rx, L.lidH - 0.002 * S, L.baseD * 0.5);
    lidOffset.add(tRib);

    const uTab = makeMesh(`ammo_lid_hinge_${ri}`, lidHingeTabGeo, matTrim);
    uTab.position.set(rx, 0.020 * S, -0.006 * S);
    lidOffset.add(uTab);

    for (const sz of [-1, 1]) {
      const boss = makeMesh(`ammo_stack_boss_${ri}_${sz > 0 ? 'f' : 'b'}`, stackBossGeo, matTrim);
      boss.position.set(rx, L.lidH - 0.001 * S, L.baseD * 0.5 + sz * (lidD * 0.5 - 0.044 * S));
      lidOffset.add(boss);
    }
  }
  topRibGeo.dispose(); stackBossGeo.dispose(); lidHingeTabGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.048 * S, 0.006 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`ammo_top_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matTrim);
    hm.position.set(sx * 0.088 * S, L.lidH + 0.002 * S, L.baseD * 0.5);
    lidOffset.add(hm);
  }
  handleMountGeo.dispose();

  const topHandlePts = [
    [-0.088 * S, L.lidH + 0.006 * S, L.baseD * 0.5],
    [-0.078 * S, L.lidH + 0.046 * S, L.baseD * 0.5],
    [ 0.078 * S, L.lidH + 0.046 * S, L.baseD * 0.5],
    [ 0.088 * S, L.lidH + 0.006 * S, L.baseD * 0.5]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, 0.0085 * S, 16, 8, { profile: 'round', capEnds: true });
  const topHandle = markNamedPart(makeMesh('ammo_top_handle', topHandleGeo, matSteel));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  const topGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, L.smoothVal));
  const topGrip = makeMesh('ammo_top_handle_grip', topGripGeo, matTrim);
  topGrip.position.set(0, L.lidH + 0.046 * S, L.baseD * 0.5);
  lidOffset.add(topGrip);
  topGripGeo.dispose();

  const catchLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, 0.024 * S, 0.006 * S, 2, L.smoothVal));
  const catchLip = makeMesh('ammo_lid_catch', catchLipGeo, matSteel);
  catchLip.position.set(0, 0.022 * S, L.baseD + 0.012 * S);
  lidOffset.add(catchLip);
  catchLipGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_ammo_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('ammo_top_stencil', lidMesh, matTopStencil, [L.baseW * 0.34, 0.056 * S], {
    face: '+y',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.058 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ammo_box_body',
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