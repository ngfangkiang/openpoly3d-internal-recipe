// Asset: bronze_warrior_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental cast-bronze hoplite warrior sculpture on a stepped classical travertine plinth
// Supports spear_and_shield & greatsword_guard silhouettes, optional corner braziers, and nightMode glow

export const meta = {
    id: 'bronze_warrior_statue',
    name: 'Bronze Warrior Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_statue', 'plaza_focal', 'night_braziers'],
    sceneTags: ['statue', 'warrior', 'bronze', 'monument', 'greco_roman', 'classical', 'plaza', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_bronze', options: ['aged_bronze', 'verdigris_patina', 'gilded_imperial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.75, step: 0.15 },
        weaponPose: { type: 'select', group: 'structure', default: 'spear_and_shield', options: ['spear_and_shield', 'greatsword_guard'] },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aged Bronze Hoplite',
            values: { colorway: 'aged_bronze', accentColor: '', plinthHeight: 1.35, weaponPose: 'spear_and_shield', hasCornerBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Verdigris Guardian',
            values: { colorway: 'verdigris_patina', accentColor: '', plinthHeight: 1.05, weaponPose: 'greatsword_guard', hasCornerBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Gilded Imperial Monument',
            values: { colorway: 'gilded_imperial', accentColor: '', plinthHeight: 1.75, weaponPose: 'spear_and_shield', hasCornerBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Bronze Sentinel',
            values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', plinthHeight: 1.50, weaponPose: 'spear_and_shield', hasCornerBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Patina Greatsword Vigil',
            values: { colorway: 'verdigris_patina', accentColor: '#00E5FF', plinthHeight: 1.20, weaponPose: 'greatsword_guard', hasCornerBraziers: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['marble_ionic_column', 'laurel_brazier_pedestal', 'roman_triumphal_arch', 'classical_fountain_basin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeCurvedPatch, makeSubdividedSheet,
        makeTaperedTube, makeVinylHead, makeHelmetShell, createHumanoidTorsoSpec,
        makeDiamondBlade, makeSmoothBlob, makeStrutBetween, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_bronze', 'verdigris_patina', 'gilded_imperial'], 'aged_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 1.05, 1.75, 1.35);
    const weaponPose = pick(options.weaponPose, ['spear_and_shield', 'greatsword_guard'], 'spear_and_shield');
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, weaponPose, hasCornerBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aged_bronze: {
            bronze: '#8B623B',
            bronzeDark: '#5A412C',
            goldTrim: '#C9964C',
            marble: '#E6DDD0',
            stoneBase: '#4E5560',
            glow: '#FF9E2C'
        },
        verdigris_patina: {
            bronze: '#4E8278',
            bronzeDark: '#355A55',
            goldTrim: '#B5935A',
            marble: '#DCD7C9',
            stoneBase: '#444C56',
            glow: '#40E0D0'
        },
        gilded_imperial: {
            bronze: '#BA8B3E',
            bronzeDark: '#735326',
            goldTrim: '#E5BE62',
            marble: '#F0ECE3',
            stoneBase: '#333942',
            glow: '#FFB340'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const step1H = 0.24 * S;
    const step2H = 0.22 * S;
    const corniceH = 0.18 * S;
    const plateH = 0.12 * S;
    const dadoH = Math.max(0.45 * S, plinthHeight * S - step1H - step2H - corniceH);
    const statueBaseY = step1H + step2H + dadoH + corniceH + plateH - 0.05 * S;

    const L = strictLayout({
        S,
        baseW: 2.55 * S,
        step1H,
        step2W: 2.15 * S,
        step2H,
        dadoW: 1.62 * S,
        dadoH,
        corniceW: 1.92 * S,
        corniceH,
        plateW: 1.48 * S,
        plateH,
        statueBaseY,
        legH: 1.06 * S,
        torsoH: 0.94 * S,
        headH: 0.56 * S,
        rShield: 0.54 * S,
        rSpear: 0.030 * S,
        rBrazier: 0.16 * S,
        hasCornerBraziers: hasCornerBraziers ? 1 : 0,
        isSpearPose: weaponPose === 'spear_and_shield' ? 1 : 0
    });

    const matStoneBase = makeMat('mat_statue_stone_base', 'stone_mineral', {
        color: pal.stoneBase,
        roughness: 0.90,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
        color: pal.marble,
        roughness: 0.82,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matBronzeDark = makeMat('mat_statue_bronze_dark', 'secondary_trim', {
        color: pal.bronzeDark,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.82,
        aoMode: 'warm'
    });
    const matGoldTrim = makeMat('mat_statue_gold_trim', 'metal_hardware', {
        color: pal.goldTrim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matEmber = makeMat('mat_statue_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
        if (matByName.mat_statue_bronze_dark) matByName.mat_statue_bronze_dark.color.set(p.bronzeDark);
        if (matByName.mat_statue_gold_trim) matByName.mat_statue_gold_trim.color.set(p.goldTrim);
        if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
        if (matByName.mat_statue_stone_base) matByName.mat_statue_stone_base.color.set(p.stoneBase);
        if (matByName.mat_statue_ember) {
            matByName.mat_statue_ember.color.set(g);
            setDayEmissive(matByName.mat_statue_ember, g, 0.28);
            setNightEmissive(matByName.mat_statue_ember, g, 1.60);
        }
    });

    // ---- 1. Stepped Classical Pedestal ----
    const plinthGroup = makeGroup('statue_plinth_group');
    animGroup.add(plinthGroup);

    const step1 = markNamedPart(makeMesh('plinth_step_lower', makeRoundedBox(L.baseW, L.step1H, L.baseW, 0.06 * S, 2, 2.45), matStoneBase));
    step1.position.set(0, L.step1H * 0.5, 0);
    plinthGroup.add(step1);

    const step2Y = L.step1H - 0.015 * S;
    const step2 = markNamedPart(makeMesh('plinth_step_upper', makeRoundedBox(L.step2W, L.step2H, L.step2W, 0.055 * S, 2, 2.45), matMarble));
    step2.position.set(0, step2Y + L.step2H * 0.5, 0);
    plinthGroup.add(step2);

    const dadoBaseY = step2Y + L.step2H - 0.015 * S;
    const dado = markNamedPart(makeMesh('plinth_dado_core', bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.06 * S, 2, 2.5, 0.92)), matMarble));
    dado.position.set(0, dadoBaseY + L.dadoH * 0.5, 0);
    plinthGroup.add(dado);

    const pilGeo = makeRoundedBox(0.20 * S, L.dadoH - 0.06 * S, 0.20 * S, 0.03 * S, 1, 2.5);
    const pilCapGeo = makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStoneBase);
            pil.position.set(sx * (L.dadoW * 0.45), dadoBaseY + L.dadoH * 0.5, sz * (L.dadoW * 0.45));
            const cap = makeMesh(`plinth_pilaster_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilCapGeo, matGoldTrim);
            cap.position.set(sx * (L.dadoW * 0.45), dadoBaseY + L.dadoH - 0.05 * S, sz * (L.dadoW * 0.45));
            plinthGroup.add(pil, cap);
        }
    }
    pilGeo.dispose();
    pilCapGeo.dispose();

    const frameW = L.dadoW * 0.62;
    const frameH = Math.min(L.dadoH * 0.64, 0.58 * S);
    const frameD = 0.14 * S;
    const frameGeo = makeRecessedPanel(frameW, frameH, frameD, 0.07 * S, 0.05 * S, 0.015 * S);
    const frameY = dadoBaseY + L.dadoH * 0.52;
    const dadoHalfAtFrame = L.dadoW * 0.5 * (1 - 0.08 * 0.52);
    let frontReliefMesh = null;
    for (const [fi, fx, fz, fry] of [
        ['front', 0, dadoHalfAtFrame + frameD * 0.42, 0],
        ['back', 0, -(dadoHalfAtFrame + frameD * 0.42), Math.PI],
        ['left', dadoHalfAtFrame + frameD * 0.42, 0, Math.PI * 0.5],
        ['right', -(dadoHalfAtFrame + frameD * 0.42), 0, -Math.PI * 0.5]
    ]) {
        const fr = makeMesh(`plinth_relief_${fi}`, frameGeo, matStoneBase);
        fr.position.set(fx, frameY, fz);
        fr.rotation.y = fry;
        plinthGroup.add(fr);
        if (fi === 'front') frontReliefMesh = fr;
    }
    frameGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_statue_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.bronzeDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.goldTrim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        ctx2d.fillStyle = pal.goldTrim;
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTOR INVICTUS', w * 0.5, h * 0.40, w - 96);
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('MMXXVI', w * 0.5, h * 0.68, w - 140);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.48 });

    if (frontReliefMesh) {
        mountSurfaceDecal('plinth_plaque_decal', frontReliefMesh, matPlaque, [frameW * 0.74, frameH * 0.70], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.05 * S,
            surfaceOffset: 0.008 * S,
            parent: plinthGroup
        });
    }

    const corniceY = dadoBaseY + L.dadoH - 0.015 * S;
    const cornice = markNamedPart(makeMesh('plinth_cornice_cap', makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.045 * S, 2, 2.45), matMarble));
    cornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    plinthGroup.add(cornice);

    const plateY = corniceY + L.corniceH - 0.012 * S;
    const bronzePlate = markNamedPart(makeMesh('statue_bronze_plinth_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.035 * S, 2, 2.5)), matBronzeDark));
    bronzePlate.position.set(0, plateY + L.plateH * 0.5, 0);
    plinthGroup.add(bronzePlate);

    if (hasCornerBraziers) {
        const brazierGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.78, 0],
            [L.rBrazier * 0.72, 0.05 * S],
            [L.rBrazier * 0.36, 0.14 * S],
            [L.rBrazier * 0.32, 0.32 * S],
            [L.rBrazier * 0.96, 0.42 * S],
            [L.rBrazier * 1.06, 0.49 * S],
            [L.rBrazier * 0.90, 0.51 * S],
            [L.rBrazier * 0.76, 0.44 * S],
            [0, 0.42 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.72, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 });
        for (const [bx, bz, tag] of [
            [0.84, 0.84, 'lf'],
            [-0.84, 0.84, 'rf'],
            [0.84, -0.84, 'lb'],
            [-0.84, -0.84, 'rb']
        ]) {
            const bGroup = makeGroup(`plinth_brazier_${tag}`);
            const bowl = makeMesh(`brazier_bowl_${tag}`, brazierGeo, matBronzeDark);
            const coal = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            coal.position.set(0, 0.46 * S, 0);
            bGroup.add(bowl, coal);
            placeOnPlinth(bGroup, step1, { xRatio: bx, zRatio: bz, margin: 0.14 * S, embed: 0.02 * S });
            plinthGroup.add(bGroup);
        }
        brazierGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 2. Bronze Warrior Sculpture ----
    const statueGroup = makeGroup('bronze_warrior_figure');
    animGroup.add(statueGroup);

    const footY = L.statueBaseY;
    const hipY = footY + L.legH;
    const legSpecs = [
        { tag: 'l', xFoot: 0.25 * S, zFoot: 0.14 * S, xHip: 0.18 * S, zHip: 0.02 * S, yaw: 0.18 },
        { tag: 'r', xFoot: -0.25 * S, zFoot: -0.09 * S, xHip: -0.18 * S, zHip: -0.02 * S, yaw: -0.20 }
    ];

    const bootGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.38 * S, 0.055 * S, 2, 2.35);
    const toeCapGeo = makeRoundedBox(0.19 * S, 0.11 * S, 0.16 * S, 0.04 * S, 2, 2.4);
    const kneeGeo = makeCurvedPatch(0.18 * S, 0.18 * S, 0.045 * S, 1.8, 1.2, { segX: 8, segY: 8, oval: 0.85 });

    for (const lg of legSpecs) {
        const boot = makeMesh(`warrior_boot_${lg.tag}`, bootGeo, matBronzeDark);
        boot.position.set(lg.xFoot, footY + 0.06 * S, lg.zFoot + 0.05 * S);
        boot.rotation.y = lg.yaw;
        statueGroup.add(boot);

        const toe = makeMesh(`warrior_toecap_${lg.tag}`, toeCapGeo, matGoldTrim);
        toe.position.set(lg.xFoot + Math.sin(lg.yaw) * 0.14 * S, footY + 0.05 * S, lg.zFoot + 0.05 * S + Math.cos(lg.yaw) * 0.14 * S);
        toe.rotation.y = lg.yaw;
        statueGroup.add(toe);

        const kneePos = [(lg.xFoot + lg.xHip) * 0.5, footY + L.legH * 0.50, (lg.zFoot + lg.zHip) * 0.5 + 0.06 * S];
        const shinMesh = makeMesh(`warrior_greave_${lg.tag}`, makeTaperedTube(
            [[lg.xFoot, footY + 0.08 * S, lg.zFoot], kneePos],
            [0.092 * S, 0.122 * S],
            8,
            12
        ), matBronze);
        const thighMesh = makeMesh(`warrior_thigh_${lg.tag}`, makeTaperedTube(
            [kneePos, [lg.xHip, hipY + 0.05 * S, lg.zHip]],
            [0.128 * S, 0.152 * S],
            8,
            12
        ), matBronzeDark);
        statueGroup.add(shinMesh, thighMesh);

        const kneePad = makeMesh(`warrior_poleyn_${lg.tag}`, kneeGeo, matGoldTrim);
        kneePad.position.set(kneePos[0], kneePos[1] + 0.01 * S, kneePos[2] + 0.105 * S);
        kneePad.rotation.y = lg.yaw * 0.5;
        statueGroup.add(kneePad);
    }
    bootGeo.dispose();
    toeCapGeo.dispose();
    kneeGeo.dispose();

    // Armored pteruges skirt & embossed waist belt
    const skirtGeo = makeLatheProfile([
        [0, 0],
        [0.40 * S, 0],
        [0.42 * S, 0.06 * S],
        [0.34 * S, 0.34 * S],
        [0.30 * S, 0.42 * S],
        [0, 0.42 * S]
    ], 18);
    const skirt = markNamedPart(makeMesh('warrior_pteruges_skirt', skirtGeo, matBronzeDark));
    skirt.position.set(0, hipY - 0.24 * S, 0);
    statueGroup.add(skirt);
    skirtGeo.dispose();

    const lameGeo = makeRoundedBox(0.11 * S, 0.34 * S, 0.045 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 8; li++) {
        const ang = (li / 8) * Math.PI * 2 + Math.PI / 8;
        const lame = makeMesh(`warrior_skirt_lame_${li + 1}`, lameGeo, li % 2 === 0 ? matBronze : matGoldTrim);
        lame.position.set(Math.sin(ang) * 0.35 * S, hipY - 0.07 * S, Math.cos(ang) * 0.35 * S);
        lame.rotation.y = ang;
        lame.rotation.x = -0.14;
        statueGroup.add(lame);
    }
    lameGeo.dispose();

    const beltGeo = makeLatheProfile([
        [0, 0],
        [0.33 * S, 0],
        [0.36 * S, 0.03 * S],
        [0.36 * S, 0.13 * S],
        [0.33 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 20);
    const belt = markNamedPart(makeMesh('warrior_waist_belt', beltGeo, matGoldTrim));
    belt.position.set(0, hipY + 0.05 * S, 0);
    statueGroup.add(belt);
    beltGeo.dispose();

    const buckle = makeMesh('warrior_belt_buckle', makeRoundedBox(0.16 * S, 0.18 * S, 0.08 * S, 0.03 * S, 2, 2.4), matBronze);
    buckle.position.set(0, hipY + 0.13 * S, 0.34 * S);
    statueGroup.add(buckle);

    // Sculpted bronze muscle cuirass torso
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: 1.18,
        chestRx: 0.37 * S,
        chestRz: 0.25 * S,
        waistTuck: 0.74,
        hipFlare: 0.88
    });
    const torsoBaseY = hipY + 0.08 * S;
    const cuirass = markNamedPart(makeMesh('warrior_bronze_cuirass', bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 20 })), matBronze));
    cuirass.position.set(0, torsoBaseY, 0);
    statueGroup.add(cuirass);

    const pecGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.65 });
    for (const sx of [-1, 1]) {
        const pec = makeMesh(`warrior_pectoral_${sx > 0 ? 'l' : 'r'}`, pecGeo, matBronze);
        pec.position.set(sx * 0.145 * S, torsoBaseY + L.torsoH * 0.66, 0.21 * S);
        statueGroup.add(pec);
    }
    pecGeo.dispose();

    // Asymmetric diagonal bronze baldric strap (Hero Asymmetry)
    const baldric = makeMesh('warrior_chest_baldric', makeTaperedTube([
        [0.24 * S, torsoBaseY + L.torsoH * 0.94, 0.14 * S],
        [0.06 * S, torsoBaseY + L.torsoH * 0.56, 0.275 * S],
        [-0.24 * S, torsoBaseY + L.torsoH * 0.12, 0.24 * S],
        [-0.28 * S, torsoBaseY + L.torsoH * 0.10, -0.18 * S],
        [0.02 * S, torsoBaseY + L.torsoH * 0.56, -0.25 * S],
        [0.22 * S, torsoBaseY + L.torsoH * 0.92, -0.12 * S]
    ], 0.042 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true }), matGoldTrim);
    statueGroup.add(baldric);

    // Shoulder pauldrons + fibula clasps
    const shoulderY = torsoBaseY + L.torsoH * 0.84;
    const pauldronGeo = makeCurvedPatch(0.34 * S, 0.28 * S, 0.045 * S, 1.9, 1.3, { segX: 10, segY: 8, oval: 0.82 });
    const pauldronRimGeo = makeCurvedPatch(0.36 * S, 0.10 * S, 0.050 * S, 1.8, 0.8, { segX: 10, segY: 6, oval: 0.78 });
    const claspGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.028 * S], [0.045 * S, 0.052 * S], [0, 0.056 * S]], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pauld = markNamedPart(makeMesh(`warrior_pauldron_${tag}`, pauldronGeo, matBronze));
        pauld.position.set(sx * 0.43 * S, shoulderY + 0.02 * S, 0);
        pauld.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.22);
        const rim = makeMesh(`warrior_pauldron_rim_${tag}`, pauldronRimGeo, matGoldTrim);
        rim.position.set(sx * 0.45 * S, shoulderY - 0.07 * S, 0);
        rim.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.22);
        const clasp = makeMesh(`warrior_cloak_clasp_${tag}`, claspGeo, matGoldTrim);
        clasp.position.set(sx * 0.22 * S, torsoBaseY + L.torsoH * 0.90, 0.16 * S);
        clasp.rotation.x = Math.PI * 0.42;
        statueGroup.add(pauld, rim, clasp);
    }
    pauldronGeo.dispose();
    pauldronRimGeo.dispose();
    claspGeo.dispose();

    // Flowing sculpted bronze chlamys cloak (back-3/4 silhouette hero)
    const cloakGeo = makeSubdividedSheet(0.66 * S, 1.52 * S, 0.052 * S, {
        segX: 14,
        segY: 16,
        topWidthRatio: 0.88,
        bottomWidthRatio: 1.52,
        curveZ: -0.24 * S,
        slopeZ: -0.18 * S,
        wrapCurvX: 0.95,
        pleatAmp: 0.045 * S,
        pleatCount: 4,
        centered: false
    });
    const cloak = markNamedPart(makeMesh('warrior_bronze_cloak', cloakGeo, matBronzeDark));
    cloak.position.set(0.05 * S, torsoBaseY + L.torsoH * 0.92, -0.22 * S);
    cloak.rotation.z = 0.06;
    statueGroup.add(cloak);
    cloakGeo.dispose();

    // Neck, bronze head & crested Corinthian helmet
    const neckBaseY = torsoBaseY + L.torsoH - 0.04 * S;
    const neckGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.115 * S, 0.10 * S],
        [0.122 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    const neck = makeMesh('warrior_neck', neckGeo, matBronze);
    neck.position.set(0, neckBaseY, 0);
    statueGroup.add(neck);
    neckGeo.dispose();

    const headCenterY = neckBaseY + 0.14 * S + L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('warrior_bronze_head', makeVinylHead(L.headH, 16), matBronzeDark));
    headMesh.position.set(0, headCenterY, 0);
    statueGroup.add(headMesh);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.048 * S,
        crownExpand: 0.065 * S,
        wallThick: 0.028 * S,
        faceOpenHalfWDeg: 50,
        faceTopElevDeg: 22,
        faceBotElevDeg: -26,
        browPeak: 0.032 * S,
        browOverhang: 0.040 * S,
        cheekDropDeg: 24,
        napeFlare: 0.036 * S
    };
    const helmMesh = markNamedPart(makeMesh('warrior_corinthian_helmet', bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg)), matBronze));
    helmMesh.position.set(0, headCenterY, 0);
    statueGroup.add(helmMesh);

    const noseGuard = makeMesh('warrior_helmet_noseguard', makeRoundedBox(0.042 * S, 0.16 * S, 0.052 * S, 0.012 * S, 1, 2.5), matGoldTrim);
    noseGuard.position.set(0, headCenterY + 0.02 * S, L.headH * 0.49);
    statueGroup.add(noseGuard);

    // Sweeping Corinthian helmet crest (arch + horsehair plume)
    const crestPts = [
        [0.14 * S, 0.18 * S],
        [0.24 * S, 0.34 * S],
        [0.08 * S, 0.47 * S],
        [-0.18 * S, 0.44 * S],
        [-0.36 * S, 0.26 * S],
        [-0.44 * S, -0.06 * S],
        [-0.30 * S, -0.02 * S],
        [-0.22 * S, 0.18 * S],
        [-0.08 * S, 0.26 * S],
        [0.08 * S, 0.24 * S]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.075 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.025 * S });
    const crestPlume = markNamedPart(makeMesh('warrior_helmet_crest_plume', crestGeo, matGoldTrim));
    crestPlume.position.set(0, headCenterY + L.headH * 0.24, 0.02 * S);
    statueGroup.add(crestPlume);
    crestGeo.dispose();

    const crestHolder = makeMesh('warrior_crest_mount', makeRoundedBox(0.085 * S, 0.11 * S, 0.24 * S, 0.022 * S, 1, 2.5), matBronzeDark);
    crestHolder.position.set(0, headCenterY + L.headH * 0.56, -0.02 * S);
    statueGroup.add(crestHolder);

    // ---- 3. Arms, Weapons & Shield (Structural Silhouette Knob) ----
    const gauntletGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.042 * S, 2, 2.35);
    let topMarkerY = headCenterY + L.headH * 0.56 + 0.42 * S;

    if (weaponPose === 'spear_and_shield') {
        // Right arm (-X) raised holding tall grounded bronze spear
        const rShoulder = [-0.42 * S, shoulderY, 0.02 * S];
        const rElbow = [-0.56 * S, shoulderY - 0.16 * S, 0.16 * S];
        const rHand = [-0.54 * S, shoulderY + 0.18 * S, 0.30 * S];
        statueGroup.add(
            makeMesh('warrior_arm_upper_r', makeTaperedTube([rShoulder, rElbow], [0.115 * S, 0.095 * S], 8, 12), matBronze),
            makeMesh('warrior_arm_lower_r', makeTaperedTube([rElbow, rHand], [0.092 * S, 0.076 * S], 8, 12), matBronzeDark)
        );
        const handR = makeMesh('warrior_gauntlet_r', gauntletGeo, matGoldTrim);
        handR.position.set(rHand[0], rHand[1], rHand[2]);
        statueGroup.add(handR);

        // Tall grounded bronze dory spear
        const spearBotY = footY + 0.02 * S;
        const spearTopY = headCenterY + L.headH * 0.95;
        topMarkerY = spearTopY + 0.52 * S;
        const spearShaft = markNamedPart(makeMesh('warrior_bronze_spear_shaft', makeTaperedTube(
            [[rHand[0], spearBotY, rHand[2]], [rHand[0], spearTopY, rHand[2]]],
            [L.rSpear * 0.9, L.rSpear],
            10,
            10
        ), matBronzeDark));
        const spearHead = markNamedPart(makeMesh('warrior_spear_blade', bakeConvexEdgeHighlight(makeDiamondBlade(0.56 * S, 0.055 * S, 0.115 * S, 0.036 * S, 0.68)), matGoldTrim));
        spearHead.position.set(rHand[0], spearTopY - 0.04 * S, rHand[2]);
        const spearCollar = makeMesh('warrior_spear_collar', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.10 * S], [0, 0.10 * S]], 12), matBronze);
        spearCollar.position.set(rHand[0], spearTopY - 0.11 * S, rHand[2]);
        statueGroup.add(spearShaft, spearHead, spearCollar);

        // Left arm (+X) braced outward carrying domed hoplite round shield
        const lShoulder = [0.42 * S, shoulderY, 0.02 * S];
        const lElbow = [0.56 * S, shoulderY - 0.24 * S, 0.10 * S];
        const lHand = [0.50 * S, shoulderY - 0.16 * S, 0.28 * S];
        statueGroup.add(
            makeMesh('warrior_arm_upper_l', makeTaperedTube([lShoulder, lElbow], [0.115 * S, 0.095 * S], 8, 12), matBronze),
            makeMesh('warrior_arm_lower_l', makeTaperedTube([lElbow, lHand], [0.092 * S, 0.076 * S], 8, 12), matBronzeDark)
        );
        const handL = makeMesh('warrior_gauntlet_l', gauntletGeo, matGoldTrim);
        handL.position.set(lHand[0], lHand[1], lHand[2]);
        statueGroup.add(handL);

        const shieldGroup = makeGroup('warrior_hoplite_shield_group');
        shieldGroup.position.set(0.58 * S, shoulderY - 0.22 * S, 0.20 * S);
        shieldGroup.rotation.set(0.08, 0.56, -0.10);
        statueGroup.add(shieldGroup);

        const shieldDishGeo = makeLatheProfile([
            [0, 0],
            [L.rShield * 0.96, 0.01 * S],
            [L.rShield, 0.05 * S],
            [L.rShield * 0.92, 0.095 * S],
            [L.rShield * 0.60, 0.145 * S],
            [L.rShield * 0.22, 0.175 * S],
            [0, 0.185 * S]
        ], 24);
        shieldDishGeo.rotateX(Math.PI * 0.5);
        const shieldDish = markNamedPart(makeMesh('warrior_hoplite_shield', shieldDishGeo, matBronze));
        shieldGroup.add(shieldDish);
        shieldDishGeo.dispose();

        const shieldRimGeo = makeLatheProfile([
            [L.rShield * 0.88, 0.02 * S],
            [L.rShield * 1.03, 0.02 * S],
            [L.rShield * 1.03, 0.095 * S],
            [L.rShield * 0.88, 0.095 * S],
            [L.rShield * 0.88, 0.02 * S]
        ], 24);
        shieldRimGeo.rotateX(Math.PI * 0.5);
        const shieldRim = makeMesh('warrior_shield_rim', shieldRimGeo, matGoldTrim);
        shieldGroup.add(shieldRim);
        shieldRimGeo.dispose();

        const shieldBoss = makeMesh('warrior_shield_boss', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65 }), matGoldTrim);
        shieldBoss.position.set(0, 0, 0.175 * S);
        shieldGroup.add(shieldBoss);

        const shieldCrestMat = makeCanvasDecal('mat_statue_shield_crest', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5;
            ctx2d.fillStyle = pal.bronze;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.goldTrim;
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.goldTrim;
            for (let ri = 0; ri < 12; ri++) {
                const a = (ri / 12) * Math.PI * 2;
                ctx2d.save();
                ctx2d.translate(cx, cy);
                ctx2d.rotate(a);
                ctx2d.beginPath();
                ctx2d.moveTo(-12, -w * 0.14);
                ctx2d.lineTo(0, -w * 0.36);
                ctx2d.lineTo(12, -w * 0.14);
                ctx2d.closePath();
                ctx2d.fill();
                ctx2d.restore();
            }
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.52 });
        mountSurfaceDecal('warrior_shield_sunburst', shieldDish, shieldCrestMat, [L.rShield * 1.62, L.rShield * 1.62], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.012 * S,
            conformToSurface: 'auto',
            parent: shieldGroup
        });

        makeStrutBetween('warrior_shield_grip_bar', [lHand[0], lHand[1], lHand[2]], [0.54 * S, shoulderY - 0.22 * S, 0.22 * S], 0.028 * S, matBronzeDark, { parent: statueGroup, embed: 0.03 * S });
    } else {
        // Greatsword Guard pose: both hands gripping planted ceremonial bronze greatsword at +Z centerline
        const swordZ = 0.46 * S;
        const pommelY = hipY + 0.36 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sh = [sx * 0.42 * S, shoulderY, 0.02 * S];
            const el = [sx * 0.46 * S, shoulderY - 0.28 * S, 0.22 * S];
            const hd = [sx * 0.08 * S, pommelY - (sx > 0 ? 0.02 * S : 0.10 * S), swordZ];
            statueGroup.add(
                makeMesh(`warrior_arm_upper_${tag}`, makeTaperedTube([sh, el], [0.115 * S, 0.095 * S], 8, 12), matBronze),
                makeMesh(`warrior_arm_lower_${tag}`, makeTaperedTube([el, hd], [0.092 * S, 0.076 * S], 8, 12), matBronzeDark)
            );
            const gnt = makeMesh(`warrior_gauntlet_${tag}`, gauntletGeo, matGoldTrim);
            gnt.position.set(hd[0], hd[1], hd[2]);
            statueGroup.add(gnt);
        }

        const bladeLen = pommelY - 0.24 * S - footY;
        const swordBlade = markNamedPart(makeMesh('warrior_greatsword_blade', bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.11 * S, 0.16 * S, 0.048 * S, 0.84)), matBronze));
        swordBlade.position.set(0, pommelY - 0.24 * S, swordZ);
        swordBlade.rotation.z = Math.PI;
        statueGroup.add(swordBlade);

        const crossguard = markNamedPart(makeMesh('warrior_greatsword_guard', makeRoundedBox(0.56 * S, 0.095 * S, 0.11 * S, 0.03 * S, 2, 2.45), matGoldTrim));
        crossguard.position.set(0, pommelY - 0.22 * S, swordZ);
        const hiltGrip = makeMesh('warrior_greatsword_grip', makeTaperedTube([[0, pommelY - 0.22 * S, swordZ], [0, pommelY + 0.14 * S, swordZ]], [0.044 * S, 0.040 * S], 6, 10), matBronzeDark);
        const pommel = makeMesh('warrior_greatsword_pommel', makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGoldTrim);
        pommel.position.set(0, pommelY + 0.17 * S, swordZ);
        statueGroup.add(crossguard, hiltGrip, pommel);

        const bucklerGeo = makeLatheProfile([[0, 0], [0.24 * S, 0.01 * S], [0.25 * S, 0.045 * S], [0.16 * S, 0.085 * S], [0, 0.095 * S]], 16);
        bucklerGeo.rotateZ(-Math.PI * 0.5);
        const buckler = makeMesh('warrior_forearm_buckler', bucklerGeo, matGoldTrim);
        buckler.position.set(0.42 * S, shoulderY - 0.34 * S, 0.30 * S);
        buckler.rotation.y = 0.45;
        statueGroup.add(buckler);
        bucklerGeo.dispose();
    }
    gauntletGeo.dispose();

    // ---- 4. Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.step1H, L.baseW * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topMarkerY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture' });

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