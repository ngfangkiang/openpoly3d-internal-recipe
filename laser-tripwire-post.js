// Asset: laser_tripwire_post | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical security bollard with modular laser emitter tiers, hinged override lever, and beacon shroud.

export const meta = {
  id: 'laser_tripwire_post',
  name: 'Laser Tripwire Post',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'laser_tripwire', 'security_trigger', 'customizable_colorway'],
  sceneTags: ['security', 'laser', 'tripwire', 'trap', 'trigger', 'scifi', 'tactical', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter_1: 'Primary upper laser emitter aperture (+Z forward beam origin)',
    vfx_emitter_2: 'Secondary lower laser emitter aperture (+Z forward beam origin)',
    top_stack: 'Top beacon mount cap for auxiliary status modules or small tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_industrial',
      options: ['hazard_industrial', 'stealth_ops', 'clinical_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    beamTiers: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasArmoredShroud: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Bollard (Armed)',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '',
        postHeight: 1.35,
        beamTiers: 2,
        hasArmoredShroud: true,
        triggered: false,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Stealth Post',
      values: {
        colorway: 'stealth_ops',
        accentColor: '',
        postHeight: 0.95,
        beamTiers: 1,
        hasArmoredShroud: false,
        triggered: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Vault Tri-Beam',
      values: {
        colorway: 'clinical_vault',
        accentColor: '',
        postHeight: 1.85,
        beamTiers: 3,
        hasArmoredShroud: true,
        triggered: false,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Breach Alert',
      values: {
        colorway: 'stealth_ops',
        accentColor: '#FF2A4B',
        postHeight: 1.40,
        beamTiers: 2,
        hasArmoredShroud: true,
        triggered: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Unshrouded Tri-Beam Triggered',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '#00E5FF',
        postHeight: 1.60,
        beamTiers: 3,
        hasArmoredShroud: false,
        triggered: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'laser_receiver_pylon',
    'wall_security_keypad',
    'floor_pressure_plate',
    'ceiling_sentry_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_industrial', 'stealth_ops', 'clinical_vault'], 'hazard_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.95, 1.85, 1.35);
  const beamTiers = clampInt(options.beamTiers, 1, 3, 2);
  const hasArmoredShroud = options.hasArmoredShroud !== undefined ? Boolean(options.hasArmoredShroud) : true;
  const triggered = Boolean(options.triggered);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, beamTiers, hasArmoredShroud, triggered, nightMode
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
    hazard_industrial: {
      body: '#E5A932',
      frame: '#2E343E',
      metal: '#B4C0CC',
      brass: '#D4A24C',
      laser: '#FF2A4B',
      statusArmed: '#2CE67A',
      statusAlert: '#FF2A4B',
      stripeBg: '#E5A932',
      stripeFg: '#1D222A'
    },
    stealth_ops: {
      body: '#3C4450',
      frame: '#232830',
      metal: '#8F9AA8',
      brass: '#C49144',
      laser: '#FF3B6B',
      statusArmed: '#00E5FF',
      statusAlert: '#FF2A4B',
      stripeBg: '#3C4450',
      stripeFg: '#FF3B6B'
    },
    clinical_vault: {
      body: '#DDE4EC',
      frame: '#495464',
      metal: '#C2CDD8',
      brass: '#CFA052',
      laser: '#00E5FF',
      statusArmed: '#2CE67A',
      statusAlert: '#FF9E2C',
      stripeBg: '#DDE4EC',
      stripeFg: '#2E343E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
  const laserHex = resolveHex(accentColor, pal.laser);
  const statusHex = triggered ? pal.statusAlert : pal.statusArmed;

  const baseH = 0.068;
  const collarH = 0.088;
  const capH = 0.082;
  const beaconH = 0.115;
  const colBotY = baseH + collarH - 0.016;
  const colTopY = Math.max(colBotY + 0.48, postHeight - capH - beaconH);
  const colH = colTopY - colBotY;
  const colW = 0.21;
  const colD = 0.23;
  const baseHalfW = 0.23;
  const baseHalfD = 0.23;
  const frontChanW = 0.138;
  const frontChanD = 0.048;
  const frontChanH = Math.min(colH * 0.64, Math.max(0.28, beamTiers * 0.21));
  const frontChanCenterY = colTopY - frontChanH * 0.5 - 0.065;
  const lidHingeY = colTopY + 0.012;
  const lidHingeZ = -colD * 0.44;
  const leverY = colBotY + colH * 0.52;
  const rBolt = 0.018;
  const rBarrel = 0.030;
  const rBeam = 0.0075;
  const rBeacon = 0.056;
  const smoothK = clamp(roleProfile.smoothness, 2.25, 2.55, 2.45);

  const L = strictLayout({
    postHeight,
    beamTiers,
    hasArmoredShroud,
    baseH,
    collarH,
    capH,
    beaconH,
    colBotY,
    colTopY,
    colH,
    colW,
    colD,
    baseHalfW,
    baseHalfD,
    frontChanW,
    frontChanD,
    frontChanH,
    frontChanCenterY,
    lidHingeY,
    lidHingeZ,
    leverY,
    rBolt,
    rBarrel,
    rBeam,
    rBeacon,
    smoothK
  });

  const matBody = makeMat('mat_post_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_post_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.76,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_post_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_post_glass', 'glass_clear', {
    color: '#9ADAF6',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLaser = makeMat('mat_post_laser', 'emissive_core', {
    color: laserHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: laserHex,
    emissiveIntensity: nightMode ? (triggered ? 1.85 : 1.35) : (triggered ? 1.35 : 0.65),
    dayEmissive: laserHex,
    dayEmissiveIntensity: triggered ? 1.35 : 0.65,
    nightEmissive: laserHex,
    nightEmissiveIntensity: triggered ? 1.85 : 1.35,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_post_status', 'emissive_core', {
    color: statusHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: statusHex,
    emissiveIntensity: nightMode ? (triggered ? 1.80 : 1.25) : (triggered ? 1.25 : 0.55),
    dayEmissive: statusHex,
    dayEmissiveIntensity: triggered ? 1.25 : 0.55,
    nightEmissive: statusHex,
    nightEmissiveIntensity: triggered ? 1.80 : 1.25
  });

  const matHazardDecal = makeCanvasDecal('mat_post_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeFg;
    const stripeW = 24;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.42, h * 0.42);
      ctx2d.lineTo(x - h * 0.42, h * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(8, h * 0.46, w - 16, h * 0.46);
    ctx2d.strokeStyle = pal.stripeBg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, h * 0.50, w - 24, h * 0.38);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LASER TRIPWIRE', w * 0.5, h * 0.69, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });

  const matScreenDecal = makeCanvasDecal('mat_post_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = statusHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = statusHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(triggered ? 'BREACH' : 'ARMED', w * 0.5, h * 0.32, w - 36);
    for (let i = 0; i < 6; i++) {
      const barH = 18 + ((i * 19 + (triggered ? 24 : 7)) % 52);
      ctx2d.fillStyle = i % 2 === 0 ? statusHex : laserHex;
      ctx2d.fillRect(28 + i * 34, h - 24 - barH, 22, barH);
    }
  }, {
    width: 256,
    height: 192,
    roughness: 0.18,
    metalness: 0.05,
    transparent: false,
    dayEmissive: statusHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: statusHex,
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
    const isTrig = Boolean(applied.triggered);
    const lHex = rHex(applied.accentColor, p.laser);
    const sHex = isTrig ? p.statusAlert : p.statusArmed;
    if (matByName.mat_post_body) matByName.mat_post_body.color.set(p.body);
    if (matByName.mat_post_frame) matByName.mat_post_frame.color.set(p.frame);
    if (matByName.mat_post_metal) matByName.mat_post_metal.color.set(p.metal);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_post_laser) {
      matByName.mat_post_laser.color.set(lHex);
      setDayEmissive(matByName.mat_post_laser, lHex, isTrig ? 1.35 : 0.65);
      setNightEmissive(matByName.mat_post_laser, lHex, isTrig ? 1.85 : 1.35);
    }
    if (matByName.mat_post_status) {
      matByName.mat_post_status.color.set(sHex);
      setDayEmissive(matByName.mat_post_status, sHex, isTrig ? 1.25 : 0.55);
      setNightEmissive(matByName.mat_post_status, sHex, isTrig ? 1.80 : 1.25);
    }
    if (matByName.mat_post_screen_decal) {
      setDayEmissive(matByName.mat_post_screen_decal, sHex, 0.45);
      setNightEmissive(matByName.mat_post_screen_decal, sHex, 1.15);
    }
  });

  // 1. Heavy Anchored Pedestal Base
  const octPts = [];
  const octR = L.baseHalfW * 1.06;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
  }
  const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.012, {
    axis: 'y',
    cornerRadius: 0.018,
    bevelSegments: 2
  }));
  const basePlinth = markNamedPart(makeMesh('post_base_plinth', basePlinthGeo, matFrame));
  basePlinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.175, 0],
    [0.175, 0.022],
    [0.148, L.collarH - 0.014],
    [0.132, L.collarH],
    [0, L.collarH]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('post_base_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.baseH - 0.008, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.05, 0.026, 6)));
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.38, L.rBolt * 1.42, 0.009, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.baseHalfW * 0.72);
      const bz = sz * (L.baseHalfD * 0.72);
      const washer = makeMesh(`post_anchor_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matMetal);
      washer.position.set(bx, L.baseH + 0.002, bz);
      animGroup.add(washer);

      const bolt = makeMesh(`post_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(bx, L.baseH + 0.014, bz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Main Armored Bollard Column
  const colGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.024, {
    segments: 2,
    smoothness: L.smoothK,
    taper: 0.90,
    taperAnchor: 'bottom'
  });
  const colMesh = markNamedPart(makeMesh('post_column_core', colGeo, matBody));
  colMesh.position.set(0, L.colBotY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.026, 0.14, L.colD + 0.024, 0.018, 2, L.smoothK));
  const skirtMesh = markNamedPart(makeMesh('post_lower_skirt', skirtGeo, matFrame));
  skirtMesh.position.set(0, L.colBotY + 0.085, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  mountSurfaceDecal('post_front_hazard_decal', skirtMesh, matHazardDecal, [0.165, 0.082], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.colH * 0.82, 0.086, 0.010, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rib = makeMesh(`post_side_rib_${sideTag}`, sideRibGeo, matFrame);
    rib.position.set(sx * (L.colW * 0.5 + 0.004), L.colBotY + L.colH * 0.50, 0);
    animGroup.add(rib);

    for (const [rIdx, ry] of [[1, L.colBotY + L.colH * 0.22], [2, L.colBotY + L.colH * 0.78]]) {
      const rv = makeMesh(`post_rib_rivet_${sideTag}_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.colW * 0.5 + 0.018), ry, 0.024);
      animGroup.add(rv);
    }
  }
  sideRibGeo.dispose();
  rivetGeo.dispose();

  // 3. Recessed Front Emitter Channel + Modular Laser Pods
  const frontChanGeo = makeRecessedPanel(L.frontChanW, L.frontChanH, L.frontChanD, 0.018, 0.028, 0.008, { face: '+z' });
  const frontChanMesh = markNamedPart(makeMesh('post_emitter_channel', frontChanGeo, matFrame));
  frontChanMesh.position.set(0, L.frontChanCenterY, L.colD * 0.5 + 0.012);
  animGroup.add(frontChanMesh);
  frontChanGeo.dispose();

  const podHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098, 0.092, 0.056, 0.014, 2, 2.6));
  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.15, 0],
    [L.rBarrel * 1.15, 0.020],
    [L.rBarrel, 0.024],
    [L.rBarrel, 0.058],
    [L.rBarrel * 0.82, 0.064],
    [0, 0.064]
  ], 14);
  const lensGeo = new THREE.SphereGeometry(L.rBarrel * 0.72, 12, 8);
  const diodeGeo = new THREE.CylinderGeometry(L.rBeam * 1.65, L.rBeam * 1.65, 0.018, 10);
  const beamGeo = new THREE.CylinderGeometry(L.rBeam, L.rBeam * 0.85, 0.26, 10);
  const knobGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.022, 8);

  const emitterWorldYs = [];
  const podZ = L.colD * 0.5 + 0.028;
  for (let i = 0; i < L.beamTiers; i++) {
    const frac = L.beamTiers === 1 ? 0.5 : i / (L.beamTiers - 1);
    const py = L.frontChanCenterY + (0.5 - frac) * (L.frontChanH - 0.14);
    emitterWorldYs.push(py);

    const pod = markNamedPart(makeMesh(`emitter_pod_${i + 1}`, podHouseGeo, matBody));
    pod.position.set(0, py, podZ);
    animGroup.add(pod);

    const barrel = makeMesh(`emitter_barrel_${i + 1}`, barrelGeo, matMetal);
    barrel.rotation.x = Math.PI * 0.5;
    barrel.position.set(0, py, podZ + 0.014);
    animGroup.add(barrel);

    const lens = makeMesh(`emitter_lens_${i + 1}`, lensGeo, matGlass, false);
    lens.scale.set(1, 1, 0.45);
    lens.position.set(0, py, podZ + 0.074);
    animGroup.add(lens);

    const diode = makeMesh(`emitter_diode_${i + 1}`, diodeGeo, matLaser, false);
    diode.rotation.x = Math.PI * 0.5;
    diode.position.set(0, py, podZ + 0.062);
    animGroup.add(diode);

    const beam = markNamedPart(makeMesh(`emitter_beam_stub_${i + 1}`, beamGeo, matLaser, false));
    beam.rotation.x = Math.PI * 0.5;
    beam.position.set(0, py, podZ + 0.195);
    animGroup.add(beam);

    for (const sx of [-1, 1]) {
      const thumb = makeMesh(`emitter_knob_${i + 1}_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
      thumb.rotation.z = Math.PI * 0.5;
      thumb.position.set(sx * 0.056, py, podZ + 0.006);
      animGroup.add(thumb);
    }
  }
  podHouseGeo.dispose();
  barrelGeo.dispose();
  lensGeo.dispose();
  diodeGeo.dispose();
  beamGeo.dispose();
  knobGeo.dispose();

  // 4. Side Override Switch Box + Articulated lever_pivot (Zeroed Rest Pose)
  const switchBoxGeo = makeRecessedPanel(0.048, 0.19, 0.115, 0.016, 0.022, 0.008, { face: '+x' });
  const switchBox = markNamedPart(makeMesh('post_override_box', switchBoxGeo, matFrame));
  switchBox.position.set(L.colW * 0.5 + 0.022, L.leverY, -0.01);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.colW * 0.5 + 0.032, L.leverY, -0.01], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: triggered ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [triggered ? 0.58 : -0.48, 0, 0]
  });

  const leverHubGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.032, 10);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matMetal);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(0.008, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverStemGeo = makeRoundedBox(0.014, 0.095, 0.014, 0.004, 1, 2.6);
  const leverStem = makeMesh('lever_stem', leverStemGeo, matMetal);
  leverStem.position.set(0.022, 0.046, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.026, 0.032, 0.008, 2, 2.5));
  const leverHandle = markNamedPart(makeMesh('lever_handle', leverHandleGeo, matBrass));
  leverHandle.position.set(0.028, 0.094, 0);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // 5. Rear Diagnostic Screen Bay & Optional Rear Battery Pack (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(0.145, 0.125, 0.040, 0.016, 0.020, 0.008, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('post_rear_diagnostic_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.colTopY - 0.14, -L.colD * 0.5 - 0.010);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('post_rear_screen_decal', rearBay, matScreenDecal, [0.105, 0.084], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.018,
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  if (L.hasArmoredShroud) {
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155, 0.24, 0.088, 0.018, 2, L.smoothK));
    const battMesh = markNamedPart(makeMesh('post_rear_battery_pack', battGeo, matFrame));
    battMesh.position.set(0, L.colBotY + 0.26, -L.colD * 0.5 - 0.036);
    animGroup.add(battMesh);
    battGeo.dispose();

    const finGeo = makeRoundedBox(0.165, 0.014, 0.056, 0.004, 1, 2.6);
    for (let f = 0; f < 3; f++) {
      const fin = makeMesh(`post_battery_fin_${f + 1}`, finGeo, matMetal);
      fin.position.set(0, L.colBotY + 0.20 + f * 0.052, -L.colD * 0.5 - 0.058);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const conduitPts = [
      [0.048, L.colBotY + 0.15, -L.colD * 0.5 - 0.042],
      [0.068, L.colBotY + 0.09, -L.colD * 0.5 - 0.056],
      [0.052, L.colBotY + 0.04, -L.colD * 0.5 + 0.005]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.012, 12, 8);
    const conduitMesh = makeMesh('post_power_conduit', conduitGeo, matBrass);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }

  // 6. Upper Hinged Crown & Beacon Assembly (lid_pivot + core_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'shroud_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: triggered ? 0.35 : 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [triggered ? -0.34 : 0, 0, 0]
  });

  const capLocalZ = -L.lidHingeZ;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.04, L.capH, L.colD * 1.06, 0.020, 2, L.smoothK));
  const crownMesh = markNamedPart(makeMesh('post_crown_cap', crownGeo, matFrame));
  crownMesh.position.set(0, L.capH * 0.42, capLocalZ);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.096, 10);
  const hingeKnuckle = makeMesh('post_crown_hinge', hingeKnuckleGeo, matMetal);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, 0, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.24, 0],
    [L.rBeacon * 1.24, 0.018],
    [L.rBeacon * 1.06, 0.026],
    [0, 0.026]
  ], 14);
  const beaconBase = makeMesh('beacon_collar', beaconBaseGeo, matMetal);
  beaconBase.position.set(0, L.capH * 0.80, capLocalZ);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, L.capH * 0.80 + 0.056, capLocalZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: triggered ? 90 : 24, spinAxis: 'y' }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.58, 0)));
  const coreMesh = markNamedPart(makeMesh('beacon_status_core', coreGeo, matStatus, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon, 0],
    [L.rBeacon, L.beaconH * 0.58],
    [L.rBeacon * 0.82, L.beaconH * 0.84],
    [L.rBeacon * 0.44, L.beaconH * 0.96],
    [0, L.beaconH]
  ], 16);
  const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.capH * 0.80 + 0.016, capLocalZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.52, 0],
    [L.rBeacon * 0.44, 0.016],
    [0, 0.018]
  ], 12);
  const topCap = makeMesh('beacon_top_cap', topCapGeo, matBrass);
  topCap.position.set(0, L.capH * 0.80 + L.beaconH + 0.006, capLocalZ);
  lidOffset.add(topCap);
  topCapGeo.dispose();

  if (L.hasArmoredShroud) {
    const visorPts = [
      [-L.colW * 0.56, 0.0],
      [L.colW * 0.56, 0.0],
      [L.colW * 0.46, 0.036],
      [-L.colW * 0.46, 0.036]
    ];
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, 0.115, 0.008, {
      axis: 'z',
      cornerRadius: 0.010,
      bevelSegments: 2
    }));
    const visorMesh = markNamedPart(makeMesh('post_shroud_visor', visorGeo, matBody));
    visorMesh.position.set(0, L.capH * 0.62, capLocalZ + L.colD * 0.48);
    lidOffset.add(visorMesh);
    visorGeo.dispose();

    for (const sx of [-1, 1]) {
      const hoopPts = [
        [sx * (L.colW * 0.44), L.capH * 0.72, capLocalZ - 0.055],
        [sx * (L.colW * 0.48), L.capH * 0.80 + L.beaconH * 0.92, capLocalZ - 0.035],
        [sx * (L.colW * 0.48), L.capH * 0.80 + L.beaconH * 0.92, capLocalZ + 0.045],
        [sx * (L.colW * 0.44), L.capH * 0.72, capLocalZ + 0.065]
      ];
      const hoopGeo = makeTaperedTube(hoopPts, 0.010, 14, 8);
      const hoopMesh = makeMesh(`post_beacon_rollbar_${sx > 0 ? 'l' : 'r'}`, hoopGeo, matMetal);
      lidOffset.add(hoopMesh);
      hoopGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Collider
  const emitterMuzzleZ = podZ + 0.078;
  addSocket('vfx_emitter_1', animGroup, [0, emitterWorldYs[0], emitterMuzzleZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  if (emitterWorldYs.length >= 2) {
    addSocket('vfx_emitter_2', animGroup, [0, emitterWorldYs[emitterWorldYs.length - 1], emitterMuzzleZ], [0, 0, 0], {
      accepts: ['vfx_muzzle', 'vfx_trail']
    });
  }
  addSocket('top_stack', lidOffset, [0, L.capH * 0.80 + L.beaconH + 0.024, capLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripwire_post',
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