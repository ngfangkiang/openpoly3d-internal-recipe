// Asset: audio_patchbay | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Studio 19-inch Audio Patchbay with 16 TRS jacks, draped patch cords, VU meter, and hinged top inspection lid.
export const meta = {
  id: 'audio_patchbay',
  name: 'Studio Audio Patchbay',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'signal_routing', 'customizable_colorway'],
  sceneTags: ['audio', 'patchbay', 'studio', 'retro_tech', 'rackmount', 'synthesizer', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top service cavity for normalling jumper modules or diagnostic probes',
    top_stack: 'Top center of hinged inspection lid for stacking rack gear or studio monitors',
    slot_1: 'Rear balanced I/O port anchor for external studio trunk snakes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'vintage_cream', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Patched',
      values: { colorway: 'studio_graphite', accentColor: '', unitWidth: 0.58, hasPatchCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unpatched Unit',
      values: { colorway: 'vintage_cream', accentColor: '', unitWidth: 0.48, hasPatchCables: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Open Rack Bay',
      values: { colorway: 'cyber_cobalt', accentColor: '', unitWidth: 0.72, hasPatchCables: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Mastering Bay',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', unitWidth: 0.62, hasPatchCables: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Vintage Cream Clean Face',
      values: { colorway: 'vintage_cream', accentColor: '#FF9E2C', unitWidth: 0.66, hasPatchCables: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'analog_drum_machine',
    'studio_monitor_speaker',
    'reel_to_reel_tape_deck',
    'modular_synth_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'vintage_cream', 'cyber_cobalt'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.48, 0.72, 0.58);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasPatchCables, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_graphite: {
      chassis: '#353B45', face: '#495260', bay: '#232830', wood: '#7D4E2B',
      metal: '#C2CDD8', brass: '#D4A24C', rubber: '#262A30', pcb: '#266B4E', led: '#00E5FF', vuGlow: '#FF9E2C'
    },
    vintage_cream: {
      chassis: '#D8CEBC', face: '#E9E2D2', bay: '#3B3732', wood: '#8B5A32',
      metal: '#B8C4D0', brass: '#D9A74A', rubber: '#2E2B28', pcb: '#2E7048', led: '#FF9E2C', vuGlow: '#FFD27D'
    },
    cyber_cobalt: {
      chassis: '#243554', face: '#31476E', bay: '#1A2334', wood: '#4B3A2C',
      metal: '#B8C8DC', brass: '#E2B34B', rubber: '#1F242C', pcb: '#1E5B6B', led: '#FF3B6B', vuGlow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);
  const vuGlowHex = resolveHex(accentColor, pal.vuGlow);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.165 * S;
  const bodyD = 0.275 * S;
  const footH = 0.022 * S;
  const faceW = bodyW + 0.072 * S;
  const faceH = bodyH + 0.004 * S;
  const faceD = 0.018 * S;
  const frontZ = bodyD * 0.5 + 0.014 * S;
  const rearZ = -bodyD * 0.5;
  const lidThick = 0.016 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.012 * S;
  const jackCols = 8;
  const jackAreaX0 = -bodyW * 0.44;
  const jackAreaX1 = bodyW * 0.17;
  const jackCenterX = (jackAreaX0 + jackAreaX1) * 0.5;
  const rowTopY = footH + bodyH * 0.62;
  const rowBotY = footH + bodyH * 0.28;
  const ctrlX = bodyW * 0.345;
  const rJackNut = 0.0115 * S;
  const rJackBore = 0.0058 * S;
  const rPlug = 0.0072 * S;
  const rCable = 0.0048 * S;
  const rLed = 0.0055 * S;
  const rKnob = 0.019 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, faceW, faceH, faceD, frontZ, rearZ,
    lidThick, lidHingeY, lidHingeZ, jackCols, jackAreaX0, jackAreaX1, jackCenterX,
    rowTopY, rowBotY, ctrlX, rJackNut, rJackBore, rPlug, rCable, rLed, rKnob
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_patch_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matFace = makeMat('mat_patch_face', 'secondary_trim', {
    color: pal.face, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
  });
  const matBay = makeMat('mat_patch_bay', 'secondary_trim', {
    color: pal.bay, roughness: 0.58, metalness: 0.24, hdrMetalness: 0.52
  });
  const matWood = makeMat('mat_patch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matMetal = makeMat('mat_patch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_patch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_patch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPcb = makeMat('mat_patch_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.46, metalness: 0.14
  });
  const matGlass = makeMat('mat_patch_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_patch_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const CABLE_COLORS = ['#C93B4B', '#E6A23C', '#2F6FD6', '#3B8C5A'];
  const cableMats = CABLE_COLORS.map((hex, i) => makeMat(`mat_patch_cable_${i + 1}`, 'cloth_accent', {
    color: hex, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  }));

  const matScribbleDecal = makeCanvasDecal('mat_patch_scribble_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7A8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const labels = ['01 MIC', '02 PRE', '03 EQ', '04 CMP', '05 TAP', '06 REV', '07 DLY', '08 BUS'];
    const bandColors = ['#C93B4B', '#E6A23C', '#2F6FD6', '#3B8C5A', '#C93B4B', '#E6A23C', '#2F6FD6', '#00B8D4'];
    const colW = (w - 16) / 8;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) {
      const cx = 8 + colW * (i + 0.5);
      ctx2d.fillStyle = bandColors[i];
      ctx2d.fillRect(10 + colW * i, 10, colW - 4, 16);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 17px monospace';
      ctx2d.fillText(labels[i], cx, h * 0.56, colW - 6);
      ctx2d.fillStyle = '#9AA8B8';
      ctx2d.font = 'bold 12px monospace';
      ctx2d.fillText('SND/RTN', cx, h * 0.82, colW - 6);
    }
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.12 });

  const matVuDecal = makeCanvasDecal('mat_patch_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2E34';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const cx = w * 0.5, cy = h * 1.12, rArc = h * 0.82;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.22, Math.PI * 1.62);
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.62, Math.PI * 1.78);
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 7;
    ctx2d.stroke();
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU', cx, h * 0.66, w * 0.5);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('-20   -7   -3    0   +3', cx, h * 0.22, w - 28);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rArc * 0.34, cy - rArc * 0.90);
    ctx2d.stroke();
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.05, transparent: false,
    dayEmissive: vuGlowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: vuGlowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matTopDiagram = makeCanvasDecal('mat_patch_top_diagram', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(24, 28, 34, 0.0)';
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D4E0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-16 BALANCED PATCH MATRIX', w * 0.5, 42, w - 40);
    ctx2d.font = '15px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('TOP: HALF-NORMAL SEND  |  BOT: RETURN', w * 0.5, 76, w - 40);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(40, 102);
    ctx2d.lineTo(w - 40, 102);
    ctx2d.stroke();
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });

  const matRearSpec = makeCanvasDecal('mat_patch_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL PB-16X  STUDIO I/O', w * 0.5, 40, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('100-240V AC 50/60Hz  GND LIFT', w * 0.5, 78, w - 24);
  }, { width: 256, height: 112, roughness: 0.40, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const gLed = rHex(applied.accentColor, p.led);
    const gVu = rHex(applied.accentColor, p.vuGlow);
    if (matByName.mat_patch_chassis) matByName.mat_patch_chassis.color.set(p.chassis);
    if (matByName.mat_patch_face) matByName.mat_patch_face.color.set(p.face);
    if (matByName.mat_patch_bay) matByName.mat_patch_bay.color.set(p.bay);
    if (matByName.mat_patch_wood) matByName.mat_patch_wood.color.set(p.wood);
    if (matByName.mat_patch_metal) matByName.mat_patch_metal.color.set(p.metal);
    if (matByName.mat_patch_brass) matByName.mat_patch_brass.color.set(p.brass);
    if (matByName.mat_patch_led) {
      matByName.mat_patch_led.color.set(gLed);
      setDayEmissive(matByName.mat_patch_led, gLed, 0.28);
      setNightEmissive(matByName.mat_patch_led, gLed, 1.45);
    }
    if (matByName.mat_patch_vu_decal) {
      setDayEmissive(matByName.mat_patch_vu_decal, gVu, 0.14);
      setNightEmissive(matByName.mat_patch_vu_decal, gVu, 0.95);
    }
  });

  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, L.bodyH * 0.68, 0.010 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('patchbay_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.018 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`patch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH - 0.008 * S, L.bodyD - 0.018 * S, 0.008 * S, 2, smoothVal));
  const cheekScrewGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.006 * S, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`wood_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(cheek);
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`cheek_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, cheekScrewGeo, matBrass);
      screw.rotation.z = Math.PI * 0.5;
      screw.position.set(sx * (L.bodyW * 0.5 + 0.019 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.34));
      animGroup.add(screw);
    }
  }
  cheekGeo.dispose(); cheekScrewGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.007 * S, 2, smoothVal));
  const frontFace = markNamedPart(makeMesh('front_faceplate', faceGeo, matFace));
  frontFace.position.set(0, L.footH + L.bodyH * 0.5, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(frontFace);
  faceGeo.dispose();

  const earBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earX = sx * (L.faceW * 0.5 - 0.018 * S);
    for (const [bi, by] of [[1, L.footH + L.bodyH * 0.78], [2, L.footH + L.bodyH * 0.22]]) {
      const bolt = makeMesh(`rack_ear_bolt_${tag}_${bi}`, earBoltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(earX, by, L.frontZ + 0.003 * S);
      animGroup.add(bolt);
    }
    const hx = sx * (L.bodyW * 0.5 - 0.008 * S);
    const handleGeo = makeTaperedTube([
      [hx, L.footH + L.bodyH * 0.76, L.frontZ - 0.006 * S],
      [hx, L.footH + L.bodyH * 0.76, L.frontZ + 0.026 * S],
      [hx, L.footH + L.bodyH * 0.24, L.frontZ + 0.026 * S],
      [hx, L.footH + L.bodyH * 0.24, L.frontZ - 0.006 * S]
    ], 0.0065 * S, 16, 8);
    const handle = markNamedPart(makeMesh(`rack_handle_${tag}`, handleGeo, matMetal));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  earBoltGeo.dispose();

  const jackBayW = L.jackAreaX1 - L.jackAreaX0;
  const jackBayH = L.bodyH * 0.58;
  const jackBayGeo = makeRoundedBox(jackBayW, jackBayH, 0.008 * S, 0.004 * S, 1, 2.5);
  const jackBayPlate = markNamedPart(makeMesh('jack_bay_plate', jackBayGeo, matBay));
  jackBayPlate.position.set(L.jackCenterX, (L.rowTopY + L.rowBotY) * 0.5, L.frontZ + 0.002 * S);
  animGroup.add(jackBayPlate);
  jackBayGeo.dispose();

  mountSurfaceDecal('patchbay_scribble_strip', frontFace, matScribbleDecal, [jackBayW * 0.98, 0.030 * S], {
    face: '+z',
    offsetUV: [L.jackCenterX, L.bodyH * 0.35],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackNutGeo = new THREE.CylinderGeometry(L.rJackNut, L.rJackNut, 0.009 * S, 6);
  const jackBoreGeo = new THREE.CylinderGeometry(L.rJackBore, L.rJackBore, 0.006 * S, 8);
  const colXs = [];
  const colSpan = jackBayW - 0.044 * S;
  for (let c = 0; c < L.jackCols; c++) {
    const cx = L.jackAreaX0 + 0.022 * S + (colSpan * c) / (L.jackCols - 1);
    colXs.push(cx);
    for (const [rowName, ry] of [['top', L.rowTopY], ['bot', L.rowBotY]]) {
      const nut = makeMesh(`trs_nut_${rowName}_${c + 1}`, jackNutGeo, matMetal);
      nut.rotation.x = Math.PI * 0.5;
      nut.position.set(cx, ry, L.frontZ + 0.0085 * S);
      const bore = makeMesh(`trs_bore_${rowName}_${c + 1}`, jackBoreGeo, matRubber, false);
      bore.rotation.x = Math.PI * 0.5;
      bore.position.set(cx, ry, L.frontZ + 0.0115 * S);
      animGroup.add(nut, bore);
    }
  }
  jackNutGeo.dispose(); jackBoreGeo.dispose();

  const vuBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const vuBox = markNamedPart(makeMesh('vu_meter_housing', vuBoxGeo, matBay));
  vuBox.position.set(L.ctrlX, L.footH + L.bodyH * 0.68, L.frontZ + 0.004 * S);
  animGroup.add(vuBox);
  vuBoxGeo.dispose();

  mountSurfaceDecal('vu_meter_face', vuBox, matVuDecal, [0.092 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(0.096 * S, 0.046 * S, 0.004 * S, 0.002 * S, 1, 2.4);
  const vuGlass = makeMesh('vu_meter_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(L.ctrlX, L.footH + L.bodyH * 0.68, L.frontZ + 0.014 * S);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.010 * S], [L.rKnob * 0.86, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const modeKnob = markNamedPart(makeMesh('master_mode_knob', knobGeo, matRubber));
  modeKnob.rotation.x = Math.PI * 0.5;
  modeKnob.position.set(L.ctrlX - 0.026 * S, L.footH + L.bodyH * 0.28, L.frontZ + 0.002 * S);
  animGroup.add(modeKnob);
  knobGeo.dispose();

  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.66, L.rKnob * 0.66, 0.005 * S, 10);
  const knobCap = makeMesh('master_mode_knob_cap', knobCapGeo, matBrass);
  knobCap.rotation.x = Math.PI * 0.5;
  knobCap.position.set(L.ctrlX - 0.026 * S, L.footH + L.bodyH * 0.28, L.frontZ + 0.026 * S);
  animGroup.add(knobCap);
  knobCapGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  for (let i = 0; i < 4; i++) {
    const lx = L.ctrlX + 0.012 * S + (i % 2) * 0.024 * S;
    const ly = L.footH + L.bodyH * (i < 2 ? 0.35 : 0.21);
    const led = makeMesh(`status_led_${i + 1}`, ledGeo, matLed, false);
    led.position.set(lx, ly, L.frontZ + 0.004 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  if (hasPatchCables) {
    const ROUTES = [
      { cA: 0, yA: L.rowTopY, cB: 2, yB: L.rowBotY, archZ: 0.085 * S, droopY: -0.028 * S },
      { cA: 1, yA: L.rowTopY, cB: 4, yB: L.rowBotY, archZ: 0.115 * S, droopY: -0.042 * S },
      { cA: 4, yA: L.rowTopY, cB: 6, yB: L.rowBotY, archZ: 0.095 * S, droopY: -0.032 * S },
      { cA: 5, yA: L.rowTopY, cB: 1, yB: L.rowBotY, archZ: 0.135 * S, droopY: -0.052 * S }
    ];
    const plugGeo = makeLatheProfile([
      [0, 0], [L.rPlug, 0], [L.rPlug, 0.022 * S], [L.rPlug * 0.80, 0.024 * S], [0, 0.024 * S]
    ], 8);
    const bootGeo = makeLatheProfile([
      [0, 0], [L.rPlug * 0.82, 0], [L.rCable * 1.15, 0.016 * S], [0, 0.016 * S]
    ], 8);

    ROUTES.forEach((rt, idx) => {
      const xA = colXs[rt.cA];
      const xB = colXs[rt.cB];
      const zStart = L.frontZ + 0.044 * S;
      const midX = (xA + xB) * 0.5;
      const midY = (rt.yA + rt.yB) * 0.5 + rt.droopY;
      const zPeak = L.frontZ + rt.archZ;

      for (const [endTag, px, py] of [['a', xA, rt.yA], ['b', xB, rt.yB]]) {
        const plug = makeMesh(`patch_plug_${idx + 1}_${endTag}`, plugGeo, matBrass);
        plug.rotation.x = Math.PI * 0.5;
        plug.position.set(px, py, L.frontZ + 0.008 * S);
        const boot = makeMesh(`patch_boot_${idx + 1}_${endTag}`, bootGeo, matRubber);
        boot.rotation.x = Math.PI * 0.5;
        boot.position.set(px, py, L.frontZ + 0.030 * S);
        animGroup.add(plug, boot);
      }

      const cordGeo = makeTaperedTube([
        [xA, rt.yA, zStart - 0.004 * S],
        [xA + (midX - xA) * 0.35, rt.yA + rt.droopY * 0.45, zPeak * 0.88],
        [midX, midY, zPeak],
        [xB + (midX - xB) * 0.35, rt.yB + rt.droopY * 0.45, zPeak * 0.88],
        [xB, rt.yB, zStart - 0.004 * S]
      ], L.rCable, 18, 7);
      const cord = markNamedPart(makeMesh(`patch_cable_${idx + 1}`, cordGeo, cableMats[idx % cableMats.length]));
      animGroup.add(cord);
      cordGeo.dispose();
    });
    plugGeo.dispose(); bootGeo.dispose();
  }

  const pcbGeo = makeRoundedBox(L.bodyW - 0.064 * S, 0.010 * S, L.bodyD - 0.064 * S, 0.003 * S, 1, 2.4);
  const pcbMesh = markNamedPart(makeMesh('internal_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.footH + L.bodyH * 0.38, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const toroidGeo = new THREE.TorusGeometry(0.028 * S, 0.013 * S, 8, 14);
  const toroid = markNamedPart(makeMesh('internal_toroid_coil', toroidGeo, matBrass));
  toroid.rotation.x = Math.PI * 0.5;
  toroid.position.set(L.bodyW * 0.28, L.footH + L.bodyH * 0.50, -0.015 * S);
  animGroup.add(toroid);
  toroidGeo.dispose();

  const cardGeo = makeRoundedBox(0.010 * S, 0.044 * S, L.bodyD * 0.52, 0.002 * S, 1, 2.4);
  for (let k = 0; k < 4; k++) {
    const kx = -L.bodyW * 0.32 + k * (L.bodyW * 0.14);
    const card = makeMesh(`normalling_card_${k + 1}`, cardGeo, matPcb);
    card.position.set(kx, L.footH + L.bodyH * 0.54, 0.01 * S);
    animGroup.add(card);
  }
  cardGeo.dispose();

  const rearPlateGeo = makeRoundedBox(L.bodyW - 0.06 * S, L.bodyH * 0.68, 0.008 * S, 0.004 * S, 1, 2.4);
  const rearPlate = markNamedPart(makeMesh('rear_io_plate', rearPlateGeo, matBay));
  rearPlate.position.set(0, L.footH + L.bodyH * 0.5, L.rearZ - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearJackGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.010 * S, 8);
  for (let r = 0; r < 6; r++) {
    const rx = -L.bodyW * 0.36 + r * (L.bodyW * 0.088);
    const rj = makeMesh(`rear_trs_jack_${r + 1}`, rearJackGeo, matMetal);
    rj.rotation.x = Math.PI * 0.5;
    rj.position.set(rx, L.footH + L.bodyH * 0.52, L.rearZ - 0.008 * S);
    animGroup.add(rj);
  }
  rearJackGeo.dispose();

  const iecGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const iec = makeMesh('rear_iec_inlet', iecGeo, matRubber);
  iec.position.set(L.bodyW * 0.34, L.footH + L.bodyH * 0.48, L.rearZ - 0.007 * S);
  animGroup.add(iec);
  iecGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearPlate, matRearSpec, [0.115 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.16, -0.026 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.010 * S, L.lidThick, L.bodyD - 0.014 * S, 0.006 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('inspection_lid', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidThick * 0.5, (L.bodyD - 0.014 * S) * 0.5 - 0.004 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.30, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const vz = 0.040 * S + v * 0.024 * S;
    const vent = makeMesh(`lid_vent_slat_${v + 1}`, ventGeo, matBay);
    vent.position.set(-L.bodyW * 0.24, L.lidThick + 0.001 * S, vz);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const thumbGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8);
  for (const sx of [-1, 1]) {
    const thumb = makeMesh(`lid_thumbscrew_${sx > 0 ? 'l' : 'r'}`, thumbGeo, matBrass);
    thumb.position.set(sx * (L.bodyW * 0.38), L.lidThick + 0.005 * S, L.bodyD - 0.036 * S);
    lidOffset.add(thumb);
  }
  thumbGeo.dispose();

  mountSurfaceDecal('top_routing_diagram', lidMesh, matTopDiagram, [L.bodyW * 0.44, 0.068 * S], {
    face: '+y',
    offsetUV: [L.bodyW * 0.18, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.bodyD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.12, L.footH + L.bodyH * 0.52, L.rearZ - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_patchbay_main',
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