// Asset: gym_kettlebell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture (static_diorama) | Vinyl-Industrial Gym Prop
// Includes sculpted cast-iron bell, ergonomic arch handle, competition weight bands, 256px decals & optional floor dock.

export const meta = {
  id: 'gym_kettlebell',
  name: 'Gym Kettlebell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'kettlebell', 'weight', 'workout', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_handle: 'Top crossbar handle center for character grip or status VFX',
    top_stack: 'Crown of handle arch for overhead markers or small tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'competition_crimson', 'studio_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.26,
      step: 0.02
    },
    hasFloorDock: {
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
      min: 0.80,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Obsidian 16kg',
      values: { colorway: 'pro_obsidian', accentColor: '', bodyDiameter: 0.22, hasFloorDock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio 12kg',
      values: { colorway: 'studio_cobalt', accentColor: '', bodyDiameter: 0.18, hasFloorDock: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Competition 24kg',
      values: { colorway: 'competition_crimson', accentColor: '', bodyDiameter: 0.26, hasFloorDock: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Gym LED 20kg',
      values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', bodyDiameter: 0.24, hasFloorDock: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Cast 14kg',
      values: { colorway: 'competition_crimson', accentColor: '#FF9E2C', bodyDiameter: 0.20, hasFloorDock: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_hex_dumbbell',
    'gym_weight_bench',
    'gym_kettlebell_rack',
    'gym_medicine_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'competition_crimson', 'studio_cobalt'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyDiameter = clamp(options.bodyDiameter, 0.18, 0.26, 0.22);
  const hasFloorDock = options.hasFloorDock !== undefined ? Boolean(options.hasFloorDock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyDiameter, hasFloorDock, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pro_obsidian:        { iron: '#323842', rubber: '#1F2329', steel: '#BCC6D2', band: '#F59E0B', glow: '#FF9E2C', text: '#FFF6E5' },
    competition_crimson: { iron: '#B8323F', rubber: '#262A32', steel: '#C8D2DE', band: '#F2C94C', glow: '#FF3B6B', text: '#FFF6E5' },
    studio_cobalt:       { iron: '#2A5CAA', rubber: '#232830', steel: '#C4CFD9', band: '#38BDF8', glow: '#00E5FF', text: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBell = (bodyDiameter * 0.5) * S;
  const bellH = rBell * 1.88;
  const dockH = hasFloorDock ? 0.044 * S : 0;
  const bellBaseY = hasFloorDock ? dockH - 0.010 * S : 0;
  const bellCenterY = bellBaseY + rBell * 0.96;
  const rBase = rBell * 0.68;
  const rNeck = rBell * 0.56;
  const rHorn = 0.0195 * S;
  const rGrip = 0.0175 * S;
  const rBoss = rBell * 0.46;
  const hornX = rBell * 0.58;
  const handleTopY = bellBaseY + bellH + 0.104 * S;
  const rDock = rBell * 1.26;
  const weightKg = Math.round(12 + ((bodyDiameter - 0.18) / 0.08) * 12);

  const L = strictLayout({
    S, rBell, bellH, dockH, bellBaseY, bellCenterY,
    rBase, rNeck, rHorn, rGrip, rBoss, hornX, handleTopY, rDock, weightKg
  });

  const matIron = makeMat('mat_kb_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.54,
    metalness: 0.36,
    hdrMetalness: 0.64,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_kb_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_kb_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matBand = makeMat('mat_kb_band', 'cloth_accent', {
    color: pal.band,
    roughness: 0.34,
    metalness: 0.16
  });
  const matGlow = makeMat('mat_kb_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kb_iron) matByName.mat_kb_iron.color.set(p.iron);
    if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.rubber);
    if (matByName.mat_kb_steel) matByName.mat_kb_steel.color.set(p.steel);
    if (matByName.mat_kb_band) matByName.mat_kb_band.color.set(p.band);
    if (matByName.mat_kb_glow) {
      matByName.mat_kb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kb_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_kb_glow, gHex, 1.35);
    }
  });

  // 1. Primary Sculpted Cast-Iron Bell Body (watertight lathe)
  const bellProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.008 * S],
    [L.rBell * 0.86, L.rBell * 0.34],
    [L.rBell * 0.98, L.rBell * 0.68],
    [L.rBell, L.rBell * 0.96],
    [L.rBell * 0.95, L.rBell * 1.28],
    [L.rBell * 0.80, L.rBell * 1.56],
    [L.rNeck, L.bellH * 0.92],
    [L.rBell * 0.36, L.bellH],
    [0, L.bellH]
  ];
  const bodyGeo = makeLatheProfile(bellProfile, 24);
  const bodyMesh = markNamedPart(makeMesh('kettlebell_body', bodyGeo, matIron));
  bodyMesh.position.set(0, L.bellBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Protective Vulcanized Rubber Bumper Skirt & Anti-Slip Base Pad
  const skirtProfile = [
    [0, 0.002 * S],
    [L.rBase + 0.007 * S, 0.002 * S],
    [L.rBase + 0.011 * S, 0.014 * S],
    [L.rBell * 0.86 + 0.008 * S, L.rBell * 0.34],
    [L.rBell * 0.93 + 0.007 * S, L.rBell * 0.54],
    [L.rBell * 0.90, L.rBell * 0.58],
    [0, L.rBell * 0.58]
  ];
  const skirtGeo = makeLatheProfile(skirtProfile, 24);
  const skirtMesh = markNamedPart(makeMesh('kettlebell_rubber_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.bellBaseY, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase * 0.90, 0.005 * S],
    [0, 0.005 * S]
  ], 18);
  const padMesh = makeMesh('kettlebell_base_pad', padGeo, matRubber);
  padMesh.position.set(0, L.bellBaseY - 0.001 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rBell * 0.36, 0.018 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rPos = L.rBell * 0.89;
    const rib = makeMesh(`kettlebell_base_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(Math.cos(ang) * rPos, L.bellBaseY + L.rBell * 0.30, Math.sin(ang) * rPos);
    rib.rotation.set(0, -ang + Math.PI * 0.5, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Sculpted Ergonomic Arch Handle & Knurled Grip Sleeve
  const archPts = [
    [-L.hornX * 0.96, L.bellBaseY + L.bellH * 0.72, 0],
    [-L.hornX * 1.12, L.bellBaseY + L.bellH * 0.94, 0],
    [-L.rBell * 0.80, L.bellBaseY + L.bellH + 0.048 * S, 0],
    [-L.rBell * 0.66, L.handleTopY - 0.008 * S, 0],
    [-L.rBell * 0.34, L.handleTopY, 0],
    [0, L.handleTopY + 0.003 * S, 0],
    [L.rBell * 0.34, L.handleTopY, 0],
    [L.rBell * 0.66, L.handleTopY - 0.008 * S, 0],
    [L.rBell * 0.80, L.bellBaseY + L.bellH + 0.048 * S, 0],
    [L.hornX * 1.12, L.bellBaseY + L.bellH * 0.94, 0],
    [L.hornX * 0.96, L.bellBaseY + L.bellH * 0.72, 0]
  ];
  const archRadii = [
    L.rHorn * 1.18, L.rHorn * 1.05, L.rHorn * 0.96, L.rGrip * 1.02,
    L.rGrip, L.rGrip, L.rGrip,
    L.rGrip * 1.02, L.rHorn * 0.96, L.rHorn * 1.05, L.rHorn * 1.18
  ];
  const archGeo = makeTaperedTube(archPts, archRadii, 28, 12, { normalHint: [0, 0, 1] });
  const archMesh = markNamedPart(makeMesh('kettlebell_handle_arch', archGeo, matIron));
  animGroup.add(archMesh);
  archGeo.dispose();

  const gripPts = [
    [-L.rBell * 0.44, L.handleTopY - 0.001 * S, 0],
    [-L.rBell * 0.22, L.handleTopY + 0.0015 * S, 0],
    [0, L.handleTopY + 0.003 * S, 0],
    [L.rBell * 0.22, L.handleTopY + 0.0015 * S, 0],
    [L.rBell * 0.44, L.handleTopY - 0.001 * S, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, L.rGrip + 0.0032 * S, 14, 12, { normalHint: [0, 0, 1] });
  const gripMesh = markNamedPart(makeMesh('kettlebell_grip_sleeve', gripGeo, matSteel));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(L.rGrip + 0.0036 * S, 0.0038 * S, 8, 16);
  const bandRingGeo = new THREE.TorusGeometry(L.rHorn * 1.08, 0.0052 * S, 8, 16);
  const socketGeo = makeLatheProfile([
    [0, 0],
    [L.rHorn * 1.62, 0],
    [L.rHorn * 1.48, 0.014 * S],
    [L.rHorn * 1.18, 0.028 * S],
    [0, 0.028 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const cap = makeMesh(`kettlebell_grip_cap_${tag}`, ferruleGeo, matBand);
    cap.rotation.y = Math.PI * 0.5;
    cap.position.set(sgn * L.rBell * 0.44, L.handleTopY - 0.001 * S, 0);
    animGroup.add(cap);

    const collar = markNamedPart(makeMesh(`kettlebell_collar_${tag}`, bandRingGeo, matBand));
    collar.rotation.set(Math.PI * 0.5, 0, sgn * 0.24);
    collar.position.set(sgn * (L.hornX * 1.13), L.bellBaseY + L.bellH * 0.95, 0);
    animGroup.add(collar);

    const hornSocket = makeMesh(`kettlebell_horn_socket_${tag}`, socketGeo, matSteel);
    hornSocket.position.set(sgn * (L.hornX * 1.04), L.bellBaseY + L.bellH * 0.78, 0);
    hornSocket.rotation.z = -sgn * 0.26;
    animGroup.add(hornSocket);

    const sideLug = makeMesh(`kettlebell_side_lug_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.5)), matSteel);
    sideLug.position.set(sgn * (L.rBell - 0.002 * S), L.bellCenterY + 0.008 * S, 0);
    animGroup.add(sideLug);
  }
  ferruleGeo.dispose();
  bandRingGeo.dispose();
  socketGeo.dispose();

  // 4. Shoulder Crown Saddle, LED Weight Ring & 4 Cast Hex Collar Bolts
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hornX * 1.65, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const saddleMesh = makeMesh('kettlebell_shoulder_saddle', saddleGeo, matSteel);
  saddleMesh.position.set(0, L.bellBaseY + L.bellH - 0.004 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const accentRingGeo = new THREE.TorusGeometry(L.rNeck * 0.86, 0.0046 * S, 8, 22);
  const accentRing = markNamedPart(makeMesh('kettlebell_accent_ring', accentRingGeo, matGlow, false));
  accentRing.rotation.x = Math.PI * 0.5;
  accentRing.position.set(0, L.bellBaseY + L.bellH * 0.91, 0);
  animGroup.add(accentRing);
  accentRingGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0085 * S, 0.007 * S],
    [0.0055 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 6);
  const boltCoords = [
    [-L.rBell * 0.34, 0.030 * S],
    [L.rBell * 0.34, 0.030 * S],
    [-L.rBell * 0.34, -0.030 * S],
    [L.rBell * 0.34, -0.030 * S]
  ];
  for (let i = 0; i < boltCoords.length; i++) {
    const [bx, bz] = boltCoords[i];
    const bolt = makeMesh(`kettlebell_collar_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(bx, L.bellBaseY + L.bellH * 0.93, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 5. Front & Rear Cast Relief Medallion Bosses + 256px Circular Decals (front_34 & back_34 polish)
  const bossGeo = makeLatheProfile([
    [0, 0],
    [L.rBoss, 0],
    [L.rBoss, 0.012 * S],
    [L.rBoss * 0.90, 0.018 * S],
    [0, 0.018 * S]
  ], 20);

  const frontBoss = markNamedPart(makeMesh('kettlebell_front_boss', bossGeo, matIron));
  frontBoss.rotation.x = Math.PI * 0.5;
  frontBoss.position.set(0, L.bellCenterY, L.rBell - 0.007 * S);
  animGroup.add(frontBoss);

  const rearBoss = markNamedPart(makeMesh('kettlebell_rear_boss', bossGeo, matIron));
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.bellCenterY, -(L.rBell - 0.007 * S));
  animGroup.add(rearBoss);
  bossGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_kb_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.text;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.fillText(`${L.weightKg}`, w * 0.5, h * 0.43, w * 0.68);
    ctx2d.fillStyle = pal.band;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('KG · PRO', w * 0.5, h * 0.72, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

  const matRearDecal = makeCanvasDecal('mat_kb_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    const weightLb = Math.round(L.weightKg * 2.2046);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText(`${weightLb} LB`, w * 0.5, h * 0.46, w * 0.68);
    ctx2d.fillStyle = pal.band;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CAST IRON', w * 0.5, h * 0.71, w * 0.62);
  }, { size: 256, clipCircle: true, roughness: 0.40, metalness: 0.18 });

  const decalDiam = L.rBoss * 1.66;
  mountSurfaceDecal('kettlebell_front_decal', frontBoss, matFrontDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });
  mountSurfaceDecal('kettlebell_rear_decal', rearBoss, matRearDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Optional Heavy-Duty Gym Floor Cradle Dock (structure knob)
  if (hasFloorDock) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 8) + i * (Math.PI / 4);
      octPts.push([Math.cos(a) * L.rDock, Math.sin(a) * L.rDock]);
    }
    const dockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.dockH * 0.72, 0.008 * S, {
      axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const dockMesh = markNamedPart(makeMesh('dock_base_plinth', dockGeo, matRubber));
    dockMesh.position.set(0, L.dockH * 0.46, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const cradleRingGeo = new THREE.TorusGeometry(L.rBase + 0.018 * S, 0.011 * S, 10, 24);
    const cradleRing = markNamedPart(makeMesh('dock_cradle_ring', cradleRingGeo, matSteel));
    cradleRing.rotation.x = Math.PI * 0.5;
    cradleRing.position.set(0, L.dockH - 0.002 * S, 0);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const dockFootGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * 0.25) + i * (Math.PI * 0.5);
      const foot = makeMesh(`dock_foot_${i + 1}`, dockFootGeo, matSteel);
      foot.position.set(Math.cos(a) * (L.rDock * 0.78), 0.007 * S, Math.sin(a) * (L.rDock * 0.78));
      foot.rotation.y = -a;
      animGroup.add(foot);
    }
    dockFootGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `dock_handle_${tag}`,
        [sgn * (L.rDock * 0.96), L.dockH * 0.50, -0.042 * S],
        [sgn * (L.rDock * 0.96), L.dockH * 0.50, 0.042 * S],
        0.0065 * S,
        matSteel,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    const ledGeo = makeRoundedBox(L.rDock * 0.72, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const ledFront = makeMesh('dock_led_strip_f', ledGeo, matGlow, false);
    ledFront.position.set(0, L.dockH * 0.48, L.rDock * 0.94);
    const ledBack = makeMesh('dock_led_strip_b', ledGeo, matGlow, false);
    ledBack.position.set(0, L.dockH * 0.48, -L.rDock * 0.94);
    animGroup.add(ledFront, ledBack);
    ledGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('grip_handle', animGroup, [0, L.handleTopY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.handleTopY + L.rGrip, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_kettlebell_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}