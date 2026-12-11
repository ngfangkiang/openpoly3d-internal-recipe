// Asset: giant_wristwatch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Oversized luxury chronograph wristwatch showcase on a velvet-cushioned display plinth.

export const meta = {
    id: 'giant_wristwatch',
    name: 'Giant Wristwatch Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'timepiece_display', 'orbital_icon'],
    sceneTags: ['watch', 'wristwatch', 'chronograph', 'giant', 'ecommerce', 'product', 'luxury', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'diver_cobalt', 'titanium_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        strapStyle: { type: 'select', group: 'structure', default: 'steel_link', options: ['steel_link', 'leather_stitch'] },
        hasChronoPushers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Gold Chronograph',
            values: { colorway: 'royal_gold', accentColor: '', caseDepth: 0.18, strapStyle: 'steel_link', hasChronoPushers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Dress Leather',
            values: { colorway: 'titanium_stealth', accentColor: '', caseDepth: 0.14, strapStyle: 'leather_stitch', hasChronoPushers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Boutique Edition',
            values: { colorway: 'royal_gold', accentColor: '', caseDepth: 0.24, strapStyle: 'steel_link', hasChronoPushers: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Lume Diver',
            values: { colorway: 'diver_cobalt', accentColor: '#00E5FF', caseDepth: 0.20, strapStyle: 'steel_link', hasChronoPushers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Leather Heritage',
            values: { colorway: 'diver_cobalt', accentColor: '#FF9E2C', caseDepth: 0.16, strapStyle: 'leather_stitch', hasChronoPushers: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['luxury_watch_box', 'giant_headphones_stand', 'boutique_perfume_flacon', 'smart_ring_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCogPoints, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'diver_cobalt', 'titanium_stealth'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseDepth = clamp(options.caseDepth, 0.14, 0.24, 0.18);
    const strapStyle = pick(options.strapStyle, ['steel_link', 'leather_stitch'], 'steel_link');
    const hasChronoPushers = options.hasChronoPushers !== undefined ? Boolean(options.hasChronoPushers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseDepth, strapStyle, hasChronoPushers, nightMode, scale: S });

    const PALETTES = {
        royal_gold: {
            caseHex: '#D4A24C',
            bezelHex: '#1D2736',
            strapSteel: '#C8A35A',
            strapLeather: '#5A3A22',
            cushionHex: '#3A232B',
            plinthHex: '#252932',
            dialBg: '#121B28',
            lumeHex: '#FF9E2C'
        },
        diver_cobalt: {
            caseHex: '#B8C4D0',
            bezelHex: '#2356A8',
            strapSteel: '#AEB9C6',
            strapLeather: '#243A5E',
            cushionHex: '#1F2C40',
            plinthHex: '#232830',
            dialBg: '#0E203D',
            lumeHex: '#00E5FF'
        },
        titanium_stealth: {
            caseHex: '#525964',
            bezelHex: '#2A3038',
            strapSteel: '#474E58',
            strapLeather: '#3B2D24',
            cushionHex: '#2B2B30',
            plinthHex: '#20242B',
            dialBg: '#15181E',
            lumeHex: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const lumeHex = resolveHex(accentColor, pal.lumeHex);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.72 * S,
        watchY: 0.66 * S,
        watchZ: 0.18 * S,
        cushionZ: -0.09 * S,
        cushionW: 0.30 * S,
        cushionH: 0.60 * S,
        cushionD: 0.32 * S,
        rCase: 0.33 * S,
        rBezel: 0.315 * S,
        rDial: 0.255 * S,
        rCrown: 0.056 * S,
        rPusher: 0.030 * S,
        rPinion: 0.026 * S,
        caseD: caseDepth * S,
        strapW: 0.26 * S,
        strapThick: 0.034 * S,
        dialZ: 0.18 * S + (caseDepth * S) * 0.5 - 0.020 * S
    });

    const matCase = makeMat('mat_watch_case', 'metal_hardware', {
        color: pal.caseHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBezel = makeMat('mat_watch_bezel', 'primary_surface', {
        color: pal.bezelHex, roughness: 0.30, metalness: 0.18, hdrClearcoat: 0.75
    });
    const matStrap = makeMat('mat_watch_strap', 'secondary_trim', strapStyle === 'steel_link'
        ? { color: pal.strapSteel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 }
        : { color: pal.strapLeather, roughness: 0.74, metalness: 0.03, microKind: 'leather' }
    );
    const matCushion = makeMat('mat_watch_cushion', 'cloth_accent', {
        color: pal.cushionHex, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'stone_mineral', {
        color: pal.plinthHex, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matCrystal = makeMat('mat_watch_crystal', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matLume = makeMat('mat_watch_lume', 'emissive_core', {
        color: lumeHex, roughness: 0.14, metalness: 0.08,
        emissive: lumeHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_watch_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;

        const grad = ctx2d.createRadialGradient(cx, cy - rad * 0.12, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#22334D');
        grad.addColorStop(0.7, pal.dialBg);
        grad.addColorStop(1, '#090D14');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.caseHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const rIn = rad * (isMajor ? 0.82 : 0.87);
            const rOut = rad * 0.92;
            ctx2d.strokeStyle = isMajor ? '#F4F7FA' : '#8FA2B8';
            ctx2d.lineWidth = isMajor ? 5 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
            ctx2d.stroke();
        }

        const subCenters = [
            [cx - rad * 0.40, cy, '60'],
            [cx + rad * 0.40, cy, '30'],
            [cx, cy + rad * 0.40, '12']
        ];
        for (const [sx, sy, lbl] of subCenters) {
            const sr = rad * 0.19;
            ctx2d.fillStyle = 'rgba(8, 12, 18, 0.72)';
            ctx2d.beginPath();
            ctx2d.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.caseHex;
            ctx2d.lineWidth = 3;
            ctx2d.stroke();
            for (let t = 0; t < 12; t++) {
                const ta = (t / 12) * Math.PI * 2;
                ctx2d.strokeStyle = '#C9D6E4';
                ctx2d.lineWidth = t % 3 === 0 ? 2.5 : 1.5;
                ctx2d.beginPath();
                ctx2d.moveTo(sx + Math.cos(ta) * sr * 0.72, sy + Math.sin(ta) * sr * 0.72);
                ctx2d.lineTo(sx + Math.cos(ta) * sr * 0.92, sy + Math.sin(ta) * sr * 0.92);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = lumeHex;
            ctx2d.lineWidth = 3.5;
            ctx2d.beginPath();
            ctx2d.moveTo(sx, sy);
            ctx2d.lineTo(sx + sr * 0.55, sy - sr * 0.45);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6EEF7';
            ctx2d.font = 'bold 16px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(lbl, sx, sy + sr * 0.58, sr * 1.2);
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHRONO · V1', cx, cy - rad * 0.36, rad * 0.95);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('AUTOMATIC 300M', cx, cy - rad * 0.24, rad * 0.9);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lumeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_watch_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.caseHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHRONOGRAPH', w * 0.5, h * 0.46, w - 64);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CALIBER 10 · SWISS EDITION', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.34, metalness: 0.10,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.lumeHex);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseHex);
        if (matByName.mat_watch_bezel) matByName.mat_watch_bezel.color.set(p.bezelHex);
        if (matByName.mat_watch_strap) {
            matByName.mat_watch_strap.color.set(applied.strapStyle === 'steel_link' ? p.strapSteel : p.strapLeather);
        }
        if (matByName.mat_watch_cushion) matByName.mat_watch_cushion.color.set(p.cushionHex);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinthHex);
        if (matByName.mat_watch_lume) {
            matByName.mat_watch_lume.color.set(g);
            setDayEmissive(matByName.mat_watch_lume, g, 0.25);
            setNightEmissive(matByName.mat_watch_lume, g, 1.55);
        }
    });

    // 1. Plinth, Feet, Trim Collar, Spec Plaque & Stand Stem
    const plinth = markNamedPart(makeMesh(
        'watch_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCase);
            foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthCollar = makeMesh(
        'watch_plinth_collar',
        makeRoundedBox(L.plinthW - 0.07 * S, 0.022 * S, L.plinthD - 0.07 * S, 0.012 * S, 2, 2.5),
        matCase
    );
    plinthCollar.position.set(0, L.plinthH + 0.022 * S, 0);
    animGroup.add(plinthCollar);

    const plaqueHousing = markNamedPart(makeMesh(
        'watch_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matCase
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('watch_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.070 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stemH = L.watchY - L.cushionH * 0.44 - L.plinthH;
    const stem = markNamedPart(makeMesh(
        'watch_stand_stem',
        makeRoundedBox(0.13 * S, stemH, 0.13 * S, 0.028 * S, 2, 2.5),
        matCase
    ));
    stem.position.set(0, L.plinthH + stemH * 0.5 + 0.01 * S, L.cushionZ);
    const stemBaseCap = makeMesh(
        'watch_stand_collar',
        makeRoundedBox(0.22 * S, 0.032 * S, 0.22 * S, 0.014 * S, 2, 2.5),
        matBezel
    );
    stemBaseCap.position.set(0, L.plinthH + 0.042 * S, L.cushionZ);
    animGroup.add(stem, stemBaseCap);

    // 2. Plush Velvet Cushion & Closed Watch Strap Loop
    const cushion = markNamedPart(makeMesh(
        'watch_velvet_cushion',
        makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.11 * S, 3, 2.4),
        matCushion
    ));
    cushion.position.set(0, L.watchY, L.cushionZ);
    animGroup.add(cushion);

    const strapPts = [
        [0, L.watchY + L.rCase * 0.94, L.watchZ - 0.015 * S],
        [0, L.watchY + L.cushionH * 0.54, L.watchZ - 0.10 * S],
        [0, L.watchY + L.cushionH * 0.53, L.cushionZ - 0.02 * S],
        [0, L.watchY + L.cushionH * 0.42, L.cushionZ - L.cushionD * 0.54],
        [0, L.watchY, L.cushionZ - L.cushionD * 0.56],
        [0, L.watchY - L.cushionH * 0.42, L.cushionZ - L.cushionD * 0.54],
        [0, L.watchY - L.cushionH * 0.53, L.cushionZ - 0.02 * S],
        [0, L.watchY - L.cushionH * 0.54, L.watchZ - 0.10 * S],
        [0, L.watchY - L.rCase * 0.94, L.watchZ - 0.015 * S]
    ];
    const strapBandGeo = makeTaperedTube(strapPts, L.strapW * 0.5, 28, 10, {
        profile: 'strap', aspect: L.strapThick / L.strapW, widthHint: [1, 0, 0]
    });
    const strapBand = markNamedPart(makeMesh('watch_strap_loop', strapBandGeo, matStrap));
    animGroup.add(strapBand);

    if (strapStyle === 'steel_link') {
        const linkGeo = makeRoundedBox(L.strapW * 1.04, 0.056 * S, 0.052 * S, 0.012 * S, 2, 2.5);
        const centerLinkGeo = makeRoundedBox(L.strapW * 0.42, 0.060 * S, 0.058 * S, 0.010 * S, 2, 2.5);
        const linkNodes = [
            { pos: [0, L.watchY + L.cushionH * 0.535, L.cushionZ + 0.05 * S], rx: 0.15 },
            { pos: [0, L.watchY + L.cushionH * 0.535, L.cushionZ - 0.05 * S], rx: -0.15 },
            { pos: [0, L.watchY + L.cushionH * 0.44, L.cushionZ - L.cushionD * 0.52], rx: -0.85 },
            { pos: [0, L.watchY + L.cushionH * 0.24, L.cushionZ - L.cushionD * 0.56], rx: 0 },
            { pos: [0, L.watchY - L.cushionH * 0.24, L.cushionZ - L.cushionD * 0.56], rx: 0 },
            { pos: [0, L.watchY - L.cushionH * 0.44, L.cushionZ - L.cushionD * 0.52], rx: 0.85 },
            { pos: [0, L.watchY - L.cushionH * 0.535, L.cushionZ - 0.05 * S], rx: 0.15 },
            { pos: [0, L.watchY - L.cushionH * 0.535, L.cushionZ + 0.05 * S], rx: -0.15 }
        ];
        linkNodes.forEach((ln, idx) => {
            const outerL = makeMesh(`watch_link_outer_${idx}`, linkGeo, matStrap);
            outerL.position.set(ln.pos[0], ln.pos[1], ln.pos[2]);
            outerL.rotation.x = ln.rx;
            const innerL = makeMesh(`watch_link_center_${idx}`, centerLinkGeo, matCase);
            innerL.position.set(ln.pos[0], ln.pos[1], ln.pos[2]);
            innerL.rotation.x = ln.rx;
            animGroup.add(outerL, innerL);
        });
        linkGeo.dispose();
        centerLinkGeo.dispose();

        const clasp = markNamedPart(makeMesh(
            'watch_rear_clasp',
            makeRoundedBox(L.strapW * 1.12, 0.17 * S, 0.054 * S, 0.014 * S, 2, 2.5),
            matCase
        ));
        clasp.position.set(0, L.watchY, L.cushionZ - L.cushionD * 0.57);
        animGroup.add(clasp);

        const btnGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.028 * S, 0.006 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const btn = makeMesh(`watch_clasp_btn_${sx > 0 ? 'l' : 'r'}`, btnGeo, matBezel);
            btn.position.set(sx * (L.strapW * 0.57), L.watchY, L.cushionZ - L.cushionD * 0.57);
            animGroup.add(btn);
        }
        btnGeo.dispose();
    } else {
        const keeperGeo = makeRoundedBox(L.strapW * 1.12, 0.052 * S, 0.058 * S, 0.012 * S, 2, 2.4);
        for (const sy of [0.16, -0.16]) {
            const keeper = makeMesh(`watch_leather_keeper_${sy > 0 ? 'top' : 'bot'}`, keeperGeo, matStrap);
            keeper.position.set(0, L.watchY + sy * S, L.cushionZ - L.cushionD * 0.56);
            animGroup.add(keeper);
        }
        keeperGeo.dispose();

        const buckleFrame = markNamedPart(makeMesh(
            'watch_rear_buckle',
            makeRoundedBox(L.strapW * 1.18, 0.11 * S, 0.052 * S, 0.014 * S, 2, 2.5),
            matCase
        ));
        buckleFrame.position.set(0, L.watchY, L.cushionZ - L.cushionD * 0.57);
        const bucklePin = makeMesh(
            'watch_buckle_tongue',
            makeRoundedBox(0.024 * S, 0.10 * S, 0.024 * S, 0.008 * S, 2, 2.4),
            matCase
        );
        bucklePin.position.set(0, L.watchY, L.cushionZ - L.cushionD * 0.595);
        animGroup.add(buckleFrame, bucklePin);

        const eyeletGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 8);
        for (const ey of [-0.09, -0.13, 0.09]) {
            const eyelet = makeMesh(`watch_strap_eyelet_${ey > 0 ? 't' : 'b'}_${Math.abs(ey * 100)}`, eyeletGeo, matCase);
            eyelet.rotation.x = Math.PI * 0.5;
            eyelet.position.set(0, L.watchY + ey * S, L.cushionZ - L.cushionD * 0.578);
            animGroup.add(eyelet);
        }
        eyeletGeo.dispose();
    }

    // 3. Sculpted Watch Case Barrel, Lugs, Spring Bars & Caseback
    const halfD = L.caseD * 0.5;
    const caseGeo = makeLatheProfile([
        [0, -halfD],
        [L.rCase * 0.86, -halfD],
        [L.rCase * 0.96, -halfD * 0.80],
        [L.rCase, -halfD * 0.45],
        [L.rCase, halfD * 0.45],
        [L.rCase * 0.96, halfD * 0.82],
        [L.rCase * 0.90, halfD],
        [0, halfD]
    ], 32);
    const watchCase = markNamedPart(makeMesh('watch_case_barrel', caseGeo, matCase));
    watchCase.rotation.x = Math.PI * 0.5;
    watchCase.position.set(0, L.watchY, L.watchZ);
    animGroup.add(watchCase);

    const casebackGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCase * 0.72, -0.018 * S],
        [L.rCase * 0.78, -0.006 * S],
        [L.rCase * 0.78, 0.010 * S],
        [0, 0.010 * S]
    ], 24);
    const caseback = makeMesh('watch_caseback_plate', casebackGeo, matBezel);
    caseback.rotation.x = Math.PI * 0.5;
    caseback.position.set(0, L.watchY, L.watchZ - halfD - 0.006 * S);
    animGroup.add(caseback);

    const lugGeo = makeRoundedBox(0.068 * S, 0.145 * S, L.caseD * 0.66, 0.018 * S, 2, 2.5, 0.86);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const lug = makeMesh(`watch_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matCase);
            lug.position.set(sx * (L.strapW * 0.5 + 0.030 * S), L.watchY + sy * (L.rCase * 0.90), L.watchZ - 0.010 * S);
            lug.rotation.z = -sx * sy * 0.14;
            lug.rotation.x = sy * 0.18;
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    const springGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, L.strapW * 1.18, 8);
    for (const sy of [-1, 1]) {
        const sbar = makeMesh(`watch_springbar_${sy > 0 ? 'top' : 'bot'}`, springGeo, matCase);
        sbar.rotation.z = Math.PI * 0.5;
        sbar.position.set(0, L.watchY + sy * (L.rCase * 0.98), L.watchZ - 0.018 * S);
        animGroup.add(sbar);
    }
    springGeo.dispose();

    // 4. Stepped Tachymeter Bezel & 12 Bezel Indices
    const bezelOuterR = L.rBezel;
    const bezelInnerR = L.rDial + 0.006 * S;
    const bezelGeo = makeLatheProfile([
        [bezelInnerR, -0.014 * S],
        [bezelOuterR, -0.014 * S],
        [bezelOuterR, 0.016 * S],
        [bezelOuterR - 0.016 * S, 0.030 * S],
        [bezelInnerR + 0.010 * S, 0.030 * S],
        [bezelInnerR, 0.016 * S],
        [bezelInnerR, -0.014 * S]
    ], 32);
    const bezel = markNamedPart(makeMesh('watch_bezel_ring', bezelGeo, matBezel));
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, L.watchY, L.watchZ + halfD + 0.006 * S);
    animGroup.add(bezel);

    const pipGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const pipR = (bezelOuterR + bezelInnerR) * 0.5;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const isTop = i === 0;
        const pip = makeMesh(
            `watch_bezel_pip_${i}`,
            isTop ? makeRoundedBox(0.034 * S, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.4) : pipGeo,
            isTop ? matLume : matCase
        );
        pip.position.set(
            Math.sin(ang) * pipR,
            L.watchY + Math.cos(ang) * pipR,
            L.watchZ + halfD + 0.034 * S
        );
        pip.rotation.z = -ang;
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // 5. Recessed Dial Plate, 512px Circular Chronograph Decal & 3D Applied Hour Indices
    const dialPlateGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rDial, -0.008 * S],
        [L.rDial, 0.008 * S],
        [0, 0.008 * S]
    ], 28);
    const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialPlateGeo, matBezel));
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(0, L.watchY, L.dialZ);
    animGroup.add(dialPlate);

    mountSurfaceDecal('watch_dial_face', dialPlate, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const batonGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const indexR = L.rDial * 0.78;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const idxMesh = makeMesh(
            `watch_hour_index_${i}`,
            i % 3 === 0 ? makeRoundedBox(0.024 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.2) : batonGeo,
            i === 0 ? matLume : matCase
        );
        idxMesh.position.set(
            Math.sin(ang) * indexR,
            L.watchY + Math.cos(ang) * indexR,
            L.dialZ + 0.015 * S
        );
        idxMesh.rotation.z = -ang;
        animGroup.add(idxMesh);
    }
    batonGeo.dispose();

    // 6. Winding Crown (+X = 3 o'clock) & Optional Chronograph Pushers / Crown Guards
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rCrown * 0.58, 0],
        [L.rCrown * 0.58, 0.022 * S],
        [L.rCrown, 0.026 * S],
        [L.rCrown, 0.068 * S],
        [L.rCrown * 0.84, 0.078 * S],
        [0, 0.078 * S]
    ], 16);
    const crown = markNamedPart(makeMesh('watch_winding_crown', crownGeo, matCase));
    crown.rotation.z = -Math.PI * 0.5;
    crown.position.set(L.rCase - 0.010 * S, L.watchY, L.watchZ);
    animGroup.add(crown);

    if (hasChronoPushers) {
        const guardGeo = makeRoundedBox(0.052 * S, 0.036 * S, L.caseD * 0.44, 0.010 * S, 2, 2.4);
        for (const sy of [-1, 1]) {
            const guard = makeMesh(`watch_crown_guard_${sy > 0 ? 'top' : 'bot'}`, guardGeo, matCase);
            guard.position.set(L.rCase + 0.004 * S, L.watchY + sy * 0.072 * S, L.watchZ);
            guard.rotation.z = -sy * 0.24;
            animGroup.add(guard);
        }
        guardGeo.dispose();

        const pusherGeo = makeLatheProfile([
            [0, 0],
            [L.rPusher * 0.65, 0],
            [L.rPusher * 0.65, 0.030 * S],
            [L.rPusher, 0.034 * S],
            [L.rPusher, 0.064 * S],
            [L.rPusher * 0.82, 0.072 * S],
            [0, 0.072 * S]
        ], 14);
        for (const deg of [32, -32]) {
            const rad = (deg * Math.PI) / 180;
            const pusher = markNamedPart(makeMesh(`watch_chrono_pusher_${deg > 0 ? 'top' : 'bot'}`, pusherGeo, matCase));
            pusher.position.set(
                Math.cos(rad) * (L.rCase - 0.012 * S),
                L.watchY + Math.sin(rad) * (L.rCase - 0.012 * S),
                L.watchZ
            );
            pusher.rotation.z = rad - Math.PI * 0.5;
            animGroup.add(pusher);
        }
        pusherGeo.dispose();
    }

    // 7. Articulated Tourbillon Core & Watch Hands (10:10 Classic Showcase Pose)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.watchY, L.dialZ + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.056 * S, 0.036 * S, 0.5), 0.008 * S, 0.002 * S, { axis: 'z' }));
    corePivot.add(makeMesh('watch_tourbillon_gear', cogGeo, matCase));

    const hourPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.watchY, L.dialZ + 0.022 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0.25, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.92] });
    const hourHand = makeMesh('watch_hour_hand', makeRoundedBox(0.028 * S, L.rDial * 0.56, 0.008 * S, 0.003 * S, 1, 2.2, 0.65), matCase);
    hourHand.position.set(0, L.rDial * 0.24, 0);
    const hourLume = makeMesh('watch_hour_lume', makeRoundedBox(0.012 * S, L.rDial * 0.36, 0.006 * S, 0.002 * S, 1, 2.0), matLume);
    hourLume.position.set(0, L.rDial * 0.28, 0.004 * S);
    hourOffset.add(hourHand, hourLume);

    const minPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.watchY, L.dialZ + 0.032 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 1.5, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const minOffset = makeOffsetGroup(minPivot, 'minute_hand_offset', { rot: [0, 0, -1.05] });
    const minHand = makeMesh('watch_minute_hand', makeRoundedBox(0.022 * S, L.rDial * 0.80, 0.008 * S, 0.003 * S, 1, 2.2, 0.58), matCase);
    minHand.position.set(0, L.rDial * 0.34, 0);
    const minLume = makeMesh('watch_minute_lume', makeRoundedBox(0.010 * S, L.rDial * 0.52, 0.006 * S, 0.002 * S, 1, 2.0), matLume);
    minLume.position.set(0, L.rDial * 0.40, 0.004 * S);
    const secHand = makeMesh('watch_seconds_hand', makeRoundedBox(0.008 * S, L.rDial * 0.86, 0.005 * S, 0.002 * S, 1, 2.0), matLume);
    secHand.position.set(0, L.rDial * 0.26, 0.009 * S);
    secHand.rotation.z = 2.15;
    const pinionCap = makeMesh('watch_center_pinion', new THREE.CylinderGeometry(L.rPinion, L.rPinion, 0.018 * S, 12), matCase);
    pinionCap.rotation.x = Math.PI * 0.5;
    pinionCap.position.set(0, 0, 0.006 * S);
    minOffset.add(minHand, minLume, secHand, pinionCap);

    // 8. Domed Sapphire Crystal Lens
    const crystalGeo = makeLatheProfile([
        [0, 0.044 * S],
        [L.rDial * 0.42, 0.041 * S],
        [L.rDial * 0.78, 0.030 * S],
        [L.rDial * 1.01, 0.008 * S],
        [L.rDial * 1.01, 0.0],
        [L.rDial * 0.78, 0.022 * S],
        [L.rDial * 0.42, 0.033 * S],
        [0, 0.036 * S]
    ], 28);
    const crystal = markNamedPart(makeMesh('watch_sapphire_crystal', crystalGeo, matCrystal, false));
    crystal.rotation.x = Math.PI * 0.5;
    crystal.position.set(0, L.watchY, L.watchZ + halfD + 0.026 * S);
    animGroup.add(crystal);

    addSocket('label_anchor', animGroup, [0, L.watchY + L.rCase + 0.18 * S, L.watchZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_giant_wristwatch', type: 'box', parentNode: animGroup, layer: 'prop' });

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