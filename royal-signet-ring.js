// Asset: royal_signet_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'royal_signet_ring',
    name: 'Royal Signet Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipable_ring', 'relic_jewelry'],
    sceneTags: ['ring', 'signet', 'jewelry', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.30, step: 0.06 },
        hasCrownProngs: { type: 'boolean', group: 'structure', default: true },
        hasVelvetCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Amethyst Signet', values: { rarity: 'epic', accentColor: '', bandWidth: 1.0, hasCrownProngs: true, hasVelvetCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Silver Band Ring', values: { rarity: 'rare', accentColor: '', bandWidth: 0.80, hasCrownProngs: false, hasVelvetCushion: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Sovereign Ring', values: { rarity: 'legendary', accentColor: '', bandWidth: 1.26, hasCrownProngs: true, hasVelvetCushion: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arcane Moonlit Signet', values: { rarity: 'epic', accentColor: '#00E5FF', bandWidth: 1.04, hasCrownProngs: true, hasVelvetCushion: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Unmounted Ruby Signet', values: { rarity: 'legendary', accentColor: '#FF3B6B', bandWidth: 1.14, hasCrownProngs: true, hasVelvetCushion: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.78, 1.30, 1.0);
    const hasCrownProngs = options.hasCrownProngs !== undefined ? Boolean(options.hasCrownProngs) : true;
    const hasVelvetCushion = options.hasVelvetCushion !== undefined ? Boolean(options.hasVelvetCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandWidth, hasCrownProngs, hasVelvetCushion, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C4D0', trim: '#5E6B7B', gem: '#2F81F7', enamel: '#234C8A', velvet: '#273A5C', wood: '#6E4726' },
        epic: { metal: '#D4A24C', trim: '#7D5A2A', gem: '#A371F7', enamel: '#3D2768', velvet: '#4A1F4F', wood: '#5A3A22' },
        legendary: { metal: '#E6B84C', trim: '#8A5222', gem: '#FF3B6B', enamel: '#7A1D32', velvet: '#6B1829', wood: '#4E2E1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rRing = 0.118 * S;
    const shankRBot = 0.017 * S;
    const shankRTop = 0.030 * S;
    const bandHalfZ = 0.026 * S * bandWidth;
    const plinthH = 0.044 * S;
    const cushionH = 0.056 * S;
    const cushionTopY = plinthH + cushionH * 0.88;
    const ringBotY = hasVelvetCushion ? (cushionTopY - 0.014 * S) : 0;
    const ringCenterY = ringBotY + rRing + shankRBot;
    const ringTopY = ringCenterY + rRing + shankRTop;
    const rBezel = 0.054 * S * (0.86 + 0.14 * bandWidth);
    const bezelTopY = ringTopY + 0.030 * S;
    const rGem = rBezel * 0.78;
    const gemCenterY = bezelTopY + 0.022 * S;
    const rPlinth = 0.145 * S;

    const L = strictLayout({
        S, bandWidth, hasCrownProngs, hasVelvetCushion,
        rRing, shankRBot, shankRTop, bandHalfZ,
        plinthH, cushionH, cushionTopY, ringBotY, ringCenterY, ringTopY,
        rBezel, bezelTopY, rGem, gemCenterY, rPlinth,
        rStud: 0.0085 * S, rMedallion: 0.021 * S
    });

    const matGold = makeMat('mat_ring_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matGem = makeMat('mat_ring_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matEnamel = makeMat('mat_ring_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.42, metalness: 0.08
    });
    const matVelvet = makeMat('mat_ring_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_ring_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matCrestDecal = makeCanvasDecal('mat_ring_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.enamel, primaryColor: pal.metal, accentColor: gemHex
        });
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_gold) matByName.mat_ring_gold.color.set(p.metal);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_ring_enamel) matByName.mat_ring_enamel.color.set(p.enamel);
        if (matByName.mat_ring_velvet) matByName.mat_ring_velvet.color.set(p.velvet);
        if (matByName.mat_ring_wood) matByName.mat_ring_wood.color.set(p.wood);
        if (matByName.mat_ring_gem) {
            matByName.mat_ring_gem.color.set(g);
            setDayEmissive(matByName.mat_ring_gem, g, 0.28);
            setNightEmissive(matByName.mat_ring_gem, g, 1.45);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });

    const ringPts = [];
    const ringRadii = [];
    const segs = 28;
    for (let i = 0; i < segs; i++) {
        const th = (i / segs) * Math.PI * 2;
        const topFactor = Math.pow(0.5 + 0.5 * Math.cos(th), 1.6);
        const rad = L.shankRBot + (L.shankRTop - L.shankRBot) * topFactor;
        const rPath = L.rRing + (rad - L.shankRBot) * 0.35;
        ringPts.push([Math.sin(th) * rPath, L.ringCenterY + Math.cos(th) * rPath, 0]);
        ringRadii.push(rad);
    }

    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, ringRadii, 36, 10, {
        closed: true, profile: 'd_trim', aspect: L.bandHalfZ / L.shankRBot, normalHint: [0, 0, 1]
    }));
    animGroup.add(markNamedPart(makeMesh('ring_band_main', bandGeo, matGold)));
    bandGeo.dispose();

    const innerPts = [];
    for (let i = 0; i < segs; i++) {
        const th = (i / segs) * Math.PI * 2;
        const rIn = L.rRing - L.shankRBot * 0.76;
        innerPts.push([Math.sin(th) * rIn, L.ringCenterY + Math.cos(th) * rIn, 0]);
    }
    const linerGeo = makeTaperedTube(innerPts, 0.0065 * S, 28, 8, {
        closed: true, profile: 'strap', aspect: (L.bandHalfZ * 1.45) / (0.0065 * S), normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('ring_inner_liner', linerGeo, matVelvet)));
    linerGeo.dispose();

    for (const [tag, zSign] of [['f', 1], ['b', -1]]) {
        const rimPts = [];
        const rimRads = [];
        for (let i = 0; i < segs; i++) {
            const th = (i / segs) * Math.PI * 2;
            const topFactor = Math.pow(0.5 + 0.5 * Math.cos(th), 1.6);
            const rPath = L.rRing + (L.shankRTop - L.shankRBot) * topFactor * 0.45 + 0.004 * S;
            const zOff = zSign * (L.bandHalfZ * (0.92 + 0.32 * topFactor) + 0.004 * S);
            rimPts.push([Math.sin(th) * rPath, L.ringCenterY + Math.cos(th) * rPath, zOff]);
            rimRads.push(0.0062 * S * (0.85 + 0.25 * topFactor));
        }
        const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, rimRads, 30, 6, { closed: true, profile: 'round' }));
        animGroup.add(makeMesh(`ring_rim_bezel_${tag}`, rimGeo, matTrim));
        rimGeo.dispose();
    }

    const signetBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ringTopY - 0.018 * S],
        [L.rBezel * 0.88, L.ringTopY - 0.014 * S],
        [L.rBezel * 1.06, L.ringTopY + 0.008 * S],
        [L.rBezel * 0.96, L.bezelTopY],
        [0, L.bezelTopY]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('ring_signet_base', signetBaseGeo, matGold)));
    signetBaseGeo.dispose();

    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bezelTopY - 0.004 * S],
        [L.rBezel * 0.90, L.bezelTopY - 0.004 * S],
        [L.rBezel * 0.94, L.bezelTopY + 0.012 * S],
        [L.rGem * 0.86, L.bezelTopY + 0.014 * S],
        [0, L.bezelTopY + 0.004 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('ring_bezel_gallery', galleryGeo, matTrim)));
    galleryGeo.dispose();

    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [L.rGem * 0.62, -0.010 * S],
        [L.rGem, 0],
        [L.rGem * 0.84, 0.018 * S],
        [L.rGem * 0.56, 0.028 * S],
        [0, 0.028 * S]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('ring_hero_gem', heroGemGeo, matGem)));
    heroGemGeo.dispose();

    const coreCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.022 * S],
        [L.rGem * 0.36, 0.028 * S],
        [L.rGem * 0.22, 0.038 * S],
        [0, 0.042 * S]
    ], 8)));
    corePivot.add(makeMesh('ring_gem_core', coreCapGeo, matGem));
    coreCapGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const shAng = sgn * 0.58;
        const rSh = L.rRing + L.shankRTop * 0.82;
        const sx = Math.sin(shAng) * rSh;
        const sy = L.ringCenterY + Math.cos(shAng) * rSh;

        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.016 * S, L.bandHalfZ * 1.48, 0.004 * S, 2, 2.3));
        const frame = makeMesh(`ring_shoulder_frame_${side}`, frameGeo, matTrim);
        frame.position.set(sx, sy, 0);
        frame.rotation.z = -shAng;
        animGroup.add(frame);
        frameGeo.dispose();

        const enamelGeo = makeRoundedBox(0.036 * S, 0.010 * S, L.bandHalfZ * 1.10, 0.003 * S, 2, 2.3);
        const enamel = makeMesh(`ring_shoulder_enamel_${side}`, enamelGeo, matEnamel);
        enamel.position.set(sx + Math.sin(shAng) * 0.006 * S, sy + Math.cos(shAng) * 0.006 * S, 0);
        enamel.rotation.z = -shAng;
        animGroup.add(enamel);
        enamelGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const studAngles = [1.45, -1.45, 2.15, -2.15];
    for (let i = 0; i < studAngles.length; i++) {
        const a = studAngles[i];
        const rS = L.rRing + L.shankRBot * 1.15;
        const stud = makeMesh(`ring_shank_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(Math.sin(a) * rS, L.ringCenterY + Math.cos(a) * rS, 0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const stampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, L.bandHalfZ * 1.35, 0.004 * S, 2, 2.4));
    const stampMesh = makeMesh('ring_bottom_stamp_plate', stampGeo, matTrim);
    stampMesh.position.set(0, L.ringCenterY - L.rRing - L.shankRBot * 0.65, 0);
    animGroup.add(stampMesh);
    stampGeo.dispose();

    if (hasCrownProngs) {
        const tipGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const prongPts = [
                [c * L.rBezel * 0.88, L.ringTopY - 0.008 * S, s * L.rBezel * 0.88],
                [c * L.rBezel * 1.08, L.bezelTopY + 0.008 * S, s * L.rBezel * 1.08],
                [c * (L.rGem + 0.009 * S), L.gemCenterY + 0.016 * S, s * (L.rGem + 0.009 * S)],
                [c * (L.rGem + 0.005 * S), L.gemCenterY + 0.025 * S, s * (L.rGem + 0.005 * S)]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.0095 * S, 0.0082 * S, 0.0068 * S, 0.0052 * S], 12, 6, { profile: 'd_trim' }));
            animGroup.add(makeMesh(`ring_prong_${i + 1}`, prongGeo, matGold));
            prongGeo.dispose();

            const tip = makeMesh(`ring_prong_tip_${i + 1}`, tipGeo, matGold);
            tip.position.set(c * (L.rGem + 0.005 * S), L.gemCenterY + 0.026 * S, s * (L.rGem + 0.005 * S));
            animGroup.add(tip);
        }
        tipGeo.dispose();

        const paveGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const scrollPts = [
                [sgn * (L.rBezel * 0.72), L.ringTopY + 0.006 * S, 0],
                [sgn * (L.rBezel * 1.24), L.ringTopY - 0.006 * S, 0],
                [sgn * (L.rRing * 0.96), L.ringCenterY + L.rRing * 0.62, 0],
                [sgn * (L.rRing * 1.12), L.ringCenterY + L.rRing * 0.34, 0]
            ];
            const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.009 * S, 0.011 * S, 0.0085 * S, 0.006 * S], 14, 6, { profile: 'round' }));
            animGroup.add(makeMesh(`ring_scroll_${side}`, scrollGeo, matGold));
            scrollGeo.dispose();

            for (const [ftag, zSign] of [['f', 1], ['b', -1]]) {
                const pave = makeMesh(`ring_pave_${side}_${ftag}`, paveGeo, matGem);
                pave.position.set(sgn * (L.rRing * 0.62), L.ringCenterY + L.rRing * 0.92, zSign * (L.bandHalfZ * 0.88));
                animGroup.add(pave);
            }
        }
        paveGeo.dispose();
    }

    if (hasVelvetCushion) {
        const woodBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.55],
            [L.rPlinth * 0.86, L.plinthH], [0, L.plinthH]
        ], 8));
        const woodBase = makeMesh('plinth_wood_base', woodBaseGeo, matWood);
        woodBase.rotation.y = Math.PI / 8;
        animGroup.add(markNamedPart(woodBase));
        woodBaseGeo.dispose();

        const brassTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH - 0.006 * S],
            [L.rPlinth * 0.91, L.plinthH - 0.006 * S],
            [L.rPlinth * 0.93, L.plinthH + 0.008 * S],
            [L.rPlinth * 0.78, L.plinthH + 0.010 * S],
            [0, L.plinthH + 0.004 * S]
        ], 8));
        const brassTrim = makeMesh('plinth_brass_trim', brassTrimGeo, matGold);
        brassTrim.rotation.y = Math.PI / 8;
        animGroup.add(brassTrim);
        brassTrimGeo.dispose();

        const cushionGeo = makeRoundedBox(L.rPlinth * 1.44, L.cushionH, L.rPlinth * 1.44, 0.022 * S, 3, 2.4);
        const cushion = makeMesh('plinth_velvet_cushion', cushionGeo, matVelvet);
        cushion.position.set(0, L.plinthH + L.cushionH * 0.38, 0);
        animGroup.add(markNamedPart(cushion));
        cushionGeo.dispose();

        const footGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`plinth_corner_stud_${i + 1}`, footGeo, matGold);
            foot.position.set(Math.cos(a) * L.rPlinth * 0.94, L.plinthH * 0.45, Math.sin(a) * L.rPlinth * 0.94);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const medPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
        }
        const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const medMesh = makeMesh('plinth_crest_medallion', medGeo, matGold);
        medMesh.position.set(0, L.plinthH * 0.52, L.rPlinth * Math.cos(Math.PI / 8) - 0.002 * S);
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('plinth_crest_decal', medMesh, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}