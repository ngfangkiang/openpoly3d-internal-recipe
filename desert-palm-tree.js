// Asset: desert_palm_tree | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl Chibi Desert Oasis Palm

export const meta = {
    id: 'desert_palm_tree',
    name: 'Desert Oasis Palm Tree',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_sway', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['nature', 'tree', 'palm', 'desert', 'oasis', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oasis_lush', options: ['oasis_lush', 'sun_bleached', 'golden_dusk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.4, step: 0.4 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasOasisDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oasis Date Palm', values: { colorway: 'oasis_lush', accentColor: '', trunkHeight: 4.8, foliageSpread: 1.0, hasOasisDetails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Dune Palm', values: { colorway: 'sun_bleached', accentColor: '', trunkHeight: 3.6, foliageSpread: 0.85, hasOasisDetails: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Oasis Palm', values: { colorway: 'oasis_lush', accentColor: '', trunkHeight: 6.4, foliageSpread: 1.25, hasOasisDetails: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Oasis', values: { colorway: 'golden_dusk', accentColor: '#FF9E2C', trunkHeight: 5.2, foliageSpread: 1.05, hasOasisDetails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Windblown Tall Palm', values: { colorway: 'sun_bleached', accentColor: '#FF9E2C', trunkHeight: 5.6, foliageSpread: 1.15, hasOasisDetails: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_well', 'arid_cactus_cluster', 'arabian_market_stall', 'desert_sand_ruins_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, mountPivotAtLocal, registerJoint,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oasis_lush', 'sun_bleached', 'golden_dusk'], 'oasis_lush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.4, 4.8);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasOasisDetails = options.hasOasisDetails !== undefined ? Boolean(options.hasOasisDetails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, hasOasisDetails, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oasis_lush: {
            sand: '#E4C488', stone: '#C59B6D', bark: '#8E623C', barkRing: '#6E492B',
            frondDark: '#2F7D44', frondLight: '#58A84E', dates: '#D8832A',
            terracotta: '#B85D3B', glow: '#FF9E2C'
        },
        sun_bleached: {
            sand: '#EAD3A4', stone: '#CDB08C', bark: '#9E7854', barkRing: '#7B5C3E',
            frondDark: '#50854B', frondLight: '#7EAE5B', dates: '#C97B2E',
            terracotta: '#C4734C', glow: '#FFB84D'
        },
        golden_dusk: {
            sand: '#D9AE73', stone: '#A97E58', bark: '#7D5132', barkRing: '#5B3922',
            frondDark: '#2A6A42', frondLight: '#4D8E49', dates: '#E07A22',
            terracotta: '#A74B32', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oasis_lush;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        plinthH: 0.28 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.28 * S,
        rTrunkMid: 0.20 * S,
        rTrunkTop: 0.16 * S,
        leanX: 0.52 * S,
        leanZ: 0.24 * S,
        rCrown: 0.24 * S,
        frondLenLower: 2.05 * foliageSpread * S,
        frondLenUpper: 1.48 * foliageSpread * S,
        frondHalfW: 0.34 * foliageSpread * S,
        rDate: 0.055 * S,
        rLantern: 0.12 * S
    });

    const matSand = makeMat('mat_palm_sand', 'primary_surface', { color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_palm_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matBarkRing = makeMat('mat_palm_bark_ring', 'wood_natural', { color: pal.barkRing, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matFrondDark = makeMat('mat_palm_frond_dark', 'primary_surface', { color: pal.frondDark, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matFrondLight = makeMat('mat_palm_frond_light', 'primary_surface', { color: pal.frondLight, roughness: 0.54, metalness: 0.02, microKind: 'cloth_fold' });
    const matDates = makeMat('mat_palm_dates', 'organic_skin', { color: pal.dates, roughness: 0.30, metalness: 0.04 });
    const matTerracotta = makeMat('mat_palm_terracotta', 'secondary_trim', { color: pal.terracotta, roughness: 0.72, metalness: 0.03, microKind: 'stone' });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matLanternGlow = makeMat('mat_palm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oasis_lush;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_stone) matByName.mat_palm_stone.color.set(p.stone);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_ring) matByName.mat_palm_bark_ring.color.set(p.barkRing);
        if (matByName.mat_palm_frond_dark) matByName.mat_palm_frond_dark.color.set(p.frondDark);
        if (matByName.mat_palm_frond_light) matByName.mat_palm_frond_light.color.set(p.frondLight);
        if (matByName.mat_palm_dates) matByName.mat_palm_dates.color.set(p.dates);
        if (matByName.mat_palm_terracotta) matByName.mat_palm_terracotta.color.set(p.terracotta);
        if (matByName.mat_palm_lantern_glow) {
            matByName.mat_palm_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_palm_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_palm_lantern_glow, g, 1.55);
        }
    });

    // 1. Rounded miniature desert sand plinth + stepped sandstone collar
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.96, L.plinthH * 0.72],
        [L.rPlinth * 0.80, L.plinthH * 0.94],
        [L.rPlinth * 0.42, L.plinthH * 1.08],
        [0, L.plinthH * 1.14]
    ], 22);
    const plinthMesh = markNamedPart(makeMesh('desert_sand_plinth', plinthGeo, matSand));
    animGroup.add(plinthMesh);

    const rimGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rPlinth * 1.03, 0.008 * S],
        [L.rPlinth * 1.05, L.plinthH * 0.24],
        [L.rPlinth * 0.99, L.plinthH * 0.42],
        [0, L.plinthH * 0.42]
    ], 22);
    const plinthRim = makeMesh('desert_plinth_rim', rimGeo, matStone);
    animGroup.add(plinthRim);

    // 2. Curved leaning palm trunk with flared roots & stacked leaf-scar rings
    const trunkBaseY = L.plinthH * 0.78;
    const evalTrunkPoint = (t) => {
        const x = L.leanX * Math.pow(t, 1.45) + Math.sin(t * Math.PI) * 0.22 * S;
        const y = trunkBaseY + t * L.trunkH;
        const z = L.leanZ * Math.pow(t, 1.35) - Math.sin(t * Math.PI) * 0.08 * S;
        return [x, y, z];
    };
    const evalTrunkRadius = (t) => {
        if (t < 0.16) {
            const k = t / 0.16;
            return L.rTrunkBase * 1.55 * (1 - k) + L.rTrunkBase * k;
        }
        const k = (t - 0.16) / 0.84;
        return L.rTrunkBase * (1 - k) + L.rTrunkTop * k;
    };

    const trunkSamples = 14;
    const trunkPts = [];
    const trunkRadii = [];
    for (let i = 0; i <= trunkSamples; i++) {
        const t = i / trunkSamples;
        trunkPts.push(evalTrunkPoint(t));
        trunkRadii.push(evalTrunkRadius(t));
    }
    const trunkMesh = markNamedPart(makeMesh(
        'palm_trunk_main',
        makeTaperedTube(trunkPts, trunkRadii, 20, 10, { capEnds: true }),
        matBark
    ));
    animGroup.add(trunkMesh);

    // 1.6x Flared surface root buttresses anchored cleanly into the sand mound
    const rootCount = 5;
    for (let r = 0; r < rootCount; r++) {
        const ang = (r / rootCount) * Math.PI * 2 + 0.35;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rLen = L.rTrunkBase * (2.35 + (r % 2) * 0.35);
        const rootPts = [
            [ca * L.rTrunkBase * 0.45, trunkBaseY + 0.34 * S, sa * L.rTrunkBase * 0.45],
            [ca * rLen * 0.56, trunkBaseY + 0.14 * S, sa * rLen * 0.56],
            [ca * rLen, L.plinthH * 0.42, sa * rLen]
        ];
        const rootMesh = makeMesh(
            `palm_root_flare_${r + 1}`,
            makeTaperedTube(rootPts, [0.11 * S, 0.085 * S, 0.045 * S], 8, 6, { capEnds: true }),
            matBark
        );
        animGroup.add(rootMesh);
    }

    // Stylized chunky leaf-scar rings along the trunk curve
    const ringCount = Math.max(7, Math.min(12, Math.round(trunkHeight * 1.9)));
    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    for (let i = 1; i < ringCount; i++) {
        const t = 0.12 + (i / ringCount) * 0.82;
        const pCur = evalTrunkPoint(t);
        const pPrev = evalTrunkPoint(Math.max(0, t - 0.03));
        const pNext = evalTrunkPoint(Math.min(1, t + 0.03));
        tangentVec.set(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();

        const rBase = evalTrunkRadius(t);
        const ringH = 0.14 * S;
        const ringGeo = makeLatheProfile([
            [0, -ringH * 0.5],
            [rBase * 0.96, -ringH * 0.5],
            [rBase * 1.18, -ringH * 0.18],
            [rBase * 1.24, ringH * 0.24],
            [rBase * 1.02, ringH * 0.5],
            [0, ringH * 0.5]
        ], 12);
        const ringMesh = makeMesh(`palm_trunk_ring_${i}`, ringGeo, i % 2 === 0 ? matBarkRing : matBark);
        ringMesh.position.set(pCur[0], pCur[1], pCur[2]);
        ringMesh.quaternion.setFromUnitVectors(upVec, tangentVec);
        animGroup.add(ringMesh);
    }

    // 3. Crown Pivot (Zeroed Rest Pose for desert breeze sway) + Plump Crownshaft + Layered 3D Fronds
    const trunkTop = evalTrunkPoint(1.0);
    const canopyPivot = mountPivotAtLocal('canopy_pivot', animGroup, trunkTop, {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] },
        idleMotion: { swayAmpDeg: 2.8, swayHz: 0.42 }
    });
    markNamedPart(canopyPivot);

    const crownGeo = makeLatheProfile([
        [0, -0.20 * S],
        [L.rTrunkTop * 1.05, -0.18 * S],
        [L.rCrown * 1.18, 0.04 * S],
        [L.rCrown * 1.02, 0.24 * S],
        [L.rCrown * 0.55, 0.34 * S],
        [0, 0.36 * S]
    ], 14);
    const crownMesh = markNamedPart(makeMesh('palm_crownshaft', crownGeo, matBarkRing));
    canopyPivot.add(crownMesh);

    const frondProfile = [
        [-0.08, 0.0],
        [0.16, 0.42],
        [-0.06, 1.0],
        [-0.16, 0.44],
        [-0.22, 0.0],
        [-0.16, -0.44],
        [-0.06, -1.0],
        [0.16, -0.42]
    ];

    const buildPalmFrond = (name, len, halfW, archH, droopY, bladeMat) => {
        const fGroup = makeGroup(name);
        const pathPts = [];
        const rachisPts = [];
        const segs = 7;
        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const pz = -0.06 * S + u * len;
            const py = Math.sin(u * Math.PI * 0.85) * archH - Math.pow(u, 2.35) * droopY;
            pathPts.push([0, py, pz]);
            rachisPts.push([0, py + 0.015 * S, pz]);
        }
        const stations = [
            { t: 0.0, profile: frondProfile, scaleX: 0.055 * S, scaleY: halfW * 0.26 },
            { t: 0.18, profile: frondProfile, scaleX: 0.075 * S, scaleY: halfW * 0.86 },
            { t: 0.48, profile: frondProfile, scaleX: 0.082 * S, scaleY: halfW * 1.04 },
            { t: 0.78, profile: frondProfile, scaleX: 0.062 * S, scaleY: halfW * 0.68 },
            { t: 1.0, profile: frondProfile, scaleX: 0.025 * S, scaleY: halfW * 0.12 }
        ];
        const bladeGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: 10,
            radialSeg: 8,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothCapNormals: true
        });
        const bladeMesh = makeMesh(`${name}_blade`, bladeGeo, bladeMat);
        const rachisMesh = makeMesh(
            `${name}_rachis`,
            makeTaperedTube(rachisPts, [0.036 * S, 0.026 * S, 0.014 * S], 10, 5, { capEnds: true }),
            matFrondLight
        );
        fGroup.add(bladeMesh, rachisMesh);
        return fGroup;
    };

    // Lower sweeping frond tier (7 fronds)
    const lowerCount = 7;
    for (let i = 0; i < lowerCount; i++) {
        const az = (i / lowerCount) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.14;
        const lenScale = 0.94 + rand() * 0.14;
        const frond = buildPalmFrond(
            `palm_frond_lower_${i + 1}`,
            L.frondLenLower * lenScale,
            L.frondHalfW * (0.95 + rand() * 0.12),
            0.54 * S,
            0.84 * S,
            matFrondDark
        );
        frond.position.set(0, 0.10 * S, 0);
        frond.rotation.set(0.06 + (rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.08);
        canopyPivot.add(frond);
    }

    // Upper sun-kissed crown tier (5 fronds)
    const upperCount = 5;
    for (let i = 0; i < upperCount; i++) {
        const az = (i / upperCount) * Math.PI * 2 + 0.68 + (rand() - 0.5) * 0.16;
        const lenScale = 0.92 + rand() * 0.16;
        const frond = buildPalmFrond(
            `palm_frond_upper_${i + 1}`,
            L.frondLenUpper * lenScale,
            L.frondHalfW * 0.84,
            0.78 * S,
            0.42 * S,
            matFrondLight
        );
        frond.position.set(0, 0.22 * S, 0);
        frond.rotation.set(-0.22 + (rand() - 0.5) * 0.08, az, (rand() - 0.5) * 0.08);
        canopyPivot.add(frond);
    }

    // Hanging golden date fruit clusters tucked beneath the crown
    const dateGeo = makeSmoothBlob(L.rDate, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.82, scaleY: 1.32, scaleZ: 0.82 });
    const clusterAngles = [0.45, 2.55, 4.65];
    for (let c = 0; c < clusterAngles.length; c++) {
        const ang = clusterAngles[c];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const startPt = [ca * L.rCrown * 0.72, 0.02 * S, sa * L.rCrown * 0.72];
        const endPt = [ca * L.rCrown * 1.48, -0.26 * S, sa * L.rCrown * 1.48];
        makeStrutBetween(`palm_date_stem_${c + 1}`, startPt, endPt, 0.018 * S, matBarkRing, { parent: canopyPivot, embed: 0.03 * S });
        for (let b = 0; b < 5; b++) {
            const ba = (b / 5) * Math.PI * 2;
            const dateMesh = makeMesh(`palm_date_${c + 1}_${b + 1}`, dateGeo, matDates);
            dateMesh.position.set(
                endPt[0] + Math.cos(ba) * 0.055 * S,
                endPt[1] - 0.04 * S - (b % 2) * 0.045 * S,
                endPt[2] + Math.sin(ba) * 0.055 * S
            );
            canopyPivot.add(dateMesh);
        }
    }
    dateGeo.dispose();

    // 4. Hero Asymmetric Desert Oasis Details (boulders, waystone + 512px motif, amphora, agave, brass lantern)
    if (hasOasisDetails) {
        // Sandstone boulder cluster seated firmly inside -X / +Z plinth quadrant
        const rockMainGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0.16 * S, 0], rx: 0.36 * S, ry: 0.24 * S, rz: 0.30 * S },
            { op: 'add', pos: [0.22 * S, 0.11 * S, 0.10 * S], rx: 0.24 * S, ry: 0.17 * S, rz: 0.22 * S }
        ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025 * S });
        const rockMain = markNamedPart(makeMesh('oasis_sandstone_boulder', rockMainGeo, matStone));
        rockMain.position.set(-0.78 * S, L.plinthH * 0.72, 0.56 * S);
        rockMain.rotation.y = 0.42;
        animGroup.add(rockMain);

        const rockSmallGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.28, scaleY: 0.72, scaleZ: 1.05 });
        const rockSmall = makeMesh('oasis_pebble_cluster', rockSmallGeo, matStone);
        rockSmall.position.set(0.76 * S, L.plinthH * 0.76, -0.48 * S);
        rockSmall.rotation.y = -0.65;
        animGroup.add(rockSmall);

        // Carved desert waystone tablet + 512px arid hieroglyph decal
        const waystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.62 * S, 0.14 * S, 0.03 * S, 2, 2.4, 0.86));
        const waystone = markNamedPart(makeMesh('oasis_waystone_tablet', waystoneGeo, matStone));
        waystone.position.set(-0.72 * S, L.plinthH * 0.85 + 0.26 * S, -0.54 * S);
        waystone.rotation.set(0.04, 0.32, -0.05);
        animGroup.add(waystone);

        const hieroMat = makeCanvasDecal('mat_oasis_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.stone,
                primaryColor: '#5B3922',
                accentColor: '#D4A24C'
            });
        }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });
        mountSurfaceDecal('oasis_waystone_glyph', waystone, hieroMat, [0.24 * S, 0.36 * S], {
            face: '+z',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });

        // Terracotta desert water amphora with twin handles nestled by the boulder
        const amphoraGroup = markNamedPart(makeGroup('oasis_terracotta_amphora'));
        const amphoraGeo = makeLatheProfile([
            [0, 0],
            [0.10 * S, 0],
            [0.19 * S, 0.14 * S],
            [0.18 * S, 0.28 * S],
            [0.09 * S, 0.38 * S],
            [0.11 * S, 0.45 * S],
            [0.08 * S, 0.46 * S],
            [0, 0.42 * S]
        ], 16);
        const amphoraBody = makeMesh('oasis_amphora_body', amphoraGeo, matTerracotta);
        amphoraGroup.add(amphoraBody);
        for (const sgn of [-1, 1]) {
            const handlePts = [
                [sgn * 0.09 * S, 0.38 * S, 0],
                [sgn * 0.19 * S, 0.33 * S, 0],
                [sgn * 0.16 * S, 0.22 * S, 0]
            ];
            amphoraGroup.add(makeMesh(
                `oasis_amphora_handle_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube(handlePts, 0.018 * S, 8, 6, { capEnds: true }),
                matTerracotta
            ));
        }
        amphoraGroup.position.set(-0.34 * S, L.plinthH * 0.84, 0.72 * S);
        amphoraGroup.rotation.set(0.05, 0.45, -0.07);
        animGroup.add(amphoraGroup);

        // Desert agave rosettes (sculpted plump vinyl blades)
        const agaveBladeGeo = makeLoftSurface(
            [[0, 0, 0], [0, 0.14 * S, 0.18 * S], [0, 0.19 * S, 0.38 * S]],
            [
                { t: 0.0, profile: frondProfile, scaleX: 0.032 * S, scaleY: 0.065 * S },
                { t: 0.55, profile: frondProfile, scaleX: 0.028 * S, scaleY: 0.055 * S },
                { t: 1.0, profile: frondProfile, scaleX: 0.010 * S, scaleY: 0.012 * S }
            ],
            { tubularSeg: 6, radialSeg: 6, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
        );
        const agaveSpots = [[0.78 * S, 0.52 * S], [0.58 * S, -0.78 * S]];
        for (let a = 0; a < agaveSpots.length; a++) {
            const agGroup = makeGroup(`oasis_agave_${a + 1}`);
            agGroup.position.set(agaveSpots[a][0], L.plinthH * 0.80, agaveSpots[a][1]);
            for (let k = 0; k < 6; k++) {
                const blade = makeMesh(`oasis_agave_${a + 1}_leaf_${k + 1}`, agaveBladeGeo, k % 2 === 0 ? matFrondDark : matFrondLight);
                blade.rotation.set(-0.18, (k / 6) * Math.PI * 2 + a * 0.5, 0);
                agGroup.add(blade);
            }
            animGroup.add(agGroup);
        }
        agaveBladeGeo.dispose();

        // Hanging brass oasis lantern mounted on a curved iron peg at mid-lower trunk
        const pegT = 0.42;
        const pegOrigin = evalTrunkPoint(pegT);
        const pegR = evalTrunkRadius(pegT);
        const hookTip = [pegOrigin[0] + pegR + 0.32 * S, pegOrigin[1] + 0.10 * S, pegOrigin[2] + 0.24 * S];
        makeStrutBetween('oasis_lantern_arm', [pegOrigin[0], pegOrigin[1], pegOrigin[2]], hookTip, 0.022 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

        const lanternGroup = markNamedPart(makeGroup('oasis_hanging_lantern'));
        lanternGroup.position.set(hookTip[0], hookTip[1] - 0.18 * S, hookTip[2]);
        makeStrutBetween('oasis_lantern_chain', [0, 0.18 * S, 0], [0, 0.09 * S, 0], 0.012 * S, matBrass, { parent: lanternGroup, embed: 0.015 * S });

        const capGeo = makeLatheProfile([
            [0, 0.11 * S],
            [L.rLantern * 0.55, 0.09 * S],
            [L.rLantern * 1.18, 0.03 * S],
            [L.rLantern * 0.95, 0.01 * S],
            [0, 0.01 * S]
        ], 12);
        const baseGeo = makeLatheProfile([
            [0, -0.15 * S],
            [L.rLantern * 0.72, -0.14 * S],
            [L.rLantern * 1.05, -0.10 * S],
            [0, -0.09 * S]
        ], 12);
        const glassGeo = makeLatheProfile([
            [0, -0.10 * S],
            [L.rLantern * 0.84, -0.09 * S],
            [L.rLantern * 0.92, -0.04 * S],
            [L.rLantern * 0.80, 0.02 * S],
            [0, 0.02 * S]
        ], 12);
        lanternGroup.add(
            makeMesh('oasis_lantern_cap', capGeo, matBrass),
            makeMesh('oasis_lantern_base', baseGeo, matBrass),
            makeMesh('oasis_lantern_core', glassGeo, matLanternGlow, false)
        );
        animGroup.add(lanternGroup);
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.76], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', canopyPivot, [0, 0.36 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_palm_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_palm_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.leanX * 0.52, trunkBaseY + L.trunkH * 0.5, L.leanZ * 0.48],
        radius: L.rTrunkBase * 1.05,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_palm_canopy',
        type: 'sphere',
        parentNode: canopyPivot,
        center: [0, 0.16 * S, 0],
        radius: L.frondLenLower * 0.72,
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}