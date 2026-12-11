// Asset: mars_outpost_airlock_bulkhead | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | 2.000m Grid-Locked Mars Pressurized Airlock
export const meta = {
    id: 'mars_outpost_airlock_bulkhead',
    name: 'Mars Outpost Airlock Bulkhead',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_airlock', 'tiling_wall', 'pressurized_bulkhead'],
    sceneTags: ['mars', 'outpost', 'airlock', 'bulkhead', 'scifi', 'modular', 'colony', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ares_ceramic', options: ['ares_ceramic', 'regolith_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasExternalConduits: { type: 'boolean', group: 'structure', default: true },
        hasStatusBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ares Ceramic Airlock',
            values: { colorway: 'ares_ceramic', accentColor: '', wallHeight: 3.0, hasExternalConduits: true, hasStatusBeacon: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Bulkhead',
            values: { colorway: 'ares_ceramic', accentColor: '', wallHeight: 2.6, hasExternalConduits: false, hasStatusBeacon: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Regolith Airlock',
            values: { colorway: 'regolith_ochre', accentColor: '', wallHeight: 3.4, hasExternalConduits: true, hasStatusBeacon: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Orbital Night Alert',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', wallHeight: 3.0, hasExternalConduits: false, hasStatusBeacon: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre Conduit Bay',
            values: { colorway: 'regolith_ochre', accentColor: '#00E5FF', wallHeight: 3.2, hasExternalConduits: true, hasStatusBeacon: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'mars_outpost_corridor_wall',
        'mars_outpost_observation_window',
        'mars_habitat_cargo_crate',
        'mars_eva_suit_locker'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ares_ceramic', 'regolith_ochre', 'orbital_slate'], 'ares_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasExternalConduits = options.hasExternalConduits !== undefined ? Boolean(options.hasExternalConduits) : true;
    const hasStatusBeacon = options.hasStatusBeacon !== undefined ? Boolean(options.hasStatusBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasExternalConduits, hasStatusBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ares_ceramic: {
            hull: '#DCD8CE',
            trim: '#434B56',
            dado: '#343A44',
            door: '#C9C4B8',
            steel: '#8A95A2',
            rubber: '#252930',
            accent: '#E86A28',
            emissive: '#00E5FF',
            glass: '#8FD3F4'
        },
        regolith_ochre: {
            hull: '#BA714E',
            trim: '#3D4047',
            dado: '#2E3138',
            door: '#A86242',
            steel: '#7B848E',
            rubber: '#23262B',
            accent: '#E8B228',
            emissive: '#FF9E2C',
            glass: '#8FD3F4'
        },
        orbital_slate: {
            hull: '#505A68',
            trim: '#8E98A6',
            dado: '#2E343E',
            door: '#424B58',
            steel: '#B2BECB',
            rubber: '#1F2329',
            accent: '#C93B4B',
            emissive: '#00E5FF',
            glass: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ares_ceramic;
    const glowHex = resolveHex(accentColor, pal.emissive);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.40,
        corniceH: 0.24,
        doorW: 1.12,
        doorH: 2.02,
        doorThick: 0.088,
        thresholdH: 0.075,
        rPorthole: 0.20,
        rWheel: 0.135,
        rPipe: 0.028,
        hasExternalConduits,
        hasStatusBeacon,
        openAmount
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.72, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.18,
        aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_airlock_dado', 'stone_mineral', {
        color: pal.dado, roughness: 0.86, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_airlock_door', 'primary_surface', {
        color: pal.door, roughness: 0.64, metalness: 0.10,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.4
    });
    const matSteel = makeMat('mat_airlock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.25
    });
    const matRubber = makeMat('mat_airlock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matAccent = makeMat('mat_airlock_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.12
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('decal_airlock_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        const stripeY = h - 62;
        ctx.save();
        ctx.beginPath();
        ctx.rect(24, stripeY, w - 48, 34);
        ctx.clip();
        ctx.fillStyle = '#E8A228';
        ctx.fillRect(24, stripeY, w - 48, 34);
        ctx.fillStyle = '#20242B';
        for (let sx = -40; sx < w + 40; sx += 38) {
            ctx.beginPath();
            ctx.moveTo(sx, stripeY + 34);
            ctx.lineTo(sx + 18, stripeY + 34);
            ctx.lineTo(sx + 34, stripeY);
            ctx.lineTo(sx + 16, stripeY);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#EEF3F7';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('AIRLOCK 04', w * 0.5, 88, w - 64);
        ctx.fillStyle = '#A8B6C4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MARS HAB-B // PRESSURIZED', w * 0.5, 134, w - 64);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    const matConsoleDecal = makeCanvasDecal('decal_console_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SEAL: NOMINAL', 24, 52, w - 48);
        ctx.fillStyle = '#56D364';
        ctx.fillRect(24, 72, w - 48, 22);
        ctx.fillStyle = '#9ADBF0';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('O2  101.3 kPa', 24, 132, w - 48);
        ctx.fillText('EXT   0.6 kPa', 24, 166, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('CYCLE READY', 24, 214, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: true, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#ECE9E0';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#D94336';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#20242A';
        ctx.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.65, cy + Math.sin(ang) * rad * 0.65);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * rad * 0.68, cy + Math.sin(-0.65) * rad * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#20242A';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('kPa', cx, cy + rad * 0.56, rad);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ares_ceramic;
        const gHex = rHex(applied.accentColor, p.emissive);
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_dado) matByName.mat_airlock_dado.color.set(p.dado);
        if (matByName.mat_airlock_door) matByName.mat_airlock_door.color.set(p.door);
        if (matByName.mat_airlock_steel) matByName.mat_airlock_steel.color.set(p.steel);
        if (matByName.mat_airlock_accent) matByName.mat_airlock_accent.color.set(aHex);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(gHex);
            setDayEmissive(matByName.mat_airlock_glow, gHex, 0.35);
            setNightEmissive(matByName.mat_airlock_glow, gHex, 1.65);
        }
        if (matByName.decal_console_screen) {
            setDayEmissive(matByName.decal_console_screen, gHex, 0.32);
            setNightEmissive(matByName.decal_console_screen, gHex, 1.25);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const bodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, bodyH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoW = sidePierW - 0.008;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.044, 0.014, 1, smooth);
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, smooth));
    const ribGeo = makeRoundedBox(0.064, bodyH - L.dadoH - 0.14, 0.032, 0.010, 1, smooth);
    const backPlateGeo = makeRecessedPanel(sidePierW - 0.12, 0.72, 0.032, 0.04, 0.018, 0.006, { face: '-z' });

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matHull));
        pier.position.set(pierX, bodyH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matDado);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const frame = makeMesh(`wall_frame_${tag}`, frameGeo, matTrim);
        frame.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(frame);

        const ribFront = makeMesh(`wall_rib_front_${tag}`, ribGeo, matTrim);
        ribFront.position.set(sgn * 0.91, L.dadoH + (bodyH - L.dadoH - 0.14) * 0.5 + 0.06, L.wallD * 0.5 + 0.012);
        animGroup.add(ribFront);

        const ribBack = makeMesh(`wall_rib_back_${tag}`, ribGeo, matTrim);
        ribBack.position.set(sgn * 0.91, L.dadoH + (bodyH - L.dadoH - 0.14) * 0.5 + 0.06, -L.wallD * 0.5 - 0.012);
        animGroup.add(ribBack);

        const backPlate = makeMesh(`back_service_plate_${tag}`, backPlateGeo, matTrim);
        backPlate.position.set(sgn * 0.74, 1.38, -L.wallD * 0.5 - 0.012);
        animGroup.add(backPlate);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    frameGeo.dispose();
    ribGeo.dispose();
    backPlateGeo.dispose();

    const headerH = bodyH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const roofHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.032, 0.24, 0.010, 1, smooth));
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const hatch = makeMesh(`roof_hatch_${tag}`, roofHatchGeo, matSteel);
        hatch.position.set(sgn * 0.52, L.wallH + 0.008, 0);
        animGroup.add(hatch);
    }
    roofHatchGeo.dispose();

    const lintelPts = [
        [-L.doorW * 0.5 - 0.11, 0.14],
        [L.doorW * 0.5 + 0.11, 0.14],
        [L.doorW * 0.5 + 0.11, -0.02],
        [L.doorW * 0.5 - 0.06, -0.14],
        [-L.doorW * 0.5 + 0.06, -0.14],
        [-L.doorW * 0.5 - 0.11, -0.02]
    ];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, L.wallD + 0.068, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    const lintel = markNamedPart(makeMesh('airlock_lintel', lintelGeo, matTrim));
    lintel.position.set(0, L.doorH + 0.05, 0);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const threshold = markNamedPart(makeMesh('airlock_threshold', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.08, L.thresholdH, L.wallD + 0.076, 0.010, 1, smooth)), matSteel));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const gasket = makeMesh('airlock_gasket', makeRecessedPanel(L.doorW + 0.02, L.doorH - L.thresholdH + 0.02, 0.044, 0.055, 0.036, 0.006, { omitBack: true }), matRubber);
    gasket.position.set(0, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, L.wallD * 0.5 - 0.008);
    gasket.userData.aoOccluder = false;
    animGroup.add(gasket);

    const vestibule = markNamedPart(makeMesh('airlock_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH - L.thresholdH, 0.26, 0.065, 0.22, 0.010), matTrim));
    vestibule.position.set(0, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const leafW = L.doorW - 0.08;
    const leafH = L.doorH - L.thresholdH - 0.05;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, L.thresholdH, L.wallD * 0.5 - 0.02], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const cCham = 0.13;
    const doorPts = [
        [cCham, 0],
        [leafW - cCham, 0],
        [leafW, cCham],
        [leafW, leafH - cCham],
        [leafW - cCham, leafH],
        [cCham, leafH],
        [0, leafH - cCham],
        [0, cCham]
    ];
    const doorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorPts, L.doorThick, 0.014, { axis: 'z', cornerRadius: 0.014 }));
    const doorLeaf = markNamedPart(makeMesh('airlock_door_leaf', doorGeo, matDoor));
    doorLeaf.position.set(0, 0, L.doorThick * 0.5 - 0.01);
    doorOff.add(doorLeaf);
    doorGeo.dispose();

    const recessFront = makeMesh('door_recess_front', makeRecessedPanel(leafW - 0.20, 0.58, 0.030, 0.048, 0.016, 0.008), matAccent);
    recessFront.position.set(leafW * 0.5, 0.44, L.doorThick - 0.004);
    doorOff.add(recessFront);

    const recessBack = makeMesh('door_recess_back', makeRecessedPanel(leafW - 0.22, leafH - 0.34, 0.028, 0.055, 0.016, 0.008, { face: '-z' }), matTrim);
    recessBack.position.set(leafW * 0.5, leafH * 0.5, -0.012);
    doorOff.add(recessBack);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.19, 0.092, 0.016, 1, smooth));
    for (const [hy, tag] of [[0.34, 'bot'], [leafH - 0.34, 'top']]) {
        const hinge = makeMesh(`door_hinge_${tag}`, hingeGeo, matSteel);
        hinge.position.set(0.012, hy, L.doorThick * 0.5 + 0.004);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    const portholeY = leafH * 0.69;
    const portholeX = leafW * 0.5;
    const bezelProfile = [
        [L.rPorthole * 0.74, 0],
        [L.rPorthole * 1.06, 0],
        [L.rPorthole * 1.06, 0.022],
        [L.rPorthole * 0.94, 0.036],
        [L.rPorthole * 0.74, 0.032],
        [L.rPorthole * 0.74, 0]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 16);
    const bezelFront = markNamedPart(makeMesh('door_porthole_bezel_f', bezelGeo, matSteel));
    bezelFront.rotation.x = Math.PI * 0.5;
    bezelFront.position.set(portholeX, portholeY, L.doorThick - 0.014);
    doorOff.add(bezelFront);

    const bezelBack = makeMesh('door_porthole_bezel_b', bezelGeo, matSteel);
    bezelBack.rotation.x = -Math.PI * 0.5;
    bezelBack.position.set(portholeX, portholeY, -0.002);
    doorOff.add(bezelBack);
    bezelGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rPorthole * 0.76, L.rPorthole * 0.76, L.doorThick + 0.024, 16);
    const portholeGlass = makeMesh('door_porthole_glass', glassGeo, matGlass, false);
    portholeGlass.rotation.x = Math.PI * 0.5;
    portholeGlass.position.set(portholeX, portholeY, L.doorThick * 0.5 - 0.008);
    doorOff.add(portholeGlass);
    glassGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.026, 6);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
        const bolt = makeMesh(`door_porthole_bolt_${bi + 1}`, boltGeo, matTrim);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(portholeX + Math.cos(ang) * L.rPorthole * 0.92, portholeY + Math.sin(ang) * L.rPorthole * 0.92, L.doorThick + 0.014);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    const wheelPivot = markNamedPart(mountPivotAtLocal('lock_wheel_pivot', doorOff, [leafW * 0.74, leafH * 0.44, L.doorThick + 0.048], {
        role: 'lock_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, -openAmount * Math.PI * 0.75] });

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.019, 8, 16);
    const wheelRim = makeMesh('lock_wheel_rim', wheelRimGeo, matAccent);
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    const hubProfile = [[0, -0.056], [0.036, -0.056], [0.042, 0.012], [0.028, 0.026], [0, 0.026]];
    const hubGeo = makeLatheProfile(hubProfile, 12);
    const wheelHub = makeMesh('lock_wheel_hub', hubGeo, matSteel);
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelOff.add(wheelHub);
    hubGeo.dispose();

    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5;
        makeStrutBetween(
            `lock_wheel_spoke_${si + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0],
            [0.014, 0.012],
            matSteel,
            { embedA: 0.010, embedB: 0.010, radialSeg: 6, parent: wheelOff }
        );
    }

    mountSurfaceDecal('airlock_door_stencil', doorLeaf, matStencilDecal, [leafW * 0.68, 0.34], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [0, -0.50],
        parent: doorOff
    });

    if (L.hasExternalConduits) {
        for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
            const px = sgn * 0.80;
            const pz = L.wallD * 0.5 + 0.034;
            const pipePts = [
                [px, L.dadoH - 0.04, pz - 0.03],
                [px, L.dadoH + 0.05, pz],
                [px, bodyH - 0.10, pz],
                [px, bodyH - 0.02, pz - 0.03]
            ];
            const pipeGeo = makeTaperedTube(pipePts, [L.rPipe, L.rPipe, L.rPipe, L.rPipe], 14, 8, { capEnds: true });
            const pipe = markNamedPart(makeMesh(`conduit_pipe_${tag}`, pipeGeo, matSteel));
            animGroup.add(pipe);
            pipeGeo.dispose();

            const collarGeo = makeRoundedBox(0.092, 0.046, 0.068, 0.008, 1, smooth);
            for (const [ci, cy] of [[1, 0.85], [2, 1.78]]) {
                const collar = makeMesh(`conduit_collar_${tag}_${ci}`, collarGeo, matAccent);
                collar.position.set(px, cy, pz - 0.012);
                animGroup.add(collar);
            }
            collarGeo.dispose();
        }

        const ventHood = markNamedPart(makeMesh('upper_vent_hood_f', makeRecessedPanel(0.76, 0.28, 0.088, 0.045, 0.052, 0.010), matTrim));
        ventHood.position.set(0, L.doorH + headerH * 0.58, L.wallD * 0.5 + 0.032);
        animGroup.add(ventHood);

        const ventHoodBack = makeMesh('upper_vent_hood_b', makeRecessedPanel(0.76, 0.28, 0.072, 0.045, 0.044, 0.010, { face: '-z' }), matTrim);
        ventHoodBack.position.set(0, L.doorH + headerH * 0.58, -L.wallD * 0.5 - 0.026);
        animGroup.add(ventHoodBack);

        const backJunc = markNamedPart(makeMesh('rear_junction_box', makeRoundedBox(0.28, 0.34, 0.09, 0.014, 1, smooth), matSteel));
        backJunc.position.set(-0.74, 0.88, -L.wallD * 0.5 - 0.038);
        animGroup.add(backJunc);

        const rearCablePts = [
            [-0.74, 1.04, -L.wallD * 0.5 - 0.04],
            [-0.74, 1.48, -L.wallD * 0.5 - 0.06],
            [-0.74, 2.15, -L.wallD * 0.5 - 0.05],
            [-0.74, bodyH - 0.04, -L.wallD * 0.5 - 0.02]
        ];
        const rearCableGeo = makeTaperedTube(rearCablePts, 0.020, 12, 8, { capEnds: true });
        const rearCable = makeMesh('rear_power_cable', rearCableGeo, matRubber);
        animGroup.add(rearCable);
        rearCableGeo.dispose();
    }

    if (L.hasStatusBeacon) {
        const beaconBase = markNamedPart(makeMesh('beacon_housing', makeRoundedBox(0.26, 0.11, 0.14, 0.014, 1, smooth), matTrim));
        beaconBase.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.088);
        animGroup.add(beaconBase);

        const beaconLens = makeMesh('beacon_lens', makeRoundedBox(0.18, 0.064, 0.08, 0.016, 1, smooth), matEmissive, false);
        beaconLens.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.142);
        animGroup.add(beaconLens);

        const stripGeo = makeRoundedBox(0.22, 0.028, 0.024, 0.006, 1, smooth);
        for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
            const strip = makeMesh(`lintel_status_strip_${tag}`, stripGeo, matEmissive, false);
            strip.position.set(sgn * 0.42, L.doorH + 0.06, L.wallD * 0.5 + 0.038);
            animGroup.add(strip);
        }
        stripGeo.dispose();

        const consoleBox = markNamedPart(makeMesh('airlock_keypad_console', makeRecessedPanel(0.24, 0.34, 0.072, 0.024, 0.018, 0.008), matTrim));
        consoleBox.position.set(0.74, 1.32, L.wallD * 0.5 + 0.028);
        animGroup.add(consoleBox);

        mountSurfaceDecal('console_telemetry_screen', consoleBox, matConsoleDecal, [0.18, 0.18], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.018,
            surfaceOffset: 0.004,
            offsetUV: [0, 0.05],
            parent: animGroup
        });

        const gaugeBodyProfile = [[0, 0], [0.068, 0], [0.068, 0.032], [0.060, 0.038], [0, 0.038]];
        const gaugeGeo = makeLatheProfile(gaugeBodyProfile, 14);
        const gaugeMesh = makeMesh('pressure_gauge_bezel', gaugeGeo, matSteel);
        gaugeMesh.rotation.x = Math.PI * 0.5;
        gaugeMesh.position.set(-0.74, 1.46, L.wallD * 0.5 - 0.002);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [0.106, 0.106], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.004,
            parent: animGroup
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.74, 1.72, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.thresholdH + 0.02, -0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_airlock_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}