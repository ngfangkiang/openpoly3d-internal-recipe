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
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['ammo', 'box', 'military', 'tactical', 'crate', 'ordnance', 'supply', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ammo box cavity for cartridge trays, grenades, or tactical pickups',
    slot_1: 'Left interior ammunition bay slot',
    slot_2: 'Right interior ammunition bay slot',
    top_stack: 'Top center of closed lid for stacking secondary ammo cans or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'hazard_slate']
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
      max: 0.84,
      step: 0.04
    },
    hasAmmoLoad: {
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
      label: 'Olive Drab .50 Cal Box',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.64, hasAmmoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tin',
      values: { colorway: 'hazard_slate', accentColor: '', boxWidth: 0.48, hasAmmoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Ordnance Crate',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.84, hasAmmoLoad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Ops Beacon Crate',
      values: { colorway: 'hazard_slate', accentColor: '#FF9E2C', boxWidth: 0.68, hasAmmoLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Case',
      values: { colorway: 'desert_tan', accentColor: '#00E5FF', boxWidth: 0.78, hasAmmoLoad: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'military_supply_crate',
    'explosive_fuel_barrel',
    'tactical_radio_pack',
    'steel_barricade_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'hazard_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.84, 0.64);
  const hasAmmoLoad = options.hasAmmoLoad !== undefined ? Boolean(options.hasAmmoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasAmmoLoad, openAmount, nightMode, scale: scaleVal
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
    olive_drab:   { body: '#4A5D3B', trim: '#2E362B', steel: '#7D8792', rubber: '#25292F', brass: '#D4A24C', copper: '#C4743A', led: '#3FB950' },
    desert_tan:   { body: '#B59B72', trim: '#5C4D38', steel: '#8B939C', rubber: '#2C2925', brass: '#DFB252', copper: '#C8783E', led: '#FF9E2C' },
    hazard_slate: { body: '#3F4854', trim: '#272D36', steel: '#95A2B0', rubber: '#1F2329', brass: '#D8A84E', copper: '#C67038', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.38 * S;
  const footH = 0.026 * S;
  const wallT = 0.036 * S;
  const recessDepth = baseH * 0.76;
  const lidH = 0.084 * S;
  const lidOverhang = 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallT * 2.0;
  const innerD = baseD - wallT * 2.0;
  const rCartridge = 0.020 * S;
  const rRivet = 0.008 * S;
  const rHingePin = 0.012 * S;
  const rHandleTube = 0.0095 * S;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessDepth,
    lidH, lidOverhang, lidHingeY, lidHingeZ,
    cavityFloorY, innerW, innerD,
    rCartridge, rRivet, rHingePin, rHandleTube, smoothK
  });

  const matBody = makeMat('mat_ammo_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.44,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_ammo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ammo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ammo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_ammo_foam', 'cloth_accent', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matLed = makeMat('mat_ammo_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.14,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ammo_body) matByName.mat_ammo_body.color.set(p.body);
    if (matByName.mat_ammo_trim) matByName.mat_ammo_trim.color.set(p.trim);
    if (matByName.mat_ammo_steel) matByName.mat_ammo_steel.color.set(p.steel);
    if (matByName.mat_ammo_rubber) matByName.mat_ammo_rubber.color.set(p.rubber);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_copper) matByName.mat_ammo_copper.color.set(p.copper);
    if (matByName.mat_ammo_led) {
      matByName.mat_ammo_led.color.set(gHex);
      setDayEmissive(matByName.mat_ammo_led, gHex, 0.22);
      setNightEmissive(matByName.mat_ammo_led, gHex, 1.45);
    }
  });

  // ---- Primary Hollow Base Box ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('ammo_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // ---- Rubber Skid Feet, Under-Rails & Corner Bumpers ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 1, L.smoothK));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.baseH - 0.024 * S, 0.042 * S, 0.008 * S, 1, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`ammo_foot_${sideTag}_${fbTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.046 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(foot);

      const corner = makeMesh(`ammo_corner_${sideTag}_${fbTag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.013 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.013 * S));
      animGroup.add(corner);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`ammo_rivet_${sideTag}_${fbTag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.010 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  const skidRailGeo = makeRoundedBox(L.baseW - 0.16 * S, L.footH * 0.72, 0.042 * S, 0.006 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`ammo_skid_${sz > 0 ? 'f' : 'b'}`, skidRailGeo, matTrim);
    rail.position.set(0, L.footH * 0.64, sz * (L.baseD * 0.5 - 0.056 * S));
    animGroup.add(rail);
  }
  skidRailGeo.dispose();

  // ---- Stamped Structural Ribs (Back & Lower Rim) ----
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.68, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [idx, rx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const rib = makeMesh(`ammo_back_rib_${idx + 1}`, backRibGeo, matTrim);
    rib.position.set(rx, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  // ---- Side Carry Bail Handles (+X / -X) ----
  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.145 * S, 0.006 * S, 1, 2.5));
  const gripSleeveGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.092 * S, 0.009 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bracket = markNamedPart(makeMesh(`ammo_side_bracket_${sideTag}`, sideBracketGeo, matTrim));
    bracket.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.62, 0);
    animGroup.add(bracket);

    const bx = sx * (L.baseW * 0.5 + 0.008 * S);
    const ox = sx * (L.baseW * 0.5 + 0.046 * S);
    const byTop = L.footH + L.baseH * 0.62;
    const byBot = L.footH + L.baseH * 0.40;
    const bailGeo = makeTaperedTube([
      [bx, byTop, -0.056 * S],
      [ox, byTop - 0.006 * S, -0.056 * S],
      [ox, byBot, -0.048 * S],
      [ox, byBot, 0.048 * S],
      [ox, byTop - 0.006 * S, 0.056 * S],
      [bx, byTop, 0.056 * S]
    ], L.rHandleTube, lodSeg(16, 10), lodSeg(8, 6));
    const bail = makeMesh(`ammo_side_bail_${sideTag}`, bailGeo, matSteel);
    animGroup.add(bail);
    bailGeo.dispose();

    const sleeve = makeMesh(`ammo_side_grip_${sideTag}`, gripSleeveGeo, matRubber);
    sleeve.position.set(ox, byBot, 0);
    animGroup.add(sleeve);
  }
  sideBracketGeo.dispose();
  gripSleeveGeo.dispose();

  // ---- Front Draw-Latch Catch & Tactical Status Beacon ----
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.042 * S, -0.048 * S], [-0.042 * S, -0.048 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const catchMesh = markNamedPart(makeMesh('ammo_latch_catch', catchGeo, matSteel));
  catchMesh.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const catchLipGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  const catchLip = makeMesh('ammo_latch_lip', catchLipGeo, matTrim);
  catchLip.position.set(0, L.lidHingeY - 0.098 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(catchLip);
  catchLipGeo.dispose();

  const beaconFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const beaconFrame = markNamedPart(makeMesh('ammo_beacon_housing', beaconFrameGeo, matTrim));
  beaconFrame.position.set(L.baseW * 0.31, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(beaconFrame);
  beaconFrameGeo.dispose();

  const beaconLedGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const beaconLed = markNamedPart(makeMesh('ammo_beacon_led', beaconLedGeo, matLed, false));
  beaconLed.position.set(L.baseW * 0.31, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(beaconLed);
  beaconLedGeo.dispose();

  // ---- Rear Knuckle Hinges (Back-3/4 Polish) ----
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const knuckleGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.072 * S, lodSeg(10, 6));
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [idx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const hPlate = makeMesh(`ammo_hinge_plate_${idx + 1}`, hingePlateGeo, matTrim);
    hPlate.position.set(hx, L.lidHingeY - 0.032 * S, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(hPlate);

    const knuckle = makeMesh(`ammo_hinge_knuckle_${idx + 1}`, knuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingePlateGeo.dispose();
  knuckleGeo.dispose();

  // ---- Ordnance Stencil Decals (+Z Front & -Z Rear) ----
  const matFrontStencil = makeCanvasDecal('mat_ammo_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BE54';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#E8BE54';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(22 + i * 24, 24, 14, 14);
      ctx2d.fillRect(w - 36 - i * 24, 24, 14, 14);
    }

    ctx2d.font = 'bold 56px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('.50 CAL · 100 RDS', w * 0.5, h * 0.50, w - 48);

    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('M2A1 ORDNANCE · LOT 04', w * 0.5, h * 0.78, w - 56);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('ammo_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.62, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_ammo_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8BE54';
    ctx2d.fillRect(16, 18, w - 32, 16);
    ctx2d.fillRect(16, h - 34, w - 32, 16);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.05 });

  mountSurfaceDecal('ammo_back_stencil', baseMesh, matBackStencil, [L.baseW * 0.36, L.baseH * 0.30], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Interior Foam Liner & Optional Brass Ammunition Load ----
  const foamGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.018 * S, L.innerD - 0.010 * S, 0.004 * S, 1, 2.2);
  const foamMesh = markNamedPart(makeMesh('ammo_foam_liner', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  if (hasAmmoLoad) {
    const trayDividerGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.088 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const trayDivider = markNamedPart(makeMesh('ammo_tray_divider', trayDividerGeo, matFoam));
    trayDivider.position.set(0, L.cavityFloorY + 0.058 * S, 0);
    animGroup.add(trayDivider);
    trayDividerGeo.dispose();

    const casingH = 0.126 * S;
    const bulletH = 0.058 * S;
    const casingGeo = makeLatheProfile([
      [0, 0],
      [L.rCartridge * 1.04, 0],
      [L.rCartridge * 1.04, 0.010 * S],
      [L.rCartridge * 0.88, 0.014 * S],
      [L.rCartridge * 0.98, 0.022 * S],
      [L.rCartridge * 0.92, casingH * 0.78],
      [L.rCartridge * 0.68, casingH * 0.90],
      [L.rCartridge * 0.66, casingH],
      [0, casingH]
    ], lodSeg(10, 6));

    const bulletGeo = makeLatheProfile([
      [0, 0],
      [L.rCartridge * 0.62, 0],
      [L.rCartridge * 0.60, bulletH * 0.32],
      [L.rCartridge * 0.40, bulletH * 0.72],
      [L.rCartridge * 0.14, bulletH * 0.94],
      [0, bulletH]
    ], lodSeg(10, 6));

    const cols = clampInt(Math.floor((L.innerW - 0.044 * S) / (L.rCartridge * 2.45)), 4, 8, 5);
    const spanX = (cols - 1) * (L.rCartridge * 2.38);
    const rowZs = [-L.innerD * 0.24, L.innerD * 0.24];
    const baseRoundY = L.cavityFloorY + 0.018 * S;
    const beltStripGeo = makeRoundedBox(spanX + L.rCartridge * 2.1, 0.022 * S, L.rCartridge * 1.45, 0.004 * S, 1, 2.2);

    for (const [rIdx, rz] of rowZs.entries()) {
      const belt = makeMesh(`ammo_belt_link_${rIdx + 1}`, beltStripGeo, matTrim);
      belt.position.set(0, baseRoundY + casingH * 0.56, rz);
      animGroup.add(belt);

      for (let ci = 0; ci < cols; ci++) {
        const cx = -spanX * 0.5 + ci * (L.rCartridge * 2.38);
        const casing = makeMesh(`ammo_casing_${rIdx + 1}_${ci + 1}`, casingGeo, matBrass);
        casing.position.set(cx, baseRoundY, rz);
        animGroup.add(casing);

        const tip = makeMesh(`ammo_bullet_${rIdx + 1}_${ci + 1}`, bulletGeo, matCopper);
        tip.position.set(cx, baseRoundY + casingH - 0.004 * S, rz);
        animGroup.add(tip);
      }
    }
    casingGeo.dispose();
    bulletGeo.dispose();
    beltStripGeo.dispose();
  }

  // ---- Hinged Lid Pivot & Offset Group (Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.baseW + L.lidOverhang * 2.0;
  const lidD = L.baseD + L.lidOverhang * 2.0;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.032 * S, L.lidH * 0.62, 0.013 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('ammo_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rubber Perimeter Weather Seal Collar
  const gasketFBGeo = makeRoundedBox(L.baseW - 0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const gBar = makeMesh(`ammo_lid_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matRubber);
    gBar.position.set(0, 0.009 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.012 * S));
    lidOffset.add(gBar);
  }
  gasketFBGeo.dispose();

  // Top Deck Stamped Ribs (Top-Down Polish)
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, lidD - 0.072 * S, 0.004 * S, 1, 2.4));
  for (const [idx, rx] of [-L.baseW * 0.32, L.baseW * 0.32].entries()) {
    const lRib = makeMesh(`ammo_lid_rib_${idx + 1}`, lidRibGeo, matTrim);
    lRib.position.set(rx, L.lidH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // Top Carry Handle Assembly
  const topBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tBrk = makeMesh(`ammo_top_handle_bracket_${sx > 0 ? 'l' : 'r'}`, topBracketGeo, matTrim);
    tBrk.position.set(sx * 0.105 * S, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(tBrk);
  }
  topBracketGeo.dispose();

  const topBailGeo = makeTaperedTube([
    [-0.105 * S, L.lidH + 0.008 * S, L.baseD * 0.5],
    [-0.102 * S, L.lidH + 0.048 * S, L.baseD * 0.5],
    [-0.084 * S, L.lidH + 0.056 * S, L.baseD * 0.5],
    [0.084 * S, L.lidH + 0.056 * S, L.baseD * 0.5],
    [0.102 * S, L.lidH + 0.048 * S, L.baseD * 0.5],
    [0.105 * S, L.lidH + 0.008 * S, L.baseD * 0.5]
  ], L.rHandleTube, lodSeg(16, 10), lodSeg(8, 6));
  const topBail = markNamedPart(makeMesh('ammo_top_handle_bar', topBailGeo, matSteel));
  lidOffset.add(topBail);
  topBailGeo.dispose();

  const topGripGeo = makeRoundedBox(0.118 * S, 0.026 * S, 0.028 * S, 0.010 * S, 1, 2.2);
  const topGrip = makeMesh('ammo_top_handle_grip', topGripGeo, matRubber);
  topGrip.position.set(0, L.lidH + 0.056 * S, L.baseD * 0.5);
  lidOffset.add(topGrip);
  topGripGeo.dispose();

  // Front Lid Cam-Latch Arm & Rear Hinge Straps
  const latchArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.112 * S, 0.020 * S, 0.005 * S, 1, 2.5));
  const latchArm = markNamedPart(makeMesh('ammo_lid_latch_arm', latchArmGeo, matSteel));
  latchArm.position.set(0, -0.014 * S, L.baseD + L.lidOverhang + 0.008 * S);
  lidOffset.add(latchArm);
  latchArmGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.4));
  const latchTab = makeMesh('ammo_lid_latch_tab', latchTabGeo, matTrim);
  latchTab.position.set(0, -0.066 * S, L.baseD + L.lidOverhang + 0.016 * S);
  lidOffset.add(latchTab);
  latchTabGeo.dispose();

  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.048 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const [idx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const strap = makeMesh(`ammo_lid_hinge_strap_${idx + 1}`, lidHingeStrapGeo, matTrim);
    strap.position.set(hx, 0.026 * S, -0.006 * S);
    lidOffset.add(strap);

    const lidRivet = makeMesh(`ammo_lid_rivet_${idx + 1}`, rivetGeo, matSteel);
    lidRivet.position.set(hx, L.lidH * 0.52, L.baseD + L.lidOverhang + 0.004 * S);
    lidOffset.add(lidRivet);
  }
  lidHingeStrapGeo.dispose();
  rivetGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.068 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_ammo_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_ammo_box_lid',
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