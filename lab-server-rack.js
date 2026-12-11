// Asset: lab_server_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated front glass door + prismatic pull-out diagnostic blade tray + rear cooling & PDU

export const meta = {
  id: 'lab_server_rack',
  name: 'Lab Server Rack',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'sliding_blade_tray', 'status_telemetry', 'customizable_colorway'],
  sceneTags: ['lab', 'server', 'rack', 'cabinet', 'office', 'tech', 'datacenter', 'storage', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the server rack for stacking diagnostic monitors, routers, or small equipment',
    interior_socket: 'Inside the sliding diagnostic blade tray for mounting hot-swap drives or hardware modules',
    slot_1: 'Upper telemetry bay expansion slot for diagnostic sensors or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'datacenter_obsidian', 'research_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.48,
      max: 2.08,
      step: 0.10
    },
    bladeUnits: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasTopCooling: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Lab Rack',
      values: { colorway: 'clinical_white', accentColor: '', rackHeight: 1.88, bladeUnits: 6, hasTopCooling: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Edge Rack',
      values: { colorway: 'research_slate', accentColor: '', rackHeight: 1.48, bladeUnits: 4, hasTopCooling: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Height Service Open',
      values: { colorway: 'datacenter_obsidian', accentColor: '', rackHeight: 2.08, bladeUnits: 8, hasTopCooling: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Datacenter',
      values: { colorway: 'datacenter_obsidian', accentColor: '#00E5FF', rackHeight: 1.88, bladeUnits: 7, hasTopCooling: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Tower Lab Cabinet',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', rackHeight: 1.68, bladeUnits: 5, hasTopCooling: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'lab_diagnostic_console',
    'server_room_cooling_unit',
    'modular_cable_bridge',
    'mobile_crash_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'datacenter_obsidian', 'research_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.48, 2.08, 1.88);
  const bladeUnits = clampInt(options.bladeUnits, 4, 8, 6);
  const hasTopCooling = options.hasTopCooling !== undefined ? Boolean(options.hasTopCooling) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackHeight, bladeUnits, hasTopCooling, openAmount, nightMode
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
    clinical_white:      { shell: '#E6ECF2', frame: '#3A434F', blade: '#2B323C', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF', ok: '#3FB950', rubber: '#242830' },
    datacenter_obsidian: { shell: '#2E343E', frame: '#1F242C', blade: '#38404C', metal: '#9AA6B4', glass: '#72B8DF', glow: '#00E5FF', ok: '#3FB950', rubber: '#181B20' },
    research_slate:      { shell: '#637080', frame: '#323A45', blade: '#2A303A', metal: '#C4CFD9', glass: '#9CD8F2', glow: '#FF9E2C', ok: '#4ADE80', rubber: '#22262E' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = 0.76;
  const cabD = 0.82;
  const cabH = rackHeight;
  const footH = 0.068;
  const plinthH = 0.085;
  const topCapH = 0.072;
  const bodyH = cabH - footH - plinthH - topCapH;
  const bodyCenterY = footH + plinthH + bodyH * 0.5;
  const wallBorder = 0.052;
  const bayInnerW = cabW - wallBorder * 2;
  const bayInnerH = bodyH - wallBorder * 2;
  const bayRecessD = cabD * 0.78;
  const doorThick = 0.028;
  const doorHingeX = -cabW * 0.5 + 0.022;
  const doorHingeZ = cabD * 0.5 + 0.014;
  const doorW = cabW - 0.024;
  const doorH = bodyH - 0.022;
  const trayStroke = 0.34;
  const trayD = 0.52;
  const coolH = 0.145;
  const topStackY = hasTopCooling ? cabH + coolH : cabH;
  const slotPitch = (bayInnerH - 0.036) / bladeUnits;
  const bayBotY = bodyCenterY - bayInnerH * 0.5 + 0.018;
  const topBayY = bayBotY + (bladeUnits - 0.5) * slotPitch;
  const traySlotIdx = 1;
  const trayY = bayBotY + (traySlotIdx + 0.5) * slotPitch;
  const doorOpenRad = Math.min(1.0, openAmount * 2.0) * 1.85;
  const traySlideRatio = Math.max(0.0, (openAmount - 0.45) / 0.55);

  const L = strictLayout({
    cabW, cabD, cabH, footH, plinthH, topCapH, bodyH, bodyCenterY,
    wallBorder, bayInnerW, bayInnerH, bayRecessD,
    doorThick, doorHingeX, doorHingeZ, doorW, doorH,
    trayStroke, trayD, coolH, topStackY, slotPitch, bayBotY, topBayY,
    traySlotIdx, trayY, doorOpenRad, traySlideRatio,
    bladeUnits, hasTopCooling
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matShell = makeMat('mat_rack_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.72, metalness: 0.14, microKind: 'metal'
  });
  const matBlade = makeMat('mat_rack_blade', 'secondary_trim', {
    color: pal.blade, roughness: 0.54, metalness: 0.24, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_rack_led_ok', 'emissive_core', {
    color: pal.ok, roughness: 0.16, metalness: 0.08,
    emissive: pal.ok, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: pal.ok, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ok, nightEmissiveIntensity: 1.15
  });

  const matOledDecal = makeCanvasDecal('mat_rack_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LAB-NODE // RACK 04', 22, 38, w - 44);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('ONLINE  21.4C  99.9%', 22, 68, w - 44);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 18; i++) {
      const px = 22 + (i / 18) * (w * 0.56);
      const py = 128 + Math.sin(i * 0.9) * 18 + Math.cos(i * 1.7) * 8;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    const bars = [0.78, 0.52, 0.91, 0.64];
    for (let b = 0; b < bars.length; b++) {
      const bx = w * 0.66 + b * 36;
      const bh = bars[b] * 78;
      ctx2d.fillStyle = '#1B2D3E';
      ctx2d.fillRect(bx, 86, 22, 78);
      ctx2d.fillStyle = b === 2 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(bx, 86 + (78 - bh), 22, bh);
    }
  }, {
    width: 512, height: 192, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#35A9C9', dayEmissiveIntensity: 0.32,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05
  });

  const matRearLabel = makeCanvasDecal('mat_rack_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(8, 8, w - 16, 26);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', 18, 27, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('240V AC · 32A DUAL PDU', 18, 66, w - 36);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('EXHAUST CLEARANCE 0.6M', 18, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_shell) matByName.mat_rack_shell.color.set(p.shell);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_blade) matByName.mat_rack_blade.color.set(p.blade);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.35);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
    if (matByName.mat_rack_led_ok) {
      matByName.mat_rack_led_ok.color.set(p.ok);
      setDayEmissive(matByName.mat_rack_led_ok, p.ok, 0.28);
      setNightEmissive(matByName.mat_rack_led_ok, p.ok, 1.15);
    }
    if (matByName.mat_rack_oled_decal) {
      setDayEmissive(matByName.mat_rack_oled_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_rack_oled_decal, gHex, 1.05);
    }
  });

  // 1. Leveling Caster Feet & Heavy Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.044, 0.022], [0.030, 0.032], [0.024, L.footH + 0.015], [0, L.footH + 0.015]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0.026], [0.034, 0.026], [0.034, 0.052], [0, 0.052]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.088);
      const fz = sz * (L.cabD * 0.5 - 0.095);
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`rack_foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016, L.plinthH, L.cabD + 0.016, 0.014, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const intakeVentGeo = makeRoundedBox(L.cabW * 0.64, L.plinthH * 0.44, 0.016, 0.005, 1, 2.6);
  const intakeVent = makeMesh('rack_plinth_intake', intakeVentGeo, matRubber);
  intakeVent.position.set(0, L.footH + L.plinthH * 0.5, L.cabD * 0.5 + 0.008);
  animGroup.add(intakeVent);
  intakeVentGeo.dispose();

  // 2. Main Recessed Hollow Server Cabinet Chassis (+Z Opening)
  const cabGeo = makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallBorder, L.bayRecessD, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_chassis_body', cabGeo, matShell));
  cabMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016, L.topCapH, L.cabD + 0.016, 0.014, 2, smoothVal));
  const topCapMesh = markNamedPart(makeMesh('rack_top_cap', topCapGeo, matFrame));
  topCapMesh.position.set(0, L.cabH - L.topCapH * 0.5, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  // 3. Internal 19-Inch Mounting Rails & Server Blade Units
  const railGeo = makeRoundedBox(0.024, L.bayInnerH - 0.02, 0.032, 0.004, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`rack_mount_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sgn * (L.bayInnerW * 0.5 - 0.018), L.bodyCenterY, L.cabD * 0.5 - 0.068);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bladeW = L.bayInnerW - 0.048;
  const bladeH = Math.min(L.slotPitch * 0.84, 0.195);
  const bladeD = L.bayRecessD - 0.075;
  const bladeZCenter = L.cabD * 0.5 - 0.052 - bladeD * 0.5;
  const bladeFaceZ = L.cabD * 0.5 - 0.052;

  const bladeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.008, 1, 2.6));
  const bladeVentGeo = makeRoundedBox(bladeW * 0.54, bladeH * 0.44, 0.012, 0.004, 1, 2.5);
  const bladeHandleGeo = makeRoundedBox(0.018, bladeH * 0.58, 0.024, 0.005, 1, 2.6);
  const ledPipGeo = new THREE.SphereGeometry(0.008, 8, 6);

  for (let i = 0; i < L.bladeUnits; i++) {
    const slotY = L.bayBotY + (i + 0.5) * L.slotPitch;

    if (i === L.traySlotIdx) {
      // Prismatic Pull-Out Diagnostic Blade Tray
      const trayPivot = markNamedPart(mountPivotAtLocal('drawer_blade_pivot', animGroup, [0, slotY, bladeFaceZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: L.traySlideRatio
      }));
      const trayOff = makeOffsetGroup(trayPivot, 'drawer_blade_offset', { pos: [0, 0, L.traySlideRatio * L.trayStroke] });

      const trayBoxGeo = makeRecessedPanel(bladeW - 0.016, bladeH * 0.88, L.trayD, 0.020, bladeH * 0.64, 0.006, { upAxis: '+y' });
      const trayBox = markNamedPart(makeMesh('rack_blade_tray_box', trayBoxGeo, matFrame));
      trayBox.position.set(0, 0, -L.trayD * 0.5 - 0.010);
      trayOff.add(trayBox);
      trayBoxGeo.dispose();

      const trayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW + 0.004, bladeH * 0.92, 0.022, 0.007, 2, 2.5));
      const trayFront = makeMesh('rack_blade_tray_front', trayFrontGeo, matMetal);
      trayFront.position.set(0, 0, 0.002);
      trayOff.add(trayFront);
      trayFrontGeo.dispose();

      const pullBarGeo = makeRoundedBox(0.18, 0.020, 0.022, 0.006, 1, 2.6);
      const pullBar = makeMesh('rack_blade_tray_handle', pullBarGeo, matFrame);
      pullBar.position.set(0, 0, 0.020);
      trayOff.add(pullBar);
      pullBarGeo.dispose();

      const ssdGeo = makeRoundedBox(0.125, bladeH * 0.42, 0.22, 0.006, 1, 2.6);
      for (let d = -1; d <= 1; d++) {
        const ssd = makeMesh(`rack_tray_drive_${d + 2}`, ssdGeo, matBlade);
        ssd.position.set(d * 0.155, -0.004, -L.trayD * 0.48);
        trayOff.add(ssd);
      }
      ssdGeo.dispose();

      addSocket('interior_socket', trayOff, [0, 0.02, -L.trayD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
      });
      continue;
    }

    const bladeMesh = markNamedPart(makeMesh(`rack_blade_unit_${i + 1}`, bladeBodyGeo, matBlade));
    bladeMesh.position.set(0, slotY, bladeZCenter);
    animGroup.add(bladeMesh);

    for (const sgn of [-1, 1]) {
      const hdl = makeMesh(`rack_blade_handle_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, bladeHandleGeo, matMetal);
      hdl.position.set(sgn * (bladeW * 0.5 - 0.024), slotY, bladeFaceZ + 0.008);
      animGroup.add(hdl);
    }

    if (i === L.bladeUnits - 1) {
      // Master Telemetry Unit with Recessed 512px OLED Screen
      const bezelGeo = makeRoundedBox(bladeW * 0.62, bladeH * 0.72, 0.016, 0.006, 1, 2.5);
      const bezelMesh = markNamedPart(makeMesh('rack_oled_bezel', bezelGeo, matFrame));
      bezelMesh.position.set(-0.045, slotY, bladeFaceZ + 0.004);
      animGroup.add(bezelMesh);
      bezelGeo.dispose();

      mountSurfaceDecal('rack_oled_screen', bezelMesh, matOledDecal, [bladeW * 0.56, bladeH * 0.58], {
        face: '+z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });

      const ledMain = makeMesh('rack_master_led_1', ledPipGeo, matLed, false);
      ledMain.position.set(bladeW * 0.34, slotY + bladeH * 0.14, bladeFaceZ + 0.007);
      const ledOk = makeMesh('rack_master_led_2', ledPipGeo, matLedOk, false);
      ledOk.position.set(bladeW * 0.34, slotY - bladeH * 0.14, bladeFaceZ + 0.007);
      animGroup.add(ledMain, ledOk);
    } else {
      const vent = makeMesh(`rack_blade_vent_${i + 1}`, bladeVentGeo, matFrame);
      vent.position.set(-0.045, slotY, bladeFaceZ + 0.003);
      animGroup.add(vent);

      const ledA = makeMesh(`rack_blade_led_${i + 1}_a`, ledPipGeo, i % 2 === 0 ? matLed : matLedOk, false);
      ledA.position.set(bladeW * 0.31, slotY + 0.012, bladeFaceZ + 0.007);
      const ledB = makeMesh(`rack_blade_led_${i + 1}_b`, ledPipGeo, matLedOk, false);
      ledB.position.set(bladeW * 0.35, slotY + 0.012, bladeFaceZ + 0.007);
      animGroup.add(ledA, ledB);
    }
  }
  bladeBodyGeo.dispose();
  bladeVentGeo.dispose();
  bladeHandleGeo.dispose();
  ledPipGeo.dispose();

  // 4. Hinged Front Tempered-Glass Cabinet Door (Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -L.doorOpenRad, 0] });

  const stileW = 0.056;
  const railH = 0.068;
  const doorCenterX = L.doorW * 0.5;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.009, 2, 2.6));
  const railDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - stileW * 2 + 0.014, railH, L.doorThick, 0.009, 2, 2.6));

  const stileL = markNamedPart(makeMesh('rack_door_stile_l', stileGeo, matFrame));
  stileL.position.set(stileW * 0.5, 0, 0);
  const stileR = makeMesh('rack_door_stile_r', stileGeo, matFrame);
  stileR.position.set(L.doorW - stileW * 0.5, 0, 0);
  const railTop = makeMesh('rack_door_rail_top', railDoorGeo, matFrame);
  railTop.position.set(doorCenterX, L.doorH * 0.5 - railH * 0.5, 0);
  const railBot = makeMesh('rack_door_rail_bot', railDoorGeo, matFrame);
  railBot.position.set(doorCenterX, -L.doorH * 0.5 + railH * 0.5, 0);
  doorOff.add(stileL, stileR, railTop, railBot);
  stileGeo.dispose();
  railDoorGeo.dispose();

  const glassGeo = makeRoundedBox(L.doorW - stileW * 2 + 0.012, L.doorH - railH * 2 + 0.012, 0.008, 0.002, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('rack_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorCenterX, 0, 0);
  doorOff.add(glassMesh);
  glassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.24, 0.028, 0.008, 2, 2.6));
  const doorHandle = markNamedPart(makeMesh('rack_door_handle', handleBarGeo, matMetal));
  doorHandle.position.set(L.doorW - stileW * 0.5, 0.04, L.doorThick * 0.5 + 0.014);
  doorOff.add(doorHandle);
  handleBarGeo.dispose();

  const keypadGeo = makeRoundedBox(0.036, 0.088, 0.016, 0.005, 1, 2.6);
  const keypad = makeMesh('rack_door_keypad', keypadGeo, matBlade);
  keypad.position.set(L.doorW - stileW * 0.5, 0.22, L.doorThick * 0.5 + 0.006);
  const keypadLed = makeMesh('rack_door_keypad_led', new THREE.SphereGeometry(0.007, 8, 6), matLed, false);
  keypadLed.position.set(L.doorW - stileW * 0.5, 0.248, L.doorThick * 0.5 + 0.015);
  doorOff.add(keypad, keypadLed);
  keypadGeo.dispose();

  // Hinge Knuckles Bridging Cabinet Rim to Door Pivot
  const hingeGeo = makeLatheProfile([[0, -0.028], [0.015, -0.028], [0.015, 0.028], [0, 0.028]], 10);
  for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
    const hMesh = makeMesh(`rack_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
    hMesh.position.set(L.doorHingeX, L.bodyCenterY + hy, L.doorHingeZ - 0.006);
    animGroup.add(hMesh);
  }
  hingeGeo.dispose();

  // 5. Side Panel Detailing (+/-X) & Rear Service Bay (-Z, BACK 3/4 Polish)
  const sidePanelGeo = makeRecessedPanel(0.026, L.bodyH * 0.78, L.cabD * 0.70, 0.032, 0.014, 0.006, { upAxis: '+x' });
  const sideHandleGeo = makeRoundedBox(0.018, 0.032, 0.14, 0.006, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const sp = makeMesh(`rack_side_panel_${sgn > 0 ? 'l' : 'r'}`, sidePanelGeo, matShell);
    sp.position.set(sgn * (L.cabW * 0.5 + 0.006), L.bodyCenterY, -0.01);
    if (sgn < 0) sp.rotation.y = Math.PI;
    const sh = makeMesh(`rack_side_handle_${sgn > 0 ? 'l' : 'r'}`, sideHandleGeo, matMetal);
    sh.position.set(sgn * (L.cabW * 0.5 + 0.014), L.bodyCenterY + L.bodyH * 0.26, -0.01);
    animGroup.add(sp, sh);
  }
  sidePanelGeo.dispose();
  sideHandleGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.82, L.bodyH * 0.82, 0.036, 0.036, 0.020, 0.008, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rack_rear_service_bay', rearPanelGeo, matFrame));
  rearPanel.position.set(0, L.bodyCenterY, -L.cabD * 0.5 - 0.008);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Twin Rear Exhaust Fans & Vertical PDU Strip
  const rearFanRingGeo = makeLatheProfile([
    [0, 0], [0.115, 0], [0.115, 0.022], [0.095, 0.022], [0.095, 0.008], [0, 0.008]
  ], 16);
  const rearFanHubGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.034, 0.024], [0, 0.024]], 10);
  for (const [fi, fy] of [[1, L.bodyCenterY + L.bodyH * 0.24], [2, L.bodyCenterY + L.bodyH * 0.02]]) {
    const fanRing = makeMesh(`rack_rear_fan_${fi}`, rearFanRingGeo, matMetal);
    fanRing.rotation.x = -Math.PI / 2;
    fanRing.position.set(-0.085, fy, -L.cabD * 0.5 - 0.010);
    const fanHub = makeMesh(`rack_rear_fan_hub_${fi}`, rearFanHubGeo, matBlade);
    fanHub.rotation.x = -Math.PI / 2;
    fanHub.position.set(-0.085, fy, -L.cabD * 0.5 - 0.012);
    animGroup.add(fanRing, fanHub);
  }
  rearFanRingGeo.dispose();
  rearFanHubGeo.dispose();

  const pduGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.bodyH * 0.68, 0.036, 0.008, 1, 2.6));
  const pduMesh = markNamedPart(makeMesh('rack_rear_pdu', pduGeo, matBlade));
  pduMesh.position.set(L.cabW * 0.25, L.bodyCenterY - 0.02, -L.cabD * 0.5 - 0.016);
  animGroup.add(pduMesh);
  pduGeo.dispose();

  const cablePtsA = [
    [L.cabW * 0.23, L.bodyCenterY - L.bodyH * 0.24, -L.cabD * 0.5 - 0.024],
    [L.cabW * 0.22, L.footH + L.plinthH + 0.12, -L.cabD * 0.5 - 0.058],
    [L.cabW * 0.14, L.footH + L.plinthH * 0.55, -L.cabD * 0.5 - 0.020],
    [L.cabW * 0.14, L.footH + L.plinthH * 0.55, -L.cabD * 0.5 + 0.020]
  ];
  const cablePtsB = [
    [L.cabW * 0.28, L.bodyCenterY - L.bodyH * 0.16, -L.cabD * 0.5 - 0.024],
    [L.cabW * 0.29, L.footH + L.plinthH + 0.16, -L.cabD * 0.5 - 0.068],
    [L.cabW * 0.19, L.footH + L.plinthH * 0.55, -L.cabD * 0.5 - 0.022],
    [L.cabW * 0.19, L.footH + L.plinthH * 0.55, -L.cabD * 0.5 + 0.020]
  ];
  const cableA = makeMesh('rack_rear_cable_power', makeTaperedTube(cablePtsA, 0.013, 14, 8), matRubber);
  const cableB = makeMesh('rack_rear_cable_fiber', makeTaperedTube(cablePtsB, 0.010, 14, 8), matLed);
  animGroup.add(cableA, cableB);

  const rearPlaqueGeo = makeRoundedBox(0.24, 0.12, 0.012, 0.004, 1, 2.5);
  const rearPlaque = makeMesh('rack_rear_plaque', rearPlaqueGeo, matFrame);
  rearPlaque.position.set(-0.085, L.bodyCenterY - L.bodyH * 0.24, -L.cabD * 0.5 - 0.012);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  mountSurfaceDecal('rack_rear_warning_decal', rearPlaque, matRearLabel, [0.22, 0.105], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Optional Top Thermal Cooling Plenum & Asymmetric Telemetry Antenna
  if (L.hasTopCooling) {
    const coolHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, L.coolH, L.cabD * 0.78, 0.018, 2, smoothVal));
    const coolHousing = markNamedPart(makeMesh('rack_top_cooling_unit', coolHousingGeo, matShell));
    coolHousing.position.set(0, L.cabH + L.coolH * 0.5 - 0.012, -0.02);
    animGroup.add(coolHousing);
    coolHousingGeo.dispose();

    const roofFanGeo = makeLatheProfile([
      [0, 0], [0.135, 0], [0.135, 0.032], [0.112, 0.032], [0.112, 0.010], [0, 0.010]
    ], 16);
    const roofHubGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.028], [0, 0.028]], 10);
    for (const sx of [-1, 1]) {
      const rf = makeMesh(`rack_top_fan_${sx > 0 ? 'l' : 'r'}`, roofFanGeo, matFrame);
      rf.position.set(sx * 0.16, L.cabH + L.coolH - 0.014, -0.02);
      const rh = makeMesh(`rack_top_fan_hub_${sx > 0 ? 'l' : 'r'}`, roofHubGeo, matMetal);
      rh.position.set(sx * 0.16, L.cabH + L.coolH - 0.012, -0.02);
      animGroup.add(rf, rh);
    }
    roofFanGeo.dispose();
    roofHubGeo.dispose();

    // Asymmetric Macro Focal Accent: Wireless Telemetry Antenna Mast (+X / -Z Corner)
    const antX = L.cabW * 0.36;
    const antZ = -L.cabD * 0.31;
    const antBaseY = L.cabH + L.coolH - 0.016;
    makeStrutBetween('rack_telemetry_antenna', [antX, antBaseY - 0.02, antZ], [antX, antBaseY + 0.22, antZ], [0.013, 0.008], matMetal, { parent: animGroup });
    const beacon = makeMesh('rack_telemetry_beacon', new THREE.SphereGeometry(0.018, 10, 8), matLed, false);
    beacon.position.set(antX, antBaseY + 0.232, antZ);
    animGroup.add(beacon);
  } else {
    // Low-Profile Top Cable Grommet Plate (Top-Down Detail when Cooling Unit is Off)
    const grommetGeo = makeRoundedBox(L.cabW * 0.56, 0.016, L.cabD * 0.34, 0.006, 1, 2.5);
    const grommet = makeMesh('rack_top_cable_grommet', grommetGeo, matRubber);
    grommet.position.set(0, L.cabH + 0.004, -L.cabD * 0.16);
    animGroup.add(grommet);
    grommetGeo.dispose();
  }

  // 7. Standard Hardware Interface Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.topBayY, bladeFaceZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_server_rack_body',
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