// Asset: fairy_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (wings) | Rig: aquatic_flyer (3-Stage Z-Fold + Back-Mount Handedness)
// Features: Botanical filigree hub, spinning fae crystal core, gossamer veined forewings & optional swallowtail hindwings

export const meta = {
    id: 'fairy_wings',
    name: 'Sylvan Fairy Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'fairy', 'wearable', 'fantasy', 'back_mount', 'elven'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_dew', options: ['sylvan_dew', 'monarch_amber', 'lunar_moth'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasLowerLobes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Dew Glide', values: { colorway: 'sylvan_dew', pauldronsTier: 1, spanRatio: 1.0, foldAmount: 0.0, hasLowerLobes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Sprite', values: { colorway: 'sylvan_dew', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasLowerLobes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monarch Empress', values: { colorway: 'monarch_amber', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasLowerLobes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lunar Moth Glow', values: { colorway: 'lunar_moth', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasLowerLobes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Dart', values: { colorway: 'monarch_amber', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasLowerLobes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_ranger_chibi', 'sylvan_tiara', 'fairy_dust_vfx', 'blossom_wand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_dew', 'monarch_amber', 'lunar_moth'], 'sylvan_dew');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasLowerLobes = options.hasLowerLobes !== undefined ? Boolean(options.hasLowerLobes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasLowerLobes, nightMode, scale: S });

    const PALETTES = {
        sylvan_dew: { frame: '#D4A24C', bark: '#6E4726', petal: '#3B8C5A', membrane: '#A8F0E8', veinNode: '#FFF6E5', core: '#00E5FF' },
        monarch_amber: { frame: '#C87D32', bark: '#5A3A22', petal: '#C93B4B', membrane: '#FFD180', veinNode: '#FFF6E5', core: '#FF9E2C' },
        lunar_moth: { frame: '#B8C4D0', bark: '#3A414A', petal: '#5B4B8A', membrane: '#C8D8FF', veinNode: '#EEF5FB', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sylvan_dew;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.056 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.30 * S * spanRatio,
        radiusLen: 0.38 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        lowerSpanX: 0.46 * S * spanRatio,
        lowerDropY: 0.56 * S * spanRatio,
        hasLowerLobes
    });

    const matFrame = makeMat('mat_wing_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBark = makeMat('mat_wing_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matPetal = makeMat('mat_wing_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMembrane = makeMat('mat_wing_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false
    });
    const matVeinNode = makeMat('mat_wing_vein_node', 'secondary_trim', {
        color: pal.veinNode, roughness: 0.34, metalness: 0.28,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_fae_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B3A35';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.frame;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = pal.core;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI * 0.5;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, -rOuter * 0.44, rOuter * 0.14, rOuter * 0.30, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_dew;
        if (matByName.mat_wing_frame) matByName.mat_wing_frame.color.set(p.frame);
        if (matByName.mat_wing_bark) matByName.mat_wing_bark.color.set(p.bark);
        if (matByName.mat_wing_petal) matByName.mat_wing_petal.color.set(p.petal);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_wing_vein_node) {
            matByName.mat_wing_vein_node.color.set(p.veinNode);
            setDayEmissive(matByName.mat_wing_vein_node, p.core, 0.0);
            setNightEmissive(matByName.mat_wing_vein_node, p.core, 0.55);
        }
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(p.core);
            setDayEmissive(matByName.mat_wing_core, p.core, 0.30);
            setNightEmissive(matByName.mat_wing_core, p.core, 1.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubShieldPts = [
        [0, 0.14 * S], [0.085 * S, 0.08 * S], [0.105 * S, -0.02 * S],
        [0.065 * S, -0.11 * S], [0, -0.15 * S],
        [-0.065 * S, -0.11 * S], [-0.105 * S, -0.02 * S], [-0.085 * S, 0.08 * S]
    ];
    const hubPlate = markNamedPart(makeMesh(
        'harness_hub_plate',
        makeBeveledExtrude(hubShieldPts, 0.044 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true }),
        matFrame
    ));
    hubBone.add(hubPlate);

    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.15 * S, 0.18 * S, 0.036 * S, 0.012 * S, 2, 2.4), matBark);
    hubMountPad.position.set(0, 0, -0.036 * S);
    hubBone.add(hubMountPad);

    const hubCrestTop = makeMesh('harness_crest_top', makeRoundedBox(0.10 * S, 0.084 * S, 0.038 * S, 0.014 * S, 2, 2.5), matPetal);
    hubCrestTop.position.set(0, 0.135 * S, 0.012 * S);
    hubBone.add(hubCrestTop);
    mountSurfaceDecal('harness_crest_decal', hubCrestTop, crestDecalMat, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const hubCrestBot = makeMesh('harness_crest_bot', makeTaperedTube(
        [[0, -0.11 * S, 0.008 * S], [0, -0.18 * S, 0.018 * S], [0, -0.23 * S, 0.006 * S]],
        [0.026 * S, 0.016 * S, 0.005 * S], 8, 8
    ), matPetal);
    hubBone.add(hubCrestBot);

    const bezelGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.064 * S, 0.014 * S],
        [0.054 * S, 0.028 * S], [0.036 * S, 0.022 * S], [0, 0.018 * S]
    ], 14);
    bezelGeo.rotateX(Math.PI * 0.5);
    const hubBezel = makeMesh('harness_core_bezel', bezelGeo, matFrame);
    hubBezel.position.set(0, -0.005 * S, 0.020 * S);
    hubBone.add(hubBezel);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sepalPts = [
            [0, 0], [sgn * 0.055 * S, 0.035 * S], [sgn * 0.095 * S, 0.010 * S],
            [sgn * 0.070 * S, -0.040 * S], [0, -0.025 * S]
        ];
        const sepalPtsCCW = sgn > 0 ? sepalPts : sepalPts.slice().reverse();
        const hubPetal = makeMesh(
            `harness_sepal_${tag}`,
            makeBeveledExtrude(sepalPtsCCW, 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true }),
            matPetal
        );
        hubPetal.position.set(sgn * 0.065 * S, 0.030 * S, 0.018 * S);
        hubPetal.rotation.y = -sgn * 0.24;
        hubBone.add(hubPetal);

        const scrollVine = makeMesh(
            `harness_scroll_${tag}`,
            makeTaperedTube([
                [sgn * 0.045 * S, -0.08 * S, 0.016 * S],
                [sgn * 0.095 * S, -0.04 * S, 0.028 * S],
                [sgn * 0.115 * S, 0.04 * S, 0.026 * S],
                [sgn * 0.075 * S, 0.11 * S, 0.020 * S]
            ], [0.011 * S, 0.010 * S, 0.008 * S, 0.005 * S], 10, 6),
            matBark
        );
        hubBone.add(scrollVine);
    }

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, -0.005 * S, 0.052 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0));
    coreGemGeo.scale(0.85, 1.25, 0.72);
    corePivot.add(makeMesh('harness_core_gem', coreGemGeo, matCore, false));

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'bat_dragon', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const shCap = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.068 * S, 0.064 * S, 0.052 * S, 0.016 * S, 2, 2.5), matFrame);
        shCap.position.set(sgn * 0.024 * S, 0.016 * S, 0);
        const shPetal = makeMesh(`wing_shoulder_petal_${side}`, makeTaperedTube([
            [0, 0.012 * S, 0.018 * S],
            [sgn * 0.055 * S, 0.045 * S, 0.024 * S],
            [sgn * 0.095 * S, 0.078 * S, 0.016 * S]
        ], [0.016 * S, 0.012 * S, 0.005 * S], 8, 6), matPetal);
        chain.shoulderHost.add(shCap, shPetal);

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.050 * S, 0.050 * S, 0.044 * S, 0.014 * S, 2, 2.5), matFrame);
        const elNode = makeMesh(`wing_elbow_dew_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matVeinNode, false);
        elNode.position.set(0, 0.016 * S, 0.022 * S);
        chain.elbowHost.add(elKnuckle, elNode);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.042 * S, 0.042 * S, 0.038 * S, 0.012 * S, 2, 2.5), matFrame);
        const wrCurl = makeMesh(`wing_wrist_curl_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.032 * S, 0.068 * S, 0.022 * S],
            [sgn * 0.010 * S, 0.105 * S, 0.014 * S]
        ], [0.012 * S, 0.008 * S, 0.003 * S], 8, 6), matFrame);
        chain.wristHost.add(wrKnuckle, wrCurl);

        chain.shoulderHost.add(makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.022 * S, 0.017 * S], 10, 8), matFrame));
        chain.elbowHost.add(makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.017 * S, 0.013 * S], 10, 8), matFrame));
        chain.wristHost.add(makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.013 * S, 0.005 * S], 10, 8), matFrame));

        const tipDew = makeMesh(`wing_tip_dew_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matCore, false);
        tipDew.position.set(chain.manusEndLocal[0], chain.manusEndLocal[1], chain.manusEndLocal[2]);
        chain.wristHost.add(tipDew);

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            chain.wristHost.add(makeMesh(
                `wing_vein_rib_${fIdx}_${side}`,
                makeTaperedTube([spar.start, spar.end], [0.009 * S, 0.0038 * S], 8, 6),
                matFrame
            ));
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.18, camber: 0.032, billow: 0.022, curvesInRootBoneSpace: true, receiveShadow: false
        });

        if (L.hasLowerLobes) {
            const lwX = L.lowerSpanX;
            const lwY = L.lowerDropY;
            const tailTip = [sgn * lwX * 0.72, -lwY, 0.045 * S];
            const outerRimPts = [
                [sgn * 0.02 * S, -0.02 * S, 0.012 * S],
                [sgn * lwX * 0.65, -lwY * 0.24, 0.042 * S],
                [sgn * lwX * 0.98, -lwY * 0.54, 0.056 * S],
                tailTip
            ];
            const innerRimPts = [
                [sgn * 0.015 * S, -0.05 * S, 0.010 * S],
                [sgn * lwX * 0.24, -lwY * 0.44, 0.028 * S],
                [sgn * lwX * 0.46, -lwY * 0.78, 0.038 * S],
                tailTip
            ];
            const midVeinPts = [
                [sgn * 0.03 * S, -0.03 * S, 0.014 * S],
                [sgn * lwX * 0.48, -lwY * 0.42, 0.038 * S],
                [sgn * lwX * 0.78, -lwY * 0.68, 0.048 * S]
            ];
            chain.shoulderHost.add(
                makeMesh(`wing_lower_rim_outer_${side}`, makeTaperedTube(outerRimPts, [0.013 * S, 0.010 * S, 0.008 * S, 0.004 * S], 10, 6), matFrame),
                makeMesh(`wing_lower_rim_inner_${side}`, makeTaperedTube(innerRimPts, [0.011 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6), matFrame),
                makeMesh(`wing_lower_vein_mid_${side}`, makeTaperedTube(midVeinPts, [0.008 * S, 0.006 * S, 0.003 * S], 8, 6), matVeinNode)
            );

            const lowerBlade2D = [
                [sgn * 0.02 * S, -0.025 * S],
                [sgn * lwX * 0.60, -lwY * 0.24],
                [sgn * lwX * 0.92, -lwY * 0.52],
                [sgn * lwX * 0.70, -lwY * 0.96],
                [sgn * lwX * 0.44, -lwY * 0.76],
                [sgn * lwX * 0.22, -lwY * 0.42]
            ];
            const lowerBladeCCW = sgn > 0 ? lowerBlade2D.slice().reverse() : lowerBlade2D;
            const lowerMembrane = makeMesh(
                `wing_lower_membrane_${side}`,
                makeBeveledExtrude(lowerBladeCCW, 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2, smoothBevel: true }),
                matMembrane,
                false
            );
            lowerMembrane.receiveShadow = false;
            lowerMembrane.position.set(0, 0, 0.032 * S);
            lowerMembrane.rotation.y = -sgn * 0.08;
            chain.shoulderHost.add(lowerMembrane);

            const lowerCup = makeMesh(`wing_lower_cup_${side}`, makeRoundedBox(0.024 * S, 0.026 * S, 0.022 * S, 0.007 * S, 2, 2.4), matFrame);
            lowerCup.position.set(tailTip[0], tailTip[1] + 0.012 * S, tailTip[2]);
            const lowerDew = makeMesh(`wing_lower_dew_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
            lowerDew.scale.set(0.8, 1.35, 0.8);
            lowerDew.position.set(tailTip[0], tailTip[1] - 0.018 * S, tailTip[2]);
            chain.shoulderHost.add(lowerCup, lowerDew);
        }

        addSocket(`thruster_fx_${side}`, chain.wristHost, chain.manusEndLocal, [0, 0, 0], { accepts: ['vfx_thruster'] });
        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.28 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_wing_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.13 * S, 0.15 * S, 0.06 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.44 * S).toFixed(4))
        }
    });
}