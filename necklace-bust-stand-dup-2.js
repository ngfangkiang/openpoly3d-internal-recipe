// Asset: necklace_bust_stand | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted velvet jewelry display bust on a two-tier lacquered wood & brass plinth with draped pendant/pearl necklace & rear easel.
export const meta = {
    id: 'necklace_bust_stand',
    name: 'Velvet Necklace Bust Stand',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'jewelry_display'],
    sceneTags: ['ecommerce', 'jewelry', 'necklace', 'bust', 'boutique', 'royal_curator_gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_velvet', options: ['midnight_velvet', 'ivory_linen', 'emerald_boutique', 'burgundy_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bustHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.88, step: 0.06 },
        necklaceStyle: { type: 'select', group: 'structure', default: 'pendant_gem', options: ['pendant_gem', 'tiered_pearls', 'bare_display'] },
        hasEaselAndPlaque: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Velvet Pendant',
            values: { colorway: 'midnight_velvet', accentColor: '', bustHeight: 0.72, necklaceStyle: 'pendant_gem', hasEaselAndPlaque: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Bust',
            values: { colorway: 'ivory_linen', accentColor: '', bustHeight: 0.58, necklaceStyle: 'bare_display', hasEaselAndPlaque: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Ruby Showcase',
            values: { colorway: 'burgundy_royal', accentColor: '#FF3B6B', bustHeight: 0.88, necklaceStyle: 'pendant_gem', hasEaselAndPlaque: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Boutique Display',
            values: { colorway: 'midnight_velvet', accentColor: '#00E5FF', bustHeight: 0.72, necklaceStyle: 'pendant_gem', hasEaselAndPlaque: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Emerald Tiered Pearls',
            values: { colorway: 'emerald_boutique', accentColor: '#FFD76A', bustHeight: 0.78, necklaceStyle: 'tiered_pearls', hasEaselAndPlaque: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ring_velvet_display_tray', 'watch_cushion_pedestal', 'earring_tbar_stand', 'glass_jewelry_cloche'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_velvet', 'ivory_linen', 'emerald_boutique', 'burgundy_royal'], 'midnight_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bustHeight = clamp(options.bustHeight, 0.58, 0.88, 0.72);
    const necklaceStyle = pick(options.necklaceStyle, ['pendant_gem', 'tiered_pearls', 'bare_display'], 'pendant_gem');
    const hasEaselAndPlaque = options.hasEaselAndPlaque !== undefined ? Boolean(options.hasEaselAndPlaque) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bustHeight, necklaceStyle, hasEaselAndPlaque, nightMode, scale: S });

    const PALETTES = {
        midnight_velvet: { velvet: '#1D2233', wood: '#3A281E', brass: '#D8AD56', pearl: '#F7F1E5', glow: '#38D6FF' },
        ivory_linen: { velvet: '#EAE2D6', wood: '#8B6240', brass: '#CFA04A', pearl: '#FFF9F0', glow: '#FFB84D' },
        emerald_boutique: { velvet: '#1A4538', wood: '#33241C', brass: '#DFB65E', pearl: '#F8F3E8', glow: '#4DE8A8' },
        burgundy_royal: { velvet: '#4E1A26', wood: '#2B1B18', brass: '#E0B252', pearl: '#FAF2E6', glow: '#FF4F7A' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.032 * S;
    const plinthH = 0.105 * S;
    const trimH = 0.024 * S;
    const padH = 0.022 * S;
    const stemH = 0.145 * S;
    const bustH = bustHeight * S;
    const plinthBaseY = footH * 0.72;
    const padTopY = plinthBaseY + plinthH + trimH + padH - 0.012 * S;
    const bustBaseY = padTopY + stemH - 0.022 * S;
    const finialH = 0.056 * S;

    const L = strictLayout({
        S,
        footH,
        plinthW: 0.56 * S,
        plinthH,
        plinthD: 0.44 * S,
        plinthBaseY,
        trimH,
        padH,
        padTopY,
        stemH,
        bustH,
        bustBaseY,
        bustTopY: bustBaseY + bustH,
        finialH,
        topFinialY: bustBaseY + bustH + finialH,
        plaqueW: 0.25 * S,
        plaqueH: 0.068 * S,
        plaqueD: 0.026 * S,
        rFoot: 0.036 * S,
        rStem: 0.034 * S,
        rGem: 0.042 * S,
        rPearl: 0.0145 * S
    });

    const matVelvet = makeMat('mat_bust_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.62, metalness: 0.04, microKind: 'wood', hdrClearcoat: 0.35
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPearl = makeMat('mat_jewelry_pearl', 'primary_surface', {
        color: pal.pearl, roughness: 0.16, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matGem = makeMat('mat_pendant_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bust_velvet) matByName.mat_bust_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_jewelry_pearl) matByName.mat_jewelry_pearl.color.set(p.pearl);
        if (matByName.mat_pendant_gem) {
            matByName.mat_pendant_gem.color.set(g);
            setDayEmissive(matByName.mat_pendant_gem, g, 0.28);
            setNightEmissive(matByName.mat_pendant_gem, g, 1.45);
        }
        if (matByName.mat_plaque_decal) {
            setDayEmissive(matByName.mat_plaque_decal, g, 0.15);
            setNightEmissive(matByName.mat_plaque_decal, g, 1.10);
        }
    });

    // --- 1. Weighted Two-Tier Plinth & Corner Brass Feet ---
    const plinthBase = markNamedPart(makeMesh(
        'plinth_wood_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness, 0.94),
        matWood
    ));
    plinthBase.position.set(0, L.plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.65, 0],
        [L.rFoot, L.footH * 0.35],
        [L.rFoot * 0.92, L.footH * 0.72],
        [L.rFoot * 0.72, L.footH],
        [0, L.footH]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTrim = markNamedPart(makeMesh(
        'plinth_brass_trim',
        makeRoundedBox(L.plinthW * 0.88, L.trimH, L.plinthD * 0.86, 0.011 * S, 2, 2.55),
        matBrass
    ));
    plinthTrim.position.set(0, L.plinthBaseY + L.plinthH + L.trimH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthTrim);

    const plinthLedStrip = makeMesh(
        'plinth_accent_led',
        makeRoundedBox(L.plinthW * 0.76, 0.010 * S, 0.012 * S, 0.004 * S, 2, 2.5),
        matGem,
        false
    );
    plinthLedStrip.position.set(0, L.plinthBaseY + L.plinthH + L.trimH * 0.45 - 0.006 * S, L.plinthD * 0.43 + 0.002 * S);
    animGroup.add(plinthLedStrip);

    const plinthPad = markNamedPart(makeMesh(
        'plinth_velvet_pad',
        makeRoundedBox(L.plinthW * 0.80, L.padH, L.plinthD * 0.76, 0.012 * S, 2, 2.35),
        matVelvet
    ));
    plinthPad.position.set(0, L.padTopY - L.padH * 0.5, 0);
    animGroup.add(plinthPad);

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const cornerStud = makeMesh(`plinth_pad_pin_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
        cornerStud.position.set(sx * (L.plinthW * 0.34), L.padTopY + 0.003 * S, L.plinthD * 0.31);
        animGroup.add(cornerStud);
    }
    studGeo.dispose();

    // --- 2. Turned Brass Pedestal Column & Flange ---
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.088 * S, 0.014 * S],
        [0.068 * S, 0.026 * S],
        [0.048 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 18);
    const pedestalFlange = markNamedPart(makeMesh('pedestal_brass_flange', flangeGeo, matBrass));
    pedestalFlange.position.set(0, L.padTopY - 0.006 * S, -0.015 * S);
    animGroup.add(pedestalFlange);

    const columnGeo = makeLatheProfile([
        [0, 0],
        [L.rStem * 1.12, 0],
        [L.rStem * 0.88, L.stemH * 0.25],
        [L.rStem * 1.18, L.stemH * 0.52],
        [L.rStem * 0.85, L.stemH * 0.76],
        [L.rStem * 1.05, L.stemH + 0.018 * S],
        [0, L.stemH + 0.018 * S]
    ], 18);
    const pedestalColumn = markNamedPart(makeMesh('pedestal_brass_column', columnGeo, matBrass));
    pedestalColumn.position.set(0, L.padTopY + 0.014 * S, -0.015 * S);
    animGroup.add(pedestalColumn);

    const collarRingGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 20);
    const collarRing = makeMesh('pedestal_upper_collar', collarRingGeo, matBrass);
    collarRing.rotation.x = Math.PI * 0.5;
    collarRing.position.set(0, L.bustBaseY + 0.004 * S, -0.018 * S);
    animGroup.add(collarRing);
    collarRingGeo.dispose();

    // --- 3. Sculpted Velvet Bust Torso & Neck (Analytical Loft) ---
    const evalSpine = (t) => {
        const y = L.bustBaseY + t * L.bustH;
        const z = (-0.015 - 0.072 * Math.pow(t, 1.15) + 0.016 * Math.sin(t * Math.PI)) * S;
        return [0, y, z];
    };

    const PROFILE_KEYS = [
        { t: 0.00, rx: 0.125 * S, rz: 0.082 * S },
        { t: 0.16, rx: 0.172 * S, rz: 0.104 * S },
        { t: 0.36, rx: 0.228 * S, rz: 0.114 * S },
        { t: 0.50, rx: 0.242 * S, rz: 0.108 * S },
        { t: 0.64, rx: 0.178 * S, rz: 0.092 * S },
        { t: 0.74, rx: 0.092 * S, rz: 0.080 * S },
        { t: 0.88, rx: 0.076 * S, rz: 0.072 * S },
        { t: 1.00, rx: 0.070 * S, rz: 0.066 * S }
    ];

    const evalRadii = (t) => {
        const tc = clamp(t, 0, 1, 0);
        for (let i = 0; i < PROFILE_KEYS.length - 1; i++) {
            const a = PROFILE_KEYS[i];
            const b = PROFILE_KEYS[i + 1];
            if (tc >= a.t && tc <= b.t) {
                const f = (tc - a.t) / Math.max(1e-5, b.t - a.t);
                const s = f * f * (3 - 2 * f);
                return { rx: a.rx + (b.rx - a.rx) * s, rz: a.rz + (b.rz - a.rz) * s };
            }
        }
        const last = PROFILE_KEYS[PROFILE_KEYS.length - 1];
        return { rx: last.rx, rz: last.rz };
    };

    const evalBustSurface = (t, thetaRad, offset = 0) => {
        const sp = evalSpine(t);
        const rad = evalRadii(t);
        const sx = Math.sin(thetaRad);
        const cz = Math.cos(thetaRad);
        return [
            sp[0] + (rad.rx + offset) * sx,
            sp[1],
            sp[2] + (rad.rz + offset) * cz
        ];
    };

    const spinePts = [];
    const loftStations = [];
    for (let i = 0; i < PROFILE_KEYS.length; i++) {
        const k = PROFILE_KEYS[i];
        spinePts.push(evalSpine(k.t));
        loftStations.push({ t: k.t, profile: 'circle', scaleX: k.rx, scaleY: k.rz });
    }

    const bustGeo = makeLoftSurface(spinePts, loftStations, {
        tubularSeg: 20, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bustMesh = markNamedPart(makeMesh('bust_velvet_form', bustGeo, matVelvet));
    animGroup.add(bustMesh);

    // Side tailoring seam piping
    for (const side of ['l', 'r']) {
        const theta = side === 'l' ? Math.PI * 0.5 : -Math.PI * 0.5;
        const seamPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = 0.05 + (i / 10) * 0.67;
            seamPts.push(evalBustSurface(t, theta, 0.002 * S));
        }
        const seamMesh = makeMesh(`bust_seam_piping_${side}`, makeTaperedTube(seamPts, 0.0065 * S, 14, 6), matBrass);
        animGroup.add(seamMesh);
    }

    // Neck top brass collar trim & turned finial cap
    const neckTopSp = evalSpine(1.0);
    const neckCollarGeo = new THREE.TorusGeometry(0.071 * S, 0.009 * S, 8, 20);
    const neckCollar = makeMesh('bust_neck_collar_trim', neckCollarGeo, matBrass);
    neckCollar.rotation.x = Math.PI * 0.5;
    neckCollar.position.set(0, neckTopSp[1] - 0.004 * S, neckTopSp[2]);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.068 * S, -0.012 * S],
        [0.074 * S, 0.006 * S],
        [0.056 * S, 0.022 * S],
        [0.028 * S, 0.036 * S],
        [0.032 * S, 0.048 * S],
        [0.018 * S, L.finialH],
        [0, L.finialH]
    ], 18);
    const neckFinial = markNamedPart(makeMesh('bust_neck_finial_cap', finialGeo, matBrass));
    neckFinial.position.set(0, neckTopSp[1], neckTopSp[2]);
    animGroup.add(neckFinial);

    // --- 4. Rear Clasp Keeper Plate & Retention Hooks (Back 3/4 Detail) ---
    const rearPlatePt = evalBustSurface(0.54, Math.PI, -0.004 * S);
    const rearPlate = markNamedPart(makeMesh(
        'bust_rear_clasp_plate',
        makeRecessedPanel(0.145 * S, 0.115 * S, 0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S),
        matBrass
    ));
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, rearPlatePt[1], rearPlatePt[2] - 0.006 * S);
    animGroup.add(rearPlate);

    const tackGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hookPts = [
            [sx * 0.042 * S, rearPlatePt[1] + 0.024 * S, rearPlatePt[2] - 0.010 * S],
            [sx * 0.042 * S, rearPlatePt[1] + 0.018 * S, rearPlatePt[2] - 0.030 * S],
            [sx * 0.042 * S, rearPlatePt[1] + 0.036 * S, rearPlatePt[2] - 0.032 * S]
        ];
        const hook = makeMesh(`bust_rear_hook_${tag}`, makeTaperedTube(hookPts, 0.0055 * S, 8, 6), matBrass);
        animGroup.add(hook);

        const rearTack = makeMesh(`bust_rear_tack_${tag}`, tackGeo, matBrass);
        rearTack.position.set(sx * 0.056 * S, rearPlatePt[1] - 0.038 * S, rearPlatePt[2] - 0.014 * S);
        animGroup.add(rearTack);
    }
    tackGeo.dispose();

    // --- 5. Optional Rear Brass Easel Support & Front Boutique Nameplate ---
    if (hasEaselAndPlaque) {
        const plaqueBezel = markNamedPart(makeMesh(
            'boutique_plaque_bezel',
            makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 2, 2.55),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, -0.002 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D8AD56';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 2;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = '#F7F1E5';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ATELIER NOIR', w * 0.5, h * 0.42, w - 72);
            ctx2d.fillStyle = '#D8AD56';
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('FINE JEWELRY · 18K', w * 0.5, h * 0.72, w - 84);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
            nightUseAccent: true
        });
        mountSurfaceDecal('boutique_plaque_face', plaqueBezel, matPlaque, [L.plaqueW * 0.86, L.plaqueH * 0.74], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const hingePt = evalBustSurface(0.32, Math.PI, -0.004 * S);
        const easelHinge = markNamedPart(makeMesh(
            'easel_rear_hinge',
            makeRoundedBox(0.115 * S, 0.036 * S, 0.028 * S, 0.007 * S, 2, 2.5),
            matBrass
        ));
        easelHinge.position.set(0, hingePt[1], hingePt[2] - 0.008 * S);
        animGroup.add(easelHinge);

        const legBaseZ = -L.plinthD * 0.30;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `easel_strut_${tag}`,
                [sx * 0.042 * S, hingePt[1], hingePt[2] - 0.010 * S],
                [sx * 0.115 * S, L.padTopY, legBaseZ],
                0.009 * S,
                matBrass,
                { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
            );
        }
        const midY = (hingePt[1] + L.padTopY) * 0.48;
        const midZ = (hingePt[2] - 0.010 * S + legBaseZ) * 0.52;
        makeStrutBetween(
            'easel_crossbar',
            [-0.088 * S, midY, midZ],
            [0.088 * S, midY, midZ],
            0.0075 * S,
            matBrass,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // --- 6. Sculpted Draped Necklace Display ---
    const pendantPt = evalBustSurface(0.31, 0, 0.016 * S);

    const evalNecklacePoint = (u, tFront, tBack, extraOffset) => {
        const theta = u * Math.PI;
        const mix = 0.5 * (1 - Math.cos(theta));
        const t = tFront + (tBack - tFront) * Math.pow(mix, 0.85);
        return evalBustSurface(t, theta, extraOffset);
    };

    if (necklaceStyle === 'pendant_gem') {
        const chainPts = [];
        const samples = 28;
        for (let i = 0; i <= samples; i++) {
            const u = -1 + (i / samples) * 2;
            chainPts.push(evalNecklacePoint(u, 0.36, 0.82, 0.0075 * S));
        }
        const chainMesh = markNamedPart(makeMesh(
            'necklace_gold_chain',
            makeTaperedTube(chainPts, 0.0072 * S, 36, 8, { closed: true }),
            matBrass
        ));
        animGroup.add(chainMesh);

        const claspPt = evalNecklacePoint(1.0, 0.36, 0.82, 0.009 * S);
        const claspGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        const claspMesh = makeMesh('necklace_rear_clasp', claspGeo, matBrass);
        claspMesh.position.set(claspPt[0], claspPt[1], claspPt[2]);
        animGroup.add(claspMesh);
        claspGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
        for (const uPos of [-0.26, -0.14, 0.14, 0.26]) {
            const bp = evalNecklacePoint(uPos, 0.36, 0.82, 0.0085 * S);
            const tag = uPos < 0 ? `r_${Math.round(Math.abs(uPos) * 100)}` : `l_${Math.round(uPos * 100)}`;
            const bead = makeMesh(`necklace_accent_bead_${tag}`, beadGeo, matPearl);
            bead.position.set(bp[0], bp[1], bp[2]);
            animGroup.add(bead);
        }
        beadGeo.dispose();

        const bailPt = evalNecklacePoint(0, 0.36, 0.82, 0.010 * S);
        const bailGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 16);
        const bailMesh = makeMesh('pendant_bail_loop', bailGeo, matBrass);
        bailMesh.rotation.y = Math.PI * 0.5;
        bailMesh.position.set(bailPt[0], bailPt[1] - 0.008 * S, bailPt[2] + 0.004 * S);
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const bezelPts = [
            [0, 0.056 * S],
            [0.044 * S, 0.022 * S],
            [0.036 * S, -0.044 * S],
            [0, -0.064 * S],
            [-0.036 * S, -0.044 * S],
            [-0.044 * S, 0.022 * S]
        ];
        const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.018 * S, 0.006 * S, { bevelSegments: 2 }));
        const bezelMesh = markNamedPart(makeMesh('pendant_gold_bezel', bezelGeo, matBrass));
        bezelMesh.position.set(pendantPt[0], pendantPt[1], pendantPt[2] - 0.004 * S);
        bezelMesh.rotation.x = -0.12;
        animGroup.add(bezelMesh);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [pendantPt[0], pendantPt[1], pendantPt[2] + 0.012 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.75 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        gemGeo.scale(0.86, 1.18, 0.62);
        corePivot.add(makeMesh('pendant_hero_gem', gemGeo, matGem, false));

        const prongGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (const [px, py, tag] of [[-0.028, 0.024, 'tl'], [0.028, 0.024, 'tr'], [-0.024, -0.030, 'bl'], [0.024, -0.030, 'br']]) {
            const prong = makeMesh(`pendant_prong_${tag}`, prongGeo, matBrass);
            prong.position.set(pendantPt[0] + px * S, pendantPt[1] + py * S, pendantPt[2] + 0.014 * S);
            animGroup.add(prong);
        }
        prongGeo.dispose();
    } else if (necklaceStyle === 'tiered_pearls') {
        const strandSpecs = [
            { id: 'inner', tFront: 0.56, tBack: 0.84, count: 15, rScale: 0.86 },
            { id: 'mid', tFront: 0.44, tBack: 0.80, count: 19, rScale: 1.0 },
            { id: 'outer', tFront: 0.31, tBack: 0.76, count: 21, rScale: 1.12 }
        ];
        const basePearlGeo = new THREE.SphereGeometry(L.rPearl, 10, 8);
        for (const st of strandSpecs) {
            const cordPts = [];
            for (let i = 0; i <= 24; i++) {
                const u = -1 + (i / 24) * 2;
                cordPts.push(evalNecklacePoint(u, st.tFront, st.tBack, 0.007 * S));
            }
            animGroup.add(makeMesh(`pearl_cord_${st.id}`, makeTaperedTube(cordPts, 0.0042 * S, 28, 6, { closed: true }), matBrass));

            for (let k = 0; k < st.count; k++) {
                const u = -0.82 + (k / (st.count - 1)) * 1.64;
                const pt = evalNecklacePoint(u, st.tFront, st.tBack, 0.011 * S);
                const pearl = makeMesh(`pearl_${st.id}_${k}`, basePearlGeo, matPearl);
                pearl.scale.setScalar(st.rScale);
                pearl.position.set(pt[0], pt[1], pt[2]);
                animGroup.add(pearl);
            }
        }
        basePearlGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [pendantPt[0], pendantPt[1] - 0.008 * S, pendantPt[2] + 0.014 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.7 }
        }));
        const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        claspGemGeo.scale(1.0, 1.0, 0.58);
        corePivot.add(makeMesh('pearl_brooch_gem', claspGemGeo, matGem, false));
    }

    // --- 7. Standard Showcase Sockets & Analytical Collider ---
    addSocket('label_anchor', animGroup, [0, L.topFinialY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pendant_slot', animGroup, [pendantPt[0], pendantPt[1], pendantPt[2] + 0.018 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_necklace_bust_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}