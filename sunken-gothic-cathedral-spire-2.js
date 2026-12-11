// Asset: sunken_gothic_cathedral_spire | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'sunken_gothic_cathedral_spire',
    name: 'Sunken Gothic Cathedral Spire',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['gothic', 'cathedral', 'spire', 'sunken', 'underwater', 'ruin', 'tower', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_slate', options: ['abyssal_slate', 'coral_limestone', 'obsidian_tide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        buttressTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasSunkenReef: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cathedral Spire',
            values: { colorway: 'abyssal_slate', accentColor: '', spireHeight: 1.0, buttressTier: 2, hasSunkenReef: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sunken Chapel Belfry',
            values: { colorway: 'coral_limestone', accentColor: '', spireHeight: 0.85, buttressTier: 1, hasSunkenReef: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Drowned Basilica',
            values: { colorway: 'abyssal_slate', accentColor: '', spireHeight: 1.2, buttressTier: 2, hasSunkenReef: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Tide Spire',
            values: { colorway: 'obsidian_tide', accentColor: '#00E5FF', spireHeight: 1.05, buttressTier: 2, hasSunkenReef: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Reef-Clad Slender Spire',
            values: { colorway: 'coral_limestone', accentColor: '#FF9E2C', spireHeight: 1.15, buttressTier: 1, hasSunkenReef: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'sunken_gothic_cloister_arch',
        'abyssal_bell_tower_lantern',
        'barnacle_iron_cemetery_gate',
        'drowned_cathedral_reliquary'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_slate', 'coral_limestone', 'obsidian_tide'], 'abyssal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.85, 1.2, 1.0);
    const buttressTier = clampInt(options.buttressTier, 1, 2, 2);
    const hasSunkenReef = options.hasSunkenReef !== undefined ? Boolean(options.hasSunkenReef) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, buttressTier, hasSunkenReef, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        abyssal_slate: {
            stone: '#6B7785',
            darkStone: '#3E4956',
            roof: '#2E4A56',
            bronze: '#6D9B8A',
            coral: '#4A7C6E',
            glass: '#7CC6DF',
            glow: '#00E5FF'
        },
        coral_limestone: {
            stone: '#C5BEAF',
            darkStone: '#6E7478',
            roof: '#3F6068',
            bronze: '#B89352',
            coral: '#D47B6A',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        obsidian_tide: {
            stone: '#48505E',
            darkStone: '#262C36',
            roof: '#243544',
            bronze: '#8FA4B2',
            coral: '#3B6E68',
            glass: '#64B8E0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireHeight,
        buttressTier,
        hasSunkenReef: hasSunkenReef ? 1 : 0,
        plinthSubW: 6.6 * S,
        plinthSubH: 0.24 * S,
        plinthW: 6.0 * S,
        plinthH: 0.56 * S,
        plinthD: 6.0 * S,
        baseW: 3.95 * S,
        baseH: 3.05 * S,
        baseD: 3.95 * S,
        belfryW: 3.05 * S,
        belfryH: 2.75 * S * spireHeight,
        belfryD: 3.05 * S,
        rOctDrum: 1.32 * S,
        octH: 1.55 * S * spireHeight,
        rSpireBase: 1.20 * S,
        spireH: 4.15 * S * spireHeight,
        finialH: 0.92 * S,
        pierOffset: 2.38 * S,
        pierW: 0.72 * S,
        pierLowH: 2.45 * S,
        pierHighH: 4.85 * S * Math.min(1.08, spireHeight)
    });

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkStone = makeMat('mat_spire_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.86,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matRoof = makeMat('mat_spire_slate_roof', 'primary_surface', {
        color: pal.roof,
        roughness: 0.62,
        metalness: 0.08,
        microKind: 'roof_tiles'
    });
    const matBronze = makeMat('mat_spire_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_spire_coral', 'organic_skin', {
        color: pal.coral,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matGlass = makeMat('mat_spire_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.14,
        metalness: 0.18
    });
    const matGlow = makeMat('mat_spire_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_dark_stone) matByName.mat_spire_dark_stone.color.set(p.darkStone);
        if (matByName.mat_spire_slate_roof) matByName.mat_spire_slate_roof.color.set(p.roof);
        if (matByName.mat_spire_bronze) matByName.mat_spire_bronze.color.set(p.bronze);
        if (matByName.mat_spire_coral) matByName.mat_spire_coral.color.set(p.coral);
        if (matByName.mat_spire_glass) matByName.mat_spire_glass.color.set(p.glass);
        if (matByName.mat_spire_glow) {
            matByName.mat_spire_glow.color.set(g);
            setDayEmissive(matByName.mat_spire_glow, g, 0.28);
            setNightEmissive(matByName.mat_spire_glow, g, 1.55);
        }
    });

    // 1. Stepped Sunken Seabed Plinth
    const plinthSub = makeMesh(
        'spire_plinth_sub',
        makeRoundedBox(L.plinthSubW, L.plinthSubH, L.plinthSubW, 0.10 * S, 2, 2.4),
        matDarkStone
    );
    plinthSub.position.set(0, L.plinthSubH * 0.5, 0);
    animGroup.add(plinthSub);

    const plinth = markNamedPart(makeMesh(
        'spire_plinth_main',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthSubH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const plinthTopY = L.plinthSubH + L.plinthH - 0.02 * S;

    // Non-overlapping stepped entry stairs on +Z
    for (let si = 0; si < 3; si++) {
        const sw = (2.15 - si * 0.22) * S;
        const sh = 0.16 * S;
        const sd = 0.34 * S;
        const step = makeMesh(`spire_entry_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.03 * S, 1, 2.5), matDarkStone);
        step.position.set(0, plinthTopY + sh * 0.5 + si * (sh - 0.01 * S) - 0.02 * S, L.baseD * 0.5 + (0.68 - si * 0.24) * S);
        animGroup.add(step);
    }

    // 2. Lower Nave / Cathedral Base Tower
    const baseBotY = plinthTopY - 0.03 * S;
    const baseTower = markNamedPart(makeMesh(
        'spire_base_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.14 * S, 2, 2.45, 0.92)),
        matStone
    ));
    baseTower.position.set(0, baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseTower);

    const baseDado = makeMesh(
        'spire_base_dado',
        makeRoundedBox(L.baseW + 0.18 * S, 0.58 * S, L.baseD + 0.18 * S, 0.08 * S, 2, 2.5),
        matDarkStone
    );
    baseDado.position.set(0, baseBotY + 0.29 * S, 0);
    animGroup.add(baseDado);

    const baseTopY = baseBotY + L.baseH;
    const baseCornice = markNamedPart(makeMesh(
        'spire_base_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92 + 0.34 * S, 0.28 * S, L.baseD * 0.92 + 0.34 * S, 0.06 * S, 2, 2.5)),
        matDarkStone
    ));
    baseCornice.position.set(0, baseTopY - 0.08 * S, 0);
    animGroup.add(baseCornice);

    // Front Gothic Portal (+Z) with deep recessed vestibule & pointed gable hood
    const portalZ = L.baseD * 0.5 + 0.12 * S;
    const frontPortal = markNamedPart(makeMesh(
        'spire_front_portal',
        makeRecessedPanel(1.56 * S, 1.98 * S, 0.42 * S, 0.18 * S, 0.26 * S, 0.04 * S),
        matDarkStone
    ));
    frontPortal.position.set(0, baseBotY + 1.02 * S, portalZ);
    animGroup.add(frontPortal);

    const portalGlowCore = makeMesh(
        'spire_portal_inner_glow',
        makeRoundedBox(0.92 * S, 1.46 * S, 0.06 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    portalGlowCore.position.set(0, baseBotY + 0.98 * S, portalZ - 0.04 * S);
    animGroup.add(portalGlowCore);

    const portalGablePts = [
        [-0.92 * S, 0],
        [0.92 * S, 0],
        [0, 0.82 * S]
    ];
    const portalGableGeo = makeBeveledExtrude(portalGablePts, 0.34 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.04 * S });
    const portalGable = markNamedPart(makeMesh('spire_portal_gable', portalGableGeo, matRoof));
    portalGable.position.set(0, baseBotY + 1.96 * S, portalZ + 0.02 * S);
    animGroup.add(portalGable);
    portalGableGeo.dispose();

    // Flanking portal gothic colonnettes
    const colGeo = makeRoundedBox(0.18 * S, 1.92 * S, 0.20 * S, 0.04 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`spire_portal_col_${sgn > 0 ? 'l' : 'r'}`, colGeo, matBronze);
        col.position.set(sgn * 0.84 * S, baseBotY + 0.98 * S, portalZ + 0.16 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    // 512px Gothic Rose Window Decal mounted on upper front base face
    const matRoseDecal = makeCanvasDecal('mat_spire_rose_window', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx2d.fillStyle = '#1C242E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx2d.fill();

        const petals = 12;
        for (let i = 0; i < petals; i++) {
            const ang = (i / petals) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : pal.glass;
            ctx2d.beginPath();
            ctx2d.ellipse(rOut * 0.52, 0, rOut * 0.28, rOut * 0.11, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#2B3440';
            ctx2d.lineWidth = 8;
            ctx2d.stroke();
            ctx2d.restore();
        }

        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#1C242E';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const roseBezel = markNamedPart(makeMesh(
        'spire_rose_window_bezel',
        new THREE.CylinderGeometry(0.56 * S, 0.58 * S, 0.18 * S, 16),
        matDarkStone
    ));
    roseBezel.rotation.x = Math.PI * 0.5;
    roseBezel.position.set(0, baseBotY + 2.48 * S, L.baseD * 0.47 + 0.08 * S);
    animGroup.add(roseBezel);
    mountSurfaceDecal('spire_rose_window_decal', roseBezel, matRoseDecal, [0.98 * S, 0.98 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.015 * S,
        parent: animGroup
    });

    // Recessed Gothic Lancet Arches on Back (-Z) and Sides (±X)
    const lowerLancetGeo = makeRecessedPanel(1.06 * S, 1.88 * S, 0.26 * S, 0.14 * S, 0.14 * S, 0.03 * S);
    const lowerGlassGeo = makeRoundedBox(0.68 * S, 1.48 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const lancetY = baseBotY + 1.56 * S;
    const taperLower = 1 - 0.08 * ((lancetY - baseBotY) / L.baseH);
    const lowerDist = L.baseW * 0.5 * taperLower + 0.08 * S;
    for (const [tag, lx, lz, ry] of [
        ['back', 0, -lowerDist, Math.PI],
        ['left', lowerDist, 0, Math.PI * 0.5],
        ['right', -lowerDist, 0, -Math.PI * 0.5]
    ]) {
        const arch = makeMesh(`spire_base_lancet_${tag}`, lowerLancetGeo, matDarkStone);
        arch.position.set(lx, lancetY, lz);
        arch.rotation.y = ry;
        const glass = makeMesh(`spire_base_glass_${tag}`, lowerGlassGeo, matGlass, false);
        glass.position.set(lx + Math.sin(ry) * 0.03 * S, lancetY, lz + Math.cos(ry) * 0.03 * S);
        glass.rotation.y = ry;
        animGroup.add(arch, glass);
    }
    lowerLancetGeo.dispose();
    lowerGlassGeo.dispose();

    // 3. Asymmetric Gothic Stair-Turret Annex (+X / -Z flank for Hero Asymmetry)
    const turretX = L.baseW * 0.44;
    const turretZ = -L.baseD * 0.34;
    const turretH = L.baseH + L.belfryH * 0.45;
    const stairTurretGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.54 * S, 0.64 * S, turretH, 8)));
    const stairTurret = markNamedPart(makeMesh('spire_stair_turret', stairTurretGeo, matStone));
    stairTurret.position.set(turretX, baseBotY + turretH * 0.5, turretZ);
    animGroup.add(stairTurret);
    stairTurretGeo.dispose();

    const turretCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.68 * S, 1.35 * S, 8)));
    const stairTurretCap = makeMesh('spire_stair_turret_cap', turretCapGeo, matRoof);
    stairTurretCap.position.set(turretX, baseBotY + turretH + 0.64 * S, turretZ);
    animGroup.add(stairTurretCap);
    turretCapGeo.dispose();

    const turretSlit = makeMesh('spire_stair_turret_slit', makeRoundedBox(0.16 * S, 0.62 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
    turretSlit.position.set(turretX + 0.55 * S, baseBotY + turretH * 0.62, turretZ);
    animGroup.add(turretSlit);

    // 4. Upper Gothic Belfry Chamber
    const belfryBotY = baseTopY - 0.06 * S;
    const belfryBody = markNamedPart(makeMesh(
        'spire_belfry_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.belfryW, L.belfryH, L.belfryD, 0.12 * S, 2, 2.45, 0.90)),
        matStone
    ));
    belfryBody.position.set(0, belfryBotY + L.belfryH * 0.5, 0);
    animGroup.add(belfryBody);

    const belfryTopY = belfryBotY + L.belfryH;
    const belfryCornice = markNamedPart(makeMesh(
        'spire_belfry_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.belfryW * 0.90 + 0.34 * S, 0.28 * S, L.belfryD * 0.90 + 0.34 * S, 0.06 * S, 2, 2.5)),
        matDarkStone
    ));
    belfryCornice.position.set(0, belfryTopY - 0.08 * S, 0);
    animGroup.add(belfryCornice);

    // 4-Sided Belfry Lancet Openings + Bronze Mullions + Abyssal Lantern Glow
    const belfryWinGeo = makeRecessedPanel(1.18 * S, L.belfryH * 0.68, 0.26 * S, 0.14 * S, 0.15 * S, 0.03 * S);
    const belfryGlowGeo = makeRoundedBox(0.76 * S, L.belfryH * 0.52, 0.05 * S, 0.015 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.08 * S, L.belfryH * 0.56, 0.08 * S, 0.015 * S, 1, 2.5);
    const belfryWinY = belfryBotY + L.belfryH * 0.50;
    const belfryDist = L.belfryW * 0.47 + 0.07 * S;

    for (const [tag, bx, bz, ry] of [
        ['f', 0, belfryDist, 0],
        ['b', 0, -belfryDist, Math.PI],
        ['l', belfryDist, 0, Math.PI * 0.5],
        ['r', -belfryDist, 0, -Math.PI * 0.5]
    ]) {
        const bw = makeMesh(`spire_belfry_lancet_${tag}`, belfryWinGeo, matDarkStone);
        bw.position.set(bx, belfryWinY, bz);
        bw.rotation.y = ry;
        const bg = makeMesh(`spire_belfry_glow_${tag}`, belfryGlowGeo, matGlow, false);
        bg.position.set(bx + Math.sin(ry) * 0.02 * S, belfryWinY, bz + Math.cos(ry) * 0.02 * S);
        bg.rotation.y = ry;
        const mv = makeMesh(`spire_belfry_mullion_${tag}`, mullionVGeo, matBronze);
        mv.position.set(bx + Math.sin(ry) * 0.08 * S, belfryWinY, bz + Math.cos(ry) * 0.08 * S);
        mv.rotation.y = ry;
        animGroup.add(bw, bg, mv);
    }
    belfryWinGeo.dispose();
    belfryGlowGeo.dispose();
    mullionVGeo.dispose();

    // Suspended Bronze Belfry Bell on Front Arch (+Z)
    const bellPts = [
        [0, 0.0],
        [0.34 * S, 0.0],
        [0.36 * S, 0.08 * S],
        [0.24 * S, 0.24 * S],
        [0.19 * S, 0.48 * S],
        [0.11 * S, 0.58 * S],
        [0, 0.62 * S]
    ];
    const bellGeo = makeLatheProfile(bellPts, 14);
    const belfryBell = markNamedPart(makeMesh('spire_belfry_bell', bellGeo, matBronze));
    belfryBell.position.set(0, belfryWinY - 0.22 * S, belfryDist + 0.16 * S);
    belfryBell.rotation.z = 0.08;
    animGroup.add(belfryBell);
    bellGeo.dispose();
    makeStrutBetween(
        'spire_bell_yoke',
        [0, belfryWinY + 0.52 * S, belfryDist - 0.08 * S],
        [0, belfryWinY + 0.34 * S, belfryDist + 0.16 * S],
        0.045 * S,
        matBronze,
        { parent: animGroup, embed: 0.04 * S }
    );

    // 5. Flying Buttresses & Corner Pier Pinnacles (Structure Knob: buttressTier)
    const pierH = buttressTier >= 2 ? L.pierHighH : L.pierLowH;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierH, L.pierW, 0.08 * S, 2, 2.5, 0.84));
    const pinCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.pierW * 0.56, 1.05 * S, 4)));
    pinCapGeo.rotateY(Math.PI * 0.25);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.pierOffset;
            const pz = sz * L.pierOffset;

            const pier = makeMesh(`spire_buttress_pier_${tag}`, pierGeo, matDarkStone);
            pier.position.set(px, baseBotY + pierH * 0.5, pz);
            animGroup.add(pier);

            const cap = makeMesh(`spire_buttress_pinnacle_${tag}`, pinCapGeo, matRoof);
            cap.position.set(px, baseBotY + pierH + 0.48 * S, pz);
            // Subtle ruined tilt on back-right pinnacle for gothic storytelling
            if (sx < 0 && sz < 0) {
                cap.rotation.z = 0.09;
                cap.rotation.x = -0.06;
            }
            animGroup.add(cap);

            // Tier 1 Lower Flying Buttress Arch
            makeStrutBetween(
                `spire_flying_arch_t1_${tag}`,
                [px, baseBotY + L.pierLowH * 0.78, pz],
                [sx * (L.baseW * 0.42), baseBotY + L.baseH * 0.84, sz * (L.baseD * 0.42)],
                [0.18 * S, 0.15 * S],
                matStone,
                { parent: animGroup, embed: 0.14 * S }
            );

            // Tier 2 Upper Flying Buttress Arch (when buttressTier >= 2)
            if (buttressTier >= 2) {
                makeStrutBetween(
                    `spire_flying_arch_t2_${tag}`,
                    [px, baseBotY + pierH * 0.82, pz],
                    [sx * (L.belfryW * 0.42), belfryBotY + L.belfryH * 0.76, sz * (L.belfryD * 0.42)],
                    [0.15 * S, 0.12 * S],
                    matStone,
                    { parent: animGroup, embed: 0.14 * S }
                );
            }
        }
    }
    pierGeo.dispose();
    pinCapGeo.dispose();

    // 6. Octagonal Lantern Drum & Tall Faceted Gothic Spire
    const octBotY = belfryTopY - 0.06 * S;
    const octDrumGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rOctDrum * 0.90, L.rOctDrum, L.octH, 8)));
    const octDrum = markNamedPart(makeMesh('spire_octagonal_drum', octDrumGeo, matStone));
    octDrum.position.set(0, octBotY + L.octH * 0.5, 0);
    animGroup.add(octDrum);
    octDrumGeo.dispose();

    const drumCollarGeo = makeFaceted(new THREE.CylinderGeometry(L.rOctDrum * 1.04, L.rOctDrum * 1.08, 0.22 * S, 8));
    const drumCollar = makeMesh('spire_drum_collar', drumCollarGeo, matBronze);
    drumCollar.position.set(0, octBotY + L.octH - 0.08 * S, 0);
    animGroup.add(drumCollar);
    drumCollarGeo.dispose();

    const spireBotY = octBotY + L.octH - 0.08 * S;
    const spireConeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSpireBase, L.spireH, 8)));
    const spireCone = markNamedPart(makeMesh('spire_main_cone', spireConeGeo, matRoof));
    spireCone.position.set(0, spireBotY + L.spireH * 0.5, 0);
    animGroup.add(spireCone);
    spireConeGeo.dispose();

    // 4 Cardinal Gothic Lucarne Dormers at Spire Base
    const dormerGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.42 * S, 0.05 * S, 1, 2.5);
    const dormerCapGeo = makeFaceted(new THREE.ConeGeometry(0.36 * S, 0.62 * S, 4));
    dormerCapGeo.rotateY(Math.PI * 0.25);
    for (const [tag, dx, dz, ry] of [
        ['f', 0, L.rSpireBase * 0.86, 0],
        ['b', 0, -L.rSpireBase * 0.86, Math.PI],
        ['l', L.rSpireBase * 0.86, 0, Math.PI * 0.5],
        ['r', -L.rSpireBase * 0.86, 0, -Math.PI * 0.5]
    ]) {
        const dorm = makeMesh(`spire_lucarne_${tag}`, dormerGeo, matDarkStone);
        dorm.position.set(dx, spireBotY + 0.44 * S, dz);
        dorm.rotation.y = ry;
        const dCap = makeMesh(`spire_lucarne_cap_${tag}`, dormerCapGeo, matBronze);
        dCap.position.set(dx, spireBotY + 1.18 * S, dz);
        animGroup.add(dorm, dCap);
    }
    dormerGeo.dispose();
    dormerCapGeo.dispose();

    // Helical Corroded Bronze & Sea-Vine Band Hugging the Tapered Spire
    const helixGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpireBase * (1 - 0.86 * t) + 0.045 * S,
        spireBotY + 0.35 * S,
        spireBotY + L.spireH * 0.86,
        { turns: 2.0, samples: 30, thickness: 0.08 * S, width: 0.18 * S, embed: 0.025 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('spire_helical_band', helixGeo, matBronze)));
    helixGeo.dispose();

    // Spire Apex Finial & Abyssal Beacon
    const apexY = spireBotY + L.spireH - 0.06 * S;
    const finialPts = [
        [0, 0],
        [0.20 * S, 0.04 * S],
        [0.14 * S, 0.22 * S],
        [0.24 * S, 0.38 * S],
        [0.10 * S, 0.54 * S],
        [0.06 * S, L.finialH],
        [0, L.finialH + 0.04 * S]
    ];
    const finialGeo = makeLatheProfile(finialPts, 10);
    const finial = markNamedPart(makeMesh('spire_apex_finial', finialGeo, matBronze));
    finial.position.set(0, apexY, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const crossArm = makeMesh('spire_finial_crossbar', makeRoundedBox(0.68 * S, 0.11 * S, 0.11 * S, 0.025 * S, 1, 2.5), matBronze);
    crossArm.position.set(0, apexY + L.finialH * 0.64, 0);
    animGroup.add(crossArm);

    const apexBeacon = makeMesh('spire_apex_beacon', new THREE.OctahedronGeometry(0.22 * S, 0), matGlow, false);
    apexBeacon.position.set(0, apexY + L.finialH + 0.24 * S, 0);
    animGroup.add(apexBeacon);

    // 7. Sunken Reef, Coral Outcrops, Kelp Ribbons & Fallen Bell (Structure Knob: hasSunkenReef)
    if (hasSunkenReef) {
        const coralGeo1 = makeImplicitBlob([
            { op: 'add', pos: [0, 0.35 * S, 0], r: 0.62 * S },
            { op: 'add', a: [-0.25 * S, 0.20 * S, 0.15 * S], b: [-0.45 * S, 1.15 * S, 0.28 * S], r: [0.34 * S, 0.20 * S] },
            { op: 'add', a: [0.22 * S, 0.22 * S, -0.10 * S], b: [0.42 * S, 0.92 * S, -0.22 * S], r: [0.30 * S, 0.18 * S] },
            { op: 'sub', pos: [-0.08 * S, 0.65 * S, 0.35 * S], r: 0.24 * S }
        ], { resolution: 14, blend: 0.16, noiseAmp: 0.025, seed: 41 });
        const coralClusterL = markNamedPart(makeMesh('spire_sunken_reef_l', coralGeo1, matCoral));
        placeOnPlinth(coralClusterL, plinth, { xRatio: 0.72, zRatio: 0.68, margin: 0.28 * S, embed: 0.08 * S });
        animGroup.add(coralClusterL);
        coralGeo1.dispose();

        const coralGeo2 = makeImplicitBlob([
            { op: 'add', pos: [0, 0.28 * S, 0], r: 0.52 * S },
            { op: 'add', a: [0.10 * S, 0.18 * S, 0.08 * S], b: [-0.28 * S, 0.88 * S, -0.18 * S], r: [0.28 * S, 0.16 * S] },
            { op: 'sub', pos: [0.16 * S, 0.45 * S, 0.25 * S], r: 0.20 * S }
        ], { resolution: 13, blend: 0.15, noiseAmp: 0.025, seed: 73 });
        const coralClusterR = makeMesh('spire_sunken_reef_r', coralGeo2, matCoral);
        placeOnPlinth(coralClusterR, plinth, { xRatio: -0.74, zRatio: -0.66, margin: 0.28 * S, embed: 0.08 * S });
        animGroup.add(coralClusterR);
        coralGeo2.dispose();

        // Swaying Kelp Fronds rooted inside the seabed plinth
        const kelpSpecs = [
            { tag: '1', x: 2.05 * S, z: 1.85 * S, h: 2.35 * S, leanX: 0.32 * S, leanZ: -0.22 * S },
            { tag: '2', x: -2.18 * S, z: 1.55 * S, h: 1.95 * S, leanX: -0.28 * S, leanZ: 0.18 * S },
            { tag: '3', x: -1.95 * S, z: -1.95 * S, h: 2.55 * S, leanX: 0.24 * S, leanZ: 0.30 * S }
        ];
        for (const k of kelpSpecs) {
            const kPts = [
                [k.x, plinthTopY - 0.06 * S, k.z],
                [k.x + k.leanX * 0.45, plinthTopY + k.h * 0.35, k.z + k.leanZ * 0.45],
                [k.x - k.leanX * 0.25, plinthTopY + k.h * 0.72, k.z + k.leanZ * 0.85],
                [k.x + k.leanX * 0.75, plinthTopY + k.h, k.z - k.leanZ * 0.20]
            ];
            const kGeo = makeTaperedTube(kPts, [0.11 * S, 0.09 * S, 0.06 * S, 0.015 * S], 12, 6, {
                profile: 'ribbon',
                aspect: 0.32,
                normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`spire_kelp_frond_${k.tag}`, kGeo, matCoral));
            kGeo.dispose();
        }

        // Fallen Ruined Stone Fragment on Front-Right Plinth (-X, +Z)
        const ruinSlab = makeMesh(
            'spire_fallen_arch_ruin',
            makeRoundedBox(0.95 * S, 0.42 * S, 0.58 * S, 0.06 * S, 2, 2.4),
            matDarkStone
        );
        placeOnPlinth(ruinSlab, plinth, { xRatio: -0.66, zRatio: 0.72, margin: 0.24 * S, embed: 0.08 * S });
        ruinSlab.rotation.set(0.12, 0.42 + (rand() - 0.5) * 0.1, -0.18);
        animGroup.add(ruinSlab);
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.baseD * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, apexY + L.finialH + 0.52 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthSub, plinth, baseTower], {
        name: 'col_spire_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_spire_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, belfryBotY + (L.belfryH + L.octH + L.spireH) * 0.5, 0],
        halfExtents: [L.belfryW * 0.52, (L.belfryH + L.octH + L.spireH) * 0.5, L.belfryD * 0.52],
        layer: 'architecture'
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