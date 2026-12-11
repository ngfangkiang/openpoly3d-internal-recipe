// Asset: emergency_escape_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'emergency_escape_hatch',
  name: 'Emergency Escape Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['emergency', 'escape', 'hatch', 'bunker', 'industrial', 'trigger', 'safety'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed hatch shaft for escape trigger volume, beacon, or loot pickup',
    top_stack: 'Top center of closed hatch lid for stacking props, crates, or warning beacons',
    slot_1: 'Front-right deck pad for auxiliary keycard reader or status prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'naval_red', 'vault_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchSize: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasWarningBeacon: {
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
      label: 'Hazard Amber Hatch',
      values: { colorway: 'hazard_amber', accentColor: '', hatchSize: 1.15, hasWarningBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vault Hatch',
      values: { colorway: 'vault_steel', accentColor: '', hatchSize: 0.90, hasWarningBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Naval Bulkhead',
      values: { colorway: 'naval_red', accentColor: '', hatchSize: 1.45, hasWarningBeacon: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Lockdown Alert',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B30', hatchSize: 1.20, hasWarningBeacon: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unbeaconed Chute',
      values: { colorway: 'naval_red', accentColor: '#00E5FF', hatchSize: 1.30, hasWarningBeacon: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'emergency_pull_lever',
    'industrial_warning_beacon',
    'steel_escape_ladder',
    'bunker_blast_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'naval_red', 'vault_steel'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchSize = clamp(options.hatchSize, 0.90, 1.45, 1.15);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchSize, hasWarningBeacon, openAmount, nightMode, scale: scaleVal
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
    hazard_amber: { body: '#46505C', trim: '#E5A124', steel: '#2E343D', wheel: '#D93829', glow: '#FF9E2C' },
    naval_red:    { body: '#5A6573', trim: '#C93B4B', steel: '#2B313B', wheel: '#D4A24C', glow: '#FF3B30' },
    vault_steel:  { body: '#6D7785', trim: '#3B8C5A', steel: '#343B46', wheel: '#E5A124', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const coamingW = hatchSize * S;
  const coamingD = hatchSize * 0.96 * S;
  const coamingH = 0.28 * S;
  const plinthH = 0.044 * S;
  const flangeOverhang = 0.085 * S;
  const wallThick = 0.095 * S;
  const lidW = coamingW + 0.036 * S;
  const lidD = coamingD + 0.036 * S;
  const lidH = 0.092 * S;
  const lidHingeY = plinthH + coamingH;
  const lidHingeZ = -coamingD * 0.5;
  const rWheel = Math.min(coamingW, coamingD) * 0.21;
  const rBolt = 0.015 * S;
  const rPin = 0.022 * S;
  const rBeacon = 0.056 * S;
  const rRung = 0.014 * S;

  const L = strictLayout({
    S, coamingW, coamingD, coamingH, plinthH, flangeOverhang, wallThick,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    rWheel, rBolt, rPin, rBeacon, rRung
  });

  const matBody = makeMat('mat_hatch_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.20,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_hatch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.16,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hatch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matWheel = makeMat('mat_hatch_wheel', 'metal_hardware', {
    color: pal.wheel, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_hatch_rubber', 'stone_mineral', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matShaft = makeMat('mat_hatch_shaft', 'stone_mineral', {
    color: '#1E2228', roughness: 0.90, metalness: 0.04, microKind: 'stone'
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_hatch_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_body) matByName.mat_hatch_body.color.set(p.body);
    if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
    if (matByName.mat_hatch_steel) matByName.mat_hatch_steel.color.set(p.steel);
    if (matByName.mat_hatch_wheel) matByName.mat_hatch_wheel.color.set(p.wheel);
    if (matByName.mat_hatch_emissive) {
      matByName.mat_hatch_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_hatch_emissive, gHex, 1.65);
    }
  });

  // --- Primary Base: Hollow Recessed Coaming & Stepped Deck Flange ---
  const coamingGeo = makeRecessedPanel(
    L.coamingW, L.coamingH, L.coamingD,
    L.wallThick, L.coamingH * 0.84, 0.018 * S,
    { upAxis: '+y' }
  );
  const coamingMesh = markNamedPart(makeMesh('hatch_coaming', coamingGeo, matBody));
  coamingMesh.position.set(0, L.plinthH + L.coamingH * 0.5, 0);
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  const flangeW = L.coamingW + L.flangeOverhang * 2;
  const flangeD = L.coamingD + L.flangeOverhang * 2;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(flangeW, L.plinthH, flangeD, 0.014 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('hatch_plinth', plinthGeo, matSteel));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Floor grate & interior escape ladder inside hollow shaft
  const innerW = L.coamingW - L.wallThick * 2 - 0.018 * S;
  const innerD = L.coamingD - L.wallThick * 2 - 0.018 * S;
  const shaftFloorY = L.plinthH + L.coamingH * 0.16;
  const floorGrateGeo = makeRoundedBox(innerW, 0.024 * S, innerD, 0.006 * S, 1, 2.4);
  const floorGrate = makeMesh('hatch_shaft_floor', floorGrateGeo, matShaft);
  floorGrate.position.set(0, shaftFloorY + 0.012 * S, 0);
  animGroup.add(floorGrate);
  floorGrateGeo.dispose();

  const ladderZ = innerD * 0.5 - 0.032 * S;
  const ladderHalfW = Math.min(innerW * 0.28, 0.18 * S);
  const railTopY = L.lidHingeY - 0.036 * S;
  const railBotY = shaftFloorY + 0.016 * S;
  for (const [idx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `hatch_ladder_rail_${idx === 0 ? 'r' : 'l'}`,
      [sx * ladderHalfW, railBotY, ladderZ],
      [sx * ladderHalfW, railTopY, ladderZ],
      L.rRung * 1.15, matTrim, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (let ri = 0; ri < 3; ri++) {
    const ry = railBotY + (railTopY - railBotY) * (0.22 + ri * 0.30);
    makeStrutBetween(
      `hatch_ladder_rung_${ri + 1}`,
      [-ladderHalfW, ry, ladderZ],
      [ladderHalfW, ry, ladderZ],
      L.rRung, matTrim, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Rubber seal gasket on top rim of coaming
  const gasketThick = 0.016 * S;
  const gasketW = 0.036 * S;
  const gasketY = L.lidHingeY + gasketThick * 0.5;
  const gLongGeo = makeRoundedBox(L.coamingW - 0.05 * S, gasketThick, gasketW, 0.004 * S, 1, 2.3);
  const gSideGeo = makeRoundedBox(gasketW, gasketThick, L.coamingD - 0.05 * S - gasketW * 2, 0.004 * S, 1, 2.3);
  for (const sz of [-1, 1]) {
    const gBar = makeMesh(`hatch_gasket_${sz > 0 ? 'f' : 'b'}`, gLongGeo, matRubber);
    gBar.position.set(0, gasketY, sz * (L.coamingD * 0.5 - L.wallThick * 0.45));
    animGroup.add(gBar);
  }
  for (const sx of [-1, 1]) {
    const gBar = makeMesh(`hatch_gasket_${sx > 0 ? 'l' : 'r'}`, gSideGeo, matRubber);
    gBar.position.set(sx * (L.coamingW * 0.5 - L.wallThick * 0.45), gasketY, 0);
    animGroup.add(gBar);
  }
  gLongGeo.dispose();
  gSideGeo.dispose();

  // Corner gussets & anchor bolts around flange perimeter
  const gussetPts = [[0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.016 * S, 0.145 * S], [0, 0.145 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bolt = makeMesh(`hatch_anchor_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(
        sx * (L.coamingW * 0.5 + L.flangeOverhang * 0.52),
        L.plinthH + 0.009 * S,
        sz * (L.coamingD * 0.5 + L.flangeOverhang * 0.52)
      );
      animGroup.add(bolt);

      const gusset = makeMesh(`hatch_gusset_${tag}`, gussetGeo, matSteel);
      gusset.position.set(
        sx * (L.coamingW * 0.5 - 0.008 * S),
        L.plinthH - 0.004 * S,
        sz * (L.coamingD * 0.5 - 0.065 * S)
      );
      if (sx < 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }
  }
  gussetGeo.dispose();

  // Rear hinge knuckles & lid bumper stop (Back-3/4 detail)
  const hingeSpanX = L.coamingW * 0.30;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.068 * S, 0.012 * S, 1, 2.5));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.125 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`hatch_hinge_base_${side}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * hingeSpanX, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.020 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hatch_hinge_pin_${side}`, pinGeo, matTrim);
    pin.position.set(sx * hingeSpanX, L.lidHingeY + 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.085 * S, 0.056 * S, 0.012 * S, 1, 2.4));
  const rearStop = makeMesh('hatch_rear_bumper_stop', stopGeo, matRubber);
  rearStop.position.set(0, L.plinthH + 0.042 * S, L.lidHingeZ - 0.036 * S);
  animGroup.add(rearStop);
  stopGeo.dispose();

  // Front latch housing & glowing status bar (Focal affordance)
  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.115 * S, 0.052 * S, 0.012 * S, 1, 2.5));
  const latchBox = markNamedPart(makeMesh('hatch_front_latch', latchBoxGeo, matSteel));
  latchBox.position.set(0, L.lidHingeY - 0.062 * S, L.coamingD * 0.5 + 0.020 * S);
  animGroup.add(latchBox);
  latchBoxGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('hatch_status_led', statusLedGeo, matEmissive, false));
  statusLed.position.set(0, L.lidHingeY - 0.036 * S, L.coamingD * 0.5 + 0.044 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Front hazard stencil decal
  const matFrontDecal = makeCanvasDecal('mat_hatch_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A124';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x - h + 24, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(42, 22, w - 84, h - 44);
    ctx2d.strokeStyle = '#E5A124';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(44, 24, w - 88, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY EXIT', w * 0.5, h * 0.52, w - 110);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('hatch_front_stencil', coamingMesh, matFrontDecal, [L.coamingW * 0.68, L.coamingH * 0.40], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary Hinged Assembly: Armored Lid & Rotary Dogging Wheel ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY + 0.008 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.022 * S, {
    segments: 2, smoothness: 2.45, taper: 0.94
  }));
  const lidMesh = markNamedPart(makeMesh('hatch_lid_main', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.coamingD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Raised armor plate & diagonal reinforcement ribs on lid top
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.78, 0.024 * S, L.lidD * 0.78, 0.010 * S, 1, 2.5));
  const lidPlate = makeMesh('hatch_lid_armor_plate', plateGeo, matTrim);
  lidPlate.position.set(0, L.lidH + 0.008 * S, L.coamingD * 0.5);
  lidOffset.add(lidPlate);
  plateGeo.dispose();

  // Hinge straps wrapping from pivot onto lid top
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, L.lidD * 0.28, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`hatch_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matSteel);
    strap.position.set(sx * hingeSpanX, L.lidH + 0.008 * S, L.lidD * 0.13);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // 4 perimeter locking dogs + corner lid bolts
  const dogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const dog = makeMesh(`hatch_lid_dog_${tag}`, dogGeo, matSteel);
      dog.position.set(
        sx * (L.lidW * 0.44),
        L.lidH * 0.58,
        L.coamingD * 0.5 + sz * (L.lidD * 0.43)
      );
      lidOffset.add(dog);

      const lidBolt = makeMesh(`hatch_lid_bolt_${tag}`, boltGeo, matSteel);
      lidBolt.position.set(
        sx * (L.lidW * 0.34),
        L.lidH + 0.022 * S,
        L.coamingD * 0.5 + sz * (L.lidD * 0.34)
      );
      lidOffset.add(lidBolt);
    }
  }
  dogGeo.dispose();
  boltGeo.dispose();

  // Front lid grab handle U-bar
  const grabZ = L.coamingD + 0.018 * S;
  const grabHalfW = 0.13 * S;
  const grabY = L.lidH * 0.52;
  makeStrutBetween('hatch_grab_post_l', [grabHalfW, grabY, grabZ - 0.02 * S], [grabHalfW, grabY, grabZ + 0.048 * S], 0.013 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: lidOffset });
  makeStrutBetween('hatch_grab_post_r', [-grabHalfW, grabY, grabZ - 0.02 * S], [-grabHalfW, grabY, grabZ + 0.048 * S], 0.013 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: lidOffset });
  makeStrutBetween('hatch_grab_bar', [-grabHalfW, grabY, grabZ + 0.048 * S], [grabHalfW, grabY, grabZ + 0.048 * S], 0.015 * S, matWheel, { embed: 0.012 * S, radialSeg: 8, parent: lidOffset });

  // Underside lid reinforcement ribs & locking cam (visible when open)
  const underRibGeo = makeRoundedBox(innerW * 0.78, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.3);
  const underRibA = makeMesh('hatch_lid_under_rib_1', underRibGeo, matSteel);
  underRibA.position.set(0, -0.008 * S, L.coamingD * 0.5);
  lidOffset.add(underRibA);
  const underRibB = makeMesh('hatch_lid_under_rib_2', underRibGeo, matSteel);
  underRibB.rotation.y = Math.PI * 0.5;
  underRibB.position.set(0, -0.008 * S, L.coamingD * 0.5);
  lidOffset.add(underRibB);
  underRibGeo.dispose();

  const camGeo = new THREE.CylinderGeometry(0.068 * S, 0.076 * S, 0.032 * S, 12);
  const underCam = makeMesh('hatch_lid_under_cam', camGeo, matTrim);
  underCam.position.set(0, -0.014 * S, L.coamingD * 0.5);
  lidOffset.add(underCam);
  camGeo.dispose();

  // Top lid warning decal (forward of central wheel: on +y face, -V = +Z forward)
  const matTopDecal = makeCanvasDecal('mat_hatch_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A124';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5A124';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURN WHEEL TO UNLOCK', w * 0.5, h * 0.52, w - 36);
  }, { width: 320, height: 72, roughness: 0.38, metalness: 0.14 });
  mountSurfaceDecal('hatch_top_instruction', lidPlate, matTopDecal, [L.lidW * 0.50, 0.095 * S], {
    face: '+y',
    offsetUV: [0, -L.lidD * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Gearbox boss + Articulated Rotary Handwheel (wheel_pivot on lidOffset)
  const bossGeo = makeLatheProfile([
    [0, 0],
    [0.098 * S, 0],
    [0.092 * S, 0.028 * S],
    [0.056 * S, 0.044 * S],
    [0.044 * S, 0.076 * S],
    [0, 0.076 * S]
  ], 16);
  const wheelBoss = makeMesh('hatch_wheel_boss', bossGeo, matSteel);
  wheelBoss.position.set(0, L.lidH + 0.016 * S, L.coamingD * 0.5);
  lidOffset.add(wheelBoss);
  bossGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', lidOffset, [0, L.lidH + 0.094 * S, L.coamingD * 0.5], {
    role: 'hatch_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, openAmount * Math.PI * 1.5, 0] });

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 10, 24);
  wheelRimGeo.rotateX(Math.PI * 0.5);
  const wheelRim = markNamedPart(makeMesh('hatch_handwheel_rim', wheelRimGeo, matWheel));
  wheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.048 * S, -0.026 * S],
    [0.052 * S, 0.016 * S],
    [0.032 * S, 0.034 * S],
    [0, 0.036 * S]
  ], 12);
  const wheelHub = makeMesh('hatch_handwheel_hub', hubGeo, matSteel);
  wheelOffset.add(wheelHub);
  hubGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI) * 0.5 + Math.PI * 0.25;
    makeStrutBetween(
      `hatch_wheel_spoke_${si + 1}`,
      [0, 0, 0],
      [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
      0.016 * S, matWheel, { embed: 0.008 * S, radialSeg: 8, parent: wheelOffset }
    );
  }

  // --- Structure Knob: Asymmetric Side Warning Beacon Tower & Emergency Release Lever ---
  if (hasWarningBeacon) {
    const bX = L.coamingW * 0.5 + L.flangeOverhang * 0.55;
    const bZ = -L.coamingD * 0.22;
    const bBaseH = 0.19 * S;

    const bPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, bBaseH, 0.115 * S, 0.014 * S, 1, 2.5));
    const bPed = markNamedPart(makeMesh('hatch_beacon_pedestal', bPedGeo, matSteel));
    bPed.position.set(bX, L.plinthH + bBaseH * 0.5 - 0.006 * S, bZ);
    animGroup.add(bPed);
    bPedGeo.dispose();

    const bCollarY = L.plinthH + bBaseH - 0.006 * S;
    const bCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.62, 0],
      [L.rBeacon * 0.58, L.rBeacon * 0.95],
      [L.rBeacon * 0.34, L.rBeacon * 1.30],
      [0, L.rBeacon * 1.36]
    ], 12);
    const bCore = markNamedPart(makeMesh('hatch_beacon_core', bCoreGeo, matEmissive, false));
    bCore.position.set(bX, bCollarY, bZ);
    animGroup.add(bCore);
    bCoreGeo.dispose();

    const bGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, L.rBeacon * 1.15],
      [L.rBeacon * 0.58, L.rBeacon * 1.65],
      [0, L.rBeacon * 1.76]
    ], 14);
    const bGlass = makeMesh('hatch_beacon_glass', bGlassGeo, matGlass, false);
    bGlass.position.set(bX, bCollarY, bZ);
    animGroup.add(bGlass);
    bGlassGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.08, 0.007 * S, 6, 16);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('hatch_beacon_cage_ring', cageRingGeo, matTrim);
    cageRing.position.set(bX, bCollarY + L.rBeacon * 1.05, bZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const conduitPts = [
      [bX, L.plinthH + bBaseH * 0.42, bZ],
      [bX - 0.04 * S, L.plinthH + bBaseH * 0.42, bZ + 0.04 * S],
      [L.coamingW * 0.5 - 0.018 * S, L.plinthH + bBaseH * 0.42, bZ + 0.04 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 10, 8, { profile: 'round' });
    const conduit = makeMesh('hatch_beacon_conduit', conduitGeo, matTrim);
    animGroup.add(conduit);
    conduitGeo.dispose();

    // Opposite-side manual emergency release lever box
    const lX = -(L.coamingW * 0.5 + 0.044 * S);
    const lZ = L.coamingD * 0.16;
    const lY = L.plinthH + L.coamingH * 0.50;
    const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.145 * S, 0.115 * S, 0.012 * S, 1, 2.5));
    const leverBox = markNamedPart(makeMesh('hatch_release_box', leverBoxGeo, matSteel));
    leverBox.position.set(lX, lY, lZ);
    animGroup.add(leverBox);
    leverBoxGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [lX - 0.036 * S, lY, lZ], {
      role: 'release_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.65, 0, 0] });

    makeStrutBetween('hatch_release_arm', [0, 0, 0], [-0.018 * S, 0.125 * S, 0], 0.011 * S, matTrim, { embed: 0.008 * S, radialSeg: 8, parent: leverOffset });
    const knobGeo = new THREE.SphereGeometry(0.025 * S, 10, 8);
    const leverKnob = makeMesh('hatch_release_knob', knobGeo, matWheel);
    leverKnob.position.set(-0.018 * S, 0.135 * S, 0);
    leverOffset.add(leverKnob);
    knobGeo.dispose();
  }

  // --- Standard Strongly-Bound Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, shaftFloorY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.13 * S, L.coamingD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.coamingW * 0.5 + L.flangeOverhang * 0.50, L.plinthH, L.coamingD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([coamingMesh, plinthMesh], {
    name: 'col_hatch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_hatch_lid',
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