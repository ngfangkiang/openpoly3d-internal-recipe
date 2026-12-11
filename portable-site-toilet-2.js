// Asset: portable_site_toilet | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized construction site portable sanitation cabin with articulated door, interior fixtures, and optional crane hooks & sanitizer station.

export const meta = {
  id: 'portable_site_toilet',
  name: 'Portable Site Toilet',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['construction', 'site', 'portable_toilet', 'sanitation', 'outdoor', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cabin interior above seat zone for small props or status VFX',
    top_stack: 'Top center of skylight roof for warning beacons or site markers',
    wall_mount: 'Left exterior side wall anchor for extra signage or utility attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_blue',
      options: ['site_blue', 'safety_yellow', 'ranger_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.98,
      max: 1.30,
      step: 0.04
    },
    hasCraneHooksAndSanitizer: {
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
      label: 'Site Blue Standard Unit',
      values: { colorway: 'site_blue', accentColor: '', cabinWidth: 1.12, hasCraneHooksAndSanitizer: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Unit',
      values: { colorway: 'ranger_green', accentColor: '', cabinWidth: 0.98, hasCraneHooksAndSanitizer: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hi-Vis Site Unit',
      values: { colorway: 'safety_yellow', accentColor: '', cabinWidth: 1.30, hasCraneHooksAndSanitizer: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated Unit',
      values: { colorway: 'site_blue', accentColor: '#FF9E2C', cabinWidth: 1.16, hasCraneHooksAndSanitizer: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Door Base Unit',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', cabinWidth: 1.22, hasCraneHooksAndSanitizer: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'site_safety_barrier',
    'portable_work_floodlight',
    'construction_tool_chest',
    'site_hazard_cone_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_blue', 'safety_yellow', 'ranger_green'], 'site_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinWidth = clamp(options.cabinWidth, 0.98, 1.30, 1.12);
  const hasCraneHooksAndSanitizer = options.hasCraneHooksAndSanitizer !== undefined ? Boolean(options.hasCraneHooksAndSanitizer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinWidth, hasCraneHooksAndSanitizer, openAmount, nightMode, scale: scaleVal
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
    site_blue:     { shell: '#2A6FBC', door: '#327CD0', trim: '#38404A', skylight: '#EEF3F7', interior: '#C8D0D8', seat: '#3A424D', metal: '#AEB9C6', accent: '#3FB950', nightGlow: '#FFE08A' },
    safety_yellow: { shell: '#E0A422', door: '#EBB12E', trim: '#343A42', skylight: '#F4F3EC', interior: '#CFD4D8', seat: '#363C45', metal: '#A8B3BF', accent: '#FF5252', nightGlow: '#FFD97A' },
    ranger_green:  { shell: '#3B7A54', door: '#448B60', trim: '#353C43', skylight: '#EDF4EE', interior: '#CBD3CD', seat: '#384047', metal: '#ACB7C2', accent: '#00E5FF', nightGlow: '#DDF6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.site_blue;
  const statusHex = resolveHex(accentColor, pal.accent);
  const roofGlowHex = resolveHex(accentColor, pal.nightGlow);

  const S = scaleVal;
  const cabinW = cabinWidth * S;
  const cabinD = 1.14 * S;
  const skidH = 0.095 * S;
  const cabinH = 1.98 * S;
  const roofH = 0.16 * S;
  const wallT = 0.068 * S;
  const floorY = skidH;
  const roofBaseY = skidH + cabinH;
  const doorW = cabinW - wallT * 2.35;
  const doorH = cabinH - 0.16 * S;
  const doorT = 0.042 * S;
  const doorBotY = floorY + 0.065 * S;
  const doorCenterY = doorBotY + doorH * 0.5;
  const doorHingeX = -doorW * 0.5;
  const tankW = cabinW - wallT * 2.5;
  const tankH = 0.44 * S;
  const tankD = 0.46 * S;
  const tankCenterZ = -cabinD * 0.5 + wallT * 1.2 + tankD * 0.5;
  const ventX = cabinW * 0.5 - wallT * 2.1;
  const ventZ = -cabinD * 0.5 + wallT * 2.2;
  const rVent = 0.046 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, cabinW, cabinD, skidH, cabinH, roofH, wallT, floorY, roofBaseY,
    doorW, doorH, doorT, doorBotY, doorCenterY, doorHingeX,
    tankW, tankH, tankD, tankCenterZ, ventX, ventZ, rVent, smooth,
    hasCraneHooksAndSanitizer
  });

  const matShell = makeMat('mat_cabin_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matDoor = makeMat('mat_cabin_door', 'primary_surface', {
    color: pal.door, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.30
  });
  const matTrim = makeMat('mat_cabin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.05,
    microTexture: true, microKind: 'rubber', normalScale: 0.42
  });
  const matSkylight = makeMat('mat_roof_skylight', 'glass_clear', {
    color: pal.skylight, roughness: 0.30, metalness: 0.04,
    emissive: roofGlowHex, emissiveIntensity: nightMode ? 0.52 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: roofGlowHex, nightEmissiveIntensity: 0.52
  });
  const matInterior = makeMat('mat_interior_unit', 'secondary_trim', {
    color: pal.interior, roughness: 0.54, metalness: 0.03
  });
  const matSeat = makeMat('mat_seat_dark', 'secondary_trim', {
    color: pal.seat, roughness: 0.40, metalness: 0.05
  });
  const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_paper_roll', 'cloth_accent', {
    color: '#F4F1E8', roughness: 0.86, metalness: 0.0
  });
  const matStatus = makeMat('mat_status_glow', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.22,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_blue;
    const sHex = rHex(applied.accentColor, p.accent);
    const rGlow = rHex(applied.accentColor, p.nightGlow);
    if (matByName.mat_cabin_shell) matByName.mat_cabin_shell.color.set(p.shell);
    if (matByName.mat_cabin_door) matByName.mat_cabin_door.color.set(p.door);
    if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
    if (matByName.mat_interior_unit) matByName.mat_interior_unit.color.set(p.interior);
    if (matByName.mat_seat_dark) matByName.mat_seat_dark.color.set(p.seat);
    if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
    if (matByName.mat_roof_skylight) {
      matByName.mat_roof_skylight.color.set(p.skylight);
      setDayEmissive(matByName.mat_roof_skylight, '#000000', 0.0);
      setNightEmissive(matByName.mat_roof_skylight, rGlow, 0.52);
    }
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(sHex);
      setDayEmissive(matByName.mat_status_glow, sHex, 0.22);
      setNightEmissive(matByName.mat_status_glow, sHex, 1.35);
    }
  });

  // 1. Forklift Skid Base & Floor Deck
  const skidW = 0.15 * S;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH, L.cabinD + 0.06 * S, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim));
    skid.position.set(sx * (L.cabinW * 0.5 - skidW * 0.52), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const floorDeckH = L.skidH * 0.46;
  const floorDeckGeo = makeRoundedBox(L.cabinW - skidW * 1.9, floorDeckH, L.cabinD - 0.02 * S, 0.012 * S, 1, L.smooth);
  const floorDeck = markNamedPart(makeMesh('cabin_floor_deck', floorDeckGeo, matTrim));
  floorDeck.position.set(0, L.skidH - floorDeckH * 0.5, 0);
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  // 2. Main Hollow Cabin Shell (+Z Recessed Entry Cavity)
  const cabinGeo = makeRecessedPanel(
    L.cabinW, L.cabinH, L.cabinD,
    L.wallT, L.cabinD - L.wallT * 1.15, 0.022 * S,
    { upAxis: '+z' }
  );
  const cabinMesh = markNamedPart(makeMesh('cabin_shell', cabinGeo, matShell));
  cabinMesh.position.set(0, L.floorY + L.cabinH * 0.5, 0);
  animGroup.add(cabinMesh);
  cabinGeo.dispose();

  // 4 Vertical Corner Bumpers
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.cabinH + 0.016 * S, 0.064 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`cabin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(
        sx * (L.cabinW * 0.5 - 0.012 * S),
        L.floorY + L.cabinH * 0.5,
        sz * (L.cabinD * 0.5 - 0.012 * S)
      );
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  // Side Wall Structural Louver Vents & Ribs (+X and -X)
  const sideVentW = 0.032 * S;
  const sideVentH = 0.24 * S;
  const sideVentL = 0.54 * S;
  const sideSlatGeo = makeRoundedBox(0.014 * S, 0.016 * S, sideVentL - 0.06 * S, 0.004 * S, 1, 2.4);
  const sideRibGeo = makeRoundedBox(0.022 * S, L.cabinH * 0.62, 0.055 * S, 0.008 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const faceTag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(sideVentW, sideVentH, sideVentL, 0.024 * S, 0.018 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const ventFrame = makeMesh(`side_vent_${faceTag}`, ventGeo, matTrim);
    ventFrame.position.set(sx * (L.cabinW * 0.5 + sideVentW * 0.35), L.floorY + L.cabinH * 0.84, 0);
    animGroup.add(ventFrame);
    ventGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const slat = makeMesh(`side_vent_slat_${faceTag}_${si + 1}`, sideSlatGeo, matShell);
      slat.position.set(
        sx * (L.cabinW * 0.5 + sideVentW * 0.45),
        L.floorY + L.cabinH * 0.84 - sideVentH * 0.30 + si * (sideVentH * 0.20),
        0
      );
      slat.rotation.z = sx * 0.28;
      animGroup.add(slat);
    }

    for (const rz of [-0.26 * S, 0.26 * S]) {
      const rib = makeMesh(`side_rib_${faceTag}_${rz > 0 ? 'f' : 'b'}`, sideRibGeo, matDoor);
      rib.position.set(sx * (L.cabinW * 0.5 + 0.008 * S), L.floorY + L.cabinH * 0.42, rz);
      animGroup.add(rib);
    }
  }
  sideSlatGeo.dispose();
  sideRibGeo.dispose();

  // Rear Exterior Stiffeners & Service Hatch (Back-3/4 Polish)
  const rearRibGeo = makeRoundedBox(0.055 * S, L.cabinH * 0.72, 0.024 * S, 0.008 * S, 1, 2.4);
  for (const rx of [-L.cabinW * 0.28, L.cabinW * 0.28]) {
    const rRib = makeMesh(`rear_rib_${rx > 0 ? 'l' : 'r'}`, rearRibGeo, matDoor);
    rRib.position.set(rx, L.floorY + L.cabinH * 0.50, -L.cabinD * 0.5 - 0.009 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.42, 0.36 * S, 0.028 * S, 0.009 * S, 1, 2.5));
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.floorY + 0.28 * S, -L.cabinD * 0.5 - 0.011 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const rearLatch = makeMesh('rear_hatch_latch', rearLatchGeo, matMetal);
  rearLatch.position.set(0, L.floorY + 0.42 * S, -L.cabinD * 0.5 - 0.026 * S);
  animGroup.add(rearLatch);
  rearLatchGeo.dispose();

  // 3. Vaulted Translucent Skylight Roof & Vent Stack
  const corniceH = 0.068 * S;
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.044 * S, corniceH, L.cabinD + 0.044 * S, 0.018 * S, 2, L.smooth));
  const cornice = markNamedPart(makeMesh('roof_cornice', corniceGeo, matTrim));
  cornice.position.set(0, L.roofBaseY + corniceH * 0.35, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const roofDomeGeo = makeRoundedBox(
    L.cabinW - 0.02 * S, L.roofH, L.cabinD - 0.02 * S,
    0.045 * S, { segments: 2, smoothness: 2.3, taper: 0.86, taperAnchor: 'bottom' }
  );
  const roofDome = markNamedPart(makeMesh('roof_skylight_dome', roofDomeGeo, matSkylight));
  roofDome.position.set(0, L.roofBaseY + corniceH * 0.65 + L.roofH * 0.44, 0);
  animGroup.add(roofDome);
  roofDomeGeo.dispose();

  // Watertight Vent Stack Pipe + Rain Cap (Macro Asymmetry)
  const ventTotalH = 0.54 * S;
  const ventPipeGeo = makeLatheProfile([
    [0, 0],
    [L.rVent * 1.45, 0],
    [L.rVent * 1.45, 0.04 * S],
    [L.rVent, 0.055 * S],
    [L.rVent, ventTotalH - 0.06 * S],
    [L.rVent * 1.55, ventTotalH - 0.045 * S],
    [L.rVent * 1.65, ventTotalH - 0.015 * S],
    [L.rVent * 0.45, ventTotalH],
    [0, ventTotalH]
  ], 14);
  const ventPipe = markNamedPart(makeMesh('roof_vent_stack', ventPipeGeo, matTrim));
  ventPipe.position.set(L.ventX, L.roofBaseY + L.roofH * 0.68, L.ventZ);
  animGroup.add(ventPipe);
  ventPipeGeo.dispose();

  // Interior Ceiling LED Dome Light
  const domeLightGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.018 * S],
    [0.078 * S, 0.048 * S],
    [0, 0.056 * S]
  ], 12);
  const domeLight = makeMesh('interior_ceiling_light', domeLightGeo, matStatus, false);
  domeLight.rotation.x = Math.PI;
  domeLight.position.set(0, L.roofBaseY - 0.012 * S, 0.04 * S);
  animGroup.add(domeLight);
  domeLightGeo.dispose();

  // 4. Optional Structure: Roof Crane Hooks, Exterior Hand-Wash Sanitizer Station & Pump-Out Valve
  if (L.hasCraneHooksAndSanitizer) {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.8));
    const ringGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 14);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * (L.cabinW * 0.5 - 0.095 * S);
        const pz = sz * (L.cabinD * 0.5 - 0.095 * S);
        const py = L.roofBaseY + corniceH * 0.82;
        const pad = makeMesh(`crane_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matMetal);
        pad.position.set(px, py, pz);
        animGroup.add(pad);

        const ring = makeMesh(`crane_hook_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ringGeo, matMetal);
        ring.position.set(px, py + 0.036 * S, pz);
        ring.rotation.y = (sx * sz > 0 ? 1 : -1) * Math.PI * 0.25;
        animGroup.add(ring);
      }
    }
    padGeo.dispose();
    ringGeo.dispose();

    // Exterior Left-Side (+X) Sanitizer & Hand-Wash Station
    const sanW = 0.14 * S;
    const sanH = 0.42 * S;
    const sanD = 0.28 * S;
    const sanX = L.cabinW * 0.5 + sanW * 0.48;
    const sanY = L.floorY + 1.12 * S;
    const sanBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(sanW, sanH, sanD, 0.022 * S, 2, L.smooth));
    const sanBody = markNamedPart(makeMesh('exterior_sanitizer_station', sanBodyGeo, matInterior));
    sanBody.position.set(sanX, sanY, 0.04 * S);
    animGroup.add(sanBody);
    sanBodyGeo.dispose();

    const sanCapGeo = makeRoundedBox(sanW + 0.016 * S, 0.048 * S, sanD + 0.016 * S, 0.012 * S, 1, 2.6);
    const sanCap = makeMesh('sanitizer_top_cap', sanCapGeo, matTrim);
    sanCap.position.set(sanX, sanY + sanH * 0.5 + 0.012 * S, 0.04 * S);
    animGroup.add(sanCap);
    sanCapGeo.dispose();

    const sanPumpGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.045 * S], [0.014 * S, 0.055 * S], [0.014 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const sanPump = makeMesh('sanitizer_nozzle', sanPumpGeo, matMetal);
    sanPump.rotation.z = -Math.PI * 0.5;
    sanPump.position.set(sanX + sanW * 0.42, sanY - 0.09 * S, 0.04 * S);
    animGroup.add(sanPump);
    sanPumpGeo.dispose();

    const sanWindowGeo = makeRoundedBox(0.016 * S, 0.14 * S, 0.052 * S, 0.005 * S, 1, 2.4);
    const sanWindow = makeMesh('sanitizer_level_window', sanWindowGeo, matStatus, false);
    sanWindow.position.set(sanX + sanW * 0.48, sanY + 0.05 * S, 0.04 * S);
    animGroup.add(sanWindow);
    sanWindowGeo.dispose();

    // Rear Pump-Out Service Valve
    const valveGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.025 * S], [0.052 * S, 0.032 * S], [0.052 * S, 0.075 * S], [0.060 * S, 0.082 * S], [0.060 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const rearValve = makeMesh('rear_pumpout_valve', valveGeo, matMetal);
    rearValve.rotation.x = -Math.PI * 0.5;
    rearValve.position.set(L.cabinW * 0.24, L.floorY + 0.22 * S, -L.cabinD * 0.5 - 0.005 * S);
    animGroup.add(rearValve);
    valveGeo.dispose();
  }

  // 5. Interior Fixtures (Waste Tank, Bowl, Articulated Toilet Lid, Urinal, Paper Dispenser)
  const tankGeo = makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.028 * S, 2, L.smooth);
  const tankMesh = markNamedPart(makeMesh('interior_waste_tank', tankGeo, matInterior));
  tankMesh.position.set(0, L.floorY + L.tankH * 0.5 - 0.01 * S, L.tankCenterZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Internal Vent Stack Riser Connecting Tank to Roof
  makeStrutBetween(
    'interior_vent_riser',
    [L.ventX, L.floorY + L.tankH - 0.02 * S, L.ventZ],
    [L.ventX, L.roofBaseY + 0.02 * S, L.ventZ],
    L.rVent * 0.92,
    matTrim,
    { radialSeg: 10, parent: animGroup }
  );

  // Toilet Seat Ring + Articulated Lid Pivot
  const seatCenterZ = L.tankCenterZ + 0.055 * S;
  const seatY = L.floorY + L.tankH + 0.016 * S;
  const seatRing = makeMesh('toilet_seat_ring', new THREE.TorusGeometry(0.145 * S, 0.026 * S, 8, 16), matSeat);
  seatRing.rotation.x = Math.PI * 0.5;
  seatRing.scale.set(0.88, 1.08, 1.0);
  seatRing.position.set(0, seatY, seatCenterZ);
  animGroup.add(seatRing);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, seatY + 0.022 * S, seatCenterZ - 0.165 * S], {
    role: 'toilet_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'toilet_lid_offset', { rot: [0, 0, 0] });
  const toiletLidGeo = makeRoundedBox(0.30 * S, 0.026 * S, 0.34 * S, 0.012 * S, 2, 2.2);
  const toiletLid = markNamedPart(makeMesh('toilet_seat_lid', toiletLidGeo, matSeat));
  toiletLid.position.set(0, 0.014 * S, 0.165 * S);
  lidOffset.add(toiletLid);
  toiletLidGeo.dispose();

  // Interior Urinal on Inner +X Wall
  const urinalGeo = makeRecessedPanel(0.18 * S, 0.36 * S, 0.24 * S, 0.028 * S, 0.11 * S, 0.014 * S, { upAxis: '-x' });
  const urinalMesh = makeMesh('interior_urinal', urinalGeo, matInterior);
  urinalMesh.position.set(L.cabinW * 0.5 - L.wallT - 0.08 * S, L.floorY + 0.86 * S, 0.06 * S);
  animGroup.add(urinalMesh);
  urinalGeo.dispose();

  // Interior Paper Roll Dispenser on Inner -X Wall
  const tpHoodGeo = makeRoundedBox(0.12 * S, 0.15 * S, 0.22 * S, 0.018 * S, 1, 2.5);
  const tpHood = makeMesh('interior_tp_dispenser', tpHoodGeo, matTrim);
  tpHood.position.set(-L.cabinW * 0.5 + L.wallT + 0.055 * S, L.floorY + 0.78 * S, 0.04 * S);
  animGroup.add(tpHood);
  tpHoodGeo.dispose();

  const rRoll = 0.048 * S;
  const tpRollGeo = makeLatheProfile([
    [0, -0.055 * S], [rRoll, -0.055 * S], [rRoll, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const tpRoll = makeMesh('interior_tp_roll', tpRollGeo, matPaper);
  tpRoll.rotation.x = Math.PI * 0.5;
  tpRoll.position.set(-L.cabinW * 0.5 + L.wallT + 0.068 * S, L.floorY + 0.75 * S, 0.04 * S);
  animGroup.add(tpRoll);
  tpRollGeo.dispose();

  // 6. Articulated Hinged Front Door (door_l_pivot -> door_open_offset)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.cabinD * 0.5 + 0.004 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorPanelGeo = makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.016 * S, 2, L.smooth);
  const doorPanel = markNamedPart(makeMesh('cabin_front_door', doorPanelGeo, matDoor));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Upper Door Louver Vent & Lower Kick Plate
  const doorVentGeo = makeRecessedPanel(L.doorW * 0.58, 0.16 * S, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const doorVent = makeMesh('door_upper_vent', doorVentGeo, matTrim);
  doorVent.position.set(L.doorW * 0.5, L.doorH * 0.36, L.doorT + 0.004 * S);
  doorOffset.add(doorVent);
  doorVentGeo.dispose();

  const kickGeo = makeRoundedBox(L.doorW - 0.06 * S, 0.22 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const kickPlate = makeMesh('door_kick_plate', kickGeo, matTrim);
  kickPlate.position.set(L.doorW * 0.5, -L.doorH * 0.39, L.doorT + 0.005 * S);
  doorOffset.add(kickPlate);
  kickGeo.dispose();

  // 3 Steel Strap Hinges on -X Edge
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.015 * S, -0.042 * S], [0.015 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const [hIdx, hy] of [[-0.36, 1], [0.0, 2], [0.36, 3]]) {
    const knuckle = makeMesh(`door_hinge_pin_${hy}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(-0.004 * S, hIdx * L.doorH, L.doorT * 0.65);
    doorOffset.add(knuckle);

    const leaf = makeMesh(`door_hinge_leaf_${hy}`, hingeLeafGeo, matMetal);
    leaf.position.set(0.036 * S, hIdx * L.doorH, L.doorT + 0.006 * S);
    doorOffset.add(leaf);
  }
  hingeKnuckleGeo.dispose();
  hingeLeafGeo.dispose();

  // Exterior Door Pull Handle, Latch Escutcheon & Occupied/Vacant Indicator
  const handleX = L.doorW - 0.11 * S;
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.105 * S], [0.048 * S, 0.105 * S], [0.048 * S, -0.105 * S], [-0.048 * S, -0.105 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const escutcheon = markNamedPart(makeMesh('door_latch_plate', escutcheonGeo, matTrim));
  escutcheon.position.set(handleX, 0.02 * S, L.doorT + 0.008 * S);
  doorOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const statusPillGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.014 * S, 0.008 * S, 1, 2.2);
  const statusPill = markNamedPart(makeMesh('door_status_indicator', statusPillGeo, matStatus, false));
  statusPill.position.set(handleX, 0.072 * S, L.doorT + 0.018 * S);
  doorOffset.add(statusPill);
  statusPillGeo.dispose();

  makeStrutBetween('door_handle_bar', [handleX, -0.055 * S, L.doorT + 0.052 * S], [handleX, 0.030 * S, L.doorT + 0.052 * S], 0.013 * S, matMetal, { radialSeg: 10, parent: doorOffset });
  makeStrutBetween('door_handle_top_standoff', [handleX, 0.028 * S, L.doorT + 0.006 * S], [handleX, 0.028 * S, L.doorT + 0.054 * S], 0.011 * S, matMetal, { radialSeg: 8, parent: doorOffset });
  makeStrutBetween('door_handle_bot_standoff', [handleX, -0.053 * S, L.doorT + 0.006 * S], [handleX, -0.053 * S, L.doorT + 0.054 * S], 0.011 * S, matMetal, { radialSeg: 8, parent: doorOffset });

  // Interior Pull Handle
  makeStrutBetween('door_inner_handle', [handleX, -0.055 * S, -0.036 * S], [handleX, 0.035 * S, -0.036 * S], 0.011 * S, matMetal, { radialSeg: 8, parent: doorOffset });
  makeStrutBetween('door_inner_top', [handleX, 0.032 * S, 0.004 * S], [handleX, 0.032 * S, -0.038 * S], 0.009 * S, matMetal, { radialSeg: 8, parent: doorOffset });
  makeStrutBetween('door_inner_bot', [handleX, -0.052 * S, 0.004 * S], [handleX, -0.052 * S, -0.038 * S], 0.009 * S, matMetal, { radialSeg: 8, parent: doorOffset });

  // 7. Canvas Decals (Front WC Sign + Left Side Site Safety Notice)
  const matDoorSign = makeCanvasDecal('mat_door_wc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E252D';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6A817';
    ctx2d.fillRect(18, 18, w - 36, 46);
    ctx2d.fillStyle = '#1E252D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SITE RESTROOM', w * 0.5, 42, w - 56);
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('WC', w * 0.5, h * 0.56, w - 64);
    ctx2d.fillStyle = '#2A6FBC';
    ctx2d.fillRect(36, h - 46, w - 72, 18);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.06 });

  mountSurfaceDecal('door_wc_sign_decal', doorPanel, matDoorSign, [0.28 * S, 0.28 * S], {
    face: '+z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: doorOffset
  });

  const matSideSign = makeCanvasDecal('mat_side_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 28);
      ctx2d.lineTo(x - 28, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(14, 34, w - 28, h - 48);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04', w * 0.5, h * 0.55, w - 48);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('KEEP DOOR CLOSED', w * 0.5, h * 0.80, w - 48);
  }, { width: 256, height: 144, roughness: 0.38, metalness: 0.05 });

  mountSurfaceDecal('side_unit_notice_decal', cabinMesh, matSideSign, [0.42 * S, 0.24 * S], {
    face: '-x',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + L.tankH + 0.08 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + corniceH * 0.65 + L.roofH * 0.94, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.cabinW * 0.5 - 0.012 * S, L.floorY + L.cabinH * 0.62, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([cabinMesh, floorDeck, roofDome], {
    name: 'col_cabin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorPanel, {
    name: 'col_door_panel',
    type: 'box',
    parentNode: doorOffset,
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