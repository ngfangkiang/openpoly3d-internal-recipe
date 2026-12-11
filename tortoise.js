// Asset: tortoise | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Domed vinyl-chibi land tortoise with hexagonal carapace scutes, plastron,
// articulated neck/head/jaw, 4 columnar scaled legs, stubby tail, and asymmetric moss flora.

export const meta = {
    id: 'tortoise',
    name: 'Forest Land Tortoise',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'armored_shell', 'facial_correctives'],
    sceneTags: ['tortoise', 'turtle', 'reptile', 'wildlife', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_emerald', options: ['forest_emerald', 'desert_ochre', 'volcanic_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellDome: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.24, step: 0.04 },
        scuteStyle: { type: 'select', group: 'structure', default: 'classic', options: ['classic', 'pyramidal'] },
        hasMossFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forest Tortoise',
            values: { colorway: 'forest_emerald', accentColor: '', shellDome: 1.0, scuteStyle: 'classic', hasMossFlora: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Hatchling',
            values: { colorway: 'desert_ochre', accentColor: '', shellDome: 0.86, scuteStyle: 'classic', hasMossFlora: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Ancient Elder',
            values: { colorway: 'forest_emerald', accentColor: '#FF9E2C', shellDome: 1.22, scuteStyle: 'pyramidal', hasMossFlora: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Grove Spirit',
            values: { colorway: 'volcanic_jade', accentColor: '#00E5FF', shellDome: 1.08, scuteStyle: 'pyramidal', hasMossFlora: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Star-Shell Dune',
            values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', shellDome: 0.94, scuteStyle: 'pyramidal', hasMossFlora: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'wild_fern_cluster', 'hollow_oak_log', 'pond_lily_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, buildCreatureFacialFeatures, makeSkinnedLimb,
        makeSculptedPawOrHoof, makeGroundFoliageClump,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_emerald', 'desert_ochre', 'volcanic_jade'], 'forest_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellDome = clamp(options.shellDome, 0.84, 1.24, 1.0);
    const scuteStyle = pick(options.scuteStyle, ['classic', 'pyramidal'], 'classic');
    const hasMossFlora = options.hasMossFlora !== undefined ? Boolean(options.hasMossFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shellDome, scuteStyle, hasMossFlora, nightMode, scale: S });

    const PALETTES = {
        forest_emerald: {
            shell: '#4B5D38', scute: '#7D6A3B', scuteCap: '#C5A059', rim: '#5B492D',
            plastron: '#D9C396', skin: '#6D8354', skinScale: '#50633D', claw: '#D4C39A',
            moss: '#4E8C41', glow: '#FF9E2C', eye: '#D48A2C'
        },
        desert_ochre: {
            shell: '#7A5635', scute: '#B8894A', scuteCap: '#E2C285', rim: '#5E4127',
            plastron: '#E8D5B0', skin: '#A6895B', skinScale: '#7C623E', claw: '#DFCFAF',
            moss: '#6A8E4E', glow: '#FF9E2C', eye: '#C87828'
        },
        volcanic_jade: {
            shell: '#2F4644', scute: '#496E68', scuteCap: '#7BA89C', rim: '#2A363A',
            plastron: '#9FB3A8', skin: '#4A5E5A', skinScale: '#344441', claw: '#B8C4B8',
            moss: '#3B8C5A', glow: '#00E5FF', eye: '#38B8C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 0.76 * S,
        halfL: 0.38 * S,
        chestRx: 0.215 * S,
        chestRy: 0.105 * S,
        hipY: 0.235 * S,
        shellRx: 0.265 * S,
        shellRz: 0.395 * S,
        shellH: 0.255 * shellDome * S,
        shellBaseY: -0.018 * S,
        frontZ: 0.215 * S,
        rearZ: -0.215 * S,
        headLen: 0.175 * S,
        craniumW: 0.126 * S,
        craniumH: 0.112 * S,
        snoutW: 0.074 * S,
        snoutH: 0.062 * S,
        rCrestGem: 0.016 * S
    });

    const matShell = makeMat('mat_tortoise_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matScute = makeMat('mat_tortoise_scute', 'secondary_trim', {
        color: pal.scute, roughness: 0.54, metalness: 0.03, microKind: 'horn_bone'
    });
    const matScuteCap = makeMat('mat_tortoise_scute_cap', 'secondary_trim', {
        color: pal.scuteCap, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
    });
    const matRim = makeMat('mat_tortoise_rim', 'wood_natural', {
        color: pal.rim, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone'
    });
    const matPlastron = makeMat('mat_tortoise_plastron', 'stone_mineral', {
        color: pal.plastron, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone'
    });
    const matSkin = makeMat('mat_tortoise_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle',
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSkinScale = makeMat('mat_tortoise_scale', 'organic_skin', {
        color: pal.skinScale, roughness: 0.66, metalness: 0.02, microKind: 'scales'
    });
    const matClaw = makeMat('mat_tortoise_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_tortoise_dark', 'stone_mineral', {
        color: '#2A2D28', roughness: 0.78, metalness: 0.02
    });
    const matGum = makeMat('mat_tortoise_gum', 'organic_skin', {
        color: '#6E3B3B', roughness: 0.62, metalness: 0.0
    });
    const matTongue = makeMat('mat_tortoise_tongue', 'organic_skin', {
        color: '#B85D5D', roughness: 0.56, metalness: 0.0
    });
    const matMoss = makeMat('mat_tortoise_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_tortoise_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tortoise_shell) matByName.mat_tortoise_shell.color.set(p.shell);
        if (matByName.mat_tortoise_scute) matByName.mat_tortoise_scute.color.set(p.scute);
        if (matByName.mat_tortoise_scute_cap) matByName.mat_tortoise_scute_cap.color.set(p.scuteCap);
        if (matByName.mat_tortoise_rim) matByName.mat_tortoise_rim.color.set(p.rim);
        if (matByName.mat_tortoise_plastron) matByName.mat_tortoise_plastron.color.set(p.plastron);
        if (matByName.mat_tortoise_skin) matByName.mat_tortoise_skin.color.set(p.skin);
        if (matByName.mat_tortoise_scale) matByName.mat_tortoise_scale.color.set(p.skinScale);
        if (matByName.mat_tortoise_claw) matByName.mat_tortoise_claw.color.set(p.claw);
        if (matByName.mat_tortoise_moss) matByName.mat_tortoise_moss.color.set(p.moss);
        if (matByName.mat_tortoise_glow) {
            matByName.mat_tortoise_glow.color.set(g);
            setDayEmissive(matByName.mat_tortoise_glow, g, 0.14);
            setNightEmissive(matByName.mat_tortoise_glow, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-24, 24], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 1.0, 0.94, 0.008 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.22
    });
    bodyPivot.add(markNamedPart(makeMesh('tortoise_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matSkin)));

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral Plastron & Side Bridges
    const plastronGeo = makeRoundedBox(L.shellRx * 1.46, 0.044 * S, L.shellRz * 1.56, 0.018 * S, 2, 2.3);
    const plastronMesh = markNamedPart(makeMesh('tortoise_plastron', plastronGeo, matPlastron));
    plastronMesh.position.set(0, sMid.botY + 0.016 * S, 0);
    bodyPivot.add(plastronMesh);
    plastronGeo.dispose();

    const bellyPatchGeo = makeCurvedPatch(L.shellRx * 1.18, L.shellRz * 1.15, 0.006 * S, 1 / (L.shellRx * 1.8), 0, { segX: 6, segY: 4, oval: 0.72 });
    const bellyPatch = makeMesh('tortoise_plastron_plate', bellyPatchGeo, matScuteCap);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY - 0.005 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    const bridgeGeo = makeRoundedBox(0.052 * S, 0.068 * S, L.shellRz * 0.62, 0.016 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bridge = makeMesh(`tortoise_bridge_${side}`, bridgeGeo, matPlastron);
        bridge.position.set(sgn * (L.shellRx * 0.74), L.shellBaseY - 0.022 * S, 0);
        bridge.rotation.z = sgn * 0.28;
        bodyPivot.add(bridge);
    }
    bridgeGeo.dispose();

    // Domed Carapace Shell (exact ellipsoid profile for mathematical scute placement)
    const domePairs = [[0, 0]];
    const domeSteps = 10;
    for (let i = 0; i <= domeSteps; i++) {
        const el = (i / domeSteps) * Math.PI * 0.5;
        const flare = i === 0 ? 1.03 : 1.0;
        domePairs.push([Math.cos(el) * flare, Math.sin(el)]);
    }
    domePairs.push([0, 1.0]);
    const carapaceGeo = makeLatheProfile(domePairs, 22, [L.shellRx, L.shellH, L.shellRz]);
    const carapaceMesh = markNamedPart(makeMesh('tortoise_carapace', carapaceGeo, matShell));
    carapaceMesh.position.set(0, L.shellBaseY, 0);
    bodyPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    // Marginal Rim Skirt
    const rimPts = [];
    const rimSegs = 20;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const archLift = (Math.abs(Math.cos(a)) > 0.85) ? 0.012 * S : 0;
        rimPts.push([
            Math.sin(a) * L.shellRx * 1.01,
            L.shellBaseY + 0.014 * S + archLift,
            Math.cos(a) * L.shellRz * 1.01
        ]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.024 * S, 24, 8, { closed: true, profile: 'd_trim', aspect: 0.78 });
    bodyPivot.add(markNamedPart(makeMesh('tortoise_marginal_rim', rimGeo, matRim)));
    rimGeo.dispose();

    // Analytical Dome Evaluator & Hexagonal Scute Builder
    const upVec = new THREE.Vector3(0, 1, 0);
    const evalDome = (elRad, azRad) => {
        const ce = Math.cos(elRad);
        const se = Math.sin(elRad);
        const sa = Math.sin(azRad);
        const ca = Math.cos(azRad);
        const pos = new THREE.Vector3(L.shellRx * ce * sa, L.shellBaseY + L.shellH * se, L.shellRz * ce * ca);
        const normal = new THREE.Vector3((ce * sa) / L.shellRx, se / L.shellH, (ce * ca) / L.shellRz).normalize();
        return { pos, normal };
    };
    const makeHexPts = (rx, rz) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
        }
        return pts;
    };
    const mountScute = (name, elDeg, azDeg, rx, rz, thick, matBase, addPyramid) => {
        const elRad = (elDeg * Math.PI) / 180;
        const azRad = (azDeg * Math.PI) / 180;
        const { pos, normal } = evalDome(elRad, azRad);
        const baseGeo = makeBeveledExtrude(makeHexPts(rx, rz), thick, Math.min(0.006 * S, thick * 0.35), {
            axis: 'y', cornerRadius: Math.min(rx, rz) * 0.22
        });
        const scute = makeMesh(name, baseGeo, matBase);
        scute.position.copy(pos).addScaledVector(normal, thick * 0.18);
        scute.quaternion.setFromUnitVectors(upVec, normal);
        scute.rotateY(azRad);
        bodyPivot.add(scute);
        baseGeo.dispose();

        if (addPyramid) {
            const capThick = thick * 0.92;
            const capGeo = makeBeveledExtrude(makeHexPts(rx * 0.56, rz * 0.56), capThick, Math.min(0.005 * S, capThick * 0.35), {
                axis: 'y', cornerRadius: Math.min(rx, rz) * 0.14
            });
            const cap = makeMesh(`${name}_cap`, capGeo, matScuteCap);
            cap.position.copy(pos).addScaledVector(normal, thick * 0.72);
            cap.quaternion.setFromUnitVectors(upVec, normal);
            cap.rotateY(azRad);
            bodyPivot.add(cap);
            capGeo.dispose();
        }
    };

    const isPyr = scuteStyle === 'pyramidal';
    const scuteThick = (isPyr ? 0.022 : 0.015) * S;

    // 4 Vertebral Dorsal Scutes along spine
    const dorsalSpecs = [
        ['dorsal_1', 38, 0, 0.064 * S, 0.068 * S],
        ['dorsal_2', 74, 0, 0.072 * S, 0.074 * S],
        ['dorsal_3', 74, 180, 0.072 * S, 0.074 * S],
        ['dorsal_4', 36, 180, 0.062 * S, 0.066 * S]
    ];
    for (const [tag, elD, azD, rx, rz] of dorsalSpecs) {
        mountScute(`tortoise_scute_${tag}`, elD, azD, rx, rz, scuteThick, matScute, isPyr);
    }

    // 6 Costal Lateral Scutes (3 Left, 3 Right)
    const costalAngles = [
        [36, 48, 0.064 * S, 0.068 * S],
        [40, 90, 0.068 * S, 0.074 * S],
        [36, 132, 0.064 * S, 0.068 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        costalAngles.forEach(([elD, azD, rx, rz], idx) => {
            mountScute(`tortoise_scute_costal_${side}${idx + 1}`, elD, sgn * azD, rx, rz, scuteThick * 0.92, matScute, isPyr);
        });
    }

    // Marginal Scute Studs around perimeter (including rear supracaudal & front nuchal)
    const margGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.036 * S, 0.007 * S, 2, 2.2);
    for (let i = 0; i < 8; i++) {
        const azRad = ((i * 45 + 22.5) * Math.PI) / 180;
        const { pos, normal } = evalDome(0.14, azRad);
        const stud = makeMesh(`tortoise_marg_${i + 1}`, margGeo, matRim);
        stud.position.copy(pos).addScaledVector(normal, 0.004 * S);
        stud.quaternion.setFromUnitVectors(upVec, normal);
        stud.rotateY(azRad);
        bodyPivot.add(stud);
    }
    margGeo.dispose();

    // Small Asymmetric Glowing Dewdrop Crystal / Crest Accent on Front-Right Marginal Scute
    const crestSurf = evalDome(0.46, -0.42);
    const crestGemGeo = makeSmoothBlob(L.rCrestGem, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.85, seed: 19 });
    const crestGem = makeMesh('tortoise_shell_gem', crestGemGeo, matGlow, false);
    crestGem.position.copy(crestSurf.pos).addScaledVector(crestSurf.normal, 0.012 * S);
    crestGem.quaternion.setFromUnitVectors(upVec, crestSurf.normal);
    bodyPivot.add(crestGem);
    crestGemGeo.dispose();

    // Asymmetric Moss & Bioluminescent Forest Flora on Left-Rear Carapace (Clear of Center Rider Seat)
    if (hasMossFlora) {
        const mossSpots = [
            { el: 44, az: 122, r: 0.056 * S, sy: 0.42 },
            { el: 34, az: 146, r: 0.044 * S, sy: 0.46 },
            { el: 50, az: 96, r: 0.038 * S, sy: 0.40 }
        ];
        mossSpots.forEach((ms, idx) => {
            const { pos, normal } = evalDome((ms.el * Math.PI) / 180, (ms.az * Math.PI) / 180);
            const mGeo = makeSmoothBlob(ms.r, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.2, scaleY: ms.sy, scaleZ: 1.05, seed: 31 + idx * 7 });
            const mMesh = makeMesh(`tortoise_moss_${idx + 1}`, mGeo, matMoss);
            mMesh.position.copy(pos).addScaledVector(normal, 0.008 * S);
            mMesh.quaternion.setFromUnitVectors(upVec, normal);
            bodyPivot.add(mMesh);
            mGeo.dispose();
        });

        // 3 Clustered Bioluminescent Mushrooms on the Left-Rear Moss Mound
        const mushSpecs = [
            { el: 45, az: 120, h: 0.044 * S, rCap: 0.025 * S, tilt: 0.14 },
            { el: 41, az: 132, h: 0.032 * S, rCap: 0.018 * S, tilt: -0.18 },
            { el: 48, az: 110, h: 0.026 * S, rCap: 0.014 * S, tilt: 0.22 }
        ];
        mushSpecs.forEach((mu, idx) => {
            const { pos, normal } = evalDome((mu.el * Math.PI) / 180, (mu.az * Math.PI) / 180);
            const stemGeo = makeLatheProfile([[0, 0], [mu.rCap * 0.28, 0], [mu.rCap * 0.20, mu.h], [0, mu.h]], 8);
            const stem = makeMesh(`tortoise_mush_stem_${idx + 1}`, stemGeo, matPlastron);
            stem.position.copy(pos).addScaledVector(normal, 0.005 * S);
            stem.quaternion.setFromUnitVectors(upVec, normal);
            stem.rotateZ(mu.tilt);
            bodyPivot.add(stem);
            stemGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, 0], [mu.rCap, 0.002 * S], [mu.rCap * 0.85, mu.rCap * 0.45],
                [mu.rCap * 0.42, mu.rCap * 0.72], [0, mu.rCap * 0.78]
            ], 10);
            const cap = makeMesh(`tortoise_mush_cap_${idx + 1}`, capGeo, matGlow, false);
            cap.position.set(0, mu.h - 0.003 * S, 0);
            stem.add(cap);
            capGeo.dispose();
        });

        // Small Sprouting Forest Fern Clump beside Moss
        const fernSurf = evalDome((35 * Math.PI) / 180, (142 * Math.PI) / 180);
        const fernClump = makeGroundFoliageClump('tortoise_shell_fern', matMoss, {
            blades: 5, width: 0.024 * S, height: 0.068 * S, tiltDeg: 28, shadow: true
        });
        fernClump.position.copy(fernSurf.pos).addScaledVector(fernSurf.normal, 0.006 * S);
        fernClump.quaternion.setFromUnitVectors(upVec, fernSurf.normal);
        bodyPivot.add(fernClump);
    }

    // Articulated Skinned Neck & Wrinkled Throat Collar
    const neck = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        zNeck: L.halfL * 0.82,
        embedChest: 0.055 * S,
        embedHead: 0.028 * S,
        neckH: 0.068 * S,
        neckFwd: 0.145 * S,
        rBase: 0.060 * S,
        rMid: 0.048 * S,
        rTip: 0.043 * S,
        aspect: 0.92,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'tortoise_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        limitsDeg: { x: [-22, 26], y: [-36, 36], z: [-14, 14] }
    });

    // Ventral Throat Wrinkle Folds via evalNeckSurfaceAt
    const foldGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.2);
    for (const [idx, uVal] of [0.28, 0.56].entries()) {
        const info = neck.evalNeckSurfaceAt(uVal, Math.PI, -0.004 * S);
        const fold = makeMesh(`tortoise_throat_fold_${idx + 1}`, foldGeo, matSkinScale);
        fold.position.set(info.localPos[0], info.localPos[1], info.localPos[2]);
        fold.rotation.x = info.rotX;
        info.bone.add(fold);
    }
    foldGeo.dispose();

    // Head Pivot on neck.tipBone + Tortoise Skull & Facial Features
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: -0.010 * S,
        browRidge: 0.012 * S,
        orbitIndent: 0.009 * S,
        cheekboneFlare: 0.014 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('tortoise_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, primary: matSkin, trim: matSkinScale, horn: matClaw,
        nostril: matDark, trimDark: matDark, gum: matGum, teeth: matClaw, tongue: matTongue
    }, {
        archetypeRole: 'default',
        irisColor: pal.eye,
        pupilShape: 'round',
        browFierceness: 0.12,
        hasArticulatedJaw: true,
        fangPairs: 0,
        attachCorrectives: true
    });

    // Subtle Keratin Upper Beak Rim & Cheek Scales
    const beakGeo = makeRoundedBox(L.snoutW * 0.72, 0.018 * S, 0.032 * S, 0.007 * S, 2, 2.2);
    const beakMesh = makeMesh('tortoise_beak_rim', beakGeo, matClaw);
    beakMesh.position.set(0, -0.018 * S, L.headLen * 0.76);
    headPivot.add(beakMesh);
    beakGeo.dispose();

    const cheekScaleGeo = makeSmoothBlob(0.015 * S, { wSeg: 7, hSeg: 6, amp: 0.04, scaleX: 0.45, scaleY: 0.85, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cScale = makeMesh(`tortoise_cheek_scale_${side}`, cheekScaleGeo, matSkinScale);
        cScale.position.set(sgn * (L.craniumW * 0.46), -0.012 * S, L.headLen * 0.24);
        headPivot.add(cScale);
    }
    cheekScaleGeo.dispose();

    // 4 Columnar Scaled Tortoise Legs (Per-Pair Grounded Drop & +X Sign Law)
    const legScaleGeo = makeSmoothBlob(0.016 * S, { wSeg: 7, hSeg: 5, amp: 0.05, scaleX: 1.05, scaleY: 0.65, scaleZ: 0.42 });
    const legPairLens = { f: 0.16 * S, r: 0.16 * S };
    const footClearY = 0.038 * S;

    const legPairConfigs = [
        { prefix: 'f', zPos: L.frontZ, slice: sFront, xFrac: 0.86, restDeg: 10, lowerDeg: -14, ankleDeg: 4 },
        { prefix: 'r', zPos: L.rearZ, slice: sRear, xFrac: 0.84, restDeg: -18, lowerDeg: 36, ankleDeg: -18 }
    ];

    for (const cfg of legPairConfigs) {
        const originY = cfg.slice.cy - cfg.slice.ry * 0.26;
        const a1 = (cfg.restDeg * Math.PI) / 180;
        const a2 = ((cfg.restDeg + cfg.lowerDeg) * Math.PI) / 180;
        const a3 = ((cfg.restDeg + cfg.lowerDeg + cfg.ankleDeg) * Math.PI) / 180;
        const cosSum = 0.44 * Math.cos(a1) + 0.36 * Math.cos(a2) + 0.20 * Math.cos(a3);
        const totalDrop = Math.max(0.09 * S, (L.hipY + originY - footClearY) / Math.max(0.65, cosSum));
        legPairLens[cfg.prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${cfg.prefix}${side}`, matSkin, {
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                digitigrade: true,
                profile: 'anatomical_leg',
                isLeg: true,
                rTop: 0.054 * S,
                rJoint: 0.048 * S,
                rEnd: 0.044 * S,
                chubbyFlare: 0.22,
                origin: [sgn * (cfg.slice.rx * cfg.xFrac), originY, cfg.zPos],
                restAngleXDeg: cfg.restDeg,
                lowerBendXDeg: cfg.lowerDeg,
                ankleBendXDeg: cfg.ankleDeg,
                upperBoneName: `leg_${cfg.prefix}${side}_pivot`,
                lowerBoneName: `shin_${cfg.prefix}${side}_pivot`,
                ankleBoneName: `ankle_${cfg.prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            if (leg.ankleBone && leg.jointSpecs.ankle) {
                registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            }

            // Chunky Reptilian Foot with Blunt Claws Planted Flat on y = 0
            const foot = makeSculptedPawOrHoof(`tortoise_foot_${cfg.prefix}${side}`, 'reptile_talon', {
                primary: matSkin, skin: matSkin, claw: matClaw, horn: matClaw, trim: matSkinScale, pad: matDark
            }, { scale: S * 0.88 });
            const footHost = leg.ankleBone || leg.lowerBone;
            const footPos = leg.footLocalPos || leg.endLocalPos;
            const footRot = leg.footWorldFlatRot || leg.endRestRot;
            foot.position.set(footPos[0], footPos[1], footPos[2]);
            foot.rotation.set(footRot[0], footRot[1], footRot[2]);
            footHost.add(foot);

            // Armored Osteoderm Scales on Front of Forelegs
            if (cfg.prefix === 'f') {
                for (let k = 0; k < 2; k++) {
                    const sc = makeMesh(`tortoise_leg_scale_${side}${k + 1}`, legScaleGeo, matSkinScale);
                    sc.position.set(sgn * 0.008 * S, -totalDrop * (0.14 + k * 0.16), 0.042 * S);
                    sc.rotation.z = (rand() - 0.5) * 0.12;
                    leg.lowerAttachFrame.add(sc);
                }
            }
        }
    }
    legScaleGeo.dispose();

    // Stubby Conical Tortoise Tail
    buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        style: 'terrestrial',
        zAttach: -L.halfL * 0.82,
        embed: 0.032 * S,
        length: 0.125 * S,
        droopY: -0.024 * S,
        rBase: 0.034 * S,
        rMid: 0.022 * S,
        rTip: 0.009 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot',
        name: 'tortoise_tail',
        limitsDeg: { x: [-20, 25], y: [-32, 32] }
    });

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headPivot;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.024 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.shellBaseY + L.shellH + 0.012 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_tortoise_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_tortoise_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}