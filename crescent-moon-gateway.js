// Asset: crescent_moon_gateway | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Monumental elven crescent-moon portal gateway on a stepped ceremonial dais with
// sweeping tapered stone arch, sculpted crescent crown, filigree runes, and night glow.

export const meta = {
    id: 'crescent_moon_gateway',
    name: 'Crescent Moon Gateway',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_gateway', 'night_glow', 'equippable_sockets'],
    sceneTags: ['gateway', 'arch', 'portal', 'moon', 'crescent', 'elven', 'fantasy', 'shrine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_silver', options: ['moonstone_silver', 'starlight_obsidian', 'autumn_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        hasLanternsAndVines: { type: 'boolean', group: 'structure', default: true },
        portalActive: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonstone Silver Gate',
            values: { colorway: 'moonstone_silver', accentColor: '', archSpan: 4.4, hasLanternsAndVines: true, portalActive: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Quiet Sanctum Arch',
            values: { colorway: 'autumn_sanctum', accentColor: '', archSpan: 3.8, hasLanternsAndVines: false, portalActive: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Celestial Gate',
            values: { colorway: 'moonstone_silver', accentColor: '', archSpan: 5.2, hasLanternsAndVines: true, portalActive: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Night Portal',
            values: { colorway: 'starlight_obsidian', accentColor: '#00E5FF', archSpan: 4.6, hasLanternsAndVines: true, portalActive: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Bare Portal',
            values: { colorway: 'autumn_sanctum', accentColor: '#FF9E2C', archSpan: 4.8, hasLanternsAndVines: false, portalActive: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_moonwell_fountain', 'silverleaf_lantern_post', 'starlight_ward_obelisk', 'crescent_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_silver', 'starlight_obsidian', 'autumn_sanctum'], 'moonstone_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.8, 5.2, 4.4);
    const hasLanternsAndVines = options.hasLanternsAndVines !== undefined ? Boolean(options.hasLanternsAndVines) : true;
    const portalActive = options.portalActive !== undefined ? Boolean(options.portalActive) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasLanternsAndVines, portalActive, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_silver: {
            stone: '#E6E9F0', darkStone: '#6E7788', metal: '#C6D2E0',
            foliage: '#4C9B6E', vine: '#5E7464', crystal: '#8FD3F4', glow: '#4DE8FF'
        },
        starlight_obsidian: {
            stone: '#3D4456', darkStone: '#252A36', metal: '#D4A24C',
            foliage: '#356E5E', vine: '#435259', crystal: '#7AB8FF', glow: '#00E5FF'
        },
        autumn_sanctum: {
            stone: '#E8DFCF', darkStone: '#7A6E62', metal: '#D4A24C',
            foliage: '#C96B3B', vine: '#6E5034', crystal: '#FFD27D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = archSpan * S;
    const L = strictLayout({
        S,
        hasLanternsAndVines,
        portalActive,
        plinthW: spanS + 2.1 * S,
        plinthH: 0.28 * S,
        plinthD: 3.1 * S,
        daisW: spanS + 1.15 * S,
        daisH: 0.22 * S,
        daisD: 2.35 * S,
        daisTopY: 0.485 * S,
        pierX: spanS * 0.46,
        pierW: 0.92 * S,
        pierH: 3.25 * S,
        pierD: 1.02 * S,
        archRise: spanS * 0.44,
        rArch: spanS * 0.46,
        rCrescentOut: 0.94 * S,
        rCrescentIn: 0.79 * S,
        crescentShiftY: 0.34 * S,
        rOrb: 0.26 * S,
        rMedallion: 0.86 * S
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matDarkStone = makeMat('mat_gate_dark_stone', 'stone_mineral', { color: pal.darkStone, roughness: 0.90, metalness: 0.03, microKind: 'stone' });
    const matMetal = makeMat('mat_gate_silver', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_gate_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.80, metalness: 0.02 });
    const matVine = makeMat('mat_gate_vine', 'wood_natural', { color: pal.vine, roughness: 0.72, metalness: 0.02, microKind: 'bark' });
    const matCrystal = makeMat('mat_gate_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.68, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.48 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
    });
    const matPortalVeil = makeMat('mat_gate_veil', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.28, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.72 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_dark_stone) matByName.mat_gate_dark_stone.color.set(p.darkStone);
        if (matByName.mat_gate_silver) matByName.mat_gate_silver.color.set(p.metal);
        if (matByName.mat_gate_foliage) matByName.mat_gate_foliage.color.set(p.foliage);
        if (matByName.mat_gate_vine) matByName.mat_gate_vine.color.set(p.vine);
        if (matByName.mat_gate_crystal) {
            matByName.mat_gate_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_gate_crystal, g, 0.10);
            setNightEmissive(matByName.mat_gate_crystal, g, 0.48);
        }
        if (matByName.mat_gate_veil) {
            matByName.mat_gate_veil.color.set(g);
            setDayEmissive(matByName.mat_gate_veil, g, 0.22);
            setNightEmissive(matByName.mat_gate_veil, g, 0.72);
        }
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.34);
            setNightEmissive(matByName.mat_gate_glow, g, 1.60);
        }
    });

    // 1. Stepped Ceremonial Plinth, Dais, Steps & Floor Moon Medallion
    const plinthBase = markNamedPart(makeMesh('gateway_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matDarkStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh('gateway_plinth_dais', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.07 * S, 2, 2.45), matStone));
    plinthDais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthDais);

    const stepW = Math.max(1.8 * S, spanS * 0.58);
    const stepGeo = makeRoundedBox(stepW, 0.16 * S, 0.52 * S, 0.04 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const step = makeMesh(`gateway_step_${sz > 0 ? 'front' : 'back'}`, stepGeo, matStone);
        step.position.set(0, L.plinthH + 0.065 * S, sz * (L.daisD * 0.5 + 0.22 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    const floorMedallion = markNamedPart(makeMesh(
        'gateway_floor_medallion',
        makeLatheProfile([[0, 0], [L.rMedallion, 0], [L.rMedallion, 0.032 * S], [L.rMedallion * 0.94, 0.046 * S], [0, 0.046 * S]], 24),
        matMetal
    ));
    floorMedallion.position.set(0, L.daisTopY - 0.012 * S, 0);
    animGroup.add(floorMedallion);

    const matFloorDial = makeCanvasDecal('mat_gate_floor_dial', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.darkStone, primaryColor: pal.metal, accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true });
    mountSurfaceDecal('gateway_floor_dial_decal', floorMedallion, matFloorDial, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 2. Flanking Tapered Gate Piers, Buttresses & Recessed Rune Niches
    const pierBaseY = L.daisTopY - 0.02 * S;
    const pierTopY = pierBaseY + L.pierH;

    const pierFootGeo = makeRoundedBox(L.pierW + 0.24 * S, 0.46 * S, L.pierD + 0.24 * S, 0.06 * S, 2, 2.5);
    const pierShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.08 * S, 2, 2.45, 0.88));
    const pierCollarGeo = makeRoundedBox(L.pierW + 0.14 * S, 0.20 * S, L.pierD + 0.14 * S, 0.04 * S, 2, 2.5);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.28 * S, 0.28 * S, L.pierD + 0.28 * S, 0.06 * S, 2, 2.45));
    const nicheGeo = makeRecessedPanel(0.42 * S, 1.38 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.02 * S);
    const runeBarGeo = makeRoundedBox(0.16 * S, 1.02 * S, 0.05 * S, 0.018 * S, 1, 2.5);
    const studGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);

    const buttressPts = [
        [0, 0], [0.56 * S, 0], [0.48 * S, 0.55 * S], [0.24 * S, 1.55 * S], [0.06 * S, 2.35 * S], [0, 2.45 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.34 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2 }));

    const nicheY = pierBaseY + L.pierH * 0.50;
    const taperAtNiche = 1 - 0.12 * 0.50;
    const pierTiltZ = Math.atan2(L.pierD * 0.5 * 0.12, L.pierH);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pierX;

        const foot = makeMesh(`gateway_pier_foot_${tag}`, pierFootGeo, matDarkStone);
        foot.position.set(px, pierBaseY + 0.22 * S, 0);
        animGroup.add(foot);

        const shaft = markNamedPart(makeMesh(`gateway_pier_shaft_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, pierBaseY + L.pierH * 0.5, 0);
        animGroup.add(shaft);

        const collar = makeMesh(`gateway_pier_collar_${tag}`, pierCollarGeo, matMetal);
        collar.position.set(px, pierTopY - 0.22 * S, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`gateway_pier_cap_${tag}`, pierCapGeo, matDarkStone));
        cap.position.set(px, pierTopY + 0.04 * S, 0);
        animGroup.add(cap);

        const buttress = makeMesh(`gateway_pier_buttress_${tag}`, buttressGeo, matStone);
        buttress.position.set(px + sx * (L.pierW * 0.40), pierBaseY + 0.06 * S, 0);
        if (sx < 0) buttress.rotation.y = Math.PI;
        animGroup.add(buttress);

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const zWall = L.pierD * 0.5 * taperAtNiche;
            const niche = makeMesh(`gateway_pier_niche_${tag}_${fTag}`, nicheGeo, matDarkStone);
            niche.position.set(px, nicheY, sz * (zWall + 0.04 * S));
            niche.rotation.y = sz > 0 ? 0 : Math.PI;
            niche.rotateX(-pierTiltZ);
            animGroup.add(niche);

            const rune = makeMesh(`gateway_pier_rune_${tag}_${fTag}`, runeBarGeo, matGlow, false);
            rune.position.set(px, nicheY, sz * (zWall + 0.065 * S));
            rune.rotation.y = sz > 0 ? 0 : Math.PI;
            rune.rotateX(-pierTiltZ);
            animGroup.add(rune);

            const stud = makeMesh(`gateway_pier_stud_${tag}_${fTag}`, studGeo, matMetal);
            stud.position.set(px, pierTopY + 0.04 * S, sz * (L.pierD * 0.5 + 0.14 * S));
            animGroup.add(stud);
        }
    }
    pierFootGeo.dispose();
    pierShaftGeo.dispose();
    pierCollarGeo.dispose();
    pierCapGeo.dispose();
    nicheGeo.dispose();
    runeBarGeo.dispose();
    studGeo.dispose();
    buttressGeo.dispose();

    // 3. Sweeping Tapered Stone Arch, Filigree Rib & Keystone Medallions
    const archStartY = pierTopY - 0.06 * S;
    const archPts = [];
    const archRadii = [];
    const archRibPts = [];
    const archSamples = 20;
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        const ang = Math.PI * (1 - u);
        const ax = Math.cos(ang) * L.pierX;
        const ay = archStartY + Math.sin(ang) * L.archRise;
        archPts.push([ax, ay, 0]);
        const crownBoost = Math.sin(u * Math.PI);
        archRadii.push((0.28 + 0.14 * crownBoost) * S);

        const rIn = L.pierX - 0.30 * S;
        const riseIn = L.archRise - 0.30 * S;
        archRibPts.push([Math.cos(ang) * rIn, archStartY + Math.sin(ang) * riseIn, 0]);
    }
    const archStoneGeo = makeTaperedTube(archPts, archRadii, 28, 12, {
        profile: 'rect', aspect: 1.25, squareness: 0.72, normalHint: [0, 0, 1], capEnds: true
    });
    const archStone = markNamedPart(makeMesh('gateway_arch_main', archStoneGeo, matStone));
    animGroup.add(archStone);
    archStoneGeo.dispose();

    const archRibGeo = makeTaperedTube(archRibPts, 0.085 * S, 24, 10, {
        profile: 'round', normalHint: [0, 0, 1], capEnds: true
    });
    const archRib = markNamedPart(makeMesh('gateway_arch_silver_rib', archRibGeo, matMetal));
    animGroup.add(archRib);
    archRibGeo.dispose();

    const archApexY = archStartY + L.archRise;
    const keystone = markNamedPart(makeMesh('gateway_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.92 * S, 0.96 * S, 0.10 * S, 2, 2.4, 1.12)), matDarkStone));
    keystone.position.set(0, archApexY + 0.04 * S, 0);
    animGroup.add(keystone);

    const matKeystoneCrest = makeCanvasDecal('mat_gate_keystone_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.darkStone, primaryColor: pal.metal, accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.24, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('gateway_keystone_crest_f', keystone, matKeystoneCrest, [0.64 * S, 0.64 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.014 * S, parent: animGroup });
    mountSurfaceDecal('gateway_keystone_crest_b', keystone, matKeystoneCrest, [0.64 * S, 0.64 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.014 * S, parent: animGroup });

    // 4. Sculpted Hero Crescent Moon Crown & Starlight Orb
    const rOut = L.rCrescentOut;
    const rIn = L.rCrescentIn;
    const dShift = L.crescentShiftY;
    const yInt = (rOut * rOut - rIn * rIn + dShift * dShift) / (2 * dShift);
    const xInt = Math.sqrt(Math.max(0.01, rOut * rOut - yInt * yInt));
    const angOutRight = Math.atan2(yInt, xInt);
    const angOutLeft = Math.PI - angOutRight;
    const angInRight = Math.atan2(yInt - dShift, xInt);
    const angInLeft = Math.PI - angInRight;

    const crescentPts = [];
    const outerSegs = 20;
    for (let i = 0; i <= outerSegs; i++) {
        const a = angOutLeft + (i / outerSegs) * ((Math.PI * 2 + angOutRight) - angOutLeft);
        crescentPts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    const innerSegs = 18;
    for (let i = 1; i < innerSegs; i++) {
        const a = angInRight - (i / innerSegs) * (angInRight - (angInLeft - Math.PI * 2));
        crescentPts.push([Math.cos(a) * rIn, dShift + Math.sin(a) * rIn]);
    }

    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.24 * S, 0.045 * S, { axis: 'z', bevelSegments: 2 }));
    const crescentY = archApexY + L.rCrescentOut + 0.36 * S;
    const crescent = markNamedPart(makeMesh('gateway_crescent_crown', crescentGeo, matMetal));
    crescent.position.set(0, crescentY, 0);
    crescent.rotation.z = -0.14;
    animGroup.add(crescent);
    crescentGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gateway_crescent_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.34 * S, archApexY + 0.32 * S, 0],
            [sx * 0.48 * S, crescentY - L.rCrescentOut * 0.72, 0],
            [0.07 * S, 0.055 * S], matMetal, { parent: animGroup, embed: 0.06 * S }
        );
    }

    const orbY = crescentY + 0.04 * S;
    makeStrutBetween('gateway_star_orb_stem', [0, archApexY + 0.36 * S, 0], [0, orbY - L.rOrb * 0.82, 0], [0.055 * S, 0.04 * S], matMetal, { parent: animGroup, embed: 0.06 * S });
    const starOrb = markNamedPart(makeMesh('gateway_star_orb_core', makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)), matGlow, false));
    starOrb.position.set(0, orbY, 0);
    animGroup.add(starOrb);

    const orbRingPts = [];
    for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        orbRingPts.push([Math.cos(a) * (L.rOrb + 0.14 * S), Math.sin(a) * (L.rOrb + 0.14 * S), 0]);
    }
    const orbRingGeo = makeTaperedTube(orbRingPts, 0.032 * S, 24, 8, { closed: true, normalHint: [0, 0, 1] });
    const orbRing = makeMesh('gateway_star_orb_ring', orbRingGeo, matMetal);
    orbRing.position.set(0, orbY, 0);
    orbRing.rotation.set(0.32, 0.45, 0);
    animGroup.add(orbRing);
    orbRingGeo.dispose();

    // 5. Structure Knob 1: Active Portal Rune Ring, Energy Veil & Threshold Nodes
    if (L.portalActive) {
        const runeArchPts = [];
        const rPortal = L.pierX - 0.50 * S;
        const risePortal = L.archRise - 0.50 * S;
        for (let i = 0; i <= 18; i++) {
            const u = i / 18;
            const ang = Math.PI * (1 - u);
            runeArchPts.push([Math.cos(ang) * rPortal, archStartY + Math.sin(ang) * risePortal, 0]);
        }
        const runeArchGeo = makeTaperedTube(runeArchPts, 0.048 * S, 22, 8, { profile: 'round', normalHint: [0, 0, 1], capEnds: true });
        const runeArch = markNamedPart(makeMesh('gateway_portal_rune_ring', runeArchGeo, matGlow, false));
        animGroup.add(runeArch);
        runeArchGeo.dispose();

        for (let ci = 1; ci <= 5; ci++) {
            const u = ci / 6;
            const ang = Math.PI * (1 - u);
            const pOuter = [Math.cos(ang) * (L.pierX - 0.24 * S), archStartY + Math.sin(ang) * (L.archRise - 0.24 * S), 0];
            const pInner = [Math.cos(ang) * rPortal, archStartY + Math.sin(ang) * risePortal, 0];
            makeStrutBetween(`gateway_portal_clasp_${ci}`, pOuter, pInner, 0.036 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
        }

        const veilPts = [[-rPortal, pierBaseY + 0.02 * S]];
        for (let i = 0; i <= 14; i++) {
            const ang = Math.PI * (1 - i / 14);
            veilPts.push([Math.cos(ang) * rPortal, archStartY + Math.sin(ang) * risePortal]);
        }
        veilPts.push([rPortal, pierBaseY + 0.02 * S]);
        const veilGeo = makeBeveledExtrude(veilPts, 0.04 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
        const portalVeil = markNamedPart(makeMesh('gateway_portal_veil', veilGeo, matPortalVeil, false));
        animGroup.add(portalVeil);
        veilGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0));
        for (const sx of [-1, 1]) {
            const rNode = makeMesh(`gateway_dais_rune_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            rNode.position.set(sx * (L.pierX - 0.62 * S), L.daisTopY + 0.10 * S, 0.62 * S);
            rNode.scale.set(0.9, 1.35, 0.9);
            animGroup.add(rNode);
        }
        nodeGeo.dispose();
    }

    // 6. Structure Knob 2: Hanging Moon Lanterns, Climbing Vines, Asymmetric Crystal & Brazier
    if (L.hasLanternsAndVines) {
        const lanFrameGeo = makeRoundedBox(0.28 * S, 0.36 * S, 0.28 * S, 0.04 * S, 2, 2.5);
        const lanCapGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.16 * S, 0.12 * S], [0.05 * S, 0.22 * S], [0, 0.25 * S]], 8);
        const lanCoreGeo = new THREE.SphereGeometry(0.11 * S, 8, 6);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const anchorX = sx * (L.pierX - L.pierW * 0.36);
            const tipX = sx * (L.pierX - L.pierW * 0.36 - 0.52 * S);
            const armY = pierTopY - 0.42 * S;
            const armPts = [
                [anchorX, armY - 0.14 * S, 0],
                [(anchorX + tipX) * 0.5, armY + 0.08 * S, 0],
                [tipX, armY, 0]
            ];
            const armGeo = makeTaperedTube(armPts, [0.048 * S, 0.036 * S, 0.028 * S], 10, 8, { normalHint: [0, 0, 1], capEnds: true });
            animGroup.add(makeMesh(`gateway_lantern_arm_${tag}`, armGeo, matMetal));
            armGeo.dispose();

            const lanY = armY - 0.58 * S;
            makeStrutBetween(`gateway_lantern_chain_${tag}`, [tipX, armY, 0], [tipX, lanY + 0.24 * S, 0], 0.018 * S, matMetal, { parent: animGroup, embed: 0.025 * S });
            const lanFrame = markNamedPart(makeMesh(`gateway_lantern_frame_${tag}`, lanFrameGeo, matMetal));
            lanFrame.position.set(tipX, lanY, 0);
            const lanCap = makeMesh(`gateway_lantern_cap_${tag}`, lanCapGeo, matDarkStone);
            lanCap.position.set(tipX, lanY + 0.16 * S, 0);
            const lanCore = makeMesh(`gateway_lantern_core_${tag}`, lanCoreGeo, matGlow, false);
            lanCore.position.set(tipX, lanY, 0);
            animGroup.add(lanFrame, lanCap, lanCore);
        }
        lanFrameGeo.dispose();
        lanCapGeo.dispose();
        lanCoreGeo.dispose();

        // Climbing silver vines hugging outer piers onto arch shoulders
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const vx = sx * (L.pierX + L.pierW * 0.44);
            const vinePts = [
                [vx + sx * 0.12 * S, pierBaseY + 0.10 * S, 0.36 * S],
                [vx + sx * 0.04 * S, pierBaseY + L.pierH * 0.34, 0.44 * S],
                [vx - sx * 0.04 * S, pierBaseY + L.pierH * 0.68, 0.38 * S],
                [sx * (L.pierX + 0.06 * S), pierTopY + 0.22 * S, 0.30 * S],
                [sx * (L.pierX * 0.72), archStartY + L.archRise * 0.68, 0.28 * S]
            ];
            const vineGeo = makeTaperedTube(vinePts, [0.065 * S, 0.055 * S, 0.046 * S, 0.038 * S, 0.022 * S], 18, 8, { normalHint: [0, 0, 1], capEnds: true });
            animGroup.add(makeMesh(`gateway_climbing_vine_${tag}`, vineGeo, matVine));
            vineGeo.dispose();
        }

        const foliageGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.78, scaleZ: 1.15 });
        for (const [fi, fx, fy, fz, fs] of [
            [1, L.pierX + 0.54 * S, L.plinthH + 0.16 * S, 0.72 * S, 1.0],
            [2, -(L.pierX + 0.52 * S), L.plinthH + 0.16 * S, -0.68 * S, 0.92],
            [3, L.pierX * 0.76, archStartY + L.archRise * 0.64, 0.24 * S, 0.74],
            [4, -(L.pierX * 0.80), pierTopY + 0.18 * S, 0.28 * S, 0.68]
        ]) {
            const puff = makeMesh(`gateway_foliage_puff_${fi}`, foliageGeo, matFoliage);
            puff.position.set(fx, fy, fz);
            puff.scale.setScalar(fs);
            puff.rotation.y = (rand() - 0.5) * 1.4;
            animGroup.add(puff);
        }
        foliageGeo.dispose();

        // Hero Asymmetry 1 (Left Plinth Wing): Moonstone Crystal Cluster
        const cryBase = makeMesh('gateway_crystal_collar', makeRoundedBox(0.74 * S, 0.20 * S, 0.74 * S, 0.05 * S, 2, 2.5), matDarkStone);
        placeOnPlinth(cryBase, plinthBase, { xRatio: 0.84, zRatio: 0.42, margin: 0.18 * S, embed: 0.03 * S });
        animGroup.add(cryBase);

        const crySpireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.19 * S, 1.28 * S, 6)));
        for (const [ci, ox, oz, hScale, rx, rz] of [
            [1, 0, 0, 1.0, 0.06, -0.08],
            [2, -0.18 * S, 0.12 * S, 0.68, 0.22, 0.18],
            [3, 0.16 * S, -0.14 * S, 0.54, -0.18, -0.22]
        ]) {
            const spire = makeMesh(`gateway_sentinel_crystal_${ci}`, crySpireGeo, matCrystal, false);
            spire.scale.set(0.85 + 0.15 * hScale, hScale, 0.85 + 0.15 * hScale);
            spire.position.set(cryBase.position.x + ox, cryBase.position.y + 0.56 * S * hScale, cryBase.position.z + oz);
            spire.rotation.set(rx, ci * 0.9, rz);
            animGroup.add(spire);
        }
        crySpireGeo.dispose();

        // Hero Asymmetry 2 (Right Plinth Wing): Elven Moon Brazier Pedestal
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.30 * S, 0.12 * S], [0.16 * S, 0.24 * S],
            [0.14 * S, 0.72 * S], [0.36 * S, 0.92 * S], [0.38 * S, 1.04 * S],
            [0.28 * S, 1.04 * S], [0.22 * S, 0.92 * S], [0, 0.90 * S]
        ], 16);
        const brazier = markNamedPart(makeMesh('gateway_moon_brazier', brazierGeo, matDarkStone));
        placeOnPlinth(brazier, plinthBase, { xRatio: -0.84, zRatio: 0.42, margin: 0.18 * S, embed: 0.03 * S });
        animGroup.add(brazier);
        brazierGeo.dispose();

        const ember = makeMesh('gateway_brazier_ember', makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 1)), matGlow, false);
        ember.position.set(brazier.position.x, brazier.position.y + 1.04 * S, brazier.position.z);
        animGroup.add(ember);
    }

    // 7. Mandatory Sockets & Walk-Through Analytical Colliders
    const totalTopY = crescentY + L.rCrescentOut + 0.22 * S;
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, totalTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.daisTopY + 1.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_gateway_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.daisTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.daisTopY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    for (const sx of [-1, 1]) {
        addCollider({
            name: `col_gateway_pier_${sx > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sx * L.pierX, pierBaseY + L.pierH * 0.5, 0],
            halfExtents: [L.pierW * 0.62, L.pierH * 0.52, L.pierD * 0.62],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_gateway_arch_crown', type: 'box', parentNode: animGroup,
        center: [0, archApexY + 0.55 * S, 0],
        halfExtents: [L.pierX + 0.35 * S, 0.95 * S, 0.58 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}