// Asset: vintage_stereo_receiver | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Vintage 1970s Hi-Fi stereo receiver with brushed faceplate, glowing FM/VU dial, tactile knobs, and rear heatsink/antenna.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_stereo_receiver',
  name: 'Vintage Stereo Receiver',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_controls', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'audio', 'stereo', 'receiver', 'hifi', 'vintage', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of receiver cabinet for stacking a turntable, vinyl stack, or small decor',
    slot_1: 'Front headphone jack port for audio plug or status indicator',
    slot_2: 'Rear phono/aux input terminal block for cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_walnut',
      options: ['silver_walnut', 'black_obsidian', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasWoodSidePanels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRearAntenna: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Walnut Hi-Fi',
      values: { colorway: 'silver_walnut', accentColor: '', chassisWidth: 0.72, hasWoodSidePanels: true, hasRearAntenna: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Tuner',
      values: { colorway: 'black_obsidian', accentColor: '', chassisWidth: 0.58, hasWoodSidePanels: false, hasRearAntenna: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Flagship Reference Amp',
      values: { colorway: 'champagne_gold', accentColor: '', chassisWidth: 0.86, hasWoodSidePanels: true, hasRearAntenna: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Listening Glow',
      values: { colorway: 'silver_walnut', accentColor: '#00E5FF', chassisWidth: 0.76, hasWoodSidePanels: true, hasRearAntenna: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rackmount Obsidian Amp',
      values: { colorway: 'black_obsidian', accentColor: '#FF9E2C', chassisWidth: 0.80, hasWoodSidePanels: false, hasRearAntenna: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_turntable',
    'wooden_bookshelf_speaker',
    'retro_cassette_deck',
    'vinyl_record_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_walnut', 'black_obsidian', 'champagne_gold'], 'silver_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.58, 0.86, 0.72);
  const hasWoodSidePanels = options.hasWoodSidePanels !== undefined ? Boolean(options.hasWoodSidePanels) : true;
  const hasRearAntenna = options.hasRearAntenna !== undefined ? Boolean(options.hasRearAntenna) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasWoodSidePanels, hasRearAntenna, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    silver_walnut:  { chassis: '#3C424B', face: '#CBD3DC', knurl: '#AEB8C4', wood: '#8B5A32', trim: '#282D34', brass: '#D4A24C', glow: '#FF9E2C', needle: '#FF3B30' },
    black_obsidian: { chassis: '#242830', face: '#343B46', knurl: '#525B68', wood: '#5A3B26', trim: '#1B1E24', brass: '#D4A24C', glow: '#00E5FF', needle: '#FF5252' },
    champagne_gold: { chassis: '#463E36', face: '#D9C8A9', knurl: '#C2AE88', wood: '#6E4226', trim: '#2E2A26', brass: '#E2B659', glow: '#FFB74D', needle: '#E53935' }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.42 * S;
  const footH = 0.032 * S;
  const faceThick = 0.022 * S;
  const faceFrontZ = bodyD * 0.5 + faceThick;
  const woodThick = 0.028 * S;
  const dialW = bodyW * 0.84;
  const dialH = bodyH * 0.40;
  const dialBezelD = 0.036 * S;
  const dialCenterY = footH + bodyH * 0.69;
  const lowerRowY = footH + bodyH * 0.27;
  const topY = footH + bodyH;
  const rFoot = 0.036 * S;
  const rBigKnob = 0.034 * S;
  const rSmallKnob = 0.019 * S;
  const needleTravel = dialW * 0.24;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, faceThick, faceFrontZ, woodThick,
    dialW, dialH, dialBezelD, dialCenterY, lowerRowY, topY,
    rFoot, rBigKnob, rSmallKnob, needleTravel,
    hasWoodSidePanels, hasRearAntenna
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_receiver_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.56, metalness: 0.24, microTexture: true, microKind: 'panel_lines'
  });
  const matFace = makeMat('mat_receiver_faceplate', 'metal_hardware', {
    color: pal.face, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matKnurl = makeMat('mat_receiver_knurl', 'metal_hardware', {
    color: pal.knurl, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_receiver_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_receiver_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_receiver_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRedPlug = makeMat('mat_receiver_red_plug', 'cloth_accent', {
    color: '#D63838', roughness: 0.42, metalness: 0.06
  });
  const matWhitePlug = makeMat('mat_receiver_white_plug', 'cloth_accent', {
    color: '#ECEFF4', roughness: 0.44, metalness: 0.05
  });
  const matGlass = makeMat('mat_receiver_glass', 'glass_clear', {
    color: '#CFE9F7', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.24, depthWrite: false
  });
  const matGlow = makeMat('mat_receiver_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeedle = makeMat('mat_receiver_needle', 'emissive_core', {
    color: pal.needle, roughness: 0.20, metalness: 0.10,
    emissive: pal.needle, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: pal.needle, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.needle, nightEmissiveIntensity: 1.30
  });

  const matDialDecal = makeCanvasDecal('mat_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334254';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    // Dual analog VU meters on the left
    const vuW = 72;
    const vuH = 62;
    for (let i = 0; i < 2; i++) {
      const vx = 18 + i * (vuW + 12);
      const vy = 26;
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.fillRect(vx, vy, vuW, vuH);
      ctx2d.strokeStyle = '#2A333E';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(vx, vy, vuW, vuH);
      ctx2d.beginPath();
      ctx2d.arc(vx + vuW * 0.5, vy + vuH * 0.92, vuW * 0.36, Math.PI * 1.15, Math.PI * 1.85);
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 2.5;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(vx + vuW * 0.5, vy + vuH * 0.92, vuW * 0.36, Math.PI * 1.65, Math.PI * 1.85);
      ctx2d.strokeStyle = '#D93B3B';
      ctx2d.lineWidth = 3.5;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(vx + vuW * 0.5, vy + vuH * 0.92);
      ctx2d.lineTo(vx + vuW * (i === 0 ? 0.64 : 0.58), vy + 16);
      ctx2d.strokeStyle = '#14181E';
      ctx2d.lineWidth = 2;
      ctx2d.stroke();
      ctx2d.fillStyle = '#232830';
      ctx2d.font = 'bold 12px monospace';
      ctx2d.fillText(i === 0 ? 'VU-L' : 'VU-R', vx + 18, vy + vuH - 8, vuW - 20);
    }

    // FM & AM frequency band scale on the right
    const sx0 = 194;
    const sx1 = w - 22;
    const span = sx1 - sx0;
    ctx2d.strokeStyle = '#6CE5FF';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(sx0, 62);
    ctx2d.lineTo(sx1, 62);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 14px monospace';
    const fmNums = ['88', '92', '96', '100', '104', '108'];
    for (let i = 0; i < fmNums.length; i++) {
      const tx = sx0 + (i / (fmNums.length - 1)) * span;
      ctx2d.fillRect(tx - 1, 52, 2, 14);
      ctx2d.fillText(fmNums[i], tx - 10, 44, 34);
    }
    ctx2d.fillStyle = '#FFD180';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('FM MHz', sx0, 24, 70);
    ctx2d.fillStyle = '#FF5252';
    ctx2d.fillRect(sx1 - 68, 12, 64, 18);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 11px monospace';
    ctx2d.fillText('STEREO', sx1 - 60, 25, 52);

    ctx2d.strokeStyle = '#FFB74D';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(sx0, 108);
    ctx2d.lineTo(sx1, 108);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE0B2';
    ctx2d.font = 'bold 12px monospace';
    const amNums = ['55', '70', '90', '110', '140', '160'];
    for (let i = 0; i < amNums.length; i++) {
      const tx = sx0 + (i / (amNums.length - 1)) * span;
      ctx2d.fillRect(tx - 1, 102, 2, 10);
      ctx2d.fillText(amNums[i], tx - 10, 130, 32);
    }
    ctx2d.fillStyle = '#90A4AE';
    ctx2d.fillText('AM kHz x10  ·  HI-FI MODEL 720', sx0, h - 18, span - 8);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_rear_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A96A6';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PHONO   AUX   TAPE   FM 75 OHM   SPEAKERS A/B', 18, 36, w - 36);
    ctx2d.fillStyle = '#AEB8C4';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('AC 240V 50/60Hz 180W  ·  CAUTION: DO NOT OPEN', 18, 66, w - 36);
  }, { width: 512, height: 96, transparent: false, roughness: 0.62, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_receiver_chassis) matByName.mat_receiver_chassis.color.set(p.chassis);
    if (matByName.mat_receiver_faceplate) matByName.mat_receiver_faceplate.color.set(p.face);
    if (matByName.mat_receiver_knurl) matByName.mat_receiver_knurl.color.set(p.knurl);
    if (matByName.mat_receiver_wood) matByName.mat_receiver_wood.color.set(p.wood);
    if (matByName.mat_receiver_rubber) matByName.mat_receiver_rubber.color.set(p.trim);
    if (matByName.mat_receiver_brass) matByName.mat_receiver_brass.color.set(p.brass);
    if (matByName.mat_receiver_glow) {
      matByName.mat_receiver_glow.color.set(gHex);
      setDayEmissive(matByName.mat_receiver_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_receiver_glow, gHex, 1.55);
    }
    if (matByName.mat_dial_decal) {
      setDayEmissive(matByName.mat_dial_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_dial_decal, gHex, 1.15);
    }
    if (matByName.mat_receiver_needle) {
      matByName.mat_receiver_needle.color.set(p.needle);
      setDayEmissive(matByName.mat_receiver_needle, p.needle, 0.22);
      setNightEmissive(matByName.mat_receiver_needle, p.needle, 1.30);
    }
  });

  // 1. Anti-vibration isolation feet (watertight lathe)
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.28],
    [L.rFoot * 0.95, L.footH * 0.65], [L.rFoot * 0.84, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.03, 0], [L.rFoot * 1.03, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const footOffX = L.bodyW * 0.5 - L.rFoot - 0.032 * S;
  const footOffZ = L.bodyD * 0.5 - L.rFoot - 0.028 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`receiver_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
      const collar = makeMesh(`receiver_foot_ring_${tag}`, footRingGeo, matBrass);
      collar.position.set(sx * footOffX, L.footH * 0.42, sz * footOffZ);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main steel cabinet & brushed front faceplate
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, smooth);
  const bodyMesh = markNamedPart(makeMesh('receiver_chassis', bodyGeo, matChassis));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.bodyH + 0.006 * S, L.faceThick + 0.008 * S, 0.008 * S, 2, 2.55));
  const faceMesh = markNamedPart(makeMesh('receiver_faceplate', faceGeo, matFace));
  faceMesh.position.set(0, L.footH + L.bodyH * 0.5, L.bodyD * 0.5 + L.faceThick * 0.5 - 0.004 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // Lower faceplate divider trim strip
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const divider = makeMesh('faceplate_divider_bar', dividerGeo, matRubber);
  divider.position.set(0, L.footH + L.bodyH * 0.44, L.faceFrontZ + 0.002 * S);
  animGroup.add(divider);
  dividerGeo.dispose();

  // 3. Structure knob 1: Wood side cheeks OR studio rackmount ears
  if (L.hasWoodSidePanels) {
    const woodGeo = makeRoundedBox(L.woodThick, L.bodyH + 0.014 * S, L.bodyD + 0.018 * S, 0.010 * S, 2, 2.35);
    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const panel = markNamedPart(makeMesh(`wood_side_panel_${side}`, woodGeo, matWood));
      panel.position.set(sx * (L.bodyW * 0.5 + L.woodThick * 0.5 - 0.004 * S), L.footH + L.bodyH * 0.5 + 0.002 * S, 0.004 * S);
      animGroup.add(panel);
      for (const sz of [-0.30, 0.30]) {
        const bolt = makeMesh(`side_bolt_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.rotation.z = Math.PI / 2;
        bolt.position.set(sx * (L.bodyW * 0.5 + L.woodThick - 0.003 * S), L.footH + L.bodyH * 0.5, sz * L.bodyD);
        animGroup.add(bolt);
      }
    }
    woodGeo.dispose();
    boltGeo.dispose();
  } else {
    const earW = 0.044 * S;
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-earW * 0.5, -L.bodyH * 0.46], [earW * 0.5, -L.bodyH * 0.46], [earW * 0.5, L.bodyH * 0.46], [-earW * 0.5, L.bodyH * 0.46]],
      0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const handleBarGeo = makeTaperedTube(
      [[0, -L.bodyH * 0.30, 0], [0, -L.bodyH * 0.30, 0.046 * S], [0, L.bodyH * 0.30, 0.046 * S], [0, L.bodyH * 0.30, 0]],
      0.0085 * S, 12, 8
    );
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const ear = markNamedPart(makeMesh(`rack_ear_${side}`, earGeo, matChassis));
      ear.position.set(sx * (L.bodyW * 0.5 + earW * 0.5 - 0.006 * S), L.footH + L.bodyH * 0.5, L.bodyD * 0.5 + 0.004 * S);
      animGroup.add(ear);
      const handle = makeMesh(`rack_handle_${side}`, handleBarGeo, matKnurl);
      handle.position.set(sx * (L.bodyW * 0.5 + earW * 0.42), L.footH + L.bodyH * 0.5, L.faceFrontZ - 0.006 * S);
      animGroup.add(handle);
    }
    earGeo.dispose();
    handleBarGeo.dispose();
  }

  // 4. Recessed FM/AM + VU dial bay, decal, sliding needle, and protective glass
  const dialBezelGeo = makeRecessedPanel(L.dialW, L.dialH, L.dialBezelD, 0.014 * S, L.dialBezelD * 0.65, 0.004 * S, { face: '+z' });
  const dialBezel = markNamedPart(makeMesh('dial_bezel_frame', dialBezelGeo, matRubber));
  const bezelCenterZ = L.faceFrontZ + L.dialBezelD * 0.5 - 0.004 * S;
  dialBezel.position.set(0, L.dialCenterY, bezelCenterZ);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const recessBackZ = bezelCenterZ + L.dialBezelD * 0.5 - L.dialBezelD * 0.65;
  const dialBackGeo = makeRoundedBox(L.dialW - 0.032 * S, L.dialH - 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const dialBackPlate = makeMesh('dial_backing_plate', dialBackGeo, matRubber);
  dialBackPlate.position.set(0, L.dialCenterY, recessBackZ + 0.003 * S);
  animGroup.add(dialBackPlate);
  dialBackGeo.dispose();

  mountSurfaceDecal('receiver_dial_face', dialBackPlate, matDialDecal, [L.dialW - 0.038 * S, L.dialH - 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sliding FM tuner needle (prismatic_slide on zeroed pivot)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [L.dialW * 0.08, L.dialCenterY, recessBackZ + 0.013 * S], {
    role: 'tuner_needle_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.needleTravel, L.needleTravel] },
    defaultOpenRatio: 0.35
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_slide_offset', { pos: [0.035 * S, 0, 0] });
  const needleGeo = makeRoundedBox(0.0055 * S, L.dialH * 0.70, 0.004 * S, 0.0015 * S, 1, 2.6);
  const needleMesh = makeMesh('tuner_needle_bar', needleGeo, matNeedle, false);
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const glassGeo = makeRoundedBox(L.dialW - 0.030 * S, L.dialH - 0.028 * S, 0.004 * S, 0.0015 * S, 1, 2.6);
  const dialGlass = markNamedPart(makeMesh('dial_front_glass', glassGeo, matGlass, false));
  dialGlass.position.set(0, L.dialCenterY, bezelCenterZ + L.dialBezelD * 0.5 - 0.003 * S);
  animGroup.add(dialGlass);
  glassGeo.dispose();

  // 5. Front tactile hardware controls (Power Lever, Headphone Jack, Tone Knobs, Volume & Tuning Dials)
  const leverX = -L.bodyW * 0.41;
  const leverBaseGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.015 * S], [0, 0.015 * S]
  ], 12);
  const leverBase = makeMesh('power_switch_collar', leverBaseGeo, matFace);
  leverBase.rotation.x = Math.PI / 2;
  leverBase.position.set(leverX, L.lowerRowY, L.faceFrontZ - 0.003 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.lowerRowY, L.faceFrontZ + 0.008 * S], {
    role: 'toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [nightMode ? -0.42 : 0.34, 0, 0] });
  const batGeo = makeLatheProfile([
    [0, 0], [0.0045 * S, 0], [0.0075 * S, 0.026 * S], [0.006 * S, 0.030 * S], [0, 0.031 * S]
  ], 10);
  const leverBat = makeMesh('power_toggle_bat', batGeo, matFace);
  leverBat.rotation.x = Math.PI / 2;
  leverOffset.add(leverBat);
  batGeo.dispose();

  // Power indicator jewel LED above lever
  const ledBezelGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.008 * S, 0.006 * S], [0, 0.006 * S]], 10);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(leverX, L.lowerRowY + 0.034 * S, L.faceFrontZ - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewel = makeMesh('power_led_jewel', new THREE.SphereGeometry(0.0065 * S, 10, 8), matGlow, false);
  ledJewel.position.set(leverX, L.lowerRowY + 0.034 * S, L.faceFrontZ + 0.004 * S);
  animGroup.add(ledJewel);

  // Headphone 1/4" jack
  const jackX = -L.bodyW * 0.32;
  const jackGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const jackMesh = makeMesh('headphone_jack_nut', jackGeo, matBrass);
  jackMesh.rotation.x = Math.PI / 2;
  jackMesh.position.set(jackX, L.lowerRowY, L.faceFrontZ - 0.002 * S);
  animGroup.add(jackMesh);
  jackGeo.dispose();

  const jackHole = makeMesh('headphone_jack_bore', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.004 * S, 10), matRubber);
  jackHole.rotation.x = Math.PI / 2;
  jackHole.position.set(jackX, L.lowerRowY, L.faceFrontZ + 0.013 * S);
  animGroup.add(jackHole);

  // 4 smaller tone/balance rotary knobs
  const smallKnobGeo = makeLatheProfile([
    [0, 0], [L.rSmallKnob * 1.06, 0], [L.rSmallKnob * 1.04, 0.006 * S],
    [L.rSmallKnob, 0.008 * S], [L.rSmallKnob * 0.94, 0.028 * S], [L.rSmallKnob * 0.80, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const dotGeo = new THREE.SphereGeometry(0.0035 * S, 8, 6);
  const toneNames = ['bass', 'treble', 'balance', 'selector'];
  for (let i = 0; i < 4; i++) {
    const kx = -L.bodyW * 0.21 + i * (L.bodyW * 0.095);
    const kMesh = makeMesh(`tone_knob_${toneNames[i]}`, smallKnobGeo, matKnurl);
    kMesh.rotation.x = Math.PI / 2;
    kMesh.position.set(kx, L.lowerRowY, L.faceFrontZ - 0.003 * S);
    animGroup.add(kMesh);
    const dot = makeMesh(`tone_dot_${toneNames[i]}`, dotGeo, matRubber);
    const ang = -0.5 + i * 0.42;
    dot.position.set(kx + Math.sin(ang) * L.rSmallKnob * 0.55, L.lowerRowY + Math.cos(ang) * L.rSmallKnob * 0.55, L.faceFrontZ + 0.030 * S);
    animGroup.add(dot);
  }
  smallKnobGeo.dispose();
  dotGeo.dispose();

  // 3 stepped pushbutton source switches
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const bx = L.bodyW * 0.145 + i * 0.030 * S;
    const btn = makeMesh(`input_pushbutton_${i + 1}`, btnGeo, i === 1 ? matBrass : matRubber);
    btn.position.set(bx, L.lowerRowY, L.faceFrontZ + (i === 1 ? 0.004 : 0.008) * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Hero Volume & Tuning Flywheel Knobs (zeroed rotary pivots)
  const bigKnobGeo = makeLatheProfile([
    [0, 0], [L.rBigKnob * 1.08, 0], [L.rBigKnob * 1.06, 0.007 * S],
    [L.rBigKnob, 0.010 * S], [L.rBigKnob * 0.96, 0.034 * S], [L.rBigKnob * 0.86, 0.039 * S], [0, 0.039 * S]
  ], 20);
  const bigCapGeo = makeLatheProfile([
    [0, 0], [L.rBigKnob * 0.78, 0], [L.rBigKnob * 0.74, 0.006 * S], [0, 0.006 * S]
  ], 18);
  const bigDotGeo = makeRoundedBox(0.005 * S, 0.012 * S, 0.004 * S, 0.0015 * S, 1, 2.6);

  const volX = L.bodyW * 0.285;
  const volumePivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', animGroup, [volX, L.lowerRowY, L.faceFrontZ - 0.003 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-140, 140] }
  }));
  const volumeOffset = makeOffsetGroup(volumePivot, 'volume_knob_offset', { rot: [0, 0, -0.45] });
  const volBarrel = makeMesh('volume_knob_barrel', bigKnobGeo, matKnurl);
  volBarrel.rotation.x = Math.PI / 2;
  volumeOffset.add(volBarrel);
  const volCap = makeMesh('volume_knob_cap', bigCapGeo, matFace);
  volCap.rotation.x = Math.PI / 2;
  volCap.position.set(0, 0, 0.036 * S);
  volumeOffset.add(volCap);
  const volMark = makeMesh('volume_knob_marker', bigDotGeo, matRubber);
  volMark.position.set(0, L.rBigKnob * 0.56, 0.042 * S);
  volumeOffset.add(volMark);

  const tunX = L.bodyW * 0.405;
  const tuningPivot = markNamedPart(mountPivotAtLocal('tuning_knob_pivot', animGroup, [tunX, L.lowerRowY, L.faceFrontZ - 0.003 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const tuningOffset = makeOffsetGroup(tuningPivot, 'tuning_knob_offset', { rot: [0, 0, 0.65] });
  const tunBarrel = makeMesh('tuning_knob_barrel', bigKnobGeo, matKnurl);
  tunBarrel.rotation.x = Math.PI / 2;
  tuningOffset.add(tunBarrel);
  const tunCap = makeMesh('tuning_knob_cap', bigCapGeo, matFace);
  tunCap.rotation.x = Math.PI / 2;
  tunCap.position.set(0, 0, 0.036 * S);
  tuningOffset.add(tunCap);
  const tunMark = makeMesh('tuning_knob_marker', bigDotGeo, matBrass);
  tunMark.position.set(0, L.rBigKnob * 0.56, 0.042 * S);
  tuningOffset.add(tunMark);

  bigKnobGeo.dispose();
  bigCapGeo.dispose();
  bigDotGeo.dispose();

  // 6. Top-down heat ventilation grille & louver slats
  const ventW = L.bodyW * 0.74;
  const ventD = L.bodyD * 0.46;
  const ventFrameGeo = makeRecessedPanel(ventW, 0.014 * S, ventD, 0.016 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const ventFrame = markNamedPart(makeMesh('top_vent_grille_frame', ventFrameGeo, matRubber));
  ventFrame.position.set(0, L.topY + 0.003 * S, -0.02 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.040 * S, 0.005 * S, 0.010 * S, 0.0018 * S, 1, 2.6);
  const slatCount = 7;
  for (let i = 0; i < slatCount; i++) {
    const t = i / (slatCount - 1) - 0.5;
    const slat = makeMesh(`top_vent_slat_${i + 1}`, slatGeo, matChassis);
    slat.position.set(0, L.topY + 0.0065 * S, -0.02 * S + t * (ventD - 0.056 * S));
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const topScrewGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.005 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`top_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topScrewGeo, matFace);
      screw.position.set(sx * (L.bodyW * 0.44), L.topY + 0.001 * S, sz * (L.bodyD * 0.40));
      animGroup.add(screw);
    }
  }
  topScrewGeo.dispose();

  // 7. Rear terminal panel, RCA jacks, speaker binding posts & power cord stub (back_34 detail)
  const rearZ = -L.bodyD * 0.5;
  mountSurfaceDecal('rear_terminal_silkscreen', bodyMesh, matRearDecal, [L.bodyW * 0.72, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.0065 * S, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const postGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (let i = 0; i < 3; i++) {
    const rx = -L.bodyW * 0.14 + i * 0.036 * S;
    const rcaTop = makeMesh(`rear_rca_white_${i + 1}`, rcaGeo, matWhitePlug);
    rcaTop.rotation.x = -Math.PI / 2;
    rcaTop.position.set(rx, L.footH + L.bodyH * 0.56, rearZ + 0.003 * S);
    animGroup.add(rcaTop);

    const rcaBot = makeMesh(`rear_rca_red_${i + 1}`, rcaGeo, matRedPlug);
    rcaBot.rotation.x = -Math.PI / 2;
    rcaBot.position.set(rx, L.footH + L.bodyH * 0.38, rearZ + 0.003 * S);
    animGroup.add(rcaBot);
  }
  for (let i = 0; i < 4; i++) {
    const px = L.bodyW * 0.06 + i * 0.034 * S;
    const post = makeMesh(`speaker_post_${i + 1}`, postGeo, i % 2 === 0 ? matRedPlug : matRubber);
    post.rotation.x = -Math.PI / 2;
    post.position.set(px, L.footH + L.bodyH * 0.42, rearZ + 0.003 * S);
    animGroup.add(post);
  }
  rcaGeo.dispose();
  postGeo.dispose();

  const cordGeo = makeTaperedTube(
    [[-L.bodyW * 0.36, L.footH + 0.055 * S, rearZ + 0.006 * S],
     [-L.bodyW * 0.36, L.footH + 0.050 * S, rearZ - 0.036 * S],
     [-L.bodyW * 0.39, L.footH + 0.018 * S, rearZ - 0.055 * S]],
    [0.011 * S, 0.007 * S, 0.0065 * S], 10, 8
  );
  const cordStub = makeMesh('rear_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordStub);
  cordGeo.dispose();

  // 8. Structure knob 2: Rear amplifier heatsink fins + twin telescoping FM dipole antenna
  if (L.hasRearAntenna) {
    const hsX = -L.bodyW * 0.28;
    const hsBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bodyH * 0.64, 0.014 * S, 0.003 * S, 1, 2.8));
    const hsBase = markNamedPart(makeMesh('rear_heatsink_plate', hsBaseGeo, matRubber));
    hsBase.position.set(hsX, L.footH + L.bodyH * 0.50, rearZ - 0.005 * S);
    animGroup.add(hsBase);
    hsBaseGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, L.bodyH * 0.60, 0.026 * S, 0.0018 * S, 1, 2.8));
    for (let i = 0; i < 7; i++) {
      const fx = hsX + (i / 6 - 0.5) * 0.092 * S;
      const fin = makeMesh(`rear_heatsink_fin_${i + 1}`, finGeo, matChassis);
      fin.position.set(fx, L.footH + L.bodyH * 0.50, rearZ - 0.020 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const antBaseX = L.bodyW * 0.34;
    const antBaseY = L.footH + L.bodyH * 0.64;
    const antMountGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    const antMount = markNamedPart(makeMesh('rear_antenna_mount', antMountGeo, matRubber));
    antMount.position.set(antBaseX, antBaseY, rearZ - 0.010 * S);
    animGroup.add(antMount);
    antMountGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const rodAEnd = [antBaseX + 0.08 * S, L.topY + 0.24 * S, rearZ - 0.055 * S];
    const rodBEnd = [antBaseX - 0.05 * S, L.topY + 0.19 * S, rearZ - 0.075 * S];
    makeStrutBetween('fm_antenna_rod_1', [antBaseX + 0.008 * S, antBaseY + 0.008 * S, rearZ - 0.016 * S], rodAEnd, [0.0055 * S, 0.0032 * S], matFace, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween('fm_antenna_rod_2', [antBaseX - 0.008 * S, antBaseY + 0.008 * S, rearZ - 0.016 * S], rodBEnd, [0.0055 * S, 0.0032 * S], matFace, { embed: 0.008 * S, parent: animGroup });
    const tip1 = makeMesh('fm_antenna_tip_1', tipGeo, matBrass);
    tip1.position.set(rodAEnd[0], rodAEnd[1], rodAEnd[2]);
    animGroup.add(tip1);
    const tip2 = makeMesh('fm_antenna_tip_2', tipGeo, matBrass);
    tip2.position.set(rodBEnd[0], rodBEnd[1], rodBEnd[2]);
    animGroup.add(tip2);
    tipGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [jackX, L.lowerRowY, L.faceFrontZ + 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.footH + L.bodyH * 0.48, rearZ - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_receiver_body',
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