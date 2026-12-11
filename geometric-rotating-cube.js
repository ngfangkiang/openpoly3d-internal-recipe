// Asset: geometric_rotating_cube | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Multi-layered kinetic geometric cube with 6 recessed optical bays, inner counter-spinning core,
// optional multi-axis gimbal orbit rings, and magnetic levitation plinth with telemetry plaque.
export const meta = {
    id: 'geometric_rotating_cube',
    name: 'Geometric Rotating Cube',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'kinetic_sculpture'],
    sceneTags: ['abstract', 'geometric', 'cube', 'rotating', 'kinetic', 'showcase', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'prism_cobalt', options: ['prism_cobalt', 'obsidian_gold', 'aurora_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cubeSize: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Cobalt Cube', values: { colorway: 'prism_cobalt', accentColor: '', cubeSize: 0.56, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Floating Cube', values: { colorway: 'aurora_mint', accentColor: '', cubeSize: 0.44, orbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Gimbal', values: { colorway: 'obsidian_gold', accentColor: '', cubeSize: 0.72, orbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Kinetic Core', values: { colorway: 'prism_cobalt', accentColor: '#00E5FF', cubeSize: 0.56, orbitCount: 2, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Single-Ring Gold Cube', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', cubeSize: 0.64, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prism_torus_monolith', 'kinetic_gyro_sphere', 'hologram_data_pyramid', 'minimal_glass_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['prism_cobalt', 'obsidian_gold', 'aurora_mint'], 'prism_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cubeSize = clamp(options.cubeSize, 0.44, 0.72, 0.56);
    const orbitCount = clampInt(options.orbitCount, 0, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cubeSize, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        prism_cobalt: { body: '#DCE4EC', metal: '#2F6FD6', trim: '#28303D', plinth: '#232832', glass: '#8FD3F4', glow: '#00E5FF' },
        obsidian_gold: { body: '#343A46', metal: '#D4A24C', trim: '#1F232B', plinth: '#2A2520', glass: '#F5D6A7', glow: '#FF9E2C' },
        aurora_mint: { body: '#E6F4F0', metal: '#3B8C5A', trim: '#253336', plinth: '#232E32', glass: '#9DF0DA', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.prism_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cubeW = cubeSize * S;
    const cubeHalf = cubeW * 0.5;
    const plinthH = 0.16 * S;
    const hoverGap = 0.24 * S;
    const cubeCenterY = hasPedestal ? (plinthH + hoverGap + cubeHalf * 1.18) : 0;
    const rOrbitBase = cubeHalf * 1.48;
    const topExtent = orbitCount > 0 ? (rOrbitBase + orbitCount * 0.085 * S) : (cubeHalf * 1.32);

    const L = strictLayout({
        S,
        cubeW,
        cubeHalf,
        faceW: cubeW * 0.68,
        faceD: 0.044 * S,
        glassW: cubeW * 0.50,
        glassT: 0.008 * S,
        cornerW: cubeW * 0.22,
        railLen: cubeW * 0.62,
        railThick: cubeW * 0.075,
        plinthW: Math.max(0.76 * S, cubeW * 1.28),
        plinthH,
        plinthD: Math.max(0.68 * S, cubeW * 1.16),
        cubeCenterY,
        rOrbitBase,
        rCore: cubeW * 0.22,
        topY: cubeCenterY + topExtent
    });

    const matBody = makeMat('mat_cube_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.65, smoothness: roleProfile.smoothness
    });
    const matMetal = makeMat('mat_cube_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_cube_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matPlinth = makeMat('mat_cube_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cube_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cube_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.prism_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cube_body) matByName.mat_cube_body.color.set(p.body);
        if (matByName.mat_cube_metal) matByName.mat_cube_metal.color.set(p.metal);
        if (matByName.mat_cube_trim) matByName.mat_cube_trim.color.set(p.trim);
        if (matByName.mat_cube_plinth) matByName.mat_cube_plinth.color.set(p.plinth);
        if (matByName.mat_cube_glass) matByName.mat_cube_glass.color.set(p.glass);
        if (matByName.mat_cube_glow) {
            matByName.mat_cube_glow.color.set(g);
            setDayEmissive(matByName.mat_cube_glow, g, 0.40);
            setNightEmissive(matByName.mat_cube_glow, g, 1.55);
        }
    });

    let plinthGroup = null;
    if (hasPedestal) {
        plinthGroup = makeGroup('cube_plinth_group');
        animGroup.add(plinthGroup);

        const plinthBase = markNamedPart(makeMesh(
            'cube_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        plinthGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cube_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.38));
                plinthGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthCollar = markNamedPart(makeMesh(
            'cube_plinth_collar',
            makeRoundedBox(L.plinthW * 0.72, 0.038 * S, L.plinthD * 0.72, 0.018 * S, 2, 2.6),
            matTrim
        ));
        plinthCollar.position.set(0, L.plinthH + 0.010 * S, 0);
        plinthGroup.add(plinthCollar);

        const emitterRingGeo = new THREE.TorusGeometry(L.plinthW * 0.24, 0.018 * S, 8, 28);
        const emitterRing = markNamedPart(makeMesh('cube_plinth_emitter_ring', emitterRingGeo, matMetal));
        emitterRing.rotation.x = Math.PI * 0.5;
        emitterRing.position.set(0, L.plinthH + 0.030 * S, 0);
        plinthGroup.add(emitterRing);
        emitterRingGeo.dispose();

        const emitterCoreGeo = new THREE.CylinderGeometry(L.plinthW * 0.16, L.plinthW * 0.18, 0.020 * S, 16);
        const emitterCore = makeMesh('cube_plinth_emitter_core', emitterCoreGeo, matGlow, false);
        emitterCore.position.set(0, L.plinthH + 0.024 * S, 0);
        plinthGroup.add(emitterCore);
        emitterCoreGeo.dispose();

        const pylonGeo = makeRoundedBox(0.048 * S, 0.095 * S, 0.048 * S, 0.010 * S, 2, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const pylon = makeMesh(`cube_plinth_pylon_${i + 1}`, pylonGeo, matMetal);
            pylon.position.set(Math.cos(ang) * L.plinthW * 0.29, L.plinthH + 0.036 * S, Math.sin(ang) * L.plinthD * 0.29);
            pylon.rotation.y = -ang;
            pylon.rotation.z = 0.26;
            plinthGroup.add(pylon);
        }
        pylonGeo.dispose();

        const rearVent = makeMesh(
            'cube_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.54, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S, { face: '-z' }),
            matTrim
        );
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
        plinthGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'cube_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.096 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], plinthGroup);

        const matPlaque = makeCanvasDecal('mat_cube_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('KINETIC CUBE // 01', 36, 72, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('SPIN 16 RPM  |  AXIS YXZ', 36, 122, w - 72);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('cube_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeCenterY, 0], {
        role: 'energy_core',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.75 }
    }));

    const cubeTiltOffset = makeOffsetGroup(corePivot, 'cube_tilt_offset', { rot: [0.42, 0.58, 0.24], pos: [0, 0, 0] });

    const outerChassis = markNamedPart(makeMesh(
        'cube_outer_chassis',
        makeRoundedBox(L.cubeW, L.cubeW, L.cubeW, L.cubeW * 0.11, 3, 2.6),
        matBody
    ));
    outerChassis.userData.allowFloat = true;
    cubeTiltOffset.add(outerChassis);

    const faceDefs = [
        { tag: 'front', face: '+z', dims: [L.faceW, L.faceW, L.faceD], pos: [0, 0, L.cubeHalf + 0.008 * S], gDims: [L.glassW, L.glassW, L.glassT], gPos: [0, 0, L.cubeHalf + 0.018 * S] },
        { tag: 'back', face: '-z', dims: [L.faceW, L.faceW, L.faceD], pos: [0, 0, -(L.cubeHalf + 0.008 * S)], gDims: [L.glassW, L.glassW, L.glassT], gPos: [0, 0, -(L.cubeHalf + 0.018 * S)] },
        { tag: 'left', face: '+x', dims: [L.faceD, L.faceW, L.faceW], pos: [L.cubeHalf + 0.008 * S, 0, 0], gDims: [L.glassT, L.glassW, L.glassW], gPos: [L.cubeHalf + 0.018 * S, 0, 0] },
        { tag: 'right', face: '-x', dims: [L.faceD, L.faceW, L.faceW], pos: [-(L.cubeHalf + 0.008 * S), 0, 0], gDims: [L.glassT, L.glassW, L.glassW], gPos: [-(L.cubeHalf + 0.018 * S), 0, 0] },
        { tag: 'top', face: '+y', dims: [L.faceW, L.faceD, L.faceW], pos: [0, L.cubeHalf + 0.008 * S, 0], gDims: [L.glassW, L.glassT, L.glassW], gPos: [0, L.cubeHalf + 0.018 * S, 0] },
        { tag: 'bottom', face: '-y', dims: [L.faceW, L.faceD, L.faceW], pos: [0, -(L.cubeHalf + 0.008 * S), 0], gDims: [L.glassW, L.glassT, L.glassW], gPos: [0, -(L.cubeHalf + 0.018 * S), 0] }
    ];

    const matGlyphDecal = makeCanvasDecal('mat_cube_glyph_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.28, h * 0.28, w * 0.44, h * 0.44);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    for (const fd of faceDefs) {
        const bay = makeMesh(
            `cube_face_bay_${fd.tag}`,
            makeRecessedPanel(fd.dims[0], fd.dims[1], fd.dims[2], L.faceW * 0.12, L.faceD * 0.50, 0.007 * S, { face: fd.face }),
            matTrim
        );
        bay.position.set(fd.pos[0], fd.pos[1], fd.pos[2]);
        bay.userData.allowFloat = true;
        cubeTiltOffset.add(bay);

        const glass = makeMesh(
            `cube_face_glass_${fd.tag}`,
            makeRoundedBox(fd.gDims[0], fd.gDims[1], fd.gDims[2], 0.004 * S, 1, 2.4),
            matGlass,
            false
        );
        glass.position.set(fd.gPos[0], fd.gPos[1], fd.gPos[2]);
        glass.userData.allowFloat = true;
        cubeTiltOffset.add(glass);

        if (fd.tag === 'front' || fd.tag === 'back') {
            const decal = mountSurfaceDecal(
                `cube_face_glyph_${fd.tag}`,
                glass,
                matGlyphDecal,
                [L.glassW * 0.72, L.glassW * 0.72],
                { face: fd.face, shape: 'circle', surfaceOffset: 0.0045 * S, parent: cubeTiltOffset }
            );
            if (decal) decal.userData.allowFloat = true;
        }
    }

    const cornerGeo = makeRoundedBox(L.cornerW, L.cornerW, L.cornerW, L.cornerW * 0.24, 2, 2.5);
    const cornerOff = L.cubeHalf - L.cornerW * 0.36;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cap = makeMesh(
                    `cube_corner_cap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`,
                    cornerGeo,
                    matMetal
                );
                cap.position.set(sx * cornerOff, sy * cornerOff, sz * cornerOff);
                cap.userData.allowFloat = true;
                cubeTiltOffset.add(cap);
            }
        }
    }
    cornerGeo.dispose();

    const railEdgeOff = L.cubeHalf - L.railThick * 0.22;
    const railXGeo = makeRoundedBox(L.railLen, L.railThick, L.railThick, L.railThick * 0.28, 2, 2.4);
    const railYGeo = makeRoundedBox(L.railThick, L.railLen, L.railThick, L.railThick * 0.28, 2, 2.4);
    const railZGeo = makeRoundedBox(L.railThick, L.railThick, L.railLen, L.railThick * 0.28, 2, 2.4);
    for (const a of [-1, 1]) {
        for (const b of [-1, 1]) {
            const rx = makeMesh(`cube_edge_rail_x_${a > 0 ? 't' : 'b'}_${b > 0 ? 'f' : 'k'}`, railXGeo, matMetal);
            rx.position.set(0, a * railEdgeOff, b * railEdgeOff);
            rx.userData.allowFloat = true;
            cubeTiltOffset.add(rx);

            const ry = makeMesh(`cube_edge_rail_y_${a > 0 ? 'l' : 'r'}_${b > 0 ? 'f' : 'k'}`, railYGeo, matMetal);
            ry.position.set(a * railEdgeOff, 0, b * railEdgeOff);
            ry.userData.allowFloat = true;
            cubeTiltOffset.add(ry);

            const rz = makeMesh(`cube_edge_rail_z_${a > 0 ? 'l' : 'r'}_${b > 0 ? 't' : 'b'}`, railZGeo, matMetal);
            rz.position.set(a * railEdgeOff, b * railEdgeOff, 0);
            rz.userData.allowFloat = true;
            cubeTiltOffset.add(rz);
        }
    }
    railXGeo.dispose();
    railYGeo.dispose();
    railZGeo.dispose();

    const innerCorePivot = markNamedPart(mountPivotAtLocal('inner_core_pivot', cubeTiltOffset, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystal = markNamedPart(makeMesh(
        'cube_inner_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    ));
    coreCrystal.userData.allowFloat = true;
    innerCorePivot.add(coreCrystal);

    const innerGyroGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.012 * S, 6, 20);
    const innerGyroA = makeMesh('cube_inner_gyro_a', innerGyroGeo, matMetal, false);
    innerGyroA.rotation.set(0.6, 0, 0.4);
    innerGyroA.userData.allowFloat = true;
    const innerGyroB = makeMesh('cube_inner_gyro_b', innerGyroGeo, matMetal, false);
    innerGyroB.rotation.set(-0.6, Math.PI * 0.5, -0.4);
    innerGyroB.userData.allowFloat = true;
    innerCorePivot.add(innerGyroA, innerGyroB);
    innerGyroGeo.dispose();

    const orbitConfigs = [
        { tilt: [0.48, 0, 0.28], axis: 'y', rpm: 14 },
        { tilt: [-0.56, 0.34, -0.44], axis: 'x', rpm: -18 },
        { tilt: [0.22, -0.48, 0.80], axis: 'z', rpm: 22 }
    ];

    for (let i = 0; i < orbitCount; i++) {
        const cfg = orbitConfigs[i];
        const rOrbit = L.rOrbitBase + i * 0.085 * S;
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${i + 1}_pivot`, animGroup, [0, L.cubeCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: [cfg.axis],
            idleMotion: { spinRpm: cfg.rpm, spinAxis: cfg.axis, bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${i + 1}_tilt_offset`, { rot: cfg.tilt, pos: [0, 0, 0] });

        const torusGeo = new THREE.TorusGeometry(rOrbit, 0.016 * S, 8, 28);
        const torusMesh = makeMesh(`cube_orbit_ring_${i + 1}`, torusGeo, i % 2 === 0 ? matMetal : matBody);
        torusMesh.userData.allowFloat = true;
        ringOffset.add(torusMesh);
        torusGeo.dispose();

        const claspGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(`cube_orbit_${i + 1}_clasp_${sgn > 0 ? 'a' : 'b'}`, claspGeo, matTrim);
            clasp.position.set(sgn * rOrbit, 0, 0);
            clasp.userData.allowFloat = true;
            ringOffset.add(clasp);
        }
        claspGeo.dispose();

        const satNode = makeMesh(
            `cube_orbit_${i + 1}_node`,
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
            matGlow,
            false
        );
        satNode.position.set(0, rOrbit, 0);
        satNode.userData.allowFloat = true;
        ringOffset.add(satNode);
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    if (plinthGroup) {
        addAutoCollider(plinthGroup, { name: 'col_cube_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(corePivot, { name: 'col_cube_core', type: 'box', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}