// Asset: network_patch_panel | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized 2U rackmount network patch panel with hollow IDC service bay, hinged top cover, modular RJ45 banks, and braided patch cords.

export const meta = {
  id: 'network_patch_panel',
  name: 'Rackmount Patch Panel',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'network', 'patch_panel', 'server', 'rackmount', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow chassis service bay over internal IDC punch-down board',
    top_stack: 'Top center of hinged service cover for stacking switches, testers, or small props',
    slot_1: 'Front left RJ45 patch bay port cluster anchor',
    slot_2: 'Front right RJ45 patch bay port cluster anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_slate',
      options: ['datacenter_slate', 'studio_silver', 'tactical_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasPatchCables: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Datacenter Slate 24-Port',
      values: { colorway: 'datacenter_slate', accentColor: '', panelWidth: 0.78, hasPatchCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unpatched Unit',
      values: { colorway: 'studio_silver', accentColor: '', panelWidth: 0.62, hasPatchCables: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Tactical Service Open',
      values: { colorway: 'tactical_amber', accentColor: '', panelWidth: 0.96, hasPatchCables: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active Link',
      values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', panelWidth: 0.82, hasPatchCables: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Open Bay Inspection',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', panelWidth: 0.90, hasPatchCables: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rackmount_network_switch',
    'cable_tester_handheld',
    'server_rack_cabinet',
    'coiled_ethernet_spool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_slate', 'studio_silver', 'tactical_amber'], 'datacenter_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.62, 0.96, 0.78);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasPatchCables, openAmount, nightMode, scale: scaleVal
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
    datacenter_slate: { chassis: '#3A424E', bezel: '#272D36', steel: '#B6C2CE', brass: '#D4A24C', rubber: '#22262C', pcb: '#246B48', cableA: '#2F6FD6', cableB: '#FF9E2C', led: '#00E5FF' },
    studio_silver:    { chassis: '#9AA4B0', bezel: '#323842', steel: '#CFD8E2', brass: '#D9AE56', rubber: '#2A2F36', pcb: '#1E5E68', cableA: '#C93B4B', cableB: '#2F6FD6', led: '#3FB950' },
    tactical_amber:   { chassis: '#4E5448', bezel: '#2A2E28', steel: '#A8B0A6', brass: '#E0A83E', rubber: '#1F231E', pcb: '#355E3B', cableA: '#FF9E2C', cableB: '#C93B4B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const chassisW = panelWidth * S;
  const chassisH = 0.22 * S;
  const chassisD = 0.28 * S;
  const footH = 0.028 * S;
  const wallT = 0.032 * S;
  const earW = 0.068 * S;
  const earD = 0.020 * S;
  const lidThick = 0.022 * S;
  const lidHingeY = footH + chassisH;
  const lidHingeZ = -chassisD * 0.5 + 0.014 * S;
  const frontBayW = chassisW - 0.18 * S;
  const frontBayH = 0.102 * S;
  const frontBayD = 0.028 * S;
  const frontBayY = footH + chassisH * 0.40;
  const bankCount = panelWidth >= 0.86 ? 4 : 3;
  const rearBarZ = -chassisD * 0.5 - 0.085 * S;
  const rearBarY = footH + chassisH * 0.42;

  const L = strictLayout({
    S, chassisW, chassisH, chassisD, footH, wallT, earW, earD,
    lidThick, lidHingeY, lidHingeZ, frontBayW, frontBayH, frontBayD,
    frontBayY, bankCount, rearBarZ, rearBarY
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matChassis = makeMat('mat_panel_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.55,
    microTexture: true, microKind: 'panel_lines', weathering: weatherVal
  });
  const matBezel = makeMat('mat_panel_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.68, metalness: 0.06, weathering: weatherVal
  });
  const matSteel = makeMat('mat_panel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: weatherVal
  });
  const matBrass = makeMat('mat_panel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_panel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPcb = makeMat('mat_panel_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.52, metalness: 0.12
  });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.64, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.64, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedLink = makeMat('mat_link_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.12, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.30 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_panel_chassis) matByName.mat_panel_chassis.color.set(p.chassis);
    if (matByName.mat_panel_bezel) matByName.mat_panel_bezel.color.set(p.bezel);
    if (matByName.mat_panel_steel) matByName.mat_panel_steel.color.set(p.steel);
    if (matByName.mat_panel_brass) matByName.mat_panel_brass.color.set(p.brass);
    if (matByName.mat_panel_rubber) matByName.mat_panel_rubber.color.set(p.rubber);
    if (matByName.mat_panel_pcb) matByName.mat_panel_pcb.color.set(p.pcb);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.24);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
    if (matByName.mat_link_led) {
      setDayEmissive(matByName.mat_link_led, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_link_led, '#3FB950', 1.30);
    }
  });

  // 1. Primary Hollow Chassis (upward-opening service cavity)
  const chassisGeo = makeRecessedPanel(L.chassisW, L.chassisH, L.chassisD, L.wallT, L.chassisH * 0.72, 0.012 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('patch_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 2. Four Chunky Rubber Isolation Feet
  const rFoot = 0.028 * S;
  const footGeo = new THREE.CylinderGeometry(rFoot * 0.92, rFoot, L.footH + 0.006 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.055 * S), L.footH * 0.5 + 0.002 * S, sz * (L.chassisD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. 19-inch Rack-Mount Ears, Captive Screws & Front Pull Handles
  const earPts = [
    [-L.earW * 0.5, -L.chassisH * 0.48],
    [L.earW * 0.5, -L.chassisH * 0.48],
    [L.earW * 0.5, L.chassisH * 0.48],
    [-L.earW * 0.5, L.chassisH * 0.48]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, L.earD, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rScrew = 0.011 * S;
  const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.014 * S, 8);
  const rHandle = 0.009 * S;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const earX = sx * (L.chassisW * 0.5 + L.earW * 0.5 - 0.012 * S);
    const ear = markNamedPart(makeMesh(`rack_ear_${sideTag}`, earGeo, matSteel));
    ear.position.set(earX, L.footH + L.chassisH * 0.5, L.chassisD * 0.5 - L.earD * 0.5 - 0.006 * S);
    animGroup.add(ear);

    for (const [si, sy] of [[1, 0.068 * S], [2, -0.068 * S]]) {
      const screw = makeMesh(`rack_screw_${sideTag}_${si}`, screwGeo, matBrass);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(earX + sx * 0.008 * S, L.footH + L.chassisH * 0.5 + sy, L.chassisD * 0.5 + 0.002 * S);
      animGroup.add(screw);
    }

    const hx = sx * (L.chassisW * 0.5 - 0.036 * S);
    const hTopY = L.footH + L.chassisH * 0.78;
    const hBotY = L.footH + L.chassisH * 0.22;
    const hBaseZ = L.chassisD * 0.5 - 0.008 * S;
    const hTipZ = L.chassisD * 0.5 + 0.048 * S;
    const handlePts = [
      [hx, hTopY, hBaseZ],
      [hx, hTopY, hTipZ],
      [hx, hBotY, hTipZ],
      [hx, hBotY, hBaseZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, rHandle, 16, 8, { profile: 'round', capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`front_pull_handle_${sideTag}`, handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  earGeo.dispose();
  screwGeo.dispose();

  // 4. Front Recessed Port Bay, Modular RJ45 Keystone Banks & Status LEDs
  const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frontBayW, L.frontBayH, L.frontBayD, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }));
  const frontBayMesh = markNamedPart(makeMesh('front_port_bay', frontBayGeo, matBezel));
  frontBayMesh.position.set(0, L.frontBayY, L.chassisD * 0.5 + 0.008 * S);
  animGroup.add(frontBayMesh);
  frontBayGeo.dispose();

  const innerBayW = L.frontBayW - 0.036 * S;
  const bankGap = 0.016 * S;
  const bankW = (innerBayW - bankGap * (L.bankCount - 1)) / L.bankCount;
  const bankH = L.frontBayH - 0.032 * S;
  const bankGeo = bakeConvexEdgeHighlight(makeRoundedBox(bankW, bankH, 0.018 * S, 0.004 * S, 1, smoothVal));
  const jackW = (bankW - 0.022 * S) / 4;
  const jackH = bankH * 0.52;
  const jackGeo = makeRoundedBox(jackW * 0.82, jackH, 0.012 * S, 0.002 * S, 1, 2.2);
  const contactGeo = makeRoundedBox(jackW * 0.54, 0.006 * S, 0.006 * S, 0.001 * S, 1, 2.0);
  const rLed = 0.0055 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);

  const portAnchors = [];
  for (let b = 0; b < L.bankCount; b++) {
    const bx = -innerBayW * 0.5 + bankW * 0.5 + b * (bankW + bankGap);
    const bankMesh = makeMesh(`keystone_bank_${b + 1}`, bankGeo, matChassis);
    bankMesh.position.set(bx, L.frontBayY, L.chassisD * 0.5 + 0.012 * S);
    animGroup.add(bankMesh);

    const bankLed = makeMesh(`bank_link_led_${b + 1}`, ledGeo, b % 2 === 0 ? matLed : matLedLink, false);
    bankLed.position.set(bx, L.frontBayY + bankH * 0.34, L.chassisD * 0.5 + 0.022 * S);
    animGroup.add(bankLed);

    for (let p = 0; p < 4; p++) {
      const px = bx - (bankW - 0.022 * S) * 0.5 + jackW * (p + 0.5);
      const py = L.frontBayY - bankH * 0.08;
      const jack = makeMesh(`rj45_jack_${b + 1}_${p + 1}`, jackGeo, matRubber);
      jack.position.set(px, py, L.chassisD * 0.5 + 0.019 * S);
      animGroup.add(jack);

      const contact = makeMesh(`rj45_pins_${b + 1}_${p + 1}`, contactGeo, matBrass);
      contact.position.set(px, py + jackH * 0.24, L.chassisD * 0.5 + 0.024 * S);
      animGroup.add(contact);

      portAnchors.push([px, py, L.chassisD * 0.5 + 0.018 * S]);
    }
  }
  bankGeo.dispose();
  jackGeo.dispose();
  contactGeo.dispose();

  // Hero Asymmetry: Left Diagnostic Status Pod vs Right Brass Grounding Stud
  const diagHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.016 * S, 0.004 * S, 1, smoothVal));
  const diagHousing = markNamedPart(makeMesh('front_diag_module', diagHousingGeo, matBezel));
  diagHousing.position.set(-L.frontBayW * 0.5 - 0.026 * S, L.frontBayY, L.chassisD * 0.5 + 0.006 * S);
  animGroup.add(diagHousing);
  diagHousingGeo.dispose();

  const pwrLed = makeMesh('power_status_led', ledGeo, matLed, false);
  pwrLed.position.set(-L.frontBayW * 0.5 - 0.026 * S, L.frontBayY + 0.016 * S, L.chassisD * 0.5 + 0.016 * S);
  animGroup.add(pwrLed);

  const actLed = makeMesh('activity_status_led', ledGeo, matLedLink, false);
  actLed.position.set(-L.frontBayW * 0.5 - 0.026 * S, L.frontBayY - 0.012 * S, L.chassisD * 0.5 + 0.016 * S);
  animGroup.add(actLed);
  ledGeo.dispose();

  const rGround = 0.013 * S;
  const groundLug = makeMesh('front_ground_thumbscrew', new THREE.CylinderGeometry(rGround, rGround * 0.85, 0.022 * S, 10), matBrass);
  groundLug.rotation.x = Math.PI * 0.5;
  groundLug.position.set(L.frontBayW * 0.5 + 0.026 * S, L.frontBayY, L.chassisD * 0.5 + 0.010 * S);
  animGroup.add(groundLug);

  // 5. Front Port Numbering Decal Strip (unobstructed above frontBayMesh)
  const matLabelDecal = makeCanvasDecal('mat_port_label_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#272D36';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1C222B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const slots = L.bankCount * 4;
    const stepX = (w - 28) / slots;
    for (let i = 0; i < slots; i++) {
      const cx = 14 + stepX * (i + 0.5);
      if (i > 0 && i % 4 === 0) {
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(14 + stepX * i - 2, 10, 4, h - 20);
        ctx2d.fillStyle = '#1C222B';
      }
      ctx2d.fillText(String(i + 1).padStart(2, '0'), cx, h * 0.38, stepX * 0.9);
    }
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(12, h * 0.66, w - 24, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAT6A SHIELDED · 10GBASE-T PATCH BAY', w * 0.5, h * 0.78, w - 36);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('front_port_label_decal', chassisMesh, matLabelDecal, [L.frontBayW * 0.96, 0.040 * S], {
    face: '+z',
    offsetUV: [0, 0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Braided Patch Cables (Structure Toggle)
  if (hasPatchCables && portAnchors.length >= 8) {
    const rCable = 0.0085 * S;
    const bootGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.032 * S, 0.004 * S, 1, 2.2);
    const pairs = [
      [0, 5, matCableA, 0.072 * S, -0.024 * S],
      [2, 7, matCableB, 0.092 * S, 0.028 * S],
      [portAnchors.length - 4, portAnchors.length - 1, matCableA, 0.068 * S, -0.018 * S]
    ];
    for (const [ci, [idxA, idxB, cMat, bowZ, dipY]] of pairs.entries()) {
      const pA = portAnchors[idxA];
      const pB = portAnchors[idxB];
      const midX = (pA[0] + pB[0]) * 0.5;
      const midY = Math.max(L.footH + 0.022 * S, pA[1] + dipY);
      const pts = [
        [pA[0], pA[1], pA[2] - 0.008 * S],
        [pA[0], pA[1], pA[2] + 0.032 * S],
        [pA[0] * 0.65 + midX * 0.35, midY, pA[2] + bowZ],
        [pB[0] * 0.65 + midX * 0.35, midY, pB[2] + bowZ],
        [pB[0], pB[1], pB[2] + 0.032 * S],
        [pB[0], pB[1], pB[2] - 0.008 * S]
      ];
      const cordGeo = makeTaperedTube(pts, rCable, 20, 8, { profile: 'round', capEnds: true });
      const cordMesh = markNamedPart(makeMesh(`patch_cord_${ci + 1}`, cordGeo, cMat));
      animGroup.add(cordMesh);
      cordGeo.dispose();

      for (const [bi, pEnd] of [[1, pA], [2, pB]]) {
        const boot = makeMesh(`patch_boot_${ci + 1}_${bi}`, bootGeo, matRubber);
        boot.position.set(pEnd[0], pEnd[1], pEnd[2] + 0.012 * S);
        animGroup.add(boot);
      }
    }
    bootGeo.dispose();
  }

  // 7. Interior Hollow Service Bay: PCB Motherboard, IDC Punch-Down Blocks & Copper Busbar
  const pcbW = L.chassisW - L.wallT * 2 - 0.024 * S;
  const pcbD = L.chassisD - L.wallT * 2 - 0.024 * S;
  const pcbY = L.footH + L.chassisH * 0.34;
  const pcbGeo = makeRoundedBox(pcbW, 0.014 * S, pcbD, 0.003 * S, 1, 2.2);
  const pcbMesh = markNamedPart(makeMesh('internal_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, pcbY, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const idcW = (pcbW - 0.05 * S) / L.bankCount;
  const idcGeo = bakeConvexEdgeHighlight(makeRoundedBox(idcW * 0.86, 0.034 * S, 0.044 * S, 0.004 * S, 1, 2.4));
  const pinStripGeo = makeRoundedBox(idcW * 0.74, 0.012 * S, 0.012 * S, 0.002 * S, 1, 2.0);
  for (let b = 0; b < L.bankCount; b++) {
    const ix = -pcbW * 0.5 + 0.025 * S + idcW * (b + 0.5);
    const idc = makeMesh(`idc_punchdown_block_${b + 1}`, idcGeo, matBezel);
    idc.position.set(ix, pcbY + 0.022 * S, 0.022 * S);
    animGroup.add(idc);

    const pins = makeMesh(`idc_gold_pins_${b + 1}`, pinStripGeo, matBrass);
    pins.position.set(ix, pcbY + 0.040 * S, 0.022 * S);
    animGroup.add(pins);
  }
  idcGeo.dispose();
  pinStripGeo.dispose();

  const busbarGeo = makeRoundedBox(pcbW * 0.90, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  const busbar = markNamedPart(makeMesh('internal_ground_busbar', busbarGeo, matBrass));
  busbar.position.set(0, pcbY + 0.014 * S, -pcbD * 0.30);
  animGroup.add(busbar);
  busbarGeo.dispose();

  // 8. Rear Cable Management Bar & Back-3/4 Polish
  const rBar = 0.009 * S;
  const barHalfW = L.chassisW * 0.44;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_bar_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * barHalfW, L.rearBarY, -L.chassisD * 0.5],
      [sx * barHalfW, L.rearBarY, L.rearBarZ],
      rBar,
      matSteel,
      { embedA: 0.016 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const rearBarMesh = markNamedPart(makeStrutBetween(
    'rear_cable_mgmt_bar',
    [-barHalfW, L.rearBarY, L.rearBarZ],
    [barHalfW, L.rearBarY, L.rearBarZ],
    rBar * 1.15,
    matSteel,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  ));

  const saddleGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  for (let s = 0; s < L.bankCount; s++) {
    const sxPos = -barHalfW * 0.72 + (barHalfW * 1.44) * (s / Math.max(1, L.bankCount - 1));
    const saddle = makeMesh(`rear_tie_saddle_${s + 1}`, saddleGeo, matRubber);
    saddle.position.set(sxPos, L.rearBarY, L.rearBarZ);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  const rearPlateGeo = makeRoundedBox(L.chassisW * 0.54, L.chassisH * 0.46, 0.014 * S, 0.004 * S, 1, 2.2);
  const rearPlate = makeMesh('rear_breakout_plate', rearPlateGeo, matBezel);
  rearPlate.position.set(0, L.footH + L.chassisH * 0.56, -L.chassisD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 9. Hinged Top Service Cover (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidW = L.chassisW - 0.014 * S;
  const lidD = L.chassisD - 0.016 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, lidD, 0.006 * S, 1, smoothVal));
  const lidMesh = markNamedPart(makeMesh('service_cover_lid', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidThick * 0.5 + 0.002 * S, lidD * 0.5 - 0.006 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = makeRoundedBox(lidW * 0.24, 0.008 * S, lidD * 0.72, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_stiffener_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBezel);
    rib.position.set(sx * lidW * 0.32, L.lidThick + 0.004 * S, lidD * 0.5 - 0.006 * S);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const rHinge = 0.010 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * lidW * 0.34, 0.006 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const latch = makeMesh('lid_front_latch', latchGeo, matBrass);
  latch.position.set(0, L.lidThick * 0.5 + 0.002 * S, lidD + 0.002 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  const matWiringDecal = makeCanvasDecal('mat_top_wiring_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('T568A / T568B', w * 0.5, h * 0.32, w - 32);
    const colors = ['#3FB950', '#FF9E2C', '#2F6FD6', '#9C6B3F'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = colors[i];
      ctx2d.fillRect(28 + i * 52, h * 0.56, 38, 22);
    }
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.12 });

  mountSurfaceDecal('lid_wiring_spec_decal', lidMesh, matWiringDecal, [lidW * 0.28, lidD * 0.44], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, pcbY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, lidD * 0.5 - 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.frontBayW * 0.28, L.frontBayY, L.chassisD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.frontBayW * 0.28, L.frontBayY, L.chassisD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_patch_panel_body',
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