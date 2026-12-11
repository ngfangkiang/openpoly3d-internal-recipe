// Asset: rackmount_server_chassis | Pack: office_tech | OpenPoly3D V1.0 Recipe
// 4U modular enterprise server chassis with hinged top service lid, hot-swap NVMe sled, and dual redundant PSUs.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rackmount_server_chassis',
  name: 'Rackmount Server Chassis',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_hardware', 'customizable_colorway'],
  sceneTags: ['server', 'chassis', 'rackmount', 'datacenter', 'hardware', 'office_tech', 'computing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of service lid for stacking additional chassis units or diagnostic laptops',
    interior_socket: 'Inside motherboard cavity for compute modules, cards, or status VFX',
    slot_1: 'Hot-swap NVMe drive sled bay for storage cartridge pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'titanium_cloud', 'crimson_blade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisUnits: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasRedundantPsu: {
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
      label: '4U Enterprise Node',
      values: { colorway: 'datacenter_slate', accentColor: '', chassisUnits: 4, hasRedundantPsu: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '2U Edge Blade',
      values: { colorway: 'titanium_cloud', accentColor: '', chassisUnits: 2, hasRedundantPsu: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '6U AI Compute Tower',
      values: { colorway: 'crimson_blade', accentColor: '', chassisUnits: 6, hasRedundantPsu: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Telemetry Maintenance',
      values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', chassisUnits: 4, hasRedundantPsu: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '5U Storage Appliance',
      values: { colorway: 'titanium_cloud', accentColor: '#FF9E2C', chassisUnits: 5, hasRedundantPsu: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'modular_server_rack_cabinet',
    'network_patch_switch_1u',
    'ups_battery_backup_unit',
    'datacenter_crash_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'titanium_cloud', 'crimson_blade'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisUnits = clampInt(options.chassisUnits, 2, 6, 4);
  const hasRedundantPsu = options.hasRedundantPsu !== undefined ? Boolean(options.hasRedundantPsu) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisUnits, hasRedundantPsu, openAmount, nightMode, scale: scaleVal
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
    datacenter_slate: { body: '#3A424E', trim: '#232830', steel: '#B4C0CC', copper: '#C97B4B', pcb: '#1F5C42', latch: '#2F6FD6', led: '#00E5FF', warn: '#3FB950' },
    titanium_cloud:   { body: '#8D98A6', trim: '#2D343E', steel: '#D0D9E2', copper: '#D48A52', pcb: '#1E4C6E', latch: '#00A8CC', led: '#38BDF8', warn: '#FF9E2C' },
    crimson_blade:    { body: '#2E323A', trim: '#1B1E24', steel: '#AEB8C4', copper: '#D49A4C', pcb: '#2B3A4A', latch: '#C93B4B', led: '#FF3B6B', warn: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = 0.58 * S;
  const bodyD = 0.78 * S;
  const footH = 0.028 * S;
  const bodyH = Math.max(0.145 * S, chassisUnits * 0.056 * S);
  const wallT = 0.028 * S;
  const cavityD = bodyH * 0.76;
  const cavityFloorY = footH + bodyH - cavityD;
  const lidThick = 0.024 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.012 * S;
  const earW = 0.044 * S;
  const bayRows = Math.min(3, Math.max(1, Math.floor(chassisUnits / 2)));
  const bayCols = 3;
  const bayAreaW = bodyW * 0.62;
  const bayAreaH = bodyH - 0.044 * S;
  const sledW = (bayAreaW - 0.024 * S) / bayCols;
  const sledH = (bayAreaH - (bayRows - 1) * 0.010 * S) / bayRows;
  const sledD = 0.19 * S;
  const sledStroke = 0.15 * S;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.5;

  const L = strictLayout({
    S, bodyW, bodyD, footH, bodyH, wallT, cavityD, cavityFloorY,
    lidThick, lidHingeY, lidHingeZ, earW, bayRows, bayCols,
    bayAreaW, bayAreaH, sledW, sledH, sledD, sledStroke, smoothness
  });

  const matBody = makeMat('mat_chassis_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chassis_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_chassis_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matCopper = makeMat('mat_chassis_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_chassis_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.72, metalness: 0.08
  });
  const matLatch = makeMat('mat_chassis_latch', 'cloth_accent', {
    color: pal.latch, roughness: 0.44, metalness: 0.12
  });
  const matGlass = makeMat('mat_chassis_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_chassis_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWarn = makeMat('mat_chassis_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.15
  });

  const matLcdDecal = makeCanvasDecal('mat_chassis_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091521';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4F6E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('NODE-04  ONLINE', 18, 38, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('TEMP 38C | 99.9%', 18, 66, w - 36);
    for (let i = 0; i < 8; i++) {
      const barH = 14 + ((i * 11 + 7) % 28);
      ctx2d.fillStyle = i < 6 ? '#00E5FF' : '#FF9E2C';
      ctx2d.fillRect(18 + i * 26, h - 16 - barH, 18, barH);
    }
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#0B3A4A', dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matTopDiagram = makeCanvasDecal('mat_chassis_top_diagram', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D0D9E2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D0D9E2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SERVICE MAP // FRONT AIRFLOW ->', 30, 52, w - 60);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 74, 120, 140);
    ctx2d.strokeRect(172, 74, 130, 140);
    ctx2d.strokeRect(324, 74, 156, 140);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('NVMe BAY', 42, 150, 96);
    ctx2d.fillText('FAN WALL', 184, 150, 106);
    ctx2d.fillText('DUAL CPU', 340, 150, 124);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });

  const matRearTag = makeCanvasDecal('mat_chassis_rear_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B1E24';
    ctx2d.fillRect(8, 8, w - 16, 30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('ASSET ID: SRV-4U-88', 16, 29, w - 32);
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 7 : 4;
      ctx2d.fillStyle = '#1B1E24';
      ctx2d.fillRect(16 + i * 12, 48, bw, 46);
    }
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('AC 240V 50/60HZ REDUNDANT', 16, 114, w - 32);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.05, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_chassis_body) matByName.mat_chassis_body.color.set(p.body);
    if (matByName.mat_chassis_trim) matByName.mat_chassis_trim.color.set(p.trim);
    if (matByName.mat_chassis_steel) matByName.mat_chassis_steel.color.set(p.steel);
    if (matByName.mat_chassis_copper) matByName.mat_chassis_copper.color.set(p.copper);
    if (matByName.mat_chassis_pcb) matByName.mat_chassis_pcb.color.set(p.pcb);
    if (matByName.mat_chassis_latch) matByName.mat_chassis_latch.color.set(p.latch);
    if (matByName.mat_chassis_led) {
      matByName.mat_chassis_led.color.set(gHex);
      setDayEmissive(matByName.mat_chassis_led, gHex, 0.22);
      setNightEmissive(matByName.mat_chassis_led, gHex, 1.45);
    }
    if (matByName.mat_chassis_warn) {
      matByName.mat_chassis_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_chassis_warn, p.warn, 0.18);
      setNightEmissive(matByName.mat_chassis_warn, p.warn, 1.15);
    }
    if (matByName.mat_chassis_lcd) {
      setDayEmissive(matByName.mat_chassis_lcd, '#0B3A4A', 0.28);
      setNightEmissive(matByName.mat_chassis_lcd, gHex, 0.85);
    }
  });

  // ---- Primary Chassis Body (Hollow +Y Maintenance Cavity) ----
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.010 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('chassis_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // ---- 4 Rubber Isolation Feet & Side Telescopic Rack Rails ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.footH, 0.078 * S, 0.010 * S, 2, L.smoothness));
  const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
  rivetGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chassis_foot_${tagX}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }

    const railH = Math.min(0.052 * S, L.bodyH * 0.36);
    const rail = markNamedPart(makeMesh(`rack_rail_${tagX}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, railH, L.bodyD - 0.07 * S, 0.004 * S, 1, 2.8)), matSteel));
    rail.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.5, -0.006 * S);
    animGroup.add(rail);

    for (let ri = 0; ri < 4; ri++) {
      const rz = -L.bodyD * 0.36 + ri * (L.bodyD * 0.24);
      const bolt = makeMesh(`rail_bolt_${tagX}_${ri + 1}`, rivetGeo, matTrim);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.footH + L.bodyH * 0.5, rz);
      animGroup.add(bolt);
    }

    // Front Rackmount Ears, Chunky Grab Handles & Captive Thumbscrews
    const ear = markNamedPart(makeMesh(`rack_ear_${tagX}`, bakeConvexEdgeHighlight(makeRoundedBox(L.earW, L.bodyH - 0.012 * S, 0.022 * S, 0.005 * S, 2, 2.6)), matSteel));
    ear.position.set(sx * (L.bodyW * 0.5 + L.earW * 0.44), L.footH + L.bodyH * 0.5, L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(ear);

    const hX = sx * (L.bodyW * 0.5 + L.earW * 0.52);
    const hTopY = L.footH + L.bodyH * 0.76;
    const hBotY = L.footH + L.bodyH * 0.24;
    const hFrontZ = L.bodyD * 0.5 + 0.044 * S;
    makeStrutBetween(`ear_handle_top_${tagX}`, [hX, hTopY, L.bodyD * 0.5 - 0.008 * S], [hX, hTopY, hFrontZ], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`ear_handle_bot_${tagX}`, [hX, hBotY, L.bodyD * 0.5 - 0.008 * S], [hX, hBotY, hFrontZ], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`ear_handle_grip_${tagX}`, [hX, hBotY - 0.004 * S, hFrontZ], [hX, hTopY + 0.004 * S, hFrontZ], 0.010 * S, matSteel, { parent: animGroup, embed: 0.004 * S });

    const screwGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.020 * S, 8);
    screwGeo.rotateX(Math.PI / 2);
    for (const [si, sy] of [[1, L.footH + L.bodyH * 0.84], [2, L.footH + L.bodyH * 0.16]]) {
      const screw = makeMesh(`ear_thumbscrew_${tagX}_${si}`, screwGeo, matLatch);
      screw.position.set(sx * (L.bodyW * 0.5 + L.earW * 0.20), sy, L.bodyD * 0.5 + 0.004 * S);
      animGroup.add(screw);
    }
    screwGeo.dispose();
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // ---- Interior Motherboard, Dual CPU Heatsinks, RAM & Fan Wall ----
  const innerW = L.bodyW - L.wallT * 2.2;
  const innerD = L.bodyD - L.wallT * 2.2;
  const mobo = markNamedPart(makeMesh('interior_motherboard', makeRoundedBox(innerW * 0.94, 0.012 * S, innerD * 0.62, 0.003 * S, 1, 2.5), matPcb));
  mobo.position.set(0, L.cavityFloorY + 0.006 * S, -innerD * 0.16);
  animGroup.add(mobo);

  const sinkH = Math.min(L.cavityD * 0.62, 0.088 * S);
  const sinkBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, sinkH, 0.095 * S, 0.006 * S, 1, 2.8));
  const ramGeo = makeRoundedBox(0.008 * S, sinkH * 0.72, 0.105 * S, 0.002 * S, 1, 2.4);
  for (const [ci, cx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const sink = markNamedPart(makeMesh(`cpu_heatsink_${ci}`, sinkBaseGeo, matSteel));
    sink.position.set(cx, L.cavityFloorY + 0.012 * S + sinkH * 0.5, -0.10 * S);
    animGroup.add(sink);

    makeStrutBetween(`cpu_heatpipe_${ci}`, [cx - 0.032 * S, L.cavityFloorY + 0.022 * S, -0.10 * S], [cx + 0.032 * S, L.cavityFloorY + 0.012 * S + sinkH + 0.004 * S, -0.10 * S], 0.006 * S, matCopper, { parent: animGroup, embed: 0.006 * S });

    for (const [ri, rxOff] of [[1, -0.068 * S], [2, 0.068 * S]]) {
      const ram = makeMesh(`dimm_module_${ci}_${ri}`, ramGeo, matTrim);
      ram.position.set(cx + rxOff, L.cavityFloorY + 0.012 * S + sinkH * 0.36, -0.10 * S);
      animGroup.add(ram);
    }
  }
  sinkBaseGeo.dispose();
  ramGeo.dispose();

  // Mid-chassis hot-swap cooling fan bank (3 shrouded fans)
  const fanCount = hasRedundantPsu ? 4 : 3;
  const fanWallH = Math.min(L.cavityD * 0.74, 0.105 * S);
  const fanW = (innerW * 0.92 - (fanCount - 1) * 0.010 * S) / fanCount;
  const fanShroudGeo = makeRecessedPanel(fanW, fanWallH, 0.042 * S, 0.010 * S, 0.030 * S, 0.004 * S, { upAxis: '+z' });
  const fanHubGeo = new THREE.CylinderGeometry(fanW * 0.22, fanW * 0.22, 0.026 * S, 10);
  fanHubGeo.rotateX(Math.PI / 2);
  for (let fi = 0; fi < fanCount; fi++) {
    const fx = -innerW * 0.46 + fanW * 0.5 + fi * (fanW + 0.010 * S);
    const shroud = makeMesh(`cooling_fan_shroud_${fi + 1}`, fanShroudGeo, matTrim);
    shroud.position.set(fx, L.cavityFloorY + fanWallH * 0.5 + 0.006 * S, 0.075 * S);
    const hub = makeMesh(`cooling_fan_hub_${fi + 1}`, fanHubGeo, matLatch);
    hub.position.set(fx, L.cavityFloorY + fanWallH * 0.5 + 0.006 * S, 0.075 * S);
    animGroup.add(shroud, hub);
  }
  fanShroudGeo.dispose();
  fanHubGeo.dispose();

  // PCIe Compute Accelerator Card
  const gpuCard = markNamedPart(makeMesh('interior_pcie_riser', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, sinkH * 0.85, 0.21 * S, 0.005 * S, 1, 2.6)), matTrim));
  gpuCard.position.set(-innerW * 0.38, L.cavityFloorY + 0.012 * S + sinkH * 0.42, -0.17 * S);
  animGroup.add(gpuCard);

  // ---- Front +Z Bezel, Drive Bays & Articulated Hot-Swap NVMe Sled ----
  const frontBezel = markNamedPart(makeMesh('front_bezel_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.bodyH - 0.008 * S, 0.022 * S, 0.007 * S, 2, L.smoothness)), matTrim));
  frontBezel.position.set(0, L.footH + L.bodyH * 0.5, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(frontBezel);

  const bayStartX = -L.bodyW * 0.45 + L.sledW * 0.5;
  const bayStartY = L.footH + 0.022 * S + L.sledH * 0.5;
  const staticBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW - 0.008 * S, L.sledH - 0.006 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const latchBarGeo = makeRoundedBox(L.sledW * 0.30, L.sledH * 0.44, 0.010 * S, 0.003 * S, 1, 2.4);
  const ledPipGeo = new THREE.BoxGeometry(0.010 * S, 0.006 * S, 0.006 * S);

  let drivePivot = null;
  let driveOff = null;

  for (let row = 0; row < L.bayRows; row++) {
    for (let col = 0; col < L.bayCols; col++) {
      const bx = bayStartX + col * (L.sledW + 0.012 * S);
      const by = bayStartY + row * (L.sledH + 0.010 * S);

      if (row === 0 && col === 0) {
        drivePivot = markNamedPart(mountPivotAtLocal('drawer_drive_pivot', animGroup, [bx, by, L.bodyD * 0.5 + 0.016 * S], {
          role: 'drawer_slide',
          kind: 'prismatic_slide',
          axes: ['z'],
          limitsMeters: { z: [0, L.sledStroke] },
          defaultOpenRatio: openAmount
        }));
        driveOff = makeOffsetGroup(drivePivot, 'drive_slide_offset', { pos: [0, 0, openAmount * L.sledStroke] });

        const sledTray = markNamedPart(makeMesh('nvme_sled_tray', makeRecessedPanel(L.sledW - 0.010 * S, L.sledH - 0.008 * S, L.sledD, 0.008 * S, (L.sledH - 0.008 * S) * 0.72, 0.003 * S, { upAxis: '+y' }), matSteel));
        sledTray.position.set(0, 0, -L.sledD * 0.5);
        const nvmeCartridge = makeMesh('nvme_drive_module', bakeConvexEdgeHighlight(makeRoundedBox(L.sledW - 0.028 * S, (L.sledH - 0.016 * S) * 0.65, L.sledD * 0.80, 0.003 * S, 1, 2.5)), matPcb);
        nvmeCartridge.position.set(0, 0.002 * S, -L.sledD * 0.5);
        const sledFace = makeMesh('nvme_sled_face', bakeConvexEdgeHighlight(makeRoundedBox(L.sledW - 0.006 * S, L.sledH - 0.004 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matBody);
        sledFace.position.set(0, 0, 0.006 * S);
        const sledLatch = makeMesh('nvme_sled_latch', latchBarGeo, matLatch);
        sledLatch.position.set(-L.sledW * 0.28, 0, 0.016 * S);
        const sledLed = makeMesh('nvme_sled_led', ledPipGeo, matLed, false);
        sledLed.position.set(L.sledW * 0.34, 0, 0.017 * S);
        driveOff.add(sledTray, nvmeCartridge, sledFace, sledLatch, sledLed);
      } else {
        const bay = makeMesh(`drive_bay_r${row + 1}_c${col + 1}`, staticBayGeo, matBody);
        bay.position.set(bx, by, L.bodyD * 0.5 + 0.020 * S);
        const bLatch = makeMesh(`drive_latch_r${row + 1}_c${col + 1}`, latchBarGeo, matLatch);
        bLatch.position.set(bx - L.sledW * 0.28, by, L.bodyD * 0.5 + 0.030 * S);
        const bLed = makeMesh(`drive_led_r${row + 1}_c${col + 1}`, ledPipGeo, (row + col) % 2 === 0 ? matLed : matWarn, false);
        bLed.position.set(bx + L.sledW * 0.34, by, L.bodyD * 0.5 + 0.031 * S);
        animGroup.add(bay, bLatch, bLed);
      }
    }
  }
  staticBayGeo.dispose();
  latchBarGeo.dispose();
  ledPipGeo.dispose();

  // Front Right Control Console: Telemetry LCD + Glass Lens + Power Switch
  const ctrlX = L.bodyW * 0.32;
  const ctrlW = L.bodyW * 0.26;
  const lcdH = Math.min(L.bodyH * 0.44, 0.088 * S);
  const lcdY = L.footH + L.bodyH * 0.60;

  const lcdBezel = markNamedPart(makeMesh('front_lcd_bezel', bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, lcdH + 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matSteel));
  lcdBezel.position.set(ctrlX, lcdY, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(lcdBezel);

  mountSurfaceDecal('front_lcd_screen', lcdBezel, matLcdDecal, [ctrlW - 0.016 * S, lcdH], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const lcdGlass = makeMesh('front_lcd_glass', makeRoundedBox(ctrlW - 0.012 * S, lcdH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  lcdGlass.position.set(ctrlX, lcdY, L.bodyD * 0.5 + 0.036 * S);
  animGroup.add(lcdGlass);

  const pwrY = L.footH + L.bodyH * 0.24;
  const pwrRing = makeMesh('front_power_ring', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14), matLed, false);
  pwrRing.position.set(ctrlX - ctrlW * 0.24, pwrY, L.bodyD * 0.5 + 0.024 * S);
  const pwrBtn = makeMesh('front_power_button', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 10), matSteel);
  pwrBtn.rotation.x = Math.PI / 2;
  pwrBtn.position.set(ctrlX - ctrlW * 0.24, pwrY, L.bodyD * 0.5 + 0.021 * S);
  const usbPort = makeMesh('front_usb_cluster', makeRecessedPanel(ctrlW * 0.42, 0.024 * S, 0.014 * S, 0.004 * S, 0.009 * S, 0.002 * S, { upAxis: '+z' }), matBody);
  usbPort.position.set(ctrlX + ctrlW * 0.16, pwrY, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(pwrRing, pwrBtn, usbPort);

  // ---- Rear -Z Service Panel, I/O Ports & Redundant PSU Modules ----
  const rearIoBay = markNamedPart(makeMesh('rear_io_bay', makeRecessedPanel(L.bodyW * 0.44, L.bodyH * 0.62, 0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matTrim));
  rearIoBay.position.set(-L.bodyW * 0.22, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearIoBay);

  const portGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let pi = 0; pi < 4; pi++) {
    const port = makeMesh(`rear_nic_port_${pi + 1}`, portGeo, matSteel);
    port.position.set(-L.bodyW * 0.35 + pi * 0.036 * S, L.footH + L.bodyH * 0.46, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const psuCount = hasRedundantPsu ? 2 : 1;
  const psuW = 0.105 * S;
  const psuH = Math.min(L.bodyH * 0.66, 0.115 * S);
  const psuGeo = bakeConvexEdgeHighlight(makeRoundedBox(psuW, psuH, 0.030 * S, 0.006 * S, 2, 2.6));
  const psuLedGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  for (let i = 0; i < psuCount; i++) {
    const px = L.bodyW * 0.14 + i * (psuW + 0.014 * S);
    const py = L.footH + L.bodyH * 0.50;
    const psu = markNamedPart(makeMesh(`rear_psu_module_${i + 1}`, psuGeo, matSteel));
    psu.position.set(px, py, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(psu);

    makeStrutBetween(`psu_handle_${i + 1}`, [px - psuW * 0.30, py - psuH * 0.18, -L.bodyD * 0.5 - 0.022 * S], [px - psuW * 0.30, py + psuH * 0.18, -L.bodyD * 0.5 - 0.022 * S], 0.006 * S, matLatch, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween(`psu_handle_top_${i + 1}`, [px - psuW * 0.30, py + psuH * 0.18, -L.bodyD * 0.5 - 0.022 * S], [px - psuW * 0.30, py + psuH * 0.18, -L.bodyD * 0.5 - 0.006 * S], 0.005 * S, matLatch, { parent: animGroup, embed: 0.005 * S });
    makeStrutBetween(`psu_handle_bot_${i + 1}`, [px - psuW * 0.30, py - psuH * 0.18, -L.bodyD * 0.5 - 0.022 * S], [px - psuW * 0.30, py - psuH * 0.18, -L.bodyD * 0.5 - 0.006 * S], 0.005 * S, matLatch, { parent: animGroup, embed: 0.005 * S });

    const acSocket = makeMesh(`psu_ac_inlet_${i + 1}`, makeRecessedPanel(0.036 * S, 0.028 * S, 0.012 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' }), matTrim);
    acSocket.position.set(px + psuW * 0.14, py - psuH * 0.10, -L.bodyD * 0.5 - 0.024 * S);
    const pLed = makeMesh(`psu_status_led_${i + 1}`, psuLedGeo, matWarn, false);
    pLed.position.set(px + psuW * 0.28, py + psuH * 0.24, -L.bodyD * 0.5 - 0.026 * S);
    animGroup.add(acSocket, pLed);
  }
  psuGeo.dispose();
  psuLedGeo.dispose();

  if (hasRedundantPsu) {
    makeStrutBetween('rear_cable_arm_l', [-L.bodyW * 0.44, L.footH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.006 * S], [-L.bodyW * 0.36, L.footH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.056 * S], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('rear_cable_arm_bar', [-L.bodyW * 0.36, L.footH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.056 * S], [L.bodyW * 0.36, L.footH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.056 * S], 0.009 * S, matSteel, { parent: animGroup, embed: 0.005 * S });
    makeStrutBetween('rear_cable_arm_r', [L.bodyW * 0.36, L.footH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.056 * S], [L.bodyW * 0.44, L.footH + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.006 * S], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  } else {
    const blankPlate = makeMesh('rear_psu_blank_plate', makeRoundedBox(psuW, psuH, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
    blankPlate.position.set(L.bodyW * 0.14 + psuW + 0.014 * S, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(blankPlate);
  }

  mountSurfaceDecal('rear_asset_tag', bodyMesh, matRearTag, [0.11 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.22, L.bodyH * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Top Hinged Service Lid (Zeroed Rest Pose + Offset Preview) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidW = L.bodyW - 0.012 * S;
  const lidD = L.bodyD - 0.024 * S;
  const lidMesh = markNamedPart(makeMesh('chassis_top_lid', bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, lidD, 0.008 * S, 2, L.smoothness)), matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, lidD * 0.5);
  lidOffset.add(lidMesh);

  const louverGeo = makeRoundedBox(lidW * 0.72, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`lid_vent_rib_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.lidThick + 0.003 * S, lidD * 0.74 + li * 0.044 * S);
    lidOffset.add(louver);
  }
  louverGeo.dispose();

  const topLatch = makeMesh('lid_release_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.012 * S, 0.042 * S, 0.004 * S, 1, 2.6)), matLatch);
  topLatch.position.set(0, L.lidThick + 0.004 * S, lidD * 0.54);
  lidOffset.add(topLatch);

  const hingeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 10);
  hingeGeo.rotateZ(Math.PI / 2);
  for (const [hi, hx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const hinge = makeMesh(`lid_hinge_knuckle_${hi}`, hingeGeo, matSteel);
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  mountSurfaceDecal('lid_service_diagram', lidMesh, matTopDiagram, [lidW * 0.68, lidD * 0.36], {
    face: '+y',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- Standard Sockets & Colliders ----
  addSocket('top_stack', lidOffset, [0, L.lidThick, lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.03 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  if (driveOff) {
    addSocket('slot_1', driveOff, [0, 0.01 * S, -L.sledD * 0.45], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_chassis_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_chassis_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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