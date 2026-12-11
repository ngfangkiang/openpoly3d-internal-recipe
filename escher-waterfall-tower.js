// Asset: escher_waterfall_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental Escher-inspired perpetual waterfall landmark with zig-zag aqueduct, spinning waterwheel, and twin polyhedral towers.

export const meta = {
    id: 'escher_waterfall_tower',
    name: 'Escher Waterfall Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'water_feature', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'escher', 'waterfall', 'tower', 'aqueduct', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_teal', options: ['limestone_teal', 'basalt_amber', 'sandstone_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone Perpetual Falls', values: { colorway: 'limestone_teal', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sandstone Mill', values: { colorway: 'sandstone_cobalt', accentColor: '', spireRatio: 0.88, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Citadel Aqueduct', values: { colorway: 'limestone_teal', accentColor: '', spireRatio: 1.16, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Night Cascade', values: { colorway: 'basalt_amber', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Basalt Spire', values: { colorway: 'basalt_amber', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['escher_penrose_stairwell', 'escher_gravity_pavilion', 'escher_aqueduct_bridge', 'escher_polyhedral_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_teal', 'basalt_amber', 'sandstone_cobalt'], 'limestone_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.16, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_teal: { stone: '#E4DEC9', dark: '#545E6A', trim: '#C99B49', wood: '#8B5E3C', water: '#38B6D6', foam: '#DCF6FF', glow: '#FF9E2C' },
        basalt_amber: { stone: '#3B4250', dark: '#212630', trim: '#B8C4D0', wood: '#5A3A22', water: '#2A8BB5', foam: '#B8ECFF', glow: '#00E5FF' },
        sandstone_cobalt: { stone: '#D5B68A', dark: '#5A4A3A', trim: '#8E6B3E', wood: '#734B2C', water: '#2F6FD6', foam: '#D4E8FF', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        plinthW: 13.8 * S,
        plinthD: 12.8 * S,
        plinthH: 1.55 * S,
        stepH: 0.48 * S,
        terraceW: 11.6 * S,
        terraceD: 10.6 * S,
        terraceH: 1.65 * S,
        towerLX: -3.55 * S,
        towerLZ: -1.75 * S,
        towerLW: 3.45 * S,
        towerLH: 17.8 * S * spireRatio,
        belfryH: 3.25 * S * spireRatio,
        towerRX: 3.65 * S,
        towerRZ: -2.15 * S,
        towerRW: 3.05 * S,
        towerRH: 14.2 * S * spireRatio,
        millX: -2.15 * S,
        millZ: 2.75 * S,
        millW: 3.6 * S,
        millH: 4.9 * S,
        millD: 3.2 * S,
        wheelX: 0.45 * S,
        wheelY: 4.55 * S,
        wheelZ: 2.75 * S,
        rWheel: 2.15 * S,
        rAxle: 0.24 * S,
        rSpoke: 0.11 * S,
        rFinial: 1.45 * S,
        rLens: 0.22 * S,
        chanW: 1.55 * S,
        chanH: 0.92 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_escher_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matDark = makeMat('mat_escher_dark', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone' });
    const matTrim = makeMat('mat_escher_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_escher_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood' });
    const matWater = makeMat('mat_escher_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.12,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.55
    });
    const matFoam = makeMat('mat_escher_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.28, metalness: 0.04,
        emissive: pal.foam, emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: pal.foam, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.foam, nightEmissiveIntensity: 0.42
    });
    const matGlow = makeMat('mat_escher_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0, -0.85], pulseHz: 0.4, pulseAmpRange: [0.92, 1.08] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_escher_stone) matByName.mat_escher_stone.color.set(p.stone);
        if (matByName.mat_escher_dark) matByName.mat_escher_dark.color.set(p.dark);
        if (matByName.mat_escher_trim) matByName.mat_escher_trim.color.set(p.trim);
        if (matByName.mat_escher_wood) matByName.mat_escher_wood.color.set(p.wood);
        if (matByName.mat_escher_water) {
            matByName.mat_escher_water.color.set(p.water);
            setDayEmissive(matByName.mat_escher_water, p.water, 0.14);
            setNightEmissive(matByName.mat_escher_water, p.water, 0.55);
        }
        if (matByName.mat_escher_foam) {
            matByName.mat_escher_foam.color.set(p.foam);
            setDayEmissive(matByName.mat_escher_foam, p.foam, 0.08);
            setNightEmissive(matByName.mat_escher_foam, p.foam, 0.42);
        }
        if (matByName.mat_escher_beacon) {
            matByName.mat_escher_beacon.color.set(g);
            setDayEmissive(matByName.mat_escher_beacon, g, 0.32);
            setNightEmissive(matByName.mat_escher_beacon, g, 1.65);
        }
    });

    // 1. Stepped Base Plinth, Terrace & Entry Vestibule
    const baseStep = makeMesh('escher_base_apron', makeRoundedBox(L.plinthW + 1.3 * S, L.stepH, L.plinthD + 1.3 * S, 0.12 * S, 2, L.smooth), matStone);
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('escher_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, L.smooth), matDark));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.stepH + L.plinthH - 0.04 * S;

    const terrace = markNamedPart(makeMesh('escher_upper_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.14 * S, 2, L.smooth, 0.95), matStone));
    terrace.position.set(0, plinthTopY + L.terraceH * 0.5 - 0.04 * S, -0.35 * S);
    animGroup.add(terrace);
    const terraceTopY = plinthTopY + L.terraceH - 0.04 * S;

    const entryPortal = markNamedPart(makeMesh('escher_entry_vestibule', makeRecessedPanel(2.45 * S, 2.05 * S, 0.72 * S, 0.32 * S, 0.46 * S, 0.05 * S), matDark));
    entryPortal.position.set(-2.15 * S, plinthTopY + 0.98 * S, L.terraceD * 0.5 - 0.35 * S + 0.08 * S);
    animGroup.add(entryPortal);

    const matPlaque = makeCanvasDecal('mat_escher_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.water;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(64, h * 0.68);
        ctx2d.lineTo(132, h * 0.32);
        ctx2d.lineTo(200, h * 0.68);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.stone;
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PERPETUUM', 228, h * 0.42, w - 260);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('AQUEDUCTUS III', 228, h * 0.68, w - 260);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('escher_plaque_sign', terrace, matPlaque, [2.75 * S, 0.85 * S], { face: '+z', offsetUV: [2.2 * S, 0.08 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    // 2. Recessed Splash Basin & Millhouse Wing
    const basinFrame = markNamedPart(makeMesh('escher_splash_basin', makeRecessedPanel(4.2 * S, 1.05 * S, 3.6 * S, 0.38 * S, 0.56 * S, 0.05 * S, { upAxis: '+y' }), matDark));
    basinFrame.position.set(1.15 * S, terraceTopY + 0.46 * S, 2.75 * S);
    animGroup.add(basinFrame);

    const basinPool = markNamedPart(makeMesh('escher_basin_water', makeRoundedBox(3.38 * S, 0.24 * S, 2.78 * S, 0.05 * S, 1, 2.4), matWater, false));
    basinPool.position.set(1.15 * S, terraceTopY + 0.62 * S, 2.75 * S);
    animGroup.add(basinPool);

    const splashFoam = makeMesh('escher_splash_foam', new THREE.TorusGeometry(0.88 * S, 0.16 * S, 7, 16), matFoam, false);
    splashFoam.rotation.x = Math.PI * 0.5;
    splashFoam.position.set(L.wheelX, terraceTopY + 0.76 * S, L.wheelZ + 0.15 * S);
    animGroup.add(splashFoam);

    const millBody = markNamedPart(makeMesh('escher_millhouse_body', bakeConvexEdgeHighlight(makeRoundedBox(L.millW, L.millH, L.millD, 0.12 * S, 2, L.smooth, 0.94)), matStone));
    millBody.position.set(L.millX, terraceTopY + L.millH * 0.5 - 0.06 * S, L.millZ);
    animGroup.add(millBody);

    const millCornice = makeMesh('escher_millhouse_cornice', makeRoundedBox(L.millW + 0.38 * S, 0.36 * S, L.millD + 0.38 * S, 0.07 * S, 1, L.smooth), matTrim);
    millCornice.position.set(L.millX, terraceTopY + L.millH - 0.12 * S, L.millZ);
    animGroup.add(millCornice);

    const millDoor = makeMesh('escher_millhouse_alcove', makeRecessedPanel(1.35 * S, 2.15 * S, 0.45 * S, 0.20 * S, 0.28 * S, 0.04 * S), matDark);
    millDoor.position.set(L.millX, terraceTopY + 1.12 * S, L.millZ + L.millD * 0.5 + 0.04 * S);
    animGroup.add(millDoor);

    const wheelPier = makeMesh('escher_wheel_outer_pier', makeRoundedBox(0.88 * S, 2.45 * S, 1.08 * S, 0.08 * S, 1, L.smooth), matDark);
    wheelPier.position.set(L.wheelX + 1.25 * S, terraceTopY + 1.18 * S, L.wheelZ);
    animGroup.add(wheelPier);

    // 3. Articulated Overshot Waterwheel (Zeroed Pivot + Centered Local Geometry)
    const waterwheelPivot = markNamedPart(mountPivotAtLocal('waterwheel_pivot', animGroup, [L.wheelX, L.wheelY, L.wheelZ], {
        role: 'rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x' }
    }));

    const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, 2.65 * S, 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    const wheelAxle = makeMesh('escher_wheel_axle', axleGeo, matTrim);
    wheelAxle.position.set(-0.18 * S, 0, 0);
    waterwheelPivot.add(wheelAxle);
    axleGeo.dispose();

    const hubGeo = new THREE.CylinderGeometry(0.46 * S, 0.46 * S, 1.22 * S, 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    waterwheelPivot.add(makeMesh('escher_wheel_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.14 * S, 8, 24);
    rimGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-0.52 * S, 0.52 * S]) {
        const rim = makeMesh(`escher_wheel_rim_${sx > 0 ? 'l' : 'r'}`, rimGeo, matWood);
        rim.position.set(sx, 0, 0);
        waterwheelPivot.add(rim);
    }
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.14 * S, L.rWheel * 1.94, 0.16 * S, 0.03 * S, 1, 2.3);
    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) / 4;
        for (const sx of [-0.50 * S, 0.50 * S]) {
            const sp = makeMesh(`escher_wheel_spoke_${si}_${sx > 0 ? 'l' : 'r'}`, spokeGeo, matWood);
            sp.position.set(sx, 0, 0);
            sp.rotation.x = ang;
            waterwheelPivot.add(sp);
        }
    }
    spokeGeo.dispose();

    const paddleGeo = makeRoundedBox(1.16 * S, 0.12 * S, 0.48 * S, 0.025 * S, 1, 2.3);
    for (let pi = 0; pi < 12; pi++) {
        const a = (pi * Math.PI * 2) / 12;
        const pad = makeMesh(`escher_wheel_paddle_${pi}`, paddleGeo, matWood);
        pad.position.set(0, Math.sin(a) * (L.rWheel - 0.06 * S), Math.cos(a) * (L.rWheel - 0.06 * S));
        pad.rotation.x = -a + 0.35;
        waterwheelPivot.add(pad);
    }
    paddleGeo.dispose();

    // 4. Zig-Zag Perpetual Aqueduct Channels, Viaduct Piers & Waterfall Cascade
    const aqNodes = [
        [2.45 * S, terraceTopY + 1.45 * S, 2.75 * S],
        [4.25 * S, terraceTopY + 3.45 * S, -2.15 * S],
        [-3.55 * S, terraceTopY + 6.95 * S, -1.75 * S],
        [-0.35 * S, terraceTopY + 10.65 * S, 2.75 * S]
    ];

    const addAqueductRun = (idx, pA, pB) => {
        const vA = new THREE.Vector3(...pA);
        const vB = new THREE.Vector3(...pB);
        const dir = new THREE.Vector3().subVectors(vB, vA);
        const len = dir.length() + 0.55 * S;
        const mid = new THREE.Vector3().addVectors(vA, vB).multiplyScalar(0.5);
        const yaw = Math.atan2(dir.x, dir.z);
        const horizLen = Math.hypot(dir.x, dir.z);
        const pitch = -Math.atan2(dir.y, horizLen);

        const runGrp = new THREE.Group();
        runGrp.name = `escher_aqueduct_run_${idx}`;
        runGrp.position.copy(mid);
        runGrp.rotation.order = 'YXZ';
        runGrp.rotation.set(pitch, yaw, 0);

        const bed = markNamedPart(makeMesh(`escher_aq_bed_${idx}`, makeRoundedBox(L.chanW, 0.42 * S, len, 0.06 * S, 1, L.smooth), matStone));
        bed.position.set(0, -0.24 * S, 0);
        runGrp.add(bed);

        const wallGeo = makeRoundedBox(0.26 * S, L.chanH, len - 0.04 * S, 0.04 * S, 1, L.smooth);
        for (const sx of [-1, 1]) {
            const wall = makeMesh(`escher_aq_wall_${idx}_${sx > 0 ? 'l' : 'r'}`, wallGeo, matStone);
            wall.position.set(sx * (L.chanW * 0.5 - 0.13 * S), 0.24 * S, 0);
            runGrp.add(wall);
            const cap = makeMesh(`escher_aq_cap_${idx}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 0.14 * S, len, 0.03 * S, 1, L.smooth), matTrim);
            cap.position.set(sx * (L.chanW * 0.5 - 0.13 * S), 0.72 * S, 0);
            runGrp.add(cap);
        }
        wallGeo.dispose();

        const waterRibbon = markNamedPart(makeMesh(`escher_aq_water_${idx}`, makeRoundedBox(L.chanW - 0.62 * S, 0.18 * S, len - 0.08 * S, 0.03 * S, 1, 2.3), matWater, false));
        waterRibbon.position.set(0, 0.18 * S, 0);
        runGrp.add(waterRibbon);
        animGroup.add(runGrp);

        const pierCount = L.tierSegments;
        for (let k = 1; k < pierCount; k++) {
            const t = k / pierCount;
            const px = pA[0] + (pB[0] - pA[0]) * t;
            const pyTop = pA[1] + (pB[1] - pA[1]) * t - 0.18 * S;
            const pz = pA[2] + (pB[2] - pA[2]) * t;
            const pierH = Math.max(1.2 * S, pyTop - terraceTopY + 0.35 * S);
            const pier = makeMesh(`escher_viaduct_pier_${idx}_${k}`, makeRoundedBox(1.12 * S, pierH, 1.12 * S, 0.09 * S, 1, L.smooth, 0.90), matDark);
            pier.position.set(px, terraceTopY + pierH * 0.5 - 0.16 * S, pz);
            animGroup.add(pier);
            const cap = makeMesh(`escher_viaduct_cap_${idx}_${k}`, makeRoundedBox(1.36 * S, 0.28 * S, 1.36 * S, 0.05 * S, 1, L.smooth), matTrim);
            cap.position.set(px, pyTop - 0.14 * S, pz);
            animGroup.add(cap);
        }
    };

    addAqueductRun(1, aqNodes[0], aqNodes[1]);
    addAqueductRun(2, aqNodes[1], aqNodes[2]);
    addAqueductRun(3, aqNodes[2], aqNodes[3]);

    // Cantilevered Spillway Spout & Waterfall Cascade
    const spoutBase = markNamedPart(makeMesh('escher_spillway_spout', makeRoundedBox(1.75 * S, 1.15 * S, 2.15 * S, 0.10 * S, 2, L.smooth), matDark));
    spoutBase.position.set(L.wheelX - 0.55 * S, aqNodes[3][1] - 0.12 * S, L.wheelZ);
    animGroup.add(spoutBase);

    const spoutSupport = makeStrutBetween(
        'escher_spillway_strut',
        [L.millX + 0.65 * S, terraceTopY + L.millH - 0.25 * S, L.millZ],
        [L.wheelX - 0.55 * S, aqNodes[3][1] - 0.45 * S, L.wheelZ],
        [0.34 * S, 0.28 * S],
        matStone,
        { embed: 0.24 * S, parent: animGroup }
    );
    markNamedPart(spoutSupport);

    const cascadePts = [
        [L.wheelX - 0.55 * S, aqNodes[3][1] + 0.24 * S, L.wheelZ],
        [L.wheelX - 0.02 * S, aqNodes[3][1] + 0.12 * S, L.wheelZ],
        [L.wheelX + 0.16 * S, aqNodes[3][1] - 2.4 * S, L.wheelZ],
        [L.wheelX + 0.12 * S, L.wheelY + L.rWheel + 0.15 * S, L.wheelZ],
        [L.wheelX + 0.04 * S, terraceTopY + 0.65 * S, L.wheelZ + 0.08 * S]
    ];
    const cascadeGeo = makeTaperedTube(cascadePts, [0.46 * S, 0.44 * S, 0.48 * S, 0.56 * S, 0.68 * S], 22, 10, {
        profile: 'ribbon', aspect: 0.36, capEnds: true, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('escher_waterfall_cascade', cascadeGeo, matWater, false)));
    cascadeGeo.dispose();

    const foamStreakGeo = makeTaperedTube(cascadePts, [0.18 * S, 0.20 * S, 0.22 * S, 0.26 * S, 0.34 * S], 18, 8, {
        profile: 'ribbon', aspect: 0.28, capEnds: true, normalHint: [0, 0, 1]
    });
    const foamStreak = makeMesh('escher_waterfall_foam_ribbon', foamStreakGeo, matFoam, false);
    foamStreak.position.set(0, 0, 0.16 * S);
    animGroup.add(foamStreak);
    foamStreakGeo.dispose();

    // 5. Primary Left Hero Tower + Open Belfry + Escher Compound-Cube Finial
    const towerLBaseY = terraceTopY - 0.08 * S;
    const towerLShaft = markNamedPart(makeMesh('escher_tower_left_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerLW, L.towerLH, L.towerLW, 0.14 * S, 2, L.smooth, 0.84)), matStone));
    towerLShaft.position.set(L.towerLX, towerLBaseY + L.towerLH * 0.5, L.towerLZ);
    animGroup.add(towerLShaft);

    const belfryBaseY = towerLBaseY + L.towerLH;
    const belfryDeck = makeMesh('escher_tower_left_belfry_deck', makeRoundedBox(L.towerLW * 0.96, 0.48 * S, L.towerLW * 0.96, 0.08 * S, 1, L.smooth), matTrim);
    belfryDeck.position.set(L.towerLX, belfryBaseY + 0.12 * S, L.towerLZ);
    animGroup.add(belfryDeck);

    const colGeo = makeRoundedBox(0.46 * S, L.belfryH, 0.46 * S, 0.06 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`escher_belfry_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matStone);
            col.position.set(L.towerLX + sx * (L.towerLW * 0.35), belfryBaseY + L.belfryH * 0.5 + 0.15 * S, L.towerLZ + sz * (L.towerLW * 0.35));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const belfryCore = makeMesh('escher_belfry_lantern_core', new THREE.OctahedronGeometry(0.62 * S, 0), matGlow, false);
    belfryCore.position.set(L.towerLX, belfryBaseY + L.belfryH * 0.5 + 0.18 * S, L.towerLZ);
    animGroup.add(belfryCore);

    const belfryTopY = belfryBaseY + L.belfryH + 0.18 * S;
    const belfryCap = markNamedPart(makeMesh('escher_tower_left_cap', makeRoundedBox(L.towerLW * 1.04, 0.56 * S, L.towerLW * 1.04, 0.09 * S, 1, L.smooth), matDark));
    belfryCap.position.set(L.towerLX, belfryTopY + 0.20 * S, L.towerLZ);
    animGroup.add(belfryCap);

    const finialPedestalL = makeMesh('escher_finial_left_pedestal', makeRoundedBox(1.55 * S, 0.72 * S, 1.55 * S, 0.08 * S, 1, L.smooth, 0.78), matStone);
    finialPedestalL.position.set(L.towerLX, belfryTopY + 0.74 * S, L.towerLZ);
    animGroup.add(finialPedestalL);

    // Iconic Escher 3-Cube Polyhedral Compound atop Left Tower
    const finialLY = belfryTopY + 2.05 * S;
    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.BoxGeometry(L.rFinial * 1.28, L.rFinial * 1.28, L.rFinial * 1.28)));
    for (const [ci, rx, ry, rz] of [
        [1, 0, 0, 0],
        [2, Math.PI * 0.25, Math.PI * 0.25, 0],
        [3, 0, Math.PI * 0.25, Math.PI * 0.25]
    ]) {
        const polyCube = markNamedPart(makeMesh(`escher_poly_cube_${ci}`, cubeGeo, ci === 1 ? matTrim : matStone));
        polyCube.position.set(L.towerLX, finialLY, L.towerLZ);
        polyCube.rotation.set(rx, ry, rz);
        animGroup.add(polyCube);
    }
    cubeGeo.dispose();

    const spireBeaconL = makeMesh('escher_apex_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matGlow, false);
    spireBeaconL.position.set(L.towerLX, finialLY + L.rFinial * 1.18, L.towerLZ);
    animGroup.add(spireBeaconL);

    // 6. Secondary Right Companion Tower + Helical Ribbon + Star Polyhedron Finial
    const towerRBaseY = terraceTopY - 0.08 * S;
    const towerRShaft = markNamedPart(makeMesh('escher_tower_right_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerRW, L.towerRH, L.towerRW, 0.14 * S, 2, L.smooth, 0.80)), matStone));
    towerRShaft.position.set(L.towerRX, towerRBaseY + L.towerRH * 0.5, L.towerRZ);
    animGroup.add(towerRShaft);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.towerRW * 0.56) * (1 - 0.20 * t) + 0.08 * S,
        towerRBaseY + 1.4 * S,
        towerRBaseY + L.towerRH - 1.0 * S,
        { turns: 1.5, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.02 * S }
    );
    const ribbonMesh = markNamedPart(makeMesh('escher_tower_right_ribbon', ribbonGeo, matTrim));
    ribbonMesh.position.set(L.towerRX, 0, L.towerRZ);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const towerRTopY = towerRBaseY + L.towerRH;
    const towerRDeck = markNamedPart(makeMesh('escher_tower_right_crown', makeRoundedBox(L.towerRW * 0.96, 0.58 * S, L.towerRW * 0.96, 0.09 * S, 1, L.smooth), matDark));
    towerRDeck.position.set(L.towerRX, towerRTopY + 0.18 * S, L.towerRZ);
    animGroup.add(towerRDeck);

    const finialPedestalR = makeMesh('escher_finial_right_pedestal', makeRoundedBox(1.38 * S, 0.65 * S, 1.38 * S, 0.08 * S, 1, L.smooth, 0.76), matTrim);
    finialPedestalR.position.set(L.towerRX, towerRTopY + 0.72 * S, L.towerRZ);
    animGroup.add(finialPedestalR);

    const starY = towerRTopY + 1.85 * S;
    const octGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFinial * 0.96, 0)));
    for (const [oi, ry, rz] of [[1, 0, 0], [2, Math.PI * 0.25, Math.PI * 0.25]]) {
        const starPart = markNamedPart(makeMesh(`escher_poly_star_${oi}`, octGeo, oi === 1 ? matTrim : matDark));
        starPart.position.set(L.towerRX, starY, L.towerRZ);
        starPart.rotation.set(0, ry, rz);
        animGroup.add(starPart);
    }
    octGeo.dispose();

    // 7. Parametric Architectural Cornice Tiers, Window Slits & Structural Bridging
    const bandGeo = makeRoundedBox(1, 0.28 * S, 1, 0.05 * S, 1, L.smooth);
    const winGeo = makeRoundedBox(0.42 * S, 1.05 * S, 0.16 * S, 0.04 * S, 1, 2.4);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const frac = ti / (L.tierSegments + 1);
        const wL = L.towerLW * (1 - 0.16 * frac) + 0.34 * S;
        const yL = towerLBaseY + L.towerLH * frac;
        const bandL = makeMesh(`escher_tower_l_cornice_${ti}`, bandGeo, matTrim);
        bandL.scale.set(wL, 1, wL);
        bandL.position.set(L.towerLX, yL, L.towerLZ);
        animGroup.add(bandL);

        const wR = L.towerRW * (1 - 0.20 * frac) + 0.32 * S;
        const yR = towerRBaseY + L.towerRH * frac;
        const bandR = makeMesh(`escher_tower_r_cornice_${ti}`, bandGeo, matDark);
        bandR.scale.set(wR, 1, wR);
        bandR.position.set(L.towerRX, yR, L.towerRZ);
        animGroup.add(bandR);

        const dL = L.towerLW * 0.5 * (1 - 0.16 * frac) + 0.04 * S;
        const dR = L.towerRW * 0.5 * (1 - 0.20 * frac) + 0.04 * S;
        for (const sz of [-1, 1]) {
            const slitL = makeMesh(`escher_tower_l_window_${ti}_${sz > 0 ? 'f' : 'b'}`, winGeo, matGlow, false);
            slitL.position.set(L.towerLX, yL + 0.85 * S, L.towerLZ + sz * dL);
            animGroup.add(slitL);
            const slitR = makeMesh(`escher_tower_r_window_${ti}_${sz > 0 ? 'f' : 'b'}`, winGeo, matGlow, false);
            slitR.position.set(L.towerRX, yR + 0.72 * S, L.towerRZ + sz * dR);
            animGroup.add(slitR);
        }
    }
    bandGeo.dispose();
    winGeo.dispose();

    // High Inter-Tower Stone Bridge & Flying Buttresses
    const bridgeY = towerRBaseY + L.towerRH * 0.76;
    const bridgeBeam = markNamedPart(makeStrutBetween(
        'escher_sky_bridge',
        [L.towerLX + 0.4 * S, bridgeY, L.towerLZ],
        [L.towerRX - 0.4 * S, bridgeY, L.towerRZ],
        [0.52 * S, 0.52 * S],
        matStone,
        { embed: 0.35 * S, radialSeg: 8, parent: animGroup }
    ));
    bridgeBeam.userData.bridge = true;

    makeStrutBetween('escher_buttress_l_front', [L.towerLX - 2.3 * S, terraceTopY, L.towerLZ + 1.4 * S], [L.towerLX - 0.7 * S, towerLBaseY + 6.4 * S, L.towerLZ + 0.4 * S], [0.34 * S, 0.28 * S], matDark, { embed: 0.22 * S, parent: animGroup });
    makeStrutBetween('escher_buttress_l_back', [L.towerLX - 2.1 * S, terraceTopY, L.towerLZ - 2.2 * S], [L.towerLX - 0.6 * S, towerLBaseY + 7.2 * S, L.towerLZ - 0.6 * S], [0.34 * S, 0.28 * S], matDark, { embed: 0.22 * S, parent: animGroup });
    makeStrutBetween('escher_buttress_r_back', [L.towerRX + 2.0 * S, terraceTopY, L.towerRZ - 2.1 * S], [L.towerRX + 0.5 * S, towerRBaseY + 5.8 * S, L.towerRZ - 0.5 * S], [0.32 * S, 0.26 * S], matDark, { embed: 0.22 * S, parent: animGroup });
    makeStrutBetween('escher_buttress_arch', [L.towerLX + 1.2 * S, bridgeY - 2.2 * S, L.towerLZ], [L.towerRX - 1.2 * S, bridgeY - 0.2 * S, L.towerRZ], [0.24 * S, 0.24 * S], matTrim, { embed: 0.25 * S, parent: animGroup });

    // Corner Plinth Bollards
    const bollardGeo = makeRoundedBox(0.48 * S, 0.96 * S, 0.48 * S, 0.06 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`escher_corner_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.45), plinthTopY + 0.42 * S, sz * (L.plinthD * 0.45));
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // 8. Optional Plinth Floodlights & Tower Uplights
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.88 * S, 0.58 * S, 0.08 * S, 1, L.smooth);
        const lensGeo = new THREE.SphereGeometry(L.rLens, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`escher_floodlight_${fx}_${fz}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(post);
            const lens = makeMesh(`escher_flood_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [-2.15 * S, plinthTopY, L.terraceD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerLX, finialLY + L.rFinial * 1.45, L.towerLZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('waterfall_splash_fx', animGroup, [L.wheelX, terraceTopY + 0.85 * S, L.wheelZ + 0.2 * S], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([baseStep, plinth, terrace], { name: 'col_escher_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerLShaft, belfryCap], { name: 'col_escher_tower_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerRShaft, towerRDeck], { name: 'col_escher_tower_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([millBody, spoutBase], { name: 'col_escher_millhouse', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}