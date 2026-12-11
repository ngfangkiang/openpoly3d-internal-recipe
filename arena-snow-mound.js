// Asset: arena_snow_mound | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Fortified winter arena snow cover mound with glacial boulders, timber barricade, skinned pennant, lantern & ice crystals.

export const meta = {
    id: 'arena_snow_mound',
    name: 'Arena Snow Mound',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'arena_prop', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['snow', 'mound', 'arena', 'cover', 'winter', 'arctic', 'tundra', 'barricade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_blue', options: ['glacial_blue', 'alpine_crimson', 'aurora_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundWidth: { type: 'number', group: 'proportion', default: 2.4, min: 1.9, max: 2.9, step: 0.25 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasArenaFortification: { type: 'boolean', group: 'structure', default: true },
        hasIceCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacial Arena Cover',
            values: { colorway: 'glacial_blue', accentColor: '', moundWidth: 2.4, scale: 1.0, hasArenaFortification: true, hasIceCrystals: true, nightMode: false }
        },
        compact_min: {
            label: 'Natural Snowdrift',
            values: { colorway: 'glacial_blue', accentColor: '', moundWidth: 1.9, scale: 0.85, hasArenaFortification: false, hasIceCrystals: false, nightMode: false }
        },
        grand_max: {
            label: 'Fortified Frost Berm',
            values: { colorway: 'alpine_crimson', accentColor: '', moundWidth: 2.9, scale: 1.15, hasArenaFortification: true, hasIceCrystals: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Night Beacon',
            values: { colorway: 'aurora_mint', accentColor: '#00E5FF', moundWidth: 2.4, scale: 1.05, hasArenaFortification: true, hasIceCrystals: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Timber Snow Barricade',
            values: { colorway: 'alpine_crimson', accentColor: '#FF9E2C', moundWidth: 2.65, scale: 1.0, hasArenaFortification: true, hasIceCrystals: false, nightMode: false }
        }
    },
    relatedAssets: ['winter_snowball_turret', 'frozen_arena_pillar', 'arctic_campfire_pit', 'snow_fort_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_blue', 'alpine_crimson', 'aurora_mint'], 'glacial_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundWidth = clamp(options.moundWidth, 1.9, 2.9, 2.4);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasArenaFortification = options.hasArenaFortification !== undefined ? Boolean(options.hasArenaFortification) : true;
    const hasIceCrystals = options.hasIceCrystals !== undefined ? Boolean(options.hasIceCrystals) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, moundWidth, scale: S, hasArenaFortification, hasIceCrystals, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_blue: { snow: '#EEF5FB', snowShadow: '#DCEAF7', rock: '#6D7E94', timber: '#8D5F39', banner: '#2F6FD6', ice: '#8AD8FF', glow: '#FF9E2C' },
        alpine_crimson: { snow: '#F2F6FA', snowShadow: '#E2E9F2', rock: '#68717E', timber: '#7A4D2B', banner: '#C93B4B', ice: '#9EE0FF', glow: '#FFAE38' },
        aurora_mint: { snow: '#EBF7F8', snowShadow: '#D4EEF0', rock: '#5C7785', timber: '#7E5A3E', banner: '#2E8F72', ice: '#76F0E6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundW: moundWidth * S,
        moundH: 1.12 * S,
        moundD: 1.62 * S,
        baseH: 0.14 * S,
        backShelfTopY: 0.34 * S,
        barricadeY: 0.72 * S,
        barricadeZ: 0.24 * S,
        poleX: moundWidth * 0.36 * S,
        poleZ: -0.26 * S,
        poleH: 2.08 * S,
        rPole: 0.048 * S,
        rPost: 0.068 * S,
        rLantern: 0.11 * S,
        rBall: 0.105 * S,
        rCrystal: 0.115 * S
    });

    const matSnow = makeMat('mat_snow_main', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.74, aoTop: 1.0, weathering: roleProfile.weatheringPreset || 'none'
    });
    const matSnowPack = makeMat('mat_snow_packed', 'secondary_trim', {
        color: pal.snowShadow, roughness: 0.82, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.70, aoTop: 0.98
    });
    const matRock = makeMat('mat_glacial_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.62, aoTop: 1.0
    });
    const matTimber = makeMat('mat_arena_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.0
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIce = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_main) matByName.mat_snow_main.color.set(p.snow);
        if (matByName.mat_snow_packed) matByName.mat_snow_packed.color.set(p.snowShadow);
        if (matByName.mat_glacial_rock) matByName.mat_glacial_rock.color.set(p.rock);
        if (matByName.mat_arena_timber) matByName.mat_arena_timber.color.set(p.timber);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.ice);
        if (matByName.mat_arena_glow) {
            matByName.mat_arena_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_glow, g, 0.20);
            setNightEmissive(matByName.mat_arena_glow, g, 1.45);
        }
    });

    const moundGroup = [];

    // 1. Grounded snow plinth pad (bottom cleanly at y = 0)
    const basePlinth = markNamedPart(makeMesh(
        'snow_base_plinth',
        makeRoundedBox(L.moundW * 1.06, L.baseH, L.moundD * 1.04, 0.065 * S, 2, 2.35),
        matSnowPack
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    moundGroup.push(basePlinth);

    // 2. Sculpted crescent snow mound core via implicit metaballs
    const halfSpanX = L.moundW * 0.34;
    const coreGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.44 * S, 0.14 * S], rx: L.moundW * 0.34, ry: 0.44 * S, rz: 0.56 * S },
        { op: 'add', pos: [-halfSpanX, 0.34 * S, -0.04 * S], rx: L.moundW * 0.24, ry: 0.34 * S, rz: 0.44 * S },
        { op: 'add', pos: [halfSpanX, 0.36 * S, -0.02 * S], rx: L.moundW * 0.25, ry: 0.36 * S, rz: 0.46 * S },
        { op: 'add', pos: [0.06 * S, 0.68 * S, 0.08 * S], rx: L.moundW * 0.26, ry: 0.32 * S, rz: 0.38 * S },
        { op: 'sub', pos: [-0.04 * S, 0.52 * S, -0.56 * S], rx: L.moundW * 0.24, ry: 0.36 * S, rz: 0.34 * S }
    ], { resolution: 18, blend: 0.22 * S, noiseAmp: 0.018 * S, noiseFreq: 2.2, seed: 17 });
    const moundCore = markNamedPart(makeMesh('snow_mound_core', coreGeo, matSnow));
    moundCore.position.set(0, 0.06 * S, 0);
    animGroup.add(moundCore);
    moundGroup.push(moundCore);

    // 3. Layered vinyl snowdrift pillows (front, flanks, crest & rear cover shelf)
    const driftSpecs = [
        ['snow_drift_front_l', -L.moundW * 0.28, 0.24 * S, 0.44 * S, 0.38 * S, 1.35, 0.62, 0.92, 0.12],
        ['snow_drift_front_r', L.moundW * 0.26, 0.22 * S, 0.46 * S, 0.36 * S, 1.28, 0.58, 0.88, -0.14],
        ['snow_drift_flank_l', -L.moundW * 0.44, 0.20 * S, 0.06 * S, 0.34 * S, 1.15, 0.56, 1.12, 0.25],
        ['snow_drift_flank_r', L.moundW * 0.43, 0.21 * S, 0.04 * S, 0.35 * S, 1.18, 0.58, 1.10, -0.22],
        ['snow_crest_cap_c', -0.05 * S, 0.84 * S, 0.08 * S, 0.32 * S, 1.55, 0.58, 0.88, 0.06],
        ['snow_crest_cap_l', -L.moundW * 0.25, 0.68 * S, -0.02 * S, 0.26 * S, 1.32, 0.55, 0.84, 0.18],
        ['snow_crest_cap_r', L.moundW * 0.27, 0.72 * S, 0.00 * S, 0.27 * S, 1.28, 0.56, 0.86, -0.16],
        ['snow_back_shelf', -0.04 * S, 0.20 * S, -0.46 * S, 0.34 * S, 1.65, 0.44, 0.95, 0.04]
    ];
    for (const [idx, [dName, dx, dy, dz, rBase, sx, sy, sz, ry]] of driftSpecs.entries()) {
        const dGeo = makeSmoothBlob(rBase, { wSeg: 12, hSeg: 9, amp: 0.07, freq: 2.0, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + idx * 7 });
        const dMesh = makeMesh(dName, dGeo, idx === 7 ? matSnowPack : matSnow);
        dMesh.position.set(dx, dy, dz);
        dMesh.rotation.set((rand() - 0.5) * 0.05, ry, (rand() - 0.5) * 0.05);
        animGroup.add(dMesh);
        moundGroup.push(dMesh);
    }

    // 4. Embedded chiseled glacial boulders & rim pebbles (all strictly bottom >= 0.02*S)
    const boulderSpecs = [
        ['glacial_boulder_fr', L.moundW * 0.38, 0.25 * S, 0.38 * S, 0.24 * S, 1.22, 0.92, 1.05, 0.42],
        ['glacial_boulder_fl', -L.moundW * 0.40, 0.22 * S, 0.32 * S, 0.21 * S, 1.12, 0.88, 0.98, -0.35],
        ['glacial_boulder_bl', -L.moundW * 0.34, 0.24 * S, -0.44 * S, 0.23 * S, 1.18, 0.95, 0.92, 0.65],
        ['glacial_boulder_br', L.moundW * 0.32, 0.20 * S, -0.42 * S, 0.19 * S, 1.15, 0.86, 1.02, -0.58]
    ];
    for (const [bi, [bName, bx, by, bz, rB, sx, sy, sz, ry]] of boulderSpecs.entries()) {
        const rawRock = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], rx: rB * sx, ry: rB * sy, rz: rB * sz },
            { op: 'add', pos: [rB * 0.35, -rB * 0.14, rB * 0.18], rx: rB * 0.62, ry: rB * 0.58, rz: rB * 0.66 }
        ], { resolution: 11, blend: 0.05 * S, noiseAmp: 0.022 * S, seed: 80 + bi * 13 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.10, 0.22);
        const rockMesh = markNamedPart(makeMesh(bName, rockGeo, matRock));
        rockMesh.position.set(bx, by, bz);
        rockMesh.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(rockMesh);
    }

    const pebbleCoords = [
        [0.18 * L.moundW, 0.11 * S, 0.66 * S, 0.095 * S],
        [-0.22 * L.moundW, 0.10 * S, 0.64 * S, 0.085 * S],
        [0.44 * L.moundW, 0.10 * S, -0.18 * S, 0.090 * S],
        [-0.45 * L.moundW, 0.11 * S, -0.16 * S, 0.092 * S]
    ];
    for (const [pi, [px, py, pz, rP]] of pebbleCoords.entries()) {
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rP, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 140 + pi * 9 })), 0.08, 0.25);
        const peb = makeMesh(`frost_pebble_${pi + 1}`, pebGeo, matRock);
        peb.position.set(px, py, pz);
        peb.rotation.y = pi * 1.1;
        animGroup.add(peb);
    }

    // 5. Optional Arena Timber Fortification, Crest Plaque, Skinned Pennant & Lantern
    const barricadeMeshes = [];
    if (hasArenaFortification) {
        const spanW = L.moundW * 0.64;
        const postCount = 4;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, 0.86 * S, L.rPost * 2, 0.028 * S, 2, 2.45, 0.92));
        const bandGeo = makeRoundedBox(L.rPost * 2.16, 0.065 * S, L.rPost * 2.16, 0.014 * S, 1, 2.5);
        for (let i = 0; i < postCount; i++) {
            const frac = (i / (postCount - 1)) - 0.5;
            const px = frac * spanW;
            const pz = L.barricadeZ - Math.abs(frac) * 0.26 * S;
            const postHOffset = (i === 1 || i === 2) ? 0.08 * S : 0;
            const post = markNamedPart(makeMesh(`barricade_post_${i + 1}`, postGeo, matTimber));
            post.position.set(px, 0.68 * S + postHOffset, pz);
            post.rotation.set(-0.08, -frac * 0.35, (rand() - 0.5) * 0.06);
            animGroup.add(post);
            barricadeMeshes.push(post);

            const band = makeMesh(`post_iron_band_${i + 1}`, bandGeo, matIron);
            band.position.set(px, 0.94 * S + postHOffset, pz - 0.015 * S);
            band.rotation.copy(post.rotation);
            animGroup.add(band);
        }
        postGeo.dispose();
        bandGeo.dispose();

        const plankW = spanW * 1.06;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.165 * S, 0.075 * S, 0.022 * S, 2, 2.45));
        for (let row = 0; row < 2; row++) {
            const py = 0.78 * S + row * 0.21 * S;
            const pz = L.barricadeZ + 0.06 * S - row * 0.018 * S;
            const plank = markNamedPart(makeMesh(`barricade_plank_${row + 1}`, plankGeo, matTimber));
            plank.position.set(0, py, pz);
            plank.rotation.set(-0.08, 0, (row === 0 ? 0.018 : -0.014));
            animGroup.add(plank);
            barricadeMeshes.push(plank);
        }
        plankGeo.dispose();

        // Chunky brass bolts across timber planks
        const rivetGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.028 * S, 0.014 * S, 1, 2.4);
        for (const [ri, rx] of [-spanW * 0.44, 0, spanW * 0.44].entries()) {
            for (let row = 0; row < 2; row++) {
                const riv = makeMesh(`plank_rivet_${ri * 2 + row + 1}`, rivetGeo, matBrass);
                riv.position.set(rx, 0.78 * S + row * 0.21 * S, L.barricadeZ + 0.105 * S - row * 0.018 * S);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        // Front Arena Crest Shield Plaque + 512px Snowflake Emblem Decal
        const plaqueMesh = markNamedPart(makeMesh(
            'arena_plaque_disc',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.42 * S, 0.056 * S, 0.11 * S, 2, 2.4)),
            matIron
        ));
        plaqueMesh.position.set(0, 0.89 * S, L.barricadeZ + 0.115 * S);
        plaqueMesh.rotation.x = -0.08;
        animGroup.add(plaqueMesh);

        const emblemMat = makeCanvasDecal('mat_arena_emblem', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
            ctx2d.fillStyle = pal.banner;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.lineWidth = w * 0.045;
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.stroke();
            ctx2d.strokeStyle = '#EEF5FB';
            ctx2d.lineWidth = w * 0.036;
            ctx2d.lineCap = 'round';
            for (let k = 0; k < 6; k++) {
                const a = (k * Math.PI) / 3;
                const x1 = cx + Math.cos(a) * rad * 0.66;
                const y1 = cy + Math.sin(a) * rad * 0.66;
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.lineTo(x1, y1);
                ctx2d.stroke();
                const bx = cx + Math.cos(a) * rad * 0.42;
                const by = cy + Math.sin(a) * rad * 0.42;
                for (const sgn of [-1, 1]) {
                    const ba = a + sgn * 0.65;
                    ctx2d.beginPath();
                    ctx2d.moveTo(bx, by);
                    ctx2d.lineTo(bx + Math.cos(ba) * rad * 0.22, by + Math.sin(ba) * rad * 0.22);
                    ctx2d.stroke();
                }
            }
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.16 });
        mountSurfaceDecal('arena_plaque_decal', plaqueMesh, emblemMat, [0.34 * S, 0.34 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Asymmetric Arena Flagpole + Skinned Flowing Pennant + Hanging Frost Lantern
        const poleBaseY = 0.28 * S;
        const poleMast = markNamedPart(makeMesh(
            'flag_pole_mast',
            makeLatheProfile([
                [0, 0], [L.rPole * 1.45, 0], [L.rPole * 1.25, 0.18 * S],
                [L.rPole * 0.92, L.poleH - 0.12 * S], [L.rPole * 0.78, L.poleH], [0, L.poleH]
            ], 10),
            matTimber
        ));
        poleMast.position.set(L.poleX, poleBaseY, L.poleZ);
        animGroup.add(poleMast);
        barricadeMeshes.push(poleMast);

        const finialMesh = makeMesh(
            'flag_pole_finial',
            makeLatheProfile([
                [0, 0], [L.rPole * 1.1, 0.02 * S], [L.rPole * 1.65, 0.09 * S],
                [L.rPole * 0.6, 0.17 * S], [0, 0.24 * S]
            ], 10),
            matBrass
        );
        finialMesh.position.set(L.poleX, poleBaseY + L.poleH - 0.02 * S, L.poleZ);
        animGroup.add(finialMesh);

        const flagAttachY = poleBaseY + L.poleH - 0.34 * S;
        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [L.poleX, flagAttachY, L.poleZ], {
            role: 'cloth_banner', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagW = 0.76 * S;
        const flagH = 0.38 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.016 * S, {
            segX: 9, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
            curveZ: 0.05 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5 - 0.02 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('arena_flag_cloth', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true,
            parent: flagPivot, ignoreGroundAlign: true, shadow: true
        });
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);

        // Hanging Frost Lantern bracketed off the flagpole (facing inward/front-right)
        const armY = poleBaseY + L.poleH - 0.76 * S;
        const lantX = L.poleX - 0.32 * S;
        const lantZ = L.poleZ + 0.08 * S;
        makeStrutBetween('lantern_bracket_arm', [L.poleX, armY, L.poleZ], [lantX, armY + 0.04 * S, lantZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_bracket_brace', [L.poleX, armY - 0.24 * S, L.poleZ], [L.poleX - 0.20 * S, armY + 0.02 * S, L.poleZ + 0.05 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lantTopY = armY - 0.14 * S;
        makeStrutBetween('lantern_chain', [lantX, armY + 0.03 * S, lantZ], [lantX, lantTopY, lantZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lantCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.25, 0], [L.rLantern * 0.95, 0.07 * S], [L.rLantern * 0.32, 0.11 * S], [0, 0.13 * S]
        ], 8), matIron);
        lantCap.position.set(lantX, lantTopY - 0.11 * S, lantZ);
        const lantCore = markNamedPart(makeMesh('lantern_core_glass', makeRoundedBox(L.rLantern * 1.45, 0.20 * S, L.rLantern * 1.45, 0.03 * S, 2, 2.4), matGlow, false));
        lantCore.position.set(lantX, lantTopY - 0.20 * S, lantZ);
        const lantBase = makeMesh('lantern_base', makeLatheProfile([
            [0, 0], [L.rLantern * 0.55, 0], [L.rLantern * 1.05, 0.05 * S], [0, 0.06 * S]
        ], 8), matIron);
        lantBase.position.set(lantX, lantTopY - 0.34 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantBase);
    }

    // 6. Optional Glacial Ice Crystal Cluster + Rear Snowball Ammo Pyramid
    if (hasIceCrystals) {
        const crystalSpecs = [
            ['ice_crystal_1', L.moundW * 0.42, 0.34 * S, 0.32 * S, 0.62 * S, L.rCrystal, 0.18, 0.25, -0.26],
            ['ice_crystal_2', L.moundW * 0.36, 0.32 * S, 0.46 * S, 0.44 * S, L.rCrystal * 0.78, 0.32, 0.85, -0.14],
            ['ice_crystal_3', L.moundW * 0.48, 0.26 * S, 0.22 * S, 0.38 * S, L.rCrystal * 0.72, -0.12, -0.45, -0.42],
            ['ice_crystal_4', -L.moundW * 0.42, 0.30 * S, 0.26 * S, 0.46 * S, L.rCrystal * 0.80, 0.16, -0.60, 0.32],
            ['ice_crystal_5', -L.moundW * 0.38, 0.24 * S, 0.38 * S, 0.32 * S, L.rCrystal * 0.65, 0.28, 0.40, 0.22]
        ];
        for (const [cName, cx, cy, cz, cH, rC, rx, ry, rz] of crystalSpecs) {
            const rawShard = makeLatheProfile([
                [0, 0], [rC * 0.82, 0], [rC * 1.0, cH * 0.28], [rC * 0.76, cH * 0.74], [0, cH]
            ], 6);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard), 0.14, 0.20);
            const shard = markNamedPart(makeMesh(cName, shardGeo, matIce));
            shard.position.set(cx, cy, cz);
            shard.rotation.set(rx, ry, rz);
            animGroup.add(shard);
        }

        // Subtle inner frost glow core inside hero ice crystal for night_or_state
        const coreGlowGeo = makeFaceted(makeLatheProfile([
            [0, 0], [L.rCrystal * 0.38, 0.06 * S], [L.rCrystal * 0.44, 0.22 * S], [0, 0.42 * S]
        ], 6));
        const frostCore = makeMesh('ice_crystal_core_glow', coreGlowGeo, matGlow, false);
        frostCore.position.set(L.moundW * 0.42, 0.38 * S, 0.32 * S);
        frostCore.rotation.set(0.18, 0.25, -0.26);
        animGroup.add(frostCore);

        // Rear sheltered cover pocket: wooden snow-tray + 5 plump snowballs
        const trayX = -0.10 * S, trayZ = -0.48 * S, trayY = L.backShelfTopY - 0.02 * S;
        const ammoTray = markNamedPart(makeMesh(
            'ammo_crate_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.075 * S, 0.46 * S, 0.02 * S, 2, 2.45)),
            matTimber
        ));
        ammoTray.position.set(trayX, trayY, trayZ);
        ammoTray.rotation.y = 0.14;
        animGroup.add(ammoTray);

        const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, seed: 202 });
        const ballOffsets = [
            [-0.11 * S, 0.10 * S, -0.08 * S],
            [0.11 * S, 0.10 * S, -0.06 * S],
            [-0.10 * S, 0.10 * S, 0.10 * S],
            [0.10 * S, 0.10 * S, 0.11 * S],
            [0.00 * S, 0.24 * S, 0.02 * S]
        ];
        for (const [si, [ox, oy, oz]] of ballOffsets.entries()) {
            const ball = makeMesh(`snowball_ammo_${si + 1}`, ballGeo, matSnow);
            ball.position.set(trayX + ox, trayY + oy, trayZ + oz);
            animGroup.add(ball);
        }
        ballGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseH, L.moundD * 0.52], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.moundH + 0.04 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [-0.10 * S, L.backShelfTopY + 0.04 * S, -0.48 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(moundGroup, { name: 'col_mound_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasArenaFortification && barricadeMeshes.length > 0) {
        addAutoCollider(barricadeMeshes, { name: 'col_barricade_crest', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}