// Asset: emperor_penguin | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Upright vinyl-chibi Emperor Penguin with articulated flippers, waddle webbed feet, hinged beak, and modular winter gear.
export const meta = {
    id: 'emperor_penguin',
    name: 'Emperor Penguin',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'waddle_locomotion', 'facial_morphs'],
    sceneTags: ['penguin', 'bird', 'arctic', 'animal', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emperor_classic', options: ['emperor_classic', 'adelie_slate', 'pastel_glacier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pom_beanie', options: ['pom_beanie', 'royal_crest', 'none'] },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emperor Explorer', values: { colorway: 'emperor_classic', accentColor: '', plumpness: 1.0, headgearStyle: 'pom_beanie', hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Chick', values: { colorway: 'pastel_glacier', accentColor: '', plumpness: 0.90, headgearStyle: 'none', hasScarf: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Chonky Sovereign', values: { colorway: 'emperor_classic', accentColor: '', plumpness: 1.16, headgearStyle: 'royal_crest', hasScarf: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Aurora Scout', values: { colorway: 'adelie_slate', accentColor: '#00E5FF', plumpness: 1.04, headgearStyle: 'pom_beanie', hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rockhopper Swimmer', values: { colorway: 'adelie_slate', accentColor: '#FF9E2C', plumpness: 0.94, headgearStyle: 'royal_crest', hasScarf: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_floe', 'snowy_igloo_hut', 'cozy_fish_bucket', 'polar_seal_pup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeLatheProfile, makeCreatureHeadLoft, makeCurvedPatch,
        makeTaperedTube, makeLoftSurface, makeRoundedBox, makeSmoothBlob,
        makeBeveledExtrude, makeSkinnedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emperor_classic', 'adelie_slate', 'pastel_glacier'], 'emperor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['pom_beanie', 'royal_crest', 'none'], 'pom_beanie');
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, headgearStyle, hasScarf, nightMode, scale: S });

    const PALETTES = {
        emperor_classic: {
            coat: '#262E3D', belly: '#FFF8EC', gold: '#F4B649', beak: '#2A303C',
            beakAccent: '#F07D42', foot: '#F0933E', knit: '#C93B4B', knitTrim: '#EEF5FB', glow: '#00E5FF'
        },
        adelie_slate: {
            coat: '#34495E', belly: '#F2F7FB', gold: '#F7C948', beak: '#232830',
            beakAccent: '#E8683C', foot: '#EB8838', knit: '#2F6FD6', knitTrim: '#FFF6E5', glow: '#00E5FF'
        },
        pastel_glacier: {
            coat: '#6384A6', belly: '#FFFFFF', gold: '#FFD27D', beak: '#3B4A5A',
            beakAccent: '#FF9A6C', foot: '#F7A859', knit: '#3B8C5A', knitTrim: '#FFF6E5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emperor_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        P: plumpness,
        hipY: 0.165 * S,
        bodyH: 0.285 * S,
        bodyRx: 0.125 * S * plumpness,
        bodyRz: 0.112 * S * plumpness,
        craniumH: 0.178 * S,
        craniumW: 0.194 * S,
        headLen: 0.174 * S,
        wingLen: 0.185 * S,
        wingSpan: (0.125 * plumpness * 2 + 0.185 * 1.45) * S,
        legLen: 0.060 * S,
        tailLen: 0.088 * S
    });

    const matCoat = makeMat('mat_penguin_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_penguin_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matGold = makeMat('mat_penguin_gold', 'organic_skin', {
        color: pal.gold, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matBeak = makeMat('mat_penguin_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.34, metalness: 0.06
    });
    const matBeakAccent = makeMat('mat_penguin_beak_accent', 'secondary_trim', {
        color: pal.beakAccent, roughness: 0.36, metalness: 0.04
    });
    const matFoot = makeMat('mat_penguin_foot', 'organic_skin', {
        color: pal.foot, roughness: 0.52, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matTongue = makeMat('mat_penguin_tongue', 'organic_skin', {
        color: '#FF7B89', roughness: 0.44, metalness: 0.02
    });
    const matBlush = makeMat('mat_penguin_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matEye = makeMat('mat_penguin_eye', 'glass_clear', {
        color: '#151821', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_penguin_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matKnit = makeMat('mat_penguin_knit', 'cloth_accent', {
        color: pal.knit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matKnitTrim = makeMat('mat_penguin_knit_trim', 'cloth_accent', {
        color: pal.knitTrim, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_penguin_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55
    });
    const matAuroraGem = makeMat('mat_penguin_aurora_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBadgeDecal = makeCanvasDecal('mat_penguin_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#243447';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C468';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.5);
            ctx.lineTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emperor_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_penguin_coat) matByName.mat_penguin_coat.color.set(p.coat);
        if (matByName.mat_penguin_belly) matByName.mat_penguin_belly.color.set(p.belly);
        if (matByName.mat_penguin_gold) matByName.mat_penguin_gold.color.set(p.gold);
        if (matByName.mat_penguin_beak) matByName.mat_penguin_beak.color.set(p.beak);
        if (matByName.mat_penguin_beak_accent) matByName.mat_penguin_beak_accent.color.set(p.beakAccent);
        if (matByName.mat_penguin_foot) matByName.mat_penguin_foot.color.set(p.foot);
        if (matByName.mat_penguin_knit) matByName.mat_penguin_knit.color.set(p.knit);
        if (matByName.mat_penguin_knit_trim) matByName.mat_penguin_knit_trim.color.set(p.knitTrim);
        if (matByName.mat_penguin_aurora_gem) {
            matByName.mat_penguin_aurora_gem.color.set(g);
            setDayEmissive(matByName.mat_penguin_aurora_gem, g, 0.22);
            setNightEmissive(matByName.mat_penguin_aurora_gem, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 18], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoProfile = [
        [0, -0.122 * S],
        [0.055 * S, -0.118 * S],
        [0.098 * S, -0.092 * S],
        [0.122 * S, -0.045 * S],
        [0.125 * S, 0.008 * S],
        [0.114 * S, 0.068 * S],
        [0.094 * S, 0.118 * S],
        [0.074 * S, 0.152 * S],
        [0, 0.162 * S]
    ];
    const torsoGeo = makeLatheProfile(torsoProfile, 24, [L.P, 1.0, (L.bodyRz / (0.125 * S))]);
    const torsoMesh = markNamedPart(makeMesh('penguin_torso', torsoGeo, matCoat));
    bodyPivot.add(torsoMesh);
    torsoGeo.dispose();

    const bellyGeo = makeCurvedPatch(L.bodyRx * 1.48, L.bodyH * 0.78, 0.012 * S, 1 / (L.bodyRx * 1.12), 1 / (L.bodyH * 0.88), { segX: 12, segY: 14, oval: 0.90 });
    const bellyMesh = makeMesh('penguin_belly_apron', bellyGeo, matBelly);
    bellyMesh.position.set(0, -0.014 * S, L.bodyRz * 0.96);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const bibGeo = makeCurvedPatch(L.bodyRx * 1.06, 0.072 * S, 0.010 * S, 1 / (L.bodyRx * 0.92), 1 / (L.bodyH * 0.82), { segX: 10, segY: 8, oval: 0.92 });
    const bibMesh = makeMesh('penguin_gold_bib', bibGeo, matGold);
    bibMesh.position.set(0, 0.088 * S, L.bodyRz * 0.81);
    bibMesh.rotation.x = -0.26;
    bodyPivot.add(bibMesh);
    bibGeo.dispose();

    const backTuftGeo = makeTaperedTube(
        [[0, 0.095 * S, -L.bodyRz * 0.82], [0, 0.020 * S, -L.bodyRz * 0.98], [0, -0.055 * S, -L.bodyRz * 0.92]],
        [0.014 * S, 0.018 * S, 0.012 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, -1] }
    );
    bodyPivot.add(makeMesh('penguin_back_tuft', backTuftGeo, matCoat));
    backTuftGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, 0.132 * S, 0.006 * S], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-16, 16] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.072 * S, 0.008 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.04, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('penguin_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const faceMaskGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.08, scaleY: 1.14, scaleZ: 0.42 });
    const cheekGoldGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 8, amp: 0.01, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.36 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mask = makeMesh(`penguin_face_mask_${side}`, faceMaskGeo, matBelly);
        snapToSurface(mask, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: -4, normalOffset: -0.010 * S });
        const goldCheek = makeMesh(`penguin_cheek_gold_${side}`, cheekGoldGeo, matGold);
        snapToSurface(goldCheek, headMesh, { parent: headPivot, azimuthDeg: sgn * 64, elevationDeg: -14, normalOffset: -0.006 * S });
    }
    faceMaskGeo.dispose();
    cheekGoldGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`penguin_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`penguin_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`penguin_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: 0, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`penguin_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 43, elevationDeg: -16, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const upperBeakGeo = makeTaperedTube(
        [[0, 0.002 * S, -0.014 * S], [0, 0.004 * S, 0.022 * S], [0, -0.002 * S, 0.058 * S], [0, -0.008 * S, 0.072 * S]],
        [0.024 * S, 0.020 * S, 0.011 * S, 0.004 * S], 12, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }
    );
    const upperBeak = markNamedPart(makeMesh('penguin_beak_upper', upperBeakGeo, matBeak));
    upperBeak.position.set(0, -0.014 * S, L.headLen * 0.44);
    headPivot.add(upperBeak);
    upperBeakGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.024 * S, L.headLen * 0.42], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerBeakGeo = makeTaperedTube(
        [[0, 0, -0.012 * S], [0, -0.002 * S, 0.020 * S], [0, 0.001 * S, 0.056 * S]],
        [0.019 * S, 0.015 * S, 0.006 * S], 10, 8, { profile: 'd_trim', aspect: 0.62, normalHint: [0, -1, 0] }
    );
    jawPivot.add(makeMesh('penguin_beak_lower', lowerBeakGeo, matBeakAccent));
    lowerBeakGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.35 });
    const tongueMesh = makeMesh('penguin_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.004 * S, 0.018 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: upperBeak, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const tuftAGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.026 * S, -0.004 * S], [0.018 * S, 0.040 * S, -0.012 * S]], [0.012 * S, 0.009 * S, 0.003 * S], 8, 6);
    const tuftA = makeMesh('penguin_crown_tuft_a', tuftAGeo, matCoat);
    tuftA.position.set(0.010 * S, L.craniumH * 0.44, 0.004 * S);
    headPivot.add(tuftA);
    tuftAGeo.dispose();

    const tuftBGeo = makeTaperedTube([[0, 0, 0], [-0.004 * S, 0.020 * S, -0.008 * S], [-0.010 * S, 0.030 * S, -0.018 * S]], [0.010 * S, 0.007 * S, 0.003 * S], 8, 6);
    const tuftB = makeMesh('penguin_crown_tuft_b', tuftBGeo, matCoat);
    tuftB.position.set(-0.006 * S, L.craniumH * 0.44, -0.004 * S);
    headPivot.add(tuftB);
    tuftBGeo.dispose();

    if (headgearStyle === 'pom_beanie') {
        const hatOff = makeBoneOffset(headPivot, 'beanie_off', [-0.14, 0.05, -0.20], [-0.008 * S, L.craniumH * 0.34, -0.012 * S], { isPreview: false });
        const cuffPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            cuffPts.push([Math.cos(a) * 0.084 * S, 0, Math.sin(a) * 0.080 * S]);
        }
        const cuffGeo = makeTaperedTube(cuffPts, 0.018 * S, 20, 8, { closed: true });
        hatOff.add(markNamedPart(makeMesh('penguin_beanie_cuff', cuffGeo, matKnitTrim)));
        cuffGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, 0.004 * S], [0.082 * S, 0.006 * S], [0.084 * S, 0.036 * S],
            [0.068 * S, 0.068 * S], [0.036 * S, 0.092 * S], [0, 0.100 * S]
        ], 20, [1.0, 1.0, 0.95]);
        hatOff.add(makeMesh('penguin_beanie_dome', domeGeo, matKnit));
        domeGeo.dispose();

        const stripePts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            stripePts.push([Math.cos(a) * 0.078 * S, 0.044 * S, Math.sin(a) * 0.074 * S]);
        }
        const stripeGeo = makeTaperedTube(stripePts, 0.008 * S, 18, 6, { closed: true });
        hatOff.add(makeMesh('penguin_beanie_stripe', stripeGeo, matKnitTrim));
        stripeGeo.dispose();

        const pomGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 4.5, seed: 17 });
        const pomMesh = makeMesh('penguin_beanie_pom', pomGeo, matKnitTrim);
        pomMesh.position.set(0, 0.114 * S, -0.004 * S);
        hatOff.add(pomMesh);
        pomGeo.dispose();
    } else if (headgearStyle === 'royal_crest') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const asymBoost = side === 'l' ? 1.12 : 0.96;
            for (let i = 0; i < 3; i++) {
                const lift = (0.012 + i * 0.014) * S * asymBoost;
                const spread = (0.046 + i * 0.016) * S * asymBoost;
                const plumeGeo = makeTaperedTube(
                    [
                        [0, 0, 0],
                        [sgn * spread * 0.45, lift * 0.75, -0.022 * S],
                        [sgn * spread, lift, -0.062 * S - i * 0.012 * S]
                    ],
                    [0.009 * S, 0.007 * S, 0.0025 * S], 10, 6, { profile: 'ribbon', aspect: 0.55 }
                );
                const plume = makeMesh(`penguin_crest_${side}_${i + 1}`, plumeGeo, matGold);
                plume.position.set(sgn * 0.056 * S, 0.034 * S, 0.042 * S - i * 0.008 * S);
                headPivot.add(plume);
                plumeGeo.dispose();
            }
        }
    }

    if (hasScarf) {
        const rNeckX = L.bodyRx * 0.72;
        const rNeckZ = L.bodyRz * 0.74;
        const scarfPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * rNeckX, 0.128 * S - Math.cos(a) * 0.012 * S, Math.cos(a) * rNeckZ + 0.004 * S]);
        }
        const scarfLoopGeo = makeTaperedTube(scarfPts, 0.022 * S, 24, 10, { closed: true, profile: 'strap', aspect: 1.25 });
        bodyPivot.add(markNamedPart(makeMesh('penguin_scarf_wrap', scarfLoopGeo, matKnit)));
        scarfLoopGeo.dispose();

        const tailScarfGeo = makeTaperedTube(
            [
                [0.042 * S, 0.118 * S, rNeckZ + 0.010 * S],
                [0.056 * S, 0.066 * S, L.bodyRz * 1.04],
                [0.064 * S, 0.008 * S, L.bodyRz * 1.08],
                [0.068 * S, -0.036 * S, L.bodyRz * 1.04]
            ],
            [0.022 * S, 0.024 * S, 0.026 * S, 0.025 * S], 12, 8, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1] }
        );
        bodyPivot.add(makeMesh('penguin_scarf_tail', tailScarfGeo, matKnit));
        tailScarfGeo.dispose();

        const stripeTailGeo = makeRoundedBox(0.050 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const stripeTail = makeMesh('penguin_scarf_stripe', stripeTailGeo, matKnitTrim);
        stripeTail.position.set(0.066 * S, -0.018 * S, L.bodyRz * 1.07);
        bodyPivot.add(stripeTail);
        stripeTailGeo.dispose();

        const fringeGeo = makeTaperedTube([[0, 0, 0], [0, -0.022 * S, 0.004 * S]], [0.0045 * S, 0.003 * S], 6, 5);
        for (let i = -1; i <= 1; i++) {
            const fr = makeMesh(`penguin_scarf_fringe_${i + 2}`, fringeGeo, matKnitTrim);
            fr.position.set(0.068 * S + i * 0.015 * S, -0.036 * S, L.bodyRz * 1.04);
            bodyPivot.add(fr);
        }
        fringeGeo.dispose();

        const rPin = 0.022 * S;
        const pinBezelGeo = makeLatheProfile([[0, 0], [rPin, 0], [rPin, 0.009 * S], [rPin * 0.85, 0.011 * S], [0, 0.011 * S]], 16);
        pinBezelGeo.rotateX(Math.PI * 0.5);
        const pinMesh = makeMesh('penguin_scarf_pin', pinBezelGeo, matBrass);
        pinMesh.position.set(0.044 * S, 0.108 * S, rNeckZ + 0.022 * S);
        bodyPivot.add(pinMesh);
        pinBezelGeo.dispose();

        mountSurfaceDecal('penguin_badge_decal', pinMesh, matBadgeDecal, [rPin * 1.65, rPin * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: bodyPivot
        });

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        const gemMesh = makeMesh('penguin_aurora_charm', gemGeo, matAuroraGem, false);
        gemMesh.position.set(0.044 * S, 0.082 * S, rNeckZ + 0.030 * S);
        bodyPivot.add(gemMesh);
        gemGeo.dispose();
    }

    const wingPath = [
        [0, 0.008 * S, 0],
        [0.016 * S, -L.wingLen * 0.34, -0.008 * S],
        [0.022 * S, -L.wingLen * 0.72, -0.014 * S],
        [0.010 * S, -L.wingLen, -0.006 * S]
    ];
    const wingStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.036 * S },
        { t: 0.34, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.046 * S },
        { t: 0.74, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.036 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.014 * S }
    ];
    const wingCapGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * (L.bodyRx * 0.88), 0.076 * S, -0.004 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-40, 45], y: [-35, 35], z: side === 'l' ? [-20, 75] : [-75, 20] }
        }));
        const wingOff = makeBoneOffset(wingPivot, `wing_${side}_off`, [0.06, -sgn * 0.14, sgn * 0.36], [0, 0, 0], { isPreview: false });
        const sidePath = wingPath.map(([px, py, pz]) => [sgn * px, py, pz]);
        const wingGeo = makeLoftSurface(sidePath, wingStations, {
            tubularSeg: 14, radialSeg: 12, normalHint: [sgn, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        wingOff.add(makeMesh(`penguin_wing_${side}`, wingGeo, matCoat));
        wingGeo.dispose();

        const innerGeo = makeCurvedPatch(0.056 * S, L.wingLen * 0.68, 0.005 * S, 0, 0, { segX: 6, segY: 8, oval: 0.90 });
        const innerMesh = makeMesh(`penguin_wing_inner_${side}`, innerGeo, matBelly);
        innerMesh.rotation.y = -sgn * Math.PI * 0.5;
        innerMesh.position.set(sgn * 0.006 * S, -L.wingLen * 0.52, -0.010 * S);
        wingOff.add(innerMesh);
        innerGeo.dispose();

        const cap = makeMesh(`penguin_wing_cap_${side}`, wingCapGeo, matCoat);
        cap.position.set(-sgn * 0.004 * S, 0.004 * S, 0);
        wingOff.add(cap);
    }
    wingCapGeo.dispose();

    const legColGeo = makeTaperedTube([[0, 0.010 * S, 0], [0, -0.048 * S, 0.004 * S]], [0.024 * S, 0.020 * S], 8, 8);
    const heelGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.048 * S, 0.010 * S, 2, 2.25);
    const toeGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.046 * S, 0.008 * S, 2, 2.2);
    const webGeo = makeBeveledExtrude([[-0.030 * S, 0], [0.030 * S, 0], [0.038 * S, 0.042 * S], [-0.038 * S, 0.042 * S]], 0.009 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyPivot, [sgn * (L.bodyRx * 0.44), -0.106 * S, 0.012 * S], {
            role: 'leg_waddle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-15, 15] }
        }));
        legPivot.add(makeMesh(`penguin_leg_${side}`, legColGeo, matCoat));

        const footOff = makeBoneOffset(legPivot, `foot_${side}_off`, [0, sgn * 0.28, 0], [0, -0.046 * S, 0.016 * S], { isPreview: false });
        const heel = makeMesh(`penguin_foot_heel_${side}`, heelGeo, matFoot);
        heel.position.set(0, 0, -0.004 * S);
        footOff.add(heel);

        for (let t = -1; t <= 1; t++) {
            const toe = makeMesh(`penguin_toe_${t + 2}_${side}`, toeGeo, matFoot);
            toe.position.set(t * 0.020 * S, -0.003 * S, 0.028 * S - Math.abs(t) * 0.004 * S);
            toe.rotation.y = t * 0.24;
            footOff.add(toe);
        }
        const web = makeMesh(`penguin_web_${side}`, webGeo, matFoot);
        web.position.set(0, -0.008 * S, 0.006 * S);
        footOff.add(web);
    }
    legColGeo.dispose(); heelGeo.dispose(); toeGeo.dispose(); webGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -0.072 * S, -L.bodyRz * 0.78], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 25], y: [-35, 35] }
    }));
    const tailRes = makeSkinnedTube(
        'penguin_tail',
        [[0, 0, 0.018 * S], [0, -0.014 * S, -0.036 * S], [0, -0.026 * S, -L.tailLen]],
        [0.030 * S, 0.022 * S, 0.010 * S],
        matCoat,
        { boneCount: 2, bonePrefix: 'tail', parent: tailPivot, profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0] }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-30, 30] } });
    }
    const tailTipGeo = makeBeveledExtrude([[-0.018 * S, 0], [0.018 * S, 0], [0, 0.028 * S]], 0.009 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S });
    const tailTip = makeMesh('penguin_tail_tip', tailTipGeo, matCoat);
    tailTip.rotation.y = Math.PI;
    tailTip.position.set(0, 0, 0.004 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.058 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, 0.045 * S, -L.bodyRz * 0.96], [0, Math.PI, 0], { accepts: ['backpack', 'cape_gear'] });

    addAutoCollider(bodyPivot, { name: 'col_penguin_body', type: 'capsule', axis: 'y', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_penguin_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4))
        }
    });
}