// Asset: primordial_gravity_cube | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Primordial Gravity Cube: Grounded obsidian cradle plinth + levitating 8-segment monolith cube + faceted singularity core + dual gyroscopic rune rings.

export const meta = {
    id: 'primordial_gravity_cube',
    name: 'Primordial Gravity Cube',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'gravity_artifact'],
    sceneTags: ['gravity', 'cube', 'relic', 'powerup', 'pickup', 'primordial', 'arcane', 'cosmic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        expansion: { type: 'number', group: 'proportion', default: 0.40, min: 0.0, max: 1.0, step: 0.1 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        shardCount: { type: 'integer', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Primordial Singularity',
            values: { rarity: 'legendary', accentColor: '', expansion: 0.40, hasOrbitRings: true, shardCount: 3, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Relic Cube',
            values: { rarity: 'rare', accentColor: '', expansion: 0.0, hasOrbitRings: false, shardCount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Unleashed Gravity Well',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', expansion: 1.0, hasOrbitRings: true, shardCount: 4, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Void Resonance Night',
            values: { rarity: 'epic', accentColor: '#00E5FF', expansion: 0.60, hasOrbitRings: true, shardCount: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Monolith Core Only',
            values: { rarity: 'epic', accentColor: '#FF9E2C', expansion: 0.70, hasOrbitRings: false, shardCount: 4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'astral_chrono_compass',
        'void_singularity_orb',
        'aether_levitation_pedestal',
        'primordial_rune_obelisk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const expansion = clamp(options.expansion, 0.0, 1.0, 0.40);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const shardCount = clampInt(options.shardCount, 0, 4, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, expansion, hasOrbitRings, shardCount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { stone: '#364152', trim: '#536073', metal: '#B8C4D0', core: '#00E5FF', glass: '#B8ECFF' },
        epic: { stone: '#332C44', trim: '#4F4466', metal: '#D4A24C', core: '#A371F7', glass: '#DEC9FF' },
        legendary: { stone: '#2B303A', trim: '#464D5C', metal: '#E0AE4E', core: '#00E5FF', glass: '#C6F2FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.056 * S;
    const cubeHalf = 0.078 * S;
    const cornerSize = 0.056 * S;
    const cornerPos = cubeHalf * 0.56 + (0.004 + expansion * 0.016) * S;
    const maxCubeOuterR = Math.sqrt(3) * (cornerPos + cornerSize * 0.5 + 0.008 * S);
    const rRing1Tube = 0.0085 * S;
    const rRing2Tube = 0.0075 * S;
    const rRing1 = maxCubeOuterR + 0.028 * S + rRing1Tube;
    const rRing2 = rRing1 + 0.036 * S + rRing2Tube;
    const cubeCenterY = plinthH + rRing2 + rRing2Tube + 0.022 * S;

    const L = strictLayout({
        S,
        expansion,
        plinthH,
        rPlinth: 0.145 * S,
        rWell: 0.088 * S,
        cubeHalf,
        cornerSize,
        cornerPos,
        facePlateDist: cornerPos + cornerSize * 0.36,
        facePlateSize: 0.072 * S,
        facePlateThick: 0.016 * S,
        rCore: 0.044 * S,
        glassBoxSize: 0.092 * S,
        maxCubeOuterR,
        rRing1Tube,
        rRing2Tube,
        rRing1,
        rRing2,
        cubeCenterY,
        rShardOrbit: maxCubeOuterR + 0.014 * S
    });

    const matStone = makeMat('mat_primordial_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_primordial_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_primordial_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_containment_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_gravity_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.25] });

    const drawFaceGlyph = (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
            ctx.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    };

    const matFaceDecal = makeCanvasDecal('mat_cube_face_rune', drawFaceGlyph, {
        size: 256, roughness: 0.32, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const drawPlinthRune = (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26);
            ctx.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
            ctx.stroke();
        }
    };

    const matPlinthDecal = makeCanvasDecal('mat_plinth_well_rune', drawPlinthRune, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_primordial_stone) matByName.mat_primordial_stone.color.set(p.stone);
        if (matByName.mat_primordial_trim) matByName.mat_primordial_trim.color.set(p.trim);
        if (matByName.mat_primordial_brass) matByName.mat_primordial_brass.color.set(p.metal);
        if (matByName.mat_containment_glass) matByName.mat_containment_glass.color.set(p.glass);
        if (matByName.mat_gravity_core) {
            matByName.mat_gravity_core.color.set(g);
            setDayEmissive(matByName.mat_gravity_core, g, 0.45);
            setNightEmissive(matByName.mat_gravity_core, g, 1.55);
        }
        if (matByName.mat_cube_face_rune) {
            setDayEmissive(matByName.mat_cube_face_rune, g, 0.28);
            setNightEmissive(matByName.mat_cube_face_rune, g, 1.25);
        }
        if (matByName.mat_plinth_well_rune) {
            setDayEmissive(matByName.mat_plinth_well_rune, g, 0.32);
            setNightEmissive(matByName.mat_plinth_well_rune, g, 1.30);
        }
    });

    // ---- 1. Grounded Primordial Containment Plinth (y = 0) ----
    const plinthGroup = makeGroup('gravity_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.42],
        [L.rPlinth * 0.84, L.plinthH * 0.82],
        [L.rPlinth * 0.76, L.plinthH],
        [L.rWell, L.plinthH],
        [L.rWell * 0.92, L.plinthH * 0.62],
        [0, L.plinthH * 0.62]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('gravity_plinth_base', plinthGeo, matStone));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const wellBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWell * 0.92, L.plinthH * 0.84],
        [L.rWell * 1.12, L.plinthH * 0.84],
        [L.rWell * 1.08, L.plinthH + 0.008 * S],
        [L.rWell * 0.92, L.plinthH + 0.008 * S]
    ], 16));
    plinthGroup.add(makeMesh('plinth_well_bezel', wellBezelGeo, matMetal));
    wellBezelGeo.dispose();

    const wellEmitterGeo = makeLatheProfile([
        [0, L.plinthH * 0.62],
        [L.rWell * 0.82, L.plinthH * 0.62],
        [L.rWell * 0.78, L.plinthH * 0.78],
        [0, L.plinthH * 0.78]
    ], 16);
    const wellEmitter = makeMesh('plinth_gravity_pad', wellEmitterGeo, matTrim);
    plinthGroup.add(wellEmitter);
    wellEmitterGeo.dispose();

    mountSurfaceDecal('plinth_well_sigil', wellEmitter, matPlinthDecal, [L.rWell * 1.38, L.rWell * 1.38], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.plinthH * 0.88, 0.044 * S, 0.008 * S, 2, 2.3));
    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(c * L.rPlinth * 0.86, L.plinthH * 0.44, s * L.rPlinth * 0.86);
        foot.rotation.y = -ang + Math.PI * 0.5;
        plinthGroup.add(foot);

        const prong = makeMesh(`plinth_emitter_prong_${i + 1}`, prongGeo, matMetal);
        prong.position.set(c * L.rPlinth * 0.72, L.plinthH + 0.014 * S, s * L.rPlinth * 0.72);
        prong.rotation.set(0, -ang + Math.PI * 0.5, 0);
        prong.rotateX(-0.34);
        plinthGroup.add(prong);
    }
    footGeo.dispose();
    prongGeo.dispose();

    // ---- 2. Levitating Primordial Gravity Cube (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.65 }
    });
    const cubeTiltOffset = makeOffsetGroup(corePivot, 'cube_tilt_offset', { rot: [0.34, 0.42, 0.26] });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    const coreCrystal = markFloat(markNamedPart(makeMesh('singularity_core_crystal', coreCrystalGeo, matCore, false)));
    cubeTiltOffset.add(coreCrystal);
    coreCrystalGeo.dispose();

    const glassPrismGeo = makeRoundedBox(L.glassBoxSize, L.glassBoxSize, L.glassBoxSize, 0.014 * S, 2, 2.3);
    const glassPrism = markFloat(markNamedPart(makeMesh('containment_glass_prism', glassPrismGeo, matGlass, false)));
    cubeTiltOffset.add(glassPrism);
    glassPrismGeo.dispose();

    const innerFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 1.18, -0.008 * S], [L.rCore * 1.38, -0.006 * S],
        [L.rCore * 1.38, 0.006 * S], [L.rCore * 1.18, 0.008 * S]
    ], 16));
    cubeTiltOffset.add(markFloat(makeMesh('core_equator_gimbal', innerFrameGeo, matMetal)));
    innerFrameGeo.dispose();

    // 8 Segmented Primordial Corner Monolith Blocks + Brass Armor Caps
    const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.cornerSize, L.cornerSize, 0.009 * S, 2, 2.35));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize * 0.68, L.cornerSize * 0.68, L.cornerSize * 0.68, 0.007 * S, 2, 2.4));
    const cornerNodeGeo = new THREE.OctahedronGeometry(0.0085 * S, 0);
    let cornerIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cornerIdx++;
                const cx = sx * L.cornerPos;
                const cy = sy * L.cornerPos;
                const cz = sz * L.cornerPos;
                const block = markFloat(makeMesh(`monolith_corner_${cornerIdx}`, cornerBlockGeo, matStone));
                block.position.set(cx, cy, cz);
                cubeTiltOffset.add(block);

                const cap = markFloat(makeMesh(`monolith_corner_cap_${cornerIdx}`, cornerCapGeo, matMetal));
                cap.position.set(cx + sx * 0.013 * S, cy + sy * 0.013 * S, cz + sz * 0.013 * S);
                cubeTiltOffset.add(cap);

                const node = markFloat(makeMesh(`monolith_corner_node_${cornerIdx}`, cornerNodeGeo, matCore, false));
                node.position.set(cx + sx * (L.cornerSize * 0.46), cy + sy * (L.cornerSize * 0.46), cz + sz * (L.cornerSize * 0.46));
                cubeTiltOffset.add(node);
            }
        }
    }
    cornerBlockGeo.dispose();
    cornerCapGeo.dispose();
    cornerNodeGeo.dispose();

    // 6 Cardinal Face Resonator Plates + Inner Energy Conduits + Surface Decals
    const faceSpecs = [
        { tag: 'front', axis: [0, 0, 1], face: '+z', size: [L.facePlateSize, L.facePlateSize, L.facePlateThick], decal: true },
        { tag: 'back', axis: [0, 0, -1], face: '-z', size: [L.facePlateSize, L.facePlateSize, L.facePlateThick], decal: true },
        { tag: 'top', axis: [0, 1, 0], face: '+y', size: [L.facePlateSize, L.facePlateThick, L.facePlateSize], decal: true },
        { tag: 'bot', axis: [0, -1, 0], face: '-y', size: [L.facePlateSize, L.facePlateThick, L.facePlateSize], decal: false },
        { tag: 'left', axis: [1, 0, 0], face: '+x', size: [L.facePlateThick, L.facePlateSize, L.facePlateSize], decal: true },
        { tag: 'right', axis: [-1, 0, 0], face: '-x', size: [L.facePlateThick, L.facePlateSize, L.facePlateSize], decal: true }
    ];

    for (const fs of faceSpecs) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(fs.size[0], fs.size[1], fs.size[2], 0.005 * S, 2, 2.3));
        const plate = markFloat(makeMesh(`cube_face_plate_${fs.tag}`, plateGeo, matTrim));
        const px = fs.axis[0] * L.facePlateDist;
        const py = fs.axis[1] * L.facePlateDist;
        const pz = fs.axis[2] * L.facePlateDist;
        plate.position.set(px, py, pz);
        cubeTiltOffset.add(plate);
        plateGeo.dispose();

        const conduit = makeStrutBetween(
            `core_conduit_${fs.tag}`,
            [fs.axis[0] * L.rCore * 0.72, fs.axis[1] * L.rCore * 0.72, fs.axis[2] * L.rCore * 0.72],
            [px, py, pz],
            [0.007 * S, 0.005 * S],
            matCore,
            { embed: 0.006 * S, radialSeg: 8, shadow: false, parent: cubeTiltOffset }
        );
        markFloat(conduit);

        if (fs.decal) {
            const dMesh = mountSurfaceDecal(
                `cube_face_sigil_${fs.tag}`,
                plate,
                matFaceDecal,
                [L.facePlateSize * 0.84, L.facePlateSize * 0.84],
                { face: fs.face, surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: cubeTiltOffset }
            );
            if (dMesh) markFloat(dMesh);
        }
    }

    // ---- 3. Dual Orbiting Gyroscopic Rune Rings (Structure Knob) ----
    if (hasOrbitRings) {
        const buildGyroRing = (pivotName, radius, tubeR, tiltRot, idleSpec, nodeCount) => {
            const pivot = mountPivotAtLocal(pivotName, animGroup, [0, L.cubeCenterY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: [idleSpec.spinAxis],
                limitsDeg: { [idleSpec.spinAxis]: [-360, 360] },
                idleMotion: idleSpec
            });
            const tiltHost = makeOffsetGroup(pivot, `${pivotName}_tilt_offset`, { rot: tiltRot });
            const pts = [];
            const segs = 28;
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, tubeR, 36, 8, {
                profile: 'd_trim', closed: true, normalHint: [0, 1, 0], aspect: 1.35
            }));
            tiltHost.add(markFloat(markNamedPart(makeMesh(`${pivotName}_hoop`, ringGeo, matMetal))));
            ringGeo.dispose();

            const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(tubeR * 2.6, tubeR * 2.2, tubeR * 3.0, 0.004 * S, 1, 2.3));
            const beaconGeo = new THREE.OctahedronGeometry(tubeR * 1.15, 0);
            for (let k = 0; k < nodeCount; k++) {
                const a = (k / nodeCount) * Math.PI * 2;
                const wMesh = markFloat(makeMesh(`${pivotName}_weight_${k + 1}`, weightGeo, matTrim));
                wMesh.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
                wMesh.rotation.y = -a;
                tiltHost.add(wMesh);

                if (k % 2 === 0) {
                    const bMesh = markFloat(makeMesh(`${pivotName}_beacon_${k + 1}`, beaconGeo, matCore, false));
                    bMesh.position.set(Math.cos(a) * (radius + tubeR * 1.1), 0, Math.sin(a) * (radius + tubeR * 1.1));
                    tiltHost.add(bMesh);
                }
            }
            weightGeo.dispose();
            beaconGeo.dispose();
        };

        buildGyroRing('ring_1_pivot', L.rRing1, L.rRing1Tube, [0.46, 0.18, 0.28], { spinRpm: 18, spinAxis: 'y' }, 4);
        buildGyroRing('ring_2_pivot', L.rRing2, L.rRing2Tube, [-0.52, -0.24, 0.62], { spinRpm: -12, spinAxis: 'z' }, 4);
    }

    // ---- 4. Orbiting Graviton Crystal Shards (Structure Knob) ----
    if (shardCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.3));
        const shardAngles = [0.35, 2.05, 3.85, 5.20];
        const shardElevs = [0.068, -0.052, 0.044, -0.064];
        for (let i = 0; i < shardCount; i++) {
            const a = shardAngles[i % shardAngles.length];
            const rOrb = L.rShardOrbit + (hasOrbitRings ? 0.095 * S : 0.018 * S);
            const sx = Math.cos(a) * rOrb;
            const sy = L.cubeCenterY + shardElevs[i % shardElevs.length] * S;
            const sz = Math.sin(a) * rOrb;

            const shard = markFloat(makeMesh(`orb_graviton_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matCore : matStone, false));
            shard.position.set(sx, sy, sz);
            shard.scale.set(0.85, 1.55, 0.85);
            shard.rotation.set(0.28 * (i + 1), a, -0.22 * (i + 1));
            animGroup.add(shard);

            const collar = markFloat(makeMesh(`orb_shard_collar_${i + 1}`, collarGeo, matMetal));
            collar.position.set(sx, sy, sz);
            collar.rotation.copy(shard.rotation);
            animGroup.add(collar);
        }
        shardGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cubeCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gravity_cube_main', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthGroup, { name: 'col_gravity_plinth', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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