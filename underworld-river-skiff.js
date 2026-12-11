// Asset: underworld_river_skiff | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Double-ended curved underworld river skiff with hollow hull, articulated oars, stern rudder & hanging soul lantern.
export const meta = {
    id: 'underworld_river_skiff',
    name: 'Underworld River Skiff',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rideable_watercraft', 'lantern_light'],
    sceneTags: ['vehicle', 'boat', 'skiff', 'underworld', 'fantasy', 'ferry', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stygian_ebony', options: ['stygian_ebony', 'ashen_bone', 'cinder_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.2 },
        hasRibArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stygian Ferry', values: { colorway: 'stygian_ebony', accentColor: '', hullLength: 4.2, hasRibArch: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashen Skiff', values: { colorway: 'ashen_bone', accentColor: '', hullLength: 3.6, hasRibArch: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cinder Barge', values: { colorway: 'cinder_ember', accentColor: '', hullLength: 4.8, hasRibArch: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Crossing', values: { colorway: 'stygian_ebony', accentColor: '#00E5FF', hullLength: 4.2, hasRibArch: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open River Hunter', values: { colorway: 'cinder_ember', accentColor: '#FF8C24', hullLength: 4.4, hasRibArch: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['underworld_ferryman_hooded', 'stygian_stone_pier', 'soul_lantern_post', 'ancient_obol_coffer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeSubdividedSheet, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, makeFaceted, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stygian_ebony', 'ashen_bone', 'cinder_ember'], 'stygian_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.6, 4.8, 4.2);
    const hasRibArch = options.hasRibArch !== undefined ? Boolean(options.hasRibArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasRibArch, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stygian_ebony: {
            hull: '#38333D', deck: '#4F443E', iron: '#2A2F38', brass: '#C49348',
            cloth: '#7A293B', rope: '#9C8362', glass: '#7CE4F5', flame: '#00E5FF', ember: '#FF6B2B'
        },
        ashen_bone: {
            hull: '#6B6561', deck: '#827B74', iron: '#353A44', brass: '#9CA6B2',
            cloth: '#B8B0A2', rope: '#A89B84', glass: '#8DF2D5', flame: '#2EE6A6', ember: '#38F2B8'
        },
        cinder_ember: {
            hull: '#4E3228', deck: '#664333', iron: '#282326', brass: '#D4A24C',
            cloth: '#9E2A2B', rope: '#A6865A', glass: '#FFC27A', flame: '#FF8C24', ember: '#FF541C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stygian_ebony;
    const flameHex = resolveHex(accentColor, pal.flame);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 1.48 * S,
        halfBeam: 0.74 * S,
        freeboard: 0.56 * S,
        floorY: 0.16 * S,
        rowerZ: -0.18 * hullLength * 0.5 * S,
        passZ: 0.24 * hullLength * 0.5 * S,
        oarlockZ: -0.02 * hullLength * 0.5 * S,
        oarLen: 2.35 * S,
        crookTipY: 1.62 * S,
        crookTipZ: (hullLength * 0.5 + 0.42) * S,
        rLantern: 0.13 * S,
        rOar: 0.024 * S,
        rArch: 0.036 * S
    });

    const matHull = makeMat('mat_skiff_hull', 'wood_natural', { color: pal.hull, roughness: 0.78, metalness: 0.04, microKind: 'wood', weathering: 'subtle' });
    const matDeck = makeMat('mat_skiff_deck', 'secondary_trim', { color: pal.deck, roughness: 0.74, metalness: 0.04, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_skiff_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_skiff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_skiff_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_skiff_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_skiff_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matFlame = makeMat('mat_skiff_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matEmber = makeMat('mat_skiff_ember', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_styx_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#242028';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.10, cy + Math.sin(a) * h * 0.10);
            ctx.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.35 });

    const matSternPlate = makeCanvasDecal('mat_stern_plate', (ctx, w, h) => {
        ctx.fillStyle = '#231F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C49348';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E8D5B0';
        ctx.font = 'bold 92px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STYX IX', w * 0.5, h * 0.52, w - 84);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stygian_ebony;
        const fx = rHex(applied.accentColor, p.flame);
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_skiff_hull) matByName.mat_skiff_hull.color.set(p.hull);
        if (matByName.mat_skiff_deck) matByName.mat_skiff_deck.color.set(p.deck);
        if (matByName.mat_skiff_iron) matByName.mat_skiff_iron.color.set(p.iron);
        if (matByName.mat_skiff_brass) matByName.mat_skiff_brass.color.set(p.brass);
        if (matByName.mat_skiff_cloth) matByName.mat_skiff_cloth.color.set(p.cloth);
        if (matByName.mat_skiff_rope) matByName.mat_skiff_rope.color.set(p.rope);
        if (matByName.mat_skiff_glass) matByName.mat_skiff_glass.color.set(p.glass);
        if (matByName.mat_skiff_flame) {
            matByName.mat_skiff_flame.color.set(fx);
            setDayEmissive(matByName.mat_skiff_flame, fx, 0.45);
            setNightEmissive(matByName.mat_skiff_flame, fx, 1.65);
        }
        if (matByName.mat_skiff_ember) {
            matByName.mat_skiff_ember.color.set(ex);
            setDayEmissive(matByName.mat_skiff_ember, ex, 0.32);
            setNightEmissive(matByName.mat_skiff_ember, ex, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const hullStationSpecs = [
        { t: 0.00, z: -L.halfL, halfW: 0.055 * S, topY: 0.78 * S, floorY: 0.78 * S, bellyY: 0.44 * S, innerW: 0.03 * S, closed: true, crownY: 0.80 * S },
        { t: 0.10, z: -0.80 * L.halfL, halfW: 0.34 * S, topY: 0.65 * S, floorY: 0.65 * S, bellyY: 0.15 * S, innerW: 0.24 * S, closed: true, crownY: 0.67 * S },
        { t: 0.18, z: -0.64 * L.halfL, halfW: 0.54 * S, topY: 0.59 * S, floorY: 0.59 * S, bellyY: 0.065 * S, innerW: 0.42 * S, closed: true, crownY: 0.60 * S },
        { t: 0.21, z: -0.58 * L.halfL, halfW: 0.58 * S, topY: 0.58 * S, floorY: 0.17 * S, bellyY: 0.055 * S, innerW: 0.46 * S, closed: false },
        { t: 0.50, z: 0.0, halfW: L.halfBeam, topY: 0.54 * S, floorY: 0.14 * S, bellyY: 0.04 * S, innerW: 0.62 * S, closed: false },
        { t: 0.77, z: 0.54 * L.halfL, halfW: 0.54 * S, topY: 0.60 * S, floorY: 0.18 * S, bellyY: 0.065 * S, innerW: 0.42 * S, closed: false },
        { t: 0.81, z: 0.62 * L.halfL, halfW: 0.48 * S, topY: 0.63 * S, floorY: 0.63 * S, bellyY: 0.085 * S, innerW: 0.36 * S, closed: true, crownY: 0.64 * S },
        { t: 0.91, z: 0.82 * L.halfL, halfW: 0.26 * S, topY: 0.74 * S, floorY: 0.74 * S, bellyY: 0.20 * S, innerW: 0.18 * S, closed: true, crownY: 0.76 * S },
        { t: 1.00, z: L.halfL, halfW: 0.05 * S, topY: 0.90 * S, floorY: 0.90 * S, bellyY: 0.52 * S, innerW: 0.025 * S, closed: true, crownY: 0.92 * S }
    ];

    const hullPath = hullStationSpecs.map((st) => [0, 0, st.z]);
    const hullStations = hullStationSpecs.map((st) => ({
        t: st.t,
        profile: makeFuselageCockpitSection(st.halfW, st.topY, st.floorY, st.bellyY, st.innerW, {
            closed: st.closed,
            crownY: st.crownY || st.topY,
            bellyWidthRatio: 0.42,
            chineY: st.bellyY + (st.topY - st.bellyY) * 0.36
        })
    }));

    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('skiff_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelPts = [
        [0, 0.88 * S, -L.halfL - 0.04 * S],
        [0, 0.42 * S, -L.halfL],
        [0, 0.13 * S, -0.78 * L.halfL],
        [0, 0.03 * S, -0.35 * L.halfL],
        [0, 0.025 * S, 0],
        [0, 0.035 * S, 0.35 * L.halfL],
        [0, 0.18 * S, 0.80 * L.halfL],
        [0, 0.52 * S, L.halfL],
        [0, 1.06 * S, L.halfL + 0.06 * S]
    ];
    const keelGeo = makeTaperedTube(keelPts, [0.035 * S, 0.042 * S, 0.048 * S, 0.048 * S, 0.048 * S, 0.048 * S, 0.046 * S, 0.042 * S, 0.038 * S], 28, 8, {
        profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('skiff_keel_spine', keelGeo, matIron)));
    keelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = hullStationSpecs.map((st) => [sgn * (st.halfW + 0.014 * S), st.topY + 0.012 * S, st.z]);
        const railGeo = makeTaperedTube(railPts, 0.032 * S, 24, 8, { profile: 'd_trim', normalHint: [sgn, 0.25, 0] });
        chassisPivot.add(makeMesh(`gunwale_rail_${tag}`, railGeo, matDeck));
        railGeo.dispose();

        const strakePts = hullStationSpecs.slice(1, 8).map((st) => [sgn * (st.halfW * 0.88 + 0.012 * S), st.bellyY + (st.topY - st.bellyY) * 0.56, st.z]);
        const strakeGeo = makeTaperedTube(strakePts, 0.016 * S, 18, 6, { profile: 'strap', aspect: 2.2, normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`iron_strake_${tag}`, strakeGeo, matIron));
        strakeGeo.dispose();
    }

    const ribFracs = [-0.44, -0.22, 0.0, 0.22, 0.42];
    for (let i = 0; i < ribFracs.length; i++) {
        const zR = ribFracs[i] * L.halfL;
        const wFrac = Math.cos(ribFracs[i] * 1.15);
        const rx = (0.44 + 0.16 * wFrac) * S;
        const topY = (0.52 + 0.05 * Math.abs(ribFracs[i])) * S;
        const ribPts = [
            [-rx, topY, zR],
            [-rx * 0.92, 0.30 * S, zR],
            [-rx * 0.52, 0.17 * S, zR],
            [0, 0.155 * S, zR],
            [rx * 0.52, 0.17 * S, zR],
            [rx * 0.92, 0.30 * S, zR],
            [rx, topY, zR]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.022 * S, 14, 6, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1] });
        chassisPivot.add(makeMesh(`hull_inner_rib_${i + 1}`, ribGeo, matDeck));
        ribGeo.dispose();
    }

    for (let p = -2; p <= 2; p++) {
        const pLen = (1.02 - Math.abs(p) * 0.11) * L.halfL;
        const plank = makeMesh(`floor_plank_${p + 3}`, makeRoundedBox(0.115 * S, 0.026 * S, pLen, 0.006 * S, 1, 2.4), matDeck);
        plank.position.set(p * 0.132 * S, L.floorY + 0.022 * S, -0.02 * L.halfL);
        plank.rotation.z = (rand() - 0.5) * 0.025;
        chassisPivot.add(plank);
    }

    const benchDefs = [
        { name: 'rower_thwart', z: L.rowerZ, w: 1.24 * S, d: 0.30 * S, y: 0.44 * S },
        { name: 'passenger_thwart', z: L.passZ, w: 1.18 * S, d: 0.28 * S, y: 0.45 * S }
    ];
    for (const b of benchDefs) {
        const seat = makeMesh(b.name, bakeConvexEdgeHighlight(makeRoundedBox(b.w, 0.048 * S, b.d, 0.012 * S, 2, 2.4)), matDeck);
        seat.position.set(0, b.y, b.z);
        chassisPivot.add(seat);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`${b.name}_knee_${sgn > 0 ? 'l' : 'r'}`, [sgn * (b.w * 0.46), b.y - 0.01 * S, b.z], [sgn * (b.w * 0.40), 0.24 * S, b.z], 0.022 * S, matIron, { parent: chassisPivot });
        }
    }

    const cofferBase = makeMesh('stern_coffer_base', makeRecessedPanel(0.54 * S, 0.24 * S, 0.34 * S, 0.026 * S, 0.04 * S, 0.008 * S, { upAxis: '+y' }), matDeck);
    cofferBase.position.set(0, 0.72 * S, -0.74 * L.halfL);
    const cofferLid = makeMesh('stern_coffer_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, 0.36 * S, 0.014 * S, 2, 2.3)), matHull);
    cofferLid.position.set(0, 0.855 * S, -0.74 * L.halfL);
    const cofferClasp = makeMesh('stern_coffer_clasp', makeRoundedBox(0.08 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.4), matBrass);
    cofferClasp.position.set(0, 0.82 * S, -0.74 * L.halfL + 0.175 * S);
    chassisPivot.add(cofferBase, cofferLid, cofferClasp);
    mountSurfaceDecal('stern_nameplate_decal', cofferBase, matSternPlate, [0.34 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const forePlinthGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.21 * S, 0.032 * S], [0.19 * S, 0.04 * S], [0, 0.04 * S]
    ], 16);
    const forePlinth = makeMesh('foredeck_medallion_pad', forePlinthGeo, matBrass);
    forePlinth.position.set(0, 0.645 * S, 0.72 * L.halfL);
    forePlinth.rotation.x = -0.14;
    chassisPivot.add(forePlinth);
    forePlinthGeo.dispose();
    mountSurfaceDecal('foredeck_styx_sigil', forePlinth, matMedallionDecal, [0.33 * S, 0.33 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: forePlinth
    });

    const crookPts = [
        [0, 0.96 * S, L.halfL + 0.04 * S],
        [0, 1.38 * S, L.halfL + 0.16 * S],
        [0, 1.78 * S, L.halfL + 0.24 * S],
        [0, 1.88 * S, L.halfL + 0.40 * S],
        [0, L.crookTipY + 0.14 * S, L.crookTipZ]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.042 * S, 0.036 * S, 0.030 * S, 0.025 * S, 0.020 * S], 22, 8, { profile: 'round' });
    chassisPivot.add(markNamedPart(makeMesh('prow_lantern_crook', crookGeo, matIron)));
    crookGeo.dispose();

    const collarGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.03 * S], [0.056 * S, 0.06 * S], [0, 0.06 * S]], 12);
    const prowCollar = makeMesh('prow_crook_collar', collarGeo, matBrass);
    prowCollar.position.set(0, 1.02 * S, L.halfL + 0.06 * S);
    prowCollar.rotation.x = 0.26;
    chassisPivot.add(prowCollar);
    collarGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [0, L.crookTipY + 0.12 * S, L.crookTipZ], {
        role: 'hanging_lantern', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 7, swayHz: 0.55 }
    }));
    const lanternHost = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', { rot: [openAmount * 0.12, 0, openAmount * 0.08] });

    makeStrutBetween('lantern_chain', [0, 0.02 * S, 0], [0, -0.14 * S, 0], 0.012 * S, matBrass, { parent: lanternHost });
    const lCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.72, 0.08 * S], [0.028 * S, 0.13 * S], [0, 0.15 * S]
    ], 6);
    const lCap = makeMesh('lantern_roof_cap', makeFaceted(lCapGeo), matIron);
    lCap.position.set(0, -0.19 * S, 0);
    const lBaseGeo = makeLatheProfile([
        [0, -0.07 * S], [0.026 * S, -0.04 * S], [L.rLantern * 1.02, 0], [L.rLantern * 1.06, 0.03 * S], [0, 0.03 * S]
    ], 6);
    const lBase = makeMesh('lantern_base_finial', makeFaceted(lBaseGeo), matIron);
    lBase.position.set(0, -0.45 * S, 0);
    const lGlassGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.76, 0], [L.rLantern * 0.88, 0.22 * S], [0, 0.22 * S]
    ], 6);
    const lGlass = makeMesh('lantern_glass_pane', lGlassGeo, matGlass, false);
    lGlass.position.set(0, -0.42 * S, 0);
    const lFlameGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.048 * S, 0.05 * S], [0.056 * S, 0.10 * S], [0.028 * S, 0.16 * S], [0, 0.19 * S]
    ], 7));
    const lFlame = makeMesh('lantern_soul_flame', lFlameGeo, matFlame, false);
    lFlame.position.set(0, -0.40 * S, 0);
    lanternHost.add(lCap, lBase, lGlass, lFlame);
    lCapGeo.dispose();
    lBaseGeo.dispose();
    lGlassGeo.dispose();
    lFlameGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 2 + Math.PI * 0.25;
        const cx = Math.cos(ang) * L.rLantern * 0.94;
        const cz = Math.sin(ang) * L.rLantern * 0.94;
        makeStrutBetween(`lantern_rib_${k + 1}`, [cx, -0.19 * S, cz], [cx * 0.86, -0.44 * S, cz * 0.86], 0.009 * S, matBrass, { parent: lanternHost });
    }

    const oarBladePts = [
        [0, 0], [0.045 * S, 0.06 * S], [0.088 * S, 0.34 * S], [0.072 * S, 0.62 * S],
        [0, 0.68 * S], [-0.072 * S, 0.62 * S], [-0.088 * S, 0.34 * S], [-0.045 * S, 0.06 * S]
    ];
    const oarBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(oarBladePts, 0.022 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lockX = sgn * (L.halfBeam + 0.015 * S);
        const lockY = 0.58 * S;
        const lockPost = makeMesh(`oarlock_post_${tag}`, makeRoundedBox(0.042 * S, 0.095 * S, 0.056 * S, 0.01 * S, 1, 2.4), matBrass);
        lockPost.position.set(lockX, lockY - 0.02 * S, L.oarlockZ);
        chassisPivot.add(lockPost);

        const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${tag}_pivot`, chassisPivot, [lockX, lockY + 0.03 * S, L.oarlockZ], {
            role: 'oar_row', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-36, 36], z: [-24, 24] }
        }));
        const sweepYaw = sgn * (-0.36 + openAmount * 0.58);
        const dipRoll = sgn * (-0.28 - openAmount * 0.16);
        const oarHost = makeOffsetGroup(oarPivot, `oar_${tag}_offset`, { rot: [0, sweepYaw, dipRoll] });

        const shaftGeo = makeTaperedTube([
            [-sgn * 0.54 * S, 0, 0],
            [0, 0, 0],
            [sgn * (L.oarLen - 0.85 * S), 0, 0]
        ], [L.rOar * 0.82, L.rOar * 1.05, L.rOar * 0.90], 14, 8, { profile: 'round' });
        const shaft = makeMesh(`oar_shaft_${tag}`, shaftGeo, matDeck);
        const gripGeo = makeTaperedTube([[-sgn * 0.58 * S, 0, 0], [-sgn * 0.34 * S, 0, 0]], L.rOar * 1.18, 8, 8, { profile: 'round' });
        const grip = makeMesh(`oar_grip_${tag}`, gripGeo, matRope);
        const collar = makeMesh(`oar_collar_${tag}`, makeRoundedBox(0.08 * S, 0.062 * S, 0.062 * S, 0.012 * S, 1, 2.4), matBrass);
        const blade = makeMesh(`oar_blade_${tag}`, oarBladeGeo, matHull);
        blade.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        blade.position.set(sgn * (L.oarLen - 0.90 * S), 0, 0);
        oarHost.add(shaft, grip, collar, blade);
        shaftGeo.dispose();
        gripGeo.dispose();
    }
    oarBladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.56 * S, -L.halfL - 0.05 * S], {
        role: 'rudder_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const rudderHost = makeOffsetGroup(rudderPivot, 'rudder_steer_offset', { rot: [0, (openAmount - 0.2) * 0.42, 0] });

    const rudderPts = [
        [0, 0.34 * S], [-0.08 * S, 0.32 * S], [-0.16 * S, -0.02 * S],
        [-0.36 * S, -0.34 * S], [-0.26 * S, -0.44 * S], [-0.04 * S, -0.40 * S], [0, 0.05 * S]
    ];
    const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rudderPts, 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }));
    const rudderBlade = makeMesh('rudder_blade', rudderGeo, matHull);
    rudderHost.add(rudderBlade);
    rudderGeo.dispose();

    for (const hY of [0.16 * S, -0.14 * S]) {
        makeStrutBetween(`rudder_hinge_${hY > 0 ? 'top' : 'bot'}`, [0, hY, 0.05 * S], [0, hY, -0.08 * S], 0.018 * S, matIron, { parent: rudderHost });
    }
    const tillerPts = [
        [0, 0.31 * S, -0.03 * S],
        [0, 0.37 * S, 0.24 * S],
        [0, 0.34 * S, 0.56 * S],
        [0, 0.38 * S, 0.78 * S]
    ];
    const tillerGeo = makeTaperedTube(tillerPts, [0.028 * S, 0.024 * S, 0.020 * S, 0.026 * S], 12, 8, { profile: 'round' });
    rudderHost.add(makeMesh('rudder_tiller_arm', tillerGeo, matDeck));
    tillerGeo.dispose();
    const tillerKnob = makeMesh('tiller_brass_pommel', makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.022 * S, 2, 2.2), matBrass);
    tillerKnob.position.set(0, 0.38 * S, 0.80 * S);
    rudderHost.add(tillerKnob);

    if (hasRibArch) {
        const archZ = [-0.46 * L.halfL, -0.12 * L.halfL];
        for (let a = 0; a < archZ.length; a++) {
            const zA = archZ[a];
            const spanX = a === 0 ? 0.58 * S : 0.70 * S;
            const peakY = a === 0 ? 1.56 * S : 1.72 * S;
            const archPts = [
                [-spanX, 0.54 * S, zA],
                [-spanX * 0.94, 1.08 * S, zA],
                [-spanX * 0.48, peakY - 0.10 * S, zA],
                [0, peakY, zA],
                [spanX * 0.48, peakY - 0.10 * S, zA],
                [spanX * 0.94, 1.08 * S, zA],
                [spanX, 0.54 * S, zA]
            ];
            const archGeo = makeTaperedTube(archPts, [L.rArch, L.rArch * 0.92, L.rArch * 0.84, L.rArch * 1.15, L.rArch * 0.84, L.rArch * 0.92, L.rArch], 22, 8, {
                profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1]
            });
            chassisPivot.add(markNamedPart(makeMesh(`spirit_rib_arch_${a + 1}`, archGeo, matIron)));
            archGeo.dispose();
        }
        makeStrutBetween('spirit_arch_ridge', [0, 1.56 * S, archZ[0]], [0, 1.72 * S, archZ[1]], 0.026 * S, matBrass, { parent: chassisPivot });
        const drapeGeo = makeSubdividedSheet(0.68 * S, 0.86 * S, 0.016 * S, {
            segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 4, centered: true
        });
        const drape = makeMesh('spirit_arch_shroud', drapeGeo, matCloth);
        drape.rotation.x = Math.PI * 0.5 + 0.22;
        drape.position.set(0, 1.63 * S, (archZ[0] + archZ[1]) * 0.5);
        drape.receiveShadow = false;
        chassisPivot.add(drape);
        drapeGeo.dispose();
    }

    const ropePts = [];
    for (let i = 0; i <= 26; i++) {
        const u = i / 26;
        const ang = u * Math.PI * 6.0;
        const rC = (0.045 + u * 0.11) * S;
        ropePts.push([0.24 * S + Math.cos(ang) * rC, 0.20 * S + (1 - u) * 0.025 * S, 0.44 * L.halfL + Math.sin(ang) * rC]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.017 * S, 36, 6, { profile: 'round' });
    chassisPivot.add(makeMesh('port_coiled_rope', ropeGeo, matRope));
    ropeGeo.dispose();

    const brazierX = -0.60 * S;
    const brazierZ = -0.50 * L.halfL;
    makeStrutBetween('brazier_bracket', [brazierX + 0.08 * S, 0.54 * S, brazierZ], [brazierX - 0.10 * S, 0.72 * S, brazierZ], 0.018 * S, matIron, { parent: chassisPivot });
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.015 * S], [0.115 * S, 0.075 * S], [0.125 * S, 0.115 * S], [0.095 * S, 0.115 * S], [0, 0.055 * S]
    ], 10);
    const bowl = makeMesh('starboard_offering_brazier', makeFaceted(bowlGeo), matIron);
    bowl.position.set(brazierX - 0.10 * S, 0.69 * S, brazierZ);
    const embersGeo = makeFaceted(makeLatheProfile([[0, 0], [0.085 * S, 0.015 * S], [0.055 * S, 0.055 * S], [0, 0.07 * S]], 7));
    const embers = makeMesh('brazier_glowing_embers', embersGeo, matEmber, false);
    embers.position.set(brazierX - 0.10 * S, 0.76 * S, brazierZ);
    chassisPivot.add(bowl, embers);
    bowlGeo.dispose();
    embersGeo.dispose();

    const staffX = 0.44 * S;
    const staffZ = -0.78 * L.halfL;
    makeStrutBetween('stern_pennant_staff', [staffX, 0.62 * S, staffZ], [staffX + 0.06 * S, 1.54 * S, staffZ - 0.12 * S], 0.015 * S, matBrass, { parent: chassisPivot });
    const flagGeo = makeSubdividedSheet(0.46 * S, 0.22 * S, 0.010 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.32, curveZ: 0.05 * S, pleatAmp: 0.015 * S, pleatCount: 3, centered: false
    });
    const flag = makeMesh('stern_tattered_pennant', flagGeo, matCloth);
    flag.position.set(staffX + 0.06 * S, 1.50 * S, staffZ - 0.12 * S);
    flag.rotation.y = Math.PI * 0.5;
    flag.receiveShadow = false;
    chassisPivot.add(flag);
    flagGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, 0.47 * S, L.rowerZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, 0.48 * S, L.passZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, 0.89 * S, -0.74 * L.halfL], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('lantern_fx', lanternHost, [0, -0.32 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_skiff_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(rudderPivot, { name: 'col_skiff_rudder', type: 'box', parentNode: rudderPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number(L.freeboard.toFixed(4)),
            hullBeam: Number(L.beam.toFixed(4)),
            oarLength: Number(L.oarLen.toFixed(4))
        }
    });
}