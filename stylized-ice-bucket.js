// Asset: stylized_ice_bucket | Pack: holiday | OpenPoly3D V1.0 Recipe
// Insulated hospitality & party ice bucket with hinged domed lid, swinging bail handle, faceted ice cubes, and side tongs.

export const meta = {
  id: 'stylized_ice_bucket',
  name: 'Stylized Ice Bucket',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['holiday', 'party', 'bar', 'ice_bucket', 'chiller', 'prop', 'beverage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated bucket cavity for chilled bottles, cans, or ice-frost VFX',
    top_stack: 'Top center of closed lid finial for stacking coasters or small party props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_chrome',
      options: ['brushed_chrome', 'champagne_brass', 'emerald_lounge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasIceAndTongs: {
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
      label: 'Brushed Chrome Party Chiller',
      values: { colorway: 'brushed_chrome', accentColor: '', bucketHeight: 0.36, hasIceAndTongs: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Brass Bucket',
      values: { colorway: 'champagne_brass', accentColor: '', bucketHeight: 0.28, hasIceAndTongs: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champagne Ice Cooler',
      values: { colorway: 'champagne_brass', accentColor: '', bucketHeight: 0.46, hasIceAndTongs: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'LED Lounge Ice Chiller',
      values: { colorway: 'emerald_lounge', accentColor: '#00E5FF', bucketHeight: 0.38, hasIceAndTongs: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Empty Emerald Cooler',
      values: { colorway: 'emerald_lounge', accentColor: '#FF9E2C', bucketHeight: 0.42, hasIceAndTongs: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'champagne_flute_pair',
    'festive_cocktail_shaker',
    'holiday_serving_tray',
    'tabletop_string_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_chrome', 'champagne_brass', 'emerald_lounge'], 'brushed_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.28, 0.48, 0.36);
  const hasIceAndTongs = options.hasIceAndTongs !== undefined ? Boolean(options.hasIceAndTongs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasIceAndTongs, openAmount, nightMode, scale: scaleVal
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
    brushed_chrome:  { body: '#B8C4D0', trim: '#D4A24C', leather: '#5A3A22', rubber: '#2E333B', liner: '#DCE6F0', led: '#00E5FF', iceBed: '#CFEFFF' },
    champagne_brass: { body: '#D4A24C', trim: '#E8CC82', leather: '#6E4726', rubber: '#322B26', liner: '#E6EEF5', led: '#FF9E2C', iceBed: '#D8F2FF' },
    emerald_lounge:  { body: '#2E6F40', trim: '#D4A24C', leather: '#4B2F1B', rubber: '#262D2A', liner: '#D4E4EE', led: '#00E5FF', iceBed: '#C4ECFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_chrome;
  const ledHex = resolveHex(accentColor, pal.led);
  const isEnamel = colorway === 'emerald_lounge';

  const S = scaleVal;
  const H = bucketHeight * S;
  const footH = 0.024 * S;
  const rBase = 0.128 * S;
  const rTop = 0.152 * S;
  const wallThick = 0.018 * S;
  const rInnerBot = rBase - wallThick;
  const rInnerTop = rTop - wallThick;
  const drumBotY = footH;
  const drumTopY = footH + H;
  const cavityFloorY = drumBotY + 0.032 * S;
  const rMid = (rBase + rTop) * 0.5;
  const lugY = drumBotY + H * 0.78;
  const rAtLug = rBase + (rTop - rBase) * 0.78;
  const rBail = rAtLug + 0.030 * S;
  const lidH = 0.046 * S;
  const rLidRim = rTop + 0.009 * S;
  const lidHingeY = drumTopY + 0.005 * S;
  const lidHingeZ = -(rTop + 0.012 * S);
  const segRadial = lodSeg(28, 18);

  const L = strictLayout({
    S, H, footH, rBase, rTop, wallThick, rInnerBot, rInnerTop,
    drumBotY, drumTopY, cavityFloorY, rMid, lugY, rAtLug, rBail,
    lidH, rLidRim, lidHingeY, lidHingeZ, segRadial
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body,
    roughness: isEnamel ? 0.42 : 0.28,
    metalness: isEnamel ? 0.08 : 0.54,
    hdrMetalness: isEnamel ? 0.16 : 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bucket_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_bucket_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_bucket_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRubber = makeMat('mat_bucket_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIceBed = makeMat('mat_ice_bed', 'primary_surface', {
    color: pal.iceBed,
    roughness: 0.22,
    metalness: 0.06
  });
  const matIce = makeMat('mat_ice_cube', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matLed = makeMat('mat_bucket_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_chrome;
    const gHex = rHex(applied.accentColor, p.led);
    const enamel = applied.colorway === 'emerald_lounge';
    if (matByName.mat_bucket_body) {
      matByName.mat_bucket_body.color.set(p.body);
      setBasePbr(matByName.mat_bucket_body, {
        roughness: enamel ? 0.42 : 0.28,
        metalness: enamel ? 0.08 : 0.54,
        hdrMetalness: enamel ? 0.16 : 0.88
      });
    }
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_liner) matByName.mat_bucket_liner.color.set(p.liner);
    if (matByName.mat_bucket_leather) matByName.mat_bucket_leather.color.set(p.leather);
    if (matByName.mat_bucket_rubber) matByName.mat_bucket_rubber.color.set(p.rubber);
    if (matByName.mat_ice_bed) matByName.mat_ice_bed.color.set(p.iceBed);
    if (matByName.mat_bucket_led) {
      matByName.mat_bucket_led.color.set(gHex);
      setDayEmissive(matByName.mat_bucket_led, gHex, 0.18);
      setNightEmissive(matByName.mat_bucket_led, gHex, 1.35);
    }
  });

  const evalOuterR = (yVal) => {
    const t = Math.max(0, Math.min(1, (yVal - L.drumBotY) / L.H));
    return L.rBase + (L.rTop - L.rBase) * t + Math.sin(t * Math.PI) * 0.005 * S;
  };

  // 1. Rubberized Anti-Slip Base Plinth
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase * 1.02, L.footH * 0.38],
    [L.rBase * 1.00, L.footH],
    [L.rBase * 0.94, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], L.segRadial);
  const plinthMesh = markNamedPart(makeMesh('bucket_base_plinth', plinthGeo, matRubber));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Double-Walled Hollow Insulated Drum
  const drumPts = [
    [0, L.drumBotY],
    [L.rBase * 0.98, L.drumBotY],
    [L.rBase * 1.01, L.drumBotY + L.H * 0.06],
    [evalOuterR(L.drumBotY + L.H * 0.25), L.drumBotY + L.H * 0.25],
    [evalOuterR(L.drumBotY + L.H * 0.55), L.drumBotY + L.H * 0.55],
    [evalOuterR(L.drumBotY + L.H * 0.85), L.drumBotY + L.H * 0.85],
    [L.rTop, L.drumTopY - 0.008 * S],
    [L.rTop + 0.007 * S, L.drumTopY],
    [L.rTop + 0.005 * S, L.drumTopY + 0.006 * S],
    [L.rInnerTop, L.drumTopY + 0.006 * S],
    [L.rInnerTop - 0.003 * S, L.drumTopY - 0.006 * S],
    [L.rInnerBot, L.cavityFloorY + 0.008 * S],
    [L.rInnerBot - 0.008 * S, L.cavityFloorY],
    [0, L.cavityFloorY]
  ];
  const drumGeo = makeLatheProfile(drumPts, L.segRadial);
  const drumMesh = markNamedPart(makeMesh('bucket_drum_shell', drumGeo, matBody));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // 3. Upper Polished Lip Collar & Lower Base Trim Ring
  const lipGeo = makeLatheProfile([
    [L.rInnerTop + 0.001 * S, L.drumTopY + 0.004 * S],
    [L.rTop + 0.011 * S, L.drumTopY + 0.004 * S],
    [L.rTop + 0.012 * S, L.drumTopY - 0.006 * S],
    [L.rTop + 0.006 * S, L.drumTopY - 0.014 * S],
    [L.rTop - 0.002 * S, L.drumTopY - 0.014 * S],
    [L.rInnerTop + 0.001 * S, L.drumTopY + 0.004 * S]
  ], L.segRadial);
  const lipMesh = markNamedPart(makeMesh('bucket_rim_collar', lipGeo, matTrim));
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // 4. Tactile Leather Mid-Band + Twin Brass Hoops
  const wrapY0 = L.drumBotY + L.H * 0.22;
  const wrapY1 = L.drumBotY + L.H * 0.66;
  const rW0 = evalOuterR(wrapY0);
  const rW1 = evalOuterR(wrapY1);
  const wrapGeo = makeLatheProfile([
    [rW0 - 0.002 * S, wrapY0],
    [rW0 + 0.007 * S, wrapY0 + 0.005 * S],
    [evalOuterR((wrapY0 + wrapY1) * 0.5) + 0.008 * S, (wrapY0 + wrapY1) * 0.5],
    [rW1 + 0.007 * S, wrapY1 - 0.005 * S],
    [rW1 - 0.002 * S, wrapY1],
    [rW0 - 0.002 * S, wrapY0]
  ], L.segRadial);
  const wrapMesh = markNamedPart(makeMesh('bucket_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const hoopConfigs = [
    ['bucket_hoop_lower', wrapY0 - 0.005 * S, rW0 + 0.010 * S],
    ['bucket_hoop_upper', wrapY1 + 0.005 * S, rW1 + 0.010 * S]
  ];
  for (const [hName, hy, hr] of hoopConfigs) {
    const hGeo = makeLatheProfile([
      [hr - 0.012 * S, hy - 0.009 * S],
      [hr, hy - 0.007 * S],
      [hr + 0.002 * S, hy],
      [hr, hy + 0.007 * S],
      [hr - 0.012 * S, hy + 0.009 * S],
      [hr - 0.012 * S, hy - 0.009 * S]
    ], L.segRadial);
    animGroup.add(markNamedPart(makeMesh(hName, hGeo, matTrim)));
    hGeo.dispose();
  }

  // 5. Localized LED Chiller Ring (<= 5% surface area, day/night decoupled)
  const ledY = L.drumBotY + 0.022 * S;
  const rLed = evalOuterR(ledY) + 0.004 * S;
  const ledGeo = new THREE.TorusGeometry(rLed, 0.006 * S, 8, L.segRadial);
  ledGeo.rotateX(Math.PI / 2);
  const ledMesh = markNamedPart(makeMesh('bucket_led_ring', ledGeo, matLed, false));
  ledMesh.position.set(0, ledY, 0);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 6. 4 Sculpted Vertical Fluted Accent Ribs (360-degree & back-3/4 silhouette polish)
  const ribH = (wrapY1 - wrapY0) * 0.86;
  const ribY = (wrapY0 + wrapY1) * 0.5;
  const rRib = evalOuterR(ribY) + 0.008 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, ribH, 0.014 * S, 0.004 * S, 2, 2.4));
  const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
  for (const [rIdx, ang] of ribAngles.entries()) {
    const rib = makeMesh(`bucket_flute_rib_${rIdx + 1}`, ribGeo, matTrim);
    rib.position.set(Math.sin(ang) * rRib, ribY, Math.cos(ang) * rRib);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 7. Front Brand Badge & 512px Crisp Canvas Crest Decal
  const badgeY = (wrapY0 + wrapY1) * 0.5;
  const rBadgeZ = evalOuterR(badgeY) + 0.012 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.032 * S], [0.048 * S, 0.032 * S], [0.056 * S, 0], [0.048 * S, -0.032 * S], [-0.048 * S, -0.032 * S], [-0.056 * S, 0]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const badgeMesh = markNamedPart(makeMesh('bucket_front_badge', badgeGeo, matTrim));
  badgeMesh.position.set(0, badgeY, rBadgeZ);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bucket_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2632';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 5;
    const cx = w * 0.22;
    const cy = h * 0.5;
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 38, cy + Math.sin(a) * 38);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GLACIER', w * 0.62, h * 0.38, w * 0.58);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('RESERVE ICE', w * 0.62, h * 0.66, w * 0.58);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('bucket_front_crest', badgeMesh, matBadgeDecal, [0.082 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 8. Twin Side Handle Lugs, Chunky Rivets & Hinged Swinging Bail Handle
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.042 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`bucket_lug_${tag}`, lugGeo, matTrim));
    lug.position.set(sx * (L.rAtLug + 0.005 * S), L.lugY, 0);
    animGroup.add(lug);

    for (const sy of [-1, 1]) {
      const rvt = makeMesh(`bucket_lug_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matLiner);
      rvt.position.set(sx * (L.rAtLug + 0.015 * S), L.lugY + sy * 0.012 * S, 0);
      animGroup.add(rvt);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.lugY, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 85] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [1.05, 0, 0] });

  const bailPts = [];
  const bailSteps = 16;
  for (let i = 0; i <= bailSteps; i++) {
    const t = i / bailSteps;
    const ang = Math.PI * t;
    const bx = Math.cos(ang) * L.rBail;
    const by = Math.sin(ang) * (L.rBail * 1.06);
    bailPts.push([bx, by, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 24, 10, { profile: 'round', capEnds: true });
  const bailMesh = markNamedPart(makeMesh('bucket_bail_handle', bailGeo, matTrim));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripPts = [];
  for (let i = 0; i <= 8; i++) {
    const ang = Math.PI * (0.36 + 0.28 * (i / 8));
    gripPts.push([Math.cos(ang) * L.rBail, Math.sin(ang) * (L.rBail * 1.06), 0]);
  }
  const gripGeo = makeTaperedTube(gripPts, 0.014 * S, 12, 10, { profile: 'round', capEnds: true });
  const gripMesh = markNamedPart(makeMesh('bucket_bail_grip', gripGeo, matLeather));
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 9. Rear Hinge Knuckle & Articulated Domed Lid (`lid_pivot` Zeroed Rest Pose)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const hingeBase = markNamedPart(makeMesh('bucket_hinge_base', hingeBaseGeo, matTrim));
  hingeBase.position.set(0, L.lidHingeY - 0.018 * S, L.lidHingeZ + 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.072 * S, 10);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('bucket_hinge_pin', hingePinGeo, matLiner);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rInnerTop - 0.006 * S, 0.006 * S],
    [L.rInnerTop - 0.005 * S, -0.010 * S],
    [L.rTop - 0.002 * S, -0.010 * S],
    [L.rLidRim, -0.002 * S],
    [L.rLidRim, 0.010 * S],
    [L.rTop * 0.86, L.lidH * 0.68],
    [L.rTop * 0.56, L.lidH * 0.94],
    [L.rTop * 0.28, L.lidH],
    [0, L.lidH]
  ], L.segRadial);
  const lidMesh = markNamedPart(makeMesh('bucket_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, L.lidH - 0.004 * S],
    [0.032 * S, L.lidH - 0.004 * S],
    [0.028 * S, L.lidH + 0.006 * S],
    [0.016 * S, L.lidH + 0.012 * S],
    [0.026 * S, L.lidH + 0.024 * S],
    [0.024 * S, L.lidH + 0.034 * S],
    [0.014 * S, L.lidH + 0.038 * S],
    [0, L.lidH + 0.038 * S]
  ], 18);
  const knobMesh = markNamedPart(makeMesh('bucket_lid_knob', knobGeo, matTrim));
  knobMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_lid_cap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 8;
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * w * 0.28);
      ctx2d.stroke();
    }
  }, { size: 256, roughness: 0.28, metalness: 0.26, clipCircle: true });
  mountSurfaceDecal('bucket_lid_medallion', knobMesh, matTopDecal, [0.036 * S, 0.036 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.056 * S, 0.005 * S, 2, 2.5));
  const lidStrap = makeMesh('bucket_lid_hinge_strap', lidStrapGeo, matTrim);
  lidStrap.position.set(0, 0.008 * S, 0.022 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.012 * S], [0.028 * S, 0.012 * S], [0.022 * S, -0.014 * S], [-0.022 * S, -0.014 * S]],
    0.024 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const tabMesh = markNamedPart(makeMesh('bucket_lid_tab', tabGeo, matTrim));
  tabMesh.position.set(0, 0.006 * S, lidCenterZ + L.rLidRim + 0.008 * S);
  lidOffset.add(tabMesh);
  tabGeo.dispose();

  const tabGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const tabGem = makeMesh('bucket_lid_gem', tabGemGeo, matLed, false);
  tabGem.position.set(0, 0.016 * S, lidCenterZ + L.rLidRim + 0.012 * S);
  lidOffset.add(tabGem);
  tabGemGeo.dispose();

  // 10. Conditional Structure: Interior Faceted Ice Cubes & Side-Mounted Ice Tongs
  if (hasIceAndTongs) {
    const iceBedY = L.drumTopY - 0.068 * S;
    const iceBedGeo = makeSmoothBlob(L.rInnerTop * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
    });
    const iceBed = markNamedPart(makeMesh('bucket_ice_bed', iceBedGeo, matIceBed));
    iceBed.position.set(0, iceBedY, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const cubeBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.040 * S, 0.044 * S, 0.009 * S, 1, 2.2)));
    const iceOffsets = [
      [0.0, 0.024, 0.0],
      [-0.048, 0.016, 0.022],
      [0.046, 0.018, 0.020],
      [-0.026, 0.015, -0.046],
      [0.034, 0.014, -0.042],
      [0.004, 0.012, 0.052],
      [-0.056, 0.008, -0.018],
      [0.054, 0.009, -0.012],
      [-0.014, 0.028, 0.016]
    ];
    for (const [iIdx, [ix, iy, iz]] of iceOffsets.entries()) {
      const cube = makeMesh(`bucket_ice_cube_${iIdx + 1}`, cubeBaseGeo, matIce, false);
      cube.position.set(ix * S, iceBedY + iy * S, iz * S);
      cube.rotation.set((rand() - 0.5) * 0.85, rand() * Math.PI * 2, (rand() - 0.5) * 0.85);
      animGroup.add(cube);
    }
    cubeBaseGeo.dispose();

    // Side-mounted Ice Tongs & Holster Clip on rear-right flank (zero bail/lid interference)
    const holsterAng = -0.46;
    const holsterY = L.drumBotY + L.H * 0.46;
    const rHolster = evalOuterR(holsterY);
    const holsterPivot = makeOffsetGroup(animGroup, 'tongs_mount_offset', {
      rot: [0, holsterAng, 0],
      pos: [Math.cos(holsterAng) * rHolster, holsterY, Math.sin(holsterAng) * rHolster]
    });

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, 2.4));
    const clipMesh = markNamedPart(makeMesh('tongs_holster_clip', clipGeo, matTrim));
    clipMesh.position.set(0.008 * S, 0, 0);
    holsterPivot.add(clipMesh);
    clipGeo.dispose();

    const tongsLen = Math.min(L.H * 0.56, 0.21 * S);
    const tongsBridgePts = [
      [0.024 * S, -tongsLen * 0.52, -0.014 * S],
      [0.024 * S, tongsLen * 0.34, -0.011 * S],
      [0.024 * S, tongsLen * 0.50, 0],
      [0.024 * S, tongsLen * 0.34, 0.011 * S],
      [0.024 * S, -tongsLen * 0.52, 0.014 * S]
    ];
    const tongsBodyGeo = makeTaperedTube(tongsBridgePts, 0.0045 * S, 20, 8, {
      profile: 'strap', aspect: 0.55, normalHint: [1, 0, 0], capEnds: true
    });
    const tongsMesh = markNamedPart(makeMesh('bucket_ice_tongs', tongsBodyGeo, matLiner));
    holsterPivot.add(tongsMesh);
    tongsBodyGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.007 * S, 0.003 * S, 1, 2.4));
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`tongs_claw_${sz > 0 ? 'f' : 'b'}`, clawGeo, matTrim);
      claw.position.set(0.024 * S, -tongsLen * 0.54, sz * 0.013 * S);
      holsterPivot.add(claw);
    }
    clawGeo.dispose();
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + (L.drumTopY - L.cavityFloorY) * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.038 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ice_bucket_body',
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