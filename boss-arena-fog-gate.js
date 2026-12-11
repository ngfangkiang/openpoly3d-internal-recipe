// Asset: boss_arena_fog_gate | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Monumental Gothic Boss Arena Fog Gate with swirling luminous barrier, clamped plinth braziers, and asymmetric censer/banner accents.
export const meta = {
    id: 'boss_arena_fog_gate',
    name: 'Boss Arena Fog Gate',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_barrier', 'night_glow', 'equippable_sockets'],
    sceneTags: ['gothic', 'boss_gate', 'fog_wall', 'archway', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ashen_gold', options: ['ashen_gold', 'abyssal_amethyst', 'frost_cinder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        hasBraziersAndChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ashen Gold Fog Gate', values: { colorway: 'ashen_gold', accentColor: '', gateWidth: 3.6, hasBraziersAndChains: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Threshold Arch', values: { colorway: 'ashen_gold', accentColor: '', gateWidth: 3.0, hasBraziersAndChains: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cathedral Boss Portal', values: { colorway: 'abyssal_amethyst', accentColor: '', gateWidth: 4.4, hasBraziersAndChains: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Lit Boss Veil', values: { colorway: 'frost_cinder', accentColor: '#FF9E2C', gateWidth: 3.8, hasBraziersAndChains: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ruined Archway', values: { colorway: 'abyssal_amethyst', accentColor: '#FF3B6B', gateWidth: 4.0, hasBraziersAndChains: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_iron_brazier_stand', 'runed_boss_altar_plinth', 'spectral_knight_statue', 'cathedral_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ashen_gold', 'abyssal_amethyst', 'frost_cinder'], 'ashen_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateWidth = clamp(options.gateWidth, 3.0, 4.4, 3.6);
    const hasBraziersAndChains = options.hasBraziersAndChains !== undefined ? Boolean(options.hasBraziersAndChains) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateWidth, hasBraziersAndChains, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ashen_gold: {
            stone: '#5E6570', stoneTrim: '#7D8591', banner: '#8C2D3B',
            iron: '#323842', brass: '#D4A24C',
            fog: '#F5C96B', ember: '#FF9E2C',
            fogRamp: ['#2A1D0E', '#9C6B24', '#F5C96B', '#FFF6D8']
        },
        abyssal_amethyst: {
            stone: '#4D5161', stoneTrim: '#6E7287', banner: '#4E2A6E',
            iron: '#2B303B', brass: '#C49A52',
            fog: '#B86BFF', ember: '#FF3B6B',
            fogRamp: ['#1E0F2E', '#672E9E', '#B86BFF', '#F4E3FF']
        },
        frost_cinder: {
            stone: '#586470', stoneTrim: '#7E8E9E', banner: '#284C6E',
            iron: '#303945', brass: '#CFA663',
            fog: '#66E3FF', ember: '#FF9E2C',
            fogRamp: ['#0E2430', '#237B9E', '#66E3FF', '#E6FBFF']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ashen_gold;
    const fogHex = resolveHex(accentColor, pal.fog);
    const emberHex = resolveHex(accentColor, pal.ember);

    const openW = gateWidth * 0.56 * S;
    const pierW = 0.78 * S;
    const pierD = 0.94 * S;
    const plinthH = 0.26 * S;
    const upperPlinthH = 0.16 * S;
    const deckY = plinthH + upperPlinthH - 0.02 * S;
    const pierH = 2.45 * S;
    const springY = deckY + pierH;
    const archRise = 1.28 * S;
    const archThick = 0.58 * S;
    const crownTopY = springY + archRise + archThick + 0.34 * S;

    const L = strictLayout({
        S,
        plinthW: (gateWidth + 2.15) * S,
        plinthH,
        plinthD: 3.15 * S,
        upperPlinthW: (gateWidth + 1.45) * S,
        upperPlinthH,
        upperPlinthD: 2.35 * S,
        deckY,
        openW,
        pierW,
        pierH,
        pierD,
        pierCenterX: openW * 0.5 + pierW * 0.5,
        buttressW: 0.46 * S,
        buttressH: 1.95 * S,
        buttressD: 1.18 * S,
        springY,
        archRise,
        archThick,
        crownTopY,
        hasBraziersAndChains
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weatherPreset = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherPreset
    });
    const matStoneTrim = makeMat('mat_gate_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.80, metalness: 0.04, microKind: 'stone', weathering: weatherPreset
    });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });

    const fogTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 19, colorRamp: pal.fogRamp
    });
    const matFogVeil = makeMat('mat_gate_fog_veil', 'emissive_core', {
        color: fogHex, roughness: 0.20, metalness: 0.04,
        map: fogTex, transparent: true, opacity: 0.86, depthWrite: false,
        emissive: fogHex, emissiveIntensity: nightMode ? 1.15 : 0.55,
        dayEmissive: fogHex, dayEmissiveIntensity: 0.55,
        nightEmissive: fogHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    registerMaterialEffect(matFogVeil, { scrollUV: [0.05, 0.14], pulseHz: 0.45, pulseAmpRange: [0.78, 1.22] });

    const matFogWisp = makeMat('mat_gate_fog_wisp', 'emissive_core', {
        color: fogHex, roughness: 0.18, metalness: 0.05,
        emissive: fogHex, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: fogHex, dayEmissiveIntensity: 0.42,
        nightEmissive: fogHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matEmber = makeMat('mat_gate_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ashen_gold;
        const fHex = rHex(applied.accentColor, p.fog);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.stoneTrim);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_fog_veil) {
            matByName.mat_gate_fog_veil.color.set(fHex);
            setDayEmissive(matByName.mat_gate_fog_veil, fHex, 0.55);
            setNightEmissive(matByName.mat_gate_fog_veil, fHex, 1.15);
        }
        if (matByName.mat_gate_fog_wisp) {
            matByName.mat_gate_fog_wisp.color.set(fHex);
            setDayEmissive(matByName.mat_gate_fog_wisp, fHex, 0.42);
            setNightEmissive(matByName.mat_gate_fog_wisp, fHex, 1.35);
        }
        if (matByName.mat_gate_ember) {
            matByName.mat_gate_ember.color.set(eHex);
            setDayEmissive(matByName.mat_gate_ember, eHex, 0.48);
            setNightEmissive(matByName.mat_gate_ember, eHex, 1.65);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Threshold Stairs (Zero Coplanar Z-Fighting)
    const plinthBase = markNamedPart(makeMesh('gate_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, smoothVal), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpper = markNamedPart(makeMesh('gate_plinth_upper', makeRoundedBox(L.upperPlinthW, L.upperPlinthH, L.upperPlinthD, 0.05 * S, 2, smoothVal), matStoneTrim));
    plinthUpper.position.set(0, L.plinthH + L.upperPlinthH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthUpper);

    const stepW = L.openW + 0.52 * S;
    const stepD = 0.46 * S;
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const step = makeMesh(`gate_threshold_step_${tag}`, makeRoundedBox(stepW, L.upperPlinthH * 0.68, stepD, 0.03 * S, 2, smoothVal), matStoneTrim);
        step.position.set(0, L.plinthH + L.upperPlinthH * 0.34 - 0.012 * S, sz * (L.upperPlinthD * 0.5 + stepD * 0.42));
        animGroup.add(step);
    }

    // 2. Twin Gothic Piers, Plinth Bases, Capitals, Quoins & Flanking Buttresses
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.06 * S, 2, smoothVal, 0.94);
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16 * S, 0.34 * S, L.pierD + 0.16 * S, 0.04 * S, 2, smoothVal));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.20 * S, 0.26 * S, L.pierD + 0.20 * S, 0.04 * S, 2, smoothVal));
    const buttressGeo = makeRoundedBox(L.buttressW, L.buttressH, L.buttressD, 0.05 * S, 2, smoothVal, 0.88);
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.10 * S, 0.18 * S, L.buttressD + 0.10 * S, 0.03 * S, 2, smoothVal));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, L.pierD + 0.08 * S, 0.025 * S, 1, 2.5));
    const rearNicheGeo = makeRecessedPanel(0.44 * S, 1.12 * S, 0.16 * S, 0.06 * S, 0.09 * S, 0.015 * S, { face: '-z' });

    const rPinBase = 0.16 * S;
    const pinnacleGeo = makeLatheProfile([
        [0, 0], [rPinBase, 0], [rPinBase * 1.05, 0.08 * S], [rPinBase * 0.78, 0.16 * S],
        [rPinBase * 0.62, 0.56 * S], [rPinBase * 0.18, 0.94 * S], [rPinBase * 0.28, 1.02 * S],
        [rPinBase * 0.06, 1.14 * S], [0, 1.16 * S]
    ], 8);

    let pierL = null;
    let pierR = null;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const px = sgn * L.pierCenterX;
        const pier = markNamedPart(makeMesh(`gate_pier_${side}`, pierGeo, matStone));
        pier.position.set(px, L.deckY + L.pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier; else pierR = pier;

        const pBase = makeMesh(`gate_pier_base_${side}`, pierBaseGeo, matStoneTrim);
        pBase.position.set(px, L.deckY + 0.17 * S, 0);
        const pCap = makeMesh(`gate_pier_cap_${side}`, pierCapGeo, matStoneTrim);
        pCap.position.set(px, L.springY - 0.08 * S, 0);
        animGroup.add(pBase, pCap);

        const bx = sgn * (L.pierCenterX + L.pierW * 0.5 + L.buttressW * 0.38);
        const buttress = markNamedPart(makeMesh(`gate_buttress_${side}`, buttressGeo, matStone));
        buttress.position.set(bx, L.deckY + L.buttressH * 0.5, 0);
        const bCap = makeMesh(`gate_buttress_cap_${side}`, buttressCapGeo, matStoneTrim);
        bCap.position.set(bx, L.deckY + L.buttressH + 0.06 * S, 0);
        const pin = markNamedPart(makeMesh(`gate_pinnacle_${side}`, pinnacleGeo, matStoneTrim));
        pin.position.set(bx, L.deckY + L.buttressH + 0.13 * S, 0);
        animGroup.add(buttress, bCap, pin);

        for (let q = 0; q < 3; q++) {
            const quoin = makeMesh(`gate_quoin_${side}_${q + 1}`, quoinGeo, matStoneTrim);
            quoin.position.set(px + sgn * (L.pierW * 0.44), L.deckY + (0.62 + q * 0.62) * S, 0);
            animGroup.add(quoin);
        }

        const rearNiche = makeMesh(`gate_rear_niche_${side}`, rearNicheGeo, matStoneTrim);
        rearNiche.position.set(px, L.deckY + 1.24 * S, -(L.pierD * 0.5 + 0.015 * S));
        animGroup.add(rearNiche);
    }
    pierGeo.dispose(); pierBaseGeo.dispose(); pierCapGeo.dispose();
    buttressGeo.dispose(); buttressCapGeo.dispose(); quoinGeo.dispose();
    rearNicheGeo.dispose(); pinnacleGeo.dispose();

    // 3. Sculpted Pointed Gothic Archway, Hood Molding, Keystone & Portcullis Spikes
    const evalGothicArchPts = (halfW, rise, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = t * Math.PI * 0.5;
            pts.push([-halfW * Math.cos(ang), rise * Math.pow(Math.sin(ang), 0.85)]);
        }
        for (let i = 1; i <= segs; i++) {
            const t = i / segs;
            const ang = (1 - t) * Math.PI * 0.5;
            pts.push([halfW * Math.cos(ang), rise * Math.pow(Math.sin(ang), 0.85)]);
        }
        return pts;
    };

    const innerHalfW = L.openW * 0.5;
    const outerHalfW = L.pierCenterX + L.pierW * 0.48;
    const outerArchPts = evalGothicArchPts(outerHalfW, L.archRise + L.archThick, 10);
    const innerArchPts = evalGothicArchPts(innerHalfW, L.archRise, 10);
    const archBandPts = [...outerArchPts, ...innerArchPts.slice().reverse()];

    const archOuterGeo = makeBeveledExtrude(archBandPts, L.pierD - 0.04 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const archOuter = markNamedPart(makeMesh('gate_arch_outer', archOuterGeo, matStone));
    archOuter.position.set(0, L.springY - 0.04 * S, 0);
    animGroup.add(archOuter);

    const hoodOuterPts = evalGothicArchPts(outerHalfW + 0.14 * S, L.archRise + L.archThick + 0.16 * S, 10);
    const hoodInnerPts = evalGothicArchPts(outerHalfW - 0.16 * S, L.archRise + L.archThick - 0.14 * S, 10);
    const hoodPts = [...hoodOuterPts, ...hoodInnerPts.slice().reverse()];
    const archHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.pierD + 0.12 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    const archHood = markNamedPart(makeMesh('gate_arch_hood', archHoodGeo, matStoneTrim));
    archHood.position.set(0, L.springY - 0.04 * S, 0);
    animGroup.add(archHood);

    const keystone = markNamedPart(makeMesh('gate_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.68 * S, L.pierD + 0.24 * S, 0.04 * S, 2, smoothVal, 1.18)), matStoneTrim));
    keystone.position.set(0, L.springY + L.archRise + L.archThick * 0.48, 0);
    animGroup.add(keystone);

    const crownFinial = markNamedPart(makeMesh('gate_crown_spire', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S], [0.15 * S, 0.16 * S],
        [0.10 * S, 0.46 * S], [0.16 * S, 0.56 * S], [0.05 * S, 0.82 * S], [0, 0.86 * S]
    ], 8), matIron));
    crownFinial.position.set(0, L.springY + L.archRise + L.archThick + 0.06 * S, 0);
    animGroup.add(crownFinial);

    const crestMat = makeCanvasDecal('mat_gate_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: fogHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('gate_keystone_crest_f', keystone, crestMat, [0.42 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
    mountSurfaceDecal('gate_keystone_crest_b', keystone, crestMat, [0.42 * S, 0.46 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

    const spikeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.14 * S], [0.012 * S, 0.34 * S], [0, 0.38 * S]], 6);
    for (let k = -2; k <= 2; k++) {
        const frac = k / 2.6;
        const sx = frac * innerHalfW * 0.72;
        const ang = Math.acos(clamp(Math.abs(sx) / innerHalfW, 0, 1, 0));
        const soffitY = L.springY + L.archRise * Math.pow(Math.sin(ang), 0.85);
        const spike = makeMesh(`gate_portcullis_spike_${k + 3}`, spikeGeo, matIron);
        spike.position.set(sx, soffitY + 0.05 * S, 0);
        spike.rotation.x = Math.PI;
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    // Rear iron tie-bar for back_34 architectural depth
    makeStrutBetween('gate_rear_iron_tie', [-L.pierCenterX, L.springY - 0.24 * S, -(L.pierD * 0.5 + 0.03 * S)], [L.pierCenterX, L.springY - 0.24 * S, -(L.pierD * 0.5 + 0.03 * S)], 0.045 * S, matIron, { parent: animGroup, embed: 0.05 * S });

    // 4. Luminous Boss Arena Fog Barrier & Swirling Mist Tendrils
    const veilHalfW = innerHalfW + 0.04 * S;
    const veilPts = [[-veilHalfW, 0], ...evalGothicArchPts(veilHalfW, L.archRise + 0.04 * S, 12).map(([x, y]) => [x, y + L.pierH]), [veilHalfW, 0]];
    const fogVeilGeo = makeBeveledExtrude(veilPts, 0.09 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.01 * S });
    const fogVeil = markNamedPart(makeMesh('boss_fog_veil', fogVeilGeo, matFogVeil, false));
    fogVeil.position.set(0, L.deckY - 0.02 * S, 0);
    animGroup.add(fogVeil);

    const mistBase = makeMesh('boss_fog_threshold_mist', makeRoundedBox(L.openW + 0.12 * S, 0.14 * S, 0.34 * S, 0.05 * S, 2, 2.2), matFogWisp, false);
    mistBase.position.set(0, L.deckY + 0.05 * S, 0);
    animGroup.add(mistBase);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wispPts = [
            [sgn * (innerHalfW - 0.06 * S), L.deckY + 0.10 * S, 0.07 * S],
            [sgn * (innerHalfW - 0.14 * S), L.deckY + L.pierH * 0.45, 0.11 * S],
            [sgn * (innerHalfW - 0.08 * S), L.springY - 0.10 * S, 0.08 * S],
            [sgn * (innerHalfW * 0.52), L.springY + L.archRise * 0.62, 0.07 * S],
            [sgn * 0.08 * S, L.springY + L.archRise - 0.08 * S, 0.06 * S]
        ];
        const wisp = makeMesh(`boss_fog_wisp_${side}`, makeTaperedTube(wispPts, [0.065 * S, 0.052 * S, 0.044 * S, 0.032 * S, 0.012 * S], 18, 6, { profile: 'ribbon', aspect: 1.5 }), matFogWisp, false);
        animGroup.add(wisp);
    }

    // 5. Structure Knob: Clamped Plinth Braziers, Asymmetric Hanging Censer (+X) & Tattered Banner (-X)
    if (hasBraziersAndChains) {
        const brazPedGeo = makeRoundedBox(0.46 * S, 0.44 * S, 0.46 * S, 0.04 * S, 2, smoothVal, 0.88);
        const rBowl = 0.28 * S;
        const brazBowlGeo = makeLatheProfile([
            [0, 0], [rBowl * 0.48, 0], [rBowl * 0.58, 0.06 * S], [rBowl * 0.96, 0.18 * S],
            [rBowl * 1.04, 0.26 * S], [rBowl * 0.86, 0.28 * S], [rBowl * 0.72, 0.16 * S], [0, 0.14 * S]
        ], 10);
        const flameGeo = makeFaceted(makeSmoothBlob(0.17 * S, { wSeg: 8, hSeg: 7, amp: 0.24, scaleX: 0.88, scaleY: 1.45, scaleZ: 0.88, seed: 42 }));

        const brazXMax = L.plinthW * 0.5 - 0.34 * S;
        const brazX = Math.min(L.pierCenterX + L.pierW * 0.18, brazXMax);
        const brazZ = L.plinthD * 0.5 - 0.42 * S;

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const bx = sgn * brazX;
            const ped = markNamedPart(makeMesh(`brazier_pedestal_${side}`, brazPedGeo, matStoneTrim));
            ped.position.set(bx, L.plinthH + 0.20 * S, brazZ);
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${side}`, brazBowlGeo, matIron));
            bowl.position.set(bx, L.plinthH + 0.41 * S, brazZ);
            const flame = makeMesh(`brazier_ember_${side}`, flameGeo, matEmber, false);
            flame.position.set(bx, L.plinthH + 0.68 * S, brazZ);
            animGroup.add(ped, bowl, flame);
        }
        brazPedGeo.dispose(); brazBowlGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetry 1 (+X Left Pier): Forged Jib Arm + Twin-Chain Hanging Iron Censer
        const jibBaseX = L.pierCenterX + L.pierW * 0.44;
        const jibTipX = jibBaseX + 0.62 * S;
        const jibY = L.springY - 0.22 * S;
        const jibZ = 0.28 * S;
        makeStrutBetween('censer_jib_arm', [jibBaseX - 0.04 * S, jibY, jibZ], [jibTipX, jibY + 0.08 * S, jibZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('censer_jib_brace', [jibBaseX - 0.04 * S, jibY - 0.42 * S, jibZ], [jibTipX - 0.12 * S, jibY + 0.04 * S, jibZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('censer_chain', [jibTipX - 0.06 * S, jibY + 0.06 * S, jibZ], [jibTipX - 0.06 * S, jibY - 0.64 * S, jibZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const censerBody = markNamedPart(makeMesh('hanging_iron_censer', makeLatheProfile([
            [0, 0], [0.06 * S, 0.04 * S], [0.16 * S, 0.16 * S], [0.18 * S, 0.30 * S],
            [0.12 * S, 0.42 * S], [0.04 * S, 0.48 * S], [0, 0.50 * S]
        ], 8), matIron));
        censerBody.position.set(jibTipX - 0.06 * S, jibY - 1.10 * S, jibZ);
        const censerCore = makeMesh('hanging_censer_ember', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.15 }), matEmber, false);
        censerCore.position.set(jibTipX - 0.06 * S, jibY - 0.88 * S, jibZ);
        animGroup.add(censerBody, censerCore);

        // Hero Asymmetry 2 (-X Right Pier): Tattered Gothic Banner + Weathered Rune Cairn Stones
        const banX = -(L.pierCenterX + 0.02 * S);
        const banTopY = L.springY - 0.30 * S;
        const banZ = L.pierD * 0.5 + 0.09 * S;
        makeStrutBetween('banner_crossbar', [banX - 0.32 * S, banTopY, banZ], [banX + 0.32 * S, banTopY, banZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_pin_l', [banX - 0.24 * S, banTopY, L.pierD * 0.5 - 0.04 * S], [banX - 0.24 * S, banTopY, banZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_pin_r', [banX + 0.24 * S, banTopY, L.pierD * 0.5 - 0.04 * S], [banX + 0.24 * S, banTopY, banZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const bannerMesh = markNamedPart(makeMesh('gate_right_banner', makeSubdividedSheet(0.50 * S, 1.38 * S, 0.024 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            wrapCurvX: 0.45, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        }), matBanner));
        bannerMesh.position.set(banX, banTopY - 0.02 * S, banZ + 0.01 * S);
        animGroup.add(bannerMesh);

        const cairnX = -Math.min(L.pierCenterX + L.pierW * 0.55, L.plinthW * 0.5 - 0.36 * S);
        const cairnZ = -(L.plinthD * 0.5 - 0.44 * S);
        const rock1 = makeMesh('cairn_stone_base', makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 7 })), matStone);
        rock1.position.set(cairnX, L.plinthH + 0.14 * S, cairnZ);
        rock1.rotation.y = (rand() - 0.5) * 0.12;
        const rock2 = makeMesh('cairn_stone_top', makeFaceted(makeSmoothBlob(0.15 * S, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.05, scaleY: 0.82, scaleZ: 0.95, seed: 13 })), matStoneTrim);
        rock2.position.set(cairnX + 0.04 * S, L.plinthH + 0.32 * S, cairnZ - 0.02 * S);
        rock2.rotation.z = 0.05;
        animGroup.add(rock1, rock2);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 - 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.springY + L.archRise * 0.25, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierL, { name: 'col_gate_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_gate_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archOuter, { name: 'col_gate_arch_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}