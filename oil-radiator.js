// Asset: oil_radiator | Pack: interior | OpenPoly3D V1.0 Recipe
// Portable oil-filled radiator heater with sculpted pressed-steel fins, swivel casters, rotary thermostat dial, and optional chrome towel warming rack.

export const meta = {
  id: 'oil_radiator',
  name: 'Oil Radiator',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'room_heater', 'rotary_thermostat', 'customizable_colorway'],
  sceneTags: ['interior', 'appliance', 'heater', 'radiator', 'home', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top warming zone above fin bank for draped towel or small humidifier tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_classic',
      options: ['ivory_classic', 'matte_charcoal', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 5,
      max: 11,
      step: 2
    },
    hasTowelRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    heatLevel: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 9-Fin Ivory',
      values: { colorway: 'ivory_classic', accentColor: '', finCount: 9, hasTowelRack: true, heatLevel: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 5-Fin Studio',
      values: { colorway: 'retro_mint', accentColor: '', finCount: 5, hasTowelRack: false, heatLevel: 0.25, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 11-Fin Charcoal',
      values: { colorway: 'matte_charcoal', accentColor: '', finCount: 11, hasTowelRack: true, heatLevel: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night High-Heat Mode',
      values: { colorway: 'matte_charcoal', accentColor: '#FF6B2B', finCount: 9, hasTowelRack: false, heatLevel: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Mint 7-Fin',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', finCount: 7, hasTowelRack: true, heatLevel: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_standing_fan',
    'ceramic_space_heater',
    'smart_air_purifier',
    'nordic_floor_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_classic', 'matte_charcoal', 'retro_mint'], 'ivory_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawFinCount = clampInt(options.finCount, 5, 11, 9);
  const finCount = rawFinCount % 2 === 0 ? Math.min(11, rawFinCount + 1) : rawFinCount;
  const hasTowelRack = options.hasTowelRack !== undefined ? Boolean(options.hasTowelRack) : true;
  const heatLevel = clamp(options.heatLevel, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, finCount, hasTowelRack, heatLevel, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const PALETTES = {
    ivory_classic:  { body: '#ECE7DC', trim: '#464D58', metal: '#C4CED8', rubber: '#2C3038', glow: '#FF6B2B' },
    matte_charcoal: { body: '#363C46', trim: '#22262E', metal: '#D4A24C', rubber: '#1C1F26', glow: '#FF9E2C' },
    retro_mint:     { body: '#98C4B4', trim: '#E5DCCB', metal: '#C6D0DA', rubber: '#373D47', glow: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheel = 0.022 * S;
  const wheelW = 0.015 * S;
  const casterTotalH = 0.054 * S;
  const barW = 0.27 * S;
  const barH = 0.020 * S;
  const barD = 0.036 * S;
  const barY = casterTotalH + barH * 0.5;
  const finW = 0.145 * S;
  const finH = 0.52 * S;
  const finThick = 0.020 * S;
  const finPitch = 0.046 * S;
  const panelW = finW + 0.014 * S;
  const panelH = finH + 0.012 * S;
  const panelD = 0.082 * S;
  const bankSpanZ = (finCount - 1) * finPitch;
  const totalD = panelD + bankSpanZ + finThick + 0.026 * S;
  const zPanelCenter = totalD * 0.5 - panelD * 0.5;
  const zPanelFront = zPanelCenter + panelD * 0.5;
  const zFin0 = zPanelCenter - panelD * 0.5 - finPitch * 0.52;
  const zFinLast = zFin0 - bankSpanZ;
  const finBotY = casterTotalH + barH + 0.026 * S;
  const finMidY = finBotY + finH * 0.5;
  const finTopY = finBotY + finH;
  const yLowerPipe = finBotY + finH * 0.15;
  const yUpperPipe = finBotY + finH * 0.81;
  const rPipe = 0.023 * S;
  const rDial = 0.024 * S;
  const rRail = 0.0075 * S;

  const L = strictLayout({
    S, finCount, hasTowelRack,
    rWheel, wheelW, casterTotalH, barW, barH, barD, barY,
    finW, finH, finThick, finPitch, panelW, panelH, panelD,
    bankSpanZ, totalD, zPanelCenter, zPanelFront, zFin0, zFinLast,
    finBotY, finMidY, finTopY, yLowerPipe, yUpperPipe, rPipe, rDial, rRail
  });

  const dayGlow = 0.25 + heatLevel * 0.35;
  const nightGlow = 1.15 + heatLevel * 0.55;

  const matBody = makeMat('mat_radiator_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    clearcoat: 0.22, clearcoatRoughness: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_radiator_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_radiator_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_radiator_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_radiator_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: glowHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: glowHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    const hl = clamp(applied.heatLevel, 0, 1, 0.5);
    if (matByName.mat_radiator_body) matByName.mat_radiator_body.color.set(p.body);
    if (matByName.mat_radiator_trim) matByName.mat_radiator_trim.color.set(p.trim);
    if (matByName.mat_radiator_metal) matByName.mat_radiator_metal.color.set(p.metal);
    if (matByName.mat_radiator_rubber) matByName.mat_radiator_rubber.color.set(p.rubber);
    if (matByName.mat_radiator_glow) {
      matByName.mat_radiator_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radiator_glow, gHex, 0.25 + hl * 0.35);
      setNightEmissive(matByName.mat_radiator_glow, gHex, 1.15 + hl * 0.55);
    }
  });

  // 1. Continuous Upper & Lower Oil Manifold Pipes
  const pipeZStart = L.zFinLast - 0.010 * S;
  const pipeZEnd = L.zPanelCenter + 0.010 * S;
  const upperPipe = markNamedPart(makeStrutBetween(
    'radiator_manifold_upper',
    [0, L.yUpperPipe, pipeZStart], [0, L.yUpperPipe, pipeZEnd],
    L.rPipe, matBody, { radialSeg: 12, embed: 0.0, parent: animGroup }
  ));
  const lowerPipe = markNamedPart(makeStrutBetween(
    'radiator_manifold_lower',
    [0, L.yLowerPipe, pipeZStart], [0, L.yLowerPipe, pipeZEnd],
    L.rPipe, matBody, { radialSeg: 12, embed: 0.0, parent: animGroup }
  ));
  void upperPipe;
  void lowerPipe;

  // Rear chrome manifold end caps
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPipe * 1.05, 0], [L.rPipe * 1.05, 0.012 * S],
    [L.rPipe * 0.72, 0.020 * S], [0, 0.022 * S]
  ], 12));
  for (const [tag, py] of [['upper', L.yUpperPipe], ['lower', L.yLowerPipe]]) {
    const cap = makeMesh(`radiator_rear_cap_${tag}`, capGeo, matMetal);
    cap.rotation.x = -Math.PI * 0.5;
    cap.position.set(0, py, L.zFinLast - L.finThick * 0.5 - 0.002 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 2. Sculpted Pressed-Steel Radiator Fin Bank
  const halfFinW = L.finW * 0.5;
  const halfFinH = L.finH * 0.5;
  const finPts = [
    [-halfFinW, -halfFinH],
    [halfFinW, -halfFinH],
    [halfFinW, halfFinH],
    [-halfFinW, halfFinH]
  ];
  const finBladeGeo = makeBeveledExtrude(finPts, L.finThick, 0.0055 * S, {
    axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 3, bevelSegments: 2
  });
  const finRibGeo = makeRoundedBox(
    L.finW * 0.34, L.finH * 0.70, L.finThick + 0.008 * S,
    0.008 * S, 1, sm
  );
  const finCollarGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 1.24, 0], [L.rPipe * 1.24, L.finThick + 0.012 * S], [0, L.finThick + 0.012 * S]
  ], 10);

  for (let i = 0; i < L.finCount; i++) {
    const fz = L.zFin0 - i * L.finPitch;
    const blade = makeMesh(`radiator_fin_${i + 1}`, finBladeGeo, matBody);
    blade.position.set(0, L.finMidY, fz);
    if (i === 0 || i === L.finCount - 1) markNamedPart(blade);
    animGroup.add(blade);

    const rib = makeMesh(`radiator_fin_rib_${i + 1}`, finRibGeo, matBody);
    rib.position.set(0, L.finMidY, fz);
    animGroup.add(rib);

    if (i === 0 || i === L.finCount - 1) {
      for (const [ctag, py] of [['up', L.yUpperPipe], ['lo', L.yLowerPipe]]) {
        const col = makeMesh(`radiator_fin_collar_${i + 1}_${ctag}`, finCollarGeo, matMetal);
        col.rotation.x = Math.PI * 0.5;
        col.position.set(0, py, fz - (L.finThick + 0.012 * S) * 0.5);
        animGroup.add(col);
      }
    }
  }
  finBladeGeo.dispose();
  finRibGeo.dispose();
  finCollarGeo.dispose();

  // Rear carry grip recess on last fin for back_34 visual detail
  const rearGripGeo = makeRecessedPanel(
    L.finW * 0.52, 0.044 * S, 0.016 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }
  );
  const rearGrip = makeMesh('radiator_rear_grip', rearGripGeo, matTrim);
  rearGrip.position.set(0, L.finTopY - 0.068 * S, L.zFinLast - L.finThick * 0.5 - 0.004 * S);
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  // 3. Caster Crossbars, Mounting Saddles & 4 Swivel Caster Assemblies
  const zBarFront = L.zFin0 - L.finPitch * 0.5;
  const zBarRear = L.zFinLast + L.finPitch * 0.5;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.007 * S, 2, sm));
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.82, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34], [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.82, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 12);
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.38, L.rWheel * 0.38, L.wheelW + 0.004 * S, 8);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.012 * S, 0.026 * S, L.rWheel * 1.65, 0.005 * S, 1, 2.5));
  const stemGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.022 * S, 8);

  for (const [bTag, bz] of [['front', zBarFront], ['rear', zBarRear]]) {
    const bar = markNamedPart(makeMesh(`caster_bar_${bTag}`, barGeo, matBody));
    bar.position.set(0, L.barY, bz);
    animGroup.add(bar);

    // Twin structural U-brackets bridging crossbar solidly into lower oil manifold
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `caster_bracket_${bTag}_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.026 * S, L.barY + L.barH * 0.25, bz],
        [sx * 0.012 * S, L.yLowerPipe, bz],
        0.009 * S, matMetal, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    for (const sx of [-1, 1]) {
      const cTag = `${bTag}_${sx > 0 ? 'l' : 'r'}`;
      const cx = sx * (L.barW * 0.5 - 0.028 * S);

      const wheel = makeMesh(`caster_wheel_${cTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, bz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${cTag}`, hubGeo, matMetal);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, bz);
      animGroup.add(hub);

      const fork = makeMesh(`caster_fork_${cTag}`, forkGeo, matTrim);
      fork.position.set(cx, L.rWheel + 0.015 * S, bz);
      animGroup.add(fork);

      const stem = makeMesh(`caster_stem_${cTag}`, stemGeo, matMetal);
      stem.position.set(cx, L.casterTotalH - 0.004 * S, bz);
      animGroup.add(stem);
    }
  }
  barGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose(); stemGeo.dispose();

  // 4. Front Control Panel Housing (+Z)
  const panelGeo = makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.018 * S, 2, sm);
  const panelMesh = markNamedPart(makeMesh('radiator_control_housing', panelGeo, matBody));
  panelMesh.position.set(0, L.finMidY, L.zPanelCenter);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  // Top carry handle pocket & top ventilation louver trim
  const handlePocketGeo = makeRecessedPanel(
    L.panelW * 0.62, 0.044 * S, 0.026 * S, 0.009 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }
  );
  const handlePocket = markNamedPart(makeMesh('radiator_carry_handle', handlePocketGeo, matTrim));
  handlePocket.position.set(0, L.finTopY - 0.042 * S, L.zPanelFront - 0.005 * S);
  animGroup.add(handlePocket);
  handlePocketGeo.dispose();

  const topVentBaseGeo = makeRoundedBox(L.panelW * 0.68, 0.010 * S, L.panelD * 0.46, 0.004 * S, 1, 2.5);
  const topVentBase = makeMesh('radiator_top_vent_frame', topVentBaseGeo, matTrim);
  topVentBase.position.set(0, L.finTopY + 0.006 * S, L.zPanelCenter - 0.004 * S);
  animGroup.add(topVentBase);
  topVentBaseGeo.dispose();

  const ventGlowStripGeo = makeRoundedBox(L.panelW * 0.56, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const ventGlowStrip = makeMesh('radiator_top_heat_glow', ventGlowStripGeo, matGlow, false);
  ventGlowStrip.position.set(0, L.finTopY + 0.010 * S, L.zPanelCenter - 0.004 * S);
  animGroup.add(ventGlowStrip);
  ventGlowStripGeo.dispose();

  // Recessed Control Bay (+Z)
  const bayW = L.panelW * 0.76;
  const bayH = 0.175 * S;
  const bayD = 0.018 * S;
  const bayY = L.finMidY + 0.088 * S;
  const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.010 * S, 0.011 * S, 0.004 * S, { upAxis: '+z' });
  const controlBay = markNamedPart(makeMesh('radiator_control_bay', bayGeo, matTrim));
  controlBay.position.set(0, bayY, L.zPanelFront + 0.004 * S);
  animGroup.add(controlBay);
  bayGeo.dispose();

  // Thermostat Dial Scale Decal (circular, clipCircle: true)
  const dialY = bayY + 0.032 * S;
  const zBayFloor = L.zPanelFront + 0.004 * S + bayD * 0.5 - 0.011 * S;
  const matDialScale = makeCanvasDecal('mat_thermostat_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
    ctx2d.strokeStyle = '#D8E0EA';
    ctx2d.lineWidth = 5;
    for (let t = 0; t <= 6; t++) {
      const a = (-2.25 + (t / 6) * 4.5) - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78);
      ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF6B2B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, -0.5, 0.75);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX', cx, h - 18, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.05 });

  const dialBackplateGeo = new THREE.CylinderGeometry(L.rDial * 1.48, L.rDial * 1.48, 0.006 * S, 16);
  const dialBackplate = makeMesh('thermostat_scale_plate', dialBackplateGeo, matTrim);
  dialBackplate.rotation.x = Math.PI * 0.5;
  dialBackplate.position.set(0, dialY, zBayFloor + 0.003 * S);
  animGroup.add(dialBackplate);
  dialBackplateGeo.dispose();

  mountSurfaceDecal('thermostat_scale_decal', dialBackplate, matDialScale, [L.rDial * 2.7, L.rDial * 2.7], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Zeroed Rotary Thermostat Dial Pivot
  const dialPivot = markNamedPart(mountPivotAtLocal('thermostat_dial_pivot', animGroup, [0, dialY, zBayFloor + 0.006 * S], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'thermostat_dial_offset', {
    rot: [0, 0, (0.5 - heatLevel) * 2.1]
  });

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 0.94, 0.018 * S],
    [L.rDial * 0.78, 0.022 * S], [0, 0.022 * S]
  ], 14));
  const knobMesh = makeMesh('thermostat_knob', knobGeo, matBody);
  knobMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(knobMesh);
  knobGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rDial * 1.55, 0.010 * S, 0.0025 * S, 1, 2.5));
  const pointerMesh = makeMesh('thermostat_pointer', pointerGeo, matMetal);
  pointerMesh.position.set(0, 0, 0.022 * S);
  dialOffset.add(pointerMesh);
  pointerGeo.dispose();

  // Twin Power Rocker Switches (I / II) & Glowing Pilot LED
  const swY = bayY - 0.044 * S;
  const swGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const swLensGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  for (const [idx, sx] of [[1, -0.024 * S], [2, 0.012 * S]]) {
    const sw = makeMesh(`power_rocker_switch_${idx}`, swGeo, matGlow, false);
    sw.position.set(sx, swY, zBayFloor + 0.008 * S);
    sw.rotation.x = idx === 1 ? -0.18 : 0.14;
    animGroup.add(sw);

    const lens = makeMesh(`power_switch_cap_${idx}`, swLensGeo, matTrim);
    lens.position.set(sx, swY - 0.008 * S, zBayFloor + 0.014 * S);
    animGroup.add(lens);
  }
  swGeo.dispose();
  swLensGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0095 * S, 0.008 * S, 10);
  const ledBezel = makeMesh('pilot_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0.038 * S, swY, zBayFloor + 0.004 * S);
  const ledBulb = makeMesh('pilot_led_bulb', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
  ledBulb.position.set(0.038 * S, swY, zBayFloor + 0.009 * S);
  animGroup.add(ledBezel, ledBulb);
  ledBezelGeo.dispose();

  // Front Brand & Safety Rating Decal
  const matSpecDecal = makeCanvasDecal('mat_radiator_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THERM-OIL 2000W', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DO NOT COVER · THERMAL SAFE', w * 0.5, 86, w - 28);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('radiator_spec_badge', panelMesh, matSpecDecal, [L.panelW * 0.72, 0.046 * S], {
    face: '+z', offsetUV: [0, -0.042 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Lower Front Cord-Wrap Cleats, Coiled Power Cord & Molded Plug
  const cordCenterY = L.finBotY + 0.108 * S;
  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.5));
  const hookFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.040 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  for (const [hTag, hy] of [['top', cordCenterY + 0.048 * S], ['bot', cordCenterY - 0.048 * S]]) {
    const hook = makeMesh(`cord_wrap_hook_${hTag}`, hookGeo, matTrim);
    hook.position.set(0, hy, L.zPanelFront + 0.012 * S);
    const flange = makeMesh(`cord_wrap_flange_${hTag}`, hookFlangeGeo, matTrim);
    flange.position.set(0, hy + (hTag === 'top' ? 0.008 * S : -0.008 * S), L.zPanelFront + 0.028 * S);
    animGroup.add(hook, flange);
  }
  hookGeo.dispose();
  hookFlangeGeo.dispose();

  const cordPts = [];
  for (let k = 0; k < 16; k++) {
    const ang = (k / 16) * Math.PI * 2;
    cordPts.push([
      Math.cos(ang) * 0.034 * S,
      cordCenterY + Math.sin(ang) * 0.056 * S,
      L.zPanelFront + 0.017 * S
    ]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 24, 8, { closed: true });
  const cordMesh = markNamedPart(makeMesh('radiator_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const plugMesh = makeMesh('radiator_power_plug', plugGeo, matRubber);
  plugMesh.position.set(0.034 * S, cordCenterY - 0.012 * S, L.zPanelFront + 0.022 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // 5. Optional Clip-On Chrome Towel Warming Rack
  if (L.hasTowelRack) {
    const zRackFront = L.zFin0 - L.finPitch * 0.5;
    const zRackRear = L.zFinLast + L.finPitch * 0.5;
    const rackClampY = L.finTopY - 0.068 * S;
    const rackBarY = L.finTopY + 0.052 * S;
    const rackHalfX = L.finW * 0.5 + 0.044 * S;

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.finW + 0.018 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5));
    for (const [rTag, rz] of [['front', zRackFront], ['rear', zRackRear]]) {
      const clampBracket = makeMesh(`towel_rack_clamp_${rTag}`, clampGeo, matTrim);
      clampBracket.position.set(0, rackClampY, rz);
      animGroup.add(clampBracket);

      for (const sx of [-1, 1]) {
        makeStrutBetween(
          `towel_rack_arm_${rTag}_${sx > 0 ? 'l' : 'r'}`,
          [sx * (L.finW * 0.5 + 0.002 * S), rackClampY, rz],
          [sx * rackHalfX, rackBarY, rz],
          L.rRail * 0.92, matMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    clampGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rail = markNamedPart(makeStrutBetween(
        `towel_rack_rail_${sideTag}`,
        [sx * rackHalfX, rackBarY, zRackRear - 0.024 * S],
        [sx * rackHalfX, rackBarY, zRackFront + 0.024 * S],
        L.rRail, matMetal, { embed: 0.0, radialSeg: 10, parent: animGroup }
      ));
      void rail;
    }
  }

  // 6. Socket & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.finTopY + (L.hasTowelRack ? 0.058 * S : 0.006 * S), (L.zFin0 + L.zFinLast) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_oil_radiator_main',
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