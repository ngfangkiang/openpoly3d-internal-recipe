// Asset: armory_plasma_gun_rack | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized sci-fi armory plasma weapon locker with recessed bay, docked plasma carbines,
// twin articulated polycarbonate security doors, sliding cell drawer, and overhead capacitor core.

export const meta = {
  id: 'armory_plasma_gun_rack',
  name: 'Armory Plasma Gun Rack',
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
  affordances: ['placeable_floor', 'openable_container', 'weapon_storage', 'charging_station', 'customizable_colorway'],
  sceneTags: ['armory', 'plasma', 'gun_rack', 'scifi', 'weapon', 'locker', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left vertical magnetic plasma rifle docking cradle inside the recessed bay',
    slot_2: 'Center vertical magnetic plasma rifle docking cradle inside the recessed bay',
    slot_3: 'Right vertical magnetic plasma rifle docking cradle inside the recessed bay',
    interior_socket: 'Inside lower sliding plasma battery cell drawer for ammo pickups',
    top_stack: 'Top center of armored header hood for beacons or small tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_slate',
      options: ['vanguard_slate', 'orbital_white', 'crimson_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    rifleCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasSecurityDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Vanguard Armory Rack',
      values: { colorway: 'vanguard_slate', accentColor: '', rackWidth: 1.18, rifleCount: 3, hasSecurityDoors: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Open Rack',
      values: { colorway: 'orbital_white', accentColor: '', rackWidth: 0.95, rifleCount: 2, hasSecurityDoors: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy 4-Rifle Vault',
      values: { colorway: 'crimson_citadel', accentColor: '', rackWidth: 1.45, rifleCount: 4, hasSecurityDoors: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Overcharge Mode',
      values: { colorway: 'vanguard_slate', accentColor: '#FF9E2C', rackWidth: 1.25, rifleCount: 3, hasSecurityDoors: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Tactical Bay',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', rackWidth: 1.10, rifleCount: 0, hasSecurityDoors: false, openAmount: 0.80, nightMode: false }
    }
  },
  relatedAssets: [
    'plasma_battery_crate',
    'armory_ammo_terminal',
    'scifi_weapon_workbench',
    'tactical_shield_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_slate', 'orbital_white', 'crimson_citadel'], 'vanguard_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.95, 1.45, 1.18);
  const rifleCount = clampInt(options.rifleCount, 0, 4, 3);
  const hasSecurityDoors = options.hasSecurityDoors !== undefined ? Boolean(options.hasSecurityDoors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, rifleCount, hasSecurityDoors, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vanguard_slate: {
      armor: '#465468',
      chassis: '#2C323B',
      metal: '#B2C0CE',
      brass: '#D4A24C',
      grip: '#3A404A',
      rifleBody: '#526074',
      plasma: '#00E5FF'
    },
    orbital_white: {
      armor: '#DCE4EC',
      chassis: '#353C46',
      metal: '#A6B5C4',
      brass: '#E29E38',
      grip: '#2F3640',
      rifleBody: '#C4D0DC',
      plasma: '#00E5FF'
    },
    crimson_citadel: {
      armor: '#98323D',
      chassis: '#2A2D34',
      metal: '#96A2B0',
      brass: '#C99648',
      grip: '#342E30',
      rifleBody: '#484D56',
      plasma: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
  const plasmaHex = resolveHex(accentColor, pal.plasma);

  const S = 1.0;
  const rackW = rackWidth * S;
  const rackD = 0.56 * S;
  const footH = 0.045 * S;
  const plinthH = 0.085 * S;
  const lowerBoxY0 = footH + plinthH;
  const lowerBoxH = 0.36 * S;
  const bayY0 = lowerBoxY0 + lowerBoxH;
  const bayH = 1.18 * S;
  const wallT = 0.068 * S;
  const bayRecessD = 0.34 * S;
  const bayBackZ = rackD * 0.5 - bayRecessD;
  const bayInnerW = rackW - wallT * 2;
  const headerY0 = bayY0 + bayH;
  const headerH = 0.21 * S;
  const headerW = rackW + 0.04 * S;
  const headerD = rackD + 0.04 * S;
  const doorHingeX = rackW * 0.5 - wallT * 0.42;
  const doorFrontZ = rackD * 0.5 + 0.018 * S;
  const doorHalfW = doorHingeX - 0.008 * S;
  const doorH = bayH - 0.04 * S;
  const drawerW = rackW - 0.16 * S;
  const drawerH = lowerBoxH - 0.09 * S;
  const drawerD = 0.32 * S;
  const drawerMaxSlide = 0.24 * S;
  const coreY = headerY0 + headerH + 0.095 * S;

  const L = strictLayout({
    S, rackW, rackD, footH, plinthH, lowerBoxY0, lowerBoxH,
    bayY0, bayH, wallT, bayRecessD, bayBackZ, bayInnerW,
    headerY0, headerH, headerW, headerD,
    doorHingeX, doorFrontZ, doorHalfW, doorH,
    drawerW, drawerH, drawerD, drawerMaxSlide, coreY,
    rifleCount, hasSecurityDoors
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matArmor = makeMat('mat_rack_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.46,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matChassis = makeMat('mat_rack_chassis', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.74,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_rack_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRifleBody = makeMat('mat_rifle_body', 'primary_surface', {
    color: pal.rifleBody,
    roughness: 0.42,
    metalness: 0.22,
    hdrMetalness: 0.55
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matPlasma = makeMat('mat_plasma_core', 'emissive_core', {
    color: plasmaHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: plasmaHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: plasmaHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: plasmaHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_armory_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(20 + i * 16, 18, 8, 12);
      ctx2d.fillRect(w - 28 - i * 16, 18, 8, 12);
    }
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // PLASMA-04', w * 0.5, h * 0.56, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LOCKED INDUCTION CHARGING BAY', w * 0.5, h * 0.84, w - 64);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.24,
    metalness: 0.10,
    dayEmissive: '#00B8D4',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matSideHazard = makeCanvasDecal('mat_armory_side_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(10, 10, w - 20, 38);
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 30, w - 32);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 66);
    ctx2d.lineTo(w * 0.72, 168);
    ctx2d.lineTo(w * 0.28, 168);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PLASMA COIL BUS', w * 0.5, 214, w - 32);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

  const matBackPlate = makeCanvasDecal('mat_armory_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8A9C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT MK-IV // 480V', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('COOLANT: 4.2 BAR', w * 0.5, 118, w - 36);
    ctx2d.fillText('INDUCTION: ACTIVE', w * 0.5, 158, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(36, 194, w - 72, 26);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('AUTHORIZED ARMORY ONLY', w * 0.5, 207, w - 84);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
    const gHex = rHex(applied.accentColor, p.plasma);
    if (matByName.mat_rack_armor) matByName.mat_rack_armor.color.set(p.armor);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_grip) matByName.mat_rack_grip.color.set(p.grip);
    if (matByName.mat_rifle_body) matByName.mat_rifle_body.color.set(p.rifleBody);
    if (matByName.mat_plasma_core) {
      matByName.mat_plasma_core.color.set(gHex);
      setDayEmissive(matByName.mat_plasma_core, gHex, 0.38);
      setNightEmissive(matByName.mat_plasma_core, gHex, 1.65);
    }
    if (matByName.mat_armory_header_decal) {
      setDayEmissive(matByName.mat_armory_header_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_armory_header_decal, gHex, 0.95);
    }
  });

  // 1. Heavy Pedestal Plinth & 4 Stabilizer Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.06 * S, L.plinthH, L.rackD + 0.06 * S, 0.016 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('rack_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH, 0.16 * S, 0.012 * S, 2, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.rackW * 0.5 - 0.04 * S), L.footH * 0.5, sz * (L.rackD * 0.5 - 0.04 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.rackW * 0.5 + 0.012 * S), L.footH + L.plinthH * 0.55, sz * (L.rackD * 0.5 + 0.012 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();

  // 2. Lower Cell-Drawer Housing (Recessed +Z Cavity)
  const lowerHousingGeo = makeRecessedPanel(L.rackW, L.lowerBoxH, L.rackD, 0.055 * S, 0.36 * S, 0.016 * S, { upAxis: '+z' });
  const lowerHousing = markNamedPart(makeMesh('rack_lower_housing', lowerHousingGeo, matArmor));
  lowerHousing.position.set(0, L.lowerBoxY0 + L.lowerBoxH * 0.5, 0);
  animGroup.add(lowerHousing);
  lowerHousingGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.lowerBoxY0 + L.lowerBoxH * 0.5, L.rackD * 0.5 - L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', { pos: [0, 0, openAmount * L.drawerMaxSlide] });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.026 * S, L.drawerH * 0.68, 0.010 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('ammo_drawer_tray', drawerTrayGeo, matChassis));
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.03 * S, L.drawerH + 0.018 * S, 0.034 * S, 0.010 * S, 2, smooth));
  const drawerFace = makeMesh('ammo_drawer_face', drawerFaceGeo, matArmor);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerHandleGeo = makeTaperedTube(
    [[-0.14 * S, 0, 0], [-0.14 * S, 0, 0.042 * S], [0.14 * S, 0, 0.042 * S], [0.14 * S, 0, 0]],
    0.012 * S, 16, 8, { profile: 'round' }
  );
  const drawerHandle = makeMesh('ammo_drawer_handle', drawerHandleGeo, matMetal);
  drawerHandle.position.set(0, 0.02 * S, L.drawerD * 0.5 + 0.022 * S);
  drawerOffset.add(drawerHandle);
  drawerHandleGeo.dispose();

  const drawerLedGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const drawerLed = makeMesh('ammo_drawer_led', drawerLedGeo, matPlasma, false);
  drawerLed.position.set(0, -0.055 * S, L.drawerD * 0.5 + 0.028 * S);
  drawerOffset.add(drawerLed);
  drawerLedGeo.dispose();

  // Plasma Battery Cells inside the sliding drawer
  const rCell = 0.036 * S;
  const cellBodyGeo = makeLatheProfile(
    [[0, -0.075 * S], [rCell, -0.075 * S], [rCell, 0.065 * S], [rCell * 0.72, 0.085 * S], [0, 0.085 * S]],
    14
  );
  const cellCoreGeo = new THREE.CylinderGeometry(rCell * 1.04, rCell * 1.04, 0.048 * S, 12);
  for (let c = 0; c < 4; c++) {
    const cx = (-0.27 + c * 0.18) * S;
    const cell = makeMesh(`plasma_cell_${c + 1}`, cellBodyGeo, matMetal);
    cell.position.set(cx, 0.01 * S, 0.02 * S);
    drawerOffset.add(cell);
    const cellGlow = makeMesh(`plasma_cell_glow_${c + 1}`, cellCoreGeo, matPlasma, false);
    cellGlow.position.set(cx, 0.01 * S, 0.02 * S);
    drawerOffset.add(cellGlow);
  }
  cellBodyGeo.dispose();
  cellCoreGeo.dispose();

  // 3. Main Recessed Weapon Bay Cabinet
  const bayGeo = makeRecessedPanel(L.rackW, L.bayH, L.rackD, L.wallT, L.bayRecessD, 0.018 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('rack_weapon_bay', bayGeo, matArmor));
  bayMesh.position.set(0, L.bayY0 + L.bayH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Interior Magnetic Charging Rails & Buttstock Cradle Shelf
  const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW - 0.02 * S, 0.065 * S, 0.065 * S, 0.010 * S, 2, 2.6));
  const upperRail = markNamedPart(makeMesh('bay_magnetic_rail_upper', upperRailGeo, matChassis));
  upperRail.position.set(0, L.bayY0 + L.bayH * 0.74, L.bayBackZ + 0.032 * S);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW - 0.02 * S, 0.055 * S, 0.055 * S, 0.010 * S, 2, 2.6));
  const lowerRail = makeMesh('bay_magnetic_rail_lower', lowerRailGeo, matChassis);
  lowerRail.position.set(0, L.bayY0 + L.bayH * 0.34, L.bayBackZ + 0.028 * S);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const chargeStripGeo = makeRoundedBox(L.bayInnerW - 0.06 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const chargeStripUpper = makeMesh('bay_charge_strip_upper', chargeStripGeo, matPlasma, false);
  chargeStripUpper.position.set(0, L.bayY0 + L.bayH * 0.74, L.bayBackZ + 0.064 * S);
  animGroup.add(chargeStripUpper);
  const chargeStripLower = makeMesh('bay_charge_strip_lower', chargeStripGeo, matPlasma, false);
  chargeStripLower.position.set(0, L.bayY0 + L.bayH * 0.34, L.bayBackZ + 0.056 * S);
  animGroup.add(chargeStripLower);
  chargeStripGeo.dispose();

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW - 0.02 * S, 0.052 * S, L.bayRecessD - 0.05 * S, 0.010 * S, 2, 2.6));
  const cradleBase = makeMesh('bay_buttstock_cradle', cradleBaseGeo, matGrip);
  cradleBase.position.set(0, L.bayY0 + L.wallT + 0.022 * S, L.bayBackZ + (L.bayRecessD - 0.05 * S) * 0.5);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  // Interior vertical power conduit pipes on inner back wall
  for (const [pi, px] of [[1, -L.bayInnerW * 0.42], [2, L.bayInnerW * 0.42]]) {
    makeStrutBetween(
      `bay_inner_conduit_${pi}`,
      [px, L.bayY0 + L.wallT, L.bayBackZ + 0.018 * S],
      [px, L.bayY0 + L.bayH - L.wallT, L.bayBackZ + 0.018 * S],
      0.014 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Docked Stylized Plasma Carbines (Controlled by rifleCount structure knob)
  const buildDockedPlasmaRifle = (idx, slotX) => {
    const g = makeGroup(`plasma_rifle_${idx}`);
    const baseY = L.bayY0 + L.wallT + 0.042 * S;
    const slotZ = L.bayBackZ + 0.145 * S;
    g.position.set(slotX, baseY, slotZ);

    // Buttstock resting firmly in rubber cradle
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0], [0.044 * S, 0], [0.036 * S, 0.22 * S], [-0.034 * S, 0.22 * S]],
      0.052 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const stock = makeMesh(`rifle_${idx}_stock`, stockGeo, matGrip);
    stock.position.set(0, 0.004 * S, 0);
    g.add(stock);
    stockGeo.dispose();

    // Main armored receiver body
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.42 * S, 0.125 * S, 0.012 * S, 2, 2.5));
    const rec = makeMesh(`rifle_${idx}_receiver`, recGeo, matRifleBody);
    rec.position.set(0, 0.40 * S, 0.008 * S);
    g.add(rec);
    recGeo.dispose();

    // Pistol grip extending forward (+Z)
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.058 * S, 0.010 * S, 1, 2.4));
    const grip = makeMesh(`rifle_${idx}_grip`, gripGeo, matGrip);
    grip.position.set(0, 0.28 * S, 0.088 * S);
    grip.rotation.x = 0.36;
    g.add(grip);
    gripGeo.dispose();

    // Exposed glowing plasma coil chamber
    const rCoil = 0.028 * S;
    const coilGeo = makeLatheProfile(
      [[0, -0.11 * S], [rCoil, -0.11 * S], [rCoil * 1.12, -0.05 * S], [rCoil * 1.12, 0.05 * S], [rCoil, 0.11 * S], [0, 0.11 * S]],
      12
    );
    const coil = makeMesh(`rifle_${idx}_plasma_coil`, coilGeo, matPlasma, false);
    coil.position.set(0, 0.56 * S, 0.022 * S);
    g.add(coil);
    coilGeo.dispose();

    // Cooling heat-sink rings around plasma coil
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.016 * S, 0.082 * S, 0.004 * S, 1, 2.4));
    for (let f = 0; f < 3; f++) {
      const fin = makeMesh(`rifle_${idx}_fin_${f + 1}`, finGeo, matMetal);
      fin.position.set(0, (0.49 + f * 0.07) * S, 0.022 * S);
      g.add(fin);
    }
    finGeo.dispose();

    // Upper barrel shroud & muzzle emitter
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.26 * S, 0.082 * S, 0.010 * S, 2, 2.6));
    const shroud = makeMesh(`rifle_${idx}_shroud`, shroudGeo, matChassis);
    shroud.position.set(0, 0.74 * S, 0.008 * S);
    g.add(shroud);
    shroudGeo.dispose();

    const rBarrel = 0.018 * S;
    const muzzleGeo = makeLatheProfile(
      [[0, 0], [rBarrel, 0], [rBarrel * 1.25, 0.05 * S], [rBarrel * 1.1, 0.095 * S], [0, 0.095 * S]],
      12
    );
    const muzzle = makeMesh(`rifle_${idx}_muzzle`, muzzleGeo, matBrass);
    muzzle.position.set(0, 0.86 * S, 0.008 * S);
    g.add(muzzle);
    muzzleGeo.dispose();

    // Magnetic clamp bridge anchoring rifle to upper rail
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.044 * S, 0.11 * S, 0.008 * S, 1, 2.6));
    const clampMesh = makeMesh(`rifle_${idx}_clamp`, clampGeo, matBrass);
    clampMesh.position.set(0, 0.72 * S, -0.055 * S);
    g.add(clampMesh);
    clampGeo.dispose();

    animGroup.add(g);
  };

  if (L.rifleCount > 0) {
    const usableSpan = L.bayInnerW - 0.24 * S;
    for (let i = 0; i < L.rifleCount; i++) {
      const t = L.rifleCount === 1 ? 0.5 : i / (L.rifleCount - 1);
      const rx = -usableSpan * 0.5 + t * usableSpan;
      buildDockedPlasmaRifle(i + 1, rx);
    }
  }

  // 5. Twin Articulated Armored Security Doors (door_l_pivot on +X, door_r_pivot on -X)
  const buildSecurityDoor = (side) => {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const openRad = isLeft ? openAmount * 1.65 : -openAmount * 1.65;
    const limitsY = isLeft ? [0, 115] : [-115, 0];

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.bayY0 + L.bayH * 0.5, L.doorFrontZ], {
      role: 'security_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorHost = makeOffsetGroup(doorPivot, `${pivotName}_offset`, { rot: [0, openRad, 0] });

    const frameThick = 0.036 * S;
    const stileW = 0.054 * S;
    const railH = 0.068 * S;
    const panelW = L.doorHalfW;
    const dirX = -sgn; // Door extends inward from hinge toward center X=0

    // Outer stile (at hinge) & inner stile (at center meeting edge)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, frameThick, 0.008 * S, 2, 2.6));
    const outerStile = makeMesh(`door_${side}_outer_stile`, stileGeo, matArmor);
    outerStile.position.set(dirX * (stileW * 0.5), 0, 0);
    doorHost.add(outerStile);

    const innerStile = makeMesh(`door_${side}_inner_stile`, stileGeo, matArmor);
    innerStile.position.set(dirX * (panelW - stileW * 0.5), 0, 0);
    doorHost.add(innerStile);
    stileGeo.dispose();

    // Top & bottom horizontal rails (trimmed strictly between stiles for zero coplanar Z-fighting)
    const innerSpanW = Math.max(0.08 * S, panelW - stileW * 2);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, railH, frameThick - 0.004 * S, 0.008 * S, 1, 2.5));
    const topRail = makeMesh(`door_${side}_top_rail`, railGeo, matArmor);
    topRail.position.set(dirX * (panelW * 0.5), L.doorH * 0.5 - railH * 0.5, 0);
    doorHost.add(topRail);

    const botRail = makeMesh(`door_${side}_bot_rail`, railGeo, matArmor);
    botRail.position.set(dirX * (panelW * 0.5), -L.doorH * 0.5 + railH * 0.5, 0);
    doorHost.add(botRail);
    railGeo.dispose();

    // Protective horizontal crossbar across glass viewport
    const midBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.01 * S, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const midBar = makeMesh(`door_${side}_crossbar`, midBarGeo, matMetal);
    midBar.position.set(dirX * (panelW * 0.5), -0.06 * S, 0.014 * S);
    doorHost.add(midBar);
    midBarGeo.dispose();

    // Recessed armored glass viewport pane
    const glassH = L.doorH - railH * 2;
    const glassGeo = makeRoundedBox(innerSpanW, glassH, 0.012 * S, 0.003 * S, 1, 2.0);
    const glassMesh = makeMesh(`door_${side}_viewport_glass`, glassGeo, matGlass, false);
    glassMesh.position.set(dirX * (panelW * 0.5), 0, 0);
    doorHost.add(glassMesh);
    glassGeo.dispose();

    // Door pull handle & lock latch on inner stile
    const handleGeo = makeTaperedTube(
      [[0, -0.09 * S, 0], [0, -0.09 * S, 0.036 * S], [0, 0.09 * S, 0.036 * S], [0, 0.09 * S, 0]],
      0.010 * S, 14, 8, { profile: 'round' }
    );
    const handle = makeMesh(`door_${side}_handle`, handleGeo, matBrass);
    handle.position.set(dirX * (panelW - stileW * 0.5), 0.02 * S, frameThick * 0.5 + 0.002 * S);
    doorHost.add(handle);
    handleGeo.dispose();

    // Twin hinge knuckles bridging frame to door
    const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.065 * S, 10);
    for (const [ki, ky] of [[1, L.doorH * 0.32], [2, -L.doorH * 0.32]]) {
      const knuckle = makeMesh(`door_${side}_hinge_${ki}`, knuckleGeo, matMetal);
      knuckle.position.set(0, ky, -0.008 * S);
      doorHost.add(knuckle);
    }
    knuckleGeo.dispose();
  };

  if (L.hasSecurityDoors) {
    buildSecurityDoor('l');
    buildSecurityDoor('r');
  }

  // 6. Armored Overhead Header Hood, Front Display Decal & Central Plasma Capacitor Core
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.020 * S, 2, smooth, 0.92));
  const headerMesh = markNamedPart(makeMesh('rack_header_hood', headerGeo, matArmor));
  headerMesh.position.set(0, L.headerY0 + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.rackW * 0.72, L.headerH * 0.64, 0.038 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = makeMesh('rack_header_bezel', screenBezelGeo, matChassis);
  screenBezel.position.set(0, L.headerY0 + L.headerH * 0.5, L.headerD * 0.5 + 0.006 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('rack_header_signage', screenBezel, matHeaderDecal, [L.rackW * 0.66, L.headerH * 0.52], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Top-mounted Plasma Capacitor Core (Standard Energy Core Node: core_pivot)
  const coreBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.048 * S, 0.28 * S, 0.010 * S, 2, 2.6));
  const coreBase = makeMesh('rack_capacitor_plinth', coreBaseGeo, matChassis);
  coreBase.position.set(0, L.headerY0 + L.headerH + 0.020 * S, -0.02 * S);
  animGroup.add(coreBase);
  coreBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, -0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('plasma_capacitor_crystal', coreCrystalGeo, matPlasma, false));
  coreCrystal.scale.set(1.0, 1.35, 1.0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Protective top roll-cage arches & twin heatsink fins flanking core_pivot
  const archGeo = makeTaperedTube(
    [[-0.22 * S, 0, 0], [-0.18 * S, 0.14 * S, 0], [0, 0.18 * S, 0], [0.18 * S, 0.14 * S, 0], [0.22 * S, 0, 0]],
    0.015 * S, 20, 8, { profile: 'round' }
  );
  for (const [ai, az] of [[1, -0.10 * S], [2, 0.06 * S]]) {
    const arch = makeMesh(`core_roll_arch_${ai}`, archGeo, matMetal);
    arch.position.set(0, L.headerY0 + L.headerH + 0.02 * S, az);
    animGroup.add(arch);
  }
  archGeo.dispose();

  const topFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.24 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (let f = 0; f < 3; f++) {
      const topFin = makeMesh(`roof_heatsink_${sx > 0 ? 'l' : 'r'}_${f + 1}`, topFinGeo, matMetal);
      topFin.position.set(sx * (0.28 + f * 0.058) * S, L.headerY0 + L.headerH + 0.044 * S, -0.02 * S);
      animGroup.add(topFin);
    }
  }
  topFinGeo.dispose();

  // 7. Macro Asymmetric Accent: External Coolant Tank & Armored Hose on Right (-X) Side
  const rTank = 0.068 * S;
  const tankGeo = makeLatheProfile(
    [
      [0, 0], [rTank * 0.85, 0], [rTank, 0.03 * S], [rTank, 0.42 * S],
      [rTank * 0.85, 0.46 * S], [rTank * 0.42, 0.49 * S], [0, 0.49 * S]
    ],
    16
  );
  const coolantTank = markNamedPart(makeMesh('side_coolant_tank', tankGeo, matBrass));
  coolantTank.position.set(-L.rackW * 0.5 - rTank - 0.022 * S, L.bayY0 + 0.14 * S, -0.06 * S);
  animGroup.add(coolantTank);
  tankGeo.dispose();

  const tankGlowGeo = new THREE.CylinderGeometry(rTank * 1.03, rTank * 1.03, 0.12 * S, 14);
  const tankGlow = makeMesh('side_coolant_level', tankGlowGeo, matPlasma, false);
  tankGlow.position.set(-L.rackW * 0.5 - rTank - 0.022 * S, L.bayY0 + 0.36 * S, -0.06 * S);
  animGroup.add(tankGlow);
  tankGlowGeo.dispose();

  for (const [bi, by] of [[1, L.bayY0 + 0.22 * S], [2, L.bayY0 + 0.52 * S]]) {
    makeStrutBetween(
      `coolant_tank_bracket_${bi}`,
      [-L.rackW * 0.5 + 0.015 * S, by, -0.06 * S],
      [-L.rackW * 0.5 - rTank - 0.022 * S, by, -0.06 * S],
      0.020 * S,
      matChassis,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const hoseGeo = makeTaperedTube(
    [
      [-L.rackW * 0.5 - rTank - 0.022 * S, L.bayY0 + 0.62 * S, -0.06 * S],
      [-L.rackW * 0.5 - rTank - 0.022 * S, L.bayY0 + 0.84 * S, -0.09 * S],
      [-L.rackW * 0.5 - 0.03 * S, L.bayY0 + 0.96 * S, -0.14 * S],
      [-L.rackW * 0.5 + 0.03 * S, L.bayY0 + 0.96 * S, -0.14 * S]
    ],
    0.018 * S, 18, 8, { profile: 'round' }
  );
  const coolantHose = makeMesh('side_coolant_hose', hoseGeo, matGrip);
  animGroup.add(coolantHose);
  hoseGeo.dispose();

  // Side hazard decal on left (+X) unobstructed armor panel
  mountSurfaceDecal('rack_side_hazard_l', bayMesh, matSideHazard, [0.30 * S, 0.30 * S], {
    face: '+x',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Back-3/4 Polish: Rear Structural Ribs, Exhaust Manifold, Conduits & Tech Plate
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bayH + L.lowerBoxH - 0.08 * S, 0.044 * S, 0.010 * S, 2, 2.6));
  for (const [ri, rx] of [[1, -L.rackW * 0.34], [2, L.rackW * 0.34]]) {
    const rib = makeMesh(`rear_spine_rib_${ri}`, rearRibGeo, matChassis);
    rib.position.set(rx, L.lowerBoxY0 + (L.bayH + L.lowerBoxH) * 0.5, -L.rackD * 0.5 - 0.016 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearManifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.46, 0.24 * S, 0.068 * S, 0.012 * S, 2, 2.6));
  const rearManifold = markNamedPart(makeMesh('rear_power_manifold', rearManifoldGeo, matMetal));
  rearManifold.position.set(0, L.lowerBoxY0 + L.lowerBoxH * 0.65, -L.rackD * 0.5 - 0.028 * S);
  animGroup.add(rearManifold);
  rearManifoldGeo.dispose();

  const rPipe = 0.018 * S;
  for (const sx of [-1, 1]) {
    const cableGeo = makeTaperedTube(
      [
        [sx * 0.12 * S, L.lowerBoxY0 + L.lowerBoxH * 0.85, -L.rackD * 0.5 - 0.03 * S],
        [sx * 0.16 * S, L.bayY0 + L.bayH * 0.42, -L.rackD * 0.5 - 0.075 * S],
        [sx * 0.14 * S, L.headerY0 + 0.04 * S, -L.rackD * 0.5 - 0.02 * S]
      ],
      rPipe, 18, 8, { profile: 'round' }
    );
    const cable = makeMesh(`rear_power_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matGrip);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  mountSurfaceDecal('rack_rear_spec_plate', bayMesh, matBackPlate, [0.34 * S, 0.34 * S], {
    face: '-z',
    offsetUV: [0, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  const slotSpan = L.bayInnerW - 0.28 * S;
  for (let s = 0; s < 3; s++) {
    const sx = -slotSpan * 0.5 + (s / 2) * slotSpan;
    addSocket(`slot_${s + 1}`, animGroup, [sx, L.bayY0 + L.wallT + 0.45 * S, L.bayBackZ + 0.15 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
  }
  addSocket('interior_socket', drawerOffset, [0, 0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headerY0 + L.headerH + 0.21 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_armory_rack_body',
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