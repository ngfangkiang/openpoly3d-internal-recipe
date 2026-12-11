// Asset: tactical_ammo_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_ammo_box',
  name: 'Tactical Ammo Box',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'ammo_resupply', 'customizable_colorway'],
  sceneTags: ['tactical', 'ammo', 'military', 'crate', 'supply', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ammo box cavity for spare magazines, grenades, or pickup items',
    top_stack: 'Top center of closed lid for stacking additional ammo cans or tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'spec_ops_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.86,
      step: 0.02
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Field Can',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.64, hasAmmoBelt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'spec_ops_black', accentColor: '', boxWidth: 0.48, hasAmmoBelt: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Squad Supply Box',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.84, hasAmmoBelt: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Smart Ammo Box',
      values: { colorway: 'spec_ops_black', accentColor: '#00E5FF', boxWidth: 0.68, hasAmmoBelt: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Desert Crate',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boxWidth: 0.78, hasAmmoBelt: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_supply_crate',
    'heavy_fuel_jerrycan',
    'field_radio_terminal',
    'hazard_explosive_barrel'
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

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'spec_ops_black'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.86, 0.64);
  const hasAmmoBelt = options.hasAmmoBelt !== undefined ? Boolean(options.hasAmmoBelt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    olive_drab:     { body: '#4A5D3F', rubber: '#262B32', steel: '#4D5560', brass: '#D9A84E', copper: '#C46A3B', foam: '#2F343C', led: '#FF9E2C', stencil: '#F2C94C' },
    desert_tan:     { body: '#A88E63', rubber: '#332E29', steel: '#4B4842', brass: '#DEB052', copper: '#C26738', foam: '#38342E', led: '#FF6B35', stencil: '#2D2926' },
    spec_ops_black: { body: '#353B44', rubber: '#1F2329', steel: '#5B6472', brass: '#D4A24C', copper: '#BA6236', foam: '#252930', led: '#00E5FF', stencil: '#E2E8F0' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.38 * S;
  const footH = 0.026 * S;
  const wallT = 0.036 * S;
  const cavityD = baseH * 0.76;
  const cavityFloorY = footH + (baseH - cavityD);
  const foamH = 0.032 * S;
  const lidW = baseW + 0.022 * S;
  const lidH = 0.072 * S;
  const lidD = baseD + 0.022 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRound = 0.018 * S;
  const roundH = 0.165 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityD, cavityFloorY, foamH,
    lidW, lidH, lidD, lidHingeY, lidHingeZ, rRound, roundH
  });

  const matBody = makeMat('mat_ammo_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_ammo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_ammo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_ammo_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matLed = makeMat('mat_ammo_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ammo_body) matByName.mat_ammo_body.color.set(p.body);
    if (matByName.mat_ammo_rubber) matByName.mat_ammo_rubber.color.set(p.rubber);
    if (matByName.mat_ammo_steel) matByName.mat_ammo_steel.color.set(p.steel);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_copper) matByName.mat_ammo_copper.color.set(p.copper);
    if (matByName.mat_ammo_foam) matByName.mat_ammo_foam.color.set(p.foam);
    if (matByName.mat_ammo_led) {
      matByName.mat_ammo_led.color.set(gHex);
      setDayEmissive(matByName.mat_ammo_led, gHex, 0.22);
      setNightEmissive(matByName.mat_ammo_led, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('ammo_box_body', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, 2.6));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, L.baseH * 0.92, 0.050 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`ammo_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`ammo_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      for (const [rIdx, ry] of [[1, 0.24], [2, 0.74]]) {
        const rivet = makeMesh(`ammo_rivet_${tag}_${rIdx}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.010 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  const ribW = L.baseW - 0.13 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const [sTag, sz] of [['front', 1], ['back', -1]]) {
    for (const [rIdx, ry] of [[1, 0.20], [2, 0.78]]) {
      const rib = makeMesh(`ammo_rib_${sTag}_${rIdx}`, ribGeo, matBody);
      rib.position.set(0, L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const gasketPts = [
    [-L.baseW * 0.5 + L.wallT * 0.5, L.lidHingeY - 0.002 * S, -L.baseD * 0.5 + L.wallT * 0.5],
    [ L.baseW * 0.5 - L.wallT * 0.5, L.lidHingeY - 0.002 * S, -L.baseD * 0.5 + L.wallT * 0.5],
    [ L.baseW * 0.5 - L.wallT * 0.5, L.lidHingeY - 0.002 * S,  L.baseD * 0.5 - L.wallT * 0.5],
    [-L.baseW * 0.5 + L.wallT * 0.5, L.lidHingeY - 0.002 * S,  L.baseD * 0.5 - L.wallT * 0.5]
  ];
  const gasketGeo = makeTaperedTube(gasketPts, 0.009 * S, 24, 6, { closed: true, profile: 'rect', normalHint: [0, 1, 0] });
  const gasketMesh = markNamedPart(makeMesh('ammo_rim_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.14 * S, 0.006 * S, 1, 2.8));
  const gripSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`ammo_side_bracket_${sTag}`, sideBracketGeo, matSteel);
    bracket.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.62, 0);
    animGroup.add(bracket);

    const bailPts = [
      [sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.60, -0.056 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.footH + L.baseH * 0.54, -0.052 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.44, -0.044 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.44,  0.044 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.footH + L.baseH * 0.54,  0.052 * S],
      [sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.60,  0.056 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 18, 8, { profile: 'round' });
    const bail = markNamedPart(makeMesh(`ammo_side_handle_${sTag}`, bailGeo, matSteel));
    animGroup.add(bail);
    bailGeo.dispose();

    const sleeve = makeMesh(`ammo_side_grip_${sTag}`, gripSleeveGeo, matRubber);
    sleeve.position.set(sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.44, 0);
    animGroup.add(sleeve);
  }
  sideBracketGeo.dispose();
  gripSleeveGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.022 * S], [0.028 * S, 0.022 * S], [0.022 * S, -0.028 * S], [-0.022 * S, -0.028 * S]],
    0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchOffsetX = L.baseW * 0.28;
  for (const [lIdx, sx] of [[1, -1], [2, 1]]) {
    const catchMesh = makeMesh(`ammo_catch_${lIdx}`, catchGeo, matSteel);
    catchMesh.position.set(sx * latchOffsetX, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(catchMesh);
  }
  catchGeo.dispose();

  const statusHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.034 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const statusHousing = markNamedPart(makeMesh('ammo_status_housing', statusHousingGeo, matSteel));
  statusHousing.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(statusHousing);
  statusHousingGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.062 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('ammo_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.015 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.58, L.baseH * 0.42, 0.014 * S, 0.005 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('ammo_rear_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.088 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  for (const [hIdx, sx] of [[1, -1], [2, 1]]) {
    const hinge = makeMesh(`ammo_rear_hinge_${hIdx}`, hingeBarrelGeo, matSteel);
    hinge.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_ammo_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 24, 28, 0.32)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.stencil;
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(20 + i * 16, 20, 9, 12);
    }
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('7.62 NATO', w * 0.5, h * 0.50, w - 36);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('200 RDS · BALL M80', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.08 });
  mountSurfaceDecal('ammo_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.52, L.baseH * 0.36], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const foamGeo = makeRoundedBox(L.baseW - L.wallT * 2 - 0.012 * S, L.foamH, L.baseD - L.wallT * 2 - 0.012 * S, 0.006 * S, 1, 2.4);
  const foamTray = markNamedPart(makeMesh('ammo_foam_tray', foamGeo, matFoam));
  foamTray.position.set(0, L.cavityFloorY + L.foamH * 0.5, 0);
  animGroup.add(foamTray);
  foamGeo.dispose();

  if (hasAmmoBelt) {
    const innerSpanW = L.baseW - L.wallT * 2 - 0.06 * S;
    const roundCount = Math.max(5, Math.min(9, Math.floor(innerSpanW / (L.rRound * 2.55))));
    const stepX = innerSpanW / Math.max(1, roundCount - 1);
    const startX = -innerSpanW * 0.5;
    const caseTopY = L.roundH * 0.68;

    const casingGeo = makeLatheProfile([
      [0, 0],
      [L.rRound * 1.06, 0],
      [L.rRound * 1.06, L.roundH * 0.06],
      [L.rRound * 0.88, L.roundH * 0.09],
      [L.rRound * 0.96, L.roundH * 0.14],
      [L.rRound * 0.92, L.roundH * 0.56],
      [L.rRound * 0.62, caseTopY],
      [0, caseTopY]
    ], 10);

    const tipGeo = makeLatheProfile([
      [0, caseTopY - 0.004 * S],
      [L.rRound * 0.58, caseTopY - 0.004 * S],
      [L.rRound * 0.56, L.roundH * 0.78],
      [L.rRound * 0.34, L.roundH * 0.91],
      [L.rRound * 0.12, L.roundH * 0.98],
      [0, L.roundH]
    ], 10);

    const linkGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepX * 0.65, 0.022 * S, L.rRound * 2.15, 0.004 * S, 1, 2.5));
    const roundBaseY = L.cavityFloorY + L.foamH - 0.006 * S;

    for (const [rowIdx, rz] of [[1, -0.052 * S], [2, 0.052 * S]]) {
      for (let i = 0; i < roundCount; i++) {
        const rx = startX + i * stepX;
        const cMesh = makeMesh(`ammo_casing_r${rowIdx}_${i + 1}`, casingGeo, matBrass);
        cMesh.position.set(rx, roundBaseY, rz);
        animGroup.add(cMesh);

        const tMesh = makeMesh(`ammo_tip_r${rowIdx}_${i + 1}`, tipGeo, matCopper);
        tMesh.position.set(rx, roundBaseY, rz);
        animGroup.add(tMesh);

        if (i < roundCount - 1) {
          const link = makeMesh(`ammo_link_r${rowIdx}_${i + 1}`, linkGeo, matSteel);
          link.position.set(rx + stepX * 0.5, roundBaseY + L.roundH * 0.34, rz);
          animGroup.add(link);
        }
      }
    }
    casingGeo.dispose();
    tipGeo.dispose();
    linkGeo.dispose();

    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.wallT * 2 - 0.016 * S, L.cavityD * 0.58, 0.012 * S, 0.003 * S, 1, 2.5));
    const divider = markNamedPart(makeMesh('ammo_interior_divider', dividerGeo, matSteel));
    divider.position.set(0, L.cavityFloorY + L.foamH + L.cavityD * 0.28, 0);
    animGroup.add(divider);
    dividerGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.036 * S, L.lidH * 0.58, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('ammo_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.44, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, L.lidD - 0.07 * S, 0.004 * S, 1, 2.6));
  for (const [rIdx, rx] of [[1, -L.lidW * 0.34], [2, L.lidW * 0.34]]) {
    const lRib = makeMesh(`ammo_lid_rib_${rIdx}`, lidRibGeo, matBody);
    lRib.position.set(rx, L.lidH * 0.94, L.baseD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.018 * S, 0.054 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`ammo_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matRubber);
      lug.position.set(sx * (L.lidW * 0.5 - 0.044 * S), L.lidH * 0.96, L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.044 * S));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  const topBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.042 * S, 0.005 * S, 1, 2.6));
  for (const [bIdx, sx] of [[1, -1], [2, 1]]) {
    const tb = makeMesh(`ammo_top_bracket_${bIdx}`, topBracketGeo, matSteel);
    tb.position.set(sx * 0.095 * S, L.lidH * 0.98, L.baseD * 0.5 - 0.045 * S);
    lidOffset.add(tb);
  }
  topBracketGeo.dispose();

  const topHandlePts = [
    [-0.095 * S, L.lidH * 0.98, L.baseD * 0.5 - 0.045 * S],
    [-0.088 * S, L.lidH + 0.042 * S, L.baseD * 0.5 - 0.045 * S],
    [-0.064 * S, L.lidH + 0.050 * S, L.baseD * 0.5 - 0.045 * S],
    [ 0.064 * S, L.lidH + 0.050 * S, L.baseD * 0.5 - 0.045 * S],
    [ 0.088 * S, L.lidH + 0.042 * S, L.baseD * 0.5 - 0.045 * S],
    [ 0.095 * S, L.lidH * 0.98, L.baseD * 0.5 - 0.045 * S]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, 0.009 * S, 18, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('ammo_top_handle', topHandleGeo, matSteel));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  const topGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.026 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const topGrip = makeMesh('ammo_top_grip', topGripGeo, matRubber);
  topGrip.position.set(0, L.lidH + 0.050 * S, L.baseD * 0.5 - 0.045 * S);
  lidOffset.add(topGrip);
  topGripGeo.dispose();

  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.082 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5));
  for (const [lIdx, sx] of [[1, -1], [2, 1]]) {
    const latch = markNamedPart(makeMesh(`ammo_lid_latch_${lIdx}`, latchBodyGeo, matSteel));
    latch.position.set(sx * latchOffsetX, 0.002 * S, L.baseD + 0.016 * S);
    lidOffset.add(latch);

    const tab = makeMesh(`ammo_latch_tab_${lIdx}`, latchTabGeo, matRubber);
    tab.position.set(sx * latchOffsetX, -0.038 * S, L.baseD + 0.020 * S);
    lidOffset.add(tab);
  }
  latchBodyGeo.dispose();
  latchTabGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_ammo_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO · FRONT ▲', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.65, metalness: 0.08 });
  mountSurfaceDecal('ammo_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.44, L.lidD * 0.24], {
    face: '+y',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.foamH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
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