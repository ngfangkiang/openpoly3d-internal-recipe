// Asset: quarantine_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Industrial-grade stylized quarantine biohazard stanchion with recessed signboard, sub-placard, and rotating strobe beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'quarantine_warning_sign',
  name: 'Quarantine Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['quarantine', 'biohazard', 'warning', 'sign', 'industrial', 'hazard', 'containment', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the warning sign for status VFX or auxiliary beacon mounts',
    front_entry: 'Front floor zone in front of the plinth for cones, lanterns, or small props',
    slot_1: 'Side stanchion hook for hanging clipboards, lanterns, or handheld tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'bio_crimson', 'containment_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.90,
      max: 3.20,
      step: 0.05
    },
    hasBeaconRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlacard: {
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
      label: 'Hazard Yellow Stanchion',
      values: { colorway: 'hazard_yellow', accentColor: '', signHeight: 2.45, hasBeaconRig: true, hasSubPlacard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Post',
      values: { colorway: 'containment_olive', accentColor: '', signHeight: 1.90, hasBeaconRig: false, hasSubPlacard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Bio-Crimson Gate Sign',
      values: { colorway: 'bio_crimson', accentColor: '', signHeight: 3.10, hasBeaconRig: true, hasSubPlacard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lockdown Beacon',
      values: { colorway: 'bio_crimson', accentColor: '#FF3B6B', signHeight: 2.60, hasBeaconRig: true, hasSubPlacard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Board Beacon Sign',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', signHeight: 2.25, hasBeaconRig: true, hasSubPlacard: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hazard_traffic_cone',
    'portable_floodlight_tower',
    'biohazard_storage_drum',
    'industrial_barricade_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'bio_crimson', 'containment_olive'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 1.90, 3.20, 2.45);
  const hasBeaconRig = options.hasBeaconRig !== undefined ? Boolean(options.hasBeaconRig) : true;
  const hasSubPlacard = options.hasSubPlacard !== undefined ? Boolean(options.hasSubPlacard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasBeaconRig, hasSubPlacard, nightMode, scale: scaleVal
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
    hazard_yellow:     { primary: '#F2B828', darkFrame: '#2A2F36', steel: '#8B96A4', concrete: '#7D848D', rubber: '#262A30', glass: '#FFB84D', beacon: '#FF9E2C', plateBg: '#F4C430', stripeDark: '#1E2228' },
    bio_crimson:       { primary: '#C93B4B', darkFrame: '#282C34', steel: '#949FA9', concrete: '#747B84', rubber: '#22252A', glass: '#FF7080', beacon: '#FF3B6B', plateBg: '#F4E8D1', stripeDark: '#8F1D2C' },
    containment_olive: { primary: '#6B7D48', darkFrame: '#2B302C', steel: '#7F8A82', concrete: '#797E78', rubber: '#252926', glass: '#7CE8FF', beacon: '#00E5FF', plateBg: '#E6D68A', stripeDark: '#262C22' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthW = 0.88 * S;
  const plinthH = 0.22 * S;
  const plinthD = 0.56 * S;
  const postSpanX = 0.52 * S;
  const rPost = 0.036 * S;
  const postTopY = hasBeaconRig ? totalH - 0.30 * S : totalH - 0.04 * S;
  const boardW = 0.96 * S;
  const boardH = 0.82 * S;
  const boardD = 0.072 * S;
  const boardCenterY = postTopY - boardH * 0.5 - 0.08 * S;
  const boardZ = rPost + boardD * 0.5 - 0.008 * S;
  const subW = 0.82 * S;
  const subH = 0.24 * S;
  const subD = 0.046 * S;
  const subCenterY = boardCenterY - boardH * 0.5 - subH * 0.5 - 0.09 * S;
  const subZ = rPost + subD * 0.5 - 0.006 * S;
  const beaconBaseY = postTopY + 0.052 * S;
  const beaconCoreY = beaconBaseY + 0.105 * S;
  const rDome = 0.088 * S;
  const rCore = 0.042 * S;
  const boxW = 0.18 * S;
  const boxH = 0.24 * S;
  const boxD = 0.13 * S;
  const boxX = postSpanX * 0.5 + rPost + boxW * 0.5 - 0.010 * S;
  const boxY = Math.max(plinthH + 0.44 * S, subCenterY - 0.22 * S);

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, postSpanX, rPost, postTopY,
    boardW, boardH, boardD, boardCenterY, boardZ,
    subW, subH, subD, subCenterY, subZ,
    beaconBaseY, beaconCoreY, rDome, rCore,
    boxW, boxH, boxD, boxX, boxY
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherVal
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: weatherVal
  });
  const matPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: weatherVal
  });
  const matFrameDark = makeMat('mat_sign_frame', 'secondary_trim', {
    color: pal.darkFrame, roughness: 0.46, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: weatherVal
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusGreen = makeMat('mat_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.10 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.10
  });

  registerMaterialEffect(matBeaconCore, { pulseHz: 1.4, pulseAmpRange: [0.55, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.primary);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.darkFrame);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_status_led) {
      setDayEmissive(matByName.mat_status_led, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_status_led, '#3FB950', 1.10);
    }
  });

  // 1. Weighted Concrete Plinth & Hazard Bumpers
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, smoothVal, 0.90));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rubberFootGeo = makeRoundedBox(0.16 * S, 0.055 * S, 0.14 * S, 0.014 * S, 1, 2.4);
  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rubberFootGeo, matRubber);
      bumper.position.set(sx * (L.plinthW * 0.5 - 0.072 * S), 0.032 * S, sz * (L.plinthD * 0.5 - 0.062 * S));
      animGroup.add(bumper);

      const anchorBolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      anchorBolt.position.set(sx * (L.plinthW * 0.36), L.plinthH + 0.005 * S, sz * (L.plinthD * 0.32));
      animGroup.add(anchorBolt);
    }
  }
  rubberFootGeo.dispose();

  const matChevronDecal = makeCanvasDecal('mat_plinth_chevron', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeDark;
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.06, transparent: false });

  const bumperStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.62, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`plinth_hazard_strip_${sz > 0 ? 'f' : 'b'}`, bumperStripGeo, matFrameDark);
    strip.position.set(0, L.plinthH * 0.52, sz * (L.plinthD * 0.475 + 0.004 * S));
    animGroup.add(strip);
    mountSurfaceDecal(`plinth_chevron_decal_${sz > 0 ? 'f' : 'b'}`, strip, matChevronDecal, [L.plinthW * 0.58, 0.056 * S], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  bumperStripGeo.dispose();

  // 2. Twin Steel Stanchion Posts, Flanges & Gusset Struts
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.16 * S, 0.010 * S, 1, 2.6));
  const postLen = L.postTopY - L.plinthH + 0.03 * S;
  const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost * 1.06, postLen, lodSeg(14, 10));
  const capGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.25, 0], [L.rPost * 1.25, 0.024 * S], [L.rPost * 0.92, 0.044 * S], [0, 0.048 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const px = sx * L.postSpanX * 0.5;
    const tag = sx > 0 ? 'l' : 'r';

    const flange = makeMesh(`post_flange_${tag}`, flangeGeo, matFrameDark);
    flange.position.set(px, L.plinthH + 0.014 * S, 0);
    animGroup.add(flange);

    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matSteel));
    post.position.set(px, L.plinthH - 0.015 * S + postLen * 0.5, 0);
    animGroup.add(post);

    const cap = makeMesh(`post_cap_${tag}`, capGeo, matFrameDark);
    cap.position.set(px, L.postTopY - 0.006 * S, 0);
    animGroup.add(cap);

    const gusset = makeStrutBetween(
      `post_gusset_${tag}`,
      [px + sx * 0.14 * S, L.plinthH - 0.01 * S, 0],
      [px, L.plinthH + 0.28 * S, 0],
      [0.018 * S, 0.015 * S],
      matFrameDark,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    gusset.castShadow = true;
  }
  flangeGeo.dispose(); postGeo.dispose(); capGeo.dispose();

  // Lower Stabilizer Crossbar
  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX + L.rPost * 2.2, 0.048 * S, 0.048 * S, 0.010 * S, 1, 2.5));
  const lowerBar = makeMesh('stanchion_lower_crossbar', lowerBarGeo, matFrameDark);
  lowerBar.position.set(0, L.plinthH + 0.34 * S, 0);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  // 3. Main Biohazard / Quarantine Signboard Assembly
  const mainFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.046 * S, 0.022 * S, 0.014 * S, { upAxis: '+z' })
  );
  const mainFrame = markNamedPart(makeMesh('main_sign_frame', mainFrameGeo, matFrameDark));
  mainFrame.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(mainFrame);
  mainFrameGeo.dispose();

  const innerFaceW = L.boardW - 0.096 * S;
  const innerFaceH = L.boardH - 0.096 * S;
  const facePlateGeo = makeRoundedBox(innerFaceW, innerFaceH, 0.014 * S, 0.004 * S, 1, 2.5);
  const facePlate = markNamedPart(makeMesh('main_sign_plate', facePlateGeo, matPrimary));
  facePlate.position.set(0, L.boardCenterY, L.boardZ + L.boardD * 0.5 - 0.014 * S);
  animGroup.add(facePlate);
  facePlateGeo.dispose();

  const matMainDecal = makeCanvasDecal('mat_quarantine_main_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top and bottom hazard stripe bands
    const bandH = 44;
    for (const by of [0, h - bandH]) {
      ctx2d.fillStyle = pal.primary;
      ctx2d.fillRect(0, by, w, bandH);
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.rect(0, by, w, bandH);
      ctx2d.clip();
      ctx2d.fillStyle = pal.stripeDark;
      for (let x = -bandH; x < w + bandH; x += 48) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, by + bandH);
        ctx2d.lineTo(x + 24, by + bandH);
        ctx2d.lineTo(x + 24 + bandH * 0.8, by);
        ctx2d.lineTo(x + bandH * 0.8, by);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.restore();
    }

    // Inner dark border
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, bandH + 10, w - 28, h - bandH * 2 - 20);

    // Biohazard Trefoil Emblem (upper center)
    const cx = w * 0.5;
    const cy = h * 0.43;
    const rOuter = 66;
    const rOffset = 42;
    ctx2d.fillStyle = '#181B20';
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ang) * rOffset, cy + Math.sin(ang) * rOffset, rOuter, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.plateBg;
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ang) * (rOffset + 15), cy + Math.sin(ang) * (rOffset + 15), rOuter * 0.72, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.plateBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();

    // Radial cutout notches
    ctx2d.strokeStyle = pal.plateBg;
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 3; i++) {
      const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(ang) * 52, cy + Math.sin(ang) * 52);
      ctx2d.stroke();
    }

    // Header & Footer Warning Typography (strict maxWidth)
    ctx2d.fillStyle = '#181B20';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('QUARANTINE', cx, h * 0.73, w - 68);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BIOHAZARD ZONE // KEEP OUT', cx, h * 0.83, w - 76);
  }, { width: 512, height: 448, roughness: 0.42, metalness: 0.05, transparent: false });

  mountSurfaceDecal('main_sign_front_decal', facePlate, matMainDecal, [innerFaceW * 0.96, innerFaceH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Corner Rivets on Main Sign Frame
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`main_sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.boardW * 0.5 - 0.024 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.024 * S), L.boardZ + L.boardD * 0.5 + 0.003 * S);
      animGroup.add(rv);
    }
  }

  // Rear Mounting C-Channel Rails, U-Clamps & Inspection Plaque (back_34 polish)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.86, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, -0.024 * S], [0.048 * S, -0.024 * S], [0.048 * S, 0.024 * S], [-0.048 * S, 0.024 * S]],
    0.068 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const [rIdx, ryOff] of [[1, L.boardH * 0.28], [2, -L.boardH * 0.28]]) {
    const rail = makeMesh(`rear_channel_rail_${rIdx}`, railGeo, matSteel);
    rail.position.set(0, L.boardCenterY + ryOff, L.boardZ - L.boardD * 0.5 - 0.014 * S);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const clampBracket = makeMesh(`rear_u_clamp_${rIdx}_${sx > 0 ? 'l' : 'r'}`, clampGeo, matFrameDark);
      clampBracket.position.set(sx * L.postSpanX * 0.5, L.boardCenterY + ryOff, -0.010 * S);
      animGroup.add(clampBracket);
    }
  }
  railGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const rearPlaque = markNamedPart(makeMesh('rear_inspection_plaque', plaqueGeo, matSteel));
  rearPlaque.position.set(0, L.boardCenterY, L.boardZ - L.boardD * 0.5 - 0.006 * S);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA4B0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT QRN-04B', w * 0.5, 34, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('INSPECTED: OK', w * 0.5, 64, w - 28);
    ctx2d.fillStyle = '#C8D1DC';
    for (let bx = 32; bx < w - 32; bx += 10) {
      ctx2d.fillRect(bx, 84, (bx % 20 === 0) ? 5 : 2, 26);
    }
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  mountSurfaceDecal('rear_inspection_decal', rearPlaque, matRearDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Secondary Sub-Placard
  if (hasSubPlacard) {
    const subFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.012 * S, 2, smoothVal));
    const subFrame = markNamedPart(makeMesh('sub_placard_board', subFrameGeo, matFrameDark));
    subFrame.position.set(0, L.subCenterY, L.subZ);
    animGroup.add(subFrame);
    subFrameGeo.dispose();

    const matSubDecal = makeCanvasDecal('mat_sub_placard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.primary;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('AUTHORIZED PERSONNEL ONLY', w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = pal.primary;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('LEVEL 4 CONTAINMENT PROTOCOL', w * 0.5, h * 0.70, w - 56);
    }, { width: 512, height: 160, roughness: 0.44, metalness: 0.06, transparent: false });

    mountSurfaceDecal('sub_placard_front_decal', subFrame, matSubDecal, [L.subW * 0.92, L.subH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const subClamp = makeMesh(`sub_placard_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matSteel);
      subClamp.position.set(sx * L.postSpanX * 0.5, L.subCenterY, -0.008 * S);
      animGroup.add(subClamp);

      const subRivet = makeMesh(`sub_placard_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
      subRivet.position.set(sx * (L.subW * 0.5 - 0.028 * S), L.subCenterY, L.subZ + L.subD * 0.5 + 0.004 * S);
      animGroup.add(subRivet);
    }
  }
  clampGeo.dispose(); rivetGeo.dispose();

  // 5. Optional Top Rotating Strobe Beacon, Cage & Asymmetric Side Junction Box
  if (hasBeaconRig) {
    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX + L.rPost * 2.4, 0.056 * S, 0.084 * S, 0.012 * S, 2, smoothVal));
    const topBridge = markNamedPart(makeMesh('beacon_top_bridge', topBridgeGeo, matFrameDark));
    topBridge.position.set(0, L.postTopY + 0.026 * S, 0);
    animGroup.add(topBridge);
    topBridgeGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rDome * 1.24, 0], [L.rDome * 1.18, 0.036 * S], [L.rDome * 1.05, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(18, 12));
    const beaconBase = markNamedPart(makeMesh('beacon_pedestal', beaconBaseGeo, matFrameDark));
    beaconBase.position.set(0, L.beaconBaseY - 0.004 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [0, L.beaconCoreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreMesh = markNamedPart(makeMesh('beacon_led_core', coreGeo, matBeaconCore, false));
    beaconCorePivot.add(coreMesh);
    coreGeo.dispose();

    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCore * 1.65, L.rCore * 1.9, 0.014 * S, 0.004 * S, 1, 2.4));
    const reflectorMesh = makeMesh('beacon_reflector_vane', reflectorGeo, matSteel, false);
    reflectorMesh.position.set(0, 0, -L.rCore * 0.72);
    beaconCorePivot.add(reflectorMesh);
    reflectorGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rDome, 0], [L.rDome, 0.088 * S], [L.rDome * 0.86, 0.138 * S], [L.rDome * 0.52, 0.168 * S], [0, 0.178 * S]
    ], lodSeg(20, 14));
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.beaconBaseY + 0.044 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const crownCapGeo = makeLatheProfile([
      [0, 0], [L.rDome * 0.62, 0], [L.rDome * 0.58, 0.022 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    const crownCap = makeMesh('beacon_guard_cap', crownCapGeo, matSteel);
    crownCap.position.set(0, L.beaconBaseY + 0.214 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const guardR = L.rDome + 0.016 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const gx = Math.cos(ang) * guardR;
      const gz = Math.sin(ang) * guardR;
      makeStrutBetween(
        `beacon_cage_rod_${i + 1}`,
        [gx, L.beaconBaseY + 0.020 * S, gz],
        [Math.cos(ang) * (L.rDome * 0.48), L.beaconBaseY + 0.222 * S, Math.sin(ang) * (L.rDome * 0.48)],
        0.007 * S,
        matSteel,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Asymmetric Side Weatherproof Junction Box & Conduit Cable
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.016 * S, 2, smoothVal));
    const jBox = markNamedPart(makeMesh('side_junction_box', jBoxGeo, matPrimary));
    jBox.position.set(L.boxX, L.boxY, 0);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const jLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.86, L.boxH * 0.86, 0.018 * S, 0.006 * S, 1, 2.5));
    const jLid = makeMesh('junction_box_door', jLidGeo, matFrameDark);
    jLid.position.set(L.boxX, L.boxY, L.boxD * 0.5 + 0.006 * S);
    animGroup.add(jLid);
    jLidGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const ledAlarm = makeMesh('junction_led_alarm', ledGeo, matBeaconCore, false);
    ledAlarm.position.set(L.boxX - 0.028 * S, L.boxY + L.boxH * 0.24, L.boxD * 0.5 + 0.016 * S);
    animGroup.add(ledAlarm);

    const ledPower = makeMesh('junction_led_power', ledGeo, matStatusGreen, false);
    ledPower.position.set(L.boxX + 0.028 * S, L.boxY + L.boxH * 0.24, L.boxD * 0.5 + 0.016 * S);
    animGroup.add(ledPower);
    ledGeo.dispose();

    const conduitPts = [
      [L.boxX, L.boxY + L.boxH * 0.44, -0.01 * S],
      [L.boxX + 0.01 * S, L.boxY + L.boxH * 0.65, -0.04 * S],
      [L.postSpanX * 0.5 + L.rPost * 0.9, L.boardCenterY - 0.12 * S, -L.rPost * 0.85],
      [L.postSpanX * 0.5 + L.rPost * 0.7, L.postTopY - 0.04 * S, -L.rPost * 0.65],
      [0.14 * S, L.postTopY + 0.02 * S, -0.02 * S],
      [0, L.beaconBaseY + 0.01 * S, 0]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.013 * S, lodSeg(22, 14), 8, { capEnds: true });
    const conduitMesh = markNamedPart(makeMesh('beacon_power_conduit', conduitGeo, matRubber));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  const topCrownY = hasBeaconRig ? L.beaconBaseY + 0.245 * S : L.postTopY + 0.052 * S;
  addSocket('top_stack', animGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.postSpanX * 0.5 - L.rPost - 0.03 * S, L.boxY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mainFrame], {
    name: 'col_sign_upper',
    type: 'box',
    parentNode: animGroup,
    pad: 0.03 * S,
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