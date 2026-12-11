// Asset: mount_rushmore_monument | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D World Landmark: Mount Rushmore National Memorial (Black Hills Granite Cliff + 4 Carved Busts + Grand View Terrace)
// Static Diorama Rig | Front +Z | Bottom-Center Pivot | 4-View Polish & Night Monument Uplighting

export const meta = {
    id: 'mount_rushmore_monument',
    name: 'Mount Rushmore National Memorial',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 15.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'mountain', 'rushmore', 'granite', 'memorial', 'architecture'],
    region: ['north_america'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'black_hills_granite', options: ['black_hills_granite', 'golden_sunset_stone', 'winter_frost_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasViewingTerrace: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Black Hills Granite',
            values: { colorway: 'black_hills_granite', accentColor: '', cliffHeightRatio: 1.0, hasViewingTerrace: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Natural Cliff Face',
            values: { colorway: 'black_hills_granite', accentColor: '', cliffHeightRatio: 0.88, hasViewingTerrace: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Golden Hour Memorial',
            values: { colorway: 'golden_sunset_stone', accentColor: '', cliffHeightRatio: 1.15, hasViewingTerrace: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Illumination',
            values: { colorway: 'black_hills_granite', accentColor: '#FFBE55', cliffHeightRatio: 1.02, hasViewingTerrace: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Winter Frost Ridge',
            values: { colorway: 'winter_frost_granite', accentColor: '#8FD3F4', cliffHeightRatio: 1.08, hasViewingTerrace: true, hasFloodlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['grand_canyon_overlook', 'national_park_visitor_center', 'tour_coach_bus', 'bald_eagle_monument'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['black_hills_granite', 'golden_sunset_stone', 'winter_frost_granite'], 'black_hills_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeightRatio = clamp(options.cliffHeightRatio, 0.88, 1.15, 1.0);
    const hasViewingTerrace = options.hasViewingTerrace !== undefined ? Boolean(options.hasViewingTerrace) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, cliffHeightRatio, hasViewingTerrace, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        black_hills_granite: {
            granite: '#C5BCB0',
            graniteLight: '#D8D0C4',
            graniteDark: '#7C7670',
            cragDeep: '#56524E',
            terrace: '#A49B8E',
            pine: '#2E6F40',
            bark: '#6E4726',
            bronze: '#C89B4B',
            banner: '#C93B4B',
            glow: '#FFB84D'
        },
        golden_sunset_stone: {
            granite: '#D8B794',
            graniteLight: '#E8CCA8',
            graniteDark: '#8F6E52',
            cragDeep: '#614A38',
            terrace: '#B89B7C',
            pine: '#3B7A44',
            bark: '#6B4423',
            bronze: '#D4A24C',
            banner: '#2F6FD6',
            glow: '#FF9E2C'
        },
        winter_frost_granite: {
            granite: '#BDC5CE',
            graniteLight: '#E4ECF4',
            graniteDark: '#6B7482',
            cragDeep: '#48505C',
            terrace: '#9CA6B2',
            pine: '#2A5C48',
            bark: '#5A4332',
            bronze: '#B8C4D0',
            banner: '#2F6FD6',
            glow: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.black_hills_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cliffHeightRatio,
        hasViewingTerrace,
        hasFloodlights,
        baseW: 28.0 * S,
        baseD: 18.0 * S,
        baseH: 1.6 * S,
        massifW: 24.4 * S,
        massifH: 23.6 * S * cliffHeightRatio,
        massifD: 10.6 * S,
        massifZ: -2.2 * S,
        bustRowY: 16.4 * S * cliffHeightRatio,
        bustFaceZ: 3.15 * S,
        terraceW: 19.6 * S,
        terraceD: 6.4 * S,
        terraceH: 1.9 * S,
        terraceZ: 6.2 * S,
        summitY: (1.6 + 24.8 * cliffHeightRatio) * S
    });

    const matGranite = makeMat('mat_rm_granite', 'stone_mineral', {
        color: pal.granite, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBust = makeMat('mat_rm_bust_stone', 'primary_surface', {
        color: pal.graniteLight, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matDarkRock = makeMat('mat_rm_dark_rock', 'stone_mineral', {
        color: pal.graniteDark, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matCrevice = makeMat('mat_rm_crevice', 'secondary_trim', {
        color: pal.cragDeep, roughness: 0.92, metalness: 0.04
    });
    const matTerrace = makeMat('mat_rm_terrace', 'stone_mineral', {
        color: pal.terrace, roughness: 0.82, metalness: 0.02
    });
    const matPine = makeMat('mat_rm_pine', 'cloth_accent', {
        color: pal.pine, roughness: 0.82, metalness: 0.0, microKind: 'bark'
    });
    const matBark = makeMat('mat_rm_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matBronze = makeMat('mat_rm_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBanner = makeMat('mat_rm_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_rm_uplight', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.black_hills_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rm_granite) matByName.mat_rm_granite.color.set(p.granite);
        if (matByName.mat_rm_bust_stone) matByName.mat_rm_bust_stone.color.set(p.graniteLight);
        if (matByName.mat_rm_dark_rock) matByName.mat_rm_dark_rock.color.set(p.graniteDark);
        if (matByName.mat_rm_crevice) matByName.mat_rm_crevice.color.set(p.cragDeep);
        if (matByName.mat_rm_terrace) matByName.mat_rm_terrace.color.set(p.terrace);
        if (matByName.mat_rm_pine) matByName.mat_rm_pine.color.set(p.pine);
        if (matByName.mat_rm_bark) matByName.mat_rm_bark.color.set(p.bark);
        if (matByName.mat_rm_bronze) matByName.mat_rm_bronze.color.set(p.bronze);
        if (matByName.mat_rm_banner) matByName.mat_rm_banner.color.set(p.banner);
        if (matByName.mat_rm_uplight) {
            matByName.mat_rm_uplight.color.set(g);
            setDayEmissive(matByName.mat_rm_uplight, g, 0.25);
            setNightEmissive(matByName.mat_rm_uplight, g, 1.65);
        }
    });

    // 1. Primary Foundation Plinth & Mountain Massif
    const basePlinth = markNamedPart(makeMesh(
        'rushmore_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.24 * S, 2, 2.45, 0.94)),
        matDarkRock
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.4 * S);
    animGroup.add(basePlinth);

    const massifGroup = makeGroup('rushmore_massif_group');
    animGroup.add(massifGroup);

    const mainCore = markNamedPart(makeMesh(
        'rushmore_granite_massif',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.massifW, L.massifH, L.massifD, 0.75 * S, 2, 2.35, 0.74))),
        matGranite
    ));
    mainCore.position.set(0, L.baseH + L.massifH * 0.5 - 0.35 * S, L.massifZ);
    massifGroup.add(mainCore);

    // Flanking crag buttresses & asymmetric summit peaks
    const cragSpecs = [
        ['rushmore_crag_west', -10.4, 9.8, 0.6, 7.6, 17.6, 8.8, 0.08, -0.10, matDarkRock],
        ['rushmore_crag_east', 10.6, 9.2, 0.4, 7.4, 16.4, 8.6, -0.06, 0.12, matDarkRock],
        ['rushmore_summit_west', -6.6, 22.8, -1.8, 8.2, 5.2, 6.8, 0.04, -0.08, matGranite],
        ['rushmore_summit_center', -0.4, 24.1, -2.5, 9.4, 5.8, 6.4, -0.05, 0.04, matGranite],
        ['rushmore_summit_east', 6.8, 22.2, -2.1, 7.8, 4.9, 6.6, 0.06, 0.07, matDarkRock]
    ];
    for (const [cName, cx, cy, cz, cw, ch, cd, rx, rz, cMat] of cragSpecs) {
        const g = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cw * S, ch * S * cliffHeightRatio, cd * S, 0.55 * S, 1, 2.3, 0.68)));
        const m = makeMesh(cName, g, cMat);
        m.position.set(cx * S, L.baseH + cy * S * cliffHeightRatio * 0.5 + (cy > 18 ? 8.6 * S * cliffHeightRatio : 0), cz * S);
        if (cy > 18) m.position.y = L.baseH + (cy - 1.0) * S * cliffHeightRatio;
        m.rotation.set(rx, (rand() - 0.5) * 0.08, rz);
        massifGroup.add(m);
    }

    // Back-3/4 sculpted granite strata & Hall of Records canyon recess
    const rearStrataSpecs = [
        ['rushmore_rear_strata_low', 0, 5.2, -6.9, 20.6, 9.2, 4.6, matDarkRock],
        ['rushmore_rear_strata_mid', -1.8, 12.6, -6.4, 16.4, 7.8, 4.2, matGranite],
        ['rushmore_rear_strata_high', 2.4, 17.8, -5.8, 13.8, 6.4, 3.8, matDarkRock]
    ];
    for (const [rName, rx, ry, rz, rw, rh, rd, rMat] of rearStrataSpecs) {
        const rg = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rw * S, rh * S * cliffHeightRatio, rd * S, 0.45 * S, 1, 2.35, 0.78)));
        const rm = makeMesh(rName, rg, rMat);
        rm.position.set(rx * S, L.baseH + ry * S * cliffHeightRatio, rz * S);
        massifGroup.add(rm);
    }

    const hallOfRecords = markNamedPart(makeMesh(
        'rushmore_hall_of_records',
        makeRecessedPanel(3.4 * S, 4.2 * S, 1.1 * S, 0.48 * S, 0.65 * S, 0.08 * S, { upAxis: '-z' }),
        matCrevice
    ));
    hallOfRecords.position.set(-1.8 * S, L.baseH + 12.2 * S * cliffHeightRatio, -8.55 * S);
    massifGroup.add(hallOfRecords);

    // Scree / Talus slope cascade directly under the 4 carved busts
    const screeSpecs = [
        [-9.2, 4.2, 3.6, 3.8, 2.8, 2.6, 11],
        [-5.1, 4.6, 4.1, 4.4, 3.2, 3.0, 22],
        [-0.8, 4.8, 4.3, 4.6, 3.4, 3.1, 33],
        [3.6, 4.5, 4.0, 4.2, 3.0, 2.9, 44],
        [8.4, 4.1, 3.5, 3.9, 2.7, 2.7, 55],
        [-7.0, 2.5, 5.2, 3.2, 1.9, 2.4, 66],
        [1.4, 2.6, 5.4, 3.5, 2.0, 2.5, 77],
        [7.2, 2.4, 5.0, 3.0, 1.8, 2.3, 88]
    ];
    for (let si = 0; si < screeSpecs.length; si++) {
        const [sx, sy, sz, rx, ry, rz, sSeed] = screeSpecs[si];
        const bg = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0 * S, {
            wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: rx, scaleY: ry, scaleZ: rz, seed: sSeed
        })));
        const bm = makeMesh(`rushmore_scree_boulder_${si + 1}`, bg, si % 2 === 0 ? matDarkRock : matGranite);
        bm.position.set(sx * S, L.baseH + sy * S * 0.85, sz * S);
        bm.rotation.set(0.14, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.18);
        massifGroup.add(bm);
    }

    // 2. The Four Sculpted Presidential Busts (Viewer Left-to-Right: -X -> +X)
    const bustDefs = [
        {
            key: 'washington',
            x: -7.35 * S,
            y: L.bustRowY + 0.95 * S,
            z: L.bustFaceZ + 0.35 * S,
            yaw: -0.14,
            pitch: -0.04,
            w: 3.35 * S,
            h: 4.55 * S,
            d: 3.15 * S,
            hasCollar: true,
            hairStyle: 'swept',
            hasMustache: false,
            hasGlasses: false,
            hasBeard: false
        },
        {
            key: 'jefferson',
            x: -2.45 * S,
            y: L.bustRowY + 0.35 * S,
            z: L.bustFaceZ - 0.15 * S,
            yaw: -0.08,
            pitch: -0.09,
            w: 3.10 * S,
            h: 4.30 * S,
            d: 2.85 * S,
            hasCollar: false,
            hairStyle: 'crest',
            hasMustache: false,
            hasGlasses: false,
            hasBeard: false
        },
        {
            key: 'roosevelt',
            x: 2.45 * S,
            y: L.bustRowY - 0.45 * S,
            z: L.bustFaceZ - 0.55 * S,
            yaw: 0.12,
            pitch: -0.03,
            w: 3.05 * S,
            h: 4.15 * S,
            d: 2.80 * S,
            hasCollar: false,
            hairStyle: 'parted',
            hasMustache: true,
            hasGlasses: true,
            hasBeard: false
        },
        {
            key: 'lincoln',
            x: 7.35 * S,
            y: L.bustRowY - 0.20 * S,
            z: L.bustFaceZ + 0.25 * S,
            yaw: 0.18,
            pitch: 0.02,
            w: 3.25 * S,
            h: 4.65 * S,
            d: 3.05 * S,
            hasCollar: false,
            hairStyle: 'deep_wave',
            hasMustache: false,
            hasGlasses: false,
            hasBeard: true
        }
    ];

    for (const b of bustDefs) {
        const bg = makeGroup(`rushmore_bust_${b.key}`);
        bg.position.set(b.x, b.y, b.z);
        bg.rotation.set(b.pitch, b.yaw, 0);
        massifGroup.add(bg);

        // Granite backing neck/cliff anchor bridging solidly into main massif
        const backing = makeMesh(
            `rushmore_${b.key}_backing`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 1.18, b.h * 1.12, b.d * 1.35, 0.32 * S, 1, 2.35, 0.88))),
            matGranite
        );
        backing.position.set(0, -0.15 * S, -b.d * 0.62);
        bg.add(backing);

        // Chiseled primary head block
        const head = markNamedPart(makeMesh(
            `rushmore_${b.key}_head`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w, b.h, b.d, 0.42 * S, 2, 2.4, 0.90))),
            matBust
        ));
        head.position.set(0, 0, 0);
        bg.add(head);

        // Sculpted brow ridge
        const brow = makeMesh(
            `rushmore_${b.key}_brow`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 0.82, b.h * 0.16, 0.58 * S, 0.12 * S, 1, 2.4))),
            matBust
        );
        brow.position.set(0, b.h * 0.18, b.d * 0.44);
        bg.add(brow);

        // Deep-set carved stone eye sockets (left/right)
        const eyeGeo = makeFaceted(makeRoundedBox(b.w * 0.24, b.h * 0.11, 0.28 * S, 0.06 * S, 1, 2.4));
        for (const sx of [-1, 1]) {
            const eye = makeMesh(`rushmore_${b.key}_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matCrevice);
            eye.position.set(sx * b.w * 0.22, b.h * 0.06, b.d * 0.46);
            bg.add(eye);
        }
        eyeGeo.dispose();

        // Chiseled nose bridge
        const nose = makeMesh(
            `rushmore_${b.key}_nose`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 0.22, b.h * 0.30, 0.72 * S, 0.08 * S, 1, 2.3, 0.72))),
            matBust
        );
        nose.position.set(0, -b.h * 0.04, b.d * 0.52);
        nose.rotation.x = -0.16;
        bg.add(nose);

        // Cheekbones & carved mouth shelf
        const mouth = makeMesh(
            `rushmore_${b.key}_mouth`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 0.48, b.h * 0.09, 0.34 * S, 0.05 * S, 1, 2.4))),
            matDarkRock
        );
        mouth.position.set(0, -b.h * 0.26, b.d * 0.46);
        bg.add(mouth);

        // Signature sculpted hair crown
        const hairH = b.hairStyle === 'crest' ? b.h * 0.30 : b.h * 0.26;
        const hairCrown = makeMesh(
            `rushmore_${b.key}_hair`,
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 1.10, hairH, b.d * 0.96, 0.24 * S, 1, 2.3, 0.84))),
            matBust
        );
        hairCrown.position.set(0, b.h * 0.44, -0.06 * S);
        hairCrown.rotation.z = b.hairStyle === 'parted' ? 0.08 : -0.05;
        bg.add(hairCrown);

        // Distinct individual presidential signature features
        if (b.hasCollar) {
            const collar = makeMesh(
                `rushmore_${b.key}_collar`,
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 1.52, b.h * 0.46, b.d * 0.92, 0.22 * S, 1, 2.35, 0.82))),
                matGranite
            );
            collar.position.set(0, -b.h * 0.66, -0.18 * S);
            bg.add(collar);
        }
        if (b.hasMustache) {
            const stache = makeMesh(
                `rushmore_${b.key}_mustache`,
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 0.62, b.h * 0.13, 0.44 * S, 0.08 * S, 1, 2.35))),
                matBust
            );
            stache.position.set(0, -b.h * 0.20, b.d * 0.52);
            bg.add(stache);
        }
        if (b.hasGlasses) {
            const rimGeo = new THREE.TorusGeometry(b.w * 0.14, 0.055 * S, 6, 12);
            for (const sx of [-1, 1]) {
                const rim = makeMesh(`rushmore_${b.key}_glasses_${sx > 0 ? 'l' : 'r'}`, rimGeo, matBust);
                rim.position.set(sx * b.w * 0.21, b.h * 0.06, b.d * 0.56);
                bg.add(rim);
            }
            rimGeo.dispose();
        }
        if (b.hasBeard) {
            const beard = makeMesh(
                `rushmore_${b.key}_beard`,
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w * 0.78, b.h * 0.28, 0.52 * S, 0.12 * S, 1, 2.35, 0.78))),
                matDarkRock
            );
            beard.position.set(0, -b.h * 0.42, b.d * 0.40);
            bg.add(beard);
        }
    }

    // 3. Black Hills Ponderosa Pines (Flanks, Rear Ridge & Scree Accent)
    const pineSpecs = [
        [-12.2, 1.5, 4.6, 1.15],
        [-10.6, 1.5, 6.4, 0.92],
        [-12.6, 1.5, -1.2, 1.08],
        [12.0, 1.5, 4.8, 1.18],
        [10.8, 1.5, 6.8, 0.90],
        [12.4, 1.5, -1.6, 1.05],
        [-8.6, 1.5, -7.8, 1.12],
        [7.4, 1.5, -7.6, 1.06],
        [0.8, 1.5, -8.2, 0.95]
    ];
    const trunkGeo = new THREE.CylinderGeometry(0.18 * S, 0.28 * S, 1.45 * S, 6);
    const tier1Geo = makeFaceted(new THREE.ConeGeometry(1.18 * S, 2.1 * S, 6));
    const tier2Geo = makeFaceted(new THREE.ConeGeometry(0.92 * S, 1.85 * S, 6));
    const tier3Geo = makeFaceted(new THREE.ConeGeometry(0.62 * S, 1.55 * S, 6));
    for (let pi = 0; pi < pineSpecs.length; pi++) {
        const [px, py, pz, pScale] = pineSpecs[pi];
        const pg = makeGroup(`rushmore_pine_${pi + 1}`);
        pg.position.set(px * S, py * S, pz * S);
        pg.scale.set(pScale, pScale, pScale);
        pg.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pg);

        const trunk = makeMesh(`rushmore_pine_trunk_${pi + 1}`, trunkGeo, matBark);
        trunk.position.set(0, 0.65 * S, 0);
        const c1 = makeMesh(`rushmore_pine_tier1_${pi + 1}`, tier1Geo, matPine);
        c1.position.set(0, 1.85 * S, 0);
        const c2 = makeMesh(`rushmore_pine_tier2_${pi + 1}`, tier2Geo, matPine);
        c2.position.set(0, 2.95 * S, 0);
        const c3 = makeMesh(`rushmore_pine_tier3_${pi + 1}`, tier3Geo, matPine);
        c3.position.set(0, 3.95 * S, 0);
        pg.add(trunk, c1, c2, c3);
    }
    trunkGeo.dispose(); tier1Geo.dispose(); tier2Geo.dispose(); tier3Geo.dispose();

    // 4. Grand View Terrace, Avenue of Flags & 512px Memorial Plaque (Structure Knob)
    const terraceGroup = makeGroup('rushmore_terrace_group');
    animGroup.add(terraceGroup);

    const matPlaque = makeCanvasDecal('mat_rm_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2825';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MOUNT RUSHMORE', w * 0.5, h * 0.48, w - 72);
        ctx2d.fillStyle = '#EAE4D8';
        ctx2d.font = '600 26px sans-serif';
        ctx2d.fillText('NATIONAL MEMORIAL · 1927–1941', w * 0.5, h * 0.78, w - 72);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });

    let frontEntryZ = L.baseD * 0.5 + 0.15 * S;
    let terraceDeckMesh = basePlinth;

    if (hasViewingTerrace) {
        const terraceDeck = markNamedPart(makeMesh(
            'rushmore_grand_terrace',
            bakeConvexEdgeHighlight(makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.16 * S, 2, 2.5)),
            matTerrace
        ));
        terraceDeck.position.set(0, L.terraceH * 0.5, L.terraceZ);
        terraceGroup.add(terraceDeck);
        terraceDeckMesh = terraceDeck;

        const stairStep1 = makeMesh(
            'rushmore_terrace_step_1',
            makeRoundedBox(7.2 * S, 0.52 * S, 1.4 * S, 0.08 * S, 1, 2.5),
            matGranite
        );
        stairStep1.position.set(0, 0.26 * S, L.terraceZ + L.terraceD * 0.5 + 0.62 * S);
        const stairStep2 = makeMesh(
            'rushmore_terrace_step_2',
            makeRoundedBox(6.4 * S, 1.04 * S, 0.88 * S, 0.08 * S, 1, 2.5),
            matGranite
        );
        stairStep2.position.set(0, 0.52 * S, L.terraceZ + L.terraceD * 0.5 + 0.24 * S);
        terraceGroup.add(stairStep1, stairStep2);

        // Front monument plaque pedestal (stepped cleanly in Z to avoid coplanar overlap)
        const plaqueWall = markNamedPart(makeMesh(
            'rushmore_plaque_wall',
            makeRoundedBox(4.8 * S, 1.45 * S, 0.72 * S, 0.10 * S, 1, 2.5),
            matDarkRock
        ));
        plaqueWall.position.set(0, L.terraceH + 0.68 * S, L.terraceZ + L.terraceD * 0.5 - 0.52 * S);
        terraceGroup.add(plaqueWall);

        mountSurfaceDecal('rushmore_memorial_plaque', plaqueWall, matPlaque, [3.8 * S, 1.08 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.020 * S, parent: terraceGroup
        });

        // Avenue of Flags: 4 stone pylons + bronze flagpoles + waving banners
        const pylonGeo = makeRoundedBox(0.92 * S, 2.35 * S, 0.92 * S, 0.10 * S, 1, 2.5);
        const capGeo = makeRoundedBox(1.06 * S, 0.24 * S, 1.06 * S, 0.05 * S, 1, 2.5);
        const poleGeo = new THREE.CylinderGeometry(0.055 * S, 0.075 * S, 3.8 * S, 8);
        const finialGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
        const flagGeo = makeSubdividedSheet(1.35 * S, 0.78 * S, 0.03 * S, {
            segX: 6, segY: 3, curveZ: 0.14 * S, pleatAmp: 0.05 * S, pleatCount: 2, centered: false
        });

        const flagXs = [-7.8, -4.4, 4.4, 7.8];
        for (let fi = 0; fi < flagXs.length; fi++) {
            const fx = flagXs[fi] * S;
            const fz = L.terraceZ + 1.45 * S;
            const pylon = makeMesh(`rushmore_flag_pylon_${fi + 1}`, pylonGeo, matGranite);
            pylon.position.set(fx, L.terraceH + 1.12 * S, fz);
            const cap = makeMesh(`rushmore_flag_cap_${fi + 1}`, capGeo, matBronze);
            cap.position.set(fx, L.terraceH + 2.34 * S, fz);
            const pole = makeMesh(`rushmore_flag_pole_${fi + 1}`, poleGeo, matBronze);
            pole.position.set(fx, L.terraceH + 4.15 * S, fz);
            const finial = makeMesh(`rushmore_flag_finial_${fi + 1}`, finialGeo, matBronze);
            finial.position.set(fx, L.terraceH + 6.12 * S, fz);
            const flag = makeMesh(`rushmore_flag_banner_${fi + 1}`, flagGeo, matBanner);
            flag.position.set(fx + 0.04 * S, L.terraceH + 5.90 * S, fz);
            flag.rotation.y = fi < 2 ? 0.22 : -0.22;
            terraceGroup.add(pylon, cap, pole, finial, flag);
        }
        pylonGeo.dispose(); capGeo.dispose(); poleGeo.dispose(); finialGeo.dispose(); flagGeo.dispose();

        // Terrace overlook bronze handrails
        for (const sx of [-1, 1]) {
            const railStart = [sx * 4.4 * S, L.terraceH + 0.92 * S, L.terraceZ + L.terraceD * 0.5 - 0.35 * S];
            const railEnd = [sx * 9.2 * S, L.terraceH + 0.92 * S, L.terraceZ + L.terraceD * 0.5 - 0.35 * S];
            makeStrutBetween(`rushmore_terrace_rail_${sx > 0 ? 'l' : 'r'}`, railStart, railEnd, 0.06 * S, matBronze, {
                embed: 0.04 * S, radialSeg: 6, parent: terraceGroup
            });
            for (const px of [6.8, 9.1]) {
                makeStrutBetween(
                    `rushmore_terrace_post_${sx > 0 ? 'l' : 'r'}_${px}`,
                    [sx * px * S, L.terraceH - 0.05 * S, L.terraceZ + L.terraceD * 0.5 - 0.35 * S],
                    [sx * px * S, L.terraceH + 0.96 * S, L.terraceZ + L.terraceD * 0.5 - 0.35 * S],
                    0.06 * S,
                    matBronze,
                    { embed: 0.04 * S, radialSeg: 6, parent: terraceGroup }
                );
            }
        }

        frontEntryZ = L.terraceZ + L.terraceD * 0.5 + 1.45 * S;
    } else {
        // Mount plaque directly on the base granite plinth when terrace is hidden
        mountSurfaceDecal('rushmore_memorial_plaque', basePlinth, matPlaque, [3.8 * S, 1.08 * S], {
            face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.020 * S, parent: animGroup
        });
    }

    // 5. Monument Floodlight Banks & Bollards (Structure Knob + Night Atmosphere)
    if (hasFloodlights) {
        const housingGeo = makeRoundedBox(0.95 * S, 0.68 * S, 0.85 * S, 0.08 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.76 * S, 0.34 * S, 0.22 * S, 0.05 * S, 1, 2.5);
        const floodRatios = [
            [-0.78, -0.68],
            [-0.28, -0.68],
            [0.28, -0.68],
            [0.78, -0.68]
        ];
        for (let li = 0; li < floodRatios.length; li++) {
            const [xr, zr] = floodRatios[li];
            const host = hasViewingTerrace ? terraceDeckMesh : basePlinth;
            const box = makeMesh(`rushmore_flood_housing_${li + 1}`, housingGeo, matCrevice);
            placeOnPlinth(box, host, { xRatio: xr, zRatio: hasViewingTerrace ? zr : 0.82, margin: 0.45 * S, embed: 0.06 * S });
            box.rotation.x = -0.35;
            animGroup.add(box);

            const lens = makeMesh(`rushmore_flood_lens_${li + 1}`, lensGeo, matGlow, false);
            lens.position.set(box.position.x, box.position.y + 0.14 * S, box.position.z - 0.34 * S);
            lens.rotation.x = -0.35;
            animGroup.add(lens);
        }
        housingGeo.dispose(); lensGeo.dispose();
    }

    // 6. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, hasViewingTerrace ? 0.52 * S : L.baseH, frontEntryZ], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [-0.4 * S, L.summitY + 0.35 * S, -2.5 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(massifGroup, { name: 'col_rushmore_massif', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasViewingTerrace) {
        addAutoCollider(terraceGroup, { name: 'col_rushmore_terrace', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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