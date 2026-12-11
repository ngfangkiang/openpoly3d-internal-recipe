// Asset: arena_angel_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental classical winged angel statue on stepped arena plinth with optional corner braziers & radiant halo.

export const meta = {
    id: 'arena_angel_statue',
    name: 'Arena Angel Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['statue', 'angel', 'arena', 'monument', 'greco_roman', 'marble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'travertine_bronze', 'obsidian_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        hasRadiantHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Gold Angel', values: { colorway: 'carrara_gold', accentColor: '', wingSpan: 1.0, hasBraziers: true, hasRadiantHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Arena Relic', values: { colorway: 'travertine_bronze', accentColor: '', wingSpan: 0.85, hasBraziers: false, hasRadiantHalo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Seraph Monument', values: { colorway: 'carrara_gold', accentColor: '#FFBE42', wingSpan: 1.25, hasBraziers: true, hasRadiantHalo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Vigil', values: { colorway: 'obsidian_azure', accentColor: '#00E5FF', wingSpan: 1.1, hasBraziers: true, hasRadiantHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bronze Halo Pedestal', values: { colorway: 'travertine_bronze', accentColor: '#FF9E2C', wingSpan: 1.15, hasBraziers: false, hasRadiantHalo: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['greco_roman_colosseum_arch', 'arena_victory_brazier', 'classical_laurel_column', 'gladiator_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeDiamondBlade, makeVinylHead,
        makeFeatherGeo, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'travertine_bronze', 'obsidian_azure'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.8, 1.25, 1.0);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const hasRadiantHalo = options.hasRadiantHalo !== undefined ? Boolean(options.hasRadiantHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasBraziers, hasRadiantHalo, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: { marble: '#ECE6DA', plinth: '#7B828E', bronze: '#D4A24C', blade: '#C2CDD8', glow: '#FF9E2C' },
        travertine_bronze: { marble: '#DDD0BA', plinth: '#7D6F5E', bronze: '#B87D3B', blade: '#B5BEC8', glow: '#FFBE42' },
        obsidian_azure: { marble: '#3C4452', plinth: '#262B34', bronze: '#B8C4D0', blade: '#D4E0EC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, wingSpan, hasBraziers, hasRadiantHalo,
        plinthBaseW: 3.9 * S, plinthBaseH: 0.34 * S,
        plinthMidW: 2.55 * S, plinthMidH: 1.12 * S,
        corniceW: 2.86 * S, corniceH: 0.24 * S,
        socleH: 0.26 * S, rSocle: 0.86 * S,
        robeH: 1.56 * S, torsoH: 0.92 * S,
        headH: 0.58 * S, rHalo: 0.56 * S,
        rBrazier: 0.24 * S
    });

    const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.85, metalness: 0.02, microKind: 'stone'
    });
    const matPlinth = makeMat('mat_statue_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBlade = makeMat('mat_statue_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
        if (matByName.mat_statue_plinth) matByName.mat_statue_plinth.color.set(p.plinth);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
        if (matByName.mat_statue_blade) matByName.mat_statue_blade.color.set(p.blade);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.30);
            setNightEmissive(matByName.mat_statue_glow, g, 1.55);
        }
    });

    // 1. Stepped Classical Arena Plinth & Pedestal
    const plinthBase = markNamedPart(makeMesh(
        'arena_plinth_base',
        makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.08 * S, 2, 2.45),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthSubStep = makeMesh(
        'arena_plinth_substep',
        makeRoundedBox(L.plinthMidW + 0.42 * S, 0.16 * S, L.plinthMidW + 0.42 * S, 0.05 * S, 2, 2.45),
        matMarble
    );
    plinthSubStep.position.set(0, L.plinthBaseH + 0.07 * S, 0);
    animGroup.add(plinthSubStep);

    const midBaseY = L.plinthBaseH + 0.13 * S;
    const plinthMid = markNamedPart(makeMesh(
        'arena_pedestal_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidW, 0.07 * S, 2, 2.5, 0.92)),
        matMarble
    ));
    plinthMid.position.set(0, midBaseY + L.plinthMidH * 0.5, 0);
    animGroup.add(plinthMid);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.plinthMidH + 0.02 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matPlinth);
            pil.position.set(sx * (L.plinthMidW * 0.47), midBaseY + L.plinthMidH * 0.5, sz * (L.plinthMidW * 0.47));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const frontRecess = markNamedPart(makeMesh(
        'pedestal_front_tablet',
        makeRecessedPanel(1.36 * S, 0.78 * S, 0.20 * S, 0.12 * S, 0.10 * S, 0.02 * S),
        matPlinth
    ));
    frontRecess.position.set(0, midBaseY + L.plinthMidH * 0.52, L.plinthMidW * 0.48 + 0.04 * S);
    animGroup.add(frontRecess);

    const backRecess = makeMesh(
        'pedestal_rear_tablet',
        makeRecessedPanel(1.24 * S, 0.72 * S, 0.18 * S, 0.11 * S, 0.09 * S, 0.02 * S, { face: '-z' }),
        matPlinth
    );
    backRecess.position.set(0, midBaseY + L.plinthMidH * 0.52, -(L.plinthMidW * 0.48 + 0.04 * S));
    animGroup.add(backRecess);

    const matPlaque = makeCanvasDecal('mat_arena_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#2B303A', primaryColor: pal.bronze, accentColor: glowHex
        });
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VICTORIA ARENA', w * 0.5, h * 0.88, w * 0.82);
    }, { width: 512, height: 320, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('pedestal_front_crest', frontRecess, matPlaque, [1.06 * S, 0.52 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.10 * S, surfaceOffset: 0.012 * S, parent: animGroup
    });

    const corniceY = midBaseY + L.plinthMidH - 0.02 * S;
    const plinthCornice = markNamedPart(makeMesh(
        'arena_pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.06 * S, 2, 2.5)),
        matPlinth
    ));
    plinthCornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    animGroup.add(plinthCornice);

    const corniceBand = makeMesh(
        'arena_cornice_gilt_band',
        makeRoundedBox(L.corniceW + 0.06 * S, 0.07 * S, L.corniceW + 0.06 * S, 0.02 * S, 1, 2.5),
        matBronze
    );
    corniceBand.position.set(0, corniceY + L.corniceH * 0.5, 0);
    animGroup.add(corniceBand);

    const socleBaseY = corniceY + L.corniceH - 0.02 * S;
    const socleGeo = makeLatheProfile([
        [0, 0],
        [L.rSocle * 1.06, 0],
        [L.rSocle * 1.06, L.socleH * 0.32],
        [L.rSocle * 0.94, L.socleH * 0.58],
        [L.rSocle * 0.98, L.socleH * 0.86],
        [L.rSocle * 0.90, L.socleH],
        [0, L.socleH]
    ], 16);
    const statueSocle = markNamedPart(makeMesh('angel_statue_socle', socleGeo, matMarble));
    statueSocle.position.set(0, socleBaseY, 0);
    animGroup.add(statueSocle);
    socleGeo.dispose();

    // 2. Sculpted Angel Figure (Draped Robe, Torso, Head, Laurel Crown, Asymmetric Pose)
    const statueGroup = makeGroup('angel_figure_group');
    const statueBaseY = socleBaseY + L.socleH - 0.03 * S;
    statueGroup.position.set(0, statueBaseY, 0);
    animGroup.add(statueGroup);

    const robeGeo = makeLatheProfile([
        [0, 0],
        [0.54 * S, 0],
        [0.50 * S, L.robeH * 0.14],
        [0.42 * S, L.robeH * 0.42],
        [0.35 * S, L.robeH * 0.72],
        [0.27 * S, L.robeH],
        [0, L.robeH]
    ], 18, [1.0, 1.0, 0.86]);
    const robeLower = markNamedPart(makeMesh('angel_robe_lower', robeGeo, matMarble));
    statueGroup.add(robeLower);
    robeGeo.dispose();

    for (let pi = 0; pi < 6; pi++) {
        const ang = (pi / 6) * Math.PI * 2 + 0.25;
        const px0 = Math.sin(ang) * 0.26 * S;
        const pz0 = Math.cos(ang) * 0.22 * S;
        const px1 = Math.sin(ang) * 0.48 * S;
        const pz1 = Math.cos(ang) * 0.41 * S;
        const pleatGeo = makeTaperedTube([
            [px0, L.robeH * 0.94, pz0],
            [(px0 + px1) * 0.52, L.robeH * 0.48, (pz0 + pz1) * 0.52],
            [px1, 0.05 * S, pz1]
        ], [0.045 * S, 0.068 * S, 0.082 * S], 10, 7);
        statueGroup.add(makeMesh(`angel_robe_pleat_${pi + 1}`, pleatGeo, matMarble));
        pleatGeo.dispose();
    }

    const waistY = L.robeH - 0.04 * S;
    const sashGeo = makeLatheProfile([
        [0, -0.08 * S],
        [0.31 * S, -0.08 * S],
        [0.34 * S, 0],
        [0.31 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 16, [1.02, 1.0, 0.88]);
    const waistSash = markNamedPart(makeMesh('angel_waist_sash', sashGeo, matBronze));
    waistSash.position.set(0, waistY, 0);
    statueGroup.add(waistSash);
    sashGeo.dispose();

    const torsoBaseY = waistY + 0.02 * S;
    const torsoGeo = makeLatheProfile([
        [0, 0],
        [0.28 * S, 0],
        [0.36 * S, L.torsoH * 0.45],
        [0.42 * S, L.torsoH * 0.80],
        [0.30 * S, L.torsoH],
        [0, L.torsoH]
    ], 18, [1.05, 1.0, 0.72]);
    const angelTorso = markNamedPart(makeMesh('angel_torso', torsoGeo, matMarble));
    angelTorso.position.set(0, torsoBaseY, 0);
    statueGroup.add(angelTorso);
    torsoGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.42 * S, 0.36 * S, 0.09 * S, 2, 2.4, 1.12));
    const chestPlate = makeMesh('angel_cuirass_plate', chestPlateGeo, matMarble);
    chestPlate.position.set(0, torsoBaseY + L.torsoH * 0.56, 0.04 * S);
    statueGroup.add(chestPlate);
    chestPlateGeo.dispose();

    // Macro Hero Asymmetry #1: Diagonal Classical Toga Sash & Gilded Shoulder Clasp
    const togaGeo = makeTaperedTube([
        [0.30 * S, torsoBaseY + L.torsoH * 0.86, 0.14 * S],
        [0.06 * S, torsoBaseY + L.torsoH * 0.52, 0.25 * S],
        [-0.26 * S, waistY + 0.02 * S, 0.16 * S],
        [-0.34 * S, waistY - 0.28 * S, -0.10 * S],
        [0.10 * S, torsoBaseY + L.torsoH * 0.42, -0.24 * S],
        [0.30 * S, torsoBaseY + L.torsoH * 0.86, -0.10 * S]
    ], [0.065 * S, 0.085 * S, 0.075 * S, 0.070 * S, 0.078 * S, 0.065 * S], 18, 8, { profile: 'strap', aspect: 0.45 });
    statueGroup.add(markNamedPart(makeMesh('angel_toga_drape', togaGeo, matBronze)));
    togaGeo.dispose();

    const broochGeo = new THREE.SphereGeometry(0.085 * S, 10, 8);
    const brooch = makeMesh('angel_shoulder_brooch', broochGeo, matBronze);
    brooch.scale.set(1.0, 1.15, 0.55);
    brooch.position.set(0.30 * S, torsoBaseY + L.torsoH * 0.86, 0.18 * S);
    statueGroup.add(brooch);
    broochGeo.dispose();

    const shoulderY = torsoBaseY + L.torsoH * 0.86;
    const neckGeo = makeLatheProfile([
        [0, 0],
        [0.15 * S, 0],
        [0.125 * S, 0.16 * S],
        [0.135 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 12);
    const angelNeck = makeMesh('angel_neck', neckGeo, matMarble);
    angelNeck.position.set(0, torsoBaseY + L.torsoH - 0.04 * S, 0);
    statueGroup.add(angelNeck);
    neckGeo.dispose();

    const headCenterY = torsoBaseY + L.torsoH + 0.16 * S + L.headH * 0.42;
    const headGeo = makeVinylHead(L.headH, 16);
    const angelHead = markNamedPart(makeMesh('angel_head', headGeo, matMarble));
    angelHead.position.set(0, headCenterY, 0.02 * S);
    statueGroup.add(angelHead);
    headGeo.dispose();

    const noseGeo = makeTaperedTube([
        [0, headCenterY + 0.02 * S, 0.24 * S],
        [0, headCenterY - 0.07 * S, 0.29 * S]
    ], [0.022 * S, 0.028 * S], 6, 6);
    statueGroup.add(makeMesh('angel_nose_bridge', noseGeo, matMarble));
    noseGeo.dispose();

    const hairCrownGeo = makeSmoothBlob(L.headH * 0.50, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.06, scaleY: 0.92, scaleZ: 1.06, seed: 11 });
    const hairCrown = makeMesh('angel_hair_crown', hairCrownGeo, matMarble);
    hairCrown.position.set(0, headCenterY + L.headH * 0.14, -0.04 * S);
    statueGroup.add(hairCrown);
    hairCrownGeo.dispose();

    const hairBunGeo = makeSmoothBlob(L.headH * 0.26, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.95, seed: 23 });
    const hairBun = makeMesh('angel_hair_bun', hairBunGeo, matMarble);
    hairBun.position.set(0, headCenterY + L.headH * 0.04, -L.headH * 0.44);
    statueGroup.add(hairBun);
    hairBunGeo.dispose();

    const laurelGeo = new THREE.TorusGeometry(L.headH * 0.47, 0.032 * S, 8, 20);
    laurelGeo.rotateX(Math.PI * 0.5);
    const laurelCrown = markNamedPart(makeMesh('angel_laurel_crown', laurelGeo, matBronze));
    laurelCrown.position.set(0, headCenterY + L.headH * 0.20, 0.01 * S);
    laurelCrown.rotation.x = -0.14;
    statueGroup.add(laurelCrown);
    laurelGeo.dispose();

    // 3. Asymmetric Heroic Arms: Right Arm Planting Greatsword (-X), Left Arm Raising Victory Chalice (+X)
    const shoulderRPos = [-0.40 * S, shoulderY, 0.02 * S];
    const handRPos = [-0.46 * S, waistY + 0.18 * S, 0.34 * S];
    const armRGeo = makeTaperedTube([
        shoulderRPos,
        [-0.50 * S, shoulderY - 0.34 * S, 0.10 * S],
        handRPos
    ], [0.115 * S, 0.095 * S, 0.078 * S], 12, 8);
    statueGroup.add(markNamedPart(makeMesh('angel_arm_r', armRGeo, matMarble)));
    armRGeo.dispose();

    const handRGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.95, scaleY: 1.0, scaleZ: 1.15 });
    const handR = makeMesh('angel_hand_r', handRGeo, matMarble);
    handR.position.set(handRPos[0], handRPos[1], handRPos[2]);
    statueGroup.add(handR);
    handRGeo.dispose();

    // Planted Arena Greatsword (Grounded Firmly into Socle at y = 0)
    const swordX = handRPos[0];
    const swordZ = handRPos[2] + 0.03 * S;
    const swordGuardY = handRPos[1] - 0.14 * S;
    const bladeLen = swordGuardY + 0.04 * S;
    const bladeGeo = makeDiamondBlade(bladeLen, 0.12 * S, 0.14 * S, 0.032 * S, 0.14);
    bladeGeo.rotateX(Math.PI);
    const swordBlade = markNamedPart(makeMesh('angel_sword_blade', bladeGeo, matBlade));
    swordBlade.position.set(swordX, swordGuardY, swordZ);
    statueGroup.add(swordBlade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.075 * S, 0.10 * S, 0.025 * S, 2, 2.5));
    const swordGuard = makeMesh('angel_sword_guard', guardGeo, matBronze);
    swordGuard.position.set(swordX, swordGuardY, swordZ);
    statueGroup.add(swordGuard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, 0.28 * S], [0.068 * S, 0.34 * S], [0.055 * S, 0.40 * S], [0, 0.40 * S]
    ], 10);
    const swordGrip = makeMesh('angel_sword_hilt', gripGeo, matBronze);
    swordGrip.position.set(swordX, swordGuardY + 0.02 * S, swordZ);
    statueGroup.add(swordGrip);
    gripGeo.dispose();

    // Macro Hero Asymmetry #2: Left Arm Raised Aloft Holding Gilded Victory Chalice
    const shoulderLPos = [0.40 * S, shoulderY, 0.02 * S];
    const handLPos = [0.68 * S, shoulderY + 0.48 * S, 0.24 * S];
    const armLGeo = makeTaperedTube([
        shoulderLPos,
        [0.58 * S, shoulderY + 0.14 * S, 0.14 * S],
        handLPos
    ], [0.115 * S, 0.095 * S, 0.076 * S], 12, 8);
    statueGroup.add(markNamedPart(makeMesh('angel_arm_l', armLGeo, matMarble)));
    armLGeo.dispose();

    const handLGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.1 });
    const handL = makeMesh('angel_hand_l', handLGeo, matMarble);
    handL.position.set(handLPos[0], handLPos[1], handLPos[2]);
    statueGroup.add(handL);
    handLGeo.dispose();

    const chaliceGeo = makeLatheProfile([
        [0, -0.10 * S], [0.07 * S, -0.10 * S], [0.038 * S, 0.02 * S],
        [0.16 * S, 0.16 * S], [0.19 * S, 0.28 * S], [0.14 * S, 0.28 * S],
        [0.10 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const victoryChalice = markNamedPart(makeMesh('angel_victory_chalice', chaliceGeo, matBronze));
    victoryChalice.position.set(handLPos[0], handLPos[1] + 0.08 * S, handLPos[2]);
    statueGroup.add(victoryChalice);
    chaliceGeo.dispose();

    const chaliceFlameGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 7 });
    const chaliceFlame = makeMesh('angel_chalice_flame', chaliceFlameGeo, matGlow, false);
    chaliceFlame.position.set(handLPos[0], handLPos[1] + 0.38 * S, handLPos[2]);
    statueGroup.add(chaliceFlame);
    chaliceFlameGeo.dispose();

    // 4. Sculpted Dorsal Wing Collar & 3-Tier Monumental Angel Wings
    const dorsalCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.22 * S, 0.06 * S, 2, 2.5));
    const dorsalCollar = markNamedPart(makeMesh('angel_dorsal_wing_collar', dorsalCollarGeo, matBronze));
    dorsalCollar.position.set(0, shoulderY - 0.10 * S, -0.22 * S);
    statueGroup.add(dorsalCollar);
    dorsalCollarGeo.dispose();

    const ws = L.wingSpan;
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const p0 = [sx * 0.18 * S, shoulderY - 0.06 * S, -0.24 * S];
        const p1 = [sx * 0.64 * S * ws, shoulderY + 0.56 * S * ws, -0.44 * S];
        const p2 = [sx * 1.24 * S * ws, shoulderY + 0.84 * S * ws, -0.58 * S];
        const wingArmGeo = makeTaperedTube([p0, p1, p2], [0.11 * S, 0.092 * S, 0.055 * S], 12, 8);
        statueGroup.add(markNamedPart(makeMesh(`angel_wing_arch_${sideTag}`, wingArmGeo, matMarble)));
        wingArmGeo.dispose();

        // Primary flight feathers (6 fanned outer plumes)
        for (let fi = 0; fi < 6; fi++) {
            const t = fi / 5;
            const ax = p1[0] + (p2[0] - p1[0]) * t;
            const ay = p1[1] + (p2[1] - p1[1]) * t;
            const az = p1[2] + (p2[2] - p1[2]) * t;
            const fLen = (1.18 - 0.22 * Math.abs(t - 0.35)) * S * ws;
            const fGeo = makeFeatherGeo(fLen, 0.21 * S, 0.048 * S, {
                segL: 5, ringPts: 6, droop: 0.14 * S, side: sideTag, style: 'avian_organic'
            });
            const fMesh = makeMesh(`angel_wing_primary_${sideTag}_${fi + 1}`, fGeo, matMarble);
            fMesh.position.set(ax, ay, az);
            fMesh.lookAt(
                ax + sx * (0.45 + 0.55 * t) * S,
                ay + (0.48 - 1.15 * (1 - t)) * S,
                az - (0.20 + 0.08 * t) * S
            );
            statueGroup.add(fMesh);
            fGeo.dispose();
        }

        // Secondary covert feathers (5 shingled mid-tier plumes)
        for (let si = 0; si < 5; si++) {
            const t = si / 4;
            const ax = p0[0] + (p2[0] - p0[0]) * (0.28 + 0.62 * t);
            const ay = p0[1] + (p2[1] - p0[1]) * (0.28 + 0.62 * t) - 0.08 * S;
            const az = p0[2] + (p2[2] - p0[2]) * (0.28 + 0.62 * t) - 0.04 * S;
            const fLen = (0.86 - 0.14 * t) * S * ws;
            const fGeo = makeFeatherGeo(fLen, 0.18 * S, 0.042 * S, {
                segL: 4, ringPts: 6, droop: 0.10 * S, side: sideTag, style: 'avian_organic'
            });
            const fMesh = makeMesh(`angel_wing_secondary_${sideTag}_${si + 1}`, fGeo, matMarble);
            fMesh.position.set(ax, ay, az);
            fMesh.lookAt(
                ax + sx * (0.35 + 0.45 * t) * S,
                ay - (0.72 - 0.32 * t) * S,
                az - 0.14 * S
            );
            statueGroup.add(fMesh);
            fGeo.dispose();
        }

        // Tertiary gilded shoulder accent plumes (3 bronze feathers per wing)
        for (let ti = 0; ti < 3; ti++) {
            const t = ti / 2;
            const ax = p0[0] + (p1[0] - p0[0]) * (0.25 + 0.65 * t);
            const ay = p0[1] + (p1[1] - p0[1]) * (0.25 + 0.65 * t);
            const az = p0[2] + (p1[2] - p0[2]) * (0.25 + 0.65 * t) + 0.03 * S;
            const fLen = (0.54 + 0.12 * t) * S * ws;
            const fGeo = makeFeatherGeo(fLen, 0.14 * S, 0.036 * S, {
                segL: 4, ringPts: 6, droop: 0.08 * S, side: sideTag, style: 'avian_organic'
            });
            const fMesh = makeMesh(`angel_wing_gilt_${sideTag}_${ti + 1}`, fGeo, matBronze);
            fMesh.position.set(ax, ay, az);
            fMesh.lookAt(
                ax + sx * (0.55 + 0.30 * t) * S,
                ay - 0.25 * S,
                az - 0.10 * S
            );
            statueGroup.add(fMesh);
            fGeo.dispose();
        }
    }

    // 5. Optional Radiant Gilded Sun-Halo (Structure Knob)
    const haloCenterY = headCenterY + 0.06 * S;
    const haloZ = -0.24 * S;
    if (L.hasRadiantHalo) {
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.042 * S, 8, 28);
        const haloRing = markNamedPart(makeMesh('angel_radiant_halo', haloRingGeo, matBronze));
        haloRing.position.set(0, haloCenterY, haloZ);
        statueGroup.add(haloRing);
        haloRingGeo.dispose();

        makeStrutBetween(
            'angel_halo_support_strut',
            [0, shoulderY - 0.05 * S, -0.22 * S],
            [0, haloCenterY - L.rHalo * 0.94, haloZ],
            0.036 * S, matBronze, { parent: statueGroup, embed: 0.04 * S }
        );

        for (let ri = 0; ri < 8; ri++) {
            const ang = (ri / 8) * Math.PI * 2;
            const rLen = (ri % 2 === 0 ? 0.28 : 0.18) * S;
            const pA = [Math.cos(ang) * (L.rHalo - 0.02 * S), haloCenterY + Math.sin(ang) * (L.rHalo - 0.02 * S), haloZ];
            const pB = [Math.cos(ang) * (L.rHalo + rLen), haloCenterY + Math.sin(ang) * (L.rHalo + rLen), haloZ];
            makeStrutBetween(`angel_halo_ray_${ri + 1}`, pA, pB, [0.026 * S, 0.008 * S], matBronze, { parent: statueGroup, embed: 0.015 * S });
        }
    }

    // 6. Optional Corner Arena Fire Braziers (Structure Knob)
    if (L.hasBraziers) {
        const pedGeo = makeRoundedBox(0.46 * S, 0.62 * S, 0.46 * S, 0.05 * S, 2, 2.5, 0.88);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.10 * S, 0.08 * S],
            [L.rBrazier * 1.15, 0.22 * S], [L.rBrazier * 1.25, 0.30 * S],
            [L.rBrazier * 0.98, 0.30 * S], [L.rBrazier * 0.82, 0.16 * S], [0, 0.16 * S]
        ], 14);
        const flameGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 0.92, scaleY: 1.45, scaleZ: 0.92, seed: 31 });

        for (const [tag, xr, zr] of [['fl', 0.82, 0.82], ['fr', -0.82, 0.82], ['bl', 0.82, -0.82], ['br', -0.82, -0.82]]) {
            const ped = markNamedPart(makeMesh(`arena_brazier_pedestal_${tag}`, pedGeo, matPlinth));
            placeOnPlinth(ped, plinthBase, { xRatio: xr, zRatio: zr, margin: 0.26 * S, embed: 0.02 * S });
            animGroup.add(ped);

            const bowl = makeMesh(`arena_brazier_bowl_${tag}`, bowlGeo, matBronze);
            bowl.position.set(ped.position.x, ped.position.y + 0.29 * S, ped.position.z);
            animGroup.add(bowl);

            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(ped.position.x, ped.position.y + 0.60 * S, ped.position.z);
            animGroup.add(flame);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    const apexY = statueBaseY + headCenterY + (L.hasRadiantHalo ? L.rHalo + 0.32 * S : L.headH * 0.65);
    addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.plinthMidW * 0.5 + 0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, apexY, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([plinthBase, plinthMid, plinthCornice], {
        name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(statueGroup, {
        name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}