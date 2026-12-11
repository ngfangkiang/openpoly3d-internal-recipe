// Asset: analog_rack_synth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + drawer_tray_pivot)
// Stylized analog modular rack synthesizer with CRT scope, faders, patchbay & hinged dust cover

export const meta = {
  id: 'analog_rack_synth',
  name: 'Analog Modular Rack Synth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'synth', 'synthesizer', 'rack', 'audio', 'music', 'modular', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged dust cover for stacking drum machines, pedals, or small studio props',
    interior_socket: 'Inside the pull-out lower accessory drawer for patch cables, cartridges, or pickups',
    slot_1: 'Side headphone/cable hanger mount on the right wooden cheek'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'studio_graphite', 'cyber_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackUnits: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasPatchCables: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Vintage Walnut 4U Synth',
      values: { colorway: 'vintage_walnut', accentColor: '', rackUnits: 4, hasPatchCables: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3U Studio Rack',
      values: { colorway: 'studio_graphite', accentColor: '', rackUnits: 3, hasPatchCables: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6U Modular Tower',
      values: { colorway: 'vintage_walnut', accentColor: '#FF9E2C', rackUnits: 6, hasPatchCables: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Synth Session',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', rackUnits: 5, hasPatchCables: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cyber Ivory Open 5U',
      values: { colorway: 'cyber_ivory', accentColor: '#FF3B6B', rackUnits: 5, hasPatchCables: false, openAmount: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_drum_machine',
    'studio_monitor_speaker',
    'reel_to_reel_tape_deck',
    'retro_crt_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'studio_graphite', 'cyber_ivory'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackUnits = clampInt(options.rackUnits, 3, 6, 4);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackUnits, hasPatchCables, openAmount, nightMode, scale: scaleVal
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
    vintage_walnut: {
      wood: '#8A5630', chassis: '#2D323A', faceplate: '#3B424D', metal: '#C6CFD8',
      brass: '#D4A24C', rubber: '#23272D', cableA: '#C93B4B', cableB: '#2F6FD6',
      led: '#00E5FF', amber: '#FF9E2C', glass: '#8FD3F4'
    },
    studio_graphite: {
      wood: '#4A4E57', chassis: '#23272E', faceplate: '#323842', metal: '#AEB9C6',
      brass: '#C99B48', rubber: '#1B1E24', cableA: '#FF9E2C', cableB: '#3B8C5A',
      led: '#00E5FF', amber: '#FF9E2C', glass: '#7BC4E8'
    },
    cyber_ivory: {
      wood: '#C8B89E', chassis: '#DFDBD2', faceplate: '#434B57', metal: '#B8C4D0',
      brass: '#D4A24C', rubber: '#2C313A', cableA: '#FF3B6B', cableB: '#00A8CC',
      led: '#FF3B6B', amber: '#FF9E2C', glass: '#9CE0FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const innerW = 0.56 * S;
  const cheekW = 0.044 * S;
  const chassisW = innerW + cheekW * 2;
  const chassisD = 0.42 * S;
  const footH = 0.042 * S;
  const drawerH = 0.092 * S;
  const unitH = 0.112 * S;
  const bayH = rackUnits * unitH;
  const topTrayH = 0.046 * S;
  const bodyH = drawerH + bayH + topTrayH;
  const bodyBotY = footH;
  const bodyTopY = footH + bodyH;
  const bayBotY = footH + drawerH;
  const bayTopY = bayBotY + bayH;
  const frontZ = chassisD * 0.5;
  const rearZ = -chassisD * 0.5;
  const lidH = 0.056 * S;
  const lidHingeY = bodyTopY;
  const lidHingeZ = rearZ + 0.018 * S;
  const rFoot = 0.036 * S;
  const rKnob = 0.017 * S;
  const rJack = 0.0085 * S;
  const rCable = 0.0046 * S;

  const L = strictLayout({
    S, rackUnits, innerW, cheekW, chassisW, chassisD, footH, drawerH, unitH,
    bayH, topTrayH, bodyH, bodyBotY, bodyTopY, bayBotY, bayTopY,
    frontZ, rearZ, lidH, lidHingeY, lidHingeZ, rFoot, rKnob, rJack, rCable
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matWood = makeMat('mat_synth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matChassis = makeMat('mat_synth_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matFaceplate = makeMat('mat_synth_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.80
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_synth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matCableA = makeMat('mat_synth_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
  });
  const matCableB = makeMat('mat_synth_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_synth_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAmber = makeMat('mat_synth_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.16, metalness: 0.10,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.25 : 0.26,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.25
  });

  const matCrtDecal = makeCanvasDecal('mat_synth_crt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.24)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = 20 + (i / 48) * (w - 40);
      const py = h * 0.52 + Math.sin(i * 0.48) * (h * 0.26) + Math.cos(i * 0.96) * (h * 0.08);
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('VCO-1  440Hz  SAW/SIN', 22, 32, w - 44);
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('FILTER 24dB  RES 68%', 22, h - 18, w - 44);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.24, metalness: 0.06,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_synth_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('POLY-MODULAR RACK MK-IV', 22, 46, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('100-240V AC  50/60Hz  45W', 22, 82, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('BALANCED OUT  MIDI IN/THRU', 22, 114, w - 44);
  }, { width: 384, height: 144, transparent: false, roughness: 0.42, metalness: 0.20 });

  const matBrandDecal = makeCanvasDecal('mat_synth_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SYNTH-RACK', 20, 44, w - 40);
  }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_synth_wood) matByName.mat_synth_wood.color.set(p.wood);
    if (matByName.mat_synth_chassis) matByName.mat_synth_chassis.color.set(p.chassis);
    if (matByName.mat_synth_faceplate) matByName.mat_synth_faceplate.color.set(p.faceplate);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
    if (matByName.mat_synth_brass) matByName.mat_synth_brass.color.set(p.brass);
    if (matByName.mat_synth_rubber) matByName.mat_synth_rubber.color.set(p.rubber);
    if (matByName.mat_synth_cable_a) matByName.mat_synth_cable_a.color.set(p.cableA);
    if (matByName.mat_synth_cable_b) matByName.mat_synth_cable_b.color.set(p.cableB);
    if (matByName.mat_synth_glass) matByName.mat_synth_glass.color.set(p.glass);
    if (matByName.mat_synth_led) {
      matByName.mat_synth_led.color.set(lHex);
      setDayEmissive(matByName.mat_synth_led, lHex, 0.32);
      setNightEmissive(matByName.mat_synth_led, lHex, 1.45);
    }
    if (matByName.mat_synth_amber) {
      matByName.mat_synth_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_synth_amber, p.amber, 0.26);
      setNightEmissive(matByName.mat_synth_amber, p.amber, 1.25);
    }
    if (matByName.mat_synth_crt_decal) {
      setDayEmissive(matByName.mat_synth_crt_decal, lHex, 0.28);
      setNightEmissive(matByName.mat_synth_crt_decal, lHex, 1.15);
    }
  });

  // 1. Isolation Feet (4 chunky studio feet resting flush on y = 0)
  const footProfile = [
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.22],
    [L.rFoot * 0.88, L.footH * 0.72],
    [L.rFoot * 0.78, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, lodSeg(14, 10));
  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.92, 0.0045 * S, 6, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.innerW * 0.5 - 0.042 * S);
      const fz = sz * (L.chassisD * 0.5 - 0.062 * S);
      const foot = makeMesh(`synth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ring = makeMesh(`synth_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matBrass);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(fx, L.footH * 0.55, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main Chassis Core: Lower Drawer Bay + Front Recessed Rack Bay + Top Utility Tray
  const lowerBayGeo = makeRecessedPanel(
    L.innerW, L.drawerH, L.chassisD, 0.024 * S, L.chassisD * 0.78, 0.008 * S, { upAxis: '+z' }
  );
  const lowerBayMesh = markNamedPart(makeMesh('synth_lower_bay', lowerBayGeo, matChassis));
  lowerBayMesh.position.set(0, L.bodyBotY + L.drawerH * 0.5, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const rackShellGeo = makeRecessedPanel(
    L.innerW, L.bayH, L.chassisD, 0.024 * S, 0.048 * S, 0.009 * S, { upAxis: '+z' }
  );
  const rackShellMesh = markNamedPart(makeMesh('synth_rack_shell', rackShellGeo, matChassis));
  rackShellMesh.position.set(0, L.bayBotY + L.bayH * 0.5, 0);
  animGroup.add(rackShellMesh);
  rackShellGeo.dispose();

  const topTrayGeo = makeRecessedPanel(
    L.innerW - 0.016 * S, L.topTrayH, L.chassisD - 0.016 * S, 0.028 * S, L.topTrayH * 0.65, 0.008 * S, { upAxis: '+y' }
  );
  const topTrayMesh = markNamedPart(makeMesh('synth_top_tray', topTrayGeo, matChassis));
  topTrayMesh.position.set(0, L.bayTopY + L.topTrayH * 0.5, 0);
  animGroup.add(topTrayMesh);
  topTrayGeo.dispose();

  // Top tray interior louver bars + brand badge decal
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.34, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`synth_top_louver_${li + 1}`, louverGeo, matFaceplate);
    lv.position.set(-L.innerW * 0.22, L.bayTopY + L.topTrayH * 0.42, -0.075 * S + li * 0.045 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const topPatchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.36, 0.012 * S, L.chassisD * 0.56, 0.004 * S, 1, 2.5));
  const topPatchPlate = makeMesh('synth_top_patch_plate', topPatchPlateGeo, matFaceplate);
  topPatchPlate.position.set(L.innerW * 0.21, L.bayTopY + L.topTrayH * 0.44, 0);
  animGroup.add(topPatchPlate);
  topPatchPlateGeo.dispose();

  mountSurfaceDecal('synth_top_brand_decal', topPatchPlate, matBrandDecal, [0.16 * S, 0.042 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.06 * S], parent: animGroup
  });

  // 3. Sculpted Wooden Side Cheeks (Asymmetric studio rack profile)
  const cheekPts = [
    [-L.chassisD * 0.5 - 0.010 * S, 0],
    [L.chassisD * 0.5 + 0.014 * S, 0],
    [L.chassisD * 0.5 + 0.014 * S, L.bodyH * 0.88],
    [L.chassisD * 0.5 - 0.020 * S, L.bodyH + 0.018 * S],
    [-L.chassisD * 0.5 + 0.012 * S, L.bodyH + 0.018 * S],
    [-L.chassisD * 0.5 - 0.010 * S, L.bodyH * 0.82]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const cheekBoltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`synth_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.innerW * 0.5 + L.cheekW * 0.5 - 0.004 * S), L.bodyBotY, 0);
    animGroup.add(cheek);

    for (const [bi, by, bz] of [[1, 0.14, 0.13], [2, 0.14, -0.13], [3, L.bodyH - 0.10, 0.11], [4, L.bodyH - 0.10, -0.11]]) {
      const bolt = makeMesh(`synth_cheek_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, cheekBoltGeo, matBrass);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.innerW * 0.5 + L.cheekW + 0.001 * S), L.bodyBotY + by * S, bz * S);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  cheekBoltGeo.dispose();

  // Asymmetric Side Headphone / Patch-Cable Hook on Right Cheek (-X)
  const hookBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  const hookBase = makeMesh('synth_side_hook_base', hookBaseGeo, matBrass);
  hookBase.position.set(-(L.innerW * 0.5 + L.cheekW + 0.004 * S), L.bayBotY + L.bayH * 0.56, 0.04 * S);
  animGroup.add(hookBase);
  hookBaseGeo.dispose();

  const hookArm = makeStrutBetween(
    'synth_side_hook_arm',
    [-(L.innerW * 0.5 + L.cheekW), L.bayBotY + L.bayH * 0.56, 0.04 * S],
    [-(L.innerW * 0.5 + L.cheekW + 0.052 * S), L.bayBotY + L.bayH * 0.58, 0.04 * S],
    [0.007 * S, 0.006 * S], matMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  hookArm.castShadow = true;

  // 4. Vertical Brushed-Metal Rack Mounting Rails & Rack Ears
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bayH - 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const screwGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.007 * S, 6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`synth_rack_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.innerW * 0.5 - 0.026 * S), L.bayBotY + L.bayH * 0.5, L.frontZ - 0.014 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Shared knob, jack, and fader geometries
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.05, 0.006 * S],
    [L.rKnob * 0.88, 0.024 * S],
    [L.rKnob * 0.72, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.52, L.rKnob * 0.62, 0.005 * S, lodSeg(10, 8));
  const jackGeo = new THREE.CylinderGeometry(L.rJack, L.rJack * 1.12, 0.014 * S, 8);
  const jackHoleGeo = new THREE.CylinderGeometry(L.rJack * 0.45, L.rJack * 0.45, 0.016 * S, 6);
  const faderSlotGeo = makeRoundedBox(0.008 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const ledPipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  const modW = L.innerW - 0.056 * S;
  const modH = L.unitH - 0.008 * S;
  const modD = 0.026 * S;
  const modFrontZ = L.frontZ - 0.012 * S;
  const modGeo = bakeConvexEdgeHighlight(makeRoundedBox(modW, modH, modD, 0.005 * S, 1, smoothVal));

  const patchJackPositions = [];

  for (let u = 0; u < L.rackUnits; u++) {
    const cy = L.bayBotY + (u + 0.5) * L.unitH;
    const modMesh = markNamedPart(makeMesh(`synth_module_${u + 1}u`, modGeo, matFaceplate));
    modMesh.position.set(0, cy, modFrontZ - modD * 0.5);
    animGroup.add(modMesh);

    // Rack mounting screws on left and right ears
    for (const sx of [-1, 1]) {
      const scr = makeMesh(`synth_mod_${u + 1}_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
      scr.rotation.x = Math.PI * 0.5;
      scr.position.set(sx * (modW * 0.5 - 0.014 * S), cy, modFrontZ + 0.003 * S);
      animGroup.add(scr);
    }

    if (u === 0) {
      // Bottom 1U: Step Sequencer Pads + Master Volume Knob
      for (let p = 0; p < 8; p++) {
        const px = -modW * 0.38 + p * (modW * 0.092);
        const isActive = (p % 2 === 0) || p === 5;
        const padMat = isActive ? (p === 0 || p === 4 ? matAmber : matLed) : matRubber;
        const pad = makeMesh(`synth_seq_pad_${p + 1}`, padGeo, padMat, false);
        pad.position.set(px, cy - 0.010 * S, modFrontZ + 0.006 * S);
        animGroup.add(pad);

        const pip = makeMesh(`synth_seq_led_${p + 1}`, ledPipGeo, isActive ? matLed : matChassis, false);
        pip.position.set(px, cy + 0.024 * S, modFrontZ + 0.003 * S);
        animGroup.add(pip);
      }
      const volKnob = makeMesh('synth_master_vol_knob', knobGeo, matRubber);
      volKnob.rotation.x = Math.PI * 0.5;
      volKnob.scale.set(1.25, 1.15, 1.25);
      volKnob.position.set(modW * 0.37, cy, modFrontZ);
      animGroup.add(volKnob);

      const volCap = makeMesh('synth_master_vol_cap', knobCapGeo, matBrass);
      volCap.rotation.x = Math.PI * 0.5;
      volCap.scale.set(1.25, 1.0, 1.25);
      volCap.position.set(modW * 0.37, cy, modFrontZ + 0.032 * S);
      animGroup.add(volCap);
    } else if (u === 1) {
      // 2U: Dual VCO Knobs + 4 ADSR Faders
      for (let k = 0; k < 5; k++) {
        const kx = -modW * 0.36 + k * (modW * 0.115);
        const ky = cy + (k % 2 === 0 ? 0.016 * S : -0.016 * S);
        const kn = makeMesh(`synth_vco_knob_${k + 1}`, knobGeo, matRubber);
        kn.rotation.x = Math.PI * 0.5;
        kn.position.set(kx, ky, modFrontZ);
        animGroup.add(kn);

        const kc = makeMesh(`synth_vco_cap_${k + 1}`, knobCapGeo, k === 2 ? matBrass : matMetal);
        kc.rotation.x = Math.PI * 0.5;
        kc.position.set(kx, ky, modFrontZ + 0.028 * S);
        animGroup.add(kc);
      }
      const faderHeights = [0.016, -0.008, 0.020, -0.014];
      for (let f = 0; f < 4; f++) {
        const fx = modW * 0.16 + f * (modW * 0.072);
        const slot = makeMesh(`synth_fader_slot_${f + 1}`, faderSlotGeo, matChassis);
        slot.position.set(fx, cy, modFrontZ + 0.002 * S);
        animGroup.add(slot);

        const cap = makeMesh(`synth_fader_cap_${f + 1}`, faderCapGeo, f === 0 ? matCableA : matMetal);
        cap.position.set(fx, cy + faderHeights[f] * S, modFrontZ + 0.010 * S);
        animGroup.add(cap);
      }
    } else if (u === L.rackUnits - 1) {
      // Top Module: CRT Oscilloscope Screen + Filter Resonance Knobs
      const scopeBezelW = modW * 0.52;
      const scopeBezelH = modH * 0.78;
      const scopeBezelGeo = makeRecessedPanel(scopeBezelW, scopeBezelH, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
      const scopeBezel = markNamedPart(makeMesh('synth_crt_bezel', scopeBezelGeo, matChassis));
      scopeBezel.position.set(-modW * 0.14, cy, modFrontZ + 0.006 * S);
      animGroup.add(scopeBezel);
      scopeBezelGeo.dispose();

      mountSurfaceDecal('synth_crt_screen', scopeBezel, matCrtDecal, [scopeBezelW - 0.026 * S, scopeBezelH - 0.026 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: animGroup
      });

      const scopeGlassGeo = makeRoundedBox(scopeBezelW - 0.024 * S, scopeBezelH - 0.024 * S, 0.004 * S, 0.0015 * S, 1, 2.5);
      const scopeGlass = makeMesh('synth_crt_glass', scopeGlassGeo, matGlass, false);
      scopeGlass.position.set(-modW * 0.14, cy, modFrontZ + 0.015 * S);
      animGroup.add(scopeGlass);
      scopeGlassGeo.dispose();

      for (let sk = 0; sk < 3; sk++) {
        const kx = modW * 0.22 + sk * (modW * 0.095);
        const kn = makeMesh(`synth_scope_knob_${sk + 1}`, knobGeo, matRubber);
        kn.rotation.x = Math.PI * 0.5;
        kn.position.set(kx, cy - 0.008 * S, modFrontZ);
        animGroup.add(kn);

        const kc = makeMesh(`synth_scope_cap_${sk + 1}`, knobCapGeo, matBrass);
        kc.rotation.x = Math.PI * 0.5;
        kc.position.set(kx, cy - 0.008 * S, modFrontZ + 0.028 * S);
        animGroup.add(kc);

        const led = makeMesh(`synth_scope_led_${sk + 1}`, ledPipGeo, sk === 0 ? matAmber : matLed, false);
        led.position.set(kx, cy + 0.026 * S, modFrontZ + 0.004 * S);
        animGroup.add(led);
      }
    } else {
      // Middle Eurorack Patchbay Module(s)
      for (let j = 0; j < 8; j++) {
        const jx = -modW * 0.37 + j * (modW * 0.072);
        const jy = cy + (j % 2 === 0 ? 0.018 * S : -0.018 * S);
        const jk = makeMesh(`synth_patch_jack_${u}_${j + 1}`, jackGeo, matMetal);
        jk.rotation.x = Math.PI * 0.5;
        jk.position.set(jx, jy, modFrontZ + 0.005 * S);
        animGroup.add(jk);

        const hole = makeMesh(`synth_patch_hole_${u}_${j + 1}`, jackHoleGeo, matRubber);
        hole.rotation.x = Math.PI * 0.5;
        hole.position.set(jx, jy, modFrontZ + 0.006 * S);
        animGroup.add(hole);

        patchJackPositions.push([jx, jy, modFrontZ + 0.010 * S]);
      }
      for (let ak = 0; ak < 2; ak++) {
        const kx = modW * 0.25 + ak * (modW * 0.115);
        const kn = makeMesh(`synth_patch_knob_${u}_${ak + 1}`, knobGeo, matRubber);
        kn.rotation.x = Math.PI * 0.5;
        kn.position.set(kx, cy, modFrontZ);
        animGroup.add(kn);

        const kc = makeMesh(`synth_patch_cap_${u}_${ak + 1}`, knobCapGeo, matMetal);
        kc.rotation.x = Math.PI * 0.5;
        kc.position.set(kx, cy, modFrontZ + 0.028 * S);
        animGroup.add(kc);
      }
    }
  }
  modGeo.dispose();
  screwGeo.dispose();
  knobGeo.dispose();
  knobCapGeo.dispose();
  jackGeo.dispose();
  jackHoleGeo.dispose();
  faderSlotGeo.dispose();
  faderCapGeo.dispose();
  padGeo.dispose();
  ledPipGeo.dispose();

  // 5. Optional Draped Patch Cables (Structure Toggle)
  if (hasPatchCables && patchJackPositions.length >= 6) {
    const cablePairs = [
      [patchJackPositions[0], patchJackPositions[4], 0.055 * S, 0.042 * S, matCableA],
      [patchJackPositions[2], patchJackPositions[7], 0.072 * S, 0.058 * S, matCableB],
      [patchJackPositions[1], patchJackPositions[5], 0.048 * S, 0.036 * S, matBrass]
    ];
    const plugGeo = new THREE.CylinderGeometry(L.rCable * 1.65, L.rCable * 1.45, 0.022 * S, 8);
    for (let ci = 0; ci < cablePairs.length; ci++) {
      const [pA, pB, dropY, bowZ, cMat] = cablePairs[ci];
      const midX = (pA[0] + pB[0]) * 0.5;
      const midY = Math.min(pA[1], pB[1]) - dropY;
      const pts = [
        [pA[0], pA[1], pA[2] - 0.004 * S],
        [pA[0], pA[1], pA[2] + 0.024 * S],
        [midX, midY, pA[2] + bowZ],
        [pB[0], pB[1], pB[2] + 0.024 * S],
        [pB[0], pB[1], pB[2] - 0.004 * S]
      ];
      const cableGeo = makeTaperedTube(pts, L.rCable, lodSeg(16, 10), 6, { capEnds: true });
      const cableMesh = markNamedPart(makeMesh(`synth_patch_cable_${ci + 1}`, cableGeo, cMat));
      animGroup.add(cableMesh);
      cableGeo.dispose();

      for (const [pi, pt] of [[1, pA], [2, pB]]) {
        const plug = makeMesh(`synth_patch_plug_${ci + 1}_${pi}`, plugGeo, matMetal);
        plug.rotation.x = Math.PI * 0.5;
        plug.position.set(pt[0], pt[1], pt[2] + 0.008 * S);
        animGroup.add(plug);
      }
    }
    plugGeo.dispose();
  }

  // 6. Back-3/4 Polish: Rear Heatsink Fins, I/O Panel, Spec Decal & Coiled Power Cord
  const rearBayH = L.bayH * 0.72;
  const rearBayGeo = makeRecessedPanel(L.innerW * 0.84, rearBayH, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('synth_rear_io_bay', rearBayGeo, matFaceplate));
  rearBay.position.set(0, L.bayBotY + L.bayH * 0.5, L.rearZ - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('synth_rear_spec_decal', rearBay, matRearPlateDecal, [0.22 * S, 0.082 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.012 * S, offsetUV: [-0.075 * S, 0.045 * S], surfaceOffset: 0.003 * S, parent: animGroup
  });

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, rearBayH * 0.62, 0.024 * S, 0.002 * S, 1, 2.5));
  for (let fi = 0; fi < 6; fi++) {
    const fin = makeMesh(`synth_heatsink_fin_${fi + 1}`, finGeo, matChassis);
    fin.position.set(0.085 * S + fi * 0.020 * S, L.bayBotY + L.bayH * 0.5, L.rearZ - 0.016 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const powerPts = [
    [-0.14 * S, L.bayBotY + 0.055 * S, L.rearZ + 0.006 * S],
    [-0.14 * S, L.bayBotY + 0.055 * S, L.rearZ - 0.036 * S],
    [-0.17 * S, L.bodyBotY + 0.048 * S, L.rearZ - 0.052 * S],
    [-0.11 * S, L.bodyBotY + 0.022 * S, L.rearZ - 0.030 * S]
  ];
  const powerCordGeo = makeTaperedTube(powerPts, 0.0075 * S, lodSeg(14, 8), 6, { capEnds: true });
  const powerCord = makeMesh('synth_rear_power_cord', powerCordGeo, matRubber);
  animGroup.add(powerCord);
  powerCordGeo.dispose();

  // 7. Prismatic Pull-Out Accessory Drawer (`drawer_tray_pivot`)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tray_pivot', animGroup, [0, L.bodyBotY + L.drawerH * 0.5, L.frontZ - 0.022 * S], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.22 * S] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0], pos: [0, 0, openAmount * 0.16 * S]
  });

  const drawerBoxW = L.innerW - 0.058 * S;
  const drawerBoxH = L.drawerH - 0.024 * S;
  const drawerBoxD = L.chassisD * 0.68;
  const drawerBoxGeo = makeRecessedPanel(drawerBoxW, drawerBoxH, drawerBoxD, 0.014 * S, drawerBoxH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('synth_drawer_box', drawerBoxGeo, matFaceplate));
  drawerBox.position.set(0, 0, -drawerBoxD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const drawerPull = makeMesh('synth_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.012 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Mini white/black reference keys tucked inside drawer tray
  const miniKeyGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.095 * S, 0.003 * S, 1, 2.4);
  for (let ki = 0; ki < 10; ki++) {
    const kx = -drawerBoxW * 0.36 + ki * (drawerBoxW * 0.08);
    const key = makeMesh(`synth_drawer_key_${ki + 1}`, miniKeyGeo, matMetal);
    key.position.set(kx, -drawerBoxH * 0.16, -drawerBoxD * 0.32);
    drawerOffset.add(key);
  }
  miniKeyGeo.dispose();

  // 8. Hinged Top Framed Acrylic Dust Cover (`lid_pivot`, upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.24, 0, 0], pos: [0, 0, 0]
  });

  const lidW = L.innerW - 0.010 * S;
  const lidD = L.chassisD - 0.026 * S;
  const railT = 0.022 * S;
  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidH * 0.42, railT, 0.005 * S, 1, 2.6));
  const lidFrontBar = makeMesh('synth_lid_frame_front', lidFrameGeo, matMetal);
  lidFrontBar.position.set(0, L.lidH * 0.24, lidD - railT * 0.5);
  lidOffset.add(lidFrontBar);
  const lidRearBar = makeMesh('synth_lid_frame_rear', lidFrameGeo, matMetal);
  lidRearBar.position.set(0, L.lidH * 0.24, railT * 0.5);
  lidOffset.add(lidRearBar);
  lidFrameGeo.dispose();

  const lidSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(railT, L.lidH * 0.42, lidD - railT * 2 + 0.006 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideBar = makeMesh(`synth_lid_frame_${sx > 0 ? 'l' : 'r'}`, lidSideGeo, matMetal);
    sideBar.position.set(sx * (lidW * 0.5 - railT * 0.5), L.lidH * 0.24, lidD * 0.5);
    lidOffset.add(sideBar);
  }
  lidSideGeo.dispose();

  const lidGlassGeo = makeRoundedBox(lidW - railT * 1.6, 0.012 * S, lidD - railT * 1.6, 0.004 * S, 1, 2.5);
  const lidGlass = markNamedPart(makeMesh('synth_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, L.lidH * 0.52, lidD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const lidGrip = makeMesh('synth_lid_handle', lidGripGeo, matBrass);
  lidGrip.position.set(0, L.lidH * 0.24, lidD + 0.008 * S);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  // Rear hinge knuckles bridging chassis to lid_pivot
  const hingeGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`synth_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (lidW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  hingeGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.lidH * 0.62, lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.010 * S, -drawerBoxD * 0.35], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.innerW * 0.5 + L.cheekW + 0.045 * S), L.bayBotY + L.bayH * 0.56, 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerBayMesh, rackShellMesh, topTrayMesh], {
    name: 'col_synth_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_synth_lid',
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