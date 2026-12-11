// Asset: heavy_automotive_battery | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Heavy 12V Commercial Automotive Battery
export const meta = {
  id: 'heavy_automotive_battery',
  name: 'Heavy Automotive Battery',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['automotive', 'battery', 'heavy', 'industrial', 'power', 'garage', 'workshop', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top service bay under the hinged lid for fuse modules or cells',
    top_stack: 'Top deck of hinged lid for stacking tools, jumper packs, or small props',
    slot_1: 'Positive (+) terminal post for power leads or clamps',
    slot_2: 'Negative (-) terminal post for ground leads or clamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_yellow',
      options: ['industrial_yellow', 'heavy_charcoal', 'marine_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    batteryWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasJumperClamps: {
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
      label: 'Industrial Heavy 12V',
      values: { colorway: 'industrial_yellow', accentColor: '', batteryWidth: 0.62, hasJumperClamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Cell',
      values: { colorway: 'heavy_charcoal', accentColor: '', batteryWidth: 0.48, hasJumperClamps: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Commercial Fleet Bank',
      values: { colorway: 'marine_cobalt', accentColor: '', batteryWidth: 0.80, hasJumperClamps: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Diagnostics',
      values: { colorway: 'heavy_charcoal', accentColor: '#00E5FF', batteryWidth: 0.64, hasJumperClamps: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Marine Reserve Pack',
      values: { colorway: 'marine_cobalt', accentColor: '#FF9E2C', batteryWidth: 0.72, hasJumperClamps: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_jumper_cables',
    'garage_floor_jack',
    'automotive_toolbox',
    'portable_air_compressor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_yellow', 'heavy_charcoal', 'marine_cobalt'], 'industrial_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const batteryWidth = clamp(options.batteryWidth, 0.48, 0.80, 0.62);
  const hasJumperClamps = options.hasJumperClamps !== undefined ? Boolean(options.hasJumperClamps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, batteryWidth, hasJumperClamps, openAmount, nightMode, scale: scaleVal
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
    industrial_yellow: { body: '#D99B26', lid: '#2F343D', rubber: '#262A31', led: '#3FB950', labelBg: '#1F242C' },
    heavy_charcoal:    { body: '#3C434E', lid: '#252930', rubber: '#1E2228', led: '#00E5FF', labelBg: '#232830' },
    marine_cobalt:     { body: '#2B5FA8', lid: '#29313D', rubber: '#232830', led: '#FF9E2C', labelBg: '#1B283C' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.024 * S;
  const plinthH = 0.044 * S;
  const bodyW = batteryWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.38 * S;
  const wallT = 0.040 * S;
  const recessD = 0.095 * S;
  const bodyBotY = footH * 0.5 + plinthH - 0.008 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const cavityFloorY = lidHingeY - recessD;
  const innerHalfW = bodyW * 0.5 - wallT;
  const innerHalfD = bodyD * 0.5 - wallT;
  const lidH = 0.056 * S;
  const archH = 0.036 * S;

  const L = strictLayout({
    S, footH, plinthH, bodyW, bodyH, bodyD, wallT, recessD,
    bodyBotY, bodyCenterY, lidHingeY, lidHingeZ, cavityFloorY,
    innerHalfW, innerHalfD, lidH, archH,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_battery_body', 'primary_surface', {
    color: pal.body, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_battery_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_battery_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_battery_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_battery_copper', 'metal_hardware', {
    color: '#D48A4C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPosRed = makeMat('mat_terminal_pos', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.04
  });
  const matNegDark = makeMat('mat_terminal_neg', 'secondary_trim', {
    color: '#2E333B', roughness: 0.48, metalness: 0.05
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_charge_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_battery_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A92A';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#1B1F26';
    for (let x = -32; x < w + 32; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x + 6, 34);
      ctx2d.lineTo(x - 14, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A92A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 40, w - 16, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('12V HEAVY DUTY', w * 0.5, 114, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('950 CCA  |  110 Ah', w * 0.5, 168, w - 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DEEP CYCLE  •  SEALED AGM', w * 0.5, 214, w - 48);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  const matVoltDecal = makeCanvasDecal('mat_volt_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A4052';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('12.8V', w * 0.5, 68, w - 32);
    const barW = 28;
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#3FB950' : '#2A4052';
      ctx2d.fillRect(28 + i * 34, 86, barW, 22);
    }
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_battery_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D48A4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: LEAD-ACID', w * 0.5, 72, w - 44);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('DO NOT TIP  •  RECYCLE Pb', w * 0.5, 128, w - 44);
    ctx2d.fillStyle = '#8E99A8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SERIES BCI-31T  |  IP66', w * 0.5, 174, w - 44);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.10 });

  const matLidDecal = makeCanvasDecal('mat_battery_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('+', 42, 82, 60);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('-', w - 42, 82, 60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, 76, w - 160);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_battery_body) matByName.mat_battery_body.color.set(p.body);
    if (matByName.mat_battery_lid) matByName.mat_battery_lid.color.set(p.lid);
    if (matByName.mat_battery_rubber) matByName.mat_battery_rubber.color.set(p.rubber);
    if (matByName.mat_charge_led) {
      matByName.mat_charge_led.color.set(lHex);
      setDayEmissive(matByName.mat_charge_led, lHex, 0.22);
      setNightEmissive(matByName.mat_charge_led, lHex, 1.45);
    }
    if (matByName.mat_volt_screen_decal) {
      setDayEmissive(matByName.mat_volt_screen_decal, lHex, 0.16);
      setNightEmissive(matByName.mat_volt_screen_decal, lHex, 0.95);
    }
  });

  // 1. Primary Base Plinth, Feet & Hold-Down Flanges
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.plinthH, L.bodyD + 0.036 * S, 0.014 * S, 2, L.smoothness, 0.96));
  const plinthMesh = markNamedPart(makeMesh('battery_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH * 0.5 + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`battery_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.032 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.bodyD * 0.62, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const ledge = makeMesh(`battery_holddown_${sx > 0 ? 'l' : 'r'}`, ledgeGeo, matRubber);
    ledge.position.set(sx * (L.bodyW * 0.5 + 0.022 * S), L.footH * 0.5 + L.plinthH * 0.52, 0);
    animGroup.add(ledge);
  }
  ledgeGeo.dispose();

  // 2. Main Recessed Battery Case (True Upward-Opening Hollow Service Cavity)
  const caseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const caseMesh = markNamedPart(makeMesh('battery_case', caseGeo, matBody));
  caseMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // 3. Corner Armor Guards, Structural Vertical Ribs & 1.5x Hex Bolts
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH - 0.020 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`battery_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matRubber);
      guard.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      for (const [bIdx, by] of [[1, L.bodyBotY + L.bodyH * 0.22], [2, L.bodyBotY + L.bodyH * 0.78]]) {
        const bolt = makeMesh(`battery_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx}`, boltGeo, matSteel);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), by, sz * (L.bodyD * 0.5 + 0.012 * S));
        animGroup.add(bolt);
      }
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH * 0.78, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`battery_rib_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBody);
      rib.position.set(sx * L.bodyW * 0.37, L.bodyCenterY, sz * (L.bodyD * 0.5 + 0.004 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.74, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sRib = makeMesh(`battery_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matBody);
    sRib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, 0.03 * S);
    animGroup.add(sRib);
  }
  sideRibGeo.dispose();

  // 4. Front Face (+Z): Spec Nameplate, Recessed Voltmeter & LED Charge Bar
  const frontPlateW = L.bodyW * 0.58;
  const frontPlateH = L.bodyH * 0.42;
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontPlateW, frontPlateH, 0.014 * S, 0.005 * S, 1, 2.8));
  const frontPlate = markNamedPart(makeMesh('battery_front_plate', frontPlateGeo, matLid));
  frontPlate.position.set(0, L.bodyBotY + L.bodyH * 0.32, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  mountSurfaceDecal('battery_front_spec_decal', frontPlate, matSpecDecal, [frontPlateW * 0.90, frontPlateH * 0.86], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const voltBayW = L.bodyW * 0.32;
  const voltBayH = L.bodyH * 0.24;
  const voltBayGeo = makeRecessedPanel(voltBayW, voltBayH, 0.024 * S, 0.013 * S, 0.011 * S, 0.005 * S, { upAxis: '+z' });
  const voltBay = markNamedPart(makeMesh('battery_volt_bay', voltBayGeo, matLid));
  voltBay.position.set(-L.bodyW * 0.11, L.bodyBotY + L.bodyH * 0.72, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(voltBay);
  voltBayGeo.dispose();

  mountSurfaceDecal('battery_volt_screen', voltBay, matVoltDecal, [voltBayW - 0.030 * S, voltBayH - 0.030 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const glassGeo = makeRoundedBox(voltBayW - 0.026 * S, voltBayH - 0.026 * S, 0.004 * S, 0.002 * S, 1, 2.4);
  const voltGlass = makeMesh('battery_volt_glass', glassGeo, matGlass, false);
  voltGlass.position.set(-L.bodyW * 0.11, L.bodyBotY + L.bodyH * 0.72, L.bodyD * 0.5 + 0.015 * S);
  animGroup.add(voltGlass);
  glassGeo.dispose();

  const ledBezelGeo = makeRoundedBox(L.bodyW * 0.20, 0.038 * S, 0.014 * S, 0.006 * S, 1, 2.8);
  const ledBezel = makeMesh('battery_led_bezel', ledBezelGeo, matRubber);
  ledBezel.position.set(L.bodyW * 0.18, L.bodyBotY + L.bodyH * 0.72, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledPipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [idx, ox] of [[-1, -0.026 * S], [0, 0], [1, 0.026 * S]].entries()) {
    const pip = makeMesh(`battery_charge_led_${idx + 1}`, ledPipGeo, matLed, false);
    pip.position.set(L.bodyW * 0.18 + ox[1], L.bodyBotY + L.bodyH * 0.72, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(pip);
  }
  ledPipGeo.dispose();

  // 5. Back Face (-Z): Warning Plate, Gas Vent Manifold & Overflow Drain Tube
  const rearPlateW = L.bodyW * 0.56;
  const rearPlateH = L.bodyH * 0.38;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.014 * S, 0.005 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('battery_rear_plate', rearPlateGeo, matLid));
  rearPlate.position.set(0, L.bodyBotY + L.bodyH * 0.36, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('battery_rear_decal', rearPlate, matRearDecal, [rearPlateW * 0.90, rearPlateH * 0.86], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ventBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.032 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const ventBar = markNamedPart(makeMesh('battery_rear_vent_manifold', ventBarGeo, matLid));
  ventBar.position.set(0, L.bodyBotY + L.bodyH * 0.78, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(ventBar);
  ventBarGeo.dispose();

  const drainPts = [
    [-L.bodyW * 0.24, L.bodyBotY + L.bodyH * 0.78, -L.bodyD * 0.5 - 0.014 * S],
    [-L.bodyW * 0.30, L.bodyBotY + L.bodyH * 0.74, -L.bodyD * 0.5 - 0.026 * S],
    [-L.bodyW * 0.31, L.bodyBotY + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.022 * S],
    [-L.bodyW * 0.31, L.bodyBotY + L.bodyH * 0.14, -L.bodyD * 0.5 - 0.018 * S]
  ];
  const drainGeo = makeTaperedTube(drainPts, 0.009 * S, 12, 8);
  const drainMesh = makeMesh('battery_rear_drain_tube', drainGeo, matRubber);
  animGroup.add(drainMesh);
  drainGeo.dispose();

  const clipGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  const drainClip = makeMesh('battery_rear_drain_clip', clipGeo, matSteel);
  drainClip.position.set(-L.bodyW * 0.31, L.bodyBotY + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(drainClip);
  clipGeo.dispose();

  // 6. Side Hardware: Carry D-Rings & Asymmetric Maxi-Fuse Module (-X)
  const dBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.048 * S, 0.088 * S, 0.005 * S, 1, 2.8));
  const dRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`battery_side_bracket_${sx > 0 ? 'l' : 'r'}`, dBracketGeo, matSteel);
    bracket.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * 0.54, 0.03 * S);
    animGroup.add(bracket);

    const ring = makeMesh(`battery_side_ring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matSteel);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.bodyBotY + L.bodyH * 0.48, 0.03 * S);
    animGroup.add(ring);
  }
  dBracketGeo.dispose();
  dRingGeo.dispose();

  const fuseBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.082 * S, 0.007 * S, 1, 2.6));
  const fuseBox = markNamedPart(makeMesh('battery_side_fuse_box', fuseBoxGeo, matLid));
  fuseBox.position.set(-L.bodyW * 0.5 - 0.012 * S, L.bodyBotY + L.bodyH * 0.52, -0.105 * S);
  animGroup.add(fuseBox);
  fuseBoxGeo.dispose();

  const fuseBusGeo = makeRoundedBox(0.010 * S, 0.055 * S, 0.042 * S, 0.003 * S, 1, 2.4);
  const fuseBus = makeMesh('battery_fuse_busbar', fuseBusGeo, matCopper);
  fuseBus.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bodyBotY + L.bodyH * 0.52, -0.105 * S);
  animGroup.add(fuseBus);
  fuseBusGeo.dispose();

  const fuseCoverGeo = makeRoundedBox(0.012 * S, 0.072 * S, 0.062 * S, 0.005 * S, 1, 2.4);
  const fuseCover = makeMesh('battery_fuse_cover', fuseCoverGeo, matGlass, false);
  fuseCover.position.set(-L.bodyW * 0.5 - 0.029 * S, L.bodyBotY + L.bodyH * 0.52, -0.105 * S);
  animGroup.add(fuseCover);
  fuseCoverGeo.dispose();

  // 7. Interior Top Service Bay: 6-Cell Filler Caps, Hydrometer & Lead SAE Terminals
  const deckGeo = makeRoundedBox(L.innerHalfW * 1.94, 0.014 * S, L.innerHalfD * 1.94, 0.004 * S, 1, 2.4);
  const cellDeck = markNamedPart(makeMesh('battery_cell_deck', deckGeo, matRubber));
  cellDeck.position.set(0, L.cavityFloorY + 0.007 * S, 0);
  animGroup.add(cellDeck);
  deckGeo.dispose();

  const rCap = 0.022 * S;
  const capGeo = makeLatheProfile([
    [0, 0], [rCap * 0.88, 0], [rCap, 0.006 * S], [rCap, 0.022 * S],
    [rCap * 0.85, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const slotGeo = makeRoundedBox(rCap * 1.25, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const capSpanX = L.innerHalfW * 1.56;
  for (let ci = 0; ci < 6; ci++) {
    const cx = -capSpanX * 0.5 + (capSpanX / 5) * ci;
    const cap = makeMesh(`battery_cell_cap_${ci + 1}`, capGeo, matLid);
    cap.position.set(cx, L.cavityFloorY + 0.010 * S, -L.innerHalfD * 0.42);
    animGroup.add(cap);

    const slot = makeMesh(`battery_cell_slot_${ci + 1}`, slotGeo, matSteel);
    slot.position.set(cx, L.cavityFloorY + 0.039 * S, -L.innerHalfD * 0.42);
    animGroup.add(slot);
  }
  capGeo.dispose();
  slotGeo.dispose();

  const rHydro = 0.020 * S;
  const hydroRingGeo = makeLatheProfile([
    [0, 0], [rHydro, 0], [rHydro, 0.018 * S], [rHydro * 0.72, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const hydroRing = makeMesh('battery_hydrometer_ring', hydroRingGeo, matSteel);
  hydroRing.position.set(0, L.cavityFloorY + 0.010 * S, L.innerHalfD * 0.42);
  animGroup.add(hydroRing);
  hydroRingGeo.dispose();

  const hydroEye = makeMesh('battery_hydrometer_eye', new THREE.SphereGeometry(rHydro * 0.56, 10, 8), matLed, false);
  hydroEye.scale.set(1, 0.45, 1);
  hydroEye.position.set(0, L.cavityFloorY + 0.030 * S, L.innerHalfD * 0.42);
  animGroup.add(hydroEye);

  const rPostBase = 0.018 * S;
  const rPostTop = 0.014 * S;
  const postGeo = makeLatheProfile([
    [0, 0], [rPostBase, 0], [rPostBase, 0.012 * S],
    [rPostTop, 0.052 * S], [rPostTop * 0.85, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const postPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const collarGeo = new THREE.TorusGeometry(rPostBase * 1.15, 0.007 * S, 8, 14);

  const postOffsetX = L.innerHalfW * 0.62;
  const postZ = L.innerHalfD * 0.40;
  for (const [isPos, sx, tag, matCollar] of [[true, 1, 'pos', matPosRed], [false, -1, 'neg', matNegDark]]) {
    const px = sx * postOffsetX;
    const plinth = makeMesh(`battery_post_plinth_${tag}`, postPlinthGeo, matLid);
    plinth.position.set(px, L.cavityFloorY + 0.018 * S, postZ);
    animGroup.add(plinth);

    const collar = makeMesh(`battery_post_collar_${tag}`, collarGeo, matCollar);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(px, L.cavityFloorY + 0.032 * S, postZ);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`battery_post_${tag}`, postGeo, isPos ? matCopper : matSteel));
    post.position.set(px, L.cavityFloorY + 0.024 * S, postZ);
    animGroup.add(post);
  }
  postGeo.dispose();
  postPlinthGeo.dispose();
  collarGeo.dispose();

  // 8. Optional Side Auxiliary Terminals, Jumper Cables & Sculpted Alligator Clamps
  if (hasJumperClamps) {
    const auxLugGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.013 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const jawPts = [
      [-0.048 * S, 0.0], [0.048 * S, 0.0], [0.054 * S, 0.018 * S],
      [0.014 * S, 0.026 * S], [-0.044 * S, 0.020 * S]
    ];
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const sleeveGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6);

    for (const [isPos, sx, tag, matIns] of [[true, 1, 'pos', matPosRed], [false, -1, 'neg', matNegDark]]) {
      const sideX = sx * (L.bodyW * 0.5);
      const lugY = L.bodyBotY + L.bodyH * 0.74;
      const lugZ = L.bodyD * 0.24;

      const lug = makeMesh(`battery_aux_lug_${tag}`, auxLugGeo, isPos ? matCopper : matSteel);
      lug.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      lug.position.set(sideX - sx * 0.004 * S, lugY, lugZ);
      animGroup.add(lug);

      const cleatY = L.bodyBotY + L.bodyH * 0.30;
      const cleatZ = -L.bodyD * 0.14;
      const cleat = makeMesh(`battery_clamp_cleat_${tag}`, cleatGeo, matRubber);
      cleat.position.set(sideX + sx * 0.010 * S, cleatY, cleatZ);
      animGroup.add(cleat);

      const clampX = sideX + sx * 0.032 * S;
      const jawTop = markNamedPart(makeMesh(`battery_clamp_jaw_top_${tag}`, jawGeo, matCopper));
      jawTop.rotation.y = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      jawTop.position.set(clampX, cleatY + 0.004 * S, cleatZ);
      animGroup.add(jawTop);

      const jawBot = makeMesh(`battery_clamp_jaw_bot_${tag}`, jawGeo, matCopper);
      jawBot.rotation.set(Math.PI, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0);
      jawBot.position.set(clampX, cleatY - 0.004 * S, cleatZ);
      animGroup.add(jawBot);

      const sleeveTop = makeMesh(`battery_clamp_grip_top_${tag}`, sleeveGeo, matIns);
      sleeveTop.rotation.y = Math.PI * 0.5;
      sleeveTop.position.set(clampX, cleatY + 0.018 * S, cleatZ - 0.034 * S);
      animGroup.add(sleeveTop);

      const sleeveBot = makeMesh(`battery_clamp_grip_bot_${tag}`, sleeveGeo, matIns);
      sleeveBot.rotation.y = Math.PI * 0.5;
      sleeveBot.position.set(clampX, cleatY - 0.018 * S, cleatZ - 0.034 * S);
      animGroup.add(sleeveBot);

      const cablePts = [
        [sideX + sx * 0.016 * S, lugY, lugZ],
        [sideX + sx * 0.056 * S, lugY - 0.025 * S, lugZ + 0.015 * S],
        [sideX + sx * 0.068 * S, L.bodyBotY + L.bodyH * 0.48, 0.04 * S],
        [sideX + sx * 0.058 * S, cleatY - 0.040 * S, cleatZ - 0.088 * S],
        [clampX, cleatY, cleatZ - 0.052 * S]
      ];
      const cableGeo = makeTaperedTube(cablePts, 0.013 * S, 16, 8);
      const cable = markNamedPart(makeMesh(`battery_jumper_cable_${tag}`, cableGeo, matIns));
      animGroup.add(cable);
      cableGeo.dispose();
    }
    auxLugGeo.dispose();
    cleatGeo.dispose();
    jawGeo.dispose();
    sleeveGeo.dispose();
  }

  // 9. Articulated Hinged Top Protective Service Lid (Zeroed Rest Pose + Hollow Interior)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bodyW + 0.016 * S, L.bodyW * 0.96, L.lidH,
    L.bodyD + 0.016 * S, L.bodyD * 0.94, L.archH,
    { hollow: true, wallThickness: 0.024 * S }
  );
  const lidMesh = markNamedPart(makeMesh('battery_service_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.068 * S, 10);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`battery_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * L.bodyW * 0.30, 0, -0.006 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.010 * S,
    L.bodyD + 0.026 * S, L.bodyD * 0.95, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const strap = makeMesh(`battery_lid_strap_${bIdx}`, strapGeo, matRubber);
    strap.position.set(bx, L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.062 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`battery_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matRubber);
    latch.position.set(sx * L.bodyW * 0.28, -0.010 * S, L.bodyD + 0.014 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Heavy Top Carry Handle Arch
  const handleHalfW = L.bodyW * 0.22;
  const handleBaseY = L.lidH + L.archH - 0.014 * S;
  const handleTopY = L.lidH + L.archH + 0.056 * S;
  const handlePts = [
    [-handleHalfW, handleBaseY, L.bodyD * 0.5],
    [-handleHalfW, handleTopY, L.bodyD * 0.5],
    [0, handleTopY + 0.008 * S, L.bodyD * 0.5],
    [handleHalfW, handleTopY, L.bodyD * 0.5],
    [handleHalfW, handleBaseY, L.bodyD * 0.5]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.015 * S, 0.019 * S, 0.015 * S, 0.016 * S], 18, 10);
  const handleMesh = markNamedPart(makeMesh('battery_carry_handle', handleGeo, matRubber));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const lidBadgeW = L.bodyW * 0.44;
  const lidBadgeD = 0.088 * S;
  const lidBadgeGeo = makeRoundedBox(lidBadgeW, 0.010 * S, lidBadgeD, 0.003 * S, 1, 2.4);
  const lidBadge = makeMesh('battery_lid_badge', lidBadgeGeo, matLid);
  lidBadge.position.set(0, L.lidH + L.archH - 0.004 * S, L.bodyD * 0.78);
  lidOffset.add(lidBadge);
  lidBadgeGeo.dispose();

  mountSurfaceDecal('battery_lid_decal', lidBadge, matLidDecal, [lidBadgeW * 0.90, lidBadgeD * 0.86], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.064 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [postOffsetX, L.cavityFloorY + 0.080 * S, postZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-postOffsetX, L.cavityFloorY + 0.080 * S, postZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(caseMesh, {
    name: 'col_battery_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_battery_lid',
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