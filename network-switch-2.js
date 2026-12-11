// Asset: network_switch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'network_switch',
  name: 'Managed Network Switch',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['network', 'switch', 'server', 'tech', 'hardware', 'cyberpunk', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top service bay for pluggable line cards, hacking modules, or glowing relics',
    top_stack: 'Top center of hinged service lid for stacking additional switches or tabletop props',
    slot_1: 'Front SFP+ fiber uplink bay for transceiver modules or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enterprise_slate',
      options: ['enterprise_slate', 'tactical_carbon', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.80,
      step: 0.02
    },
    mountConfig: {
      type: 'select',
      group: 'structure',
      default: 'rack_patched',
      options: ['rack_patched', 'rack_clean', 'desktop_bare']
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Enterprise 24-Port Switch',
      values: { colorway: 'enterprise_slate', accentColor: '', chassisWidth: 0.62, mountConfig: 'rack_patched', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desktop Switch',
      values: { colorway: 'retro_beige', accentColor: '', chassisWidth: 0.46, mountConfig: 'desktop_bare', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Rack Core Switch',
      values: { colorway: 'tactical_carbon', accentColor: '', chassisWidth: 0.80, mountConfig: 'rack_patched', openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Active Night Server Switch',
      values: { colorway: 'tactical_carbon', accentColor: '#00E5FF', chassisWidth: 0.66, mountConfig: 'rack_patched', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Rackmount Unit',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', chassisWidth: 0.54, mountConfig: 'rack_clean', openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'server_rack_cabinet',
    'fiber_patch_panel',
    'ups_battery_backup',
    'network_cable_spool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enterprise_slate', 'tactical_carbon', 'retro_beige'], 'enterprise_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.46, 0.80, 0.62);
  const mountConfig = pick(options.mountConfig, ['rack_patched', 'rack_clean', 'desktop_bare'], 'rack_patched');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, mountConfig, openAmount, nightMode, scale: scaleVal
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
    enterprise_slate: { body: '#3C4654', trim: '#272E38', metal: '#B8C4D0', cableA: '#2F6FD6', cableB: '#FF9E2C', led: '#00E5FF', pcb: '#1E5B3A' },
    tactical_carbon:  { body: '#282D35', trim: '#1B1F25', metal: '#8E99A8', cableA: '#C93B4B', cableB: '#00E5FF', led: '#00E5FF', pcb: '#1A4B4E' },
    retro_beige:      { body: '#D6CCB8', trim: '#525964', metal: '#A8B2BC', cableA: '#3B8C5A', cableB: '#D4A24C', led: '#FF9E2C', pcb: '#2A6B3F' }
  };
  const pal = PALETTES[colorway] || PALETTES.enterprise_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const hasRackEars = mountConfig === 'rack_patched' || mountConfig === 'rack_clean';
  const hasPatchCables = mountConfig === 'rack_patched';
  const baseW = chassisWidth * S;
  const baseH = 0.115 * S;
  const baseD = 0.36 * S;
  const wallT = 0.024 * S;
  const footH = 0.018 * S;
  const lidH = 0.022 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.24;
  const bezelD = 0.020 * S;
  const bezelFrontZ = baseD * 0.5 + bezelD - 0.008 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, hasRackEars, hasPatchCables,
    baseW, baseH, baseD, wallT, footH, lidH, lidHingeY, lidHingeZ,
    cavityFloorY, bezelD, bezelFrontZ, smooth
  });

  const matBody = makeMat('mat_switch_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_switch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_switch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_switch_copper', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_switch_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.48, metalness: 0.14
  });
  const matCableA = makeMat('mat_switch_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.58, metalness: 0.04
  });
  const matCableB = makeMat('mat_switch_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.58, metalness: 0.04
  });
  const matLed = makeMat('mat_switch_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedGreen = makeMat('mat_switch_led_green', 'emissive_core', {
    color: '#3FB950', roughness: 0.12, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.20 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.20
  });
  const matPowerRed = makeMat('mat_switch_power_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_switch_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enterprise_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_switch_body) matByName.mat_switch_body.color.set(p.body);
    if (matByName.mat_switch_trim) matByName.mat_switch_trim.color.set(p.trim);
    if (matByName.mat_switch_metal) matByName.mat_switch_metal.color.set(p.metal);
    if (matByName.mat_switch_pcb) matByName.mat_switch_pcb.color.set(p.pcb);
    if (matByName.mat_switch_cable_a) matByName.mat_switch_cable_a.color.set(p.cableA);
    if (matByName.mat_switch_cable_b) matByName.mat_switch_cable_b.color.set(p.cableB);
    if (matByName.mat_switch_led) {
      matByName.mat_switch_led.color.set(lHex);
      setDayEmissive(matByName.mat_switch_led, lHex, 0.24);
      setNightEmissive(matByName.mat_switch_led, lHex, 1.45);
    }
    if (matByName.mat_switch_led_green) {
      setDayEmissive(matByName.mat_switch_led_green, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_switch_led_green, '#3FB950', 1.20);
    }
  });

  // 1. Hollow Main Chassis Base (open-top cavity for service lid)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('switch_chassis_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 Rubber Anti-Slip Feet (bottom strictly at y=0, top embedded 8mm into base)
  const footGeoH = L.footH + 0.008 * S;
  const footGeo = makeRoundedBox(0.056 * S, footGeoH, 0.056 * S, 0.008 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`switch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), footGeoH * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front Faceplate Bezel (+Z)
  const bezelW = L.baseW - 0.016 * S;
  const bezelH = L.baseH - 0.016 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, L.bezelD, 0.006 * S, 2, L.smooth));
  const bezelMesh = markNamedPart(makeMesh('switch_front_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.footH + L.baseH * 0.5, L.bezelFrontZ - L.bezelD * 0.5);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Left-side Status LCD Display Panel + Glass Cover
  const lcdW = 0.092 * S;
  const lcdH = 0.046 * S;
  const lcdX = -bezelW * 0.5 + 0.064 * S;
  const lcdY = L.footH + L.baseH * 0.5 + 0.006 * S;
  const lcdFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(lcdW + 0.012 * S, lcdH + 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const lcdFrame = makeMesh('switch_lcd_frame', lcdFrameGeo, matMetal);
  lcdFrame.position.set(lcdX, lcdY, L.bezelFrontZ + 0.002 * S);
  animGroup.add(lcdFrame);
  lcdFrameGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_switch_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SW-24G PoE+', 18, 42, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LINK: UP 10GbE', 18, 76, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 92, 130, 14);
    ctx2d.fillStyle = '#1E3346';
    ctx2d.fillRect(154, 92, 82, 14);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('switch_lcd_screen', lcdFrame, matLcdDecal, [lcdW, lcdH], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(lcdW + 0.004 * S, lcdH + 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const lcdGlass = makeMesh('switch_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(lcdX, lcdY, L.bezelFrontZ + 0.013 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  // Status LEDs under LCD (PWR, SYS, PoE, FAN)
  const ledGeo = new THREE.BoxGeometry(0.012 * S, 0.007 * S, 0.008 * S);
  for (let i = 0; i < 4; i++) {
    const lx = lcdX - 0.030 * S + i * 0.020 * S;
    const ledMat = i < 2 ? matLedGreen : matLed;
    const led = makeMesh(`switch_sys_led_${i + 1}`, ledGeo, ledMat, false);
    led.position.set(lx, L.footH + 0.026 * S, L.bezelFrontZ + 0.003 * S);
    animGroup.add(led);
  }

  // RJ45 Port Banks (2 banks of 4 chunky stylized dual-row port blocks)
  const portAreaStartX = lcdX + lcdW * 0.5 + 0.026 * S;
  const portAreaEndX = bezelW * 0.5 - 0.096 * S;
  const portSpan = Math.max(0.14 * S, portAreaEndX - portAreaStartX);
  const bankCount = 2;
  const portsPerBank = 4;
  const bankGap = 0.018 * S;
  const bankW = (portSpan - bankGap) / bankCount;
  const portW = (bankW - 0.010 * S) / portsPerBank;
  const portH = 0.022 * S;
  const portBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(bankW, 0.062 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const portWellGeo = new THREE.BoxGeometry(portW * 0.76, portH * 0.72, 0.008 * S);
  const pinStripGeo = new THREE.BoxGeometry(portW * 0.54, 0.0035 * S, 0.005 * S);
  const portLedGeo = new THREE.BoxGeometry(portW * 0.34, 0.0045 * S, 0.006 * S);

  const activePortCoords = [];
  for (let b = 0; b < bankCount; b++) {
    const bx = portAreaStartX + bankW * 0.5 + b * (bankW + bankGap);
    const bankFrame = makeMesh(`switch_port_bank_${b + 1}`, portBlockGeo, matMetal);
    bankFrame.position.set(bx, L.footH + L.baseH * 0.5, L.bezelFrontZ + 0.002 * S);
    animGroup.add(bankFrame);

    for (let p = 0; p < portsPerBank; p++) {
      const px = bx - bankW * 0.5 + 0.005 * S + portW * (p + 0.5);
      for (const [rIdx, pyOff] of [[0, 0.014 * S], [1, -0.014 * S]]) {
        const py = L.footH + L.baseH * 0.5 + pyOff;
        const well = makeMesh(`rj45_port_b${b + 1}_p${p + 1}_r${rIdx + 1}`, portWellGeo, matTrim, false);
        well.position.set(px, py, L.bezelFrontZ + 0.006 * S);
        animGroup.add(well);

        const pins = makeMesh(`rj45_pins_b${b + 1}_p${p + 1}_r${rIdx + 1}`, pinStripGeo, matCopper, false);
        pins.position.set(px, py + (rIdx === 0 ? 0.004 * S : -0.004 * S), L.bezelFrontZ + 0.009 * S);
        animGroup.add(pins);

        if ((b === 0 && (p === 0 || p === 2) && rIdx === 0) || (b === 1 && p === 1 && rIdx === 1)) {
          activePortCoords.push([px, py, L.bezelFrontZ + 0.008 * S]);
          const pLed = makeMesh(`rj45_led_b${b + 1}_p${p + 1}_r${rIdx + 1}`, portLedGeo, (b + p) % 2 === 0 ? matLedGreen : matLed, false);
          pLed.position.set(px, py + (rIdx === 0 ? 0.012 * S : -0.012 * S), L.bezelFrontZ + 0.009 * S);
          animGroup.add(pLed);
        }
      }
    }
  }
  portBlockGeo.dispose(); portWellGeo.dispose(); pinStripGeo.dispose(); portLedGeo.dispose();

  // Right-side SFP+ 10GbE Fiber Uplink Cages
  const sfpX = bezelW * 0.5 - 0.044 * S;
  const sfpCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const sfpCage = markNamedPart(makeMesh('switch_sfp_cage', sfpCageGeo, matMetal));
  sfpCage.position.set(sfpX, L.footH + L.baseH * 0.5, L.bezelFrontZ + 0.003 * S);
  animGroup.add(sfpCage);
  sfpCageGeo.dispose();

  const sfpSlotGeo = new THREE.BoxGeometry(0.022 * S, 0.018 * S, 0.008 * S);
  for (const [si, sxOff, syOff] of [[1, -0.014 * S, 0.013 * S], [2, 0.014 * S, 0.013 * S], [3, -0.014 * S, -0.013 * S], [4, 0.014 * S, -0.013 * S]]) {
    const slot = makeMesh(`switch_sfp_slot_${si}`, sfpSlotGeo, matTrim, false);
    slot.position.set(sfpX + sxOff, L.footH + L.baseH * 0.5 + syOff, L.bezelFrontZ + 0.008 * S);
    animGroup.add(slot);
  }
  sfpSlotGeo.dispose();
  ledGeo.dispose();

  // 3. Interior Electronics (Visible inside hollow chassis when top service lid opens)
  const innerW = L.baseW - L.wallT * 2 - 0.014 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.014 * S;
  const pcbGeo = makeRoundedBox(innerW, 0.010 * S, innerD, 0.003 * S, 1, 2.4);
  const pcbMesh = markNamedPart(makeMesh('switch_main_pcb', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.cavityFloorY + 0.007 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  // Finned Aluminum ASIC Heatsink
  const hsBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.11 * S, 0.003 * S, 1, 2.6));
  const hsBase = makeMesh('switch_heatsink_base', hsBaseGeo, matMetal);
  hsBase.position.set(-innerW * 0.22, L.cavityFloorY + 0.016 * S, 0.01 * S);
  animGroup.add(hsBase);
  hsBaseGeo.dispose();

  const finGeo = new THREE.BoxGeometry(0.006 * S, 0.028 * S, 0.102 * S);
  for (let f = 0; f < 6; f++) {
    const fx = -innerW * 0.22 - 0.040 * S + f * 0.016 * S;
    const fin = makeMesh(`switch_heatsink_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.cavityFloorY + 0.032 * S, 0.01 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Electrolytic Capacitors (watertight lathe)
  const rCap = 0.011 * S;
  const capGeo = makeLatheProfile([[0, 0], [rCap, 0], [rCap, 0.034 * S], [rCap * 0.85, 0.038 * S], [0, 0.038 * S]], 10);
  for (let c = 0; c < 4; c++) {
    const cap = makeMesh(`switch_capacitor_${c + 1}`, capGeo, c % 2 === 0 ? matTrim : matCopper);
    cap.position.set(innerW * 0.26 + (c % 2) * 0.030 * S, L.cavityFloorY + 0.010 * S, -0.055 * S + Math.floor(c / 2) * 0.034 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Internal Optical Backplane Energy Core (standard core_pivot contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.02 * S, L.cavityFloorY + 0.032 * S, 0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 1.2 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const coreMesh = makeMesh('switch_optical_core', coreGeo, matLed, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreCradleGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.6);
  const coreCradle = makeMesh('switch_core_cradle', coreCradleGeo, matTrim);
  coreCradle.position.set(0.02 * S, L.cavityFloorY + 0.014 * S, 0.02 * S);
  animGroup.add(coreCradle);
  coreCradleGeo.dispose();

  // 4. Rear Panel Details (-Z: Twin Cooling Fans, AC Inlet, Power Switch, Serial Decal)
  const rearZ = -L.baseD * 0.5;
  const fanHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const fanHubGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 10);
  const fanBladeGeo = new THREE.BoxGeometry(0.024 * S, 0.006 * S, 0.003 * S);
  for (const [fi, fx] of [[1, -L.baseW * 0.28], [2, -L.baseW * 0.08]]) {
    const housing = makeMesh(`switch_rear_fan_${fi}`, fanHousingGeo, matTrim);
    housing.position.set(fx, L.footH + L.baseH * 0.5, rearZ - 0.004 * S);
    animGroup.add(housing);

    const hub = makeMesh(`switch_fan_hub_${fi}`, fanHubGeo, matMetal);
    hub.rotation.x = Math.PI * 0.5;
    hub.position.set(fx, L.footH + L.baseH * 0.5, rearZ - 0.011 * S);
    animGroup.add(hub);

    for (let b = 0; b < 4; b++) {
      const ang = (b * Math.PI) * 0.5 + 0.35;
      const blade = makeMesh(`switch_fan_blade_${fi}_${b + 1}`, fanBladeGeo, matMetal, false);
      blade.position.set(
        fx + Math.cos(ang) * 0.018 * S,
        L.footH + L.baseH * 0.5 + Math.sin(ang) * 0.018 * S,
        rearZ - 0.011 * S
      );
      blade.rotation.set(0.28, 0, ang);
      animGroup.add(blade);
    }
  }
  fanHousingGeo.dispose(); fanHubGeo.dispose(); fanBladeGeo.dispose();

  // Rear AC C14 Power Inlet + Red Rocker Switch + Grounding Lug
  const psuX = L.baseW * 0.28;
  const psuPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const psuPlate = markNamedPart(makeMesh('switch_rear_psu_inlet', psuPlateGeo, matTrim));
  psuPlate.position.set(psuX, L.footH + L.baseH * 0.5, rearZ - 0.003 * S);
  animGroup.add(psuPlate);
  psuPlateGeo.dispose();

  const rockerGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const rocker = makeMesh('switch_power_rocker', rockerGeo, matPowerRed);
  rocker.position.set(psuX + 0.024 * S, L.footH + L.baseH * 0.5, rearZ - 0.011 * S);
  animGroup.add(rocker);
  rockerGeo.dispose();

  const prongGeo = new THREE.BoxGeometry(0.004 * S, 0.012 * S, 0.010 * S);
  for (const [pi, pxOff, pyOff] of [[1, -0.028 * S, -0.004 * S], [2, -0.016 * S, -0.004 * S], [3, -0.022 * S, 0.008 * S]]) {
    const prong = makeMesh(`switch_ac_prong_${pi}`, prongGeo, matCopper, false);
    prong.position.set(psuX + pxOff, L.footH + L.baseH * 0.5 + pyOff, rearZ - 0.010 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_switch_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#272E38';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#1B1F25';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OPENPOLY NET-24G', 14, 30, w - 28);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('100-240V~ 50/60Hz', 14, 54, w - 28);
    ctx2d.fillText('MAC: 00:1A:2B:9F:4C', 14, 78, w - 28);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('switch_rear_spec_label', baseMesh, matRearSpecDecal, [0.11 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Ventilation Louvers (±X)
  const louverGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.14 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let lv = 0; lv < 3; lv++) {
      const louver = makeMesh(`switch_side_vent_${sx > 0 ? 'l' : 'r'}_${lv + 1}`, louverGeo, matTrim);
      louver.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.30 + lv * 0.022 * S, -0.02 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // 5. Optional Rack-Mount Ears & Side Cable Management Ring (Structure Knob)
  if (L.hasRackEars) {
    const earFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.baseH * 0.88, 0.014 * S, 0.004 * S, 1, 2.8));
    const earSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.baseH * 0.88, 0.078 * S, 0.004 * S, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sideWing = markNamedPart(makeMesh(`switch_rack_ear_side_${tag}`, earSideGeo, matMetal));
      sideWing.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.5, L.baseD * 0.5 - 0.046 * S);
      animGroup.add(sideWing);

      const flange = markNamedPart(makeMesh(`switch_rack_ear_flange_${tag}`, earFlangeGeo, matMetal));
      flange.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH * 0.5, L.baseD * 0.5 - 0.012 * S);
      animGroup.add(flange);

      for (const [bi, byOff] of [[1, 0.026 * S], [2, -0.026 * S]]) {
        const bolt = makeMesh(`switch_rack_bolt_${tag}_${bi}`, boltGeo, matTrim);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.5 + byOff, L.baseD * 0.5 - 0.003 * S);
        animGroup.add(bolt);
      }
    }
    earFlangeGeo.dispose(); earSideGeo.dispose(); boltGeo.dispose();

    // Asymmetric Right-Side (-X) Cable Management D-Ring
    const dRingGeo = makeTaperedTube([
      [-(L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.72, L.baseD * 0.5 - 0.008 * S],
      [-(L.baseW * 0.5 + 0.028 * S), L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.048 * S],
      [-(L.baseW * 0.5 + 0.028 * S), L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.048 * S],
      [-(L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.28, L.baseD * 0.5 - 0.008 * S]
    ], 0.006 * S, 16, 8);
    const dRing = markNamedPart(makeMesh('switch_cable_dring_r', dRingGeo, matTrim));
    animGroup.add(dRing);
    dRingGeo.dispose();
  }

  // 6. Optional Patched Cat6 Cables & SFP+ Fiber Transceivers (Structure Knob)
  if (L.hasPatchCables) {
    const bootGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.4);
    const ringTargetX = -(L.baseW * 0.5 + 0.026 * S);
    const ringTargetZ = L.baseD * 0.5 + 0.036 * S;

    for (let ci = 0; ci < activePortCoords.length; ci++) {
      const [px, py, pz] = activePortCoords[ci];
      const cMat = ci % 2 === 0 ? matCableA : matCableB;
      const boot = makeMesh(`switch_patch_boot_${ci + 1}`, bootGeo, cMat);
      boot.position.set(px, py, pz + 0.010 * S);
      animGroup.add(boot);

      const archZ = pz + (0.068 + ci * 0.014) * S;
      const endY = L.footH + 0.022 * S + ci * 0.016 * S;
      const cableGeo = makeTaperedTube([
        [px, py, pz + 0.018 * S],
        [px, py, archZ],
        [(px + ringTargetX) * 0.5, py - 0.010 * S, archZ + 0.012 * S],
        [ringTargetX, endY + 0.012 * S, ringTargetZ],
        [ringTargetX + 0.012 * S, endY, L.baseD * 0.5 - 0.060 * S]
      ], 0.0048 * S, 20, 8);
      const cable = markNamedPart(makeMesh(`switch_patch_cable_${ci + 1}`, cableGeo, cMat));
      animGroup.add(cable);
      cableGeo.dispose();
    }
    bootGeo.dispose();

    // Two Plugged SFP+ Transceiver Modules with Pull-Tabs
    const sfpModGeo = makeRoundedBox(0.018 * S, 0.015 * S, 0.026 * S, 0.002 * S, 1, 2.4);
    const pullTabGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.014 * S, 0.001 * S, 1, 2.2);
    for (const [ti, sxOff, syOff, tabMat] of [
      [1, -0.014 * S, 0.013 * S, matCableA],
      [2, 0.014 * S, 0.013 * S, matCableB]
    ]) {
      const mod = makeMesh(`switch_sfp_module_${ti}`, sfpModGeo, matMetal);
      mod.position.set(sfpX + sxOff, L.footH + L.baseH * 0.5 + syOff, L.bezelFrontZ + 0.016 * S);
      animGroup.add(mod);

      const tab = makeMesh(`switch_sfp_tab_${ti}`, pullTabGeo, tabMat);
      tab.position.set(sfpX + sxOff, L.footH + L.baseH * 0.5 + syOff - 0.006 * S, L.bezelFrontZ + 0.030 * S);
      animGroup.add(tab);
    }
    sfpModGeo.dispose(); pullTabGeo.dispose();
  }

  // 7. Hinged Top Service Lid (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.008 * S, L.lidH, L.baseD + 0.008 * S, 0.008 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('switch_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rear Hinge Knuckles bridging Base & Lid
  const hingeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.32], [2, L.baseW * 0.32]]) {
    const knuckle = makeMesh(`switch_hinge_knuckle_${hi}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0, 0);
    lidPivot.add(knuckle);
  }
  hingeGeo.dispose();

  // Top Lid Structural Ribs (Top-Down Silhouette Polish)
  const ribGeo = makeRoundedBox(L.baseW * 0.34, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.4);
  for (let r = 0; r < 4; r++) {
    const rz = L.baseD * 0.24 + r * 0.042 * S;
    const ribL = makeMesh(`switch_lid_rib_l_${r + 1}`, ribGeo, matTrim);
    ribL.position.set(-L.baseW * 0.24, L.lidH + 0.001 * S, rz);
    lidOffset.add(ribL);

    const ribR = makeMesh(`switch_lid_rib_r_${r + 1}`, ribGeo, matTrim);
    ribR.position.set(L.baseW * 0.24, L.lidH + 0.001 * S, rz);
    lidOffset.add(ribR);
  }
  ribGeo.dispose();

  // Front Thumb-Latch Release on Lid (+Z)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const latch = makeMesh('switch_lid_latch', latchGeo, matMetal);
  latch.position.set(0, L.lidH * 0.5, L.baseD + 0.006 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Top Lid Brand Badge Decal (+Y)
  const matTopBadge = makeCanvasDecal('mat_switch_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('NET-SWITCH PRO', 24, 52, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('L3 MANAGED · 10GbE', 24, 86, w - 48);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.20 });
  mountSurfaceDecal('switch_top_badge', lidMesh, matTopBadge, [0.16 * S, 0.070 * S], {
    face: '+y',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 8. Standard Hardware Interface Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [sfpX, L.footH + L.baseH * 0.5, L.bezelFrontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_switch_chassis',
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