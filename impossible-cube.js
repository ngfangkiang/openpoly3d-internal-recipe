// Asset: impossible_cube | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural corner-balanced Escher/Penrose Impossible Cube on a museum plinth with stepped paradox interlocks, optional gyroscopic rings, and levitating prism core.

export const meta = {
    id: 'impossible_cube',
    name: 'Impossible Cube Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_sculpture', 'optical_illusion'],
    sceneTags: ['abstract', 'impossible', 'cube', 'escher', 'penrose', 'sculpture', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'alabaster_cobalt', 'cyber_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamThickness: { type: 'number', group: 'proportion', default: 0.10, min: 0.075, max: 0.135, step: 0.01 },
        orbitRingCount: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasCorePrism: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Gold Paradox', values: { colorway: 'obsidian_gold', accentColor: '', beamThickness: 0.10, orbitRingCount: 1, hasCorePrism: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Alabaster Frame', values: { colorway: 'alabaster_cobalt', accentColor: '', beamThickness: 0.075, orbitRingCount: 0, hasCorePrism: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Dual-Gyro Monument', values: { colorway: 'obsidian_gold', accentColor: '', beamThickness: 0.135, orbitRingCount: 2, hasCorePrism: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cyber Jade', values: { colorway: 'cyber_jade', accentColor: '#00E5FF', beamThickness: 0.10, orbitRingCount: 2, hasCorePrism: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Prism Gallery Piece', values: { colorway: 'alabaster_cobalt', accentColor: '#FF9E2C', beamThickness: 0.12, orbitRingCount: 0, hasCorePrism: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['penrose_triangle', 'mobius_ribbon_sculpture', 'klein_bottle_vessel', 'tesseract_hypercube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeOffsetGroup, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'alabaster_cobalt', 'cyber_jade'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamThickness = clamp(options.beamThickness, 0.075, 0.135, 0.10);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 1);
    const hasCorePrism = options.hasCorePrism !== undefined ? Boolean(options.hasCorePrism) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beamThickness, orbitRingCount, hasCorePrism, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: { primary: '#2B303A', metal: '#D4A24C', plinth: '#1E222A', glass: '#AEE4FF', glow: '#FF9E2C' },
        alabaster_cobalt: { primary: '#ECEEF2', metal: '#2F6FD6', plinth: '#262C36', glass: '#8FD3F4', glow: '#00E5FF' },
        cyber_jade: { primary: '#1F3034', metal: '#3B8C5A', plinth: '#182024', glass: '#7CE8D8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const SQRT3 = Math.sqrt(3);
    const plinthBaseH = 0.095 * S;
    const plinthTierH = 0.052 * S;
    const plinthTopY = plinthBaseH + plinthTierH;
    const cubeHalf = 0.235 * S;
    const beamW = beamThickness * S;
    const cornerSize = beamW * 1.18;
    const spindleH = 0.145 * S;
    const cubeY = plinthTopY + spindleH + cubeHalf * SQRT3;
    const topY = cubeY + cubeHalf * SQRT3 + cornerSize * 0.65;

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthD: 0.68 * S,
        plinthBaseH,
        plinthTierW: 0.54 * S,
        plinthTierD: 0.54 * S,
        plinthTierH,
        plinthTopY,
        spindleH,
        rSpindle: 0.036 * S,
        cubeHalf,
        beamW,
        cornerSize,
        beamLen: Math.max(0.08 * S, cubeHalf * 2 - cornerSize * 0.66),
        cubeY,
        topY,
        rCore: 0.105 * S,
        rRing1: 0.485 * S,
        rRing2: 0.555 * S,
        rNode: 0.022 * S
    });

    const matPrimary = makeMat('mat_cube_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.58
    });
    const matMetal = makeMat('mat_cube_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_cube_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cube_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_cube_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cube_primary) matByName.mat_cube_primary.color.set(p.primary);
        if (matByName.mat_cube_metal) matByName.mat_cube_metal.color.set(p.metal);
        if (matByName.mat_cube_plinth) matByName.mat_cube_plinth.color.set(p.plinth);
        if (matByName.mat_cube_glass) matByName.mat_cube_glass.color.set(p.glass);
        if (matByName.mat_cube_glow) {
            matByName.mat_cube_glow.color.set(g);
            setDayEmissive(matByName.mat_cube_glow, g, 0.35);
            setNightEmissive(matByName.mat_cube_glow, g, 1.50);
        }
    });

    // ---- 1. Stepped Museum Plinth & Front/Rear Hardware ----
    const plinthBase = markNamedPart(makeMesh(
        'cube_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier = markNamedPart(makeMesh(
        'cube_plinth_tier',
        makeRoundedBox(L.plinthTierW, L.plinthTierH + 0.012 * S, L.plinthTierD, 0.020 * S, 3, roleProfile.smoothness),
        matPrimary
    ));
    plinthTier.position.set(0, L.plinthBaseH + L.plinthTierH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthTier);

    const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`cube_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'cube_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_cube_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Hexagonal Penrose emblem on left
        ctx2d.save();
        ctx2d.translate(64, h * 0.5);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = Math.cos(a) * 32;
            const py = Math.sin(a) * 32;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.restore();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IMPOSSIBLE CUBE', 118, h * 0.38, w - 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('PARADOX EDITION · 01', 118, h * 0.68, w - 140);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('cube_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'cube_plinth_rear_bay',
        makeRecessedPanel(0.30 * S, 0.058 * S, 0.032 * S, 0.014 * S, 0.016 * S, 0.005 * S),
        matMetal
    );
    rearPlate.rotation.y = Math.PI;
    mountOnBounds(rearPlate, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

    // ---- 2. Gallery Spindle & Sculpted Pedestal Collar ----
    const spindleCollarBot = markNamedPart(makeMesh(
        'cube_spindle_collar_bot',
        makeRoundedBox(0.20 * S, 0.032 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    spindleCollarBot.position.set(0, L.plinthTopY + 0.010 * S, 0);
    animGroup.add(spindleCollarBot);

    const spindleShaft = markNamedPart(makeMesh(
        'cube_spindle_shaft',
        new THREE.CylinderGeometry(L.rSpindle * 0.85, L.rSpindle * 1.15, L.spindleH + 0.035 * S, 16),
        matMetal
    ));
    spindleShaft.position.set(0, L.plinthTopY + L.spindleH * 0.5 + 0.005 * S, 0);
    animGroup.add(spindleShaft);

    const spindleRing = makeMesh(
        'cube_spindle_glow_ring',
        new THREE.TorusGeometry(L.rSpindle * 1.28, 0.009 * S, 8, 24),
        matGlow,
        false
    );
    spindleRing.rotation.x = Math.PI * 0.5;
    spindleRing.position.set(0, L.plinthTopY + 0.034 * S, 0);
    animGroup.add(spindleRing);

    const finGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.075 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const fin = makeMesh(`cube_spindle_fin_${i + 1}`, finGeo, matPlinth);
        fin.position.set(Math.cos(ang) * 0.052 * S, L.plinthTopY + 0.048 * S, Math.sin(ang) * 0.052 * S);
        fin.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 3. Corner-Balanced Impossible Cube Assembly ----
    const cubePivot = markNamedPart(mountPivotAtLocal('cube_pivot', animGroup, [0, L.cubeY, 0], {
        role: 'showcase_hero',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    // Exact vertex-on-Y-axis balance: maps (-h,-h,-h) to (0, -h*sqrt(3), 0) and (+h,+h,+h) to (0, +h*sqrt(3), 0)
    const cubePose = makeOffsetGroup(cubePivot, 'cube_pose_offset', {
        rot: [-Math.atan(1 / Math.SQRT2), 0, Math.PI * 0.25]
    });

    // 8 Sculpted G2 Corner Miters + Metallic Outer Caps
    const cornerGeo = makeRoundedBox(L.cornerSize, L.cornerSize, L.cornerSize, L.beamW * 0.16, 3, roleProfile.smoothness);
    const capGeo = makeRoundedBox(L.cornerSize * 0.62, L.cornerSize * 0.62, L.cornerSize * 0.62, L.beamW * 0.10, 2, roleProfile.smoothness);
    const capShift = L.cornerSize * 0.24;

    let cornerIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cornerIdx++;
                const cx = sx * L.cubeHalf;
                const cy = sy * L.cubeHalf;
                const cz = sz * L.cubeHalf;
                const miter = makeMesh(`cube_corner_miter_${cornerIdx}`, cornerGeo, matPrimary);
                miter.position.set(cx, cy, cz);
                cubePose.add(miter);

                const cap = makeMesh(`cube_corner_cap_${cornerIdx}`, capGeo, matMetal);
                cap.position.set(cx + sx * capShift, cy + sy * capShift, cz + sz * capShift);
                cubePose.add(cap);
            }
        }
    }
    cornerGeo.dispose();
    capGeo.dispose();

    // 12 Chamfered Impossible-Cube Beams + Recessed Inner Light-Guide Channels
    const beamXGeo = makeRoundedBox(L.beamLen, L.beamW, L.beamW, L.beamW * 0.18, 2, roleProfile.smoothness);
    const beamYGeo = makeRoundedBox(L.beamW, L.beamLen, L.beamW, L.beamW * 0.18, 2, roleProfile.smoothness);
    const beamZGeo = makeRoundedBox(L.beamW, L.beamW, L.beamLen, L.beamW * 0.18, 2, roleProfile.smoothness);
    const stripXGeo = makeRoundedBox(L.beamLen * 0.86, L.beamW * 0.22, 0.012 * S, 0.003 * S, 2, 2.2);
    const stripYGeo = makeRoundedBox(0.012 * S, L.beamLen * 0.86, L.beamW * 0.22, 0.003 * S, 2, 2.2);
    const stripZGeo = makeRoundedBox(L.beamW * 0.22, 0.012 * S, L.beamLen * 0.86, 0.003 * S, 2, 2.2);
    const stripInset = L.beamW * 0.5 + 0.002 * S;

    let beamIdx = 0;
    for (const a of [-1, 1]) {
        for (const b of [-1, 1]) {
            beamIdx++;
            const bx = makeMesh(`cube_beam_x_${beamIdx}`, beamXGeo, matPrimary);
            bx.position.set(0, a * L.cubeHalf, b * L.cubeHalf);
            cubePose.add(bx);
            const sxStrip = makeMesh(`cube_strip_x_${beamIdx}`, stripXGeo, matGlow, false);
            sxStrip.position.set(0, a * L.cubeHalf, b * (L.cubeHalf - stripInset));
            cubePose.add(sxStrip);

            const by = makeMesh(`cube_beam_y_${beamIdx}`, beamYGeo, matPrimary);
            by.position.set(a * L.cubeHalf, 0, b * L.cubeHalf);
            cubePose.add(by);
            const syStrip = makeMesh(`cube_strip_y_${beamIdx}`, stripYGeo, matGlow, false);
            syStrip.position.set(a * (L.cubeHalf - stripInset), 0, b * L.cubeHalf);
            cubePose.add(syStrip);

            const bz = makeMesh(`cube_beam_z_${beamIdx}`, beamZGeo, matPrimary);
            bz.position.set(a * L.cubeHalf, b * L.cubeHalf, 0);
            cubePose.add(bz);
            const szStrip = makeMesh(`cube_strip_z_${beamIdx}`, stripZGeo, matGlow, false);
            szStrip.position.set(a * L.cubeHalf, b * (L.cubeHalf - stripInset), 0);
            cubePose.add(szStrip);
        }
    }
    beamXGeo.dispose();
    beamYGeo.dispose();
    beamZGeo.dispose();
    stripXGeo.dispose();
    stripYGeo.dispose();
    stripZGeo.dispose();

    // 3 Stepped Escher Paradox Interlock Collars (3-fold symmetric around body diagonal)
    const collarThick = L.beamW * 0.34;
    const collarW = L.beamW * 1.24;
    const seamW = L.beamW * 1.18;
    const paradoxBridges = [
        { axis: 'x', pos: [0, -L.cubeHalf, L.cubeHalf] },
        { axis: 'y', pos: [L.cubeHalf, 0, -L.cubeHalf] },
        { axis: 'z', pos: [-L.cubeHalf, L.cubeHalf, 0] }
    ];
    for (let i = 0; i < paradoxBridges.length; i++) {
        const pb = paradoxBridges[i];
        const isX = pb.axis === 'x';
        const isY = pb.axis === 'y';
        const cGeo = makeRoundedBox(
            isX ? collarThick : collarW,
            isY ? collarThick : collarW,
            (!isX && !isY) ? collarThick : collarW,
            0.008 * S, 2, roleProfile.smoothness
        );
        const sGeo = makeRoundedBox(
            isX ? collarThick * 0.42 : seamW,
            isY ? collarThick * 0.42 : seamW,
            (!isX && !isY) ? collarThick * 0.42 : seamW,
            0.005 * S, 2, 2.2
        );
        const spanOff = collarThick * 0.85;
        for (const sgn of [-1, 1]) {
            const sleeve = makeMesh(`cube_paradox_collar_${i + 1}_${sgn > 0 ? 'a' : 'b'}`, cGeo, matMetal);
            sleeve.position.set(
                pb.pos[0] + (isX ? sgn * spanOff : 0),
                pb.pos[1] + (isY ? sgn * spanOff : 0),
                pb.pos[2] + (!isX && !isY ? sgn * spanOff : 0)
            );
            cubePose.add(sleeve);
        }
        const seam = makeMesh(`cube_paradox_seam_${i + 1}`, sGeo, matGlow, false);
        seam.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
        cubePose.add(seam);
        cGeo.dispose();
        sGeo.dispose();
    }

    // ---- 4. Optional Suspended Penrose Prism Core ----
    if (hasCorePrism) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeY, 0], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
        }));
        const innerCore = makeMesh(
            'cube_core_crystal',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0))),
            matGlow,
            false
        );
        innerCore.userData.allowFloat = true;
        corePivot.add(innerCore);

        const outerPrism = makeMesh(
            'cube_core_glass_shell',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.12, 0))),
            matGlass,
            false
        );
        outerPrism.userData.allowFloat = true;
        corePivot.add(outerPrism);

        const cageRingGeo = new THREE.TorusGeometry(L.rCore * 1.32, 0.010 * S, 8, 24);
        const cageRingA = makeMesh('cube_core_cage_a', cageRingGeo, matMetal);
        cageRingA.rotation.set(Math.PI * 0.25, 0, Math.PI * 0.25);
        cageRingA.userData.allowFloat = true;
        const cageRingB = makeMesh('cube_core_cage_b', cageRingGeo, matMetal);
        cageRingB.rotation.set(-Math.PI * 0.25, Math.PI * 0.5, 0);
        cageRingB.userData.allowFloat = true;
        corePivot.add(cageRingA, cageRingB);
        cageRingGeo.dispose();
    }

    // ---- 5. Optional Gyroscopic Orbital Rings ----
    if (orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cubeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.42, 0, 0.28] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.016 * S, 8, 32);
        const ring1Mesh = makeMesh('cube_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.userData.allowFloat = true;
        ring1Tilt.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = new THREE.OctahedronGeometry(L.rNode, 0);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const node = makeMesh(`cube_orbit_node_1_${i + 1}`, nodeGeo, i % 2 === 0 ? matGlow : matPrimary, false);
            node.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            node.userData.allowFloat = true;
            ring1Tilt.add(node);
        }
        nodeGeo.dispose();
    }

    if (orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.cubeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -9, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Tilt = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.38, 0.55, -0.34] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.012 * S, 8, 32);
        const ring2Mesh = makeMesh('cube_orbit_ring_2', ring2Geo, matPrimary);
        ring2Mesh.userData.allowFloat = true;
        ring2Tilt.add(ring2Mesh);
        ring2Geo.dispose();

        const pipGeo = new THREE.SphereGeometry(L.rNode * 0.78, 8, 6);
        for (let i = 0; i < 2; i++) {
            const sgn = i === 0 ? 1 : -1;
            const pip = makeMesh(`cube_orbit_node_2_${i + 1}`, pipGeo, matMetal);
            pip.position.set(sgn * L.rRing2, 0, 0);
            pip.userData.allowFloat = true;
            ring2Tilt.add(pip);
        }
        pipGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinthBase, { name: 'col_cube_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(cubePivot, { name: 'col_impossible_cube', type: 'box', parentNode: animGroup, layer: 'prop' });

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