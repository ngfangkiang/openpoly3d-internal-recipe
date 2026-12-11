// Asset: pentagon_soccer_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Truncated icosahedron (12 pentagon + 20 hexagon) sculpted vinyl-leather soccer ball with valve, crest decal, and optional 3-prong trophy tee stand.

export const meta = {
  id: 'pentagon_soccer_ball',
  name: 'Pentagon Soccer Ball',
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
  affordances: ['placeable_floor', 'collectible_sport', 'customizable_colorway', 'display_prop'],
  sceneTags: ['soccer', 'football', 'ball', 'pentagon', 'sports', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the soccer ball for status icons or floating effects',
    front_entry: 'Front impact point on the soccer ball facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_telstar',
      options: ['classic_telstar', 'championship_gold', 'neon_street', 'vintage_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelPuff: {
      type: 'number',
      group: 'proportion',
      default: 0.010,
      min: 0.004,
      max: 0.016,
      step: 0.002
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSeamPiping: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Telstar Match Ball',
      values: {
        colorway: 'classic_telstar',
        accentColor: '',
        panelPuff: 0.010,
        hasDisplayStand: true,
        hasSeamPiping: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Training Field Ball',
      values: {
        colorway: 'classic_telstar',
        accentColor: '',
        panelPuff: 0.006,
        hasDisplayStand: false,
        hasSeamPiping: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Championship Trophy Ball',
      values: {
        colorway: 'championship_gold',
        accentColor: '',
        panelPuff: 0.014,
        hasDisplayStand: true,
        hasSeamPiping: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Neon Street Night Ball',
      values: {
        colorway: 'neon_street',
        accentColor: '#00E5FF',
        panelPuff: 0.012,
        hasDisplayStand: true,
        hasSeamPiping: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Vintage Heritage Ball',
      values: {
        colorway: 'vintage_leather',
        accentColor: '#FF9E2C',
        panelPuff: 0.014,
        hasDisplayStand: false,
        hasSeamPiping: true,
        nightMode: false,
        scale: 1.15
      }
    }
  },
  relatedAssets: [
    'soccer_goal_net',
    'striped_training_cone',
    'stadium_corner_flag',
    'championship_trophy_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    applyStylizedAO, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['classic_telstar', 'championship_gold', 'neon_street', 'vintage_leather'],
    'classic_telstar'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelPuff = clamp(options.panelPuff, 0.004, 0.016, 0.010);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasSeamPiping = options.hasSeamPiping !== undefined ? Boolean(options.hasSeamPiping) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelPuff, hasDisplayStand, hasSeamPiping, nightMode, scale: scaleVal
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
      hex: '#F4F2EC',
      pent: '#232730',
      seam: '#181B22',
      stand: '#363C47',
      pad: '#242933',
      metal: '#D4A24C',
      accent: '#2F6FD6',
      crestBg: '#1D2430'
    },
    championship_gold: {
      hex: '#FAF5E8',
      pent: '#C8922E',
      seam: '#2B2218',
      stand: '#5C3A21',
      pad: '#2A221C',
      metal: '#E8BC52',
      accent: '#FF9E2C',
      crestBg: '#3E2712'
    },
    neon_street: {
      hex: '#2B313D',
      pent: '#151922',
      seam: '#0E1117',
      stand: '#232833',
      pad: '#181C24',
      metal: '#B8C4D0',
      accent: '#00E5FF',
      crestBg: '#121A28'
    },
    vintage_leather: {
      hex: '#B87B48',
      pent: '#6B3F22',
      seam: '#3D2212',
      stand: '#4E311D',
      pad: '#2E1E14',
      metal: '#C99646',
      accent: '#FF9E2C',
      crestBg: '#3D2414'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_telstar;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rBall = 0.22 * S;
  const rBladder = rBall * 0.968;
  const panelPuffVal = panelPuff * S;
  const standBaseH = 0.056 * S;
  const rStand = rBall * 0.78;
  const ballCenterY = hasDisplayStand ? (standBaseH + rBall * 0.985) : (rBall + panelPuffVal);
  const rPiping = 0.0046 * S;
  const rValve = 0.014 * S;

  const L = strictLayout({
    S,
    rBall,
    rBladder,
    panelPuffVal,
    standBaseH,
    rStand,
    ballCenterY,
    rPiping,
    rValve,
    hasDisplayStand,
    hasSeamPiping
  });

  const matHex = makeMat('mat_ball_hexagon', 'primary_surface', {
    color: pal.hex,
    roughness: 0.44,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matPent = makeMat('mat_ball_pentagon', 'secondary_trim', {
    color: pal.pent,
    roughness: 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.42,
    weathering: roleProfile.weatheringPreset
  });
  const matSeam = makeMat('mat_ball_seam', 'cloth_accent', {
    color: pal.seam,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.3
  });
  const matStand = makeMat('mat_ball_stand', 'wood_natural', {
    color: pal.stand,
    roughness: 0.70,
    metalness: 0.04,
    weathering: 'subtle'
  });
  const matPad = makeMat('mat_ball_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_ball_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_ball_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.20,
    metalness: 0.16,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_telstar;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ball_hexagon) matByName.mat_ball_hexagon.color.set(p.hex);
    if (matByName.mat_ball_pentagon) matByName.mat_ball_pentagon.color.set(p.pent);
    if (matByName.mat_ball_seam) matByName.mat_ball_seam.color.set(p.seam);
    if (matByName.mat_ball_stand) matByName.mat_ball_stand.color.set(p.stand);
    if (matByName.mat_ball_pad) matByName.mat_ball_pad.color.set(p.pad);
    if (matByName.mat_ball_hardware) matByName.mat_ball_hardware.color.set(p.metal);
    if (matByName.mat_ball_accent) {
      matByName.mat_ball_accent.color.set(aHex);
      setDayEmissive(matByName.mat_ball_accent, aHex, 0.08);
      setNightEmissive(matByName.mat_ball_accent, aHex, 1.35);
    }
  });

  // --- Mathematical Truncated Icosahedron Topology (12 Pentagons + 20 Hexagons) ---
  const phi = (1 + Math.sqrt(5)) * 0.5;
  const icoVerts = [
    [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
    [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
    [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1]
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize());

  const makeLocalBasis = (centerDir) => {
    const ref = Math.abs(centerDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const uAxis = new THREE.Vector3().crossVectors(ref, centerDir).normalize();
    const vAxis = new THREE.Vector3().crossVectors(centerDir, uAxis).normalize();
    return { uAxis, vAxis };
  };

  const buildPuffyPanelGeo = (centerDir, cornerDirs, puffH, seamInset) => {
    const { uAxis, vAxis } = makeLocalBasis(centerDir);
    const sortedCorners = cornerDirs
      .map((d) => ({ dir: d, ang: Math.atan2(d.dot(vAxis), d.dot(uAxis)) }))
      .sort((a, b) => a.ang - b.ang)
      .map((item) => item.dir);

    const nCorners = sortedCorners.length;
    const edgeSeg = 3;
    const perimDirs = [];
    for (let i = 0; i < nCorners; i++) {
      const d0 = sortedCorners[i];
      const d1 = sortedCorners[(i + 1) % nCorners];
      for (let s = 0; s < edgeSeg; s++) {
        const t = s / edgeSeg;
        perimDirs.push(d0.clone().lerp(d1, t).normalize());
      }
    }

    const mPts = perimDirs.length;
    const rings = [
      [0.46, puffH * 0.78],
      [0.84, puffH * 0.24],
      [0.955 - seamInset, -L.rBall * 0.002],
      [0.978 - seamInset, -L.rBall * 0.036]
    ];

    const positions = [];
    const uvs = [];
    const indices = [];

    positions.push(0, 0, L.rBall + puffH);
    uvs.push(0.5, 0.5);

    const uvSpan = L.rBall * 0.92;
    for (let rIdx = 0; rIdx < rings.length; rIdx++) {
      const [frac, rOff] = rings[rIdx];
      const rad = L.rBall + rOff;
      for (let k = 0; k < mPts; k++) {
        const dir = centerDir.clone().lerp(perimDirs[k], frac).normalize();
        const lx = dir.dot(uAxis) * rad;
        const ly = dir.dot(vAxis) * rad;
        const lz = dir.dot(centerDir) * rad;
        positions.push(lx, ly, lz);
        uvs.push(0.5 + (lx / uvSpan) * 0.5, 0.5 + (ly / uvSpan) * 0.5);
      }
    }

    for (let k = 0; k < mPts; k++) {
      const kNext = (k + 1) % mPts;
      indices.push(0, 1 + k, 1 + kNext);
    }

    for (let rIdx = 0; rIdx < rings.length - 1; rIdx++) {
      const baseA = 1 + rIdx * mPts;
      const baseB = 1 + (rIdx + 1) * mPts;
      for (let k = 0; k < mPts; k++) {
        const kNext = (k + 1) % mPts;
        indices.push(baseA + k, baseB + k, baseB + kNext);
        indices.push(baseA + k, baseB + kNext, baseA + kNext);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    applyStylizedAO(geo, 0.90, 1.04, true, 'radial', true);

    const quat = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(uAxis, vAxis, centerDir)
    );
    return { geo, quat, uAxis, vAxis, sortedCorners };
  };

  const ballGroup = markNamedPart(makeGroup('soccer_ball_body'));
  ballGroup.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballGroup);

  // Inner rubber seam bladder core
  const bladderGeo = new THREE.SphereGeometry(L.rBladder, 28, 18);
  applyStylizedAO(bladderGeo, 0.80, 1.0, true, 'radial', true);
  const bladderMesh = markNamedPart(makeMesh('ball_inner_bladder', bladderGeo, matSeam));
  ballGroup.add(bladderMesh);
  bladderGeo.dispose();

  // 12 Pentagon Panels + Optional Piping Collars
  for (let i = 0; i < icoVerts.length; i++) {
    const pA = icoVerts[i];
    const neighbors = [];
    for (let j = 0; j < icoVerts.length; j++) {
      if (i !== j && pA.dot(icoVerts[j]) > 0.4) {
        neighbors.push(icoVerts[j]);
      }
    }
    const cornerDirs = neighbors.map((pB) => pA.clone().multiplyScalar(2).add(pB).normalize());
    const { geo, quat, uAxis, vAxis, sortedCorners } = buildPuffyPanelGeo(pA, cornerDirs, L.panelPuffVal, 0.012);
    const pentMesh = makeMesh(`ball_pentagon_${i + 1}`, geo, matPent);
    pentMesh.quaternion.copy(quat);
    if (i === 0) markNamedPart(pentMesh);
    ballGroup.add(pentMesh);
    geo.dispose();

    if (L.hasSeamPiping) {
      const pipePts = [];
      const pipeRad = L.rBall + L.panelPuffVal * 0.06;
      for (let c = 0; c < sortedCorners.length; c++) {
        const d0 = sortedCorners[c];
        const d1 = sortedCorners[(c + 1) % sortedCorners.length];
        for (let s = 0; s < 2; s++) {
          const edgeDir = d0.clone().lerp(d1, s * 0.5).normalize();
          const ptDir = pA.clone().lerp(edgeDir, 0.962).normalize();
          pipePts.push([
            ptDir.dot(uAxis) * pipeRad,
            ptDir.dot(vAxis) * pipeRad,
            ptDir.dot(pA) * pipeRad
          ]);
        }
      }
      const pipeGeo = makeTaperedTube(pipePts, L.rPiping, 20, 6, { closed: true });
      const pipeMesh = makeMesh(`ball_pentagon_piping_${i + 1}`, pipeGeo, matAccent, false);
      pipeMesh.quaternion.copy(quat);
      ballGroup.add(pipeMesh);
      pipeGeo.dispose();
    }
  }

  // 20 Hexagon Panels
  let hexIdx = 0;
  let heroCrestHexMesh = null;
  let valveHexMesh = null;
  let bestCrestScore = -999;
  let bestValveScore = -999;

  for (let i = 0; i < icoVerts.length; i++) {
    for (let j = i + 1; j < icoVerts.length; j++) {
      if (icoVerts[i].dot(icoVerts[j]) <= 0.4) continue;
      for (let k = j + 1; k < icoVerts.length; k++) {
        if (icoVerts[i].dot(icoVerts[k]) <= 0.4 || icoVerts[j].dot(icoVerts[k]) <= 0.4) continue;
        hexIdx += 1;
        const pA = icoVerts[i];
        const pB = icoVerts[j];
        const pC = icoVerts[k];
        const faceCenter = pA.clone().add(pB).add(pC).normalize();
        const hexCorners = [
          pA.clone().multiplyScalar(2).add(pB).normalize(),
          pA.clone().add(pB.clone().multiplyScalar(2)).normalize(),
          pB.clone().multiplyScalar(2).add(pC).normalize(),
          pB.clone().add(pC.clone().multiplyScalar(2)).normalize(),
          pC.clone().multiplyScalar(2).add(pA).normalize(),
          pC.clone().add(pA.clone().multiplyScalar(2)).normalize()
        ];

        const { geo, quat } = buildPuffyPanelGeo(faceCenter, hexCorners, L.panelPuffVal * 1.04, 0.010);
        const hexMesh = makeMesh(`ball_hexagon_${hexIdx}`, geo, matHex);
        hexMesh.quaternion.copy(quat);
        if (hexIdx === 1) markNamedPart(hexMesh);
        ballGroup.add(hexMesh);
        geo.dispose();

        // Pick front-right upper-equator hexagon for tournament crest decal
        const crestScore = faceCenter.z * 2.0 + faceCenter.x * 0.9 + faceCenter.y * 0.3;
        if (crestScore > bestCrestScore) {
          bestCrestScore = crestScore;
          heroCrestHexMesh = hexMesh;
        }
        // Pick back-left upper hexagon for inflation valve hardware
        const valveScore = -faceCenter.z * 1.6 - faceCenter.x * 0.8 + faceCenter.y * 1.1;
        if (valveScore > bestValveScore) {
          bestValveScore = valveScore;
          valveHexMesh = hexMesh;
        }
      }
    }
  }

  // Inflation Valve Hardware Assembly mounted cleanly on rear-upper hexagon
  if (valveHexMesh) {
    const valveGroup = markNamedPart(makeGroup('ball_inflation_valve'));
    valveGroup.position.set(0, 0, L.rBall + L.panelPuffVal * 0.92);
    valveGroup.rotation.x = Math.PI * 0.5;
    valveHexMesh.add(valveGroup);

    const grommetGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rValve * 1.25, -0.008 * S],
      [L.rValve * 1.25, 0.003 * S],
      [L.rValve * 0.95, 0.006 * S],
      [0, 0.006 * S]
    ], 16);
    const grommet = makeMesh('ball_valve_grommet', grommetGeo, matPad);
    valveGroup.add(grommet);
    grommetGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rValve * 0.78, 0.0028 * S, 8, 16);
    const collar = makeMesh('ball_valve_collar', collarGeo, matHardware);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.y = 0.006 * S;
    valveGroup.add(collar);
    collarGeo.dispose();

    const needlePortGeo = makeLatheProfile([
      [0, 0.002 * S],
      [L.rValve * 0.42, 0.002 * S],
      [L.rValve * 0.36, 0.0075 * S],
      [0, 0.0075 * S]
    ], 12);
    const needlePort = makeMesh('ball_valve_port', needlePortGeo, matSeam);
    valveGroup.add(needlePort);
    needlePortGeo.dispose();
  }

  // Tournament Crest Circular Decal on front hero hexagon
  if (heroCrestHexMesh) {
    const matCrestDecal = makeCanvasDecal('mat_ball_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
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

      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = pal.metal;
      ctx2d.beginPath();
      for (let p = 0; p < 5; p++) {
        const ang = -Math.PI * 0.5 + (p * Math.PI * 2) / 5;
        const px = cx + Math.cos(ang) * 32;
        const py = cy - 26 + Math.sin(ang) * 32;
        if (p === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MATCH', cx, cy + 30, w * 0.64);
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillStyle = pal.metal;
      ctx2d.fillText('PRO 5', cx, cy + 64, w * 0.54);
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.34,
      metalness: 0.22
    });

    const decalDiam = L.rBall * 0.42;
    mountSurfaceDecal('ball_tournament_crest', heroCrestHexMesh, matCrestDecal, [decalDiam, decalDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: heroCrestHexMesh
    });
  }

  // Optional 3-Prong Kickoff / Trophy Display Stand
  let standGroup = null;
  if (L.hasDisplayStand) {
    standGroup = markNamedPart(makeGroup('ball_display_stand'));
    animGroup.add(standGroup);

    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rStand, 0],
      [L.rStand * 0.98, L.standBaseH * 0.28],
      [L.rStand * 0.88, L.standBaseH * 0.55],
      [L.rStand * 0.82, L.standBaseH],
      [0, L.standBaseH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStand));
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Central rubber cushion ring supporting the ball's south pole cleanly
    const cushionGeo = makeLatheProfile([
      [0, L.standBaseH * 0.82],
      [L.rBall * 0.34, L.standBaseH * 0.82],
      [L.rBall * 0.32, L.standBaseH + 0.016 * S],
      [L.rBall * 0.20, L.standBaseH + 0.010 * S],
      [0, L.standBaseH + 0.008 * S]
    ], 20);
    const cushionMesh = makeMesh('stand_center_cushion', cushionGeo, matPad);
    standGroup.add(cushionMesh);
    cushionGeo.dispose();

    // Brass trim collar around plinth waist
    const trimRingGeo = new THREE.TorusGeometry(L.rStand * 0.89, 0.0065 * S, 8, 28);
    const trimRing = makeMesh('stand_brass_collar', trimRingGeo, matHardware);
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.y = L.standBaseH * 0.54;
    standGroup.add(trimRing);
    trimRingGeo.dispose();

    // 3 Sculpted Cradle Prongs with Rubber Grip Pads & Brass Rivets
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.036 * S, 0.007 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const contactLatRad = (44 * Math.PI) / 180;
    const rContact = L.rBall * Math.sin(contactLatRad);
    const yContact = L.ballCenterY - L.rBall * Math.cos(contactLatRad);

    for (let pIdx = 0; pIdx < 3; pIdx++) {
      const ang = (pIdx * Math.PI * 2) / 3 + Math.PI / 3;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      const prongPts = [
        [cosA * L.rStand * 0.72, L.standBaseH * 0.55, sinA * L.rStand * 0.72],
        [cosA * (rContact + 0.026 * S), L.standBaseH + (yContact - L.standBaseH) * 0.52, sinA * (rContact + 0.026 * S)],
        [cosA * (rContact - 0.004 * S), yContact, sinA * (rContact - 0.004 * S)]
      ];
      const prongGeo = makeTaperedTube(prongPts, [0.017 * S, 0.014 * S, 0.012 * S], 12, 8, { profile: 'strap', aspect: 1.35 });
      const prongMesh = makeMesh(`stand_prong_${pIdx + 1}`, prongGeo, matStand);
      standGroup.add(prongMesh);
      prongGeo.dispose();

      const pad = makeMesh(`stand_prong_pad_${pIdx + 1}`, padGeo, matPad);
      pad.position.set(cosA * (rContact - 0.008 * S), yContact + 0.003 * S, sinA * (rContact - 0.008 * S));
      pad.lookAt(0, L.ballCenterY, 0);
      standGroup.add(pad);

      const rivet = makeMesh(`stand_prong_rivet_${pIdx + 1}`, rivetGeo, matHardware);
      rivet.position.set(cosA * (L.rStand * 0.78), L.standBaseH * 0.84, sinA * (L.rStand * 0.78));
      standGroup.add(rivet);
    }
    padGeo.dispose();
    rivetGeo.dispose();

    // Front brass nameplate on plinth (+Z)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const plaque = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matHardware));
    plaque.position.set(0, L.standBaseH * 0.44, L.rStand * 0.90);
    standGroup.add(plaque);
    plaqueGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall + L.panelPuffVal, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.ballCenterY, L.rBall + L.panelPuffVal], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(ballGroup, {
    name: 'col_soccer_ball',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_display_stand',
      type: 'box',
      parentNode: animGroup,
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