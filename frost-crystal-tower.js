// Asset: frost_crystal_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'frost_crystal_tower',
    name: 'Frost Crystal Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_crystal', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tower', 'frost', 'crystal', 'ice', 'turret', 'tower_defense', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_slate', options: ['glacier_slate', 'aurora_amethyst', 'nordic_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.4 },
        crystalTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFrostLanternAndConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Sentinel',
            values: { colorway: 'glacier_slate', accentColor: '', towerHeight: 4.8, crystalTier: 2, hasFrostLanternAndConduit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Frost Spire',
            values: { colorway: 'glacier_slate', accentColor: '', towerHeight: 3.8, crystalTier: 1, hasFrostLanternAndConduit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Spire',
            values: { colorway: 'nordic_ivory', accentColor: '', towerHeight: 6.0, crystalTier: 3, hasFrostLanternAndConduit: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Night Beacon',
            values: { colorway: 'aurora_amethyst', accentColor: '#00E5FF', towerHeight: 4.8, crystalTier: 3, hasFrostLanternAndConduit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Ice Obelisk',
            values: { colorway: 'nordic_ivory', accentColor: '#48D1FF', towerHeight: 5.2, crystalTier: 1, hasFrostLanternAndConduit: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_lightning_spire', 'flame_mortar_bastion', 'glacial_rune_obelisk', 'frozen_watch_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_slate', 'aurora_amethyst', 'nordic_ivory'], 'glacier_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 6.0, 4.8);
    const crystalTier = clampInt(options.crystalTier, 1, 3, 2);
    const hasFrostLanternAndConduit = options.hasFrostLanternAndConduit !== undefined ? Boolean(options.hasFrostLanternAndConduit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, crystalTier, hasFrostLanternAndConduit, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        glacier_slate: {
            stone: '#6D7B8E', stoneDark: '#475262', snow: '#EEF5FB',
            brass: '#C9A254', iron: '#3A4350', ice: '#67D3F8',
            iceTrim: '#B9E6FA', glow: '#00E5FF'
        },
        aurora_amethyst: {
            stone: '#5E617C', stoneDark: '#3E4158', snow: '#EBF0FA',
            brass: '#D2A862', iron: '#36384A', ice: '#8C9BFF',
            iceTrim: '#C7CEFF', glow: '#66F0FF'
        },
        nordic_ivory: {
            stone: '#8B97A5', stoneDark: '#5B6775', snow: '#F4F9FD',
            brass: '#D4A84E', iron: '#434C58', ice: '#5ECBF5',
            iceTrim: '#C9EEFC', glow: '#38E0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftHVal = (towerHeight - 2.15) * S;
    const plinthHVal = 0.28 * S;
    const collarHVal = 0.24 * S;
    const shaftBotYVal = plinthHVal + collarHVal - 0.03 * S;
    const shaftTopYVal = shaftBotYVal + shaftHVal;
    const corbelHVal = 0.34 * S;
    const deckHVal = 0.16 * S;
    const yawPivotYVal = shaftTopYVal + corbelHVal + deckHVal - 0.02 * S;

    const L = strictLayout({
        S,
        towerHeight: towerHeight * S,
        crystalTier,
        rPlinth: 1.68 * S,
        plinthH: plinthHVal,
        rCollar: 1.38 * S,
        collarH: collarHVal,
        shaftW: 1.62 * S,
        shaftH: shaftHVal,
        shaftTaper: 0.84,
        shaftBotY: shaftBotYVal,
        shaftTopY: shaftTopYVal,
        corbelH: corbelHVal,
        rCorbelTop: 1.18 * S,
        deckH: deckHVal,
        rDeck: 1.04 * S,
        yawPivotY: yawPivotYVal,
        rSlew: 0.72 * S,
        rCrystal: 0.34 * S,
        crystalH: (1.02 + crystalTier * 0.10) * S,
        rOrbit: (0.64 + crystalTier * 0.05) * S,
        rEmitter: 0.14 * S,
        emitterLen: 0.56 * S
    });

    const matStone = makeMat('mat_frost_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_frost_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_frost_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.82, metalness: 0.01, aoMode: 'cool'
    });
    const matBrass = makeMat('mat_frost_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matIron = makeMat('mat_frost_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matIceTrim = makeMat('mat_frost_ice_trim', 'secondary_trim', {
        color: pal.iceTrim, roughness: 0.36, metalness: 0.08, aoMode: 'cool'
    });
    const matIceCrystal = makeMat('mat_frost_crystal', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.16,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'cool',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_frost_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.18] });

    const runeDecalMat = makeCanvasDecal('mat_frost_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.iceTrim, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.022);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.28;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frost_stone) matByName.mat_frost_stone.color.set(p.stone);
        if (matByName.mat_frost_stone_dark) matByName.mat_frost_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_frost_snow) matByName.mat_frost_snow.color.set(p.snow);
        if (matByName.mat_frost_brass) matByName.mat_frost_brass.color.set(p.brass);
        if (matByName.mat_frost_iron) matByName.mat_frost_iron.color.set(p.iron);
        if (matByName.mat_frost_ice_trim) matByName.mat_frost_ice_trim.color.set(p.iceTrim);
        if (matByName.mat_frost_crystal) {
            matByName.mat_frost_crystal.color.set(p.ice);
            setDayEmissive(matByName.mat_frost_crystal, g, 0.14);
            setNightEmissive(matByName.mat_frost_crystal, g, 0.55);
        }
        if (matByName.mat_frost_core_glow) {
            matByName.mat_frost_core_glow.color.set(g);
            setDayEmissive(matByName.mat_frost_core_glow, g, 0.28);
            setNightEmissive(matByName.mat_frost_core_glow, g, 1.50);
        }
        if (matByName.mat_frost_rune_decal) {
            setDayEmissive(matByName.mat_frost_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_frost_rune_decal, g, 0.85);
        }
    });

    // 1. Stepped Octagonal Stone Plinth & Grounding
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthBase = markNamedPart(makeMesh('tower_plinth_base', plinthBaseGeo, matStoneDark));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar, L.collarH * 0.76],
        [L.rCollar * 0.92, L.collarH],
        [0, L.collarH]
    ], 8));
    const plinthCollar = markNamedPart(makeMesh('tower_plinth_collar', plinthCollarGeo, matStone));
    plinthCollar.position.set(0, L.plinthH - 0.015 * S, 0);
    plinthCollar.rotation.y = Math.PI / 8;
    animGroup.add(plinthCollar);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.88));
    const bollardCapGeo = makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    const rBollard = L.rPlinth * 0.76;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * rBollard;
        const bz = Math.sin(ang) * rBollard;
        const bol = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matStoneDark);
        bol.position.set(bx, L.plinthH + 0.18 * S, bz);
        bol.rotation.y = ang;
        const cap = makeMesh(`plinth_bollard_cap_${i + 1}`, bollardCapGeo, matBrass);
        cap.position.set(bx, L.plinthH + 0.40 * S, bz);
        cap.rotation.y = ang;
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    const snowDriftGeoA = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.46, scaleZ: 1.12, seed: 11 });
    const snowDriftA = makeMesh('plinth_snow_drift_1', snowDriftGeoA, matSnow);
    snowDriftA.position.set(-0.78 * S, L.plinthH + 0.08 * S, 0.72 * S);
    snowDriftA.rotation.y = 0.4;
    const snowDriftGeoB = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.44, scaleZ: 1.05, seed: 29 });
    const snowDriftB = makeMesh('plinth_snow_drift_2', snowDriftGeoB, matSnow);
    snowDriftB.position.set(0.84 * S, L.plinthH + 0.07 * S, -0.68 * S);
    snowDriftB.rotation.y = -0.6;
    animGroup.add(snowDriftA, snowDriftB);

    // 2. Tapered Fortified Tower Shaft & Buttresses
    const shaftMesh = markNamedPart(makeMesh(
        'tower_shaft_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.14 * S, 2, 2.45, L.shaftTaper)),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const evalShaftHalfAtY = (y) => {
        const u = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
        return (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * u);
    };

    // 4 Sloped Corner Buttresses
    const buttressH = L.shaftH * 0.72;
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.42 * S, 0],
        [0.34 * S, buttressH * 0.35],
        [0.16 * S, buttressH],
        [0, buttressH]
    ], 0.28 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rBase = L.shaftW * 0.52;
        const buttress = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matStoneDark);
        buttress.position.set(Math.cos(ang) * rBase, L.shaftBotY - 0.02 * S, Math.sin(ang) * rBase);
        buttress.rotation.y = -ang;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // Brass Tension Bands around Shaft
    for (const [idx, uBand] of [[1, 0.32], [2, 0.76]]) {
        const yBand = L.shaftBotY + L.shaftH * uBand;
        const wBand = evalShaftHalfAtY(yBand) * 2 + 0.07 * S;
        const bandMesh = makeMesh(`tower_brass_band_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(wBand, 0.11 * S, wBand, 0.03 * S, 2, 2.5)), matBrass);
        bandMesh.position.set(0, yBand, 0);
        animGroup.add(bandMesh);
    }

    // Front Recessed Rune Hatch (strictly proud of tapered wall surface)
    const hatchH = 0.92 * S;
    const hatchW = 0.68 * S;
    const hatchD = 0.22 * S;
    const hatchBotY = L.shaftBotY + 0.12 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const zWallAtHatchBot = evalShaftHalfAtY(hatchBotY);
    const frontHatch = markNamedPart(makeMesh(
        'tower_front_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, 0.12 * S, 0.018 * S),
        matStoneDark
    ));
    frontHatch.position.set(0, hatchCenterY, zWallAtHatchBot + hatchD * 0.5 - 0.015 * S);
    animGroup.add(frontHatch);

    mountSurfaceDecal('tower_rune_plaque', frontHatch, runeDecalMat, [0.46 * S, 0.46 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const hatchLint = makeMesh('tower_hatch_lintel', makeRoundedBox(hatchW + 0.14 * S, 0.11 * S, 0.24 * S, 0.025 * S, 2, 2.5), matIceTrim);
    hatchLint.position.set(0, hatchBotY + hatchH + 0.04 * S, evalShaftHalfAtY(hatchBotY + hatchH) + 0.09 * S);
    animGroup.add(hatchLint);

    // Back & Side Recessed Frost Arrow-Slit Windows (4-View Detail)
    const slitH = 0.68 * S;
    const slitW = 0.30 * S;
    const slitD = 0.16 * S;
    const slitY = L.shaftBotY + L.shaftH * 0.56;
    const wallHalfAtSlit = evalShaftHalfAtY(slitY - slitH * 0.5);
    const slitFrameGeo = makeRecessedPanel(slitW, slitH, slitD, 0.055 * S, 0.09 * S, 0.014 * S);
    const slitCoreGeo = makeRoundedBox(0.10 * S, 0.48 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (const [tag, dirX, dirZ, ry] of [
        ['b', 0, -1, Math.PI],
        ['l', 1, 0, Math.PI * 0.5],
        ['r', -1, 0, -Math.PI * 0.5]
    ]) {
        const dist = wallHalfAtSlit + slitD * 0.5 - 0.02 * S;
        const sf = makeMesh(`tower_slit_frame_${tag}`, slitFrameGeo, matStoneDark);
        sf.position.set(dirX * dist, slitY, dirZ * dist);
        sf.rotation.y = ry;
        const sc = makeMesh(`tower_slit_glow_${tag}`, slitCoreGeo, matCoreGlow, false);
        sc.position.set(dirX * (dist + 0.01 * S), slitY, dirZ * (dist + 0.01 * S));
        sc.rotation.y = ry;
        animGroup.add(sf, sc);
    }
    slitFrameGeo.dispose();
    slitCoreGeo.dispose();

    // 3. Flared Upper Corbel, Parapet & Icicles (Strictly below yawPivotY)
    const corbelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.shaftW * L.shaftTaper * 0.54, 0],
        [L.rCorbelTop * 0.86, L.corbelH * 0.45],
        [L.rCorbelTop, L.corbelH],
        [0, L.corbelH]
    ], 8));
    const corbelMesh = markNamedPart(makeMesh('tower_crown_corbel', corbelGeo, matStoneDark));
    corbelMesh.position.set(0, L.shaftTopY - 0.04 * S, 0);
    corbelMesh.rotation.y = Math.PI / 8;
    animGroup.add(corbelMesh);

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, L.deckH * 0.78],
        [L.rDeck * 0.94, L.deckH],
        [0, L.deckH]
    ], 8));
    const deckMesh = markNamedPart(makeMesh('tower_crown_deck', deckGeo, matStone));
    deckMesh.position.set(0, L.shaftTopY + L.corbelH - 0.05 * S, 0);
    deckMesh.rotation.y = Math.PI / 8;
    animGroup.add(deckMesh);

    const slewRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSlew, 0],
        [L.rSlew, 0.09 * S],
        [L.rSlew * 0.88, 0.12 * S],
        [0, 0.12 * S]
    ], 16));
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matBrass);
    slewRing.position.set(0, L.yawPivotY - 0.08 * S, 0);
    animGroup.add(slewRing);

    // 4 Corner Parapet Merlons with Snow Caps (top <= yawPivotY - 0.05 * S for 360° turret clearance)
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.4));
    const merlonSnowGeo = makeRoundedBox(0.45 * S, 0.07 * S, 0.23 * S, 0.025 * S, 2, 2.3);
    const rMerlon = L.rCorbelTop * 0.86;
    const merlonY = L.yawPivotY - 0.18 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const mx = Math.cos(ang) * rMerlon;
        const mz = Math.sin(ang) * rMerlon;
        const merlon = makeMesh(`parapet_merlon_${i + 1}`, merlonGeo, matStone);
        merlon.position.set(mx, merlonY, mz);
        merlon.rotation.y = -ang + Math.PI * 0.5;
        const msnow = makeMesh(`parapet_snow_${i + 1}`, merlonSnowGeo, matSnow);
        msnow.position.set(mx, merlonY + 0.11 * S, mz);
        msnow.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(merlon, msnow);
    }
    merlonGeo.dispose();
    merlonSnowGeo.dispose();

    // Hanging Icicle Clusters under Corbel Overhang
    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.015 * S, 0.05 * S],
        [0.065 * S, 0.34 * S],
        [0.08 * S, 0.42 * S],
        [0, 0.42 * S]
    ], 5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const rIc = L.rCorbelTop * 0.84;
        const icLenScale = 0.72 + rand() * 0.52;
        const ic = makeMesh(`corbel_icicle_${i + 1}`, icicleGeo, matIceTrim);
        ic.position.set(Math.cos(ang) * rIc, L.shaftTopY + L.corbelH * 0.35 - 0.36 * S * icLenScale, Math.sin(ang) * rIc);
        ic.scale.set(0.85 + rand() * 0.3, icLenScale, 0.85 + rand() * 0.3);
        ic.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
        animGroup.add(ic);
    }
    icicleGeo.dispose();

    // 4. Hero Asymmetric Attachments (Strictly below yawPivotY & clamped inside plinth)
    if (hasFrostLanternAndConduit) {
        // Left-front Frost Lantern Post on Plinth
        const lpX = 0.96 * S;
        const lpZ = 0.78 * S;
        const lpBotY = L.plinthH - 0.02 * S;
        const lpTopY = lpBotY + 1.52 * S;
        makeStrutBetween('frost_lantern_post', [lpX, lpBotY, lpZ], [lpX, lpTopY, lpZ], [0.055 * S, 0.042 * S], matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('frost_lantern_arm', [lpX, lpTopY - 0.04 * S, lpZ], [lpX + 0.24 * S, lpTopY + 0.02 * S, lpZ + 0.18 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('frost_lantern_chain', [lpX + 0.22 * S, lpTopY + 0.01 * S, lpZ + 0.16 * S], [lpX + 0.22 * S, lpTopY - 0.18 * S, lpZ + 0.16 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lantCap = makeMesh('frost_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.09 * S, 0.09 * S], [0, 0.11 * S]], 6), matBrass);
        lantCap.position.set(lpX + 0.22 * S, lpTopY - 0.24 * S, lpZ + 0.16 * S);
        const lantCore = makeMesh('frost_lantern_core', makeFaceted(makeLatheProfile([[0, 0], [0.09 * S, 0.04 * S], [0.10 * S, 0.19 * S], [0, 0.22 * S]], 6)), matCoreGlow, false);
        lantCore.position.set(lpX + 0.22 * S, lpTopY - 0.44 * S, lpZ + 0.16 * S);
        animGroup.add(lantCap, lantCore);

        // Right-rear Cryo-Condenser Box & Conduit Pipe
        const boxY = L.shaftBotY + L.shaftH * 0.26;
        const boxHalfX = evalShaftHalfAtY(boxY);
        const condBox = markNamedPart(makeMesh('cryo_condenser_box', makeRecessedPanel(0.24 * S, 0.66 * S, 0.48 * S, 0.05 * S, 0.08 * S, 0.015 * S, { upAxis: '-x' }), matIron));
        condBox.position.set(-(boxHalfX + 0.10 * S), boxY, -0.18 * S);
        animGroup.add(condBox);

        const pipeTopY = Math.min(L.shaftBotY + L.shaftH * 0.76, L.yawPivotY - 0.55 * S);
        const pipeGeo = makeTaperedTube([
            [-(boxHalfX + 0.12 * S), boxY + 0.28 * S, -0.18 * S],
            [-(boxHalfX + 0.24 * S), boxY + 0.52 * S, -0.18 * S],
            [-(evalShaftHalfAtY(pipeTopY) + 0.16 * S), pipeTopY - 0.12 * S, -0.18 * S],
            [-(evalShaftHalfAtY(pipeTopY) - 0.04 * S), pipeTopY, -0.18 * S]
        ], 0.048 * S, 12, 8);
        const pipeMesh = makeMesh('cryo_conduit_pipe', pipeGeo, matBrass);
        animGroup.add(pipeMesh);

        // Right-front Natural Frost Crystal Outcrop on Plinth
        const outcropGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.12 * S, 0.42 * S],
            [0.05 * S, 0.64 * S],
            [0, 0.72 * S]
        ], 6)));
        for (const [ci, ox, oz, sc, rx, rz] of [
            [1, -0.88 * S, 0.68 * S, 1.0, 0.22, 0.24],
            [2, -1.04 * S, 0.52 * S, 0.74, -0.12, 0.38],
            [3, -0.74 * S, 0.86 * S, 0.62, 0.34, 0.10]
        ]) {
            const cr = makeMesh(`plinth_crystal_outcrop_${ci}`, outcropGeo, matIceCrystal);
            cr.position.set(ox, L.plinthH - 0.03 * S, oz);
            cr.scale.set(sc, sc, sc);
            cr.rotation.set(rx, ci * 1.1, rz);
            animGroup.add(cr);
        }
        outcropGeo.dispose();
    }

    // 5. Rotary Mechanism Turret & Levitating Frost Crystal Spire
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSlew * 0.92, 0],
        [L.rSlew * 0.84, 0.16 * S],
        [L.rSlew * 0.68, 0.24 * S],
        [0, 0.24 * S]
    ], 8));
    const turretHub = markNamedPart(makeMesh('turret_crown_hub', turretHubGeo, matStoneDark));
    turretHub.position.set(0, -0.02 * S, 0);
    turretYaw.add(turretHub);

    // Arcane Containment Prongs around the Central Crystal
    const prongCount = L.crystalTier === 1 ? 3 : 4;
    for (let i = 0; i < prongCount; i++) {
        const ang = (i / prongCount) * Math.PI * 2 + Math.PI * 0.25;
        const cA = Math.cos(ang), sA = Math.sin(ang);
        const prongPts = [
            [cA * 0.42 * S, 0.08 * S, sA * 0.42 * S],
            [cA * 0.68 * S, 0.42 * S, sA * 0.68 * S],
            [cA * 0.64 * S, 0.92 * S, sA * 0.64 * S],
            [cA * 0.46 * S, 1.24 * S, sA * 0.46 * S]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.085 * S, 0.068 * S, 0.052 * S, 0.028 * S], 12, 6, { profile: 'rect' });
        const prongMesh = makeMesh(`containment_prong_${i + 1}`, prongGeo, matBrass);
        turretYaw.add(prongMesh);

        const tipGem = makeMesh(`prong_tip_gem_${i + 1}`, makeFaceted(makeLatheProfile([[0, 0], [0.045 * S, 0.05 * S], [0, 0.14 * S]], 5)), matCoreGlow, false);
        tipGem.position.set(cA * 0.46 * S, 1.20 * S, sA * 0.46 * S);
        turretYaw.add(tipGem);
    }

    // Forward Frost Projector Emitter (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.24 * S, 0.44 * S], {
        role: 'turret_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 12] }
    }));

    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.26 * S, 0.24 * S, 0.02 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const trun = makeMesh(`emitter_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matIron);
        trun.position.set(sgn * 0.20 * S, 0.20 * S, 0.42 * S);
        turretYaw.add(trun);
    }
    trunnionGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'turret_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.14 * S, 0] }
    }));

    const emitterBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rEmitter * 1.15, 0],
        [L.rEmitter * 1.15, L.emitterLen * 0.36],
        [L.rEmitter * 0.92, L.emitterLen * 0.72],
        [L.rEmitter * 1.08, L.emitterLen * 0.92],
        [L.rEmitter * 0.74, L.emitterLen],
        [0, L.emitterLen]
    ], 10));
    const emitterBarrel = markNamedPart(makeMesh('frost_emitter_housing', emitterBarrelGeo, matIron));
    emitterBarrel.rotation.x = Math.PI * 0.5;
    emitterBarrel.position.set(0, 0, -0.06 * S);
    recoilPivot.add(emitterBarrel);

    const emitterCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rEmitter * 1.24, 0],
        [L.rEmitter * 1.24, 0.09 * S],
        [0, 0.09 * S]
    ], 10);
    const emitterCollar = makeMesh('frost_emitter_collar', emitterCollarGeo, matBrass);
    emitterCollar.rotation.x = Math.PI * 0.5;
    emitterCollar.position.set(0, 0, L.emitterLen * 0.42);
    recoilPivot.add(emitterCollar);

    const emitterLensGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rEmitter * 0.70, 0],
        [L.rEmitter * 0.56, 0.09 * S],
        [0, 0.13 * S]
    ], 6));
    const emitterLens = makeMesh('frost_emitter_lens', emitterLensGeo, matCoreGlow, false);
    emitterLens.rotation.x = Math.PI * 0.5;
    emitterLens.position.set(0, 0, L.emitterLen - 0.07 * S);
    recoilPivot.add(emitterLens);

    // Levitating Spinning Frost Crystal Rotor & Energy Core
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.96 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.7 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y' }
    }));

    const halfCH = L.crystalH * 0.5;
    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfCH],
        [L.rCrystal * 0.74, -halfCH * 0.42],
        [L.rCrystal, 0],
        [L.rCrystal * 0.80, halfCH * 0.46],
        [0, halfCH]
    ], 6)));
    const heroCrystal = markNamedPart(makeMesh('hero_frost_crystal', heroCrystalGeo, matIceCrystal));
    heroCrystal.userData.allowFloat = true;
    corePivot.add(heroCrystal);

    const coreBeltGeo = makeFaceted(makeLatheProfile([
        [0, -0.09 * S],
        [L.rCrystal * 1.07, -0.05 * S],
        [L.rCrystal * 1.07, 0.05 * S],
        [0, 0.09 * S]
    ], 6));
    const coreBelt = makeMesh('hero_crystal_rune_belt', coreBeltGeo, matCoreGlow, false);
    coreBelt.userData.allowFloat = true;
    corePivot.add(coreBelt);

    // Orbiting Frost Shards (scaled by crystalTier)
    const shardCount = L.crystalTier === 1 ? 2 : (L.crystalTier === 2 ? 4 : 6);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.18 * S],
        [0.085 * S, -0.03 * S],
        [0.075 * S, 0.08 * S],
        [0, 0.22 * S]
    ], 5)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`orbit_frost_shard_${i + 1}`, shardGeo, matIceCrystal);
        sh.position.set(Math.cos(ang) * L.rOrbit, (i % 2 === 0 ? 0.06 : -0.06) * S, Math.sin(ang) * L.rOrbit);
        sh.rotation.set(0.24 * Math.sin(ang), -ang, -0.24 * Math.cos(ang));
        sh.userData.allowFloat = true;
        rotorPivot.add(sh);
    }
    shardGeo.dispose();

    // Tier 2+ Astrolabe Cryo-Ring
    if (L.crystalTier >= 2) {
        const ringPts = [];
        const rRing = L.rOrbit * 0.92;
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.032 * S, 24, 6, { closed: true, profile: 'rect' });
        const cryoRing = markNamedPart(makeMesh('cryo_astrolabe_ring', ringGeo, matBrass));
        cryoRing.rotation.set(0.26, 0, 0.14);
        cryoRing.userData.allowFloat = true;
        rotorPivot.add(cryoRing);
    }

    // Tier 3 Upper Canted Halo & Crown Crystal Spires
    if (L.crystalTier >= 3) {
        const haloPts = [];
        const rHalo = L.rCrystal * 1.65;
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHalo, 0.36 * S, Math.sin(a) * rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.024 * S, 20, 6, { closed: true });
        const haloMesh = makeMesh('cryo_upper_halo', haloGeo, matIceTrim);
        haloMesh.rotation.set(-0.22, 0, -0.18);
        haloMesh.userData.allowFloat = true;
        rotorPivot.add(haloMesh);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, 1.72 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.emitterLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBase, plinthCollar], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, corbelMesh, deckMesh], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretHub, heroCrystal], { name: 'col_tower_crystal', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });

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