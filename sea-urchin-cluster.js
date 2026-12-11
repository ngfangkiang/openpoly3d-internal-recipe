// Asset: sea_urchin_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Underwater Reef Diorama: Porous Implicit-Blob Reef Rock + Tiered Sea Urchin Cluster + Bioluminescent Accents
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'sea_urchin_cluster',
    name: 'Sea Urchin Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_scatter', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['underwater', 'sea_urchin', 'reef', 'coral', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'violet_reef', options: ['violet_reef', 'crimson_tide', 'emerald_kelp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spineLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        clusterCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasCoralAndKelp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Violet Reef Cluster', values: { colorway: 'violet_reef', accentColor: '', spineLength: 1.0, clusterCount: 3, hasCoralAndKelp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tidepool Pair', values: { colorway: 'violet_reef', accentColor: '', spineLength: 0.75, clusterCount: 2, hasCoralAndKelp: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Abyssal Spiny Colony', values: { colorway: 'crimson_tide', accentColor: '', spineLength: 1.3, clusterCount: 5, hasCoralAndKelp: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Reef', values: { colorway: 'emerald_kelp', accentColor: '#00E5FF', spineLength: 1.05, clusterCount: 4, hasCoralAndKelp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long-Spine Outcrop', values: { colorway: 'crimson_tide', accentColor: '#FF9E2C', spineLength: 1.25, clusterCount: 4, hasCoralAndKelp: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_shell', 'glowing_kelp_bed', 'sunken_reef_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeImplicitBlob, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['violet_reef', 'crimson_tide', 'emerald_kelp'], 'violet_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spineLength = clamp(options.spineLength, 0.7, 1.35, 1.0);
    const clusterCount = clampInt(options.clusterCount, 2, 5, 3);
    const hasCoralAndKelp = options.hasCoralAndKelp !== undefined ? Boolean(options.hasCoralAndKelp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spineLength, clusterCount, hasCoralAndKelp, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        violet_reef: {
            rock: '#6C7380', pebble: '#4D5563', test: '#3E2558', spine: '#5D3A82',
            ring: '#E8C58E', coral: '#E86878', kelp: '#2F8A68', barnacle: '#D8CFC0', glow: '#00E5FF'
        },
        crimson_tide: {
            rock: '#746D6A', pebble: '#524B4A', test: '#6E1E2E', spine: '#A62D43',
            ring: '#F0C97D', coral: '#F08C4B', kelp: '#3B7D5A', barnacle: '#DFD4C4', glow: '#FF9E2C'
        },
        emerald_kelp: {
            rock: '#5D6E6C', pebble: '#41504F', test: '#1D4D4A', spine: '#2C7A72',
            ring: '#E5D39E', coral: '#D96B96', kelp: '#4CA86B', barnacle: '#D2DBD4', glow: '#40FFB8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.violet_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spineLength,
        clusterCount,
        rockW: 1.08 * S,
        rockH: 0.34 * S,
        rockD: 0.96 * S,
        rHeroTest: 0.195 * S,
        baseSpineLen: 0.19 * S * spineLength,
        rBaseSpine: 0.0145 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matPebble = makeMat('mat_reef_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.80, metalness: 0.03, microKind: 'stone'
    });
    const matTest = makeMat('mat_urchin_test', 'organic_skin', {
        color: pal.test, roughness: 0.56, metalness: 0.04, microKind: 'scales'
    });
    const matSpine = makeMat('mat_urchin_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.34, metalness: 0.08
    });
    const matRing = makeMat('mat_urchin_ring', 'secondary_trim', {
        color: pal.ring, roughness: 0.44, metalness: 0.06
    });
    const matCoral = makeMat('mat_reef_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.52, metalness: 0.04, microKind: 'stone'
    });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.48, metalness: 0.02, side: THREE.DoubleSide
    });
    const matBarnacle = makeMat('mat_reef_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_urchin_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.violet_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_pebble) matByName.mat_reef_pebble.color.set(p.pebble);
        if (matByName.mat_urchin_test) matByName.mat_urchin_test.color.set(p.test);
        if (matByName.mat_urchin_spine) matByName.mat_urchin_spine.color.set(p.spine);
        if (matByName.mat_urchin_ring) matByName.mat_urchin_ring.color.set(p.ring);
        if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_barnacle) matByName.mat_reef_barnacle.color.set(p.barnacle);
        if (matByName.mat_urchin_bio_glow) {
            matByName.mat_urchin_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_urchin_bio_glow, g, 0.18);
            setNightEmissive(matByName.mat_urchin_bio_glow, g, 1.55);
        }
    });

    // 1. Porous Reef Rock Base (makeImplicitBlob with sea-eroded cavities)
    const reefBlobGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.15 * S, 0], rx: 0.44 * S, ry: 0.17 * S, rz: 0.39 * S },
        { op: 'add', pos: [-0.24 * S, 0.13 * S, -0.10 * S], rx: 0.25 * S, ry: 0.14 * S, rz: 0.23 * S },
        { op: 'add', pos: [0.26 * S, 0.11 * S, 0.12 * S], rx: 0.24 * S, ry: 0.12 * S, rz: 0.22 * S },
        { op: 'add', pos: [0.16 * S, 0.18 * S, -0.18 * S], rx: 0.21 * S, ry: 0.15 * S, rz: 0.19 * S },
        { op: 'add', pos: [-0.18 * S, 0.10 * S, 0.22 * S], rx: 0.22 * S, ry: 0.11 * S, rz: 0.20 * S },
        { op: 'sub', pos: [0.34 * S, 0.17 * S, -0.02 * S], r: 0.085 * S },
        { op: 'sub', pos: [-0.36 * S, 0.14 * S, 0.08 * S], r: 0.075 * S },
        { op: 'sub', pos: [-0.04 * S, 0.12 * S, 0.36 * S], r: 0.08 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.11 * S, noiseAmp: 0.022 * S, noiseFreq: 3.6, creaseAO: 0.28, seed: 41 }));

    const reefRock = markNamedPart(makeMesh('reef_rock_base', reefBlobGeo, matRock));
    animGroup.add(reefRock);

    // Grounded perimeter tidepool pebbles
    const pebbleSpecs = [
        ['reef_pebble_fl', -0.38 * S, 0.055 * S, 0.26 * S, 0.11 * S, 1.35, 0.62, 1.05, 0.35],
        ['reef_pebble_fr', 0.40 * S, 0.05 * S, 0.24 * S, 0.095 * S, 1.25, 0.58, 1.15, -0.5],
        ['reef_pebble_bl', -0.34 * S, 0.06 * S, -0.30 * S, 0.115 * S, 1.20, 0.68, 1.0, 0.8],
        ['reef_pebble_br', 0.35 * S, 0.052 * S, -0.26 * S, 0.10 * S, 1.30, 0.60, 0.95, -0.7]
    ];
    for (const [pName, px, py, pz, rPeb, sx, sy, sz, ry] of pebbleSpecs) {
        const pGeo = makeSmoothBlob(rPeb, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: Math.floor(rand() * 999) });
        const peb = makeMesh(pName, pGeo, matPebble);
        peb.position.set(px, py, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // 2. Shared Unit Geometries for Sea Urchin Cluster
    const unitTestGeo = makeLatheProfile([
        [0, 0.0],
        [0.62, 0.02],
        [0.92, 0.18],
        [1.0, 0.44],
        [0.92, 0.72],
        [0.66, 0.92],
        [0.34, 1.0],
        [0, 1.02]
    ], lodSeg(14, 10));

    const unitRingGeo = makeLatheProfile([
        [0, 0.0],
        [0.38, 0.01],
        [0.42, 0.07],
        [0.32, 0.12],
        [0.18, 0.09],
        [0, 0.07]
    ], lodSeg(10, 8));

    const unitSpineGeo = makeLatheProfile([
        [0, 0.0],
        [1.15, 0.03],
        [1.35, 0.09],
        [0.92, 0.16],
        [0.58, 0.58],
        [0.28, 0.92],
        [0.12, 0.98],
        [0, 1.0]
    ], lodSeg(6, 5));

    const unitTipGeo = makeSmoothBlob(1.0, { wSeg: lodSeg(6, 5), hSeg: lodSeg(5, 4), amp: 0.06, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });

    // 5 Non-Overlapping Tiered Urchin Perches (Big -> Medium -> Small)
    const URCHIN_SLOTS = [
        { tag: 'hero', pos: [-0.05 * S, 0.26 * S, 0.02 * S], rScale: 1.0, tiltX: 0.08, tiltZ: -0.06, rings: [5, 7, 8], hasGlowTips: true },
        { tag: 'front_r', pos: [0.25 * S, 0.17 * S, 0.19 * S], rScale: 0.74, tiltX: 0.22, tiltZ: -0.24, rings: [4, 6, 7], hasGlowTips: true },
        { tag: 'back_r', pos: [0.21 * S, 0.24 * S, -0.19 * S], rScale: 0.68, tiltX: -0.18, tiltZ: -0.20, rings: [4, 6, 6], hasGlowTips: true },
        { tag: 'front_l', pos: [-0.26 * S, 0.15 * S, 0.21 * S], rScale: 0.58, tiltX: 0.24, tiltZ: 0.26, rings: [4, 5, 6], hasGlowTips: false },
        { tag: 'back_l', pos: [-0.28 * S, 0.21 * S, -0.16 * S], rScale: 0.52, tiltX: -0.16, tiltZ: 0.22, rings: [3, 5, 5], hasGlowTips: false }
    ];

    const upAxis = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    let heroUrchinGroup = null;
    let heroCrownTopY = 0.26 * S + L.rHeroTest * 1.15;

    for (let u = 0; u < L.clusterCount; u++) {
        const spec = URCHIN_SLOTS[u];
        const rTest = L.rHeroTest * spec.rScale;
        const hTest = rTest * 1.18;
        const uGroup = makeGroup(`urchin_${spec.tag}`);
        uGroup.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        uGroup.rotation.set(spec.tiltX, u * 1.15, spec.tiltZ);
        animGroup.add(uGroup);

        if (u === 0) {
            heroUrchinGroup = uGroup;
            heroCrownTopY = spec.pos[1] + hTest + L.baseSpineLen * 0.72;
        }

        const testMesh = markNamedPart(makeMesh(`urchin_test_${spec.tag}`, unitTestGeo, matTest));
        testMesh.scale.set(rTest, hTest, rTest);
        uGroup.add(testMesh);

        const crownRing = makeMesh(`urchin_crown_${spec.tag}`, unitRingGeo, matRing);
        crownRing.scale.set(rTest, rTest, rTest);
        crownRing.position.set(0, hTest * 0.94, 0);
        uGroup.add(crownRing);

        // 5-fold pentaradial apical bioluminescent pores
        for (let p = 0; p < 5; p++) {
            const pAng = (p / 5) * Math.PI * 2;
            const pore = makeMesh(`urchin_pore_${spec.tag}_${p}`, unitTipGeo, matGlow, false);
            const rPore = rTest * 0.068;
            pore.scale.set(rPore, rPore * 0.75, rPore);
            pore.position.set(Math.cos(pAng) * rTest * 0.28, hTest * 1.01, Math.sin(pAng) * rTest * 0.28);
            uGroup.add(pore);
        }

        // 3 Latitudinal Spine Rings (angled outward & upward so zero spines pierce floor)
        const ringElevs = [1.08, 0.66, 0.28];
        const ringLenFactors = [0.88, 1.04, 0.86];
        for (let ri = 0; ri < 3; ri++) {
            const count = spec.rings[ri];
            const baseElev = ringElevs[ri];
            const phase = ri * 0.55 + u * 0.7;
            for (let si = 0; si < count; si++) {
                const az = phase + (si / count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
                const el = baseElev + (rand() - 0.5) * 0.12;
                const cEl = Math.cos(el);
                const sEl = Math.sin(el);
                dirVec.set(Math.cos(az) * cEl, sEl, Math.sin(az) * cEl).normalize();

                const sLen = L.baseSpineLen * spec.rScale * ringLenFactors[ri] * (0.88 + rand() * 0.24);
                const rSp = L.rBaseSpine * (0.65 + 0.35 * spec.rScale) * (ri === 0 ? 0.92 : 1.0);
                const embedX = Math.cos(az) * cEl * rTest * 0.80;
                const embedY = hTest * (0.42 + sEl * 0.46);
                const embedZ = Math.sin(az) * cEl * rTest * 0.80;

                const spine = makeMesh(`urchin_spine_${spec.tag}_${ri}_${si}`, unitSpineGeo, matSpine);
                spine.position.set(embedX, embedY, embedZ);
                qAlign.setFromUnitVectors(upAxis, dirVec);
                spine.quaternion.copy(qAlign);
                spine.scale.set(rSp, sLen, rSp);
                uGroup.add(spine);

                if (spec.hasGlowTips && ri === 0) {
                    const tip = makeMesh(`urchin_tip_${spec.tag}_${si}`, unitTipGeo, matGlow, false);
                    const rTip = rSp * 0.85;
                    tip.position.set(
                        embedX + dirVec.x * sLen * 0.95,
                        embedY + dirVec.y * sLen * 0.95,
                        embedZ + dirVec.z * sLen * 0.95
                    );
                    tip.quaternion.copy(qAlign);
                    tip.scale.set(rTip, rTip * 1.1, rTip);
                    uGroup.add(tip);
                }
            }
        }
    }

    // 3. Optional Reef Storytelling: Asymmetric Staghorn Coral, Kelp Fronds & Tidepool Barnacles
    if (hasCoralAndKelp) {
        const coralOrigin = [-0.30 * S, 0.21 * S, -0.20 * S];
        const coralBranches = [
            {
                name: 'reef_coral_trunk',
                pts: [
                    [coralOrigin[0], coralOrigin[1] - 0.04 * S, coralOrigin[2]],
                    [coralOrigin[0] - 0.03 * S, coralOrigin[1] + 0.14 * S, coralOrigin[2] - 0.02 * S],
                    [coralOrigin[0] - 0.08 * S, coralOrigin[1] + 0.30 * S, coralOrigin[2] - 0.05 * S],
                    [coralOrigin[0] - 0.12 * S, coralOrigin[1] + 0.42 * S, coralOrigin[2] - 0.04 * S]
                ],
                radii: [0.048 * S, 0.036 * S, 0.026 * S, 0.018 * S]
            },
            {
                name: 'reef_coral_fork_a',
                pts: [
                    [coralOrigin[0] - 0.03 * S, coralOrigin[1] + 0.13 * S, coralOrigin[2] - 0.02 * S],
                    [coralOrigin[0] + 0.04 * S, coralOrigin[1] + 0.25 * S, coralOrigin[2] - 0.07 * S],
                    [coralOrigin[0] + 0.09 * S, coralOrigin[1] + 0.36 * S, coralOrigin[2] - 0.09 * S]
                ],
                radii: [0.032 * S, 0.024 * S, 0.017 * S]
            },
            {
                name: 'reef_coral_fork_b',
                pts: [
                    [coralOrigin[0] - 0.06 * S, coralOrigin[1] + 0.22 * S, coralOrigin[2] - 0.04 * S],
                    [coralOrigin[0] - 0.14 * S, coralOrigin[1] + 0.29 * S, coralOrigin[2] + 0.03 * S],
                    [coralOrigin[0] - 0.18 * S, coralOrigin[1] + 0.36 * S, coralOrigin[2] + 0.07 * S]
                ],
                radii: [0.026 * S, 0.020 * S, 0.015 * S]
            }
        ];

        for (const br of coralBranches) {
            const cGeo = makeTaperedTube(br.pts, br.radii, lodSeg(10, 7), lodSeg(8, 6), { capEnds: true });
            const cMesh = markNamedPart(makeMesh(br.name, cGeo, matCoral));
            animGroup.add(cMesh);

            const tipPt = br.pts[br.pts.length - 1];
            const tipBud = makeMesh(`${br.name}_tip`, unitTipGeo, matGlow, false);
            tipBud.position.set(tipPt[0], tipPt[1] + 0.008 * S, tipPt[2]);
            tipBud.scale.set(0.019 * S, 0.018 * S, 0.019 * S);
            animGroup.add(tipBud);
        }

        // Swaying Kelp Ribbons tucked on back-right & front-left ledges
        const kelpSpecs = [
            ['reef_kelp_a', 0.34 * S, 0.15 * S, -0.05 * S, 0.11 * S, 0.44 * S, -0.18, 0.45, -0.22],
            ['reef_kelp_b', 0.29 * S, 0.14 * S, -0.12 * S, 0.09 * S, 0.34 * S, -0.12, -0.35, -0.16],
            ['reef_kelp_c', -0.36 * S, 0.11 * S, 0.06 * S, 0.085 * S, 0.31 * S, 0.14, 1.25, 0.24]
        ];
        for (const [kName, kx, ky, kz, kw, kh, rx, ry, rz] of kelpSpecs) {
            const kGeo = makeSubdividedSheet(kw, kh, 0.008 * S, {
                segX: 3, segY: lodSeg(8, 6),
                topWidthRatio: 0.22, bottomWidthRatio: 0.72,
                curveZ: 0.06 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
            });
            const kMesh = markNamedPart(makeMesh(kName, kGeo, matKelp));
            kMesh.position.set(kx, ky - 0.03 * S, kz);
            kMesh.rotation.set(rx, ry, rz);
            animGroup.add(kMesh);
        }

        // Tidepool Barnacles clustered on front-center rock apron
        const barnacleGeo = makeLatheProfile([
            [0, 0.0],
            [1.0, 0.0],
            [0.86, 0.42],
            [0.62, 0.92],
            [0.44, 1.0],
            [0.34, 0.62],
            [0, 0.56]
        ], lodSeg(8, 6));
        const barnacleSpecs = [
            [0.04 * S, 0.17 * S, 0.33 * S, 0.044 * S, 0.042 * S, 0.28, 0.05],
            [0.10 * S, 0.15 * S, 0.35 * S, 0.032 * S, 0.030 * S, 0.34, -0.12],
            [-0.02 * S, 0.15 * S, 0.36 * S, 0.028 * S, 0.026 * S, 0.36, 0.14],
            [0.36 * S, 0.16 * S, 0.06 * S, 0.036 * S, 0.034 * S, 0.14, -0.32]
        ];
        for (let bi = 0; bi < barnacleSpecs.length; bi++) {
            const [bx, by, bz, rB, hB, rx, rz] = barnacleSpecs[bi];
            const bMesh = makeMesh(`reef_barnacle_${bi + 1}`, barnacleGeo, matBarnacle);
            bMesh.position.set(bx, by, bz);
            bMesh.rotation.set(rx, bi * 1.4, rz);
            bMesh.scale.set(rB, hB, rB);
            animGroup.add(bMesh);
        }
        barnacleGeo.dispose();
    }

    unitTestGeo.dispose();
    unitRingGeo.dispose();
    unitSpineGeo.dispose();
    unitTipGeo.dispose();

    // 4. Sockets & Colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0.06 * S, L.rockD * 0.52], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [-0.05 * S, heroCrownTopY, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_urchin_cluster_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (heroUrchinGroup) {
        addAutoCollider(heroUrchinGroup, { name: 'col_urchin_hero_crown', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    }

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