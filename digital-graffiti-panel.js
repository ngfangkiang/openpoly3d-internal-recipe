// Asset: digital_graffiti_panel | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'digital_graffiti_panel',
  name: 'Digital Graffiti Panel',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'emissive_night_mode', 'customizable_colorway'],
  sceneTags: ['signage', 'billboard', 'graffiti', 'cyberpunk', 'street', 'neon', 'digital', 'panel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top frame rail mount for rooftop beacons, antennas, or status props',
    slot_1: 'Front lower magnetic tray slot for digital spray canisters or holo-stylus pickups',
    slot_2: 'Side stanchion clamp mount for small urban signage or status tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_street',
      options: ['neon_street', 'cyber_amber', 'acid_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.05
    },
    hasSprayDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopRig: {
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
      label: 'Neon Street Panel',
      values: { colorway: 'neon_street', accentColor: '', panelWidth: 1.65, hasSprayDock: true, hasTopRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Frame',
      values: { colorway: 'cyber_amber', accentColor: '', panelWidth: 1.20, hasSprayDock: false, hasTopRig: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Arcade Mural Wall',
      values: { colorway: 'acid_arcade', accentColor: '', panelWidth: 2.20, hasSprayDock: true, hasTopRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Tagging',
      values: { colorway: 'neon_street', accentColor: '#00E5FF', panelWidth: 1.75, hasSprayDock: true, hasTopRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Floodlight Board',
      values: { colorway: 'cyber_amber', accentColor: '#FF3B6B', panelWidth: 1.90, hasSprayDock: false, hasTopRig: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'neon_spray_can',
    'street_power_junction',
    'cyber_alley_bollard',
    'holo_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_street', 'cyber_amber', 'acid_arcade'], 'neon_street');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 1.20, 2.20, 1.65);
  const hasSprayDock = options.hasSprayDock !== undefined ? Boolean(options.hasSprayDock) : true;
  const hasTopRig = options.hasTopRig !== undefined ? Boolean(options.hasTopRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasSprayDock, hasTopRig, nightMode, scale: scaleVal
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
    neon_street: {
      frame: '#3A414A', secondary: '#525964', concrete: '#7A828E', rubber: '#2E333B',
      metal: '#B8C4D0', trim: '#D4A24C', led: '#00E5FF', ledAlt: '#FF3B6B'
    },
    cyber_amber: {
      frame: '#2E333B', secondary: '#5A4A3D', concrete: '#7D7B76', rubber: '#242830',
      metal: '#A6B3C2', trim: '#E6A532', led: '#FF9E2C', ledAlt: '#00E5FF'
    },
    acid_arcade: {
      frame: '#33384D', secondary: '#4D5573', concrete: '#737B88', rubber: '#282C38',
      metal: '#C4CFD9', trim: '#56A846', led: '#FF3B6B', ledAlt: '#7CFF4F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_street;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const panelW = panelWidth * S;
  const panelH = 1.26 * S;
  const panelD = 0.22 * S;
  const plinthH = 0.11 * S;
  const plinthW = 0.34 * S;
  const plinthD = 0.56 * S;
  const legH = 0.78 * S;
  const legW = 0.088 * S;
  const footSpanX = panelW * 0.41;
  const panelBotY = plinthH + legH;
  const panelCenterY = panelBotY + panelH * 0.5;
  const panelTopY = panelBotY + panelH;
  const bezelW = 0.085 * S;
  const recessDepth = 0.056 * S;
  const screenW = panelW - bezelW * 2 - 0.016 * S;
  const screenH = panelH - bezelW * 2 - 0.016 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, panelW, panelH, panelD, plinthH, plinthW, plinthD,
    legH, legW, footSpanX, panelBotY, panelCenterY, panelTopY,
    bezelW, recessDepth, screenW, screenH, smooth
  });

  const matFrame = makeMat('mat_panel_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
  });
  const matSecondary = makeMat('mat_panel_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.54, metalness: 0.12, microKind: 'carbon_weave'
  });
  const matConcrete = makeMat('mat_panel_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matRubber = makeMat('mat_panel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_panel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matTrim = makeMat('mat_panel_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_panel_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matLed = makeMat('mat_panel_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedAlt = makeMat('mat_panel_led_alt', 'emissive_core', {
    color: pal.ledAlt, roughness: 0.14, metalness: 0.10,
    emissive: pal.ledAlt, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: pal.ledAlt, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.ledAlt, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_graffiti_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.12)';
    ctx2d.lineWidth = 1;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    const grad = ctx2d.createRadialGradient(w * 0.45, h * 0.52, 20, w * 0.45, h * 0.52, w * 0.44);
    grad.addColorStop(0, 'rgba(255, 59, 107, 0.42)');
    grad.addColorStop(0.55, 'rgba(0, 229, 255, 0.22)');
    grad.addColorStop(1, 'rgba(20, 25, 35, 0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.ledAlt;
    for (const [sx, sy, sr] of [[96, 118, 18], [412, 92, 14], [388, 286, 20], [134, 294, 12], [268, 72, 9]]) {
      ctx2d.beginPath(); ctx2d.arc(sx, sy, sr, 0, Math.PI * 2); ctx2d.fill();
    }
    ctx2d.fillStyle = ledHex;
    for (const [sx, sy, sr] of [[126, 94, 11], [434, 142, 16], [102, 248, 15], [344, 304, 10]]) {
      ctx2d.beginPath(); ctx2d.arc(sx, sy, sr, 0, Math.PI * 2); ctx2d.fill();
    }

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, 96);
    ctx2d.lineTo(w * 0.39, 54);
    ctx2d.lineTo(w * 0.45, 76);
    ctx2d.lineTo(w * 0.50, 44);
    ctx2d.lineTo(w * 0.55, 76);
    ctx2d.lineTo(w * 0.61, 54);
    ctx2d.lineTo(w * 0.64, 96);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.54);
    ctx2d.rotate(-0.07);
    ctx2d.font = '900 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#0D1117';
    ctx2d.strokeText('NEO//TAG', 0, 0, w - 72);
    ctx2d.lineWidth = 6;
    ctx2d.strokeStyle = pal.ledAlt;
    ctx2d.strokeText('NEO//TAG', 4, 4, w - 72);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillText('NEO//TAG', 0, 0, w - 72);
    ctx2d.restore();

    ctx2d.fillStyle = ledHex;
    for (const [dx, dy, dh] of [[148, 224, 52], [218, 232, 68], [326, 218, 44], [386, 226, 36]]) {
      ctx2d.fillRect(dx, dy, 7, dh);
      ctx2d.beginPath(); ctx2d.arc(dx + 3.5, dy + dh, 4.5, 0, Math.PI * 2); ctx2d.fill();
    }

    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = '#0F141D';
    ctx2d.fillRect(22, h - 54, w - 44, 32);
    ctx2d.font = '700 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillText('REC ● LIVE CANVAS', 36, h - 38, 210);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillText('SPRAY-OS v4.2', w - 36, h - 38, 180);
  }, {
    width: 512, height: 384, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.78 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
  });

  const matBackStencil = makeCanvasDecal('mat_panel_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A532';
    for (let x = -h; x < w + h; x += 26) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 12, 0);
      ctx2d.lineTo(x + 12 - 18, 22); ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = '700 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-09 // 48V DC', w * 0.5, h * 0.54, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '700 14px monospace';
    ctx2d.fillText('AUTHORIZED TECH ONLY', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_street;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_panel_frame) matByName.mat_panel_frame.color.set(p.frame);
    if (matByName.mat_panel_secondary) matByName.mat_panel_secondary.color.set(p.secondary);
    if (matByName.mat_panel_concrete) matByName.mat_panel_concrete.color.set(p.concrete);
    if (matByName.mat_panel_rubber) matByName.mat_panel_rubber.color.set(p.rubber);
    if (matByName.mat_panel_metal) matByName.mat_panel_metal.color.set(p.metal);
    if (matByName.mat_panel_trim) matByName.mat_panel_trim.color.set(p.trim);
    if (matByName.mat_panel_led) {
      matByName.mat_panel_led.color.set(lHex);
      setDayEmissive(matByName.mat_panel_led, lHex, 0.22);
      setNightEmissive(matByName.mat_panel_led, lHex, 1.45);
    }
    if (matByName.mat_panel_led_alt) {
      matByName.mat_panel_led_alt.color.set(p.ledAlt);
      setDayEmissive(matByName.mat_panel_led_alt, p.ledAlt, 0.18);
      setNightEmissive(matByName.mat_panel_led_alt, p.ledAlt, 1.25);
    }
    if (matByName.mat_graffiti_screen) {
      setDayEmissive(matByName.mat_graffiti_screen, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_graffiti_screen, '#FFFFFF', 0.78);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.90));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.9, 0.028 * S, L.legW * 2.2, 0.008 * S, 1, 2.5));
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.10 * S, L.legW * 1.15, 0.020 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.38, 0.075 * S, L.legW * 1.52, 0.012 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.footSpanX;

    const plinth = markNamedPart(makeMesh(`panel_plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const flange = makeMesh(`panel_flange_${tag}`, flangeGeo, matMetal);
    flange.position.set(px, L.plinthH + 0.010 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`panel_base_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matTrim);
        bolt.position.set(px + bx * L.legW * 0.65, L.plinthH + 0.026 * S, bz * L.legW * 0.78);
        animGroup.add(bolt);
      }
    }

    const col = markNamedPart(makeMesh(`panel_stanchion_${tag}`, colGeo, matMetal));
    col.position.set(px, L.plinthH + L.legH * 0.5 + 0.03 * S, 0);
    animGroup.add(col);

    const collar = makeMesh(`panel_stanchion_collar_${tag}`, collarGeo, matSecondary);
    collar.position.set(px, L.panelBotY - 0.018 * S, 0);
    animGroup.add(collar);

    makeStrutBetween(
      `panel_brace_f_${tag}`,
      [px, L.plinthH * 0.78, L.plinthD * 0.34],
      [px, L.plinthH + L.legH * 0.42, L.legW * 0.35],
      [0.018 * S, 0.015 * S], matMetal, { embed: 0.018 * S, parent: animGroup }
    );
    makeStrutBetween(
      `panel_brace_b_${tag}`,
      [px, L.plinthH * 0.78, -L.plinthD * 0.34],
      [px, L.plinthH + L.legH * 0.42, -L.legW * 0.35],
      [0.018 * S, 0.015 * S], matMetal, { embed: 0.018 * S, parent: animGroup }
    );
  }
  plinthGeo.dispose(); flangeGeo.dispose(); colGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footSpanX * 2.0, 0.068 * S, 0.064 * S, 0.014 * S, 2, L.smooth));
  const crossBar = markNamedPart(makeMesh('panel_lower_crossbar', crossBarGeo, matSecondary));
  crossBar.position.set(0, L.plinthH + L.legH * 0.52, 0);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, L.bezelW, L.recessDepth, 0.020 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('panel_body', bodyGeo, matFrame));
  bodyMesh.position.set(0, L.panelCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const backingGeo = makeRoundedBox(L.screenW, L.screenH, 0.018 * S, 0.004 * S, 1, 2.5);
  const backingMesh = makeMesh('panel_screen_backing', backingGeo, matRubber, false);
  backingMesh.position.set(0, L.panelCenterY, L.panelD * 0.5 - L.recessDepth + 0.010 * S);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  mountSurfaceDecal('panel_graffiti_display', backingMesh, matScreenDecal, [L.screenW * 0.985, L.screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.006 * S, L.screenH + 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('panel_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.panelCenterY, L.panelD * 0.5 - 0.016 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, L.panelD + 0.032 * S, 0.022 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`panel_corner_bumper_${cTag}`, bumperGeo, matSecondary);
      bumper.position.set(
        sx * (L.panelW * 0.5 - 0.032 * S),
        L.panelCenterY + sy * (L.panelH * 0.5 - 0.032 * S),
        0
      );
      animGroup.add(bumper);

      const rivet = makeMesh(`panel_corner_rivet_${cTag}`, rivetGeo, matTrim);
      rivet.position.set(
        sx * (L.panelW * 0.5 - 0.028 * S),
        L.panelCenterY + sy * (L.panelH * 0.5 - 0.028 * S),
        L.panelD * 0.5 + 0.018 * S
      );
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose(); rivetGeo.dispose();

  const sideLedGeo = makeRoundedBox(0.022 * S, L.panelH * 0.56, 0.036 * S, 0.008 * S, 1, 2.5);
  const handleBarGeo = makeTaperedTube(
    [[0, -0.18 * S, 0], [0.068 * S, -0.14 * S, 0], [0.068 * S, 0.14 * S, 0], [0, 0.18 * S, 0]],
    0.016 * S, 10, 8
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideLed = makeMesh(`panel_side_led_${tag}`, sideLedGeo, matLed, false);
    sideLed.position.set(sx * (L.panelW * 0.5 + 0.008 * S), L.panelCenterY, 0.035 * S);
    animGroup.add(sideLed);

    const handle = makeMesh(`panel_side_handle_${tag}`, handleBarGeo, matMetal);
    handle.position.set(sx * (L.panelW * 0.5 - 0.010 * S), L.panelCenterY, -0.025 * S);
    if (sx < 0) handle.rotation.y = Math.PI;
    animGroup.add(handle);
  }
  sideLedGeo.dispose(); handleBarGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW - 0.24 * S, 0.044 * S, L.panelD - 0.045 * S, 0.012 * S, 2, L.smooth));
  const topRail = markNamedPart(makeMesh('panel_top_rail', topRailGeo, matSecondary));
  topRail.position.set(0, L.panelTopY + 0.014 * S, 0);
  animGroup.add(topRail);
  topRailGeo.dispose();

  const backBoxW = Math.min(L.panelW * 0.48, 0.84 * S);
  const backBoxH = L.panelH * 0.52;
  const backBoxD = 0.11 * S;
  const backBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(backBoxW, backBoxH, backBoxD, 0.018 * S, 2, L.smooth));
  const backBox = markNamedPart(makeMesh('panel_back_service_box', backBoxGeo, matSecondary));
  backBox.position.set(0, L.panelCenterY - 0.04 * S, -L.panelD * 0.5 - backBoxD * 0.5 + 0.018 * S);
  animGroup.add(backBox);
  backBoxGeo.dispose();

  mountSurfaceDecal('panel_back_hazard_decal', backBox, matBackStencil, [backBoxW * 0.72, backBoxH * 0.42], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const finGeo = makeRoundedBox(0.020 * S, backBoxH * 0.76, 0.052 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let fi = 0; fi < 3; fi++) {
      const fin = makeMesh(`panel_heatsink_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matMetal);
      fin.position.set(
        sx * (backBoxW * 0.5 + 0.055 * S + fi * 0.046 * S),
        L.panelCenterY - 0.04 * S,
        -L.panelD * 0.5 - 0.018 * S
      );
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  const cablePts = [
    [-backBoxW * 0.28, L.panelCenterY - backBoxH * 0.48, -L.panelD * 0.5 - 0.035 * S],
    [-backBoxW * 0.46, L.panelBotY - 0.10 * S, -L.panelD * 0.5 - 0.07 * S],
    [-L.footSpanX + 0.02 * S, L.plinthH + L.legH * 0.52, -0.055 * S],
    [-L.footSpanX, L.plinthH + L.legH * 0.30, -0.015 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.020 * S, 14, 8);
  const cableMesh = markNamedPart(makeMesh('panel_power_conduit', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  if (hasSprayDock) {
    const trayW = L.panelW * 0.64;
    const trayD = 0.17 * S;
    const trayH = 0.038 * S;
    const trayY = L.panelBotY - 0.035 * S;
    const trayZ = L.panelD * 0.5 + trayD * 0.5 - 0.012 * S;

    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, trayH, trayD, 0.012 * S, 2, L.smooth));
    const trayMesh = markNamedPart(makeMesh('panel_spray_dock_tray', trayGeo, matSecondary));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const lipGeo = makeRoundedBox(trayW - 0.02 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5);
    const lipMesh = makeMesh('panel_spray_dock_lip', lipGeo, matTrim);
    lipMesh.position.set(0, trayY + 0.024 * S, trayZ + trayD * 0.5 - 0.012 * S);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `panel_tray_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * trayW * 0.36, trayY - 0.005 * S, trayZ + 0.02 * S],
        [sx * trayW * 0.36, L.plinthH + L.legH * 0.52, 0.01 * S],
        [0.015 * S, 0.015 * S], matMetal, { embed: 0.015 * S, parent: animGroup }
      );
    }

    const rCan = 0.032 * S;
    const canH = 0.165 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.92, 0], [rCan, 0.010 * S],
      [rCan, canH * 0.72], [rCan * 0.72, canH * 0.88],
      [rCan * 0.52, canH * 0.90], [rCan * 0.52, canH], [0, canH]
    ], 14);
    const capGeo = makeLatheProfile([
      [0, 0], [rCan * 0.44, 0], [rCan * 0.44, 0.026 * S], [rCan * 0.36, 0.032 * S], [0, 0.032 * S]
    ], 10);

    const canConfigs = [
      { id: 1, x: -trayW * 0.30, capMat: matLed },
      { id: 2, x: -trayW * 0.16, capMat: matLedAlt },
      { id: 3, x: -trayW * 0.02, capMat: matTrim }
    ];
    for (const c of canConfigs) {
      const canMesh = makeMesh(`panel_spray_can_${c.id}`, canGeo, matMetal);
      const tiltZ = (rand() - 0.5) * 0.07;
      canMesh.position.set(c.x, trayY + trayH * 0.5 - 0.004 * S, trayZ - 0.006 * S);
      canMesh.rotation.z = tiltZ;
      animGroup.add(canMesh);

      const capMesh = makeMesh(`panel_spray_cap_${c.id}`, capGeo, c.capMat, false);
      capMesh.position.set(0, canH - 0.002 * S, 0);
      canMesh.add(capMesh);
    }
    canGeo.dispose(); capGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.11 * S, 0.009 * S, 1, 2.5));
    const padMesh = markNamedPart(makeMesh('panel_color_keypad', padGeo, matFrame));
    padMesh.position.set(trayW * 0.28, trayY + trayH * 0.5 + 0.010 * S, trayZ - 0.008 * S);
    padMesh.rotation.x = 0.22;
    animGroup.add(padMesh);
    padGeo.dispose();

    const btnGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (const [bi, bx, bMat] of [[1, -0.056, matLed], [2, 0, matLedAlt], [3, 0.056, matTrim]]) {
      const btn = makeMesh(`panel_keypad_btn_${bi}`, btnGeo, bMat, false);
      btn.position.set(bx * S, 0.018 * S, 0);
      padMesh.add(btn);
    }
    btnGeo.dispose();
  }

  if (hasTopRig) {
    const hoodW = L.panelW * 0.72;
    const hoodD = 0.28 * S;
    const hoodY = L.panelTopY + 0.16 * S;
    const hoodZ = L.panelD * 0.5 + 0.14 * S;

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.044 * S, hoodD, 0.014 * S, 2, L.smooth));
    const hoodMesh = markNamedPart(makeMesh('panel_top_flood_hood', hoodGeo, matFrame));
    hoodMesh.position.set(0, hoodY, hoodZ);
    hoodMesh.rotation.x = 0.16;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const lampGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.044 * S, 0.030 * S],
      [0.064 * S, 0.088 * S], [0.058 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const lensGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.012 * S, 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * hoodW * 0.34;

      makeStrutBetween(
        `panel_hood_arm_${tag}`,
        [lx, L.panelTopY + 0.02 * S, 0.01 * S],
        [lx, hoodY - 0.005 * S, hoodZ - 0.02 * S],
        [0.018 * S, 0.016 * S], matMetal, { embed: 0.018 * S, parent: animGroup }
      );

      const lamp = makeMesh(`panel_flood_lamp_${tag}`, lampGeo, matSecondary);
      lamp.position.set(lx, hoodY - 0.022 * S, hoodZ + 0.025 * S);
      lamp.rotation.x = Math.PI + 0.38;
      animGroup.add(lamp);

      const lens = makeMesh(`panel_flood_lens_${tag}`, lensGeo, matLed, false);
      lens.position.set(0, 0.092 * S, 0);
      lamp.add(lens);
    }
    lampGeo.dispose(); lensGeo.dispose();

    const antX = L.panelW * 0.40;
    const antBaseGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.042 * S, 0.045 * S], [0.026 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const antBase = markNamedPart(makeMesh('panel_antenna_base', antBaseGeo, matSecondary));
    antBase.position.set(antX, L.panelTopY + 0.024 * S, -0.02 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const mastGeo = makeTaperedTube(
      [[antX, L.panelTopY + 0.08 * S, -0.02 * S], [antX + 0.02 * S, L.panelTopY + 0.44 * S, -0.03 * S]],
      [0.016 * S, 0.009 * S], 6, 8
    );
    const mastMesh = makeMesh('panel_antenna_mast', mastGeo, matMetal);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [antX + 0.02 * S, L.panelTopY + 0.46 * S, -0.03 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.01, bobHz: 0.9 }
    }));
    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const beaconMesh = makeMesh('panel_signal_beacon', beaconGeo, matLedAlt, false);
    corePivot.add(beaconMesh);
    beaconGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.panelTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.panelBotY - 0.012 * S, L.panelD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.footSpanX - L.legW * 0.55, L.plinthH + L.legH * 0.65, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_panel_body',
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