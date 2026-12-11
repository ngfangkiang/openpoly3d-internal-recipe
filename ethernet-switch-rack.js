// Asset: ethernet_switch_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ethernet_switch_rack',
  name: 'Ethernet Switch Rack',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'network_hardware', 'customizable_colorway'],
  sceneTags: ['ethernet', 'switch', 'rack', 'server', 'network', 'office_tech', 'cabinet', 'datacenter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rack cabinet for stacking a diagnostic laptop, wireless AP, or cable spool',
    interior_socket: 'Recessed equipment bay inside the rack for mounting an auxiliary appliance or compact UPS',
    slot_1: 'Rear upper cable entry port for overhead trunk conduit or fiber bundle attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'cleanroom_white', 'cyber_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.15
    },
    switchUnits: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTopFanModule: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Enterprise 4-Switch Rack',
      values: { colorway: 'datacenter_slate', accentColor: '', rackHeight: 1.55, switchUnits: 4, hasTopFanModule: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Branch Cabinet',
      values: { colorway: 'cleanroom_white', accentColor: '', rackHeight: 1.20, switchUnits: 2, hasTopFanModule: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Height Core Stack',
      values: { colorway: 'cyber_graphite', accentColor: '', rackHeight: 1.95, switchUnits: 6, hasTopFanModule: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Active Noc Telemetry',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', rackHeight: 1.65, switchUnits: 5, hasTopFanModule: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cleanroom Wall-Side Rack',
      values: { colorway: 'cleanroom_white', accentColor: '#3FB950', rackHeight: 1.50, switchUnits: 3, hasTopFanModule: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'network_patch_terminal',
    'server_cooling_tower',
    'modular_datacenter_desk',
    'fiber_optic_spool_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'cleanroom_white', 'cyber_graphite'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.20, 1.95, 1.55);
  const switchUnits = clampInt(options.switchUnits, 2, 6, 4);
  const hasTopFanModule = options.hasTopFanModule !== undefined ? Boolean(options.hasTopFanModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackHeight, switchUnits, hasTopFanModule, openAmount, nightMode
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
    datacenter_slate: { chassis: '#3A424E', trim: '#252A32', metal: '#B8C4D0', face: '#4B5565', cableA: '#2F6FD6', cableB: '#E6A835', led: '#00E5FF', amber: '#FF9E2C' },
    cleanroom_white:  { chassis: '#DFE5EC', trim: '#525B68', metal: '#C6D0DA', face: '#363E4A', cableA: '#00A8E8', cableB: '#3B8C5A', led: '#3FB950', amber: '#FF9E2C' },
    cyber_graphite:   { chassis: '#262B34', trim: '#191D24', metal: '#98A4B3', face: '#343B46', cableA: '#00E5FF', cableB: '#FF3B6B', led: '#00E5FF', amber: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const rackW = 0.68;
  const rackD = 0.70;
  const casterH = 0.062;
  const plinthH = 0.072;
  const topCapH = 0.064;
  const wallT = 0.044;
  const cabBotY = casterH + plinthH;
  const cabH = rackHeight - cabBotY - topCapH;
  const cabMidY = cabBotY + cabH * 0.5;
  const innerW = rackW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const recessD = rackD * 0.80;
  const frontFaceZ = rackD * 0.5;
  const rearFaceZ = -rackD * 0.5;
  const fanModuleH = hasTopFanModule ? 0.115 : 0;
  const doorW = rackW - 0.024;
  const doorH = cabH - 0.016;
  const doorT = 0.028;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = frontFaceZ + 0.014;
  const rCasterWheel = 0.024;
  const rFanShroud = 0.11;

  const L = strictLayout({
    rackW, rackD, rackH: rackHeight, casterH, plinthH, topCapH, wallT,
    cabBotY, cabH, cabMidY, innerW, innerH, recessD, frontFaceZ, rearFaceZ,
    fanModuleH, doorW, doorH, doorT, doorHingeX, doorHingeZ, rCasterWheel, rFanShroud,
    switchUnits, hasTopFanModule, smooth: roleProfile.smoothness || 2.5
  });

  const matChassis = makeMat('mat_rack_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.62, metalness: 0.18, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFace = makeMat('mat_switch_face', 'secondary_trim', {
    color: pal.face, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.72
  });
  const matCableA = makeMat('mat_patch_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.48, metalness: 0.04
  });
  const matCableB = makeMat('mat_patch_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matAmber = makeMat('mat_rack_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.12, metalness: 0.08,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_switch_face) matByName.mat_switch_face.color.set(p.face);
    if (matByName.mat_patch_cable_a) matByName.mat_patch_cable_a.color.set(p.cableA);
    if (matByName.mat_patch_cable_b) matByName.mat_patch_cable_b.color.set(p.cableB);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.38);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.55);
    }
    if (matByName.mat_rack_amber) {
      matByName.mat_rack_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_rack_amber, p.amber, 0.30);
      setNightEmissive(matByName.mat_rack_amber, p.amber, 1.35);
    }
  });

  // 1. Base Plinth & 4 Heavy-Duty Leveling Casters
  const plinthMesh = markNamedPart(makeMesh(
    'rack_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.018, L.plinthH, L.rackD + 0.018, 0.012, 2, L.smooth)),
    matTrim
  ));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const plinthVent = makeMesh(
    'rack_plinth_intake',
    makeRoundedBox(L.rackW * 0.66, L.plinthH * 0.44, 0.014, 0.004, 1, 2.5),
    matMetal
  );
  plinthVent.position.set(0, L.casterH + L.plinthH * 0.5, L.frontFaceZ + 0.012);
  animGroup.add(plinthVent);

  const casterFootGeo = makeLatheProfile([
    [0, 0], [L.rCasterWheel, 0], [L.rCasterWheel, 0.018],
    [0.015, 0.026], [0.015, L.casterH + 0.012], [0, L.casterH + 0.012]
  ], 10);
  const casterCollarGeo = makeRoundedBox(0.068, 0.022, 0.068, 0.006, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.rackW * 0.5 - 0.065);
      const cz = sz * (L.rackD * 0.5 - 0.065);
      const foot = makeMesh(`rack_caster_${tag}`, casterFootGeo, matTrim);
      foot.position.set(cx, 0, cz);
      const collar = makeMesh(`rack_caster_mount_${tag}`, casterCollarGeo, matMetal);
      collar.position.set(cx, L.casterH - 0.004, cz);
      animGroup.add(foot, collar);
    }
  }
  casterFootGeo.dispose();
  casterCollarGeo.dispose();

  // 2. Main Recessed Cabinet Shell & Top Cap
  const cabGeo = makeRecessedPanel(L.rackW, L.cabH, L.rackD, L.wallT, L.recessD, 0.014, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_cabinet_shell', cabGeo, matChassis));
  cabMesh.position.set(0, L.cabMidY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const topCapMesh = markNamedPart(makeMesh(
    'rack_top_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.020, L.topCapH, L.rackD + 0.020, 0.014, 2, L.smooth)),
    matChassis
  ));
  topCapMesh.position.set(0, L.cabBotY + L.cabH + L.topCapH * 0.5, 0);
  animGroup.add(topCapMesh);

  // Side recessed ventilation panels & side handles (proud of side walls, zero Z-fighting)
  const sideBayH = L.cabH * 0.72;
  const sideBayD = L.rackD * 0.62;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.026, sideBayH, sideBayD, 0.024, 0.016, 0.006, { upAxis: sgn > 0 ? '+x' : '-x' });
    const sideBay = makeMesh(`rack_side_vent_${tag}`, sideBayGeo, matTrim);
    sideBay.position.set(sgn * (L.rackW * 0.5 + 0.008), L.cabMidY, -0.02);
    animGroup.add(sideBay);
    sideBayGeo.dispose();

    const hx = sgn * (L.rackW * 0.5 + 0.028);
    makeStrutBetween(`rack_side_handle_${tag}`, [hx, L.cabMidY - 0.10, 0.08], [hx, L.cabMidY + 0.10, 0.08], 0.010, matMetal, { parent: animGroup, embed: 0.008 });
    for (const sy of [-0.10, 0.10]) {
      makeStrutBetween(`rack_handle_post_${tag}_${sy > 0 ? 't' : 'b'}`, [sgn * (L.rackW * 0.5 - 0.008), L.cabMidY + sy, 0.08], [hx, L.cabMidY + sy, 0.08], 0.009, matMetal, { parent: animGroup, embed: 0.006 });
    }
  }

  // 3. Back 3/4 Service Panel, Exhaust Fans & Vertical PDU
  const rearBayGeo = makeRecessedPanel(L.rackW * 0.78, L.cabH * 0.82, 0.032, 0.030, 0.020, 0.007, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rack_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.cabMidY, L.rearFaceZ - 0.010);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearFanRingGeo = new THREE.TorusGeometry(0.088, 0.012, 8, 16);
  const rearFanHubGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.022, 10);
  for (const [fi, fx] of [[1, -0.12], [2, 0.12]]) {
    const fy = L.cabBotY + L.cabH * 0.72;
    const fRing = makeMesh(`rack_rear_fan_ring_${fi}`, rearFanRingGeo, matMetal);
    fRing.position.set(fx, fy, L.rearFaceZ - 0.016);
    const fHub = makeMesh(`rack_rear_fan_hub_${fi}`, rearFanHubGeo, matChassis);
    fHub.rotation.x = Math.PI * 0.5;
    fHub.position.set(fx, fy, L.rearFaceZ - 0.016);
    animGroup.add(fRing, fHub);
  }
  rearFanRingGeo.dispose();
  rearFanHubGeo.dispose();

  const pduMesh = markNamedPart(makeMesh(
    'rack_rear_pdu',
    makeRoundedBox(0.068, L.cabH * 0.68, 0.042, 0.008, 1, 2.6),
    matFace
  ));
  pduMesh.position.set(-L.rackW * 0.27, L.cabMidY - 0.04, L.rearFaceZ - 0.024);
  animGroup.add(pduMesh);

  const powerCordGeo = makeTaperedTube([
    [-L.rackW * 0.27, L.cabBotY + 0.14, L.rearFaceZ - 0.035],
    [-L.rackW * 0.22, L.cabBotY + 0.05, L.rearFaceZ - 0.085],
    [-L.rackW * 0.12, L.casterH + 0.03, L.rearFaceZ - 0.065],
    [-L.rackW * 0.04, L.casterH + 0.025, L.rearFaceZ + 0.01]
  ], 0.011, 14, 8);
  animGroup.add(makeMesh('rack_rear_power_cord', powerCordGeo, matTrim));
  powerCordGeo.dispose();

  // 4. Internal 19-inch Mounting Rails & Cable Comb Channels
  const railZ = L.frontFaceZ - 0.085;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = makeMesh(`rack_mount_rail_${tag}`, makeRoundedBox(0.024, L.innerH - 0.012, 0.030, 0.004, 1, 2.5), matMetal);
    rail.position.set(sgn * (L.innerW * 0.5 - 0.014), L.cabMidY, railZ);
    animGroup.add(rail);
  }

  // 5. Bottom UPS Battery Module + 256x128 OLED Telemetry Decal
  const upsH = 0.145;
  const upsW = L.innerW - 0.024;
  const upsD = L.recessD - 0.11;
  const upsY = L.cabBotY + L.wallT + upsH * 0.5 + 0.014;
  const upsZ = L.frontFaceZ - 0.068 - upsD * 0.5;
  const upsMesh = markNamedPart(makeMesh(
    'rack_ups_module',
    bakeConvexEdgeHighlight(makeRoundedBox(upsW, upsH, upsD, 0.008, 1, 2.6)),
    matFace
  ));
  upsMesh.position.set(0, upsY, upsZ);
  animGroup.add(upsMesh);

  const matUpsDecal = makeCanvasDecal('mat_ups_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('UPS 240V  OK', 16, 40, w - 32);
    ctx2d.fillStyle = '#1C2838';
    ctx2d.fillRect(16, 58, w - 32, 22);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(18, 60, (w - 36) * 0.78, 18);
    ctx2d.fillStyle = '#A8B8C8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LOAD 42%  TEMP 31C', 16, 108, w - 32);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('rack_ups_screen', upsMesh, matUpsDecal, [0.19, 0.088], {
    face: '+z', offsetUV: [-0.09, 0], surfaceOffset: 0.0045, parent: animGroup
  });

  // 6. Sliding KVM Console Tray (prismatic_slide joint)
  const kvmY = upsY + upsH * 0.5 + 0.062;
  const kvmD = upsD * 0.86;
  const kvmPivot = markNamedPart(mountPivotAtLocal('drawer_kvm_pivot', animGroup, [0, kvmY, L.frontFaceZ - 0.068], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.34] },
    defaultOpenRatio: 0
  }));
  const kvmOff = makeOffsetGroup(kvmPivot, 'drawer_kvm_offset', { pos: [0, 0, 0] });
  const kvmTray = markNamedPart(makeMesh(
    'rack_kvm_tray',
    makeRecessedPanel(upsW - 0.012, 0.044, kvmD, 0.016, 0.028, 0.005, { upAxis: '+y' }),
    matChassis
  ));
  kvmTray.position.set(0, 0, -kvmD * 0.5);
  const kvmHandle = makeMesh('rack_kvm_handle', makeRoundedBox(0.14, 0.016, 0.018, 0.005, 1, 2.5), matMetal);
  kvmHandle.position.set(0, 0, 0.010);
  kvmOff.add(kvmTray, kvmHandle);

  // 7. Stacked Managed Ethernet Switches (switchUnits: 2..6) + RJ45 Decal + LEDs + Patch Cables
  const matPortDecal = makeCanvasDecal('mat_switch_ports_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#566272';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24P GIGABIT POE+  SFP+', 18, 26, w - 36);
    for (let bank = 0; bank < 3; bank++) {
      const bx0 = 20 + bank * 116;
      for (let col = 0; col < 4; col++) {
        for (let row = 0; row < 2; row++) {
          const px = bx0 + col * 26;
          const py = 40 + row * 36;
          ctx2d.fillStyle = '#0A0D12';
          ctx2d.fillRect(px, py, 20, 26);
          ctx2d.strokeStyle = '#6C7888';
          ctx2d.lineWidth = 2;
          ctx2d.strokeRect(px, py, 20, 26);
          ctx2d.fillStyle = '#D4A24C';
          ctx2d.fillRect(px + 4, py + 4, 12, 5);
        }
      }
    }
    for (let s = 0; s < 4; s++) {
      const sx = 382 + s * 28;
      ctx2d.fillStyle = '#0B0F14';
      ctx2d.fillRect(sx, 48, 22, 46);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(sx, 48, 22, 46);
    }
  }, { width: 512, height: 128, transparent: false, roughness: 0.36, metalness: 0.24 });

  const switchBayBotY = kvmY + 0.068;
  const switchBayTopY = L.cabBotY + L.cabH - L.wallT - 0.036;
  const availH = Math.max(0.28, switchBayTopY - switchBayBotY);
  const slotPitch = availH / L.switchUnits;
  const swH = clamp(slotPitch * 0.68, 0.056, 0.095, 0.072);
  const swD = upsD * 0.88;
  const swZ = L.frontFaceZ - 0.068 - swD * 0.5;
  const swFrontZ = swZ + swD * 0.5;

  const swGeo = bakeConvexEdgeHighlight(makeRoundedBox(upsW, swH, swD, 0.007, 1, 2.6));
  const earGeo = makeRoundedBox(0.026, swH * 0.86, 0.010, 0.003, 1, 2.5);
  const ledStripGeo = makeRoundedBox(0.032, swH * 0.24, 0.008, 0.002, 1, 2.4);
  const switchYs = [];

  for (let i = 0; i < L.switchUnits; i++) {
    const sy = switchBayTopY - slotPitch * (i + 0.5);
    switchYs.push(sy);
    const swMesh = markNamedPart(makeMesh(`rack_switch_${i + 1}`, swGeo, matFace));
    swMesh.position.set(0, sy, swZ);
    animGroup.add(swMesh);

    mountSurfaceDecal(`rack_switch_ports_${i + 1}`, swMesh, matPortDecal, [upsW * 0.76, swH * 0.78], {
      face: '+z', offsetUV: [0.032, 0], surfaceOffset: 0.0045, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
      const ear = makeMesh(`rack_switch_ear_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, earGeo, matMetal);
      ear.position.set(sgn * (upsW * 0.5 + 0.004), sy, swFrontZ - 0.006);
      animGroup.add(ear);
    }

    const ledA = makeMesh(`rack_switch_led_${i + 1}`, ledStripGeo, matLed, false);
    ledA.position.set(-upsW * 0.42, sy + swH * 0.14, swFrontZ + 0.004);
    const ledB = makeMesh(`rack_switch_act_${i + 1}`, ledStripGeo, matAmber, false);
    ledB.position.set(-upsW * 0.42, sy - swH * 0.14, swFrontZ + 0.004);
    animGroup.add(ledA, ledB);
  }
  swGeo.dispose();
  earGeo.dispose();
  ledStripGeo.dispose();

  // Structured Cat6/Fiber patch cables sweeping from switch ports into right-side cable guide
  for (let i = 0; i < L.switchUnits; i++) {
    const sy = switchYs[i];
    const nextY = i + 1 < switchYs.length ? switchYs[i + 1] : kvmY + 0.02;
    const portX = 0.08 + (i % 2) * 0.06;
    const channelX = upsW * 0.46;
    const cableGeo = makeTaperedTube([
      [portX, sy, swFrontZ - 0.004],
      [portX + 0.04, sy - 0.010, swFrontZ + 0.036],
      [channelX - 0.015, (sy + nextY) * 0.5, swFrontZ + 0.030],
      [channelX, nextY + 0.008, swFrontZ - 0.012]
    ], 0.0065, 12, 6);
    animGroup.add(makeMesh(`rack_patch_cable_${i + 1}`, cableGeo, i % 2 === 0 ? matCableA : matCableB));
    cableGeo.dispose();
  }

  // 8. Hinged Front Tempered Glass & Steel Frame Door (Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabMidY, L.doorHingeZ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.054;
  const railH = 0.056;
  const glassW = L.doorW - stileW * 2;
  const glassH = L.doorH - railH * 2;

  const leftStile = makeMesh('rack_door_stile_l', bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorT, 0.007, 1, 2.5)), matChassis);
  leftStile.position.set(stileW * 0.5, 0, 0);
  const rightStile = makeMesh('rack_door_stile_r', bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorT, 0.007, 1, 2.5)), matChassis);
  rightStile.position.set(L.doorW - stileW * 0.5, 0, 0);
  const topRail = makeMesh('rack_door_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.008, railH, L.doorT, 0.007, 1, 2.5)), matChassis);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - railH * 0.5, 0);
  const botRail = makeMesh('rack_door_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.008, railH, L.doorT, 0.007, 1, 2.5)), matChassis);
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + railH * 0.5, 0);

  const glassPane = markNamedPart(makeMesh(
    'rack_door_glass',
    makeRoundedBox(glassW - 0.004, glassH - 0.004, 0.008, 0.002, 1, 2.5),
    matGlass,
    false
  ));
  glassPane.position.set(L.doorW * 0.5, 0, 0);

  const handleBase = makeMesh('rack_door_lock_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.14, 0.016, 0.005, 1, 2.5)), matTrim);
  handleBase.position.set(L.doorW - stileW * 0.5, 0.02, L.doorT * 0.5 + 0.006);
  const handleGrip = markNamedPart(makeMesh('rack_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.10, 0.024, 0.006, 1, 2.6)), matMetal));
  handleGrip.position.set(L.doorW - stileW * 0.5, 0.02, L.doorT * 0.5 + 0.020);
  doorOff.add(leftStile, rightStile, topRail, botRail, glassPane, handleBase, handleGrip);

  const hingeGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.056, 8);
  for (const [hi, hy] of [[1, L.cabMidY - L.doorH * 0.36], [2, L.cabMidY + L.doorH * 0.36]]) {
    const hinge = makeMesh(`rack_door_hinge_${hi}`, hingeGeo, matMetal);
    hinge.position.set(L.doorHingeX, hy, L.doorHingeZ - 0.006);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 9. Optional Top Cooling Fan Module vs Clean Cable Grommet Top
  const topSurfaceY = L.cabBotY + L.cabH + L.topCapH;
  if (L.hasTopFanModule) {
    const fanHood = markNamedPart(makeMesh(
      'rack_top_fan_module',
      bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.86, L.fanModuleH, L.rackD * 0.82, 0.014, 2, L.smooth)),
      matTrim
    ));
    fanHood.position.set(0, topSurfaceY + L.fanModuleH * 0.5 - 0.006, 0);
    animGroup.add(fanHood);

    const shroudGeo = new THREE.TorusGeometry(L.rFanShroud, 0.014, 8, 16);
    const hubGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.028, 10);
    for (const [ti, tx] of [[1, -0.14], [2, 0.14]]) {
      const shroud = makeMesh(`rack_top_fan_shroud_${ti}`, shroudGeo, matMetal);
      shroud.rotation.x = Math.PI * 0.5;
      shroud.position.set(tx, topSurfaceY + L.fanModuleH - 0.004, 0.03);
      const hub = makeMesh(`rack_top_fan_hub_${ti}`, hubGeo, matChassis);
      hub.position.set(tx, topSurfaceY + L.fanModuleH - 0.008, 0.03);
      animGroup.add(shroud, hub);
    }
    shroudGeo.dispose();
    hubGeo.dispose();

    // Asymmetric rear-right cable waterfall chimney + status beacon strip
    const chimney = makeMesh('rack_cable_chimney', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.085, 0.12, 0.010, 1, 2.5)), matChassis);
    chimney.position.set(L.rackW * 0.24, topSurfaceY + L.fanModuleH + 0.032, -L.rackD * 0.24);
    const topBeacon = makeMesh('rack_top_status_bar', makeRoundedBox(0.18, 0.016, 0.012, 0.004, 1, 2.4), matLed, false);
    topBeacon.position.set(0, topSurfaceY + L.fanModuleH * 0.52, L.rackD * 0.41 + 0.004);
    animGroup.add(chimney, topBeacon);
  } else {
    const grommet = makeMesh('rack_top_cable_grommet', makeRoundedBox(L.rackW * 0.56, 0.018, 0.14, 0.006, 1, 2.5), matTrim);
    grommet.position.set(0, topSurfaceY + 0.006, -L.rackD * 0.22);
    animGroup.add(grommet);
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, topSurfaceY + L.fanModuleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, kvmY + 0.035, swZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rackW * 0.24, topSurfaceY + L.fanModuleH + 0.06, -L.rackD * 0.24], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_ethernet_rack_body',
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