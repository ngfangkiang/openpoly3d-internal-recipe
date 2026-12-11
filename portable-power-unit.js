// Asset: portable_power_unit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'portable_power_unit',
  name: 'Portable Power Unit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'power_station', 'battery', 'generator', 'portable', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top recessed cable bay under hinged lid for adapters or power cords',
    top_stack: 'Top wireless charging pad on closed lid for lanterns, phones, or radios',
    slot_1: 'Front auxiliary output port bay for plug-in power accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_amber',
      options: ['expedition_amber', 'tactical_olive', 'arctic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.64,
      step: 0.02
    },
    hasSolarWingAndLamp: {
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
      label: 'Expedition Field Station',
      values: { colorway: 'expedition_amber', accentColor: '', unitWidth: 0.48, hasSolarWingAndLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Battery',
      values: { colorway: 'tactical_olive', accentColor: '', unitWidth: 0.38, hasSolarWingAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Arctic Generator',
      values: { colorway: 'arctic_cobalt', accentColor: '', unitWidth: 0.64, hasSolarWingAndLamp: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Floodlight',
      values: { colorway: 'expedition_amber', accentColor: '#00E5FF', unitWidth: 0.50, hasSolarWingAndLamp: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Tactical Core',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', unitWidth: 0.56, hasSolarWingAndLamp: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'foldable_solar_panel',
    'camp_led_lantern',
    'insulated_cooler_box',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_amber', 'tactical_olive', 'arctic_cobalt'], 'expedition_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.38, 0.64, 0.48);
  const hasSolarWingAndLamp = options.hasSolarWingAndLamp !== undefined ? Boolean(options.hasSolarWingAndLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSolarWingAndLamp, openAmount, nightMode, scale: scaleVal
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
    expedition_amber: { body: '#363D47', armor: '#E87A24', rubber: '#262B33', metal: '#B8C4D0', dark: '#2E343D', led: '#00E5FF', lamp: '#FFB347' },
    tactical_olive:   { body: '#455240', armor: '#C9A45C', rubber: '#252924', metal: '#9EA8B2', dark: '#2B302A', led: '#FF9E2C', lamp: '#FFE299' },
    arctic_cobalt:    { body: '#D4DDE7', armor: '#2F6FD6', rubber: '#2C333E', metal: '#C2CDD9', dark: '#38414E', led: '#00E5FF', lamp: '#E8F7FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_amber;
  const ledHex = resolveHex(accentColor, pal.led);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.30 * S;
  const bodyD = 0.32 * S;
  const footH = 0.024 * S;
  const trayH = 0.068 * S;
  const trayW = bodyW - 0.024 * S;
  const trayD = bodyD - 0.024 * S;
  const lidH = 0.044 * S;
  const lidArchH = 0.018 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const trayCenterY = bodyTopY + trayH * 0.5 - 0.008 * S;
  const lidHingeY = bodyTopY + trayH - 0.008 * S;
  const lidHingeZ = -trayD * 0.5;
  const rDial = 0.024 * S;
  const rPort = 0.019 * S;
  const rBolt = 0.0065 * S;
  const rCable = 0.0075 * S;
  const rHandle = 0.014 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, trayH, trayW, trayD,
    lidH, lidArchH, bodyCenterY, bodyTopY, trayCenterY, lidHingeY, lidHingeZ,
    rDial, rPort, rBolt, rCable, rHandle, hasSolarWingAndLamp
  });

  const matBody = makeMat('mat_power_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_power_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.42, metalness: 0.12, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_power_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_power_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_power_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_power_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matLed = makeMat('mat_power_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLamp = makeMat('mat_power_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_power_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B141D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 76px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('98%', 28, 102, 200);

    ctx2d.fillStyle = '#FFB347';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('1200W OUT', w - 28, 66, 220);

    ctx2d.fillStyle = '#4ADE80';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SOLAR 240W', w - 28, 106, 220);

    const barX = 28;
    const barY = 148;
    const barW = w - 56;
    const barH = 42;
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(barX, barY, barW, barH);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 7 ? '#00E5FF' : '#1E3A52';
      ctx2d.fillRect(barX + 8 + i * ((barW - 16) / 8), barY + 7, (barW - 16) / 8 - 8, barH - 14);
    }

    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AC 230V · USB-C PD · DC 12V', 28, 226, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matRearSpecDecal = makeCanvasDecal('mat_power_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E87A24';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PPU-1200 FIELD UNIT', 22, 52, w - 44);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('LiFePO4 1024Wh · IP65 RUGGED', 22, 90, w - 44);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillText('SOLAR INPUT: 12-60V MAX 400W', 22, 122, w - 44);
  }, { width: 384, height: 144, roughness: 0.38, metalness: 0.22, transparent: false });

  const matWirelessPadDecal = makeCanvasDecal('mat_power_wireless_pad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E87A24';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.26);
    ctx2d.lineTo(w * 0.36, h * 0.54);
    ctx2d.lineTo(w * 0.49, h * 0.54);
    ctx2d.lineTo(w * 0.45, h * 0.74);
    ctx2d.lineTo(w * 0.64, h * 0.46);
    ctx2d.lineTo(w * 0.51, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.12, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_amber;
    const lHex = rHex(applied.accentColor, p.led);
    const wHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_power_body) matByName.mat_power_body.color.set(p.body);
    if (matByName.mat_power_armor) matByName.mat_power_armor.color.set(p.armor);
    if (matByName.mat_power_rubber) matByName.mat_power_rubber.color.set(p.rubber);
    if (matByName.mat_power_metal) matByName.mat_power_metal.color.set(p.metal);
    if (matByName.mat_power_dark) matByName.mat_power_dark.color.set(p.dark);
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(lHex);
      setDayEmissive(matByName.mat_power_led, lHex, 0.28);
      setNightEmissive(matByName.mat_power_led, lHex, 1.45);
    }
    if (matByName.mat_power_lamp) {
      matByName.mat_power_lamp.color.set(wHex);
      setDayEmissive(matByName.mat_power_lamp, wHex, 0.12);
      setNightEmissive(matByName.mat_power_lamp, wHex, 1.65);
    }
    if (matByName.mat_power_screen_decal) {
      setDayEmissive(matByName.mat_power_screen_decal, lHex, 0.22);
      setNightEmissive(matByName.mat_power_screen_decal, lHex, 0.95);
    }
  });

  // 1. Primary Chassis Body & Feet
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.97 });
  const bodyMesh = markNamedPart(makeMesh('power_unit_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.032 * S, L.bodyD + 0.012 * S, 0.010 * S, 1, 2.5));
  const skidMesh = makeMesh('power_base_bumper', skidGeo, matRubber);
  skidMesh.position.set(0, L.footH + 0.016 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.072 * S, 0.010 * S, 1, 2.6);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.014 * S, 0.044 * S, 0.012 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`power_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`power_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matArmor);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      for (const by of [L.footH + 0.055 * S, L.bodyTopY - 0.045 * S]) {
        const bolt = makeMesh(`power_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${by > L.bodyCenterY ? 't' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), by, sz * (L.bodyD * 0.5 + 0.011 * S));
        animGroup.add(bolt);
      }
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); boltGeo.dispose();

  // 2. Top Recessed Cable-Storage Tray (True Hollow Cavity)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.028 * S, L.trayH * 0.76, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('power_top_tray', trayGeo, matDark));
  trayMesh.position.set(0, L.trayCenterY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Interior storage contents: coiled orange solar cable + compact AC power adapter
  const cablePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cablePts.push([
      -L.trayW * 0.19 + Math.cos(a) * 0.058 * S,
      L.bodyTopY + 0.016 * S + Math.sin(a * 2) * 0.004 * S,
      Math.sin(a) * 0.052 * S
    ]);
  }
  const cableGeo = makeTaperedTube(cablePts, L.rCable, 24, 8, { closed: true });
  const cableMesh = markNamedPart(makeMesh('interior_charge_cable', cableGeo, matArmor));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const adapterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const adapterMesh = markNamedPart(makeMesh('interior_power_brick', adapterGeo, matRubber));
  adapterMesh.position.set(L.trayW * 0.20, L.bodyTopY + 0.020 * S, 0.008 * S);
  adapterMesh.rotation.y = -0.14;
  animGroup.add(adapterMesh);
  adapterGeo.dispose();

  // 3. Front Control Panel (+Z) — Display, AC Outlets, DC/USB Ports & Rotary Dial
  const panelW = L.bodyW - 0.088 * S;
  const panelH = L.bodyH - 0.062 * S;
  const panelD = 0.024 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('power_front_panel', panelGeo, matDark));
  panelMesh.position.set(0, L.bodyCenterY + 0.006 * S, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  // Telemetry OLED Screen + Clear Protective Lens
  const screenW = panelW * 0.56;
  const screenH = panelH * 0.40;
  const screenY = L.bodyCenterY + panelH * 0.24;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.010 * S, 0.004 * S, 1, 2.5);
  const screenBack = markNamedPart(makeMesh('power_screen_housing', screenBackGeo, matRubber));
  screenBack.position.set(0, screenY, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('power_oled_screen', screenBack, matScreenDecal, [screenW * 0.92, screenH * 0.88], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const lensGeo = makeRoundedBox(screenW * 0.95, screenH * 0.92, 0.004 * S, 0.003 * S, 1, 2.5);
  const lensMesh = makeMesh('power_screen_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, screenY, L.bodyD * 0.5 + 0.019 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Left Front: Dual AC Outlets + Glowing Power Strip
  const outletGeo = makeRecessedPanel(0.056 * S, 0.056 * S, 0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
  for (const [idx, ox] of [[1, -panelW * 0.30], [2, -panelW * 0.11]]) {
    const outlet = makeMesh(`power_ac_outlet_${idx}`, outletGeo, matRubber);
    outlet.position.set(ox, L.bodyCenterY - panelH * 0.20, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(outlet);
  }
  outletGeo.dispose();

  const statusBarGeo = makeRoundedBox(panelW * 0.34, 0.011 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const statusBar = makeMesh('power_status_led_bar', statusBarGeo, matLed, false);
  statusBar.position.set(-panelW * 0.205, L.bodyCenterY - panelH * 0.39, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // Right Front: Rotary Master Dial + 12V DC Cap + USB-C Cluster
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.84, 0.022 * S], [0, 0.022 * S]
  ], 16));
  dialGeo.rotateX(Math.PI / 2);
  const dialMesh = markNamedPart(makeMesh('power_master_dial', dialGeo, matMetal));
  dialMesh.position.set(panelW * 0.28, L.bodyCenterY - panelH * 0.17, L.bodyD * 0.5 + 0.011 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const dialRingGeo = new THREE.TorusGeometry(L.rDial + 0.005 * S, 0.0038 * S, 8, 18);
  const dialRing = makeMesh('power_dial_led_ring', dialRingGeo, matLed, false);
  dialRing.position.set(panelW * 0.28, L.bodyCenterY - panelH * 0.17, L.bodyD * 0.5 + 0.015 * S);
  animGroup.add(dialRing);
  dialRingGeo.dispose();

  const dcPortGeo = makeLatheProfile([
    [0, 0], [L.rPort, 0], [L.rPort, 0.016 * S], [L.rPort * 0.82, 0.020 * S], [0, 0.020 * S]
  ], 14);
  dcPortGeo.rotateX(Math.PI / 2);
  const dcPort = makeMesh('power_dc12v_cap', dcPortGeo, matArmor);
  dcPort.position.set(panelW * 0.09, L.bodyCenterY - panelH * 0.17, L.bodyD * 0.5 + 0.011 * S);
  animGroup.add(dcPort);
  dcPortGeo.dispose();

  const usbBlockGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const usbBlock = makeMesh('power_usb_cluster', usbBlockGeo, matMetal);
  usbBlock.position.set(panelW * 0.18, L.bodyCenterY - panelH * 0.36, L.bodyD * 0.5 + 0.013 * S);
  animGroup.add(usbBlock);
  usbBlockGeo.dispose();

  // 4. Left & Right Cooling Grilles (+X / -X) + Tie-Down Loops
  const ventD = 0.020 * S;
  const ventH = L.bodyH * 0.52;
  const ventZ = L.bodyD * 0.56;
  const slatGeo = makeRoundedBox(0.010 * S, 0.012 * S, ventZ - 0.026 * S, 0.003 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const sideFace = sx > 0 ? '+x' : '-x';
    const ventGeo = makeRecessedPanel(ventD, ventH, ventZ, 0.014 * S, 0.011 * S, 0.004 * S, { upAxis: sideFace });
    const ventMesh = makeMesh(`power_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matDark);
    ventMesh.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (let vi = -2; vi <= 2; vi++) {
      const slat = makeMesh(`power_vent_slat_${sx > 0 ? 'l' : 'r'}_${vi + 2}`, slatGeo, matMetal);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyCenterY + vi * 0.024 * S, 0);
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 5. Rear Face (-Z): Aluminum Heatsink Fins, Spec Nameplate & Hinge Knuckles
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.44, 0.018 * S, 0.003 * S, 1, 2.5));
  for (let fi = -3; fi <= 3; fi++) {
    const fin = makeMesh(`power_rear_fin_${fi + 3}`, finGeo, matMetal);
    fin.position.set(fi * (L.bodyW * 0.105), L.bodyCenterY + 0.045 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('power_rear_spec_plate', bodyMesh, matRearSpecDecal, [L.bodyW * 0.54, L.bodyH * 0.28], {
    face: '-z', offsetUV: [0, -L.bodyH * 0.28], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 10);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`power_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.trayW * 0.30), L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Conditional Structure Knob: Side Emergency LED Floodlight (+X) & Solar Aux Pod (-X)
  if (L.hasSolarWingAndLamp) {
    const lampFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.54, 0.105 * S, 0.010 * S, 2, 2.4));
    const lampFrame = markNamedPart(makeMesh('side_worklight_housing', lampFrameGeo, matArmor));
    lampFrame.position.set(L.bodyW * 0.5 + 0.024 * S, L.bodyCenterY + 0.018 * S, 0.052 * S);
    animGroup.add(lampFrame);
    lampFrameGeo.dispose();

    const lampDiffuserGeo = makeRoundedBox(0.012 * S, L.bodyH * 0.42, 0.078 * S, 0.005 * S, 1, 2.4);
    const lampDiffuser = markNamedPart(makeMesh('side_worklight_emitter', lampDiffuserGeo, matLamp, false));
    lampDiffuser.position.set(L.bodyW * 0.5 + 0.042 * S, L.bodyCenterY + 0.018 * S, 0.052 * S);
    animGroup.add(lampDiffuser);
    lampDiffuserGeo.dispose();

    const guardPts = [
      [L.bodyW * 0.5 + 0.014 * S, L.bodyCenterY - L.bodyH * 0.24, 0.052 * S],
      [L.bodyW * 0.5 + 0.054 * S, L.bodyCenterY - L.bodyH * 0.20, 0.052 * S],
      [L.bodyW * 0.5 + 0.054 * S, L.bodyCenterY + L.bodyH * 0.24, 0.052 * S],
      [L.bodyW * 0.5 + 0.014 * S, L.bodyCenterY + L.bodyH * 0.28, 0.052 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.0055 * S, 16, 8);
    const guardMesh = makeMesh('side_worklight_guard', guardGeo, matMetal);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Opposite side (-X): Clip-on Solar Charge Controller Pod + Umbilical Cable
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH * 0.50, 0.13 * S, 0.010 * S, 2, 2.4));
    const podMesh = markNamedPart(makeMesh('side_solar_mppt_pod', podGeo, matRubber));
    podMesh.position.set(-L.bodyW * 0.5 - 0.026 * S, L.bodyCenterY - 0.012 * S, -0.028 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podBadgeGeo = makeRoundedBox(0.008 * S, 0.016 * S, 0.068 * S, 0.003 * S, 1, 2.4);
    const podBadge = makeMesh('side_solar_pod_led', podBadgeGeo, matLed, false);
    podBadge.position.set(-L.bodyW * 0.5 - 0.048 * S, L.bodyCenterY + 0.032 * S, -0.028 * S);
    animGroup.add(podBadge);
    podBadgeGeo.dispose();

    const jumperPts = [
      [-L.bodyW * 0.5 - 0.026 * S, L.bodyCenterY + L.bodyH * 0.22, -0.028 * S],
      [-L.bodyW * 0.5 - 0.048 * S, L.bodyCenterY + L.bodyH * 0.34, 0.036 * S],
      [-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY + L.bodyH * 0.26, 0.088 * S]
    ];
    const jumperGeo = makeTaperedTube(jumperPts, L.rCable * 1.15, 16, 8);
    const jumperMesh = makeMesh('side_solar_jumper_cable', jumperGeo, matArmor);
    animGroup.add(jumperMesh);
    jumperGeo.dispose();
  }

  // 7. Hinged Top Protective Lid + Integrated Carry Handle (Zero Sweep-Arc Clipping)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.trayW + 0.012 * S, L.trayW - 0.008 * S, L.lidH, L.trayD + 0.012 * S, L.trayD - 0.008 * S, L.lidArchH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('power_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.trayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Wireless Charging Pad Medallion (Circular Decal on Flat Crown Cap)
  const padRadius = Math.min(L.trayW, L.trayD) * 0.25;
  const padBaseGeo = new THREE.CylinderGeometry(padRadius, padRadius * 1.06, 0.010 * S, 20);
  const padBase = makeMesh('lid_wireless_pad_base', padBaseGeo, matRubber);
  padBase.position.set(0, L.lidH + L.lidArchH - 0.002 * S, L.trayD * 0.5);
  lidOffset.add(padBase);
  padBaseGeo.dispose();

  mountSurfaceDecal('lid_wireless_pad_icon', padBase, matWirelessPadDecal, [padRadius * 1.80, padRadius * 1.80], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  // Front Lid Clasp Latch
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('lid_front_latch', latchGeo, matArmor));
  latchMesh.position.set(0, 0.006 * S, L.trayD + 0.010 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // Integrated Heavy-Duty Carry Handle (Mounted on lidOffset for 100% Open Clearance)
  const handleSpanX = L.trayW * 0.36;
  const handleTopY = L.lidH + L.lidArchH + 0.068 * S;
  const handleZ = L.trayD * 0.5;
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.052 * S, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matArmor);
    boss.position.set(sx * handleSpanX, L.lidH + L.lidArchH * 0.45, handleZ);
    lidOffset.add(boss);

    makeStrutBetween(
      `handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * handleSpanX, L.lidH + L.lidArchH * 0.50, handleZ],
      [sx * (handleSpanX - 0.018 * S), handleTopY, handleZ],
      [0.013 * S, 0.011 * S],
      matMetal,
      { embed: 0.010 * S, radialSeg: 10, parent: lidOffset }
    );
  }
  bossGeo.dispose();

  const handleBarGeo = makeLatheProfile([
    [0, -handleSpanX + 0.008 * S],
    [L.rHandle * 0.85, -handleSpanX + 0.008 * S],
    [L.rHandle * 0.85, -handleSpanX * 0.55],
    [L.rHandle * 1.18, -handleSpanX * 0.50],
    [L.rHandle * 1.18, handleSpanX * 0.50],
    [L.rHandle * 0.85, handleSpanX * 0.55],
    [L.rHandle * 0.85, handleSpanX - 0.008 * S],
    [0, handleSpanX - 0.008 * S]
  ], 14);
  handleBarGeo.rotateZ(-Math.PI / 2);
  const handleBar = markNamedPart(makeMesh('power_carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, handleTopY, handleZ);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  // 8. Standard Hardware Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyTopY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.006 * S, L.trayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [panelW * 0.09, L.bodyCenterY - panelH * 0.17, L.bodyD * 0.5 + 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_power_unit_body',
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