// Asset: portable_sound_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Portable Retro-Modern Stereo Sound Box with dual recessed woofers, illuminated VU display,
// top-hinged smoked-glass EQ deck cover (lid_pivot), rotary volume dial, and optional carry handle.

export const meta = {
  id: 'portable_sound_box',
  name: 'Portable Stereo Sound Box',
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
  affordances: ['placeable_floor', 'openable_container', 'audio_player', 'customizable_colorway'],
  sceneTags: ['retro', 'sound_box', 'boombox', 'speaker', 'audio', 'music', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed control deck bay for audio cartridges or glowing status pickups',
    top_stack: 'Top center of closed smoked-glass deck cover for stacking microphones or small props',
    slot_1: 'Right-side auxiliary jack port for audio cables or compact accessory dongles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'studio_obsidian', 'vinyl_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasTopHandle: {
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
      label: 'Classic Silver Boombox',
      values: { colorway: 'classic_silver', accentColor: '', boxWidth: 0.78, hasTopHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Monitor',
      values: { colorway: 'studio_obsidian', accentColor: '', boxWidth: 0.62, hasTopHandle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Street Blaster',
      values: { colorway: 'vinyl_crimson', accentColor: '', boxWidth: 0.98, hasTopHandle: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Midnight Sound Box',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', boxWidth: 0.82, hasTopHandle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desktop Hi-Fi Deck',
      values: { colorway: 'vinyl_crimson', accentColor: '#FF9E2C', boxWidth: 0.90, hasTopHandle: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_cassette_tape',
    'studio_condenser_mic',
    'vinyl_record_crate',
    'wireless_dj_headphones'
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

  const colorway = pick(options.colorway, ['classic_silver', 'studio_obsidian', 'vinyl_crimson'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.62, 0.98, 0.78);
  const hasTopHandle = options.hasTopHandle !== undefined ? Boolean(options.hasTopHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTopHandle, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_silver:  { body: '#B8C4D0', bumper: '#2E333B', metal: '#D4DCE6', brass: '#D4A24C', cone: '#383E48', accent: '#FF9E2C', stopKey: '#C93B4B' },
    studio_obsidian: { body: '#3A414A', bumper: '#23272E', metal: '#8E99A8', brass: '#C99A49', cone: '#2A2F38', accent: '#00E5FF', stopKey: '#FF3B6B' },
    vinyl_crimson:   { body: '#C93B4B', bumper: '#2C2A32', metal: '#DCE2EA', brass: '#E2B354', cone: '#323640', accent: '#FF9E2C', stopKey: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = boxWidth * S;
  const bodyH = 0.36 * S;
  const bodyD = 0.25 * S;
  const footH = 0.026 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;

  const rWoofer = Math.min(0.118 * S, bodyW * 0.165);
  const wooferX = bodyW * 0.5 - rWoofer - 0.036 * S;
  const wooferY = bodyCenterY - 0.012 * S;
  const rTweeter = 0.032 * S;
  const tweeterX = wooferX + rWoofer * 0.56;
  const tweeterY = bodyTopY - 0.056 * S;

  const centerBayW = Math.max(0.18 * S, (wooferX - rWoofer) * 2 - 0.028 * S);
  const vuW = centerBayW;
  const vuH = 0.105 * S;
  const vuD = 0.030 * S;
  const vuRecess = 0.015 * S;
  const vuY = bodyCenterY + 0.068 * S;
  const vuZ = frontZ + 0.008 * S;

  const rDial = 0.026 * S;
  const dialX = centerBayW * 0.30;
  const dialY = bodyCenterY - 0.064 * S;
  const dialZ = frontZ + 0.004 * S;

  const topDeckW = bodyW * 0.44;
  const topDeckD = bodyD * 0.56;
  const topDeckH = 0.036 * S;
  const topDeckRecess = 0.022 * S;
  const topDeckCenterZ = 0.005 * S;
  const topDeckBaseY = bodyTopY - 0.008 * S;
  const topDeckTopY = topDeckBaseY + topDeckH;
  const recessFloorY = topDeckTopY - topDeckRecess;

  const lidW = topDeckW + 0.012 * S;
  const lidD = topDeckD + 0.010 * S;
  const lidThick = 0.018 * S;
  const lidHingeY = topDeckTopY;
  const lidHingeZ = topDeckCenterZ - topDeckD * 0.5;

  const handleSpanHalfX = bodyW * 0.41;
  const handleH = lidD + 0.048 * S;
  const handlePivotY = bodyTopY + 0.016 * S;
  const handlePivotZ = -bodyD * 0.24;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, frontZ, backZ,
    rWoofer, wooferX, wooferY, rTweeter, tweeterX, tweeterY,
    centerBayW, vuW, vuH, vuD, vuRecess, vuY, vuZ,
    rDial, dialX, dialY, dialZ,
    topDeckW, topDeckD, topDeckH, topDeckRecess, topDeckCenterZ, topDeckBaseY, topDeckTopY, recessFloorY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    handleSpanHalfX, handleH, handlePivotY, handlePivotZ,
    hasTopHandle
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const matBody = makeMat('mat_sb_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35, weathering: 'subtle'
  });
  const matBumper = makeMat('mat_sb_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_sb_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_sb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microTexture: true, microKind: 'knurled_grip'
  });
  const matCone = makeMat('mat_sb_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matStopKey = makeMat('mat_sb_stop_key', 'cloth_accent', {
    color: pal.stopKey, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_sb_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_sb_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_sb_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4654';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const drawMeter = (cx, label) => {
      ctx2d.fillStyle = '#202833';
      ctx2d.fillRect(cx - 102, 22, 204, 88);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(cx, 102, 68, Math.PI * 1.15, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.beginPath();
      ctx2d.arc(cx, 102, 68, Math.PI * 1.66, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 102);
      ctx2d.lineTo(cx + 28, 44);
      ctx2d.stroke();
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, cx, 42, 160);
    };
    drawMeter(w * 0.28, 'VU-L dB');
    drawMeter(w * 0.72, 'VU-R dB');

    const barColors = ['#00E5FF', '#00E5FF', '#3FB950', '#3FB950', '#FF9E2C', '#FF9E2C', '#FF3B6B', '#FF3B6B'];
    const barHeights = [26, 42, 52, 38, 48, 34, 24, 18];
    for (let i = 0; i < 8; i++) {
      const bx = 36 + i * 56;
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(bx, h - 22 - barHeights[i] * 0.85, 38, barHeights[i] * 0.85);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO HI-FI · 88.5 FM', w * 0.5, h - 6, w - 40);
  }, {
    width: 512, height: 192, roughness: 0.24, metalness: 0.08,
    transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_sb_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL SB-88 HI-FI', 18, 36, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('AC 220V · DC 12V · 40W RMS', 18, 66, w - 36);
    ctx2d.fillText('OPENPOLY ACOUSTICS LAB', 18, 92, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 104, w - 36, 8);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sb_body) matByName.mat_sb_body.color.set(p.body);
    if (matByName.mat_sb_bumper) matByName.mat_sb_bumper.color.set(p.bumper);
    if (matByName.mat_sb_metal) matByName.mat_sb_metal.color.set(p.metal);
    if (matByName.mat_sb_brass) matByName.mat_sb_brass.color.set(p.brass);
    if (matByName.mat_sb_cone) matByName.mat_sb_cone.color.set(p.cone);
    if (matByName.mat_sb_stop_key) matByName.mat_sb_stop_key.color.set(p.stopKey);
    if (matByName.mat_sb_led) {
      matByName.mat_sb_led.color.set(gHex);
      setDayEmissive(matByName.mat_sb_led, gHex, 0.22);
      setNightEmissive(matByName.mat_sb_led, gHex, 1.45);
    }
    if (matByName.mat_sb_vu_decal) {
      setDayEmissive(matByName.mat_sb_vu_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_sb_vu_decal, gHex, 0.85);
    }
  });

  // 1. Primary Sound Box Chassis & Isolation Feet
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, {
    segments: 3, smoothness: smoothVal, taper: 0.96
  }));
  const bodyMesh = markNamedPart(makeMesh('soundbox_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.008 * S], [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`soundbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBumper);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Chunky Side Rubber Bumpers
  const bumperGeo = makeRoundedBox(0.028 * S, L.bodyH * 0.84, L.bodyD * 0.88, 0.010 * S, { segments: 2, smoothness: 2.3 });
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`soundbox_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matBumper));
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Dual Sculpted Front Woofers & Tweeters (+Z)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [L.rWoofer * 1.04, -0.012 * S], [L.rWoofer * 1.06, 0.008 * S],
    [L.rWoofer * 0.96, 0.020 * S], [L.rWoofer * 0.84, 0.018 * S], [L.rWoofer * 0.78, 0.006 * S],
    [0, 0.006 * S]
  ], 24));
  const coneGeo = makeLatheProfile([
    [0, 0.004 * S], [L.rWoofer * 0.28, 0.006 * S], [L.rWoofer * 0.74, 0.022 * S],
    [L.rWoofer * 0.85, 0.025 * S], [L.rWoofer * 0.88, 0.016 * S], [0, 0.002 * S]
  ], 24);
  const dustCapGeo = makeLatheProfile([
    [0, 0.004 * S], [L.rWoofer * 0.30, 0.004 * S], [L.rWoofer * 0.24, 0.022 * S],
    [L.rWoofer * 0.12, 0.030 * S], [0, 0.032 * S]
  ], 18);
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
  const tweeterRingGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rTweeter, -0.008 * S], [L.rTweeter * 0.95, 0.014 * S],
    [L.rTweeter * 0.62, 0.014 * S], [0, 0.006 * S]
  ], 16);
  const tweeterDomeGeo = new THREE.SphereGeometry(L.rTweeter * 0.56, 12, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wBezel = markNamedPart(makeMesh(`woofer_bezel_${tag}`, bezelGeo, matMetal));
    wBezel.rotation.x = Math.PI / 2;
    wBezel.position.set(sx * L.wooferX, L.wooferY, L.frontZ - 0.002 * S);
    animGroup.add(wBezel);

    const wCone = makeMesh(`woofer_cone_${tag}`, coneGeo, matCone);
    wCone.rotation.x = Math.PI / 2;
    wCone.position.set(sx * L.wooferX, L.wooferY, L.frontZ - 0.002 * S);
    animGroup.add(wCone);

    const wCap = makeMesh(`woofer_cap_${tag}`, dustCapGeo, matBumper);
    wCap.rotation.x = Math.PI / 2;
    wCap.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.002 * S);
    animGroup.add(wCap);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) / 2 + Math.PI / 4;
      const bolt = makeMesh(`woofer_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(
        sx * L.wooferX + Math.cos(ang) * L.rWoofer * 0.94,
        L.wooferY + Math.sin(ang) * L.rWoofer * 0.94,
        L.frontZ + 0.014 * S
      );
      animGroup.add(bolt);
    }

    const tRing = makeMesh(`tweeter_ring_${tag}`, tweeterRingGeo, matMetal);
    tRing.rotation.x = Math.PI / 2;
    tRing.position.set(sx * L.tweeterX, L.tweeterY, L.frontZ - 0.002 * S);
    animGroup.add(tRing);

    const tDome = makeMesh(`tweeter_dome_${tag}`, tweeterDomeGeo, matBrass);
    tDome.position.set(sx * L.tweeterX, L.tweeterY, L.frontZ + 0.008 * S);
    animGroup.add(tDome);
  }
  bezelGeo.dispose(); coneGeo.dispose(); dustCapGeo.dispose();
  boltGeo.dispose(); tweeterRingGeo.dispose(); tweeterDomeGeo.dispose();

  // 3. Central Recessed VU / Equalizer Display (+Z)
  const vuBezelGeo = makeRecessedPanel(L.vuW, L.vuH, L.vuD, 0.012 * S, L.vuRecess, 0.006 * S, { upAxis: '+z' });
  const vuBezel = markNamedPart(makeMesh('vu_display_bezel', vuBezelGeo, matBumper));
  vuBezel.position.set(0, L.vuY, L.vuZ);
  animGroup.add(vuBezel);
  vuBezelGeo.dispose();

  const vuInnerW = L.vuW - 0.028 * S;
  const vuInnerH = L.vuH - 0.028 * S;
  const vuBackGeo = makeRoundedBox(vuInnerW, vuInnerH, 0.006 * S, 0.002 * S, 1, 2.2);
  const vuBackMesh = makeMesh('vu_display_backing', vuBackGeo, matBumper, false);
  vuBackMesh.position.set(0, L.vuY, L.vuZ + L.vuD * 0.5 - L.vuRecess + 0.004 * S);
  animGroup.add(vuBackMesh);
  vuBackGeo.dispose();

  mountSurfaceDecal('vu_screen_decal', vuBackMesh, matVuDecal, [vuInnerW * 0.96, vuInnerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(vuInnerW, vuInnerH, 0.004 * S, 0.0015 * S, 1, 2.2);
  const vuGlass = makeMesh('vu_display_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(0, L.vuY, L.vuZ + L.vuD * 0.5 - 0.003 * S);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  // Front Accent LED Bar beneath VU Meter
  const ledStripGeo = makeRoundedBox(L.vuW * 0.86, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('front_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.vuY - L.vuH * 0.5 - 0.014 * S, L.frontZ + 0.006 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 4. Rotary Volume Dial (Articulated Pivot) & Bass Tone Knob (+Z)
  const dialCollarGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rDial * 1.18, -0.006 * S], [L.rDial * 1.18, 0.008 * S], [0, 0.008 * S]
  ], 18);
  const dialKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.024 * S], [L.rDial * 0.86, 0.030 * S], [0, 0.030 * S]
  ], 18));
  const dialTickGeo = makeRoundedBox(0.005 * S, L.rDial * 0.48, 0.006 * S, 0.0015 * S, 1, 2.2);

  // Left: Articulated Volume Dial
  const volCollar = makeMesh('volume_dial_collar', dialCollarGeo, matLed, false);
  volCollar.rotation.x = Math.PI / 2;
  volCollar.position.set(L.dialX, L.dialY, L.dialZ);
  animGroup.add(volCollar);

  const volPivot = markNamedPart(mountPivotAtLocal('volume_dial_pivot', animGroup, [L.dialX, L.dialY, L.dialZ + 0.006 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const volKnob = makeMesh('volume_dial_knob', dialKnobGeo, matBrass);
  volKnob.rotation.x = Math.PI / 2;
  volPivot.add(volKnob);
  const volTick = makeMesh('volume_dial_tick', dialTickGeo, matStopKey, false);
  volTick.position.set(0, L.rDial * 0.36, 0.029 * S);
  volPivot.add(volTick);

  // Right: Static Bass / EQ Selector Knob
  const bassCollar = makeMesh('bass_dial_collar', dialCollarGeo, matMetal);
  bassCollar.rotation.x = Math.PI / 2;
  bassCollar.position.set(-L.dialX, L.dialY, L.dialZ);
  animGroup.add(bassCollar);
  const bassKnob = makeMesh('bass_dial_knob', dialKnobGeo, matBrass);
  bassKnob.rotation.x = Math.PI / 2;
  bassKnob.position.set(-L.dialX, L.dialY, L.dialZ + 0.006 * S);
  animGroup.add(bassKnob);

  dialCollarGeo.dispose(); dialKnobGeo.dispose(); dialTickGeo.dispose();

  // 5. Top Recessed Control Deck & Articulated Smoked-Glass Cover (lid_pivot)
  const topTrayGeo = makeRecessedPanel(L.topDeckW, L.topDeckH, L.topDeckD, 0.016 * S, L.topDeckRecess, 0.006 * S, { upAxis: '+y' });
  const topTray = markNamedPart(makeMesh('top_control_deck', topTrayGeo, matBumper));
  topTray.position.set(0, L.topDeckBaseY + L.topDeckH * 0.5, L.topDeckCenterZ);
  animGroup.add(topTray);
  topTrayGeo.dispose();

  // 5 Tactile Transport Keys inside Top Recessed Deck
  const keyW = (L.topDeckW - 0.068 * S) / 5;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW * 0.84, 0.014 * S, 0.030 * S, 0.003 * S, 1, 2.4));
  for (let ki = 0; ki < 5; ki++) {
    const kx = -L.topDeckW * 0.5 + 0.034 * S + (ki + 0.5) * keyW;
    const kMat = ki === 4 ? matStopKey : matMetal;
    const keyMesh = makeMesh(`transport_key_${ki + 1}`, keyGeo, kMat);
    keyMesh.position.set(kx, L.recessFloorY + 0.007 * S, L.topDeckCenterZ + L.topDeckD * 0.22);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // 3 Tactile EQ Slider Tracks & Fader Caps inside Top Recessed Deck
  const trackGeo = makeRoundedBox(0.008 * S, 0.004 * S, L.topDeckD * 0.34, 0.0015 * S, 1, 2.2);
  const faderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.013 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const faderOffsets = [-0.012 * S, 0.014 * S, -0.004 * S];
  for (let fi = 0; fi < 3; fi++) {
    const fx = (fi - 1) * (L.topDeckW * 0.24);
    const fz = L.topDeckCenterZ - L.topDeckD * 0.16;
    const track = makeMesh(`eq_track_${fi + 1}`, trackGeo, matCone, false);
    track.position.set(fx, L.recessFloorY + 0.002 * S, fz);
    animGroup.add(track);
    const fader = makeMesh(`eq_fader_${fi + 1}`, faderGeo, matBrass);
    fader.position.set(fx, L.recessFloorY + 0.008 * S, fz + faderOffsets[fi]);
    animGroup.add(fader);
  }
  trackGeo.dispose(); faderGeo.dispose();

  // Articulated Top-Hinged Smoked-Glass Lid (lid_pivot at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.lidW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidFrameGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.016 * S, L.lidThick * 0.62, 0.005 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('deck_lid_frame', lidFrameGeo, matMetal));
  lidFrame.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.lidW - 0.034 * S, 0.006 * S, L.lidD - 0.034 * S, 0.002 * S, 1, 2.2);
  const lidGlass = makeMesh('deck_lid_glass', lidGlassGeo, matGlass, false);
  lidGlass.position.set(0, L.lidThick * 0.52, L.lidD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidLipGeo = makeRoundedBox(0.058 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const lidLip = makeMesh('deck_lid_tab', lidLipGeo, matBrass);
  lidLip.position.set(0, L.lidThick * 0.5, L.lidD + 0.004 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // 6. Optional Chunky Carry Handle (hasTopHandle structure knob — clears full lid sweep arc)
  if (L.hasTopHandle) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const bracket = makeMesh(`handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
      bracket.position.set(sx * L.handleSpanHalfX, L.bodyTopY + 0.012 * S, L.handlePivotZ);
      animGroup.add(bracket);
    }
    bracketGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, L.handlePivotZ], {
      role: 'carry_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-75, 45] }
    }));

    const handlePts = [
      [-L.handleSpanHalfX, 0, 0],
      [-L.handleSpanHalfX, L.handleH * 0.82, 0],
      [-L.handleSpanHalfX * 0.86, L.handleH, 0],
      [L.handleSpanHalfX * 0.86, L.handleH, 0],
      [L.handleSpanHalfX, L.handleH * 0.82, 0],
      [L.handleSpanHalfX, 0, 0]
    ];
    const handleBarGeo = makeTaperedTube(handlePts, 0.014 * S, 24, 10, {
      profile: 'strap', aspect: 1.35, widthHint: [0, 0, 1]
    });
    const handleBar = markNamedPart(makeMesh('carry_handle_bar', handleBarGeo, matMetal));
    handlePivot.add(handleBar);
    handleBarGeo.dispose();

    const gripGeo = makeRoundedBox(L.handleSpanHalfX * 0.84, 0.034 * S, 0.040 * S, 0.010 * S, { segments: 2, smoothness: 2.3 });
    const handleGrip = makeMesh('carry_handle_grip', gripGeo, matBumper);
    handleGrip.position.set(0, L.handleH, 0);
    handlePivot.add(handleGrip);
    gripGeo.dispose();
  }

  // 7. Back-3/4 Polish: Dual Bass-Reflex Ports, Battery Compartment & Spec Decal (-Z)
  const portGeo = makeLatheProfile([
    [0, -0.010 * S], [0.048 * S, -0.010 * S], [0.050 * S, 0.008 * S],
    [0.038 * S, 0.014 * S], [0.032 * S, 0.004 * S], [0, 0.004 * S]
  ], 18);
  for (const sx of [-1, 1]) {
    const port = makeMesh(`rear_bass_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matBumper);
    port.rotation.x = -Math.PI / 2;
    port.position.set(sx * L.wooferX, L.wooferY + 0.018 * S, L.backZ + 0.002 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const battW = L.centerBayW * 1.08;
  const battH = L.bodyH * 0.44;
  const battD = 0.024 * S;
  const battGeo = makeRecessedPanel(battW, battH, battD, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const battBay = markNamedPart(makeMesh('rear_battery_bay', battGeo, matBumper));
  battBay.position.set(0, L.bodyCenterY - 0.056 * S, L.backZ - 0.006 * S);
  animGroup.add(battBay);
  battGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.168 * S, 0.078 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matMetal);
  specPlate.position.set(0, L.bodyCenterY + 0.078 * S, L.backZ - 0.003 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specPlate, matSpecDecal, [0.156 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Hero Asymmetry: Rear-Left Telescoping FM Antenna (+X) & Right-Side Aux Jack Plate (-X)
  const antBaseGeo = new THREE.CylinderGeometry(0.014 * S, 0.018 * S, 0.024 * S, 10);
  const antBase = makeMesh('fm_antenna_base', antBaseGeo, matMetal);
  antBase.position.set(L.bodyW * 0.34, L.bodyTopY + 0.006 * S, L.backZ + 0.042 * S);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antRodGeo = new THREE.CylinderGeometry(0.004 * S, 0.007 * S, 0.28 * S, 8);
  const antRod = markNamedPart(makeMesh('fm_antenna_rod', antRodGeo, matMetal));
  antRod.position.set(L.bodyW * 0.34 + 0.036 * S, L.bodyTopY + 0.145 * S, L.backZ + 0.032 * S);
  antRod.rotation.set(-0.08, 0, -0.26);
  animGroup.add(antRod);
  antRodGeo.dispose();

  const antTipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const antTip = makeMesh('fm_antenna_tip', antTipGeo, matBrass);
  antTip.position.set(L.bodyW * 0.34 + 0.072 * S, L.bodyTopY + 0.280 * S, L.backZ + 0.021 * S);
  animGroup.add(antTip);
  antTipGeo.dispose();

  const auxPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.088 * S, 0.064 * S, 0.004 * S, 1, 2.3));
  const auxPlate = markNamedPart(makeMesh('side_aux_plate', auxPlateGeo, matMetal));
  auxPlate.position.set(-L.bodyW * 0.5 - 0.010 * S, L.bodyCenterY - 0.018 * S, 0);
  animGroup.add(auxPlate);
  auxPlateGeo.dispose();

  const auxJackGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 10);
  const auxJack = makeMesh('side_aux_jack', auxJackGeo, matBrass);
  auxJack.rotation.z = Math.PI / 2;
  auxJack.position.set(-L.bodyW * 0.5 - 0.018 * S, L.bodyCenterY - 0.018 * S, 0.014 * S);
  animGroup.add(auxJack);
  auxJackGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.recessFloorY + 0.012 * S, L.topDeckCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.024 * S, L.bodyCenterY - 0.018 * S, 0.014 * S], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_soundbox_body',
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