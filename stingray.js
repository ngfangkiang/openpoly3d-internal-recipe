// Asset: stingray | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Reef Stingray with 2-stage articulated airfoil pectoral wings, dorsal eye turrets, spiracles, ventral gills, hitchhiker starfish, and whip tail with venom barb.

export const meta = {
    id: 'stingray',
    name: 'Reef Stingray',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'gliding_mount', 'venom_barb'],
    sceneTags: ['aquatic', 'stingray', 'ray', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_sapphire', options: ['reef_sapphire', 'golden_manta', 'abyssal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.08 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.68, min: 1.32, max: 2.04, step: 0.12 },
        morphStyle: { type: 'select', group: 'structure', default: 'royal_barbed', options: ['classic_ray', 'horned_glider', 'royal_barbed'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Reef Stingray', values: { colorway: 'reef_sapphire', accentColor: '', discLength: 1.28, wingSpan: 1.68, morphStyle: 'royal_barbed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lagoon Ray Pup', values: { colorway: 'golden_manta', accentColor: '', discLength: 1.04, wingSpan: 1.32, morphStyle: 'classic_ray', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Sovereign Manta', values: { colorway: 'abyssal_violet', accentColor: '', discLength: 1.52, wingSpan: 2.04, morphStyle: 'horned_glider', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Glide', values: { colorway: 'reef_sapphire', accentColor: '#00E5FF', discLength: 1.28, wingSpan: 1.74, morphStyle: 'royal_barbed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Eagle Ray', values: { colorway: 'golden_manta', accentColor: '#FF9E2C', discLength: 1.36, wingSpan: 1.92, morphStyle: 'horned_glider', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sea_turtle', 'coral_reef_arch', 'clownfish', 'abyssal_jellyfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildStylizedEye,
        buildCreatureFin, buildCreatureTail, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeBeveledExtrude, makeDiamondBlade, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_sapphire', 'golden_manta', 'abyssal_violet'], 'reef_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discLength = clamp(options.discLength, 1.04, 1.52, 1.28);
    const wingSpan = clamp(options.wingSpan, 1.32, 2.04, 1.68);
    const morphStyle = pick(options.morphStyle, ['classic_ray', 'horned_glider', 'royal_barbed'], 'royal_barbed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, discLength, wingSpan, morphStyle, nightMode, scale: S });

    const PALETTES = {
        reef_sapphire: { dorsal: '#215B78', belly: '#F4EBD9', trim: '#143B52', spot: '#58CBE0', star: '#E8634B', glow: '#00E5FF' },
        golden_manta: { dorsal: '#B97834', belly: '#FAF2E1', trim: '#7A4A1C', spot: '#F3C76B', star: '#3C8DAD', glow: '#FF9E2C' },
        abyssal_violet: { dorsal: '#33285E', belly: '#D4CEE6', trim: '#1D163A', spot: '#8A76D6', star: '#E35B7F', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.reef_sapphire;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCephalicLobes = morphStyle === 'horned_glider' || morphStyle === 'royal_barbed';
    const hasDoubleBarb = morphStyle === 'royal_barbed';
    const hasDorsalCrest = morphStyle !== 'classic_ray';

    const halfWingSpan = wingSpan * 0.5 * S;
    const bodyRx = 0.30 * S;
    const wingRootX = bodyRx * 0.56;
    const netWingSpan = Math.max(0.36 * S, halfWingSpan - wingRootX);

    const L = strictLayout({
        S,
        discLen: discLength * S,
        halfL: discLength * 0.5 * S,
        wingSpanTotal: wingSpan * S,
        bodyRx,
        bodyRy: 0.135 * S,
        wingRootX,
        innerWingSpan: netWingSpan * 0.58,
        outerWingSpan: netWingSpan * 0.44,
        wingThick: 0.088 * S,
        headLen: 0.34 * S,
        tailLen: (1.02 + (discLength - 1.28) * 0.35) * S,
        barbLen: 0.19 * S,
        rEye: 0.036 * S,
        rScute: 0.017 * S
    });

    const matDorsal = makeMat('mat_ray_dorsal', 'primary_surface', {
        color: pal.dorsal, roughness: 0.42, metalness: 0.05, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_ray_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_ray_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matSpot = makeMat('mat_ray_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.34, metalness: 0.06
    });
    const matBarb = makeMat('mat_ray_barb', 'stone_mineral', {
        color: '#EFE8D8', roughness: 0.28, metalness: 0.08, microKind: 'horn_bone'
    });
    const matStar = makeMat('mat_ray_star', 'organic_skin', {
        color: pal.star, roughness: 0.72, metalness: 0.02
    });
    const matDark = makeMat('mat_ray_dark', 'secondary_trim', {
        color: '#101D26', roughness: 0.65, metalness: 0.02
    });
    const matGlow = makeMat('mat_ray_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_sapphire;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ray_dorsal) matByName.mat_ray_dorsal.color.set(p.dorsal);
        if (matByName.mat_ray_belly) matByName.mat_ray_belly.color.set(p.belly);
        if (matByName.mat_ray_trim) matByName.mat_ray_trim.color.set(p.trim);
        if (matByName.mat_ray_spot) matByName.mat_ray_spot.color.set(p.spot);
        if (matByName.mat_ray_star) matByName.mat_ray_star.color.set(p.star);
        if (matByName.mat_ray_glow) {
            matByName.mat_ray_glow.color.set(g);
            setDayEmissive(matByName.mat_ray_glow, g, 0.38);
            setNightEmissive(matByName.mat_ray_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.discLen, L.bodyRx, L.bodyRy, 0.78, 0.44, 0.018 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.04, bellyFlat: 0.52
    });
    const torsoMesh = markNamedPart(makeMesh('stingray_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 20 }), matDorsal));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.discLen * 0.68, 0.012 * S, 1 / (sMid.rx * 1.65), 0, { oval: 0.88, segX: 12, segY: 14 });
    const bellyMesh = markNamedPart(makeMesh('stingray_belly', bellyGeo, matBelly));
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Ventral gill slits (5 pairs) & underside mouth/nares
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 5; i++) {
            const zG = (0.20 - i * 0.055) * L.discLen;
            const xG = sgn * (0.095 + i * 0.006) * S;
            const sl = torsoSpec.evalAtZ(zG);
            const gillGeo = makeTaperedTube(
                [[0, 0, 0.006 * S], [sgn * 0.022 * S, -0.003 * S, 0], [sgn * 0.044 * S, 0.004 * S, -0.008 * S]],
                [0.005 * S, 0.007 * S, 0.004 * S], 6, 6,
                { profile: 'd_trim', normalHint: [0, -1, 0] }
            );
            const gill = makeMesh(`stingray_gill_${tag}_${i + 1}`, gillGeo, matDark, false);
            gill.position.set(xG, sl.botY + 0.002 * S, zG);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }
        const nareGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.3, scaleY: 0.55, scaleZ: 0.9, seed: 20 + sgn });
        const nare = makeMesh(`stingray_nare_${tag}`, nareGeo, matDark, false);
        const sNare = torsoSpec.evalAtZ(L.halfL * 0.62);
        nare.position.set(sgn * 0.052 * S, sNare.botY + 0.006 * S, L.halfL * 0.62);
        bodyPivot.add(nare);
        nareGeo.dispose();
    }

    const sMouth = torsoSpec.evalAtZ(L.halfL * 0.48);
    const mouthGeo = makeTaperedTube(
        [[-0.085 * S, 0.004 * S, 0.012 * S], [-0.032 * S, -0.004 * S, 0.022 * S], [0.032 * S, -0.004 * S, 0.022 * S], [0.085 * S, 0.004 * S, 0.012 * S]],
        [0.006 * S, 0.010 * S, 0.010 * S, 0.006 * S], 10, 6,
        { profile: 'd_trim', normalHint: [0, -1, 0] }
    );
    const mouthMesh = makeMesh('stingray_ventral_mouth', mouthGeo, matDark, false);
    mouthMesh.position.set(0, sMouth.botY + 0.004 * S, L.halfL * 0.48);
    bodyPivot.add(mouthMesh);
    mouthGeo.dispose();

    // Dorsal mid-spine tubercles (classic stingray pearl ridge)
    const scuteCount = hasDorsalCrest ? 7 : 5;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const zS = L.halfL * (0.28 - u * 0.98);
        const pt = torsoSpec.evalSurfaceAt(zS, 0, -0.002 * S);
        const scuteSize = L.rScute * (1.15 - Math.abs(u - 0.35) * 0.45);
        const scuteGeo = makeSmoothBlob(scuteSize, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 0.95, scaleZ: 1.35, seed: 41 + i });
        const scuteMat = i % 2 === 0 ? matBarb : matGlow;
        const scute = makeMesh(`stingray_dorsal_scute_${i + 1}`, scuteGeo, scuteMat);
        scute.position.set(pt[0], pt[1], pt[2]);
        scute.rotation.x = -0.18;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Articulated 2-stage pectoral wings (+X = Left, -X = Right)
    const wingPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.wingRootX, -0.004 * S, 0.04 * S], {
            role: 'pectoral_wing_root', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: { z: [-28, 28], y: [-18, 18] }
        }));
        wingPivots[side] = finPivot;

        const innerPath = [
            [-sgn * 0.09 * S, 0.004 * S, 0.03 * S],
            [sgn * L.innerWingSpan * 0.36, 0.014 * S, -0.01 * S],
            [sgn * L.innerWingSpan * 0.72, 0.006 * S, -0.07 * S],
            [sgn * L.innerWingSpan, -0.010 * S, -0.13 * S]
        ];
        const innerStations = [
            { t: 0.0, profile: 'airfoil', thickness: L.wingThick * 1.12, chord: L.discLen * 0.78 },
            { t: 0.36, profile: 'airfoil', thickness: L.wingThick * 0.88, chord: L.discLen * 0.66 },
            { t: 0.72, profile: 'airfoil', thickness: L.wingThick * 0.62, chord: L.discLen * 0.50 },
            { t: 1.0, profile: 'airfoil', thickness: L.wingThick * 0.42, chord: L.discLen * 0.36 }
        ];
        const innerGeo = makeLoftSurface(innerPath, innerStations, {
            tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        finPivot.add(markNamedPart(makeMesh(`stingray_wing_inner_${side}`, innerGeo, matDorsal)));
        innerGeo.dispose();

        // Leading edge trim stripe
        const leadGeo = makeTaperedTube([
            [sgn * 0.02 * S, 0.008 * S, L.discLen * 0.36],
            [sgn * L.innerWingSpan * 0.42, 0.014 * S, L.discLen * 0.25],
            [sgn * L.innerWingSpan * 0.88, 0.002 * S, L.discLen * 0.08]
        ], [0.016 * S, 0.013 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        finPivot.add(makeMesh(`stingray_wing_trim_${side}`, leadGeo, matTrim));
        leadGeo.dispose();

        // Sculpted vinyl reef spots on inner dorsal wing
        const spotLayout = [
            { x: 0.24, y: 0.044, z: 0.14, r: 0.036, glow: false },
            { x: 0.48, y: 0.038, z: 0.02, r: 0.030, glow: false },
            { x: 0.34, y: 0.036, z: -0.14, r: 0.028, glow: false },
            { x: 0.66, y: 0.026, z: -0.06, r: 0.022, glow: true },
            { x: 0.58, y: 0.025, z: -0.20, r: 0.020, glow: false }
        ];
        spotLayout.forEach((sp, idx) => {
            const rSpot = sp.r * S;
            const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.32, scaleZ: 1.0, seed: 80 + idx + sgn });
            const spotMesh = makeMesh(`stingray_spot_${side}_${idx + 1}`, spotGeo, sp.glow ? matGlow : matSpot, false);
            spotMesh.position.set(sgn * L.innerWingSpan * sp.x, sp.y * S, sp.z * L.discLen);
            spotMesh.rotation.z = -sgn * 0.06;
            finPivot.add(spotMesh);
            spotGeo.dispose();
        });

        // Outer wingtip pivot for undulating glide motion
        const tipPivot = markNamedPart(mountPivotAtLocal(`wing_tip_${side}_pivot`, finPivot, [sgn * (L.innerWingSpan - 0.03 * S), -0.010 * S, -0.13 * S], {
            role: 'pectoral_wing_tip', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: { z: [-34, 34], y: [-16, 16] }
        }));
        const outerPath = [
            [-sgn * 0.045 * S, 0.0, 0.0],
            [sgn * L.outerWingSpan * 0.42, -0.008 * S, -0.06 * S],
            [sgn * L.outerWingSpan * 0.80, 0.008 * S, -0.13 * S],
            [sgn * L.outerWingSpan, 0.024 * S, -0.19 * S]
        ];
        const outerStations = [
            { t: 0.0, profile: 'airfoil', thickness: L.wingThick * 0.42, chord: L.discLen * 0.36 },
            { t: 0.42, profile: 'airfoil', thickness: L.wingThick * 0.28, chord: L.discLen * 0.25 },
            { t: 0.80, profile: 'airfoil', thickness: L.wingThick * 0.16, chord: L.discLen * 0.14 },
            { t: 1.0, profile: 'airfoil', thickness: L.wingThick * 0.08, chord: L.discLen * 0.06 }
        ];
        const outerGeo = makeLoftSurface(outerPath, outerStations, {
            tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        tipPivot.add(markNamedPart(makeMesh(`stingray_wing_outer_${side}`, outerGeo, matDorsal)));
        outerGeo.dispose();

        const tipNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const tipNode = makeMesh(`stingray_wingtip_glow_${side}`, tipNodeGeo, matGlow, false);
        tipNode.scale.set(1.2, 0.55, 1.5);
        tipNode.position.set(sgn * L.outerWingSpan * 0.62, 0.010 * S, -0.09 * S);
        tipPivot.add(tipNode);
        tipNodeGeo.dispose();

        // Pelvic rear fins flanking tail root
        const pPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.66, sgn * (96 * Math.PI / 180), -0.025 * S);
        buildCreatureFin(`stingray_pelvic_${side}`, null, matTrim, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.08 * S, zEnd: -0.09 * S,
            finSpan: 0.18 * S, sweepBack: 0.11 * S, thickness: 0.022 * S, rayMat: matDorsal, parent: bodyPivot
        });
        const pelvicGroup = bodyPivot.children[bodyPivot.children.length - 1];
        if (pelvicGroup) {
            pelvicGroup.position.set(pPt[0], pPt[1] - 0.012 * S, pPt[2]);
        }
    }

    // Hero Asymmetry: Hitchhiker coral starfish perched on left rear dorsal wing
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
        const r = (i % 2 === 0 ? 0.082 : 0.036) * S;
        starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.018 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 });
    const starMesh = markNamedPart(makeMesh('stingray_hitchhiker_starfish', starGeo, matStar));
    starMesh.position.set(L.innerWingSpan * 0.36, 0.036 * S, -0.22 * L.discLen);
    starMesh.rotation.set(-0.08, 0.42 + (rand() - 0.5) * 0.12, -0.08);
    wingPivots.l.add(starMesh);
    starGeo.dispose();

    const starCenterGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.6, seed: 12 });
    const starCenter = makeMesh('stingray_starfish_crown', starCenterGeo, matBarb, false);
    starCenter.position.set(0, 0.015 * S, 0);
    starMesh.add(starCenter);
    starCenterGeo.dispose();

    // Anterior Head Prow, Dorsal Eye Turrets, Spiracles & Optional Cephalic Lobes
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.005 * S, L.halfL - 0.16 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-24, 24], z: [-12, 12] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: L.bodyRx * 1.15, craniumH: L.bodyRy * 1.12,
        snoutW: L.bodyRx * 0.66, snoutH: L.bodyRy * 0.52, snoutDrop: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('stingray_head_prow', makeCreatureHeadLoft(headSpec), matDorsal));
    headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hoodGeo = makeSmoothBlob(L.rEye * 1.38, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.28, seed: 30 + sgn });
        const hood = makeMesh(`stingray_eye_turret_${side}`, hoodGeo, matDorsal);
        hood.position.set(sgn * 0.105 * S, L.bodyRy * 0.58, L.headLen * 0.14);
        headPivot.add(hood);
        hoodGeo.dispose();

        const eye = buildStylizedEye(`stingray_eye_${side}`, {
            radius: L.rEye, irisColor: glowHex, scleraColor: '#0C1A26',
            pupilShape: 'horizontal', highlightStyle: 'anime_dual', showLash: false
        });
        eye.group.position.set(sgn * 0.128 * S, L.bodyRy * 0.64, L.headLen * 0.19);
        eye.group.rotation.set(-0.22, sgn * 0.86, 0);
        headPivot.add(eye.group);

        // Spiracle breathing port directly behind eye turret
        const spirGeo = makeTaperedTube(
            [[0, 0, 0.022 * S], [sgn * 0.014 * S, 0.008 * S, 0], [0, 0, -0.022 * S]],
            [0.007 * S, 0.011 * S, 0.007 * S], 8, 6,
            { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        const spir = makeMesh(`stingray_spiracle_rim_${side}`, spirGeo, matTrim);
        spir.position.set(sgn * 0.118 * S, L.bodyRy * 0.56, L.headLen * -0.02);
        headPivot.add(spir);
        spirGeo.dispose();

        const spirCavGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 0.45, scaleZ: 1.25, seed: 50 + sgn });
        const spirCav = makeMesh(`stingray_spiracle_port_${side}`, spirCavGeo, matDark, false);
        spirCav.position.set(sgn * 0.112 * S, L.bodyRy * 0.54, L.headLen * -0.02);
        headPivot.add(spirCav);
        spirCavGeo.dispose();

        const spirBeadGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        const spirBead = makeMesh(`stingray_spiracle_glow_${side}`, spirBeadGeo, matGlow, false);
        spirBead.position.set(sgn * 0.130 * S, L.bodyRy * 0.60, L.headLen * -0.02);
        headPivot.add(spirBead);
        spirBeadGeo.dispose();

        if (hasCephalicLobes) {
            const lobeGeo = makeTaperedTube([
                [sgn * 0.105 * S, -0.012 * S, L.headLen * 0.34],
                [sgn * 0.138 * S, -0.016 * S, L.headLen * 0.68],
                [sgn * 0.112 * S, -0.006 * S, L.headLen * 0.96],
                [sgn * 0.072 * S, 0.006 * S, L.headLen * 1.12]
            ], [0.032 * S, 0.026 * S, 0.018 * S, 0.010 * S], 12, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] });
            headPivot.add(markNamedPart(makeMesh(`stingray_cephalic_lobe_${side}`, lobeGeo, matTrim)));
            lobeGeo.dispose();
        }
    }

    // Long Whip Tail with Serrated Venom Barb & Caudal Ribbon
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDorsal, {
        scale: S, style: 'whip_ray', name: 'stingray_tail',
        length: L.tailLen, rBase: 0.056 * S, rMid: 0.022 * S, rTip: 0.007 * S,
        boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'x'], limitsDeg: { y: [-35, 35], x: [-18, 18] } });
    }

    const barbHost = tailRes.bones[1] || tailRes.tailPivot;
    const barbGeo = makeDiamondBlade(L.barbLen, 0.020 * S, 0.030 * S, 0.011 * S, 0.72);
    const barbPrimary = markNamedPart(makeMesh('stingray_venom_barb_primary', barbGeo, matBarb));
    barbPrimary.position.set(0, 0.014 * S, -0.02 * S);
    barbPrimary.rotation.x = -Math.PI * 0.62;
    barbHost.add(barbPrimary);
    barbGeo.dispose();

    const barbRingGeo = makeTaperedTube([
        [0, 0.024 * S, 0], [0.022 * S, 0, 0], [0, -0.024 * S, 0], [-0.022 * S, 0, 0]
    ], 0.007 * S, 12, 6, { closed: true });
    const barbRing = makeMesh('stingray_venom_collar', barbRingGeo, matGlow, false);
    barbRing.position.set(0, 0.0, -0.015 * S);
    barbHost.add(barbRing);
    barbRingGeo.dispose();

    if (hasDoubleBarb) {
        const barb2Geo = makeDiamondBlade(L.barbLen * 0.68, 0.015 * S, 0.022 * S, 0.009 * S, 0.72);
        const barbSecondary = makeMesh('stingray_venom_barb_secondary', barb2Geo, matBarb);
        barbSecondary.position.set(0, 0.012 * S, -0.10 * S);
        barbSecondary.rotation.x = -Math.PI * 0.58;
        barbHost.add(barbSecondary);
        barb2Geo.dispose();
    }

    if (hasDorsalCrest) {
        buildCreatureFin('stingray_tail_dorsal_fin', null, matTrim, {
            scale: S, placement: 'dorsal', zStart: 0.09 * S, zEnd: -0.12 * S,
            finSpan: 0.075 * S, sweepBack: 0.09 * S, thickness: 0.014 * S, embed: 0.015 * S,
            rayMat: matGlow, parent: tailRes.bones[0] || tailRes.tailPivot
        });
    }

    buildCreatureFin('stingray_caudal_ribbon', null, matTrim, {
        scale: S, placement: 'caudal', zStart: 0.07 * S, zEnd: -0.10 * S,
        finSpan: 0.095 * S, sweepBack: 0.14 * S, thickness: 0.012 * S, embed: 0.015 * S,
        rayMat: matGlow, parent: tailRes.tipBone
    });

    // Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.bodyRy * 0.92, L.headLen * 0.12], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -L.bodyRy * 0.45, L.headLen * 0.68], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.015 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_stingray_disc', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(wingPivots.l, { name: 'col_stingray_wing_l', type: 'box', parentNode: wingPivots.l, layer: 'creature' });
    addAutoCollider(wingPivots.r, { name: 'col_stingray_wing_r', type: 'box', parentNode: wingPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpanTotal.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}