// Asset: wisdom_rune_shrine | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi elven wisdom rune shrine with stepped stone plinth, carved back stele,
// levitating faceted rune crystal core, flared sanctuary canopy or twin obelisks, and asymmetric lantern/scroll accents.

export const meta = {
    id: 'wisdom_rune_shrine',
    name: 'Wisdom Rune Shrine',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_glow', 'energy_core', 'equippable_sockets'],
    sceneTags: ['shrine', 'rune', 'wisdom', 'elven', 'fantasy', 'altar', 'sanctuary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_azure', options: ['moonstone_azure', 'gilded_sanctum', 'moss_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shrineWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        pillarStyle: { type: 'select', group: 'structure', default: 'arch_canopy', options: ['arch_canopy', 'open_obelisks'] },
        hasLanternAndScrolls: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonstone Canopy Shrine',
            values: { colorway: 'moonstone_azure', accentColor: '', shrineWidth: 3.6, pillarStyle: 'arch_canopy', hasLanternAndScrolls: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Moss Obelisks',
            values: { colorway: 'moss_emerald', accentColor: '', shrineWidth: 3.0, pillarStyle: 'open_obelisks', hasLanternAndScrolls: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gilded Sanctum',
            values: { colorway: 'gilded_sanctum', accentColor: '', shrineWidth: 4.2, pillarStyle: 'arch_canopy', hasLanternAndScrolls: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Rune Awakening',
            values: { colorway: 'moonstone_azure', accentColor: '#00E5FF', shrineWidth: 3.9, pillarStyle: 'arch_canopy', hasLanternAndScrolls: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Obelisk Sanctuary',
            values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', shrineWidth: 3.6, pillarStyle: 'open_obelisks', hasLanternAndScrolls: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_mana_fountain', 'ancient_rune_waystone', 'arcana_scroll_pedestal', 'sanctuary_spirit_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_azure', 'gilded_sanctum', 'moss_emerald'], 'moonstone_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shrineWidth = clamp(options.shrineWidth, 3.0, 4.2, 3.6);
    const pillarStyle = pick(options.pillarStyle, ['arch_canopy', 'open_obelisks'], 'arch_canopy');
    const hasLanternAndScrolls = options.hasLanternAndScrolls !== undefined ? Boolean(options.hasLanternAndScrolls) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shrineWidth, pillarStyle, hasLanternAndScrolls, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        moonstone_azure: {
            stone: '#C9D2DC', stoneDark: '#7C8796', roof: '#2E6278',
            brass: '#D4A24C', moss: '#4E9A54', wood: '#7A5434',
            parchment: '#F4E8CE', rune: '#00E5FF', lantern: '#FFBE42'
        },
        gilded_sanctum: {
            stone: '#E5DCCB', stoneDark: '#9A8D7A', roof: '#34537A',
            brass: '#E2B354', moss: '#5B9A4C', wood: '#6E4726',
            parchment: '#FFF6E5', rune: '#FF9E2C', lantern: '#FF9E2C'
        },
        moss_emerald: {
            stone: '#B2BDB5', stoneDark: '#6A766F', roof: '#2E6F52',
            brass: '#C99C4A', moss: '#469648', wood: '#6A492C',
            parchment: '#EFE4CC', rune: '#38F2B0', lantern: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_azure;
    const runeHex = resolveHex(accentColor, pal.rune);
    const lanternHex = pal.lantern;

    const L = strictLayout({
        S,
        plinthW: (shrineWidth + 0.95) * S,
        plinthH: 0.28 * S,
        plinthD: (shrineWidth + 0.55) * S,
        daisW: (shrineWidth - 0.15) * S,
        daisH: 0.22 * S,
        daisD: (shrineWidth - 0.45) * S,
        colSpanX: (shrineWidth * 0.40) * S,
        colSpanZ: (shrineWidth * 0.34) * S,
        colH: 2.38 * S,
        rCol: 0.17 * S,
        altarH: 0.96 * S,
        altarTopW: 0.96 * S,
        altarTopD: 0.72 * S,
        steleW: 1.24 * S,
        steleH: 2.32 * S,
        steleD: 0.34 * S,
        roofW: (shrineWidth + 0.68) * S,
        roofD: (shrineWidth + 0.24) * S,
        pitchH: 1.38 * S,
        roofThick: 0.15 * S,
        roofSag: Math.max(0.10, roleProfile.roofSag || 0.12) * S,
        orbY: (0.28 + 0.22 + 0.96 + 0.62) * S,
        rOrb: 0.24 * S,
        rRing: 0.44 * S,
        hasCanopy: pillarStyle === 'arch_canopy' ? 1 : 0,
        hasAccents: hasLanternAndScrolls ? 1 : 0
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: 'subtle' });
    const matRoof = makeMat('mat_shrine_roof', 'secondary_trim', { color: pal.roof, roughness: 0.44, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_shrine_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85 });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matWood = makeMat('mat_shrine_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matParchment = makeMat('mat_shrine_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });

    const matRuneGlow = makeMat('mat_shrine_rune_glow', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.38,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matRuneGlow, { pulseHz: 0.65, pulseAmpRange: [0.86, 1.24] });

    const matLanternGlow = makeMat('mat_shrine_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.16, metalness: 0.06,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });

    const runeDecalMat = makeCanvasDecal('mat_shrine_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark,
            primaryColor: pal.brass,
            accentColor: runeHex
        });
        ctx2d.strokeStyle = runeHex;
        ctx2d.lineWidth = Math.max(5, w * 0.018);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.20, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.64, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.lineTo(w * 0.36, h * 0.48);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = `bold ${Math.round(h * 0.075)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SAPIENTIA', w * 0.5, h * 0.88, w * 0.74);
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.16,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_azure;
        const rColHex = rHex(applied.accentColor, p.rune);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_wood) matByName.mat_shrine_wood.color.set(p.wood);
        if (matByName.mat_shrine_parchment) matByName.mat_shrine_parchment.color.set(p.parchment);
        if (matByName.mat_shrine_rune_glow) {
            matByName.mat_shrine_rune_glow.color.set(rColHex);
            setDayEmissive(matByName.mat_shrine_rune_glow, rColHex, 0.38);
            setNightEmissive(matByName.mat_shrine_rune_glow, rColHex, 1.65);
        }
        if (matByName.mat_shrine_lantern_glow) {
            matByName.mat_shrine_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_shrine_lantern_glow, p.lantern, 0.25);
            setNightEmissive(matByName.mat_shrine_lantern_glow, p.lantern, 1.55);
        }
        if (matByName.mat_shrine_rune_decal) {
            setDayEmissive(matByName.mat_shrine_rune_decal, rColHex, 0.18);
            setNightEmissive(matByName.mat_shrine_rune_decal, rColHex, 0.95);
        }
    });

    // 1. Stepped Stone Plinth & Front Entry Steps
    const plinth = markNamedPart(makeMesh(
        'shrine_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4, 0.96)),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const daisBaseY = L.plinthH - 0.015 * S;
    const dais = markNamedPart(makeMesh(
        'shrine_dais_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.45, 0.95)),
        matStone
    ));
    dais.position.set(0, daisBaseY + L.daisH * 0.5, -0.06 * S);
    animGroup.add(dais);

    const floorY = daisBaseY + L.daisH;
    const stepW1 = 1.48 * S, stepW2 = 1.24 * S;
    const step1 = makeMesh('shrine_step_lower', bakeConvexEdgeHighlight(makeRoundedBox(stepW1, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.45)), matStone);
    step1.position.set(0, L.plinthH + 0.05 * S, L.daisD * 0.5 + 0.16 * S);
    const step2 = makeMesh('shrine_step_upper', bakeConvexEdgeHighlight(makeRoundedBox(stepW2, 0.12 * S, 0.24 * S, 0.03 * S, 2, 2.45)), matStone);
    step2.position.set(0, L.plinthH + 0.14 * S, L.daisD * 0.5 + 0.02 * S);
    animGroup.add(step1, step2);

    // 2. Central Wisdom Altar Pedestal & Recessed Front Rune Plaque
    const altarLathe = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.42 * S, 0.12 * S],
        [0.30 * S, 0.22 * S],
        [0.24 * S, 0.48 * S],
        [0.27 * S, 0.72 * S],
        [0.42 * S, 0.84 * S],
        [0.44 * S, 0.90 * S],
        [0, 0.90 * S]
    ], 16);
    const altarBase = markNamedPart(makeMesh('shrine_altar_pedestal', bakeConvexEdgeHighlight(altarLathe), matStone));
    altarBase.position.set(0, floorY - 0.015 * S, 0.08 * S);
    animGroup.add(altarBase);

    const altarCollarGeo = makeLatheProfile([
        [0, 0],
        [0.33 * S, 0],
        [0.36 * S, 0.045 * S],
        [0.33 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 16);
    const altarCollar = makeMesh('shrine_altar_collar', altarCollarGeo, matBrass);
    altarCollar.position.set(0, floorY + 0.16 * S, 0.08 * S);
    animGroup.add(altarCollar);

    const altarTop = markNamedPart(makeMesh(
        'shrine_altar_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.altarTopW, 0.14 * S, L.altarTopD, 0.035 * S, 2, 2.45)),
        matStoneDark
    ));
    altarTop.position.set(0, floorY + L.altarH - 0.06 * S, 0.08 * S);
    animGroup.add(altarTop);

    const altarRim = makeMesh('shrine_altar_brass_rim', makeRoundedBox(L.altarTopW + 0.04 * S, 0.05 * S, L.altarTopD + 0.04 * S, 0.02 * S, 2, 2.5), matBrass);
    altarRim.position.set(0, floorY + L.altarH - 0.06 * S, 0.08 * S);
    animGroup.add(altarRim);

    const runeInlayStrip = makeMesh('shrine_altar_rune_strip', makeRoundedBox(L.altarTopW * 0.72, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matRuneGlow, false);
    runeInlayStrip.position.set(0, floorY + L.altarH - 0.06 * S, 0.08 * S + L.altarTopD * 0.5 + 0.014 * S);
    animGroup.add(runeInlayStrip);

    // 3. Carved Back Rune Stele (Front & Back 3/4 Detailed)
    const steleZ = -L.colSpanZ * 0.62;
    const stelePts = [
        [-L.steleW * 0.5, 0],
        [L.steleW * 0.5, 0],
        [L.steleW * 0.44, L.steleH * 0.72],
        [L.steleW * 0.24, L.steleH * 0.92],
        [0, L.steleH],
        [-L.steleW * 0.24, L.steleH * 0.92],
        [-L.steleW * 0.44, L.steleH * 0.72]
    ];
    const steleMesh = markNamedPart(makeMesh(
        'shrine_back_stele',
        bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.035 * S, { axis: 'z', cornerRadius: 0.04 * S })),
        matStone
    ));
    steleMesh.position.set(0, floorY - 0.02 * S, steleZ);
    animGroup.add(steleMesh);

    const steleButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 1.05 * S, 0.46 * S, 0.04 * S, 2, 2.45, 0.82));
    for (const sgn of [-1, 1]) {
        const buttress = makeMesh(`shrine_stele_buttress_${sgn > 0 ? 'l' : 'r'}`, steleButtressGeo, matStoneDark);
        buttress.position.set(sgn * (L.steleW * 0.48), floorY + 0.50 * S, steleZ);
        animGroup.add(buttress);
    }
    steleButtressGeo.dispose();

    const frontTablet = markNamedPart(makeMesh(
        'shrine_front_rune_tablet',
        makeRecessedPanel(0.76 * S, 1.18 * S, 0.14 * S, 0.075 * S, 0.06 * S, 0.015 * S, { upAxis: '+z' }),
        matStoneDark
    ));
    frontTablet.position.set(0, floorY + 1.16 * S, steleZ + L.steleD * 0.5 + 0.04 * S);
    animGroup.add(frontTablet);
    mountSurfaceDecal('shrine_front_rune_plaque', frontTablet, runeDecalMat, [0.56 * S, 0.96 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const backTablet = makeMesh(
        'shrine_back_rune_tablet',
        makeRecessedPanel(0.68 * S, 0.92 * S, 0.14 * S, 0.07 * S, 0.055 * S, 0.015 * S, { upAxis: '-z' }),
        matStoneDark
    );
    backTablet.position.set(0, floorY + 1.08 * S, steleZ - L.steleD * 0.5 - 0.04 * S);
    animGroup.add(backTablet);
    mountSurfaceDecal('shrine_back_rune_plaque', backTablet, runeDecalMat, [0.48 * S, 0.72 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Levitating Wisdom Crystal Core & Astrolabe Ring (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, 0.08 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.65 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.34 * S],
        [0.14 * S, -0.18 * S],
        [L.rOrb, 0.04 * S],
        [0.12 * S, 0.24 * S],
        [0, 0.38 * S]
    ], 6)));
    const wisdomCrystal = markNamedPart(makeMesh('shrine_wisdom_crystal', crystalGeo, matRuneGlow, false));
    wisdomCrystal.userData.allowFloat = true;
    corePivot.add(wisdomCrystal);

    const ringPts = [];
    for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        ringPts.push([Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing * 0.34, Math.sin(ang) * L.rRing * 0.94]);
    }
    const astroRing = markNamedPart(makeMesh(
        'shrine_astrolabe_ring',
        makeTaperedTube(ringPts, 0.028 * S, 24, 8, { closed: true, profile: 'd_trim' }),
        matBrass
    ));
    astroRing.userData.allowFloat = true;
    corePivot.add(astroRing);

    const pipGeo = makeFaceted(makeLatheProfile([[0, -0.055 * S], [0.04 * S, 0], [0, 0.055 * S]], 5));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pip = makeMesh(`shrine_orbit_rune_${i + 1}`, pipGeo, matRuneGlow, false);
        pip.position.set(Math.cos(ang) * (L.rRing + 0.05 * S), Math.sin(ang) * L.rRing * 0.34, Math.sin(ang) * (L.rRing + 0.05 * S) * 0.94);
        pip.userData.allowFloat = true;
        corePivot.add(pip);
    }
    pipGeo.dispose();

    // 5. Structural Architecture: Canopy Sanctuary vs Open Standing Obelisks
    let roofTopY = floorY + L.steleH + 0.15 * S;
    let roofMeshRef = null;

    if (pillarStyle === 'arch_canopy') {
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCol * 1.48, 0],
            [L.rCol * 1.42, 0.16 * S],
            [L.rCol * 1.06, 0.28 * S],
            [L.rCol * 0.92, L.colH - 0.32 * S],
            [L.rCol * 1.38, L.colH - 0.14 * S],
            [L.rCol * 1.48, L.colH],
            [0, L.colH]
        ], 12));
        const colRingGeo = makeLatheProfile([[0, 0], [L.rCol * 1.15, 0], [L.rCol * 1.18, 0.045 * S], [L.rCol * 1.15, 0.09 * S], [0, 0.09 * S]], 12);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const col = makeMesh(`shrine_column_${tag}`, colGeo, matStone);
                col.position.set(sx * L.colSpanX, floorY - 0.015 * S, sz * L.colSpanZ);
                const cBand = makeMesh(`shrine_col_band_${tag}`, colRingGeo, matBrass);
                cBand.position.set(sx * L.colSpanX, floorY + L.colH * 0.56, sz * L.colSpanZ);
                animGroup.add(col, cBand);
            }
        }
        colGeo.dispose();
        colRingGeo.dispose();

        const beamY = floorY + L.colH - 0.04 * S;
        const beamFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.52 * S, 0.22 * S, 0.28 * S, 0.04 * S, 2, 2.45));
        for (const sz of [-1, 1]) {
            const b = makeMesh(`shrine_beam_${sz > 0 ? 'front' : 'back'}`, beamFBGeo, matStoneDark);
            b.position.set(0, beamY, sz * L.colSpanZ);
            animGroup.add(b);
        }
        beamFBGeo.dispose();

        const beamLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, L.colSpanZ * 2 + 0.36 * S, 0.04 * S, 2, 2.45));
        for (const sx of [-1, 1]) {
            const b = makeMesh(`shrine_beam_${sx > 0 ? 'left' : 'right'}`, beamLRGeo, matStoneDark);
            b.position.set(sx * L.colSpanX, beamY + 0.02 * S, 0);
            animGroup.add(b);
        }
        beamLRGeo.dispose();

        const roofBaseY = beamY + 0.08 * S;
        roofMeshRef = markNamedPart(makeMesh(
            'shrine_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMeshRef.position.set(0, roofBaseY, 0);
        animGroup.add(roofMeshRef);

        const gHalfD = L.colSpanZ + 0.08 * S;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.colSpanX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
            g.position.set(sgn * (L.colSpanX - 0.02 * S), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const ridgeBeam = makeMesh('shrine_ridge_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.14 * S], [0.15 * S, 0.26 * S], [0.06 * S, 0.44 * S], [0, 0.56 * S]], 12);
        const roofFinial = markNamedPart(makeMesh('shrine_roof_finial', finialGeo, matBrass));
        roofFinial.position.set(0, roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(roofFinial);

        const finialGem = makeMesh('shrine_finial_gem', makeSmoothBlob(0.10 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matRuneGlow, false);
        finialGem.position.set(0, roofBaseY + L.pitchH + 0.36 * S, 0);
        animGroup.add(finialGem);

        roofTopY = roofBaseY + L.pitchH + 0.68 * S;
    } else {
        const obeliskH = 2.45 * S;
        const obeliskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, obeliskH, 0.42 * S, 0.04 * S, 2, 2.5, 0.62));
        const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, 0], [0.22 * S, 0], [0, 0.38 * S]], 4)));
        const obBandGeo = makeRoundedBox(0.38 * S, 0.08 * S, 0.38 * S, 0.02 * S, 1, 2.5);
        const obRuneGeo = makeRoundedBox(0.14 * S, 0.56 * S, 0.36 * S, 0.015 * S, 1, 2.5);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const ox = sx * (L.colSpanX * 0.96);
                const oz = sz * (L.colSpanZ * 0.94);
                const ob = makeMesh(`shrine_obelisk_${tag}`, obeliskGeo, matStone);
                ob.position.set(ox, floorY + obeliskH * 0.5 - 0.02 * S, oz);
                const cap = makeMesh(`shrine_obelisk_cap_${tag}`, obCapGeo, matBrass);
                cap.position.set(ox, floorY + obeliskH - 0.04 * S, oz);
                cap.rotation.y = Math.PI * 0.25;
                const band = makeMesh(`shrine_obelisk_band_${tag}`, obBandGeo, matBrass);
                band.position.set(ox, floorY + obeliskH * 0.48, oz);
                const rune = makeMesh(`shrine_obelisk_rune_${tag}`, obRuneGeo, matRuneGlow, false);
                rune.position.set(ox, floorY + obeliskH * 0.68, oz);
                animGroup.add(ob, cap, band, rune);
            }
        }
        obeliskGeo.dispose(); obCapGeo.dispose(); obBandGeo.dispose(); obRuneGeo.dispose();

        for (const sgn of [-1, 1]) {
            const arcPts = [
                [sgn * L.colSpanX * 0.92, floorY + 1.85 * S, -L.colSpanZ * 0.85],
                [sgn * L.colSpanX * 0.84, floorY + 2.55 * S, 0],
                [sgn * L.colSpanX * 0.92, floorY + 1.85 * S, L.colSpanZ * 0.85]
            ];
            const arc = makeMesh(`shrine_focus_arc_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(arcPts, [0.09 * S, 0.065 * S, 0.09 * S], 14, 8, { profile: 'd_trim' }), matStoneDark);
            animGroup.add(arc);
        }
        roofTopY = floorY + obeliskH + 0.36 * S;
    }

    // 6. Hero Asymmetric Storytelling Accents (Clamped Inside Plinth Bounds)
    const maxPlinthX = L.plinthW * 0.5 - 0.28 * S;
    const maxPlinthZ = L.plinthD * 0.5 - 0.28 * S;

    if (hasLanternAndScrolls) {
        // Left-Front Asymmetric Lantern Post + Bridged Hanging Brass Lamp
        const postX = Math.min(L.colSpanX + 0.22 * S, maxPlinthX);
        const postZ = Math.min(L.colSpanZ + 0.20 * S, maxPlinthZ);
        const postH = 1.66 * S;
        const postBase = makeMesh('shrine_lantern_plinth', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.45), matStoneDark);
        postBase.position.set(postX, L.plinthH + 0.09 * S, postZ);
        const postShaft = markNamedPart(makeMesh('shrine_lantern_post', makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.03 * S, 2, 2.45, 0.84), matWood));
        postShaft.position.set(postX, L.plinthH + 0.16 * S + postH * 0.5, postZ);
        animGroup.add(postBase, postShaft);

        const armTopY = L.plinthH + 0.16 * S + postH - 0.08 * S;
        const lampX = postX - 0.38 * S;
        makeStrutBetween('shrine_lantern_arm', [postX, armTopY, postZ], [lampX - 0.06 * S, armTopY + 0.04 * S, postZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('shrine_lantern_brace', [postX, armTopY - 0.28 * S, postZ], [postX - 0.22 * S, armTopY + 0.01 * S, postZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const lampY = armTopY - 0.34 * S;
        const lampCap = makeMesh('shrine_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.09 * S], [0, 0.15 * S]], 8), matBrass);
        lampCap.position.set(lampX, lampY + 0.12 * S, postZ);
        const lampCore = markNamedPart(makeMesh('shrine_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.04 * S, 2, 2.4), matLanternGlow, false));
        lampCore.position.set(lampX, lampY, postZ);
        const lampBot = makeMesh('shrine_lantern_bottom', makeLatheProfile([[0, -0.06 * S], [0.13 * S, 0], [0.14 * S, 0.04 * S], [0, 0.04 * S]], 8), matBrass);
        lampBot.position.set(lampX, lampY - 0.14 * S, postZ);
        animGroup.add(lampCap, lampCore, lampBot);

        for (const dz of [-0.045 * S, 0.045 * S]) {
            makeStrutBetween(`shrine_lantern_chain_${dz > 0 ? 'f' : 'b'}`, [lampX, armTopY + 0.02 * S, postZ + dz], [lampX, lampY + 0.24 * S, postZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        // Right-Front Asymmetric Scroll Lectern & Wisdom Scroll
        const lecX = -Math.min(L.colSpanX + 0.16 * S, maxPlinthX);
        const lecZ = Math.min(L.colSpanZ + 0.14 * S, maxPlinthZ);
        const lecBase = markNamedPart(makeMesh('shrine_scroll_lectern', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.88 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.82)), matStone));
        lecBase.position.set(lecX, L.plinthH + 0.42 * S, lecZ);
        const lecDesk = makeMesh('shrine_lectern_desk', makeRoundedBox(0.56 * S, 0.08 * S, 0.44 * S, 0.025 * S, 2, 2.45), matWood);
        lecDesk.position.set(lecX, L.plinthH + 0.88 * S, lecZ + 0.02 * S);
        lecDesk.rotation.x = 0.28;
        const scrollMesh = makeMesh('shrine_wisdom_scroll', makeRoundedBox(0.36 * S, 0.045 * S, 0.28 * S, 0.015 * S, 2, 2.4), matParchment);
        scrollMesh.position.set(lecX, L.plinthH + 0.93 * S, lecZ + 0.04 * S);
        scrollMesh.rotation.x = 0.28;
        animGroup.add(lecBase, lecDesk, scrollMesh);

        const rScroll = 0.036 * S;
        const scrollRodGeo = makeLatheProfile([[0, -0.21 * S], [rScroll, -0.21 * S], [rScroll, 0.21 * S], [0, 0.21 * S]], 10);
        for (const [ri, dz, dy] of [[1, -0.11 * S, 0.03 * S], [2, 0.11 * S, -0.03 * S]]) {
            const rod = makeMesh(`shrine_scroll_roller_${ri}`, scrollRodGeo, matBrass);
            rod.position.set(lecX, L.plinthH + 0.94 * S + dy, lecZ + 0.04 * S + dz);
            rod.rotation.z = Math.PI * 0.5;
            animGroup.add(rod);
        }
        scrollRodGeo.dispose();

        // Back-Left Asymmetric Vinyl Sapling Bush & Mana Crystal Cluster
        const bushX = Math.min(L.colSpanX + 0.18 * S, maxPlinthX);
        const bushZ = -Math.min(L.colSpanZ + 0.10 * S, maxPlinthZ);
        const trunkPts = [
            [bushX, L.plinthH - 0.02 * S, bushZ],
            [bushX + 0.06 * S, L.plinthH + 0.36 * S, bushZ - 0.04 * S],
            [bushX - 0.04 * S, L.plinthH + 0.72 * S, bushZ + 0.03 * S]
        ];
        const saplingTrunk = makeMesh('shrine_sapling_trunk', makeTaperedTube(trunkPts, [0.11 * S, 0.075 * S, 0.045 * S], 10, 8), matWood);
        animGroup.add(saplingTrunk);

        const puffGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.18, scaleY: 0.86, scaleZ: 1.12 });
        for (const [pi, dx, dy, dz, sc] of [
            [1, -0.04 * S, 0.84 * S, 0.02 * S, 1.05],
            [2, 0.20 * S, 0.68 * S, -0.08 * S, 0.82],
            [3, -0.22 * S, 0.66 * S, 0.12 * S, 0.78]
        ]) {
            const puff = makeMesh(`shrine_sapling_canopy_${pi}`, puffGeo, matMoss);
            puff.position.set(bushX + dx, L.plinthH + dy, bushZ + dz);
            puff.scale.setScalar(sc);
            animGroup.add(puff);
        }
        puffGeo.dispose();
    }

    // 7. Grounded Moss Cushions & Faceted Mana Crystals (Explicit Non-Overlapping Footprints)
    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.32, scaleY: 0.58, scaleZ: 1.18 });
    const mossSpots = [
        [1, -L.colSpanX * 0.92, -L.colSpanZ * 0.86, 1.05],
        [2, L.colSpanX * 0.78, L.colSpanZ * 0.88, 0.82],
        [3, -L.colSpanX * 0.74, L.colSpanZ * 0.86, 0.78]
    ];
    for (const [mi, mx, mz, sc] of mossSpots) {
        const m = makeMesh(`shrine_moss_cushion_${mi}`, mossGeo, matMoss);
        m.position.set(mx, floorY + 0.08 * S, mz);
        m.scale.setScalar(sc);
        m.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(m);
    }
    mossGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.082 * S, 0.28 * S],
        [0, 0.42 * S]
    ], 5)));
    const shardSpots = [
        [1, -L.colSpanX * 0.86, -L.colSpanZ * 0.62, 1.0, 0.14, -0.10],
        [2, -L.colSpanX * 0.72, -L.colSpanZ * 0.72, 0.72, -0.18, 0.16],
        [3, L.colSpanX * 0.84, -L.colSpanZ * 0.66, 0.86, 0.12, 0.18]
    ];
    for (const [si, sx, sz, sc, rx, rz] of shardSpots) {
        const shard = makeMesh(`shrine_mana_shard_${si}`, shardGeo, matRuneGlow, false);
        shard.position.set(sx, floorY - 0.02 * S, sz);
        shard.scale.setScalar(sc);
        shard.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, floorY + L.altarH, 0.08 * S], [0, 0, 0], { accepts: ['tome', 'pickup'] });

    addAutoCollider([plinth, dais, step1, step2], { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([altarBase, altarTop, steleMesh], { name: 'col_shrine_sanctum', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofMeshRef) {
        addAutoCollider(roofMeshRef, { name: 'col_shrine_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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