// Asset: arena_bear_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental stylized arena bear statue on stepped stone plinth with gladiator armor & fire braziers.
// Archetype: nature_structure (#15) | Rig: static_diorama | Facing: +Z

export const meta = {
    id: 'arena_bear_statue',
    name: 'Arena Bear Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_statue', 'arena_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'bear', 'arena', 'monument', 'greco_roman', 'gladiator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marble_bronze', options: ['marble_bronze', 'obsidian_gold', 'weathered_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.1, max: 2.0, step: 0.15 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        hasGladiatorArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marble Bronze Champion', values: { colorway: 'marble_bronze', accentColor: '', pedestalHeight: 1.5, hasBraziers: true, hasGladiatorArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Humble Stone Shrine', values: { colorway: 'weathered_sandstone', accentColor: '', pedestalHeight: 1.1, hasBraziers: false, hasGladiatorArmor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Arena Monument', values: { colorway: 'marble_bronze', accentColor: '', pedestalHeight: 2.0, hasBraziers: true, hasGladiatorArmor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Arena Guardian', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pedestalHeight: 1.65, hasBraziers: true, hasGladiatorArmor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Arena Sentinel', values: { colorway: 'obsidian_gold', accentColor: '#FF6B2B', pedestalHeight: 1.35, hasBraziers: false, hasGladiatorArmor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_colosseum_arch', 'arena_gladiator_rack', 'greco_roman_victory_column', 'arena_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marble_bronze', 'obsidian_gold', 'weathered_sandstone'], 'marble_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.1, 2.0, 1.5);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const hasGladiatorArmor = options.hasGladiatorArmor !== undefined ? Boolean(options.hasGladiatorArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziers, hasGladiatorArmor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marble_bronze: {
            stone: '#DDD6C7', darkStone: '#6E737D', statue: '#EAE3D5',
            bronze: '#C99646', banner: '#B8333E', eye: '#262A33', glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#3D424D', darkStone: '#252932', statue: '#4D5361',
            bronze: '#E0B14E', banner: '#2E5CA8', eye: '#D4A24C', glow: '#FF9E2C'
        },
        weathered_sandstone: {
            stone: '#D2B486', darkStone: '#7C654B', statue: '#DFC498',
            bronze: '#9E7843', banner: '#8F3C2F', eye: '#342B24', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.marble_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pedH = pedestalHeight * S;
    const L = strictLayout({
        S,
        plinthW: 3.65 * S, plinthH: 0.34 * S, plinthD: 3.65 * S,
        tier2W: 2.95 * S, tier2H: 0.28 * S, tier2D: 2.95 * S,
        pedW: 1.92 * S, pedH, pedD: 1.92 * S,
        corniceW: 2.18 * S, corniceH: 0.22 * S, corniceD: 2.18 * S,
        bearScale: 1.05 * S,
        hasBraziers: hasBraziers ? 1 : 0,
        hasGladiatorArmor: hasGladiatorArmor ? 1 : 0
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_arena_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matStatue = makeMat('mat_bear_statue', 'stone_mineral', {
        color: pal.statue, roughness: 0.58, metalness: 0.06, aoBottom: 0.58, aoTop: 1.06
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_bear_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.12, metalness: 0.24
    });
    const matGlow = makeMat('mat_arena_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marble_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_dark_stone) matByName.mat_arena_dark_stone.color.set(p.darkStone);
        if (matByName.mat_bear_statue) matByName.mat_bear_statue.color.set(p.statue);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_bear_eye) matByName.mat_bear_eye.color.set(p.eye);
        if (matByName.mat_arena_flame) {
            matByName.mat_arena_flame.color.set(g);
            setDayEmissive(matByName.mat_arena_flame, g, 0.30);
            setNightEmissive(matByName.mat_arena_flame, g, 1.55);
        }
    });

    // ---- 1. Stepped Arena Plinth & Monument Pedestal ----
    const plinthBase = markNamedPart(makeMesh(
        'arena_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.5)),
        matDarkStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2Y = L.plinthH + L.tier2H * 0.5 - 0.015 * S;
    const plinthTier2 = markNamedPart(makeMesh(
        'arena_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.06 * S, 2, 2.5, 0.96)),
        matStone
    ));
    plinthTier2.position.set(0, tier2Y, 0);
    animGroup.add(plinthTier2);

    const clampGeo = makeRoundedBox(0.28 * S, 0.18 * S, 0.28 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`plinth_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBronze);
            c.position.set(sx * (L.tier2W * 0.47), L.plinthH + 0.07 * S, sz * (L.tier2D * 0.47));
            animGroup.add(c);
        }
    }
    clampGeo.dispose();

    const pedBaseY = L.plinthH + L.tier2H - 0.03 * S;
    const pedCollar = makeMesh(
        'pedestal_base_collar',
        makeRoundedBox(L.pedW + 0.24 * S, 0.20 * S, L.pedD + 0.24 * S, 0.04 * S, 2, 2.5, 0.94),
        matDarkStone
    );
    pedCollar.position.set(0, pedBaseY + 0.09 * S, 0);
    animGroup.add(pedCollar);

    const pedestal = markNamedPart(makeMesh(
        'arena_statue_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.07 * S, 2, 2.45, 0.92)),
        matStone
    ));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedTopY = pedBaseY + L.pedH;
    const pedCornice = markNamedPart(makeMesh(
        'pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.05 * S, 2, 2.5, 1.05)),
        matDarkStone
    ));
    pedCornice.position.set(0, pedTopY + L.corniceH * 0.42, 0);
    animGroup.add(pedCornice);
    const statueFloorY = pedTopY + L.corniceH * 0.92;

    const pilGeo = makeRoundedBox(0.24 * S, L.pedH * 0.86, 0.24 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDarkStone);
            pil.position.set(sx * (L.pedW * 0.46), pedBaseY + L.pedH * 0.50, sz * (L.pedD * 0.46));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // Front & rear recessed bronze plaques (512px decals)
    const plaqueH = Math.min(L.pedH * 0.62, 0.86 * S);
    const plaqueW = L.pedW * 0.64;
    const frontRecess = markNamedPart(makeMesh(
        'pedestal_front_plaque',
        makeRecessedPanel(plaqueW, plaqueH, 0.16 * S, 0.08 * S, 0.09 * S, 0.018 * S),
        matBronze
    ));
    frontRecess.position.set(0, pedBaseY + L.pedH * 0.52, L.pedD * 0.48 + 0.03 * S);
    animGroup.add(frontRecess);

    const matFrontPlaque = makeCanvasDecal('mat_arena_plaque_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, 42, 0, Math.PI * 2);
        ctx2d.fill();
        for (const dx of [-46, -16, 16, 46]) {
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5 + dx, h * 0.24 + Math.abs(dx) * 0.18, 13, 20, dx * 0.008, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2E6CE';
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('URSA ARENA', w * 0.5, h * 0.80, w - 96);
    }, {
        width: 512, height: 320, roughness: 0.36, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('pedestal_front_inscription', frontRecess, matFrontPlaque, [plaqueW * 0.78, plaqueH * 0.78], {
        face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rearRecess = makeMesh(
        'pedestal_rear_relief',
        makeRecessedPanel(plaqueW * 0.86, plaqueH * 0.86, 0.14 * S, 0.07 * S, 0.08 * S, 0.016 * S, { upAxis: '-z' }),
        matBronze
    );
    rearRecess.position.set(0, pedBaseY + L.pedH * 0.52, -(L.pedD * 0.48 + 0.03 * S));
    animGroup.add(rearRecess);

    const matRearMotif = makeCanvasDecal('mat_arena_plaque_rear', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#252932', primaryColor: pal.bronze, accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('pedestal_rear_crest', rearRecess, matRearMotif, [plaqueW * 0.64, plaqueH * 0.64], {
        face: '-z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Asymmetric draped arena cloth banner on left-side of pedestal
    const bannerRod = makeMesh(
        'pedestal_banner_rod',
        makeRoundedBox(0.10 * S, 0.09 * S, 0.96 * S, 0.025 * S, 1, 2.5),
        matBronze
    );
    bannerRod.position.set(L.pedW * 0.50 + 0.06 * S, pedTopY - 0.14 * S, 0);
    animGroup.add(bannerRod);

    const bannerGeo = makeSubdividedSheet(0.76 * S, Math.min(L.pedH * 0.78, 1.08 * S), 0.032 * S, {
        segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
        curveZ: 0.06 * S, pleatAmp: 0.024 * S, pleatCount: 3, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('pedestal_arena_banner', bannerGeo, matBanner));
    bannerMesh.position.set(L.pedW * 0.50 + 0.07 * S, pedTopY - 0.18 * S, 0);
    bannerMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    // ---- 2. Hero Sculpted Arena Bear Statue ----
    const bearGroup = makeGroup('arena_bear_sculpture');
    bearGroup.position.set(0, statueFloorY - 0.02 * S, 0);
    animGroup.add(bearGroup);

    const B = L.bearScale;
    const blobSeg = lodSeg(12, 8);
    const latheSeg = lodSeg(14, 10);

    // Hind legs & planted paws
    const thighGeo = makeSmoothBlob(0.28 * B, { wSeg: blobSeg, hSeg: 9, amp: 0.05, scaleX: 0.88, scaleY: 1.25, scaleZ: 1.05, seed: 11 });
    const calfGeo = makeLatheProfile([
        [0, 0], [0.19 * B, 0], [0.21 * B, 0.14 * B], [0.18 * B, 0.36 * B], [0.22 * B, 0.48 * B], [0, 0.48 * B]
    ], latheSeg);
    const pawGeo = makeRoundedBox(0.32 * B, 0.16 * B, 0.46 * B, 0.065 * B, 2, 2.35, 0.90);
    const clawGeo = makeLatheProfile([[0, 0], [0.032 * B, 0], [0.024 * B, 0.06 * B], [0, 0.12 * B]], 7);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const paw = makeMesh(`bear_hind_paw_${tag}`, pawGeo, matStatue);
        paw.position.set(sx * 0.34 * B, 0.08 * B, 0.06 * B);
        paw.rotation.y = sx * 0.16;
        bearGroup.add(paw);

        for (const cx of [-0.09 * B, 0, 0.09 * B]) {
            const claw = makeMesh(`bear_hind_claw_${tag}_${cx === 0 ? 'm' : cx > 0 ? 'o' : 'i'}`, clawGeo, matBronze);
            claw.position.set(sx * 0.34 * B + cx, 0.06 * B, 0.29 * B);
            claw.rotation.x = Math.PI * 0.46;
            bearGroup.add(claw);
        }

        const calf = makeMesh(`bear_hind_calf_${tag}`, calfGeo, matStatue);
        calf.position.set(sx * 0.33 * B, 0.10 * B, -0.04 * B);
        calf.rotation.x = 0.08;
        bearGroup.add(calf);

        const thigh = makeMesh(`bear_hind_thigh_${tag}`, thighGeo, matStatue);
        thigh.position.set(sx * 0.32 * B, 0.62 * B, -0.05 * B);
        thigh.rotation.z = sx * -0.10;
        bearGroup.add(thigh);
    }
    thighGeo.dispose(); calfGeo.dispose(); pawGeo.dispose();

    // Pelvis, muscular barrel torso, chest, shoulder hump & short tail
    const pelvis = makeMesh('bear_pelvis', makeSmoothBlob(0.46 * B, { wSeg: blobSeg, hSeg: 10, amp: 0.04, scaleX: 1.12, scaleY: 0.88, scaleZ: 0.96, seed: 21 }), matStatue);
    pelvis.position.set(0, 0.72 * B, -0.06 * B);
    bearGroup.add(pelvis);

    const torso = markNamedPart(makeMesh('bear_torso_core', makeSmoothBlob(0.58 * B, { wSeg: blobSeg, hSeg: 10, amp: 0.045, scaleX: 1.12, scaleY: 1.16, scaleZ: 0.98, seed: 22 }), matStatue));
    torso.position.set(0, 1.18 * B, -0.02 * B);
    torso.rotation.x = 0.09;
    bearGroup.add(torso);

    const chestMuscle = makeMesh('bear_chest_plate', makeSmoothBlob(0.42 * B, { wSeg: blobSeg, hSeg: 9, amp: 0.04, scaleX: 1.24, scaleY: 0.92, scaleZ: 0.82, seed: 23 }), matStatue);
    chestMuscle.position.set(0, 1.38 * B, 0.22 * B);
    bearGroup.add(chestMuscle);

    const shoulderHump = makeMesh('bear_shoulder_hump', makeSmoothBlob(0.40 * B, { wSeg: blobSeg, hSeg: 9, amp: 0.05, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.92, seed: 24 }), matStatue);
    shoulderHump.position.set(0, 1.66 * B, -0.14 * B);
    bearGroup.add(shoulderHump);

    const bearTail = makeMesh('bear_tail', makeSmoothBlob(0.14 * B, { wSeg: 8, hSeg: 7, amp: 0.06, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.15, seed: 25 }), matStatue);
    bearTail.position.set(0, 0.72 * B, -0.50 * B);
    bearGroup.add(bearTail);

    // Neck & expressive roaring bear head
    const bearNeck = makeMesh('bear_neck', makeSmoothBlob(0.32 * B, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.10, scaleY: 0.92, scaleZ: 1.05, seed: 30 }), matStatue);
    bearNeck.position.set(0, 1.80 * B, 0.08 * B);
    bearGroup.add(bearNeck);

    const headY = 2.08 * B;
    const headZ = 0.22 * B;
    const bearHead = markNamedPart(makeMesh('bear_head_cranium', makeSmoothBlob(0.37 * B, { wSeg: blobSeg, hSeg: 10, amp: 0.04, scaleX: 1.08, scaleY: 0.98, scaleZ: 1.04, seed: 31 }), matStatue));
    bearHead.position.set(0, headY, headZ);
    bearHead.rotation.x = -0.10;
    bearGroup.add(bearHead);

    const snout = makeMesh('bear_snout', makeRoundedBox(0.34 * B, 0.22 * B, 0.34 * B, 0.085 * B, 2, 2.35, 0.84), matStatue);
    snout.position.set(0, headY - 0.03 * B, headZ + 0.34 * B);
    snout.rotation.x = 0.08;
    bearGroup.add(snout);

    const nose = makeMesh('bear_nose', makeRoundedBox(0.14 * B, 0.10 * B, 0.10 * B, 0.038 * B, 2, 2.3), matDarkStone);
    nose.position.set(0, headY + 0.02 * B, headZ + 0.50 * B);
    bearGroup.add(nose);

    const jawLower = makeMesh('bear_jaw_lower', makeRoundedBox(0.28 * B, 0.12 * B, 0.28 * B, 0.048 * B, 2, 2.35, 0.85), matStatue);
    jawLower.position.set(0, headY - 0.18 * B, headZ + 0.28 * B);
    jawLower.rotation.x = 0.30;
    bearGroup.add(jawLower);

    const browRidge = makeMesh('bear_brow_ridge', makeRoundedBox(0.46 * B, 0.11 * B, 0.16 * B, 0.042 * B, 2, 2.4), matStatue);
    browRidge.position.set(0, headY + 0.15 * B, headZ + 0.28 * B);
    browRidge.rotation.x = 0.16;
    bearGroup.add(browRidge);

    const earGeo = makeSmoothBlob(0.125 * B, { wSeg: 9, hSeg: 7, amp: 0.04, scaleX: 1.05, scaleY: 1.05, scaleZ: 0.62, seed: 32 });
    const eyeGeo = new THREE.SphereGeometry(0.052 * B, 10, 8);
    const fangGeo = makeLatheProfile([[0, 0], [0.024 * B, 0], [0.016 * B, 0.05 * B], [0, 0.095 * B]], 7);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ear = makeMesh(`bear_ear_${tag}`, earGeo, matStatue);
        ear.position.set(sx * 0.29 * B, headY + 0.29 * B, headZ - 0.02 * B);
        ear.rotation.z = sx * -0.25;
        bearGroup.add(ear);

        const eye = makeMesh(`bear_eye_${tag}`, eyeGeo, matEye);
        eye.position.set(sx * 0.17 * B, headY + 0.07 * B, headZ + 0.30 * B);
        bearGroup.add(eye);

        const fang = makeMesh(`bear_fang_${tag}`, fangGeo, matBronze);
        fang.position.set(sx * 0.095 * B, headY - 0.11 * B, headZ + 0.42 * B);
        fang.rotation.x = Math.PI;
        bearGroup.add(fang);
    }
    earGeo.dispose(); eyeGeo.dispose(); fangGeo.dispose();

    // Powerful Forearms (Left braced down toward shield, Right raised in heroic roar)
    const upperArmGeo = makeSmoothBlob(0.24 * B, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 1.32, scaleZ: 0.96, seed: 40 });
    const forearmGeo = makeLatheProfile([
        [0, 0], [0.16 * B, 0], [0.19 * B, 0.22 * B], [0.21 * B, 0.46 * B], [0, 0.46 * B]
    ], latheSeg);
    const frontPawGeo = makeRoundedBox(0.26 * B, 0.22 * B, 0.28 * B, 0.07 * B, 2, 2.3);

    // Left arm (+X) braced forward-down
    const upperArmL = makeMesh('bear_upper_arm_l', upperArmGeo, matStatue);
    upperArmL.position.set(0.58 * B, 1.36 * B, 0.10 * B);
    upperArmL.rotation.set(-0.28, 0, 0.28);
    bearGroup.add(upperArmL);

    const forearmL = makeMesh('bear_forearm_l', forearmGeo, matStatue);
    forearmL.position.set(0.68 * B, 0.92 * B, 0.28 * B);
    forearmL.rotation.set(0.45, 0, -0.18);
    bearGroup.add(forearmL);

    const frontPawL = makeMesh('bear_front_paw_l', frontPawGeo, matStatue);
    frontPawL.position.set(0.66 * B, 0.88 * B, 0.42 * B);
    bearGroup.add(frontPawL);

    // Right arm (-X) raised high in arena victory gesture
    const upperArmR = makeMesh('bear_upper_arm_r', upperArmGeo, matStatue);
    upperArmR.position.set(-0.62 * B, 1.54 * B, 0.08 * B);
    upperArmR.rotation.set(-0.42, 0, -0.68);
    bearGroup.add(upperArmR);

    const forearmR = makeMesh('bear_forearm_r', forearmGeo, matStatue);
    forearmR.position.set(-0.84 * B, 1.72 * B, 0.28 * B);
    forearmR.rotation.set(-0.22, 0, 0.24);
    bearGroup.add(forearmR);

    const frontPawR = makeMesh('bear_front_paw_r', frontPawGeo, matStatue);
    frontPawR.position.set(-0.92 * B, 2.18 * B, 0.36 * B);
    frontPawR.rotation.z = 0.22;
    bearGroup.add(frontPawR);

    upperArmGeo.dispose(); forearmGeo.dispose(); frontPawGeo.dispose(); clawGeo.dispose();

    // ---- 3. Optional Gladiator Armor, Tower Shield & Champion Mace ----
    if (hasGladiatorArmor) {
        // Asymmetric right shoulder pauldron (-X)
        const pauldronGeo = makeCurvedPatch(0.56 * B, 0.44 * B, 0.065 * B, 0.95, 0.85, { segX: 8, segY: 6, oval: 0.35 });
        const pauldron = markNamedPart(makeMesh('bear_gladiator_pauldron', pauldronGeo, matBronze));
        pauldron.position.set(-0.66 * B, 1.72 * B, 0.04 * B);
        pauldron.rotation.set(-0.18, -Math.PI * 0.48, -0.42);
        bearGroup.add(pauldron);
        pauldronGeo.dispose();

        // Diagonal bronze bandolier strap across chest
        const strapGeo = makeTaperedTube([
            [-0.52 * B, 1.66 * B, 0.26 * B],
            [-0.14 * B, 1.38 * B, 0.49 * B],
            [0.28 * B, 1.06 * B, 0.46 * B],
            [0.48 * B, 0.94 * B, 0.14 * B]
        ], 0.068 * B, 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
        const chestStrap = makeMesh('bear_chest_bandolier', strapGeo, matBronze);
        bearGroup.add(chestStrap);
        strapGeo.dispose();

        // Gladiator waist belt + buckle
        const beltGeo = makeLatheProfile([
            [0.48 * B, -0.09 * B], [0.54 * B, -0.08 * B], [0.55 * B, 0.08 * B], [0.48 * B, 0.09 * B]
        ], latheSeg, [1.08, 1.0, 0.94]);
        const belt = makeMesh('bear_arena_belt', beltGeo, matBronze);
        belt.position.set(0, 0.88 * B, -0.02 * B);
        bearGroup.add(belt);
        beltGeo.dispose();

        const beltBuckle = makeMesh('bear_belt_buckle', makeRoundedBox(0.24 * B, 0.22 * B, 0.10 * B, 0.03 * B, 2, 2.5), matGlow, false);
        beltBuckle.position.set(0, 0.88 * B, 0.48 * B);
        bearGroup.add(beltBuckle);

        // Bronze forearm bracers
        const bracerGeo = makeLatheProfile([
            [0.19 * B, 0], [0.225 * B, 0.02 * B], [0.235 * B, 0.18 * B], [0.20 * B, 0.20 * B]
        ], 12);
        const bracerL = makeMesh('bear_bracer_l', bracerGeo, matBronze);
        bracerL.position.set(0.66 * B, 0.96 * B, 0.32 * B);
        bracerL.rotation.set(0.45, 0, -0.18);
        const bracerR = makeMesh('bear_bracer_r', bracerGeo, matBronze);
        bracerR.position.set(-0.88 * B, 1.92 * B, 0.32 * B);
        bracerR.rotation.set(-0.22, 0, 0.24);
        bearGroup.add(bracerL, bracerR);
        bracerGeo.dispose();

        // Champion bronze laurel crown around brow
        const crownGeo = makeTaperedTube([
            [-0.34 * B, headY + 0.18 * B, headZ + 0.12 * B],
            [-0.22 * B, headY + 0.24 * B, headZ + 0.30 * B],
            [0, headY + 0.28 * B, headZ + 0.36 * B],
            [0.22 * B, headY + 0.24 * B, headZ + 0.30 * B],
            [0.34 * B, headY + 0.18 * B, headZ + 0.12 * B]
        ], [0.03 * B, 0.045 * B, 0.055 * B, 0.045 * B, 0.03 * B], 14, 7, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const crown = markNamedPart(makeMesh('bear_laurel_crown', crownGeo, matBronze));
        bearGroup.add(crown);
        crownGeo.dispose();

        // Gladiator Arena Tower Shield braced firmly on pedestal under left paw
        const shieldGeo = makeCurvedPatch(0.68 * B, 1.06 * B, 0.08 * B, 0.55, 0.08, { segX: 8, segY: 6, oval: 0.14 });
        const shield = markNamedPart(makeMesh('arena_gladiator_shield', shieldGeo, matBronze));
        shield.position.set(0.68 * B, 0.54 * B, 0.54 * B);
        shield.rotation.set(-0.08, 0.32, 0);
        bearGroup.add(shield);
        shieldGeo.dispose();

        const shieldBoss = makeMesh('arena_shield_boss', new THREE.SphereGeometry(0.14 * B, 10, 8), matDarkStone);
        shieldBoss.scale.set(1.0, 1.0, 0.55);
        shieldBoss.position.set(0.71 * B, 0.54 * B, 0.62 * B);
        shieldBoss.rotation.y = 0.32;
        bearGroup.add(shieldBoss);

        // Raised Champion Arena Halberd / Mace in right paw
        const maceShaft = makeStrutBetween(
            'bear_arena_mace_shaft',
            [-0.84 * B, 1.82 * B, 0.34 * B],
            [-1.08 * B, 2.74 * B, 0.42 * B],
            0.042 * B,
            matDarkStone,
            { parent: bearGroup, embed: 0.02 * B }
        );
        const maceHead = markNamedPart(makeMesh(
            'bear_arena_mace_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * B, 0.32 * B, 0.28 * B, 0.05 * B, 2, 2.4)),
            matBronze
        ));
        maceHead.position.set(-1.08 * B, 2.76 * B, 0.42 * B);
        maceHead.rotation.set(0.08, Math.PI * 0.25, 0.24);
        bearGroup.add(maceHead);
        void maceShaft;
    }

    // ---- 4. Optional Corner Arena Braziers (Clamped Strictly on Plinth) ----
    if (hasBraziers) {
        const standGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.11 * S, 0.14 * S],
            [0.09 * S, 0.56 * S], [0.17 * S, 0.64 * S], [0, 0.64 * S]
        ], 10);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.29 * S, 0.16 * S], [0.31 * S, 0.26 * S],
            [0.24 * S, 0.26 * S], [0.18 * S, 0.10 * S], [0, 0.10 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.48, scaleZ: 1.15, seed: 51 });
        const flameGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0.04 * S], [0.15 * S, 0.16 * S], [0.09 * S, 0.32 * S], [0, 0.46 * S]
        ], 9);

        const corners = [
            ['fl', 0.80, 0.80],
            ['fr', -0.80, 0.80],
            ['bl', 0.80, -0.80],
            ['br', -0.80, -0.80]
        ];
        for (const [tag, rx, rz] of corners) {
            const stand = makeMesh(`arena_brazier_stand_${tag}`, standGeo, matDarkStone);
            placeOnPlinth(stand, plinthBase, { xRatio: rx, zRatio: rz, margin: 0.22 * S, embed: 0.025 * S });
            animGroup.add(stand);

            const bx = stand.position.x;
            const by = stand.position.y + 0.60 * S;
            const bz = stand.position.z;

            const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, by, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matDarkStone);
            ember.position.set(bx, by + 0.20 * S, bz);
            animGroup.add(ember);

            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(bx, by + 0.22 * S, bz);
            animGroup.add(flame);
        }
        standGeo.dispose(); bowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();
    }

    // ---- 5. Standard Sockets & Colliders ----
    const statueTopY = statueFloorY + 2.52 * B;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, statueTopY + 0.12 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([plinthBase, plinthTier2, pedestal, pedCornice], {
        name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(bearGroup, {
        name: 'col_bear_sculpture', type: 'box', parentNode: animGroup, layer: 'architecture'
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