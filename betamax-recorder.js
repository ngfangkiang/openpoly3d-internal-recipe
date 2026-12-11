// Asset: betamax_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Top-loading 1980s Betamax VCR with articulated eject carriage, VFD clock, rotary tuners, and rear A/V panel.
// Rig: hinge_mechanism (lid_pivot at upper-rear cassette bay rim) | Shading: hybrid

export const meta = {
  id: 'betamax_recorder',
  name: 'Betamax Video Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_electronics', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'betamax', 'vcr', 'electronics', 'vintage', '80s', 'video_recorder'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow Betamax tape bay above the helical video head drum',
    top_stack: 'Top center of the Betamax cassette door for stacking tapes or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_classic',
      options: ['walnut_classic', 'brushed_silver', 'studio_charcoal']
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.02
    },
    hasCassette: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodSidePanels: {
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
      label: 'Classic Walnut Betamax',
      values: { colorway: 'walnut_classic', deckWidth: 0.56, hasCassette: true, hasWoodSidePanels: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Silver Deck',
      values: { colorway: 'brushed_silver', deckWidth: 0.48, hasCassette: false, hasWoodSidePanels: true, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Ejected Showcase Deck',
      values: { colorway: 'walnut_classic', deckWidth: 0.66, hasCassette: true, hasWoodSidePanels: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Recording',
      values: { colorway: 'studio_charcoal', deckWidth: 0.58, hasCassette: true, hasWoodSidePanels: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Broadcast Rack Betamax',
      values: { colorway: 'studio_charcoal', deckWidth: 0.62, hasCassette: false, hasWoodSidePanels: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'betamax_cassette_tape',
    'crt_television_set',
    'retro_wired_remote',
    'cassette_storage_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_classic', 'brushed_silver', 'studio_charcoal'], 'walnut_classic');
  const deckWidth = clamp(options.deckWidth, 0.48, 0.68, 0.56);
  const hasCassette = options.hasCassette !== undefined ? Boolean(options.hasCassette) : true;
  const hasWoodSidePanels = options.hasWoodSidePanels !== undefined ? Boolean(options.hasWoodSidePanels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, deckWidth, hasCassette, hasWoodSidePanels, openAmount, nightMode, scale: scaleVal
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
    walnut_classic:  { chassis: '#3A3E45', wood: '#7D4F2D', metal: '#C6CED8', trim: '#2B3038', vfd: '#00E5FF', rec: '#FF3B4E', label: '#D95B38' },
    brushed_silver:  { chassis: '#9AA3AE', wood: '#8E623C', metal: '#DCE3EB', trim: '#3B424D', vfd: '#39FF88', rec: '#FF4A3D', label: '#2F6FD6' },
    studio_charcoal: { chassis: '#2D323A', wood: '#573B28', metal: '#98A4B2', trim: '#1E2228', vfd: '#FF9E2C', rec: '#FF3B6B', label: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_classic;

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.162 * S;
  const bodyD = 0.375 * S;
  const footH = 0.022 * S;
  const rFoot = 0.028 * S;
  const topY = footH + bodyH;
  const sideThick = 0.022 * S;
  const bayW = bodyW * 0.44;
  const bayH = 0.056 * S;
  const bayD = bodyD * 0.62;
  const bayX = -bodyW * 0.215;
  const bayZ = -0.015 * S;
  const bayBaseY = topY - 0.016 * S;
  const bayTopY = bayBaseY + bayH;
  const bayRearZ = bayZ - bayD * 0.5;
  const lidThick = 0.018 * S;
  const frontBezelD = 0.024 * S;
  const frontBezelZ = bodyD * 0.5 + frontBezelD * 0.5 - 0.008 * S;
  const rearPanelD = 0.020 * S;
  const rearPanelZ = -bodyD * 0.5 - rearPanelD * 0.5 + 0.008 * S;
  const rDial = 0.024 * S;
  const rDrum = 0.044 * S;
  const rReel = 0.024 * S;
  const rJack = 0.0085 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot, topY, sideThick,
    bayW, bayH, bayD, bayX, bayZ, bayBaseY, bayTopY, bayRearZ, lidThick,
    frontBezelD, frontBezelZ, rearPanelD, rearPanelZ,
    rDial, rDrum, rReel, rJack, hasCassette, hasWoodSidePanels
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matChassis = makeMat('mat_beta_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_beta_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matMetal = makeMat('mat_beta_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_beta_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.76
  });
  const matRubber = makeMat('mat_beta_rubber', 'secondary_trim', {
    color: '#20242A', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCassette = makeMat('mat_beta_cassette', 'primary_surface', {
    color: '#252930', roughness: 0.50, metalness: 0.04
  });
  const matReel = makeMat('mat_beta_reel', 'secondary_trim', {
    color: '#EAEFF5', roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_beta_glass', 'glass_clear', {
    color: '#9ECAE0', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matRecLed = makeMat('mat_beta_rec_led', 'emissive_core', {
    color: pal.rec, roughness: 0.14, metalness: 0.10,
    emissive: pal.rec, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.rec, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.rec, nightEmissiveIntensity: 1.45
  });
  const matPowerLed = makeMat('mat_beta_power_led', 'emissive_core', {
    color: pal.vfd, roughness: 0.14, metalness: 0.10,
    emissive: pal.vfd, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.vfd, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.vfd, nightEmissiveIntensity: 1.35
  });
  const matRcaYellow = makeMat('mat_beta_rca_yellow', 'cloth_accent', { color: '#E8B931', roughness: 0.42, metalness: 0.06 });
  const matRcaRed = makeMat('mat_beta_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.06 });

  const matVfdDecal = makeCanvasDecal('mat_beta_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2D3A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.vfd;
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('12:04', 28, 92, 230);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CH 03  SP', 278, 62, 200);
    ctx2d.fillStyle = pal.rec;
    ctx2d.fillText('● REC  BETA Hi-Fi', 278, 108, 210);
    ctx2d.fillStyle = '#4B6A7D';
    ctx2d.fillRect(28, 124, w - 56, 10);
    ctx2d.fillStyle = pal.vfd;
    ctx2d.fillRect(28, 124, (w - 56) * 0.62, 10);
  }, {
    width: 512, height: 160, roughness: 0.18, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matLidBadge = makeCanvasDecal('mat_beta_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6CED8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('Betamax', w * 0.5, 44, w - 28);
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(22, 56, w - 44, 6);
  }, { width: 256, height: 72, roughness: 0.30, metalness: 0.22 });

  const matRearPlate = makeCanvasDecal('mat_beta_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A95A3';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE3EB';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BETAMAX SL-8200', 18, 38, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#A8B3C0';
    ctx2d.fillText('AC 120V ~ 60Hz 48W', 18, 68, w - 36);
    ctx2d.fillText('VIDEO / AUDIO / VHF-UHF', 18, 96, w - 36);
  }, { width: 320, height: 116, roughness: 0.38, metalness: 0.18 });

  const matTapeLabel = makeCanvasDecal('mat_beta_tape_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 26, w, 10);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BETA L-500', 16, 70, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#525A66';
    ctx2d.fillText('DYNAMICRON HG', 16, 98, w - 32);
  }, { width: 256, height: 112, roughness: 0.56, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_classic;
    if (matByName.mat_beta_chassis) matByName.mat_beta_chassis.color.set(p.chassis);
    if (matByName.mat_beta_wood) matByName.mat_beta_wood.color.set(p.wood);
    if (matByName.mat_beta_metal) matByName.mat_beta_metal.color.set(p.metal);
    if (matByName.mat_beta_trim) matByName.mat_beta_trim.color.set(p.trim);
    if (matByName.mat_beta_rec_led) {
      matByName.mat_beta_rec_led.color.set(p.rec);
      setDayEmissive(matByName.mat_beta_rec_led, p.rec, 0.22);
      setNightEmissive(matByName.mat_beta_rec_led, p.rec, 1.45);
    }
    if (matByName.mat_beta_power_led) {
      matByName.mat_beta_power_led.color.set(p.vfd);
      setDayEmissive(matByName.mat_beta_power_led, p.vfd, 0.20);
      setNightEmissive(matByName.mat_beta_power_led, p.vfd, 1.35);
    }
    if (matByName.mat_beta_vfd_decal) {
      setDayEmissive(matByName.mat_beta_vfd_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_beta_vfd_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Primary Chassis Body & Vibration-Damping Rubber Feet
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.012 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('betamax_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Structural Side Option: Classic Walnut Side Cheeks vs Broadcast Rack-Mount Ears & Handles
  if (L.hasWoodSidePanels) {
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, L.bodyH + 0.010 * S, L.bodyD + 0.014 * S, 0.008 * S, 2, 2.25));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.014 * S, L.bodyD - 0.020 * S, 0.003 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const cheek = markNamedPart(makeMesh(`wood_side_cheek_${sx > 0 ? 'r' : 'l'}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + L.sideThick * 0.5 - 0.006 * S), L.footH + L.bodyH * 0.5 + 0.002 * S, 0);
      animGroup.add(cheek);

      const rail = makeMesh(`side_trim_rail_${sx > 0 ? 'r' : 'l'}`, railGeo, matMetal);
      rail.position.set(sx * (L.bodyW * 0.5 + L.sideThick - 0.005 * S), L.footH + L.bodyH * 0.84, 0);
      animGroup.add(rail);
    }
    cheekGeo.dispose();
    railGeo.dispose();
  } else {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
      const earX = sx * (L.bodyW * 0.5 + 0.016 * S);
      const ear = markNamedPart(makeMesh(`rack_ear_${sx > 0 ? 'r' : 'l'}`, earGeo, matTrim));
      ear.position.set(earX, L.footH + L.bodyH * 0.5, L.bodyD * 0.5 - 0.010 * S);
      animGroup.add(ear);

      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`rack_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(earX + sx * 0.005 * S, L.footH + L.bodyH * 0.5 + sy * (L.bodyH * 0.34), L.bodyD * 0.5 - 0.001 * S);
        animGroup.add(bolt);
      }

      const handleX = sx * (L.bodyW * 0.5 - 0.022 * S);
      const topPost = makeStrutBetween(
        `rack_handle_top_${sx > 0 ? 'r' : 'l'}`,
        [handleX, L.footH + L.bodyH * 0.74, L.bodyD * 0.5 - 0.004 * S],
        [handleX, L.footH + L.bodyH * 0.74, L.bodyD * 0.5 + 0.044 * S],
        0.0065 * S, matMetal, { embed: 0.008 * S, parent: animGroup }
      );
      const botPost = makeStrutBetween(
        `rack_handle_bot_${sx > 0 ? 'r' : 'l'}`,
        [handleX, L.footH + L.bodyH * 0.26, L.bodyD * 0.5 - 0.004 * S],
        [handleX, L.footH + L.bodyH * 0.26, L.bodyD * 0.5 + 0.044 * S],
        0.0065 * S, matMetal, { embed: 0.008 * S, parent: animGroup }
      );
      const gripBar = makeStrutBetween(
        `rack_handle_bar_${sx > 0 ? 'r' : 'l'}`,
        [handleX, L.footH + L.bodyH * 0.24, L.bodyD * 0.5 + 0.044 * S],
        [handleX, L.footH + L.bodyH * 0.76, L.bodyD * 0.5 + 0.044 * S],
        0.008 * S, matMetal, { embed: 0.004 * S, parent: animGroup }
      );
      markNamedPart(gripBar);
      void topPost; void botPost;
    }
    earGeo.dispose();
    boltGeo.dispose();
  }

  // 3. Front Recessed Control Fascia (+Z)
  const frontBezelGeo = makeRecessedPanel(L.bodyW - 0.024 * S, L.bodyH - 0.020 * S, L.frontBezelD, 0.012 * S, 0.012 * S, 0.005 * S, { face: '+z' });
  const frontBezel = markNamedPart(makeMesh('front_control_bezel', frontBezelGeo, matMetal));
  frontBezel.position.set(0, L.footH + L.bodyH * 0.5, L.frontBezelZ);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const recessFaceZ = L.frontBezelZ + L.frontBezelD * 0.5 - 0.012 * S;

  // VFD Digital Clock / Counter Display (left-upper front)
  const vfdW = L.bodyW * 0.42;
  const vfdH = L.bodyH * 0.34;
  const vfdX = -L.bodyW * 0.22;
  const vfdY = L.footH + L.bodyH * 0.68;
  const vfdFrameGeo = makeRoundedBox(vfdW + 0.014 * S, vfdH + 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const vfdFrame = markNamedPart(makeMesh('vfd_display_frame', vfdFrameGeo, matTrim));
  vfdFrame.position.set(vfdX, vfdY, recessFaceZ + 0.004 * S);
  animGroup.add(vfdFrame);
  vfdFrameGeo.dispose();

  mountSurfaceDecal('vfd_display_screen', vfdFrame, matVfdDecal, [vfdW, vfdH], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(vfdW + 0.004 * S, vfdH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const vfdGlass = makeMesh('vfd_display_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(vfdX, vfdY, recessFaceZ + 0.015 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // Piano-Key Transport Controls (6 tactile mechanical keys under VFD)
  const keyCount = 6;
  const keySpanW = vfdW;
  const keyW = (keySpanW / keyCount) - 0.005 * S;
  const keyH = 0.032 * S;
  const keyD = 0.022 * S;
  const keyY = L.footH + L.bodyH * 0.28;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.6));
  const recDotGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.006 * S, 10);
  for (let i = 0; i < keyCount; i++) {
    const kx = vfdX - keySpanW * 0.5 + (i + 0.5) * (keySpanW / keyCount);
    const keyMesh = makeMesh(`transport_key_${i + 1}`, keyGeo, i === 4 ? matTrim : matMetal);
    keyMesh.position.set(kx, keyY, recessFaceZ + keyD * 0.5 - 0.002 * S);
    animGroup.add(keyMesh);

    if (i === 0) {
      const recDot = makeMesh('transport_rec_indicator', recDotGeo, matRecLed, false);
      recDot.rotation.x = Math.PI * 0.5;
      recDot.position.set(kx, keyY, recessFaceZ + keyD + 0.001 * S);
      animGroup.add(recDot);
    }
  }
  keyGeo.dispose();
  recDotGeo.dispose();

  // Dual Rotary VHF/UHF Tuner Dials & Power Switch (right front)
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.014 * S],
    [L.rDial * 0.88, 0.024 * S], [L.rDial * 0.72, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const dialNotchGeo = makeRoundedBox(0.005 * S, 0.014 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  const dialXs = [L.bodyW * 0.14, L.bodyW * 0.30];
  for (const [dIdx, dx] of dialXs.entries()) {
    const dial = markNamedPart(makeMesh(`tuner_dial_${dIdx + 1}`, dialGeo, matMetal));
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(dx, L.footH + L.bodyH * 0.62, recessFaceZ - 0.002 * S);
    animGroup.add(dial);

    const notch = makeMesh(`tuner_dial_notch_${dIdx + 1}`, dialNotchGeo, matTrim);
    notch.position.set(dx, L.footH + L.bodyH * 0.62 + L.rDial * 0.42, recessFaceZ + 0.025 * S);
    animGroup.add(notch);
  }
  dialGeo.dispose();
  dialNotchGeo.dispose();

  // Power Toggle, Power LED, Eject Button & Headphone Jack (lower right front)
  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const pwrBtn = markNamedPart(makeMesh('power_button', pwrBtnGeo, matTrim));
  pwrBtn.position.set(L.bodyW * 0.36, L.footH + L.bodyH * 0.28, recessFaceZ + 0.007 * S);
  animGroup.add(pwrBtn);

  const ejectBtn = markNamedPart(makeMesh('eject_button', pwrBtnGeo, matMetal));
  ejectBtn.position.set(L.bodyW * 0.08, L.footH + L.bodyH * 0.28, recessFaceZ + 0.007 * S);
  animGroup.add(ejectBtn);
  pwrBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.006 * S, 10, 8);
  const powerLed = markNamedPart(makeMesh('power_status_led', ledGeo, matPowerLed, false));
  powerLed.position.set(L.bodyW * 0.36, L.footH + L.bodyH * 0.43, recessFaceZ + 0.006 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  const hpJackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.008 * S],
    [L.rJack * 0.65, 0.008 * S], [0, 0.006 * S]
  ], 12);
  const hpJack = makeMesh('front_headphone_jack', hpJackGeo, matMetal);
  hpJack.rotation.x = Math.PI * 0.5;
  hpJack.position.set(L.bodyW * 0.22, L.footH + L.bodyH * 0.28, recessFaceZ - 0.001 * S);
  animGroup.add(hpJack);
  hpJackGeo.dispose();

  // 4. Top Cooling Vent Grille (Right Top Deck — Top-Down Polish)
  const ventBaseW = L.bodyW * 0.36;
  const ventBaseD = L.bodyD * 0.56;
  const ventX = L.bodyW * 0.24;
  const ventTrayGeo = makeRecessedPanel(ventBaseW, 0.016 * S, ventBaseD, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '+y' });
  const ventTray = markNamedPart(makeMesh('top_vent_tray', ventTrayGeo, matTrim));
  ventTray.position.set(ventX, L.topY - 0.002 * S, -0.012 * S);
  animGroup.add(ventTray);
  ventTrayGeo.dispose();

  const slatCount = 7;
  const slatGeo = makeRoundedBox(ventBaseW - 0.030 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < slatCount; i++) {
    const sz = -0.012 * S - (ventBaseD - 0.056 * S) * 0.5 + (i / (slatCount - 1)) * (ventBaseD - 0.056 * S);
    const slat = makeMesh(`cooling_slat_${i + 1}`, slatGeo, matChassis);
    slat.position.set(ventX, L.topY + 0.004 * S, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 5. Hollow Top-Loading Betamax Cassette Bay (+Y Cavity + Helical Video Drum)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, L.bayH * 0.76, 0.006 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('cassette_bay_housing', bayGeo, matTrim));
  bayMesh.position.set(L.bayX, L.bayBaseY + L.bayH * 0.5, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorY = L.bayBaseY + L.bayH * 0.24;
  const drumGeo = makeLatheProfile([
    [0, 0], [L.rDrum, 0], [L.rDrum, 0.018 * S],
    [L.rDrum * 0.94, 0.020 * S], [L.rDrum, 0.023 * S],
    [L.rDrum, 0.032 * S], [L.rDrum * 0.85, 0.035 * S], [0, 0.035 * S]
  ], 20);
  const videoDrum = markNamedPart(makeMesh('helical_video_drum', drumGeo, matMetal));
  videoDrum.position.set(L.bayX + L.bayW * 0.14, bayFloorY - 0.004 * S, L.bayZ - L.bayD * 0.14);
  videoDrum.rotation.z = -0.09;
  animGroup.add(videoDrum);
  drumGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rReel * 0.72, 0], [L.rReel * 0.72, 0.010 * S],
    [L.rReel * 0.34, 0.012 * S], [L.rReel * 0.30, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (const [spIdx, spOffX] of [[1, -L.bayW * 0.22], [2, L.bayW * 0.16]]) {
    const spindle = makeMesh(`tape_spindle_${spIdx}`, spindleGeo, matReel);
    spindle.position.set(L.bayX + spOffX, bayFloorY - 0.002 * S, L.bayZ + L.bayD * 0.16);
    animGroup.add(spindle);
  }
  spindleGeo.dispose();

  // 6. Articulated Pop-Up Betamax Cassette Lid & Eject Carriage (lid_pivot at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.bayTopY, L.bayRearZ], {
    role: 'cassette_eject_lid',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.bayW + 0.008 * S, L.lidThick, L.bayD + 0.008 * S, 0.022 * S, L.lidThick * 0.52, 0.005 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('cassette_lid_frame', lidFrameGeo, matMetal));
  lidFrame.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.bayW - 0.044 * S, 0.005 * S, L.bayD - 0.052 * S, 0.002 * S, 1, 2.4);
  const lidGlass = makeMesh('cassette_lid_window', lidGlassGeo, matGlass, false);
  lidGlass.position.set(0, L.lidThick * 0.76, L.bayD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.48, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const lidLip = makeMesh('cassette_lid_lip', lidLipGeo, matTrim);
  lidLip.position.set(0, L.lidThick * 0.45, L.bayD + 0.008 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const badgePlateGeo = makeRoundedBox(L.bayW * 0.56, 0.005 * S, 0.036 * S, 0.002 * S, 1, 2.4);
  const badgePlate = makeMesh('lid_badge_plate', badgePlateGeo, matTrim);
  badgePlate.position.set(0, L.lidThick + 0.002 * S, L.bayD * 0.88);
  lidOffset.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('lid_betamax_badge', badgePlate, matLidBadge, [L.bayW * 0.52, 0.030 * S], {
    face: '+y', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  // Side Carrier Brackets Hanging Under the Lid
  const carrierRailGeo = makeRoundedBox(0.010 * S, 0.026 * S, L.bayD - 0.046 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`eject_carrier_rail_${sx > 0 ? 'r' : 'l'}`, carrierRailGeo, matTrim);
    rail.position.set(sx * (L.bayW * 0.5 - 0.024 * S), -0.011 * S, L.bayD * 0.5);
    lidOffset.add(rail);
  }
  carrierRailGeo.dispose();

  // Optional Betamax L-500 Videocassette Mounted in the Eject Carriage
  if (L.hasCassette) {
    const tapeW = L.bayW - 0.064 * S;
    const tapeH = 0.022 * S;
    const tapeD = L.bayD - 0.068 * S;
    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.5));
    const tapeMesh = markNamedPart(makeMesh('betamax_cassette', tapeGeo, matCassette));
    tapeMesh.position.set(0, -0.014 * S, L.bayD * 0.5);
    lidOffset.add(tapeMesh);
    tapeGeo.dispose();

    const reelHubGeo = new THREE.CylinderGeometry(L.rReel * 0.85, L.rReel * 0.85, 0.005 * S, 14);
    for (const sx of [-1, 1]) {
      const reel = makeMesh(`cassette_reel_${sx > 0 ? 'r' : 'l'}`, reelHubGeo, matReel);
      reel.position.set(sx * (tapeW * 0.25), -0.002 * S, L.bayD * 0.5 - tapeD * 0.10);
      lidOffset.add(reel);
    }
    reelHubGeo.dispose();

    mountSurfaceDecal('cassette_top_label', tapeMesh, matTapeLabel, [tapeW * 0.78, tapeD * 0.34], {
      face: '+y', offsetUV: [0, -tapeD * 0.26], surfaceOffset: 0.003 * S, parent: lidOffset
    });
  }

  // 7. Rear A/V Terminal Panel, RCA Jacks, RF Posts & AC Power Entry (-Z Back-3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.bodyW - 0.048 * S, L.bodyH - 0.032 * S, L.rearPanelD, 0.010 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_io_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.footH + L.bodyH * 0.5, L.rearPanelZ);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearRecessZ = L.rearPanelZ - L.rearPanelD * 0.5 + 0.010 * S;

  // Color-Coded RCA Video/Audio Jacks
  const rcaShellGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.014 * S],
    [L.rJack * 0.75, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const rcaCoreGeo = new THREE.CylinderGeometry(L.rJack * 0.58, L.rJack * 0.58, 0.006 * S, 10);
  const rcaSpecs = [
    ['video_in', -L.bodyW * 0.32, matRcaYellow],
    ['audio_l', -L.bodyW * 0.26, matReel],
    ['audio_r', -L.bodyW * 0.20, matRcaRed],
    ['video_out', -L.bodyW * 0.14, matRcaYellow]
  ];
  for (const [rTag, rx, coreMat] of rcaSpecs) {
    const shell = makeMesh(`rear_rca_${rTag}`, rcaShellGeo, matMetal);
    shell.rotation.x = -Math.PI * 0.5;
    shell.position.set(rx, L.footH + L.bodyH * 0.58, rearRecessZ + 0.002 * S);
    animGroup.add(shell);

    const core = makeMesh(`rear_rca_core_${rTag}`, rcaCoreGeo, coreMat);
    core.rotation.x = -Math.PI * 0.5;
    core.position.set(rx, L.footH + L.bodyH * 0.58, rearRecessZ - 0.014 * S);
    animGroup.add(core);
  }
  rcaShellGeo.dispose();
  rcaCoreGeo.dispose();

  // Threaded VHF/UHF RF Coax Posts
  const rfGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.15, 0], [L.rJack * 1.15, 0.022 * S],
    [L.rJack * 0.65, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [rfIdx, rfx] of [[1, L.bodyW * 0.24], [2, L.bodyW * 0.32]]) {
    const rfPost = makeMesh(`rear_rf_coax_${rfIdx}`, rfGeo, matMetal);
    rfPost.rotation.x = -Math.PI * 0.5;
    rfPost.position.set(rfx, L.footH + L.bodyH * 0.62, rearRecessZ + 0.002 * S);
    animGroup.add(rfPost);
  }
  rfGeo.dispose();

  // Rear AC Power Socket & Strain Relief
  const acBoxGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const acBox = markNamedPart(makeMesh('rear_ac_socket', acBoxGeo, matRubber));
  acBox.position.set(L.bodyW * 0.28, L.footH + L.bodyH * 0.28, rearRecessZ - 0.004 * S);
  animGroup.add(acBox);
  acBoxGeo.dispose();

  // Rear Spec Nameplate Decal
  const plateGeo = makeRoundedBox(0.145 * S, 0.056 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const plateMesh = makeMesh('rear_spec_plate', plateGeo, matChassis);
  plateMesh.position.set(0.02 * S, L.footH + L.bodyH * 0.44, rearRecessZ - 0.002 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', plateMesh, matRearPlate, [0.136 * S, 0.048 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.bayX, bayFloorY + 0.018 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_betamax_body',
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