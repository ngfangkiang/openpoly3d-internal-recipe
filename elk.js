// Asset: elk | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Majestic Woodland Elk (Wapiti) — 3-zone countershaded coat, shaggy dark neck mane,
// sweeping 6-point royal antlers, asymmetric forest talisman, and hybrid-skinned quadruped rig.

export const meta = {
    id: 'elk',
    name: 'Majestic Woodland Elk',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.12, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_creature', 'equippable_sockets'],
    sceneTags: ['elk', 'wapiti', 'stag', 'deer', 'wildlife', 'forest', 'quadruped', 'antlers'],
    region: ['north_america', 'nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_wapiti', options: ['autumn_wapiti', 'winter_tundra', 'spirit_stag'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.46, min: 1.30, max: 1.62, step: 0.06 },
        antlerSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.28, step: 0.08 },
        detailTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Wapiti', values: { colorway: 'autumn_wapiti', accentColor: '', bodyLength: 1.46, antlerSpan: 1.0, detailTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Spike Elk', values: { colorway: 'autumn_wapiti', accentColor: '', bodyLength: 1.30, antlerSpan: 0.72, detailTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Tundra Monarch', values: { colorway: 'winter_tundra', accentColor: '', bodyLength: 1.62, antlerSpan: 1.28, detailTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Twilight Spirit Stag', values: { colorway: 'spirit_stag', accentColor: '#00E5FF', bodyLength: 1.48, antlerSpan: 1.08, detailTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winter Woodland Bull', values: { colorway: 'winter_tundra', accentColor: '#FF9E2C', bodyLength: 1.40, antlerSpan: 0.88, detailTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['white_tailed_deer', 'timber_wolf', 'grizzly_bear', 'pine_forest_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_wapiti', 'winter_tundra', 'spirit_stag'], 'autumn_wapiti');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.30, 1.62, 1.46);
    const antlerSpan = clamp(options.antlerSpan, 0.72, 1.28, 1.0);
    const detailTier = clampInt(options.detailTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerSpan, detailTier, nightMode, scale: S });

    const PALETTES = {
        autumn_wapiti: {
            coat: '#A6784E', mane: '#4A301F', legDark: '#5B3D28', cream: '#EFE2C6',
            antler: '#DCCBA8', antlerBase: '#8C7454', hoof: '#2B2420',
            ribbon: '#C93B4B', leather: '#5A3A22', brass: '#D4A24C',
            iris: '#5C3A1E', gem: '#FF9E2C'
        },
        winter_tundra: {
            coat: '#B9B1A5', mane: '#544B43', legDark: '#6A6158', cream: '#F2EFE8',
            antler: '#E5DAC4', antlerBase: '#9A8D7B', hoof: '#2D2C2B',
            ribbon: '#2F6FD6', leather: '#4B392C', brass: '#C8B074',
            iris: '#4E3B2B', gem: '#8FD3F4'
        },
        spirit_stag: {
            coat: '#3C4A62', mane: '#1F293A', legDark: '#263144', cream: '#D6E4F0',
            antler: '#C8D8E4', antlerBase: '#63768C', hoof: '#1B202A',
            ribbon: '#3B8C5A', leather: '#2E3442', brass: '#B8C4D0',
            iris: '#00E5FF', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_wapiti;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.33 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.33 * S,
        rearZ: -bodyLength * 0.33 * S,
        saddleZ: 0.01 * S,
        headLen: 0.44 * S,
        craniumW: 0.19 * S,
        craniumH: 0.20 * S,
        snoutW: 0.088 * S,
        snoutH: 0.094 * S,
        neckH: 0.56 * S,
        neckFwd: 0.30 * S,
        headPitch: 0.56,
        antlerSpan,
        detailTier
    });

    const matCoat = makeMat('mat_elk_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMane = makeMat('mat_elk_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLegDark = makeMat('mat_elk_leg_dark', 'organic_skin', {
        color: pal.legDark, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matCream = makeMat('mat_elk_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.72, metalness: 0.02
    });
    const matAntler = makeMat('mat_elk_antler', 'stone_mineral', {
        color: pal.antler, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matAntlerBase = makeMat('mat_elk_antler_base', 'wood_natural', {
        color: pal.antlerBase, roughness: 0.70, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHoof = makeMat('mat_elk_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.38, metalness: 0.06
    });
    const matRibbon = makeMat('mat_elk_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_elk_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_elk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_elk_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_wapiti;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elk_coat) matByName.mat_elk_coat.color.set(p.coat);
        if (matByName.mat_elk_mane) matByName.mat_elk_mane.color.set(p.mane);
        if (matByName.mat_elk_leg_dark) matByName.mat_elk_leg_dark.color.set(p.legDark);
        if (matByName.mat_elk_cream) matByName.mat_elk_cream.color.set(p.cream);
        if (matByName.mat_elk_antler) matByName.mat_elk_antler.color.set(p.antler);
        if (matByName.mat_elk_antler_base) matByName.mat_elk_antler_base.color.set(p.antlerBase);
        if (matByName.mat_elk_hoof) matByName.mat_elk_hoof.color.set(p.hoof);
        if (matByName.mat_elk_ribbon) matByName.mat_elk_ribbon.color.set(p.ribbon);
        if (matByName.mat_elk_leather) matByName.mat_elk_leather.color.set(p.leather);
        if (matByName.mat_elk_brass) matByName.mat_elk_brass.color.set(p.brass);
        if (matByName.mat_elk_gem) {
            matByName.mat_elk_gem.color.set(g);
            setDayEmissive(matByName.mat_elk_gem, g, 0.18);
            setNightEmissive(matByName.mat_elk_gem, g, 1.45);
        }
    });

    // ---- 1. Root & 3-Zone Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.94, 0.05 * S, {
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.04,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.10, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('elk_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral light countershading patch (strictly inside [-0.75*halfL, +0.75*halfL])
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.56, 0.016 * S, 1.45, 0.35, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('elk_belly_patch', bellyGeo, matCream);
    bellyMesh.position.set(0, sMid.botY + 0.012 * S, L.saddleZ);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Signature pale cream wapiti rump patch
    const rumpGeo = makeCurvedPatch(sRear.rx * 1.42, sRear.ry * 1.28, 0.018 * S, 1.55, 0.85, { segX: 6, segY: 4, oval: 0.90 });
    const rumpMesh = markNamedPart(makeMesh('elk_rump_patch', rumpGeo, matCream));
    rumpMesh.position.set(0, sRear.cy + 0.02 * S, -L.halfL * 0.82);
    rumpMesh.rotation.set(0.24, Math.PI, 0);
    bodyPivot.add(rumpMesh);
    rumpGeo.dispose();

    // Static sculpted shoulder & haunch muscle masses with blended seam normals
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05, seed: side === 'l' ? 11 : 17 });
        const shMesh = makeMesh(`elk_shoulder_${side}`, shGeo, matCoat);
        shMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy - 0.01 * S, L.frontZ - 0.02 * S);
        shMesh.updateMatrix();
        blendSeamNormals(shMesh, shMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
        bodyPivot.add(shMesh);

        const hGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.76, scaleY: 1.16, scaleZ: 1.12, seed: side === 'l' ? 23 : 29 });
        const hMesh = makeMesh(`elk_haunch_${side}`, hGeo, matCoat);
        hMesh.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.01 * S, L.rearZ + 0.02 * S);
        hMesh.updateMatrix();
        blendSeamNormals(hMesh, hMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
        bodyPivot.add(hMesh);
    }

    // ---- 2. High-Carriage Skinned Neck & Iconic Shaggy Elk Mane ----
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matMane, {
        scale: S,
        name: 'elk_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.52,
        rMid: 0.135 * S,
        rTip: 0.092 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Shaggy dark chestnut neck ruff & brisket mane layers (detailTier >= 1)
    if (L.detailTier >= 1) {
        const tuftUs = [0.16, 0.34, 0.52, 0.68];
        for (let i = 0; i < tuftUs.length; i++) {
            const u = tuftUs[i];
            const sizeK = 1.08 - i * 0.14;
            // Ventral shaggy throat ruff via evalNeckSurfaceAt(u, Math.PI, ...)
            const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.010 * S);
            const vGeo = makeSmoothBlob(0.088 * S * sizeK, {
                wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.12, scaleY: 1.38, scaleZ: 0.82, seed: 100 + i
            });
            const vMesh = makeMesh(`elk_mane_ventral_${i}`, vGeo, matMane);
            vMesh.position.set(...vInfo.localPos);
            vMesh.rotation.set(vInfo.rotX + 0.12, 0, (rand() - 0.5) * 0.08);
            vInfo.bone.add(vMesh);

            // Dorsal neck crest tufts via evalNeckAt(u, dorsalOffset)
            if (i < 3) {
                const dInfo = neckRes.evalNeckAt(u + 0.06, -0.012 * S);
                const dGeo = makeSmoothBlob(0.062 * S * sizeK, {
                    wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.18, seed: 140 + i
                });
                const dMesh = makeMesh(`elk_mane_dorsal_${i}`, dGeo, matMane);
                dMesh.position.set(...dInfo.localPos);
                dMesh.rotation.set(-0.22, 0, (rand() - 0.5) * 0.06);
                dInfo.bone.add(dMesh);
            }
        }
        // Lateral shoulder mane cape flares
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const latInfo = neckRes.evalNeckSurfaceAt(0.24, sgn * Math.PI * 0.62, -0.012 * S);
            const lGeo = makeSmoothBlob(0.086 * S, {
                wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.78, scaleY: 1.28, scaleZ: 1.05, seed: side === 'l' ? 171 : 179
            });
            const lMesh = makeMesh(`elk_mane_flank_${side}`, lGeo, matMane);
            lMesh.position.set(...latInfo.localPos);
            lMesh.rotation.set(0.10, sgn * 0.18, sgn * -0.14);
            latInfo.bone.add(lMesh);
        }
    }

    // ---- 3. Cervid Head, Cupped Ears & Royal Antler Rack ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-48, 48], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('elk_head', makeCreatureHeadLoft(headSpec), matLegDark));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matLegDark, trim: matMane, nostril: matHoof
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        irisColor: pal.iris,
        hasArticulatedJaw: false
    });

    // Articulated large cupped cervid ears (counter-pitched to stay alert and upright)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 56, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-22, 22] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.74, sgn * 0.28, sgn * -0.62], [0, 0, 0], { isPreview: false });

        const earLen = 0.175 * S;
        const earOuterGeo = makeLatheProfile([
            [0, 0],
            [0.024 * S, 0.015 * S],
            [0.044 * S, earLen * 0.38],
            [0.036 * S, earLen * 0.74],
            [0.014 * S, earLen * 0.94],
            [0, earLen]
        ], 10, [1.0, 1.0, 0.44]);
        const earOuter = makeMesh(`elk_ear_outer_${side}`, earOuterGeo, matCoat);
        earOff.add(earOuter);

        const earInnerGeo = makeLatheProfile([
            [0, 0.018 * S],
            [0.028 * S, earLen * 0.36],
            [0.022 * S, earLen * 0.72],
            [0, earLen * 0.88]
        ], 8, [0.82, 1.0, 0.30]);
        const earInner = makeMesh(`elk_ear_inner_${side}`, earInnerGeo, matCream);
        earInner.position.set(0, 0, 0.010 * S);
        earOff.add(earInner);
    }

    // Sculpted sweeping royal antler rack (scales with antlerSpan & detailTier)
    const span = L.antlerSpan;
    const beamTiltX = -L.headPitch * 0.82;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pedAnchor = evalCreatureHeadPoint(headSpec, 0.28, sgn * 30, -0.014 * S);
        const antlerRoot = makeBoneOffset(headOffset, `antler_root_${side}`, [beamTiltX, 0, 0], pedAnchor, { isPreview: false });

        // Coronet burr ring embedded in skull
        const burrGeo = makeLatheProfile([
            [0, -0.016 * S],
            [0.028 * S, -0.014 * S],
            [0.034 * S, 0.008 * S],
            [0.026 * S, 0.024 * S],
            [0, 0.026 * S]
        ], 10);
        const burrMesh = makeMesh(`elk_antler_burr_${side}`, burrGeo, matAntlerBase);
        antlerRoot.add(burrMesh);

        // Main sweeping beam: rises up, sweeps wide outward and dramatically back
        const p0 = [0, 0.010 * S, 0];
        const p1 = [sgn * 0.11 * S * span, 0.16 * S * span, -0.04 * S * span];
        const p2 = [sgn * 0.26 * S * span, 0.34 * S * span, -0.18 * S * span];
        const p3 = [sgn * 0.38 * S * span, 0.50 * S * span, -0.38 * S * span];
        const p4 = [sgn * 0.44 * S * span, 0.66 * S * span, -0.58 * S * span];
        const p5 = [sgn * 0.40 * S * span, 0.78 * S * span, -0.72 * S * span];

        const beamPts = L.detailTier === 0 ? [p0, p1, p2, p3] : [p0, p1, p2, p3, p4, p5];
        const beamRadii = L.detailTier === 0
            ? [0.024 * S, 0.020 * S, 0.015 * S, 0.007 * S]
            : [0.025 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.012 * S, 0.006 * S];

        const beamGeo = makeTaperedTube(beamPts, beamRadii, L.detailTier === 0 ? 12 : 18, 8, { capEnds: true });
        antlerRoot.add(markNamedPart(makeMesh(`elk_antler_beam_${side}`, beamGeo, matAntler)));

        // Brow tine (forward over forehead — present on all tiers)
        const browPts = [
            [p1[0] * 0.55, p1[1] * 0.55, p1[2] * 0.55],
            [p1[0] * 0.75 + sgn * 0.04 * S * span, p1[1] * 0.65 + 0.04 * S * span, 0.13 * S * span],
            [p1[0] * 0.72 + sgn * 0.06 * S * span, p1[1] * 0.85 + 0.11 * S * span, 0.24 * S * span]
        ];
        antlerRoot.add(makeMesh(`elk_tine_brow_${side}`, makeTaperedTube(browPts, [0.015 * S, 0.011 * S, 0.004 * S], 10, 6, { capEnds: true }), matAntler));

        // Bez & Trez tines (detailTier >= 1)
        if (L.detailTier >= 1) {
            const bezPts = [
                p1,
                [p1[0] + sgn * 0.06 * S * span, p1[1] + 0.11 * S * span, p1[2] + 0.12 * S * span],
                [p1[0] + sgn * 0.08 * S * span, p1[1] + 0.22 * S * span, p1[2] + 0.20 * S * span]
            ];
            antlerRoot.add(makeMesh(`elk_tine_bez_${side}`, makeTaperedTube(bezPts, [0.015 * S, 0.010 * S, 0.004 * S], 10, 6, { capEnds: true }), matAntler));

            const trezPts = [
                p2,
                [p2[0] + sgn * 0.05 * S * span, p2[1] + 0.15 * S * span, p2[2] + 0.07 * S * span],
                [p2[0] + sgn * 0.07 * S * span, p2[1] + 0.29 * S * span, p2[2] + 0.10 * S * span]
            ];
            antlerRoot.add(makeMesh(`elk_tine_trez_${side}`, makeTaperedTube(trezPts, [0.015 * S, 0.011 * S, 0.004 * S], 10, 6, { capEnds: true }), matAntler));
        }

        // Royal crown fork (detailTier >= 2)
        if (L.detailTier >= 2) {
            const royalPts = [
                p3,
                [p3[0] + sgn * 0.03 * S * span, p3[1] + 0.18 * S * span, p3[2] + 0.04 * S * span],
                [p3[0] + sgn * 0.01 * S * span, p3[1] + 0.34 * S * span, p3[2] + 0.02 * S * span]
            ];
            antlerRoot.add(makeMesh(`elk_tine_royal_${side}`, makeTaperedTube(royalPts, [0.014 * S, 0.010 * S, 0.004 * S], 10, 6, { capEnds: true }), matAntler));

            const crownPts = [
                p4,
                [p4[0] + sgn * 0.06 * S * span, p4[1] + 0.13 * S * span, p4[2] + 0.02 * S * span],
                [p4[0] + sgn * 0.09 * S * span, p4[1] + 0.24 * S * span, p4[2] - 0.02 * S * span]
            ];
            antlerRoot.add(makeMesh(`elk_tine_crown_${side}`, makeTaperedTube(crownPts, [0.012 * S, 0.008 * S, 0.004 * S], 8, 6, { capEnds: true }), matAntler));
        }

        // Sur-royal ancient monarch tine (detailTier >= 3)
        if (L.detailTier >= 3) {
            const surPts = [
                p4,
                [p4[0] - sgn * 0.06 * S * span, p4[1] + 0.14 * S * span, p4[2] - 0.04 * S * span],
                [p4[0] - sgn * 0.09 * S * span, p4[1] + 0.25 * S * span, p4[2] - 0.08 * S * span]
            ];
            antlerRoot.add(makeMesh(`elk_tine_surroyal_${side}`, makeTaperedTube(surPts, [0.011 * S, 0.008 * S, 0.004 * S], 8, 6, { capEnds: true }), matAntler));
        }

        // Hero Asymmetric Accent #1: Woodland ribbon & glowing spirit charm wrapped on LEFT antler (detailTier >= 2)
        if (side === 'l' && L.detailTier >= 2) {
            const wrapRingGeo = makeLatheProfile([
                [0.018 * S, -0.018 * S],
                [0.027 * S, -0.015 * S],
                [0.028 * S, 0.015 * S],
                [0.018 * S, 0.018 * S],
                [0.018 * S, -0.018 * S]
            ], 10);
            const wrapRing = makeMesh('elk_antler_ribbon_wrap', wrapRingGeo, matRibbon);
            wrapRing.position.set(p1[0] * 0.92, p1[1] * 0.92, p1[2] * 0.92);
            wrapRing.rotation.set(-0.35, 0, -0.52);
            antlerRoot.add(wrapRing);

            const tailPts = [
                [p1[0] * 0.92, p1[1] * 0.90, p1[2] * 0.92],
                [p1[0] * 0.92 + 0.03 * S, p1[1] * 0.90 - 0.09 * S, p1[2] * 0.92 - 0.05 * S],
                [p1[0] * 0.92 + 0.01 * S, p1[1] * 0.90 - 0.18 * S, p1[2] * 0.92 - 0.10 * S]
            ];
            const ribGeo = makeTaperedTube(tailPts, [0.013 * S, 0.011 * S, 0.005 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, capEnds: true });
            antlerRoot.add(makeMesh('elk_antler_ribbon_tail', ribGeo, matRibbon));

            const charmGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.022 * S, 0.009 * S, 2, 2.3);
            const charmMesh = makeMesh('elk_antler_charm_gem', charmGeo, matGem);
            charmMesh.position.set(p1[0] * 0.92 + 0.015 * S, p1[1] * 0.90 - 0.055 * S, p1[2] * 0.92 + 0.015 * S);
            charmMesh.rotation.set(0.15, 0.25, -0.18);
            antlerRoot.add(charmMesh);
            charmGeo.dispose();
        }
    }

    // Hero Asymmetric Accent #2: Woodland leather neck strap & hanging brass bell/lantern (detailTier >= 3)
    if (L.detailTier >= 3) {
        const collarInfo = neckRes.evalNeckAt(0.28, 0);
        const strapGeo = makeLatheProfile([
            [0.132 * S, -0.022 * S],
            [0.156 * S, -0.020 * S],
            [0.156 * S, 0.020 * S],
            [0.132 * S, 0.022 * S],
            [0.132 * S, -0.022 * S]
        ], 14, [0.95, 1.0, 1.08]);
        const strapMesh = makeMesh('elk_neck_collar', strapGeo, matLeather);
        strapMesh.position.set(0, collarInfo.localPos[1] - 0.06 * S, collarInfo.localPos[2]);
        strapMesh.rotation.x = 0.32;
        collarInfo.bone.add(strapMesh);

        const bellInfo = neckRes.evalNeckSurfaceAt(0.26, Math.PI, 0.026 * S);
        const bellGeo = makeLatheProfile([
            [0, -0.045 * S],
            [0.036 * S, -0.042 * S],
            [0.030 * S, -0.010 * S],
            [0.022 * S, 0.018 * S],
            [0, 0.024 * S]
        ], 10);
        const bellMesh = makeMesh('elk_neck_bell', bellGeo, matBrass);
        bellMesh.position.set(0.018 * S, bellInfo.localPos[1] - 0.02 * S, bellInfo.localPos[2] + 0.01 * S);
        bellInfo.bone.add(bellMesh);

        const bellCoreGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
        const bellCore = makeMesh('elk_neck_bell_core', bellCoreGeo, matGem);
        bellCore.position.set(0.018 * S, bellInfo.localPos[1] - 0.056 * S, bellInfo.localPos[2] + 0.01 * S);
        bellInfo.bone.add(bellCore);
    }

    // ---- 4. Four Articulated Quadruped Legs (+X Rotation Sign Law) & Cloven Hooves ----
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeight = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;

        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);

        if (isFront) {
            frontLegLen = totalDrop;
        } else {
            rearLegLen = totalDrop;
            hockHeight = totalDrop * 0.24 * Math.cos(a3) + 0.055 * S;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matLegDark, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.098 : 0.112) * S,
                rJoint: 0.058 * S,
                rEnd: 0.044 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matLegDark, claw: matHoof
            }, { scale: S * 0.92 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Small cervid fetlock tuft on back of pastern
            const fetGeo = makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.95 });
            const fetMesh = makeMesh(`elk_fetlock_${prefix}${side}`, fetGeo, matMane);
            fetMesh.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.055 * S, leg.footLocalPos[2] - 0.022 * S);
            leg.ankleBone.add(fetMesh);
        }
    }

    // ---- 5. Short Stubby Wapiti Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCream, {
        scale: S,
        style: 'terrestrial',
        name: 'elk_tail',
        zAttach: -L.halfL * 0.82,
        points: [
            [0, 0, 0],
            [0, -0.06 * S, -0.09 * S],
            [0, -0.14 * S, -0.13 * S]
        ],
        radii: [0.044 * S, 0.048 * S, 0.022 * S],
        boneCount: 2,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 25], y: [-35, 35] }
        });
    }

    // ---- 6. Standard Quadruped Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.045 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_elk_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_elk_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeight.toFixed(4))
        }
    });
}