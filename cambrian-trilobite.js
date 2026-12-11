// Asset: cambrian_trilobite | Pack: underwater | OpenPoly3D V1.0 Recipe
// Prehistoric Cambrian marine arthropod with three-lobed carapace, compound eyes, articulated multiped legs & swimming telson
export const meta = {
    id: 'cambrian_trilobite',
    name: 'Cambrian Trilobite',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'armored_arthropod', 'bioluminescent_fossil'],
    sceneTags: ['aquatic', 'trilobite', 'prehistoric', 'arthropod', 'cambrian', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_chitin', options: ['amber_chitin', 'abyssal_jade', 'fossil_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.98, max: 1.42, step: 0.11 },
        carapaceWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.94, step: 0.07 },
        spineStyle: { type: 'select', group: 'structure', default: 'trident_royal', options: ['smooth_classic', 'genal_spined', 'trident_royal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Trident Trilobite', values: { colorway: 'amber_chitin', accentColor: '', bodyLength: 1.18, carapaceWidth: 0.78, spineStyle: 'trident_royal', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Smooth Trilobite', values: { colorway: 'fossil_slate', accentColor: '', bodyLength: 0.98, carapaceWidth: 0.66, spineStyle: 'smooth_classic', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Abyssal Sovereign', values: { colorway: 'abyssal_jade', accentColor: '', bodyLength: 1.42, carapaceWidth: 0.94, spineStyle: 'trident_royal', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Drift', values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', bodyLength: 1.24, carapaceWidth: 0.82, spineStyle: 'genal_spined', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spined Reef Scuttler', values: { colorway: 'amber_chitin', accentColor: '#FF9E2C', bodyLength: 1.30, carapaceWidth: 0.88, spineStyle: 'genal_spined', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ammonite_nautilus', 'anomalocaris_hunter', 'cambrian_sea_scorpion', 'fossil_coral_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureTail, buildCreatureFin,
        makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_chitin', 'abyssal_jade', 'fossil_slate'], 'amber_chitin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.98, 1.42, 1.18);
    const carapaceWidth = clamp(options.carapaceWidth, 0.66, 0.94, 0.78);
    const spineStyle = pick(options.spineStyle, ['smooth_classic', 'genal_spined', 'trident_royal'], 'trident_royal');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, carapaceWidth, spineStyle, nightMode, scale: S });

    const PALETTES = {
        amber_chitin: { primary: '#B86B35', trim: '#5E341F', belly: '#DFC39D', calcite: '#D4A24C', eye: '#1A2D36', glow: '#00E5FF', shell: '#C7B69B' },
        abyssal_jade: { primary: '#1F6E6C', trim: '#143B47', belly: '#9AC4BC', calcite: '#C9A45C', eye: '#0E1F2A', glow: '#00E5FF', shell: '#A5BFB9' },
        fossil_slate: { primary: '#6C7582', trim: '#3C434E', belly: '#C7B293', calcite: '#CFA652', eye: '#1C222B', glow: '#FF9E2C', shell: '#B3AA9B' }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_chitin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasGenalSpines = spineStyle === 'genal_spined' || spineStyle === 'trident_royal';
    const hasTrident = spineStyle === 'trident_royal';

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        halfW: carapaceWidth * 0.5 * S,
        bodyRx: carapaceWidth * 0.34 * S,
        bodyRy: 0.145 * S,
        headLen: 0.38 * S,
        headW: carapaceWidth * 0.96 * S,
        tailLen: 0.44 * S,
        legLen: 0.28 * S,
        rEye: 0.044 * S,
        rAnt: 0.011 * S,
        rPore: 0.014 * S,
        rSpine: 0.018 * S,
        rBarnacle: 0.036 * S
    });

    const matCarapace = makeMat('mat_trilo_carapace', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08, microKind: 'scales', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_trilo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.06, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_trilo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matCalcite = makeMat('mat_trilo_calcite', 'metal_hardware', {
        color: pal.calcite, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.80
    });
    const matEye = makeMat('mat_trilo_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.08
    });
    const matBarnacle = makeMat('mat_trilo_barnacle', 'stone_mineral', {
        color: pal.shell, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matGlow = makeMat('mat_trilo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalGlabella = makeCanvasDecal('decal_trilo_glabella', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(245, 224, 184, 0.72)';
        ctx.lineWidth = w * 0.028;
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
            const y = h * (0.30 + i * 0.19);
            ctx.beginPath();
            ctx.moveTo(w * 0.24, y - h * 0.04);
            ctx.quadraticCurveTo(w * 0.50, y + h * 0.06, w * 0.76, y - h * 0.04);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 3; i++) {
            const y = h * (0.24 + i * 0.20);
            ctx.beginPath();
            ctx.arc(w * 0.50, y, w * 0.032, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, roughness: 0.38, metalness: 0.12, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_chitin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trilo_carapace) matByName.mat_trilo_carapace.color.set(p.primary);
        if (matByName.mat_trilo_trim) matByName.mat_trilo_trim.color.set(p.trim);
        if (matByName.mat_trilo_belly) matByName.mat_trilo_belly.color.set(p.belly);
        if (matByName.mat_trilo_calcite) matByName.mat_trilo_calcite.color.set(p.calcite);
        if (matByName.mat_trilo_eye) matByName.mat_trilo_eye.color.set(p.eye);
        if (matByName.mat_trilo_barnacle) matByName.mat_trilo_barnacle.color.set(p.shell);
        if (matByName.mat_trilo_glow) {
            matByName.mat_trilo_glow.color.set(g);
            setDayEmissive(matByName.mat_trilo_glow, g, 0.38);
            setNightEmissive(matByName.mat_trilo_glow, g, 1.65);
        }
        if (matByName.decal_trilo_glabella) {
            setDayEmissive(matByName.decal_trilo_glabella, g, 0.22);
            setNightEmissive(matByName.decal_trilo_glabella, g, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.bodyRx, L.bodyRy, 0.88, 0.68, 0.022 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.04, bellyFlat: 0.38
    });
    const torsoMesh = markNamedPart(makeMesh('trilobite_core_body', torsoSpec.makeTorsoGeo(), matTrim));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.68, 0.012 * S, 1 / (sMid.rx * 1.35), 0, { oval: 0.82 });
    const bellyMesh = makeMesh('trilobite_ventral_sternite', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, -0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const segCount = 6;
    const zFirst = L.halfL * 0.56;
    const zLast = -L.halfL * 0.66;
    for (let i = 0; i < segCount; i++) {
        const t = i / (segCount - 1);
        const zSeg = zFirst + (zLast - zFirst) * t;
        const sl = torsoSpec.evalAtZ(zSeg);
        const segHalfW = L.halfW * (1.0 - 0.34 * t * t);
        const stepY = (segCount - 1 - i) * 0.0035 * S;
        const archTopY = sl.topY + 0.028 * S + stepY;

        const axialPts = [
            [-sl.rx * 0.42, sl.topY - 0.015 * S, zSeg],
            [-sl.rx * 0.24, archTopY + 0.012 * S, zSeg + 0.012 * S],
            [0, archTopY + 0.026 * S, zSeg + 0.018 * S],
            [sl.rx * 0.24, archTopY + 0.012 * S, zSeg + 0.012 * S],
            [sl.rx * 0.42, sl.topY - 0.015 * S, zSeg]
        ];
        const axialGeo = makeTaperedTube(axialPts, [0.024 * S, 0.032 * S, 0.038 * S, 0.032 * S, 0.024 * S], 10, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
        });
        bodyPivot.add(makeMesh(`thorax_axial_${i + 1}`, axialGeo, matCarapace));
        axialGeo.dispose();

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const pleuraPts = [
                [sgn * sl.rx * 0.34, sl.topY - 0.004 * S + stepY, zSeg + 0.008 * S],
                [sgn * segHalfW * 0.62, sl.topY - 0.018 * S + stepY, zSeg - 0.012 * S],
                [sgn * segHalfW * 0.94, sl.cy - 0.015 * S + stepY, zSeg - 0.048 * S],
                [sgn * segHalfW * 1.04, sl.botY + 0.022 * S + stepY, zSeg - 0.085 * S]
            ];
            const pleuraGeo = makeTaperedTube(pleuraPts, [0.034 * S, 0.038 * S, 0.030 * S, 0.016 * S], 8, 7, {
                profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
            });
            bodyPivot.add(makeMesh(`thorax_pleura_${side}_${i + 1}`, pleuraGeo, i % 2 === 0 ? matCarapace : matTrim));
            pleuraGeo.dispose();

            if (hasGenalSpines && i < 5) {
                const spPts = [
                    [sgn * segHalfW * 0.96, sl.botY + 0.024 * S + stepY, zSeg - 0.068 * S],
                    [sgn * (segHalfW * 1.14 + 0.02 * S), sl.botY + 0.016 * S + stepY, zSeg - 0.13 * S],
                    [sgn * (segHalfW * 1.22 + 0.03 * S), sl.botY + 0.008 * S + stepY, zSeg - 0.19 * S]
                ];
                const spGeo = makeTaperedTube(spPts, [L.rSpine * 0.78, L.rSpine * 0.46, 0.004 * S], 6, 6);
                bodyPivot.add(makeMesh(`pleural_spine_${side}_${i + 1}`, spGeo, matCalcite));
                spGeo.dispose();
            }
        }

        if (i % 2 === 0) {
            const pore = makeMesh(`axial_pore_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(L.rPore, 0)), matGlow, false);
            pore.position.set(0, archTopY + 0.038 * S, zSeg + 0.018 * S);
            pore.scale.set(1.1, 0.55, 1.35);
            bodyPivot.add(pore);
        }

        if (hasTrident && i >= 1 && i <= 4) {
            const keelPts = [
                [0, archTopY + 0.018 * S, zSeg + 0.004 * S],
                [0, archTopY + 0.085 * S, zSeg - 0.035 * S],
                [0, archTopY + 0.115 * S, zSeg - 0.095 * S]
            ];
            const keelGeo = makeTaperedTube(keelPts, [L.rSpine * 0.85, L.rSpine * 0.48, 0.004 * S], 6, 6);
            bodyPivot.add(makeMesh(`axial_keel_spine_${i + 1}`, keelGeo, matCalcite));
            keelGeo.dispose();
        }
    }

    const barnacleZ = -L.halfL * 0.34;
    const sBarn = torsoSpec.evalAtZ(barnacleZ);
    const barnacleProfile = [
        [0, 0], [L.rBarnacle, 0], [L.rBarnacle * 0.86, L.rBarnacle * 0.55],
        [L.rBarnacle * 0.56, L.rBarnacle * 0.92], [L.rBarnacle * 0.32, L.rBarnacle * 0.72], [0, L.rBarnacle * 0.65]
    ];
    for (let b = 0; b < 3; b++) {
        const bScale = 1.0 - b * 0.22;
        const bGeo = makeLatheProfile(barnacleProfile, 8, [bScale, bScale, bScale]);
        const bMesh = makeMesh(`asym_barnacle_${b + 1}`, bGeo, matBarnacle);
        bMesh.position.set(
            L.halfW * (0.48 + b * 0.10),
            sBarn.topY - 0.012 * S - b * 0.010 * S,
            barnacleZ - b * 0.048 * S
        );
        bMesh.rotation.set(0.12 + (rand() - 0.5) * 0.12, rand() * Math.PI, -0.32 - b * 0.08);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    const pyriteBasePt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, -58 * Math.PI / 180, -0.006 * S);
    for (let c = 0; c < 2; c++) {
        const cGeo = makeFaceted(new THREE.OctahedronGeometry((0.026 - c * 0.007) * S, 0));
        const cMesh = makeMesh(`asym_pyrite_crystal_${c + 1}`, cGeo, matCalcite);
        cMesh.position.set(pyriteBasePt[0] - c * 0.024 * S, pyriteBasePt[1] + 0.012 * S, pyriteBasePt[2] - c * 0.022 * S);
        cMesh.scale.set(0.75, 1.45, 0.75);
        cMesh.rotation.set(0.25, c * 0.8, 0.45 + c * 0.22);
        bodyPivot.add(cMesh);
        cGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.010 * S, L.halfL - 0.08 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-26, 26], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.halfW * 1.18,
        craniumH: 0.20 * S,
        snoutW: L.halfW * 0.82,
        snoutH: 0.12 * S,
        snoutDrop: 0.025 * S
    };
    const glabellaMesh = markNamedPart(makeMesh('cephalon_glabella', makeCreatureHeadLoft(headSpec), matCarapace));
    headPivot.add(glabellaMesh);

    mountSurfaceDecal('glabella_fossil_markings', glabellaMesh, decalGlabella, [L.halfW * 0.56, L.headLen * 0.52], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    const rimPts = [];
    const rimRadii = [];
    const rimSamples = 11;
    for (let i = 0; i < rimSamples; i++) {
        const u = i / (rimSamples - 1);
        const ang = (-0.92 + 1.84 * u) * Math.PI * 0.5;
        const rx = L.halfW * 1.06;
        const rz = L.headLen * 0.86;
        const px = Math.sin(ang) * rx;
        const pz = Math.cos(ang) * rz - L.headLen * 0.08;
        const py = -0.028 * S + Math.cos(ang) * 0.022 * S;
        rimPts.push([px, py, pz]);
        rimRadii.push((0.036 + 0.014 * Math.cos(ang)) * S);
    }
    const rimGeo = makeTaperedTube(rimPts, rimRadii, 18, 8, { profile: 'ribbon', aspect: 0.52, normalHint: [0, 1, 0] });
    headPivot.add(markNamedPart(makeMesh('cephalon_horseshoe_rim', rimGeo, matTrim)));
    rimGeo.dispose();

    const beadGeo = makeTaperedTube(
        rimPts.map(([x, y, z]) => [x * 1.03, y + 0.006 * S, z * 1.03 + 0.004 * S]),
        0.011 * S, 18, 6
    );
    headPivot.add(makeMesh('cephalon_rim_bead', beadGeo, matCalcite));
    beadGeo.dispose();

    for (let f = 0; f < 3; f++) {
        const fz = (0.04 + f * 0.075) * S;
        const fw = L.halfW * (0.42 - f * 0.04);
        const fy = (0.095 - f * 0.010) * S;
        const furGeo = makeTaperedTube(
            [[-fw, fy - 0.022 * S, fz - 0.01 * S], [0, fy + 0.014 * S, fz + 0.012 * S], [fw, fy - 0.022 * S, fz - 0.01 * S]],
            [0.010 * S, 0.015 * S, 0.010 * S], 8, 6
        );
        headPivot.add(makeMesh(`glabella_furrow_${f + 1}`, furGeo, matTrim));
        furGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeX = sgn * L.halfW * 0.54;
        const eyeY = 0.056 * S;
        const eyeZ = L.headLen * 0.24;

        const lobeGeo = makeRoundedBox(0.088 * S, 0.068 * S, 0.13 * S, 0.026 * S, 6, 2.3);
        const lobeMesh = makeMesh(`palpebral_lobe_${side}`, lobeGeo, matTrim);
        lobeMesh.position.set(eyeX * 0.90, eyeY - 0.012 * S, eyeZ);
        lobeMesh.rotation.set(0.08, sgn * 0.28, -sgn * 0.18);
        headPivot.add(lobeMesh);
        lobeGeo.dispose();

        const lensGeo = makeSmoothBlob(L.rEye, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.85, scaleY: 0.78, scaleZ: 1.38, seed: sgn > 0 ? 11 : 23 });
        const lensMesh = markNamedPart(makeMesh(`compound_eye_${side}`, lensGeo, matEye));
        lensMesh.position.set(eyeX, eyeY + 0.004 * S, eyeZ + 0.008 * S);
        lensMesh.rotation.set(0.06, sgn * 0.30, -sgn * 0.15);
        headPivot.add(lensMesh);
        lensGeo.dispose();

        const eyeRingPts = [
            [eyeX - sgn * 0.012 * S, eyeY + 0.028 * S, eyeZ + 0.058 * S],
            [eyeX + sgn * 0.018 * S, eyeY + 0.032 * S, eyeZ],
            [eyeX - sgn * 0.012 * S, eyeY + 0.026 * S, eyeZ - 0.056 * S]
        ];
        const eyeRingGeo = makeTaperedTube(eyeRingPts, [0.006 * S, 0.009 * S, 0.006 * S], 8, 6);
        headPivot.add(makeMesh(`eye_glow_brow_${side}`, eyeRingGeo, matGlow, false));
        eyeRingGeo.dispose();

        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.085 * S, -0.038 * S, L.headLen * 0.62], {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] }
        }));
        const antPts = [
            [0, 0, -0.02 * S],
            [sgn * 0.07 * S, 0.010 * S, 0.14 * S],
            [sgn * 0.19 * S, 0.026 * S, 0.28 * S],
            [sgn * 0.30 * S, 0.015 * S, 0.36 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [L.rAnt * 1.2, L.rAnt * 0.85, L.rAnt * 0.55, 0.004 * S], 10, 6);
        antPivot.add(makeMesh(`trilobite_antenna_${side}`, antGeo, matTrim));
        antGeo.dispose();

        const antTip = makeMesh(`antenna_tip_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matGlow, false);
        antTip.position.set(sgn * 0.30 * S, 0.015 * S, 0.36 * S);
        antPivot.add(antTip);

        if (hasGenalSpines) {
            const genalPts = [
                [sgn * L.halfW * 1.02, -0.024 * S, -0.04 * S],
                [sgn * L.halfW * 1.18, -0.032 * S, -0.26 * S],
                [sgn * L.halfW * 1.24, -0.026 * S, -0.52 * S],
                [sgn * L.halfW * 1.14, -0.018 * S, -0.74 * S]
            ];
            const genalGeo = makeTaperedTube(genalPts, [L.rSpine * 1.45, L.rSpine * 1.05, L.rSpine * 0.62, 0.005 * S], 12, 7);
            headPivot.add(markNamedPart(makeMesh(`genal_spine_${side}`, genalGeo, matCalcite)));
            genalGeo.dispose();
        }
    }

    if (hasTrident) {
        const shaftPts = [
            [0, 0.036 * S, L.headLen * 0.48],
            [0, 0.078 * S, L.headLen * 0.86],
            [0, 0.115 * S, L.headLen * 1.16]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.022 * S, 0.017 * S, 0.013 * S], 8, 7);
        headPivot.add(markNamedPart(makeMesh('rostral_trident_shaft', shaftGeo, matCalcite)));
        shaftGeo.dispose();

        const centerProng = makeTaperedTube(
            [[0, 0.112 * S, L.headLen * 1.12], [0, 0.145 * S, L.headLen * 1.48], [0, 0.175 * S, L.headLen * 1.72]],
            [0.014 * S, 0.010 * S, 0.004 * S], 8, 6
        );
        headPivot.add(makeMesh('rostral_trident_center', centerProng, matCalcite));
        centerProng.dispose();

        for (const sgn of [-1, 1]) {
            const tineGeo = makeTaperedTube(
                [
                    [0, 0.110 * S, L.headLen * 1.12],
                    [sgn * 0.075 * S, 0.128 * S, L.headLen * 1.38],
                    [sgn * 0.115 * S, 0.162 * S, L.headLen * 1.64]
                ],
                [0.012 * S, 0.009 * S, 0.004 * S], 8, 6
            );
            headPivot.add(makeMesh(`rostral_trident_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matCalcite));
            tineGeo.dispose();
        }

        const tridentGem = makeMesh('rostral_trident_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matGlow, false);
        tridentGem.position.set(0, 0.122 * S, L.headLen * 1.16);
        headPivot.add(tridentGem);
    }

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.056 * S, L.headLen * 0.24], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const hypoGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.012 * S, 5, 2.2);
    const hypoMesh = makeMesh('trilobite_hypostome', hypoGeo, matBelly);
    hypoMesh.position.set(0, -0.008 * S, 0.04 * S);
    jawPivot.add(hypoMesh);
    hypoGeo.dispose();

    for (const sgn of [-1, 1]) {
        const mandGeo = makeTaperedTube(
            [[sgn * 0.048 * S, -0.008 * S, 0.04 * S], [sgn * 0.055 * S, -0.016 * S, 0.12 * S], [sgn * 0.018 * S, -0.014 * S, 0.16 * S]],
            [0.012 * S, 0.009 * S, 0.004 * S], 6, 6
        );
        jawPivot.add(makeMesh(`trilobite_mandible_${sgn > 0 ? 'l' : 'r'}`, mandGeo, matCalcite));
        mandGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCarapace, {
        scale: S, style: 'aquatic_propulsion', name: 'trilobite_pygidium_tail',
        length: L.tailLen, rMid: 0.058 * S, rTip: 0.018 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-30, 30] } });
    }

    const pygShieldGeo = makeCurvedPatch(L.halfW * 1.12, 0.28 * S, 0.022 * S, 1 / (L.halfW * 1.05), 0.35, { oval: 0.88 });
    const pygShield = markNamedPart(makeMesh('pygidium_shield', pygShieldGeo, matCarapace));
    pygShield.rotation.x = -Math.PI * 0.5 + 0.12;
    pygShield.position.set(0, 0.048 * S, -0.08 * S);
    tailRes.bones[0].add(pygShield);
    pygShieldGeo.dispose();

    const pygTrimGeo = makeTaperedTube(
        [[-L.halfW * 0.46, 0.015 * S, -0.02 * S], [-L.halfW * 0.28, 0.012 * S, -0.17 * S], [0, 0.014 * S, -0.22 * S], [L.halfW * 0.28, 0.012 * S, -0.17 * S], [L.halfW * 0.46, 0.015 * S, -0.02 * S]],
        [0.014 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.014 * S], 12, 6
    );
    tailRes.bones[0].add(makeMesh('pygidium_rim_trim', pygTrimGeo, matTrim));
    pygTrimGeo.dispose();

    buildCreatureFin('trilobite_telson_fluke', null, matTrim, {
        scale: S, placement: 'caudal', zStart: 0.08 * S, zEnd: -0.08 * S,
        finSpan: 0.22 * S, sweepBack: 0.18 * S, embed: 0.022 * S, rayMat: matCalcite, parent: tailRes.tipBone
    });

    const legPairs = 4;
    for (let p = 0; p < legPairs; p++) {
        const u = p / (legPairs - 1);
        const zLeg = L.halfL * (0.44 - u * 0.88);
        const sl = torsoSpec.evalAtZ(zLeg);
        const spanScale = 1.0 - 0.16 * Math.abs(u - 0.4);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${p + 1}_pivot`, bodyPivot, [sgn * sl.rx * 0.62, sl.botY + 0.026 * S, zLeg], {
                role: 'arthropod_leg', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-24, 24], y: [-30, 30], z: [-22, 22] }
            }));
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${p + 1}_offset`, {
                rot: [0, sgn * (-0.18 + u * 0.28), 0],
                pos: [0, 0, 0]
            });

            const reachX = L.legLen * 0.86 * spanScale;
            const dropY = L.legLen * 0.56 * spanScale;
            const endoPts = [
                [-sgn * 0.020 * S, 0.008 * S, 0],
                [sgn * reachX * 0.42, -dropY * 0.18, 0.012 * S],
                [sgn * reachX * 0.82, -dropY * 0.68, -0.010 * S],
                [sgn * reachX, -dropY, -0.028 * S]
            ];
            const endoGeo = makeTaperedTube(endoPts, [0.018 * S, 0.015 * S, 0.011 * S, 0.005 * S], 8, 6);
            legOff.add(makeMesh(`leg_endopod_${side}${p + 1}`, endoGeo, matTrim));
            endoGeo.dispose();

            const clawGeo = makeTaperedTube(
                [[sgn * reachX * 0.86, -dropY * 0.74, -0.012 * S], [sgn * reachX * 1.04, -dropY * 1.05, -0.032 * S]],
                [0.009 * S, 0.003 * S], 5, 5
            );
            legOff.add(makeMesh(`leg_claw_${side}${p + 1}`, clawGeo, matCalcite));
            clawGeo.dispose();

            const exoGeo = makeCurvedPatch(reachX * 0.74, 0.056 * S, 0.008 * S, 0.4, 0.2, { oval: 0.75 });
            const exoMesh = makeMesh(`leg_exopod_gill_${side}${p + 1}`, exoGeo, matBelly);
            exoMesh.rotation.set(Math.PI * 0.5 - 0.22, sgn * 0.16, -sgn * 0.25);
            exoMesh.position.set(sgn * reachX * 0.42, -dropY * 0.10, -0.024 * S);
            legOff.add(exoMesh);
            exoGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, 0.13 * S, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.012 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY + 0.065 * S, 0], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_trilobite_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_trilobite_head', type: 'box', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}