// Asset: classic_soccer_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 32-panel truncated-icosahedron stitched soccer ball (12 pentagons + 20 hexagons),
// recessed brass/rubber inflation valve, match crest decal, and optional 3-prong trophy display stand.

export const meta = {
  id: 'classic_soccer_ball',
  name: 'Classic Soccer Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'sports_prop', 'physics_ball', 'customizable_colorway'],
  sceneTags: ['soccer', 'football', 'sports', 'ball', 'minigame', 'casual', 'trophy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the soccer ball for status icons or floating crown props',
    front_entry: 'Front center panel impact anchor for kick or strike VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_telstar',
      options: ['classic_telstar', 'championship_gold', 'neon_street']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.22,
      max: 0.52,
      step: 0.02
    },
    panelPuff: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.4,
      max: 1.6,
      step: 0.1
    },
    hasDisplayStand: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Match Ball',
      values: {
        colorway: 'classic_telstar',
        accentColor: '',
        ballDiameter: 0.36,
        panelPuff: 1.0,
        hasDisplayStand: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Regulation Size 5 Ball',
      values: {
        colorway: 'classic_telstar',
        accentColor: '',
        ballDiameter: 0.22,
        panelPuff: 0.7,
        hasDisplayStand: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Championship Trophy',
      values: {
        colorway: 'championship_gold',
        accentColor: '',
        ballDiameter: 0.50,
        panelPuff: 1.4,
        hasDisplayStand: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Night-Match Ball',
      values: {
        colorway: 'neon_street',
        accentColor: '#00E5FF',
        ballDiameter: 0.38,
        panelPuff: 1.1,
        hasDisplayStand: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Street Turf Bare Ball',
      values: {
        colorway: 'neon_street',
        accentColor: '#FF9E2C',
        ballDiameter: 0.42,
        panelPuff: 1.5,
        hasDisplayStand: false,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'soccer_goal_net',
    'training_agility_cone',
    'championship_trophy_cup',
    'stadium_corner_flag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    applyTexelUV, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_telstar', 'championship_gold', 'neon_street'], 'classic_telstar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.22, 0.52, 0.36);
  const panelPuff = clamp(options.panelPuff, 0.4, 1.6, 1.0);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, panelPuff, hasDisplayStand, nightMode, scale: scaleVal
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
    classic_telstar: {
      hexPanel: '#F4F6F9',
      pentPanel: '#242933',
      seamCore: '#3B424E',
      standBase: '#2E3440',
      metal: '#D4A24C',
      glow: '#FF9E2C',
      crestBg: '#1F2633',
      crestInk: '#F4F6F9'
    },
    championship_gold: {
      hexPanel: '#FFF7E8',
      pentPanel: '#1E3A6E',
      seamCore: '#4B3E2B',
      standBase: '#2C2623',
      metal: '#E6B84C',
      glow: '#FFCA3A',
      crestBg: '#1A2D54',
      crestInk: '#FFD466'
    },
    neon_street: {
      hexPanel: '#DCE4EE',
      pentPanel: '#2A2342',
      seamCore: '#1D222D',
      standBase: '#202632',
      metal: '#B8C4D0',
      glow: '#00E5FF',
      crestBg: '#1C1830',
      crestInk: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_telstar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = (ballDiameter * 0.5) * S;
  const rCore = rBall * 0.968;
  const puffHeight = rBall * 0.038 * panelPuff;
  const seamInset = 0.036;
  const standPlinthH = hasDisplayStand ? rBall * 0.28 : 0;
  const standLiftY = hasDisplayStand ? rBall * 0.34 : 0;
  const ballCenterY = standLiftY + rBall;
  const rStandBase = rBall * 0.74;
  const rStandWaist = rBall * 0.54;
  const rValve = rBall * 0.068;

  const L = strictLayout({
    S, rBall, rCore, puffHeight, seamInset,
    standPlinthH, standLiftY, ballCenterY, rStandBase, rStandWaist, rValve,
    hasDisplayStand: hasDisplayStand ? 1 : 0
  });

  const matHexPanel = makeMat('mat_ball_hex_panel', 'primary_surface', {
    color: pal.hexPanel,
    roughness: 0.44,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });

  const matPentPanel = makeMat('mat_ball_pent_panel', 'secondary_trim', {
    color: pal.pentPanel,
    roughness: 0.52,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.42
  });

  const matSeamCore = makeMat('mat_ball_seam_core', 'cloth_accent', {
    color: pal.seamCore,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });

  const matMetal = makeMat('mat_ball_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matStand = makeMat('mat_stand_base', 'secondary_trim', {
    color: pal.standBase,
    roughness: 0.74,
    metalness: 0.05,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.3
  });

  const matGlow = makeMat('mat_ball_accent_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_telstar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_hex_panel) matByName.mat_ball_hex_panel.color.set(p.hexPanel);
    if (matByName.mat_ball_pent_panel) matByName.mat_ball_pent_panel.color.set(p.pentPanel);
    if (matByName.mat_ball_seam_core) matByName.mat_ball_seam_core.color.set(p.seamCore);
    if (matByName.mat_ball_metal) matByName.mat_ball_metal.color.set(p.metal);
    if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.standBase);
    if (matByName.mat_ball_accent_glow) {
      matByName.mat_ball_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ball_accent_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_ball_accent_glow, gHex, 1.40);
    }
  });

  // Build exact rotated icosahedron so Pentagon #0 faces +Z directly
  const phi = (1 + Math.sqrt(5)) * 0.5;
  const rawIco = [
    [0, 1, phi], [0, -1, -phi], [0, -1, phi], [0, 1, -phi],
    [1, phi, 0], [-1, -phi, 0], [-1, phi, 0], [1, -phi, 0],
    [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1], [phi, 0, -1]
  ];
  const alignRotX = Math.atan2(1, phi);
  const cosA = Math.cos(alignRotX);
  const sinA = Math.sin(alignRotX);

  const icoVerts = rawIco.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;
    return new THREE.Vector3(nx, ny * cosA - nz * sinA, ny * sinA + nz * cosA).normalize();
  });

  const sortCornersCCW = (centerDir, dirs) => {
    const ref = Math.abs(centerDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tU = new THREE.Vector3().crossVectors(ref, centerDir).normalize();
    const tV = new THREE.Vector3().crossVectors(centerDir, tU).normalize();
    return dirs.slice().sort((a, b) => {
      const angA = Math.atan2(a.dot(tV), a.dot(tU));
      const angB = Math.atan2(b.dot(tV), b.dot(tU));
      return angA - angB;
    });
  };

  // Sculpted spherically-curved pillowed panel geometry with tucked stitch bevel
  const buildPuffyPanelGeo = (centerDir, cornerDirs, radius, puffH, insetFrac) => {
    const subdiv = 2;
    const perimeter = [];
    const nCorners = cornerDirs.length;
    for (let i = 0; i < nCorners; i++) {
      const cA = cornerDirs[i];
      const cB = cornerDirs[(i + 1) % nCorners];
      for (let s = 0; s < subdiv; s++) {
        const t = s / subdiv;
        const p = new THREE.Vector3().lerpVectors(cA, cB, t).normalize();
        // Pull slightly toward centerDir to leave a crisp stitch channel
        const tucked = new THREE.Vector3().lerpVectors(p, centerDir, insetFrac).normalize();
        perimeter.push(tucked);
      }
    }

    const M = perimeter.length;
    const ringSpecs = [
      { frac: 0.56, rOff: puffH * 0.78, nTilt: 0.08 },
      { frac: 0.91, rOff: puffH * 0.24, nTilt: 0.24 },
      { frac: 1.00, rOff: -radius * 0.026, nTilt: 0.52 }
    ];

    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    const ref = Math.abs(centerDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tU = new THREE.Vector3().crossVectors(ref, centerDir).normalize();
    const tV = new THREE.Vector3().crossVectors(centerDir, tU).normalize();

    // Vertex 0: puffed panel crown center
    const centerPos = centerDir.clone().multiplyScalar(radius + puffH);
    positions.push(centerPos.x, centerPos.y, centerPos.z);
    normals.push(centerDir.x, centerDir.y, centerDir.z);
    uvs.push(0.5, 0.5);

    const uvScale = 1.25 / Math.max(0.05, radius);
    for (let r = 0; r < ringSpecs.length; r++) {
      const spec = ringSpecs[r];
      for (let i = 0; i < M; i++) {
        const dir = new THREE.Vector3().lerpVectors(centerDir, perimeter[i], spec.frac).normalize();
        const pos = dir.clone().multiplyScalar(radius + spec.rOff);
        const tangentOut = new THREE.Vector3().subVectors(dir, centerDir.clone().multiplyScalar(dir.dot(centerDir))).normalize();
        const nrm = dir.clone().addScaledVector(tangentOut, spec.nTilt).normalize();
        positions.push(pos.x, pos.y, pos.z);
        normals.push(nrm.x, nrm.y, nrm.z);
        const rel = pos.clone().sub(centerPos);
        uvs.push(0.5 + rel.dot(tU) * uvScale, 0.5 + rel.dot(tV) * uvScale);
      }
    }

    // Center fan
    for (let i = 0; i < M; i++) {
      const iNext = (i + 1) % M;
      indices.push(0, 1 + i, 1 + iNext);
    }
    // Concentric rings
    for (let r = 0; r < ringSpecs.length - 1; r++) {
      const baseA = 1 + r * M;
      const baseB = 1 + (r + 1) * M;
      for (let i = 0; i < M; i++) {
        const iNext = (i + 1) % M;
        indices.push(baseA + i, baseB + i, baseB + iNext);
        indices.push(baseA + i, baseB + iNext, baseA + iNext);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return applyTexelUV(geo, 512, 0);
  };

  // 1. Inner stitched bladder / seam core
  const coreGeo = new THREE.SphereGeometry(L.rCore, 24, 18);
  const coreMesh = markNamedPart(makeMesh('ball_seam_core', coreGeo, matSeamCore));
  coreMesh.position.set(0, L.ballCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. 12 Pentagon panels
  let frontPentMesh = null;
  for (let i = 0; i < icoVerts.length; i++) {
    const vI = icoVerts[i];
    const neighbors = [];
    for (let j = 0; j < icoVerts.length; j++) {
      if (i !== j && vI.dot(icoVerts[j]) > 0.4) {
        neighbors.push(icoVerts[j]);
      }
    }
    const rawCorners = neighbors.map((vK) =>
      new THREE.Vector3().addScaledVector(vI, 2 / 3).addScaledVector(vK, 1 / 3).normalize()
    );
    const orderedCorners = sortCornersCCW(vI, rawCorners);
    const pentGeo = buildPuffyPanelGeo(vI, orderedCorners, L.rBall, L.puffHeight, L.seamInset);
    const pentMesh = makeMesh(`ball_pent_${i}`, pentGeo, matPentPanel);
    pentMesh.position.set(0, L.ballCenterY, 0);
    if (i === 0) {
      markNamedPart(pentMesh);
      frontPentMesh = pentMesh;
    }
    animGroup.add(pentMesh);
    pentGeo.dispose();
  }

  // 3. 20 Hexagon panels (identify upper-rear hexagon for authentic inflation valve)
  let hexCount = 0;
  let valveHexNormal = null;
  let bestValveScore = -999;

  for (let i = 0; i < icoVerts.length; i++) {
    for (let j = i + 1; j < icoVerts.length; j++) {
      if (icoVerts[i].dot(icoVerts[j]) <= 0.4) continue;
      for (let k = j + 1; k < icoVerts.length; k++) {
        if (icoVerts[i].dot(icoVerts[k]) <= 0.4 || icoVerts[j].dot(icoVerts[k]) <= 0.4) continue;
        const vA = icoVerts[i];
        const vB = icoVerts[j];
        const vC = icoVerts[k];
        const centerDir = new THREE.Vector3().add(vA).add(vB).add(vC).normalize();
        const triVerts = sortCornersCCW(centerDir, [vA, vB, vC]);
        const [t0, t1, t2] = triVerts;
        const hexCorners = [
          new THREE.Vector3().addScaledVector(t0, 2 / 3).addScaledVector(t1, 1 / 3).normalize(),
          new THREE.Vector3().addScaledVector(t0, 1 / 3).addScaledVector(t1, 2 / 3).normalize(),
          new THREE.Vector3().addScaledVector(t1, 2 / 3).addScaledVector(t2, 1 / 3).normalize(),
          new THREE.Vector3().addScaledVector(t1, 1 / 3).addScaledVector(t2, 2 / 3).normalize(),
          new THREE.Vector3().addScaledVector(t2, 2 / 3).addScaledVector(t0, 1 / 3).normalize(),
          new THREE.Vector3().addScaledVector(t2, 1 / 3).addScaledVector(t0, 2 / 3).normalize()
        ];

        const hexGeo = buildPuffyPanelGeo(centerDir, hexCorners, L.rBall, L.puffHeight, L.seamInset);
        const hexMesh = makeMesh(`ball_hex_${hexCount}`, hexGeo, matHexPanel);
        hexMesh.position.set(0, L.ballCenterY, 0);
        if (hexCount === 0) markNamedPart(hexMesh);
        animGroup.add(hexMesh);
        hexGeo.dispose();

        const valveScore = centerDir.y * 0.9 - centerDir.z * 0.65 - Math.abs(centerDir.x) * 0.2;
        if (valveScore > bestValveScore) {
          bestValveScore = valveScore;
          valveHexNormal = centerDir.clone();
        }
        hexCount++;
      }
    }
  }

  // 4. Recessed inflation air valve assembly (upper-rear hexagon detail for back_34 & top_down)
  if (valveHexNormal) {
    const valveUp = new THREE.Vector3(0, 1, 0);
    const valveQuat = new THREE.Quaternion().setFromUnitVectors(valveUp, valveHexNormal);
    const valveSurfaceR = L.rBall + L.puffHeight * 0.96;

    const valveGrommetGeo = makeLatheProfile([
      [0, -L.rBall * 0.04],
      [L.rValve * 1.12, -L.rBall * 0.04],
      [L.rValve * 1.12, L.rBall * 0.010],
      [L.rValve * 0.78, L.rBall * 0.016],
      [L.rValve * 0.36, L.rBall * 0.008],
      [0, L.rBall * 0.006]
    ], 14);
    const valveGrommet = markNamedPart(makeMesh('ball_valve_grommet', valveGrommetGeo, matSeamCore));
    valveGrommet.position.set(
      valveHexNormal.x * valveSurfaceR,
      L.ballCenterY + valveHexNormal.y * valveSurfaceR,
      valveHexNormal.z * valveSurfaceR
    );
    valveGrommet.quaternion.copy(valveQuat);
    animGroup.add(valveGrommet);
    valveGrommetGeo.dispose();

    const valveRingGeo = new THREE.TorusGeometry(L.rValve * 0.78, L.rValve * 0.14, 8, 16);
    const valveRing = makeMesh('ball_valve_collar', valveRingGeo, matMetal);
    const ringR = valveSurfaceR + L.rBall * 0.012;
    valveRing.position.set(
      valveHexNormal.x * ringR,
      L.ballCenterY + valveHexNormal.y * ringR,
      valveHexNormal.z * ringR
    );
    valveRing.quaternion.copy(valveQuat);
    valveRing.rotateX(Math.PI * 0.5);
    animGroup.add(valveRing);
    valveRingGeo.dispose();

    // Subtle localized valve night-indicator pip (<= 1% surface area)
    const valvePipGeo = new THREE.TorusGeometry(L.rValve * 1.08, L.rValve * 0.075, 6, 16);
    const valvePip = makeMesh('ball_valve_glow_ring', valvePipGeo, matGlow, false);
    const pipR = valveSurfaceR + L.rBall * 0.008;
    valvePip.position.set(
      valveHexNormal.x * pipR,
      L.ballCenterY + valveHexNormal.y * pipR,
      valveHexNormal.z * pipR
    );
    valvePip.quaternion.copy(valveQuat);
    valvePip.rotateX(Math.PI * 0.5);
    animGroup.add(valvePip);
    valvePipGeo.dispose();
  }

  // 5. Crisp circular match-ball crest decal on front +Z pentagon
  const matCrestDecal = makeCanvasDecal('mat_ball_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    for (let s = 0; s < 5; s++) {
      const aOut = -Math.PI / 2 + (s * Math.PI * 2) / 5;
      const aIn = aOut + Math.PI / 5;
      const ox = cx + Math.cos(aOut) * 34;
      const oy = cy - 18 + Math.sin(aOut) * 34;
      const ix = cx + Math.cos(aIn) * 14;
      const iy = cy - 18 + Math.sin(aIn) * 14;
      if (s === 0) ctx2d.moveTo(ox, oy);
      else ctx2d.lineTo(ox, oy);
      ctx2d.lineTo(ix, iy);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.crestInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MATCH PRO', cx, cy + 44, w * 0.68);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.18
  });

  if (frontPentMesh) {
    const decalDiam = L.rBall * 0.40;
    mountSurfaceDecal('ball_front_crest', frontPentMesh, matCrestDecal, [decalDiam, decalDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 6. Optional Championship Trophy Display Stand (structural knob adds/removes meshes)
  if (hasDisplayStand) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rStandBase, 0],
      [L.rStandBase, L.standPlinthH * 0.24],
      [L.rStandBase * 0.90, L.standPlinthH * 0.36],
      [L.rStandWaist, L.standPlinthH * 0.56],
      [L.rStandWaist * 1.06, L.standPlinthH * 0.88],
      [L.rStandWaist * 0.92, L.standPlinthH],
      [0, L.standPlinthH]
    ], 24, null, 32);
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStand));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const baseTrimGeo = new THREE.TorusGeometry(L.rStandBase * 0.95, L.rBall * 0.024, 8, 28);
    const baseTrim = makeMesh('stand_base_brass_ring', baseTrimGeo, matMetal);
    baseTrim.rotation.x = Math.PI * 0.5;
    baseTrim.position.set(0, L.standPlinthH * 0.24, 0);
    animGroup.add(baseTrim);
    baseTrimGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rStandWaist * 1.03, L.rBall * 0.018, 8, 28);
    const glowRing = markNamedPart(makeMesh('stand_waist_glow_ring', glowRingGeo, matGlow, false));
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.standPlinthH * 0.72, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    // 3 sculpted cradle prongs cupping the lower hemisphere symmetrically
    const prongAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBall * 0.16, L.rBall * 0.06, L.rBall * 0.14, L.rBall * 0.02, 1, 2.4));

    for (let pIdx = 0; pIdx < prongAngles.length; pIdx++) {
      const ang = prongAngles[pIdx];
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const r0 = L.rStandWaist * 0.72;
      const r1 = L.rBall * 0.74;
      const r2 = L.rBall * 0.84;
      const y0 = L.standPlinthH * 0.65;
      const y1 = L.ballCenterY - L.rBall * 0.76;
      const y2 = L.ballCenterY - L.rBall * 0.50;

      const prongGeo = makeTaperedTube(
        [
          [ca * r0, y0, sa * r0],
          [ca * r1, y1, sa * r1],
          [ca * r2, y2, sa * r2]
        ],
        [L.rBall * 0.062, L.rBall * 0.050, L.rBall * 0.038],
        10,
        8,
        { profile: 'strap', aspect: 0.68 }
      );
      const prongMesh = makeMesh(`stand_cradle_prong_${pIdx + 1}`, prongGeo, matMetal);
      if (pIdx === 0) markNamedPart(prongMesh);
      animGroup.add(prongMesh);
      prongGeo.dispose();

      // Rubberized cradle pad embedded gently into ball bottom contact
      const padMesh = makeMesh(`stand_cradle_pad_${pIdx + 1}`, padGeo, matStand);
      const rPad = L.rBall * 0.81;
      const yPad = L.ballCenterY - L.rBall * 0.52;
      padMesh.position.set(ca * rPad, yPad, sa * rPad);
      padMesh.lookAt(0, L.ballCenterY, 0);
      animGroup.add(padMesh);
    }
    padGeo.dispose();

    // Front brass nameplate mounted cleanly on plinth +Z face
    const plaqueW = L.rStandBase * 0.68;
    const plaqueH = L.standPlinthH * 0.46;
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-plaqueW * 0.5, plaqueH * 0.5],
        [plaqueW * 0.5, plaqueH * 0.5],
        [plaqueW * 0.46, -plaqueH * 0.5],
        [-plaqueW * 0.46, -plaqueH * 0.5]
      ],
      L.rBall * 0.036,
      L.rBall * 0.009,
      { axis: 'z', cornerRadius: L.rBall * 0.012, bevelSegments: 1 }
    ));
    const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, L.standPlinthH * 0.50, L.rStandBase * 0.84);
    plaqueMesh.rotation.x = -0.22;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2218';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.metal;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHAMPIONSHIP', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('stand_plaque_label', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.72], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: plaqueMesh
    });
  }

  // Sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall + L.puffHeight, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.ballCenterY, L.rBall + L.puffHeight], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addCollider({
    name: 'col_soccer_ball_sphere',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.ballCenterY, 0],
    radius: L.rBall + L.puffHeight * 0.8,
    layer: 'prop'
  });

  if (hasDisplayStand) {
    addCollider({
      name: 'col_stand_plinth',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.standPlinthH * 0.5, 0],
      halfExtents: [L.rStandBase, L.standPlinthH * 0.5, L.rStandBase],
      layer: 'prop'
    });
  }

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