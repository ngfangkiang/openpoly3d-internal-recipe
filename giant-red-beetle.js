// Asset: giant_red_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted stylized giant red rhinoceros beetle with split articulated elytra,
// translucent veined underwings, curved horns, mandibles, antennae, and 6 articulated legs.

export const meta = {
    id: 'giant_red_beetle',
    name: 'Giant Red Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'articulated_wings'],
    sceneTags: ['insect', 'beetle', 'scarab', 'rhinoceros_beetle', 'giant_bug', 'creature', 'mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_scarab', options: ['crimson_scarab', 'vermilion_emperor', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.05 },
        elytraSpread: { type: 'number', group: 'structure', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Scarab', values: { colorway: 'crimson_scarab', accentColor: '', hornScale: 1.0, elytraSpread: 0.12, carapaceTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Beetle', values: { colorway: 'crimson_scarab', accentColor: '', hornScale: 0.7, elytraSpread: 0.0, carapaceTier: 0, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Emperor War-Beetle', values: { colorway: 'vermilion_emperor', accentColor: '', hornScale: 1.32, elytraSpread: 0.75, carapaceTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ember Glow Beetle', values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', hornScale: 1.1, elytraSpread: 0.35, carapaceTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flight-Ready Stag', values: { colorway: 'vermilion_emperor', accentColor: '#00E5FF', hornScale: 1.2, elytraSpread: 0.65, carapaceTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_stag_beetle', 'forest_mantis_stalker', 'mossy_log_hollow', 'amber_nectar_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeLoftSurface, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeCurvedPatch,
        makeSubdividedSheet, makeConformedSaddlePad, buildSaddleBedroll, buildMechanicalLeg,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_scarab', 'vermilion_emperor', 'obsidian_ember'], 'crimson_scarab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornScale = clamp(options.hornScale, 0.65, 1.35, 1.0);
    const elytraSpread = clamp(options.elytraSpread, 0.0, 0.85, 0.12);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornScale, elytraSpread, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        crimson_scarab: {
            carapace: '#B81D24', chitin: '#291518', ventral: '#8C4832',
            horn: '#241215', brass: '#D4A24C', leather: '#5A3A22',
            wing: '#E0A458', glow: '#FF9E2C', spot: '#3A0C10'
        },
        vermilion_emperor: {
            carapace: '#D93226', chitin: '#2C1814', ventral: '#A85C3A',
            horn: '#2A1612', brass: '#E6B84C', leather: '#6B4423',
            wing: '#F0BA68', glow: '#00E5FF', spot: '#4A120E'
        },
        obsidian_ember: {
            carapace: '#6E161E', chitin: '#1E1A22', ventral: '#52322D',
            horn: '#1A161E', brass: '#C48E44', leather: '#3B2820',
            wing: '#D48446', glow: '#FF6B2B', spot: '#22090D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_scarab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 1.44 * S,
        halfL: 0.72 * S,
        chestRx: 0.42 * S,
        chestRy: 0.32 * S,
        hipY: 0.50 * S,
        frontZ: 0.34 * S,
        midZ: 0.02 * S,
        rearZ: -0.30 * S,
        elytraHingeZ: 0.14 * S,
        saddleZ: 0.26 * S,
        headLen: 0.32 * S,
        hornLen: 0.56 * S * hornScale,
        thoraxHornLen: 0.34 * S * hornScale
    });

    const matCarapace = makeMat('mat_beetle_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.20, metalness: 0.14, hdrMetalness: 0.24,
        clearcoat: 0.72, clearcoatRoughness: 0.14, microKind: 'scales'
    });
    const matChitin = makeMat('mat_beetle_chitin', 'secondary_trim', {
        color: pal.chitin, roughness: 0.52, metalness: 0.10, microKind: 'hide_wrinkle'
    });
    const matVentral = makeMat('mat_beetle_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.74, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matHorn = makeMat('mat_beetle_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.34, metalness: 0.12, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_beetle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: '#1C1210', roughness: 0.10, metalness: 0.26
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.16, metalness: 0.08,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matElytraDecal = makeCanvasDecal('mat_beetle_elytra_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.spot;
        const spots = [
            [0.36, 0.24, 0.13, 0.11],
            [0.62, 0.44, 0.15, 0.12],
            [0.42, 0.68, 0.12, 0.10],
            [0.58, 0.82, 0.08, 0.07]
        ];
        for (const [cx, cy, rx, ry] of spots) {
            ctx.beginPath();
            ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.018;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.12);
        ctx.quadraticCurveTo(w * 0.48, h * 0.46, w * 0.34, h * 0.88);
        ctx.stroke();
    }, { size: 256, roughness: 0.24, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_scarab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_carapace) matByName.mat_beetle_carapace.color.set(p.carapace);
        if (matByName.mat_beetle_chitin) matByName.mat_beetle_chitin.color.set(p.chitin);
        if (matByName.mat_beetle_ventral) matByName.mat_beetle_ventral.color.set(p.ventral);
        if (matByName.mat_beetle_horn) matByName.mat_beetle_horn.color.set(p.horn);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.18);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.84, 0.04 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.06, bellyFlat: 0.28
    });
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.midZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sHinge = torsoSpec.evalAtZ(L.elytraHingeZ);
    const sSaddle = torsoSpec.evalAtZ(L.saddleZ);

    const abdomenMesh = markNamedPart(makeMesh('beetle_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matChitin));
    bodyPivot.add(abdomenMesh);

    // Ventral sternite plates (3-zone countershading on underside)
    const sterniteZs = [-0.46, -0.26, -0.06, 0.14, 0.34];
    for (let i = 0; i < sterniteZs.length; i++) {
        const zPos = sterniteZs[i] * S;
        const sl = torsoSpec.evalAtZ(zPos);
        const plateGeo = makeCurvedPatch(sl.rx * 1.42, 0.17 * S, 0.022 * S, 1.35 / S, 0.18 / S, { segX: 6, segY: 3, oval: 0.55 });
        const plate = makeMesh(`beetle_sternite_${i + 1}`, plateGeo, matVentral);
        plate.position.set(0, sl.botY + 0.006 * S, zPos);
        plate.rotation.x = Math.PI * 0.5;
        bodyPivot.add(plate);
        plateGeo.dispose();
    }

    // Pronotum (Armored crimson thoracic dome)
    const pronotumPath = [
        [0, sHinge.cy + 0.06 * S, L.elytraHingeZ - 0.04 * S],
        [0, sSaddle.cy + 0.14 * S, L.saddleZ + 0.04 * S],
        [0, sFront.cy + 0.10 * S, L.frontZ + 0.16 * S],
        [0, sFront.cy + 0.01 * S, L.halfL * 0.86]
    ];
    const pronotumGeo = makeLoftSurface(pronotumPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.25 * S, scaleY: 0.43 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.29 * S, scaleY: 0.46 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.23 * S, scaleY: 0.39 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.27 * S }
    ], { tubularSeg: 12, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matCarapace));
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    // Scutellum (Triangular armored shield wedge at elytra junction)
    const scutGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, scaleX: 1.1, scaleY: 0.52, scaleZ: 1.35, amp: 0.02, seed: 11 });
    const scutMesh = makeMesh('beetle_scutellum', scutGeo, matChitin);
    scutMesh.position.set(0, sHinge.topY + 0.045 * S, L.elytraHingeZ - 0.05 * S);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // Pronotum collar trim & dorsal thoracic horn
    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = (-0.42 + (i / 10) * 0.84) * Math.PI;
        collarPts.push([Math.sin(ang) * 0.43 * S, sHinge.cy + 0.05 * S + Math.cos(ang) * 0.24 * S, L.elytraHingeZ - 0.02 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 12, 8, { capEnds: true });
    bodyPivot.add(makeMesh('beetle_pronotum_rim', collarGeo, carapaceTier >= 2 ? matBrass : matChitin));
    collarGeo.dispose();

    // Thoracic dorsal horn (placed forward of rider_seat clearance zone)
    const tHornBaseZ = L.frontZ + 0.14 * S;
    const tHornPts = [
        [0, sFront.topY - 0.01 * S, tHornBaseZ - 0.02 * S],
        [0, sFront.topY + 0.14 * S, tHornBaseZ + L.thoraxHornLen * 0.42],
        [0, sFront.topY + 0.16 * S, tHornBaseZ + L.thoraxHornLen * 0.82],
        [0, sFront.topY + 0.10 * S, tHornBaseZ + L.thoraxHornLen]
    ];
    const tHornGeo = makeTaperedTube(tHornPts, [0.068 * S, 0.048 * S, 0.030 * S, 0.014 * S], 12, 8, { capEnds: true });
    bodyPivot.add(markNamedPart(makeMesh('beetle_thorax_horn', tHornGeo, matHorn)));
    tHornGeo.dispose();

    if (carapaceTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prongPts = [
                [sgn * 0.17 * S, sFront.topY - 0.03 * S, L.frontZ + 0.08 * S],
                [sgn * 0.24 * S, sFront.topY + 0.05 * S, L.frontZ + 0.17 * S],
                [sgn * 0.26 * S, sFront.topY + 0.08 * S, L.frontZ + 0.24 * S]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.034 * S, 0.022 * S, 0.009 * S], 8, 6, { capEnds: true });
            bodyPivot.add(makeMesh(`beetle_shoulder_spike_${side}`, prongGeo, matHorn));
            prongGeo.dispose();
        }
    }

    // Bioluminescent lateral spiracle nodes (glowing accent <= 10%)
    if (carapaceTier >= 2 || nightMode) {
        const spiracleZs = [-0.36, -0.14, 0.06];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (let i = 0; i < spiracleZs.length; i++) {
                const zSp = spiracleZs[i] * S;
                const sf = torsoSpec.evalSurfaceFrameAt(zSp, sgn * Math.PI * 0.58, 0.006 * S);
                const nodeGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 0.7, scaleY: 0.75, scaleZ: 1.35 });
                const node = makeMesh(`beetle_spiracle_${side}_${i + 1}`, nodeGeo, matGlow);
                node.position.set(...sf.pos);
                bodyPivot.add(node);
                nodeGeo.dispose();
            }
        }
    }

    // Split Articulated Elytra (Left & Right Wing Cases) + Veined Underwings
    const spreadRad = elytraSpread;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.018 * S, sHinge.topY + 0.02 * S, L.elytraHingeZ], {
            role: 'wing_case', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-58, 4], y: [-45, 45], z: [-45, 45] }
        }));
        const elytraOffset = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, {
            rot: [-spreadRad * 0.72, sgn * spreadRad * 0.44, sgn * spreadRad * 0.30]
        });

        const elytraPath = [
            [sgn * 0.14 * S, 0.01 * S, 0.03 * S],
            [sgn * 0.23 * S, 0.06 * S, -0.18 * S],
            [sgn * 0.24 * S, 0.02 * S, -0.46 * S],
            [sgn * 0.17 * S, -0.10 * S, -0.70 * S],
            [sgn * 0.05 * S, -0.22 * S, -0.84 * S]
        ];
        const elytraGeo = makeLoftSurface(elytraPath, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.15 * S },
            { t: 0.28, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.24 * S },
            { t: 0.60, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.25 * S },
            { t: 0.85, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.17 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.045 * S, scaleY: 0.06 * S }
        ], { tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
        const elytraMesh = markNamedPart(makeMesh(`beetle_elytra_${side}`, elytraGeo, matCarapace));
        elytraOffset.add(elytraMesh);
        elytraGeo.dispose();

        // Subtle outer rim & longitudinal stria rib on elytron
        const ribPts = [
            [sgn * 0.22 * S, 0.09 * S, -0.02 * S],
            [sgn * 0.31 * S, 0.12 * S, -0.26 * S],
            [sgn * 0.29 * S, 0.05 * S, -0.56 * S],
            [sgn * 0.13 * S, -0.14 * S, -0.80 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.016 * S, 0.018 * S, 0.014 * S, 0.008 * S], 10, 6, { capEnds: true });
        elytraOffset.add(makeMesh(`beetle_elytra_rib_${side}`, ribGeo, carapaceTier >= 2 ? matBrass : matChitin));
        ribGeo.dispose();

        mountSurfaceDecal(`beetle_elytra_spots_${side}`, elytraMesh, matElytraDecal, [0.28 * S, 0.56 * S], {
            face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [sgn * 0.02 * S, 0.04 * S]
        });

        // Hero asymmetric gilded battle clasp on left elytron
        if (side === 'l' && carapaceTier >= 2) {
            const claspGeo = makeRoundedBox(0.09 * S, 0.028 * S, 0.11 * S, 0.01 * S, 1, 2.4);
            const clasp = makeMesh('beetle_elytra_clasp_l', claspGeo, matBrass);
            clasp.position.set(0.18 * S, 0.175 * S, -0.24 * S);
            clasp.rotation.set(0.12, 0.15, -0.22);
            elytraOffset.add(clasp);
            claspGeo.dispose();
        }

        // Translucent veined flight underwing (visible when elytraSpread > 0.05)
        if (elytraSpread > 0.05) {
            const wingPivot = mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.08 * S, sHinge.topY - 0.01 * S, L.elytraHingeZ - 0.04 * S], {
                role: 'wing_flap', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-25, 25], y: [-60, 60], z: [-45, 45] }
            });
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
                rot: [-spreadRad * 0.22, sgn * (0.35 + spreadRad * 0.72), sgn * (0.08 + spreadRad * 0.16)]
            });
            const wLen = (0.62 + spreadRad * 0.36) * S;
            const wChord = 0.30 * S;
            const sheetGeo = makeSubdividedSheet(wLen, wChord, 0.006 * S, {
                segX: 8, segY: 4, topWidthRatio: 0.72, bottomWidthRatio: 1.0,
                curveZ: 0.04 * S, wrapCurvX: 0.45 / S, centered: false
            });
            const wingMesh = makeMesh(`beetle_underwing_${side}`, sheetGeo, matWing, false);
            wingMesh.receiveShadow = false;
            wingMesh.rotation.x = Math.PI * 0.5;
            wingMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wingMesh.position.set(sgn * 0.04 * S, 0.0, -0.04 * S);
            wingOffset.add(wingMesh);
            sheetGeo.dispose();

            const veinLead = makeTaperedTube([
                [0, 0, 0],
                [sgn * wLen * 0.48, 0.02 * S, -0.06 * S],
                [sgn * wLen * 0.96, -0.01 * S, -0.14 * S]
            ], [0.014 * S, 0.010 * S, 0.005 * S], 8, 6, { capEnds: true });
            wingOffset.add(makeMesh(`beetle_wing_vein_${side}`, veinLead, matChitin));
            veinLead.dispose();
        }
    }

    // Expedition Saddle Harness & Asymmetric Bedroll (carapaceTier === 3)
    if (carapaceTier >= 3) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.14 * S, L.saddleZ + 0.16 * S, {
            thickness: 0.026 * S, clearance: 0.032 * S, spanAngleDeg: 68
        });
        bodyPivot.add(markNamedPart(makeMesh('beetle_saddle_pad', padGeo, matLeather)));
        padGeo.dispose();

        const cantleGeo = makeRoundedBox(0.32 * S, 0.09 * S, 0.07 * S, 0.02 * S, 2, 2.4);
        const cantle = makeMesh('beetle_saddle_cantle', cantleGeo, matBrass);
        cantle.position.set(0, sSaddle.topY + 0.12 * S, L.saddleZ - 0.15 * S);
        cantle.rotation.x = -0.28;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        buildSaddleBedroll('beetle_flank_roll_r', torsoSpec, { cloth: matLeather, strap: matChitin, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.04 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    // Head Pivot, Armored Head Capsule, Compound Eyes, Rhinoceros Horn, Mandibles & Antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy - 0.02 * S, L.halfL * 0.84], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-32, 32], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.32 * S, craniumH: 0.23 * S, snoutW: 0.19 * S, snoutH: 0.13 * S, snoutDrop: 0.025 * S
    };
    const headMesh = markNamedPart(makeMesh('beetle_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    // Armored crimson head plate cap
    const headCapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.15, amp: 0.015, seed: 7 });
    const headCap = makeMesh('beetle_head_shield', headCapGeo, matCarapace);
    headCap.position.set(0, 0.075 * S, L.headLen * 0.24);
    headPivot.add(headCap);
    headCapGeo.dispose();

    // Faceted Compound Eyes + Supra-orbital Brow Ridges
    const rEye = 0.056 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePos = evalCreatureHeadPoint(headSpec, 0.44, sgn * 72, -rEye * 0.22);
        let eyeGeo = makeSmoothBlob(rEye, { wSeg: 8, hSeg: 6, scaleX: 0.82, scaleY: 0.96, scaleZ: 1.12, amp: 0.0 });
        eyeGeo = makeFaceted(eyeGeo);
        bakeConvexEdgeHighlight(eyeGeo, 0.18, 0.2);
        const eyeMesh = makeMesh(`beetle_eye_${side}`, eyeGeo, matEye);
        eyeMesh.position.set(...eyePos);
        headPivot.add(eyeMesh);
        eyeGeo.dispose();

        const browPos = evalCreatureHeadPoint(headSpec, 0.44, sgn * 62, 0.012 * S);
        const browGeo = makeTaperedTube([
            [browPos[0] * 0.88, browPos[1] + 0.032 * S, browPos[2] - 0.04 * S],
            [browPos[0] * 1.04, browPos[1] + 0.040 * S, browPos[2] + 0.01 * S],
            [browPos[0] * 0.94, browPos[1] + 0.022 * S, browPos[2] + 0.055 * S]
        ], [0.016 * S, 0.020 * S, 0.012 * S], 6, 6, { capEnds: true });
        headPivot.add(makeMesh(`beetle_brow_${side}`, browGeo, matCarapace));
        browGeo.dispose();
    }

    // Heroic Curved Frontal Rhinoceros Horn with Bifurcated Crown Tip
    const fHornPts = [
        [0, 0.02 * S, L.headLen * 0.42],
        [0, 0.04 * S, L.headLen * 0.65 + L.hornLen * 0.28],
        [0, 0.16 * S, L.headLen * 0.68 + L.hornLen * 0.64],
        [0, 0.34 * S, L.headLen * 0.64 + L.hornLen * 0.92]
    ];
    const fHornGeo = makeTaperedTube(fHornPts, [0.072 * S, 0.056 * S, 0.042 * S, 0.028 * S], 14, 10, { capEnds: true });
    headPivot.add(markNamedPart(makeMesh('beetle_frontal_horn', fHornGeo, matHorn)));
    fHornGeo.dispose();

    const tipOrigin = fHornPts[3];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tinePts = [
            [tipOrigin[0], tipOrigin[1] - 0.02 * S, tipOrigin[2] - 0.01 * S],
            [sgn * 0.065 * S, tipOrigin[1] + 0.06 * S, tipOrigin[2] + 0.02 * S],
            [sgn * 0.105 * S, tipOrigin[1] + 0.12 * S, tipOrigin[2] + 0.01 * S]
        ];
        const tineGeo = makeTaperedTube(tinePts, [0.026 * S, 0.018 * S, 0.008 * S], 8, 6, { capEnds: true });
        headPivot.add(makeMesh(`beetle_horn_tine_${side}`, tineGeo, matHorn));
        tineGeo.dispose();
    }

    if (carapaceTier >= 2) {
        const bandGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.06 * S, 0.018 * S, 1, 2.4);
        const band = makeMesh('beetle_horn_band', bandGeo, matBrass);
        band.position.set(0, 0.12 * S, L.headLen * 0.67 + L.hornLen * 0.54);
        band.rotation.x = -0.58;
        headPivot.add(band);
        bandGeo.dispose();

        const gemGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.7 });
        const gem = makeMesh('beetle_forehead_gem', gemGeo, matGlow);
        gem.position.set(0, 0.095 * S, L.headLen * 0.56);
        headPivot.add(gem);
        gemGeo.dispose();
    }

    // Articulated Serrated Mandibles + Clubbed Lamellate Antennae
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandPivot = mountPivotAtLocal(`mandible_${side}_pivot`, headPivot, [sgn * 0.078 * S, -0.048 * S, L.headLen * 0.68], {
            role: 'mandible_pinch', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-28, 18] : [-18, 28] }
        });
        const mandPts = [
            [0, 0, -0.02 * S],
            [sgn * 0.058 * S, -0.01 * S, 0.075 * S],
            [sgn * 0.036 * S, -0.005 * S, 0.155 * S],
            [-sgn * 0.015 * S, 0.0, 0.195 * S]
        ];
        const mandGeo = makeTaperedTube(mandPts, [0.028 * S, 0.024 * S, 0.016 * S, 0.007 * S], 10, 6, { capEnds: true });
        mandPivot.add(makeMesh(`beetle_mandible_${side}`, mandGeo, matHorn));
        mandGeo.dispose();

        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.115 * S, -0.005 * S, L.headLen * 0.58], {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
        const antPts = [
            [0, 0, 0],
            [sgn * 0.12 * S, 0.02 * S, 0.09 * S],
            [sgn * 0.21 * S, 0.06 * S, 0.17 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.014 * S, 0.011 * S, 0.009 * S], 8, 6, { capEnds: true });
        antPivot.add(makeMesh(`beetle_antenna_stalk_${side}`, antGeo, matChitin));
        antGeo.dispose();

        // 3 fanned lamellate antennal club plates
        for (let k = 0; k < 3; k++) {
            const lamGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.2);
            const lam = makeMesh(`beetle_antenna_club_${side}_${k + 1}`, lamGeo, matCarapace);
            lam.position.set(sgn * (0.22 + k * 0.016) * S, (0.062 + k * 0.010) * S, (0.18 + k * 0.014) * S);
            lam.rotation.set(0.15, sgn * (0.35 + k * 0.18), sgn * 0.22);
            antPivot.add(lam);
            lamGeo.dispose();
        }
    }

    // 6 Articulated Chitinous Legs (leg_l1..3_pivot, leg_r1..3_pivot via buildMechanicalLeg)
    const legSpecs = [
        { idx: 1, sl: sFront, zCoxa: L.frontZ, kX: 0.28, kY: 0.10, kZ: 0.22, fX: 0.44, fZ: 0.38 },
        { idx: 2, sl: sMid, zCoxa: L.midZ, kX: 0.32, kY: 0.12, kZ: -0.02, fX: 0.50, fZ: -0.06 },
        { idx: 3, sl: sRear, zCoxa: L.rearZ, kX: 0.30, kY: 0.14, kZ: -0.24, fX: 0.46, fZ: -0.42 }
    ];
    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const cfg of legSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const coxaPos = [sgn * cfg.sl.rx * 0.76, cfg.sl.cy - cfg.sl.ry * 0.34, cfg.zCoxa];
            const kneePos = [sgn * (cfg.sl.rx + cfg.kX * S), cfg.sl.cy + cfg.kY * S, cfg.zCoxa + cfg.kZ * S];
            const footPos = [sgn * (cfg.sl.rx + cfg.fX * S), -L.hipY + 0.028 * S, cfg.zCoxa + cfg.fZ * S];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true,
                includeAnklePivot: true,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-28, 28], z: [-22, 26] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-40, 35] },
                ankleLimitsDeg: { z: [-25, 25] }
            });
            if (cfg.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            // Coxa ball joint housing embedded into thorax
            const coxaGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.05 });
            leg.coxaPivot.add(makeMesh(`${prefix}_coxa`, coxaGeo, matChitin));
            coxaGeo.dispose();

            // Sculpted muscular femur segment
            const fe = leg.femurEndLocal;
            const feMid = [fe[0] * 0.5, fe[1] * 0.5 + 0.028 * S, fe[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], feMid, fe], [0.048 * S, 0.064 * S, 0.044 * S], 8, 8, { capEnds: true });
            leg.femurHost.add(makeMesh(`${prefix}_femur`, femurGeo, matCarapace));
            femurGeo.dispose();

            // Knee condyle bulb
            const kneeGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6 });
            leg.kneePivot.add(makeMesh(`${prefix}_knee_cap`, kneeGeo, matChitin));
            kneeGeo.dispose();

            // Sculpted tibia with iconic insect tibial spurs
            const ft = leg.footEndLocal;
            const ftMid = [ft[0] * 0.52, ft[1] * 0.46, ft[2] * 0.52];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], ftMid, ft], [0.042 * S, 0.036 * S, 0.022 * S], 8, 8, { capEnds: true });
            leg.kneePivot.add(makeMesh(`${prefix}_tibia`, tibiaGeo, matChitin));
            tibiaGeo.dispose();

            for (const frac of [0.38, 0.68]) {
                const spurBase = [ft[0] * frac, ft[1] * frac, ft[2] * frac];
                const spurTip = [ft[0] * frac + 0.055 * S, ft[1] * frac - 0.022 * S, ft[2] * frac];
                makeStrutBetween(`${prefix}_spur_${Math.round(frac * 10)}`, spurBase, spurTip, [0.014 * S, 0.005 * S], matHorn, {
                    embedA: 0.01 * S, embedB: 0, radialSeg: 6, parent: leg.kneePivot
                });
            }

            // Tarsus pad + twin curved claws resting flat on ground
            const tarsusGeo = makeRoundedBox(0.058 * S, 0.028 * S, 0.048 * S, 0.01 * S, 1, 2.2);
            const tarsus = makeMesh(`${prefix}_tarsus`, tarsusGeo, matChitin);
            tarsus.position.set(0.016 * S, -0.012 * S, 0);
            leg.anklePivot.add(tarsus);
            tarsusGeo.dispose();

            for (const cSgn of [-1, 1]) {
                const clawPts = [
                    [0.028 * S, -0.010 * S, cSgn * 0.014 * S],
                    [0.068 * S, -0.018 * S, cSgn * 0.024 * S],
                    [0.088 * S, -0.026 * S, cSgn * 0.018 * S]
                ];
                const clawGeo = makeTaperedTube(clawPts, [0.012 * S, 0.009 * S, 0.004 * S], 6, 6, { capEnds: true });
                leg.anklePivot.add(makeMesh(`${prefix}_claw_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matHorn));
                clawGeo.dispose();
            }
        }
    }

    // Standard Strongly-Bound Sockets
    const seatPt = [0, sSaddle.topY + (carapaceTier >= 3 ? 0.095 : 0.075) * S, L.saddleZ];
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.16 * S, L.headLen * 0.28], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.04 * S, L.headLen * 0.92], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (carapaceTier >= 3) {
        addSocket('saddlebag_l', bodyPivot, [sSaddle.rx + 0.05 * S, sSaddle.cy + 0.04 * S, L.saddleZ - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addSocket('saddlebag_r', bodyPivot, [-(sSaddle.rx + 0.05 * S), sSaddle.cy + 0.04 * S, L.saddleZ - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // Analytical Physics Colliders
    addAutoCollider(bodyPivot, { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_beetle_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sSaddle.rx * 2).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}