// Asset: sandcastle_bucket | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sandcastle_bucket',
    name: 'Sandcastle Bucket',
    pack: 'pirate_cove',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'toy_recreation', 'sand_digger'],
    sceneTags: ['beach', 'sand', 'toy', 'bucket', 'shovel', 'pirate_cove', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bucketColorway: { type: 'select', group: 'style', default: 'ocean_blue', options: ['ocean_blue', 'crab_red', 'sunny_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillLevel: { type: 'number', group: 'proportion', default: 0.75, min: 0.0, max: 1.0, step: 0.1 },
        hasSpade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ocean Blue Bucket', values: { bucketColorway: 'ocean_blue', accentColor: '', fillLevel: 0.75, hasSpade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Red Bucket', values: { bucketColorway: 'crab_red', accentColor: '', fillLevel: 0.0, hasSpade: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Sandbox Coffer', values: { bucketColorway: 'sunny_yellow', accentColor: '', fillLevel: 0.95, hasSpade: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Beach Beacon', values: { bucketColorway: 'ocean_blue', accentColor: '#00E5FF', fillLevel: 0.60, hasSpade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunny Spade Mold', values: { bucketColorway: 'sunny_yellow', accentColor: '#FF9E2C', fillLevel: 0.40, hasSpade: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_treasure_chest', 'pirate_cutlass', 'flintlock_pistol', 'stylized_skull_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bucketColorway = pick(options.bucketColorway, ['ocean_blue', 'crab_red', 'sunny_yellow'], 'ocean_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillLevel = clamp(options.fillLevel, 0.0, 1.0, 0.75);
    const hasSpade = options.hasSpade !== undefined ? Boolean(options.hasSpade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bucketColorway, accentColor, fillLevel, hasSpade, nightMode, scale: S });

    const PALETTES = {
        ocean_blue:   { plastic: '#1E88E5', trim: '#FFB300', sand: '#E0C097', spade: '#E53935', glow: '#00E5FF' },
        crab_red:     { plastic: '#E53935', trim: '#1E88E5', sand: '#D2B48C', spade: '#FFB300', glow: '#FF3B6B' },
        sunny_yellow: { plastic: '#FFB300', trim: '#E53935', sand: '#EED9B3', spade: '#4CAF50', glow: '#FF9E2C' }
    };

    const pal = PALETTES[bucketColorway] || PALETTES.ocean_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.10 * S,
        rRim: 0.14 * S,
        bucketH: 0.24 * S,
        rimThick: 0.012 * S,
        handleRadius: 0.145 * S
    });

    // PBR Materials
    const matPlastic = makeMat('mat_bucket_plastic', 'primary_surface', { color: pal.plastic, roughness: 0.42, metalness: 0.05, microKind: 'rubber' });
    const matTrim = makeMat('mat_bucket_trim', 'secondary_trim', { color: pal.trim, roughness: 0.38, metalness: 0.05 });
    const matSand = makeMat('mat_bucket_sand', 'stone_mineral', { color: pal.sand, roughness: 0.88, metalness: 0.0 });
    const matSpade = makeMat('mat_spade_plastic', 'metal_hardware', { color: pal.spade, roughness: 0.45, metalness: 0.08 });
    const matGlow = makeMat('mat_bucket_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bucketColorway] || PALETTES.ocean_blue;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bucket_plastic) matByName.mat_bucket_plastic.color.set(p.plastic);
        if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
        if (matByName.mat_bucket_sand) matByName.mat_bucket_sand.color.set(p.sand);
        if (matByName.mat_spade_plastic) matByName.mat_spade_plastic.color.set(p.spade);
        if (matByName.mat_bucket_glow) {
            matByName.mat_bucket_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bucket_glow, gHex, 0.2);
            setNightEmissive(matByName.mat_bucket_glow, gHex, 1.5);
        }
    });

    // 1. Bucket Base/Wall/Rim (Watertight Lathe profile)
    const wallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase + 0.008 * S, 0.012 * S],
        [L.rRim * 0.96, L.bucketH * 0.95],
        [L.rRim + L.rimThick, L.bucketH * 0.96],
        [L.rRim + L.rimThick, L.bucketH],
        [L.rRim - 0.006 * S, L.bucketH],
        [L.rRim - 0.008 * S, L.bucketH - 0.012 * S],
        [L.rBase - 0.006 * S, 0.018 * S],
        [0, 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('bucket_body', wallGeo, matPlastic)));
    wallGeo.dispose();

    // 2. Ears for Handle attachment
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`bucket_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim);
        ear.position.set(sx * (L.rRim + L.rimThick * 0.2), L.bucketH - 0.04 * S, 0);
        ear.rotation.y = sx > 0 ? 0 : Math.PI;
        animGroup.add(ear);
    }
    earGeo.dispose();

    // 3. Molded Turrets/Castles (Embossed paneling effect on the rim)
    const turretGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.008 * S, 0.004 * S, 1, 2.0));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const turret = makeMesh(`bucket_rim_emboss_${i + 1}`, turretGeo, matPlastic);
        turret.position.set(c * (L.rRim - 0.01 * S), L.bucketH - 0.08 * S, s * (L.rRim - 0.01 * S));
        turret.rotation.y = -ang + Math.PI / 2;
        animGroup.add(turret);
    }
    turretGeo.dispose();

    // 4. Handle (Bailed Loop going over the top)
    const handlePoints = [];
    const hSteps = 16;
    for (let i = 0; i <= hSteps; i++) {
        const theta = (i / hSteps) * Math.PI;
        const x = Math.cos(theta) * (L.rRim + 0.016 * S);
        const y = (L.bucketH - 0.04 * S) + Math.sin(theta) * L.handleRadius;
        handlePoints.push([x, y, 0]);
    }
    const handleGeo = makeTaperedTube(handlePoints, 0.008 * S, 8, 4, { profile: 'round' });
    animGroup.add(makeMesh('bucket_bail_handle', handleGeo, matTrim));
    handleGeo.dispose();

    // 5. Beach Decal Emblem on the front of the bucket
    const matBeachDecal = makeCanvasDecal('mat_bucket_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Stylized Wave/Sun Design
        ctx.fillStyle = '#FFD54F';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.45, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4FC3F7';
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.65);
        ctx.quadraticCurveTo(w * 0.35, h * 0.52, w * 0.5, h * 0.65);
        ctx.quadraticCurveTo(w * 0.65, h * 0.78, w * 0.85, h * 0.65);
        ctx.lineTo(w * 0.85, h * 0.9);
        ctx.lineTo(w * 0.15, h * 0.9);
        ctx.closePath();
        ctx.fill();
    }, { width: 128, height: 128, roughness: 0.3, metalness: 0.05 });

    const dummyFront = makeMesh('dummy_front', new THREE.BoxGeometry(0.01, 0.01, 0.01), matPlastic);
    dummyFront.position.set(0, L.bucketH * 0.5, L.rRim * 0.85);
    animGroup.add(dummyFront);

    mountSurfaceDecal('bucket_decal_emblem', dummyFront, matBeachDecal, [0.12 * S, 0.12 * S], {
        face: '+z',
        surfaceOffset: 0.004,
        parent: animGroup
    });

    // 6. Inside content: Castled Sand Mound / Treasure
    if (fillLevel > 0.01) {
        const sandY = 0.02 * S + (L.bucketH - 0.06 * S) * fillLevel;
        const sandR = L.rBase + (L.rRim - L.rBase) * (sandY / L.bucketH);
        
        // Main flat sand level
        const sandGeo = makeLatheProfile([
            [0, 0.02 * S],
            [L.rBase * 0.85, 0.02 * S],
            [sandR * 0.92, sandY],
            [0, sandY]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('sand_mound_base', sandGeo, matSand)));
        sandGeo.dispose();

        // Mini sandcastle shape protruding from the sand
        const miniCastleGeo = makeLatheProfile([
            [0, sandY],
            [0.05 * S, sandY],
            [0.045 * S, sandY + 0.04 * S],
            [0.04 * S, sandY + 0.05 * S],
            [0, sandY + 0.05 * S]
        ], 10);
        const miniCastle = makeMesh('sand_mold_castle', miniCastleGeo, matSand);
        miniCastle.position.set(-0.02 * S, 0, 0.01 * S);
        animGroup.add(miniCastle);
        miniCastleGeo.dispose();

        // Little starfish asset embedded on top of the sand
        const starfishGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1)));
        const starfish = makeMesh('sand_starfish', starfishGeo, matTrim, false);
        starfish.position.set(0.03 * S, sandY + 0.006 * S, -0.02 * S);
        starfish.rotation.set(0.2, 0.5, -0.3);
        animGroup.add(starfish);
        starfishGeo.dispose();

        // Glow crystal (for night mode or magical items inside the beach bucket)
        if (nightMode) {
            const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
            const glowCrys = makeMesh('sand_glow_crystal', crystalGeo, matGlow, false);
            glowCrys.position.set(-0.01 * S, sandY + 0.02 * S, -0.04 * S);
            animGroup.add(glowCrys);
            crystalGeo.dispose();
        }
    }

    // 7. Shovel / Spade Accessory (resting inside/against rim)
    if (hasSpade) {
        const spadeGroup = K.makeOffsetGroup(animGroup, 'spade_rest_offset', {
            pos: [0.06 * S, L.bucketH - 0.02 * S, L.rRim * 0.5],
            rot: [0.4, 0.3, -0.5]
        });

        // Spade Scoop (beveled extrude profile)
        const scoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.03 * S, -0.04 * S],
            [0.03 * S, -0.04 * S],
            [0.035 * S, 0.04 * S],
            [0.0 * S, 0.06 * S],
            [-0.035 * S, 0.04 * S]
        ], 0.015 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
        const scoopMesh = makeMesh('spade_scoop', scoopGeo, matSpade);
        spadeGroup.add(scoopMesh);
        scoopGeo.dispose();

        // Spade Shaft / Grip
        const shaftPts = [
            [0, 0, 0],
            [0, 0.12 * S, 0]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, 0.008 * S, 8, 4, { profile: 'round' });
        const shaftMesh = makeMesh('spade_shaft', shaftGeo, matSpade);
        shaftMesh.position.set(0, 0.02 * S, -0.01 * S);
        spadeGroup.add(shaftMesh);
        shaftGeo.dispose();

        // Spade D-Grip Loop
        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.03 * S, 0.012 * S, 0.004 * S, 1, 2.0));
        const gripMesh = makeMesh('spade_dgrip', gripGeo, matTrim);
        gripMesh.position.set(0, 0.14 * S, -0.01 * S);
        spadeGroup.add(gripMesh);
        gripGeo.dispose();
    }

    // Affordances and Sockets
    addSocket('pickup_center', animGroup, [0, L.bucketH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bucket_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}