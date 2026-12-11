// Asset: enterprise_network_switch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial 1U managed Ethernet network switch with RJ45 banks, SFP+ uplinks, OLED telemetry, rack ears & dual rear fans.
export const meta = {
  id: 'enterprise_network_switch',
  name: 'Enterprise Network Switch',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'stackable_hardware', 'customizable_colorway'],
  sceneTags: ['network', 'switch', 'server', 'datacenter', 'hardware', 'tech', 'ecommerce', 'product'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout or status tag above the switch chassis',
    top_stack: 'Top center surface for stacking another switch, router, or small network appliance'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'enterprise_silver', 'obsidian_core']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.84,
      max: 1.28,
      step: 0.04
    },
    portBanks: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRackEars: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '24-Port Datacenter Switch',
      values: { colorway: 'datacenter_slate', accentColor: '', chassisWidth: 1.08, portBanks: 3, hasRackEars: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '16-Port Desktop Switch',
      values: { colorway: 'enterprise_silver', accentColor: '', chassisWidth: 0.84, portBanks: 2, hasRackEars: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '32-Port Core Rack Switch',
      values: { colorway: 'obsidian_core', accentColor: '', chassisWidth: 1.28, portBanks: 4, hasRackEars: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Rack Telemetry',
      values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', chassisWidth: 1.08, portBanks: 3, hasRackEars: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '32-Port Silver Appliance',
      values: { colorway: 'enterprise_silver', accentColor: '#FF9E2C', chassisWidth: 1.00, portBanks: 4, hasRackEars: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'enterprise_server_rack',
    'wifi_mesh_router',
    'fiber_patch_panel',
    'modular_ups_battery'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'enterprise_silver', 'obsidian_core'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.84, 1.28, 1.08);
  const portBanks = clampInt(options.portBanks, 2, 4, 3);
  const hasRackEars = options.hasRackEars !== undefined ? Boolean(options.hasRackEars) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, portBanks, hasRackEars, nightMode, scale: S
  });

  const PALETTES = {
    datacenter_slate: {
      chassis: '#3E4654', faceplate: '#252B36', metal: '#B8C4D0', rubber: '#1E222A',
      accent: '#00E5FF', amber: '#FF9E2C', bail: '#2F6FD6'
    },
    enterprise_silver: {
      chassis: '#CBD3DC', faceplate: '#343B46', metal: '#DCE4EC', rubber: '#262A32',
      accent: '#2F9BFF', amber: '#FF9E2C', bail: '#3B8C5A'
    },
    obsidian_core: {
      chassis: '#262A32', faceplate: '#181B22', metal: '#8E99A8', rubber: '#14171D',
      accent: '#3FB950', amber: '#FF9E2C', bail: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const glowHex = resolveHex(accentColor, pal.accent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const bodyW = chassisWidth * S;
  const bodyH = 0.165 * S;
  const bodyD = 0.62 * S;
  const footH = 0.024 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const topY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const bezelD = 0.024 * S;
  const faceZ = frontZ + bezelD * 0.5;
  const rFan = 0.048 * S;
  const rScrew = 0.008 * S;
  const rLed = 0.0055 * S;
  const rThumb = 0.015 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, topY, frontZ, rearZ, bezelD, faceZ,
    rFan, rScrew, rLed, rThumb, portBanks, hasRackEars
  });

  const matChassis = makeMat('mat_switch_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matFaceplate = makeMat('mat_switch_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.62, metalness: 0.16
  });
  const matMetal = makeMat('mat_switch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_switch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_switch_copper', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBail = makeMat('mat_switch_bail', 'cloth_accent', {
    color: pal.bail, roughness: 0.42, metalness: 0.12
  });
  const matGlass = makeMat('mat_switch_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLedActive = makeMat('mat_switch_led_active', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_switch_led_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.14, metalness: 0.08,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const g = rHex(applied.accentColor, p.accent);
    if (matByName.mat_switch_chassis) matByName.mat_switch_chassis.color.set(p.chassis);
    if (matByName.mat_switch_faceplate) matByName.mat_switch_faceplate.color.set(p.faceplate);
    if (matByName.mat_switch_metal) matByName.mat_switch_metal.color.set(p.metal);
    if (matByName.mat_switch_rubber) matByName.mat_switch_rubber.color.set(p.rubber);
    if (matByName.mat_switch_bail) matByName.mat_switch_bail.color.set(p.bail);
    if (matByName.mat_switch_led_active) {
      matByName.mat_switch_led_active.color.set(g);
      setDayEmissive(matByName.mat_switch_led_active, g, 0.45);
      setNightEmissive(matByName.mat_switch_led_active, g, 1.55);
    }
    if (matByName.mat_switch_led_amber) {
      matByName.mat_switch_led_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_switch_led_amber, p.amber, 0.30);
      setNightEmissive(matByName.mat_switch_led_amber, p.amber, 1.35);
    }
  });

  // --- Primary Chassis & Rubber Feet ---
  const chassisGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, 3, roleProfile.smoothness)
  );
  const chassisMesh = markNamedPart(makeMesh('switch_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.006 * S, 0.088 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`switch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.42), (L.footH + 0.006 * S) * 0.5, sz * (L.bodyD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- Top Service Lid, Cooling Ribs & Lid Screws (Top-Down Polish) ---
  const topLidGeo = makeRecessedPanel(L.bodyW * 0.88, 0.014 * S, L.bodyD * 0.78, 0.026 * S, 0.006 * S, 0.004 * S, { upAxis: '+y' });
  const topLid = markNamedPart(makeMesh('switch_top_service_lid', topLidGeo, matChassis));
  topLid.position.set(0, L.topY + 0.003 * S, -0.015 * S);
  animGroup.add(topLid);
  topLidGeo.dispose();

  const ribGeo = makeRoundedBox(L.bodyW * 0.76, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`switch_top_rib_${i + 1}`, ribGeo, matFaceplate);
    rib.position.set(0, L.topY + 0.007 * S, -L.bodyD * 0.24 + i * 0.055 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 0, 1]) {
      const scr = makeMesh(`switch_top_screw_${sx > 0 ? 'l' : 'r'}_${sz + 1}`, screwGeo, matMetal);
      scr.position.set(sx * (L.bodyW * 0.46), L.topY + 0.002 * S, sz * (L.bodyD * 0.38));
      animGroup.add(scr);
    }
  }
  screwGeo.dispose();

  // --- Side Airflow Louver Bays (Left & Right Flanks) ---
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.016 * S, L.bodyH * 0.58, L.bodyD * 0.56, 0.014 * S, 0.010 * S, 0.004 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const sideBay = makeMesh(`switch_side_vent_${tag}`, sideBayGeo, matFaceplate);
    sideBay.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, -0.02 * S);
    animGroup.add(sideBay);
    sideBayGeo.dispose();

    const finGeo = makeRoundedBox(0.010 * S, L.bodyH * 0.40, 0.012 * S, 0.002 * S, 1, 2.4);
    for (let v = 0; v < 5; v++) {
      const vz = -L.bodyD * 0.20 + v * (L.bodyD * 0.09);
      const fin = makeMesh(`switch_side_fin_${tag}_${v + 1}`, finGeo, matMetal);
      fin.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, vz);
      animGroup.add(fin);
    }
    finGeo.dispose();
  }

  // --- Front Faceplate Bezel (+Z Hero Face) ---
  const frontBezelGeo = makeRecessedPanel(L.bodyW - 0.028 * S, L.bodyH - 0.020 * S, L.bezelD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('switch_front_bezel', frontBezelGeo, matFaceplate));
  frontBezel.position.set(0, L.bodyCenterY, L.frontZ + 0.002 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  // --- Left OLED Telemetry Display & Status LED Column ---
  const oledW = 0.145 * S;
  const oledH = 0.088 * S;
  const oledX = -L.bodyW * 0.5 + 0.105 * S;
  const oledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(oledW, oledH, 0.018 * S, 0.006 * S, 2, 2.6));
  const oledHousing = markNamedPart(makeMesh('switch_oled_housing', oledHousingGeo, matRubber));
  oledHousing.position.set(oledX, L.bodyCenterY + 0.010 * S, L.frontZ + 0.010 * S);
  animGroup.add(oledHousing);
  oledHousingGeo.dispose();

  const matOledDecal = makeCanvasDecal('mat_switch_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText(`NET-SW ${portBanks * 8}G`, 26, 62, w - 52);
    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('10GbE LINK UP', 26, 104, w - 52);
    const bars = [0.42, 0.68, 0.55, 0.86, 0.74, 0.92, 0.60, 0.78];
    for (let i = 0; i < bars.length; i++) {
      const bh = Math.round(bars[i] * 92);
      ctx2d.fillStyle = i % 3 === 0 ? '#FF9E2C' : glowHex;
      ctx2d.fillRect(28 + i * 56, h - 28 - bh, 38, bh);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  mountSurfaceDecal('switch_oled_screen', oledHousing, matOledDecal, [oledW * 0.88, oledH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const oledGlass = makeMesh('switch_oled_glass', makeRoundedBox(oledW * 0.90, oledH * 0.86, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  oledGlass.position.set(oledX, L.bodyCenterY + 0.010 * S, L.frontZ + 0.025 * S);
  animGroup.add(oledGlass);

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  const statusColX = oledX + oledW * 0.5 + 0.026 * S;
  for (let s = 0; s < 4; s++) {
    const sy = L.bodyCenterY + 0.036 * S - s * 0.024 * S;
    const ledMat = s === 2 ? matLedAmber : matLedActive;
    const led = makeMesh(`switch_status_led_${s + 1}`, ledGeo, ledMat, false);
    led.position.set(statusColX, sy, L.frontZ + 0.012 * S);
    animGroup.add(led);
  }

  // Console USB-C & Reset Button under OLED
  const usbPort = makeMesh('switch_console_usbc', makeRoundedBox(0.028 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matMetal);
  usbPort.position.set(oledX - 0.026 * S, L.bodyCenterY - 0.048 * S, L.frontZ + 0.010 * S);
  const resetBtn = makeMesh('switch_reset_button', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 8), matCopper);
  resetBtn.rotation.x = Math.PI * 0.5;
  resetBtn.position.set(oledX + 0.032 * S, L.bodyCenterY - 0.048 * S, L.frontZ + 0.010 * S);
  animGroup.add(usbPort, resetBtn);

  // --- Center RJ45 Ethernet Port Banks (Structure Knob: 2..4 Banks) ---
  const banksZoneStart = statusColX + 0.034 * S;
  const sfpZoneWidth = 0.145 * S;
  const banksZoneEnd = L.bodyW * 0.5 - 0.034 * S - sfpZoneWidth;
  const banksSpan = Math.max(0.28 * S, banksZoneEnd - banksZoneStart);
  const bankGap = 0.018 * S;
  const bankW = (banksSpan - bankGap * (L.portBanks - 1)) / L.portBanks;
  const bankH = 0.096 * S;

  const bankFrameGeo = makeRecessedPanel(bankW, bankH, 0.018 * S, 0.009 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' });
  const bankDividerHGeo = makeRoundedBox(bankW - 0.016 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  const bankDividerVGeo = makeRoundedBox(0.006 * S, bankH - 0.018 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  const pinBarGeo = makeRoundedBox(bankW - 0.022 * S, 0.006 * S, 0.006 * S, 0.001 * S, 1, 2.2);

  for (let b = 0; b < L.portBanks; b++) {
    const bx = banksZoneStart + bankW * 0.5 + b * (bankW + bankGap);
    const bankFrame = markNamedPart(makeMesh(`switch_rj45_bank_${b + 1}`, bankFrameGeo, matMetal));
    bankFrame.position.set(bx, L.bodyCenterY - 0.004 * S, L.frontZ + 0.010 * S);
    animGroup.add(bankFrame);

    const divH = makeMesh(`switch_rj45_divh_${b + 1}`, bankDividerHGeo, matMetal);
    divH.position.set(bx, L.bodyCenterY - 0.004 * S, L.frontZ + 0.011 * S);
    animGroup.add(divH);

    for (let v = 1; v <= 3; v++) {
      const vx = bx - bankW * 0.5 + (bankW / 4) * v;
      const divV = makeMesh(`switch_rj45_divv_${b + 1}_${v}`, bankDividerVGeo, matMetal);
      divV.position.set(vx, L.bodyCenterY - 0.004 * S, L.frontZ + 0.011 * S);
      animGroup.add(divV);
    }

    for (const rowSgn of [-1, 1]) {
      const pinBar = makeMesh(`switch_rj45_pins_${b + 1}_${rowSgn > 0 ? 't' : 'b'}`, pinBarGeo, matCopper);
      pinBar.position.set(bx, L.bodyCenterY - 0.004 * S + rowSgn * 0.024 * S, L.frontZ + 0.008 * S);
      animGroup.add(pinBar);
    }

    for (let p = 0; p < 4; p++) {
      const px = bx - bankW * 0.36 + p * (bankW * 0.24);
      const isAmber = (b + p) % 4 === 0;
      const pLed = makeMesh(`switch_port_led_${b + 1}_${p + 1}`, ledGeo, isAmber ? matLedAmber : matLedActive, false);
      pLed.position.set(px, L.bodyCenterY + bankH * 0.5 + 0.009 * S, L.frontZ + 0.012 * S);
      animGroup.add(pLed);
    }
  }
  bankFrameGeo.dispose(); bankDividerHGeo.dispose(); bankDividerVGeo.dispose(); pinBarGeo.dispose();

  // --- Right 10GbE SFP+ Fiber Uplink Cages & Inserted Optical Module (Hero Asymmetry) ---
  const sfpStartX = banksZoneEnd + 0.028 * S;
  const sfpCageW = 0.052 * S;
  const sfpCageH = 0.042 * S;
  const sfpGeo = makeRecessedPanel(sfpCageW, sfpCageH, 0.022 * S, 0.006 * S, 0.015 * S, 0.003 * S, { upAxis: '+z' });

  for (let col = 0; col < 2; col++) {
    for (let row = 0; row < 2; row++) {
      const sx = sfpStartX + col * (sfpCageW + 0.012 * S);
      const sy = L.bodyCenterY + (row === 0 ? 0.024 * S : -0.026 * S);
      const cage = makeMesh(`switch_sfp_cage_${col * 2 + row + 1}`, sfpGeo, matMetal);
      cage.position.set(sx, sy, L.frontZ + 0.011 * S);
      animGroup.add(cage);
    }
  }
  sfpGeo.dispose();

  // Inserted SFP+ Transceiver with Blue/Accent Bail Latch in Upper-Right Uplink
  const sfpModX = sfpStartX + sfpCageW + 0.012 * S;
  const sfpModY = L.bodyCenterY + 0.024 * S;
  const sfpModule = markNamedPart(makeMesh('switch_sfp_transceiver', makeRoundedBox(0.036 * S, 0.026 * S, 0.055 * S, 0.004 * S, 2, 2.5), matMetal));
  sfpModule.position.set(sfpModX, sfpModY, L.frontZ + 0.026 * S);
  const sfpBail = makeMesh('switch_sfp_bail_latch', makeTaperedTube([
    [-0.015 * S, 0.006 * S, 0], [-0.015 * S, -0.016 * S, 0.014 * S],
    [0.015 * S, -0.016 * S, 0.014 * S], [0.015 * S, 0.006 * S, 0]
  ], 0.0035 * S, 12, 6, { profile: 'round' }), matBail);
  sfpBail.position.set(sfpModX, sfpModY, L.frontZ + 0.050 * S);
  const sfpLed = makeMesh('switch_sfp_link_led', ledGeo, matLedActive, false);
  sfpLed.position.set(sfpModX, sfpModY + 0.028 * S, L.frontZ + 0.012 * S);
  animGroup.add(sfpModule, sfpBail, sfpLed);
  ledGeo.dispose();

  // --- Detachable L/R Rackmount Ears & Cable-Guide D-Rings (Structure Knob) ---
  if (L.hasRackEars) {
    const earFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, -L.bodyH * 0.44], [0.044 * S, -L.bodyH * 0.44], [0.044 * S, L.bodyH * 0.44], [-0.044 * S, L.bodyH * 0.44]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const earSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.86, 0.11 * S, 0.003 * S, 1, 2.5));
    const thumbGeo = makeLatheProfile([
      [0, 0], [L.rThumb * 0.55, 0], [L.rThumb * 0.55, 0.012 * S],
      [L.rThumb, 0.014 * S], [L.rThumb, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const dRingGeo = makeRoundedBox(0.026 * S, 0.048 * S, 0.036 * S, 0.006 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const earFlange = markNamedPart(makeMesh(`switch_rack_ear_flange_${tag}`, earFlangeGeo, matMetal));
      earFlange.position.set(sgn * (L.bodyW * 0.5 + 0.038 * S), L.bodyCenterY, L.frontZ - 0.014 * S);
      const earSide = makeMesh(`switch_rack_ear_side_${tag}`, earSideGeo, matMetal);
      earSide.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, L.frontZ - 0.062 * S);

      for (const sy of [-1, 1]) {
        const thumb = makeMesh(`switch_rack_thumb_${tag}_${sy > 0 ? 't' : 'b'}`, thumbGeo, matFaceplate);
        thumb.rotation.x = Math.PI * 0.5;
        thumb.position.set(sgn * (L.bodyW * 0.5 + 0.052 * S), L.bodyCenterY + sy * 0.042 * S, L.frontZ - 0.008 * S);
        animGroup.add(thumb);
      }

      const dRing = makeMesh(`switch_cable_guide_${tag}`, dRingGeo, matRubber);
      dRing.position.set(sgn * (L.bodyW * 0.5 + 0.048 * S), L.bodyCenterY, L.frontZ + 0.014 * S);
      animGroup.add(earFlange, earSide, dRing);
    }
    earFlangeGeo.dispose(); earSideGeo.dispose(); thumbGeo.dispose(); dRingGeo.dispose();
  }

  // --- Rear Panel (-Z Back-3/4 Polish): Dual Spinning Cooling Fans + Hot-Swap PSU Bay ---
  const rearBezelGeo = makeRecessedPanel(L.bodyW - 0.032 * S, L.bodyH - 0.024 * S, 0.018 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const rearBezel = markNamedPart(makeMesh('switch_rear_panel', rearBezelGeo, matFaceplate));
  rearBezel.rotation.y = Math.PI;
  rearBezel.position.set(0, L.bodyCenterY, L.rearZ - 0.002 * S);
  animGroup.add(rearBezel);
  rearBezelGeo.dispose();

  const fanShroudGeo = makeLatheProfile([
    [L.rFan * 0.86, 0], [L.rFan * 1.12, 0], [L.rFan * 1.12, 0.018 * S],
    [L.rFan * 0.86, 0.018 * S], [L.rFan * 0.86, 0]
  ], 16);
  const fanHubGeo = new THREE.CylinderGeometry(L.rFan * 0.30, L.rFan * 0.30, 0.014 * S, 10);
  const fanBladeGeo = makeRoundedBox(L.rFan * 0.24, L.rFan * 0.58, 0.004 * S, 0.002 * S, 1, 2.2);

  for (let f = 0; f < 2; f++) {
    const fx = -L.bodyW * 0.34 + f * (L.rFan * 2.55);
    const shroud = makeMesh(`switch_rear_fan_shroud_${f + 1}`, fanShroudGeo, matMetal);
    shroud.rotation.x = -Math.PI * 0.5;
    shroud.position.set(fx, L.bodyCenterY, L.rearZ - 0.004 * S);
    animGroup.add(shroud);

    const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${f + 1}_pivot`, animGroup, [fx, L.bodyCenterY, L.rearZ - 0.012 * S], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: 140, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hub = makeMesh(`switch_fan_hub_${f + 1}`, fanHubGeo, matRubber);
    hub.rotation.x = Math.PI * 0.5;
    fanPivot.add(hub);

    for (let bl = 0; bl < 5; bl++) {
      const ang = (bl / 5) * Math.PI * 2;
      const blade = makeMesh(`switch_fan_blade_${f + 1}_${bl + 1}`, fanBladeGeo, matRubber);
      blade.position.set(Math.cos(ang) * L.rFan * 0.48, Math.sin(ang) * L.rFan * 0.48, 0);
      blade.rotation.set(0.32, 0.22, ang - Math.PI * 0.5);
      fanPivot.add(blade);
    }
  }
  fanShroudGeo.dispose(); fanHubGeo.dispose(); fanBladeGeo.dispose();

  // Rear Compliance Spec Plate (Center-Right)
  const specPlateW = 0.20 * S;
  const specPlateH = 0.085 * S;
  const specPlate = markNamedPart(makeMesh('switch_rear_spec_plate', makeRoundedBox(specPlateW, specPlateH, 0.010 * S, 0.003 * S, 1, 2.5), matMetal));
  specPlate.position.set(0.08 * S, L.bodyCenterY, L.rearZ - 0.008 * S);
  animGroup.add(specPlate);

  const matRearSpec = makeCanvasDecal('mat_switch_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252B36';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#181B22';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('OPENPOLY 10G-SW', 26, 58, w - 52);
    ctx2d.font = '24px monospace';
    ctx2d.fillText('AC 100-240V 50/60Hz', 26, 102, w - 52);
    ctx2d.fillText('CE  FC  ROHS  CLASS A', 26, 144, w - 52);
    for (let b = 0; b < 24; b++) {
      ctx2d.fillStyle = '#181B22';
      ctx2d.fillRect(28 + b * 18, 168, b % 3 === 0 ? 10 : 5, 52);
    }
  }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('switch_rear_spec_label', specPlate, matRearSpec, [specPlateW * 0.90, specPlateH * 0.86], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Hot-Swap PSU Module & IEC C14 Power Inlet (Rear Right)
  const psuX = L.bodyW * 0.5 - 0.145 * S;
  const psuHousing = markNamedPart(makeMesh('switch_rear_psu_module', makeRoundedBox(0.21 * S, L.bodyH * 0.66, 0.022 * S, 0.006 * S, 2, 2.5), matChassis));
  psuHousing.position.set(psuX, L.bodyCenterY, L.rearZ - 0.008 * S);
  const acInlet = makeMesh('switch_rear_ac_inlet', makeRecessedPanel(0.068 * S, 0.048 * S, 0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' }), matRubber);
  acInlet.rotation.y = Math.PI;
  acInlet.position.set(psuX - 0.036 * S, L.bodyCenterY, L.rearZ - 0.016 * S);
  const psuHandle = makeMesh('switch_rear_psu_handle', makeTaperedTube([
    [0, -0.026 * S, 0], [0, -0.026 * S, -0.028 * S], [0, 0.026 * S, -0.028 * S], [0, 0.026 * S, 0]
  ], 0.005 * S, 12, 6, { profile: 'round' }), matMetal);
  psuHandle.position.set(psuX + 0.072 * S, L.bodyCenterY, L.rearZ - 0.016 * S);
  const groundLug = makeMesh('switch_rear_ground_lug', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8), matCopper);
  groundLug.rotation.x = Math.PI * 0.5;
  groundLug.position.set(psuX + 0.028 * S, L.bodyCenterY - 0.032 * S, L.rearZ - 0.016 * S);
  animGroup.add(psuHousing, acInlet, psuHandle, groundLug);

  const prongGeo = makeRoundedBox(0.006 * S, 0.012 * S, 0.012 * S, 0.001 * S, 1, 2.2);
  for (const [pi, px, py] of [[1, -0.014, -0.006], [2, 0.014, -0.006], [3, 0, 0.008]]) {
    const prong = makeMesh(`switch_ac_prong_${pi}`, prongGeo, matCopper);
    prong.position.set(psuX - 0.036 * S + px * S, L.bodyCenterY + py * S, L.rearZ - 0.018 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}