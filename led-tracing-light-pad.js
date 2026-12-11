// Asset: led_tracing_light_pad | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted anodized tracing pad with recessed LED grid, hinged acrylic clamp cover, and optional stylus/dimmer kit.

export const meta = {
  id: 'led_tracing_light_pad',
  name: 'LED Tracing Light Pad',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'illuminated_surface', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['led', 'tracing', 'light_pad', 'lamp', 'drawing', 'studio', 'desk', 'art'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the illuminated LED tracing bed for paper sheets, stencils, or small tools',
    top_stack: 'Top center of the hinged acrylic clamp cover for stacking light studio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'midnight_slate', 'pastel_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasAccessoryKit: {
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
      label: 'Studio Silver A3 Pad',
      values: { colorway: 'studio_silver', accentColor: '', padWidth: 0.56, hasAccessoryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Travel Pad',
      values: { colorway: 'pastel_mint', accentColor: '', padWidth: 0.42, hasAccessoryKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Slate Drafting Board',
      values: { colorway: 'midnight_slate', accentColor: '', padWidth: 0.74, hasAccessoryKit: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Studio Backlight',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', padWidth: 0.60, hasAccessoryKit: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Warm Desk Pad',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', padWidth: 0.66, hasAccessoryKit: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'architect_desk_lamp',
    'drafting_stylus_set',
    'studio_cutting_mat',
    'desktop_usb_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'midnight_slate', 'pastel_mint'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.42, 0.74, 0.56);
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasAccessoryKit, openAmount, nightMode, scale: scaleVal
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
    studio_silver:  { housing: '#DCE3EC', bezel: '#323944', metal: '#B8C4D0', rubber: '#262B33', accent: '#2F6FD6', led: '#00E5FF', diffuser: '#F6FAFF' },
    midnight_slate: { housing: '#343B46', bezel: '#1E232B', metal: '#98A4B3', rubber: '#181C22', accent: '#FF9E2C', led: '#00E5FF', diffuser: '#F2F7FF' },
    pastel_mint:    { housing: '#CDE8DF', bezel: '#364A47', metal: '#C4D0D8', rubber: '#2A3634', accent: '#E86A7A', led: '#FF9E2C', diffuser: '#FFFDF7' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const padW = padWidth * S;
  const padD = padWidth * 0.72 * S;
  const padH = 0.032 * S;
  const footH = 0.012 * S;
  const bezelW = 0.038 * S;
  const recessD = 0.014 * S;
  const innerW = padW - bezelW * 2;
  const innerD = padD - bezelW * 2;
  const chassisTopY = footH + padH;
  const diffuserH = 0.007 * S;
  const diffuserTopY = chassisTopY - recessD + diffuserH;
  const lidGapY = 0.006 * S;
  const lidFrameH = 0.012 * S;
  const lidRailW = 0.024 * S;
  const lidHingeY = chassisTopY + lidGapY + lidFrameH * 0.5;
  const lidHingeZ = -padD * 0.5;
  const L = strictLayout({
    S, padW, padD, padH, footH, bezelW, recessD, innerW, innerD,
    chassisTopY, diffuserH, diffuserTopY, lidGapY, lidFrameH, lidRailW, lidHingeY, lidHingeZ
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.45);
  const matHousing = makeMat('mat_pad_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_pad_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.52, metalness: 0.08
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_pad_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_pad_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDiffuserBase = makeMat('mat_pad_diffuser_base', 'primary_surface', {
    color: pal.diffuser, roughness: 0.22, metalness: 0.02,
    emissive: pal.diffuser, emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: pal.diffuser, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.diffuser, nightEmissiveIntensity: 0.42
  });

  const matDiffuserDecal = makeCanvasDecal('mat_pad_diffuser_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.75, '#F2F8FF');
    grad.addColorStop(1, '#DCE8F5');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(72, 118, 168, 0.26)';
    ctx2d.lineWidth = 1.5;
    const step = 32;
    for (let x = step; x < w; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 28); ctx2d.lineTo(x, h - 18); ctx2d.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx2d.beginPath(); ctx2d.moveTo(28, y); ctx2d.lineTo(w - 18, y); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.fillStyle = '#3A4A5E';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 1; i <= 14; i++) {
      const rx = 28 + i * 32;
      if (rx < w - 24) {
        const tickH = i % 2 === 0 ? 12 : 7;
        ctx2d.beginPath(); ctx2d.moveTo(rx, 12); ctx2d.lineTo(rx, 12 + tickH); ctx2d.stroke();
        if (i % 2 === 0) ctx2d.fillText(`${i}`, rx, 35, 22);
      }
    }
    for (let j = 1; j <= 10; j++) {
      const ry = 28 + j * 32;
      if (ry < h - 24) {
        const tickW = j % 2 === 0 ? 12 : 7;
        ctx2d.beginPath(); ctx2d.moveTo(12, ry); ctx2d.lineTo(12 + tickW, ry); ctx2d.stroke();
      }
    }

    ctx2d.strokeStyle = 'rgba(44, 62, 84, 0.55)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 68, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 88, h * 0.52); ctx2d.lineTo(w * 0.5 + 88, h * 0.52);
    ctx2d.moveTo(w * 0.5, h * 0.52 - 88); ctx2d.lineTo(w * 0.5, h * 0.52 + 88);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.52 - 52);
    ctx2d.lineTo(w * 0.5 + 48, h * 0.52 + 34);
    ctx2d.lineTo(w * 0.5 - 48, h * 0.52 + 34);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#4B637D';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('LED TRACING GRID · MM', w - 22, h - 22, 180);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.02, transparent: false,
    emissive: pal.diffuser, emissiveIntensity: nightMode ? 0.62 : 0.14,
    dayEmissive: pal.diffuser, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.diffuser, nightEmissiveIntensity: 0.62
  });

  const matRearSpecDecal = makeCanvasDecal('mat_pad_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#98A4B3';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LUMENPAD PRO · 5V USB-C', w * 0.5, h * 0.62, w - 24);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextAccent = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pad_housing) matByName.mat_pad_housing.color.set(p.housing);
    if (matByName.mat_pad_bezel) matByName.mat_pad_bezel.color.set(p.bezel);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_accent) matByName.mat_pad_accent.color.set(nextAccent);
    if (matByName.mat_pad_led_core) {
      matByName.mat_pad_led_core.color.set(nextLed);
      setDayEmissive(matByName.mat_pad_led_core, nextLed, 0.28);
      setNightEmissive(matByName.mat_pad_led_core, nextLed, 1.45);
    }
    if (matByName.mat_pad_diffuser_base) {
      matByName.mat_pad_diffuser_base.color.set(p.diffuser);
      setDayEmissive(matByName.mat_pad_diffuser_base, p.diffuser, 0.08);
      setNightEmissive(matByName.mat_pad_diffuser_base, p.diffuser, 0.42);
    }
    if (matByName.mat_pad_diffuser_decal) {
      setDayEmissive(matByName.mat_pad_diffuser_decal, p.diffuser, 0.14);
      setNightEmissive(matByName.mat_pad_diffuser_decal, p.diffuser, 0.62);
    }
  });

  // Primary chassis with true upward-opening recessed LED bay
  const chassisGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.padW, L.padH, L.padD, L.bezelW, L.recessD, 0.007 * S, { upAxis: '+y' })
  );
  const chassisMesh = markNamedPart(makeMesh('pad_chassis', chassisGeo, matHousing));
  chassisMesh.position.set(0, L.footH + L.padH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Bottom dark protective under-tray & 4 anti-slip silicone corner feet
  const underTrayGeo = makeRoundedBox(L.padW - 0.024 * S, 0.008 * S, L.padD - 0.024 * S, 0.003 * S, 1, smoothVal);
  const underTray = makeMesh('pad_under_tray', underTrayGeo, matBezel);
  underTray.position.set(0, L.footH + 0.002 * S, 0);
  animGroup.add(underTray);
  underTrayGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.034 * S, 0.005 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.padW * 0.5 - 0.052 * S), L.footH * 0.5 + 0.001 * S, sz * (L.padD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Illuminated diffuser bed + full-bleed tracing grid decal inside recess
  const diffuserGeo = makeRoundedBox(L.innerW - 0.006 * S, L.diffuserH, L.innerD - 0.006 * S, 0.002 * S, 1, smoothVal);
  const diffuserMesh = markNamedPart(makeMesh('pad_led_diffuser', diffuserGeo, matDiffuserBase));
  diffuserMesh.position.set(0, L.diffuserTopY - L.diffuserH * 0.5, 0);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  mountSurfaceDecal('pad_tracing_grid', diffuserMesh, matDiffuserDecal, [L.innerW - 0.010 * S, L.innerD - 0.010 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Recessed satin bezel accent strips along left/front edges
  const bezelTrimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, 0.005 * S, 0.012 * S, 0.002 * S, 1, smoothVal));
  const bezelTrimFront = makeMesh('pad_front_bezel_strip', bezelTrimFrontGeo, matBezel);
  bezelTrimFront.position.set(0, L.chassisTopY + 0.0015 * S, L.padD * 0.5 - L.bezelW * 0.5);
  animGroup.add(bezelTrimFront);
  bezelTrimFrontGeo.dispose();

  // Front-left capacitive touch power button, brightness indicators & dimmer buttons
  const ctrlX = -L.padW * 0.5 + L.bezelW * 0.5;
  const rPower = 0.011 * S;
  const powerRingGeo = makeLatheProfile([
    [0, 0], [rPower, 0], [rPower, 0.004 * S], [rPower * 0.85, 0.0055 * S], [0, 0.0055 * S]
  ], 16);
  const powerBtn = markNamedPart(makeMesh('pad_power_button', powerRingGeo, matMetal));
  powerBtn.position.set(ctrlX, L.chassisTopY - 0.001 * S, L.padD * 0.5 - 0.056 * S);
  animGroup.add(powerBtn);
  powerRingGeo.dispose();

  const powerLedGeo = makeLatheProfile([
    [0, 0], [rPower * 0.62, 0], [rPower * 0.62, 0.003 * S], [0, 0.003 * S]
  ], 14);
  const powerLed = makeMesh('pad_power_led', powerLedGeo, matLedCore, false);
  powerLed.position.set(ctrlX, L.chassisTopY + 0.0038 * S, L.padD * 0.5 - 0.056 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  const stepLedGeo = new THREE.CylinderGeometry(0.0034 * S, 0.0034 * S, 0.003 * S, 8);
  for (let i = 0; i < 3; i++) {
    const dot = makeMesh(`pad_brightness_led_${i + 1}`, stepLedGeo, matLedCore, false);
    dot.position.set(ctrlX, L.chassisTopY + 0.0015 * S, L.padD * 0.5 - (0.095 + i * 0.014) * S);
    animGroup.add(dot);
  }
  stepLedGeo.dispose();

  const dimBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.005 * S, 0.018 * S, 0.002 * S, 1, smoothVal));
  for (const [idx, dz] of [[1, -0.145], [2, -0.172]]) {
    const dimBtn = makeMesh(`pad_dimmer_btn_${idx}`, dimBtnGeo, matBezel);
    dimBtn.position.set(ctrlX, L.chassisTopY + 0.0015 * S, L.padD * 0.5 + dz * S);
    animGroup.add(dimBtn);
  }
  dimBtnGeo.dispose();

  // Left-side USB-C port collar
  const usbPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.013 * S, 0.028 * S, 0.003 * S, 1, smoothVal));
  const usbPort = markNamedPart(makeMesh('pad_usbc_port', usbPortGeo, matMetal));
  usbPort.position.set(-L.padW * 0.5 - 0.002 * S, L.footH + L.padH * 0.5, -L.padD * 0.22);
  animGroup.add(usbPort);
  usbPortGeo.dispose();

  // Rear-edge spine bar, cooling vent ribs & spec badge (back_34 detail)
  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW * 0.86, 0.016 * S, 0.014 * S, 0.004 * S, 1, smoothVal));
  const rearSpine = markNamedPart(makeMesh('pad_rear_spine', rearSpineGeo, matBezel));
  rearSpine.position.set(0, L.footH + L.padH * 0.52, -L.padD * 0.5 - 0.003 * S);
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  mountSurfaceDecal('pad_rear_spec_plate', rearSpine, matRearSpecDecal, [0.16 * S, 0.012 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ventRibGeo = makeRoundedBox(0.036 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    for (let vi = 0; vi < 2; vi++) {
      const rib = makeMesh(`pad_rear_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, ventRibGeo, matMetal);
      rib.position.set(sx * (0.12 + vi * 0.046) * S, L.footH + L.padH * 0.52, -L.padD * 0.5 - 0.008 * S);
      animGroup.add(rib);
    }
  }
  ventRibGeo.dispose();

  // Twin brushed-steel barrel hinge knuckles bridging chassis and lid_pivot
  const rHinge = 0.009 * S;
  const hingeLen = 0.056 * S;
  const hingeBarrelGeo = makeLatheProfile([
    [0, -hingeLen * 0.5], [rHinge, -hingeLen * 0.5], [rHinge, hingeLen * 0.5], [0, hingeLen * 0.5]
  ], 14);
  const hingeMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const hx = sx * L.padW * 0.30;
    const barrel = makeMesh(`pad_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matMetal);
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(barrel);

    const mountBlock = makeMesh(`pad_hinge_mount_${sx > 0 ? 'l' : 'r'}`, hingeMountGeo, matBezel);
    mountBlock.position.set(hx, L.chassisTopY + 0.002 * S, L.lidHingeZ + 0.010 * S);
    animGroup.add(mountBlock);
  }
  hingeBarrelGeo.dispose();
  hingeMountGeo.dispose();

  // Hinged translucent acrylic clamping cover (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const frameW = L.padW - 0.016 * S;
  const frameD = L.padD - 0.012 * S;
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, L.lidFrameH, L.lidRailW, 0.003 * S, 1, smoothVal));
  const rearRail = markNamedPart(makeMesh('lid_rail_rear', rearRailGeo, matMetal));
  rearRail.position.set(0, 0, L.lidRailW * 0.5 + 0.004 * S);
  lidOffset.add(rearRail);

  const frontRail = makeMesh('lid_rail_front', rearRailGeo, matMetal);
  frontRail.position.set(0, 0, frameD - L.lidRailW * 0.5);
  lidOffset.add(frontRail);
  rearRailGeo.dispose();

  const sideRailLen = frameD - L.lidRailW * 2 - 0.002 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidFrameH, sideRailLen, 0.003 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
    sideRail.position.set(sx * (frameW * 0.5 - L.lidRailW * 0.5), 0, L.lidRailW + 0.004 * S + sideRailLen * 0.5);
    lidOffset.add(sideRail);
  }
  sideRailGeo.dispose();

  // Crystal-clear protective acrylic clamping pane inside frame rails
  const glassPaneW = frameW - L.lidRailW * 2 + 0.004 * S;
  const glassPaneD = sideRailLen + 0.004 * S;
  const glassGeo = makeRoundedBox(glassPaneW, 0.004 * S, glassPaneD, 0.001 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('lid_acrylic_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, 0, L.lidRailW + 0.004 * S + sideRailLen * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  // Front lift thumb-tab, twin magnetic clamp pucks & rubber cushion bumpers on lid
  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, smoothVal));
  const liftTab = markNamedPart(makeMesh('lid_lift_tab', liftTabGeo, matAccent));
  liftTab.position.set(0, 0, frameD + 0.008 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const rMagnet = 0.014 * S;
  const magnetPuckGeo = makeLatheProfile([
    [0, 0], [rMagnet, 0], [rMagnet, 0.007 * S], [rMagnet * 0.86, 0.009 * S], [0, 0.009 * S]
  ], 14);
  const bumperGeo = new THREE.CylinderGeometry(0.006 * S, 0.007 * S, L.lidGapY, 8);
  for (const sx of [-1, 1]) {
    const puck = makeMesh(`lid_magnet_puck_${sx > 0 ? 'l' : 'r'}`, magnetPuckGeo, matBezel);
    puck.position.set(sx * (frameW * 0.34), L.lidFrameH * 0.5 - 0.001 * S, frameD - L.lidRailW * 0.5);
    lidOffset.add(puck);

    const bumper = makeMesh(`lid_rubber_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (frameW * 0.44), -L.lidFrameH * 0.5 - L.lidGapY * 0.5 + 0.001 * S, frameD - L.lidRailW * 0.5);
    lidOffset.add(bumper);
  }
  magnetPuckGeo.dispose();
  bumperGeo.dispose();

  // Optional Accessory Kit: Right-side magnetic stylus dock + 2 pens & Left-side USB-C dimmer cable
  if (hasAccessoryKit) {
    const dockW = 0.068 * S;
    const dockH = 0.022 * S;
    const dockD = L.padD * 0.72;
    const dockX = L.padW * 0.5 + dockW * 0.5 + 0.006 * S;
    const dockGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(dockW, dockH, dockD, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' })
    );
    const penDock = markNamedPart(makeMesh('pad_stylus_dock', dockGeo, matBezel));
    penDock.position.set(dockX, dockH * 0.5, 0);
    animGroup.add(penDock);
    dockGeo.dispose();

    // Twin magnetic bridge lugs connecting pad chassis to stylus dock
    for (const sz of [-1, 1]) {
      const bz = sz * dockD * 0.32;
      makeStrutBetween(
        `pad_dock_bridge_${sz > 0 ? 'f' : 'b'}`,
        [L.padW * 0.5 - 0.008 * S, dockH * 0.55, bz],
        [dockX - dockW * 0.5 + 0.008 * S, dockH * 0.55, bz],
        0.006 * S,
        matMetal,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Sculpted drawing stylus resting in left groove of dock
    const rStylus = 0.0062 * S;
    const stylusLen = dockD * 0.78;
    const stylusGeo = makeLatheProfile([
      [0, -stylusLen * 0.5],
      [rStylus * 0.22, -stylusLen * 0.44],
      [rStylus, -stylusLen * 0.32],
      [rStylus, stylusLen * 0.42],
      [rStylus * 0.78, stylusLen * 0.5],
      [0, stylusLen * 0.5]
    ], 12);
    const stylus = markNamedPart(makeMesh('pad_drawing_stylus', stylusGeo, matAccent));
    stylus.rotation.x = Math.PI * 0.5;
    stylus.position.set(dockX - 0.012 * S, dockH - 0.004 * S, 0);
    animGroup.add(stylus);
    stylusGeo.dispose();

    // Chunky fineliner pen resting in right groove of dock
    const rPen = 0.0068 * S;
    const penLen = dockD * 0.70;
    const penGeo = makeLatheProfile([
      [0, -penLen * 0.5],
      [rPen * 0.85, -penLen * 0.48],
      [rPen, -penLen * 0.10],
      [rPen * 1.12, -penLen * 0.08],
      [rPen * 1.12, penLen * 0.45],
      [rPen * 0.8, penLen * 0.5],
      [0, penLen * 0.5]
    ], 12);
    const fineliner = makeMesh('pad_fineliner_pen', penGeo, matMetal);
    fineliner.rotation.x = Math.PI * 0.5;
    fineliner.position.set(dockX + 0.012 * S, dockH - 0.004 * S, -0.008 * S);
    animGroup.add(fineliner);
    penGeo.dispose();

    // Left-side USB-C plug, braided cable & inline rotary dimmer controller
    const plugZ = -L.padD * 0.22;
    const plugX = -L.padW * 0.5 - 0.018 * S;
    const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, smoothVal));
    const usbPlug = makeMesh('pad_usbc_plug', plugGeo, matRubber);
    usbPlug.position.set(plugX, L.footH + L.padH * 0.5, plugZ);
    animGroup.add(usbPlug);
    plugGeo.dispose();

    const puckX = -L.padW * 0.5 - 0.11 * S;
    const puckZ = L.padD * 0.06;
    const puckH = 0.020 * S;
    const dimmerPuckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, puckH, 0.088 * S, 0.008 * S, 1, smoothVal));
    const dimmerPuck = markNamedPart(makeMesh('pad_inline_dimmer', dimmerPuckGeo, matBezel));
    dimmerPuck.position.set(puckX, puckH * 0.5, puckZ);
    animGroup.add(dimmerPuck);
    dimmerPuckGeo.dispose();

    const rKnob = 0.017 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob, 0], [rKnob, 0.011 * S], [rKnob * 0.86, 0.013 * S], [0, 0.013 * S]
    ], 16);
    const dimmerKnob = makeMesh('pad_dimmer_knob', knobGeo, matMetal);
    dimmerKnob.position.set(puckX, puckH - 0.001 * S, puckZ + 0.008 * S);
    animGroup.add(dimmerKnob);
    knobGeo.dispose();

    const dimmerLedGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.003 * S, 8);
    const dimmerLed = makeMesh('pad_dimmer_led', dimmerLedGeo, matLedCore, false);
    dimmerLed.position.set(puckX, puckH + 0.001 * S, puckZ - 0.026 * S);
    animGroup.add(dimmerLed);
    dimmerLedGeo.dispose();

    const rCable = 0.0042 * S;
    const cablePts = [
      [plugX - 0.012 * S, L.footH + L.padH * 0.5, plugZ],
      [plugX - 0.052 * S, rCable * 2.2, plugZ + 0.010 * S],
      [puckX - 0.004 * S, rCable * 1.4, (plugZ + puckZ) * 0.5],
      [puckX, puckH * 0.45, puckZ - 0.040 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, rCable, 14, 8, { profile: 'round', capEnds: true });
    const cableMesh = makeMesh('pad_usbc_cable', cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const tailPts = [
      [puckX, puckH * 0.45, puckZ + 0.040 * S],
      [puckX - 0.012 * S, rCable * 1.3, puckZ + 0.088 * S],
      [puckX + 0.024 * S, rCable * 1.2, puckZ + 0.132 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, rCable, 10, 8, { profile: 'round', capEnds: true });
    const tailMesh = makeMesh('pad_cable_tail', tailGeo, matRubber);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.diffuserTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidFrameH * 0.5, L.padD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pad_body',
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