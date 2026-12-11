// Asset: clamshell_laptop | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (Zeroed Rest Pose)

export const meta = {
  id: 'clamshell_laptop',
  name: 'Clamshell Laptop',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_clamshell', 'interactive_display', 'customizable_colorway'],
  sceneTags: ['laptop', 'clamshell', 'computer', 'tech', 'retro_tech', 'workstation', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Outer center of the clamshell lid for badges, stickers, or stacked notebooks',
    interior_socket: 'Center of the palm rest deck for stylus or small accessory placement',
    slot_1: 'Left flank USB-C expansion port for dongles, cables, or side hubs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_unibody',
      options: ['silver_unibody', 'space_obsidian', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.46,
      step: 0.02
    },
    hasDockHub: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Unibody Pro',
      values: { colorway: 'silver_unibody', accentColor: '', bodyWidth: 0.38, hasDockHub: true, openAmount: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Compact Ultrabook',
      values: { colorway: 'space_obsidian', accentColor: '', bodyWidth: 0.32, hasDockHub: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Studio Workstation',
      values: { colorway: 'space_obsidian', accentColor: '', bodyWidth: 0.46, hasDockHub: true, openAmount: 0.88, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Coding Rig',
      values: { colorway: 'space_obsidian', accentColor: '#00E5FF', bodyWidth: 0.40, hasDockHub: true, openAmount: 0.82, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Cream Portable',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', bodyWidth: 0.42, hasDockHub: false, openAmount: 0.72, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wireless_ergonomic_mouse',
    'mechanical_macro_pad',
    'studio_desk_lamp',
    'usb_c_docking_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_unibody', 'space_obsidian', 'retro_cream'], 'silver_unibody');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.32, 0.46, 0.38);
  const hasDockHub = options.hasDockHub !== undefined ? Boolean(options.hasDockHub) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasDockHub, openAmount, nightMode, scale: scaleVal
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
    silver_unibody: {
      chassis: '#C8D1DC', trim: '#2E343E', keycap: '#232830', rubber: '#1F232A',
      metal: '#B8C4D0', trackpad: '#9AA6B4', escKey: '#FF5E3A', glow: '#00E5FF',
      chassisRough: 0.28, chassisMetal: 0.54, chassisHdrMetal: 0.88
    },
    space_obsidian: {
      chassis: '#343B46', trim: '#1E222A', keycap: '#1B1F26', rubber: '#14171C',
      metal: '#788496', trackpad: '#2A303B', escKey: '#00E5FF', glow: '#00E5FF',
      chassisRough: 0.30, chassisMetal: 0.52, chassisHdrMetal: 0.86
    },
    retro_cream: {
      chassis: '#E8DEC8', trim: '#5B5349', keycap: '#D4C8B0', rubber: '#3C3630',
      metal: '#B8A890', trackpad: '#C4B79E', escKey: '#E05A2B', glow: '#FF9E2C',
      chassisRough: 0.44, chassisMetal: 0.08, chassisHdrMetal: 0.16
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_unibody;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseD = bodyWidth * 0.68 * S;
  const footH = 0.006 * S;
  const baseH = 0.022 * S;
  const deckTopY = footH + baseH;
  const lidW = baseW * 0.992;
  const lidH = 0.015 * S;
  const lidD = baseD * 0.962;
  const rHinge = 0.0105 * S;
  const hingeY = deckTopY + 0.0015 * S;
  const hingeZ = -baseD * 0.5 + 0.014 * S;
  const maxOpenRad = Math.PI * 0.72;
  const keyWellW = baseW * 0.78;
  const keyWellD = baseD * 0.43;
  const keyWellZ = -baseD * 0.095;
  const trackpadW = baseW * 0.34;
  const trackpadD = baseD * 0.26;
  const trackpadZ = baseD * 0.30;
  const screenW = lidW * 0.88;
  const screenH = lidD * 0.81;
  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, deckTopY,
    lidW, lidH, lidD, rHinge, hingeY, hingeZ, maxOpenRad,
    keyWellW, keyWellD, keyWellZ,
    trackpadW, trackpadD, trackpadZ,
    screenW, screenH, smooth
  });

  const matChassis = makeMat('mat_laptop_chassis', 'primary_surface', {
    color: pal.chassis, roughness: pal.chassisRough, metalness: pal.chassisMetal, hdrMetalness: pal.chassisHdrMetal
  });
  const matTrim = makeMat('mat_laptop_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.76, microKind: 'panel_lines'
  });
  const matKeycap = makeMat('mat_laptop_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_laptop_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_laptop_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrackpad = makeMat('mat_laptop_trackpad', 'glass_clear', {
    color: pal.trackpad, roughness: 0.14, metalness: 0.16, clearcoat: 0.55, clearcoatRoughness: 0.14
  });
  const matGlass = makeMat('mat_laptop_glass', 'glass_clear', {
    color: '#1A2433', roughness: 0.08, metalness: 0.20, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matEscKey = makeMat('mat_laptop_esc', 'cloth_accent', {
    color: pal.escKey, roughness: 0.58, metalness: 0.04
  });
  const matGlow = makeMat('mat_laptop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_laptop_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0E1726');
    grad.addColorStop(0.55, '#14233C');
    grad.addColorStop(1, '#1A1E38');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#09101C';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('POLY-OS 1.0', 14, 19, 140);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('CPU 24%  MEM 61%', w - 165, 19, 150);

    ctx2d.fillStyle = 'rgba(13, 24, 42, 0.92)';
    ctx2d.strokeStyle = '#2B4C7E';
    ctx2d.lineWidth = 2;
    ctx2d.fillRect(18, 42, 276, 210);
    ctx2d.strokeRect(18, 42, 276, 210);

    ctx2d.fillStyle = '#193052';
    ctx2d.fillRect(18, 42, 276, 22);
    for (const [ci, col] of [['#FF5F56', 32], ['#FFBD2E', 46], ['#27C93F', 60]].entries()) {
      ctx2d.fillStyle = col[0];
      ctx2d.beginPath();
      ctx2d.arc(col[1], 53, 4.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#9EC5FE';
    ctx2d.font = '11px monospace';
    ctx2d.fillText('build_scene.js', 78, 57, 180);

    const codeLines = [
      ['#00E5FF', 'const rig = K.hingeRig({'],
      ['#E6F1FF', '  pivot: "lid_pivot",'],
      ['#FF9E2C', '  limitsDeg: [-130, 0],'],
      ['#56D364', '  pbrSpread: 0.66,'],
      ['#E6F1FF', '  status: "READY"'],
      ['#00E5FF', '});'],
      ['#8FA6C6', '// telemetry nominal']
    ];
    for (let i = 0; i < codeLines.length; i++) {
      ctx2d.fillStyle = codeLines[i][0];
      ctx2d.font = '12px monospace';
      ctx2d.fillText(codeLines[i][1], 30, 86 + i * 22, 248);
    }

    ctx2d.fillStyle = 'rgba(13, 24, 42, 0.92)';
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.fillRect(310, 42, 184, 114);
    ctx2d.strokeRect(310, 42, 184, 114);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('SIGNAL WAVE', 322, 62, 160);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let x = 0; x <= 156; x += 6) {
      const y = 108 + Math.sin(x * 0.09) * 20 + Math.cos(x * 0.21) * 8;
      if (x === 0) ctx2d.moveTo(324 + x, y);
      else ctx2d.lineTo(324 + x, y);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(13, 24, 42, 0.92)';
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 2;
    ctx2d.fillRect(310, 168, 184, 84);
    ctx2d.strokeRect(310, 168, 184, 84);
    const bars = [42, 62, 34, 56, 48, 68];
    for (let b = 0; b < bars.length; b++) {
      ctx2d.fillStyle = b % 2 === 0 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(326 + b * 26, 240 - bars[b], 16, bars[b]);
    }

    ctx2d.fillStyle = 'rgba(255,255,255,0.09)';
    ctx2d.fillRect(116, 272, 280, 32);
    const dockCols = ['#00E5FF', '#FF9E2C', '#56D364', '#FF5F56', '#A371F7', '#F2CC60'];
    for (let d = 0; d < dockCols.length; d++) {
      ctx2d.fillStyle = dockCols[d];
      ctx2d.fillRect(136 + d * 42, 279, 24, 18);
    }
  }, {
    width: 512, height: 320, roughness: 0.14, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matEmblemDecal = makeCanvasDecal('mat_laptop_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F2';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.66);
    ctx2d.lineTo(w * 0.28, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.22, metalness: 0.30, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_unibody;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_laptop_chassis) {
      matByName.mat_laptop_chassis.color.set(p.chassis);
      setBasePbr(matByName.mat_laptop_chassis, {
        roughness: p.chassisRough, metalness: p.chassisMetal, hdrMetalness: p.chassisHdrMetal
      });
    }
    if (matByName.mat_laptop_trim) matByName.mat_laptop_trim.color.set(p.trim);
    if (matByName.mat_laptop_keycap) matByName.mat_laptop_keycap.color.set(p.keycap);
    if (matByName.mat_laptop_rubber) matByName.mat_laptop_rubber.color.set(p.rubber);
    if (matByName.mat_laptop_metal) matByName.mat_laptop_metal.color.set(p.metal);
    if (matByName.mat_laptop_trackpad) matByName.mat_laptop_trackpad.color.set(p.trackpad);
    if (matByName.mat_laptop_esc) matByName.mat_laptop_esc.color.set(p.escKey);
    if (matByName.mat_laptop_glow) {
      matByName.mat_laptop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_laptop_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_laptop_glow, gHex, 1.55);
    }
    if (matByName.mat_laptop_screen) {
      setDayEmissive(matByName.mat_laptop_screen, '#FFFFFF', 0.38);
      setNightEmissive(matByName.mat_laptop_screen, '#FFFFFF', 1.15);
    }
  });

  // ---- Primary Base Unibody Chassis ----
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.007 * S, 2, L.smooth, 1.04));
  const baseMesh = markNamedPart(makeMesh('laptop_base_chassis', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rFoot = 0.015 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 1.06, L.footH * 0.55], [rFoot * 0.92, L.footH + 0.002 * S], [0, L.footH + 0.002 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`laptop_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.41), 0, sz * (L.baseD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const thumbNotch = makeMesh('laptop_thumb_notch', makeRoundedBox(L.baseW * 0.20, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6), matTrim);
  thumbNotch.position.set(0, L.deckTopY - 0.004 * S, L.baseD * 0.5 - 0.001 * S);
  animGroup.add(thumbNotch);

  // ---- Keyboard Well, Backlight & Sculpted Key Banks ----
  const keyWellGeo = makeRecessedPanel(L.keyWellW, 0.007 * S, L.keyWellD, 0.007 * S, 0.0045 * S, 0.0018 * S, { upAxis: '+y' });
  const keyWell = markNamedPart(makeMesh('laptop_keyboard_well', keyWellGeo, matTrim));
  keyWell.position.set(0, L.deckTopY - 0.0015 * S, L.keyWellZ);
  animGroup.add(keyWell);
  keyWellGeo.dispose();

  const keyBacklight = makeMesh('laptop_key_backlight', makeRoundedBox(L.keyWellW - 0.018 * S, 0.002 * S, L.keyWellD - 0.018 * S, 0.0008 * S, 1, 2.4), matGlow, false);
  keyBacklight.position.set(0, L.deckTopY - 0.0005 * S, L.keyWellZ);
  animGroup.add(keyBacklight);

  const keyInnerW = L.keyWellW - 0.022 * S;
  const keyInnerD = L.keyWellD - 0.022 * S;
  const rowCount = 5;
  const rowPitchZ = keyInnerD / rowCount;
  const keyH = 0.0048 * S;
  const keyY = L.deckTopY + 0.0022 * S;

  for (let r = 0; r < rowCount; r++) {
    const rz = L.keyWellZ - keyInnerD * 0.5 + rowPitchZ * (r + 0.5);
    const rowD = rowPitchZ * 0.78;
    if (r === 0) {
      const escW = keyInnerW * 0.085;
      const escKey = markNamedPart(makeMesh('laptop_key_esc', makeRoundedBox(escW, keyH * 1.08, rowD, 0.0016 * S, 1, 2.5), matEscKey));
      escKey.position.set(-keyInnerW * 0.5 + escW * 0.5, keyY + 0.0003 * S, rz);
      const pwrW = keyInnerW * 0.085;
      const pwrKey = markNamedPart(makeMesh('laptop_key_power', makeRoundedBox(pwrW, keyH, rowD, 0.0016 * S, 1, 2.5), matMetal));
      pwrKey.position.set(keyInnerW * 0.5 - pwrW * 0.5, keyY, rz);
      const fnW = keyInnerW - escW - pwrW - 0.012 * S;
      const fnBar = makeMesh('laptop_key_row_fn', makeRoundedBox(fnW, keyH, rowD, 0.0016 * S, 1, 2.5), matKeycap);
      fnBar.position.set(0, keyY, rz);
      animGroup.add(escKey, fnBar, pwrKey);
    } else if (r === rowCount - 1) {
      const spaceW = keyInnerW * 0.42;
      const modW = keyInnerW * 0.25;
      const spaceBar = markNamedPart(makeMesh('laptop_key_spacebar', makeRoundedBox(spaceW, keyH * 1.05, rowD, 0.0018 * S, 1, 2.5), matKeycap));
      spaceBar.position.set(-keyInnerW * 0.03, keyY, rz);
      const modL = makeMesh('laptop_key_mod_l', makeRoundedBox(modW, keyH, rowD, 0.0016 * S, 1, 2.5), matKeycap);
      modL.position.set(-keyInnerW * 0.5 + modW * 0.5, keyY, rz);
      const modR = makeMesh('laptop_key_arrows', makeRoundedBox(modW, keyH, rowD, 0.0016 * S, 1, 2.5), matKeycap);
      modR.position.set(keyInnerW * 0.5 - modW * 0.5, keyY, rz);
      animGroup.add(modL, spaceBar, modR);
    } else {
      const bankL = makeMesh(`laptop_key_row_${r}_l`, makeRoundedBox(keyInnerW * 0.485, keyH, rowD, 0.0016 * S, 1, 2.5), matKeycap);
      bankL.position.set(-keyInnerW * 0.255, keyY, rz);
      const bankR = makeMesh(`laptop_key_row_${r}_r`, makeRoundedBox(keyInnerW * 0.485, keyH, rowD, 0.0016 * S, 1, 2.5), matKeycap);
      bankR.position.set(keyInnerW * 0.255, keyY, rz);
      animGroup.add(bankL, bankR);
    }
  }

  // ---- Trackpad & Flanking Speaker Grilles ----
  const padBezel = makeMesh('laptop_trackpad_bezel', makeRoundedBox(L.trackpadW + 0.008 * S, 0.004 * S, L.trackpadD + 0.008 * S, 0.002 * S, 1, 2.6), matTrim);
  padBezel.position.set(0, L.deckTopY - 0.0008 * S, L.trackpadZ);
  const padGlass = markNamedPart(makeMesh('laptop_trackpad_glass', makeRoundedBox(L.trackpadW, 0.0035 * S, L.trackpadD, 0.0015 * S, 2, 2.6), matTrackpad));
  padGlass.position.set(0, L.deckTopY + 0.0008 * S, L.trackpadZ);
  animGroup.add(padBezel, padGlass);

  const spkW = Math.max(0.018 * S, (L.baseW - L.keyWellW) * 0.34);
  const spkGeo = makeRoundedBox(spkW, 0.003 * S, L.keyWellD * 0.88, 0.0012 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const spk = makeMesh(`laptop_speaker_${sgn > 0 ? 'l' : 'r'}`, spkGeo, matTrim);
    spk.position.set(sgn * (L.keyWellW * 0.5 + spkW * 0.72), L.deckTopY + 0.0005 * S, L.keyWellZ);
    animGroup.add(spk);
  }
  spkGeo.dispose();

  // ---- Side I/O Ports & Rear Thermal Exhaust (4-View Detail) ----
  const portBayL = makeMesh('laptop_ports_bay_l', makeRecessedPanel(0.008 * S, L.baseH * 0.56, L.baseD * 0.34, 0.0025 * S, 0.005 * S, 0.001 * S, { upAxis: '+x' }), matTrim);
  portBayL.position.set(L.baseW * 0.5 - 0.001 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.16);
  const portBayR = makeMesh('laptop_ports_bay_r', makeRecessedPanel(0.008 * S, L.baseH * 0.56, L.baseD * 0.30, 0.0025 * S, 0.005 * S, 0.001 * S, { upAxis: '-x' }), matTrim);
  portBayR.position.set(-L.baseW * 0.5 + 0.001 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.16);
  animGroup.add(portBayL, portBayR);

  const portCollarGeo = makeRoundedBox(0.005 * S, 0.0055 * S, 0.013 * S, 0.002 * S, 1, 2.5);
  for (const [pi, pz] of [[-0.24], [-0.15], [-0.07]].entries()) {
    const pCol = makeMesh(`laptop_usbc_l_${pi + 1}`, portCollarGeo, matMetal);
    pCol.position.set(L.baseW * 0.5 + 0.0005 * S, L.footH + L.baseH * 0.52, pz * L.baseD);
    animGroup.add(pCol);
  }
  portCollarGeo.dispose();

  const rearVent = markNamedPart(makeMesh('laptop_rear_vent', makeRecessedPanel(L.baseW * 0.62, L.baseH * 0.58, 0.010 * S, 0.003 * S, 0.006 * S, 0.0015 * S, { upAxis: '-z' }), matTrim));
  rearVent.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 + 0.001 * S);
  animGroup.add(rearVent);

  const barrelLen = L.baseW * 0.66;
  const barrelGeo = makeLatheProfile([[0, -barrelLen * 0.5], [L.rHinge, -barrelLen * 0.5], [L.rHinge, barrelLen * 0.5], [0, barrelLen * 0.5]], 12);
  const hingeBarrel = markNamedPart(makeMesh('laptop_hinge_barrel', barrelGeo, matTrim));
  hingeBarrel.rotation.z = -Math.PI * 0.5;
  hingeBarrel.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingeBarrel);
  barrelGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rHinge * 2.1, L.rHinge * 2.2, 0.003 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`laptop_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sgn * (barrelLen * 0.5 + 0.008 * S), L.hingeY - 0.001 * S, L.hingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // ---- Optional Side USB-C Expansion Dock Hub (Structure Knob) ----
  if (hasDockHub) {
    const dockW = 0.044 * S;
    const dockH = L.baseH * 0.88;
    const dockD = L.baseD * 0.40;
    const dockX = L.baseW * 0.5 + dockW * 0.5 + 0.007 * S;
    const dockY = L.footH + dockH * 0.5 + 0.001 * S;
    const dockZ = -L.baseD * 0.16;

    const dockBody = markNamedPart(makeMesh('laptop_dock_hub', bakeConvexEdgeHighlight(makeRoundedBox(dockW, dockH, dockD, 0.005 * S, 2, L.smooth)), matChassis));
    dockBody.position.set(dockX, dockY, dockZ);
    animGroup.add(dockBody);

    for (const [ci, czOff] of [[-0.022 * S], [0.022 * S]].entries()) {
      makeStrutBetween(
        `laptop_dock_plug_${ci + 1}`,
        [L.baseW * 0.5 - 0.006 * S, dockY, dockZ + czOff],
        [dockX - dockW * 0.5 + 0.006 * S, dockY, dockZ + czOff],
        0.0042 * S, matMetal, { parent: animGroup, embed: 0.004 * S }
      );
    }

    const dockLed = makeMesh('laptop_dock_led', makeRoundedBox(0.005 * S, 0.003 * S, 0.024 * S, 0.001 * S, 1, 2.4), matGlow, false);
    dockLed.position.set(dockX, dockY + dockH * 0.5 + 0.001 * S, dockZ + dockD * 0.25);
    const dockSdBay = makeMesh('laptop_dock_sd_bay', makeRecessedPanel(0.007 * S, dockH * 0.45, dockD * 0.55, 0.002 * S, 0.004 * S, 0.001 * S, { upAxis: '+x' }), matTrim);
    dockSdBay.position.set(dockX + dockW * 0.5 - 0.001 * S, dockY, dockZ);
    const dockFoot = makeMesh('laptop_dock_foot', makeRoundedBox(dockW * 0.78, L.footH, dockD * 0.82, 0.002 * S, 1, 2.4), matRubber);
    dockFoot.position.set(dockX, L.footH * 0.5, dockZ);
    animGroup.add(dockLed, dockSdBay, dockFoot);
  }

  // ---- Articulated Clamshell Lid (Zeroed Rest Pose + Offset Group) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-130, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.005 * S, 2, L.smooth));
  const lidShell = markNamedPart(makeMesh('laptop_lid_shell', lidGeo, matChassis));
  lidShell.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidGeo.dispose();

  // Inner display bezel rails framing the unobstructed screen decal
  const bezelH = 0.0032 * S;
  const bezelY = -bezelH * 0.35;
  const sideBezelW = (L.lidW - L.screenW) * 0.48;
  const topBezelD = (L.lidD - L.screenH) * 0.46;
  const botBezelD = (L.lidD - L.screenH) * 0.50;

  const bezelTop = makeMesh('laptop_bezel_top', makeRoundedBox(L.lidW * 0.97, bezelH, topBezelD, 0.0012 * S, 1, 2.5), matTrim);
  bezelTop.position.set(0, bezelY, L.lidD - topBezelD * 0.5 - 0.002 * S);
  const bezelBot = makeMesh('laptop_bezel_bot', makeRoundedBox(L.lidW * 0.97, bezelH, botBezelD, 0.0012 * S, 1, 2.5), matTrim);
  bezelBot.position.set(0, bezelY, botBezelD * 0.5 + 0.002 * S);
  const bezelSideGeo = makeRoundedBox(sideBezelW, bezelH, L.screenH + 0.004 * S, 0.0012 * S, 1, 2.5);
  const bezelL = makeMesh('laptop_bezel_l', bezelSideGeo, matTrim);
  bezelL.position.set(L.lidW * 0.5 - sideBezelW * 0.5 - 0.003 * S, bezelY, L.lidD * 0.5);
  const bezelR = makeMesh('laptop_bezel_r', bezelSideGeo, matTrim);
  bezelR.position.set(-L.lidW * 0.5 + sideBezelW * 0.5 + 0.003 * S, bezelY, L.lidD * 0.5);
  lidOffset.add(bezelTop, bezelBot, bezelL, bezelR);
  bezelSideGeo.dispose();

  mountSurfaceDecal('laptop_screen_display', lidShell, matScreenDecal, [L.screenW, L.screenH], {
    face: '-y',
    surfaceOffset: 0.0028 * S,
    parent: lidOffset
  });

  const rLens = 0.0045 * S;
  const camLens = makeMesh('laptop_webcam_lens', new THREE.CylinderGeometry(rLens, rLens, 0.003 * S, 10), matGlass, false);
  camLens.position.set(0, bezelY - 0.001 * S, L.lidD - topBezelD * 0.5 - 0.002 * S);
  const camLed = makeMesh('laptop_webcam_led', new THREE.SphereGeometry(0.0022 * S, 8, 6), matGlow, false);
  camLed.position.set(0.012 * S, bezelY - 0.001 * S, L.lidD - topBezelD * 0.5 - 0.002 * S);
  lidOffset.add(camLens, camLed);

  // Outer lid back cover focal emblem + subtle anodized accent bar (BACK 3/4 & TOP_DOWN polish)
  const rEmblem = 0.026 * S;
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * rEmblem, Math.sin(a) * rEmblem]);
  }
  const emblemPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.0035 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const emblemPlate = markNamedPart(makeMesh('laptop_lid_emblem_plate', emblemPlateGeo, matTrim));
  emblemPlate.position.set(0, L.lidH + 0.0012 * S, L.lidD * 0.5);
  lidOffset.add(emblemPlate);
  emblemPlateGeo.dispose();

  mountSurfaceDecal('laptop_lid_emblem_decal', emblemPlate, matEmblemDecal, [rEmblem * 1.45, rEmblem * 1.45], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0015 * S,
    parent: lidOffset
  });

  const lidAccentBar = makeMesh('laptop_lid_glow_strip', makeRoundedBox(L.lidW * 0.36, 0.0024 * S, 0.0045 * S, 0.001 * S, 1, 2.4), matGlow, false);
  lidAccentBar.position.set(0, L.lidH + 0.001 * S, L.lidD * 0.14);
  lidOffset.add(lidAccentBar);

  // ---- Standard Sockets & Colliders ----
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.002 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.002 * S, L.trackpadZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5, L.footH + L.baseH * 0.52, -L.baseD * 0.16], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, { name: 'col_laptop_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(lidShell, { name: 'col_laptop_lid', type: 'box', parentNode: lidOffset, layer: 'prop' });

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