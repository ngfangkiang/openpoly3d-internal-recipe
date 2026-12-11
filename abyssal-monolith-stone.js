// Asset: abyssal_monolith_stone | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'abyssal_monolith_stone',
    name: 'Abyssal Monolith Stone',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monolith', 'bioluminescent_runes', 'equippable_sockets'],
    sceneTags: ['monolith', 'abyssal', 'underwater', 'stone', 'ruins', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_basalt', options: ['abyssal_basalt', 'trench_jade', 'sunken_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.3 },
        hasCrystalsAndCoral: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Basalt Monolith', values: { colorway: 'abyssal_basalt', accentColor: '', monolithHeight: 3.6, hasCrystalsAndCoral: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waystone', values: { colorway: 'abyssal_basalt', accentColor: '', monolithHeight: 2.8, hasCrystalsAndCoral: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Obsidian Obelisk', values: { colorway: 'sunken_obsidian', accentColor: '', monolithHeight: 4.6, hasCrystalsAndCoral: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Trench', values: { colorway: 'trench_jade', accentColor: '#00E5FF', monolithHeight: 3.9, hasCrystalsAndCoral: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Jade Stele', values: { colorway: 'trench_jade', accentColor: '#FF3B6B', monolithHeight: 3.4, hasCrystalsAndCoral: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sunken_coral_arch', 'abyssal_lantern_shrine', 'bioluminescent_kelp_cluster', 'deep_sea_anchor_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_basalt', 'trench_jade', 'sunken_obsidian'], 'abyssal_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithHeight = clamp(options.monolithHeight, 2.8, 4.6, 3.6);
    const hasCrystalsAndCoral = options.hasCrystalsAndCoral !== undefined ? Boolean(options.hasCrystalsAndCoral) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithHeight, hasCrystalsAndCoral, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_basalt: { stone: '#4B5768', stoneDark: '#303947', bronze: '#8C7B52', coral: '#C95B6B', moss: '#2E6F5E', crystal: '#58D8E8', glow: '#00E5FF' },
        trench_jade: { stone: '#3E605B', stoneDark: '#263E3B', bronze: '#A8894C', coral: '#D97B59', moss: '#3B8C5A', crystal: '#64F2C8', glow: '#2EF2B8' },
        sunken_obsidian: { stone: '#3A3E4D', stoneDark: '#232632', bronze: '#B58B4B', coral: '#9B4D7E', moss: '#2A5B56', crystal: '#C97BFF', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const tier2H = 0.22 * S;
    const tier2TopY = plinthH + tier2H - 0.02 * S;
    const collarH = 0.26 * S;
    const monoBaseY = tier2TopY + 0.06 * S;
    const monoH = monolithHeight * S;
    const monoTopY = monoBaseY + monoH;
    const prongH = 0.56 * S;

    const L = strictLayout({
        S,
        plinthW: 2.96 * S, plinthH, plinthD: 2.66 * S,
        tier2W: 2.22 * S, tier2H, tier2D: 1.98 * S, tier2TopY,
        collarW: 1.48 * S, collarH, collarD: 1.12 * S,
        monoW: 1.18 * S, monoH, monoD: 0.76 * S, monoTaper: 0.74, monoBaseY, monoTopY,
        prongH,
        coreY: monoTopY + 0.30 * S,
        crownTopY: monoTopY + prongH + 0.04 * S
    });

    const matStone = makeMat('mat_abyss_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56, aoTop: 1.0
    });
    const matStoneDark = makeMat('mat_abyss_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.78, metalness: 0.05,
        weathering: 'subtle', aoBottom: 0.52, aoTop: 0.98
    });
    const matBronze = makeMat('mat_abyss_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_abyss_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.72, metalness: 0.02, microKind: 'cork'
    });
    const matMoss = makeMat('mat_abyss_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.58, aoTop: 1.0
    });
    const matCrystal = makeMat('mat_abyss_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matGlow = makeMat('mat_abyss_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.75, 1.25] });

    const drawAbyssalRunes = (ctx2d, w, h, variant) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';

        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(42, 42, w - 84, h - 84);

        const cx = w * 0.5;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, 78);
        ctx2d.lineTo(cx, h - 78);
        ctx2d.stroke();

        const rings = variant === 'front' ? [0.26, 0.50, 0.74] : [0.34, 0.66];
        for (const frac of rings) {
            const ry = h * frac;
            const rDiamond = variant === 'front' ? 54 : 62;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, ry - rDiamond);
            ctx2d.lineTo(cx + rDiamond * 0.78, ry);
            ctx2d.lineTo(cx, ry + rDiamond);
            ctx2d.lineTo(cx - rDiamond * 0.78, ry);
            ctx2d.closePath();
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.arc(cx, ry, 16, 0, Math.PI * 2);
            ctx2d.fillStyle = glowHex;
            ctx2d.fill();

            ctx2d.beginPath();
            ctx2d.moveTo(cx - 110, ry - 26);
            ctx2d.lineTo(cx - 72, ry);
            ctx2d.lineTo(cx - 110, ry + 26);
            ctx2d.moveTo(cx + 110, ry - 26);
            ctx2d.lineTo(cx + 72, ry);
            ctx2d.lineTo(cx + 110, ry + 26);
            ctx2d.stroke();
        }
    };

    const matRuneFront = makeCanvasDecal('mat_abyss_rune_front', (ctx2d, w, h) => drawAbyssalRunes(ctx2d, w, h, 'front'), {
        width: 512, height: 1024, roughness: 0.34, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    const matRuneBack = makeCanvasDecal('mat_abyss_rune_back', (ctx2d, w, h) => drawAbyssalRunes(ctx2d, w, h, 'back'), {
        width: 512, height: 768, roughness: 0.36, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_abyss_stone) matByName.mat_abyss_stone.color.set(p.stone);
        if (matByName.mat_abyss_stone_dark) matByName.mat_abyss_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_abyss_bronze) matByName.mat_abyss_bronze.color.set(p.bronze);
        if (matByName.mat_abyss_coral) matByName.mat_abyss_coral.color.set(p.coral);
        if (matByName.mat_abyss_moss) matByName.mat_abyss_moss.color.set(p.moss);
        if (matByName.mat_abyss_crystal) {
            matByName.mat_abyss_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_abyss_crystal, g, 0.08);
            setNightEmissive(matByName.mat_abyss_crystal, g, 0.42);
        }
        if (matByName.mat_abyss_glow) {
            matByName.mat_abyss_glow.color.set(g);
            setDayEmissive(matByName.mat_abyss_glow, g, 0.28);
            setNightEmissive(matByName.mat_abyss_glow, g, 1.55);
        }
        if (matByName.mat_abyss_rune_front) {
            setDayEmissive(matByName.mat_abyss_rune_front, g, 0.24);
            setNightEmissive(matByName.mat_abyss_rune_front, g, 1.4);
        }
        if (matByName.mat_abyss_rune_back) {
            setDayEmissive(matByName.mat_abyss_rune_back, g, 0.20);
            setNightEmissive(matByName.mat_abyss_rune_back, g, 1.25);
        }
    });

    const evalShaftHalfZ = (y) => {
        const t = clamp((y - L.monoBaseY) / L.monoH, 0, 1, 0);
        return L.monoD * 0.5 * (1 - (1 - L.monoTaper) * t);
    };
    const evalShaftHalfX = (y) => {
        const t = clamp((y - L.monoBaseY) / L.monoH, 0, 1, 0);
        return L.monoW * 0.5 * (1 - (1 - L.monoTaper) * t);
    };

    const plinthMesh = markNamedPart(makeMesh(
        'monolith_seabed_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.94)),
        matStoneDark
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.tier2W * 0.54, Math.sin(ang) * L.tier2D * 0.54]);
    }
    const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.tier2H, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const tier2Mesh = markNamedPart(makeMesh('monolith_altar_dais', tier2Geo, matStone));
    tier2Mesh.position.set(0, L.plinthH - 0.02 * S + L.tier2H * 0.5, 0);
    animGroup.add(tier2Mesh);

    const collarMesh = markNamedPart(makeMesh(
        'monolith_socket_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.05 * S, 2, 2.4, 0.90)),
        matStoneDark
    ));
    collarMesh.position.set(0, L.tier2TopY - 0.02 * S + L.collarH * 0.5, 0);
    animGroup.add(collarMesh);

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monoW, L.monoH, L.monoD, 0.07 * S, 2, 2.35, L.monoTaper));
    const shaftMesh = markNamedPart(makeMesh('monolith_main_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.monoBaseY + L.monoH * 0.5, 0);
    animGroup.add(shaftMesh);

    const topHalfW = evalShaftHalfX(L.monoTopY);
    const topHalfD = evalShaftHalfZ(L.monoTopY);
    const crownCap = markNamedPart(makeMesh(
        'monolith_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(topHalfW * 2.12, 0.14 * S, topHalfD * 2.12, 0.035 * S, 2, 2.4)),
        matStoneDark
    ));
    crownCap.position.set(0, L.monoTopY + 0.04 * S, 0);
    animGroup.add(crownCap);

    const crownInset = makeMesh(
        'monolith_crown_basin',
        makeRoundedBox(topHalfW * 1.12, 0.05 * S, topHalfD * 1.12, 0.018 * S, 1, 2.5),
        matGlow,
        false
    );
    crownInset.position.set(0, L.monoTopY + 0.10 * S, 0);
    animGroup.add(crownInset);

    const prongSpecs = [
        { tag: 'l', sgn: 1, h: L.prongH * 1.12, tiltZ: -0.10 },
        { tag: 'r', sgn: -1, h: L.prongH * 0.92, tiltZ: 0.12 }
    ];
    for (const ps of prongSpecs) {
        const pPts = [
            [-0.14 * S, 0],
            [0.16 * S, 0],
            [0.09 * S, ps.h * 0.68],
            [-0.02 * S, ps.h],
            [-0.12 * S, ps.h * 0.55]
        ];
        const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pPts, topHalfD * 1.42, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
        const prong = markNamedPart(makeMesh(`monolith_crown_prong_${ps.tag}`, pGeo, matStone));
        prong.position.set(ps.sgn * (topHalfW * 0.72), L.monoTopY + 0.05 * S, 0);
        prong.rotation.z = ps.tiltZ;
        if (ps.sgn < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }

    const frontTabH = L.monoH * 0.54;
    const frontTabW = L.monoW * 0.56;
    const frontTabD = 0.14 * S;
    const frontTabRecess = 0.06 * S;
    const frontTabCenterY = L.monoBaseY + L.monoH * 0.52;
    const frontTabBotY = frontTabCenterY - frontTabH * 0.5;
    const zWallFront = evalShaftHalfZ(frontTabBotY);
    const frontSlopeX = -Math.atan2(L.monoD * 0.5 * (1 - L.monoTaper), L.monoH);
    const frontTablet = markNamedPart(makeMesh(
        'monolith_front_tablet',
        makeRecessedPanel(frontTabW, frontTabH, frontTabD, 0.065 * S, frontTabRecess, 0.018 * S),
        matStoneDark
    ));
    frontTablet.position.set(0, frontTabCenterY, zWallFront + 0.014 * S);
    frontTablet.rotation.x = frontSlopeX;
    animGroup.add(frontTablet);

    mountSurfaceDecal('monolith_front_runes', frontTablet, matRuneFront, [frontTabW - 0.14 * S, frontTabH - 0.14 * S], {
        face: '+z', insideRecess: true, recessDepth: frontTabRecess, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const backTabH = L.monoH * 0.40;
    const backTabW = L.monoW * 0.50;
    const backTabD = 0.13 * S;
    const backTabRecess = 0.055 * S;
    const backTabCenterY = L.monoBaseY + L.monoH * 0.54;
    const zWallBack = evalShaftHalfZ(backTabCenterY - backTabH * 0.5);
    const backTablet = markNamedPart(makeMesh(
        'monolith_back_tablet',
        makeRecessedPanel(backTabW, backTabH, backTabD, 0.06 * S, backTabRecess, 0.016 * S),
        matStoneDark
    ));
    backTablet.position.set(0, backTabCenterY, -(zWallBack + 0.014 * S));
    backTablet.rotation.set(0, Math.PI, 0);
    backTablet.rotateX(frontSlopeX);
    animGroup.add(backTablet);

    mountSurfaceDecal('monolith_back_runes', backTablet, matRuneBack, [backTabW - 0.13 * S, backTabH - 0.13 * S], {
        face: '+z', insideRecess: true, recessDepth: backTabRecess, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rivetGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.032 * S, 8);
    const bandFracs = [0.18, 0.84];
    for (const [bi, frac] of bandFracs.entries()) {
        const by = L.monoBaseY + L.monoH * frac;
        const bw = evalShaftHalfX(by) * 2 + 0.07 * S;
        const bd = evalShaftHalfZ(by) * 2 + 0.07 * S;
        const band = markNamedPart(makeMesh(
            `monolith_bronze_band_${bi + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.12 * S, bd, 0.025 * S, 2, 2.5)),
            matBronze
        ));
        band.position.set(0, by, 0);
        animGroup.add(band);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rv = makeMesh(`band_${bi + 1}_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
                rv.position.set(sx * (bw * 0.36), by, sz * (bd * 0.5 + 0.004 * S));
                rv.rotation.x = Math.PI * 0.5;
                animGroup.add(rv);
            }
        }
    }
    rivetGeo.dispose();

    const sideSlopeZ = Math.atan2(L.monoW * 0.5 * (1 - L.monoTaper), L.monoH);
    const inlayY = L.monoBaseY + L.monoH * 0.50;
    const inlayH = L.monoH * 0.44;
    const xWallSide = evalShaftHalfX(inlayY - inlayH * 0.5);
    const inlayGeo = makeRoundedBox(0.05 * S, inlayH, 0.12 * S, 0.015 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const inlay = makeMesh(`monolith_side_inlay_${sgn > 0 ? 'l' : 'r'}`, inlayGeo, matGlow, false);
        inlay.position.set(sgn * (xWallSide + 0.012 * S), inlayY, 0);
        inlay.rotation.z = sgn * sideSlopeZ;
        animGroup.add(inlay);
    }
    inlayGeo.dispose();

    const buttressSpecs = [
        { tag: 'l', sgn: 1, h: 1.05 * S, w: 0.36 * S },
        { tag: 'r', sgn: -1, h: 0.78 * S, w: 0.32 * S }
    ];
    for (const bs of buttressSpecs) {
        const bPts = [
            [0, 0],
            [bs.w, 0],
            [bs.w * 0.72, bs.h * 0.58],
            [0, bs.h]
        ];
        const bGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bPts, L.monoD * 0.62, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
        const bMesh = markNamedPart(makeMesh(`monolith_buttress_${bs.tag}`, bGeo, matStoneDark));
        bMesh.position.set(bs.sgn * (L.monoW * 0.44), L.tier2TopY - 0.02 * S, 0);
        if (bs.sgn < 0) bMesh.rotation.y = Math.PI;
        animGroup.add(bMesh);
    }

    const sidePillarH = 1.24 * S;
    const sidePillar = markNamedPart(makeMesh(
        'monolith_leaning_pillar_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, sidePillarH, 0.38 * S, 0.045 * S, 2, 2.35, 0.76)),
        matStone
    ));
    sidePillar.position.set(-1.06 * S, L.plinthH - 0.04 * S + sidePillarH * 0.5, 0.36 * S);
    sidePillar.rotation.set(-0.06, 0.24, 0.14);
    animGroup.add(sidePillar);

    const sideBand = makeMesh(
        'leaning_pillar_band',
        makeRoundedBox(0.42 * S, 0.08 * S, 0.38 * S, 0.02 * S, 1, 2.5),
        matBronze
    );
    sideBand.position.set(-1.10 * S, L.plinthH + sidePillarH * 0.68, 0.34 * S);
    sideBand.rotation.set(-0.06, 0.24, 0.14);
    animGroup.add(sideBand);

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.36 * S },
        { op: 'add', pos: [0.22 * S, 0.16 * S, 0.14 * S], r: 0.26 * S },
        { op: 'add', pos: [-0.16 * S, 0.14 * S, -0.14 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.06 * S, 0.36 * S, 0.18 * S], r: 0.14 * S }
    ], { resolution: 14, blend: 0.12 * S, noiseAmp: 0.022 * S, seed: 17 })));
    const seaRock = markNamedPart(makeMesh('seabed_porous_boulder_l', rockGeo, matStoneDark));
    seaRock.position.set(1.02 * S, L.plinthH - 0.06 * S, -0.58 * S);
    seaRock.rotation.y = 0.65;
    animGroup.add(seaRock);

    const anchorZ = L.collarD * 0.5 + 0.04 * S;
    makeStrutBetween('anchor_bracket_stem', [0, L.tier2TopY + L.collarH * 0.5, L.collarD * 0.42], [0, L.tier2TopY + L.collarH * 0.5, anchorZ + 0.06 * S], 0.032 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
    const anchorRing = markNamedPart(makeMesh('monolith_anchor_ring', new THREE.TorusGeometry(0.11 * S, 0.026 * S, 8, 16), matBronze));
    anchorRing.position.set(0, L.tier2TopY + L.collarH * 0.5 - 0.09 * S, anchorZ + 0.06 * S);
    anchorRing.rotation.x = 0.22;
    animGroup.add(anchorRing);

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 31 });
    const mossSpots = [
        [1, 0.88 * S, L.plinthH + 0.04 * S, 0.72 * S, 0.4],
        [2, -0.82 * S, L.plinthH + 0.04 * S, -0.78 * S, 1.8],
        [3, 0.58 * S, L.tier2TopY + 0.04 * S, -0.62 * S, 2.5],
        [4, -0.68 * S, L.tier2TopY + 0.04 * S, 0.56 * S, 0.9]
    ];
    for (const [mi, mx, my, mz, mry] of mossSpots) {
        const moss = makeMesh(`seabed_moss_pad_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = mry;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05, seed: 43 })));
    const pebbleSpots = [
        [1, -0.46 * S, 0.96 * S, 1.0],
        [2, 0.34 * S, 1.02 * S, 0.85],
        [3, 1.12 * S, 0.18 * S, 1.1],
        [4, -0.22 * S, -1.02 * S, 0.92]
    ];
    for (const [pi, px, pz, psc] of pebbleSpots) {
        const peb = makeMesh(`seabed_pebble_${pi}`, pebbleGeo, matStone);
        peb.position.set(px, L.plinthH + 0.02 * S, pz);
        peb.scale.setScalar(psc);
        peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.65 }
    });

    if (hasCrystalsAndCoral) {
        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.22 * S],
            [0.16 * S, 0],
            [0, 0.24 * S]
        ], 6)));
        const coreMesh = markNamedPart(makeMesh('abyssal_core_crystal', coreGeo, matGlow, false));
        coreMesh.userData.allowFloat = true;
        corePivot.add(coreMesh);

        const haloRing = makeMesh('abyssal_core_ring', new THREE.TorusGeometry(0.26 * S, 0.022 * S, 8, 20), matBronze);
        haloRing.rotation.set(0.45, 0.3, 0.2);
        haloRing.userData.allowFloat = true;
        corePivot.add(haloRing);

        const crystalSpecs = [
            { tag: 'l1', x: 0.98 * S, z: 0.42 * S, r: 0.14 * S, h: 0.88 * S, rx: 0.12, rz: -0.22 },
            { tag: 'l2', x: 1.14 * S, z: 0.16 * S, r: 0.10 * S, h: 0.58 * S, rx: -0.10, rz: -0.34 },
            { tag: 'l3', x: 0.82 * S, z: 0.66 * S, r: 0.09 * S, h: 0.46 * S, rx: 0.24, rz: -0.14 },
            { tag: 'b1', x: -0.92 * S, z: -0.44 * S, r: 0.13 * S, h: 0.74 * S, rx: -0.18, rz: 0.24 }
        ];
        for (const cs of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cs.r, 0],
                [cs.r * 0.86, cs.h * 0.72],
                [0, cs.h]
            ], 6)));
            const crystal = markNamedPart(makeMesh(`abyssal_crystal_${cs.tag}`, cGeo, matCrystal));
            crystal.position.set(cs.x, L.plinthH - 0.04 * S, cs.z);
            crystal.rotation.set(cs.rx, rand() * Math.PI, cs.rz);
            animGroup.add(crystal);
        }

        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.06 * S, 0.44 * S, 0.04 * S], r: [0.09 * S, 0.07 * S] },
            { op: 'add', a: [0.03 * S, 0.24 * S, 0.02 * S], b: [0.24 * S, 0.54 * S, 0.12 * S], r: [0.07 * S, 0.055 * S] },
            { op: 'add', a: [0.02 * S, 0.22 * S, 0], b: [-0.18 * S, 0.48 * S, -0.06 * S], r: [0.065 * S, 0.05 * S] },
            { op: 'sub', pos: [0.04 * S, 0.32 * S, 0.08 * S], r: 0.04 * S }
        ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.014 * S, seed: 59 });
        const coralFan = markNamedPart(makeMesh('abyssal_coral_fan_l', coralGeo, matCoral));
        coralFan.position.set(0.68 * S, L.plinthH - 0.03 * S, -0.84 * S);
        coralFan.rotation.y = -0.45;
        animGroup.add(coralFan);
    } else {
        const capOrb = markNamedPart(makeMesh('monolith_capstone_orb', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matBronze));
        capOrb.position.set(0, L.monoTopY + 0.18 * S, 0);
        animGroup.add(capOrb);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addCollider({
        name: 'col_monolith_plinth', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.tier2H) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.tier2H) * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_monolith_shaft', type: 'box', parentNode: animGroup,
        center: [0, L.monoBaseY + (L.monoH + L.prongH) * 0.5, 0],
        halfExtents: [L.monoW * 0.52, (L.monoH + L.prongH) * 0.5, L.monoD * 0.52],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}