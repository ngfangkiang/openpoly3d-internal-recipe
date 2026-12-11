// Asset: arena_beast_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted Greco-Roman Colosseum lion-beast guardian statue on a stepped travertine arena plinth.
// Features asymmetric arena shield, carved relief plaque, optional bronze fire-braziers, laurel banner & battle crest.

export const meta = {
    id: 'arena_beast_statue',
    name: 'Arena Beast Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'arena', 'beast', 'lion', 'greco_roman', 'colosseum', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_bronze', options: ['travertine_bronze', 'obsidian_gold', 'verdigris_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.1 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasArenaCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Colosseum Guardian',
            values: { colorway: 'travertine_bronze', accentColor: '', pedestalHeight: 1.15, hasBraziersAndBanner: true, hasArenaCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arena Shrine',
            values: { colorway: 'travertine_bronze', accentColor: '', pedestalHeight: 0.85, hasBraziersAndBanner: false, hasArenaCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Champion',
            values: { colorway: 'obsidian_gold', accentColor: '', pedestalHeight: 1.55, hasBraziersAndBanner: true, hasArenaCrest: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Torchlit Night Arena',
            values: { colorway: 'obsidian_gold', accentColor: '#FF6B2C', pedestalHeight: 1.25, hasBraziersAndBanner: true, hasArenaCrest: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Crowned Relic',
            values: { colorway: 'verdigris_marble', accentColor: '#00E5FF', pedestalHeight: 1.05, hasBraziersAndBanner: false, hasArenaCrest: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['greco_roman_colosseum_arch', 'gladiator_weapon_rack', 'roman_marble_brazier', 'arena_champion_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedHeadArmor, makeSculptedPawOrHoof,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_bronze', 'obsidian_gold', 'verdigris_marble'], 'travertine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.55, 1.15);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasArenaCrest = options.hasArenaCrest !== undefined ? Boolean(options.hasArenaCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndBanner, hasArenaCrest, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_bronze: {
            plinth: '#D6C8B2', plinthDark: '#9A8D7B', statue: '#C4B7A3',
            mane: '#ABA08F', bronze: '#C8963E', banner: '#A82E38', glow: '#FF8A2B'
        },
        obsidian_gold: {
            plinth: '#484D56', plinthDark: '#2E323A', statue: '#3A3F49',
            mane: '#2C3038', bronze: '#E0B04B', banner: '#7C2332', glow: '#FF6B2C'
        },
        verdigris_marble: {
            plinth: '#DDD8CE', plinthDark: '#8E9491', statue: '#55877B',
            mane: '#436E64', bronze: '#D4A552', banner: '#2E5B88', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseTierH = 0.24 * S;
    const subTierH = 0.18 * S;
    const pedBodyH = pedestalHeight * S;
    const capH = 0.20 * S;
    const capTopY = baseTierH + subTierH + pedBodyH + capH - 0.045 * S;

    const L = strictLayout({
        S,
        plinthBaseW: 3.10 * S, plinthBaseD: 3.10 * S, baseTierH,
        subTierW: 2.38 * S, subTierD: 2.48 * S, subTierH,
        pedW: 1.82 * S, pedD: 1.98 * S, pedBodyH,
        capW: 2.12 * S, capD: 2.24 * S, capH, capTopY,
        beastLen: 1.56 * S, chestRx: 0.44 * S, chestRy: 0.46 * S,
        headLen: 0.68 * S, craniumW: 0.48 * S, craniumH: 0.46 * S,
        rShield: 0.34 * S, rEye: 0.042 * S,
        hasBraziersAndBanner, hasArenaCrest
    });

    const matPlinth = makeMat('mat_arena_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matPlinthDark = makeMat('mat_arena_plinth_dark', 'stone_mineral', {
        color: pal.plinthDark, roughness: 0.84, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matStatue = makeMat('mat_arena_beast_stone', 'primary_surface', {
        color: pal.statue, roughness: 0.68, metalness: 0.06, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMane = makeMat('mat_arena_beast_mane', 'secondary_trim', {
        color: pal.mane, roughness: 0.74, metalness: 0.05, microKind: 'stone'
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: '#3B414B', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_arena_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_plinth) matByName.mat_arena_plinth.color.set(p.plinth);
        if (matByName.mat_arena_plinth_dark) matByName.mat_arena_plinth_dark.color.set(p.plinthDark);
        if (matByName.mat_arena_beast_stone) matByName.mat_arena_beast_stone.color.set(p.statue);
        if (matByName.mat_arena_beast_mane) matByName.mat_arena_beast_mane.color.set(p.mane);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_arena_ember) {
            matByName.mat_arena_ember.color.set(g);
            setDayEmissive(matByName.mat_arena_ember, g, 0.24);
            setNightEmissive(matByName.mat_arena_ember, g, 1.55);
        }
    });

    // ---- 1. Stepped Greco-Roman Arena Plinth ----
    const plinthGroup = makeGroup('arena_plinth_group');
    animGroup.add(plinthGroup);

    const baseTier = markNamedPart(makeMesh('plinth_base_tier', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.baseTierH, L.plinthBaseD, 0.06 * S, 2, 2.45)), matPlinthDark));
    baseTier.position.set(0, L.baseTierH * 0.5, 0);
    plinthGroup.add(baseTier);

    const subTierY = L.baseTierH - 0.015 * S;
    const subTier = markNamedPart(makeMesh('plinth_sub_tier', bakeConvexEdgeHighlight(makeRoundedBox(L.subTierW, L.subTierH, L.subTierD, 0.05 * S, 2, 2.5, 0.96)), matPlinth));
    subTier.position.set(0, subTierY + L.subTierH * 0.5, 0);
    plinthGroup.add(subTier);

    const pedY = subTierY + L.subTierH - 0.015 * S;
    const pedBody = markNamedPart(makeMesh('plinth_pedestal_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedBodyH, L.pedD, 0.055 * S, 2, 2.5, 0.94)), matPlinth));
    pedBody.position.set(0, pedY + L.pedBodyH * 0.5, 0);
    plinthGroup.add(pedBody);

    const capY = pedY + L.pedBodyH - 0.015 * S;
    const capMesh = markNamedPart(makeMesh('plinth_capstone', bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.055 * S, 2, 2.45)), matPlinthDark));
    capMesh.position.set(0, capY + L.capH * 0.5, 0);
    plinthGroup.add(capMesh);

    const corniceTrim = makeMesh('plinth_bronze_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.capW - 0.10 * S, 0.055 * S, L.capD - 0.10 * S, 0.018 * S, 2, 2.5)), matBronze);
    corniceTrim.position.set(0, capY + 0.01 * S, 0);
    plinthGroup.add(corniceTrim);

    // Fluted corner pilasters + bronze tie-rings (front & back 3/4 detail)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.pedBodyH + 0.02 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const ringGeo = makeLatheProfile([
        [0.055 * S, -0.018 * S], [0.082 * S, -0.014 * S], [0.088 * S, 0],
        [0.082 * S, 0.014 * S], [0.055 * S, 0.018 * S], [0.048 * S, 0], [0.055 * S, -0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matPlinthDark);
            pil.position.set(sx * (L.pedW * 0.46), pedY + L.pedBodyH * 0.5, sz * (L.pedD * 0.46));
            plinthGroup.add(pil);

            const ring = makeMesh(`plinth_ring_${tag}`, ringGeo, matBronze);
            ring.position.set(sx * (L.pedW * 0.48), pedY + L.pedBodyH * 0.36, sz * (L.pedD * 0.50 + 0.05 * S));
            ring.rotation.x = Math.PI * 0.5;
            plinthGroup.add(ring);
        }
    }
    pilasterGeo.dispose();
    ringGeo.dispose();

    // Front & Back recessed relief plaques + 512px Greco-Roman Arena Crest decal
    const plaqueH = Math.min(0.76 * S, L.pedBodyH * 0.72);
    const plaqueW = 1.12 * S;
    const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', makeRecessedPanel(plaqueW, plaqueH, 0.14 * S, 0.085 * S, 0.075 * S, 0.016 * S), matPlinthDark));
    frontPlaque.position.set(0, pedY + L.pedBodyH * 0.52, L.pedD * 0.5 + 0.025 * S);
    plinthGroup.add(frontPlaque);

    const backPlaque = makeMesh('plinth_back_plaque', makeRecessedPanel(plaqueW * 0.92, plaqueH * 0.88, 0.13 * S, 0.08 * S, 0.065 * S, 0.015 * S), matPlinthDark);
    backPlaque.position.set(0, pedY + L.pedBodyH * 0.52, -(L.pedD * 0.5 + 0.025 * S));
    backPlaque.rotation.y = Math.PI;
    plinthGroup.add(backPlaque);

    const arenaPlaqueMat = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#2B241E', primaryColor: '#E4B754', accentColor: pal.banner
        });
        ctx2d.strokeStyle = '#E4B754';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#F7E3B5';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA IX', w * 0.5, h * 0.22, w - 72);
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('VICTORIA FERAE', w * 0.5, h * 0.82, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.24 });

    mountSurfaceDecal('plinth_front_crest', frontPlaque, arenaPlaqueMat, [plaqueW * 0.78, plaqueH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.008 * S, parent: plinthGroup
    });

    // Side bronze frieze bars for 360-degree architectural relief
    const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, plaqueH * 0.76, L.pedD * 0.58, 0.02 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const sBar = makeMesh(`plinth_side_panel_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matPlinthDark);
        sBar.position.set(sx * (L.pedW * 0.5 + 0.01 * S), pedY + L.pedBodyH * 0.52, 0);
        plinthGroup.add(sBar);
    }
    sideBarGeo.dispose();

    // ---- 2. Sculpted Arena Beast Hero Statue ----
    const statueGroup = makeGroup('arena_beast_statue_group');
    animGroup.add(statueGroup);

    // Sculpted lion-beast torso tilted in a proud seated-rampant guardian pose
    const torsoSpec = createCreatureTorsoSpec(L.beastLen, L.chestRx, L.chestRy, 0.68, 0.84, 0.08 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05 * S,
        sternalKeel: 0.06 * S,
        bellyFlat: 0.04 * S,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.15 }
    });
    const torsoMesh = markNamedPart(makeMesh('beast_torso', bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 })), matStatue));
    const torsoPitch = -0.46; // Nose/chest tilted proudly upward (+Y)
    const torsoOriginY = L.capTopY + 0.78 * S;
    const torsoOriginZ = -0.06 * S;
    torsoMesh.position.set(0, torsoOriginY, torsoOriginZ);
    torsoMesh.rotation.x = torsoPitch;
    statueGroup.add(torsoMesh);

    const torsoToWorld = (lx, ly, lz) => {
        const cosP = Math.cos(torsoPitch);
        const sinP = Math.sin(torsoPitch);
        return [
            lx,
            torsoOriginY + ly * cosP - lz * sinP,
            torsoOriginZ + ly * sinP + lz * cosP
        ];
    };

    // Sculpted muscular neck + radial chunky lion mane ruff
    const neckBase = torsoToWorld(0, 0.08 * S, L.beastLen * 0.36);
    const neckTop = [0, neckBase[1] + 0.36 * S, neckBase[2] + 0.14 * S];
    const neckMesh = markNamedPart(makeMesh('beast_neck', bakeConvexEdgeHighlight(makeTaperedTube([
        [0, neckBase[1] - 0.10 * S, neckBase[2] - 0.08 * S],
        [0, neckBase[1] + 0.14 * S, neckBase[2] + 0.05 * S],
        neckTop
    ], [0.34 * S, 0.28 * S, 0.23 * S], 12, 12)), matStatue));
    statueGroup.add(neckMesh);

    const maneCenter = [0, neckBase[1] + 0.18 * S, neckBase[2] + 0.04 * S];
    const maneCore = markNamedPart(makeMesh('beast_mane_ruff', makeSmoothBlob(0.42 * S, {
        wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.8, scaleX: 1.18, scaleY: 1.12, scaleZ: 0.96, seed: 17
    }), matMane));
    maneCore.position.set(maneCenter[0], maneCenter[1], maneCenter[2]);
    statueGroup.add(maneCore);

    // Sculpted radial mane locks around head & upper back (strong 360 silhouette)
    const lockCount = 10;
    for (let i = 0; i < lockCount; i++) {
        const ang = (i / lockCount) * Math.PI * 2;
        const lx = Math.sin(ang) * 0.34 * S;
        const ly = Math.cos(ang) * 0.34 * S;
        const p0 = [maneCenter[0] + lx * 0.55, maneCenter[1] + ly * 0.55, maneCenter[2] + 0.08 * S];
        const p1 = [maneCenter[0] + lx * 1.18, maneCenter[1] + ly * 1.15 - 0.05 * S, maneCenter[2] - 0.08 * S];
        const p2 = [maneCenter[0] + lx * 1.32, maneCenter[1] + ly * 1.10 - 0.20 * S, maneCenter[2] - 0.26 * S];
        const lockMesh = makeMesh(`beast_mane_lock_${i + 1}`, makeTaperedTube([p0, p1, p2], [0.115 * S, 0.088 * S, 0.025 * S], 8, 7), matMane);
        statueGroup.add(lockMesh);
    }

    // Roaring Arena Lion Head + Sculpted Jaw, Fangs, Ears & Glowing Inlaid Eyes
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.28 * S,
        snoutH: 0.22 * S,
        snoutDrop: 0.05 * S,
        browRidge: 0.065 * S,
        orbitIndent: 0.03 * S,
        cheekboneFlare: 0.075 * S,
        tubularSeg: 16,
        radialSeg: 14
    };
    const headGroup = makeGroup('beast_head_group');
    headGroup.position.set(neckTop[0], neckTop[1] + 0.04 * S, neckTop[2] + 0.04 * S);
    headGroup.rotation.x = -0.10;
    statueGroup.add(headGroup);

    const headMesh = markNamedPart(makeMesh('beast_head', bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec)), matStatue));
    headGroup.add(headMesh);

    // Lower roaring jaw + carved fangs
    const lowerJaw = markNamedPart(makeMesh('beast_lower_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.34 * S, 0.035 * S, 2, 2.4, 0.85)), matStatue));
    lowerJaw.position.set(0, -0.16 * S, 0.26 * S);
    lowerJaw.rotation.x = 0.38;
    headGroup.add(lowerJaw);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fangUp = makeMesh(`beast_fang_up_${tag}`, makeTaperedTube([
            [sx * 0.075 * S, -0.05 * S, 0.42 * S],
            [sx * 0.078 * S, -0.13 * S, 0.44 * S]
        ], [0.024 * S, 0.005 * S], 6, 6), matBronze);
        const fangLow = makeMesh(`beast_fang_low_${tag}`, makeTaperedTube([
            [sx * 0.068 * S, -0.17 * S, 0.37 * S],
            [sx * 0.070 * S, -0.11 * S, 0.39 * S]
        ], [0.020 * S, 0.004 * S], 6, 6), matBronze);
        headGroup.add(fangUp, fangLow);

        const ear = makeMesh(`beast_ear_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.09 * S, 0.03 * S, 2, 2.3, 0.72)), matMane);
        ear.position.set(sx * 0.18 * S, 0.21 * S, 0.02 * S);
        ear.rotation.set(-0.15, sx * 0.28, -sx * 0.32);
        headGroup.add(ear);

        // Glowing inlaid arena eye gems (localized <= 10% accent)
        const eyeGem = makeMesh(`beast_eye_${tag}`, makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.9 }), matEmber);
        eyeGem.position.set(sx * 0.135 * S, 0.055 * S, 0.26 * S);
        headGroup.add(eyeGem);
    }

    const noseBridge = makeMesh('beast_nose', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.075 * S, 0.08 * S, 0.025 * S, 2, 2.4)), matPlinthDark);
    noseBridge.position.set(0, -0.015 * S, 0.50 * S);
    headGroup.add(noseBridge);

    // Optional Gilded Bronze Arena Battle Crest / Crown (structure knob)
    if (hasArenaCrest) {
        const headArmor = markNamedPart(makeMesh('beast_arena_helm', bakeConvexEdgeHighlight(makeConformedHeadArmor(headSpec, {
            tStart: 0.08, tEnd: 0.74, segZ: 10, segA: 12, spanAngleDeg: 145, thickness: 0.028 * S, clearance: 0.018 * S, crestHeight: 0.09 * S
        })), matBronze));
        headGroup.add(headArmor);

        const crestFin = makeMesh('beast_helm_crest_fin', bakeConvexEdgeHighlight(makeTaperedTube([
            [0, 0.24 * S, 0.22 * S],
            [0, 0.39 * S, 0.08 * S],
            [0, 0.34 * S, -0.14 * S],
            [0, 0.20 * S, -0.24 * S]
        ], [0.032 * S, 0.052 * S, 0.044 * S, 0.018 * S], 10, 8, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] })), matBanner);
        headGroup.add(crestFin);

        // Asymmetric arena gladiator pauldron on right shoulder (-X)
        const shPos = torsoToWorld(-0.40 * S, 0.10 * S, 0.32 * S);
        const pauldron = markNamedPart(makeMesh('beast_shoulder_pauldron', bakeConvexEdgeHighlight(makeSmoothBlob(0.28 * S, {
            wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.25
        })), matBronze));
        pauldron.position.set(shPos[0], shPos[1], shPos[2]);
        pauldron.rotation.set(0.2, 0.18, 0.35);
        statueGroup.add(pauldron);
    }

    // ---- 3. Sculpted Forelimbs, Haunches, Paws & Asymmetric Arena Shield ----
    const shieldCenter = [0.36 * S, L.capTopY + 0.16 * S, 0.62 * S];
    const shieldGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rShield * 0.92, -0.04 * S], [L.rShield, 0.02 * S],
        [L.rShield * 0.86, 0.08 * S], [L.rShield * 0.36, 0.14 * S], [0, 0.16 * S]
    ], 18);
    const arenaShield = markNamedPart(makeMesh('beast_arena_shield', bakeConvexEdgeHighlight(shieldGeo), matBronze));
    arenaShield.position.set(shieldCenter[0], shieldCenter[1], shieldCenter[2]);
    arenaShield.rotation.set(0.24, -0.22, -0.18);
    statueGroup.add(arenaShield);

    const shieldBase = makeMesh('beast_shield_support', makeRoundedBox(0.46 * S, 0.16 * S, 0.46 * S, 0.04 * S, 2, 2.4), matPlinthDark);
    shieldBase.position.set(shieldCenter[0], L.capTopY + 0.06 * S, shieldCenter[2]);
    statueGroup.add(shieldBase);

    // Forelimbs: Left forepaw (+X) rests heroically atop the arena shield; Right forepaw (-X) plants on capstone
    const shL = torsoToWorld(0.32 * S, -0.04 * S, 0.34 * S);
    const shR = torsoToWorld(-0.32 * S, -0.04 * S, 0.34 * S);
    const pawLPos = [shieldCenter[0] - 0.02 * S, shieldCenter[1] + 0.15 * S, shieldCenter[2] - 0.04 * S];
    const pawRPos = [-0.34 * S, L.capTopY + 0.06 * S, 0.58 * S];

    const forelegL = markNamedPart(makeMesh('beast_foreleg_l', bakeConvexEdgeHighlight(makeTaperedTube([
        shL,
        [0.39 * S, (shL[1] + pawLPos[1]) * 0.52, 0.48 * S],
        [pawLPos[0], pawLPos[1] + 0.06 * S, pawLPos[2] - 0.04 * S]
    ], [0.19 * S, 0.145 * S, 0.115 * S], 12, 10)), matStatue));
    const forelegR = markNamedPart(makeMesh('beast_foreleg_r', bakeConvexEdgeHighlight(makeTaperedTube([
        shR,
        [-0.38 * S, (shR[1] + pawRPos[1]) * 0.52, 0.42 * S],
        [pawRPos[0], pawRPos[1] + 0.06 * S, pawRPos[2] - 0.04 * S]
    ], [0.19 * S, 0.145 * S, 0.115 * S], 12, 10)), matStatue));
    statueGroup.add(forelegL, forelegR);

    const pawMats = { primary: matStatue, claw: matBronze, pad: matPlinthDark };
    const pawFL = makeSculptedPawOrHoof('beast_paw_fl', 'feline_paw', pawMats, { scale: 1.25 * S });
    pawFL.position.set(pawLPos[0], pawLPos[1] - 0.03 * S, pawLPos[2]);
    pawFL.rotation.set(0.18, -0.14, 0);
    const pawFR = makeSculptedPawOrHoof('beast_paw_fr', 'feline_paw', pawMats, { scale: 1.25 * S });
    pawFR.position.set(pawRPos[0], L.capTopY - 0.01 * S, pawRPos[2]);
    pawFR.rotation.y = 0.12;
    statueGroup.add(pawFL, pawFR);

    // Muscular seated rear haunches + rear paws
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hipPt = torsoToWorld(sx * 0.28 * S, -0.06 * S, -0.44 * S);
        const haunch = markNamedPart(makeMesh(`beast_haunch_${tag}`, makeSmoothBlob(0.32 * S, {
            wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.82, scaleY: 1.18, scaleZ: 1.28, seed: sx > 0 ? 5 : 9
        }), matStatue));
        haunch.position.set(hipPt[0] + sx * 0.08 * S, L.capTopY + 0.34 * S, -0.48 * S);
        statueGroup.add(haunch);

        const hindLeg = makeMesh(`beast_hindleg_${tag}`, bakeConvexEdgeHighlight(makeTaperedTube([
            [hipPt[0] + sx * 0.10 * S, L.capTopY + 0.28 * S, -0.58 * S],
            [sx * 0.42 * S, L.capTopY + 0.11 * S, -0.42 * S],
            [sx * 0.40 * S, L.capTopY + 0.08 * S, -0.14 * S]
        ], [0.17 * S, 0.13 * S, 0.11 * S], 10, 9)), matStatue);
        statueGroup.add(hindLeg);

        const pawRear = makeSculptedPawOrHoof(`beast_paw_b${tag}`, 'feline_paw', pawMats, { scale: 1.22 * S });
        pawRear.position.set(sx * 0.40 * S, L.capTopY - 0.01 * S, -0.08 * S);
        pawRear.rotation.y = -sx * 0.16;
        statueGroup.add(pawRear);
    }

    // Curled stone tail sweeping along right rear flank (rich back_34 & top_down silhouette)
    const tailRoot = torsoToWorld(0, -0.02 * S, -L.beastLen * 0.44);
    const tailMesh = markNamedPart(makeMesh('beast_tail', bakeConvexEdgeHighlight(makeTaperedTube([
        tailRoot,
        [-0.24 * S, L.capTopY + 0.14 * S, -0.82 * S],
        [-0.56 * S, L.capTopY + 0.16 * S, -0.62 * S],
        [-0.64 * S, L.capTopY + 0.28 * S, -0.26 * S],
        [-0.56 * S, L.capTopY + 0.48 * S, -0.14 * S]
    ], [0.095 * S, 0.072 * S, 0.062 * S, 0.052 * S, 0.044 * S], 16, 8)), matStatue));
    statueGroup.add(tailMesh);

    const tailTuft = makeMesh('beast_tail_tuft', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.9 }), matMane);
    tailTuft.position.set(-0.56 * S, L.capTopY + 0.54 * S, -0.13 * S);
    statueGroup.add(tailTuft);

    // ---- 4. Optional Flanking Arena Braziers & Victory Banner (structure knob) ----
    if (hasBraziersAndBanner) {
        const brazierX = L.plinthBaseW * 0.5 - 0.34 * S;
        const brazierZ = L.plinthBaseD * 0.5 - 0.36 * S;
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.01 * S], [0.12 * S, 0.09 * S], [0.23 * S, 0.18 * S],
            [0.25 * S, 0.24 * S], [0.19 * S, 0.24 * S], [0.16 * S, 0.16 * S], [0, 0.14 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * brazierX;
            const bz = brazierZ;
            const bBaseY = L.baseTierH - 0.012 * S;
            const bowlY = bBaseY + 0.58 * S;

            const pad = makeMesh(`brazier_pad_${tag}`, makeRoundedBox(0.42 * S, 0.09 * S, 0.42 * S, 0.025 * S, 2, 2.5), matPlinth);
            pad.position.set(bx, bBaseY + 0.045 * S, bz);
            animGroup.add(pad);

            for (let legIdx = 0; legIdx < 3; legIdx++) {
                const a = (legIdx / 3) * Math.PI * 2 + Math.PI * 0.16;
                makeStrutBetween(
                    `brazier_leg_${tag}_${legIdx + 1}`,
                    [bx + Math.cos(a) * 0.14 * S, bBaseY + 0.07 * S, bz + Math.sin(a) * 0.14 * S],
                    [bx + Math.cos(a) * 0.09 * S, bowlY + 0.06 * S, bz + Math.sin(a) * 0.09 * S],
                    0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S }
                );
            }

            const bowl = markNamedPart(makeMesh(`arena_brazier_${tag}`, bakeConvexEdgeHighlight(brazierBowlGeo), matBronze));
            bowl.position.set(bx, bowlY, bz);
            const embers = makeMesh(`brazier_embers_${tag}`, emberGeo, matEmber, false);
            embers.position.set(bx, bowlY + 0.20 * S, bz);
            animGroup.add(bowl, embers);

            addSocket(`vfx_brazier_${tag}`, animGroup, [bx, bowlY + 0.28 * S, bz], [0, 0, 0], { accepts: ['vfx_status'] });
        }
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        // Asymmetric Arena Victory Standard Pole & Draped Banner behind left rear (+X, -Z)
        const poleBase = [0.76 * S, L.capTopY - 0.04 * S, -0.76 * S];
        const poleTop = [0.96 * S, L.capTopY + 2.08 * S, -0.92 * S];
        makeStrutBetween('arena_banner_pole', poleBase, poleTop, [0.032 * S, 0.024 * S], matBronze, { parent: animGroup, embed: 0.04 * S });

        const crossBar = makeMesh('arena_banner_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.042 * S, 0.042 * S, 0.012 * S, 2, 2.5)), matBronze);
        crossBar.position.set(poleTop[0] + 0.06 * S, poleTop[1] - 0.16 * S, poleTop[2]);
        crossBar.rotation.y = -0.32;
        animGroup.add(crossBar);

        const finial = makeMesh('arena_banner_finial', makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.5 }), matBronze);
        finial.position.set(poleTop[0], poleTop[1] + 0.05 * S, poleTop[2]);
        animGroup.add(finial);

        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.18 * S, 0.016 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            curveZ: 0.08 * S, pleatAmp: 0.024 * S, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_victory_banner', bannerGeo, matBanner));
        bannerMesh.position.set(poleTop[0] + 0.06 * S, poleTop[1] - 0.17 * S, poleTop[2] + 0.02 * S);
        bannerMesh.rotation.y = -0.32 + (rand() - 0.5) * 0.04;
        bannerMesh.receiveShadow = false;
        animGroup.add(bannerMesh);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.baseTierH, L.plinthBaseD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.capTopY + 1.98 * S, 0.24 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_arena_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_arena_beast', type: 'box', parentNode: animGroup, layer: 'architecture' });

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