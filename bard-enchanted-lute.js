// Asset: bard_enchanted_lute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi enchanted bardic lute (ribbed vaulted pear bowl, recessed rosette + core_pivot crystal, fretted neck, angled pegbox, skinned silk tassel).
// Rig: handheld_showcase (grip at [0,0,0] on neck, tip_fx at scroll finial +Y, optional ring_1_pivot halo & tassel_1..3_bone ribbon).

export const meta = {
    id: 'bard_enchanted_lute',
    name: 'Bard Enchanted Lute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'musical_instrument'],
    sceneTags: ['weapon', 'lute', 'bard', 'instrument', 'arcane', 'fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'halo_tassel', options: ['minimal', 'tassel', 'halo_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Bard Lute', values: { rarity: 'legendary', accentColor: '', neckLength: 0.36, bodyWidth: 0.36, ornamentStyle: 'halo_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Travel Lute', values: { rarity: 'rare', accentColor: '', neckLength: 0.28, bodyWidth: 0.28, ornamentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Archlute', values: { rarity: 'legendary', accentColor: '', neckLength: 0.46, bodyWidth: 0.44, ornamentStyle: 'halo_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Nocturne Lute', values: { rarity: 'epic', accentColor: '#00E5FF', neckLength: 0.38, bodyWidth: 0.36, ornamentStyle: 'halo_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minstrel Ballad Lute', values: { rarity: 'epic', accentColor: '#FF3B6B', neckLength: 0.42, bodyWidth: 0.32, ornamentStyle: 'tassel', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['traveling_bard_hero', 'arcane_spellbook_tome', 'enchanted_lyric_harp', 'tavern_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        makeStrutBetween, inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.28, 0.46, 0.36);
    const bodyWidth = clamp(options.bodyWidth, 0.28, 0.44, 0.36);
    const ornamentStyle = pick(options.ornamentStyle, ['minimal', 'tassel', 'halo_tassel'], 'halo_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, neckLength, bodyWidth, ornamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { woodTop: '#C9975E', woodBowl: '#6D482A', fretboard: '#2F2622', leather: '#4D3322', brass: '#B6C0CC', steel: '#D0DCE8', silk: '#2F6FD6', glow: '#2F81F7' },
        epic: { woodTop: '#B98764', woodBowl: '#4E314A', fretboard: '#241E2B', leather: '#3B2638', brass: '#C8A262', steel: '#C2CCE0', silk: '#8B4FD6', glow: '#A371F7' },
        legendary: { woodTop: '#D49E5A', woodBowl: '#6E3F22', fretboard: '#2A211C', leather: '#5A3620', brass: '#D4A24C', steel: '#DCE4EC', silk: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHalo = ornamentStyle === 'halo_tassel';
    const hasTassel = ornamentStyle === 'tassel' || ornamentStyle === 'halo_tassel';

    const bodyHVal = bodyWidth * 1.22 * S;
    const bodyTopYVal = -0.095 * S;
    const bodyBotYVal = bodyTopYVal - bodyHVal;
    const bodyCenterYVal = (bodyTopYVal + bodyBotYVal) * 0.5;
    const boardThickVal = 0.026 * S;
    const neckTopYVal = neckLength * S - 0.095 * S;
    const pegTiltRad = 0.36;
    const pegboxHVal = 0.145 * S;

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        bodyH: bodyHVal,
        bodyHalfW: bodyWidth * 0.5 * S,
        bodyTopY: bodyTopYVal,
        bodyBotY: bodyBotYVal,
        bodyCenterY: bodyCenterYVal,
        bowlDepth: bodyWidth * 0.34 * S,
        boardThick: boardThickVal,
        boardFrontZ: boardThickVal * 0.5,
        soundholeY: bodyCenterYVal + bodyHVal * 0.11,
        rRosette: bodyWidth * 0.175 * S,
        rCore: bodyWidth * 0.088 * S,
        rHalo: bodyWidth * 0.215 * S,
        bridgeY: bodyCenterYVal - bodyHVal * 0.23,
        neckLen: neckLength * S,
        neckTopY: neckTopYVal,
        rNeck: 0.024 * S,
        fretboardW: 0.056 * S,
        fretboardThick: 0.012 * S,
        pegboxW: 0.054 * S,
        pegboxH: pegboxHVal,
        pegboxD: 0.036 * S,
        pegTilt: pegTiltRad,
        rPeg: 0.0085 * S,
        tipY: neckTopYVal + Math.cos(pegTiltRad) * (pegboxHVal + 0.075 * S),
        pegTipZ: -Math.sin(pegTiltRad) * (pegboxHVal + 0.075 * S)
    });

    const matWoodTop = makeMat('mat_lute_soundboard', 'wood_natural', { color: pal.woodTop, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matWoodBowl = makeMat('mat_lute_bowl', 'wood_natural', { color: pal.woodBowl, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matFretboard = makeMat('mat_lute_fretboard', 'secondary_trim', { color: pal.fretboard, roughness: 0.66, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_lute_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_lute_strings', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matSilk = makeMat('mat_lute_silk', 'cloth_accent', { color: pal.silk, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lute_soundboard) matByName.mat_lute_soundboard.color.set(p.woodTop);
        if (matByName.mat_lute_bowl) matByName.mat_lute_bowl.color.set(p.woodBowl);
        if (matByName.mat_lute_fretboard) matByName.mat_lute_fretboard.color.set(p.fretboard);
        if (matByName.mat_lute_leather) matByName.mat_lute_leather.color.set(p.leather);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_silk) matByName.mat_lute_silk.color.set(p.silk);
        if (matByName.mat_lute_gem) {
            matByName.mat_lute_gem.color.set(g);
            setDayEmissive(matByName.mat_lute_gem, g, 0.38);
            setNightEmissive(matByName.mat_lute_gem, g, 1.45);
        }
    });

    const evalPearHalfW = (t) => {
        if (t <= 0 || t >= 1) return 0.008 * S;
        const lowerBelly = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.78);
        const upperTaper = 1.0 - 0.54 * Math.pow(t, 2.2);
        return Math.max(0.022 * S, L.bodyHalfW * lowerBelly * upperTaper);
    };

    const pearPts = [];
    const pearSteps = 18;
    for (let i = 0; i <= pearSteps; i++) {
        const t = i / pearSteps;
        const y = (t - 0.5) * L.bodyH;
        const x = i === 0 || i === pearSteps ? 0 : evalPearHalfW(t);
        if (i === 0) pearPts.push([0, y]);
        else if (i === pearSteps) pearPts.push([0, y]);
        else pearPts.push([x, y]);
    }
    for (let i = pearSteps - 1; i >= 1; i--) {
        const t = i / pearSteps;
        const y = (t - 0.5) * L.bodyH;
        pearPts.push([-evalPearHalfW(t), y]);
    }

    const soundboardGeo = makeBeveledExtrude(pearPts, L.boardThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const soundboard = markNamedPart(makeMesh('lute_soundboard', soundboardGeo, matWoodTop));
    soundboard.position.set(0, L.bodyCenterY, 0);
    animGroup.add(soundboard);
    soundboardGeo.dispose();

    const rimPts = pearPts.map(([x, y]) => [x * 1.055, y * 1.035]);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, L.boardThick * 0.62, 0.006 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const bindingRim = markNamedPart(makeMesh('lute_binding_rim', rimGeo, matBrass));
    bindingRim.position.set(0, L.bodyCenterY, -0.007 * S);
    animGroup.add(bindingRim);
    rimGeo.dispose();

    const bowlPath = [];
    const bowlStations = [];
    const bowlCount = 8;
    for (let i = 0; i <= bowlCount; i++) {
        const t = i / bowlCount;
        const y = L.bodyBotY + t * L.bodyH;
        bowlPath.push([0, y, -0.004 * S]);
        const wHalf = i === 0 || i === bowlCount ? 0.014 * S : evalPearHalfW(t) * 0.96;
        const depthZ = i === 0 || i === bowlCount ? 0.012 * S : L.bowlDepth * Math.sin(Math.PI * Math.pow(t, 0.78));
        bowlStations.push({ t, profile: 'd_trim', scaleX: Math.max(0.012 * S, depthZ), scaleY: wHalf });
    }
    const bowlGeo = makeLoftSurface(bowlPath, bowlStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const bowlMesh = markNamedPart(makeMesh('lute_vaulted_bowl', bowlGeo, matWoodBowl));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    for (const ribFrac of [-0.62, -0.32, 0, 0.32, 0.62]) {
        const ribPts = [];
        const ang = ribFrac * (Math.PI * 0.44);
        for (let i = 0; i <= 7; i++) {
            const t = 0.06 + (i / 7) * 0.88;
            const y = L.bodyBotY + t * L.bodyH;
            const wHalf = evalPearHalfW(t) * 0.96;
            const depthZ = L.bowlDepth * Math.sin(Math.PI * Math.pow(t, 0.78));
            const rx = Math.sin(ang) * wHalf;
            const rz = -0.004 * S - Math.cos(ang) * depthZ;
            ribPts.push([rx, y, rz]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.0085 * S, 0.005 * S], 14, 6, { profile: 'round' });
        const ribMesh = makeMesh(`lute_bowl_rib_${Math.round((ribFrac + 1) * 10)}`, ribGeo, ribFrac === 0 ? matBrass : matFretboard);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }

    const tailClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const tailClasp = markNamedPart(makeMesh('lute_tail_clasp', tailClaspGeo, matBrass));
    tailClasp.position.set(0, L.bodyBotY + 0.008 * S, -0.010 * S);
    animGroup.add(tailClasp);
    tailClaspGeo.dispose();

    const endPinGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.015 * S, 0.010 * S], [0.009 * S, 0.016 * S], [0.014 * S, 0.026 * S], [0, 0.030 * S]
    ], 12);
    const endPin = makeMesh('lute_end_pin', endPinGeo, matBrass);
    endPin.rotation.x = Math.PI;
    endPin.position.set(0, L.bodyBotY + 0.004 * S, -0.010 * S);
    animGroup.add(endPin);
    endPinGeo.dispose();

    const cavityGeo = new THREE.CylinderGeometry(L.rRosette * 0.88, L.rRosette * 0.88, 0.010 * S, 20);
    const cavityMesh = markNamedPart(makeMesh('lute_soundhole_cavity', cavityGeo, matFretboard));
    cavityMesh.rotation.x = Math.PI * 0.5;
    cavityMesh.position.set(0, L.soundholeY, L.boardFrontZ + 0.001 * S);
    animGroup.add(cavityMesh);
    cavityGeo.dispose();

    const outerRingPts = [];
    const innerRingPts = [];
    const ringSegs = 20;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        const scallop = 1.0 + 0.06 * Math.cos(a * 8);
        outerRingPts.push([Math.cos(a) * L.rRosette * 1.16 * scallop, Math.sin(a) * L.rRosette * 1.16 * scallop]);
        const b = -a;
        innerRingPts.push([Math.cos(b) * L.rRosette * 0.82, Math.sin(b) * L.rRosette * 0.82]);
    }
    const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, 0.016 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 2, holes: [innerRingPts]
    }), 0.14);
    const rosette = markNamedPart(makeMesh('lute_rosette_bezel', rosetteGeo, matBrass));
    rosette.position.set(0, L.soundholeY, L.boardFrontZ + 0.006 * S);
    animGroup.add(rosette);
    rosetteGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.soundholeY, L.boardFrontZ + 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.84, 1.24, 0.68);
    corePivot.add(makeMesh('lute_arcane_crystal', coreGeo, matGem, false));
    coreGeo.dispose();

    if (hasHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.soundholeY, L.boardFrontZ + 0.022 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0055 * S, 8, 24);
        ringPivot.add(makeMesh('lute_harmonic_halo', haloGeo, matBrass, false));
        haloGeo.dispose();

        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const stud = makeMesh(`lute_halo_gem_${i}`, studGeo, matGem, false);
            stud.position.set(Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0);
            ringPivot.add(stud);
        }
        studGeo.dispose();

        const wingPts = [
            [0, -0.042 * S], [0.048 * S, -0.024 * S], [0.068 * S, 0.022 * S],
            [0.036 * S, 0.052 * S], [0.012 * S, 0.026 * S], [0, 0.038 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);
        for (const sx of [-1, 1]) {
            const wing = makeMesh(`lute_shoulder_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
            wing.position.set(sx * (evalPearHalfW(0.80) - 0.008 * S), L.bodyBotY + L.bodyH * 0.80, -0.004 * S);
            if (sx < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    const bridge = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matFretboard));
    bridge.position.set(0, L.bridgeY, L.boardFrontZ + 0.008 * S);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const saddleGeo = makeRoundedBox(L.bodyW * 0.36, 0.008 * S, 0.010 * S, 0.0025 * S, 2, 2.4);
    const saddle = makeMesh('lute_bridge_saddle', saddleGeo, matBrass);
    saddle.position.set(0, L.bridgeY + 0.004 * S, L.boardFrontZ + 0.019 * S);
    animGroup.add(saddle);
    saddleGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const px = (-0.5 + i / 5) * (L.bodyW * 0.24);
        const pin = makeMesh(`lute_bridge_pin_${i}`, pinGeo, matBrass);
        pin.position.set(px, L.bridgeY - 0.006 * S, L.boardFrontZ + 0.020 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const pickPts = [
        [0, -0.068 * S], [0.056 * S, -0.052 * S], [0.072 * S, 0.004 * S],
        [0.048 * S, 0.062 * S], [0.008 * S, 0.048 * S], [0.016 * S, -0.012 * S]
    ];
    const pickGeo = makeBeveledExtrude(pickPts, 0.010 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    const pickguard = markNamedPart(makeMesh('lute_pickguard', pickGeo, matLeather));
    pickguard.position.set(L.bodyHalfW * 0.34, L.bodyCenterY - L.bodyH * 0.04, L.boardFrontZ + 0.004 * S);
    animGroup.add(pickguard);
    pickGeo.dispose();

    const rRivet = 0.0065 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [idx, [rx, ry]] of [[0.048, -0.040], [0.058, 0.006], [0.040, 0.048]].entries()) {
        const riv = makeMesh(`lute_pickguard_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(L.bodyHalfW * 0.34 + rx * S, L.bodyCenterY - L.bodyH * 0.04 + ry * S, L.boardFrontZ + 0.010 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lute_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodBowl;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.30, h * 0.38);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.16, w * 0.70, h * 0.38);
        ctx2d.moveTo(w * 0.34, h * 0.64);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.84, w * 0.66, h * 0.64);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const decalDiam = L.bodyW * 0.23;
    mountSurfaceDecal('lute_bard_crest', soundboard, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [-L.bodyHalfW * 0.48, -L.bodyH * 0.08], parent: animGroup
    });

    const heelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.5));
    const heelCollar = markNamedPart(makeMesh('lute_neck_collar', heelCollarGeo, matBrass));
    heelCollar.position.set(0, L.bodyTopY + 0.004 * S, -0.004 * S);
    animGroup.add(heelCollar);
    heelCollarGeo.dispose();

    const neckPath = [
        [0, L.bodyTopY - 0.020 * S, -0.002 * S],
        [0, 0, -0.002 * S],
        [0, L.neckTopY + 0.008 * S, -0.002 * S]
    ];
    const neckStations = [
        { t: 0, profile: 'd_trim', scaleX: L.rNeck * 1.25, scaleY: L.fretboardW * 0.54 },
        { t: 0.5, profile: 'd_trim', scaleX: L.rNeck * 1.05, scaleY: L.fretboardW * 0.48 },
        { t: 1, profile: 'd_trim', scaleX: L.rNeck * 0.94, scaleY: L.fretboardW * 0.44 }
    ];
    const neckGeo = makeLoftSurface(neckPath, neckStations, {
        tubularSeg: 12, radialSeg: 12, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const neckMesh = markNamedPart(makeMesh('lute_neck_shaft', neckGeo, matWoodBowl));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const fretBoardLen = L.neckTopY - L.bodyTopY + 0.045 * S;
    const fretBoardGeo = makeRoundedBox(L.fretboardW, fretBoardLen, L.fretboardThick, 0.004 * S, 2, 2.4, 0.86);
    const fretBoard = markNamedPart(makeMesh('lute_fretboard', fretBoardGeo, matFretboard));
    fretBoard.position.set(0, (L.neckTopY + L.bodyTopY - 0.035 * S) * 0.5, 0.006 * S);
    animGroup.add(fretBoard);
    fretBoardGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(() => L.rNeck * 1.18, -0.068 * S, 0.068 * S, {
        turns: 4.5, samples: 44, thickness: 0.006 * S, width: 0.018 * S, embed: 0.003 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('lute_grip_wrap', gripWrapGeo, matLeather));
    gripWrap.position.set(0, 0, -0.006 * S);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const fretCount = 7;
    const fretGeo = makeRoundedBox(L.fretboardW * 0.92, 0.0055 * S, 0.006 * S, 0.0018 * S, 2, 2.4);
    const inlayGeo = makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0));
    inlayGeo.scale(1.0, 1.0, 0.45);
    for (let i = 0; i < fretCount; i++) {
        const ft = (i + 1) / (fretCount + 1);
        const fy = L.bodyTopY + 0.015 * S + ft * (L.neckTopY - L.bodyTopY - 0.025 * S);
        const fret = makeMesh(`lute_fret_${i}`, fretGeo, matBrass);
        fret.position.set(0, fy, 0.012 * S);
        animGroup.add(fret);
        if (i === 2 || i === 4) {
            const inlay = makeMesh(`lute_fret_rune_${i}`, inlayGeo, matGem, false);
            inlay.position.set(0, fy - 0.016 * S, 0.013 * S);
            animGroup.add(inlay);
        }
    }
    fretGeo.dispose();
    inlayGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fretboardW * 1.08, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.5));
    const nutMesh = markNamedPart(makeMesh('lute_nut', nutGeo, matBrass));
    nutMesh.position.set(0, L.neckTopY + 0.004 * S, 0.006 * S);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const u = -0.5 + i / 5;
        const xBot = u * (L.bodyW * 0.22);
        const xTop = u * (L.fretboardW * 0.72);
        makeStrutBetween(`lute_string_${i}`, [xBot, L.bridgeY + 0.004 * S, L.boardFrontZ + 0.022 * S], [xTop, L.neckTopY + 0.006 * S, 0.018 * S], 0.0018 * S, matSteel, {
            embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup
        });
    }

    const pegHeadGroup = markNamedPart(makeGroup('lute_pegbox_assembly'));
    pegHeadGroup.position.set(0, L.neckTopY + 0.004 * S, -0.002 * S);
    pegHeadGroup.rotation.x = -L.pegTilt;
    animGroup.add(pegHeadGroup);

    const pegboxGeo = makeRecessedPanel(L.pegboxW, L.pegboxH, L.pegboxD, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
    const pegboxMesh = makeMesh('lute_pegbox_body', pegboxGeo, matWoodBowl);
    pegboxMesh.position.set(0, L.pegboxH * 0.5, 0);
    pegHeadGroup.add(pegboxMesh);
    pegboxGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.pegboxH * 0.94, L.pegboxD * 1.12, 0.003 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lute_pegbox_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * (L.pegboxW * 0.5 + 0.002 * S), L.pegboxH * 0.5, 0);
        pegHeadGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pegGeo = makeLatheProfile([
        [0, 0], [L.rPeg * 0.65, 0], [L.rPeg * 0.65, 0.024 * S],
        [L.rPeg * 1.15, 0.030 * S], [L.rPeg * 1.65, 0.042 * S],
        [L.rPeg * 1.35, 0.052 * S], [0, 0.055 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const py = L.pegboxH * (0.24 + i * 0.26);
        for (const sx of [-1, 1]) {
            const peg = makeMesh(`lute_peg_${sx > 0 ? 'l' : 'r'}_${i}`, pegGeo, matBrass);
            peg.position.set(sx * (L.pegboxW * 0.44), py, 0);
            peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            pegHeadGroup.add(peg);
        }
    }
    pegGeo.dispose();

    const scrollGeo = makeTaperedTube([
        [0, L.pegboxH - 0.008 * S, 0],
        [0, L.pegboxH + 0.036 * S, 0.006 * S],
        [0, L.pegboxH + 0.068 * S, -0.016 * S],
        [0, L.pegboxH + 0.052 * S, -0.044 * S],
        [0, L.pegboxH + 0.026 * S, -0.032 * S]
    ], [0.018 * S, 0.016 * S, 0.014 * S, 0.011 * S, 0.008 * S], 16, 10, { profile: 'round' });
    const scrollMesh = markNamedPart(makeMesh('lute_scroll_finial', scrollGeo, matBrass));
    pegHeadGroup.add(scrollMesh);
    scrollGeo.dispose();

    const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const crestGem = makeMesh('lute_crest_gem', crestGemGeo, matGem, false);
    crestGem.position.set(0, L.pegboxH + 0.044 * S, 0.002 * S);
    pegHeadGroup.add(crestGem);
    crestGemGeo.dispose();

    if (hasTassel && roleProfile.enableTasselOrPlume !== false) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tailRing = makeMesh('lute_tail_ring', ringGeo, matBrass);
        tailRing.position.set(0, L.bodyBotY - 0.014 * S, -0.010 * S);
        animGroup.add(tailRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bodyBotY - 0.020 * S, -0.010 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('lute_silk_tassel', [
            [0, 0, 0], [0.008 * S, -0.062 * S, -0.008 * S], [0.014 * S, -0.130 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.neckLen * 0.42, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, L.pegTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}