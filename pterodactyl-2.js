// Asset: pterodactyl | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)

export const meta = {
    id: 'pterodactyl',
    name: 'Pterodactyl',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'soaring_glider', 'mountable_flyer'],
    sceneTags: ['dinosaur', 'pterodactyl', 'pterosaur', 'prehistoric', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_sky', options: ['terracotta_sky', 'jade_canopy', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.10, min: 0.0, max: 0.70, step: 0.05 },
        crestStyle: { type: 'select', group: 'structure', default: 'blade', options: ['blade', 'sail', 'twin_horn'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sky Ridge Pteranodon',
            values: { colorway: 'terracotta_sky', accentColor: '', wingSpan: 1.0, wingFold: 0.10, crestStyle: 'blade', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked-Wing Juvenile',
            values: { colorway: 'jade_canopy', accentColor: '', wingSpan: 0.80, wingFold: 0.55, crestStyle: 'blade', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Sail-Crest Sovereign',
            values: { colorway: 'obsidian_ember', accentColor: '', wingSpan: 1.25, wingFold: 0.0, crestStyle: 'sail', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Volcanic Night Glider',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', wingSpan: 1.05, wingFold: 0.15, crestStyle: 'twin_horn', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Canopy Swooper',
            values: { colorway: 'jade_canopy', accentColor: '#00E5FF', wingSpan: 1.10, wingFold: 0.30, crestStyle: 'sail', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tyrannosaurus_rex', 'triceratops_mount', 'prehistoric_volcano_nest', 'amber_fossil_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, makeSkinnedWingMembrane, makeSculptedPawOrHoof,
        makeTaperedTube, makeCurvedPatch, makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_sky', 'jade_canopy', 'obsidian_ember'], 'terracotta_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.80, 1.25, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.70, 0.10);
    const crestStyle = pick(options.crestStyle, ['blade', 'sail', 'twin_horn'], 'blade');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, crestStyle, nightMode, scale: S });

    const PALETTES = {
        terracotta_sky: {
            hide: '#C85A38', belly: '#EBD0A4', membrane: '#DF8F5B',
            crest: '#A82E26', beak: '#E4B858', leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C'
        },
        jade_canopy: {
            hide: '#2F8A68', belly: '#D8E4BC', membrane: '#68B484',
            crest: '#1F636B', beak: '#E0C36A', leather: '#4D331E', brass: '#D4A24C', glow: '#00E5FF'
        },
        obsidian_ember: {
            hide: '#383F4D', belly: '#757E8E', membrane: '#703D4A',
            crest: '#9E2A3B', beak: '#C4B094', leather: '#3D2B22', brass: '#D4A24C', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 0.84 * S,
        halfL: 0.42 * S,
        chestRx: 0.175 * S,
        chestRy: 0.205 * S,
        neckH: 0.25 * S,
        neckFwd: 0.22 * S,
        headLen: 0.56 * S,
        craniumW: 0.19 * S,
        craniumH: 0.18 * S,
        snoutW: 0.095 * S,
        snoutH: 0.085 * S,
        scapulaHalfW: 0.155 * S,
        humerusLen: 0.34 * wingSpan * S,
        radiusLen: 0.46 * wingSpan * S,
        manusLen: 0.68 * wingSpan * S,
        tailLen: (crestStyle === 'blade' ? 0.24 : 0.44) * S,
        thighLen: 0.18 * S,
        shinLen: 0.19 * S,
        rWingHum: 0.036 * S,
        rWingRad: 0.026 * S,
        rWingMan: 0.018 * S,
        rCharm: 0.032 * S
    });

    const matHide = makeMat('mat_ptero_hide', 'organic_skin', { color: pal.hide, roughness: 0.56, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_ptero_belly', 'organic_skin', { color: pal.belly, roughness: 0.62, metalness: 0.02 });
    const matMembrane = makeMat('mat_ptero_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.48, metalness: 0.02, side: THREE.DoubleSide, microKind: 'leather' });
    const matCrest = makeMat('mat_ptero_crest', 'primary_surface', { color: pal.crest, roughness: 0.40, metalness: 0.06, microKind: 'horn_bone' });
    const matBeak = makeMat('mat_ptero_beak', 'secondary_trim', { color: pal.beak, roughness: 0.34, metalness: 0.05, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_ptero_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_ptero_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_ptero_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_ptero_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#3B2514';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BA56';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5D57A';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.46, cy + r * 0.14);
        ctx.lineTo(cx, cy - r * 0.04);
        ctx.lineTo(cx - r * 0.46, cy + r * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.24, r * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ptero_hide) matByName.mat_ptero_hide.color.set(p.hide);
        if (matByName.mat_ptero_belly) matByName.mat_ptero_belly.color.set(p.belly);
        if (matByName.mat_ptero_membrane) matByName.mat_ptero_membrane.color.set(p.membrane);
        if (matByName.mat_ptero_crest) matByName.mat_ptero_crest.color.set(p.crest);
        if (matByName.mat_ptero_beak) matByName.mat_ptero_beak.color.set(p.beak);
        if (matByName.mat_ptero_leather) matByName.mat_ptero_leather.color.set(p.leather);
        if (matByName.mat_ptero_brass) matByName.mat_ptero_brass.color.set(p.brass);
        if (matByName.mat_ptero_glow) {
            matByName.mat_ptero_glow.color.set(g);
            setDayEmissive(matByName.mat_ptero_glow, g, 0.25);
            setNightEmissive(matByName.mat_ptero_glow, g, 1.65);
        }
    });

    // 1. Root & Pitched Flight Body Offset (zeroed rest pose on body_pivot)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.54, 0.035 * S, {
        dorsalRidge: 0.14,
        sternalKeel: 0.20,
        bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('ptero_torso', torsoSpec.makeTorsoGeo(), matHide));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.46);

    const bellyMesh = makeMesh('ptero_belly', makeCurvedPatch(sMid.rx * 1.38, L.bodyLen * 0.62, 0.012 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.86 }), matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.03 * S);
    bodyOffset.add(bellyMesh);

    for (const sgn of [-1, 1]) {
        const pecPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (128 * Math.PI / 180), -0.006 * S);
        const pecMesh = makeMesh(`ptero_pectoral_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.085 * S, 0.075 * S, 0.19 * S, 0.032 * S, 4, 2.3), matHide);
        pecMesh.position.set(pecPt[0], pecPt[1], pecPt[2]);
        pecMesh.rotation.set(0.18, sgn * 0.24, sgn * -0.35);
        bodyOffset.add(pecMesh);
    }

    for (let i = 0; i < 4; i++) {
        const zPos = L.halfL * (0.48 - i * 0.30);
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteH = (0.045 - i * 0.006) * S;
        const scute = makeMesh(`ptero_dorsal_spine_${i + 1}`, makeBeveledExtrude([
            [-0.042 * S, 0], [0.038 * S, 0], [0.006 * S, scuteH], [-0.036 * S, scuteH * 0.65]
        ], 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), matCrest);
        scute.position.set(0, sl.topY - 0.010 * S, zPos);
        bodyOffset.add(scute);
    }

    // 2. Skinned Neck & Ventral Throat Scutes
    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matHide, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.055 * S,
        embedHead: 0.04 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.42,
        rTip: L.chestRy * 0.34,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3
    });
    markNamedPart(neck.neckPivot);

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const surf = neck.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const plate = makeMesh(`ptero_throat_scute_${i + 1}`, makeRoundedBox(0.068 * S * (1 - i * 0.1), 0.022 * S, 0.056 * S, 0.009 * S, 3, 2.2), matBelly);
        plate.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        plate.rotation.x = surf.rotX;
        surf.bone.add(plate);
    }

    // 3. Head, Elongated Pterosaur Beak & Structural Crest Variations
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('ptero_head', makeCreatureHeadLoft(headSpec), matHide));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBeak, horn: matBeak, trimDark: matLeather
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: glowHex,
        pupilShape: 'slit',
        jawOpenRatio: 0.14,
        hasArticulatedJaw: true
    });

    const upperBeakRidge = makeMesh('ptero_beak_tip', makeBeveledExtrude([
        [L.headLen * 0.26, 0.012 * S],
        [L.headLen * 1.18, -0.018 * S],
        [L.headLen * 0.30, -0.028 * S]
    ], 0.044 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }), matBeak);
    headPivot.add(upperBeakRidge);

    const lowerBeakHost = face?.jawHost || face?.jawPivot || headPivot;
    const lowerBeak = makeMesh('ptero_lower_beak', makeBeveledExtrude([
        [L.headLen * 0.14, -0.014 * S],
        [L.headLen * 0.96, -0.022 * S],
        [L.headLen * 0.18, -0.056 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }), matBeak);
    lowerBeakHost.add(lowerBeak);

    const crestAnchor = evalCreatureHeadPoint(headSpec, 0.22, 0, -0.012 * S);
    if (crestStyle === 'blade') {
        const bladeCrest = markNamedPart(makeMesh('ptero_crest_blade', makeBeveledExtrude([
            [0.14 * S, 0.00 * S],
            [-0.44 * S, 0.16 * S],
            [-0.50 * S, 0.12 * S],
            [-0.08 * S, -0.045 * S]
        ], 0.028 * S, 0.007 * S, { axis: 'x', bevelSegments: 2 }), matCrest));
        bladeCrest.position.set(0, crestAnchor[1] - 0.02 * S, crestAnchor[2]);
        headPivot.add(bladeCrest);

        const crestStripe = makeMesh('ptero_crest_stripe', makeBeveledExtrude([
            [0.08 * S, 0.016 * S],
            [-0.36 * S, 0.135 * S],
            [-0.38 * S, 0.115 * S],
            [0.02 * S, -0.005 * S]
        ], 0.036 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), matGlow, false);
        crestStripe.position.set(0, crestAnchor[1] - 0.02 * S, crestAnchor[2]);
        headPivot.add(crestStripe);
    } else if (crestStyle === 'sail') {
        const sailCrest = markNamedPart(makeMesh('ptero_crest_sail', makeBeveledExtrude([
            [0.24 * S, -0.01 * S],
            [0.10 * S, 0.26 * S],
            [-0.22 * S, 0.30 * S],
            [-0.42 * S, 0.14 * S],
            [-0.08 * S, -0.04 * S]
        ], 0.020 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }), matCrest));
        sailCrest.position.set(0, crestAnchor[1] - 0.015 * S, crestAnchor[2]);
        headPivot.add(sailCrest);

        const sailSpars = [
            [[0, 0.01 * S, 0.16 * S], [0, 0.23 * S, 0.08 * S]],
            [[0, 0.01 * S, 0.02 * S], [0, 0.27 * S, -0.18 * S]],
            [[0, -0.01 * S, -0.04 * S], [0, 0.14 * S, -0.38 * S]]
        ];
        sailSpars.forEach((pts, idx) => {
            const rib = makeMesh(`ptero_sail_rib_${idx + 1}`, makeTaperedTube(pts, [0.015 * S, 0.007 * S], 8, 6), matBeak);
            rib.position.set(0, crestAnchor[1] - 0.015 * S, crestAnchor[2]);
            headPivot.add(rib);
        });

        const sailGem = makeMesh('ptero_sail_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
        sailGem.position.set(0, crestAnchor[1] + 0.12 * S, crestAnchor[2] - 0.04 * S);
        sailGem.scale.set(0.55, 1.15, 1.35);
        headPivot.add(sailGem);
    } else {
        for (const sgn of [-1, 1]) {
            const hornGeo = makeTaperedTube([
                [sgn * 0.026 * S, 0.0, 0.05 * S],
                [sgn * 0.068 * S, 0.13 * S, -0.14 * S],
                [sgn * 0.095 * S, 0.28 * S, -0.34 * S]
            ], [0.024 * S, 0.016 * S, 0.006 * S], 12, 7);
            const horn = markNamedPart(makeMesh(`ptero_crest_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matCrest));
            horn.position.set(0, crestAnchor[1] - 0.015 * S, crestAnchor[2]);
            headPivot.add(horn);

            const browGem = makeMesh(`ptero_horn_gem_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
            browGem.position.set(sgn * 0.052 * S, crestAnchor[1] + 0.06 * S, crestAnchor[2] - 0.04 * S);
            headPivot.add(browGem);
        }
        const crownBridge = makeMesh('ptero_crest_bridge', makeRoundedBox(0.11 * S, 0.036 * S, 0.12 * S, 0.012 * S, 3, 2.2), matBeak);
        crownBridge.position.set(0, crestAnchor[1] + 0.015 * S, crestAnchor[2] - 0.02 * S);
        headPivot.add(crownBridge);
    }

    // 4. Hero Asymmetry: Sky-Scout Leather Collar, Fossil Medallion & Right-Flank Amber Charm
    const collarGeo = makeLatheProfile([
        [sFront.rx * 0.72, -0.022 * S],
        [sFront.rx * 0.86, -0.018 * S],
        [sFront.rx * 0.88, 0.018 * S],
        [sFront.rx * 0.72, 0.022 * S],
        [sFront.rx * 0.72, -0.022 * S]
    ], 18);
    const collar = markNamedPart(makeMesh('ptero_scout_collar', collarGeo, matLeather));
    collar.position.set(0, sFront.cy + 0.045 * S, L.halfL * 0.64);
    collar.rotation.x = Math.PI * 0.34;
    bodyOffset.add(collar);

    const medallion = makeMesh('ptero_chest_medallion', makeLatheProfile([
        [0, -0.008 * S], [0.046 * S, -0.008 * S], [0.050 * S, 0], [0.046 * S, 0.008 * S], [0, 0.008 * S]
    ], 16), matBrass);
    medallion.position.set(0, sFront.botY + 0.018 * S, L.halfL * 0.68);
    medallion.rotation.x = Math.PI * 0.42;
    bodyOffset.add(medallion);
    mountSurfaceDecal('ptero_medallion_decal', medallion, matMedallionDecal, [0.076 * S, 0.076 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const charmPt = torsoSpec.evalSurfaceAt(L.halfL * 0.50, -(115 * Math.PI / 180), 0.010 * S);
    const charmRing = makeMesh('ptero_charm_ring_r', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14), matBrass);
    charmRing.position.set(charmPt[0], charmPt[1], charmPt[2]);
    charmRing.rotation.y = Math.PI * 0.42;
    bodyOffset.add(charmRing);

    const charmAmber = makeMesh('ptero_charm_amber_r', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCharm, 0))), matGlow, false);
    charmAmber.position.set(charmPt[0] - 0.012 * S, charmPt[1] - 0.036 * S, charmPt[2] - 0.012 * S);
    charmAmber.scale.set(0.75, 1.25, 0.75);
    bodyOffset.add(charmAmber);

    // 5. Articulated 3-Stage Z-Fold Bat-Dragon Wings (+X Left, -X Right)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sFront.rx * 0.86), sFront.cy + sFront.ry * 0.24, L.halfL * 0.36],
            flankAnchorInHub: [sgn * (sRear.rx * 0.82), sRear.cy - sRear.ry * 0.06, -L.halfL * 0.46],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const capShoulder = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.082 * S, 0.068 * S, 0.095 * S, 0.028 * S, 3, 2.3), matHide);
        chain.shoulderHost.add(capShoulder);

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [L.rWingHum, L.rWingHum * 0.82], matHide, {
            embed: 0.018 * S, radialSeg: 8, parent: chain.shoulderHost
        });

        if (side === 'r') {
            const midH = [chain.humerusEndLocal[0] * 0.5, chain.humerusEndLocal[1] * 0.5, chain.humerusEndLocal[2] * 0.5];
            const armWrap = makeMesh('ptero_arm_wrap_r', makeLatheProfile([
                [0, -0.036 * S], [L.rWingHum * 1.18, -0.036 * S], [L.rWingHum * 1.24, 0], [L.rWingHum * 1.18, 0.036 * S], [0, 0.036 * S]
            ], 12), matLeather);
            armWrap.position.set(midH[0], midH[1], midH[2]);
            armWrap.rotation.z = Math.PI * 0.5;
            chain.shoulderHost.add(armWrap);
        }

        const capElbow = makeMesh(`wing_elbow_cap_${side}`, new THREE.SphereGeometry(L.rWingHum * 0.92, 10, 8), matHide);
        chain.elbowHost.add(capElbow);

        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [L.rWingRad * 1.12, L.rWingRad * 0.84], matHide, {
            embed: 0.016 * S, radialSeg: 8, parent: chain.elbowHost
        });

        const capWrist = makeMesh(`wing_wrist_cap_${side}`, new THREE.SphereGeometry(L.rWingRad * 0.95, 10, 8), matBeak);
        chain.wristHost.add(capWrist);

        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [L.rWingMan * 1.18, L.rWingMan * 0.42], matBeak, {
            embed: 0.014 * S, radialSeg: 8, parent: chain.wristHost
        });

        // 3 Iconic Pterodactyl Wing-Claws at the wrist joint
        for (let c = 0; c < 3; c++) {
            const spread = (c - 1) * 0.34;
            const clawGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * (0.018 + c * 0.005) * S, 0.012 * S, (0.042 + spread * 0.02) * S],
                [sgn * (0.012 + c * 0.004) * S, -0.016 * S, (0.088 + spread * 0.025) * S]
            ], [0.011 * S, 0.008 * S, 0.003 * S], 8, 6);
            const claw = makeMesh(`wing_claw_${side}_${c + 1}`, clawGeo, matBeak);
            claw.rotation.y = sgn * spread * 0.6;
            chain.wristHost.add(claw);
        }

        chain.fingerSparsInWrist.forEach((spar, idx) => {
            if (spar.isLeadingEdge) return;
            makeStrutBetween(`wing_rib_${side}_${idx + 1}`, spar.start, spar.end, [0.011 * S, 0.005 * S], matHide, {
                embed: 0.010 * S, radialSeg: 6, parent: chain.wristHost
            });
        });

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            scallopDepth: 0.22,
            camber: 0.06,
            segU: 14,
            segV: 7,
            receiveShadow: false
        });
    }

    // 6. Tucked Flight Hind Legs & 3-Toed Talons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.56, sgn * (126 * Math.PI / 180), -0.014 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'hind_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-25, 25] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [1.18, sgn * 0.14, sgn * 0.10] });

        const thighEnd = [0, -L.thighLen, -0.02 * S];
        const shinEnd = [0, -(L.thighLen + L.shinLen), 0.01 * S];
        makeStrutBetween(`ptero_thigh_${side}`, [0, 0.01 * S, 0], thighEnd, [0.044 * S, 0.028 * S], matHide, {
            embed: 0.012 * S, radialSeg: 8, parent: legOff
        });
        makeStrutBetween(`ptero_shin_${side}`, thighEnd, shinEnd, [0.026 * S, 0.017 * S], matHide, {
            embed: 0.012 * S, radialSeg: 8, parent: legOff
        });

        if (side === 'l') {
            const legBand = makeMesh('ptero_leg_band_l', makeLatheProfile([
                [0, -0.016 * S], [0.026 * S, -0.016 * S], [0.029 * S, 0], [0.026 * S, 0.016 * S], [0, 0.016 * S]
            ], 12), matBrass);
            legBand.position.set(0, -(L.thighLen + L.shinLen * 0.58), 0);
            legOff.add(legBand);

            const charmFeather = makeMesh('ptero_leg_feather_l', makeBeveledExtrude([
                [0, 0], [0.016 * S, -0.03 * S], [0.008 * S, -0.095 * S], [-0.014 * S, -0.035 * S]
            ], 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }), matCrest);
            charmFeather.position.set(0.028 * S, -(L.thighLen + L.shinLen * 0.60), 0);
            charmFeather.rotation.z = 0.25;
            legOff.add(charmFeather);
        }

        const talon = makeSculptedPawOrHoof(`ptero_talon_${side}`, 'reptile_talon', {
            primary: matHide, horn: matBeak, claw: matBeak
        }, { scale: 0.42 * S });
        talon.position.set(shinEnd[0], shinEnd[1] + 0.012 * S, shinEnd[2]);
        talon.rotation.x = 0.35;
        legOff.add(talon);
    }

    // 7. Skinned Tail & Optional Diamond Tail Rudder
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'ptero_tail',
        length: L.tailLen,
        rMid: 0.034 * S,
        rTip: 0.014 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_stabilizer', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
    }

    if (crestStyle !== 'blade') {
        const rudder = markNamedPart(makeMesh('ptero_tail_rudder', makeBeveledExtrude([
            [0.02 * S, 0], [-0.08 * S, 0.085 * S], [-0.19 * S, 0], [-0.08 * S, -0.085 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }), matCrest));
        rudder.position.set(0, 0, -0.01 * S);
        tailRes.tipBone.add(rudder);

        const rudderSpine = makeMesh('ptero_tail_rudder_rib', makeTaperedTube([[0, 0, 0.01 * S], [0, 0, -0.17 * S]], [0.010 * S, 0.004 * S], 6, 6), matBeak);
        tailRes.tipBone.add(rudderSpine);
    }

    // 8. Standard Hardware Sockets & Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.08], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', lowerBeakHost, [0, -0.02 * S, L.headLen * 0.92], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyOffset, [0, sMid.topY + 0.015 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider([torsoMesh, headMesh], { name: 'col_ptero_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: wingChains[side].elbowPivot,
            center: [sgn * (L.radiusLen * 0.48), 0, -0.06 * S],
            halfExtents: [L.radiusLen * 0.56, 0.045 * S, 0.22 * S],
            rot: [0, sgn * -0.18, 0],
            layer: 'creature'
        });
    }

    const totalWingSpan = L.scapulaHalfW * 2 + (L.humerusLen + L.radiusLen + L.manusLen) * 2;
    const foldedWidth = L.scapulaHalfW * 2 + L.humerusLen * 1.15;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(foldedWidth.toFixed(4))
        }
    });
}