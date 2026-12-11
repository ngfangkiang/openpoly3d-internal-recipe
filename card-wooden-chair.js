// Asset: card_wooden_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Parlor wooden card chair with turned legs, H-stretcher frame, crest suit medallion, and sliding under-seat card drawer.

export const meta = {
    id: 'card_wooden_chair',
    name: 'Parlor Wooden Card Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_drawer', 'parlor_furniture'],
    sceneTags: ['chair', 'wood', 'card_room', 'parlor', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_emerald', options: ['walnut_emerald', 'mahogany_crimson', 'oak_parlor'] },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Club Chair', values: { colorway: 'walnut_emerald', seatWidth: 0.48, hasCushion: true, hasArmrests: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tavern Chair', values: { colorway: 'oak_parlor', seatWidth: 0.42, hasCushion: false, hasArmrests: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Wide Parlor Armchair', values: { colorway: 'mahogany_crimson', seatWidth: 0.56, hasCushion: true, hasArmrests: true, openAmount: 0.85, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Late Night Card Room', values: { colorway: 'walnut_emerald', seatWidth: 0.50, hasCushion: true, hasArmrests: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Cushion Chair', values: { colorway: 'oak_parlor', seatWidth: 0.46, hasCushion: true, hasArmrests: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['parlor_card_table', 'brass_card_lamp', 'wooden_poker_caddy', 'vintage_parlor_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_emerald', 'mahogany_crimson', 'oak_parlor'], 'walnut_emerald');
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, seatWidth, hasCushion, hasArmrests, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_emerald: { wood: '#7D502E', darkWood: '#52321B', cloth: '#256648', brass: '#D4A24C', card: '#FFF6E5', cardBack: '#B8333F', glow: '#FF9E2C' },
        mahogany_crimson: { wood: '#6E3228', darkWood: '#471E18', cloth: '#8E2634', brass: '#DFB05A', card: '#FFF4E0', cardBack: '#264D8A', glow: '#FFB84D' },
        oak_parlor: { wood: '#A6784B', darkWood: '#75502D', cloth: '#2F5E8C', brass: '#C8A054', card: '#FAF3E4', cardBack: '#326B4A', glow: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_emerald;

    const seatW = seatWidth * S;
    const seatD = 0.46 * S;
    const seatY = 0.45 * S;
    const seatThick = 0.036 * S;
    const cushionH = 0.044 * S;
    const apronH = 0.088 * S;
    const apronY = seatY - seatThick - apronH * 0.5 + 0.008 * S;
    const legX = seatW * 0.5 - 0.044 * S;
    const legFrontZ = seatD * 0.5 - 0.044 * S;
    const legBackZ = seatD * 0.5 - 0.046 * S;
    const backTopY = 0.92 * S;
    const drawerW = seatW - 0.132 * S;
    const drawerH = 0.064 * S;
    const drawerD = seatD - 0.125 * S;
    const drawerStroke = 0.21 * S;
    const drawerY = apronY - 0.009 * S;
    const armY = seatY + 0.215 * S;

    const L = strictLayout({
        S, seatW, seatD, seatY, seatThick, cushionH, apronH, apronY,
        legX, legFrontZ, legBackZ, backTopY,
        frontLegH: seatY - seatThick + 0.014 * S,
        seatSurfaceY: hasCushion ? seatY + cushionH - 0.004 * S : seatY,
        drawerW, drawerH, drawerD, drawerStroke, drawerY, armY,
        rLegTop: 0.024 * S, rLegBot: 0.015 * S, rStile: 0.020 * S, rStretcher: 0.011 * S,
        rMedallion: 0.068 * S, rToken: 0.016 * S, rStud: 0.007 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_chair_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matCloth = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCardPaper = makeMat('mat_chair_card_paper', 'primary_surface', {
        color: pal.card, roughness: 0.62, metalness: 0.01
    });
    const matCardBack = makeMat('mat_chair_card_back', 'secondary_trim', {
        color: pal.cardBack, roughness: 0.56, metalness: 0.04
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matCrestDecal = makeCanvasDecal('mat_chair_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#3B2214';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8AA52';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8BE68';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.bezierCurveTo(cx + r * 0.52, cy - r * 0.05, cx + r * 0.44, cy + r * 0.34, cx + r * 0.06, cy + r * 0.18);
        ctx.lineTo(cx + r * 0.18, cy + r * 0.50);
        ctx.lineTo(cx - r * 0.18, cy + r * 0.50);
        ctx.lineTo(cx - r * 0.06, cy + r * 0.18);
        ctx.bezierCurveTo(cx - r * 0.44, cy + r * 0.34, cx - r * 0.52, cy - r * 0.05, cx, cy - r * 0.56);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.32 });

    const matBackPlaqueDecal = makeCanvasDecal('mat_chair_back_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2F12';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3A230D';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLUB NO. 7', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_emerald;
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_dark_wood) matByName.mat_chair_dark_wood.color.set(p.darkWood);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cloth);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_card_back) matByName.mat_chair_card_back.color.set(p.cardBack);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chair_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_chair_glow, p.glow, 1.45);
        }
    });

    // Primary seat pan & under-seat apron frame
    const seatFrame = markNamedPart(makeMesh(
        'chair_seat_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.015 * S, 2, L.smooth)),
        matWood
    ));
    seatFrame.position.set(0, L.seatY - L.seatThick * 0.5, 0);
    animGroup.add(seatFrame);

    const apronRear = markNamedPart(makeMesh(
        'chair_apron_rear',
        makeRecessedPanel(L.seatW - 0.088 * S, L.apronH, 0.028 * S, 0.016 * S, 0.010 * S, 0.005 * S),
        matDarkWood
    ));
    apronRear.rotation.y = Math.PI;
    apronRear.position.set(0, L.apronY, -L.legBackZ);
    animGroup.add(apronRear);

    const apronFrontHeader = makeMesh(
        'chair_apron_front_header',
        makeRoundedBox(L.seatW - 0.088 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5),
        matDarkWood
    );
    apronFrontHeader.position.set(0, L.seatY - L.seatThick - 0.006 * S, L.legFrontZ);
    animGroup.add(apronFrontHeader);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `chair_apron_side_${tag}`,
            makeRoundedBox(0.026 * S, L.apronH, L.seatD - 0.088 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        sideApron.position.set(sx * L.legX, L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Turned front legs, continuous reclined rear stiles, brass ferrules, and corner brackets
    const frontLegGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.12, 0.055 * S],
        [L.rLegTop * 0.82, L.frontLegH * 0.58],
        [L.rLegTop * 1.06, L.frontLegH * 0.80],
        [L.rLegTop, L.frontLegH],
        [0, L.frontLegH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot + 0.0018 * S, 0],
        [L.rLegBot * 1.18 + 0.0018 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rStile * 0.92, 0],
        [L.rStile * 1.15, 0.014 * S],
        [L.rStile * 0.85, 0.032 * S],
        [0.004 * S, 0.044 * S],
        [0, 0.046 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legX;

        const frontLeg = markNamedPart(makeMesh(`chair_leg_f_${tag}`, frontLegGeo, matWood));
        frontLeg.position.set(lx, 0, L.legFrontZ);
        const frontFerrule = makeMesh(`chair_ferrule_f_${tag}`, ferruleGeo, matBrass);
        frontFerrule.position.set(lx, 0, L.legFrontZ);
        animGroup.add(frontLeg, frontFerrule);

        const stilePts = [
            [lx, 0, -L.legBackZ],
            [lx, L.seatY - 0.015 * S, -L.legBackZ + 0.004 * S],
            [lx, L.seatY + 0.22 * S, -L.legBackZ - 0.034 * S],
            [lx, L.backTopY, -L.legBackZ - 0.068 * S]
        ];
        const stileRadii = [L.rLegBot, L.rLegTop * 0.96, L.rStile, L.rStile * 0.86];
        const rearStile = markNamedPart(makeMesh(
            `chair_back_stile_${tag}`,
            makeTaperedTube(stilePts, stileRadii, 16, 10, { capEnds: true }),
            matWood
        ));
        const rearFerrule = makeMesh(`chair_ferrule_b_${tag}`, ferruleGeo, matBrass);
        rearFerrule.position.set(lx, 0, -L.legBackZ);
        const topFinial = makeMesh(`chair_finial_${tag}`, finialGeo, matBrass);
        topFinial.position.set(lx, L.backTopY - 0.004 * S, -L.legBackZ - 0.068 * S);
        topFinial.rotation.x = -0.145;
        animGroup.add(rearStile, rearFerrule, topFinial);

        // Side stretchers & brass corner gussets
        makeStrutBetween(
            `chair_stretcher_side_${tag}`,
            [lx, 0.14 * S, -L.legBackZ],
            [lx, 0.14 * S, L.legFrontZ],
            L.rStretcher, matDarkWood, { parent: animGroup, embed: 0.016 * S }
        );

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const bracket = makeMesh(
                `chair_corner_bracket_${cTag}`,
                makeRoundedBox(0.030 * S, 0.026 * S, 0.030 * S, 0.005 * S, 1, 2.5),
                matBrass
            );
            bracket.position.set(lx, L.apronY + 0.018 * S, sz > 0 ? L.legFrontZ : -L.legBackZ);
            animGroup.add(bracket);
        }
    }
    frontLegGeo.dispose();
    ferruleGeo.dispose();
    finialGeo.dispose();

    // Cross & rear stretchers (offset in Y from side stretchers to avoid coplanar overlap)
    makeStrutBetween(
        'chair_stretcher_center',
        [-L.legX, 0.154 * S, 0],
        [L.legX, 0.154 * S, 0],
        L.rStretcher * 0.95, matDarkWood, { parent: animGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'chair_stretcher_rear',
        [-L.legX, 0.14 * S, -L.legBackZ],
        [L.legX, 0.14 * S, -L.legBackZ],
        L.rStretcher * 0.95, matDarkWood, { parent: animGroup, embed: 0.016 * S }
    );

    // Sculpted backrest: arched crest rail, lower rail, splat, medallion + playing-card emblem & rear maker plaque
    const crestPts = [
        [-L.legX, L.backTopY - 0.044 * S, -L.legBackZ - 0.062 * S],
        [-L.legX * 0.45, L.backTopY - 0.022 * S, -L.legBackZ - 0.076 * S],
        [0, L.backTopY - 0.014 * S, -L.legBackZ - 0.082 * S],
        [L.legX * 0.45, L.backTopY - 0.022 * S, -L.legBackZ - 0.076 * S],
        [L.legX, L.backTopY - 0.044 * S, -L.legBackZ - 0.062 * S]
    ];
    const crestRail = markNamedPart(makeMesh(
        'chair_crest_rail',
        bakeConvexEdgeHighlight(makeTaperedTube(crestPts, [0.024 * S, 0.030 * S, 0.034 * S, 0.030 * S, 0.024 * S], 18, 10, {
            profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
        })),
        matWood
    ));
    animGroup.add(crestRail);

    const lowerBackRail = makeMesh(
        'chair_lower_back_rail',
        makeRoundedBox(L.seatW - 0.088 * S, 0.034 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matDarkWood
    );
    lowerBackRail.position.set(0, L.seatY + 0.115 * S, -L.legBackZ - 0.018 * S);
    lowerBackRail.rotation.x = -0.148;
    animGroup.add(lowerBackRail);

    const splatH = (L.backTopY - 0.038 * S) - (L.seatY + 0.115 * S);
    const splatMidY = (L.backTopY - 0.038 * S + L.seatY + 0.115 * S) * 0.5;
    const splatMidZ = -L.legBackZ - 0.046 * S;
    const splatPanel = markNamedPart(makeMesh(
        'chair_splat_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, splatH + 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4, 1.12)),
        matWood
    ));
    splatPanel.position.set(0, splatMidY, splatMidZ);
    splatPanel.rotation.x = -0.148;
    animGroup.add(splatPanel);

    // Raised wooden crest medallion with brass bezel, front spade decal, glowing jewel pip, and rear brass club plaque
    const medallionGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rMedallion * 0.96, -0.014 * S],
        [L.rMedallion, -0.007 * S],
        [L.rMedallion, 0.007 * S],
        [L.rMedallion * 0.96, 0.014 * S],
        [0, 0.014 * S]
    ], 18);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('chair_crest_medallion', medallionGeo, matDarkWood));
    medallionMesh.position.set(0, splatMidY + 0.024 * S, splatMidZ + 0.006 * S);
    medallionMesh.rotation.x = -0.148;
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rMedallion * 0.98, 0.0065 * S, 8, 22);
    const bezelRing = makeMesh('chair_crest_bezel', bezelRingGeo, matBrass);
    bezelRing.position.set(0, splatMidY + 0.024 * S, splatMidZ + 0.013 * S);
    bezelRing.rotation.x = -0.148;
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    mountSurfaceDecal('chair_crest_emblem_decal', medallionMesh, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const pipGem = makeMesh('chair_crest_pip_glow', new THREE.OctahedronGeometry(0.011 * S, 1), matGlow, false);
    pipGem.position.set(0, L.backTopY - 0.014 * S, -L.legBackZ - 0.062 * S);
    animGroup.add(pipGem);

    const backPlaque = makeMesh(
        'chair_back_plaque',
        makeRoundedBox(0.11 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matBrass
    );
    backPlaque.position.set(0, splatMidY + 0.024 * S, splatMidZ - 0.014 * S);
    backPlaque.rotation.x = -0.148;
    animGroup.add(backPlaque);
    mountSurfaceDecal('chair_back_plaque_decal', backPlaque, matBackPlaqueDecal, [0.096 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    // Optional tufted seat cushion
    if (hasCushion) {
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(L.seatW - 0.056 * S, L.cushionH, L.seatD - 0.064 * S, 0.020 * S, 3, 2.2),
            matCloth
        ));
        cushion.position.set(0, L.seatY + L.cushionH * 0.5 - 0.004 * S, 0.004 * S);
        animGroup.add(cushion);

        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`chair_cushion_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
                stud.position.set(
                    sx * (L.seatW * 0.5 - 0.068 * S),
                    L.seatY + L.cushionH - 0.006 * S,
                    0.004 * S + sz * (L.seatD * 0.5 - 0.074 * S)
                );
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    }

    // Optional sculpted wooden armrests with turned front posts & brass collars
    if (hasArmrests) {
        const postH = L.armY - L.seatY + 0.016 * S;
        const armPostGeo = makeLatheProfile([
            [0, 0],
            [0.015 * S, 0],
            [0.012 * S, postH * 0.45],
            [0.017 * S, postH * 0.72],
            [0.014 * S, postH],
            [0, postH]
        ], 10);
        const collarGeo = makeLatheProfile([
            [0, 0],
            [0.019 * S, 0],
            [0.019 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * L.legX;
            const armPts = [
                [ax, L.armY, -L.legBackZ - 0.032 * S],
                [ax + sx * 0.014 * S, L.armY + 0.006 * S, 0.02 * S],
                [ax + sx * 0.012 * S, L.armY - 0.004 * S, L.legFrontZ + 0.012 * S]
            ];
            const armMesh = markNamedPart(makeMesh(
                `chair_armrest_${tag}`,
                bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.018 * S, 0.022 * S, 0.020 * S], 14, 10, {
                    profile: 'rect', aspect: 0.62, normalHint: [0, 1, 0], capEnds: true
                })),
                matWood
            ));
            const armPost = makeMesh(`chair_arm_post_${tag}`, armPostGeo, matWood);
            armPost.position.set(ax + sx * 0.010 * S, L.seatY - 0.014 * S, L.legFrontZ - 0.016 * S);
            const armCollar = makeMesh(`chair_arm_collar_${tag}`, collarGeo, matBrass);
            armCollar.position.set(ax + sx * 0.010 * S, L.seatY - 0.002 * S, L.legFrontZ - 0.016 * S);
            animGroup.add(armMesh, armPost, armCollar);
        }
        armPostGeo.dispose();
        collarGeo.dispose();
    }

    // Articulated under-seat sliding card-stash drawer (prismatic_slide along +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_cards_pivot',
        animGroup,
        [0, L.drawerY, L.legFrontZ],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cards_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chair_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' }),
        matDarkWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'chair_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'chair_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.022 * S);

    // Playing card decks & token stacks tucked inside the drawer cavity
    const floorInsideY = -L.drawerH * 0.5 + 0.018 * S;
    const deck1 = makeMesh('chair_card_deck_a', makeRoundedBox(0.064 * S, 0.022 * S, 0.090 * S, 0.004 * S, 1, 2.5), matCardPaper);
    deck1.position.set(-L.drawerW * 0.22, floorInsideY + 0.011 * S, -L.drawerD * 0.36);
    deck1.rotation.y = 0.08;
    const deck1Top = makeMesh('chair_card_deck_a_back', makeRoundedBox(0.056 * S, 0.004 * S, 0.082 * S, 0.002 * S, 1, 2.5), matCardBack);
    deck1Top.position.set(-L.drawerW * 0.22, floorInsideY + 0.024 * S, -L.drawerD * 0.36);
    deck1Top.rotation.y = 0.08;

    const deck2 = makeMesh('chair_card_deck_b', makeRoundedBox(0.064 * S, 0.018 * S, 0.090 * S, 0.004 * S, 1, 2.5), matCardPaper);
    deck2.position.set(L.drawerW * 0.16, floorInsideY + 0.009 * S, -L.drawerD * 0.42);
    deck2.rotation.y = -0.14;

    const tokenGeo = makeLatheProfile([[0, 0], [L.rToken, 0], [L.rToken, 0.024 * S], [0, 0.024 * S]], 12);
    const tokenL = makeMesh('chair_token_stack_l', tokenGeo, matBrass);
    tokenL.position.set(-L.drawerW * 0.02, floorInsideY, -L.drawerD * 0.26);
    const tokenR = makeMesh('chair_token_stack_r', tokenGeo, matCardBack);
    tokenR.position.set(L.drawerW * 0.26, floorInsideY, -L.drawerD * 0.22);
    tokenGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerPull, deck1, deck1Top, deck2, tokenL, tokenR);

    // Standard blind-plug sockets & analytical physics colliders
    addSocket('seat_point', animGroup, [0, L.seatSurfaceY, 0.015 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, floorInsideY + 0.012 * S, -L.drawerD * 0.56], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_chair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatSurfaceY * 0.5, 0],
        halfExtents: [L.seatW * 0.52, L.seatSurfaceY * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatY + L.backTopY) * 0.5, -L.legBackZ - 0.035 * S],
        halfExtents: [L.seatW * 0.50, (L.backTopY - L.seatY) * 0.5, 0.055 * S],
        rot: [-0.148, 0, 0],
        layer: 'prop'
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