// Asset: street_drop_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Street-side postal/courier drop box with pull-down chute flap, recessed service door, and optional drive-up snorkel.

export const meta = {
  id: 'street_drop_box',
  name: 'Street Drop Box',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'mail_drop', 'customizable_colorway'],
  sceneTags: ['street', 'city', 'mailbox', 'dropbox', 'postal', 'courier', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed upper mail chute bay for letters, parcels, or pickup drops',
    top_stack: 'Top center of the domed roof crown for stacking small urban props or birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'postal_blue',
      options: ['postal_blue', 'royal_crimson', 'express_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.00,
      max: 1.45,
      step: 0.05
    },
    hasDriveUpSnorkel: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Postal Blue',
      values: { colorway: 'postal_blue', accentColor: '', boxHeight: 1.22, hasDriveUpSnorkel: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crimson Walk-Up',
      values: { colorway: 'royal_crimson', accentColor: '', boxHeight: 1.00, hasDriveUpSnorkel: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Express Drop Box',
      values: { colorway: 'express_amber', accentColor: '', boxHeight: 1.45, hasDriveUpSnorkel: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Curbside Beacon',
      values: { colorway: 'postal_blue', accentColor: '#00E5FF', boxHeight: 1.25, hasDriveUpSnorkel: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pedestrian Pillar Box',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', boxHeight: 1.15, hasDriveUpSnorkel: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'curbside_newspaper_rack',
    'urban_street_trash_bin',
    'sidewalk_parking_meter',
    'corner_street_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['postal_blue', 'royal_crimson', 'express_amber'], 'postal_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 1.00, 1.45, 1.22);
  const hasDriveUpSnorkel = options.hasDriveUpSnorkel !== undefined ? Boolean(options.hasDriveUpSnorkel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasDriveUpSnorkel, openAmount, nightMode, scale: scaleVal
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
    postal_blue: {
      body: '#26569E',
      bodyDark: '#1A3B70',
      trim: '#363E4A',
      hardware: '#C6D0DC',
      brass: '#D4A24C',
      badgeBg: '#173461',
      badgeStroke: '#F2F6FC',
      glow: '#00E5FF',
      label: 'POST'
    },
    royal_crimson: {
      body: '#B82E3A',
      bodyDark: '#821D27',
      trim: '#2F343D',
      hardware: '#D6B15C',
      brass: '#E2B857',
      badgeBg: '#6B141D',
      badgeStroke: '#FFF2D6',
      glow: '#FF9E2C',
      label: 'MAIL'
    },
    express_amber: {
      body: '#D9822B',
      bodyDark: '#A15B18',
      trim: '#2E343D',
      hardware: '#B8C4D0',
      brass: '#E6B84C',
      badgeBg: '#2A313B',
      badgeStroke: '#FFD166',
      glow: '#FF9E2C',
      label: 'DROP'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.postal_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = boxHeight * S;
  const footH = 0.026 * S;
  const legH = 0.22 * S;
  const plinthH = 0.058 * S;
  const roofBaseH = 0.042 * S;
  const roofArchH = 0.135 * S;
  const cabinetH = Math.max(0.56 * S, totalH - footH - legH - plinthH - roofBaseH - roofArchH);
  const lowerH = cabinetH * 0.62;
  const upperH = cabinetH * 0.38;
  const bodyW = 0.56 * S;
  const bodyD = 0.52 * S;
  const plinthY = footH + legH;
  const lowerBotY = plinthY + plinthH;
  const lowerCenterY = lowerBotY + lowerH * 0.5;
  const upperBotY = lowerBotY + lowerH;
  const upperCenterY = upperBotY + upperH * 0.5;
  const roofBotY = upperBotY + upperH;
  const roofTopY = roofBotY + roofBaseH + roofArchH;
  const chuteBorder = 0.052 * S;
  const chuteW = bodyW - chuteBorder * 2;
  const chuteH = upperH - chuteBorder * 2;
  const chuteBotY = upperBotY + chuteBorder;
  const doorBorder = 0.056 * S;
  const doorW = bodyW - doorBorder * 2;
  const doorH = lowerH - doorBorder * 2;
  const smoothness = Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.35));

  const L = strictLayout({
    S, totalH, footH, legH, plinthH, roofBaseH, roofArchH,
    cabinetH, lowerH, upperH, bodyW, bodyD,
    plinthY, lowerBotY, lowerCenterY, upperBotY, upperCenterY, roofBotY, roofTopY,
    chuteBorder, chuteW, chuteH, chuteBotY, doorBorder, doorW, doorH,
    smoothness, hasDriveUpSnorkel
  });

  const matBody = makeMat('mat_dropbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.44,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBodyDark = makeMat('mat_dropbox_recess', 'primary_surface', {
    color: pal.bodyDark, roughness: 0.52, metalness: 0.22, hdrMetalness: 0.38
  });
  const matTrim = makeMat('mat_dropbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.34, hdrMetalness: 0.56,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_dropbox_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_dropbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dropbox_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_dropbox_paper', 'cloth_accent', {
    color: '#F5EFE0', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMailbag = makeMat('mat_dropbox_mailbag', 'cloth_accent', {
    color: '#7A6852', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_dropbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.postal_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dropbox_body) matByName.mat_dropbox_body.color.set(p.body);
    if (matByName.mat_dropbox_recess) matByName.mat_dropbox_recess.color.set(p.bodyDark);
    if (matByName.mat_dropbox_trim) matByName.mat_dropbox_trim.color.set(p.trim);
    if (matByName.mat_dropbox_hardware) matByName.mat_dropbox_hardware.color.set(p.hardware);
    if (matByName.mat_dropbox_brass) matByName.mat_dropbox_brass.color.set(p.brass);
    if (matByName.mat_dropbox_glow) {
      matByName.mat_dropbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dropbox_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_dropbox_glow, gHex, 1.45);
    }
  });

  // 1. Base Feet, Anchor Bolts, 4 Sturdy Legs & Cross-Braces
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.014 * S, 6);
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.legH + 0.024 * S, 0.062 * S, 0.012 * S, 2, L.smoothness, 0.90));
  const legX = L.bodyW * 0.5 - 0.056 * S;
  const legZ = L.bodyD * 0.5 - 0.056 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const footPad = makeMesh(`dropbox_foot_${tag}`, footPadGeo, matRubber);
      footPad.position.set(sx * legX, L.footH * 0.5, sz * legZ);
      animGroup.add(footPad);

      const bolt = makeMesh(`dropbox_anchor_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * (legX + 0.028 * S), L.footH + 0.005 * S, sz * (legZ + 0.028 * S));
      animGroup.add(bolt);

      const leg = makeMesh(`dropbox_leg_${tag}`, legGeo, matTrim);
      leg.position.set(sx * legX, L.footH + L.legH * 0.5 + 0.006 * S, sz * legZ);
      animGroup.add(leg);
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();
  legGeo.dispose();

  const braceY = L.footH + L.legH * 0.46;
  const braceXGeo = makeRoundedBox(legX * 2 - 0.02 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const braceZGeo = makeRoundedBox(0.026 * S, 0.028 * S, legZ * 2 - 0.02 * S, 0.006 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const bx = makeMesh(`dropbox_brace_fb_${sz > 0 ? 'f' : 'b'}`, braceXGeo, matTrim);
    bx.position.set(0, braceY, sz * legZ);
    animGroup.add(bx);
  }
  for (const sx of [-1, 1]) {
    const bz = makeMesh(`dropbox_brace_lr_${sx > 0 ? 'l' : 'r'}`, braceZGeo, matTrim);
    bz.position.set(sx * legX, braceY + 0.008 * S, 0);
    animGroup.add(bz);
  }
  braceXGeo.dispose();
  braceZGeo.dispose();

  // 2. Stepped Base Plinth Skirt
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.plinthH, L.bodyD + 0.036 * S, 0.016 * S, 2, L.smoothness, 0.96));
  const plinthMesh = markNamedPart(makeMesh('dropbox_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 3. Lower Cabinet Body (True Hollow Front Bay for Service Door)
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, L.doorBorder, 0.16 * S, 0.016 * S, { upAxis: '+z' });
  const lowerBody = markNamedPart(makeMesh('dropbox_lower_body', lowerGeo, matBody));
  lowerBody.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerBody);
  lowerGeo.dispose();

  // Interior canvas mailbag inside recessed lower bay
  const mailbagGeo = makeRoundedBox(L.doorW * 0.72, L.doorH * 0.62, 0.11 * S, 0.032 * S, 2, 2.2, 0.88);
  const mailbag = makeMesh('dropbox_interior_mailbag', mailbagGeo, matMailbag);
  mailbag.position.set(0, L.lowerBotY + L.doorBorder + L.doorH * 0.34, L.bodyD * 0.5 - 0.095 * S);
  animGroup.add(mailbag);
  mailbagGeo.dispose();

  // Lower Service Collection Door (hinged on viewer-left -X edge, opens outward around -Y)
  const doorHingeX = -L.doorW * 0.5 + 0.006 * S;
  const doorHingeZ = L.bodyD * 0.5 - 0.012 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.lowerCenterY, doorHingeZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: 0
  }));

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.012 * S, L.doorH - 0.012 * S, 0.024 * S, 0.008 * S, 2, L.smoothness));
  const doorPanel = markNamedPart(makeMesh('dropbox_service_door', doorPanelGeo, matBody));
  doorPanel.position.set((L.doorW - 0.012 * S) * 0.5, 0, 0.004 * S);
  doorPivot.add(doorPanel);
  doorPanelGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.056 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const knuckle = makeMesh(`dropbox_door_hinge_${hi}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(-0.006 * S, hy, 0.014 * S);
    doorPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lockEscGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.016 * S, 0.008 * S, 1, 2.5));
  const lockEsc = makeMesh('dropbox_lock_plate', lockEscGeo, matHardware);
  lockEsc.position.set(L.doorW - 0.058 * S, 0.02 * S, 0.018 * S);
  doorPivot.add(lockEsc);
  lockEscGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.016 * S, 10);
  const lockCyl = makeMesh('dropbox_lock_cylinder', lockCylGeo, matBrass);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(L.doorW - 0.058 * S, 0.02 * S, 0.026 * S);
  doorPivot.add(lockCyl);
  lockCylGeo.dispose();

  // Front Postal Emblem Decal on Service Door
  const matFrontBadge = makeCanvasDecal('mat_dropbox_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeStroke;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    // Stylized envelope icon
    const ex = w * 0.22;
    const ey = h * 0.24;
    const ew = w * 0.56;
    const eh = h * 0.36;
    ctx2d.strokeStyle = pal.badgeStroke;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(ex, ey, ew, eh);
    ctx2d.beginPath();
    ctx2d.moveTo(ex, ey);
    ctx2d.lineTo(w * 0.5, ey + eh * 0.58);
    ctx2d.lineTo(ex + ew, ey);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.badgeStroke;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${pal.label} EXPRESS`, w * 0.5, h * 0.78, w - 56);
  }, { width: 384, height: 256, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('dropbox_front_emblem', doorPanel, matFrontBadge, [L.doorW * 0.68, L.doorH * 0.48], {
    face: '+z',
    offsetUV: [-0.015 * S, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorPivot
  });

  // 4. Upper Chute Housing (True Hollow +Z Recessed Throat)
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, L.chuteBorder, 0.20 * S, 0.016 * S, { upAxis: '+z' });
  const upperBody = markNamedPart(makeMesh('dropbox_upper_body', upperGeo, matBody));
  upperBody.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperBody);
  upperGeo.dispose();

  // Mid-belt Divider Trim Band between Lower and Upper Sections
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, 0.026 * S, L.bodyD + 0.022 * S, 0.008 * S, 1, 2.5));
  const beltMesh = makeMesh('dropbox_mid_belt', beltGeo, matTrim);
  beltMesh.position.set(0, L.upperBotY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  // Interior Stacked Letters inside Upper Chute Recess
  const letterGeo = makeRoundedBox(0.14 * S, 0.014 * S, 0.095 * S, 0.003 * S, 1, 2.2);
  const stampGeo = makeRoundedBox(0.024 * S, 0.004 * S, 0.024 * S, 0.001 * S, 1, 2.0);
  for (const [li, lx, ly, lz, ry] of [
    [1, -0.055 * S, L.chuteBotY + 0.014 * S, L.bodyD * 0.5 - 0.105 * S, 0.16],
    [2, 0.048 * S, L.chuteBotY + 0.026 * S, L.bodyD * 0.5 - 0.095 * S, -0.22],
    [3, -0.006 * S, L.chuteBotY + 0.038 * S, L.bodyD * 0.5 - 0.112 * S, 0.07]
  ]) {
    const letter = makeMesh(`dropbox_letter_${li}`, letterGeo, matPaper);
    letter.position.set(lx, ly, lz);
    letter.rotation.set(0.06 * li, ry, 0);
    animGroup.add(letter);

    const stamp = makeMesh(`dropbox_letter_stamp_${li}`, stampGeo, matBrass);
    stamp.position.set(lx + 0.042 * S, ly + 0.008 * S, lz - 0.022 * S);
    stamp.rotation.set(0.06 * li, ry, 0);
    animGroup.add(stamp);
  }
  letterGeo.dispose();
  stampGeo.dispose();

  // 5. Articulated Pull-Down Mail Chute Flap (lever_pivot at bottom lip of upper recess)
  const chutePivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.chuteBotY + 0.008 * S, L.bodyD * 0.5 - 0.014 * S], {
    role: 'chute_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 56] },
    defaultOpenRatio: openAmount
  }));
  const chuteOffset = makeOffsetGroup(chutePivot, 'chute_open_offset', { rot: [openAmount * 0.88, 0, 0] });

  const flapW = L.chuteW - 0.016 * S;
  const flapH = L.chuteH - 0.016 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.024 * S, 0.008 * S, 2, L.smoothness));
  const flapMesh = markNamedPart(makeMesh('dropbox_chute_flap', flapGeo, matBodyDark));
  flapMesh.position.set(0, flapH * 0.5, 0.004 * S);
  chuteOffset.add(flapMesh);
  flapGeo.dispose();

  // Side Baffle Cheeks (slide smoothly out of the recessed chute throat)
  const cheekPts = [[0, 0], [0, flapH * 0.86], [-0.11 * S, 0.018 * S]];
  const cheekGeo = makeBeveledExtrude(cheekPts, 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`dropbox_chute_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sx * (flapW * 0.5 - 0.012 * S), 0.006 * S, -0.004 * S);
    chuteOffset.add(cheek);
  }
  cheekGeo.dispose();

  // Chunky U-Shaped Cast Aluminum Pull Handle Bar
  const handleHalfW = flapW * 0.34;
  const handleY = flapH * 0.72;
  const handleGeo = makeTaperedTube(
    [
      [-handleHalfW, handleY, 0.008 * S],
      [-handleHalfW, handleY, 0.056 * S],
      [handleHalfW, handleY, 0.056 * S],
      [handleHalfW, handleY, 0.008 * S]
    ],
    0.013 * S, 20, 10, { profile: 'round' }
  );
  const handleMesh = markNamedPart(makeMesh('dropbox_pull_handle', handleGeo, matHardware));
  chuteOffset.add(handleMesh);
  handleGeo.dispose();

  const capGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.014 * S, 10);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`dropbox_handle_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(sx * handleHalfW, handleY, 0.016 * S);
    chuteOffset.add(cap);
  }
  capGeo.dispose();

  // "PULL DOWN" Stencil Decal on Chute Flap
  const matPullDecal = makeCanvasDecal('mat_dropbox_pull_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeStroke;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeStroke;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULL DOWN', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 72, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('dropbox_pull_label', flapMesh, matPullDecal, [flapW * 0.66, flapH * 0.28], {
    face: '+z',
    offsetUV: [0, -flapH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: chuteOffset
  });

  // 6. Overhanging Rain Visor Brow & Recessed Night LED Strip
  const browPts = [[0, 0], [0.105 * S, -0.028 * S], [0.105 * S, -0.048 * S], [0, -0.036 * S]];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, L.bodyW + 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const browMesh = markNamedPart(makeMesh('dropbox_rain_visor', browGeo, matBody));
  browMesh.position.set(0, L.roofBotY + 0.008 * S, L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const ledGeo = makeRoundedBox(L.chuteW * 0.72, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('dropbox_night_led', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.roofBotY - 0.030 * S, L.bodyD * 0.5 + 0.028 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  // 7. Domed Vaulted Postal Roof + Top Rain Ribs + Crown Cap
  const roofGeo = makeVaultedChestBox(L.bodyW + 0.028 * S, L.bodyW - 0.016 * S, L.roofBaseH, L.bodyD + 0.028 * S, L.bodyD - 0.016 * S, L.roofArchH);
  const roofMesh = markNamedPart(makeMesh('dropbox_dome_roof', roofGeo, matBody));
  roofMesh.position.set(0, L.roofBotY + L.roofBaseH * 0.5, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.038 * S, 0.034 * S, L.roofBaseH + 0.008 * S, L.bodyD + 0.036 * S, L.bodyD - 0.006 * S, L.roofArchH + 0.010 * S));
  for (const [ri, rx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const rib = makeMesh(`dropbox_roof_rib_${ri}`, roofRibGeo, matTrim);
    rib.position.set(rx, L.roofBotY + L.roofBaseH * 0.5, 0);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.09 * S, 0.008 * S, 1, 2.4));
  const crownCap = makeMesh('dropbox_roof_crown_cap', crownCapGeo, matBrass);
  crownCap.position.set(0, L.roofTopY - 0.004 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  // 8. Side Collection Schedule Placard (-X face, always present for 360-degree detail)
  const schedFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.28 * S, 0.22 * S, 0.006 * S, 1, 2.4));
  const schedFrame = markNamedPart(makeMesh('dropbox_schedule_frame', schedFrameGeo, matHardware));
  schedFrame.position.set(-L.bodyW * 0.5 - 0.006 * S, L.lowerCenterY + 0.05 * S, 0);
  animGroup.add(schedFrame);
  schedFrameGeo.dispose();

  const matSchedule = makeCanvasDecal('mat_dropbox_schedule_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COLLECTION', w * 0.5, 29, w - 24);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MON-FRI  17:00', 22, 108, w - 44);
    ctx2d.fillText('SAT      13:00', 22, 154, w - 44);
    ctx2d.fillText('SUN     CLOSED', 22, 200, w - 44);
    ctx2d.strokeStyle = '#C8CDD6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 130); ctx2d.lineTo(w - 20, 130);
    ctx2d.moveTo(20, 176); ctx2d.lineTo(w - 20, 176);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('dropbox_schedule_decal', schedFrame, matSchedule, [0.185 * S, 0.24 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Back-3/4 Polish (-Z Stiffening Ribs, Rivets & Asset Serial Plate)
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cabinetH * 0.86, 0.022 * S, 0.006 * S, 1, 2.4));
  for (const [bi, bx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const bRib = makeMesh(`dropbox_back_rib_${bi}`, backRibGeo, matBodyDark);
    bRib.position.set(bx, L.lowerBotY + L.cabinetH * 0.5, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(bRib);
  }
  backRibGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [[1, L.lowerBotY + 0.06 * S], [2, L.roofBotY - 0.04 * S]]) {
      const rBack = makeMesh(`dropbox_back_rivet_${sx > 0 ? 'l' : 'r'}_${ri}`, rivetGeo, matHardware);
      rBack.position.set(sx * (L.bodyW * 0.5 - 0.04 * S), ry, -L.bodyD * 0.5 - 0.006 * S);
      animGroup.add(rBack);
    }
  }
  rivetGeo.dispose();

  const serialPlateGeo = makeRoundedBox(0.18 * S, 0.082 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const serialPlate = makeMesh('dropbox_serial_plate', serialPlateGeo, matTrim);
  serialPlate.position.set(0, L.upperCenterY - 0.02 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(serialPlate);
  serialPlateGeo.dispose();

  const matSerial = makeCanvasDecal('mat_dropbox_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOX #04-882', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 112, roughness: 0.48, metalness: 0.25 });

  mountSurfaceDecal('dropbox_serial_decal', serialPlate, matSerial, [0.155 * S, 0.064 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Optional Drive-Up Curbside Snorkel Chute (+X Hero Asymmetry) + Night Beacon Pod (-X Shoulder)
  if (L.hasDriveUpSnorkel) {
    const snorkelY = L.upperCenterY + 0.015 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.16 * S, 0.21 * S, 0.010 * S, 1, 2.4));
    const collar = markNamedPart(makeMesh('dropbox_snorkel_collar', collarGeo, matTrim));
    collar.position.set(L.bodyW * 0.5 + 0.008 * S, snorkelY, 0.02 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    const snorkelTubeGeo = makeTaperedTube(
      [
        [L.bodyW * 0.5 - 0.01 * S, snorkelY, 0.02 * S],
        [L.bodyW * 0.5 + 0.11 * S, snorkelY + 0.02 * S, 0.02 * S],
        [L.bodyW * 0.5 + 0.22 * S, snorkelY + 0.055 * S, 0.02 * S]
      ],
      [0.068 * S, 0.064 * S, 0.062 * S],
      14, 12, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] }
    );
    const snorkelTube = markNamedPart(makeMesh('dropbox_snorkel_chute', snorkelTubeGeo, matBody));
    animGroup.add(snorkelTube);
    snorkelTubeGeo.dispose();

    const mouthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.072 * S, 0.145 * S, 0.185 * S, 0.020 * S, 0.052 * S, 0.008 * S, { upAxis: '+x' }));
    const mouth = makeMesh('dropbox_snorkel_mouth', mouthGeo, matBodyDark);
    mouth.position.set(L.bodyW * 0.5 + 0.235 * S, snorkelY + 0.058 * S, 0.02 * S);
    animGroup.add(mouth);
    mouthGeo.dispose();

    const rubberFlapGeo = makeRoundedBox(0.012 * S, 0.095 * S, 0.135 * S, 0.003 * S, 1, 2.2);
    const rubberFlap = makeMesh('dropbox_snorkel_flap', rubberFlapGeo, matRubber);
    rubberFlap.position.set(L.bodyW * 0.5 + 0.252 * S, snorkelY + 0.058 * S, 0.02 * S);
    animGroup.add(rubberFlap);
    rubberFlapGeo.dispose();

    const strut = makeStrutBetween(
      'dropbox_snorkel_strut',
      [L.bodyW * 0.5 - 0.01 * S, snorkelY - 0.15 * S, 0.02 * S],
      [L.bodyW * 0.5 + 0.175 * S, snorkelY + 0.005 * S, 0.02 * S],
      0.015 * S, matTrim, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(strut);

    // Asymmetric Curbside Night Reflector Beacon on Upper-Left Shoulder
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.058 * S, 0.008 * S, 1, 2.4));
    const beaconBase = makeMesh('dropbox_beacon_housing', beaconBaseGeo, matTrim);
    beaconBase.position.set(-L.bodyW * 0.5 - 0.014 * S, L.upperCenterY + 0.04 * S, 0.09 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const beaconLens = makeMesh('dropbox_beacon_lens', beaconLensGeo, matGlow, false);
    beaconLens.position.set(-L.bodyW * 0.5 - 0.032 * S, L.upperCenterY + 0.04 * S, 0.09 * S);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();
  }

  // 11. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.chuteBotY + 0.055 * S, L.bodyD * 0.5 - 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dropbox_body',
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