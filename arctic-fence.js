// Asset: arctic_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular arctic timber & frost-stone boundary fence with configurable snow drift, ice spikes, and outpost lantern.
export const meta = {
    id: 'arctic_fence',
    name: 'Arctic Timber Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['arctic', 'tundra', 'snow', 'ice', 'fence', 'timber', 'modular', 'boundary', 'winter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_pine', options: ['frost_pine', 'glacier_slate', 'aurora_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.75, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'snow_drift', options: ['snow_drift', 'ice_spikes', 'iron_lantern'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Snow-Capped Timber', values: { colorway: 'frost_pine', accentColor: '', fenceHeight: 1.35, picketCount: 5, topTrimStyle: 'snow_drift', nightMode: false } },
        compact_min: { label: 'Low Tundra Paling', values: { colorway: 'frost_pine', accentColor: '', fenceHeight: 1.05, picketCount: 3, topTrimStyle: 'snow_drift', nightMode: false } },
        grand_max: { label: 'Tall Glacier Spikes', values: { colorway: 'glacier_slate', accentColor: '', fenceHeight: 1.75, picketCount: 7, topTrimStyle: 'ice_spikes', nightMode: false } },
        night_or_state: { label: 'Aurora Outpost Night', values: { colorway: 'aurora_outpost', accentColor: '#00E5FF', fenceHeight: 1.45, picketCount: 5, topTrimStyle: 'iron_lantern', nightMode: true } },
        alt_silhouette: { label: 'Expedition Beacon', values: { colorway: 'glacier_slate', accentColor: '#FF9E2C', fenceHeight: 1.55, picketCount: 4, topTrimStyle: 'iron_lantern', nightMode: false } }
    },
    relatedAssets: ['arctic_gate_arch', 'arctic_snow_lantern_post', 'arctic_ice_barricade', 'arctic_watchtower_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_pine', 'glacier_slate', 'aurora_outpost'], 'frost_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.05, 1.75, 1.35);
    const picketCount = clampInt(options.picketCount, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['snow_drift', 'ice_spikes', 'iron_lantern'], 'snow_drift');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frost_pine: { wood: '#8B6240', woodDark: '#5B3E28', stone: '#6E7A89', snow: '#EEF5FB', iron: '#353E49', ice: '#9EE2FA', glow: '#FF9E2C' },
        glacier_slate: { wood: '#69727D', woodDark: '#454D57', stone: '#5B6A7A', snow: '#E6F2FA', iron: '#2F3842', ice: '#8AD8F8', glow: '#FF9E2C' },
        aurora_outpost: { wood: '#765742', woodDark: '#4D382B', stone: '#5E6D7C', snow: '#EDF7FC', iron: '#2C3440', ice: '#7CE8FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        fenceW: 2.0,
        fenceH: fenceHeight,
        curbH: 0.19,
        curbD: 0.30,
        postX: 0.87,
        postW: 0.20,
        postD: 0.22,
        postH: fenceHeight - 0.08,
        capW: 0.236,
        capH: 0.075,
        capD: 0.256,
        railH: 0.092,
        railD: 0.105,
        railLowerY: 0.19 + (fenceHeight - 0.28) * 0.24,
        railUpperY: 0.19 + (fenceHeight - 0.28) * 0.76,
        picketSpan: 1.44,
        picketD: 0.056,
        picketBaseY: 0.16,
        picketH: fenceHeight - 0.24
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const aoY = [0, L.fenceH + 0.35];

    const matStone = makeMat('mat_arctic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoY, weathering: 'subtle'
    });
    const matSnow = makeMat('mat_arctic_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool', aoYRange: aoY
    });
    const matTimber = makeMat('mat_arctic_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, aoYRange: aoY, weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_arctic_timber_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04, aoYRange: aoY
    });
    const matIron = makeMat('mat_arctic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_arctic_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_arctic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_arctic_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3542';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8E6F2';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(18, 18, w - 36, h * 0.22);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARC-04', w * 0.5, h * 0.67, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arctic_timber) matByName.mat_arctic_timber.color.set(p.wood);
        if (matByName.mat_arctic_timber_dark) matByName.mat_arctic_timber_dark.color.set(p.woodDark);
        if (matByName.mat_arctic_stone) matByName.mat_arctic_stone.color.set(p.stone);
        if (matByName.mat_arctic_snow) matByName.mat_arctic_snow.color.set(p.snow);
        if (matByName.mat_arctic_iron) matByName.mat_arctic_iron.color.set(p.iron);
        if (matByName.mat_arctic_ice) matByName.mat_arctic_ice.color.set(p.ice);
        if (matByName.mat_arctic_glow) {
            matByName.mat_arctic_glow.color.set(g);
            setDayEmissive(matByName.mat_arctic_glow, g, 0.30);
            setNightEmissive(matByName.mat_arctic_glow, g, 1.65);
        }
    });

    // Primary: 2.000m flat-mating frost-stone curb plinth
    const curbMesh = markNamedPart(makeMesh(
        'fence_curb_plinth',
        makeRoundedBox(L.fenceW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    // Secondary curb ashlar stones (strictly inboard of x = +-0.90)
    const curbStoneCoords = [
        [-0.46, 0.095, L.curbD * 0.5 + 0.004, 0.28, 0.11],
        [0.34, 0.088, L.curbD * 0.5 + 0.004, 0.32, 0.10],
        [-0.28, 0.092, -(L.curbD * 0.5 + 0.004), 0.30, 0.11],
        [0.48, 0.086, -(L.curbD * 0.5 + 0.004), 0.26, 0.10]
    ];
    for (let i = 0; i < curbStoneCoords.length; i++) {
        const [sx, sy, sz, sw, sh] = curbStoneCoords[i];
        const stone = makeMesh(`curb_stone_accent_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, 0.032, 0.008, 1, 2.5)), matStone);
        stone.position.set(sx, sy, sz);
        animGroup.add(stone);
    }

    // Snow banks banked along the stone curb
    const snowBankSpecs = [
        [-0.54, L.curbH * 0.72, 0.13, 0.22, 0.10, 0.13],
        [0.14, L.curbH * 0.76, -0.12, 0.26, 0.11, 0.14],
        [0.58, L.curbH * 0.68, 0.12, 0.20, 0.09, 0.12]
    ];
    for (let i = 0; i < snowBankSpecs.length; i++) {
        const [bx, by, bz, sx, sy, sz] = snowBankSpecs[i];
        const drift = makeMesh(
            `curb_snow_drift_${i + 1}`,
            makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 101 + i * 17 }),
            matSnow
        );
        drift.position.set(bx, by, bz);
        animGroup.add(drift);
    }

    // Primary: Twin chamfered timber end posts (strictly inside |x| <= 0.988)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.018, 2, smooth));
    const postCollarGeo = makeRoundedBox(L.postW + 0.04, 0.10, L.postD + 0.04, 0.012, 1, 2.5);
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016, 2, smooth));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.052, L.postD + 0.024, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`post_${tag}`, postGeo, matTimberDark));
        post.position.set(px, 0.06 + L.postH * 0.5, 0);
        animGroup.add(post);

        const collar = makeMesh(`post_plinth_${tag}`, postCollarGeo, matStone);
        collar.position.set(px, L.curbH + 0.03, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, postCapGeo, matTimber));
        cap.position.set(px, 0.06 + L.postH + L.capH * 0.38, 0);
        animGroup.add(cap);

        const bandYs = [L.railLowerY, L.railUpperY];
        for (let bi = 0; bi < bandYs.length; bi++) {
            const band = makeMesh(`post_band_${tag}_${bi + 1}`, bandGeo, matIron);
            band.position.set(px, bandYs[bi], 0);
            animGroup.add(band);

            for (const fz of [-1, 1]) {
                const bolt = makeMesh(`post_rivet_${tag}_${bi + 1}_${fz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(px, bandYs[bi], fz * (L.postD * 0.5 + 0.014));
                animGroup.add(bolt);
            }
        }
    }
    postGeo.dispose();
    postCollarGeo.dispose();
    postCapGeo.dispose();
    bandGeo.dispose();

    // Primary: 2.000m flat-mating horizontal timber rails
    const railGeo = makeRoundedBox(L.fenceW, L.railH, L.railD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const railLower = markNamedPart(makeMesh('rail_lower', railGeo, matTimber));
    railLower.position.set(0, L.railLowerY, 0);
    const railUpper = markNamedPart(makeMesh('rail_upper', railGeo, matTimber));
    railUpper.position.set(0, L.railUpperY, 0);
    animGroup.add(railLower, railUpper);
    railGeo.dispose();

    // Secondary: Back-side diagonal cross-brace strut (adds silhouette & back_34 detail)
    makeStrutBetween(
        'rail_brace_diag',
        [-L.postX + 0.05, L.railLowerY, -0.044],
        [L.postX - 0.05, L.railUpperY, -0.044],
        0.026,
        matTimberDark,
        { embed: 0.03, radialSeg: 8, parent: animGroup }
    );

    // Structure Knob 1: Configurable pointed vertical timber pickets + iron bolts
    const picketSpacing = L.picketSpan / picketCount;
    const picketW = clamp(picketSpacing * 0.56, 0.10, 0.18, 0.13);
    const tipH = picketW * 0.62;
    const picketShape = [
        [-picketW * 0.5, 0],
        [picketW * 0.5, 0],
        [picketW * 0.5, L.picketH - tipH],
        [0, L.picketH],
        [-picketW * 0.5, L.picketH - tipH]
    ];
    const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(picketShape, L.picketD, 0.008, { axis: 'z', cornerRadius: 0.008 }));

    for (let i = 0; i < picketCount; i++) {
        const px = -L.picketSpan * 0.5 + picketSpacing * (i + 0.5);
        const tiltZ = (rand() - 0.5) * 0.045;
        const heightJitter = (rand() - 0.5) * 0.03;
        const picket = markNamedPart(makeMesh(`picket_${i + 1}`, picketGeo, i % 2 === 0 ? matTimber : matTimberDark));
        picket.position.set(px, L.picketBaseY + heightJitter, 0);
        picket.rotation.z = tiltZ;
        animGroup.add(picket);

        for (const fz of [-1, 1]) {
            const pBolt = makeMesh(`picket_bolt_${i + 1}_${fz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
            pBolt.rotation.x = Math.PI * 0.5;
            pBolt.position.set(px, L.railUpperY, fz * (L.railD * 0.5 + 0.006));
            animGroup.add(pBolt);
        }
    }
    picketGeo.dispose();
    boltGeo.dispose();

    // Tertiary: Arctic outpost sector plaque + surface decal on front upper rail
    const plaquePlate = markNamedPart(makeMesh(
        'sector_plaque_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.12, 0.022, 0.006, 1, 2.5)),
        matIron
    ));
    plaquePlate.position.set(0.32, L.railUpperY, L.railD * 0.5 + 0.012);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('sector_plaque_decal', plaquePlate, plaqueDecalMat, [0.21, 0.095], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Structure Knob 2: Top trim silhouette (snow_drift | ice_spikes | iron_lantern)
    const postTopY = 0.06 + L.postH + L.capH * 0.88;

    if (topTrimStyle === 'snow_drift') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const snowCap = markNamedPart(makeMesh(
                `snow_cap_post_${tag}`,
                makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.0, scaleX: 0.118, scaleY: 0.068, scaleZ: 0.124, seed: sgn < 0 ? 41 : 67 }),
                matSnow
            ));
            snowCap.position.set(sgn * L.postX, postTopY + 0.028, 0);
            animGroup.add(snowCap);
        }

        const snowRidge = markNamedPart(makeMesh(
            'snow_ridge_main',
            makeSmoothBlob(1.0, { wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.6, scaleX: 0.68, scaleY: 0.056, scaleZ: 0.068, seed: 83 }),
            matSnow
        ));
        snowRidge.position.set(-0.04, L.railUpperY + L.railH * 0.5 + 0.022, 0.004);
        animGroup.add(snowRidge);

        const icicleXs = [-0.48, 0.06, 0.52];
        for (let i = 0; i < icicleXs.length; i++) {
            const icLen = 0.11 + (i % 2) * 0.045;
            const icGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.022, icLen, 5)));
            const icicle = makeMesh(`snow_icicle_${i + 1}`, icGeo, matIce);
            icicle.rotation.x = Math.PI;
            icicle.position.set(icicleXs[i], L.railUpperY - L.railH * 0.5 - icLen * 0.36, L.railD * 0.32);
            animGroup.add(icicle);
            icGeo.dispose();
        }
    } else if (topTrimStyle === 'ice_spikes') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.072, 0.28, 6)));
            const spike = markNamedPart(makeMesh(`ice_cluster_post_${tag}`, cGeo, matIce));
            spike.position.set(sgn * L.postX, postTopY + 0.11, 0);
            spike.rotation.z = sgn * -0.09;
            animGroup.add(spike);
            cGeo.dispose();
        }

        const spikeXs = [-0.56, -0.26, 0.02, 0.30, 0.58];
        for (let i = 0; i < spikeXs.length; i++) {
            const sh = 0.16 + (i % 3) * 0.055;
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036, sh, 5)));
            const sp = makeMesh(`ice_spike_${i + 1}`, sGeo, matIce);
            sp.position.set(spikeXs[i], L.railUpperY + L.railH * 0.5 + sh * 0.38, 0);
            sp.rotation.z = (i - 2) * 0.06;
            animGroup.add(sp);
            sGeo.dispose();
        }
    } else {
        // iron_lantern: asymmetric arctic outpost beacon mounted on left post + iron finial on right post
        const lanternX = -L.postX;
        const lanternBaseY = postTopY - 0.01;

        const lanternCollar = makeMesh('lantern_mount_base', makeRoundedBox(0.14, 0.045, 0.14, 0.008, 1, 2.5), matIron);
        lanternCollar.position.set(lanternX, lanternBaseY + 0.015, 0);
        animGroup.add(lanternCollar);

        const lanternGlass = markNamedPart(makeMesh('lantern_glass', makeRoundedBox(0.13, 0.19, 0.13, 0.014, 1, 2.4), matIce));
        lanternGlass.position.set(lanternX, lanternBaseY + 0.125, 0);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matGlow, false));
        lanternCore.position.set(lanternX, lanternBaseY + 0.125, 0);
        animGroup.add(lanternCore);

        const barGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.21, 6);
        for (const [cx, cz] of [[-0.062, -0.062], [0.062, -0.062], [-0.062, 0.062], [0.062, 0.062]]) {
            const bar = makeMesh(`lantern_cage_${cx > 0 ? 'r' : 'l'}_${cz > 0 ? 'f' : 'b'}`, barGeo, matIron);
            bar.position.set(lanternX + cx, lanternBaseY + 0.125, cz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.135, 0.11, 4)));
        const lanternHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        lanternHood.rotation.y = Math.PI * 0.25;
        lanternHood.position.set(lanternX, lanternBaseY + 0.265, 0);
        animGroup.add(lanternHood);
        hoodGeo.dispose();

        const hoodSnow = makeMesh(
            'lantern_cap_snow',
            makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.2, scaleX: 0.072, scaleY: 0.036, scaleZ: 0.072, seed: 55 }),
            matSnow
        );
        hoodSnow.position.set(lanternX, lanternBaseY + 0.30, 0);
        animGroup.add(hoodSnow);

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056, 0)));
        const rightFinial = markNamedPart(makeMesh('post_finial_r', finialGeo, matIron));
        rightFinial.position.set(L.postX, postTopY + 0.042, 0);
        animGroup.add(rightFinial);
        finialGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_arctic_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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