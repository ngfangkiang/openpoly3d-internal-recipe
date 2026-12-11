// Asset: arcane_wizard_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-chibi miniature arcane wizard tower with tapered stone shaft, timber observatory gallery,
// crooked spire / celestial dome toggle, cantilevered alchemy wing, and rotating astrolabe crystal crown.

export const meta = {
    id: 'arcane_wizard_tower',
    name: 'Arcane Wizard Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_crown', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'wizard', 'arcane', 'medieval', 'fantasy', 'observatory', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_cobalt', options: ['astral_cobalt', 'emerald_alchemist', 'crimson_pyromancer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'crooked_spire', options: ['crooked_spire', 'observatory_dome'] },
        hasObservatoryWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Cobalt Spire',
            values: { colorway: 'astral_cobalt', accentColor: '', towerHeight: 6.4, roofStyle: 'crooked_spire', hasObservatoryWing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Turret',
            values: { colorway: 'emerald_alchemist', accentColor: '', towerHeight: 5.2, roofStyle: 'crooked_spire', hasObservatoryWing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Archmage Citadel',
            values: { colorway: 'crimson_pyromancer', accentColor: '', towerHeight: 7.6, roofStyle: 'crooked_spire', hasObservatoryWing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlit Observatory',
            values: { colorway: 'astral_cobalt', accentColor: '#00E5FF', towerHeight: 6.4, roofStyle: 'observatory_dome', hasObservatoryWing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Alchemist Dome',
            values: { colorway: 'emerald_alchemist', accentColor: '#FF3B6B', towerHeight: 6.8, roofStyle: 'observatory_dome', hasObservatoryWing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_medieval_tavern', 'arcane_spellbook_pedestal', 'enchanted_crystal_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        wrapRibbonOnSurface, placeOnPlinth,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_cobalt', 'emerald_alchemist', 'crimson_pyromancer'], 'astral_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.6, 6.4);
    const roofStyle = pick(options.roofStyle, ['crooked_spire', 'observatory_dome'], 'crooked_spire');
    const hasObservatoryWing = options.hasObservatoryWing !== undefined ? Boolean(options.hasObservatoryWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasObservatoryWing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        astral_cobalt: {
            stone: '#77808E', plaster: '#EFE5D3', timber: '#644026',
            roof: '#2D4F8E', trim: '#D4A24C', glow: '#00E5FF', winGlow: '#FFAD3B'
        },
        emerald_alchemist: {
            stone: '#6E7A76', plaster: '#ECE6D4', timber: '#5B3E24',
            roof: '#2B6E54', trim: '#CFA049', glow: '#39F29C', winGlow: '#FFBE42'
        },
        crimson_pyromancer: {
            stone: '#6B6872', plaster: '#F0E4D8', timber: '#543220',
            roof: '#8D2F3E', trim: '#DCA648', glow: '#FF4E78', winGlow: '#FF9A2E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_cobalt;
    const arcaneHex = resolveHex(accentColor, pal.glow);
    const winHex = resolveHex(accentColor, pal.winGlow);

    const hScale = towerHeight / 6.4;
    const L = strictLayout({
        S,
        hScale,
        plinthH: 0.34 * S,
        rPlinth: 2.35 * S,
        rPlinthCap: 2.18 * S,
        baseDrumH: 1.05 * hScale * S,
        rBaseBot: 1.56 * S,
        rBaseTop: 1.38 * S,
        shaftH: 2.25 * hScale * S,
        rShaftBot: 1.32 * S,
        rShaftMid: 1.16 * S,
        rShaftTop: 1.24 * S,
        chamberH: 1.32 * hScale * S,
        rChamberBot: 1.48 * S,
        rChamberTop: 1.54 * S,
        spireH: 2.45 * hScale * S,
        domeH: 1.55 * hScale * S,
        rEaves: 1.88 * S,
        rBalcony: 1.84 * S,
        rOuterRing: 0.56 * S,
        rInnerRing: 0.40 * S,
        rWing: 0.62 * S,
        wingH: 1.18 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: '#545B66', roughness: 0.90, metalness: 0.02
    });
    const matPlaster = makeMat('mat_tower_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.84, metalness: 0.02
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', {
        color: '#52A046', roughness: 0.86, metalness: 0.02
    });
    const matWindowGlow = makeMat('mat_tower_window_glow', 'emissive_core', {
        color: winHex, roughness: 0.14, metalness: 0.08,
        emissive: winHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: winHex, dayEmissiveIntensity: 0.24,
        nightEmissive: winHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matArcaneCore = makeMat('mat_tower_arcane_core', 'emissive_core', {
        color: arcaneHex, roughness: 0.10, metalness: 0.20,
        emissive: arcaneHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: arcaneHex, dayEmissiveIntensity: 0.45,
        nightEmissive: arcaneHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matArcaneCore, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_cobalt;
        const aHex = rHex(applied.accentColor, p.glow);
        const wHex = rHex(applied.accentColor, p.winGlow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_plaster) matByName.mat_tower_plaster.color.set(p.plaster);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.trim);
        if (matByName.mat_tower_window_glow) {
            matByName.mat_tower_window_glow.color.set(wHex);
            setDayEmissive(matByName.mat_tower_window_glow, wHex, 0.24);
            setNightEmissive(matByName.mat_tower_window_glow, wHex, 1.50);
        }
        if (matByName.mat_tower_arcane_core) {
            matByName.mat_tower_arcane_core.color.set(aHex);
            setDayEmissive(matByName.mat_tower_arcane_core, aHex, 0.45);
            setNightEmissive(matByName.mat_tower_arcane_core, aHex, 1.85);
        }
    });

    const segOct = lodSeg(12, 8);
    const segDrum = lodSeg(16, 10);

    // 1. Stepped Miniature Diorama Plinth
    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.99, L.plinthH * 0.56],
        [L.rPlinth * 0.94, L.plinthH * 0.66],
        [0, L.plinthH * 0.66]
    ], segOct);
    const plinthBase = markNamedPart(makeMesh('tower_plinth_base', plinthBaseGeo, matStoneDark));
    animGroup.add(plinthBase);

    const plinthCapY0 = L.plinthH * 0.62;
    const plinthCapGeo = makeLatheProfile([
        [0, plinthCapY0],
        [L.rPlinthCap, plinthCapY0],
        [L.rPlinthCap, L.plinthH - 0.03 * S],
        [L.rPlinthCap - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], segOct);
    const plinthCap = markNamedPart(makeMesh('tower_plinth_cap', plinthCapGeo, matStone));
    animGroup.add(plinthCap);

    // 2. Battered Stone Foundation Drum & Buttresses
    const drumY0 = L.plinthH - 0.02 * S;
    const drumY1 = drumY0 + L.baseDrumH;
    const baseDrumGeo = makeLatheProfile([
        [0, drumY0],
        [L.rBaseBot, drumY0],
        [L.rBaseBot * 0.98, drumY0 + L.baseDrumH * 0.14],
        [L.rBaseTop, drumY1 - 0.08 * S],
        [L.rBaseTop + 0.08 * S, drumY1 - 0.03 * S],
        [L.rBaseTop + 0.06 * S, drumY1 + 0.04 * S],
        [0, drumY1 + 0.04 * S]
    ], segDrum);
    const baseDrum = markNamedPart(makeMesh('tower_base_drum', baseDrumGeo, matStoneDark));
    animGroup.add(baseDrum);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.baseDrumH * 0.92, 0.54 * S, 0.05 * S, 2, 2.45, 0.78));
    for (const [idx, angDeg] of [42, 132, -132, -42].entries()) {
        const rad = THREE.MathUtils.degToRad(angDeg);
        const rMidButt = (L.rBaseBot + L.rBaseTop) * 0.5 - 0.04 * S;
        const butt = makeMesh(`tower_buttress_${idx + 1}`, buttressGeo, matStone);
        butt.position.set(Math.sin(rad) * rMidButt, drumY0 + L.baseDrumH * 0.44, Math.cos(rad) * rMidButt);
        butt.rotation.y = rad;
        animGroup.add(butt);
    }
    buttressGeo.dispose();

    // 3. Tapered Main Stone Shaft + Helical Arcane Brass Conduit
    const shaftY0 = drumY1;
    const shaftY1 = shaftY0 + L.shaftH;
    const evalShaftRadius = (y) => {
        const t = clamp((y - shaftY0) / Math.max(0.001, L.shaftH), 0, 1, 0);
        const waist = Math.sin(t * Math.PI);
        return THREE.MathUtils.lerp(L.rShaftBot, L.rShaftTop, t) - (L.rShaftBot - L.rShaftMid) * 0.65 * waist;
    };
    const shaftPts = [[0, shaftY0 - 0.02 * S]];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const y = shaftY0 + t * L.shaftH;
        shaftPts.push([evalShaftRadius(y), y]);
    }
    shaftPts.push([0, shaftY1 + 0.02 * S]);
    const mainShaft = markNamedPart(makeMesh('tower_main_shaft', makeLatheProfile(shaftPts, segDrum), matStone));
    animGroup.add(mainShaft);

    const beltY = shaftY0 + L.shaftH * 0.54;
    const rBelt = evalShaftRadius(beltY) + 0.09 * S;
    const midBeltGeo = makeLatheProfile([
        [0, beltY - 0.09 * S],
        [rBelt - 0.03 * S, beltY - 0.09 * S],
        [rBelt, beltY - 0.03 * S],
        [rBelt, beltY + 0.05 * S],
        [rBelt - 0.04 * S, beltY + 0.09 * S],
        [0, beltY + 0.09 * S]
    ], segDrum);
    const midBelt = makeMesh('tower_mid_belt', midBeltGeo, matStoneDark);
    animGroup.add(midBelt);

    const ribbonGeo = wrapRibbonOnSurface(
        (y) => evalShaftRadius(y),
        shaftY0 + 0.16 * S,
        shaftY1 - 0.14 * S,
        { turns: 1.15, samples: 44, thickness: 0.055 * S, width: 0.13 * S, embed: 0.018 * S, startDeg: 35, profile: 'strap' }
    );
    const helicalRibbon = markNamedPart(makeMesh('tower_arcane_conduit', ribbonGeo, matBrass));
    animGroup.add(helicalRibbon);

    // 4. Overhanging Timber-Framed Upper Study Chamber & Balcony
    const chamberY0 = shaftY1 - 0.04 * S;
    const chamberY1 = chamberY0 + L.chamberH;
    const corbelBaseY = shaftY1 - 0.56 * S;
    const balconyDeckGeo = makeLatheProfile([
        [0, chamberY0 - 0.08 * S],
        [L.rBalcony - 0.05 * S, chamberY0 - 0.08 * S],
        [L.rBalcony, chamberY0],
        [L.rBalcony, chamberY0 + 0.14 * S],
        [L.rBalcony - 0.04 * S, chamberY0 + 0.18 * S],
        [0, chamberY0 + 0.18 * S]
    ], segOct);
    const balconyDeck = markNamedPart(makeMesh('tower_balcony_deck', balconyDeckGeo, matTimber));
    animGroup.add(balconyDeck);

    const corbelCount = 8;
    for (let i = 0; i < corbelCount; i++) {
        const ang = (i / corbelCount) * Math.PI * 2 + Math.PI / 8;
        const rIn = evalShaftRadius(corbelBaseY) - 0.04 * S;
        const rOut = L.rBalcony - 0.14 * S;
        makeStrutBetween(
            `tower_corbel_${i + 1}`,
            [Math.sin(ang) * rIn, corbelBaseY, Math.cos(ang) * rIn],
            [Math.sin(ang) * rOut, chamberY0 + 0.02 * S, Math.cos(ang) * rOut],
            [0.065 * S, 0.075 * S],
            matTimber,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    // Balcony railing + vertical balusters bridged cleanly to deck
    const railY = chamberY0 + 0.58 * S;
    const rRail = L.rBalcony - 0.08 * S;
    const railPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        railPts.push([Math.sin(a) * rRail, railY, Math.cos(a) * rRail]);
    }
    const balconyRail = makeMesh('tower_balcony_rail', makeTaperedTube(railPts, 0.045 * S, 24, 6, { closed: true }), matTimber);
    animGroup.add(balconyRail);

    const postGeo = makeRoundedBox(0.09 * S, 0.46 * S, 0.09 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const post = makeMesh(`balcony_post_${i + 1}`, postGeo, matTimber);
        post.position.set(Math.sin(a) * rRail, chamberY0 + 0.36 * S, Math.cos(a) * rRail);
        post.rotation.y = a;
        animGroup.add(post);
    }
    postGeo.dispose();

    const chamberGeo = makeLatheProfile([
        [0, chamberY0 + 0.12 * S],
        [L.rChamberBot, chamberY0 + 0.12 * S],
        [L.rChamberTop, chamberY1 - 0.04 * S],
        [L.rChamberTop + 0.08 * S, chamberY1 + 0.04 * S],
        [0, chamberY1 + 0.04 * S]
    ], segOct);
    const upperChamber = markNamedPart(makeMesh('tower_upper_chamber', chamberGeo, matPlaster));
    animGroup.add(upperChamber);

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.chamberH + 0.02 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rB = (L.rChamberBot + L.rChamberTop) * 0.5 - 0.02 * S;
        const bm = makeMesh(`chamber_timber_${i + 1}`, beamGeo, matTimber);
        bm.position.set(Math.sin(a) * rB, chamberY0 + L.chamberH * 0.54, Math.cos(a) * rB);
        bm.rotation.y = a;
        animGroup.add(bm);
    }
    beamGeo.dispose();

    // 5. Recessed Front Entrance Portal, Steps, Sconces & 512px Arcane Heraldry Crest
    const doorW = 1.06 * S;
    const doorH = 1.62 * S;
    const doorD = 0.36 * S;
    const doorZ = L.rBaseBot * 0.94 + 0.08 * S;
    const doorFrame = markNamedPart(makeMesh('tower_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.12 * S, 0.22 * S, 0.025 * S), matStone));
    doorFrame.position.set(0, drumY0 + doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('tower_door_leaf', makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(0, drumY0 + doorH * 0.5, doorZ - 0.03 * S);
    animGroup.add(doorLeaf);

    const doorArch = makeMesh('tower_door_arch', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.24 * S, 0.24 * S, doorD + 0.14 * S, 0.04 * S, 2, 2.4)), matStoneDark);
    doorArch.position.set(0, drumY0 + doorH + 0.06 * S, doorZ + 0.04 * S);
    animGroup.add(doorArch);

    const doorPull = makeMesh('tower_door_handle', makeRoundedBox(0.10 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
    doorPull.position.set(0.24 * S, drumY0 + doorH * 0.46, doorZ + 0.03 * S);
    animGroup.add(doorPull);

    // Front entry steps strictly inside plinth footprint
    const step1 = makeMesh('tower_entry_step_1', makeRoundedBox(1.36 * S, 0.16 * S, 0.56 * S, 0.03 * S, 2, 2.4), matStoneDark);
    step1.position.set(0, L.plinthH + 0.06 * S, doorZ + 0.22 * S);
    const step2 = makeMesh('tower_entry_step_2', makeRoundedBox(1.18 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.4), matStone);
    step2.position.set(0, L.plinthH + 0.18 * S, doorZ + 0.12 * S);
    animGroup.add(step1, step2);

    // Flanking arcane sconces bridged to door frame
    const sconceGlobeGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    const sconceCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.07 * S, 0.10 * S], [0, 0.12 * S]], 8);
    for (const sgn of [-1, 1]) {
        const sx = sgn * (doorW * 0.5 + 0.14 * S);
        const sy = drumY0 + doorH * 0.72;
        const sz = doorZ + 0.24 * S;
        makeStrutBetween(`sconce_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * (doorW * 0.45), sy - 0.06 * S, doorZ + 0.06 * S], [sx, sy, sz], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const globe = makeMesh(`door_sconce_glow_${sgn > 0 ? 'l' : 'r'}`, sconceGlobeGeo, matArcaneCore, false);
        globe.position.set(sx, sy + 0.08 * S, sz);
        const cap = makeMesh(`door_sconce_cap_${sgn > 0 ? 'l' : 'r'}`, sconceCapGeo, matBrass);
        cap.position.set(sx, sy + 0.15 * S, sz);
        animGroup.add(globe, cap);
    }
    sconceGlobeGeo.dispose();
    sconceCapGeo.dispose();

    // 512px Arcane Guild Lintel Crest
    const crestMat = makeCanvasDecal('mat_tower_arcane_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.roof, primaryColor: pal.trim, accentColor: arcaneHex
        });
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r = i % 2 === 0 ? w * 0.24 : w * 0.10;
            if (i === 0) ctx2d.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx2d.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('tower_lintel_crest', doorArch, crestMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Upper Chamber Windows (4 Sides) + Lower Shaft Lancet Windows (Back-3/4 Detail)
    const upWinFrameGeo = makeRecessedPanel(0.68 * S, 0.86 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S);
    const upWinGlassGeo = makeRoundedBox(0.48 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const upWinSillGeo = makeRoundedBox(0.80 * S, 0.10 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    const upWinY = chamberY0 + L.chamberH * 0.58;
    const rUpWin = (L.rChamberBot + L.rChamberTop) * 0.5 + 0.01 * S;
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const wx = Math.sin(ang) * rUpWin;
        const wz = Math.cos(ang) * rUpWin;
        const wf = makeMesh(`chamber_win_frame_${i + 1}`, upWinFrameGeo, matTimber);
        wf.position.set(wx, upWinY, wz);
        wf.rotation.y = ang;
        const wg = makeMesh(`chamber_win_glass_${i + 1}`, upWinGlassGeo, matWindowGlow, false);
        wg.position.set(wx + Math.sin(ang) * 0.02 * S, upWinY, wz + Math.cos(ang) * 0.02 * S);
        wg.rotation.y = ang;
        const ws = makeMesh(`chamber_win_sill_${i + 1}`, upWinSillGeo, matStoneDark);
        ws.position.set(wx + Math.sin(ang) * 0.05 * S, upWinY - 0.44 * S, wz + Math.cos(ang) * 0.05 * S);
        ws.rotation.y = ang;
        animGroup.add(wf, wg, ws);
    }
    upWinFrameGeo.dispose();
    upWinGlassGeo.dispose();
    upWinSillGeo.dispose();

    const lancetFrameGeo = makeRecessedPanel(0.42 * S, 0.96 * S, 0.22 * S, 0.07 * S, 0.11 * S, 0.016 * S);
    const lancetGlassGeo = makeRoundedBox(0.24 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [li, angDeg, yFrac] of [[1, 95, 0.38], [2, -135, 0.64], [3, 180, 0.34]]) {
        const wy = shaftY0 + L.shaftH * yFrac;
        const rW = evalShaftRadius(wy) + 0.02 * S;
        const ang = THREE.MathUtils.degToRad(angDeg);
        const lf = makeMesh(`shaft_lancet_frame_${li}`, lancetFrameGeo, matStoneDark);
        lf.position.set(Math.sin(ang) * rW, wy, Math.cos(ang) * rW);
        lf.rotation.y = ang;
        const lg = makeMesh(`shaft_lancet_glass_${li}`, lancetGlassGeo, matWindowGlow, false);
        lg.position.set(Math.sin(ang) * (rW + 0.02 * S), wy, Math.cos(ang) * (rW + 0.02 * S));
        lg.rotation.y = ang;
        animGroup.add(lf, lg);
    }
    lancetFrameGeo.dispose();
    lancetGlassGeo.dispose();

    // 7. Roof Structure (Crooked Wizard Spire OR Celestial Observatory Dome)
    const roofBaseY = chamberY1 - 0.04 * S;
    let crownMountPos = [0, roofBaseY + L.spireH, 0];

    if (roofStyle === 'crooked_spire') {
        const eavesGeo = makeLatheProfile([
            [0, roofBaseY - 0.06 * S],
            [L.rEaves, roofBaseY - 0.06 * S],
            [L.rEaves * 1.02, roofBaseY + 0.08 * S],
            [L.rChamberTop * 0.98, roofBaseY + 0.24 * S],
            [0, roofBaseY + 0.24 * S]
        ], segOct);
        const eavesRing = markNamedPart(makeMesh('tower_roof_eaves', eavesGeo, matRoof));
        animGroup.add(eavesRing);

        const spirePath = [
            [0, roofBaseY + 0.14 * S, 0],
            [0.06 * S, roofBaseY + L.spireH * 0.36, -0.04 * S],
            [-0.14 * S, roofBaseY + L.spireH * 0.72, 0.06 * S],
            [0.16 * S, roofBaseY + L.spireH, -0.06 * S]
        ];
        const spireGeo = makeLoftSurface(spirePath, [
            { t: 0.0, profile: 'circle', scale: L.rEaves * 0.88 },
            { t: 0.28, profile: 'circle', scale: L.rEaves * 0.56 },
            { t: 0.62, profile: 'circle', scale: L.rEaves * 0.28 },
            { t: 0.88, profile: 'circle', scale: 0.18 * S },
            { t: 1.0, profile: 'circle', scale: 0.08 * S }
        ], { tubularSeg: 18, radialSeg: segOct, smoothStep: true, smoothCapNormals: true });
        const spireMesh = markNamedPart(makeMesh('tower_crooked_spire', spireGeo, matRoof));
        animGroup.add(spireMesh);

        // Brass spire collar band
        const bandY = roofBaseY + L.spireH * 0.34;
        const bandGeo = makeLatheProfile([
            [0, bandY - 0.06 * S],
            [L.rEaves * 0.58, bandY - 0.06 * S],
            [L.rEaves * 0.60, bandY + 0.04 * S],
            [0, bandY + 0.04 * S]
        ], segOct);
        const spireBand = makeMesh('tower_spire_band', bandGeo, matBrass);
        spireBand.position.set(0.05 * S, 0, -0.03 * S);
        animGroup.add(spireBand);

        // Front-left attic dormer window
        const dormAng = THREE.MathUtils.degToRad(34);
        const rDorm = L.rEaves * 0.62;
        const dormY = roofBaseY + L.spireH * 0.24;
        const dormGroup = makeGroup('tower_dormer_group');
        dormGroup.position.set(Math.sin(dormAng) * rDorm, dormY, Math.cos(dormAng) * rDorm);
        dormGroup.rotation.y = dormAng;
        const dormBody = makeMesh('tower_dormer_body', makeRoundedBox(0.54 * S, 0.58 * S, 0.62 * S, 0.03 * S, 1, 2.5), matPlaster);
        const dormGlass = makeMesh('tower_dormer_glass', makeRoundedBox(0.32 * S, 0.36 * S, 0.05 * S, 0.01 * S, 1, 2.5), matWindowGlow, false);
        dormGlass.position.set(0, 0, 0.30 * S);
        const dormRoof = makeMesh('tower_dormer_roof', makeLatheProfile([[0, 0], [0.40 * S, 0], [0, 0.38 * S]], 6), matRoof);
        dormRoof.position.set(0, 0.26 * S, 0.02 * S);
        dormGroup.add(dormBody, dormGlass, dormRoof);
        animGroup.add(dormGroup);

        crownMountPos = [0.16 * S, roofBaseY + L.spireH + 0.04 * S, -0.06 * S];
    } else {
        const domeRimGeo = makeLatheProfile([
            [0, roofBaseY - 0.04 * S],
            [L.rChamberTop + 0.14 * S, roofBaseY - 0.04 * S],
            [L.rChamberTop + 0.16 * S, roofBaseY + 0.16 * S],
            [L.rChamberTop + 0.04 * S, roofBaseY + 0.24 * S],
            [0, roofBaseY + 0.24 * S]
        ], segDrum);
        animGroup.add(markNamedPart(makeMesh('tower_dome_rim', domeRimGeo, matBrass)));

        const domePts = [[0, roofBaseY + 0.18 * S]];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * (Math.PI * 0.5);
            domePts.push([Math.cos(a) * L.rChamberTop, roofBaseY + 0.18 * S + Math.sin(a) * L.domeH]);
        }
        domePts.push([0, roofBaseY + 0.18 * S + L.domeH]);
        const domeMesh = markNamedPart(makeMesh('tower_observatory_dome', makeLatheProfile(domePts, segDrum), matRoof));
        animGroup.add(domeMesh);

        // Brass meridian ribs on observatory dome
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const el = (k / 6) * Math.PI * 0.48;
                const r = Math.cos(el) * (L.rChamberTop + 0.03 * S);
                ribPts.push([Math.sin(a) * r, roofBaseY + 0.18 * S + Math.sin(el) * (L.domeH + 0.03 * S), Math.cos(a) * r]);
            }
            const rib = makeMesh(`dome_meridian_rib_${i + 1}`, makeTaperedTube(ribPts, 0.045 * S, 10, 6), matBrass);
            animGroup.add(rib);
        }

        // Brass arcane telescope protruding forward-left
        const scopeBase = [0.22 * S, roofBaseY + 0.72 * S, 0.52 * S];
        const scopeTip = [0.46 * S, roofBaseY + 1.38 * S, 1.88 * S];
        makeStrutBetween('observatory_telescope', scopeBase, scopeTip, [0.16 * S, 0.11 * S], matBrass, { parent: animGroup, embed: 0.06 * S, radialSeg: 10 });
        const lensMesh = makeMesh('observatory_scope_lens', makeSmoothBlob(0.105 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matArcaneCore, false);
        lensMesh.position.set(scopeTip[0], scopeTip[1], scopeTip[2]);
        animGroup.add(lensMesh);

        crownMountPos = [0, roofBaseY + 0.18 * S + L.domeH + 0.06 * S, 0];
    }

    // 8. Rotary Astrolabe & Levitating Arcane Crystal Crown (rotary_mechanism)
    const finialBase = makeMesh('spire_finial_pedestal', makeLatheProfile([
        [0, -0.06 * S], [0.20 * S, -0.06 * S], [0.14 * S, 0.16 * S], [0.18 * S, 0.24 * S], [0, 0.28 * S]
    ], 10), matBrass);
    finialBase.position.set(crownMountPos[0], crownMountPos[1], crownMountPos[2]);
    animGroup.add(finialBase);

    const astrolabeY = crownMountPos[1] + 0.78 * S;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [crownMountPos[0], astrolabeY, crownMountPos[2]], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const outerRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing, 0]);
    }
    const outerRingMesh = makeMesh('astrolabe_ring_outer', makeTaperedTube(outerRingPts, 0.036 * S, 24, 6, { closed: true }), matBrass);
    ringOuterPivot.add(outerRingMesh);

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'x' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.38, 0.45, 0.22] });
    const innerRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingMesh = makeMesh('astrolabe_ring_inner', makeTaperedTube(innerRingPts, 0.028 * S, 20, 6, { closed: true }), matBrass);
    ringInnerOffset.add(innerRingMesh);

    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [crownMountPos[0], astrolabeY, crownMountPos[2]], {
        role: 'float_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.85 }
    });
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.06 * S], [0.19 * S, 0.06 * S], [0, 0.38 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('arcane_crown_crystal', crystalGeo, matArcaneCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    // 9. Hero Asymmetric Cantilevered Alchemy Wing, Chimney & Hanging Lantern Sign
    if (hasObservatoryWing) {
        const wingAng = THREE.MathUtils.degToRad(-58);
        const wingY = shaftY0 + L.shaftH * 0.58;
        const rWingDist = evalShaftRadius(wingY) + L.rWing * 0.56;
        const wx = Math.sin(wingAng) * rWingDist;
        const wz = Math.cos(wingAng) * rWingDist;

        const wingDrum = markNamedPart(makeMesh('tower_alchemy_wing', makeLatheProfile([
            [0, wingY - L.wingH * 0.5],
            [L.rWing * 0.82, wingY - L.wingH * 0.5],
            [L.rWing, wingY - L.wingH * 0.34],
            [L.rWing * 1.04, wingY + L.wingH * 0.48],
            [0, wingY + L.wingH * 0.48]
        ], 10), matPlaster));
        wingDrum.position.set(wx, 0, wz);
        animGroup.add(wingDrum);

        const wingCap = makeMesh('tower_wing_roof', makeLatheProfile([
            [0, wingY + L.wingH * 0.44],
            [L.rWing * 1.24, wingY + L.wingH * 0.44],
            [L.rWing * 0.62, wingY + L.wingH * 0.92],
            [0, wingY + L.wingH * 1.48]
        ], 10), matRoof);
        wingCap.position.set(wx, 0, wz);
        animGroup.add(wingCap);

        const wingWin = makeMesh('tower_wing_window', makeRoundedBox(0.32 * S, 0.48 * S, 0.14 * S, 0.02 * S, 1, 2.5), matWindowGlow, false);
        wingWin.position.set(wx + Math.sin(wingAng) * (L.rWing - 0.01 * S), wingY + 0.06 * S, wz + Math.cos(wingAng) * (L.rWing - 0.01 * S));
        wingWin.rotation.y = wingAng;
        animGroup.add(wingWin);

        // Twin cantilever timber struts supporting alchemy wing
        for (const dAng of [-0.22, 0.22]) {
            const a = wingAng + dAng;
            const rIn = evalShaftRadius(wingY - L.wingH * 0.95) - 0.05 * S;
            makeStrutBetween(
                `wing_brace_${dAng > 0 ? 'l' : 'r'}`,
                [Math.sin(a) * rIn, wingY - L.wingH * 0.95, Math.cos(a) * rIn],
                [wx + Math.sin(a) * 0.18 * S, wingY - L.wingH * 0.44, wz + Math.cos(a) * 0.18 * S],
                0.065 * S,
                matTimber,
                { parent: animGroup, embed: 0.05 * S }
            );
        }

        // Rear-left crooked stone chimney
        const chimAng = THREE.MathUtils.degToRad(132);
        const rChim = L.rChamberTop * 0.88;
        const chimX = Math.sin(chimAng) * rChim;
        const chimZ = Math.cos(chimAng) * rChim;
        const chimH = L.chamberH + 1.05 * S;
        const chimney = markNamedPart(makeMesh('tower_alchemy_chimney', makeRoundedBox(0.46 * S, chimH, 0.46 * S, 0.04 * S, 2, 2.45, 0.86), matStoneDark));
        chimney.position.set(chimX, chamberY0 + chimH * 0.46, chimZ);
        chimney.rotation.y = chimAng;
        const chimCowl = makeMesh('tower_chimney_cowl', makeRoundedBox(0.58 * S, 0.16 * S, 0.58 * S, 0.03 * S, 1, 2.5), matBrass);
        chimCowl.position.set(chimX, chamberY0 + chimH * 0.96, chimZ);
        chimCowl.rotation.y = chimAng;
        animGroup.add(chimney, chimCowl);

        // Hanging wrought-iron arcane lantern bracket on front-left
        const signAng = THREE.MathUtils.degToRad(52);
        const brY = drumY1 + 0.52 * S;
        const rBrStart = evalShaftRadius(brY) - 0.05 * S;
        const rBrEnd = evalShaftRadius(brY) + 0.66 * S;
        makeStrutBetween(
            'lantern_bracket_arm',
            [Math.sin(signAng) * rBrStart, brY, Math.cos(signAng) * rBrStart],
            [Math.sin(signAng) * rBrEnd, brY, Math.cos(signAng) * rBrEnd],
            0.032 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );
        const lx = Math.sin(signAng) * (rBrEnd - 0.12 * S);
        const lz = Math.cos(signAng) * (rBrEnd - 0.12 * S);
        makeStrutBetween('lantern_chain', [lx, brY, lz], [lx, brY - 0.28 * S, lz], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanternCore = makeMesh('hanging_arcane_lantern', makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 1, 2.4), matArcaneCore, false);
        lanternCore.position.set(lx, brY - 0.44 * S, lz);
        const lanternCap = makeMesh('hanging_lantern_cap', makeLatheProfile([[0, 0], [0.20 * S, 0], [0, 0.16 * S]], 6), matIron);
        lanternCap.position.set(lx, brY - 0.28 * S, lz);
        animGroup.add(lanternCore, lanternCap);
    }

    // 10. Grounded Diorama Shrubs & Plinth Arcane Crystals (Strictly Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, xr, zr, sc] of [[1, 0.62, 0.52, 1.0], [2, -0.64, 0.48, 0.88], [3, 0.48, -0.68, 0.94]]) {
        const bush = makeMesh(`plinth_shrub_${bi}`, bushGeo, matGrass);
        bush.scale.setScalar(sc);
        bush.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bush);
        placeOnPlinth(bush, plinthCap, { xRatio: xr, zRatio: zr, margin: 0.16 * S, embed: 0.05 * S });
    }
    bushGeo.dispose();

    const shardGeo = makeFaceted(makeLatheProfile([[0, 0], [0.11 * S, 0.04 * S], [0.09 * S, 0.28 * S], [0, 0.44 * S]], 5));
    for (const [ci, xr, zr, tilt] of [[1, -0.66, -0.42, 0.16], [2, -0.56, -0.54, -0.18]]) {
        const shard = makeMesh(`plinth_arcane_crystal_${ci}`, shardGeo, matArcaneCore, false);
        shard.rotation.set(tilt, rand() * Math.PI, -tilt * 0.6);
        animGroup.add(shard);
        placeOnPlinth(shard, plinthCap, { xRatio: xr, zRatio: zr, margin: 0.16 * S, embed: 0.04 * S });
    }
    shardGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, doorZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [crownMountPos[0], astrolabeY + 0.62 * S, crownMountPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthCap, baseDrum, mainShaft], { name: 'col_tower_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([balconyDeck, upperChamber], { name: 'col_tower_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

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