// Asset: iron_cannonball_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stacked cast-iron cannonball pyramid in a reinforced naval oak shot-garland rack
// with forged iron brackets, brass ordnance plaque, heated-shot apex plug, and deck accessories.

export const meta = {
  id: 'iron_cannonball_pile',
  name: 'Iron Cannonball Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ammo_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['cannonball', 'ordnance', 'pirate', 'fortress', 'iron', 'ammo', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the cannonball pyramid for mounting a lantern, status icon, or fuse spark',
    slot_1: 'Front-left deck anchor beside the rack for a powder keg or small ammo pickup',
    slot_2: 'Front-right deck anchor beside the rack for a linstock, mallet, or ordnance pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'bronze_armada', 'arcane_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackLayers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.30,
      step: 0.02
    },
    hasDeckAccessories: {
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
      label: 'Naval 18-lb Shot Pyramid',
      values: { colorway: 'naval_iron', accentColor: '', stackLayers: 3, ballDiameter: 0.24, hasDeckAccessories: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Ready-Rack',
      values: { colorway: 'naval_iron', accentColor: '', stackLayers: 2, ballDiameter: 0.20, hasDeckAccessories: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Armada Siege Stack',
      values: { colorway: 'bronze_armada', accentColor: '', stackLayers: 3, ballDiameter: 0.30, hasDeckAccessories: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Heated-Shot Forge Stack',
      values: { colorway: 'arcane_forge', accentColor: '#FF6B2C', stackLayers: 3, ballDiameter: 0.26, hasDeckAccessories: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Mortar Low Stack',
      values: { colorway: 'bronze_armada', accentColor: '#FF9E2C', stackLayers: 2, ballDiameter: 0.28, hasDeckAccessories: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gunpowder_keg_cluster',
    'naval_broadside_cannon',
    'wooden_ammo_crate',
    'brass_deck_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'bronze_armada', 'arcane_forge'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackLayers = clampInt(options.stackLayers, 2, 3, 3);
  const ballDiameter = clamp(options.ballDiameter, 0.20, 0.30, 0.24);
  const hasDeckAccessories = options.hasDeckAccessories !== undefined ? Boolean(options.hasDeckAccessories) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackLayers, ballDiameter, hasDeckAccessories, nightMode, scale: scaleVal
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
    naval_iron:    { wood: '#8A5B36', ball: '#3A424C', hardware: '#2E343C', brass: '#D4A24C', rope: '#C8A878', ember: '#FF8C2A' },
    bronze_armada: { wood: '#6E4326', ball: '#4E443A', hardware: '#38302A', brass: '#E2B452', rope: '#BFA072', ember: '#FFAA33' },
    arcane_forge:  { wood: '#4D3C34', ball: '#2F3542', hardware: '#242934', brass: '#B68A4A', rope: '#8E7D6B', ember: '#FF5E2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const pitch = rBall * 1.98;
  const layerStepY = Math.sqrt(Math.max(0.0001, (2 * rBall) * (2 * rBall) - (pitch * pitch) * 0.5));
  const baseGridSpan = (stackLayers - 1) * pitch + rBall * 2.0;
  const rackBorder = 0.068 * S;
  const rackW = baseGridSpan + rackBorder * 2.0 + 0.024 * S;
  const rackD = rackW;
  const skidH = 0.044 * S;
  const plinthH = 0.115 * S;
  const recessDepth = 0.042 * S;
  const plinthY = skidH - 0.008 * S + plinthH * 0.5;
  const plinthTopY = skidH - 0.008 * S + plinthH;
  const cradleFloorY = plinthTopY - recessDepth;
  const ballBaseY = cradleFloorY + rBall - 0.008 * S;
  const apexCenterY = ballBaseY + (stackLayers - 1) * layerStepY;
  const apexTopY = apexCenterY + rBall;
  const looseX = rackW * 0.5 + rBall + 0.065 * S;
  const looseZ = rackD * 0.22;
  const rRope = 0.018 * S;
  const ropeX = -rackW * 0.5 - 0.145 * S;
  const ropeZ = -rackD * 0.14;

  const L = strictLayout({
    S,
    stackLayers,
    hasDeckAccessories,
    rBall,
    pitch,
    layerStepY,
    rackBorder,
    rackW,
    rackD,
    skidH,
    plinthH,
    recessDepth,
    plinthY,
    plinthTopY,
    cradleFloorY,
    ballBaseY,
    apexCenterY,
    apexTopY,
    looseX,
    looseZ,
    rRope,
    ropeX,
    ropeZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: weatherVal
  });
  const matBall = makeMat('mat_cannonball_iron', 'primary_surface', {
    color: pal.ball, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: weatherVal
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_rack_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_deck_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matEmber = makeMat('mat_shot_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_cannonball_iron) matByName.mat_cannonball_iron.color.set(p.ball);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_deck_rope) matByName.mat_deck_rope.color.set(p.rope);
    if (matByName.mat_shot_ember) {
      matByName.mat_shot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_shot_ember, eHex, 0.20);
      setNightEmissive(matByName.mat_shot_ember, eHex, 1.45);
    }
  });

  const rackGroup = makeGroup('shot_rack_group');
  animGroup.add(rackGroup);

  const skidGeo = makeRoundedBox(0.088 * S, L.skidH, L.rackD * 0.94, 0.012 * S, 2, smoothVal);
  for (const [si, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`rack_skid_${si === 0 ? 'r' : 'l'}`, skidGeo, matWood));
    skid.position.set(sx * (L.rackW * 0.34), L.skidH * 0.5, 0);
    rackGroup.add(skid);
  }
  skidGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.rackW, L.plinthH, L.rackD, L.rackBorder, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('rack_cradle_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthY, 0);
  rackGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.plinthH + 0.014 * S, 0.072 * S, 0.010 * S, 2, 2.8));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`rack_corner_${tag}`, cornerGeo, matHardware);
      corner.position.set(sx * (L.rackW * 0.5 - 0.022 * S), L.plinthY, sz * (L.rackD * 0.5 - 0.022 * S));
      rackGroup.add(corner);

      const boltZ = makeMesh(`rack_bolt_z_${tag}`, boltGeo, matBrass);
      boltZ.position.set(sx * (L.rackW * 0.5 - 0.022 * S), L.plinthY + 0.018 * S, sz * (L.rackD * 0.5 + 0.012 * S));
      rackGroup.add(boltZ);

      const boltX = makeMesh(`rack_bolt_x_${tag}`, boltGeo, matBrass);
      boltX.position.set(sx * (L.rackW * 0.5 + 0.012 * S), L.plinthY + 0.018 * S, sz * (L.rackD * 0.5 - 0.022 * S));
      rackGroup.add(boltX);
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.135 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`rack_handle_mount_${side}`, handleMountGeo, matHardware);
    mount.position.set(sx * (L.rackW * 0.5 + 0.008 * S), L.plinthY, 0);
    rackGroup.add(mount);

    const ring = markNamedPart(makeMesh(`rack_handle_ring_${side}`, handleRingGeo, matHardware));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    ring.position.set(sx * (L.rackW * 0.5 + 0.026 * S), L.plinthY - 0.016 * S, 0);
    rackGroup.add(ring);
  }
  handleMountGeo.dispose();
  handleRingGeo.dispose();

  const plaqueW = Math.min(L.rackW * 0.42, 0.28 * S);
  const plaqueH = L.plinthH * 0.62;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-plaqueW * 0.5, plaqueH * 0.5], [plaqueW * 0.5, plaqueH * 0.5], [plaqueW * 0.46, -plaqueH * 0.5], [-plaqueW * 0.46, -plaqueH * 0.5]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('front_ordnance_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthY, L.rackD * 0.5 + 0.008 * S);
  rackGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_ordnance_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B452';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D37B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18-LB SHOT', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('ordnance_stencil_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: rackGroup
  });

  const cleatPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const post = makeMesh(`rear_cleat_post_${sx > 0 ? 'l' : 'r'}`, cleatPostGeo, matHardware);
    post.position.set(sx * 0.075 * S, L.plinthY, -L.rackD * 0.5 - 0.012 * S);
    rackGroup.add(post);
  }
  cleatPostGeo.dispose();
  const cleatBar = makeStrutBetween(
    'rear_cleat_bar',
    [-0.125 * S, L.plinthY, -L.rackD * 0.5 - 0.026 * S],
    [0.125 * S, L.plinthY, -L.rackD * 0.5 - 0.026 * S],
    0.013 * S,
    matHardware,
    { parent: rackGroup }
  );
  markNamedPart(cleatBar);

  const pyramidGroup = makeGroup('cannonball_pyramid_group');
  animGroup.add(pyramidGroup);

  const ballGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rBall, {
    wSeg: 14, hSeg: 10, amp: 0.014, freq: 3.6, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: 19
  }), 0.08, 0.45);
  const seamRingGeo = new THREE.TorusGeometry(L.rBall * 0.992, 0.0045 * S, 6, 18);

  let ballIndex = 0;
  for (let layer = 0; layer < L.stackLayers; layer++) {
    const count = L.stackLayers - layer;
    const cy = L.ballBaseY + layer * L.layerStepY;
    for (let ix = 0; ix < count; ix++) {
      for (let iz = 0; iz < count; iz++) {
        ballIndex += 1;
        const bx = (ix - (count - 1) * 0.5) * L.pitch;
        const bz = (iz - (count - 1) * 0.5) * L.pitch;
        const isApex = layer === L.stackLayers - 1;
        const ballName = isApex ? 'cannonball_apex' : `cannonball_${layer + 1}_${ballIndex}`;
        const ball = makeMesh(ballName, ballGeo, matBall);
        if (isApex || ballIndex <= 4) markNamedPart(ball);
        ball.position.set(bx, cy, bz);
        ball.rotation.set(
          (rand() - 0.5) * 0.45,
          rand() * Math.PI * 2,
          (rand() - 0.5) * 0.45
        );
        pyramidGroup.add(ball);

        if (isApex || (layer === 0 && (ix === 0 || ix === count - 1) && (iz === 0 || iz === count - 1))) {
          const seam = makeMesh(`${ballName}_seam`, seamRingGeo, matHardware, false);
          seam.position.set(bx, cy, bz);
          seam.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.16, 0, (rand() - 0.5) * 0.16);
          pyramidGroup.add(seam);
        }
      }
    }
  }

  const rCollar = L.rBall * 0.34;
  const collarGeo = makeLatheProfile([
    [0, 0],
    [rCollar * 1.15, 0],
    [rCollar * 1.05, 0.022 * S],
    [rCollar * 0.78, 0.032 * S],
    [0, 0.032 * S]
  ], 14);
  const apexCollar = markNamedPart(makeMesh('apex_fuse_collar', collarGeo, matBrass));
  apexCollar.position.set(0, L.apexTopY - 0.012 * S, 0);
  pyramidGroup.add(apexCollar);
  collarGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCollar * 0.58, 0)));
  const apexEmber = markNamedPart(makeMesh('apex_ember_core', emberGeo, matEmber, false));
  apexEmber.position.set(0, L.apexTopY + 0.022 * S, 0);
  apexEmber.rotation.set(0.25, 0.55, 0.15);
  pyramidGroup.add(apexEmber);
  emberGeo.dispose();

  if (L.hasDeckAccessories) {
    const looseBall = markNamedPart(makeMesh('cannonball_loose', ballGeo, matBall));
    looseBall.position.set(L.looseX, L.rBall, L.looseZ);
    looseBall.rotation.set(0.25, 1.1, -0.18);
    animGroup.add(looseBall);

    const wedgeGeo = makeBeveledExtrude(
      [[-0.042 * S, 0], [0.042 * S, 0], [-0.022 * S, 0.048 * S]],
      0.068 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    );
    const chock1 = markNamedPart(makeMesh('chock_wedge_front', wedgeGeo, matWood));
    chock1.position.set(L.looseX + L.rBall * 0.62, 0, L.looseZ + L.rBall * 0.42);
    chock1.rotation.y = Math.PI * 0.78;
    animGroup.add(chock1);

    const chock2 = makeMesh('chock_wedge_rear', wedgeGeo, matWood);
    chock2.position.set(L.looseX + L.rBall * 0.58, 0, L.looseZ - L.rBall * 0.48);
    chock2.rotation.y = -Math.PI * 0.76;
    animGroup.add(chock2);
    wedgeGeo.dispose();

    const ropePts = [];
    const turns = 2.6;
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * turns * Math.PI * 2;
      const rad = (0.042 + t * 0.062) * S;
      const ry = L.rRope + (t > 0.68 ? (t - 0.68) * 0.032 * S : 0);
      ropePts.push([L.ropeX + Math.cos(ang) * rad, ry, L.ropeZ + Math.sin(ang) * rad]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 32, 8, { capEnds: true });
    const ropeCoil = markNamedPart(makeMesh('deck_rope_coil', ropeGeo, matRope));
    animGroup.add(ropeCoil);
    ropeGeo.dispose();

    const potGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.064 * S, 0.032 * S],
      [0.052 * S, 0.095 * S],
      [0.058 * S, 0.112 * S],
      [0.044 * S, 0.112 * S],
      [0.040 * S, 0.065 * S],
      [0, 0.065 * S]
    ], 14);
    const potX = -L.rackW * 0.5 - 0.088 * S;
    const potZ = L.rackD * 0.34;
    const matchPot = markNamedPart(makeMesh('slow_match_pot', potGeo, matHardware));
    matchPot.position.set(potX, 0, potZ);
    animGroup.add(matchPot);
    potGeo.dispose();

    const potBandGeo = new THREE.TorusGeometry(0.058 * S, 0.007 * S, 6, 16);
    const potBand = makeMesh('slow_match_pot_band', potBandGeo, matBrass);
    potBand.rotation.x = Math.PI * 0.5;
    potBand.position.set(potX, 0.064 * S, potZ);
    animGroup.add(potBand);
    potBandGeo.dispose();

    const potEmberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const potEmber = makeMesh('slow_match_ember', potEmberGeo, matEmber, false);
    potEmber.position.set(potX, 0.088 * S, potZ);
    potEmber.rotation.set(0.3, 0.9, 0.2);
    animGroup.add(potEmber);
    potEmberGeo.dispose();

    const scoopBase = [-L.rackW * 0.5 - 0.11 * S, 0.016 * S, L.rackD * 0.08];
    const scoopTop = [-L.rackW * 0.5 + 0.015 * S, L.plinthTopY + L.rBall * 1.35, -L.rackD * 0.04];
    const scoopShaft = markNamedPart(makeStrutBetween(
      'powder_scoop_shaft', scoopBase, scoopTop, [0.015 * S, 0.013 * S], matWood, { embed: 0.004 * S, parent: animGroup }
    ));
    const scoopDir = new THREE.Vector3(
      scoopTop[0] - scoopBase[0], scoopTop[1] - scoopBase[1], scoopTop[2] - scoopBase[2]
    ).normalize();
    const scoopQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), scoopDir);

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.019 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const ferrule = makeMesh('powder_scoop_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(scoopTop[0], scoopTop[1], scoopTop[2]);
    ferrule.quaternion.copy(scoopQuat);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.036 * S, 0.055 * S], [0.032 * S, 0.115 * S], [0.024 * S, 0.115 * S], [0.014 * S, 0.040 * S], [0, 0.040 * S]
    ], 12);
    const scoopCup = markNamedPart(makeMesh('powder_scoop_cup', cupGeo, matBrass));
    scoopCup.position.set(
      scoopTop[0] + scoopDir.x * 0.032 * S,
      scoopTop[1] + scoopDir.y * 0.032 * S,
      scoopTop[2] + scoopDir.z * 0.032 * S
    );
    scoopCup.quaternion.copy(scoopQuat);
    animGroup.add(scoopCup);
    cupGeo.dispose();
    if (!scoopShaft) {
      // guard unused check
    }
  }

  ballGeo.dispose();
  seamRingGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.apexTopY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rackW * 0.5 - 0.16 * S, 0, L.rackD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.rackW * 0.5 + 0.16 * S, 0, L.rackD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(rackGroup, {
    name: 'col_shot_rack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pyramidGroup, {
    name: 'col_cannonball_pyramid',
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