// Asset: golden_feathered_eagle | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer / pet_companion) | Commercial Pop Mart Vinyl Style

export const meta = {
    id: 'golden_feathered_eagle',
    name: 'Golden Feathered Eagle',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'perching_bird'],
    sceneTags: ['eagle', 'bird', 'raptor', 'avian', 'wildlife', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_eagle', options: ['golden_eagle', 'harpy_eagle', 'bald_eagle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.25, min: 1.10, max: 1.45, step: 0.05 },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.10, min: 0.90, max: 1.35, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        crestStyle: { type: 'select', group: 'structure', default: 'crown', options: ['crown', 'sleek', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Seraph Crest', values: { colorway: 'golden_eagle', accentColor: '', bodyLength: 1.25, wingSpanRatio: 1.10, foldAmount: 0.0, crestStyle: 'crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perched Compact', values: { colorway: 'bald_eagle', accentColor: '', bodyLength: 1.10, wingSpanRatio: 0.90, foldAmount: 0.8, crestStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Wind-Rider', values: { colorway: 'harpy_eagle', accentColor: '', bodyLength: 1.45, wingSpanRatio: 1.30, foldAmount: 0.0, crestStyle: 'crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Aurora', values: { colorway: 'golden_eagle', accentColor: '#00E5FF', bodyLength: 1.25, wingSpanRatio: 1.15, foldAmount: 0.2, crestStyle: 'crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Sky-Dart', values: { colorway: 'bald_eagle', accentColor: '#FF9E2C', bodyLength: 1.20, wingSpanRatio: 1.20, foldAmount: 0.0, crestStyle: 'sleek', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_wings', 'golden_vinyl_ranger', 'golden_mochi_shiba', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeTaperedTube, makeCurvedPatch, makeFaceted, makeRoundedBox,
        makeBackMountWingChain, buildAvianWingPlumage, buildCreatureTail,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_eagle', 'harpy_eagle', 'bald_eagle'], 'golden_eagle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.10, 1.45, 1.25);
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.90, 1.35, 1.10);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const crestStyle = pick(options.crestStyle, ['crown', 'sleek', 'none'], 'crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpanRatio, foldAmount, crestStyle, nightMode, scale: S });

    const PALETTES = {
        golden_eagle: { body: '#6E4726', feathers: '#9C6B3F', beak: '#D4A24C', eyes: '#FFF6E5', glow: '#FF9E2C' },
        harpy_eagle: { body: '#3A414A', feathers: '#7A828E', beak: '#2E333B', eyes: '#EEF5FB', glow: '#FF3B6B' },
        bald_eagle: { body: '#5A3A22', feathers: '#EEF5FB', beak: '#FF9E2C', eyes: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_eagle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.18 * S, chestRy: 0.22 * S, headLen: 0.38 * S,
        tailLen: 0.44 * S, scapulaHalfW: 0.08 * S,
        humerusLen: 0.32 * S * wingSpanRatio, radiusLen: 0.36 * S * wingSpanRatio, manusLen: 0.38 * S * wingSpanRatio
    });

    const matBody = makeMat('mat_eagle_body', 'organic_skin', { color: pal.body, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matFeathers = makeMat('mat_eagle_feathers', 'organic_skin', { color: pal.feathers, roughness: 0.68, metalness: 0.05 });
    const matBeak = makeMat('mat_eagle_beak', 'organic_skin', { color: pal.beak, roughness: 0.28, metalness: 0.15, microKind: 'horn_bone' });
    const matEyes = makeMat('mat_eagle_eyes', 'glass_clear', { color: pal.eyes, roughness: 0.08, metalness: 0.12 });
    const matGlow = makeMat('mat_eagle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_eagle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eagle_body) matByName.mat_eagle_body.color.set(p.body);
        if (matByName.mat_eagle_feathers) matByName.mat_eagle_feathers.color.set(p.feathers);
        if (matByName.mat_eagle_beak) matByName.mat_eagle_beak.color.set(p.beak);
        if (matByName.mat_eagle_eyes) matByName.mat_eagle_eyes.color.set(p.eyes);
        if (matByName.mat_eagle_glow) {
            matByName.mat_eagle_glow.color.set(g);
            setDayEmissive(matByName.mat_eagle_glow, g, 0.3);
            setNightEmissive(matByName.mat_eagle_glow, g, 1.5);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.chestRy * 1.5, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-20, 20] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.62, 0.02 * S, { dorsalRidge: 0.08, sternalKeel: 0.12 });
    bodyPivot.add(markNamedPart(makeMesh('eagle_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyPatch = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.52, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.82 });
    const bellyMesh = makeMesh('eagle_belly_patch', bellyPatch, matFeathers);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyPatch.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, L.chestRy * 0.9, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-75, 75], z: [-25, 25] }
    }));

    const headSpec = { headProfile: 'stylized_bird', headLen: L.headLen, craniumW: 0.22 * S, craniumH: 0.20 * S, snoutW: 0.15 * S, snoutH: 0.14 * S, snoutDrop: 0.04 * S };
    const headMesh = markNamedPart(makeMesh('eagle_head', makeCreatureHeadLoft(headSpec), colorway === 'bald_eagle' ? matFeathers : matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matBeak }, { archetypeRole: 'raptor', irisColor: glowHex });

    if (crestStyle !== 'none') {
        const cLen = crestStyle === 'crown' ? 0.14 * S : 0.09 * S;
        const crestGeo = makeTaperedTube([[0, 0.10 * S, -0.04 * S], [0, 0.18 * S, -0.10 * S], [0, 0.15 * S, -0.18 * S]], [0.03 * S, 0.015 * S, 0.005 * S], 8, 5);
        const crestMesh = makeMesh('eagle_crest', crestGeo, matFeathers);
        headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    const hubPivot = makeBonePivot('harness_hub_pivot', bodyPivot, [0, L.chestRy * 0.65, -0.04 * S], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
    });

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubPivot, {
            space: 'creature_body', wingType: 'avian', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const shCap = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.05 * S, 0.014 * S, 2, 2.5), matFeathers);
        shCap.position.set(sgn * 0.02 * S, 0.01 * S, 0);
        chain.shoulderHost.add(shCap);

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.05 * S, 0.05 * S, 0.04 * S, 0.012 * S, 2, 2.5), matBody);
        chain.elbowHost.add(elKnuckle);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.04 * S, 0.04 * S, 0.03 * S, 0.01 * S, 2, 2.5), matBody);
        chain.wristHost.add(wrKnuckle);

        buildAvianWingPlumage(chain, {
            primary: matFeathers,
            covert: matBody,
            tip: matGlow,
            frame: matFeathers
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 7
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', name: 'eagle_tail',
        length: L.tailLen, rMid: 0.06 * S, rTip: 0.024 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);

    const fanPlumage = makeCurvedPatch(0.24 * S, 0.28 * S, 0.005 * S, 0.8, 0, { oval: 0.65 });
    const tailFan = makeMesh('eagle_tail_fan', fanPlumage, matFeathers);
    tailFan.rotation.x = Math.PI * 0.15;
    tailFan.position.set(0, 0, -L.tailLen * 0.45);
    tailRes.tipBone.add(tailFan);
    fanPlumage.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPos = [sgn * L.chestRx * 0.82, -L.chestRy * 0.62, -L.halfL * 0.34];
        
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyPivot, hipPos, {
            role: 'hip_thigh', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 45], z: [-12, 12] }
        }));

        const thighGeo = makeTaperedTube([[0, 0, 0], [0, -0.16 * S, -0.04 * S]], [0.062 * S, 0.04 * S], 8, 6);
        const thigh = makeMesh(`eagle_thigh_${side}`, thighGeo, matBody);
        legPivot.add(thigh);
        thighGeo.dispose();

        const shankPivot = markNamedPart(makeBonePivot(`shank_${side}_pivot`, legPivot, [0, -0.16 * S, -0.04 * S], {
            role: 'knee_shank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
        }));

        const shankGeo = makeTaperedTube([[0, 0, 0], [0, -0.14 * S, 0.05 * S]], [0.038 * S, 0.024 * S], 8, 6);
        const shank = makeMesh(`eagle_shank_${side}`, shankGeo, matBeak);
        shankPivot.add(shank);
        shankGeo.dispose();

        const footPivot = markNamedPart(makeBonePivot(`foot_${side}_pivot`, shankPivot, [0, -0.14 * S, 0.05 * S], {
            role: 'ankle_foot', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-15, 15] }
        }));

        for (const tIdx of [1, 2, 3]) {
            const tSgn = tIdx === 1 ? -0.4 : (tIdx === 3 ? 0.4 : 0);
            const talonGeo = makeTaperedTube([[0, 0, 0], [tSgn * 0.04 * S, -0.05 * S, 0.07 * S], [tSgn * 0.05 * S, -0.08 * S, 0.09 * S]], [0.016 * S, 0.011 * S, 0.003 * S], 6, 5);
            const talon = makeMesh(`eagle_talon_${side}_${tIdx}`, talonGeo, matBeak);
            footPivot.add(talon);
            talonGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, 0.12 * S, -0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, [0, -0.02 * S, L.headLen * 0.65], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_eagle_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.38 * S).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}