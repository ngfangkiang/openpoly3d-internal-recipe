// Asset: ferrocerium_flint_rod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky bushcraft ferrocerium firestarter rod with ergonomic handle, brass bolster, tethered steel striker, compass tinder capsule & glowing ember sparks.

export const meta = {
    id: 'ferrocerium_flint_rod',
    name: 'Ferrocerium Flint Rod',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'survival_tool', 'firestarter'],
    sceneTags: ['flint', 'ferrocerium', 'firestarter', 'survival', 'bushcraft', 'camping', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    socketDescriptions: {
        pickup_center: 'Primary pickup center for inventory/handheld collection',
        tip_fx: 'Ferrocerium strike groove anchor for spark burst VFX'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'bushcraft_oak',
            options: ['bushcraft_oak', 'tactical_olive', 'alpine_orange']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        rodLength: {
            type: 'number',
            group: 'proportion',
            default: 0.22,
            min: 0.16,
            max: 0.30,
            step: 0.02
        },
        hasStrikerKit: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasTinderCapsule: {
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
            min: 0.8,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Bushcraft Oak Kit',
            values: { colorway: 'bushcraft_oak', accentColor: '', rodLength: 0.22, hasStrikerKit: true, hasTinderCapsule: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Bare Rod',
            values: { colorway: 'tactical_olive', accentColor: '', rodLength: 0.16, hasStrikerKit: false, hasTinderCapsule: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Expedition Rescue Rod',
            values: { colorway: 'alpine_orange', accentColor: '', rodLength: 0.30, hasStrikerKit: true, hasTinderCapsule: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Night Strike Embers',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', rodLength: 0.24, hasStrikerKit: true, hasTinderCapsule: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Alpine Striker Only',
            values: { colorway: 'alpine_orange', accentColor: '#00E5FF', rodLength: 0.26, hasStrikerKit: true, hasTinderCapsule: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'brass_pocket_compass',
        'bushcraft_tinder_tin',
        'ranger_leather_canteen',
        'campfire_iron_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bushcraft_oak', 'tactical_olive', 'alpine_orange'], 'bushcraft_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 0.16, 0.30, 0.22);
    const hasStrikerKit = options.hasStrikerKit !== undefined ? Boolean(options.hasStrikerKit) : true;
    const hasTinderCapsule = options.hasTinderCapsule !== undefined ? Boolean(options.hasTinderCapsule) : true;
    const nightMode = Boolean(options.nightMode);
    const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway, accentColor, rodLength, hasStrikerKit, hasTinderCapsule, nightMode, scale: scaleVal
    });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        bushcraft_oak:  { handle: '#8B5A32', inlay: '#5A3A22', cord: '#C94A29', hardware: '#D4A24C', steel: '#A4B0BE', ferro: '#2E333B', spark: '#FF9E2C' },
        tactical_olive: { handle: '#4A5D3F', inlay: '#2E352B', cord: '#3A414A', hardware: '#B59B5E', steel: '#8B96A4', ferro: '#262B32', spark: '#FFB347' },
        alpine_orange:  { handle: '#D95D2B', inlay: '#3A414A', cord: '#E8C547', hardware: '#C8D2DC', steel: '#B8C4D0', ferro: '#2E333B', spark: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.bushcraft_oak;
    const sparkHex = resolveHex(accentColor, pal.spark);

    const S = scaleVal;
    const handleH = 0.165 * S;
    const bolsterH = 0.036 * S;
    const rodLen = rodLength * S;
    const rPommel = 0.044 * S;
    const rHandle = 0.039 * S;
    const rBolster = 0.043 * S;
    const rRod = 0.021 * S;
    const rBadge = 0.020 * S;
    const rCapsule = 0.022 * S;
    const capsuleH = 0.112 * S;
    const capsuleX = -(rHandle + rCapsule * 0.82);
    const capsuleBaseY = 0.034 * S;
    const strikerX = rBolster + 0.036 * S;
    const strikerH = 0.148 * S;
    const strikerW = 0.044 * S;
    const strikerT = 0.011 * S;
    const strikerCenterY = handleH + bolsterH * 0.35;
    const strikeY = handleH + bolsterH + rodLen * 0.56;

    const L = strictLayout({
        S, handleH, bolsterH, rodLen, rPommel, rHandle, rBolster, rRod,
        rBadge, rCapsule, capsuleH, capsuleX, capsuleBaseY,
        strikerX, strikerH, strikerW, strikerT, strikerCenterY, strikeY,
        hasStrikerKit, hasTinderCapsule
    });

    const matHandle = makeMat('mat_flint_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matInlay = makeMat('mat_flint_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_flint_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_flint_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_flint_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matFerro = makeMat('mat_flint_ferro', 'stone_mineral', {
        color: pal.ferro, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matGlass = makeMat('mat_flint_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matSpark = makeMat('mat_flint_spark', 'emissive_core', {
        color: sparkHex, roughness: 0.14, metalness: 0.05,
        emissive: sparkHex, emissiveIntensity: nightMode ? 1.60 : 0.45,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.45,
        nightEmissive: sparkHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_flint_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.52, w * 0.5, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.52, w * 0.5, h * 0.20);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.58, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    const matCompassDecal = makeCanvasDecal('mat_flint_compass_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C252C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8F1F5';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FF4D4D';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.58, h * 0.50);
        ctx2d.lineTo(w * 0.42, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.58, h * 0.50);
        ctx2d.lineTo(w * 0.42, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.10,
        dayEmissive: '#35D499', dayEmissiveIntensity: 0.08,
        nightEmissive: '#35D499', nightEmissiveIntensity: 0.75
    });

    const matRulerDecal = makeCanvasDecal('mat_flint_ruler_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.fillStyle = '#1E242B';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        for (let i = 0; i <= 10; i++) {
            const y = 26 + (i / 10) * (h - 52);
            const tickW = i % 5 === 0 ? 34 : 20;
            ctx2d.beginPath();
            ctx2d.moveTo(12, y);
            ctx2d.lineTo(12 + tickW, y);
            ctx2d.stroke();
        }
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FERRO', w * 0.64, h * 0.44, w * 0.54);
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText('3000C', w * 0.64, h * 0.58, w * 0.54);
    }, { width: 128, height: 256, roughness: 0.34, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bushcraft_oak;
        const gHex = rHex(applied.accentColor, p.spark);
        if (matByName.mat_flint_handle) matByName.mat_flint_handle.color.set(p.handle);
        if (matByName.mat_flint_inlay) matByName.mat_flint_inlay.color.set(p.inlay);
        if (matByName.mat_flint_cord) matByName.mat_flint_cord.color.set(p.cord);
        if (matByName.mat_flint_hardware) matByName.mat_flint_hardware.color.set(p.hardware);
        if (matByName.mat_flint_steel) matByName.mat_flint_steel.color.set(p.steel);
        if (matByName.mat_flint_ferro) matByName.mat_flint_ferro.color.set(p.ferro);
        if (matByName.mat_flint_spark) {
            matByName.mat_flint_spark.color.set(gHex);
            setDayEmissive(matByName.mat_flint_spark, gHex, 0.45);
            setNightEmissive(matByName.mat_flint_spark, gHex, 1.60);
        }
        if (matByName.mat_flint_compass_decal) {
            setDayEmissive(matByName.mat_flint_compass_decal, '#35D499', 0.08);
            setNightEmissive(matByName.mat_flint_compass_decal, '#35D499', 0.75);
        }
    });

    // 1. Primary: Ergonomic Handle & Pommel Cap
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPommel * 0.94, 0], [L.rPommel, 0.008 * S],
        [L.rPommel, 0.022 * S], [L.rHandle * 0.96, 0.030 * S], [0, 0.030 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flint_pommel_cap', pommelGeo, matHardware)));
    pommelGeo.dispose();

    const handleGeo = makeLatheProfile([
        [0, 0.022 * S], [L.rHandle * 0.98, 0.022 * S], [L.rHandle * 1.04, L.handleH * 0.34],
        [L.rHandle * 0.90, L.handleH * 0.56], [L.rHandle * 1.02, L.handleH * 0.80],
        [L.rHandle * 0.96, L.handleH + 0.010 * S], [0, L.handleH + 0.010 * S]
    ], 18);
    const handleMesh = markNamedPart(makeMesh('flint_handle_body', handleGeo, matHandle));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 14);
    const lugMesh = makeMesh('flint_pommel_lug', lugGeo, matHardware);
    lugMesh.position.set(L.rPommel * 0.92, 0.016 * S, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const inlayGeo = makeRoundedBox(0.032 * S, L.handleH * 0.46, 0.014 * S, 0.005 * S, 1, 2.5);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const inlay = makeMesh(`flint_grip_inlay_${tag}`, inlayGeo, matInlay);
        inlay.position.set(0, L.handleH * 0.54, sz * (L.rHandle * 0.88));
        animGroup.add(inlay);
    }
    inlayGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBadge * 1.12, 0], [L.rBadge * 1.12, 0.008 * S],
        [L.rBadge * 0.98, 0.011 * S], [0, 0.011 * S]
    ], 16));
    badgeGeo.rotateX(Math.PI * 0.5);
    const badgeMesh = makeMesh('flint_handle_badge_bezel', badgeGeo, matHardware);
    badgeMesh.position.set(0, L.handleH * 0.56, L.rHandle * 0.96);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    mountSurfaceDecal('flint_handle_badge_decal', badgeMesh, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    // 2. Secondary: Brass Bolster Collar & 4 Chunky Rivets
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.handleH - 0.004 * S], [L.rBolster * 0.95, L.handleH - 0.004 * S],
        [L.rBolster * 1.04, L.handleH + L.bolsterH * 0.25], [L.rBolster * 1.04, L.handleH + L.bolsterH * 0.78],
        [L.rRod * 1.38, L.handleH + L.bolsterH], [0, L.handleH + L.bolsterH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flint_bolster_collar', bolsterGeo, matHardware)));
    bolsterGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`flint_bolster_rivet_${i + 1}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(ang) * L.rBolster * 1.02, L.handleH + L.bolsterH * 0.52, Math.sin(ang) * L.rBolster * 1.02);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 3. Primary: Thick Ferrocerium Alloy Rod & Scraped Strike Groove
    const rodBaseY = L.handleH + L.bolsterH - 0.018 * S;
    const rodTopY = L.handleH + L.bolsterH + L.rodLen;
    const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, rodBaseY], [L.rRod, rodBaseY],
        [L.rRod, rodTopY - 0.014 * S], [L.rRod * 0.78, rodTopY], [0, rodTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flint_ferro_rod', rodGeo, matFerro)));
    rodGeo.dispose();

    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRod * 0.92, rodTopY - 0.026 * S], [L.rRod * 1.10, rodTopY - 0.022 * S],
        [L.rRod * 1.10, rodTopY - 0.014 * S], [L.rRod * 0.92, rodTopY - 0.012 * S]
    ], 16));
    animGroup.add(makeMesh('flint_rod_crown_ring', crownRingGeo, matSteel));
    crownRingGeo.dispose();

    const grooveGeo = makeRoundedBox(0.014 * S, L.rodLen * 0.42, 0.008 * S, 0.003 * S, 1, 2.4);
    const grooveMesh = makeMesh('flint_strike_groove', grooveGeo, matSteel);
    grooveMesh.position.set(0.005 * S, L.strikeY, L.rRod * 0.86);
    grooveMesh.rotation.y = 0.25;
    animGroup.add(grooveMesh);
    grooveGeo.dispose();

    // 4. Core Pivot: Incandescent Ferrocerium Spark Cluster
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.008 * S, L.strikeY, L.rRod + 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.8 }
    }));

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    for (const [si, sx, sy, sz, sc] of [
        [1, 0.0, 0.0, 0.0, 1.15],
        [2, 0.016, 0.018, 0.010, 0.78],
        [3, -0.012, 0.024, 0.008, 0.65],
        [4, 0.012, -0.016, 0.012, 0.70]
    ]) {
        const sp = makeMesh(`flint_spark_ember_${si}`, sparkGeo, matSpark, false);
        sp.position.set(sx * S, sy * S, sz * S);
        sp.scale.setScalar(sc);
        sp.rotation.set(si * 0.6, si * 0.9, si * 0.4);
        sp.userData.allowFloat = true;
        corePivot.add(sp);
    }
    sparkGeo.dispose();

    // 5. Optional Structure: Tethered Steel Multi-Tool Striker & Paracord Lanyard (+X)
    if (hasStrikerKit) {
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.8));
        const clipMesh = makeMesh('flint_striker_clip', clipGeo, matHardware);
        clipMesh.position.set(L.rBolster + 0.014 * S, L.handleH + L.bolsterH * 0.52, 0);
        animGroup.add(clipMesh);
        clipGeo.dispose();

        const strikerPts = [
            [-L.strikerW * 0.46, -L.strikerH * 0.50],
            [L.strikerW * 0.44, -L.strikerH * 0.46],
            [L.strikerW * 0.50, -L.strikerH * 0.12],
            [L.strikerW * 0.34, L.strikerH * 0.02],
            [L.strikerW * 0.50, L.strikerH * 0.16],
            [L.strikerW * 0.46, L.strikerH * 0.50],
            [-L.strikerW * 0.46, L.strikerH * 0.50]
        ];
        const strikerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strikerPts, L.strikerT, 0.003 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
        }));
        const strikerMesh = markNamedPart(makeMesh('flint_striker_blade', strikerGeo, matSteel));
        strikerMesh.position.set(L.strikerX, L.strikerCenterY, 0);
        animGroup.add(strikerMesh);
        strikerGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.strikerT * 0.90, 0.002 * S, 1, 2.4));
        for (let ti = 0; ti < 3; ti++) {
            const ty = L.strikerCenterY - L.strikerH * 0.30 + ti * 0.026 * S;
            const tooth = makeMesh(`flint_striker_tooth_${ti + 1}`, toothGeo, matSteel);
            tooth.position.set(L.strikerX - L.strikerW * 0.48, ty, 0);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        mountSurfaceDecal('flint_striker_ruler_decal', strikerMesh, matRulerDecal, [L.strikerW * 0.72, L.strikerH * 0.76], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
        });

        const cordPts = [
            [L.rPommel * 0.96, 0.016 * S, 0],
            [L.strikerX + 0.026 * S, 0.032 * S, 0.014 * S],
            [L.strikerX + 0.038 * S, 0.072 * S, 0.006 * S],
            [L.strikerX + 0.010 * S, L.strikerCenterY - L.strikerH * 0.44, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.006 * S, 16, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('flint_paracord_lanyard', cordGeo, matCord)));
        cordGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.012 * S], [0.014 * S, -0.006 * S],
            [0.014 * S, 0.006 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
        ], 12));
        const beadMesh = makeMesh('flint_lanyard_bead', beadGeo, matHardware);
        beadMesh.position.set(L.strikerX + 0.036 * S, 0.060 * S, 0.009 * S);
        beadMesh.rotation.z = -0.35;
        animGroup.add(beadMesh);
        beadGeo.dispose();
    }

    // 6. Optional Structure: Waterproof Brass Tinder & Compass Capsule (-X)
    if (hasTinderCapsule) {
        const capBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCapsule * 0.88, 0], [L.rCapsule, 0.008 * S],
            [L.rCapsule, L.capsuleH - 0.018 * S], [L.rCapsule * 0.92, L.capsuleH - 0.012 * S], [0, L.capsuleH - 0.012 * S]
        ], 16));
        const capBody = markNamedPart(makeMesh('flint_tinder_capsule', capBodyGeo, matHardware));
        capBody.position.set(L.capsuleX, L.capsuleBaseY, 0);
        animGroup.add(capBody);
        capBodyGeo.dispose();

        const capTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.capsuleH - 0.016 * S], [L.rCapsule * 1.08, L.capsuleH - 0.016 * S],
            [L.rCapsule * 1.08, L.capsuleH + 0.006 * S], [L.rCapsule * 0.96, L.capsuleH + 0.010 * S],
            [0, L.capsuleH + 0.010 * S]
        ], 16));
        const capTop = makeMesh('flint_capsule_cap', capTopGeo, matSteel);
        capTop.position.set(L.capsuleX, L.capsuleBaseY, 0);
        animGroup.add(capTop);
        capTopGeo.dispose();

        mountSurfaceDecal('flint_compass_dial_decal', capTop, matCompassDecal, [L.rCapsule * 1.66, L.rCapsule * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
        });

        const domeGeo = makeLatheProfile([
            [L.rCapsule * 0.84, 0], [L.rCapsule * 0.72, 0.006 * S],
            [L.rCapsule * 0.40, 0.010 * S], [0, 0.011 * S]
        ], 14);
        const domeMesh = makeMesh('flint_compass_glass', domeGeo, matGlass, false);
        domeMesh.position.set(L.capsuleX, L.capsuleBaseY + L.capsuleH + 0.011 * S, 0);
        animGroup.add(domeMesh);
        domeGeo.dispose();

        const strapW = Math.abs(L.capsuleX) + L.rCapsule + L.rHandle + 0.012 * S;
        const strapCenterX = (L.capsuleX - L.rCapsule + L.rHandle) * 0.5;
        const strapGeo = makeRoundedBox(strapW, 0.018 * S, L.rHandle * 1.98, 0.006 * S, 1, 2.6);
        for (const [si, sy] of [[1, L.capsuleBaseY + L.capsuleH * 0.26], [2, L.capsuleBaseY + L.capsuleH * 0.70]]) {
            const strap = makeMesh(`flint_capsule_strap_${si}`, strapGeo, matInlay);
            strap.position.set(strapCenterX, sy, 0);
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, (L.handleH + L.bolsterH + L.rodLen) * 0.45, 0], [0, 0, 0], {
        provides: 'pickup'
    });
    addSocket('tip_fx', animGroup, [0.008 * S, L.strikeY, L.rRod + 0.014 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_flint_rod_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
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