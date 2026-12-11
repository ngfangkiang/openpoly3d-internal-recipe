// Asset: mech_cockpit_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored hinged mech cockpit hatch with hollow boarding bay, coupled hydraulic pistons, viewport, manual lock wheel, and optional sensor pod.

export const meta = {
  id: 'mech_cockpit_hatch',
  name: 'Mech Cockpit Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['mech', 'cockpit', 'hatch', 'scifi', 'industrial', 'armored', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cockpit entry bay for pilot gear, power cells, or status VFX',
    top_stack: 'Top armor deck of the hatch lid for mounting beacons, crates, or small props',
    seat_point: 'Pilot boarding anchor inside the recessed cockpit hatch bay'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_olive',
      options: ['vanguard_olive', 'interceptor_white', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.95,
      max: 1.40,
      step: 0.05
    },
    hasSensorPod: {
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
      label: 'Vanguard Olive Hatch',
      values: { colorway: 'vanguard_olive', accentColor: '', hatchWidth: 1.15, hasSensorPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Hatch',
      values: { colorway: 'interceptor_white', accentColor: '', hatchWidth: 0.95, hasSensorPod: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Titan Bay Hatch',
      values: { colorway: 'hazard_amber', accentColor: '', hatchWidth: 1.40, hasSensorPod: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alert Open Hatch',
      values: { colorway: 'vanguard_olive', accentColor: '#00E5FF', hatchWidth: 1.20, hasSensorPod: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Interceptor Hatch',
      values: { colorway: 'interceptor_white', accentColor: '#FF3B6B', hatchWidth: 1.30, hasSensorPod: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mech_power_core_cell',
    'hangar_warning_beacon',
    'pilot_boarding_ladder',
    'hydraulic_lock_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_olive', 'interceptor_white', 'hazard_amber'], 'vanguard_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.95, 1.40, 1.15);
  const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasSensorPod, openAmount, nightMode, scale: scaleVal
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
    vanguard_olive:    { armor: '#556B52', frame: '#363D47', trim: '#D99B2B', steel: '#9AA6B4', chrome: '#CFD8E3', cushion: '#2B3038', glow: '#00E5FF', glass: '#7BC8E8' },
    interceptor_white: { armor: '#DCE3EC', frame: '#323A46', trim: '#C93B4B', steel: '#8B98A8', chrome: '#DDE5EE', cushion: '#2A2F3A', glow: '#2F8CFF', glass: '#8FD3F4' },
    hazard_amber:      { armor: '#D6942A', frame: '#333840', trim: '#C93B4B', steel: '#8E99A6', chrome: '#D4DCE5', cushion: '#2E2B28', glow: '#FF9E2C', glass: '#92D4EE' }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = hatchWidth * S;
  const baseD = 0.96 * S;
  const plinthH = 0.08 * S;
  const baseH = 0.42 * S;
  const wallT = 0.095 * S;
  const lidHingeY = plinthH + baseH;
  const lidHingeZ = -baseD * 0.46;
  const lidW = baseW * 0.96;
  const lidD = baseD * 0.92;
  const lidH = 0.13 * S;
  const crownH = 0.044 * S;
  const maxOpenRad = 1.30;
  const pistonX = baseW * 0.5 + 0.036 * S;
  const smoothness = Math.min(2.55, Math.max(2.25, roleProfile.smoothness || 2.45));

  const L = strictLayout({
    S, baseW, baseD, plinthH, baseH, wallT,
    lidHingeY, lidHingeZ, lidW, lidD, lidH, crownH,
    maxOpenRad, pistonX, smoothness
  });

  const matArmor = makeMat('mat_hatch_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hatch_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.72, metalness: 0.08,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hatch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hatch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_hatch_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCushion = makeMat('mat_hatch_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hatch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matFrontStencil = makeCanvasDecal('mat_hatch_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 4, 20);
      ctx2d.lineTo(x - 18, 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MECH BAY 07', w * 0.5, h * 0.66, w - 28);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });

  const matLidStencil = makeCanvasDecal('mat_hatch_lid_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(28, 34, 42, 0.92)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D99B2B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESSURIZED', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MANUAL RELEASE', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, roughness: 0.46, metalness: 0.10 });

  const matHudScreen = makeCanvasDecal('mat_hatch_hud_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEAL: LOCKED', 20, h * 0.32, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(20, h * 0.56, w * 0.62, 16);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(20, h * 0.78, w * 0.44, 12);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_armor) matByName.mat_hatch_armor.color.set(p.armor);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
    if (matByName.mat_hatch_steel) matByName.mat_hatch_steel.color.set(p.steel);
    if (matByName.mat_hatch_chrome) matByName.mat_hatch_chrome.color.set(p.chrome);
    if (matByName.mat_hatch_cushion) matByName.mat_hatch_cushion.color.set(p.cushion);
    if (matByName.mat_hatch_glass) matByName.mat_hatch_glass.color.set(p.glass);
    if (matByName.mat_hatch_glow) {
      matByName.mat_hatch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hatch_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hatch_glow, gHex, 1.35);
    }
    if (matByName.mat_hatch_hud_screen) {
      setDayEmissive(matByName.mat_hatch_hud_screen, gHex, 0.35);
      setNightEmissive(matByName.mat_hatch_hud_screen, gHex, 1.15);
    }
  });

  // ---- 1. Primary Base Assembly: Mounting Deck Plinth & Hollow Armored Coaming ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.14 * S, L.plinthH, L.baseD + 0.14 * S, 0.020 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.94 }
  ));
  const plinthMesh = markNamedPart(makeMesh('hatch_deck_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coamingGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.80, 0.020 * S, { upAxis: '+y' }
  );
  const coamingMesh = markNamedPart(makeMesh('hatch_coaming_base', coamingGeo, matArmor));
  coamingMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH - 0.018 * S, 0.088 * S, 0.014 * S, 2, 2.5));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.plinthH * 0.92, 0.105 * S, 0.012 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 6);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`hatch_corner_bumper_${tag}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.plinthH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.028 * S));
      animGroup.add(bumper);

      const gusset = makeMesh(`hatch_deck_gusset_${tag}`, gussetGeo, matSteel);
      gusset.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.plinthH * 0.46, sz * (L.baseD * 0.5 + 0.018 * S));
      animGroup.add(gusset);

      const bolt = makeMesh(`hatch_deck_bolt_${tag}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.plinthH + 0.004 * S, sz * (L.baseD * 0.5 + 0.032 * S));
      animGroup.add(bolt);

      const rivet = makeMesh(`hatch_coaming_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.plinthH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }

    // Side grab rails
    const grabPts = [
      [sx * (L.baseW * 0.5 - 0.012 * S), L.plinthH + L.baseH * 0.62, -0.14 * S],
      [sx * (L.baseW * 0.5 + 0.046 * S), L.plinthH + L.baseH * 0.62, -0.12 * S],
      [sx * (L.baseW * 0.5 + 0.046 * S), L.plinthH + L.baseH * 0.62, 0.14 * S],
      [sx * (L.baseW * 0.5 - 0.012 * S), L.plinthH + L.baseH * 0.62, 0.16 * S]
    ];
    const grabGeo = makeTaperedTube(grabPts, 0.013 * S, 10, 8, { capEnds: true });
    const grabMesh = makeMesh(`hatch_side_rail_${sx > 0 ? 'l' : 'r'}`, grabGeo, matTrim);
    animGroup.add(grabMesh);
    grabGeo.dispose();

    // Exterior lower clevis bracket for telescoping piston
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.072 * S, 0.010 * S, 1, 2.8));
    const clevis = makeMesh(`hatch_piston_clevis_base_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matSteel);
    clevis.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.plinthH + L.baseH * 0.44, L.lidHingeZ + L.lidD * 0.28);
    animGroup.add(clevis);
    clevisGeo.dispose();
  }
  bumperGeo.dispose();
  gussetGeo.dispose();
  boltGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Front Latch Affordance, Boarding Step & Stencil Decal ----
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0.065 * S], [0.12 * S, 0.065 * S], [0.095 * S, -0.055 * S], [-0.095 * S, -0.055 * S]],
    0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockHousing = markNamedPart(makeMesh('hatch_lock_housing', lockHousingGeo, matFrame));
  lockHousing.position.set(0, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const lockCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lockCore = markNamedPart(makeMesh('hatch_lock_status_bar', lockCoreGeo, matGlow, false));
  lockCore.position.set(0, L.lidHingeY - 0.060 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockCore);
  lockCoreGeo.dispose();

  const stepBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.48, 0.036 * S, 0.075 * S, 0.008 * S, 1, 2.8));
  const stepBar = markNamedPart(makeMesh('hatch_boarding_step', stepBarGeo, matSteel));
  stepBar.position.set(0, L.plinthH + 0.045 * S, L.baseD * 0.5 + 0.072 * S);
  animGroup.add(stepBar);
  stepBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hatch_step_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.baseW * 0.19, L.plinthH + 0.045 * S, L.baseD * 0.5 - 0.010 * S],
      [sx * L.baseW * 0.19, L.plinthH + 0.045 * S, L.baseD * 0.5 + 0.068 * S],
      0.014 * S, matFrame, { embed: 0.012 * S, parent: animGroup }
    );
  }

  mountSurfaceDecal('hatch_front_stencil_decal', coamingMesh, matFrontStencil, [0.34 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Back-3/4 Mechanical Detail: Rear Power Manifold, Exhaust Louvers & Coolant Conduits ----
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.46, L.baseH * 0.52, 0.105 * S, 0.016 * S, 2, 2.5));
  const manifoldMesh = markNamedPart(makeMesh('hatch_rear_manifold', manifoldGeo, matFrame));
  manifoldMesh.position.set(0, L.plinthH + L.baseH * 0.34, -L.baseD * 0.5 - 0.036 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const ventGeo = makeRecessedPanel(L.baseW * 0.16, L.baseH * 0.36, 0.046 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' });
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`hatch_rear_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matSteel);
    vent.position.set(sx * L.baseW * 0.34, L.plinthH + L.baseH * 0.38, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(vent);

    const pipePts = [
      [sx * L.baseW * 0.15, L.plinthH + L.baseH * 0.42, -L.baseD * 0.5 - 0.072 * S],
      [sx * L.baseW * 0.19, L.plinthH + L.baseH * 0.24, -L.baseD * 0.5 - 0.092 * S],
      [sx * L.baseW * 0.19, L.plinthH * 0.55, -L.baseD * 0.5 - 0.048 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.018 * S, 10, 8, { capEnds: true });
    const pipeMesh = makeMesh(`hatch_rear_conduit_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matTrim);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();
  }
  ventGeo.dispose();

  // Rear Hinge Knuckles & Axle Pin
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.095 * S, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hatch_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * L.lidW * 0.32, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, L.lidW * 0.78, 12);
  const axleMesh = markNamedPart(makeMesh('hatch_hinge_axle', axleGeo, matChrome));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // ---- 4. Interior Cockpit Boarding Bay (Visible when open) ----
  const innerW = L.baseW - L.wallT * 2.08;
  const innerD = L.baseD - L.wallT * 2.08;
  const floorY = L.plinthH + L.baseH * 0.20;

  const cushionGeo = makeRoundedBox(innerW * 0.68, L.baseH * 0.52, 0.068 * S, 0.018 * S, 2, 2.2);
  const cushionMesh = markNamedPart(makeMesh('hatch_interior_cushion', cushionGeo, matCushion));
  cushionMesh.position.set(0, floorY + L.baseH * 0.32, -innerD * 0.5 + 0.044 * S);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.56, 0.145 * S, 0.072 * S, 0.014 * S, 1, 2.8));
  const consoleMesh = markNamedPart(makeMesh('hatch_interior_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, floorY + 0.135 * S, innerD * 0.5 - 0.046 * S);
  consoleMesh.rotation.x = -0.32;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('hatch_interior_hud_decal', consoleMesh, matHudScreen, [innerW * 0.44, 0.095 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rungGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, innerW * 0.46, 8);
  for (const [idx, rz] of [[1, 0.05 * S], [2, -0.09 * S]]) {
    const rung = makeMesh(`hatch_interior_rung_${idx}`, rungGeo, matSteel);
    rung.rotation.z = Math.PI * 0.5;
    rung.position.set(0, floorY + 0.020 * S, rz);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // ---- 5. Articulated Armored Hatch Lid (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

  const lidSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lidW, L.lidH, L.lidD, 0.024 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.90 }
  ));
  const lidSlab = markNamedPart(makeMesh('hatch_lid_armor', lidSlabGeo, matArmor));
  lidSlab.position.set(0, L.lidH * 0.5 + 0.004 * S, L.lidD * 0.5);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lidW * 0.78, L.crownH, L.lidD * 0.76, 0.016 * S,
    { segments: 2, smoothness: 2.5, taper: 0.92 }
  ));
  const crownMesh = markNamedPart(makeMesh('hatch_lid_crown', crownGeo, matFrame));
  crownMesh.position.set(0, L.lidH + L.crownH * 0.44, L.lidD * 0.48);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Armored Recessed Viewport on Front Half of Lid
  const vpW = L.lidW * 0.42;
  const vpD = L.lidD * 0.22;
  const vpY = L.lidH + L.crownH + 0.008 * S;
  const vpZ = L.lidD * 0.71;

  const vpFrameGeo = makeRecessedPanel(vpW, 0.044 * S, vpD, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' });
  const vpFrame = markNamedPart(makeMesh('hatch_viewport_frame', vpFrameGeo, matSteel));
  vpFrame.position.set(0, vpY, vpZ);
  lidOffset.add(vpFrame);
  vpFrameGeo.dispose();

  const vpGlassGeo = makeRoundedBox(vpW - 0.056 * S, 0.012 * S, vpD - 0.056 * S, 0.004 * S, 1, 2.8);
  const vpGlass = markNamedPart(makeMesh('hatch_viewport_glass', vpGlassGeo, matGlass, false));
  vpGlass.position.set(0, vpY + 0.012 * S, vpZ);
  lidOffset.add(vpGlass);
  vpGlassGeo.dispose();

  // Asymmetric Manual Release Lock Wheel on Lid Deck
  const wheelX = -L.lidW * 0.14;
  const wheelZ = L.lidD * 0.36;
  const wheelY = L.lidH + L.crownH + 0.036 * S;
  const rWheel = 0.105 * S;

  const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.016 * S, 10, 20);
  const wheelRim = markNamedPart(makeMesh('hatch_lock_wheel', wheelRimGeo, matTrim));
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelRim.position.set(wheelX, wheelY, wheelZ);
  lidOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = new THREE.CylinderGeometry(0.030 * S, 0.034 * S, 0.056 * S, 10);
  const wheelHub = makeMesh('hatch_lock_wheel_hub', wheelHubGeo, matSteel);
  wheelHub.position.set(wheelX, wheelY - 0.012 * S, wheelZ);
  lidOffset.add(wheelHub);
  wheelHubGeo.dispose();

  const spokeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, rWheel * 1.92, 6);
  for (const ang of [0, Math.PI * 0.5]) {
    const spoke = makeMesh(`hatch_lock_spoke_${ang === 0 ? 'a' : 'b'}`, spokeGeo, matChrome);
    spoke.rotation.z = Math.PI * 0.5;
    spoke.rotation.y = ang;
    spoke.position.set(wheelX, wheelY, wheelZ);
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Lid Hinge Straps, Side Piston Brackets & Front Clasp Tongue
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.25 * S, 0.008 * S, 1, 2.8));
  const lidClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.058 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`hatch_lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matSteel);
    strap.position.set(sx * L.lidW * 0.32, L.lidH + 0.006 * S, 0.11 * S);
    lidOffset.add(strap);

    const lidClevis = makeMesh(`hatch_piston_clevis_lid_${sx > 0 ? 'l' : 'r'}`, lidClevisGeo, matSteel);
    lidClevis.position.set(sx * (L.lidW * 0.5 + 0.022 * S), L.lidH * 0.52, L.lidD * 0.38);
    lidOffset.add(lidClevis);
  }
  strapGeo.dispose();
  lidClevisGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('hatch_lid_clasp', claspGeo, matSteel));
  claspMesh.position.set(0, 0.008 * S, L.lidD + 0.010 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // Underside Interior Grab Bar (visible when lid opens)
  const underGrabPts = [
    [-0.14 * S, 0.012 * S, L.lidD * 0.72],
    [-0.12 * S, -0.036 * S, L.lidD * 0.72],
    [0.12 * S, -0.036 * S, L.lidD * 0.72],
    [0.14 * S, 0.012 * S, L.lidD * 0.72]
  ];
  const underGrabGeo = makeTaperedTube(underGrabPts, 0.012 * S, 10, 8, { capEnds: true });
  const underGrab = makeMesh('hatch_lid_inner_handle', underGrabGeo, matTrim);
  lidOffset.add(underGrab);
  underGrabGeo.dispose();

  mountSurfaceDecal('hatch_lid_stencil_decal', crownMesh, matLidStencil, [0.28 * S, 0.098 * S], {
    face: '+y',
    offsetUV: [0.14 * S, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- 6. Coupled Telescoping Hydraulic Actuators (`look_at_pair`) ----
  for (const sx of [-1, 1]) {
    buildTelescopingPiston(
      `hatch_piston_${sx > 0 ? 'l' : 'r'}`,
      animGroup,
      [sx * L.pistonX, L.plinthH + L.baseH * 0.44, L.lidHingeZ + L.lidD * 0.28],
      lidOffset,
      [sx * L.pistonX, L.lidH * 0.52, L.lidD * 0.38],
      [0.022 * S, 0.012 * S],
      { cylinder: matSteel, rod: matChrome },
      { embed: 0.012 * S, maxStrokeRatio: 2.05 }
    );
  }

  // ---- 7. Optional Structure Knob: Asymmetric Optical Sensor Pod, Comms Antenna & Beacon ----
  if (hasSensorPod) {
    const podX = L.lidW * 0.29;
    const podZ = L.lidD * 0.24;
    const podY = L.lidH + L.crownH + 0.045 * S;

    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.095 * S, 0.17 * S, 0.018 * S, 2, 2.4));
    const podBody = markNamedPart(makeMesh('hatch_sensor_pod', podBodyGeo, matArmor));
    podBody.position.set(podX, podY, podZ);
    lidOffset.add(podBody);
    podBodyGeo.dispose();

    const podLensGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.028 * S, 12);
    const podLens = makeMesh('hatch_sensor_lens', podLensGeo, matGlow, false);
    podLens.rotation.x = Math.PI * 0.5;
    podLens.position.set(podX, podY + 0.004 * S, podZ + 0.086 * S);
    lidOffset.add(podLens);
    podLensGeo.dispose();

    const antPts = [
      [podX + 0.042 * S, podY + 0.036 * S, podZ - 0.042 * S],
      [podX + 0.056 * S, podY + 0.16 * S, podZ - 0.068 * S],
      [podX + 0.064 * S, podY + 0.27 * S, podZ - 0.090 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.010 * S, 0.006 * S, 0.004 * S], 8, 6, { capEnds: true });
    const antMesh = markNamedPart(makeMesh('hatch_comms_antenna', antGeo, matSteel));
    lidOffset.add(antMesh);
    antGeo.dispose();

    const antTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const antTip = makeMesh('hatch_antenna_beacon', antTipGeo, matGlow, false);
    antTip.position.set(podX + 0.064 * S, podY + 0.276 * S, podZ - 0.090 * S);
    lidOffset.add(antTip);
    antTipGeo.dispose();

    const cablePts = [
      [podX - 0.068 * S, podY - 0.010 * S, podZ - 0.030 * S],
      [podX - 0.135 * S, podY - 0.022 * S, podZ - 0.068 * S],
      [podX - 0.175 * S, L.lidH + L.crownH * 0.5, podZ - 0.020 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.012 * S, 8, 6, { capEnds: true });
    const cableMesh = makeMesh('hatch_sensor_conduit', cableGeo, matFrame);
    lidOffset.add(cableMesh);
    cableGeo.dispose();

    // Side emergency status beacon on +X coaming wall
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.072 * S, 0.072 * S, 0.010 * S, 1, 2.8));
    const beaconBase = makeMesh('hatch_side_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(L.baseW * 0.5 + 0.018 * S, L.plinthH + L.baseH * 0.78, L.baseD * 0.26);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const beaconDome = markNamedPart(makeMesh('hatch_side_beacon_light', beaconDomeGeo, matGlow, false));
    beaconDome.position.set(L.baseW * 0.5 + 0.044 * S, L.plinthH + L.baseH * 0.78, L.baseD * 0.26);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, floorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('seat_point', animGroup, [0, floorY + 0.06 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['character_driver']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.crownH + 0.02 * S, L.lidD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hatch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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