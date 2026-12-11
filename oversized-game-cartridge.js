// Asset: oversized_game_cartridge | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Oversized stylized retro game cartridge with hinged top ROM-chip hatch, sliding turbo switch, gold PCB pins, and optional console dock.

export const meta = {
  id: 'oversized_game_cartridge',
  name: 'Oversized Game Cartridge',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['retro', 'gaming', 'cartridge', 'arcade', 'tech', 'prop', 'collectible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top ROM-chip service bay for glowing memory modules or pickups',
    top_stack: 'Top center of the closed cartridge hatch for stacking small retro props',
    slot_1: 'Upper-right shoulder notch mount for charm tags or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gray',
      options: ['classic_gray', 'gold_edition', 'atomic_purple', 'famicom_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasDisplayDock: {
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
      label: 'Classic Gray Cartridge',
      values: { colorway: 'classic_gray', accentColor: '', cartWidth: 0.94, hasDisplayDock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Red Standalone',
      values: { colorway: 'famicom_red', accentColor: '', cartWidth: 0.78, hasDisplayDock: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gold Collector Edition',
      values: { colorway: 'gold_edition', accentColor: '', cartWidth: 1.18, hasDisplayDock: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Atomic Neon ROM Bay',
      values: { colorway: 'atomic_purple', accentColor: '#00E5FF', cartWidth: 0.98, hasDisplayDock: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Gold Cart',
      values: { colorway: 'gold_edition', accentColor: '#FF9E2C', cartWidth: 1.08, hasDisplayDock: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_crt_television',
    'arcade_joystick_controller',
    'pixel_handheld_console',
    'neon_arcade_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gray', 'gold_edition', 'atomic_purple', 'famicom_red'], 'classic_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.78, 1.18, 0.94);
  const hasDisplayDock = options.hasDisplayDock !== undefined ? Boolean(options.hasDisplayDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasDisplayDock, openAmount, nightMode, scale: scaleVal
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
    classic_gray:  { shell: '#9AA3AE', trim: '#3D444E', dock: '#4B535E', metal: '#D8AE48', pcb: '#236B43', glass: '#8FD3F4', glow: '#FF3B6B', button: '#C93B4B' },
    gold_edition:  { shell: '#D9A744', trim: '#463829', dock: '#352C24', metal: '#F2C95C', pcb: '#1E5E3B', glass: '#FFE08A', glow: '#FF9E2C', button: '#D95B38' },
    atomic_purple: { shell: '#6E52A8', trim: '#2E2642', dock: '#272336', metal: '#C6D0DC', pcb: '#1F6A52', glass: '#B39DDB', glow: '#00E5FF', button: '#FF3B6B' },
    famicom_red:   { shell: '#C43B46', trim: '#E8DFCF', dock: '#3B3538', metal: '#E0B44C', pcb: '#256F42', glass: '#FFD1C1', glow: '#FF9E2C', button: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gray;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
  const dockFootH = hasDisplayDock ? 0.026 * S : 0;
  const dockH = hasDisplayDock ? 0.145 * S : 0;
  const dockW = (cartWidth + 0.24) * S;
  const dockD = 0.44 * S;
  const cartBaseY = hasDisplayDock ? (dockFootH + dockH * 0.62) : 0;

  const cartW = cartWidth * S;
  const cartD = 0.23 * S;
  const lowerH = 0.20 * S;
  const lowerW = cartW * 0.84;
  const lowerD = cartD * 0.84;
  const upperH = 0.88 * S;
  const upperBotY = cartBaseY + lowerH - 0.028 * S;
  const upperTopY = upperBotY + upperH;

  const topBayW = cartW * 0.66;
  const topBayH = 0.095 * S;
  const topBayD = cartD * 0.72;
  const lidHingeY = upperTopY + topBayH * 0.68;
  const lidHingeZ = -topBayD * 0.5;
  const lidH = 0.052 * S;

  const labelW = cartW * 0.66;
  const labelH = upperH * 0.64;
  const rearLabelW = cartW * 0.56;
  const rearLabelH = upperH * 0.44;
  const rScrew = 0.018 * S;
  const rLed = 0.022 * S;
  const rCap = 0.016 * S;

  const L = strictLayout({
    S, smooth, dockFootH, dockH, dockW, dockD, cartBaseY,
    cartW, cartD, lowerH, lowerW, lowerD, upperH, upperBotY, upperTopY,
    topBayW, topBayH, topBayD, lidHingeY, lidHingeZ, lidH,
    labelW, labelH, rearLabelW, rearLabelH, rScrew, rLed, rCap
  });

  const matShell = makeMat('mat_cart_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matDock = makeMat('mat_cart_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.68, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.20
  });
  const matMetal = makeMat('mat_cart_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPcb = makeMat('mat_cart_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.50, metalness: 0.14
  });
  const matButton = makeMat('mat_cart_button', 'cloth_accent', {
    color: pal.button, roughness: 0.36, metalness: 0.05
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cart_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gray;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_shell) matByName.mat_cart_shell.color.set(p.shell);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_dock) matByName.mat_cart_dock.color.set(p.dock);
    if (matByName.mat_cart_metal) matByName.mat_cart_metal.color.set(p.metal);
    if (matByName.mat_cart_pcb) matByName.mat_cart_pcb.color.set(p.pcb);
    if (matByName.mat_cart_button) matByName.mat_cart_button.color.set(p.button);
    if (matByName.mat_cart_glass) matByName.mat_cart_glass.color.set(p.glass);
    if (matByName.mat_cart_emissive) {
      matByName.mat_cart_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_cart_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_emissive, gHex, 1.45);
    }
  });

  // Optional Retro Console Display Dock
  if (hasDisplayDock) {
    const dockGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.075 * S, L.dockH * 0.56, 0.018 * S, { upAxis: '+y' });
    const dockMesh = markNamedPart(makeMesh('cart_display_dock', dockGeo, matDock));
    dockMesh.position.set(0, L.dockFootH + L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.dockFootH + 0.008 * S, 0.11 * S, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.dockW * 0.5 - 0.08 * S), (L.dockFootH + 0.008 * S) * 0.5, sz * (L.dockD * 0.5 - 0.07 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const ejectBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.046 * S, 0.010 * S, 2, 2.4));
    const ejectBtn = markNamedPart(makeMesh('dock_eject_button', ejectBtnGeo, matButton));
    ejectBtn.position.set(-L.dockW * 0.26, L.dockFootH + L.dockH * 0.52, L.dockD * 0.5 + 0.008 * S);
    animGroup.add(ejectBtn);
    ejectBtnGeo.dispose();

    const dockLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4));
    const dockLed = markNamedPart(makeMesh('dock_power_led', dockLedGeo, matGlow, false));
    dockLed.position.set(L.dockW * 0.27, L.dockFootH + L.dockH * 0.52, L.dockD * 0.5 + 0.006 * S);
    animGroup.add(dockLed);
    dockLedGeo.dispose();
  }

  // Lower Cartridge Connector Skirt + Gold PCB Edge Pins
  const lowerSkirtGeo = makeRecessedPanel(L.lowerW, L.lowerH, L.lowerD, 0.042 * S, L.lowerD * 0.42, 0.014 * S, { upAxis: '+z' });
  const lowerSkirt = markNamedPart(makeMesh('cart_lower_skirt', lowerSkirtGeo, matShell));
  lowerSkirt.position.set(0, L.cartBaseY + L.lowerH * 0.5, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const pcbGeo = makeRoundedBox(L.lowerW * 0.78, L.lowerH * 0.74, 0.024 * S, 0.004 * S, 1, 2.4);
  const pcbBoard = markNamedPart(makeMesh('cart_pcb_board', pcbGeo, matPcb));
  pcbBoard.position.set(0, L.cartBaseY + L.lowerH * 0.44, L.lowerD * 0.14);
  animGroup.add(pcbBoard);
  pcbGeo.dispose();

  const pinCount = 10;
  const pinSpan = L.lowerW * 0.66;
  const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.lowerH * 0.52, 0.016 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < pinCount; i++) {
    const px = -pinSpan * 0.5 + (pinSpan * i) / (pinCount - 1);
    const pin = makeMesh(`cart_pcb_pin_${i + 1}`, pinGeo, matMetal);
    pin.position.set(px, L.cartBaseY + L.lowerH * 0.40, L.lowerD * 0.14 + 0.016 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Upper Primary Cartridge Housing (Chunky G2 Rounded Shell)
  const upperShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, L.upperH, L.cartD, 0.032 * S, 2, L.smooth));
  const upperShell = markNamedPart(makeMesh('cart_upper_shell', upperShellGeo, matShell));
  upperShell.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
  animGroup.add(upperShell);
  upperShellGeo.dispose();

  // Asymmetric Top-Right Corner Notch Accent Block
  const notchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, L.cartD * 0.88, 0.014 * S, 2, 2.4));
  const notchCap = markNamedPart(makeMesh('cart_corner_notch', notchCapGeo, matTrim));
  notchCap.position.set(L.cartW * 0.5 - 0.042 * S, L.upperTopY - 0.022 * S, 0);
  animGroup.add(notchCap);
  notchCapGeo.dispose();

  // Front Recessed Label Bezel + 512px Retro Cover Art Sticker
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.labelW + 0.048 * S, L.labelH + 0.048 * S, 0.026 * S, 0.010 * S, 2, 2.5));
  const frontBezel = markNamedPart(makeMesh('cart_front_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.upperBotY + L.upperH * 0.54, L.cartD * 0.5 + 0.005 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_front_label_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1B1F4B');
    grad.addColorStop(0.55, '#6B2D7B');
    grad.addColorStop(1, '#FF6B4A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Retro horizon sun
    ctx2d.fillStyle = '#FFD54F';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.21, 0, Math.PI * 2);
    ctx2d.fill();

    // Horizon stripe cutouts
    ctx2d.fillStyle = '#6B2D7B';
    for (let s = 0; s < 4; s++) {
      ctx2d.fillRect(w * 0.26, h * (0.56 + s * 0.042), w * 0.48, h * 0.016);
    }

    // Pixel mountain range
    ctx2d.fillStyle = '#181A38';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.80);
    ctx2d.lineTo(w * 0.22, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.72);
    ctx2d.lineTo(w * 0.66, h * 0.50);
    ctx2d.lineTo(w * 0.85, h * 0.68);
    ctx2d.lineTo(w, h * 0.58);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Neon perspective grid floor
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    for (let gy = 0; gy < 4; gy++) {
      const y = h * (0.81 + gy * 0.05);
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }

    // Outer frame border
    ctx2d.strokeStyle = '#F5F7FA';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Bold title banner
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYPER QUEST', w * 0.5, h * 0.20, w - 64);

    ctx2d.fillStyle = '#FFD54F';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SUPER 64-BIT', w * 0.5, h * 0.30, w - 80);

    // Gold seal badge
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.83, h * 0.87, 30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#181A38';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRO', w * 0.83, h * 0.885, 48);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.06 });

  mountSurfaceDecal('cart_front_label', frontBezel, matFrontLabel, [L.labelW, L.labelH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Embossed Insertion Direction Triangle below Front Label
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.036 * S], [0.065 * S, 0.036 * S], [0, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const insertArrow = markNamedPart(makeMesh('cart_insert_arrow', arrowGeo, matTrim));
  insertArrow.position.set(0, L.upperBotY + 0.088 * S, L.cartD * 0.5 + 0.006 * S);
  animGroup.add(insertArrow);
  arrowGeo.dispose();

  // Front Status LED Bezel + Glowing Lens
  const ledCollarGeo = makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.014 * S], [L.rLed * 1.15, 0.020 * S], [0, 0.020 * S]], 12);
  const ledCollar = makeMesh('cart_led_collar', ledCollarGeo, matMetal);
  ledCollar.rotation.x = Math.PI * 0.5;
  ledCollar.position.set(-L.cartW * 0.34, L.upperBotY + 0.088 * S, L.cartD * 0.5 - 0.004 * S);
  animGroup.add(ledCollar);
  ledCollarGeo.dispose();

  const ledLens = markNamedPart(makeMesh('cart_status_led', new THREE.SphereGeometry(L.rLed, 12, 8), matGlow, false));
  ledLens.scale.set(1, 1, 0.6);
  ledLens.position.set(-L.cartW * 0.34, L.upperBotY + 0.088 * S, L.cartD * 0.5 + 0.012 * S);
  animGroup.add(ledLens);

  // Tactile Side Grip Ribs (Left & Right Flanks)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, L.cartD * 0.72, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (let r = 0; r < 5; r++) {
      const ry = L.upperBotY + L.upperH * (0.24 + r * 0.11);
      const rib = makeMesh(`cart_grip_rib_${sx > 0 ? 'l' : 'r'}_${r + 1}`, ribGeo, matTrim);
      rib.position.set(sx * (L.cartW * 0.5 + 0.004 * S), ry, 0);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Sliding Turbo / Write-Protect Switch on Upper-Left Flank (Prismatic Joint)
  const trackGeo = makeRecessedPanel(0.032 * S, 0.14 * S, 0.072 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '-x' });
  const switchTrack = markNamedPart(makeMesh('cart_switch_track', trackGeo, matTrim));
  switchTrack.position.set(-L.cartW * 0.5 - 0.005 * S, L.upperTopY - 0.13 * S, 0);
  animGroup.add(switchTrack);
  trackGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [-L.cartW * 0.5 - 0.018 * S, L.upperTopY - 0.16 * S, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.062 * S] },
    defaultOpenRatio: openAmount
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_slide_offset', [0, 0, 0], [0, openAmount * 0.055 * S, 0]);
  const switchNubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.048 * S, 0.052 * S, 0.008 * S, 2, 2.4));
  const switchNub = makeMesh('cart_turbo_switch', switchNubGeo, matButton);
  switchOffset.add(switchNub);
  switchNubGeo.dispose();

  // Back-3/4 Polish: Recessed Rear Warning Sticker + 4 Security Screw Bosses
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearLabelW + 0.042 * S, L.rearLabelH + 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.4));
  const rearPlate = markNamedPart(makeMesh('cart_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.upperBotY + L.upperH * 0.56, -L.cartD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearLabel = makeCanvasDecal('mat_rear_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E2D8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 18, w - 36, 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · ROM PACK', w * 0.5, 46, w - 48);

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DO NOT BLOW ON GOLD PINS', w * 0.5, 96, w - 40);
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('STORE IN DOCK WHEN IDLE', w * 0.5, 124, w - 40);

    // Stylized barcode
    for (let b = 0; b < 22; b++) {
      const bw = (b % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(36 + b * 8.5, 152, bw, 46);
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SN-1994-OP3D-64', w * 0.5, 224, w - 40);
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02 });

  mountSurfaceDecal('cart_rear_label', rearPlate, matRearLabel, [L.rearLabelW, L.rearLabelH], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bossGeo = makeLatheProfile([[0, 0], [L.rScrew * 1.55, 0], [L.rScrew * 1.55, 0.014 * S], [L.rScrew * 1.20, 0.020 * S], [0, 0.020 * S]], 10);
  const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.012 * S], [L.rScrew * 0.65, 0.018 * S], [0, 0.018 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.cartW * 0.37);
      const by = L.upperBotY + L.upperH * (sy > 0 ? 0.84 : 0.18);
      const boss = makeMesh(`cart_screw_boss_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bossGeo, matTrim);
      boss.rotation.x = -Math.PI * 0.5;
      boss.position.set(bx, by, -L.cartD * 0.5 + 0.004 * S);
      animGroup.add(boss);

      const screw = makeMesh(`cart_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = -Math.PI * 0.5;
      screw.position.set(bx, by, -L.cartD * 0.5 - 0.008 * S);
      animGroup.add(screw);
    }
  }
  bossGeo.dispose();
  screwGeo.dispose();

  // Top Recessed ROM-Chip Service Bay (Hollow +Y Cavity)
  const topBayGeo = makeRecessedPanel(L.topBayW, L.topBayH, L.topBayD, 0.032 * S, L.topBayH * 0.72, 0.010 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('cart_top_rom_bay', topBayGeo, matTrim));
  topBay.position.set(0, L.upperTopY + L.topBayH * 0.18, 0);
  animGroup.add(topBay);
  topBayGeo.dispose();

  // Glowing EEPROM Core mounted on standard core_pivot inside Top Bay
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.upperTopY + L.topBayH * 0.16, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const chipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.082 * S, 0.006 * S, 1, 2.5));
  const chipBase = makeMesh('rom_eeprom_chip', chipBaseGeo, matPcb);
  corePivot.add(chipBase);
  chipBaseGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const coreGem = makeMesh('rom_energy_core', coreGemGeo, matGlow, false);
  coreGem.scale.set(1.35, 0.65, 1.0);
  coreGem.position.set(0, 0.020 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Coin-cell Save Battery + Dual Capacitors inside Top Bay
  const battGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]], 14);
  const saveBattery = makeMesh('rom_save_battery', battGeo, matMetal);
  saveBattery.position.set(L.topBayW * 0.28, L.upperTopY - 0.004 * S, 0);
  animGroup.add(saveBattery);
  battGeo.dispose();

  const capGeo = makeLatheProfile([[0, 0], [L.rCap, 0], [L.rCap, 0.036 * S], [L.rCap * 0.82, 0.040 * S], [0, 0.040 * S]], 10);
  for (const [ci, cz] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const cap = makeMesh(`rom_capacitor_${ci}`, capGeo, matMetal);
    cap.position.set(-L.topBayW * 0.28, L.upperTopY - 0.004 * S, cz);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Hinged Top ROM-Bay Hatch (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBayW + 0.018 * S, L.lidH, L.topBayD + 0.016 * S, 0.012 * S, 2, 2.4));
  const lidShell = markNamedPart(makeMesh('cart_top_lid', lidShellGeo, matShell));
  lidShell.position.set(0, L.lidH * 0.5, L.topBayD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidWindowGeo = makeRoundedBox(L.topBayW * 0.52, 0.014 * S, L.topBayD * 0.52, 0.004 * S, 1, 2.2);
  const lidWindow = makeMesh('cart_lid_window', lidWindowGeo, matGlass, false);
  lidWindow.position.set(0, L.lidH + 0.004 * S, L.topBayD * 0.5);
  lidOffset.add(lidWindow);
  lidWindowGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  const thumbTab = makeMesh('cart_lid_latch', thumbTabGeo, matButton);
  thumbTab.position.set(0, L.lidH * 0.52, L.topBayD + 0.014 * S);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cart_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.topBayW * 0.30, 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Standard Sockets & Auto Collider
  addSocket('interior_socket', animGroup, [0, L.upperTopY + L.topBayH * 0.24, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.topBayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cartW * 0.5 - 0.042 * S, L.upperTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cartridge_body',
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