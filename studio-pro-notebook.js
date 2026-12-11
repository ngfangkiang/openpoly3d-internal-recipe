// Asset: studio_pro_notebook | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Clamshell Studio Pro Notebook with articulated 125-deg hinge, backlit keyboard, 512px display UI, and optional USB-C dock & stylus.
export const meta = {
  id: 'studio_pro_notebook',
  name: 'Studio Pro Notebook',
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
  affordances: ['placeable_tabletop', 'openable_clamshell', 'interactive_display', 'customizable_colorway'],
  sceneTags: ['notebook', 'laptop', 'computer', 'office', 'tech', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of keyboard deck for status holograms or small desk props',
    top_stack: 'Outer center of lid when closed for stacking notebooks, tablets, or stickers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_aluminum',
      options: ['silver_aluminum', 'midnight_slate', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasDockAndStylus: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.78,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Studio Pro',
      values: { colorway: 'silver_aluminum', accentColor: '', widthSpan: 0.48, hasDockAndStylus: true, openAmount: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Ultrabook',
      values: { colorway: 'midnight_slate', accentColor: '', widthSpan: 0.38, hasDockAndStylus: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Creator Rig',
      values: { colorway: 'silver_aluminum', accentColor: '#FF9E2C', widthSpan: 0.60, hasDockAndStylus: true, openAmount: 0.92, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Dev Mode',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', widthSpan: 0.50, hasDockAndStylus: true, openAmount: 0.82, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Beige Portable',
      values: { colorway: 'retro_beige', accentColor: '#FF3B6B', widthSpan: 0.52, hasDockAndStylus: false, openAmount: 0.68, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_wireless_mouse',
    'mechanical_studio_keyboard',
    'desk_coffee_mug',
    'portable_ssd_drive'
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

  const colorway = pick(options.colorway, ['silver_aluminum', 'midnight_slate', 'retro_beige'], 'silver_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.38, 0.60, 0.48);
  const hasDockAndStylus = options.hasDockAndStylus !== undefined ? Boolean(options.hasDockAndStylus) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasDockAndStylus, openAmount, nightMode, scale: scaleVal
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
    silver_aluminum: { body: '#C6CED8', trim: '#3B424D', keys: '#2E343D', rubber: '#262A30', trackpad: '#AEB7C2', glow: '#00E5FF', screenBg: '#121826', uiAccent: '#38BDF8' },
    midnight_slate:  { body: '#343C4A', trim: '#1F242D', keys: '#1D2129', rubber: '#181B20', trackpad: '#2A313D', glow: '#00E5FF', screenBg: '#0D111C', uiAccent: '#22D3EE' },
    retro_beige:     { body: '#DED3BE', trim: '#6B6254', keys: '#C5B8A0', rubber: '#3D3730', trackpad: '#B8AC96', glow: '#FF9E2C', screenBg: '#1B241E', uiAccent: '#4ADE80' }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = widthSpan * S;
  const baseD = baseW * 0.68;
  const baseH = 0.026 * S;
  const footH = 0.008 * S;
  const lidThick = 0.015 * S;
  const lidD = baseD - 0.010 * S;
  const rFoot = 0.018 * S;
  const rHinge = 0.009 * S;
  const rStylus = 0.0075 * S;
  const rCable = 0.0042 * S;
  const rLens = 0.0055 * S;
  const deckTopY = footH + baseH;
  const lidHingeY = deckTopY + 0.003 * S;
  const lidHingeZ = -baseD * 0.5 + 0.012 * S;
  const dockW = 0.056 * S;
  const dockH = 0.020 * S;
  const dockD = 0.145 * S;
  const dockX = baseW * 0.5 + dockW * 0.5 + 0.048 * S;
  const trayW = 0.032 * S;
  const trayH = 0.010 * S;
  const trayD = 0.215 * S;
  const trayX = -(baseW * 0.5 + trayW * 0.5 + 0.044 * S);
  const smooth = clamp(roleProfile?.smoothness, 2.35, 2.65, 2.55);

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, lidThick, lidD,
    rFoot, rHinge, rStylus, rCable, rLens,
    deckTopY, lidHingeY, lidHingeZ,
    dockW, dockH, dockD, dockX,
    trayW, trayH, trayD, trayX,
    smooth
  });

  const matBody = makeMat('mat_nb_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_nb_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeys = makeMat('mat_nb_keys', 'secondary_trim', {
    color: pal.keys, roughness: 0.74, metalness: 0.04
  });
  const matRubber = makeMat('mat_nb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTrackpad = makeMat('mat_nb_trackpad', 'secondary_trim', {
    color: pal.trackpad, roughness: 0.18, metalness: 0.16, hdrMetalness: 0.35
  });
  const matGlass = makeMat('mat_nb_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12
  });
  const matGlow = makeMat('mat_nb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_nb_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, 28);
    for (const [ci, cx, col] of [[0, 18, '#EF4444'], [1, 34, '#F59E0B'], [2, 50, '#22C55E']]) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, 14, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('STUDIO PRO // 3D WORKSPACE', 74, 18, w - 120);

    ctx2d.fillStyle = '#162033';
    ctx2d.fillRect(14, 40, 152, h - 88);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, 40, 152, h - 88);

    const codeCols = [pal.uiAccent, '#94A3B8', '#F59E0B', '#A78BFA', '#34D399', '#94A3B8', pal.uiAccent];
    for (let i = 0; i < 7; i++) {
      ctx2d.fillStyle = codeCols[i];
      ctx2d.fillRect(26 + (i % 2) * 14, 56 + i * 22, 74 + (i % 3) * 18, 9);
    }

    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(180, 40, w - 194, h - 88);
    ctx2d.strokeStyle = pal.uiAccent;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(180, 40, w - 194, h - 88);

    const vx = 180 + (w - 194) * 0.5;
    const vy = 40 + (h - 88) * 0.5;
    ctx2d.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx2d.lineWidth = 1.5;
    for (let gx = -3; gx <= 3; gx++) {
      ctx2d.beginPath();
      ctx2d.moveTo(vx + gx * 34, vy + 76);
      ctx2d.lineTo(vx + gx * 18, vy - 56);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = pal.uiAccent;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(vx, vy - 56);
    ctx2d.lineTo(vx + 54, vy - 24);
    ctx2d.lineTo(vx + 54, vy + 36);
    ctx2d.lineTo(vx, vy + 66);
    ctx2d.lineTo(vx - 54, vy + 36);
    ctx2d.lineTo(vx - 54, vy - 24);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(vx, vy - 56);
    ctx2d.lineTo(vx, vy + 6);
    ctx2d.lineTo(vx + 54, vy - 24);
    ctx2d.moveTo(vx, vy + 6);
    ctx2d.lineTo(vx - 54, vy - 24);
    ctx2d.moveTo(vx, vy + 6);
    ctx2d.lineTo(vx, vy + 66);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(30, 41, 59, 0.92)';
    ctx2d.fillRect(w * 0.5 - 120, h - 38, 240, 28);
    const dockCols = ['#38BDF8', '#34D399', '#F59E0B', '#F472B6', '#A78BFA', '#60A5FA'];
    for (let di = 0; di < dockCols.length; di++) {
      ctx2d.fillStyle = dockCols[di];
      ctx2d.fillRect(w * 0.5 - 104 + di * 36, h - 32, 22, 16);
    }
  }, {
    width: 512, height: 320, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.34,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matLidDecal = makeCanvasDecal('mat_nb_lid_logo', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2E8F0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.uiAccent;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.lineTo(w * 0.28, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.20, metalness: 0.35, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_aluminum;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nb_body) matByName.mat_nb_body.color.set(p.body);
    if (matByName.mat_nb_trim) matByName.mat_nb_trim.color.set(p.trim);
    if (matByName.mat_nb_keys) matByName.mat_nb_keys.color.set(p.keys);
    if (matByName.mat_nb_rubber) matByName.mat_nb_rubber.color.set(p.rubber);
    if (matByName.mat_nb_trackpad) matByName.mat_nb_trackpad.color.set(p.trackpad);
    if (matByName.mat_nb_glow) {
      matByName.mat_nb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_nb_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_nb_glow, gHex, 1.45);
    }
    if (matByName.mat_nb_screen_ui) {
      setDayEmissive(matByName.mat_nb_screen_ui, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_nb_screen_ui, '#FFFFFF', 1.05);
    }
  });

  // 1. Primary Unibody Base Chassis & Rubber Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.009 * S, {
    segments: 2, smoothness: L.smooth, taper: 1.03, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('notebook_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.85, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`notebook_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear cooling exhaust & louvers (-Z back_34 detail)
  const ventGeo = makeRecessedPanel(L.baseW * 0.56, L.baseH * 0.52, 0.012 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
  const ventMesh = markNamedPart(makeMesh('notebook_rear_vent', ventGeo, matTrim));
  ventMesh.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.001 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.50, 0.0028 * S, 0.006 * S, 0.001 * S, 1, 2.5);
  for (const [vi, vy] of [[1, -0.0036 * S], [2, 0], [3, 0.0036 * S]]) {
    const fin = makeMesh(`notebook_vent_fin_${vi}`, louverGeo, matRubber);
    fin.position.set(0, L.footH + L.baseH * 0.5 + vy, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(fin);
  }
  louverGeo.dispose();

  // Side I/O ports (+X / -X) & Front thumb notch (+Z)
  const portGeo = makeRoundedBox(0.008 * S, 0.007 * S, 0.016 * S, 0.002 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    for (const [pi, pz] of [[1, -0.045 * S], [2, -0.012 * S]]) {
      const port = makeMesh(`notebook_port_${side}_${pi}`, portGeo, matTrim);
      port.position.set(sx * (L.baseW * 0.5 + 0.001 * S), L.footH + L.baseH * 0.52, pz);
      animGroup.add(port);
    }
  }
  portGeo.dispose();

  const notchGeo = makeRoundedBox(0.072 * S, 0.007 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const thumbNotch = makeMesh('notebook_thumb_notch', notchGeo, matTrim);
  thumbNotch.position.set(0, L.deckTopY - 0.003 * S, L.baseD * 0.5 + 0.001 * S);
  animGroup.add(thumbNotch);
  notchGeo.dispose();

  const powerLed = makeMesh('notebook_power_led', new THREE.SphereGeometry(0.0036 * S, 8, 6), matGlow, false);
  powerLed.position.set(L.baseW * 0.36, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(powerLed);

  // 2. Recessed Keyboard Deck, Backlight, Key Rows, Speakers & Trackpad
  const kbdW = L.baseW * 0.76;
  const kbdD = L.baseD * 0.48;
  const kbdZ = -L.baseD * 0.09;
  const kbdWellH = 0.008 * S;
  const kbdWellGeo = makeRecessedPanel(kbdW, kbdWellH, kbdD, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const kbdWell = markNamedPart(makeMesh('notebook_kbd_well', kbdWellGeo, matTrim));
  kbdWell.position.set(0, L.deckTopY + kbdWellH * 0.30, kbdZ);
  animGroup.add(kbdWell);
  kbdWellGeo.dispose();

  const kbdGlowGeo = makeRoundedBox(kbdW - 0.022 * S, 0.0024 * S, kbdD - 0.022 * S, 0.001 * S, 1, 2.5);
  const kbdGlow = makeMesh('notebook_kbd_backlight', kbdGlowGeo, matGlow, false);
  kbdGlow.position.set(0, L.deckTopY + 0.0025 * S, kbdZ);
  animGroup.add(kbdGlow);
  kbdGlowGeo.dispose();

  const rowW = kbdW - 0.030 * S;
  const keyRowD = (kbdD - 0.038 * S) / 5.4;
  const rowGeo = makeRoundedBox(rowW, 0.0052 * S, keyRowD * 0.82, 0.0018 * S, 1, 2.6);
  for (let ri = 0; ri < 4; ri++) {
    const rz = kbdZ - kbdD * 0.36 + ri * (keyRowD * 1.06);
    const row = makeMesh(`notebook_key_row_${ri + 1}`, rowGeo, matKeys);
    row.position.set(0, L.deckTopY + 0.0058 * S, rz);
    animGroup.add(row);
  }
  rowGeo.dispose();

  const botZ = kbdZ - kbdD * 0.36 + 4 * (keyRowD * 1.06);
  const spaceMesh = makeMesh('notebook_key_space', makeRoundedBox(rowW * 0.42, 0.0054 * S, keyRowD * 0.82, 0.0018 * S, 1, 2.6), matKeys);
  spaceMesh.position.set(-rowW * 0.03, L.deckTopY + 0.0058 * S, botZ);
  const modL = makeMesh('notebook_key_mod_l', makeRoundedBox(rowW * 0.24, 0.0052 * S, keyRowD * 0.82, 0.0018 * S, 1, 2.6), matKeys);
  modL.position.set(-rowW * 0.38, L.deckTopY + 0.0058 * S, botZ);
  const modR = makeMesh('notebook_key_mod_r', makeRoundedBox(rowW * 0.28, 0.0052 * S, keyRowD * 0.82, 0.0018 * S, 1, 2.6), matKeys);
  modR.position.set(rowW * 0.35, L.deckTopY + 0.0058 * S, botZ);
  animGroup.add(spaceMesh, modL, modR);

  const spkGeo = makeRoundedBox(L.baseW * 0.075, 0.003 * S, kbdD * 0.92, 0.0015 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const spk = makeMesh(`notebook_speaker_${sx > 0 ? 'l' : 'r'}`, spkGeo, matTrim);
    spk.position.set(sx * (kbdW * 0.5 + L.baseW * 0.058), L.deckTopY + 0.0012 * S, kbdZ);
    animGroup.add(spk);
  }
  spkGeo.dispose();

  const tpW = L.baseW * 0.34;
  const tpD = L.baseD * 0.28;
  const tpZ = L.baseD * 0.30;
  const tpTrim = makeMesh('notebook_trackpad_trim', makeRoundedBox(tpW + 0.008 * S, 0.003 * S, tpD + 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
  tpTrim.position.set(0, L.deckTopY + 0.0008 * S, tpZ);
  const tpGlass = markNamedPart(makeMesh('notebook_trackpad', makeRoundedBox(tpW, 0.0036 * S, tpD, 0.002 * S, 1, 2.5), matTrackpad));
  tpGlass.position.set(0, L.deckTopY + 0.0028 * S, tpZ);
  animGroup.add(tpTrim, tpGlass);

  // 3. Articulated Clamshell Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.02, 0, 0] });

  const hingeBarrelGeo = makeLatheProfile([[0, -L.baseW * 0.34], [L.rHinge, -L.baseW * 0.34], [L.rHinge, L.baseW * 0.34], [0, L.baseW * 0.34]], 10);
  const hingeBarrel = markNamedPart(makeMesh('notebook_hinge_barrel', hingeBarrelGeo, matTrim));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rHinge * 2.1, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`notebook_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBody);
    kn.position.set(sx * L.baseW * 0.30, 0, 0.004 * S);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  const lidGeo = makeRecessedPanel(L.baseW, L.lidThick, L.lidD, 0.020 * S, L.lidThick * 0.56, 0.005 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('notebook_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const screenW = L.baseW - 0.048 * S;
  const screenD = L.lidD - 0.048 * S;
  const screenPanel = markNamedPart(makeMesh('notebook_screen_panel', makeRoundedBox(screenW, 0.0032 * S, screenD, 0.001 * S, 1, 2.5), matTrim));
  screenPanel.position.set(0, 0.0056 * S, L.lidD * 0.5);
  lidOffset.add(screenPanel);

  mountSurfaceDecal('notebook_screen_ui', screenPanel, matScreenDecal, [screenW * 0.96, screenD * 0.95], {
    face: '-y',
    surfaceOffset: 0.0022 * S,
    parent: lidOffset
  });

  const camBezel = makeMesh('notebook_webcam_bezel', makeRoundedBox(0.046 * S, 0.003 * S, 0.011 * S, 0.002 * S, 1, 2.5), matTrim);
  camBezel.position.set(0, 0.0018 * S, L.lidD - 0.011 * S);
  const camLens = makeMesh('notebook_webcam_lens', new THREE.SphereGeometry(L.rLens, 8, 6), matGlass, false);
  camLens.scale.set(1, 0.45, 1);
  camLens.position.set(0, 0.0002 * S, L.lidD - 0.011 * S);
  const camLed = makeMesh('notebook_webcam_led', new THREE.SphereGeometry(0.0024 * S, 6, 5), matGlow, false);
  camLed.position.set(0.012 * S, 0.0002 * S, L.lidD - 0.011 * S);
  lidOffset.add(camBezel, camLens, camLed);

  const emblemRing = makeMesh('notebook_lid_emblem', makeRoundedBox(0.068 * S, 0.003 * S, 0.068 * S, 0.014 * S, 1, 2.4), matTrim);
  emblemRing.position.set(0, L.lidThick + 0.0008 * S, L.lidD * 0.5);
  lidOffset.add(emblemRing);

  mountSurfaceDecal('notebook_lid_logo', emblemRing, matLidDecal, [0.056 * S, 0.056 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  // 4. Optional Structure: USB-C Hub Dock (+X) & Magnetic Stylus Tray (-X)
  if (hasDockAndStylus) {
    const dockPad = makeMesh('notebook_dock_pad', makeRoundedBox(L.dockW * 0.92, 0.004 * S, L.dockD * 0.92, 0.002 * S, 1, 2.5), matRubber);
    dockPad.position.set(L.dockX, 0.002 * S, -0.02 * S);
    const dockBody = markNamedPart(makeMesh('notebook_dock_body', bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.006 * S, 2, L.smooth)), matBody));
    dockBody.position.set(L.dockX, 0.004 * S + L.dockH * 0.5, -0.02 * S);
    const dockLed = makeMesh('notebook_dock_led', makeRoundedBox(0.018 * S, 0.003 * S, 0.005 * S, 0.001 * S, 1, 2.5), matGlow, false);
    dockLed.position.set(L.dockX, 0.004 * S + L.dockH + 0.0012 * S, 0.032 * S);
    animGroup.add(dockPad, dockBody, dockLed);

    const dockPortGeo = makeRoundedBox(0.006 * S, 0.007 * S, 0.018 * S, 0.002 * S, 1, 2.5);
    for (const [dpi, dpz] of [[1, -0.058 * S], [2, -0.020 * S], [3, 0.018 * S]]) {
      const dp = makeMesh(`notebook_dock_port_${dpi}`, dockPortGeo, matTrim);
      dp.position.set(L.dockX + L.dockW * 0.5 + 0.001 * S, 0.004 * S + L.dockH * 0.5, dpz);
      animGroup.add(dp);
    }
    dockPortGeo.dispose();

    const cablePts = [
      [L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.52, -0.045 * S],
      [L.baseW * 0.5 + 0.024 * S, L.footH + L.baseH * 0.42, -0.056 * S],
      [L.dockX - L.dockW * 0.5 + 0.008 * S, 0.004 * S + L.dockH * 0.5, -0.045 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 12, 8);
    const cableMesh = markNamedPart(makeMesh('notebook_dock_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const trayMesh = markNamedPart(makeMesh('notebook_stylus_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }), matTrim));
    trayMesh.position.set(L.trayX, L.trayH * 0.5, 0.01 * S);
    animGroup.add(trayMesh);

    const stylusGeo = makeLatheProfile([
      [0, -0.095 * S],
      [L.rStylus * 0.85, -0.092 * S],
      [L.rStylus, -0.075 * S],
      [L.rStylus, 0.068 * S],
      [L.rStylus * 0.45, 0.088 * S],
      [0, 0.098 * S]
    ], 10);
    const stylusBody = markNamedPart(makeMesh('notebook_stylus_body', stylusGeo, matBody));
    stylusBody.rotation.x = Math.PI * 0.5;
    stylusBody.position.set(L.trayX, L.trayH + L.rStylus * 0.55, 0.01 * S);
    const stylusRing = makeMesh('notebook_stylus_ring', makeRoundedBox(L.rStylus * 2.1, L.rStylus * 2.1, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    stylusRing.position.set(L.trayX, L.trayH + L.rStylus * 0.55, -0.062 * S);
    animGroup.add(stylusBody, stylusRing);
    stylusGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.010 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_notebook_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_notebook_lid',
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