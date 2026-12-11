// Asset: ice_skates | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi
// Hero pair of stylized ice skates with rocker blades, toe picks, laces, optional fleece cuffs & frosted-ice plinth.

export const meta = {
    id: 'ice_skates',
    name: 'Stylized Ice Skates Pair',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'winter_footwear', 'product_display'],
    sceneTags: ['ice_skates', 'winter', 'sports', 'footwear', 'figure_skates', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_ivory', options: ['frost_ivory', 'crimson_rink', 'midnight_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bootHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.18, step: 0.06 },
        hasFurCuff: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frost Ivory Figure Skates',
            values: { colorway: 'frost_ivory', accentColor: '', bootHeight: 1.0, hasFurCuff: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Midnight Pro Low-Cut',
            values: { colorway: 'midnight_pro', accentColor: '', bootHeight: 0.84, hasFurCuff: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Holiday Tall Skates',
            values: { colorway: 'crimson_rink', accentColor: '', bootHeight: 1.18, hasFurCuff: true, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Rink Showcase',
            values: { colorway: 'frost_ivory', accentColor: '#00E5FF', bootHeight: 1.06, hasFurCuff: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Midnight Pro Plinth Edition',
            values: { colorway: 'midnight_pro', accentColor: '#FF9E2C', bootHeight: 0.90, hasFurCuff: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['winter_ski_goggles', 'retro_roller_skates', 'wooden_snow_sled', 'cozy_knit_beanie'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountOnBounds, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_ivory', 'crimson_rink', 'midnight_pro'], 'frost_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bootHeight = clamp(options.bootHeight, 0.84, 1.18, 1.0);
    const hasFurCuff = options.hasFurCuff !== undefined ? Boolean(options.hasFurCuff) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bootHeight, hasFurCuff, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        frost_ivory: {
            leather: '#F4EFE6',
            sole: '#8C5E3C',
            steel: '#C8D4E0',
            brass: '#D4A24C',
            fur: '#FFF8F0',
            lace: '#3C99DC',
            plinth: '#26303D',
            ice: '#B8E8FA',
            glow: '#00E5FF',
            label: 'FROST IVORY'
        },
        crimson_rink: {
            leather: '#C93B4B',
            sole: '#5A3A22',
            steel: '#C4D0DC',
            brass: '#D9A74A',
            fur: '#FFF6E5',
            lace: '#FFF6E5',
            plinth: '#252A34',
            ice: '#CBEFFD',
            glow: '#FF9E2C',
            label: 'CRIMSON RINK'
        },
        midnight_pro: {
            leather: '#2C3647',
            sole: '#1E232B',
            steel: '#BCC8D4',
            brass: '#9AA8B8',
            fur: '#DCE4EC',
            lace: '#2F6FD6',
            plinth: '#1F252E',
            ice: '#9FDDF6',
            glow: '#00E5FF',
            label: 'MIDNIGHT PRO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.82 * S,
        plinthH: hasPedestal ? 0.12 * S : 0,
        plinthD: 0.68 * S,
        baseTopY: hasPedestal ? 0.12 * S : 0,
        bladeH: 0.088 * S,
        bladeThick: 0.011 * S,
        soleBaseY: 0.078 * S,
        heelH: 0.064 * S,
        soleH: 0.032 * S,
        shaftBaseY: 0.175 * S,
        shaftH: 0.255 * bootHeight * S,
        collarY: (0.175 + 0.255 * bootHeight) * S,
        rLace: 0.0068 * S,
        rEyelet: 0.0095 * S,
        rPom: 0.026 * S,
        pairHalfGap: 0.185 * S
    });

    const matLeather = makeMat('mat_skate_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.54, metalness: 0.04, microKind: 'leather', hdrClearcoat: 0.28
    });
    const matSole = makeMat('mat_skate_sole', 'wood_natural', {
        color: pal.sole, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matSteel = makeMat('mat_skate_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_skate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFur = makeMat('mat_skate_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLace = makeMat('mat_skate_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.74, metalness: 0.0, microKind: 'cloth'
    });
    const matPlinth = makeMat('mat_skate_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matIce = makeMat('mat_skate_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_skate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skate_leather) matByName.mat_skate_leather.color.set(p.leather);
        if (matByName.mat_skate_sole) matByName.mat_skate_sole.color.set(p.sole);
        if (matByName.mat_skate_steel) matByName.mat_skate_steel.color.set(p.steel);
        if (matByName.mat_skate_brass) matByName.mat_skate_brass.color.set(p.brass);
        if (matByName.mat_skate_fur) matByName.mat_skate_fur.color.set(p.fur);
        if (matByName.mat_skate_lace) matByName.mat_skate_lace.color.set(p.lace);
        if (matByName.mat_skate_plinth) matByName.mat_skate_plinth.color.set(p.plinth);
        if (matByName.mat_skate_ice) matByName.mat_skate_ice.color.set(p.ice);
        if (matByName.mat_skate_glow) {
            matByName.mat_skate_glow.color.set(g);
            setDayEmissive(matByName.mat_skate_glow, g, 0.25);
            setNightEmissive(matByName.mat_skate_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_ice_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const iceDeck = makeMesh(
            'showcase_rink_recess',
            makeRecessedPanel(L.plinthW * 0.88, 0.026 * S, L.plinthD * 0.86, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
            matPlinth
        );
        iceDeck.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(iceDeck);

        const iceSheet = markNamedPart(makeMesh(
            'showcase_ice_sheet',
            makeRoundedBox(L.plinthW * 0.80, 0.012 * S, L.plinthD * 0.78, 0.004 * S, 2, 2.4),
            matIce,
            false
        ));
        iceSheet.position.set(0, L.plinthH - 0.002 * S, 0);
        animGroup.add(iceSheet);

        const glowStrip = makeMesh(
            'showcase_plinth_glow_ring',
            makeRoundedBox(L.plinthW * 0.94, 0.012 * S, L.plinthD * 0.92, 0.006 * S, 2, 2.5),
            matGlow,
            false
        );
        glowStrip.position.set(0, L.plinthH * 0.82, 0);
        animGroup.add(glowStrip);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * L.plinthW * 0.40, 0.012 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_skate_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ICE SKATES', w * 0.5, h * 0.40, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText(pal.label, w * 0.5, h * 0.74, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const bladePts = [
        [-0.245 * S, 0.014 * S],
        [-0.185 * S, 0.003 * S],
        [-0.060 * S, 0.000 * S],
        [0.090 * S, 0.001 * S],
        [0.195 * S, 0.012 * S],
        [0.242 * S, 0.032 * S],
        [0.258 * S, 0.048 * S],
        [0.244 * S, 0.054 * S],
        [0.255 * S, 0.062 * S],
        [0.238 * S, 0.066 * S],
        [0.248 * S, 0.074 * S],
        [0.222 * S, 0.078 * S],
        [0.165 * S, 0.048 * S],
        [0.158 * S, 0.088 * S],
        [0.088 * S, 0.088 * S],
        [0.082 * S, 0.026 * S],
        [-0.088 * S, 0.026 * S],
        [-0.096 * S, 0.088 * S],
        [-0.166 * S, 0.088 * S],
        [-0.174 * S, 0.034 * S],
        [-0.240 * S, 0.028 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.0022 * S, {
        axis: 'x', cornerRadius: 0.0012 * S, bevelSegments: 2
    }));

    const vampPath = [
        [0, 0.148 * S, -0.185 * S],
        [0, 0.140 * S, -0.070 * S],
        [0, 0.132 * S, 0.065 * S],
        [0, 0.136 * S, 0.175 * S],
        [0, 0.142 * S, 0.232 * S]
    ];
    const vampStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.046 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.056 * S },
        { t: 0.62, profile: 'circle', scaleX: 0.082 * S, scaleY: 0.058 * S },
        { t: 0.88, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.046 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.034 * S, scaleY: 0.026 * S }
    ];
    const vampGeo = makeLoftSurface(vampPath, vampStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });

    const shaftPath = [
        [0, L.shaftBaseY - 0.015 * S, -0.070 * S],
        [0, L.shaftBaseY + L.shaftH * 0.45, -0.086 * S],
        [0, L.collarY, -0.104 * S]
    ];
    const shaftStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.086 * S },
        { t: 0.50, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.084 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.080 * S, scaleY: 0.092 * S }
    ];
    const shaftGeo = makeLoftSurface(shaftPath, shaftStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });

    const tonguePts = [
        [0, 0.180 * S, 0.045 * S],
        [0, 0.220 * S, 0.018 * S],
        [0, L.shaftBaseY + L.shaftH * 0.60, -0.004 * S],
        [0, L.collarY + 0.024 * S, -0.012 * S],
        [0, L.collarY + 0.032 * S, 0.016 * S]
    ];
    const tongueGeo = makeTaperedTube(tonguePts, [0.036 * S, 0.040 * S, 0.044 * S, 0.046 * S, 0.038 * S], 14, 10, {
        profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0]
    });

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0036 * S, 6, 10);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

    const skateConfigs = [
        { tag: 'l', x: -L.pairHalfGap, z: 0.035 * S, rotY: 0.18 },
        { tag: 'r', x: L.pairHalfGap, z: -0.035 * S, rotY: -0.24 }
    ];

    for (const cfg of skateConfigs) {
        const sg = markNamedPart(makeGroup(`ice_skate_${cfg.tag}`));
        sg.position.set(cfg.x, L.baseTopY, cfg.z);
        sg.rotation.y = cfg.rotY;
        animGroup.add(sg);

        const blade = markNamedPart(makeMesh(`skate_${cfg.tag}_blade`, bladeGeo, matSteel));
        sg.add(blade);

        const plateRear = makeMesh(
            `skate_${cfg.tag}_plate_rear`,
            makeRoundedBox(0.082 * S, 0.014 * S, 0.104 * S, 0.004 * S, 2, 2.4),
            matSteel
        );
        plateRear.position.set(0, 0.084 * S, -0.130 * S);
        const plateFront = makeMesh(
            `skate_${cfg.tag}_plate_front`,
            makeRoundedBox(0.098 * S, 0.014 * S, 0.132 * S, 0.004 * S, 2, 2.4),
            matSteel
        );
        plateFront.position.set(0, 0.084 * S, 0.122 * S);
        sg.add(plateRear, plateFront);

        makeStrutBetween(
            `skate_${cfg.tag}_arch_bridge`,
            [0, 0.080 * S, -0.095 * S],
            [0, 0.080 * S, 0.085 * S],
            0.0075 * S,
            matSteel,
            { embed: 0.012 * S, radialSeg: 8, parent: sg }
        );

        for (const sx of [-1, 1]) {
            const rivR = makeMesh(`skate_${cfg.tag}_rivet_rear_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rivR.position.set(sx * 0.030 * S, 0.078 * S, -0.130 * S);
            const rivF = makeMesh(`skate_${cfg.tag}_rivet_front_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rivF.position.set(sx * 0.036 * S, 0.078 * S, 0.122 * S);
            sg.add(rivR, rivF);
        }

        const heelBlock = markNamedPart(makeMesh(
            `skate_${cfg.tag}_heel_block`,
            makeRoundedBox(0.114 * S, L.heelH, 0.130 * S, 0.018 * S, 2, 2.35, 1.06),
            matSole
        ));
        heelBlock.position.set(0, L.soleBaseY + L.heelH * 0.5 + 0.006 * S, -0.126 * S);
        sg.add(heelBlock);

        const soleMid = makeMesh(
            `skate_${cfg.tag}_sole_arch`,
            makeRoundedBox(0.106 * S, L.soleH, 0.155 * S, 0.012 * S, 2, 2.35),
            matSole
        );
        soleMid.position.set(0, L.soleBaseY + 0.034 * S, -0.005 * S);
        soleMid.rotation.x = 0.12;

        const soleFront = makeMesh(
            `skate_${cfg.tag}_sole_forefoot`,
            makeRoundedBox(0.146 * S, L.soleH, 0.215 * S, 0.022 * S, 2, 2.4),
            matSole
        );
        soleFront.position.set(0, L.soleBaseY + 0.022 * S, 0.115 * S);
        sg.add(soleMid, soleFront);

        const vamp = markNamedPart(makeMesh(`skate_${cfg.tag}_vamp`, vampGeo, matLeather));
        sg.add(vamp);

        const shaft = markNamedPart(makeMesh(`skate_${cfg.tag}_shaft`, shaftGeo, matLeather));
        sg.add(shaft);

        const tongue = markNamedPart(makeMesh(`skate_${cfg.tag}_tongue`, tongueGeo, hasFurCuff ? matFur : matLeather));
        sg.add(tongue);

        const heelCounter = makeMesh(
            `skate_${cfg.tag}_heel_counter`,
            makeRoundedBox(0.088 * S, L.shaftH * 0.56, 0.040 * S, 0.014 * S, 2, 2.4),
            matSole
        );
        heelCounter.position.set(0, L.shaftBaseY + L.shaftH * 0.22, -0.154 * S);
        heelCounter.rotation.x = 0.14;
        sg.add(heelCounter);

        const pullTabPts = [
            [0, L.collarY - 0.018 * S, -0.184 * S],
            [0, L.collarY + 0.028 * S, -0.205 * S],
            [0, L.collarY + 0.008 * S, -0.214 * S],
            [0, L.collarY - 0.026 * S, -0.188 * S]
        ];
        const pullTab = makeMesh(
            `skate_${cfg.tag}_pull_tab`,
            makeTaperedTube(pullTabPts, 0.009 * S, 10, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] }),
            matLace
        );
        sg.add(pullTab);

        const badgeBezel = makeMesh(
            `skate_${cfg.tag}_heel_badge_bezel`,
            makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        badgeBezel.position.set(0, L.shaftBaseY + L.shaftH * 0.52, -0.178 * S);
        badgeBezel.rotation.x = 0.14;
        const badgeGem = makeMesh(`skate_${cfg.tag}_heel_badge_gem`, gemGeo, matGlow, false);
        badgeGem.position.set(0, L.shaftBaseY + L.shaftH * 0.52, -0.188 * S);
        sg.add(badgeBezel, badgeGem);

        const laceRows = 5;
        for (let i = 0; i < laceRows; i++) {
            const u = i / (laceRows - 1);
            const rowY = 0.195 * S + u * (L.collarY - 0.228 * S);
            const rowZ = 0.075 * S - u * 0.095 * S;
            const halfSpan = (0.048 + u * 0.008) * S;

            for (const sx of [-1, 1]) {
                const ey = makeMesh(`skate_${cfg.tag}_eyelet_${i}_${sx > 0 ? 'l' : 'r'}`, eyeletGeo, matBrass);
                ey.position.set(sx * halfSpan, rowY, rowZ);
                ey.rotation.y = sx * 0.52;
                sg.add(ey);
            }

            if (i < laceRows - 1) {
                const nextU = (i + 1) / (laceRows - 1);
                const nextY = 0.195 * S + nextU * (L.collarY - 0.228 * S);
                const nextZ = 0.075 * S - nextU * 0.095 * S;
                const nextSpan = (0.048 + nextU * 0.008) * S;

                const midY = (rowY + nextY) * 0.5;
                const midZ = (rowZ + nextZ) * 0.5 + 0.015 * S;

                const crossA = makeMesh(
                    `skate_${cfg.tag}_lace_a_${i}`,
                    makeTaperedTube([
                        [-halfSpan, rowY, rowZ],
                        [0, midY, midZ + 0.003 * S],
                        [nextSpan, nextY, nextZ]
                    ], L.rLace, 8, 6),
                    matLace
                );
                const crossB = makeMesh(
                    `skate_${cfg.tag}_lace_b_${i}`,
                    makeTaperedTube([
                        [halfSpan, rowY, rowZ],
                        [0, midY, midZ - 0.002 * S],
                        [-nextSpan, nextY, nextZ]
                    ], L.rLace, 8, 6),
                    matLace
                );
                sg.add(crossA, crossB);
            }
        }

        const bowY = L.collarY - 0.032 * S;
        const bowZ = -0.004 * S;
        const bowKnot = makeMesh(`skate_${cfg.tag}_bow_knot`, makeRoundedBox(0.030 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.4), matLace);
        bowKnot.position.set(0, bowY, bowZ);
        sg.add(bowKnot);

        for (const sx of [-1, 1]) {
            const loopPts = [
                [0, bowY, bowZ],
                [sx * 0.048 * S, bowY + 0.026 * S, bowZ + 0.018 * S],
                [sx * 0.062 * S, bowY - 0.006 * S, bowZ + 0.024 * S],
                [sx * 0.026 * S, bowY - 0.016 * S, bowZ + 0.010 * S],
                [0, bowY - 0.004 * S, bowZ]
            ];
            const bowLoop = makeMesh(
                `skate_${cfg.tag}_bow_loop_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube(loopPts, L.rLace * 1.15, 10, 6),
                matLace
            );
            const tailPts = [
                [0, bowY - 0.006 * S, bowZ],
                [sx * 0.028 * S, bowY - 0.048 * S, bowZ + 0.028 * S],
                [sx * 0.046 * S, bowY - 0.095 * S, bowZ + 0.036 * S]
            ];
            const bowTail = makeMesh(
                `skate_${cfg.tag}_bow_tail_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube(tailPts, L.rLace * 0.95, 8, 6),
                matLace
            );
            sg.add(bowLoop, bowTail);
        }

        if (hasFurCuff) {
            const cuffRingPts = [];
            const cuffSegs = 14;
            for (let k = 0; k < cuffSegs; k++) {
                const a = (k / cuffSegs) * Math.PI * 2;
                cuffRingPts.push([
                    Math.sin(a) * 0.088 * S,
                    L.collarY + 0.004 * S + Math.cos(a * 4) * 0.004 * S,
                    -0.104 * S + Math.cos(a) * 0.098 * S
                ]);
            }
            const furCollar = markNamedPart(makeMesh(
                `skate_${cfg.tag}_fur_cuff`,
                makeTaperedTube(cuffRingPts, 0.030 * S, 24, 10, { closed: true }),
                matFur
            ));
            sg.add(furCollar);

            const pomGeo = makeSmoothBlob(L.rPom, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.5, seed: cfg.tag === 'l' ? 11 : 23 });
            for (const sx of [-1, 1]) {
                const pom = makeMesh(`skate_${cfg.tag}_pom_${sx > 0 ? 'l' : 'r'}`, pomGeo, matFur);
                pom.position.set(sx * 0.048 * S, bowY - 0.102 * S, bowZ + 0.038 * S);
                sg.add(pom);
            }
            pomGeo.dispose();
        } else {
            const trimRingPts = [];
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                trimRingPts.push([
                    Math.sin(a) * 0.083 * S,
                    L.collarY + 0.002 * S,
                    -0.104 * S + Math.cos(a) * 0.094 * S
                ]);
            }
            const proCollar = markNamedPart(makeMesh(
                `skate_${cfg.tag}_pro_collar`,
                makeTaperedTube(trimRingPts, 0.015 * S, 20, 8, { closed: true }),
                matLace
            ));
            sg.add(proCollar);

            const strapPts = [];
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                strapPts.push([
                    Math.sin(a) * 0.084 * S,
                    L.collarY - 0.038 * S,
                    -0.100 * S + Math.cos(a) * 0.094 * S
                ]);
            }
            const ankleStrap = makeMesh(
                `skate_${cfg.tag}_ankle_strap`,
                makeTaperedTube(strapPts, 0.016 * S, 18, 8, { closed: true, profile: 'strap', aspect: 0.42, widthHint: [0, 1, 0] }),
                matSole
            );
            const buckle = makeMesh(
                `skate_${cfg.tag}_strap_buckle`,
                makeRoundedBox(0.022 * S, 0.034 * S, 0.040 * S, 0.005 * S, 2, 2.5),
                matBrass
            );
            buckle.position.set((cfg.tag === 'l' ? -1 : 1) * 0.088 * S, L.collarY - 0.038 * S, -0.088 * S);
            sg.add(ankleStrap, buckle);
        }
    }

    bladeGeo.dispose();
    vampGeo.dispose();
    shaftGeo.dispose();
    tongueGeo.dispose();
    rivetGeo.dispose();
    eyeletGeo.dispose();
    gemGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.baseTopY + L.collarY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ice_skates_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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