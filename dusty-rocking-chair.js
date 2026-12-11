// Asset: dusty_rocking_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic Furniture (#10) | Rig: hinge_mechanism | Dusty Antique Spindle-Back Rocker
export const meta = {
    id: 'dusty_rocking_chair',
    name: 'Dusty Rocking Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'rocking_motion', 'openable_drawer', 'interior_prop'],
    sceneTags: ['chair', 'rocking_chair', 'dusty', 'antique', 'attic', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'attic_walnut', options: ['attic_walnut', 'bleached_oak', 'parlor_mahogany'] },
        backHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.96, max: 1.22, step: 0.06 },
        hasCushionAndThrow: { type: 'boolean', group: 'structure', default: true },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Dusty Attic Walnut',
            values: { colorway: 'attic_walnut', backHeight: 1.08, hasCushionAndThrow: true, hasSideLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Bleached Oak',
            values: { colorway: 'bleached_oak', backHeight: 0.96, hasCushionAndThrow: false, hasSideLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Parlor Mahogany',
            values: { colorway: 'parlor_mahogany', backHeight: 1.22, hasCushionAndThrow: true, hasSideLantern: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Attic Glow',
            values: { colorway: 'attic_walnut', backHeight: 1.12, hasCushionAndThrow: true, hasSideLantern: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Porch Rocker',
            values: { colorway: 'bleached_oak', backHeight: 1.16, hasCushionAndThrow: true, hasSideLantern: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['antique_side_table', 'cobweb_floor_lamp', 'vintage_attic_trunk', 'tattered_woven_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['attic_walnut', 'bleached_oak', 'parlor_mahogany'], 'attic_walnut');
    const backHeight = clamp(options.backHeight, 0.96, 1.22, 1.08);
    const hasCushionAndThrow = options.hasCushionAndThrow !== undefined ? Boolean(options.hasCushionAndThrow) : true;
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, backHeight, hasCushionAndThrow, hasSideLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        attic_walnut: {
            wood: '#7B5B41', woodDark: '#563D2A', cloth: '#9E8D7B', throwCloth: '#7A5652',
            dust: '#C7C1B6', brass: '#B69049', iron: '#3B3F46', glow: '#FF9E2C'
        },
        bleached_oak: {
            wood: '#B49A7B', woodDark: '#8A7156', cloth: '#BEB5A4', throwCloth: '#6B7D76',
            dust: '#D4CFC5', brass: '#A98A54', iron: '#4B4F55', glow: '#FFD07A'
        },
        parlor_mahogany: {
            wood: '#693B32', woodDark: '#472520', cloth: '#8B736C', throwCloth: '#485A6B',
            dust: '#C2BCB3', brass: '#C79B46', iron: '#2F333A', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.attic_walnut;

    const L = strictLayout({
        S,
        seatW: 0.56 * S,
        seatD: 0.50 * S,
        seatThick: 0.048 * S,
        seatY: 0.43 * S,
        backH: backHeight * S,
        backLeanRad: -0.17,
        rockerHalfL: 0.45 * S,
        rockerH: 0.042 * S,
        rockerThick: 0.036 * S,
        rockerArcLift: 0.088 * S,
        legHalfX: 0.235 * S,
        legFrontZ: 0.195 * S,
        legRearZ: -0.195 * S,
        apronW: 0.38 * S,
        apronH: 0.082 * S,
        apronD: 0.36 * S,
        drawerW: 0.32 * S,
        drawerH: 0.062 * S,
        drawerD: 0.31 * S,
        drawerStroke: 0.20 * S,
        armY: 0.65 * S,
        armW: 0.062 * S,
        armThick: 0.030 * S,
        rLegBase: 0.022 * S,
        rSpindle: 0.011 * S,
        rPost: 0.021 * S,
        rockerPivotY: 0.020 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const evalRockerTopY = (zVal) => {
        const u = clamp(zVal / L.rockerHalfL, -1, 1, 0);
        return L.rockerArcLift * u * u + L.rockerH;
    };

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matCloth = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matThrow = makeMat('mat_chair_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.89, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matDust = makeMat('mat_chair_dust', 'stone_mineral', {
        color: pal.dust, roughness: 0.92, metalness: 0.0, aoBottom: 0.88, aoTop: 1.0
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8D4C5', roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2A1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C79B46';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6CFA0';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = `${Math.round(h * 0.20)}px Georgia, serif`;
        ctx.fillText('ATTIC HEIRLOOM', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.25, transparent: false });

    const matCobweb = makeCanvasDecal('mat_chair_cobweb', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 228, 220, 0.88)';
        ctx.lineCap = 'round';
        const ox = w * 0.08, oy = h * 0.08;
        const rays = 6;
        for (let i = 0; i < rays; i++) {
            const a = (i / (rays - 1)) * (Math.PI * 0.48);
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(ox, oy);
            ctx.lineTo(ox + Math.cos(a) * w * 0.90, oy + Math.sin(a) * h * 0.90);
            ctx.stroke();
        }
        for (let r = 1; r <= 5; r++) {
            const rad = (r / 5.4) * w * 0.86;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            for (let i = 0; i < rays; i++) {
                const a = (i / (rays - 1)) * (Math.PI * 0.48);
                const px = ox + Math.cos(a) * rad;
                const py = oy + Math.sin(a) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else {
                    const prevA = ((i - 1) / (rays - 1)) * (Math.PI * 0.48);
                    const midA = (a + prevA) * 0.5;
                    ctx.quadraticCurveTo(ox + Math.cos(midA) * rad * 0.86, oy + Math.sin(midA) * rad * 0.86, px, py);
                }
            }
            ctx.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.90, metalness: 0.0, alphaTest: 0.35, transparent: false, doubleSide: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.attic_walnut;
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cloth);
        if (matByName.mat_chair_throw) matByName.mat_chair_throw.color.set(p.throwCloth);
        if (matByName.mat_chair_dust) matByName.mat_chair_dust.color.set(p.dust);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.65);
        }
    });

    const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.rockerPivotY, 0], {
        role: 'rocker_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-14, 14] },
        idleMotion: { swayAmpDeg: 3.8, swayHz: 0.42 }
    }));
    const rockPreviewRad = openAmount > 0 ? openAmount * 0.06 : 0;
    const rockerOff = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [rockPreviewRad, 0, 0], pos: [0, -L.rockerPivotY, 0] });

    // 1. Curved Sled Rockers
    const rockerPts = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
        const u = -1 + (2 * i) / steps;
        const z = u * L.rockerHalfL;
        const yBot = L.rockerArcLift * u * u;
        rockerPts.push([z, yBot]);
    }
    for (let i = steps; i >= 0; i--) {
        const u = -1 + (2 * i) / steps;
        const z = u * L.rockerHalfL;
        const taper = 1.0 - 0.28 * Math.pow(Math.abs(u), 2.2);
        const yTop = L.rockerArcLift * u * u + L.rockerH * taper;
        rockerPts.push([z, yTop]);
    }
    const rockerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rockerPts, L.rockerThick, 0.005 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.legHalfX;
        const rocker = markNamedPart(makeMesh(`chair_rocker_${tag}`, rockerGeo, matWoodDark));
        rocker.position.set(rx, 0, 0);
        rockerOff.add(rocker);

        const tipFront = makeMesh(`rocker_cap_f_${tag}`, makeRoundedBox(L.rockerThick + 0.008 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.4), matBrass);
        tipFront.position.set(rx, L.rockerArcLift + L.rockerH * 0.42, L.rockerHalfL - 0.018 * S);
        tipFront.rotation.x = -0.34;
        const tipRear = makeMesh(`rocker_cap_b_${tag}`, makeRoundedBox(L.rockerThick + 0.008 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.4), matBrass);
        tipRear.position.set(rx, L.rockerArcLift + L.rockerH * 0.42, -L.rockerHalfL + 0.018 * S);
        tipRear.rotation.x = 0.34;
        rockerOff.add(tipFront, tipRear);
    }
    rockerGeo.dispose();

    // 2. Turned Splayed Legs & H-Stretchers
    const seatBotY = L.seatY - L.seatThick * 0.5;
    const legTopY = seatBotY + 0.018 * S;
    const legBotY = evalRockerTopY(L.legFrontZ) - 0.018 * S;
    const legH = legTopY - legBotY;
    const legProfile = [
        [0, 0], [L.rLegBase * 0.85, 0], [L.rLegBase * 0.92, legH * 0.08],
        [L.rLegBase * 1.15, legH * 0.22], [L.rLegBase * 0.82, legH * 0.36],
        [L.rLegBase * 1.18, legH * 0.54], [L.rLegBase * 0.86, legH * 0.72],
        [L.rLegBase * 1.12, legH * 0.88], [L.rLegBase * 1.05, legH], [0, legH]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legHalfX;
            const lz = sz > 0 ? L.legFrontZ : L.legRearZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, legBotY, lz);
            rockerOff.add(leg);
        }
        const tagS = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `chair_stretcher_side_${tagS}`,
            [sx * L.legHalfX, 0.175 * S, L.legRearZ],
            [sx * L.legHalfX, 0.175 * S, L.legFrontZ],
            0.014 * S, matWoodDark, { parent: rockerOff, embed: 0.015 * S }
        );
    }
    legGeo.dispose();

    makeStrutBetween(
        'chair_stretcher_front',
        [-L.legHalfX, 0.215 * S, L.legFrontZ],
        [L.legHalfX, 0.215 * S, L.legFrontZ],
        0.015 * S, matWoodDark, { parent: rockerOff, embed: 0.015 * S }
    );
    makeStrutBetween(
        'chair_stretcher_rear',
        [-L.legHalfX, 0.215 * S, L.legRearZ],
        [L.legHalfX, 0.215 * S, L.legRearZ],
        0.014 * S, matWoodDark, { parent: rockerOff, embed: 0.015 * S }
    );

    // 3. Contoured Saddle Seat & Recessed Under-Seat Keepsake Drawer
    const seatMesh = markNamedPart(makeMesh(
        'chair_seat_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.020 * S, 2, L.smoothness)),
        matWood
    ));
    seatMesh.position.set(0, L.seatY, 0.01 * S);
    rockerOff.add(seatMesh);

    const apronY = seatBotY - L.apronH * 0.5 + 0.010 * S;
    const apronBox = markNamedPart(makeMesh(
        'chair_apron_housing',
        makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.022 * S, L.apronD * 0.80, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    apronBox.position.set(0, apronY, 0.01 * S);
    rockerOff.add(apronBox);

    const rearApronTrim = makeMesh(
        'chair_rear_apron_trim',
        makeRoundedBox(L.apronW - 0.05 * S, L.apronH * 0.56, 0.014 * S, 0.005 * S, 1, 2.4),
        matWood
    );
    rearApronTrim.position.set(0, apronY, 0.01 * S - L.apronD * 0.5 - 0.006 * S);
    rockerOff.add(rearApronTrim);

    const drawerFrontZ = 0.01 * S + L.apronD * 0.5 - 0.006 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_seat_pivot', rockerOff, [0, apronY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chair_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh(
        'chair_drawer_face',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.020 * S, 0.006 * S, 2, 2.4)),
        matWood
    );
    drawerFace.position.set(0, 0, 0.008 * S);
    const knobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.006 * S, 0.010 * S], [0.015 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.029 * S]], 10);
    const drawerKnob = makeMesh('chair_drawer_knob', knobGeo, matBrass);
    drawerKnob.rotation.x = Math.PI * 0.5;
    drawerKnob.position.set(0, 0, 0.016 * S);
    knobGeo.dispose();

    const keepsakeLetter = makeMesh('chair_drawer_letter', makeRoundedBox(0.14 * S, 0.008 * S, 0.095 * S, 0.003 * S, 1, 2.5), matDust);
    keepsakeLetter.position.set(-0.04 * S, -L.drawerH * 0.28, -L.drawerD * 0.48);
    keepsakeLetter.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFace, drawerKnob, keepsakeLetter);

    // 4. High Spindle Backrest & Carved Comb Crest Rail
    const seatTopY = L.seatY + L.seatThick * 0.5;
    const backRootZ = -L.seatD * 0.5 + 0.055 * S;
    const backGroup = makeOffsetGroup(rockerOff, 'chair_backrest_frame', { rot: [L.backLeanRad, 0, 0], pos: [0, seatTopY - 0.018 * S, backRootZ] });
    const postLen = L.backH - seatTopY + 0.02 * S;

    const postProfile = [
        [0, 0], [L.rPost * 1.05, 0], [L.rPost * 0.96, postLen * 0.15],
        [L.rPost * 1.18, postLen * 0.32], [L.rPost * 0.88, postLen * 0.55],
        [L.rPost * 1.10, postLen * 0.82], [L.rPost * 0.92, postLen], [0, postLen]
    ];
    const postGeo = makeLatheProfile(postProfile, 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rPost * 0.85, 0], [L.rPost * 1.25, 0.018 * S],
        [L.rPost * 0.92, 0.036 * S], [L.rPost * 1.32, 0.062 * S],
        [L.rPost * 0.72, 0.092 * S], [0, 0.106 * S]
    ], 12);

    const postHalfX = L.seatW * 0.5 - 0.048 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`chair_back_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * postHalfX, 0, 0);
        const finial = makeMesh(`chair_post_finial_${tag}`, finialGeo, matWoodDark);
        finial.position.set(sgn * postHalfX, postLen - 0.008 * S, 0);
        backGroup.add(post, finial);
    }
    postGeo.dispose();
    finialGeo.dispose();

    const crestW = postHalfX * 2 + 0.11 * S;
    const crestPts = [
        [-crestW * 0.5, -0.042 * S], [-crestW * 0.34, -0.034 * S], [0, -0.028 * S],
        [crestW * 0.34, -0.034 * S], [crestW * 0.5, -0.042 * S],
        [crestW * 0.48, 0.038 * S], [crestW * 0.24, 0.064 * S], [0, 0.088 * S],
        [-crestW * 0.24, 0.064 * S], [-crestW * 0.48, 0.038 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const crestRail = markNamedPart(makeMesh('chair_crest_rail', crestGeo, matWood));
    crestRail.position.set(0, postLen - 0.055 * S, 0);
    backGroup.add(crestRail);
    crestGeo.dispose();

    const crestPlaque = makeMesh('chair_crest_plaque', makeRoundedBox(0.11 * S, 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.4), matBrass);
    crestPlaque.position.set(0, postLen - 0.042 * S, -0.022 * S);
    backGroup.add(crestPlaque);
    mountSurfaceDecal('decal_heirloom_plaque', crestPlaque, matPlaqueDecal, [0.095 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    const midRailY = postLen * 0.36;
    const midRail = markNamedPart(makeMesh('chair_mid_rail', makeRoundedBox(postHalfX * 2 + 0.01 * S, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4), matWoodDark));
    midRail.position.set(0, midRailY, 0);
    backGroup.add(midRail);

    const spindleLen = postLen - 0.045 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0], [L.rSpindle * 0.90, 0], [L.rSpindle * 1.12, spindleLen * 0.16],
        [L.rSpindle * 0.78, spindleLen * 0.46], [L.rSpindle * 1.18, spindleLen * 0.64],
        [L.rSpindle * 0.85, spindleLen * 0.88], [L.rSpindle * 0.95, spindleLen], [0, spindleLen]
    ], 10);

    const spindleCount = 5;
    for (let i = 0; i < spindleCount; i++) {
        const frac = (i / (spindleCount - 1)) * 2 - 1;
        const sx = frac * (postHalfX - 0.062 * S);
        const sp = makeMesh(`chair_spindle_${i}`, spindleGeo, matWoodDark);
        sp.position.set(sx, 0.004 * S, 0);
        if (i === 1 || i === 3) sp.rotation.z = (rand() - 0.5) * 0.045;
        backGroup.add(sp);
    }
    spindleGeo.dispose();

    // 5. Curved Armrests & Turned Front Balusters
    const armBalusterH = L.armY - seatTopY + 0.016 * S;
    const armBalusterGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, armBalusterH * 0.25],
        [0.014 * S, armBalusterH * 0.55], [0.021 * S, armBalusterH * 0.82],
        [0.018 * S, armBalusterH], [0, armBalusterH]
    ], 10);

    const armRearZ = backRootZ + Math.sin(L.backLeanRad) * (L.armY - seatTopY);
    const armFrontZ = L.seatD * 0.5 - 0.032 * S;
    const armLen = armFrontZ - armRearZ + 0.055 * S;
    const armCenterZ = (armRearZ + armFrontZ) * 0.5 + 0.018 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 - 0.038 * S);
        const armRail = markNamedPart(makeMesh(
            `chair_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, armLen, 0.012 * S, 2, 2.3)),
            matWood
        ));
        armRail.position.set(ax, L.armY, armCenterZ);
        const armScroll = makeMesh(
            `chair_arm_scroll_${tag}`,
            makeRoundedBox(L.armW + 0.010 * S, L.armThick * 1.25, 0.052 * S, 0.014 * S, 2, 2.2),
            matWood
        );
        armScroll.position.set(ax, L.armY - 0.005 * S, armFrontZ + 0.028 * S);
        const armPost = makeMesh(`chair_arm_post_${tag}`, armBalusterGeo, matWoodDark);
        armPost.position.set(ax, seatTopY - 0.010 * S, armFrontZ - 0.038 * S);
        rockerOff.add(armRail, armScroll, armPost);
    }
    armBalusterGeo.dispose();

    // 6. Dusty Attic Drifts & Cobwebs
    const dustPatches = [
        { name: 'dust_crest_l', pos: [0.11 * S, postLen + 0.015 * S, 0.002 * S], r: 0.048 * S, sc: [1.6, 0.18, 0.65], host: backGroup },
        { name: 'dust_crest_r', pos: [-0.09 * S, postLen + 0.020 * S, -0.002 * S], r: 0.042 * S, sc: [1.4, 0.16, 0.62], host: backGroup },
        { name: 'dust_arm_l', pos: [L.seatW * 0.5 - 0.038 * S, L.armY + L.armThick * 0.45, armFrontZ - 0.04 * S], r: 0.032 * S, sc: [0.85, 0.16, 1.8], host: rockerOff },
        { name: 'dust_arm_r', pos: [-(L.seatW * 0.5 - 0.038 * S), L.armY + L.armThick * 0.45, armFrontZ - 0.08 * S], r: 0.030 * S, sc: [0.82, 0.15, 1.5], host: rockerOff },
        { name: 'dust_seat_corner', pos: [L.seatW * 0.34, seatTopY + 0.002 * S, -L.seatD * 0.28], r: 0.052 * S, sc: [1.2, 0.14, 1.1], host: rockerOff },
        { name: 'dust_stretcher', pos: [-0.08 * S, 0.226 * S, L.legFrontZ], r: 0.034 * S, sc: [1.8, 0.18, 0.55], host: rockerOff }
    ];
    for (const dp of dustPatches) {
        const dGeo = makeSmoothBlob(dp.r, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.8, scaleX: dp.sc[0], scaleY: dp.sc[1], scaleZ: dp.sc[2], seed: Math.round(rand() * 999) });
        const dMesh = makeMesh(dp.name, dGeo, matDust, false);
        dMesh.position.set(dp.pos[0], dp.pos[1], dp.pos[2]);
        dp.host.add(dMesh);
        dGeo.dispose();
    }

    const cobwebUpperGeo = makeSubdividedSheet(0.18 * S, 0.18 * S, 0.002 * S, { segX: 4, segY: 4, curveZ: 0.015 * S, centered: true });
    const cobwebUpper = markNamedPart(makeMesh('chair_cobweb_arm', cobwebUpperGeo, matCobweb, false));
    cobwebUpper.position.set(-(L.seatW * 0.5 - 0.042 * S), L.armY + 0.078 * S, armRearZ + 0.085 * S);
    cobwebUpper.rotation.set(0.08, Math.PI * 0.5, 0.12);
    rockerOff.add(cobwebUpper);
    cobwebUpperGeo.dispose();

    const cobwebLowerGeo = makeSubdividedSheet(0.15 * S, 0.14 * S, 0.002 * S, { segX: 4, segY: 4, curveZ: 0.012 * S, centered: true });
    const cobwebLower = makeMesh('chair_cobweb_leg', cobwebLowerGeo, matCobweb, false);
    cobwebLower.position.set(L.legHalfX - 0.072 * S, 0.145 * S, L.legFrontZ - 0.008 * S);
    cobwebLower.rotation.set(0, 0.15, -0.08);
    rockerOff.add(cobwebLower);
    cobwebLowerGeo.dispose();

    // 7. Structure Knob A: Dusty Tufted Cushion & Asymmetric Draped Knit Throw
    if (hasCushionAndThrow) {
        const cushH = 0.068 * S;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(L.seatW * 0.84, cushH, L.seatD * 0.80, 0.030 * S, 3, 2.2),
            matCloth
        ));
        cushion.position.set(0, seatTopY + cushH * 0.44, 0.015 * S);
        rockerOff.add(cushion);

        const tuftGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tuft = makeMesh(`cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tuftGeo, matWoodDark, false);
                tuft.scale.set(1.0, 0.45, 1.0);
                tuft.position.set(sx * 0.11 * S, seatTopY + cushH * 0.90, 0.015 * S + sz * 0.095 * S);
                rockerOff.add(tuft);
            }
        }
        tuftGeo.dispose();

        const throwFrontGeo = makeSubdividedSheet(0.22 * S, 0.34 * S, 0.012 * S, {
            segX: 8, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.08,
            curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
        });
        const throwFront = markNamedPart(makeMesh('chair_throw_front', throwFrontGeo, matThrow));
        throwFront.position.set(-postHalfX * 0.46, postLen - 0.010 * S, 0.024 * S);
        throwFront.rotation.set(-0.04, 0.08, -0.05);
        throwFront.receiveShadow = false;

        const throwBackGeo = makeSubdividedSheet(0.22 * S, 0.38 * S, 0.012 * S, {
            segX: 8, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.12,
            curveZ: -0.020 * S, pleatAmp: 0.009 * S, pleatCount: 4, centered: false
        });
        const throwBack = makeMesh('chair_throw_back', throwBackGeo, matThrow);
        throwBack.position.set(-postHalfX * 0.46, postLen - 0.010 * S, -0.024 * S);
        throwBack.rotation.set(0.06, -0.06, -0.05);
        throwBack.receiveShadow = false;

        const throwFold = makeMesh('chair_throw_crest_fold', makeRoundedBox(0.21 * S, 0.036 * S, 0.064 * S, 0.016 * S, 2, 2.2), matThrow);
        throwFold.position.set(-postHalfX * 0.46, postLen + 0.002 * S, 0);
        throwFold.rotation.z = -0.05;
        backGroup.add(throwFront, throwBack, throwFold);
        throwFrontGeo.dispose();
        throwBackGeo.dispose();
    }

    // 8. Structure Knob B: Asymmetric Wrought-Iron Crook & Warm Attic Lantern
    if (hasSideLantern) {
        const mountY = postLen * 0.78;
        const collar = makeMesh('lantern_post_collar', makeRoundedBox(0.056 * S, 0.038 * S, 0.056 * S, 0.010 * S, 1, 2.5), matIron);
        collar.position.set(postHalfX, mountY, 0);
        backGroup.add(collar);

        const crookPts = [
            [postHalfX, mountY, 0],
            [postHalfX + 0.095 * S, mountY + 0.045 * S, 0.02 * S],
            [postHalfX + 0.145 * S, mountY + 0.095 * S, 0.05 * S],
            [postHalfX + 0.165 * S, mountY + 0.065 * S, 0.065 * S]
        ];
        const crookGeo = makeTaperedTube(crookPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8);
        const crookMesh = markNamedPart(makeMesh('chair_lantern_crook', crookGeo, matIron));
        backGroup.add(crookMesh);
        crookGeo.dispose();

        const lanX = postHalfX + 0.165 * S;
        const lanTopY = mountY + 0.058 * S;
        const lanZ = 0.065 * S;
        const lanGroup = makeOffsetGroup(backGroup, 'chair_lantern_hang', { rot: [-L.backLeanRad, 0, 0], pos: [lanX, lanTopY, lanZ] });

        const capGeo = makeLatheProfile([
            [0, 0], [0.054 * S, 0], [0.046 * S, 0.014 * S], [0.024 * S, 0.038 * S], [0.016 * S, 0.050 * S], [0, 0.052 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
        lanCap.position.set(0, -0.052 * S, 0);
        capGeo.dispose();

        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.096 * S, 0.024 * S, 0.096 * S, 0.008 * S, 1, 2.5), matIron);
        lanBase.position.set(0, -0.176 * S, 0);

        const glassGeo = makeLatheProfile([[0.038 * S, 0], [0.042 * S, 0.118 * S]], 12);
        const lanGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(0, -0.166 * S, 0);
        glassGeo.dispose();

        const candleGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.052 * S], [0, 0.054 * S]], 8);
        const lanCandle = makeMesh('lantern_candle', candleGeo, matDust, false);
        lanCandle.position.set(0, -0.165 * S, 0);
        candleGeo.dispose();

        const flameMesh = makeMesh('lantern_flame', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
        flameMesh.scale.set(0.85, 1.45, 0.85);
        flameMesh.position.set(0, -0.098 * S, 0);
        lanGroup.add(lanCap, lanBase, lanGlass, lanCandle, flameMesh);

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const gx = Math.cos(ang) * 0.044 * S;
            const gz = Math.sin(ang) * 0.044 * S;
            makeStrutBetween(`lantern_guard_${k}`, [gx, -0.168 * S, gz], [gx, -0.050 * S, gz], 0.004 * S, matIron, { parent: lanGroup, embed: 0.006 * S });
        }
    }

    // 9. Sockets & Analytical Colliders
    const seatSurfaceY = seatTopY + (hasCushionAndThrow ? 0.058 * S : 0.002 * S);
    addSocket('seat_point', rockerOff, [0, seatSurfaceY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', rockerOff, [0, seatSurfaceY + 0.004 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, 0.0, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(rockerOff, { name: 'col_rocking_chair_main', type: 'box', parentNode: rockerOff, layer: 'prop' });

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