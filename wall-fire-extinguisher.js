// Asset: wall_fire_extinguisher | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted fire extinguisher with pressure gauge, articulated squeeze lever, looped hose & optional recessed glass cabinet
// Rig: hinge_mechanism (lever_pivot + optional door_l_pivot) | Pivot: wall-back | Align: wall-back

export const meta = {
  id: 'wall_fire_extinguisher',
  name: 'Wall Fire Extinguisher',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'openable_container', 'customizable_colorway'],
  sceneTags: ['fire', 'extinguisher', 'safety', 'emergency', 'wall', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cradle anchor inside the wall mount or safety cabinet',
    top_stack: 'Top center of the cabinet roof or header sign for warning beacons',
    muzzle_fx: 'Discharge horn nozzle tip for foam or CO2 spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'industrial_yellow', 'marine_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.40,
      max: 0.66,
      step: 0.02
    },
    hasCabinet: {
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
      label: 'Wall Cabinet Extinguisher',
      values: { colorway: 'classic_red', accentColor: '', tankHeight: 0.52, hasCabinet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bracket Unit',
      values: { colorway: 'classic_red', accentColor: '', tankHeight: 0.40, hasCabinet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Industrial Heavy Station',
      values: { colorway: 'industrial_yellow', accentColor: '', tankHeight: 0.66, hasCabinet: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'marine_chrome', accentColor: '#00E5FF', tankHeight: 0.54, hasCabinet: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Wall Mount Pro',
      values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', tankHeight: 0.58, hasCabinet: false, openAmount: 0.4, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull',
    'emergency_exit_sign',
    'wall_first_aid_cabinet',
    'industrial_sprinkler_valve'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'industrial_yellow', 'marine_chrome'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.40, 0.66, 0.52);
  const hasCabinet = options.hasCabinet !== undefined ? Boolean(options.hasCabinet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasCabinet, openAmount, nightMode, scale: scaleVal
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
    classic_red: {
      tank: '#C92A2A',
      cabinet: '#B83232',
      cabinetTrim: '#E6ECEF',
      bracket: '#2E343D',
      brass: '#D4A24C',
      rubber: '#252930',
      pin: '#F4C430',
      beacon: '#FF3B30',
      tankMetal: 0.14
    },
    industrial_yellow: {
      tank: '#E0A11B',
      cabinet: '#383F49',
      cabinetTrim: '#E8B838',
      bracket: '#2B3038',
      brass: '#C99842',
      rubber: '#22262C',
      pin: '#D93829',
      beacon: '#FF9E2C',
      tankMetal: 0.16
    },
    marine_chrome: {
      tank: '#C4D0DC',
      cabinet: '#2C4257',
      cabinetTrim: '#D8E3EC',
      bracket: '#2A313B',
      brass: '#B8C4D0',
      rubber: '#1F242B',
      pin: '#FF9E2C',
      beacon: '#00E5FF',
      tankMetal: 0.54
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const tankH = tankHeight * S;
  const rTank = 0.082 * S;
  const rNeck = 0.024 * S;
  const valveH = 0.072 * S;
  const bootH = 0.044 * S;
  const backThick = 0.024 * S;
  const cabWall = 0.024 * S;
  const cabW = rTank * 2 + 0.19 * S;
  const cabD = rTank * 2 + 0.115 * S;
  const extTotalH = tankH + valveH + 0.055 * S;
  const cabH = extTotalH + 0.16 * S;
  const tankBaseY = hasCabinet ? (cabWall + 0.036 * S) : (0.042 * S);
  const tankCenterZ = hasCabinet ? (backThick + rTank + 0.042 * S) : (backThick + rTank + 0.032 * S);
  const valveBaseY = tankBaseY + tankH;
  const valveMidY = valveBaseY + valveH * 0.52;
  const leverHingeX = 0.022 * S;
  const leverHingeY = valveBaseY + valveH * 0.72;
  const rGauge = 0.022 * S;
  const rHose = 0.0115 * S;
  const doorThick = 0.020 * S;
  const doorHingeX = -cabW * 0.5 + 0.012 * S;
  const doorHingeZ = cabD + 0.004 * S;
  const plateW = rTank * 2 + 0.095 * S;
  const plateH = extTotalH + 0.18 * S;

  const L = strictLayout({
    S, tankH, rTank, rNeck, valveH, bootH, backThick,
    cabWall, cabW, cabD, extTotalH, cabH,
    tankBaseY, tankCenterZ, valveBaseY, valveMidY,
    leverHingeX, leverHingeY, rGauge, rHose,
    doorThick, doorHingeX, doorHingeZ, plateW, plateH
  });

  const matTank = makeMat('mat_tank_paint', 'primary_surface', {
    color: pal.tank,
    roughness: 0.28,
    metalness: pal.tankMetal,
    hdrMetalness: colorway === 'marine_chrome' ? 0.90 : 0.22,
    clearcoat: 0.42,
    clearcoatRoughness: 0.18
  });
  const matCabinet = makeMat('mat_cabinet_body', 'secondary_trim', {
    color: pal.cabinet,
    roughness: 0.46,
    metalness: 0.28,
    hdrMetalness: 0.45,
    weathering: roleProfile.weatheringPreset
  });
  const matCabTrim = makeMat('mat_cabinet_trim', 'secondary_trim', {
    color: pal.cabinetTrim,
    roughness: 0.42,
    metalness: 0.22
  });
  const matBracket = makeMat('mat_dark_steel', 'metal_hardware', {
    color: pal.bracket,
    roughness: 0.40,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_hose', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPin = makeMat('mat_safety_pin', 'metal_hardware', {
    color: pal.pin,
    roughness: 0.32,
    metalness: 0.44,
    hdrMetalness: 0.72
  });
  const matGlass = makeMat('mat_safety_glass', 'glass_clear', {
    color: '#B8E4F9',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tank_paint) {
      matByName.mat_tank_paint.color.set(p.tank);
      setBasePbr(matByName.mat_tank_paint, {
        metalness: p.tankMetal,
        hdrMetalness: applied.colorway === 'marine_chrome' ? 0.90 : 0.22
      });
    }
    if (matByName.mat_cabinet_body) matByName.mat_cabinet_body.color.set(p.cabinet);
    if (matByName.mat_cabinet_trim) matByName.mat_cabinet_trim.color.set(p.cabinetTrim);
    if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.bracket);
    if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
    if (matByName.mat_rubber_hose) matByName.mat_rubber_hose.color.set(p.rubber);
    if (matByName.mat_safety_pin) matByName.mat_safety_pin.color.set(p.pin);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_glow, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_glow, bHex, 1.45);
    }
  });

  const matLabelDecal = makeCanvasDecal('mat_tank_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#B81D24';
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE EXTINGUISHER', w * 0.5, 26, w - 24);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('DRY CHEMICAL · CLASS A B C', w * 0.5, 72, w - 24);

    const badges = [
      { x: 56, col: '#2F8F46', txt: 'A' },
      { x: 128, col: '#C92A2A', txt: 'B' },
      { x: 200, col: '#1E6BB8', txt: 'C' }
    ];
    for (const b of badges) {
      ctx2d.fillStyle = b.col;
      ctx2d.fillRect(b.x - 22, 92, 44, 42);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(b.txt, b.x, 114, 38);
    }

    ctx2d.fillStyle = '#2B313A';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('1. PULL SAFETY PIN', 22, 160, w - 44);
    ctx2d.fillText('2. AIM NOZZLE AT BASE', 22, 184, w - 44);
    ctx2d.fillText('3. SQUEEZE LEVER & SWEEP', 22, 208, w - 44);

    ctx2d.fillStyle = '#1C2026';
    for (let i = 0; i < 18; i++) {
      ctx2d.fillRect(26 + i * 11, 226, (i % 3 === 0 ? 5 : 2), 18);
    }
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F6F7F9';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 12;
    ctx2d.strokeStyle = '#D92D20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 0.78, Math.PI * 1.28);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1E9E49';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.28, Math.PI * 1.72);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D92D20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.72, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1B2028';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.14, cy - rad * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1B2028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.52, w * 0.5);
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.05, clipCircle: true });

  const matSignDecal = makeCanvasDecal('mat_fire_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C92A2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE SAFETY', w * 0.5, h * 0.52, w - 30);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.06 });

  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  if (hasCabinet) {
    const cabGeo = makeRecessedPanel(
      L.cabW, L.cabH, L.cabD,
      L.cabWall, L.cabD - L.backThick, 0.008 * S,
      { upAxis: '+z' }
    );
    const cabMesh = markNamedPart(makeMesh('safety_cabinet_body', cabGeo, matCabinet));
    cabMesh.position.set(0, L.cabH * 0.5, L.cabD * 0.5);
    animGroup.add(cabMesh);
    cabGeo.dispose();

    const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.4));
    for (const [ri, ry] of [L.cabH * 0.18, L.cabH * 0.82].entries()) {
      const rail = makeMesh(`cabinet_rear_rail_${ri + 1}`, rearRailGeo, matBracket);
      rail.position.set(0, ry, 0.006 * S);
      animGroup.add(rail);
    }
    rearRailGeo.dispose();

    const louverGeo = makeRoundedBox(0.010 * S, 0.012 * S, L.cabD * 0.42, 0.003 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (let li = 0; li < 3; li++) {
        const lv = makeMesh(`cabinet_vent_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matBracket);
        lv.position.set(sx * (L.cabW * 0.5 + 0.003 * S), L.cabH * 0.72 + li * 0.026 * S, L.cabD * 0.50);
        animGroup.add(lv);
      }
    }
    louverGeo.dispose();

    const beaconBarGeo = makeRoundedBox(L.cabW * 0.56, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.2);
    const beaconBar = markNamedPart(makeMesh('cabinet_status_beacon', beaconBarGeo, matBeacon, false));
    beaconBar.position.set(0, L.cabH + 0.006 * S, L.cabD * 0.62);
    animGroup.add(beaconBar);
    beaconBarGeo.dispose();

    const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.62, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    const beaconCap = makeMesh('cabinet_beacon_housing', beaconCapGeo, matBracket);
    beaconCap.position.set(0, L.cabH - 0.002 * S, L.cabD * 0.62);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabH * 0.5, L.doorHingeZ], {
      role: 'cabinet_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorW = L.cabW - 0.016 * S;
    const doorH = L.cabH - 0.016 * S;
    const frameW = 0.036 * S;
    const topRailH = 0.072 * S;
    const botRailH = 0.044 * S;
    const doorCx = doorW * 0.5 - 0.004 * S;

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, topRailH, L.doorThick, 0.006 * S, 1, 2.4));
    const topRail = markNamedPart(makeMesh('cabinet_door_top_rail', topRailGeo, matCabTrim));
    topRail.position.set(doorCx, doorH * 0.5 - topRailH * 0.5, L.doorThick * 0.5);
    doorOffset.add(topRail);
    topRailGeo.dispose();

    mountSurfaceDecal('cabinet_door_header_sign', topRail, matSignDecal, [doorW * 0.80, topRailH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: doorOffset
    });

    const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, botRailH, L.doorThick, 0.006 * S, 1, 2.4));
    const botRail = makeMesh('cabinet_door_bot_rail', botRailGeo, matCabTrim);
    botRail.position.set(doorCx, -doorH * 0.5 + botRailH * 0.5, L.doorThick * 0.5);
    doorOffset.add(botRail);
    botRailGeo.dispose();

    const sideRailH = doorH - topRailH - botRailH;
    const sideRailY = (botRailH - topRailH) * 0.5;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, sideRailH + 0.004 * S, L.doorThick - 0.002 * S, 0.005 * S, 1, 2.4));
    for (const [si, sx] of [doorCx - doorW * 0.5 + frameW * 0.5, doorCx + doorW * 0.5 - frameW * 0.5].entries()) {
      const sRail = makeMesh(`cabinet_door_side_${si === 0 ? 'l' : 'r'}`, sideRailGeo, matCabTrim);
      sRail.position.set(sx, sideRailY, L.doorThick * 0.5);
      doorOffset.add(sRail);
    }
    sideRailGeo.dispose();

    const glassW = doorW - frameW * 2 + 0.008 * S;
    const glassH = sideRailH + 0.008 * S;
    const glassGeo = makeRoundedBox(glassW, glassH, 0.006 * S, 0.002 * S, 1, 2.0);
    const glassPane = markNamedPart(makeMesh('cabinet_door_glass', glassGeo, matGlass, false));
    glassPane.position.set(doorCx, sideRailY, L.doorThick * 0.45);
    doorOffset.add(glassPane);
    glassGeo.dispose();

    const handlePts = [
      [doorCx + doorW * 0.5 - frameW * 0.48, 0.052 * S, L.doorThick * 0.85],
      [doorCx + doorW * 0.5 - frameW * 0.48, 0.048 * S, L.doorThick + 0.028 * S],
      [doorCx + doorW * 0.5 - frameW * 0.48, -0.048 * S, L.doorThick + 0.028 * S],
      [doorCx + doorW * 0.5 - frameW * 0.48, -0.052 * S, L.doorThick * 0.85]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 12, 8);
    const handleMesh = markNamedPart(makeMesh('cabinet_door_handle', handleGeo, matBrass));
    doorOffset.add(handleMesh);
    handleGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 8);
    for (const [hi, hy] of [-doorH * 0.30, doorH * 0.30].entries()) {
      const hPin = makeMesh(`cabinet_hinge_${hi + 1}`, hingeGeo, matBrass);
      hPin.position.set(L.doorHingeX, L.cabH * 0.5 + hy, L.doorHingeZ + 0.004 * S);
      animGroup.add(hPin);
    }
    hingeGeo.dispose();

    const hammerClipGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.2);
    const hammerClip = makeMesh('break_glass_hammer_clip', hammerClipGeo, matBracket);
    hammerClip.position.set(L.cabW * 0.5 + 0.008 * S, L.cabH * 0.46, L.cabD * 0.66);
    animGroup.add(hammerClip);
    hammerClipGeo.dispose();

    const hammerHandleGeo = makeRoundedBox(0.012 * S, 0.115 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const hammerHandle = makeMesh('break_glass_hammer_handle', hammerHandleGeo, matTank);
    hammerHandle.position.set(L.cabW * 0.5 + 0.018 * S, L.cabH * 0.43, L.cabD * 0.66);
    animGroup.add(hammerHandle);
    hammerHandleGeo.dispose();

    const hammerHeadGeo = makeLatheProfile([
      [0, -0.028 * S], [0.004 * S, -0.026 * S], [0.011 * S, -0.008 * S],
      [0.011 * S, 0.008 * S], [0.004 * S, 0.026 * S], [0, 0.028 * S]
    ], 10);
    hammerHeadGeo.rotateX(Math.PI / 2);
    const hammerHead = makeMesh('break_glass_hammer_head', hammerHeadGeo, matBrass);
    hammerHead.position.set(L.cabW * 0.5 + 0.018 * S, L.cabH * 0.43 + 0.056 * S, L.cabD * 0.66);
    animGroup.add(hammerHead);
    hammerHeadGeo.dispose();
  } else {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.backThick, 0.010 * S, 2, 2.4));
    const plateMesh = markNamedPart(makeMesh('wall_mount_backplate', plateGeo, matCabinet));
    plateMesh.position.set(0, L.plateH * 0.5, L.backThick * 0.5);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(
          sx * (L.plateW * 0.5 - 0.024 * S),
          L.plateH * 0.5 + sy * (L.plateH * 0.5 - 0.024 * S),
          L.backThick + 0.004 * S
        );
        animGroup.add(bolt);
      }
    }

    const signW = L.plateW * 0.90;
    const signH = 0.072 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.016 * S, 0.005 * S, 1, 2.3));
    const signBoard = markNamedPart(makeMesh('wall_header_sign', signGeo, matCabTrim));
    signBoard.position.set(0, L.plateH - signH * 0.5 - 0.018 * S, L.backThick + 0.006 * S);
    animGroup.add(signBoard);
    signGeo.dispose();

    mountSurfaceDecal('wall_header_sign_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const beaconGeo = makeRoundedBox(signW * 0.60, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const beacon = markNamedPart(makeMesh('bracket_status_beacon', beaconGeo, matBeacon, false));
    beacon.position.set(0, L.plateH + 0.004 * S, L.backThick * 0.65);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }
  boltGeo.dispose();

  const shelfD = L.rTank * 2 + 0.036 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.15, 0.022 * S, shelfD, 0.006 * S, 1, 2.4));
  const shelfMesh = markNamedPart(makeMesh('extinguisher_cradle_shelf', shelfGeo, matBracket));
  shelfMesh.position.set(0, L.tankBaseY - 0.010 * S, L.backThick + shelfD * 0.5 - 0.006 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cradle_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.rTank * 0.72, L.tankBaseY - 0.014 * S, L.tankCenterZ + L.rTank * 0.45],
      [sx * L.rTank * 0.72, Math.max(0.014 * S, L.tankBaseY - 0.055 * S), L.backThick - 0.004 * S],
      0.009 * S, matBracket, { embed: 0.008 * S, parent: animGroup }
    );
  }

  for (const [ci, cyFrac] of [0.34, 0.68].entries()) {
    const cy = L.tankBaseY + L.tankH * cyFrac;
    const clampPts = [];
    const rClamp = L.rTank + 0.008 * S;
    for (let k = 0; k <= 12; k++) {
      const ang = -Math.PI * 0.62 + (k / 12) * Math.PI * 1.24;
      clampPts.push([Math.sin(ang) * rClamp, cy, L.tankCenterZ + Math.cos(ang) * rClamp]);
    }
    const clampGeo = makeTaperedTube(clampPts, 0.0075 * S, 14, 8, { profile: 'strap', aspect: 1.8 });
    const clampMesh = makeMesh(`tank_retention_clamp_${ci + 1}`, clampGeo, matBracket);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const standGeo = makeRoundedBox(L.rTank * 1.15, 0.024 * S, L.tankCenterZ - L.backThick + 0.012 * S, 0.005 * S, 1, 2.3);
    const stand = makeMesh(`tank_clamp_standoff_${ci + 1}`, standGeo, matBracket);
    stand.position.set(0, cy, L.backThick + (L.tankCenterZ - L.backThick) * 0.5 - 0.004 * S);
    animGroup.add(stand);
    standGeo.dispose();
  }

  const tankProfile = [
    [0, 0],
    [L.rTank * 0.92, 0],
    [L.rTank * 0.99, 0.014 * S],
    [L.rTank, 0.036 * S],
    [L.rTank * 1.005, L.tankH * 0.45],
    [L.rTank, L.tankH * 0.78],
    [L.rTank * 0.92, L.tankH * 0.85],
    [L.rTank * 0.74, L.tankH * 0.91],
    [L.rTank * 0.46, L.tankH * 0.955],
    [L.rNeck * 1.12, L.tankH * 0.975],
    [L.rNeck, L.tankH],
    [0, L.tankH]
  ];
  const tankGeo = makeLatheProfile(tankProfile, 24);
  const tankMesh = markNamedPart(makeMesh('extinguisher_cylinder', tankGeo, matTank));
  tankMesh.position.set(0, L.tankBaseY, L.tankCenterZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  mountSurfaceDecal('extinguisher_instruction_label', tankMesh, matLabelDecal, [L.rTank * 1.48, L.tankH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const bootProfile = [
    [0, 0],
    [L.rTank * 1.03, 0],
    [L.rTank * 1.055, 0.010 * S],
    [L.rTank * 1.045, L.bootH],
    [L.rTank * 0.94, L.bootH],
    [0, L.bootH * 0.85]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 20);
  const bootMesh = markNamedPart(makeMesh('extinguisher_base_boot', bootGeo, matRubber));
  bootMesh.position.set(0, L.tankBaseY - 0.003 * S, L.tankCenterZ);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const collarProfile = [
    [0, 0],
    [L.rNeck * 1.38, 0],
    [L.rNeck * 1.44, 0.010 * S],
    [L.rNeck * 1.36, 0.024 * S],
    [L.rNeck * 1.05, 0.028 * S],
    [0, 0.028 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, 16);
  const collarMesh = makeMesh('valve_neck_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.valveBaseY - 0.008 * S, L.tankCenterZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.valveH, 0.048 * S, 0.010 * S, 2, 2.4));
  const valveBody = markNamedPart(makeMesh('valve_head_body', valveBodyGeo, matBrass));
  valveBody.position.set(0, L.valveBaseY + L.valveH * 0.48, L.tankCenterZ);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const carryPts = [
    [0.018 * S, 0.010 * S],
    [0.108 * S, -0.018 * S],
    [0.116 * S, -0.030 * S],
    [0.098 * S, -0.036 * S],
    [0.018 * S, -0.008 * S]
  ];
  const carryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(carryPts, 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
  const carryHandle = markNamedPart(makeMesh('valve_carry_handle', carryGeo, matBracket));
  carryHandle.position.set(0, L.valveBaseY + L.valveH * 0.34, L.tankCenterZ);
  animGroup.add(carryHandle);
  carryGeo.dispose();

  const leverPreviewRad = hasCabinet ? 0 : openAmount * 0.32;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverHingeX, L.leverHingeY, L.tankCenterZ], {
    role: 'squeeze_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-24, 0] },
    defaultOpenRatio: hasCabinet ? 0 : openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_squeeze_offset', { rot: [0, 0, -leverPreviewRad] });

  const leverPts = [
    [-0.012 * S, 0.008 * S],
    [0.095 * S, 0.036 * S],
    [0.104 * S, 0.026 * S],
    [0.090 * S, 0.016 * S],
    [-0.012 * S, -0.008 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
  const leverMesh = markNamedPart(makeMesh('valve_squeeze_lever', leverGeo, matTank));
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const pinShaftGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.044 * S, 8);
  pinShaftGeo.rotateX(Math.PI / 2);
  const pinShaft = makeMesh('safety_pin_shaft', pinShaftGeo, matPin);
  pinShaft.position.set(L.leverHingeX + 0.004 * S, L.leverHingeY - 0.006 * S, L.tankCenterZ + 0.006 * S);
  animGroup.add(pinShaft);
  pinShaftGeo.dispose();

  const pinRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 8, 16);
  const pinRing = markNamedPart(makeMesh('safety_pull_ring', pinRingGeo, matPin));
  pinRing.position.set(L.leverHingeX + 0.004 * S, L.leverHingeY - 0.006 * S, L.tankCenterZ + 0.036 * S);
  pinRing.rotation.y = Math.PI * 0.25;
  animGroup.add(pinRing);
  pinRingGeo.dispose();

  const gaugeBezelProfile = [
    [0, 0],
    [L.rGauge * 0.65, 0],
    [L.rGauge * 0.65, 0.012 * S],
    [L.rGauge * 1.05, 0.014 * S],
    [L.rGauge * 1.08, 0.026 * S],
    [L.rGauge * 0.96, 0.028 * S],
    [0, 0.028 * S]
  ];
  const gaugeGeo = makeLatheProfile(gaugeBezelProfile, 18);
  gaugeGeo.rotateX(Math.PI / 2);
  const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeGeo, matBrass));
  gaugeMesh.position.set(0, L.valveMidY + 0.004 * S, L.tankCenterZ + 0.016 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const portGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.017 * S, 0.020 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  portGeo.rotateZ(Math.PI / 2);
  const portMesh = makeMesh('hose_discharge_port', portGeo, matBrass);
  portMesh.position.set(-0.020 * S, L.valveMidY - 0.004 * S, L.tankCenterZ);
  animGroup.add(portMesh);
  portGeo.dispose();

  const hoseStartX = -0.042 * S;
  const hoseLoopX = -(L.rTank + 0.028 * S);
  const hoseBotY = L.tankBaseY + L.tankH * 0.24;
  const hosePts = [
    [hoseStartX, L.valveMidY - 0.004 * S, L.tankCenterZ],
    [hoseLoopX + 0.008 * S, L.valveBaseY + 0.012 * S, L.tankCenterZ + 0.010 * S],
    [hoseLoopX, L.tankBaseY + L.tankH * 0.68, L.tankCenterZ + 0.018 * S],
    [hoseLoopX - 0.002 * S, L.tankBaseY + L.tankH * 0.40, L.tankCenterZ + 0.022 * S],
    [hoseLoopX + 0.004 * S, hoseBotY + 0.065 * S, L.tankCenterZ + 0.028 * S]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, 18, 10);
  const hoseMesh = markNamedPart(makeMesh('discharge_rubber_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const nozzleY = hoseBotY;
  const nozzleX = hoseLoopX + 0.004 * S;
  const nozzleZ = L.tankCenterZ + 0.028 * S;
  const nozzleProfile = [
    [0, 0.072 * S],
    [L.rHose * 1.15, 0.072 * S],
    [L.rHose * 1.25, 0.052 * S],
    [0.024 * S, 0.008 * S],
    [0.026 * S, 0],
    [0.021 * S, 0],
    [0.016 * S, 0.026 * S],
    [0, 0.028 * S]
  ];
  const nozzleGeo = makeLatheProfile(nozzleProfile, 16);
  const nozzleMesh = markNamedPart(makeMesh('discharge_horn_nozzle', nozzleGeo, matRubber));
  nozzleMesh.position.set(nozzleX, nozzleY, nozzleZ);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const hoseClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.3));
  const hoseClip = makeMesh('hose_retainer_clip', hoseClipGeo, matBracket);
  hoseClip.position.set(-(L.rTank + 0.014 * S), L.tankBaseY + L.tankH * 0.44, L.tankCenterZ + 0.016 * S);
  animGroup.add(hoseClip);
  hoseClipGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.tankBaseY + L.tankH * 0.5, L.tankCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasCabinet ? (L.cabH + 0.014 * S) : (L.plateH + 0.010 * S), hasCabinet ? L.cabD * 0.5 : L.backThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('muzzle_fx', animGroup, [nozzleX, nozzleY - 0.004 * S, nozzleZ], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_extinguisher_station',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}