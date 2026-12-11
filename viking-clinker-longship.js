// Asset: viking_clinker_longship | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Blueprint: Clinker-built Viking longship with lapstrake oak hull, carved dragon prow,
// articulated yardarm/sail, starboard steering oar, shield racks, oars & bow lantern.

export const meta = {
    id: 'viking_clinker_longship',
    name: 'Viking Clinker-Built Longship',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['maritime_vessel', 'articulated_rudder', 'articulated_yardarm', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['viking', 'nordic', 'longship', 'clinker', 'ship', 'boat', 'maritime', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_crimson', options: ['fjord_crimson', 'raven_midnight', 'emerald_skald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.4, step: 0.5 },
        hasFullSail: { type: 'boolean', group: 'structure', default: true },
        hasShieldRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fjord Crimson Raider', values: { colorway: 'fjord_crimson', accentColor: '', hullLength: 7.4, hasFullSail: true, hasShieldRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coastal Knarr', values: { colorway: 'emerald_skald', accentColor: '', hullLength: 6.4, hasFullSail: false, hasShieldRack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Dragon Drakkar', values: { colorway: 'fjord_crimson', accentColor: '', hullLength: 8.4, hasFullSail: true, hasShieldRack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Raven Drakkar', values: { colorway: 'raven_midnight', accentColor: '#00E5FF', hullLength: 7.4, hasFullSail: true, hasShieldRack: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shielded Rowing Galley', values: { colorway: 'emerald_skald', accentColor: '#FF9E2C', hullLength: 7.9, hasFullSail: false, hasShieldRack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_mead_hall', 'viking_wooden_pier', 'nordic_runestone_shrine', 'viking_raider_warrior'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSubdividedSheet,
        makeVaultedChestBox, makeFuselageCockpitSection, makeCreatureHeadLoft,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_crimson', 'raven_midnight', 'emerald_skald'], 'fjord_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.4, 8.4, 7.4);
    const hasFullSail = options.hasFullSail !== undefined ? Boolean(options.hasFullSail) : true;
    const hasShieldRack = options.hasShieldRack !== undefined ? Boolean(options.hasShieldRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFullSail, hasShieldRack, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fjord_crimson: {
            oak: '#875832', darkOak: '#4E311B', pine: '#BA8B57',
            sailCream: '#F4EBD6', sailStripe: '#B8323E', shieldAlt: '#D4A24C',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        raven_midnight: {
            oak: '#5E4636', darkOak: '#34261E', pine: '#8D735B',
            sailCream: '#E5E1D8', sailStripe: '#283F5C', shieldAlt: '#5A789A',
            brass: '#C9A255', glow: '#00E5FF'
        },
        emerald_skald: {
            oak: '#7C5A34', darkOak: '#49331C', pine: '#C2955E',
            sailCream: '#F5EEDB', sailStripe: '#2E6E4B', shieldAlt: '#C98A3A',
            brass: '#D8AB4E', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fjord_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = hullLength * 0.5 * S;
    const beamHalfW = 1.08 * S;
    const keelBaseY = 0.08 * S;
    const deckY = 0.50 * S;
    const gunwaleMidY = 1.02 * S;
    const mastZ = 0.12 * S;
    const mastH = 4.65 * S;
    const mastTopY = deckY + mastH;
    const yardY = deckY + mastH * 0.78;
    const yardHalfW = 1.92 * S;
    const rudderZ = -halfL * 0.62;
    const rudderX = beamHalfW * 0.78;
    const rudderY = 0.92 * S;
    const lanternX = 0.24 * S;
    const lanternZ = halfL * 0.76;
    const lanternHookY = 1.88 * S;

    const L = strictLayout({
        S, halfL, beamHalfW, keelBaseY, deckY, gunwaleMidY,
        mastZ, mastH, mastTopY, yardY, yardHalfW,
        rudderX, rudderY, rudderZ,
        lanternX, lanternZ, lanternHookY,
        rMastBase: 0.105 * S, rMastTop: 0.058 * S,
        rShield: 0.31 * S, shieldCountPerSide: hullLength >= 7.8 ? 6 : 5,
        oarPairs: hullLength >= 7.8 ? 5 : 4,
        hasFullSail, hasShieldRack
    });

    const matOak = makeMat('mat_ship_oak', 'wood_natural', { color: pal.oak, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matDarkOak = makeMat('mat_ship_dark_oak', 'wood_natural', { color: pal.darkOak, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matPine = makeMat('mat_ship_pine', 'wood_natural', { color: pal.pine, roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matSailCream = makeMat('mat_ship_sail_cream', 'cloth_accent', { color: pal.sailCream, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matSailStripe = makeMat('mat_ship_sail_stripe', 'cloth_accent', { color: pal.sailStripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matShieldAlt = makeMat('mat_ship_shield_alt', 'primary_surface', { color: pal.shieldAlt, roughness: 0.56, metalness: 0.08, microKind: 'wood' });
    const matRope = makeMat('mat_ship_rope', 'secondary_trim', { color: '#A89166', roughness: 0.90, metalness: 0.01, microKind: 'woven_basket' });
    const matIron = makeMat('mat_ship_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_ship_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_oak) matByName.mat_ship_oak.color.set(p.oak);
        if (matByName.mat_ship_dark_oak) matByName.mat_ship_dark_oak.color.set(p.darkOak);
        if (matByName.mat_ship_pine) matByName.mat_ship_pine.color.set(p.pine);
        if (matByName.mat_ship_sail_cream) matByName.mat_ship_sail_cream.color.set(p.sailCream);
        if (matByName.mat_ship_sail_stripe) matByName.mat_ship_sail_stripe.color.set(p.sailStripe);
        if (matByName.mat_ship_shield_alt) matByName.mat_ship_shield_alt.color.set(p.shieldAlt);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_lantern_glow) {
            matByName.mat_ship_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_ship_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_ship_lantern_glow, g, 1.55);
        }
    });

    const evalBeamHalfW = (u) => {
        const s = Math.sin(clamp(u, 0, 1, 0.5) * Math.PI);
        return Math.max(0.06 * S, L.beamHalfW * Math.pow(s, 0.62));
    };
    const evalSheerY = (u) => {
        const d = (u - 0.5) * 2;
        return L.gunwaleMidY + d * d * 0.56 * S;
    };
    const evalBellyY = (u) => {
        const d = (u - 0.5) * 2;
        return L.keelBaseY + Math.pow(Math.abs(d), 2.6) * 0.52 * S;
    };

    const hullPts = [];
    const hullStations = [];
    const hullSteps = 12;
    for (let i = 0; i <= hullSteps; i++) {
        const u = i / hullSteps;
        const z = -L.halfL + u * L.halfL * 2;
        const hw = evalBeamHalfW(u);
        const topY = evalSheerY(u);
        const botY = evalBellyY(u);
        const isClosedEnd = (i === 0 || i === 1 || i === hullSteps - 1 || i === hullSteps);
        const innerHW = Math.max(0.03 * S, hw - 0.11 * S);
        const floorY = Math.max(botY + 0.10 * S, L.deckY);
        const sec = makeFuselageCockpitSection(
            hw * 0.94, topY, isClosedEnd ? topY : floorY, botY, innerHW,
            { chineY: botY + (topY - botY) * 0.36, sillWidth: 0.085 * S, bellyWidthRatio: 0.34, closed: isClosedEnd, crownY: topY + 0.02 * S }
        );
        hullPts.push([0, 0, z]);
        hullStations.push({ t: u, profile: sec, scaleX: 1, scaleY: 1 });
    }
    const innerHullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(24, 16), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const innerHullMesh = markNamedPart(makeMesh('longship_hull_core', innerHullGeo, matDarkOak));
    animGroup.add(innerHullMesh);
    innerHullGeo.dispose();

    const strakeCount = 5;
    for (let k = 0; k < strakeCount; k++) {
        const hFrac = 0.14 + (k / (strakeCount - 1)) * 0.80;
        const lapOut = (k - 1.5) * 0.020 * S;
        const strakeMat = (k % 2 === 0) ? matOak : matDarkOak;
        for (const sgn of [-1, 1]) {
            const pts = [];
            const rads = [];
            for (let i = 0; i <= 14; i++) {
                const u = 0.03 + (i / 14) * 0.94;
                const z = -L.halfL + u * L.halfL * 2;
                const hw = evalBeamHalfW(u);
                const topY = evalSheerY(u);
                const botY = evalBellyY(u);
                const y = botY + (topY - botY) * hFrac;
                const flare = 0.50 + 0.50 * Math.pow(hFrac, 0.65);
                const x = sgn * (hw * flare + lapOut + 0.014 * S);
                pts.push([x, y, z]);
                const endTaper = 0.55 + 0.45 * Math.sin(u * Math.PI);
                rads.push(0.115 * S * endTaper);
            }
            const strakeGeo = makeTaperedTube(pts, rads, lodSeg(22, 14), 6, {
                profile: 'rect', aspect: 0.32, normalHint: [sgn, 0, 0], capEnds: true
            });
            animGroup.add(makeMesh(`clinker_strake_${k + 1}_${sgn > 0 ? 'l' : 'r'}`, strakeGeo, strakeMat));
            strakeGeo.dispose();
        }
    }

    for (const sgn of [-1, 1]) {
        const railPts = [];
        for (let i = 0; i <= 12; i++) {
            const u = 0.04 + (i / 12) * 0.92;
            const z = -L.halfL + u * L.halfL * 2;
            railPts.push([sgn * (evalBeamHalfW(u) + 0.035 * S), evalSheerY(u) + 0.035 * S, z]);
        }
        const railGeo = makeTaperedTube(railPts, 0.055 * S, lodSeg(20, 12), 6, {
            profile: 'rect', aspect: 1.15, normalHint: [sgn, 0, 0], capEnds: true
        });
        animGroup.add(makeMesh(`gunwale_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkOak));
        railGeo.dispose();
    }

    const keelPts = [
        [0, evalSheerY(0) + 0.95 * S, -L.halfL - 0.18 * S],
        [0, evalSheerY(0) + 0.25 * S, -L.halfL - 0.08 * S],
        [0, L.keelBaseY + 0.26 * S, -L.halfL * 0.82],
        [0, L.keelBaseY, -L.halfL * 0.56],
        [0, L.keelBaseY, 0],
        [0, L.keelBaseY, L.halfL * 0.56],
        [0, L.keelBaseY + 0.26 * S, L.halfL * 0.82],
        [0, evalSheerY(1) + 0.25 * S, L.halfL + 0.08 * S],
        [0, evalSheerY(1) + 0.92 * S, L.halfL + 0.16 * S]
    ];
    const keelRads = [0.068 * S, 0.095 * S, 0.115 * S, 0.125 * S, 0.125 * S, 0.125 * S, 0.115 * S, 0.095 * S, 0.072 * S];
    const keelGeo = makeTaperedTube(keelPts, keelRads, lodSeg(28, 18), 6, {
        profile: 'rect', aspect: 0.62, normalHint: [1, 0, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('longship_keel_spine', keelGeo, matDarkOak)));
    keelGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.16 * S, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const [ci, cz] of [[1, -L.halfL * 0.36], [2, L.halfL * 0.36]]) {
        const chock = makeMesh(`beaching_skid_${ci}`, cradleGeo, matDarkOak);
        chock.position.set(0, 0.08 * S, cz);
        animGroup.add(chock);
    }
    cradleGeo.dispose();

    const deckPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamHalfW * 1.44, 0.07 * S, L.halfL * 1.38, 0.02 * S, 2, 2.5));
    const deckPlank = makeMesh('longship_deck_floor', deckPlankGeo, matPine);
    deckPlank.position.set(0, L.deckY + 0.01 * S, 0);
    animGroup.add(deckPlank);
    deckPlankGeo.dispose();

    const mastPartner = markNamedPart(makeMesh('mast_partner_block', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.22 * S, 1.04 * S, 0.04 * S, 2, 2.5)), matDarkOak));
    mastPartner.position.set(0, L.deckY + 0.12 * S, L.mastZ);
    animGroup.add(mastPartner);

    const thwartFracList = [-0.50, -0.24, 0.28, 0.52];
    for (let ti = 0; ti < thwartFracList.length; ti++) {
        const tz = thwartFracList[ti] * L.halfL;
        const u = (tz + L.halfL) / (L.halfL * 2);
        const spanW = Math.max(0.70 * S, evalBeamHalfW(u) * 1.78);
        const thwart = makeMesh(`rowing_thwart_${ti + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.075 * S, 0.28 * S, 0.018 * S, 1, 2.6)), matPine);
        thwart.position.set(0, L.deckY + 0.28 * S, tz);
        animGroup.add(thwart);

        const ribGeo = makeRoundedBox(spanW + 0.04 * S, 0.09 * S, 0.09 * S, 0.016 * S, 1, 2.5);
        const rib = makeMesh(`hull_rib_${ti + 1}`, ribGeo, matDarkOak);
        rib.position.set(0, L.deckY + 0.05 * S, tz);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const bowTopY = evalSheerY(1) + 0.88 * S;
    const bowTipZ = L.halfL + 0.14 * S;
    const neckPts = [
        [0, bowTopY - 0.10 * S, bowTipZ - 0.02 * S],
        [0, bowTopY + 0.42 * S, bowTipZ + 0.18 * S],
        [0, bowTopY + 0.84 * S, bowTipZ + 0.06 * S],
        [0, bowTopY + 1.06 * S, bowTipZ + 0.22 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.115 * S, 0.105 * S, 0.092 * S, 0.080 * S], lodSeg(14, 10), 8, {
        profile: 'd_trim', aspect: 1.18, normalHint: [0, 0, 1], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('dragon_prow_neck', neckGeo, matOak)));
    neckGeo.dispose();

    const neckCollar = makeMesh('dragon_prow_collar', makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.135 * S, 0.05 * S], [0.125 * S, 0.10 * S], [0, 0.10 * S]
    ], 12), matBrass);
    neckCollar.position.set(0, bowTopY + 0.02 * S, bowTipZ + 0.04 * S);
    neckCollar.rotation.x = 0.34;
    animGroup.add(neckCollar);

    const dragonHeadGeo = makeCreatureHeadLoft({
        headProfile: 'draconic', headLen: 0.62 * S, craniumW: 0.24 * S, craniumH: 0.22 * S,
        snoutW: 0.15 * S, snoutH: 0.13 * S, snoutDrop: 0.03 * S, browRidge: 0.04 * S, tubularSeg: 12, radialSeg: 10
    });
    const dragonHead = markNamedPart(makeMesh('dragon_prow_head', dragonHeadGeo, matOak));
    dragonHead.position.set(0, bowTopY + 1.04 * S, bowTipZ + 0.20 * S);
    dragonHead.rotation.x = 0.14;
    animGroup.add(dragonHead);
    dragonHeadGeo.dispose();

    const crestPts = [
        [0, -0.02 * S], [0.18 * S, 0.16 * S], [0.08 * S, 0.22 * S],
        [0.24 * S, 0.42 * S], [0.10 * S, 0.48 * S], [0.18 * S, 0.68 * S],
        [0.02 * S, 0.72 * S], [-0.04 * S, 0.30 * S]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.045 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S });
    const dragonCrest = makeMesh('dragon_prow_crest', crestGeo, matBrass);
    dragonCrest.position.set(0, bowTopY + 0.36 * S, bowTipZ + 0.05 * S);
    dragonCrest.rotation.y = Math.PI;
    animGroup.add(dragonCrest);
    crestGeo.dispose();

    const hornGeo = makeLatheProfile([[0.032 * S, 0], [0.022 * S, 0.14 * S], [0.006 * S, 0.28 * S], [0, 0.29 * S]], 8);
    const eyeGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`dragon_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass);
        horn.position.set(sgn * 0.085 * S, bowTopY + 1.15 * S, bowTipZ + 0.18 * S);
        horn.rotation.set(-0.68, 0, -sgn * 0.36);
        const dEye = makeMesh(`dragon_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
        dEye.position.set(sgn * 0.105 * S, bowTopY + 1.07 * S, bowTipZ + 0.36 * S);
        animGroup.add(horn, dEye);
    }
    hornGeo.dispose();
    eyeGeo.dispose();

    const sternTopY = evalSheerY(0) + 0.90 * S;
    const sternTipZ = -L.halfL - 0.16 * S;
    const tailPts = [
        [0, sternTopY - 0.08 * S, sternTipZ + 0.02 * S],
        [0, sternTopY + 0.34 * S, sternTipZ - 0.16 * S],
        [0, sternTopY + 0.66 * S, sternTipZ - 0.04 * S],
        [0, sternTopY + 0.72 * S, sternTipZ + 0.22 * S],
        [0, sternTopY + 0.50 * S, sternTipZ + 0.30 * S],
        [0, sternTopY + 0.38 * S, sternTipZ + 0.14 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.105 * S, 0.088 * S, 0.072 * S, 0.056 * S, 0.042 * S, 0.030 * S], lodSeg(18, 12), 8, {
        profile: 'round', capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('stern_dragon_tail', tailGeo, matOak)));
    tailGeo.dispose();

    const tailFinial = makeMesh('stern_tail_finial', makeLatheProfile([
        [0, 0], [0.055 * S, 0.04 * S], [0.068 * S, 0.10 * S], [0.025 * S, 0.18 * S], [0, 0.20 * S]
    ], 10), matBrass);
    tailFinial.position.set(0, sternTopY + 0.36 * S, sternTipZ + 0.12 * S);
    tailFinial.rotation.x = -Math.PI * 0.45;
    animGroup.add(tailFinial);

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase, 0], [L.rMastBase * 0.96, L.mastH * 0.35],
        [L.rMastTop * 1.15, L.mastH * 0.78], [L.rMastTop, L.mastH], [0, L.mastH]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('longship_main_mast', mastGeo, matPine));
    mastMesh.position.set(0, L.deckY + 0.06 * S, L.mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const bandGeo = makeLatheProfile([[0, 0], [L.rMastBase + 0.016 * S, 0], [L.rMastBase + 0.016 * S, 0.09 * S], [0, 0.09 * S]], 12);
    for (const [bi, by] of [[1, L.deckY + 0.36 * S], [2, L.yardY - 0.24 * S]]) {
        const b = makeMesh(`mast_brass_band_${bi}`, bandGeo, matBrass);
        b.position.set(0, by, L.mastZ);
        animGroup.add(b);
    }
    bandGeo.dispose();

    const mastCap = makeMesh('mast_head_cap', makeLatheProfile([
        [0, 0], [0.095 * S, 0.02 * S], [0.115 * S, 0.09 * S], [0.045 * S, 0.22 * S], [0, 0.25 * S]
    ], 10), matBrass);
    mastCap.position.set(0, L.mastTopY - 0.02 * S, L.mastZ);
    animGroup.add(mastCap);

    const pennantPivot = markNamedPart(mountPivotAtLocal('pennant_pivot', animGroup, [0, L.mastTopY - 0.10 * S, L.mastZ], {
        role: 'flag_sway', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 9, swayHz: 1.1 }
    }));
    const pennantGeo = makeSubdividedSheet(0.24 * S, 1.18 * S, 0.018 * S, {
        segX: 3, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.18, curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    pennantGeo.rotateX(Math.PI * 0.5);
    pennantGeo.rotateZ(Math.PI * 0.5);
    const pennantRig = bindAutoSkinByAxis('masthead_pennant', pennantGeo, matSailStripe, {
        boneCount: 3, bonePrefix: 'pennant', axis: 'z', invert: true, pinRoot: true, parent: pennantPivot, ignoreGroundAlign: true
    });
    if (pennantRig && pennantRig.mesh) pennantRig.mesh.receiveShadow = false;
    pennantGeo.dispose();

    const yardarmPivot = markNamedPart(mountPivotAtLocal('yardarm_pivot', animGroup, [0, L.yardY, L.mastZ], {
        role: 'yardarm_trim', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const yardOffset = makeOffsetGroup(yardarmPivot, 'yardarm_offset', { rot: [0, 0.10, 0], pos: [0, 0, 0] });

    const parrelCollar = makeMesh('yardarm_parrel', makeRoundedBox(0.26 * S, 0.18 * S, 0.28 * S, 0.04 * S, 2, 2.5), matIron);
    parrelCollar.position.set(0, 0, 0.04 * S);
    yardOffset.add(parrelCollar);

    const yardGeo = makeLatheProfile([
        [0, -L.yardHalfW], [0.036 * S, -L.yardHalfW], [0.068 * S, 0], [0.036 * S, L.yardHalfW], [0, L.yardHalfW]
    ], 10);
    yardGeo.rotateZ(Math.PI * 0.5);
    const yardMesh = markNamedPart(makeMesh('longship_yardarm', yardGeo, matPine));
    yardMesh.position.set(0, 0, 0.16 * S);
    yardOffset.add(yardMesh);
    yardGeo.dispose();

    if (L.hasFullSail) {
        const sailW = L.yardHalfW * 1.84;
        const sailH = L.mastH * 0.56;
        const sailGeo = makeSubdividedSheet(sailW, sailH, 0.032 * S, {
            segX: lodSeg(12, 8), segY: lodSeg(10, 6), topWidthRatio: 1.0, bottomWidthRatio: 1.08,
            curveZ: 0.48 * S, slopeZ: 0.10 * S, wrapCurvX: 0.14 / S, pleatAmp: 0.022 * S, pleatCount: 5, centered: false
        });
        const sailMesh = markNamedPart(makeMesh('longship_square_sail', sailGeo, matSailCream));
        sailMesh.position.set(0, -0.05 * S, 0.16 * S);
        sailMesh.receiveShadow = false;
        yardOffset.add(sailMesh);
        sailGeo.dispose();

        const sailDecalMat = makeCanvasDecal('mat_sail_norse_stripes', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.sailCream;
            ctx2d.fillRect(0, 0, w, h);
            const stripeCount = 7;
            const sw = w / stripeCount;
            ctx2d.fillStyle = pal.sailStripe;
            for (let i = 0; i < stripeCount; i += 2) {
                ctx2d.fillRect(i * sw, 0, sw, h);
            }
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.save();
            ctx2d.translate(w * 0.25, h * 0.25);
            drawCivilizationMotif(ctx2d, w * 0.5, h * 0.5, 'maritime_compass', {
                bgColor: pal.sailCream, primaryColor: pal.sailStripe, accentColor: pal.brass, transparentBg: true
            });
            ctx2d.restore();
        }, { width: 512, height: 512, roughness: 0.85, metalness: 0.02, transparent: false });
        mountSurfaceDecal('sail_front_pattern', sailMesh, sailDecalMat, [sailW * 0.94, sailH * 0.92], {
            face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', conformSegX: 8, conformSegY: 6, parent: yardOffset
        });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `sail_sheet_line_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * sailW * 0.50, -sailH * 0.96, 0.24 * S],
                [sgn * L.beamHalfW * 0.86, -(L.yardY - L.gunwaleMidY) - 0.02 * S, -L.halfL * 0.34],
                0.014 * S, matRope, { parent: yardOffset, embed: 0.02 * S }
            );
        }
    } else {
        const furledGeo = makeLatheProfile([
            [0, -L.yardHalfW * 0.88], [0.11 * S, -L.yardHalfW * 0.84], [0.16 * S, -L.yardHalfW * 0.40],
            [0.18 * S, 0], [0.16 * S, L.yardHalfW * 0.40], [0.11 * S, L.yardHalfW * 0.84], [0, L.yardHalfW * 0.88]
        ], 10);
        furledGeo.rotateZ(Math.PI * 0.5);
        const furledSail = markNamedPart(makeMesh('furled_sail_bundle', furledGeo, matSailStripe));
        furledSail.position.set(0, -0.11 * S, 0.19 * S);
        yardOffset.add(furledSail);
        furledGeo.dispose();

        const lashGeo = new THREE.TorusGeometry(0.165 * S, 0.018 * S, 6, 12);
        lashGeo.rotateY(Math.PI * 0.5);
        for (const lx of [-1.15 * S, -0.45 * S, 0.45 * S, 1.15 * S]) {
            const lash = makeMesh(`sail_lashing_${lx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(lx * 10))}`, lashGeo, matRope);
            lash.position.set(lx, -0.11 * S, 0.19 * S);
            yardOffset.add(lash);
        }
        lashGeo.dispose();
    }

    makeStrutBetween('rigging_forestay', [0, L.mastTopY - 0.14 * S, L.mastZ], [0, bowTopY - 0.12 * S, bowTipZ - 0.08 * S], 0.018 * S, matRope, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('rigging_backstay', [0, L.mastTopY - 0.14 * S, L.mastZ], [0, sternTopY - 0.12 * S, sternTipZ + 0.08 * S], 0.018 * S, matRope, { parent: animGroup, embed: 0.03 * S });
    for (const sgn of [-1, 1]) {
        for (const [si, dz] of [[1, 0.22 * S], [2, -0.42 * S]]) {
            const sz = L.mastZ + dz;
            const u = (sz + L.halfL) / (L.halfL * 2);
            makeStrutBetween(
                `rigging_shroud_${sgn > 0 ? 'l' : 'r'}_${si}`,
                [sgn * 0.04 * S, L.mastTopY - 0.24 * S, L.mastZ],
                [sgn * evalBeamHalfW(u), evalSheerY(u) + 0.02 * S, sz],
                0.015 * S, matRope, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const rudderBoss = makeMesh('starboard_rudder_boss', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.18 * S], [0, 0.18 * S]
    ], 10), matDarkOak);
    rudderBoss.rotation.z = Math.PI * 0.5;
    rudderBoss.position.set(-L.rudderX + 0.06 * S, L.rudderY, L.rudderZ);
    animGroup.add(rudderBoss);

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [-L.rudderX - 0.10 * S, L.rudderY, L.rudderZ], {
        role: 'steering_rudder', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, 0.12, 0], pos: [0, 0, 0] });
    const rudderBladePts = [
        [0.05 * S, 0.22 * S], [0.06 * S, -0.18 * S], [0.12 * S, -0.74 * S],
        [-0.08 * S, -0.78 * S], [-0.26 * S, -0.54 * S], [-0.12 * S, -0.14 * S], [-0.05 * S, 0.22 * S]
    ];
    const rudderBladeGeo = makeBeveledExtrude(rudderBladePts, 0.065 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.018 * S });
    const rudderBlade = markNamedPart(makeMesh('steering_oar_blade', rudderBladeGeo, matOak));
    rudderBlade.rotation.x = 0.22;
    rudderOffset.add(rudderBlade);
    rudderBladeGeo.dispose();

    const tillerGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.56 * S], [0, 0.56 * S]], 8);
    tillerGeo.rotateZ(-Math.PI * 0.5);
    const rudderTiller = makeMesh('steering_oar_tiller', tillerGeo, matPine);
    rudderTiller.position.set(0, 0.20 * S, 0.02 * S);
    rudderOffset.add(rudderTiller);
    tillerGeo.dispose();

    const oarShaftGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 1.55 * S], [0, 1.55 * S]], 8);
    const oarBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.54 * S, 0.13 * S, 0.010 * S, 1, 2.5));
    for (let oi = 0; oi < L.oarPairs; oi++) {
        const frac = (oi / Math.max(1, L.oarPairs - 1)) * 2 - 1;
        const oz = frac * L.halfL * 0.44;
        const u = (oz + L.halfL) / (L.halfL * 2);
        const hw = evalBeamHalfW(u);
        const sy = evalSheerY(u) - 0.10 * S;
        for (const sgn of [-1, 1]) {
            const oarGrp = makeGroup(`oar_unit_${sgn > 0 ? 'l' : 'r'}_${oi + 1}`);
            oarGrp.position.set(sgn * (hw - 0.02 * S), sy, oz);
            const microTilt = (rand() - 0.5) * 0.05;
            oarGrp.rotation.set(0.10 + microTilt, -sgn * 0.18, -sgn * 1.18);
            const shaft = makeMesh(`oar_shaft_${sgn > 0 ? 'l' : 'r'}_${oi + 1}`, oarShaftGeo, matPine);
            shaft.position.set(0, -0.32 * S, 0);
            const blade = makeMesh(`oar_blade_${sgn > 0 ? 'l' : 'r'}_${oi + 1}`, oarBladeGeo, matOak);
            blade.position.set(0, 1.38 * S, 0);
            oarGrp.add(shaft, blade);
            animGroup.add(oarGrp);
        }
    }
    oarShaftGeo.dispose();
    oarBladeGeo.dispose();

    if (L.hasShieldRack) {
        const shieldGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rShield, -0.022 * S], [L.rShield, 0.022 * S], [0, 0.028 * S]
        ], 14);
        const bossGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.072 * S, 0.052 * S], [0.032 * S, 0.076 * S], [0, 0.080 * S]
        ], 10);
        const shieldDecalMat = makeCanvasDecal('mat_viking_shield_ring', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
            for (let q = 0; q < 4; q++) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.arc(cx, cy, rOuter, q * Math.PI * 0.5, (q + 1) * Math.PI * 0.5);
                ctx2d.closePath();
                ctx2d.fillStyle = (q % 2 === 0) ? pal.sailStripe : pal.sailCream;
                ctx2d.fill();
            }
            ctx2d.strokeStyle = '#3A414A';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.62, metalness: 0.08, clipCircle: true });

        for (let si = 0; si < L.shieldCountPerSide; si++) {
            const frac = (si / Math.max(1, L.shieldCountPerSide - 1)) * 2 - 1;
            const sz = frac * L.halfL * 0.48;
            const u = (sz + L.halfL) / (L.halfL * 2);
            const hw = evalBeamHalfW(u);
            const sy = evalSheerY(u) + 0.02 * S;
            for (const sgn of [-1, 1]) {
                const sMat = ((si + (sgn > 0 ? 0 : 1)) % 2 === 0) ? matSailStripe : matShieldAlt;
                const sh = makeMesh(`viking_shield_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, shieldGeo, sMat);
                sh.position.set(sgn * (hw + 0.068 * S), sy, sz);
                sh.rotation.z = -sgn * Math.PI * 0.5;
                animGroup.add(sh);

                const boss = makeMesh(`shield_boss_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, bossGeo, matIron);
                boss.position.set(sgn * (hw + 0.092 * S), sy, sz);
                boss.rotation.z = -sgn * Math.PI * 0.5;
                animGroup.add(boss);

                if (si === 1 || si === L.shieldCountPerSide - 2) {
                    mountSurfaceDecal(`shield_face_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, sh, shieldDecalMat, [L.rShield * 1.72, L.rShield * 1.72], {
                        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
                    });
                }
            }
        }
        shieldGeo.dispose();
        bossGeo.dispose();
    }

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.23 * S, 0.24 * S], [0.23 * S, 0.42 * S], [0.19 * S, 0.64 * S], [0, 0.64 * S]
    ], 12);
    const barrel = markNamedPart(makeMesh('aft_provisions_barrel', barrelGeo, matOak));
    barrel.position.set(0.38 * S, L.deckY + 0.03 * S, -L.halfL * 0.36);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(0.228 * S, 0.014 * S, 6, 12);
    hoopGeo.rotateX(Math.PI * 0.5);
    for (const [hi, hy] of [[1, 0.16 * S], [2, 0.48 * S]]) {
        const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(0.38 * S, L.deckY + 0.03 * S + hy, -L.halfL * 0.36);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const chestGeo = makeVaultedChestBox(0.54 * S, 0.60 * S, 0.36 * S, 0.34 * S, 0.38 * S, 0.10 * S);
    const seaChest = markNamedPart(makeMesh('aft_viking_chest', chestGeo, matDarkOak));
    seaChest.position.set(0.32 * S, L.deckY + 0.03 * S, -L.halfL * 0.14);
    seaChest.rotation.y = -0.14;
    animGroup.add(seaChest);
    chestGeo.dispose();

    const chestStrapGeo = makeRoundedBox(0.055 * S, 0.45 * S, 0.40 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-0.18 * S, 0.18 * S]) {
        const strap = makeMesh(`chest_iron_strap_${sx > 0 ? 'l' : 'r'}`, chestStrapGeo, matIron);
        strap.position.set(0.32 * S + sx * Math.cos(-0.14), L.deckY + 0.25 * S, -L.halfL * 0.14 - sx * Math.sin(-0.14));
        strap.rotation.y = -0.14;
        animGroup.add(strap);
    }
    chestStrapGeo.dispose();

    const davitBaseX = evalBeamHalfW(0.88) * 0.72;
    const davitBaseY = evalSheerY(0.88) - 0.06 * S;
    makeStrutBetween('bow_lantern_davit_post', [davitBaseX, davitBaseY, L.lanternZ - 0.22 * S], [davitBaseX, L.lanternHookY + 0.04 * S, L.lanternZ - 0.22 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('bow_lantern_davit_arm', [davitBaseX, L.lanternHookY + 0.04 * S, L.lanternZ - 0.22 * S], [L.lanternX, L.lanternHookY, L.lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, L.lanternZ], {
        role: 'hanging_lantern', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 5, swayHz: 0.6 }
    }));
    makeStrutBetween('bow_lantern_chain', [0, 0, 0], [0, -0.18 * S, 0], 0.012 * S, matIron, { parent: lanternPivot, embed: 0.015 * S });
    const lanternCap = makeMesh('bow_lantern_cap', makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.095 * S, 0.06 * S], [0.03 * S, 0.12 * S], [0, 0.13 * S]
    ], 8), matIron);
    lanternCap.position.set(0, -0.26 * S, 0);
    const lanternCore = makeMesh('bow_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 2, 2.5), matGlow, false);
    lanternCore.position.set(0, -0.36 * S, 0);
    const lanternBase = makeMesh('bow_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(0, -0.47 * S, 0);
    lanternPivot.add(lanternCap, lanternCore, lanternBase);

    addSocket('front_entry', animGroup, [L.beamHalfW + 0.10 * S, L.gunwaleMidY, 0.0], [0, Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.24 * S, L.mastZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('driver_seat', animGroup, [-0.34 * S, L.deckY + 0.12 * S, L.rudderZ + 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', animGroup, [-0.28 * S, L.deckY + 0.05 * S, 0.92 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(innerHullMesh, { name: 'col_longship_hull', type: 'box', parentNode: animGroup, layer: 'vehicle' });
    addCollider({
        name: 'col_longship_mast', type: 'capsule', parentNode: animGroup,
        center: [0, L.deckY + L.mastH * 0.5, L.mastZ], radius: 0.22 * S, height: L.mastH, axis: 'y', layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}