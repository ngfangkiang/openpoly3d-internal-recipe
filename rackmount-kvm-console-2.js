// Asset: rackmount_kvm_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: 1U rackmount flip-up LCD KVM console with telescopic slide drawer, hinged display, tactile keyboard/trackball deck, and optional 8-port rear KVM switch + cable arm.

export const meta = {
  id: 'rackmount_kvm_console',
  name: 'Rackmount KVM Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['kvm', 'console', 'server', 'rackmount', 'terminal', 'retro_tech', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Keyboard wrist-rest deck for small diagnostic tools or status props',
    top_stack: 'Top outer surface of the LCD lid for stacking small props when stowed',
    slot_1: 'Front-left USB pass-through port for flash drives or diagnostic dongles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'retro_beige', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasKvmSwitchModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Datacenter 8-Port KVM',
      values: { colorway: 'datacenter_slate', accentColor: '', consoleWidth: 0.78, hasKvmSwitchModule: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed 1U Blade Console',
      values: { colorway: 'datacenter_slate', accentColor: '', consoleWidth: 0.62, hasKvmSwitchModule: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide NOC Command Console',
      values: { colorway: 'tactical_olive', accentColor: '', consoleWidth: 0.94, hasKvmSwitchModule: true, openAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Dark-Room Server Terminal',
      values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', consoleWidth: 0.82, hasKvmSwitchModule: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Beige Standalone KVM',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', consoleWidth: 0.74, hasKvmSwitchModule: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'server_rack_cabinet',
    'network_patch_panel',
    'ups_battery_unit',
    'diagnostic_crash_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'retro_beige', 'tactical_olive'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.62, 0.94, 0.78);
  const hasKvmSwitchModule = options.hasKvmSwitchModule !== undefined ? Boolean(options.hasKvmSwitchModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasKvmSwitchModule, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    datacenter_slate: {
      chassis: '#353C47', trim: '#232830', steel: '#B6C2CF', keycap: '#4A5260',
      alert: '#D94343', glow: '#00E5FF', screenBg: '#0A1926'
    },
    retro_beige: {
      chassis: '#D8CEBA', trim: '#524C44', steel: '#A8B2BC', keycap: '#EFE7D6',
      alert: '#D96B27', glow: '#39D98A', screenBg: '#0B1F16'
    },
    tactical_olive: {
      chassis: '#485243', trim: '#2A2F28', steel: '#9AA3A8', keycap: '#3A4038',
      alert: '#E09B2D', glow: '#FF9E2C', screenBg: '#1D150A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const chassisW = consoleWidth * S;
  const chassisD = 0.64 * S;
  const chassisH = 0.112 * S;
  const footH = 0.022 * S;
  const earW = 0.056 * S;
  const earD = 0.024 * S;
  const railW = 0.024 * S;
  const railH = 0.054 * S;
  const rearHoodD = 0.145 * S;
  const rearHoodZ = -chassisD * 0.5 + rearHoodD * 0.5;
  const trayW = chassisW - 0.088 * S;
  const trayD = 0.465 * S;
  const trayH = 0.050 * S;
  const trayY = footH + 0.054 * S;
  const trayRestZ = 0.078 * S;
  const trayStroke = 0.255 * S;
  const lidW = trayW - 0.024 * S;
  const lidD = trayD * 0.78;
  const lidThick = 0.034 * S;
  const lidHingeY = trayH * 0.5 + 0.010 * S;
  const lidHingeZ = -trayD * 0.44;
  const slideRatio = Math.min(1.0, openAmount * 1.55);
  const lidRatio = Math.max(0.0, (openAmount - 0.14) / 0.86);
  const lidOpenRad = lidRatio * (102 * Math.PI / 180);
  const rBolt = 0.0085 * S;
  const rTrackball = 0.021 * S;
  const rLed = 0.0065 * S;

  const L = strictLayout({
    S, chassisW, chassisD, chassisH, footH, earW, earD, railW, railH,
    rearHoodD, rearHoodZ, trayW, trayD, trayH, trayY, trayRestZ, trayStroke,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ, slideRatio, lidRatio, lidOpenRad,
    rBolt, rTrackball, rLed
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_kvm_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.50, metalness: 0.26, hdrMetalness: 0.52, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_kvm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_kvm_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeycap = makeMat('mat_kvm_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.64, metalness: 0.03
  });
  const matAlert = makeMat('mat_kvm_alert', 'secondary_trim', {
    color: pal.alert, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_kvm_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_kvm_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kvm_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(10, 10, w - 20, 42);
    ctx2d.fillStyle = '#091018';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('KVM-8000 // RACK 04-U12', 22, 38, w - 44);

    ctx2d.font = 'bold 15px monospace';
    const nodes = [
      ['01 CORE-DB', 'ONLINE'], ['02 WEB-GW', 'ONLINE'],
      ['03 AUTH-01', 'ACTIVE'], ['04 STOR-A', 'ONLINE'],
      ['05 AI-NODE', 'ONLINE'], ['06 NET-SW', 'STANDBY'],
      ['07 BKP-02', 'ONLINE'], ['08 MON-UX', 'ONLINE']
    ];
    for (let i = 0; i < nodes.length; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 22 + col * 236;
      const by = 66 + row * 38;
      const isAct = i === 2;
      ctx2d.fillStyle = isAct ? 'rgba(0, 229, 255, 0.22)' : 'rgba(255, 255, 255, 0.05)';
      ctx2d.fillRect(bx, by, 224, 30);
      ctx2d.strokeStyle = isAct ? glowHex : 'rgba(180, 210, 230, 0.28)';
      ctx2d.lineWidth = isAct ? 2 : 1;
      ctx2d.strokeRect(bx, by, 224, 30);
      ctx2d.fillStyle = isAct ? '#FFFFFF' : '#B7D4E8';
      ctx2d.fillText(nodes[i][0], bx + 8, by + 20, 130);
      ctx2d.fillStyle = isAct ? glowHex : '#57E389';
      ctx2d.fillText(nodes[i][1], bx + 146, by + 20, 70);
    }

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx2d.fillRect(22, 224, w - 44, 74);
    ctx2d.strokeStyle = 'rgba(180, 210, 230, 0.25)';
    ctx2d.lineWidth = 1;
    ctx2d.strokeRect(22, 224, w - 44, 74);
    ctx2d.fillStyle = '#9FD8F5';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('root@rack04:~# kvmctl --status --port 03', 32, 248, w - 64);
    ctx2d.fillStyle = '#57E389';
    ctx2d.fillText('LINK OK 1920x1080@60Hz | TEMP 34C | FAN 2100RPM', 32, 270, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText('> READY FOR CONSOLE INPUT _', 32, 290, w - 64);
  }, {
    width: 512, height: 320, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.34,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_kvm_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B6C2CF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('KVM-1U PRO', 24, 54, w - 48);
    ctx2d.fillStyle = '#94A6B8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('RACK CONSOLE // 19-IN', 24, 92, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kvm_chassis) matByName.mat_kvm_chassis.color.set(p.chassis);
    if (matByName.mat_kvm_trim) matByName.mat_kvm_trim.color.set(p.trim);
    if (matByName.mat_kvm_steel) matByName.mat_kvm_steel.color.set(p.steel);
    if (matByName.mat_kvm_keycap) matByName.mat_kvm_keycap.color.set(p.keycap);
    if (matByName.mat_kvm_alert) matByName.mat_kvm_alert.color.set(p.alert);
    if (matByName.mat_kvm_emissive) {
      matByName.mat_kvm_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_kvm_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_kvm_emissive, gHex, 1.40);
    }
    if (matByName.mat_kvm_screen_decal) {
      setDayEmissive(matByName.mat_kvm_screen_decal, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_kvm_screen_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Primary 1U Outer Chassis Cradle & Isolation Feet
  const chassisGeo = makeRecessedPanel(L.chassisW, L.chassisH, L.chassisD, 0.030 * S, L.chassisH * 0.66, 0.011 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('kvm_chassis_base', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH, 0.072 * S, 0.008 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kvm_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.chassisD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Rack-Mount Ears, Hex Bolts & Telescopic Side Rails
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.earW * 0.5, -L.chassisH * 0.44], [L.earW * 0.5, -L.chassisH * 0.44], [L.earW * 0.5, L.chassisH * 0.44], [-L.earW * 0.5, L.chassisH * 0.44]],
    L.earD, 0.005 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.chassisD * 0.88, 0.006 * S, 2, smoothVal));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`kvm_rack_ear_${tag}`, earGeo, matSteel));
    ear.position.set(sx * (L.chassisW * 0.5 + L.earW * 0.5 - 0.008 * S), L.footH + L.chassisH * 0.5, L.chassisD * 0.5 - L.earD * 0.5 - 0.006 * S);
    animGroup.add(ear);

    for (const [bi, by] of [[1, 0.026 * S], [2, -0.026 * S]]) {
      const bolt = makeMesh(`kvm_ear_bolt_${tag}_${bi}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.chassisW * 0.5 + L.earW * 0.52), L.footH + L.chassisH * 0.5 + by, L.chassisD * 0.5 + 0.004 * S);
      animGroup.add(bolt);
    }

    const rail = markNamedPart(makeMesh(`kvm_side_rail_${tag}`, railGeo, matSteel));
    rail.position.set(sx * (L.chassisW * 0.5 + L.railW * 0.38), L.footH + L.chassisH * 0.5, -0.015 * S);
    animGroup.add(rail);
  }
  earGeo.dispose(); boltGeo.dispose(); railGeo.dispose();

  // 3. Rear Bridge Hood, IEC Power Bay & Back-3/4 Details
  const rearHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.024 * S, 0.036 * S, L.rearHoodD, 0.009 * S, 2, smoothVal));
  const rearHood = markNamedPart(makeMesh('kvm_rear_hood', rearHoodGeo, matChassis));
  rearHood.position.set(0, L.footH + L.chassisH + 0.006 * S, L.rearHoodZ);
  animGroup.add(rearHood);
  rearHoodGeo.dispose();

  const powerBay = makeMesh('kvm_rear_iec_power', makeRecessedPanel(0.088 * S, 0.056 * S, 0.024 * S, 0.012 * S, 0.016 * S, 0.004 * S, { upAxis: '-z' }), matTrim);
  powerBay.position.set(L.chassisW * 0.34, L.footH + L.chassisH * 0.52, -L.chassisD * 0.5 - 0.004 * S);
  const fanGrille = makeMesh('kvm_rear_fan_bay', makeRecessedPanel(0.095 * S, 0.072 * S, 0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matTrim);
  fanGrille.position.set(-L.chassisW * 0.34, L.footH + L.chassisH * 0.52, -L.chassisD * 0.5 - 0.004 * S);
  const powerSwitch = makeMesh('kvm_rear_power_switch', makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5), matAlert);
  powerSwitch.position.set(L.chassisW * 0.24, L.footH + L.chassisH * 0.52, -L.chassisD * 0.5 - 0.006 * S);
  animGroup.add(powerBay, fanGrille, powerSwitch);

  const ventFinGeo = makeRoundedBox(0.010 * S, 0.014 * S, L.rearHoodD * 0.68, 0.003 * S, 1, 2.6);
  for (let vi = -3; vi <= 3; vi++) {
    const fin = makeMesh(`kvm_rear_fin_${vi + 4}`, ventFinGeo, matTrim);
    fin.position.set(vi * 0.032 * S, L.footH + L.chassisH + 0.026 * S, L.rearHoodZ);
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  // 4. Optional Structure: 8-Port Rear KVM Switch Module & Cable Management Arm
  if (hasKvmSwitchModule) {
    const modW = L.chassisW * 0.54;
    const modH = 0.056 * S;
    const modD = L.rearHoodD * 0.84;
    const switchMod = markNamedPart(makeMesh('kvm_switch_module', bakeConvexEdgeHighlight(makeRoundedBox(modW, modH, modD, 0.010 * S, 2, smoothVal)), matTrim));
    switchMod.position.set(0, L.footH + L.chassisH + 0.020 * S + modH * 0.5, L.rearHoodZ);
    animGroup.add(switchMod);

    const portGeo = makeRecessedPanel(0.032 * S, 0.024 * S, 0.018 * S, 0.005 * S, 0.012 * S, 0.002 * S, { upAxis: '-z' });
    const linkLedGeo = new THREE.SphereGeometry(L.rLed * 0.72, 6, 6);
    const portCount = 8;
    const portSpan = modW - 0.072 * S;
    for (let pi = 0; pi < portCount; pi++) {
      const px = -portSpan * 0.5 + (portSpan / (portCount - 1)) * pi;
      const port = makeMesh(`kvm_rj45_port_${pi + 1}`, portGeo, matSteel);
      port.position.set(px, L.footH + L.chassisH + 0.020 * S + modH * 0.46, L.rearHoodZ - modD * 0.5 - 0.004 * S);
      animGroup.add(port);

      if (pi % 2 === 0 || pi === 2) {
        const led = makeMesh(`kvm_port_led_${pi + 1}`, linkLedGeo, matEmissive, false);
        led.position.set(px, L.footH + L.chassisH + 0.020 * S + modH * 0.78, L.rearHoodZ - modD * 0.5 - 0.006 * S);
        animGroup.add(led);
      }
    }
    portGeo.dispose(); linkLedGeo.dispose();

    const armY = L.footH + L.chassisH * 0.55;
    const pAnchor = [-L.chassisW * 0.44, armY, -L.chassisD * 0.5 - 0.012 * S];
    const pElbow = [0.06 * S, armY + 0.018 * S, -L.chassisD * 0.5 - 0.095 * S];
    const pTail = [L.chassisW * 0.36, armY + 0.032 * S, -L.chassisD * 0.5 - 0.038 * S];
    makeStrutBetween('kvm_cable_arm_a', pAnchor, pElbow, 0.013 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('kvm_cable_arm_b', pElbow, pTail, 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    const elbowJoint = makeMesh('kvm_cable_arm_elbow', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.032 * S, 10), matTrim);
    elbowJoint.position.set(pElbow[0], pElbow[1], pElbow[2]);
    animGroup.add(elbowJoint);
  }

  // 5. Prismatic Sliding Console Tray (Zeroed Pivot + Offset Sink)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.trayRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: L.slideRatio
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, L.slideRatio * L.trayStroke] });

  const trayDeckGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.42, 0.008 * S, { upAxis: '+y' });
  const trayDeck = markNamedPart(makeMesh('kvm_tray_deck', trayDeckGeo, matChassis));
  trayDeck.position.set(0, 0, 0);
  trayOffset.add(trayDeck);
  trayDeckGeo.dispose();

  // Front Pull Handle & Twin Release Latches
  const handleBar = markNamedPart(makeMesh('kvm_front_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.42, 0.020 * S, 0.024 * S, 0.006 * S, 2, smoothVal)), matSteel));
  handleBar.position.set(0, 0, L.trayD * 0.5 + 0.024 * S);
  trayOffset.add(handleBar);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`kvm_handle_post_${tag}`, [sx * L.trayW * 0.19, 0, L.trayD * 0.5 - 0.008 * S], [sx * L.trayW * 0.19, 0, L.trayD * 0.5 + 0.022 * S], 0.008 * S, matSteel, { parent: trayOffset });
    const latch = makeMesh(`kvm_release_latch_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matAlert);
    latch.position.set(sx * (L.trayW * 0.36), 0, L.trayD * 0.5 + 0.008 * S);
    trayOffset.add(latch);
  }

  // Sculpted Keyboard Deck, Key Banks & Trackball/Touchpad Wrist Rest
  const kbW = L.trayW * 0.84;
  const kbD = L.trayD * 0.44;
  const kbY = L.trayH * 0.16;
  const kbZ = -0.028 * S;
  const kbPlate = markNamedPart(makeMesh('kvm_keyboard_plate', makeRoundedBox(kbW, 0.014 * S, kbD, 0.005 * S, 1, 2.6), matTrim));
  kbPlate.position.set(0, kbY, kbZ);
  trayOffset.add(kbPlate);

  const keyRowGeo = makeRoundedBox(kbW * 0.68, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const numRowGeo = makeRoundedBox(kbW * 0.20, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let ri = 0; ri < 4; ri++) {
    const rz = kbZ - kbD * 0.34 + ri * (kbD * 0.22);
    const kMain = makeMesh(`kvm_key_row_${ri + 1}`, keyRowGeo, matKeycap);
    kMain.position.set(-kbW * 0.12, kbY + 0.011 * S, rz);
    const kNum = makeMesh(`kvm_num_row_${ri + 1}`, numRowGeo, matKeycap);
    kNum.position.set(kbW * 0.36, kbY + 0.011 * S, rz);
    trayOffset.add(kMain, kNum);
  }
  keyRowGeo.dispose(); numRowGeo.dispose();

  const escKey = makeMesh('kvm_key_esc', makeRoundedBox(0.028 * S, 0.015 * S, 0.024 * S, 0.004 * S, 1, 2.5), matAlert);
  escKey.position.set(-kbW * 0.44, kbY + 0.012 * S, kbZ - kbD * 0.34);
  trayOffset.add(escKey);

  if (hasKvmSwitchModule) {
    const selBar = makeMesh('kvm_port_selector_bar', makeRoundedBox(kbW * 0.56, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5), matSteel);
    selBar.position.set(-kbW * 0.14, kbY + 0.012 * S, kbZ - kbD * 0.54);
    const activeLed = makeMesh('kvm_active_channel_led', new THREE.SphereGeometry(L.rLed, 8, 6), matEmissive, false);
    activeLed.position.set(-kbW * 0.28, kbY + 0.020 * S, kbZ - kbD * 0.54);
    trayOffset.add(selBar, activeLed);
  }

  const tpZ = L.trayD * 0.30;
  const touchpadBay = markNamedPart(makeMesh('kvm_touchpad_bay', makeRecessedPanel(0.145 * S, 0.016 * S, 0.088 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }), matTrim));
  touchpadBay.position.set(-0.04 * S, kbY + 0.006 * S, tpZ);
  const trackballCup = makeMesh('kvm_trackball_cup', makeRoundedBox(0.064 * S, 0.018 * S, 0.064 * S, 0.008 * S, 1, 2.4), matTrim);
  trackballCup.position.set(0.11 * S, kbY + 0.007 * S, tpZ);
  const trackball = markNamedPart(makeMesh('kvm_trackball', new THREE.SphereGeometry(L.rTrackball, 12, 10), matAlert));
  trackball.position.set(0.11 * S, kbY + 0.018 * S, tpZ);
  trayOffset.add(touchpadBay, trackballCup, trackball);

  for (const [li, lx] of [[1, L.trayW * 0.36], [2, L.trayW * 0.40]]) {
    const led = makeMesh(`kvm_front_led_${li}`, new THREE.SphereGeometry(L.rLed * 0.85, 8, 6), matEmissive, false);
    led.position.set(lx, L.trayH * 0.22, L.trayD * 0.46);
    trayOffset.add(led);
  }

  // Twin Barrel Hinge Knuckles on Rear Rim of Tray
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.064 * S, 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`kvm_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.lidW * 0.34, L.lidHingeY, L.lidHingeZ);
    trayOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Hinged Flip-Up LCD Display Lid (Zeroed Pivot + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', trayOffset, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: L.lidRatio
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.lidOpenRad, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.036 * S, L.lidThick * 0.48, 0.010 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('kvm_lid_shell', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const screenW = L.lidW - 0.088 * S;
  const screenD = L.lidD - 0.092 * S;
  const screenBacking = markNamedPart(makeMesh('kvm_lcd_panel', makeRoundedBox(screenW, 0.008 * S, screenD, 0.003 * S, 1, 2.5), matTrim));
  screenBacking.position.set(0, L.lidThick * 0.44, L.lidD * 0.5 - 0.006 * S);
  lidOffset.add(screenBacking);

  mountSurfaceDecal('kvm_lcd_ui_decal', screenBacking, matScreenDecal, [screenW * 0.98, screenD * 0.98], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    rollDeg: 180,
    parent: lidOffset
  });

  const glassCover = makeMesh('kvm_lcd_glass', makeRoundedBox(screenW * 1.01, 0.004 * S, screenD * 1.01, 0.002 * S, 1, 2.5), matGlass, false);
  glassCover.position.set(0, L.lidThick * 0.30, L.lidD * 0.5 - 0.006 * S);
  lidOffset.add(glassCover);

  // OSD Bezel Buttons & Signal LED
  const osdBtnGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let bi = 0; bi < 4; bi++) {
    const btn = makeMesh(`kvm_osd_btn_${bi + 1}`, osdBtnGeo, matSteel);
    btn.position.set(-0.060 * S + bi * 0.032 * S, 0.002 * S, 0.022 * S);
    lidOffset.add(btn);
  }
  osdBtnGeo.dispose();

  const screenLed = makeMesh('kvm_lcd_power_led', new THREE.SphereGeometry(L.rLed * 0.85, 8, 6), matEmissive, false);
  screenLed.position.set(L.lidW * 0.38, 0.002 * S, 0.022 * S);
  lidOffset.add(screenLed);

  // Back-of-Lid Sculpted Spine, Vent Ribs & Spec Badge (Polishes Back-3/4 & Top-Down)
  const lidBackRib = markNamedPart(makeMesh('kvm_lid_back_rib', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.68, 0.014 * S, L.lidD * 0.54, 0.006 * S, 2, smoothVal)), matTrim));
  lidBackRib.position.set(0, L.lidThick + 0.006 * S, L.lidD * 0.52);
  lidOffset.add(lidBackRib);

  mountSurfaceDecal('kvm_lid_spec_badge', lidBackRib, matBadgeDecal, [0.18 * S, 0.088 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', trayOffset, [-0.04 * S, L.trayH * 0.36, L.trayD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.014 * S, L.lidD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', trayOffset, [-L.trayW * 0.42, 0, L.trayD * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_kvm_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_kvm_lid',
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