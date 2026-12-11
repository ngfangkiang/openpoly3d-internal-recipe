// Asset: ceiling_data_projector | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Commercial ceiling-mounted DLP/laser data projector with telescoping drop mount,
// gimbal pitch yoke, sliding optical lens shutter, recessed cooling louvers, and rear I/O bay.

export const meta = {
  id: 'ceiling_data_projector',
  name: 'Ceiling Data Projector',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted_fixture', 'sliding_lens_shutter', 'pitch_gimbal', 'customizable_colorway'],
  sceneTags: ['projector', 'ceiling', 'office', 'classroom', 'conference', 'tech', 'av_equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ceiling canopy flange anchor for ceiling slab or conduit junction',
    vfx_emitter: 'Front optical lens aperture for volumetric projection beam VFX',
    tabletop_center: 'Upper chassis mounting center for sensor pods or streaming hubs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'conference_slate', 'pro_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.24,
      max: 0.68,
      step: 0.04
    },
    hasCableConduit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shutterOpen: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Conference Projector',
      values: { colorway: 'arctic_white', accentColor: '', dropLength: 0.40, hasCableConduit: true, shutterOpen: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Flush Closed Mount',
      values: { colorway: 'conference_slate', accentColor: '', dropLength: 0.24, hasCableConduit: false, shutterOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Auditorium Long-Drop Rig',
      values: { colorway: 'pro_obsidian', accentColor: '', dropLength: 0.64, hasCableConduit: true, shutterOpen: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Projection Session',
      values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', dropLength: 0.44, hasCableConduit: true, shutterOpen: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Classroom Drop',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', dropLength: 0.56, hasCableConduit: false, shutterOpen: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'motorized_projection_screen',
    'conference_table_hub',
    'wall_av_control_panel',
    'wireless_presentation_remote'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'conference_slate', 'pro_obsidian'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dropLength = clamp(options.dropLength, 0.24, 0.68, 0.40);
  const hasCableConduit = options.hasCableConduit !== undefined ? Boolean(options.hasCableConduit) : true;
  const shutterOpen = clamp(options.shutterOpen, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, dropLength, hasCableConduit, shutterOpen, nightMode, scale: S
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
    arctic_white:     { body: '#E8EDF2', trim: '#3B424D', metal: '#B8C4D0', grip: '#252A32', glow: '#00E5FF', led: '#3FB950' },
    conference_slate: { body: '#5C6675', trim: '#2E343E', metal: '#A6B3C2', grip: '#1F232A', glow: '#4CC9F0', led: '#FF9E2C' },
    pro_obsidian:     { body: '#2C313A', trim: '#1B1F26', metal: '#8F9AA8', grip: '#15181E', glow: '#00E5FF', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = 0.42 * S;
  const bodyH = 0.125 * S;
  const bodyD = 0.34 * S;
  const footH = 0.016 * S;
  const bodyY = footH + bodyH * 0.5;
  const bodyDropY = bodyH * 0.5 + 0.056 * S;
  const gimbalY = bodyY + bodyDropY;
  const dropH = dropLength * S;
  const plateH = 0.018 * S;
  const ceilingY = gimbalY + dropH + plateH;
  const lensX = 0.088 * S;
  const rLens = 0.036 * S;
  const rPoleOuter = 0.024 * S;
  const rPoleInner = 0.018 * S;
  const shutterStroke = 0.102 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyY, bodyDropY,
    gimbalY, dropH, plateH, ceilingY, lensX, rLens,
    rPoleOuter, rPoleInner, shutterStroke
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.52);

  const matBody = makeMat('mat_proj_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25
  });
  const matTrim = makeMat('mat_proj_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matMetal = makeMat('mat_proj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_proj_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.55
  });
  const matGlass = makeMat('mat_proj_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_proj_beam_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_proj_status_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.30 : 0.35,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_proj_body) matByName.mat_proj_body.color.set(p.body);
    if (matByName.mat_proj_trim) matByName.mat_proj_trim.color.set(p.trim);
    if (matByName.mat_proj_metal) matByName.mat_proj_metal.color.set(p.metal);
    if (matByName.mat_proj_grip) matByName.mat_proj_grip.color.set(p.grip);
    if (matByName.mat_proj_beam_core) {
      matByName.mat_proj_beam_core.color.set(g);
      setDayEmissive(matByName.mat_proj_beam_core, g, 0.22);
      setNightEmissive(matByName.mat_proj_beam_core, g, 1.55);
    }
    if (matByName.mat_proj_status_led) {
      matByName.mat_proj_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_proj_status_led, p.led, 0.35);
      setNightEmissive(matByName.mat_proj_status_led, p.led, 1.30);
    }
  });

  // 1. Ceiling Canopy Plate, Bolts & Telescoping Drop Column (Stationary on animGroup)
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plateH, 0.18 * S, 0.012 * S, 2, smooth));
  const canopyPlate = markNamedPart(makeMesh('ceiling_canopy_plate', canopyGeo, matMetal));
  canopyPlate.position.set(0, L.ceilingY - L.plateH * 0.5, 0);
  animGroup.add(canopyPlate);
  canopyGeo.dispose();

  const escutcheonGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.010 * S],
    [0.036 * S, 0.022 * S], [0.030 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const escutcheon = makeMesh('ceiling_escutcheon_collar', escutcheonGeo, matTrim);
  escutcheon.rotation.x = Math.PI;
  escutcheon.position.set(0, L.ceilingY - L.plateH + 0.004 * S, 0);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`ceiling_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * 0.068 * S, L.ceilingY - L.plateH - 0.003 * S, sz * 0.068 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const poleUpperH = L.dropH * 0.58;
  const poleLowerH = L.dropH * 0.56;
  const poleUpperGeo = makeLatheProfile([
    [0, 0], [L.rPoleOuter, 0], [L.rPoleOuter, poleUpperH], [0, poleUpperH]
  ], 14);
  const poleUpper = markNamedPart(makeMesh('mount_pole_upper', poleUpperGeo, matMetal));
  poleUpper.position.set(0, L.ceilingY - L.plateH - poleUpperH + 0.006 * S, 0);
  animGroup.add(poleUpper);
  poleUpperGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPoleOuter + 0.007 * S, 0], [L.rPoleOuter + 0.009 * S, 0.014 * S],
    [L.rPoleOuter + 0.009 * S, 0.028 * S], [L.rPoleOuter + 0.007 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('mount_lock_collar', collarGeo, matGrip));
  lockCollar.position.set(0, L.ceilingY - L.plateH - poleUpperH - 0.010 * S, 0);
  animGroup.add(lockCollar);
  collarGeo.dispose();

  const poleLowerGeo = makeLatheProfile([
    [0, 0], [L.rPoleInner, 0], [L.rPoleInner, poleLowerH], [0, poleLowerH]
  ], 14);
  const poleLower = markNamedPart(makeMesh('mount_pole_lower', poleLowerGeo, matMetal));
  poleLower.position.set(0, L.gimbalY + 0.014 * S, 0);
  animGroup.add(poleLower);
  poleLowerGeo.dispose();

  const yokeTop = markNamedPart(makeMesh(
    'mount_gimbal_yoke_top',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.056 * S, 0.007 * S, 1, smooth)),
    matTrim
  ));
  yokeTop.position.set(0, L.gimbalY + 0.024 * S, 0);
  animGroup.add(yokeTop);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.052 * S, 0.044 * S, 0.005 * S, 1, smooth));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`mount_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sgn * 0.036 * S, L.gimbalY + 0.002 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.098 * S, 10);
  const yokeAxle = makeMesh('mount_gimbal_axle', axleGeo, matMetal);
  yokeAxle.rotation.z = Math.PI * 0.5;
  yokeAxle.position.set(0, L.gimbalY, 0);
  animGroup.add(yokeAxle);
  axleGeo.dispose();

  // 2. Articulated Projector Pitch Gimbal (Zeroed Rest Pose)
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 22] }
  }));
  const headTiltOff = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [0.06, 0, 0] });

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.056 * S, 0.008 * S, 1, smooth));
  const spiderHub = markNamedPart(makeMesh('mount_spider_hub', hubGeo, matMetal));
  spiderHub.position.set(0, -0.016 * S, 0);
  headTiltOff.add(spiderHub);
  hubGeo.dispose();

  const chassisTopLocalY = -L.bodyDropY + L.bodyH * 0.5;
  const standoffGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const ax = sx * 0.125 * S;
      const az = sz * 0.095 * S;
      makeStrutBetween(
        `mount_spider_arm_${tag}`,
        [sx * 0.022 * S, -0.018 * S, sz * 0.022 * S],
        [ax, chassisTopLocalY + 0.004 * S, az],
        0.008 * S,
        matMetal,
        { parent: headTiltOff, embed: 0.012 * S }
      );
      const standoff = makeMesh(`mount_standoff_${tag}`, standoffGeo, matTrim);
      standoff.position.set(ax, chassisTopLocalY + 0.002 * S, az);
      headTiltOff.add(standoff);
    }
  }
  standoffGeo.dispose();

  // 3. Primary Projector Chassis, Trim Seam & Feet
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, 2, smooth, 0.96);
  const chassisMesh = markNamedPart(makeMesh('projector_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, -L.bodyDropY, 0);
  headTiltOff.add(chassisMesh);
  chassisGeo.dispose();

  const seamGeo = makeRoundedBox(L.bodyW + 0.008 * S, 0.012 * S, L.bodyD + 0.008 * S, 0.006 * S, 1, smooth);
  const seamBelt = makeMesh('projector_waist_trim', seamGeo, matTrim);
  seamBelt.position.set(0, -L.bodyDropY - 0.004 * S, 0);
  headTiltOff.add(seamBelt);
  seamGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`projector_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.bodyW * 0.38), -L.bodyDropY - L.bodyH * 0.5 - L.footH + 0.006 * S, sz * (L.bodyD * 0.36));
      headTiltOff.add(foot);
    }
  }
  footGeo.dispose();

  // 4. Front Optical Lens Bay (+Z, Asymmetric +X Offset) & Sliding Shutter
  const frontZ = L.bodyD * 0.5;
  const lensBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.132 * S, 0.094 * S, 0.036 * S, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const lensBezel = markNamedPart(makeMesh('projector_lens_bezel', lensBezelGeo, matTrim));
  lensBezel.position.set(L.lensX, -L.bodyDropY, frontZ + 0.010 * S);
  headTiltOff.add(lensBezel);
  lensBezelGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.12, 0], [L.rLens * 1.12, 0.022 * S],
    [L.rLens * 1.04, 0.026 * S], [L.rLens * 1.04, 0.044 * S],
    [L.rLens * 0.92, 0.052 * S], [L.rLens * 0.78, 0.052 * S],
    [L.rLens * 0.74, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const lensBarrel = markNamedPart(makeMesh('projector_lens_barrel', barrelGeo, matMetal));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(L.lensX, -L.bodyDropY, frontZ + 0.002 * S);
  headTiltOff.add(lensBarrel);
  barrelGeo.dispose();

  const focusRingGeo = new THREE.TorusGeometry(L.rLens * 1.04, 0.0055 * S, 8, 20);
  const focusRing = makeMesh('projector_focus_ring', focusRingGeo, matGrip);
  focusRing.position.set(L.lensX, -L.bodyDropY, frontZ + 0.036 * S);
  headTiltOff.add(focusRing);
  focusRingGeo.dispose();

  const emitterGeo = new THREE.SphereGeometry(L.rLens * 0.62, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const lensEmitter = markNamedPart(makeMesh('projector_lens_emitter', emitterGeo, matGlow, false));
  lensEmitter.rotation.x = Math.PI * 0.5;
  lensEmitter.position.set(L.lensX, -L.bodyDropY, frontZ + 0.032 * S);
  headTiltOff.add(lensEmitter);
  emitterGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.76, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const lensGlass = markNamedPart(makeMesh('projector_lens_glass', lensGlassGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(L.lensX, -L.bodyDropY, frontZ + 0.030 * S);
  headTiltOff.add(lensGlass);
  lensGlassGeo.dispose();

  const railGeo = makeRoundedBox(0.21 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  for (const [rIdx, ry] of [[1, 0.048 * S], [2, -0.048 * S]]) {
    const rail = makeMesh(`shutter_rail_${rIdx}`, railGeo, matMetal);
    rail.position.set(L.lensX - L.shutterStroke * 0.45, -L.bodyDropY + ry, frontZ + 0.032 * S);
    headTiltOff.add(rail);
  }
  railGeo.dispose();

  const shutterPivot = markNamedPart(mountPivotAtLocal('drawer_shutter_pivot', headTiltOff, [L.lensX, -L.bodyDropY, frontZ + 0.056 * S], {
    role: 'lens_shutter_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.shutterStroke, 0] },
    defaultOpenRatio: shutterOpen
  }));
  const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', {
    pos: [-shutterOpen * L.shutterStroke, 0, 0]
  });
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.010 * S, 0.004 * S, 1, smooth));
  const shutterDoor = markNamedPart(makeMesh('projector_lens_shutter', shutterGeo, matBody));
  const shutterGrip = makeMesh('projector_shutter_tab', makeRoundedBox(0.012 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGrip);
  shutterGrip.position.set(0.030 * S, 0, 0.006 * S);
  shutterOff.add(shutterDoor, shutterGrip);
  shutterGeo.dispose();

  // Front Exhaust Grille (-X Side) & IR Receiver
  const frontVentGeo = makeRecessedPanel(0.145 * S, 0.072 * S, 0.022 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const frontVent = markNamedPart(makeMesh('projector_front_exhaust', frontVentGeo, matTrim));
  frontVent.position.set(-0.092 * S, -L.bodyDropY, frontZ + 0.003 * S);
  headTiltOff.add(frontVent);
  frontVentGeo.dispose();

  const fSlatGeo = makeRoundedBox(0.124 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`front_vent_slat_${i + 1}`, fSlatGeo, matGrip);
    slat.position.set(-0.092 * S, -L.bodyDropY - 0.021 * S + i * 0.014 * S, frontZ + 0.007 * S);
    slat.rotation.x = 0.25;
    headTiltOff.add(slat);
  }
  fSlatGeo.dispose();

  const irDome = makeMesh('projector_ir_sensor', new THREE.SphereGeometry(0.011 * S, 10, 8), matGrip);
  irDome.position.set(-0.005 * S, -L.bodyDropY + 0.024 * S, frontZ + 0.004 * S);
  headTiltOff.add(irDome);

  // 5. Side Cooling Louver Bays (+X / -X)
  const sSlatGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.155 * S, 0.002 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.024 * S, 0.068 * S, 0.18 * S, 0.009 * S, 0.014 * S, 0.004 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const sideBay = markNamedPart(makeMesh(`projector_side_vent_${tag}`, sideBayGeo, matTrim));
    sideBay.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), -L.bodyDropY, -0.01 * S);
    headTiltOff.add(sideBay);
    sideBayGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const sSlat = makeMesh(`side_vent_slat_${tag}_${i + 1}`, sSlatGeo, matGrip);
      sSlat.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), -L.bodyDropY - 0.018 * S + i * 0.012 * S, -0.01 * S);
      headTiltOff.add(sSlat);
    }
  }
  sSlatGeo.dispose();

  // 6. Top Status Strip, Control Keypad & Tech Decal (+Y)
  const topTrim = makeMesh('projector_top_trim_bar', makeRoundedBox(L.bodyW * 0.72, 0.008 * S, 0.026 * S, 0.003 * S, 1, smooth), matMetal);
  topTrim.position.set(0, chassisTopLocalY + 0.004 * S, L.bodyD * 0.34);
  headTiltOff.add(topTrim);

  const ledGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.006 * S, 8);
  for (const [lIdx, lx, matUse] of [[1, -0.06 * S, matLed], [2, -0.04 * S, matGlow], [3, -0.02 * S, matLed]]) {
    const led = makeMesh(`projector_status_led_${lIdx}`, ledGeo, matUse, false);
    led.position.set(lx, chassisTopLocalY + 0.006 * S, L.bodyD * 0.34);
    headTiltOff.add(led);
  }
  ledGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_proj_top_keypad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B778C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.30, h * 0.50, h * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LASER 4K PRO', w * 0.52, h * 0.44, w * 0.42);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('HDMI · LAN · 5000LM', w * 0.52, h * 0.70, w * 0.42);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('projector_top_spec_decal', chassisMesh, matTopDecal, [0.18 * S, 0.068 * S], {
    face: '+y',
    offsetUV: [-0.075 * S, 0.065 * S],
    surfaceOffset: 0.0045 * S,
    parent: headTiltOff
  });

  // 7. Rear I/O Connector Bay (-Z, Back 3/4 Detail) & Optional Cable Conduit
  const rearZ = -L.bodyD * 0.5;
  const ioBayGeo = makeRecessedPanel(0.29 * S, 0.072 * S, 0.024 * S, 0.009 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('projector_rear_io_bay', ioBayGeo, matTrim));
  ioBay.position.set(0, -L.bodyDropY, rearZ - 0.006 * S);
  headTiltOff.add(ioBay);
  ioBayGeo.dispose();

  const matIoDecal = makeCanvasDecal('mat_proj_rear_io', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525C6B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D8E1EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    const labels = ['HDMI 1', 'HDMI 2', 'USB-C', 'LAN', 'AC IN'];
    for (let i = 0; i < labels.length; i++) {
      const cx = (i + 0.5) * (w / labels.length);
      ctx2d.fillText(labels[i], cx, h * 0.30, (w / labels.length) - 10);
      ctx2d.fillStyle = i === 4 ? '#343B46' : '#0E1116';
      ctx2d.fillRect(cx - 28, h * 0.44, 56, h * 0.34);
      ctx2d.strokeStyle = '#8FA0B5';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(cx - 28, h * 0.44, 56, h * 0.34);
      ctx2d.fillStyle = '#D8E1EC';
    }
  }, { width: 512, height: 128, roughness: 0.40, metalness: 0.22 });
  mountSurfaceDecal('projector_rear_io_decal', ioBay, matIoDecal, [0.255 * S, 0.048 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.003 * S,
    parent: headTiltOff
  });

  const portGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (const [pIdx, px] of [[1, -0.095 * S], [2, -0.045 * S], [3, 0.095 * S]]) {
    const port = makeMesh(`rear_io_port_${pIdx}`, portGeo, matMetal);
    port.position.set(px, -L.bodyDropY - 0.006 * S, rearZ - 0.010 * S);
    headTiltOff.add(port);
  }
  portGeo.dispose();

  if (hasCableConduit) {
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, 0.026 * S], [0.085 * S, 0.026 * S], [0.068 * S, -0.026 * S], [-0.068 * S, -0.026 * S]],
      0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const cableShroud = markNamedPart(makeMesh('projector_cable_shroud', shroudGeo, matBody));
    cableShroud.position.set(0.015 * S, -L.bodyDropY, rearZ - 0.026 * S);
    headTiltOff.add(cableShroud);
    shroudGeo.dispose();

    const powerCableGeo = makeTaperedTube([
      [0.055 * S, -L.bodyDropY, rearZ - 0.028 * S],
      [0.052 * S, -L.bodyDropY + 0.035 * S, rearZ - 0.052 * S],
      [0.030 * S, -0.015 * S, -0.062 * S],
      [0.014 * S, 0.025 * S, -0.026 * S]
    ], 0.0065 * S, 14, 8);
    const powerCable = markNamedPart(makeMesh('projector_power_cable', powerCableGeo, matGrip));
    headTiltOff.add(powerCable);
    powerCableGeo.dispose();

    const hdmiCableGeo = makeTaperedTube([
      [-0.035 * S, -L.bodyDropY, rearZ - 0.028 * S],
      [-0.038 * S, -L.bodyDropY + 0.038 * S, rearZ - 0.054 * S],
      [-0.024 * S, -0.012 * S, -0.060 * S],
      [-0.012 * S, 0.025 * S, -0.026 * S]
    ], 0.0052 * S, 14, 8);
    const hdmiCable = markNamedPart(makeMesh('projector_hdmi_cable', hdmiCableGeo, matTrim));
    headTiltOff.add(hdmiCable);
    hdmiCableGeo.dispose();

    const dongle = markNamedPart(makeMesh(
      'projector_wifi_dongle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, smooth)),
      matTrim
    ));
    dongle.position.set(-0.115 * S, -L.bodyDropY + 0.004 * S, rearZ - 0.026 * S);
    const dongleLed = makeMesh('projector_wifi_led', new THREE.SphereGeometry(0.004 * S, 8, 6), matGlow, false);
    dongleLed.position.set(-0.115 * S, -L.bodyDropY + 0.004 * S, rearZ - 0.048 * S);
    headTiltOff.add(dongle, dongleLed);
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.ceilingY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('vfx_emitter', headTiltOff, [L.lensX, -L.bodyDropY, frontZ + 0.056 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('tabletop_center', headTiltOff, [0, chassisTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(headTiltOff, {
    name: 'col_projector_body',
    type: 'box',
    parentNode: headTiltOff,
    layer: 'prop'
  });
  addAutoCollider([canopyPlate, poleUpper, poleLower, yokeTop], {
    name: 'col_ceiling_mount',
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