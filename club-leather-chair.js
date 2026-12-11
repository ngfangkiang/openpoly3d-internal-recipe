// Asset: club_leather_chair | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'club_leather_chair',
    name: 'Club Leather Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'surface_placement'],
    sceneTags: ['chair', 'club_chair', 'armchair', 'leather', 'lounge', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cognac_walnut', options: ['cognac_walnut', 'oxblood_mahogany', 'espresso_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.82, max: 1.10, step: 0.04 },
        tuftedBack: { type: 'boolean', group: 'structure', default: true },
        hasThrowPillow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.10, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Cognac Club Chair', values: { colorway: 'cognac_walnut', accentColor: '', widthSpan: 0.94, tuftedBack: true, hasThrowPillow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Espresso', values: { colorway: 'espresso_brass', accentColor: '', widthSpan: 0.82, tuftedBack: false, hasThrowPillow: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Oxblood Lounge', values: { colorway: 'oxblood_mahogany', accentColor: '', widthSpan: 1.10, tuftedBack: true, hasThrowPillow: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Fireside Study Night', values: { colorway: 'cognac_walnut', accentColor: '#FF9E2C', widthSpan: 0.96, tuftedBack: true, hasThrowPillow: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Modern Club', values: { colorway: 'oxblood_mahogany', accentColor: '#00E5FF', widthSpan: 1.02, tuftedBack: false, hasThrowPillow: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['walnut_side_table', 'brass_floor_lamp', 'leather_ottoman_footstool', 'artisan_bookshelf_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountOnBounds,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cognac_walnut', 'oxblood_mahogany', 'espresso_brass'], 'cognac_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.82, 1.10, 0.94);
    const tuftedBack = options.tuftedBack !== undefined ? Boolean(options.tuftedBack) : true;
    const hasThrowPillow = options.hasThrowPillow !== undefined ? Boolean(options.hasThrowPillow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tuftedBack, hasThrowPillow, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cognac_walnut: { leather: '#8D4B28', leatherDark: '#5E2E16', wood: '#5A361F', brass: '#D4A24C', fabric: '#3B6454', throwHex: '#E5D3B3', glow: '#FF9E2C' },
        oxblood_mahogany: { leather: '#6B242B', leatherDark: '#47151B', wood: '#4A241E', brass: '#D9AE5F', fabric: '#2E4863', throwHex: '#E8DCC6', glow: '#FFB057' },
        espresso_brass: { leather: '#473328', leatherDark: '#2E1F18', wood: '#3A281D', brass: '#C99B49', fabric: '#9E4B3B', throwHex: '#D8C7AE', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cognac_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chairW = widthSpan * S;
    const chairD = 0.88 * S;
    const legH = 0.14 * S;
    const apronH = 0.055 * S;
    const deckH = 0.125 * S;
    const cushionH = 0.13 * S;
    const armW = 0.175 * S;
    const rArmRoll = 0.095 * S;
    const armWallH = 0.34 * S;
    const backThick = 0.16 * S;
    const chairH = 0.86 * S;

    const L = strictLayout({
        S,
        chairW,
        chairD,
        chairH,
        legH,
        apronH,
        deckH,
        cushionH,
        seatTopY: legH + apronH + deckH + cushionH,
        plinthW: chairW - 0.05 * S,
        plinthD: chairD - 0.06 * S,
        plinthY: legH + apronH * 0.5,
        deckY: legH + apronH + deckH * 0.5,
        armW,
        rArmRoll,
        armWallH,
        armX: chairW * 0.5 - armW * 0.5,
        armWallBotY: legH + apronH * 0.6,
        armRollY: legH + apronH * 0.6 + armWallH + 0.02 * S,
        armTopY: legH + apronH * 0.6 + armWallH + 0.02 * S + rArmRoll,
        innerSeatW: chairW - armW * 2,
        backThick,
        backZ: -chairD * 0.5 + backThick * 0.5 + 0.02 * S,
        backH: chairH - (legH + apronH),
        rLegBot: 0.020 * S,
        rLegTop: 0.036 * S,
        rStud: 0.0085 * S,
        rTuft: 0.018 * S,
        smooth: roleProfile.smoothness || 2.3
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'leather', normalScale: 0.55,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matLeatherDark = makeMat('mat_chair_leather_dark', 'secondary_trim', {
        color: pal.leatherDark, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'leather', normalScale: 0.45,
        aoMode: 'warm'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPillow = makeMat('mat_chair_pillow', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.65, aoMode: 'warm'
    });
    const matThrow = makeMat('mat_chair_throw', 'cloth_accent', {
        color: pal.throwHex, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.70, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE6A';
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6DDA0';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLUB NO. 42', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('ARTISAN LEATHERWORKS', w * 0.5, h * 0.70, w * 0.82);
    }, {
        width: 256, height: 128, roughness: 0.30, metalness: 0.45,
        transparent: false, nightEmissive: glowHex, nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cognac_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_leather_dark) matByName.mat_chair_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_pillow) matByName.mat_chair_pillow.color.set(p.fabric);
        if (matByName.mat_chair_throw) matByName.mat_chair_throw.color.set(p.throwHex);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.15);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    const woodPlinth = markNamedPart(makeMesh(
        'chair_wood_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.apronH, L.plinthD, 0.014 * S, 2, 2.5)),
        matWood
    ));
    woodPlinth.position.set(0, L.plinthY, 0);
    animGroup.add(woodPlinth);

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.18, 0.025 * S],
        [L.rLegBot * 0.96, 0.042 * S],
        [L.rLegTop * 0.92, 0.095 * S],
        [L.rLegTop * 1.12, 0.118 * S],
        [L.rLegTop, L.legH + 0.025 * S],
        [0, L.legH + 0.025 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.06, 0],
        [L.rLegBot * 1.24, 0.028 * S],
        [L.rLegBot * 1.04, 0.044 * S],
        [0, 0.044 * S]
    ], 12);

    const legOffsetX = L.plinthW * 0.5 - 0.075 * S;
    const legOffsetZ = L.plinthD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legOffsetX;
            const lz = sz * legOffsetZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffsetX, 0.075 * S, -legOffsetZ],
            [sx * legOffsetX, 0.075 * S, legOffsetZ],
            0.013 * S, matWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_rear',
        [-legOffsetX, 0.075 * S, -legOffsetZ],
        [legOffsetX, 0.075 * S, -legOffsetZ],
        0.013 * S, matWood, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    const underBar = makeMesh(
        'chair_under_glow_bar',
        makeRoundedBox(L.plinthW * 0.56, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5),
        matBrass
    );
    underBar.position.set(0, L.legH - 0.006 * S, L.plinthD * 0.5 - 0.055 * S);
    const underLens = makeMesh(
        'chair_under_glow_lens',
        makeRoundedBox(L.plinthW * 0.50, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    underLens.position.set(0, L.legH - 0.014 * S, L.plinthD * 0.5 - 0.055 * S);
    animGroup.add(underBar, underLens);

    const seatDeck = markNamedPart(makeMesh(
        'chair_seat_deck',
        makeRoundedBox(L.chairW - 0.02 * S, L.deckH + 0.014 * S, L.chairD - 0.04 * S, 0.036 * S, 3, L.smooth),
        matLeather
    ));
    seatDeck.position.set(0, L.deckY - 0.005 * S, 0.01 * S);
    animGroup.add(seatDeck);

    const frontWelt = makeMesh(
        'chair_front_welt',
        makeTaperedTube(
            [[-L.chairW * 0.44, L.legH + L.apronH + 0.008 * S, L.chairD * 0.47], [0, L.legH + L.apronH + 0.008 * S, L.chairD * 0.485], [L.chairW * 0.44, L.legH + L.apronH + 0.008 * S, L.chairD * 0.47]],
            0.011 * S, 12, 8
        ),
        matLeatherDark
    );
    animGroup.add(frontWelt);

    const seatCushionW = L.innerSeatW + 0.045 * S;
    const seatCushionD = L.chairD - L.backThick - 0.03 * S;
    const seatCushionZ = 0.09 * S;
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(seatCushionW, L.cushionH + 0.014 * S, seatCushionD, 0.058 * S, 3, 2.2),
        matLeather
    ));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5 - 0.005 * S, seatCushionZ);
    animGroup.add(seatCushion);

    const cushionPiping = makeMesh(
        'chair_cushion_front_piping',
        makeTaperedTube([
            [-seatCushionW * 0.46, L.seatTopY - 0.018 * S, seatCushionZ + seatCushionD * 0.46],
            [0, L.seatTopY - 0.012 * S, seatCushionZ + seatCushionD * 0.49],
            [seatCushionW * 0.46, L.seatTopY - 0.018 * S, seatCushionZ + seatCushionD * 0.46]
        ], 0.009 * S, 12, 8),
        matLeatherDark
    );
    animGroup.add(cushionPiping);

    const armRollLen = L.chairD - 0.05 * S;
    const armRollGeo = makeLatheProfile([
        [0, -armRollLen * 0.5],
        [L.rArmRoll * 0.88, -armRollLen * 0.5],
        [L.rArmRoll, -armRollLen * 0.44],
        [L.rArmRoll * 1.03, 0],
        [L.rArmRoll * 1.05, armRollLen * 0.44],
        [L.rArmRoll * 0.90, armRollLen * 0.5],
        [0, armRollLen * 0.5]
    ], 14);
    const armCapGeo = makeLatheProfile([
        [0, 0],
        [L.rArmRoll * 0.72, 0],
        [L.rArmRoll * 0.76, 0.014 * S],
        [L.rArmRoll * 0.58, 0.024 * S],
        [0, 0.026 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armX;

        const armWall = markNamedPart(makeMesh(
            `chair_arm_wall_${tag}`,
            makeRoundedBox(L.armW, L.armWallH + 0.03 * S, L.chairD - 0.07 * S, 0.042 * S, 3, L.smooth),
            matLeather
        ));
        armWall.position.set(ax, L.armWallBotY + L.armWallH * 0.5, 0.005 * S);

        const armRoll = markNamedPart(makeMesh(`chair_arm_roll_${tag}`, armRollGeo, matLeather));
        armRoll.rotation.x = Math.PI * 0.5;
        armRoll.position.set(ax + sgn * 0.012 * S, L.armRollY, 0.015 * S);

        const armCap = makeMesh(`chair_arm_scroll_cap_${tag}`, armCapGeo, matLeatherDark);
        armCap.rotation.x = Math.PI * 0.5;
        armCap.position.set(ax + sgn * 0.012 * S, L.armRollY, 0.015 * S + armRollLen * 0.5 - 0.006 * S);

        const armRosette = makeMesh(
            `chair_arm_rosette_${tag}`,
            new THREE.SphereGeometry(0.015 * S, 8, 6),
            matBrass
        );
        armRosette.position.set(ax + sgn * 0.012 * S, L.armRollY, 0.015 * S + armRollLen * 0.5 + 0.016 * S);

        animGroup.add(armWall, armRoll, armCap, armRosette);
    }
    armRollGeo.dispose();
    armCapGeo.dispose();

    const backShellW = L.chairW - 0.06 * S;
    const backShell = markNamedPart(makeMesh(
        'chair_backrest_shell',
        makeRoundedBox(backShellW, L.backH, L.backThick, 0.052 * S, 3, L.smooth, 0.95),
        matLeather
    ));
    backShell.position.set(0, L.legH + L.apronH + L.backH * 0.5 - 0.015 * S, L.backZ);
    backShell.rotation.x = -0.10;
    animGroup.add(backShell);

    const innerBackW = L.innerSeatW + 0.06 * S;
    const innerBackH = L.chairH - L.seatTopY + 0.08 * S;
    const innerBack = markNamedPart(makeMesh(
        'chair_backrest_cushion',
        makeRoundedBox(innerBackW, innerBackH, 0.125 * S, 0.052 * S, 3, 2.2),
        matLeather
    ));
    innerBack.position.set(0, L.seatTopY + innerBackH * 0.44 - 0.02 * S, L.backZ + 0.085 * S);
    innerBack.rotation.x = -0.15;
    animGroup.add(innerBack);

    const crestRoll = markNamedPart(makeMesh(
        'chair_backrest_crest',
        makeTaperedTube([
            [-backShellW * 0.46, L.chairH - 0.11 * S, L.backZ - 0.02 * S],
            [-backShellW * 0.28, L.chairH - 0.03 * S, L.backZ - 0.035 * S],
            [0, L.chairH - 0.012 * S, L.backZ - 0.04 * S],
            [backShellW * 0.28, L.chairH - 0.03 * S, L.backZ - 0.035 * S],
            [backShellW * 0.46, L.chairH - 0.11 * S, L.backZ - 0.02 * S]
        ], [0.058 * S, 0.072 * S, 0.078 * S, 0.072 * S, 0.058 * S], 18, 12),
        matLeather
    ));
    animGroup.add(crestRoll);

    const backPanel = markNamedPart(makeMesh(
        'chair_back_panel',
        makeRecessedPanel(backShellW * 0.78, L.backH * 0.68, 0.032 * S, 0.036 * S, 0.016 * S, 0.008 * S),
        matLeatherDark
    ));
    backPanel.rotation.set(0.10, Math.PI, 0);
    backPanel.position.set(0, L.legH + L.apronH + L.backH * 0.46, L.backZ - L.backThick * 0.5 - 0.008 * S);
    animGroup.add(backPanel);

    const backSpineWelt = makeMesh(
        'chair_back_spine_welt',
        makeTaperedTube([
            [0, L.legH + L.apronH + 0.04 * S, L.backZ - L.backThick * 0.5 + 0.002 * S],
            [0, L.chairH - 0.10 * S, L.backZ - L.backThick * 0.5 - 0.042 * S]
        ], 0.009 * S, 8, 6),
        matWood
    );
    animGroup.add(backSpineWelt);

    const plaqueFrame = markNamedPart(makeMesh(
        'chair_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, backPanel, '-z', 0.002 * S, [0, 0.10 * S, 0], animGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.156 * S, 0.054 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (tuftedBack) {
        const tuftGeo = new THREE.SphereGeometry(L.rTuft, 10, 8);
        const dimpleGeo = new THREE.TorusGeometry(L.rTuft * 1.15, 0.005 * S, 6, 12);
        const tuftRows = [
            { y: L.seatTopY + 0.27 * S, z: L.backZ + 0.132 * S, xs: [-innerBackW * 0.28, 0, innerBackW * 0.28] },
            { y: L.seatTopY + 0.16 * S, z: L.backZ + 0.148 * S, xs: [-innerBackW * 0.16, innerBackW * 0.16] }
        ];
        let tIdx = 0;
        for (const row of tuftRows) {
            for (const tx of row.xs) {
                tIdx += 1;
                const btn = makeMesh(`chair_tuft_btn_${tIdx}`, tuftGeo, matLeatherDark);
                btn.scale.set(1, 1, 0.52);
                btn.position.set(tx, row.y, row.z);
                const dimple = makeMesh(`chair_tuft_dimple_${tIdx}`, dimpleGeo, matLeatherDark);
                dimple.position.set(tx, row.y, row.z - 0.003 * S);
                animGroup.add(btn, dimple);
            }
        }
        tuftGeo.dispose();
        dimpleGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rStud, 6, 5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.armX;
            const frontZ = L.chairD * 0.5 - 0.032 * S;
            for (let i = 0; i < 5; i++) {
                const sy = L.legH + L.apronH + 0.045 * S + i * 0.068 * S;
                const stud = makeMesh(`chair_stud_${tag}_${i + 1}`, studGeo, matBrass);
                stud.scale.set(1, 1, 0.55);
                stud.position.set(ax + sgn * 0.055 * S, sy, frontZ);
                animGroup.add(stud);
            }
        }
        for (let i = -3; i <= 3; i++) {
            const fx = i * (L.chairW * 0.11);
            const stud = makeMesh(`chair_stud_front_${i + 4}`, studGeo, matBrass);
            stud.scale.set(1, 1, 0.55);
            stud.position.set(fx, L.legH + L.apronH + 0.025 * S, L.chairD * 0.5 - 0.022 * S);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    if (hasThrowPillow) {
        const pillow = markNamedPart(makeMesh(
            'chair_throw_pillow',
            makeRoundedBox(0.32 * S, 0.24 * S, 0.115 * S, 0.052 * S, 3, 2.15),
            matPillow
        ));
        pillow.position.set(-L.innerSeatW * 0.18, L.seatTopY + 0.105 * S, L.backZ + 0.21 * S);
        pillow.rotation.set(-0.22, 0.24, 0.06);

        const pillowBtn = makeMesh('chair_pillow_button', new THREE.SphereGeometry(0.015 * S, 8, 6), matBrass);
        pillowBtn.scale.set(1, 1, 0.55);
        pillowBtn.position.set(-L.innerSeatW * 0.18 + 0.012 * S, L.seatTopY + 0.115 * S, L.backZ + 0.268 * S);

        const throwTop = markNamedPart(makeMesh(
            'chair_throw_blanket_top',
            makeRoundedBox(L.armW + 0.045 * S, 0.032 * S, 0.34 * S, 0.015 * S, 2, 2.2),
            matThrow
        ));
        throwTop.position.set(L.armX + 0.012 * S, L.armTopY + 0.006 * S, 0.02 * S);
        throwTop.rotation.set(0.02, -0.04, -0.05);

        const throwOuter = makeMesh(
            'chair_throw_blanket_outer',
            makeRoundedBox(0.034 * S, 0.32 * S, 0.33 * S, 0.014 * S, 2, 2.2),
            matThrow
        );
        throwOuter.position.set(L.armX + L.armW * 0.5 + 0.018 * S, L.armTopY - 0.155 * S, 0.02 * S);
        throwOuter.rotation.set(0.02, -0.04, 0.04);

        const throwInner = makeMesh(
            'chair_throw_blanket_inner',
            makeRoundedBox(0.032 * S, 0.19 * S, 0.32 * S, 0.014 * S, 2, 2.2),
            matThrow
        );
        throwInner.position.set(L.armX - L.armW * 0.5 - 0.002 * S, L.armTopY - 0.095 * S, 0.02 * S);
        throwInner.rotation.set(0.02, -0.04, -0.06);

        animGroup.add(pillow, pillowBtn, throwTop, throwOuter, throwInner);
    }

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.05 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('cup_slot', animGroup, [-L.armX - 0.012 * S, L.armTopY, 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}