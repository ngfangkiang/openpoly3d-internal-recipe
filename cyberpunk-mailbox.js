// Asset: cyberpunk_mailbox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Cyberpunk Smart Mailbox with vaulted hollow lid (lid_pivot), side cyber-flag (lever_pivot),
// recessed data-parcel bay, holo-telemetry antenna, and day/night neon display.

export const meta = {
  id: 'cyberpunk_mailbox',
  name: 'Cyberpunk Smart Mailbox',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['cyberpunk', 'mailbox', 'postbox', 'dropbox', 'neon', 'street', 'prop', 'scifi', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed mail bay for data-slabs, letters, or small pickups',
    top_stack: 'Top crown of vaulted mailbox hood for stacking drones or small street props',
    slot_1: 'Right-flank utility rail mount for status beacons or micro-scanners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_cobalt',
      options: ['neo_cobalt', 'hazard_amber', 'chrome_syndicate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 0.98,
      step: 0.05
    },
    hasHoloAntenna: {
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
      label: 'Neo-Cobalt Cyber Postbox',
      values: { colorway: 'neo_cobalt', accentColor: '', postHeight: 0.78, hasHoloAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Syndicate Dropbox',
      values: { colorway: 'chrome_syndicate', accentColor: '', postHeight: 0.58, hasHoloAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Tall Hazard Relay Box',
      values: { colorway: 'hazard_amber', accentColor: '', postHeight: 0.98, hasHoloAntenna: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Relay',
      values: { colorway: 'neo_cobalt', accentColor: '#FF3B6B', postHeight: 0.82, hasHoloAntenna: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Industrial Mailer',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', postHeight: 0.68, hasHoloAntenna: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'cyberpunk_street_terminal',
    'neon_payphone_booth',
    'smart_parcel_locker',
    'holographic_street_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_cobalt', 'hazard_amber', 'chrome_syndicate'], 'neo_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.58, 0.98, 0.78);
  const hasHoloAntenna = options.hasHoloAntenna !== undefined ? Boolean(options.hasHoloAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasHoloAntenna, openAmount, nightMode, scale: scaleVal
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
    neo_cobalt:       { body: '#244B8A', dark: '#232833', steel: '#A8B5C4', brass: '#D49A42', neon: '#00E5FF', parcel: '#D8C7A8' },
    hazard_amber:     { body: '#D98A1E', dark: '#262A30', steel: '#99A5B2', brass: '#C98A32', neon: '#FF3B6B', parcel: '#C7B89E' },
    chrome_syndicate: { body: '#495362', dark: '#1D212B', steel: '#C2CEDB', brass: '#E0AA4A', neon: '#39FF88', parcel: '#E0D3BC' }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_cobalt;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const plinthW = 0.34 * S;
  const plinthH = 0.068 * S;
  const plinthD = 0.34 * S;
  const collarH = 0.052 * S;
  const postW = 0.13 * S;
  const postD = 0.15 * S;
  const postH = postHeight * S;
  const cradleH = 0.056 * S;
  const boxW = 0.42 * S;
  const boxH = 0.28 * S;
  const boxD = 0.56 * S;
  const boxBottomY = plinthH + postH + cradleH * 0.65;
  const lidH = 0.095 * S;
  const archH = 0.135 * S;
  const lidHingeY = boxBottomY + boxH;
  const lidHingeZ = -boxD * 0.5;
  const rMast = 0.016 * S;
  const rBolt = 0.015 * S;
  const rBeacon = 0.030 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, collarH, postW, postD, postH, cradleH,
    boxW, boxH, boxD, boxBottomY, lidH, archH, lidHingeY, lidHingeZ,
    rMast, rBolt, rBeacon,
    smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.35))
  });

  const matBody = makeMat('mat_mailbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_mailbox_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_mailbox_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_mailbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matParcel = makeMat('mat_mailbox_parcel', 'cloth_accent', {
    color: pal.parcel, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_mailbox_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matNeon = makeMat('mat_mailbox_neon', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.12,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_mailbox_screen_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#0A1320', primaryColor: '#163554', accentColor: neonHex, transparentBg: false
    });
    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = neonHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('POST-09 // SYNC', 24, 58, w - 48);
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ENCRYPTED DROP', 24, 92, w - 48);
    for (let i = 0; i < 12; i++) {
      const bw = i % 3 === 0 ? 10 : 5;
      ctx2d.fillStyle = i % 4 === 0 ? neonHex : '#9CC4E4';
      ctx2d.fillRect(24 + i * 18, 110, bw, 28);
    }
  }, {
    width: 384, height: 160, transparent: false, roughness: 0.18, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.25,
    nightEmissive: neonHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_mailbox_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8F2FC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8F2FC';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MB-09', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_cobalt;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_mailbox_body) matByName.mat_mailbox_body.color.set(p.body);
    if (matByName.mat_mailbox_dark) matByName.mat_mailbox_dark.color.set(p.dark);
    if (matByName.mat_mailbox_steel) matByName.mat_mailbox_steel.color.set(p.steel);
    if (matByName.mat_mailbox_brass) matByName.mat_mailbox_brass.color.set(p.brass);
    if (matByName.mat_mailbox_parcel) matByName.mat_mailbox_parcel.color.set(p.parcel);
    if (matByName.mat_mailbox_neon) {
      matByName.mat_mailbox_neon.color.set(nHex);
      setDayEmissive(matByName.mat_mailbox_neon, nHex, 0.35);
      setNightEmissive(matByName.mat_mailbox_neon, nHex, 1.45);
    }
    if (matByName.mat_mailbox_screen_decal) {
      setDayEmissive(matByName.mat_mailbox_screen_decal, nHex, 0.25);
      setNightEmissive(matByName.mat_mailbox_screen_decal, nHex, 0.85);
    }
  });

  // 1. Pedestal Plinth, Anchor Bolts & Central Column
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smoothness, 0.90));
  const plinthMesh = markNamedPart(makeMesh('mailbox_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.48, L.collarH, L.postD * 1.48, 0.012 * S, 2, L.smoothness, 0.88));
  const collarMesh = makeMesh('mailbox_plinth_collar', collarGeo, matSteel);
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.42, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.016 * S], [L.rBolt * 0.65, 0.024 * S], [0, 0.024 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.36), L.plinthH - 0.004 * S, sz * (L.plinthD * 0.36));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.018 * S, 2, L.smoothness, 0.92));
  const postMesh = markNamedPart(makeMesh('mailbox_pedestal_post', postGeo, matDark));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const postRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.postH * 0.84, L.postD * 0.56, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`post_armor_rib_${sx > 0 ? 'l' : 'r'}`, postRibGeo, matSteel);
    rib.position.set(sx * (L.postW * 0.5 + 0.004 * S), L.plinthH + L.postH * 0.52, 0);
    animGroup.add(rib);
  }
  postRibGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.022 * S, L.plinthH + 0.01 * S, -L.postD * 0.42],
    [0.036 * S, L.plinthH + L.postH * 0.35, -L.postD * 0.62],
    [0.026 * S, L.plinthH + L.postH * 0.78, -L.postD * 0.56],
    [0.018 * S, L.boxBottomY + 0.02 * S, -L.postD * 0.38]
  ], 0.014 * S, 14, 8, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('pedestal_power_conduit', conduitGeo, matBrass));
  conduitGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.82, L.cradleH, L.boxD * 0.68, 0.012 * S, 2, L.smoothness));
  const cradleMesh = markNamedPart(makeMesh('mailbox_support_cradle', cradleGeo, matSteel));
  cradleMesh.position.set(0, L.boxBottomY - L.cradleH * 0.35, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `cradle_gusset_${sz > 0 ? 'f' : 'b'}`,
      [0, L.plinthH + L.postH * 0.76, sz * (L.postD * 0.44)],
      [0, L.boxBottomY - 0.006 * S, sz * (L.boxD * 0.28)],
      [0.020 * S, 0.016 * S],
      matDark,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Hollow Armored Mailbox Body & Interior Cyber-Parcels
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.042 * S, L.boxH * 0.74, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('mailbox_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.boxBottomY + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const linerGeo = makeRoundedBox(L.boxW - 0.096 * S, 0.018 * S, L.boxD - 0.096 * S, 0.006 * S, 1, 2.4);
  const linerMesh = makeMesh('mailbox_interior_liner', linerGeo, matDark);
  linerMesh.position.set(0, L.boxBottomY + L.boxH * 0.28, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const parcelGeo = makeRoundedBox(0.18 * S, 0.026 * S, 0.24 * S, 0.006 * S, 1, 2.4);
  const parcelBandGeo = makeRoundedBox(0.186 * S, 0.030 * S, 0.034 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 2; i++) {
    const pGroup = new THREE.Group();
    pGroup.name = `cyber_parcel_${i + 1}`;
    const pBox = makeMesh(`cyber_parcel_box_${i + 1}`, parcelGeo, matParcel);
    const pBand = makeMesh(`cyber_parcel_band_${i + 1}`, parcelBandGeo, i === 0 ? matNeon : matBrass, i !== 0);
    pGroup.add(pBox, pBand);
    pGroup.position.set((i === 0 ? -0.025 : 0.032) * S, L.boxBottomY + L.boxH * 0.35 + i * 0.030 * S, (i === 0 ? 0.03 : -0.04) * S);
    pGroup.rotation.set(0, (i === 0 ? 0.14 : -0.22) + (rand() - 0.5) * 0.06, 0);
    animGroup.add(pGroup);
  }
  parcelGeo.dispose(); parcelBandGeo.dispose();

  // Side Armor Bumpers & Localized Neon Edge Strips
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, L.boxD * 0.86, 0.008 * S, 1, 2.4));
  const neonStripGeo = makeRoundedBox(0.012 * S, 0.016 * S, L.boxD * 0.72, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matDark);
    bumper.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.boxBottomY + L.boxH * 0.24, 0);
    animGroup.add(bumper);

    const strip = makeMesh(`side_neon_strip_${sx > 0 ? 'l' : 'r'}`, neonStripGeo, matNeon, false);
    strip.position.set(sx * (L.boxW * 0.5 + 0.014 * S), L.boxBottomY + L.boxH * 0.72, 0);
    animGroup.add(strip);
  }
  bumperGeo.dispose(); neonStripGeo.dispose();

  // Front Cyber Faceplate: Recessed Screen, Mail Slot & Biometric Lock Affordance
  const screenBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW * 0.76, 0.125 * S, 0.028 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }));
  const screenBezel = markNamedPart(makeMesh('mailbox_front_screen_bezel', screenBezelGeo, matDark));
  screenBezel.position.set(0, L.boxBottomY + L.boxH * 0.58, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('mailbox_front_screen', screenBezel, matScreenDecal, [L.boxW * 0.68, 0.094 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.boxW * 0.70, 0.098 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('mailbox_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.boxBottomY + L.boxH * 0.58, L.boxD * 0.5 + 0.021 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.036 * S], [0.052 * S, 0.036 * S], [0.042 * S, -0.036 * S], [-0.042 * S, -0.036 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockHousing = markNamedPart(makeMesh('mailbox_biometric_lock', lockHousingGeo, matSteel));
  lockHousing.position.set(0, L.boxBottomY + L.boxH * 0.20, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const lockGem = makeMesh('mailbox_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matNeon, false);
  lockGem.position.set(0, L.boxBottomY + L.boxH * 0.20, L.boxD * 0.5 + 0.024 * S);
  animGroup.add(lockGem);

  // Rear Service Hatch, Vents & Hinge Knuckles (Back-3/4 Polish)
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.68, L.boxH * 0.64, 0.022 * S, 0.008 * S, 1, 2.4));
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matSteel));
  rearHatch.position.set(0, L.boxBottomY + L.boxH * 0.46, -L.boxD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const ventGeo = makeRoundedBox(L.boxW * 0.48, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (let vi = 0; vi < 2; vi++) {
    const vent = makeMesh(`rear_vent_${vi + 1}`, ventGeo, matDark);
    vent.position.set(0, L.boxBottomY + L.boxH * (0.36 + vi * 0.16), -L.boxD * 0.5 - 0.018 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.018 * S, -0.026 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.boxW * 0.30), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 3. Vaulted Hollow Armored Lid (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.02, L.lidH, L.boxD, L.boxD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('mailbox_vaulted_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.056 * S, 0.060 * S, L.lidH + 0.014 * S, L.boxD + 0.022 * S, L.boxD + 0.026 * S, L.archH + 0.012 * S, {
    hollow: true, wallThickness: 0.024 * S
  }));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const band = makeMesh(`lid_armor_band_${bIdx}`, lidBandGeo, matSteel);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.86, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const lidLip = makeMesh('lid_front_visor_lip', lidLipGeo, matDark);
  lidLip.position.set(0, 0.018 * S, L.boxD + 0.014 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.007 * S, 1, 2.4);
  const handleBar = markNamedPart(makeMesh('lid_pull_handle', handleBarGeo, matBrass));
  handleBar.position.set(0, 0.052 * S, L.boxD + 0.032 * S);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lid_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.055 * S, 0.052 * S, L.boxD - 0.006 * S],
      [sx * 0.055 * S, 0.052 * S, L.boxD + 0.030 * S],
      0.009 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: lidOffset }
    );
  }

  const topPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, 0.018 * S, L.boxD * 0.56, 0.006 * S, 1, 2.4));
  const topPanel = makeMesh('lid_top_relay_panel', topPanelGeo, matDark);
  topPanel.position.set(0, L.lidH + L.archH - 0.002 * S, L.boxD * 0.5);
  lidOffset.add(topPanel);
  topPanelGeo.dispose();

  mountSurfaceDecal('lid_top_stencil', topPanel, matStencilDecal, [L.boxW * 0.36, L.boxD * 0.24], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Right-Flank Mechanical Cyber Signal Flag (Zeroed Rest Pose lever_pivot)
  const flagBossGeo = makeLatheProfile([[0, -0.022 * S], [0.026 * S, -0.022 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]], 10);
  const flagBoss = makeMesh('flag_pivot_boss', flagBossGeo, matBrass);
  flagBoss.rotation.z = Math.PI * 0.5;
  flagBoss.position.set(-(L.boxW * 0.5 + 0.006 * S), L.boxBottomY + L.boxH * 0.54, L.boxD * 0.16);
  animGroup.add(flagBoss);
  flagBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.boxW * 0.5 + 0.024 * S), L.boxBottomY + L.boxH * 0.54, L.boxD * 0.16], {
    role: 'signal_flag_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-(0.25 + openAmount * 1.15), 0, 0] });

  const flagArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.22 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const flagArm = makeMesh('cyber_flag_arm', flagArmGeo, matSteel);
  flagArm.position.set(0, 0.10 * S, 0);
  leverOffset.add(flagArm);
  flagArmGeo.dispose();

  const flagPennantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0.014 * S], [0.080 * S, 0.072 * S], [0, 0.072 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const flagPennant = markNamedPart(makeMesh('cyber_flag_pennant', flagPennantGeo, matNeon, false));
  flagPennant.position.set(0, 0.145 * S, 0.006 * S);
  leverOffset.add(flagPennant);
  flagPennantGeo.dispose();

  // 5. Optional Left-Flank Holo-Antenna & Telemetry Pod (Structure Knob, Clear of Lid Arc)
  if (hasHoloAntenna) {
    const podX = L.boxW * 0.5 + 0.046 * S;
    const podY = L.boxBottomY + L.boxH * 0.52;
    const podZ = -L.boxD * 0.16;

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.15 * S, 0.12 * S, 0.012 * S, 2, L.smoothness));
    const podMesh = markNamedPart(makeMesh('telemetry_antenna_pod', podGeo, matDark));
    podMesh.position.set(podX, podY, podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    for (const dy of [-0.04 * S, 0.04 * S]) {
      makeStrutBetween(
        `antenna_pod_mount_${dy > 0 ? 'top' : 'bot'}`,
        [L.boxW * 0.5 - 0.010 * S, podY + dy, podZ],
        [podX, podY + dy, podZ],
        0.014 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const mastH = 0.44 * S;
    const mastGeo = makeLatheProfile([
      [0, 0], [L.rMast * 1.45, 0], [L.rMast * 1.35, 0.06 * S],
      [L.rMast * 0.95, mastH * 0.55], [L.rMast * 0.65, mastH], [0, mastH]
    ], 10);
    const mastMesh = markNamedPart(makeMesh('holo_antenna_mast', mastGeo, matSteel));
    mastMesh.position.set(podX, podY + 0.065 * S, podZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0.018 * S], [0.064 * S, 0.032 * S],
      [0.050 * S, 0.036 * S], [0.018 * S, 0.014 * S], [0, 0.012 * S]
    ], 12);
    const dishMesh = makeMesh('holo_antenna_dish', dishGeo, matBrass);
    dishMesh.position.set(podX, podY + 0.065 * S + mastH * 0.68, podZ);
    dishMesh.rotation.set(0.32, 0.25, -0.20);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
    const beaconMesh = markNamedPart(makeMesh('holo_antenna_beacon', beaconGeo, matNeon, false));
    beaconMesh.position.set(podX, podY + 0.065 * S + mastH + L.rBeacon * 0.65, podZ);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();

    const cableGeo = makeTaperedTube([
      [podX, podY - 0.065 * S, podZ],
      [podX + 0.018 * S, L.boxBottomY - 0.04 * S, podZ - 0.02 * S],
      [L.postW * 0.5 + 0.010 * S, L.plinthH + L.postH * 0.64, podZ * 0.4]
    ], 0.011 * S, 12, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('antenna_data_cable', cableGeo, matBrass));
    cableGeo.dispose();
  }

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boxBottomY + L.boxH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.008 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.boxW * 0.5 + 0.022 * S), L.boxBottomY + L.boxH * 0.26, -L.boxD * 0.16], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_mailbox_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bodyMesh, lidMesh], {
    name: 'col_mailbox_head',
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