// Asset: impossible_penrose_triangle | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Blueprint: 3-fold interlocking Penrose tribar sculpture on a museum plinth with floating prism core & optional gimbal orbit ring.
// Rig: handheld_showcase (anim_root -> core_pivot, ring_1_pivot) | Alignment: bottom-center (auto-bottom)

export const meta = {
    id: 'impossible_penrose_triangle',
    name: 'Impossible Penrose Triangle',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_sculpture', 'orbital_icon'],
    sceneTags: ['penrose', 'impossible', 'triangle', 'abstract', 'sculpture', 'optical_illusion', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gallery_cobalt', options: ['gallery_cobalt', 'gilded_obsidian', 'bauhaus_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        orbitNodeCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gallery Cobalt Tribar',
            values: { colorway: 'gallery_cobalt', accentColor: '', extrudeDepth: 0.20, hasOrbitRing: true, orbitNodeCount: 3, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Bauhaus Desk',
            values: { colorway: 'bauhaus_coral', accentColor: '', extrudeDepth: 0.16, hasOrbitRing: false, orbitNodeCount: 2, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gilded Monolith',
            values: { colorway: 'gilded_obsidian', accentColor: '', extrudeDepth: 0.28, hasOrbitRing: true, orbitNodeCount: 4, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Optical Prism',
            values: { colorway: 'gallery_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, hasOrbitRing: true, orbitNodeCount: 4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Obsidian Tribar',
            values: { colorway: 'gilded_obsidian', accentColor: '#FF9E2C', extrudeDepth: 0.24, hasOrbitRing: false, orbitNodeCount: 3, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['impossible_blivet_fork', 'mobius_infinity_ribbon', 'escher_cube_monolith', 'tesseract_hypercube_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gallery_cobalt', 'gilded_obsidian', 'bauhaus_coral'], 'gallery_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const orbitNodeCount = clampInt(options.orbitNodeCount, 2, 4, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, orbitNodeCount, nightMode, scale: S });

    const PALETTES = {
        gallery_cobalt: {
            barA: '#EEF3F8',
            barB: '#2F6FD6',
            barC: '#344154',
            metal: '#C8D3E0',
            plinth: '#232832',
            glow: '#00E5FF'
        },
        gilded_obsidian: {
            barA: '#F2E8DC',
            barB: '#D4A24C',
            barC: '#2D313A',
            metal: '#D4A24C',
            plinth: '#1E1B1A',
            glow: '#FF9E2C'
        },
        bauhaus_coral: {
            barA: '#FFF6E5',
            barB: '#D9534F',
            barC: '#3B6E8C',
            metal: '#D4A24C',
            plinth: '#2B2F36',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gallery_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const SQRT3 = Math.sqrt(3);
    const rIn = 0.145 * S;
    const barW = 0.135 * S;
    const rOut = rIn + barW;
    const plinthH = 0.15 * S;
    const triY = plinthH + 0.115 * S + rOut;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.56 * S,
        capH: 0.036 * S,
        rIn,
        barW,
        rOut,
        barD: extrudeDepth * S,
        triY,
        rOrbit: 0.58 * S,
        rCore: 0.088 * S,
        rPin: 0.018 * S,
        hasOrbitRing,
        orbitNodeCount
    });

    const matBarA = makeMat('mat_penrose_bar_a', 'primary_surface', {
        color: pal.barA, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matBarB = makeMat('mat_penrose_bar_b', 'secondary_trim', {
        color: pal.barB, roughness: 0.28, metalness: 0.44, hdrMetalness: 0.84
    });
    const matBarC = makeMat('mat_penrose_bar_c', 'stone_mineral', {
        color: pal.barC, roughness: 0.62, metalness: 0.12
    });
    const matMetal = makeMat('mat_penrose_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_penrose_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_penrose_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gallery_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_penrose_bar_a) matByName.mat_penrose_bar_a.color.set(p.barA);
        if (matByName.mat_penrose_bar_b) matByName.mat_penrose_bar_b.color.set(p.barB);
        if (matByName.mat_penrose_bar_c) matByName.mat_penrose_bar_c.color.set(p.barC);
        if (matByName.mat_penrose_metal) matByName.mat_penrose_metal.color.set(p.metal);
        if (matByName.mat_penrose_plinth) matByName.mat_penrose_plinth.color.set(p.plinth);
        if (matByName.mat_penrose_glow) {
            matByName.mat_penrose_glow.color.set(g);
            setDayEmissive(matByName.mat_penrose_glow, g, 0.32);
            setNightEmissive(matByName.mat_penrose_glow, g, 1.55);
        }
    });

    // 1. Sculpted 2-tier museum plinth + feet + front spec plaque + rear calibration plate
    const plinthBase = markNamedPart(makeMesh(
        'penrose_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'penrose_plinth_top_cap',
        makeRoundedBox(L.plinthW - 0.06 * S, L.capH, L.plinthD - 0.06 * S, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    plinthCap.position.set(0, L.plinthH + L.capH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthCap);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`penrose_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'penrose_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_penrose_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        // Mini Penrose triangle glyph on left
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(64, 34);
        ctx2d.lineTo(106, 114);
        ctx2d.lineTo(22, 114);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(64, 58);
        ctx2d.lineTo(84, 98);
        ctx2d.lineTo(44, 98);
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('PENROSE TRIBAR', 128, 72, w - 152);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 21px monospace';
        ctx2d.fillText('3-FOLD IMPOSSIBLE // 90° LOOP', 128, 112, w - 152);
    }, {
        width: 512,
        height: 160,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('penrose_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.068 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearPlate = markNamedPart(makeMesh(
        'penrose_rear_plate',
        makeRecessedPanel(0.32 * S, 0.088 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matMetal
    ));
    mountOnBounds(rearPlate, plinthBase, '-z', 0.008 * S, [0, 0, 0], animGroup);

    // 2. Precision twin cradle struts anchoring the tribar firmly to the plinth
    const cradleTopY = L.triY - L.rIn - L.barW * 0.48;
    const cradleBotY = L.plinthH + L.capH - 0.012 * S;
    const collarGeo = makeRoundedBox(0.085 * S, 0.030 * S, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const botX = sx * 0.20 * S;
        const topX = sx * 0.23 * S;
        makeStrutBetween(
            `penrose_cradle_strut_${tag}`,
            [botX, cradleBotY, 0],
            [topX, cradleTopY, 0],
            [0.024 * S, 0.020 * S],
            matMetal,
            { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
        );
        const collar = makeMesh(`penrose_cradle_collar_${tag}`, collarGeo, matBarC);
        collar.position.set(botX, L.plinthH + L.capH + 0.008 * S, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // 3. Exact 3-fold Penrose Triangle Geometry (3 interlocking 120°-symmetric beveled bars)
    const triGroup = makeGroup('penrose_tribar_group');
    triGroup.position.set(0, L.triY, 0);
    animGroup.add(triGroup);

    // Exact Penrose trapezoid bar in local XY (CCW winding)
    const barPts = [
        [-(L.rOut + 2 * L.rIn) / SQRT3, -L.rOut],
        [L.rOut * SQRT3, -L.rOut],
        [(2 * L.rOut + L.rIn) / SQRT3, -L.rIn],
        [-L.rIn * SQRT3, -L.rIn]
    ];
    const barGeo = makeBeveledExtrude(barPts, L.barD, 0.012 * S, {
        axis: 'z',
        cornerRadius: 0.010 * S,
        cornerSegments: 2,
        bevelSegments: 3,
        bevelHighlight: 0.14
    });

    // Inset metallic face rail for front (+Z) and back (-Z) architectural relief
    const padIn = 0.024 * S;
    const rInTrim = L.rIn + padIn;
    const rOutTrim = L.rOut - padIn;
    const trimPts = [
        [-(rOutTrim + 2 * rInTrim) / SQRT3 + 0.018 * S, -rOutTrim],
        [rOutTrim * SQRT3 - 0.028 * S, -rOutTrim],
        [(2 * rOutTrim + rInTrim) / SQRT3 - 0.024 * S, -rInTrim],
        [-rInTrim * SQRT3 + 0.018 * S, -rInTrim]
    ];
    const trimGeo = makeBeveledExtrude(trimPts, 0.020 * S, 0.004 * S, {
        axis: 'z',
        cornerRadius: 0.006 * S,
        cornerSegments: 2,
        bevelSegments: 2
    });

    // Thin emissive fiber channel nested proudly on front & back rails (<= 10% surface area)
    const midY = -(L.rIn + L.barW * 0.5);
    const glowLen = (L.rOut * SQRT3 - 0.07 * S) - (-(L.rIn * SQRT3) + 0.04 * S);
    const glowCenterX = ((L.rOut * SQRT3 - 0.07 * S) + (-(L.rIn * SQRT3) + 0.04 * S)) * 0.5;
    const glowGeo = makeRoundedBox(glowLen * 0.72, 0.016 * S, 0.009 * S, 0.003 * S, 2, 2.4);

    const pinGeo = new THREE.SphereGeometry(L.rPin, 10, 8);
    const barMats = [matBarA, matBarB, matBarC];
    const pinLocalX = L.rOut * SQRT3 - 0.135 * S;
    const pinLocalY = -(L.rIn + L.barW * 0.5);

    for (let i = 0; i < 3; i++) {
        const armGroup = makeGroup(`penrose_arm_${i}`);
        armGroup.rotation.z = (i * 2 * Math.PI) / 3;
        triGroup.add(armGroup);

        const barMesh = markNamedPart(makeMesh(`penrose_bar_${i}`, barGeo, barMats[i]));
        armGroup.add(barMesh);

        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const trimMesh = makeMesh(`penrose_bar_trim_${sideTag}_${i}`, trimGeo, matMetal);
            trimMesh.position.set(0, 0, sz * (L.barD * 0.5 + 0.004 * S));
            armGroup.add(trimMesh);

            const glowMesh = makeMesh(`penrose_bar_glow_${sideTag}_${i}`, glowGeo, matGlow, false);
            glowMesh.position.set(glowCenterX, midY, sz * (L.barD * 0.5 + 0.016 * S));
            armGroup.add(glowMesh);

            const pinMesh = makeMesh(`penrose_corner_pin_${sideTag}_${i}`, pinGeo, matMetal);
            pinMesh.position.set(pinLocalX, pinLocalY, sz * (L.barD * 0.5 + 0.010 * S));
            armGroup.add(pinMesh);
        }
    }
    barGeo.dispose();
    trimGeo.dispose();
    glowGeo.dispose();
    pinGeo.dispose();

    // 4. Floating faceted optical prism core inside the central triangular window
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.triY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));

    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const corePrism = makeMesh('penrose_core_prism', corePrismGeo, matGlow, false);
    corePrism.userData.allowFloat = true;
    corePivot.add(corePrism);

    const coreCollarGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 8, 24);
    const coreCollar = makeMesh('penrose_core_collar', coreCollarGeo, matMetal, false);
    coreCollar.rotation.set(Math.PI * 0.35, 0, Math.PI * 0.18);
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreCollar);
    coreCollarGeo.dispose();

    // 5. Optional orbiting gimbal ring + calibration nodes (structure knobs)
    if (L.hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.triY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringTiltGroup = makeGroup('penrose_orbit_tilt');
        ringTiltGroup.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringTiltGroup);

        const orbitRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 10, 32);
        const orbitRing = makeMesh('penrose_orbit_ring', orbitRingGeo, matMetal, false);
        orbitRing.userData.allowFloat = true;
        ringTiltGroup.add(orbitRing);
        orbitRingGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        const nodeCollarGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 16);
        for (let n = 0; n < L.orbitNodeCount; n++) {
            const ang = (n * 2 * Math.PI) / L.orbitNodeCount;
            const nx = Math.cos(ang) * L.rOrbit;
            const ny = Math.sin(ang) * L.rOrbit;

            const nodeMesh = makeMesh(`penrose_orbit_node_${n}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(nx, ny, 0);
            nodeMesh.userData.allowFloat = true;
            ringTiltGroup.add(nodeMesh);

            const nodeCollar = makeMesh(`penrose_orbit_collar_${n}`, nodeCollarGeo, matBarB, false);
            nodeCollar.position.set(nx, ny, 0);
            nodeCollar.rotation.y = Math.PI * 0.5;
            nodeCollar.userData.allowFloat = true;
            ringTiltGroup.add(nodeCollar);
        }
        nodeGeo.dispose();
        nodeCollarGeo.dispose();
    }

    // 6. Standard socket & analytical collider
    addSocket('label_anchor', animGroup, [0, L.triY + L.rOut * 2.0 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_penrose_main',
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