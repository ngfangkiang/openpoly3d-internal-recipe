// Asset: bioluminescent_manta_ray | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// 3-Stage Articulated Pectoral Wings, Cephalic Lobes, 4-Bone Whip Tail, Bioluminescent Countershading

export const meta = {
    id: 'bioluminescent_manta_ray',
    name: 'Bioluminescent Deep-Sea Manta Ray',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'gliding_mount'],
    sceneTags: ['aquatic', 'manta_ray', 'bioluminescent', 'underwater', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_sapphire', options: ['abyssal_sapphire', 'midnight_amethyst', 'coral_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.08, max: 1.52, step: 0.11 },
        wingSpan: { type: 'number', group: 'proportion', default: 2.36, min: 1.88, max: 2.84, step: 0.24 },
        crestStyle: { type: 'select', group: 'structure', default: 'biolum_filaments', options: ['biolum_filaments', 'armored_spires', 'streamlined'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Sapphire Manta', values: { colorway: 'abyssal_sapphire', accentColor: '', bodyLength: 1.28, wingSpan: 2.36, crestStyle: 'biolum_filaments', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Pelagic Ray', values: { colorway: 'coral_eclipse', accentColor: '', bodyLength: 1.08, wingSpan: 1.88, crestStyle: 'streamlined', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Trench Sovereign', values: { colorway: 'midnight_amethyst', accentColor: '', bodyLength: 1.52, wingSpan: 2.84, crestStyle: 'armored_spires', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Bioluminescence', values: { colorway: 'abyssal_sapphire', accentColor: '#00E5FF', bodyLength: 1.30, wingSpan: 2.48, crestStyle: 'biolum_filaments', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Reef Glider', values: { colorway: 'coral_eclipse', accentColor: '#FF9E2C', bodyLength: 1.40, wingSpan: 2.60, crestStyle: 'armored_spires', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_angler_leviathan', 'bioluminescent_jellyfish_swarm', 'deep_sea_coral_arch', 'abyssal_diver_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildStylizedEye,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_sapphire', 'midnight_amethyst', 'coral_eclipse'], 'abyssal_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.52, 1.28);
    const wingSpanVal = clamp(options.wingSpan, 1.88, 2.84, 2.36);
    const crestStyle = pick(options.crestStyle, ['biolum_filaments', 'armored_spires', 'streamlined'], 'biolum_filaments');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan: wingSpanVal, crestStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_sapphire: { body: '#16314A', belly: '#B8D8E6', fin: '#214E6E', chitin: '#4B5B6E', brass: '#D4A24C', glow: '#00E5FF' },
        midnight_amethyst: { body: '#261D47', belly: '#B5AED6', fin: '#3F2D6E', chitin: '#5C5073', brass: '#D4A24C', glow: '#FF3B6B' },
        coral_eclipse: { body: '#1F3A42', belly: '#F0D5BC', fin: '#B84A3E', chitin: '#6A584F', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_sapphire;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chestRxRaw = 0.40 * S;
    const wingSpanMeters = wingSpanVal * S;
    const wingSideLen = Math.max(0.54 * S, (wingSpanMeters * 0.5) - chestRxRaw * 0.68);
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: chestRxRaw,
        chestRy: 0.155 * S,
        headLen: 0.34 * S,
        wingSpan: wingSpanMeters,
        wingSideLen,
        innerSpan: wingSideLen * 0.42,
        midSpan: wingSideLen * 0.34,
        tipSpan: wingSideLen * 0.24,
        tailLen: 1.18 * S,
        rEye: 0.038 * S,
        rNode: 0.016 * S,
        rTag: 0.032 * S
    });

    const matBody = makeMat('mat_manta_body', 'organic_skin', { color: pal.body, roughness: 0.36, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_manta_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02 });
    const matFin = makeMat('mat_manta_fin', 'secondary_trim', { color: pal.fin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matChitin = makeMat('mat_manta_chitin', 'stone_mineral', { color: pal.chitin, roughness: 0.78, metalness: 0.04, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_manta_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matOral = makeMat('mat_manta_oral', 'organic_skin', { color: '#111E2D', roughness: 0.62, metalness: 0.02 });
    const matGlow = makeMat('mat_manta_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matDecalDorsal = makeCanvasDecal('mat_manta_dorsal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.fillStyle = glowHex;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Symmetrical oceanic chevron markings
        for (const sgn of [-1, 1]) {
            ctx.lineWidth = w * 0.024;
            ctx.globalAlpha = 0.88;
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sgn * 0.08), h * 0.16);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.30), h * 0.24, w * (0.5 + sgn * 0.36), h * 0.46);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.26), h * 0.64, w * (0.5 + sgn * 0.11), h * 0.76);
            ctx.stroke();

            ctx.lineWidth = w * 0.014;
            ctx.globalAlpha = 0.68;
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sgn * 0.14), h * 0.26);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.24), h * 0.38, w * (0.5 + sgn * 0.20), h * 0.56);
            ctx.stroke();

            // Bioluminescent constellation dots
            ctx.globalAlpha = 0.92;
            const dots = [[0.14, 0.20, 0.018], [0.22, 0.28, 0.015], [0.28, 0.40, 0.016], [0.26, 0.52, 0.013], [0.18, 0.64, 0.014], [0.10, 0.74, 0.011]];
            for (const [dx, dy, dr] of dots) {
                ctx.beginPath();
                ctx.arc(w * (0.5 + sgn * dx), h * dy, w * dr, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        // Subtle spine line
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.stroke();
    }, {
        size: 512, roughness: 0.22, metalness: 0.04, transparent: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_sapphire;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manta_body) matByName.mat_manta_body.color.set(p.body);
        if (matByName.mat_manta_belly) matByName.mat_manta_belly.color.set(p.belly);
        if (matByName.mat_manta_fin) matByName.mat_manta_fin.color.set(p.fin);
        if (matByName.mat_manta_chitin) matByName.mat_manta_chitin.color.set(p.chitin);
        if (matByName.mat_manta_brass) matByName.mat_manta_brass.color.set(p.brass);
        if (matByName.mat_manta_glow) {
            matByName.mat_manta_glow.color.set(g);
            setDayEmissive(matByName.mat_manta_glow, g, 0.48);
            setNightEmissive(matByName.mat_manta_glow, g, 1.75);
        }
        if (matByName.mat_manta_dorsal_decal) {
            setDayEmissive(matByName.mat_manta_dorsal_decal, g, 0.30);
            setNightEmissive(matByName.mat_manta_dorsal_decal, g, 1.35);
        }
    });

    // ---- 1. Central Hydrodynamic Disc (Torso) ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.56, 0.02 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.05, bellyFlat: 0.28
    });
    const torsoMesh = markNamedPart(makeMesh('manta_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(16, 10) }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.48);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    // Dorsal bioluminescent chevron decal
    mountSurfaceDecal('manta_dorsal_chevron_decal', torsoMesh, matDecalDorsal, [L.chestRx * 1.48, L.len * 0.72], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', conformSegX: 8, conformSegY: 8, parent: bodyPivot
    });

    // Pale countershaded ventral belly plate
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.56, L.len * 0.68, 0.010 * S, 1 / (sMid.rx * 1.65), 0.12, { segX: 8, segY: 8, oval: 0.88 });
    const bellyMesh = makeMesh('manta_ventral_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // 4 pairs of ventral gill slit louvers along underside flanks
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const gz = L.halfL * (0.42 - i * 0.17);
            const gPt = torsoSpec.evalSurfaceAt(gz, sgn * (134 * Math.PI / 180), 0.002 * S);
            const slitGeo = makeTaperedTube(
                [[0, 0, 0.018 * S], [sgn * 0.048 * S, 0.004 * S, 0], [sgn * 0.092 * S, 0.010 * S, -0.016 * S]],
                [0.006 * S, 0.010 * S, 0.006 * S], 6, 5, { profile: 'd_trim', normalHint: [0, -1, 0] }
            );
            const slit = makeMesh(`manta_gill_slit_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, slitGeo, matFin);
            slit.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(slit);
            slitGeo.dispose();
        }
    }

    // ---- 2. Broad Filter-Feeder Head, Cephalic Lobes & Lateral Eyes ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.005 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-24, 24], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: L.chestRx * 1.12, craniumH: L.chestRy * 1.02,
        snoutW: L.chestRx * 0.98, snoutH: L.chestRy * 0.62,
        snoutDrop: 0.012 * S, browRidge: 0.08, cheekboneFlare: 0.16,
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 10)
    };
    const headMesh = markNamedPart(makeMesh('manta_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    // Hinged ventral filter-feeder jaw & oral cavity
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.12], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 34] }
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_rest_offset', { rot: [0.10, 0, 0], pos: [0, 0, 0] });
    const jawGeo = makeRoundedBox(L.chestRx * 0.92, 0.044 * S, L.headLen * 0.68, 0.016 * S, { segments: 3, smoothness: 2.3, taper: 0.86 });
    const jawMesh = markNamedPart(makeMesh('manta_lower_jaw', jawGeo, matBelly));
    jawMesh.position.set(0, -0.022 * S, L.headLen * 0.30);
    jawOffset.add(jawMesh);
    jawGeo.dispose();

    const oralGeo = makeRoundedBox(L.chestRx * 0.78, 0.022 * S, L.headLen * 0.54, 0.008 * S, { segments: 2, smoothness: 2.0 });
    const oralMesh = makeMesh('manta_oral_cavity', oralGeo, matOral);
    oralMesh.position.set(0, -0.002 * S, L.headLen * 0.28);
    jawOffset.add(oralMesh);
    oralGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const rakerX = (-0.24 + i * 0.16) * L.chestRx;
        const rakerGeo = makeTaperedTube([[rakerX, 0.006 * S, L.headLen * 0.12], [rakerX * 0.92, 0.004 * S, L.headLen * 0.50]], [0.006 * S, 0.004 * S], 5, 5);
        jawOffset.add(makeMesh(`manta_gill_raker_${i + 1}`, rakerGeo, matGlow, false));
        rakerGeo.dispose();
    }

    // Cephalic lobes ("devil horns") + lateral eyes on ocular stalks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lobeBaseX = sgn * L.chestRx * 0.48;
        const lobePts = [
            [lobeBaseX * 0.88, -0.005 * S, L.headLen * 0.28],
            [lobeBaseX * 1.12, -0.008 * S, L.headLen * 0.66],
            [lobeBaseX * 1.04, -0.014 * S, L.headLen * 1.08],
            [lobeBaseX * 0.76, -0.018 * S, L.headLen * 1.38]
        ];
        const lobeGeo = makeTaperedTube(lobePts, [0.044 * S, 0.036 * S, 0.024 * S, 0.011 * S], lodSeg(12, 8), 8, {
            profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0], twistDeg: sgn * 28
        });
        headPivot.add(markNamedPart(makeMesh(`manta_cephalic_lobe_${side}`, lobeGeo, matFin)));
        lobeGeo.dispose();

        const lobeGlowPts = [
            [lobeBaseX * 0.96, 0.010 * S, L.headLen * 0.54],
            [lobeBaseX * 0.98, 0.004 * S, L.headLen * 0.96],
            [lobeBaseX * 0.78, -0.004 * S, L.headLen * 1.30]
        ];
        const lobeGlowGeo = makeTaperedTube(lobeGlowPts, [0.009 * S, 0.008 * S, 0.005 * S], 8, 5);
        headPivot.add(makeMesh(`manta_cephalic_glow_${side}`, lobeGlowGeo, matGlow, false));
        lobeGlowGeo.dispose();

        // Lateral stylized eye + brow ridge at cephalic lobe base
        const eyeRes = buildStylizedEye(`manta_eye_${side}`, {
            radius: L.rEye, irisColor: glowHex, scleraColor: '#0B1926',
            pupilShape: 'horizontal', highlightStyle: 'anime_dual', showLash: false, showEyelid: false
        });
        eyeRes.group.position.set(sgn * L.chestRx * 0.54, 0.018 * S, L.headLen * 0.42);
        eyeRes.group.rotation.set(0, sgn * 1.24, 0);
        headPivot.add(eyeRes.group);

        const browGeo = makeTaperedTube([
            [sgn * L.chestRx * 0.44, 0.046 * S, L.headLen * 0.24],
            [sgn * L.chestRx * 0.55, 0.052 * S, L.headLen * 0.42],
            [sgn * L.chestRx * 0.52, 0.038 * S, L.headLen * 0.58]
        ], [0.012 * S, 0.016 * S, 0.010 * S], 6, 5, { profile: 'd_trim', normalHint: [0, 1, 0] });
        headPivot.add(makeMesh(`manta_brow_ridge_${side}`, browGeo, matBody));
        browGeo.dispose();
    }

    // ---- 3. 3-Stage Articulated Sweeping Pectoral Wings (+X = L, -X = R) ----
    let wingElbowL = null;
    let wingElbowR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shPivot = markNamedPart(makeBonePivot(`wing_shoulder_${side}_pivot`, bodyPivot, [sgn * L.chestRx * 0.68, 0.004 * S, 0.05 * S], {
            role: 'wing_shoulder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 15], y: [-18, 18], z: [-38, 38] }
        }));
        const shOff = makeOffsetGroup(shPivot, `wing_shoulder_${side}_offset`, { rot: [0, 0, sgn * 0.06], pos: [0, 0, 0] });

        buildCreatureFin(`manta_wing_inner_${side}`, null, matBody, {
            scale: S, placement: `pectoral_${side}`,
            zStart: L.halfL * 0.72, zEnd: -L.halfL * 0.64,
            finSpan: L.innerSpan + 0.055 * S, sweepBack: 0.10 * S,
            thickness: 0.072 * S, embed: 0.04 * S, rayCount: 4, rayMat: matGlow, parent: shOff
        });
        const sparInnerGeo = makeTaperedTube(
            [[-sgn * 0.04 * S, 0.008 * S, L.halfL * 0.58], [sgn * L.innerSpan * 0.55, 0.012 * S, L.halfL * 0.44], [sgn * (L.innerSpan + 0.03 * S), 0.008 * S, L.halfL * 0.30]],
            [0.036 * S, 0.028 * S, 0.022 * S], 8, 6
        );
        shOff.add(makeMesh(`manta_wing_spar_inner_${side}`, sparInnerGeo, matFin));
        sparInnerGeo.dispose();

        const elPivot = markNamedPart(makeBonePivot(`wing_elbow_${side}_pivot`, shOff, [sgn * L.innerSpan, 0.004 * S, -0.08 * S], {
            role: 'wing_elbow', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-14, 14], z: [-34, 34] }
        }));
        if (side === 'l') wingElbowL = elPivot;
        else wingElbowR = elPivot;
        const elOff = makeOffsetGroup(elPivot, `wing_elbow_${side}_offset`, { rot: [0, 0, sgn * -0.05], pos: [0, 0, 0] });

        buildCreatureFin(`manta_wing_mid_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: L.halfL * 0.46, zEnd: -L.halfL * 0.44,
            finSpan: L.midSpan + 0.045 * S, sweepBack: 0.14 * S,
            thickness: 0.048 * S, embed: 0.035 * S, rayCount: 3, rayMat: matGlow, parent: elOff
        });
        const sparMidGeo = makeTaperedTube(
            [[-sgn * 0.03 * S, 0.006 * S, L.halfL * 0.36], [sgn * L.midSpan * 0.52, 0.006 * S, L.halfL * 0.24], [sgn * (L.midSpan + 0.02 * S), 0.002 * S, L.halfL * 0.10]],
            [0.024 * S, 0.018 * S, 0.013 * S], 7, 6
        );
        elOff.add(makeMesh(`manta_wing_spar_mid_${side}`, sparMidGeo, matBody));
        sparMidGeo.dispose();

        const wrPivot = markNamedPart(makeBonePivot(`wing_wrist_${side}_pivot`, elOff, [sgn * L.midSpan, 0, -0.12 * S], {
            role: 'wing_wrist', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-30, 30] }
        }));
        const wrOff = makeOffsetGroup(wrPivot, `wing_wrist_${side}_offset`, { rot: [0, 0, sgn * 0.08], pos: [0, 0, 0] });

        buildCreatureFin(`manta_wing_tip_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: L.halfL * 0.24, zEnd: -L.halfL * 0.24,
            finSpan: L.tipSpan, sweepBack: 0.16 * S,
            thickness: 0.028 * S, embed: 0.025 * S, rayCount: 2, rayMat: matGlow, parent: wrOff
        });

        // Glowing leading-edge photophore nodes along the wing
        for (let k = 0; k < 3; k++) {
            const nodeGeo = makeSmoothBlob(L.rNode * (1.1 - k * 0.18), { wSeg: 6, hSeg: 5, scaleX: 1.4, scaleY: 0.55, scaleZ: 1.0, seed: 30 + k });
            const nodeMesh = makeMesh(`manta_wing_photophore_${side}_${k + 1}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(sgn * (L.innerSpan * (0.28 + k * 0.30)), 0.032 * S, L.halfL * (0.48 - k * 0.10));
            shOff.add(nodeMesh);
            nodeGeo.dispose();
        }
        const tipGem = makeMesh(`manta_wing_tip_beacon_${side}`, makeFaceted(new THREE.OctahedronGeometry(L.rNode * 1.15, 0)), matGlow, false);
        tipGem.position.set(sgn * (L.tipSpan * 0.88), 0.008 * S, -0.10 * S);
        wrOff.add(tipGem);

        if (crestStyle === 'biolum_filaments') {
            const ribbonPts = [
                [sgn * (L.tipSpan * 0.82), 0.002 * S, -0.12 * S],
                [sgn * (L.tipSpan * 0.94), -0.024 * S, -0.34 * S],
                [sgn * (L.tipSpan * 0.86), 0.012 * S, -0.58 * S]
            ];
            const ribbonGeo = makeTaperedTube(ribbonPts, [0.011 * S, 0.007 * S, 0.003 * S], 8, 5, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] });
            wrOff.add(makeMesh(`manta_wing_streamer_${side}`, ribbonGeo, matGlow, false));
            ribbonGeo.dispose();
        }
    }

    // ---- 4. Rear Pelvic Fins & Small Dorsal Fin (Back-3/4 Polish) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pelvHost = makeOffsetGroup(bodyPivot, `manta_pelvic_host_${side}`, {
            rot: [0, 0, sgn * -0.06], pos: [sgn * sRear.rx * 0.72, sRear.cy - 0.012 * S, -L.halfL * 0.62]
        });
        buildCreatureFin(`manta_pelvic_fin_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.14 * S, zEnd: -0.14 * S,
            finSpan: 0.24 * S, sweepBack: 0.14 * S, thickness: 0.024 * S, embed: 0.03 * S, rayCount: 2, rayMat: matGlow, parent: pelvHost
        });
    }
    buildCreatureFin('manta_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: -L.halfL * 0.42, zEnd: -L.halfL * 0.84,
        finSpan: 0.16 * S, sweepBack: 0.12 * S, thickness: 0.026 * S, rayCount: 2, rayMat: matGlow, parent: bodyPivot
    });

    // ---- 5. Structure Knob: Dorsal Crest Variants ----
    if (crestStyle === 'biolum_filaments') {
        for (let i = 0; i < 5; i++) {
            const zBase = L.halfL * (0.48 - i * 0.24);
            const topPt = torsoSpec.evalSurfaceAt(zBase, 0, -0.008 * S);
            const fLen = (0.24 + (i % 2) * 0.08) * S;
            const swayX = (rand() - 0.5) * 0.04 * S;
            const filPts = [
                [topPt[0], topPt[1], topPt[2]],
                [topPt[0] + swayX * 0.5, topPt[1] + fLen * 0.55, topPt[2] - fLen * 0.42],
                [topPt[0] + swayX, topPt[1] + fLen * 0.62, topPt[2] - fLen * 0.96]
            ];
            const filGeo = makeTaperedTube(filPts, [0.011 * S, 0.007 * S, 0.003 * S], 8, 5);
            bodyPivot.add(makeMesh(`manta_dorsal_filament_${i + 1}`, filGeo, matFin));
            filGeo.dispose();

            const tipBulb = makeMesh(`manta_filament_bulb_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), matGlow, false);
            tipBulb.position.set(filPts[2][0], filPts[2][1], filPts[2][2]);
            bodyPivot.add(tipBulb);
        }
    } else if (crestStyle === 'armored_spires') {
        for (let i = 0; i < 5; i++) {
            const zBase = L.halfL * (0.50 - i * 0.23);
            const topPt = torsoSpec.evalSurfaceAt(zBase, 0, -0.012 * S);
            const spireH = (0.11 - Math.abs(i - 2) * 0.018) * S;
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, spireH, 0.11 * S, 0.008 * S, { segments: 2, taper: 0.35 })), 0.12);
            const spire = makeMesh(`manta_osteoderm_spire_${i + 1}`, spireGeo, matChitin);
            spire.position.set(topPt[0], topPt[1] + spireH * 0.42, topPt[2]);
            spire.rotation.x = -0.34;
            bodyPivot.add(spire);
            spireGeo.dispose();
        }
        const browPlateGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(L.chestRx * 0.84, L.headLen * 0.54, 0.018 * S, 0.85, 0.45, { segX: 6, segY: 5, oval: 0.72 })), 0.10);
        const browPlate = makeMesh('manta_head_crest_plate', browPlateGeo, matChitin);
        browPlate.rotation.x = -Math.PI * 0.5;
        browPlate.position.set(0, L.chestRy * 0.56, L.headLen * 0.32);
        headPivot.add(browPlate);
        browPlateGeo.dispose();
    } else {
        const keelPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.56, 0, -0.004 * S),
            torsoSpec.evalSurfaceAt(0, 0, 0.004 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.56, 0, -0.004 * S)
        ];
        const keelGeo = makeTaperedTube(keelPts, [0.016 * S, 0.024 * S, 0.014 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        bodyPivot.add(makeMesh('manta_hydro_keel', keelGeo, matFin));
        keelGeo.dispose();
        for (let i = 0; i < 4; i++) {
            const zNode = L.halfL * (0.42 - i * 0.28);
            const pt = torsoSpec.evalSurfaceAt(zNode, 0, 0.014 * S);
            const bead = makeMesh(`manta_spine_bead_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGlow, false);
            bead.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(bead);
        }
    }

    // ---- 6. Hero Asymmetry: Left Shoulder Symbiotic Barnacle Cluster & Deep-Sea Relic Tag ----
    const asymPt = torsoSpec.evalSurfaceAt(L.halfL * 0.18, 28 * Math.PI / 180, -0.010 * S);
    const barnacleOffsets = [[0, 0, 0, 1.0], [0.042 * S, -0.008 * S, -0.036 * S, 0.78], [-0.032 * S, -0.006 * S, -0.048 * S, 0.64]];
    for (let i = 0; i < barnacleOffsets.length; i++) {
        const [ox, oy, oz, sc] = barnacleOffsets[i];
        const bGeo = makeFaceted(makeSmoothBlob(0.030 * S * sc, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 70 + i }));
        const bMesh = makeMesh(`manta_barnacle_cluster_${i + 1}`, bGeo, matChitin);
        bMesh.position.set(asymPt[0] + ox, asymPt[1] + oy + 0.016 * S * sc, asymPt[2] + oz);
        bMesh.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, -0.26);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }
    const tagGeo = new THREE.TorusGeometry(L.rTag, 0.007 * S, 6, 12);
    const tagMesh = makeMesh('manta_relic_tracking_ring', tagGeo, matBrass);
    tagMesh.position.set(asymPt[0] + 0.022 * S, asymPt[1] + 0.028 * S, asymPt[2] + 0.028 * S);
    tagMesh.rotation.set(0.55, 0.38, -0.42);
    bodyPivot.add(tagMesh);
    tagGeo.dispose();

    // ---- 7. 4-Bone Whip Tail & Bioluminescent Tip Lantern ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'whip_ray', name: 'manta_whip_tail',
        length: L.tailLen, rMid: 0.026 * S, rTip: 0.008 * S,
        boneCount: 4, bonePrefix: 'tail', tubularSeg: lodSeg(18, 12), radialSeg: 7
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-35, 35] } });
    }
    const tailLantern = makeMesh('manta_tail_lantern_gem', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matGlow, false);
    tailLantern.position.set(0, 0, -0.012 * S);
    tailRes.tipBone.add(tailLantern);
    for (const sgn of [-1, 1]) {
        const prongGeo = makeTaperedTube([[0, 0, 0.024 * S], [sgn * 0.022 * S, 0.008 * S, -0.006 * S], [sgn * 0.014 * S, 0, -0.036 * S]], [0.006 * S, 0.005 * S, 0.003 * S], 6, 5);
        tailRes.tipBone.add(makeMesh(`manta_tail_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matChitin));
        prongGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, L.chestRy * 0.68, L.headLen * 0.28], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.01 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.015 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_manta_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    if (wingElbowL) addAutoCollider(wingElbowL, { name: 'col_manta_wing_l', type: 'box', parentNode: wingElbowL, layer: 'creature' });
    if (wingElbowR) addAutoCollider(wingElbowR, { name: 'col_manta_wing_r', type: 'box', parentNode: wingElbowR, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.innerSpan.toFixed(4)),
            radiusLength: Number(L.midSpan.toFixed(4)),
            manusLength: Number(L.tipSpan.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}