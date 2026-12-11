// Asset: siege_tar_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Ironbound oak siege tar barrel with hollow pitch cavity, rear-hinged lid, pouring spigot, and ember fuse.
export const meta = {
  id: 'siege_tar_barrel',
  name: 'Siege Tar Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'flammable_hazard', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'barrel', 'tar', 'pitch', 'hazard', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed boiling tar cavity for flame VFX, pitch ladle, or hazard trigger',
    top_stack: 'Top center of hinged barrel lid for stacking torches, crates, or small props',
    slot_1: 'Side fuse ignition point for fire sparks or active burning VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'charred_iron', 'alchemist_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasFuseAssembly: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Siege Oak Tar Barrel',
      values: { colorway: 'siege_oak', accentColor: '', barrelRadius: 0.36, hasFuseAssembly: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Narrow Pitch Keg',
      values: { colorway: 'charred_iron', accentColor: '', barrelRadius: 0.28, hasFuseAssembly: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alchemist Vat',
      values: { colorway: 'alchemist_brass', accentColor: '', barrelRadius: 0.44, hasFuseAssembly: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ignited Night Tar Barrel',
      values: { colorway: 'charred_iron', accentColor: '#FF5A1F', barrelRadius: 0.38, hasFuseAssembly: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stout Unfused Reserve',
      values: { colorway: 'alchemist_brass', accentColor: '#3FB950', barrelRadius: 0.42, hasFuseAssembly: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'medieval_powder_keg',
    'iron_pitch_brazier',
    'reinforced_siege_crate',
    'wooden_fire_arrow_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'charred_iron', 'alchemist_brass'], 'siege_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelRadius = clamp(options.barrelRadius, 0.28, 0.46, 0.36);
  const hasFuseAssembly = options.hasFuseAssembly !== undefined ? Boolean(options.hasFuseAssembly) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelRadius, hasFuseAssembly, openAmount, nightMode, scale: scaleVal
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
    siege_oak:       { wood: '#7C4F2B', woodDark: '#5A371E', iron: '#383F49', brass: '#C8963E', tar: '#15171C', ember: '#FF6B1A' },
    charred_iron:    { wood: '#46372D', woodDark: '#2E241E', iron: '#2C313A', brass: '#9E8759', tar: '#111318', ember: '#FF4E1A' },
    alchemist_brass: { wood: '#6A4730', woodDark: '#4D3220', iron: '#434A54', brass: '#D9A744', tar: '#161B1A', ember: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = barrelRadius * S;
  const rTop = rBelly * 0.84;
  const rBot = rBelly * 0.86;
  const wallThick = 0.036 * S;
  const rInner = rTop - wallThick;
  const footH = 0.032 * S;
  const barrelH = 0.94 * S;
  const bodyY0 = footH * 0.72;
  const lidThick = 0.044 * S;
  const lidHingeY = bodyY0 + barrelH;
  const lidHingeZ = -rTop;
  const tarY = bodyY0 + barrelH * 0.85;
  const hoopThick = 0.015 * S;

  const L = strictLayout({
    S, rBelly, rTop, rBot, wallThick, rInner, footH, barrelH,
    bodyY0, lidThick, lidHingeY, lidHingeZ, tarY, hoopThick
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const endR = L.rBot * (1 - t) + L.rTop * t;
    const bulge = Math.sin(Math.PI * t);
    return endR + (L.rBelly - (L.rBot + L.rTop) * 0.5) * bulge;
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTar = makeMat('mat_tar_pitch', 'primary_surface', {
    color: pal.tar, roughness: 0.14, metalness: 0.12,
    clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matRope = makeMat('mat_fuse_rope', 'cloth_accent', {
    color: '#B89B6A', roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_tar_pitch) matByName.mat_tar_pitch.color.set(p.tar);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.28);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  // 1. Hollow-topped watertight siege barrel body
  const barrelProfile = [
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot, 0.024 * S],
    [evalBarrelR(0.18), L.barrelH * 0.18],
    [evalBarrelR(0.36), L.barrelH * 0.36],
    [evalBarrelR(0.52), L.barrelH * 0.52],
    [evalBarrelR(0.70), L.barrelH * 0.70],
    [evalBarrelR(0.88), L.barrelH * 0.88],
    [L.rTop, L.barrelH * 0.975],
    [L.rTop - 0.008 * S, L.barrelH],
    [L.rInner + 0.008 * S, L.barrelH],
    [L.rInner, L.barrelH * 0.975],
    [L.rInner, L.barrelH * 0.76],
    [0, L.barrelH * 0.76]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 22, null, 34);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  barrelMesh.position.set(0, L.bodyY0, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Grounded timber-and-iron base cleats (4 radial feet flush at y = 0)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.135 * S, 0.009 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cleat = makeMesh(`barrel_foot_${i + 1}`, cleatGeo, matWoodDark);
    cleat.position.set(Math.sin(ang) * (L.rBot * 0.78), L.footH * 0.5, Math.cos(ang) * (L.rBot * 0.78));
    cleat.rotation.y = ang;
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // 3. Viscous tar pool + bubbling pitch domes + glowing embers inside top cavity
  const tarPoolGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.99, 0],
    [L.rInner * 0.99, 0.036 * S],
    [L.rInner * 0.84, 0.044 * S],
    [L.rInner * 0.45, 0.048 * S],
    [0, 0.050 * S]
  ], 18, null, 45);
  const tarPool = markNamedPart(makeMesh('barrel_tar_pool', tarPoolGeo, matTar));
  tarPool.position.set(0, L.tarY - 0.04 * S, 0);
  animGroup.add(tarPool);
  tarPoolGeo.dispose();

  const bubbleSpecs = [
    [-0.08, 0.06, 0.046],
    [0.09, -0.05, 0.038],
    [0.01, 0.09, 0.032]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, bz, rBubble] = bubbleSpecs[i];
    const bGeo = makeSmoothBlob(rBubble * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleY: 0.62, seed: 11 + i });
    const bubble = makeMesh(`tar_bubble_${i + 1}`, bGeo, matTar);
    bubble.position.set(bx * S, L.tarY + 0.004 * S, bz * S);
    animGroup.add(bubble);
    bGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (const [ei, ex, ez] of [[1, -0.04, -0.06], [2, 0.06, 0.04]]) {
    const ember = makeMesh(`tar_ember_${ei}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.tarY + 0.008 * S, ez * S);
    ember.rotation.set(0.4 * ei, 0.8 * ei, 0.3 * ei);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 4. Heavy forged iron hoops + rear splice plates + 1.5x domed rivets
  const hoopFracs = [0.13, 0.34, 0.86];
  const hoopH = 0.058 * S;
  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, hoopH + 0.012 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);

  for (let hi = 0; hi < hoopFracs.length; hi++) {
    const u = hoopFracs[hi];
    const yHoop = L.bodyY0 + L.barrelH * u;
    const rHost = evalBarrelR(u);
    const rIn = rHost - 0.008 * S;
    const rOut = rHost + L.hoopThick;
    const bev = 0.006 * S;
    const hh = hoopH * 0.5;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, -hh],
      [rOut - bev, -hh],
      [rOut, -hh + bev],
      [rOut, hh - bev],
      [rOut - bev, hh],
      [rIn, hh],
      [rIn, -hh]
    ], 24, null, 28));
    const hoop = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron));
    hoop.position.set(0, yHoop, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const splice = makeMesh(`hoop_splice_${hi + 1}`, spliceGeo, matIron);
    splice.position.set(0, yHoop, -(rOut + 0.002 * S));
    animGroup.add(splice);

    const rivetAngles = [0.45, -0.45, Math.PI * 0.5, -Math.PI * 0.5, Math.PI - 0.32, -(Math.PI - 0.32)];
    for (let ri = 0; ri < rivetAngles.length; ri++) {
      const ang = rivetAngles[ri];
      const rivet = makeMesh(`hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * (rOut + 0.003 * S), yHoop, Math.cos(ang) * (rOut + 0.003 * S));
      animGroup.add(rivet);
    }
  }
  spliceGeo.dispose();

  // 5. Forged side lifting handles (+X / -X)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.062 * S, 0.008 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  const yHandle = L.bodyY0 + L.barrelH * 0.56;
  const rHandle = evalBarrelR(0.56);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`handle_bracket_${tag}`, bracketGeo, matIron);
    bracket.position.set(sx * (rHandle + 0.004 * S), yHandle, 0);
    animGroup.add(bracket);

    const ring = markNamedPart(makeMesh(`handle_ring_${tag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.12;
    ring.position.set(sx * (rHandle + 0.022 * S), yHandle - 0.044 * S, 0);
    animGroup.add(ring);
  }
  bracketGeo.dispose();
  ringGeo.dispose();

  // 6. Front lower bronze pouring spigot + tap valve + clinging tar drop (+Z)
  const ySpigot = L.bodyY0 + L.barrelH * 0.23;
  const rSpigotHost = evalBarrelR(0.23);

  const collarGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.012 * S], [0.042 * S, 0.034 * S], [0, 0.034 * S]
  ], 14, null, 30);
  const collar = makeMesh('spigot_collar', collarGeo, matIron);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, ySpigot, rSpigotHost - 0.012 * S);
  animGroup.add(collar);
  collarGeo.dispose();

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.082 * S], [0.032 * S, 0.094 * S], [0.020 * S, 0.118 * S], [0, 0.118 * S]
  ], 14, null, 32);
  const spout = markNamedPart(makeMesh('spigot_spout', spoutGeo, matBrass));
  spout.rotation.x = Math.PI / 2;
  spout.position.set(0, ySpigot, rSpigotHost + 0.008 * S);
  animGroup.add(spout);
  spoutGeo.dispose();

  const valveStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const valveStem = makeMesh('spigot_valve_stem', valveStemGeo, matBrass);
  valveStem.position.set(0, ySpigot + 0.034 * S, rSpigotHost + 0.068 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valveBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const valveBar = makeMesh('spigot_valve_handle', valveBarGeo, matIron);
  valveBar.position.set(0, ySpigot + 0.062 * S, rSpigotHost + 0.068 * S);
  animGroup.add(valveBar);
  valveBarGeo.dispose();

  const dripGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 23 });
  const spigotDrip = makeMesh('spigot_tar_drip', dripGeo, matTar);
  spigotDrip.position.set(0, ySpigot - 0.024 * S, rSpigotHost + 0.112 * S);
  animGroup.add(spigotDrip);
  dripGeo.dispose();

  // 7. Front siege flame hazard stencil decal (unobstructed belly zone)
  const matHazardDecal = makeCanvasDecal('mat_siege_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = 'rgba(26, 22, 18, 0.82)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E8A838';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E85A24';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 62);
    ctx2d.quadraticCurveTo(cx + 42, cy - 12, cx + 28, cy + 28);
    ctx2d.quadraticCurveTo(cx + 12, cy + 52, cx, cy + 52);
    ctx2d.quadraticCurveTo(cx - 12, cy + 52, cx - 28, cy + 28);
    ctx2d.quadraticCurveTo(cx - 42, cy - 12, cx, cy - 62);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 26);
    ctx2d.quadraticCurveTo(cx + 20, cy + 4, cx + 12, cy + 28);
    ctx2d.quadraticCurveTo(cx, cy + 40, cx - 12, cy + 28);
    ctx2d.quadraticCurveTo(cx - 20, cy + 4, cx, cy - 26);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAR', cx, cy + 72, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.08, clipCircle: true });

  mountSurfaceDecal('barrel_hazard_stencil', barrelMesh, matHazardDecal, [L.rBelly * 0.72, L.rBelly * 0.72], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Optional asymmetric siege fuse assembly + overflowing tar spill (structure knob)
  const rRim = L.rTop;
  let fuseTipPos = [-rRim * 0.76, L.lidHingeY + 0.14 * S, rRim * 0.62];

  if (hasFuseAssembly) {
    const fuseBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.082 * S, 0.048 * S, 0.008 * S, 1, 2.6));
    const fbAng = -0.68;
    const fbR = evalBarrelR(0.76);
    const fbY = L.bodyY0 + L.barrelH * 0.76;
    const fuseBracket = markNamedPart(makeMesh('fuse_bracket', fuseBracketGeo, matBrass));
    fuseBracket.position.set(Math.sin(fbAng) * (fbR + 0.008 * S), fbY, Math.cos(fbAng) * (fbR + 0.008 * S));
    fuseBracket.rotation.y = fbAng;
    animGroup.add(fuseBracket);
    fuseBracketGeo.dispose();

    const bx0 = Math.sin(fbAng) * (fbR + 0.012 * S);
    const bz0 = Math.cos(fbAng) * (fbR + 0.012 * S);
    fuseTipPos = [bx0 - 0.055 * S, L.lidHingeY + 0.15 * S, bz0 + 0.068 * S];

    const fusePts = [
      [Math.sin(fbAng) * (fbR - 0.018 * S), fbY - 0.01 * S, Math.cos(fbAng) * (fbR - 0.018 * S)],
      [bx0, fbY + 0.03 * S, bz0],
      [bx0 - 0.022 * S, L.lidHingeY + 0.04 * S, bz0 + 0.032 * S],
      [bx0 - 0.046 * S, L.lidHingeY + 0.11 * S, bz0 + 0.054 * S],
      fuseTipPos
    ];
    const fuseGeo = makeTaperedTube(fusePts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 8, { capEnds: true });
    const fuseCord = markNamedPart(makeMesh('fuse_cord', fuseGeo, matRope));
    animGroup.add(fuseCord);
    fuseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, fuseTipPos, {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { bobAmpMeters: 0.008, bobHz: 1.8 }
    }));
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const tipMesh = makeMesh('fuse_ember_tip', tipGeo, matEmber, false);
    corePivot.add(tipMesh);
    tipGeo.dispose();

    // Asymmetric overflowing pitch streak on upper-left rim (+X/+Z)
    const ovAng = 0.72;
    const rO1 = evalBarrelR(0.98) + 0.006 * S;
    const rO2 = evalBarrelR(0.86) + L.hoopThick + 0.008 * S;
    const rO3 = evalBarrelR(0.72) + 0.007 * S;
    const spillPts = [
      [Math.sin(ovAng) * (L.rInner * 0.88), L.tarY + 0.01 * S, Math.cos(ovAng) * (L.rInner * 0.88)],
      [Math.sin(ovAng) * rO1, L.lidHingeY - 0.004 * S, Math.cos(ovAng) * rO1],
      [Math.sin(ovAng) * rO2, L.bodyY0 + L.barrelH * 0.86, Math.cos(ovAng) * rO2],
      [Math.sin(ovAng) * rO3, L.bodyY0 + L.barrelH * 0.72, Math.cos(ovAng) * rO3]
    ];
    const spillGeo = makeTaperedTube(spillPts, [0.022 * S, 0.026 * S, 0.020 * S, 0.014 * S], 12, 8, { capEnds: true });
    const spillMesh = markNamedPart(makeMesh('tar_overflow_drip', spillGeo, matTar));
    animGroup.add(spillMesh);
    spillGeo.dispose();

    const dropGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.4, scaleY: 1.4, seed: 37 });
    const dropMesh = makeMesh('tar_drip_drop', dropGeo, matTar);
    dropMesh.position.set(Math.sin(ovAng) * rO3, L.bodyY0 + L.barrelH * 0.69, Math.cos(ovAng) * rO3);
    animGroup.add(dropMesh);
    dropGeo.dispose();
  }

  // 9. Rear-hinged heavy ironbound barrel lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCapGeo = makeLatheProfile([
    [0, 0],
    [L.rTop * 0.99, 0],
    [L.rTop * 1.02, 0.010 * S],
    [L.rTop * 1.02, L.lidThick - 0.010 * S],
    [L.rTop * 0.96, L.lidThick],
    [0, L.lidThick]
  ], 22, null, 30);
  const lidCap = markNamedPart(makeMesh('barrel_lid', lidCapGeo, matWoodDark));
  lidCap.position.set(0, 0, L.rTop);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, L.rTop * 1.94, 0.006 * S, 1, 2.8));
  const lidStrap = makeMesh('lid_cross_strap', strapGeo, matIron);
  lidStrap.position.set(0, L.lidThick + 0.004 * S, L.rTop);
  lidOffset.add(lidStrap);
  strapGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matIron);
  hingeKnuckle.position.set(0, 0.004 * S, 0.004 * S);
  lidOffset.add(hingeKnuckle);
  knuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lidHasp = makeMesh('lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.016 * S, L.rTop * 2.0 + 0.014 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const pullRing = makeMesh('lid_pull_ring', new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14), matBrass);
  pullRing.rotation.x = Math.PI / 2 - 0.35;
  pullRing.position.set(0, L.lidThick + 0.022 * S, L.rTop + 0.028 * S);
  lidOffset.add(pullRing);

  for (const [lri, lrz] of [[1, L.rTop * 0.38], [2, L.rTop * 1.62]]) {
    const lRiv = makeMesh(`lid_rivet_${lri}`, rivetGeo, matBrass);
    lRiv.position.set(0, L.lidThick + 0.014 * S, lrz);
    lidOffset.add(lRiv);
  }
  rivetGeo.dispose();

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.tarY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.022 * S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, fuseTipPos, [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_tar_barrel_body',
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