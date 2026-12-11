// Asset: sea_sponge | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Reef Diorama

export const meta = {
    id: 'sea_sponge',
    name: 'Reef Sea Sponge',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['sea_sponge', 'sponge', 'coral', 'reef', 'underwater', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_reef', options: ['golden_reef', 'coral_rose', 'abyssal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spongeHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.05 },
        colonySize: { type: 'select', group: 'structure', default: 'cluster', options: ['solo', 'cluster', 'reef_colony'] },
        hasReefAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Reef Cluster',
            values: { colorway: 'golden_reef', accentColor: '', spongeHeight: 0.95, colonySize: 'cluster', hasReefAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solo Young Sponge',
            values: { colorway: 'golden_reef', accentColor: '', spongeHeight: 0.70, colonySize: 'solo', hasReefAccents: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Coral Colony',
            values: { colorway: 'coral_rose', accentColor: '', spongeHeight: 1.25, colonySize: 'reef_colony', hasReefAccents: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', spongeHeight: 1.05, colonySize: 'cluster', hasReefAccents: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Bare Reef Colony',
            values: { colorway: 'coral_rose', accentColor: '#FF9E2C', spongeHeight: 0.85, colonySize: 'reef_colony', hasReefAccents: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_shell', 'sea_anemone_cluster', 'kelp_forest_stalk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeImplicitBlob, makeSmoothBlob, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_reef', 'coral_rose', 'abyssal_violet'], 'golden_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spongeHeight = clamp(options.spongeHeight, 0.70, 1.25, 0.95);
    const colonySize = pick(options.colonySize, ['solo', 'cluster', 'reef_colony'], 'cluster');
    const hasReefAccents = options.hasReefAccents !== undefined ? Boolean(options.hasReefAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spongeHeight, colonySize, hasReefAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_reef: {
            sponge: '#F2B83B', lip: '#FFE07D', atrium: '#8F5818',
            rock: '#8D8679', pebble: '#A39B8D', kelp: '#359668',
            starfish: '#F06449', shell: '#F4ECDE', glow: '#00E5FF'
        },
        coral_rose: {
            sponge: '#E8627A', lip: '#FFA8B8', atrium: '#7D283A',
            rock: '#86807A', pebble: '#9C948B', kelp: '#2E8E78',
            starfish: '#F5A623', shell: '#F7EFE4', glow: '#FF9E2C'
        },
        abyssal_violet: {
            sponge: '#8A56CC', lip: '#C59EFF', atrium: '#3F1F6B',
            rock: '#636B78', pebble: '#76808E', kelp: '#2A8F8A',
            starfish: '#FF6B9D', shell: '#E6E9F0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const colonySpread = colonySize === 'reef_colony' ? 1.18 : (colonySize === 'cluster' ? 1.0 : 0.78);
    const L = strictLayout({
        S,
        rBase: 0.44 * colonySpread * S,
        baseH: 0.19 * S,
        heroH: spongeHeight * S,
        rHeroBase: 0.155 * S,
        rHeroBelly: 0.195 * S,
        rHeroTop: 0.148 * S,
        heroX: -0.03 * S,
        heroZ: -0.02 * S,
        heroBaseY: 0.11 * S
    });

    const matSponge = makeMat('mat_sponge_body', 'primary_surface', {
        color: pal.sponge, roughness: 0.78, metalness: 0.02,
        microKind: 'cork', normalScale: 0.55, aoMode: 'warm',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matSpongeLip = makeMat('mat_sponge_lip', 'secondary_trim', {
        color: pal.lip, roughness: 0.66, metalness: 0.03,
        microKind: 'cork', normalScale: 0.35, aoMode: 'warm'
    });
    const matAtrium = makeMat('mat_sponge_atrium', 'organic_skin', {
        color: pal.atrium, roughness: 0.88, metalness: 0.02,
        microKind: 'cork', aoMode: 'warm', aoBottom: 0.52
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', normalScale: 0.45, aoMode: 'warm'
    });
    const matPebble = makeMat('mat_reef_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm'
    });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.54, metalness: 0.04, aoMode: 'cool'
    });
    const matStarfish = makeMat('mat_reef_starfish', 'organic_skin', {
        color: pal.starfish, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matShell = makeMat('mat_reef_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.48, metalness: 0.05, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_sponge_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sponge_body) matByName.mat_sponge_body.color.set(p.sponge);
        if (matByName.mat_sponge_lip) matByName.mat_sponge_lip.color.set(p.lip);
        if (matByName.mat_sponge_atrium) matByName.mat_sponge_atrium.color.set(p.atrium);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_pebble) matByName.mat_reef_pebble.color.set(p.pebble);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_starfish) matByName.mat_reef_starfish.color.set(p.starfish);
        if (matByName.mat_reef_shell) matByName.mat_reef_shell.color.set(p.shell);
        if (matByName.mat_sponge_biolum) {
            matByName.mat_sponge_biolum.color.set(g);
            setDayEmissive(matByName.mat_sponge_biolum, g, 0.18);
            setNightEmissive(matByName.mat_sponge_biolum, g, 1.45);
        }
    });

    function evalTubeRadius(u, rBase, rBelly, rTop) {
        if (u <= 0.38) {
            const t = u / 0.38;
            return rBase + (rBelly - rBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.38) / 0.62;
        const waist = rTop + (rBelly - rTop) * Math.pow(1 - t, 1.35);
        const flare = t > 0.78 ? Math.sin(((t - 0.78) / 0.22) * Math.PI * 0.5) * (rTop * 0.12) : 0;
        return waist + flare;
    }

    function buildSpongeTube(tag, opts) {
        const {
            h, rBase, rBelly, rTop, pos, tiltX = 0, tiltZ = 0, yaw = 0,
            poreCount = 5, hasCoreOrb = false, isHero = false
        } = opts;
        const grp = makeGroup(`sponge_${tag}_group`);
        grp.position.set(pos[0], pos[1], pos[2]);
        grp.rotation.set(tiltX, yaw, tiltZ);

        const wallThick = Math.max(0.022 * S, rTop * 0.28);
        const rRimOuter = rTop * 1.12;
        const rRimInner = Math.max(0.025 * S, rRimOuter - wallThick);
        const cavityBotY = h * 0.42;

        const pts = [[0, 0]];
        const outerSteps = 10;
        for (let i = 0; i <= outerSteps; i++) {
            const u = i / outerSteps;
            const r = i === 0 ? rBase * 0.92 : evalTubeRadius(u, rBase, rBelly, rTop);
            pts.push([r, u * h * 0.96]);
        }
        pts.push([rRimOuter * 0.98, h * 0.99]);
        pts.push([(rRimOuter + rRimInner) * 0.5, h]);
        pts.push([rRimInner, h * 0.965]);
        pts.push([rRimInner * 0.92, h * 0.72]);
        pts.push([rRimInner * 0.72, cavityBotY + 0.02 * S]);
        pts.push([0, cavityBotY]);

        const tubeGeo = makeLatheProfile(pts, lodSeg(18, 12), [1.04, 1.0, 0.96]);
        const tubeMesh = makeMesh(`sponge_${tag}_tube`, tubeGeo, matSponge);
        if (isHero) markNamedPart(tubeMesh);
        grp.add(tubeMesh);

        const rimPts = [
            [0, h * 0.955],
            [rRimInner * 0.98, h * 0.958],
            [rRimInner * 0.96, h * 0.985],
            [(rRimOuter + rRimInner) * 0.5, h + 0.012 * S],
            [rRimOuter + 0.010 * S, h * 0.985],
            [rRimOuter + 0.008 * S, h * 0.945],
            [rRimOuter * 0.95, h * 0.935],
            [rRimInner * 0.99, h * 0.955],
            [0, h * 0.955]
        ];
        const lipGeo = makeLatheProfile([
            [rRimInner * 0.95, h * 0.955],
            [(rRimOuter + rRimInner) * 0.5, h + 0.011 * S],
            [rRimOuter + 0.009 * S, h * 0.975],
            [rRimOuter + 0.004 * S, h * 0.925],
            [rRimInner * 0.95, h * 0.955]
        ], lodSeg(18, 12), [1.04, 1.0, 0.96]);
        const lipMesh = makeMesh(`sponge_${tag}_rim`, lipGeo, matSpongeLip);
        grp.add(lipMesh);

        const atriumPts = [
            [0, cavityBotY + 0.008 * S],
            [rRimInner * 0.66, cavityBotY + 0.022 * S],
            [rRimInner * 0.84, h * 0.72],
            [rRimInner * 0.88, h * 0.89],
            [0, h * 0.86]
        ];
        const atriumGeo = makeLatheProfile(atriumPts, lodSeg(14, 10), [1.02, 1.0, 0.96]);
        const atriumMesh = makeMesh(`sponge_${tag}_atrium`, atriumGeo, matAtrium, false);
        grp.add(atriumMesh);

        if (hasCoreOrb) {
            const rOrb = Math.min(rRimInner * 0.52, 0.052 * S);
            const orbMesh = makeMesh(`sponge_${tag}_core_orb`, makeSmoothBlob(rOrb, { wSeg: 10, hSeg: 8, amp: 0.06 }), matGlow, false);
            orbMesh.position.set(0, h * 0.84, 0);
            grp.add(orbMesh);
        }

        const rPore = Math.max(0.016 * S, rBelly * 0.145);
        const poreGeo = makeLatheProfile([
            [0, -0.016 * S],
            [rPore * 0.92, -0.012 * S],
            [rPore * 1.10, 0.005 * S],
            [rPore * 0.72, 0.012 * S],
            [rPore * 0.45, 0.003 * S],
            [0, 0.001 * S]
        ], lodSeg(10, 8));
        const upVec = new THREE.Vector3(0, 1, 0);
        const dirVec = new THREE.Vector3();
        const quat = new THREE.Quaternion();
        for (let p = 0; p < poreCount; p++) {
            const u = 0.24 + (p / Math.max(1, poreCount - 1)) * 0.56;
            const ang = (p * 2.39996) + yaw * 1.3;
            const rSurface = evalTubeRadius(u, rBase, rBelly, rTop);
            const sx = Math.cos(ang) * rSurface * 1.04;
            const sz = Math.sin(ang) * rSurface * 0.96;
            const pore = makeMesh(`sponge_${tag}_pore_${p + 1}`, poreGeo, p % 2 === 0 ? matSpongeLip : matAtrium, false);
            pore.position.set(sx * 0.96, u * h * 0.96, sz * 0.96);
            dirVec.set(sx, 0.12 * rSurface, sz).normalize();
            quat.setFromUnitVectors(upVec, dirVec);
            pore.quaternion.copy(quat);
            grp.add(pore);
        }
        poreGeo.dispose();

        animGroup.add(grp);
        return grp;
    }

    const basePrims = [
        { op: 'add', pos: [0, L.baseH * 0.48, 0], r: [L.rBase * 0.98, L.baseH * 0.58, L.rBase * 0.90] },
        { op: 'add', pos: [L.rBase * 0.42, L.baseH * 0.36, L.rBase * 0.28], r: [L.rBase * 0.48, L.baseH * 0.46, L.rBase * 0.44] },
        { op: 'add', pos: [-L.rBase * 0.44, L.baseH * 0.40, -L.rBase * 0.22], r: [L.rBase * 0.50, L.baseH * 0.50, L.rBase * 0.46] },
        { op: 'add', pos: [L.rBase * 0.26, L.baseH * 0.34, -L.rBase * 0.42], r: [L.rBase * 0.42, L.baseH * 0.42, L.rBase * 0.40] },
        { op: 'sub', pos: [L.rBase * 0.18, L.baseH * 0.88, L.rBase * 0.56], r: 0.11 * S },
        { op: 'sub', pos: [-L.rBase * 0.54, L.baseH * 0.82, L.rBase * 0.32], r: 0.10 * S }
    ];
    const baseRockGeo = makeImplicitBlob(basePrims, { resolution: 16, blend: 0.08 * S, noiseAmp: 0.018 * S, noiseFreq: 4.5 });
    const baseRock = markNamedPart(makeMesh('reef_base_rock', baseRockGeo, matRock));
    animGroup.add(baseRock);

    const pebbleSpecs = [
        [1, L.rBase * 0.68, L.baseH * 0.28, L.rBase * 0.44, 0.072 * S, 1.25, 0.72, 1.05],
        [2, -L.rBase * 0.64, L.baseH * 0.26, L.rBase * 0.46, 0.064 * S, 1.15, 0.68, 1.18],
        [3, -L.rBase * 0.38, L.baseH * 0.28, -L.rBase * 0.66, 0.076 * S, 1.30, 0.74, 0.96]
    ];
    for (const [idx, px, py, pz, rPeb, sx, sy, sz] of pebbleSpecs) {
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz });
        const peb = makeMesh(`reef_pebble_${idx}`, pebGeo, matPebble);
        peb.position.set(px, py, pz);
        peb.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(peb);
    }

    buildSpongeTube('hero', {
        h: L.heroH, rBase: L.rHeroBase, rBelly: L.rHeroBelly, rTop: L.rHeroTop,
        pos: [L.heroX, L.heroBaseY, L.heroZ],
        tiltX: 0.05, tiltZ: -0.06, yaw: 0.35,
        poreCount: 6, hasCoreOrb: true, isHero: true
    });

    const budGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0.015 * S],
        [0.088 * S, 0.095 * S],
        [0.076 * S, 0.175 * S],
        [0.052 * S, 0.205 * S],
        [0.032 * S, 0.190 * S],
        [0.022 * S, 0.130 * S],
        [0, 0.120 * S]
    ], lodSeg(14, 10));
    const basalBud = markNamedPart(makeMesh('sponge_basal_bud', budGeo, matSponge));
    basalBud.position.set(-L.rHeroBase * 0.88, L.heroBaseY + 0.01 * S, L.rHeroBase * 0.95);
    basalBud.rotation.set(0.26, 0.5, 0.22);
    animGroup.add(basalBud);

    if (colonySize === 'cluster' || colonySize === 'reef_colony') {
        buildSpongeTube('mid_r', {
            h: L.heroH * 0.68, rBase: L.rHeroBase * 0.76, rBelly: L.rHeroBelly * 0.78, rTop: L.rHeroTop * 0.78,
            pos: [L.rHeroBelly * 1.05, L.heroBaseY - 0.01 * S, L.rHeroBelly * 0.36],
            tiltX: 0.14, tiltZ: -0.22, yaw: 1.4,
            poreCount: 4, hasCoreOrb: true
        });
        buildSpongeTube('mid_l', {
            h: L.heroH * 0.56, rBase: L.rHeroBase * 0.68, rBelly: L.rHeroBelly * 0.72, rTop: L.rHeroTop * 0.74,
            pos: [-L.rHeroBelly * 0.98, L.heroBaseY - 0.01 * S, -L.rHeroBelly * 0.58],
            tiltX: -0.16, tiltZ: 0.24, yaw: 2.7,
            poreCount: 4, hasCoreOrb: false
        });
    }

    if (colonySize === 'reef_colony') {
        buildSpongeTube('outer_b', {
            h: L.heroH * 0.78, rBase: L.rHeroBase * 0.72, rBelly: L.rHeroBelly * 0.74, rTop: L.rHeroTop * 0.72,
            pos: [L.rHeroBelly * 0.58, L.heroBaseY - 0.015 * S, -L.rHeroBelly * 1.12],
            tiltX: -0.20, tiltZ: -0.14, yaw: 4.1,
            poreCount: 4, hasCoreOrb: true
        });
        buildSpongeTube('outer_f', {
            h: L.heroH * 0.44, rBase: L.rHeroBase * 0.58, rBelly: L.rHeroBelly * 0.62, rTop: L.rHeroTop * 0.64,
            pos: [L.rHeroBelly * 0.18, L.heroBaseY - 0.02 * S, L.rHeroBelly * 1.24],
            tiltX: 0.26, tiltZ: -0.08, yaw: 0.9,
            poreCount: 3, hasCoreOrb: false
        });
    }

    if (hasReefAccents) {
        const starPts = [];
        const rStarOut = 0.115 * S;
        const rStarIn = 0.048 * S;
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2;
            const r = i % 2 === 0 ? rStarOut : rStarIn;
            starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.028 * S, 0.012 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
        }));
        const starfish = markNamedPart(makeMesh('reef_starfish', starGeo, matStarfish));
        starfish.position.set(L.rBase * 0.52, L.baseH * 0.76, L.rBase * 0.56);
        starfish.rotation.set(-0.78, 0.52, 0.24);
        animGroup.add(starfish);

        const kelpConfigs = [
            { tag: 'l', base: [-L.rBase * 0.54, L.baseH * 0.55, L.rBase * 0.08], h: 0.52 * S, swayX: -0.09 * S, swayZ: 0.06 * S },
            { tag: 'b', base: [-L.rBase * 0.16, L.baseH * 0.58, -L.rBase * 0.58], h: 0.62 * S, swayX: -0.04 * S, swayZ: -0.10 * S },
            { tag: 'r', base: [L.rBase * 0.60, L.baseH * 0.52, -L.rBase * 0.18], h: 0.44 * S, swayX: 0.10 * S, swayZ: -0.04 * S }
        ];
        for (const k of kelpConfigs) {
            const pts = [
                [k.base[0], k.base[1], k.base[2]],
                [k.base[0] + k.swayX * 0.45, k.base[1] + k.h * 0.35, k.base[2] + k.swayZ * 0.45],
                [k.base[0] - k.swayX * 0.25, k.base[1] + k.h * 0.70, k.base[2] + k.swayZ * 0.85],
                [k.base[0] + k.swayX * 0.90, k.base[1] + k.h, k.base[2] + k.swayZ * 1.15]
            ];
            const kelpGeo = makeTaperedTube(pts, [0.022 * S, 0.036 * S, 0.028 * S, 0.008 * S], 14, 8, {
                profile: 'ribbon', aspect: 2.6, normalHint: [0, 0, 1], capEnds: true
            });
            const kelpMesh = makeMesh(`reef_kelp_${k.tag}`, kelpGeo, matKelp);
            animGroup.add(kelpMesh);
        }

        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.042 * S, 0.004 * S],
            [0.036 * S, 0.034 * S],
            [0.024 * S, 0.052 * S],
            [0.014 * S, 0.046 * S],
            [0, 0.032 * S]
        ], lodSeg(10, 8));
        const barnaclePositions = [
            [1, -L.rBase * 0.62, L.baseH * 0.54, -L.rBase * 0.14, 0.22, -0.35],
            [2, L.rBase * 0.48, L.baseH * 0.56, -L.rBase * 0.46, -0.25, 0.28],
            [3, L.rBase * 0.14, L.baseH * 0.62, L.rBase * 0.64, 0.32, 0.10]
        ];
        for (const [bi, bx, by, bz, rx, rz] of barnaclePositions) {
            const barn = makeMesh(`reef_barnacle_${bi}`, barnacleGeo, matShell);
            barn.position.set(bx, by, bz);
            barn.rotation.set(rx, bi * 1.1, rz);
            animGroup.add(barn);
        }
        barnacleGeo.dispose();

        const pearlGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.04 });
        const pearlCoords = [
            [1, -0.09 * S, L.baseH * 0.88, L.rBase * 0.46],
            [2, L.rBase * 0.34, L.baseH * 0.86, L.rBase * 0.12],
            [3, -L.rBase * 0.34, L.baseH * 0.86, -L.rBase * 0.30]
        ];
        for (const [pi, px, py, pz] of pearlCoords) {
            const pearl = makeMesh(`reef_spore_pearl_${pi}`, pearlGeo, matGlow, false);
            pearl.position.set(px, py, pz);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.baseH * 0.55, L.rBase * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.heroX, L.heroBaseY + L.heroH + 0.02 * S, L.heroZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseRock, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_sea_sponge_colony', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}